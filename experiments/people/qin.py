"""Qin, about 215 before our time: what people wear. Nothing here is used for any other dynasty.
After the clay army and the clay officials and acrobats beside it: a short robe that wraps far round to the back, a leather belt with a hook, trousers, shins bound; infantry with the knot of hair on the right side of the head, officers in a cap of boards. Bright colours: green, red, sky blue, light purple, with borders in another colour.
Common people were called the black-headed, after their dark kerchiefs."""
from parts import *                                                                # noqa: F403


def side_knot(b): return [lump(b, (-.034, .012, .116), (.030, .029, .038)), coil(b, ring_way(.026, 14, (-.030, .013, .090), "z"), .006, C, 7), coil(b, [(-.075, .06, .02), (-.05, .085, .055), (-.034, .055, .090)], .011, HAIR, 8), coil(b, [(.070, .065, .02), (.03, .092, .058), (-.030, .058, .092)], .011, HAIR, 8)]


def long_cap(b, double=False):
    """the officer's cap: boards that lie on the head and rise backwards, folded down at the end, ribbons under the chin"""
    c, J = b.crown, b.J["Head"]; p = []
    for x in ((-.024, .024) if double else (0,)): p += [box(c + [x, -.012, .118], (.044 if double else .058, .125, .012), RED, -14), box(c + [x, .064, .118], (.044 if double else .058, .012, .052), RED, 12)]
    for s in (-1, 1): p.append(tube([c + [s * .030, -.03, .105], c + [s * .080, -.032, .040], J + [s * .071, -.034, .015], J + [s * .030, -.076, -.030], J + [0, -.088, -.040], J + [0, -.090, -.09]], .0024, 5, RED).on(Head=1))
    return p + [lump(b, (0, .040, .094), (.036, .030, .020))]


def pheasant(b):
    c = b.crown; p = [stack(b, [(.075, .044, .062, .010), (.105, .040, .062, .010), (.120, .030, .050, .010)], HIDE, 3)]
    for s in (-1, 1): G = np.array([[c + [s * (.014 + .030 * u + .024 * v), .030 + .055 * u, .105 + .075 * u - .012 * v ** 2 + .012 * np.sin(v * 9) * u] for v in np.linspace(-.6, 1, 7)] for u in np.linspace(0, 1, 6)]); p.append(sheet(G, False, HIDE).on(Head=1))
    J = b.J["Head"]; return p + [tube([c + [s * .034, -.03, .085], c + [s * .080, -.032, .040], J + [s * .071, -.034, .015], J + [s * .030, -.076, -.030], J + [0, -.088, -.040]], .0026, 5, C).on(Head=1) for s in (-1, 1)]


def black_cloth(b): return hood(b, BLACK, .011, .014, (.44, .40, .30), .002, ((0, .106, .010), (.018, .013, .016)))


def soldier_robe(b, long=-.42, cuff=.085, legs=.30, chest=.29):
    ps = suit(b, long, "vee", vee=.12, collar=.050, collar_to=(-.150, b.J["L Thigh"][2] + .12), legs=legs, leg=.115, waist=.09, cuff=cuff, chest=chest, hem=.40, slit=.04, sleeve=.115); return ps + belt(b, .09, None, HIDE) + buttons(b, [(-.02, b.J["L Thigh"][2] + .09), (.008, b.J["L Thigh"][2] + .09)], BRONZE, .011)


def neck_cloth(b): N = b.J["Neck"]; return [stack(b, [(-b.crown[2] + N[2] + z, r, r * 1.02, -(N[1] - b.crown[1])) for z, r in ((-.045, .092), (-.02, .085), (.010, .073), (.026, .070))], WHITE, cap=False)]
def scarf(b): q = neck_cloth(b)[0]; q.w = b.follow(q.x); return [q]


def guard(b):
    """an armoured foot soldier"""
    return soldier_robe(b, -.44) + plates(b, PLATE, .02, .165, .090, flaps=0, pads=.19, neck=.10, lift=.016) + scarf(b) + shins(b, .085, .34, C, .9) + shoes(b, BLACK) + skin(b, .05, .14) + [cap_of_hair(b, .004)] + side_knot(b)


def officer(b):
    ps = soldier_robe(b, -.54, .10); return ps + plates(b, SCALE, .10, .165, .090, flaps=.16, pads=.20, neck=.10, lift=.014, gap=0) + scarf(b) + shins(b, .085, .30, B, .9) + shoes(b, BLACK, lip=.03) + skin(b, .05, .14) + [cap_of_hair(b, .004), beard(b, .06, .8)] + pheasant(b)


def official(b):
    """a civil officer: long dark robe, hands in the sleeves, a knife for wooden slips at the belt"""
    hp = b.J["L Thigh"][2]; ps = suit(b, -.70, "vee", vee=.13, collar=.058, collar_to=(-.15, hp + .12), legs=.12, waist=.09, cuff=.12, wide=.06, slit=.04, hem=.42); ps += belt(b, .09, None, HIDE); kn = tube([[-.165, -.12, hp + .10], [-.172, -.12, hp - .06]], [.010, .008], 6, BLACK, .5); kn.w = b.cling(kn.x); kn.level[:] = 4
    return ps + [kn] + shoes(b, BLACK, lip=.03) + skin(b, .05, .16) + [cap_of_hair(b, .004)] + long_cap(b)


def townsman(b): return soldier_robe(b, -.50, .10, .14) + shoes(b, BLACK) + skin(b, .05, .16) + [cap_of_hair(b, .004)] + black_cloth(b)
def elder(b): return soldier_robe(b, -.60, .11, .14) + shoes(b, BLACK) + skin(b, .05, .16) + [cap_of_hair(b, .004), beard(b, .12)] + topknot(b, (0, .05, .098), (.030, .026, .024), C)


def worker_q(b, head=black_cloth, long=-.24, arm=.80, legs=.20, apron=None):
    ps = suit(b, long, "vee", vee=.15, collar=.036, collar_to=(-.14, b.J["L Thigh"][2] + .11), legs=legs, leg=.13, waist=.085, arm=arm, cuff=.10, slit=.05); ps += [b.ring(b.J["L Thigh"][2] + .085, .026, .008, C)]
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .46, apron)
    return ps + shins(b, .085, max(.235, legs + .05), B, .8) + shoes(b, STRAW, sole=STRAW) + skin(b, .22, .20) + [cap_of_hair(b, .004)] + head(b)


def farmer(b): return worker_q(b, lambda b: cone_hat(b, .21, .15, .058, STRAW, .85), -.22, .66, .32)
def porter(b): return worker_q(b, black_cloth, -.34, .74, .22)
def smith(b): return worker_q(b, black_cloth, -.26, .62, .18, HIDE)


# ---------------------------------------------------------------- women: parted in the middle, the hair lies on the neck and is folded up into a small loop
def folded(b, big=1.):
    t = np.linspace(0, 1, 14); return [coil(b, np.c_[0 * t, .096 + .030 * np.sin(t * np.pi), .010 - .085 * np.sin(t * np.pi * .5) + .060 * t ** 3], .030 * big * (1 - .25 * t), HAIR, 12, 1.25), coil(b, [(-.030, .118, -.040), (0, .134, -.040), (.030, .118, -.040)], .008, C)]


def lady(b):
    ps = suit(b, -.84, "vee", vee=.115, collar=.052, collar_to=(-.14, b.J["L Thigh"][2] + .17), legs=None, waist=.15, cuff=.11, wide=.10, slit=.03, hem=.35, sleeve=.105); ps += spiral(b, b.J["L Thigh"][2] - .10, drop=.34, width=.055) + sash(b, .145, .060, 0, 0, B, knot=False) if False else sash(b, .145, .060, .36, 0, B, .030); return ps + shoes(b, C, lip=.03) + skin(b, .05, .18) + [cap_of_hair(b, .008, .002)] + folded(b, 1.15) + pins(b, [((-.052, .118, -.02), (.052, .118, -.02))], .003, JADE)


def woman(b, long=-.36, arm=1., apron=None, head=folded, hem=.05):
    hp = b.J["L Thigh"][2]; ps = suit(b, long, "vee", vee=.12, collar=.040, collar_to=(-.14, hp + .14), skirt=(.12, .46, hem), over=True, waist=.11, arm=arm, cuff=.09, slit=.05); ps += [b.ring(hp + .11, .036, .009, C)]
    if apron: ps = with_apron(b, ps, hp + .125, .50, apron)
    return ps + shoes(b, BLACK if not apron else STRAW, sole=STRAW) + skin(b, .10, .18) + [cap_of_hair(b, .006)] + head(b)


def workwoman(b): return woman(b, -.20, .70, WHITE, lambda b: hood(b, BLACK, .011, .004, (.34, .26, .26), .002) + folded(b, .9)[:1], .16)
def granny(b): return woman(b, -.42, 1., None, lambda b: folded(b, .8), .05)
def child(b): F = b.sex == "F"; ps = suit(b, -.44 if F else -.28, "vee", vee=.13, collar=.034, collar_to=(-.14, b.J["L Thigh"][2] + .11), legs=.15, waist=.09, arm=.88, cuff=.09, slit=.04); return ps + [b.ring(b.J["L Thigh"][2] + .09, .026, .008, C)] + shoes(b, BLACK) + skin(b, .20, .18) + [cap_of_hair(b, .003)] + (folded(b, .7) if F else [lump(b, (0, -.012, .108), (.020, .022, .020)), coil(b, ring_way(.017, 12, (0, -.010, .094), "z"), .004, C, 6)])


WEAR = {
    "official": (official, "M", dict(border=.07)), "officer": (officer, "M", dict(border=.05)), "townsman": (townsman, "M", dict(border=.05)), "elder": (elder, "M", dict(border=.05, grey=1)),
    "porter": (porter, "M", dict(border=.03)), "farmer": (farmer, "M", {}), "smith": (smith, "M", {}), "guard": (guard, "M", dict(border=.05)),
    "lady": (lady, "F", dict(skirt=1, silk=1, border=.07)), "woman": (woman, "F", dict(skirt=1, border=.04)), "workwoman": (workwoman, "F", dict(skirt=1)), "granny": (granny, "F", dict(skirt=1, grey=1)),
    "boy": (child, "M", dict(child=1, border=.03)), "girl": (child, "F", dict(child=1, border=.04)),
}
