"""The tools for making movements: a clip is a set of turns of 35 recorded bones in the person's space, the way of the hips, and the ground under the person.

Everything is worked on many frames at once with numpy. Space as in ../people/skeleton.py: metres, z up, looking along -y, left hand at +x.
"""
import json, os
import numpy as np
from scipy.ndimage import gaussian_filter1d, maximum_filter1d
from scipy.spatial.transform import Rotation as R

HERE = os.path.dirname(os.path.abspath(__file__)); S = json.load(open(HERE + "/../people/skeleton.json")); NAMES, PAR = S["names"], S["par"]; IX = {k: i for i, k in enumerate(NAMES)}; NB = 35      # the bones that recordings know
RBF, CMUF = os.environ.get("RBF", "rb"), os.environ.get("CMU", "CMU"); FPS = 30
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
dot = lambda a, b: (a * b).sum(-1, keepdims=True)
smooth = lambda k: (lambda k: k * k * (3 - 2 * k))(np.clip(k, 0, 1))
rot = lambda axis, a: R.from_rotvec(np.asarray(axis, float) * np.atleast_1d(np.asarray(a, float))[:, None])      # turns round one axis; a: radians, one for each frame
yaw = lambda a: R.from_rotvec(np.multiply.outer(np.atleast_1d(np.asarray(a, float)), [0., 0., 1.]))      # turns to the left
frame = lambda x, y, z: R.from_matrix(np.stack([x, y, z], -1))


class Skel:
    """one set of lengths: M or F"""
    def __init__(s, sex): d = S[sex]; s.sex = sex; s.off, s.rest, s.at = (np.array(d[k], float) for k in ("off", "rest", "at")); s.restR = R.from_quat(s.rest); s.hip = s.at[0, 2]; s.leg = np.linalg.norm(s.off[IX["L Calf"]]) + np.linalg.norm(s.off[IX["L Foot"]])
SK = {k: Skel(k) for k in "MF"}


def spin(q, n):                                                                    # smallest turn from a to b, for rows of vectors
    a, b = unit(q), unit(n); c = np.cross(a, b); w = 1 + dot(a, b); bad = w[:, 0] < 1e-6; c[bad] = [1, 0, 0]; return R.from_quat(np.concatenate([c, w], 1))


def slerp(a, b, k):
    """turns a to b, k from 0 to 1, for any shape [..., 4]"""
    k = np.asarray(k, float); d = (a * b).sum(-1, keepdims=True); b = np.where(d < 0, -b, b); d = np.clip(abs(d), 0, 1); th = np.arccos(d); s = np.sin(th); k = k.reshape(k.shape + (1,) * (a.ndim - k.ndim)); wa = np.where(s < 1e-4, 1 - k, np.sin((1 - k) * th) / np.maximum(s, 1e-9)); wb = np.where(s < 1e-4, k, np.sin(k * th) / np.maximum(s, 1e-9)); return unit(wa * a + wb * b)


class Clip:
    """L: turns from bone to parent [F, 35, xyzw] (the hips': in the person's space); P: the hips; way: the ground under the person [x, y, turn]"""
    def __init__(c, sk, L, P, way=None, loop=False): c.sk, c.L, c.P, c.loop = sk, np.array(L, float), np.array(P, float), loop; c.way = np.zeros((len(P), 3)) if way is None else np.array(way, float); c.held = {}; c.asked = {}; c.stride = np.zeros(2)
    def __len__(c): return len(c.P)
    def copy(c): d = Clip(c.sk, c.L, c.P, c.way, c.loop); d.held = {k: (a.copy(), b.copy()) for k, (a, b) in c.held.items()}; d.stride = c.stride.copy(); return d.solve()
    def cut(c, a, b): return c.pick(np.arange(a, b))
    def pick(c, f):                                                                # moments, also between two frames
        f = np.asarray(f, float); i = np.clip(np.floor(f).astype(int), 0, len(c) - 1); j = np.minimum(i + 1, len(c) - 1); k = f - i; m = lambda a: a[i] + (a[j] - a[i]) * k.reshape((-1,) + (1,) * (a.ndim - 1)); d = Clip(c.sk, slerp(c.L[i], c.L[j], k), m(c.P), m(c.way), c.loop); d.held = {n: (slerp(q[i], q[j], k), m(x)) for n, (q, x) in c.held.items()}; d.stride = c.stride.copy(); return d.solve()
    def speed(c, k): n = max(2, int(round(len(c) / k))); return c.pick(np.linspace(0, len(c) - 1, n))
    # ---- where everything is
    def solve(c):
        G = [None] * NB; X = np.zeros((len(c), NB, 3))
        for b in range(NB):
            p = PAR[b]
            if p < 0: G[b] = R.from_quat(c.L[:, b]); X[:, b] = c.P
            else: G[b] = G[p] * R.from_quat(c.L[:, b]); X[:, b] = X[:, p] + G[p].apply(c.sk.off[b])
        c.G, c.X = G, X; return c
    def x(c, k): return c.X[:, IX[k]]
    def g(c, k): return c.G[IX[k]]
    def set(c, k, g):                                                              # one bone gets a turn in the person's space; what hangs on it comes along
        b = IX[k]; p = PAR[b]; c.L[:, b] = (c.G[p].inv() * g).as_quat() if p >= 0 else g.as_quat()
    def turn(c, k, by): c.set(k, by * c.g(k)); return c.solve()
    def bend(c, forward=0, side=0, twist=0, over=("Spine", "Spine1", "Spine2"), keep=0.):
        """the back bends, in radians spread over its bones, in the direction the hips look; keep: how much the head stays as it was"""
        F = {s: (c.x(f"{s} Foot").copy(), c.g(f"{s} Foot"), c.knee(s)) for s in "LR"} if "Spine" in over else {}; n = len(over); h = c.g("Head"); y = c.facing(); f = np.c_[-y[:, 1], y[:, 0], np.zeros(len(c))]                 # f: to the left
        one = lambda v: np.broadcast_to(np.asarray(v, float), (len(c),))[:, None] / n; by = R.from_rotvec(f * one(forward)) * R.from_rotvec(y * one(side)) * R.from_rotvec([0, 0, 1] * one(twist))
        for k in over: c.turn(k, by)
        for s, (x, g, k) in F.items(): c.limb(s, False, x, k, g)                     # the thighs hang on the lowest bone of the back; the feet stay
        if keep: c.set("Head", R.from_quat(slerp(c.g("Head").as_quat(), h.as_quat(), np.full(len(c), keep)))); c.solve()
        return c
    def facing(c): v = (c.g("Pelvis") * c.sk.restR[0].inv()).apply([0, -1, 0]); v[:, 2] = 0; return unit(v)
    # ---- legs and arms go where they are told
    def limb(c, s, arm, goal, pole, end=None, soft=None):
        """goal: the wrist or ankle; pole: the way the elbow or knee points; end: turn of the hand or foot (else it stays)"""
        up, low, tip = (f"{s} UpperArm", f"{s} Forearm", f"{s} Hand") if arm else (f"{s} Thigh", f"{s} Calf", f"{s} Foot"); A = c.x(up); l1, l2 = (np.linalg.norm(c.sk.off[IX[k]]) for k in (low, tip)); e = c.g(tip) if end is None else end; soft = (.012 if arm else .003) if soft is None else soft; v = goal - A; d = np.linalg.norm(v, axis=1); full = l1 + l2; t = unit(v)
        a = full - soft; far = d > a - soft; d = np.where(far, a - soft * np.exp(-np.clip((d - a + soft) / soft, 0, 50)), d); d = np.maximum(d, abs(l1 - l2) + .03); side = pole - t * dot(pole, t); side = unit(side); u = (l1 * l1 - l2 * l2 + d * d) / (2 * d); h = np.sqrt(np.maximum(l1 * l1 - u * u, 0)); B = A + t * u[:, None] + side * h[:, None]; C = A + t * d[:, None]
        sign = HINGE[arm]; z = sign * unit(np.cross(t, side)); X1, X2 = unit(B - A), unit(C - B); g1, g2 = frame(X1, np.cross(z, X1), z), frame(X2, np.cross(z, X2), z)
        c.set(up, g1); c.solve(); c.set(low, g2); c.solve()
        if arm:                                                                    # half of the hand's roll is taken by the forearm, as in a real arm
            r = g2.inv() * e * c.sk.wrist[s].inv(); q = r.as_quat(); a = 2 * np.arctan2(q[:, 0], q[:, 3]); a = np.unwrap((a + np.pi) % (2 * np.pi) - np.pi); a -= 2 * np.pi * np.round(np.median(a) / (2 * np.pi)); c.set(low, g2 * rot([1, 0, 0], np.clip(a, -2.6, 2.6) * .5)); c.solve()
        c.set(tip, e); return c.solve()
    def pole(c, s, arm):
        up, low, tip = (f"{s} UpperArm", f"{s} Forearm", f"{s} Hand") if arm else (f"{s} Thigh", f"{s} Calf", f"{s} Foot"); t = unit(c.x(tip) - c.x(up)); own = -HINGE[arm] * np.cross(t, c.g(up).apply([0, 0, 1])); b = c.x(low) - c.x(up); b = b - t * dot(b, t); w = smooth((np.linalg.norm(b, axis=1, keepdims=True) - .015) / .04); return unit(unit(b) * w + unit(own) * (1 - w))
    # ---- hands round things
    def fingers(c, s, curl, thumb=None, spread=0.):
        """curl: 0 flat, 1 a fist"""
        curl = np.broadcast_to(np.asarray(curl, float), (len(c),)); thumb = curl if thumb is None else np.broadcast_to(np.asarray(thumb, float), (len(c),)); r0 = lambda k: R.from_quat(c.sk.local[IX[k]])
        for f, (a, b) in {"1": (1.2, 1.5), "2": (1.35, 1.6)}.items(): c.L[:, IX[f"{s} Finger{f}"]] = (r0(f"{s} Finger{f}") * rot([0, 0, 1], -a * curl)).as_quat(); c.L[:, IX[f"{s} Finger{f}1"]] = (r0(f"{s} Finger{f}1") * rot([0, 0, 1], -b * curl)).as_quat()
        m = 1 if s == "L" else -1; c.L[:, IX[f"{s} Finger0"]] = (rot([0, 0, 1], -.55 * thumb) * rot([1, 0, 0], .5 * m * thumb) * r0(f"{s} Finger0")).as_quat(); c.L[:, IX[f"{s} Finger01"]] = (r0(f"{s} Finger01") * rot([0, 0, 1], -.6 * thumb)).as_quat(); return c.solve()
    def palm(c, s): return c.x(f"{s} Hand") + c.g(f"{s} Hand").apply(PALM)
    def grip(c, s, at, along, pole=None, curl=.93, free=.6, side=None, weight=None):
        """hand s closes round a bar: at: point on its middle, along: the way of the bar towards the thumb. free: how much the bar may lie across the palm. side: where the back of the hand looks, else as near to the arm's own way as it can"""
        n = len(c); at, along = np.broadcast_to(at, (n, 3)).copy(), unit(np.broadcast_to(along, (n, 3)).astype(float)); m = 1. if s == "L" else -1.; old = c.palm(s), c.g(f"{s} Hand"), c.copy(); pole = c.pole(s, True) if pole is None else np.broadcast_to(pole, (n, 3))
        wr = at - c.g(f"{s} Hand").apply(PALM)
        for _ in range(4):
            fore = unit(wr - c.x(f"{s} Forearm")) if _ else unit(at - c.x(f"{s} Forearm"))
            if side is not None: y = unit(np.broadcast_to(side, (n, 3)).astype(float)); y = unit(y - along * dot(y, along)); x = np.cross(-m * along, -y) * 1.; x = np.cross(y, -m * along)
            else: x = unit(fore - along * dot(fore, along))
            tilt = np.arcsin(np.clip(dot(fore, along), -1, 1)); tilt = np.clip(tilt * free, -.62, .62); x2 = unit(x * np.cos(tilt) + along * np.sin(tilt)); th = unit(along * np.cos(tilt) - x * np.sin(tilt)); z = -m * th; g = frame(x2, np.cross(z, x2), z); wr = at - g.apply(PALM); c.limb(s, True, wr, pole, g)
        c.asked[s] = lambda: c.grip(s, at, along, pole, curl, free, side), at; c.fingers(s, curl); return c
    def lay(c, s, at, fingers, palm, pole=None, curl=.15):
        """hand s lies on something: the middle of the palm at `at`, fingers pointing along `fingers`, the palm looking along `palm`"""
        n = len(c); f, p = (unit(np.broadcast_to(v, (n, 3)).astype(float)) for v in (fingers, palm)); y = unit(-p + f * dot(p, f)); g = frame(f, y, np.cross(f, y)); c.limb(s, True, np.broadcast_to(at, (n, 3)) - g.apply(PALM), c.pole(s, True) if pole is None else np.broadcast_to(pole, (n, 3)), g); c.asked[s] = lambda: c.lay(s, at, fingers, palm, pole, curl), np.broadcast_to(at, (n, 3)); return c.fingers(s, curl)
    def reach(c, most=.30, times=7):
        """where a hand was sent farther than its arm is long, the whole body goes there: hips forward and down over feet that stay, and the back bends. Hands are then put in their places again"""
        if not c.asked: return c
        mode = "wrap" if c.loop else "nearest"; foot = {s: (c.x(f"{s} Foot").copy(), c.g(f"{s} Foot"), c.pole(s, False)) for s in "LR"}; start = c.P.copy()
        def stand():                                                               # heel or ball rests on the ground, and the toes lie on it
            for s, (x, r, k) in foot.items():
                for _i in range(3): z = c.soles(s); low = np.minimum(z[:, 0, 2], z[:, 1, 2]); x[:, 2] -= low; c.limb(s, False, x, k, r)
                for _i in range(3): z = c.soles(s); v = z[:, 2] - z[:, 1]; a = np.arcsin(np.clip((z[:, 2, 2] - .004) / np.linalg.norm(v, axis=1), -.7, .7)); ax = unit(np.cross(v, [0, 0, 1.])); c.turn(f"{s} Toe0", R.from_rotvec(-ax * a[:, None]))
        stand()
        for _ in range(times):
            e = sum(at - c.palm(s) for s, (_f, at) in c.asked.items()); size = np.linalg.norm(e, axis=1)
            if size.max() < .012: break
            top = maximum_filter1d(size, 13, mode=mode); g = gaussian_filter1d(e, 5, axis=0, mode=mode); g = unit(g) * np.maximum(np.linalg.norm(g, axis=1), .8 * gaussian_filter1d(top, 4, mode=mode))[:, None]; f = c.facing(); c.bend(np.clip((g * f).sum(1) * 1.1 + np.maximum(0, -g[:, 2]) * 1.0, 0, .25), keep=.5); by = c.P + g * [.55, .55, .35] - start; l = np.linalg.norm(by, axis=1, keepdims=True); c.P = start + by * np.minimum(1, most / np.maximum(l, 1e-6)); c.solve()
            for s, (x, r, k) in foot.items(): c.limb(s, False, x, k, r)
            for do, _at in list(c.asked.values()): do()
        stand()
        for do, _at in list(c.asked.values()): do()
        return c
    def hold(c, sock, g, x):                                                       # a thing in a socket: its turn and its place, in the person's space
        n = len(c); c.held[sock] = ((g if len(g) == n else R.from_quat(np.repeat(g.as_quat(), n, 0))).as_quat(), np.broadcast_to(x, (n, 3)).copy()); return c
    # ---- feet
    def soles(c, s): f, t = c.g(f"{s} Foot"), c.g(f"{s} Toe0"); A, T = c.x(f"{s} Foot"), c.x(f"{s} Toe0"); return np.stack([A + f.apply(c.sk.sole[s][0]), A + f.apply(c.sk.sole[s][1]), T + t.apply(c.sk.sole[s][2])], 1)      # heel, ball, tip of the toes
    def plant(c, fast=.32, high=.05, world=None, legs="LR", sink=True, stay=False):
        """a foot that stands stays where it is. world: how the ground goes by under the person, per frame [x, y]. stay: the feet never leave the ground"""
        n = len(c); w = np.zeros((n, 3)) if world is None else np.c_[world, np.zeros(n)]; tile = 3 if c.loop else 1
        step = (w[-1] + (w[-1] - w[-2])) if c.loop and world is not None else np.zeros(3); goals = {}
        for s in legs:
            c.solve(); so = c.soles(s)[:, :2] + w[:, None]; Q = np.concatenate([so + step * i for i in range(tile)]); low = np.minimum(Q[:, 0, 2], Q[:, 1, 2]); k_ = 1 / (1 + np.exp((Q[:, 0, 2] - Q[:, 1, 2]) / .004)); dv = np.diff(Q, axis=0); kk = (k_[1:] + k_[:-1])[:, None] / 2; dv = dv[:, 0] * kk + dv[:, 1] * (1 - kk)      # how the point that carries the weight moves: heel, then ball
            dv = np.vstack([dv, dv[-1:]]); v = np.linalg.norm(gaussian_filter1d(dv, .8, axis=0)[:, :2], axis=1) * FPS; H = low; T = low
            on = (v < fast) & (H < np.quantile(H, .05) + high) if not stay else np.ones(len(T), bool); A = np.tile(c.x(f"{s} Foot"), (tile, 1)); D = np.zeros((len(T), 3)); K = []
            i = 0
            while i < len(T):
                if on[i]:
                    j = i
                    while j < len(T) and on[j]: j += 1
                    if j - i >= 4: m = np.vstack([np.zeros(3), np.cumsum(dv[i:j - 1], 0)]); D[i:j] = m.mean(0) - m if not (stay and c.loop) else np.tile(Q[i:j].mean(1).mean(0) - Q[i:j].mean(1), 1); K += list(range(i, j))
                    i = j
                else: i += 1
            if K: k = np.array(K); D = np.stack([np.interp(np.arange(len(T)), k, D[k, a]) for a in range(3)], 1)
            D[:, 2] = 0; D = gaussian_filter1d(D, .6, axis=0); a = (tile // 2) * n; good = np.zeros(len(T)); good[K] = 1; goals[s] = (A[a:a + n] + D[a:a + n], np.clip(gaussian_filter1d(good, 1.5), 0, 1)[a:a + n])
        c.contact = {s: k for s, (_, k) in goals.items()}
        for s, (goal, k) in goals.items():
            e = c.g(f"{s} Foot"); A = c.x(f"{s} Foot"); so = c.soles(s); z = (so[:, :2, 2] - A[:, 2:3]).min(1); tip = so[:, 2, 2] - A[:, 2]; g = goal.copy(); g[:, 2] = np.where(True, np.maximum(goal[:, 2], -z), 0) if sink else goal[:, 2]
            g[:, 2] = g[:, 2] * (1 - k) + np.minimum(g[:, 2], -z + (goal[:, 2] + z) * .25) * k; g[:, 2] = np.maximum(g[:, 2], -z); c.limb(s, False, g, c.knee(s), e)
            t = c.soles(s)[:, 2, 2]; up = np.clip(-t / .075, 0, .9); f = c.g(f"{s} Foot"); left = f.apply(c.sk.footleft[s]); c.turn(f"{s} Toe0", R.from_rotvec(-left * up[:, None]))      # toes bend instead of going into the ground
        return c
    def knee(c, s): f = c.g(f"{s} Foot").apply(c.sk.footfront[s]); p = unit(c.pole(s, False)); return unit(p + .15 * unit(f))
    def drop(c, by):                                                               # the hips go down or away, the feet stay
        by = np.broadcast_to(np.asarray(by, float), (len(c), 3)); G = {s: (c.x(f"{s} Foot").copy(), c.g(f"{s} Foot"), c.knee(s)) for s in "LR"}; c.P = c.P + by; c.solve()
        for s, (x, g, p) in G.items(): c.limb(s, False, x, p, g)
        return c
    def feet(c, goals):                                                            # goals: side -> (heel and ball on the floor around x, y; the way the foot points, radians to the left; height)
        for s, (x, y, a, *h) in goals.items():
            g = rot([0, 0, 1], np.full(len(c), a)) * R.from_quat(np.repeat(c.sk.flat[s].as_quat()[None], len(c), 0)); g = R.from_quat(g.as_quat().reshape(-1, 4)); p = np.c_[np.full(len(c), x), np.full(len(c), y), np.full(len(c), c.sk.ankle + (h[0] if h else 0))]; c.limb(s, False, p, unit(rot([0, 0, 1], np.full(len(c), a)).apply([0, -1, .35])), g)
        return c
    # ---- time
    def away(c, k=1.): d = np.linspace(0, 1, len(c))[:, None] * (c.P[-1] - c.P[0]); d[:, 2] = 0; c.P -= d * k; return c
    def round(c, over=10):
        """a piece whose first `over` frames lead up to the start: the end is mixed into them, so that it goes round without a jump"""
        n = len(c) - over; w = smooth((np.arange(over) + 1) / (over + 1)); o = c.cut(over, over + n); o.L[-over:] = slerp(c.L[n:n + over], c.L[:over], w); o.P[-over:] = c.P[n:n + over] * (1 - w[:, None]) + c.P[:over] * w[:, None]
        for k, (q, x) in c.held.items(): Q, Y = q[over:].copy(), x[over:].copy(); Q[-over:] = slerp(q[n:n + over], q[:over], w); Y[-over:] = x[n:n + over] * (1 - w[:, None]) + x[:over] * w[:, None]; o.held[k] = (Q, Y)
        o.loop = True; return o.solve()
    def seam(c, lo, hi, over=10, inside=None):
        """finds the piece, lo to hi frames long, whose end is most like its beginning"""
        m = Clip(SK["M"], c.L, c.P).solve(); X = m.X[:, :14] - m.P[:, None] * [1, 1, 0]; X[..., 2] -= m.P[:, None, 2].mean(); V = np.gradient(X, axis=0) * 6; Y = np.concatenate([X, V], 1).reshape(len(c), -1); a0, z0 = inside or (0, len(c)); best = (1e9, 0, 0)
        for a in range(max(a0, over), z0 - lo, 2):
            z = np.arange(a + lo, min(a + hi, z0), 2)
            if len(z): d = ((Y[z] - Y[a]) ** 2).sum(1); i = d.argmin(); best = min(best, (d[i], a, z[i]))
        _, a, z = best; return c.cut(a - over, z).round(over), best


for k, s in SK.items():
    p = np.array(PAR); s.local = np.array([(s.restR[p[b]].inv() * s.restR[b]).as_quat() if p[b] >= 0 else s.rest[b] for b in range(len(NAMES))]); s.wrist = {a: R.from_quat(s.local[IX[f"{a} Hand"]]) for a in "LR"}; s.sole, s.flat, s.footleft, s.footfront = {}, {}, {}, {}; s.ankle = s.at[IX["L Foot"], 2]
    for a in "LR":
        f, t = IX[f"{a} Foot"], IX[f"{a} Toe0"]; A, T = s.at[f], s.at[t]; d = unit((T - A) * [1, 1, 0]); s.sole[a] = [s.restR[f].inv().apply([*(A - d * .055)[:2], 0] - A), s.restR[f].inv().apply([*(T + d * .0)[:2], 0] - A), s.restR[t].inv().apply([*(T + d * .07)[:2], 0] - T)]
        s.flat[a] = R.from_rotvec([0, 0, -np.arctan2(d[0], -d[1])]) * s.restR[f]; s.footleft[a] = s.restR[f].inv().apply([-d[1], d[0], 0]); s.footfront[a] = s.restR[f].inv().apply(d)
PALM = np.array([.082, -.030, 0.]); HINGE = {}
for arm, (a, b, c_, front) in {True: ("L UpperArm", "L Forearm", "L Hand", [0, 1, 0]), False: ("L Thigh", "L Calf", "L Foot", [0, -1, 0])}.items():      # on which side of the bone's own z the joint bends
    s = SK["M"]; t = unit(s.at[IX[c_]] - s.at[IX[a]]); HINGE[arm] = float(np.sign(np.dot(np.cross(t, front), s.restR[IX[a]].apply([0, 0, 1]))))


# ---- recordings
def rocketbox(name, sk):
    d = np.load(f"{RBF}/{name}.npz"); G = d["q"].astype(float); n = len(G); L = np.repeat(sk.local[None, :NB], n, 0)
    for b in range(NB):
        if d["has"][b]: L[:, b] = (R.from_quat(G[:, PAR[b]]).inv() * R.from_quat(G[:, b])).as_quat() if PAR[b] >= 0 else G[:, b]
    p = d["p"].astype(float); src = SK["F" if name[0] == "f" else "M"].hip; c = Clip(sk, L, p * sk.hip / src); return c.solve()


FOLLOWS = {"Pelvis": "Hips", "Spine": "LowerBack", "Spine1": "Spine", "Spine2": "Spine1", "Neck": "Neck1", "Head": "Head", **{f"{a} {b}": s + c for a, s in (("L", "Left"), ("R", "Right")) for b, c in (("Clavicle", "Shoulder"), ("UpperArm", "Arm"), ("Forearm", "ForeArm"), ("Hand", "Hand"), ("Thigh", "UpLeg"), ("Calf", "Leg"), ("Foot", "Foot"), ("Toe0", "ToeBase"))}}
LIMBS = {f"{a} {b}": f"{a} {c}" for a in "LR" for b, c in (("UpperArm", "Forearm"), ("Forearm", "Hand"), ("Thigh", "Calf"), ("Calf", "Foot"))}
_bvh = {}
def cmu(name, sk, a=0, z=None, face=True):
    """a CMU recording on our bones, 30 a second, frames a to z; looks along -y in its first frame"""
    from bvh import read
    if name not in _bvh: _bvh[name] = read(f"{CMUF}/data/{int(name.split('_')[0]):03d}/{name}.bvh")
    bn, bp, BG, BX = _bvh[name]; ix = lambda k: bn.index(FOLLOWS[k]); turn = R.from_matrix([[1, 0, 0], [0, 0, -1], [0, 1, 0]]); size = sk.leg / (np.linalg.norm(BX[0, ix("L Calf")] - BX[0, ix("L Thigh")]) + np.linalg.norm(BX[0, ix("L Foot")] - BX[0, ix("L Calf")])); z = len(BG) if z is None else min(z, len(BG)); f = np.arange(max(1, a), z); n = len(f); L = np.repeat(sk.local[None, :NB], n, 0); G = [None] * NB; bow = {}
    for k in FOLLOWS:                                                              # both stand as a T in the first frame
        r0 = sk.restR[IX[k]]
        if k in LIMBS: v = sk.at[IX[LIMBS[k]]] - sk.at[IX[k]]; w = turn.apply(BX[0, ix(LIMBS[k])] - BX[0, ix(k)]); bow[k] = R.align_vectors([unit(w)], [unit(v)])[0]; r0 = bow[k] * r0
        elif k.endswith("Hand"): r0 = bow[k[0] + " Forearm"] * r0
        G[IX[k]] = turn * R.from_quat(BG[f, ix(k)]) * R.from_quat(BG[0, ix(k)]).inv() * turn.inv() * r0
    for b in range(NB):
        if G[b] is not None: L[:, b] = (G[PAR[b]].inv() * G[b]).as_quat() if PAR[b] >= 0 else G[b].as_quat()
    c = Clip(sk, L, turn.apply(BX[f, 0]) * size).solve()
    for s in "LR":                                                                 # elbows and knees bend like hinges
        for arm in (True, False):
            k = f"{s} Hand" if arm else f"{s} Foot"; up, low = (f"{s} UpperArm", f"{s} Forearm") if arm else (f"{s} Thigh", f"{s} Calf"); t = unit(c.x(k) - c.x(up)); bent = c.x(low) - c.x(up); bent = bent - t * dot(bent, t); far = np.linalg.norm(bent, axis=1, keepdims=True); own = unit(c.pole(s, arm)); w = smooth((far - .02) / .05); p = unit(unit(bent) * w + own * (1 - w)); c.limb(s, arm, c.x(k).copy(), gaussian_filter1d(p, 1, axis=0), c.g(k))
    if face: c.look()
    return c
def _look(c, at=0):                                                                # turns the whole recording so that the person looks along -y in frame `at`, with the hips over the middle
    v = c.facing()[at]; r = R.from_rotvec([0, 0, -np.arctan2(v[0], -v[1])]); c.L[:, 0] = (r * R.from_quat(c.L[:, 0])).as_quat(); c.P = r.apply(c.P - [*c.P[at][:2], 0]); return c.solve()
Clip.look = _look
def _floor(c): z = np.minimum(c.soles("L").min(1)[:, 2], c.soles("R").min(1)[:, 2]); c.P[:, 2] -= np.quantile(z, .1); return c.solve()
Clip.floor = _floor
def mirror(c):
    """left becomes right"""
    d = c.copy().solve(); flip = lambda q: q * [1, -1, -1, 1]; o = c.copy(); Gs = {}
    for b in range(NB):
        k = NAMES[b]; m = ("R" if k[0] == "L" else "L") + k[1:] if k[:2] in ("L ", "R ") else k; r0, r1 = c.sk.restR[IX[m]], c.sk.restR[b]; by = d.G[IX[m]] * r0.inv(); Gs[b] = R.from_quat(flip(by.as_quat())) * r1
    for b in range(NB): o.L[:, b] = (Gs[PAR[b]].inv() * Gs[b]).as_quat() if PAR[b] >= 0 else Gs[b].as_quat()
    o.P[:, 0] *= -1; o.way[:, [0, 2]] *= -1; o.held = {}; return o.solve()
