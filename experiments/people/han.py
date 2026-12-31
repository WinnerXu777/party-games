"""Han, about 10 before to 150 after our time: what people wear. Nothing here is used for any other dynasty.
After tomb figures and painted bricks: the long robe with straight or winding front, wide dark borders and full sleeves drawn in at the wrist; officials in a cap with a high bridge over a black band; labourers in a short jacket with a cloth round the brow. Women wind the front of the robe round the body, or wear a short jacket tucked into a skirt of four panels; hair parted, tied low on the back, with a small loose lock."""
from parts import *                                                                # noqa: F403


def jinxian(b, ridges=3):
    """the official's cap: a black band, over it a frame that rises steeply in front and slopes back, with ridges"""
    c, J = b.crown, b.J["Head"]; p = [stack(b, [(.018, .096, .110, -.010), (.050, .097, .111, -.010), (.078, .094, .106, -.008), (.084, .086, .096, -.008)], BLACK, 2.2)]
    F = lambda x, u: c + [x, -.095 + .175 * u, .070 + .110 * (1 - u) ** 1.2 * smooth(u / .10 + .25)]; G = np.array([[F(x, u) for x in np.linspace(-.050, .050, 7)] for u in np.linspace(0, 1, 12)]); p.append(sheet(G, False, BLACK).on(Head=1))
    for x in np.linspace(-.036, .036, ridges): p.append(tube([F(x, u) + [0, 0, .003] for u in np.linspace(.04, 1, 9)], .0032, 5, BLACK).on(Head=1))
    for s in (-1, 1): p += [tube([c + [s * .050, -.090, .068], c + [s * .050, -.088, .165]], .003, 5, BLACK).on(Head=1), tube([c + [s * .088, -.02, .030], J + [s * .073, -.034, .015], J + [s * .030, -.076, -.030], J + [0, -.088, -.040]], .0026, 5, BLACK).on(Head=1)]
    return p


def flat_ze(b, what=BLACK):
    """the common man's cap: a band with a flat top"""
    return [stack(b, [(.016, .097, .111, -.011), (.050, .099, .112, -.010), (.094, .098, .109, -.008), (.116, .086, .096, -.004)], what, 2.5), sheet(np.array([[b.crown + [x, .098 + .010 * np.sin(u * 3), .020 + .070 * u] for x in np.linspace(-.05, .05, 5)] for u in np.linspace(0, 1, 5)]), False, what).on(Head=1)]


def brow_cloth(b, what=WHITE): return headband(b, what, .40, .12, 7, tail=0) + [lump(b, (.012, -.112, .062), (.017, .013, .011), what), lump(b, (-.014, -.112, .066), (.015, .012, .010), what)] + topknot(b, (0, .018, .108), (.030, .030, .030), what, None)
def war_cap(b): return flat_ze(b, RED)
def bare_knot(b): return topknot(b, (0, .012, .110), (.031, .030, .032), BLACK, WOOD)


def long_robe(b, long=-.84, wide=.26, collar=.064, tone_=C, cuff=.14, h=.10, vee=.17):
    ps = suit(b, long, "vee", vee=vee, collar=collar, legs=.10, waist=h, cuff=cuff, wide=wide, slit=.03, hem=.40, sleeve=.13); return ps + sash(b, h, .046, .42, .02, tone_, .022)


def official(b):
    ps = long_robe(b); hp = b.J["L Thigh"][2]; seal = [lump(b, (0, 0, 0), (.016, .010, .016), GOLD)]; q = ball([-.150, b.front(-.150, hp + .02) - .010, hp + .02], (.016, .012, .017), GOLD, 6, 10); r = tube([[-.145, b.front(-.145, hp + .09) - .012, hp + .09], [-.148, b.front(-.148, hp + .04) - .014, hp + .04]], .006, 6, C, .5)
    for k in (q, r): k.w = b.cling(k.x); k.level[:] = 4
    return ps + [q, r] + shoes(b, BLACK, lip=.05) + skin(b, .05, .22) + [cap_of_hair(b, .004), beard(b, .07, .9)] + jinxian(b)


def scholar(b): return long_robe(b, -.78, .18, .050) + shoes(b, BLACK, lip=.03) + skin(b, .05, .22) + [cap_of_hair(b, .004)] + jinxian(b, 1)
def elder(b): return long_robe(b, -.72, .10, .046) + shoes(b, BLACK) + skin(b, .05, .22) + [cap_of_hair(b, .004), beard(b, .17, 1.2)] + flat_ze(b)
def merchant(b): return long_robe(b, -.58, .0, .046, C, .11) + shoes(b, BLACK) + skin(b, .05, .22) + [cap_of_hair(b, .004), beard(b, .04, .7)] + flat_ze(b)


def worker_h(b, head=brow_cloth, long=-.24, arm=.72, legs=.26, apron=None, half=(.15, .18), chest=.29, barefoot=False):
    ps = suit(b, long, "vee", vee=.19, collar=.036, legs=legs, leg=.13, waist=.085, arm=arm, cuff=.115, chest=chest, slit=.10); ps += sash(b, .08, .036, .14, -.03, C, .018)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .44, apron, half)
    return ps + ([] if barefoot else shoes(b, STRAW, sole=STRAW)) + skin(b, .30, .24, .44 if barefoot else .34) + [cap_of_hair(b, .004)] + head(b)


def farmer(b): return worker_h(b, lambda b: cone_hat(b, .23, .11, .058, STRAW, 1.1), -.22, .60, .36)
def porter(b): return worker_h(b, brow_cloth, -.20, .58, .34, barefoot=True)
def cook(b): return worker_h(b, lambda b: hood(b, BLACK, .009, .020, (.44, .34, .22), .002, ((0, .02, .118), (.030, .030, .024))), -.34, .66, .14, WHITE, (.17, .21))


def guard(b):
    ps = suit(b, -.40, "vee", vee=.12, collar=.050, legs=.30, waist=.09, cuff=.085, slit=.05, hem=.37); ps += plates(b, PLATE, .10, .165, .095, flaps=.12, pads=.14, neck=.10, gap=0, lift=.014) + belt(b, .09, None, HIDE); return ps + shins(b, .085, .32, WHITE, .9) + shoes(b, BLACK) + skin(b, .05, .14) + [cap_of_hair(b, .003)] + war_cap(b)


# ---------------------------------------------------------------- women
def low_knot(b, big=1., lock=True):
    p = [coil(b, [(0, .086, -.010), (0, .106, -.045), (0, .108, -.095), (0, .100, -.140)], .026 * big, HAIR, 12, 1.3), lump(b, (0, .104, -.155), (.034 * big, .024, .030 * big)), coil(b, [(-.026, .118, -.105), (0, .128, -.105), (.026, .118, -.105)], .008, C)]
    for q in p: d = b.crown[2] - q.x[:, 2]; a = smooth((d - .05) / .10); q.w[:] = 0; q.w[:, IX["Head"]] = 1 - a; q.w[:, IX["Tail"]] = a
    if lock: q = coil(b, [(-.028, .108, -.15), (-.036, .112, -.20), (-.030, .110, -.25)], .007); q.w[:] = 0; q.w[:, IX["Tail"]] = 1; p.append(q)
    return p


def step_shaker(b):
    """a gold pin with hanging drops that sway at each step"""
    p = pins(b, [((-.02, -.03, .096), (.06, -.02, .116))], .0024) + [lump(b, (.064, -.02, .119), (.013, .006, .011), GOLD, 6, 10)]; return p + [coil(b, [(.058 + d, -.024, .112), (.060 + d, -.026, .078)], .0012, GOLD, 4) for d in (0, .010, .020)] + [lump(b, (.060 + d, -.026, .074), (.0045, .0045, .006), JADE, 5, 8) for d in (0, .010, .020)]


def crown_knot(b): return [lump(b, (0, .012, .102), (.042, .040, .026)), lump(b, (0, .014, .128), (.026, .024, .014))]


def lady(b):
    """the winding robe: the front goes round the body in a spiral with a broad border"""
    hp = b.J["L Thigh"][2]; ps = suit(b, -.87, "vee", vee=.12, collar=.056, legs=None, waist=.15, cuff=.13, wide=.24, slit=.02, hem=.33, sleeve=.105); ps += [spiral(b, hp + .10, drop=.94, width=.080)] + sash(b, .145, .066, .40, .02, C, .030); return ps + shoes(b, C, lip=.04) + skin(b, .05, .19) + [cap_of_hair(b, .010, .012)] + crown_knot(b) + low_knot(b, .9) + step_shaker(b)


def woman(b, long=-.10, arm=1., apron=None, head=low_knot, hem=.03, wide=.10, cuff=.10):
    ps = suit(b, long, "vee", vee=.14, collar=.036, skirt=(.15, .52, hem), tuck=b.J["L Thigh"][2] + .10, arm=arm, cuff=cuff, wide=wide, slit=.06, waist=.15); ps += sash(b, .150, .044, .46, -.03, C, .022)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .16, .56, apron, (.14, .20))
    return ps + shoes(b, C if not apron else STRAW, sole=STRAW) + skin(b, .12, .20) + [cap_of_hair(b, .008)] + head(b)


def workwoman(b): return woman(b, -.10, .66, B, lambda b: headband(b, C, .34, .16, 6, tail=0) + low_knot(b, .85, False), .14, 0, .11)
def maid(b): hp = b.J["L Thigh"][2]; ps = suit(b, -.80, "vee", vee=.13, collar=.044, legs=None, waist=.14, cuff=.10, wide=.06, slit=.02, hem=.32); return ps + [spiral(b, hp + .06, drop=.83, width=.045)] + sash(b, .135, .040, 0, 0, C, knot=False) + shoes(b, C) + skin(b, .05, .20) + [cap_of_hair(b, .008)] + low_knot(b, .8)
def granny(b): return woman(b, -.10, 1., None, lambda b: [lump(b, (0, .085, .040), (.036, .034, .034)), coil(b, [(-.044, .10, .045), (.044, .10, .045)], .003, WOOD, 6)], .05, 0)
def child(b): F = b.sex == "F"; ps = suit(b, -.44 if F else -.24, "vee", vee=.14, collar=.032, legs=.13, waist=.09, arm=.88, cuff=.10, slit=.08, wide=.04); return ps + sash(b, .085, .030, .16, .03, C, .016) + shoes(b, BLACK) + skin(b, .20, .20) + [cap_of_hair(b, .003)] + [q for s in (-1, 1) for q in ([lump(b, (s * .050, .0, .084), (.022, .020, .020)), coil(b, ring_way(.015, 10, (s * .046, .0, .066), "z"), .0045, RED, 6)] if not F else [coil(b, [(s * .070, .03, .040), (s * .098, .034, .050), (s * .108, .038, .010), (s * .092, .040, -.030)], .015), coil(b, [(s * .080, .012, .044), (s * .080, .050, .044)], .006, RED)])]


WEAR = {
    "official": (official, "M", dict(border=.09)), "scholar": (scholar, "M", dict(border=.06)), "elder": (elder, "M", dict(border=.045, grey=1)), "merchant": (merchant, "M", dict(border=.05)),
    "porter": (porter, "M", {}), "farmer": (farmer, "M", {}), "cook": (cook, "M", {}), "guard": (guard, "M", dict(border=.04)),
    "lady": (lady, "F", dict(skirt=1, silk=1, border=.08)), "woman": (woman, "F", dict(skirt=1)), "workwoman": (workwoman, "F", dict(skirt=1)), "maid": (maid, "F", dict(skirt=1, border=.045)), "granny": (granny, "F", dict(skirt=1, grey=1)),
    "boy": (child, "M", dict(child=1)), "girl": (child, "F", dict(child=1, border=.03)),
}
