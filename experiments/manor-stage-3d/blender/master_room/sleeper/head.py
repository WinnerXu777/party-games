"""Step 3: his head, from behind a living man's: thin skin, big ears, creases in the nape, grey hair combed back into a thin braid. In front there is no face, only old linen sewn on over it. And what sticks out below the robe: trousers tied at the ankles, white socks.

    python head.py --out DIR       # needs DIR/robe.npz of drape.py; writes DIR/head.npz and the picture ../sheets/master_sleeper.png with its relief

Everything is shaped and painted while he stands (z up, he looks towards -y) and then goes to bed with the bones of body.py."""
import argparse, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, gaussian_filter, gaussian_filter1d
from scipy.spatial import cKDTree
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import body as B                                                                 # noqa: E402

SIZE = 1024; HEAD = (4, 4, 664, 704); EAR = (690, 6, 850, 206); BRAID = (868, 6, 1016, 518); LOCKS = (0, 720, 1024, 1024)      # places on the sheet in pixels from the upper left corner
ROOT = np.array([0.0, 0.052, 1.512])                                             # where the hair comes together in the braid
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


# ---------------------------------------------------------------- noise at points
def _hash(i, s): i = i.astype(np.int64); n = (i[..., 0] * 374761393 + i[..., 1] * 668265263 + i[..., 2] * 1440662683 + s * 1274126177) & 0xffffffff; n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff; return ((n ^ (n >> 16)) & 0xffffff) / 16777215.0

def noise(p, size, seed=0, octaves=3):
    """-1 to 1. size: how large the spots are, one number or one for each axis."""
    p = np.asarray(p, float) / np.asarray(size, float); out = 0.0; a = 1.0; t = 0.0
    for o in range(octaves):
        q = p * 2.03 ** o; i = np.floor(q); f = q - i; f = f * f * f * (f * (f * 6 - 15) + 10); v = 0.0
        for c in range(8): k = np.array([c & 1, c >> 1 & 1, c >> 2]); v = v + _hash(i + k, seed + 17 * o) * np.prod(np.where(k, f, 1 - f), -1)
        out = out + a * v; t += a; a *= 0.5
    return out / t * 2 - 1


# ---------------------------------------------------------------- shapes
def finer(V, F, extra=()):
    """The mesh divided once and rounded (Catmull-Clark), the same way for every set of points."""
    import bpy
    out = []
    for X in (V, *extra):
        me = bpy.data.meshes.new("x"); me.from_pydata(X.tolist(), [], [list(map(int, f)) for f in F]); ob = bpy.data.objects.new("x", me); bpy.context.scene.collection.objects.link(ob); mod = ob.modifiers.new("s", "SUBSURF"); mod.levels = mod.render_levels = 1; dg = bpy.context.evaluated_depsgraph_get(); e = ob.evaluated_get(dg).to_mesh()
        v = np.empty(len(e.vertices) * 3); e.vertices.foreach_get("co", v); q = np.empty(len(e.polygons) * 4, int); e.loops.foreach_get("vertex_index", q); out.append(v.reshape(-1, 3)); bpy.data.objects.remove(ob)
    return out, q.reshape(-1, 4)

def take(V, Q, keep):
    q = Q[keep]; u, i = np.unique(q, return_inverse=True); return u, i.reshape(q.shape)

def unwrap(V, Q, seam):
    """Flat places for every corner of the faces, in metres. seam: function of the two ends of an edge."""
    import bpy, bmesh
    me = bpy.data.meshes.new("u"); me.from_pydata(V.tolist(), [], Q.tolist()); ob = bpy.data.objects.new("u", me); bpy.context.scene.collection.objects.link(ob); me.uv_layers.new(name="a")
    for e in me.edges: a, b = V[e.vertices[0]], V[e.vertices[1]]; e.use_seam = bool(seam(a, b))
    bpy.context.view_layer.objects.active = ob; ob.select_set(True); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.uv.unwrap(method="MINIMUM_STRETCH", margin=0.0, iterations=60); bpy.ops.object.mode_set(mode="OBJECT")
    uv = np.empty(len(me.loops) * 2); me.uv_layers[0].data.foreach_get("uv", uv); uv = uv.reshape(-1, 4, 2); bpy.data.objects.remove(ob); area = lambda p: np.linalg.norm(np.cross(p[:, 2] - p[:, 0], p[:, 3] - p[:, 1]), axis=-1).sum() / 2 if p.shape[-1] == 3 else np.abs((p[:, 2, 0] - p[:, 0, 0]) * (p[:, 3, 1] - p[:, 1, 1]) - (p[:, 2, 1] - p[:, 0, 1]) * (p[:, 3, 0] - p[:, 1, 0])).sum() / 2
    return uv * np.sqrt(area(V[Q]) / area(uv))

def within(poly, q):
    x, y = q.T; r = np.zeros(len(q), bool)
    for (x0, y0), (x1, y1) in zip(poly, np.roll(poly, -1, 0)):
        if y0 != y1: r ^= ((y0 > y) != (y1 > y)) & (x < (x1 - x0) * (y - y0) / (y1 - y0) + x0)
    return r

def tris(Q): return np.concatenate([Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]])


# ---------------------------------------------------------------- the picture
class Sheet:
    def __init__(s): s.rgb = np.zeros((SIZE, SIZE, 3)); s.h = np.zeros((SIZE, SIZE)); s.rough = np.full((SIZE, SIZE), 0.62); s.a = np.zeros((SIZE, SIZE)); s.full = np.zeros((SIZE, SIZE), bool); s.per = np.ones((SIZE, SIZE))
    def lay(s, uv, P, T):
        """uv: pixels for each corner of the triangles T (n x 3 x 2); P: positions of the points. Returns the pixels and what lies there."""
        X, Y, W, I = [], [], [], []
        for k, (a, b, c) in enumerate(uv):
            x0, y0 = np.floor(np.minimum(np.minimum(a, b), c) - 0.5).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c) + 0.5).astype(int); x, y = np.meshgrid(np.arange(max(x0, 0), min(x1, SIZE - 1) + 1), np.arange(max(y0, 0), min(y1, SIZE - 1) + 1)); d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
            if abs(d) < 1e-9 or not x.size: continue
            u = ((b[1] - c[1]) * (x + .5 - c[0]) + (c[0] - b[0]) * (y + .5 - c[1])) / d; v = ((c[1] - a[1]) * (x + .5 - c[0]) + (a[0] - c[0]) * (y + .5 - c[1])) / d; w = 1 - u - v; m = (u > -.03) & (v > -.03) & (w > -.03); X.append(x[m]); Y.append(y[m]); W.append(np.stack([u[m], v[m], w[m]], 1)); I.append(np.full(m.sum(), k))
        X, Y, W, I = map(np.concatenate, (X, Y, W, I)); return X, Y, (P[T[I]] * W[..., None]).sum(1)
    def finish(s, path):
        i = distance_transform_edt(~s.full, return_distances=False, return_indices=True); near = distance_transform_edt(~s.full) < 14
        for q in ("rgb", "h", "rough", "per"): v = getattr(s, q); v[near] = v[i[0], i[1]][near]
        gy, gx = np.gradient(s.h); gx, gy = gx * s.per, gy * s.per; l = np.sqrt(gx * gx + gy * gy + 1); n = np.stack([-gx / l * .5 + .5, gy / l * .5 + .5, s.rough, s.a], -1); os.makedirs(os.path.join(path, "relief"), exist_ok=True)
        Image.fromarray((np.clip(s.rgb, 0, 1) * 255).round().astype(np.uint8)).save(f"{path}/master_sleeper.png"); q = np.clip(n, 0, 1).reshape(SIZE // 2, 2, SIZE // 2, 2, 4).mean((1, 3)); Image.fromarray((q * 255).round().astype(np.uint8), "RGBA").save(f"{path}/relief/master_sleeper.png")


SKIN, BLOOD, SPOT, PALE = (np.array(c) / 255 for c in ((168, 132, 102), (158, 100, 78), (106, 74, 52), (190, 162, 132)))
mix = lambda a, b, k: a * (1 - k[..., None]) + b * k[..., None]

def hairline(p):
    """How far inside the hair a place on the head lies, in metres. In front the head is shaved, as men with a braid did."""
    x, y, z = np.abs(p[..., 0]), p[..., 1], p[..., 2]; back = np.minimum(z - (1.474 + 0.10 * x), np.where(z < 1.592, y - (0.006 + (1.592 - z) * 0.34), 1)); return np.minimum(back, np.where(z > 1.55, y + 0.045, 1)) + 0.0035 * noise(p, 0.006, 5, 2)

def strands(p):
    """Hair that is combed to one point: lines that run towards it."""
    d = p - ROOT; r = np.linalg.norm(d, axis=-1); a = np.arctan2(d[..., 0], d[..., 2] + 0.35 * np.maximum(-d[..., 1], 0)); q = np.stack([a * 0.075, r * 0.06, 0 * r], -1); wave = 0.0010 * noise(np.stack([a * 2, r * 22, 0 * r], -1), 1.0, 8, 2); q[..., 0] += wave
    return 0.55 * noise(q, 0.00115, 1, 2) + 0.45 * noise(q, 0.0040, 2, 2), r

def hair_colour(t): c = np.array([[44, 40, 37], [86, 81, 76], [128, 122, 114], [166, 160, 151]]) / 255; i = np.clip(t, 0, 0.999) * 3; k = i.astype(int); return mix(c[k], c[k + 1], i - k)

def paint_head(sh, X, Y, p, scale):
    n1, n2, n3 = noise(p, 0.035, 11), noise(p, 0.009, 12), noise(p, 0.0028, 13, 2); red = 0.30 + 0.25 * n1 + 0.25 * np.exp(-((p[:, 2] - 1.45) / 0.02) ** 2); c = mix(SKIN, BLOOD, np.clip(red * 0.55, 0, 1)); c = mix(c, PALE, np.clip(0.25 * n2 + 0.10, 0, 1)); c *= 1 + 0.05 * n3[:, None]
    spot = step(0.36, 0.52, noise(p, 0.016, 14, 2)) * step(0.0, 0.3, noise(p, 0.06, 15, 1)); c = mix(c, SPOT, 0.55 * spot); h = 0.00022 * n3 + 0.0006 * noise(p, 0.012, 16)
    back = step(-0.03, 0.02, p[:, 1]) * step(1.490, 1.476, p[:, 2])                                       # an old nape: deep folds across, a net of fine lines between them
    for z0, dep, wid, s in ((1.4705, 0.0022, 0.0016, 21), (1.4590, 0.0030, 0.0018, 22), (1.4460, 0.0022, 0.0016, 23), (1.4330, 0.0016, 0.0015, 24)): d = p[:, 2] - z0 - 0.0045 * noise(p * [1, 1, 0], 0.030, s, 2) - 0.10 * np.abs(p[:, 0]) * (1 if s % 2 else -0.6); f = np.exp(-(d / wid) ** 2) * back * step(0.075, 0.03, np.abs(p[:, 0])); h = h - dep * f + dep * 0.45 * np.exp(-((np.abs(d) - 2.6 * wid) / (1.6 * wid)) ** 2) * back; c = mix(c, c * [0.60, 0.48, 0.42], 0.75 * f)
    for s, t in ((31, 0.62), (32, -0.70)): q = p[:, 2] + t * p[:, 0]; w = np.abs(noise(np.stack([q, 0.12 * p[:, 0], 0 * q], 1), 0.0062, s, 2)); f = step(0.10, 0.0, w) * back; h = h - 0.0006 * f; c = mix(c, c * [0.78, 0.70, 0.66], 0.5 * f)
    front = step(-0.02, -0.05, p[:, 1]); w = np.abs(noise(p * [1, 1, 0.35], 0.010, 33, 2)); f = step(0.10, 0.0, w) * front * step(1.50, 1.46, p[:, 2]); h = h - 0.0009 * f; c = mix(c, c * 0.72, 0.5 * f)                     # loose skin at the throat
    k = hairline(p); g, r = strands(p); stub = step(0.35, 0.75, noise(p, 0.0016, 41, 1)) * step(-0.012, 0.0, k) * 0.55; c = mix(c, hair_colour(0.55 + 0 * r), stub * 0.6)                                                      # stubble round the hairline and where he was shaved
    shaved = step(0.0, 0.02, -(p[:, 1] + 0.045)) * step(1.55, 1.58, p[:, 2]); c = mix(c, c * [0.80, 0.80, 0.82], 0.45 * shaved); a = step(-0.0015, 0.0065, k + 0.006 * g); light = 0.60 + 0.42 * g + 0.10 * noise(p, 0.03, 42) - 0.10 * step(0.03, 0.0, r); c = mix(c, hair_colour(light), a); h = h + a * (0.0011 * g + 0.0006)
    sh.rgb[Y, X] = c; sh.h[Y, X] = h; sh.rough[Y, X] = 0.56 - 0.06 * n1 + a * 0.02; sh.full[Y, X] = True; sh.per[Y, X] = scale

def paint_ear(sh, X, Y, p, scale, k):
    """k: 1 on the ear itself, 0 where it grows out of the head."""
    paint_head(sh, X, Y, p, scale); c, h = sh.rgb[Y, X], sh.h[Y, X]; k = step(0.35, 0.95, k); n = noise(p, 0.010, 51); deep = np.clip((0.083 - np.abs(p[:, 0])) / 0.014, 0, 1); e = mix(SKIN, BLOOD, np.clip(0.50 + 0.30 * n + 0.25 * deep, 0, 1)); e = mix(e, e * [0.62, 0.50, 0.46], 0.55 * deep); e = mix(e, PALE, 0.25 * step(0.2, 0.6, noise(p, 0.02, 52)))
    sh.rgb[Y, X] = mix(c, e * (1 + 0.05 * noise(p, 0.0022, 53, 2)[:, None]), k); sh.h[Y, X] = h * (1 - k) + k * 0.0004 * noise(p, 0.004, 54, 2); sh.rough[Y, X] = 0.52

def paint_braid(sh):
    """The braid as one sees it from in front, two turns of it: which strand lies on top, how round it is, the hairs that follow it. Lengths in half widths."""
    x0, y0, x1, y1 = BRAID; k = 3; y, x = np.mgrid[0:(y1 - y0) * k, 0:(x1 - x0) * k] + 0.5; u, v = x / (x1 - x0) / k * 2.30 - 1.15, y / (y1 - y0) / k; H, C, G = np.full(u.shape, -1.0), np.zeros(u.shape), np.zeros(u.shape)
    for i in range(3):
        f = 2 * np.pi * (2 * v + i / 3); c = (u - 0.52 * np.sin(f)) / 0.60; z = 0.34 * np.sin(2 * f) + 0.46 * np.sqrt(np.clip(1 - c * c, 0, 1)); z = np.where(np.abs(c) < 1, z, -1); q = np.stack([c * 0.5 + 0.04 * np.sin(f * 2 + i), np.cos(2 * np.pi * v) * 0.12 + 7 * i, np.sin(2 * np.pi * v) * 0.12], -1); g = 0.55 * noise(q, [0.035, 0.12, 0.12], 61, 2) + 0.45 * noise(q, [0.12, 0.12, 0.12], 62, 2); top = z > H; H, C, G = np.where(top, z, H), np.where(top, c, C), np.where(top, g, G)
    full = H > -0.9; i = distance_transform_edt(~full, return_distances=False, return_indices=True); H, C, G = (a[i[0], i[1]] for a in (H, C, G)); deep = np.clip((gaussian_filter(np.maximum(H, -0.3), 16 * k / 3, mode="nearest") - H) / 0.5, 0, 1); small = lambda a: a.reshape(y1 - y0, k, x1 - x0, k, *a.shape[2:]).mean((1, 3)); rgb = small(hair_colour(0.66 + 0.42 * G - 0.30 * np.abs(C) ** 3)) * (1 - 0.72 * small(deep))[..., None]
    sh.rgb[y0:y1, x0:x1] = rgb; w = (x1 - x0) / 2.30; sh.h[y0:y1, x0:x1] = small(H + 0.035 * G); sh.per[y0:y1, x0:x1] = w; sh.rough[y0:y1, x0:x1] = 0.55; sh.full[y0:y1, x0:x1] = True

def paint_locks(sh, tiles=8, seed=4):
    """Loose hair: strips of single hairs, the roots at the upper edge; from thick to hardly anything."""
    r = np.random.default_rng(seed); x0, y0, x1, y1 = LOCKS; k = 3; W, H = (x1 - x0) // tiles, y1 - y0; y, x = np.mgrid[y0:y1, x0:x1]; sh.rgb[y, x] = hair_colour(np.full(y.shape, 0.62)); sh.per[y, x] = 1500
    for t in range(tiles):
        n = [90, 64, 46, 34, 24, 16, 10, 6][t]; im = Image.new("L", (W * k, H * k)); val = Image.new("L", im.size, 150); d, e = ImageDraw.Draw(im), ImageDraw.Draw(val)
        for i in range(n):
            a = r.uniform(0.16, 0.84); b = np.clip(a + r.normal(0, 0.10), 0.06, 0.94); end = r.uniform(0.55, 0.98) if t < 6 else r.uniform(0.35, 0.95); s = np.linspace(0, end, 30); X = (a + (b - a) * s ** 0.8 + 0.022 * np.sin(s * r.uniform(3, 8) + r.uniform(0, 6))) * W * k; tone = int(r.choice([96, 140, 175, 205])); w = r.uniform(2.6, 4.4)
            for j in range(29): p = [(X[j], s[j] * H * k), (X[j + 1], s[j + 1] * H * k)]; z = max(1, int(round(w * (1 - 0.55 * s[j] / end)))); d.line(p, fill=255, width=z); e.line(p, fill=tone, width=z + 2)
        A = np.asarray(im, float).reshape(H, k, W, k).mean((1, 3)) / 255; C = np.asarray(val, float).reshape(H, k, W, k).mean((1, 3)) / 255; A = np.clip(A * 1.35, 0, 1); X0 = x0 + t * W; sh.a[y0:y1, X0:X0 + W] = A; sh.rgb[y0:y1, X0:X0 + W] = hair_colour(C ** 1.1); sh.h[y0:y1, X0:X0 + W] = 0.0004 * gaussian_filter(A * C, 0.6)
    sh.full[y, x] = True; sh.rough[y, x] = 0.55


# ---------------------------------------------------------------- putting him together
class Head:
    def __init__(s, m, bones):
        s.m, s.bones = m, bones; f = [m.f[i] for i in m.faces("body")]; c = np.array([m.v[q].mean(0) for q in f]); F = np.array([q for q, k in zip(f, c) if k[2] > 1.385 and abs(k[0]) < 0.115 and len(q) == 4]); lying = m.skin(bones); u, F = np.unique(F, return_inverse=True); F = F.reshape(-1, 4); s.ear0 = B_ear(m)[u]; tag = np.stack([s.ear0, 0 * s.ear0, 0 * s.ear0], 1)
        (s.V, s.P, tag), s.Q = finer(m.v[u], F, (lying[u], tag)); s.ear = tag[:, 0]; s.to = bones["head"]
        s.n = B.normals(s.V, tris(s.Q))
    def bed(s, p, b="head"): A = s.m and s.bones[b]; return np.asarray(p) @ A[:3, :3].T + A[:3, 3]

def B_ear(m):
    import gzip; from scipy.spatial import ConvexHull
    out = np.zeros(len(m.v)); 
    for k in "lr":
        a = np.array([[float(q) for q in l.split()] for l in gzip.open(f"{B.MPFB}/targets/ears/{k}-ear-scale-incr.target.gz", "rt") if l.strip() and l[0] != "#"]); j = a[:, 0].astype(int); out[j[(np.linalg.norm(a[:, 1:], axis=1) > 0.075) & (np.abs(m.v[j, 0]) > 0.070)]] = 1
        rim = m.v[(out > 0) & (np.sign(m.v[:, 0]) == (1 if k == "l" else -1))][:, 1:]; h = ConvexHull(rim).equations; near = np.flatnonzero((np.abs(m.v[:, 0]) > 0.066) & (np.abs(m.v[:, 0]) < 0.11) & (np.sign(m.v[:, 0]) == (1 if k == "l" else -1))); out[near[(m.v[near][:, 1:] @ h[:, :2].T + h[:, 2] < 0.0005).all(1)]] = 1
    return out

# the edge of the linen, seen from the axis of the head: angle from the nose in degrees, height
RIM = np.array([(0, 1.636), (24, 1.634), (46, 1.624), (62, 1.600), (69, 1.570), (71, 1.540), (68, 1.512), (58, 1.490), (42, 1.474), (22, 1.462), (0, 1.458)])
AXIS = -0.040

def linen(H, rings=26, around=112):
    from embreex.rtcore_scene import EmbreeScene; from embreex.mesh_construction import TriangleMesh
    loop = np.concatenate([RIM, RIM[-2:0:-1] * [-1, 1]]); s = np.r_[0, np.cumsum(np.hypot(*(np.diff(np.vstack([loop, loop[:1]]), axis=0) / [650, 1]).T))]; q = np.linspace(0, s[-1], around, endpoint=False); L = np.stack([np.interp(q, s, np.r_[loop[:, i], loop[0, i]]) for i in (0, 1)], 1); L = gaussian_filter1d(L, 2.0, axis=0, mode="wrap"); mid = np.array([0, 1.545]); rho = np.linspace(0, 1, rings + 1)[1:]
    A = mid + (L - mid) * rho[:, None, None]; A = np.concatenate([np.broadcast_to(mid, (1, around, 2)), A]); a, z = np.radians(A[..., 0]), A[..., 1]; D = np.stack([np.sin(a), -np.cos(a), 0 * a], -1); O = np.stack([0 * z, 0 * z + AXIS, z], -1); sc = EmbreeScene(); TriangleMesh(sc, H.V[tris(H.Q)].astype(np.float32)); o = (O + D * 0.35).reshape(-1, 3).astype(np.float32); hit = sc.run(o, -D.reshape(-1, 3).astype(np.float32), output=1); r = (0.35 - np.minimum(hit["tfar"], 0.35)).reshape(z.shape); floor = r.copy()
    hole = r < 0.055; floor[hole] = np.nan; good = ~np.isnan(floor); i = distance_transform_edt(~good, return_distances=False, return_indices=True); floor = floor[i[0], i[1]] - 0.004 * hole; soft = lambda x, n: np.concatenate([gaussian_filter1d(gaussian_filter1d(x, n, axis=1, mode="wrap"), n * 0.6, axis=0, mode="nearest")])
    taut = floor.copy()
    for _ in range(420): t2 = taut.copy(); t2[1:-1] = (taut[:-2] + taut[2:] + np.roll(taut, 1, 1)[1:-1] + np.roll(taut, -1, 1)[1:-1]) / 4; t2[0] = taut[1].mean(); taut = np.maximum(t2, floor)                      # drawn tight, it rests on brow, nose, cheekbones and chin and hollows out over the eyes and the mouth
    r = np.maximum(0.62 * taut + 0.38 * soft(floor, 2.2), floor) + 0.0032; th = np.arange(around) * 2 * np.pi / around; R = np.r_[0, rho][:, None]; pull = 0.0030 * step(0.45, 1.0, R + 0.18 * np.sin(th * 7 + 2) + 0.10 * np.sin(th * 13)) * (np.sin(th * 19 + 1.6 * np.sin(th * 5)) * (0.55 + 0.45 * np.sin(th * 4 + 1)) + 0.4 * np.sin(th * 41 + 2 * np.sin(th * 3))) + 0.0022 * R * noise(np.stack([np.cos(th) * np.ones_like(R) * 3, np.sin(th) * np.ones_like(R) * 3, R * np.ones_like(th)], -1), 0.8, 71); r = r + pull * step(1.0, 0.93, R) ; r[-1] = floor[-1] + 0.0022; r[0] = r[0].mean()
    P = O + D * r[..., None]; n = np.arange(around); q = np.array([(k * around + i, k * around + (i + 1) % around, (k + 1) * around + (i + 1) % around, (k + 1) * around + i) for k in range(rings) for i in n]); flat = np.stack([a * 0.10, z], -1); V = P.reshape(-1, 3); face = V[q]; g = np.cross(face[:, 2] - face[:, 0], face[:, 3] - face[:, 1]); q = q[:, ::-1] if (g * D.reshape(-1, 3)[q[:, 0]]).sum() < 0 else q; return V, q, flat.reshape(-1, 2), P[-1], P[-2], D[-1]


def rope(start, way, solid, box, long=0.47, n=60, seconds=3.0, r0=0.010):
    """The braid as a cord that falls: over the pillow (box), the robe and the head (solid: points and outward directions), onto the mattress."""
    d = long / (n - 1); x = start + np.outer(np.arange(n) * d, way / np.linalg.norm(way)); p = x.copy(); pts, nor = solid; tree = cKDTree(pts); dt = 1 / 600; rad = np.linspace(r0, r0 * 0.65, n)
    for s in range(int(seconds / dt)):
        v = (x - p) * 0.992; p = x.copy(); x = x + v; x[:, 2] -= 9.8 * dt * dt; x[:4] = start + np.outer(np.arange(4) * d, way / np.linalg.norm(way))
        for _ in range(14):
            for o in (0, 1): e = x[o + 1::2] - x[o:-1:2][:len(x[o + 1::2])]; l = np.linalg.norm(e, axis=1, keepdims=True); k = (l - d) / l / 2 * e; x[o:-1:2][:len(e)] += k; x[o + 1::2] -= k
            b = x[2:] + x[:-2] - 2 * x[1:-1]; x[1:-1] += b * 0.12; x[2:] -= b * 0.06; x[:-2] -= b * 0.06; x[:4] = start + np.outer(np.arange(4) * d, way / np.linalg.norm(way))
        dist, j = tree.query(x); out = ((x - pts[j]) * nor[j]).sum(1) - rad - 0.003; m = (out < 0) & (out > -0.05) & (dist < 0.06); x[m] -= out[m][:, None] * nor[j[m]]; m2 = m
        lo, hi = box; q = x + [0, 0, 0]; ins = (q[:, 0] > lo[0] - rad) & (q[:, 0] < hi[0] + rad) & (q[:, 1] > lo[1]) & (q[:, 1] < hi[1]) & (q[:, 2] < hi[2] + rad); side = np.minimum(q[:, 0] - (lo[0] - rad), 9); up = hi[2] + rad - q[:, 2]; a = ins & (up <= side); x[a, 2] = (hi[2] + rad)[a]; c = ins & (up > side); x[c, 0] = (lo[0] - rad)[c]; g = x[:, 2] < rad; x[g, 2] = rad[g]; t = a | c | g | m2; p[t] = x[t] - (x[t] - p[t]) * 0.35
    return x

def frames(x, up=(0, 0, 1)):
    t = np.gradient(x, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); n = np.empty_like(x); u = np.asarray(up, float)
    for i in range(len(x)): u = u - t[i] * (u @ t[i]); u /= np.linalg.norm(u); n[i] = u
    return t, n, np.cross(t, n)

def braid(x, r, sides=8, turn=8):
    """A flat cord along the line x, r half as wide at every point, with the picture of the braid on both sides. Its edges swell where a strand comes round."""
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(x, axis=0), axis=1))]; f = np.r_[0, np.cumsum(np.diff(s) / (3.95 * (r[1:] + r[:-1]) / 2))]; parts = int(np.ceil(f[-1] / 2)); V, T, U = [], [], []; t, nn, bb = frames(x); w = np.arange(sides + 1) * 2 * np.pi / sides
    for k in range(parts):
        q = np.linspace(2 * k, min(2 * k + 2, f[-1]), 2 * turn + 1); at = lambda a: np.stack([np.interp(q, f, a[:, i]) for i in range(3)], 1); c, n, b, R = at(x), at(nn), at(bb), np.interp(q, f, r); e = 2 * np.pi * (q[:, None] + np.arange(3) / 3); right, left = (np.max(j * 0.52 * np.sin(e), 1) + 0.60 for j in (1, -1)); wide = np.where(np.cos(w) >= 0, right[:, None], left[:, None]) * np.cos(w); high = 0.62 * np.sign(np.sin(w)) * np.abs(np.sin(w)) ** 0.8
        ring = c[:, None] + b[:, None] * (wide * R[:, None])[..., None] + n[:, None] * (high * R[:, None])[..., None]; o = sum(map(len, V)); V.append(ring.reshape(-1, 3)); m = len(q); u = np.where(np.arange(sides + 1) <= sides // 2, 1, -1)[None] * wide; u = np.where(np.arange(sides + 1)[None] <= sides // 2, wide, -wide); v = np.broadcast_to(((q - 2 * k) / 2)[:, None], u.shape)
        U.append(np.stack([(BRAID[0] + (u + 1.15) / 2.30 * (BRAID[2] - BRAID[0])) / SIZE, 1 - (BRAID[1] + 1 + v * (BRAID[3] - BRAID[1] - 2)) / SIZE], -1).reshape(-1, 2)); i, j = np.meshgrid(np.arange(m - 1), np.arange(sides), indexing="ij"); a = o + i * (sides + 1) + j; T += [np.stack([a, a + sides + 1, a + sides + 2], -1).reshape(-1, 3), np.stack([a, a + sides + 2, a + 1], -1).reshape(-1, 3)]
    return np.concatenate(V), np.concatenate(T), np.concatenate(U)

def locks(root, way, up, long, wide, rng, tiles, seg=3, fall=0.25, lift=0.002):
    """Narrow bands with single hairs on them. root, way, up: where each begins, where it goes and which way is outwards."""
    V, T, U = [], [], []; W = 1 / 8
    for p, d, n, l, w in zip(root, way, up, long, wide):
        k = int(rng.choice(tiles)); s = np.linspace(0, 1, seg + 1); d = d / np.linalg.norm(d); b = np.cross(d, n); b /= np.linalg.norm(b) + 1e-9; a = rng.normal(0, 0.35); b = b * np.cos(a) + np.cross(d, b) * np.sin(a); line = p + np.outer(s * l, d) + np.outer(np.sin(s * np.pi * 0.8) * lift * 3 + lift * s, n) + np.outer(s ** 2 * l * fall, [0, 0, -1]) + np.outer(s ** 2 * l * rng.normal(0, 0.12), b); o = len(V) * (seg + 1) * 2
        V.append(np.stack([line - b * w / 2, line + b * w / 2], 1).reshape(-1, 3)); u0, u1 = (k + 0.06) * W, (k + 0.94) * W; u0, u1 = (u1, u0) if rng.random() < 0.5 else (u0, u1); v = 1 - (LOCKS[1] + 2 + s * (LOCKS[3] - LOCKS[1] - 6)) / SIZE; U.append(np.stack([np.stack([0 * v + u0, v], 1), np.stack([0 * v + u1, v], 1)], 1).reshape(-1, 2)); T += [(o + 2 * i, o + 2 * i + 1, o + 2 * i + 3) for i in range(seg)] + [(o + 2 * i, o + 2 * i + 3, o + 2 * i + 2) for i in range(seg)]
    return np.concatenate(V), np.array(T), np.concatenate(U)


def legs(m, bones, robe):
    """What the robe leaves free: old trousers, tied at the ankles, and cloth socks, both filled out. robe: points and outward directions; the trousers stay below it."""
    from scipy.sparse import coo_matrix; from scipy.spatial import ConvexHull
    V = m.v; F = np.array([m.f[i] for i in m.faces("body") if V[m.f[i], 2].max() < 0.36 and len(m.f[i]) == 4]); lying = m.skin(bones); u, F = np.unique(F, return_inverse=True); F = F.reshape(-1, 4); (v, p), Q = finer(V[u], F, (lying[u],)); T = tris(Q); side = np.sign(v[:, 0])
    e = np.unique(np.sort(np.concatenate([Q[:, [0, 1]], Q[:, [1, 2]], Q[:, [2, 3]], Q[:, [3, 0]]]), 1), axis=0); N = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(v),) * 2).tocsr(); d = np.maximum(np.asarray(N.sum(1)).ravel(), 1)[:, None]; toe = step(-0.05, -0.09, v[:, 1])[:, None] * step(0.085, 0.065, v[:, 2])[:, None]
    for s, b in ((-1, "R"), (1, "L")):                                                                                                         # cloth does not follow the toes: the front of the foot is as round as a sack
        front = np.flatnonzero((side == s) & (v[:, 1] < -0.040) & (v[:, 2] < 0.090)); h = ConvexHull(v[front]).equations; x = v.copy(); k = step(-0.045, -0.080, v[front, 1])[:, None]; tip = v[front, 1].min() + 0.035; xm = v[front, 0].mean(); A = bones["foot." + b]
        for _ in range(90):
            y = (N @ x / d)[front] * 0.8 + x[front] * 0.2; mid = np.stack([np.full(len(y), xm), np.maximum(y[:, 1], tip), np.full(len(y), 0.020)], 1); w = y - mid; l = np.linalg.norm(w, axis=1, keepdims=True) + 1e-9; w /= l; a = w @ h[:, :3].T; far = np.where(a > 1e-6, -(mid @ h[:, :3].T + h[:, 3]) / np.maximum(a, 1e-6), 9).min(1)[:, None]; x[front] = v[front] * (1 - k) + (mid + w * far) * k
        p[front] = p[front] * (1 - k) + (x[front] @ A[:3, :3].T + A[:3, 3]) * k
    for _ in range(6): p = p + (N @ p / d - p) * (0.15 + 0.45 * toe)
    n = B.normals(p, T); z = v[:, 2]; a = np.arctan2(v[:, 1] - 0.02, (v[:, 0] - side * 0.13)); sock = 0.0050 + 0.0026 * noise(np.stack([v[:, 0], v[:, 1] * 0.7, z * 1.6], 1), 0.020, 81, 2); g = step(0.150, 0.175, z); leg = 0.008 + 0.010 * step(0.16, 0.22, z) + 0.0060 * noise(np.stack([a * 0.7, side, z * 9], 1), 0.62, 82, 2) * step(0.155, 0.21, z) + 0.004 * np.sin(a * 11 + side) * np.exp(-((z - 0.168) / 0.022) ** 2)
    p = p + n * (sock * (1 - g) + leg * g)[:, None];
    for _ in range(12): p = p + (N @ p / d - p) * 0.5 * toe
    dist, j = cKDTree(robe[0]).query(p); o = ((p - robe[0][j]) * robe[1][j]).sum(1) + 0.004; low = (o > 0) & (dist < 0.05) & (z > 0.16); p[low] -= (o[:, None] * robe[1][j])[low]
    k = v[Q][:, :, 2].mean(1) > 0.156; band = []
    for s in (-1, 1): r = [p[j] + n[j] * 0.003 for j in [np.flatnonzero((side == s) & (np.abs(z - 0.158) < 0.016) & (np.abs((a - q + np.pi) % (2 * np.pi) - np.pi) < 0.30)) for q in np.linspace(-np.pi, np.pi, 17)[:-1]] if len(j)]; band.append(np.array([q.mean(0) for q in r]))
    return p, Q[k], Q[~k], band


def collar(H, m, bones, up=(-0.004, 0.030), around=40):
    """The standing collar of his white undershirt: a band round the neck, a finger's breadth away from it."""
    from embreex.rtcore_scene import EmbreeScene; from embreex.mesh_construction import TriangleMesh
    k = (H.ear[H.Q].max(1) < 0.01) & (H.V[H.Q][:, :, 2].mean(1) < 1.50); sc = EmbreeScene(); TriangleMesh(sc, H.P[tris(H.Q[k])].astype(np.float32)); A = bones["neck01"]; a = np.arange(around) * 2 * np.pi / around; h = np.linspace(*up, 5); M, Z = np.meshgrid(a, h); D = np.stack([np.sin(M), np.cos(M), 0 * M], -1); mid = np.stack([0 * M, -0.028 - 0.45 * (Z), 1.428 + Z - 0.010 * np.cos(M) * 0 - 0.022 * (1 - np.cos(M)) / 2], -1); o, d = mid @ A[:3, :3].T + A[:3, 3], D @ A[:3, :3].T
    hit = sc.run(o.reshape(-1, 3).astype(np.float32), d.reshape(-1, 3).astype(np.float32), output=1); r = np.where(hit["primID"] >= 0, hit["tfar"], np.nan).reshape(M.shape); r = np.where(np.isnan(r) | (r > 0.12), np.nanmedian(r), r); r = gaussian_filter1d(gaussian_filter1d(r, 1.5, axis=1, mode="wrap").max(0), 1.0, mode="wrap") * np.ones((5, 1)) + 0.0045 + 0.0010 * np.sin(M * 5 + 1) - 0.0020 * np.array([1, 0.3, 0, 0.2, 0.6])[:, None]; p = o + d * r[..., None]; inn = o[3:4] + d[3:4] * (r[3:4, :, None] - 0.0035); p = np.concatenate([p, inn]); i, j = np.meshgrid(np.arange(5), np.arange(around), indexing="ij"); j2 = (j + 1) % around; q = np.stack([i * around + j, i * around + j2, (i + 1) * around + j2, (i + 1) * around + j], -1).reshape(-1, 4); V = p.reshape(-1, 3); g = np.cross(V[q][:, 2] - V[q][:, 0], V[q][:, 3] - V[q][:, 1]); q = q[:, ::-1] if (g[:160] * d.reshape(-1, 3)[q[:160, 0]]).sum() < 0 else q
    return V, q


def main(out):
    m = B.Man(); bones = m.pose(B.turns(m, B.SLEEP), B.lie(m)); H = Head(m, bones); sh = Sheet(); A = bones["head"]; put = lambda p: np.asarray(p) @ A[:3, :3].T + A[:3, 3]; turn = lambda d: np.asarray(d) @ A[:3, :3].T; G = {}; rng = np.random.default_rng(3)
    V, P, Q = H.V, H.P, H.Q; ear = H.ear[Q].mean(1) > 0.5; c = V[Q].mean(1); ang = np.degrees(np.arctan2(c[:, 0], -(c[:, 1] - AXIS))); L = np.concatenate([RIM, RIM[-2:0:-1] * [-1, 1]])
    under = within(L, np.stack([ang / 0.92, 1.545 + (c[:, 2] - 1.545) / 0.90], 1)) & (c[:, 1] < -0.03) & ~ear; inner = (np.abs(c[:, 0]) < 0.03) & (c[:, 1] > -0.115) & (c[:, 1] < 0.0) & (c[:, 2] > 1.47) & (c[:, 2] < 1.56)             # the inside of the mouth
    # skin and hair: one surface, a little thicker where there is hair
    k = ~ear & ~under & ~inner & (c[:, 2] > 1.40); hair = step(-0.001, 0.010, hairline(V)); d = np.linalg.norm(V - ROOT, axis=1); thick = hair * (0.0042 + 0.0075 * np.exp(-(d / 0.030) ** 2)) + 0.0008 * hair * strands(V)[0]; P2 = P + B.normals(P, tris(Q)) * thick[:, None]
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; u, q = take(V, Q, k); lab = connected_components(coo_matrix((np.ones(q.size), (np.repeat(q[:, 0], 4), q.ravel())), shape=(len(u),) * 2), directed=False)[1][q[:, 0]]; k = np.flatnonzero(k)[lab == np.bincount(lab).argmax()]; u, q = take(V, Q, k); uv = unwrap(V[u], q, lambda a, b: abs(a[0]) < 1e-4 and abs(b[0]) < 1e-4 and a[1] < -0.03 and b[1] < -0.03); w = uv.reshape(-1, 2); w = w - w.min(0); s = min((HEAD[2] - HEAD[0]) / np.ptp(w[:, 0]), (HEAD[3] - HEAD[1]) / np.ptp(w[:, 1])); print(f"head: {len(q)} faces, {1000 / s:.2f} mm a pixel"); px = (w * s * [1, -1] + [HEAD[0], HEAD[3]]).reshape(-1, 4, 2); T = tris(q); uT = np.concatenate([px[:, [0, 1, 2]], px[:, [0, 2, 3]]]); X, Y, p = sh.lay(uT, V[u], T); paint_head(sh, X, Y, p, s)
    G["skin"] = dict(v=P2[u][q].reshape(-1, 3), q=np.arange(q.size).reshape(-1, 4), uv=px.reshape(-1, 2) / SIZE * [1, -1] + [0, 1], n=B.normals(P2, tris(Q))[u][q].reshape(-1, 3))
    u, q = take(V, Q, ear); s = 1560; e = V[u]; px = np.stack([EAR[0] + (e[:, 1] - e[:, 1].min()) * s, EAR[3] - (e[:, 2] - e[:, 2].min()) * s], 1); print("ears", len(q), px.min(0).round(), px.max(0).round()); T = tris(q); T1 = T[e[T][:, :, 0].mean(1) > 0]; X, Y, p = sh.lay(px[T1], e, T1); tag = sh.lay(px[T1], np.repeat(H.ear[u][:, None], 3, 1), T1)[2][:, 0]; paint_ear(sh, X, Y, p, s, tag); G["ears"] = dict(v=P[u], q=q, uv=px / SIZE * [1, -1] + [0, 1], n=B.normals(P, tris(Q))[u])
    # linen in the place of a face, sewn on with coarse thread
    v, q, flat, rim, rim2, D = linen(H); G["linen"] = dict(v=put(v), q=q, pc=np.stack([flat[:, 0], 0 * flat[:, 0], flat[:, 1]], 1)); G["hem"] = dict(ring=put(rim + D * 0.0008), r=0.0024); ss = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([rim, rim[:1]]), axis=0), axis=1))]; n = 40; at = lambda R, a: np.stack([np.interp(a % ss[-1], ss, np.r_[R[:, i], R[0, i]]) for i in range(3)], 1); a = np.arange(n) * ss[-1] / n + rng.normal(0, 0.0012, n); inw = at(rim2, a) - at(rim, a); inw /= np.linalg.norm(inw, axis=1, keepdims=True); out_ = at(D, a); a2 = a + 0.0035 + rng.normal(0, 0.001, n); long = rng.uniform(0.006, 0.0085, n)[:, None]
    skin = cKDTree(V[~(H.ear > 0.5)]); sn = H.n[~(H.ear > 0.5)]; sv = V[~(H.ear > 0.5)]; e1 = at(rim, a) - inw * long; j = skin.query(e1)[1]; e1 = e1 - sn[j] * ((e1 - sv[j]) * sn[j]).sum(1, keepdims=True) + sn[j] * 0.0004; e0 = at(rim, a2) + inw * long * 0.9 + out_ * 0.0010; G["stitch"] = dict(a=put(e0), b=put((e0 + e1) / 2 + out_ * 0.0026), c=put(e1))
    # the cap's place: the middle of its rim, its height along z
    f, b = np.array([0, -0.140, 1.634]), np.array([0, 0.074, 1.588]); z = np.cross([1, 0, 0], b - f); z /= np.linalg.norm(z); C = np.eye(4); C[:3, 0] = [1, 0, 0]; C[:3, 1] = np.cross(z, [1, 0, 0]); C[:3, 2] = z; C[:3, 3] = (f + b) / 2; G["cap"] = dict(M=A @ C, half=np.array([0.0790, np.linalg.norm(b - f) / 2, 1.0]))
    # the braid falls over the pillow
    R = np.load(f"{out}/robe.npz"); rn = B.normals(R["x"], R["tris"]); cen = cKDTree(R["body"]); j = cen.query(R["x"])[1]; bn = B.normals(R["body"], R["body_t"]); flip = np.sign(np.median((rn * bn[j]).sum(1))); solid = np.concatenate([R["x"], P]), np.concatenate([rn * flip, B.normals(P, tris(Q))]); st = put(ROOT + [0, 0.010, -0.004]); x = rope(st, turn([0, 0.42, -0.90]), solid, (np.array([0.740, -0.245, 0]), np.array([0.960, 0.225, 0.118]))); r = np.interp(np.linspace(0, 1, len(x)), [0, 0.06, 0.8, 0.97, 1], [0.0125, 0.0112, 0.0074, 0.0058, 0.0050]); t0 = (x[1] - x[0]) / np.linalg.norm(x[1] - x[0]); x = np.concatenate([x[0] - t0 * np.array([[0.030], [0.020], [0.010]]), x]); r = np.r_[0.0090, 0.0110, 0.0122, r]; cut = 55; bv, bt, bu = braid(x[:cut], r[:cut]); G["braid"] = dict(v=bv, t=bt, uv=bu); G["tie"] = dict(line=x[cut - 5:cut], r=np.array([0.0062])); print("braid ends at", x[-1].round(3), "root", st.round(3))
    # loose hair: at the edge of the nape, round the ears, along the braid, its end
    k = hairline(V); m1 = np.flatnonzero((np.abs(k) < 0.0045) & (V[:, 2] < 1.60) & (V[:, 1] > -0.05) & (H.ear < 0.01)); m1 = rng.choice(m1, min(64, len(m1)), replace=False); way = (ROOT - V[m1]) * 0.35 + [0, 0.004, -0.030] + rng.normal(0, 0.010, (len(m1), 3)); way -= H.n[m1] * (way * H.n[m1]).sum(1, keepdims=True); n = len(m1); a = [(put(V[m1] + H.n[m1] * 0.0008), turn(way), turn(H.n[m1]), rng.uniform(0.018, 0.040, n), rng.uniform(0.010, 0.018, n), [3, 4, 5, 6, 7])]
    i = rng.integers(3, cut - 4, 16); t, nn, bb = frames(x); g = rng.uniform(0, 2 * np.pi, 16)[:, None]; o = nn[i] * np.sin(g) + bb[i] * np.cos(g); a.append((x[i] + o * r[i][:, None] * 0.7, t[i] + o * 0.35, o, rng.uniform(0.02, 0.045, 16), rng.uniform(0.007, 0.012, 16), [5, 6, 7])); g = np.arange(9)[:, None] * 0.7; o = nn[cut - 1] * np.sin(g) + bb[cut - 1] * np.cos(g); a.append((np.repeat(x[cut - 1:cut], 9, 0) + o * 0.002, t[cut - 1] + o * 0.12, o, rng.uniform(0.05, 0.075, 9), np.full(9, 0.014), [1, 2, 3])); L = [locks(*q[:5], rng, q[5]) for q in a]; k = np.cumsum([0] + [len(q[0]) for q in L]); G["locks"] = dict(v=np.concatenate([q[0] for q in L]), t=np.concatenate([q[1] + o for q, o in zip(L, k)]), uv=np.concatenate([q[2] for q in L]))
    G["collar"] = dict(zip("vq", collar(H, m, bones))); p, q1, q2, band = legs(m, bones, (R["x"], rn * flip)); G["trousers"], G["socks"] = dict(v=p, q=q1), dict(v=p, q=q2); G["ties"] = dict(a=band[0], b=band[1])
    paint_braid(sh); paint_locks(sh); sh.finish(os.path.join(HERE, "..", "sheets")); np.savez(f"{out}/head.npz", **{f"{a}.{b}": v for a, d in G.items() for b, v in d.items()}, solid=solid[0], solid_n=solid[1])


if __name__ == "__main__": ap = argparse.ArgumentParser(); ap.add_argument("--out", required=True); main(ap.parse_args().out)
