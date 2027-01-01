"""Paints everything in the city that carries a picture or writing, onto one sheet. python3 paint.py FONTS(,) TEXDIR      writes TEXDIR/fine/paint.webp, TEXDIR/small/paint.webp and ../paint.js
After the Seven Sages bricks of Xishanqiao, the Nymph of the Luo, the lacquer screen of Sima Jinlong, the brick pictures of Dengxian and the ceilings of the time. All drawn here."""
import sys, math, json, random, numpy as np, skia, cv2
FONT, OUT = sys.argv[1], sys.argv[2]; N = 4096; faces = [skia.Typeface.MakeFromFile(f) for f in FONT.split(',')]; R = random.Random(45); kept = []; PAD = 8; C = None
col = lambda h, a=255: skia.Color(int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16), a)
INK, RED, CIN, GOLD, WHITE, GREEN, BLUE, SILK, PAPER, OCH, PINK, SKIN = '#1b1714', '#8e2a1c', '#b5432a', '#c79a4a', '#efe6d0', '#4f7a5e', '#3f6478', '#c9b184', '#ddcfa8', '#b98440', '#c98a78', '#e6c8a4'
def P(c, w=0, a=255): p = skia.Paint(AntiAlias=True, Color=col(c, a) if isinstance(c, str) else c, Style=skia.Paint.kStroke_Style if w else skia.Paint.kFill_Style, StrokeWidth=w, StrokeCap=skia.Paint.kRound_Cap, StrokeJoin=skia.Paint.kRound_Join); return p
class cell:
    def __init__(s, name, w, h, bg=None): s.a = (name, w, h, bg)
    def __enter__(s):
        global C
        n, w, h, bg = s.a; s.r = skia.PictureRecorder(); s.was = C; C = s.r.beginRecording(skia.Rect.MakeWH(w + 2 * PAD, h + 2 * PAD))
        if bg: C.drawRect(skia.Rect.MakeWH(w + 2 * PAD, h + 2 * PAD), P(bg))
        C.translate(PAD, PAD); return w, h
    def __exit__(s, *a):
        global C
        kept.append((s.a, s.r.finishRecordingAsPicture())); C = s.was
def path(pts, close=False, soft=True):
    p = skia.Path(); n = len(pts); p.moveTo(*pts[0])
    if not soft: [p.lineTo(*q) for q in pts[1:]]
    else:
        g = (lambda i: pts[i % n]) if close else (lambda i: pts[max(0, min(n - 1, i))])
        for i in range(n if close else n - 1): a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2); p.cubicTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, *c)
    if close: p.close()
    return p
def area(pts, c, line=INK, w=2, a=255, soft=True):
    q = path(pts, True, soft); C.drawPath(q, P(c, 0, a)); 
    if line: C.drawPath(q, P(line, w, 200))
def line(pts, c=INK, w=2, a=230): C.drawPath(path(pts), P(c, w, a))
def dot(x, y, r, c, a=255): C.drawCircle(x, y, r, P(c, 0, a))
def box(x, y, w, h, c, lw=0, a=255): C.drawRect(skia.Rect.MakeXYWH(x, y, w, h), P(c, lw, a))
def text(t, cx, cy, size, c, down=False, gap=.04, a=255, wide=1., bold=True, font=None):
    F = [skia.Font(faces[font] if font is not None else next((q for q in faces if q.unicharToGlyph(ord(ch))), faces[-1]), size) for ch in t]
    for f in F: f.setScaleX(wide); f.setEmbolden(bold)
    ws = [f.measureText(ch) for f, ch in zip(F, t)]
    if down:
        y = cy - (len(t) - 1) * size * (1 + gap) / 2
        for ch, w, f in zip(t, ws, F): C.drawString(ch, cx - w / 2, y + size * .36, f, P(c, 0, a)); y += size * (1 + gap)
    else:
        x = cx - (sum(ws) + gap * size * (len(t) - 1)) / 2
        for ch, w, f in zip(t, ws, F): C.drawString(ch, x, cy + size * .36, f, P(c, 0, a)); x += w + gap * size
def lotus(x, y, r, petals=8, a=PINK, b=WHITE, line_=INK, rings=2, w=2):
    for k in range(rings):
        q = r * (1 - .34 * k); C.save(); C.translate(x, y)
        for i in range(petals): C.save(); C.rotate(360 / petals * (i + .5 * (k % 2))); area([(0, -q * .28), (-q * .30, -q * .66), (0, -q), (q * .30, -q * .66)], (a, b)[k % 2], line_, w); C.restore()
        C.restore()
    dot(x, y, r * .27, GOLD); C.drawCircle(x, y, r * .27, P(line_, w)); [dot(x + r * .15 * math.cos(t), y + r * .15 * math.sin(t), r * .035, line_) for t in np.arange(7) * .8976]
def cloud(x, y, s, c=BLUE, f=1, lw=3):
    "a cloud with a flying tail"
    area([(x, y), (x + f * s * .3, y - s * .35), (x + f * s * .7, y - s * .25), (x + f * s * .8, y + s * .05), (x + f * s * 1.4, y - s * .1), (x + f * s * 2.4, y - s * .02), (x + f * s * 1.4, y + s * .16), (x + f * s * .6, y + s * .22)], c, INK, lw * .6, 210); line([(x + f * s * .55, y - s * .02), (x + f * s * .42, y - s * .14), (x + f * s * .28, y - s * .02), (x + f * s * .42, y + s * .1)], INK, lw * .6)
def scrollwork(w, h, c, bg=None, n=6, lw=5):
    "honeysuckle scroll: a wave with split leaves"
    if bg: box(0, 0, w, h, bg)
    m = h / 2; step = w / n; line([(i * step / 8, m + h * .26 * math.sin(i / 8 * math.pi * 1)) for i in range(8 * n + 1)], c, lw)
    for i in range(n):
        x = (i + .5) * step; s = 1 if i % 2 == 0 else -1
        for k, (l, t) in enumerate(((.42, .0), (.36, .55), (.30, 1.05), (.36, -.55))): a = -s * math.pi / 2 + (t if s > 0 else -t); q = l * h * 1.1; bx, by = x + .08 * h, m + s * h * .20; e = (bx + q * math.cos(a), by + q * math.sin(a)); px, py = -math.sin(a) * h * .06, math.cos(a) * h * .06; area([(bx, by), ((bx + e[0]) / 2 + px, (by + e[1]) / 2 + py), e, ((bx + e[0]) / 2 - px, (by + e[1]) / 2 - py)], c, None)
def figure(x, y, s, robe=WHITE, trim=RED, face=1, woman=False, sit=False, halo=None, skirt=None, hat=True, ribbon=False, line_=INK):
    "one of the slender people of the time: long neck, narrow shoulders, wide sleeves, flying hems. x, y: the ground under the feet; s: height"
    f = face; k = s; lw = max(1.4, s * .008); Y = lambda v: y - v * k; X = lambda v: x + f * v * k; sk = skirt or robe
    if halo: C.drawCircle(X(.01), Y(.90 if not sit else .62), .13 * k, P(halo)); C.drawCircle(X(.01), Y(.90 if not sit else .62), .13 * k, P(line_, lw)); C.drawCircle(X(.01), Y(.90 if not sit else .62), .10 * k, P(line_, lw * .7))
    o = .28 if sit else 0
    if sit: area([(X(-.24), Y(.0)), (X(-.22), Y(.12)), (X(-.09), Y(.24)), (X(.08), Y(.25)), (X(.24), Y(.13)), (X(.34), Y(.02)), (X(.05), Y(-.01))], sk, line_, lw); [line([(X(-.05 + .08 * i), Y(.22)), (X(-.02 + .11 * i), Y(.12)), (X(-.04 + .13 * i), Y(.02))], line_, lw * .8) for i in range(3)]
    else: area([(X(-.06), Y(.62)), (X(-.12), Y(.35)), (X(-.24), Y(.06)), (X(-.36), Y(.0)), (X(-.10), Y(.02)), (X(.10), Y(.0)), (X(.16), Y(.04)), (X(.10), Y(.35)), (X(.06), Y(.62))], sk, line_, lw); [line([(X(-.03 + .03 * i), Y(.6)), (X(-.05 + .05 * i), Y(.3)), (X(-.10 + .07 * i), Y(.03))], line_, lw * .7) for i in range(4)]
    if ribbon: [line([(X(-.05), Y(.6 - o)), (X(-.25), Y(.5 - o + .06 * i)), (X(-.42), Y(.34 - o + .10 * i)), (X(-.62), Y(.38 - o + .12 * i)), (X(-.78), Y(.30 - o + .14 * i))], (CIN, GREEN, OCH)[i], lw * 3) for i in range(3)]
    area([(X(-.07), Y(.80 - o)), (X(-.10), Y(.62 - o)), (X(-.055), Y(.56 - o)), (X(.055), Y(.56 - o)), (X(.09), Y(.64 - o)), (X(.06), Y(.80 - o)), (X(0), Y(.82 - o))], robe, line_, lw)
    area([(X(-.06), Y(.79 - o)), (X(-.13), Y(.66 - o)), (X(-.02), Y(.60 - o)), (X(.10), Y(.60 - o)), (X(.13), Y(.44 - o)), (X(.02), Y(.36 - o)), (X(-.10), Y(.42 - o)), (X(-.17), Y(.60 - o)), (X(-.12), Y(.76 - o))], robe, line_, lw); area([(X(.10), Y(.60 - o)), (X(.13), Y(.44 - o)), (X(.02), Y(.36 - o)), (X(.03), Y(.39 - o)), (X(.115), Y(.45 - o)), (X(.09), Y(.60 - o))], trim, None)
    line([(X(-.035), Y(.815 - o)), (X(.03), Y(.70 - o)), (X(.05), Y(.62 - o))], trim, lw * 2.6); line([(X(.035), Y(.815 - o)), (X(.0), Y(.74 - o))], trim, lw * 2.6); line([(X(-.06), Y(.575 - o)), (X(.055), Y(.575 - o))], trim, lw * 3)
    area([(X(.09), Y(.60 - o)), (X(.13), Y(.625 - o)), (X(.15), Y(.65 - o)), (X(.12), Y(.58 - o))], SKIN, line_, lw * .7); area([(X(-.02), Y(.80 - o)), (X(-.018), Y(.86 - o)), (X(.022), Y(.86 - o)), (X(.024), Y(.80 - o))], SKIN, None)
    area([(X(-.045), Y(.93 - o)), (X(-.03), Y(.865 - o)), (X(.02), Y(.845 - o)), (X(.048), Y(.875 - o)), (X(.052), Y(.93 - o)), (X(.0), Y(.965 - o))], SKIN, line_, lw); line([(X(.015), Y(.915 - o)), (X(.042), Y(.917 - o))], line_, lw * 1.2); line([(X(-.022), Y(.915 - o)), (X(.0), Y(.915 - o))], line_, lw * 1.2); line([(X(.022), Y(.908 - o)), (X(.03), Y(.888 - o)), (X(.018), Y(.886 - o))], line_, lw * .7); line([(X(.008), Y(.870 - o)), (X(.03), Y(.871 - o))], RED, lw * 1.4)
    area([(X(-.05), Y(.90 - o)), (X(-.06), Y(.95 - o)), (X(-.02), Y(.99 - o)), (X(.04), Y(.975 - o)), (X(.052), Y(.94 - o)), (X(.0), Y(.945 - o)), (X(-.035), Y(.90 - o))], line_, None)
    if halo and not woman: dot(X(0), Y(1.0 - o), .034 * k, line_)
    elif woman: [line([(X(-.01), Y(.98 - o)), (X(-.05 + .05 * i), Y(1.06 - o)), (X(-.02 + .05 * i), Y(1.09 - o)), (X(.01 + .01 * i), Y(1.0 - o))], line_, lw * 3) for i in range(2)]
    elif hat: area([(X(-.045), Y(.97 - o)), (X(-.04), Y(1.05 - o)), (X(.045), Y(1.04 - o)), (X(.04), Y(.965 - o))], line_, None)
    if not woman and not halo and hat and R.random() < .6: line([(X(.02), Y(.85 - o)), (X(.022), Y(.79 - o))], line_, lw * 2)
def tree(x, y, s, kind='willow', c=GREEN):
    line([(x, y), (x + s * .05, y - s * .35), (x - s * .03, y - s * .62), (x + s * .04, y - s * .85)], OCH, s * .035)
    if kind == 'willow':
        for i in range(9): a = (i - 4) / 4; line([(x, y - s * .75), (x + a * s * .25, y - s * (.98 - .1 * abs(a))), (x + a * s * .40, y - s * .70), (x + a * s * .42, y - s * .42)], c, s * .012); 
    else:
        for i in range(7): a = i / 6 * math.pi; ex, ey = x + s * .30 * math.cos(a), y - s * .70 - s * .26 * math.sin(a); line([(x, y - s * .55), (ex, ey)], OCH, s * .012); [area([(ex + s * .09 * math.cos(b), ey + s * .09 * math.sin(b)), (ex + s * .045 * math.cos(b + .4), ey + s * .045 * math.sin(b + .4)), (ex, ey), (ex + s * .045 * math.cos(b - .4), ey + s * .045 * math.sin(b - .4))], c, INK, 1) for b in np.arange(6) * 1.047]                  # ginkgo and paulownia as on the bricks: every leaf by itself
def hills(w, y, h, c, n=5, seed=1, a=220):
    r = random.Random(seed); x = -w * .1
    for i in range(n): q = w * 1.2 / n * r.uniform(.8, 1.3); t = h * r.uniform(.6, 1); area([(x - q * .3, y), (x + q * .1, y - t * .55), (x + q * .35, y - t), (x + q * .6, y - t * .62), (x + q * 1.05, y - t * .3), (x + q * 1.3, y)], c, INK, 2, a); [line([(x + q * .35 + q * .05 * k, y - t * (.95 - .1 * k)), (x + q * .4 + q * .08 * k, y - t * .5), (x + q * .5 + q * .09 * k, y - t * .1)], INK, 1.2, 90) for k in range(3)]; x += w / n
def aged(w, h, c='#5a4326', k=60):
    for _ in range(k): dot(R.uniform(0, w), R.uniform(0, h), R.uniform(4, 40), c, R.randint(3, 12))
# ---------------------------------------------------------------- name boards and shop cloths
BOARDS = '朱雀門 淮津 津館 景明塔 佛殿 經藏 禪堂 齋堂 青龍坊 白虎坊 建康大市 市樓 青瓷 錦署 漆器 米行 酒壚 藥肆 書肆 鐵作 魚肆 香藥 屐坊 筆墨 蘭亭別墅 流觴 清談堂 國學 醫館 丹房 算館 畫室 墨池 織室 餅肆 茶寮 船塢 門樓 弓弩'.split()
for t in BOARDS:
    with cell('board ' + t, 420, 168, '#20242a') as (w, h): box(9, 9, w - 18, h - 18, GOLD, 5); box(17, 17, w - 34, h - 34, RED, 2); text(t[::-1], w / 2, h / 2, min(128, (w - 44) / len(t) / 1.02), '#dcb462')  # boards were read from the right
for t, c in zip('瓷錦漆米酒藥書鐵魚香屐筆茶', (WHITE, '#6d2436', INK, SILK, BLUE, GREEN, PAPER, '#4a4640', '#8fa39a', OCH, SILK, WHITE, GREEN)):
    with cell('cloth ' + t, 150, 460, c) as (w, h): box(8, 8, w - 16, h - 16, WHITE if c in ('#6d2436', INK, BLUE, GREEN, '#4a4640', OCH) else RED, 3); text(t, w / 2, h * .36, 128, WHITE if c in ('#6d2436', INK, BLUE, GREEN, '#4a4640', OCH) else INK); lotus(w / 2, h * .78, 44, 8, w=1.5)
# ---------------------------------------------------------------- walls of the monastery and the houses
with cell('buddha wall', 1240, 760, '#c9b48e') as (w, h):                              # the teaching Buddha with two helpers and flying ones
    box(0, 0, w, h, '#9c4a35'); [dot(R.uniform(0, w), R.uniform(0, h), R.uniform(3, 6), WHITE, 120) for _ in range(160)]
    for r_, c in ((300, GREEN), (270, WHITE), (258, BLUE), (215, CIN), (180, GOLD)): C.drawOval(skia.Rect.MakeXYWH(w / 2 - r_ * .82, h * .50 - r_, r_ * 1.64, r_ * 2.0), P(c)); C.drawOval(skia.Rect.MakeXYWH(w / 2 - r_ * .82, h * .50 - r_, r_ * 1.64, r_ * 2.0), P(INK, 2))
    for k in range(22): a = k / 22 * 2 * math.pi; x, y = w / 2 + 196 * .82 * math.cos(a), h * .5 + 198 * math.sin(a); area([(x, y - 18), (x + 9, y), (x, y + 8), (x - 9, y)], (GREEN, WHITE)[k % 2], INK, 1.4)
    figure(w / 2, h * .86, 640, RED, WHITE, 1, sit=True, halo=GOLD, skirt=CIN); area([(w / 2 - 190, h * .86), (w / 2 + 230, h * .86), (w / 2 + 190, h * .95), (w / 2 - 150, h * .95)], GREEN); [area([(w / 2 - 170 + i * 48, h * .95), (w / 2 - 146 + i * 48, h * .87), (w / 2 - 122 + i * 48, h * .95)], (PINK, WHITE)[i % 2]) for i in range(8)]
    for s, r2, t2 in ((-1, GREEN, WHITE), (1, BLUE, GOLD)): figure(w / 2 + s * 330, h * .95, 480, r2, t2, -s, halo=WHITE, ribbon=True, skirt=PINK)
    for s in (-1, 1): figure(w / 2 + s * 500, h * .95, 380, '#7a4a30', OCH, -s, hat=False, halo=GREEN)
    for s in (-1, 1): C.save(); C.translate(w / 2 + s * 400, 130); C.rotate(s * 72); figure(0, 110, 250, WHITE, GREEN, -s, woman=True, ribbon=True, skirt=OCH); C.restore()
    aged(w, h)
with cell('flying ones', 1240, 300, '#8d4632') as (w, h):
    scroll_ = [dot(R.uniform(0, w), R.uniform(0, h), R.uniform(2, 5), WHITE, 130) for _ in range(120)]
    for i in range(4): x = 170 + i * 300; C.save(); C.translate(x, h * .46); C.rotate(78); figure(0, 130, 270, (WHITE, GREEN, BLUE, PINK)[i], (RED, GOLD, CIN, GREEN)[i], -1, woman=True, ribbon=True, skirt=(OCH, WHITE, PINK, BLUE)[i]); C.restore(); cloud(x - 60, h * .87, 34, (BLUE, GREEN)[i % 2])
    lotus(320, 60, 34); lotus(920, 60, 34); aged(w, h)
with cell('thousand buddhas', 760, 760, '#a5664a') as (w, h):
    n = 10; q = w / n
    for i in range(n):
        for j in range(n): x, y = (i + .5) * q, (j + .5) * q; c = (GREEN, BLUE, WHITE, INK)[(i + j) % 4]; C.drawCircle(x, y - 4, q * .42, P(c)); C.drawCircle(x, y - q * .22, q * .17, P((WHITE, CIN)[(i + j) % 2])); area([(x - q * .28, y + q * .34), (x - q * .16, y - q * .02), (x + q * .16, y - q * .02), (x + q * .28, y + q * .34)], (RED, OCH, '#6b3426')[(i * 2 + j) % 3], INK, 1.4); dot(x, y - q * .18, q * .1, SKIN); dot(x, y - q * .28, q * .06, INK); box(i * q, j * q, q, q, INK, 1.5, 140)
    aged(w, h)
with cell('lotus ceiling', 520, 520, '#3e5f6e') as (w, h):                             # the well in the ceiling: square in square round a lotus
    box(8, 8, w - 16, h - 16, GOLD, 6)
    for a, s, c in ((0, 250, CIN), (45, 176, GREEN), (0, 124, '#7a2c22')): C.save(); C.translate(w / 2, h / 2); C.rotate(a); C.drawRect(skia.Rect.MakeXYWH(-s, -s, 2 * s, 2 * s), P(c)); C.drawRect(skia.Rect.MakeXYWH(-s, -s, 2 * s, 2 * s), P(WHITE, 6)); C.restore()
    lotus(w / 2, h / 2, 112, 10, PINK, WHITE, INK, 2, 2.5); [lotus(x, y, 34, 6, WHITE, GOLD, INK, 1, 1.5) for x in (48, w - 48) for y in (48, h - 48)]
SAGES = '嵇康 阮籍 山濤 王戎 向秀 劉靈 阮咸 榮啟期'.split()
with cell('seven sages', 1500, 470, '#8b8a82') as (w, h):                              # raised lines in grey brick
    for y in range(0, h, 26):
        for x in range(-(y // 26 % 2) * 40, w, 80): box(x, y, 79, 25, '#7d7c74', 0, R.randint(60, 190))
    L = '#d8d4c4'
    for i, t in enumerate(SAGES):
        x = 105 + i * 185; tree(x - 86, h - 30, 400, 'ginkgo' if i % 2 else 'willow', '#a5a497'); figure(x + 6, h - 40, 380, '#a09e92', '#bdb9a8', 1 if i % 2 == 0 else -1, sit=True, line_='#3a3934'); text(t, x + 62, 90, 25, L, True)
        if i == 0: box(x - 40, h - 130, 130, 16, '#3a3934'); [line([(x - 38, h - 128 + k * 3), (x + 88, h - 128 + k * 3)], L, 1) for k in range(5)]                    # the qin
        if i in (1, 5): dot(x + 84, h - 62, 16, '#3a3934'); dot(x + 84, h - 66, 11, L)
        if i == 6: C.drawCircle(x + 40, h - 130, 32, P('#3a3934')); C.drawCircle(x + 40, h - 130, 24, P(L)); line([(x + 40, h - 130), (x - 40, h - 190)], '#3a3934', 6)                # the ruan
with cell('nymph', 1500, 420, '#c2a572') as (w, h):                                    # the nymph above the waves; the prince and his men on the bank
    box(0, 0, w, h, '#b9995f'); hills(w, h * .42, 90, '#7f8f6a', 9, 4); hills(w, h * .98, 60, '#6f7f5c', 8, 9)
    for j in range(5): line([(x, h * (.55 + .07 * j) + 6 * math.sin(x / 26 + j)) for x in range(520, w, 26)], '#6b6a4a', 2, 150)
    for i in range(7): tree(40 + i * 72, h * .80 + (i % 2) * 40, 170 + 40 * (i % 3), 'willow' if i % 2 else 'ginkgo', '#5e7a52')
    figure(330, h * .93, 230, '#7a3326', WHITE, 1); [figure(230 + i * 50, h * .95 - 8 * (i % 2), 190, (OCH, WHITE, GREEN)[i], RED, 1) for i in range(2)]; figure(800, h * .80, 260, WHITE, CIN, -1, woman=True, ribbon=True, skirt=PINK); figure(1130, h * .74, 210, GREEN, GOLD, -1, woman=True, ribbon=True, skirt=WHITE); lotus(690, h * .88, 26, 6); lotus(980, h * .9, 30, 6); [line([(1250 + i * 60, 90 + 12 * (i % 3)), (1268 + i * 60, 78 + 12 * (i % 3)), (1284 + i * 60, 92 + 12 * (i % 3))], INK, 3) for i in range(4)]; area([(1320, 250), (1440, 235), (1470, 300), (1340, 320)], RED); figure(1390, h * .74, 150, WHITE, GREEN, -1, sit=True); aged(w, h)
STORY = [('有虞二妃', 2), ('周室三母', 3), ('魯師春姜', 1), ('班女婕妤', 2)]
for n, (t, k) in enumerate(STORY):
    with cell(f'red panel {n + 1}', 300, 640, '#7e2016') as (w, h):                    # the red lacquer screen with black border
        box(0, 0, w, h, INK, 26); box(18, 18, w - 36, h - 36, GOLD, 3)
        for j in range(2):
            y = 300 + j * 300; box(30, y - 248, 54, 108, '#d9a63c'); text(t if j == 0 else ('孝子伯瑜', '列女古賢', '李善養孤', '楚莊樊姬')[n], 57, y - 194, 24, INK, True); line([(26, y + 6), (w - 26, y + 6)], GOLD, 3)
            for i in range(k if j == 0 else 2): figure(118 + i * 62 + (30 if k == 1 else 0), y, 200, (WHITE, OCH, GREEN)[(i + j + n) % 3], (GREEN, RED, INK)[(i + n) % 3], 1 if i % 2 == 0 else -1, woman=(i + j) % 2 == 0, ribbon=False, skirt=(CIN, WHITE, BLUE)[(i + n) % 3])
        aged(w, h, INK, 20)
with cell('landscape', 900, 420, PAPER) as (w, h):
    box(0, 0, w, h, '#cbb98c'); hills(w, h * .55, 190, '#93a07c', 6, 12, 190); hills(w, h * .8, 150, '#6f8764', 5, 7, 220); [tree(90 + i * 150, h * .92 - 20 * (i % 2), 130, 'willow' if i % 2 else 'ginkgo', '#4e6d4a') for i in range(6)]; line([(0, h * .9), (w * .3, h * .86), (w * .6, h * .93), (w, h * .88)], INK, 2); figure(420, h * .96, 80, WHITE, RED); aged(w, h)
with cell('cranes', 760, 420, '#d9cba4') as (w, h):
    for i in range(5):
        x, y, f = 90 + i * 140, 250 + 60 * (i % 2), 1 if i % 2 else -1; area([(x - 40 * f, y), (x - 10 * f, y - 30), (x + 40 * f, y - 18), (x + 56 * f, y + 6), (x, y + 26)], WHITE); area([(x - 40 * f, y), (x - 74 * f, y + 12), (x - 60 * f, y + 26), (x - 10 * f, y + 22)], INK, None); line([(x + 44 * f, y - 6), (x + 66 * f, y - 50), (x + 50 * f, y - 92), (x + 66 * f, y - 112)], WHITE, 9); line([(x + 44 * f, y - 6), (x + 66 * f, y - 50), (x + 50 * f, y - 92), (x + 66 * f, y - 112)], INK, 2); dot(x + 66 * f, y - 112, 8, RED); line([(x + 72 * f, y - 112), (x + 98 * f, y - 106)], INK, 3); [line([(x + d, y + 22), (x + d + 5 * f, y + 60), (x + d - 4 * f, y + 104)], INK, 2.5) for d in (-6, 12)]
    [line([(R.uniform(0, w), h), (R.uniform(0, w), h - 60)], GREEN, 2, 120) for _ in range(20)]; aged(w, h)
def beast(w, h, kind, c):
    if kind == 'tiger': pts = [(.06, .34), (.14, .22), (.26, .30), (.45, .36), (.66, .30), (.80, .36), (.92, .20), (.97, .28), (.86, .48), (.74, .56), (.80, .84), (.70, .86), (.62, .62), (.40, .62), (.34, .86), (.24, .86), (.26, .60), (.14, .52)]
    if kind == 'dragon': pts = [(.04, .30), (.12, .18), (.22, .24), (.30, .44), (.46, .54), (.60, .38), (.76, .32), (.88, .48), (.97, .70), (.90, .72), (.80, .52), (.68, .50), (.54, .68), (.38, .70), (.24, .58), (.14, .42)]
    if kind == 'bird': pts = [(.08, .30), (.16, .20), (.24, .30), (.34, .46), (.48, .40), (.62, .10), (.70, .30), (.60, .52), (.84, .34), (.97, .16), (.92, .44), (.70, .68), (.46, .72), (.30, .60), (.20, .44)]
    if kind == 'turtle': pts = [(.10, .40), (.18, .32), (.28, .42), (.40, .30), (.60, .28), (.76, .42), (.80, .60), (.88, .70), (.76, .72), (.72, .86), (.62, .86), (.60, .72), (.42, .72), (.38, .86), (.28, .86), (.30, .66), (.20, .52)]
    area([(x * w, y * h) for x, y in pts], c, INK, 4); cloud(w * .4, h * .16, 26, WHITE); cloud(w * .1, h * .92, 22, WHITE); dot(w * .12, h * .29, 5, INK)
    if kind == 'tiger': [line([(w * (.32 + .07 * i), h * .36), (w * (.34 + .07 * i), h * .46), (w * (.31 + .07 * i), h * .55)], INK, 5) for i in range(6)]
    if kind == 'turtle': [C.drawCircle(w * (.45 + .1 * (i % 3)), h * (.42 + .14 * (i // 3)), 20, P(INK, 3)) for i in range(6)]; line([(w * .7, h * .8), (w * .3, h * .9), (w * .2, h * .2), (w * .6, h * .12), (w * .8, h * .3)], CIN, 9)
    if kind == 'dragon': [line([(w * (.3 + .1 * i), h * .56), (w * (.27 + .1 * i), h * .84)], c, 10) for i in (0, 4)]; [line([(w * (.28 + .08 * i), h * .44), (w * (.30 + .08 * i), h * .56)], INK, 3) for i in range(7)]
for kind, c, bg in (('dragon', GREEN, '#d6c49a'), ('tiger', WHITE, '#a8583c'), ('bird', CIN, '#d6c49a'), ('turtle', '#55645a', '#c4ab78')):
    with cell(kind, 460, 300, bg) as (w, h): beast(w, h, kind, c); aged(w, h)
# ---------------------------------------------------------------- tile ends and small rounds
for n in ('eave lotus', 'eave face', 'eave human'):
    with cell(n, 200, 200, '#77787a') as (w, h):
        dot(100, 100, 98, '#808284'); C.drawCircle(100, 100, 90, P('#5a5b5d', 7))
        if n == 'eave lotus': lotus(100, 100, 78, 8, '#96989a', '#96989a', '#4b4c4e', 1, 4); dot(100, 100, 20, '#a5a6a8'); [dot(100 + 11 * math.cos(a), 100 + 11 * math.sin(a), 3, '#4b4c4e') for a in np.arange(6) * 1.047]
        else:
            g, d = '#a2a4a6', '#47484a'; area([(40, 80), (60, 40), (100, 30), (140, 40), (160, 80), (150, 130), (100, 168), (50, 130)], g, d, 4)
            for s in (-1, 1): dot(100 + s * 26, 84, 14 if n == 'eave face' else 7, d); dot(100 + s * 26, 84, 6 if n == 'eave face' else 3, g); line([(100 + s * 8, 66), (100 + s * 30, 58), (100 + s * 48, 68)], d, 7 if n == 'eave face' else 4)
            area([(90, 90), (110, 90), (116, 108), (84, 108)], g, d, 3); area([(64, 122), (100, 116), (136, 122), (126, 144), (74, 144)] if n == 'eave face' else [(78, 128), (100, 122), (122, 128), (100, 138)], d, None); n == 'eave face' and [area([(72 + i * 14, 122), (84 + i * 14, 122), (78 + i * 14, 136)], g, None) for i in range(4)]
with cell('ring face', 200, 200, '#6b4a22') as (w, h):                                                                        # the beast that holds the door ring: horns, heavy brows, a broad nose, fangs
    B, D, H = '#a97c34', '#5c3f1a', '#d9b05c'; box(0, 0, w, h, D)
    for s in (-1, 1):
        q = lambda *P: [(100 + s * x, y) for x, y in P]
        area(q((0, 34), (26, 12), (40, 34), (66, 8), (92, 22), (86, 44), (94, 74), (80, 108), (56, 128), (0, 128)), B); area(q((26, 40), (62, 22), (84, 28), (66, 38), (40, 54)), H, INK, 2); area(q((8, 58), (44, 48), (76, 60), (56, 66), (12, 72)), H, INK, 3)
        area(q((20, 76), (52, 68), (58, 80), (36, 90)), '#efe0b0', INK, 3); dot(100 + s * 40, 79, 6, INK); area(q((0, 74), (10, 78), (24, 104), (0, 110)), H, INK, 2); line(q((60, 92), (76, 88), (86, 74)), D, 4); line(q((52, 104), (70, 104), (82, 92)), D, 4); area(q((30, 116), (42, 116), (37, 134)), '#efe0b0', INK, 2)
    C.drawCircle(100, 146, 40, P(INK, 14)); C.drawCircle(100, 146, 40, P('#e0b860', 8))
with cell('drum skin', 256, 256, '#d8c08e') as (w, h): dot(128, 128, 126, '#d2b880'); C.drawCircle(128, 128, 112, P(RED, 16)); lotus(128, 128, 60, 8, CIN, WHITE); aged(w, h, k=20)
with cell('chess', 256, 256, '#b98a4c') as (w, h): [(line([(20 + i * 13.5, 20), (20 + i * 13.5, 236)], INK, 1.2), line([(20, 20 + i * 13.5), (236, 20 + i * 13.5)], INK, 1.2)) for i in range(17)]; [dot(20 + 13.5 * R.randint(0, 16), 20 + 13.5 * R.randint(0, 16), 6, (INK, WHITE)[i % 2]) for i in range(46)]                      # 17 lines, as then
with cell('star chart', 700, 700, '#1c2436') as (w, h):
    r = random.Random(3); [C.drawCircle(350, 350, q, P(GOLD, 2)) for q in (120, 215, 300, 338)]; C.drawCircle(392, 322, 215, P(CIN, 3)); [line([(350 + 120 * math.cos(a), 350 + 120 * math.sin(a)), (350 + 338 * math.cos(a), 350 + 338 * math.sin(a))], GOLD, 1, 150) for a in np.cumsum([r.uniform(.12, .33) for _ in range(28)])]
    for k in range(60):
        x, y = 350 + r.uniform(-310, 310), 350 + r.uniform(-310, 310)
        if math.hypot(x - 350, y - 350) > 320: continue
        pts = [(x, y)]; [pts.append((pts[-1][0] + r.uniform(-26, 26), pts[-1][1] + r.uniform(-26, 26))) for _ in range(r.randint(1, 5))]; C.drawPath(path(pts, soft=False), P(WHITE, 1.2, 150)); [dot(*q, 3.4, (GOLD, WHITE, CIN)[k % 3]) for q in pts]
with cell('circle sum', 420, 420, PAPER) as (w, h):                                   # the circle cut into ever more sides
    for k, c in ((6, RED), (12, BLUE), (24, INK)): C.drawPath(path([(210 + 150 * math.cos(i / k * 6.2832), 200 + 150 * math.sin(i / k * 6.2832)) for i in range(k)], True, False), P(c, 2))
    C.drawCircle(210, 200, 150, P(INK, 2.4)); line([(60, 200), (360, 200)], INK, 1.5); text('密率徑一百一十三', 210, 372, 26, INK); text('周三百五十五', 210, 402, 26, INK)
with cell('map', 700, 480, PAPER) as (w, h):                                          # hills, the river and the towns along it
    hills(w, 180, 70, '#9aa67e', 8, 3, 180); hills(w, 470, 60, '#9aa67e', 9, 8, 180)
    for d in range(-9, 10, 6): line([(0, 330 + d), (150, 290 + d), (300, 320 + d), (420, 250 + d), (560, 200 + d), (700, 210 + d)], BLUE, 4, 200)
    for t, x, y in (('建康', 420, 220), ('京口', 540, 160), ('石頭', 350, 250), ('會稽', 610, 380), ('廣陵', 520, 110), ('江陵', 90, 330), ('尋陽', 230, 350), ('吳郡', 600, 290)): box(x - 9, y - 9, 18, 18, RED, 3); text(t, x + 34, y, 24, INK)
def writing(name, w, h, lines, size, bg=PAPER, c=INK, rule=None, font=None, bold=False):
    with cell(name, w, h, bg):
        n = len(lines); s = w / n
        for i, t in enumerate(lines): x = w - s * (i + .5); rule and line([(x + s / 2, 8), (x + s / 2, h - 8)], rule, 1.4); text(t, x, h / 2 + (len(t) - max(map(len, lines))) * size * .52, size, c, True, .02, bold=bold, font=font)
        aged(w, h, k=14)
writing('orchid', 620, 300, ['永和九年歲在癸丑', '暮春之初會於會稽', '山陰之蘭亭修禊事', '也群賢畢至少長咸', '集此地有崇山峻領', '茂林脩竹又有清流', '激湍映帶左右引以', '為流觴曲水列坐其', '次雖無絲竹管弦之', '盛一觴一詠亦足以'], 33)
writing('sutra', 620, 260, ['如是我聞一時佛在', '舍衛國祇樹給孤獨', '園與大比丘眾千二', '百五十人俱爾時世', '尊食時著衣持缽入', '舍衛大城乞食於其', '城中次第乞已還至', '本處飯食訖收衣缽', '洗足已敷座而坐時', '長老須菩提在大眾'], 28, '#d8b762', INK, '#7a5a26')
writing('poem', 420, 420, ['採菊東籬下', '悠然見南山', '山氣日夕佳', '飛鳥相與還'], 70)
writing('big words', 460, 230, ['山水', '清音'], 104, WHITE)
writing('herbs', 420, 300, ['人參味甘', '黃連味苦', '甘草解毒', '當歸補血', '茯苓安神', '半夏止嘔'], 58)
writing('order', 300, 380, ['市令', '斗斛平', '日中開', '擊鼓散'], 66)
with cell('talisman', 150, 360, '#d9b64e') as (w, h): [line([(75 + 40 * math.sin(k * 1.3 + i), 40 + i * 24) for i in range(12)], CIN, 5) for k in range(2)]; text('敕', 75, 40, 50, CIN); C.drawCircle(75, 300, 26, P(CIN, 5))
# ---------------------------------------------------------------- cloth and borders
def pattern(name, bg, f, w=360, h=360, n=3):
    with cell(name, w, h, bg):
        q = w / n
        for i in range(-1, n + 1):
            for j in range(-1, int(h / q) + 1): C.save(); C.clipRect(skia.Rect.MakeXYWH(-PAD, -PAD, w + 2 * PAD, h + 2 * PAD)); C.translate((i + .5 + .5 * (j % 2)) * q, (j + .5) * q); f(q, i + j); C.restore()
def pearls(c, d, k): return lambda q, i: (C.drawCircle(0, 0, q * .44, P(c, q * .07)), [dot(q * .44 * math.cos(a), q * .44 * math.sin(a), q * .025, d) for a in np.arange(16) * .3927], lotus(0, 0, q * .26, 8, k, d, INK, 2, 1.2))
pattern('silk red', '#7c2331', pearls(GOLD, WHITE, CIN)); pattern('silk green', '#3f6250', pearls(GOLD, WHITE, PINK)); pattern('silk blue', '#33506a', pearls('#8fb0b8', WHITE, GOLD))
pattern('silk clouds', '#5b2a3d', lambda q, i: cloud(-q * .4, 0, q * .32, (GOLD, GREEN)[i % 2], 1 if i % 2 else -1, 2)); pattern('silk check', '#c3a45c', lambda q, i: (C.rotate(45), box(-q * .28, -q * .28, q * .56, q * .56, RED, 5), box(-q * .1, -q * .1, q * .2, q * .2, GREEN)))
with cell('stripes', 360, 240) as (w, h): [box(i * 30, -PAD, 30, h + 2 * PAD, (RED, WHITE, GREEN, WHITE)[i % 4]) for i in range(-1, 13)]
with cell('rug', 640, 420, '#7a2a22') as (w, h): box(14, 14, w - 28, h - 28, GOLD, 6); C.save(); C.translate(30, 30); scrollwork(w - 60, 60, GOLD, '#2e4a50', 8, 4); C.translate(0, h - 120); scrollwork(w - 60, 60, GOLD, '#2e4a50', 8, 4); C.restore(); [lotus(120 + i * 200, h / 2, 74, 8) for i in range(3)]
for n, c, bg in (('band vine', '#d9c79a', '#7a2a1e'), ('band green', '#e0d2a6', '#3d5f50'), ('band dark', GOLD, '#1f1b1a')):
    with cell(n, 640, 96, bg) as (w, h): scrollwork(w, h, c, bg, 8, 5); line([(0, 5), (w, 5)], c, 4); line([(0, h - 5), (w, h - 5)], c, 4)
with cell('band petals', 640, 96, '#5f7d6a') as (w, h): [area([(i * 40, 0), (i * 40 + 4, 56), (i * 40 + 20, 88), (i * 40 + 36, 56), (i * 40 + 40, 0)], (PINK, WHITE)[i % 2], INK, 2) for i in range(16)]
with cell('waves', 640, 200, '#4c6a66') as (w, h): [C.drawCircle(i * 40 + 20 * (j % 2), j * 22 + 30, 30 - 8 * k, P(('#7f9d92', '#2f4a48')[k % 2], 3)) for j in range(9) for i in range(17) for k in range(3)]
with cell('red deities', 420, 300, '#7e2016') as (w, h): [figure(80 + i * 130, h - 16, 250, (GREEN, INK, OCH)[i], WHITE, (1, -1, 1)[i], ribbon=False) for i in range(3)]
with cell('persimmon ear', 256, 160, '#7a1d14') as (w, h): C.drawOval(skia.Rect.MakeXYWH(4, 4, w - 8, h - 8), P(INK, 18)); cloud(90, 84, 30, GOLD); cloud(168, 84, 30, GOLD, -1)
# ---------------------------------------------------------------- the sheet
rects = {}
def lay(K):
    x = y = tall = 0; out = []
    for (n, w, h, bg), pic in sorted(kept, key=lambda k: (-k[0][2], -k[0][1])):
        w, h = round(w * K), round(h * K)
        if x + w + 2 * PAD > N: x, y, tall = 0, y + tall, 0
        tall = max(tall, h + 2 * PAD); out.append((n, x, y, w, h, pic)); x += w + 2 * PAD
    return out, y + tall
K = 1.; 
while lay(K)[1] > N: K -= .01
surf = skia.Surface(N, N); S = surf.getCanvas(); S.clear(col('#4a3a28'))
for n, x, y, w, h, pic in lay(K)[0]: rects[n] = [round(v / N, 5) for v in (x + PAD, y + PAD, w, h)]; S.save(); S.clipRect(skia.Rect.MakeXYWH(x, y, w + 2 * PAD, h + 2 * PAD)); S.translate(x + PAD, y + PAD); S.scale(K, K); S.translate(-PAD, -PAD); S.drawPicture(pic); S.restore()
a = surf.toarray()[:, :, :3].astype('f4'); r = np.random.default_rng(1); a *= 1 + .035 * cv2.resize(r.standard_normal((2048, 2048)).astype('f4'), (N, N)) [..., None] + .03 * cv2.resize(r.standard_normal((160, 160)).astype('f4'), (N, N), interpolation=cv2.INTER_CUBIC)[..., None]; a = a.clip(0, 255).astype('u1')
if surf.toarray()[0, 0, 0] is None: pass
cv2.imwrite(f'{OUT}/fine/paint.webp', a, [cv2.IMWRITE_WEBP_QUALITY, 86]); cv2.imwrite(f'{OUT}/small/paint.webp', cv2.resize(a, (2048, 2048), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 84])
open(f'{OUT}/../paint.js', 'w').write('// Written by tools/paint.py: where each picture lies on the painted sheet, as [x, y, w, h].\nexport const PAINT = ' + json.dumps(rects, ensure_ascii=False).replace('], "', '],\n  "') + ';\n'); print(len(rects), 'pictures, scale', round(K, 2))
