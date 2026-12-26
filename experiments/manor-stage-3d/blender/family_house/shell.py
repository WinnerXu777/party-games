"""The rooms downstairs: floors, walls, timbers and ceilings, and every door, bolt and paper window as a part of its own.

A wall is a core of boxes with a plastered face on each side (wear.render: limewash over mud over real bricks, fallen off in patches). A face is described by the way it looks ("+y" looks north) and by
positions along the wall in house axes, so nothing here has to be thought of mirrored."""
import math
import numpy as np
from opera_stage import architecture as OA, kit
from opera_stage.kit import Builder, S, T, Rx, Ry, Rz, extrude, rbox, revolve, sheet, tube
from . import plan as P
from .wear import R as WR, column, drift, hewn, render, slab, torn

PI = math.pi
TOP = P.CEIL + 0.02                                                # the plaster ends above the ceiling boards
HEAD = (2.36, 2.90)                                                # the row of small windows over doors and windows
SKIN = 0.036                                                       # plaster on each side of a wall, thick enough for the bricks that show in it
STYLE = {  # what the walls of each room are like. low: a band below, with its height. panel: wood panelling of that material. patches: where plaster has come off, (wall, along, z, half width, half height, how much is down to the brick)
    "servants": dict(lime="plaster_poor", low=("plaster_tar", 0.42), post="post", slab=(0.36, 0.60, 0.20), patches=[("W", 1.35, 1.9, .42, .30, .80), ("W", 4.9, 0.95, .30, .22, .72), ("E", 2.2, 1.25, .34, .42, .80), ("E", 5.6, 2.2, .22, .16, 0), ("N", -11.1, 1.50, .40, .36, .82), ("S", -14.2, 2.0, .12, .28, .5)]),
    "lady": dict(lime="plaster_in", panel="panel_warm", post="post", patches=[("W", 6.2, 2.05, .20, .24, .70), ("N", -5.6, 2.5, .26, .13, 0)]),
    "living": dict(lime="plaster_hall", panel="panel_dark", post="lacquer_dark", slab=(0.50, 0.30, 0.10), patches=[("W", 6.45, 1.5, .12, .30, .5), ("E", 1.15, 2.35, .26, .16, .4), ("N", -3.2, 2.2, .30, .22, .74)]),
    "master": dict(lime="plaster_smoke", panel="panel_dark", post="lacquer_dark", patches=[("E", 1.5, 2.3, .22, .17, .4), ("N", 5.0, 1.9, .24, .30, .74)]),
    "child": dict(lime="plaster_in", low=("plaster_blue", 0.95), rail="panel_warm", post="post", patches=[("N", 11.0, 2.3, .20, .15, .4)]),
}


# ------------------------------------------------------------------ walls
def face(look, at, a0, a1):
    """Frame of a wall's face, and the function from a position along the wall (house axes) to the frame's x. The face looks along the frame's -Y."""
    if look == "+y": return T(a1, at, 0) @ Rz(PI), lambda c: a1 - c
    if look == "-y": return T(a0, at, 0), lambda c: c - a0
    if look == "+x": return T(at, a0, 0) @ Rz(PI / 2), lambda c: c - a0
    return T(at, a1, 0) @ Rz(-PI / 2), lambda c: a1 - c

class Shade:
    """Passes pieces on to a builder with a random number of the wall's own, so that no two walls show the same stains in the same place."""
    def __init__(s, b, k): s.b, s.k = b, k
    def add(s, geo, mat, *mats, rnd=None): geo.uv = None; return s.b.add(geo, mat, *mats, rnd=s.k if rnd == 0.5 else rnd)

def clear(q, holes, W):
    """Moves a patch along the wall until it is free of doors, windows and corners; None when there is no such place within a metre."""
    x, z, w, h, k = q; free = lambda c: w * 1.4 + 0.05 < c < W - w * 1.4 - 0.05 and not any(c + w * 1.4 > a - 0.14 and c - w * 1.4 < e + 0.14 and z + h * 1.4 > lo - 0.14 and z - h * 1.4 < hi + 0.14 for a, e, lo, hi in holes)
    return next(((c, z, w, h, k) for d in np.arange(0, 1.0, 0.05) for c in (x + d, x - d) if free(c)), None)

def behind(holes):
    """Openings as the wall itself has them: 2 cm wider than the plan where timber lines them, so that no face of the wall lies in the same plane as the timber."""
    return [(a - 0.02, c + 0.02, p - 0.02 if p > 0.1 else p, q + 0.02) if c - a > 0.5 else (a, c, p, q) for a, c, p, q in holes]

def plaster(b, look, at, a0, a1, z0, z1, holes=(), patches=(), lime="plaster_in", low=None, seed=0, wave=0.0035, cell=0.34, flakes=True):
    """One plastered face. holes (a, b, z0, z1) and patches (along, z, half width, half height, brick) in house axes. low: (material, height) of a band along the floor."""
    holes = behind(holes); M, u = face(look, at, a0, a1); bands = [(z0, z1, lime)] if not low else [(z0, z0 + low[1], low[0]), (z0 + low[1], z1, lime)]
    for i, (lo, hi, mat) in enumerate(bands):
        op = [(min(u(a), u(c)), max(u(a), u(c)), max(p, lo), min(q, hi)) for a, c, p, q in holes if q > lo + 1e-3 and p < hi - 1e-3]; pa = [(u(c), z, w, h, k) for c, z, w, h, k in patches if lo + h * 1.45 < z < hi - h * 1.45]
        pa = [q for q in (clear(q, op, a1 - a0) for q in pa) if q]
        render(Shade(b, 0.42 + 0.16 * ((seed * 0.618034 + i * 0.37) % 1)), M, a1 - a0, lo, hi, op, pa, lime=mat, seed=seed * 7 + i, wave=wave, cell=cell, flakes=flakes)
    return M, u

def core(b, look, at, a0, a1, z0, z1, th, holes, mat="mud_plaster"):
    """The inside of a wall: boxes between its two skins, with the same openings. `at` is the middle of the wall."""
    holes = behind(holes)
    xs = sorted({a0, a1, *[min(max(round(h[i], 4), a0), a1) for h in holes for i in (0, 1)]}); th = th - 2 * SKIN
    for a, c in zip(xs[:-1], xs[1:]):
        z = z0
        for h in sorted((h for h in holes if h[0] <= a + 1e-4 and h[1] >= c - 1e-4), key=lambda h: h[2]) + [(0, 0, z1, z1)]:
            if h[2] > z + 1e-3 and c - a > 1e-3: q = rbox(c - a, th, h[2] - z, 0.001) if look == "x" else rbox(th, c - a, h[2] - z, 0.001); b.add(q, mat, T((a + c) / 2, at, (z + h[2]) / 2) if look == "x" else T(at, (a + c) / 2, (z + h[2]) / 2), rnd=0.37)
            z = max(z, h[3])

def lining(b, M, u0, u1, z0, z1, th, w=0.075, mat="frame", sill=True, proud=0.014, head=True):
    """Timber round an opening. M: a face's frame; the wall goes th deep along +Y. The posts stand beside the opening, so it stays as wide as the plan says."""
    y = th / 2; d = th + 2 * proud
    for x in (u0 - w / 2, u1 + w / 2): b.add(hewn(w, d, z1 - z0 + w, 0.006, 0.0008, 0.0010, step=0.5, chips=2, checks=1, grain="z"), mat, M, T(x, y, (z0 + z1 + w) / 2))
    if head: b.add(hewn(u1 - u0 - 0.002, d, w, 0.006, 0.0008, 0.0008, step=0.5, chips=1, checks=1, grain="x"), mat, M, T((u0 + u1) / 2, y, z1 + w / 2))
    if sill: b.add(hewn(u1 - u0 + 2 * w + 0.08, th + 0.09, 0.055, 0.008, 0.0009, 0.0008, step=0.4, chips=2, checks=1, grain="x"), mat, M, T((u0 + u1) / 2, y, z0 - 0.0275))

def panelling(b, M, u0, u1, h, mat):
    """Wood panels along a wall: base board, posts, raised fields and a moulded rail."""
    L = u1 - u0
    if L < 0.10: return
    m = (u0 + u1) / 2; n = max(1, round(L / 0.62)); s = L / n; H = h - 0.13 - 0.055
    b.add(hewn(L, 0.036, 0.13, 0.006, 0.0008, 0.0008, step=0.6, chips=2, grain="x"), mat, M, T(m, -0.016, 0.065)); b.add(hewn(L, 0.050, 0.055, 0.008, 0.0008, 0.0008, step=0.6, chips=2, checks=1, grain="x"), mat, M, T(m, -0.022, h - 0.0275)); b.add(rbox(L, 0.066, 0.016, 0.006, 2, "x"), mat, M, T(m, -0.028, h + 0.006))
    for i in range(n + 1): b.add(rbox(0.058, 0.028, H + 0.01, 0.005, 1, "z"), mat, M, T(np.clip(u0 + i * s, u0 + 0.029, u1 - 0.029), -0.013, 0.13 + H / 2))
    for i in range(n):
        w = s - 0.058; x = u0 + (i + .5) * s; b.add(rbox(w + 0.02, 0.012, H + 0.02, 0.002, 1, "z"), mat, M, T(x, -0.003, 0.13 + H / 2))
        if w > 0.16: b.add(rbox(w - 0.085, 0.016, H - 0.085, 0.007, 2, "z"), mat, M, T(x + WR.normal(0, .001), -0.011, 0.13 + H / 2))

def spans(a0, a1, holes, margin):
    """What is left of a wall between its openings."""
    out = [(a0, a1)]
    for h in holes: out = [q for a, c in out for q in ((a, min(c, h[0] - margin)), (max(a, h[1] + margin), c)) if q[1] - q[0] > 0.02]
    return out

def pillar(b, x, y, z0, z1, r, mat, base=True, seg=20, checks=2, stone="bluestone"):
    """Round post with drying cracks on a drum of stone."""
    h = 0.13 if base else 0.0; b.add(column(r, z1 - z0 - h, checks, seg), mat, T(x, y, z0 + h), Rz(WR.uniform(0, 6)))
    if base: b.add(revolve([(r * 1.62, -0.01), (r * 1.62, 0.018), (r * 1.50, 0.030), (r * 1.56, 0.062), (r * 1.42, 0.100), (r * 1.10, 0.128), (r * 1.08, 0.135)], 28), stone, T(x, y, z0))


# ------------------------------------------------------------------ papers and lattices
def paper(w, h, seed=0, sag=0.0035, nx=6, nz=6):
    """A sheet of window paper, slightly loose in its frame."""
    r = np.random.default_rng(seed); a, c = r.uniform(0, 6, 2); g = sheet(lambda U, V: ((U - .5) * w, sag * np.sin(U * PI * 3 + a) * np.sin(V * PI * 3 + c) * np.sin(U * PI) * np.sin(V * PI), (V - .5) * h), nx, nz); g.pc = g.v.copy(); g.uv = None; return g

def flat(g): g.pc = g.v.copy(); g.uv = None; return g               # scans are laid on by position, not by the sheet's own coordinates

def papered(b, id, name, M, w, h, seed, on=None):
    """Paper that can be broken: the whole sheet and the torn one that takes its place."""
    more = dict(on=on) if on else {}; b.part(id, of=id, name=name, state="whole", can=["break", "mark"], sound="paper", shown=["whole"], **more); b.add(paper(w, h, seed), "room_paper", M); b.part(id + ".torn", of=id, state="whole", can=["break"], shown=["broken"], hidden=True, **more); b.add(flat(torn(w, h, lambda x, z: 0.003 * np.sin(x * 9 + seed) * np.sin(z * 8), 40 + seed)), "room_paper", M)

def bar(p, q, t=0.014, d=0.026):
    """One bar of a lattice from p to q in the XZ plane: four sides and no ends, because both ends always stand against another bar."""
    p, q = np.array(p, float), np.array(q, float); L = np.linalg.norm(q - p); e = (q - p) / L * t / 2; n = np.array([-e[1], e[0]]); v = [(*(c + s * n), y) for c in (p - e, q + e) for s, y in ((-1, -d / 2), (1, -d / 2), (1, d / 2), (-1, d / 2))]; v = np.array(v)[:, [0, 2, 1]]
    a, b = (0, 1) if abs(e[0]) > abs(e[1]) else (1, 0); r = v[:, [0, 2]]; pc = np.stack([r[:, b], v[:, 1], r[:, a]], 1); return kit.Geo(v, [(k, k + 4, (k + 1) % 4 + 4, (k + 1) % 4) for k in range(4)], pc=pc, edge=np.full(8, 0.6))

def lattice(w, h, pattern, frame=0.034, n=3):
    """Lattice of a door or window in the XZ plane, centred: step (步步锦), ice (冰裂纹) or grid, each made of as few bars as it takes. n: how many squares the step pattern has inside one another."""
    W, H = w / 2 - frame, h / 2 - frame; f = frame / 2; G = [bar((-w / 2 + f, s * (h / 2 - f)), (w / 2 - f, s * (h / 2 - f)), frame, 0.036) for s in (-1, 1)] + [bar((s * (w / 2 - f), -H - f), (s * (w / 2 - f), H + f), frame, 0.036) for s in (-1, 1)]
    if pattern == "grid":
        nx, nz = max(2, round(2 * W / 0.115)), max(2, round(2 * H / 0.145)); G += [bar((-W + 2 * W * i / nx, -H), (-W + 2 * W * i / nx, H)) for i in range(1, nx)] + [bar((-W, -H + 2 * H * i / nz), (W, -H + 2 * H * i / nz), d=0.023) for i in range(1, nz)]
    elif pattern == "step":
        for k in range(1, n + 1):
            q, o = 1 - k / (n + 1), 1 - (k - 1) / (n + 1); x, z = W * q, H * q; G += [bar((-x, s * z), (x, s * z)) for s in (-1, 1)] + [bar((s * x, -z), (s * x, z)) for s in (-1, 1)]
            for s in (-1, 1):
                for e in ((-0.5, 0.5) if k % 2 else (0.0,)): G += [bar((e * x, s * z), (e * x, s * H * o)), bar((s * x, e * z), (s * W * o, e * z))]
        G += [bar((0, -z), (0, z))] if n > 1 else []
    else:
        from scipy.spatial import Voronoi
        r = np.random.default_rng(int(w * 1000 + h * 77)); nx, nz = max(2, round(2 * W / 0.19)), max(3, round(2 * H / 0.19)); p = np.array([(((i + 0.5 + r.uniform(-0.4, 0.4)) / nx * 2 - 1) * W, ((j + 0.5 + r.uniform(-0.4, 0.4)) / nz * 2 - 1) * H) for i in range(nx) for j in range(nz)])
        vo = Voronoi(np.vstack([p] + [p * np.array(m) + np.array(o) for m, o in (((-1, 1), (2 * W, 0)), ((-1, 1), (-2 * W, 0)), ((1, -1), (0, 2 * H)), ((1, -1), (0, -2 * H)))]))
        for a, c in vo.ridge_vertices:
            if a < 0 or c < 0: continue
            A, C = vo.vertices[a], vo.vertices[c]; M = (A + C) / 2
            if abs(M[0]) < W - 1e-3 and abs(M[1]) < H - 1e-3 and np.linalg.norm(A - C) > 0.012: G.append(bar(np.clip(A, (-W, -H), (W, H)), np.clip(C, (-W, -H), (W, H))))
    return kit.join(G)

def RING(r, t, seg=14, n=6):
    """A ring of round bar in the XZ plane."""
    a = np.arange(seg) * 2 * PI / seg; e = np.arange(n) * 2 * PI / n; A, E = np.meshgrid(a, e, indexing="ij"); d = r + t * np.cos(E); v = np.stack([d * np.cos(A), t * np.sin(E), d * np.sin(A)], -1).reshape(-1, 3); i, j = [q.ravel() for q in np.meshgrid(np.arange(seg), np.arange(n), indexing="ij")]; f = lambda p, q: (p % seg) * n + q % n
    return kit.Geo(v, np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1), pc=np.stack([v[:, 1], E.ravel() * t, A.ravel() * r], 1))

def plate(b, M, x, y, z, out):
    """Iron door ring on its rosette, on both faces of a leaf."""
    b.add(revolve([(0.0, 0.007), (0.010, 0.0075), (0.016, 0.004), (0.030, 0.003), (0.034, 0.0)], 16).at(Rx(PI / 2 if out < 0 else -PI / 2)), "iron", M, T(x, y, z)); b.add(RING(0.030, 0.0040), "iron", M, T(x, y + out * 0.010, z - 0.028), Rx(out * 0.10))

def leaf(b, M, w, h, sg, kind="lattice", t=0.045, pattern="step", bays=1, id=None, name=None, seed=0, mat="door_wood"):
    """Door leaf. Its origin is on the hinge at its foot, at the corner of the face towards the room; it runs to +X (sg = 1) or -X, and its thickness lies on the -Y side. id: the papers become parts of their own."""
    X = lambda q: sg * q; y = -t / 2; g = 0.004; w = w - g; r = np.random.default_rng(seed + 11)
    if kind == "plank":
        n = max(3, round(w / 0.19)); s = w / n
        for i in range(n): b.add(hewn(s - 0.003, t * 0.72, h - 0.004, 0.004, 0.0008, 0.0012, step=0.42, chips=2, checks=int(r.random() < 0.6), grain="z"), mat, M, T(X(g + (i + .5) * s), y - 0.005, h / 2 + r.normal(0, 0.002)))
        for z in (0.24, h * 0.5, h - 0.24): b.add(hewn(w - 0.05, 0.022, 0.095, 0.006, 0.0008, 0.0008, step=0.4, chips=1, grain="x"), mat, M, T(X(g + w / 2), y + t * 0.36, z)); [b.add(revolve([(0.008, 0), (0, 0.0045)], 5).at(Rx(-PI / 2)), "iron", M, T(X(g + (i + .5) * s + q), 0.0045, z + 0.022 * (-1) ** i)) for i in range(n) for q in (0.0,)]
        for z in (0.24, h - 0.24): b.add(extrude([(X(0.02), z - 0.024), (X(0.34), z - 0.014), (X(0.40), z), (X(0.34), z + 0.014), (X(0.02), z + 0.024)], 0.005, 0.0015), "iron", M, T(0, -t - 0.0005, 0))
    else:
        f = 0.066; ws = (w - (bays + 1) * f) / bays; posts = [f / 2 + i * (ws + f) for i in range(bays + 1)]; zs = (f / 2 + 0.012, 0.285, 0.80, 0.95, h - f / 2)
        for q in posts: b.add(hewn(f, t, h, 0.006, 0.0006, 0.0008, step=0.5, chips=2, checks=1, grain="z"), mat, M, T(X(g + q), y, h / 2))
        for i in range(bays):
            c = posts[i] + f / 2 + ws / 2
            for z in zs: b.add(rbox(ws + 0.004, t - 0.002, f * (0.75 if z == zs[3] else 1), 0.006, 1, "x"), mat, M, T(X(g + c), y, z))
            for a, e in zip(zs[:3], zs[1:4]):                       # raised fields on both faces; the tall one carries a carved cloud
                H = e - a - f; b.add(rbox(ws + 0.01, t * 0.36, H + 0.012, 0.002, 1, "x"), mat, M, T(X(g + c), y, (a + e) / 2))
                if H < 0.12: continue
                b.add(rbox(ws - 0.05, t * 0.66, H - 0.05, 0.009, 2, "x"), mat, M, T(X(g + c), y, (a + e) / 2))
                if H > 0.3: cloud(b, M, X(g + c), y, (a + e) / 2, min(ws - 0.14, 0.30), H - 0.18, t * 0.33, mat)
            H = zs[4] - zs[3] - f * 0.87; z = zs[3] + f * 0.375 + H / 2; b.add(lattice(ws + 0.004, H + 0.004, pattern, 0.024), mat, M, T(X(g + c), y - 0.004, z))
            if id: papered(b, f"{id}.paper{i + 1 if bays > 1 else ''}", name, M @ T(X(g + c), y - 0.004, z), ws - 0.01, H - 0.01, seed + i, on=id); b.part(id)
            else: b.add(paper(ws - 0.01, H - 0.01, seed + i), "room_paper", M, T(X(g + c), y - 0.004, z))
    for z in (0.045, h - 0.045): b.add(revolve([(0.020, -0.045), (0.022, -0.04), (0.022, 0.04), (0.020, 0.045), (0.0, 0.045)], 12), mat, M, T(X(0.022), -0.020, z))
    plate(b, M, X(w - 0.045), -t, 1.05, -1); plate(b, M, X(w - 0.045), 0.0, 1.05, 1)

def cloud(b, M, x, y, z, w, h, d, mat):
    """A plain ruyi cloud in low relief, on both faces."""
    a = np.linspace(0, 2 * PI, 33)[:-1]; r = 1 + 0.16 * np.cos(4 * a) + 0.10 * np.cos(8 * a); p = np.stack([w / 2 * r * np.cos(a) / 1.26, h / 2 * r * np.sin(a) / 1.26], 1); b.add(extrude(p, 2 * d + 0.012, 0.004, "x"), mat, M, T(x, y, z)); b.add(extrude(p * 0.62, 2 * d + 0.020, 0.004, "x"), mat, M, T(x, y, z))

def staple(b, M, x, z, y, out, hh=0.052, d=0.040):
    """Iron bracket that a bolt slides through, on a face looking along out * Y."""
    b.add(rbox(0.030, 0.006, hh + 0.030, 0.002), "iron", M, T(x, y + out * (d + 0.004), z)); [b.add(rbox(0.030, d + 0.004, 0.007, 0.002), "iron", M, T(x, y + out * d / 2, z + s * (hh / 2 + 0.004))) for s in (-1, 1)]; [b.add(rbox(0.030, 0.005, 0.026, 0.002), "iron", M, T(x, y + out * 0.0015, z + s * (hh / 2 + 0.019))) for s in (-1, 1)]

def bolt_bar(b, M, x, z, y, out, L, mat, knob):
    b.add(hewn(L, 0.030, 0.046, 0.007, 0.0008, 0.0010, step=0.12, chips=1, checks=1, grain="x"), mat, M, T(x, y + out * 0.0205, z)); b.add(revolve([(0.013, 0), (0.012, 0.010), (0.016, 0.018), (0.014, 0.027), (0.0, 0.029)], 12).at(Rx(-PI / 2 * out)), mat, M, T(knob, y + out * 0.034, z))

def threshold(b, M, u0, u1, y, d, mat="frame", h=0.05):
    """The sill a door shuts against. Low enough to walk over without noticing, worn down in the middle."""
    g = hewn(u1 - u0, d, h + 0.03, 0.010, 0.0008, 0.0008, step=0.10, chips=3, checks=1, grain="x"); L = (u1 - u0) / 2; b.add(g.warp(lambda v: v - np.stack([0 * v[:, 0], 0 * v[:, 0], np.where(v[:, 2] > 0, 0.016 * np.exp(-(v[:, 0] / (0.55 * L)) ** 2), 0)], 1)), mat, M, T((u0 + u1) / 2, y, (h - 0.03) / 2))

def bolts(b, M, id, on, staples, todo):
    """staples: where the two brackets on the leaf sit; the knob has to stay between them. todo: (name, height, face, out, material, words, middle of the bar when drawn back, its length, how far it slides)"""
    for nm, z, y, out, mat, words, x, L, go in todo: b.part(f"{id}.{nm}", of=f"{id}.{nm}", name=words, state="pose", can=["move"], sound="wood", slide=[round(float(q), 4) for q in M[:3, :3] @ np.array([go, 0, 0])], on=on, needs={"move": {id: "shut"}}, values={"0": "drawn back", "1": "bolted"}, locks=id); bolt_bar(b, M, x, z, y, out, L, mat, (sum(staples) - go) / 2)
    b.part()

OUTER, INNER = ["bolt on the outside", "外门闩"], ["bolt on the inside", "内门闩"]

def double_door(b, id, name, M, w, kind="lattice", turn=1.38, outer=True, inner=(), h=P.DOOR_H - 0.03, pattern="step", bays=1, seed=0, papers=None):
    """Two leaves in an opening w wide. M: origin at the middle of the threshold on the leaves' room side, +Y into the room. outer: a bolt on the far side. inner: heights and materials of bolts on the room side."""
    d = w / 2; t = 0.045; z0 = 0.02
    for k, sg in (("W", 1), ("E", -1)):
        n = f"{id}.leaf{k}"; b.part(n, of=id, name=name, state="leaf", can=["open", "strike", "mark"], sound="wood", hinge=kit.turn_about(M, (-sg * d, 0, z0), (0, 0, 1), sg * turn)); leaf(b, M @ T(-sg * d, 0, z0), d, h, sg, kind, t, pattern, bays, n if papers else None, papers, seed + (sg > 0) * 5)
        for z, y, out in ([(1.22, -t, -1)] if outer else []) + [(z, 0, 1) for z, _ in inner]: [staple(b, M, x, z, y, out) for x in ((-0.42, -0.10) if sg > 0 else (0.13,))]
    bolts(b, M, id, f"{id}.leafW", (-0.42, -0.10), ([("bolt", 1.22, -t, -1, "bolt_old", OUTER, -0.265, 0.50, 0.24)] if outer else []) + [(f"innerBolt{i + 1}", z, 0, 1, mat, INNER, -0.265, 0.50, 0.24) for i, (z, mat) in enumerate(inner)])

def single_door(b, id, name, M, w, sg=1, kind="plank", turn=1.62, outer=True, inner=(), h=P.DOOR_H - 0.03, seed=0, pattern="step", papers=None):
    """One leaf, hinged at x = 0 when sg = 1 (it runs to +X), else at x = w. M: origin at the west end of the threshold, +Y into the room. Its bolts slide into a hole in the door post."""
    t = 0.045; z0 = 0.02; hx = 0 if sg > 0 else w; free = w if sg > 0 else 0; n = f"{id}.leaf"
    b.part(n, of=id, name=name, state="leaf", can=["open", "strike", "mark"], sound="wood", hinge=kit.turn_about(M, (hx, 0, z0), (0, 0, 1), sg * turn)); leaf(b, M @ T(hx, 0, z0), w, h, sg, kind, t, pattern, 1, n if papers else None, papers, seed)
    todo = ([("bolt", 1.22, -t, -1, "bolt_old", OUTER)] if outer else []) + [(f"innerBolt{i + 1}", z, 0, 1, mat, INNER) for i, (z, mat) in enumerate(inner)]
    for _, z, y, out, *_ in todo: [staple(b, M, free - sg * q, z, y, out) for q in (0.09, 0.33)]
    b.part()
    for _, z, y, out, *_ in todo: out > 0 and staple(b, M, free + sg * 0.034, z, y, out, d=0.052)      # the keeper on the door post; the bolt outside goes into a hole in the post
    bolts(b, M, id, n, (free - sg * 0.09, free - sg * 0.33), [(nm, z, y, out, mat, words, free - sg * 0.225, 0.38, sg * 0.10) for nm, z, y, out, mat, words in todo])


# ------------------------------------------------------------------ floors and ceilings
def brick_floor(b, x0, y0, x1, y1, s=0.40, z=0.0, skip=(), mat="floor_brick", chip=0.35, crack=0.12, sag=None, ch=0.004, ratio=1.0, bond=False, loose=0.0016, step=0.34):
    """Floor bricks, each a little out of level, chipped and some cracked through. sag(x, y): how far feet have worn it down. skip: places to leave a brick out; returns them as (x, y, width, depth)."""
    nx, ny = max(1, round((x1 - x0) / (s * ratio))), max(1, round((y1 - y0) / s)); dx, dy = (x1 - x0) / nx, (y1 - y0) / ny; gone = []; sag = sag or (lambda x, y: 0.0)
    for j in range(ny):
        off = 0.5 * (j % 2) if bond else 0
        for i in range(-1 if off else 0, nx):
            a, c = max(x0, x0 + (i + off) * dx), min(x1, x0 + (i + off + 1) * dx); x, y, w = (a + c) / 2, y0 + (j + .5) * dy, c - a
            if w < 0.04: continue
            if any(a <= q[0] < c and abs(y - q[1]) <= dy / 2 for q in skip): gone.append((x, y, w, dy)); continue
            M = T(x, y, z - sag(x, y) + WR.normal(0, loose)) @ Rx(WR.normal(0, 2 * loose)) @ Ry(WR.normal(0, 2 * loose)); k = float(WR.random()); [b.add(g, mat, M, rnd=k) for g in slab(w - 0.007, dy - 0.007, 0.05, ch, chip, crack, min(1.4, s / 0.4), step)]
    cut = [(x0, x1, y0, y1)]
    for x, y, w, d in gone: cut = [q for a, c, e, f in cut for q in ([(a, x - w / 2, e, f), (x + w / 2, c, e, f), (x - w / 2, x + w / 2, e, y - d / 2), (x - w / 2, x + w / 2, y + d / 2, f)] if a < x < c and e < y < f else [(a, c, e, f)])]
    for a, c, e, f in cut: b.add(rbox(c - a, f - e, 0.02, 0.002), "soil", T((a + c) / 2, (e + f) / 2, z - 0.055))
    return gone

def board_floor(b, x0, y0, x1, y1, z=0.0, skip=None, sag=None):
    """Wide floor boards along x with their nails. skip: (x, y, length) of one loose board; returns where it lies."""
    y = y0; hole = None; sag = sag or (lambda x, y: 0.0)
    while y < y1 - 0.02:
        w = WR.uniform(0.17, 0.25); w = y1 - y if y1 - y - w < 0.09 else w; x = x0
        while x < x1 - 0.02:
            L = WR.uniform(1.7, 3.2); q = x1 if x1 - x - L < 0.7 else x + L; bits = [(x, q)]
            if skip and hole is None and y <= skip[1] < y + w and x <= skip[0] <= q and q - x > skip[2] + 0.3: a = min(max(skip[0] - skip[2] / 2, x + 0.05), q - skip[2] - 0.05); hole = (a + skip[2] / 2, y + w / 2, skip[2], w); bits = [(x, a), (a + skip[2], q)]
            for a, c in bits:
                if c - a < 0.03: continue
                b.add(hewn(c - a - 0.004, w - 0.004, 0.040, 0.004, 0.0006, 0.0005, cup=0.0008, step=0.55, chips=0, checks=int(WR.random() < 0.4), grain="x"), "floor_board", T((a + c) / 2, y + w / 2, z - 0.020 - sag((a + c) / 2, y) + WR.normal(0, 0.0008)), Rx(WR.normal(0, 0.003)))
                [b.add(revolve([(0.006, 0), (0.005, 0.0012), (0, 0.0016)], 6), "iron", T(e, y + w * f, z + 0.0006)) for e in (a + 0.05, c - 0.05) for f in (0.25, 0.75)]
            x = q
        y += w
    for a, c, e, f in [(x0, x1, y0, y1)] if hole is None else [(x0, hole[0] - hole[2] / 2, y0, y1), (hole[0] + hole[2] / 2, x1, y0, y1), (hole[0] - hole[2] / 2, hole[0] + hole[2] / 2, y0, hole[1] - hole[3] / 2), (hole[0] - hole[2] / 2, hole[0] + hole[2] / 2, hole[1] + hole[3] / 2, y1)]: b.add(rbox(c - a, f - e, 0.01, 0.001), "soil", T((a + c) / 2, (e + f) / 2, z - 0.046))
    return hole

def pit(b, x, y, w, d, deep, z=0.0):
    """The hollow under a loose board or brick: four sides and a floor of packed earth."""
    for sx, sy, sz, px, py, pz in ((w + 0.06, 0.03, deep, 0, -(d / 2 + 0.015), -deep / 2 - 0.05), (w + 0.06, 0.03, deep, 0, d / 2 + 0.015, -deep / 2 - 0.05), (0.03, d, deep, -(w / 2 + 0.015), 0, -deep / 2 - 0.05), (0.03, d, deep, w / 2 + 0.015, 0, -deep / 2 - 0.05), (w + 0.06, d + 0.06, 0.03, 0, 0, -deep - 0.05)): b.add(rbox(sx, sy, sz, 0.004), "soil", T(x + px, y + py, z + pz))

def ceiling(b, x0, y0, x1, y1, beams, post, joist=0.85, hole=None, z=P.CEIL, wide=0.20):
    """Boards on joists on beams, all rough. beams: x of the heavy ones, which run from front to back. hole: (x0, x1, y0, y1) that stays open (the stairs)."""
    x = x0
    while x < x1 - 0.02:
        w = WR.uniform(0.19, 0.27); w = x1 - x if x1 - x - w < 0.10 else w; hit = hole and x + w > hole[0] and x < hole[1]
        for a, c in ([(y0, hole[2]), (hole[3], y1)] if hit else [(y0, y1)]):
            if c - a > 0.03: b.add(hewn(w - 0.004, c - a, 0.026, 0.003, 0.0010, 0.0020, cup=0.0015, step=0.9, checks=int(WR.random() < 0.3), grain="y"), "ceiling_board", T(x + w / 2, (a + c) / 2, z + 0.014 + WR.normal(0, 0.0012)))
        x += w
    for a, c, e, f in [(x0, x1, y0, y1)] if not hole else [(x0, hole[0], y0, y1), (hole[1], x1, y0, y1), (hole[0], hole[1], y0, hole[2]), (hole[0], hole[1], hole[3], y1)]: c - a > 0.02 and f - e > 0.02 and b.add(rbox(c - a, f - e, 0.012, 0.002), "soot", T((a + c) / 2, (e + f) / 2, z + 0.040))      # nothing shines through between the boards
    n = max(1, round((y1 - y0) / joist))
    for i in range(n):
        y = y0 + (i + .5) * (y1 - y0) / n; inside = hole and hole[2] - 0.05 < y < hole[3] + 0.05
        for a, c in ([(x0, hole[0]), (hole[1], x1)] if inside else [(x0, x1)]): c - a > 0.1 and b.add(hewn(c - a + 0.04, 0.085, 0.11, 0.012, 0.0020, 0.0030, step=0.7, chips=1, checks=1, grain="x"), "rafter", T((a + c) / 2, y + WR.normal(0, 0.008), z - 0.055))
    for x in beams: b.add(hewn(wide, y1 - y0 + 0.12, 0.27, 0.020, 0.0022, 0.0035, step=0.5, chips=3, checks=3, grain="y"), post, T(x, (y0 + y1) / 2, z - 0.11 - 0.135))


# ------------------------------------------------------------------ the rooms
LOOSE = {"servants": (-10.4, 3.4), "lady": (-6.2, 4.3, 0.62), "master": (6.9, 4.9, 0.62), "child": (12.6, 2.1, 0.62), "living": (3.2, 2.9)}      # one loose brick or board in each room

def paths(k):
    """Where feet have gone for a hundred years: from every door of a room to the others."""
    q = P.ROOMS[k]; f, a = (sum(q["front"]) / 2, P.YF), (sum(q["back"]) / 2, P.YB); m = (sum(q["x"]) / 2, 3.6); way = [(f, (f[0], 2.0)), ((f[0], 2.0), m), (m, a)]; s = sum(P.SIDE) / 2
    for (x0, x1, into), (w, e) in zip(P.PARTITIONS.values(), (("servants", "lady"), ("lady", "living"), ("living", "master"), ("master", "child"))):
        if into and k in (w, e): way.append((((x0 + x1) / 2, s), (m[0], s - 0.6)))
    return way

def worn(way, deep=0.008, wide=0.42):
    def at(x, y): d = min(math.hypot(x - x0 - k * (x1 - x0), y - y0 - k * (y1 - y0)) for (x0, y0), (x1, y1) in way for k in [min(max(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / max((x1 - x0) ** 2 + (y1 - y0) ** 2, 1e-9), 0), 1)]); return deep * math.exp(-(d / wide) ** 2)
    return at

def openings(k):
    """The holes in the four walls of a room, in house axes: {wall: [(from, to, z0, z1)]}."""
    q = P.ROOMS[k]; ww, wh, sill = P.WINDOW; h = {"S": [(*q["front"], 0, P.DOOR_H)], "N": [(*q["back"], 0, P.DOOR_H)], "W": [], "E": []}
    for x in (sum(q["front"]) / 2, *q["windows"]): h["S"].append((x - 1.0, x + 1.0, *HEAD))
    for x in q["windows"]: h["S"].append((x - ww / 2, x + ww / 2, sill, sill + wh))
    for w, (_, _, into) in P.PARTITIONS.items():
        order = list(P.ROOMS); e = order[order.index(w) + 1]
        if into: [h[side].append((*P.SIDE, 0, P.DOOR_H)) for room, side in ((w, "E"), (e, "W")) if room == k]
    if k in ("living", "master"): y, z = P.PEEPHOLE; h["E" if k == "living" else "W"].append((y - 0.018, y + 0.018, z - 0.018, z + 0.018))
    if k == "living": n = P.NICHE; _, w, hh = n["size"]; _, y, z = n["at"]; h["W"].append((y - w / 2, y + w / 2, z - hh / 2, z + hh / 2))
    return h

def room(coll, k, seed):
    q = P.ROOMS[k]; st = STYLE[k]; x0, x1 = q["x"]; y0, y1 = P.YF, P.YB; b, fl, jo = (Builder(f"{n}_{k}") for n in ("room", "floor", "joinery")); mid = (x0 + x1) / 2; L = LOOSE[k]; way = worn(paths(k)); H = openings(k); words = q["name"]
    if q["floor"] == "brick":
        s, chip, crack = st["slab"]
        for x, y, w, d in brick_floor(fl, x0, y0, x1, y1, s, skip=[L], chip=chip, crack=crack, sag=way, loose=0.0030 if k == "servants" else 0.0014):
            pit(fl, x, y, w, d, 0.20); fl.part(f"house.{k}.floorBrick", name=["loose floor brick", "松动的地砖"], state="leaf", can=["open", "search"], sound="stone", by_hand=True, hinge=kit.turn_about(T(x, y, 0), (0, d / 2, 0.010), (1, 0, 0), -3.08), holds=[kit.room_in(T(x, y, 0), (0, 0, -0.15), (w - 0.04, d - 0.04, 0.17))]); fl.add(slab(w - 0.018, d - 0.018, 0.05, 0.005, 0.8, 0)[0], "floor_brick", T(x, y, 0.004), Rz(0.012), rnd=0.8); fl.part()
    else:
        x, y, w, d = board_floor(fl, x0, y0, x1, y1, skip=L, sag=lambda x, y: 0.0); pit(fl, x, y, w, d, 0.20); fl.part(f"house.{k}.floorBoard", name=["loose floor board", "松动的地板"], state="leaf", can=["open", "search"], sound="wood", by_hand=True, hinge=kit.turn_about(T(x, y, 0), (0, d / 2, 0.006), (1, 0, 0), -3.10), holds=[kit.room_in(T(x, y, 0), (0, 0, -0.15), (w - 0.04, d - 0.02, 0.17))]); fl.add(rbox(w - 0.014, d - 0.014, 0.040, 0.004, 2, "x"), "floor_board", T(x, y, -0.0165), Rz(0.008), rnd=0.85); fl.part()
    ceiling(b, x0 - 0.02, y0 - 0.02, x1 + 0.02, y1 + 0.02, [-1.327, 1.327] if k == "living" else [mid], "panel_dark" if k in ("living", "master") else "rafter")
    sides = {"S": ("+y", y0, x0, x1), "N": ("-y", y1, x0, x1), "W": ("+x", x0, y0, y1), "E": ("-x", x1, y0, y1)}
    for i, (w, (look, at, a0, a1)) in enumerate(sides.items()):
        M, u = plaster(b, look, at, a0, a1, 0.0, TOP, H[w], [p[1:] for p in st["patches"] if p[0] == w], st["lime"], st.get("low"), seed + i); doors = [h for h in H[w] if h[2] == 0]
        for a, c in spans(a0, a1, doors, 0.075):
            p, q2 = sorted((u(a), u(c)))
            if st.get("panel"): panelling(jo, M, p, q2, P.DADO, st["panel"])
            else: jo.add(hewn(q2 - p, 0.024, 0.12, 0.007, 0.0008, 0.0008, step=0.6, chips=2, grain="x"), "frame", M, T((p + q2) / 2, -0.010, 0.060))
            if st.get("rail"): z = st["low"][1]; jo.add(hewn(q2 - p, 0.030, 0.062, 0.008, 0.0008, 0.0008, step=0.6, chips=2, checks=1, grain="x"), st["rail"], M, T((p + q2) / 2, -0.012, z)); jo.add(rbox(q2 - p, 0.044, 0.014, 0.005, 2, "x"), st["rail"], M, T((p + q2) / 2, -0.018, z + 0.036))
            b.add(drift(q2 - p, 0.075, 0.011, seed * 10 + i), "dust", M, T(p, -0.034 if st.get("panel") else -0.022, 0))
        jo.add(hewn(a1 - a0, 0.060, 0.15, 0.010, 0.0012, 0.0015, step=0.6, chips=2, checks=2, grain="x"), st["post"], M, T((a1 - a0) / 2, -0.014, P.CEIL - 0.11 - 0.075))      # wall plate under the joists
    for x in (x0, x1):
        for y in (y0, y1): s, t = (1 if x == x0 else -1), (1 if y == y0 else -1); pillar(jo, x + s * 0.035, y + t * 0.035, 0, P.CEIL, 0.100, st["post"], True, 16, 1)
    if k != "living":                                               # posts under both ends of the beam, half in the wall
        for y, t in ((y0, 1), (y1, -1)): pillar(jo, mid, y + t * 0.020, 0, P.CEIL - 0.38, 0.105, st["post"], True, 16, 1); jo.add(brace(0.34, 0.17, 0.045), st["post"], T(mid, y + t * 0.10, P.CEIL - 0.382) @ Rz(t * PI / 2))
    else:
        for x, y in P.INNER: pillar(jo, x, y, 0, 2.63, 0.150, "lacquer_dark", True, 28, 2)
        jo.add(hewn(x1 - x0 + 0.10, 0.19, 0.30, 0.020, 0.0018, 0.0030, step=0.6, chips=3, checks=3, grain="x"), "panel_dark", T(0, 5.0, 2.61 + 0.15))
        for x, _ in P.INNER: [jo.add(brace(0.46, 0.22, 0.055), "panel_dark", T(x + s * 0.140, 5.0, 2.612) @ S(s, 1, 1)) for s in (-1, 1)]
        for s in (-1, 1): jo.add(hewn(0.14, 0.05, P.CEIL - 0.11, 0.010, 0.0010, 0.0010, step=0.5, chips=3, checks=2, grain="z"), "lacquer_dark", T(s * 1.348, y0 + 0.010, (P.CEIL - 0.11) / 2)); pillar(jo, s * 1.327, y1 - 0.020, 0, P.CEIL - 0.38, 0.105, "lacquer_dark", True, 16, 1)
        n = P.NICHE; d, w, hh = n["size"]; nx, y, z = n["at"]
        for sy, sz, py, pz in ((w, 0.014, 0, -hh / 2 + 0.007), (w, 0.014, 0, hh / 2 - 0.007), (0.014, hh, -w / 2 + 0.007, 0), (0.014, hh, w / 2 - 0.007, 0)): jo.add(rbox(d - 0.004, sy, sz, 0.002), "frame", T(nx - d / 2, y + py, z + pz))
        jo.add(rbox(0.010, w, hh, 0.002), "soot", T(nx - d + 0.007, y, z)); jo.part("house.living.niche", name=["niche in the wall", "墙洞"], can=["search"], sound="stone", holds=[dict(at=[round(nx - d / 2 + 0.004, 3), y, z + 0.014], size=[round(d - 0.03, 3), w - 0.04, round(hh - 0.07, 3)])]); jo.add(rbox(d - 0.02, w - 0.03, 0.012, 0.002), "frame", T(nx - d / 2, y, z - hh / 2 + 0.020)); jo.part()
    [q.build(coll) for q in (b, fl, jo)]

def brace(w, h, th, carved=True):
    """Carved bracket under a beam, plate and scrolls in one; only the plate where nobody comes near."""
    if not carved: a = np.linspace(0, 1, 7); return extrude([(0, 0), (0, -h), *[(w * (1 - t), -h * (0.18 + 0.82 * t ** 1.6)) for t in a[::-1]][1:], (w, 0)], th, 0.004)
    a = np.linspace(0, 1, 13); low = [(w * (1 - t), -h * (0.18 + 0.82 * t ** 1.6) - 0.018 * math.sin(t * 5 * PI)) for t in a[::-1]]; sc = OA.scrollwork(w * 0.74, h * 0.50, 2, 0.011, 4)
    return kit.join([extrude([(0, 0), (0, -h), *low[1:], (w, 0)], th, 0.005), *[sc.at(T(w * 0.42, k * th * 0.5, -h * 0.30), Ry(0.18)) for k in (-1, 1)]])

def frames(coll):
    """What the rooms share: the cores of the walls, the timber round every opening, windows, thresholds and the peephole."""
    b = Builder("walls"); yf, yb = sum(P.FRONT) / 2, sum(P.BACK) / 2; tf, tb = P.FRONT[1] - P.FRONT[0], P.BACK[1] - P.BACK[0]; X0, X1 = -14.7, 14.7; H = {k: openings(k) for k in P.ROOMS}; ww, wh, sill = P.WINDOW
    core(b, "x", yf, X0, X1, 0, 3.92, tf, sum((h["S"] for h in H.values()), [])); core(b, "x", yb, X0, X1, 0, TOP + 0.1, tb, sum((h["N"] for h in H.values()), []))
    for i, (k, (xa, xb, into)) in enumerate(P.PARTITIONS.items()): core(b, "y", (xa + xb) / 2, P.YF - 0.04, P.YB + 0.04, 0, TOP + 0.1, 0.2, H[k]["E"] + (H["living"]["W"] if k == "lady" else []))
    for s in (-1, 1): core(b, "y", s * 14.6, P.FRONT[0], 9.1, 0, 3.92, 0.2, [(*P.EAST_DOOR, 0, P.DOOR_H)] if s > 0 else [])
    F, u = face("-y", P.FRONT[0], X0, X1); B, v = face("-y", P.BACK[0], X0, X1)
    for j, (k, q) in enumerate(P.ROOMS.items()):
        good = k in ("living", "master"); wood = "panel_dark" if good else "frame"; a, c = q["front"]; lining(b, F, u(a), u(c), 0, P.DOOR_H, tf, mat=wood, sill=False); threshold(b, T(0, 0, 0), a, c, 0.545, 0.13, wood); b.add(slab(c - a, 0.115, 0.05, 0.008, 0.6, 0)[0], "granite", T((a + c) / 2, 0.695, 0.001)); a, c = q["back"]; lining(b, B, v(a), v(c), 0, P.DOOR_H, tb, mat=wood, sill=False); threshold(b, T(0, 0, 0), a, c, 6.822, 0.13, wood); b.add(slab(c - a, 0.10, 0.05, 0.006, 0.6, 0)[0], "granite", T((a + c) / 2, 6.732, 0.001))
        for x in (sum(q["front"]) / 2, *q["windows"]):              # the small windows over the doors: their paper cannot be reached
            lining(b, F, u(x - 1), u(x + 1), *HEAD, tf, 0.055, wood, sill=True, proud=0.010); hh = HEAD[1] - HEAD[0]
            for i in range(3): b.add(lattice(2 / 3, hh, q["lattice"], n=2), wood, T(x + (i - 1) * 2 / 3, 0.52, sum(HEAD) / 2))
            b.add(paper(1.96, hh - 0.03, int(abs(x) * 9)), "room_paper", T(x, 0.52, sum(HEAD) / 2))
        for i, x in enumerate(q["windows"]):
            lining(b, F, u(x - ww / 2), u(x + ww / 2), sill, sill + wh, tf, mat=wood); [b.add(hewn(0.055, 0.055, wh, 0.006, 0.0008, 0.0008, step=0.4, chips=2, grain="z"), wood, T(x + s * ww / 6, 0.52, sill + wh / 2)) for s in (-1, 1)]
            for s in (-1, 0, 1): b.add(lattice(ww / 3 - (0.055 if s == 0 else 0.0275), wh, q["lattice"]), wood, T(x + s * (ww / 3 + 0.014), 0.52, sill + wh / 2))
            id = f"house.{k}.window{'' if len(q['windows']) == 1 else 'WE'[i]}"; papered(b, id, ["paper window", "纸窗"], T(x, 0.52, sill + wh / 2), ww - 0.03, wh - 0.03, 3 * j + i); b.part()
    for k, (xa, xb, into) in P.PARTITIONS.items():
        if into: M, w = face("+x", xb, P.YF, P.YB); lining(b, M, w(P.SIDE[0]), w(P.SIDE[1]), 0, P.DOOR_H, 0.2, sill=False, mat="panel_dark"); threshold(b, T((xa + xb) / 2, 0, 0) @ Rz(PI / 2), *P.SIDE, 0.022 if into == "lady" else -0.022, 0.13, "panel_dark") ; b.add(slab(P.SIDE[1] - P.SIDE[0], 0.20, 0.05, 0.004, 0, 0)[0], "frame", T((xa + xb) / 2, sum(P.SIDE) / 2, -0.004) @ Rz(PI / 2))
    y, z = P.PEEPHOLE; b.add(revolve([(0.0165, -0.106), (0.026, -0.107), (0.030, -0.103), (0.030, -0.099), (0.019, -0.098), (0.019, 0.098), (0.030, 0.099), (0.030, 0.103), (0.026, 0.107), (0.0165, 0.106), (0.0135, 0.0), (0.0165, -0.106)], 18), "frame", T(4.0, y, z) @ Ry(PI / 2)); b.build(coll)

def doors(coll):
    b = Builder("doors"); three = [(0.78, "bolt_old"), (1.22, "bolt_old"), (1.62, "bolt_new")]; paper_ = ["paper of the door", "门纸"]
    for i, (k, q) in enumerate(P.ROOMS.items()):
        a, c = q["front"]; n = q["name"]; bed = k != "living"; mine = three if k == "master" else ()
        double_door(b, f"house.{k}.frontDoor", [f"front door of the {n[0]}", f"{n[1]}前门"], T((a + c) / 2, 0.665, 0), c - a, outer=bed, inner=mine, pattern=q["lattice"], bays=1 if bed else 2, seed=i * 20, papers=paper_)
        a, c = q["back"]; M = T(c, 6.745, 0) @ Rz(PI)               # +Y of the frame looks into the room, so x runs west. The leaf stands flush with the wall inside, so that it can turn past a right angle
        single_door(b, f"house.{k}.backDoor", [f"back door of the {n[0]}", f"{n[1]}后门"], T(c, P.YB, 0) @ Rz(PI), c - a, sg=-1 if q["hinge"] == "W" else 1, outer=bed, inner=mine, turn=1.78, seed=i * 20 + 7)
    for k, (xa, xb, into) in P.PARTITIONS.items():
        if not into: continue
        west = into == "lady"; M = T(xa, P.SIDE[0], 0) @ Rz(PI / 2) if west else T(xb, P.SIDE[1], 0) @ Rz(-PI / 2); w = P.ROOMS[into]["name"]      # it opens into the bedroom and hangs at its north end
        single_door(b, f"house.{into}.sideDoor", [f"side door of the {w[0]}", f"{w[1]}侧门"], M, 1.0, sg=-1 if west else 1, kind="lattice", turn=1.85, outer=False, seed=60 + len(into), pattern=P.ROOMS[into]["lattice"], papers=paper_)
    y0, y1 = P.EAST_DOOR; double_door(b, "house.alley.eastDoor", ["door at the end of the alley", "备弄东门"], T(14.5, (y0 + y1) / 2, 0) @ Rz(PI / 2), y1 - y0, "plank", outer=False, inner=[(1.22, "bolt_old")], seed=90); b.build(coll)

def shade(coll):
    """Rough boards that nobody can see: they keep the moon out of the rooms, because the phone only draws walls and roofs that somebody can look at."""
    b = Builder("shade"); b.part("house.shade", can=[], sound="wood"); [b.add(rbox(sx, sy, sz, 0.002), "soot", T(x, y, z), rnd=0.5) for sx, sy, sz, x, y, z in ((29.6, 8.7, 0.02, 0, 4.75, 3.62), (29.6, 0.02, 3.8, 0, 9.16, 1.75), (0.02, 8.7, 3.8, -14.75, 4.75, 1.75), (0.02, 1.7, 3.8, 14.75, 1.55, 1.75), (0.02, 5.0, 3.8, 14.75, 4.9, 1.75), (28.0, 0.02, 6.6, 0, 6.95, 6.9), (23.0, 0.04, 1.25, 0, 3.9, 9.9), (25.6, 0.02, 1.62, 0, 1.62, 7.62))]
    for k in (-1, 1): b.add(sheet(lambda U, V: ((U - .5) * (24 + 6 * V), 3.9 + k * 5.0 * V, 10.02 - 2.75 * V ** 0.8), 2, 6), "soot", rnd=0.5)
    b.build(coll)

def build(coll):
    for i, k in enumerate(P.ROOMS): room(coll, k, 100 + 10 * i)
    frames(coll); doors(coll); shade(coll)
