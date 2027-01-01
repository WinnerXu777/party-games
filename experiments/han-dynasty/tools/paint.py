"""Paints everything in Han that carries a picture or a character, into one sheet. python3 paint.py FONT[,SECOND FONT] OUT
OUT/paint.webp (colour) and OUT/../paint.js (where each picture lies: x, y, w, h as parts of the sheet)."""
import sys, math, json, random, numpy as np, skia, cv2
FONT, OUT = sys.argv[1], sys.argv[2]
N = 4096; surf = skia.Surface(N, N); C = surf.getCanvas(); C.clear(skia.Color(60, 45, 32)); faces = [skia.Typeface.MakeFromFile(f) for f in FONT.split(',')]; R = random.Random(9)
RED, DARK, BLACK, GOLD, OCHRE, WHITE, GREEN, BLUE = [skia.Color(*c) for c in ((152, 38, 24), (96, 24, 18), (24, 18, 16), (206, 160, 74), (186, 124, 52), (226, 212, 182), (62, 92, 66), (58, 82, 110))]
rects = {}
def P(c, w=0, a=255): p = skia.Paint(AntiAlias=True, Color=c, Style=skia.Paint.kStroke_Style if w else skia.Paint.kFill_Style, StrokeWidth=w, StrokeCap=skia.Paint.kRound_Cap, StrokeJoin=skia.Paint.kRound_Join); p.setAlpha(a); return p
kept = []; PAD = 8
class cell:
    "one picture; all of them are laid out on the sheet at the end"
    def __init__(s, name, w, h, bg=None): s.a = (name, w, h, bg)
    def __enter__(s):
        global C
        n, w, h, bg = s.a; s.r = skia.PictureRecorder(); s.was = C; C = s.r.beginRecording(skia.Rect.MakeWH(w + 2 * PAD, h + 2 * PAD))
        if bg is not None: C.drawRect(skia.Rect.MakeWH(w + 2 * PAD, h + 2 * PAD), P(bg))
        C.translate(PAD, PAD); return w, h
    def __exit__(s, *a):
        global C
        kept.append((s.a, s.r.finishRecordingAsPicture())); C = s.was
def lay(K=.86):
    x = y = tall = 0
    for (n, w, h, bg), pic in sorted(kept, key=lambda k: (-k[0][2], -k[0][1])):
        w, h = round(w * K), round(h * K)
        if x + w + 2 * PAD > N: x, y, tall = 0, y + tall, 0
        tall = max(tall, h + 2 * PAD); assert y + tall <= N, n
        rects[n] = [(x + PAD) / N, (y + PAD) / N, w / N, h / N]; C.save(); C.clipRect(skia.Rect.MakeXYWH(x, y, w + 2 * PAD, h + 2 * PAD)); C.translate(x + PAD, y + PAD); C.scale(K, K); C.translate(-PAD, -PAD); C.drawPicture(pic); C.restore(); x += w + 2 * PAD
    return y + tall
def text(t, cx, cy, size, c, wide=1.22, gap=.0, a=255, down=False):
    F = [skia.Font(next((q for q in faces if q.unicharToGlyph(ord(ch))), faces[-1]), size) for ch in t]
    for f in F: f.setScaleX(wide); f.setEmbolden(True)
    ws = [f.measureText(ch) for f, ch in zip(F, t)]
    if down:
        y = cy - (len(t) - 1) * size * (1 + gap) / 2
        for ch, w, f in zip(t, ws, F): C.drawString(ch, cx - w / 2, y + size * .36, f, P(c, 0, a)); y += size * (1 + gap)
    else:
        x = cx - (sum(ws) + gap * size * (len(t) - 1)) / 2
        for ch, w, f in zip(t, ws, F): C.drawString(ch, x, cy + size * .36, f, P(c, 0, a)); x += w + gap * size
def path(pts, close=True, smooth=True):
    p = skia.Path(); n = len(pts)
    if not smooth: p.moveTo(*pts[0]); [p.lineTo(*q) for q in pts[1:]]
    else:
        g = (lambda i: pts[i % n]) if close else (lambda i: pts[max(0, min(n - 1, i))]); p.moveTo(*pts[0])
        for i in range(n if close else n - 1):
            a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2); p.cubicTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, *c)
    if close: p.close()
    return p
def scroll(x, y, s, c, w=5, turns=1.6, flip=1, a0=0):
    "a cloud scroll: a curl with a tail"
    pts = []
    for i in range(40): t = i / 39; r = s * (1 - t) ** .8; a = a0 + flip * t * turns * 2 * math.pi; pts.append((x + r * math.cos(a), y + r * math.sin(a)))
    C.drawPath(path(pts, False), P(c, w))
def clouds(w, h, cs, s=60, lw=6):
    "the flowing cloud vapour of Han lacquer"
    for row in range(max(1, round(h / (s * 2.6)))):
        y0 = (row + .5) * h / max(1, round(h / (s * 2.6))); ph = row * 1.7
        for k, c in enumerate(cs):
            pts = [(x, y0 + s * .62 * math.sin(x / s * 1.05 + ph + k * .55) + k * lw * 2.2) for x in range(-20, int(w) + 40, 14)]; C.drawPath(path(pts, False), P(c, lw * (1 - .2 * k)))
        n = int(w / (s * 1.5))
        for i in range(n + 1):
            x = (i + .3) * w / max(1, n); y = y0 + s * .62 * math.sin(x / s * 1.05 + ph); f = 1 if i % 2 else -1; scroll(x, y + f * s * .55, s * .42, cs[i % len(cs)], lw * .8, 1.5, f, f * math.pi / 2)
            C.drawPath(path([(x + s * .4, y - f * s * .2), (x + s * .75, y - f * s * .62), (x + s * .62, y - f * s * .12)]), P(cs[(i + 1) % len(cs)]))
def lozenge(w, h, n, c1, c2, c3):
    s = w / n
    for i in range(n):
        cx = (i + .5) * s
        for k, c in ((1, c1), (.72, c2), (.42, c1), (.2, c3)): C.drawPath(path([(cx - s / 2 * k, h / 2), (cx, h / 2 - h * .46 * k), (cx + s / 2 * k, h / 2), (cx, h / 2 + h * .46 * k)], True, False), P(c))
        for sy in (0, h): C.drawPath(path([(cx - s * .5 - s * .22, sy), (cx - s * .5, abs(sy - h * .22)), (cx - s * .5 + s * .22, sy)], True, False), P(c3))
def horse(x, y, s, c, run=0, f=1):
    C.save(); C.translate(x, y); C.scale(s * f, s)
    C.drawPath(path([(-52, -46), (-40, -60), (-14, -58), (8, -56), (22, -66), (32, -92), (44, -108), (52, -118), (55, -108), (70, -98), (78, -86), (72, -80), (58, -86), (50, -84), (48, -66), (42, -44), (34, -30), (10, -28), (-14, -30), (-34, -24), (-50, -30)]), P(c))
    leg = lambda a: C.drawPath(path(a, False), P(c, 7))
    if run: leg([(36, -40), (58, -34), (76, -44)]); leg([(30, -36), (50, -20), (66, -18)]); leg([(-42, -36), (-58, -18), (-78, -10)]); leg([(-34, -32), (-44, -10), (-60, 0)])
    else: leg([(34, -38), (48, -28), (42, -8)]); leg([(26, -34), (28, -16), (26, 2)]); leg([(-42, -36), (-52, -18), (-44, 2)]); leg([(-32, -32), (-28, -16), (-34, 2)])
    C.drawPath(path([(-50, -50), (-72, -58), (-84, -38), (-80, -22), (-68, -40)]), P(c)); C.restore()
def man(x, y, s, robe, sit=False, f=1, hat=True, skin=None, arm=0):
    C.save(); C.translate(x, y); C.scale(s * f, s); k = skin or skia.Color(214, 170, 130)
    if sit: C.drawPath(path([(-26, 0), (-24, -18), (-12, -50), (0, -58), (12, -50), (22, -20), (40, -10), (42, 0)]), P(robe)); hy = -70
    else: C.drawPath(path([(-22, 0), (-12, -40), (-13, -80), (0, -90), (13, -80), (12, -40), (24, 0)]), P(robe)); hy = -102
    C.drawPath(path([(4, hy + 24), (22, hy + 30 - arm * 20), (38, hy + 24 - arm * 30), (36, hy + 36 - arm * 26), (14, hy + 48)]), P(robe)); C.drawOval(skia.Rect.MakeLTRB(-9, hy - 12, 11, hy + 14), P(k))
    if hat: C.drawPath(path([(-14, hy - 6), (-10, hy - 26), (4, hy - 28), (16, hy - 20), (12, hy - 8)], True, False), P(BLACK))
    C.drawPath(path([(-2, hy + 15), (10, hy + 34), (4, hy + 50)], False), P(WHITE, 3)); C.restore()
def cart(x, y, s, c, robe):
    C.save(); C.translate(x, y); C.scale(s, s); C.drawCircle(0, -28, 30, P(c, 5)); C.drawCircle(0, -28, 6, P(c))
    for i in range(12): a = i * math.pi / 6; C.drawLine(0, -28, 30 * math.cos(a), -28 + 30 * math.sin(a), P(c, 2))
    C.drawPath(path([(-34, -58), (32, -58), (38, -76), (30, -58), (110, -66)], False, False), P(c, 5)); C.drawLine(-4, -58, -4, -150, P(c, 4)); C.drawPath(path([(-52, -142), (-4, -164), (46, -142), (-4, -150)]), P(c)); C.restore(); man(x - 16 * s, y - 58 * s, s * .8, robe, True); man(x + 16 * s, y - 58 * s, s * .75, RED if robe != RED else OCHRE, True, arm=1)
def bird(x, y, s, c, f=1):
    C.save(); C.translate(x, y); C.scale(s * f, s); C.drawPath(path([(-30, 0), (-8, -9), (10, -8), (24, -22), (32, -22), (40, -17), (30, -15), (18, 2), (0, 8)]), P(c)); C.drawPath(path([(-4, -4), (-26, -36), (6, -14)]), P(c)); C.restore()
def dragon(w, h, c, c2, tiger=False):
    pts = [(w * .06, h * .5), (w * .16, h * .74), (w * .32, h * .62), (w * .5, h * .42), (w * .66, h * .56), (w * .78, h * .5), (w * .86, h * .3)]
    for wd, col in ((h * .17, c), (h * .09, c2)): C.drawPath(path(pts, False), P(col, wd))
    if tiger or True:
        for i in range(14): t = i / 13; j = min(5, int(t * 6)); q = t * 6 - j; x = pts[j][0] * (1 - q) + pts[j + 1][0] * q; y = pts[j][1] * (1 - q) + pts[j + 1][1] * q; C.drawLine(x - 7, y - h * .07, x + 7, y + h * .07, P(c, 5))
    C.drawPath(path([(w * .8, h * .3), (w * .84, h * .16), (w * .9, h * .14), (w * .985, h * .24), (w * .95, h * .28), (w * .99, h * .36), (w * .9, h * .38), (w * .84, h * .42)]), P(c)); C.drawCircle(w * .885, h * .23, h * .018, P(c2)); C.drawPath(path([(w * .86, h * .16), (w * .8, h * .05), (w * .75, h * .07)], False), P(c, 7))
    for x, y, d in ((.3, .64, 1), (.36, .6, -1), (.66, .56, 1), (.72, .54, -1)): C.drawPath(path([(w * x, h * y), (w * (x + .03 * d), h * (y + .17)), (w * (x + .1), h * (y + .2 + .04 * d)), (w * (x + .14), h * (y + .16 + .04 * d))], False), P(c, h * .045))
    C.drawPath(path([(w * .06, h * .5), (w * .02, h * .3), (w * .08, h * .16), (w * .13, h * .22)], False), P(c, h * .05)); C.drawPath(path([(w * .64, h * .5), (w * .56, h * .2), (w * .46, h * .1), (w * .58, h * .32), (w * .5, h * .27), (w * .6, h * .44)]), P(c2))
def phoenix(w, h, c, c2):
    C.drawPath(path([(w * .3, h * .5), (w * .42, h * .4), (w * .56, h * .42), (w * .66, h * .28), (w * .72, h * .2), (w * .8, h * .22), (w * .9, h * .27), (w * .78, h * .29), (w * .72, h * .4), (w * .62, h * .56), (w * .44, h * .6)]), P(c))
    for k in range(4): C.drawPath(path([(w * .34, h * .5), (w * (.2 - .02 * k), h * (.36 + .12 * k)), (w * .07, h * (.2 + .2 * k)), (w * (.14 + .02 * k), h * (.3 + .2 * k))], False), P(c if k % 2 else c2, h * .035))
    for k in range(5): C.drawPath(path([(w * .5, h * .44), (w * (.44 + .05 * k), h * .2), (w * (.36 + .09 * k), h * .07), (w * (.5 + .03 * k), h * .26)]), P(c2 if k % 2 else c))
    for d in (0, .07): C.drawLine(w * (.5 + d), h * .58, w * (.48 + d), h * .86, P(c, h * .025)); C.drawLine(w * (.43 + d), h * .86, w * (.54 + d), h * .86, P(c, h * .025))
    for k in range(3): C.drawPath(path([(w * .74, h * .2), (w * (.72 + .03 * k), h * .1), (w * (.7 + .05 * k), h * .06)], False), P(c2, 6))
def turtle(w, h, c, c2):
    C.drawOval(skia.Rect.MakeLTRB(w * .25, h * .42, w * .72, h * .74), P(c))
    for i in range(4):
        for j in range(3): C.drawCircle(w * (.34 + .1 * i), h * (.49 + .08 * j), h * .03, P(c2, 5))
    C.drawPath(path([(w * .7, h * .56), (w * .8, h * .48), (w * .86, h * .36), (w * .94, h * .36), (w * .93, h * .42), (w * .86, h * .5), (w * .78, h * .64)]), P(c))
    for x in (.3, .42, .58, .68): C.drawLine(w * x, h * .7, w * (x + .02), h * .86, P(c, h * .055))
    C.drawPath(path([(w * .12, h * .8), (w * .2, h * .5), (w * .34, h * .34), (w * .5, h * .78), (w * .62, h * .36), (w * .48, h * .2), (w * .66, h * .14), (w * .8, h * .22), (w * .88, h * .28)], False), P(c2, h * .045))
def aged(w, h, n=260, c=BLACK, big=30):
    for _ in range(n): x, y, r = R.uniform(0, w), R.uniform(0, h), R.uniform(1, big) ** 1.0; C.drawOval(skia.Rect.MakeXYWH(x, y, r * R.uniform(.4, 2), r * .5), P(c, 0, R.randint(3, 12)))
def rim(w, h, c, lw, inset): C.drawRect(skia.Rect.MakeXYWH(inset, inset, w - 2 * inset, h - 2 * inset), P(c, lw))
# name boards: black or cinnabar lacquer, gold or white characters
BOARDS = '平城門 朱雀闕 德陽殿 靈臺 太學 市樓 旗亭 酒肆 漆器 錦帛 藥肆 鐵官 餅肆 書肆 紙坊 陶肆 米倉 穀倉 津亭 客舍 樂府 武庫 梁府 織室 東闕 西闕 春堂 秋堂 廚 望樓 香肆 弓坊 角抵 金市 魚肆 車坊'.split()
for i, t in enumerate(BOARDS):
    with cell('board ' + t, 480, 192, BLACK if i % 3 else DARK) as (w, h): rim(w, h, RED if i % 3 else BLACK, 12, 8); rim(w, h, GOLD, 4, 20); text(t, w / 2, h / 2, 118 if len(t) < 3 else 104, GOLD, 1.25, .12 if len(t) > 2 else .3); aged(w, h, 90)
# shop flags
for i, (t, bg, fg) in enumerate([('酒', RED, WHITE), ('漆', BLACK, RED), ('帛', WHITE, BLACK), ('藥', GREEN, WHITE), ('鐵', BLACK, WHITE), ('餅', OCHRE, BLACK), ('書', WHITE, BLACK), ('陶', OCHRE, DARK), ('米', WHITE, RED), ('香', DARK, GOLD), ('弓', RED, BLACK), ('魚', BLUE, WHITE), ('漢', RED, GOLD), ('市', BLACK, GOLD), ('驛', RED, WHITE), ('令', BLACK, RED)]):
    with cell('flag ' + t, 192, 576, bg) as (w, h):
        rim(w, h, fg, 5, 12); text(t, w / 2, h * .32, 138, fg); text(['千秋', '萬歲', '長樂', '未央'][i % 4], w / 2, h * .67, 62, fg, down=True, gap=.1); aged(w, h, 80)
        for k in range(5): C.drawPath(path([(k * w / 5, h - 40), ((k + .5) * w / 5, h - 14), ((k + 1) * w / 5, h - 40)], False, False), P(fg, 4))
with cell('procession', 2016, 480, skia.Color(218, 200, 166)) as (w, h):
    for y, c in ((10, RED), (h - 10, RED), (30, BLACK), (h - 30, BLACK)): C.drawLine(0, y, w, y, P(c, 9))
    C.save(); C.translate(0, 24); clouds(w, 110, [RED, OCHRE], 34, 5); C.restore(); y = h - 50
    for k in range(3): x = 230 + k * 560; cart(x, y, 1.5, BLACK, [RED, GREEN, BLUE][k]); horse(x + 235, y, 1.62, [BLACK, DARK, BLACK][k], 1)
    for k in range(3): x = 30 + k * 560; horse(x + 30, y, 1.25, [DARK, BLACK, DARK][k], 0); man(x + 26, y - 66, 1.0, [BLUE, RED, OCHRE][k], True)
    for k in range(6): bird(150 + k * 330, 150 + 14 * (k % 2), .9, BLACK)
    aged(w, h, 700, BLACK, 40); aged(w, h, 160, WHITE, 60)
with cell('banquet', 2016, 480, skia.Color(212, 192, 156)) as (w, h):
    for y, c in ((10, RED), (h - 10, RED), (30, BLACK), (h - 30, BLACK)): C.drawLine(0, y, w, y, P(c, 9))
    for i in range(9): C.drawPath(path([(i * 230, 36), (i * 230 + 115, 120), (i * 230 + 230, 36)]), P(DARK if i % 2 else RED)); C.drawLine(i * 230, 36, i * 230, 170, P(GOLD, 7))
    y = h - 60
    for i in range(7):
        x = 130 + i * 270; man(x, y, 1.75, [RED, BLUE, GREEN, OCHRE, DARK, RED, BLUE][i], True, 1 if i < 4 else -1, arm=i % 2)
        C.drawRect(skia.Rect.MakeXYWH(x + 70, y - 34, 90, 10), P(BLACK)); C.drawLine(x + 80, y - 26, x + 76, y, P(BLACK, 6)); C.drawLine(x + 150, y - 26, x + 154, y, P(BLACK, 6))
        for k in range(3): C.drawOval(skia.Rect.MakeXYWH(x + 76 + k * 28, y - 46, 22, 12), P(RED))
    man(1010, y - 6, 1.7, WHITE, False, 1, False, arm=1); C.drawPath(path([(1050, 270), (1130, 210), (1190, 260), (1260, 200)], False), P(RED, 9)); C.drawPath(path([(970, 270), (900, 200), (850, 250), (790, 190)], False), P(RED, 9)); aged(w, h, 700, BLACK, 40)
for n, f, c, c2 in (('dragon', dragon, GREEN, OCHRE), ('tiger', lambda *a: dragon(*a, True), DARK, WHITE), ('phoenix', phoenix, RED, OCHRE), ('turtle', turtle, BLACK, GREEN)):
    with cell(n, 640, 480, skia.Color(216, 198, 164)) as (w, h): rim(w, h, DARK, 14, 10); clouds(w, h, [skia.Color(196, 150, 110), skia.Color(200, 170, 130)], 46, 5); f(w, h, c, c2); aged(w, h, 260)
with cell('screen', 1280, 560, BLACK) as (w, h): clouds(w, h, [RED, OCHRE, GREEN], 74, 8); [C.drawRect(skia.Rect.MakeXYWH(0, y, w, 34), P(DARK)) for y in (0, h - 34)]; rim(w, h, RED, 12, 6); rim(w, h, GOLD, 3, 42)
with cell('screen red', 640, 560, DARK) as (w, h): clouds(w, h, [BLACK, GOLD, BLACK], 60, 7); rim(w, h, BLACK, 24, 12); rim(w, h, GOLD, 3, 30)
def brocade(bg, a, b, c, word):
    def f(w, h):
        clouds(w, h, [a, b], 50, 9)
        for i in range(4):
            for j in range(3): (horse if (i + j) % 2 else bird)(70 + i * 128, 130 + j * 170, .5 if (i + j) % 2 else .9, c, *([] if (i + j) % 2 else []))
        for j in range(3): text(word, w / 2, 40 + j * 170, 40, c, 1, .6)
        for y in range(0, int(h), 5): C.drawLine(0, y, w, y, P(BLACK, 1, 36))
    return bg, f
for n, (bg, f) in {'brocade blue': brocade(BLUE, GREEN, OCHRE, WHITE, '五星出東方'), 'brocade red': brocade(RED, DARK, OCHRE, GOLD, '長樂明光'), 'brocade gold': brocade(OCHRE, DARK, RED, BLACK, '延年益壽')}.items():
    with cell(n, 512, 512, bg) as (w, h): f(w, h)
for n, a, b, c in (('band red', RED, BLACK, WHITE), ('band green', GREEN, OCHRE, RED), ('band black', BLACK, RED, GOLD)):
    with cell(n, 768, 128, a) as (w, h): lozenge(w, h, 4, b, a, c); [C.drawRect(skia.Rect.MakeXYWH(0, y, w, 12), P(b)) for y in (0, h - 12)]; aged(w, h, 60)
with cell('band cloud', 768, 128, DARK) as (w, h): clouds(w, h, [OCHRE, BLACK], 32, 6); [C.drawRect(skia.Rect.MakeXYWH(0, y, w, 10), P(BLACK)) for y in (0, h - 10)]
SAY = '學而時習之不亦說乎有朋自遠方來不亦樂乎人不知而不慍不亦君子乎其為人也孝弟而好犯上者鮮矣君子務本本立而道生巧言令色鮮矣仁吾日三省吾身為人謀而不忠乎與朋友交而不信乎傳不習乎道千乘之國敬事而信節用而愛人使民以時弟子入則孝出則弟謹而信汎愛眾而親仁行有餘力則以學文'
with cell('slips', 768, 384, skia.Color(172, 134, 82)) as (w, h):
    k = 0
    for i in range(24):
        C.drawRect(skia.Rect.MakeXYWH(i * 32 + 1, 0, 29, h), P(skia.Color(*[int(v * R.uniform(.88, 1.1)) for v in (184, 146, 92)]))); C.drawLine(i * 32, 0, i * 32, h, P(BLACK, 3))
        for j in range(13): text(SAY[k % len(SAY)], i * 32 + 15, 18 + j * 29, 24, BLACK, 1); k += 1
    for y in (70, 310): C.drawLine(0, y, w, y, P(DARK, 5))
with cell('stele', 512, 1024, skia.Color(128, 126, 120)) as (w, h):
    k = 0
    for i in range(10):
        for j in range(20): text(SAY[k % len(SAY)], w - 36 - i * 49, 40 + j * 49.5, 42, skia.Color(62, 60, 58), 1.1); text(SAY[k % len(SAY)], w - 34.5 - i * 49, 41.5 + j * 49.5, 42, skia.Color(176, 174, 166), 1.1, a=60); k += 7
    aged(w, h, 500, BLACK, 50); aged(w, h, 200, WHITE, 40)
with cell('paper', 512, 512, skia.Color(214, 200, 164)) as (w, h):
    for i in range(9):
        for j in range(R.randint(6, 12)): text(R.choice(SAY), w - 44 - i * 52, 44 + j * 38, 32, BLACK, 1.1)
    aged(w, h, 200, skia.Color(120, 80, 30), 40)
with cell('stars', 768, 768, skia.Color(18, 22, 34)) as (w, h):
    for r in (90, 180, 280, 366): C.drawCircle(w / 2, h / 2, r, P(GOLD, 3, 190))
    for i in range(28): a = i * 2 * math.pi / 28 + .07 * math.sin(i * 3); C.drawLine(w / 2 + 90 * math.cos(a), h / 2 + 90 * math.sin(a), w / 2 + 366 * math.cos(a), h / 2 + 366 * math.sin(a), P(GOLD, 1.5, 110)); text('角亢氐房心尾箕斗牛女虛危室壁奎婁胃昴畢觜參井鬼柳星張翼軫'[i], w / 2 + 340 * math.cos(a + .11), h / 2 + 340 * math.sin(a + .11), 32, WHITE, 1)
    for i in range(70):
        a, r = R.uniform(0, 6.28), R.uniform(20, 310); x, y = w / 2 + r * math.cos(a), h / 2 + r * math.sin(a)
        for k in range(R.randint(0, 3)): b, d = R.uniform(0, 6.28), R.uniform(16, 44); x2, y2 = x + d * math.cos(b), y + d * math.sin(b); C.drawLine(x, y, x2, y2, P(WHITE, 1.6, 150)); C.drawCircle(x, y, R.uniform(3, 6), P(R.choice([WHITE, GOLD, RED]))); x, y = x2, y2
        C.drawCircle(x, y, R.uniform(3, 6), P(WHITE))
with cell('map', 768, 512, skia.Color(206, 188, 146)) as (w, h):
    for k in range(3): C.drawPath(path([(0, 100 + 150 * k), (w * .25, 150 + 120 * k), (w * .5, 90 + 150 * k), (w * .75, 170 + 110 * k), (w, 120 + 140 * k)], False), P([BLUE, GREEN, BLUE][k], 9 - 2 * k))
    for i in range(16): x, y = R.uniform(40, w - 40), R.uniform(40, h - 40); C.drawRect(skia.Rect.MakeXYWH(x - 14, y - 14, 28, 28), P(RED if i % 4 == 0 else BLACK, 4)); text(R.choice(SAY), x, y + 32, 26, BLACK, 1)
    for i in range(14): x, y = R.uniform(20, w - 20), R.uniform(20, h - 20); [C.drawPath(path([(x - 26 + 7 * k, y), (x, y - 24 + 7 * k), (x + 26 - 7 * k, y)], False), P(DARK, 3)) for k in range(3)]
    rim(w, h, BLACK, 6, 10); aged(w, h, 260, skia.Color(120, 80, 30), 40)
def disc(n, bg, f):
    with cell(n, 256, 256, bg) as (w, h): C.translate(128, 128); f()
def dish(): C.drawCircle(0, 0, 126, P(BLACK)); C.drawCircle(0, 0, 108, P(RED)); C.drawCircle(0, 0, 70, P(BLACK)); [scroll(48 * math.cos(a), 48 * math.sin(a), 17, RED, 5, 1.4, 1, a) for a in (0, 1.57, 3.14, 4.71)]; [C.drawCircle(117 * math.cos(i * .3), 117 * math.sin(i * .3), 4, P(RED)) for i in range(21)]; text('君幸食', 0, 0, 30, RED, 1)
def drum(): C.drawCircle(0, 0, 128, P(RED)); C.drawCircle(0, 0, 112, P(skia.Color(208, 178, 128))); C.drawCircle(0, 0, 50, P(DARK, 5)); [C.drawCircle(120 * math.cos(i * .262), 120 * math.sin(i * .262), 5, P(GOLD)) for i in range(24)]; [scroll(76 * math.cos(a), 76 * math.sin(a), 18, DARK, 5, 1.4, 1, a) for a in np.arange(6) * 1.047]; C.drawCircle(0, 0, 24, P(RED))
def cup(): C.drawCircle(0, 0, 126, P(BLACK)); C.drawCircle(0, 0, 100, P(RED)); text('君幸酒', 0, 0, 44, BLACK, 1)
disc('dish', BLACK, dish); disc('drum', RED, drum); disc('cup', BLACK, cup)
def eave(words):
    def f():
        g = lambda v: skia.Color(v, v, int(v * .97)); C.drawCircle(0, 0, 128, P(g(118))); C.drawCircle(0, 0, 116, P(g(62), 5)); C.drawCircle(0, 0, 106, P(g(84))); C.drawCircle(0, 0, 30, P(g(140))); C.drawCircle(0, 0, 30, P(g(56), 5)); C.drawCircle(0, 0, 14, P(g(160)))
        for a in range(4): C.save(); C.rotate(a * 90 + 45); C.drawLine(32, 4, 106, 4, P(g(50), 4)); C.drawLine(32, 0, 106, 0, P(g(150), 7)); C.restore()
        for i, ch in enumerate(words): x, y = [(0, -68), (0, 68), (68, 0), (-68, 0)][i]; text(ch, x + 2, y + 3, 62, g(44), 1.15); text(ch, x, y, 62, g(164), 1.15)
        if not words: [scroll(68 * math.cos(a), 68 * math.sin(a), 24, g(160), 9, 1.5, 1, a) for a in np.arange(4) * 1.5708]
    return f
disc('eave words', skia.Color(80, 80, 78), eave('長樂未央')); disc('eave clouds', skia.Color(80, 80, 78), eave('')); disc('eave years', skia.Color(80, 80, 78), eave('千秋萬歲'))
def coin(): C.drawCircle(0, 0, 124, P(skia.Color(140, 104, 58))); C.drawCircle(0, 0, 112, P(skia.Color(92, 66, 38), 6)); C.drawRect(skia.Rect.MakeXYWH(-34, -34, 68, 68), P(BLACK)); text('五', 72, 0, 62, skia.Color(196, 152, 92)); text('銖', -72, 0, 62, skia.Color(196, 152, 92))
disc('coin', skia.Color(100, 74, 42), coin)
def compass(): C.drawCircle(0, 0, 124, P(skia.Color(120, 92, 54))); [C.drawCircle(0, 0, r, P(BLACK, 3)) for r in (40, 70, 98, 120)]; [text('子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬'[i], 84 * math.sin(i * .2618), -84 * math.cos(i * .2618), 20, BLACK, 1) for i in range(24)]
disc('compass', skia.Color(120, 92, 54), compass)
with cell('shield', 256, 384, BLACK) as (w, h): clouds(w, h, [RED, GOLD], 44, 6); rim(w, h, RED, 14, 8)
print('high', lay()); a = surf.toarray(colorType=skia.kBGRA_8888_ColorType)[:, :, :3].astype('f4'); g = np.random.default_rng(1).normal(0, 1, (1024, 1024, 1)).astype('f4'); g = cv2.resize(cv2.GaussianBlur(g, (0, 0), 1.2), (N, N))[..., None]; a = np.clip(a * (1 + .07 * g) + 1.5 * g, 0, 255)
cv2.imwrite(f'{OUT}/fine/paint.webp', a.astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 86]); cv2.imwrite(f'{OUT}/small/paint.webp', cv2.resize(a, (2048, 2048), interpolation=cv2.INTER_AREA).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 86])
open(f'{OUT}/../paint.js', 'w').write('// Written by tools/paint.py: where each picture lies on the painted sheet, as [x, y, w, h].\nexport const PAINT = ' + json.dumps({k: [round(x, 5) for x in v] for k, v in rects.items()}, ensure_ascii=False).replace('], ', '],\n  ') + ';\n'); print(len(rects))
