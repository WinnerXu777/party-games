"""Chunqiu, about 550 before our time: what people wear. Nothing here is used for any other dynasty.
People of rank: jacket and skirt sewn into one long robe with wide dark borders, a silk sash, a cloth from the belt over the knees, a small cap (guan) on the knot of hair with a pin through it. Bronze hooks close the belts of fighting men.
Working people: a narrow jacket of hemp with trousers, a kerchief. Women: a long narrow robe, hair hanging down the back and tied low."""
from parts import *                                                                # noqa: F403


def small_guan(b, tall=.045, wing=False):
    """a stiff little cap over the knot, a pin through it, ribbons under the chin"""
    c = b.crown; J = b.J["Head"]; p = [stack(b, [(.084, .040, .046, .010), (.090 + tall * .5, .036, .044, .004), (.090 + tall, .030, .052, .010)], BLACK, 3), coil(b, [(-.070, .0, .100), (.070, 0, .100)], .0032, JADE, 6)]
    for s in (-1, 1): p.append(tube([c + [s * .034, -.012, .088], c + [s * .080, -.030, .035], J + [s * .070, -.034, .015], J + [s * .030, -.076, -.030], J + [0, -.088, -.040]], .0022, 5, BLACK).on(Head=1))
    if wing: p.append(sheet(np.array([[c + [x, y, .100 + tall + z] for x in (-.034, 0, .034)] for y, z in ((-.055, .000), (-.02, .012), (.03, .016), (.07, .002), (.085, -.030))]), False, BLACK).on(Head=1))
    return p


def low_tail(b, long=.42, bow=C):
    """women's hair: parted, hanging down the back and tied near the end"""
    c = b.crown; Z = np.linspace(c[2] - .03, c[2] - long, 26); y = gaussian_filter1d([max(c[1] + .100 - .04 * k, b.front(0, z, True) + .014) if z < b.J["Neck"][2] + .03 else c[1] + .098 - .02 * k for z, k in zip(Z, np.linspace(0, 1, 26))], 1.6); k = np.linspace(0, 1, 26); r = (.040 - .022 * k) * (1 + .35 * np.exp(-((k - .90) / .06) ** 2)); p = tube(np.c_[0 * Z, y, Z], r, 12, HAIR, .42); d = Z[0] - p.x[:, 2]; a, e = smooth((d - .02) / .10), smooth((d - .22) / .12); p.w[:, IX["Head"]] = 1 - a; p.w[:, IX["Tail"]] = a * (1 - e); p.w[:, IX["Tail1"]] = a * e; p.uv = np.c_[p.x[:, 0], p.x[:, 2]]; q = coil(b, [(-.024, y[20] - c[1], Z[20] - c[2]), (0, y[20] - c[1] + .012, Z[20] - c[2]), (.024, y[20] - c[1], Z[20] - c[2])], .010, bow, 8); q.w[:] = 0; q.w[:, IX["Tail1"]] = 1; return [p, q]


def kerchief(b): return hood(b, C, .011, .010, (.40, .36, .34), .003, ((0, .108, -.012), (.022, .014, .014)))
def plain_knot(b): return topknot(b, (0, .030, .104), (.028, .028, .026), C, WOOD)
def side_flat(b): return topknot(b, (0, .055, .088), (.034, .026, .022), C, WHITE)


def lord(b, head=lambda b: small_guan(b, .055, True), long=-.80, wide=.22, cloth=True):
    ps = suit(b, long, "vee", vee=.17, collar=.062, legs=.12, waist=.10, cuff=.12, wide=wide, slit=.05, hem=.42, sleeve=.13); ps += sash(b, .095, .065, .46, 0, B, .038, .012)
    if cloth: ps = with_apron(b, ps, b.J["L Thigh"][2] + .070, .58, B, (.080, .125), ring=False)
    return ps + shoes(b, BLACK, lip=.02) + skin(b, .05, .22) + [cap_of_hair(b)] + head(b)


def scholar(b): return lord(b, lambda b: small_guan(b, .030), -.74, .10, False)
def elder(b): return lord(b, lambda b: small_guan(b, .025) + [beard(b, .15, 1.1)], -.70, .08, False)


def merchant(b):
    ps = suit(b, -.50, "vee", collar=.048, legs=.12, waist=.09, cuff=.10, slit=.16); return ps + belt(b, .09, None, HIDE) + buttons(b, [(0, b.J["L Thigh"][2] + .09)], BRONZE, .016) + shoes(b, HIDE) + skin(b, .05, .22) + [cap_of_hair(b)] + side_flat(b)


def swordsman(b):
    """a man of the lowest rank of nobles, who fights: short robe, belt with a bronze hook, wide-legged trousers tied below"""
    hp = b.J["L Thigh"][2]; ps = suit(b, -.40, "vee", collar=.050, legs=.25, leg=.12, waist=.09, cuff=.085, slit=.12); ps += belt(b, .09, None, BLACK) + buttons(b, [(-.012, hp + .09), (.012, hp + .09)], BRONZE, .011)
    x = -.0; s = [[.205, -.10, hp + .12], [.215, -.02, hp + .02], [.235, .16, hp - .20], [.255, .34, hp - .42]]; blade = tube(s, [.012, .015, .014, .010], 8, BLACK, .5); grip = tube([[.200, -.20, hp + .23], [.205, -.10, hp + .12]], .010, 8, BRONZE)
    for q in (blade, grip): q.w[:, IX["Pelvis"]] = 1; q.level[:] = 4
    return ps + [blade, grip] + shins(b, .085, .28, C, .9) + shoes(b, HIDE) + skin(b, .05, .22) + [cap_of_hair(b)] + plain_knot(b)


def worker_c(b, head=kerchief, long=-.42, arm=.82, legs=.18, apron=None, barefoot=False):
    ps = suit(b, long, "vee", vee=.17, collar=.032, legs=legs, leg=.12, waist=.085, arm=arm, cuff=.10); ps += sash(b, .08, .040, .20, -.05, C)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .50, apron)
    return ps + ([] if barefoot else shoes(b, STRAW, sole=STRAW)) + skin(b, .22, .22, .46 if barefoot else .26) + [cap_of_hair(b)] + head(b)


def farmer(b): return worker_c(b, lambda b: cone_hat(b, .22, .115, .068, STRAW, 1.6) + plain_knot(b)[:0], -.38, .62, .36, None, True)
def porter(b): return worker_c(b, plain_knot, -.40, .74, .20)
def potter(b): return worker_c(b, kerchief, -.42, .72, .16, B)


def guard(b):
    """armour of lacquered hide plates laced with red cord, over a short robe; a plain bronze helmet"""
    ps = suit(b, -.42, "vee", collar=.050, legs=.27, waist=.09, cuff=.08, slit=.16); ps += plates(b, PLATE, .115, .165, .100, flaps=.17, pads=.20, neck=.15, gap=0, lift=.015) + belt(b, .09, None, HIDE); low = lambda a: .38 - .75 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - .85) / .25)
    h = [b.dome(lambda a, e, r, h: max(r, .088) + .015, BRONZE, low).on(Head=1), coil(b, [(0, -.01, .112), (0, .0, .126), (0, .016, .126), (0, .026, .112)], .0045, BRONZE)]; return ps + shins(b, .085, .30, C, .9) + shoes(b, HIDE) + skin(b, .05, .22) + [cap_of_hair(b, .002)] + h


def lady(b):
    """a robe to the ground, broad borders, a wide sash, a string of jade from the belt"""
    hp = b.J["L Thigh"][2]; ps = suit(b, -.86, "vee", vee=.13, collar=.055, legs=None, waist=.15, cuff=.12, wide=.18, slit=.03, hem=.36, sleeve=.105); ps += sash(b, .145, .085, 0, 0, B, knot=False); y = lambda z: b.front(.07, z) - .012; p = [ball([.07, y(z), z], (.010, .004, .010 if k % 2 else .016), JADE, 6, 10) for k, z in enumerate(np.linspace(hp + .06, hp - .36, 8))]
    for q in p: q.w = b.cling(np.repeat(q.x.mean(0)[None], len(q.x), 0)); q.soft[:] = 1; q.level[:] = 3
    return ps + p + shoes(b, C, lip=.02) + skin(b, .05, .20) + [cap_of_hair(b, .008, .004)] + low_tail(b, .50) + pins(b, [((-.04, .01, .098), (.05, .01, .104))], what=JADE)


def woman(b, long=-.74, arm=1., apron=None, head=lambda b: low_tail(b, .40), legs=None):
    ps = suit(b, long, "vee", vee=.13, collar=.038, legs=legs, waist=.13, cuff=.085, slit=.06, arm=arm, hem=.33); ps += sash(b, .125, .055, .24, .04, B)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .15, .52, apron)
    return ps + shoes(b, STRAW if apron else C, sole=STRAW) + skin(b, .10, .20) + [cap_of_hair(b, .006)] + head(b)


def workwoman(b): return woman(b, -.56, .70, WHITE, lambda b: hood(b, C, .012, .006, (.36, .30, .34), .003, ((0, .100, -.030), (.034, .028, .026))), .10)
def granny(b): return woman(b, -.70, 1., None, lambda b: [lump(b, (0, .100, -.035), (.036, .026, .040)), coil(b, [(-.036, .108, -.030), (.036, .108, -.030)], .008, C)], .08)
def child(b): F = b.sex == "F"; ps = suit(b, -.42 if F else -.26, "vee", vee=.14, collar=.032, legs=.14, waist=.10, arm=.85, cuff=.09, slit=.10); return ps + sash(b, .095, .034, .16, .04) + shoes(b, C if F else STRAW, sole=STRAW) + skin(b, .20, .20) + [cap_of_hair(b, .003)] + [q for s in (-1, 1) for q in ([lump(b, (s * .055, -.010, .070), (.017, .017, .026)), coil(b, ring_way(.014, 10, (s * .052, -.008, .056), "z"), .004, C, 6)] if not F else [lump(b, (s * .078, .035, .000), (.020, .024, .036)), coil(b, [(s * .070, .030, .034), (s * .090, .036, .030)], .006, C)])]


WEAR = {
    "lord": (lord, "M", dict(border=.09, silk=1)), "scholar": (scholar, "M", dict(border=.06)), "elder": (elder, "M", dict(border=.05, grey=1)), "merchant": (merchant, "M", dict(border=.035)), "swordsman": (swordsman, "M", dict(border=.04)),
    "porter": (porter, "M", {}), "farmer": (farmer, "M", {}), "potter": (potter, "M", {}), "guard": (guard, "M", {}),
    "lady": (lady, "F", dict(skirt=1, silk=1, border=.09)), "woman": (woman, "F", dict(skirt=1, border=.035)), "workwoman": (workwoman, "F", {}), "granny": (granny, "F", dict(skirt=1, grey=1)),
    "boy": (child, "M", dict(child=1)), "girl": (child, "F", dict(child=1)),
}
