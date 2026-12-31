"""Shang, about 1200 before our time: what people wear. Nothing here is used for any other dynasty.
After the jade and stone figures from Anyang: a narrow-sleeved jacket that closes to the right, a broad band round the waist, a skirt, and for people of rank a long cloth that hangs from the band in front of the knees; patterned borders. Hair in a short plait or coiled round the head, held by a ring, with many bone pins for women.
Working people: hemp, a short jacket, trousers tied at the calf."""
from parts import *                                                                # noqa: F403


def ring_cap(b, what=C, scroll=False):
    """a stiff band round the head, open on top; the figures of high rank have a roll in front"""
    p = [stack(b, [(.030, .094, .108, -.010), (.060, .097, .110, -.010), (.078, .096, .109, -.010), (.070, .085, .098, -.010)], what, cap=False)]
    if scroll: p += [coil(b, [(-.050, -.118, .056), (0, -.124, .056), (.050, -.118, .056)], .020, what), lump(b, (.052, -.118, .056), (.004, .013, .013), BRONZE), lump(b, (-.052, -.118, .056), (.004, .013, .013), BRONZE)]
    return p


def crown_plait(b):
    """a plait wound once round the head"""
    t = np.linspace(0, 2 * np.pi, 40); return [coil(b, np.c_[.090 * np.sin(t), .012 - .098 * np.cos(t), .046 + .012 * np.cos(t)], .012 * (1 + .18 * np.sin(t * 34)), k=8)]


def flat_cap(b): return [stack(b, [(.020, .096, .110, -.012), (.055, .100, .112, -.010), (.092, .102, .112, -.008), (.100, .094, .104, -.008)], B, 2.4), stack(b, [(.018, .098, .112, -.012), (.036, .099, .113, -.012)], C, 2.4, cap=False)]


def helmet(b):
    """cast bronze: a deep cap with a comb, a tube for feathers and the eyes of an animal over the brow"""
    low = lambda a: .34 - .62 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - .75) / .35); p = [b.dome(lambda a, e, r, h: max(r, .088) + .016 + .012 * g(np.cos(e) * np.sin(a), .02) * smooth(e), BRONZE, low).on(Head=1), coil(b, [(0, .02, .110), (0, .022, .165)], .011, BRONZE)]
    for s in (-1, 1): p += [lump(b, (s * .036, -.106, .058), (.017, .010, .013), BRONZE), coil(b, [(s * .018, -.110, .086), (s * .050, -.100, .096), (s * .075, -.078, .084)], .006, BRONZE)]
    for k in range(5): q = np.array([0, .022, .160]); d = np.array([(k - 2) * .016, .045 + .01 * abs(k - 2), .17 - .012 * abs(k - 2)]); p.append(tube([b.crown + q, b.crown + q + d * .55, b.crown + q + d + [0, .03, -.01]], [.004, .010, .003], 6, RED, .25).on(Head=1))
    return p


def noble(b, crown=lambda b: ring_cap(b, C, True), long=-.42, wide=0):
    ps = suit(b, long, "vee", collar=.052, skirt=(.09, .36, .12), over=True, waist=.09, cuff=.085, wide=wide, slit=.06); ps += sash(b, .085, .085, 0, knot=False); ps = with_apron(b, ps, b.J["L Thigh"][2] + .055, .52, C, (.060, .090), ring=False)
    return ps + shoes(b, HIDE) + skin(b, .05, .22) + [cap_of_hair(b)] + plait(b, .20, .014) + crown(b)


def diviner(b):
    ps = suit(b, -.72, "vee", collar=.060, legs=.14, waist=.10, cuff=.11, sleeve=.13, slit=.10); ps += sash(b, .10, .070, .50, 0, w=.034); return ps + shoes(b, HIDE) + skin(b, .05, .22) + [cap_of_hair(b)] + flat_cap(b) + pins(b, [((-.02, .06, .10), (.03, .14, .13))], what=WHITE)


def worker_s(b, hair=crown_plait, long=-.16, arm=.62, legs=.36, apron=None, wraps=False):
    ps = suit(b, long, "vee", vee=.18, collar=.034, legs=legs, leg=.115, waist=.08, arm=arm, cuff=.11); ps += sash(b, .075, .036, .16, .06, B); ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .56, apron, (.14, .19)) if apron else ps
    return ps + (shins(b, .085, .34, B, .85) if wraps else []) + shoes(b, STRAW, sole=STRAW) + skin(b, .36 if arm < .7 else .20, .24, None if wraps else legs + .08) + [cap_of_hair(b)] + hair(b)


def wound_cloth(b):
    """a cloth wound slantwise up the head like the horn of a ram, as Shen Congwen describes common people and slaves of the figures"""
    t = np.linspace(0, 5.2 * np.pi, 90); u = t / t[-1]; r = 1 - .62 * u; return [b.dome(lambda a, e, r, h: max(r, .086) + .008, C, lambda a: .34, n=26).on(Head=1), coil(b, np.c_[(.094 * r) * np.sin(t) + .020 * u, .004 - (.108 * r) * np.cos(t), .040 + .098 * u + .010 * np.sin(t)], .0165 * (1 - .30 * u), C, 9)]


def farmer(b): return worker_s(b, wound_cloth, -.42, .72, .16)
def porter(b): return worker_s(b, lambda b: headband(b, B, .30, .14, 4, tail=0) + plait(b, .20, .013), -.40, .80, .16, None, False)
def caster(b): return worker_s(b, lambda b: hood(b, C, .010), -.18, .55, .22, FUR, True)
def carver(b): return worker_s(b, lambda b: headband(b, C, .30, .12, 5, tail=.10), -.30, .9, .16)


def warrior(b):
    ps = suit(b, -.34, "round", legs=.28, waist=.09, cuff=.085, sleeve=.105, slit=.14); ps += plates(b, FUR, .125, .165, .090, flaps=.20, pads=0, neck=.09, gap=0) + sash(b, .085, .042, 0, what=B, knot=False)
    return ps + shins(b, .085, .32, B, .9) + shoes(b, HIDE) + skin(b, .06, .12) + [cap_of_hair(b, .003)] + helmet(b)


def elder(b): return noble(b, lambda b: headband(b, C, .34, .18, 5, tail=0) + [beard(b, .11)], -.50)


# ---------------------------------------------------------------- women: hair gathered on top with bone pins, or a coil at the neck
def pinned(b, n=5):
    p = [coil(b, np.c_[.046 * np.sin(t), .020 + .046 * np.cos(t), .092 + .020 * t / 12] if False else [(.046 * np.sin(k), .020 + .046 * np.cos(k), .090 + .0035 * k) for k in t], .017) for t in [np.linspace(0, 11, 34)]]
    for k in range(n): a = (k - (n - 1) / 2) * .42; p += pins(b, [((.03 * np.sin(a), .02, .100), (.105 * np.sin(a), .035, .105 + .075 * np.cos(a)))], .0022, WHITE) + [lump(b, (.108 * np.sin(a), .036, .108 + .078 * np.cos(a)), (.008, .004, .008), WHITE, 5, 8)]
    return p


def nape(b): return [lump(b, (0, .098, -.018), (.036, .028, .034)), coil(b, [(-.045, .100, -.012), (.045, .100, -.012)], .0032, WHITE, 6)]


def lady(b):
    ps = suit(b, -.55, "vee", vee=.13, collar=.046, skirt=(.14, .50, .02), over=True, waist=.14, cuff=.085, slit=.06, tight=.30); ps += sash(b, .135, .080, 0, knot=False); ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .62, C, (.055, .085), ring=False)
    N = b.J["Neck"][2]; return ps + shoes(b, C) + skin(b, .05, .20) + [cap_of_hair(b, .012, .010)] + ring_cap(b) + pinned(b, 7) + buttons(b, [(x, N - .13 - .035 * (1 - (x / .055) ** 2)) for x in np.linspace(-.05, .05, 7)], JADE, .008)


def woman(b, hair=lambda b: pinned(b, 2), long=-.20, hem=.10, arm=.92, apron=None):
    ps = suit(b, long, "vee", vee=.13, collar=.034, skirt=(.12, .44, hem), over=True, waist=.10, arm=arm, cuff=.085, slit=.08); ps += sash(b, .095, .045, .22, .04, C)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .12, .50, apron)
    return ps + shoes(b, STRAW, sole=STRAW) + skin(b, .12, .20) + [cap_of_hair(b)] + hair(b)


def workwoman(b): return woman(b, lambda b: nape(b) + headband(b, C, .30, .14, 4, tail=0), -.12, .20, .68, WHITE)
def granny(b): return woman(b, nape, -.34, .08)
def child(b): F = b.sex == "F"; ps = suit(b, -.34 if F else -.22, "vee", vee=.14, collar=.034, legs=.16 if F else .30, waist=.09, arm=.8, cuff=.09, slit=.10); return ps + sash(b, .085, .036, .16, .04) + shoes(b, STRAW, sole=STRAW) + skin(b, .22, .20, .42) + [cap_of_hair(b)] + ([lump(b, (s * .050, .02, .075), (.022, .022, .024)) for s in (-1, 1)] if F else plait(b, .17, .012))


WEAR = {
    "noble": (noble, "M", dict(border=.05)), "diviner": (diviner, "M", dict(border=.07)), "elder": (elder, "M", dict(grey=1, border=.04)), "carver": (carver, "M", {}), "caster": (caster, "M", {}),
    "farmer": (farmer, "M", {}), "porter": (porter, "M", {}), "guard": (warrior, "M", dict(closed=1)),
    "lady": (lady, "F", dict(skirt=1, border=.05)), "woman": (woman, "F", dict(skirt=1)), "workwoman": (workwoman, "F", dict(skirt=1)), "granny": (granny, "F", dict(skirt=1, grey=1)),
    "boy": (child, "M", dict(child=1)), "girl": (child, "F", dict(child=1)),
}
