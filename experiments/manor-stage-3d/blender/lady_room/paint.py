"""Everything painted or written in the lady's room, drawn from scratch with numpy and Pillow: the silk of her folding screen, the scroll over the shrine, the book in which she counts everybody, the key tags, three
letters, what is embroidered on the mirror cloth, the blue and white of vase and cups, and what somebody scratched into the wall and the door.

    python paint.py --fonts FONTS       # 40 seconds: sheets/lady_things.png and sheets/places.json

FONTS holds two free fonts (SIL Open Font License, github.com/google/fonts, folder ofl): longcang/LongCang-Regular.ttf, her own neat hand, and zhimangxing/ZhiMangXing-Regular.ttf, the same hand in a hurry. The brush font of scroll and
tags is the courtyard's. The finished sheet is in the repo, so this is needed only to change it.

One sheet of 1024 x 1024. places.json says where each picture lies on it (left, bottom, right, top, from 0 to 1). The alpha channel means two things: for the material `lady_marks` (scratches, embroidery, "cut" in
live/materials.json) it says where there is something, everywhere else it would be gold leaf and stays 0. The second sheet, lady_mirror.png, is made by reflection.py.

What is written comes from docs/manor-horror/antigravity-family-house-finds.md, in columns from right to left and without punctuation."""
import argparse, json, math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__)); BRUSH = os.path.join(HERE, "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf")
N = 1024; K = 3                                                     # size of the sheet; everything is drawn three times as large and made smaller at the end
INK, SEAL = (26, 23, 22), (142, 34, 22)
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
smooth = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
blur = lambda a, r: np.asarray(Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255

def noise(h, w, size, r):
    """Soft noise between 0 and 1 whose spots are about `size` pixels wide."""
    q = r.random((max(2, int(h / size) + 2), max(2, int(w / size) + 2))).astype(np.float32); return np.asarray(Image.fromarray((q * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255

def small(a):
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); return im.resize((im.width // K, im.height // K), Image.LANCZOS)

def ground(w, h, colour, r, dirt=0.30, fibre=0.10, edge=0.30, rim=10):
    """Old paper or silk: cloudy, stained, darker where hands and air got at it."""
    W, H = w * K, h * K; n = 0.6 * noise(H, W, 46 * K / 3, r) + 0.4 * noise(H, W, 13, r); f = noise(H, W, 2.5, r); y, x = np.mgrid[:H, :W].astype(np.float32); d = np.minimum(np.minimum(x, W - 1 - x), np.minimum(y, H - 1 - y)) / K; e = np.exp(-d / rim * (0.7 + 0.8 * noise(H, W, 30, r)))
    return rgb(colour) * ((1 - dirt / 2 + dirt * n) * (1 - fibre / 2 + fibre * f) * (1 - edge * e))[..., None]

def laid(p, mask, colour, r, strength=0.92, soak=1.0, dry=0.45):
    """Ink on paper: soaked in a little at its edge, thinner where the brush ran dry."""
    H, W = p.shape[:2]; m = blur(np.asarray(mask, np.float32) / 255, soak); g = 0.5 * noise(H, W, 3, r) + 0.5 * noise(H, W, 14, r); m = smooth(m, dry * g * 0.8, dry * g * 0.8 + 0.42) * strength * (0.86 + 0.22 * g); m = np.clip(m, 0, 1)[..., None]; return p * (1 - m) + np.array(colour, np.float32) * m

class Hand:
    """A layer to write and draw on, in pixels of the sheet, y down."""
    def __init__(s, w, h, seed): s.w, s.h, s.r = w, h, np.random.default_rng(seed); s.im = Image.new("L", (w * K, h * K), 0); s.d = ImageDraw.Draw(s.im)
    def column(s, font, size, x, y, text, step=1.0, wob=0.4, fat=0):
        """One column from (x, y) downwards; x is its middle, y the top of the first sign. Returns where it ends."""
        f = ImageFont.truetype(font, int(size * K))
        for ch in text:
            q = Image.new("L", (int(size * K * 1.8),) * 2, 0); ImageDraw.Draw(q).text((q.width / 2,) * 2, ch, 255, f, anchor="mm", stroke_width=fat); q = q.rotate(s.r.normal(0, 3.0 * wob), Image.BICUBIC); k = 1 + 0.07 * wob * s.r.normal(); q = q.resize((int(q.width * k),) * 2, Image.BICUBIC); s.im.paste(255, (int(x * K - q.width / 2 + s.r.normal(0, 0.04 * wob) * size * K), int((y + size / 2) * K - q.height / 2)), q); y += size * step
        return y
    def stroke(s, pts, w, value=255, taper=(0.35, 0.15)):
        """A brush stroke: w is its width in the middle, taper what is left of it at both ends."""
        from scipy.interpolate import CubicSpline
        p = np.array(pts, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; n = max(6, int(t[-1] * K / 1.6)); u = np.linspace(0, t[-1], n); q = CubicSpline(t, p)(u) if len(p) > 2 else np.stack([np.interp(u, t, p[:, i]) for i in (0, 1)], 1); k = np.linspace(0, 1, n); a = w * np.interp(k, [0, 0.18, 0.6, 1], [taper[0], 1, 0.9, taper[1]]) * (1 + 0.10 * np.sin(k * 9 + s.r.uniform(0, 6)))
        for (x, y), c in zip(q * K, a * K / 2): s.d.ellipse([x - c, y - c, x + c, y + c], fill=value)
    def ring(s, x, y, r, w, turn=1.05, squash=0.92):
        a = np.linspace(0.3, 0.3 + 2 * math.pi * turn, 13) + s.r.uniform(-0.6, 0.6); q = r * (1 + s.r.normal(0, 0.035, 13)); s.stroke(np.stack([x + q * np.cos(a), y + q * squash * np.sin(a)], 1), w, taper=(1.0, 0.35))
    def blob(s, x, y, a, b=None, value=255): b = b or a; s.d.ellipse([(x - a) * K, (y - b) * K, (x + a) * K, (y + b) * K], fill=value)


# ------------------------------------------------------------------ the folding screen: an old plum tree by moonlight, and magpies
def tree(w, h, r):
    """Trunk and twigs of an old plum tree: lists of (points, width). It comes up at the left, leans over all three panels and sends straight young twigs upwards."""
    big, twigs, tips = [], [], []; P = lambda *q: [(x * w, y * h) for x, y in q]
    trunk = P((-0.02, 0.985), (0.055, 0.86), (0.045, 0.74), (0.125, 0.635), (0.215, 0.60), (0.255, 0.50), (0.345, 0.435), (0.455, 0.455), (0.545, 0.395), (0.655, 0.375), (0.735, 0.43), (0.845, 0.425)); big.append((trunk, 34, 9))
    limbs = [((0.125, 0.635), (0.105, 0.52), (0.145, 0.41), (0.115, 0.30), (0.155, 0.19)), ((0.255, 0.50), (0.245, 0.39), (0.305, 0.29), (0.290, 0.17)), ((0.455, 0.455), (0.510, 0.565), (0.600, 0.625), (0.690, 0.735)), ((0.545, 0.395), (0.575, 0.275), (0.545, 0.175)), ((0.735, 0.43), (0.790, 0.545), (0.880, 0.590), (0.935, 0.690)), ((0.655, 0.375), (0.760, 0.290), (0.870, 0.265), (0.955, 0.185)), ((0.215, 0.60), (0.290, 0.685), (0.365, 0.700))]
    for i, l in enumerate(limbs): big.append((P(*l), (14, 13, 10, 9, 9, 10, 8)[i], 3))
    from scipy.interpolate import CubicSpline
    for pts, a, b in big[1:] + [(trunk[5:], 12, 8)]:
        p = np.array(pts, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; c = CubicSpline(t, p); n = int(t[-1] / 21)
        for i in range(n):
            u = t[-1] * (i + r.uniform(0.2, 0.9)) / n; o = c(u); d = c(u, 1); d = d / np.linalg.norm(d); s = 1 if (i + (a > 10)) % 2 else -1; up = -math.pi / 2 + s * r.uniform(0.10, 0.62) + 0.25 * math.atan2(d[0], 1) * 0.4; L = r.uniform(26, 78) * (0.65 if u > 0.8 * t[-1] else 1); q = [tuple(o), tuple(o + L * 0.5 * np.array([math.cos(up), math.sin(up)]) + r.normal(0, 1.5, 2)), tuple(o + L * np.array([math.cos(up + 0.12 * s), math.sin(up + 0.12 * s)]))]; twigs.append((q, r.uniform(2.0, 3.4))); tips.append((q, L))
        tips.append(([tuple(c(t[-1] * k)) for k in (0.86, 0.94, 1.0)], 30))
    return big, twigs, tips

def magpie(d, dark, x, y, s, flip=1, down=0.0):
    """喜鹊, two of which mean joy: black, a white breast, a long tail. One stroke of the brush for each part."""
    c, z = math.cos(down), math.sin(down); P = lambda *q: [(x + flip * s * (a * c + b * z), y + s * (b * c - a * z)) for a, b in q]; from scipy.interpolate import CubicSpline
    def shape(layer, pts): p = np.array(P(*pts)); p = np.vstack([p, p[:1]]); t = np.linspace(0, 1, len(p)); q = CubicSpline(t, p, bc_type="periodic")(np.linspace(0, 1, 40)); layer.d.polygon([tuple(v) for v in q * K], fill=255)
    shape(dark, ((-6, -11), (4, -13), (11, -9), (10, 0), (2, 8), (-9, 8), (-15, 1), (-12, -7))); shape(dark, ((5, -10), (8, -19), (14, -22), (20, -18), (19, -11), (12, -6)))                      # body and head
    dark.stroke(P((-12, 3), (-26, 15), (-42, 25)), 5.4 * s, taper=(0.9, 0.35)); dark.stroke(P((-10, 5), (-24, 18), (-37, 28)), 3.4 * s, taper=(0.9, 0.3)); dark.stroke(P((19, -17), (24, -16), (27, -14.5)), 2.4 * s, taper=(1, 0.2)); [dark.stroke(P((a, 7), (a + 1.5, 14)), 1.1 * s) for a in (-1, 3)]
    shape(d, ((9, -5), (10, 0), (3, 7), (-5, 7.4), (0, 1), (5, -4))); d.stroke(P((-10, -4), (-3, -1), (0, 3)), 3.0 * s, taper=(0.3, 0.3)); d.blob(*P((15.3, -17.6))[0], 1.0 * s)

def screen(w, h):
    """The silk of three panels in one picture. Seven birds: three pairs, and one that sits alone at the edge and looks the other way."""
    r = np.random.default_rng(12); W, H = w * K, h * K; p = ground(w, h, "#a3916b", r, 0.34, 0.08, 0.0); big, twigs, tips = tree(w, h, r); y, x = np.mgrid[:H, :W].astype(np.float32) / K
    mx, my, mr = 0.505 * w, 0.215 * h, 0.098 * w; d = np.hypot(x - mx, y - my); halo = np.exp(-np.clip(d - mr, 0, None) / 62) * (d > mr - 1.2); cloud = noise(H, W, 170, r) * 0.6 + noise(H, W, 60, r) * 0.4; p *= (1 - 0.40 * halo * (0.45 + 0.8 * cloud))[..., None]; p = np.where((d < mr)[..., None], p * 1.09, p)                 # the moon is bare silk, the night round it a grey wash
    p *= (1 - 0.30 * smooth(y / h, 0.70, 1.0) * noise(H, W, 90, r))[..., None]
    wash = Hand(w, h, 1); line = Hand(w, h, 2); [(wash.stroke(q, a * 1.10, taper=(1.0, b / a)), line.stroke([(u + a * 0.20, v + a * 0.22) for u, v in q], a * 0.52, taper=(1.0, b / a * 0.7))) for q, a, b in big]; [line.stroke(q, a, taper=(1.0, 0.45)) for q, a in twigs]
    streak = noise(H, W, 5, r) * 0.55 + noise(H, W, 22, r) * 0.45; m = blur(np.asarray(wash.im, np.float32) / 255, 1.5) * (0.36 + 0.62 * smooth(streak, 0.38, 0.62)); p = p * (1 - 0.80 * m[..., None]) + np.array(INK, np.float32) * 0.80 * m[..., None]; p = laid(p, line.im, INK, r, 0.88, 1.0, 0.70)
    moss = Hand(w, h, 3)
    for q, a, b in big:
        q = np.array(q); [moss.blob(*(q[j] + (q[j + 1] - q[j]) * u + r.normal(0, a * 0.55, 2)), r.uniform(1.2, 2.8), r.uniform(1.0, 2.0)) for j in range(len(q) - 1) for u in r.uniform(0, 1, 3)]
    p = laid(p, moss.im, INK, r, 0.85, 0.9)
    petals, rims, dots, calyx = Hand(w, h, 4), Hand(w, h, 5), Hand(w, h, 6), Hand(w, h, 7)
    def flower(x, y, s):
        a0 = r.uniform(0, 6.28); k = r.uniform(0.62, 1.0); t = r.uniform(0, 3.14)
        put = lambda a, q: (x + q * s * (math.cos(a) * math.cos(t) - k * math.sin(a) * math.sin(t)), y + q * s * (math.cos(a) * math.sin(t) + k * math.sin(a) * math.cos(t)))
        for i in range(5): a = a0 + i * 1.2566; petals.blob(*put(a, 0.56), s * 0.45); rims.ring(*put(a, 0.56), s * 0.45, 0.65, 1.0, 1.0)
        petals.blob(x, y, s * 0.4); [(dots.stroke([(x, y), put(a, 0.62)], 0.5), dots.blob(*put(a, 0.66), 0.75)) for a in a0 + 0.6 + np.arange(7) * 0.9]
    for q, L in tips:
        q = np.array(q, float); n = int(r.integers(2, 6))
        for u in np.sort(r.uniform(0.25, 1.0, n)):
            c = np.array([np.interp(u * 2, [0, 1, 2], q[:, i]) for i in (0, 1)]) + r.normal(0, 2.0, 2)
            if u > 0.72 or r.random() < 0.40: petals.blob(*c, *(r.uniform(2.0, 3.6, 2))); calyx.blob(c[0], c[1] + 2.0, 1.6, 1.3)
            else: flower(*c, r.uniform(5.8, 8.8))
    p = laid(p, petals.im, (152, 74, 60), r, 0.72, 1.2, 0.35); p = laid(p, rims.im, (104, 34, 28), r, 0.70, 0.7, 0.4); p = laid(p, dots.im, (186, 150, 86), r, 0.8, 0.6, 0.2); p = laid(p, calyx.im, (70, 28, 24), r, 0.85, 0.7)
    dark, pale = Hand(w, h, 8), Hand(w, h, 9)
    for q in ((0.150, 0.150, 0.90, 1), (0.232, 0.163, 0.86, -1), (0.395, 0.408, 0.98, 1), (0.487, 0.418, 0.92, -1), (0.640, 0.697, 0.90, -1), (0.560, 0.585, 0.88, 1), (0.921, 0.560, 1.02, 1)): magpie(pale, dark, q[0] * w, q[1] * h, q[2], q[3])
    p = laid(p, dark.im, (22, 21, 24), r, 0.95, 0.8, 0.25); p = laid(p, pale.im, (164, 150, 118), r, 0.92, 0.8, 0.2)
    s = Hand(w, h, 10); s.column(BRUSH, 15, w * 0.965, h * 0.055, "岁寒", 1.05, 0.5); p = laid(p, s.im, INK, r, 0.85, 0.8); a = [(w * 0.965 - 8) * K, h * 0.128 * K, (w * 0.965 + 8) * K, h * 0.128 * K + 16 * K]; q = Image.new("L", (W, H), 0); g = ImageDraw.Draw(q); g.rounded_rectangle(a, 5, fill=255); g.text(((a[0] + a[2]) / 2, (a[1] + a[3]) / 2), "静", 0, ImageFont.truetype(BRUSH, 13 * K), anchor="mm"); p = laid(p, q, SEAL, r, 0.85, 0.8)
    stain = Hand(w, h, 11); [stain.ring(x * w, y * h, q, 2.2, 0.98, 0.8) for x, y, q in ((0.80, 0.90, 34), (0.845, 0.955, 46), (0.12, 0.95, 40))]; p = laid(p, stain.im, (96, 70, 40), r, 0.42, 3.5, 0.6)
    weave = 0.5 + 0.5 * np.sin(x * 2 * math.pi / 1.6) * np.sin(y * 2 * math.pi / 1.6); p *= (0.965 + 0.05 * weave)[..., None]
    for i in range(3): d = np.minimum(np.minimum(np.abs(x - w * i / 3), np.abs(x - w * (i + 1) / 3)), np.minimum(y, h - y)); p = np.where(((x >= w * i / 3) & (x < w * (i + 1) / 3))[..., None], p * (1 - 0.34 * np.exp(-d / 8))[..., None], p)      # darker towards the frame of every panel
    return small(p)


# ------------------------------------------------------------------ the shrine
def scroll(w, h):
    """南无观世音菩萨, in gold that has dulled, on a cinnabar ground that has gone brown."""
    r = np.random.default_rng(31); p = ground(w, h, "#6b2417", r, 0.42, 0.10, 0.35, 12); W, H = w * K, h * K; f = Hand(w, h, 32); f.column(BRUSH, w * 0.44, w * 0.5, h * 0.052, "南无观世音菩萨", 0.985 * (h * 0.90) / 7 / (w * 0.44), 0.15, 2)
    fleck = noise(H, W, 4, r); g = Image.fromarray(((fleck > 0.86) * 255).astype(np.uint8)); p = laid(p, g, (142, 104, 46), r, 0.6, 1.2, 0.2); p = laid(p, f.im, (178, 134, 62), r, 0.95, 1.0, 0.62); y, x = np.mgrid[:H, :W].astype(np.float32) / K; e = np.minimum(np.minimum(x, w - x), np.minimum(y, h - y)); p = np.where(((e > 5) & (e < 6.2))[..., None], p * 0.4 + np.array([150, 110, 50], np.float32) * 0.6, p); run = np.exp(-((x - w * 0.76 - 3 * np.sin(y / 40)) / 5) ** 2) * smooth(y / h, 0.42, 0.55) * (1 - smooth(y / h, 0.80, 0.97)); return small(p * (1 - 0.35 * run)[..., None])

def shrine_slip(w, h):
    """She writes while she listens. The last stroke of the last sign runs on, because somebody was at the window."""
    r = np.random.default_rng(41); p = ground(w, h, "#a8925f", r, 0.30, 0.10, 0.45, 12); f = Hand(w, h, 42); [f.column(FONTS["neat"], h * 0.158, w * (0.70 - 0.32 * i), h * (0.10 + 0.03 * i), t, 1.02, 0.25, 1) for i, t in enumerate(("窗外一声咳", "台前又一声"))]; f.stroke([(w * 0.33, h * 0.895), (w * 0.27, h * 0.945), (w * 0.17, h * 0.935), (w * 0.085, h * 0.965)], 1.7, taper=(1, 0.15)); p = laid(p, f.im, INK, r, 0.92, 0.9, 0.5)
    y, x = np.mgrid[:h * K, :w * K].astype(np.float32) / K; crease = np.exp(-((x - w * 0.52) / 0.9) ** 2); d = np.hypot(x - w * 0.52, y - h * 0.46); ring = np.exp(-((d - 31 - 1.0 * np.sin(np.arctan2(y - h * .46, x - w * .52) * 5)) / 1.5) ** 2); return small(p * (1 - 0.28 * crease - 0.32 * ring)[..., None])      # the foot of the candlestick stood on it

def camphor_list(w, h):
    r = np.random.default_rng(51); p = ground(w, h, "#8d9da3", r, 0.14, 0.08, 0.18, 8); f = Hand(w, h, 52); [f.stroke([(w * x, h * 0.05), (w * x, h * 0.95)], 0.6, 110, (1, 1)) for x in np.linspace(0.08, 0.92, 9)]; p = laid(p, f.im, (96, 52, 48), r, 0.55, 0.6, 0.2); f = Hand(w, h, 53); [f.column(FONTS["neat"], h * 0.138, w * (0.74 - 0.21 * i), h * 0.085, t, 1.03, 0.18, 1) for i, t in enumerate(("小姐绿袄加棉", "小少爷袖短"))]
    p = laid(p, f.im, INK, r, 0.94, 0.8, 0.35); y, x = np.mgrid[:h * K, :w * K].astype(np.float32) / K; return small(p * (1 - 0.20 * np.exp(-((y - h * 0.5) / 0.9) ** 2))[..., None])

def leave_slip(w, h):
    """Torn off, written fast with a brush that was almost dry."""
    r = np.random.default_rng(61); p = ground(w, h, "#a39877", r, 0.26, 0.12, 0.30, 9); f = Hand(w, h, 62); [f.column(FONTS["fast"], h * (0.205 if i else 0.185), w * (0.72 - 0.36 * i), h * (0.055 + 0.10 * i), t, 0.94 if i else 0.96, 1.0, 3) for i, t in enumerate(("箱笼都别带", "趁早走"))]; p = laid(p, f.im, INK, r, 0.93, 0.8, 0.95); s = Hand(w, h, 63); [s.blob(x * w, y * h, q) for x, y, q in ((0.16, 0.30, 2.2), (0.20, 0.36, 1.1), (0.88, 0.90, 1.5), (0.11, 0.24, 0.9))]; return small(laid(p, s.im, INK, r, 0.9, 0.8))


# ------------------------------------------------------------------ keys and the book
KEYS = [("living", "大堂"), ("master", "老爷房"), ("child", "小少爷房"), ("servants", "下房"), ("daughter", "小姐房"), ("son", "大少爷房"), ("hall", "祠堂"), ("counting_house", "账房"), ("apothecary", "药房"), ("sutra_pavilion", "藏经阁"), ("tea_room", "茶室")]
def tag(w, h, text, k):
    """A slip of boxwood, darker where fingers held it."""
    r = np.random.default_rng(70 + k); W, H = w * K, h * K; y, x = np.mgrid[:H, :W].astype(np.float32); g = noise(H, W, 60, r); grain = 0.5 + 0.5 * np.sin((x / K * 0.9 + 5 * g + y / K * 0.02) * 1.7 + r.uniform(0, 6)); p = rgb("#a57f4c") * (0.78 + 0.13 * grain + 0.22 * noise(H, W, 26, r))[..., None]; p *= (1 - 0.40 * np.exp(-(np.minimum(np.minimum(x, W - x), np.minimum(y, H - y)) / K) / 4))[..., None]; p *= (1 - 0.35 * smooth(y / H, 0.62, 1.0) * noise(H, W, 40, r))[..., None]
    n = len(text); size = min(w * 0.56, h * 0.76 / n); f = Hand(w, h, 90 + k); f.column(BRUSH, size, w * 0.5, h * 0.20 + (h * 0.74 - n * size * 1.02) / 2, text, 1.02, 0.35); return small(laid(p, f.im, INK, r, 0.92, 0.7, 0.45))

NAMES = ["老爷", "大少爷", "小姐", "小少爷", "奶娘", "我"]
DAYS = ["初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七"], ["十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五"]
def book(w, h):
    """每晚点人. Every evening a row, everybody a column, and a red ring for each one who is there. On the last evening there is one ring more, in the column that has no name."""
    r = np.random.default_rng(81); p = ground(w, h, "#a89a78", r, 0.22, 0.10, 0.34, 12); W, H = w * K, h * K; y, x = np.mgrid[:H, :W].astype(np.float32) / K; rule, ink, red, last = (Hand(w, h, 82 + i) for i in range(4)); half = w / 2; top, head, row = h * 0.055, h * 0.215, h * 0.0855; col = half * 0.845 / 8
    for side in (1, 0):
        right = half * side + half * (0.925 if side else 0.945); left = right - 8 * col; ys = [top, top + head, *[top + head + row * (i + 1) for i in range(8)]]; [rule.stroke([(left, q), (right, q)], 0.75, 170, (1, 1)) for q in (ys[0], ys[1], ys[-1])]; [rule.stroke([(right - col * i, ys[0]), (right - col * i, ys[-1])], 0.55, 130, (1, 1)) for i in range(9)]
        for i, n in enumerate(NAMES): s = min(col * 0.74, head * 0.88 / len(n)); ink.column(FONTS["neat"], s, right - col * (i + 1.5), top + (head - s * len(n) * 1.02) / 2, n, 1.02, 0.2, 1)
        for i, d in enumerate(DAYS[1 - side]):
            yy = top + head + row * (i + .5); s = min(col * 0.58, row * 0.385); ink.column(FONTS["neat"], s, right - col * 0.5, yy - s * 0.96, d, 0.94, 0.2, 1); tonight = side == 0 and i == 7
            for j in range(6): (last if tonight else red).ring(right - col * (j + 1.5) + r.normal(0, 0.8), yy + r.normal(0, 0.8), col * 0.265, 1.55)
            if tonight: last.ring(right - col * 7.5, yy + 0.6, col * 0.36, 2.3, 1.25); last.stroke([(right - col * 7.5 + 2, yy + col * 0.33), (right - col * 7.5 + 2.6, yy + col * 0.62), (right - col * 7.5 + 2.2, yy + col * 1.05)], 1.5, taper=(1, 0.8))
    p = laid(p, rule.im, (110, 50, 40), r, 0.60, 0.6, 0.2); p = laid(p, ink.im, INK, r, 0.94, 0.7, 0.35); p = laid(p, red.im, (138, 40, 28), r, 0.86, 0.7, 0.45); p = laid(p, last.im, (150, 24, 16), r, 0.95, 0.8, 0.2); fold = np.exp(-np.abs(x - half) / 5.5); return small(p * (1 - 0.50 * fold)[..., None])


# ------------------------------------------------------------------ china, embroidery
def lotus_band(w, h):
    """Blue and white for the vase: a lotus scroll between two borders. It closes on itself from left to right."""
    r = np.random.default_rng(101); W, H = w * K, h * K; glaze = rgb("#b3b7ad") * (0.94 + 0.10 * noise(H, W, 120, r))[..., None]; a, b = Hand(w, h, 102), Hand(w, h, 103); t = np.linspace(0, 2 * math.pi, 90); mid = h * 0.52; amp = h * 0.15; n = 3
    for o in (-w, 0, w):
        for i in range(n * 2):
            u = np.linspace(i, i + 1, 9) / (2 * n); a.stroke(np.stack([o + u * w, mid + amp * np.sin(u * n * 2 * math.pi)], 1), 2.4, taper=(1, 1)); x = o + (i + 0.5) / (2 * n) * w; s = 1 if i % 2 == 0 else -1; y = mid + s * amp * 0.05
            for q in range(9): g = q / 9 * 6.283; b.blob(x + 11 * math.cos(g), y - s * 4 + 9 * math.sin(g), 5.2, 4.2); a.ring(x + 11 * math.cos(g), y - s * 4 + 9 * math.sin(g), 5.0, 0.9, 1.0)
            a.blob(x, y - s * 4, 5); [a.stroke([(x + k * 24, y + s * 16), (x + k * 30, y + s * 26), (x + k * 21, y + s * 34), (x + k * 14, y + s * 27)], 3.6) for k in (-1, 1)]; [b.stroke([(x + k * 30, y - s * 22), (x + k * 38, y - s * 30), (x + k * 33, y - s * 38)], 5.2) for k in (-1, 1)]
    for y0, k in ((0.045, 1), (0.955, -1)):
        a.stroke([(-5, h * y0), (w + 5, h * y0)], 1.8, taper=(1, 1)); a.stroke([(-5, h * (y0 + 0.115 * k)), (w + 5, h * (y0 + 0.115 * k))], 1.4, taper=(1, 1)); m = 18
        for i in range(m): x = (i + .5) / m * w; b.stroke([(x - 5, h * (y0 + 0.015 * k)), (x, h * (y0 + 0.095 * k)), (x + 5, h * (y0 + 0.015 * k))], 2.6, taper=(1, 1)); a.ring(x, h * (y0 + 0.050 * k), 2.4, 1.0)
    p = laid(glaze, b.im, (66, 88, 124), r, 0.72, 2.2, 0.5); p = laid(p, a.im, (30, 44, 86), r, 0.90, 1.6, 0.4); return small(p)

def small_china(w, h):
    """The ring of blue leaves on her tea cups and on the powder box; it closes on itself."""
    r = np.random.default_rng(111); p = rgb("#b9bbb0") * (0.95 + 0.08 * noise(h * K, w * K, 60, r))[..., None]; a = Hand(w, h, 112); [a.stroke([(-4, h * q), (w + 4, h * q)], 1.3, taper=(1, 1)) for q in (0.10, 0.90)]; n = 8
    for i in range(n): x = (i + .5) / n * w; a.stroke([(x - 10, h * 0.68), (x - 2, h * 0.50), (x + 9, h * 0.34)], 1.5); [a.stroke([(x + u, h * v), (x + u + 5 * k, h * (v - 0.10)), (x + u + 9 * k, h * (v - 0.05))], 3.2) for u, v, k in ((-6, 0.62, 1), (-4, 0.52, -1), (1, 0.46, 1), (3, 0.40, -1))]; a.blob(x + 9, h * 0.31, 2.4)
    return small(laid(p, a.im, (32, 48, 92), r, 0.86, 1.2, 0.4))

def roundel(w, h):
    """Lid of the powder box: a peony with a ring round it, rubbed off where the fingers go."""
    r = np.random.default_rng(121); W, H = w * K, h * K; p = rgb("#b9bbb0") * (0.95 + 0.08 * noise(H, W, 60, r))[..., None]; a, b = Hand(w, h, 122), Hand(w, h, 123); c = w / 2; [a.ring(c, c, w * q, 1.5, 1.0, 1.0) for q in (0.46, 0.415)]
    for n, q, s in ((8, 0.235, 0.105), (6, 0.145, 0.095), (4, 0.065, 0.07)): [(b.blob(c + w * q * math.cos(t), c + w * q * math.sin(t), w * s), a.ring(c + w * q * math.cos(t), c + w * q * math.sin(t), w * s, 1.0, 0.9)) for t in np.arange(n) * 6.283 / n + q * 9]
    [a.stroke([(c + w * 0.33 * math.cos(t), c + w * 0.33 * math.sin(t)), (c + w * 0.385 * math.cos(t + 0.16), c + w * 0.385 * math.sin(t + 0.16)), (c + w * 0.34 * math.cos(t + 0.36), c + w * 0.34 * math.sin(t + 0.36))], 3.4) for t in np.arange(8) * 0.785]
    p = laid(p, b.im, (142, 70, 72), r, 0.62, 1.4, 0.4); p = laid(p, a.im, (32, 48, 92), r, 0.86, 0.9, 0.4); y, x = np.mgrid[:H, :W].astype(np.float32) / K; q = (1 - smooth(np.hypot(x - c * 1.12, y - c * 0.9), 8, 26)) * 0.55 * noise(H, W, 8, r); return small(p * (1 - q[..., None]) + rgb("#b9bbb0") * q[..., None])

def embroidery(w, h):
    """A pair of mandarin ducks under a lotus, stitched into a corner of the mirror cloth. Threads run along the shapes, some have come loose. Mask in the alpha channel."""
    r = np.random.default_rng(131); W, H = w * K, h * K; out = np.zeros((H, W, 3), np.float32); al = np.zeros((H, W), np.float32); y, x = np.mgrid[:H, :W].astype(np.float32) / K
    def sew(draw, colour, angle, seed):
        nonlocal out, al
        l = Hand(w, h, seed); draw(l); m = blur(np.asarray(l.im, np.float32) / 255, 0.8); th = 0.5 + 0.5 * np.sin((x * math.cos(angle) + y * math.sin(angle) + 0.8 * noise(H, W, 18, r)) * 2 * math.pi / 1.7); a = smooth(m, 0.35, 0.65) * (0.35 + 0.65 * smooth(th + 0.55 * noise(H, W, 7, r), 0.18, 0.5)); c = rgb(colour) * (0.62 + 0.55 * th)[..., None]; out = out * (1 - a[..., None]) + c * a[..., None]; al = np.maximum(al, a)
    def duck(cx, cy, s, f, cock, seed):
        P = lambda *q: [(cx + f * s * a, cy + s * b) for a, b in q]
        def poly(l, *q): from scipy.interpolate import CubicSpline; p = np.array(P(*q) + P(q[0])); l.d.polygon([tuple(v) for v in CubicSpline(np.linspace(0, 1, len(p)), p, bc_type="periodic")(np.linspace(0, 1, 60)) * K], fill=255)
        sew(lambda l: poly(l, (-30, -4), (-22, 9), (0, 13), (20, 8), (27, -6), (12, -9), (-10, -8)), "#6d3b22" if cock else "#6b5a44", 0.2, seed); sew(lambda l: poly(l, (15, -4), (13, -18), (20, -29), (31, -27), (33, -18), (28, -8)), "#2f5a48" if cock else "#7d6a50", 1.2, seed + 1)
        sew(lambda l: poly(l, (-24, -5), (-17, -21), (-8, -24), (-2, -10), (-10, -2)) if cock else poly(l, (-24, -4), (-14, -12), (2, -10), (-4, 1), (-16, 3)), "#a8621f" if cock else "#54452f", 1.9, seed + 2); sew(lambda l: l.stroke(P((32, -21), (38, -19), (41, -18)), 3.6 * s), "#a3341f", 0, seed + 3); sew(lambda l: (l.blob(*P((26, -22))[0], 1.8 * s), l.stroke(P((14, -15), (20, -20), (26, -25)), 2.4 * s)), "#c9bfa4", 0.6, seed + 4)
    duck(w * 0.255, h * 0.67, w / 184, 1, True, 140); duck(w * 0.765, h * 0.715, w / 200, -1, False, 150)
    sew(lambda l: [l.stroke([(w * u, h * v), (w * (u + 0.10), h * (v - 0.025)), (w * (u + 0.21), h * v)], 1.7) for u, v in ((0.05, 0.83), (0.30, 0.88), (0.56, 0.85), (0.74, 0.90), (0.18, 0.94), (0.46, 0.95))], "#4f7484", 1.57, 160)
    sew(lambda l: (l.stroke([(w * 0.52, h * 0.86), (w * 0.55, h * 0.55), (w * 0.50, h * 0.32)], 2.6), l.stroke([(w * 0.20, h * 0.86), (w * 0.13, h * 0.60), (w * 0.17, h * 0.42)], 2.4)), "#3e5a34", 0, 161); sew(lambda l: [l.blob(w * 0.50 + k * w * 0.075, h * 0.235 + abs(k) * h * 0.030, w * 0.052, h * 0.105) for k in (-2, -1, 0, 1, 2)], "#9c4a4c", 1.57, 162); sew(lambda l: [l.stroke([(w * 0.50, h * 0.33), (w * (0.50 + k * 0.05), h * 0.25), (w * (0.50 + k * 0.085), h * 0.145)], 1.3) for k in (-2, -1, 0, 1, 2)], "#d0a89a", 1.2, 163)
    sew(lambda l: l.d.pieslice([w * 0.02 * K, h * 0.30 * K, w * 0.36 * K, h * 0.52 * K], 150, 390, fill=255), "#47684a", 0.9, 164); base = np.where(al[..., None] > 0.02, out, rgb("#7a6a50")); return small(np.dstack([base, al * 255]))


# ------------------------------------------------------------------ scratched with something sharp
def scratch(m, pts, w, r):
    p = np.array(pts, float); n = max(5, int(np.linalg.norm(p[-1] - p[0]) / 9)); t = np.linspace(0, 1, n); q = np.stack([np.interp(t, np.linspace(0, 1, len(p)), p[:, i]) for i in (0, 1)], 1) + r.normal(0, 0.45, (n, 2)); m.stroke(q, w * r.uniform(0.8, 1.25), taper=(0.55, 0.12))

def tally(w, h):
    """Behind the scroll: a row for every evening, a scratch for everybody. Six, six, six. The lowest row has seven."""
    m = Hand(w, h, 171); r = m.r; rows = 7; gap = h / (rows + 0.35)
    for i in range(rows):
        y = gap * (i + 0.18); x0 = w * 0.07 + r.normal(0, 2)
        for j in range(7 if i == rows - 1 else 6): x = x0 + j * w * 0.138 + r.normal(0, 1.4); hgt = gap * r.uniform(0.62, 0.80); lean = r.normal(0, 2.0); scratch(m, [(x + lean, y), (x - lean * 0.4, y + hgt * (1.08 if (i, j) == (rows - 1, 6) else 1))], 5.0 if (i, j) == (rows - 1, 6) else 3.4, r)
    a = blur(np.asarray(m.im, np.float32) / 255, 1.1); g = noise(h * K, w * K, 4, r); a = smooth(a, 0.42 * g, 0.42 * g + 0.4); c = np.array([34, 27, 20], np.float32) * (0.8 + 0.5 * g)[..., None]; return small(np.dstack([c, a * 255]))

def door_scratches(w, h):
    """On the inside of the front door, at the crack, at the height of the bolt outside: somebody tried to reach it with a pin."""
    m = Hand(w, h, 181); r = m.r
    for i in range(34): y = h * np.clip(r.normal(0.48, 0.17), 0.06, 0.93); L = w * r.uniform(0.25, 0.88) * (1 - 0.6 * abs(y / h - 0.48)); d = r.normal(-3, 7); scratch(m, [(w * 0.985, y), (w * 0.985 - L * 0.5, y + d * 0.4), (w * 0.985 - L, y + d)], r.uniform(0.8, 2.0), r)
    a = blur(np.asarray(m.im, np.float32) / 255, 0.9); g = noise(h * K, w * K, 4, r); a = smooth(a, 0.40 * g, 0.40 * g + 0.4) * 0.92; c = np.array([146, 108, 70], np.float32) * (0.7 + 0.5 * g)[..., None]; return small(np.dstack([c, a * 255]))


# ------------------------------------------------------------------ the sheet
SCREEN = (636, 570)                                                 # three panels of 212 x 570
def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--fonts", required=True); ap.add_argument("only", nargs="*"); o = ap.parse_args(); FONTS.update(neat=os.path.join(o.fonts, "LongCang-Regular.ttf"), fast=os.path.join(o.fonts, "ZhiMangXing-Regular.ttf")); out = os.path.join(HERE, "sheets"); os.makedirs(out, exist_ok=True)
    jobs = dict(screen=(4, 4, *SCREEN, screen), scroll=(648, 4, 156, 520, scroll), lotus=(812, 4, 208, 150, None), book=(4, 582, 470, 330, book), embroidery=(812, 288, 208, 208, embroidery), tally=(480, 660, 250, 190, tally), shrine_slip=(812, 504, 200, 146, shrine_slip), camphor_list=(738, 658, 252, 162, camphor_list), leave_slip=(480, 858, 196, 160, leave_slip), leaves=(812, 162, 208, 60, small_china), roundel=(684, 858, 120, 120, roundel), door=(960, 828, 60, 190, door_scratches))
    path = os.path.join(out, "lady_things.png"); im = Image.open(path).convert("RGBA") if o.only and os.path.exists(path) else Image.new("RGBA", (N, N), (70, 58, 44, 0)); at = {}
    jobs["lotus"] = (*jobs["lotus"][:4], lambda w, h: lotus_band(w * 2, h * 2).resize((w, h), Image.LANCZOS))
    for i, (k, t) in enumerate(KEYS): jobs[f"tag_{k}"] = (4 + 43 * i, 916, 40, 74, lambda w, h, t=t, i=i: tag(w, h, t, i))
    for k, (x, y, w, h, f) in jobs.items():
        for q, (a, b, c, d) in at.items(): assert x >= c or x + w <= a or y >= d or y + h <= b, (k, "lies on", q)
        assert x + w <= N and y + h <= N, k; at[k] = (x, y, x + w, y + h)
        if o.only and not any(k.startswith(q) for q in o.only): continue
        p = f(w, h); assert p.size == (w, h), (k, p.size); im.paste(p if p.mode == "RGBA" else Image.merge("RGBA", (*p.split(), Image.new("L", p.size, 0))), (x, y))
    im.save(path); e = 1.0; old = os.path.join(out, "places.json"); old = json.load(open(old))["places"] if os.path.exists(old) else {}; json.dump(dict(places={k: v for k, v in old.items() if k.startswith("mirror")} | {k: [round((a + e) / N, 5), round(1 - (d - e) / N, 5), round((c - e) / N, 5), round(1 - (b + e) / N, 5)] for k, (a, b, c, d) in at.items()}, pixels={k: [c - a, d - b] for k, (a, b, c, d) in at.items()}), open(os.path.join(out, "places.json"), "w"), separators=(",", ":"))

FONTS = {}
if __name__ == "__main__": main()
