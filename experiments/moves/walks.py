"""Walking: a recorded walk, changed by age, build and load, and everything that belongs to it: standing, setting off, stopping, turning by 90 and 180 degrees both ways.

GAITS: one line for each way of walking. All parts of one line fit together: every act begins and ends in the same standing pose, setting off runs into the walk, stopping leaves it.
"""
import numpy as np
from scipy.ndimage import gaussian_filter1d
from body import *
from body import _look

# base: recorded walk; first letter also chooses the clips for turning and stopping.  step: length of the step. pace: how fast it is played. wide, out: feet apart in metres, toes out in radians
# low: knees bent, metres. stoop: back forward, neck: how much of it the head takes back. swing: arms. sway: hips from side to side. lift: height of the feet. arms: what the arms do (below)
D = dict(step=1., pace=1., wide=0., out=0., low=0., stoop=0., neck=.7, swing=1., sway=1., lift=1., lean=0., arms=None, bounce=1., stand=None)
GAITS = {
    "walk": dict(base="m_walk_neutral_01"),
    "walk_f": dict(base="f_walk_neutral_03", step=.88, sway=.7, swing=.8),
    "walk_robe": dict(base="m_walk_stroll_01", step=.80, swing=.55, out=.10, lift=.9, stand="m_idle_neutral_02"),
    "walk_old": dict(base="m_walk_slow_01", step=.60, pace=.95, wide=.018, out=.12, low=.040, stoop=.52, neck=.62, swing=.55, lift=.55, sway=1.25, arms="old", stand="m_idle_neutral_02"),
    "walk_old_f": dict(base="f_walk_slow_01", step=.55, pace=1.0, wide=.015, out=.05, low=.045, stoop=.60, neck=.60, swing=.5, lift=.5, sway=1.0, arms="old", stand="f_idle_neutral_01"),
    "walk_stout": dict(base="m_walk_slow_01", step=.86, pace=1.0, wide=.045, out=.26, stoop=-.13, neck=.8, swing=.85, sway=1.7, arms="stout", stand="m_idle_neutral_03"),
    "walk_hurry": dict(base="m_walk_fast_01", step=1.02, pace=1.10, stoop=.13, neck=.6, swing=1.05),
    "stroll": dict(base="m_walk_stroll_01", step=.82, pace=.92, out=.14, stoop=-.05, arms="behind", stand="m_idle_neutral_02"),
    "carry_pole": dict(base="m_walk_neutral_02", step=.74, pace=1.10, low=.035, stoop=.10, neck=.8, swing=.7, wide=.01, lift=.8, bounce=1.7, arms="pole", stand="m_idle_neutral_04"),
    "carry_back": dict(base="m_walk_slow_01", step=.78, pace=1.06, wide=.02, low=.045, stoop=.42, neck=.62, swing=.4, sway=1.2, arms="straps", stand="m_idle_neutral_02"),
    "carry_arms": dict(base="m_walk_neutral_01", step=.80, wide=.02, low=.015, stoop=-.12, neck=1., swing=.3, arms="basket", stand="m_idle_neutral_03"),
    "carry_bucket": dict(base="m_walk_neutral_01", step=.80, wide=.015, low=.015, stoop=.03, lean=-.16, swing=.6, arms="bucket", stand="m_idle_neutral_03"),
    "patrol": dict(base="m_walk_neutral_02", step=.95, stoop=-.04, swing=.8, arms="spear", stand="m_idle_neutral_02"),
    "lead_animal": dict(base="m_walk_slow_01", step=.92, swing=.8, arms="lead", stand="m_idle_neutral_03"),
    "hold_lantern": dict(base="m_walk_stroll_01", step=.80, pace=.92, swing=.7, arms="lantern", stand="m_idle_neutral_02"),
    "procession_carry": dict(base="m_walk_neutral_02", step=.72, low=.03, stoop=.06, swing=.7, lift=.9, arms="beam", stand="m_idle_neutral_02"),
    "beat_gong_parade": dict(base="m_walk_stroll_01", step=.80, swing=.3, stoop=-.05, arms="gong", stand="m_idle_neutral_02"),
    "dragon_dance": dict(base="m_walk_fast_01", step=.72, pace=1.05, low=.05, lift=1.2, swing=0., arms="dragon", stand="m_idle_neutral_04"),
    "march": dict(base="m_walk_neutral_02", step=1.02, pace=1.06, stoop=-.07, swing=1.35, lift=1.25, stand="m_idle_neutral_02"),
    "haul_stone": dict(base="m_walk_slow_01", step=.52, pace=.80, low=.09, stoop=.80, neck=.55, wide=.03, swing=0., arms="rope", stand="m_idle_neutral_04"),
    "push_barrow": dict(base="m_walk_neutral_02", step=.74, low=.05, stoop=.26, neck=.8, swing=0., wide=.02, arms="barrow", stand="m_idle_neutral_04"),
    "porter_food": dict(base="m_walk_fast_01", step=.84, stoop=-.03, swing=.8, arms="tray", stand="m_idle_neutral_02"),
    "pull_rickshaw": dict(base="m_walk_fast_01", step=1.06, pace=1.35, low=.03, stoop=.22, neck=.7, swing=0., lift=1.35, arms="shafts", stand="m_idle_neutral_04"),
    "hawk_drum": dict(base="m_walk_stroll_01", step=.85, swing=.5, arms="rattle", stand="m_idle_neutral_03"),
    "herd_beasts": dict(base="m_walk_stroll_01", step=.80, pace=.92, stoop=.03, swing=.7, arms="switch", stand="m_idle_neutral_02"),
    "plough": dict(base="m_walk_slow_01", step=.80, pace=.95, low=.05, stoop=.24, neck=.8, wide=.03, swing=.2, lift=1.15, arms="plough", stand="m_idle_neutral_04"),
    "push_cart": dict(base="m_walk_slow_01", step=.86, low=.05, stoop=.36, neck=.75, swing=0., arms="cart", stand="m_idle_neutral_04"),
}


def to_ground(c, back=False):                                                      # the person seen from the point on the ground below, or back into the street; things in the hands too
    r = yaw(c.way[:, 2] if back else -c.way[:, 2]); xy = np.c_[c.way[:, :2], np.zeros(len(c))]; go = (lambda p: r.apply(p) + xy) if back else (lambda p: r.apply(p - xy)); c.P = go(c.P); c.L[:, 0] = (r * R.from_quat(c.L[:, 0])).as_quat(); c.held = {k: ((r * R.from_quat(q)).as_quat(), go(x)) for k, (q, x) in c.held.items()}; return c.solve()


def styled(c, K, mean, ph=None, legs=True):
    """the changes of one line of GAITS on any piece of movement. mean: the middle pose of the arms; ph: where in the step each frame is (0 to 1; the left heel comes down at 0), or None when standing"""
    n = len(c); to_ground(c); X = {s: c.x(f"{s} Foot").copy() for s in "LR"}; T = {s: c.g(f"{s} Foot") for s in "LR"}; hip = c.sk.hip; m = {"L": 1, "R": -1}
    for s in "LR":
        X[s][:, 0] += m[s] * K["wide"]; z0 = c.sk.ankle; X[s][:, 2] = z0 + (X[s][:, 2] - z0) * K["lift"]; T[s] = yaw(np.full(n, m[s] * K["out"])) * T[s]
        if K["lift"] < 1: q = R.from_quat(np.repeat(c.sk.flat[s].as_quat()[None], n, 0)); T[s] = R.from_quat(slerp(q.as_quat(), T[s].as_quat(), np.full(n, .35 + .65 * K["lift"])))      # a small step hardly rolls over the toes
    P = c.P.copy(); mz = np.median(P[:, 2]) if ph is None else P[:, 2].mean(); c.P = np.c_[P[:, 0] * K["sway"], P[:, 1], mz + (P[:, 2] - mz) * K["bounce"] - K["low"]]
    if K["stoop"] > .2: c.P[:, 1] += .045 * K["stoop"]                              # the seat goes back when the back bends
    c.solve(); c.bend(K["stoop"], K["lean"]); c.turn("Neck", R.from_rotvec(np.cross([0, 0, 1], c.facing()) * -K["stoop"] * K["neck"] * .45)); c.turn("Head", R.from_rotvec(np.cross([0, 0, 1], c.facing()) * -K["stoop"] * K["neck"] * .55 + c.facing() * -K["lean"] * .8))
    for s in "LR":
        for b in ("Clavicle", "UpperArm", "Forearm"): i = IX[f"{s} {b}"]; c.L[:, i] = slerp(np.repeat(mean[i][None], n, 0), c.L[:, i], np.full(n, K["swing"]))
    c.solve()
    if legs:
        for s in "LR": c.limb(s, False, X[s], c.knee(s), T[s])
    if K["arms"] in ("pole", "bucket"): ARMS[K["arms"]](c, ph, K, lambda *a: wave(*a) * K.get("amp", 1.))
    elif K["arms"]: ARMS[K["arms"]](c, ph, K)
    return to_ground(c, True)


chest = lambda c: c.g("Spine2") * c.sk.restR[IX["Spine2"]].inv()                     # the chest's turn against the rest
at = lambda c, v, b="Spine2": c.x(b) + (c.g(b) * c.sk.restR[IX[b]].inv()).apply(v)
wave = lambda ph, n, k=2, d=0.: np.zeros(n) if ph is None else np.sin(2 * np.pi * (k * ph + d))


def behind(c, ph, K):                                                              # the right hand holds the left wrist on the small of the back
    p = at(c, [0, .155, -.30]); t = chest(c); c.lay("L", p + t.apply([-.02, .0, -.01]), t.apply([-.75, .02, -.55]), t.apply([.0, .95, -.2]), t.apply([.8, .7, .1]), .35); c.lay("R", p + t.apply([.05, .055, .02]), t.apply([.85, .0, -.35]), t.apply([0, -1, -.1]), t.apply([-.8, .7, .1]), .55)
def old(c, ph, K):                                                                 # elbows a little bent, hands half closed
    for s in "LR": c.turn(f"{s} Forearm", c.g(f"{s} UpperArm") * R.from_rotvec([0, 0, -.30 * 1]) * c.g(f"{s} UpperArm").inv()); c.fingers(s, .45)
def stout(c, ph, K):                                                               # arms away from a wide body
    for s, m in (("L", 1), ("R", -1)): c.turn(f"{s} UpperArm", R.from_rotvec(c.facing() * -.20 * m))
def pole(c, ph, K, wave=wave):
    """a pole on the right shoulder, one basket in front, one behind; the right hand steadies it in front, the left swings. Pole and baskets spring with the step"""
    n = len(c); f = c.facing(); left = np.c_[-f[:, 1], f[:, 0], np.zeros(n)] * 1.; up = np.array([0, 0, 1.]); sh = c.x("R UpperArm") * .55 + c.x("Neck") * .45; sh = np.c_[sh[:, :2], c.x("R UpperArm")[:, 2]] + [0, .0, .090]; b = wave(ph, n, 2, .10); r = wave(ph, n, 1, .0)
    d = unit(f + left * (.10 + .02 * r)[:, None] + up * (.015 * b)[:, None]); g = frame(np.cross(left, d), left * 1. - d * dot(left, d), d); c.hold("R Shoulder", frame(np.cross(unit(left - d * dot(left, d)), d), unit(left - d * dot(left, d)), d), sh)
    for sock, k, q in (("L Shoulder", 1, 0.), ("Back", -1, .06)):                 # the baskets hang from the ends, and come a little later than the pole
        e = sh + d * .78 * k + up * (-.030 + .040 * wave(ph, n, 2, .02 - q))[:, None]; tilt = R.from_rotvec(left * (.045 * wave(ph, n, 2, .3 - q))[:, None] + f * (.04 * wave(ph, n, 1, .2 - q))[:, None]); yw = np.arctan2(f[:, 0], -f[:, 1]); c.hold(sock, tilt * yaw(yw), e)
    c.grip("R", sh + d * .36 + up * -.0, d, pole=-left * .6 - up * .8 - f * .1, curl=.85, free=.9)
def straps(c, ph, K):                                                              # both hands at the straps of a load on the back
    t = chest(c)
    for s, m in (("L", 1), ("R", -1)): p = at(c, [.105 * m, -.175, -.015]); c.grip(s, p, t.apply([.10 * m, .10, 1.]), pole=t.apply([.22 * m, .12, -1.]), curl=.85)
def basket(c, ph, K):                                                              # a wide basket before the belly, held from below
    t = chest(c); f = c.facing(); n = len(c); mid = c.x("Spine") * .5 + c.x("Spine1") * .5 + f * .335 + [0, 0, .015]; mid = gaussian_filter1d(mid - c.P, 2, axis=0, mode="wrap" if c.loop else "nearest") + c.P; yw = np.arctan2(f[:, 0], -f[:, 1]); g = yaw(yw); c.hold("L Hold", g, mid)
    for s, m in (("L", 1), ("R", -1)): c.lay(s, mid + g.apply([.205 * m, .03, -.115]), g.apply([-.35 * m, -.9, -.12]), g.apply([-.75 * m, .05, .65]), g.apply([.75 * m, .5, -.7]), .30)
def bucket(c, ph, K, wave=wave):                                                              # a full bucket on the right, the left arm out for balance
    n = len(c); f = c.facing(); left = np.c_[-f[:, 1], f[:, 0], np.zeros(n)]; p = c.x("R UpperArm") * [1, 1, 0] + [0, 0, 1] * (c.x("R UpperArm")[:, 2:3] - .565) - left * .065 + f * .03; sw = wave(ph, n, 1, .1) * .05; c.grip("R", p + f * sw[:, None] * .5, f, curl=.95, free=.2); yw = np.arctan2(f[:, 0], -f[:, 1]); c.hold("R Hold", R.from_rotvec(left * sw[:, None]) * yaw(yw), c.palm("R"))
    c.turn("L UpperArm", R.from_rotvec(f * -.42)); c.fingers("L", .25)
def cart(c, ph, K):                                                                # both hands on the shafts of a hand cart
    n = len(c); f = c.facing(); left = np.c_[-f[:, 1], f[:, 0], np.zeros(n)]; o = c.way[:, :2] * 0; mid = np.zeros((n, 3)) + [0, -.42, .86]
    for s, m in (("L", 1), ("R", -1)): c.grip(s, mid + left * .27 * m, f + [0, 0, .06], pole=left * .5 * m + [0, 0, -1.] - f * .5, curl=.95, free=.7)
    c.hold("L Hold", yaw(np.zeros(n)), mid)
def spear(c, ph, K):                                                               # a spear on the right shoulder, its point behind and up
    n = len(c); f = c.facing(); left = np.c_[-f[:, 1], f[:, 0], np.zeros(n)]; b = wave(ph, n, 2, .1); sh = c.x("R UpperArm") * .62 + c.x("Neck") * .38; sh = np.c_[sh[:, :2], c.x("R UpperArm")[:, 2]] + [0, 0, .075]; d = unit(-f * .80 + left * .06 + [0, 0, 1] * (.62 + .012 * b)[:, None]); g = sh - d * .36; c.grip("R", g, d, pole=-left * .7 - [0, 0, .7], curl=.92); x = unit(left - d * dot(left, d)); c.hold("R Hold", frame(x, np.cross(d, x), d), g)
def lead(c, ph, K):                                                                # the right hand holds a rope short, the animal walks on that side, half a step behind
    n = len(c); f = c.facing(); left = np.c_[-f[:, 1], f[:, 0], np.zeros(n)]; g = c.x("R UpperArm") * [1, 1, 0] + [0, 0, 1.] * (c.x("R UpperArm")[:, 2:3] - .38) + f * (.27 + .02 * wave(ph, n, 1))[:, None] - left * .10; c.grip("R", g, [0, 0, 1.], pole=-left * .8 - [0, 0, .6] - f * .3, curl=.95); c.hold("R Hold", yaw(np.arctan2(f[:, 0], -f[:, 1])), g)
def ways(c): f = c.facing(); return len(c), f, np.c_[-f[:, 1], f[:, 0], np.zeros(len(c))], np.arctan2(f[:, 0], -f[:, 1])
def lantern(c, ph, K):                                                             # a lantern on a short stick, held out in front on the right
    n, f, left, yw = ways(c); g = c.x("R UpperArm") * [1, 1, 0] + [0, 0, 1.] * (c.x("R UpperArm")[:, 2:3] - .26) + f * (.33 + .01 * wave(ph, n, 2))[:, None] - left * .04; d = unit(f + [0, 0, .35]); c.grip("R", g, d, pole=-left * .7 - [0, 0, .8], curl=.92); c.hold("R Hold", R.from_rotvec(left * (.10 * wave(ph, n, 1))[:, None]) * yaw(yw), g)
def beam(c, ph, K):                                                                # the pole of a litter on the right shoulder; several people walk one behind the other
    n, f, left, yw = ways(c); o = c.x("R UpperArm") * .55 + c.x("Neck") * .45; o = np.c_[o[:, :2], c.x("R UpperArm")[:, 2] + .085]; c.hold("R Shoulder", yaw(yw), o); c.grip("R", o + f * .30 + [0, 0, .01], f, pole=-left * .7 - [0, 0, .7], curl=.8)
def gong(c, ph, K):                                                                # the gong hangs from the left hand, struck once in two steps
    n, f, left, yw = ways(c); z = c.x("Spine2")[:, 2:3] * [0, 0, 1.]; b = c.x("Spine2") * [1, 1, 0]; o = b + f * .40 + left * .12 + z + [0, 0, .15]; c.grip("L", o, f, pole=left * .8 - [0, 0, .7], curl=.95); c.hold("L Hold", yaw(yw), o); k = np.clip(.5 + .62 * wave(ph, n, 1), 0, 1) if ph is not None else np.full(n, .6); p = b + f * .32 - left * (.16 + .26 * k)[:, None] + z + [0, 0, -.06]; c.grip("R", p, unit(f * .35 + left * (1 - 1.1 * k)[:, None] + np.outer(k, [0, 0, .9])), pole=-left * .8 - [0, 0, .7], curl=.9); d = unit(f * .35 + left * (1 - 1.1 * k)[:, None] + np.outer(k, [0, 0, .9])); x = unit(f - d * dot(f, d)); c.hold("R Hold", frame(x, np.cross(d, x), d), p)
def dragon(c, ph, K):                                                              # one man of the dragon: the pole high, swung from side to side; each next man a little later
    n, f, left, yw = ways(c); s = wave(ph, n, 1); z = c.x("Spine2")[:, 2:3] * [0, 0, 1.]; b = c.x("Spine2") * [1, 1, 0]; d = unit(left * (.55 * s)[:, None] + [0, 0, 1.] + f * .15); lo = b + f * .30 + left * (.10 * s)[:, None] + z - [0, 0, .12]; hi = lo + d * .42
    c.grip("L", lo, d, pole=left * .8 - [0, 0, .6], curl=.95); c.grip("R", hi, d, pole=-left * .8 - [0, 0, .5], curl=.95); x = unit(left - d * dot(left, d)); c.hold("L Hold", frame(x, np.cross(d, x), d), lo)
def rope(c, ph, K):                                                                # a hauling rope over the right shoulder, both hands before the chest
    n, f, left, yw = ways(c); a = c.x("R UpperArm") * .6 + c.x("Neck") * .4 + [0, 0, .06]; g = c.x("Spine2") + f * .27 - left * .07 - [0, 0, .06]; d = unit(a - g); c.grip("R", g + d * .06, d, pole=-left * .8 - [0, 0, .7], curl=.95); c.grip("L", g - d * .07, d, pole=left * .8 - [0, 0, .7], curl=.95); c.hold("R Shoulder", yaw(yw), a)
def barrow(c, ph, K):                                                              # low handles of a barrow with one wheel
    n, f, left, yw = ways(c); mid = np.zeros((n, 3)) + [0, -.30, .72]
    for s, m in (("L", 1), ("R", -1)): c.grip(s, mid + left * .31 * m, f, pole=left * .5 * m + [0, 0, -.6] - f * .8, curl=.95, free=.7)
    c.hold("L Hold", yaw(np.zeros(n)), mid)
def tray(c, ph, K):                                                                # dishes on a tray above the left shoulder
    n, f, left, yw = ways(c); o = c.x("L UpperArm") * [1, 1, 0] + [0, 0, 1.] * (c.x("L UpperArm")[:, 2:3] + .10) + left * .09 + f * .10; c.lay("L", o, left * .3 - f * .9, [0, 0, 1.], pole=left * .7 + f * .5 - [0, 0, .8], curl=.15); c.hold("L Hold", yaw(yw), o + [0, 0, .035])
def shafts(c, ph, K):                                                              # between the shafts of a rickshaw
    n, f, left, yw = ways(c); mid = np.zeros((n, 3)) + [0, -.16, .86]
    for s, m in (("L", 1), ("R", -1)): c.grip(s, mid + left * .32 * m, f, pole=left * .6 * m + [0, 0, -.5] - f * .8, curl=.95, free=.7)
    c.hold("L Hold", yaw(np.zeros(n)), mid)
def rattle(c, ph, K):                                                              # a small drum on a stick, twirled so that its two beads strike
    n, f, left, yw = ways(c); g = c.x("R UpperArm") * [1, 1, 0] + [0, 0, 1.] * (c.x("R UpperArm")[:, 2:3] - .10) + f * .30 - left * .08; tw = .9 * (wave(ph, n, 3) if ph is not None else 0 * yw); c.grip("R", g, [0, 0, 1.], pole=-left * .8 - [0, 0, .8], curl=.92); c.hold("R Hold", yaw(yw + tw), g)
def switch(c, ph, K):                                                              # a long switch in the right hand, low and out to the side, that sways and now and then flicks
    n, f, left, yw = ways(c); w = wave(ph, n, 1, .1); g = c.x("R UpperArm") * [1, 1, 0] + [0, 0, 1.] * (c.x("R UpperArm")[:, 2:3] - .34) + f * (.26 + .03 * w)[:, None] - left * .12; d = unit(f * 1. - left * (.55 + .22 * w)[:, None] + [0, 0, 1.] * (.32 + .10 * wave(ph, n, 2))[:, None]); c.grip("R", g, d, pole=-left * .8 - [0, 0, .7] - f * .3, curl=.92); x = unit(left - d * dot(left, d)); c.hold("R Hold", frame(x, np.cross(d, x), d), g)
def plough(c, ph, K):                                                              # the right hand on the crosswise grip of a plough, pressing down; the left holds the whip
    n, f, left, yw = ways(c); j = .012 * wave(ph, n, 2, .2) + .008 * wave(ph, n, 3); mid = np.zeros((n, 3)) + [0, -.44, .93]; at = mid + np.c_[0 * j, 0 * j, j]; c.grip("R", at - left * .05, left, pole=-left * .7 - [0, 0, .7] + f * -.3, curl=.95); c.hold("R Hold", yaw(np.zeros(n)), at)
    g = c.x("L UpperArm") * [1, 1, 0] + [0, 0, 1.] * (c.x("L UpperArm")[:, 2:3] - .22) + f * .34 + left * .10; d = unit(f * .75 + left * .15 + [0, 0, 1.] * (.80 + .05 * wave(ph, n, 1))[:, None]); c.grip("L", g, d, pole=left * .8 - [0, 0, .8], curl=.92); x = unit(left - d * dot(left, d)); c.hold("L Hold", frame(x, np.cross(d, x), d), g)
ARMS = dict(switch=switch, plough=plough, lantern=lantern, beam=beam, gong=gong, dragon=dragon, rope=rope, barrow=barrow, tray=tray, shafts=shafts, rattle=rattle, spear=spear, lead=lead, behind=behind, old=old, stout=stout, pole=pole, straps=straps, basket=basket, bucket=bucket, cart=cart)
TOOLS = dict(herd_beasts=[("whip", "R Hold")], plough=[("goad", "L Hold")], carry_pole=[("pole", "R Shoulder"), ("load", "L Shoulder"), ("load", "Back")], carry_back=[("pack", "Back")], carry_arms=[("basket", "L Hold")], carry_bucket=[("bucket", "R Hold")], push_cart=[("cart", "L Hold")], patrol=[("shoulderspear", "R Hold")], lead_animal=[("lead", "R Hold")], hold_lantern=[("lantern", "R Hold")], procession_carry=[("litterbeam", "R Shoulder")], beat_gong_parade=[("gong", "L Hold"), ("gongstick", "R Hold")], dragon_dance=[("dragonpart", "L Hold")], haul_stone=[("haulrope", "R Shoulder")], push_barrow=[("barrow", "L Hold")], porter_food=[("foodtray", "L Hold")], pull_rickshaw=[("rickshaw", "L Hold")], hawk_drum=[("rattledrum", "R Hold"), ("pack", "Back")])


def phase_of(c):                                                                   # the frame in which the left heel comes down: when the left foot is farthest in front of the hips
    v = (c.x("L Foot") - c.x("R Foot"))[:, 1]; return int(np.argmin(v))


def gait(name, sk):
    """all acts of one line: {name, name.stand, .start, .stop, .left, .right, .back (180 to the left), .back_r}"""
    K = {**D, **GAITS[name]}; g = K["base"][0]; W = rocketbox(K["base"], sk); N = len(W) - 1; st = (W.P[-1] - W.P[0])[:2]; k = K["step"]; stand = rocketbox(K["stand"] or f"{g}_idle_neutral_01", sk); mean = W.cut(0, N).L; mean = R.concatenate([R.from_quat(mean[:, i]).mean() for i in range(NB)]).as_quat(); out = {}
    if K["arms"] in (None, "old", "stout", "bucket"): pose0 = stand.L[0]; mean = slerp(mean, pose0, np.full(NB, .3))
    j0 = phase_of(W.cut(0, N)); W = W.cut(0, N); P0 = W.P[0].copy(); way = np.c_[np.outer(np.arange(N) / N, st), np.zeros(N)]; own = W.P[:, :2] - P0[:2] - way[:, :2]; W.P[:, :2] = own + way[:, :2]; ph = lambda i: ((np.asarray(i) - j0) / N) % 1.
    def step(c): c.P[:, 1] *= k; c.way[:, 1] *= k; return c                         # shorter steps: the whole way is drawn together, and the feet with it
    def shorter(c, w):                                                             # feet come nearer to the point below the hips
        c.solve(); to_ground(c); X = {s: c.x(f"{s} Foot").copy() for s in "LR"}; T = {s: c.g(f"{s} Foot") for s in "LR"}
        for s in "LR": X[s][:, 1] *= 1 + (k - 1) * w; c.limb(s, False, X[s], c.knee(s), T[s])
        return to_ground(c, True)
    # the walk
    w = W.copy(); w.way = way; w = step(w); w.loop = True; w.stride = np.array([0, st[1] * k]); w = shorter(w, 1.); w = styled(w, K, mean, ph(np.arange(N))); w.plant(fast=.75, high=.045); out[name] = w.speed(K["pace"]) if K["pace"] != 1 else w; retime(out[name], w)
    # standing
    s = _through(stand) if len(stand) >= 480 else stand.cut(0, len(stand) - 1); s.P[:, :2] -= s.P[0, :2]; s.loop = True; s = styled(s, K, mean); s.plant(stay=True); out[name + ".stand"] = s
    # setting off and stopping: recorded, and in the last or first 12 frames mixed with this person's own walk
    B = 12
    for act, clip in (("start", f"{g}_walk_start"), ("stop", f"{g}_walk_stop")):
        A = rocketbox(clip, sk); n = len(A); first = act == "start"; e = n - 1 if first else 0; best = min(range(N), key=lambda q: _apart(A.L[e], W.L[q]) + .5 * _apart(A.L[e - 3 if first else e + 3], W.L[(q - 3) % N if first else (q + 3) % N])); f = np.arange(n); q = (best - (n - 1) + f) if first else best + f; m = smooth((f - (n - 1) + B) / B) if first else 1 - smooth(f / B)
        F = W.pick(q % N); xy = F.P[:, :2] + np.floor(q / N)[:, None] * st; dA, dF = np.diff(A.P[:, :2], axis=0), np.diff(xy, axis=0); mm = (m[1:] + m[:-1])[:, None] / 2; way_ = np.vstack([[0, 0], np.cumsum(dA * (1 - mm) + dF * mm, 0)]); c = A.copy(); c.L = slerp(A.L, F.L, m); c.P = np.c_[way_, A.P[:, 2] * (1 - m) + F.P[:, 2] * m]
        o = own[q % N]; ow = o[e] * (smooth(f / (n - 1)) if first else 1 - smooth(f / (n - 1)))[:, None]; c.way = np.c_[way_ - ow, np.zeros(n)]; z = c.way[0].copy(); c.way -= z; c.P[:, :2] -= z[:2]; speed = np.clip(np.linalg.norm(np.gradient(c.way[:, :2], axis=0), axis=1) / (np.linalg.norm(st) / N), 0, 1); c = step(c); c = shorter(c, gaussian_filter1d(speed, 3)); pp = ph(q);
        c = styled(c, {**K, 'amp': speed}, mean, pp); c.plant(fast=.55, high=.045); c.meta = dict(phase=float(((q[e]) % N) / N)); r = c.speed(1 + (K["pace"] - 1) * .8) if K["pace"] != 1 else c; r.meta = c.meta; out[f"{name}.{act}"] = r
    # turning on the spot
    for act, clip, full in (("left", "turn_left_90", 90), ("right", "turn_right_90", -90), ("back", "turn_left_180", 180), ("back_r", "turn_right_180", -180)):
        T = rocketbox(f"{g}_{clip}", sk); r0 = T.g("Pelvis")[0].inv(); y = np.unwrap((T.g("Pelvis") * r0).as_euler("ZYX")[:, 0]); fl = np.radians(full); s = np.maximum.accumulate(np.clip(gaussian_filter1d(y / fl, 3), 0, 1)); s = (s - s[0]) / (s[-1] - s[0]); end = T.P[-1, :2] - T.P[0, :2]; T.P[:, :2] -= T.P[0, :2]; T.way = np.c_[end * s[:, None], fl * s]
        c = styled(T, K, mean); c.plant(fast=.30, high=.03); out[f"{name}.{act}"] = c.speed(1 + (K["pace"] - 1) * .5) if K["pace"] != 1 else c
    ends = out[name + ".stand"]; a = ends                                          # every act begins and ends in one pose: what is left over is spread over a few frames
    for act in ("start", "stop", "left", "right", "back", "back_r"):
        c = out[f"{name}.{act}"]; to_ground(c); n = len(c); b = min(14, n // 3)
        for e, on in ((0, act != "stop"), (n - 1, act != "start")):
            if on:
                w_ = 1 - smooth(abs(np.arange(n) - e) / b); c.L = slerp(c.L, np.repeat(a.L[:1], n, 0), w_); c.P = c.P * (1 - w_[:, None]) + a.P[0] * w_[:, None]
                for h, (q_, x_) in c.held.items(): qa, xa = a.held[h]; c.held[h] = slerp(q_, np.repeat(qa[:1], n, 0), w_), x_ * (1 - w_[:, None]) + xa[0] * w_[:, None]
        to_ground(c, True); c.solve()
    return out


def retime(a, b): a.loop = b.loop; a.stride = b.stride
def _through(c, half=200, over=20):                                                 # a long recording made short: its beginning goes over into its end
    a, b = c.cut(0, half + over), c.cut(len(c) - half - over, len(c)); w_ = smooth((np.arange(over) + 1) / (over + 1)); L = np.concatenate([a.L[:half], slerp(a.L[half:], b.L[:over], w_), b.L[over:-1]]); P = np.concatenate([a.P[:half], a.P[half:] * (1 - w_[:, None]) + b.P[:over] * w_[:, None], b.P[over:-1]]); return Clip(c.sk, L, P).solve()
def _apart(a, b): return sum(np.degrees(2 * np.arccos(np.clip(abs((a[IX[f"{s} {k}"]] * b[IX[f"{s} {k}"]]).sum()), 0, 1))) for s in "LR" for k in ("Thigh", "Calf", "UpperArm"))
