"""People on and behind horses. Every clip is made for a pace of the horse (horse.py) and has as many moments, so that both play with the same u. The space is that of the horse: it stands at 0, 0 and looks along -y, at the size SIZE.

at the side of the saddle it needs stirrups (450 and later): mount, dismount and polo. `ride_pad_*` is the way before that, the legs hang."""
import os, json
import numpy as np
from scipy.ndimage import gaussian_filter1d
from body import *
from daily import held_still, on_heels, seated, nod, upright, bump, SIT
from jobs import look_at
from work import path, one, wave, stance, lean, RP, LP, UP
from times import mix_, held_by

SIZE = .86; _H = dict(np.load(os.environ.get("HORSE", os.path.join(os.path.dirname(os.path.abspath(__file__)), "made_horse.npz")))); _N = list(_H["names"]); _S = json.load(open(os.environ.get("HORSE_JSON", os.path.join(os.path.dirname(os.path.abspath(__file__)), "horse.json")))); _R = np.array(_S["rest"]); PACE = {c["id"]: c for c in _S["clips"]}
def on_horse(clip, p, w, k=1):                                                     # a point of the horse at rest, carried by bones with the weights w, in all moments (k rounds): places and turns
    G, X = _H[clip + "_G"], _H[clip + "_X"]; o = 0; q = np.zeros((len(G), 4))
    for b, a in w.items(): i = _N.index(b); g = R.from_quat(G[:, i]) * R.from_quat(_R[i, :4]).inv(); o = o + a * (g.apply(np.array(p) - _R[i, 4:]) + X[:, i]); z = g.as_quat(); q += a * z * np.sign(z[:, 3:4])
    return np.tile(o * SIZE, (k, 1)), R.from_quat(np.tile(unit(q), (k, 1)))
BACK = {"Spine": .52, "Chest": .48}; STIRRUP = (.36, -.03, .955); SEAT = dict(saddle=(0, .06, 1.690), pad=(0, .05, 1.672))
def astride(sk, clip, k=1, kind="saddle", forward=.05, spring=0., up=0., look="m_sit_chair_idle_neutral_01"):
    """spring: how much of the way of the back the body takes up in the knees; up: stands in the stirrups"""
    p, g = on_horse(clip, SEAT[kind], BACK, k); n = len(p); own = PACE[clip]["loop"] and n > 100; c = seated(sk, p[:, 2].mean(), {}, n=n if own else 120, look=look); up, spring = (np.broadcast_to(np.asarray(v, float), (n,)) for v in (up, spring))
    if not own: c = c.pick(np.zeros(n)); c.loop = PACE[clip]["loop"]                  # in a pace only the horse moves the body: every clip begins and ends in the same bearing
    o = on_horse("h_stand", SEAT[kind], BACK)[0].mean(0); calm = o + (p - o) * (1 - spring)[:, None]; c.P = np.c_[c.P[:, 0] * .4 + calm[:, 0], calm[:, 1] + .02, calm[:, 2] + SIT + up]; tilt = g.as_rotvec(); c.L[:, 0] = (R.from_rotvec(tilt * [.45, .5, .5]) * R.from_quat(c.L[:, 0])).as_quat(); c.solve()
    for s, m in (("L", 1), ("R", -1)):
        if kind == "saddle": f, _ = on_horse(clip, [STIRRUP[0] * m, STIRRUP[1] - .035, STIRRUP[2]], BACK, k); f = f + [0, .045, sk.ankle + .010]; a = -.10
        else: f, _ = on_horse(clip, [.335 * m, -.02, .80 if sk.sex == "M" else .86], BACK, k); f = f + [0, 0, sk.ankle]; a = .30
        c.limb(s, False, f, np.tile([.62 * m, -1., .25], (n, 1)), yaw(np.full(n, .22 * m)) * R.from_rotvec(np.tile([a, 0, 0], (n, 1))) * R.from_quat(np.repeat(sk.flat[s].as_quat()[None], n, 0)))
    c.bend(forward, keep=.75); return c, p, g
def reins(c, clip, k=1, hands="LR", gap=.05, ahead=.0):
    n = len(c); o, _ = on_horse(clip, [0, -.27, 1.855], {"Chest": .8, "Neck1": .2}, k); m0 = o.mean(0); o = m0 + (o - m0) * .7 + [0, -ahead, 0]; q = c.x("Spine1") * [.4, 0, 0]
    for s in hands: m = 1 if s == "L" else -1; at = o + q + [gap * m, 0, 0]; c.grip(s, at, [-.35 * m, -.45, 1.], pole=[.55 * m, .8, -.7], curl=.95); c.hold(f"{s} Hold", yaw(np.zeros(n)), at)
    return c
def ridden(clip, k=1):                                                             # the wind of the pace is in the clothes
    def w(f):
        def g(sk, *a): c = f(sk, *a); n = len(c); d = -PACE[clip]["stride"] * SIZE * k; go = np.c_[np.zeros(n), np.arange(n) / n * d, np.zeros(n)]; c.way = go.copy(); c.P = c.P + go; c.held = {s: (q, x + go) for s, (q, x) in c.held.items()}; c.stride = np.array([0, d]); c.loop = True; c.wide = .02; return c.solve()
        return g
    return w
BEARING = dict(stand=(.02, 0., 0.), walk=(.04, 0., 0.), trot=(.12, .65, .03), gallop=(.55, .7, .08)); CHANGE = dict(start=("stand", "walk"), stop=("walk", "stand"), walk_trot=("walk", "trot"), trot_walk=("trot", "walk"), trot_gallop=("trot", "gallop"), gallop_trot=("gallop", "trot"))      # how far forward, how much the knees take up, how high out of the saddle
def _ride(pace, kind):
    def f(sk):
        clip = "h_" + pace; a, b = (np.array(BEARING[k]) for k in CHANGE.get(pace, (pace, pace))); k = smooth(np.linspace(0, 1, len(_H[clip + "_G"])))[:, None]; q = a * (1 - k) + b * k; q = q if kind == "saddle" else q * [.8, 0, 0]
        c, p, g = astride(sk, clip, kind=kind, forward=q[:, 0], spring=q[:, 1], up=q[:, 2]); return look_at(reins(c, clip), np.array([0, -9., 1.7]), .5)
    return ridden("h_" + pace)(f) if PACE["h_" + pace]["stride"] else f
RIDE = {pre + k: _ride(k, kind) for kind, pre in (("saddle", "ride_"), ("pad", "ride_pad_")) for k in (*BEARING, *CHANGE)}

POLO = ((0, 0.28, 0.09, -0.95), (14, -0.18, -0.51, -0.84), (26, -0.18, -0.79, 0.59), (34, -0.15, -0.2, 0.97), (42, -0.77, 0.45, 0.45), (54, -0.66, 0.39, -0.64))      # which way the elbow looks: found by trying, so that the arm never turns fast
@ridden("h_gallop", 5)
def polo_swing(sk, pole=None):
    """at a gallop: the mallet goes up behind, comes down past the right stirrup, hits, and follows through to the front"""
    c, p, g = astride(sk, "h_gallop", 5, forward=.30, spring=.8, up=.08); n = len(c); u = path(n, (0, 0.), (16, 0.), (30, 1.), (39, 2.), (48, 3.), (64, 3.6)); u = path(n, (0, 0.), (10, .0), (24, 1.), (38, 2.), (50, 3.), (68, 0.)); down = np.exp(-((np.arange(n) - 37) / 9.) ** 2)
    c.bend(.28 * down, .42 * down, path(n, (0, 0.), (24, -.55), (38, -.15), (50, .35), (68, 0.)), keep=.5); reins(c, "h_gallop", 5, "L"); z = c.P[:, 2]; y = c.P[:, 1]
    q = np.c_[np.zeros((n, 1)), y, z] + path(n, (0, -.36, -.30, .34), (12, -.40, -.05, .58), (24, -.46, .28, .72), (31, -.56, .26, .34), (38, -.58, -.14, .02), (44, -.52, -.50, .20), (51, -.36, -.62, .62), (62, -.32, -.44, .48)); d = path(n, (0, -.10, -.45, 1.), (12, -.10, .1, 1.), (24, -.15, .75, .65), (31, -.18, .9, -.45), (38, -.12, -.02, -1.), (44, -.10, -.95, -.35), (51, .10, -.75, .70), (62, .0, -.55, 1.)); one(c, "R", q, d, path(n, *(pole or POLO)), side=[-1., .1, .1]); return look_at(c, np.array([-.7, -1.7, .1]), .65)
def groom_horse(sk):
    """at the left side of a standing horse, looking at it: long strokes with a brush, the other hand on its back"""
    n = 120; c = held_still(sk, n); a = -np.pi / 2; from times import spun; spun(c, a); c.P = c.P + [.72, .10, 0]; c.solve(); c.feet({"L": (.70, -.05, a + .1), "R": (.74, .28, a - .1)}); k = .5 + .5 * wave(n, 3); c.bend(.18, 0, .12 * (k - .5), keep=.4); c.lay("L", np.tile([.16, -.22, 1.40], (n, 1)), [-1., -.2, .15], [-.35, 0, -1.], pole=[.4, -.8, -.6], curl=.2); at = np.c_[.285 + .01 * k, -.02 + .34 * k, 1.20 - .14 * np.sin(np.pi * k)]; c.lay("R", at + [.030, 0, 0], [-.25, .1, 1.], [-1., 0, .12], pole=[.6, .7, -.5], curl=.55); c.hold("R Hold", yaw(np.zeros(n)), at); return look_at(c, np.array([.2, .1, 1.25]), .7)
def mount(sk, back=False):
    """from the ground at the left side into the saddle, with the stirrup; once. back: down again"""
    def path(n, *keys): f = np.array(keys[0], float), np.array(keys[-1], float); from work import path as go; return go(n + 24, (0, *f[0][1:]), *[(k[0] + 12, *k[1:]) for k in keys], (n + 23, *f[1][1:]))[12:-12]      # once, not round and round
    end = RIDE["ride_stand"](sk).cut(0, 1); n = 118; t = np.arange(n); c = held_still(sk, n, loop=False); from times import spun; h = c.P[:, 2].mean(); e = end.P[0]; S = SEAT["saddle"][2] * SIZE
    a = path(n, (0, -1.57), (16, -1.57), (40, -.95), (66, -.25), (80, 0.), (117, 0.)); P = path(n, (0, .66, .06, h), (14, .66, .06, h), (36, .56, .08, h - .05), (46, .50, .07, h - .03), (62, .30, .05, S + .10), (74, .10, .06, S + .20), (90, *e), (117, *e)); c.L[:, 0] = (yaw(a) * R.from_quat(c.L[:, 0])).as_quat(); c.P = P + (c.P - c.P.mean(0)) * .3; c.solve(); w = smooth((t - 84) / 24.); L = np.repeat(end.L[:1], n, 0)
    c.L[:, 1:14] = slerp(c.L[:, 1:14], L[:, 1:14], np.tile(w[:, None], (1, 13))) if False else c.L[:, 1:14]; c.L = slerp(c.L, L, np.tile(w[:, None], (1, c.L.shape[1]))); c.P = c.P * (1 - w[:, None]) + e * w[:, None]; c.solve(); c.bend(path(n, (0, 0.), (16, .05), (44, .45), (62, .55), (80, .2), (100, 0.), (117, 0.)), keep=.5); st = {s: end.x(f"{s} Foot")[0] for s in "LR"}; G = c.sk.ankle
    fl = path(n, (0, .64, -.05, G), (14, .64, -.05, G), (24, .56, .05, .55), (36, *(st["L"] + [.02, 0, .0])), (117, *st["L"])); fr = path(n, (0, .68, .18, G), (40, .68, .18, G), (48, .66, .24, G + .10), (56, .55, .45, .85), (66, .22, .78, 1.52), (74, -.20, .72, 1.50), (84, -.36, .35, 1.05), (98, *st["R"]), (117, *st["R"]))
    for s, f, tw, tip, knee in (("L", fl, path(n, (0, -1.5), (14, -1.5), (36, -.75), (66, -.1), (90, .22), (117, .22)), path(n, (0, 0.), (117, -.10)), mix_([-1., -.3, .4], [.62, -1., .25], smooth((t - 30) / 40.))), ("R", fr, path(n, (0, -1.7), (40, -1.7), (58, -.9), (74, -.2), (98, -.22), (117, -.22)), path(n, (0, 0.), (40, 0.), (56, .9), (74, .8), (98, -.10), (117, -.10)), mix_([-1., -.2, .3], [-.62, -1., .25], smooth((t - 48) / 26.)))): c.limb(s, False, f, unit(knee), yaw(tw) * R.from_rotvec(np.c_[tip, np.zeros((n, 2))]) * R.from_quat(np.repeat(sk.flat[s].as_quat()[None], n, 0)))
    lo, hi = {s: end.palm(s)[0] for s in "LR"}, smooth((t - 74) / 20.); start = {s: c.palm(s)[0] for s in "LR"}
    L_ = path(n, (0, *start["L"]), (16, .10, -.32, 1.52), (70, .06, -.30, 1.52), (92, *lo["L"]), (117, *lo["L"])); R_ = path(n, (0, *start["R"]), (8, *start["R"]), (28, .10, .26, 1.54), (56, .08, .24, 1.53), (70, -.02, -.10, 1.62), (92, *lo["R"]), (117, *lo["R"])); v = np.minimum(smooth(t / 14.), 1); 
    c.grip("L", L_, mix_([0, -.4, -1.], mix_([-.3, .9, .2], [-.35, -.45, 1.], hi), v), pole=mix_([.6, .1, -.8], [.55, .8, -.7], hi), curl=.4 + .55 * v); c.grip("R", R_, mix_([0, -.4, -1.], mix_([-.2, .9, .3], [.35, -.45, 1.], hi), v), pole=mix_([.3, .8, -.6], [-.55, .8, -.7], hi), curl=.4 + .5 * v)
    for s_ in "LR": c.hold(f"{s_} Hold", yaw(np.zeros(n)), c.palm(s_))
    c.loop = False; c.asked = {}
    if back: c = c.pick(np.arange(n)[::-1]); c.loop = False
    return c
def drive_chariot(sk):
    """stands in the box of a chariot at a trot, reins in both hands, knees soft"""
    n = 66; b = .6 * wave(n, 6) + .4 * wave(n, 5, .2); c = stance(sk, n, (.17, -.10, .2), (-.17, .12, -.3), low=.08); lean(c, 0, np.c_[.02 * wave(n), .02 * wave(n, 2), .016 * b]); c.bend(.12 + .03 * b, .03 * wave(n), keep=.7); z = float(c.x("Spine2")[:, 2].mean())
    for s, m in (("L", 1), ("R", -1)): at = np.c_[np.full(n, .10 * m), -.42 + .03 * wave(n, 3, .25 * m), z - .10 + .02 * b]; c.grip(s, at, [-.3 * m, -.5, 1.], pole=[.7 * m, .4, -.7], curl=.95); c.hold(f"{s} Hold", yaw(np.zeros(n)), at)
    return look_at(c, np.array([0, -9., 1.4]), .5)
def drive_cart(sk):
    """sits at the front of a cart, legs down, reins in the left hand, a long whip in the right that is raised now and then; the seat is 0.72 high"""
    n = 132; h = .72; b = .5 * wave(n, 4) + .5 * wave(n, 7, .3); c = seated(sk, h, {s: (.13 * m, -.47, h - .40 + .02 * m, [.15 * m, -1., .4], R.from_rotvec([.25, 0, .15 * m])) for s, m in (("L", 1), ("R", -1))}, n=n, back=.10); c.P[:, 2] += .008 * b; c.solve(); c.bend(.03 * b, .03 * wave(n, 2), keep=.7); at = np.c_[np.full(n, .07), np.full(n, -.36), h + .30 + .01 * b]; c.grip("L", at, [-.4, -.4, 1.], pole=LP, curl=.95); c.hold("L Hold", yaw(np.zeros(n)), at); k = bump(np.arange(n), 70, 84, 9)
    one(c, "R", mix_([-.20, -.34, h + .32], [-.26, -.36, h + .60], k), mix_([-.15, -.75, .75], [-.05, .15, 1.], k), RP, side=[-1., 0, .1]); return look_at(c, np.array([0, -9., 1.2]), .5)
def drive_kneel(sk):
    """kneels at the front of a light carriage, reins in both hands"""
    n = 120; b = .6 * wave(n, 7) + .4 * wave(n, 5, .2); c = on_heels(sk, n=n, back=.06); c.P[:, 2] += .006 * b; c.solve(); c.bend(.02 * b, .02 * wave(n, 2), keep=.7); z = float(c.x("Spine2")[:, 2].mean())
    for s, m in (("L", 1), ("R", -1)): at = np.c_[np.full(n, .09 * m), c.x("Spine2")[:, 1] - .33 + .02 * wave(n, 3, .25 * m), z - .06 + .015 * b]; c.grip(s, at, [-.3 * m, -.5, 1.], pole=[.7 * m, .3, -.8], curl=.95); c.hold(f"{s} Hold", yaw(np.zeros(n)), at)
    return look_at(c, np.array([0, -9., 1.0]), .5)
RIDE |= dict(drive_kneel=drive_kneel, polo_swing=polo_swing, groom_horse=held_by(groom_horse), mount=mount, dismount=lambda sk: mount(sk, True), drive_chariot=drive_chariot, drive_cart=drive_cart)
HORSE = {k: "h_" + k.replace("ride_pad_", "").replace("ride_", "") for k in RIDE if k.startswith("ride_")} | dict(polo_swing="h_gallop", mount="h_stand", dismount="h_stand", groom_horse="h_stand")      # which pace the horse has, and how many rounds of it
ROUNDS = dict(polo_swing=5); TOOLS = dict(polo_swing=["polomallet"], groom_horse=["brushpad"], drive_cart=["whip"]); STAGE = {}
MOUNTED = {k: 1.425 for k in (*HORSE,) if k != "groom_horse"} | dict(drive_cart=.72)      # how high the seat is: it stays there for people of any size
JOINS = {pre + k: (pre + a, pre + b) for pre in ("ride_", "ride_pad_") for k, (a, b) in CHANGE.items()} | dict(mount=(None, "ride_stand"), dismount=("ride_stand", None))      # so that the clothes go over without a jump too
