"""Everything in the grotto that hands can do something with: the loose pieces of the place itself, and the list of all touchable things for the game.

The list follows docs/manor-horror/objects.md (eight actions, named states, one objects.json per room). THINGS below is the one place to change when a
thing gets a new action. finish() gives every thing its final name (grotto.thing.part), hangs parts on what carries them and writes the list.
"""
import json
import math
import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector
from mathutils.bvhtree import BVHTree
from ancestral_hall.furnishings import put
from ancestral_hall.hall import poses
from opera_stage import garden, kit
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, extrude, join, rbox, revolve, sheet
from . import rock, stones
from .wear import weather

PI = math.pi
C = kit.collection
ROOM = "grotto"
JAR = (-1.52, 2.36)                                                # the rain jar in the forecourt
COVERS = {}                                                        # hollow -> its stone, for objects.json
PITS = {}                                                          # paving stone -> (middle, free width) of the pit under it
CURTAIN = {}                                                       # ivy object -> number of strands


# ------------------------------------------------------------------ stones that close a hollow
def cover_stones(shape, keep):
    """One scanned stone before each stone hollow, chosen from many turns so that it fills the opening. It can be lifted out and stands beside it then."""
    low = []
    for S_ in stones.STONES: me = stones.simpler(S_["ob"], 1500); v = np.array([q.co for q in me.vertices]); f = [tuple(p.vertices) for p in me.polygons]; low.append((v, f)); bpy.data.meshes.remove(me)
    g = np.array([(a, b) for a in np.linspace(-0.22, 0.22, 9) for b in np.linspace(-0.21, 0.21, 9) if (a / 0.25) ** 4 + (b / 0.25) ** 4 < 0.9]); up = np.array([0, 0, 1.0])
    for j, (k, h) in enumerate(rock.HOLLOWS.items()):
        if h[4] != "stone": continue
        r = np.random.default_rng(70 + j); p, n = rock.hollow(k); t = np.cross(up, n); c = p + 0.23 * up; best = None
        for _ in range(900):
            i = int(r.integers(len(low))); v, f = low[i]; R = (Rz(r.uniform(0, 2 * PI)) @ Rx(r.uniform(-0.5, 0.5) + (PI / 2 if r.random() < 0.4 else 0)) @ Ry(r.uniform(-0.5, 0.5)))[:3, :3]; X = v @ R.T; a, b, d = (np.ptp(X @ u) for u in (t, up, n)); w = 0.64 / a
            if not (0.52 < b * w < 0.68 and 0.24 < d * w < 0.40): continue
            X = X * w; X = X - (X.max(0) + X.min(0)) / 2; m = c + n * (d * w / 2 - (0.20 if k == "cave" else 0.09)); out = (X + m - p) @ n; wall = np.abs((X + m - c) @ t) > 0.27; bad = (shape(X[wall] + m) < -0.10).mean() if wall.any() else 0; tree = BVHTree.FromPolygons((X + m).tolist(), f); hit = np.mean([tree.ray_cast(Vector(c + a_ * t + b_ * up + n * 0.7), Vector(-n), 1.2)[0] is not None for a_, b_ in g]); score = 2 * hit - bad - 0.8 * max(0, out.max() - 0.26)
            if best is None or score > best[0]: best = (score, i, R, w, m, X, hit)
        score, i, R, w, m, X, hit = best; o = bpy.data.objects.new(f"loose_stone_{k}", stones.STONES[i]["ob"].data); C("Loose pieces").objects.link(o); v = low[i][0] @ R.T * w; o.matrix_world = Matrix(np.block([[R * w, (m - (v.max(0) + v.min(0)) / 2)[:, None]], [np.zeros((1, 3)), np.ones((1, 1))]]).tolist()); rot = tuple(o.rotation_euler); home = tuple(o.location); fits = []; F_ = np.array(Matrix.Rotation(PI / 2, 3, Vector(t))); flat = tuple(Matrix((F_ @ R).tolist()).to_euler()); off = F_ @ (np.array(home) - m); X = X @ F_.T      # it is laid on its face, so that it stays below the opening
        for sg in (-1, 1):                                              # put down on the floor beside the hollow, where most room is left
            q = np.array([*(p + sg * 0.44 * t)[:2], -X[:, 2].min() + 0.004])
            for _ in range(30):
                if (shape(X + q) < 0.0).mean() < 0.04: break
                q = q + 0.03 * n
            fits.append(((q - p) @ n, q))
        q = min(fits, key=lambda z: z[0])[1]; poses(o, shut=(home, rot), open=(tuple(q + off), flat)); COVERS[k] = o.name; print(f"  hollow {k}: closed {hit * 100:.0f}% by a stone {np.round(np.ptp(X, 0), 2)}", flush=True)


# ------------------------------------------------------------------ paving that lifts
def loose_paving(Q, count=4):
    """Numbers of the paving stones that can be lifted: large ones, well inside the floor, clear of furniture and far from each other."""
    area = lambda q: 0.5 * abs(np.sum(q[:, 0] * np.roll(q[:, 1], -1) - np.roll(q[:, 0], -1) * q[:, 1])); taken = [(0.72, 10.25, 1.35), (*JAR, 0.6), (1.72, 1.5, 0.5), (-1.95, 15.7, 0.6), (0, 7, 0.5), (-3.78, 12.84, 0.7), (0, 0, 1.0), (-3.2, 5.9, 0.7), (2.45, 8.72, 0.5)]; out = []
    for j in sorted(range(len(Q)), key=lambda j: -area(Q[j])):
        c = Q[j].mean(0); L = np.linalg.norm(Q[j] - c, axis=1)
        if len(out) < count and bool(rock.inside(*c, -0.42)) and L.min() > 0.24 and all(math.hypot(c[0] - x, c[1] - y) > d for x, y, d in taken): out.append(j); taken.append((*c, 2.6))
    return out

def grown(q, d): c = q.mean(0); L = np.linalg.norm(q - c, axis=1, keepdims=True); return c + (q - c) * (1 + d / L)

def over_pits(X, Y, Q):
    """True for the cells of a floor grid that lie wholly over a pit."""
    out = np.zeros((X.shape[0] - 1, X.shape[1] - 1), bool)
    for q in Q: q = grown(q, 0.02); e = np.roll(q, -1, 0) - q; k = np.all([e[i, 0] * (Y - q[i, 1]) - e[i, 1] * (X - q[i, 0]) > 0 for i in range(len(q))], 0); out |= k[:-1, :-1] & k[1:, :-1] & k[1:, 1:] & k[:-1, 1:]
    return out

def pit(b, q):
    """A hand-dug hole under a paving stone, 0.30 m deep."""
    fine = np.concatenate([a + (c - a) * np.linspace(0, 1, 1 + max(2, int(np.linalg.norm(c - a) / 0.045)))[:-1, None] for a, c in zip(q, np.roll(q, -1, 0))]); n = len(fine); V = []
    for d, z in ((0.03, -0.006), (-0.055, -0.010), (-0.060, -0.06), (-0.064, -0.13), (-0.070, -0.20), (-0.085, -0.265), (-0.13, -0.295), (-0.19, -0.300)): p = grown(fine, d); V.append(np.column_stack([p, np.full(n, z)]))
    V = np.concatenate(V + [[[*q.mean(0), -0.302]]]); k = np.arange(len(V)) >= 2 * n; V[k] += 0.012 * np.stack([rock.sample(rock.FINE, V[k] + s, 0.35) for s in (0, 3.1, 7.7)], 1); i = np.arange(n); j = (i + 1) % n; b.add(Geo(V, np.concatenate([np.stack([a * n + i, a * n + j, (a + 1) * n + j, (a + 1) * n + i], 1) for a in range(7)]), np.stack([7 * n + i, 7 * n + j, np.full(n, 8 * n)], 1)), "bed", rnd=0.0)

def paving_stone(k, q):
    """The stone over it. It turns on its longest edge and lies on its face beside the pit, so nobody is shut in."""
    e = np.roll(q, -1, 0) - q; i = int(np.linalg.norm(e, axis=1).argmax()); m = q[i] + e[i] / 2; a = math.atan2(e[i][1], e[i][0]); c, s = math.cos(a), math.sin(a); p = (q - m) @ np.array([[c, -s], [s, c]]); b = Builder(f"paving_{k}"); b.add(extrude(p, 0.10, 0.009).at(Rx(-PI / 2)), "paver", T(0, 0, -0.050)); o = put(b, "Loose pieces", (*m, 0.0), (0, 0, a), 40); weather(o, 0.075, 0.0028, 0.011); poses(o, shut=(o.location, (0, 0, a)), open=(o.location, (PI - 0.03, 0, a))); PITS[o.name] = ((*q.mean(0), -0.30), 2 * (np.linalg.norm(q - q.mean(0), axis=1).min() - 0.09))


# ------------------------------------------------------------------ ivy, small stones, leaves
def ivy_over(k, P, N, r):
    """Strands that hang over a hollow and hide it: (kind, matrix)."""
    from . import grounds
    p, n = rock.hollow(k); t = np.cross([0, 0, 1.0], n); out = []
    for row, count in ((0.10, 17), (0.24, 14)):
        for s in np.linspace(-0.36, 0.36, count): z = p[2] + 0.46 + row + r.uniform(-0.04, 0.08); h = grounds.ray((*(p + (s + r.normal(0, 0.015)) * t + n * 0.75)[:2], z), -n, 1.8); q = h[0] if h else np.array([*(p + s * t)[:2], z]); q = q + n * max(0.03, 0.10 - (q - p) @ n); kind = int(r.choice(3, p=(0.35, 0.55, 0.10))); out.append((kind, T(*q) @ Rz(r.uniform(0, 6)) @ Rx(r.normal(0, 0.05)) @ S(r.uniform(0.85, 1.15) * (0.75 if kind == 2 else 1.0))))
    return out

def ivy(M, curtains):
    """All ivy as curtains: strands that hang together are one thing, with its origin at the top."""
    from scipy.cluster.vq import kmeans2
    from .grounds import IVY
    def curtain(name, L):
        top = np.array([m[:3, 3] for _, m in L]); o = np.array([*top[:, :2].mean(0), top[:, 2].max()]); b = Builder(name)
        for k, m in L: [b.add(g, mat, T(*-o) @ m, rnd=q) for g, mat, q in IVY[f"ivy_{k}"]]
        put(b, "Greenery", o, (0, 0, 0), 60); CURTAIN[name] = len(L)
    for k, L in curtains.items(): curtain(f"ivy_curtain_{k}", L)
    L = [(int(k[-1]), m) for k, ms in M.items() for m in ms]; at = np.array([m[:3, 3] for _, m in L]); _, w = kmeans2(at, max(1, len(L) // 26), seed=3, minit="++"); [curtain(f"ivy_{i + 1}", [q for q, a in zip(L, w) if a == j]) for i, j in enumerate(np.unique(w))]

def hand_stones(L, count=10):
    """The largest of the fallen stones become things of their own that fit a hand. They are taken out of the lists L."""
    all_ = sorted(((np.linalg.norm(m[:3, 0]), j, i) for j, ms in enumerate(L) for i, m in enumerate(ms)), reverse=True); at, gone = [], []
    for w, j, i in all_:
        m = L[j][i]
        if len(at) < count and all(math.hypot(m[0, 3] - x, m[1, 3] - y) > 1.3 for x, y in at): at.append((m[0, 3], m[1, 3])); gone.append((j, i)); o = bpy.data.objects.new(f"hand_stone_{len(at)}", stones.STONES[6 + j]["ob"].data); o.matrix_world = Matrix(m.tolist()); C("Loose pieces").objects.link(o)
    for j, i in sorted(gone, reverse=True): del L[j][i]

def leaf_piles():
    """Leaves blown into three corners, deep enough to hide something flat."""
    r = np.random.default_rng(77)
    for k, (x, y, w) in enumerate(((-2.02, 1.35, 0.30), (-5.75, 9.42, 0.26), (-1.15, 11.35, 0.30))):
        b = Builder(f"leaf_pile_{k + 1}"); G = []
        for _ in range(210): d, a = w * 1.25 * math.sqrt(r.random()) * r.uniform(0.6, 1.1), r.uniform(0, 2 * PI); h = 0.115 * max(0.0, 1 - (d / (w * 1.25)) ** 2) * r.uniform(0.55, 1.0); G.append(garden.leaf_blade(0.085, 0.030, -0.25, 4, 0.5).at(T(d * math.cos(a), d * math.sin(a), 0.008 + h), Rz(r.uniform(0, 6.3)), Rx(r.normal(0, 0.35)), Ry(r.normal(0, 0.35)), S(r.uniform(0.8, 1.3))))
        [b.add(join(G[i::7]), "dry_leaf", rnd=i / 7) for i in range(7)]; put(b, "Loose pieces", (x, y, 0.0), (0, 0, 0), 60)


# ------------------------------------------------------------------ jar, plaster and brick
OUT_ = np.array([(0.172, 0.0), (0.182, 0.02), (0.240, 0.15), (0.282, 0.33), (0.276, 0.47), (0.240, 0.575), (0.250, 0.595), (0.268, 0.615), (0.268, 0.640)])
IN_ = np.array([(0.165, 0.030), (0.215, 0.15), (0.257, 0.33), (0.251, 0.47), (0.218, 0.575), (0.232, 0.640)])

def shell(f, g, nu, nv, away):
    """A piece with thickness between two surfaces f (outside) and g; away: direction the outside faces."""
    P = [sheet(f, nu, nv), sheet(g, nu, nv)]; dirs = [np.asarray(away, float), -np.asarray(away, float)]; mid = (P[0].v.mean(0) + P[1].v.mean(0)) / 2
    for fix, at in ((0, 0.0), (0, 1.0), (1, 0.0), (1, 1.0)):
        def side(U, V, fix=fix, at=at): u, v = (np.full_like(U, at), U) if fix == 0 else (U, np.full_like(U, at)); a, b = np.stack(f(u, v)), np.stack(g(u, v)); return tuple(a * (1 - V) + b * V)
        P.append(sheet(side, nv if fix == 0 else nu, 1)); dirs.append(P[-1].v.mean(0) - mid)
    for q, d in zip(P, dirs):
        a = q.v[q.q]; n = np.cross(a[:, 2] - a[:, 0], a[:, 3] - a[:, 1]).sum(0)
        if n @ d < 0: q.q = q.q[:, ::-1]
    return join(P)

def rain_jar():
    """水缸: a glazed jar for rain water, empty, with a wooden lid. Big enough for a head to look out of. Whole, and broken into a foot and seven pieces."""
    x, y = JAR; W = lambda t: 1 + 0.006 * np.cos(3 * t + 1); b = Builder("rain_jar"); b.add(revolve([(0, 0.0)] + [tuple(p) for p in OUT_] + [tuple(p) for p in IN_[::-1]] + [(0, 0.030)], 64, wob=W), "jar_glaze", rnd=0.3)
    for z, r_ in ((0.40, 0.283), (0.425, 0.282)): b.add(kit.tube([(r_ * math.cos(a), r_ * math.sin(a), z) for a in np.linspace(0, 2 * PI, 61)[:-1]], 0.005, 6, closed=True), "jar_glaze", rnd=0.3)
    put(b, "Loose pieces", (x, y, 0.004), (0, 0, 0.4)); l = Builder("rain_jar_lid"); n = 5; R = 0.292
    for k in range(n): u0, u1 = -R + 2 * R * k / n + 0.0015, -R + 2 * R * (k + 1) / n - 0.0015; w = lambda u: math.sqrt(max(R * R - u * u, 1e-5)); q = [(u, -w(u)) for u in np.linspace(u0, u1, 9)] + [(u, w(u)) for u in np.linspace(u1, u0, 9)]; l.add(extrude(q, 0.022, 0.003).at(Rx(-PI / 2)), "plank", T(0, R, 0.012))
    [l.add(rbox(0.46, 0.05, 0.024, 0.005), "plank", T(0, R + s * 0.14, 0.034)) for s in (-1, 1)]; a = 1.05; away = np.array([math.cos(a), math.sin(a)]); at = (x + away[0] * R, y + away[1] * R, 0.646); o = put(l, "Loose pieces", at, (0, 0, a + PI / 2)); poses(o, shut=(at, (0, 0, a + PI / 2)), open=((at[0] + 0.02 * away[0], at[1] + 0.02 * away[1], 0.56), (1.95, 0, a + PI / 2))); o["tip"] = 1     # hinge on the far side, it ends up leaning behind the jar
    r = np.random.default_rng(5); K = [np.r_[0, np.sort(r.uniform(0.06, 0.94, 9)), 1] for _ in range(40)]; J = r.uniform(-1, 1, (40, 11)); edge = lambda k, q: np.interp(q, K[k], J[k]); pr = lambda A, z: np.interp(z, A[:, 1], A[:, 0]); jag = lambda t: 0.18 + 0.075 * edge(30, t / (2 * PI)) * np.sin(t / 2); f = Builder("rain_jar_piece_1"); f.add(shell(lambda U, V: (lambda t, z: (pr(OUT_, z) * np.cos(t), pr(OUT_, z) * np.sin(t), z))(2 * PI * U, V * jag(2 * PI * U)), lambda U, V: (lambda t, z: (pr(IN_, z) * np.cos(t), pr(IN_, z) * np.sin(t), z))(2 * PI * U, 0.03 + V * (jag(2 * PI * U) - 0.02)), 72, 8, (0, 0, 1)), "jar_glaze", rnd=0.3); f.add(revolve([(0, 0.0), (0.172, 0.0), (0.165, 0.030), (0, 0.030)], 48), "jar_glaze", rnd=0.3); P = [put(f, "Loose pieces", (x, y, 0.004), (0, 0, 0.4))]
    for k, (th, w, z0, z1, px, py, turn, tip) in enumerate(((0.3, 1.0, 0.20, 0.44, 0.40, 0.05, 0.4, 0), (1.5, 1.1, 0.19, 0.42, 0.20, -0.42, 2.0, 0), (2.9, 0.9, 0.21, 0.40, -0.30, -0.36, 4.0, 1), (4.4, 1.1, 0.20, 0.43, 0.52, -0.33, 5.2, 1), (0.9, 1.2, 0.42, 0.64, 0.05, -0.68, 1.0, 1), (2.6, 1.0, 0.41, 0.64, 0.58, 0.32, 3.0, 0), (5.2, 0.9, 0.44, 0.64, 0.03, -0.03, 0.2, 1))):
        def cut(A, U, V): t = (U - 0.5) * w + 0.24 * (edge(k, V) * U + edge(k + 8, V) * (1 - U)); z = z0 + (z1 - z0) * V + 0.045 * (edge(k + 16, U) * V * (z1 < 0.6) + edge(k + 24, U) * (1 - V)); q = pr(A, z); return q * np.sin(t), -(q * np.cos(t)), z - (z0 + z1) / 2      # seen from the front, -Y
        g = shell(lambda U, V: cut(OUT_, U, V), lambda U, V: cut(IN_, U, V), 26, 18, (0, -1, 0)); g = g.at(Rz(turn), Rx(PI / 2 * (-1 if tip else 1) + r.normal(0, 0.10)), T(0, 0.26, 0)); b = Builder(f"rain_jar_piece_{k + 2}"); b.add(g, "jar_glaze", rnd=0.3); z = -g.v[:, 2].min() + (0.03 if k == 6 else 0.004); P.append(put(b, "Loose pieces", (x + px, y + py, z)))
    for o in P: o.hide_render = True

def loose_plaster():
    """In the forecourt wall a flake of plaster comes away. Behind it is brick, and one brick is loose, with a gap behind it."""
    from .grounds import BRICK
    X, Z = BRICK; r = np.random.default_rng(15); a = np.linspace(0, 2 * PI, 57)[:-1]; q = np.cumsum(r.normal(0, 1, 56)); q = (q - np.linspace(0, q[-1], 56)); q = q / np.abs(q).max() * 0.035; o = [((0.31 + q[i]) * math.copysign(abs(math.cos(t)) ** 0.7, math.cos(t)), (0.40 + q[i]) * math.copysign(abs(math.sin(t)) ** 0.7, math.sin(t))) for i, t in enumerate(a)]; b = Builder("wall_plaster"); b.add(extrude(o, 0.030, 0.006), "plaster", rnd=0.5); p = weather(put(b, "Loose pieces", (X, 0.1665, Z + 0.02), (0, 0, PI)), 0.05, 0.003, 0.010); poses(p, shut=((X, 0.1665, Z + 0.02), (0, 0, PI)), open=((X + 0.02, 0.60, 0.022), (PI / 2, 0, PI + 0.25)))
    w = Builder("wall_bricks")
    for i in range(-3, 4):
        for j in range(-2, 3):
            x, z = j * 0.238 + (0.119 if i % 2 else 0), i * 0.118
            if (i, j) != (0, 0) and (abs(x) / 0.36) ** 3 + (abs(z) / 0.45) ** 3 < 1: l = min(x + 0.115, 0.27) - max(x - 0.115, -0.27); l > 0.05 and w.add(rbox(l, 0.020, 0.108, 0.004, 1), "bluestone", T(X + (min(x + 0.115, 0.27) + max(x - 0.115, -0.27)) / 2, 0.1455 + r.normal(0, 0.0012), Z + z))
    weather(put(w, "Loose pieces"), 0.05, 0.0016, 0.007); b = Builder("wall_brick"); b.add(rbox(0.222, 0.160, 0.103, 0.005, 1), "bluestone"); p = weather(put(b, "Loose pieces", (X, 0.0765, Z)), 0.04, 0.0016, 0.008); poses(p, shut=((X, 0.0765, Z), (0, 0, 0)), open=((X - 0.36, 0.52, 0.054), (0, 0, 0.5)))

def build(): rain_jar(); loose_plaster(); leaf_piles()


# ------------------------------------------------------------------ the list
def things():
    """(id, English, Chinese, what can be done, sound, {part: object}, more). Part "" is the thing itself; the rest hangs on it."""
    from . import furnishings as F
    X, Y = F.TABLE; NX, NY = F.NOOK; BX, BY = F.BOAT; JX, JY = JAR; L = []; a = lambda *q, **k: L.append((*q, k)); hol = {k: (tuple(rock.hollow(k)[0] - 0.20 * rock.hollow(k)[1]), (0.44, 0.40, 0.42)) for k in rock.HOLLOWS}
    # ways in and out
    a("gateWest", "gate to the lane", "西门", "open mark", "wood", {"left": "west_door_l", "right": "west_door_r", "left.ringIn": "west_door_l_ring_in", "left.ringOut": "west_door_l_ring_out", "right.ringIn": "west_door_r_ring_in", "right.ringOut": "west_door_r_ring_out"}, strike=True, blocks=dict(shut=True, open=False), marks=[((0, 0.16, 1.15), (0, 1, 0), (1.3, 1.6))]); a("barWest", "door bar", "门闩", "move", "wood", {"": "west_door_bar"}, note="lies across the gate in pose shut")
    a("gateNorth", "gate to the sutra pavilion", "北门", "open mark", "wood", {"left": "north_gate_l", "right": "north_gate_r", "left.ringIn": "north_gate_l_ring_in", "left.ringOut": "north_gate_l_ring_out", "right.ringIn": "north_gate_r_ring_in", "right.ringOut": "north_gate_r_ring_out"}, strike=True, blocks=dict(shut=True, open=False), marks=[((-9.13, 9.0, 1.6), (1, 0, 0), (1.1, 1.6))]); a("barNorth", "door bar", "门闩", "move", "wood", {"": "north_gate_bar"}, note="lies across the gate in pose shut")
    p = np.array(rock.SLAB); n = np.array(rock.SLAB_N); a("slab", "stone with a gourd", "葫芦石板", "move mark", "stone", {"": "tunnel_slab"}, blocks=dict(shut=True, open=False), marks=[((*(p + 0.08 * n), 1.1), (*n, 0), (0.9, 1.7))], note="the way down to the tunnel is behind it")
    # hiding places in the rock, the wall and the floor
    for k, en, zh in (("mouth", "loose stone by the mouth of the cave", "洞口松石"), ("gallery", "loose stone in the back passage", "暗廊松石"), ("cave", "loose stone behind the seventh stool", "水边松石")): a("stone" + k.title(), en, zh, "move search", "stone", {"": f"loose_stone_{k}"}, holds=hol[k])
    for k, en, zh in (("court", "ivy in the forecourt", "前院藤帘"), ("cleft", "ivy in the cleft", "石缝藤帘")): a("ivy" + k.title(), en, zh, "open search", "leaves", {"": f"ivy_curtain_{k}"}, holds=hol[k], note="open: push the strands to both sides (0.45 m)")
    for k, (n_, (at, w)) in enumerate(PITS.items()): a(f"paving{k + 1}", "loose paving stone", "松动的石板", "open search mark", "stone", {"": n_}, holds=(at, (round(w * 0.8, 2), round(w * 0.8, 2), 0.26)))
    a("plaster", "flake of plaster", "剥落的墙皮", "move mark", "stone", {"": "wall_plaster"}, marks=[((1.20, 0.185, 1.14), (0, 1, 0), (0.5, 0.65))]); a("brick", "loose brick", "松动的砖", "move search", "stone", {"": "wall_brick"}, holds=((1.20, -0.075, 1.07), (0.21, 0.20, 0.10)), note="only once the plaster is off")
    a("jar", "rain jar", "水缸", "open search break", "china", {"": "rain_jar", "lid": "rain_jar_lid"}, pieces=[f"rain_jar_piece_{k}" for k in range(1, 9)], strike=True, holds=((JX, JY, 0.05), (0.34, 0.34, 0.50)), spots=dict(lid=(JX, JY, 0.695))); [a(f"leaves{k + 1}", "heap of leaves", "落叶堆", "search", "leaves", {"": f"leaf_pile_{k + 1}"}, small=True) for k in range(3)]
    # the forecourt, the fork and the passages
    a("lantern", "stone lantern", "石灯笼", "light open search mark", "stone", {"": "court_lantern", "cap": "court_lantern_cap", "paper": "court_lantern_paper", "light": "court_lantern_light"}, holds=((1.72, 1.5, 0.745), (0.18, 0.18, 0.20))); a("name", "name stone", "留音石", "read mark", "stone", {"": "name_stone"}, reach=2.6)
    a("tablet", "blank tablet", "无字碑", "read mark move", "stone", {"": "stele", "face": "stele_face"}, marks=[((0, 6.91, 0.86), (0, -1, 0), (0.66, 1.06)), ((0, 7.086, 0.95), (0, 1, 0), (0.66, 1.1))], note="turned, it shows its back"); a("tabletFoot", "foot of the tablet", "碑座", "mark", "stone", {"": "stele_base"}, spots=dict(front=(0, 6.70, 0.0)))
    N8 = len(rock.NICHES)
    for k in range(N8): o = bpy.data.objects[f"niche_lamp_{k + 1}"].location; a(f"lamp{k + 1}", "oil lamp in the rock", "灯龛油灯", "light lift", "china", {"": f"niche_lamp_{k + 1}", "flame": f"niche_flame_{k + 1}", "light": f"niche_flame_{k + 1}_light"}, spots=dict(niche=tuple(o)))
    a("chimeFrame", "frame of the chimes", "磬架", "mark", "wood", {"": "chime_frame"}, spots=dict(foot=(-3.52, 12.62, 0.0))); [a(f"chime{k + 1}", "stone chime", "编磬", "lift", "stone", {"": f"chime_{k + 1}"}, strike=True, note="hangs on the frame; swings when struck") for k in range(5)]; a("mallet", "mallet", "磬槌", "lift", "wood", {"": "chime_mallet"}, strike=True); a("lampChimes", "lamp at the chimes", "磬前油灯", "light lift", "china", {"": "chime_lamp", "flame": "chime_flame", "light": "chime_flame_light"})
    # the cave
    a("table", "stone table", "石桌", "mark move search", "stone", {"": "stone_table", "top": "stone_table_top"}, holds=((X, Y, 0.45), (0.30, 0.30, 0.17)), spots=dict(east=(X + 0.40, Y + 0.12, 0.71), west=(X - 0.36, Y - 0.20, 0.71)), marks=[((X, Y, 0.712), (0, 0, 1), (0.6, 0.6))], note="the top slides aside; its foot is hollow")
    a("goBoard", "go board", "棋盘", "mark", "stone", {"": "go_board"}, marks=[((X, Y, 0.757), (0, 0, 1), (0.5, 0.5))]); a("bowlBlack", "bowl of black stones", "黑棋罐", "lift search", "wood", {"": "go_bowl_black"}); a("bowlWhite", "bowl of white stones", "白棋罐", "lift search", "wood", {"": "go_bowl_white"}); a("stoneNext", "the next stone", "未落之子", "lift", "stone", {"": "go_stone_next"})
    for o in sorted((o.name for o in bpy.data.objects if o.name.startswith(("go_black_", "go_white_")))): a("go" + o.split("_")[1].title() + o.split("_")[2], "go stone", "棋子", "lift", "stone", {"": o}, small=True)
    for k in range(7): o = bpy.data.objects[f"stool_{k + 1}"].location; a(f"stool{k + 1}", "drum stool" if k < 6 else "the seventh stool", "石鼓凳" if k < 6 else "第七只石凳", "move mark", "stone", {"": f"stool_{k + 1}"}, spots=dict(seat=(o.x, o.y, 0.443)))
    a("mask", "unpainted mask", "素面", "lift break mark", "wood", {"": "blank_mask"}, pieces=[f"blank_mask_piece_{k}" for k in range(1, 6)]); [a(f"handStone{k + 1}", "stone that fits a hand", "石块", "lift", "stone", {"": o}, strike=True) for k, o in enumerate(sorted((o.name for o in bpy.data.objects if o.name.startswith("hand_stone_")), key=lambda q: int(q.split("_")[-1])))]
    # the water
    z = bpy.data.objects["boat"].location.z; a("boat", "punt", "小船", "move mark", "wood", {"": "boat", "rope": "boat_rope"}, spots=dict(bow=(BX - 0.95, BY, z + 0.30)), note="untied, it drifts to pose open"); a("boatSeat", "seat of the punt", "船板", "open search", "wood", {"": "boat_seat"}, holds=((BX + 0.10, BY, z + 0.125), (0.24, 0.55, 0.11))); a("hat", "bamboo hat", "斗笠", "lift search", "wood", {"": "bamboo_hat"}); a("pole", "punt pole", "船篙", "lift", "wood", {"": "boat_pole"}); a("lanternBoat", "lantern on the punt", "船灯", "light lift", "paper", {"pole": "boat_lantern_pole", "": "boat_lantern", "light": "boat_lantern_light"})
    for k in range(7): a(f"riverLamp{k + 1}", "river lamp" if k < 6 else "the dark river lamp", "河灯" if k < 6 else "不亮的河灯", "light lift move", "paper", {"": f"river_lamp_{k + 1}"} | (dict(flame=f"river_flame_{k + 1}", light=f"river_flame_{k + 1}_light") if k < 6 else {}), reach=2.4)
    # the dressing place
    a("dressingTable", "dressing table", "妆台", "mark", "stone", {"": "dressing_table"}, spots=dict(left=(NX - 0.10, NY - 0.02, 0.74), right=(NX + 0.12, NY - 0.12, 0.74), under=(NX, NY - 0.05, 0.0)), marks=[((NX, NY, 0.742), (0, 0, 1), (0.94, 0.38))]); a("mirrorStand", "mirror stand", "镜架", "", "wood", {"": "mirror_stand"}, spots=dict(stand=(NX, NY + 0.08, 1.04))); a("mirror", "bronze mirror", "铜镜", "lift move break mark", "metal", {"": "bronze_mirror", "face": "mirror_face"}, pieces=[f"mirror_piece_{k}" for k in range(1, 8)], breaks="face", marks=[((NX, NY + 0.065, 1.04), (0, -1, 0), (0.30, 0.30))], note="pose open: turned to the wall")
    a("makeupBox", "make-up box", "妆盒", "open search lift", "wood", {"": "makeup_box", "lid": "makeup_lid"}, holds=((NX + 0.33, NY - 0.05, 0.755), (0.24, 0.15, 0.09))); [a("tray" + m.title(), f"tray of {en}", zh, "lift", "wood", {"": f"makeup_tray_{m}"}) for m, en, zh in (("rouge", "rouge", "胭脂"), ("powder", "white powder", "铅粉"), ("ink", "black", "墨黛"))]
    [a(f"dish{k + 1}", "paint dish", "色碟", "lift", "china", {"": f"paint_dish_{k + 1}"}) for k in range(3)]; a("brush", "face brush", "画笔", "lift", "wood", {"": "face_brush"}); a("script", "page of a play", "戏文残页", "read lift", "paper", {"": "script_page"}); a("candle", "candle", "蜡烛", "light lift", "metal", {"": "nook_candle", "flame": "nook_flame", "light": "nook_flame_light"}); a("rail", "robe rail", "衣杆", "", "wood", {"": "robe_rail"})
    a("robe", "opera robe", "戏服", "open search mark", "cloth", {"": "opera_robe", "sleeveLeft": "water_sleeve_left", "sleeveRight": "water_sleeve_right"}, holds=hol["nook"], note="pushed along its rail it bares a hollow in the rock")
    # what grows and lies about
    [a("ivy" + o.split("_")[1], "ivy", "藤蔓", "", "leaves", {"": o}, small=True) for o in sorted(CURTAIN) if "curtain" not in o]; a("roots", "hanging roots", "垂根", "", "wood", {"": "hanging_roots"}, small=True); a("prints", "wet footprints", "湿脚印", "", "stone", {"": "wet_footprints"}, small=True, note="only tonight"); a("water", "pond", "池水", "", "water", {"": "pond_water"}, small=True)
    return L

ON = {  # what moves along with what: thing -> the thing that carries it
    "goBoard": "table.top", "bowlBlack": "table.top", "bowlWhite": "table.top", "stoneNext": "table.top", "boatSeat": "boat", "hat": "boat", "pole": "boat", "lanternBoat.pole": "boat", "lanternBoat": "lanternBoat.pole", "trayRouge": "makeupBox", "trayPowder": "makeupBox", "trayInk": "makeupBox", "mallet": "chimeFrame", **{f"chime{k}": "chimeFrame" for k in range(1, 6)}}      # and every go stone lies on the board
CORNERS = [dict(name="tunnel", at=[-5.0, 3.9, -1.15]), dict(name="nook", at=[-2.6, 15.1, 0.0]), dict(name="arch", at=[6.4, 10.45, -0.34]), dict(name="gallery", at=[-3.6, 10.9, 0.0]), dict(name="behindGateNorth", at=[-10.6, 9.0, 0.42])]     # out of sight, for whoever is not a guest


def plain_places(count=16):
    """Clear pieces of rock, wall and floor that are flat enough for writing: middle, direction and how rough they are. Found by looking from every viewpoint."""
    from . import grounds
    from .build import PANO
    V, F, m, found = [], [], 0, []
    for c in ("Garden walls", "Doors", "Hidden way", "Grotto things", "Dressing place", "Loose pieces", "Greenery"):      # what stands before the rock, as one search tree
        for o in bpy.data.collections[c].objects:
            if o.type != "MESH" or o.hide_render or o.modifiers or not len(o.data.polygons) or o.name.startswith("wall_coping"): continue
            me = o.data; me.calc_loop_triangles(); v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); f = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get("vertices", f); M = np.array(o.matrix_world); V.append(v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]); F.append(f.reshape(-1, 3) + m); m += len(V[-1])
    stuff = BVHTree.FromPolygons(np.concatenate(V).tolist(), np.concatenate(F).tolist(), all_triangles=True)
    def ray(p, d, far):
        hits = [h for t in (stuff, grounds.TREE) for h in [t.ray_cast(Vector(p), Vector(d), far)] if h[0] is not None]
        if d[2] < -0.9 and p[2] / -d[2] < far: hits.append((Vector(p) + Vector(d) * (p[2] / -d[2]), Vector((0, 0, 1)), 0, p[2] / -d[2]))                                       # the paving counts as level ground
        if hits: h = min(hits, key=lambda q: q[3]); n = np.array(h[1]); return np.array(h[0]), n if n @ np.array(d) < 0 else -n
    def flat(p, n, w, h, reach):
        t = np.cross([0, 0, 1.0], n) if abs(n[2]) < 0.9 else np.array([1.0, 0, 0]); t /= np.linalg.norm(t); u = np.cross(n, t); D = []
        for a in np.linspace(-w / 2, w / 2, 7):
            for b in np.linspace(-h / 2, h / 2, 5):
                q = ray(p + a * t + b * u + n * reach, -n, reach + 0.35)
                if q is None: return None
                D.append((q[0] - p) @ n)
        D = np.array(D); return D.std(), np.median(D)
    for k, (x, y, z) in PANO.items():
        if k in ("boat", "peephole"): continue
        for a in np.linspace(0, 2 * PI, 40, endpoint=False):
            q = ray((x, y, min(z, 1.62) - 0.05), (math.cos(a), math.sin(a), 0.0), 3.4)
            if q is None or not 0.55 < np.hypot(*(q[0] - (x, y, z))[:2]): continue
            n = q[1].copy(); n[2] = 0; m = np.linalg.norm(n)
            if m < 0.5: continue
            for turn in (-0.35, 0, 0.35):
                e = n / m; e = np.array([e[0] * math.cos(turn) - e[1] * math.sin(turn), e[0] * math.sin(turn) + e[1] * math.cos(turn), 0])
                if q[0][1] < 0.5 or q[0][0] < -8.8: continue                                  # doors, bars and loose plaster
                for hz in (1.25, 1.55): f = flat(np.array([*q[0][:2], hz]), e, 1.0, 0.6, 0.4); f and found.append((f[0], np.array([*q[0][:2], hz]) + e * f[1], e, "wall"))
    for x in np.arange(-7, 2.6, 0.35):
        for y in np.arange(0.7, 15.0, 0.35):
            if bool(rock.inside(x, y, -0.62)): f = flat(np.array([x, y, 0.0]), np.array([0, 0, 1.0]), 1.1, 0.7, 0.5); f and f[0] < 0.012 and found.append((f[0] + 0.05, np.array([x, y, 0.004]), np.array([0, 0, 1.0]), "floor"))
    out = []; floor = 0
    for s, p, n, k in sorted(found, key=lambda q: q[0]):
        if len(out) < count and all(np.linalg.norm(p - q["at"]) > 1.3 for q in out) and (k == "wall" or floor < 6): floor += k == "floor"; out.append(dict(on=k, at=p.round(3).tolist(), normal=n.round(3).tolist(), size=[1.0, 0.6], rough=round(float(s - 0.05 * (k == "floor")), 3)))
    return out


def finish():
    """Names, parents and the list. Call last. Returns the list and keeps it in the scene as the text objects.json."""
    bpy.context.view_layer.update(); O = bpy.data.objects; done, out, real = {}, [], {}; L = things(); on = ON | {i[0]: "goBoard" for i in L if i[0].startswith(("goBlack", "goWhite"))}
    from .build import MANOR
    r3 = lambda v: [round(float(q), 3) for q in v]; flat = plain_places(); node = lambda i, p: f"{ROOM}.{i}" + (f".{p}" if p else "")
    for i, en, zh, can, sound, parts, more in L:
        main = O[parts.get("", next(iter(parts.values())))]; box = np.array([o.matrix_world @ Vector(c) for n in parts.values() if (o := O[n]).type == "MESH" for c in o.bound_box]); lo, hi = box.min(0), box.max(0); e = dict(id=node(i, ""), name=[en, zh], at=r3((lo + hi) / 2), reach=more.get("reach", 1.8), size=r3(hi - lo), can=can.split(), parts=[], sound=sound)
        for p, n in parts.items():
            o = O[n]; q = dict(node=node(i, p)); real[n] = node(i, p)
            if "pose_shut" in o:
                a, b = (np.array(o["pose_" + k]) for k in ("shut", "open")); R = Euler(b[3:]).to_matrix() @ Euler(a[3:]).to_matrix().inverted(); ax, w = R.to_quaternion().to_axis_angle(); q.update(state="pose" if "move" in can and "open" not in can else "leaf", hinge=r3(a[:3])); q.update(**(dict(axis=r3(ax), turn=round(w, 3)) if abs(w) > 1e-3 else {}), **(dict(slide=r3(b[:3] - a[:3])) if np.abs(b[:3] - a[:3]).max() > 1e-3 else {})); q["now"] = "shut" if np.abs(np.array((*o.location, *o.rotation_euler)) - a).max() < 1e-3 else "open"
            elif p in ("flame", "light"): q["state"] = "flame"
            e["parts"].append(q)
        if "pieces" in more: e["pieces"] = [node(i, f"piece{k + 1}") for k in range(len(more["pieces"]))]; e["breaks"] = node(i, more.get("breaks", "")); real.update(zip(more["pieces"], e["pieces"]))
        if "holds" in more: e["holds"] = dict(at=r3(more["holds"][0]), size=r3(more["holds"][1]))
        if "spots" in more: e["spots"] = {k: r3(v) for k, v in more["spots"].items()}
        if "marks" in more: e["faces_for_marks"] = [dict(at=r3(p), normal=r3(n), size=r3(s)) for p, n, s in more["marks"]]
        if more.get("strike"): e["strike"] = True
        if "blocks" in more: e["blocks"] = more["blocks"]
        if "note" in more: e["note"] = more["note"]
        if i in on: e["on"] = f"{ROOM}.{on[i]}"
        e["kind"] = "still" if not can and not more.get("strike") and more.get("small") is None else "reacting" if more.get("small") else "full"; out.append(e); done[i] = (parts, more, main)
    def hang(child, parent):
        """Make child move with parent; its poses are then given in the parent's axes."""
        M = parent.matrix_world.inverted(); w = child.matrix_world.copy()
        for k in [k for k in child.keys() if k.startswith("pose_")]: v = child[k]; q = M @ (Matrix.Translation(v[:3]) @ Euler(v[3:]).to_matrix().to_4x4()); child[k] = [*q.translation, *q.to_euler()]
        child.parent = parent; child.matrix_parent_inverse.identity(); child.matrix_basis = M @ w
    find = lambda key: O[done[key.split(".")[0]][0][key.split(".")[1] if "." in key else ""]]
    for i, (parts, more, main) in done.items():
        for p, n in parts.items():
            o = O[n]
            if o is not main and o.parent is None and f"{i}.{p}" not in on and "" in parts: hang(o, main)
        for n in more.get("pieces", ()): O[n]["state"] = "broken"; hang(O[n], main)
    for k, c in on.items(): hang(find(k), find(c))
    for i, (parts, more, main) in done.items():
        if "breaks" in more: main["breaks"] = node(i, more["breaks"])
    for n, m in real.items(): o = O[n]; o.name = m; o["id"] = m
    d = dict(room=ROOM, name=["Rockery Grotto", "假山"], units="metres, x east, y north, z up, in the room's own axes", placed=MANOR, things=out, writing=flat, corners=CORNERS); t = bpy.data.texts.get("objects.json") or bpy.data.texts.new("objects.json"); t.clear(); t.write(dump(d)); full = [e for e in out if e["kind"] == "full"]; print(f"{len(out)} things ({len(full)} full), {sum(len(e['parts']) for e in out)} parts, {sum('holds' in e for e in out)} hiding places, {len(flat)} plain places for writing", flush=True); return d

def dump(d):
    """One thing per line, so that changes are easy to read."""
    j = lambda q: json.dumps(q, ensure_ascii=False); rows = lambda q: "[\n" + ",\n".join("  " + j(e) for e in q) + "\n ]"; return "{\n" + ",\n".join(f' "{k}": ' + (rows(v) if k in ("things", "writing", "corners") else j(v)) for k, v in d.items()) + "\n}\n"
