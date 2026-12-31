"""The other animals of the town: python beasts.py ROCKETBOX/Assets/Animals OUT_FOLDER [names]   (needs bpy)

Shapes, bones and pictures are from Microsoft Rocketbox (MIT). They come without movements; those are made here: hooves that stand still on the ground, legs that fold the right way, breathing, chewing, tail and ears.
Writes beasts.json (what there is), beast_NAME.bin.gz (three shapes, what the animal can wear, one row for each moment), beast_NAME.jpg and beast_NAME_n.jpg; made_beasts.npz for who rides (ride.py). Metres, z up, an animal stands at 0, 0 and looks along -y.
"""
import bpy, gzip, json, os, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from PIL import Image
from scipy.spatial.transform import Rotation as R
SRC, OUT = sys.argv[1:3]; ONLY = sys.argv[3:]; TAU = 2 * np.pi; FPS = 30
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9); dot = lambda a, b: (a * b).sum(-1, keepdims=True); smooth = lambda x: (lambda t: t * t * (3 - 2 * t))(np.clip(x, 0, 1)); rx = lambda a: R.from_rotvec(np.c_[a, np.zeros((len(a), 2))]); ry = lambda a: R.from_rotvec(np.c_[np.zeros(len(a)), a, np.zeros(len(a))]); rz = lambda a: R.from_rotvec(np.c_[np.zeros((len(a), 2)), a])
def spin(a, b): a, b = unit(a), unit(b); return R.from_quat(unit(np.concatenate([np.cross(a, b), 1 + dot(a, b)], -1)))
def slerp(a, b, k): d = (a * b).sum(-1, keepdims=True); b = np.where(d < 0, -b, b); return unit(a * (1 - k) + b * k)
# file, size, fineness of the three shapes, walk (metres in a round, seconds, share on the ground, footfall LH LF RH RF), trot, how far the tail hangs, which animals eat from the ground
WALK, PACE, TROT = (0, .25, .5, .75), (0, .12, .5, .62), (0, .5, .5, 0)
KINDS = dict(ox=("Bull_Brown_01", 1., (2, 1, 0), (1.30, 1.45, .66, WALK), None), cow=("Cow_Brown_01", .92, (2, 1, 0), (1.25, 1.4, .66, WALK), None), camel=("Camel_TwoHump_01", 1., (2, 1, 0), (1.95, 1.85, .64, PACE), None), donkey=("Donkey_Grey_01", .92, (2, 1, 0), (1.05, 1.0, .62, WALK), (1.45, .60, .46, TROT)),
             goat=("Goat_Brown_01", .85, (1, 0, 0), (.68, .74, .62, WALK), (.95, .42, .45, TROT)), sheep=("Sheep_White_01", .85, (1, 0, 0), (.62, .74, .62, WALK), (.85, .42, .45, TROT)), pig=("Pig_Pink_01", 1., (1, 0, 0), (.62, .80, .64, WALK), (.80, .42, .46, TROT)), dog=("Dog_Beagle_01", 1., (1, 0, 0), (.46, .56, .60, WALK), (.62, .34, .45, TROT)),
             hen=("Bird_Chicken_Brown_01", 1., (1, 0, 0), (.24, .62, .62, None), (.36, .36, .5, None)), rooster=("Bird_Rooster_Brown_01", 1., (1, 0, 0), (.27, .66, .62, None), (.40, .38, .5, None)), duck=("Bird_Duck_Female_01", 1., (1, 0, 0), (.17, .52, .62, None), (.26, .32, .5, None)), goose=("Bird_Goose_Grey_01", 1., (1, 0, 0), (.30, .74, .62, None), (.44, .42, .5, None)))
BLOB = b""
def put(a):
    global BLOB
    while len(BLOB) % 4: BLOB += b"\0"
    at = len(BLOB); BLOB += a.tobytes(); return [at, a.size]


class Beast:
    def __init__(s, k):
        s.k = k; f, s.size, s.fine, s.walk, s.trot = KINDS[k]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f"{SRC}/{f}/Export/{f}.fbx"); arm = next(o for o in bpy.data.objects if o.type == "ARMATURE"); s.mesh = next(o for o in bpy.data.objects if o.type == "MESH"); s.file = f
        short = lambda n: n.split(" ", 1)[1].replace("Xtra ", "").replace("mouth", "Mouth").replace("EarR", "Ear R"); s.bones = [short(b.name) for b in arm.data.bones]; s.ix = {b: i for i, b in enumerate(s.bones)}; s.par = [s.ix[short(b.parent.name)] if b.parent else -1 for b in arm.data.bones]; s.rest = np.array([(arm.matrix_world @ b.head_local)[:] for b in arm.data.bones]) * s.size; s.end = np.array([(arm.matrix_world @ b.tail_local)[:] for b in arm.data.bones]) * s.size
        for a in "LR": s.par[s.ix[f"{a} Clavicle"]] = s.ix.get("Spine2", s.ix["Spine"])                   # the shoulders hang on the back here, not on the neck
        s.bird = f.startswith("Bird"); s.mesh.data.calc_loop_triangles(); s.raw = s.shape(0); s.lie_ok = k in ("ox", "cow", "camel", "sheep", "goat", "dog", "donkey", "pig")
        P, W = s.raw["P"], s.raw["W"]; own = W.argmax(1); body = np.isin(own, [s.ix[b] for b in ("Spine", "Spine1", "Spine2", "Pelvis") if b in s.ix]); s.belly = P[body][:, 2].min(); head = np.isin(own, [s.ix[b] for b in ("Head", "Mouth") if b in s.ix]); s.muzzle = P[head][P[head][:, 1].argmin()]; s.skin = BVHTree.FromPolygons(P.tolist(), s.raw["T"].tolist())
    # ---- the shape, as fine as wanted
    def shape(s, level):
        o = s.mesh
        for m in list(o.modifiers): o.modifiers.remove(m)
        if level: m = o.modifiers.new("fine", "SUBSURF"); m.levels = m.render_levels = level; m.uv_smooth = "PRESERVE_BOUNDARIES"
        dg = bpy.context.evaluated_depsgraph_get(); dg.update(); e = o.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); names = [g.name.split(" ", 1)[1].replace("Xtra ", "").replace("mouth", "Mouth").replace("EarR", "Ear R") for g in o.vertex_groups]; M = np.array(o.matrix_world); V = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", V); V = (V.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]) * s.size; W = np.zeros((len(V), len(s.bones)))
        for v in me.vertices:
            for g in v.groups:
                if names[g.group] in s.ix: W[v.index, s.ix[names[g.group]]] += g.weight
        W /= np.maximum(W.sum(1, keepdims=True), 1e-9); L = np.zeros(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get("loops", L); vi = np.zeros(len(me.loops), int); me.loops.foreach_get("vertex_index", vi); uv = np.zeros(len(me.loops) * 2); me.uv_layers[0].data.foreach_get("uv", uv); uv = uv.reshape(-1, 2)
        n = np.zeros_like(V); T0 = vi[L].reshape(-1, 3); f = np.cross(V[T0[:, 1]] - V[T0[:, 0]], V[T0[:, 2]] - V[T0[:, 0]]); [np.add.at(n, T0[:, i], f) for i in range(3)]; n = unit(n)
        key = np.c_[vi, np.round(uv * 8192).astype(int)]; _, first, back = np.unique(key, axis=0, return_index=True, return_inverse=True); q = vi[first]; e.to_mesh_clear(); return dict(P=V[q], N=n[q], U=uv[first], W=W[q], T=back.ravel()[L].reshape(-1, 3))
    def pack(s, m, kind=0):
        W = m["W"]; I = np.argsort(-W, axis=1)[:, :4]; q = np.take_along_axis(W, I, 1); q = np.round(q / q.sum(1, keepdims=True) * 255).astype(int); q[:, 0] += 255 - q.sum(1); n = len(m["P"]); K = m.get("K", np.full(n, kind)); return dict(n=n, t=len(m["T"]), P=put(np.round(m["P"] * 8000).astype("<i2")), N=put(np.c_[np.round(m["N"] * 127), K].astype("i1")), U=put(np.round(m["U"] * 4096).astype("<i2")), I=put(I.astype("u1")), W=put(q.astype("u1")), T=put(m["T"].astype("<u4")))
    # ---- how it stands at every moment
    def still(s, n): s.n = n; s.E = {}; s.off = np.zeros((n, 3)); return np.arange(n) / n
    def add(s, b, r):
        if b in s.ix: s.E[b] = s.E[b] * r if b in s.E else r
    def fk(s, legs=None):                                                          # turns away from rest, and places
        D, X = [None] * len(s.bones), np.zeros((s.n, len(s.bones), 3)); one = R.from_quat(np.tile([0, 0, 0, 1.], (s.n, 1)))
        for b, name in enumerate(s.bones):
            if legs and name in legs: D[b], X[:, b] = legs[name]; continue
            p = s.par[b]; e = s.E.get(name, one)
            if p < 0: D[b], X[:, b] = e, s.rest[b] + s.off
            else: D[b], X[:, b] = D[p] * e, X[:, p] + D[p].apply(s.rest[b] - s.rest[p])
        return D, X
    def order(s): return s
    def leg(s, side, hind, T, hoof, r, legs, D, X, splay=0., up=None):
        """T: where the fetlock goes; hoof: how far the toe hangs (radians); r: how much of its length the lower leg keeps"""
        c = [f"{side} {b}" for b in (("Thigh", "Calf", "Foot", "Toe0", "Toe01") if hind else ("UpperArm", "Forearm", "Hand", "Finger0", "Finger01"))]; c = [b for b in c if b in s.ix]; q = [s.rest[s.ix[b]] for b in c]; S = X[:, s.ix[c[0]]]; y = np.array([0, 1., 0]); m = 1 if side == "L" else -1; way = (-y, y) if hind else (y, -y); l = [np.linalg.norm(q[i + 1] - q[i]) for i in range(3)]; far = np.linalg.norm(q[3] - q[1]) * r
        def two(A, C, a, b, pole): d = C - A; n = np.linalg.norm(d, axis=1); n2 = np.clip(n, abs(a - b) + 1e-3, a + b - 1e-4); t = unit(d); u = (a * a - b * b + n2 * n2) / (2 * n2); h = np.sqrt(np.maximum(a * a - u * u, 0)); p = np.broadcast_to(np.asarray(pole, float), A.shape); p = unit(p - t * dot(p, t)); return A + t * u[:, None] + p * h[:, None]
        if up is not None: B = S + up * l[0]
        else: B = two(S, T, l[0], far, way[0] + [m * splay, 0, 0])
        d = T - B; n = np.linalg.norm(d, axis=1, keepdims=True); T = B + d / n * np.minimum(n, l[1] + l[2] - 1e-4); C = two(B, T, l[1], l[2], way[1] + [m * splay, 0, 0]); g = rx(hoof); J = [S, B, C, T]
        for i in range(3): legs[c[i]] = (spin(np.broadcast_to(q[i + 1] - q[i], S.shape), J[i + 1] - J[i]), J[i])
        legs[c[3]] = (g, T)
        if len(c) > 4: legs[c[4]] = (g, T + g.apply(np.broadcast_to(q[4] - q[3], S.shape)))
        for extra in ("Toe1",):
            if f"{side} {extra}" in s.ix and hind: legs[f"{side} {extra}"] = (g, T + g.apply(np.broadcast_to(s.rest[s.ix[f"{side} {extra}"]] - q[3], S.shape)))
        return c
    def stand_legs(s, D, X, legs, where=None):
        for side in "LR":
            for hind in ((True,) if s.bird else (True, False)): f = s.ix[f"{side} {'Toe0' if hind else 'Finger0'}"]; s.leg(side, hind, np.tile(s.rest[f], (s.n, 1)), np.zeros(s.n), 1., legs, D, X)
    def tail(s, u, sway, k=1, lift=0.):
        t = [b for b in s.bones if b.startswith("Tail")]
        if not t: return
        a = s.rest[s.ix[t[0]]]; b = s.end[s.ix[t[-1]]]; d = b - a; now = np.arctan2(-d[2], d[1]); want = dict(dog=now, hen=now, rooster=now, duck=now, goose=now, pig=now, goat=now, sheep=now).get(s.k, 1.40); turn = (want - now) - lift; n = min(3, len(t))
        for i, b in enumerate(t):
            s.add(b, ry(sway * np.sin(TAU * (k * u - .13 * i)) / max(1, len(t)) * 2.2))
            if i < n: s.add(b, rx(np.full(s.n, -turn * (.55, .3, .15)[i] if n == 3 else -turn / n)))
    def ears(s, u, seed=0):
        for m, a in ((1, "Ear L"), (-1, "Ear R")): f = np.exp(-((u * 9 + m * 1.3 + seed) % 4.5 - 1.2) ** 2 * 9); s.add(a, rz(.35 * m * f) * rx(.12 * f))
    def neck(s, a, spread=(.42, .28, .16, .14)):                                   # the head goes down by a radians, spread over the neck
        for b, w in zip(("Neck", "Neck1", "Neck2", "Head"), spread): s.add(b, rx(np.asarray(a) * w))
    def graze(s, a):                                                               # the neck goes down from its root, the head hangs
        a = np.asarray(a, float); d = s.muzzle - s.rest[s.ix["Head"]]; hang = (1.25 if not s.bird else 1.05) - np.arctan2(-d[2], -d[1])
        for b, v in (("Neck", .62 * a), ("Neck1", .38 * a), ("Neck2", (hang - a) * .45), ("Head", (hang - a) * .55)): s.add(b, rx(v))
    def mouth_at(s): D, X = s.fk(); b = s.ix["Head"]; return X[:, b] + D[b].apply(np.broadcast_to(s.muzzle - s.rest[b], (s.n, 3)))
    # ---- what it does
    def stand(s, seconds=6., legs=True):
        u = s.still(int(seconds * FPS)); b = np.sin(TAU * 2 * u); s.off[:, 2] = .0015 * s.rest[0, 2] * b; s.add("Pelvis", ry(.012 * np.sin(TAU * u))); s.neck(.05 * np.sin(TAU * u) + .03 * np.sin(TAU * 3 * u + 1)); s.add("Neck1", rz(.10 * np.sin(TAU * u + .6))); s.add("Head", rz(.10 * np.sin(TAU * u))); s.add("Mouth", rx(.03 * np.maximum(0, np.sin(TAU * 6 * u)))) if s.k in ("ox", "cow", "camel", "sheep", "goat") else 0; s.tail(u, .22 if not s.bird else .05, 2); s.ears(u); return s.finish(True)
    def finish(s, loop, way=0., f=None):
        D, X = s.fk(); L = {}; (f or s.stand_legs)(D, X, L); D, X = s.fk(L); return dict(Q=np.stack([d.as_quat() for d in D], 1), X=X, loop=loop, seconds=s.n / FPS, stride=way)
    def low(s, z):                                                                 # by how much the neck has to bend for the mouth to come down to z
        s.still(1); a, b = 0., 2.6
        for _ in range(24): m = (a + b) / 2; s.E = {}; s.graze(np.array([m])); a, b = (m, b) if s.mouth_at()[0, 2] > z else (a, m)
        return a
    def eat(s, seconds=6.):
        a = s.low(.035 * (1 if s.rest[0, 2] > .5 else .5)); u = s.still(int(seconds * FPS))
        if s.bird: k = np.clip(sum(np.exp(-((u * 12 - c) / .34) ** 2) for c in (1, 2.2, 3.2, 5.6, 6.7, 9.2, 10.3)), 0, 1); s.graze(a * (.45 + .55 * k)); s.add("Pelvis", rx(.18 * k)); s.tail(u, .04, 2); return s.finish(True)
        s.graze(a - .035 * (1 + np.sin(TAU * 4 * u))); s.add("Neck", rz(.12 * np.sin(TAU * u))); s.add("Neck2", rz(.10 * np.sin(TAU * 2 * u + 1))); s.add("Mouth", rx(.06 * np.maximum(0, np.sin(TAU * 9 * u)))); s.tail(u, .30, 2); s.ears(u, 1.7); return s.finish(True)
    def go(s, stride, seconds, duty, fall, run=False):
        n = int(round(seconds * FPS)); u = s.still(n); stride *= s.size if s.size != 1 else 1; h = s.rest[0, 2]; bob = np.sin(TAU * 2 * u + .8); s.off[:, 2] = -.012 * h * (1 + .5 * bob) - (.02 * h if run else 0) + (.022 * h * bob if run else 0); s.add("Pelvis", rz(.030 * np.sin(TAU * u)) * ry(.022 * np.sin(TAU * u + .5))); s.add("Spine1", rz(-.045 * np.sin(TAU * u))); s.add("Spine2", rz(-.02 * np.sin(TAU * u)))
        if s.bird:                                                                  # the head stays behind and then jumps forward
            v = ((u * 2) % 1.); j = np.where(v < .7, 1 - 2 * v / .7, -1 + 2 * smooth((v - .7) / .3)); s.add("Neck", rx(-.22 * j if s.k in ("hen", "rooster") else -.06 * j)); s.add("Head", rx(.22 * j if s.k in ("hen", "rooster") else .06 * j)); s.add("Pelvis", ry(.10 * np.sin(TAU * u) * (1 if s.k in ("duck", "goose") else .35)))
        else: nod = dict(ox=.075, cow=.07, camel=.085, donkey=.075).get(s.k, .05); s.neck(nod * np.sin(TAU * 2 * u + 2.4) + (.12 if s.k in ("ox", "cow", "donkey") else 0) - (.18 if run else 0)); s.add("Head", rx(-.6 * nod * np.sin(TAU * 2 * u + 2.0)))
        s.tail(u, .20 if not s.bird else .06, 1, .25 if run and s.k in ("goat", "donkey") else 0); s.ears(u) if s.k != "donkey" else [s.add(a, rx(.10 * np.sin(TAU * 2 * u))) for a in ("Ear L", "Ear R")]; A = stride * duty / 2
        def f(D, X, L):
            for i, (side, hind) in enumerate([("L", True), ("L", False), ("R", True), ("R", False)]):
                if s.bird:
                    if not hind: continue
                    at = .0 if side == "L" else .5
                else: at = fall[i]
                q = (u - at) % 1.; on = q < duty; w = np.clip((q - duty) / (1 - duty), 0, 1); e = w - np.sin(TAU * w) / TAU * .55; y = np.where(on, A * (2 * q / duty - 1), A * (1 - 2 * e)); a, b = (("Toe0", "Toe01") if hind else ("Finger0", "Finger01")); a = s.rest[s.ix[f"{side} {a}"]]; tip = s.rest[s.ix[f"{side} {b}"]] if f"{side} {b}" in s.ix else a * [1, 1, 0] + [0, -.10 * h, 0]
                lift = np.where(on, 0, np.sin(np.pi * w) ** 1.2 * (.085 if not run else .13) * h * (1. if not s.bird else 1.8)); heel = np.where(on, .55 * smooth((q / duty - .86) / .14), .55 + 0 * w); hang = np.where(on, heel, .55 * (1 - smooth(w / .92)) + (.75 if not s.bird else .9) * np.sin(np.pi * np.clip(w * 1.15, 0, 1)) ** 2); g = rx(hang); toe = np.array([tip[0], tip[1] - .02 * h, 0.]); up = np.broadcast_to(a - toe, (n, 3)); c = np.broadcast_to(toe, (n, 3)) + np.c_[np.zeros(n), y + (.0 if hind else -.01 * h), lift]; T = c + g.apply(up); s.leg(side, hind, T, hang, np.where(on, 1., 1 - (.10 if hind else .17) * np.sin(np.pi * w)), L, D, X)
        return s.finish(True, stride, f)
    def lie(s, seconds=6.):
        """rests on its legs and chews"""
        u = s.still(int(seconds * FPS)); s.off[:, 2] = -(s.belly - .015 * s.rest[0, 2]) + .003 * s.rest[0, 2] * np.sin(TAU * 2 * u); s.neck(.05 * np.sin(TAU * u) - (.10 if s.k in ("ox", "cow") else 0)); s.add("Neck1", rz(.16 * np.sin(TAU * u + .4))); s.add("Head", rz(.12 * np.sin(TAU * u))); s.add("Mouth", rx(.07 * np.maximum(0, np.sin(TAU * 7 * u)))); s.ears(u); t = [b for b in s.bones if b.startswith("Tail")]; s.tail(u, .05)
        if s.k in ("ox", "cow", "camel", "donkey"):                                # the tail hangs to the ground and lies on it
            z = s.rest[s.ix[t[0]]][2] + s.off[:, 2].mean() - .05; e = [s.rest[s.ix[b]] for b in t] + [s.end[s.ix[t[-1]]]]
            for i, b in enumerate(t):
                z -= np.linalg.norm(e[i + 1] - e[i])
                if z < 0: s.add(b, rx(np.full(s.n, 1.25))); s.add(b, rz(.5)) if i + 1 < len(t) else None; break
        def f(D, X, L):
            for side, m in (("L", 1), ("R", -1)):
                for hind in (True, False):
                    c = [f"{side} {b}" for b in (("Thigh", "Calf", "Foot", "Toe0") if hind else ("UpperArm", "Forearm", "Hand", "Finger0"))]; q = [s.rest[s.ix[b]] for b in c]; S = X[:, s.ix[c[0]]]; l = [np.linalg.norm(q[i + 1] - q[i]) for i in range(3)]; floor = .30 * l[2]; thick = .035 * s.rest[0, 2] + .01
                    if hind: z = np.clip((S[:, 2].mean() - (thick + .55 * l[2])) / l[0], -.9, .9); w = np.array([.42 * m, -np.sqrt(max(.05, 1 - z * z)), -z]); w /= np.linalg.norm(w); B = S + w * l[0]; y = B[:, 1] + np.sqrt(np.maximum(l[1] ** 2 - (B[:, 2] - 1.5 * thick) ** 2, 0)) - .97 * l[2]; T = np.c_[B[:, 0] + .04 * m, y, np.full(s.n, thick)]      # the hock lies under the rump, the foot forward beside the belly
                    else: z = np.clip((S[:, 2].mean() - 1.6 * thick) / l[0], -.95, .95); w = np.array([.10 * m, np.sqrt(max(.05, 1 - z * z)), -z]); w /= np.linalg.norm(w); B = S + w * l[0]; T = np.c_[B[:, 0] + .02 * m, B[:, 1] - .10 * l[2], np.full(s.n, thick)]
                    s.leg(side, hind, T, np.full(s.n, 1.35 if not hind else -.15), 1., L, D, X, .2, np.broadcast_to(w, (s.n, 3)))
        return s.finish(True, 0., f)
    def change(s, a, b, seconds, way=0., lead=0.):                                 # from the first moment of one to the first moment of the other
        n = int(seconds * FPS); t = np.linspace(0, 1, n); k = smooth(t)[:, None]; i = lambda c, f: (c["Q"][f % len(c["Q"])], c["X"][f % len(c["X"])]); fa = np.round(np.arange(n) * 1.).astype(int) if a.get("stride") else np.zeros(n, int); fb = (np.arange(n) - n + 1) if b.get("stride") else np.zeros(n, int); (Qa, Xa), (Qb, Xb) = i(a, fa), i(b, fb); d = way * (t - np.sin(np.pi * t) / np.pi * (1 if b.get("stride") else -1)) if way else np.zeros(n); return dict(Q=slerp(Qa, Qb, k[:, None]), X=Xa * (1 - k[:, None]) + Xb * k[:, None], loop=False, seconds=(n - 1) / FPS, stride=0., way=d)
    def clips(s):
        C = dict(stand=s.stand(), eat=s.eat(), walk=s.go(*s.walk)); v = C["walk"]["stride"] / C["walk"]["seconds"]; one = C["walk"]["seconds"]
        if s.trot: C["trot"] = s.go(*s.trot, run=True); w = C["trot"]["stride"] / C["trot"]["seconds"]; C["walk_trot"] = s.change(C["walk"], C["trot"], one, (v + w) / 2 * one); C["trot_walk"] = s.change(C["trot"], C["walk"], one, (v + w) / 2 * one); C["walk_trot"]["way"] = np.linspace(0, 1, len(C["walk_trot"]["way"])) * (v + w) / 2 * one; C["trot_walk"]["way"] = C["walk_trot"]["way"].copy()
        C["start"] = s.change(C["stand"], C["walk"], one, v * one / 2); C["stop"] = s.change(C["walk"], C["stand"], one, v * one / 2); C["head_down"] = s.change(C["stand"], C["eat"], 1.4); C["head_up"] = s.change(C["eat"], C["stand"], 1.4)
        if s.lie_ok and not s.bird: C["lie"] = s.lie(); C["lie_down"] = s.change(C["stand"], C["lie"], 2.4); C["get_up"] = s.change(C["lie"], C["stand"], 2.0)
        return C
    # ---- pictures
    def pictures(s):
        d = f"{SRC}/{s.file}/Textures"; F = {k: next((f"{d}/{x}" for x in os.listdir(d) if x.endswith(f"{k}.tga")), None) for k in ("color", "normal", "bump")}; big = 1024 if s.fine[0] == 2 else 512; Image.open(F["color"]).convert("RGB").resize((big, big), Image.LANCZOS).save(f"{OUT}/beast_{s.k}.jpg", quality=88)
        if F["normal"]: n = np.asarray(Image.open(F["normal"]).convert("RGB").resize((big, big), Image.LANCZOS))
        else: h = np.asarray(Image.open(F["bump"] or F["color"]).convert("L").resize((big, big), Image.LANCZOS), float) / 255 * 5; g = np.stack([np.roll(h, 1, 1) - np.roll(h, -1, 1), np.roll(h, -1, 0) - np.roll(h, 1, 0), np.ones_like(h)], -1); n = np.round((unit(g) * .5 + .5) * 255).astype("u1")
        Image.fromarray(n).save(f"{OUT}/beast_{s.k}_n.jpg", quality=88)


if __name__ == "__main__":
    J = json.load(open(f"{OUT}/beasts.json")) if ONLY and os.path.exists(f"{OUT}/beasts.json") else {}; made = dict(np.load(f"{OUT}/made_beasts.npz")) if ONLY and os.path.exists(f"{OUT}/made_beasts.npz") else {}
    for k in ONLY or KINDS:
        BLOB = b""; s = Beast(k); C = s.clips(); lod = [s.pack(s.shape(f)) for f in s.fine]; wear = {}
        try: import beast_wear; wear = {n: s.pack(m) for n, m in beast_wear.wear(s).items()}
        except ImportError: pass
        first = 0; table = []; rows = []
        for n, c in C.items():
            step = 2 if c["loop"] and n in ("stand", "eat", "lie") else 1; Q, X = c["Q"][::step], c["X"][::step]; m = dict(id=n, first=first, count=len(Q), loop=c["loop"], seconds=round(c["seconds"], 4), stride=round(float(c["stride"]), 4))
            if "way" in c and np.ptp(c["way"]): m["way"] = np.round(c["way"], 4).tolist()
            table.append(m); first += len(Q); Q = Q * np.where(Q[..., 3:] < 0, -1, 1); rows.append(np.concatenate([np.round(Q * 32767), np.round(X * 8000)], 2).astype("<i2")); made[f"{k}_{n}_Q"], made[f"{k}_{n}_X"] = c["Q"].astype("f4"), c["X"].astype("f4")
        made[f"{k}_names"], made[f"{k}_rest"] = np.array(s.bones), s.rest; a = np.concatenate(rows).reshape(first, -1); e = a.copy(); e[1:] -= a[:-1]; at = put(e.astype("<i2")); s.pictures()
        J[k] = dict(names=s.bones, rest=[[0, 0, 0, 1, *np.round(p, 5).tolist()] for p in s.rest], rows=first, data=at, clips=table, lod=lod, wear=wear); open(f"{OUT}/beast_{k}.bin.gz", "wb").write(gzip.compress(BLOB, 9)); print(k, first, "rows", [m["t"] for m in lod], list(wear), round(os.path.getsize(f"{OUT}/beast_{k}.bin.gz") / 1e6, 2), "MB", {m["id"]: round(m["stride"] / m["seconds"], 2) for m in table if m["stride"]}, flush=True)
    json.dump(J, open(f"{OUT}/beasts.json", "w"), separators=(",", ":")); np.savez_compressed(f"{OUT}/made_beasts.npz", **made)
