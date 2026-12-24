"""Painted artwork for the Opera Stage, drawn from scratch with numpy and Pillow.

Each function writes a PNG and returns its path. Where a design is woven or gilded with metal thread,
the alpha channel is the gold mask (1 = metal), which the shaders read for metalness and gloss.
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, "fonts", "MaShanZheng-Regular.ttf")      # SIL Open Font License
OUT = None                                                         # set by build.py


def rgb(h): h = h.lstrip("#"); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def rgbf(h): return np.array(rgb(h)) / 255.0

def write(img, name):
    p = os.path.join(OUT, name)
    if not isinstance(img, Image.Image): img = Image.fromarray((np.clip(img, 0, 1) * 255 + 0.5).astype(np.uint8))
    img.save(p); return p

def fbm(h, w, beta=2.2, seed=0, ax=1.0, ay=1.0):
    """Tileable 1/f noise in 0..1; ax, ay stretch it."""
    r = np.random.default_rng(seed); f = np.fft.fftfreq(h)[:, None] * h * ay; g = np.fft.rfftfreq(w)[None] * w * ax
    k = np.sqrt(f * f + g * g); k[0, 0] = 1
    x = np.fft.irfft2(np.fft.rfft2(r.standard_normal((h, w))) / k ** (beta / 2), s=(h, w)).astype(np.float32)
    lo, hi = np.percentile(x, (0.5, 99.5)); return np.clip((x - lo) / (hi - lo), 0, 1)

def ss(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def blur(a, r): return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255


# ------------------------------------------------------------------ motifs (drawn into two layers: colour and gold)
class Art:
    """RGB drawing with a parallel gold mask."""
    def __init__(self, w, h, bg): self.w, self.h = w, h; self.im = Image.new("RGB", (w, h), rgb(bg)); self.d = ImageDraw.Draw(self.im); self.gm = Image.new("L", (w, h), 0); self.g = ImageDraw.Draw(self.gm)
    GOLD = "#d9a441"
    def poly(self, pts, col, gold=False): self.d.polygon(pts, fill=rgb(col)); self.g.polygon(pts, fill=255 if gold else 0)
    def line(self, pts, w, col=None, gold=True):
        c = col or self.GOLD
        self.d.line(pts, fill=rgb(c), width=int(w), joint="curve"); self.g.line(pts, fill=255 if gold else 0, width=int(w), joint="curve")
        r = w / 2
        if w > 3:
            for x, y in (pts[0], pts[-1]): self.disc(x, y, r, c, gold)
    def disc(self, x, y, r, col=None, gold=False): b = [x - r, y - r, x + r, y + r]; self.d.ellipse(b, fill=rgb(col or self.GOLD)); self.g.ellipse(b, fill=255 if gold else 0)
    def ring(self, x, y, r, w, col=None, gold=True): b = [x - r, y - r, x + r, y + r]; self.d.ellipse(b, outline=rgb(col or self.GOLD), width=int(w)); self.g.ellipse(b, outline=255 if gold else 0, width=int(w))
    def rect(self, x0, y0, x1, y1, col, gold=False): self.d.rectangle([x0, y0, x1, y1], fill=rgb(col)); self.g.rectangle([x0, y0, x1, y1], fill=255 if gold else 0)
    def text(self, x, y, s, size, col=None, gold=True):
        f = ImageFont.truetype(FONT, int(size)); self.d.text((x, y), s, font=f, fill=rgb(col or self.GOLD), anchor="mm"); self.g.text((x, y), s, font=f, fill=255 if gold else 0, anchor="mm")
    def save(self, name, scale=1, extra=None):
        im = self.im; gm = self.gm
        if scale != 1: sz = (int(self.w * scale), int(self.h * scale)); im = im.resize(sz, Image.LANCZOS); gm = gm.resize(sz, Image.LANCZOS)
        if extra: im = extra(im)
        im = im.convert("RGB"); im.putalpha(gm); return write(im, name)


def cloud(a, x, y, s, col=None, gold=True, w=None, flip=1):
    """Ruyi cloud: three curls and a trailing tail."""
    w = w or max(3, s * 0.09)
    for cx, cy, r, t0, t1 in ((0, 0, 0.42, 0.2, 2.35), (-0.62, 0.22, 0.32, 0.1, 2.2), (0.62, 0.22, 0.32, 0.9, 2.95)):
        p = []
        for k in range(40):
            t = k / 39; an = math.pi * (t0 + (t1 - t0) * t); rr = r * (1 - 0.72 * t)
            p.append((x + flip * s * (cx + rr * math.cos(an)), y + s * (cy - rr * math.sin(an))))
        a.line(p, w, col, gold)
    a.line([(x + flip * s * (0.9 + 0.06 * k), y + s * (0.5 - 0.10 * math.sin(k * 0.55))) for k in range(14)], w * 0.8, col, gold)
    a.line([(x + flip * s * (-0.95 + 0.1 * k), y + s * 0.56) for k in range(19)], w * 0.8, col, gold)

def flower(a, x, y, R, cols, petals=(16, 12, 8), core="#d9a441", line="#f0e6cf", lw=3):
    """Whirling 旋子 flower: rings of rounded petals, one colour per ring."""
    for ring, (n, c) in enumerate(zip(petals, cols)):
        r0 = R * (1 - ring * 0.30); pr = r0 * math.sin(math.pi / n) * 1.02; rc = r0 - pr
        for k in range(n):
            an = 2 * math.pi * (k + 0.5 * (ring % 2)) / n; px, py = x + rc * math.cos(an), y + rc * math.sin(an)
            a.disc(px, py, pr, line); a.disc(px, py, pr - lw, c); a.disc(px, py, pr * 0.42, line); a.disc(px, py, pr * 0.42 - lw * 0.7, c)
        a.disc(x, y, rc, line); a.disc(x, y, rc - lw, cols[(ring + 1) % len(cols)])
    a.disc(x, y, R * 0.22, core, True)
    a.ring(x, y, R * 0.13, lw, "#7a2a14", False)

def meander(a, x0, y0, x1, y1, u, w, col=None, gold=True):
    """Key-fret border (回纹) between two points along x or y."""
    horiz = abs(x1 - x0) > abs(y1 - y0); L = abs(x1 - x0) if horiz else abs(y1 - y0); n = max(1, int(L // (u * 1.25))); st = L / n
    pat = [(0, 1), (0, 0), (0.86, 0), (0.86, 0.8), (0.28, 0.8), (0.28, 0.36), (0.58, 0.36)]
    for k in range(n):
        p = [(x0 + (k + 0.08 + q[0] * 0.9) * st, y0 + q[1] * u) if horiz else (x0 + q[1] * u, y0 + (k + 0.08 + q[0] * 0.9) * st) for q in pat]
        a.line(p, w, col, gold)

def vine(a, x0, x1, y, amp, n, w, col=None, gold=True, leaf=None):
    """Running vine with a spiral in every wave."""
    P = [(x0 + (x1 - x0) * t / 160, y + amp * math.sin(n * math.pi * t / 160)) for t in range(161)]; a.line(P, w, col, gold)
    for k in range(n):
        cx = x0 + (x1 - x0) * (k + 0.5) / n; sg = 1 if k % 2 == 0 else -1; R = min((x1 - x0) / n * 0.42, amp * 1.5)
        sp = []
        for t in range(44):
            u = t / 43; an = sg * (math.pi * 0.95) - sg * u * 1.6 * 2 * math.pi; r = R * (1 - 0.85 * u ** 0.85); sp.append((cx + r * math.cos(an), y - sg * amp * 0.1 + r * math.sin(an)))
        a.line(sp, w, col, gold); a.disc(*sp[-1], w * 1.4, leaf or col, gold)
        for an in (0.4, 1.3, 2.2, 3.0):
            lx, ly = cx + R * 1.05 * math.cos(an), y - sg * amp * 0.1 + sg * R * 1.05 * math.sin(an)
            a.poly([(lx + R * 0.30 * math.cos(q) * math.cos(an) - R * 0.12 * math.sin(q) * math.sin(an), ly + sg * (R * 0.30 * math.cos(q) * math.sin(an) + R * 0.12 * math.sin(q) * math.cos(an))) for q in np.linspace(0, 6.283, 14)], leaf or col or a.GOLD, gold)


# ------------------------------------------------------------------ artwork
def aged(im, amt=0.35, seed=5, dirt="#5a4a34"):
    """Uneven fading, craquelure-scale grime and fine speckle."""
    a = np.asarray(im.convert("RGB"), np.float32) / 255; h, w = a.shape[:2]
    big = fbm(h, w, 3.0, seed)[..., None]; fine = fbm(h, w, 1.4, seed + 1)[..., None]
    a = a * (1 - amt * 0.45 * (1 - big)) * (0.90 + 0.18 * fine); g = ss(big[..., 0], 0.55, 0.95)[..., None] * amt * 0.5
    a = a * (1 - g) + g * rgbf(dirt) * (0.6 + 0.6 * a.mean(2, keepdims=True))
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))

def beam_painting(w=6144, h=512):
    """Architrave painting (旋子彩画): end boxes, whirling flowers and a long centre panel with gold scroll."""
    a = Art(w, h, "#1d5a52"); W = "#e9dfc6"; B = "#1f4a83"; G = "#23695a"; K = "#1a1a1c"; R = "#8e2418"; m = h // 2
    def diamond(x0, x1, tip, col, inset, line=W, lw=10):
        for c, i, gold in ((a.GOLD, 0, True), (line, lw, False), (col, 2 * lw, False)):
            i += inset; a.poly([(x0 + i * 1.3, m), (x0 + tip + i * 0.5, i), (x1 - tip - i * 0.5, i), (x1 - i * 1.3, m), (x1 - tip - i * 0.5, h - i), (x0 + tip + i * 0.5, h - i)], c, gold)
    for sx in (0, 1):
        X = (lambda x: x) if sx == 0 else (lambda x: w - x)
        def r(x0, x1, c, gold=False): a.rect(min(X(x0), X(x1)), 0, max(X(x0), X(x1)), h, c, gold)
        r(0, 40, a.GOLD, True); r(40, 60, W); r(60, 300, B); r(300, 320, W); r(320, 350, a.GOLD, True); r(350, 370, K); r(370, 1560, G)
        flower(a, X(180), m, 105, (R, B, G), petals=(12, 9, 6))
        for y in (0, h): flower(a, X(180), y, 100, (G, B, R), petals=(12, 9, 6))
        flower(a, X(680), m, 232, (B, G, R)); flower(a, X(1180), m, 232, (G, B, R))
        for y in (0, h): flower(a, X(930), y, 200, (R, B, G)); flower(a, X(430), y, 150, (R, G, B)); flower(a, X(1430), y, 170, (R, B, G))
    diamond(1420, w - 1420, 260, B, 0); diamond(1560, w - 1560, 230, R, 26)
    vine(a, 1920, w - 1920, m, h * 0.17, 12, 11)
    a.rect(0, 0, w, 14, a.GOLD, True); a.rect(0, h - 14, w, h, a.GOLD, True); a.rect(0, 14, w, 24, W); a.rect(0, h - 24, w, h - 14, W)
    return a.save("beam_painting.png", 0.6667, lambda im: aged(im, 0.55, 3))

def coffer(n=1024):
    """One coffered-ceiling panel (天花): crane-and-cloud roundel on blue-green."""
    a = Art(n, n, "#1f5b50"); m = n / 2
    a.rect(0, 0, n, 26, a.GOLD, True); a.rect(0, n - 26, n, n, a.GOLD, True); a.rect(0, 0, 26, n, a.GOLD, True); a.rect(n - 26, 0, n, n, a.GOLD, True)
    for sx in (-1, 1):
        for sy in (-1, 1): cloud(a, m + sx * n * 0.345, m + sy * n * 0.345, n * 0.085, "#e8dcc0", False, flip=sx)
    a.disc(m, m, n * 0.40, a.GOLD, True); a.disc(m, m, n * 0.385, "#1e447c"); a.ring(m, m, n * 0.345, 7)
    flower(a, m, m, n * 0.25, ("#9c2b1c", "#23695a", "#1f4a83"), lw=5)
    for k in range(8):
        an = k * math.pi / 4; cloud(a, m + n * 0.298 * math.cos(an), m + n * 0.298 * math.sin(an), n * 0.034)
    return a.save("coffer.png", 1, lambda im: aged(im, 0.5, 9))

def plaque(w=2048, h=760):
    a = Art(w, h, "#15110e")
    a.text(w * 0.30, h * 0.5, "戏", h * 0.72); a.text(w * 0.70, h * 0.5, "台", h * 0.72)
    return a.save("plaque.png")

def couplet(s, name, w=320):
    h = int(w * (1.12 * len(s) + 0.9)); a = Art(w, h, "#14100d")
    a.d.rectangle([10, 10, w - 11, h - 11], outline=rgb(a.GOLD), width=6); a.g.rectangle([10, 10, w - 11, h - 11], outline=255, width=6)
    for k, c in enumerate(s): a.text(w / 2, w * (1.0 + 1.12 * k), c, w * 0.86)
    return a.save(name)

def brocade(name, base, dark, n=1024):
    """Tiling silk brocade: roundels, four-petal fillers and clouds in gold thread on damask."""
    a = Art(n, n, base); m = n // 4
    for cx, cy in ((m, m), (3 * m, 3 * m)):
        a.ring(cx, cy, n * 0.185, 7); a.ring(cx, cy, n * 0.168, 3)
        for k in range(8):
            an = k * math.pi / 4
            sp = [(cx + n * 0.118 * math.cos(an) + n * 0.04 * (1 - t / 24) * math.cos(an + 2.6 + t * 0.32), cy + n * 0.118 * math.sin(an) + n * 0.04 * (1 - t / 24) * math.sin(an + 2.6 + t * 0.32)) for t in range(24)]
            a.line(sp, 5)
        for k in range(12): an = k * math.pi / 6; a.disc(cx + n * 0.052 * math.cos(an), cy + n * 0.052 * math.sin(an), n * 0.013, None, True)
        a.disc(cx, cy, n * 0.026, None, True)
    for cx, cy in ((3 * m, m), (m, 3 * m)):
        cloud(a, cx, cy - n * 0.05, n * 0.075); cloud(a, cx + n * 0.02, cy + n * 0.09, n * 0.05, flip=-1)
    for cx in (0, n // 2, n):
        for cy in (0, n // 2, n):
            if (cx + cy) % n == 0 or True:
                for k in range(4): an = k * math.pi / 2; a.poly([(cx + n * 0.035 * math.cos(an) + n * 0.02 * math.cos(q), cy + n * 0.035 * math.sin(an) + n * 0.02 * math.sin(q)) for q in np.linspace(0, 6.283, 12)], a.GOLD, True)
    def damask(im):
        x = np.asarray(im, np.float32) / 255; yy, xx = np.mgrid[0:n, 0:n]; g = np.asarray(a.gm, np.float32)[..., None] / 255
        d = ((np.sin((xx + yy) * 2 * math.pi / 64) * np.sin((xx - yy) * 2 * math.pi / 64)) > 0.1)[..., None] * 0.09
        return Image.fromarray((np.clip(x * (1 - g) * (1 - d) + d * (1 - g) * rgbf(dark) + x * g, 0, 1) * 255).astype(np.uint8))
    return a.save(name, 1, damask)

def table_skirt(name="skirt.png", base="#8f1712", w=2400, h=1100):
    """Embroidered table frontal (桌围): valance band, centre roundel, cloud scatter, wave-and-rock hem."""
    a = Art(w, h, base); m = w / 2; cy = h * 0.55
    a.rect(0, 0, w, h * 0.17, "#1d3f7a"); vine(a, 60, w - 60, h * 0.085, h * 0.03, 16, 7); a.rect(0, h * 0.17, w, h * 0.185, a.GOLD, True)
    a.ring(m, cy, h * 0.30, 12); a.ring(m, cy, h * 0.275, 5); flower(a, m, cy, h * 0.24, ("#e8c46a", "#b8322a", "#24508e"), petals=(20, 14, 9), lw=4)
    for sx in (-1, 1):
        for x, y, s in ((0.18, 0.36, 60), (0.30, 0.56, 80), (0.19, 0.74, 60), (0.41, 0.35, 70), (0.42, 0.70, 62)): cloud(a, m + sx * w * x, h * y, s, flip=sx)
    cols = ("#24508e", "#2c7a63", "#e9dcc0", "#d9a441", "#b8322a"); y0 = h * 0.86
    for k, c in enumerate(cols):
        p = [(x, y0 + k * h * 0.024 + h * 0.022 * math.sin(x / w * 26 * math.pi)) for x in range(0, w + 1, 12)]; a.poly(p + [(w, h), (0, h)], c, c == "#d9a441")
    for k in range(27):
        cx = w * k / 26
        for r, c in ((0.052, "#e9dcc0"), (0.042, "#24508e"), (0.031, "#e9dcc0"), (0.021, "#d9a441")): a.disc(cx, h * 1.0, h * r, c, c == "#d9a441")
    a.d.rectangle([14, 14, w - 15, h - 15], outline=rgb(a.GOLD), width=12); a.g.rectangle([14, 14, w - 15, h - 15], outline=255, width=12)
    return a.save(name)

def rug(w=2600, h=1700):
    """Red stage carpet (氍毹) with key-fret border and centre medallion."""
    a = Art(w, h, "#6f130f")
    for i, c in ((0, "#c99a4b"), (22, "#1c2f55"), (150, "#c99a4b"), (166, "#7d1812")): a.rect(i, i, w - 1 - i, h - 1 - i, c)
    y = 48; u = 74
    for q in ((60, y, w - 60, y), (60, h - y - u, w - 60, h - y - u)): meander(a, *q, u, 13, "#c99a4b", False)
    for q in ((y, 160, y, h - 160), (w - y - u, 160, w - y - u, h - 160)): meander(a, *q, u, 13, "#c99a4b", False)
    m, c = w / 2, h / 2
    a.disc(m, c, h * 0.29, "#c99a4b"); a.disc(m, c, h * 0.28, "#1c2f55"); flower(a, m, c, h * 0.25, ("#c99a4b", "#8f2418", "#2a5a78"), petals=(20, 15, 10), core="#c99a4b", line="#dbc9a0", lw=5)
    for sx in (-1, 1):
        for sy in (-1, 1):
            flower(a, m + sx * w * 0.36, c + sy * h * 0.27, h * 0.085, ("#c99a4b", "#1c2f55", "#8f2418"), petals=(12, 9, 6), core="#c99a4b", line="#dbc9a0")
            cloud(a, m + sx * w * 0.24, c + sy * h * 0.20, 70, "#c99a4b", False, flip=sx); cloud(a, m + sx * w * 0.36, c + sy * h * 0.06, 56, "#2a5a78", False, flip=-sx)
    a.gm.paste(0, (0, 0, w, h)); return a.save("rug.png", 1, lambda im: aged(im, 0.5, 14, "#4a3426"))   # wool: no metal thread

def door_curtain(name, base="#7c1512", w=1024, h=1800):
    a = Art(w, h, base)
    a.rect(0, 0, w, h * 0.12, "#1d3f7a"); vine(a, 40, w - 40, h * 0.06, h * 0.02, 8, 7); a.rect(0, h * 0.12, w, h * 0.128, a.GOLD, True)
    a.ring(w / 2, h * 0.42, w * 0.33, 12); a.ring(w / 2, h * 0.42, w * 0.30, 5); flower(a, w / 2, h * 0.42, w * 0.26, ("#e8c46a", "#b8322a", "#24508e"), petals=(18, 13, 9), lw=4)
    for sx in (-1, 1):
        for y, s in ((0.20, 56), (0.68, 70), (0.80, 54)): cloud(a, w / 2 + sx * w * 0.27, h * y, s, flip=sx)
    for k, c in enumerate(("#24508e", "#2c7a63", "#e9dcc0", "#d9a441")):
        p = [(x, h * (0.905 + 0.018 * k) + h * 0.012 * math.sin(x / w * 12 * math.pi)) for x in range(0, w + 1, 8)]; a.poly(p + [(w, h), (0, h)], c, c == "#d9a441")
    a.d.rectangle([12, 12, w - 13, h - 13], outline=rgb(a.GOLD), width=12); a.g.rectangle([12, 12, w - 13, h - 13], outline=255, width=12)
    return a.save(name)

def chair_cover(w=900, h=4200):
    """Embroidered chair cover (椅披): runs up the back, over the crest rail, down the back rest, across the seat and down the front."""
    a = Art(w, h, "#8a1511"); m = w / 2; a.rect(0, 0, 62, h, "#1d3f7a"); a.rect(w - 62, 0, w, h, "#1d3f7a")
    for x in (62, w - 72): a.rect(x, 0, x + 10, h, a.GOLD, True)
    for k in range(56): y = h * (k + 0.5) / 56; [a.disc(x, y, 13) for x in (31, w - 31)]
    for y0, y1 in ((0.285, 0.345), (0.612, 0.652)):
        a.rect(72, h * y0, w - 72, h * y1, "#1d3f7a"); vine(a, 100, w - 100, h * (y0 + y1) / 2, h * (y1 - y0) * 0.22, 6, 7); [a.rect(72, h * y, w - 72, h * y + 9, a.GOLD, True) for y in (y0, y1)]
    for y, q in ((0.475, 0.36), (0.150, 0.30), (0.888, 0.27)): a.ring(m, h * y, w * (q + 0.035), 11); a.ring(m, h * y, w * (q + 0.010), 5); flower(a, m, h * y, w * (q - 0.02), ("#e8c46a", "#b8322a", "#24508e"), petals=(18, 13, 9), lw=4)
    for sx in (-1, 1): [cloud(a, m + sx * w * 0.25, h * y, 58, flip=sx) for y in (0.372, 0.583, 0.690, 0.755, 0.825, 0.235, 0.070)]
    for q, sg in ((0.955, 1), (0.045, -1)):
        for k, c in enumerate(("#24508e", "#2c7a63", "#e9dcc0", "#d9a441")): y = h * (q + sg * 0.011 * k); e = h if sg > 0 else 0; a.poly([(x, y + h * 0.006 * math.sin(x / w * 10 * math.pi)) for x in range(0, w + 1, 8)] + [(w, e), (0, e)], c, c == "#d9a441")
    return a.save("chair_cover.png")

def door_sign(s, name, w=900, h=360):
    a = Art(w, h, "#15110e"); a.text(w * 0.29, h * 0.5, s[0], h * 0.76); a.text(w * 0.71, h * 0.5, s[1], h * 0.76); return a.save(name)

def lantern_skin(w=2048, h=1024):
    """Gold papercut band for the red silk lanterns (alpha = gold)."""
    a = Art(w, h, "#b01c10")
    for k in range(4):
        x = (k + 0.5) * w / 4; a.ring(x, h * 0.5, h * 0.17, 12); a.ring(x, h * 0.5, h * 0.145, 5); a.text(x, h * 0.505, "福" if k % 2 == 0 else "寿", h * 0.20); x2 = k * w / 4
        for q in (x2, x2 + w): cloud(a, q, h * 0.5, 62)
    for y in (0.15, 0.85): a.rect(0, h * y - 5, w, h * y + 5, a.GOLD, True)
    meander(a, 0, h * 0.075, w, h * 0.075, 48, 8); meander(a, 0, h * 0.88, w, h * 0.88, 48, 8)
    return a.save("lantern_skin.png")

def porcelain(w=2048, h=1024):
    """Underglaze cobalt scrolls and border lines on white; wraps round a pot in x, repeats in y."""
    a = Art(w, h, "#e6e9e6"); C, C2 = "#1d3a86", "#5470ae"
    for y, k in ((0.06, 7), (0.10, 4), (0.90, 4), (0.94, 7)): a.line([(0, h * y), (w, h * y)], k, C, False)
    for i in range(33): x = i * w / 32; a.poly([(x - w / 74, h * 0.115), (x, h * 0.185), (x + w / 74, h * 0.115)], C2); a.poly([(x - w / 74, h * 0.885), (x, h * 0.815), (x + w / 74, h * 0.885)], C2)
    vine(a, -w / 8, w * 9 / 8, h * 0.5, h * 0.14, 10, 11, C, False, C2)
    for k in range(5): x = k * w / 4; flower(a, x, h * 0.5, h * 0.135, (C2, "#c4cfe4", C), petals=(12, 9, 6), core=C, line="#eef0ee", lw=4)
    a.gm.paste(0, (0, 0, w, h)); return a.save("porcelain.png", 1, lambda im: im.filter(ImageFilter.GaussianBlur(1.6)))

def drum_face(n=1024):
    yy, xx = np.mgrid[0:n, 0:n]; r = np.hypot(xx - n / 2, yy - n / 2) / (n / 2)
    f = fbm(n, n, 2.6, 51)[..., None]; col = rgbf("#cdb283")[None, None] * (0.72 + 0.4 * f); wear = np.exp(-(r / 0.32) ** 2)[..., None]
    col = col * (1 - 0.34 * wear) * (1 - 0.35 * ss(r, 0.86, 1.0))[..., None]
    v = fbm(n, n, 1.7, 52, 1.0, 1.0); col *= (1 - 0.18 * ss(np.abs(v - 0.5), 0.03, 0.0))[..., None]
    return write(col, "drum_face.png")


def landscape(w=4600, h=2900):
    """Blue-green landscape on gold silk (青绿山水) for the stage screen."""
    r = np.random.default_rng(42); yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); f1 = fbm(h, w, 2.8, 1); f2 = fbm(h, w, 1.5, 2)
    top, bot = rgbf("#b98f4c"), rgbf("#d8b878"); t = (yy / h)[..., None]; img = ((top * (1 - t) + bot * t) * (0.86 + 0.2 * f1[..., None]) * (0.95 + 0.1 * f2[..., None])).astype(np.float32)
    img *= 1 - 0.04 * ((np.floor(xx / 300) + np.floor(yy / 300)) % 2)[..., None]                    # squares of gold leaf
    seam = np.minimum(np.minimum(xx % 300, 300 - xx % 300), np.minimum(yy % 300, 300 - yy % 300)); img *= (1 - 0.14 * np.exp(-(seam / 3.0) ** 2))[..., None]
    d2 = np.hypot(xx - w * 0.735, yy - h * 0.20); sun = ss(d2, h * 0.082, h * 0.079)[..., None]; img = img * (1 - sun) + sun * rgbf("#a93a22") * (0.88 + 0.2 * f1[..., None])
    fibre = fbm(h, w, 1.5, 6, 0.16, 1.0); wash = fbm(h, w, 2.4, 7); xs = np.arange(w, dtype=np.float32); ink_c, moss_c, ochre = rgbf("#1d211d"), rgbf("#1f3527"), rgbf("#a9763c")
    def fold(x, y, W, H, col, alpha, rr):
        """One rounded rock fold: inked brow, mineral colour washing down to ochre, dry-brush strokes that follow the fall of the rock."""
        wl, wr = W * rr.uniform(0.75, 1.25), W * rr.uniform(0.75, 1.25); x0, x1 = int(max(0, x - wl * 1.15)), int(min(w, x + wr * 1.15))
        if x1 - x0 < 8: return
        q = xs[x0:x1] - x; u = np.where(q < 0, -q / wl, q / wr); m = max(4, (x1 - x0) // 24); jag = np.interp(np.arange(x1 - x0), np.linspace(0, x1 - x0, m), rr.standard_normal(m)); m = max(6, (x1 - x0) // 7); fine = np.interp(np.arange(x1 - x0), np.linspace(0, x1 - x0, m), rr.standard_normal(m))
        O = y + H * u ** rr.uniform(1.35, 1.9) + H * (0.022 * jag + 0.007 * fine) * (0.3 + u); y0, y1 = int(max(0, O.min() - 3)), int(min(h, y + H * 1.12))
        if y1 - y0 < 8: return
        sl = np.s_[y0:y1, x0:x1]; D = yy[sl] - O[None]; dep = np.clip(D / H, 0, 2); fb = fibre[sl]; ws = wash[sl]; side = np.clip(q / np.where(q < 0, wl, wr), -1, 1)[None]
        k = ss(dep + 0.35 * (ws - 0.5), 0.06, 0.62)[..., None]; c = col * (1 - k) + ochre * k; c = c * (0.98 - 0.20 * side + 0.22 * (ws - 0.5))[..., None]
        dry = ss(fb + 0.30 * np.exp(-dep / 0.16), 0.56, 0.74) * (1 - ss(dep, 0.45, 0.85)) * 0.55; brow = np.exp(-np.clip(D, 0, None) / (3.0 + 3.5 * np.clip(jag[None] + 1, 0, 2))) * 0.85; ink = np.maximum(dry, brow)[..., None]; c = c * (1 - ink) + ink_c * ink
        gl = (np.exp(-((D - 13) / 3.2) ** 2) * 0.55 * (alpha > 0.8))[..., None]; c = c * (1 - gl) + rgbf("#d8a94e") * gl
        a = (ss(D, -1.5, 1.5) * (1 - ss(dep + 0.25 * (ws - 0.5), 0.62, 1.0)) * (1 - ss((yy[sl] - y) / H + 0.3 * (ws - 0.5), 0.70, 1.02)) * alpha)[..., None]; img[sl] = img[sl] * (1 - a) + c * a
        if alpha > 0.6:                                                                             # moss dots along the brow
            for _ in range(int(6 + W / 22)):
                i = int(rr.integers(0, x1 - x0)); cx = x0 + i; R = rr.uniform(3.5, 8.5); cy = O[i] + rr.uniform(-R, R * 1.5); a0, b0 = int(cy - 2 * R), int(cx - 2 * R)
                if u[i] > 0.85 or a0 < 0 or b0 < 0 or cy + 2 * R >= h or cx + 2 * R >= w: continue
                s_ = np.s_[a0:int(cy + 2 * R), b0:int(cx + 2 * R)]; dd = np.hypot((xx[s_] - cx) * 0.8, yy[s_] - cy); al = ss(dd, R, R * 0.6)[..., None] * 0.85; img[s_] = img[s_] * (1 - al) + moss_c * al
    def mountain(x, base, H, W, hue, alpha, n, seed):
        """A massif heaped up from overlapping folds, tall and narrow at the summit, broad at the foot."""
        rr = np.random.default_rng(seed); az, ma = rgbf("#1f5c86"), rgbf("#2f7d66"); L = []
        for j in range(n):
            t = (j + rr.uniform(0, 0.8)) / n if j else 0.0; off = np.clip(rr.normal(0, 0.10 + 0.52 * t), -0.12 - 0.85 * t, 0.12 + 0.85 * t); L.append((base - H * (1 - t) ** 0.92, x + off * W, W * (0.17 + 0.24 * t) * rr.uniform(0.75, 1.25), H * rr.uniform(0.34, 0.56) * (1.15 - 0.45 * t), rr.random()))
        for y, px, W_, H_, q in sorted(L): cm = np.clip(hue + (q - 0.5) * 0.5, 0, 1); fold(px, y, W_, H_, az * (1 - cm) + ma * cm, alpha, rr)
    i = 0
    for row, (base, H, n, alpha, folds) in enumerate(((0.52, 0.15, 13, 0.34, 6), (0.64, 0.27, 9, 0.66, 11), (0.80, 0.40, 7, 0.94, 18), (0.965, 0.26, 7, 1.0, 14))):
        if row == 3:                                                                                # river ripples, behind the near rocks
            im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)); d = ImageDraw.Draw(im, "RGBA")
            for y in np.linspace(0.88, 0.985, 12) * h:
                for _ in range(26): x = r.uniform(0, w); L = r.uniform(60, 260); d.line([(x + L * q / 12, y + 5 * math.sin(q * 1.3 + x)) for q in range(13)], fill=(40, 58, 58, 80), width=3)
            img = np.asarray(im, np.float32) / 255
        for k in range(n):
            x = (k + r.uniform(0.15, 0.85)) / n; lift = 0.50 + 0.95 * abs(x - 0.47) ** 0.75 if row else 1.0; mountain(x * w, (base + r.uniform(-0.02, 0.02)) * h, H * h * r.uniform(0.75, 1.12) * lift, w / n * r.uniform(0.55, 0.85), r.random(), alpha, folds, 100 + i); i += 1
        m = np.exp(-((yy - (base + 0.01) * h) / (h * 0.050)) ** 2) * (0.25 + 0.65 * fbm(h, w, 2.6, 70 + row, 1.0, 3.0)) * (0.95 if row < 3 else 0.5); m = m[..., None]; img = img * (1 - m) + rgbf("#dcc490") * m      # a band of mist in front of each range
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)); d = ImageDraw.Draw(im, "RGBA")
    def tree(x, y, s, seed):
        """Old pine: leaning scaly trunk, drooping boughs, needles in flat clouds built from small fans."""
        q = np.random.default_rng(seed); lean = q.uniform(0.10, 0.30) * (1 if seed % 2 else -1); T_ = np.linspace(0, 1, 40); X = x + s * (lean * T_ + 0.055 * np.sin(T_ * 6.0 + seed) * T_ ** 0.5); Y = y - s * T_; R = s * (0.030 * (1 - T_) ** 0.8 + 0.006)
        def limb(P, R0, R1):
            for (a, b), rad in zip(P, np.linspace(R0, R1, len(P))): d.ellipse([a - rad, b - rad, a + rad, b + rad], fill=(52, 36, 25, 255))
        def pad(cx, cy, W):
            for lay, tone in ((0, 0), (1, 26)):                                                       # dark underside, lighter top
                for _ in range(int(26 + W * 0.30)):
                    a = q.uniform(-1, 1); fx = cx + a * W; fy = cy - (W * 0.20 * math.sqrt(1 - a * a) * q.uniform(0, 1)) - lay * W * 0.05; L = s * 0.030 * q.uniform(0.8, 1.25); g = int(q.integers(0, 22)) + tone
                    for e in np.linspace(0.12, math.pi - 0.12, 9): d.line([(fx, fy), (fx + L * 1.25 * math.cos(e), fy - L * math.sin(e))], fill=(24 + g // 2, 58 + g, 44 + g // 2, 235), width=max(2, int(s * 0.0035)))
        for i_ in range(39): P = list(zip(np.linspace(X[i_], X[i_ + 1], 8), np.linspace(Y[i_], Y[i_ + 1], 8))); limb(P, R[i_], R[i_ + 1])
        for _ in range(int(s * 0.10)): j = int(q.integers(0, 30)); a = q.uniform(-0.7, 0.7) * R[j]; e = R[j] * 0.35; d.arc([X[j] + a - e, Y[j] - e, X[j] + a + e, Y[j] + e], 20, 200, fill=(120, 88, 58, 200), width=max(1, int(s * 0.003)))
        for k in range(8):
            j = int(14 + 25 * k / 7); sd = 1 if (k + seed) % 2 else -1; L = s * (0.40 - 0.27 * (k / 7)) * q.uniform(0.85, 1.15); u = np.linspace(0, 1, 40); bx = X[j] + sd * L * u; by = Y[j] - s * 0.05 * np.sin(u * 2.6) + s * 0.035 * u ** 2; limb(list(zip(bx, by)), R[j] * 0.55, s * 0.003)
            pad(bx[-1], by[-1], L * 0.52); pad(bx[20], by[20] - s * 0.015, L * 0.34)
        pad(X[-1], Y[-1], s * 0.13)
    for i, (x, y, s) in enumerate(((0.05, 0.93, 760), (0.115, 0.95, 560), (0.94, 0.94, 680), (0.875, 0.955, 430), (0.36, 0.90, 260), (0.40, 0.905, 200), (0.63, 0.90, 240), (0.67, 0.905, 180))): tree(x * w, y * h, s, i)
    px, py, u = w * 0.225, h * 0.865, 34                                                              # riverside pavilion
    d.polygon([(px - 5 * u, py - 5 * u), (px - 4 * u, py - 5.5 * u), (px, py - 8 * u), (px + 4 * u, py - 5.5 * u), (px + 5 * u, py - 5 * u), (px + 3.6 * u, py - 4.7 * u), (px - 3.6 * u, py - 4.7 * u)], fill=(44, 46, 46, 255))
    for q in (-3, -1, 1, 3): d.rectangle([px + q * u - 6, py - 4.8 * u, px + q * u + 6, py], fill=(132, 40, 26, 255))
    d.rectangle([px - 4 * u, py - 0.3 * u, px + 4 * u, py + 0.4 * u], fill=(120, 100, 70, 255)); d.rectangle([px - 3 * u, py - 1.3 * u, px + 3 * u, py - 1.1 * u], fill=(132, 40, 26, 255))
    bx, by = w * 0.53, h * 0.935                                                                      # fishing boat
    d.polygon([(bx - 150, by - 22), (bx - 95, by + 16), (bx + 95, by + 16), (bx + 160, by - 26), (bx + 90, by - 4), (bx - 90, by - 4)], fill=(58, 40, 26, 255)); d.pieslice([bx - 62, by - 62, bx + 62, by + 40], 180, 360, fill=(120, 92, 54, 255)); d.line([(bx + 118, by - 10), (bx + 118, by - 112)], fill=(58, 40, 26, 255), width=5)
    for i in range(9):                                                                                # geese
        gx, gy = w * (0.52 + 0.022 * i), h * (0.13 + 0.010 * abs(i - 3)); d.line([(gx - 24, gy - 10), (gx, gy), (gx + 24, gy - 12)], fill=(34, 32, 28, 230), width=5)
    f = ImageFont.truetype(FONT, 150)
    for k, c in enumerate("戏台小天地"): d.text((w * 0.105, h * (0.075 + 0.058 * k)), c, font=f, fill=(30, 26, 22, 235), anchor="mm")
    for k, c in enumerate("天地大戏台"): d.text((w * 0.068, h * (0.095 + 0.058 * k)), c, font=f, fill=(30, 26, 22, 235), anchor="mm")
    d.rectangle([w * 0.068 - 48, h * 0.385 - 48, w * 0.068 + 48, h * 0.385 + 48], fill=(166, 34, 22, 240)); d.text((w * 0.068, h * 0.385), "戏", font=ImageFont.truetype(FONT, 84), fill=(226, 190, 130, 255), anchor="mm")
    return write(im.convert("RGB"), "landscape.png")


def moon(n=1024):
    a = fbm(n, n, 2.9, 80); b = fbm(n, n, 1.8, 81); m = ss(a, 0.45, 0.7); v = 0.95 - 0.42 * m - 0.12 * (1 - b)
    r = np.random.default_rng(8); yy, xx = np.mgrid[0:n, 0:n]
    for _ in range(70):
        x, y, R = r.uniform(0, n), r.uniform(0, n), 4 + 26 * r.random() ** 3; q = np.hypot(xx - x, yy - y) / R; v += 0.10 * np.exp(-((q - 1) / 0.22) ** 2) - 0.08 * (q < 0.9)
    return write(np.dstack([v, v * 0.97, v * 0.90]), "moon.png")
