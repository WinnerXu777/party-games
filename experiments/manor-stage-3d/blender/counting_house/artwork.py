"""Painted artwork for the Counting House, drawn from scratch with numpy and Pillow. The alpha channel is the gold mask, as in
opera_stage/textures.py. The brush font, the ageing and the name boards come from the Opera Stage and the Ancestral Hall.
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from ancestral_hall import artwork as HA
from opera_stage import textures as X
from opera_stage.textures import Art, aged, fbm, rgb, rgbf, ss

FAMILY = HA.FAMILY
MOTTO = "量入为出"                                                  # "measure what comes in before anything goes out" (Book of Rites): the usual rule of a counting house
COUPLET = ("进一笔记一笔笔笔有主", "来一人算一人人人留名")          # "each sum that comes is written, each has its owner / each guest who comes is counted, each leaves a name"
CLERKS = ("周全", "陈安", "吴顺", "林泉", "赵平", "孙吉", "")        # six clerks; the seventh tag was never written on
LABELS = ("田租", "米粮", "油盐", "茶", "绸缎", "药材", "香烛", "修缮", "人工", "船运", "戏班", "节礼", "宾客", "炭薪", "祭祀", "旧账")
INK = "#1d1917"
RED = "#a3301f"


def flat(a): a.gm = Image.new("L", (a.w, a.h), 0); return a        # nothing here is gilded


# ------------------------------------------------------------------ 苏州码子, the tally figures of Chinese shops
STROKES = {  # polylines in a unit square, y down
    0: [[(0.5 + 0.30 * math.cos(t / 20 * 2 * math.pi), 0.5 + 0.34 * math.sin(t / 20 * 2 * math.pi)) for t in range(21)]],
    1: [[(0.50, 0.12), (0.50, 0.88)]], 2: [[(0.34, 0.12), (0.34, 0.88)], [(0.66, 0.12), (0.66, 0.88)]], 3: [[(0.22, 0.12), (0.22, 0.88)], [(0.50, 0.12), (0.50, 0.88)], [(0.78, 0.12), (0.78, 0.88)]],
    4: [[(0.18, 0.16), (0.82, 0.86)], [(0.82, 0.14), (0.18, 0.88)]], 5: [[(0.24, 0.16), (0.72, 0.14), (0.44, 0.44), (0.30, 0.66), (0.40, 0.86), (0.64, 0.84), (0.74, 0.62), (0.58, 0.46), (0.34, 0.52)]],
    6: [[(0.50, 0.10), (0.50, 0.48)], [(0.14, 0.62), (0.86, 0.60)]], 7: [[(0.50, 0.08), (0.50, 0.42)], [(0.22, 0.56), (0.78, 0.54)], [(0.12, 0.82), (0.88, 0.80)]],
    8: [[(0.50, 0.06), (0.50, 0.34)], [(0.26, 0.46), (0.74, 0.44)], [(0.20, 0.66), (0.80, 0.64)], [(0.12, 0.88), (0.88, 0.86)]], 9: [[(0.44, 0.08), (0.20, 0.40)], [(0.34, 0.26), (0.76, 0.24), (0.50, 0.62), (0.16, 0.90)], [(0.30, 0.44), (0.54, 0.66), (0.86, 0.90)]]}

def figure(a, n, x, y, s, col=INK, w=None):
    """One figure centred on x, y; the brush is thicker where it lands."""
    w = w or s * 0.10
    for p in STROKES[n]:
        q = np.array([(x + (u - 0.5) * s, y + (v - 0.5) * s) for u, v in p])
        if len(q) > 4:
            from scipy.interpolate import CubicSpline
            q = CubicSpline(np.arange(len(q)), q)(np.linspace(0, len(q) - 1, 60))
        a.line([tuple(k) for k in q], w, col, False); a.disc(*q[0], w * 0.66, col); a.disc(*q[-1], w * 0.42, col)

def numbers(cols=5, rows=2, c=360):
    """Round number tags 1 to 9 and 0, one per cell."""
    a = Art(cols * c, rows * c, "#d8cfba")
    for k in range(10): x, y = (k % cols + 0.5) * c, (k // cols + 0.5) * c; a.ring(x, y, c * 0.42, c * 0.022, RED, False); figure(a, (k + 1) % 10, x, y, c * 0.50, w=c * 0.050)
    return flat(a).save("numbers.png", 1, lambda q: aged(q, 0.4, 7, "#5a4630"))


# ------------------------------------------------------------------ account books
def pages(name, lines, seed, last=None, seals=(), w=1600, h=1060):
    """Two open pages, read from right to left: red ruled columns, an entry and a sum in each. lines = 0 leaves them empty.
    last: text of the final entry, which breaks off in a dragged brush stroke."""
    a = Art(w, h, "#dccaa2"); r = np.random.default_rng(seed); n = 9; m = 44; pw = w / 2 - 2 * m; cw = pw / n; top, bot = 78, h - 66; mid = h * 0.60; a.line([(w / 2, 0), (w / 2, h)], 7, "#8a744c", False)
    for pg in (0, 1):
        x0 = pg * w / 2 + m; a.d.rectangle([x0, top, x0 + pw, bot], outline=rgb(RED), width=6); a.line([(x0, top + 64), (x0 + pw, top + 64)], 3, RED, False); a.line([(x0, mid), (x0 + pw, mid)], 2, "#b9705c", False); [a.line([(x0 + cw * k, top), (x0 + cw * k, bot)], 2, "#b9705c", False) for k in range(1, n)]
    goods = "米油盐茶绢布炭药纸墨烛香酒鱼笋豆瓦砖木漆工船轿戏花灯礼租利息佃债"; units = "石斤两匹担件封百束坛"
    for k in range(min(lines, 2 * n)):
        pg = 1 - k // n; x = pg * w / 2 + m + pw - cw * (k % n + 0.5); s = cw * 0.74; final = last is not None and k == lines - 1; t = last if final else ("付" if r.random() < 0.6 else "收") + "".join(goods[int(q)] for q in r.integers(0, len(goods), int(r.integers(2, 4)))) + units[int(r.integers(len(units)))]; step = min((mid - top - 90) / max(len(t), 1), s * 1.02)
        for i, c in enumerate(t): a.text(x + r.normal(0, 1.6), top + 96 + step * (i + 0.5), c, s * r.uniform(0.94, 1.05), INK, False)
        if final and lines < 2 * n:                                 # the brush was dragged off the page
            y = top + 100 + step * len(t); q = np.linspace(0, 1, 34); P = np.stack([x - 6 + 46 * q ** 2 * math.sin(2.2) - 90 * q ** 3, y + (bot - y + 40) * q], 1)
            for i in range(33): a.line([tuple(P[i]), tuple(P[i + 1])], 15 * (1 - q[i]) ** 0.7 + 2, INK, False)
            continue
        [figure(a, int(d), x + r.normal(0, 1.2), mid + 34 + s * 0.92 * (i + 0.5), s * 0.70, w=s * 0.072) for i, d in enumerate(r.integers(1, 10, int(r.integers(2, 5))))]
    for x, y, s in seals: seal(a, x, y, s)
    return flat(a).save(name, 1, lambda q: aged(q, 0.5, seed + 40, "#6a5030"))

def seal(a, x, y, s, text=FAMILY + "府账印"):
    """Square red seal of the house."""
    a.d.rectangle([x - s, y - s, x + s, y + s], outline=rgb(RED), width=max(3, int(s * 0.10)))
    for k, c in enumerate(text[:4]): a.text(x + (0.42 if k < 2 else -0.42) * s, y + (-0.42 if k % 2 == 0 else 0.42) * s, c, s * 0.86, RED, False)

def labels(cols=8, rows=2, cw=150, ch=520):
    """Paper slips that hang from the stacks of books."""
    a = Art(cols * cw, rows * ch, "#d9cca9"); r = np.random.default_rng(6)
    for k, t in enumerate(LABELS):
        x, y = (k % cols) * cw, (k // cols) * ch; a.d.rectangle([x + 8, y + 8, x + cw - 9, y + ch - 9], outline=rgb(RED), width=5); [a.text(x + cw / 2, y + 86 + 112 * i, c, 112, INK, False) for i, c in enumerate(t)]
        [figure(a, int(d), x + cw / 2, y + 350 + 78 * i, 62, w=7) for i, d in enumerate(r.integers(1, 10, 2))]
    return flat(a).save("labels.png", 1, lambda q: aged(q, 0.45, 9, "#6a5030"))

def name_tags(cw=200, ch=460):
    """Wooden tags on the gowns: six names and an empty one."""
    a = Art(7 * cw, ch, "#b98f58")
    for k, t in enumerate(CLERKS): x = k * cw; a.d.rectangle([x + 12, 12, x + cw - 13, ch - 13], outline=rgb("#6a4526"), width=5); a.disc(x + cw / 2, 44, 13, "#1b120c"); [a.text(x + cw / 2, 172 + 158 * i, c, 158, INK, False) for i, c in enumerate(t)]
    return flat(a).save("name_tags.png", 1, lambda q: aged(q, 0.6, 12, "#4a3420"))


# ------------------------------------------------------------------ boards and signs
def tally_board(cells=7, cw=420, ch=770):
    """水牌: white lacquered boards for the day's sums, wiped with a wet cloth. Empty, with the ghosts of old writing, so a game can write on them."""
    a = Art(cells * cw, ch, "#c6bb9e"); r = np.random.default_rng(17); g = Image.new("L", (a.w, ch), 0); d = ImageDraw.Draw(g)
    from PIL import ImageFont
    f = ImageFont.truetype(X.FONT, 92)
    for k in range(cells):
        for c in range(3): [d.text((k * cw + cw * (0.24 + 0.26 * c), 120 + 104 * i), "收付米油银两借还客"[int(r.integers(9))], font=f, fill=int(r.uniform(30, 90)), anchor="mm") for i in range(int(r.integers(2, 6)))]
    q = np.asarray(g, np.float32) / 255; sm = np.asarray(g.filter(ImageFilter.GaussianBlur(26)), np.float32) / 255; wipe = 0.35 + 0.65 * fbm(ch, a.w, 2.2, 3, 0.35, 2.0); k = np.clip(q * 0.80 * wipe + sm * 0.62, 0, 0.55)[..., None]
    im = np.asarray(a.im, np.float32) / 255; im = im * (1 - k) + k * rgbf("#5a5650"); a.im = Image.fromarray((im * 255).astype(np.uint8)); return flat(a).save("tally_boards.png", 1, lambda p: aged(p, 0.55, 19, "#6a5a3c"))

def warning(s="闲人免进", w=300):
    """Upright board by the counter gate: no entry for outsiders."""
    h = int(w * (1.02 * len(s) + 0.55)); a = Art(w, h, "#7a1a12"); a.d.rectangle([16, 16, w - 17, h - 17], outline=rgb("#d8c9a0"), width=7); [a.text(w / 2, w * (0.78 + 1.02 * k), c, w * 0.86, "#e6dabb", False) for k, c in enumerate(s)]
    return flat(a).save("warning.png", 1, lambda q: aged(q, 0.6, 29, "#3a2a1c"))

def lantern_skin(w=2048, h=1024):
    """Oiled paper lantern of the house: the family name in black on two sides, the word for house in red between them."""
    a = Art(w, h, "#e2cf9f")
    for x, c, col in ((0.0, "府", RED), (0.25, FAMILY, INK), (0.5, "府", RED), (0.75, FAMILY, INK), (1.0, "府", RED)): a.text(w * x, h * 0.5, c, h * 0.52, col, False)
    a.rect(0, 0, w, 70, "#8a2418"); a.rect(0, h - 70, w, h, "#8a2418")
    return flat(a).save("house_lantern.png", 1, lambda q: aged(q, 0.35, 33, "#7a5a2c"))

def scratches(w=1200, h=1700):
    """The inside of the cupboard: 正, five strokes for five, scratched into the boards over and over. Alpha is how deep the wood is cut."""
    a = Art(w, h, "#000000"); r = np.random.default_rng(44); m = Image.new("L", (w, h), 0); d = ImageDraw.Draw(m)
    def mark(x, y, s, n, k):
        for p in ([(0.04, 0.02), (0.96, 0.0)], [(0.50, 0.03), (0.52, 0.97)], [(0.52, 0.48), (0.88, 0.46)], [(0.17, 0.42), (0.16, 0.96)], [(-0.02, 0.98), (1.04, 0.96)])[:n]: q = [(x + (u + r.normal(0, 0.030)) * s, y + (v + r.normal(0, 0.030)) * s) for u, v in p]; d.line(q, fill=int(255 * k * r.uniform(0.75, 1.0)), width=int(max(3, s * r.uniform(0.05, 0.085))))
    y = 60
    while y < h - 100:
        x = 50 + r.uniform(0, 30); s = r.uniform(66, 88)
        while x < w - 120:
            if r.random() < 0.97: mark(x, y + r.normal(0, 7), s, 5, r.uniform(0.55, 1.0))
            x += s * r.uniform(1.22, 1.42)
        y += s * r.uniform(1.25, 1.5)
    a.im = Image.new("RGB", (w, h), (0, 0, 0)); a.gm = m; return a.save("scratches.png")


def paint_all(folder):
    """Draw everything once; later runs reuse the files."""
    X.OUT = folder; os.makedirs(folder, exist_ok=True); J = {
        "motto": ("motto.png", lambda: HA.plaque(MOTTO, "motto.png", 2600, 700)), "sign": ("sign.png", lambda: HA.plaque("账房", "sign.png", 2000, 640)), "numbers": ("numbers.png", numbers), "labels": ("labels.png", labels), "name_tags": ("name_tags.png", name_tags),
        "couplet_r": ("couplet_r.png", lambda: HA.couplet(COUPLET[0], "couplet_r.png")), "couplet_l": ("couplet_l.png", lambda: HA.couplet(COUPLET[1], "couplet_l.png")), "boards": ("tally_boards.png", tally_board), "warning": ("warning.png", warning), "lantern": ("house_lantern.png", lantern_skin), "scratches": ("scratches.png", scratches),
        "page_blank": ("page_blank.png", lambda: pages("page_blank.png", 0, 5)), "page_head": ("page_head.png", lambda: pages("page_head.png", 13, 8, "雇替角一名", ((410, 860, 74),))), "porcelain": ("porcelain.png", X.porcelain)}
    J |= {f"page_{k}": (f"page_{k}.png", lambda k=k: pages(f"page_{k}.png", (14, 12, 15)[k], 60 + k, "客七位")) for k in range(3)}
    return {k: os.path.join(folder, f) if os.path.exists(os.path.join(folder, f)) else make() for k, (f, make) in J.items()}
