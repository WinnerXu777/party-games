"""The six portraits of the living room: the family's own dead, half-length, in the dress of the late Qing.

The way of painting is that of ancestral_hall/portraits.py (branch ag/round-eleven-ancestral-hall): flat colour, shading worked inwards from every contour (晕染), brocade that follows the cloth, ink lines that swell and taper, then smoke and damp. New here: the dress, faces that
differ from each other, and a head that can turn. Units are those of a sheet 1100 wide with the nose at x = 550; only a window of it is painted, Q times larger.
"""
import math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage as ndi
from scipy.interpolate import CubicSpline, PchipInterpolator

FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf")
M, PI, G, CY = 550.0, math.pi, np.linspace, 462.0
X0, Y0, W, H, Q = 170.0, 142.0, 760.0, 1069.0, 1.4                 # the window: 512 x 720 on the sheet
SILK, INK = "#a18256", "#1c1410"

# ---------------------------------------------------------------- brush and paper
def fbm(h, w, beta, seed, lo=0.0, stretch=1.0):
    r = np.random.default_rng(seed); fy = np.fft.fftfreq(h)[:, None] * max(h, w); fx = np.fft.rfftfreq(w)[None] * max(h, w) * stretch; f = np.hypot(fy, fx); f[0, 0] = 1.0
    s = np.fft.rfft2(r.standard_normal((h, w)).astype(np.float32)) * f ** (-beta / 2); s[f < lo] = 0; s[0, 0] = 0; a = np.fft.irfft2(s, (h, w)).astype(np.float32); return a / a.std()

def step(a, x0, x1): t = np.clip((a - x0) / (x1 - x0), 0, 1); return t * t * (3 - 2 * t)
def rgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def blend(c, h, a): return c + ((rgb(h) if isinstance(h, str) else h) - c) * a[..., None]
def smooth(pts, n=16):
    P = np.asarray(pts, float); m = len(P); t = G(0, 1, n, endpoint=False)[:, None]; out = []
    for i in range(m): a, b, c, d = P[i - 1], P[i], P[(i + 1) % m], P[(i + 2) % m]; out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    return [tuple(q) for q in np.vstack(out)]
def smooth_open(P, n=14): P = np.asarray(P, float); return CubicSpline(np.arange(len(P)), P)(G(0, len(P) - 1, n * (len(P) - 1)))
def both(pts): return [(M + x, y) for x, y in pts] + [(M - x, y) for x, y in pts[::-1]]
def mirror(pts, s): return [(M + s * x, y) for x, y in pts]

def brush(size, lines, over=2, soft=0.7):
    """Lines with a width of their own at every point. lines: (points, widths, strength)."""
    im = Image.new("L", (size[0] * over, size[1] * over)); d = ImageDraw.Draw(im)
    for P, w, k in lines:
        P = np.asarray(P, float); t = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; q = np.arange(0, max(t[-1], 0.8), 0.7); x, y, u = np.interp(q, t, P[:, 0]), np.interp(q, t, P[:, 1]), np.interp(q / max(t[-1], 0.8), G(0, 1, len(w)), w)
        for a, b, c in zip(x, y, u): d.ellipse([(a - c) * over, (b - c) * over, (a + c) * over, (b + c) * over], fill=int(255 * k))
    return np.asarray(im.resize(size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(soft)), np.float32) / 255

class Sheet:
    def __init__(s, seed, ground=SILK):
        s.w, s.h = int(W * Q), int(H * Q); s.r = np.random.default_rng(seed); s.seed = seed; s.Y, s.X = [a.astype(np.float32) / Q for a in np.mgrid[0:s.h, 0:s.w]]; s.X += X0; s.Y += Y0; s.c = np.zeros((s.h, s.w, 3), np.float32) + (rgb(ground) if isinstance(ground, str) else ground); s.lines = []; s.woven = {}
    def px(s, P): return (np.asarray(P, float) - [X0, Y0]) * Q
    def mask(s, pts, curve=True): im = Image.new("L", (s.w * 2, s.h * 2)); ImageDraw.Draw(im).polygon([tuple(p) for p in s.px(smooth(pts) if curve else pts) * 2], fill=255); return np.asarray(im.resize((s.w, s.h), Image.BOX), np.float32) / 255
    def shape(s, pts, colour, dark, reach=26, amount=0.75, line=2.0, curve=True, pattern=None, clip=None):
        """One area of colour: darker towards its contour, with a woven pattern (mask, colour, strength) and an ink outline if wanted."""
        P = smooth(pts) if curve else list(pts); a = s.px(P); x0, y0 = np.maximum(a.min(0).astype(int) - 3, 0); x1, y1 = np.minimum(a.max(0).astype(int) + 4, (s.w, s.h)); m = np.zeros((s.h, s.w), np.float32)
        if x1 <= x0 or y1 <= y0: return m
        at = np.s_[y0:y1, x0:x1]; pad = 60; im = Image.new("L", (int(x1 - x0) * 2, int(y1 - y0 + pad) * 2)); ImageDraw.Draw(im).polygon([((x - x0) * 2, (y - y0) * 2) for x, y in a], fill=255); k = np.asarray(im.resize((int(x1 - x0), int(y1 - y0 + pad)), Image.BOX), np.float32) / 255
        d = ndi.distance_transform_edt(np.pad(k > 0.5, ((1, 0), (1, 1))))[1:, 1:-1].astype(np.float32)[:y1 - y0] / Q; k = k[:y1 - y0]; k = k * clip[at] if clip is not None else k; body = blend(np.zeros((*k.shape, 3), np.float32) + rgb(colour), dark, amount * np.exp(-d / reach))
        if pattern: body = blend(body, pattern[1], pattern[0][at] * pattern[2] * (0.55 + 0.45 * np.clip(d / 60, 0, 1)))
        s.c[at] += (body - s.c[at]) * k[..., None]; m[at] = k
        if line: s.ink(P + P[:1], [line * q for q in (0.7, 1.25, 0.8, 1.3, 0.7, 1.15, 0.7)])
        return m
    def ink(s, P, w, k=0.9): s.lines.append((s.px(P), np.asarray(w, float) * Q / 2, k))
    def flush(s, colour=INK, over=1):
        if s.lines: s.c = blend(s.c, colour, np.clip(brush((s.w, s.h), s.lines, over, 0.6), 0, 1)); s.lines = []
    def fold(s, P, width, colour, side=1, within=None, k=0.75):
        """A fold in heavy cloth: an ink line with a soft shadow lying to one side of it."""
        P = np.array(smooth_open(P)); n = np.gradient(P, axis=0); n = np.stack([-n[:, 1], n[:, 0]], 1) / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-6); t = np.sin(G(0.08, 1, len(P)) * PI * 0.92) ** 0.7; a = s.soft(P + n * side * width * 0.42, width * 0.5 * t, width * 0.30); s.c = blend(s.c, colour, a * (within if within is not None else 1) * k); s.ink(P, 2.2 * t + 0.3)
    def soft(s, P, w, blur): q = 3; a = brush((s.w // q, s.h // q), [(s.px(P) / q, np.maximum(np.asarray(w, float) * Q / q, 0.5), 1.0)], 1, blur * Q / q); return ndi.zoom(a, (s.h / a.shape[0], s.w / a.shape[1]), order=1)[:s.h, :s.w]
    def weave(s, char, size, seed=0):
        """Woven ground: roundels with a character, joined by scrolling cloud."""
        if (char, size) not in s.woven:
            o = 2; k = Q * o; f = ImageFont.truetype(FONT, int(size * 0.78 * k)); im = Image.new("L", (s.w * o, s.h * o)); d = ImageDraw.Draw(im)
            for j in range(int(H / size) + 2):
                for i in range(int(W / size / 1.5) + 2):
                    x, y = (i + 0.5 * (j % 2)) * size * 1.5, j * size * 0.95; R = size * 0.52; d.ellipse([(x - R) * k, (y - R) * k, (x + R) * k, (y + R) * k], outline=255, width=int(1.6 * k)); d.text((x * k, y * k), char, font=f, fill=235, anchor="mm")
                    for g in (-1, 1): cx, cy = x + g * size * 0.75, y + size * 0.05; a = G(0, 4.6, 26); q = size * 0.17 * (1 - a / 6.0); d.line([((cx + g * u * math.cos(t)) * k, (cy + u * math.sin(t)) * k) for u, t in zip(q, a)], fill=210, width=int(1.5 * k), joint="curve")
            s.woven[char, size] = np.asarray(im.resize((s.w, s.h), Image.LANCZOS), np.float32) / 255
        return s.woven[char, size]

# ---------------------------------------------------------------- heads
def visage(s, p, ears=True, look=0.0):
    """Frontal face in thin layers: bone and flesh as soft light and shade, then lids, irises, brows and lips with a fine brush. p: age 0 to 1, lady, eye (size), brow, skin. look: how far the eyes have gone to one side."""
    cy, lady, age, e = CY, p.get("lady"), p["age"], p.get("eye", 1.0); X, Y = s.X - M, s.Y - cy; ax = np.abs(X); r = s.r; b = lambda cx, y, sx, sy: np.exp(-((ax - cx) / sx) ** 2 - ((Y - y) / sy) ** 2)
    if ears: [s.shape(mirror([(108, 424), (128, 412), (134, 446), (126, 494), (110, 506)], k), "#c4a37c", "#7e5638", 9, 0.8, 1.5) for k in (-1, 1)]; s.flush()
    m = s.shape(both([(0, 306), (62, 314), (104, 352), (118, 420), (113, 492), (92, 556), (52, 604), (0, 621)]), p.get("skin", "#d3b78f"), "#94694a", 20, 0.62, 1.7); hollow = 0.6 + 0.7 * age
    s.c = blend(s.c, "#8c5d3e", m * np.clip(hollow * (0.42 * b(52, -4, 38, 15) + 0.32 * b(16, 34, 7, 34) + 0.30 * b(78, 66, 22, 50) + 0.24 * b(100, 10, 14, 60)) + 0.42 * b(17, 59, 13, 6) + 0.30 * b(0, 108, 34, 6) + 0.24 * b(0, 78, 6, 10), 0, 0.8)); s.c = blend(s.c, "#ecd9b6", m * np.clip(0.55 * b(0, 26, 8, 36) + 0.45 * b(0, 53, 10, 8) + 0.42 * b(56, 46, 24, 18) + 0.35 * b(0, -70, 52, 32) + 0.32 * b(0, 128, 24, 12), 0, 0.75)); s.c = blend(s.c, "#b0573c", m * (0.30 if lady else 0.14) * b(62, 50, 34, 26))
    t = G(0, 1, 24); grey = "#8d857a" if age > 0.8 else "#4a423a" if age > 0.55 else INK
    for k in (-1, 1):
        x = 27 + 55 * t; up = -1 - (10 * np.sin(t * PI) ** 0.8 + 5 * t) * e; lo = (6.5 * np.sin(t * PI) - 5 * t) * (0.6 + 0.4 * e); eye = s.mask([*zip(M + k * x, cy + up), *zip(M + k * x[::-1], cy + lo[::-1])], False); s.c = blend(s.c, "#d9ccb0", eye); d = np.hypot(s.X - (M + k * 53 + look), s.Y - (cy - 4)); R = 9.6 * (0.55 + 0.45 * e)
        s.c = blend(s.c, "#4a2c18", eye * step(d, R + 0.6, R - 0.6)); s.c = blend(s.c, "#0e0908", eye * np.maximum(step(d, R * 0.54, R * 0.44), 0.8 * step(np.abs(d - R), 1.2, 0.4))); s.c = blend(s.c, "#f3ead4", eye * 0.8 * step(np.hypot(s.X - (M + k * 53 + look - 3), s.Y - (cy - 8)), 2.2, 1.0)); s.c = blend(s.c, "#5a3a26", eye * 0.5 * step(s.Y - cy - np.interp(np.abs(s.X - M), x, up), 6, 0))
        s.ink(np.c_[M + k * x, cy + up], [0.9, 2.6, 2.9, 2.2, 0.8]); s.ink(np.c_[M + k * x, cy + lo], [0.5, 1.0, 1.0, 0.7], 0.7); s.ink(np.c_[M + k * (30 + 50 * t), cy - 11 * e - 10 * np.sin(t * PI * 0.92)], [0.4, 1.2, 1.0, 0.4], 0.65); s.ink(np.c_[M + k * (32 + 42 * t), cy + 14 + 4 * np.sin(t * PI)], [0.3, 0.7, 0.3], 0.35 * (0.4 + age))
        if age > 0.6: s.ink(np.c_[M + k * (34 + 42 * t), cy + 21 + 7 * np.sin(t * PI)], [0.3, 0.9, 0.3], 0.35)
        s.ink([(M + k * 11, cy + 57), (M + k * 18, cy + 52), (M + k * 21, cy + 59), (M + k * 15, cy + 63)], [0.6, 1.3, 1.2, 0.5], 0.75)
        if age > 0.3: s.ink([(M + k * 26, cy + 58), (M + k * 40, cy + 76), (M + k * 46, cy + 98)], [0.4, 1.0 + age * 0.5, 0.3], 0.35 + 0.3 * age); [s.ink([(M + k * 86, cy - 4 + q * 5), (M + k * 98, cy - 7 + q * 8)], [0.8, 0.2], 0.4 * age) for q in range(3)]
    if age > 0.4: [s.ink([(M - 46, cy - 72 - q * 13), (M, cy - 68 - q * 14), (M + 46, cy - 72 - q * 13)], [0.2, 0.8, 0.2], 0.4 * age) for q in range(2 + (age > 0.7))]
    s.ink([(M - 9, cy + 6), (M - 11, cy + 40), (M - 12, cy + 54), (M, cy + 62), (M + 11, cy + 56)], [0.3, 0.7, 1.0, 1.2, 0.6], 0.55); s.flush(); arch, thick, n = p.get("brow", (11, 1.0)) + (46 if not lady else 26,)
    for k in (-1, 1):
        for q in range(n): u = q / (n - 1); x0, y0 = 22 + 66 * u, cy - 34 - arch * math.sin(u * PI * 0.75) + r.normal(0, 1.3 if not lady else 0.5); s.ink([(M + k * x0, y0 + 2.5), (M + k * (x0 + 5), y0 - 1), (M + k * (x0 + 11), y0 + 0.5)], [0.6 * thick, 1.3 * thick, 0.3], 0.62)
    s.flush(grey); u = G(-1, 1, 30); w = 27 if lady else 34; up = p.get("smile", 0.0)
    s.shape([*zip(M + w * u, cy + 88 - up * np.abs(u) ** 2 - 7 * (1 - np.abs(u) ** 1.5) + 4 * np.exp(-(u / 0.2) ** 2)), *zip(M + w * u[::-1], cy + 88 - up * np.abs(u[::-1]) ** 2 + 10 * (1 - np.abs(u[::-1]) ** 1.8))], "#96261a" if lady else "#8e3a28", "#5e2016", 5, 0.5, 0, False); s.ink(np.c_[M + (w + 4) * u, cy + 88 - up * np.abs(u) ** 2 + 1.5 * np.cos(u * 6)], [0.4, 1.7, 1.2, 1.7, 0.4]); s.flush()

def beard(s, kind):
    """long: chin, cheeks and moustache in white; goat: a thin one; lip: only the moustache."""
    r = s.r; cy = CY; L = []; white = kind == "long"
    if kind in ("long", "goat"):
        for q in range(330 if white else 150): x = r.normal(0, 24 if white else 13); y0 = cy + 110 - abs(x) * 0.05 + r.uniform(0, 26); l = r.uniform(120, 300) * math.exp(-(x / 44) ** 2) if white else r.uniform(50, 120) * math.exp(-(x / 26) ** 2); L.append(([(M + x, y0), (M + x * 1.25 + r.normal(0, 3), y0 + l * 0.5), (M + x * 0.8 + r.normal(0, 7), y0 + l)], [0.7, 1.1, 0.2], r.uniform(0.35, 0.95)))
    for k in (-1, 1):
        for q in range(80): t = q / 80; x0 = 5 + 31 * t; fall = {"long": 90, "goat": 46, "lip": 14}[kind]; L.append(([(M + k * x0, cy + 76 + 5 * t), (M + k * (x0 + 14 + 10 * t), cy + 84 + 10 * t), (M + k * (x0 + 19 + 10 * t + r.normal(0, 3)), cy + 94 + fall * t * r.uniform(0.5, 1.1))], [0.6, 1.1, 0.2], r.uniform(0.4, 0.95)))
        if white:
            for q in range(60): x, y = 106 - q * 0.3, cy + 52 + q * 0.9; L.append(([(M + k * x, y), (M + k * (x + r.normal(-1, 2)), y + 40), (M + k * (x - 10 + r.normal(0, 4)), y + r.uniform(60, 125))], [0.5, 0.8, 0.2], r.uniform(0.25, 0.7)))
    [s.ink(P, w, k) for P, w, k in L]; s.flush("#b9b0a0" if white else "#40372f" if kind == "goat" else "#251e1a")
    if white: [s.ink(P, np.array(w) * 0.6, k * 0.5) for P, w, k in L[::3]]; s.flush("#5f574c")

def official(s):
    """暖帽: the winter hat of an official, turned-up fur, red silk threads, a knob."""
    s.shape(both([(0, 172), (52, 184), (104, 226), (134, 282), (0, 300)]), "#8c1c14", "#3c0a06", 26, 0.8, 1.8); r = s.r
    for q in range(230): a = r.uniform(-1, 1); L = [(M + 8 * a, 174), (M + 78 * a, 214 + 6 * abs(a)), (M + 132 * a, 286 - 8 * abs(a) + r.normal(0, 4))]; s.ink(L, [0.6, 1.0, 0.8], r.uniform(0.2, 0.7))
    s.flush("#3c0a06"); [s.ink([(M + 6 * a, 176), (M + 76 * a, 214), (M + 128 * a, 284)], [0.4, 0.8, 0.5], 0.7) for a in G(-0.95, 0.95, 30)]; s.flush("#c4452e")
    m = s.shape(both([(0, 270), (84, 268), (150, 232), (164, 262), (152, 326), (122, 362), (60, 350), (0, 347)]), "#221a18", "#080605", 14, 0.8, 2.0); s.flush(); i = np.nonzero(m[::3, ::3] > 0.5); j = r.integers(0, len(i[0]), 1500)
    for y, x in zip(i[0][j] * 3 / Q + Y0, i[1][j] * 3 / Q + X0): a = -PI / 2 + (x - M) / 260 + r.normal(0, 0.3); l = r.uniform(7, 16); s.ink([(x, y), (x + l * math.cos(a), y + l * math.sin(a))], [1.1, 0.2], r.uniform(0.3, 0.9))
    s.flush("#54443a"); s.shape([(M + 9 * math.cos(t), 172 + 6 * math.sin(t)) for t in G(0, 5.6, 9)], "#b58a3c", "#5e3f12", 4, 0.6, 1.0); s.shape([(M + 13 * math.cos(t), 156 + 13 * math.sin(t)) for t in G(0, 5.6, 10)], "#31508a", "#101d3a", 6, 0.7, 1.2); s.flush(); s.c = blend(s.c, "#dfe6ee", 0.8 * step(np.hypot(s.X - M + 4, s.Y - 151), 4, 1))

def melon(s, knot="#9c1f16", jade=True):
    """瓜皮帽: a cap of six pieces of black satin, a band, a knot."""
    s.shape(both([(0, 204), (56, 210), (100, 244), (122, 300), (127, 352), (64, 338), (0, 334)]), "#1f1b1f", "#070607", 20, 0.75, 1.9); X = np.abs(s.X - M); cap = s.mask(both([(0, 204), (56, 210), (100, 244), (122, 300), (127, 352), (64, 338), (0, 334)])); s.c = blend(s.c, "#6a6470", cap * 0.42 * np.exp(-((s.X - M + 40) / 22) ** 2 - ((s.Y - 252) / 34) ** 2)); s.c = blend(s.c, "#544e58", cap * 0.25 * np.exp(-((s.X - M - 62) / 14) ** 2 - ((s.Y - 262) / 30) ** 2))
    for a in (-0.92, -0.42, 0.42, 0.92): s.ink([(M + 4 * a, 206), (M + 74 * a, 236), (M + 122 * a, 308 + 8 * abs(a))], [0.8, 1.4, 1.2], 0.9)
    s.ink([(M - 125, 322), (M - 60, 308), (M, 304), (M + 60, 308), (M + 125, 322)], [1.2, 1.8, 1.2]); s.flush("#050405"); s.ink([(M - 126, 350), (M - 62, 337), (M, 333), (M + 62, 337), (M + 126, 350)], [1, 2, 1], 0.7); s.flush("#4a444c")
    s.shape([(M + 15 * math.cos(t), 201 + 11 * math.sin(t)) for t in G(0, 5.6, 10)], knot, "#360906", 6, 0.7, 1.3)
    if jade: s.shape([(M + 9 * math.cos(t), 319 + 11 * math.sin(t)) for t in G(0, 5.6, 10)], "#a9b795", "#4c5f43", 5, 0.6, 1.2)
    s.flush()

def headband(s, colour="#1d2c4c"):
    """Hair drawn back flat, pins, and 抹额, the band an old lady wears across her forehead."""
    r = s.r; hair = "#8a8074" if s.p["age"] > 0.8 else "#201a18"; s.shape(both([(0, 214), (44, 218), (66, 246), (50, 276), (0, 284)]), hair, "#0c0908", 14, 0.7, 1.6); s.shape(both([(0, 252), (72, 260), (120, 312), (132, 384), (128, 436), (113, 410), (106, 356), (62, 326), (0, 318)]), hair, "#0c0908", 16, 0.6, 1.8); s.flush()
    for k in (-1, 1):
        for q in range(34): a = q / 33; s.ink([(M + k * 2, 256 + 60 * a), (M + k * (60 + 10 * a), 266 + 56 * a), (M + k * (122 - 4 * a), 330 + 60 * a)], [0.4, 0.9, 0.3], r.uniform(0.25, 0.6))
    s.flush("#0c0908" if s.p["age"] > 0.8 else "#5a4e46"); band = [(0, 330), (62, 336), (108, 366), (124, 398), (118, 372), (100, 338), (60, 308), (0, 292)]; m = s.shape(both(band), colour, "#0a0f1c", 9, 0.7, 1.8, True, (s.weave("回", 30), "#b58a3c", 0.55)); s.flush()
    for x, y in ((0, 311), (34, 314), (66, 327), (92, 350)):
        for k in (-1, 1) if x else (1,): R = 11 if not x else 6.5; s.shape([(M + k * x + R * math.cos(t), y + R * math.sin(t)) for t in G(0, 5.6, 9)], "#8fae8c" if not x else "#e6dcc4", "#3f5a40" if not x else "#7a6a4c", 4, 0.6, 1.1)
    for k in (-1, 1): s.ink([(M + k * 40, 236), (M + k * 104, 214), (M + k * 126, 208)], [2.4, 3.4, 5.0], 1)
    s.flush("#b58a3c")
    for k in (-1, 1): s.shape([(M + k * 130 + 8 * math.cos(t), 206 + 8 * math.sin(t)) for t in G(0, 5.6, 9)], "#a8322a", "#561410", 4, 0.6, 1.1); s.ink([(M + k * 124, 506), (M + k * 124, 520)], [1.6, 1.6], 1); s.shape([(M + k * 124 + 7 * math.cos(t), 530 + 11 * math.sin(t)) for t in G(0, 5.6, 9)], "#8fae8c", "#3f5a40", 4, 0.6, 1.1)
    s.flush()

def spectacles(s):
    for k in (-1, 1): a = G(0, 2 * PI, 50); s.ink(np.c_[M + k * 55 + 37 * np.cos(a), CY - 1 + 35 * np.sin(a)], [3.4, 3.4], 1); s.ink([(M + k * 91, CY - 8), (M + k * 122, CY - 18)], [2.2, 1.6], 1)
    s.ink([(M - 19, CY - 6), (M, CY - 13), (M + 19, CY - 6)], [2.6, 3.0, 2.6], 1); s.flush("#2c1c12")
    for k in (-1, 1): e = np.hypot(s.X - M - k * 55, s.Y - CY + 1); s.c = blend(s.c, "#f0e6cc", 0.18 * step(e, 34, 32)); s.c = blend(s.c, "#fff6dc", 0.5 * step(e, 33, 31) * np.exp(-(((s.X - M - k * 55 + 14) + 0.6 * (s.Y - CY + 14)) / 6) ** 2))

def head(s, p, turn=0.0):
    """The whole head as a layer with an alpha channel: painted once on black and once on white. So it can be reshaped (long, square, hollow) and turned before it is set on the shoulders."""
    out = []
    for ground in (0.0, 255.0):
        q = Sheet(p["seed"] + 100, np.full(3, ground, np.float32)); q.p = p; q.woven = s.woven; visage(q, p, not turn, look=13 if turn else 0); p.get("beard") and beard(q, p["beard"]); p.get("glasses") and spectacles(q); {"official": official, "melon": melon, "headband": headband}[p["hat"]](q); q.flush(); out.append(q.c)
    B, Wh = out; a = np.clip(1 - (Wh - B).mean(-1) / 255, 0, 1); X, Y = s.X - M, s.Y; wide, jaw, long_ = p.get("wide", 1.0), p.get("jaw", 1.0), p.get("long", 1.0); low = step(Y, CY, CY + 150); kx = wide * (1 + (jaw - 1) * low); Y2 = CY + np.where(Y > CY, (Y - CY) / long_, (Y - CY)); X2 = X / kx
    if turn:                                                        # as if painted on a ball: row by row round the head's own width
        g = np.sign(turn); half = PchipInterpolator([188, 212, 236, 264, 300, 352, 420, 492, 556, 604, 626], [18, 44, 88, 108, 122, 128, 122, 116, 96, 58, 26])(np.clip(Y, 188, 626)).astype(np.float32); shift = g * (6 + 24 * step(Y, 430, 610)); u = (X / wide - shift) / (half * 1.03); within = (Y > 188) & (Y < 625); side = ((np.abs(u) <= 1) & within).astype(np.float32); f = np.arcsin(np.clip(u, -1, 1)) - turn; X2 = np.where(side > 0, half * 1.03 * np.sin(np.clip(f, -1.35, 1.35)), 900)
    at = [(Y2 - Y0) * Q, (X2 + M - X0) * Q]; a2 = ndi.map_coordinates(a, at, order=1, cval=0); c2 = np.stack([ndi.map_coordinates(B[..., i], at, order=1, cval=0) for i in range(3)], -1)
    if turn:
        back = side * step(-g * u, 0.44, 0.60) * step(Y, 340, 352) * step(Y, 585, 555); c2 = blend(c2, "#94694a", 0.45 * side * step(np.abs(u), 0.75, 1.0) * step(Y, 340, 360)); hair = fbm(s.h, s.w, 1.6, 9, 20, 0.12); c2 = blend(c2, np.array([34, 26, 23]) * (1 + 0.25 * hair)[..., None], back); a2 = np.maximum(a2, back)
        rim = side * step(np.abs(u), 0.95, 0.985) * step(Y, 612, 590) * step(Y, 205, 215); c2 = blend(c2, INK, rim * 0.85); a2 = np.maximum(a2, rim * 0.85)
    s.c = s.c * (1 - a2[..., None]) + c2
    if turn: k = -g; s.shape([(M + k * x + 6, y) for x, y in ((50, 430), (66, 414), (80, 424), (80, 462), (66, 500), (54, 500))], "#c4a37c", "#7e5638", 8, 0.8, 1.6); s.ink([(M + k * 62 + 6, 432), (M + k * 72 + 6, 440), (M + k * 66 + 6, 474)], [0.8, 1.4, 0.6]); s.flush()

# ---------------------------------------------------------------- the sitter
def badge(s, x0, y0, x1, y1):
    """补子: a white crane over waves, sun and cloud, in flat stitch."""
    w, h = x1 - x0, y1 - y0; s.shape([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], "#1f2c48", "#0e1524", 20, 0.6, 0, False); inside = ((s.X > x0) & (s.X < x1) & (s.Y > y0) & (s.Y < y1)).astype(np.float32); P = lambda u, v: (x0 + u * w, y0 + v * h)
    for k in range(4):
        for i in range(-1, 9): c = P((i + 0.5 * (k % 2)) / 7.5, 1.03 - 0.075 * (3 - k)); [s.shape([(c[0] + R * math.cos(t), min(c[1] + R * math.sin(t), y1)) for t in G(PI, 2 * PI, 9)], col, "#12303a", 3, 0.4, 0, False, None, inside) for R, col in ((w * 0.095, "#2c6a78"), (w * 0.062, "#c9b98e"), (w * 0.034, "#2f5f8a"))]
    for u, v, q in ((0.16, 0.18, 1), (0.80, 0.14, -1), (0.86, 0.46, 1), (0.13, 0.52, -1), (0.52, 0.10, 1)): [s.shape([(P(u, v)[0] + dx * w + R * w * math.cos(t), P(u, v)[1] + dy * w + R * w * 0.7 * math.sin(t)) for t in G(0, 5.6, 8)], "#b8862f" if (n + int(u * 10)) % 2 else "#7e9a80", "#4a3414", 3, 0.5, 0.8) for n, (dx, dy, R) in enumerate(((0, 0, 0.055), (0.07 * q, 0.012, 0.042), (-0.06 * q, 0.015, 0.038)))]
    s.shape([(P(0.24, 0.30)[0] + w * 0.075 * math.cos(t), P(0.24, 0.30)[1] + w * 0.075 * math.sin(t)) for t in G(0, 5.7, 10)], "#a8301e", "#5e140c", 5, 0.5, 0.9)
    for wing in ([(0.46, 0.50), (0.34, 0.34), (0.20, 0.36), (0.12, 0.44), (0.24, 0.52), (0.36, 0.58)], [(0.58, 0.48), (0.70, 0.30), (0.86, 0.28), (0.92, 0.36), (0.80, 0.48), (0.66, 0.57)]): s.shape([P(*p) for p in wing], "#d8cdb0", "#6f6650", 7, 0.6, 1.0); c = P(*wing[0]); [s.ink([(c[0] * 0.7 + P(*p)[0] * 0.3, c[1] * 0.7 + P(*p)[1] * 0.3), P(*p)], [0.4, 1.4], 0.7) for p in np.array(wing)[2:5]]
    s.shape([P(*p) for p in [(0.44, 0.44), (0.56, 0.42), (0.64, 0.50), (0.60, 0.60), (0.50, 0.63), (0.42, 0.56)]], "#e2d8bd", "#7c725a", 8, 0.6, 1.0); s.ink([P(0.46, 0.46), P(0.40, 0.36), P(0.45, 0.27), P(0.52, 0.24)], [6, 4.6, 4.0, 3.0], 1); s.flush("#dcd1b4"); s.ink([P(0.52, 0.24), P(0.62, 0.27)], [1.8, 0.4]); s.ink([P(0.55, 0.62), P(0.60, 0.74)], [1, 0.6]); s.ink([P(0.50, 0.62), P(0.47, 0.75)], [1, 0.6]); s.flush()
    f = [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)]; s.ink(f, [5, 5]); s.flush("#a87a2e"); s.ink([(x0 - 4, y0 - 4), (x1 + 4, y0 - 4), (x1 + 4, y1 + 4), (x0 - 4, y1 + 4), (x0 - 4, y0 - 4)], [1.1, 1.1]); s.flush()

def necklace(s):
    """朝珠: court beads down to the belt, with coral between them."""
    P = np.array(smooth_open([(M - 86, 652), (M - 104, 800), (M - 82, 960), (M, 1034), (M + 82, 960), (M + 104, 800), (M + 86, 652)])); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; n = int(L[-1] / 15.5)
    for i in range(n + 1): x, y = np.interp(i * 15.5, L, P[:, 0]), np.interp(i * 15.5, L, P[:, 1]); big = i % 14 == 7; R = 11 if big else 7.6; col = ("#a8322a", "#561410") if big else ("#6b4a2c", "#2a180c"); s.shape([(x + R * math.cos(t), y + R * math.sin(t)) for t in G(0, 5.6, 8)], *col, 4, 0.7, 1.0); s.c = blend(s.c, "#e8d4b0", 0.7 * step(np.hypot(s.X - x + 2.4, s.Y - y + 2.8), 2.6, 1.0))
    s.flush()

def sitter(p, turn=0.0):
    s = Sheet(p["seed"]); s.p = p; gold = "#b58a3c"; robe, dark, coat, coat_dark, lining = p["dress"]; lady = p.get("lady")
    # chair: curved top rail, cover hanging over the back
    for k in (-1, 1): s.shape(mirror([(250, 700), (268, 690), (300, 1050), (322, 1560), (292, 1570), (270, 1060)], k), "#4b2416", "#1c0b06", 7, 0.8, 1.6); s.shape(mirror([(270, 1030), (410, 1040), (446, 1066), (440, 1092), (402, 1088), (272, 1078)], k), "#4b2416", "#1c0b06", 9, 0.8, 1.6)
    s.shape(both([(0, 556), (150, 560), (262, 580), (330, 616), (352, 596), (372, 616), (352, 650), (316, 650), (246, 616), (140, 596), (0, 592)]), "#4b2416", "#1c0b06", 10, 0.8, 1.8); s.shape(both([(0, 572), (140, 578), (226, 600), (238, 860), (244, 1300), (0, 1300)]), p["cover"], "#1c0d08", 34, 0.7, 1.8, True, (s.weave("寿", 62), gold, 0.45)); s.flush()
    pattern = lambda col, k: (s.weave(p["weave"], p.get("size", 92)), col, k) if p.get("weave") else None; shine = p.get("shine", gold)
    skirt = s.shape(both([(0, 1080), (270, 1090), (318, 1240), (346, 1440), (0, 1440)]), robe, dark, 46, 0.80, 2.4, True, pattern(dark, 0.5)); [s.fold([(M + k * a, 1160), (M + k * c, 1300)], w, dark, k, skirt) for k in (-1, 1) for a, c, w in ((40, 34, 50), (120, 140, 60))]
    body = s.shape(both([(0, 640), (84, 634), (180, 676), (246, 740), (286, 900), (300, 1120), (0, 1190)]), coat, coat_dark, 50, 0.72, 2.4, True, pattern(shine, 0.42)); [s.fold(P, w, coat_dark, sd * k, body, 0.7) for k in (-1, 1) for P, w, sd in ((mirror([(150, 700), (190, 860), (196, 1060)], k), 56, 1), (mirror([(96, 1090), (150, 1130), (230, 1120)], k), 34, 1), (mirror([(60, 700), (110, 790), (126, 930)], k), 26, -1))]; s.flush()
    for k in (-1, 1):                                               # great sleeves, a pale one coming out from under them
        sl = s.shape(mirror([(206, 690), (262, 742), (330, 900), (410, 1080), (436, 1210), (410, 1330), (330, 1396), (212, 1392), (96, 1330), (26, 1244), (22, 1178), (110, 1172), (200, 1130), (222, 1010), (206, 850)], k), coat, coat_dark, 48, 0.78, 2.6, True, pattern(shine, 0.42))
        for P, w, sd in (([(236, 760), (292, 960), (318, 1130), (262, 1230)], 74, 1), ([(276, 830), (356, 1040), (376, 1200), (330, 1320)], 62, 1), ([(212, 1010), (232, 1100), (180, 1190), (90, 1220)], 50, -1), ([(214, 890), (246, 960), (300, 1000)], 30, -1)): s.fold(mirror(P, k), w, coat_dark, sd * k, sl, 0.75)
        s.shape(mirror([(24, 1172), (64, 1168), (120, 1236), (178, 1300), (250, 1378), (212, 1394), (96, 1332), (26, 1246)], k), lining, "#2a2018", 16, 0.6, 2.0, True, (s.weave("回", 30), gold, 0.5) if lady else None); s.flush()
    for k in (-1, 1): s.shape(mirror([(2, 1152), (34, 1148), (62, 1166), (74, 1190), (56, 1200), (30, 1196), (2, 1208)], k), "#c9a981", "#80573a", 10, 0.7, 1.5); [s.ink(mirror([(12 + 14 * q, 1200 - 3 * q), (30 + 12 * q, 1176 - 2 * q), (46 + 9 * q, 1168)], k), [0.4, 1.1, 0.4], 0.6) for q in range(3)]
    s.flush()
    if lady:                                                        # broad borders down the front and round the collar
        s.shape(both([(0, 640), (92, 644), (120, 690), (84, 742), (34, 770), (30, 1176), (0, 1180)]), lining, "#241a14", 12, 0.6, 2.0, True, (s.weave("福", 46), gold, 0.7)); s.flush(); [s.ink(mirror([(92, 648), (122, 692), (86, 746), (37, 774), (33, 1170)], k), [2.4, 2.4], 1) for k in (-1, 1)]; s.flush(gold); s.ink([(M, 700), (M, 1176)], [1.4, 1.8]); s.flush()
    else: s.ink([(M, 716), (M + 1, 900), (M, 1170)], [1.8, 2.4, 1.8]); s.flush()
    for y in (742, 838, 934, 1030) if not p.get("badge") else ():     # buttons of knotted cord
        for k in (-1, 1): s.ink([(M + k * 5, y), (M + k * 26, y - 2), (M + k * 42, y)], [2.6, 3.4, 1.6], 1)
        s.flush(gold if lady else "#0c0a0c"); s.shape([(M + 7 * math.cos(t), y + 7 * math.sin(t)) for t in G(0, 5.6, 9)], gold, "#5e3f12", 4, 0.6, 1.2); s.flush()
    if p.get("badge"): badge(s, M - 116, 792, M + 116, 1022); necklace(s)
    s.shape(both([(0, 580), (44, 584), (56, 630), (60, 676), (0, 700)]), "#c9a981", "#80573a", 14, 0.7, 1.2); s.shape(both([(0, 668), (40, 662), (66, 634), (82, 640), (86, 676), (52, 712), (0, 722)]), p.get("collar", "#2c4a68"), "#101c2a", 10, 0.6, 1.8); s.ink([(M, 672), (M, 720)], [1.4, 1.4]); s.flush()
    head(s, p, turn); aged(s, p); return s

def aged(s, p):
    X, Y, c = s.X, s.Y, s.c; r = np.random.default_rng(p["seed"] + 5); g = lambda b, k, l=0.0, st=1.0: fbm(s.h, s.w, b, p["seed"] + k, l, st); lo, md, fn = g(2.9, 40), g(2.0, 41, 10), g(1.0, 42, 80); face = np.exp(-np.hypot((X - M) / 150, (Y - CY) / 200) ** 4)
    if p.get("label") is not None:                                  # 题签: who it is. On the last one the paper was put on and nothing written
        x0, y0, x1, y1 = 836, 176, 886, 176 + 66 * 4 + 20; s.shape([(x0, y0), (x1, y0 + 1), (x1 - 1, y1), (x0 + 1, y1 - 2)], "#b89a66", "#6d5230", 10, 0.5, 1.2, False); s.flush(); im = Image.new("L", (s.w, s.h)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, int(50 * Q)); n = len(p["label"]); [d.text(((x0 + x1) / 2 * Q - X0 * Q, (y0 + (y1 - y0) * (i + 0.5) / max(n, 1) - Y0) * Q), t, font=f, fill=240, anchor="mm") for i, t in enumerate(p["label"])]; s.c = blend(s.c, INK, np.asarray(im, np.float32) / 255); c = s.c
    thin = step(0.5 * md + 0.6 * fn + 0.5 * lo, 1.35, 2.3); c = blend(c, SILK, thin * 0.5 * (1 - 0.75 * face)); crack = np.zeros((s.h, s.w), np.float32); y = Y0 + 20.0
    while y < Y0 + H: k = r.uniform(0.15, 0.9) ** 2; wob = 2.0 * np.interp(np.arange(s.w), np.arange(0, s.w + 60, 60), np.cumsum(r.normal(0, 0.5, s.w // 60 + 2))[:s.w // 60 + 2]); e = np.abs(Y - y - wob[None]) + 0.7 * np.abs(fn); crack = np.maximum(crack, k * step(e, 2.2, 0.6) * step(md + 0.8 * lo, -1.6 + 1.2 * (1 - k), 0.4)); y += r.gamma(2.4, 21)
    crack *= 1 - 0.5 * face; c = blend(c, "#2e2012", crack * 0.55); wet = 0.8 * lo + 0.35 * md + 1.7 * np.exp(-(Y - Y0) / 110) - 0.9 * face; c = blend(c, "#5b4224", 0.38 * step(wet, 1.05, 1.5)); c = blend(c, "#36240f", 0.55 * np.exp(-((wet - 1.10) / 0.030) ** 2)); drip = g(2.0, 43, 3, 0.05) + 0.3 * lo; c = blend(c, "#3f2d18", 0.30 * step(drip, 1.2, 2.4) * (1 - 0.6 * face))
    warp = 0.5 + 0.5 * np.sin(X * Q * 1.55) * np.sin(Y * Q * 1.55); c = c * (0.93 + 0.07 * warp + 0.028 * fn + 0.05 * lo)[..., None]; smoke = 1 - 0.26 * np.exp(-(Y - Y0) / 260) - 0.16 * np.exp(-np.minimum(X - X0, X0 + W - X) / 50); grey = c.mean(-1, keepdims=True); s.c = ((c * 0.88 + grey * 0.12) * np.array([1.0, 0.95, 0.85]) * smoke[..., None]).astype(np.float32); s.c = blend(s.c, "#3a2a18", 0.6 * step(g(1.2, 77, 60), 3.1, 3.5) * (1 - 0.7 * face))

BLUE, PLUM, BLACK = ("#28405f", "#0d1828", "#1c2434", "#080b12", "#8fa3ad"), ("#5c3a56", "#221020", "#4a2440", "#1a0a18", "#2b4a5c"), ("#4c4438", "#1a1610", "#1d1a1e", "#070608", "#a9b0a8")
SITTERS = {  # five of the family's dead, and the sixth
    1: dict(seed=11, label="高祖考", age=1.0, hat="official", beard="long", badge=True, weave="云", dress=BLUE, shine="#3a4a66", cover="#6e2418", wide=0.96, long=1.05, jaw=0.92, eye=0.80, brow=(14, 1.4)),
    2: dict(seed=12, label="曾祖考", age=0.7, hat="official", beard="goat", badge=True, weave="寿", dress=("#4a3a26", "#1a120a", "#2c2230", "#0e0a12", "#8fa3ad"), shine="#4a3c50", cover="#24424c", wide=1.05, long=0.97, jaw=1.10, eye=0.92, brow=(8, 1.7)),
    4: dict(seed=14, label="曾祖妣", age=0.85, lady=True, hat="headband", weave="寿", dress=("#7a2a1c", "#30100a", "#23405a", "#0b1826", "#8c2a1c"), cover="#5a4a24", wide=1.0, long=0.98, jaw=1.02, eye=0.82, brow=(12, 0.8), collar="#7a2a1c"),
    5: dict(seed=15, label="祖考", age=0.5, hat="melon", beard="lip", glasses=True, weave="寿", dress=BLACK, shine="#3c363e", cover="#6e2418", wide=1.02, long=1.02, jaw=0.98, eye=0.95, brow=(10, 1.0)),
    6: dict(seed=16, label="祖妣", age=0.35, lady=True, hat="headband", weave="福", size=80, dress=PLUM, cover="#24424c", wide=0.95, long=1.0, jaw=0.90, eye=1.02, brow=(13, 0.7), smile=2.0, collar="#2b4a5c"),
    3: dict(seed=13, label="", age=0.0, hat="melon", dress=("#3a3a3c", "#121214", "#19181c", "#050506", "#b8b2a4"), cover="#3a2c22", skin="#dcc7a6", wide=0.98, long=1.03, jaw=0.94, eye=1.12, brow=(9, 0.7), smile=4.0, collar="#26262a"),
}
