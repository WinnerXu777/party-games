"""Everything painted in the child's room, drawn from scratch with numpy and Pillow: the drawings on the wall, the shadow puppets, the kite, and what is written in chalk and charcoal.

    python paint.py                 # writes sheets/child_wall.png, sheets/child_things.png and sheets/places.json, 20 seconds

Two sheets of 1024 x 1024. places.json says where each picture lies on its sheet (left, bottom, right, top, from 0 to 1) and, for what is cut out of leather or paper, its outline from 0 to 1 within that picture.
The alpha channel means two things: for pictures of the material `child_marks` (charcoal and chalk, "cut" in live/materials.json) it says where there is colour, everywhere else it would be gold leaf and stays 0.
The puppets follow the ones of the opening film (games/toomany/src/puppets.js), so the box really holds that play."""
import json, math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from skimage.measure import approximate_polygon, find_contours
from skimage.morphology import skeletonize

HERE = os.path.dirname(os.path.abspath(__file__)); FONT = os.path.join(HERE, "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf")      # SIL Open Font License
N = 1024; K = 3                                                     # size of a sheet; everything is drawn three times as large and made smaller at the end
CHARCOAL, RED, CHALK = (30, 26, 24), (134, 38, 24), (205, 200, 188)
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
smooth = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
blur = lambda a, r: np.asarray(Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255

def noise(h, w, size, r):
    """Soft noise between 0 and 1 whose spots are about `size` pixels wide."""
    q = r.random((max(2, int(h / size) + 2), max(2, int(w / size) + 2))).astype(np.float32); return np.asarray(Image.fromarray((q * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255


# ------------------------------------------------------------------ charcoal and chalk
class Marks:
    """What a stick of charcoal or chalk leaves on rough plaster: lines that wobble, press harder and lighter, and skip over the hollows. Positions in pixels of the sheet, y down."""
    def __init__(s, w, h, seed, shake=1.0, fat=1.0): s.w, s.h, s.r, s.shake, s.fat, s.layers = w, h, np.random.default_rng(seed), shake, fat, {}      # fat: how blunt the stick is
    def on(s, colour): return s.layers.setdefault(colour, Image.new("L", (s.w * K, s.h * K), 0))
    def line(s, pts, w=3.2, colour=CHARCOAL, press=1.0, close=False, curve=True):
        p = np.array(pts, float); p = np.vstack([p, p[:1]]) if close else p; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; n = max(4, int(d[-1] / 2.2)); t = np.linspace(0, d[-1], n)
        if curve and len(p) > 2: from scipy.interpolate import CubicSpline; keep = np.r_[True, np.diff(d) > 1e-6]; q = CubicSpline(d[keep], p[keep])(t)
        else: q = np.stack([np.interp(t, d, p[:, i]) for i in (0, 1)], 1)
        f = s.r.uniform(0, 6.28, 6); a = s.shake * min(1.6, 0.25 + d[-1] / 90); q[:, 0] += a * (np.sin(t / 13 + f[0]) + 0.5 * np.sin(t / 5.1 + f[1])); q[:, 1] += a * (np.sin(t / 11 + f[2]) + 0.5 * np.sin(t / 4.3 + f[3])); wide = w * s.fat * (0.82 + 0.22 * np.sin(t / 17 + f[4]) + 0.12 * np.sin(t / 6 + f[5])); hard = press * (0.86 + 0.14 * np.sin(t / 23 + f[1])); im = Image.new("L", (s.w * K, s.h * K), 0) if press < 0.95 else s.on(colour); g = ImageDraw.Draw(im)
        for i in range(n - 1): v = int(255 * min(1, hard[i])); x0, y0, x1, y1 = *(q[i] * K), *(q[i + 1] * K); g.line([x0, y0, x1, y1], fill=v, width=max(1, int(wide[i] * K))); k = wide[i] * K / 2; g.ellipse([x1 - k, y1 - k, x1 + k, y1 + k], fill=v)
        if press < 0.95: s.layers[colour] = Image.fromarray(np.maximum(np.asarray(s.on(colour)), np.asarray(im)))
    def ring(s, x, y, rx, ry=None, **k): a = np.linspace(0, 2 * math.pi * 1.04, 15) + s.r.uniform(0, 6); ry = ry or rx; s.line(np.stack([x + rx * np.cos(a) * (1 + s.r.normal(0, 0.03, 15)), y + ry * np.sin(a) * (1 + s.r.normal(0, 0.03, 15))], 1), **k)
    def dot(s, x, y, r, colour=CHARCOAL): ImageDraw.Draw(s.on(colour)).ellipse([(x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K], fill=255)
    def scribble(s, poly, step=5.0, angle=0.5, w=3.0, colour=CHARCOAL, press=0.9, over=2.0):
        """Fills a shape the way a child does: to and fro without lifting the hand, a little over the edge."""
        p = np.array(poly, float); c, z = math.cos(angle), math.sin(angle); q = p @ np.array([[c, -z], [z, c]]); out = []; side = 1
        for y in np.arange(q[:, 1].min() + step / 2, q[:, 1].max(), step):
            a, b = q, np.roll(q, -1, 0); hit = (a[:, 1] > y) != (b[:, 1] > y); xs = np.sort(a[hit, 0] + (y - a[hit, 1]) / (b[hit, 1] - a[hit, 1]) * (b[hit, 0] - a[hit, 0]))
            if len(xs) < 2: continue
            e = [(xs[0] - s.r.uniform(-1, over), y + s.r.normal(0, step * 0.2)), (xs[-1] + s.r.uniform(-1, over), y + s.r.normal(0, step * 0.2))]; out += e[::side]; side = -side
        if len(out) > 2: s.line(np.array(out) @ np.array([[c, z], [-z, c]]), w, colour, press, curve=False)
    def smear(s, pts, w, colour=CHARCOAL, press=0.3): s.line(pts, w, colour, press)
    def done(s, dust=0.16, bite=0.42):
        """Colours and mask. bite: how much the hollows of the plaster stay free. dust: what has come off and been wiped about."""
        H, W = s.h * K, s.w * K; g = 0.55 * noise(H, W, 2.6, s.r) + 0.45 * noise(H, W, 8, s.r); total = np.zeros((H, W), np.float32); mix = np.zeros((H, W, 3), np.float32); wsum = np.full((H, W), 1e-4, np.float32)
        for c, im in s.layers.items(): m = blur(np.asarray(im, np.float32) / 255, 1.6); a = smooth(m, bite * g, bite * g + 0.42); a = np.maximum(a, dust * blur(m, 14) * (0.4 + 0.9 * g)); near = blur(m, 9) + m * 3 + 1e-4; total = np.maximum(total, a); mix += near[..., None] * np.array(c, np.float32); wsum += near
        base = np.array(next(iter(s.layers)), np.float32); col = np.where(wsum[..., None] > 0.01, mix / wsum[..., None], base) * (0.90 + 0.2 * g)[..., None]; return small(np.dstack([np.clip(col, 0, 255), total * 255]))

def small(a):
    """From the large drawing to the sheet, without dark seams: colour and mask are made smaller by themselves."""
    im = Image.fromarray(a.astype(np.uint8)); return im.resize((im.width // K, im.height // K), Image.LANCZOS)

def write_by_hand(m, text, x, y, size, w, colour, tilt=0.06, uneven=0.10, columns=True, gap=1.04):
    """Characters as single strokes, the middle line of a brush font's: how somebody writes with a stick of chalk. Columns are parted by spaces and run from right to left; x, y: the upper right corner."""
    f = ImageFont.truetype(FONT, 120)
    for c, col in enumerate(text.split(" ")):
        cy = y + m.r.uniform(-0.12, 0.12) * size * (c > 0)
        for ch in col:
            im = Image.new("L", (150, 150), 0); ImageDraw.Draw(im).text((75, 75), ch, font=f, fill=255, anchor="mm"); sk = skeletonize(np.asarray(im) > 110); k = size * (1 + m.r.normal(0, uneven)); a = m.r.normal(0, tilt); cx = x - (c + .5) * size * 1.12 + m.r.normal(0, 0.03) * size; my = cy + k / 2; R = np.array([[math.cos(a), -math.sin(a)], [math.sin(a), math.cos(a)]])
            for s in strokes(sk):
                if len(s) > 4: q = (np.array(s, float)[:, ::-1] - 75) / 118 * k; q = q[np.unique(np.r_[np.arange(0, len(q), 7), len(q) - 1])]; m.line(q @ R.T + [cx, my], w, colour, curve=len(q) > 3)
            cy += k * gap

def strokes(sk):
    """The lines of a skeleton: from every end or crossing to the next."""
    P = {tuple(p) for p in np.argwhere(sk)}; near = lambda p: [q for d in ((0, 1), (1, 0), (0, -1), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)) if (q := (p[0] + d[0], p[1] + d[1])) in P]; out = []; todo = [p for p in P if len(near(p)) == 1] + [p for p in P if len(near(p)) > 2] + list(P); used = set()
    for p in todo:
        for q in near(p):
            if (p, q) in used: continue
            line = [p, q]; used |= {(p, q), (q, p)}
            while True:
                a, b = line[-2], line[-1]; nx = [c for c in near(b) if (b, c) not in used and c != a and c not in line[-4:]]
                if not nx or (len(near(b)) > 2 and len(line) > 3 and not any((c[0] - b[0], c[1] - b[1]) == (b[0] - a[0], b[1] - a[1]) for c in nx)): break
                c = max(nx, key=lambda c: (c[0] - b[0]) * (b[0] - a[0]) + (c[1] - b[1]) * (b[1] - a[1])); used |= {(b, c), (c, b)}; line.append(c)
                if len(line) > 400: break
            out.append(line)
    return out


# ------------------------------------------------------------------ the drawings on the wall
def person(m, x, base, h, kind):
    """One of the family, as a six-year-old draws people: a large head, a robe like a bell, arms like sticks."""
    r = m.r; hd = h * (0.155 if kind != "child" else 0.20); top = base - h; hy = top + hd * 1.25; hx = x + r.normal(0, 1); neck = hy + hd; foot = base - h * 0.10; w0, w1 = h * 0.10, h * (0.23 if kind in ("mother", "sister") else 0.185); robe = [(x - w0, neck + 3), (x + w0, neck + 2), (x + w1, foot), (x - w1, foot + 2)]
    if kind in ("mother", "sister", "child"): m.scribble([(a, b) for a, b in robe], 6.5 if kind != "child" else 5.5, 0.35 if kind == "mother" else -0.4, 3.4, RED, 0.92)
    elif kind == "father": m.scribble(robe, 7.5, 0.7, 3.0, CHARCOAL, 0.62)
    m.line([robe[0], robe[3], robe[2], robe[1], robe[0]], 3.4, curve=False)
    for s in (-1, 1): m.line([(x + s * w1 * 0.45, foot), (x + s * w1 * 0.50, base - 2), (x + s * w1 * 0.50 + 9, base - 1)], 3.4)
    m.ring(hx, hy, hd, w=3.4); e = hd * 0.36
    for s in (-1, 1): m.dot(hx + s * e, hy - hd * 0.12, 2.6)
    m.line([(hx - hd * 0.42, hy + hd * 0.34), (hx, hy + hd * 0.58), (hx + hd * 0.42, hy + hd * 0.32)], 2.6, RED if kind in ("mother", "sister") else CHARCOAL)
    y = neck + h * 0.12; reach = h * 0.24
    for s in (-1, 1):
        hand = (x + s * (w0 + reach), y + h * r.uniform(0.02, 0.09)); m.line([(x + s * w0 * 1.1, y), hand], 3.2)
        for a in (-0.7, 0, 0.7): m.line([hand, (hand[0] + s * 8 * math.cos(a), hand[1] + 8 * math.sin(a))], 2.4, curve=False)
    if kind == "father": m.line([(hx - hd * 0.95, hy - hd * 0.45), (hx - hd * 0.75, hy - hd * 1.10), (hx, hy - hd * 1.38), (hx + hd * 0.75, hy - hd * 1.10), (hx + hd * 0.95, hy - hd * 0.45)], 4.5); m.dot(hx, hy - hd * 1.52, 4.2, RED); [m.line([(hx + q, hy + hd * 0.70), (hx + q * 1.3, hy + hd * 1.75)], 2.4) for q in (-7, 0, 7)]
    if kind == "mother": m.ring(hx, hy - hd * 1.25, hd * 0.50, hd * 0.36, w=4.0); m.scribble([(hx - hd * .45, hy - hd * 1.5), (hx + hd * .45, hy - hd * 1.5), (hx + hd * .45, hy - hd), (hx - hd * .45, hy - hd)], 5, 0.2, 3.4); m.line([(hx - hd * 0.9, hy - hd * 1.45), (hx + hd * 0.9, hy - hd * 1.10)], 2.6, RED); m.dot(hx + hd * 0.95, hy - hd * 1.06, 4.5, RED)
    if kind == "brother": m.scribble([(hx - hd * .9, hy - hd * .5), (hx - hd * .5, hy - hd * 1.05), (hx + hd * .5, hy - hd * 1.05), (hx + hd * .9, hy - hd * .5)], 4.5, 0.1, 3.2); m.line([(x + w0 + reach, y + 6), (x + w0 + reach + 3, y - h * 0.36)], 3.0); m.line([(x + w0 + reach + 3, y - h * 0.36), (x + w0 + reach + 21, y - h * 0.30), (x + w0 + reach + 2, y - h * 0.22)], 2.8, RED)      # he carries a flag, as on the stage
    if kind == "sister": [m.line([(hx + s * hd * 0.85, hy - hd * 0.35), (hx + s * hd * 1.35, hy + hd * 0.5), (hx + s * hd * 1.15, hy + hd * 1.5)], 4.4) for s in (-1, 1)]; [m.dot(hx + s * hd * 1.15, hy + hd * 1.6, 4.4, RED) for s in (-1, 1)]; m.line([(hx - hd * .9, hy - hd * .4), (hx, hy - hd * 1.02), (hx + hd * .9, hy - hd * .4)], 4.0)
    if kind == "child": [m.ring(hx + s * hd * 0.72, hy - hd * 0.95, hd * 0.30, w=3.2, colour=RED) for s in (-1, 1)]; m.line([(hx - hd * .9, hy - hd * .45), (hx, hy - hd * .78), (hx + hd * .9, hy - hd * .45)], 3.4, RED); [m.line([(hx + s * hd * 0.3, hy + hd * 0.18), (hx + s * hd * 0.85, hy + hd * (0.10 + 0.14 * i))], 1.8) for s in (-1, 1) for i in (0, 1)]      # his tiger cap

def family(w, h):
    m = Marks(w, h, 11, fat=1.5); base = h - 12
    for x, t, k in ((92, 268, "father"), (236, 246, "mother"), (376, 250, "brother"), (512, 222, "sister"), (622, 150, "child")): person(m, x * w / 720, base, t * h / 330, k)
    return m.done()

def hat_man(w, h, step):
    """The one with the big hat. He has no face, and each time he is drawn with more force."""
    m = Marks(w, h, 30 + step, 1.0 + 0.3 * step, 1.25 - 0.1 * step); r = m.r; x = w * (0.52 if step < 2 else 0.60); base = h - 6; hw = w * (0.36 if step < 2 else 0.33); y = h * 0.17; th = (2.6, 3.4, 4.2)[step]; robe = [(x - hw * 0.40, y + h * 0.10), (x + hw * 0.40, y + h * 0.10), (x + hw * 0.92, base), (x - hw * 0.92, base)]
    for i in range(1 + step): m.scribble([(a + r.normal(0, 2), b) for a, b in robe], (4.0, 5.2, 6.4)[step], (1.35, 0.25, 1.75)[i], th * 1.15, press=(0.95, 0.99, 1.0)[step], over=2 + 3 * step)
    m.line([robe[0], robe[3], robe[2], robe[1]], th, curve=False); m.ring(x, y + h * 0.055, hw * 0.34, h * 0.062, w=th)
    hat = [(x - hw * 1.25, y + h * 0.015), (x, y - h * 0.125), (x + hw * 1.25, y + h * 0.020), (x, y + h * 0.050)]; m.scribble(hat, 3.4 + step, 0.05, th * 1.2, press=1.0); m.scribble(hat, 4 + step, -0.5, th, press=1.0) if step else None; m.line(hat, th * 1.2, close=True, curve=False)
    if step == 0: [m.line([(x + s * hw * 0.4, y + h * 0.2), (x + s * hw * 0.95, y + h * 0.42)], th) for s in (-1, 1)]
    if step == 1:                                                   # one arm is raised, as if he waved
        for end in ((x - hw * 1.28, y + h * 0.16), (x + hw * 0.98, y + h * 0.50)): m.line([(x + (0.42 if end[0] > x else -0.42) * hw, y + h * 0.17), end], th * 1.3); [m.line([end, (end[0] + 13 * math.cos(a), end[1] + 13 * math.sin(a))], th * 0.8, curve=False) for a in ((-2.9, -2.3, -1.7, -1.1) if end[0] < x else (0.3, 0.9, 1.5, 2.1))]
    if step == 2:                                                   # and now he reaches down to somebody who is as small as a child
        for a, b, c in (((x - hw * 0.40, y + h * 0.13), (x - hw * 1.02, y + h * 0.26), (x - hw * 1.42, y + h * 0.545)), ((x + hw * 0.40, y + h * 0.13), (x + hw * 0.90, y + h * 0.33), (x + hw * 0.98, y + h * 0.62))): m.line([a, b, c], th * 1.6); m.line([(a[0] + 3, a[1] + 3), (b[0] + 4, b[1] + 1), (c[0] + 2, c[1])], th); [m.line([c, (c[0] + 17 * math.cos(q), c[1] + 17 * math.sin(q)), (c[0] + 34 * math.cos(q * 0.5 + 0.78), c[1] + 36 * math.sin(q * 0.5 + 0.78))], th * 0.75) for q in (0.35, 0.95, 1.5, 2.05, 2.65)]
    return m.done(dust=0.20, bite=0.36 - 0.05 * step)

def wiped(w, h):
    """Where the family was: rubbed out with a sleeve, not quite. The feet are still there."""
    m = Marks(w, h, 71, fat=1.3); r = m.r; base = h - 8; pale, grey, pink = (112, 101, 85), (84, 75, 64), (128, 88, 70)      # charcoal that has been rubbed into the plaster
    for k, (x, t) in enumerate(((92, 0.86), (236, 0.80), (376, 0.80), (512, 0.72), (622, 0.50))):
        x = x * w / 720; top = base - h * t
        for c, n, q in ((pale, 26, 5.0), (pink if k in (1, 3, 4) else pale, 9, 4.0), (grey, 11, 3.0)):        # to and fro with the sleeve, in arcs
            for y in np.sort(r.uniform(top + 8, base - 26, n)): l = r.uniform(26, 62) * (0.75 if k == 4 else 1); a = np.linspace(-1, 1, 7); m.line(np.stack([x + r.normal(0, 7) + l * a, y + 15 * a * a * r.uniform(0.3, 1.2) - 9 * a * (0.5 + k % 2)], 1), q * r.uniform(0.6, 1.3), c)
        [m.line([(x + s * 14, base - 18 + r.normal(0, 4)), (x + s * 15, base - 2), (x + s * 15 + 8, base - 1)], 3.0) for s in (-1, 1)]
    dark = (52, 45, 40); f = w / 720; m.line([(62 * f, base - h * 0.62), (58 * f, base - h * 0.75), (76 * f, base - h * 0.84), (98 * f, base - h * 0.86)], 2.6, dark); m.line([(262 * f, base - h * 0.70), (276 * f, base - h * 0.62), (270 * f, base - h * 0.55)], 2.4, dark); m.line([(346 * f, base - h * 0.20), (340 * f, base - h * 0.10), (372 * f, base - h * 0.085)], 2.6, dark); m.line([(604 * f, base - h * 0.44), (598 * f, base - h * 0.50), (606 * f, base - h * 0.55)], 2.4, RED); return m.done(dust=0.0, bite=0.62)

def visitor(w, h, k):
    """Tonight's visitors: one figure for each player with a lantern in the hand, and one (k = 4) without."""
    m = Marks(w, h, 90 + k, fat=1.35); x = w * 0.42; base = h - 5; t = h * (0.90 + 0.03 * (k % 3)); hd = t * 0.105; hy = base - t + hd * 1.2; neck = hy + hd; robe = [(x - 9, neck + 2), (x + 9, neck + 2), (x + w * 0.21, base - t * 0.13), (x - w * 0.21, base - t * 0.13)]; m.scribble(robe, 7, (0.4, -0.5, 1.2, 0.1, 0.8)[k], 2.8, press=0.75); m.line([robe[0], robe[3], robe[2], robe[1]], 3.2, curve=False); m.ring(x, hy, hd, w=3.2)
    for s in (-1, 1): m.line([(x + s * 9, base - t * 0.13), (x + s * 10, base - 2), (x + s * 10 + 8, base - 1)], 3.2)
    [m.dot(x + s * hd * 0.38, hy - 1, 2.2) for s in (-1, 1)] if k < 4 else None; y = neck + t * 0.12; m.line([(x - 9, y), (x - w * 0.27, y + t * 0.16)], 3.0)
    if k < 4: hx, hy2 = x + w * 0.33, y + t * 0.03; m.line([(x + 9, y), (hx, hy2)], 3.0); m.line([(hx, hy2), (hx + 1, hy2 + 14)], 2.0); m.ring(hx + 1, hy2 + 28, 11, 14, w=3.0, colour=RED); m.scribble([(hx - 8, hy2 + 18), (hx + 9, hy2 + 18), (hx + 9, hy2 + 38), (hx - 8, hy2 + 38)], 5, 0.3, 2.8, RED); [m.line([(hx + 1 + 17 * math.cos(a), hy2 + 28 + 19 * math.sin(a)), (hx + 1 + 26 * math.cos(a), hy2 + 28 + 28 * math.sin(a))], 2.0, RED, curve=False) for a in (-0.9, -0.2, 0.5, 1.2)]
    else: m.line([(x + 9, y), (x + w * 0.27, y + t * 0.17)], 3.0)
    return m.done()

def sun_and_birds(w, h):
    m = Marks(w, h, 55, fat=1.4); x, y = w * 0.24, h * 0.50; m.ring(x, y, h * 0.24, w=3.4, colour=RED); m.scribble([(x + h * 0.2 * math.cos(a), y + h * 0.2 * math.sin(a)) for a in np.linspace(0, 6.28, 12)], 6, 0.6, 3.2, RED, 0.9); [m.line([(x + h * 0.30 * math.cos(a), y + h * 0.30 * math.sin(a)), (x + h * 0.43 * math.cos(a), y + h * 0.43 * math.sin(a))], 3.0, RED, curve=False) for a in np.linspace(0.2, 6.1, 10)]
    for bx, by, s in ((0.60, 0.34, 1.0), (0.78, 0.52, 0.8), (0.90, 0.28, 0.7)): m.line([(bx * w - 17 * s, by * h - 5 * s), (bx * w - 8 * s, by * h - 12 * s), (bx * w, by * h), (bx * w + 9 * s, by * h - 12 * s), (bx * w + 18 * s, by * h - 4 * s)], 2.8)
    return m.done()

def animal(m, x, base, s, kind):
    """A horse on rockers, or the cat."""
    P = lambda *q: [(x + a * s, base - b * s) for a, b in q]
    if kind == "horse": m.line(P((-44, 34), (-40, 56), (0, 58), (28, 60), (44, 86), (56, 92), (74, 78), (68, 70), (52, 70), (42, 46), (36, 32), (0, 28), (-44, 34)), 3.2); [m.line(P((a, 32), (a + b, 10)), 3.0) for a, b in ((-36, -4), (-24, 4), (22, -4), (34, 5))]; m.line(P((-58, 18), (-36, 6), (0, 2), (36, 6), (62, 20)), 3.8, RED); m.dot(*P((55, 82))[0], 2.4); [m.line(P((28 + 4 * i, 64 + 6 * i), (18 + 4 * i, 58 + 6 * i)), 2.4) for i in range(5)]; m.line(P((-44, 52), (-60, 42), (-58, 24)), 3.4); m.scribble(P((-16, 58), (12, 58), (10, 42), (-14, 42)), 5 * s, 0.2, 2.8, RED)
    else: m.line(P((-40, 6), (-42, 26), (-20, 36), (10, 32), (20, 44), (24, 58), (32, 48), (44, 48), (52, 58), (54, 40), (46, 28), (32, 24), (30, 4)), 3.2); m.line(P((-40, 6), (30, 4)), 3.0); m.line(P((-42, 26), (-62, 36), (-58, 58), (-48, 56)), 3.2); [m.dot(*P((a, 41))[0], 2.2) for a in (31, 43)]; [m.line(P((38, 34), (38 + a, 30 + b)), 1.8) for a in (-20, 20) for b in (0, 6)]; [m.line(P((-30 + 11 * i, 33), (-28 + 11 * i, 18)), 2.6) for i in range(4)]


# ------------------------------------------------------------------ in chalk on dark wood and on the blue wall
def chest_chalk(w, h):
    m = Marks(w, h, 7, 0.8); write_by_hand(m, "他躲在这里 不说话", w * 0.66, h * 0.05, h * 0.182, 3.1, CHALK, 0.10, 0.14); m.ring(w * 0.13, h * 0.66, h * 0.105, w=2.8, colour=CHALK); m.ring(w * 0.13, h * 0.66, h * 0.105, w=2.0, colour=CHALK); m.ring(w * 0.80, h * 0.74, h * 0.085, h * 0.10, w=2.6, colour=CHALK)
    a = np.linspace(0, 1, 7); m.smear(np.stack([w * (0.68 + 0.28 * a), h * (0.25 + 0.05 * np.sin(a * 5))], 1), 22, CHALK, 0.13); m.smear(np.stack([w * (0.05 + 0.2 * a), h * (0.35 + 0.05 * np.sin(a * 6))], 1), 20, CHALK, 0.10); return m.done(dust=0.22, bite=0.5)

def outline_of_hand(m, x, base, s, fingers, w):
    """Somebody has drawn round a hand laid on the wall. fingers: (direction, length, width) in parts of the palm, from the thumb on."""
    pts = [(-0.34, 0.0), (-0.40, 0.45)]
    for a, l, t, px, py in fingers: d = np.array([math.sin(a), math.cos(a)]); n = np.array([d[1], -d[0]]); p = np.array([px, py]); pts += [tuple(p - n * t), tuple(p + d * l * 0.55 - n * t * 0.92), tuple(p + d * l * 0.93 - n * t * 0.72), tuple(p + d * l * 1.02), tuple(p + d * l * 0.93 + n * t * 0.72), tuple(p + d * l * 0.55 + n * t * 0.92), tuple(p + n * t)]
    pts += [(0.42, 0.42), (0.34, 0.0)]; m.line([(x + a * s, base - b * s) for a, b in pts], w, CHALK)

def hands(w, h):
    """The child's own hand, and beside it one that is far too long and has a finger too many."""
    m = Marks(w, h, 23, 0.6, 1.8); f = [(-0.95, 0.52, 0.12, -0.40, 0.52), (-0.24, 0.62, 0.105, -0.27, 0.98), (-0.05, 0.70, 0.105, -0.05, 1.04), (0.12, 0.63, 0.105, 0.16, 1.00), (0.34, 0.48, 0.095, 0.35, 0.88)]; outline_of_hand(m, w * 0.22, h * 0.97, h * 0.255, f, 2.8)
    g = [(-0.98, 0.72, 0.105, -0.40, 0.50), (-0.34, 1.12, 0.085, -0.32, 0.94), (-0.16, 1.28, 0.085, -0.13, 1.03), (0.00, 1.32, 0.085, 0.05, 1.05), (0.16, 1.22, 0.085, 0.22, 1.00), (0.40, 0.95, 0.080, 0.37, 0.86)]; outline_of_hand(m, w * 0.66, h * 0.985, h * 0.395, g, 3.2); return m.done(dust=0.18, bite=0.5)

def charm(w, h):
    """The blank back of a temple charm: folded small, faded, the red print of its front just coming through, and a line written in a hurry with charcoal."""
    r = np.random.default_rng(3); W, H = w * K, h * K; n = 0.5 * noise(H, W, 30, r) + 0.5 * noise(H, W, 5, r); p = np.array(rgb("#a98d47"), np.float32) * (0.80 + 0.34 * n)[..., None]; y, x = np.mgrid[0:H, 0:W]; u, v = x / W, y / H
    for q in (0.255, 0.5, 0.745): d = np.minimum(np.abs(u - q), np.abs(v - q)) * w; p *= (1 - 0.30 * np.exp(-(d / 0.9) ** 2) + 0.10 * np.exp(-((d - 2.2) / 1.2) ** 2))[..., None]
    edge = np.minimum(np.minimum(u, 1 - u), np.minimum(v, 1 - v)) * w; p *= (1 - 0.35 * np.exp(-(edge / 4) ** 2))[..., None]; im = Image.new("L", (W, H), 0); g = ImageDraw.Draw(im); [g.arc([W * a, H * b, W * c, H * d], s, e, fill=255, width=int(3.2 * K)) for a, b, c, d, s, e in ((.3, .08, .7, .34, 150, 390), (.24, .30, .76, .62, 0, 250), (.32, .52, .70, .92, 160, 420), (.40, .16, .60, .84, 80, 280))]; g.line([W * .5, H * .06, W * .5, H * .94], fill=255, width=3 * K); red = blur(np.asarray(im, np.float32) / 255, 5) * (0.20 + 0.16 * n); p = p * (1 - red[..., None]) + np.array(rgb("#9a2f1c"), np.float32) * red[..., None]
    f = ImageFont.truetype(FONT, int(H * 0.158)); im = Image.new("L", (W, H), 0); g = ImageDraw.Draw(im)
    for c, col in enumerate(("门外老爷叫门", "墙后也在喘")):
        yy = H * (0.105 + 0.05 * c)
        for ch in col: q = Image.new("L", (int(H * 0.22),) * 2, 0); ImageDraw.Draw(q).text((q.width / 2,) * 2, ch, font=f, fill=255, anchor="mm"); q = q.rotate(r.normal(0, 4), Image.BICUBIC); im.paste(255, (int(W * (0.69 - 0.36 * c) - q.width / 2 + r.normal(0, W * 0.008)), int(yy + H * 0.0 - q.height * 0.12)), q); yy += H * 0.143
    ink = blur(np.asarray(im, np.float32) / 255, 1.2); g = noise(H, W, 3, r); ink = smooth(ink, 0.45 * g, 0.45 * g + 0.4) * 0.93; p = p * (1 - ink[..., None]) + np.array([28, 24, 22], np.float32) * ink[..., None]; return small(p)

def top_words(w, h):
    """The flat top of the spinning top: a red and a green ring, and what the eldest son cut into it with a knife."""
    r = np.random.default_rng(5); W, H = w * K, h * K; y, x = np.mgrid[0:H, 0:W]; d = np.hypot(x / W - .5, y / H - .5) * 2; g = 0.5 * noise(H, W, 18, r) + 0.5 * noise(H, W, 3, r); wood = np.array(rgb("#8a5d33"), np.float32) * (0.78 + 0.16 * np.sin(d * 46 + 2 * g) + 0.25 * g)[..., None]; p = wood.copy()
    for a, b, c in ((0.93, 1.6, "#6e1f14"), (0.80, 0.93, "#2f4a35")): k = ((d > a) & (d <= b) & (g > 0.30))[..., None]; p = np.where(k, np.array(rgb(c), np.float32) * (0.75 + 0.5 * g)[..., None], p)
    im = Image.new("L", (W, H), 0); q = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 120)
    for c, col in enumerate(("赠小弟", "莫哭")):
        yy = H * (0.29 + 0.09 * c); size = H * 0.21
        for ch in col:
            z = Image.new("L", (150, 150), 0); ImageDraw.Draw(z).text((75, 75), ch, font=f, fill=255, anchor="mm")
            for s in strokes(skeletonize(np.asarray(z) > 110)):
                if len(s) > 5: e = (np.array(s, float)[:, ::-1] - 75) / 118 * size; e = e[np.unique(np.r_[np.arange(0, len(e), 15), len(e) - 1])] + r.normal(0, 0.8, (1, 2)) + [W * (0.635 - 0.27 * c), yy]; q.line([tuple(a) for a in e], fill=255, width=int(2.1 * K))      # a knife cuts in straight pieces
            yy += size * 1.03
    m = blur(np.asarray(im, np.float32) / 255, 1.0); light = np.roll(m, (-3, -3), (0, 1)) * (1 - m); p = p * (1 - 0.86 * m[..., None]) + 40 * light[..., None]; return small(np.clip(p, 0, 255))

def tiger(w, h, seed=2):
    """The face of a cloth tiger, for the cap and the shoes: sewn on, with 王 on the forehead."""
    r = np.random.default_rng(seed); W, H = w * K, h * K; g = 0.5 * noise(H, W, 4, r) + 0.5 * noise(H, W, 24, r); im = Image.new("RGB", (W, H), rgb("#a86a1c")); d = ImageDraw.Draw(im); P = lambda *q: [(a * W, b * H) for a, b in q]; dark = rgb("#17120f"); cream = rgb("#c9bb98"); red = rgb("#7a1a12")
    for s in (-1, 1):
        X = lambda a: 0.5 + s * a; e = [X(0.23) * W, 0.44 * H]; rr = 0.150 * H
        for k, c in ((1.45, cream), (1.12, dark), (0.80, rgb("#b98a2c")), (0.46, dark)): d.ellipse([e[0] - rr * k, e[1] - rr * k, e[0] + rr * k, e[1] + rr * k], fill=c)
        d.ellipse([e[0] - rr * 0.1, e[1] - rr * 0.36, e[0] + rr * 0.16, e[1] - rr * 0.10], fill=cream); d.line(P((X(0.08), 0.24), (X(0.20), 0.17), (X(0.38), 0.24)), fill=dark, width=int(0.045 * H), joint="curve"); [d.line(P((X(0.30), 0.70 + 0.06 * i), (X(0.47), 0.66 + 0.10 * i)), fill=cream, width=int(0.018 * H)) for i in range(3)]; [d.line(P((X(0.40), 0.36 + 0.10 * i), (X(0.50), 0.33 + 0.10 * i)), fill=dark, width=int(0.035 * H)) for i in range(3)]
    d.polygon(P((0.44, 0.60), (0.56, 0.60), (0.50, 0.68)), fill=dark); d.polygon(P((0.32, 0.75), (0.41, 0.71), (0.50, 0.75), (0.59, 0.71), (0.68, 0.75), (0.60, 0.89), (0.40, 0.89)), fill=red); [d.polygon(P((a, 0.735), (a + 0.05, 0.735), (a + 0.025, 0.80)), fill=cream) for a in (0.37, 0.58)]
    [d.line(P(a, b), fill=dark, width=int(0.040 * H)) for a, b in (((0.41, 0.10), (0.59, 0.10)), ((0.425, 0.185), (0.575, 0.185)), ((0.40, 0.275), (0.60, 0.275)), ((0.50, 0.10), (0.50, 0.275)))]; a = np.asarray(im.filter(ImageFilter.GaussianBlur(1.0)), np.float32); y, x = np.mgrid[0:H, 0:W]; thread = 0.90 + 0.10 * np.sin((x + 0.6 * y) * 2 * math.pi / (2.4 * K)); return small(np.clip(a * (0.72 + 0.42 * g)[..., None] * thread[..., None], 0, 255))

def drum_face(w, h):
    """Skin of the rattle drum: a lotus child would be usual, here a red fish, rubbed off where the beads hit."""
    r = np.random.default_rng(12); W, H = w * K, h * K; g = 0.5 * noise(H, W, 20, r) + 0.5 * noise(H, W, 4, r); im = Image.new("RGB", (W, H), rgb("#a78c5c")); d = ImageDraw.Draw(im); P = lambda *q: [(a * W, b * H) for a, b in q]; red = rgb("#8a2114"); green = rgb("#2f5140"); dark = rgb("#241712"); d.ellipse([W * .02, H * .02, W * .98, H * .98], outline=red, width=int(0.055 * W)); d.ellipse([W * .095, H * .095, W * .905, H * .905], outline=green, width=int(0.018 * W))
    a = np.linspace(0, 1, 24); up = [(0.24 + 0.42 * t, 0.53 - 0.155 * math.sin(math.pi * t ** 0.75)) for t in a]; lo = [(0.24 + 0.42 * t, 0.53 + 0.135 * math.sin(math.pi * t ** 0.75)) for t in a[::-1]]; d.polygon(P((0.63, 0.53), (0.82, 0.36), (0.77, 0.53), (0.83, 0.70)), fill=red); d.polygon(P(*up, *lo), fill=red); d.polygon(P((0.40, 0.39), (0.50, 0.27), (0.56, 0.41)), fill=red); d.polygon(P((0.42, 0.65), (0.50, 0.75), (0.52, 0.64)), fill=red); d.ellipse([W * .29, H * .46, W * .34, H * .51], fill=rgb("#c9b88e")); d.ellipse([W * .305, H * .475, W * .33, H * .50], fill=dark)
    for i in range(5):
        for j in range(3): cx, cy = 0.40 + 0.052 * i, 0.455 + 0.065 * j + 0.03 * (i % 2); d.arc([W * (cx - .03), H * (cy - .035), W * (cx + .03), H * (cy + .035)], 90, 270, fill=rgb("#c08d3a"), width=int(0.010 * W))
    y, x = np.mgrid[0:H, 0:W]; hit = np.exp(-((x / W - .5) ** 2 + (y / H - .52) ** 2) / 0.016) * (g > 0.42); q = np.asarray(im, np.float32); q = q * (1 - 0.75 * hit[..., None]) + np.array(rgb("#8f744a"), np.float32) * 0.75 * hit[..., None]; return small(np.clip(q * (0.72 + 0.45 * g)[..., None], 0, 255))

def leaf_of_paper(w, h, k):
    """A sheet of rough yellow paper with a drawing on it."""
    r = np.random.default_rng(60 + k); W, H = w * K, h * K; g = 0.6 * noise(H, W, 40, r) + 0.4 * noise(H, W, 3, r); p = np.array(rgb("#a3946f"), np.float32) * (0.78 + 0.36 * g)[..., None]; y, x = np.mgrid[0:H, 0:W]; e = np.minimum(np.minimum(x, W - x), np.minimum(y, H - y)) / K; p *= (1 - 0.28 * np.exp(-(e / 5) ** 2))[..., None]; stain = np.hypot(x / W - r.uniform(.2, .8), y / H - r.uniform(.2, .8)) + 0.12 * noise(H, W, 60, r); p *= (1 - 0.20 * np.exp(-((stain - 0.33) / 0.015) ** 2) - 0.07 * (stain < 0.33))[..., None]; m = Marks(w, h, 60 + k)
    if k == 0: animal(m, w * 0.47, h * 0.72, w / 170, "horse"); m.line([(8, h * 0.74), (w * 0.4, h * 0.735), (w - 9, h * 0.75)], 2.4)
    if k == 1: animal(m, w * 0.52, h * 0.80, w / 165, "cat"); m.ring(w * 0.24, h * 0.24, 17, 9, w=2.8, colour=RED); m.line([(w * .24 + 16, h * .24), (w * .24 + 29, h * .24 - 9), (w * .24 + 29, h * .24 + 9), (w * .24 + 16, h * .24)], 2.6, RED, curve=False)
    if k == 2:                                                      # the house, with everybody at a window, and the way to it
        m.line([(w * .16, h * .82), (w * .16, h * .42), (w * .84, h * .42), (w * .84, h * .82), (w * .16, h * .82)], 3.0, curve=False); m.line([(w * .06, h * .45), (w * .22, h * .22), (w * .78, h * .22), (w * .94, h * .45), (w * .06, h * .45)], 3.2, curve=False); m.line([(w * .43, h * .82), (w * .43, h * .60), (w * .57, h * .60), (w * .57, h * .82)], 3.0, curve=False)
        for i, a in enumerate((.25, .37, .63, .75)): m.line([(w * (a - .045), h * .47), (w * (a + .045), h * .47), (w * (a + .045), h * .57), (w * (a - .045), h * .57), (w * (a - .045), h * .47)], 2.4, curve=False); m.ring(w * a, h * .525, 5, w=2.2)
        m.scribble([(w * .43, h * .60), (w * .57, h * .60), (w * .57, h * .82), (w * .43, h * .82)], 4, 0.2, 3.0, press=1.0); m.line([(w * .45, h * .84), (w * .36, h * .90), (w * .30, h * .97)], 2.4); m.line([(w * .56, h * .84), (w * .60, h * .90), (w * .62, h * .97)], 2.4)
    a = np.asarray(m.done(dust=0.12, bite=0.30).resize((W, H), Image.BICUBIC), np.float32); t = a[..., 3:] / 255; return small(np.clip(p * (1 - t) + a[..., :3] * t, 0, 255))


# ------------------------------------------------------------------ cut leather: the puppets
INK = (30, 13, 9)
class Leather:
    """Scraped hide, dyed and oiled, with a dark outline and small cuts, in the way of the film's puppets. Its units: a figure is about 390 high and stands on 0, 0."""
    def __init__(s, w, h, scale, x, seed): s.w, s.h, s.k, s.x, s.im, s.shape, s.m = w * K, h * K, scale * K, x * K, Image.new("RGB", (w * K, h * K), INK), Image.new("L", (w * K, h * K), 0), [np.eye(3)]; s.r = np.random.default_rng(seed)
    def at(s, x=0, y=0, a=0, k=1): c, z = math.cos(a) * k, math.sin(a) * k; s.m.append(s.m[-1] @ np.array([[c, -z, x], [z, c, y], [0, 0, 1]])); return s
    def __enter__(s): return s
    def __exit__(s, *_): s.m.pop()
    def pts(s, p): p = np.asarray(p, float).reshape(-1, 2); q = np.c_[p, np.ones(len(p))] @ s.m[-1].T; return [(s.x + a * s.k, s.h - 5 * K + b * s.k) for a, b, _ in q]
    def bend(s, q):
        """x, y and then cubic curves of six numbers each, as in puppets.js."""
        p = [(q[0], q[1])]; t = np.linspace(0, 1, 9)[1:, None]
        for i in range(2, len(q), 6): a, b, c, d = np.array(p[-1]), *np.array(q[i:i + 6], float).reshape(3, 2); p += [tuple(v) for v in (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d]
        return p
    def hide(s, p, col, line=5):
        q = s.pts(p); ImageDraw.Draw(s.im).polygon(q, fill=col if isinstance(col, tuple) else rgb(col)); w = max(1, int(line * s.k)); ImageDraw.Draw(s.im).line(q + q[:2], fill=INK, width=w, joint="curve"); d = ImageDraw.Draw(s.shape); d.polygon(q, fill=255); d.line(q + q[:2], fill=255, width=w, joint="curve")
    def cut(s, p, w=3, col=(16, 8, 6)): ImageDraw.Draw(s.im).line(s.pts(p), fill=col, width=max(1, int(w * s.k)), joint="curve")
    def hole(s, x, y, rx, ry=None, a=0, col=(16, 8, 6)): t = np.linspace(0, 6.283, 15)[:-1]; c, z = math.cos(a), math.sin(a); X, Y = rx * np.cos(t), (ry or rx) * np.sin(t); ImageDraw.Draw(s.im).polygon(s.pts(np.stack([x + X * c - Y * z, y + X * z + Y * c], 1)), fill=col)
    def flower(s, x, y, r, n=6): [s.hole(x + math.cos(i / n * 6.283) * r * .55, y + math.sin(i / n * 6.283) * r * .55, r * .36, r * .19, i / n * 6.283) for i in range(n)]; t = np.linspace(0, 6.283, 20); s.cut(np.stack([x + r * 1.12 * np.cos(t), y + r * 1.12 * np.sin(t)], 1), 2.6); s.hole(x, y, r * .16)
    def cloud(s, x, y, k): [s.cut(np.stack([a + q * k * np.cos(t), b + q * k * np.sin(t)], 1), 3) for a, b, q, t in ((x, y, 9, np.linspace(2.6, 7.4, 12)), (x + 15 * k, y + 3 * k, 6, np.linspace(3.4, 8, 12)))]; s.cut([(x - 9 * k, y + 9 * k), (x + 8 * k, y + 14 * k), (x + 28 * k, y + 8 * k)], 3)
    def done(s):
        n = 0.55 * noise(s.h, s.w, 26, s.r) + 0.45 * noise(s.h, s.w, 4, s.r); a = np.asarray(s.im.filter(ImageFilter.GaussianBlur(0.8)), np.float32) * (0.66 + 0.55 * n)[..., None]; return small(np.clip(a, 0, 255)), s.shape.resize((s.w // K, s.h // K), Image.LANCZOS)

SKIN = "#b58850"; HAIR = "#1d120d"
def head_of(L, kind, sash):
    """A head in profile, looking right; its pin is at 0, 0."""
    if kind == "hat":                                               # wide hat, and where the face was the hide has been scraped until it is blank
        L.hide(L.bend([-10, -6, -40, -10, -46, -60, -12, -76, 22, -80, 40, -52, 36, -34, 34, -16, 16, -2, 0, -2, -6, -2, -10, -4, -10, -6]), "#a99a7c")
        for i in range(17): x, y, a = L.r.uniform(-22, 24), L.r.uniform(-60, -14), L.r.normal(0.5, 0.25); L.cut([(x, y), (x + 17 * math.cos(a), y + 17 * math.sin(a))], 1.5, (138, 122, 94) if i % 3 else (98, 78, 54))
        L.hide([(-98, -54), (-58, -76), (-14, -112), (12, -112), (54, -78), (98, -54), (40, -62), (0, -65), (-40, -62)], "#241a15"); [L.cut([(q * .16, -106), (q, -66)], 1.8, (74, 54, 38)) for q in (-66, -44, -22, 0, 22, 44, 66)]; return
    L.hide(L.bend([-10, -6, -40, -10, -44, -62, -14, -74, 8, -80, 27, -74, 29, -60, 28, -53, 27, -50, 31, -46, 37, -39, 41, -34, 42, -31, 41, -28, 34, -29, 33, -28, 36, -25, 38, -22, 33, -20, 36, -17, 33, -14, 30, -13, 31, -6, 24, 1, 14, -3, 6, -5, 0, -2, -10, -6]), SKIN)
    L.cut(L.bend([4, -57, 12, -63, 22, -61, 29, -55]), 4.2, INK); L.cut(L.bend([5, -45, 13, -50, 21, -49, 27, -43]), 3.2, INK); L.hole(18, -45.5, 4.2, 3.4, 0, INK); L.hole(31, -20, 7, 4, .1, (130, 24, 14)); back = L.bend([-10, -6, -42, -8, -48, -66, -14, -78, 4, -84, 24, -78, 26, -66, 10, -72, -4, -62, -6, -46, -8, -30, 0, -26, -10, -6]); L.hide(back, HAIR, 3); [L.cut([(-14 - i * 6, -12 - i * 6), (-27 - i * 4, -42), (-10 - i * 2, -68)], 1.8, (92, 66, 44)) for i in range(4)]
    if kind == "general":
        L.hide(L.bend([-46, -46, -50, -90, -10, -112, 20, -98, 34, -90, 34, -70, 30, -62, 6, -74, -18, -66, -46, -46]), "#8c6a24"); L.flower(-6, -84, 10, 5); L.hide([(-12, -104), (-2, -128), (8, -106)], "#7d1a10"); [L.hide(L.bend([a, -104, a - 16, -138 - b, a - 40, -140 - b, a - 62, -104 - b, a - 42, -130 - b, a - 18, -126 - b, a + 6, -102]), "#7a5a2a", 3) for a, b in ((-14, 0), (4, 22))]
    if kind == "lady": L.hide(L.bend([-34, -66, -66, -92, -40, -128, -10, -112, 4, -134, 30, -112, 18, -84, 4, -76, -12, -72, -34, -66]), HAIR, 3); [L.hole(a, b, 6, col=(150, 40, 24)) for a, b in ((-20, -98), (2, -104), (-34, -84))]; L.cut([(-44, -106), (24, -92)], 3.5, (178, 136, 52)); [L.cut([(24 + i * 5, -92), (25 + i * 5, -76)], 2, (178, 136, 52)) for i in range(3)]
    if kind == "old": L.hide([(-46, -58), (-44, -92), (-24, -112), (6, -108), (26, -94), (30, -62), (0, -70)], "#3a2f3c"); L.hole(4, -86, 6, col=(150, 110, 40)); L.hide(L.bend([8, -14, 24, -17, 32, -15, 40, -12, 50, 30, 38, 60, 22, 88, 12, 60, 4, 20, 8, -14]), "#a79b83", 3); [L.cut([(q, -6), (q + 6, 26), (24, 70)], 1.8, (92, 80, 64)) for q in (14, 21, 28)]
    if kind == "clown": L.hole(17, -44, 13, 10, 0, (188, 176, 146)); L.hole(18, -45.5, 4, col=INK); L.hide([(-20, -74), (-30, -104), (-8, -96), (6, -116), (10, -78)], "#7d1a10")
    if kind == "scholar": L.hide([(-40, -60), (-42, -86), (-14, -92), (-12, -114), (16, -112), (18, -88), (32, -84), (32, -64), (0, -72)], "#20304a"); L.hide(L.bend([-40, -66, -62, -62, -78, -48, -86, -24, -70, -30, -52, -42, -38, -54]), "#20304a", 3)
    if kind == "boy": [L.hide([(a + 15 * math.cos(t), -92 + b + 15 * math.sin(t)) for t in np.linspace(0, 6.283, 14)[:-1]], HAIR, 3) for a, b in ((-26, 2), (14, -4))]; [L.cut([(a - 13, -80 + b), (a + 13, -80 + b)], 6, (150, 34, 20)) for a, b in ((-26, 2), (14, -4))]

def arm_of(L, x, y, a, col, hand=True, wide=1.0):
    with L.at(x, y, a, wide): L.hide(L.bend([-13, -8, -20, 40, -26, 80, -24, 116, -8, 124, 12, 122, 20, 112, 18, 70, 15, 30, 13, -6, 6, -14, -6, -14, -13, -8]), col); L.cloud(-8, 92, .7); hand and L.hole(-2, 131, 8, 11, 0, rgb(SKIN))

def puppet(w, h, kind):
    robe, sash, far, near, size, seed = dict(general=("#8a2114", "#a87b2a", .30, -2.45, .96, 1), lady=("#2f5a4a", "#8a2114", .35, -.62, .97, 2), old=("#4a3826", "#6f5420", .2, -.35, .95, 3), clown=("#7c6423", "#7d1a10", .85, -2.55, .84, 4), scholar=("#2c4163", "#8d7436", .15, -.55, .98, 5), boy=("#93301a", "#2f5a4a", .8, -2.2, .70, 6), hat=("#1c1512", "#120c0a", .12, -.20, 1.06, 7))[kind]
    L = Leather(w, h, h / 418, w * (0.56 if kind == "general" else 0.47), seed)
    with L.at(k=size):
        if kind == "general":
            for a in (-.40, -.18, .04):                            # flags on his back
                with L.at(-16, -246, a): L.cut([(0, 0), (0, -112)], 4, INK); L.hide([(0, -110), (-42, -90), (0, -62)], "#2f5a4a"); L.hole(-15, -88, 5, col=(168, 123, 42))
        for x in (-22, 13):
            with L.at(x, 0): L.hide(L.bend([-13, -44, -12, -20, -14, -12, -14, 0, -4, 1, 18, 1, 25, 0, 27, -9, 10, -12, 9, -22, 9, -30, 9, -38, 9, -44]), INK); L.cut([(-12, -2), (22, -2)], 4, (150, 134, 104))
        arm_of(L, -6, -252, far, robe); L.hide(L.bend([-31, -168, -38, -110, -52, -60, -58, -24, -40, -14, -30, -30, -14, -20, 0, -12, 14, -28, 28, -18, 40, -12, 46, -20, 52, -26, 44, -70, 34, -120, 29, -168]), robe); [L.cut([(a, -156), (a * 1.1, -100), (b, -52)], 3) for a, b in ((-18, -34), (-4, -8), (10, 20))]; L.cut([(-50 + i * 4, -40 + math.sin(i * 1.3) * 4) for i in range(25)], 2.6, (168, 123, 42) if kind != "hat" else (50, 38, 30)); L.cloud(-30, -72, .8); L.cloud(12, -78, .8)
        L.hide(L.bend([-32, -164, -36, -200, -40, -240, -34, -262, -22, -276, 18, -276, 30, -262, 38, -240, 32, -200, 29, -164]), robe); L.flower(0, -212, 21); L.cut([(16, -272), (4, -246), (-24, -236)], 3.4); L.hide([(-34, -180), (31, -180), (31, -163), (-34, -163)], sash, 4); L.hide([(10, -166), (26, -110), (12, -106)], sash, 4)
        with L.at(0, -274): head_of(L, kind, sash)
        arm_of(L, 6, -250, near, robe)
        if kind == "clown":
            with L.at(6 + 125 * math.sin(2.55), -250 + 125 * math.cos(2.55), 0.3): L.hide([(0, 6), (-30, -44), (-12, -54), (12, -56), (32, -46)], "#a79b83", 3); [L.cut([(0, 4), (q, -48)], 1.8) for q in (-16, 0, 17)]      # his fan
    return L.done()

def kite(w, h):
    """A sand swallow, 沙燕, the kite of the north: broad stiff wings between two bamboo bows, a round belly, a forked tail."""
    W, H = w * K, h * K; r = np.random.default_rng(14); im = Image.new("RGB", (W, H), rgb("#a4946e")); sh = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im); cut = ImageDraw.Draw(sh); dark, red, blue, gold, pale = map(rgb, ("#1b1d22", "#8c2214", "#24455f", "#a87b2a", "#b3a37c")); rim = int(5 * K / 3); both = lambda f: [f(s) for s in (-1, 1)]; P = lambda q: [(a * W, b * H) for a, b in q]
    from scipy.interpolate import CubicSpline
    bow = lambda p, n=40: (lambda p: CubicSpline(np.linspace(0, 1, len(p)), p)(np.linspace(0, 1, n)))(np.array(p, float)); side = lambda s, p: [(0.5 + s * a, b) for a, b in p]; toward = lambda p, c, k: np.array(c) + (np.array(p) - c) * k
    TOP = bow([(0.04, 0.300), (0.15, 0.212), (0.29, 0.182), (0.42, 0.222), (0.487, 0.320)]); LOW = bow([(0.487, 0.320), (0.480, 0.420), (0.385, 0.520), (0.250, 0.572), (0.120, 0.565), (0.03, 0.520)]); WING = np.vstack([TOP, LOW[1:]]); field = np.array([toward(q, (0.23, 0.385), k) for q, k in zip(WING, np.r_[np.full(40, 0.84), np.full(39, 0.80)])])
    TAIL = np.vstack([bow([(0.03, 0.56), (0.105, 0.66), (0.165, 0.82), (0.262, 0.985)], 14), bow([(0.262, 0.985), (0.130, 0.930), (0.045, 0.80), (0.0, 0.70)], 14)]); a = np.linspace(0, 2 * math.pi, 48)[:-1]; belly = np.stack([0.5 + 0.112 * np.sin(a) * np.where(np.cos(a) > 0, 0.92, 1.0), 0.455 - 0.235 * np.cos(a)], 1); head = np.stack([0.5 + 0.100 * np.sin(a), 0.150 - 0.128 * np.cos(a)], 1)
    def shape(p, c): d.polygon(P(p), fill=c); d.line(P([*p, p[0]]), fill=dark, width=rim, joint="curve"); cut.polygon(P(p), fill=255); cut.line(P([*p, p[0]]), fill=255, width=rim)
    def peony(x, y, q, c=red):
        for n, k, col in ((9, 1.0, c), (7, 0.70, pale), (6, 0.46, c)):
            for i in range(n): t = i / n * 6.283 + k; cx, cy = x * W + math.cos(t) * q * k * W * .62, y * H + math.sin(t) * q * k * W * .62; z = q * W * 0.34 * k + 2; d.ellipse([cx - z, cy - z, cx + z, cy + z], fill=col, outline=dark, width=K // 2 + 1)
        z = q * W * 0.15; d.ellipse([x * W - z, y * H - z, x * W + z, y * H + z], fill=gold)
    def feathers(s):                                                # the outer third of a wing, painted as long feathers
        for i in range(7):
            u, v = 0.47 + 0.075 * i, 0.30 - 0.018 * i; t = TOP[min(39, int(u * 39))]; l = LOW[min(39, max(0, int(v * 39)))]; u2, v2 = min(1, u + 0.050), max(0, v - 0.012 - 0.014 * i / 3); t2 = TOP[min(39, int(u2 * 39))]; l2 = LOW[min(39, max(0, int(v2 * 39)))]; c = (0.23, 0.385); d.polygon(P(side(s, [toward(t, c, 0.84), toward(t2, c, 0.84), toward(l2, c, 0.80), toward(l, c, 0.80)])), fill=(gold, dark, pale, red)[i % 4])
    both(lambda s: shape(side(s, TAIL), dark)); both(lambda s: [d.line(P(side(s, bow([(0.045 + 0.016 * i, 0.665 + 0.012 * i), (0.085 + 0.026 * i, 0.79 + 0.010 * i), (0.150 + 0.030 * i, 0.905 + 0.018 * i)], 12))), fill=(gold, blue, red)[i], width=int(0.013 * W), joint="curve") for i in range(3)])
    both(lambda s: shape(side(s, WING), dark)); both(lambda s: d.polygon(P(side(s, field)), fill=blue)); both(feathers); [both(lambda s: d.line(P(side(s, [toward(q, (0.23, 0.385), k) for q in WING[8:72]])), fill=c, width=int(0.0045 * W), joint="curve")) for k, c in ((0.90, pale), (0.70, gold))]
    both(lambda s: peony(0.5 + s * 0.195, 0.385, 0.082)); both(lambda s: [d.pieslice([(0.5 + s * x - q) * W, (y - q) * H, (0.5 + s * x + q) * W, (y + q) * H], 0, 360, fill=c) for x, y in ((0.125, 0.300), (0.272, 0.290), (0.262, 0.478), (0.132, 0.495)) for q, c in ((0.021, gold), (0.010, red))])
    shape(belly, pale); [d.line(P(bow([(0.5 - 0.090 + 0.013 * i, 0.420 + 0.052 * i), (0.5, 0.452 + 0.055 * i), (0.5 + 0.090 - 0.013 * i, 0.420 + 0.052 * i)], 12)), fill=(red, dark)[i % 2], width=int(0.015 * W), joint="curve") for i in range(5)]; peony(0.5, 0.345, 0.056); both(lambda s: [d.line(P([(0.5 + s * 0.035, 0.665), (0.5 + s * (0.035 + q), 0.725)]), fill=red, width=int(0.007 * W)) for q in (-0.018, 0, 0.018)])
    shape(head, dark); both(lambda s: [d.ellipse([(0.5 + s * 0.045 - q) * W, 0.120 * H - q * W * 1.12, (0.5 + s * 0.045 + q) * W, 0.120 * H + q * W * 1.12], fill=c) for q, c in ((0.036, pale), (0.026, gold), (0.015, dark), (0.005, pale))]); both(lambda s: d.line(P(side(s, bow([(0.012, 0.075), (0.048, 0.050), (0.082, 0.082)], 10))), fill=red, width=int(0.008 * W), joint="curve")); d.polygon(P([(0.462, 0.182), (0.538, 0.182), (0.5, 0.262)]), fill=red); d.line(P([(0.462, 0.182), (0.5, 0.196), (0.538, 0.182)]), fill=pale, width=K * 2)
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(1.0)), np.float32); n = 0.5 * noise(H, W, 60, r) + 0.5 * noise(H, W, 5, r); worn = smooth(noise(H, W, 34, r) * 0.65 + noise(H, W, 7, r) * 0.35, 0.60, 0.74)[..., None] * 0.55; a = a * (1 - worn) + np.array(rgb("#8f8263"), np.float32) * worn; a = a * (0.74 + 0.40 * n)[..., None] + 7; return small(np.clip(a, 0, 255)), sh.resize((w, h), Image.LANCZOS)

def new_year_print(w, h):
    """年画: the printed sheet that is pasted up every New Year, a fat child with a carp, "plenty every year". This one is old, and somebody has torn a corner off."""
    W, H = w * K, h * K; r = np.random.default_rng(77); im = Image.new("RGB", (W, H), rgb("#a5936c")); d = ImageDraw.Draw(im); ink, red, green, gold, skin, blue, pink = map(rgb, ("#2a211c", "#8f2a1c", "#4c6144", "#b0842f", "#c09a72", "#3f5a68", "#a5584a")); L = int(1.7 * K); from scipy.interpolate import CubicSpline
    bow = lambda p, n=36: [tuple(q) for q in CubicSpline(np.linspace(0, 1, len(p)), np.array(p, float) * K)(np.linspace(0, 1, n))]; o = lambda x, y, a, b, c, e=ink: d.ellipse([(x - a) * K, (y - b) * K, (x + a) * K, (y + b) * K], fill=c, outline=e, width=L); pen = lambda p, c=ink, q=1.7: d.line(bow(p), fill=c, width=int(q * K), joint="curve")
    def blob(p, c): q = bow([*p, p[0]], 60); d.polygon(q, fill=c); d.line(q, fill=ink, width=L, joint="curve")
    for a, c, q in ((6, red, 3), (12, ink, 1)): d.rectangle([a * K, a * K, W - a * K, H - a * K], outline=c, width=q * K)
    for x, y, k in ((52, 66, 1.0), (244, 64, 1.0)): [blob([(x, y), (x + 13 * k * math.cos(t - .4), y + 13 * k * math.sin(t - .4)), (x + 25 * k * math.cos(t), y + 22 * k * math.sin(t)), (x + 13 * k * math.cos(t + .4), y + 13 * k * math.sin(t + .4))], pink) for t in np.linspace(3.5, 5.9, 5)]; o(x, y, 7, 5, gold); pen([(x, y + 6), (x + 3, y + 40), (x - 4, y + 95)], green, 3)
    blob([(30, 176), (44, 154), (76, 152), (94, 172), (66, 188), (42, 190)], green); blob([(204, 184), (222, 160), (252, 156), (268, 178), (244, 194), (220, 196)], green)
    # the carp, held across the lap
    body = [(66, 176), (92, 146), (142, 138), (194, 148), (226, 172), (196, 192), (142, 202), (92, 200)]; blob([(222, 170), (252, 138), (262, 152), (250, 172), (264, 196), (250, 204)], red); blob([(120, 144), (146, 116), (178, 128), (186, 148)], red); blob(body, red); [d.arc([(x - 8) * K, (y - 7) * K, (x + 8) * K, (y + 7) * K], 60, 300, fill=gold, width=L) for y in range(154, 198, 11) for x in range(112 + (y // 11 % 2) * 8, 214, 16) if (x - 146) ** 2 / 78 ** 2 + (y - 171) ** 2 / 25 ** 2 < 1]; blob([(66, 176), (92, 147), (104, 172), (92, 199)], pink); o(84, 168, 5, 5, gold); o(84, 168, 2, 2, ink); pen([(64, 178), (52, 184), (46, 196)]); pen([(66, 182), (58, 192), (58, 202)])
    # the child
    blob([(98, 138), (108, 108), (148, 98), (188, 108), (198, 138), (176, 152), (120, 152)], skin); blob([(116, 106), (148, 112), (180, 106), (184, 140), (148, 154), (112, 140)], red); [o(148 + 9 * math.cos(t), 128 + 8 * math.sin(t), 5, 5, gold) for t in np.arange(6) * 1.047]; o(148, 128, 4, 4, red); [blob([(148 + s * 36, 112), (148 + s * 62, 120), (148 + s * 66, 144), (148 + s * 44, 160), (148 + s * 28, 152), (148 + s * 42, 138)], skin) for s in (-1, 1)]; [o(148 + s * 58, 138, 9, 5, gold) for s in (-1, 1)]; [blob([(148 + s * 14, 200), (148 + s * 44, 196), (148 + s * 62, 208), (148 + s * 56, 222), (148 + s * 24, 220)], skin) for s in (-1, 1)]; [o(148 + s * 50, 212, 5, 9, gold) for s in (-1, 1)]
    o(148, 66, 37, 34, skin); [o(148 + s * 37, 68, 6, 9, skin) for s in (-1, 1)]; [d.ellipse([(148 + s * 21 - 8) * K, 70 * K, (148 + s * 21 + 8) * K, 82 * K], fill=pink) for s in (-1, 1)]; [pen([(148 + s * 7, 62), (148 + s * 14, 57), (148 + s * 22, 61)], ink, 2.4) for s in (-1, 1)]; [o(148 + s * 14, 64, 3, 3, ink) for s in (-1, 1)]; [pen([(148 + s * 7, 50), (148 + s * 15, 46), (148 + s * 23, 50)], ink, 2.2) for s in (-1, 1)]; pen([(146, 70), (148, 73), (151, 70)]); pen([(139, 81), (148, 87), (157, 81)], red, 2.6); o(148, 34, 15, 9, ink); [o(148 + s * 28, 40, 9, 9, ink) for s in (-1, 1)]; [o(148 + s * 28, 49, 5, 3, red) for s in (-1, 1)]; o(148, 27, 5, 4, red)
    f = ImageFont.truetype(FONT, 25 * K); [d.text((x * K, 27 * K), c, font=f, fill=ink, anchor="mm") for x, c in ((232, "连"), (205, "年"), (91, "有"), (64, "余"))]
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(1.4)), np.float32); n = 0.6 * noise(H, W, 50, r) + 0.4 * noise(H, W, 4, r); gone = smooth(noise(H, W, 5, r) * 0.6 + noise(H, W, 40, r) * 0.4, 0.60, 0.72)[..., None] * 0.65; a = a * (1 - gone) + np.array(rgb("#94845f"), np.float32) * gone; y, x = np.mgrid[:H, :W].astype(np.float32) / K; crease = np.exp(-((x - w * 0.5 - 2 * np.sin(y / 9)) / 1.3) ** 2) + np.exp(-((y - h * 0.52 - 2 * np.sin(x / 11)) / 1.3) ** 2); a = a * (0.72 + 0.40 * n)[..., None] * (1 - 0.35 * np.clip(crease, 0, 1))[..., None]
    q = 9 * noise(H, W, 22, r) + 3.5 * noise(H, W, 4, r); edge = np.minimum.reduce([x, y, w - x, h - y]) - 0.42 * q; corner = (x * 0.80 + (h - y) * 0.62) - 66 - 1.7 * q; chip = np.hypot((x - w * 0.97) / 1.4, y - h * 0.44) - 13 - 0.6 * q; return small(np.dstack([np.clip(a, 0, 255), 255 * np.clip(np.minimum.reduce([edge, corner, chip]) / 0.8 + 0.5, 0, 1)]))


# ------------------------------------------------------------------ the sheets
def outline(mask, tol=1.1):
    """The edge of a cut-out as a list of points, from 0 to 1, y up."""
    a = np.pad(np.asarray(mask, np.float32) / 255, 1); a = blur(a, 0.8); c = max(find_contours(a, 0.5), key=len); c = approximate_polygon(c, tol)[:-1] - 1; h, w = np.asarray(mask).shape; return [[round(float(np.clip(x / (w - 1), 0, 1)), 4), round(float(np.clip(1 - y / (h - 1), 0, 1)), 4)] for y, x in c]

class Sheet:
    def __init__(s, name, ground): s.name = name; s.im = Image.new("RGBA", (N, N), (*ground, 0)); s.at = {}
    def put(s, k, x, y, pic):
        pic, cut = pic if isinstance(pic, tuple) else (pic, None); w, h = pic.size; assert x + w <= N and y + h <= N, (s.name, k, x + w, y + h)
        for q, (a, b, c, d) in s.at.items(): assert x >= c or x + w <= a or y >= d or y + h <= b, (k, "lies on", q)
        s.im.paste(pic.convert("RGBA") if pic.mode == "RGBA" else Image.merge("RGBA", (*pic.split(), Image.new("L", pic.size, 0))), (x, y)); s.at[k] = (x, y, x + w, y + h); return outline(cut) if cut else None
    def places(s, inset=1.5): return {k: [round((a + inset) / N, 5), round(1 - (d - inset) / N, 5), round((c - inset) / N, 5), round(1 - (b + inset) / N, 5)] for k, (a, b, c, d) in s.at.items()}

def main():
    out = os.path.join(HERE, "sheets"); os.makedirs(out, exist_ok=True); A = Sheet("child_wall", CHARCOAL); B = Sheet("child_things", (60, 52, 42)); cuts = {}
    A.put("family", 4, 4, family(720, 330)); [A.put(f"visitor{k + 1}", 4 + 118 * k, 340, visitor(114, 214, k)) for k in range(5)]; A.put("wiped", 4, 562, wiped(580, 200)); A.put("sun", 4, 770, sun_and_birds(330, 150)); A.put("print", 338, 772, new_year_print(296, 246)); A.put("hat0", 740, 8, hat_man(110, 150, 0)); A.put("hat1", 860, 8, hat_man(160, 300, 1)); A.put("hat2", 640, 345, hat_man(380, 640, 2))
    cuts["kite"] = B.put("kite", 4, 4, kite(560, 500)); B.put("hands", 572, 4, hands(330, 260)); B.put("chalk", 572, 270, chest_chalk(330, 230)); B.put("tiger", 908, 4, tiger(112, 92)); B.put("top", 908, 104, top_words(112, 112)); B.put("drum", 908, 224, drum_face(112, 112)); B.put("charm", 860, 862, charm(158, 158))
    for i, k in enumerate(("general", "lady", "old", "clown", "scholar", "boy", "hat")): cuts[k] = B.put(k, 4 + 145 * i, 510, puppet(142, 312, k))
    [B.put(f"paper{k + 1}", 4 + 206 * k, 832, leaf_of_paper(200, 184, k)) for k in range(3)]
    for s in (A, B): s.im.save(os.path.join(out, s.name + ".png"))
    json.dump(dict(places={k: v for s in (A, B) for k, v in s.places().items()}, sheet={k: s.name for s in (A, B) for k in s.at}, pixels={k: [c - a, d - b] for s in (A, B) for k, (a, b, c, d) in s.at.items()}, outline={k: v for k, v in cuts.items()}), open(os.path.join(out, "places.json"), "w"), separators=(",", ":")); print({k: len(v) for k, v in cuts.items()})

if __name__ == "__main__": main()
