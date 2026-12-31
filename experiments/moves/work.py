"""The common jobs, and getting from one posture to another. Written as paths: where each hand is at which frame, how far the back bends, where the feet stand; body.py finds the pose.

Heights and distances are metres from the point on the ground below the person, who looks along -y. TOOLS, STAGE, SEAT and SHOWN (when a held thing is there at all) go into clips.json.
"""
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter1d, maximum_filter1d
from body import *
from daily import held_still, on_heels, on_stool, seated, lap, nod, jaw, mouth, head, upright, bump, turn_to, stand, sit_stool, sit_floor, sit_ground, sleep_side, STOOL, STEP, FLOOR, SIT
from jobs import grips, look_at, squat

UP = np.array([0, 0, 1.])
def path(n, *keys):                                                                # goes smoothly round through (frame, x, y, z) or (frame, number)
    k = np.array(keys, float); k = k[np.argsort(k[:, 0])]; f = np.r_[k[:, 0] - n, k[:, 0], k[:, 0] + n]; v = np.concatenate([k[:, 1:]] * 3); o = PchipInterpolator(f, v)(np.arange(n)); o = gaussian_filter1d(o, 1.2, axis=0, mode="wrap"); return o[:, 0] if o.shape[1] == 1 else o
def stance(sk, n, left=(.15, -.14, .1), right=(-.15, .14, -.3), low=.05, tip=0., back=0., loop=True, look="m_idle_neutral_04"):
    """stands with the feet at (x, y, turn); low: knees bent; tip: the hips lean forward"""
    c = held_still(sk, n, look, loop); c.feet({"L": left, "R": right}); return lean(c, tip, np.c_[np.zeros(n), np.full(n, back), np.full(n, -low)])
def lean(c, tip=0., by=(0, 0, 0)):                                                 # the hips lean and move, the feet stay
    F = {s: (c.x(f"{s} Foot").copy(), c.g(f"{s} Foot"), c.knee(s)) for s in "LR"}; f = c.facing(); side = np.c_[-f[:, 1], f[:, 0], np.zeros(len(c))]; c.L[:, 0] = (R.from_rotvec(side * np.broadcast_to(tip, (len(c),))[:, None]) * R.from_quat(c.L[:, 0])).as_quat(); c.P = c.P + by; c.solve()
    for s, (x, g, k) in F.items(): c.limb(s, False, x, k, g)
    return c
def stick(c, sock, rear, front, at, d, apart, rp=None, fp=None, side=None): d = unit(np.broadcast_to(d, (len(c), 3)).astype(float)); at = np.broadcast_to(at, (len(c), 3)); return grips(c, rear, front, sock, at, at + d * apart, d, rp, fp, side)
def one(c, s, at, d, pole=None, sock=True, curl=.9, side=None): d = unit(np.broadcast_to(d, (len(c), 3)).astype(float)); at = np.broadcast_to(at, (len(c), 3)); c.grip(s, at, d, pole=pole, curl=curl, side=side); return c.hold(f"{s} Hold", upright(d), at) if sock else c
def stretch(c, most=.6):                                                           # somebody who sits bends and turns towards what is too far for the arm
    mode = "wrap" if c.loop else "nearest"; done = 0.
    for _ in range(12):
        e = {s: np.linalg.norm(at - c.palm(s), axis=1) for s, (_f, at) in c.asked.items()}; big = np.maximum(*e.values()) if len(e) > 1 else next(iter(e.values()))
        if big.max() < .012 or done > most: break
        up = gaussian_filter1d(maximum_filter1d(big, 9, mode=mode), 4, mode=mode); by = np.clip(up * 1.3, 0, .14); done += by.max(); c.bend(by, 0, gaussian_filter1d(e.get("R", 0) * np.ones(len(c)) - e.get("L", 0), 5, mode=mode) * .8, keep=.5)
        for do, _at in list(c.asked.values()): do()
    return c
def lifted(c, low=.045):                                                           # nothing goes through the ground on the way: first the hips, then the feet
    for _ in range(6):
        F = {s: (c.x(f"{s} Foot").copy(), c.g(f"{s} Foot"), c.knee(s)) for s in "LR"}; z = c.X[:, [IX["L Calf"], IX["R Calf"]], 2].min(1); up = gaussian_filter1d(maximum_filter1d(np.maximum(0, low - z), 5), 2); up[[0, -1]] = 0; c.P[:, 2] += up; c.solve()
        for s, (x, g, k) in F.items(): t = c.x(f"{s} Toe0")[:, 2]; u = gaussian_filter1d(maximum_filter1d(np.maximum(0, .004 - np.minimum(t, x[:, 2])), 3), 1); u[[0, -1]] = 0; c.limb(s, False, x + u[:, None] * UP, k, g)
    return c
wave = lambda n, k=1, d=0.: np.sin(2 * np.pi * (np.arange(n) / n * k + d))
RP, LP = [-.75, .35, -.7], [.75, .35, -.7]                                         # elbows out and down


# ---- from one posture to another, once. They begin and end in the first frame of what they join; standing is FROM in front of the place
def between(a, b, n, feet, hips, bend, hands=None):
    """feet: side -> [(share of the time, place, turn, way of the knee)]; hips: share -> how much of the way down and back; bend: share of the time -> radians"""
    sk = a.sk; t = np.arange(n) / (n - 1); k = np.interp(t, *zip(*hips["turn"])); k = smooth(k); L = slerp(np.repeat(a.L[:1], n, 0), np.repeat(b.L[:1], n, 0), k); go = [PchipInterpolator(*zip(*hips[w]))(t) for w in ("y", "z")]; P = a.P[:1] + (b.P[:1] - a.P[:1]) * np.c_[go[0], go[0], go[1]]; c = Clip(sk, L, P).solve(); c.bend(PchipInterpolator(*zip(*bend))(t), keep=.45)
    for s, K in feet.items():
        q = [k_[0] for k_ in K]; X = PchipInterpolator(q, np.array([k_[1] for k_ in K]))(t); W = np.array([k_[3] for k_ in K], float); W = np.stack([np.interp(t, q, W[:, i]) for i in range(3)], 1); i = np.clip(np.searchsorted(q, t, "right") - 1, 0, len(q) - 2); u = smooth((t - np.array(q)[i]) / np.maximum(np.diff(q)[i], 1e-6)); g = [R.concatenate([k_[2]]).as_quat().reshape(1, 4) for k_ in K]; G = slerp(np.concatenate([g[j] for j in i]), np.concatenate([g[j + 1] for j in i]), u); c.limb(s, False, X, W, R.from_quat(G))
    return met(lifted(c), a, b)
def met(c, a, b, part=.25):
    """what is still missing at the two ends, to the first frame of a and of b, is spread over the first and the last part of the clip"""
    t = np.linspace(0, 1, len(c)); L, P = c.L.copy(), c.P.copy()
    for k, o, u in ((0, a, 1 - t / part), (-1, b, 1 - (1 - t) / part)):
        if o is None: continue
        w = smooth(np.clip(u, 0, 1)); one_ = np.zeros((len(c), 4)); one_[:, 3] = 1; P = P + (o.P[0] - P[k]) * w[:, None]
        for j in range(L.shape[1]): d = (R.from_quat(L[k, j]).inv() * R.from_quat(o.L[0, j])).as_quat(); L[:, j] = (R.from_quat(L[:, j]) * R.from_quat(slerp(one_, np.repeat(d[None], len(c), 0), w))).as_quat()
    return Clip(c.sk, L, P).solve()
def shifted(c, y): c = c.copy(); c.P[:, 1] += y; return c.solve()
foot = lambda c, s: (c.x(f"{s} Foot")[0], c.g(f"{s} Foot")[0], c.knee(s)[0])
FROM = dict(sit_stool=-.40, sit_floor=-.10, sit_ground=-.42)
def sit_stool_in(sk):
    a, b = shifted(stand(sk), FROM["sit_stool"]), sit_stool(sk); F = {}
    for s in "LR": fa, fb = foot(a, s), foot(b, s); F[s] = [(0, *fa), (.25 if s == "L" else .45, *fa), (.45 if s == "L" else .65, *fb), (1, *fb)]
    return between(a, b, 54, F, dict(turn=[(0, 0), (.15, 0), (.9, 1), (1, 1)], y=[(0, 0), (.12, .02), (.8, 1.0), (1, 1)], z=[(0, 0), (.15, .02), (.8, 1.0), (1, 1)]), [(0, 0), (.45, .62), (.75, .40), (1, 0)])
def sit_ground_in(sk):
    a, b = shifted(stand(sk), FROM["sit_ground"]), sit_ground(sk); F = {}
    for s in "LR": fa, fb = foot(a, s), foot(b, s); F[s] = [(0, *fa), (.2 if s == "L" else .35, *fa), (.35 if s == "L" else .5, *fb), (1, *fb)]
    return between(a, b, 66, F, dict(turn=[(0, 0), (.15, 0), (.9, 1), (1, 1)], y=[(0, 0), (.12, .02), (.8, 1.0), (1, 1)], z=[(0, 0), (.15, .03), (.82, 1.0), (1, 1)]), [(0, 0), (.45, .75), (.75, .40), (1, 0)])
def sit_floor_in(sk):
    """one knee, the other knee, then back on the heels"""
    a, b = shifted(stand(sk), FROM["sit_floor"]), sit_floor(sk); F = {}; toes = lambda s: R.from_rotvec([1.25, 0, 0]) * sk.flat[s]
    for s, t0 in (("R", .08), ("L", .42)):
        fa, fb = foot(a, s), foot(b, s); m = 1 if s == "L" else -1; back = np.array([.085 * m, fb[0][1] + .02, .135]); F[s] = [(0, *fa), (t0, *fa), (t0 + .24, back, toes(s), [.1 * m, -1., -.35]), (.80, back, toes(s), [.1 * m, -1., -.35]), (.92, fb[0] + [0, 0, .02], fb[1], fb[2]), (1, *fb)]
    return between(a, b, 84, F, dict(turn=[(0, 0), (.6, 0), (.95, 1), (1, 1)], y=[(0, 0), (.35, -.35), (.70, -.75), (1, 1)], z=[(0, 0), (.08, .01), (.34, .50), (.66, .56), (.98, 1), (1, 1)]), [(0, 0), (.30, .30), (.6, .12), (.85, .22), (1, 0)])
def sleep_side_in(sk):
    """from sitting on the bed, knees up, down on the side"""
    a = sit_ground(sk); a.P[:, 2] -= STEP
    for s in "LR": f_ = foot(a, s)
    a = seated(sk, FLOOR, {s: (.12 * m, -.42, sk.ankle, [.25 * m, -.6, 1.], R.from_rotvec([0, 0, .15 * m])) for s, m in (("L", 1), ("R", -1))}, back=.42); b = sleep_side(sk); lap(a, "L", .9); lap(a, "R", .9); n = 78; t = np.arange(n) / (n - 1); k = smooth((t - .08) / .84); L = slerp(np.repeat(a.L[:1], n, 0), np.repeat(b.L[:1], n, 0), k); P = a.P[:1] * (1 - k[:, None]) + b.P[:1] * k[:, None]; P[:, 2] += .05 * np.sin(np.pi * k); c = Clip(sk, L, P).solve(); lowest = c.X[:, [IX[q] for q in ("L UpperArm", "L Forearm", "L Hand", "L Foot", "R Foot", "L Calf")], 2].min(1); c.P[:, 2] += gaussian_filter1d(np.maximum(0, .035 - lowest) * np.sin(np.pi * np.clip(t, 0, 1)) ** .3, 3); return met(lifted(c.solve(), .035), None, b)
def backwards(f): return lambda sk: (lambda c: c.pick(np.arange(len(c))[::-1]))(f(sk))
IN = dict(sit_stool=sit_stool_in, sit_floor=sit_floor_in, sit_ground=sit_ground_in, sleep_side=sleep_side_in)
CHANGES = {f"{k}.in": f for k, f in IN.items()} | {f"{k}.out": backwards(f) for k, f in IN.items()}


# ---- desk and home
def write(sk, seat=on_heels, top=.30):
    """a brush held upright: a column of strokes, then ink"""
    n = 180; c = seat(sk, n, .16); near = -.40 if seat is on_heels else -.38; K = []; r = np.random.default_rng(4)
    for i in range(9): x = -.035 + r.uniform(-.018, .018); y = near - .10 + i * .016; f = 6 + i * 13; K += [(f, x - .012, y, top + .004), (f + 6, x + .020, y + .006, top + .004), (f + 9, x + .004, y + .010, top + .022)]
    K += [(134, -.20, near - .06, top + .10), (144, -.23, near - .08, top + .045), (152, -.225, near - .07, top + .045), (164, -.12, near - .10, top + .09)]; tip = path(n, *K); d = unit(np.c_[-.06 + 0 * tip[:, :1], np.full((n, 1), -.10), np.full((n, 1), -1.)]); one(c, "R", tip - d * .150, -d, RP, curl=.72); c.hold("R Hold", upright(d), tip - d * .150); c.lay("L", [.16, near - .03, top + .028], [-.55, -.8, -.05], -UP, pole=LP, curl=.12); return look_at(c, np.array([0, near - .05, top]), .65)
def write_stool(sk): return write(sk, on_stool, .74)
def read_aloud(sk, seat=on_stool):
    n = 150; c = seat(sk, n, .04); sway = wave(n, 2); c.bend(.05 * sway, .03 * wave(n)); f = c.x("Spine2") + [0, -.36, -.03]; nod(c, .20 + .06 * sway); jaw(c, .05 + .10 * np.abs(wave(n, 9)) * (wave(n, 1.0) > -.8))
    for s, m in (("L", 1), ("R", -1)): c.grip(s, f + [.165 * m, .0, 0], [0, -.35, 1.], pole=[.7 * m, .3, -.7], curl=.6)
    return c.hold("L Hold", R.from_rotvec([.34, 0, 0]) * yaw(np.zeros(n)), f)
def count_rods(sk):
    n = 156; c = on_heels(sk, n, .14); top = .30; r = np.random.default_rng(2); K = []
    for i in range(4): f = i * 39; x, y = r.uniform(-.10, .10), r.uniform(-.50, -.40); K += [(f + 4, -.24, -.38, top + .035), (f + 11, -.17, -.42, top + .12), (f + 20, x, y, top + .035), (f + 26, x, y, top + .035), (f + 32, -.12, -.40, top + .11)]
    p = path(n, *K); c.lay("R", p, [.25, -.8, -.5], [.1, .3, -1.], pole=RP, curl=.5); c.lay("L", [.21, -.38, top + .03], [-.4, -.9, 0], -UP, pole=LP, curl=.2); return look_at(c, p * [1, 1, 0] + [0, 0, top], .6)
def weigh(sk):
    """a steelyard: hung from the right hand, the left moves the weight along the beam"""
    n = 150; c = held_still(sk, n); z = c.x("Spine2")[:, 2].mean(); hang = np.array([-.10, -.36, z - .02]); tilt = .05 * wave(n, 3) * (.5 + .5 * wave(n)); d = np.c_[np.cos(tilt), np.full(n, -.10), np.sin(tilt)]; o = np.tile(hang, (n, 1)) + [0, 0, .004] * wave(n)[:, None]; c.lay("R", o, [.55, -.80, .15], [.25, .1, -1.], pole=RP, curl=.7); c.hold("R Hold", upright(d, (0, 0, 1.)), o + [0, 0, -.12]); x = path(n, (0, .20), (40, .27), (70, .24), (100, .30), (130, .22)); c.lay("L", o + [0, 0, -.12] + unit(d) * x[:, None] + [0, 0, .045], [-.55, -.75, -.1], [0, .1, -1.], pole=LP, curl=.55); return look_at(c, hang + [.2, 0, -.12], .6)
def spin(sk):
    """a spinning wheel: the right hand turns it, the left draws the thread away and lets it run on"""
    n = 96; c = on_stool(sk, n, .14); a = 2 * np.pi * np.arange(n) / 32; hub = np.array([-.26, -.48, .66]); c.grip("R", hub + np.c_[np.zeros(n), .09 * np.cos(a), .09 * np.sin(a)], [1., 0, 0], pole=RP, curl=.8); far = path(n, (0, 0.), (62, 1.), (84, 0.)); c.lay("L", np.array([.08, -.52, .72]) * (1 - far[:, None]) + np.array([.42, -.22, 1.02]) * far[:, None], [-.7, -.6, .2], [-.2, -.2, -1.], pole=LP, curl=.6); return look_at(c, np.array([.0, -.52, .70]), .6)
def weave(sk):
    """a loom: the shuttle goes through, the reed is beaten twice, back again"""
    n = 120; c = on_stool(sk, n, .20); top = .86; r = path(n, (0, -.30, -.42, top), (10, -.18, -.44, top), (20, -.30, -.40, top + .03), (30, -.10, -.52, top + .10), (38, -.10, -.36, top + .10), (44, -.10, -.50, top + .10), (52, -.10, -.36, top + .10), (62, -.32, -.42, top + .02), (100, -.34, -.42, top)); l = path(n, (0, .30, -.42, top), (40, .32, -.42, top), (60, .30, -.42, top), (70, .18, -.44, top), (80, .30, -.40, top + .03), (90, .10, -.52, top + .10), (98, .10, -.36, top + .10), (104, .10, -.50, top + .10), (112, .10, -.36, top + .10))
    c.bend(.05 * wave(n, 2), 0, .10 * wave(n)); c.lay("R", r, [.3, -.95, 0], [.2, .1, -1.], pole=RP, curl=.55); c.lay("L", l, [-.3, -.95, 0], [-.2, .1, -1.], pole=LP, curl=.55); return look_at(c, np.array([0, -.5, top]), .6)
def sew(sk):
    n = 60; c = on_stool(sk, n, .20); o = np.array([.05, -.33, .80 if sk.sex == "M" else .78]); c.lay("L", o + [.05, 0, 0], [-.75, -.55, .1], [-.2, .2, 1.], pole=LP, curl=.55); c.hold("L Hold", yaw(np.full(n, .2)), o); p = path(n, (0, -.04, -.33, o[2] + .03), (8, -.01, -.33, o[2] + .015), (16, -.03, -.35, o[2] + .05), (32, -.24, -.33, o[2] + .24), (40, -.24, -.33, o[2] + .23)); c.lay("R", p, [.65, -.6, -.1], [.3, .2, -.9], pole=RP, curl=.65); c.hold("R Hold", upright(np.tile([.8, -.2, -.3], (n, 1))), c.palm("R") + [.05, -.05, -.01]); return nod(look_at(c, o, .7), .05)
def mould_clay(sk):
    """a potter at the wheel: both hands round the pot, slowly up, and down again to wet them"""
    n = 180; c = seated(sk, .30, {s: (.27 * m, -.42, sk.ankle, [.6 * m, -.8, .6], R.from_rotvec([0, 0, .4 * m])) for s, m in (("L", 1), ("R", -1))}, n=n, back=.46); z = path(n, (0, .52), (90, .70), (120, .72), (135, .66), (165, .52)); w = path(n, (0, .13), (60, .105), (115, .10), (135, .19), (165, .14))
    for s, m in (("L", 1), ("R", -1)): c.lay(s, np.c_[w * m, np.full(n, -.50) + .02 * m, z], [-.25 * m, -.85, -.35], [-1. * m, .05, 0], pole=[.8 * m, .2, -.5], curl=.35)
    return look_at(c, np.array([0, -.5, .6]), .6)
def nurse_child(sk):
    n = 120; c = on_stool(sk, n, .10); s = wave(n, 2); c.bend(0, .05 * s, .06 * s); o = gaussian_filter1d(c.x("Spine1"), 2, axis=0, mode="wrap") + [.02, -.25, .02]; c.lay("L", o + [-.07, -.02, -.085], [-1., -.15, .05], [.05, .25, 1.], pole=LP, curl=.35); c.hold("L Hold", R.from_rotvec([0, .22, 0]) * yaw(np.zeros(n)), o); pat = np.maximum(0, wave(n, 6)) * .035; c.lay("R", o + np.c_[np.full(n, -.03), -.075 - pat, np.full(n, .05)], [.75, -.1, .15], [.1, 1., -.35], pole=RP, curl=.25); return look_at(c, o + [.10, 0, .05], .6)
def teach(sk):
    """one hand holds the book, the other counts the points in the air"""
    n = 180; c = held_still(sk, n); z = c.x("Spine2")[0, 2]; c.bend(.03 * wave(n, 2), 0, .16 * wave(n)); o = np.array([.13, -.31, z - .16]); c.grip("L", o, [-.25, -.9, .35], pole=LP, curl=.7); c.hold("L Hold", upright(np.tile([-.2, -.75, .65], (n, 1))), o + [0, -.0, .0]); p = path(n, (0, -.22, -.30, z - .15), (25, -.24, -.42, z + .10), (33, -.23, -.46, z + .0), (41, -.24, -.42, z + .10), (49, -.22, -.46, z + .0), (70, -.22, -.30, z - .15), (100, -.36, -.36, z - .02), (125, -.12, -.42, z + .02), (150, -.22, -.30, z - .15)); c.lay("R", p, [.15, -.75, .65], [.75, .3, -.1], pole=RP, curl=.45); return jaw(c, .04 + .09 * np.abs(wave(n, 11)))
def feed_hens(sk):
    n = 75; c = stance(sk, n, low=.03); z = c.x("Spine")[0, 2]; o = np.array([.17, -.26, z + .04]); c.lay("L", o + [.03, .0, -.055], [-.85, -.5, 0], [0, .1, 1.], pole=LP, curl=.45); c.hold("L Hold", yaw(np.zeros(n)), o); p = path(n, (0, .10, -.27, z + .09), (10, .10, -.28, z + .06), (22, -.12, -.30, z + .12), (32, -.34, -.46, z + .10), (40, -.50, -.36, z + .12), (55, -.25, -.28, z + .14)); c.bend(.16, 0, path(n, (5, .15), (36, -.25), (60, 0.))); c.lay("R", p, path(n, (5, .6, -.6, -.5), (34, -.5, -.85, -.1), (60, 0, -.9, 0)), path(n, (5, .1, .2, -1), (20, .95, .1, 0), (30, .8, -.1, .6), (38, .95, .1, 0), (46, .6, .2, -.8), (60, .8, .2, -.6)), pole=RP, curl=np.clip(path(n, (8, .8), (26, .7), (36, .1), (48, .15)), 0, 1)); return look_at(c, np.array([-.2, -1.6, .0]), .5)
def winnow(sk):
    """throws the grain up from a flat basket and catches it"""
    n = 42; c = stance(sk, n, low=.05); z = c.x("Spine")[0, 2]; o = path(n, (0, 0, -.42, z - .06), (8, 0, -.40, z - .10), (16, 0, -.44, z + .10), (24, 0, -.42, z + .02), (32, 0, -.42, z - .05)); t = path(n, (0, .0), (8, .12), (16, -.30), (24, -.08)); g = R.from_rotvec(np.c_[-t, np.zeros((n, 2))]); c.bend(.14 - .05 * t); c.hold("L Hold", g, o)
    for s, m in (("L", 1), ("R", -1)): c.lay(s, o + g.apply([.27 * m, .06, -.03]), g.apply([-.12 * m, -1., 0]), g.apply([-.6 * m, 0, .8]), pole=[.8 * m, .4, -.6], curl=.6)
    return look_at(c, np.array([0, -.45, 1.05]), .5)

# ---- field and water
def sow(sk):
    n = 84; c = stance(sk, n, low=.03); z = c.x("Spine")[0, 2]; o = np.array([.20, -.20, z + .02]); c.bend(.12, 0, path(n, (5, .25), (45, -.40), (70, 0.))); c.lay("L", o + [-.02, -.10, -.10], [-.9, -.35, 0], [0, .1, 1.], pole=LP, curl=.4); c.hold("L Hold", yaw(np.zeros(n)), o); c.lay("R", path(n, (0, .13, -.27, z + .10), (12, .12, -.27, z + .07), (30, .0, -.52, z + .20), (42, -.42, -.46, z + .22), (52, -.58, -.12, z + .18), (68, -.22, -.24, z + .14)), path(n, (5, .6, -.6, -.4), (36, -.3, -.95, 0), (52, -.95, -.3, 0)), path(n, (5, .1, .3, -1), (22, .95, .1, -.1), (40, .1, .2, 1.), (52, .6, .1, .8), (62, .95, .1, 0), (74, .6, .2, -.8)), pole=RP, curl=np.clip(path(n, (10, .85), (28, .7), (44, .1), (60, .2)), 0, 1)); return look_at(c, np.array([-.3, -2., .0]), .5)
def low_work(sk, n, bend=.75, tip=.75): c = stance(sk, n, (.20, -.10, .25), (-.20, .08, -.25), low=.12, tip=tip, back=.16); c.bend(bend, keep=.25); return c
def plant_rice(sk):
    """bent over the water, one seedling after another"""
    n = 108; c = low_work(sk, n); L = np.array([.17, -.44, .34]); c.lay("L", L + [0, 0, .01] * wave(n)[:, None], [-.6, -.75, -.1], [-.4, .2, .8], pole=LP, curl=.8); c.hold("L Hold", upright(np.tile([-.1, -.35, 1.], (n, 1))), c.palm("L")); K = []
    for i, x in enumerate((-.24, -.08, .08)): f = i * 36; K += [(f + 2, .08, -.46, .40), (f + 13, x, -.56, .10), (f + 18, x, -.53, .03), (f + 24, x, -.54, .10)]
    p = path(n, *K); c.lay("R", p, [.15, -.45, -1.], [.8, .45, -.1], pole=[-.9, .3, .1], curl=.62); c.hold("R Hold", upright(np.tile([0, -.2, 1.], (n, 1))), c.palm("R") + c.g("R Hand").apply([.06, -.01, 0])); return look_at(c, np.array([0, -.6, 0]), .4)
def reap(sk):
    """the left hand gathers the stalks, the sickle in the right draws through them"""
    n = 75; c = low_work(sk, n, .70, .70); c.lay("L", path(n, (0, .26, -.46, .42), (14, .06, -.58, .36), (44, .06, -.57, .36), (56, .24, -.42, .46)), [-.7, -.7, -.1], [-.4, .9, 0], pole=LP, curl=np.clip(path(n, (2, .3), (16, .9), (46, .9), (62, .3)), 0, 1)); d = unit(path(n, (0, -.2, -.9, -.2), (22, .55, -.8, -.1), (42, .95, -.2, 0), (56, .3, -.9, -.1))); one(c, "R", path(n, (0, -.34, -.44, .34), (20, -.16, -.62, .20), (42, -.20, -.36, .22), (56, -.36, -.38, .34)), d, [-.9, .3, .1]); return look_at(c, np.array([.05, -.6, .2]), .4)
def thresh(sk):
    """a sheaf is beaten on a board"""
    n = 54; c = stance(sk, n, (.18, -.12, .15), (-.18, .16, -.3), low=.06); k = path(n, (0, 0.), (6, .05), (24, 1.), (32, .9), (40, 0.), (46, .0)); c.bend(.50 - .52 * k, 0, 0, keep=.4); a = path(n, (0, 0.), (6, .1), (24, 1.), (32, .95), (40, 0.)); p0, p1 = np.array([0, -.44, .86]), np.array([-.12, -.24, 1.66]); p = p0 * (1 - k[:, None]) + p1 * k[:, None] + np.c_[np.zeros(n), -.18 * np.sin(np.pi * k), np.zeros(n)]; an = -.35 + 2.3 * a; return look_at(stick(c, "R Hold", "L", "R", p, np.c_[np.zeros(n), -np.cos(an), np.sin(an)], .11, LP, RP), np.array([0, -.9, .6]), .5)
def pound(sk, bottom=.50, y=-.46, top=.40, n=48, wide=.17, long=.62):                             # a heavy upright thing, lifted and dropped; bottom: where it lands, long: from there to the lower hand
    c = stance(sk, n, (wide, -.10, .2), (-wide, .10, -.3), low=.06); k = path(n, (0, 0.), (5, .04), (28, 1.), (32, .97), (40, 0.)); c.bend(.42 - .30 * k, keep=.4); return look_at(stick(c, "R Hold", "L", "R", np.c_[np.zeros(n), np.full(n, y) + .03 * k, bottom + long + .30 + top * k], [0, 0, -1.], .30, LP, RP), np.array([0, y, bottom]), .6)
def pound_grain(sk): return pound(sk, .28, -.47, .36)
def ram_earth(sk): return pound(sk, .06, -.42, .34, 54, .20, .78)
def turn_mill(sk):
    """a hand mill on a stand, turned with both hands"""
    n = 66; a = 2 * np.pi * np.arange(n) / n; c = stance(sk, n, (.18, -.16, .1), (-.18, .16, -.3), low=.06); q = np.c_[.17 * np.cos(a), -.56 + .17 * np.sin(a), np.full(n, .98)]; lean(c, 0, np.c_[.04 * np.cos(a - .3), .05 * np.sin(a - .3), np.zeros(n)]); c.bend(.30 - .10 * np.sin(a), 0, .10 * np.cos(a), keep=.4); stick(c, "R Hold", "L", "R", q + [0, 0, .11], [0, 0, -1.], .10, LP, RP); return look_at(c, np.array([0, -.56, .85]), .6)
def ride_horse(sk):
    """astride, going at a walk; the height is that of the saddle"""
    n = 36; c = seated(sk, 1.35, {s: (.33 * m, -.14, 1.35 - .60, [.65 * m, -1., .1], R.from_rotvec([0, 0, .25 * m])) for s, m in (("L", 1), ("R", -1))}, n=n); b = wave(n, 2); c.P[:, 2] += .018 * b; c.P[:, 0] += .012 * wave(n); c.solve(); c.bend(.05 - .05 * wave(n, 2, .15), .03 * wave(n), keep=.7); o = c.P + [0, -.33, .18]; c.grip("L", o + [.035, 0, 0], [0, -.3, 1.], pole=LP, curl=.95); c.grip("R", o + [-.045, .02, -.01], [0, -.3, 1.], pole=RP, curl=.95); c.hold("L Hold", yaw(np.zeros(n)), o); return c
def fish_rod(sk):
    """sits on the bank, both hands at the rod, now and then a small lift"""
    n = 180; c = seated(sk, STEP + .10, {s: (.15 * m, -.50, sk.ankle, [.35 * m, -.6, 1.], R.from_rotvec([0, 0, .2 * m])) for s, m in (("L", 1), ("R", -1))}, n=n, back=.25); up = .10 * path(n, (0, 0.), (80, .1), (92, 1.), (104, .2), (150, 0.)) + .01 * wave(n, 3); d = np.c_[np.full(n, .08), np.full(n, -1.), .30 + up]; stick(c, "R Hold", "R", "L", np.array([-.06, -.26, .62]) + np.c_[np.zeros((n, 2)), up * .3], d, .26, RP, LP); return look_at(c, np.array([.2, -3., .1]), .6)
def pull(sk, n=72, z=1.0, y=(-.62, -.16), low=.10, bend=.20):                      # hand over hand along a rope that comes from the front
    c = stance(sk, n, (.17, -.24, .1), (-.17, .24, -.5), low=low, back=.05); u = np.arange(n) / n; lean(c, 0, np.c_[np.zeros(n), .035 * np.cos(4 * np.pi * u), np.zeros(n)]); c.bend(bend + .08 * np.cos(4 * np.pi * u), 0, .20 * np.sin(2 * np.pi * u), keep=.5)
    for s, o, m in (("R", 0., -1), ("L", .5, 1)): q = (u + o) % 1.; hold_ = q < .56; e = np.where(hold_, q / .56, (q - .56) / .44); f = np.where(hold_, e * .5 + .5 * smooth(e), 1 - smooth(e)); up = np.where(hold_, 0, np.sin(np.pi * e)); p = np.c_[.03 * m + .07 * m * up, y[0] + (y[1] - y[0]) * f, z - .10 * f + .05 * up]; p = gaussian_filter1d(p, 1., axis=0, mode="wrap"); c.grip(s, p, [0, -1., .18], pole=[.6 * m, .5, -.7], curl=np.clip(gaussian_filter1d(np.where(hold_, .95, .4), 1.5, mode="wrap"), 0, 1))
    c.hold("R Hold", upright(np.tile([0, -1., -.22], (n, 1))), np.tile([0, -.62, z], (n, 1))); return look_at(c, np.array([0, -2.5, .1]), .5)
def haul_net(sk): return pull(sk)
def cast_net(sk):
    """gathers the net, swings back, throws it out, waits, and takes it in; the net leaves the hands at SHOWN"""
    n = 180; c = stance(sk, n, (.17, -.20, .1), (-.17, .20, -.5), low=.06); w = path(n, (0, 0.), (20, -.15), (42, -.75), (56, .45), (66, .35), (90, .0), (150, 0)); c.bend(path(n, (0, .25), (42, .10), (56, .25), (90, .18), (150, .25)), 0, w, keep=.35); r = path(n, (0, -.12, -.36, .92), (20, -.18, -.34, .96), (42, -.52, .02, 1.02), (54, -.06, -.60, 1.32), (64, .02, -.60, 1.30), (90, -.10, -.42, 1.0), (110, -.04, -.24, .95), (122, -.05, -.50, .98), (136, -.04, -.24, .95), (148, -.05, -.48, .96), (164, -.08, -.28, .93)); l = path(n, (0, .12, -.36, .94), (20, .10, -.34, .98), (42, -.20, -.30, 1.10), (54, .24, -.55, 1.25), (64, .26, -.52, 1.20), (90, .08, -.42, 1.0), (110, .05, -.50, .98), (122, .04, -.24, .95), (136, .05, -.50, .98), (148, .05, -.26, .95), (164, .10, -.34, .94)); cu = np.clip(path(n, (0, .8), (46, .8), (54, .1), (66, .2), (84, .8)), 0, 1); c.lay("R", r, [.35, -.9, .0], [.6, .2, -.6], pole=RP, curl=cu); c.lay("L", l, [-.35, -.9, .0], [-.6, .2, -.6], pole=LP, curl=cu); c.hold("R Hold", yaw(np.zeros(n)), (c.palm("R") + c.palm("L")) / 2); return look_at(c, np.array([.1, -2.5, .1]), .5)
def scull_boat(sk):
    """at the stern, both hands on the oar, which goes from side to side behind the boat"""
    n = 60; s_ = wave(n); v = wave(n, 1, .25); c = stance(sk, n, (.20, -.18, .2), (-.20, .16, -.4), low=.07); lean(c, 0, np.c_[.07 * s_, .03 * v, np.zeros(n)]); c.bend(.22 + .05 * v, -.05 * s_, .22 * s_, keep=.6); p = np.c_[.21 * s_, -.30 + .03 * v, .98 + .02 * v]; d = unit(np.array([0, -2.0, .12]) - p + np.c_[-.5 * s_, np.zeros(n), np.zeros(n)]); stick(c, "R Hold", "R", "L", p, d, .30, RP, LP); return look_at(c, np.array([0, -4., 1.4]), .6)
def pole_boat(sk):
    """the pole goes down to the bed of the river, the whole body pushes, hand over hand it comes up again"""
    n = 108; k = path(n, (0, 0.), (18, .05), (60, 1.), (68, 1.), (92, 0.)); c = stance(sk, n, (.16, -.24, .1), (-.18, .26, -.5), low=.07); lean(c, 0, np.c_[np.zeros(n), -.10 * k + .05, -.05 * k]); c.bend(.12 + .42 * k, 0, .25 - .35 * k, keep=.5); up = path(n, (0, .20), (12, 0.), (60, 0.), (70, .10), (84, .34), (96, .34)); d = np.c_[np.full(n, -.10), .10 + .42 * k, np.full(n, -1.)]; p = np.array([-.12, -.32, 1.62]) * (1 - k[:, None]) + np.array([-.16, -.34, 1.18]) * k[:, None] + np.c_[np.zeros((n, 2)), up * .3]; stick(c, "R Hold", "R", "L", p, d, .32, RP, LP); return look_at(c, np.array([0, -5., 1.0]), .6)
def load_unload(sk):
    """takes a sack from the ground, turns, and puts it on a cart or a boat on the left; then the next"""
    n = 135; low = path(n, (0, .0), (18, 1.), (28, 1.), (52, .1), (76, .25), (90, .0)); tw = path(n, (0, 0.), (30, 0.), (52, .35), (72, .75), (84, .75), (110, 0)); c = stance(sk, n, (.24, -.12, .35), (-.18, .10, -.2), low=.05); lean(c, .55 * low, np.c_[.05 * tw, .10 * low, -.26 * low]); c.bend(.12 + .55 * low, 0, tw * .9, keep=.3); o = path(n, (0, 0, -.36, .75), (18, 0, -.46, .24), (27, 0, -.46, .24), (46, .05, -.34, .86), (60, .24, -.34, .98), (74, .46, -.26, .92), (84, .46, -.26, .90), (98, .28, -.32, .98), (116, .05, -.36, .92)); yw = path(n, (0, 0.), (40, 0.), (74, .9), (86, .9), (112, 0.)); g = yaw(yw); c.hold("L Hold", g, o); free = path(n, (0, .10), (16, .05), (22, 0.), (80, 0.), (90, .08), (110, .10))
    for s, m in (("L", 1), ("R", -1)): c.lay(s, o + g.apply(np.c_[(.235 + free) * m, np.zeros(n), np.full(n, -.03)]), g.apply([-.15 * m, -.9, -.2]), g.apply([-1. * m, 0, .30]), pole=[.8 * m, .4, -.4], curl=.35)
    return look_at(c, o, .5)


# ---- workshop
def bellows(sk):
    n = 66; k = .5 - .5 * wave(n, 1, .25); c = on_stool(sk, n, .16); c.bend(.26 - .26 * k, 0, -.10 + .15 * k, keep=.6); p = np.c_[np.full(n, -.14), -.62 + .34 * k, np.full(n, .72)]; stick(c, "R Hold", "R", "L", p + [-.05, 0, 0], [1., 0, 0], .15, RP, LP, [0, -1., 0]); return look_at(c, np.array([.3, -.9, .7]), .5)
def saw(sk):
    n = 36; k = .5 - .5 * wave(n, 1, .25); c = stance(sk, n, (.20, -.24, .1), (-.16, .24, -.5), low=.08); c.bend(.46 + .10 * k, 0, -.10 - .18 * k, keep=.4); d = np.array([.10, -.88, -.42]); one(c, "R", np.array([-.13, -.24, .88]) + unit(d) * (.26 * k[:, None]), d, RP); c.lay("L", np.array([.15, -.46, .665]), [-.4, -.9, 0], -UP, pole=LP, curl=.3); return look_at(c, np.array([-.05, -.7, .62]), .6)
def plane(sk):
    n = 54; k = path(n, (0, 0.), (6, .03), (26, 1.), (32, 1.), (48, 0.)); c = stance(sk, n, (.17, -.26, .1), (-.17, .28, -.5), low=.09); lean(c, 0, np.c_[np.zeros(n), .06 - .16 * k, np.zeros(n)]); c.bend(.34 + .30 * k, keep=.4); o = np.c_[np.zeros(n), -.30 - .42 * k, .815 + .018 * path(n, (0, 0.), (30, 0.), (40, 1.), (50, 0.))]; c.hold("R Hold", yaw(np.zeros(n)), o)
    for s, m in (("L", 1), ("R", -1)): c.grip(s, o + [.075 * m, .06, .05], [-.95 * m, -.25, .1], pole=[.8 * m, .45, -.4], curl=.8)
    return look_at(c, np.array([0, -.7, .78]), .6)
def adze(sk):
    """short blows along a beam on the ground"""
    n = 40; k = path(n, (0, 0.), (4, .08), (22, 1.), (27, .95), (35, 0.)); c = low_work(sk, n, .34, .50); c.bend(-.12 * k, keep=.4); p = np.array([-.03, -.36, .56]) * (1 - k[:, None]) + np.array([-.08, -.42, .88]) * k[:, None]; an = -1.05 + 1.55 * k; stick(c, "R Hold", "L", "R", p, np.c_[.04 * np.ones(n), -np.cos(an), np.sin(an)], .17, LP, RP); return look_at(c, np.array([0, -.6, .2]), .5)
def lay_brick(sk):
    """mortar with the trowel, a brick on it, two taps"""
    n = 165; c = stance(sk, n, (.19, -.12, .2), (-.19, .12, -.3), low=.08, tip=.12, back=.05); top = .62; c.bend(.40 + .08 * wave(n, 1, .1), 0, path(n, (0, -.2), (50, 0.), (90, .15), (130, 0.)), keep=.35); r = path(n, (0, -.38, -.34, top + .16), (14, -.40, -.38, top + .08), (28, -.20, -.44, top + .16), (40, -.10, -.50, top + .09), (54, .10, -.50, top + .09), (66, -.16, -.44, top + .15), (96, -.18, -.42, top + .20), (104, -.02, -.48, top + .17), (112, -.04, -.46, top + .24), (120, -.02, -.48, top + .17), (134, -.20, -.40, top + .22)); one(c, "R", r, path(n, (0, .1, -.8, -.5), (14, .0, -.7, -.7), (40, .7, -.7, -.05), (56, .7, -.7, -.05), (100, .5, -.8, .1), (134, .2, -.9, 0)), RP); l = path(n, (0, .38, -.30, top + .12), (60, .36, -.32, top + .14), (84, .04, -.50, top + .13), (92, .03, -.50, top + .095), (126, .06, -.49, top + .10), (140, .30, -.34, top + .16)); c.lay("L", l + [.0, .0, .045], [-.5, -.85, 0], [0, 0, -1.], pole=LP, curl=.55); c.hold("L Hold", yaw(np.zeros(n)), l); return look_at(c, np.array([0, -.52, top]), .6)
def dye_stir(sk):
    n = 75; a = 2 * np.pi * np.arange(n) / n; c = stance(sk, n, (.18, -.14, .1), (-.18, .14, -.3), low=.05); lean(c, 0, np.c_[.03 * np.cos(a), .04 * np.sin(a), np.zeros(n)]); c.bend(.24 - .08 * np.sin(a), 0, .10 * np.cos(a), keep=.5); low = np.c_[.20 * np.cos(a), -.72 + .18 * np.sin(a), np.full(n, .45)]; p = np.c_[.07 * np.cos(a), -.34 + .07 * np.sin(a), np.full(n, 1.30)]; stick(c, "R Hold", "L", "R", p, low - p, .28, LP, RP); return look_at(c, np.array([0, -.72, .75]), .6)


# ---- watch, music, worship
def guard_stand(sk):
    n = 180; c = held_still(sk, n, "m_idle_neutral_02"); c.bend(-.03); c.turn("Head", yaw(.30 * path(n, (0, 0.), (40, 0.), (60, 1.), (85, 1.), (105, -.8), (135, -.8), (155, 0.)))); one(c, "R", np.array([-.30, -.17, 1.16]) * [1, 1, sk.hip / SK["M"].hip], [0, .01, 1.], [-.7, .5, -.6]); return c
def beat_drum(sk):
    n = 40; c = stance(sk, n, (.20, -.06, .2), (-.20, .06, -.3), low=.04); top = .92; c.bend(.16 + .03 * wave(n, 2), 0, .12 * wave(n), keep=.7)
    for s, m, o in (("R", -1, 0), ("L", 1, 20)): f = lambda *K: path(n, *[((k_[0] + o) % n, *k_[1:]) for k_ in K]); k = f((0, 0.), (3, .25), (16, 1.), (22, 1.), (30, 0.), (32, .12), (35, .05)); an = -.28 + 1.35 * k; d = np.c_[np.full(n, -.42 * m), -np.cos(an), np.sin(an)]; one(c, s, np.array([.20 * m, -.33, top + .10]) * (1 - k[:, None]) + np.array([.26 * m, -.30, top + .36]) * k[:, None], d, [.8 * m, .3, -.6])
    return look_at(c, np.array([0, -.6, top]), .4)
def strike_gong(sk):
    n = 75; c = held_still(sk, n); z = c.x("Spine2")[0, 2]; k = path(n, (0, 0.), (4, .3), (30, .35), (48, 1.), (58, .95), (69, 0.)); c.bend(.02, 0, .12 - .26 * k, keep=.7); o = np.array([.12, -.42, z + .17]); c.grip("L", o, [0, -1., .1], pole=LP, curl=.95); sw = .10 * np.exp(-np.arange(n) / 25.) * np.sin(np.arange(n) * .55); c.hold("L Hold", R.from_rotvec(np.c_[np.zeros(n), sw, np.zeros(n)]), o); a = 1.9 * k; d = np.c_[np.cos(a) * .9, -.35 * np.ones(n), np.sin(a) * .6]; hit = o + [-.045, 0, -.25]; p0 = hit - unit(np.array([.9, -.35, 0.])) * .24; one(c, "R", p0 * (1 - k[:, None]) + np.array([-.46, -.16, z - .10]) * k[:, None], d, RP); return c
def kneel_pray(sk):
    """on the knees, hands together, then the forehead down to the hands on the ground"""
    n = 210; k = path(n, (0, 0.), (50, 0.), (95, 1.), (125, 1.), (175, 0.)); c = on_heels(sk, n, .04); lean(c, .75 * k, np.c_[np.zeros(n), -.02 * k, .10 * k]); c.bend(.95 * k, keep=.12); mid = c.x("Spine2") * [1, 1, 0] + np.c_[np.zeros(n), np.full(n, -.27), c.x("Spine2")[:, 2] + .02]
    for s, m in (("L", 1), ("R", -1)):
        q = np.clip(k * 1.25, 0, 1)[:, None]; g = lambda f, p: (lambda f, y: frame(*(np.repeat(v[None], n, 0) for v in (f, y, np.cross(f, y)))))(unit(np.array(f)), unit(-np.array(p) + unit(np.array(f)) * (np.array(p) @ unit(np.array(f))))); G = turn_to(g([-.17 * m, -.30, 1.], [-1. * m, 0, 0.]), g([-.15 * m, -1., 0.], [0, 0, -1.]), smooth(q[:, 0])); p = (mid + [-.006 * m, 0, 0]) * (1 - q) + np.array([.13 * m, -.72, .035]) * q; c.limb(s, True, p - G.apply(PALM), np.tile([.7 * m, .3, -.6], (n, 1)), G); c.fingers(s, .10)
    return c
def offer_incense(sk):
    """three bows with burning sticks before the forehead"""
    n = 240; b = sum(path(n, (f - 24, 0.), (f, 1.), (f + 8, 1.), (f + 30, 0.), ((f + 100) % n, 0.)) for f in (50, 110, 170)); c = held_still(sk, n); lean(c, .30 * b, np.c_[np.zeros(n), .09 * b, np.zeros(n)]); c.bend(.42 * b, keep=.05); T = c.g("Spine2") * sk.restR[IX["Spine2"]].inv(); o = c.x("Spine2") + T.apply([0, -.34, .16]); d = T.apply(unit(np.array([0, -.25, 1.])))
    c.grip("L", o + T.apply([.02, 0, 0]), d, pole=T.apply([.8, .1, -.7]), curl=.75); c.grip("R", o + T.apply([-.02, -.01, -.03]), d, pole=T.apply([-.8, .1, -.7]), curl=.75); return c.hold("R Hold", upright(d), o)
def bow_deep(sk):
    """hands together, down to a right angle, and up again, once"""
    n = 120; t = np.arange(n); up = bump(t, 6, 92, 20); b = bump(t, 28, 74, 24); c = held_still(sk, n, loop=False); a = {s: (c.palm(s).copy(), c.g(f"{s} Hand")) for s in "LR"}; lean(c, .72 * b, np.c_[np.zeros(n), .17 * b, -.01 * b]); c.bend(.55 * b, keep=.08); T = c.g("Spine2") * sk.restR[IX["Spine2"]].inv(); mid = c.x("Spine2") + T.apply([0, -.36, .02])
    for s, m in (("L", 1), ("R", -1)): f, q = unit(np.array([-.80 * m, -.25, .55])), unit(np.array([-.15 * m, 1., .15])); y = unit(-q + f * (q @ f)); g = T * frame(*(np.repeat(v[None], n, 0) for v in (f, y, np.cross(f, y)))); g = turn_to(a[s][1], g, up); p = a[s][0] * (1 - up[:, None]) + (mid + T.apply([.012 * m, -.030 if s == "L" else .012, 0])) * up[:, None] + np.sin(np.pi * up)[:, None] * [.05 * m, -.06, 0]; c.limb(s, True, p - g.apply(PALM), T.apply(np.tile([.7 * m, .25, -.7], (n, 1))), g); c.fingers(s, (.55 if s == "L" else .95) * up + .25 * (1 - up))
    return c


DESK = dict(write=write, write_stool=write_stool, read_aloud=read_aloud, count_rods=count_rods, weigh=weigh, spin=spin, weave=weave, sew=sew, mould_clay=mould_clay, nurse_child=nurse_child, teach=teach, feed_hens=feed_hens, winnow=winnow)
FIELD = dict(sow=sow, plant_rice=plant_rice, reap=reap, thresh=thresh, pound_grain=pound_grain, ram_earth=ram_earth, turn_mill=turn_mill, ride_horse=ride_horse, fish_rod=fish_rod, cast_net=cast_net, haul_net=haul_net, scull_boat=scull_boat, pole_boat=pole_boat, load_unload=load_unload)
SHOP = dict(bellows=bellows, saw=saw, plane=plane, adze=adze, lay_brick=lay_brick, dye_stir=dye_stir, guard_stand=guard_stand, beat_drum=beat_drum, strike_gong=strike_gong, kneel_pray=kneel_pray, offer_incense=offer_incense, bow_deep=bow_deep)
WORK = CHANGES | DESK | FIELD | SHOP
FIXED = {*CHANGES, "write", "write_stool", "read_aloud", "count_rods", "spin", "weave", "sew", "mould_clay", "nurse_child", "ride_horse", "fish_rod", "bellows", "kneel_pray", "offer_incense", "bow_deep"}      # nobody here gets up to reach something
FIXED_REACH = {"write", "write_stool", "read_aloud", "count_rods", "spin", "weave", "sew", "mould_clay", "fish_rod", "bellows"}
SEAT = dict(write=0., write_stool=STOOL, read_aloud=STOOL, count_rods=0., spin=STOOL, weave=STOOL, sew=STOOL, mould_clay=.30, nurse_child=STOOL, ride_horse=1.35, fish_rod=STEP + .10, bellows=STOOL, kneel_pray=0.)
TOOLS = dict(write=["brush"], write_stool=["brush"], read_aloud=["slips"], weigh=["steelyard"], sew=["sewing", "needle"], nurse_child=["baby"], teach=["roll"], feed_hens=["seeds"], winnow=["tray"], sow=["seeds"], plant_rice=["seedlings", "sprig"], reap=["sickle"], thresh=["sheaf"], pound_grain=["pestle"], ram_earth=["rammer"], turn_mill=["millstick"], ride_horse=["reins"], fish_rod=["fishrod"], cast_net=["castnet"], haul_net=["rope"], scull_boat=["oar"], pole_boat=["bargepole"], load_unload=["sackload"], bellows=["bellowbar"], saw=["handsaw"], plane=["plane"], adze=["adze"], lay_brick=["trowel", "onebrick"], dye_stir=["stirrer"], guard_stand=["spear"], beat_drum=["drumstick", "drumstick_l"], strike_gong=["gong", "gongstick"], offer_incense=["incense"])
STAGE = dict(write="lowdesk", write_stool="desk", read_aloud="stool", count_rods="counting", spin="wheel", weave="loom", sew="stool", mould_clay="potter", nurse_child="stool", plant_rice="paddy", reap="crop", thresh="board", pound_grain="mortar", ram_earth="ramming", turn_mill="mill", fish_rod="bank", load_unload="unload", bellows="blower", saw="trestle", plane="bench", adze="beam", lay_brick="brickwork", dye_stir="vat", beat_drum="drum", kneel_pray="mat", offer_incense="burner")
SHOWN = dict(cast_net=[[0, .29], [.92, 1]], load_unload=[[.155, .62]])
