"""The rockery itself: where the caves run, and the stone round them.

The caves are drawn as centre lines with a half width, a ceiling height and a floor level (PATHS) plus a few wider rooms (ROOMS). From these a
signed distance volume is built (below 0 = stone), broken up into stacked Taihu stones with joints, scooped and pierced, and turned into one mesh.

Local axes: the way in faces -Y (from the Ancestral Hall's side lane), +X is the pond, floor at Z = 0, metres. See README.md for the plan.
"""
import math
import numpy as np
from scipy import ndimage
from scipy.spatial import cKDTree
from opera_stage import kit
from opera_stage.kit import Geo

WATER = -0.34                                                      # level of the pond
BOX = ((-9.25, 8.6), (0.02, 17.7), (-1.45, 6.3))                   # the volume that holds stone: x, y, z
SKY = 30.0                                                         # ceiling height of a passage that is open to the sky

# x, y, half width, ceiling height, floor level
PATHS = dict(
    mouth=[(0.30, 3.0, 0.95, 2.55, 0), (0.62, 4.5, 0.88, 2.35, 0), (0.25, 5.6, 0.98, 2.45, 0), (0.0, 6.2, 1.02, 2.5, 0)],
    right=[(0.0, 6.2, 0.95, 2.5, 0), (1.35, 6.45, 0.86, 2.3, 0), (2.05, 7.25, 0.86, 2.3, 0), (1.75, 8.6, 1.10, 2.7, 0)],
    gallery=[(0.0, 6.2, 0.95, 2.5, 0), (-1.35, 6.35, 0.84, 2.25, 0), (-2.55, 6.75, 0.92, 2.35, 0), (-3.4, 7.8, 0.85, 2.3, 0), (-3.65, 9.0, 0.92, 2.7, 0), (-3.6, 10.4, 0.85, 2.3, 0), (-3.3, 11.6, 0.90, 2.4, 0),
             (-2.4, 12.75, 0.88, 2.35, 0), (-0.85, 13.25, 0.86, 2.3, 0), (0.55, 12.75, 0.95, 2.5, 0), (1.0, 11.6, 1.10, 2.8, 0)],
    nook=[(-1.75, 13.0, 0.66, 2.05, 0), (-1.95, 14.4, 0.66, 2.05, 0)],
    cleft=[(-3.65, 9.0, 0.70, SKY, 0), (-5.0, 8.75, 0.60, SKY, 0), (-6.3, 9.15, 0.62, SKY, 0), (-7.3, 9.0, 0.74, SKY, 0), (-7.85, 9.0, 0.82, SKY, 0), (-8.6, 9.0, 0.95, SKY, 0.42), (-9.6, 9.0, 1.05, SKY, 0.42)],
    tunnel=[(-2.75, 6.45, 0.62, 2.12, 0), (-3.35, 5.75, 0.56, 2.05, 0), (-4.0, 5.0, 0.62, 1.95, -0.35), (-5.0, 3.9, 0.66, 1.0, -1.15), (-5.6, 3.2, 0.66, 1.0, -1.15)],
    water_gate=[(5.2, 10.3, 1.35, 1.95, -1.25), (6.6, 10.45, 1.25, 1.75, -1.25), (9.4, 10.6, 1.9, 2.4, -1.25)])
# centre x, y, radii, ceiling, floor level
ROOMS = dict(court=(0.2, 1.7, 2.35, 1.85, SKY, 0), chamber=(1.2, 10.3, 2.85, 2.72, 3.75, 0), pool=(4.3, 10.3, 1.75, 2.35, 3.0, -1.25), nook=(-1.95, 15.05, 1.32, 1.12, 2.45, 0),
             recess=(0.0, 6.80, 0.72, 0.55, 2.45, 0), bay=(-3.55, 12.60, 0.95, 0.90, 2.45, 0))
WALK = ("mouth", "right", "gallery", "nook", "cleft", "tunnel")             # passages a player walks: a clear way 1.06 m wide and 2 m high is cut through every stone
HOLES = [  # through the wall between the gallery and the cave: ends, radius at the ends, radius in the middle
    ((-3.0, 8.95, 1.52), (-1.3, 9.15, 1.42), 0.34, 0.17), ((-3.0, 10.15, 1.44), (-1.3, 10.1, 1.50), 0.32, 0.15), ((-2.9, 11.25, 1.62), (-1.1, 11.0, 1.50), 0.32, 0.16), ((-3.0, 9.6, 0.30), (-1.3, 9.7, 0.26), 0.24, 0.14),
    ((0.95, 5.35, 1.7), (2.4, 6.1, 1.75), 0.26, 0.12)]
SKYLIGHT = ((0.95, 10.25, 3.0), (0.25, 9.85, 6.2), 0.62)            # through the roof above the table, leaning towards the moon
NICHES = [("mouth", (0.6, 4.5), 1), ("gallery", (-3.15, 7.45), 1), ("gallery", (-3.65, 9.62), -1), ("gallery", (-3.55, 10.95), 1), ("gallery", (-0.75, 13.25), 1), ("right", (1.75, 6.75), -1), ("chamber", (1.9, 13.0), 0), ("chamber", (0.0, 7.8), 0)]      # hollows for the oil lamps: passage or room, nearest point, side (1 left, -1 right on the way in)
SHORE = 3.02                                                       # the floor of the cave ends here and the water begins


def shoreline(y): return SHORE + 0.16 * np.sin(np.asarray(y) * 1.9 + 0.6) + 0.10 * np.sin(np.asarray(y) * 4.3) + 0.055 * (np.asarray(y) - 10.3) ** 2

def curve(points, step=0.05):
    """Smooth line through the control points, resampled evenly; every column (width, height, floor) follows along."""
    from scipy.interpolate import PchipInterpolator, CubicSpline
    P = np.array(points, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(P[:, :2], axis=0).T))]; t = np.linspace(0, s[-1], max(3, int(s[-1] / step))); xy = CubicSpline(s, P[:, :2])(t) if len(P) > 2 else np.stack([np.interp(t, s, P[:, k]) for k in (0, 1)], 1)
    return np.column_stack([xy, PchipInterpolator(s, P[:, 2:])(t)])

CURVES = {k: curve(v) for k, v in PATHS.items()}


def niche(k):
    """Base point of a lamp hollow (on its floor, in the middle) and the direction it faces."""
    name, at, side = NICHES[k]
    if name in ROOMS: cx, cy, rx, ry = ROOMS[name][:4]; a = math.atan2((at[1] - cy) / ry, (at[0] - cx) / rx); n = -np.array([math.cos(a) / rx, math.sin(a) / ry]); n /= np.linalg.norm(n); p = np.array([cx + rx * math.cos(a), cy + ry * math.sin(a)]) - n * 0.10
    else: Q = CURVES[name]; i = min(int(np.argmin(np.hypot(*(Q[:, :2] - at).T))), len(Q) - 2); u = Q[i + 1, :2] - Q[i, :2]; u /= np.linalg.norm(u); n = -side * np.array([-u[1], u[0]]); p = Q[i, :2] - n * (Q[i, 2] + 0.10)
    return np.array([*p, 1.26]), np.array([*n, 0.0])


# ------------------------------------------------------------------ distances
def smin(a, b, k): h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)

def footprint(name, X, Y):
    """For every (x, y): distance to a passage's centre line, and the half width, ceiling and floor of its nearest stretch."""
    C = CURVES[name]; t = cKDTree(C[:, :2]); shape = X.shape; p = np.column_stack([X.ravel(), Y.ravel()]); d, i = t.query(p, k=min(24, len(C)), workers=-1); best = np.argmin(d - C[i, 2], 1); r = np.arange(len(p)); i = i[r, best]; d = d[r, best]
    return [q.reshape(shape) for q in (d, C[i, 2], C[i, 3], C[i, 4])]

def arch(d, w, h, zf, Z, grow=0.0, lift=0.0):
    """Passage with upright sides and a rounded ceiling, swollen by grow sideways and by lift upwards."""
    w = w + grow; h = h + lift; zc = h - 0.8 * w; return np.maximum(np.hypot(d, np.maximum(Z - zc, 0) * 1.25) - w, (zf - 0.06 - grow * 0) - Z)

def dome(room, X, Y, Z, grow=0.0, lift=0.0, base=None):
    cx, cy, rx, ry, h, zf = ROOMS[room]; rx, ry, h = rx + grow, ry + grow, h + lift; zc = min(1.2, h * 0.4); e = np.sqrt(((X - cx) / rx) ** 2 + ((Y - cy) / ry) ** 2 + (np.maximum(Z - zc, 0) / (h - zc)) ** 2); return np.maximum((e - 1) * min(rx, ry), (zf - 0.06 if base is None else base) - Z)

def segment(P, a, b): a, b = np.array(a), np.array(b); u = b - a; t = np.clip(((P - a) @ u) / (u @ u), 0, 1); return np.linalg.norm(P - a - t[..., None] * u, axis=-1), t

def field(n, beta, seed):
    """Tiling fractal noise, mean 0 and deviation 1."""
    from opera_stage.garden import _field
    return _field(n, beta, seed).astype(np.float32)

def sample(F, P, size):
    n = F.shape[0]; return ndimage.map_coordinates(F, (np.asarray(P) / size * n).T % n, order=1, mode="grid-wrap")


# ------------------------------------------------------------------ stacked stones
class Cells:
    """Jittered seeds in space: which stone a point belongs to and how far it is from the joint."""
    def __init__(self, size, seed, jitter=0.42):
        r = np.random.default_rng(seed); self.size = np.array(size, float); lo, hi = np.array([b[0] for b in BOX]) - 1, np.array([b[1] for b in BOX]) + 1; n = np.ceil((hi - lo) / self.size).astype(int); g = np.stack(np.meshgrid(*[np.arange(k) for k in n], indexing="ij"), -1).reshape(-1, 3)
        self.seeds = (lo / self.size + g + 0.5 + r.uniform(-jitter, jitter, g.shape)); self.tree = cKDTree(self.seeds); self.tone = r.random(len(self.seeds)); self.push = r.normal(0, 1, len(self.seeds))
    def at(self, P): d, i = self.tree.query(P / self.size, k=2, workers=-1); return d[:, 0], (d[:, 1] - d[:, 0]) / 2, i[:, 0]

STONES = Cells((0.86, 0.80, 0.58), 5); SCOOPS = Cells((0.34, 0.34, 0.27), 6); CHIPS = Cells((0.135, 0.135, 0.11), 7); WARP = [field(96, 4.0, 300 + k) for k in range(3)]; FINE = field(96, 3.6, 310); PATCH = field(96, 4.5, 311)

def bend(P): return P + 0.13 * np.stack([sample(w, P, 5.0) for w in WARP], 1)

def pockets(n=520, seed=12):
    """Water-worn hollows: position and radius, dense enough that some break through."""
    r = np.random.default_rng(seed); lo, hi = np.array([b[0] for b in BOX]), np.array([b[1] for b in BOX]); return r.uniform(lo, hi, (n * 9, 3)), r.uniform(0.05, 0.15, n * 9)


def volume(step=0.045):
    """Signed distance to the stone on a regular grid, and the grid's axes."""
    ax = [np.arange(a, b, step, dtype=np.float32) for a, b in BOX]; X, Y = np.meshgrid(ax[0], ax[1], indexing="ij"); Z = ax[2][None, None, :]; X3, Y3 = X[..., None], Y[..., None]; shape = (len(ax[0]), len(ax[1]), len(ax[2])); cave = np.full(shape, 9.0, np.float32); hull = cave.copy(); foot = {}
    for k in PATHS:
        f = foot[k] = [q[..., None].astype(np.float32) for q in footprint(k, X, Y)]; cave = smin(cave, arch(*f, Z), 0.30)
        if k == "cleft": top = 4.9 - 0.30 * np.clip(-X3 - 5.5, 0, 9); hull = smin(hull, arch(f[0], f[1], top, -2.0 + 0 * f[3], Z, 1.15), 0.5)
        elif k == "water_gate": hull = smin(hull, np.maximum(arch(f[0], f[1], f[2], f[3], Z, 1.15, 1.25), X3 - 7.3), 0.5)
        elif k == "tunnel": hull = smin(hull, arch(f[0], f[1], np.maximum(f[2], 2.0), -2.0 + 0 * f[3], Z, 0.95, 0.9), 0.5)
        else: hull = smin(hull, arch(f[0], f[1], f[2], -2.0 + 0 * f[3], Z, 1.05, 1.15), 0.5)
    for k in ROOMS:
        d = dome(k, X3, Y3, Z)
        if k == "pool": d = np.maximum(d, shoreline(Y3) - X3)
        cave = smin(cave, d, 0.30)
        if k == "court": hull = smin(hull, np.maximum(np.sqrt(((X3 - 0.2) / 3.5) ** 2 + ((Y3 - 1.7) / 3.0) ** 2) * 3.1 - 3.1, Z - 3.0 - 0.45 * np.sin(X3 * 1.7 + 1) - 0.4 * np.sin(Y3 * 2.3)), 0.4)
        else: hull = smin(hull, dome(k, X3, Y3, Z, 1.05, 1.15, -2.0), 0.5)
    for x, y, r, top in ((-1.7, 4.2, 0.75, 5.0), (2.35, 4.4, 0.80, 4.5), (-0.3, 8.6, 1.0, 5.3), (3.9, 7.7, 0.9, 5.0), (-1.9, 10.6, 0.9, 5.6), (3.2, 13.3, 1.0, 4.9), (-4.9, 12.3, 0.9, 4.6), (6.6, 8.6, 0.55, 3.6), (6.7, 12.3, 0.6, 3.9)):      # peaks (峰石)
        hull = smin(hull, np.hypot(np.hypot(X3 - x - 0.12 * Z, Y3 - y), np.maximum(Z - (top - r), 0)) - r * (1.15 - 0.09 * Z), 0.35)
    d = smax(hull, -cave, 0.16); del cave, hull
    band = np.abs(d) < 0.55; idx = np.argwhere(band); P = np.column_stack([ax[k][idx[:, k]] for k in range(3)]).astype(np.float64); v = d[band].astype(np.float64); print(f"  stone volume {shape}, {len(P):,} points near a surface", flush=True)
    Q = bend(P); _, e, i = STONES.at(Q); roof = np.clip((P[:, 2] - 1.9) / 0.5, 0, 1); hang = np.clip(STONES.push[i] - 0.7, 0, 1.6) * 0.16 * roof
    v -= 0.17 * (1 - (1 - np.clip(e / 0.21, 0, 1)) ** 2.2) + np.clip(STONES.push[i], -1.6, 1.6) * 0.055 + hang - 0.12                                              # each stone swells between its joints and stands a little proud or shy
    f, _, _ = SCOOPS.at(Q); w = np.clip(0.55 + 0.9 * sample(PATCH, P, 6.0), 0, 1); v += 0.085 * w * (1 - np.clip(f / 0.62, 0, 1) ** 2)                                  # hollows worn by water, with sharp ridges left between them
    f, _, _ = CHIPS.at(Q + 0.02 * np.stack([sample(q, P, 1.3) for q in WARP], 1)); v += 0.026 * np.clip(1.25 - w, 0, 1) * (1 - np.clip(f / 0.60, 0, 1) ** 2) - 0.014 * np.abs(sample(FINE, P, 2.4)) + 0.010 * sample(FINE, P, 0.9)
    c, r = pockets(); dp, ip = cKDTree(c).query(P, k=1, workers=-1); v = smax(v, -(dp - r[ip] * (0.75 + 0.5 * w)), 0.05)
    d[band] = v; del P, Q, v, idx
    def drill(a, b, r0, r1, power, size, k):                        # a round hole, wider at its ends; worked out only in the box around it
        lo, hi = np.minimum(a, b) - 2.2 * r0, np.maximum(a, b) + 2.2 * r0; s = tuple(slice(*np.searchsorted(ax[j], (lo[j], hi[j]))) for j in range(3)); G = np.stack(np.meshgrid(*[ax[j][s[j]] for j in range(3)], indexing="ij"), -1).astype(np.float64)
        q, t = segment(G, a, b); g = G.reshape(-1, 3); q = q - (r1 + (r0 - r1) * np.abs(2 * t - 1) ** power) * (1 + 0.11 * sample(FINE, g, size).reshape(t.shape)) + 0.012 * sample(FINE, g, 0.7).reshape(t.shape) + 0.020 * np.abs(sample(FINE, g, 2.0)).reshape(t.shape); d[s] = smax(d[s], -q, k)
    for h in HOLES: drill(*h, 1.7, 1.6, 0.05)
    drill(*SKYLIGHT, SKYLIGHT[2] * 0.85, 1.0, 3.0, 0.10)
    for j in range(len(NICHES)):
        p, u = niche(j); s = tuple(slice(*np.searchsorted(ax[q], (p[q] - 0.7, p[q] + 0.7))) for q in range(3)); G = np.stack(np.meshgrid(*[ax[q][s[q]] for q in range(3)], indexing="ij"), -1) - p; out = G @ u; q = np.sqrt((np.linalg.norm(G - out[..., None] * u - G[..., 2:] * np.array([0, 0, 1.0]), axis=-1) / 0.21) ** 2 + (np.minimum(out, 0) / 0.24) ** 2 + (np.maximum(G[..., 2] - 0.10, 0) / 0.26) ** 2); d[s] = smax(d[s], -np.maximum(np.maximum((q - 1) * 0.21 + 0.012 * sample(FINE, (G + p).reshape(-1, 3), 0.8).reshape(q.shape), -G[..., 2]), out - 0.6), 0.03)
    for k in WALK: D, _, _, zf = foot[k]; free = np.hypot(D, np.maximum(Z - zf - 1.55, 0) * 1.15) - 0.55; d = smax(d, -np.maximum(free, zf - 0.05 - Z), 0.07)     # the clear way for people
    for k in ("court", "chamber"):                                  # and level ground in the open places
        cx, cy, rx, ry = ROOMS[k][:4]; e = (np.hypot((X3 - cx) / (rx - 0.30), (Y3 - cy) / (ry - 0.30)) - 1) * (ry - 0.30); d = smax(d, -np.maximum(np.maximum(e, X3 - shoreline(Y3)), np.maximum(-0.05 - Z, Z - 1.9)), 0.07)
    d = np.maximum(d, -(Z + 1.40)); solid, _ = ndimage.label(d < 0); size = np.bincount(solid.ravel()); size[0] = 0; crumbs = (solid > 0) & (solid != size.argmax()); d[crumbs] = np.maximum(-d[crumbs], 0.02)     # no loose crumbs floating in the air
    air, _ = ndimage.label(d >= 0); size = np.bincount(air.ravel()); size[0] = 0; shut = (air > 0) & (air != size.argmax()); d[shut] = np.minimum(-d[shut], -0.02); return d, ax                                   # and no bubbles inside the stone


def build_mesh(name, coll, step=0.045):
    """The rockery as one smooth-shaded mesh. Its attributes tell the shader which stone a point belongs to (stone) and how near the joint is (joint)."""
    import bpy
    from skimage.measure import marching_cubes
    d, ax = volume(step); d = np.pad(d, 1, constant_values=1.0); v, f, _, _ = marching_cubes(d, 0.0); v = (v - 1) * step + np.array([a[0] for a in ax]); f = f[:, ::-1]
    c = v[f].mean(1); buried = (c[:, 2] < -0.30) & (c[:, 0] < 2.4) & (np.hypot(c[:, 0] + 4.2, c[:, 1] - 4.6) > 2.6); f = f[~buried]; used = np.unique(f); re = np.zeros(len(v), np.int64); re[used] = np.arange(len(used)); v, f = v[used], re[f]     # nobody sees the underside
    _, e, i = STONES.at(bend(v)); near = 1 - np.clip(e / 0.055, 0, 1)
    me = bpy.data.meshes.new(name); me.vertices.add(len(v)); me.vertices.foreach_set("co", v.astype(np.float32).ravel()); me.loops.add(len(f) * 3); me.loops.foreach_set("vertex_index", f.astype(np.int32).ravel()); me.polygons.add(len(f)); me.polygons.foreach_set("loop_start", np.arange(len(f), dtype=np.int32) * 3); me.polygons.foreach_set("use_smooth", np.ones(len(f), bool)); me.update(calc_edges=True)
    for k, a in (("stone", STONES.tone[i]), ("joint", near)): me.attributes.new(k, "FLOAT", "POINT").data.foreach_set("value", a.astype(np.float32))
    me.materials.append(kit.MATERIALS["grotto_rock"]); me.validate(); ob = bpy.data.objects.new(name, me); coll.objects.link(ob); print(f"  rockery: {len(f):,} faces", flush=True); return ob


# ------------------------------------------------------------------ floor
def inside(x, y, margin=0.0):
    """True where there is floor to stand on."""
    x, y = np.asarray(x, float), np.asarray(y, float); d = np.full(x.shape, 9.0)
    for k in ("mouth", "right", "gallery", "nook", "cleft"): f = footprint(k, x, y); d = np.minimum(d, np.where(f[3] > 0.01, 9.0, f[0] - f[1]))
    for k in ("court", "chamber", "nook"): cx, cy, rx, ry = ROOMS[k][:4]; d = np.minimum(d, (np.hypot((x - cx) / rx, (y - cy) / ry) - 1) * min(rx, ry))
    return (d < margin) & (x < shoreline(y) - 0.10)

def flagstones(seed=8, size=0.47, gap=0.011):
    """Crazy paving (冰裂纹) for the caves: every stone a closed outline, clear of the water."""
    from scipy.spatial import Voronoi
    r = np.random.default_rng(seed); n = int(13.5 * 17.5 / size ** 2); P = np.column_stack([r.uniform(-8.0, 5.0, n), r.uniform(-0.4, 17.0, n)])
    for _ in range(1): vor = Voronoi(P); P = np.array([vor.vertices[vor.regions[k]].mean(0) if vor.regions[k] and -1 not in vor.regions[k] and np.abs(vor.vertices[vor.regions[k]]).max() < 40 else P[j] for j, k in enumerate(vor.point_region)]) * 0.65 + P * 0.35
    vor = Voronoi(P); out = []; keep = inside(P[:, 0], P[:, 1], 0.42)
    for j in np.flatnonzero(keep):
        reg = vor.regions[vor.point_region[j]]
        if -1 in reg or len(reg) < 3: continue
        q = vor.vertices[reg]; c = q.mean(0); q = q[np.argsort(np.arctan2(*(q - c).T[::-1]))]; s = shoreline(q[:, 1]) - 0.05; q[:, 0] = np.minimum(q[:, 0], s); q[:, 1] = np.maximum(q[:, 1], 0.20); L = np.linalg.norm(q - c, axis=1, keepdims=True)
        if L.min() < 0.05: continue
        q = c + (q - c) * (1 - gap / L); area = 0.5 * abs(np.sum(q[:, 0] * np.roll(q[:, 1], -1) - np.roll(q[:, 0], -1) * q[:, 1])); m = np.linalg.norm(q - np.roll(q, 1, 0), axis=1) > 0.035
        if area > 0.02 and m.sum() >= 3: out.append(q[m])
    return out
