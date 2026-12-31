"""Tang, about 750: what people wear. Nothing here is used for any other dynasty.
Men: the round-collared robe (yuanlingpao) with a leather belt and black boots, and the black head cloth (futou) with two tails. Work: the same robe short, or a crossed jacket with trousers.
Women: a small jacket with narrow sleeves, a skirt tied high above the breast, a long shawl; hair put up high. Fashionable women also wore the men's robe.
West: caftans with turned-back collars and pointed felt hats, of the Sogdian traders."""
import numpy as np
from scipy.ndimage import gaussian_filter1d
from body import A, B, BLACK, C, GOLD, HAIR, JADE, LEATHER, RED, SKIN, STEEL, STRAW, WHITE, WOOD, Piece, ball, crowded, join, sheet, smooth, tube, IX

g = lambda x, s: np.exp(-(x / s) ** 2)


# ---------------------------------------------------------------- heads
def futou(b, soft=0, what=BLACK, tails=.17):
    """black gauze: tight round the forehead, two lobes over the knot of hair, two tails behind"""
    low = lambda a: .50 - .42 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 1.7) - .30 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - 1.6) / 1.2)
    def f(a, e, r, h): back = .5 - .5 * np.cos(a); up = g(e - 1.12, .42) * (.55 + .45 * back); side = abs(np.cos(e) * np.sin(a)); return max(r, .088) + .010 + up * (.062 - soft * .02) * (1 - .30 * g(side, .10)) + .004 * g(e - .5, .12)
    cap = b.dome(f, what, low); c = b.crown; out = [cap]; band = b.dome(lambda a, e, r, h: max(r, .086) + .0135, what, low, n=4); lo = band.x.reshape(4, -1, 3)
    out.append(ball(c + [0, .098, -.004], (.020, .012, .014), what)); 
    for s in (-1, 1): p = c + [s * .012, .104, -.006]; t = np.linspace(0, 1, 7); way = np.c_[p[0] + s * t * .035, p[1] + .022 * np.sin(t * 2.2), p[2] - tails * t]; G = np.array([[q + [k * (.011 + .007 * u), 0, 0] for k in (-1, 0, 1)] for q, u in zip(way, t)]); pc = sheet(G, False, what); pc.w[:, IX["Tail"]] = np.repeat(1 - smooth((t - .3) / .5), 3); pc.w[:, IX["Tail1"]] = 1 - pc.w[:, IX["Tail"]]; out.append(pc)
    return [q if q.w.any() else q.on(Head=1) for q in out]


def cap_of_hair(b, puff=.010, high=0, what=HAIR, n=30, m=48, back=0, side=0):
    """hair combed up; its edge goes under the skin at the hairline"""
    def f(a, e, r, h): k = smooth((h - .35) / .5); top = smooth((e - .1) / 1.0); fr = .5 + .5 * np.cos(a); return r - .004 + k * (.006 + puff + high * top * (.35 + .65 * fr) + back * (1 - fr) * smooth((e + .6) / .6) + side * g(abs(np.sin(a)) - 1, .4) * smooth((e + .1) / .5))
    p = b.dome(f, what, -.75, n, m); th = np.arctan2(p.x[:, 0] - b.crown[0], -(p.x[:, 1] - b.crown[1])); p.uv = np.c_[th * .09, p.x[:, 2]]; return p


def knot(b, wrap=C): c = b.crown + [0, .015, .098]; return [ball(c + [0, 0, .012], (.026, .026, .030)).on(Head=1), tube([c + [0, 0, -.012], c + [0, 0, .008]], .022, 12, wrap).on(Head=1), tube([c + [-.045, 0, .012], c + [.045, 0, .012]], .0028, 6, WOOD).on(Head=1)]


def cloth_cap(b, what=C, knot_front=False):
    """a square of cloth bound round the head, for work"""
    low = lambda a: .42 - .34 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 1.6) - .30 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - 1.6) / 1.2); f = lambda a, e, r, h: max(r, .086) + .010 + .022 * g(e - 1.35, .35) + .0022 * np.sin(a * 7 + e * 5) * np.cos(e); c = b.crown; y = -1 if knot_front else 1; p = [b.dome(f, what, low).on(Head=1), ball(c + [0, y * (.103), .035 if knot_front else -.005], (.018, .012, .013), what).on(Head=1)]
    for s in (-1, 1): q = c + [s * .01, y * .108, .036 if knot_front else -.006]; p.append(tube([q, q + [s * .026, y * .012, .012 if knot_front else -.022], q + [s * .045, y * .012, .010 if knot_front else -.06]], [.008, .010, .005], 6, what, .4).on(Head=1))
    return p


def straw_hat(b):
    c = b.crown + [0, 0, .055]; r = np.r_[.002, .05, .10, .15, .20, .235, .238]; z = np.r_[.105, .075, .043, .012, -.018, -.040, -.046]; a = np.linspace(0, 2 * np.pi, 32, endpoint=False); G = np.array([[(c[0] + k * np.sin(t), c[1] - k * np.cos(t), c[2] + h) for t in a] for k, h in zip(r, z)]); top = sheet(G, True, STRAW, flip=False); top.uv = np.c_[np.tile(a * .15, 7), np.repeat(r, 32)]; low = Piece(top.x - [0, 0, .004], top.tri[:, ::-1], top.uv, STRAW); J = b.J["Head"]; strap = tube([c + [.082, -.02, -.03], J + [.070, -.030, .02], J + [.035, -.075, -.025], J + [0, -.088, -.035], J + [-.035, -.075, -.025], J + [-.070, -.030, .02], c + [-.082, -.02, -.03]], .0022, 5, LEATHER); return [top.on(Head=1), low.on(Head=1), strap.on(Head=1)]


def felt_hat(b):
    """the pointed hat of the western traders, with a turned-up brim"""
    low = lambda a: .34 - .22 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 1.6) - .16 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - 1.6) / 1.2); cone = b.dome(lambda a, e, r, h: max(r, .088) + .010 + .115 * smooth((e - .55) / 1.0) ** 1.6, A, low).on(Head=1); brim = b.dome(lambda a, e, r, h: max(r, .088) + .017 + .010 * smooth((e - low(a)) / .3), C, low, n=26); rows = 26; keep = brim.tri[(brim.tri // 40 < 7).all(1)]; brim.tri = keep; return [cone, brim.on(Head=1)]


def beard(b, long=.10, wide=1., lip=True):
    """hairs in thin tapering strands from the chin, and a moustache"""
    R = np.random.default_rng(4); out = []; y = lambda x, z: b.front(x, z, over=b.skull); J = b.J["Head"]; zc = min(z for z in np.arange(J[2] - .06, J[2] + .02, .002) if y(0, z) < J[1] - .085)      # the edge of the chin
    for i in range(26): x = R.normal(0, .015 * wide); x = np.clip(x, -.032, .032); z = zc + .006 + R.uniform(0, .010) + abs(x) * .25; p = np.array([x, y(x, z) + .004, z]); l = long * R.uniform(.7, 1.05) * (1 - abs(x) * 12); t = np.linspace(0, 1, 6); out.append(tube(np.c_[p[0] * (1 - .35 * t) + R.normal(0, .003) * t, p[1] - .010 * np.sin(t * 1.6) + .012 * t * t, p[2] - l * t], .0042 * (1 - t) ** .6 + .0004, 5))
    if lip:
        zl = J[2] + .034                                                           # between nose and mouth
        for s in (-1, 1):
            for i in range(12): x0 = s * R.uniform(.002, .017); z = zl + R.uniform(-.002, .004); p = np.array([x0, y(x0, z) + .0015, z]); t = np.linspace(0, 1, 6); xs = p[0] + s * (.026 * t); out.append(tube(np.c_[xs, [min(y(q, z - .030 * k ** 2 * (.6 + long * 4)), p[1] + .02) - .0015 + .0015 * k for q, k in zip(xs, t)], p[2] - .016 * t - .022 * t ** 3 * (.4 + long * 6)], .0017 * (1 - t) ** .5 + .0003, 5))
    p = join(out); return p.on(MJaw=.0, Head=1)


def bun(b, kind):
    c = b.crown; H = []; pin = lambda p, q, r=.0025, what=GOLD: tube([p, q], r, 6, what)
    if kind == "high":                                                             # one tall coil that leans forward
        t = np.linspace(0, 1, 12); way = c + np.c_[0 * t, .035 - .075 * t ** 2 + .02 * np.sin(t * np.pi), .075 + .115 * np.sin(t * 1.75)]; H += [tube(way, .036 * (1 - .35 * t) * (1 + .1 * np.sin(t * 9)), 14, flat=1.25), ball(way[-1] + [0, -.004, -.004], (.032, .024, .024)), tube(c + np.c_[.040 * np.cos(t * 6.28), .030 + .036 * np.sin(t * 6.28), .088 + 0 * t], .0075, 7, C)]
        for s in (-1, 1): H += [pin(c + [s * .02, .015, .13], c + [s * .085, .02, .155]), ball(c + [s * .088, .02, .157], (.007, .004, .009), GOLD, 5, 8), tube([c + [s * .088, .02, .150], c + [s * .090, .018, .112]], .0014, 4, GOLD)]
        for k, (x, y, z) in enumerate(((0, -.052, .098), (.014, -.046, .100), (-.014, -.046, .100), (0, -.045, .110), (.008, -.052, .108), (-.008, -.052, .108))): H.append(ball(c + [x, y, z], (.012, .009, .011), RED if k else GOLD, 5, 8))
    if kind == "loops":                                                            # two upright rings
        for s in (-1, 1): t = np.linspace(0, 1, 18); H.append(tube(c + np.c_[s * (.030 + .032 * np.sin(t * 2 * np.pi) * .55 + .018 * np.sin(t * np.pi)), .018 + .012 * np.cos(t * 2 * np.pi), .080 + .060 * (1 - np.cos(t * 2 * np.pi)) * .78], .0135, 9))
        H += [tube(c + np.c_[s_ * .05, 0 * s_ + .015, .092 + 0 * s_], .010, 8, C) for s_ in [np.linspace(-1, 1, 5)]]; H += [ball(c + [0, -.030, .098], (.016, .008, .013), GOLD, 7, 10), ball(c + [0, -.036, .098], (.006, .006, .006), RED, 5, 8)]
    if kind == "side":                                                             # the falling-horse knot, over one side
        t = np.linspace(0, 1, 12); H += [tube(c + np.c_[-.01 + .085 * np.sin(t * 2.0), .02 - .03 * t, .078 + .045 * np.sin(t * 2.6) - .035 * t], .034 * (1 - .25 * t), 13, flat=1.1), ball(c + [.068, -.012, .072], (.030, .026, .028)), pin(c + [-.02, .02, .125], c + [.10, 0, .13]), ball(c + [.030, -.034, .108], (.013, .010, .012), RED, 5, 8), ball(c + [.045, -.034, .102], (.011, .009, .010), RED, 5, 8)]
    if kind == "low": H += [ball(c + [0, .062, .070], (.040, .034, .036)), tube([c + [-.055, .062, .078], c + [.055, .066, .084]], .0028, 6, WOOD), tube(c + np.c_[.034 * np.cos(np.linspace(0, 6.28, 12)), .050 + .022 * np.sin(np.linspace(0, 6.28, 12)), .056 + .02 * np.sin(np.linspace(0, 6.28, 12))], .006, 6, C)]
    if kind == "pair":                                                             # two balls above the ears: maids and children
        for s in (-1, 1): H += [ball(c + [s * .062, .012, .062], (.027, .027, .030)), tube(c + np.c_[s * (.048 + .010 * np.cos(np.linspace(0, 6.28, 12))), .012 + .022 * np.sin(np.linspace(0, 6.28, 12)), .046 + .017 * np.cos(np.linspace(0, 6.28, 12))], .0045, 6, C)] + [tube([c + [s * .066, .02, .045], c + [s * .080, .024, .01], c + [s * .078, .026, -.03]], [.004, .005, .003], 5, C, .4)]
    return [p.on(Head=1) for p in H]


# ---------------------------------------------------------------- bodies
def belt(b, h=.10, plates=GOLD, what=BLACK, tail=True):
    z = b.J["L Thigh"][2] + h; r = b.ring(z, .030, .005, what); out = [r]; n = 40
    if plates:
        for j in range(0, n, 3): a = 2 * np.pi * j / n; R = r.R[j] + .003; q = np.array([[((R + e) * np.sin(a + u), r.cy - (R + e) * np.cos(a + u), z + v) for u in (-.07, -.06, .06, .07)] for v, e in ((-.012, -.003), (-.011, .002), (.011, .002), (.012, -.003))]); p = sheet(q, False, plates); p.w = b.follow(p.x) * 0; p.w[:, IX["Spine"]] = 1; p.w = near(r, p.x); out.append(p)
    return out


def near(p, x):
    from scipy.spatial import cKDTree
    return p.w[cKDTree(p.x).query(x)[1]]


def band(b, vee, x1, z1, width=.045, what=C):
    """the crossed collar: the wearer's left side lies on top and goes on to the right hip, as everywhere in China; the other side goes under it"""
    N = b.J["Neck"]; r0 = b.neck()((np.pi / 2, 0.)).item() + .014; edge = lambda s, u: (s * (r0 * (1 - u) ** .9 + width * .30), N[2] - vee * u ** 1.1 - width * .12); u = np.linspace(.06, 1, 16); low = [edge(1, k) for k in u]; k = np.linspace(0, 1, 12)[1:]; a = low[-1]; over = low + [(a[0] + (x1 - a[0]) * t, a[1] + (z1 - a[1]) * t) for t in k]; under = [edge(-1, k) for k in u]
    for q in (over, under): q[:] = list(zip(gaussian_filter1d([p[0] for p in q], 1.2, mode="nearest"), gaussian_filter1d([p[1] for p in q], 1.2, mode="nearest"), [False] * len(q)))
    return [b.lay(under[:-1], width, what, .004, rows=5, thick=.001), b.lay(over, width, what, .0065, rows=5, thick=.0015)]


def cut(p, below): t = p.tri[(p.x[p.tri][:, :, 2] > below).all(1)]; q = Piece(p.x, t, p.uv, p.what, p.w, p.trim, p.tone, p.soft); return q


def boots(b, high=.315, what=BLACK, sole=LEATHER): return [b.shoe("L", high, what=what, sole=sole), b.shoe("R", high, what=what, sole=sole)]


def shoes(b, what=BLACK, lip=0, sole=LEATHER): return [b.shoe("L", .062, what=what, lip=lip, sole=sole), b.shoe("R", .062, what=what, lip=lip, sole=sole)]


def ties(b, z, long, x=0, what=C, w=.022):
    out = [ball([x, b.front(x, z) - .008, z], (.020, .008, .013), what, 6, 10)]; out[0].w = b.follow(out[0].x)
    for s in (-1, 1): t = np.linspace(0, 1, 14); out.append(b.lay([(x + s * (.008 + .022 * k), z - .008 - long * k * (1 - .12 * (s > 0)), False) for k in t], w, what, .007, w=lambda q: b.skirt(q, b.follow(q) * np.array([n in ("Pelvis", "Spine", "Spine1", "Spine2") for n in IX]) + 1e-6)))
    for q in out: q.tie = 1
    return out


def robe(b, long=-.66, head=None, plates=GOLD, cuff=.095, hem=.40, sleeve=.12, slit=.42, wide=0, shoe=boots, legs=.13, **k):
    F = b.sex == "F"; lo = b.lower(b.J["L Thigh"][2] + .10, .12, leg=.105, what=B); t = b.top(long, chest=.265 if F else .305, hem=hem - .05 * F, cuff=cuff, sleeve=sleeve, slit=slit, belt=.09, tight=.32, wide=wide, band=.020, **k); be = belt(b, .09, plates); return crowded([cut(lo, .285), t]) + be + shoe(b) + [b.bare()] + (head(b) if head else [])


def official(b): return robe(b, -.76, futou, cuff=.12, sleeve=.13)
def townsman(b): return robe(b, -.62, lambda b: futou(b, .6), None)
def scholar(b):
    ps = robe(b, -.80, futou, None, cuff=.15, sleeve=.14); return ps
def elder(b): return robe(b, -.70, lambda b: futou(b, 1) + [beard(b, .13)], None, cuff=.13, sleeve=.135, slit=.34)
def lady_in_robe(b): return robe(b, -.64, futou, GOLD, cuff=.075, sleeve=.105)


def caftan(b):
    ps = robe(b, -.52, felt_hat, GOLD, cuff=.075, sleeve=.105, slit=.30); T = b.J["Neck"][2]                 # turned-back collar on both sides, broad bands down the front and at the hem
    for s in (-1, 1): ps.append(b.lay([(s * (.052 + .048 * np.sin(k * np.pi) * .8 + .0 * k), T - .035 - .185 * k, False) for k in np.linspace(0, 1, 10)], .075, C, .006, thick=.004))
    ps.append(b.lay([(-.012, z, False) for z in np.linspace(T - .10, b.J["L Thigh"][2] - .50, 34)], .050, C, .005)); return ps


def worker(b, hat=None, hold=.105):
    """crossed jacket to the hips, tied with a cloth, trousers bound at the shin, straw shoes"""
    hp = b.J["L Thigh"][2]; lo = b.lower(hp + .10, .20, leg=.125, what=B); t = b.top(-.24, chest=.30, hem=.345, cuff=.105, sleeve=.125, slit=.10, neck="vee", vee=.17, band=.040, belt=.085, tight=.30, arm=.80); N = b.J["Neck"][2]; ps = crowded([lo, t]); ps += band(b, .17, -.115, hp + .115, .042) + [b.ring(hp + .085, .045, .006, C)]; ps[-1].soft[:] = 1; ps += ties(b, hp + .085, .20, .05, C, .026)
    for s in "LR":                                                                  # shins bound with strips of cloth
        q = b.sx[b.sx[:, 0] * b.J[s + " Foot"][0] > 0]; rows = []
        for z in np.linspace(.085, .30, 9): m = b.slice(max(z, .12), s); c, h = (m.max(0) + m.min(0)) / 2, (m.max(0) - m.min(0)) / 2 + .009 + .003 * (int(z * 37) % 2); rows.append([[c[0] + h[0] * np.cos(a), c[1] + h[1] * np.sin(a), z] for a in np.linspace(0, 2 * np.pi, 16, endpoint=False)])
        p = sheet(np.array(rows), True, WHITE); p.w[:, IX[s + " Calf"]] = 1; p.tone[:] = .75; ps.append(p)
    return ps + shoes(b, STRAW, sole=STRAW) + [b.bare(arms=.20), b.bare(arms=-9, chest=N - .20)] + (hat(b) if hat else [cap_of_hair(b)] + knot(b))


def porter(b): return worker(b, lambda b: cloth_cap(b, C))
def farmer(b): return worker(b, straw_hat)
def shopman(b): return with_apron(b, worker(b, lambda b: futou(b, .8, tails=.08)))


def with_apron(b, ps, top=None, long=.50, what=WHITE):
    hp = b.J["L Thigh"][2]; z0 = (hp + .105) if top is None else top; G = []
    for z in np.linspace(z0, z0 - long, 20):
        half = .155 + .03 * (z0 - z) / long; G.append([[x, b.front(x, z) - .013, z] for x in np.linspace(-half, half, 13)])
    from scipy.ndimage import gaussian_filter
    G = np.array(G); G[..., 1] = np.minimum(G[..., 1], gaussian_filter(G[..., 1], 1.5) - .002); p = sheet(G, False, what); p.w = b.skirt(p.x, b.follow(p.x) * np.array([n in ("Pelvis", "Spine", "Spine1") for n in IX]) + 1e-6 * (np.arange(len(IX)) == 0)); p.w /= p.w.sum(1, keepdims=True); p.soft[:] = 1; n = np.cross(p.x[p.tri[:, 1]] - p.x[p.tri[:, 0]], p.x[p.tri[:, 2]] - p.x[p.tri[:, 0]]).sum(0); p.tri = p.tri if n[1] < 0 else p.tri[:, ::-1]; r = b.ring(z0 - .008, .028, .012, what, last=b.sex == 'F'); r.soft[:] = 1; return [q for q in ps if not getattr(q, 'tie', 0)] + [p, r]


def ruqun(b, hair="low", waist=.300, width=.62, shawl=False, hem=.015, puff=.012, high=.012, wide=0, cuff=.075, half=False, back=0, side=0, plain=False):
    """small jacket, high skirt with a band and ties, shawl"""
    hp = b.J["L Thigh"][2]; N = b.J["Neck"][2]; t = b.top(.10, chest=.240, hem=.24, cuff=cuff, sleeve=.092, neck="vee", vee=.135, band=.026, wide=wide, arm=1.0 if not plain else .86); s = b.lower(hp + waist, hem, width=width, what=B); z = hp + waist; r = b.ring(z - .022, .050, .005, C, last=True); r.soft[:] = 1; ps = crowded([t, s]) + band(b, .135, -.03, z - .01, .034) + [r] + ties(b, z - .03, .52 if not plain else .30, 0, C, .026)
    if shawl:                                                                       # over both shoulders, low across the back, the ends hang in front
        S = b.J["L UpperArm"]; y = S[1]; w = [(.155, y - .17, hp + .02), (.150, y - .19, hp + .22), (.150, y - .17, hp + .38), (.150, y - .10, N - .07), (.155, y - .01, N - .025), (.150, y + .09, N - .09), (.09, y + .15, N - .22), (0, y + .16, N - .27)]; m = [(-a, c, d) for a, c, d in w[:-1]][::-1]; ps.append(b.wrap(w + m, .13, A if plain else C, .013, rows=6, steps=70, waves=.010)); ps[-1].what[:] = WHITE if plain else C
    return ps + shoes(b, C, lip=.03) + [b.bare(arms=.05 if not plain else .16), b.bare(arms=-9, chest=N - .17), cap_of_hair(b, puff, high, back=back, side=side)] + bun(b, hair)


def lady(b): return ruqun(b, "high", shawl=True, width=.70, high=.022, puff=.014, side=.010)
def lady_loops(b): return ruqun(b, "loops", shawl=True, width=.66, high=.014)
def housewife(b): return ruqun(b, "side", width=.58, hem=.05, side=.012, high=.012)
def workwoman(b): return with_apron(b, ruqun(b, "low", waist=.20, width=.47, hem=.13, plain=True), b.J["L Thigh"][2] + .19, .52)
def maid(b): return ruqun(b, "pair", waist=.30, width=.52, hem=.06, puff=.006, high=.004)
def granny(b): return ruqun(b, "low", waist=.20, width=.50, hem=.06, puff=.004, high=.002, plain=False, cuff=.095)


def monk(b):
    """grey robe, over it the patched mantle that leaves the right shoulder free"""
    hp = b.J["L Thigh"][2]; N = b.J["Neck"][2]; lo = b.lower(hp + .10, .06, leg=.12, what=B); t = b.top(-.74, chest=.31, hem=.42, cuff=.13, sleeve=.135, slit=0, neck="vee", vee=.17, band=.040, wide=.12); S = b.J["L UpperArm"]; y = S[1]; ps = crowded([lo, t]) + band(b, .17, -.13, hp + .10, .045, A); ps[1].what[ps[1].what == C] = A
    way = [(.13, y - .12, N - .035), (.06, y - .19, N - .16), (-.06, y - .20, N - .31), (-.17, y - .13, hp + .16), (-.21, y, hp + .10), (-.15, y + .13, hp + .17), (0, y + .18, N - .33), (.09, y + .15, N - .17), (.135, y + .05, N - .035), (.135, y - .05, N - .025)]; ps.append(b.wrap(way, [.12, .22, .34, .42, .44, .42, .34, .22, .12, .11], C, .010, rows=9, steps=64, waves=.006)); return ps + shoes(b, B) + [b.bare(), b.bare(arms=-9, chest=N - .20)]


def guard(b):
    """short robe, breast and back of laced leather plates, red cloth round the brow"""
    ps = robe(b, -.46, None, STEEL, cuff=.075, sleeve=.11, slit=.24, hem=.38); hp, N, y = b.J["L Thigh"][2], b.J["Neck"][2], b.J["Spine2"][1]
    for bk in (False, True):
        G = np.array([[[x, b.front(x, z, bk) + (.012 if bk else -.012), z] for x in np.linspace(-h, h, 13)] for z, h in zip(np.linspace(N - .11, hp + .12, 16), np.r_[.10, .115, .13, np.full(13, .150)])]); p = sheet(G, False, LEATHER); n = np.cross(p.x[p.tri[:, 1]] - p.x[p.tri[:, 0]], p.x[p.tri[:, 2]] - p.x[p.tri[:, 0]]).sum(0)[1]; p.tri = p.tri if (n > 0) == bk else p.tri[:, ::-1]; p.w = b.follow(p.x) * np.array([k in ("Pelvis", "Spine", "Spine1", "Spine2") for k in IX]) + 1e-6 * (np.arange(len(IX)) == IX["Spine1"]); p.w /= p.w.sum(1, keepdims=True); p.soft[:] = .6; ps.append(p)
        if not bk:
            for s in (-1, 1): c = np.array([s * .068, b.front(s * .068, N - .20) - .016, N - .20]); a = np.linspace(0, 2 * np.pi, 20, endpoint=False); q = sheet(np.array([[c + [r * np.cos(t), e, r * np.sin(t)] for t in a] for r, e in ((.052, .006), (.050, -.004), (.040, -.006), (.036, -.003), (.001, -.012))]), True, STEEL, flip=True); q.w = b.follow(q.x) * 0; q.w[:, IX["Spine2"]] = 1; ps.append(q)
    for s in (-1, 1): ps.append(b.wrap([(s * .085, y - .16, N - .13), (s * .095, y - .10, N - .055), (s * .095, y, N - .02), (s * .09, y + .10, N - .06), (s * .085, y + .15, N - .13)], .040, LEATHER, .010, rows=3, steps=16)); ps[-1].w = b.follow(ps[-1].x)
    c = b.dome(lambda a, e, r, h: max(r, .086) + .008, RED, lambda a: .36 - .20 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 2.4), n=26); c.tri = c.tri[(c.tri // 40 < 5).all(1)]; k = b.crown + [0, .098, .0]; tails = [tube([k, k + [s * .02, .015, -.05], k + [s * .03, .010, -.12]], [.008, .012, .008], 6, RED, .35) for s in (-1, 1)]; return ps + [c.on(Head=1), cap_of_hair(b, .004)] + knot(b, RED) + [t.on(Tail=1) for t in tails]


def child(b, girl=False):
    hp = b.J["L Thigh"][2]; N = b.J["Neck"][2]
    if girl: return ruqun(b, "pair", waist=.30, width=.50, hem=.10, puff=.006, high=.004, plain=True)
    lo = b.lower(hp + .10, .13, leg=.13, what=B); t = b.top(-.30, chest=.30, hem=.36, cuff=.10, sleeve=.12, slit=.12, neck="round", band=.020, belt=.09, tight=.28); r = b.ring(hp + .09, .035, .006, C); r.soft[:] = 1; return crowded([lo, t]) + [r] + ties(b, hp + .09, .16, .04, C, .022) + shoes(b) + [b.bare(arms=.08, legs=.16), cap_of_hair(b, .004)] + bun(b, "pair")


def girl(b): return child(b, True)


WEAR = {                                                                           # who: (how it is made, body, what the page has to know)
    "official": (official, "M", dict(silk=1)), "townsman": (townsman, "M", {}), "scholar": (scholar, "M", dict(border=.09)), "elder": (elder, "M", dict(grey=1)),
    "porter": (porter, "M", {}), "farmer": (farmer, "M", {}), "shopman": (shopman, "M", {}), "guard": (guard, "M", {}), "monk": (monk, "M", dict(bald=1)), "sogdian": (caftan, "M", dict(far=1, silk=1)),
    "lady": (lady, "F", dict(silk=1)), "lady_loops": (lady_loops, "F", dict(silk=1)), "housewife": (housewife, "F", {}), "workwoman": (workwoman, "F", {}), "maid": (maid, "F", {}), "granny": (granny, "F", dict(grey=1)), "lady_in_robe": (lady_in_robe, "F", dict(silk=1)),
    "boy": (child, "M", dict(child=1)), "girl": (girl, "F", dict(child=1)),
}
