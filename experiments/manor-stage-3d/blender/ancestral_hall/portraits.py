"""祖宗像: seated ancestor portraits on silk, built up the way they were painted: flat colour, shading worked inwards from every
contour (晕染), brocade that follows the cloth, then ink lines that swell and taper. Last comes a century of rolling, smoke and damp.
Drawn in units of a 1100 x 1800 sheet, painted Q times larger."""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
from .artwork import FONT, smooth
from .papercraft import brush
from .wear import blend, fbm, rgb, save, step

W, H, Q, M, PI = 1100, 1800, 1.5, 550.0, math.pi
G = np.linspace
SILK, INK = "#a18256", "#1c1410"


class Sheet:
    def __init__(self, seed):
        self.w, self.h = int(W * Q), int(H * Q); self.r = np.random.default_rng(seed); self.seed = seed; self.Y, self.X = [a.astype(np.float32) / Q for a in np.mgrid[0:self.h, 0:self.w]]; self.c = np.zeros((self.h, self.w, 3), np.float32) + rgb(SILK); self.lines = []; self.woven = {}

    def mask(self, pts, curve=True):
        im = Image.new("L", (self.w * 2, self.h * 2)); ImageDraw.Draw(im).polygon([(x * Q * 2, y * Q * 2) for x, y in (smooth(pts) if curve else pts)], fill=255); return np.asarray(im.resize((self.w, self.h), Image.BOX), np.float32) / 255

    def shape(self, pts, colour, dark, reach=26, amount=0.75, line=2.0, curve=True, pattern=None, clip=None):
        """One area of colour: darker towards its contour, optional woven pattern (mask, colour, strength), ink outline. Works only on the part of the sheet it covers."""
        P = smooth(pts) if curve else list(pts); a = np.array(P) * Q; x0, y0 = np.maximum(a.min(0).astype(int) - 3, 0); x1, y1 = np.minimum(a.max(0).astype(int) + 4, (self.w, self.h)); m = np.zeros((self.h, self.w), np.float32)
        if x1 <= x0 or y1 <= y0: return m
        at = np.s_[y0:y1, x0:x1]; im = Image.new("L", (int(x1 - x0) * 2, int(y1 - y0) * 2)); ImageDraw.Draw(im).polygon([((x - x0) * 2, (y - y0) * 2) for x, y in a], fill=255); k = np.asarray(im.resize((int(x1 - x0), int(y1 - y0)), Image.BOX), np.float32) / 255; d = ndi.distance_transform_edt(np.pad(k > 0.5, 1))[1:-1, 1:-1].astype(np.float32) / Q
        k = k * clip[at] if clip is not None else k; body = blend(np.zeros((*k.shape, 3), np.float32) + rgb(colour), dark, amount * np.exp(-d / reach))
        if pattern: body = blend(body, pattern[1], pattern[0][at] * pattern[2] * (0.55 + 0.45 * np.clip(d / 60, 0, 1)))
        self.c[at] += (body - self.c[at]) * k[..., None]; m[at] = k
        if line: self.ink(P + P[:1], [line * q for q in (0.7, 1.25, 0.8, 1.3, 0.7, 1.15, 0.7)])
        return m

    def ink(self, P, w, k=0.9): self.lines.append((np.asarray(P, float) * Q, np.asarray(w, float) * Q / 2, k))
    def flush(self, colour=INK, over=1): 
        if self.lines: self.c = blend(self.c, colour, np.clip(brush((self.w, self.h), self.lines, over, 0.6), 0, 1)); self.lines = []

    def fold(self, P, width, colour, light=None, side=1, within=None, k=0.75):
        """A fold in heavy cloth: an ink line with a soft shadow lying to one side of it and a paler ridge on the other."""
        P = np.array(smooth_open(P)); n = np.gradient(P, axis=0); n = np.stack([-n[:, 1], n[:, 0]], 1) / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-6); taper = np.sin(G(0.08, 1, len(P)) * PI * 0.92) ** 0.7
        for off, col, a in ((side, colour, k),) + (((-side, light, k * 0.45),) if light else ()):
            s = self.soft([((P + n * off * width * 0.42), width * 0.5 * taper, 1.0)], width * 0.30); s = s * within if within is not None else s; self.c = blend(self.c, col, s * a)
        self.ink(P, 2.2 * taper + 0.3)

    def soft(self, lines, blur):
        q = 3; s = brush((self.w // q, self.h // q), [(np.asarray(P) * Q / q, np.maximum(np.asarray(w, float) * Q / q, 0.5), k) for P, w, k in lines], 1, blur * Q / q); s = ndi.zoom(s, (self.h / s.shape[0], self.w / s.shape[1]), order=1); return s[:self.h, :self.w]

    def drawn(self, fn, over=2):
        """Mask of whatever fn draws: it gets an ImageDraw and a function that turns sheet units into its pixels."""
        im = Image.new("L", (self.w * over, self.h * over)); fn(ImageDraw.Draw(im), Q * over); return np.asarray(im.resize((self.w, self.h), Image.LANCZOS), np.float32) / 255


def smooth_open(P, n=14):
    from scipy.interpolate import CubicSpline
    P = np.asarray(P, float); return CubicSpline(np.arange(len(P)), P)(G(0, len(P) - 1, n * (len(P) - 1)))

def both(pts): return [(M + x, y) for x, y in pts] + [(M - x, y) for x, y in pts[::-1]]
def mirror(pts, s): return [(M + s * x, y) for x, y in pts]

def brocade(s, char, size, seed):
    if (char, size) not in s.woven: s.woven[char, size] = weave_(s, char, size, seed)
    return s.woven[char, size]

def weave_(s, char, size, seed):
    """Woven ground: roundels with a character, joined by scrolling cloud."""
    f = ImageFont.truetype(FONT, int(size * 0.78 * Q * 2)); r = np.random.default_rng(seed)
    def draw(d, k):
        for j in range(int(H / size) + 1):
            for i in range(int(W / size / 1.5) + 2):
                x, y = (i + 0.5 * (j % 2)) * size * 1.5 + r.normal(0, 1), j * size * 0.95; R = size * 0.52; d.ellipse([(x - R) * k, (y - R) * k, (x + R) * k, (y + R) * k], outline=255, width=int(1.6 * k)); d.text((x * k, y * k), char, font=f, fill=235, anchor="mm")
                for sg in (-1, 1):
                    cx, cy = x + sg * size * 0.75, y + size * 0.05; a = G(0, 4.6, 26); q = size * 0.17 * (1 - a / 6.0); d.line([((cx + sg * u * math.cos(t)) * k, (cy + u * math.sin(t)) * k) for u, t in zip(q, a)], fill=210, width=int(1.5 * k), joint="curve")
    return s.drawn(draw)

def fur(s, m, colour, n, length, lean, seed):
    r = np.random.default_rng(seed); yy, xx = np.nonzero(m[::4, ::4] > 0.5); i = r.integers(0, len(xx), n); L = []
    for x, y in zip(xx[i] * 4 / Q, yy[i] * 4 / Q): a = lean + r.normal(0, 0.35) + 0.25 * math.sin(x / 40); l = length * r.uniform(0.5, 1.2); L.append(([(x, y), (x + l * 0.5 * math.cos(a), y + l * 0.5 * math.sin(a)), (x + l * math.cos(a + 0.2), y + l * math.sin(a + 0.2))], [1.2, 0.9, 0.3], r.uniform(0.3, 0.9)))
    return brush((s.w, s.h), [(np.asarray(P) * Q, np.asarray(w) * Q / 2, k) for P, w, k in L], 1, 0.4) * m

def visage(s, lady, cy=462.0):
    """Frontal face in thin layers: bone and flesh as soft light and shade, then lids, irises, brows and lips drawn with a fine brush."""
    X, Y = s.X - M, s.Y - cy; ax = np.abs(X); r = s.r; b = lambda cx, y, sx, sy: np.exp(-((ax - cx) / sx) ** 2 - ((Y - y) / sy) ** 2)
    out = both([(0, 306), (62, 314), (104, 352), (118, 420), (113, 492), (92, 556), (52, 604), (0, 621)]); [s.shape(mirror([(108, 424), (128, 412), (134, 446), (126, 494), (110, 506)], k), "#c4a37c", "#7e5638", 9, 0.8, 1.5) for k in (-1, 1)]; s.flush(); m = s.shape(out, "#d3b78f", "#94694a", 20, 0.62, 1.7)
    s.c = blend(s.c, "#8c5d3e", m * np.clip(0.42 * b(52, -4, 38, 15) + 0.32 * b(16, 34, 7, 34) + 0.42 * b(17, 59, 13, 6) + 0.30 * b(0, 108, 34, 6) + 0.28 * b(78, 66, 22, 50) + 0.24 * b(0, 78, 6, 10) + 0.22 * b(100, 10, 14, 60), 0, 0.8)); s.c = blend(s.c, "#ecd9b6", m * np.clip(0.55 * b(0, 26, 8, 36) + 0.45 * b(0, 53, 10, 8) + 0.42 * b(56, 46, 24, 18) + 0.35 * b(0, -70, 52, 32) + 0.32 * b(0, 128, 24, 12), 0, 0.75)); s.c = blend(s.c, "#b0573c", m * (0.16 if not lady else 0.34) * b(62, 50, 34, 26))
    t = G(0, 1, 24)
    for k in (-1, 1):
        x = 27 + 55 * t; up = -1 - 10 * np.sin(t * PI) ** 0.8 - 5 * t; lo = 0 + 6.5 * np.sin(t * PI) - 5 * t; eye = s.mask([*zip(M + k * x, cy + up), *zip(M + k * x[::-1], cy + lo[::-1])], False); s.c = blend(s.c, "#d9ccb0", eye); d = np.hypot(s.X - (M + k * 53), s.Y - (cy - 4)); s.c = blend(s.c, "#4a2c18", eye * step(d, 10.2, 9.0)); s.c = blend(s.c, "#0e0908", eye * np.maximum(step(d, 5.2, 4.2), 0.8 * step(np.abs(d - 9.6), 1.2, 0.4))); s.c = blend(s.c, "#5a3a26", eye * 0.5 * step(s.Y - cy - np.interp(np.abs(s.X - M), x, up), 6, 0))
        s.ink(np.c_[M + k * x, cy + up], [0.9, 2.6, 2.9, 2.2, 0.8]); s.ink(np.c_[M + k * x, cy + lo], [0.5, 1.0, 1.0, 0.7], 0.7); s.ink(np.c_[M + k * (30 + 50 * t), cy - 11 - 10 * np.sin(t * PI * 0.92)], [0.4, 1.2, 1.0, 0.4], 0.65); s.ink(np.c_[M + k * (32 + 42 * t), cy + 14 + 4 * np.sin(t * PI)], [0.3, 0.7, 0.3], 0.35)
        for q in range(46 if not lady else 26): u = q / 45 if not lady else q / 25; x0, y0 = 22 + 66 * u, cy - 34 - 11 * math.sin(u * PI * 0.75) + r.normal(0, 1.3 if not lady else 0.5); s.ink([(M + k * x0, y0 + 2.5), (M + k * (x0 + 5), y0 - 1), (M + k * (x0 + 11), y0 + 0.5)], [0.6, 1.3, 0.3], 0.62)
        s.ink([(M + k * 11, cy + 57), (M + k * 18, cy + 52), (M + k * 21, cy + 59), (M + k * 15, cy + 63)], [0.6, 1.3, 1.2, 0.5], 0.75)
        if not lady: s.ink([(M + k * 26, cy + 58), (M + k * 40, cy + 76), (M + k * 46, cy + 98)], [0.4, 1.0, 0.3], 0.5); [s.ink([(M + k * 86, cy - 4 + q * 5), (M + k * 98, cy - 7 + q * 8)], [0.8, 0.2], 0.4) for q in range(3)]
    if not lady: [s.ink([(M - 46, cy - 72 - q * 13), (M, cy - 68 - q * 14), (M + 46, cy - 72 - q * 13)], [0.2, 0.8, 0.2], 0.35) for q in range(2)]
    s.ink([(M - 9, cy + 6), (M - 11, cy + 40), (M - 12, cy + 54), (M, cy + 62), (M + 11, cy + 56)], [0.3, 0.7, 1.0, 1.2, 0.6], 0.55); u = G(-1, 1, 30); w = 27 if lady else 34; s.shape([*zip(M + w * u, cy + 88 - 7 * (1 - np.abs(u) ** 1.5) + 4 * np.exp(-(u / 0.2) ** 2)), *zip(M + w * u[::-1], cy + 88 + 10 * (1 - np.abs(u[::-1]) ** 1.8))], "#8e3a28" if not lady else "#96261a", "#5e2016", 5, 0.5, 0, False); s.ink(np.c_[M + (w + 4) * u, cy + 88 + 1.5 * np.cos(u * 6)], [0.4, 1.7, 1.2, 1.7, 0.4]); s.flush()

def beard(s, cy=462.0):
    r = s.r; L = []
    for q in range(230): x = r.normal(0, 19); y0 = cy + 112 + abs(x) * -0.05 + r.uniform(0, 26); l = r.uniform(70, 185) * math.exp(-(x / 34) ** 2); L.append(([(M + x, y0), (M + x * 1.25 + r.normal(0, 3), y0 + l * 0.5), (M + x * 0.9 + r.normal(0, 7), y0 + l)], [0.7, 1.0, 0.2], r.uniform(0.35, 0.95)))
    for k in (-1, 1):
        for q in range(70): t = q / 70; x0 = 6 + 30 * t; L.append(([(M + k * x0, cy + 76 + 5 * t), (M + k * (x0 + 14 + 10 * t), cy + 86 + 12 * t), (M + k * (x0 + 19 + 10 * t + r.normal(0, 3)), cy + 112 + 60 * t * r.uniform(0.6, 1.1))], [0.6, 1.0, 0.2], r.uniform(0.4, 0.9)))
        for q in range(46): x, y = 104 - q * 0.2, cy + 62 + q * 0.8; L.append(([(M + k * x, y), (M + k * (x + r.normal(-1, 2)), y + 40), (M + k * (x - 8 + r.normal(0, 4)), y + r.uniform(60, 105))], [0.5, 0.8, 0.2], r.uniform(0.25, 0.7)))
    for P, w, k in L: s.ink(P, w, k)
    s.flush("#40372f")

def crown(s):
    """凤冠: kingfisher-blue plates, gold phoenixes and strings of pearls."""
    r = s.r; s.shape(both([(0, 196), (70, 204), (126, 246), (146, 308), (128, 360), (96, 352), (60, 330), (0, 322)]), "#1c3a4a", "#0c161c", 20, 0.8, 2.2); 
    for _ in range(150):
        a, q = r.uniform(PI, 2 * PI), r.uniform(0.2, 1.0); x, y = M + 136 * q * math.cos(a), 326 + 122 * q * math.sin(a); R = r.uniform(4, 9); s.shape([(x + R * math.cos(t) * 1.25, y + R * math.sin(t)) for t in G(0, 5.5, 7)], *(("#2f7f92", "#123e4c"), ("#c8983c", "#6d4714"), ("#2b6d86", "#0f3444"), ("#a8322a", "#561410"))[r.integers(0, 4)], 3, 0.6, 0.9)
    pearl = []
    def beads(P, R): P = np.array(smooth_open(P)); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; [pearl.append((np.interp(t, L, P[:, 0]), np.interp(t, L, P[:, 1]), R)) for t in np.arange(0, L[-1], R * 2.05)]
    beads([(M - 122, 348), (M - 60, 326), (M, 318), (M + 60, 326), (M + 122, 348)], 5.0); beads([(M - 132, 312), (M - 64, 286), (M, 278), (M + 64, 286), (M + 132, 312)], 4.0); beads([(M - 108, 262), (M, 232), (M + 108, 262)], 3.4)
    for k in (-1, 1):
        for q in range(4): x = 138 + q * 13; beads([(M + k * (x - 6), 322 + q * 6), (M + k * (x + 2), 420), (M + k * (x - 2 + 3 * q), 540 + 26 * (q % 2))], 3.6); s.shape([(M + k * (x - 2 + 3 * q) + 7 * math.cos(t), 552 + 26 * (q % 2) + 11 * math.sin(t)) for t in G(0, 5.5, 7)], "#a8322a", "#561410", 4, 0.6, 1.0)
        a = G(0, 1, 9); s.shape([(M + k * (128 + 78 * u - 6), 268 - 60 * u ** 0.7 + 22 * math.sin(u * 7)) for u in a] + [(M + k * (128 + 78 * u + 8), 292 - 52 * u ** 0.7 + 22 * math.sin(u * 7)) for u in a[::-1]], "#c8983c", "#6d4714", 6, 0.7, 1.4)
    s.flush()
    for x, y, R in pearl: d = np.s_[int((y - R - 2) * Q):int((y + R + 3) * Q), int((x - R - 2) * Q):int((x + R + 3) * Q)]; e = np.hypot(s.X[d] - x, s.Y[d] - y) / R; hi = np.hypot(s.X[d] - x + R * 0.3, s.Y[d] - y + R * 0.35) / R; s.c[d] = blend(s.c[d], "#3a2a1c", step(e, 1.22, 1.08) * 0.8); s.c[d] = blend(s.c[d], "#b8a888", step(e, 1.0, 0.86)); s.c[d] = blend(s.c[d], "#f1e8d2", step(hi, 0.75, 0.1))

def official_hat(s):
    """乌纱帽: stiffened black gauze with two flat wings."""
    for k in (-1, 1): s.shape(mirror([(116, 318), (190, 303), (292, 296), (322, 309), (322, 327), (292, 336), (190, 338), (116, 340)], k), "#1b1719", "#0a0809", 8, 0.8, 1.4); s.ink(mirror([(118, 329), (220, 319), (318, 318)], k), [0.8, 1.0, 0.5], 0.5)
    s.shape(both([(0, 208), (58, 212), (92, 244), (100, 286), (0, 292)]), "#211c1e", "#0a0809", 18, 0.8, 1.8); s.shape(both([(0, 262), (70, 266), (116, 290), (126, 346), (100, 362), (48, 350), (0, 347)]), "#1c1719", "#090708", 16, 0.85, 1.8); s.flush("#070506"); gauze = 0.5 + 0.5 * np.sin(s.X * 1.3) * np.sin(s.Y * 1.3); s.c = blend(s.c, "#4a4144", 0.30 * gauze * (s.c.sum(-1) < 100) * np.exp(-((s.X - M + 34) / 40) ** 2) * (s.Y < 360)); s.ink([(M - 112, 350), (M, 336), (M + 112, 350)], [1, 2.5, 1], 0.6); s.flush("#6a5a3a")

def badge(s, x0, y0, x1, y1):
    """补子: a white crane over waves, sun and cloud, in flat stitch."""
    w, h = x1 - x0, y1 - y0; s.shape([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], "#1f2c48", "#0e1524", 20, 0.6, 0, False); inside = ((s.X > x0) & (s.X < x1) & (s.Y > y0) & (s.Y < y1)).astype(np.float32); P = lambda u, v: (x0 + u * w, y0 + v * h)
    for k in range(4):
        for i in range(-1, 9): c = P((i + 0.5 * (k % 2)) / 7.5, 1.03 - 0.075 * (3 - k)); [s.shape([(c[0] + R * math.cos(t), min(c[1] + R * math.sin(t), y1)) for t in G(PI, 2 * PI, 9)], col, "#12303a", 3, 0.4, 0, False, None, inside) for R, col in ((w * 0.095, "#2c6a78"), (w * 0.062, "#c9b98e"), (w * 0.034, "#2f5f8a"))]
    for u, v, q in ((0.16, 0.18, 1), (0.80, 0.14, -1), (0.86, 0.46, 1), (0.13, 0.52, -1), (0.52, 0.10, 1)): [s.shape([(P(u, v)[0] + dx * w + R * w * math.cos(t), P(u, v)[1] + dy * w + R * w * 0.7 * math.sin(t)) for t in G(0, 5.6, 8)], "#b8862f" if (n + int(u * 10)) % 2 else "#7e9a80", "#4a3414", 3, 0.5, 0.8) for n, (dx, dy, R) in enumerate(((0, 0, 0.055), (0.07 * q, 0.012, 0.042), (-0.06 * q, 0.015, 0.038)))]
    s.shape([(P(0.24, 0.30)[0] + w * 0.075 * math.cos(t), P(0.24, 0.30)[1] + w * 0.075 * math.sin(t)) for t in G(0, 5.7, 10)], "#a8301e", "#5e140c", 5, 0.5, 0.9); body = [(0.44, 0.44), (0.56, 0.42), (0.64, 0.50), (0.60, 0.60), (0.50, 0.63), (0.42, 0.56)]
    for wing in ([(0.46, 0.50), (0.34, 0.34), (0.20, 0.36), (0.12, 0.44), (0.24, 0.52), (0.36, 0.58)], [(0.58, 0.48), (0.70, 0.30), (0.86, 0.28), (0.92, 0.36), (0.80, 0.48), (0.66, 0.57)]): s.shape([P(*p) for p in wing], "#d8cdb0", "#6f6650", 7, 0.6, 1.0); c = P(*wing[0]); [s.ink([(c[0] * 0.7 + P(*p)[0] * 0.3, c[1] * 0.7 + P(*p)[1] * 0.3), P(*p)], [0.4, 1.4], 0.7) for p in np.array(wing)[2:5]]
    s.shape([P(*p) for p in body], "#e2d8bd", "#7c725a", 8, 0.6, 1.0); s.ink([P(0.46, 0.46), P(0.40, 0.36), P(0.45, 0.27), P(0.52, 0.24)], [6, 4.6, 4.0, 3.0], 1); s.flush("#dcd1b4"); s.ink([P(0.52, 0.24), P(0.62, 0.27)], [1.8, 0.4]); s.ink([P(0.55, 0.62), P(0.60, 0.74)], [1, 0.6]); s.ink([P(0.50, 0.62), P(0.47, 0.75)], [1, 0.6]); s.flush(); s.shape([(P(0.515, 0.222)[0] + 3 * math.cos(t), P(0.515, 0.222)[1] + 2.4 * math.sin(t)) for t in G(0, 5, 6)], "#b02a1a", "#701408", 2, 0.3, 0)
    s.flush(); f = [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)]; s.ink(f, [5, 5]); s.flush("#a87a2e"); s.ink([(x0 - 4, y0 - 4), (x1 + 4, y0 - 4), (x1 + 4, y1 + 4), (x0 - 4, y1 + 4), (x0 - 4, y0 - 4)], [1.1, 1.1]); s.flush(); st = 0.5 + 0.5 * np.sin((s.X + s.Y) * 2.2); s.c *= 1 - 0.12 * (st * inside)[..., None]

def portrait(path, robe, dark, trim, lady=False, ruined=None, seed=0):
    s = Sheet(seed); lo, md, fn = fbm(s.h, s.w, 2.9, seed + 40), fbm(s.h, s.w, 2.0, seed + 41, 10), fbm(s.h, s.w, 1.0, seed + 42, 80); gold = "#b58a3c"
    # carpet: rows of cloud and flowers, no perspective, as they were painted
    s.shape([(-20, 1500), (W + 20, 1500), (W + 20, H + 20), (-20, H + 20)], "#6d3322", "#3a1810", 60, 0.4, 2, False, (brocade(s, "万", 84, seed), "#b08a4a", 0.42)); [s.ink([(0, y), (W, y)], [w_, w_], 0.8) for y, w_ in ((1512, 5), (1526, 1.5), (1770, 3))]; s.flush("#b08a4a")
    # chair: curved top rail with scrolled ends, brocade cover hanging over the back, front legs
    for k in (-1, 1): s.shape(mirror([(250, 700), (268, 690), (300, 1050), (322, 1560), (292, 1570), (270, 1060)], k), "#4b2416", "#1c0b06", 7, 0.8, 1.6); s.shape(mirror([(270, 1030), (410, 1040), (446, 1066), (440, 1092), (402, 1088), (272, 1078)], k), "#4b2416", "#1c0b06", 9, 0.8, 1.6); s.shape(mirror([(388, 1080), (412, 1080), (420, 1620), (384, 1620)], k), "#4b2416", "#1c0b06", 8, 0.8, 1.6, False)
    s.shape(both([(0, 556), (150, 560), (262, 580), (330, 616), (352, 596), (372, 616), (352, 650), (316, 650), (246, 616), (140, 596), (0, 592)]), "#4b2416", "#1c0b06", 10, 0.8, 1.8); s.shape(both([(0, 572), (140, 578), (226, 600), (238, 860), (244, 1200), (0, 1210)]), "#7c2a1c" if not lady else "#2c4a58", "#33100a" if not lady else "#10222a", 34, 0.7, 1.8, True, (brocade(s, "寿", 62, seed + 1), gold, 0.50)); s.flush()
    # robe: skirt, then body, then the great sleeves
    pat = brocade(s, "寿" if lady else "云", 92, seed + 2); weave = (pat, gold if lady else dark, 0.52 if lady else 0.60)
    skirt = s.shape(both([(0, 1080), (270, 1090), (318, 1240), (346, 1440), (372, 1590), (290, 1622), (150, 1634), (0, 1626)]), robe, dark, 46, 0.80, 2.4, True, weave)
    for x0, x1, x2, w_, sd in ((30, 26, 14, 60, 1), (92, 118, 112, 70, 1), (176, 214, 236, 76, 1), (236, 288, 322, 50, 1), (60, 66, 58, 30, -1), (140, 168, 178, 34, -1)): [s.fold([(M + k * x0, 1230), (M + k * x1, 1420), (M + k * x2, 1612)], w_, dark, None, sd * k, skirt) for k in (-1, 1)]
    s.flush(); hem = s.mask(both([(0, 1592), (150, 1600), (290, 1588), (372, 1556), (380, 1590), (290, 1622), (150, 1634), (0, 1626)])) * skirt; s.c = blend(s.c, trim, hem * 0.9); s.c = blend(s.c, gold, hem * brocade(s, "回", 30, 3) * 0.7); s.ink([(M - 368, 1558), (M - 290, 1588), (M - 150, 1600), (M, 1593), (M + 150, 1600), (M + 290, 1588), (M + 368, 1558)], [1.5, 1.5]); s.flush()
    body = s.shape(both([(0, 640), (84, 634), (180, 676), (246, 740), (286, 900), (300, 1120), (0, 1190)]), robe, dark, 50, 0.72, 2.4, True, weave); [s.fold(P, w_, dark, None, sd * k, body, 0.7) for k in (-1, 1) for P, w_, sd in ((mirror([(150, 700), (190, 860), (196, 1060)], k), 56, 1), (mirror([(96, 1090), (150, 1130), (230, 1120)], k), 34, 1), (mirror([(60, 700), (110, 790), (126, 930)], k), 26, -1))]; s.flush()
    for k in (-1, 1):
        sl = s.shape(mirror([(206, 690), (262, 742), (330, 900), (410, 1080), (436, 1210), (410, 1330), (330, 1396), (212, 1392), (96, 1330), (26, 1244), (22, 1178), (110, 1172), (200, 1130), (222, 1010), (206, 850)], k), robe, dark, 48, 0.78, 2.6, True, weave)
        for P, w_, sd in (([(236, 760), (292, 960), (318, 1130), (262, 1230)], 74, 1), ([(276, 830), (356, 1040), (376, 1200), (330, 1320)], 62, 1), ([(212, 1010), (232, 1100), (180, 1190), (90, 1220)], 50, -1), ([(300, 1180), (260, 1290), (170, 1300), (80, 1240)], 60, 1), ([(394, 1140), (404, 1240), (360, 1340)], 40, 1), ([(214, 890), (246, 960), (300, 1000)], 30, -1)): s.fold(mirror(P, k), w_, dark, None, sd * k, sl, 0.75)
        cuff = s.shape(mirror([(24, 1172), (64, 1168), (120, 1236), (178, 1300), (250, 1378), (212, 1394), (96, 1332), (26, 1246)], k), trim, "#0f0c0c", 16, 0.65, 2.0, True, (brocade(s, "回", 30, 3), gold, 0.6)); s.flush()
    s.shape(both([(0, 1160), (30, 1162), (44, 1190), (36, 1238), (0, 1250)]), "#cdbd98", "#7d6c4e", 14, 0.7, 1.6); s.ink([(M, 1166), (M - 4, 1206), (M, 1246)], [0.6, 1.4, 0.6]); s.flush()
    if lady:                                                        # 霞帔: two embroidered bands that meet in a pendant
        for k in (-1, 1): s.shape(mirror([(66, 640), (116, 652), (92, 820), (64, 1010), (30, 1130), (4, 1120), (14, 1000), (38, 800)], k), "#1d2c4c", "#0a1020", 14, 0.7, 2.0, True, (brocade(s, "福", 46, 9), gold, 0.75)); s.ink(mirror([(110, 656), (86, 820), (58, 1010), (28, 1124)], k), [2.2, 2.2]); s.flush(gold)
        s.shape(both([(0, 1108), (18, 1130), (22, 1158), (0, 1186)]), "#c8983c", "#6d4714", 7, 0.7, 1.6)
    else:
        P = [(M + 296 * math.sin(a), 1058 + 62 * math.cos(a)) for a in G(-1.25, 1.25, 40)]; s.ink(P, [17, 19, 17], 1); s.flush("#1b1112")      # loose jade belt
        for a in G(-1.05, 1.05, 9): x, y = M + 296 * math.sin(a), 1058 + 62 * math.cos(a); w_ = 15 * math.cos(a) + 3; s.shape([(x - w_, y - 11), (x + w_, y - 11), (x + w_, y + 11), (x - w_, y + 11)], "#b9b48c", "#5f6a4c", 5, 0.6, 1.3, False)
        badge(s, M - 112, 792, M + 112, 1012)
    s.shape(both([(0, 590), (54, 592), (76, 628), (92, 664), (52, 706), (0, 722)]), "#d2c6a4", "#7d6c4e", 12, 0.7, 1.8); s.shape(both([(0, 580), (44, 584), (54, 630), (32, 668), (0, 680)]), "#c9a981", "#80573a", 14, 0.7, 1.2); s.ink([(M - 88, 668), (M - 50, 712), (M, 728), (M + 50, 712), (M + 88, 668)], [5, 7, 5]); s.flush(dark)
    [s.shape(mirror([(8, 1628), (58, 1622), (112, 1640), (120, 1672), (66, 1686), (10, 1676)], k), "#17131a", "#070608", 10, 0.6, 1.6) for k in (-1, 1)]; [s.ink(mirror([(12, 1677), (66, 1687), (118, 1674)], k), [4, 5, 4]) for k in (-1, 1)]; s.flush("#c9bd9c")
    visage(s, lady); lady or beard(s); crown(s) if lady else official_hat(s); s.flush(); aged(s, ruined, lo, md, fn); save(s.c, path)

def aged(s, ruined, lo, md, fn):
    X, Y, c = s.X, s.Y, s.c; r = np.random.default_rng(s.seed + 5); g = lambda b, seed, l=0.0, st=1.0: fbm(s.h, s.w, b, s.seed + seed, l, st); thin = step(0.5 * md + 0.6 * fn + 0.5 * lo, 1.1, 2.0); c = blend(c, SILK, thin * 0.55)
    if ruined == "scratched":                                       # somebody went at the face with a nail
        L = []
        for _ in range(95): x, y, a, l = M + r.normal(0, 46), 462 + r.normal(0, 62), r.choice([1.15, 1.9], p=[0.75, 0.25]) + r.normal(0, 0.20), r.gamma(3, 26); u = G(-1, 1, 7); P = np.c_[x + l * u * math.cos(a) + r.normal(0, 1.6, 7), y + l * u * math.sin(a) + r.normal(0, 1.6, 7)]; L.append((P * Q, np.array([0.2, 1.4, 2.6, 1.8, 0.3]) * r.uniform(0.4, 1.5) * Q / 2, r.uniform(0.6, 1)))
        k = brush((s.w, s.h), L, 1, 0.5); k = np.clip(k * step(fn, -2.0, -0.6), 0, 1); sh = np.roll(k, (3, 3), (0, 1)); c = blend(c, "#1a100a", 0.7 * sh); c = blend(c, "#c9b184", k); hole = step(0.9 * md + 2.6 * np.exp(-np.hypot((X - M - 22) / 34, (Y - 440) / 46) ** 2), 2.4, 2.6); c = blend(c, "#c9b184", step(hole, 0, 0.5)); c = blend(c, "#0d0806", step(hole, 0.55, 0.95))
    if ruined == "stained":                                         # damp has eaten the face and run down from it
        d = np.hypot((X - M) / 122, (Y - 470) / 150) + 0.13 * md + 0.10 * lo; run = np.exp(-((X - M - 34 - 9 * np.sin(Y / 70)) / (26 + 0.02 * (Y - 500))) ** 2) * step(Y, 500, 640) * step(1180 - Y, 0, 420); d = np.minimum(d, 1.55 - 1.05 * run + 0.12 * md); c = blend(c, "#3a2616", 0.85 * step(d, 1.40, 0.95)); c = blend(c, "#120b07", 0.93 * step(d, 1.05, 0.62))
        for q, a in ((1.40, 0.55), (1.22, 0.35), (1.06, 0.45)): c = blend(c, "#1d120a", a * np.exp(-((d - q) / 0.022) ** 2))
        c = blend(c, "#5f6a55", 0.55 * step(fn + 0.8 * md, 1.9, 2.5) * step(d, 1.3, 0.9))
    crack = np.zeros((s.h, s.w), np.float32); y = 40.0              # rolled up for decades: cracks run right across
    while y < H: k = r.uniform(0.15, 1.0) ** 2; wob = 2.0 * np.interp(np.arange(s.w), np.arange(0, s.w + 60, 60), np.cumsum(r.normal(0, 0.5, s.w // 60 + 2))[:s.w // 60 + 2]); e = np.abs(Y - y - wob[None]) + 0.7 * np.abs(fn); crack = np.maximum(crack, k * step(e, 2.2, 0.6) * step(md + 0.8 * lo, -1.6 + 1.2 * (1 - k), 0.4)); y += r.gamma(2.4, 17)
    c = blend(c, "#2e2012", crack * 0.62); c = blend(c, "#c9b184", 0.55 * np.roll(crack, 3, 0) * step(fn + md, 0.6, 1.6)); wet = 0.8 * lo + 0.35 * md + 1.9 * np.exp(-Y / 170) - 0.5 * np.exp(-np.hypot((X - M) / 200, (Y - 462) / 200) ** 2); c = blend(c, "#5b4224", 0.38 * step(wet, 1.05, 1.5)); c = blend(c, "#36240f", 0.55 * np.exp(-((wet - 1.10) / 0.030) ** 2)); drip = g(2.0, 43, 3, 0.05) + 0.3 * lo; c = blend(c, "#3f2d18", 0.38 * step(drip, 1.1, 2.4))
    warp = 0.5 + 0.5 * np.sin(X * Q * 1.55) * np.sin(Y * Q * 1.55); c = c * (0.93 + 0.07 * warp + 0.028 * fn + 0.05 * lo)[..., None]; smoke = 1 - 0.30 * np.exp(-Y / 420) - 0.16 * np.exp(-np.minimum(X, W - X) / 60); grey = c.mean(-1, keepdims=True); s.c = ((c * 0.86 + grey * 0.14) * np.array([1.0, 0.95, 0.84]) * smoke[..., None]).astype(np.float32); spots = step(fbm(s.h, s.w, 1.2, s.seed + 77, 60), 3.1, 3.5); s.c = blend(s.c, "#3a2a18", 0.7 * spots)

SITTERS = dict(portrait_a=("#24355c", "#0c1328", "#7d2a1e", False, None, 1), portrait_b=("#8a261a", "#3a0b07", "#1d3a5c", True, "stained", 2), portrait_c=("#274a3c", "#0b1d16", "#7a2a1c", False, "scratched", 3))

def paint(folder):
    out = {}
    for k, how in SITTERS.items():
        out[k] = os.path.join(folder, f"{k}_silk.png"); os.path.exists(out[k]) or portrait(out[k], *how)
    return out
