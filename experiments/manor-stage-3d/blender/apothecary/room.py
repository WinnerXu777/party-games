"""The empty room: walls, stair, floor and ceiling, all from the family house's own tools (family_house/shell.py and wear.py), and the marks people have left on them."""
import math
import numpy as np
from family_house import furniture as F
from family_house.shell import RING, brick_floor, ceiling, face, pit, plaster
from family_house.wear import drift, hewn, slab
from opera_stage.kit import Geo, T, Rx, Ry, Rz, ball, rbox, revolve, room_in, sheet, tube
from .plan import ALCOVE, BAY, CEIL, CURTAIN, DOORS, EAST, HEAD, LAND, NORTH, RISE, STAIR, STEPS, THICK, TOP, TREAD

PI = math.pi
UP = CEIL + 0.02                                                   # the plaster ends above the ceiling boards
BAND = ("plaster_tar", 0.36)                                       # tarred against the damp of the ground
TILE = (0.27, 1.67)                                                # the loose tile in the passage

class Backing:
    """Dark skins just behind everything, so that nothing shines through a crack or between two bricks. It counts as a part of its own, because the phone version drops what it thinks nobody can see, but never a part."""
    def __init__(s, b): s.b, s.r = b, np.random.default_rng(1); b.part("apothecary.stop.backing", name=["dark behind the walls", "墙后暗处"], can=[])
    def add(s, at, u, v, a, c):
        """A skin through the point `at`, a along u and c along v."""
        n, m = max(1, round(a / 0.8)), max(1, round(c / 0.8)); at, u, v = (np.array(q, float) for q in (at, u, v)); U, V = np.meshgrid(np.linspace(0, a, n + 1), np.linspace(0, c, m + 1), indexing="ij"); p = at + U[..., None] * u + V[..., None] * v + s.r.normal(0, 0.0016, (*U.shape, 1)) * np.cross(u, v); g = F._grid(p); s.b.add(g, "mud_dark", rnd=0.5)

IN, OUTER, NONE = 0.045, -0.034, 0.0                                # how far the skin goes on past a corner of the room, past a corner that sticks out, and at an opening

def wall(b, look, at, a0, a1, z0=0.0, z1=UP, patches=(), lime="plaster_poor", low=BAND, seed=0, ends=(IN, IN)):
    """A plastered face and the skin behind it. ends: what kind of corner it has at a0 and at a1."""
    M, _ = plaster(b, look, at, a0, a1, z0, z1, (), patches, lime, low, seed); y = at + (-0.034 if look[0] == "+" else 0.034); a, L = a0 - ends[0], a1 - a0 + sum(ends); lo = z0 - (0.10 if low or z0 == 0 else 0); s = (1, 0, 0) if look[1] == "y" else (0, 1, 0); p = (a, y, lo) if look[1] == "y" else (y, a, lo); b.backing.add(p, s, (0, 0, 1), L, z1 + 0.06 - lo)

def walls(b):
    x0, x1 = STAIR; bx, b0, b1 = BAY; ax, ay = ALCOVE; sooty = dict(lime="plaster_sooty")
    wall(b, "+x", 0.0, 0.0, CURTAIN, seed=1, patches=[(0.36, 1.78, .15, .22, .80), (2.02, 0.93, .27, .13, 0), (1.30, 2.05, .13, .09, 0)]); wall(b, "+x", 0.0, CURTAIN, NORTH, seed=2, patches=[(3.30, 0.95, .16, .22, .72)], **sooty)
    wall(b, "+y", 0.0, 0.0, x0, seed=3, patches=[(0.30, 1.75, .12, .20, .60)], ends=(IN, OUTER)); wall(b, "+y", 0.0, x1, EAST, seed=4, patches=[(2.42, 0.86, .20, .26, .82), (2.05, 2.02, .09, .08, 0)], ends=(OUTER, IN))
    (_, _, (tx, ty, _), _, tw, th) = DOORS[1]; y0, y1 = ty - tw / 2, ty + tw / 2; wall(b, "-x", EAST, y1, b0, seed=6, ends=(OUTER, OUTER)); wall(b, "-x", EAST, y0, y1, th, UP, low=None, seed=7, ends=(IN, IN)); [wall(b, k, y, EAST, EAST + THICK, 0, th, low=None, seed=s, ends=(NONE, IN)) for k, y, s in (("+y", y0 + 0.001, 8), ("-y", y1 - 0.001, 9))]
    b.add(hewn(tw + 0.24, 0.10, 0.14, 0.012, 0.002, 0.002, step=0.3, chips=3, checks=2, grain="x"), "rafter", T(EAST + 0.030, ty, th + 0.068) @ Rz(PI / 2)); b.add(hewn(tw + 0.02, 0.24, 0.05, 0.008, 0.002, 0.002, step=0.3, grain="x"), "rafter", T(EAST + 0.20, ty, th + 0.022) @ Rz(PI / 2))      # the lintel over the tunnel's opening
    wall(b, "+y", b0, EAST, bx, seed=10, ends=(OUTER, IN)); wall(b, "-x", bx, b0, b1, seed=11, patches=[(1.82, 1.60, .24, .20, .76)], ends=(IN, OUTER)); wall(b, "+y", ay, bx, ax, seed=12, ends=(OUTER, IN), **sooty); wall(b, "-x", ax, ay, NORTH, seed=13, patches=[(2.95, 1.62, .13, .20, .70)], **sooty)
    wall(b, "-y", NORTH, 0.0, ax, seed=14, patches=[(1.42, 1.30, .22, .28, .80), (0.35, 1.95, .12, .10, 0)], **sooty)
    for look, at, k in (("+x", x0, 15), ("-x", x1, 16)): wall(b, look, at, LAND[0], 0.0, 0.0, HEAD[0], seed=k, low=None, ends=(IN, OUTER), patches=[(-1.25, 1.85, .24, .17, .78), (-2.45, 2.55, .14, .20, 0)] if k == 15 else [(-0.62, 1.10, .15, .24, .72), (-1.75, 2.2, .20, .13, .5)])
    d0, d1 = DOORS[0][2][0] - DOORS[0][4] / 2 - 0.03, DOORS[0][2][0] + DOORS[0][4] / 2 + 0.03; [wall(b, "+y", LAND[0], a, c, TOP, HEAD[0], seed=17, low=None, ends=e) for a, c, e in ((x0, d0, (IN, NONE)), (d1, x1, (NONE, IN)))]; wall(b, "+y", LAND[0], d0, d1, TOP + DOORS[0][5] + 0.02, HEAD[0], seed=18, low=None, ends=(NONE, NONE))      # round the door to the forecourt
    for look, at, a0, a1 in (("+x", 0.0, 0.0, 3.75), ("-y", NORTH, 0.0, 2.8), ("+y", 0.0, x1, EAST), ("-x", bx, b0, b1)): b.add(drift(a1 - a0, 0.06, 0.010, int(at * 10 + a1)), "dust", face(look, at, a0, a1)[0], T(0, -0.004, 0))
    q, p, u, v = TILE[0], TILE[1], 0.32, 0.23
    for x, y, a, c in ((-0.05, -0.05, EAST + 0.05, p - v + 0.05), (-0.05, p + v, EAST + 0.05, NORTH + 0.05 - p - v), (q + u, p - v, EAST - q - u, 2 * v), (EAST - 0.05, -0.05, THICK + 0.05, 1.3), (EAST - 0.05, b0 - 0.05, ax - EAST + 0.1, NORTH - b0 + 0.1), (x0 - 0.05, -0.34, x1 - x0 + 0.1, 0.34)): b.backing.add((x, y, -0.043), (1, 0, 0), (0, 1, 0), a, c); b.backing.add((x, y, CEIL + 0.032), (1, 0, 0), (0, 1, 0), a, c)
    b.backing.add((-0.05, p - v, CEIL + 0.032), (1, 0, 0), (0, 1, 0), q + u + 0.05, 2 * v)

def stair(b):
    """Seven rises of bluestone, hollowed by those who fetched medicine. The last tread is the floor."""
    x0, x1 = STAIR; w, xm = x1 - x0, (x0 + x1) / 2
    for k in range(1, STEPS):
        y0, z = LAND[1] + (k - 1) * TREAD, TOP - k * RISE; g = hewn(w + 0.02, TREAD + 0.035, RISE - 0.006, 0.016, 0.0022, 0.002, wane=0.5, step=0.10, chips=3, grain="x"); v = g.v; up, front = v[:, 2] > 0, np.clip((v[:, 1] + TREAD / 2) / TREAD, 0, 1); v[:, 2] -= up * (0.004 + 0.018 * front) * np.exp(-((v[:, 0] - 0.05) / 0.27) ** 2); g.v = v
        b.add(g, "bluestone", T(xm, y0 + TREAD / 2 + 0.012, z - RISE / 2))
    lw = (LAND[1] - LAND[0] + 0.04) / 2
    for i in range(2): [b.add(g, "bluestone", T(xm, LAND[0] + (i + .5) * lw, TOP - 0.003 * i), rnd=0.3 + 0.3 * i) for g in slab(w - 0.006, lw - 0.006, RISE - 0.01, 0.007, 0.6, 0.5, 1.4, 0.16)]
    ends = [LAND[0], *(LAND[1] + TREAD * k for k in range(1, STEPS + 1))]                                                     # the ceiling comes down with the steps
    for k, z in enumerate(HEAD):
        a, c = ends[k], ends[k + 1]; n = 4 if k == 0 else 1; d = (c - a) / n
        for i in range(n): b.add(hewn(w + 0.03, d - 0.005, 0.045, 0.006, 0.0014, 0.002, step=0.4, chips=1, checks=1, grain="x"), "ceiling_board", T(xm, a + (i + .5) * d, z + 0.0225))
        if k + 1 < len(HEAD): b.add(hewn(w + 0.03, 0.050, z - HEAD[k + 1] + 0.045, 0.006, 0.0014, 0.001, step=0.4, chips=1, grain="x"), "rafter", T(xm, c + 0.022, (z + HEAD[k + 1]) / 2 + 0.0225))
        b.backing.add((x0 - 0.05, a - 0.06, z + 0.055), (1, 0, 0), (0, 1, 0), w + 0.10, c - a + 0.12)
        if k + 1 < len(HEAD): b.backing.add((x0 - 0.05, c + 0.052, HEAD[k + 1] + 0.02), (1, 0, 0), (0, 0, 1), w + 0.10, z - HEAD[k + 1] + 0.07)
    b.add(hewn(w + 0.10, 0.075, 0.10, 0.008, 0.0018, 0.002, step=0.4, chips=2, checks=1, grain="x"), "rafter", T(xm, 0.0, CEIL + 0.022))       # where it meets the ceiling of the hall

def rope(b):
    """The only rail: a rope through iron rings, black where hands have gone up and down it."""
    x = STAIR[0]; eye = [np.array([x + 0.045, y, TOP - (y - LAND[1]) / TREAD * RISE + 0.86]) for y in (-2.05, -1.15, -0.22)]
    for p in eye: M = T(x, *p[1:]) @ Rz(PI / 2); b.add(tube([(0, 0.03, 0.028), (0, -0.030, 0.028)], 0.006, 6), "iron", M); b.add(RING(0.026, 0.0045, 12), "iron", M, T(0, -0.040, 0) @ Rz(PI / 2)); b.add(revolve([(0, 0.004), (0.017, 0.004), (0.020, 0.0)], 10).at(Rx(PI / 2)), "iron", M, T(0, 0, 0.028))
    pts = [eye[0] + [0, -0.10, 0.03]]
    for p, q in zip(eye[:-1], eye[1:]): t = np.linspace(0, 1, 9)[:, None]; pts += list(p + (q - p) * t + np.array([0.012, 0, -0.085]) * np.sin(t * PI))[:-1]
    pts += [eye[-1], eye[-1] + [0.004, 0.03, -0.10], eye[-1] + [0.002, 0.035, -0.26]]; b.add(tube(pts, 0.0105, 7), "rope"); b.add(ball(0.021, 0.021, 0.024, 9, 6), "rope", T(*pts[-1])); b.add(ball(0.020, 0.024, 0.020, 9, 6), "rope", T(*pts[0]))

def floor(b):
    x0, x1 = STAIR; bx, b0, b1 = BAY; ax, ay = ALCOVE; way = lambda x, y: 0.007 * math.exp(-((x - 1.55) / 0.45) ** 2) + 0.005 * math.exp(-((y - 0.6) / 0.35) ** 2); kw = dict(mat="flag", chip=0.45, crack=0.16, sag=way, ch=0.005, bond=True, loose=0.0014, step=0.30, ratio=1.35)
    for x, y, w, d in brick_floor(b, 0, 0, EAST, ay, 0.37, skip=[TILE], **kw):
        pit(b, x, y, w, d, 0.20); b.part("apothecary.floor_tile", name=["loose tile", "松动青砖"], state="leaf", can=["open", "search"], sound="stone", by_hand=True, slide=[0.0, 0.335, 0.056], values={"shut": "in its place", "open": "lifted out and pushed aside"}, holds=[room_in(T(x, y, 0), (0, 0, -0.15), (w - 0.06, d - 0.04, 0.16))]); b.add(slab(w - 0.020, d - 0.020, 0.05, 0.005, 0.8, 0)[0], "flag", T(x, y, 0.003), Rz(0.010), rnd=0.8); b.part()
    brick_floor(b, EAST, b0, bx, b1, 0.37, **kw); brick_floor(b, 0, ay, ax, NORTH, 0.38, **kw); brick_floor(b, x0, -TREAD, x1, 0, 0.30, **kw); brick_floor(b, EAST, 0, EAST + THICK - 0.03, 1.20, 0.40, **kw)
    ceiling(b, 0, 0, EAST, ay, [], None, 1.3, z=CEIL); ceiling(b, EAST, b0, bx, b1, [], None, 1.3, z=CEIL); ceiling(b, 0, ay, ax, NORTH, [], None, 1.3, z=CEIL)

def shade(b):
    """Rough boards inside the thickness of the walls, which nobody can see. They keep the moon out: the phone does not draw the earth round the room, and a skin right behind the plaster lets light through at the joints."""
    b.part("apothecary.stop.shade", name=["boards in the walls", "墙内木板"], can=[]); d = THICK - 0.06; ax = ALCOVE[0]; x0, x1 = STAIR; z = CEIL + d; h = HEAD[0] + d; low = -0.12; s = LAND[0] - 0.02
    box = lambda a, c, e, f, g, i: b.add(rbox(c - a, f - e, i - g, 0.001), "soot", T((a + c) / 2, (e + f) / 2, (g + i) / 2), rnd=0.5); t = 0.02
    box(-d, ax + d, -d, NORTH + d, z, z + t); box(-d, ax + d, NORTH + d, NORTH + d + t, low, z); box(-d - t, -d, -d, NORTH + d, low, z); box(ax + d, ax + d + t, BAY[1] - d, NORTH + d, low, z); box(x0 - d, x1 + d, s, 0.10, h, h + t); box(x0 - d - t, x0 - d, s, 0.10, low, h); box(x1 + d, x1 + d + t, s, 0.10, low, h); box(x0 - d, x1 + d, 0.10, 0.10 + t, z, h + t); box(-d, x0 - d, -d - t, -d, low, z); box(x1 + d, EAST + d, -d - t, -d, low, z); b.part()

def prints(b):
    """Mud, dried long ago. Somebody came in from the tunnel and walked as far as the curtain."""
    t = np.linspace(0, 2 * PI, 33)[:-1]; q = (1 - np.cos(t)) / 2; x = np.sign(np.sin(t)) * np.clip(np.sin(q * PI), 0, 1) ** 0.42 * np.interp(q, [0, .28, .55, .75, 1], [.80, .84, .62, 1.0, .92]); sole = np.stack([x * 0.044, (q - 0.5) * 0.245], 1)
    path = np.array([(2.62, 0.62), (2.25, 0.72), (1.96, 1.02), (1.83, 1.40), (1.80, 1.80), (1.79, 2.22), (1.79, 2.25)]); way = np.gradient(path, axis=0); way[-2:] = (0, 1); r = np.random.default_rng(3)
    for i, (p, d) in enumerate(zip(path, way)):
        d = d / np.linalg.norm(d); side = np.array([-d[1], d[0]]) * (0.075 if i % 2 else -0.075); M = T(*(p + side), 0.0) @ Rz(math.atan2(d[1], d[0]) - PI / 2 + r.normal(0, 0.05)); o = sole * (1 + r.normal(0, 0.015 + 0.008 * i, (len(t), 1))); n = len(o)
        rows = [(1.0, -0.003), (0.94, 0.0038)]; v = np.vstack([np.column_stack([o * [f, 1 - (1 - f) * 0.4], np.full(n, z)]) for f, z in rows]); j = np.arange(n); m = (j + 1) % n; top = [(n + a, n + a + 1, n + (n - a - 1) % n, n + (n - a) % n) for a in range(n // 2)]; b.add(Geo(v, np.vstack([np.stack([j, m, m + n, j + n], 1), top])), "mud_print", M, rnd=0.5)

def things(b):
    """What stands about in the hall and in the passage."""
    # the passage: a place to sit, a ledge with a stub of candle, and the lime rubbed off by a back
    F.stool(b, "apothecary.passage.stool", T(0.20, 3.53, 0) @ Rz(0.15), 0.40, 0.29, False, "poor_wood", (0.25, -0.05), ("small stool", "小凳"), seed=3)
    L = T(0.0, 2.36, 1.44) @ Rz(PI / 2); b.add(hewn(0.23, 0.12, 0.055, 0.007, 0.0014, 0.0008, step=0.1, chips=2, grain="x"), "flue_brick", L, T(0, -0.012, -0.0275)); C = L @ T(0.02, -0.044, 0); F.candle(b, "apothecary.passage.candle", C, 0.042, 0.013, ("candle stub", "蜡烛头"))
    b.part("apothecary.passage.candle", state="flame", start="out", light=dict(at=[round(float(q), 3) for q in (C @ [0, 0, 0.075, 1])[:3]], strength=0.12, glow=0.8)); b.part(); [b.add(ball(s, s * 0.8, 0.003, 8, 4), "candle", L, T(x, y, 0.001)) for x, y, s in ((0.045, -0.060, 0.014), (0.005, -0.060, 0.010), (-0.05, -0.05, 0.008))]
    # two trays for drying herbs on the south wall, a sack under them
    for i, (x, z, rad) in enumerate(((2.11, 1.52, 0.235), (0.31, 1.18, 0.20))):
        W = T(x, 0.0, z) @ Rz(PI) @ Rx(-0.10) @ T(0, -0.035, 0); b.part(f"apothecary.tray{i + 1}", name=["bamboo tray", "竹匾"], can=["lift"], sound="wood"); a = np.linspace(0, 2 * PI, 29)[:-1]; b.add(tube(np.stack([rad * np.cos(a), 0 * a - 0.012, rad * np.sin(a)], 1), 0.0095, 6, closed=True, squash=1.3), "bamboo_old", W); b.add(tube(np.stack([rad * 0.985 * np.cos(a), 0 * a + 0.010, rad * 0.985 * np.sin(a)], 1), 0.007, 5, closed=True), "bamboo_old", W)
        g = sheet(lambda U, V: (rad * 0.98 * V * np.cos(U * 2 * PI), 0.012 + 0 * U, rad * 0.98 * V * np.sin(U * 2 * PI)), 28, 2, v=(0.02, 1)); g.pc = g.v[:, [0, 2, 1]].copy(); g.uv = None; b.add(g, "tray_weave", W, rnd=0.5); g = Geo(g.v + [0, 0.004, 0], g.q[:, ::-1], pc=g.pc); b.add(g, "tray_weave", W, rnd=0.5); b.part(); b.add(tube([(0, 0.05, 0), (0, -0.045, 0.008)], 0.004, 5), "iron", T(x, 0, z + rad - 0.004) @ Rz(PI))
    sack(b, "apothecary.sack", T(2.095, 0.235, 0) @ Rz(0.3), 0.20, 0.50, 5)

def sack(b, id, M, r, h, seed, name=("sack of roots", "药材袋")):
    """A sack that has sat down, its mouth rolled open, dried roots in it."""
    f = F.creases(seed, 7, 0.24); prof = np.array([(0.0, 0.0), (0.80, 0.0), (0.98, 0.05), (1.06, 0.22), (1.02, 0.45), (0.92, 0.66), (0.80, 0.82), (0.74, 0.90), (0.80, 0.965), (0.84, 0.99), (0.80, 1.0), (0.70, 0.96), (0.67, 0.86)]) * [r, h]
    b.part(id, name=list(name), can=["search", "move"], sound="cloth", slide=[0.05, 0.42, 0.008], state="pose", values={"0": "in its place", "1": "pushed aside"}); g = revolve(prof, 26); v = g.v.copy(); a = np.arctan2(v[:, 1], v[:, 0]); s = np.clip(v[:, 2] / (0.12 * h), 0, 1); k = 1 + s * (0.05 * np.sin(2 * a + 1) + 0.045 * np.sin(5 * a + 2 + 3 * v[:, 2] / h) + 0.10 * f(a * r, v[:, 2])); v[:, :2] *= k[:, None]; v[:, 2] += 0.018 * s * np.sin(3 * a + 1) * (v[:, 2] / h) ** 2; g = Geo(v, g.q, g.t, pc=np.stack([a * r, 0 * a, v[:, 2]], 1)); b.add(g, "linen_grey", M, rnd=0.5)
    q = np.random.default_rng(seed); d = sheet(lambda U, V: (0.70 * r * V * np.cos(U * 2 * PI), 0.70 * r * V * np.sin(U * 2 * PI), 0.90 * h + 0.03 * (1 - V ** 2)), 14, 2, v=(0.02, 1)); d.pc = d.v.copy(); d.uv = None; b.add(d, "herb_root", M, rnd=0.5)
    for _ in range(16): e, c = q.uniform(0, 6.28), r * 0.62 * math.sqrt(q.random()); l = q.uniform(0.05, 0.10); b.add(tube([(-l / 2, 0, 0), (0, q.uniform(-.008, .008), 0.004), (l / 2, 0, 0)], [0.006, 0.0095, 0.004], 5), "herb_root", M, T(c * math.cos(e), c * math.sin(e), 0.918 * h + 0.03 * (1 - (c / r) ** 2)) @ Rz(q.uniform(0, 6)) @ Ry(q.normal(0, 0.25)))
    b.part()

def ground(b):
    """The room lies in the earth: a closed box round everything, never seen, that keeps the moon off the backs of the walls."""
    x0, x1, y0, y1, z0, z1 = -0.6, ALCOVE[0] + 0.6, LAND[0] - 0.6, NORTH + 0.6, -0.4, HEAD[0] + 0.5; a, c, h = x1 - x0, y1 - y0, z1 - z0; mx, my, mz = (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2
    for sx, sy, sz, x, y, z in ((a, c, .1, mx, my, z0), (a, c, .1, mx, my, z1), (.1, c, h, x0, my, mz), (.1, c, h, x1, my, mz), (a, .1, h, mx, y0, mz), (a, .1, h, mx, y1, mz)): b.add(rbox(sx + 0.1 * (sx > 1), sy + 0.1 * (sy > 1), sz + 0.1 * (sz > 1), 0.001), "soil", T(x, y, z))

def build(b): ground(b); b.backing = Backing(b.skins); walls(b); stair(b); rope(b); floor(b); shade(b); prints(b); things(b)
