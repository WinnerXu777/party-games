"""The room's own pictures, on three sheets of 1024 x 1024 (sheets/*.png). Two of them repeat like a cloth from the loom: the indigo calico (蓝印花布) and the mat woven from split reed. The third holds everything that was written or printed.

    python papers.py OUT [sheet ...]                          # 15 s. OUT = sheets

SHEET says where each piece lies on servants_papers; `cut` gives that place to furniture.picture. What is written, and nothing else is: the names of the rooms on the bell tags, the six trades over the pegs, 备弄有人挨门试闩 极轻 (slat), 门房输三局 明早劈柴 (bet),
沈府 (the porter's lantern), and on the Kitchen God's print the words everybody pasted up with him: 灶君, 上天言好事, 回宫降吉祥. The old ledger leaves behind the bed carry strokes that look like writing and are none.
"""
import math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

N = 1024; PI = math.pi; FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf"); INK = "#1a1411"
ROOMS = ["老爷", "太太", "小少爷", "小姐", "大少爷"]; TRADES = ["管家", "厨子", "门房", "丫头", "丫头", "洗衣"]
SHEET = {"god": (0, 0, 384, 540), "note": (388, 0, 256, 256), "lantern": (648, 0, 376, 256), "slat": (388, 260, 636, 88), "leaf1": (0, 546, 340, 478), "leaf2": (342, 546, 340, 478), "leaf3": (684, 546, 340, 478),
         **{f"tag{i + 1}": (388 + 106 * i, 352, 104, 190) for i in range(6)}}
SHEET.update({f"trade{i + 1}": (648 + 62 * i, 200, 60, 56) for i in range(6)}); SHEET["lantern"] = (648, 0, 376, 198)

def cut(name, inset=1.0):
    """Its place on the sheet as furniture.picture wants it: left, bottom, right, top from 0 to 1."""
    x, y, w, h = SHEET[name]; return ((x + inset) / N, 1 - (y + h - inset) / N, (x + w - inset) / N, 1 - (y + inset) / N)


# ------------------------------------------------------------------ brush and paper
def fbm(h, w, beta, seed, lo=0.0, stretch=1.0):
    """Cloudy noise that repeats without a seam."""
    r = np.random.default_rng(seed); fy = np.fft.fftfreq(h)[:, None] * max(h, w); fx = np.fft.rfftfreq(w)[None] * max(h, w) * stretch; f = np.hypot(fy, fx); f[0, 0] = 1.0
    s = np.fft.rfft2(r.standard_normal((h, w)).astype(np.float32)) * f ** (-beta / 2); s[f < lo] = 0; s[0, 0] = 0; a = np.fft.irfft2(s, (h, w)).astype(np.float32); return a / a.std()

def step(a, x0, x1): t = np.clip((a - x0) / (x1 - x0), 0, 1); return t * t * (3 - 2 * t)
def rgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def blend(c, h, a): return c + ((rgb(h) if isinstance(h, str) else h) - c) * a[..., None]
def soft(m, r): return np.asarray(Image.fromarray(np.clip(m * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
def smooth(pts, n=12, closed=True):
    P = np.asarray(pts, float); m = len(P); t = np.linspace(0, 1, n, endpoint=False)[:, None]; at = (lambda i: P[i % m]) if closed else (lambda i: P[min(max(i, 0), m - 1)]); out = []
    for i in range(m if closed else m - 1): a, b, c, d = at(i - 1), at(i), at(i + 1), at(i + 2); out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    return [tuple(q) for q in np.vstack(out + ([] if closed else [P[-1:]]))]

def write(size, items, over=3):
    im = Image.new("L", (size[0] * over, size[1] * over)); d = ImageDraw.Draw(im)
    for t, x, y, s in items: d.text((x * over, y * over), t, font=ImageFont.truetype(FONT, int(s * over)), fill=255, anchor="mm")
    return np.asarray(im.resize(size, Image.LANCZOS), np.float32) / 255

def sheet_of(size, tint, seed, fibre=0.045):
    w, h = size; c = np.zeros((h, w, 3), np.float32) + rgb(tint); return c * (1 + fibre * fbm(h, w, 2.4, seed) + 0.04 * fbm(h, w, 1.0, seed + 1, 20))[..., None]


# ------------------------------------------------------------------ the two cloths
def calico():
    """Blue calico as every farmhouse in the south had it: the pattern is what the paste kept white, so it is made of separate drops and never of a closed line. One repeat is 0.52 m."""
    o = 2; n = N * o; im = Image.new("L", (n, n)); d = ImageDraw.Draw(im)
    def put(pts):                                                   # drawn at all neighbours, so that it runs over the edge
        for dx in (-n, 0, n):
            for dy in (-n, 0, n): d.polygon([(x * o + dx, y * o + dy) for x, y in pts], fill=255)
    def drop(x, y, a, L, w, bend=0.0):                              # one drop of paste: pointed at one end, round at the other
        t = np.linspace(0, 1, 12); half = w / 2 * np.sin(t ** 0.65 * PI) ** 0.8; q = a + bend * (t - 0.5); px = x + np.cumsum(np.r_[0, np.cos(q[1:]) * L / 11]); py = y + np.cumsum(np.r_[0, np.sin(q[1:]) * L / 11]); nx, ny = -np.sin(q), np.cos(q); put([*zip(px + nx * half, py + ny * half), *zip((px - nx * half)[::-1], (py - ny * half)[::-1])])
    def dot(x, y, r): a = np.linspace(0, 2 * PI, 14, endpoint=False); put([(x + r * math.cos(q), y + r * math.sin(q)) for q in a])
    def plum(x, y, r, turn=0.0):
        for k in range(5): a = turn + k * 2 * PI / 5; dot(x + r * 0.62 * math.cos(a), y + r * 0.62 * math.sin(a), r * 0.31)
        dot(x, y, r * 0.17)
    def petal(x, y, a, R, wide, thick):                             # a rounded edge that swells in its middle, and three drops inside it
        t = np.linspace(-1, 1, 17); q = a + t * wide; r_ = R * (0.80 + 0.20 * np.cos(t * PI / 2) ** 0.6); th = thick * np.cos(t * PI / 2) ** 0.7 / 2; put([*zip(x + (r_ + th) * np.cos(q), y + (r_ + th) * np.sin(q)), *zip((x + (r_ - th) * np.cos(q))[::-1], (y + (r_ - th) * np.sin(q))[::-1])])
        for k in (-1, 0, 1): b = a + k * wide * 0.52; r0 = R * (0.60 if k else 0.55); drop(x + r0 * math.cos(b), y + r0 * math.sin(b), b + k * 0.10, R * (0.24 if k else 0.32), R * 0.055 + 3)
    def peony(x, y, r, turn=0.0):
        for n_, R, th in ((5, 0.40, 0.055), (8, 0.70, 0.065), (11, 1.0, 0.070)): [petal(x, y, turn + R * 2 + k * 2 * PI / n_, r * R, PI / n_ * 0.93, r * th) for k in range(n_)]
        dot(x, y, r * 0.055); [dot(x + r * 0.12 * math.cos(q), y + r * 0.12 * math.sin(q), r * 0.022) for q in np.arange(8) * PI / 4]
    def spray(x, y, a, s):                                          # a twig with leaves
        for i in range(5): t = i / 4; px, py = x + s * t * math.cos(a), y + s * t * math.sin(a); [drop(px, py, a + k * (0.95 - 0.35 * t), s * (0.34 - 0.10 * t), s * 0.095, -k * 0.6) for k in (-1, 1)]
        drop(x + s * math.cos(a), y + s * math.sin(a), a, s * 0.26, s * 0.09)
    def butterfly(x, y, a, s):
        for k in (-1, 1): [drop(x + s * u * math.cos(a), y + s * u * math.sin(a), a + k * b, s * L, s * w, k * 0.7) for u, b, L, w in ((0.10, 0.85, 0.72, 0.30), (0.02, 1.25, 0.56, 0.20), (-0.12, 1.95, 0.46, 0.26), (-0.16, 2.35, 0.30, 0.13))]; drop(x + s * 0.24 * math.cos(a), y + s * 0.24 * math.sin(a), a + k * 0.32, s * 0.42, s * 0.05, k * 0.8)
        drop(x + s * 0.22 * math.cos(a), y + s * 0.22 * math.sin(a), a + PI, s * 0.52, s * 0.11)
    peony(256, 256, 178, 0.2); peony(768, 768, 178, 0.9)
    for cx, cy in ((768, 256), (256, 768)):
        [spray(cx + 26 * math.cos(q), cy + 26 * math.sin(q), q, 118) for q in (0.5, 0.5 + PI)]; [butterfly(cx + 118 * math.cos(q), cy + 118 * math.sin(q), q + 0.5, 74) for q in (-0.95, -0.95 + PI)]; plum(cx, cy, 24)
    for x, y in ((0, 0), (512, 0), (0, 512), (512, 512)): plum(x, y, 46, 0.3); [dot(x + 66 * math.cos(q), y + 66 * math.sin(q), 6) for q in np.arange(8) * PI / 4]
    for x, y, t in ((512, 256, 0.0), (0, 256, 0.6), (256, 512, 0.2), (256, 0, 0.5), (512, 768, 0.1), (0, 768, 0.4), (768, 512, 0.9), (768, 0, 0.7)): plum(x, y, 25, t); [dot(x + k * 34 * math.cos(q), y + k * 34 * math.sin(q), 4.5) for q in (0.785, 2.356) for k in (-1, 1)]
    m = np.asarray(im.resize((N, N), Image.LANCZOS), np.float32) / 255; a, f, g = fbm(N, N, 2.2, 5), fbm(N, N, 0.9, 6, 30), fbm(N, N, 1.8, 7, 5); Y, X = np.mgrid[0:N, 0:N]; weave = 0.5 + 0.25 * np.sin(X * 2 * PI / 4) + 0.25 * np.sin(Y * 2 * PI / 4)
    vein = np.zeros((N, N), np.float32); [np.maximum(vein, step(np.abs(fbm(N, N, 2.2, 30 + k, 3)), 0.030, 0.008) * step(fbm(N, N, 2.4, 40 + k), 0.2, 0.9), out=vein) for k in range(4)]      # the paste cracks and the dye runs in
    white = step(m + 0.10 * f, 0.38, 0.62) * (1 - 0.55 * vein * step(m, 0.5, 0.9)); c = np.zeros((N, N, 3), np.float32) + rgb("#22334a"); c *= (1 + 0.13 * a + 0.05 * f)[..., None]; c = blend(c, "#435566", 0.40 * step(a + 0.5 * g, 0.5, 2.0)); c = blend(c, "#a9ad9f", white * (0.86 - 0.12 * step(g, 0.3, 1.8))); c *= (0.90 + 0.16 * weave)[..., None]
    c = blend(c, "#5d4c34", 0.30 * step(fbm(N, N, 2.6, 50), 1.1, 2.2)); return np.clip(c, 0, 255), np.zeros((N, N), np.float32)

def reed():
    """A mat of split reed in herringbone, two over and two under. One repeat is 0.44 m: 40 strips of 11 mm."""
    k = 40; s = N / k; Y, X = np.mgrid[0:N, 0:N].astype(np.float32) + 0.5; i, j = (X / s).astype(int), (Y / s).astype(int); u, v = X / s - i, Y / s - j; fold = np.abs((j // 1) % 20 - 10); over = ((i + fold) % 4) < 2      # the direction turns every ten strips
    r = np.random.default_rng(3); across = np.where(over, v, u); along = np.where(over, u, v); line = np.where(over, j, i); prof = np.clip(np.sin(across * PI), 0, 1) ** 0.32; run = ((i + fold) % 4) % 2; place = np.where(over, (run + u) / 2, 0.0); down = np.where(over, 0, 1)
    ph = np.where(over, ((i + fold) % 4 + u) / 2, 0); vcell = ((i + fold) % 4); dip = np.where(over, np.sin(np.clip(ph, 0, 1) * PI) ** 0.30, 1.0); hue = r.uniform(0, 1, (2, k)); tone = np.where(over, hue[0][j % k], hue[1][i % k]); grain = np.where(over, fbm(N, N, 0.7, 8, 20, 0.06), fbm(N, N, 0.7, 9, 20, 0.06).T); a, f = fbm(N, N, 2.4, 10), fbm(N, N, 1.4, 11, 8)
    c = np.zeros((N, N, 3), np.float32) + rgb("#8c7443"); c = blend(c, "#a98e58", 0.8 * step(tone, 0.45, 1.0)); c = blend(c, "#6a5330", 0.7 * step(tone, 0.35, 0.0)); c *= ((0.40 + 0.62 * prof) * (0.72 + 0.30 * dip) * (1 + 0.07 * grain + 0.06 * a))[..., None]; c = blend(c, "#3a2c1a", 0.30 * step(a + 0.6 * f, 0.8, 2.2)); return np.clip(c, 0, 255), np.zeros((N, N), np.float32)


# ------------------------------------------------------------------ what is written
def slip(size, tint, seed, items, ink=INK, dry=0.35, edge=0.55, smear=0.0):
    """A small piece of paper or wood with writing. items: (character, x, y, size)."""
    w, h = size; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); c = sheet_of(size, tint, seed); a, f = fbm(h, w, 2.4, seed), fbm(h, w, 1.0, seed + 1, 20); m = write(size, items); c = blend(c, ink, m * (1 - dry + dry * step(f + 0.5 * a, 1.4, 0.1)) * 0.94)
    if smear: c = blend(c, ink, np.roll(soft(m, 6), (3, -5), (0, 1)) * smear)
    e = np.minimum(np.minimum(X, w - X), np.minimum(Y, h - Y)) + 3 * a; return blend(c, "#3d2c1a", edge * step(e, 9, 0))

def column(text, x, y, s, st): return [(t, x + (i % 2) * 1.2 - 0.6, y + i * st, s) for i, t in enumerate(text)]

def tag(k):
    """A tag of cedar with the name of a room, cut in and blackened. The sixth has lain in water: pale, swollen, and the letters are still sharp."""
    w, h = SHEET["tag1"][2:]; wet = k == 6; text = "空房" if wet else ROOMS[k - 1]; n = len(text); s = 66 if n == 2 else 50; st = 70 if n == 2 else 49; y0 = 104 - st * (n - 1) / 2; c = np.zeros((h, w, 3), np.float32) + rgb("#93876c" if wet else ("#6b4a2c", "#5f4329", "#71502f", "#664628", "#6d4d30")[k - 1]); grain = fbm(h, w, 1.1, 60 + k, 6, 9.0); a = fbm(h, w, 2.4, 70 + k); c *= (1 + (0.05 if wet else 0.085) * grain + 0.07 * a)[..., None]
    m = write((w, h), column(text, w / 2, y0, s, st)); d = soft(m, 1.6); lit = np.gradient(d, axis=0) - 0.5 * np.gradient(d, axis=1); c = blend(c, "#120c08", m * 0.92); c += (np.clip(lit, -1, 1) * 260 * (1 - m))[..., None] * np.array([0.6, 0.5, 0.35])
    if wet: c = blend(c, "#4b5540", 0.30 * step(a, 0.3, 1.6)); c = blend(c, "#c4b99a", 0.28 * step(grain, 0.4, 1.6) * (1 - m))
    return c

def trade(k): return slip((60, 56), "#a8946a", 80 + k, [(t, 43.5 - 28 * i, 28, 31) for i, t in enumerate(TRADES[k - 1])], dry=0.15, ink="#0f0b09")

def lantern():
    """The paper of the porter's lantern, once round: 沈府 on one side and again on the other."""
    w, h = SHEET["lantern"][2:]; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); c = sheet_of((w, h), "#a77d3f", 90, 0.07); a = fbm(h, w, 2.2, 91); c = blend(c, "#c79a52", 0.4 * step(a, 0, 1.5)); m = write((w, h), [(t, w * q, y, 82) for q in (0.25, 0.75) for t, y in (("沈", 56), ("府", 142))]); c = blend(c, "#7a1c12", m * (0.70 + 0.28 * step(a, -1, 1)))
    ribs = step(np.abs((Y / h * 11) % 1 - 0.5), 0.40, 0.50); c = blend(c, "#4a3116", 0.55 * ribs); c = blend(c, "#2a1c10", 0.6 * step(np.minimum(Y, h - Y), 14, 2)); return blend(c, "#3b2814", 0.40 * step(fbm(h, w, 2.4, 92), 0.8, 2.0))

def ledger(k):
    """A leaf of an old account book, pasted on the wall behind the bed so that the plaster does not come off on the clothes: rules, strokes too faded to be read, and in the middle the dark shine of a back that has leaned there for years. Outside the torn edge nothing is drawn (alpha)."""
    w, h = SHEET["leaf1"][2:]; r = np.random.default_rng(100 + k); Y, X = np.mgrid[0:h, 0:w].astype(np.float32); a, f = fbm(h, w, 2.4, 110 + k), fbm(h, w, 1.1, 120 + k, 20); c = sheet_of((w, h), ("#84744f", "#7a6a49", "#8a7a58")[k - 1], 130 + k, 0.08); o = 2; im = Image.new("L", (w * o, h * o)); d = ImageDraw.Draw(im); rule = Image.new("L", (w, h)); q = ImageDraw.Draw(rule); n = 9; step_ = (w - 36) / n
    for i in range(n + 1): x = 18 + i * step_; q.line([(x, 16), (x + 1, h - 16)], fill=255, width=1)
    q.line([(14, h * 0.30), (w - 14, h * 0.30 + 1)], fill=255, width=1)
    for i in range(n):                                              # columns of strokes, a dozen to a "character"
        x = 18 + (i + 0.5) * step_; y = 26 + r.uniform(0, 14); s = step_ * 0.40; end = h * r.uniform(0.55, 0.97)
        while y < end:
            if abs(y - h * 0.30) < s * 1.2 or r.random() < 0.07: y += s * 2.4; continue
            for _ in range(int(r.integers(6, 11))): p = r.uniform(-0.72, 0.72, 2) * s; t = r.choice([0.06, 0.06, 0.06, PI / 2, PI / 2, 2.2]) + r.normal(0, 0.07); L = s * r.uniform(0.5, 1.5); d.line([((x + p[0] - L / 2 * math.cos(t)) * o, (y + p[1] - L / 2 * math.sin(t)) * o), ((x + p[0] + L / 2 * math.cos(t)) * o, (y + p[1] + L / 2 * math.sin(t)) * o)], fill=int(r.uniform(150, 255)), width=int(r.choice([2, 3, 4])))
            y += s * 2.55
    m = np.asarray(im.resize((w, h), Image.LANCZOS), np.float32) / 255; c = blend(c, "#7a2f22", 0.42 * np.asarray(rule, np.float32) / 255 * step(a, 1.4, -0.4)); c = blend(c, "#2a2019", m * 0.90 * step(a + 0.4 * f, 1.7, -0.4)); g = np.exp(-((X - w * (0.5 + 0.03 * (k - 2))) / (w * 0.27)) ** 2 - ((Y - h * 0.46) / (h * 0.30)) ** 2) + 0.13 * a; c = blend(c, "#2b1f14", 0.70 * step(g, 0.22, 0.95)); c = blend(c, "#3a2d1c", 0.35 * step(Y + 26 * a, h * 0.86, h * 1.02))
    fold = np.abs(X - w * 0.5 - 2.0 * np.sin(Y / 40)); c = blend(c, "#4a3a24", 0.35 * step(fold, 2.0, 0.4)); e = np.minimum(np.minimum(X, w - X), np.minimum(Y, h - Y)) + 3.2 * fbm(h, w, 1.7, 140 + k, 4) - 5; cx, cy = (w, 0) if k != 2 else (0, h); e = np.minimum(e, np.hypot(X - cx, Y - cy) - (58 + 20 * k) + 7 * fbm(h, w, 1.7, 150 + k, 5)); c = blend(c, "#c0b08a", 0.55 * step(e, 4.5, 1.0)); return c, (e > 0).astype(np.float32)

def god():
    """灶君, the Kitchen God, as a cheap woodcut: black lines, three colours printed over them a little out of place, and years of soot."""
    w, h = SHEET["god"][2:]; o = 3; colour = {}; black = Image.new("L", (w * o, h * o)); k = ImageDraw.Draw(black); sc = lambda p: [(x * o, y * o) for x, y in p]; lay = lambda n: colour.setdefault(n, Image.new("L", (w * o, h * o))); erase = lambda p: [ImageDraw.Draw(i).polygon(sc(p), fill=0) for i in [black, *colour.values()]]
    def shape(p, col=None, width=2.6, curve=True, line=True):         # a form in front of what is there: it wipes out what it covers
        q = smooth(p) if curve else list(p); erase(q); col and ImageDraw.Draw(lay(col)).polygon(sc(q), fill=255); line and k.line(sc(q + q[:1]), fill=255, width=int(width * o), joint="curve"); return q
    def line(p, width=2.0, curve=True): q = smooth(p, closed=False) if curve and len(p) > 2 else p; n = len(q); [k.line(sc(q[i:i + 2]), fill=255, width=max(1, int(o * width * (0.45 + 0.75 * math.sin(PI * (i + 0.5) / max(n - 1, 1)))))) for i in range(n - 1)]; [k.ellipse([(x - width * 0.25) * o, (y - width * 0.25) * o, (x + width * 0.25) * o, (y + width * 0.25) * o], fill=255) for x, y in q[1:-1:3]]
    ell = lambda x, y, a, b, n=28: [(x + a * math.cos(t), y + b * math.sin(t)) for t in np.linspace(0, 2 * PI, n, endpoint=False)]; M = w / 2; mir = lambda p: [(2 * M - x, y) for x, y in p]
    for q, wd in ((7, 3.4), (13, 1.4)): k.rectangle([q * o, q * o, (w - q) * o, (h - q) * o], outline=255, width=int(wd * o))
    shape([(104, 18), (w - 104, 18), (w - 104, 74), (104, 74)], "yellow", 2.6, False)
    for s in (0, 1): p = [(18, 18), (72, 18), (72, 418), (18, 418)]; shape(mir(p) if s else p, "red", 2.4, False)
    for s in (0, 1):                                                 # clouds beside the halo
        for cx, cy, z in ((100, 100, 1.0), (94, 232, 0.8)): c_ = [(cx + z * x, cy + z * y) for x, y in ((-16, 8), (-14, -4), (-3, -7), (2, -16), (14, -14), (17, -4), (24, 2), (20, 11), (6, 12))]; shape(mir(c_) if s else c_, "green", 1.8); L = [(cx + z * x, cy + z * y) for x, y in ((-6, 4), (-3, -2), (4, -4), (9, 0), (6, 5), (2, 3))]; line(mir(L) if s else L, 1.6)
    shape(ell(M, 178, 80, 80, 40), "yellow", 2.4); shape(ell(M, 178, 72, 72, 40), None, 1.2); [line([(M + 73 * math.cos(t), 178 + 73 * math.sin(t)), (M + 79 * math.cos(t), 178 + 79 * math.sin(t))], 1.4, False) for t in np.linspace(0, 2 * PI, 40, endpoint=False)]
    chair = [(92, 250), (106, 244), (112, 262), (112, 470), (92, 470)]; shape(chair, "green", 2.2, False); shape(mir(chair), "green", 2.2, False); [shape(ell(x, 243, 10, 10, 16), "yellow", 1.8) for x in (102, w - 102)]
    robe = [(M, 238), (M + 42, 240), (M + 78, 262), (M + 96, 316), (M + 98, 372), (M + 84, 398), (M + 92, 452), (M + 78, 486), (M, 494), (M - 78, 486), (M - 92, 452), (M - 84, 398), (M - 98, 372), (M - 96, 316), (M - 78, 262), (M - 42, 240)]; shape(robe, "red", 3.0)
    lap = [(M - 62, 392), (M, 402), (M + 62, 392), (M + 70, 440), (M + 58, 478), (M, 486), (M - 58, 478), (M - 70, 440)]; shape(lap, "yellow", 2.2); [shape(ell(M + x, y, 9, 9, 16), "green", 1.5) for x, y in ((-34, 424), (0, 430), (34, 424), (-20, 456), (20, 456))]; [line([(M + s * 76, 402), (M + s * 82, 440), (M + s * 74, 478)], 2.2) for s in (-1, 1)]
    for s in (0, 1):
        sl = [(M + 50, 262), (M + 86, 284), (M + 94, 334), (M + 66, 372), (M + 18, 374), (M + 8, 346), (M + 30, 330), (M + 44, 300)]; f = mir if s else (lambda p: p); shape(f(sl), "red", 2.8); cuff = [(M + 6, 330), (M + 26, 326), (M + 34, 372), (M + 8, 378)]; shape(f(cuff), "green", 2.2)
        for L in ([(M + 78, 292), (M + 78, 326), (M + 58, 356)], [(M + 66, 284), (M + 64, 318), (M + 44, 344)], [(M + 88, 330), (M + 74, 356), (M + 50, 366)]): line(f(L), 1.9)
    [shape(q, "yellow", 2.0, False) for q in ([(M - 34, 236), (M, 262), (M + 34, 236), (M + 22, 230), (M - 22, 230)],)]; shape(ell(M, 300, 26, 22), "yellow", 2.2); shape(ell(M, 300, 17, 14), "green", 1.6)
    shape([(M - 9, 268), (M + 9, 268), (M + 11, 346), (M - 11, 346)], "white", 2.4, False); [shape(p, "skin", 2.0) for p in ([(M - 20, 336), (M - 4, 332), (M + 4, 342), (M - 2, 356), (M - 18, 356)], [(M + 20, 336), (M + 4, 332), (M - 3, 344), (M + 4, 357), (M + 18, 356)])]
    boots = [(M - 58, 482), (M - 18, 486), (M - 16, 512), (M - 64, 512), (M - 72, 502)]; [shape(p, "dark", 2.2) for p in (boots, mir(boots))]
    # the head
    [shape(p, "skin", 2.2) for p in (ell(M - 47, 186, 9, 19), ell(M + 47, 186, 9, 19))]; face = [(M, 238), (M + 30, 228), (M + 45, 200), (M + 46, 168), (M + 38, 142), (M, 134), (M - 38, 142), (M - 46, 168), (M - 45, 200), (M - 30, 228)]; shape(face, "skin", 2.8); [ImageDraw.Draw(lay("cheek")).ellipse([(M + s * 28 - 11) * o, 190 * o, (M + s * 28 + 11) * o, 211 * o], fill=255) for s in (-1, 1)]
    for s in (-1, 1):
        e = [(M + s * 8, 176), (M + s * 18, 170), (M + s * 31, 173), (M + s * 38, 179), (M + s * 24, 183)]; shape(e, "white", 1.9); k.ellipse([(M + s * 22 - 4.6) * o, 171.5 * o, (M + s * 22 + 4.6) * o, 182 * o], fill=255); line([(M + s * 6, 160), (M + s * 20, 152), (M + s * 42, 160)], 5.0); line([(M + s * 10, 189), (M + s * 24, 192), (M + s * 34, 188)], 1.3)
    line([(M - 3, 170), (M - 5, 190), (M - 11, 199), (M - 5, 204), (M, 203), (M + 5, 204), (M + 11, 199), (M + 7, 192)], 1.9); shape([(M - 13, 218), (M - 5, 214), (M, 216), (M + 5, 214), (M + 13, 218), (M, 225)], "red", 1.8); line([(M - 14, 218), (M, 219), (M + 14, 218)], 1.6)
    for s in (-1, 1): line([(M + s * 3, 209), (M + s * 18, 211), (M + s * 34, 226), (M + s * 40, 262)], 4.2); line([(M + s * 5, 210), (M + s * 16, 214), (M + s * 29, 232), (M + s * 33, 268)], 2.6)
    for x0, x1, L in ((-22, -30, 300), (-13, -18, 316), (-5, -6, 326), (5, 6, 326), (13, 18, 316), (22, 30, 300)): line([(M + x0, 232), (M + x0 * 1.1, 262), (M + x1, L)], 3.2); line([(M + x0 + 3, 234), (M + x0 * 1.1 + 4, 264), (M + x1 + 3, L - 8)], 1.6)
    wing = [(M + 40, 134), (M + 62, 122), (M + 96, 122), (M + 106, 132), (M + 92, 141), (M + 60, 142)]; [shape(p, "dark", 2.2) for p in (wing, mir(wing))]; hat = [(M - 48, 152), (M - 46, 126), (M - 30, 116), (M - 26, 98), (M, 88), (M + 26, 98), (M + 30, 116), (M + 46, 126), (M + 48, 152), (M, 144)]; shape(hat, "dark", 2.8); shape([(M - 46, 150), (M, 141), (M + 46, 150), (M + 46, 138), (M, 129), (M - 46, 138)], "yellow", 1.8); shape(ell(M, 114, 8, 8, 16), "red", 1.8)
    for s in (0, 1):                                                 # the two who write down what is done in the house: one holds the good jar, one the bad
        x, y = 44, 500; f = mir if s else (lambda p: p); shape(f([(x - 26, y + 18), (x - 22, y - 24), (x - 8, y - 38), (x + 10, y - 38), (x + 24, y - 24), (x + 28, y + 18)]), "green" if s else "yellow", 2.2); shape(f(ell(x, y - 52, 15, 16)), "skin", 2.0); shape(f([(x - 15, y - 56), (x - 10, y - 71), (x + 10, y - 71), (x + 15, y - 56), (x, y - 62)]), "dark", 1.6); [shape(f(ell(x + q, y - 71, 5, 5, 12)), "dark", 1.4) for q in (-13, 13)]
        [line(f([(x + q - 3, y - 51), (x + q + 3, y - 51)]), 2.2, False) for q in (-6, 6)]; line(f([(x - 4, y - 43), (x, y - 41), (x + 4, y - 43)]), 1.5); shape(f([(x - 10, y - 20), (x + 10, y - 20), (x + 14, y - 8), (x + 9, y + 6), (x - 9, y + 6), (x - 14, y - 8)]), "white" if s else "red", 1.8); line(f([(x - 22, y - 18), (x - 14, y - 4), (x - 6, y - 2)]), 1.8)
    words = write((w, h), [("君", M - 42, 47, 58), ("灶", M + 42, 47, 58), *column("上天言好事", w - 45, 60, 58, 78), *column("回宫降吉祥", 45, 60, 58, 78)]); c = sheet_of((w, h), "#b3985f", 150, 0.06); a, f = fbm(h, w, 2.2, 151), fbm(h, w, 1.2, 152, 14); get = lambda i, dx, dy: np.roll(np.asarray(i.resize((w, h), Image.LANCZOS), np.float32) / 255, (dy, dx), (0, 1))
    for n, (hexa, dx, dy) in dict(white=("#c9b88c", 0, 0), skin=("#c39a68", 1, 1), cheek=("#b2503a", 2, 1), yellow=("#c08c26", -2, 1), green=("#3f6a4a", 1, -2), red=("#a32c1a", 3, 2), dark=("#2a211e", 1, 1)).items(): n in colour and np.copyto(c, blend(c, hexa, get(colour[n], dx, dy) * (0.90 - 0.55 * step(f + 0.35 * a, 0.7, 1.7))))
    m = np.maximum(get(black, 0, 0), words); c = blend(c, INK, m * (0.95 - 0.45 * step(f, 1.1, 2.0))); Y, X = np.mgrid[0:h, 0:w].astype(np.float32); c = blend(c, "#2a2018", 0.52 * step(Y + 60 * a, h * 0.72, h * 1.12)); c = blend(c, "#4a3820", 0.34 * step(a + 0.3 * f, 0.4, 1.9)); e = np.minimum(np.minimum(X, w - X), np.minimum(Y, h - Y)) + 2 * a; c = blend(c, "#d0bd8c", 0.4 * step(e, 3, 1)); fold = np.abs(Y - h * 0.505 - np.sin(X / 24)); return blend(c, "#4d3a22", 0.35 * step(fold, 2.4, 0.4))

def papers():
    im = np.zeros((N, N, 3), np.float32) + rgb("#40301e"); al = np.zeros((N, N), np.float32); w, h = SHEET["slat"][2:]
    slat = np.zeros((h, w, 3), np.float32) + rgb("#7d6233"); g = fbm(h, w, 1.0, 160, 4, 0.05); a = fbm(h, w, 2.2, 161); slat *= (1 + 0.10 * g + 0.08 * a)[..., None]; X = np.mgrid[0:h, 0:w][1]; slat = blend(slat, "#1d1611", 0.55 * step(a + 0.7 * step(np.abs(X - w * 0.5), w * 0.3, w * 0.5), 0.5, 1.8)); k = np.rot90(write((h, w), [*column("备弄有人挨门试闩", 64, 46, 40, 77), *column("极轻", 23, 84, 40, 77)]), 1); slat = blend(slat, "#c9ad72", 0.8 * soft(k, 1.4)); slat = blend(slat, "#1a120c", step(k, 0.35, 0.8) * 0.92)      # it lies on its side: its head is at the left
    note = slip((256, 256), "#8f7347", 170, [*column("门房输三局", 178, 34, 47, 47), *column("明早劈柴", 86, 44, 50, 50)], ink="#171310", dry=0.55, smear=0.30); a = fbm(256, 256, 2.6, 171); note = blend(note, "#4d3416", 0.55 * step(a, 0.9, 1.5)); f = np.abs(fbm(256, 256, 2.4, 172, 3)); note = blend(note, "#5a4426", 0.4 * step(f, 0.05, 0.01))
    parts = dict(god=god(), note=note, lantern=lantern(), slat=slat, **{f"tag{i}": tag(i) for i in range(1, 7)}, **{f"trade{i}": trade(i) for i in range(1, 7)})
    for i in range(1, 4): parts[f"leaf{i}"], m = ledger(i); x, y, w, h = SHEET[f"leaf{i}"]; al[y:y + h, x:x + w] = m
    for n, p in parts.items(): x, y, w, h = SHEET[n]; im[y:y + h, x:x + w] = p
    return im, al

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); make = dict(calico=calico, reed=reed, papers=papers)
    for n in sys.argv[2:] or make: c, a = make[n](); Image.fromarray(np.clip(np.dstack([c, a * 255]) + 0.5, 0, 255).astype(np.uint8), "RGBA").save(os.path.join(out, f"servants_{n}.png")); print("painted", n)
