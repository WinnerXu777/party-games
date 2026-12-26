"""The cellar's own pictures, on two sheets of 1024 x 1024.

    python papers.py sheets

cellar_flat    the painted stage flat (a river, mountains, an empty pavilion, nobody), its bare back, and three paper labels: 行头 costumes, 皮影 shadow puppets, 斗笠 hats
cellar_traces  what lies on other things and lets them show through (alpha): two cobwebs, damp, standing water, soot, the shadow puppet
"""
import math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

N = 1024; PI = math.pi; FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf")
FLAT = dict(scene=(0, 0, 712, 1024), bare=(720, 0, 304, 420), costumes=(720, 428, 140, 280), puppets=(872, 428, 140, 280), hats=(720, 716, 140, 280))
TRACES = dict(web=(0, 0, 512, 512), veil=(512, 0, 512, 300), damp=(0, 512, 512, 512), water=(512, 640, 384, 384), soot=(900, 640, 124, 384), puppet=(512, 300, 512, 336))

def cut(sheet, name, inset=1.5):
    """Its place on the sheet as furniture.picture wants it: left, bottom, right, top from 0 to 1."""
    x, y, w, h = sheet[name]; return ((x + inset) / N, 1 - (y + h - inset) / N, (x + w - inset) / N, 1 - (y + inset) / N)

def fbm(h, w, beta, seed, stretch=1.0, lo=0.0):
    r = np.random.default_rng(seed); fy = np.fft.fftfreq(h)[:, None] * max(h, w); fx = np.fft.rfftfreq(w)[None] * max(h, w) * stretch; f = np.hypot(fy, fx); f[0, 0] = 1; s = np.fft.rfft2(r.standard_normal((h, w))) * f ** (-beta / 2); s[f < lo] = 0; s[0, 0] = 0; a = np.fft.irfft2(s, (h, w)); return a / a.std()
def step(a, x0, x1): t = np.clip((a - x0) / (x1 - x0), 0, 1); return t * t * (3 - 2 * t)
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def over(c, col, a): return c + (rgb(col) - c) * np.clip(a, 0, 1)[..., None]
def drawn(w, h, fn, blur=0.0, o=3):
    im = Image.new("L", (w * o, h * o)); fn(ImageDraw.Draw(im), o); im = im.resize((w, h), Image.LANCZOS); im = im.filter(ImageFilter.GaussianBlur(blur)) if blur else im; return np.asarray(im, float) / 255


def scene(w=712, h=1024):
    """Ink and thin mineral colour on two widths of cotton, as a stage painter lays it down: far hills first, mist between, the near bank last. Then forty years of damp."""
    Y, X = np.mgrid[0:h, 0:w].astype(float); r = np.random.default_rng(12); c = np.ones((h, w, 3)) * rgb("#a99a78"); c = over(c, "#8d8a74", step(Y, 420, 0) * 0.45); wash = fbm(h, w, 2.6, 3)
    def ridge(base, amp, rough, seed, peaks):
        q = np.random.default_rng(seed); x = np.arange(w); y = np.zeros(w)
        for px, ph, pw in peaks: y = np.maximum(y, ph * np.exp(-np.abs((x - px) / pw) ** 1.45))
        for k in range(1, 8): y += rough * amp / 1.7 ** k * np.interp(x, np.linspace(0, w, 4 * 2 ** k), q.uniform(-1, 1, 4 * 2 ** k))
        return base - y
    def hill(c, top, ink, tint, dark, foot, seed):
        d = Y - top[None]; m = step(d, -1.2, 1.2); f = fbm(h, w, 1.9, seed, 2.6); rib = np.sin((X + 26 * f + 0.35 * d) * 0.085 + 2.2 * f) ; fade = np.exp(-np.clip(d, 0, None) / foot); c = over(c, tint, m * fade * 0.62 * (0.8 + 0.2 * wash)); c = over(c, ink, m * fade * dark * (0.35 + 0.45 * step(rib, 0.1, 0.95) + 0.25 * step(f, 0.2, 1.4))); return over(c, ink, np.exp(-np.abs(d) / 1.6) * dark * (0.55 + 0.35 * step(f, -0.6, 0.6)))
    c = hill(c, ridge(360, 60, 0.35, 5, [(120, 120, 70), (300, 60, 90), (560, 165, 62), (670, 90, 60)]), "#4c5a5e", "#7f8f8c", 0.42, 70, 21)
    c = hill(c, ridge(470, 80, 0.45, 6, [(60, 210, 70), (215, 285, 52), (330, 140, 60), (640, 215, 80)]), "#2f3c40", "#5c7a74", 0.66, 105, 22)
    c = hill(c, ridge(585, 80, 0.55, 7, [(20, 300, 62), (130, 190, 70), (690, 330, 56), (585, 130, 60)]), "#232a2b", "#496a5a", 0.85, 120, 23)
    c = over(c, "#b5a887", 0.55 * np.exp(-((Y - 560 + 14 * wash) / 34) ** 2) * step(fbm(h, w, 3.0, 31, 0.3), -1.2, 0.8))                                      # mist lying on the water
    water = step(Y, 585, 640); c = over(c, "#7f8a7c", water * 0.55); f = fbm(h, w, 2.0, 41, 0.16)
    c = over(c, "#39443f", water * 0.42 * step(np.sin(Y * (0.55 - 0.00028 * Y) + 1.6 * f), 0.72, 1.0) * step(f, -0.3, 0.9)); c = over(c, "#2f3a3a", water * 0.25 * np.exp(-((X - 20) / 90) ** 2) + water * 0.28 * np.exp(-((X - 690) / 70) ** 2))
    bank = 812 - 74 * np.exp(-((np.arange(w) - 470) / 150) ** 2) + 26 * np.sin(np.arange(w) / 95) + 7 * np.interp(np.arange(w), np.linspace(0, w, 60), r.uniform(-1, 1, 60)); bank = np.where(np.arange(w) < 250, bank + (250 - np.arange(w)) * 0.75, bank); c = hill(c, bank, "#1b1d1b", "#57604a", 0.95, 170, 24)
    # the empty pavilion on the bank: six posts, a swept roof, one railing, no one in it
    px, py = 478, 742; ink = lambda d, o: None
    def roof(d, o):
        P = lambda *q: [((px + a) * o, (py + e) * o) for a, e in q]
        d.polygon(P((-122, -108), (-96, -112), (-62, -128), (-34, -154), (-9, -184), (9, -184), (34, -154), (62, -128), (96, -112), (122, -108), (92, -97), (-92, -97)), fill=255); d.ellipse([(px - 8) * o, (py - 206) * o, (px + 8) * o, (py - 184) * o], fill=255); d.line(P((-122, -108), (-131, -118)), fill=255, width=4 * o); d.line(P((122, -108), (131, -118)), fill=255, width=4 * o)
    def tiles(d, o):
        for k in range(-9, 10): d.line([((px + k * 1.1) * o, (py - 180) * o), ((px + k * 5.2) * o, (py - 136) * o), ((px + k * 10.6) * o, (py - 100) * o)], fill=255, width=o)
    def posts(d, o):
        for a in (-80, -44, 44, 80): d.line([((px + a) * o, (py - 98) * o), ((px + a) * o, (py + 6) * o)], fill=255, width=(7 if abs(a) > 50 else 5) * o)
        d.line([((px - 86) * o, (py - 86) * o), ((px + 86) * o, (py - 86) * o)], fill=255, width=4 * o)
    def rail(d, o):
        for a, e in ((-80, -44), (44, 80)):
            for q in (-32, -20, -4): d.line([((px + a) * o, (py + q) * o), ((px + e) * o, (py + q) * o)], fill=255, width=3 * o)
            for k in range(1, 5): d.line([((px + a + (e - a) * k / 5) * o, (py - 32) * o), ((px + a + (e - a) * k / 5) * o, (py - 4) * o)], fill=255, width=2 * o)
        d.polygon([((px + a) * o, (py + e) * o) for a, e in ((-100, 6), (100, 6), (112, 22), (-112, 22))], fill=200)
    c = over(c, "#38413c", drawn(w, h, lambda d, o: d.rectangle([(px - 80) * o, (py - 98) * o, (px + 80) * o, (py + 4) * o], fill=255), 5) * 0.52); c = over(c, "#23282a", drawn(w, h, roof, 0.6) * 0.93); c = over(c, "#77786a", drawn(w, h, tiles) * 0.5); c = over(c, "#6b3024", drawn(w, h, posts, 0.5) * 0.88); c = over(c, "#5a2b22", drawn(w, h, rail, 0.4) * 0.8)
    # a bent pine on the left bank and reeds before the water; an empty boat tied up below
    def pine(d, o):
        for path, a, e in (([(34, 1016), (62, 900), (84, 830), (66, 786), (84, 734), (128, 700), (160, 676), (204, 664)], 15, 3), ([(68, 792), (50, 768), (42, 748), (20, 738)], 7, 2), ([(96, 722), (108, 694), (92, 666), (100, 652)], 6, 2)):
            q = np.array(path, float); t = np.linspace(0, len(q) - 1, 160); from_ = np.arange(len(q)); x, y = (np.convolve(np.pad(np.interp(t, from_, q[:, i]), 9, "edge"), np.ones(19) / 19, "valid") for i in (0, 1))
            for k in range(160): u = (a + (e - a) * k / 159) * (1 + 0.16 * math.sin(k * 0.55) * math.sin(k * 0.21)); d.ellipse([(x[k] - u) * o, (y[k] - u) * o, (x[k] + u) * o, (y[k] + u) * o], fill=255)
    def needles(d, o):
        q = np.random.default_rng(8)
        for x0, y0, a, e in ((200, 656, 58, 17), (150, 664, 46, 15), (92, 650, 54, 17), (26, 734, 48, 15), (118, 700, 34, 11), (60, 690, 36, 12)):
            for _ in range(230): t = q.uniform(0, 2 * PI); k = math.sqrt(q.random()); x, y = x0 + a * k * math.cos(t), y0 + e * k * math.sin(t); v = q.uniform(-0.9, 0.9); d.line([(x * o, y * o), ((x + 9 * math.sin(v)) * o, (y - 9 * math.cos(v)) * o)], fill=int(q.integers(130, 255)), width=o)
    def reeds(d, o):
        q = np.random.default_rng(9)
        for _ in range(150): x = q.choice([q.normal(300, 26), q.normal(640, 34), q.normal(235, 20)]); y = q.uniform(880, 960); L = q.uniform(50, 120); s = q.normal(0.1, 0.22); d.line([(x * o, y * o), ((x + L * s * 0.4) * o, (y - L * 0.6) * o), ((x + L * s) * o, (y - L) * o)], fill=int(q.integers(110, 240)), width=int(q.integers(1, 3)) * o)
    def boat(d, o): d.polygon([(a * o, e * o) for a, e in ((258, 676), (276, 690), (340, 694), (388, 688), (412, 670), (384, 680), (330, 683), (282, 681))], fill=255); d.arc([300 * o, 654 * o, 356 * o, 706 * o], 180, 360, fill=255, width=4 * o)
    c = over(c, "#211b17", drawn(w, h, pine, 0.5) * 0.9); c = over(c, "#2b3a2c", drawn(w, h, needles) * 0.85); c = over(c, "#262b20", drawn(w, h, reeds) * 0.75); c = over(c, "#241f1b", drawn(w, h, boat, 0.4) * 0.88)
    # age: faded, rubbed bare, creased, tide marks where the damp has climbed, mould
    c = c * 0.80 + rgb("#a3936f") * 0.20; bare = step(fbm(h, w, 1.6, 51) + 0.6 * fbm(h, w, 2.8, 52), 1.35, 2.1); c = over(c, "#a08f6b", bare * 0.7)
    for y0, seed, k in ((770, 61, 0.55), (880, 62, 0.5), (150, 63, 0.35)): e = y0 + 26 * fbm(h, w, 4.2, seed)[0] + 2.2 * fbm(h, w, 2.4, seed + 9)[0]; d = (Y - e[None]) * (1 if y0 > 400 else -1); c = over(c, "#4a3a25", k * np.exp(-np.abs(d) / 3.2) + step(d, 0, 60) * 0.20 * k)
    spots = step(fbm(h, w, 1.2, 71, lo=20) + 1.3 * step(Y, 560, 1024), 2.4, 3.5); c = over(c, "#2c2a20", spots * 0.6)
    for y0 in (258, 515, 770): c *= (1 - 0.13 * np.exp(-((Y - y0 - 4 * np.sin(X / 90)) / 2.5) ** 2) + 0.05 * np.exp(-((Y - y0 - 6 - 4 * np.sin(X / 90)) / 4) ** 2))[..., None]
    c *= (1 - 0.30 * np.exp(-((X - 356) / 1.6) ** 2))[..., None]; weave = 1 + 0.030 * (np.sin(X * 1.05) * np.sin(Y * 1.05)) + 0.02 * fbm(h, w, 1.2, 81); edge = np.minimum(np.minimum(X, w - X), np.minimum(Y, h - Y)); return c * weave[..., None] * (0.72 + 0.28 * step(edge, 0, 60))[..., None] * np.array([0.60, 0.59, 0.56]) * (1 - 0.30 * step(Y, 700, 1024))[..., None]

def cloth(w, h, tint, seed): Y, X = np.mgrid[0:h, 0:w].astype(float); c = np.ones((h, w, 3)) * rgb(tint) * (1 + 0.09 * fbm(h, w, 2.4, seed) + 0.05 * np.sin(X * 2.1) * np.sin(Y * 2.1))[..., None]; return over(c, "#4a3a25", step(fbm(h, w, 2.8, seed + 1), 0.8, 2.0) * 0.5)

def label(text, w, h, seed):
    """Red paper gone brown, brushed from top to bottom."""
    c = np.ones((h, w, 3)) * rgb("#5e2a1e") * (1 + 0.10 * fbm(h, w, 2.2, seed))[..., None]; c = over(c, "#9a7a55", step(fbm(h, w, 2.0, seed + 3), 0.7, 1.9) * 0.75); im = Image.new("L", (w * 3, h * 3)); d = ImageDraw.Draw(im); s = 112; [d.text((w * 1.5, h * 3 * (0.29 + 0.42 * i)), t, font=ImageFont.truetype(FONT, s * 3), fill=255, anchor="mm") for i, t in enumerate(text)]
    a = np.asarray(im.resize((w, h), Image.LANCZOS), float) / 255; return over(c, "#120d0b", a * (0.95 - 0.45 * step(fbm(h, w, 1.5, seed + 7), 0.4, 1.8)))


def web(w, h, seed, corner=True):
    """An old spider's web, torn and furred with dust. corner: it is held at the upper left; otherwise it hangs from its upper edge like a veil."""
    r = np.random.default_rng(seed)
    def fn(d, o):
        if corner:
            a = np.sort(np.r_[0.02, np.linspace(0.12, 1.45, 11) + r.normal(0, 0.035, 11), 1.55]); L = np.minimum(w / np.maximum(np.cos(a), 0.02), h / np.maximum(np.sin(a), 0.02)) * r.uniform(0.80, 0.98, len(a)); L = np.minimum(L, 0.98 * w); [d.line([(0, 0), (l * math.cos(t) * o, l * math.sin(t) * o)], fill=210, width=o) for t, l in zip(a, L)]; rad = 26.0
            while rad < w * 0.93:
                for t0, t1, l0, l1 in zip(a, a[1:], L, L[1:]):
                    if rad > min(l0, l1) or r.random() < 0.10 + 0.25 * (rad / w) ** 2: continue
                    q = [(rad * (1 - 0.14 * math.sin(k * PI)) * math.cos(t0 + (t1 - t0) * k) * o, rad * (1 - 0.14 * math.sin(k * PI)) * math.sin(t0 + (t1 - t0) * k) * o) for k in np.linspace(0, 1, 6)]; d.line(q, fill=int(r.integers(120, 215)), width=o)
                rad += r.uniform(10, 21)
        else:
            for _ in range(120): x0, x1 = np.sort(r.uniform(0, w, 2)); s = (x1 - x0) * r.uniform(0.2, 0.75); y0 = r.uniform(0, 26); q = [((x0 + (x1 - x0) * k) * o, min(h - 2, y0 + 4 * s * k * (1 - k)) * o) for k in np.linspace(0, 1, 14)]; d.line(q, fill=int(r.integers(80, 200)), width=o)
            for _ in range(46): x = r.uniform(8, w - 8); y = r.uniform(0, 60); d.line([(x * o, y * o), ((x + r.normal(0, 14)) * o, (y + r.uniform(30, h * 0.75 - 20)) * o)], fill=int(r.integers(80, 190)), width=o)
    Y, X = np.mgrid[0:h, 0:w]; a = drawn(w, h, fn, 0.55); fur = drawn(w, h, fn, 5); a = np.clip(1.5 * a + 1.0 * fur * step(fbm(h, w, 1.8, seed + 1), 0.0, 1.8), 0, 1); near = np.exp(-np.hypot(X, Y) / 60) if corner else np.exp(-Y / 16) * step(fbm(h, w, 2, seed + 2), -1, 1); a = np.maximum(a, near * 0.8); return np.ones((h, w, 3)) * rgb("#8f8879") * (1 + 0.1 * fbm(h, w, 1.5, seed + 4))[..., None], a

def pool(w, h, seed, col, lo, hi, most, rag=0.20, beta=2.9):
    """A flat stain with a soft uneven shore that reaches its frame nowhere."""
    Y, X = np.mgrid[0:h, 0:w]; d = np.hypot((X - w / 2) / (w / 2), (Y - h / 2) / (h / 2)); f = 1 - d + rag * fbm(h, w, beta, seed) + 0.03 * fbm(h, w, 1.8, seed + 1) - 0.9 * np.exp(-(1 - d).clip(0) / 0.07); a = step(f, lo, hi) * step(1 - d, 0.0, 0.10); return np.ones((h, w, 3)) * rgb(col) * (1 + 0.12 * fbm(h, w, 2.2, seed + 2))[..., None], a * most

def puppet(w, h):
    """A shadow puppet of painted hide lying on its side, head to the left: an old general in profile, both arms loose, cut through so that light can pass."""
    o = 3; col = Image.new("RGB", (w * o, h * o), "#4a1d14"); al = Image.new("L", (w * o, h * o)); c, a = ImageDraw.Draw(col), ImageDraw.Draw(al)
    def P(q): return [(y * o, (h - x) * o) for x, y in q]                                                                              # drawn standing, 336 wide and 512 high, then laid down
    def poly(q, f): c.polygon(P(q), fill=f); a.polygon(P(q), fill=255); c.line(P(q + q[:1]), fill="#1a100c", width=2 * o)
    def hole(x, y, rx, ry): a.ellipse([(y - ry) * o, (h - x - rx) * o, (y + ry) * o, (h - x + rx) * o], fill=0)
    poly([(118, 300), (222, 300), (250, 470), (226, 496), (190, 482), (170, 500), (146, 482), (108, 494), (92, 466)], "#5f2016"); poly([(120, 160), (214, 156), (230, 304), (110, 306)], "#7a2a1a"); poly([(112, 282), (228, 280), (230, 306), (110, 308)], "#2c4236")
    poly([(202, 168), (240, 182), (286, 252), (316, 318), (298, 334), (262, 286), (214, 232)], "#6b2417"); poly([(300, 316), (322, 312), (330, 340), (306, 348)], "#b08a58"); poly([(130, 172), (96, 196), (62, 268), (40, 332), (62, 342), (96, 288), (140, 232)], "#6b2417"); poly([(38, 330), (62, 336), (56, 366), (34, 358)], "#b08a58")
    poly([(142, 74), (192, 72), (210, 92), (206, 104), (218, 118), (204, 126), (206, 142), (190, 156), (146, 156), (136, 120)], "#b89260"); poly([(182, 140), (208, 136), (212, 204), (196, 222), (184, 190)], "#1d1916"); poly([(128, 82), (134, 42), (160, 22), (196, 34), (214, 78), (206, 88), (142, 92)], "#2c4236"); poly([(160, 24), (166, 6), (178, 24)], "#7a2a1a"); c.line(P([(178, 100), (202, 96)]), fill="#1a100c", width=4 * o); c.ellipse([102 * o, (h - 196) * o, 110 * o, (h - 186) * o], fill="#1a100c")
    for y in range(182, 276, 22):
        for x in range(134, 212, 19): hole(x + (y // 22 % 2) * 6, y, 5, 7)
    for y in (330, 362, 394, 426, 456):
        for x in range(124, 226, 20): hole(x + (y // 32 % 2) * 7 - 4, y, 4.5, 9)
    for x, y in ((262, 226), (280, 262), (298, 296), (92, 236), (76, 270), (62, 304), (150, 60), (170, 50), (190, 60)): hole(x, y, 5, 5)
    C = np.asarray(col.resize((w, h), Image.LANCZOS), float); A = np.asarray(al.resize((w, h), Image.LANCZOS), float) / 255; C = C * (1 + 0.12 * fbm(h, w, 2.0, 91))[..., None]; C = over(C, "#a08058", step(fbm(h, w, 1.7, 92), 1.1, 2.2) * 0.6); return C, A


def main(out):
    os.makedirs(out, exist_ok=True); F = np.zeros((N, N, 3)) + rgb("#6a5d45"); put = lambda S, name, im, B: B.__setitem__((slice(S[name][1], S[name][1] + S[name][3]), slice(S[name][0], S[name][0] + S[name][2])), im); size = lambda S, k: S[k][2:]
    put(FLAT, "scene", scene(), F); put(FLAT, "bare", cloth(*size(FLAT, "bare"), "#83775c", 5), F); [put(FLAT, k, label(t, *size(FLAT, k), s), F) for k, t, s in (("costumes", "行头", 11), ("puppets", "皮影", 23), ("hats", "斗笠", 37))]
    Image.fromarray(np.clip(F, 0, 255).astype(np.uint8)).save(os.path.join(out, "cellar_flat.png"))
    C = np.zeros((N, N, 3)) + rgb("#2a2622"); A = np.zeros((N, N)); w, h = size(TRACES, "damp")
    for k, (c, a) in dict(web=web(512, 512, 4), veil=web(512, 300, 6, False), damp=pool(512, 512, 14, "#0b0b0a", 0.02, 0.50, 0.92, 0.16), water=pool(384, 384, 17, "#14140f", 0.16, 0.42, 1.0, 0.16, 4.0), soot=pool(124, 384, 19, "#0a0807", 0.0, 0.8, 0.85, 0.12), puppet=puppet(512, 336)).items(): put(TRACES, k, c, C); put(TRACES, k, a, A)
    Image.fromarray(np.dstack([np.clip(C, 0, 255), A * 255]).astype(np.uint8)).save(os.path.join(out, "cellar_traces.png"))

if __name__ == "__main__": main(sys.argv[1])
