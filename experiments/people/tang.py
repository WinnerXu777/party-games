"""Tang, about 750: what people wear. Nothing here is used for any other dynasty.
Men: the round-collared robe (yuanlingpao) with a leather belt and black boots, and the black head cloth (futou) with two tails. Work: the same robe short, or a crossed jacket with trousers.
Women: a small jacket with narrow sleeves, a skirt tied high above the breast, a long shawl; hair put up high. Fashionable women also wore the men's robe.
West: caftans with turned-back collars and pointed felt hats, of the Sogdian traders."""
from parts import *                                                                # noqa: F403

# ---------------------------------------------------------------- heads
def futou(b, soft=0, what=BLACK, tails=.17):
    """black gauze: tight round the forehead, two lobes over the knot of hair, two tails behind"""
    low = lambda a: .50 - .42 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 1.7) - .30 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - 1.6) / 1.2)
    def f(a, e, r, h): back = .5 - .5 * np.cos(a); up = g(e - 1.12, .42) * (.55 + .45 * back); side = abs(np.cos(e) * np.sin(a)); return max(r, .088) + .010 + up * (.062 - soft * .02) * (1 - .30 * g(side, .10)) + .004 * g(e - .5, .12)
    cap = b.dome(f, what, low); c = b.crown; out = [cap]; band = b.dome(lambda a, e, r, h: max(r, .086) + .0135, what, low, n=4); lo = band.x.reshape(4, -1, 3)
    out.append(ball(c + [0, .098, -.004], (.020, .012, .014), what)); 
    for s in (-1, 1): p = c + [s * .012, .104, -.006]; t = np.linspace(0, 1, 7); way = np.c_[p[0] + s * t * .035, p[1] + .022 * np.sin(t * 2.2), p[2] - tails * t]; G = np.array([[q + [k * (.011 + .007 * u), 0, 0] for k in (-1, 0, 1)] for q, u in zip(way, t)]); pc = sheet(G, False, what); pc.w[:, IX["Tail"]] = np.repeat(1 - smooth((t - .3) / .5), 3); pc.w[:, IX["Tail1"]] = 1 - pc.w[:, IX["Tail"]]; out.append(pc)
    return [q if q.w.any() else q.on(Head=1) for q in out]


def knot(b, wrap=C): c = b.crown + [0, .015, .098]; return [ball(c + [0, 0, .012], (.026, .026, .030)).on(Head=1), tube([c + [0, 0, -.012], c + [0, 0, .008]], .022, 12, wrap).on(Head=1), tube([c + [-.045, 0, .012], c + [.045, 0, .012]], .0028, 6, WOOD).on(Head=1)]


def cloth_cap(b, what=C, knot_front=False):
    """a square of cloth bound round the head, for work"""
    low = lambda a: .42 - .34 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 1.6) - .30 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - 1.6) / 1.2); f = lambda a, e, r, h: max(r, .086) + .010 + .022 * g(e - 1.35, .35) + .0022 * np.sin(a * 7 + e * 5) * np.cos(e); c = b.crown; y = -1 if knot_front else 1; p = [b.dome(f, what, low).on(Head=1), ball(c + [0, y * (.103), .035 if knot_front else -.005], (.018, .012, .013), what).on(Head=1)]
    for s in (-1, 1): q = c + [s * .01, y * .108, .036 if knot_front else -.006]; p.append(tube([q, q + [s * .026, y * .012, .012 if knot_front else -.022], q + [s * .045, y * .012, .010 if knot_front else -.06]], [.008, .010, .005], 6, what, .4).on(Head=1))
    return p


def straw_hat(b):
    c = b.crown + [0, 0, .055]; r = np.r_[.002, .05, .10, .15, .20, .235, .238]; z = np.r_[.105, .075, .043, .012, -.018, -.040, -.046]; a = np.linspace(0, 2 * np.pi, 32, endpoint=False); G = np.array([[(c[0] + k * np.sin(t), c[1] - k * np.cos(t), c[2] + h) for t in a] for k, h in zip(r, z)]); top = sheet(G, True, STRAW, flip=False); top.uv = np.c_[np.tile(np.linspace(0, .94, 33), 7), np.repeat(r, 33)]; low = Piece(top.x - [0, 0, .004], top.tri[:, ::-1], top.uv, STRAW); J = b.J["Head"]; strap = tube([c + [.082, -.02, -.03], J + [.070, -.030, .02], J + [.035, -.075, -.025], J + [0, -.088, -.035], J + [-.035, -.075, -.025], J + [-.070, -.030, .02], c + [-.082, -.02, -.03]], .0022, 5, LEATHER); return [top.on(Head=1), low.on(Head=1), strap.on(Head=1)]


def felt_hat(b):
    """the pointed hat of the western traders, with a turned-up brim"""
    low = lambda a: .34 - .22 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 1.6) - .16 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - 1.6) / 1.2); cone = b.dome(lambda a, e, r, h: max(r, .088) + .010 + .115 * smooth((e - .55) / 1.0) ** 1.6, A, low).on(Head=1); brim = b.dome(lambda a, e, r, h: max(r, .088) + .017 + .010 * smooth((e - low(a)) / .3), C, low, n=26); rows = 26; keep = brim.tri[(brim.tri // 41 < 7).all(1)]; brim.tri = keep; return [cone, brim.on(Head=1)]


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
def official(b): return robe(b, -.76, futou, cuff=.12, sleeve=.13)
def townsman(b): return robe(b, -.62, lambda b: futou(b, .6), None)
def scholar(b):
    ps = robe(b, -.80, futou, None, cuff=.15, sleeve=.14); return ps
def elder(b): return robe(b, -.70, lambda b: futou(b, 1) + [beard(b, .13)], None, cuff=.13, sleeve=.135, slit=.34)
def lady_in_robe(b): return robe(b, -.64, futou, GOLD, cuff=.075, sleeve=.105)


def caftan(b):
    ps = robe(b, -.52, felt_hat, GOLD, cuff=.075, sleeve=.105, slit=.30); T = b.J["Neck"][2]                 # turned-back collar on both sides, broad bands down the front and at the hem
    for s in (-1, 1): ps.append(b.lay([(s * (.098 - .052 * k), T - .030 - .20 * k, False) for k in np.linspace(0, 1, 10)], .075, C, .006, thick=.004))
    ps.append(b.lay([(-.012, z, False) for z in np.linspace(T - .10, b.J["L Thigh"][2] - .50, 34)], .050, C, .005)); return ps


def quekua(b, long, head, arm=1., legs=.16, wraps=True):
    """the working man's shirt of the Dunhuang murals (Mogao caves 23 and 323, Yulin cave 25): round collar, open at the sides from the hip, to the knee or shorter, over white trousers; strips round the shins, hemp or straw shoes"""
    ps = suit(b, long, "round", legs=legs, leg=.120, waist=.085, arm=arm, cuff=.095, sleeve=.115, slit=.34, chest=.285, hem=.36, collar_what=A); ps += sash(b, .08, .040, .20, .05, C); return ps + (shins(b, .085, .27, WHITE, .75) if wraps else []) + shoes(b, STRAW, sole=STRAW) + skin(b, .05 if arm > .9 else .22, .10) + [cap_of_hair(b, .003)] + head(b)


def porter(b): return quekua(b, -.44, lambda b: cloth_cap(b, C), .84)
def farmer(b): return quekua(b, -.36, straw_hat, .72, .30, False)
def shopman(b): return with_apron(b, worker(b, lambda b: futou(b, .8, tails=.08)))


def ruqun(b, hair="low", waist=.300, width=.62, shawl=False, hem=.015, puff=.012, high=.012, wide=0, cuff=.075, half=False, back=0, side=0, plain=False):
    """small jacket, high skirt with a band and ties, shawl"""
    hp = b.J["L Thigh"][2]; N = b.J["Neck"][2]; t = b.top(.10, chest=.240, hem=.24, cuff=cuff, sleeve=.092, neck="vee", vee=.135, band=.026, wide=wide, arm=1.0 if not plain else .86); s = b.lower(hp + waist, hem, width=width, what=B); z = hp + waist; r = b.ring(z - .022, .050, .005, C); r.soft[:] = 1; ps = crowded([cut(t, z - .05), s]) + band(b, .135, -.03, z - .01, .034) + [r] + ties(b, z - .03, .52 if not plain else .30, 0, C, .026)
    if shawl:                                                                       # over both shoulders, low across the back, the ends hang in front
        S = b.J["L UpperArm"]; y = S[1]; w = [(.155, y - .17, hp + .02), (.150, y - .19, hp + .22), (.150, y - .17, hp + .38), (.150, y - .10, N - .07), (.155, y - .01, N - .025), (.150, y + .09, N - .09), (.09, y + .15, N - .22), (0, y + .16, N - .27)]; m = [(-a, c, d) for a, c, d in w[:-1]][::-1]; ps.append(b.wrap(w + m, .13, A if plain else C, .013, rows=6, steps=70, waves=.010)); ps[-1].what[:] = WHITE if plain else C
    return ps + shoes(b, C, lip=.03) + [b.bare(arms=.05 if not plain else .16), b.throat(.20), cap_of_hair(b, puff, high, back=back, side=side)] + bun(b, hair)


def lady(b): return ruqun(b, "high", shawl=True, width=.70, high=.022, puff=.014, side=.010)
def lady_loops(b): return ruqun(b, "loops", shawl=True, width=.66, high=.014)
def housewife(b): return ruqun(b, "side", width=.58, hem=.05, side=.012, high=.012)
def workwoman(b): return with_apron(b, ruqun(b, "low", waist=.20, width=.47, hem=.13, plain=True), b.J["L Thigh"][2] + .19, .52)
def maid(b): return ruqun(b, "pair", waist=.30, width=.52, hem=.06, puff=.006, high=.004)
def granny(b): return ruqun(b, "low", waist=.20, width=.50, hem=.06, puff=.004, high=.002, plain=False, cuff=.095)


def monk(b):
    """grey robe, over it the patched mantle that leaves the right shoulder free"""
    hp = b.J["L Thigh"][2]; N = b.J["Neck"][2]; lo = b.lower(hp + .10, .06, leg=.12, what=B); t = b.top(-.74, chest=.31, hem=.42, cuff=.13, sleeve=.135, slit=0, neck="vee", vee=.17, band=.040, wide=.12); S = b.J["L UpperArm"]; y = S[1]; ps = crowded([lo, t]) + band(b, .17, -.13, hp + .10, .045, A); ps[1].what[ps[1].what == C] = A
    t = b.dressed[-1]; x, z = t.x[:, 0], t.x[:, 2]; p0, p1 = np.array([-.035, N + .01]), np.array([-.25, hp + .27]); v = (p1 - p0) / np.linalg.norm(p1 - p0); over = (x - p0[0]) * -v[1] + (z - p0[1]) * v[0]; rim = np.minimum.reduce([over, z - (hp - .40) - .10 * x, np.where(t.isarm, .36 - t.al, 9)]); m = carve(t, rim, .017, C, round_=10, level=3); ps.append(m); return ps + shoes(b, B) + [b.bare(), b.throat(.22)]


def guard(b):
    """short robe, and armour of laced leather plates all round the body, on the shoulders and over the thighs; two polished discs on the breast; red cloth round the brow"""
    hp, N, y = b.J["L Thigh"][2], b.J["Neck"][2], b.J["Spine2"][1]; ps = robe(b, -.46, None, STEEL, cuff=.075, sleeve=.105, slit=.24, hem=.36); t = b.dressed[-1]; x, z, ax = t.x, t.x[:, 2], abs(t.x[:, 0]); body = np.where(t.isarm, -1., 1.)
    hole = .30 - .14 * smooth((z - (N - .31)) / .12) - ax; neck = np.hypot(ax / .092, (z - N - .01) / np.where(x[:, 1] < y, .10, .045)) - 1; f = np.minimum.reduce([z - hp - .125, hole, neck * .1]); chest = carve(t, f, .013, LEATHER, round_=14, level=2); chest.uv = np.c_[np.arctan2(chest.x[:, 0], y - chest.x[:, 1]) * .16, chest.x[:, 2]]; ps.append(chest)
    a = np.degrees(np.arctan2(x[:, 0], -(x[:, 1] - b.J["Pelvis"][1]))); gap = np.minimum(abs(a) - 5, 176 - abs(a)) * .0035; f = np.minimum.reduce([hp + .075 - z, z - (hp - .24 + .03 * np.cos(np.radians(a * 4))), gap, np.where(t.isarm, -1., 9)]); flap = carve(t, f, .010, LEATHER, round_=6, level=2); flap.uv = np.c_[np.arctan2(flap.x[:, 0], y - flap.x[:, 1]) * .18, flap.x[:, 2]]; ps.append(flap)
    f = np.minimum.reduce([t.al - .015, .165 + .02 * np.cos(t.al * 9) - t.al, z - (b.J['L UpperArm'][2] - .10 - .62 * t.al), ax - .165]); pad = carve(t, f, .012, LEATHER, round_=8, level=2); pad.uv = np.c_[pad.x[:, 1], np.hypot(pad.x[:, 0], pad.x[:, 2] - N)]; ps.append(pad)
    skin = tree_of(chest)
    for s in (-1, 1): q0 = b.front(s * .072, N - .19, over=skin); c = np.array([s * .072, q0 - .010, N - .19]); a = np.linspace(0, 2 * np.pi, 24, endpoint=False); q = sheet(np.array([[c + [r * np.cos(t_), e + .10 * abs(r * np.cos(t_)) * (s * np.cos(t_) > 0), r * np.sin(t_)] for t_ in a] for r, e in ((.054, .012), (.052, -.004), (.043, -.007), (.040, -.004), (.020, -.010), (.001, -.012))]), True, STEEL, flip=False); q.w = b.cling(np.repeat(c[None], len(q.x), 0)); q.soft[:] = 1; ps.append(q)
    c = b.dome(lambda a, e, r, h: max(r, .086) + .008, RED, lambda a: .36 - .20 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 2.4), n=26); c.tri = c.tri[(c.tri // 41 < 5).all(1)]; k = b.crown + [0, .098, .0]; tails = [tube([k, k + [s * .02, .015, -.05], k + [s * .03, .010, -.12]], [.008, .012, .008], 6, RED, .35) for s in (-1, 1)]; return ps + [c.on(Head=1), cap_of_hair(b, .004)] + knot(b, RED) + [q.on(Tail=1) for q in tails]


def child(b, girl=False):
    hp = b.J["L Thigh"][2]; N = b.J["Neck"][2]
    if girl: return ruqun(b, "pair", waist=.30, width=.50, hem=.10, puff=.006, high=.004, plain=True)
    lo = b.lower(hp + .10, .13, leg=.13, what=B); t = b.top(-.30, chest=.30, hem=.36, cuff=.10, sleeve=.12, slit=.12, neck="round", band=.020, belt=.09, tight=.28); r = b.ring(hp + .09, .035, .006, C); r.soft[:] = 1; return crowded([lo, t]) + [r] + ties(b, hp + .09, .16, .04, C, .022) + shoes(b) + [b.bare(arms=.08, legs=.16), b.throat(.10), cap_of_hair(b, .004)] + bun(b, "pair")


def girl(b): return child(b, True)


WEAR = {                                                                           # who: (how it is made, body, what the page has to know)
    "official": (official, "M", dict(silk=1, closed=1)), "townsman": (townsman, "M", {"closed": 1}), "scholar": (scholar, "M", dict(border=.09, closed=1)), "elder": (elder, "M", dict(grey=1, closed=1)),
    "porter": (porter, "M", {}), "farmer": (farmer, "M", {}), "shopman": (shopman, "M", {}), "guard": (guard, "M", {"closed": 1}), "monk": (monk, "M", dict(bald=1)), "sogdian": (caftan, "M", dict(far=1, silk=1, closed=1, border=.055)),
    "lady": (lady, "F", dict(skirt=1, silk=1)), "lady_loops": (lady_loops, "F", dict(skirt=1, silk=1)), "housewife": (housewife, "F", dict(skirt=1)), "workwoman": (workwoman, "F", dict(skirt=1)), "maid": (maid, "F", dict(skirt=1)), "granny": (granny, "F", dict(skirt=1, grey=1)), "lady_in_robe": (lady_in_robe, "F", dict(silk=1, closed=1)),
    "boy": (child, "M", dict(child=1, closed=1)), "girl": (girl, "F", dict(skirt=1, child=1)),
}
