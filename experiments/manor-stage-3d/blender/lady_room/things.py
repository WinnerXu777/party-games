"""The things in the lady's room that no other room has: dressing table with mirror and jewel box, key cupboard, counting book, shrine, folding screen, washstand, drum stool, and what lies about.

Every function takes the builder, the thing's name and a frame M as in family_house/furniture.py: the origin on the floor (or on the table) under the middle of the thing, +X along it, looking along -Y, its back to a wall at +Y.
Pictures come from paint.py by name (sheets/places.json), cloth that hangs over something from drape.py (sheets/drapes.npz)."""
import json, math, os
import numpy as np
from family_house import furniture as F
from family_house.shell import RING, lattice
from family_house.wear import hewn
from opera_stage import architecture as OA, kit
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, around, ball, extrude, rbox, revolve, room_in, sheet, tube, turn_about

PI = math.pi; SHEETS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sheets"); ART = json.load(open(os.path.join(SHEETS, "places.json"))); r4 = lambda v: [round(float(q), 4) for q in v]
FLAT = Rx(-PI / 2)                                                  # lays a picture on a table, face up, its lower edge towards -Y


# ------------------------------------------------------------------ helpers
def lay(g, key, X, Y):
    """Puts the picture `key` on a piece: X, Y from 0 to 1 are places in the picture."""
    a, b, c, d = ART["places"][key]; g.uv = np.stack([a + np.clip(X, 0, 1) * (c - a), b + np.clip(Y, 0, 1) * (d - b)], 1); return g

def along(p, n):
    """n points on a smooth line through the points p, whatever numbers they carry."""
    from scipy.interpolate import CubicSpline
    p = np.asarray(p, float); return CubicSpline(np.linspace(0, 1, len(p)), p)(np.linspace(0, 1, n))

def loft(C, U, V, hu, hv, seg=12, power=0.8):
    """Rings round a line: C the middles, U and V the two directions of each ring, hu and hv its half sizes. power below 1 makes it squarer."""
    C, U, V = (np.asarray(q, float) for q in (C, U, V)); n = len(C); U = np.broadcast_to(U, (n, 3)); V = np.broadcast_to(V, (n, 3)); a = np.arange(seg) * 2 * PI / seg + PI / seg; c, s = np.cos(a), np.sin(a); c, s = np.sign(c) * np.abs(c) ** power, np.sign(s) * np.abs(s) ** power; hu, hv = (np.broadcast_to(np.asarray(q, float), (n,))[:, None, None] for q in (hu, hv))
    P = C[:, None] + U[:, None] * hu * c[None, :, None] + V[:, None] * hv * s[None, :, None]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; pc = np.stack([hu[..., 0] * c, hv[..., 0] * s, np.repeat(L[:, None], seg, 1)], -1).reshape(-1, 3); i, j = [q.ravel() for q in np.meshgrid(np.arange(n - 1), np.arange(seg), indexing="ij")]; f = lambda p, q: p * seg + q % seg
    g = Geo(P.reshape(-1, 3), np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1), g=[list(range(seg))[::-1], [(n - 1) * seg + k for k in range(seg)]], pc=pc); a, c_, d = g.v[g.q[seg]][:3]
    if np.dot(np.cross(c_ - a, d - a), g.v[g.q[seg]].mean(0) - C[1:3].mean(0)) < 0: g.q = g.q[:, ::-1]; g.g = [p[::-1] for p in g.g]
    return g

def box(b, M, w, d, h, t, wood, floor="plank", back=True):
    """Four walls and a floor, open at the top, standing on z = 0 with the middle of its foot at the origin. For drawers."""
    add = lambda g, *m, mat=wood: b.add(g, mat, M, *m); [add(rbox(t, d - 2 * t, h, 0.0015, 1, "y"), T(s * (w - t) / 2, 0, h / 2)) for s in (-1, 1)]; [add(rbox(w, t, h, 0.0015, 1, "x"), T(0, s * (d - t) / 2, h / 2)) for s in ((-1, 1) if back else (-1,))]; add(rbox(w - 2 * t, d - 2 * t, min(t, 0.008), 0.001, 1, "x"), T(0, 0, min(t, 0.008) / 2), mat=floor)

def moulded(w, d, h, r=0.010):
    """A table top with a rounded edge and a groove under it; its upper face is at z = 0."""
    return [rbox(w, d, h * 0.62, r, 2, "x").at(T(0, 0, -h * 0.31)), rbox(w - 0.022, d - 0.022, h * 0.42, 0.004, 1, "x").at(T(0, 0, -h * 0.79))]

def flower(r, n=6, th=0.0009, k=0.42):
    """A small flat flower of mother-of-pearl in the XZ plane."""
    a = np.arange(n * 6) * 2 * PI / (n * 6); q = r * (1 - k * (0.5 - 0.5 * np.cos(a * n)) ** 1.3); return extrude(np.stack([q * np.cos(a), q * np.sin(a)], 1), th, 0.0003)

def sewn(b, M, key, line, wide, mat, lift=0.0042, step=0.018, n=3):
    """A band sewn onto a cloth of drape.py along a line in its pattern, whatever way the cloth fell. line: points in the pattern, wide: its width."""
    from scipy.interpolate import LinearNDInterpolator
    v, q, pc = cloth(key); used = np.unique(q[(np.abs(pc[q].mean(1)[:, 0] - line[0][0]) < 1.0)]); N = np.zeros_like(v); f = np.cross(v[q[:, 1]] - v[q[:, 0]], v[q[:, 3]] - v[q[:, 0]]); [np.add.at(N, q[:, i], f) for i in range(4)]; N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); at = LinearNDInterpolator(pc[used], np.hstack([v[used], N[used]])); L = np.asarray(line, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; t = np.linspace(0, d[-1], max(2, round(d[-1] / step)) + 1); c = np.stack([np.interp(t, d, L[:, i]) for i in (0, 1)], 1); g = np.gradient(c, axis=0); g /= np.linalg.norm(g, axis=1, keepdims=True); side = np.stack([-g[:, 1], g[:, 0]], 1); w = np.linspace(-0.5, 0.5, n + 1) * wide; P = c[:, None] + side[:, None] * w[None, :, None]; R = at(P.reshape(-1, 2)); ok = ~np.isnan(R[:, 0]); R[~ok] = 0
    m, k = len(t), n + 1; i, j = [e.ravel() for e in np.meshgrid(np.arange(m - 1), np.arange(n), indexing="ij")]; Q = np.stack([i * k + j, (i + 1) * k + j, (i + 1) * k + j + 1, i * k + j + 1], 1); Q = Q[ok[Q].all(1)]; V = R[:, :3] + R[:, 3:] * lift; fn = np.cross(V[Q[:, 1]] - V[Q[:, 0]], V[Q[:, 3]] - V[Q[:, 0]]); Q = Q if (fn * R[Q[:, 0], 3:]).sum() > 0 else Q[:, ::-1]; u, inv = np.unique(Q, return_inverse=True); b.add(Geo(V[u], inv.reshape(-1, 4), pc=np.stack([np.tile(w, m)[u], 0 * u, np.repeat(t, k)[u]], 1)), mat, M, rnd=0.5)

def on_cloth(key, at, lift=0.004):
    """Where a point of the pattern lies now."""
    v, q, pc = cloth(key); i = np.argmin(((pc - at) ** 2).sum(1)); f = q[(q == i).any(1)][0]; n = np.cross(v[f[1]] - v[f[0]], v[f[3]] - v[f[0]]); return v[i] + n / np.linalg.norm(n) * lift

def spray(b, M, w, h, seed, mat="pearl", n=3):
    """Inlay: a thin stem with leaves and flowers across a drawer front."""
    r = np.random.default_rng(seed); x = np.linspace(-w / 2, w / 2, 13); z = h * 0.20 * np.sin(x / w * 2 * PI + r.uniform(0, 1)); b.add(tube(np.stack([x, 0 * x, z], 1), 0.0007, 4, squash=1.0), mat, M)
    for i in range(n): x0 = w * ((i + .5) / n - .5); b.add(flower(h * 0.24, 5 + i % 2), mat, M, T(x0, -0.0004, float(np.interp(x0, x, z)) + h * 0.05 * (-1) ** i) @ Ry(r.uniform(0, 1)))
    for i in range(n * 3): x0 = w * r.uniform(-0.46, 0.46); s = 1 if i % 2 else -1; b.add(extrude([(-0.0075, 0), (-0.002, -0.0024), (0.0075, 0), (-0.002, 0.0024)], 0.0008, 0.0002), mat, M, T(x0, -0.0003, float(np.interp(x0, x, z)) + s * h * 0.13) @ Ry(-s * r.uniform(0.4, 1.1)))

_drapes = {}
def cloth(key):
    if not _drapes: _drapes.update(np.load(os.path.join(SHEETS, "drapes.npz")))
    return _drapes[key] / 1e4, _drapes[key + "_q"].astype(int), _drapes[key + "_pc"] / 1e4

def drape(b, M, key, mats):
    """A cloth from drape.py. mats: (material, function from the pattern's own coordinates in metres to a mask) pairs, laid over each other: the last one that fits wins."""
    v, q, pc = cloth(key); c = pc[q].mean(1); which = np.zeros(len(q), int)
    for i, (_, f) in enumerate(mats[1:], 1): which[f(c)] = i
    for i, (m, _) in enumerate(mats):
        if (which == i).any(): used, inv = np.unique(q[which == i], return_inverse=True); b.add(Geo(v[used], inv.reshape(-1, 4), pc=np.stack([pc[used, 0], 0 * pc[used, 0], pc[used, 1]], 1)), m, M, rnd=0.5)
    return v, q, pc

# ------------------------------------------------------------------ dressing table and mirror
TABLE_W, TABLE_D, TABLE_H = 1.10, 0.48, 0.71
GLASS_W, GLASS_H, TILT, GLASS_Z, GLASS_Y = 0.50, 0.66, math.radians(8), 0.435, 0.105      # size of the glass, how far it leans back, and where its middle is over the table top

def dressing_table(b, id, M, wood="redwood"):
    """Table with three drawers, feet that turn in and a low lattice between them. Drawers: `<id>.drawer1` to `3` from the left; they slide out by 24 cm."""
    w, d, h = TABLE_W, TABLE_D, TABLE_H; add = lambda g, *m, mat=wood, **k: b.add(g, mat, M, *m, **k); z1, z0 = h - 0.030, h - 0.158; p = 0.050; hx, hy = w / 2 - 0.045, d / 2 - 0.040
    b.part(id, name=["dressing table", "梳妆台"], can=["search", "strike", "mark"], sound="wood", places={"silver_comb": r4((M @ [0.0, -0.155, h, 1])[:3])}); [add(g, T(0, 0, h)) for g in moulded(w, d, 0.030)]
    for sx in (-1, 1):
        for sy in (-1, 1):
            z = np.array([z1, 0.50, 0.32, 0.15, 0.070, 0.030, 0.0]); k = np.array([1, 1, 0.92, 0.80, 0.86, 1.18, 1.10]) * p / 2; off = np.array([0, 0, 0, 0, 0.002, 0.010, 0.012]); add(loft(np.stack([sx * (hx - off), sy * (hy - off), z], 1), (1, 0, 0), (0, 1, 0), k, k, 12, 0.42))      # a hoof that turns in
    for sx in (-1, 1): add(rbox(0.016, 2 * hy - p + 0.004, z1 - z0, 0.003, 1, "y"), T(sx * hx, 0, (z0 + z1) / 2)); add(F.apron(2 * hy - p, 0.060, 0.026, 0.016), T(sx * hx, 0, z0) @ Rz(PI / 2))
    add(rbox(2 * hx - p + 0.004, 0.014, z1 - z0, 0.003, 1, "x"), T(0, hy, (z0 + z1) / 2)); add(rbox(2 * hx, 2 * hy, 0.012, 0.002, 1, "x"), T(0, 0, z0 - 0.002), mat="plank"); W = 2 * hx - p; n = 3; cell = W / n
    for q in (z0 + 0.004, z1 - 0.004): add(rbox(W + 0.004, 0.022, 0.016, 0.003, 1, "x"), T(0, -hy + 0.002, q))
    for i in range(1, n): add(rbox(0.018, 0.022, z1 - z0, 0.003, 1, "z"), T(-W / 2 + i * cell, -hy + 0.002, (z0 + z1) / 2)); add(rbox(0.010, 2 * hy - 0.03, z1 - z0 - 0.02, 0.002, 1, "y"), T(-W / 2 + i * cell, 0, (z0 + z1) / 2), mat="plank")
    add(F.apron(W, 0.072, 0.024, 0.018), T(0, -hy + 0.004, z0 - 0.004)); sc = OA.scrollwork(0.30, 0.040, 3, 0.0040, 4); add(sc, T(0, -hy - 0.0075, z0 - 0.028))
    for sx in (-1, 1): add(rbox(0.024, 2 * hy - p * 0.8, 0.026, 0.006, 1, "y"), T(sx * (hx - 0.002), 0, 0.135))
    add(rbox(2 * hx - p * 0.8, 0.024, 0.026, 0.006, 1, "x"), T(0, 0.10, 0.135)); add(rbox(2 * hx - p * 0.8, 0.024, 0.026, 0.006, 1, "x"), T(0, -0.10, 0.135)); [add(rbox(0.020, 0.18, 0.018, 0.004, 1, "y"), T(x, 0, 0.135)) for x in np.linspace(-hx + 0.09, hx - 0.09, 9)]
    dw, dh, dd = cell - 0.024, z1 - z0 - 0.026, 2 * hy - 0.045
    for i in range(n):
        D = M @ T(-W / 2 + (i + .5) * cell, -hy + dd / 2 - 0.007, z0 + 0.013); b.part(f"{id}.drawer{i + 1}", name=["drawer of the dressing table", "梳妆台抽屉"], state="leaf", can=["open", "search"], sound="wood", slide=r4(M[:3, :3] @ np.array([0, -0.24, 0])), on=id, holds=[room_in(D, (0, 0.01, dh * 0.5), (dw - 0.03, dd - 0.05, dh * 0.6))]); box(b, D, dw - 0.004, dd, dh - 0.010, 0.010, "boxwood"); b.add(rbox(dw, 0.018, dh, 0.004, 2, "x"), wood, D, T(0, -dd / 2 - 0.004, dh / 2 - 0.0005)); [b.add(tube(q, 0.0012, 4, closed=True), "pearl", D, T(0, -dd / 2 - 0.0132, dh / 2)) for q in ([(s * (dw / 2 - 0.014), 0, t * (dh / 2 - 0.014)) for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1))],)]; F.bail(b, D @ T(0, -dd / 2 - 0.0135, dh * 0.62) @ S(0.78, 0.9, 0.78), "brass")
    b.part()

def ease(b, ids, M, by, top):
    """Curtains that are tied to a post bulge into it. This moves them a little into the bed (`by`, along Y of M), nothing at the rail and all of it 25 cm below. The same as in the old master's room."""
    inv = np.linalg.inv(M)
    for (g, _, _), w in zip(b.items, b.whose):
        if w in ids: g.v = g.v + np.clip((top - (g.v @ inv[:3, :3].T + inv[:3, 3])[:, 2:]) / 0.25, 0, 1) * (M[:3, :3] @ np.array([0, by, 0]))

def mirror_frame(M):
    """Where the glass is: its middle, looking along -Y and a little upwards."""
    return M @ T(0, GLASS_Y, GLASS_Z) @ Rx(-TILT)

def mirror(b, id, M, wood="redwood"):
    """A glass in a carved frame that hangs between two posts. What it shows is a picture of its own, in three poses; broken, half of it still sits in the frame. M: on the table top."""
    said = {"0": "the room, and the bed with its curtain shut", "1": "the bed curtain is open, and somebody has lain on the pillow", "2": "the curtain is shut, and somebody stands beside it"}; G = mirror_frame(M); w, h = GLASS_W, GLASS_H; f = 0.042; add = lambda g, *m, mat=wood: b.add(g, mat, M, *m); hang = lambda g, *m, mat=wood: b.add(g, mat, G, *m); px = w / 2 + f + 0.024; pin = GLASS_Z
    b.part(id, name=["dressing mirror", "梳妆镜"], state="pose", can=["break", "search"], sound="china", start="0", values=said)
    for s in (-1, 1):
        add(extrude([(-0.105, 0), (0.105, 0), (0.100, 0.020), (0.052, 0.034), (0.030, 0.064), (-0.030, 0.064), (-0.052, 0.034), (-0.100, 0.020)], 0.034, 0.005), T(s * px, GLASS_Y, 0) @ Rz(PI / 2)); add(loft([(s * px, GLASS_Y, z) for z in (0.055, 0.12, 0.30, pin - 0.05, pin - 0.02, pin + 0.02, pin + 0.05, 0.60, 0.70)], (1, 0, 0), (0, 1, 0), (.017, .014, .0135, .013, .0185, .0185, .013, .012, .011), (.017, .014, .0135, .013, .0185, .0185, .013, .012, .011), 12, 0.55)); add(revolve([(0.0, 0.0), (0.011, 0.0), (0.017, 0.006), (0.017, 0.012), (0.008, 0.017), (0.012, 0.024), (0.0155, 0.034), (0.010, 0.045), (0.004, 0.053), (0.0, 0.055)], 14), T(s * px, GLASS_Y, 0.700))
        add(revolve([(0.0, 0.010), (0.010, 0.009), (0.014, 0.003), (0.014, 0.0)], 14), T(s * (px + 0.0185), GLASS_Y, pin) @ Ry(s * PI / 2), mat="brass"); add(tube([(s * (w / 2 + f - 0.004), GLASS_Y, pin), (s * px, GLASS_Y, pin)], 0.0055, 8), mat="brass")
    add(rbox(2 * px - 0.03, 0.030, 0.024, 0.006, 1, "x"), T(0, GLASS_Y, 0.030)); add(OA.scrollwork(2 * px - 0.16, 0.034, 5, 0.0042, 4), T(0, GLASS_Y, 0.058))
    hang(around(w / 2 - 0.006, h / 2 - 0.006, [(-0.002, -0.014), (-0.002, 0.002), (0.004, 0.0085), (0.012, 0.0100), (0.020, 0.0065), (0.028, 0.0125), (0.040, 0.0145), (f + 0.004, 0.0100), (f + 0.006, 0.0), (f + 0.004, -0.014)], 0.7), Rx(PI / 2)); hang(rbox(w + 0.04, 0.007, h + 0.04, 0.002, 1, "z"), T(0, 0.0165, 0), mat="plank")
    c = np.linspace(-1, 1, 33); hang(extrude([(-w * 0.40, 0), (w * 0.40, 0), *[(-x * w * 0.40, 0.012 + 0.062 * math.cos(x * PI / 2) ** 1.4 + 0.009 * math.cos(x * PI * 4)) for x in c]], 0.016, 0.004), T(0, -0.002, h / 2 + f - 0.004)); hang(OA.scrollwork(w * 0.46, 0.036, 3, 0.0040, 5), T(0, -0.011, h / 2 + f + 0.026))
    for sx in (-1, 1):
        for sz in (-1, 1): hang(flower(0.0135, 6, 0.0010), T(sx * (w / 2 + 0.030), -0.0150, sz * (h / 2 + 0.030)), mat="pearl")
        [hang(flower(0.0085, 5, 0.0010), T(sx * (w / 2 + 0.030), -0.0150, z), mat="pearl") for z in (-0.16, 0.16)]
    [hang(flower(0.0085, 5, 0.0010), T(x, -0.0150, s * (h / 2 + 0.030)), mat="pearl") for x in (-0.11, 0.11) for s in (-1, 1)]
    for k in "012": b.part(f"{id}.glass{k}", of=id, name=["dressing mirror", "梳妆镜"], state="pose", can=["break", "mark"] if k == "0" else ["break"], sound="china", shown=[k, "whole"], start="0", values=said, on=id, **(dict(hidden=True) if k != "0" else {})); [b.add(g, "lady_mirror", G, rnd=0.5) for g in glass(w, h, f"mirror{k}")]
    b.part(f"{id}.broken", of=id, name=["broken mirror", "碎镜"], state="whole", can=["break"], sound="china", shown=["broken"], hidden=True, on=id); r = np.random.default_rng(9); hang(rbox(w - 0.004, 0.0015, h - 0.004, 0.0003, 1, "z"), T(0, 0.0115, 0), mat="plank"); lost = 0
    for i, p in enumerate(cells(w - 0.006, h - 0.006)):
        g = extrude(p, 0.0028, 0.0004); m = p.mean(0); X = lambda v: g.v[:, 0] / w + 0.5; shift = r.normal(0, 0.030, 2); lay(g, "mirror0", np.clip(g.v[:, 0] / w + 0.5 + shift[0], 0.01, 0.99), np.clip(g.v[:, 2] / h + 0.5 + shift[1], 0.01, 0.99))
        if np.hypot(m[0] - 0.045, m[1] - 0.070) < 0.13 and lost < 6: q = T(-0.195 + 0.076 * lost, 0.020 + 0.022 * (lost % 2), 0.0026 + 0.0012 * lost) @ Rz(r.uniform(0, 6)) @ Rx(-PI / 2 + r.normal(0, 0.015)) @ T(-m[0], 0, -m[1]); lost += 1; b.add(g, "lady_mirror", M, q, rnd=0.5)
        else: b.add(g, "lady_mirror", G, T(m[0], 0.0060 - 0.0010 * (i % 3), m[1]) @ Rx(r.normal(0, 0.014)) @ Rz(r.normal(0, 0.016)) @ T(-m[0], 0, -m[1]), rnd=0.5)
    b.part()

def glass(w, h, key, bevel=0.017):
    """The glass with its bevelled edge, which shows the picture a little shifted, as cut glass does."""
    a, c = w / 2, h / 2; i, k = a - bevel, c - bevel; g = sheet(lambda U, V: ((U - .5) * 2 * i, 0 * U, (V - .5) * 2 * k), 4, 5); lay(g, key, g.v[:, 0] / w + 0.5, g.v[:, 2] / h + 0.5); out = [g]
    for (x0, z0), (x1, z1), n in (((-1, -1), (1, -1), (0, -1)), ((1, -1), (1, 1), (1, 0)), ((1, 1), (-1, 1), (0, 1)), ((-1, 1), (-1, -1), (-1, 0))):
        v = np.array([(x0 * a, 0.0035, z0 * c), (x1 * a, 0.0035, z1 * c), (x1 * i, 0, z1 * k), (x0 * i, 0, z0 * k)]); q = Geo(v, [(0, 1, 2, 3)]); lay(q, key, v[:, 0] / w + 0.5 - n[0] * 0.075, v[:, 2] / h + 0.5 - n[1] * 0.06); out.append(q)
    return out

def cells(w, h, seed=5, rays=13):
    """A pane broken by a blow a little above its middle: long pieces between cracks that run to the frame, most of them cracked across once more. The small ones at the blow have fallen out. Outlines in the XZ plane, counter-clockwise."""
    r = np.random.default_rng(seed); a = (np.arange(rays) + r.uniform(-0.36, 0.36, rays)) / rays * 2 * PI + 0.2; o = np.array([0.045, 0.070]); H = np.array([w, h]) / 2; bend = r.normal(0, 0.10, rays)
    def out(t): d = np.array([math.cos(t), math.sin(t)]); return o + d * min((np.sign(d[i]) * H[i] - o[i]) / d[i] for i in (0, 1) if abs(d[i]) > 1e-9)
    def corners(t0, t1): return [c for q, c in sorted((((math.atan2(sz * H[1] - o[1], sx * H[0] - o[0]) - t0) % (2 * PI), np.array([sx * H[0], sz * H[1]])) for sx in (-1, 1) for sz in (-1, 1)), key=lambda v: v[0]) if 0 < q < (t1 - t0) % (2 * PI)]
    ray = lambda i, d: o + np.array([math.cos(a[i] + bend[i] * d), math.sin(a[i] + bend[i] * d)]) * d; near = r.uniform(0.030, 0.085, rays); far = r.uniform(0.13, 0.23, rays); ends = [out(a[i] + bend[i] * 0.35) for i in range(rays)]; far = np.array([min(f, np.linalg.norm(e - o) * 0.72) for f, e in zip(far, ends)]); L = []
    for i in range(rays):
        j = (i + 1) % rays; p, q = ray(i, near[i]), ray(j, near[j]); m, n = ray(i, far[i]), ray(j, far[j]); t0, t1 = (math.atan2(*(e - o)[::-1]) for e in (ends[i], ends[j])); rim = [ends[i], *corners(t0, t1), ends[j]]
        if i % 3 == 2: L.append([p, m, *rim, n, q])
        else: L += [[p, m, n, q], [m, *rim, n]]
    return [(lambda p, c: c + (p - c) * (1 - 0.0009 / np.maximum(np.linalg.norm(p - c, axis=1, keepdims=True), 0.012)))(np.array(p), np.mean(p, 0)) for p in L]

def mirror_cloth(b, id, M):
    """A length of linen over the mirror, a pair of ducks stitched into it. shut: it covers the glass; open: pulled off, it hangs over the left end of the table."""
    rim = lambda c: (np.abs(c[:, 0]) > 0.385) | (np.abs(c[:, 1]) > 0.625)
    for k in ("shut", "open"):
        b.part(f"{id}.{k}", of=id, name=["cloth over the mirror", "镜布"], state="leaf", can=["open"], sound="cloth", shown=[k], start="shut", covers="lady.dressing_table.mirror", values={"shut": "over the mirror", "open": "pulled off, over the end of the table"}, **(dict(hidden=True) if k == "open" else {})); v, q, pc = drape(b, M, f"cloth_{k}", [("veil_linen", None), ("silk_dusk", rim)])
        g = Geo(v, q, pc=np.stack([pc[:, 0], 0 * pc[:, 0], pc[:, 1]], 1)); n = np.zeros_like(v); f = np.cross(v[q[:, 1]] - v[q[:, 0]], v[q[:, 3]] - v[q[:, 0]]); [np.add.at(n, q[:, i], f) for i in range(4)]; n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); x0, x1, y0, y1 = -0.13, 0.13, -0.43, -0.17; c = pc[q].mean(1); keep = (c[:, 0] > x0) & (c[:, 0] < x1) & (c[:, 1] > y0) & (c[:, 1] < y1); used, inv = np.unique(q[keep], return_inverse=True); e = Geo(v[used] + n[used] * 0.0016, inv.reshape(-1, 4)); b.add(lay(e, "embroidery", (pc[used, 0] - x0) / (x1 - x0), (pc[used, 1] - y0) / (y1 - y0)), "lady_marks", M, rnd=0.5)
    b.part()


# ------------------------------------------------------------------ on the dressing table
def jewel_box(b, id, M, w=0.28, d=0.20, h=0.22):
    """Black lacquer with mother-of-pearl, three drawers. They slide out by 12 cm: `<id>.drawer1` is the upper one. Returns the frame of each drawer's floor."""
    t = 0.010; add = lambda g, *m, mat="night_lacquer": b.add(g, mat, M, *m); b.part(id, name=["jewel box", "首饰匣"], can=["search", "lift"], sound="wood"); add(rbox(w + 0.016, d + 0.014, 0.018, 0.005, 2, "x"), T(0, 0, 0.012)); [add(rbox(0.026, 0.026, 0.008, 0.002), T(sx * w * 0.44, sy * d * 0.40, 0.004)) for sx in (-1, 1) for sy in (-1, 1)]
    z0, z1 = 0.021, h - 0.028; [add(rbox(t, d - 0.004, z1 - z0, 0.002, 1, "z"), T(s * (w - t) / 2, 0, (z0 + z1) / 2)) for s in (-1, 1)]; add(rbox(w - 2 * t, t, z1 - z0, 0.002, 1, "x"), T(0, (d - 0.004 - t) / 2, (z0 + z1) / 2)); n = 3; c = (z1 - z0) / n; [add(rbox(w - 2 * t, d - 0.006, 0.005, 0.001, 1, "x"), T(0, 0, z0 + i * c)) for i in (1, 2)]
    add(around(w / 2 - 0.002, d / 2 - 0.004, [(0.0, z1), (0.008, z1 + 0.003), (0.011, z1 + 0.010), (0.006, z1 + 0.016), (-0.010, z1 + 0.024), (-0.05, z1 + 0.028)], 0.5)); add(rbox(w - 0.09, d - 0.09, 0.006, 0.002, 1, "x"), T(0, 0, z1 + 0.0255)); add(rbox(w - 0.008, d - 0.010, 0.006, 0.001, 1, "x"), T(0, 0, z1 + 0.003)); add(F.RING(0.022, 0.0026, 16), T(0, 0, z1 + 0.0315) @ Rx(PI / 2 - 0.10) @ T(0, 0, 0.0), mat="brass"); add(revolve([(0.0, 0.006), (0.006, 0.005), (0.010, 0.0)], 10), T(0, 0, z1 + 0.028), mat="brass")
    for s in (-1, 1): spray(b, M @ T(s * (w / 2 + 0.0002), 0, (z0 + z1) / 2) @ Rz(s * PI / 2), d * 0.74, 0.085, 20 + s, n=2)
    out = []
    for i in range(n):
        dw, dd, dh = w - 2 * t - 0.003, d - 0.024, c - 0.008; D = M @ T(0, -0.008, z1 - (i + 1) * c + 0.0045); k = f"{id}.drawer{i + 1}"; b.part(k, name=["drawer of the jewel box", "首饰匣抽屉"], state="leaf", can=["open", "search"], sound="wood", slide=r4(M[:3, :3] @ np.array([0, -0.12, 0])), on=id, holds=[room_in(D, (0, 0, 0.022), (dw - 0.04, dd - 0.04, 0.018))])
        box(b, D, dw, dd, dh - 0.004, 0.006, "boxwood"); b.add(rbox(dw, 0.010, dh, 0.002, 1, "x"), "night_lacquer", D, T(0, -dd / 2 - 0.0035, dh / 2)); b.add(rbox(dw - 0.016, dd - 0.016, 0.004, 0.0015, 1, "x"), "velvet_red", D, T(0, 0, 0.0085)); spray(b, D @ T(0, -dd / 2 - 0.0088, dh / 2), dw * 0.84, dh * 0.86, 30 + i, n=4)
        for s in (0,): b.add(revolve([(0.0, 0.0055), (0.0075, 0.005), (0.010, 0.0)], 12).at(Rx(PI / 2)), "brass", D, T(0, -dd / 2 - 0.0085, dh / 2)); b.add(RING(0.0080, 0.0014, 12), "brass", D, T(0, -dd / 2 - 0.0155, dh / 2 - 0.0070))
        out.append(D @ T(0, 0, 0.0108))
    b.part(); return out

def bangle(b, id, M, on, R=0.029):
    b.part(id, name=["jade bangle", "玉镯"], can=["lift", "break"], sound="china", on=on); a = np.linspace(0, 2 * PI, 33)[:-1]; b.add(tube(np.stack([R * np.cos(a), R * np.sin(a), 0 * a + 0.0048], 1), 0.0048, 10, closed=True), "jade", M); b.part()

def earrings(b, id, M, on):
    b.part(id, name=["pair of earrings", "耳坠"], can=["lift"], sound="metal", on=on)
    for s, a in ((-1, 0.4), (1, 1.1)): m = M @ T(s * 0.017, 0.004 * s, 0.001) @ Rz(a); q = np.linspace(-0.4, 4.6, 12); b.add(tube(np.stack([0.0060 * np.cos(q), 0.0060 * np.sin(q), 0 * q + 0.0012], 1), 0.0008, 5), "silver_old", m); b.add(revolve([(0.0, -0.0062), (0.0030, -0.0045), (0.0042, 0.0), (0.0025, 0.0052), (0.0, 0.0075)], 10).at(Rx(PI / 2)), "jade", m, T(0.0, -0.0145, 0.0042))
    b.part()

def hairpin(b, id, M, on, L=0.140):
    """银簪: plain silver, 14 cm. Its tip is bent into a small hook and scratched."""
    b.part(id, name=["bent hairpin", "弯了尖的银簪"], can=["lift", "search"], sound="metal", on=on); c = along([(-L / 2, 0, 0.0030), (-0.03, 0.0006, 0.0026), (0.02, 0.0, 0.0024), (0.050, 0.0008, 0.0024), (0.0615, 0.0030, 0.0024), (0.0660, 0.0085, 0.0026), (0.0632, 0.0135, 0.0032)], 34); b.add(tube(c, np.interp(np.linspace(0, 1, 34), [0, 0.1, 0.7, 1], [0.0022, 0.0019, 0.0015, 0.0007]), 7), "silver_old", M)
    b.add(revolve([(0.0, -0.0085), (0.0042, -0.0065), (0.0062, 0.0), (0.0045, 0.0060), (0.0024, 0.0085), (0.0, 0.0090)], 12).at(Ry(PI / 2)), "silver_old", M, T(-L / 2 - 0.004, 0, 0.0062)); [b.add(ball(0.0021, seg=7, rings=5), "silver_old", M, T(-L / 2 - 0.004 + 0.0066 * math.cos(a), 0.0066 * math.sin(a), 0.0075)) for a in np.arange(6) * PI / 3]; b.part()

def ribbon(b, id, M, on):
    """Strings for the children's plaits, wound round two fingers."""
    b.part(id, name=["red hair string", "红头绳"], can=["lift"], sound="cloth", on=on); a = np.linspace(0, 2 * PI * 4, 50); r = 0.017 + 0.0016 * np.sin(a * 0.37); b.add(tube(np.stack([r * 1.5 * np.cos(a), r * np.sin(a), 0.0022 + 0.0014 * a / 6.28 * (0.6 + 0.4 * np.sin(a))], 1), 0.0015, 3), "tassel_red", M); b.add(tube(along([(0.025, 0.0, 0.002), (0.045, 0.014, 0.0018), (0.064, 0.004, 0.0018), (0.078, 0.016, 0.0018)], 12), 0.0014, 4), "tassel_red", M); b.part()

def comb(b, id, M, L=0.105, d=0.042, teeth=22, mat="boxwood", metal=False, on=None, hair=0, name=("wooden comb", "木梳"), **about):
    """A comb like a half moon, lying flat. hair: how many long hairs are still caught in it."""
    b.part(id, name=list(name), can=["lift"], sound="metal" if metal else "wood", **(dict(on=on) if on else {}), **about); x = np.linspace(-L / 2, L / 2, 25); top = d * 0.42 + d * 0.58 * np.sqrt(np.clip(1 - (x / (L / 2 + 0.004)) ** 2, 0, 1)); g = extrude([(-L / 2, d * 0.32), (L / 2, d * 0.32), *zip(x[::-1], top[::-1])], 0.0042, 0.0012); A = M @ T(0, 0, 0.0032) @ FLAT; b.add(g, mat, A)
    for i in range(teeth): q = (i + .5) / teeth * L - L / 2; k = 1.9 if i in (0, teeth - 1) else 1.0; b.add(extrude([(q - 0.0011 * k, d * 0.34), (q - 0.0004, 0.001), (q + 0.0004, 0.001), (q + 0.0011 * k, d * 0.34)], 0.0030, 0.0004), mat, A)
    if metal: b.add(OA.scrollwork(L * 0.62, d * 0.26, 3, 0.0011, 4), mat, A, T(0, -0.0024, d * 0.70)); [b.add(ball(0.0019, seg=7, rings=5), mat, A, T(float(q), -0.0022, float(np.interp(q, x, top)) - 0.0035)) for q in np.linspace(-L * 0.42, L * 0.42, 9)]
    r = np.random.default_rng(3)
    for i in range(hair): q = r.uniform(-0.4, 0.4) * L; s = r.choice((-1, 1)); p = along([(q, -d * 0.10, 0.0045), (q + 0.010 * s, d * 0.12, 0.0070), (q + r.normal(0, 0.02), -0.030, 0.0035), (q + s * r.uniform(0.02, 0.05), -0.060, 0.0012), (q + s * r.uniform(0.03, 0.085), -0.052 + r.normal(0, 0.014), 0.0010), (q + s * r.uniform(0.04, 0.115), -0.075 + r.normal(0, 0.020), 0.0010)], 22); p[:, 2] = np.maximum(p[:, 2], 0.0010); b.add(tube(p, 0.00055, 3), "black_hair", M)
    b.part()

def powder_box(b, id, M, R=0.044):
    """A flat china box with face powder; its lid lifts off."""
    b.part(id, name=["powder box", "粉盒"], can=["search"], sound="china", holds=[room_in(M, (0, 0, 0.030), (0.040, 0.040, 0.012))]); g = revolve([(0.0, 0.002), (R * 0.62, 0.0), (R * 0.70, 0.004), (R * 0.97, 0.012), (R, 0.022), (R * 0.985, 0.0255), (R * 0.93, 0.0258), (R * 0.90, 0.018), (R * 0.6, 0.012), (0.0, 0.011)], 36); lay(g, "leaves", g.uv[:, 0] % 1.0001, np.interp(g.v[:, 2], [0.002, 0.0255], [0.05, 0.55])); b.add(g, "lady_china", M, rnd=0.5); q = ball(R * 0.86, R * 0.86, 0.0045, 24, 8); q.v[:, 2] += 0.0012 * np.sin(q.v[:, 0] * 260) * np.cos(q.v[:, 1] * 210); b.add(q, "candle", M, T(0, 0, 0.0145))
    b.part(f"{id}.lid", of=id, name=["powder box", "粉盒"], state="leaf", can=["open"], sound="china", on=id, by_hand=True, slide=r4(M[:3, :3] @ np.array([-0.098, -0.006, -0.0262]))); a = np.linspace(0, 2 * PI, 37)[:-1]; rows = [(R * 0.985, 0.0265), (R * 1.0, 0.030), (R * 0.97, 0.037), (R * 0.80, 0.0415), (R * 0.5, 0.0436), (0.0, 0.0442)]; g = revolve(rows, 36); rr = np.hypot(g.v[:, 0], g.v[:, 1]) / R * 0.5; lay(g, "roundel", 0.5 + rr * np.cos(np.arctan2(g.v[:, 1], g.v[:, 0])), 0.5 + rr * np.sin(np.arctan2(g.v[:, 1], g.v[:, 0]))); b.add(g, "lady_china", M, rnd=0.5); b.add(revolve([(R * 0.985, 0.0265), (R * 0.90, 0.0268), (R * 0.88, 0.034), (0.0, 0.0385)], 30).at(S(1, 1, 1)), "white_china", M); b.part()

def oil_bottle(b, id, M, h=0.092):
    """Hair oil in a small celadon bottle with a wooden stopper."""
    b.part(id, name=["bottle of hair oil", "头油瓶"], can=["lift", "break"], sound="china"); b.add(revolve([(0.0, 0.002), (0.014, 0.0), (0.016, 0.003), (0.026, 0.018), (0.029, 0.034), (0.024, 0.050), (0.0115, 0.062), (0.0085, 0.070), (0.0088, h - 0.012), (0.0115, h - 0.008), (0.0112, h - 0.006), (0.006, h - 0.006)], 28), "celadon", M); b.add(revolve([(0.0055, h - 0.012), (0.0062, h - 0.004), (0.0088, h - 0.001), (0.0085, h + 0.006), (0.004, h + 0.010), (0.0, h + 0.0105)], 14), "tassel_red", M); b.part()


# ------------------------------------------------------------------ drum stool
def drum_stool(b, id, M, h=0.46, R=0.205, r=0.150, wood="rosewood", push=(0.0, -0.34), n=5):
    """绣墩: a stool like a drum, its wall pierced by five cusped openings, a row of nails above and below, a silk cushion on top."""
    b.part(id, name=["drum stool", "绣墩"], state="pose", can=["move", "strike", "search"], sound="wood", slide=r4(M[:3, :3] @ np.array([*push, 0.0])), values={"0": "in front of the mirror", "1": "pushed back"}, holds=[room_in(M, (0, 0, 0.17), (0.17, 0.17, 0.14))]); add = lambda g, *m, mat=wood: b.add(g, mat, M, *m); body = lambda z: r + (R - r) * np.sin(np.clip(z / h, 0, 1) * PI) ** 0.75; z0, z1 = 0.055, h - 0.060; m = 24; th = 0.017
    for k in range(n):
        a0 = 2 * PI * k / n; half = PI / n; t = np.arange(m) * 2 * PI / m; c, s = np.cos(t), np.sin(t); sq = np.maximum(np.abs(c), np.abs(s)); edge = np.stack([c / sq, s / sq], 1); cusp = 0.70 + 0.085 * np.abs(np.cos(t * 4)) ** 0.6; hole = np.stack([cusp * 0.86 * c, cusp * s], 1); rows = []
        for u in (0.0, 0.16, 1.0): p = hole + (edge - hole) * u; th_ = a0 + p[:, 0] * half; z = (z0 + z1) / 2 + p[:, 1] * (z1 - z0) / 2; rr = body(z); rows.append(np.stack([rr * np.cos(th_), rr * np.sin(th_), z], 1))
        inner = []
        for q in rows: rr = np.hypot(q[:, 0], q[:, 1])[:, None]; inner.append(q * np.concatenate([(rr - th) / rr] * 2 + [np.ones_like(rr)], 1))
        P = np.array(rows[::-1] + inner); nr = len(P); i, j = [q.ravel() for q in np.meshgrid(np.arange(nr - 1), np.arange(m), indexing="ij")]; f = lambda a, c_: a * m + c_ % m; Q = np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1); v = P.reshape(-1, 3); g = Geo(v, Q, pc=np.stack([np.arctan2(v[:, 1], v[:, 0]) * R, 0 * v[:, 0], v[:, 2]], 1)); add(g); rim = rows[0]; o = rim * [1.012, 1.012, 1]; add(tube(o, 0.0042, 5, closed=True))
    for lo, hi in ((0.0, z0), (z1, h - 0.012)): z = np.linspace(lo, hi, 5); add(revolve([(body(hi) - th if lo else 0.0, lo), *[(float(body(q)) + (0.006 if 0 < i < 4 else 0.002), q) for i, q in enumerate(z)], (0.0, hi)], 40))
    for z in (0.034, h - 0.036): rr = float(body(z)) + 0.006; [add(ball(0.0072, 0.0072, 0.0050, 6, 4), T(rr * math.cos(a), rr * math.sin(a), z) @ Rz(a) @ Ry(PI / 2)) for a in np.arange(20) * 2 * PI / 20]
    add(revolve([(0.0, h - 0.014), (r * 1.05, h - 0.014), (r * 1.08, h - 0.008), (r * 1.05, h - 0.001), (0.0, h)], 36)); a = np.arange(41) * 2 * PI / 40; g = revolve([(0.0, h), (r * 0.96, h + 0.001), (r * 1.01, h + 0.010), (r * 0.98, h + 0.021), (r * 0.80, h + 0.030), (r * 0.45, h + 0.030), (0.0, h + 0.026)], 36); g.pc = g.v.copy(); g.uv = None; add(g, mat="silk_rust"); add(tube([(r * 1.012 * math.cos(q), r * 1.012 * math.sin(q), h + 0.010) for q in a[:-1]], 0.0036, 5, closed=True), mat="silk_gold"); b.part()


# ------------------------------------------------------------------ the keys
def key(b, M, kind, metal):
    """An old key that hangs by its ring from the origin, in the XZ plane, 9 to 11 cm long. 0: a bent strip for a sliding padlock. 1: an iron key for a door bolt. 2: a key with a round bow, from a shop in the port."""
    add = lambda g, *m: b.add(g, metal, M, *m); add(RING(0.0095, 0.0011, 10, 4), T(0, 0, -0.0085))
    if kind == 0: add(rbox(0.0075, 0.0024, 0.082, 0.0009, 1, "z"), T(0, 0, -0.060)); add(RING(0.0050, 0.0017, 8, 4), T(0, 0, -0.0200)); add(rbox(0.0165, 0.0024, 0.0060, 0.0009, 1, "x"), T(0.0060, 0, -0.1000)); add(rbox(0.0060, 0.0024, 0.0130, 0.0009, 1, "z"), T(0.0115, 0, -0.0935)); add(rbox(0.0105, 0.0030, 0.0055, 0.0010), T(0, 0, -0.030))
    elif kind == 1: add(tube([(0, 0, -0.019), (0, 0, -0.080), (0.0025, 0, -0.092), (0.012, 0, -0.097), (0.026, 0, -0.097)], 0.0026, 6)); add(RING(0.0052, 0.0019, 8, 4), T(0, 0, -0.0205)); [add(tube([(x, 0, -0.097), (x, 0, -0.083)], 0.0021, 6)) for x in (0.0165, 0.0255)]; [add(ball(0.0036, 0.0036, 0.0022, 8, 5), T(0, 0, z)) for z in (-0.032, -0.037)]
    else: add(RING(0.0115, 0.0024, 12, 4).at(S(1.0, 1, 0.82)), T(0, 0, -0.0240)); add(tube([(0, 0, -0.033), (0, 0, -0.096)], 0.0026, 8)); [add(revolve([(0.0026, -0.0022), (0.0044, 0.0), (0.0026, 0.0022)], 8), T(0, 0, z)) for z in (-0.037, -0.0415)]; add(rbox(0.0135, 0.0024, 0.0050, 0.0005), T(0.0080, 0, -0.0920)); add(rbox(0.0110, 0.0024, 0.0045, 0.0005), T(0.0066, 0, -0.0830)); add(rbox(0.0050, 0.0024, 0.0120, 0.0005), T(0.0045, 0, -0.0875))

def key_cupboard(b, id, M, keys, w=0.44, d=0.14, h=0.56, wood="rosewood"):
    """Every key of the house on fifteen hooks, each with its tag; one without. The last hooks are empty and somebody has stuck a note over them. M: the middle of its back on the wall, at its lower edge."""
    t = 0.014; add = lambda g, *m, mat=wood: b.add(g, mat, M, *m); C = T(0, -d / 2, 0); b.part(id, name=["key cupboard", "钥匙柜"], can=["search", "strike"], sound="wood", holds=[room_in(M, (0, -0.095, 0.040), (0.30, 0.05, 0.030))])
    [add(rbox(t, d - 0.024, h, 0.003, 1, "z"), C, T(s * (w - t) / 2, 0.012, h / 2)) for s in (-1, 1)]; [add(rbox(w - 2 * t, d - 0.024, t, 0.003, 1, "x"), C, T(0, 0.012, z)) for z in (t / 2, h - t / 2)]; [add(rbox((w - 2 * t) / 3 - 0.001, 0.008, h - 2 * t, 0.001, 1, "z"), T((i - 1) * (w - 2 * t) / 3, -0.004, h / 2), mat="plank") for i in range(3)]
    add(around(w / 2 - 0.004, d / 2 - 0.004, [(0.0, h - 0.002), (0.010, h + 0.002), (0.014, h + 0.012), (0.006, h + 0.020), (-0.02, h + 0.022)], 0.6), C); add(rbox(w - 0.02, d - 0.02, 0.012, 0.002, 1, "x"), C, T(0, 0, h + 0.012)); add(around(w / 2 - 0.004, d / 2 - 0.004, [(-0.02, -0.016), (0.004, -0.014), (0.010, -0.006), (0.004, 0.002)], 0.6), C); add(rbox(w - 0.02, d - 0.02, 0.010, 0.002, 1, "x"), C, T(0, 0, -0.008))
    rows, cols = 3, 5; X = lambda i: (i - 2) * 0.0790; Z = lambda j: h - 0.066 - j * 0.168; [add(rbox(w - 2 * t - 0.004, 0.012, 0.026, 0.003, 1, "x"), T(0, -0.0135, Z(j) + 0.004), mat="old_boxwood") for j in range(rows)]
    for j in range(rows):
        for i in range(cols): add(tube([(X(i), -0.018, Z(j) + 0.006), (X(i), -0.034, Z(j) + 0.003), (X(i), -0.0405, Z(j) - 0.002), (X(i), -0.0425, Z(j) + 0.006)], 0.0018, 6), mat="brass"); add(revolve([(0.0, 0.0030), (0.0048, 0.0022), (0.0060, 0.0)], 10).at(Rx(PI / 2)), T(X(i), -0.0195, Z(j) + 0.006), mat="brass")
    r = np.random.default_rng(17)
    for n, (k, zh) in enumerate(keys):
        i, j = n % cols, n // cols; en = k.replace("_", " "); H = M @ T(X(i), -0.0395, Z(j) + 0.0005) @ Rz(r.normal(0, 0.10)) @ Ry(r.normal(0, 0.030)); b.part(f"lady.key_{k}", name=[f"key: {en}", f"{zh}钥匙"], can=["lift"], sound="metal", on=id); key(b, H @ T(0, -0.002, 0), (0, 1, 0, 1, 2, 2, 0, 1, 0, 0, 1)[n], ("brass", "key_iron", "bronze_old")[(n * 2 + j) % 3])
        A = H @ T(-0.0105, 0.0075, -0.018) @ Ry(0.05 + r.normal(0, 0.05)); tw, tH = 0.0330, 0.0610; b.add(tube(along([(0.0095, -0.007, 0.0165), (0.004, -0.003, 0.004), (0.0, -0.0025, -0.0115), (-0.003, 0.0005, 0.004), (0.0085, -0.005, 0.0165)], 10), 0.0008, 3), "tassel_red", A); p = [(-tw / 2, -tH), (tw / 2, -tH), (tw / 2, -0.008), (tw / 2 - 0.008, 0), (-tw / 2 + 0.008, 0), (-tw / 2, -0.008)]; g = extrude(p, 0.0034, 0.0001); face = Geo(np.array([(x, -0.0019, z) for x, z in p]) * [0.97, 1, 1] + [0, 0, -0.0006], g=[list(range(6))]); b.add(g, "old_boxwood", A); b.add(lay(face, f"tag_{k}", face.v[:, 0] / tw + 0.5, face.v[:, 2] / tH + 1), "lady_things", A, rnd=0.5)
    n = len(keys); i, j = n % cols, n // cols; H = M @ T(X(i), -0.0405, Z(j) + 0.0005); q = r4(H[:3, 3]); b.part("lady.key_untagged", name=["key without a tag", "没有牌子的钥匙"], state="pose", can=["lift"], sound="metal", on=id, pivot=q, poses={"0": F.pose(), "1": F.pose(M, (0, 1, 0), 0.24), "2": F.pose(M, (0, 1, 0), -0.24)}, values={"0": "still", "1": "swung to one side, as if somebody had just hung it back", "2": "swung to the other side"}, start="0", ms=420)
    key(b, H, 2, "key_iron"); b.part("lady.leave_slip", name=["hurried note", "临行字条"], can=["read"], sound="paper", on=id); x = (X(i + 1) + X(4)) / 2; g = sheet(lambda U, V: ((U - .5) * 0.110, 0.003 * np.sin(U * 5) - 0.012 * np.clip(1 - V * 1.6, 0, 1) ** 2 * (0.4 + U), (V - .5) * 0.090), 6, 6); b.add(lay(g, "leave_slip", g.uv[:, 0], g.uv[:, 1]), "lady_things", M, T(x + 0.022, -0.0475, Z(j) - 0.034) @ Ry(-0.045), rnd=0.5)
    b.part(f"{id}.door", of=id, name=["key cupboard", "钥匙柜"], state="leaf", can=["open", "strike", "mark"], sound="wood", hinge=turn_about(M, (w / 2 - 0.004, -d + 0.004, 0), (0, 0, 1), 1.95)); D = M @ T(-w / 2 + 0.002, -d + 0.002 + 0.020, 0.003) @ T(0, -0.020, 0); F.panelled(b, D, w - 0.004, h - 0.006, wood, "panel_warm", 0.020, middle=False); F.plate_and_ring(b, D @ T(0.029, -0.001, h * 0.50), 0.024, "brass")
    [b.add(revolve([(0.0055, -0.020), (0.0062, -0.016), (0.0062, 0.016), (0.0055, 0.020)], 8), "brass", M, T(w / 2 + 0.001, -d - 0.002, q * h)) for q in (0.16, 0.84)]; spray(b, D @ T(w / 2, 0.0015, h / 2) @ Ry(-PI / 2), h * 0.55, 0.10, 44, n=3); b.part()


# ------------------------------------------------------------------ the book in which she counts them
def small_table(b, id, M, w=0.44, d=0.36, h=0.68, wood="rosewood", name=("small high table", "高几")):
    """A high stand with a shelf below. Returns the height of the shelf."""
    b.part(id, name=list(name), can=["search", "strike", "mark"], sound="wood"); add = lambda g, *m: b.add(g, wood, M, *m); [add(g, T(0, 0, h)) for g in moulded(w, d, 0.026, 0.008)]; hx, hy = w / 2 - 0.034, d / 2 - 0.032
    for sx in (-1, 1):
        for sy in (-1, 1): z = np.array([h - 0.026, 0.54, 0.30, 0.065, 0.028, 0.0]); k = np.array([1, 1, 0.92, 0.88, 1.15, 1.05]) * 0.0175; add(loft(np.stack([0 * z + sx * hx, 0 * z + sy * hy, z], 1), (1, 0, 0), (0, 1, 0), k, k, 8, 0.45))
    for s in (-1, 1): add(F.apron(2 * hx - 0.035, 0.066, 0.026, 0.014), T(0, s * hy, h - 0.027)); add(F.apron(2 * hy - 0.035, 0.066, 0.026, 0.014), T(s * hx, 0, h - 0.027) @ Rz(PI / 2)); add(rbox(2 * hx - 0.030, 0.018, 0.022, 0.004, 1, "x"), T(0, s * hy, 0.232)); add(rbox(0.018, 2 * hy - 0.030, 0.022, 0.004, 1, "y"), T(s * hx, 0, 0.232))
    add(rbox(2 * hx, 2 * hy, 0.012, 0.002, 1, "x"), T(0, 0, 0.246)); b.part(); return 0.252

def count_book(b, id, M, w=0.300, h=0.2105):
    """点名簿: a stitched book, open at the last evening. Two leaves of pages that arch towards the fold."""
    b.part(id, name=["the lady's counting book", "点名簿"], can=["read", "lift"], sound="paper"); b.add(rbox(w + 0.010, h + 0.008, 0.003, 0.001, 1, "x"), "silk_night", M, T(0, 0, 0.0016)); H = 0.013
    def z(x): u = np.clip(np.abs(x) / (w / 2), 0, 1); return 0.0032 + H * np.clip(1 - (1 - np.clip(u / 0.16, 0, 1)) ** 2, 0, 1) ** 0.5 * (1 - 0.34 * u ** 2)
    x = np.r_[np.linspace(-1, -0.16, 7), -0.09, -0.04, -0.012, 0.0]; x = np.r_[x, -x[-2::-1]] * w / 2
    X, Y = np.meshgrid(x, np.linspace(-h / 2, h / 2, 5), indexing="ij"); P = np.stack([X, Y, z(X) + 0.0005 * np.sin(Y * 40 + X * 12)], -1); g = F._grid(P); lay(g, "book", P[..., 0].ravel() / w + 0.5, P[..., 1].ravel() / h + 0.5); a = g.v[g.q[0]]; g.q = g.q if np.cross(a[1] - a[0], a[2] - a[0])[2] > 0 else g.q[:, ::-1]; b.add(g, "lady_things", M, rnd=0.5)
    for s in (-1, 1): L = [(q, float(zz)) for q, zz in zip(x, z(x) - 0.0002)]; b.add(extrude([(-w / 2, 0.0030), (w / 2, 0.0030), *[(q, max(zz, 0.0034)) for q, zz in L[::-1]]], 0.0006, 0.0001), "leaf_paper", M, T(0, s * h / 2, 0)); b.add(rbox(0.0006, h, float(z(np.array([w / 2]))[0]) - 0.0032, 0.0001), "leaf_paper", M, T(s * w / 2, 0, (float(z(np.array([w / 2]))[0]) + 0.0030) / 2))
    b.part()

def brush(b, id, M, L=0.205, on=None):
    b.part(id, name=["writing brush", "毛笔"], can=["lift"], sound="wood", **(dict(on=on) if on else {})); add = lambda g, mat: b.add(g, mat, M, Ry(PI / 2)); add(tube([(0, 0, -L / 2), (0, 0, L * 0.30)], 0.0040, 9), "boxwood"); add(revolve([(0.0043, L * 0.295), (0.0052, L * 0.31), (0.0050, L * 0.345)], 10), "night_lacquer"); add(revolve([(0.0046, L * 0.34), (0.0052, L * 0.38), (0.0036, L * 0.445), (0.0, L * 0.505)], 10), "cinnabar"); add(revolve([(0.0, -L / 2 - 0.004), (0.0045, -L / 2 - 0.002), (0.0045, -L / 2 + 0.006)], 9), "white_china"); b.part()

def cinnabar_dish(b, id, M, on=None):
    """The dish with red ink, dried up and cracked."""
    b.part(id, name=["dish of red ink", "朱砂碟"], can=["lift", "break"], sound="china", **(dict(on=on) if on else {})); b.add(revolve([(0.0, 0.002), (0.018, 0.0), (0.020, 0.003), (0.034, 0.012), (0.036, 0.016), (0.034, 0.0165), (0.020, 0.0070), (0.0, 0.0058)], 26), "white_china", M); b.add(revolve([(0.0215, 0.0083), (0.014, 0.0080), (0.0, 0.0078)], 22), "cinnabar", M); b.part()


# ------------------------------------------------------------------ the shrine
def shrine_table(b, id, M, w=1.04, d=0.34, h=0.76, wood="rosewood"):
    """香案: a narrow table with turned-up ends."""
    b.part(id, name=["shrine shelf", "香案"], can=["search", "strike", "mark"], sound="wood"); add = lambda g, *m: b.add(g, wood, M, *m); [add(g, T(0, 0, h)) for g in moulded(w, d, 0.030, 0.008)]; hx, hy = w / 2 - 0.105, d / 2 - 0.040
    for s in (-1, 1): add(extrude([(0, -0.004), (0.026, -0.004), (0.034, 0.010), (0.033, 0.024), (0.022, 0.034), (0.013, 0.030), (0.018, 0.020), (0.008, 0.006)], d - 0.006, 0.003), T(s * (w / 2 - 0.026), 0, h) @ S(s, 1, 1))
    for sx in (-1, 1):
        for sy in (-1, 1): z = np.array([h - 0.030, 0.62, 0.30, 0.06, 0.0]); k = np.array([1, 0.96, 0.96, 1.0, 1.12]) * 0.0215; add(loft(np.stack([sx * (hx + 0.020 * (1 - z / h)), 0 * z + sy * hy, z], 1), (1, 0, 0), (0, 1, 0), k, k, 10, 0.5))
        add(rbox(0.020, 2 * hy, 0.030, 0.005, 1, "y"), T(sx * (hx + 0.012), 0, 0.30)); add(rbox(0.020, 2 * hy, 0.030, 0.005, 1, "y"), T(sx * (hx + 0.006), 0, 0.62)); c = OA.scrollwork(2 * hy - 0.05, 0.20, 2, 0.007, 5); add(c, T(sx * (hx + 0.010), 0, 0.46) @ Rz(PI / 2))
    for sy in (-1, 1): add(F.apron(2 * hx - 0.04, 0.080, 0.028, 0.018), T(0, sy * hy, h - 0.032)); [add(F.brace(0.105, 0.075, 0.018, False), T(s * (hx - 0.020), sy * hy, h - 0.050) @ S(-s, 1, 1)) for s in (-1, 1)]; [add(F.brace(0.085, 0.070, 0.018, False), T(s * (hx + 0.022), sy * hy, h - 0.030) @ S(s, 1, 1)) for s in (-1, 1)]
    add(OA.scrollwork(0.46, 0.036, 5, 0.0045, 4), T(0, -hy - 0.010, h - 0.058)); b.part()

def pewter_stick(b, id, candle, M, h=0.150):
    """锡烛台: bell foot, a wide pan half way up, and the stump of a red candle on its pricket."""
    b.part(id, name=["pewter candlestick", "锡烛台"], can=["lift", "strike"], sound="metal"); b.add(revolve([(0.0, 0.004), (0.040, 0.0), (0.043, 0.004), (0.038, 0.014), (0.024, 0.030), (0.012, 0.046), (0.0095, 0.060), (0.015, 0.066), (0.046, 0.070), (0.050, 0.076), (0.047, 0.076), (0.014, 0.073), (0.0085, 0.082), (0.013, 0.094), (0.0085, 0.108), (0.0080, h - 0.022), (0.014, h - 0.014), (0.028, h - 0.008), (0.031, h), (0.028, h - 0.001), (0.0, h - 0.006)], 24), "silver_old", M); F.candle(b, candle, M @ T(0, 0, h - 0.006), 0.055, 0.0125, name=("candle of the shrine", "佛前蜡烛"), on=id)

def guanyin(h=0.0011):
    """A sitting Guanyin 24 cm high, hands laid together, a hood over the hair. Shaped as a solid that is cut where its field is zero, so that the folds run into each other like clay. Returns points and triangles, looking along -Y."""
    from skimage.measure import marching_cubes
    ax = [np.arange(-0.068, 0.0685, h), np.arange(-0.060, 0.0545, h), np.arange(-0.004, 0.246, h)]; X, Y, Z = (q.astype(np.float32) for q in np.meshgrid(*ax, indexing="ij", copy=False)); up = lambda a, c, z: np.clip((z - a) / (c - a), 0, 1)
    ell = lambda c, r: (np.sqrt(((X - c[0]) / r[0]) ** 2 + ((Y - c[1]) / r[1]) ** 2 + ((Z - c[2]) / r[2]) ** 2) - 1) * min(r)
    def mix(a, c, k): q = np.maximum(k - np.abs(a - c), 0) / k; return np.minimum(a, c) - q * q * k * 0.25
    less = lambda a, c, k: -mix(-a, c, k); both = lambda f: np.minimum(f(-1), f(1))
    def cap(a, c, ra, rb): a, c = np.array(a, np.float32), np.array(c, np.float32); d = c - a; t = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d), 0, 1); return np.sqrt((X - a[0] - t * d[0]) ** 2 + (Y - a[1] - t * d[1]) ** 2 + (Z - a[2] - t * d[2]) ** 2) - (ra + (rb - ra) * t)
    a = np.arctan2(Y, X); legs = mix(both(lambda s: cap((s * 0.040, -0.012, 0.046), (s * -0.004, -0.030, 0.042), 0.0165, 0.0150)), ell((0, 0.006, 0.044), (0.047, 0.036, 0.022)), 0.014); hem = ell((0, -0.012, 0.030), (0.053, 0.034, 0.013)) + 0.0016 * np.sin(X * 330) * up(-0.02, -0.035, Y); body = mix(cap((0, 0.008, 0.050), (0, 0.006, 0.140), 0.0300, 0.0215), ell((0, 0.006, 0.143), (0.0365, 0.0195, 0.0185)), 0.016)
    arms = both(lambda s: mix(cap((s * 0.0325, 0.003, 0.139), (s * 0.0385, -0.014, 0.098), 0.0115, 0.0130), cap((s * 0.0385, -0.014, 0.098), (s * 0.0085, -0.034, 0.104), 0.0130, 0.0085), 0.006)); sleeves = both(lambda s: cap((s * 0.027, -0.027, 0.096), (s * 0.041, -0.026, 0.052), 0.0105, 0.0135)) + 0.0011 * np.sin(X * 420 + Z * 60) * up(0.095, 0.075, Z)
    drape_ = np.sin(a * 9 + Z * 85) * 0.0010 + 0.0012 * np.sin(Z * 190 - 26 * np.abs(X)) * up(0.030, 0.012, np.abs(X)) * up(0.0, -0.02, Y) * up(0.062, 0.080, Z); figure = mix(mix(mix(legs, hem, 0.006), body, 0.022) + drape_ * up(0.150, 0.130, Z), ell((0, -0.014, 0.100), (0.027, 0.0185, 0.042)), 0.012); figure = mix(mix(figure, arms, 0.0045), sleeves, 0.0060); palms = ell((0, -0.0425, 0.1135), (0.0052, 0.0068, 0.0165)); figure = mix(figure, palms, 0.0016)
    hood = mix(ell((0, 0.007, 0.187), (0.0230, 0.0235, 0.0280)), cap((0, 0.011, 0.186), (0, 0.013, 0.142), 0.0205, 0.0300), 0.014) + 0.0008 * np.sin(np.arctan2(X, Y - 0.004) * 10 + Z * 40); hood = mix(hood, ell((0, 0.006, 0.217), (0.0105, 0.0110, 0.0140)), 0.010); hood = less(hood, mix(ell((0, -0.026, 0.181), (0.0165, 0.0300, 0.0215)), cap((0, -0.022, 0.165), (0, -0.024, 0.142), 0.0135, 0.0180), 0.010), 0.0025); figure = mix(figure, hood, 0.005)
    face = mix(ell((0, -0.0050, 0.1820), (0.0140, 0.0152, 0.0165)), ell((0, -0.0080, 0.1730), (0.0118, 0.0114, 0.0112)), 0.008); face = mix(face, cap((0, 0.000, 0.168), (0, 0.002, 0.145), 0.0074, 0.0090), 0.004); face = less(face, both(lambda s: ell((s * 0.0062, -0.0222, 0.1814), (0.0052, 0.0034, 0.0022))), 0.0036); face = mix(face, both(lambda s: ell((s * 0.0058, -0.0165, 0.1806), (0.0040, 0.0022, 0.0014))), 0.0008); face = mix(face, cap((0, -0.0186, 0.1850), (0, -0.0212, 0.1762), 0.0010, 0.0019), 0.0022); face = mix(face, both(lambda s: ell((s * 0.0015, -0.0186, 0.1712), (0.0024, 0.0017, 0.0011))), 0.0009); face = less(face, ell((0, -0.0208, 0.1700), (0.0040, 0.0012, 0.0005)), 0.0006)
    hair = ell((0, 0.0000, 0.1905), (0.0155, 0.0170, 0.0140)) + 0.0005 * np.sin(X * 1300); face = np.minimum(face, np.maximum(hair, 0.1905 - 0.30 * np.abs(X) * 1.6 - Z + 0.0015)); face = mix(face, both(lambda s: ell((s * 0.0138, -0.0010, 0.1755), (0.0020, 0.0032, 0.0075))), 0.0012); figure = mix(figure, face, 0.0012); figure = mix(figure, both(lambda s: mix(cap((s * 0.0225, 0.0020, 0.1640), (s * 0.0165, -0.0170, 0.1440), 0.0050, 0.0044), cap((s * 0.0165, -0.0170, 0.1440), (s * -0.0090, -0.0305, 0.1080), 0.0044, 0.0046), 0.006)), 0.0050)
    t = np.arctan2(Y - 0.002, X); rr = np.sqrt(X ** 2 + (Y * 1.18 - 0.002) ** 2); seat = np.maximum(rr - (0.0505 + 0.0050 * np.abs(np.sin(t * 7)) * up(0.004, 0.018, Z) + 0.0065 * np.sin(np.clip(Z / 0.026, 0, 1) * PI)), np.maximum(-Z, Z - 0.024)); figure = mix(figure, seat, 0.0025)
    v, f, _, _ = marching_cubes(figure, 0.0, spacing=(h, h, h)); v = v + [q[0] for q in ax]; v[:, 2] = np.maximum(v[:, 2], 0); c = v[f]; return v, (f if (np.cross(c[:, 1] - c[:, 0], c[:, 2] - c[:, 0]) * (c.mean(1) - v.mean(0))).sum() > 0 else f[:, ::-1])

def goddess(b, id, M):
    """白瓷观音 on a black stand. Somebody has turned her to face the wall."""
    b.part(id, name=["white china Guanyin", "白瓷观音"], state="pose", can=["move", "lift", "search"], sound="china", hinge=turn_about(M, (0, 0, 0), (0, 0, 1), PI * 0.94), values={"0": "turned to face the wall", "1": "looking into the room"}, start="0"); b.add(revolve([(0.0, 0.0), (0.068, 0.0), (0.071, 0.006), (0.064, 0.013), (0.067, 0.020), (0.0, 0.021)], 30), "night_lacquer", M); v, f = guanyin(); b.add(Geo(v, t=f), "white_china", M, T(0, 0, 0.021) @ Rz(PI)); b.part()

def burner(b, id, M):
    """A bronze tripod full of ash with three sticks that went out at different heights."""
    b.part(id, name=["incense burner", "香炉"], can=["search", "lift"], sound="metal", holds=[room_in(M, (0, 0, 0.075), (0.05, 0.05, 0.012))], buried=True); add = lambda g, *m, mat="bronze_old": b.add(g, mat, M, *m); add(revolve([(0.0, 0.030), (0.030, 0.031), (0.052, 0.042), (0.060, 0.058), (0.055, 0.074), (0.046, 0.082), (0.047, 0.088), (0.055, 0.094), (0.0565, 0.099), (0.052, 0.100), (0.044, 0.090), (0.042, 0.078)], 34))
    for k in range(3): a = -PI / 2 + k * 2 * PI / 3; c, s = math.cos(a), math.sin(a); add(loft(along([(0.040 * c, 0.040 * s, 0.050), (0.047 * c, 0.047 * s, 0.028), (0.043 * c, 0.043 * s, 0.010), (0.046 * c, 0.046 * s, 0.0)], 7), (-s, c, 0), (c, s, 0), (.013, .012, .010, .008, .0065, .0065, .0085), (.012, .012, .010, .008, .0065, .0065, .0085), 8, 0.9))
    for s in (-1, 1): add(tube(along([(s * 0.050, 0, 0.092), (s * 0.066, 0, 0.100), (s * 0.068, 0, 0.124), (s * 0.060, 0, 0.130), (s * 0.052, 0, 0.122), (s * 0.051, 0, 0.097)], 14), 0.0044, 6, squash=1.5))
    g = revolve([(0.0445, 0.086), (0.036, 0.089), (0.020, 0.092), (0.0, 0.0935)], 26); g.v[:, 2] += 0.0016 * np.sin(g.v[:, 0] * 210) * np.cos(g.v[:, 1] * 170); add(g, mat="ash"); [add(rbox(0.0024, 0.0100, 0.0014, 0.0005), T(0.016 * math.cos(a), 0.016 * math.sin(a), 0.0935) @ Rz(a * 1.7), mat="ash") for a in (0.4, 2.2, 4.4)]
    b.part("lady.incense", name=["three sticks of incense", "三炷香"], can=["light"], sound="wood", on=id, light=dict(at=r4((M @ [0, 0, 0.17, 1])[:3]), strength=0.012, glow=1.0))
    for x, y, L, lx in ((-0.012, 0.002, 0.075, -0.05), (0.001, -0.004, 0.032, 0.02), (0.013, 0.003, 0.058, 0.06)): b.add(tube([(x, y, 0.088), (x + lx * 0.5 * L, y, 0.092 + L * 0.5), (x + lx * L, y, 0.092 + L)], 0.0013, 5), "incense", M); b.add(tube([(x + lx * L, y, 0.092 + L), (x + lx * (L + 0.006), y, 0.098 + L)], 0.0015, 5), "ember", M)
    b.part()

def tray(b, id, M, w=0.27, d=0.175):
    """A red lacquer tray with two tea cups: one drunk, one still full."""
    b.part(id, name=["lacquer tray", "漆盘"], can=["lift", "search"], sound="wood"); add = lambda g, *m, mat="red_lacquer": b.add(g, mat, M, *m); add(rbox(w - 0.012, d - 0.012, 0.007, 0.002, 1, "x"), T(0, 0, 0.0085)); add(around(w / 2 - 0.007, d / 2 - 0.007, [(-0.012, 0.0), (0.0, 0.001), (0.006, 0.010), (0.009, 0.022), (0.006, 0.0235), (0.002, 0.012), (-0.004, 0.0115)], 0.4)); b.part(); z = 0.012
    for i, (x, y, full) in enumerate(((-0.058, 0.012, False), (0.060, -0.010, True))):
        A = M @ T(x, y, z) @ Rz(0.4 + i); b.part(f"lady.cup{i + 1}", name=["tea cup", "茶杯"], can=["lift", "break"], sound="china", on=id, shown=["whole"]); prof = [(0.0, 0.004), (0.0165, 0.004), (0.0175, 0.0), (0.0195, 0.0005), (0.0205, 0.006), (0.031, 0.022), (0.0375, 0.045), (0.0400, 0.054), (0.0390, 0.0545), (0.0360, 0.045), (0.0290, 0.0235), (0.0180, 0.0095), (0.0, 0.0085)]; g = revolve(prof, 36); outer = g.uv[:, 1] < 0.092; lay(g, "leaves", (g.uv[:, 0] * 1.0) % 1.0001, np.where(outer, np.interp(g.v[:, 2], [0.004, 0.054], [0.0, 1.0]), 0.02)); b.add(g, "lady_china", A, rnd=0.5)
        if full: b.add(revolve([(0.0370, 0.0465), (0.0, 0.0465)], 32), "tea", A); [b.add(rbox(0.007, 0.0022, 0.0008, 0.0003), "seeds", A, T(0.012 * math.cos(q), 0.014 * math.sin(q), 0.0469) @ Rz(q * 2)) for q in (0.3, 1.9, 3.4)]
        else: b.add(revolve([(0.0190, 0.0112), (0.013, 0.0106), (0.0, 0.0104)], 24), "tea", A); b.add(revolve([(0.02330, 0.0160), (0.02420, 0.0174)], 28).at(S(0.985, 0.985, 1)), "seeds", A)
        b.part(f"lady.cup{i + 1}.broken", of=f"lady.cup{i + 1}", name=["shards", "碎瓷"], state="whole", can=["break"], sound="china", shown=["broken"], hidden=True, on=id); [b.add(q, "white_china", A, T(0, 0, 0.0005)) for q in kit.shards([(0.0, 0.004), (0.0195, 0.002), (0.031, 0.022), (0.040, 0.054)], 6, 40 + i, 0.003, 0.0, 0.028)]
    b.part()

def offering(b, id, M):
    """A dish with three peaches that nobody has changed: they have dried to leather."""
    b.part(id, name=["dish with dried peaches", "供果"], can=["lift", "search"], sound="china"); g = revolve([(0.0, 0.003), (0.026, 0.003), (0.028, 0.0), (0.032, 0.001), (0.034, 0.007), (0.060, 0.016), (0.066, 0.022), (0.064, 0.0235), (0.050, 0.0170), (0.030, 0.0105), (0.0, 0.0095)], 34); b.add(g, "white_china", M); r = np.random.default_rng(8)
    for x, y, a in ((-0.021, -0.010, 0.2), (0.021, -0.012, 2.0), (0.001, 0.022, 4.0)):
        q = ball(0.0225, 0.0225, 0.0195, 20, 14); t = np.arctan2(q.v[:, 1], q.v[:, 0]); z = q.v[:, 2] / 0.0195; k = 1 - 0.10 * np.abs(np.sin(t * 5 + 1.5 * z + a)) * (1 - z * z) - 0.06 * np.abs(np.sin(t * 11 - 3 * z)) * (1 - z * z) - 0.16 * np.exp(-((t - 1) / 0.25) ** 2) * (1 - z * z); q.v[:, :2] *= k[:, None]; q.v[:, 2] += 0.004 * np.exp(-(np.hypot(q.v[:, 0], q.v[:, 1]) / 0.007) ** 2) * (z > 0); q.pc = q.v.copy(); q.uv = None; b.add(q, "dried_fruit", M, T(x, y, 0.0270) @ Rz(a) @ Rx(0.5 * math.sin(a)))
    b.part()

VASE = [(0.0, 0.004), (0.030, 0.004), (0.031, 0.0), (0.036, 0.001), (0.0375, 0.008), (0.046, 0.030), (0.0575, 0.070), (0.0600, 0.098), (0.0520, 0.128), (0.0330, 0.152), (0.0240, 0.168), (0.0215, 0.190), (0.0235, 0.208), (0.0315, 0.222), (0.0345, 0.2255), (0.0325, 0.2265), (0.0215, 0.208), (0.0185, 0.190), (0.0200, 0.170)]
def vase(b, id, M):
    """Blue and white, with a twig of plum in it that was cut in blossom and has been dead for a long time."""
    b.part(id, name=["blue and white vase", "青花瓶"], can=["lift", "break", "search"], sound="china", shown=["whole"], holds=[room_in(M, (0, 0, 0.085), (0.045, 0.045, 0.045))], buried=True); g = revolve(VASE, 40); lay(g, "lotus", g.uv[:, 0] % 1.0001, np.interp(g.uv[:, 1], [0.030, 0.33], [0.0, 1.0])); b.add(g, "lady_china", M, rnd=0.5); r = np.random.default_rng(4)
    for k, (dx, dy, L) in enumerate(((-0.10, -0.02, 0.38), (0.055, -0.045, 0.27), (0.0, 0.015, 0.20))):
        c = along([(0.0, 0.0, 0.15), (dx * 0.12, dy * 0.12, 0.225), (dx * 0.42 + 0.012, dy * 0.4, 0.225 + L * 0.35), (dx * 0.62 - 0.012, dy * 0.7, 0.225 + L * 0.68), (dx, dy, 0.225 + L)], 14); b.add(tube(c, np.linspace(0.0044, 0.0014, 14), 6), "fire_wood", M)
        for i in range(4, 13, 2): a = r.uniform(0, 6.28); l = r.uniform(0.035, 0.085); e = c[i] + [l * 0.55 * math.cos(a), l * 0.40 * math.sin(a), l * 0.75]; b.add(tube([c[i], (c[i] + e) / 2 + [0.003, 0, -0.002], e], [0.0017, 0.0013, 0.0009], 5), "fire_wood", M); [b.add(ball(0.0036, 0.0036, 0.0044, 7, 5), "dried_fruit", M, T(*(c[i] + (e - c[i]) * u + r.normal(0, 0.0015, 3)))) for u in (0.6, 1.0)]
    b.part(f"{id}.broken", of=id, name=["shards", "碎瓷"], state="whole", can=["break"], sound="china", shown=["broken"], hidden=True)
    for i, q in enumerate(kit.shards(VASE[2:15], 10, 21, 0.0035, 0.0, 0.055)): lay(q, "lotus", (q.uv[:, 0] * 1.0) % 1.0001, q.uv[:, 1]); b.add(q, "lady_china", M, rnd=0.05 * i)
    b.part()

def petals(b, id, M, n=9, seed=2):
    """What has fallen from the twig."""
    r = np.random.default_rng(seed); b.part(id, name=["fallen petals", "落花"], can=[], sound="paper")
    for i in range(n): g = sheet(lambda U, V: ((U - .5) * 0.0085, (V - .5) * 0.0085 * (1 - 0.5 * np.abs(U - .5)), 0.0016 * ((U - .5) ** 2 + (V - .5) ** 2) * 4 + 0.0004), 2, 2); g.uv = None; b.add(g, "dried_fruit", M, T(*r.normal(0, (0.050, 0.030)), 0.0004) @ Rz(r.uniform(0, 6)))
    b.part()

def hung_scroll(b, id, M, w=0.30, h=1.00, covers=None):
    """The scroll over the shrine, on its nail; `1`: rolled up to its middle, so that the wall behind it shows. M: the nail, on the wall."""
    said = {"0": "hangs down", "1": "rolled up"}; mw = w + 0.075; y = -0.018; top = -0.085
    for k in "01":
        b.part(f"{id}.{k}", of=id, name=["scroll: Namo Guanyin", "观音字轴"], state="pose", can=["move", "read"] if k == "0" else ["move"], sound="paper", shown=[k], values=said, start="0", **(dict(hidden=True) if k == "1" else {}), **(dict(covers=covers) if covers else {})); add = lambda g, mat, *m: b.add(g, mat, M, *m); end = top - (0.075 + h + 0.060) if k == "0" else top - 0.300
        add(tube([(-mw / 2 + 0.015, y, top), (mw / 2 - 0.015, y, top)], 0.0085, 10), "redwood"); [add(tube([(s * (mw / 2 - 0.05), y, top + 0.006), (0, -0.010, 0.0)], 0.0014, 4), "tassel_red") for s in (-1, 1)]; add(tube([(0, 0.0, 0.002), (0, -0.022, -0.002)], 0.0026, 6), "key_iron")
        v1 = top - 0.075; v0 = v1 - h; e = mw / 2; U = np.r_[-e, -(e + w / 2) / 2, np.linspace(-w / 2, w / 2, 7), (e + w / 2) / 2, e]; Z = np.r_[np.linspace(top, v1, 3)[:-1], np.linspace(v1, max(v0, end + 0.004), 13 if k == "0" else 4), np.linspace(v0, end, 3)[1:]] if k == "0" else np.r_[np.linspace(top, v1, 3)[:-1], np.linspace(v1, end + 0.004, 5)]; X, V = np.meshgrid(U, Z, indexing="ij"); q = (V - end) / (top - end); u = X / mw + 0.5; P = np.stack([X, y - 0.003 - 0.0045 * np.sin(q * 7 + 1) * np.sin(u * 3.1) - 0.010 * (1 - q) * (2 * u - 1) ** 2, V], -1); inside = (np.abs(X[:-1, :-1] + X[1:, :-1]) / 2 < w / 2) & (V[:-1, :-1] <= v1 + 1e-6) & (V[:-1, 1:] >= v0 - 1e-6)
        add(F._grid(P, ~inside), "silk_dusk"); g = F._grid(P, inside); b.add(lay(g, "scroll", g.v[:, 0] / w + 0.5, 1 - (v1 - g.v[:, 2]) / h), "lady_things", M, rnd=0.5)
        if k == "0": add(tube([(-mw / 2 - 0.018, y - 0.004, end), (mw / 2 + 0.018, y - 0.004, end)], 0.0125, 12), "redwood"); [add(revolve([(0.0, 0.0), (0.0135, 0.0), (0.0155, 0.008), (0.0135, 0.016), (0.0, 0.018)], 14), "white_china", T(s * (mw / 2 + 0.014), y - 0.004, end) @ Ry(s * PI / 2)) for s in (-1, 1)]
        else: a = np.linspace(0, 2 * PI * 3.2, 60); rr = 0.013 + 0.0014 * a / 1.0 * 0.9; P = np.stack([np.stack([0 * a + x, y - 0.018 + rr * np.cos(a), end - 0.004 + rr * np.sin(a)], 1) for x in (-mw / 2, -mw / 4, 0, mw / 4, mw / 2)]); q = F._grid(P); q.pc = np.stack([P[..., 0].ravel(), 0 * P[..., 0].ravel(), np.tile(a * 0.02, 5)], 1); add(q, "leaf_paper"); add(tube([(-mw / 2 - 0.018, y - 0.018, end - 0.004), (mw / 2 + 0.018, y - 0.018, end - 0.004)], 0.0120, 12), "redwood"); [add(tube([(x, y + 0.004, top - 0.03), (x, y - 0.030, end + 0.026), (x, y - 0.052, end), (x, y - 0.018, end - 0.036), (x, y + 0.004, end - 0.004)], 0.0016, 4), "tassel_red") for x in (-0.10, 0.10)]
    b.part()

_wall = {}
def on_wall(b, M, key, w, h, mat="lady_marks", lift=0.0022, wall="room_lady", cell=0.045):
    """Scratches in the plaster: the sheet follows the uneven wall behind it. M: its middle on the wall, looking along -Y."""
    import bpy
    from mathutils import Vector
    from mathutils.bvhtree import BVHTree
    if wall not in _wall: o = bpy.data.objects[wall]; _wall[wall] = BVHTree.FromPolygons([o.matrix_world @ v.co for v in o.data.vertices], [p.vertices for p in o.data.polygons])
    g = sheet(lambda U, V: ((U - .5) * w, 0 * U, (V - .5) * h), max(2, round(w / cell)), max(2, round(h / cell))); lay(g, key, g.uv[:, 0], g.uv[:, 1]); d = Vector(M[:3, 1])
    for i, v in enumerate(g.v): q = _wall[wall].ray_cast(Vector((M @ [v[0], -0.10, v[2], 1])[:3]), d, 0.25)[3]; g.v[i, 1] = (q - 0.10 if q is not None else 0.0) - lift
    b.add(g, mat, M, rnd=0.5)


# ------------------------------------------------------------------ clothes
def robes(b, id, M, w, d, seed=3):
    """Winter clothes for the whole family, folded, with a bag of camphor. M: on the floor of the chest. Returns how high the left pile lies, and the higher of the two."""
    b.part(id, name=["folded winter clothes", "叠好的冬衣"], can=["search"], sound="cloth", on="lady.chest"); r = np.random.default_rng(seed); top = 0; tops = []
    for i, (x, W, L) in enumerate(((-0.235, 0.36, ["silk_night", "quilt_blue", "silk_rust"]), (0.195, 0.44, ["linen_grey", "silk_plum", "quilt_green"]))):
        z = 0.0
        for j, c in enumerate(L):
            h = r.uniform(0.036, 0.044); g = rbox(W, d - 0.03, h, 0.45 * h, 3, "x"); f = F.creases(seed + i * 5 + j, 5, 0.26); g.v[:, 2] += 0.0045 * f(g.v[:, 0], g.v[:, 1]) * (g.v[:, 2] > 0); g.v[:, 1] += 0.006 * f(g.v[:, 0] + 3, g.v[:, 2] * 4); b.add(g, c, M, T(x + r.normal(0, 0.004), r.normal(0, 0.004), z + h / 2) @ Rz(r.normal(0, 0.012)), rnd=0.3 + 0.2 * j); z += h * 0.95
        # the uppermost one shows its collar, its slanting front and its knots
        e = "silk_night" if i else "silk_gold"; t = z + 0.0040; A = M @ T(x, 0, t); b.add(tube(along([(-0.050, d * 0.40, 0.004), (0.0, d * 0.32, 0.007), (0.050, d * 0.40, 0.004)], 9), 0.0085, 6, squash=1.4), e, A); b.add(tube(along([(0.004, d * 0.32, 0.0025), (0.050, d * 0.18, 0.0030), (W * 0.36, d * 0.08, 0.0020), (W * 0.42, -d * 0.36, 0.0005)], 14), 0.0085, 5, squash=0.35), e, A); [b.add(tube([(q[0] - 0.016, q[1], 0.0045), (q[0], q[1], 0.0065), (q[0] + 0.014, q[1] - 0.003, 0.0045)], [0.0018, 0.0034, 0.0018], 5), "silk_gold" if i else "silk_night", A) for q in ((0.055, d * 0.17), (W * 0.33, d * 0.095), (W * 0.40, -d * 0.12))]; top = max(top, z); tops.append(z)
    b.add(ball(0.030, 0.024, 0.017, 14, 9), "linen", M, T(-0.03, -d * 0.26, top + 0.018)); b.add(tube(along([(-0.004, -d * 0.26 + 0.020, top + 0.026), (0.006, -d * 0.26 + 0.032, top + 0.028), (0.014, -d * 0.26 + 0.045, top + 0.018)], 7), [0.004, 0.0055, 0.008, 0.010, 0.010, 0.009, 0.007], 7, squash=0.5), "linen", M, T(-0.03, 0, 0)); b.part(); return tops[0], top

def slip(b, id, M, key, w, h, name, curl=0.006, can=("read", "lift"), **about):
    """A small written paper lying on something, face up."""
    b.part(id, name=list(name), can=list(can), sound="paper", **about); g = sheet(lambda U, V: ((U - .5) * w, (V - .5) * h, 0.0012 + curl * (np.abs(U - .5) * 2) ** 3 * (0.3 + 0.7 * V) + 0.0010 * np.sin(U * 6) * np.sin(V * 5)), 8, 6); b.add(lay(g, key, g.uv[:, 0], g.uv[:, 1]), "lady_things", M, rnd=0.5); b.part()


# ------------------------------------------------------------------ the folding screen
SCREEN_W, SCREEN_H, SCREEN_ZIG = 0.415, 1.72, 0.40                  # one panel, and how far each turns against the line of the screen
def screen_panels():
    """Frames of the three panels, from the end that stands still: origin at the lower left corner of each, +X along it."""
    out = []; p = np.array([0.0, 0.0])
    for i in range(3): a = SCREEN_ZIG * (1 if i % 2 == 0 else -1); out.append(T(*p, 0) @ Rz(a)); p = p + (SCREEN_W + 0.004) * np.array([math.cos(a), math.sin(a)])
    return out, p

def folding_screen(b, id, M, turn=PI / 2, wood="rosewood"):
    """Three panels of painted silk. It hides whoever stands behind it, and it swings round its first end as one piece. M: that end, +X along the screen, its painted side towards -Y."""
    P, end = screen_panels(); w, h = SCREEN_W, SCREEN_H; p = 0.030; z0, z1 = 0.62, 1.60; b.part(id, name=["folding screen", "折屏"], state="pose", can=["move", "search", "strike", "mark"], sound="wood", hinge=turn_about(M, (0, 0, 0), (0, 0, 1), turn), values={"0": "closes off the corner", "1": "swung round to the window"}, holds=[room_in(M, (0.62, 0.62, 0.86), (0.56, 0.44, 1.50))], fits_a_person=True)
    for i, A in enumerate(P):
        A = M @ A; add = lambda g, *m, mat=wood: b.add(g, mat, A, *m); [add(hewn(p, 0.026, h - 0.012 * (i % 2), 0.006, 0.0005, 0.0008, step=0.5, chips=1, checks=1, grain="z"), T(x, 0, h / 2)) for x in (p / 2, w - p / 2)]; [add(rbox(w - 2 * p + 0.004, 0.022, q, 0.004, 1, "x"), T(w / 2, 0, z)) for z, q in ((0.115, 0.030), (0.345, 0.024), (z0 - 0.014, 0.028), (z1 + 0.012, 0.024), (h - 0.022, 0.030))]; add(F.apron(w - 2 * p, 0.060, 0.022, 0.014), T(w / 2, 0, 0.101))
        add(rbox(w - 2 * p + 0.006, 0.010, 0.206, 0.002, 1, "x"), T(w / 2, 0, 0.230)); [add(rbox(w - 2 * p - 0.05, 0.006, 0.150, 0.004, 1, "x"), T(w / 2, s * 0.006, 0.230)) for s in (-1, 1)]; spray(b, A @ T(w / 2, -0.0094, 0.230), w - 2 * p - 0.10, 0.10, 60 + i, n=3); add(lattice(w - 2 * p + 0.004, 0.235, "step", 0.014, 2).at(S(1, 0.55, 1)), T(w / 2, 0, 0.477)); [add(rbox(0.010, 0.014, 0.076, 0.002, 1, "z"), T(p + (w - 2 * p) * k / 6, 0, h - 0.076)) for k in range(1, 6)]
        sw, sh = w - 2 * p, z1 - z0; g = sheet(lambda U, V: (p + U * sw, 0.0022 * np.sin(U * PI) * np.sin(V * 9 + i), z0 + V * sh), 5, 9); lay(g, "screen", (i + g.uv[:, 0]) / 3, g.uv[:, 1]); b.add(g, "lady_silk", A, rnd=0.5)
        [add(rbox(sw, 0.007, 0.007, 0.0015, 1, "x"), T(w / 2, s * 0.0062, z)) for z in (z0 + 0.0035, z1 - 0.0035) for s in (-1, 1)]; [add(rbox(0.007, 0.007, sh - 0.014, 0.0015, 1, "z"), T(x, s * 0.0062, (z0 + z1) / 2)) for x in (p + 0.0035, w - p - 0.0035) for s in (-1, 1)]
        if i: [b.add(rbox(0.034, 0.0325, 0.022, 0.002), "brass", A, T(-0.001, 0, z)) for z in (0.22, 0.86, 1.50)]
    b.part()

def thrown_jacket(b, id, M, on):
    """A lady's short coat with wide sleeves, thrown over the top of the screen: black bands with a gold cord along collar, front, cuffs and hem."""
    b.part(id, name=["the lady's coat", "太太的袄"], can=["search", "lift"], sound="cloth", on=on); drape(b, M, "jacket", [("silk_dusk", None)]); o = 2.0; half = BODY_W / 2 + FLARE / 2; slant = along([(o, 0.062), (o + 0.075, 0.085), (o + 0.150, 0.125), (o + 0.215, 0.180), (o + 0.262, 0.255), (o + 0.278, 0.345)], 20)
    hem = [(o - half + 0.02, BODY_L - 0.030), (o + half - 0.02, BODY_L - 0.030)]; a = np.linspace(0.25, PI - 0.25, 16); neck = np.stack([o + 0.078 * np.cos(a), 0.066 * np.sin(a)], 1)
    for line, w in ((slant, 0.044), (hem, 0.048), ([(o + SLEEVE - 0.036, 0.004), (o + SLEEVE - 0.036, SLEEVE_W - 0.004)], 0.062), ([(o - SLEEVE + 0.036, 0.004), (o - SLEEVE + 0.036, SLEEVE_W - 0.004)], 0.062), ([(o + 0.284, SLEEVE_W + 0.02), (o + half - 0.026, BODY_L - 0.055)], 0.036), (neck, 0.030)): sewn(b, M, "jacket", line, w, "silk_night")
    for line in (np.asarray(slant) + [-0.030, 0.024], [(o - half + 0.02, BODY_L - 0.064), (o + half - 0.05, BODY_L - 0.064)], [(o + SLEEVE - 0.076, 0.006), (o + SLEEVE - 0.076, SLEEVE_W - 0.006)], [(o - SLEEVE + 0.076, 0.006), (o - SLEEVE + 0.076, SLEEVE_W - 0.006)]): sewn(b, M, "jacket", line, 0.007, "silk_gold", 0.0052, n=1)
    for p in (slant[5], slant[14], slant[-2]): b.add(ball(0.0078, 0.0078, 0.0066, 8, 6), "silk_gold", M, T(*on_cloth("jacket", p, 0.008))); [b.add(ball(0.0125, 0.0040, 0.0040, 8, 5), "silk_night", M, T(*on_cloth("jacket", np.asarray(p) + d, 0.006))) for d in ([0.020, -0.022], [-0.018, 0.020])]
    b.part()


# ------------------------------------------------------------------ the washstand
WASH_H, WASH_R = 0.72, 0.200
def washstand_rail(): return (0.0, 0.165, 1.500)                    # the middle of the rail the towel hangs on
def washstand(b, id, M, wood="redwood"):
    """高面盆架: six legs round a basin, the two at the back carried up to a carved board and a rail for the towel."""
    b.part(id, name=["washstand", "面盆架"], can=["search", "strike"], sound="wood", holds=[room_in(M, (0, 0, 0.26), (0.20, 0.20, 0.14))]); add = lambda g, *m, mat=wood: b.add(g, mat, M, *m); R = WASH_R; a = PI / 6 + np.arange(6) * PI / 3; q = [(R * math.cos(t) * 1.02, R * math.sin(t) * 0.95) for t in a]
    for i, (x, y) in enumerate(q):
        back = y > 0.05 and abs(x) > 0.1; H = 1.46 if back else WASH_H + 0.045; add(loft([(x * 1.05, y * 1.05, 0), (x * 1.03, y * 1.03, 0.03), (x, y, 0.10), (x, y, H)], (1, 0, 0), (0, 1, 0), (.0165, .0150, .0130, .0125), (.0165, .0150, .0130, .0125), 10, 0.8)); back or add(revolve([(0.0125, 0.0), (0.017, 0.004), (0.015, 0.012), (0.018, 0.022), (0.012, 0.034), (0.0, 0.040)], 12), T(x, y, H))
    for z in (0.16, 0.50): [add(tube([(*q[i], z + 0.010 * (i % 2)), (*q[(i + 3) % 6], z + 0.010 * (i % 2))], 0.0085, 6)) for i in range(3)]; [add(tube([(*q[i], z), (*q[(i + 1) % 6], z)], 0.0075, 6)) for i in range(6)]
    ring = [(0.176 * math.cos(t), 0.170 * math.sin(t), WASH_H - 0.030) for t in np.linspace(0, 2 * PI, 37)[:-1]]; add(tube(ring, 0.010, 6, closed=True)); xs = abs(q[0][0]); y = max(v for _, v in q)
    for z, h in ((0.96, 0.024), (1.26, 0.024)): add(rbox(2 * xs - 0.02, 0.020, h, 0.005, 1, "x"), T(0, y, z))
    add(rbox(2 * xs - 0.026, 0.008, 0.28, 0.002, 1, "x"), T(0, y, 1.11)); add(OA.scrollwork(2 * xs - 0.07, 0.19, 3, 0.0070, 5), T(0, y - 0.006, 1.11)); [add(F.brace(0.070, 0.090, 0.014, False), T(s * (xs - 0.010), y, 0.948) @ S(-s, 1, 1)) for s in (-1, 1)]; L = 0.30; c = along([(-L, y, 1.545), (-L + 0.035, y, 1.505), (-0.17, y, 1.488), (0, y, 1.492), (0.17, y, 1.488), (L - 0.035, y, 1.505), (L, y, 1.545)], 31); add(tube(c, np.interp(np.linspace(0, 1, 31), [0, 0.06, 0.5, 0.94, 1], [0.017, 0.0125, 0.0135, 0.0125, 0.017]), 10)); [add(ball(0.0215, 0.018, 0.0205, 14, 9), T(s * (L + 0.004), y, 1.553)) for s in (-1, 1)]; [add(F.brace(0.060, 0.060, 0.014, False), T(s * (xs + 0.012), y, 1.478) @ S(s, 1, 1)) for s in (-1, 1)]
    b.part(f"{id}.basin", name=["brass basin", "铜盆"], can=["strike", "search"], sound="metal", loud=True, on=id); z = WASH_H; g = revolve([(0.0, z - 0.085), (0.110, z - 0.085), (0.135, z - 0.070), (0.166, z - 0.010), (0.171, z + 0.004), (0.196, z + 0.010), (0.198, z + 0.014), (0.194, z + 0.0155), (0.169, z + 0.009), (0.162, z - 0.006), (0.131, z - 0.066), (0.108, z - 0.080), (0.0, z - 0.080)], 44); g.v[:, 1] *= 0.97; add(g, mat="brass"); add(revolve([(0.1525, z - 0.026), (0.0, z - 0.026)], 40).at(S(1, 0.97, 1)), mat="black_water"); b.part()

def towel(b, id, M, on):
    b.part(id, name=["towel", "手巾"], can=["lift"], sound="cloth", on=on); drape(b, M, "towel", [("towel", None), ("curtain_blue", lambda c: (np.abs(np.abs(c[:, 1]) - 0.36) < 0.012) | (np.abs(np.abs(c[:, 1]) - 0.33) < 0.005))]); b.part()


# ------------------------------------------------------------------ pattern of the coat, shared with drape.py
BODY_W, BODY_L, SLEEVE, SLEEVE_W, FLARE = 0.60, 0.74, 0.70, 0.34, 0.10      # width under the arms, length, middle of the back to the cuff, width of the sleeve, how much wider the hem is
def jacket_inside(x, y):
    """x across from the middle of the back, y down from the shoulders: is there cloth?"""
    x = np.abs(x); return (y >= 0) & (y <= BODY_L) & (((x <= SLEEVE) & (y <= SLEEVE_W + 0.02 * x / SLEEVE)) | (x <= BODY_W / 2 + FLARE / 2 * np.clip((y - SLEEVE_W) / (BODY_L - SLEEVE_W), 0, 1)))
