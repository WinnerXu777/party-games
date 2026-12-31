"""Song, about 1100: what people wear. Nothing here is used for any other dynasty.
After the long street scroll of Kaifeng and Song portraits: officials in a round-collared robe with a stiff cross seam at the knee, a cap with two long straight wings; the learned in a plain gown with dark borders and a tall square hat; people who work in a short jacket hitched up at the belt, trousers, leg wrappings and straw sandals, a cloth round the hair. Women: a narrow, open coat with straight edges to the knee (beizi) over a bodice and pleated skirt; high bun with a crown or comb; the poorer an apron and a short vest."""
from parts import *                                                                # noqa: F403


def winged(b, wing=.36):
    """black gauze over a stiff shell: a front part, a higher part behind, two long flat wings"""
    c = b.crown; p = [stack(b, [(.014, .099, .114, -.010), (.050, .101, .115, -.010), (.092, .096, .108, -.004), (.104, .084, .094, -.002)], BLACK, 2.6), stack(b, [(.080, .086, .056, -.036), (.140, .082, .052, -.040), (.158, .074, .044, -.040), (.164, .060, .034, -.040)], BLACK, 3)]
    for s in (-1, 1): p.append(sheet(np.array([[c + [s * x, .092 + .010 * np.sin(x * 6), .050 + z + .02 * (x - .08)] for x in np.linspace(.03, .08 + wing, 9)] for z in (-.011, .011)]), False, BLACK).on(Head=1))
    return p


def soft_wrap(b, long=.10):
    """the cloth cap of clerks and shopmen: two humps, tied behind with short ends"""
    return [b.dome(lambda a, e, r, h: max(r, .088) + .018 + .030 * g(e - 1.0, .32) * (.5 - .5 * np.cos(a)) , BLACK, lambda a: .40 - .36 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 1.6) - .26 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - 1.6) / 1.2)).on(Head=1), lump(b, (0, .108, .020), (.014, .010, .011), BLACK)] + [sheet(np.array([[b.crown + [s * (.012 + .10 * u) , .110 + .012 * u, .020 + z - .06 * u * u] for z in (-.012, .012)] for u in np.linspace(0, 1, 5)]), False, BLACK).on(Head=1) for s in (-1, 1)]


def dongpo(b):
    """a tall straight-sided hat with a lower second wall, open at the corner in front"""
    c = b.crown; p = [stack(b, [(.012, .098, .111, -.010), (.090, .098, .110, -.010), (.170, .094, .104, -.010), (.172, .088, .098, -.010)], BLACK, 5)]; out = []
    for s in (-1, 1): e = lambda t: c + np.array([s * .108 * min(1., t * 2.2), .010 - .124 * (1 if t < .4545 else 1 - 2 * (t - .4545) / .5455), 0]); out.append(sheet(np.array([[e(t) + [0, 0, z] for t in np.linspace(.03, 1, 12)] for z in (.012, .060, .118)]), False, BLACK).on(Head=1))
    return p + out


def tied_cloth(b, what=C): return hood(b, what, .010, .008, (.40, .32, .30), .003) + [lump(b, (0, .030, .118), (.030, .030, .022), what), lump(b, (0, .108, -.008), (.014, .010, .010), what)] + [coil(b, [(s * .006, .112, -.010), (s * .020, .122, -.045), (s * .024, .118, -.085)], .009, what, 7, .35) for s in (-1, 1)]
def labour_knot(b): return headband(b, C, .36, .14, 6, tail=0) + [lump(b, (.014, -.114, .058), (.018, .011, .010), C)] + topknot(b, (0, .018, .106), (.027, .027, .027), C, None)
def bamboo_hat(b): return cone_hat(b, .25, .085, .064, STRAW, 2.2, lip=-.02)


def round_robe(b, long=-.80, wide=0, cuff=.10, waist=.10, slit=.38, hem=.42, legs=.12, collar=C): return suit(b, long, "round", legs=legs, waist=waist, cuff=cuff, wide=wide, slit=slit, hem=hem, high=.022, sleeve=.125, collar_what=collar)


def official(b):
    ps = round_robe(b, -.86, .22, .14, slit=.03, collar=A); hp = b.J["L Thigh"][2]; ps += [stripe(b, lambda x, y, z, a: z - (hp - .52), .016, A, .007), stripe(b, lambda x, y, z, a: z - (hp - .545), .006, BLACK, .005)] + belt(b, .11, GOLD, BLACK); n = b.J["Neck"][2]; w = [q for s in (-1, 1) for q in ()]; ps += [stack(b, [(-b.crown[2] + n + z, r, r * 1.04, -(b.J["Neck"][1] - b.crown[1])) for z, r in ((-.02, .078), (.012, .068), (.034, .066))], WHITE, cap=False)][:0]
    return ps + boots(b) + skin(b, .05, .10) + [cap_of_hair(b, .002), beard(b, .09, .9)] + winged(b)


def scholar(b, hat=dongpo, long=-.80):
    ps = suit(b, long, "vee", vee=.13, collar=.052, legs=.10, waist=.06, tight=.16, cuff=.14, wide=.20, slit=.06, hem=.41, sleeve=.125, chest=.29); ps += sash(b, .055, .022, .56, .03, C, .014); return ps + shoes(b, BLACK, lip=.02) + skin(b, .05, .19) + [cap_of_hair(b, .003), beard(b, .05, .8)] + hat(b)


def elder(b): return scholar(b, lambda b: soft_wrap(b) + [beard(b, .18, 1.2)], -.70)[:]
def shopman(b): ps = round_robe(b, -.58, 0, .10, .09, .30, .38, .10); return ps + sash(b, .09, .040, .20, -.06, B, .018) + shoes(b, BLACK) + skin(b, .05, .14) + [cap_of_hair(b, .003)] + soft_wrap(b)


def worker_n(b, head=tied_cloth, long=-.22, arm=.60, legs=.20, apron=None, wraps=False, neck="vee"):
    ps = suit(b, long, neck, vee=.18, collar=.032, legs=legs, leg=.125, waist=.08, arm=arm, cuff=.115, slit=.20, chest=.285); ps += sash(b, .078, .040, .13, .07, C, .018)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .50, apron, (.15, .19))
    return ps + (shins(b, .085, .33, WHITE, .8) if wraps else []) + shoes(b, STRAW, sole=STRAW) + skin(b, .32, .24) + [cap_of_hair(b, .003)] + head(b)


def porter(b): return worker_n(b, labour_knot, -.20, .55, .24, None, True)
def farmer(b): return worker_n(b, bamboo_hat, -.22, .58, .38)
def cook(b): return worker_n(b, tied_cloth, -.26, .70, .13, B)
def boatman(b): return worker_n(b, tied_cloth, -.18, .54, .36)


def guard(b):
    """city soldier: red-lined short robe, iron scale coat with a plain round breast, a felt hat with a wide turned-up brim and red tassel"""
    ps = suit(b, -.42, "round", legs=.22, waist=.09, cuff=.085, slit=.10, hem=.37, high=.022); ps += plates(b, SCALE, .10, .165, .095, flaps=.26, pads=.17, neck=.07, gap=5) + belt(b, .09, None, RED); a = stack(b, [(.024, .150, .162, -.008), (.014, .142, .154, -.008), (.024, .100, .114, -.008), (.080, .094, .106, -.004), (.116, .064, .072, -.002), (.126, .030, .034, -.002)], BLACK)
    return ps + shins(b, .085, .33, B, .9) + shoes(b, BLACK) + skin(b, .05, .12) + [cap_of_hair(b, .003), a, lump(b, (0, 0, .134), (.020, .020, .014), RED), coil(b, [(0, .01, .136), (0, .05, .130), (0, .085, .095)], .007, RED, 7)]


def monk(b):
    ps = suit(b, -.80, "vee", vee=.14, collar=.052, legs=.10, waist=None, cuff=.16, wide=.24, slit=.04, hem=.39); N = b.J["Neck"][2]; t = b.worn; x, y, z = t.x.T
    top_ = np.where(y < b.J["Spine2"][1], N - .06 + .80 * (x - .05), N - .02 + .70 * (x - .08)); f = np.minimum.reduce([top_ - z, z - (b.J["L Thigh"][2] - .60), np.where(t.isarm & (x < 0), -1., .3), np.where(t.isarm & (x > 0), .26 - t.al, .3)]); return ps + [carve(t, f, .010, C, .012, 2)] + shoes(b, BLACK) + skin(b, .05, .20)


# ---------------------------------------------------------------- women
def crowned_bun(b, gold=True):
    p = [lump(b, (0, .020, .100), (.050, .048, .030)), lump(b, (0, .022, .134), (.036, .034, .022))]; return p + ([sheet(np.array([[b.crown + [(.030 + .030 * u) * np.sin(t) * 1.15, .022 - (.034 + .010 * u) * np.cos(t), .108 + .072 * u - .016 * u * abs(np.sin(t))] for t in np.linspace(-2.2, 2.2, 15)] for u in np.linspace(0, 1, 5)]), False, WHITE).on(Head=1)] + pins(b, [((-.085, .02, .120), (.085, .02, .120))], .0028) if gold else [coil(b, ring_way(.046, 16, (0, .020, .086), "z"), .006, C, 7)])


def side_bun(b): return [lump(b, (.020, .040, .098), (.040, .038, .034)), coil(b, [(-.040, .02, .080), (.0, .03, .118), (.055, .035, .084)], .010, C, 8)] + pins(b, [((-.04, .05, .104), (.082, .05, .106))], what=JADE)
def cloth_bun(b): return hood(b, C, .009, .004, (.34, .22, .28), .002) + [lump(b, (0, .046, .100), (.044, .042, .032), C), coil(b, ring_way(.036, 14, (0, .042, .082), "z"), .005, B, 7)]


def with_coat(b, hair=crowned_bun, coat=-.58, wide=.05, cuff=.11, hem=.0, edge=.034, slit=.42):
    """bodice and long skirt, over them the open coat with straight edges"""
    hp = b.J["L Thigh"][2]; ps = suit(b, -.02, "vee", vee=.155, collar=.024, skirt=(.19, .52, hem), tuck=hp + .08, cuff=.075, slit=.05, waist=.19, collar_what=B); ps += sash(b, .185, .030, 0, 0, B, knot=False); return ps + overcoat(b, coat, .060, edge, wide, cuff, slit=slit, neck_gap=.0) + shoes(b, C, lip=.0) + skin(b, .06, .21) + [cap_of_hair(b, .012, .012)] + hair(b)


def lady(b): return with_coat(b, crowned_bun, -.74, .14, .13, -.01, .038)
def woman(b): return with_coat(b, side_bun, -.50, 0, .095, .03, .028)
def workwoman(b):
    ps = suit(b, -.18, "vee", vee=.145, collar=.030, skirt=(.12, .44, .17), over=True, waist=.10, arm=.66, cuff=.10, slit=.12); ps += sash(b, .098, .036, .0, 0, C, knot=False); ps = with_apron(b, ps, b.J["L Thigh"][2] + .12, .52, B if False else WHITE, (.14, .19)); return ps + shoes(b, STRAW, sole=STRAW) + skin(b, .22, .20) + [cap_of_hair(b, .004)] + cloth_bun(b)


def maid(b):
    ps = suit(b, -.02, "vee", vee=.14, collar=.028, skirt=(.17, .48, .04), tuck=b.J["L Thigh"][2] + .08, cuff=.085, slit=.05, waist=.17); ps += sash(b, .165, .040, .50, .05, C, .020); return ps + shoes(b, C) + skin(b, .06, .20) + [cap_of_hair(b, .006)] + [q for s in (-1, 1) for q in (lump(b, (s * .060, .020, .076), (.028, .028, .032)), coil(b, ring_way(.022, 12, (s * .054, .02, .058), "z"), .005, C, 6))]


def granny(b): return with_coat(b, lambda b: [lump(b, (0, .060, .080), (.042, .038, .034)), coil(b, [(-.048, .07, .085), (.048, .07, .085)], .003, WOOD, 6)] + headband(b, C, .30, .12, 6, tail=0), -.40, .04, .11, .05, .026, .20)
def child(b): F = b.sex == "F"; ps = suit(b, -.42 if F else -.26, "round" if not F else "vee", vee=.14, collar=.030, legs=.13, waist=.09, arm=.92, cuff=.09, slit=.14, high=.020); return ps + sash(b, .085, .030, .16, -.03, C, .016) + shoes(b, C if F else BLACK) + skin(b, .15, .16) + [cap_of_hair(b, .003)] + ([q for s in (-1, 1) for q in (coil(b, ring_way(.024, 14, (s * .070, .02, .080), "y"), .012), coil(b, ring_way(.010, 8, (s * .060, .02, .056), "z"), .006, RED, 6))] if F else [lump(b, (s * .048, -.030, .084), (.018, .018, .018)) for s in (-1, 1)] + [coil(b, ring_way(.013, 8, (s * .044, -.028, .070), "z"), .004, RED, 6) for s in (-1, 1)])


WEAR = {
    "official": (official, "M", dict(closed=1, silk=.6)), "scholar": (scholar, "M", dict(border=.035)), "elder": (elder, "M", dict(border=.03, grey=1)), "shopman": (shopman, "M", dict(closed=1)), "monk": (monk, "M", dict(bald=1)),
    "porter": (porter, "M", {}), "farmer": (farmer, "M", {}), "cook": (cook, "M", {}), "boatman": (boatman, "M", {}), "guard": (guard, "M", dict(closed=1)),
    "lady": (lady, "F", dict(skirt=1, silk=1, border=.02)), "woman": (woman, "F", dict(skirt=1, border=.015)), "workwoman": (workwoman, "F", dict(skirt=1)), "maid": (maid, "F", dict(skirt=1)), "granny": (granny, "F", dict(skirt=1, grey=1)),
    "boy": (child, "M", dict(child=1, closed=1)), "girl": (child, "F", dict(child=1)),
}
