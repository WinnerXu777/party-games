"""One house front with its piece of street, at full detail (metres, x east, y north, z up; the front faces south, y < 0).
   python house.py OUT [samples]      needs the sheets of walls.py. Makes OUT/house.bin + house.json (what the page reads) and OUT/house.blend (the master)
Every board, bar, tile and slab is its own shape. Colours that lie in the points: tint of the single part (rgb) and how open it lies to the sky (a)."""
import sys, json, numpy as np
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
rng = np.random.default_rng(4); U = rng.uniform; A = np.array
PLINTH, FRONT, UP = 0.25, 0.0, 0.9
class Mesh:
    def __init__(s): s.p, s.n, s.t, s.c, s.f, s.k = [], [], [], [], [], 0
    def add(s, p, n, t, c, f): s.p.append(p); s.n.append(n); s.t.append(t); s.c.append(np.broadcast_to(np.asarray(c, float), (len(p), 3)) if np.ndim(c) < 2 else c); s.f.append(np.asarray(f) + s.k); s.k += len(p)
    def done(s): return [np.concatenate(x).astype(d) for x, d in ((s.p, 'f4'), (s.n, 'f4'), (s.t, 'f4'), (s.c, 'f4'), (s.f, 'i4'))]
M = {k: Mesh() for k in ('timber', 'board', 'stone', 'mud', 'front', 'side', 'wall', 'iron', 'paper', 'lantern', 'dark', 'water', 'tile', 'grass', 'field')}
unit = lambda v: v / np.linalg.norm(v, axis=-1, keepdims=True)
K = rng.normal(size=(9, 3)); K = unit(K) * np.geomspace(0.6, 5, 9)[:, None]; PH = U(0, 7, 9)
def wob(p, size): return (np.sin(p @ K.T / size * 2.2 + PH) / np.geomspace(1, 3.2, 9)).sum(-1) / 2.6            # soft noise in space, about -1 to 1
def grid(a, b): i = np.arange((a - 1) * (b - 1)); i = i // (b - 1) * b + i % (b - 1); return np.concatenate([np.c_[i, i + b, i + 1], np.c_[i + 1, i + b, i + b + 1]])
def turn(x=0, y=0, z=0):
    cx, sx, cy, sy, cz, sz = np.cos(x), np.sin(x), np.cos(y), np.sin(y), np.cos(z), np.sin(z); return A([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]]) @ A([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ A([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
def steps(h, r, seg): n = max(1, int(np.ceil(2 * (h - r) / seg))); return np.concatenate([[-h, -h + 0.3 * r], np.linspace(-h + r, h - r, n + 1), [h - 0.3 * r, h]])
def block(mat, at, size, R=None, r=0.006, seg=0.2, grain=2, scale=1.0, tint=1.0, rough=0.0, lump=0.12, col=None, skip=()):
    """a box with worn edges. grain: the axis the wood runs along. col: (u0, u1) keeps the picture within one board of the scan"""
    h = A(size, float) / 2; r = min(r, h.min() * 0.95); R = np.eye(3) if R is None else R; at = A(at, float); ax = [steps(h[i], r, seg) for i in range(3)]; o = U(0, 1, 2); flip = U() < 0.5; tint = np.broadcast_to(A(tint, float), 3) * U(0.88, 1.06); P, N, T, F, k = [], [], [], [], 0
    for d in range(3):
        a, b = [i for i in range(3) if i != d]
        for s in (-1, 1):
            if (d, s) in skip: continue
            q = np.zeros((len(ax[a]), len(ax[b]), 3)); q[..., a], q[..., b], q[..., d] = ax[a][:, None], ax[b][None], s * h[d]; q = q.reshape(-1, 3); core = np.clip(q, -(h - r), h - r); n = unit(q - core + 1e-12); p = core + n * r
            g, w = (grain, a if b == grain else b) if d != grain else (a, b); u, v = q[:, w] / scale, q[:, g] / scale + o[1]
            if col: m = 0.012; u = col[0] + m + (col[1] - col[0] - 2 * m) * np.clip((q[:, w] * (-1 if flip else 1) + h[w]) / (2 * h[w]), 0, 1)
            else: u = u + o[0] + d * 0.37
            f = grid(len(ax[a]), len(ax[b])); flipf = (s > 0) == (d == 1); P.append(p); N.append(n); T.append(np.c_[u, v]); F.append((f[:, ::-1] if flipf else f) + k); k += len(p)
    p, n, t, f = map(np.concatenate, (P, N, T, F))
    if rough:                                              # knock the shape about, then take the normals again
        w = p @ R.T + at + U(-50, 50, 3); q = p + n * (wob(w, lump)[:, None] * rough + wob(w * 1.0, lump / 4)[:, None] * rough * 0.35); _, inv = np.unique(np.round(p, 5), axis=0, return_inverse=True); inv = inv.ravel(); fn = np.cross(q[f[:, 1]] - q[f[:, 0]], q[f[:, 2]] - q[f[:, 0]]); acc = np.zeros((inv.max() + 1, 3)); [np.add.at(acc, inv[f[:, j]], fn) for j in range(3)]; n = unit(acc[inv] + 1e-12); p = q
    M[mat].add(p @ R.T + at, n @ R.T, t, tint, f)
def beam(a, b, w, h, up=(0, 0, 1), **k):                   # a squared timber from a to b
    a, b = A(a, float), A(b, float); z = unit(b - a); x = unit(np.cross(A(up, float) if abs(z @ A(up)) < 0.95 else A([0, 1, 0.]), z)); y = np.cross(z, x); o = dict(r=0.012, seg=0.12, rough=0.004, lump=0.35, tint=1.0); o.update(k); block('timber', (a + b) / 2, (w, h, np.linalg.norm(b - a)), np.c_[x, y, z], **o)
def tube(mat, a, b, r0, r1=None, sides=14, seg=0.15, tint=1.0, rough=0.004, scale=1.0, cap=True, bulge=None):
    a, b = A(a, float), A(b, float); L = np.linalg.norm(b - a); z = (b - a) / L; x = unit(np.cross([0, 1, 0.] if abs(z[1]) < 0.9 else [1, 0, 0.], z)); y = np.cross(z, x); r1 = r0 if r1 is None else r1; n = max(2, int(L / seg) + 1); t = np.linspace(0, 1, n); th = np.linspace(0, 2 * np.pi, sides + 1); r = r0 + (r1 - r0) * t if bulge is None else bulge(t)
    d = np.cos(th)[None, :, None] * x + np.sin(th)[None, :, None] * y; p = a + (b - a) * t[:, None, None] + d * r[:, None, None]; nrm = np.broadcast_to(d, p.shape).copy(); dr = np.gradient(r, t * L)[:, None, None]; nrm = unit(nrm - z * dr); p = p.reshape(-1, 3); nrm = nrm.reshape(-1, 3)
    if rough: p = p + nrm * wob(p + a * 3, 0.3)[:, None] * rough
    o = U(0, 1, 2); uv = np.stack(np.broadcast_arrays(th[None] * r.mean() / scale + o[0], t[:, None] * L / scale + o[1]), -1).reshape(-1, 2); M[mat].add(p, nrm, uv, tint * U(0.9, 1.05), grid(n, sides + 1)[:, ::-1])
    if cap:
        for e, s in ((0, -1), (n - 1, 1)):
            ring = p[e * (sides + 1):(e + 1) * (sides + 1)]; q = np.r_[ring, [ring[:-1].mean(0)]]; i = np.arange(sides); f = np.c_[i, i + 1, np.full(sides, sides + 1)]; M[mat].add(q, np.broadcast_to(z * s, q.shape), (q - a) @ np.c_[x, y] / scale + o, tint * 0.75, f[:, ::-1] if s < 0 else f)
def sheet(mat, W, H, place, keep, cell=0.03, shift=(0, 0), depth=1.0, normal=None):
    """a wall of plaster out of its own sheet: place(u, v, h) says where a point u m from the left, v m from the foot lies; keep: which cells there are"""
    h = np.load(f'{OUT}/{mat}_h.npy'); FW, FH = h.shape[1] * 0.01, h.shape[0] * 0.01; a, b = int(H / cell) + 1, int(W / cell) + 1; v, u = [q.ravel() for q in np.meshgrid(np.linspace(0, H, a), np.linspace(0, W, b), indexing='ij')]; su, sv = u + shift[0], v + shift[1]; hh = h[np.clip(((FH - sv) * 100).astype(int), 0, h.shape[0] - 1), np.clip((su * 100).astype(int), 0, h.shape[1] - 1)] + 0.008 * wob(np.c_[u, v, v * 0], 1.2)
    p = place(u, v, hh * depth); f = grid(a, b); m = p[f].mean(1); f = f[keep(m)]; fn = np.cross(p[f[0, 1]] - p[f[0, 0]], p[f[0, 2]] - p[f[0, 0]]); n = A(normal, float); f = f if fn @ n > 0 else f[:, ::-1]; M[mat].add(p, np.broadcast_to(n, p.shape), np.c_[su / FW, 1 - sv / FH], 1.0, f)

# --- roofs: tiles are put down as copies of a few shapes
TILES = {('pan', i): [] for i in range(6)} | {('cover', i): [] for i in range(6)} | {('disc', i): [] for i in range(2)} | {('drip', i): [] for i in range(2)} | {('far', 0): []}; PITCH, SHOW, THICK = 0.19, 0.075, 0.012
def put(kind, at, X, S, N, tilt=0.0, tint=1.0, jit=1.0):   # X across, S up the slope, N away from the roof
    B = np.c_[X, S, N] @ turn(tilt + U(-0.02, 0.02) * jit, U(-0.03, 0.03) * jit, U(-0.035, 0.035) * jit); i = rng.integers(sum(k[0] == kind for k in TILES)); g = float(np.clip(rng.normal(0.74, 0.17), 0.36, 1.2)) * tint; warm = U(-0.05, 0.07); TILES[(kind, int(i))].append((np.c_[B, at], (g * (1 + warm), g, g * (1 - warm))))
def roof(x0, x1, eave, ridge, sag=0.03, lift=0.05, ends=True, tint=1.0):
    e, r = A([0, *eave], float), A([0, *ridge], float); L = np.linalg.norm(r - e); S = (r - e) / L; X = A([1., 0, 0]); X = X if np.cross(X, S)[2] > 0 else -X; N = np.cross(X, S); cols = int(round((x1 - x0) / PITCH)); pitch = (x1 - x0) / cols; rows = int(L / SHOW); tilt = np.arctan(THICK * 1.25 / SHOW); mid = (x0 + x1) / 2; half = (x1 - x0) / 2
    def on(x, s): return e + A([x, 0, 0]) + S * s + N * (0.045 + wob(A([[x, s, eave[0]]]), 1.7)[0] * 0.016 - sag * np.sin(np.pi * s / L) + lift * (abs(x - mid) / half) ** 4 * (1 - s / L))
    for c in range(cols + 1):
        for kind, x, up in (('pan', x0 + (c + 0.5) * pitch, 0.0), ('cover', x0 + c * pitch, 0.036)):
            if kind == 'pan' and c == cols: continue
            x += U(-0.004, 0.004); lane = U(0.93, 1.05)
            for k in range(rows):
                slip = -U(0.01, 0.035) if U() < 0.012 else 0; put(kind, on(x, k * SHOW + slip + U(-0.004, 0.004)) + N * (up + THICK * 1.6), X, S, N, -tilt, lane * tint)
            put('disc' if kind == 'cover' else 'drip', on(x, -0.006) + N * (up + THICK * 1.6), X, S, N, 0, 0.9 * tint, 0.5)
    return S, N, L
def rafters(x0, x1, eave, ridge, out, r=0.036, pitch=0.21, drop=0.055):
    e, q = A([0, *eave], float), A([0, *ridge], float); S = unit(q - e); X = A([1., 0, 0]); N = np.cross(X, S); N = N if N[2] > 0 else -N; n = int(round((x1 - x0) / pitch)); a = e - N * (drop + r)
    for i in range(n + 1): x = x0 + (x1 - x0) * i / n + U(-0.012, 0.012); tube('timber', a + A([x, 0, 0]) + S * U(0.02, 0.05), a + A([x, 0, 0]) + S * out, r * U(0.9, 1.08), sides=10, seg=0.3, tint=0.8, rough=0.003)
    c = e - N * (drop * 0.55) + S * (out / 2 + 0.01) + A([(x0 + x1) / 2, 0, 0]); block('timber', c, (x1 - x0, out, 0.016), np.c_[X, S, np.cross(X, S)], grain=0, tint=0.62, seg=0.4)
    a = e - N * 0.02 + S * 0.02; beam(a + A([x0, 0, 0]), a + A([x1, 0, 0]), 0.05, 0.035, tint=0.7)

LOW, LOWT, HIGH, RIDGE, BACK = (-0.62, 3.14), (UP + 0.02, 3.96), (0.38, 5.52), (4.45, 7.72), (8.5, 5.52)
S, N, L = roof(-0.1, 6.1, LOW, LOWT); rafters(0.12, 5.88, LOW, LOWT, 0.72)
roof(-0.12, 6.12, HIGH, RIDGE, 0.05, 0.07); roof(-0.12, 6.12, BACK, RIDGE, 0.05, 0.07); rafters(0.12, 5.88, HIGH, RIDGE, 0.66); rafters(0.12, 5.88, BACK, RIDGE, 0.6)
# where the lower roof meets the wall: a band of mortar and one row of tiles laid along it
block('stone', (3, UP - 0.03, 4.03), (6.1, 0.14, 0.09), r=0.02, seg=0.06, grain=0, tint=0.8, rough=0.012)
# ridge: mortar bed, two flat courses, tiles standing on edge, a raised block at each end and in the middle
zr = RIDGE[1] + 0.03; block('stone', (3, RIDGE[0], zr + 0.03), (6.1, 0.26, 0.14), r=0.03, seg=0.06, grain=0, tint=0.75, rough=0.012); block('stone', (3, RIDGE[0], zr + 0.125), (6.16, 0.2, 0.05), r=0.012, seg=0.08, grain=0, tint=0.55, rough=0.006)
for x in np.arange(0.3, 5.72, 0.026):
    if abs(x - 3) > 0.13: put('cover', (x, RIDGE[0] - 0.085, zr + 0.15 + 0.085 + U(-0.004, 0.004)), A([0, 0, 1.]), A([0, 1., 0]), unit(A([-1 if x < 3 else 1, 0, 0.3])) * A([-1, 1, -1]) * -1 if False else A([-1., 0, 0]), 0, 0.8, 1.6)
for x, s in ((0.13, -1), (5.87, 1), (3, 0)): block('stone', (x, RIDGE[0], zr + 0.24), (0.26, 0.17, 0.2), turn(0, -s * 0.12, 0), r=0.03, seg=0.04, tint=0.72, rough=0.014); s and block('stone', (x + s * 0.09, RIDGE[0], zr + 0.38), (0.26, 0.15, 0.09), turn(0, -s * 0.45, 0), r=0.03, seg=0.04, tint=0.72, rough=0.01)
for s in (0, 1):                                           # verge: a board along the gable under the last tiles
    x = -0.05 if not s else 6.05
    for a, b in ((HIGH, RIDGE), (BACK, RIDGE), (LOW, LOWT)): beam((x, a[0], a[1] - 0.09), (x, b[0], b[1] - 0.09), 0.045, 0.17, tint=0.85)

# --- the side: plaster sheet up to the roof, timber frame standing out of it
def under(y): return np.where(y < UP, LOW[1] + (y - LOW[0]) * (LOWT[1] - LOW[1]) / (LOWT[0] - LOW[0]) - 0.1, np.where(y < RIDGE[0], HIGH[1] + (y - HIGH[0]) * (RIDGE[1] - HIGH[1]) / (RIDGE[0] - HIGH[0]), BACK[1] + (BACK[0] - y) * (RIDGE[1] - BACK[1]) / (BACK[0] - RIDGE[0])) - 0.08)
for x, s in ((0.02, -1), (5.98, 1)):
    sheet('side', 8.0, 7.5, lambda u, v, h: np.c_[x + s * h, 8 - u, PLINTH + v], lambda m: m[:, 2] < under(m[:, 1]), normal=(s, 0, 0))
    X = x + s * 0.012; post = lambda y, z0, z1, w=0.17: beam((X, y, z0), (X, y, z1), 0.09, w, up=(1, 0, 0)); rail = lambda y0, y1, z, h=0.17: beam((X, y0, z), (X, y1, z), 0.09, h)
    post(UP + 0.09, PLINTH, 5.62); post(7.9, PLINTH, 5.72); rail(UP + 0.17, 7.82, 3.22); rail(UP + 0.17, 7.82, 5.52); post(4.45, 5.6, 7.45, 0.15); post(2.6, 5.6, 6.5, 0.13); post(6.3, 5.6, 6.5, 0.13); rail(2.67, 4.37, 6.25, 0.13); rail(4.53, 6.23, 6.25, 0.13); rail(0.1, UP, 3.02, 0.13)
    for y, z in ((RIDGE[0], 7.42), (2.6, 6.55), (6.3, 6.55), (UP + 0.09, 5.62), (7.9, 5.7), (0.1, 3.22)): tube('timber', (x + s * 0.16, y, z), (x - s * 0.1, y, z), 0.085, tint=0.8)
block('stone', (3, 7.98, 2.9), (5.9, 0.05, 5.3), r=0.01, seg=0.5, tint=0.9)

# --- the front, ground floor: end walls of plaster, posts, boards, the shop's shelf, the door
for x, s in ((0.17, 1), (5.83, -1)):
    k = 0.2 if s > 0 else 3.6
    sheet('wall', 0.34, 2.62, lambda u, v, h: np.c_[x - 0.17 + u, -0.1 - h, PLINTH + v], lambda m: m[:, 0] > -9, 0.02, (k, 0.0), normal=(0, -1, 0)); sheet('wall', 0.34, 2.62, lambda u, v, h: np.c_[np.full_like(u, x + s * 0.17) + s * h, -0.1 + u, PLINTH + v], lambda m: m[:, 0] > -9, 0.02, (k + 0.34, 0.0), normal=(s, 0, 0)); sheet('wall', 0.3, 2.62, lambda u, v, h: np.c_[np.full_like(u, x - s * 0.158) - s * h, -0.1 + u, PLINTH + v], lambda m: m[:, 0] > -9, 0.02, (k + 0.7, 0.0), normal=(-s, 0, 0))
    for i, (o, z) in enumerate(((0.05, 2.86), (0.11, 2.95), (0.17, 3.04), (0.24, 3.13))): block('stone', (x, 0.05 - o / 2, z), (0.38 + 0.02 * i, 0.32 + o, 0.085), r=0.012, seg=0.05, tint=(1.0, 0.98, 0.93), rough=0.005)
for x in (0.44, 3.0, 5.56): tube('timber', (x, 0, PLINTH + 0.12), (x, 0, 3.12), 0.098, 0.09, 20, 0.08, 0.85, 0.006); tube('stone', (x, 0, PLINTH - 0.02), (x, 0, PLINTH + 0.13), 0.13, 0.13, 24, 0.012, 0.95, 0.004, bulge=lambda t: 0.105 + 0.035 * np.sin(np.pi * np.clip(t * 0.9 + 0.08, 0, 1)) ** 0.7)
beam((0.5, 0, PLINTH + 0.07), (5.5, 0, PLINTH + 0.07), 0.13, 0.13, tint=0.9); beam((0.4, 0, 2.86), (5.6, 0, 2.86), 0.13, 0.2, tint=0.8); beam((0.4, 0, 3.1), (5.6, 0, 3.1), 0.15, 0.15, tint=0.72); beam((0.52, 0.01, 2.62), (5.48, 0.01, 2.62), 0.08, 0.09, tint=0.85)
COLS = [(0, .132), (.132, .287), (.287, .422), (.422, .563), (.563, .707), (.707, .851), (.851, 1)]
def boards(x0, x1, z0, z1, y, w=0.17, deep=0.028, tint=1.0):
    n = max(1, int(round((x1 - x0) / w))); e = np.r_[0, np.cumsum(U(0.8, 1.2, n))]; e = x0 + e / e[-1] * (x1 - x0)
    for a, b in zip(e[:-1], e[1:]):
        c = COLS[rng.integers(7)]; g = U(0.004, 0.009); lo = U(0, 0.012); block('board', ((a + b) / 2, y + U(-0.007, 0.007), (z0 + z1 + lo) / 2), (b - a - g, deep, z1 - z0 - lo), turn(U(-0.0025, 0.0025), U(-0.0025, 0.0025), U(-0.018, 0.018)), r=0.004, seg=0.12, scale=2.0, col=c, tint=tint * U(0.72, 1.12), rough=0.0018, lump=0.5)
boards(0.54, 2.9, 1.1, 2.58, 0.02); boards(0.54, 2.9, PLINTH + 0.13, 1.03, 0.03, tint=0.85); beam((0.5, -0.05, 1.065), (2.93, -0.05, 1.065), 0.2, 0.05, tint=1.1, r=0.008)
boards(3.1, 3.72, PLINTH + 0.13, 2.58, 0.02); boards(4.95, 5.46, PLINTH + 0.13, 2.58, 0.02); beam((3.77, -0.01, PLINTH + 0.12), (3.77, -0.01, 2.6), 0.09, 0.1, up=(0, 1, 0)); beam((4.9, -0.01, PLINTH + 0.12), (4.9, -0.01, 2.6), 0.09, 0.1, up=(0, 1, 0)); beam((3.72, -0.015, 2.47), (4.95, -0.015, 2.47), 0.1, 0.09)
for x0, x1, s in ((3.82, 4.33, 1), (4.34, 4.85, -1)):
    boards(x0, x1, PLINTH + 0.14, 2.42, 0.0, 0.17, 0.035, 0.9)
    for z in (0.75, 2.1): block('iron', (x0 + 0.13 if s > 0 else x1 - 0.13, -0.031, z), (0.26, 0.008, 0.045), r=0.003, seg=0.05, rough=0.001); [block('iron', ((x0 + d if s > 0 else x1 - d), -0.036, z), (0.018, 0.012, 0.018), r=0.006, seg=0.02) for d in (0.04, 0.13, 0.22)]
    hx = x1 - 0.09 if s > 0 else x0 + 0.09; tube('iron', (hx, -0.016, 1.32), (hx, -0.03, 1.32), 0.042, 0.03, 18, 0.01, rough=0); th = np.linspace(0, 2 * np.pi, 21)
    for a, b in zip(th[:-1], th[1:]): q = lambda t: (hx + 0.045 * np.sin(t), -0.036 - 0.012 * (1 - np.cos(t)) / 2, 1.275 + 0.045 * np.cos(t)); tube('iron', q(a), q(b), 0.0055, sides=8, seg=1, rough=0, cap=False)
tube('iron', (4.2, -0.045, 1.42), (4.52, -0.045, 1.418), 0.011, rough=0); [block('iron', (x, -0.03, 1.42), (0.03, 0.04, 0.05), r=0.005, seg=0.03) for x in (4.23, 4.29, 4.42, 4.48)]
block('dark', (3, 0.36, 1.7), (5.9, 0.5, 2.85), r=0.01, seg=1); block('dark', (3, 0.62, 3.3), (5.9, 0.5, 0.75), r=0.01, seg=1)
# --- the front, upper floor
Y = UP
sheet('front', 5.44, 1.5, lambda u, v, h: np.c_[0.28 + u, Y + 0.02 - h, 4.03 + v], lambda m: ~(((np.abs(m[:, 0] - 1.68) < 0.43) | (np.abs(m[:, 0] - 4.32) < 0.43)) & (m[:, 2] > 4.2)), shift=(0.06, 0.1), normal=(0, -1, 0))
for x in (0.155, 5.845):
    sheet('wall', 0.3, 1.45, lambda u, v, h: np.c_[x - 0.15 + u, Y - 0.12 - h, 4.05 + v], lambda m: m[:, 0] > -9, 0.02, (1.0 + x * 0.3, 1.9), normal=(0, -1, 0)); s = 1 if x < 3 else -1; sheet('wall', 0.16, 1.45, lambda u, v, h: np.c_[np.full_like(u, x + s * 0.15) + s * h, Y - 0.12 + u, 4.05 + v], lambda m: m[:, 0] > -9, 0.02, (1.5 + x * 0.3, 1.9), normal=(s, 0, 0)); sheet('wall', 0.3, 1.45, lambda u, v, h: np.c_[np.full_like(u, x - s * 0.15) - s * h, Y - 0.12 + u, 4.05 + v], lambda m: m[:, 0] > -9, 0.02, (2.1 + x * 0.3, 1.9), normal=(-s, 0, 0))
    for i, (o, z) in enumerate(((0.05, 5.32), (0.12, 5.40), (0.19, 5.48))): block('stone', (x, Y + 0.02 - o / 2, z), (0.33 + 0.015 * i, 0.3 + o, 0.075), r=0.012, seg=0.05, tint=(1.0, 0.98, 0.93), rough=0.005)
beam((0.3, Y - 0.01, 4.13), (5.7, Y - 0.01, 4.13), 0.13, 0.13); beam((0.3, Y - 0.01, 5.42), (5.7, Y - 0.01, 5.42), 0.14, 0.17, tint=0.85); tube('timber', (0.05, Y - 0.02, 5.56), (5.95, Y - 0.02, 5.56), 0.07, tint=0.75)
for x in (0.4, 3.0, 5.6): beam((x, Y - 0.01, 4.1), (x, Y - 0.01, 5.4), 0.14, 0.15, up=(0, 1, 0))
def window(cx, z0, z1, w):
    y = Y - 0.02
    for x in (cx - w / 2 - 0.035, cx + w / 2 + 0.035): beam((x, y, z0 - 0.02), (x, y, z1 + 0.05), 0.075, 0.12, up=(0, 1, 0), r=0.006)
    beam((cx - w / 2 - 0.13, y - 0.03, z0 - 0.02), (cx + w / 2 + 0.13, y - 0.03, z0 - 0.02), 0.17, 0.05, r=0.008); beam((cx - w / 2 - 0.07, y, z1 + 0.03), (cx + w / 2 + 0.07, y, z1 + 0.03), 0.12, 0.06, r=0.006); block('paper', (cx, y + 0.035, (z0 + z1) / 2), (w, 0.004, z1 - z0), r=0.001, seg=0.06, scale=1.0)
    for s in (-1, 1):
        a = cx + (s - 1) / 2 * w / 2 + 0.004; b = a + w / 2 - 0.008; ang = U(-0.02, 0.02); fr = dict(r=0.004, seg=0.15, rough=0.0012, tint=0.9); st = 0.042; yy = y + 0.005 + s * 0.002; mid = z0 + (z1 - z0) * 0.27
        for x in (a + st / 2, b - st / 2): beam((x, yy, z0 + 0.006), (x, yy, z1 - 0.004), st, 0.04, up=(0, 1, 0), **fr)
        for z in (z0 + st / 2 + 0.006, mid, z1 - st / 2 - 0.004): beam((a + st, yy, z), (b - st, yy, z), 0.038, st, **fr)
        block('board', ((a + b) / 2, yy + 0.008, (z0 + mid) / 2), (b - a - 2 * st + 0.01, 0.014, mid - z0 - st), r=0.004, seg=0.1, scale=2.0, col=COLS[1], tint=0.9)
        n = 7; xs = np.linspace(a + st, b - st, n + 2)[1:-1]; lo, hi = mid + st / 2, z1 - st - 0.004
        for x in xs: beam((x, yy, lo), (x, yy, hi), 0.0105, 0.018, up=(0, 1, 0), r=0.0025, seg=0.4, rough=0.0006, tint=0.85)
        for z in (lo + (hi - lo) * 0.2, lo + (hi - lo) * 0.26, lo + (hi - lo) * 0.74, lo + (hi - lo) * 0.8): beam((a + st, yy + 0.002, z), (b - st, yy + 0.002, z), 0.014, 0.0105, r=0.0025, seg=0.4, rough=0.0006, tint=0.85)
window(1.68, 4.27, 5.28, 0.78); window(4.32, 4.27, 5.28, 0.78); block('dark', (3, Y + 0.42, 4.8), (5.9, 0.6, 1.62), r=0.01, seg=1)

# --- stone: the foot of the house, the steps, the street
def course(a, b, z0, z1, deep, face, tint=0.9, hang=0.0):  # a row of blocks along a line. face: which way they look (degrees round z)
    a, b = A(a, float), A(b, float); L = np.linalg.norm(b - a); d = (b - a) / L; n = max(1, int(L / 0.55)); e = np.r_[0, np.cumsum(U(0.6, 1.5, n))]; e = e / e[-1] * L; R = np.c_[np.r_[d, 0], A([-d[1], d[0], 0]), [0, 0, 1.]]; m = A([-d[1], d[0]])
    for p, q in zip(e[:-1], e[1:]): c = a + d * (p + q) / 2 + m * (deep / 2 + U(-0.012, 0.012)); block('stone', (*c, (z0 + z1) / 2), (q - p - U(0.004, 0.012), deep, z1 - z0 - 0.004), R @ turn(U(-0.01, 0.01), U(-0.004, 0.004), U(-0.008, 0.008)), r=0.018, seg=0.028, grain=0, scale=1.1, tint=A([1, 0.985, 0.95]) * U(0.72, 1.02) * tint, rough=0.009, lump=0.13)
course((-0.12, -0.24), (3.35, -0.24), 0.13, PLINTH, 0.5, 0); course((3.35, -0.24), (6.12, -0.24), 0.13, PLINTH, 0.5, 0); course((-0.1, -0.21), (6.1, -0.21), -0.06, 0.13, 0.4, 0, 0.75)
course((-0.12, 8.1), (-0.12, 0.27), 0.11, PLINTH, 0.3, 0, 0.85); course((-0.1, 8.1), (-0.1, 0.2), -0.06, 0.11, 0.3, 0, 0.72); block('stone', (4.35, -0.45, 0.065), (1.5, 0.42, 0.15), turn(0.006, 0.004, 0.01), r=0.025, seg=0.028, grain=0, tint=0.95, rough=0.01)
JOINT_AT = []
def street(x0, x1, y0, y1):
    y = y0
    while y < y1 - 0.1:
        w = min(U(0.36, 0.62), y1 - y); w = y1 - y if y1 - y - w < 0.25 else w; x = x0 - U(0, 0.8)
        while x < x1:
            l = U(0.6, 1.5); near = -4.4 < y and -1.5 < x < 8; c = A([x + l / 2, y + w / 2]); wear = U(0, 1)
            z = -0.075 + U(-0.007, 0.007) + 0.013 * wob(A([[*c, 0]]), 1.6)[0]; block('stone', (*c, z), (l - U(0.01, 0.028), w - U(0.01, 0.026), 0.15), turn(U(-0.009, 0.009), U(-0.006, 0.006), U(-0.012, 0.012)), r=0.02, seg=0.026 if near else 0.06, grain=0, scale=1.25, tint=A([1, 0.985, 0.955]) * U(0.5, 0.86), rough=0.0075, lump=0.16, skip=((2, -1),)); x += l; near and U() < 0.45 and JOINT_AT.append((x + U(-0.004, 0.004), y + U(0.05, w - 0.05))); near and U() < 0.3 and JOINT_AT.append((x - U(0.1, l - 0.1), y))
        y += w
street(-9, 13, -7.0, -0.26); street(-1.9, -0.12, -0.26, 8.6)
def ground(x0, x1, y0, y1, z, mat, amp, cell=0.04):
    a, b = int((y1 - y0) / cell) + 1, int((x1 - x0) / cell) + 1; y, x = [q.ravel() for q in np.meshgrid(np.linspace(y0, y1, a), np.linspace(x0, x1, b), indexing='ij')]; h = z + amp * wob(np.c_[x, y, x * 0], 0.12) + amp * wob(np.c_[x, y, x * 0 + 3], 0.7); g = grid(a, b); p = np.c_[x, y, h]; q = h.reshape(a, b); gy, gx = np.gradient(q, cell); M[mat].add(p, unit(np.c_[-gx.ravel(), -gy.ravel(), np.ones(len(p))]), np.c_[x, y] / 1.4, 1.0, g[:, ::-1] if np.cross(p[g[0, 1]] - p[g[0, 0]], p[g[0, 2]] - p[g[0, 0]])[2] < 0 else g)
ground(-9, 13, -7, 0.3, -0.02, 'mud', 0.005); ground(-2, 0, 0.3, 8.6, -0.014, 'mud', 0.005); ground(-9, 13, -7, 0.2, -0.0065, 'water', 0, 1.0)

# --- the garden walls on both sides: plaster, stone foot, a small roof of tiles
for x0, x1, y, kx in ((6.0, 13.0, 0.35, 0), (-9.0, -2.0, 0.35, 1)):
    sheet('wall', 7.0, 2.75, lambda u, v, h: np.c_[x0 + u if not kx else x1 - u, y - h, 0.2 + v], lambda m: m[:, 0] > -99, normal=(0, -1, 0)); course((x0, y - 0.09), (x1, y - 0.09), -0.05, 0.22, 0.3, 0, 0.8)
    block('stone', ((x0 + x1) / 2, y + 0.12, 2.95), (7.0, 0.36, 0.09), r=0.012, seg=0.07, grain=0, tint=(0.95, 0.93, 0.88), rough=0.006); block('stone', ((x0 + x1) / 2, y + 0.12, 3.03), (7.0, 0.5, 0.07), r=0.012, seg=0.07, grain=0, tint=(0.95, 0.93, 0.88), rough=0.006)
    roof(x0 + 0.02, x1 - 0.02, (y - 0.26, 3.08), (y + 0.12, 3.3), 0, 0); roof(x0 + 0.02, x1 - 0.02, (y + 0.5, 3.08), (y + 0.12, 3.3), 0, 0); block('stone', ((x0 + x1) / 2, y + 0.12, 3.37), (7.0, 0.2, 0.12), r=0.03, seg=0.06, grain=0, tint=0.62, rough=0.01)
sheet('wall', 7.0, 2.75, lambda u, v, h: np.c_[np.full_like(u, -2.0) + h, 0.35 + u * 1.15, 0.2 + v], lambda m: m[:, 0] > -99, normal=(1, 0, 0)); block('stone', (-2.15, 4.4, 3.0), (0.4, 8.1, 0.12), r=0.012, seg=0.07, grain=1, tint=0.8, rough=0.006); course((-1.9, 0.3), (-1.9, 8.4), -0.05, 0.22, 0.3, 0, 0.75)

# --- what stands behind: plain houses in the same skins, seen only from far away
def flat_(mat, q, n, t, c, f): M[mat].add(q, np.broadcast_to(n, q.shape), t, c, f if np.cross(q[f[0][1]] - q[f[0][0]], q[f[0][2]] - q[f[0][0]]) @ n > 0 else f[:, ::-1])
def far(x0, y0, w, d, eave, rise, tint):
    for a, b, n in (((x0, y0), (x0 + w, y0), (0, -1, 0)), ((x0, y0 + d), (x0, y0), (-1, 0, 0)), ((x0 + w, y0), (x0 + w, y0 + d), (1, 0, 0))):
        a, b = A(a, float), A(b, float); L = np.linalg.norm(b - a); g = abs(n[0]); up = eave + 0.1; pts = [(0, 0), (L, 0), (L, up)] + ([(L / 2, up + rise)] if g else []) + [(0, up)]; q = A([[*(a + (b - a) * u / L), v] for u, v in pts]); t = A([[u / 8.0 + x0 * 0.13, 1 - v / 7.6] for u, v in pts]); f = A([[0, i, i + 1] for i in range(1, len(pts) - 1)]); flat_('side', q, A(n, float), t, tint, f)
    e = 0.45; k = rise / (d / 2)
    for s in (-1, 1):
        my = y0 + d / 2; ey = my + s * (d / 2 + e); E = A([0, ey, eave - e * k]); Q = A([0, my, eave + rise]); L = np.linalg.norm(Q - E); S = (Q - E) / L; X = A([1., 0, 0]) * (1 if s < 0 else -1); N = np.cross(X, S); n = int((w + 0.4) / 0.2)
        for c in range(n + 1 if s < 0 else 0): g = U(0.42, 0.72) * tint; TILES[('far', 0)].append((np.c_[X, S * L, N, E + A([x0 - 0.2 + c * 0.2, 0, 0]) + N * 0.1], (g, g, g)))
        q = A([E + A([x0 - 0.2, 0, 0]), E + A([x0 + w + 0.2, 0, 0]), Q + A([x0 + w + 0.2, 0, 0]), Q + A([x0 - 0.2, 0, 0])]) + N * 0.06; [flat_('tile', q - N * o, N * z, A([[0, 0], [w, 0], [w, L], [0, L]]) * 0.8, 0.42 * tint, A([[0, 1, 2], [0, 2, 3]])) for o, z in ((0, 1), (0.05, -1))]
    block('stone', (x0 + w / 2, y0 + d / 2, eave + rise + 0.12), (w + 0.3, 0.2, 0.3), r=0.03, seg=0.5, grain=0, tint=0.5)
    for u in (0.3, 0.68):
        block('paper' if U() < 0.35 else 'dark', (x0 + w * u, y0 - 0.01, eave - 1.0), (0.8, 0.06, 1.0), r=0.01, seg=1); [beam((x0 + w * u + e, y0 - 0.05, eave - 1.52), (x0 + w * u + e, y0 - 0.05, eave - 0.48), 0.09 if abs(e) > 0.3 else 0.03, 0.05, up=(0, 1, 0), seg=1) for e in (-0.42, -0.21, 0, 0.21, 0.42)]; beam((x0 + w * u - 0.46, y0 - 0.05, eave - 0.48), (x0 + w * u + 0.46, y0 - 0.05, eave - 0.48), 0.06, 0.09, seg=1); beam((x0 + w * u - 0.5, y0 - 0.03, eave - 1.55), (x0 + w * u + 0.5, y0 - 0.03, eave - 1.55), 0.1, 0.1)
for h in ((7.4, 3.2, 6.4, 7.5, 4.9, 2.1, 0.9), (14.6, 1.0, 7.0, 8.0, 5.7, 2.3, 0.8), (-9.4, 3.0, 6.6, 8.0, 5.2, 2.2, 0.85), (-3.5, 13.0, 8.0, 8.0, 5.8, 2.3, 0.8), (6.5, 14.0, 7.0, 8.0, 6.2, 2.4, 0.7), (-19.5, 0.6, 9.0, 8.0, 5.7, 2.3, 0.8), (-22, -13.5, 9.0, 6.4, 5.5, 2.3, 0.75), (23, -1.5, 8.0, 8.0, 5.2, 2.3, 0.75), (15.5, 13, 9, 8, 6.4, 2.4, 0.7), (-14, 14, 8, 8, 6.0, 2.4, 0.7), (-37, -10, 9, 11.5, 5.4, 2.6, 0.75), (-30, 9, 9, 8, 6.2, 2.4, 0.7), (34, -10, 9, 11.5, 5.4, 2.6, 0.75), (-24, -19, 9, 8, 6.0, 2.4, 0.7), (24, -15, 9, 8, 5.6, 2.4, 0.7)): far(*h)
for a, b, y in ((13.0, 14.7, 0.35), (-10.6, -9.0, 0.35), (21.5, 23.1, 0.35)): flat_('wall', A([[a, y, 0], [b, y, 0], [b, y, 3.1], [a, y, 3.1]]), A([0, -1., 0]), A([[0, 1], [0.25, 1], [0.25, 0.1], [0, 0.1]]), 0.9, A([[0, 1, 2], [0, 2, 3]])); block('stone', ((a + b) / 2, y, 3.12), (b - a, 0.5, 0.16), r=0.03, seg=0.5, grain=0, tint=0.5)
q = A([[-60, -40, -0.05], [60, -40, -0.05], [60, 60, -0.05], [-60, 60, -0.05]]); flat_('field', q, A([0, 0, 1.]), q[:, :2] / 1.6, 0.42, A([[0, 1, 2], [0, 2, 3]]))
def tuft(x, y, z, size, n, lean=0.0):
    for _ in range(n):
        a = U(0, 6.283); l = size * U(0.45, 1.15); w = U(0.0016, 0.0032) * (1 + size * 4); d = A([np.cos(a), np.sin(a) - lean, 0]); side = A([-d[1], d[0], 0]); b = A([x, y, z]) + d * U(0, 0.018) + side * U(-0.02, 0.02); s = np.linspace(0, 1, 6); out = l * U(0.15, 0.75); c = b + d * (s[:, None] ** 2) * out + A([0, 0, 1.]) * ((s - 0.35 * s ** 3 * (out / l) * 1.6)[:, None]) * l; k = (w * (1 - s) ** 0.6)[:, None] * side; p = np.r_[c - k, c + k]; g = A([[0, 6, 1], [1, 6, 7], [1, 7, 2], [2, 7, 8], [2, 8, 3], [3, 8, 9], [3, 9, 4], [4, 9, 10], [4, 10, 5]]); dry = U(0, 1) ** 2; col = (A([0.105, 0.155, 0.045]) * (1 - dry) + A([0.33, 0.27, 0.12]) * dry) * U(0.7, 1.25); M['grass'].add(p, np.broadcast_to(unit(d * 0.35 + A([0, 0, 1.])), p.shape), np.r_[np.c_[s, s * 0], np.c_[s, s * 0 + 1]], np.r_[col * (0.45 + 0.55 * s[:, None]), col * (0.45 + 0.55 * s[:, None])], g)
JOINTS = []
for _ in range(95): tuft(U(-1.85, 6.6), -0.27 + U(-0.05, 0.03), -0.012, U(0.05, 0.16), rng.integers(6, 16), 0.5)
for _ in range(60): tuft(U(6.2, 12.5) if U() < 0.6 else U(-8.5, -2.1), 0.2 + U(-0.1, 0.02), -0.012, U(0.06, 0.22), rng.integers(6, 16), 0.6)
for _ in range(60): x = -0.3 + U(-0.03, 0.05) if U() < 0.6 else -1.72 + U(-0.05, 0.03); tuft(x, U(0, 8), -0.012, U(0.06, 0.2), rng.integers(6, 16))
for x, y in JOINT_AT: tuft(x, y, -0.012, U(0.025, 0.08), rng.integers(4, 11))

# --- a paper lantern under the eave
LX, LY, LZ = 3.0, -0.36, 2.52
t = np.linspace(0, 1, 49); th = np.linspace(0, 2 * np.pi, 49); prof = 0.075 + 0.095 * np.sin(np.pi * t) ** 0.62 + 0.0022 * np.abs(np.sin(t * np.pi * 14)); p = np.stack([LX + prof[:, None] * np.cos(th), LY + prof[:, None] * np.sin(th), np.broadcast_to(LZ + 0.4 * (t[:, None] - 0.5), (49, 49))], -1); g = np.gradient(prof, t * 0.4); nn = unit(np.stack([np.broadcast_to(np.cos(th), (49, 49)), np.broadcast_to(np.sin(th), (49, 49)), np.broadcast_to(-g[:, None], (49, 49))], -1)); M['lantern'].add(p.reshape(-1, 3), nn.reshape(-1, 3), np.stack(np.broadcast_arrays(th[None] / 6.283, t[:, None]), -1).reshape(-1, 2), 1.0, grid(49, 49)[:, ::-1])
for z in (-0.21, 0.21): tube('timber', (LX, LY, LZ + z - 0.014), (LX, LY, LZ + z + 0.014), 0.08, sides=28, tint=0.6, rough=0)
tube('iron', (LX, LY, LZ + 0.22), (LX, LY, 3.16), 0.004, sides=6, rough=0)

# --- the tile shapes
def shell(w, rise, long, up, seed, taper=0.94):            # a bent tile, both faces and its edges
    a, b = 4, 11; s = np.linspace(-1, 1, b); v = np.linspace(-0.004, long, a); r = (w * w / 4 + rise * rise) / (2 * rise); th = np.arcsin(w / 2 / r) * s; X = r * np.sin(th); Z = (r * np.cos(th) - (r - rise)) * up; k = np.linspace(1, taper, a); warp = wob(np.c_[X, X * 0 + seed, X * 0], 0.1) * 0.0015
    P = np.stack([X[None] * k[:, None], np.broadcast_to(v[:, None], (a, b)), np.broadcast_to(Z + warp, (a, b))], -1); nn = np.stack([np.sin(th) * up, th * 0, np.cos(th)], -1); nn = unit(nn if up > 0 else np.stack([np.sin(th), th * 0, np.cos(th)], -1) * A([-1, 0, 1])); Nn = np.broadcast_to(nn, P.shape); Q = P - Nn * THICK; o = U(0, 1, 2); uv = np.stack([P[..., 0], P[..., 1]], -1).reshape(-1, 2) * 1.6 + o; g = grid(a, b); m = Mesh()
    top = P.reshape(-1, 3); fn = np.cross(top[g[0, 1]] - top[g[0, 0]], top[g[0, 2]] - top[g[0, 0]]); g = g if fn[2] > 0 else g[:, ::-1]; m.add(top, Nn.reshape(-1, 3), uv, 1.0, g); m.add(Q.reshape(-1, 3), -Nn.reshape(-1, 3), uv + 0.3, 1.0, g[:, ::-1])
    for e, d in ((0, A([0, -1., 0])), (-1, A([0, 1., 0]))): q = np.r_[P[e], Q[e]]; g2 = grid(2, b); fn = np.cross(q[g2[0, 1]] - q[g2[0, 0]], q[g2[0, 2]] - q[g2[0, 0]]); m.add(q, np.broadcast_to(d, q.shape), np.r_[q[:, [0, 2]]] * 1.6 + o, 0.95, g2 if fn @ d > 0 else g2[:, ::-1])
    for e, d in ((0, A([-1., 0, 0])), (-1, A([1., 0, 0]))): q = np.r_[P[:, e], Q[:, e]]; g2 = grid(2, a); fn = np.cross(q[g2[0, 1]] - q[g2[0, 0]], q[g2[0, 2]] - q[g2[0, 0]]); m.add(q, np.broadcast_to(d, q.shape), q[:, [1, 2]] * 1.6 + o, 0.95, g2 if fn @ d > 0 else g2[:, ::-1])
    return m
def endpiece(kind):
    m = Mesh(); o = U(0, 1, 2); n = 24
    if kind == 'disc':                                     # the round face that closes a row of covers, with a rim and a boss
        rad = A([0.0, 0.018, 0.024, 0.044, 0.049, 0.057, 0.06, 0.06]); dep = A([-0.012, -0.011, -0.005, -0.005, -0.011, -0.011, -0.008, 0.02]); c = A([0, 0, 0.0])
    else: rad = A([0.0, 0.03, 0.05, 0.056, 0.06, 0.06]); dep = A([-0.004, -0.004, -0.004, -0.008, -0.006, 0.012]); c = A([0, 0, -0.045])
    th = np.linspace(0, 2 * np.pi, n + 1); sx, sz = (1, 1) if kind == 'disc' else (1.25, 0.72); p = np.stack([c[0] + rad[:, None] * np.cos(th) * sx, c[1] + np.broadcast_to(dep[:, None], (len(rad), n + 1)), c[2] + rad[:, None] * np.sin(th) * sz * np.where((kind == 'drip') & (np.sin(th) < 0), 1.35, 1)], -1); f = grid(len(rad), n + 1); q = p.reshape(-1, 3); fn = np.cross(q[f[:, 1]] - q[f[:, 0]], q[f[:, 2]] - q[f[:, 0]]); i = 2 * n + 1; f = f if fn[i, 1] < 0 else f[:, ::-1]; fn = np.cross(q[f[:, 1]] - q[f[:, 0]], q[f[:, 2]] - q[f[:, 0]]); acc = np.zeros_like(q); [np.add.at(acc, f[:, j], fn) for j in range(3)]; nrm = unit(acc + 1e-12); nrm[:n + 1] = (0, -1, 0); m.add(q, nrm, q[:, [0, 2]] * 1.6 + o, 1.0, f); return m
def rod():                                                 # a whole row of far tiles in one: a half round bar, one metre long, stretched to fit
    m = Mesh(); th = np.linspace(0, np.pi, 6); q = np.r_[[(0.06 * np.cos(t), 0, 0.05 * np.sin(t)) for t in th], [(0.06 * np.cos(t), 1, 0.05 * np.sin(t)) for t in th]]; n = np.r_[[(np.cos(t), 0, np.sin(t)) for t in th]]; g = grid(2, 6); fn = np.cross(q[g[0, 1]] - q[g[0, 0]], q[g[0, 2]] - q[g[0, 0]]); m.add(q, np.r_[n, n], np.c_[q[:, 0] * 2, q[:, 1] * 6], 1.0, g if fn @ n[0] > 0 else g[:, ::-1]); return m
SHAPE = {k: (shell(0.178, 0.04, 0.185, -1, k[1] * 3.1) if k[0] == 'pan' else shell(0.142, 0.046, 0.185, 1, k[1] * 2.7 + 1) if k[0] == 'cover' else rod() if k[0] == 'far' else endpiece(k[0])).done() for k in TILES}
D = {k: m.done() for k, m in M.items() if m.k}

# --- how open every point lies (baked once, in the shape; no light of any hour is in it)
import bpy
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = SAMPLES; sc.cycles.device = 'CPU'; sc.world = bpy.data.worlds.new('w'); sc.world.light_settings.distance = 1.6
def obj(name, p, n, t, c, f, bake=True):
    me = bpy.data.meshes.new(name); me.vertices.add(len(p)); me.vertices.foreach_set('co', p.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index', f.ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, 3)); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(len(f), bool)); uv = me.uv_layers.new(name='uv'); uv.data.foreach_set('uv', (t * [1, 1])[f.ravel()].astype('f4').ravel()); tint = me.attributes.new('tint', 'FLOAT_COLOR', 'POINT'); tint.data.foreach_set('color', np.c_[c, np.ones(len(c))].astype('f4').ravel()); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    if bake: a = me.color_attributes.new('ao', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a
    return o
objs = {k: obj(k, *d) for k, d in D.items() if k not in ('water', 'grass', 'field')}
allp, allf, k0 = [], [], 0; flat = {}
for k, v in TILES.items():
    if not v: continue
    p, n, t, c, f = SHAPE[k]; m = A([x[0] for x in v]); flat[k] = m; q = np.einsum('nij,vj->nvi', m[:, :, :3], p) + m[:, None, :, 3]; allp.append(q.reshape(-1, 3)); allf.append((f[None] + (np.arange(len(v)) * len(p))[:, None, None]).reshape(-1, 3) + k0); k0 += len(v) * len(p)
P, F = np.concatenate(allp).astype('f4'), np.concatenate(allf); objs['tiles'] = obj('tiles', P, P * 0, P[:, :2] * 0, np.ones((len(P), 3)), F)
print({k: len(d[4]) for k, d in D.items()}, 'tiles', sum(map(len, TILES.values())), 'triangles of tiles', len(F), flush=True)
mat = bpy.data.materials.new('m'); [o.data.materials.append(mat) for o in objs.values()]
import time; t0 = time.time()
for o in objs.values(): o.select_set(True)
bpy.context.view_layer.objects.active = objs['timber']; bpy.ops.object.bake(type='AO', target='VERTEX_COLORS'); print('baked in', round(time.time() - t0), 's', flush=True)
def ao(o): a = np.empty(len(o.data.vertices) * 4, 'f4'); o.data.color_attributes['ao'].data.foreach_get('color', a); return a[::4]
AO = {k: ao(o) for k, o in objs.items()}; bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/house.blend', compress=True)

# --- wear that depends on place: moss in the damp corners, grey feet, dust on what lies open
def smooth(a, b, x): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
for k in ('stone', 'timber', 'board', 'mud'):
    p, n, t, c, f = D[k]; a = AO[k]; w = wob(p, 0.35); w2 = wob(p, 0.06); low = smooth(0.7, 0.0, p[:, 2])
    if k in ('stone', 'mud'): moss = smooth(0.62, 0.25, a + 0.12 * w2) * smooth(-0.35, 0.6, w + 0.5 * w2) * (0.85 if k == 'stone' else 0.95) * smooth(9, 3, p[:, 2]); c = c * (1 - 0.35 * smooth(0.5, 0.15, a))[:, None]; c = c * (1 - moss[:, None] * A([0.52, 0.32, 0.74])); c = c * (1 + 0.1 * w)[:, None]
    else: c = c * (1 - 0.28 * low * smooth(-0.6, 0.6, w))[:, None] * (1 + 0.09 * w)[:, None] * (1 - 0.25 * smooth(0.5, 0.1, a))[:, None]
    D[k][3] = np.clip(c, 0, 1).astype('f4')
# --- out
blob = bytearray(); J = {'parts': {}, 'tiles': [], 'lantern': [LX, LY, LZ]}
def push(a): blob.extend(b'\0' * (-len(blob) % 4)); o = len(blob); blob.extend(np.ascontiguousarray(a).tobytes()); return o
def part(p, n, t, c, a, f):
    lo = p.min(0); sp = np.maximum(p.max(0) - lo, 1e-6); d = {'lo': lo.tolist(), 'span': sp.tolist(), 'points': len(p), 'index': f.size}; d['p'] = push(np.round((p - lo) / sp * 65535).astype('u2')); d['n'] = push(np.c_[np.round(n * 127), np.zeros(len(n))].astype('i1')); tl = t.min(0); ts = np.maximum(t.max(0) - tl, 1e-6); d['tlo'] = tl.tolist(); d['tspan'] = ts.tolist(); d['t'] = push(np.round((t - tl) / ts * 65535).astype('u2')); d['c'] = push(np.round(np.clip(np.c_[c, a], 0, 1) * 255).astype('u1')); d['f'] = push(f.astype('u4')); return d
for k, d in D.items(): J['parts'][k] = part(*d[:4], AO.get(k, np.ones(len(d[0]))), d[4])
i = 0
for k, v in TILES.items():
    if not v: continue
    s = SHAPE[k]; a = AO['tiles'][i:i + len(v) * len(s[0])].reshape(len(v), -1); i += a.size; mean = np.median(a, 0); m = A([x[0] for x in v]).astype('f4'); own = a.mean(1) / a.mean(); w = wob(m[:, :, 3], 0.7); moss = np.clip(smooth(-0.1, 0.9, w + rng.normal(0, 0.45, len(w))) * 0.42, 0, 0.6)[:, None] * A([0.42, 0.2, 0.66]); col = A([x[1] for x in v]) * (1 - moss)
    J['tiles'].append({'kind': k[0], 'n': len(v), 'm': push(m), 'c': push(np.clip(np.c_[col * 0.8, own * 0.5], 0, 1).astype('f4')), 'shape': part(*s[:4], mean, s[4])})
open(f'{OUT}/house.bin', 'wb').write(blob); json.dump(J, open(f'{OUT}/house.json', 'w')); print('house.bin', round(len(blob) / 1e6, 1), 'MB')
