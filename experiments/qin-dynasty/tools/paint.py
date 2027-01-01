"""Paints everything in the Qin city that carries a picture or a character, into one sheet. python3 paint.py SEAL.ttf OUT
OUT/{fine,small}/paint.webp, and paint.js beside the code: where each picture lies (x, y, w, h as parts of the sheet).
The characters are small seal script: outlines traced from the Shuowen Jiezi (Kaiyuan Small Seal Font, SIL OFL 1.1), kept in seal.json."""
import sys, os, re, math, json, random, numpy as np, cv2, skia
HERE = os.path.dirname(os.path.abspath(__file__)); FACE = skia.Typeface.MakeFromFile(sys.argv[1]); OUT = sys.argv[2]; N = 4096; R = random.Random(221); GL = json.load(open(HERE + '/seal.json'))
K = lambda h: skia.Color(int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16)); RED, CRIM, BLK, INK, WHT, OCH, GRN, BLU, BONE, BRZ = map(K, ('#a63a26', '#7a2018', '#1a1615', '#241c18', '#ddd2b8', '#b98a45', '#4f6b52', '#4c6478', '#cbb58a', '#8b7440'))
def P(c, w=0, a=255): p = skia.Paint(AntiAlias=True, Color=c, Style=skia.Paint.kStroke_Style if w else skia.Paint.kFill_Style, StrokeWidth=w, StrokeCap=skia.Paint.kRound_Cap, StrokeJoin=skia.Paint.kRound_Join); p.setAlpha(a); return p
cells = []; C = None
class cell:
    def __init__(s, n, w, h, bg): s.n, s.w, s.h, s.bg = n, w, h, bg
    def __enter__(s): global C; s.r = skia.PictureRecorder(); C = s.r.beginRecording(skia.Rect.MakeWH(s.w + 16, s.h + 16)); C.drawColor(s.bg); C.translate(8, 8); return s.w, s.h
    def __exit__(s, *a): cells.append((s.n, s.w, s.h, s.r.finishRecordingAsPicture()))
FIX = dict(zip('傳鐵廄盡諸號詔狀綰則維稱討亂動極義經時滅強關織醫樓東閭錢兩書為學獄國門庫會', '传铁厩尽诸号诏状绾则维称讨乱动极义经时灭强关织医楼东闾钱两书为学狱国门库会'))
PATHS = {}
def outline(d):
    p = skia.Path(); x = y = 0.
    for c, a in re.findall(r'([MLHVCQZ])([^MLHVCQZ]*)', d):
        v = [float(q) for q in re.findall(r'-?\d*\.?\d+', a)]
        if c == 'Z': p.close(); continue
        n = dict(M=2, L=2, H=1, V=1, C=6, Q=4)[c]
        for i in range(0, len(v), n):
            q = v[i:i + n]
            if c == 'H': x = q[0]; p.lineTo(x, y); continue
            if c == 'V': y = q[0]; p.lineTo(x, y); continue
            (p.moveTo if c == 'M' and i == 0 else p.lineTo if c in 'ML' else p.cubicTo if c == 'C' else p.quadTo)(*q); x, y = q[-2:]
    return p
def glyph(ch):
    if ch not in PATHS:
        if ch in GL: p = outline(' '.join(re.findall(r' d="([^"]+)"', GL[ch])))
        else: f = skia.Font(FACE, 1000); g = f.unicharToGlyph(ord(ch)) or f.unicharToGlyph(ord(FIX.get(ch, ch))); assert g, ch; p = f.getPath(g)
        PATHS[ch] = p
    return PATHS[ch]
def char(ch, cx, cy, s, c, tall=1.12, fat=.02, a=255):
    p = glyph(ch); b = p.computeTightBounds(); k = s / max(b.height() / tall, b.width()); C.save(); C.translate(cx, cy); C.scale(k, k * 1.0); C.translate(-b.centerX(), -b.centerY()); C.drawPath(p, P(c, 0, a))
    if fat: C.drawPath(p, P(c, fat * 1000 if b.width() > 40 else 1, a))
    C.restore()
def words(t, w, h, c, down=False, s=None, fat=.02):
    n = len(t); s = s or (min(w * .74, h / n * .8) if down else min(h * .66, w / n * .74))
    for i, ch in enumerate(t): char(ch, *((w / 2, h * (i + .5) / n) if down else (w * (n - i - .5) / n, h / 2)), s, c, fat=fat)       # written from right to left
def line(pts, c, w, close=False, smooth=True):
    p = skia.Path(); n = len(pts); p.moveTo(*pts[0]); g = (lambda i: pts[i % n]) if close else (lambda i: pts[max(0, min(n - 1, i))])
    for i in range(n if close else n - 1):
        if smooth: a, b, d, e = g(i - 1), g(i), g(i + 1), g(i + 2); p.cubicTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, *d)
        else: p.lineTo(*g(i + 1))
    if close: p.close()
    C.drawPath(p, P(c, w))
poly = lambda pts, c, smooth=False: line(pts, c, 0, True, smooth); box = lambda x, y, w, h, c, s=0: C.drawRect(skia.Rect.MakeXYWH(x, y, w, h), P(c, s)); disc = lambda x, y, r, c, w=0: C.drawCircle(x, y, r, P(c, w))
def curl(x, y, r, c, w, turns=1.4, f=1, a0=0.): line([(x + r * (1 - i / 30) ** .8 * math.cos(a0 + f * i / 30 * turns * 6.283), y + r * (1 - i / 30) ** .8 * math.sin(a0 + f * i / 30 * turns * 6.283)) for i in range(30)], c, w)
def frame(w, h, c, s, e=0): box(e + s / 2, e + s / 2, w - s - 2 * e, h - s - 2 * e, c, s)
# ---- boards with the names of places: black lacquer, characters in red or white
for n, t, c, bg in (('gate', '郡門', WHT, BLK), ('hall', '郡府', RED, BLK), ('armoury', '武庫', WHT, CRIM), ('post', '傳舍', WHT, BLK), ('wharf', '津關', WHT, BLK), ('school', '學室', BLK, BONE), ('mint', '金布', WHT, CRIM), ('craft', '工官', WHT, BLK), ('measure', '市亭', WHT, CRIM), ('stable', '廄', WHT, BLK), ('granary', '倉', BLK, BONE), ('jail', '獄', WHT, BLK), ('garrison', '戎', WHT, CRIM), ('wine', '酒', RED, BONE), ('lacquer', '漆', RED, BLK), ('iron', '鐵', WHT, BLK), ('weaver', '織', BLK, BONE), ('potter', '陶', BLK, BONE), ('healer', '醫', BLK, BONE), ('butcher', '屠', RED, BONE), ('ward', '里門', WHT, BLK)):
    one = len(t) == 1
    with cell('sign ' + n, 190 if one else 340, 200, bg) as (w, h): frame(w, h, RED if bg == BLK else BLK, 7, 5); words(t, w, h * 1.0, c, s=h * .6)
EDICT = '廿六年皇帝盡并兼天下諸侯黔首大安立號為皇帝乃詔丞相狀綰法度量則不壹歉疑者皆明壹之'
STONE = '皇帝立國維初在昔嗣世稱王討伐亂逆威動四極武義直方戎臣奉詔經時不久滅六暴強廿有六年'
def text(t, w, h, cols, c, s, fat=.012, m=.06, a=255):
    rows = math.ceil(len(t) / cols)
    for i, ch in enumerate(t):
        if ch in GL or ch not in '有': char(ch, w * (m + (1 - 2 * m) * (cols - 1 - i // rows + .5) / cols), h * (m + (1 - 2 * m) * (i % rows + .5) / rows), s, c, fat=fat, a=a)
with cell('edict', 460, 300, K('#6f5c34')) as (w, h): frame(w, h, K('#8d7746'), 6, 4); [C.save(), C.translate(2, 2)]; text(EDICT, w, h, 8, K('#a8925c'), 42); C.restore(); text(EDICT, w, h, 8, K('#2b2314'), 42)
with cell('stone', 420, 760, K('#87827a')) as (w, h):
    for _ in range(700): disc(R.uniform(0, w), R.uniform(0, h), R.uniform(1, 9), K(R.choice(['#7d786f', '#918c83', '#6f6a62', '#9a958b'])))
    for i in range(1, 6): box(w * (.05 + .9 * i / 6) - 1, h * .04, 2, h * .92, K('#6d685f'))
    text(STONE.replace('有', ''), w, h, 6, K('#5a554d'), 62, a=255); C.save(); C.translate(2, 2); text(STONE.replace('有', ''), w, h, 6, K('#b9b4a8'), 62, a=90); C.restore()
# ---- bamboo and wood to write on: this is a world without paper
def strip(x, y, w, h, t, s): box(x, y, w, h, K(R.choice(['#c2a166', '#b8965a', '#ccad74', '#bf9f69']))); box(x, y, w * .12, h, K('#a5854c')); [char(ch, x + w * .52, y + h * (.05 + .9 * (i + .5) / len(t)), s, INK, fat=.008) for i, ch in enumerate(t)]
POOL = '廿六年里門守令吏倉禾金布田律工官市亭木水二三四大不丞書到東西南北半錢安內史伐稱者則為者皆以'
POOL = ''.join(c for c in POOL if c in GL)
def some(n): return [R.choice(POOL) for _ in range(n)]
with cell('slips', 620, 360, K('#4b3a22')) as (w, h):
    for i in range(26): strip(i * w / 26 + 1, 2, w / 26 - 2.5, h - 4, some(R.choice([12, 14, 15, 9])), 17)
    for y in (.09, .5, .91): line([(x, h * y + 2 * math.sin(x * .13)) for x in range(0, w + 9, 12)], K('#2f2214'), 4)
with cell('slips worn', 420, 300, K('#3f301d')) as (w, h):
    for i in range(16): strip(i * w / 16 + 1, R.uniform(0, 8), w / 16 - 3, h - 10, some(R.choice([8, 11, 5])), 18)
    for y in (.2, .8): line([(0, h * y), (w, h * y)], K('#2f2214'), 4)
with cell('tablet', 130, 380, K('#b8955a')) as (w, h):
    [line([(x, 0), (x + 5, h)], K('#a98548'), 2) for x in range(8, w, 19)]; box(0, 0, w, 44, BLK); text(some(24), w, h * .86, 3, INK, 27); 
with cell('tally', 190, 420, K('#b28f56')) as (w, h):
    for j in range(5): box(0, j * h / 5, w, 2, INK); [char(ch, w * (.8 - .3 * k), (j + .5) * h / 5, 40, INK, fat=.01) for k, ch in enumerate(some(3))]
with cell('map', 700, 520, K('#c4ad7c')) as (w, h):                                                              # rivers, wards and roads with names, as on the wooden maps of Fangmatan
    for k in range(7):
        x, y, a = R.uniform(0, w), -10., 1.5; pts = [(x, y)]
        while y < h + 20: a += R.uniform(-.5, .5); a = max(.7, min(2.4, a)); x += 42 * math.cos(a); y += 42 * math.sin(a); pts.append((x, y))
        line(pts, K('#3a3a3a'), 7 - k * .6)
        for q in pts[2::3]: line([q, (q[0] + R.choice([-1, 1]) * 60, q[1] - 45), (q[0] + R.choice([-1, 1]) * 120, q[1] - 70)], K('#4a453c'), 3)
    for _ in range(17): x, y = R.uniform(40, w - 40), R.uniform(35, h - 35); box(x - 25, y - 21, 50, 42, K('#c4ad7c')); box(x - 25, y - 21, 50, 42, INK, 3); char(R.choice(POOL), x, y, 30, CRIM, fat=.01)
    frame(w, h, INK, 6, 8)
# ---- painted walls: from the palace of Xianyang come teams of horses, plain lozenge bands, black and red on white
def horse(x, y, s, c, ph=0., tack=None):
    C.save(); C.translate(x, y); C.scale(s, s)
    poly([(-46, -52), (-20, -58), (12, -55), (30, -64), (44, -88), (54, -97), (61, -92), (70, -80), (79, -70), (76, -62), (64, -66), (56, -68), (48, -52), (40, -38), (18, -30), (-14, -31), (-34, -26), (-50, -34)], c, True); poly([(53, -95), (57, -106), (61, -92)], c); line([(-46, -50), (-62, -44), (-74, -24)], c, 7); line([(28, -62), (40, -86), (50, -98)], c, 8)
    for k, (hx, hy) in enumerate(((36, -38), (28, -34), (-34, -36), (-42, -36))): a = math.sin(ph + k * 2.1) * .75; kx, ky = hx + 21 * math.sin(a), hy + 19; b = a - .8 * (k > 1) + .5 * (k < 2); line([(hx, hy), (kx, ky)], c, 9); line([(kx, ky), (kx + 20 * math.sin(b), ky + 18)], c, 5)
    if tack: line([(30, -62), (34, -44), (30, -30)], tack, 4); line([(75, -68), (54, -90)], tack, 2.5); line([(60, -70), (20, -60), (-60, -50)], tack, 2)
    C.restore()
def chariot(x, y, s, cs, roof=True):
    for i, c in enumerate(cs): horse(x + s * (92 + i * 16), y - s * i * 5, s, c, i * 1.3, RED if c == BLK else BLK)
    C.save(); C.translate(x, y); C.scale(s, s); line([(0, -28), (60, -36), (105, -62)], INK, 4); disc(0, -22, 22, INK, 4); [line([(0, -22), (22 * math.cos(a * .5236), -22 + 22 * math.sin(a * .5236))], INK, 1.5) for a in range(12)]; disc(0, -22, 5, RED); poly([(-26, -32), (24, -32), (28, -54), (-24, -54)], CRIM); line([(-24, -54), (28, -54)], INK, 4)
    if roof: line([(0, -50), (0, -104)], INK, 3); poly([(-44, -98), (-20, -110), (0, -114), (20, -110), (44, -98), (0, -102)], INK, True)
    disc(4, -76, 7, K('#c79a72')); poly([(-6, -52), (-2, -70), (10, -70), (15, -52)], GRN); disc(7, -83, 4, INK); line([(12, -62), (60, -62)], INK, 1.5); C.restore()
def band(w, h, y, t, c1, c2):                                                                                       # a band of lozenges
    box(0, y, w, t, c1); s = t * 1.9; n = round(w / s); s = w / n
    for i in range(n):
        for k, c in ((.92, c2), (.6, c1), (.3, c2)): m = (i + .5) * s; poly([(m - s / 2 * k, y + t / 2), (m, y + t * (.5 - .5 * k)), (m + s / 2 * k, y + t / 2), (m, y + t * (.5 + .5 * k))], c)
with cell('mural chariots', 1500, 420, K('#d8ccb0')) as (w, h):
    band(w, h, 0, 46, BLK, RED); band(w, h, h - 46, 46, BLK, RED); box(0, h - 80, w, 5, OCH)
    chariot(120, h - 84, 1.75, (CRIM,) * 4); chariot(620, h - 84, 1.75, (BLK,) * 4); chariot(1110, h - 84, 1.75, (K('#8a6a3a'),) * 4)
    for x in (55, 545, 1040, 1465): line([(x, h - 82), (x, h - 230)], K('#5a4630'), 8); [poly([(x, h - 330 + k * 46), (x - 26 - k * 9, h - 250 + k * 40), (x + 26 + k * 9, h - 250 + k * 40)], GRN) for k in range(3)]
with cell('mural people', 1500, 420, K('#d8ccb0')) as (w, h):
    band(w, h, 0, 46, CRIM, OCH); band(w, h, h - 46, 46, CRIM, OCH)
    for i in range(15):
        x = 60 + i * 98; c = [BLK, CRIM, GRN, BLU, K('#7a5c86')][i * 2 % 5]; y = h - 52; f = 1 if i % 5 else -1; poly([(x - 40, y), (x - 22, y - 120), (x - 24, y - 178), (x + 20, y - 178), (x + 22, y - 120), (x + 36, y)], c, True); poly([(x - 38, y - 8), (x + 34, y - 8), (x + 36, y), (x - 40, y)], OCH); box(x - 23, y - 126, 46, 9, OCH); line([(x - 16, y - 165), (x + f * 34, y - 136), (x + f * 46, y - 148)], c, 26); disc(x + 1, y - 200, 19, K('#caa07a')); poly([(x - 20, y - 202), (x - 14, y - 224), (x + 16, y - 224), (x + 21, y - 204), (x + 4, y - 212)], INK, True); disc(x + 9, y - 230, 9, INK)
        if i % 3 == 0: line([(x + f * 50, y - 20), (x + f * 50, y - 280)], K('#4a2a1c'), 5); poly([(x + f * 50 - 6, y - 280), (x + f * 50, y - 312), (x + f * 50 + 6, y - 280)], BRZ)
with cell('mural house', 1100, 420, K('#d8ccb0')) as (w, h):
    band(w, h, 0, 40, BLK, RED); band(w, h, h - 40, 40, BLK, RED)
    for x, s in ((180, .8), (550, 1.25), (920, .8)): y = h - 44; poly([(x - 170 * s, y), (x - 150 * s, y - 60 * s), (x + 150 * s, y - 60 * s), (x + 170 * s, y)], OCH); [box(x + k * 56 * s - 5, y - 150 * s, 10, 90 * s, RED) for k in (-2, -1, 0, 1, 2)]; poly([(x - 170 * s, y - 145 * s), (x - 90 * s, y - 205 * s), (x + 90 * s, y - 205 * s), (x + 170 * s, y - 145 * s)], INK); disc(x, y - 218 * s, 8, RED)
for n, a, b in (('band red', BLK, RED), ('band black', CRIM, OCH), ('band white', K('#d8ccb0'), BLK)):
    with cell(n, 640, 92, a) as (w, h): band(w, h, 14, 64, a, b); box(0, 0, w, 7, b); box(0, h - 7, w, 7, b)
with cell('meander', 640, 92, CRIM) as (w, h):
    for i in range(7): x = i * w / 7; q = w / 7; line([(x, h * .8), (x, h * .2), (x + q * .75, h * .2), (x + q * .75, h * .62), (x + q * .32, h * .62), (x + q * .32, h * .42), (x + q * .55, h * .42)], OCH, 8, False, False); line([(x, h * .8), (x + q, h * .8), (x + q, h * .2)], OCH, 8, False, False)
def clouds(w, h, s, cs, lw):
    for j in range(int(h / s) + 2):
        for i in range(int(w / s / 1.6) + 2):
            x, y = (i + .5 * (j % 2)) * s * 1.6, j * s; c = cs[(i + j) % len(cs)]; f = 1 if (i + j) % 2 else -1; curl(x, y, s * .34, c, lw, 1.3, f, math.pi / 2 * f); line([(x + s * .1, y + f * s * .34), (x + s * .5, y + f * s * .2), (x + s * .9, y - f * s * .25), (x + s * 1.3, y - f * s * .3)], c, lw * .8); poly([(x + s * .5, y + f * s * .1), (x + s * .75, y - f * s * .05), (x + s * .6, y + f * s * .35)], c)
with cell('screen', 700, 420, BLK) as (w, h): clouds(w, h, 84, [RED, OCH, K('#8f3222')], 7); frame(w, h, CRIM, 26); frame(w, h, OCH, 4, 28)
with cell('silk clouds', 420, 420, CRIM) as (w, h): clouds(w, h, 60, [OCH, BLK, K('#c98a5a')], 5)
with cell('silk lozenge', 420, 420, K('#3a2a34')) as (w, h):
    for j in range(8):
        for i in range(8):
            x, y = (i + .5 * (j % 2)) * 60, j * 60
            for k, c in ((1, K('#a8884e')), (.78, K('#3a2a34')), (.5, CRIM), (.22, K('#a8884e'))): poly([(x - 30 * k, y), (x, y - 58 * k), (x + 30 * k, y), (x, y + 58 * k)], c)
with cell('silk stripe', 260, 420, K('#6a6a48')) as (w, h): [box(0, y, w, 9, [OCH, BLK, CRIM][(y // 30) % 3]) for y in range(6, h, 30)]
with cell('banner', 260, 860, K('#171415')) as (w, h):                                                          # the banners of Qin were black
    frame(w, h, CRIM, 20); box(20, 60, w - 40, 6, CRIM); box(20, h - 66, w - 40, 6, CRIM); clouds(w, 0, 90, [K('#171415')], 1); [curl(w / 2, 170 + k * 130, 52, K('#7d6a3c'), 9, 1.5, 1 if k % 2 else -1, 0) for k in range(5)]; [curl(w / 2 + (50 if k % 2 else -50), 235 + k * 130, 30, CRIM, 7, 1.2, -1 if k % 2 else 1, 2) for k in range(4)]
with cell('streamer', 90, 760, CRIM) as (w, h): frame(w, h, BLK, 8); [poly([(w / 2, y), (w - 20, y + 34), (w / 2, y + 68), (20, y + 34)], K('#a88a4a')) for y in range(30, h - 80, 110)]
# ---- round things
def round_(n, s, bg, f):
    with cell(n, s, s, bg) as (w, h): C.translate(w / 2, h / 2); C.scale(w / 200, w / 200); f(); 
GR = lambda k: K('#%02x%02x%02x' % (int(96 * k), int(100 * k), int(101 * k)))
def rim(): disc(0, 0, 100, GR(1)); disc(0, 0, 88, GR(.62)); disc(0, 0, 84, GR(.9)); disc(0, 0, 72, GR(.7), 3)
def eave_cloud():
    rim(); disc(0, 0, 24, GR(1.2)); disc(0, 0, 28, GR(.6), 4)
    for q in range(4): C.save(); C.rotate(90 * q); line([(0, -30), (0, -72)], GR(1.25), 5); [curl(f * 30, -42, 16, GR(1.25), 6, 1.2, f, math.pi / 2 if f > 0 else math.pi / 2) for f in (-1, 1)]; line([(-46, -40), (0, -62), (46, -40)], GR(1.25), 5); C.restore()
def eave_deer():
    rim(); c = GR(1.25); poly([(-40, 8), (-20, -8), (14, -8), (26, -30), (40, -36), (50, -28), (36, -20), (32, 6), (24, 18), (-30, 20)], c, True); [line([(x, 14), (x + d, 34), (x + d * 2.2, 52)], c, 7) for x, d in ((-32, -8), (-22, 6), (18, -5), (26, 9))]; line([(32, -34), (22, -54), (6, -64)], c, 5); line([(36, -36), (40, -58), (54, -66)], c, 5); line([(24, -52), (30, -66)], c, 4)
def eave_sun(): rim(); disc(0, 0, 14, GR(1.25)); [(C.save(), C.rotate(45 * q), curl(0, -46, 20, GR(1.25), 6, 1.3, 1, 1.57), C.restore()) for q in range(8)]
for n, f in (('eave cloud', eave_cloud), ('eave deer', eave_deer), ('eave whirl', eave_sun)): round_(n, 200, GR(.8), f)
def bowl(): disc(0, 0, 100, BLK); disc(0, 0, 92, CRIM); disc(0, 0, 60, BLK, 5); [(C.save(), C.rotate(120 * q), curl(0, -34, 24, BLK, 8, 1.3, 1, 1.57), C.restore()) for q in range(3)]; [(C.save(), C.rotate(30 * q), line([(-8, -76), (8, -70)], OCH, 5), C.restore()) for q in range(12)]
round_('bowl', 256, BLK, bowl)
def coin(): disc(0, 0, 98, K('#8a7544')); disc(0, 0, 92, K('#6e5a30'), 3); box(-28, -28, 56, 56, K('#1c1610')); C.save(); char('半', 60, 0, 58, K('#d1bb7c'), fat=.02); char('兩', -60, 0, 58, K('#d1bb7c'), fat=.02); C.restore()
round_('coin', 200, K('#8a7544'), coin)
def drum(): disc(0, 0, 100, K('#c9b58c')); disc(0, 0, 90, CRIM, 9); disc(0, 0, 40, K('#b59d70'), 6); [disc(95 * math.cos(a * .2618), 95 * math.sin(a * .2618), 3.5, BLK) for a in range(24)]; [(C.save(), C.rotate(60 * q), curl(0, -64, 14, CRIM, 5, 1.2, 1, 1.57), C.restore()) for q in range(6)]
round_('drum', 300, K('#c9b58c'), drum)
def wool(): disc(0, 0, 150, K('#5a4a38'))
with cell('shield', 220, 330, BLK) as (w, h): frame(w, h, CRIM, 16); clouds(w, h, 66, [CRIM, K('#a88a4a'), WHT], 5); box(w / 2 - 7, 0, 14, h, CRIM)
with cell('liubo', 300, 300, BLK) as (w, h):                                                                      # the board of the six-sticks game
    frame(w, h, CRIM, 8); q = WHT; box(105, 105, 90, 90, q, 5)
    for a in range(4): C.save(); C.translate(150, 150); C.rotate(90 * a); line([(0, -45), (0, -75)], q, 5); line([(-24, -75), (24, -75)], q, 5); line([(-22, -135), (-22, -112), (14, -112)], q, 5, False, False); line([(-135, -98), (-98, -98), (-98, -135)], q, 5, False, False); disc(-78, -78, 8, CRIM); C.restore()
with cell('chest', 420, 200, CRIM) as (w, h): frame(w, h, BLK, 14); clouds(w, h, 62, [BLK, OCH], 5); frame(w, h, BLK, 14)
with cell('herbs', 420, 220, K('#4a3826')) as (w, h): [(box(8 + i * 82, 6 + j * 72, 74, 64, K('#7a5c3a')), box(8 + i * 82, 6 + j * 72, 74, 64, K('#33251a'), 3), char(R.choice(POOL), 45 + i * 82, 38 + j * 72, 34, BLK)) for i in range(5) for j in range(3)]
with cell('body', 260, 520, K('#cbb58a')) as (w, h):                                                             # a chart of the channels of the body
    C.drawPath((lambda p: p)(skia.Path().addOval(skia.Rect.MakeXYWH(105, 24, 50, 62))), P(INK, 4)); line([(130, 86), (130, 100)], INK, 26); poly([(88, 100), (172, 100), (180, 190), (165, 290), (95, 290), (80, 190)], K('#b99c70'), True); [line([(130 + f * 42, 108), (130 + f * 74, 190), (130 + f * 84, 280)], K('#b99c70'), 24) for f in (-1, 1)]; [line([(130 + f * 22, 285), (130 + f * 26, 390), (130 + f * 26, 490)], K('#b99c70'), 32) for f in (-1, 1)]; [line([(130 + f * a, 60), (130 + f * b, 200), (130 + f * d, 480)], c, 4) for f in (-1, 1) for a, b, d, c in ((6, 14, 20, CRIM), (12, 30, 32, INK))]; [char(R.choice(POOL), x, y, 24, INK) for x in (28, 232) for y in range(60, 500, 62)]
def lay():
    k = 1.0
    while True:
        x = y = t = 0; pos = []; ok = True
        for n, w, h, p in sorted(cells, key=lambda q: -q[2]):
            W, H = round(w * k) + 16, round(h * k) + 16
            if x + W > N: x, y, t = 0, y + t, 0
            if y + H > N: ok = False; break
            pos.append((n, x, y, w, h, p)); x += W; t = max(t, H)
        if ok: return k, pos
        k -= .02
k = 1.45
def fits(k):
    x = y = t = 0
    for n, w, h, p in sorted(cells, key=lambda q: -q[2]):
        W, H = round(w * k) + 16, round(h * k) + 16
        if x + W > N: x, y, t = 0, y + t, 0
        t = max(t, H); x += W
        if W > N: return False
    return y + t <= N
while not fits(k): k -= .01
S = skia.Surface(N, N); D = S.getCanvas(); D.clear(K('#3a2c20')); x = y = t = 0; rect = {}
for n, w, h, p in sorted(cells, key=lambda q: -q[2]):
    W, H = round(w * k) + 16, round(h * k) + 16
    if x + W > N: x, y, t = 0, y + t, 0
    t = max(t, H); D.save(); D.clipRect(skia.Rect.MakeXYWH(x, y, W, H)); D.translate(x + 8, y + 8); D.scale(k, k); D.translate(-8, -8); D.drawPicture(p); D.restore(); rect[n] = [round(v / N, 5) for v in (x + 8, y + 8, W - 16, H - 16)]; x += W
a = S.makeImageSnapshot().toarray(colorType=skia.ColorType.kRGBA_8888_ColorType)[..., :3].astype('f4') / 255; rng = np.random.default_rng(1)
g = sum(cv2.resize(rng.standard_normal((N // s, N // s)).astype('f4'), (N, N), interpolation=cv2.INTER_CUBIC) * q for s, q in ((2, .012), (16, .022), (96, .03))); a = np.clip(a * (1 + g[..., None]) , 0, 1)
for d, s in (('fine', 4096), ('small', 2048)): cv2.imwrite(f'{OUT}/{d}/paint.webp', (cv2.resize(a, (s, s), interpolation=cv2.INTER_AREA) * 255 + .5).astype('u1')[:, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 88])
open(HERE + '/../paint.js', 'w').write('// Made by tools/paint.py: where each picture lies on the painted sheet.\nexport const PAINT = ' + json.dumps(rect, separators=(',', ':')) + ';\n'); print('scale', round(k, 2), len(cells))
cv2.imwrite('/tmp/p.jpg', cv2.resize((a * 255).astype('u1')[:, :, ::-1], (1500, 1500), interpolation=cv2.INTER_AREA))
