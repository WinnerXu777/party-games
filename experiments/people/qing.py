"""1910, the last years of the Qing: what people wear in a small town. Nothing here is used for any other time.
After photographs: men shave the front of the head and wear the plait; a long gown that closes on the right side, for better dress a short jacket (magua) over it, a skullcap with a knob; labourers in a short blue cotton jacket and wide trousers, the plait wound round the head or under a cone hat. Women: a wide jacket with broad trimmings over trousers or a pleated skirt, high collar, a low knot of hair. Pupils in caps, policemen in khaki with brass buttons."""
from parts import *                                                                # noqa: F403


def shaved(b, puff=.002): p = cap_of_hair(b, puff); y0 = b.crown[1]; p.tri = p.tri[(p.x[p.tri][:, :, 1] > y0 + .004 + .05 * np.maximum(0, .06 - abs(p.x[p.tri][:, :, 0] - b.crown[0]))).all(1)]; return p
def queue(b, long=.78): return plait(b, long, .0135, end=BLACK, start=-.015)
def wound(b): t = np.linspace(-.3, 2 * np.pi + .5, 46); return [coil(b, np.c_[(.080 + .005 * t / 6) * np.sin(t), .004 - (.096 + .003 * t / 6) * np.cos(t), .056 + .010 * t / 6 + .012 * np.cos(t)], .0115 * (1 + .18 * np.sin(t * 38)), k=8)]
def skullcap(b, knob=RED): return [b.dome(lambda a, e, r, h: max(r, .088) + .015 + .0025 * np.cos(a * 3) ** 12 * np.cos(e), BLACK, lambda a: .40 - .20 * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 2.2)).on(Head=1), stack(b, [(.036, .098, .111, -.010), (.054, .098, .110, -.010)], BLACK, cap=False), lump(b, (0, 0, .124), (.011, .011, .011), knob, 7, 11)]


def visor_cap(b, badge_=GOLD):
    c = b.crown; peak = sheet(np.array([[c + [(.094 + .012 * u) * np.sin(t), -.010 - (.106 + .055 * u) * np.cos(t), .036 - .020 * u - .012 * u * np.cos(t * 1.4)] for t in np.linspace(-1.15, 1.15, 13)] for u in np.linspace(0, 1, 4)]), False, BLACK).on(Head=1)
    return [stack(b, [(.020, .100, .113, -.010), (.060, .101, .114, -.010), (.064, .112, .126, -.006), (.088, .120, .134, -.004), (.100, .104, .116, -.004), (.103, .06, .07, -.004)], A), stack(b, [(.034, .1015, .1145, -.010), (.054, .1015, .1145, -.010)], C, cap=False), peak, lump(b, (0, -.126, .066), (.012, .006, .014), badge_, 6, 10)]


def closing(b, width=.012, what=C, lift=.006, t=None, down=.55, cloud=0):
    """the edge of the front: from the throat to the right armpit and down the side, a strip that lies on the cloth"""
    N = b.J["Neck"][2]; P_ = np.array([[.004, N - .022], [-.030, N - .058], [-.100, N - .098], [-.140, N - .150], [-.150, N - .24], [-.150, N - down]]); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P_, axis=0), axis=1))]; T = np.linspace(0, d[-1], 60); q = gaussian_filter1d(np.c_[np.interp(T, d, P_[:, 0]), np.interp(T, d, P_[:, 1])], 2.2, axis=0, mode="nearest"); return _strip(b, q, width, what, lift)


def middle(b, low, width=.010, what=A): N = b.J["Neck"][2]; return _strip(b, np.c_[np.zeros(40), np.linspace(N - .03, low, 40)], width, what, .004)


def _strip(b, q, width, what, lift):
    e = np.gradient(q, axis=0); e /= np.linalg.norm(e, axis=1, keepdims=True); n = np.c_[-e[:, 1], e[:, 0]]; ks = np.linspace(-.5, .5, 5 if width > .02 else 3); y = np.array([[b.front(*(p + m * width * k)) for k in ks] for p, m in zip(q, n)]); y = gaussian_filter1d(y, 1., axis=0, mode="nearest"); G = np.array([[[*(p + m * width * k)] for k in ks] for p, m in zip(q, n)]); G = np.stack([G[..., 0], y - lift, G[..., 1]], -1); s_ = [G[:, :1] + [0, lift + .003, 0], G, G[:, -1:] + [0, lift + .003, 0]]; p = sheet(np.concatenate(s_, 1), False, what); m = np.cross(p.x[p.tri[:, 1]] - p.x[p.tri[:, 0]], p.x[p.tri[:, 2]] - p.x[p.tri[:, 0]]); p.tri = p.tri if m[:, 1].sum() < 0 else p.tri[:, ::-1]; p.w = b.cling(p.x, tri=p.tri, rounds=2); p.soft[:] = 1; p.level[:] = 2; return p


def knots(b, what=C, n=3): N = b.J["Neck"][2]; return buttons(b, [(-.004, N - .012), (-.095, N - .098), (-.146, N - .175)][:n], what, .008)


def gown(b, long=-.84, wide=0, cuff=.115, legs=.08, hem=.41, chest=.295, slit=.36): return suit(b, long, "round", legs=legs, waist=None, cuff=cuff, wide=wide, slit=slit, hem=hem, high=.034, sleeve=.125, chest=chest, collar_what=A)


def gentleman(b, hat=skullcap, coat=True):
    ps = gown(b); ps += overcoat(b, -.12, .004, .010, 0, .135, .135, .94, .10, .31, .36, what=B, trim=BLACK, neck_gap=0) if coat else [closing(b, .010, A), *knots(b, A)]; N = b.J["Neck"][2]; ps += buttons(b, [(0, N - .05 - .072 * k) for k in range(5)], BLACK, .009) if coat else []
    return ps + shoes(b, BLACK, sole=WHITE) + skin(b, .05, .10) + [shaved(b)] + queue(b) + hat(b)


def scholar(b): ps = gentleman(b, lambda b: skullcap(b, BLACK), False); c = b.crown; g_ = [coil(b, ring_way(.021, 18, (s * .033, -.116, -.004), "y"), .0018, GOLD, 5) for s in (-1, 1)] + [coil(b, [(-.012, -.118, 0), (0, -.121, .003), (.012, -.118, 0)], .0016, GOLD, 5)] + [coil(b, [(s * .054, -.114, 0), (s * .078, -.06, .002), (s * .084, .0, -.004)], .0014, GOLD, 5) for s in (-1, 1)]; return ps + g_


def elder(b): return gentleman(b, lambda b: skullcap(b) + [beard(b, .15, .9)])
def shopman(b): ps = gown(b, -.80); ps += overcoat(b, -.06, .004, .010, 0, .30, arm=.04, slit=.10, chest=.305, hem=.34, what=C, trim=BLACK, neck_gap=0); N = b.J["Neck"][2]; return ps + buttons(b, [(0, N - .05 - .068 * k) for k in range(5)], BLACK, .008) + shoes(b, BLACK, sole=WHITE) + skin(b, .05, .10) + [shaved(b)] + queue(b)


def worker_q(b, head=wound, long=-.20, arm=.72, legs=.20, apron=None, open_=False, leg=.16):
    """short jacket buttoned in front, wide trousers, cloth shoes"""
    ps = suit(b, long, "round", legs=legs, leg=leg, waist=None, arm=arm, cuff=.12, slit=.10, chest=.29, hem=.345, high=.022, collar_what=A); N = b.J["Neck"][2]; ps += [middle(b, b.J["L Thigh"][2] + long + .012)] + buttons(b, [(0, N - .035 - .085 * k) for k in range(6)], C, .008)
    if apron: ps = with_apron(b, ps, b.J["L Thigh"][2] + .13, .60, apron, (.16, .20))
    return ps + shoes(b, BLACK if legs < .3 else STRAW, sole=STRAW) + skin(b, .26, .12) + [shaved(b)] + head(b)


def porter(b):
    """as travellers of 1911 describe carriers: a belted long-sleeved shirt and short, full, square-cut trousers of faded blue, a strip of cotton round the head, straw sandals, the plait tucked into the belt"""
    ps = suit(b, -.24, "round", legs=.30, leg=.17, waist=.085, tight=.24, arm=.90, cuff=.115, slit=.10, chest=.29, hem=.345, high=.022, collar_what=A); N = b.J["Neck"][2]; ps += [middle(b, b.J["L Thigh"][2] + .12)] + buttons(b, [(0, N - .035 - .085 * k) for k in range(4)], A, .007) + sash(b, .08, .040, .14, .06, B); return ps + shoes(b, STRAW, sole=STRAW) + skin(b, .10, .12, .38) + [shaved(b)] + queue(b, .56) + headband(b, WHITE, .36, .12, 7, tail=0)
def farmer(b): return worker_q(b, lambda b: cone_hat(b, .24, .15, .054, STRAW, .85) + queue(b, .60), -.20, .70, .36)
def craftsman(b): return worker_q(b, wound, -.22, .70, .12, C)


def guard(b):
    """policeman: khaki short tunic (a traveller of 1911 met them in khaki; the rules of 1908 followed the army) with a standing collar and brass buttons, belt, trousers, puttees, cap with a peak"""
    ps = suit(b, -.20, "round", legs=.33, leg=.110, waist=.085, tight=.18, cuff=.085, sleeve=.10, slit=.02, chest=.270, hem=.305, high=.036, collar_what=A); N = b.J["Neck"][2]; ps += belt(b, .085, None, HIDE) + buttons(b, [(0, b.J["L Thigh"][2] + .085)], GOLD, .013) + [middle(b, b.J["L Thigh"][2] - .185)] + buttons(b, [(0, N - .045 - .074 * k) for k in range(5)], GOLD, .0085)
    return ps + shins(b, .085, .36, C, .9, .004) + shoes(b, BLACK) + skin(b, .04, .08) + [cap_of_hair(b, .001)] + visor_cap(b)


# ---------------------------------------------------------------- women: smooth hair, a knot low at the back
def low_knot(b, big=1., net=True): return [lump(b, (0, .104, -.012), (.040 * big, .030, .038 * big)), coil(b, ring_way(.026 * big, 14, (0, .118, -.012), "y"), .008)] + pins(b, [((-.048, .118, .002), (.048, .118, -.010))], .003, GOLD) + ([lump(b, (.040, .098, .016), (.012, .010, .012), RED, 6, 10)] if net else [])
def fringe(b): return [b.dome(lambda a, e, r, h: max(r, .084) + .0105, HAIR, lambda a: .13 + .04 * np.cos(a * 9) if abs((a + np.pi) % (2 * np.pi) - np.pi) < .62 else 1.0, n=20).on(Head=1)]


def jacket(b, long=-.34, wide=.10, cuff=.155, legs=.07, arm=.90, trim=True, skirt=None, hair=low_knot, leg=.15, high=.040, shoe=C, chest=.265, hem=.37):
    """a wide jacket with broad bands along its edge, sleeve ends and hem"""
    ps = suit(b, long, "round", legs=legs, leg=leg, waist=None, cuff=cuff, wide=wide, arm=arm, slit=.20, hem=hem, chest=chest, high=high, sleeve=.115, skirt=skirt, over=bool(skirt), collar_what=C if trim else A)
    ps += [closing(b, .040, C, .005), closing(b, .010, WHITE, .008)] + knots(b, WHITE) if trim else [closing(b, .012, C)] + knots(b, C); return ps + shoes(b, shoe, sole=WHITE) + skin(b, .10, .09) + [cap_of_hair(b, .003)] + hair(b)


def lady(b): return jacket(b, -.36, .06, .140, .07, .86, True, (.12, .42, .02), lambda b: fringe(b) + low_knot(b, 1.1), .15, .056, C, .250, .34)
def woman(b): return jacket(b, -.26, 0, .125, .09, .84, False, None, low_knot, .118, .052, BLACK, .245, .325)
def workwoman(b):
    ps = suit(b, -.26, "round", legs=.14, leg=.15, waist=None, cuff=.12, arm=.72, slit=.14, hem=.35, high=.026, collar_what=A); ps += [closing(b, .012, C)] + knots(b, C); ps = with_apron(b, ps, b.J["L Thigh"][2] + .13, .58, B, (.14, .18)); return ps + shoes(b, BLACK, sole=WHITE) + skin(b, .22, .10) + [cap_of_hair(b, .002)] + headband(b, C, .33, .16, 8, tail=0) + low_knot(b, .9, False)


def maid(b): return jacket(b, -.24, 0, .105, .10, .88, False, None, lambda b: fringe(b) + plait(b, .62, .014, end=RED, start=-.02), .112, .044, BLACK, .242, .315)
def granny(b): return jacket(b, -.38, .06, .15, .10, .88, False, None, lambda b: [q for q in headband(b, BLACK, .34, .20, 6, tail=0)] + [lump(b, (0, -.114, .040), (.010, .005, .010), JADE, 5, 8)] + low_knot(b, .85, False), .14, .030, BLACK)
def boy(b): return worker_q(b, lambda b: queue(b, .42) + skullcap(b), -.26, .92, .10, leg=.13)
def pupil(b):
    ps = suit(b, -.22, "round", legs=.10, leg=.11, waist=None, cuff=.09, slit=.04, chest=.26, hem=.31, high=.034, collar_what=A); N = b.J["Neck"][2]; return ps + buttons(b, [(0, N - .045 - .080 * k) for k in range(5)], GOLD, .008) + shoes(b, BLACK) + skin(b, .05, .08) + [cap_of_hair(b, .001)] + visor_cap(b)


def girl(b): return jacket(b, -.26, .03, .125, .10, .90, False, None, lambda b: fringe(b) + [q for s in (-1, 1) for q in plait(b, .34, .012, end=RED, start=-.03, side=s * .055)], .13, .028, RED, .255)


WEAR = {
    "gentleman": (gentleman, "M", dict(closed=1, bald=1, silk=1)), "scholar": (scholar, "M", dict(closed=1, bald=1)), "elder": (elder, "M", dict(closed=1, bald=1, grey=1)), "shopman": (shopman, "M", dict(closed=1, bald=1)),
    "porter": (porter, "M", dict(closed=1, bald=1)), "farmer": (farmer, "M", dict(closed=1, bald=1)), "craftsman": (craftsman, "M", dict(closed=1, bald=1)), "guard": (guard, "M", dict(closed=1)),
    "lady": (lady, "F", dict(skirt=1, silk=1, border=.045, closed=1)), "woman": (woman, "F", dict(border=.018, closed=1)), "workwoman": (workwoman, "F", dict(closed=1)), "maid": (maid, "F", dict(closed=1)), "granny": (granny, "F", dict(grey=1, closed=1)),
    "boy": (boy, "M", dict(child=1, closed=1, bald=1)), "pupil": (pupil, "M", dict(child=1, closed=1)), "girl": (girl, "F", dict(child=1, closed=1)),
}
