"""The room's own pictures, on three sheets of 1024 x 1024 (sheets/*.png): the six portraits, their eyes, the name board, the couplet, the clock's face and two slips of paper.

    PORTRAITS=folder python papers.py OUT [part ...]        # 6 s on 4 cores. OUT = sheets. PORTRAITS: where the paintings of the ancestors are, see portraits.py

SHEET says where each piece lies; furnish.py cuts it out from there. What is written, and nothing else is: 五福堂 (from right to left), 入座皆亲眷 / 开门是故人, the labels of the portraits, 外头六人争吵 堂里凳响, 五香瓜子二斤 别给小少爷.
"""
import math, multiprocessing as mp, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

N = 1024
SHEET = {  # name: (sheet, x, y, width, height) in pixels from the top left
    "p1": ("living_dead1", 0, 0, 512, 720), "p2": ("living_dead1", 512, 0, 512, 720), "p4": ("living_dead2", 0, 0, 512, 720), "p5": ("living_dead2", 512, 0, 512, 720), "p6": ("living_dead3", 0, 0, 512, 720), "p3": ("living_dead3", 512, 0, 512, 720),
    "board": ("living_dead1", 0, 722, 1024, 302), "right": ("living_dead2", 0, 722, 1024, 150), "left": ("living_dead2", 0, 874, 1024, 150),
    "turned": ("living_dead3", 0, 722, 392, 220), "iris": ("living_dead3", 0, 944, 78, 78), "white": ("living_dead3", 80, 944, 120, 78), "clock": ("living_dead3", 394, 722, 300, 300), "stool_slip": ("living_dead3", 695, 722, 128, 300), "melon_tag": ("living_dead3", 824, 722, 200, 286)}

def cut(name, inset=1.0):
    """Its place on the sheet as furniture.picture wants it: left, bottom, right, top from 0 to 1."""
    _, x, y, w, h = SHEET[name]; return ((x + inset) / N, 1 - (y + h - inset) / N, (x + w - inset) / N, 1 - (y + inset) / N)

def _write(size, items, over=3):
    from living_room.portraits import FONT
    im = Image.new("L", (size[0] * over, size[1] * over)); d = ImageDraw.Draw(im)
    for t, x, y, s in items: d.text((x * over, y * over), t, font=ImageFont.truetype(FONT, int(s * over)), fill=255, anchor="mm")
    return np.asarray(im.resize(size, Image.LANCZOS), np.float32) / 255

def lacquer(size, letters, seed, wood="#1a0f0b", frame=True):
    """Black lacquer that has cracked, with letters once gilded. Returns colour and gold."""
    from living_room.portraits import blend, fbm, rgb, step
    w, h = size; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); c = np.zeros((h, w, 3), np.float32) + rgb(wood); a, f = fbm(h, w, 1.8, seed, 4), fbm(h, w, 1.2, seed + 1, 40); long_ = fbm(h, w, 1.6, seed + 2, 8, 0.10)
    c *= (1 + 0.16 * a + 0.10 * f)[..., None]; crack = step(np.abs(long_), 0.05, 0.0) * step(a, -0.2, 0.8); c = blend(c, "#4a2c1c", 0.55 * crack); edge = np.minimum(np.minimum(X, w - X), np.minimum(Y, h - Y)); g = np.zeros((h, w), np.float32)
    if frame: g = np.maximum(g, step(np.abs(edge - 13), 2.4, 1.2) * 0.9)
    m = _write(size, letters); g = np.maximum(g, m); lost = step(0.7 * a + 0.8 * f, 0.75, 1.5); keep = g * (1 - 0.85 * lost); c = blend(c, "#5a3a1c", g * lost * 0.7); c = blend(c, "#b98a3c", keep); lit = np.gradient(np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)), np.float32) / 255, axis=0); c += (lit * 900 * m * (1 - lost))[..., None] * np.array([0.5, 0.42, 0.25]); c = blend(c, "#8a7a62", 0.16 * step(h - Y, h * 0.02, -1) + 0.13 * step(Y, 14, 0)); return np.clip(c, 0, 255), keep * 0.95

def board(): return lacquer((1024, 302), [(t, 512 + 292 * k, 154, 236) for t, k in (("堂", -1), ("福", 0), ("五", 1))], 3)
def line(text, seed): return lacquer((150, 1024), [(t, 75, 128 + 192 * i, 132) for i, t in enumerate(text)], seed)
def lying(pic): return tuple(np.rot90(q, 1) for q in pic)            # the lines of the couplet lie on their side on the sheet: its head is at the left

def paper(size, tint, seed, columns=(), torn=0.0, rule=None, ink="#1e1712", smear=0.0):
    """A slip of old paper. columns: (text, x, y of the first letter, size of a letter, step)."""
    from living_room.portraits import blend, fbm, rgb, step
    w, h = size; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); a, f = fbm(h, w, 2.4, seed), fbm(h, w, 1.0, seed + 1, 20); c = np.zeros((h, w, 3), np.float32) + rgb(tint); c *= (1 + 0.045 * a + 0.04 * f)[..., None]
    if rule: [np.copyto(c, blend(c, rule, 0.75 * step(np.abs(X - x - 0.6 * a), 1.5, 0.5))) for x in np.linspace(0.06 * w, 0.94 * w, 4)]
    m = _write(size, [(t, x + (i % 2) * 1.5, y + i * st, s) for text, x, y, s, st in columns for i, t in enumerate(text)]); dry = step(f + 0.5 * a, 1.5, 0.2); c = blend(c, ink, m * (0.35 + 0.62 * dry))
    if smear: q = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(7)), np.float32) / 255; c = blend(c, ink, np.roll(q, (3, -6), (0, 1)) * smear)
    e = np.minimum(np.minimum(X, w - X), np.minimum(Y, h - Y)) + 3 * a; c = blend(c, "#4a3620", 0.55 * step(e, 9, 0)); fold = np.abs(Y - h * 0.52 - 2 * np.sin(X / 30)); c = blend(c, "#4a3620", 0.35 * step(fold, 2.2, 0.3)); wet = a + 1.6 * step(Y, h * 0.75, h * 1.05) - 1.1; c = blend(c, "#6b4f2c", 0.35 * step(wet, 0.3, 0.6)); return np.clip(c, 0, 255), np.zeros((h, w), np.float32)

def dial(n=300):
    """The clock's face: white enamel with Roman numerals, yellowed, with hairlines and a chip at one keyhole."""
    from living_room.portraits import blend, fbm, rgb, step
    o = 4; R = n * o / 2; im = Image.new("L", (n * o, n * o)); d = ImageDraw.Draw(im); font = lambda s: ImageFont.load_default(int(s * o)); rad = lambda r, a: (R + r * o * math.sin(a), R - r * o * math.cos(a))
    for r, w in ((142, 1.6), (133, 0.8), (87, 0.8)): d.ellipse([R - r * o, R - r * o, R + r * o, R + r * o], outline=255, width=int(w * o))
    for k in range(60): a = k * math.pi / 30; d.line([rad(133, a), rad(142, a)], fill=255, width=int((2.6 if k % 5 == 0 else 1.0) * o))
    def strokes(text):                                              # Roman numerals from strokes: thick and thin, with feet
        x = 0; out = []
        for t in text:
            if t == "I": out += [((x + 4, 0), (x + 4, 1), 4.6)]; x += 9
            elif t == "V": out += [((x + 2, 1), (x + 9, 0), 4.6), ((x + 16, 1), (x + 9, 0), 1.6)]; x += 19
            else: out += [((x + 2, 1), (x + 16, 0), 4.6), ((x + 16, 1), (x + 2, 0), 1.6)]; x += 19
        return out, x
    for k, t in enumerate(("XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI")):
        a = k * math.pi / 6; L, wide = strokes(t); q = lambda p: rad(math.hypot((p[0] - wide / 2) * 0.92, 92 + 36 * p[1]), a + math.atan2((p[0] - wide / 2) * 0.92, 92 + 36 * p[1]))
        for p0, p1, w in L: d.line([q(p0), q(p1)], fill=255, width=int(w * o))
        for r in (0, 1): d.line([q((0, r)), q((wide - 1, r))], fill=255, width=int(1.5 * o))
    m = np.asarray(im.resize((n, n), Image.LANCZOS), np.float32) / 255; Y, X = np.mgrid[0:n, 0:n].astype(np.float32); r = np.hypot(X - n / 2, Y - n / 2); a, f = fbm(n, n, 2.4, 5), fbm(n, n, 1.0, 6, 20); c = np.zeros((n, n, 3), np.float32) + rgb("#d8ccae"); c *= (1 + 0.035 * a + 0.02 * f - 0.10 * step(r, 90, 150))[..., None]; c = blend(c, "#15110f", m * (1 - 0.5 * step(f + 0.6 * a, 1.2, 2.0)))
    s = np.random.default_rng(8)
    for k in range(5): t = s.uniform(0, 6.28); u = np.cos(t) * (X - n / 2) + np.sin(t) * (Y - n / 2) - s.uniform(-90, 90) + 5 * a; c = blend(c, "#5a4a34", 0.55 * step(np.abs(u), 0.9, 0.2) * step(fbm(n, n, 3, 20 + k), -0.3, 0.3))
    for x, y in ((-44, 34), (44, 34)): e = np.hypot(X - n / 2 - x, Y - n / 2 - y); c = blend(c, "#a87f3c", step(np.abs(e - 9), 3, 1.6)); c = blend(c, "#0c0908", step(e, 8, 7))
    e = np.hypot(X - n / 2 - 58, Y - n / 2 - 40) + 3 * a; c = blend(c, "#3a3230", step(e, 9, 7)); c = blend(c, "#7a6a4c", 0.35 * step(a + 0.8 * step(r, 110, 150), 1.1, 1.9)); return np.clip(c, 0, 255), 0 * m

def make(name):
    from living_room import portraits as P
    if name == "turned":                                            # both paintings are the same outside the head: towards the edge the first one takes over, so that no seam shows
        (x0, y0), (x1, y1) = (P.on_sheet(3, q) for q in (P.HEAD[:2], (P.HEAD[0] + P.HEAD[2], P.HEAD[1] + P.HEAD[3]))); _, _, _, h, w = SHEET["turned"]; a, b = (np.asarray(Image.fromarray((P.paint(k)[0] + 0.5).astype(np.uint8)).transform((w, h), Image.AFFINE, ((x1 - x0) / w, 0, x0, 0, (y1 - y0) / h, y0), Image.BICUBIC), np.float32) for k in (3, "turned"))
        Y, X = np.mgrid[0:h, 0:w].astype(np.float32); c = P.blend(a, b, P.step(np.minimum(np.minimum(X, w - 1 - X), np.minimum(Y, h - 1 - Y)), 2, 11)); return c.transpose(1, 0, 2), np.zeros((w, h), np.float32)      # it lies on its side to save room: down is to the right
    if name in ("iris", "white"): return getattr(P, name)()
    if name[0] == "p" and name[1:].isdigit(): return P.paint(int(name[1:]))
    slip = dict(columns=[("外头六人争吵", 88, 34, 38, 46), ("堂里凳响", 38, 40, 38, 46)], ink="#26211d", smear=0.35)
    return {"board": board, "right": lambda: lying(line("入座皆亲眷", 11)), "left": lambda: lying(line("开门是故人", 12)), "clock": dial, "stool_slip": lambda: paper((128, 300), "#a8946c", 21, **slip),
            "melon_tag": lambda: paper((200, 286), "#b59c6e", 22, [("五香瓜子二斤", 140, 36, 36, 43), ("别给小少爷", 66, 36, 36, 43)], rule="#8a2a1c")}[name]()

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); todo = sys.argv[2:] or list(SHEET); sheets = {}
    with mp.get_context("spawn").Pool(4) as pool: made = dict(zip(todo, pool.map(make, todo, 1)))
    for n in dict.fromkeys(SHEET[k][0] for k in todo):
        path = os.path.join(out, n + ".png"); im = np.asarray(Image.open(path).convert("RGBA"), np.float32).copy() if len(sys.argv) > 2 and os.path.exists(path) else np.zeros((N, N, 4), np.float32) + [40, 32, 24, 0]
        for k in todo:
            if SHEET[k][0] == n: _, x, y, w, h = SHEET[k]; c, g = made[k]; im[y:y + h, x:x + w] = np.dstack([c, g * 255])
        Image.fromarray(np.clip(im + 0.5, 0, 255).astype(np.uint8), "RGBA").save(path)
    print("painted", ", ".join(todo))
