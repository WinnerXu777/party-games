"""What stands round the rock: garden walls, the two doors, the hidden slab, floor stones, the pond and its far bank, and everything that grows.

Local axes as in rock.py. The west wall (y = 0) stands where the Ancestral Hall's side lane ends; the north gate is at x = -9.3.
"""
import math
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from ancestral_hall import artwork, hall
from ancestral_hall.furnishings import put
from ancestral_hall.hall import poses
from opera_stage import architecture as OA, garden, kit
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, ball, extrude, join, place, rbox, revolve, scatter, sheet, tube
from . import rock, stones, things
from .wear import lay_flat, weather
from .surfaces import NAME

PI = math.pi
C = kit.collection
WATER = rock.WATER
SLAB, SLAB_N = np.array(rock.SLAB), np.array(rock.SLAB_N)
GATE_X, GATE_Z = -9.30, 0.42
SPOTS = []                                                         # viewpoints of the 360-degree pictures, filled in by build.py
IVY = {}                                                           # the strands of ivy, piece by piece
LOOSE_PAVING = []                                                  # which of the paving stones can be lifted
BRICK = (1.20, 1.12)                                               # the loose brick in the wall of the forecourt: x, z
TREE = SKIN = PL = CRUMBS = None                                                        # the rock as a search tree, for setting things on its surface


def ray(origin, direction, far=20.0):
    """First point of the rock from origin: (point, normal), or None."""
    p, n, _, _ = TREE.ray_cast(Vector(origin), Vector(direction).normalized(), far); return None if p is None else (np.array(p), np.array(n))

def facing(p, n, up=(0, 0, 1)):
    """Matrix at p whose -Y axis looks along n."""
    y = -kit.unit(n); x = kit.unit(np.cross(y, up)); return kit.frame(np.asarray(p, float), x, y, np.cross(x, y))


# ------------------------------------------------------------------ walls and doors
def coping(w, p0, p1, z, tiles, stone=True):
    """Tiled top of a garden wall from p0 to p1."""
    p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); a = math.atan2(*(p1 - p0)[::-1]); M = T(*((p0 + p1) / 2), z) @ Rz(a); w.add(rbox(L, 0.62, 0.10, 0.02), "roof_tile", M @ T(0, 0, 0.05)); w.add(rbox(L, 0.20, 0.30, 0.05, 2), "roof_tile", M @ T(0, 0, 0.38))
    for i in range(int(L / 0.212)):
        for sg in (-1, 1): F = M @ T(-L / 2 + 0.1 + i * 0.212, 0, 0.38) @ (np.eye(4) if sg < 0 else Rz(PI)) @ Rx(0.5); tiles += [F @ T(0, -0.36 + 0.17 * q, 0.03) for q in range(2)]

def wall(w, p0, p1, h, tiles, z0=-0.5, t=0.30, gap=None, hole=None):
    """Limewashed garden wall. gap: (from, to, height) along the wall, left open for a door. hole: (middle along the wall, height) of one missing brick."""
    p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); u = (p1 - p0) / L; a = math.atan2(u[1], u[0]); parts = [(0, L, z0, h)] if gap is None else [(0, gap[0], z0, h), (gap[1], L, z0, h), (gap[0], gap[1], gap[2], h)]
    if hole: q = [k for k in parts if k[0] < hole[0] < k[1] and k[2] < hole[1] < k[3]][0]; parts.remove(q); s, z, a_, b_ = *hole, 0.115, 0.055; parts += [(q[0], s - a_, q[2], q[3]), (s + a_, q[1], q[2], q[3]), (s - a_, s + a_, q[2], z - b_), (s - a_, s + a_, z + b_, q[3])]; w.add(rbox(2 * a_, 0.06, 2 * b_, 0.002), "plaster", T(*(p0 + u * s - 0.11 * np.array([-u[1], u[0]])), z) @ Rz(a), rnd=0.5)
    for s0, s1, b, top in parts: w.add(rbox(s1 - s0, t, top - b, 0.0006, 1, "x"), "plaster", T(*(p0 + u * (s0 + s1) / 2), (b + top) / 2) @ Rz(a), rnd=0.5)
    for s0, s1, b, top in ((0, gap[0], 0, 0), (gap[1], L, 0, 0)) if gap else ((0, L, 0, 0),): w.add(rbox(s1 - s0, t + 0.08, 0.26, 0.014, 2), "bluestone", T(*(p0 + u * (s0 + s1) / 2), 0.02) @ Rz(a))
    coping(w, p0, p1, h, tiles)

def plank_leaf(name, w, h, coll, loc, sg=1, lip=False):
    """Plank door leaf turning on its own hinge at the origin; it reaches along +X (sg = 1) or -X."""
    d = Builder(name); n = 4 if w > 0.7 else 3
    for k in range(n): d.add(rbox(w / n - 0.003, 0.050, h, 0.006), "plank", T(sg * w * (k + 0.5) / n, 0, h / 2))
    for z in (0.15 * h, 0.50 * h, 0.85 * h):
        d.add(rbox(w - 0.04, 0.036, 0.10, 0.008), "plank", T(sg * w / 2, 0.042, z))
        for k in range(n): [d.add(ball(0.015, 0.015, 0.010, 10, 5), "iron", T(sg * w * (k + 0.5) / n, -0.026, z + q)) for q in (-0.02, 0.02)]
    if lip: d.add(rbox(0.055, 0.020, h - 0.02, 0.005, 1, "z"), "plank", T(sg * w, 0.034, h / 2))                      # covers the crack between two leaves
    x = sg * (w - 0.10); z = 0.52 * h; rings = []
    for f, tag in ((1, "_ring_out"), (-1, "_ring_in")): d.add(revolve([(0, 0), (0.050, 0), (0.054, 0.006), (0.022, 0.022), (0, 0.025)], 20).at(Rx(f * PI / 2)), "iron", T(x, -f * 0.026, z)); q = Builder(name + tag); q.add(tube([(0.055 * math.sin(t), 0, -0.05 + 0.055 * math.cos(t)) for t in np.linspace(0, 2 * PI, 24)], 0.007, 8), "iron"); k = q.build(coll); k.location = (x, -f * 0.052, z); rings.append(k)
    o = d.build(coll); o.location = loc
    for k in rings: k.parent = o                                       # each knocker hangs on its own pin
    return o

def doors():
    c = C("Garden walls"); w = Builder("garden_walls"); tl = []; D = C("Doors"); OA.tile_templates(C("Templates"))
    wall(w, (-9.45, 0), (22.0, 0), 3.30, tl, gap=(9.45 - 0.80, 9.45 + 0.80, 2.22), hole=(9.45 + BRICK[0], BRICK[1])); wall(w, (GATE_X, -0.1), (GATE_X, 18.4), 3.30, tl, gap=(9.10 - 0.68, 9.10 + 0.68, GATE_Z + 2.30)); wall(w, (22.0, 0), (22.0, 24.0), 3.6, tl, -1.0); wall(w, (22.0, 24.0), (4.0, 24.0), 3.6, tl, -1.0)
    scatter("wall_coping", OA.TPL["cover"], tl, c); lay_flat(w.build(c)); f = Builder("door_frames")
    for sx in (-1, 1): f.add(rbox(0.13, 0.40, 2.30, 0.014, 2, "z"), "granite", T(sx * 0.765, 0, 1.10)); f.add(rbox(0.13, 0.40, 2.36, 0.014, 2, "z"), "granite", T(GATE_X, 9.0 + sx * 0.645, GATE_Z + 1.13) @ Rz(PI / 2))
    f.add(rbox(1.90, 0.42, 0.18, 0.016, 2), "granite", T(0, 0, 2.20)); f.add(rbox(1.64, 0.44, 0.14, 0.016, 2), "bluestone", T(0, 0, -0.045)); f.add(rbox(1.66, 0.42, 0.18, 0.016, 2), "granite", T(GATE_X, 9.0, GATE_Z + 2.32) @ Rz(PI / 2)); f.add(rbox(1.40, 0.44, 0.16, 0.016, 2), "bluestone", T(GATE_X, 9.0, GATE_Z - 0.055) @ Rz(PI / 2)); weather(f.build(D), 0.06, 0.003, 0.012); f = Builder("door_irons")
    for x in (-0.76, 0.76): [f.add(rbox(0.05, 0.10, 0.05, 0.006), "iron", T(x, 0.245, 1.02 + k)) for k in (-0.066,)]; f.add(rbox(0.05, 0.02, 0.16, 0.005), "iron", T(x, 0.305, 1.00))                             # hooks for the bars
    for y in (8.38, 9.62): f.add(rbox(0.10, 0.05, 0.05, 0.006), "iron", T(GATE_X + 0.245, y, GATE_Z + 0.984)); f.add(rbox(0.02, 0.05, 0.16, 0.005), "iron", T(GATE_X + 0.305, y, GATE_Z + 1.03))
    f.build(D)
    for tag, sx in (("l", -1), ("r", 1)): o = plank_leaf(f"west_door_{tag}", 0.692, 2.06, D, (sx * 0.695, 0.13, 0.035), -sx, lip=sx < 0); poses(o, open=(o.location, (0, 0, -sx * 1.78)), shut=(o.location, (0, 0, 0))); o.rotation_euler = (0, 0, -sx * 1.78)
    lean = lambda x, y, h, t, a: ((x + math.cos(a) * h * math.sin(t), y + math.sin(a) * h * math.sin(t), h * math.cos(t)), (0, t - PI / 2, a))                                   # standing on its end at (x, y), leaning over towards direction a
    for n, L, shut, op, now in (("west_door_bar", 1.62, ((0, 0.272, 1.02), (0, 0, 0)), lean(-1.13, 0.50, 0.81, 0.19, -PI / 2), 1), ("north_gate_bar", 1.36, ((GATE_X + 0.272, 9.0, GATE_Z + 1.05), (0, 0, PI / 2)), lean(-7.35, 9.60, 0.68, 0.18, PI / 2), 0)): b = Builder(n); b.add(rbox(L, 0.045, 0.080, 0.010, 2, "x"), "plank"); o = b.build(D); poses(o, shut=shut, open=op); o.location, o.rotation_euler = (shut, op)[now]
    for tag, sy in (("l", -1), ("r", 1)): o = plank_leaf(f"north_gate_{tag}", 0.572, 2.16, D, (GATE_X + 0.13, 9.0 + sy * 0.575, GATE_Z + 0.035), -sy, lip=sy < 0); poses(o, open=(o.location, (0, 0, PI / 2 + sy * 1.75)), shut=(o.location, (0, 0, PI / 2))); o.rotation_euler = (0, 0, PI / 2)

def hidden_slab():
    """The way to the Apothecary: a dressed slab with a gourd on it (the doctor's sign), which slides sideways into the rock."""
    c = C("Hidden way"); a = math.atan2(SLAB_N[1], SLAB_N[0]) + PI / 2; M = T(*SLAB, 0) @ Rz(a); b = Builder("tunnel_frame"); r = np.random.default_rng(3)
    for sx in (-1, 1): b.add(rbox(0.30, 0.44, 2.10, 0.035, 2, "z"), "slab", M, T(sx * 0.635, 0.08, 1.02))
    b.add(rbox(1.70, 0.46, 0.36, 0.04, 2), "slab", M, T(0, 0.08, 2.14)); b.add(rbox(1.10, 0.36, 0.12, 0.02, 2), "bluestone", M, T(0, 0.06, -0.055)); weather(b.build(c), 0.045, 0.008, 0.022)
    g = artwork.Relief(0.50, 0.86, 0.003); g.dome(0, -0.17, 0.165, 0.165, 0, 0, 0.046); g.dome(0, 0.075, 0.105, 0.105, 0, 0, 0.038); g.stem([(0, 0.17), (0.01, 0.23), (0.05, 0.28), (0.11, 0.27)], 0.014, 0.014); g.leaf(0.04, 0.27, 0.13, 2.6); g.leaf(0.03, 0.26, 0.12, 0.2); g.curl(-0.11, 0.21, 0.045, 0.3, 1.4, 0.006); g.ring(0, -0.02, 0.36, 0.010); hall.REL["gourd"] = g
    s = Builder("tunnel_slab"); s.add(rbox(1.02, 0.11, 1.95, 0.016, 2, "z"), "slab", T(0, 0, 0.98), rnd=0.35); s.add(hall.relief("gourd", 2), "touched", T(0, -0.050, 1.22), rnd=0.35); o = weather(s.build(c), 0.03, 0.004, 0.014, lambda x, y, z: np.hypot(x, z - 1.2) < 0.42); shut = SLAB + 0.02 * SLAB_N; side = np.array([math.cos(a), math.sin(a)]); op = shut - side * 0.86; rot = (0, 0, a); poses(o, shut=((*shut, 0.0), rot), open=((*op, 0.0), rot)); o.location = (*shut, 0.0); o.rotation_euler = rot
    t = Builder("tunnel_steps"); P = rock.CURVES["tunnel"]; n = 7; q = np.linspace(0.36, 0.80, n + 1)
    for k in range(n): i = int(q[k] * (len(P) - 1)); u = P[min(i + 3, len(P) - 1), :2] - P[i, :2]; t.add(rbox(1.5, 0.44, 0.30, 0.02, 2), "bluestone", T(P[i, 0], P[i, 1], -0.165 * (k + 1) - 0.15) @ Rz(math.atan2(u[1], u[0]) + PI / 2) @ Rx(r.normal(0, 0.01)))
    t.build(c)

def name_stone():
    """留音, cut into a smoothed stone over the mouth of the cave and filled with red."""
    g = artwork.Relief(1.16, 0.56, 0.003); g.text(NAME[::-1], 0.42, cx=-0.25, h=0.010, dx=0.50); hall.REL["name"] = g; r = np.random.default_rng(9); b = Builder("name_stone")
    hits = [ray((0.30 + u, 1.0, 2.96 + v), (0, 1, 0)) for u in np.linspace(-0.7, 0.7, 9) for v in np.linspace(-0.35, 0.35, 5)]; y = np.percentile([h[0][1] for h in hits if h], 6)                                        # it stands clear of the rock round it
    a = np.linspace(0, 2 * PI, 40)[:-1]; o = [(0.70 * math.copysign(abs(math.cos(t)) ** 0.45, math.cos(t)) * (1 + r.normal(0, 0.012)), 0.355 * math.copysign(abs(math.sin(t)) ** 0.45, math.sin(t)) * (1 + r.normal(0, 0.02))) for t in a]; b.add(extrude(o, 0.60, 0.03), "stele_stone", T(0, 0.30, 0)); b.add(hall.relief("name", 1), "cinnabar", T(0, -0.0005, 0)); o = put(b, "Garden walls", (0.30, y - 0.05, 2.96), (0.07, 0, 0.0), 40); weather(o, 0.04, 0.012, 0.030, lambda x, y, z: (y < 0.004) & (np.abs(x) < 0.52) & (np.abs(z) < 0.24))


# ------------------------------------------------------------------ floors
def floors():
    c = C("Floors"); b = Builder("flagstones"); r = np.random.default_rng(6)
    stones_ = rock.flagstones()
    for j, q in enumerate(stones_):
        if j in LOOSE_PAVING: continue
        m = q.mean(0); g = extrude(q - m, 0.10, 0.009).at(Rx(-PI / 2)); b.add(g, "paver", T(m[0], m[1], -0.050 + r.normal(0, 0.0035)) @ Rx(r.normal(0, 0.006)) @ Ry(r.normal(0, 0.006)))
    weather(b.build(c, 40), 0.075, 0.0028, 0.011); p = Builder("steps_to_the_gate")
    for k in range(2): [p.add(rbox(0.31, 1.15, 0.18, 0.016, 2, "y"), "bluestone", T(-7.90 - 0.28 * k, 9.0 + sy * 0.58, 0.14 * (k + 1) - 0.09 + r.normal(0, 0.002))) for sy in (-1, 1)]
    for i in range(2): [p.add(rbox(0.50, 0.80, 0.18, 0.016, 2), "bluestone", T(-8.54 - 0.505 * i, 9.0 + sy * 0.81, GATE_Z - 0.09 + r.normal(0, 0.002))) for sy in (-1, 0, 1)]
    weather(p.build(c), 0.05, 0.004, 0.018); n = 0.07; X, Y = np.meshgrid(np.arange(-7.9, 3.2, n), np.arange(0.12, 16.6, n), indexing="ij"); ok = rock.inside(X, Y, 0.55) | ((np.abs(X) < 1.4) & (Y < 0.9)); Z = -0.013 + 0.007 * rock.sample(rock.FINE, np.column_stack([X.ravel(), Y.ravel(), 0 * X.ravel()]), 1.1).reshape(X.shape)
    i = np.arange(X.size).reshape(X.shape); q = ok[:-1, :-1] & ok[1:, :-1] & ok[1:, 1:] & ok[:-1, 1:] & ~things.over_pits(X, Y, [stones_[j] for j in LOOSE_PAVING]); s = Builder("floor_bed"); [things.pit(s, stones_[j]) for j in LOOSE_PAVING]; s.add(Geo(np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i[:-1, :-1][q], i[1:, :-1][q], i[1:, 1:][q], i[:-1, 1:][q]], 1)), "bed", rnd=0.0); s.add(rbox(1.06, 2.6, 0.30, 0.02), "bed", T(-8.85, 9.0, GATE_Z - 0.178)); lay_flat(s.build(c, 80)); [things.paving_stone(k + 1, stones_[j]) for k, j in enumerate(LOOSE_PAVING)]

def shore(B):
    """Rounded stones along the water's edge, with a flat landing stone where the boat lies."""
    c = C("Pond"); r = np.random.default_rng(14); L = [[] for _ in B]; y = 7.9
    while y < 12.7:
        if not 11.02 < y < 11.78: x = float(rock.shoreline(y)); s = r.uniform(0.17, 0.27); L[int(r.integers(4))].append(T(x + r.uniform(-0.02, 0.07), y, -0.04) @ Rz(r.uniform(0, 6.3)) @ S(s * 1.15, s, s * r.uniform(0.45, 0.65)))
        y += r.uniform(0.25, 0.36)
    for _ in range(26): y = r.uniform(8.2, 12.4); s = r.uniform(0.10, 0.30); L[int(r.integers(4))].append(T(float(rock.shoreline(y)) + r.uniform(0.18, 0.42), y, WATER + r.uniform(-0.10, 0.02)) @ Rz(r.uniform(0, 6)) @ S(s, s, s * 0.7))
    for k in range(4): scatter(f"shore_stones_{k}", B[k], L[k], c)
    b = Builder("landing_stone"); b.add(rbox(0.52, 0.80, 0.16, 0.025, 2, "y"), "bluestone", T(2.93, 11.40, -0.065)); b.add(revolve([(0, -0.1), (0.075, -0.1), (0.070, 0.16), (0.090, 0.20), (0.085, 0.27), (0.05, 0.31), (0, 0.32)], 20), "granite", T(2.83, 11.93, 0)); weather(b.build(c), 0.04, 0.005, 0.02)


# ------------------------------------------------------------------ pond and far bank
def bank(x, y):
    """Height of the ground round the pond outside the rock."""
    x, y = np.asarray(x, float), np.asarray(y, float); d = np.minimum(np.minimum(16.5 - x, y - 1.6), 21.0 - y) + (garden._noise2(x, y, 3.6, 5) - 0.5) * 3.0; k = np.clip((0.7 - d) / 1.8, 0, 1); k = k * k * (3 - 2 * k); return -1.45 * (1 - k) + (0.05 + 0.35 * (garden._noise2(x, y, 5.0, 21) - 0.5)) * k

def pond(K, B, species):
    c = C("Pond"); n = 150; X, Y = np.meshgrid(np.linspace(6.2, 22.2, n + 1), np.linspace(-0.2, 24.2, n + 1), indexing="ij"); f = lambda a, b_: (a * (n + 1) + b_).ravel(); i, j = np.meshgrid(np.arange(n), np.arange(n), indexing="ij"); r = np.random.default_rng(31)
    b = Builder("far_bank"); b.add(Geo(np.stack([X, Y, bank(X, Y)], -1).reshape(-1, 3), np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1)), "earth", rnd=0.0); b.build(c, 80); w = Builder("pond_water"); w.add(sheet(lambda U, V: (2.6 + 19.6 * U, -0.2 + 24.4 * V, np.full_like(U, WATER)), 1, 1), "water", rnd=0.0); w.build(c)
    P = [(x, y) for x, y in zip(r.uniform(7.0, 21.5, 9000), r.uniform(0.5, 23.5, 9000)) if abs(bank(x, y) - WATER) < 0.10]; S_ = []
    for x, y in P:
        s = r.uniform(0.18, 0.55)
        if all((x - q[0]) ** 2 + (y - q[1]) ** 2 > (0.4 + 0.5 * q[2]) ** 2 for q in S_): S_.append((x, y, s))
    L = [[] for _ in B]; [L[int(r.integers(4))].append(T(x, y, WATER + 0.05) @ Rz(r.uniform(0, 6.3)) @ S(s, s * r.uniform(0.7, 1), s * r.uniform(0.5, 0.8))) for x, y, s in S_]; [scatter(f"bank_stones_{k}", B[k], L[k], c) for k in range(4)]
    x, y = r.uniform(7, 21.6, 16000), r.uniform(0.3, 23.6, 16000); z = bank(x, y); k = z > WATER + 0.05; scatter("bank_grass", K["grass_clump"], [T(a, b_, h - 0.02) @ Rz(q) @ S(s) for a, b_, h, q, s in zip(x[k], y[k], z[k], r.uniform(0, 6, k.sum()), r.uniform(0.6, 1.4, k.sum()))][::4], c)
    x, y = r.uniform(7.6, 19, 2600), r.uniform(1, 22, 2600); k = (bank(x, y) < -0.9) & (garden._noise2(x, y, 3.0, 61) > 0.56) & (np.hypot(x - 7, y - 10.5) > 1.6); scatter("lotus_pads", K["lotus_pad"], [T(a, b_, WATER + 0.006 + 0.004 * r.random()) @ Rz(q) @ S(r.uniform(0.6, 1.4)) for a, b_, q in zip(x[k], y[k], r.uniform(0, 6, k.sum()))], c)
    k = np.flatnonzero(k)[::11]; scatter("lotus_flowers", K["lotus_flower"], [T(x[i], y[i], WATER + r.uniform(0.12, 0.34)) @ Rz(r.uniform(0, 6)) @ S(r.uniform(1, 1.5)) for i in k], c)
    for sp, x, y, s in (("willow", 16.9, 11.9, 0.80), ("willow", 17.6, 6.4, 0.90), ("maple", 18.6, 15.2, 0.9), ("bamboo_0", 20.6, 11.3, 1.0), ("bamboo_1", 20.6, 6.0, 0.95), ("bamboo_0", 20.4, 17.0, 1.05), ("willow", 15.0, 22.4, 0.9)): place(sp, species[sp], T(x, y, float(bank(x, y)) - 0.05) @ Rz(x * 3 + y) @ S(s), c)


# ------------------------------------------------------------------ growing things
def ivy_templates(tc):
    """Hanging strands of ivy in three lengths, a fern, and a thin hanging root."""
    K = {}; r = np.random.default_rng(44)
    def leaf(s): v = [(0, 0, 0)] + [(s * q * math.sin(a), s * q * math.cos(a), -0.10 * s * abs(a)) for a, q in ((-2.3, 0.55), (-1.5, 0.75), (-1.0, 0.45), (-0.55, 0.85), (-0.25, 0.60), (0, 1.15), (0.25, 0.60), (0.55, 0.85), (1.0, 0.45), (1.5, 0.75), (2.3, 0.55))]; return Geo(v, t=[(0, k + 2, k + 1) for k in range(10)])
    for i, L in enumerate((0.55, 1.05, 1.7)):
        b = Builder(f"tpl_ivy_{i}"); t = np.linspace(0, 1, 16); P = np.stack([0.05 * np.sin(t * 6 + i), 0.04 * np.sin(t * 4.4 + 2 * i), -L * t], 1); b.add(tube(P, np.linspace(0.0045, 0.0014, 16), 5), "root", rnd=0.2); G = []
        for k in range(int(30 * L)): u = r.uniform(0.02, 1); p = [np.interp(u, t, P[:, q]) for q in range(3)]; a = r.uniform(0, 2 * PI); G.append(leaf(r.uniform(0.030, 0.055) * (1.15 - 0.4 * u)).at(T(*p), Rz(a), T(0, 0.022, 0), Rx(-r.uniform(0.5, 1.4)), Ry(r.normal(0, 0.3))))
        b.add(join(G), "ivy_leaf", rnd=0.0); IVY[f"ivy_{i}"] = list(b.items); b.build(tc, 60)
    b = Builder("tpl_fern"); G = []
    for k in range(9):
        a = k * 0.7 + r.normal(0, 0.15); L = r.uniform(0.20, 0.34); t = np.linspace(0, 1, 13); y = L * t * 0.9; z = L * (0.95 * t - 0.95 * t ** 2.2)
        for q in range(1, 13): w = 0.075 * math.sin(min(1, t[q] * 1.15 + 0.12) * PI * 0.92) * L / 0.3; [G.append(Geo([(0, y[q] - 0.007, z[q]), (sg * w, y[q] + 0.018, z[q] - 0.012), (0, y[q] + 0.009, z[q])], t=[(0, 1, 2) if sg > 0 else (0, 2, 1)]).at(Rz(a))) for sg in (-1, 1)]
    b.add(join(G), "fern_leaf", rnd=0.0); K["fern"] = b.build(tc, 60); return K

def greenery(K, I, species):
    """Ivy and ferns where the sky reaches the rock, roots through the hole in the roof, and bamboo in the forecourt."""
    c = C("Greenery"); r = np.random.default_rng(23); P, N, A = SKIN; q = r.choice(len(P), 200000, p=A / A.sum()); P, N = P[q], N[q]
    court = (np.hypot((P[:, 0] - 0.2) / 2.9, (P[:, 1] - 1.7) / 2.5) < 1) & (P[:, 1] > 0.3); cl = (P[:, 0] < -4.5) & (np.abs(P[:, 1] - 9.0) < 1.6); sk = np.hypot(P[:, 0] - 0.75, P[:, 1] - 10.1) < 1.15; gate = (P[:, 0] > 5.6) & (np.abs(P[:, 1] - 10.5) < 2.4); M = {k: [] for k in ("ivy_0", "ivy_1", "ivy_2", "fern")}
    near = [q[:2] for q in SPOTS]
    def hang(mask, count, lens):
        D = np.min([np.hypot(P[:, 0] - a, P[:, 1] - b) for a, b in near], 0); mask = mask & (D > 0.62)                       # never right before somebody's eyes
        for i in np.flatnonzero(mask)[:count]: k = int(r.choice(3, p=lens)); M[f"ivy_{k}"].append(T(*(P[i] + N[i] * 0.03)) @ Rz(r.uniform(0, 6)) @ Rx(r.normal(0, 0.06)) @ S(r.uniform(0.8, 1.25)))
    hang(court & (P[:, 2] > 2.0) & (N[:, 2] < 0.7), 150, (0.45, 0.4, 0.15)); hang(cl & (P[:, 2] > 2.6), 130, (0.4, 0.4, 0.2)); hang(sk & (P[:, 2] > 3.75) & (P[:, 2] < 5.0), 42, (0.3, 0.45, 0.25)); hang(gate & (P[:, 2] > 1.7) & (P[:, 2] < 3.2), 90, (0.45, 0.4, 0.15))
    curtains = {k: things.ivy_over(k, P, N, r) for k, h in rock.HOLLOWS.items() if h[4] == "ivy"}; free = np.min([np.linalg.norm(P - (rock.hollow(k)[0] + [0, 0, 0.2]), axis=1) for k in rock.HOLLOWS], 0) > 0.62; ledge = free & (N[:, 2] > 0.45) & (P[:, 2] > 0.12) & (P[:, 2] < 3.4)
    for mask, m in ((court & ledge, 46), (cl & ledge, 40), ((P[:, 0] > 2.6) & (P[:, 2] < 0.9) & ledge, 10)): M["fern"] += [T(*P[i]) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.6, 1.2)) for i in np.flatnonzero(mask)[:m]]
    ferns = M.pop("fern")
    things.ivy(M, curtains)
    for j, o in enumerate(PL["fern_02"]): scatter(f"ferns_{j + 1}", o, [m @ S(0.62) for m in ferns[j::4]], c)
    x, y = r.uniform(-9, 3.2, 40000), r.uniform(0.25, 3.6, 40000); y[20000:] = r.uniform(7.9, 10.2, 20000); x[20000:] = r.uniform(-7.7, -4.6, 20000); ok = rock.inside(x, y, -0.02) & ~rock.inside(x, y, -0.20) & (np.abs(x) > 0.75) ; i = np.flatnonzero(ok)[:300]; Q = [T(x[k], y[k], -0.012) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.6, 1.3)) for k in i]; [scatter(f"edge_grass_{j + 1}", o, Q[j:200:4], c) for j, o in enumerate(PL["grass_medium_02"])]; [scatter(f"edge_weeds_{j + 1}", o, Q[200 + j::4], c) for j, o in enumerate(PL["weed_plant_02"])]
    x, y = r.uniform(-7.4, 3.0, 60000), r.uniform(0.3, 16.0, 60000); ok = rock.inside(x, y, 0.10) & ~rock.inside(x, y, -0.24); i = np.flatnonzero(ok)[:420]; L = [[] for _ in range(5)]                    # broken stone that fell from the walls and gathers at their foot
    for k in i: w = 0.035 + 0.15 * r.random() ** 3; L[int(r.integers(5))].append(T(x[k], y[k], 0.16 * w) @ Rz(r.uniform(0, 6.3)) @ Rx(r.normal(0, 0.4)) @ S(w / 1.3))
    things.hand_stones(L)
    for j in range(5): scatter(f"fallen_stones_{j + 1}", CRUMBS[j], L[j], c)
    b = Builder("hanging_roots")
    for k in range(13):
        a = k * 2 * PI / 13 + r.normal(0, 0.2); o = np.array([0.80 + 0.55 * math.cos(a), 10.15 + 0.55 * math.sin(a), 4.35]); pts, rad, _ = garden.limb(o, [r.normal(0, 0.2), r.normal(0, 0.2), -1], r.uniform(0.7, 1.7), r.uniform(0.008, 0.020), 0.0025, 12, 0.22, -0.02, r); b.add(tube(pts, rad, 7), "root")
    b.build(c, 60)
    for sp, x, y, s, a in (("bamboo_1", -1.62, 0.85, 0.62, 0.4), ("bamboo_0", 2.05, 0.70, 0.50, 2.0)): place("court_" + sp, species[sp], T(x, y, -0.1) @ Rz(a) @ S(s), c)
    place("roof_maple", species["maple"], T(-0.9, 9.3, 4.55) @ Rz(1.0) @ S(0.62), c)


# ------------------------------------------------------------------ what shows through the doors
def beyond(species):
    """Stand-ins for the neighbours. Hide each collection once the real room is loaded beside this one."""
    c = C("Beyond the west door"); b = Builder("lane_stub"); r = np.random.default_rng(23); y = -5.0
    while y < -0.2:
        d = r.uniform(0.40, 0.56); x = -0.80
        while x < 0.84: w = min(r.uniform(0.55, 0.95), 0.90 - x); b.add(rbox(w - 0.012, d - 0.012, 0.12, 0.012, 2), "paver", T(x + w / 2, min(y + d / 2, -0.45 + d / 2), -0.06 + r.normal(0, 0.003))); x += w
        y += d
    for x in (-0.90, 1.0): b.add(rbox(0.34, 5.0, 3.4, 0.01), "plaster", T(x, -2.66, 1.4)); b.add(rbox(0.62, 5.0, 0.10, 0.02), "roof_tile", T(x, -2.66, 3.15)); b.add(rbox(0.22, 5.0, 0.26, 0.05, 2), "roof_tile", T(x, -2.66, 3.3))
    b.add(rbox(1.9, 0.30, 3.4, 0.01), "plaster", T(0, -5.1, 1.4)); lay_flat(b.build(c))
    c = C("Beyond the north gate"); b = Builder("path_stub"); y = 4.0
    while y < 14.0:
        d = r.uniform(0.42, 0.62); x = -12.3
        while x < -9.5: w = min(r.uniform(0.6, 1.1), -9.44 - x); b.add(rbox(w - 0.012, d - 0.012, 0.12, 0.012, 2), "paver", T(x + w / 2, y + d / 2, GATE_Z - 0.075 + r.normal(0, 0.003))); x += w
        y += d
    b.add(rbox(6.5, 14.0, 0.1, 0.01), "earth", T(-12.8, 9.0, GATE_Z - 0.16)); w = Builder("path_wall"); tl = []; wall(w, (-14.6, 2.0), (-14.6, 16.0), 3.7, tl, 0.0); [w.add(rbox(5.2, 0.3, 3.4, 0.01), "plaster", T(-12.0, y, 2.0)) for y in (2.0, 16.0)]; lay_flat(w.build(c)); lay_flat(b.build(c)); scatter("path_wall_coping", OA.TPL["cover"], tl, c)
    for sp, x, y, s in (("bamboo_0", -13.6, 7.4, 0.8), ("bamboo_1", -13.5, 11.3, 0.9)): place("path_" + sp, species[sp], T(x, y, GATE_Z - 0.1) @ Rz(y) @ S(s), c)


def eyes():
    """Points people look from: a net over the floor at two heights, plus the boat and the ground outside the gate."""
    x, y = [q.ravel() for q in np.meshgrid(np.arange(-8.4, 3.2, 0.45), np.arange(0.3, 16.2, 0.45), indexing="ij")]; k = rock.inside(x, y, -0.36); p = [(a, b, h) for a, b in zip(x[k], y[k]) for h in (0.75, 1.62)]; return np.array(p + [(4.4, 11.4, 0.95), (4.9, 10.4, 0.6), (5.6, 10.5, 0.8), (0, -0.8, 1.6), (-8.6, 9.0, 2.0), (-8.0, 9.0, 1.8), (-4.0, 5.0, 1.2), (-4.4, 4.5, 0.8), (-4.9, 4.0, 0.0)])

def build(step=0.05, cache=None):
    global TREE, SKIN, PL, CRUMBS
    tc = C("Templates"); c = C("Rockery"); stones.load(tc); d, keep, ax = rock.shape(step); stones.stack(stones.Field(d, ax), stones.Field(keep, ax), eyes(), cache=cache); Q = rock.flagstones(); LOOSE_PAVING[:] = things.loose_paving(Q); co = rock.core("rockery_core", c, d, ax, [Q[j] for j in LOOSE_PAVING]); stones.lay(c); things.cover_stones(stones.Field(d, ax), stones.Field(keep, ax)); TREE, SKIN = stones.surface(co); PL = stones.plants(tc); CRUMBS = stones.crumbs(tc)
    K = garden.foliage_templates(tc); I = ivy_templates(tc); B = [S["ob"] for S in stones.STONES[6:10]]; species = {}
    for name, fn, a in (("willow", garden.willow, (5,)), ("maple", garden.broadleaf, (21, "maple", 4.4)), ("bamboo_0", garden.bamboo_clump, (51, 13)), ("bamboo_1", garden.bamboo_clump, (52, 13))): c = bpy.data.collections.new(name); tc.children.link(c); fn(name, c, K, *a); species[name] = c
    doors(); hidden_slab(); name_stone(); floors(); shore(B); pond(K, B, species); greenery(K, I, species); things.build(); beyond(species)
