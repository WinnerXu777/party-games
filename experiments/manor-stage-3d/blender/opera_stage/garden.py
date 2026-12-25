"""The garden: shaped ground and ponds, scholar's rocks, pines, willows, maples, bamboo, potted pines and ground cover."""
import math
import numpy as np
from . import kit
from .kit import Builder, Geo, T, S, Rx, Ry, Rz, rbox, revolve, tube, sheet, ball, join, place, scatter, frame, unit

PI = math.pi
rng = np.random.default_rng(77)
WATER = -0.62


# ------------------------------------------------------------------ ground
def _noise2(x, y, scale, seed, octaves=4):
    """Smooth value noise at arbitrary points."""
    out = np.zeros(np.shape(x)); amp = 1.0; tot = 0
    for o in range(octaves):
        r = np.random.default_rng(seed + o).random((64, 64)); u = np.asarray(x) / scale * 2 ** o; v = np.asarray(y) / scale * 2 ** o; i = np.floor(u).astype(int); j = np.floor(v).astype(int); f = u - i; g = v - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g)
        out += amp * (r[i % 64, j % 64] * (1 - f) * (1 - g) + r[(i + 1) % 64, j % 64] * f * (1 - g) + r[i % 64, (j + 1) % 64] * (1 - f) * g + r[(i + 1) % 64, (j + 1) % 64] * f * g); tot += amp; amp *= 0.5
    return out / tot

def pond(x, y):
    """Signed measure of the ponds: below 0 is water, about metres near the shore."""
    x = np.asarray(x, float); y = np.asarray(y, float); d = np.full(np.shape(x), 99.0)
    for sx in (-1, 1): e = np.hypot((x - sx * 17.6) / 5.4, (y + 2.6) / 9.6) - 1; d = np.minimum(d, e * 5.2)
    return d + (_noise2(x, y, 4.2, 5) - 0.5) * 2.6

def height(x, y):
    base = -0.13 + 0.22 * (_noise2(x, y, 7.0, 21) - 0.5) + 0.05 * (_noise2(x, y, 1.1, 31) - 0.5); d = pond(x, y); k = np.clip((0.9 - d) / 2.0, 0, 1); k = k * k * (3 - 2 * k); z = base * (1 - k) + (-1.45) * k
    court = np.maximum(np.abs(x) - 11.0, np.maximum(-12.05 - y, y - 12.5)); path = np.maximum(np.abs(x) - 1.7, np.maximum(-16.4 - y, y + 11.0))
    z = np.where(court < 0, -0.42, np.where(court < 0.35, np.minimum(z, -0.10), z)); return np.where(path < 0, -0.17, np.where(path < 0.3, np.minimum(z, -0.07), z))

def terrain(coll):
    n = 340; R = 46.0; u = np.linspace(-1, 1, n + 1); ax = R * (0.72 * u + 0.28 * u ** 3); X, Y = np.meshgrid(ax, ax, indexing="ij"); Z = height(X, Y); f = lambda a, b_: (a * (n + 1) + b_).ravel(); i, j = np.meshgrid(np.arange(n), np.arange(n), indexing="ij")
    b = Builder("ground"); b.add(Geo(np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1)), "earth", rnd=0.0); b.build(coll, 80)
    w = Builder("pond_water")
    for sx in (-1, 1): w.add(sheet(lambda U, V: (sx * (11.0 + 13.6 * (U if sx > 0 else 1 - U)), -15.0 + 24.0 * V, np.full_like(U, WATER)), 1, 1), "water", rnd=0.0)
    w.build(coll)


# ------------------------------------------------------------------ rocks
def _field(n, beta, seed):
    r = np.random.default_rng(seed); f = np.fft.fftfreq(n) * n; k = np.sqrt(f[:, None, None] ** 2 + f[None, :, None] ** 2 + f[None, None, :] ** 2); k[0, 0, 0] = 1; x = np.fft.ifftn(np.fft.fftn(r.standard_normal((n, n, n))) / k ** (beta / 2)).real; return (x - x.mean()) / x.std()

def scholar_rock(name, coll, seed, n=92, holes=9, squat=0.0):
    """Taihu stone (太湖石): a leaning mass of lobes, pierced by water-worn tunnels. Height about 1 unit."""
    from skimage.measure import marching_cubes
    r = np.random.default_rng(seed); g = np.linspace(-0.62, 0.62, n); z = np.linspace(-0.08, 1.16, n); X, Y, Z = np.meshgrid(g, g, z, indexing="ij"); d = np.full(X.shape, 9.0); k = 0.09; lean = r.uniform(-0.18, 0.18, 2)
    for i in range(13):
        t = i / 12; c = np.array([lean[0] * t + r.normal(0, 0.11), lean[1] * t + r.normal(0, 0.075), 0.04 + 0.84 * t * (1 - 0.45 * squat)]); q = np.array([r.uniform(0.14, 0.27), r.uniform(0.11, 0.18), r.uniform(0.12, 0.22)]) * (1.18 - 0.35 * t * (1 - 0.7 * math.sin(t * 5 + seed))); e = (np.sqrt(((X - c[0]) / q[0]) ** 2 + ((Y - c[1]) / q[1]) ** 2 + ((Z - c[2]) / q[2]) ** 2) - 1) * q.min(); h = np.clip(0.5 + 0.5 * (d - e) / k, 0, 1); d = d * (1 - h) + e * h - k * h * (1 - h)
    for i in range(holes):                                          # tunnels, mostly front to back
        c = np.array([r.uniform(-0.24, 0.24), 0, r.uniform(0.18, 0.88) * (1 - 0.4 * squat)]); a = r.normal(0, 0.45, 2); u = unit([a[0], 1.0, a[1]]); P = np.stack([X - c[0], Y - c[1], Z - c[2]], -1); al = P @ u; e = np.linalg.norm(P - al[..., None] * u, axis=-1) - r.uniform(0.030, 0.085) * (1 + 0.3 * np.sin(al * 14 + i)); e = -e; h = np.clip(0.5 - 0.5 * (d - e) / 0.05, 0, 1); d = d * (1 - h) + e * h + 0.05 * h * (1 - h)
    d += -0.036 * np.abs(_field(n, 5.0, seed + 1)) + 0.0060 * _field(n, 3.8, seed + 2) + 0.016; d = np.maximum(d, -(Z + 0.05)); v, f, _, _ = marching_cubes(d, 0.0); s = np.array([g[1] - g[0]] * 2 + [z[1] - z[0]]); v = v * s + np.array([g[0], g[0], z[0]])
    b = Builder(name); b.add(Geo(v, t=f[:, ::-1]), "taihu", rnd=0.0); ob = b.build(coll, 180); ob.data.validate(); return ob

def boulder(name, coll, seed, n=40):
    from skimage.measure import marching_cubes
    r = np.random.default_rng(seed); g = np.linspace(-1.25, 1.25, n); X, Y, Z = np.meshgrid(g, g, g, indexing="ij"); d = -np.ones(X.shape) * 9
    for i in range(11): u = unit(r.normal(0, 1, 3)); d = np.maximum(d, X * u[0] + Y * u[1] + Z * u[2] - r.uniform(0.62, 0.95))     # cut by random planes, then softened
    d = np.maximum(d, np.sqrt(X * X + Y * Y + Z * Z) - 1.05) + 0.045 * _field(n, 4.0, seed) ; v, f, _, _ = marching_cubes(d, 0.0); b = Builder(name); b.add(Geo(v * (g[1] - g[0]) + g[0], t=f[:, ::-1]), "taihu", rnd=0.0); return b.build(coll, 180)


# ------------------------------------------------------------------ trees
def limb(p, d, L, r0, r1, n=9, wander=0.25, lift=0.0, r=rng):
    """Crooked branch: returns points, radii and the end direction."""
    P = [np.asarray(p, float)]; d = unit(d); s = L / n
    for _ in range(n): d = unit(d + r.normal(0, wander, 3) * 0.5 + np.array([0, 0, lift])); P.append(P[-1] + d * s)
    return np.array(P), np.linspace(r0, r1, n + 1), d

def leaf_blade(L, w, bend=0.15, n=4, fold=0.25):
    """Lance-shaped leaf along +Y, folded on its midrib and drooping."""
    t = np.linspace(0, 1, n + 1); half = w / 2 * np.sin(np.clip(t * 0.94 + 0.03, 0, 1) ** 0.75 * PI); z = -bend * L * t ** 2; v = np.vstack([np.stack([-half, L * t, z + fold * half], 1), np.stack([0 * t, L * t, z], 1), np.stack([half, L * t, z + fold * half], 1)]); m = n + 1; q = [(k + c * m, k + (c + 1) * m, k + 1 + (c + 1) * m, k + 1 + c * m) for c in range(2) for k in range(n)]
    return Geo(v, q)

def foliage_templates(coll):
    K = {}
    def tpl(name, fn, mat, ang=70): b = Builder("tpl_" + name); fn(b, mat); K[name] = b.build(coll, ang)
    def tuft(b, m):                                                 # pine: needles fanning up and out from a twig end
        G = []
        for k in range(95): th = rng.uniform(0, 2 * PI); el = math.acos(rng.uniform(-0.12, 1.0)); L = rng.uniform(0.075, 0.115); d = np.array([math.sin(el) * math.cos(th), math.sin(el) * math.sin(th), math.cos(el)]); s = unit(np.cross(d, [0.3, 0.5, 0.8])) * 0.0011; o = d * 0.006; G.append(Geo([o - s, o + s, o + d * L], t=[(0, 1, 2)]))
        b.add(join(G), m, rnd=0.0); b.add(tube([(0, 0, -0.03), (0, 0, 0.025)], 0.005, 5), "bark_pine")
    tpl("pine_tuft", tuft, "pine_needle")
    def strand(L, seed):
        def f(b, m):
            r = np.random.default_rng(seed); t = np.linspace(0, 1, 14); P = np.stack([0.16 * L * np.sin(t * 1.5) * (1 - 0.35 * t) + 0.02 * np.sin(t * 9 + seed), 0.02 * np.sin(t * 7 + 2 * seed), 0.10 * np.sin(t * 2.2) - L * t ** 1.25], 1); b.add(tube(P, np.linspace(0.0050, 0.0014, 14), 4, caps=False), "bark_willow", rnd=0.0); G = []
            for k in range(int(34 * L)):
                u = r.uniform(0.05, 1.0); p = np.array([np.interp(u, t, P[:, j]) for j in range(3)]); a = r.uniform(0, 2 * PI); G.append(leaf_blade(r.uniform(0.07, 0.115), r.uniform(0.010, 0.015), 0.25, 3).at(T(*p), Rz(a), Rx(-r.uniform(0.75, 1.35))))
            b.add(join(G), m, rnd=0.0)
        return f
    for k, L in enumerate((1.5, 2.2, 2.9, 3.6)): tpl(f"willow_{k}", strand(L, k), "willow_leaf")
    def spray(n, L, w, droop, spread):
        def f(b, m):
            G = []
            for k in range(n): a = (k / max(n - 1, 1) - 0.5) * spread + rng.normal(0, 0.12); G.append(leaf_blade(L * rng.uniform(0.75, 1.1), w, droop, 4).at(T(rng.normal(0, 0.012), 0.02 * k, rng.normal(0, 0.012)), Rz(-a), Rx(rng.normal(-0.15, 0.25)), Ry(rng.normal(0, 0.5))))
            b.add(join(G), m, rnd=0.0); b.add(tube([(0, -0.05, 0), (0, 0.02 * n, 0.0)], 0.0022, 4), "bamboo", rnd=0.0)
        return f
    tpl("bamboo_spray", spray(7, 0.155, 0.017, 0.35, 2.0), "bamboo_leaf")
    def cluster(n, L, w, R):
        def f(b, m):
            G = []
            for k in range(n): d = unit(rng.normal(0, 1, 3) + np.array([0, 0, 0.55])); G.append(leaf_blade(L * rng.uniform(0.7, 1.15), w, 0.22, 3, 0.2).at(T(*(d * R * rng.uniform(0.4, 1.0))), Rz(math.atan2(d[1], d[0]) - PI / 2), Rx(rng.uniform(-0.6, 0.35)), Ry(rng.normal(0, 0.35))))
            b.add(join(G), m, rnd=0.0)
        return f
    tpl("shrub", cluster(42, 0.055, 0.026, 0.11), "broad_leaf")
    def maple(b, m):
        G = []
        for k in range(16):
            v = [(0, 0, 0)]; R = rng.uniform(0.032, 0.046)
            for q in range(11): a = (q / 10 - 0.5) * 4.4; rr = R * (1.0 - 0.10 * abs(a)) * (1.0 if q % 2 == 0 else 0.42); v.append((rr * math.sin(a), rr * math.cos(a), -0.12 * rr))
            d = rng.normal(0, 0.075, 3); G.append(Geo(v, t=[(0, q + 1, q + 2)[::-1] for q in range(10)]).at(T(*d), Rz(rng.uniform(0, 6.28)), Rx(rng.normal(-0.3, 0.45)), Ry(rng.normal(0, 0.45))))
        b.add(join(G), m, rnd=0.0)
    tpl("maple", maple, "maple_leaf")
    def clump(n, L, w, spread):
        def f(b, m):
            G = []
            for k in range(n):
                a = rng.uniform(0, 2 * PI); l = L * rng.uniform(0.55, 1.1); t = np.linspace(0, 1, 6); lean = rng.uniform(0.25, 1.0) * spread; y = l * lean * t; z = l * (t - 0.62 * lean * t ** 2.2); hw = w / 2 * (1 - t ** 2.2) + 0.0003; v = np.vstack([np.stack([-hw, y, z], 1), np.stack([hw, y, z], 1)]); G.append(Geo(v, [(i, i + 6, i + 7, i + 1) for i in range(5)]).at(Rz(a), T(0, rng.uniform(0, 0.02), 0)))
            b.add(join(G), m, rnd=0.0)
        return f
    tpl("grass_clump", clump(46, 0.30, 0.0055, 0.75), "grass"); tpl("turf", clump(30, 0.085, 0.0032, 0.6), "grass")
    def pad(b, m):
        g = sheet(lambda U, V: (0.24 * U * np.cos(0.12 + V * 6.04), 0.24 * U * np.sin(0.12 + V * 6.04), 0.012 * U ** 3 * (1 + 0.8 * np.sin(V * 6.04 * 5)) + 0.004 * np.cos(V * 6.04 * 11) * U), 5, 44); g.q = g.q; b.add(g, m, rnd=0.0)
    tpl("lotus_pad", pad, "lotus")
    def flower(b, m):
        for ring, (n, el, L) in enumerate(((8, 0.35, 0.085), (8, 0.75, 0.080), (6, 1.10, 0.065))): b.add(join([leaf_blade(L, 0.040, -0.55, 5, 0.5).at(Rz(k * 2 * PI / n + ring * 0.4), Rx(el)) for k in range(n)]), m, rnd=0.3)
        b.add(revolve([(0, 0), (0.012, 0.01), (0.017, 0.026), (0, 0.028)], 12), "silk_gold"); b.add(tube([(0, 0, 0), (0.01, 0, -0.18), (0, 0, -0.36)], 0.004, 6), "bamboo")
    tpl("lotus_flower", flower, "petal"); b = Builder("tpl_fallen"); b.add(leaf_blade(0.085, 0.020, -0.2, 4, 0.4), "maple_leaf", rnd=0.0); K["fallen"] = b.build(coll); return K


def pine(name, coll, K, seed, H=6.0, spread=2.3, tufts=1.0):
    """Garden pine trained in cloud layers: leaning trunk, near-level limbs, needle pads that catch light on top."""
    r = np.random.default_rng(seed); b = Builder(name + "_wood"); M = []; t = np.linspace(0, 1, 22); ph = r.uniform(0, 6); trunk = np.stack([0.16 * H * (0.55 * np.sin(t * 2.4 + ph) - 0.55 * math.sin(ph) + 0.18 * np.sin(t * 7 + ph)), 0.10 * H * (np.sin(t * 3.1 + 2 * ph) - math.sin(2 * ph)) * 0.6, H * t], 1); R = 0.032 * H * (1 - 0.78 * t) * (1 + 0.8 * np.exp(-t * 16)); b.add(tube(trunk, R, 12), "bark_pine", rnd=0.2)
    layers = 9; ga = r.uniform(0, 6)
    for k in range(layers):
        u = 0.36 + 0.60 * k / (layers - 1); p = np.array([np.interp(u, t, trunk[:, j]) for j in range(3)]); a = ga + k * 2.4 + r.normal(0, 0.3); L = spread * (1.12 - 0.72 * (u - 0.36) / 0.6) * r.uniform(0.8, 1.15); P, rad, d = limb(p, [math.cos(a), math.sin(a), 0.10], L, 0.011 * H * (1.15 - u), 0.010, 9, 0.34, -0.015, r); b.add(tube(P, rad, 8), "bark_pine", rnd=0.2)
        for q in range(3, 10):
            for s in (-1, 1):
                a2 = a + s * r.uniform(0.6, 1.25); l2 = L * r.uniform(0.20, 0.42) * (1.15 - 0.05 * q); P2, r2, _ = limb(P[q], [math.cos(a2), math.sin(a2), 0.22], l2, 0.013, 0.005, 5, 0.35, 0.01, r); b.add(tube(P2, r2, 5), "bark_pine", rnd=0.2)
                for w in range(2, 6):
                    for _ in range(int(r.poisson(7.0 * tufts))): o = r.normal(0, 1, 3) * np.array([0.15, 0.15, 0.030]); M.append(T(*(P2[w] + o + [0, 0, 0.045])) @ Rz(r.uniform(0, 6.3)) @ Rx(r.normal(0, 0.45)) @ Ry(r.normal(0, 0.45)) @ S(r.uniform(0.85, 1.35)))
    for _ in range(int(150 * tufts)): M.append(T(*(trunk[-1] + r.normal(0, 1, 3) * np.array([0.26, 0.26, 0.13]))) @ Rz(r.uniform(0, 6)) @ Rx(r.normal(0, 0.5)) @ S(r.uniform(0.9, 1.3)))
    b.build(coll, 60); scatter(name + "_needles", K["pine_tuft"], M, coll)

def willow(name, coll, K, seed, H=6.4):
    r = np.random.default_rng(seed); b = Builder(name + "_wood"); st = [[], [], [], []]; P, rad, d = limb((0, 0, -0.1), [0.18, 0.05, 1], H * 0.42, 0.24, 0.17, 9, 0.16, 0.02, r); b.add(tube(P, rad * (1 + 0.6 * np.exp(-np.arange(10) * 1.2)), 14), "bark_willow", rnd=0.1)
    for k in range(7):
        a = k * 0.9 + r.uniform(-0.3, 0.3); P1, r1, d1 = limb(P[-1 - (k % 3)], [math.cos(a) * 0.75, math.sin(a) * 0.75, 0.95], H * r.uniform(0.36, 0.52), 0.105, 0.035, 9, 0.24, -0.035, r); b.add(tube(P1, r1, 9), "bark_willow", rnd=0.1)
        for q in range(3, 10):
            for s in range(2):
                a2 = a + r.uniform(-1.3, 1.3); P2, r2, _ = limb(P1[q], [math.cos(a2), math.sin(a2), 0.42], H * r.uniform(0.13, 0.26), 0.022, 0.006, 6, 0.28, -0.13, r); b.add(tube(P2, r2, 5), "bark_willow", rnd=0.1)
                for w in range(1, 7):
                    for _ in range(3): i = int(np.clip(r.normal(1.7 if P2[w][2] > H * 0.55 else 0.8, 0.8), 0, 3)); st[i].append(T(*(P2[w] + r.normal(0, 0.04, 3))) @ Rz(math.atan2(P2[w][1], P2[w][0]) + r.normal(0, 0.8)) @ S(r.uniform(0.8, 1.15)))
    b.build(coll, 60); [scatter(f"{name}_strands_{i}", K[f"willow_{i}"], m, coll) for i, m in enumerate(st) if m]

def broadleaf(name, coll, K, seed, leaf="maple", H=4.2, dens=1.0):
    r = np.random.default_rng(seed); b = Builder(name + "_wood"); M = []
    def grow(p, d, L, rad, lvl):
        P, rr, d2 = limb(p, d, L, rad, rad * 0.62, 6, 0.30, 0.02, r); b.add(tube(P, rr, 10 if lvl < 2 else 5), "bark_willow", rnd=0.3)
        if lvl == 4: M.extend(T(*(P[q] + r.normal(0, 0.10, 3))) @ Rz(r.uniform(0, 6.3)) @ Rx(r.normal(0, 0.4)) @ S(r.uniform(0.9, 1.4)) for q in range(1, 7) for _ in range(int(r.poisson(2.6 * dens)))); return
        for k in range(3 if lvl else 4): a = k * 2 * PI / (3 if lvl else 4) + r.uniform(-0.5, 0.5); sp = 0.75 if lvl else 0.62; e = unit(np.cross(d2, [0.1, 0.9, 0.3])); f = np.cross(d2, e); grow(P[-1] if k else P[-2], d2 * 0.8 + sp * (e * math.cos(a) + f * math.sin(a)) + np.array([0, 0, 0.10]), L * r.uniform(0.62, 0.80), rad * 0.60, lvl + 1)
    grow((0, 0, -0.1), [0.08, 0, 1], H * 0.30, 0.022 * H, 0); b.build(coll, 60); scatter(name + "_leaves", K[leaf], M, coll)

def bamboo_clump(name, coll, K, seed, n=17):
    r = np.random.default_rng(seed); b = Builder(name + "_culms"); M = []
    for k in range(n):
        a = r.uniform(0, 6.28); q = 0.95 * math.sqrt(r.random()); H = r.uniform(4.2, 7.0); R = r.uniform(0.020, 0.036); lean = r.normal(0, 0.10, 2); nn = int(H / 0.27); prof = []; t = np.linspace(0, 1, nn + 1)
        path = np.stack([q * math.cos(a) + lean[0] * H * t ** 2.2, q * math.sin(a) + lean[1] * H * t ** 2.2, H * t - 0.12 * H * np.hypot(*lean) * t ** 3], 1); pts, rad = [], []
        for i in range(nn): d = path[i + 1] - path[i]; ra = R * (1 - 0.72 * t[i]); [(pts.append(path[i] + d * f), rad.append(ra * m)) for f, m in ((0.0, 1.16), (0.035, 1.16), (0.06, 0.95), (0.12, 1.0), (0.96, 1.0))]
        b.add(tube(np.array(pts), np.array(rad), 8), "bamboo")
        for i in range(int(nn * 0.34), nn):
            for _ in range(2):
                an = r.uniform(0, 6.28); L = 0.75 * (1 - 0.55 * t[i]) * r.uniform(0.6, 1.1); P, rr, d = limb(path[i], [math.cos(an), math.sin(an), 0.9], L, 0.0055, 0.002, 6, 0.18, -0.10, r); b.add(tube(P, rr, 4), "bamboo", rnd=0.5)
                for w in range(2, 7):
                    for _ in range(2): z = r.uniform(0, 6.28); M.append(T(*P[w]) @ Rz(z) @ Rx(-r.uniform(0.2, 1.1)) @ S(r.uniform(0.8, 1.25)))
    b.build(coll, 60); scatter(name + "_leaves", K["bamboo_spray"], M, coll)

def penjing(name, coll, tcoll, K, seed):
    """Potted pine: glazed basin on a carved stand, mossed soil, a small rock and a twisted tree about a metre tall."""
    import bpy
    r = np.random.default_rng(seed); b = Builder(name + "_pot"); q = 0.30
    for k in range(6): a = k * PI / 3; P = [(q * f * math.cos(a), q * f * math.sin(a), z) for f, z in ((0.92, 0.36), (1.0, 0.30), (0.86, 0.20), (0.80, 0.10), (0.98, 0.03), (1.04, 0.012))]; b.add(tube(P, [0.028, 0.030, 0.024, 0.021, 0.024, 0.018], 8), "rosewood")
    b.add(revolve([(0, 0.35), (q * 1.02, 0.35), (q * 1.08, 0.365), (q * 1.08, 0.385), (q * 1.0, 0.40), (0, 0.40)], 48), "rosewood"); b.add(revolve([(q * 0.80, 0.085), (q * 0.86, 0.095), (q * 0.86, 0.110), (q * 0.80, 0.120)], 40), "rosewood")
    b.add(revolve([(0, 0.40), (0.20, 0.40), (0.215, 0.415), (0.27, 0.50), (0.315, 0.60), (0.335, 0.665), (0.355, 0.675), (0.355, 0.700), (0.325, 0.705), (0.31, 0.66), (0, 0.655)], 56), "celadon"); th = np.linspace(0, 2 * PI, 33)[:-1]; b.add(join([ball(0.011, seg=8, rings=5).at(T(0.322 * math.cos(t), 0.322 * math.sin(t), 0.632)) for t in th]), "celadon", rnd=0.2)
    b.add(revolve([(0.318, 0.678), (0.22, 0.700), (0.10, 0.725), (0, 0.735)][::1], 40, wob=lambda t: 1 + 0.015 * np.sin(t * 7)), "moss_pot"); b.build(coll, 60); M = []; w = Builder(name + "_wood"); t = np.linspace(0, 1, 26); H = 0.86; ph = r.uniform(0, 6); tr = np.stack([0.105 * np.sin(t * 5.5 + ph) - 0.105 * math.sin(ph), 0.07 * np.sin(t * 4.2 + 1.7 * ph) - 0.07 * math.sin(1.7 * ph), 0.70 + H * t], 1); w.add(tube(tr, 0.040 * (1 - 0.80 * t) * (1 + 0.9 * np.exp(-t * 14)), 12), "bark_pine", rnd=0.2)
    for a in np.linspace(0, 6.28, 7)[:-1]: w.add(tube([(tr[0][0], tr[0][1], 0.76), (tr[0][0] + 0.07 * math.cos(a), tr[0][1] + 0.07 * math.sin(a), 0.722), (tr[0][0] + 0.14 * math.cos(a), tr[0][1] + 0.14 * math.sin(a), 0.700)], [0.022, 0.014, 0.005], 6), "bark_pine", rnd=0.2)
    for k in range(8):
        u = 0.34 + 0.62 * k / 7; p = np.array([np.interp(u, t, tr[:, j]) for j in range(3)]); a = k * 2.5 + ph; L = 0.44 * (1.15 - 0.75 * (u - 0.34) / 0.62) * r.uniform(0.85, 1.15); P, rr, d = limb(p, [math.cos(a), math.sin(a), 0.05], L, 0.013, 0.004, 7, 0.40, -0.01, r); w.add(tube(P, rr, 7), "bark_pine", rnd=0.2); pads = [(P[6], 0.17), (P[4], 0.14)]
        for sd in (-1, 1): a2 = a + sd * r.uniform(0.7, 1.1); P2, r2, _ = limb(P[4], [math.cos(a2), math.sin(a2), 0.12], L * 0.42, 0.006, 0.002, 4, 0.3, 0.0, r); w.add(tube(P2, r2, 5), "bark_pine", rnd=0.2); pads.append((P2[-1], 0.13))
        for c, R_ in pads:                                          # each twig end carries a small dome of needles
            R_ *= L / 0.42
            for _ in range(int(3600 * R_ ** 2)): q_ = math.sqrt(r.random()); th_ = r.uniform(0, 6.283); M.append(T(c[0] + R_ * q_ * math.cos(th_), c[1] + R_ * q_ * math.sin(th_), c[2] + 0.010 + 0.30 * R_ * (1 - q_ ** 2) + r.normal(0, 0.006)) @ Rz(r.uniform(0, 6)) @ Rx(r.normal(0, 0.35)) @ Ry(r.normal(0, 0.35)) @ S(0.30 * r.uniform(0.8, 1.2)))
    for _ in range(130): o = r.normal(0, 1, 2) * 0.060; M.append(T(tr[-1][0] + o[0], tr[-1][1] + o[1], tr[-1][2] + 0.02 - 2 * (o @ o)) @ Rx(r.normal(0, 0.4)) @ Rz(r.uniform(0, 6)) @ S(0.34 * r.uniform(0.8, 1.2)))
    w.build(coll, 60); scatter(name + "_needles", K["pine_tuft"], M, coll); T0 = [T(0.27 * math.sqrt(q_) * math.cos(a_), 0.27 * math.sqrt(q_) * math.sin(a_), 0.735 - 0.055 * q_) @ Rz(a_) @ S(0.22) for q_, a_ in zip(r.random(260), r.uniform(0, 6.28, 260))]; scatter(name + "_moss", K["turf"], T0, coll)


# ------------------------------------------------------------------ planting plan
def stone_lantern(coll):
    """Hexagonal granite garden lantern (石灯笼), 1.36 m tall, with paper panes in the firebox."""
    b = Builder("stone_lantern"); pane = Builder("stone_lantern_panes")
    b.add(revolve([(0, -0.12), (0.25, -0.12), (0.25, 0.05), (0.225, 0.075), (0.20, 0.08), (0.17, 0.13), (0.10, 0.155), (0, 0.155)], 6), "granite"); b.add(revolve([(0.092, 0.15), (0.074, 0.22), (0.070, 0.42), (0.078, 0.47), (0.088, 0.49), (0.078, 0.51), (0.070, 0.56), (0.078, 0.66), (0.10, 0.69)], 28), "granite")
    b.add(revolve([(0, 0.68), (0.10, 0.685), (0.175, 0.735), (0.215, 0.755), (0.220, 0.795), (0.195, 0.805), (0, 0.805)], 6), "granite")
    for k in range(6):
        a = k * PI / 3; b.add(rbox(0.036, 0.036, 0.235, 0.006, 2), "granite", Rz(a), T(0.150, 0, 0.920)); M = Rz(a + PI / 6) @ T(0.126, 0, 0.920); pane.add(rbox(0.003, 0.120, 0.215, 0.001), "lantern_paper", M)
        for z in (-0.098, 0.098): b.add(rbox(0.026, 0.135, 0.024, 0.004), "granite", M, T(0.004, 0, z))
        for y in (-0.022, 0.022): b.add(rbox(0.010, 0.008, 0.19, 0.002), "granite", M, T(0.006, y, 0))
        c, s = math.cos(a), math.sin(a); b.add(tube([(q * c, q * s, z) for q, z in ((0.05, 1.205), (0.13, 1.145), (0.22, 1.095), (0.285, 1.085), (0.315, 1.110))], [0.012, 0.014, 0.016, 0.018, 0.012], 8), "granite")      # roof ridges with lifted tips
    b.add(revolve([(0, 1.03), (0.17, 1.03), (0.285, 1.055), (0.292, 1.078), (0.215, 1.090), (0.125, 1.138), (0.055, 1.198), (0, 1.205)], 6), "granite"); b.add(revolve([(0.050, 1.19), (0.062, 1.215), (0.040, 1.235), (0.058, 1.265), (0.050, 1.300), (0.018, 1.335), (0, 1.355)], 20), "granite"); return b.build(coll, 40).data, pane.build(coll, 40).data

def stone_lanterns(tcoll, coll, ground):
    """Pairs of lit lanterns at the bridges, along the path and behind the ponds."""
    from . import props
    parts = stone_lantern(tcoll)
    for k, (x, y) in enumerate(((11.9, 3.55), (24.4, 3.7), (2.45, -14.9), (19.6, -13.3), (18.4, 9.2), (11.9, -12.9))):
        for sx in (-1, 1):
            z = ground(sx * x, y); M = T(sx * x, y, z) @ Rz(0.3 * k + sx)
            for p, tag in zip(parts, ("", "_paper")): place("stone_lantern" + tag, p, M, coll).visible_shadow = not tag
            props.LAMPS.append((sx * x, y, z + 0.92, 1.0, "stone"))


def build():
    import bpy
    tc = kit.collection("Templates"); G = kit.collection("Garden"); K = foliage_templates(tc); terrain(G); r = np.random.default_rng(3); g = lambda x, y: float(height(np.array(x, float), np.array(y, float)))
    species = {}
    def variety(name, fn, *a, **k):
        c = bpy.data.collections.new(name); tc.children.link(c); fn(name, c, *a, **k); species[name] = c
    for k in range(3): variety(f"pine_{k}", pine, K, 11 + k, H=(6.2, 5.2, 7.0)[k], spread=(2.6, 2.4, 2.7)[k])
    variety("willow", willow, K, 5); variety("willow_b", willow, K, 9, H=7.0); variety("maple", broadleaf, K, 21, "maple", 4.4); variety("camellia", broadleaf, K, 33, "shrub", 3.2, 1.3); [variety(f"bamboo_{k}", bamboo_clump, K, 51 + k) for k in range(2)]; [variety(f"penjing_{k}", penjing, tc, K, 61 + k) for k in range(2)]
    stone_lanterns(tc, G, g); R = [scholar_rock(f"tpl_taihu_{k}", tc, 100 + 7 * k, squat=(0, 0, 0.3, 0.7)[k]) for k in range(4)]; B = [boulder(f"tpl_boulder_{k}", tc, 200 + k) for k in range(4)]
    def plant(sp, x, y, s=1.0, a=None, dz=0.0): place(sp, species[sp], T(x, y, g(x, y) + dz) @ Rz(r.uniform(0, 6.28) if a is None else a) @ S(s), G)
    for i, (x, y, s) in enumerate(((-15, 14, 1.05), (-9.5, 16.5, 1.1), (9.5, 16.5, 1.0), (15, 14, 1.1), (-23.5, 10.5, 1.1), (23.5, 10.5, 1.0), (-24.5, -17, 1.15), (24.5, -17, 1.1), (-19, -21, 1.0), (19, -21, 1.05), (-7.5, -22, 0.95), (8, -22.5, 1.0), (-34, 6, 1.4), (34, 2, 1.4), (-33, -30, 1.5), (31, -32, 1.4), (-12, -32, 1.3), (14, -33, 1.4), (0, -31, 1.25), (-35, 24, 1.5), (36, 22, 1.5))): plant(f"pine_{i % 3}", x, y, s)
    plant("willow", -13.2, -13.6, 1.0, 0.4); plant("willow_b", 23.6, -4.0, 0.95); plant("willow", -24.0, 4.8, 0.92); plant("willow_b", 13.4, 8.6, 0.85); plant("willow", 13.4, -14.6, 0.85); plant("maple", 13.0, -10.6, 0.95); plant("maple", -12.9, 7.2, 1.1); plant("maple", -23.0, -11.0, 1.2); plant("maple", 21.5, 6.8, 1.1)
    for i, (x, y) in enumerate(((-12.8, 13.6), (12.8, 13.6), (-26.5, -3), (27, 4), (-17.8, 18), (17.8, 18), (-14.0, 11.2), (14.4, 11.0), (-6.4, -19.0), (6.9, -18.6))): plant(f"bamboo_{i % 2}", x, y, 0.95)
    for i, (x, y, s) in enumerate(((-12.5, -8.6, 0.55), (12.4, 4.6, 0.6), (-13.0, 4.2, 0.6), (-4.2, -14.4, 0.62), (4.4, -14.6, 0.6), (15.6, 9.4, 0.8), (-16.5, 9.4, 0.8), (24.5, -10.5, 0.9), (-8.8, -14.8, 0.6), (9.2, -15.2, 0.62), (-20.0, 8.4, 0.7), (3.2, -18.0, 0.6), (-3.0, -18.4, 0.65))): plant("camellia", x, y, s)
    for i, (sx, y, x, s) in enumerate(((-1, 3.75, 2.55, 0.90), (1, 3.75, 2.55, 0.90), (-1, -9.7, 9.1, 1.05), (1, -9.7, 9.1, 1.05), (-1, 3.7, 9.7, 0.85), (1, 3.7, 9.7, 0.85))): place("potted_pine", species[f"penjing_{i % 2}"], T(sx * x, y, 0.004) @ Rz(1.1 * i) @ S(s), kit.collection("Courtyard"))
    for i, (x, y, s, k) in enumerate(((-14.3, -11.6, 3.1, 0), (-13.3, 6.0, 3.4, 1), (-19.6, 7.3, 2.6, 2), (14.6, -12.4, 3.2, 1), (12.9, 6.4, 3.3, 0), (20.0, 7.6, 2.7, 3), (-23.6, -9.4, 2.8, 3), (24.0, -7.6, 2.9, 0), (-12.4, -4.4, 1.7, 2), (12.3, -5.4, 1.8, 3), (-5.6, -15.6, 1.9, 2), (5.9, -16.0, 2.2, 1), (-15.6, -13.2, 1.9, 3), (15.9, -13.4, 1.8, 2))): place("scholar_rock", R[k].data, T(x, y, g(x, y) - 0.12 * s) @ Rz(1.7 * i) @ S(s * 1.05, s * 1.05, s), G)
    shore = []                                                      # boulders along the pond margins
    for _ in range(9000):
        x, y = r.uniform(-25, 25), r.uniform(-15, 9)
        if abs(x) < 11.35 or abs(pond(x, y) + 0.05) > 0.26 or abs(y - 1.8) < 1.25: continue
        if all((x - q[0]) ** 2 + (y - q[1]) ** 2 > (0.42 + 0.5 * q[2]) ** 2 for q in shore): shore.append((x, y, r.uniform(0.18, 0.55) ** 1.0))
    L = [[] for _ in B]
    for x, y, s in shore: L[int(r.integers(4))].append(T(x, y, max(g(x, y), WATER) + 0.04) @ Rz(r.uniform(0, 6.3)) @ Rx(r.normal(0, 0.2)) @ S(s, s * r.uniform(0.7, 1.0), s * r.uniform(0.45, 0.75)))
    for x, y in ((-2.5, -13.2), (2.6, -13.6), (-2.4, -15.6), (2.5, -16.3), (-11.7, -9.8), (11.7, -9.2), (11.8, 5.2), (-11.7, 3.4)): L[int(r.integers(4))].append(T(x, y, g(x, y) + 0.02) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.18, 0.34)))
    for k in range(26):                                             # stepping stones wander from the path into the garden
        t = k / 25
        for sx in (-1, 1): x = sx * (2.2 + 17 * t); y = -16.6 - 1.6 * math.sin(t * 5.2) - 1.0 * t; L[k % 4].append(T(x, y, g(x, y) - 0.02) @ Rz(r.uniform(0, 6)) @ S(0.40, 0.32, 0.085))
    for k in range(4): scatter(f"boulders_{k}", B[k], L[k], G)
    def cover(name, tpl, n, box, lo, hi, dens=None, sc=(0.8, 1.3)):
        X = r.uniform(box[0], box[1], n); Y = r.uniform(box[2], box[3], n); Z = height(X, Y); D = pond(X, Y); keep = (Z < lo[1]) & (Z > lo[0]) & (D > hi) & ~((np.abs(X) < 11.25) & (Y > -12.2) & (Y < 12.7)) & ~((np.abs(X) < 1.75) & (Y > -16.5) & (Y < -11)) & ~((np.abs(Y - 1.8) < 1.3) & (np.abs(X) > 11)) & ~((Y > 22.3) & (np.abs(X) < 16))
        if dens is not None: keep &= _noise2(X, Y, dens, 91) > 0.50
        scatter(name, K[tpl], [T(x, y, z - 0.005) @ Rz(a) @ S(s) for x, y, z, a, s in zip(X[keep], Y[keep], Z[keep], r.uniform(0, 6.28, keep.sum()), r.uniform(*sc, keep.sum()))], G)
    cover("turf_near", "turf", 42000, (-22, 22, -20, 14), (-0.6, 0.2), 0.05, sc=(0.8, 1.7)); cover("turf_far", "turf", 26000, (-30, 30, -26, 24), (-0.6, 0.2), 0.1, sc=(1.2, 2.4)); cover("lilyturf", "grass_clump", 5200, (-20, 20, -18.5, 13.5), (-0.7, 0.2), 0.0, 1.9, (0.65, 1.25))
    E = []                                                          # lilyturf hugging the kerbs, reeds at the water line
    for sx in (-1, 1): E += [T(sx * (11.18 + abs(r.normal(0, 0.12))), y, -0.13) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.7, 1.2)) for y in np.r_[r.uniform(-12, 0.3, 90), r.uniform(3.3, 12.3, 60)]]; E += [T(sx * x, -12.22 - abs(r.normal(0, 0.10)), -0.13) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.7, 1.2)) for x in r.uniform(2.1, 11.2, 60)]; E += [T(sx * (1.82 + abs(r.normal(0, 0.08))), y, -0.13) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.6, 1.0)) for y in r.uniform(-16.2, -12.3, 34)]
    scatter("kerb_lilyturf", K["grass_clump"], E, G); X = r.uniform(11.5, 23.5, 900) * r.choice([-1, 1], 900); Y = r.uniform(-13, 6, 900); D = pond(X, Y); k = (D < 0.10) & (D > -0.35) & (np.abs(Y - 1.8) > 1.4); scatter("reeds", K["grass_clump"], [T(x, y, WATER - 0.05) @ Rz(a) @ S(1.6, 1.6, r.uniform(2.0, 3.4)) for x, y, a in zip(X[k], Y[k], r.uniform(0, 6, k.sum()))], G)
    X = r.uniform(11.5, 23.5, 1500) * r.choice([-1, 1], 1500); Y = r.uniform(-13, 7, 1500); k = (pond(X, Y) < -0.6) & (_noise2(X, Y, 3.0, 61) > 0.52); scatter("lotus_pads", K["lotus_pad"], [T(x, y, WATER + 0.006 + 0.004 * r.random()) @ Rz(a) @ S(r.uniform(0.55, 1.25)) for x, y, a in zip(X[k], Y[k], r.uniform(0, 6, k.sum()))], G); q = np.flatnonzero(k)[::14]; scatter("lotus_flowers", K["lotus_flower"], [T(X[i] + 0.15, Y[i], WATER + r.uniform(0.10, 0.34)) @ Rz(r.uniform(0, 6)) @ S(r.uniform(1.0, 1.5)) for i in q], G)
    n = 620; X = r.uniform(-10.4, 10.4, n); Y = r.uniform(-11.6, 4.3, n); w = np.abs(X) / 10.5 * 0.7 + 0.12 + 0.5 * (np.hypot(X + 9, Y + 9) < 4); k = r.random(n) < w * 0.62; scatter("fallen_leaves", K["fallen"], [T(x, y, 0.010) @ Rz(a) @ Rx(b_) @ S(r.uniform(0.6, 1.15)) for x, y, a, b_ in zip(X[k], Y[k], r.uniform(0, 6, k.sum()), r.normal(0, 0.10, k.sum()))], kit.collection("Courtyard"))
