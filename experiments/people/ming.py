"""Ming, about 1580: what people wear. Nothing here is used for any other dynasty.
Officials in the black gauze hat with two oval wings and a round-collared red, blue or green robe with an embroidered square on breast and back, a stiff hoop of a belt, black boots with white soles. The learned in a full gown with a wide dark collar edge, a tall square cap or a soft one with streamers. Men of the guard in a robe with a pleated skirt. Ordinary men: a round cap of six pieces, or a net over the hair and a knot. Women: a jacket to the hip or knee with a standing or crossed collar, over it a long vest, a pleated skirt with a smooth front and woven bands; hair under a small crown of black gauze stuck with gold pins, a band across the brow."""
from parts import *                                                                # noqa: F403


def gauze_hat(b):
    c = b.crown; p = [stack(b, [(.012, .098, .113, -.010), (.050, .100, .114, -.010), (.084, .094, .105, -.004), (.098, .080, .090, -.002)], BLACK, 2.2), stack(b, [(.070, .078, .058, -.034), (.120, .078, .058, -.036), (.150, .066, .048, -.036), (.160, .044, .030, -.036)], BLACK, 2.3)]
    for s in (-1, 1): p.append(sheet(np.array([[c + [s * (.070 + .165 * u), .098 + .012 * u, .040 + v * .030 * np.sqrt(max(.02, 1 - (2 * u - 1.05) ** 2)) + .012 * u] for u in np.linspace(0, 1, 11)] for v in (-1, 0, 1)]), False, BLACK).on(Head=1))
    return p


def six_cap(b): return [b.dome(lambda a, e, r, h: max(r, .088) + .017 + .003 * np.cos(a * 6) ** 6 * np.cos(e) + .012 * g(e - 1.45, .22), BLACK, lambda a: .30 - .12 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 2.4)).on(Head=1), lump(b, (0, .0, .128), (.009, .009, .009), BLACK, 6, 9)]
def square_cap(b): return [stack(b, [(.014, .096, .110, -.010), (.160, .104, .114, -.010), (.163, .080, .090, -.010)], BLACK, 4.5)]


def flowing_cap(b):
    """a soft cap with a flat sloping top and two streamers"""
    c = b.crown; return [stack(b, [(.012, .097, .112, -.010), (.060, .098, .112, -.012), (.110, .088, .096, -.014), (.128, .060, .066, -.016)], C, 2.4), sheet(np.array([[c + [x, -.085 + .20 * u, .140 - .040 * u + .010 * np.cos(x * 30)] for x in np.linspace(-.060, .060, 7)] for u in np.linspace(0, 1, 5)]), False, C).on(Head=1)] + [q for s in (-1, 1) for q in [_tail(b, s)]]


def _tail(b, s): p = sheet(np.array([[b.crown + [s * .030 + x, .108 + .012 * u, .070 - .26 * u] for x in (-.018, .018)] for u in np.linspace(0, 1, 7)]), False, C); p.w[:] = 0; p.w[:, IX["Head"]] = 1; k = smooth((b.crown[2] + .05 - p.x[:, 2]) / .14); p.w[:, IX["Head"]] = 1 - k; p.w[:, IX["Tail"]] = k; return p


def netted(b): return [b.dome(lambda a, e, r, h: max(r, .086) + .0135, BLACK, lambda a: .28 - .30 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 2.2), n=30).on(Head=1)] + topknot(b, (0, .012, .112), (.024, .024, .028), BLACK, WOOD)
def cloth_wrap(b): return hood(b, C, .009, .010, (.38, .30, .30), .002) + [coil(b, [(-.052, -.092, .068), (0, -.112, .078), (.052, -.092, .068)], .010, C, 8), lump(b, (0, .026, .116), (.026, .026, .024), C)]
def rain_hat(b): return cone_hat(b, .22, .13, .058, STRAW, .75)


def round_robe(b, long=-.86, wide=.24, cuff=.16, waist=.06, tight=.05, legs=.10, slit=.05, hem=.43): return suit(b, long, "round", legs=legs, waist=waist, tight=tight, cuff=cuff, wide=wide, slit=slit, hem=hem, high=.022, sleeve=.13, collar_what=A, chest=.30)


def hoop(b, z, out=.028):
    """a stiff belt that stands away from the body, set with plaques"""
    r = b.ring(z, .034, out, BLACK, dip=-.012); R = r.R + .006; q = []
    for k in (-4, -3, -1.4, 0, 1.4, 3, 4): a = k * .24; i = int(round(a / (2 * np.pi) * len(R))) % len(R); q.append(ball([np.sin(a) * R[i], r.cy - np.cos(a) * R[i], z - .012 * np.cos(a)], (.018 if abs(k) in (0, 3) else .010, .006, .015), JADE, 5, 9))
    for p in q: p.w = np.repeat(b.cling(p.x.mean(0)[None]), len(p.x), 0); p.soft[:] = 1; p.level[:] = 3
    return [r] + q


def official(b): ps = round_robe(b); return ps + [badge(b, .135, .22), badge(b, .135, .20, True)] + hoop(b, b.J["L Thigh"][2] + .13) + boots(b, sole=WHITE) + skin(b, .05, .10) + [cap_of_hair(b, .002), beard(b, .12, .9)] + gauze_hat(b)


def scholar(b, hat=square_cap, long=-.84, wide=.24, collar=.050):
    ps = suit(b, long, "vee", vee=.13, collar=collar, legs=.10, waist=.12, tight=.10, cuff=.17, wide=wide, slit=.05, hem=.42, sleeve=.13, chest=.295); ps += sash(b, .125, .014, .62, .0, C, .010, .006); return ps + shoes(b, C if hat is flowing_cap else BLACK, lip=.03) + skin(b, .05, .18) + [cap_of_hair(b, .002)] + hat(b)


def gentleman(b): return scholar(b, flowing_cap, -.82, .22, .040)
def elder(b): return scholar(b, lambda b: six_cap(b) + [beard(b, .20, 1.2)], -.74, .16)
def shopman(b): ps = suit(b, -.62, "vee", vee=.12, collar=.036, legs=.10, waist=.09, cuff=.10, slit=.24, hem=.38); return ps + sash(b, .09, .030, .24, -.07, C, .016) + shoes(b, BLACK) + skin(b, .05, .17) + [cap_of_hair(b, .002)] + six_cap(b)


def guard(b):
    """robe with a pleated skirt, scale vest, a bowl helmet with a brim and a red plume"""
    ps = suit(b, -.60, "vee", vee=.10, collar=.040, legs=.20, waist=.10, cuff=.085, slit=.02, hem=.46); ps += plates(b, SCALE, .11, .150, .090, flaps=0, pads=.12, neck=.09) + belt(b, .10, None, HIDE); return ps + boots(b, .26, sole=WHITE) + skin(b, .05, .13) + [cap_of_hair(b, .002)] + [stack(b, [(.004, .138, .150, -.012), (.020, .101, .114, -.011), (.022, .100, .113, -.010), (.070, .092, .102, -.006), (.112, .060, .066, -.004), (.132, .018, .020, -.004)], STEEL), coil(b, [(0, .004, .125), (0, .004, .200)], .005, STEEL, 7), lump(b, (0, .006, .190), (.022, .024, .030), RED), coil(b, [(0, .010, .200), (0, .040, .195), (0, .060, .160)], .010, RED, 7)]


def worker_m(b, head=netted, long=-.26, arm=.62, legs=.22, apron=None, wraps=False):
    ps = suit(b, long, "vee", vee=.17, collar=.030, legs=legs, leg=.13, waist=.085, arm=arm, cuff=.12, slit=.16, chest=.285); ps += sash(b, .082, .036, .16, .06, C, .016)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .54, apron, (.16, .21))
    return ps + (shins(b, .085, .32, WHITE, .8) if wraps else []) + shoes(b, STRAW if wraps or legs > .2 else BLACK, sole=STRAW) + skin(b, .30, .23) + [cap_of_hair(b, .002)] + head(b)


def porter(b): return worker_m(b, cloth_wrap, -.24, .58, .22, None, True)
def farmer(b): return worker_m(b, rain_hat, -.22, .60, .36)
def craftsman(b): return worker_m(b, netted, -.30, .66, .12, B)


def monk(b):
    ps = suit(b, -.82, "vee", vee=.13, collar=.060, legs=.10, waist=None, cuff=.17, wide=.24, slit=.04, hem=.40); N = b.J["Neck"][2]; t = b.worn; x, y, z = t.x.T
    top_ = np.where(y < b.J["Spine2"][1], N - .08 + .88 * (x - .055), N - .02 + .75 * (x - .08)); f = np.minimum.reduce([top_ - z, z - (b.J["L Thigh"][2] - .58), np.where(t.isarm & (x < 0), -1., .3), np.where(t.isarm & (x > 0), .24 - t.al, .3)]); q = ball([.085, b.front(.085, N - .16) - .022, N - .16], (.024, .006, .024), JADE, 6, 12); q.w = b.cling(q.x); q.level[:] = 4; return ps + [carve(t, f, .010, C, .012, 2), q] + shoes(b, BLACK, lip=.02) + skin(b, .05, .18)


# ---------------------------------------------------------------- women
def gauze_crown(b, pins_=True):
    """the small cone of gauze or silver wire over the knot, gold pins all round it"""
    p = [stack(b, [(.066, .058, .062, .012), (.100, .050, .052, .016), (.140, .034, .034, .022), (.158, .014, .014, .026)], BLACK)]
    if pins_: p += [lump(b, (0, -.046, .096), (.018, .006, .020), GOLD, 6, 11), lump(b, (0, -.030, .134), (.011, .006, .013), GOLD, 6, 9)] + [lump(b, (s * .052, -.018, .088), (.011, .011, .011), GOLD, 6, 9) for s in (-1, 1)] + [lump(b, (s * .034, -.042, .086), (.008, .005, .009), JADE, 5, 8) for s in (-1, 1)] + pins(b, [((-.092, .015, .076), (.092, .015, .076))], .003)
    return p


def brow_band(b, what=BLACK): p = headband(b, what, .34, .16, 5, tail=0); return p + [lump(b, (0, -.118, .046), (.009, .005, .009), JADE, 5, 8)]
def peach(b): return [lump(b, (0, .022, .110), (.036, .030, .036)), coil(b, ring_way(.030, 14, (0, .022, .086), "z"), .006, C, 7), lump(b, (0, -.012, .112), (.010, .005, .010), GOLD, 5, 9)]


def skirt_bands(b): hp = b.J["L Thigh"][2]; s = b.dressed[0]; lo = s.x[:, 2].min(); return [stripe(b, lambda x, y, z, a: z - (lo + .055), .060, C, .004, s, 1), stripe(b, lambda x, y, z, a: z - (lo + .30), .050, C, .004, s, 1)]


def jacket(b, hair=gauze_crown, long=-.30, wide=.22, cuff=.13, hem=.02, vest=None, stand=True, bands=True):
    """jacket hanging free over the skirt"""
    ps = suit(b, long, "round" if stand else "vee", vee=.13, collar=.032, skirt=(.12, .50, hem), over=True, waist=None, cuff=cuff, wide=wide, slit=.14, high=.042, collar_what=WHITE if stand else C, hem=.35); ps += skirt_bands(b) if bands else []; N = b.J["Neck"][2]
    if vest: ps += overcoat(b, vest, .030, .024, 0, .16, arm=.10, slit=.45, neck_gap=.012, what=B if False else C, trim=BLACK)
    elif stand: ps += buttons(b, [(0, N - .025 - .062 * k) for k in range(5)], GOLD, .0065)
    return ps + shoes(b, C) + skin(b, .05, .10 if stand else .18) + [cap_of_hair(b, .008, .008)] + hair(b)


def lady(b): return jacket(b, lambda b: gauze_crown(b) + brow_band(b), -.36, .23, .14, -.01)
def woman(b): return jacket(b, lambda b: gauze_crown(b, False) + brow_band(b, C), -.52, .08, .11, .03, -.44, True, False)
def workwoman(b):
    ps = suit(b, -.24, "vee", vee=.15, collar=.028, skirt=(.12, .44, .17), over=True, waist=.09, arm=.68, cuff=.11, slit=.14); ps = with_apron(b, ps, b.J["L Thigh"][2] + .10, .54, C, (.15, .20)); return ps + shoes(b, BLACK) + skin(b, .22, .20) + [cap_of_hair(b, .003)] + hood(b, WHITE, .008, .004, (.34, .24, .26), .002) + [lump(b, (0, .040, .104), (.034, .034, .030), WHITE)]


def maid(b): return jacket(b, peach, -.36, .04, .10, .04, -.10, False, False)
def granny(b): return jacket(b, lambda b: brow_band(b) + [lump(b, (0, .055, .088), (.038, .036, .032)), coil(b, [(-.046, .06, .092), (.046, .06, .092)], .003, JADE, 6)], -.38, .14, .13, .05, None, False, False)
def child(b): F = b.sex == "F"; ps = suit(b, -.40 if F else -.30, "vee", vee=.13, collar=.030, legs=.12, waist=.09, arm=.93, cuff=.10, slit=.12); return ps + sash(b, .085, .026, .18, .04, C, .014) + shoes(b, C if F else BLACK) + skin(b, .15, .17) + [cap_of_hair(b, .003)] + ([q for s in (-1, 1) for q in (lump(b, (s * .066, .006, .066), (.024, .024, .024)), coil(b, ring_way(.018, 12, (s * .060, .006, .050), "z"), .005, RED, 6))] if F else [lump(b, (0, -.020, .106), (.020, .020, .018)), coil(b, ring_way(.016, 12, (0, -.018, .092), "z"), .005, RED, 6)])


WEAR = {
    "official": (official, "M", dict(closed=1, silk=.8)), "scholar": (scholar, "M", dict(border=.040)), "gentleman": (gentleman, "M", dict(silk=.8)), "elder": (elder, "M", dict(grey=1)), "shopman": (shopman, "M", {}), "monk": (monk, "M", dict(bald=1)),
    "porter": (porter, "M", {}), "farmer": (farmer, "M", {}), "craftsman": (craftsman, "M", {}), "guard": (guard, "M", {}),
    "lady": (lady, "F", dict(skirt=1, silk=1, border=.022, closed=1)), "woman": (woman, "F", dict(skirt=1, closed=1)), "workwoman": (workwoman, "F", dict(skirt=1)), "maid": (maid, "F", dict(skirt=1)), "granny": (granny, "F", dict(skirt=1, grey=1)),
    "boy": (child, "M", dict(child=1)), "girl": (child, "F", dict(child=1)),
}
