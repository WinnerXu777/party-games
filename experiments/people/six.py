"""The Six Dynasties, about 450: what people wear. Nothing here is used for any other dynasty.
After the tomb figures and brick pictures of Nanjing: wide loose gowns with great sleeves and bare chests of the learned; a broad-sleeved short jacket with wide trousers bound under the knee (kuzhe) for travelling and for soldiers; the two-piece vest (liangdang) over it. A cage of lacquered gauze over a small cap. Women: a short tight jacket, a high-waisted, long, striped or pleated skirt, high artificial hair in loops. Clogs with two teeth."""
from parts import *                                                                # noqa: F403


def gauze_cage(b, high=.088, flaps=True):
    """the lacquered cage: tall, flat-topped, higher behind, with ear flaps"""
    c = b.crown; n = 28; a = np.linspace(0, 2 * np.pi, n, endpoint=False); R = [[(c[0] + (.097 - .010 * u) * np.sin(t), c[1] + .008 - (.108 - .010 * u) * np.cos(t), c[2] + .028 + u * (high + .022 * (1 - np.cos(t)) / 2)) for t in a] for u in np.linspace(0, 1, 7)]; R.append([list(np.mean(R[-1], 0) + [0, 0, .003])] * n); p = [sheet(np.array(R), True, BLACK).on(Head=1), stack(b, [(.022, .099, .112, -.008), (.036, .100, .113, -.008)], BLACK, cap=False)]
    if flaps:
        for s in (-1, 1): J = b.J["Head"]; p += [sheet(np.array([[c + [s * (.099 + .002 * k), y * (1 - .3 * k) + .012, .030 - .075 * k] for y in (-.034, 0, .034)] for k in np.linspace(0, 1, 5)]), False, BLACK).on(Head=1), tube([c + [s * .100, .0, -.040], J + [s * .070, -.045, -.004], J + [s * .030, -.078, -.032], J + [0, -.088, -.040]], .0024, 5, BLACK).on(Head=1)]
    return p


def small_cap(b): return [stack(b, [(.052, .058, .066, .014), (.085, .052, .060, .018), (.120, .040, .052, .026), (.128, .030, .042, .026)], BLACK, 3), coil(b, [(-.070, .02, .100), (.070, .02, .100)], .003, WOOD, 6)]
def two_buns(b): return [q for s in (-1, 1) for q in (lump(b, (s * .046, .02, .094), (.030, .028, .028)), coil(b, ring_way(.020, 10, (s * .040, .02, .074), "z"), .004, C, 6))]
def scarf_cap(b): return hood(b, C, .010, .012, (.42, .36, .26), .004, ((0, .070, .070), (.030, .026, .026))) + [coil(b, [(s * .012, .104, .060), (s * .024, .122, .010), (s * .030, .120, -.060)], .008, C, 7, .35) for s in (-1, 1)]


def clogs(b, what=WOOD):
    out = b.bare(arms=.05, legs=.2) if False else []
    for sd in "LR": q = b.shoe(sd, .040, what=what, sole=what); out.append(q)
    return out


def recluse(b, head=small_cap, long=-.80, wide=.24, vee=.26, legs=.12):
    """the learned at ease: open gown, great sleeves, belt low and loose"""
    ps = suit(b, long, "vee", vee=vee, collar=.056, legs=legs, waist=.05, tight=.18, cuff=.17, wide=wide, slit=.04, hem=.42, sleeve=.14, chest=.30); ps += sash(b, .045, .036, .52, .03, C, .020); return ps + clogs(b) + skin(b, .06, .32, .12) + [cap_of_hair(b, .006)] + head(b)


def official(b):
    ps = suit(b, -.84, "vee", vee=.16, collar=.060, legs=.10, waist=.10, cuff=.16, wide=.24, slit=.03, hem=.42, sleeve=.13); ps += sash(b, .095, .060, .50, 0, B, .040); return ps + shoes(b, BLACK, lip=.06) + skin(b, .05, .22) + [cap_of_hair(b, .003), beard(b, .06, .8)] + gauze_cage(b)


def elder(b): return recluse(b, lambda b: scarf_cap(b) + [beard(b, .20, 1.2)], -.74, .20, .18)


def kuzhe(b, long=-.30, wide=.18, cuff=.15, arm=.95, legs=.10, vest=None, h=.09, tie=None):
    """a jacket with broad sleeves, very wide trousers, tied below the knee"""
    ps = suit(b, long, "vee", vee=.16, collar=.044, legs=legs, leg=.20, waist=h, cuff=cuff, wide=wide, arm=arm, slit=.06); ps += plates(b, vest, .11, .120, .085, flaps=0, pads=0, neck=.15) if vest else []; ps += tie(b) if tie else belt(b, h, None, HIDE); K = b.J["L Calf"][2] - .055
    for s in "LR":
        rows = []
        for z in (K - .012, K, K + .012): m = b.slice(z, s); c, r = (m.max(0) + m.min(0)) / 2, (m.max(0) - m.min(0)) / 2 + .030; rows.append([[c[0] + r[0] * np.cos(a), c[1] + r[1] * np.sin(a), z] for a in np.linspace(0, 2 * np.pi, 16, endpoint=False)])
        c = np.mean(rows[1], 0); lo = [q for q in b.dressed if q is not b.worn]
        for q in lo + ps:                                                            # the cord gathers the leg of the trousers
            if q is b.worn or not (q.what == B).any() : continue
            e = q.x[:, :2] - c[:2]; near_ = (np.sign(q.x[:, 0]) == np.sign(c[0])) & (abs(q.x[:, 2] - K) < .09); d = np.linalg.norm(e, axis=1); most = r.mean() - .014 + 2.4 * np.maximum(0, abs(q.x[:, 2] - K) - .010) ** 1.1; f = np.where(near_ & (q.what == B), np.minimum(1, most / d.clip(.01)), 1); q.x[:, :2] = c[:2] + e * f[:, None]
        p = sheet(np.array(rows), True, C); p.w[:] = 0; p.w[:, IX[s + " Calf"]] = 1; ps.append(p)
    return ps


def traveller(b): return kuzhe(b, -.34, .20) + shoes(b, BLACK, lip=.03) + skin(b, .05, .22) + [cap_of_hair(b, .003)] + gauze_cage(b, .070, False)
def guard(b): return kuzhe(b, -.36, .06, .11, 1., .10, PLATE) + shoes(b, BLACK) + skin(b, .05, .22) + [cap_of_hair(b, .003)] + [b.dome(lambda a, e, r, h: max(r, .088) + .015 + .006 * np.cos(a * 8) ** 8, STEEL, lambda a: .36 - .55 * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - .7) / .3)).on(Head=1), coil(b, [(0, 0, .108), (0, 0, .150)], .006, STEEL), lump(b, (0, 0, .165), (.018, .018, .022), RED)]


def worker_x(b, head=scarf_cap, long=-.26, arm=.62, legs=.34, apron=None, vee=.20):
    ps = suit(b, long, "vee", vee=vee, collar=.034, legs=legs, leg=.15, waist=.08, arm=arm, cuff=.13, slit=.08, chest=.29); ps += sash(b, .075, .034, .18, .05, C, .018)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .48, apron)
    return ps + shoes(b, STRAW, sole=STRAW) + skin(b, .34, .26, .42) + [cap_of_hair(b, .004)] + head(b)


def farmer(b): return worker_x(b, lambda b: cone_hat(b, .27, .16, .060, STRAW, 1.0), -.24, .58, .36)
def worker_k(b, head, long=-.26, arm=.66, apron=None):
    """jacket and wide trousers tied under the knee, as ordinary men wear them on the painted bricks of Dengxian"""
    ps = kuzhe(b, long, 0, .13, arm, .13, tie=lambda b: sash(b, .085, .034, .18, .05, C, .018)); ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .44, apron) if apron else ps; return ps + shoes(b, STRAW, sole=STRAW) + skin(b, .30, .24) + [cap_of_hair(b, .004)] + head(b)


def boatman(b): return worker_k(b, lambda b: [lump(b, (0, .012, .108), (.028, .026, .028)), coil(b, ring_way(.022, 12, (0, .012, .088), "z"), .006, C, 7)], -.22, .58)
def potter(b): return worker_k(b, small_cap, -.28, .62, A)


def monk(b):
    """grey-brown robe, a brown mantle under the right arm and over the left shoulder; shaven head"""
    ps = suit(b, -.80, "vee", vee=.15, collar=.050, legs=.10, waist=None, cuff=.15, wide=.18, slit=.04, hem=.38); N = b.J["Neck"][2]; t = b.worn; x, y, z = t.x.T
    top_ = np.where(y < b.J["Spine2"][1], N - .10 + .95 * (x - .06), N - .02 + .80 * (x - .08)); f = np.minimum.reduce([top_ - z, z - (b.J["L Thigh"][2] - .56), np.where(t.isarm & (x < 0), -1., .3), np.where(t.isarm & (x > 0), .22 - t.al, .3)]); m = carve(t, f, .010, C, .012, 2)
    return ps + [m] + shoes(b, STRAW, sole=STRAW) + skin(b, .05, .22)


# ---------------------------------------------------------------- women: high hair, partly false; a small jacket and a long skirt that begins high
def flying(b):
    """two loops that stand up like wings"""
    p = [lump(b, (0, .016, .092), (.046, .044, .022))]
    for s in (-1, 1): p += [coil(b, [(s * .012, .02, .100), (s * .020, .02, .165), (s * .056, .02, .200), (s * .082, .02, .165), (s * .062, .02, .115), (s * .030, .02, .096)], .0115)]
    return p + [lump(b, (0, -.030, .108), (.012, .006, .012), GOLD, 6, 10)] + pins(b, [((-.075, .01, .088), (.075, .01, .088))])


def cross_bun(b): return [lump(b, (0, .012, .100), (.030, .030, .024)), coil(b, [(-.088, .012, .118), (-.045, .012, .134), (0, .012, .130), (.045, .012, .134), (.088, .012, .118)], .021), coil(b, [(-.088, .0, .112), (-.100, .0, .060), (-.094, .004, .010)], .014), coil(b, [(.088, .0, .112), (.100, .0, .060), (.094, .004, .010)], .014), coil(b, [(-.014, -.008, .120), (0, -.016, .134), (.014, -.008, .120)], .006, C)]
def round_bun(b): return [lump(b, (0, .030, .100), (.044, .040, .034)), coil(b, ring_way(.034, 14, (0, .028, .078), "z"), .006, C, 7)]


def skirted(b, hair=round_bun, wide=.22, arm=1., cuff=.14, hem=.0, half=.62, vee=.15, high=.21, apron=None, straps=0, shoe=None):
    hp = b.J["L Thigh"][2]; b.fan = straps; ps = suit(b, -.02, "vee", vee=vee, collar=.036, skirt=(high, half, hem), tuck=hp + .13, arm=arm, cuff=cuff, wide=wide, slit=.05, waist=high)
    ps += sash(b, high - .008, .050, .62, .02, C, .026)
    if apron: ps = with_apron(b, ps, hp + high + .01, .62, apron, (.13, .20))
    return ps + shoes(b, shoe if shoe is not None else C, lip=.0 if apron else .06) + skin(b, .10, .20) + [cap_of_hair(b, .010, .010)] + hair(b)


def lady(b): return skirted(b, flying, .24, 1., .15, -.01, .66)
def woman(b): return skirted(b, cross_bun, .10, 1., .12, .03, .56, straps=1)
def workwoman(b): return skirted(b, lambda b: headband(b, C, .36, .16, 6, tail=0) + round_bun(b)[:1], 0, .62, .11, .16, .48, apron=WHITE, shoe=STRAW)
def maid(b): return skirted(b, lambda b: [q for s in (-1, 1) for q in (coil(b, ring_way(.030, 16, (s * .058, .02, .112), "y"), .011), coil(b, ring_way(.012, 10, (s * .048, .02, .080), "z"), .005, C, 6))], .06, .95, .11, .03, .52)
def granny(b): return skirted(b, lambda b: [lump(b, (0, .070, .070), (.038, .034, .032)), coil(b, [(-.046, .08, .075), (.046, .08, .075)], .003, WOOD, 6)], .10, 1., .13, .05, .48, high=.16)
def child(b): F = b.sex == "F"; ps = suit(b, -.40 if F else -.26, "vee", vee=.15, collar=.032, legs=.16, leg=.15, waist=.10, arm=.85, cuff=.13, slit=.06, wide=.08); return ps + sash(b, .095, .030, .20, .03, C, .018) + shoes(b, C if F else STRAW, sole=STRAW) + skin(b, .24, .22, .22) + [cap_of_hair(b, .003)] + (two_buns(b) if F else [lump(b, (0, -.040, .098), (.024, .022, .018)), coil(b, ring_way(.018, 12, (0, -.040, .086), "z"), .004, RED, 6)])


WEAR = {
    "official": (official, "M", dict(border=.07, silk=.5)), "recluse": (recluse, "M", dict(border=.055)), "elder": (elder, "M", dict(border=.05, grey=1)), "traveller": (traveller, "M", dict(border=.035, room=.06)), "monk": (monk, "M", dict(bald=1)),
    "farmer": (farmer, "M", {}), "boatman": (boatman, "M", dict(room=.06)), "potter": (potter, "M", dict(room=.06)), "guard": (guard, "M", dict(room=.06)),
    "lady": (lady, "F", dict(skirt=1, silk=1, border=.05)), "woman": (woman, "F", dict(skirt=1, border=.03, stripe=.10)), "workwoman": (workwoman, "F", dict(skirt=1)), "maid": (maid, "F", dict(skirt=1)), "granny": (granny, "F", dict(skirt=1, grey=1)),
    "boy": (child, "M", dict(child=1)), "girl": (child, "F", dict(child=1)),
}
