"""Everything round the rooms: the front with its veranda, the upper floor (a front only), the roofs, the servants' alley with both stairs, the garden strips and the back yard."""
import math
import bpy
import numpy as np
from opera_stage import architecture as OA, kit
from opera_stage.kit import Builder, Geo, S, T, Rx, Ry, Rz, ball, beam, extrude, join, rbox, revolve, sheet, tube
from . import plan as P
from .shell import INNER, OUTER, RING, TOP, brace, brick_floor, ceiling, core, double_door, face, lattice, leaf, lining, openings, paper, pillar, plaster, single_door, spans, threshold
from .wear import R as WR, _slab, column, drift, hewn, slab

PI = math.pi; G = P.YARD_Z


# ------------------------------------------------------------------ tiles
class Clipped(OA.Roof):
    """A roof whose slopes end below the ridge, where the wall of the upper floor stands. to: how far in from the eave on the south, east, north and west side."""
    def __init__(s, *a, to=None): super().__init__(*a); s.to = to
    def limit(s, k, q): l = super().limit(k, q); return np.minimum(l, s.to[k]) if s.to else l

def barrel(L, r=0.068, seg=6, dip=0.012):
    """A cover tile lying along +Y, its front end at y = 0 a little lower and wider."""
    g = sheet(lambda U, V: (r * (1.06 - 0.10 * V) * np.cos(PI * U), V * L, r * (1.06 - 0.10 * V) * np.sin(PI * U) - dip * (1 - V)), seg, 1); g.q = g.q[:, ::-1]; g.pc = g.v[:, [0, 2, 1]].copy(); g.uv = None; return g

def coping(b, p0, p1, z, half=0.36, rise=0.17, sides=(1, 1), pitch=0.27):
    """Tiled top of a garden wall from p0 to p1: two plaster steps, two short courses on each side, and a ridge of half-round tiles."""
    p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); a = math.atan2(*(p1 - p0)[::-1]); M = T(*p0, z) @ Rz(a); n = max(1, round(L / pitch)); s = L / n
    for w, h, zz in ((0.40, 0.06, 0.03), (0.50, 0.05, 0.085)): b.add(rbox(L, w, h, 0.006, 1, "x"), "plaster", M, T(L / 2, 0, zz), rnd=0.5)
    slope = math.atan2(rise, half)
    for k, on in ((-1, sides[0]), (1, sides[1])):
        if not on: continue
        F = M @ T(L / 2, 0, 0.11) @ Rz(0 if k < 0 else PI); b.add(rbox(L, math.hypot(half, rise) + 0.02, 0.025, 0.004, 1, "x"), "roof_tile", F, T(0, -half / 2, rise / 2 + 0.005), Rx(slope), rnd=0.3)
        for i in range(n + 1):
            x = -L / 2 + i * s
            for j in range(1): b.add(barrel(half + 0.02, 0.070, 4), "roof_tile", F, T(np.clip(x, -L / 2 + 0.06, L / 2 - 0.06) + WR.normal(0, 0.004), -half, 0.020), Rx(slope), Rz(WR.normal(0, 0.02)))
            b.add(revolve([(0.0, 0.004), (0.068, 0.012), (0.074, -0.004)], 8).at(Rx(PI / 2)), "roof_tile", F, T(np.clip(x, -L / 2 + 0.06, L / 2 - 0.06), -half + 0.002, 0.012))
    m = max(1, round(L / 0.33)); q = L / m
    for i in range(m): b.add(tube([(i * q + 0.004, 0, 0), ((i + 1) * q + 0.012, 0, 0)], [0.082, 0.076], 7), "roof_tile", M, T(0, 0, 0.11 + rise + 0.012 + WR.normal(0, 0.003)))

def eave(b, x0, x1, y, z, run, rise, look=1, pitch=0.24):
    """A plain strip of roof over the back of the stage. The eave lies at y and the tiles climb towards -Y when look = 1."""
    L = x1 - x0; F = T((x0 + x1) / 2, y, z) @ Rz(PI if look > 0 else 0); n = round(L / pitch); s = L / n; sl = math.atan2(rise, run); D = math.hypot(run, rise); m = round(D / 0.21)
    b.add(rbox(L, D, 0.03, 0.004, 1, "y"), "timber_red", F, Rx(sl), T(0, D / 2, -0.03), rnd=0.4); b.add(rbox(L, D, 0.03, 0.004), "soil", F, Rx(sl), T(0, D / 2, 0.0))
    for i in range(n + 1):
        x = -L / 2 + i * s; [b.add(barrel(0.235), "roof_tile", F, Rx(sl), T(x + WR.normal(0, .004), j * D / m, 0.018), Rx(-0.04), Rz(WR.normal(0, .02))) for j in range(m)]; b.add(revolve([(0.0, 0.012), (0.030, 0.010), (0.052, 0.014), (0.072, 0.010), (0.074, -0.004)], 12).at(Rx(PI / 2)), "roof_tile", F, T(x, -0.004, 0.010))
        if i < n: a = np.linspace(-1, 1, 7); b.add(extrude([*[(0.085 * q, -0.01 - 0.055 * math.cos(q * PI / 2) ** 0.8) for q in a], (0.085, 0.012), (-0.085, 0.012)], 0.014, 0.003), "roof_tile", F, T(x + s / 2, 0.0, 0.006), Rx(-0.2))
    for i in range(round(L / 0.30) + 1): b.add(rbox(0.06, D, 0.07, 0.006, 1, "y"), "timber_red", F, Rx(sl), T(-L / 2 + 0.04 + i * (L - 0.08) / round(L / 0.30), D / 2, -0.08))

def south(coll, name, y):
    """Takes away what a roof has beyond y: nobody can walk round to the back, and the rafters there would stick into the stairs."""
    for o in [o for o in coll.objects if o.name.startswith(name) and o.modifiers]:
        me = o.data; n = len(me.vertices); co = np.empty(n * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3); keep = co[:, 1] < y; old = {}
        for k in ("rot", "scl"): v = np.empty(n * 3, np.float32); me.attributes[k].data.foreach_get("vector", v); old[k] = v.reshape(-1, 3)[keep]
        new = bpy.data.meshes.new(me.name); new.vertices.add(int(keep.sum())); new.vertices.foreach_set("co", co[keep].ravel())
        for k, v in old.items(): new.attributes.new(k, "FLOAT_VECTOR", "POINT").data.foreach_set("vector", v.ravel())
        o.data = new

def roofs(coll):
    """The two roofs of far_hall, with the same eaves in front; behind they reach further, because the real house is 2 m deeper than the scenery."""
    cy = 3.9; skirt = Clipped(0, cy, 3.35, 16.4, 5.7, 15.0, 2.1, 0.7, 0.3, to=(1.70, 3.10, 0.42, 3.10)); top = OA.Roof(0, cy, 6.8, 15.2, 5.4, 11.6, 3.3, 1.2, 0.45)
    OA.lay_tiles("house_skirt", skirt, coll, pitch=0.27, course=0.22); south(coll, "house_skirt_", 6.9); bpy.data.objects.remove(bpy.data.objects["house_skirt_boards"]); OA.lay_tiles("house_roof", top, coll, pitch=0.30, course=0.26); south(coll, "house_roof_", 6.9); OA.ridges("house_roof", top, coll, 1.2, 4)
    b = Builder("skirt_boards")                                     # the underside is the ceiling of the veranda
    for k, deep in ((0, 2.35), (1, 3.2), (3, 3.2)):
        half = skirt.a if k == 0 else skirt.b
        def surf(dz, k=k, half=half, deep=deep):
            def f(U, V): s = (U * 2 - 1) * half; q = skirt.side(k, s, V * np.minimum(deep, half - np.abs(s))); return q[..., 0], q[..., 1], q[..., 2] + dz
            return f
        g = sheet(surf(-0.057), 72 if k == 0 else 20, 5); g.q = g.q[:, ::-1]; g.pc = g.v[:, [1, 2, 0]] if k == 0 else g.v[:, [0, 2, 1]]; g.uv = None; b.add(g, "timber_red"); u = sheet(surf(-0.045), 72 if k == 0 else 20, 5); u.uv = None; u.pc = u.v.copy(); b.add(u, "soil")
    s = np.linspace(-16.3, 16.3, 60); b.add(tube(skirt.side(0, s, 0.02) + np.array([0, 0, -0.045]), 0.028, 4), "timber_red")
    for sx in (-1, 1): d = np.linspace(0.0, 3.0, 12); k = 1 if sx > 0 else 3; q = skirt.side(0, sx * (skirt.a - d), d); b.add(tube(q + np.array([0, 0, 0.10]), 0.105, 8, squash=1.3), "roof_tile")
    q = np.stack([np.linspace(-13.35, 13.35, 30), np.full(30, -0.10), np.full(30, float(skirt.side(0, 0.0, 1.70)[2]) + 0.10)], 1); b.add(tube(q, 0.095, 8, squash=1.25), "roof_tile"); b.add(rbox(26.7, 0.10, 0.16, 0.01), "roof_tile", T(0, -0.07, q[0, 2] - 0.05)); b.build(coll)


# ------------------------------------------------------------------ the front
def rail(b, p0, p1, z, h=0.85, mat="timber_red", ends=True, bays=2, n=2):
    """Wooden railing with a stepped lattice."""
    p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); M = T(*((p0 + p1) / 2), z) @ Rz(math.atan2(*(p1 - p0)[::-1])); b.add(hewn(L, 0.075, 0.060, 0.016, 0.0010, 0.0015, step=0.5, chips=2, checks=1, grain="x"), mat, M, T(0, 0, h - 0.03)); [b.add(rbox(L, 0.045, 0.045, 0.005, 1, "x"), mat, M, T(0, 0, q)) for q in (0.12, h - 0.20)]
    w = L / bays; [b.add(lattice(w - 0.03, h - 0.365, "step", 0.022, n), mat, M, T(-L / 2 + (i + .5) * w, 0, (0.12 + h - 0.20) / 2)) for i in range(bays)]; [b.add(rbox(0.045, 0.045, h - 0.08, 0.005, 1, "z"), mat, M, T(-L / 2 + i * w, 0, (h - 0.02) / 2)) for i in range(1, bays)]
    if ends: [(b.add(hewn(0.085, 0.085, h + 0.12, 0.010, 0.0010, 0.0010, step=0.4, chips=2, checks=1, grain="z"), mat, M, T(s * L / 2, 0, (h + 0.12) / 2)), b.add(ball(0.045, seg=10, rings=6), mat, M, T(s * L / 2, 0, h + 0.15))) for s in (-1, 1)]

def lantern(b, id, M, name):
    """Square paper lantern on an iron arm, unlit. M: the point on the wall, -Y away from it."""
    b.add(tube([(0, 0, 0.30), (0, -0.16, 0.34), (0, -0.24, 0.30)], 0.008, 6), "iron", M); b.add(rbox(0.05, 0.012, 0.16, 0.003), "iron", M, T(0, -0.004, 0.28)); b.part(id, name=name, can=["light", "strike"], sound="wood", pivot="top"); C = M @ T(0, -0.24, 0)
    b.add(tube([(0, 0, 0.300), (0, 0, 0.215)], 0.0035, 5), "iron", C); b.add(extrude([(-0.13, 0.17), (0.13, 0.17), (0.045, 0.225), (-0.045, 0.225)], 0.20, 0.005), "frame", C); [b.add(rbox(0.022, 0.022, 0.34, 0.003, 1, "z"), "frame", C, T(sx * 0.085, sy * 0.085, 0.0)) for sx in (-1, 1) for sy in (-1, 1)]; [b.add(rbox(0.21, 0.21, 0.022, 0.004), "frame", C, T(0, 0, z)) for z in (-0.17, 0.165)]
    for k in range(4): b.add(paper(0.15, 0.31, k, 0.001, 2, 2), "lantern_paper", C, Rz(k * PI / 2), T(0, -0.083, 0)); b.add(rbox(0.15, 0.012, 0.010, 0.002), "frame", C, Rz(k * PI / 2), T(0, -0.088, 0.03))
    b.add(revolve([(0.0, -0.155), (0.016, -0.155), (0.015, -0.07), (0.004, -0.066), (0.0, -0.066)], 10), "candle", C); b.add(revolve([(0.0, -0.066), (0.006, -0.055), (0.0045, -0.040), (0.0, -0.020)], 8), "flame", C); b.part()

def front(coll):
    b = Builder("front"); H = sum((openings(k)["S"] for k in P.ROOMS), []); y = P.FRONT[0]; doors = sorted(h for h in H if h[2] == 0); wins = sorted(h for h in H if 0 < h[2] < 1.5); posts = P.PILLARS; q0 = 0.80
    for i, (a, c) in enumerate(zip(posts[:-1], posts[1:])):          # bay by bay: plaster over a plinth of stone slabs
        a, c = max(a, -14.5), min(c, 14.5); hs = [(max(h[0], a), min(h[1], c), *h[2:]) for h in H if h[1] > a and h[0] < c]; plaster(b, "-y", y, a, c, q0, 3.92, [h for h in hs if h[3] > q0], [[(a + 0.35, 1.7, .16, .24, .7)], [], [(c - 0.4, 3.2, .2, .13, 0)], [], []][i % 5], "plaster", None, 300 + i, 0.004)
        for s0, s1 in spans(a + 0.10, c - 0.10, [h for h in doors if h[1] > a and h[0] < c], 0.075):
            n = max(1, round((s1 - s0) / 0.85)); w = (s1 - s0) / n; M, u = face("-y", y, a, c)
            for r, (z0, z1) in enumerate(((0.0, 0.38), (0.38, 0.74))): [b.add(slab(w - 0.006, z1 - z0 - 0.006, 0.06, 0.006, 0.4, 0)[0], "bluestone", M, T(u(s0) + (k + .5) * w, -0.022 + WR.normal(0, 0.0015), (z0 + z1) / 2), Rx(PI / 2)) for k in range(n)]
            b.add(hewn(s1 - s0, 0.12, 0.065, 0.010, 0.0012, 0.0012, step=0.5, chips=3, grain="x"), "granite", M, T(u((s0 + s1) / 2), -0.018, 0.770))
    for x in posts[1:-1]: pillar(b, x, y - 0.005, 0, 3.62, 0.115, "timber_red", True, 18, 2)
    for z, h in ((3.08, 0.15), (3.50, 0.12)): b.add(hewn(29.0, 0.07, h, 0.012, 0.0015, 0.0020, step=0.8, chips=6, checks=3, grain="x"), "timber_red", T(0, y - 0.020, z))
    for i, x in enumerate(P.PILLARS): pillar(b, x, P.PILLAR_Y, 0, 3.02, P.PILLAR_R, "lacquer_red", True, 24, 2)
    for i, (a, c) in enumerate(zip(P.PILLARS[:-1], P.PILLARS[1:])):
        b.add(hewn(c - a - 0.02, 0.17, 0.27, 0.018, 0.0016, 0.0020, step=0.6, chips=3, checks=2, grain="x"), "timber_red", T((a + c) / 2, P.PILLAR_Y, 3.02)); b.add(hewn(c - a - 0.02, 0.10, 0.07, 0.010, 0.0010, 0.0020, step=0.8, chips=1, grain="x"), "timber_red", T((a + c) / 2, P.PILLAR_Y, 2.80))
        for x, s in ((a, 1), (c, -1)): b.add(brace(0.50, 0.24, 0.050), "timber_red", T(x + s * P.PILLAR_R * 0.92, P.PILLAR_Y, 2.762) @ S(s, 1, 1))
    b.add(hewn(29.4, 0.21, 0.09, 0.012, 0.0012, 0.0020, step=0.8, chips=4, grain="x"), "timber_red", T(0, P.PILLAR_Y, 3.205))      # plate the rafters rest on
    for x in P.PILLARS: b.add(hewn(0.13, 1.16, 0.21, 0.016, 0.0016, 0.0020, step=0.5, chips=1, checks=1, grain="y"), "timber_red", T(x, -0.17, 3.06))
    for s in (-1, 1): lantern(b, f"house.veranda.lantern{'W' if s < 0 else 'E'}", T(s * 1.62, y, 1.95), ["lantern by the door", "门边灯笼"])
    b.build(coll)

def veranda_floor(coll):
    b = Builder("floor_veranda"); way = lambda x, y: 0.010 * math.exp(-((y + 0.15) / 0.30) ** 2) * (0.6 + 0.4 * math.exp(-(x / 5) ** 2)); y0 = -1.0; n = 20; w = 29.2 / n
    for i in range(n): x = -14.6 + (i + .5) * w; g = slab(w - 0.008, 0.40, 0.23, 0.012, 0.6, 0.12); k = float(WR.random()); [b.add(q, "granite", T(x, y0 + 0.20, WR.normal(0, 0.0015)), rnd=k) for q in g]
    brick_floor(b, -14.6, -0.60, 14.6, 0.45, 0.35, ratio=2.2, bond=True, mat="flag", chip=0.28, crack=0.14, sag=way, ch=0.006, step=0.6); b.build(coll); b = Builder("bed_veranda"); b.add(rbox(29.5, 1.75, 0.02, 0.002), "soil", T(0, -0.20, -0.085)); b.build(coll)

def upstairs(coll):
    """The upper floor is a front and nothing more: no rooms behind it."""
    b = Builder("front_upper"); U = P.UP; z = U["z"]; W = U["w"]; y0, y1 = U["wall"]; mid = (y0 + y1) / 2; ps = U["pillars"]; H = []
    for i, (a, c) in enumerate(zip(ps[:-1], ps[1:])):
        m = (a + c) / 2; door = i in (1, 4, 7); w, h, sill = (1.80 if i == 4 else 1.30, 2.05, 0.02) if door else (1.90, 1.25, 0.80); hole = (m - w / 2, m + w / 2, z + sill, z + sill + h); H.append(hole); n = 4 if i == 4 else 2 if door else 3; M, u = face("-y", y0, a, c)
        plaster(b, "-y", y0, a, c, z, U["top"], [hole], [], "plaster", None, 340 + i, 0.004, 0.5); lining(b, M, u(hole[0]), u(hole[1]), hole[2], hole[3], y1 - y0, 0.075, "timber_red", sill=not door)
        for k in range(n):
            x = hole[0] + (k + .5) * w / n; q = w / n - 0.012; lo = 0.70 if door else 0.0
            if door: b.add(rbox(q, 0.030, lo - 0.02, 0.005, 1, "z"), "timber_red", T(x, y0 + 0.07, hole[2] + lo / 2)); b.add(rbox(q - 0.12, 0.040, lo - 0.16, 0.010, 2, "z"), "timber_red", T(x, y0 + 0.07, hole[2] + lo / 2))
            b.add(lattice(q, h - lo, "grid" if i % 2 else "step", n=2), "timber_red", T(x, y0 + 0.07, hole[2] + lo + (h - lo) / 2)); b.add(paper(q - 0.02, h - lo - 0.02, i * 5 + k, 0.004, 2, 2), "room_paper", T(x, y0 + 0.07, hole[2] + lo + (h - lo) / 2))
    core(b, "x", mid, -W - 0.1, W + 0.1, z - 0.3, U["top"], y1 - y0, H); b.add(rbox(2 * W, 0.02, 2.6, 0.002), "soot", T(0, y1 + 0.05, z + 1.35))
    for x in ps: pillar(b, x, U["pillar_y"], z, U["top"] - 0.02, 0.145, "lacquer_red", False, 18, 1); b.add(hewn(0.11, 1.3, 0.18, 0.014, 0.0014, 0.002, step=0.6, grain="y"), "timber_red", T(x, 0.78, U["top"] - 0.14))
    for a, c in zip(ps[:-1], ps[1:]):
        b.add(hewn(c - a - 0.02, 0.15, 0.24, 0.016, 0.0015, 0.0020, step=0.8, chips=2, checks=1, grain="x"), "timber_red", T((a + c) / 2, U["pillar_y"], U["top"] - 0.13)); [b.add(brace(0.42, 0.20, 0.045, False), "timber_red", T(x + s * 0.135, U["pillar_y"], U["top"] - 0.252) @ S(s, 1, 1)) for x, s in ((a, 1), (c, -1))]; rail(b, (a + 0.14, U["pillar_y"]), (c - 0.14, U["pillar_y"]), z, 0.85, ends=False, n=1)
    b.add(hewn(2 * W + 0.6, 0.12, 0.26, 0.014, 0.0015, 0.0020, step=0.8, chips=5, checks=3, grain="x"), "timber_red", T(0, -0.03, z - 0.13)); b.add(rbox(2 * W + 0.6, 1.40, 0.05, 0.004), "plank", T(0, 0.67, z - 0.025))
    for s in (-1, 1): core(b, "y", s * (W + 0.1), y0, 6.9, z - 0.3, U["top"], 0.2, []); plaster(b, "+x" if s > 0 else "-x", s * (W + 0.2), y0, 6.9, z - 0.3, U["top"], [], [], "plaster", None, 360 + s, 0.004, 0.8); rail(b, (s * W, U["pillar_y"] + 0.14), (s * W, y0), z, 0.85, ends=False, bays=1, n=1)
    b.build(coll)


# ------------------------------------------------------------------ the alley
LAMPS = (-11.95, -2.65, 2.65, 11.95); LAMP_Z = 1.45

def lamp(b, id, x, z):
    """Oil lamp in its niche: a saucer with a wick. It can be lit and lifted."""
    pot = [(0.0, 0.0), (0.030, 0.0), (0.028, 0.006), (0.012, 0.016), (0.012, 0.040), (0.046, 0.052), (0.052, 0.066), (0.048, 0.066), (0.034, 0.058), (0.0, 0.056)]; M = T(x, 8.965, z)
    b.part(f"{id}.broken", of=id, name=["shards", "碎瓷"], state="whole", can=["break"], sound="china", shown=["broken"], hidden=True); [b.add(g, "clay_pot", M, T(0, 0, 0.006)) for g in kit.shards([(0.0, 0.004), (0.030, 0.006), (0.044, 0.030), (0.052, 0.066)], 7, 60 + round(abs(x) * 10), 0.005, 0.0, 0.020)]
    b.part(id, of=id, name=["oil lamp in a niche", "壁龛油灯"], state="whole", can=["light", "lift", "break"], sound="china", shown=["whole"]); b.add(revolve(pot, 20), "clay_pot", M); b.add(revolve([(0.0, 0.0605), (0.040, 0.0605)], 14), "oil", M); b.add(tube([(0.0, 0, 0.060), (0.02, -0.014, 0.064), (0.038, -0.028, 0.071)], 0.0028, 5), "wick", M); b.add(revolve([(0.0, 0.070), (0.006, 0.080), (0.0045, 0.096), (0.0, 0.114)], 8), "flame", M, T(0.038, -0.028, 0)); b.part()

def alley(coll):
    x0, y0, x1, y1 = P.ALLEY; b, fl, jo = Builder("room_alley"), Builder("floor_alley"), Builder("joinery_alley"); back = sum((openings(k)["N"] for k in P.ROOMS), []); nh = 0.36; niches = [(x - 0.13, x + 0.13, LAMP_Z - 0.02, LAMP_Z + nh) for x in LAMPS]; low = ("plaster_tar", 0.80)
    brick_floor(fl, x0, y0, x1, y1 - 0.18, 0.455, ratio=1.7, bond=True, mat="flag", chip=0.32, crack=0.16, step=0.6, sag=lambda x, y: 0.013 * math.exp(-((y - 7.45) / 0.34) ** 2), ch=0.006, loose=0.0026); brick_floor(fl, x0, y1 - 0.18, x1, y1, 0.18, z=-0.045, ratio=4.0, mat="flag", chip=0.3, crack=0.1); bed = Builder("bed_alley"); bed.add(rbox(x1 - x0 + 0.3, y1 - y0 + 0.3, 0.02, 0.002), "soil", T((x0 + x1) / 2, (y0 + y1) / 2, -0.10))      # a gutter along the outer wall
    Ma, u = plaster(b, "+y", y0, x0, x1, 0, TOP, back, [(-3.2, 1.35, .34, .30, .75), (0.6, 2.2, .42, .22, .6), (5.9, 1.6, .30, .42, .8), (11.4, 2.0, .46, .28, .75)], "plaster_poor", low, 400, cell=0.6, flakes=False); Mb, v = plaster(b, "-y", y1, x0, x1, -0.07, 4.4, niches, [(-13.4, 1.8, .3, .4, .8), (0.0, 1.35, .50, .30, .8), (10.4, 1.5, .3, .24, .75)], "plaster_poor", (low[0], low[1] + 0.07), 402, cell=0.6, flakes=False)
    plaster(b, "+x", x0, y0, y1, 0, TOP, [], [(7.7, 1.8, .34, .4, .8)], "plaster_poor", low, 404); plaster(b, "-x", x1, y0, y1, 0, TOP, [(*P.EAST_DOOR, 0, P.DOOR_H)], [], "plaster_poor", low, 406); core(b, "x", 9.0, -14.7, 14.7, -0.07, 6.4, 0.2, niches); lining(jo, face("-x", x1, y0, y1)[0], y1 - P.EAST_DOOR[1], y1 - P.EAST_DOOR[0], 0, P.DOOR_H, 0.2, sill=False); threshold(jo, T(14.62, 0, 0) @ Rz(PI / 2), *P.EAST_DOOR, 0, 0.13)
    for i, x in enumerate(LAMPS):                                   # niches, black with soot
        b.add(rbox(0.26, 0.01, nh + 0.02, 0.001), "soot", T(x, 9.075, LAMP_Z + nh / 2 - 0.01)); [b.add(rbox(0.008, 0.14, nh + 0.02, 0.001), "soot", T(x + s * 0.129, 9.0, LAMP_Z + nh / 2 - 0.01)) for s in (-1, 1)]; b.add(rbox(0.26, 0.14, 0.008, 0.001), "soot", T(x, 9.0, LAMP_Z + nh)); jo.add(hewn(0.36, 0.22, 0.032, 0.007, 0.001, 0.0008, step=0.15, chips=2, grain="x"), "bluestone", T(x, 8.965, LAMP_Z - 0.016))
        a = np.linspace(0, PI, 9); jo.add(tube([(x + 0.150, 8.888, LAMP_Z), *[(x + 0.150 * math.cos(q), 8.888, LAMP_Z + nh - 0.06 + 0.08 * math.sin(q)) for q in a], (x - 0.150, 8.888, LAMP_Z)], 0.014, 6), "wall_brick"); lamp(b, f"house.alley.lamp{i + 1}", x, LAMP_Z)
    for i, (a, c, hole) in enumerate(((x0, 0.0, (-9.2, -6.0, 8.0, y1)), (0.0, x1, (6.0, 9.2, 8.0, y1)))): ceiling(b, a - 0.02 * (i == 0), y0 - 0.02, c + 0.02 * (i == 1), y1 + 0.02, [], "rafter", hole=hole)
    for x in P.PILLARS[1:-1]:                                       # posts on both sides and a crossbeam in every bay
        near = 4.4 < abs(x) < 9.25; jo.add(hewn(0.13, y1 - y0 - (0.90 if near else 0.0), 0.17, 0.014, 0.0018, 0.0025, step=0.5, chips=2, checks=1, grain="y"), "rafter", T(x, (y0 + y1 - (0.90 if near else 0.0)) / 2, P.CEIL - 0.11 - 0.085))
        for y, s in ((y0, 1), (y1, -1)):
            if s < 0 and near or any(h[0] - 0.12 < x < h[1] + 0.12 for h in back if s > 0): continue
            jo.add(hewn(0.13, 0.09, P.CEIL - 0.28, 0.012, 0.0018, 0.0025, step=0.5, chips=2, checks=2, grain="z"), "post", T(x, y + s * 0.030, (P.CEIL - 0.28) / 2))
    for q0, q1 in ((x0, x1),): jo.add(hewn(q1 - q0, 0.05, 0.12, 0.010, 0.0015, 0.0020, step=0.8, chips=6, checks=2, grain="x"), "rafter", T((q0 + q1) / 2, y0 + 0.012, 2.52))
    [q.build(coll) for q in (b, fl, jo, bed)]
    for s in (-1, 1): stair(coll, s)

def stair(coll, s):
    """Steep stairs along the outer wall, climbing away from the middle, a cupboard under them, and a door at the top that stays shut until the upper floor is built."""
    side = "W" if s < 0 else "E"; b = Builder(f"alley_stairs_{side}"); xa, xb = P.STAIRS["x"]; y0, y1 = P.STAIRS["y"]; n = P.STAIRS["steps"]; H = P.UP["z"]; h = H / n; g = (xb - xa) / (n - 1); M = S(s, 1, 1); my = (y0 + y1) / 2; w = y1 - y0
    for i in range(n - 1):                                          # treads hollowed by feet, and the boards between them
        x = xa + i * g; z = (i + 1) * h; q = hewn(w - 0.09, g + 0.035, 0.036, 0.010, 0.0010, 0.0010, step=0.11, chips=2, checks=1, grain="x"); q = q.warp(lambda v: v - np.stack([0 * v[:, 0], 0 * v[:, 0], np.where(v[:, 2] > 0, 0.009 * np.exp(-(v[:, 0] / 0.2) ** 2), 0)], 1)); b.add(q, "plank", M, T(x + g / 2 - 0.010, my, z - 0.018), Rz(PI / 2)); b.add(rbox(0.016, w - 0.09, h - 0.03, 0.003, 1, "y"), "plank", M, T(x + 0.012, my, z - h / 2 - 0.018))
    b.add(rbox(0.016, w - 0.09, h - 0.02, 0.003, 1, "y"), "plank", M, T(xb + 0.012, my, H - h / 2 - 0.03)); k = h / g
    for y in (y0 + 0.022, y1 - 0.022): b.add(extrude([(xa - 0.10, 0.0), (xa + 0.17, 0.0), (xb + 0.05, H - 0.29), (xb + 0.05, H + 0.02), (xb - 0.10, H + 0.02), (xa - 0.10, 0.10)], 0.044, 0.006), "post", M, T(0, y, 0))
    p = lambda x, up: (x, y0 + 0.02, (x - xa) * k + up); [b.add(hewn(0.075, 0.075, L, 0.010, 0.001, 0.001, step=0.4, chips=2, checks=1, grain="z"), "post", M, T(x, y0 + 0.02, z + L / 2)) for x, z, L in ((xa - 0.02, 0.0, 1.12), (xa + 1.30, 1.30 * k + 0.1, 0.92))]; b.add(ball(0.05, seg=12, rings=8), "post", M, T(xa - 0.02, y0 + 0.02, 1.15)); b.add(tube([p(xa - 0.02, 1.04), p(xa + 1.9, 1.04)], 0.030, 10), "panel_warm", M); [b.add(rbox(0.026, 0.026, 0.86, 0.004, 1, "z"), "post", M, T(xa + 0.22 * j, y0 + 0.02, 0.22 * j * k + 0.60)) for j in range(1, 6)]
    # boards under the stairs, with the cupboard's door in them
    d0, d1, dh = 7.92, 8.67, 1.80; top = lambda x: max(0.02, (x - xa) * k - 0.335 + 0.09); x = xa + 0.62
    while x < xb - 0.01:
        q = min(x + WR.uniform(0.15, 0.21), xb); q = d0 - 0.04 if x < d0 - 0.04 < q + 0.05 else q; q = xb if xb - q < 0.08 else q
        if d0 - 0.05 < x < d1 + 0.03: q = d1 + 0.04 if x < d1 else q
        a, c = top(x), top(q); z0 = dh + 0.055 if d0 - 0.05 <= x < d1 else 0.0; g2 = extrude([(x + 0.002, z0), (q - 0.002, z0), (q - 0.002, min(c, P.CEIL)), (x + 0.002, min(a, P.CEIL))], 0.022, 0.003, "z"); b.add(g2, "plank", M, T(0, y0 + 0.030, 0)); x = q
    for x in (d0 - 0.03, d1 + 0.03): b.add(hewn(0.055, 0.075, dh + 0.05, 0.006, 0.001, 0.001, step=0.5, chips=1, grain="z"), "post", M, T(x, y0 + 0.022, (dh + 0.05) / 2))
    b.add(hewn(d1 - d0 + 0.12, 0.075, 0.055, 0.006, 0.001, 0.001, step=0.4, grain="x"), "post", M, T((d0 + d1) / 2, y0 + 0.022, dh + 0.0275))
    for j in range(5): b.add(hewn(w / 5 - 0.004, 0.022, P.CEIL - 0.02, 0.004, 0.001, 0.0015, step=0.6, chips=1, checks=1, grain="z"), "plank", M, T(xb + 0.045, y0 + (j + .5) * w / 5, (P.CEIL - 0.02) / 2), Rz(PI / 2))      # the end of the cupboard
    b.add(rbox(xb - 7.0, 0.20, 0.022, 0.004), "plank", M, T((xb + 7.0) / 2, y1 - 0.11, 1.45)); b.part(f"house.alley.closet{side}", name=["cupboard under the stairs", "楼梯下壁橱"], state="leaf", can=["open", "search", "strike", "mark"], sound="wood", fits_a_person=True, hinge=dict(at=[round(s * d1, 4), y0 - 0.010, 0.02], axis=[0, 0, 1], turn=s * 2.45), holds=[dict(at=[round(s * 8.30, 3), 8.38, 0.77], size=[1.2, 0.56, 1.44])])
    leaf(b, M @ T(d1, y0 - 0.010, 0.02) @ S(1, -1, 1) @ T(0, 0, 0), d1 - d0, dh - 0.03, -1, "plank", 0.036, seed=70 + s); b.part()
    # the shaft above the ceiling, the landing and the shut door
    zt = 6.35; xs = 5.95; xe = 10.20
    for a, c, y in ((xs, xe, y0 - 0.020),): m = round((c - a) / 0.2); [b.add(hewn((c - a) / m - 0.003, 0.022, zt - 3.18, 0.004, 0.001, 0.0015, step=0.8, chips=1, grain="z"), "plank", M, T(a + (j + .5) * (c - a) / m, y, (zt + 3.18) / 2)) for j in range(m)]
    for j in range(4): b.add(rbox(0.022, w / 4 - 0.003, zt - 3.18, 0.004, 1, "z"), "plank", M, T(xs, y0 + (j + .5) * w / 4, (zt + 3.18) / 2))
    m = 20; [b.add(hewn((xe - xs) / m - 0.004, w + 0.05, 0.026, 0.004, 0.001, 0.001, step=0.5, grain="y"), "ceiling_board", M, T(xs + (j + .5) * (xe - xs) / m, my, zt)) for j in range(m)]; [b.add(hewn(0.07, w, 0.10, 0.008, 0.001, 0.001, step=0.5, grain="y"), "rafter", M, T(x, my, zt - 0.06)) for x in (6.6, 7.7, 8.8)]
    for j in range(3): b.add(hewn(0.24, w - 0.02, 0.04, 0.005, 0.001, 0.001, step=0.4, chips=1, grain="y"), "plank", M, T(xb + 0.15 + j * 0.245, my, H - 0.02))
    F, u = face("-x" if s > 0 else "+x", s * 9.90, y0, y1); core(b, "y", s * 10.0, y0, y1, H - 0.05, zt, 0.2, [(y0 + 0.06, y1 - 0.06, 0, H + 1.95)]); plaster(b, "-x" if s > 0 else "+x", s * 9.90, y0, y1, H, zt, [(y0 + 0.06, y1 - 0.06, H, H + 1.95)], [], "plaster_poor", None, 420 + s); mid = (u(y0 + 0.06) + u(y1 - 0.06)) / 2; lining(b, F @ T(0, 0, H), mid - 0.33, mid + 0.33, 0, 1.90, 0.2, 0.095, "post", sill=False)
    name = ["door to the upper floor", "上楼的门"]; b.part(f"house.alley.stairDoor{side}", name=name, state="leaf", can=["strike", "mark"], sound="wood", hinge=kit.turn_about(F @ T(0, 0, H), (mid - 0.33, 0.055, 0.02), (0, 0, 1), -1.5)); leaf(b, F @ T(mid - 0.33, 0.055 + 0.045, H + 0.02), 0.66, 1.87, 1, "plank", 0.040, seed=80 + s); b.part(); b.add(rbox(0.66, 0.02, 1.95, 0.001), "soot", F, T(mid, 0.17, H + 0.97)); b.build(coll)


# ------------------------------------------------------------------ garden strips and yard
def wall_run(b, look, at, a0, a1, z0, z1, seed, patches=(), holes=(), cell=0.5):
    M, u = plaster(b, look, at, a0, a1, z0 + 0.42, z1, holes, patches, "plaster", None, seed, 0.006, cell, False); n = max(1, round((a1 - a0) / 0.8)); w = (a1 - a0) / n
    for k in range(n): b.add(slab(w - 0.008, 0.41, 0.08, 0.010, 0.5, 0)[0], "bluestone", M, T((k + .5) * w, -0.030 + WR.normal(0, .003), z0 + 0.21), Rx(PI / 2))
    b.add(hewn(a1 - a0, 0.07, 0.05, 0.010, 0.002, 0.001, step=0.5, chips=3, grain="x"), "granite", M, T((a1 - a0) / 2, 0.0, z0 + 0.435)); return M, u

def rock(r, seed, flat=0.75):
    q = np.random.default_rng(seed); g = ball(r, r * q.uniform(.7, 1.1), r * flat, 14, 9); d = g.v / np.linalg.norm(g.v, axis=1, keepdims=True); f = 1 + sum(0.14 * np.sin(d @ q.normal(0, 2.6, 3) + q.uniform(0, 6)) for _ in range(5)); g.v = g.v * f[:, None]; g.pc = g.v.copy(); g.uv = None; return g

def garden(coll):
    """The strips in front of the veranda on both sides of the yard: bare earth, a few stones, a low wall."""
    b = Builder("garden"); y = -2.40; zt = 2.35
    for s in (-1, 1):
        x0, x1 = sorted((s * 4.15, s * 14.5)); n = 26; m = 4; q = np.random.default_rng(5 + s); Z = q.normal(0, 0.02, (n + 1, m + 1)); g = sheet(lambda U, V: (x0 + (x1 - x0) * U, y + (-1.0 - y) * V, G - 0.06 + Z + 0.05 * np.abs(V - 0.5)), n, m); g.uv = None; g.pc = g.v.copy(); b.add(g, "soil", rnd=0.4 + 0.1 * s)
        c = s * 9.3; hole = (c - 0.45, c + 0.45, 0.95, 1.75); wall_run(b, "+y", y, x0, x1, G, zt, 500 + s, [(c + 2.6, 1.0, .36, .28, .75), (c - 3.4, 1.6, .24, .18, .5)], [hole]); core(b, "x", y - 0.12, x0, x1, G, zt, 0.24, [hole]); coping(b, (x0 - 0.1, y - 0.12), (x1 + 0.1, y - 0.12), zt, sides=(0, 1), pitch=0.30); M, u = face("+y", y, x0, x1); lining(b, M, u(hole[1]), u(hole[0]), hole[2], hole[3], 0.20, 0.08, "bluestone", True); b.add(lattice(0.9, 0.8, "ice"), "bluestone", T(c, y - 0.08, 1.35)); b.add(rbox(0.9, 0.01, 0.8, 0.001), "soot", T(c, y - 0.20, 1.35))
        for k in range(7): r = q.uniform(0.08, 0.30); b.add(rock(r, 40 * k + 3 + s, q.uniform(.5, .9)), "taihu", T(x0 + (x1 - x0) * q.random(), q.uniform(y + 0.35, -1.35), G - 0.04 + r * 0.25), Rz(q.uniform(0, 6)))
        for k in range(26): b.add(tuft(q, q.uniform(.10, .24)), "grass", T(x0 + (x1 - x0) * q.random(), q.uniform(y + 0.08, -1.05) if k % 3 else y + 0.10, G - 0.05))
        # the end of the veranda
        e = s * 14.6; hole = [(-0.88, 0.32, 0, 2.10)] if s > 0 else []; look = "-x" if s > 0 else "+x"; plaster(b, look, e, y, 0.45, G, 3.62, hole, [(-1.7, 1.5, .26, .3, .75)] if s > 0 else [(-0.35, 1.75, .22, .30, .75)], "plaster", None, 520 + s, 0.005, 0.5); core(b, "y", e + s * 0.12, y - 0.2, 0.45, G, 3.62, 0.24, hole)
    M, u = face("-x", 14.6, y, 0.45); lining(b, M, u(0.32), u(-0.88), 0, 2.10, 0.24, 0.075, "timber_red", False); threshold(b, T(14.70, 0, 0) @ Rz(PI / 2), -0.88, 0.32, 0, 0.14, "timber_red"); double_door(b, "house.veranda.gate", ["gate at the end of the veranda", "廊门"], T(14.60, -0.28, 0) @ Rz(PI / 2), 1.2, "plank", outer=False, inner=[(1.22, "bolt_old")], h=2.06, seed=95); b.build(coll)

def tuft(q, h):
    """Weeds between the stones: a few bent blades."""
    G_ = []
    for _ in range(int(q.integers(5, 9))):
        a = q.uniform(0, 6.28); l = h * q.uniform(.6, 1.2); o = l * q.uniform(.25, .7); w = q.uniform(.004, .008); t = np.linspace(0, 1, 4); c = np.stack([o * t ** 1.8, 0 * t, l * (t - 0.25 * t ** 3)], 1); side = np.stack([0 * t, w * (1 - t * 0.9), 0 * t], 1); v = np.vstack([c - side, c + side]) @ Rz(a)[:3, :3].T + [q.normal(0, .02), q.normal(0, .02), 0]; G_.append(Geo(v, [(i, i + 1, i + 5, i + 4) for i in range(3)]))
    return join(G_)

WELL = (-2.45, -5.35); FRAME = 2.75

def yard(coll):
    x0, y0, x1, y1 = P.YARD; fl = Builder("floor_yard"); bed = Builder("bed_yard"); b = Builder("yard"); wx, wy = WELL; k = 0.98; cut = (wx - k, wx + k, wy - k, wy + k)
    way = lambda x, y: 0.016 * math.exp(-((abs(x) - 2.6 * min(1, max(0, (-4 - y) / 5))) / 0.55) ** 2)
    for a, c, e, f in ((x0, cut[0], cut[2], cut[3]), (cut[1], x1, cut[2], cut[3]), (x0, x1, y0, cut[2]), (x0, x1, cut[3], y1)): brick_floor(fl, a, e, c, f, 0.50, z=G, ratio=1.6, bond=True, mat="paver", chip=0.35, crack=0.14, sag=way, ch=0.009, loose=0.004, step=0.6)
    for s in (-1, 1):
        wall_run(b, "-x" if s > 0 else "+x", s * 4.0, y0, y1, G, 2.75, 540 + s, [(-8.0, 1.5, .5, .4, .8), (-3.2, 1.9, .28, .22, .6)] if s < 0 else [(-6.2, 1.2, .42, .34, .8), (-10.4, 1.9, .24, .3, .7)]); core(b, "y", s * 4.15, y0 - 0.1, y1, G, 2.75, 0.30, []); coping(b, (s * 4.15, y0 - 0.1), (s * 4.15, y1 + 0.02), 2.75, sides=((1, 0) if s < 0 else (0, 1)))
        b.add(hewn(0.34, 0.34, 2.85, 0.016, 0.003, 0.002, step=0.6, chips=4, grain="z"), "granite", T(s * 4.13, y1 + 0.02, G + 1.42))      # stone post where the wall meets the veranda
    for x, y, w, d in ((0, (y0 + cut[2]) / 2, x1 - x0 + 0.3, cut[2] - y0 + 0.3), (0, (y1 + cut[3]) / 2, x1 - x0 + 0.3, y1 - cut[3] + 0.3), ((x0 + cut[0]) / 2 - 0.07, wy, cut[0] - x0 + 0.15, 2 * k), ((x1 + cut[1]) / 2 + 0.07, wy, x1 - cut[1] + 0.15, 2 * k)): bed.add(rbox(w, d, 0.02, 0.002), "soil", T(x, y, G - 0.085))
    [q.build(coll) for q in (fl, bed)]; stage_back(b); well(b, wx, wy); washing(b); wood_pile(b)
    q = np.random.default_rng(9); [b.add(tuft(q, q.uniform(.06, .16)), "grass", T(s * (3.92 - abs(q.normal(0, .05))), q.uniform(y0 + 0.2, y1 - 0.2), G - 0.01)) for s in (-1, 1) for _ in range(12)]
    vat(b, "house.yard.vat", T(3.38, -1.72, G)); b.build(coll)

def stage_back(b):
    """The back of the Opera Stage: its stone base, a wall of boards, the two ghost doors and the steps down from them. The courtyard's model has no back, because nobody could stand here."""
    y, z = P.STAGE_Y, P.STAGE_Z; x0, x1 = -4.0, 4.0; top = 4.35; F, u = face("+y", y, x0, x1); dw, dh = 1.10, 2.10; D = [(c - dw / 2, c + dw / 2) for c in P.STAGE_DOORS]
    for r, (a, c) in enumerate(((G, 0.14), (0.14, 0.48), (0.48, z - 0.10))): n = 8; w = (x1 - x0) / n; [b.add(slab(w - 0.008, c - a - 0.008, 0.12, 0.010, 0.5, 0)[0], "bluestone", F, T((i + .5) * w, WR.normal(0, .003), (a + c) / 2), Rx(PI / 2)) for i in range(n)]
    b.add(hewn(x1 - x0, 0.24, 0.10, 0.014, 0.002, 0.001, step=0.6, chips=5, grain="x"), "granite", T(0, y + 0.02, z - 0.05)); b.add(rbox(x1 - x0, 0.02, top - G, 0.002), "soot", T(0, y - 0.13, (top + G) / 2))
    posts = [-3.93, -1.90, 0.0, 1.90, 3.93]
    for x in posts: pillar(b, x, y + 0.02, z, top, 0.13, "timber_red", False, 18, 2)
    for zz, h in ((z + dh + 0.12, 0.16), (top - 0.10, 0.22)): b.add(hewn(x1 - x0, 0.13, h, 0.012, 0.0015, 0.002, step=0.7, chips=4, checks=2, grain="x"), "timber_red", T(0, y + 0.03, zz))
    for a, c in zip(posts[:-1], posts[1:]):                         # boards standing upright between the posts, left out where the doors are
        x = a + 0.12
        while x < c - 0.13:
            q = min(x + WR.uniform(.19, .27), c - 0.12); over = next((d for d in D if x < d[1] + 0.08 and q > d[0] - 0.08), None)
            if over and x < over[0] - 0.08: q = over[0] - 0.08; over = None
            elif over and x < over[1] + 0.08: q = min(q, over[1] + 0.08)
            lo = z + dh + 0.19 if over else z
            f = z + dh + 0.06; f > lo and b.add(hewn(q - x - 0.004, 0.030, f - lo, 0.005, 0.0012, 0.0015, step=0.6, chips=2, checks=1, grain="z"), "plank", T((x + q) / 2, y - 0.01, (lo + f) / 2))
            x = q
    plaster(b, "+y", y - 0.005, x0 + 0.05, x1 - 0.05, z + dh + 0.17, top - 0.18, [], [(-0.75, 3.45, .30, .20, 0), (2.9, 3.62, .22, .16, 0)], "plaster_poor", None, 77, 0.003, 0.5, False)      # above the boards only lime: the moon shines on it over the roof of the house
    eave(b, x0 - 0.1, x1 + 0.1, y + 0.78, top + 0.02, 1.2, 0.50)
    for s, (a, c) in zip((-1, 1), D):
        m = (a + c) / 2; k = "W" if s < 0 else "E"; lining(b, F, u(c), u(a), z, z + dh, 0.12, 0.08, "lacquer_red", False); id = f"house.yard.stageDoor{k}"; w2 = dw / 2; name = ["ghost door of the stage, from behind", "戏台鬼门背面"]      # they open towards the yard
        double_door(b, id, name, T(m, y - 0.045, z) @ Rz(0), dw, "plank", turn=1.38, outer=False, h=dh - 0.03, seed=50 + s)
        r, t = (z - G) / 6, 0.29; yl = y + 1.16; W = 1.50
        n = 3; [b.add(q, "granite", T(m, y + 0.05 + (i + .5) * 1.11 / n, z)) for i in range(n) for q in slab(W, 1.11 / n - 0.006, 0.16, 0.012, 0.6, 0.15)]; b.add(rbox(W - 0.06, 1.06, z - G - 0.12, 0.01), "bluestone", T(m, y + 0.58, (z + G - 0.12) / 2))
        for i in range(1, 6): zt = z - i * r; ys = yl + (i - 1) * t; [b.add(q, "granite", T(m, ys + t / 2 + 0.01, zt), rnd=0.3 + 0.1 * i) for q in slab(W, t + 0.03, r, 0.014, 0.7, 0.08)]; b.add(rbox(W - 0.04, t, max(zt - r - G, 0.02), 0.006), "bluestone", T(m, ys + t / 2, (zt - r + G) / 2)) if i < 5 else None
        for e in (-1, 1): b.add(extrude([(yl - 0.02, G), (yl + 5 * t + 0.20, G), (yl + 5 * t + 0.20, G + 0.10), (yl + 0.05, z + 0.03), (yl - 0.02, z + 0.03)], 0.17, 0.012), "granite", T(m + e * (W / 2 + 0.085), 0, 0) @ Rz(PI / 2)); rail(b, (m + e * (W / 2 + 0.04), y + 0.16), (m + e * (W / 2 + 0.04), yl - 0.03), z, 0.80, "timber_red", True, 1)

def well(b, x, y):
    """A deep well with an eight-sided rim, a winch over it and a lid in two halves."""
    r0, r1, h = 0.43, 0.63, 0.50; k = 0.98; M = T(x, y, G); a8 = lambda i: (i + 0.5) * PI / 4
    for i in range(8):                                              # stones from the shaft out to the paving
        a, c = i * PI / 4, (i + 1) * PI / 4; q = lambda t: np.array([math.cos(t), math.sin(t)]) * (k / max(abs(math.cos(t)), abs(math.sin(t)))); p = np.array([q(a), q(c), np.array([math.cos(c), math.sin(c)]) * r0, np.array([math.cos(a), math.sin(a)]) * r0]); m = p.mean(0); b.add(_slab((p - m) * 0.992 + m, 0.12, 0.010), "paver", M, T(0, 0, WR.normal(0, .003)))
        w = 2 * r1 * math.tan(PI / 8); inn = 2 * r0 * math.tan(PI / 8); g = extrude([(-w / 2, r1 * -1), (w / 2, -r1), (inn / 2, -r0), (-inn / 2, -r0)], h, 0.020).at(Rx(PI / 2)); g.pc = g.v.copy(); b.add(g, "granite", M, Rz(a8(i) + PI / 2), T(0, 0, h / 2))
    for j in range(7): z = -0.06 - j * 0.24; [b.add(rbox(2 * (r0 + 0.10) * math.tan(PI / 8) - 0.008, 0.10, 0.232, 0.012), "bluestone", M, Rz(a8(i) + (j % 2) * PI / 8), T(0, r0 + 0.06, z - 0.11)) for i in range(8)]
    b.add(revolve([(0.0, -1.42), (0.52, -1.42)], 24), "black_water", M)
    b.part("house.yard.well", name=["well", "古井"], can=["search", "strike", "mark"], sound="stone", holds=[dict(at=[round(x - 0.12, 3), round(y + 0.10, 3), round(G + 0.12, 3)], size=[0.32, 0.32, 0.40])]); b.add(revolve([(r0 + 0.012, h - 0.004), (r0 + 0.03, h + 0.006), (r1 - 0.05, h + 0.004), (r1 - 0.03, h - 0.006)], 8, PI / 8), "granite", M); b.part()
    for s in (-1, 1):                                               # forked posts and the roller
        b.add(hewn(0.13, 0.15, 1.30, 0.014, 0.002, 0.003, step=0.3, chips=3, checks=3, grain="z"), "plain_wood", M, T(s * 0.80, 0, 0.65)); [b.add(hewn(0.055, 0.12, 0.30, 0.010, 0.001, 0.001, step=0.2, chips=1, grain="z"), "plain_wood", M, T(s * 0.80, e * 0.075, 1.36), Rx(-e * 0.35)) for e in (-1, 1)]; b.add(hewn(0.09, 0.80, 0.11, 0.012, 0.002, 0.002, step=0.3, chips=2, grain="y"), "plain_wood", M, T(s * 0.80, 0, 0.055))
        b.add(beam((s * 0.80, -0.34, 0.10), (s * 0.80, -0.03, 0.72), 0.05), "plain_wood", M); b.add(beam((s * 0.80, 0.34, 0.10), (s * 0.80, 0.03, 0.72), 0.05), "plain_wood", M)
    b.part("house.yard.winch", name=["winch", "辘轳"], state="pose", can=["move", "strike"], sound="wood", hinge=dict(at=[x, y, round(G + 1.37, 4)], axis=[1, 0, 0], turn=2.6), values={"0": "still", "1": "turned"}); A = M @ T(0, 0, 1.37)
    b.add(revolve([(0.0, -0.98), (0.034, -0.98), (0.036, -0.70), (0.075, -0.69), (0.080, 0.0), (0.075, 0.69), (0.036, 0.70), (0.034, 1.02), (0.0, 1.02)], 14).at(Ry(PI / 2)), "plain_wood", A); b.add(beam((1.00, 0, 0.02), (1.00, 0, -0.34), 0.045, 0.030), "plain_wood", A); b.add(revolve([(0.016, 0), (0.019, 0.02), (0.017, 0.14), (0.0, 0.145)], 10).at(Ry(PI / 2)), "bolt_old", A, T(1.01, 0, -0.31))
    [b.add(RING(0.088, 0.010, 10, 4), "rope", A, T(-0.05 + j * 0.021, 0, 0), Rz(PI / 2 + 0.04), rnd=0.5) for j in range(8)]; b.part()
    b.add(tube([(0.105, -0.088, 1.37), (0.105, -0.088, 0.6), (0.10, -0.086, -1.45)], 0.009, 4), "rope", M)
    for s, k2 in ((-1, "W"), (1, "E")):
        a = np.linspace(-PI / 2, PI / 2, 9); id = f"house.yard.wellLid{k2}"; b.part(id, name=["half of the well's lid", "半块井盖"], state="leaf", can=["open", "search"], sound="wood", start="shut" if s < 0 else "open", hinge=dict(at=[round(x + s * 0.56, 4), y, round(G + h + 0.012, 4)], axis=[0, 1, 0], turn=s * 1.75)); n = 3; R0 = 0.55
        for j in range(n): p, q = j * R0 / n, (j + 1) * R0 / n; Y = lambda v: math.sqrt(max(0.60 ** 2 - v * v, 0.04)); g = extrude([(p + 0.003, -Y(p)), (q - 0.003, -Y(q)), (q - 0.003, Y(q)), (p + 0.003, Y(p))], 0.030, 0.005, "z").at(Rx(PI / 2)); b.add(g, "plain_wood", M, S(s, 1, 1), T(0, 0, h + 0.026))
        for e in (-0.28, 0.28): b.add(hewn(R0 - 0.06, 0.07, 0.026, 0.005, 0.001, 0.001, step=0.2, grain="x"), "plain_wood", M, T(s * R0 / 2, e, h + 0.054))
        b.part()
    bucket(b, "house.yard.bucket", T(x + 0.40, y + 1.28, G))

def bucket(b, id, M, name=("bucket", "水桶")):
    """Bucket of staves with two hoops and a rope handle; empty, so something can lie in it."""
    b.part(id, name=list(name), can=["lift", "search"], sound="wood", holds=[kit.room_in(M, (0, 0, 0.17), (0.20, 0.20, 0.22))]); n = 12
    for i in range(n): a = i * 2 * PI / n; w = 2 * 0.155 * math.tan(PI / n) - 0.002; g = extrude([(-w * 0.43, 0), (w * 0.43, 0), (w / 2, 0.29 + (0.10 if i in (0, 6) else 0)), (-w / 2, 0.29 + (0.10 if i in (0, 6) else 0))], 0.015, 0.003, "z"); b.add(g, "plain_wood", M, Rz(a), T(0, 0.137, 0), Rx(-0.075))
    b.add(revolve([(0.0, 0.03), (0.128, 0.03), (0.128, 0.045), (0.0, 0.045)], 24), "plain_wood", M); [b.add(RING(r, 0.0055, 24), "iron", M, T(0, 0, z), Rx(PI / 2)) for r, z in ((0.152, 0.07), (0.164, 0.23))]; b.add(tube([(0.0, 0.162, 0.36), (0.02, 0.10, 0.47), (0.02, 0.0, 0.50), (0.02, -0.10, 0.47), (0.0, -0.162, 0.36)], 0.008, 6), "rope", M); b.part()

def washing(b):
    """Two low forked stands with a bamboo pole across, empty, and the wash tub under them."""
    x = FRAME; ys = (-7.0, -4.2); zt = 1.34
    for i, y in enumerate(ys):
        for e in (-1, 1): b.add(tube([(x + e * 0.34, y, G), (x - e * 0.10, y, G + zt + 0.16)], [0.026, 0.021], 8), "bamboo")
        b.add(tube([(x + 0.03, y - 0.03, G + zt - 0.12 + q * 0.018) if False else (x + 0.035 * math.cos(q * 1.6), y + 0.035 * math.sin(q * 1.6), G + zt - 0.14 + q * 0.008) for q in range(16)], 0.006, 5), "rope")
    b.part("house.yard.pole", name=["washing pole", "晾衣竿"], state="pose", can=["move", "strike"], sound="wood", by_hand=True, slide=[-0.42, 0.0, -1.30], values={"0": "on its forks", "1": "on the ground"}); L = ys[1] - ys[0] + 0.9; n = 9; b.add(revolve([p for j in range(n) for p in ((0.021, j * L / n + 0.004), (0.020, (j + 1) * L / n - 0.012), (0.0245, (j + 1) * L / n))], 10), "bamboo", T(x, ys[0] - 0.45, G + zt + 0.02) @ Rx(-PI / 2)); b.part()
    M = T(3.05, -5.55, G); b.part("house.yard.tub", name=["wash tub", "洗衣盆"], state="pose", can=["move", "search"], sound="wood", slide=[-0.05, -0.62, 0.0], values={"0": "under the pole", "1": "pushed aside"}, holds=[kit.room_in(M, (0, 0, 0.14), (0.46, 0.46, 0.12))]); n = 18
    for i in range(n): a = i * 2 * PI / n; w = 2 * 0.36 * math.tan(PI / n) - 0.002; b.add(extrude([(-w * .45, 0), (w * .45, 0), (w / 2, 0.24), (-w / 2, 0.24)], 0.018, 0.004, "z"), "plain_wood", M, Rz(a), T(0, 0.325, 0), Rx(-0.12))
    b.add(revolve([(0.0, 0.03), (0.32, 0.03), (0.32, 0.05), (0.0, 0.05)], 28), "plain_wood", M); [b.add(RING(r, 0.007, 30), "iron", M, T(0, 0, z), Rx(PI / 2)) for r, z in ((0.342, 0.05), (0.362, 0.19))]; b.part()
    M = T(3.10, -4.72, G) @ Rz(0.5); b.part("house.yard.board", name=["wash board", "搓衣板"], can=["lift"], sound="wood"); b.add(rbox(0.22, 0.50, 0.018, 0.004, 1, "y"), "plain_wood", M, T(0, 0, 0.010)); [b.add(rbox(0.19, 0.012, 0.007, 0.003), "plain_wood", M, T(0, -0.20 + j * 0.026, 0.021), rnd=0.5) for j in range(14)]; b.part()

def wood_pile(b):
    """Split wood along the west wall and the block it was split on, with the axe still in it."""
    q = np.random.default_rng(3); y0, y1 = -3.65, -1.55
    for r in range(6):
        y = y0 + 0.06 * (r % 2)
        while y < y1 - 0.10 * (r > 3):
            d = q.uniform(.085, .15); L = q.uniform(.36, .46); a = q.uniform(0, 6.28); half = q.random() < .7; p = [(d / 2 * math.cos(t), d / 2 * math.sin(t)) for t in np.linspace(0, PI, 5)] if half else [(d / 2 * math.cos(t), d / 2 * math.sin(t)) for t in np.linspace(0, 2 * PI, 8)[:-1]]
            b.add(extrude(p, L, 0.004, "y"), "split_wood" if half else "fire_wood", T(-3.70 + q.normal(0, .015), y + d / 2, G + 0.075 + r * 0.118) @ Rz(PI / 2 + q.normal(0, .04)) @ Ry(a if not half else q.choice([0, PI, 0.4, -0.4]))); y += d + 0.004
    M = T(-2.95, -2.35, G); g = revolve([(0.0, 0), (0.215, 0), (0.20, 0.06), (0.195, 0.36), (0.19, 0.385), (0.0, 0.39)], 18); b.add(g, "fire_wood", M); b.add(revolve([(0.0, 0.391), (0.183, 0.391)], 18), "split_wood", M)
    A = M @ T(0.02, 0.02, 0.39) @ Rz(0.7) @ Ry(0.62); b.part("house.yard.axe", name=["axe", "斧头"], can=["lift"], sound="metal"); b.add(tube([(0.10, 0, 0.055), (0.30, 0, 0.045), (0.52, 0, 0.060)], [0.015, 0.013, 0.016], 8, squash=1.4), "bolt_old", A); b.add(extrude([(0.0, -0.030), (0.022, -0.035), (0.045, 0.035), (0.075, 0.075), (0.045, 0.110), (0.0, 0.100), (0.0, -0.030)][:-1], 0.030, 0.004), "iron", A, T(0.085, 0, -0.01)); b.part()

def vat(b, id, M):
    """Large glazed water vat with a wooden lid."""
    pr = [(0.0, 0.0), (0.27, 0.0), (0.29, 0.02), (0.42, 0.24), (0.475, 0.50), (0.46, 0.68), (0.425, 0.76), (0.455, 0.785), (0.46, 0.81), (0.44, 0.825), (0.405, 0.815), (0.40, 0.76), (0.43, 0.66), (0.44, 0.50), (0.38, 0.25), (0.25, 0.06), (0.0, 0.05)]; b.part(id, name=["water vat", "水缸"], can=["search", "strike"], sound="china", holds=[kit.room_in(M, (0, 0, 0.62), (0.50, 0.50, 0.24))]); b.add(revolve(pr, 36), "vat", M); b.add(revolve([(0.0, 0.46), (0.432, 0.46)], 28), "black_water", M)
    b.part(id + ".lid", of=id, name=["lid of the vat", "缸盖"], state="pose", can=["move"], sound="wood", slide=[-0.62, 0.0, 0.0], on=id, values={"0": "on the vat", "1": "pushed half off"}); n = 5; r = 0.485
    for j in range(n):                                                   # five boards, together a round lid
        p, q = -r + j * 2 * r / n + 0.0012, -r + (j + 1) * 2 * r / n - 0.0012; rim = [(v, math.sqrt(max(r * r - v * v, 0.0016))) for v in np.linspace(p, q, 9 if j in (0, n - 1) else 5)]; b.add(extrude([(v, -y) for v, y in rim] + [(v, y) for v, y in rim[::-1]], 0.026, 0.003, "z").at(Rx(PI / 2)), "plain_wood", M, T(0, 0, 0.840))
    [b.add(hewn(0.80, 0.07, 0.030, 0.006, 0.001, 0.001, step=0.2, chips=1, grain="x"), "plain_wood", M, T(0, e, 0.868)) for e in (-0.18, 0.18)]; b.part()

def stops(coll):
    """What stands behind the four doors that lead to places nobody has built yet: a dark board a step behind each. Whoever builds the passage or opens the stage leaves these out."""
    b = Builder("stops")
    for id, at, sx, sy, h in (("alley", (15.35, 8.0, 1.05), 0.02, 1.5, 2.4), ("veranda", (15.45, -0.28, 1.05), 0.02, 1.5, 2.4), ("stageW", (P.STAGE_DOORS[0], P.STAGE_Y - 0.75, P.STAGE_Z + 1.05), 1.4, 0.02, 2.4), ("stageE", (P.STAGE_DOORS[1], P.STAGE_Y - 0.75, P.STAGE_Z + 1.05), 1.4, 0.02, 2.4)):
        b.part(f"house.stop.{id}", can=[], sound="wood"); b.add(rbox(sx, sy, h, 0.002), "soot", T(*at), rnd=0.5); x, y, z = at; deep = 0.62
        for e in (-1, 1): b.add(rbox(deep, 0.02, h, 0.002) if sx < sy else rbox(0.02, deep, h, 0.002), "soot", T(x - deep / 2 if sx < sy else x + e * 0.70, y + e * 0.75 if sx < sy else y + deep / 2, z), rnd=0.5)
        for zz in (-h / 2, h / 2): b.add(rbox(deep if sx < sy else 1.4, 1.5 if sx < sy else deep, 0.02, 0.002), "soot", T(x - deep / 2 if sx < sy else x, y if sx < sy else y + deep / 2, z + zz), rnd=0.5)
    b.build(coll)

def build(C):
    front(C("Front")); veranda_floor(C("Front")); upstairs(C("Front")); roofs(C("Roofs")); alley(C("Alley")); garden(C("Garden")); yard(C("Yard")); stops(C("Garden"))
