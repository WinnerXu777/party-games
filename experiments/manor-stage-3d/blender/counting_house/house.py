"""The building: walls, timber frame, low ceiling with the loft above it, the counter with its bars, doors, windows, the lane outside and the yard behind.

Local axes are the Opera Stage's own, moved to MANOR in build.py: X = 0 is the middle of the room, -Y is south, floor at Z = 0, metres.

    y -1.7 to -0.2  lane shared with the Ancestral Hall     x 4.10, y 0      front door, from the lane
    y  0.2 to 2.4   the public side                         x -2.76, y 3.0   counter gate
    y  2.4 to 3.0   the counter and its bars                x 3.92, y 7.8    back door, to the yard
    y  3.0 to 7.7   the clerks' side                        x 5.00, y 10.1   yard gate, towards the Sutra Pavilion
"""
import math
import bpy
import numpy as np
from mathutils import Matrix
from ancestral_hall import hall as HH
from ancestral_hall.hall import poses, relief
from opera_stage import architecture as OA, kit
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, around, ball, extrude, join, place, rbox, revolve, scatter, sheet, tube
from . import joinery as J
from .things import corner, hide, spot, thing, wall
from .wear import R as WR, blotch, chunk, column, drift, hewn, render, slab, torn

PI = math.pi
rng = np.random.default_rng(57)
C = kit.collection
XW, YS, YN = 4.75, 0.17, 7.70                                      # inner faces of the walls
XC, YC = (-4.62, -1.60, 1.60, 4.62), (0.32, 2.72, 7.55)            # column lines
ROOF = [(-0.66, 3.22), (-0.17, 3.45), (3.80, 5.36), (7.92, 3.45), (8.55, 3.18)]
LOFT = 3.10                                                        # top of the loft floor
HATCH = (-4.36, 0.60, -3.44, 1.80)                                 # opening in the ceiling: x0, y0, x1, y1
GATE = (-3.22, -2.30)                                              # gap at the end of the counter
FRONT, BACK, YARD_GATE = (3.62, 4.58), (3.42, 4.42), (9.60, 10.60) # door openings
TOP = 1.08                                                         # height of the counter
WINDOWS = {"west": (-4.10, -2.10), "centre": (-1.26, 1.26), "east": (1.95, 2.95)}; SILL, HEAD = 0.95, 2.42
HALL = T(-6.6, -7.6, 0) @ Rz(-PI / 2)                              # the Ancestral Hall's axes, seen from here

def roof_z(y): p = np.array(ROOF); return np.interp(y, p[:, 0], p[:, 1])

def put(b, coll, loc=(0, 0, 0), rot=(0, 0, 0), angle=48.0): ob = b.build(C(coll), angle); ob.location = loc; ob.rotation_euler = rot; return ob

def pierced(b, M, L, H, th, holes, mat="plaster", z0=0.0):
    """Straight wall from x = 0 to L with rectangular openings (x0, x1, z0, z1)."""
    xs = sorted({0.0, L, *[h[0] for h in holes], *[h[1] for h in holes]})
    for x0, x1 in zip(xs[:-1], xs[1:]):
        z = z0
        for h in sorted((h for h in holes if h[0] <= x0 + 1e-6 and h[1] >= x1 - 1e-6), key=lambda h: h[2]):
            if h[2] > z + 1e-6: b.add(rbox(x1 - x0, th, h[2] - z, 0.001), mat, M, T((x0 + x1) / 2, 0, (z + h[2]) / 2))
            z = h[3]
        b.add(rbox(x1 - x0, th, H - z, 0.001), mat, M, T((x0 + x1) / 2, 0, (z + H) / 2))


# ------------------------------------------------------------------ shell
LOOSE = [(-1.75, 6.20, 0.86), (2.72, 6.95, 0.70), (-0.60, 3.70, 0.80), (2.72, 3.85, 0.70)]      # loose floorboards: middle x, wanted y, length. Each lies between two joists, over a hollow
LOOSE_BRICKS = [(3, 1), (9, 4), (18, 2)]                           # loose floor bricks on the public side: column, row
PULLED = [(7, 27), (9, 11), (23, 34)]                              # bricks that pull out of the south wall: course, place in the course
WALK = [((4.1, 0.4), (3.6, 1.6)), ((3.6, 1.6), (-2.6, 1.7)), ((-2.7, 1.6), (-2.75, 3.4)), ((0.0, 1.9), (0.0, 2.3))]      # where feet have gone for a hundred years

def hollow(x, y):
    """How far the floor bricks are worn down along the way people walk."""
    d = 9.0
    for (x0, y0), (x1, y1) in WALK: k = np.clip(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2), 0, 1); d = np.minimum(d, np.hypot(x - x0 - k * (x1 - x0), y - y0 - k * (y1 - y0)))
    return 0.0075 * np.exp(-(d / 0.42) ** 2)

def floors():
    c = C("House shell"); b = Builder("floor_bricks"); r = np.random.default_rng(12); s = 0.44; nx = 22; ny = 7; d = 2.86 / ny; pits = []
    for i in range(nx):
        for j in range(ny):
            X, Y = (i - (nx - 1) / 2) * s, YS - 0.02 + (j + 0.5) * d; F = T(X, Y, r.normal(0, 0.0016)) @ Rx(r.normal(0, 0.0032)) @ Ry(r.normal(0, 0.0032)); k = float(r.random())
            if (i, j) in LOOSE_BRICKS:
                n = LOOSE_BRICKS.index((i, j)) + 1; q = Builder(f"loose_floor_brick_{n}"); q.add(slab(s - 0.014, d - 0.014, 0.05, 0.005, 0.8, 0)[0], "floor_brick", rnd=k); o = put(q, "House shell", (X, Y, 0.002 - float(hollow(X, Y))), (0.007, -0.006, 0.010)); a, e = tuple(o.location), tuple(o.rotation_euler); poses(o, shut=(a, e), open=((a[0] + 0.43, a[1] + 0.06, 0.060), (0.0, 0.0, 0.42)))
                pits.append((X, Y)); thing(f"loose_floor_brick_{n}", "loose floor brick", "松动的地砖", "open search", None, [(o.name, "brick", "leaf")], (None, (X, Y, -0.13), (0.30, 0.28, 0.14)), sound="stone"); continue
            for g in slab(s - 0.006, d - 0.006, 0.05, 0.0032): g = g.at(F); g.v[:, 2] -= hollow(g.v[:, 0], g.v[:, 1]); b.add(g, "floor_brick", rnd=k)
    b.build(c); b = Builder("floor_boards"); y = 3.02; nails = []; loose = {}
    while y < YN + 0.05:
        w = r.uniform(0.17, 0.25); x = -XW - r.uniform(0.0, 2.0)
        while x < XW:
            L = r.uniform(2.4, 3.8); x1 = min(x + L, XW + 0.05); x0 = max(x, -XW - 0.05); parts = [(x0, x1)]
            for k, (lx, ly, ll) in enumerate(LOOSE):
                if k not in loose and y + w > ly and x0 < lx - ll / 2 + 0.02 and x1 > lx + ll / 2 - 0.02: loose[k] = (y + w / 2, w); parts = [(x0, lx - ll / 2), (lx + ll / 2, x1)]
            for p0, p1 in parts: p1 - p0 > 0.05 and (b.add(hewn(p1 - p0 - r.uniform(0.002, 0.007), w - r.uniform(0.004, 0.009), 0.05, 0.0045, 0.0007, 0.001, r.normal(0, 0.0016), step=0.55, chips=int(r.random() < 0.6), checks=int(r.random() < 0.45)), "floor_board", T((p0 + p1) / 2, y + w / 2, -0.025 + r.normal(0, 0.0012)) @ Rx(r.normal(0, 0.004))), nails.extend(T(q + r.normal(0, 0.006), y + w * f, 0.0004) @ Rz(r.uniform(0, 3)) for q in (p0 + 0.05, (p0 + p1) / 2, p1 - 0.05) for f in (0.24, 0.76)))
            x += L
        y += w
    b.add(rbox(9.9, 4.9, 0.05, 0.01), "soil", T(0, 5.4, -0.26)); [b.add(hewn(0.10, 4.6, 0.10, 0.010), "timber", T(q, 5.35, -0.105)) for q in np.linspace(-4.5, 4.4, 9)]; assert len(loose) == len(LOOSE), loose
    pierced(b, T(-4.95, -0.15, -0.085) @ Rx(-PI / 2), 9.9, 3.2, 0.05, [(X + 4.95 - 0.17, X + 4.95 + 0.17, Y + 0.15 - 0.16, Y + 0.15 + 0.16) for X, Y in pits], "soil")
    for X, Y in pits: b.add(rbox(0.40, 0.38, 0.03, 0.004), "soil", T(X, Y, -0.225)); [b.add(rbox(0.03, 0.35, 0.16, 0.004), "soil", T(X + q * 0.185, Y, -0.14)) for q in (-1, 1)]; [b.add(rbox(0.40, 0.03, 0.16, 0.004), "soil", T(X, Y + q * 0.175, -0.14)) for q in (-1, 1)]
    b.build(c); n = Builder("tpl_floor_nail"); n.add(revolve([(0.0056, -0.001), (0.0036, 0.0014), (0, 0.0018)], 6), "iron", rnd=0); scatter("floor_nails", n.build(C("Templates")), nails, c)
    for k, (lx, _, ll) in enumerate(LOOSE):                         # short boards that are not nailed down
        y, w = loose[k]; o = Builder(f"loose_floorboard_{k + 1}"); o.add(hewn(ll - 0.012, w - 0.012, 0.046, 0.006, 0.0012, 0.001, 0.002, chips=3, checks=1, step=0.3), "floor_board"); o = put(o, "House shell", (lx, y, -0.021), (0.010, -0.008, 0.012 * (-1) ** k)); a, e = tuple(o.location), tuple(o.rotation_euler); poses(o, shut=(a, e), open=((a[0] + 0.10, a[1] + 0.40 * (1 if k in (0, 3) else -1), 0.029), (0, 0, 0.34)))
        thing(f"loose_floorboard_{k + 1}", "loose floorboard", "松动的地板", "open search", None, [(o.name, "board", "leaf")], (None, (lx, y, -0.145), (ll - 0.10, w - 0.02, 0.16)))
    y = loose[0][0]; p = Builder("floor_packet"); p.add(ball(0.095, 0.060, 0.032, 18, 9).warp(lambda v: v * (1 + 0.10 * np.sin(v[:, :1] * 70 + 1) * np.sin(v[:, 1:2] * 60))), "gown_lining"); [p.add(tube([(math.cos(t) * a_ * 1.03, math.sin(t) * b_ * 1.03, h_ * 1.03) for a_, b_, h_, t in q], 0.0028, 5, closed=True), "rope") for q in ([(0.095 * abs(math.cos(u)), 0.0, 0.032 * math.sin(u), 0.0 if math.cos(u) > 0 else PI) for u in np.linspace(0, 2 * PI, 17)[:-1]], [(0.0, 0.060 * abs(math.cos(u)), 0.032 * math.sin(u), PI / 2 if math.cos(u) > 0 else -PI / 2) for u in np.linspace(0, 2 * PI, 17)[:-1]])]; put(p, "House shell", (LOOSE[0][0] + 0.08, y, -0.20), (0.05, 0, 0.3)); thing("floor_packet", "something wrapped in cloth", "布包", "lift", sound="cloth")

PATCHES = {  # where the limewash and the mud under it have fallen away: x along the wall as you face it, height, half width, half height, share that is down to the brick
    "south": [(7.05, 0.52, 0.34, 0.26, 0.72), (6.15, 2.18, 0.20, 0.14, 0.0), (2.95, 0.66, 0.42, 0.20, 0.66), (0.80, 2.44, 0.17, 0.12, 0.0), (8.75, 1.62, 0.26, 0.34, 0.70), (5.0, 0.30, 0.20, 0.09, 0.0)],
    "west": [(6.55, 0.60, 0.30, 0.24, 0.70), (7.05, 1.75, 0.13, 0.17, 0.0), (0.22, 1.40, 0.12, 0.30, 0.55), (5.9, 2.18, 0.17, 0.10, 0.0), (2.9, 3.70, 0.36, 0.22, 0.7)],
    "east": [(0.55, 1.62, 0.24, 0.34, 0.68), (1.75, 1.98, 0.22, 0.13, 0.0), (6.55, 1.42, 0.26, 0.20, 0.64), (3.25, 0.66, 0.16, 0.12, 0.0), (3.4, 3.8, 0.4, 0.26, 0.7)],
    "north": [(8.10, 2.05, 0.10, 0.16, 0.0)],
    "lane": [(1.35, 0.52, 0.44, 0.26, 0.74), (3.1, 1.92, 0.22, 0.17, 0.0), (6.3, 0.72, 0.30, 0.34, 0.70), (7.35, 2.45, 0.24, 0.12, 0.0), (8.12, 0.55, 0.14, 0.26, 0.6)],
    "yard": [(2.45, 0.46, 0.30, 0.20, 0.72), (5.55, 0.42, 0.42, 0.20, 0.70), (7.85, 1.95, 0.16, 0.28, 0.6), (9.4, 0.6, 0.2, 0.25, 0.65)]}

FALLEN = []                                                        # foot of the wall under each patch: x, y, direction into the open, size, height

def walls(age=1.0):
    """Brick walls, plastered with mud and limewashed. The south wall is the lane wall of the Ancestral Hall; the gables rise to the roof."""
    c = C("House shell"); b = Builder("house_walls"); L = 2 * XW + 0.46; x0 = -L / 2; h = lambda a: a - x0; f = lambda a: -x0 - a; m = "wall_mortar"; old = PATCHES if age > 0.5 else dict.fromkeys(PATCHES, ()); FALLEN.clear(); W = [(a, z, SILL, HEAD) for a, z in WINDOWS.values()] + [(*BACK, -0.3, 2.14)]
    lb = [(-x0 - ((s_ + 0.5 * (c_ % 2)) * 0.25 + 0.125), (c_ + 0.5) * 0.066) for c_, s_ in PULLED] if age > 0.5 else []
    pierced(b, T(x0, 0, 0), L, 3.52, 0.292, [(h(FRONT[0]), h(FRONT[1]), -0.3, 2.14), (h(-0.12), h(0.12), 1.47, 1.73), *[(h(a) - 0.123, h(a) + 0.123, z_ - 0.031, z_ + 0.031) for a, z_ in lb]], m, z0=-0.3); b.add(rbox(0.30, 0.125, 0.32, 0.002), m, T(0, -0.0825, 1.60)); [b.add(rbox(0.30, 0.095, 0.12, 0.002), m, T(a, -0.0975, z_)) for a, z_ in lb]
    [b.add(rbox(sx_, 0.185, sz_, 0.003), "plank", T(x_, 0.077, z_)) for sx_, sz_, x_, z_ in ((0.24, 0.016, 0, 1.478), (0.24, 0.016, 0, 1.722), (0.016, 0.26, -0.112, 1.60), (0.016, 0.26, 0.112, 1.60))]; b.add(rbox(0.24, 0.010, 0.26, 0.002), "plank", T(0, -0.012, 1.60)); thing("wall_niche", "hole in the wall behind the fourth board", "墙洞", "search", None, [], (None, (0, 0.08, 1.60), (0.20, 0.14, 0.22)), sound="stone", at_wall=[0, YS, 1.60])
    for k, (a, z_) in enumerate(lb):
        q = Builder(f"loose_wall_brick_{k + 1}"); g = hewn(0.236, 0.110, 0.052, 0.005, 0.0014, 0, step=0.08, chips=2); q.add(g, "wall_brick"); o = put(q, "House shell", (a, YS - 0.021 - 0.055, z_), (0, 0, 0.012)); p = tuple(o.location); poses(o, shut=(p, (0, 0, 0.012)), open=((a + 0.30 * math.copysign(1, a), YS + 0.36, 0.034), (0.0, 0.0, 0.7))); thing(f"loose_wall_brick_{k + 1}", "loose brick", "松动的砖", "open search", None, [(o.name, "brick", "leaf")], (None, (a, 0.02, z_), (0.22, 0.13, 0.05)), sound="stone")
    pierced(b, T(x0, YN + 0.11, 0), L, 3.52, 0.172, [(h(a), h(z), z0, z1) for a, z, z0, z1 in W], m, z0=-0.3)
    render(b, T(-x0, YS, 0) @ Rz(PI), L, -0.3, 3.52, [(f(FRONT[1]), f(FRONT[0]), -0.3 + 0.001, 2.14), (f(0.12), f(-0.12), 1.47, 1.73)], old["south"], seed=1, skip=PULLED); render(b, T(x0, -YS, 0), L, -0.3, 3.52, [(h(FRONT[0]), h(FRONT[1]), -0.299, 2.14)], old["lane"], seed=2)
    render(b, T(x0, YN, 0), L, -0.3, 3.52, [(h(a), h(z), max(z0, -0.299), z1) for a, z, z0, z1 in W], old["north"], seed=3); render(b, T(-x0, YN + 0.22, 0) @ Rz(PI), L, -0.3, 3.52, [(f(z), f(a), max(z0, -0.299), z1) for a, z, z0, z1 in W], old["yard"], seed=4)
    D = YN - YS
    for sx in (-1, 1):
        ys = np.unique(np.r_[np.linspace(0.165, YN + 0.005, 13), 3.80])
        for y0, y1 in zip(ys[:-1], ys[1:]):
            strips = [(-0.3, 4.15)] if not (sx < 0 and y0 > 3.0 and y1 < 4.95) else [(-0.3, 3.62), (4.12, 4.15)]      # a small window in the west gable lights the loft
            for z0, z1 in [*strips[:-1], (strips[-1][0], None)]: zt = [z1] * 2 if z1 else [roof_z(y0) + 0.10, roof_z(y1) + 0.10]; v = [(sx * x, y, z) for x in (XW + 0.024, XW + 0.225) for y, z in ((y0, z0), (y1, z0), (y1, zt[1]), (y0, zt[0]))]; q = [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (2, 6, 7, 3)]; b.add(Geo(v, q if sx > 0 else [k[::-1] for k in q]), m)
    yw = [y for y in ys if y > 3.0][0], [y for y in ys if y < 4.95][-1]
    render(b, T(-XW, YS, 0) @ Rz(PI / 2), D, -0.3, 5.5, [(yw[0] - YS, yw[1] - YS, 3.62, 4.12)], old["west"], top=lambda x: roof_z(np.asarray(x) + YS) + 0.08, seed=5); render(b, T(XW, YN, 0) @ Rz(-PI / 2), D, -0.3, 5.5, [], old["east"], top=lambda x: roof_z(YN - np.asarray(x)) + 0.08, seed=6)
    for n, M in (("south", T(-x0, YS, 0) @ Rz(PI)), ("lane", T(x0, -YS, 0)), ("west", T(-XW, YS, 0) @ Rz(PI / 2)), ("east", T(XW, YN, 0) @ Rz(-PI / 2)), ("yard", T(-x0, YN + 0.22, 0) @ Rz(PI))):
        for x, z, rx, rz, deep in old[n]: q = M @ np.array([x, -0.055, 0, 1.0]); d = M @ np.array([0, -1.0, 0, 0]); z < 3 and FALLEN.append((q[0], q[1], d[0], d[1], rx * rz * (1 + deep), z))
    b.build(c); b = Builder("wall_footings")
    def curb(x0, x1, y, w, z, sd, M=None):                         # a course of dressed stones, no two alike
        x = x0; M = np.eye(4) if M is None else M
        while x < x1 - 0.02: l = min(WR.uniform(0.55, 1.15), x1 - x); l = x1 - x if x1 - x - l < 0.25 else l; b.add(hewn(l - 0.004, w + WR.uniform(-0.004, 0.006), 0.50, 0.012, 0.0014, 0.0, step=0.5, chips=int(WR.random() < 0.7), grain="x"), "bluestone", M, T(x + l / 2, y, z + WR.normal(0, 0.003))); x += l
    for (a, z, y, w) in ((-XW - 0.23, FRONT[0] - 0.06, 0.18, 0.10), (-XW, BACK[0] - 0.06, YN, 0.10), (BACK[1] + 0.06, XW, YN, 0.10), (-XW - 0.26, FRONT[0] - 0.10, -0.18, 0.10), (FRONT[1] + 0.10, XW + 0.22, -0.18, 0.10), (-XW - 0.26, BACK[0] - 0.1, YN + 0.23, 0.10), (BACK[1] + 0.10, XW + 0.22, YN + 0.23, 0.10)): curb(a, z, y, w, -0.12 if y in (0.18, YN) else -0.08, 0)
    for sx in (-1, 1): curb(YS, YN, 0, 0.10, -0.12, 0, T(sx * XW, 0, 0) @ Rz(PI / 2))
    dish = lambda g, w: g.warp(lambda v: v - np.stack([0 * v[:, 0], 0 * v[:, 0], 0.013 * np.exp(-(v[:, 0] / w) ** 2) * (v[:, 2] > 0)], 1))      # doorsteps are hollow in the middle
    b.add(dish(hewn(1.10, 0.46, 0.20, 0.016, 0.001, 0, step=0.12, chips=2), 0.28), "bluestone", T(4.10, -0.02, -0.080)); b.add(dish(hewn(1.12, 0.40, 0.20, 0.016, 0.001, 0, step=0.12, chips=1), 0.28), "bluestone", T(3.92, YN + 0.12, -0.080)); b.add(dish(hewn(1.20, 0.36, 0.12, 0.016, 0.001, 0, step=0.12, chips=2), 0.3), "bluestone", T(3.92, YN + 0.50, -0.128)); b.build(c)
    t = Builder("wall_timbers"); hw = lambda *k, **q: hewn(*k, r=0.012, rough=0.0018, bow=0.005, checks=2, chips=1, **q)
    for sx in (-1, 1):
        for y in (4.33, 5.94): z = 2.20 if sx < 0 or y > 5 else 0.0; t.add(hw(0.10, 0.16, 2.7 - z), "timber", T(sx * (XW - 0.03), y, (2.7 + z) / 2))      # shelves and cupboard are built against the wall itself
        for z, y0, y1 in ((2.56, YS, YN), (1.02, YS, 3.03 if sx < 0 else 5.14), (1.02, 6.81 if sx < 0 else 6.46, YN)): t.add(hw(0.09, y1 - y0, 0.13), "timber", T(sx * (XW - 0.025), (y0 + y1) / 2, z))
    for (a, z) in ((-1.45, 1.45), (-4.48, -1.75), (1.75, 3.40)): t.add(hw(z - a, 0.09, 0.13), "timber", T((a + z) / 2, YS + 0.02, 2.56))
    y = YN
    for a, z in ((-4.48, -1.74), (-1.46, 1.46), (1.74, 3.32)):
        [t.add(hewn(z - a, 0.04, 0.796 / 4 - 0.003, 0.005, 0.0008, 0.0012, 0.003, checks=1, chips=1), "plank", T((a + z) / 2, y - 0.012 + WR.normal(0, 0.0015), 0.12 + (k + 0.5) * 0.199)) for k in range(4)]; t.add(hw(z - a, 0.13, 0.075), "timber", T((a + z) / 2, y - 0.02, SILL - 0.025)); t.add(hw(z - a, 0.12, 0.12), "timber", T((a + z) / 2, y - 0.01, HEAD + 0.06))
    t.build(c)

def post(b, x, y, z1, r):
    """Round post on a plain drum of stone."""
    b.add(column(r, z1 - 0.215, 2), "post", T(x, y, 0.215) @ Rz(WR.uniform(0, 6))); b.add(revolve([(r * 1.26, 0.045), (r * 1.50, 0.075), (r * 1.60, 0.125), (r * 1.52, 0.175), (r * 1.26, 0.210), (r * 1.18, 0.216), (0, 0.216)], 26, wob=lambda t: 1 + 0.006 * np.sin(5 * t + x)), "bluestone", T(x, y, 0)); w = r * 3.3; b.add(hewn(w, w, 0.10, 0.010, 0.001, 0, chips=1, grain="x"), "bluestone", T(x, y, 0.0))

def frame():
    """Twelve posts, heavy beams at head height plus a bit, joists and boards: the ceiling is low on purpose."""
    c = C("House frame"); b = Builder("posts")
    for x in XC:
        for y in YC: post(b, x, 0.82 if x > 4 and y < 1 else y, 2.96, 0.115 if y == YC[1] and abs(x) < 3 else 0.105)
    b.build(c); b = Builder("ceiling_beams")
    for x in XC:
        for y0, y1 in ((YS, YC[1]), (YC[1], YN)): b.add(hewn(0.22 if abs(x) < 3 else 0.16, y1 - y0, 0.30, 0.024, 0.0030, 0.007, checks=3, chips=2, step=0.33), "timber", T(x, (y0 + y1) / 2, 2.80))
    for y in YC: b.add(hewn(2 * XW, 0.13, 0.20, 0.016, 0.0025, 0.006, checks=2, chips=3), "timber", T(0, y, 2.74))
    r = np.random.default_rng(3); hx0, hy0, hx1, hy1 = HATCH
    for y in np.arange(0.30, YN, 0.44):
        for a, z in (((-XW, hx0 - 0.05), (hx1 + 0.05, XW)) if hy0 - 0.08 < y < hy1 + 0.08 else ((-XW, XW),)): b.add(hewn(z - a, 0.095 + r.normal(0, 0.004), 0.125 + r.normal(0, 0.005), 0.011, 0.0022, 0.006, checks=1, step=0.6), "timber", T((a + z) / 2, y + r.normal(0, 0.006), 3.008))
    for x in (hx0 - 0.05, hx1 + 0.05): b.add(hewn(0.10, hy1 - hy0 + 0.44, 0.13, 0.010, 0.002), "timber", T(x, (hy0 + hy1) / 2, 3.004))
    for y in (hy0 - 0.05, hy1 + 0.05): b.add(hewn(hx1 - hx0 + 0.2, 0.10, 0.13, 0.010, 0.002), "timber", T((hx0 + hx1) / 2, y, 3.004))
    b.build(c); b = Builder("loft_floor"); x = -XW
    while x < XW:                                                   # boards run north to south and leave the hatch open
        w = min(r.uniform(0.17, 0.24), XW - x); cuts = [(YS - 0.1, 2.6), (2.6, 5.2), (5.2, YN + 0.1)]
        if x + w > hx0 and x < hx1: cuts = [(YS - 0.1, hy0), (hy1, 2.6), *cuts[1:]]
        if x < hx0 < x + w: w = max(hx0 - x, 0.02); cuts = [(YS - 0.1, 2.6), (2.6, 5.2), (5.2, YN + 0.1)]
        elif x < hx1 < x + w: w = max(hx1 - x, 0.02)
        for y0, y1 in cuts: b.add(hewn(w - r.uniform(0.003, 0.009), y1 - y0 - 0.004, 0.030, 0.0035, 0.0010, 0.0015, r.normal(0, 0.002), step=0.9, grain="y"), "ceiling_board", T(x + w / 2, (y0 + y1) / 2, LOFT - 0.015 + r.normal(0, 0.0012)))
        x += w
    b.build(c)

def roof():
    """Rafters with thin grey bricks between them, clay tiles outside: seen from the lane, the yard and up through the hatch."""
    c = C("House roof"); P = np.array(ROOF); b = Builder("house_rafters"); pitch = 0.212; xs = np.arange(-4.98, 5.0, pitch); bricks = []
    for k in range(len(P) - 1):
        (y0, z0), (y1, z1) = P[k], P[k + 1]; L = math.hypot(y1 - y0, z1 - z0); u = np.array([0, y1 - y0, z1 - z0]) / L; M0 = kit.frame(np.array([0, y0, z0]), (1, 0, 0), u, np.array([0, -u[2], u[1]])); m = max(1, int(L / 0.108))
        for x in xs: b.add(revolve([(0.0, -0.02), (0.040, -0.02), (0.043, 0.0), (0.043, L + 0.02), (0, L + 0.02)], 8).at(Rx(-PI / 2)), "rafter", M0 @ T(x + rng.normal(0, 0.004), 0, 0.05))
        bricks += [M0 @ T(x + rng.normal(0, 0.003), (i + 0.5) * L / m, 0.104 + abs(rng.normal(0, 0.0016))) @ Rz(rng.normal(0, 0.012)) for i in range(m) for x in xs[:-1] + pitch / 2]
    for y in (1.8, 5.8): b.add(revolve([(0, 0), (0.09, 0), (0.09, 9.9), (0, 9.9)], 16).at(Ry(PI / 2)), "timber", T(-4.95, y, roof_z(y) - 0.09))
    b.add(revolve([(0, 0), (0.11, 0), (0.11, 9.9), (0, 9.9)], 16).at(Ry(PI / 2)), "timber", T(-4.95, 3.80, 5.22))
    for x in XC[1:3]: b.add(rbox(0.13, 0.13, 2.1, 0.012, 1, "z"), "timber", T(x, 3.80, 4.15)); [b.add(kit.beam((x, y, LOFT), (x, 3.80 + (y - 3.80) * 0.12, 5.05), 0.10), "timber") for y in (0.9, 6.7)]
    b.build(c); t = Builder("tpl_house_brick"); t.add(Geo([(sx * (pitch / 2 - 0.003 - e), sy * (0.052 - e), z) for z, e in ((-0.009, 0.0025), (-0.006, 0.0), (0.009, 0.0)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [(3, 2, 1, 0), *[(4 * k + 4 + i, 4 * k + i, 4 * k + (i + 1) % 4, 4 * k + 4 + (i + 1) % 4) for k in range(2) for i in range(4)]]), "roof_brick", rnd=0); scatter("house_roof_bricks", t.build(C("Templates")), bricks, c); s = Builder("house_roof_deck")
    for k in range(len(P) - 1): (y0, z0), (y1, z1) = P[k], P[k + 1]; s.add(sheet(lambda U, V: ((U - 0.5) * 10.0, y0 + (y1 - y0) * V, z0 + (z1 - z0) * V + 0.145), 1, 1), "lime")
    s.build(c); OA.tile_templates(C("Templates")); cov, pan, cap, drp = [], [], [], []
    for sg, eave in ((1, ROOF[0]), (-1, ROOF[-1])):
        q = np.linspace(eave[0] - sg * 0.06, 3.80, 160); z = roof_z(q) + 0.20; A = np.r_[0, np.cumsum(np.hypot(np.diff(q), np.diff(z)))]
        for i in range(48):
            for cover in (True, False):
                x = -5.02 + (i + (0 if cover else 0.5)) * 0.2118
                for j, a in enumerate(np.arange(0, A[-1], 0.165)):
                    y, y2 = np.interp(a, A, q), np.interp(a + 0.05, A, q); z0, z2 = np.interp(a, A, z), np.interp(a + 0.05, A, z); u = kit.unit([0, y2 - y, z2 - z0]) if abs(y2 - y) > 1e-6 else u; w = rng.normal(0, 1, 3); ax = np.array([sg, 0, 0.0]); F = kit.frame(np.array([x + 0.004 * w[0], y, z0 + (0.05 if cover else 0)]), ax, u, np.cross(ax, u)) @ Rx(-0.07) @ Rz(0.02 * w[1])
                    (cov if cover else pan).append(F); j == 0 and (cap if cover else drp).append(F @ T(0, -0.045, 0))
    for nm, l in (("cover", cov), ("pan", pan), ("eave_cover", cap), ("drip", drp)): scatter("house_tiles_" + nm, OA.TPL[nm], l, c)
    r = Builder("house_ridge"); r.add(rbox(10.3, 0.24, 0.40, 0.03, 2), "roof_tile", T(0, 3.80, 5.72)); r.add(rbox(10.4, 0.32, 0.08, 0.03, 2), "roof_tile", T(0, 3.80, 5.95)); r.build(c)
    g = Builder("loft_window"); g.add(OA.lattice(1.18, 0.50, "grid", 0.018, 0.03, 0.04), "door_wood", T(-XW - 0.10, 3.94, 3.87) @ Rz(PI / 2)); g.build(c)


# ------------------------------------------------------------------ the counter
def counter():
    """柜台: a chest-high counter right across the room, bars from its top to the lintel, one teller's opening with an arched head."""
    c = C("Counter"); b = Builder("counter"); x0, x1 = GATE[1], XW - 0.01; L = x1 - x0; m = (x0 + x1) / 2; yf, yb = 2.42, 3.02
    b.add(hewn(L + 0.06, yb - yf + 0.13, 0.065, 0.017, 0.0010, 0.0015, step=0.16, chips=7, checks=1, wane=0.8).warp(lambda v: v - np.stack([0 * v[:, 0], 0 * v[:, 0], (v[:, 2] > 0) * (0.007 * np.exp(-((v[:, 0] + m - 0.03) / 0.34) ** 2) + 0.004 * np.exp(-((v[:, 0] + m - 2.65) / 0.45) ** 2))], 1)), "counter_top", T(m - 0.03, 2.72, TOP - 0.0325)); b.add(rbox(L, 0.030, TOP - 0.12, 0.004), "counter_front", T(m, yf + 0.020, (TOP - 0.06) / 2 + 0.03)); [b.add(rbox(0.028, yb - yf - 0.03, TOP - 0.14, 0.003, 1, "y"), "plank", T(min(max(x0 + k * L / 9, x0 + 0.016), x1 - 0.016), 2.722, TOP / 2 + 0.02)) for k in range(10)]; [b.add(rbox(L - 0.02, yb - yf - 0.03, 0.022, 0.003), "plank", T(m, 2.72, z)) for z in (0.125, 0.748)]; thing("counter", "counter", "柜台", "mark strike", faces=[((q, yf - 0.02, 0.60), (0, -1, 0), (1.4, 0.7)) for q in (-1.4, 0.4, 2.2)], blocks=True); b.add(rbox(L + 0.02, yb - yf + 0.03, 0.10, 0.010, 2), "counter_front", T(m - 0.01, 2.72, 0.05))
    n = 9; w = L / n
    for f, y in ((-1, yf - 0.004), (1, yb + 0.004)):
        for k in range(n + 1): b.add(rbox(0.07, 0.034, TOP - 0.16, 0.007, 2, "z"), "counter_front", T(min(max(x0 + k * w, x0 + 0.035), x1 - 0.035), y, 0.09 + (TOP - 0.16) / 2))
        for z in (0.15, 0.74, TOP - 0.10): b.add(rbox(L, 0.030, 0.07, 0.007, 2), "counter_front", T(m, y, z))
        for k in range(n):                                          # raised panels below, a row of cash drawers with iron rings on the clerks' side
            X = x0 + (k + 0.5) * w; (f < 0 or k == n - 1) and b.add(rbox(w - 0.15, 0.022, 0.42, 0.012, 2, "z"), "counter_front", T(X, y, 0.445))
            if f > 0:                                               # real drawers for money, real cupboards under them; the last one has no door, the strongbox stands before it
                shy = dict(blocked_while={"counting.counter_gate": "open"}) if k < 2 else {}; F = T(X, yb + 0.024, 0) @ Rz(PI); cut = [q for q in XC if abs(q - X) < w / 2 + 0.10]; dw, dh, dd = w - 0.078, 0.160, 0.185 if cut else 0.47; o = J.drawer(f"cash_drawer_{k + 1}", dw, dh, dd, "shelf_wood", cross=(1 / 3, 2 / 3), long=(0.55,) if k % 2 else ()).build(C("Counter")); J.slide(o, F, 0, 0, 0.860, 0.36); at, sz = J.inside(dw, dh, dd); thing(f"cash_drawer_{k + 1}", f"cash drawer {k + 1}", "钱屉", "open search", None, [(o.name, "drawer", "leaf")], (o.name, at, sz), **shy)
                if k == n - 1: b.add(rbox(w - 0.07, 0.020, 0.53, 0.003), "counter_front", T(X, y - 0.012, 0.445)); continue
                o = put(J.leaf(f"counter_cupboard_{k + 1}_door", w - 0.078, 0.517, 1, "counter_front"), "Counter", (X + (w - 0.078) / 2, yb + 0.025, 0.186), (0, 0, PI)); p = tuple(o.location); poses(o, shut=(p, (0, 0, PI)), open=(p, (0, 0, PI - (1.45 if k == 7 else 1.85)))); e0, e1 = X - w / 2 + 0.03, X + w / 2 - 0.03; e0, e1 = (e0, min(e1, cut[0] - 0.20)) if cut and cut[0] > X else (max(e0, cut[0] + 0.20), e1) if cut else (e0, e1); thing(f"counter_cupboard_{k + 1}", f"cupboard {k + 1} under the counter", "柜台下的小柜", "open search", None, [(o.name, "door", "leaf")], (None, ((e0 + e1) / 2, 2.72, 0.435), (e1 - e0, 0.48, 0.54)), **shy)
            f < 0 and b.add(rbox(w - 0.09, 0.014, 0.14, 0.006, 2), "counter_front", T(X, y, 0.86))
    b.build(c); g = Builder("counter_bars"); H0, H1 = TOP, 2.27; o = (-0.58, 0.58); LB = []; bar = lambda x, z0, z1: LB.append(x) if min(abs(x - q) for q in (-1.02, 2.52)) < 0.079 and len(LB) < (1 if x < 0 else 2) else g.add(hewn(0.042, 0.042, z1 - z0, 0.007, 0.0008, 0.0022, chips=int(WR.random() < 0.25), grain="z"), "frame", T(x, 2.72, (z0 + z1) / 2))
    g.add(hewn(2 * XW, 0.13, 0.15, 0.013, 0.0018, 0.004, checks=2, chips=2), "frame", T(0, 2.72, 2.345)); g.add(rbox(2 * XW, 0.05, 0.26, 0.006), "plank", T(0, 2.72, 2.53))
    for a, z in ((GATE[1] + 0.02, -1.72), (-1.48, o[0]), (o[1], 1.48), (1.72, 4.51)):
        k = max(1, round((z - a) / 0.158)); [bar(a + (z - a) * i / k, H0, H1) for i in range(k + 1)]; g.add(rbox(z - a, 0.030, 0.045, 0.006), "frame", T((a + z) / 2, 2.72, 1.92))
    a = np.linspace(0, PI, 25); arch = [(o[0], 1.98), (o[1], 1.98)]; R = o[1]; pts = [(o[0], H1), (o[0], 1.80)] + [(-R * math.cos(t), 1.80 + 0.30 * math.sin(t)) for t in a[1:-1]] + [(o[1], 1.80), (o[1], H1)]; g.add(extrude(pts, 0.045, 0.004, "x"), "frame", T(0, 2.72, 0))
    [g.add(rbox(0.065, 0.085, H1 - H0, 0.010, 2, "z"), "frame", T(q, 2.72, (H0 + H1) / 2)) for q in (*o, GATE[1] + 0.035)]; g.build(c)
    for k, x in enumerate(LB):                                      # two bars that lift out of their sockets
        q = Builder(f"loose_bar_{k + 1}"); q.add(hewn(0.041, 0.041, H1 - H0 - 0.004, 0.007, 0.0009, 0.002, chips=2, grain="z"), "frame", T(0, 0, (H1 - H0) / 2)); o = put(q, "Counter", (x, 2.72, H0), (0.0, 0.006, 0.05)); poses(o, **{"0": (o.location, o.rotation_euler), "1": ((x - (0.55 if k == 0 else 1.78), 2.47, H0 + 0.026), (0, PI / 2, 0.03))}); thing(f"loose_bar_{k + 1}", "loose bar of the counter", "松动的栅栏木", "lift move strike")
    p = Builder("counter_partition"); a, z = -XW, GATE[0]           # boards from the gate to the west wall: the ladder corner cannot be seen from the clerks' side
    n = 7; w = (z - 0.05 - a) / n; [p.add(hewn(w - 0.005, 0.035, 2.18, 0.006, 0.0010, 0.002, WR.normal(0, 0.003), checks=1, chips=1), "plank", T(a + (k + 0.5) * w, 2.72, 1.18)) for k in range(n)]; [p.add(rbox(z - a, 0.075, 0.10, 0.010), "frame", T((a + z) / 2, 2.72, q)) for q in (0.09, 1.10)]; p.add(hewn(0.10, 0.16, 2.27, 0.012, 0.0014, 0.003, checks=1, chips=2), "frame", T(z - 0.05, 2.76, 1.135)); p.add(rbox(GATE[1] - GATE[0], 0.10, 0.03, 0.006), "bluestone", T(sum(GATE) / 2, 3.02, 0.002)); p.build(c)
    d = Builder("counter_gate"); w, h = GATE[1] - GATE[0] - 0.02, 1.0; [d.add(rbox(0.065, 0.042, h, 0.008, 2), "counter_front", T(-q, 0, h / 2)) for q in (0.035, w - 0.035)]; [d.add(rbox(w - 0.08, 0.036, 0.075, 0.007, 2), "counter_front", T(-w / 2, 0, q)) for q in (0.045, 0.50, h - 0.045)]     # half door, hung on the end of the counter
    [d.add(rbox(w - 0.14, 0.018, 0.36, 0.010, 2, "z"), "counter_front", T(-w / 2, 0, q)) for q in (0.27, 0.73)]; d.add(rbox(0.10, 0.03, 0.03, 0.008, 2), "brass", T(-w + 0.06, 0.032, 0.86)); o = put(d, "Counter", (GATE[1] - 0.005, 3.075, 0.045)); poses(o, open=(o.location, (0, 0, -2.97)), shut=(o.location, (0, 0, 0)))
    o.rotation_euler = (0, 0, -2.97)


# ------------------------------------------------------------------ doors and windows
def plank_leaf(name, coll, w, h, sg, loc, open_, shut=0.0, start=None, studs=True, bar=True, off=0.0):
    """Heavy plank door leaf on its own hinge: runs to +X (sg = 1) or -X (sg = -1) when shut, iron studs on the -Y face, ledges on the other."""
    b = Builder(name); n = max(3, round(w / 0.17)); [b.add(hewn(w / n - 0.004, 0.045, h - abs(WR.normal(0, 0.004)), 0.006, 0.0011, 0.0010, WR.normal(0, 0.002), checks=1, chips=1), "plank", T(sg * w * (k + 0.5) / n, 0, h / 2)) for k in range(n)]
    for z in (0.28, h * 0.5, h - 0.28):
        b.add(hewn(w - 0.05, 0.036, 0.095, 0.008, 0.001, 0.001, chips=1), "plank", T(sg * w / 2, 0.038, z)); studs and [b.add(ball(0.016, 0.016, 0.011, 10, 6), "iron", T(sg * w * (k + 0.5) / n, -0.024, z + q), Rx(PI / 2)) for k in range(n) for q in (-0.028, 0.028)]
    b.add(revolve([(0, 0), (0.050, 0), (0.053, 0.006), (0.024, 0.022), (0, 0.025)], 22).at(Rx(PI / 2)), "iron", T(sg * (w - 0.09), -0.022, h * 0.5)); b.add(tube([(sg * (w - 0.09) + 0.050 * math.sin(t), -0.046, h * 0.5 - 0.048 + 0.050 * math.cos(t)) for t in np.linspace(0, 2 * PI, 24)], 0.0065, 8), "iron")
    bar and [b.add(rbox(0.05, 0.05, 0.11, 0.008), "iron", T(sg * (w - 0.10), 0.075, z)) for z in (h * 0.5 + 0.16,)]
    for g in b.items: g[0].v = g[0].v - [0, off, 0]
    loc = (loc[0] - off * math.sin(shut), loc[1] + off * math.cos(shut), loc[2]); o = put(b, coll, loc); poses(o, open=(loc, (0, 0, open_)), shut=(loc, (0, 0, shut))); o.rotation_euler = (0, 0, open_ if start is None else start); return o

def door_frame(b, x0, x1, y, th, h, mat="frame"):
    [b.add(hewn(0.09, th, h + 0.06, 0.011, 0.0014, 0.002, chips=2, checks=1, grain="z"), mat, T(x, y, (h + 0.06) / 2)) for x in (x0 + 0.02, x1 - 0.02)]; b.add(hewn(x1 - x0 + 0.16, th, 0.12, 0.013, 0.0014, 0.002, chips=1, checks=1), mat, T((x0 + x1) / 2, y, h + 0.03))

def sash(name, w, h, pattern, loc, sg=1, open_=1.9, start=0.0):
    """Paper lattice window that swings outwards; the pin is on its outer face, so that it clears the wall."""
    off = 0.030; loc = (loc[0], loc[1] + off, loc[2]); b = Builder(name); b.add(OA.lattice(w - 0.004, h, pattern, 0.020, 0.030, 0.050), "door_wood", T(sg * w / 2, -off, h / 2)); o = put(b, "Windows", loc, (0, 0, start)); poses(o, open=(loc, (0, 0, open_)), shut=(loc, (0, 0, 0))); wave = lambda x, z: 0.006 + 0.0025 * np.sin(x * 21 + z * 17) + 0.002 * np.sin(z * 23); q = Builder(name + "_paper"); q.add(sheet(lambda U, V: ((U - 0.5) * (w - 0.08), wave((U - 0.5) * (w - 0.08), (V - 0.5) * (h - 0.08)), (V - 0.5) * (h - 0.08)), 10, 20), "door_paper", T(sg * w / 2, -off, h / 2)); t = Builder(name + "_torn"); t.add(torn(w - 0.08, h - 0.08, wave, sum(map(ord, name))), "door_paper", T(sg * w / 2, -off, h / 2))
    for u in (q, t): u = u.build(C("Windows")); u.parent = o; u.name.endswith("torn") and hide(u)
    thing(name, "paper window", "纸窗", "open break", None, [(name, "sash", "leaf")], whole=[name + "_paper"], broken=[name + "_torn"], sound="paper"); return o

def openings():
    b = Builder("door_frames"); door_frame(b, *FRONT, 0.06, 0.24, 2.10); door_frame(b, *BACK, YN + 0.06, 0.22, 2.10); b.build(C("Doors")); H = 2.03; a, z = FRONT; m = (a + z) / 2
    plank_leaf("front_door_1", "Doors", (z - a) / 2 - 0.068, H, 1, (a + 0.066, 0.19, 0.045), 2.88, off=0.06); plank_leaf("front_door_2", "Doors", (z - a) / 2 - 0.068, H, -1, (z - 0.066, 0.19, 0.045), -1.72, off=0.045)
    a, z = BACK; plank_leaf("back_door", "Doors", z - a - 0.136, H, -1, (z - 0.066, YN - 0.02, 0.045), 1.86, start=0.0)
    for tag, n, pat in (("west", 3, "step"), ("centre", 3, "step"), ("east", 1, "step")):
        a, z = WINDOWS[tag]; w = (z - a) / n
        for k in range(n): left = k < 2 if n == 3 else True; opened = (tag, k) == ("centre", 1); sash(f"window_{tag}_{k + 1}", w - 0.006, HEAD - SILL - 0.01, pat, (a + (k * w + 0.003 if left else (k + 1) * w - 0.003), YN + 0.09, SILL + 0.005), 1 if left else -1, 1.95 if left and k else 1.48 if left else -1.48, 1.72 if opened else 0.0)
    for n, (x, y, z, X, Y, back) in dict(front_door_bolt=(4.10, 0.275, 1.13, 3.06, 0.300, 0.16), back_door_bolt=(3.92, YN - 0.085, 1.13, 3.18, YN - 0.13, -0.16)).items():      # 门闩: stands beside the door until somebody bars it
        q = Builder(n); q.add(hewn(1.02, 0.050, 0.085, 0.010, 0.0014, 0.002, chips=3, checks=1), "elm"); o = put(q, "Doors", (X, Y, 0.505), (back, PI / 2, 0)); poses(o, **{"0": (o.location, o.rotation_euler), "1": ((x, y, z), (0, 0, 0))})
    thing("front_door", "front door", "正门", "open mark strike", None, [("front_door_1", "left", "leaf"), ("front_door_2", "right", "leaf"), ("front_door_bolt", "bolt", "pose")], blocks={"shut": True, "open": False}, ms=1400); thing("back_door", "back door", "后门", "open mark strike", None, [("back_door", "leaf", "leaf"), ("back_door_bolt", "bolt", "pose")], blocks={"shut": True, "open": False}, ms=1200); thing("counter_gate", "gate in the counter", "柜台小门", "open", None, [("counter_gate", "leaf", "leaf")], blocks={"shut": True, "open": False})
    b = Builder("window_frames")
    for a, z in WINDOWS.values(): [b.add(rbox(0.05, 0.16, HEAD - SILL + 0.06, 0.008), "timber", T(q, YN + 0.08, (SILL + HEAD) / 2)) for q in (a - 0.018, z + 0.018)]; b.add(rbox(z - a + 0.14, 0.30, 0.06, 0.010, 2), "bluestone", T((a + z) / 2, YN + 0.14, SILL - 0.030))
    b.build(C("Windows"))


# ------------------------------------------------------------------ outside
def coping(b, x0, x1, tiles, M, z):
    """Tiled cap along a garden wall."""
    L = x1 - x0; m = (x0 + x1) / 2; b.add(rbox(L, 0.62, 0.10, 0.02), "roof_tile", M, T(m, 0, z + 0.05)); b.add(rbox(L, 0.20, 0.30, 0.05, 2), "roof_tile", M, T(m, 0, z + 0.36))
    for i in range(int(L / 0.212)):
        for sg in (-1, 1): F = M @ T(x0 + 0.1 + i * 0.212, 0, z + 0.38) @ (np.eye(4) if sg < 0 else Rz(PI)) @ Rx(0.5); tiles += [F @ T(0, -0.36 + 0.17 * q, 0.03) for q in range(2)]

def lane():
    """The walled lane (边巷). Its paving is laid exactly as in ancestral_hall/hall.py side_lane, so the pictures of both rooms agree. When the hall is loaded
    beside this room, hide the hall's `side_lane` object and this room's collection `Hall stand-in`."""
    c = C("Lane"); b = Builder("lane_paving"); r = np.random.default_rng(23); y = 6.6
    while y < 11.4:
        d = r.uniform(0.40, 0.56); x = -7.5
        while x < -5.9: w = min(r.uniform(0.55, 0.95), -5.86 - x); F = HALL @ T(x + w / 2, y + d / 2, -0.14 + r.normal(0, 0.003)) @ Rx(r.normal(0, 0.003)); q = float(WR.random()); [b.add(g, "paver", F, rnd=q) for g in slab(w - 0.012, d - 0.012, 0.10, 0.009, 0.5, 0.14, 1.5)]; x += w
        y += d
    b.add(rbox(1.9, 5.4, 0.1, 0.01), "soil", HALL @ T(-6.7, 9.0, -0.27)); b.add(rbox(0.40, 1.10, 0.14, 0.014, 2), "bluestone", HALL @ T(-6.06, 8.65, -0.09)); b.build(c)
    s = Builder("house_sign"); w, h = 1.02, 0.326; s.add(sheet(lambda U, V: ((U - 0.5) * w, 0 * U - 0.026, (V - 0.5) * h), 1, 1), "sign"); s.add(rbox(w + 0.02, 0.05, h + 0.02, 0.008), "lacquer_black"); [s.add(rbox(w + 0.12, 0.075, 0.055, 0.014, 2), "frame", T(0, -0.004, q * (h / 2 + 0.024))) for q in (-1, 1)]; [s.add(rbox(0.055, 0.075, h, 0.014, 2), "frame", T(q * (w / 2 + 0.030), -0.004, 0)) for q in (-1, 1)]; put(s, "Lane", (4.10, -0.255, 2.52), (0.16, 0, 0)); thing("house_sign", "signboard", "匾额", "read mark")
    k = C("Hall stand-in"); before = set(bpy.data.objects); HH.walls(); HH.doors()
    for o in set(bpy.data.objects) - before:                        # the hall's own west gable and side door, so that the lane is closed on that side
        if o.name.split(".")[0] in ("gable_walls", "side_door", "side_door_frame"): [q.objects.unlink(o) for q in list(o.users_collection)]; k.objects.link(o); o.matrix_world = Matrix(HALL.tolist()) @ o.matrix_basis; o.name = "hall_" + o.name.split(".")[0]
        else: me = o.data; bpy.data.objects.remove(o); me and me.users == 0 and bpy.data.meshes.remove(me)
    bpy.data.collections.remove(bpy.data.collections["Hall shell"])
    d = bpy.data.objects["hall_side_door"]; d.rotation_euler = (0, 0, d["pose_shut"][5] - PI / 2)                 # shut, in this room's axes
    t = Builder("lane_ends"); tl = []
    for hy in (6.5, 11.6): t.add(rbox(0.30, 1.72, 3.4, 0.01), "plaster", T(hy - 6.6, -0.96, 1.25)); coping(t, -1.75, -0.17, tl, T(hy - 6.6, 0, 0) @ Rz(PI / 2), 2.95)
    t.add(rbox(1.80, 0.30, 3.4, 0.01), "plaster", T(4.20, -1.90, 1.25)); coping(t, 3.30, 5.10, tl, T(0, -1.90, 0), 2.95); t.add(rbox(5.4, 0.10, 0.34, 0.012, 2), "bluestone", T(2.45, -1.75, -0.09))      # garden wall behind the hall
    y = np.linspace(-0.6, 10.0, 25); t.add(join([rbox(0.52, math.hypot(q1 - q0, HH.roof_z(q1) - HH.roof_z(q0)) + 0.02, 0.10, 0.02).at(HALL, T(-5.78, (q0 + q1) / 2, (HH.roof_z(q0) + HH.roof_z(q1)) / 2 + 0.30), Rx(math.atan2(HH.roof_z(q1) - HH.roof_z(q0), q1 - q0))) for q0, q1 in zip(y[:-1], y[1:])]), "roof_tile"); t.build(k); scatter("lane_end_coping", OA.TPL["cover"], tl, k)

def yard():
    """Small walled yard behind the house. The moon stands beyond it and throws the bamboo on the paper windows."""
    c = C("Yard"); b = Builder("yard_paving"); r = np.random.default_rng(29); y = YN + 0.20
    while y < 11.7:
        d = r.uniform(0.42, 0.60); x = -5.6 - r.uniform(0, 0.5)
        while x < 5.1: w = r.uniform(0.7, 1.2); F = T(x + w / 2, y + d / 2, -0.14 + r.normal(0, 0.003)) @ Rx(r.normal(0, 0.003)) @ Ry(r.normal(0, 0.003)); q = float(WR.random()); [b.add(g, "paver", F, rnd=q) for g in slab(w - 0.012, d - 0.012, 0.10, 0.009, 0.5, 0.14, 1.5)]; x += w
        y += d
    b.add(rbox(14, 6, 0.1, 0.01), "soil", T(0, 10.5, -0.28)); b.build(c); w = Builder("yard_walls"); tl = []; h = 2.62; g0, g1 = YARD_GATE
    w.add(rbox(11.0, 0.34, h + 0.3, 0.01), "plaster", T(-0.25, 11.70, h / 2 - 0.15)); coping(w, -5.8, 5.3, tl, T(0, 11.70, 0), h); w.add(rbox(0.34, 4.0, h + 0.3, 0.01), "plaster", T(-5.55, 9.70, h / 2 - 0.15)); coping(w, 7.95, 11.5, tl, T(-5.55, 0, 0) @ Rz(PI / 2) @ T(0, 0, 0), h)
    pierced(w, T(5.0, 7.70, 0) @ Rz(PI / 2), 3.9, h, 0.30, [(g0 - 7.70, g1 - 7.70, -0.3, 2.06)], z0=-0.3); coping(w, 7.95, 11.5, tl, T(5.0, 0, 0) @ Rz(PI / 2), h)
    w.add(rbox(11.2, 0.36, 0.30, 0.012, 2), "bluestone", T(-0.25, 11.68, -0.12)); w.add(rbox(0.36, 4.0, 0.30, 0.012, 2), "bluestone", T(-5.53, 9.7, -0.12)); [w.add(rbox(0.32, z - a, 0.30, 0.012, 2), "bluestone", T(5.0, (a + z) / 2, -0.12)) for a, z in ((7.9, g0 - 0.05), (g1 + 0.05, 11.6))]
    F = T(5.0, 0, 0) @ Rz(PI / 2); [w.add(rbox(0.09, 0.34, 2.24, 0.012, 2, "z"), "bluestone", F @ T(q, 0, 0.98)) for q in (g0 - 0.005, g1 + 0.005)]; w.add(rbox(g1 - g0 + 0.22, 0.36, 0.14, 0.014, 2), "bluestone", F @ T((g0 + g1) / 2, 0, 2.12)); w.add(rbox(g1 - g0 + 0.10, 0.40, 0.14, 0.012, 2), "bluestone", F @ T((g0 + g1) / 2, 0, -0.11)); w.build(c); scatter("yard_coping", OA.TPL["cover"], tl, c)
    thing("yard_gate", "yard gate", "后院门", "open mark strike", None, [("yard_gate", "leaf", "leaf")], blocks={"shut": True, "open": False}, ms=1200); o = plank_leaf("yard_gate", "Yard", g1 - g0 - 0.09, 2.05, 1, (4.93, g0 + 0.045, -0.03), PI / 2 + 2.92, PI / 2, PI / 2, off=0.07)
    v = Builder("water_vat"); v.add(revolve([(0, 0), (0.24, 0), (0.27, 0.02), (0.36, 0.20), (0.43, 0.42), (0.445, 0.54), (0.43, 0.60), (0.46, 0.63), (0.47, 0.66), (0.455, 0.685), (0.415, 0.68), (0.40, 0.62), (0.40, 0.50), (0.34, 0.22), (0.24, 0.05), (0, 0.045)], 40), "vat"); put(v, "Yard", (1.25, 9.05, -0.14)); v = Builder("water_vat_water"); v.add(revolve([(0, 0.0), (0.402, 0.0)], 40), "black_water"); put(v, "Yard", (1.25, 9.05, 0.44)).__setitem__("part_of", "water_vat.water")
    v = Builder("water_vat_lid"); [v.add(extrude([(e * math.sqrt(0.485 ** 2 - y ** 2), y) for e, ys in ((-1, np.linspace(q + 0.0795, q - 0.0795, 6)), (1, np.linspace(q - 0.0795, q + 0.0795, 6))) for y in ys], 0.024 - 0.002 * (k % 2), 0.003).at(Rx(PI / 2)).warp(lambda p: p + [0, 0, 0.0015 * k]), "plank", T(0, 0, 0.012), rnd=0.15 * k) for k, q in enumerate(np.linspace(-0.40, 0.40, 6))]; [v.add(hewn(0.07, 0.72, 0.026, 0.006), "plank", T(q, 0, 0.037)) for q in (-0.20, 0.20)]; o = put(v, "Yard", (1.25, 9.05, 0.547), (0, 0, 0.35)); p = tuple(o.location); poses(o, shut=(p, (0, 0, 0.35)), open=((1.88, 9.00, 0.355), (0.12, 1.36, 0.10))); o.location, o.rotation_euler = o["pose_open"][:3], o["pose_open"][3:]; thing("water_vat", "water vat", "水缸", "open search strike", parts=[(o.name, "lid", "leaf")], holds=(None, (1.25, 9.05, 0.20), (0.42, 0.42, 0.36)), sound="stone", blocks=True)
    k = C("Beyond the yard"); b = Builder("path_beyond"); y = 9.0                                                 # stand-in for the way to the Sutra Pavilion
    while y < 11.4:
        d = r.uniform(0.42, 0.56); x = 5.12
        while x < 9.6: w_ = r.uniform(0.7, 1.1); b.add(rbox(w_ - 0.012, d - 0.012, 0.12, 0.012, 2), "paver", T(x + w_ / 2, y + d / 2, -0.21 + r.normal(0, 0.003))); x += w_
        y += d
    tl = []; b.add(rbox(6, 6, 0.1, 0.01), "soil", T(8.0, 10.2, -0.29)); b.add(rbox(0.34, 6, 2.9, 0.01), "plaster", T(9.6, 10.2, 1.15)); coping(b, 7.2, 13.2, tl, T(9.6, 0, 0) @ Rz(PI / 2), 2.6); [b.add(rbox(4.5, 0.30, 2.9, 0.01), "plaster", T(7.4, q, 1.15)) for q in (8.75, 11.70)]; b.build(k); scatter("path_coping", OA.TPL["cover"], tl, k)

def bamboo():
    from opera_stage import garden
    tc = C("Templates"); K = garden.foliage_templates(tc)
    for k, (x, y, s, a, where) in enumerate(((-4.65, 10.75, 0.80, 0.3, "Yard"), (-2.75, 11.15, 0.72, 2.0, "Yard"), (-0.9, 11.05, 0.78, 4.0, "Yard"), (2.6, 11.2, 0.66, 1.1, "Yard"), (8.6, 10.9, 0.85, 0.9, "Beyond the yard"))):
        col = bpy.data.collections.new(f"bamboo_{k}"); tc.children.link(col); garden.bamboo_clump(f"bamboo_{k}", col, K, 171 + k, 12); place(f"bamboo_{k}", col, T(x, y, -0.16) @ Rz(a) @ S(s), C(where))
    col = bpy.data.collections.new("bamboo_lane"); tc.children.link(col); garden.bamboo_clump("bamboo_lane", col, K, 74, 4); place("bamboo_lane", col, T(3.02, -0.46, -0.16) @ S(0.44, 0.20, 0.50) @ Rz(1.1), C("Lane"))     # where the hall's lane has its clump, but thin and flat against the wall: the lane is a way through now


def build(art, age=1.0):
    floors(); walls(age); frame(); roof(); counter(); openings(); lane(); yard(); bamboo()
