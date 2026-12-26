"""Age as geometry: what makes the room look used is modelled, not painted. Nothing here is straight, square or whole.

  hewn     drop-in for kit.rbox: a timber or board with waney edges, tool marks, a bow, chips and drying cracks
  column   round post with drying cracks
  slab     floor brick with rubbed edges, broken corners or a crack right through
  render   a wall's plaster as real layers: limewash over straw mud over brick, fallen off in patches
  drift    dust that has settled in the angle between wall and floor
Counts are kept low (a three metre beam is about 250 triangles) so the same meshes can be drawn live.

Taken over from the Counting House (counting_house/wear.py on ag/round-eleven-counting-house), which is not on this branch, so that this folder builds by itself. One change: the edge of a slab
is cut into fewer pieces, because the phone version kept so many that its corners turned dark."""
import math
import numpy as np
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt
from opera_stage.kit import Geo, T, Rz, ball, join

PI = math.pi
R = np.random.default_rng(4711)


def wander(x, amp, scale=1.0, r=None):
    """Smooth random curve through positions x: three sines, longest first."""
    r = r or R; x = np.asarray(x, float); return amp * sum(w * np.sin(x * k / scale + r.uniform(0, 6.28)) for w, k in ((0.55, 1.3), (0.30, 3.7), (0.15, 9.1)))

def hewn(sx, sy, sz, r=0.008, rough=0.0012, bow=0.003, cup=0.0, wane=0.6, step=0.40, chips=0, checks=0, grain=None, fine=None):
    """Timber centred on the origin with its grain along the longest side. r: how much is worn off the corners; wane: how unevenly; checks: number of drying cracks."""
    d = np.array([sx, sy, sz], float); ax = int(np.argmax(d)) if grain is None else "xyz".index(grain); u, w = (ax + 1) % 3, (ax + 2) % 3; L = d[ax]; hu, hw = d[u] / 2, d[w] / 2; r = min(r, 0.42 * min(hu, hw))
    n = max(1, int(round(L / step))); t = np.linspace(-L / 2, L / 2, n + 1); hit = [(int(R.integers(4)), R.uniform(-0.46, 0.46) * L, R.uniform(1.5, 3.2)) for _ in range(chips)]; t = np.unique(np.r_[t, [q for _, p, _ in hit for q in (p - 0.022, p, p + 0.030) if abs(q) < L / 2]]) if chips else t
    m = len(t); pts, edge = [], []; crack = {}
    for _ in range(checks): f = int(R.integers(4)); half = hu if f % 2 == 0 else hw; f in crack or half < 0.02 or crack.setdefault(f, (R.uniform(-0.55, 0.55) * half, R.uniform(0.05, 0.6), R.uniform(0.35, 1.0)))
    for k, (su, sw) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        c = [np.clip(r * (1 + wander(t, wane * 1.6, 0.35)), 0.25 * r, 3 * r) for _ in range(2)]
        for kk, p, s in hit: kk == k and [np.add.at(q, np.flatnonzero(np.abs(t - p) < 1e-9), s * r) for q in c]
        cu, cw = np.minimum(c[0], hu * 0.8), np.minimum(c[1], hw * 0.8); one = np.ones(m); P = [(su * hu * one, sw * (hw - cw), 0.0), (su * (hu - 0.30 * cu), sw * (hw - 0.30 * cw), 1.0), (su * (hu - cu), sw * hw * one, 0.0)]
        for a, b, e in P if k % 2 == 0 else P[::-1]: pts.append((a, b)); edge.append(e)
        if k in crack:                                             # a crack runs with the grain, opens in the middle and closes at both ends
            at, a0, ln = crack[k]; s = np.clip((t / L + 0.5 - a0) / ln, 0, 1); g = np.sin(s * PI) ** 0.6; at = at + wander(t, 0.006, 0.3); wd, dp = 0.0004 + 0.0022 * g, 0.0002 + min(0.016, 0.5 * min(hu, hw)) * g; sg = (-1, -1, 1, 1)[k]
            for off, dep, e in ((-1, 0, 0.0), (0, 1, 0.0), (1, 0, 0.0)): q = at + sg * off * wd; o = (hw if k % 2 == 0 else hu) - dep * dp; pts.append((q, o * (1 if k == 0 else -1)) if k % 2 == 0 else (o * (-1 if k == 1 else 1), q)); edge.append(e)
    U = np.stack([a for a, _ in pts], 1); W = np.stack([b for _, b in pts], 1); N = U.shape[1]; Tt = np.repeat(t[:, None], N, 1); pc = np.stack([U, W, Tt], -1).reshape(-1, 3).copy(); s = np.sin((t / L + 0.5) * PI)
    U = U + R.normal(0, rough, U.shape) + (R.normal(0, bow) * s + wander(t, bow * 0.5, 0.8))[:, None]; W = W + R.normal(0, rough, W.shape) + (R.normal(0, bow) * s + wander(t, bow * 0.5, 0.8))[:, None]
    if cup:
        if hu > hw: W = W + cup * ((U / hu) ** 2 - 0.33)
        else: U = U + cup * ((W / hw) ** 2 - 0.33)
    Tt = Tt.copy(); Tt[0] += R.normal(0, rough, N); Tt[-1] += R.normal(0, rough, N); v = np.zeros((m * N, 3)); v[:, ax], v[:, u], v[:, w] = Tt.ravel(), U.ravel(), W.ravel()
    i, j = np.meshgrid(np.arange(m - 1), np.arange(N), indexing="ij"); f = lambda a, b: (a * N + b % N).ravel(); return Geo(v, np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1), g=[list(range(N))[::-1], [(m - 1) * N + k for k in range(N)]], pc=pc, edge=np.tile(edge, m))

def column(rad, h, checks=2, seg=18, step=0.33, entasis=0.03):
    """Round post standing on z = 0."""
    a = np.linspace(0, 2 * PI, seg + 1)[:-1]; cr = [(R.uniform(0, 2 * PI), R.uniform(-0.1, 0.5), R.uniform(0.5, 1.0)) for _ in range(checks)]; a = np.array([q for q in a if all(abs((q - c + PI) % (2 * PI) - PI) > 0.12 for c, _, _ in cr)]); w = 0.0035 / rad; dep = np.zeros(len(a), int) - 1
    for k, (c, _, _) in enumerate(cr): a = np.r_[a, (c - w) % (2 * PI), c % (2 * PI), (c + w) % (2 * PI)]; dep = np.r_[dep, -1, k, -1]
    o = np.argsort(a); a, dep = a[o], dep[o]; m = max(2, int(h / step)) + 1; z = np.linspace(0, h, m); s = z / h; rr = rad * (1 - entasis * s)[:, None] * (1 + 0.012 * np.sin(3 * a[None] + 2.2 * z[:, None] + R.uniform(0, 6))) + R.normal(0, 0.0009, (m, len(a)))
    for k, (_, a0, ln) in enumerate(cr): rr[:, dep == k] -= (0.018 * np.sin(np.clip((s - a0) / ln, 0, 1) * PI) ** 0.6)[:, None]
    bx, by = wander(z, 0.005, 1.2) * np.sin(s * PI), wander(z, 0.005, 1.2) * np.sin(s * PI); x, y = rr * np.cos(a) + bx[:, None], rr * np.sin(a) + by[:, None]; N = len(a); Z = np.repeat(z[:, None], N, 1); i, j = np.meshgrid(np.arange(m - 1), np.arange(N), indexing="ij"); f = lambda p, q: (p * N + q % N).ravel()
    return Geo(np.stack([x, y, Z], -1).reshape(-1, 3), np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1), g=[[(m - 1) * N + k for k in range(N)]])


# ------------------------------------------------------------------ bricks and stones underfoot
def _rag(p, step, j):
    """Closed outline cut into short lengths, every new point pushed a little out of line."""
    out = []
    for a, b in zip(p, np.roll(p, -1, 0)): n = max(1, int(np.linalg.norm(b - a) / step)); q = a + (b - a) * np.arange(n)[:, None] / n; q[1:] += R.normal(0, j, q[1:].shape); out.append(q)
    return np.vstack(out)

def _slab(p, t, ch):                                              # the lower edge is drawn in by a hair: the phone version melts two halves together where they touch
    n = len(p); e = np.roll(p, -1, 0) - np.roll(p, 1, 0); nr = np.stack([-e[:, 1], e[:, 0]], 1); nr /= np.maximum(np.linalg.norm(nr, axis=1, keepdims=True), 1e-9); c = ch * R.uniform(0.6, 1.7, n)[:, None]; z = lambda v: np.full((n, 1), v); i = np.arange(n); j = (i + 1) % n
    v = np.vstack([np.hstack([p + nr * c * 1.3, z(0.0)]), np.hstack([p + nr * c * 0.3, -c * 0.55]), np.hstack([p + nr * 0.0012, z(-t)])]); return Geo(v, np.vstack([np.stack([i + (k + 1) * n, j + (k + 1) * n, j + k * n, i + k * n], 1) for k in range(2)]), g=[list(range(n))], edge=np.r_[np.zeros(n), np.ones(n), np.zeros(n)])

def slab(w, d, t, ch=0.004, chip=0.35, crack=0.12, size=1.0, step=0.34):
    """Paving brick with its top at z = 0: one piece, or two when it has cracked through. step: length of the pieces its edge is cut into."""
    h = np.array([w, d]) / 2; box = [np.array(q, float) * h for q in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; parts = [box]
    if R.random() < crack:
        x0, x1 = R.uniform(-0.6, 0.6, 2) * h[0]; y = np.linspace(-h[1], h[1], 6); x = np.linspace(x0, x1, 6); x[1:-1] += R.normal(0, 0.014, 4); y[1:-1] += R.normal(0, 0.006, 4); line = np.stack([x, y], 1); parts = [[box[0], *line, box[3]], [*line[::-1], box[1], box[2]]]
    out = []
    for p in parts:
        q = []
        for a in p:
            corner = min(np.linalg.norm(a - b) for b in box) < 1e-9
            if corner and R.random() < chip: s = R.uniform(0.008, 0.045, 2) * size; k = np.sign(a); m = a - k * s * R.uniform(0.25, 0.6, 2); two = [a - k * [0, s[1]], m, a - k * [s[0], 0]]; q += two if k[0] * k[1] > 0 else two[::-1]
            else: q.append(a)
        g = _slab(_rag(np.array(q), step, 0.0009), t, ch); tilt = R.normal(0, 0.004, 2) if len(parts) > 1 else (0, 0); g.v[:, 2] += g.v[:, 0] * tilt[0] + g.v[:, 1] * tilt[1] - (0.0015 if len(parts) > 1 else 0) * R.random(); out.append(g)
    return out

def chunk(s, seg=7, rings=4, flat=0.6):
    """A crumb of plaster or brick."""
    g = ball(s, s * R.uniform(0.6, 1.0), s * flat, seg, rings); k = np.round(g.v * 1e5).astype(np.int64); _, i = np.unique(k, axis=0, return_inverse=True); f = R.uniform(0.62, 1.18, i.max() + 1)[i.ravel()]; g.v = g.v * f[:, None]; g.v[:, 2] = np.maximum(g.v[:, 2], -s * flat * 0.45); g.pc = g.v.copy(); g.edge = np.full(len(g.v), 0.4); return g


# ------------------------------------------------------------------ plaster
def blotch(cx, cy, rx, ry, n=44, rough=0.30, r=None):
    """Ragged closed outline round a point: where a patch has come away. Plaster breaks in straight-ish runs between corners, so that is how it is drawn."""
    r = r or R; k = int(r.integers(7, 11)); a = np.sort((np.arange(k) + r.uniform(-0.36, 0.36, k)) / k * 2 * PI) + r.uniform(0, 6.28); d = 1 + rough * r.uniform(-1.3, 1.0, k); P = np.stack([d * np.cos(a), d * np.sin(a)], 1); size = rough * 0.24
    while len(P) < n: m = (P + np.roll(P, -1, 0)) / 2 + r.normal(0, size, P.shape); P = np.stack([P, m], 1).reshape(-1, 2); size *= 0.55
    return P * [rx, ry] + [cx, cy]

def inside(p, poly):
    x, y = p[:, 0][:, None], p[:, 1][:, None]; a, b = poly, np.roll(poly, -1, 0); c = ((a[:, 1] > y) != (b[:, 1] > y)) & (x < (b[:, 0] - a[:, 0]) * (y - a[:, 1]) / np.where(b[:, 1] == a[:, 1], 1e-12, b[:, 1] - a[:, 1]) + a[:, 0]); return c.sum(1) % 2 == 1

def _fill(outline, holes, extra):
    """Triangles between an outline and its holes, through the extra points."""
    loops = [outline, *holes]; V, E, n = [], [], 0
    for q in loops: m = len(q); V.append(q); E += [(n + i, n + (i + 1) % m) for i in range(m)]; n += m
    if len(extra):
        ok = inside(extra, outline)
        for h in holes: ok &= ~inside(extra, h); near = np.min(np.linalg.norm(extra[:, None] - h[None], axis=2), 1); ok &= near > 0.03
        V.append(extra[ok])
    V = np.vstack(V); v, _, f, *_ = delaunay_2d_cdt([Vector(q) for q in V], E, [], 0, 1e-6); v = np.array([tuple(q) for q in v]); f = np.array(f); c = v[f].mean(1); keep = inside(c, outline)
    for h in holes: keep &= ~inside(c, h)
    return v, f[keep]

def render(b, M, W, z0, z1, openings=(), patches=(), lime="plaster", mud="mud_plaster", brick="wall_brick", top=None, cell=0.30, seed=0, wave=0.0035, skip=(), flakes=True):
    """The plastered face of a wall in the XZ plane of M, seen from -Y; y = 0 is the finished surface, the masonry behind it starts 24 mm further in.
    openings: (x0, x1, z0, z1). patches: (x, z, radius x, radius z, how much of it is down to the brick). top: function giving the height of the wall at x (gables)."""
    r = np.random.default_rng(seed); zt = top or (lambda x: np.full(np.shape(x), z1)); xs = np.linspace(0, W, max(2, int(W / cell)) + 1); edge = lambda p: _dense(np.array(p, float), cell); outline = edge([(0, z0), (W, z0), *[(x, float(zt(np.array(x)))) for x in xs[::-1]]]); holes = [edge([(a, c), (d, c), (d, e), (a, e)]) for a, d, c, e in openings]
    patches = list(patches); big = [blotch(x, z, rx, rz, max(24, int(150 * max(rx, rz))), 0.34, r) for x, z, rx, rz, _ in patches]; gone = big[:]
    for x, z, rx, rz, _ in tuple(patches) if flakes else ():                         # flakes of limewash that have dropped off round every patch
        for _ in range(int(r.integers(5, 10))):
            a = r.uniform(0, 6.28); d = r.uniform(1.25, 2.3); s = r.uniform(0.010, 0.036); q = blotch(x + d * rx * math.cos(a), z + d * rz * math.sin(a), s * r.uniform(0.7, 1.6), s, 11, 0.42, r); lo, hi = q.min(0) - 0.03, q.max(0) + 0.03
            if inside(q, outline).all() and lo[1] > z0 + 0.25 and all((hi < h.min(0)).any() or (lo > h.max(0)).any() or not (inside(q, h).any() or np.linalg.norm(q[:, None] - h[None], axis=2).min() < 0.02) for h in holes + gone): gone.append(q); patches.append((x, z, s, s, 0))
    gx, gz = np.meshgrid(xs[1:-1], np.arange(z0 + cell, z1 + 3, cell)); extra = np.stack([gx.ravel(), gz.ravel()], 1) + r.normal(0, cell * 0.16, (gx.size, 2)); ph = r.uniform(0, 6.28, 6)
    lift = lambda p: wave * (np.sin(p[:, 0] * 2.1 + ph[0] + 0.7 * np.sin(p[:, 1] * 1.7 + ph[1])) + 0.6 * np.sin(p[:, 1] * 3.3 + ph[2] + p[:, 0]) + 0.5 * np.sin(p[:, 0] * 6.1 + ph[3]) * np.sin(p[:, 1] * 5.3 + ph[4]))
    def face(v, f, y, mat): p = np.stack([v[:, 0], y, v[:, 1]], 1); a = p[f]; flip = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0])[:, 1] > 0; f = f.copy(); f[flip] = f[flip][:, ::-1]; b.add(Geo(p, t=f, uv=v), mat, M, rnd=0.5)
    def lip(q, y0, y1, shrink, mat):                                # the broken edge of a layer
        c = q.mean(0); k = q + (c - q) / np.maximum(np.linalg.norm(c - q, axis=1, keepdims=True), 1e-9) * (shrink * r.uniform(0.2, 1.8, len(q)))[:, None]; n = len(q); i = np.arange(n); j = (i + 1) % n; v = np.vstack([np.stack([q[:, 0], y0, q[:, 1]], 1), np.stack([k[:, 0], np.full(n, y1), k[:, 1]], 1)]); b.add(Geo(v, np.stack([i, j, j + n, i + n], 1), edge=np.r_[np.ones(n), np.zeros(n)]), mat, M, rnd=0.5); return k
    v, f = _fill(outline, holes + gone, extra); face(v, f, lift(v), lime)
    for h in holes: n = len(h); i = np.arange(n); j = (i + 1) % n; rim = [(np.abs(h[i, 1] - q) < 1e-6) & (np.abs(h[j, 1] - q) < 1e-6) for q in (z0, z1)]; i, j = i[~(rim[0] | rim[1])], j[~(rim[0] | rim[1])]; v = np.vstack([np.stack([h[:, 0], lift(h), h[:, 1]], 1), np.stack([h[:, 0], np.full(n, 0.035), h[:, 1]], 1)]); b.add(Geo(v, np.stack([i, j, j + n, i + n], 1)), lime, M, rnd=0.5)      # the plaster turns into doors and windows
    for (x, z, rx, rz, deep), q in zip(patches, gone):
        if deep: x, z = q.mean(0)
        k = lip(q, lift(q), 0.0052, 0.004, lime); back = q.mean(0) + (q - q.mean(0)) * 1.03; inner = []; m = int(max(16, 100 * max(rx, rz) * deep)); pts = np.stack([r.uniform(x - rx * 1.4, x + rx * 1.4, 60), r.uniform(z - rz * 1.4, z + rz * 1.4, 60)], 1)
        if deep > 0: h = blotch(x + rx * r.normal(0, 0.05), z + rz * r.normal(0, 0.05), rx * deep, rz * deep, m, 0.22, r); h = np.where(inside(h, q)[:, None], h, q.mean(0) + (h - q.mean(0)) * 0.55); inner = [h]
        v, f = _fill(back, inner, pts); face(v, f, 0.0052 + 0.0016 * np.sin(v[:, 0] * 31 + v[:, 1] * 17) + r.normal(0, 0.0009, len(v)), mud)
        if not inner: continue
        lip(h, np.full(len(h), 0.0052), 0.021, 0.010, mud); lo, hi = h.min(0) - 0.05, h.max(0) + 0.05; course = 0.066
        for c in range(int(lo[1] // course), int(hi[1] // course) + 1):          # real bricks, laid in courses that run through the whole wall
            for s in range(int(lo[0] // 0.25) - 1, int(hi[0] // 0.25) + 2):
                X = (s + 0.5 * (c % 2)) * 0.25 + 0.125; Z = (c + 0.5) * course
                if X + 0.12 < lo[0] or X - 0.12 > hi[0] or (c, s) in skip or X < 0.13 or X > W - 0.13: continue
                if any(X + 0.13 > e_ and X - 0.13 < d_ and Z + 0.035 > a_ and Z - 0.035 < c_ for e_, d_, a_, c_ in openings): continue      # it would stick out into the door
                g = Geo([(x_ * (0.119 - e), y_, z_ * (0.027 - e)) for y_, e in ((-0.015, 0.005), (-0.010, 0.0), (0.012, 0.0)) for x_, z_ in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [(0, 1, 2, 3), *[(4 * k_ + 4 + i_, 4 * k_ + 4 + (i_ + 1) % 4, 4 * k_ + (i_ + 1) % 4, 4 * k_ + i_) for k_ in range(2) for i_ in range(4)]], edge=np.repeat([0.3, 1.0, 0.0], 4)); g.v += r.normal(0, 0.0014, g.v.shape); b.add(g, brick, M, T(X + r.normal(0, 0.002), 0.0345 + r.normal(0, 0.0022), Z + r.normal(0, 0.001)))

def torn(w, h, wave, seed):
    """A window pane's paper with a fist-sized hole in it and two slits; centred, in the XZ plane."""
    r = np.random.default_rng(seed); q = blotch(r.uniform(-0.12, 0.12) * w, r.uniform(-0.05, 0.22) * h, 0.17 * w, 0.115 * h, 30, 0.42, r); q2 = blotch(r.uniform(-0.2, 0.2) * w, -0.33 * h, 0.07 * w, 0.028 * h, 14, 0.45, r); box = _dense(np.array([(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]), 0.07); gx, gz = np.meshgrid(np.linspace(-0.44, 0.44, 8) * w, np.linspace(-0.46, 0.46, 15) * h); v, f = _fill(box, [q, q2], np.stack([gx.ravel(), gz.ravel()], 1)); near = np.min(np.linalg.norm(v[:, None] - q[None], axis=2), 1); p = np.stack([v[:, 0], wave(v[:, 0], v[:, 1]) + 0.022 * np.exp(-(near / 0.022) ** 2) * (0.5 + 0.5 * np.sin(np.arctan2(v[:, 1] - q[:, 1].mean(), v[:, 0] - q[:, 0].mean()) * 5)), v[:, 1]], 1)
    return Geo(p, t=f, uv=np.stack([v[:, 0] / w + 0.5, v[:, 1] / h + 0.5], 1))

def _dense(p, cell):
    out = []
    for a, b in zip(p, np.roll(p, -1, 0)): n = max(1, int(np.linalg.norm(b - a) / cell)); out.append(a + (b - a) * np.arange(n)[:, None] / n)
    q = np.vstack(out); return q[np.r_[True, np.linalg.norm(np.diff(q, axis=0), axis=1) > 1e-6]]

def drift(L, wide=0.09, high=0.012, seed=0, step=0.10):
    """Dust along a wall: starts at the origin, runs along +X, lies towards -Y and thins out to nothing (UV v = 1 at the thin edge)."""
    r = np.random.default_rng(seed); n = max(2, int(L / step)); x = np.linspace(0, L, n + 1); w = np.clip(wide * (0.75 + wander(x, 0.75, 0.30, r)), 0.015, 3 * wide); h = np.clip(high * (0.8 + wander(x, 0.7, 0.22, r)), 0.002, 3 * high); s = np.array([0, 0.22, 0.55, 1.0]); q = np.array([1.0, 0.48, 0.13, 0.0])
    v = np.stack([np.repeat(x[:, None], 4, 1), -w[:, None] * s, h[:, None] * q + 0.0006], -1).reshape(-1, 3); i, j = np.meshgrid(np.arange(n), np.arange(3), indexing="ij"); f = lambda a, b: (a * 4 + b).ravel(); return Geo(v, np.stack([f(i, j + 1), f(i + 1, j + 1), f(i + 1, j), f(i, j)], 1), uv=np.stack([np.repeat(x[:, None], 4, 1), np.tile(s, (n + 1, 1))], -1).reshape(-1, 2))
