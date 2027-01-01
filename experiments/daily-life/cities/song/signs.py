"""The signs of the new quarters of the living Song city, put below those of experiments/song-dynasty/art. signs.py FONT SONG_ART OUT
The font is Yuji Boku (SIL Open Font License, github.com/google/fonts). Names from Dongjing menghua lu (chapters 2 and 3); the boards themselves are made up. Written from right to left would be right for the time; the old signs go from left to right, so these do too."""
import sys, json, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
font, art, out = sys.argv[1:4]; rng = np.random.default_rng(11); F = lambda s: ImageFont.truetype(font, s)
was = Image.open(art + '/signs.webp').convert('RGB'); W, H0 = was.size; H = H0 + 1280; A = Image.new('RGB', (W, H), (90, 80, 66)); A.paste(was, (0, 0)); cells = {k: [v[0], v[1] * H0 / H, v[2], v[3] * H0 / H] for k, v in json.load(open(art + '/signs.json')).items()}
have = lambda ch: F(60).getmask(ch).getbbox() != F(60).getmask('\uffff').getbbox() or bytes(F(60).getmask(ch)) != bytes(F(60).getmask('\uffff'))
def cloud(w, h, cell):
    z = np.zeros((h, w), 'f4'); amp = 1
    for o in range(5):
        n = max(2, int(max(w, h) / cell * 2 ** o)); q = Image.fromarray((rng.random((max(2, n * h // max(w, h) + 1), max(2, n * w // max(w, h) + 1))) * 255).astype('u1')).resize((w, h), 3); z += amp * (np.asarray(q, 'f4') / 255 - .5); amp *= .6
    return z
def worn(im, k):
    a = np.asarray(im, 'f4'); h, w = a.shape[:2]; return Image.fromarray(np.clip(a * (1 + k * cloud(w, h, 300)[..., None] + k * .4 * cloud(w, h, 40)[..., None]), 0, 255).astype('u1'))
def put(name, im, x, y): A.paste(im, (x, y)); cells[name] = [x / W, y / H, (x + im.width) / W, (y + im.height) / H]
def text(d, s, cx, cy, size, fill, vertical=False, gap=1.0):
    f = F(size); n = len(s)
    for i, ch in enumerate(s):
        if not have(ch): raise SystemExit('the font has no ' + ch + ' in ' + s)
        x, y = (cx, cy + (i - (n - 1) / 2) * size * gap) if vertical else (cx + (i - (n - 1) / 2) * size * gap, cy); d.text((x, y), ch, font=f, fill=fill, anchor='mm', stroke_width=max(0, size // 50), stroke_fill=fill)
def board(name, s, x, y, ground, ink, edge, w=512, h=192):
    im = Image.new('RGB', (w * 2, h * 2), edge); d = ImageDraw.Draw(im); d.rectangle([20, 20, w * 2 - 20, h * 2 - 20], fill=tuple(int(v * .5) for v in edge)); d.rectangle([34, 34, w * 2 - 34, h * 2 - 34], fill=ground); rows = [s] if len(s) < 7 else [s[:len(s) // 2], s[len(s) // 2:]]; size = int(min(h * 1.34 / len(rows), (w * 2 - 130) / len(rows[-1]))); lit = Image.new('L', im.size, 0); dl = ImageDraw.Draw(lit)
    for i, r in enumerate(rows): text(dl, r, w, h + (i - (len(rows) - 1) / 2) * size * 1.02, size, 255)
    im.paste(tuple(int(v * .35) for v in ground), mask=ImageChops.offset(lit, 4, 6).filter(ImageFilter.GaussianBlur(5))); im.paste(tuple(int(v * .6) for v in ink), mask=lit); im.paste(ink, mask=ImageChops.offset(lit, -2, -3).filter(ImageFilter.MinFilter(3))); put(name, worn(im.resize((w, h), 1), .22), x, y)
gold, black, blue = (226, 178, 84), (24, 22, 22), (22, 44, 74)
B = [('granary', '元豐倉', black, (214, 204, 176), (96, 70, 44)), ('customs', '商税院', (150, 122, 82), black, (70, 48, 30)), ('great', '大相國寺', (112, 26, 20), gold, (40, 84, 66)), ('zhou', '乳酪張家', (188, 164, 120), (30, 26, 24), (84, 56, 34)),
     ('south', '金家南食', (34, 62, 50), (232, 216, 172), (92, 64, 38)), ('pool', '金明池', blue, gold, (132, 40, 28)), ('doctorDu', '杜金鉤家', black, gold, (110, 34, 24)), ('child', '柏郎中家醫小兒', (174, 152, 110), (34, 26, 22), (78, 52, 32)),
     ('teeth', '山水李家口齒咽喉藥', (60, 42, 30), (226, 204, 152), (94, 62, 36)), ('granny', '醜婆婆藥鋪', (92, 30, 22), (236, 212, 158), (58, 40, 28)), ('single', '曹家獨勝元', (180, 158, 116), (104, 26, 18), (80, 54, 34)), ('birth', '大鞋任家産科', (40, 54, 76), (230, 218, 186), (90, 62, 38)),
     ('gold', '唐家金銀鋪', (30, 26, 24), (206, 188, 142), (52, 40, 32)), ('lacquer', '溫州漆器鋪', (120, 28, 20), (238, 206, 130), (30, 26, 24))]
for i, b in enumerate(B): board(b[0], b[1], (i % 4) * 512, H0 + (i // 4) * 192, *b[2:])
def flag(name, s, x, ground, ink, w=170, h=512):
    im = Image.new('RGB', (w * 2, h * 2), ground); d = ImageDraw.Draw(im); text(d, s, w, h, int(min(w * 1.45, (h * 2 - 120) / len(s) / 1.02)), ink, True, 1.02); d.rectangle([0, 0, w * 2, 26], fill=tuple(int(v * .6) for v in ground)); im = im.resize((w, h), 1); a = np.asarray(im, 'f4'); xx = np.arange(w)[None, :, None]; yy = np.arange(h)[:, None, None]; put(name, worn(Image.fromarray(np.clip(a * (1 + .05 * np.sin(xx * 2.1) * np.sin(yy * 2.1)), 0, 255).astype('u1')), .25), x, H0 + 768)
for i, f in enumerate([('granary', '倉', (40, 38, 36), (226, 212, 172)), ('rice', '飯', (222, 206, 168), (34, 28, 24)), ('dye', '染', (52, 72, 110), (236, 226, 196)), ('south', '南食', (44, 88, 66), (238, 228, 190)), ('doctor', '醫', (226, 214, 180), (120, 30, 22)), ('lamp', '燈', (176, 50, 30), (244, 222, 160))]): flag('flag_' + f[0], f[1], i * 170, f[2], f[3])
A.save(out + '/signs.webp', quality=88, method=6); json.dump(cells, open(out + '/signs.json', 'w')); print(A.size, len(cells))
