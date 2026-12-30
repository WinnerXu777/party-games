"""Draws the signs, paintings and leaves of the Song city. pictures.py FONT OUT
signs.webp: painted boards, flags and scrolls (cells in signs.json). leaves.webp: leaves with a clear background."""
import sys, json, math, random, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
font, out = sys.argv[1:3]; W = 2048; A = Image.new('RGB', (W, W), (90, 80, 66)); cells = {}
rng = np.random.default_rng(3); random.seed(5); F = lambda s: ImageFont.truetype(font, s)
def cloud(w, h, cell, k=1):
    z = np.zeros((h, w), 'f4'); amp = 1
    for o in range(5):
        n = max(2, int(max(w, h) / cell * 2 ** o)); q = Image.fromarray((rng.random((max(2, n * h // max(w, h) + 1), max(2, n * w // max(w, h) + 1))) * 255).astype('u1')).resize((w, h), 3)
        z += amp * (np.asarray(q, 'f4') / 255 - .5); amp *= .6
    return z * k
def worn(im, amount=.35, seed=0):
    a = np.asarray(im, 'f4'); h, w = a.shape[:2]; z = cloud(w, h, 300)[..., None]; s = cloud(w, h, 40)[..., None]
    return Image.fromarray(np.clip(a * (1 + amount * z + amount * .4 * s), 0, 255).astype('u1'))
def put(name, im, x, y): A.paste(im, (x, y)); cells[name] = [x / W, y / W, (x + im.width) / W, (y + im.height) / W]
def text(d, s, cx, cy, size, fill, vertical=False, gap=1.0, img=None):
    f = F(size); n = len(s)
    for i, ch in enumerate(s):
        x, y = (cx, cy + (i - (n - 1) / 2) * size * gap) if vertical else (cx + (i - (n - 1) / 2) * size * gap, cy)
        d.text((x, y), ch, font=f, fill=fill, anchor='mm', stroke_width=max(0, size // 50), stroke_fill=fill)
def board(name, s, x, y, ground, ink, edge, w=512, h=192):
    im = Image.new('RGB', (w * 2, h * 2), edge); d = ImageDraw.Draw(im); g = np.zeros((h * 2, w * 2, 3), 'f4')
    d.rectangle([20, 20, w * 2 - 20, h * 2 - 20], fill=tuple(int(v * .5) for v in edge)); d.rectangle([34, 34, w * 2 - 34, h * 2 - 34], fill=ground)
    size = int(min(h * 1.34, (w * 2 - 130) / len(s))); sh = Image.new('L', im.size, 0); ds = ImageDraw.Draw(sh); text(ds, s, w + 4, h + 6, size, 255); im.paste(tuple(int(v * .35) for v in ground), mask=sh.filter(ImageFilter.GaussianBlur(5)))
    lit = Image.new('L', im.size, 0); text(ImageDraw.Draw(lit), s, w, h, size, 255); im.paste(tuple(int(v * .6) for v in ink), mask=lit); im.paste(ink, mask=ImageChops.offset(lit, -2, -3).filter(ImageFilter.MinFilter(3)))
    put(name, worn(im.resize((w, h), 1), .22), x, y)
gold, black, blue, red, green, wood = (226, 178, 84), (24, 22, 22), (22, 44, 74), (112, 28, 20), (30, 66, 52), (150, 116, 76)
B = [[('fan', '豐樂樓', blue, gold, (150, 40, 26)), ('gate', '東水門', black, gold, (120, 36, 24)), ('sun', '孫羊正店', (120, 30, 20), gold, (60, 70, 50)), ('stage', '蓮花棚', green, gold, (130, 44, 28))],
     [('rain', '聽雨軒', wood, (38, 52, 44), (84, 60, 38)), ('temple', '開寶寺', blue, gold, (118, 80, 36)), ('incense', '劉家香鋪', (52, 34, 24), (222, 196, 140), (84, 52, 30)), ('silk', '王家羅錦', (30, 48, 66), (226, 214, 180), (92, 60, 36))],
     [('doctor', '趙太丞家', (168, 146, 106), (28, 24, 22), (76, 50, 30)), ('inn', '十千脚店', (104, 36, 22), (236, 214, 160), (60, 40, 28)), ('lodge', '久住王員外家', (170, 150, 112), (30, 26, 24), (80, 54, 34)), ('drink', '香飲子', (186, 164, 120), (110, 26, 18), (88, 60, 36))],
     [('tea', '張家茶坊', (36, 58, 44), (230, 214, 168), (90, 62, 38)), ('breeze', '清風樓', black, (220, 184, 104), (110, 52, 30)), ('pie', '曹婆婆肉餅', (176, 150, 104), (96, 24, 16), (86, 56, 32)), ('herbs', '潘家藥鋪', (60, 40, 28), (226, 200, 146), (96, 64, 38))]]
for r, row in enumerate(B):
    for c, b in enumerate(row): board(b[0], b[1], c * 512, r * 192, *b[2:])
def flag(name, s, x, ground, ink, stripes=None, y=768, w=170, h=512):
    im = Image.new('RGB', (w * 2, h * 2), ground); d = ImageDraw.Draw(im)
    if stripes:
        for i, c in enumerate(stripes): d.rectangle([w * 2 * i / len(stripes), 0, w * 2 * (i + 1) / len(stripes), h * 2], fill=c)
    size = int(min(w * 1.45, (h * 2 - 120) / len(s) / 1.02)); text(d, s, w, h, size, ink, True, 1.02); d.rectangle([0, 0, w * 2, 26], fill=tuple(int(v * .6) for v in ground))
    im = im.resize((w, h), 1); a = np.asarray(im, 'f4'); xx = np.arange(w)[None, :, None]; yy = np.arange(h)[:, None, None]; a = a * (1 + .05 * np.sin(xx * 2.1) * np.sin(yy * 2.1)); put(name, worn(Image.fromarray(np.clip(a, 0, 255).astype('u1')), .25), x, y)
ivory, indigo, tea = (222, 208, 172), (38, 62, 92), (104, 88, 40)
for i, f in enumerate([('newwine', '新酒', (226, 214, 184), (20, 26, 40), [(74, 116, 156), (226, 214, 184), (74, 116, 156)]), ('wine', '酒', (178, 44, 28), (240, 222, 176)), ('small', '小酒', (228, 216, 186), (20, 26, 40), [(228, 216, 186), (96, 136, 168), (228, 216, 186)]), ('teaflag', '茶', (56, 86, 56), (238, 226, 188)),
    ('incenseflag', '劉家上色沈檀揀香', (110, 74, 40), (242, 226, 184)), ('silkflag', '王家羅錦匹帛鋪', (40, 58, 88), (238, 222, 180)), ('oracle', '神課', ivory, black), ('fate', '看命', ivory, black), ('doubt', '決疑', ivory, black), ('pawn', '解', ivory, (130, 28, 20)), ('medicine', '藥', (228, 212, 172), (36, 62, 46)), ('cool', '香飲子', (196, 160, 70), (110, 26, 18))]): flag(f[0], f[1], i * 170, f[2], f[3], f[4] if len(f) > 4 else None)
# ink landscapes on silk
def ridge(n, rough):
    y = np.zeros(n); 
    for o in range(1, 8): y += np.interp(np.arange(n), np.linspace(0, n, 2 ** o + 2), rng.normal(size=2 ** o + 2)) / 2 ** (o * rough)
    return y
def scroll(name, x, y, w, h, season):
    base = np.array([206, 186, 144], 'f4'); a = np.ones((h, w, 3), 'f4') * base; Y = np.arange(h)[:, None]
    for k in range(6):
        top = h * (.16 + .12 * k) - ridge(w, .9) * h * .085 - (np.exp(-((np.arange(w) / w - (.35 if k % 2 else .62)) / .17) ** 2)) * h * (.13 if k < 5 else .02)
        d = Y - top[None]; m = (d > 0); ink = np.clip(1 - d / (h * .2), 0, 1) ** 1.6 * (.25 + .11 * k); tex = np.clip(cloud(w, h, 60) * 1.3 + .5, 0, 1); edge = np.exp(-(d / 3.0) ** 2) * (.2 + .1 * k)
        dark = np.array([52, 58, 52] if k % 2 else [60, 54, 44], 'f4'); al = (np.clip(ink * (.45 + .9 * tex) * m + edge, 0, .92))[..., None]; a = a * (1 - al) + dark * al
        if season and k in (1, 3): g = (np.clip(1 - d / (h * .12), 0, 1) * m * .3)[..., None]; a = a * (1 - g) + np.array([52, 116, 104], 'f4') * g
    im = Image.fromarray(np.clip(a, 0, 255).astype('u1')); d = ImageDraw.Draw(im)
    for t in range(9):
        tx, ty = random.uniform(.1, .9) * w, random.uniform(.72, .95) * h
        for b in range(26): r = random.uniform(2, 7) * w / 256; px, py = tx + random.gauss(0, 13 * w / 256), ty - 18 * w / 256 - abs(random.gauss(0, 18 * w / 256)); d.ellipse([px - r, py - r * .5, px + r, py + r * .5], fill=(40, 48, 38))
        d.line([tx, ty, tx + 3, ty - 26 * w / 256], fill=(38, 32, 26), width=3)
    d.rectangle([w * .86, h * .07, w * .93, h * .07 + w * .07], fill=(150, 34, 24)); put(name, worn(im, .15), x, y)
scroll('scroll1', 0, 1280, 256, 640, 0); scroll('scroll2', 256, 1280, 256, 640, 1); scroll('screen', 512, 1280, 768, 480, 1); scroll('backcloth', 1280, 1280, 768, 480, 0)
# woven patterns: diamonds, flowers, water
def weave(name, x, c0, c1, c2, kind):
    n = 160; im = Image.new('RGB', (n * 4, n * 4), c0); d = ImageDraw.Draw(im); q = n
    for i in range(-1, 5):
        for j in range(-1, 5):
            cx, cy = (i + (j % 2) * .5) * q, j * q
            if kind == 0: d.polygon([(cx, cy - 62), (cx + 62, cy), (cx, cy + 62), (cx - 62, cy)], outline=c1, width=12); d.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=c2)
            elif kind == 1:
                for p in range(5): t = p * 1.2566; d.ellipse([cx + 30 * math.cos(t) - 24, cy + 30 * math.sin(t) - 24, cx + 30 * math.cos(t) + 24, cy + 30 * math.sin(t) + 24], fill=c1)
                d.ellipse([cx - 14, cy - 14, cx + 14, cy + 14], fill=c2)
            else:
                for r in (70, 48, 26): d.arc([cx - r, cy - r, cx + r, cy + r], 180, 360, fill=c1 if r != 48 else c2, width=10)
    put(name, im.resize((n, n), 1), x, 1760)
for i, w in enumerate([((150, 40, 30), (222, 170, 80), (240, 220, 170), 0), ((52, 92, 84), (226, 206, 160), (170, 52, 40), 1), ((40, 60, 96), (196, 206, 200), (110, 150, 160), 2), ((206, 170, 92), (150, 52, 32), (60, 90, 70), 1), ((116, 64, 84), (222, 190, 170), (232, 200, 110), 0)]): weave(f'weave{i}', 512 + i * 160, *w)
# painted beams: scallops in green, blue and white, as the Song building manual shows
def frieze(name, y, a, b, c):
    w, h = 736, 128; im = Image.new('RGB', (w * 2, h * 2), a); d = ImageDraw.Draw(im)
    for i in range(9):
        cx = (i + .5) * w * 2 / 9; 
        for r, col in ((92, (228, 216, 186)), (80, b), (56, (208, 190, 150)), (44, c), (18, (226, 186, 96))): d.polygon([(cx - r * .95, h), (cx - r * .4, h - r), (cx, h - r * 1.15), (cx + r * .4, h - r), (cx + r * .95, h), (cx + r * .4, h + r), (cx, h + r * 1.15), (cx - r * .4, h + r)], fill=col)
    for yy in (0, h * 2 - 20): d.rectangle([0, yy, w * 2, yy + 20], fill=(198, 164, 92))
    put(name, worn(im.resize((w, h), 1), .3), 1312, y)
frieze('frieze1', 1760, (36, 74, 62), (40, 72, 104), (128, 40, 28)); frieze('frieze2', 1888, (130, 44, 28), (44, 96, 78), (34, 58, 92))
A.save(out + '/signs.webp', quality=88, method=6); json.dump(cells, open(out + '/signs.json', 'w'))

# ---- leaves, drawn at double size. Cells of 512 x 1024 or 512 x 512
L = Image.new('RGBA', (4096, 2048), (0, 0, 0, 0)); D = ImageDraw.Draw(L)
def leaf(x, y, a, l, w, c):
    ca, sa = math.cos(a), math.sin(a); pts = [(x + ca * l * t - sa * w * s * math.sin(math.pi * min(1, t ** .8)), y + sa * l * t + ca * w * s * math.sin(math.pi * min(1, t ** .8))) for s, ts in ((1, (0, .2, .4, .6, .8, 1)), (-1, (.8, .6, .4, .2))) for t in ts]
    D.polygon(pts, fill=c + (255,)); D.line([x, y, x + ca * l * .9, y + sa * l * .9], fill=tuple(int(v * 1.18) for v in c) + (255,), width=max(1, int(w * .3)))
def vary(c, k=.22): m = random.uniform(1 - k, 1 + k); return tuple(int(min(255, v * m * random.uniform(.95, 1.05))) for v in c)
def strand(x0, w, n, col, ll, lw):                                   # hanging willow: grows from the top down
    for s in range(n):
        x = x0 + w * (s + .5) / n + random.uniform(-14, 14); y = 6; ph = random.uniform(0, 6); pts = []; end = random.uniform(1500, 2030)
        while y < end: pts.append((x + 14 * math.sin(y / 210 + ph), y)); y += 12
        D.line(pts, fill=(112, 116, 56, 255), width=6)
        for i, (px, py) in enumerate(pts):
            if i % 2:
                for side in (-1, 1): leaf(px, py, math.pi / 2 + side * random.uniform(.25, .7), random.uniform(.7, 1.2) * ll, lw, vary(col))
strand(0, 512, 5, (150, 170, 62), 74, 9); strand(512, 512, 4, (124, 152, 54), 82, 10)
def twig(cx, cy, r, make, n):
    for i in range(n): a = random.uniform(0, 6.283); q = r * math.sqrt(random.random()); make(cx + q * math.cos(a), cy + q * math.sin(a), a, q / r)
def branches(cx, cy, r, c, n=7):
    for i in range(n): a = i * 6.283 / n + random.uniform(-.3, .3); D.line([cx, cy, cx + r * .9 * math.cos(a), cy + r * .9 * math.sin(a)], fill=c + (255,), width=9)
def flower(col, core):
    def f(x, y, a, q):
        s = random.uniform(20, 32); c = vary(col, .07); t = random.uniform(0, 1.2)
        for p in range(5): g = t + p * 1.2566; D.ellipse([x + s * .6 * math.cos(g) - s * .5, y + s * .6 * math.sin(g) - s * .5, x + s * .6 * math.cos(g) + s * .5, y + s * .6 * math.sin(g) + s * .5], fill=c + (255,))
        D.ellipse([x - s * .22, y - s * .22, x + s * .22, y + s * .22], fill=core + (255,))
    return f
branches(1536, 512, 470, (70, 50, 42), 9); twig(1536, 512, 450, flower((248, 196, 206), (196, 84, 104)), 230)                       # peach blossom
branches(2560, 512, 470, (74, 60, 46), 9); twig(2560, 512, 430, lambda x, y, a, q: leaf(x, y, a + random.uniform(-.6, .6), random.uniform(56, 88), 18, vary((104, 136, 54))), 460)
for i in range(70):                                                    # pine needles in flat tufts
    a = random.uniform(0, 6.283); q = 400 * math.sqrt(random.random()); x, y = 3584 + q * math.cos(a), 512 + q * math.sin(a) * .8; c = vary((60, 96, 58), .25)
    for k in range(40): g = random.uniform(0, 6.283); l = random.uniform(56, 96); D.line([x, y, x + l * math.cos(g), y + l * math.sin(g)], fill=vary(c, .18) + (255,), width=5)
twig(1536, 1536, 440, lambda x, y, a, q: leaf(x, y, a, random.uniform(40, 62), 13, vary((78, 112, 54))), 900)                       # clipped shrub
for i in range(9):                                                     # bamboo spray
    x, y = 2304 + random.uniform(-60, 60), 1050 + i * 88
    D.line([2304, 1024, x, y], fill=(120, 140, 70, 255), width=5)
    for k in range(9): leaf(x, y, math.pi / 2 + random.uniform(-1.1, 1.1), random.uniform(110, 185), 13, vary((110, 150, 62)))
def blades(x0, w, n, h, col, bw, heads=False):
    for i in range(n):
        x = x0 + random.uniform(.18, .82) * w; l = h * random.uniform(.45, 1); b = random.uniform(-.16, .16) * w; c = vary(col); last = None
        for t in range(13):
            q = t / 12; p = (x + b * q * q, 2046 - l * q)
            if last: D.line([last, p], fill=tuple(int(v * (.5 + .55 * q)) for v in c) + (255,), width=max(3, int(bw * (1 - q) + 2)))
            last = p
        if heads and i % 3 == 0:
            for k in range(26): D.line([last[0], last[1] + k * 6, last[0] + random.uniform(-14, 22), last[1] + k * 6 - 24], fill=vary((178, 152, 110)) + (255,), width=4)
blades(2560, 512, 80, 700, (118, 142, 56), 12); blades(3072, 512, 40, 960, (118, 128, 62), 15, True)
D.ellipse([3600, 1040, 4080, 1520], fill=(80, 124, 66, 255))
for i in range(18): a = i * 6.283 / 18; D.line([3840, 1280, 3840 + 228 * math.cos(a), 1280 + 228 * math.sin(a)], fill=(126, 156, 96, 255), width=5)
twig(3840, 1792, 235, lambda x, y, a, q: D.ellipse([x - 11, y - 7, x + 11, y + 7], fill=vary((244, 200, 208), .1) + (255,)), 60)
L = L.resize((2048, 1024), 1); a = np.asarray(L, 'f4'); rgb, al = a[..., :3] * (a[..., 3:] / 255), a[..., 3] / 255                  # carry the colour outwards, so far pictures get no dark seams
acc, wt = rgb.copy(), al.copy()
for r in (2, 5, 12, 30, 80):
    k = Image.fromarray((np.clip(wt, 0, 1) * 255).astype('u1')).filter(ImageFilter.GaussianBlur(r)); w2 = np.asarray(k, 'f4') / 255 + 1e-4
    c2 = np.dstack([np.asarray(Image.fromarray(np.clip(rgb[..., i], 0, 255).astype('u1')).filter(ImageFilter.GaussianBlur(r)), 'f4') for i in range(3)]) / (np.asarray(Image.fromarray((al * 255).astype('u1')).filter(ImageFilter.GaussianBlur(r)), 'f4') / 255 + 1e-3)[..., None]
    m = np.clip(1 - wt, 0, 1) * np.clip(np.asarray(Image.fromarray((al * 255).astype('u1')).filter(ImageFilter.GaussianBlur(r)), 'f4') / 255 * 6, 0, 1); acc += c2 * m[..., None]; wt += m
res = np.dstack([np.clip(acc / np.maximum(wt, .01)[..., None], 0, 255), al * 255]).astype('u1')
Image.fromarray(res, 'RGBA').save(out + '/leaves.webp', quality=86, method=6, exact=True, alpha_quality=80)
