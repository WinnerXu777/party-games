"""The tools every piece of the city is made with: worn boxes, timbers, tubes, plaster sheets, boards, bricks, tiled roofs, and saving with baked shade.
Taken from sample/house.py. Metres, x along the wall, y inwards, z up; the outer face lies at y = 0 and looks to -y.
fresh(seed) empties the table before each piece; save(name) bakes and writes OUT/<name>.{bin,json,blend}."""
import sys, json, time, numpy as np
OUT = sys.argv[1]
rng = np.random.default_rng(4); A = np.array
def U(*a): return rng.uniform(*a)
class Mesh:
    def __init__(s): s.p, s.n, s.t, s.c, s.f, s.k = [], [], [], [], [], 0
    def add(s, p, n, t, c, f): s.p.append(p); s.n.append(n); s.t.append(t); s.c.append(np.broadcast_to(np.asarray(c, float), (len(p), 3)) if np.ndim(c) < 2 else c); s.f.append(np.asarray(f) + s.k); s.k += len(p)
    def done(s): return [np.concatenate(x).astype(d) for x, d in ((s.p, 'f4'), (s.n, 'f4'), (s.t, 'f4'), (s.c, 'f4'), (s.f, 'i4'))]
MATS = ('timber', 'board', 'stone', 'brick', 'mud', 'clean', 'poor', 'side', 'iron', 'paper', 'dark', 'grass', 'tile', 'water', 'field'); M = {k: Mesh() for k in MATS}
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
    h = np.load(f'{OUT}/{mat}_h.npy'); FW, FH = h.shape[1] * 0.01, h.shape[0] * 0.01; a, b = int(H / cell) + 1, int(W / cell) + 1; v, u = [q.ravel() for q in np.meshgrid(np.linspace(0, H, a), np.linspace(0, W, b), indexing='ij')]; su, sv = u + shift[0], v + shift[1]; hh = h[np.clip(((FH - sv) * 100).astype(int), 0, h.shape[0] - 1), np.clip((su * 100).astype(int), 0, h.shape[1] - 1)] + 0.008 * wob(np.c_[u, v, v * 0], 1.2); hh = 0.014 + (hh - 0.014) * smooth(0, 0.07, np.minimum(u, W - u))      # flat at its ends, so that the next piece goes on without a step
    p = place(u, v, hh * depth); f = grid(a, b); m = p[f].mean(1); f = f[keep(m)]; fn = np.cross(p[f[0, 1]] - p[f[0, 0]], p[f[0, 2]] - p[f[0, 0]]); n = A(normal, float); f = f if fn @ n > 0 else f[:, ::-1]; M[mat].add(p, np.broadcast_to(n, p.shape), np.c_[su / FW, 1 - sv / FH], 1.0, f)

# --- roofs: tiles are put down as copies of a few shapes
TILES = {('pan', i): [] for i in range(6)} | {('cover', i): [] for i in range(6)} | {('disc', i): [] for i in range(2)} | {('drip', i): [] for i in range(2)} | {('far', 0): []}; PITCH, SHOW, THICK = 0.2, 0.075, 0.012
def put(kind, at, X, S, N, tilt=0.0, tint=1.0, jit=1.0):   # X across, S up the slope, N away from the roof
    B = np.c_[X, S, N] @ turn(tilt + U(-0.02, 0.02) * jit, U(-0.03, 0.03) * jit, U(-0.035, 0.035) * jit); i = rng.integers(sum(k[0] == kind for k in TILES)); g = float(np.clip(rng.normal(0.74, 0.17), 0.36, 1.2)) * tint; warm = U(-0.05, 0.07); TILES[(kind, int(i))].append((np.c_[B, at], (g * (1 + warm), g, g * (1 - warm))))
def roof(x0, x1, eave, ridge, sag=0.03, lift=0.0, tint=1.0, slip=0.012, gone=None):   # a slice of any width: next to another slice the rows go on
    e, r = A([0, *eave], float), A([0, *ridge], float); L = np.linalg.norm(r - e); S = (r - e) / L; X = A([1., 0, 0]); X = X if np.cross(X, S)[2] > 0 else -X; N = np.cross(X, S); cols = int(round((x1 - x0) / PITCH)); pitch = (x1 - x0) / cols; rows = int(L / SHOW); tilt = np.arctan(THICK * 1.25 / SHOW); mid = (x0 + x1) / 2; half = (x1 - x0) / 2
    def on(x, s): return e + A([x, 0, 0]) + S * s + N * (0.045 + wob(A([[x, s, eave[0]]]), 1.7)[0] * 0.016 * np.clip(min(x - x0, x1 - x) / 0.3, 0, 1) - sag * np.sin(np.pi * s / L) + lift * (abs(x - mid) / half) ** 4 * (1 - s / L))
    for c in range(cols):
        for kind, x, up in (('pan', x0 + (c + 0.25) * pitch, 0.0), ('cover', x0 + (c + 0.75) * pitch, 0.036)):
            x += U(-0.004, 0.004); lane = U(0.93, 1.05)
            for k in range(rows):
                off = -U(0.01, 0.045) if U() < slip else 0
                if gone and gone(x, k * SHOW): continue
                put(kind, on(x, k * SHOW + off + U(-0.004, 0.004)) + N * (up + THICK * 1.6), X, S, N, -tilt, lane * tint)
            put('disc' if kind == 'cover' else 'drip', on(x, -0.006) + N * (up + THICK * 1.6), X, S, N, 0, 0.9 * tint, 0.5)
    return S, N, L
def rafters(x0, x1, eave, ridge, out, r=0.036, pitch=0.21, drop=0.055):
    e, q = A([0, *eave], float), A([0, *ridge], float); S = unit(q - e); X = A([1., 0, 0]); N = np.cross(X, S); N = N if N[2] > 0 else -N; n = int(round((x1 - x0) / pitch)); a = e - N * (drop + r)
    for i in range(n): x = x0 + (x1 - x0) * (i + 0.5) / n + U(-0.012, 0.012); tube('timber', a + A([x, 0, 0]) + S * U(0.02, 0.05), a + A([x, 0, 0]) + S * out, r * U(0.9, 1.08), sides=10, seg=0.3, tint=0.8, rough=0.003)
    c = e - N * (drop * 0.55) + S * (out / 2 + 0.01) + A([(x0 + x1) / 2, 0, 0]); block('timber', c, (x1 - x0 + 0.012, out, 0.016), np.c_[X, S, np.cross(X, S)], grain=0, tint=0.62, seg=0.4)
    a = e - N * 0.02 + S * 0.02; beam(a + A([x0, 0, 0]), a + A([x1, 0, 0]), 0.05, 0.035, tint=0.7)

COLS = [(0, .132), (.132, .287), (.287, .422), (.422, .563), (.563, .707), (.707, .851), (.851, 1)]
def boards(x0, x1, z0, z1, y, w=0.17, deep=0.028, tint=1.0):
    n = max(1, int(round((x1 - x0) / w))); e = np.r_[0, np.cumsum(U(0.8, 1.2, n))]; e = x0 + e / e[-1] * (x1 - x0)
    for a, b in zip(e[:-1], e[1:]):
        c = COLS[rng.integers(7)]; g = U(0.004, 0.009); lo = U(0, 0.012); block('board', ((a + b) / 2, y + U(-0.007, 0.007), (z0 + z1 + lo) / 2), (b - a - g, deep, z1 - z0 - lo), turn(U(-0.0025, 0.0025), U(-0.0025, 0.0025), U(-0.018, 0.018)), r=0.004, seg=0.12, scale=2.0, col=c, tint=tint * U(0.72, 1.12), rough=0.0018, lump=0.5)
# --- stone: the foot of the house, the steps, the street
def course(a, b, z0, z1, deep, face, tint=0.9, hang=0.0):  # a row of blocks along a line. face: which way they look (degrees round z)
    a, b = A(a, float), A(b, float); L = np.linalg.norm(b - a); d = (b - a) / L; n = max(1, int(L / 0.55)); e = np.r_[0, np.cumsum(U(0.6, 1.5, n))]; e = e / e[-1] * L; R = np.c_[np.r_[d, 0], A([-d[1], d[0], 0]), [0, 0, 1.]]; m = A([-d[1], d[0]])
    for p, q in zip(e[:-1], e[1:]): c = a + d * (p + q) / 2 + m * (deep / 2 + U(-0.012, 0.012)); block('stone', (*c, (z0 + z1) / 2), (q - p - U(0.004, 0.012), deep, z1 - z0 - 0.004), R @ turn(U(-0.01, 0.01), U(-0.004, 0.004), U(-0.008, 0.008)), r=0.018, seg=0.028, grain=0, scale=1.1, tint=A([1, 0.985, 0.95]) * U(0.72, 1.02) * tint, rough=0.009, lump=0.13)
JOINT_AT = []
def street(x0, x1, y0, y1):
    y = y0
    while y < y1 - 0.1:
        w = min(U(0.36, 0.62), y1 - y); w = y1 - y if y1 - y - w < 0.25 else w; x = x0 - U(0, 0.8)
        while x < x1:
            l = U(0.6, 1.5); near = -4.4 < y and -1.5 < x < 8; c = A([x + l / 2, y + w / 2]); wear = U(0, 1)
            z = -0.075 + U(-0.007, 0.007) + 0.013 * wob(A([[*c, 0]]), 1.6)[0]; block('stone', (*c, z), (l - U(0.01, 0.028), w - U(0.01, 0.026), 0.15), turn(U(-0.009, 0.009), U(-0.006, 0.006), U(-0.012, 0.012)), r=0.02, seg=0.026 if near else 0.06, grain=0, scale=1.25, tint=A([1, 0.985, 0.955]) * U(0.5, 0.86), rough=0.0075, lump=0.16, skip=((2, -1),)); x += l; near and U() < 0.45 and JOINT_AT.append((x + U(-0.004, 0.004), y + U(0.05, w - 0.05))); near and U() < 0.3 and JOINT_AT.append((x - U(0.1, l - 0.1), y))
        y += w
def ground(x0, x1, y0, y1, z, mat, amp, cell=0.04):
    a, b = int((y1 - y0) / cell) + 1, int((x1 - x0) / cell) + 1; y, x = [q.ravel() for q in np.meshgrid(np.linspace(y0, y1, a), np.linspace(x0, x1, b), indexing='ij')]; h = z + amp * wob(np.c_[x, y, x * 0], 0.12) + amp * wob(np.c_[x, y, x * 0 + 3], 0.7); g = grid(a, b); p = np.c_[x, y, h]; q = h.reshape(a, b); gy, gx = np.gradient(q, cell); M[mat].add(p, unit(np.c_[-gx.ravel(), -gy.ravel(), np.ones(len(p))]), np.c_[x, y] / 1.4, 1.0, g[:, ::-1] if np.cross(p[g[0, 1]] - p[g[0, 0]], p[g[0, 2]] - p[g[0, 0]])[2] < 0 else g)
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
def tuft(x, y, z, size, n, lean=0.0):
    for _ in range(n):
        a = U(0, 6.283); l = size * U(0.45, 1.15); w = U(0.0016, 0.0032) * (1 + size * 4); d = A([np.cos(a), np.sin(a) - lean, 0]); side = A([-d[1], d[0], 0]); b = A([x, y, z]) + d * U(0, 0.018) + side * U(-0.02, 0.02); s = np.linspace(0, 1, 6); out = l * U(0.15, 0.75); c = b + d * (s[:, None] ** 2) * out + A([0, 0, 1.]) * ((s - 0.35 * s ** 3 * (out / l) * 1.6)[:, None]) * l; k = (w * (1 - s) ** 0.6)[:, None] * side; p = np.r_[c - k, c + k]; g = A([[0, 6, 1], [1, 6, 7], [1, 7, 2], [2, 7, 8], [2, 8, 3], [3, 8, 9], [3, 9, 4], [4, 9, 10], [4, 10, 5]]); dry = U(0, 1) ** 2; col = (A([0.105, 0.155, 0.045]) * (1 - dry) + A([0.33, 0.27, 0.12]) * dry) * U(0.7, 1.25); M['grass'].add(p, np.broadcast_to(unit(d * 0.35 + A([0, 0, 1.])), p.shape), np.r_[np.c_[s, s * 0], np.c_[s, s * 0 + 1]], np.r_[col * (0.45 + 0.55 * s[:, None]), col * (0.45 + 0.55 * s[:, None])], g)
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

def fresh(seed):
    global rng; rng = np.random.default_rng(seed); JOINT_AT.clear()
    for k in M: M[k].__init__()
    for v in TILES.values(): v.clear()
def smooth(a, b, x): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
def around(x0, x1, z0, z1, hole=None):                     # what is left of a wall when an opening (x0, x1, z0, z1) is cut out
    if not hole: return [(x0, x1, z0, z1)]
    a, b, c, d = hole; return [r for r in ((x0, a, z0, z1), (b, x1, z0, z1), (a, b, z0, c), (a, b, d, z1)) if r[1] - r[0] > 1e-3 and r[3] - r[2] > 1e-3]
def bricks(rects, y=0.0, mat='brick', tone=(0.62, 1.0), warm=0.03, r=0.005, jit=0.0015, chip=0.0015, W=2.0, scale=0.7):
    """rects: (x0, x1, z0, z1, key). A brick over the edge of the piece (0 or W) is cut there; its neighbour in the next piece has the same key, so both halves look like one"""
    n = len(rects); G = A([np.random.default_rng((9, int(k[4]))).random(8) for k in rects]); q = A([k[:4] for k in rects], float); o = A([-0.6, 0.15, 1.0]) * r; e = np.r_[o, -o[::-1]][None]; side = A([0, 0, 0, 1, 1, 1]); nx = A([-1, -0.7, -0.12, 0.12, 0.7, 1.0]); dep = A([r + 0.008, r * 0.5, 0, 0, r * 0.5, r + 0.008])
    X = q[:, [0, 1]][:, side] + e; Z = q[:, [2, 3]][:, side] + e; P = np.empty((n, 6, 6, 3)); P[..., 0] = X[:, None, :]; P[..., 2] = Z[:, :, None]; P[..., 1] = y + np.maximum(dep[None, :, None], dep[None, None, :]) + (G[:, 0, None, None] - 0.5) * 2 * jit; cx, cz = X.mean(1), Z.mean(1); P[..., 1] += (P[..., 0] - cx[:, None, None]) * (G[:, 1, None, None] - 0.5) * jit * 12 + (P[..., 2] - cz[:, None, None]) * (G[:, 2, None, None] - 0.5) * jit * 30
    F = P.reshape(-1, 3); w = np.c_[wob(F, 0.05), wob(F + 7, 0.03)] * chip; F[:, 0] += w[:, 0]; F[:, 2] += w[:, 1]; F[:, 0] = np.clip(F[:, 0], 0, W); N = np.empty((n, 6, 6, 3)); N[..., 0] = nx[None, None, :]; N[..., 2] = nx[None, :, None]; N[..., 1] = -np.maximum(0.6, 1 - np.maximum(np.abs(N[..., 0]), np.abs(N[..., 2])) * 0.8)
    g = grid(6, 6); f = (g[None] + (np.arange(n) * 36)[:, None, None]).reshape(-1, 3); fn = np.cross(F[f[:, 1]] - F[f[:, 0]], F[f[:, 2]] - F[f[:, 0]]); ok = (np.linalg.norm(fn, axis=1) > 1e-9) & (np.ptp(F[f][:, :, 0], axis=1) > 1e-5) & (np.ptp(F[f][:, :, 2], axis=1) > 1e-5); f = f[ok]; f = f if fn[:, 1].sum() < 0 else f[:, ::-1]
    v = tone[0] + (tone[1] - tone[0]) * G[:, 3]; v = np.where(G[:, 4] < 0.07, v * 0.6, v); c = v[:, None] * (1 + (G[:, 5, None] ** 2 if warm > 0.1 else G[:, 5, None] - 0.5) * 2 * warm * A([0.6, 0.0, -0.45])); M[mat].add(F, unit(N.reshape(-1, 3)), ((F[:, [0, 2]] - np.repeat(q[:, [0, 2]], 36, 0)) / scale + np.repeat(G[:, 6:8], 36, 0)), np.repeat(c, 36, 0) * np.tile(np.minimum.outer(rim := A([0.4, 0.75, 1, 1, 0.75, 0.4]), rim).ravel(), n)[:, None], f)      # the rim darker: from afar its light edge would glitter
def bond(x0, x1, z0, z1, holes=(), long=0.25, high=0.2 / 3, gap=0.004, row0=0):   # rows of stretchers, each row half a brick on. The rects for bricks()
    out = []
    for r in range(int(round((z1 - z0) / high))):
        a = z0 + r * high; x = x0 - (long / 2 if (r + row0) % 2 else 0); i = 0
        while x < x1 - 1e-6:
            key = (r + row0) * 100 + (i % int(round(2.0 / long))); at = [(x + gap, x + long - gap)]
            for h in holes:
                if a + high > h[2] + 0.01 and a < h[3] - 0.01: at = [p for u, v in at for p in ((u, min(v, h[0])), (max(u, h[1]), v)) if p[1] - p[0] > 0.015]
            out += [(u, v, a + gap, a + high - gap, key) for u, v in at if v > x0 and u < x1]; x += long; i += 1
    return out
def relief(mat, x0, x1, z0, z1, y, high, cell=0.006, tint=1.0, scale=1.1):        # carving: high(x, z) says how far a point stands out
    a, b = int((z1 - z0) / cell) + 1, int((x1 - x0) / cell) + 1; z, x = np.meshgrid(np.linspace(z0, z1, a), np.linspace(x0, x1, b), indexing='ij'); h = high(x, z) + 0.0006 * wob(np.c_[x.ravel(), x.ravel() * 0, z.ravel()], 0.02).reshape(a, b); gz, gx = np.gradient(h, z[1, 0] - z[0, 0], x[0, 1] - x[0, 0]); g = grid(a, b); p = np.c_[x.ravel(), y - h.ravel(), z.ravel()]; M[mat].add(p, unit(np.c_[-gx.ravel(), -np.ones(a * b), -gz.ravel()]), p[:, [0, 2]] / scale, (tint * (0.72 + 0.28 * np.clip(h / max(h.max(), 1e-6), 0, 1)))[..., None].reshape(-1, 1) * np.ones(3), g if np.cross(p[g[0, 1]] - p[g[0, 0]], p[g[0, 2]] - p[g[0, 0]])[1] < 0 else g[:, ::-1])

def save(name, samples=24, ground=True, eave=False, moss=0.6, damp=1.0, near=()):
    """bakes how open each point lies (no light of any hour), then writes the piece. near: plain boxes (at, size) that stand by while it is baked and are not saved"""
    import bpy; t0 = time.time(); SHAPE = {k: (shell(0.178, 0.04, 0.185, -1, k[1] * 3.1) if k[0] == 'pan' else shell(0.142, 0.046, 0.185, 1, k[1] * 2.7 + 1) if k[0] == 'cover' else rod() if k[0] == 'far' else endpiece(k[0])).done() for k, v in TILES.items() if v}; D = {k: m.done() for k, m in M.items() if m.k}
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.device = 'CPU'; sc.world = bpy.data.worlds.new('w'); sc.world.light_settings.distance = 1.6
    def obj(name, p, n, t, c, f):
        me = bpy.data.meshes.new(name); me.vertices.add(len(p)); me.vertices.foreach_set('co', p.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index', f.ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, 3)); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(len(f), bool)); me.uv_layers.new(name='uv').data.foreach_set('uv', t[f.ravel()].astype('f4').ravel()); me.attributes.new('tint', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', np.c_[c, np.ones(len(c))].astype('f4').ravel()); me.color_attributes.active_color = me.color_attributes.new('ao', 'FLOAT_COLOR', 'POINT'); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); return o
    objs = {k: obj(k, *d) for k, d in D.items() if k not in ('water', 'grass', 'field')}; P, F, k0 = [], [], 0
    for k, s in SHAPE.items(): p, f = s[0], s[4]; m = A([x[0] for x in TILES[k]]); q = np.einsum('nij,vj->nvi', m[:, :, :3], p) + m[:, None, :, 3]; P.append(q.reshape(-1, 3)); F.append((f[None] + (np.arange(len(m)) * len(p))[:, None, None]).reshape(-1, 3) + k0); k0 += len(m) * len(p)
    if P: P, F = np.concatenate(P).astype('f4'), np.concatenate(F); objs['tiles'] = obj('tiles', P, P * 0, P[:, :2] * 0, np.ones((len(P), 3)), F)
    mat = bpy.data.materials.new('m'); lo = min(o.data.vertices[0].co.x for o in objs.values()); by = list(near) + ([((1, -3, -0.55), (14, 14, 1))] if ground else []) + ([((1, -0.1, 3.75), (6, 1.1, 0.5))] if eave else [])
    for i, (at, size) in enumerate(by): bpy.ops.mesh.primitive_cube_add(location=at); b = bpy.context.object; b.scale = A(size) / 2; b.name = f'by{i}'; b.data.materials.append(mat)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs.values(): o.data.materials.append(mat); o.select_set(True)
    bpy.context.view_layer.objects.active = next(iter(objs.values())); bpy.ops.object.bake(type='AO', target='VERTEX_COLORS'); AO = {}
    for k, o in objs.items(): a = np.empty(len(o.data.vertices) * 4, 'f4'); o.data.color_attributes['ao'].data.foreach_get('color', a); AO[k] = a[::4]
    [bpy.data.objects.remove(o) for o in list(sc.objects) if o.name.startswith('by')]; bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/{name}.blend', compress=True)
    for k in ('stone', 'timber', 'board', 'mud', 'brick'):  # wear that depends on place: moss in damp corners, grey feet
        if k not in D: continue
        p, n, t, c, f = D[k]; a = AO[k]; w = wob(p, 0.35); w2 = wob(p, 0.06); low = smooth(0.7, 0.0, p[:, 2]) * (1.0 if ground else 0)
        if k in ('stone', 'mud', 'brick'): g = smooth(0.62, 0.25, a + 0.12 * w2) * smooth(-0.35, 0.6, w + 0.5 * w2) * moss * (smooth(3, 0.6, p[:, 2]) if ground else 1); c = c * (1 - 0.35 * smooth(0.5, 0.15, a))[:, None]; c = c * (1 - g[:, None] * A([0.52, 0.32, 0.74])); c = c * (1 + 0.1 * w)[:, None] * (1 - 0.35 * damp * low * smooth(-0.8, 0.5, w))[:, None]
        else: c = c * (1 - 0.28 * damp * low * smooth(-0.6, 0.6, w))[:, None] * (1 + 0.09 * w)[:, None] * (1 - 0.25 * smooth(0.5, 0.1, a))[:, None]
        D[k][3] = np.clip(c, 0, 1).astype('f4')
    blob = bytearray(); J = {'parts': {}, 'tiles': []}
    def push(a): blob.extend(b'\0' * (-len(blob) % 4)); o = len(blob); blob.extend(np.ascontiguousarray(a).tobytes()); return o
    def part(p, n, t, c, a, f): lo = p.min(0); sp = np.maximum(p.max(0) - lo, 1e-6); tl = t.min(0); ts = np.maximum(t.max(0) - tl, 1e-6); return {'lo': lo.tolist(), 'span': sp.tolist(), 'points': len(p), 'index': f.size, 'p': push(np.round((p - lo) / sp * 65535).astype('u2')), 'n': push(np.c_[np.round(n * 127), np.zeros(len(n))].astype('i1')), 'tlo': tl.tolist(), 'tspan': ts.tolist(), 't': push(np.round((t - tl) / ts * 65535).astype('u2')), 'c': push(np.round(np.clip(np.c_[c, a], 0, 1) * 255).astype('u1')), 'f': push(f.astype('u4'))}
    for k, d in D.items(): J['parts'][k] = part(*d[:4], AO.get(k, np.ones(len(d[0]))), d[4])
    i = 0; tri = sum(len(d[4]) for d in D.values())
    for k, s in SHAPE.items():
        v = TILES[k]; a = AO['tiles'][i:i + len(v) * len(s[0])].reshape(len(v), -1); i += a.size; mean = np.median(a, 0); m = A([x[0] for x in v]).astype('f4'); own = a.mean(1) / a.mean(); g = np.clip(smooth(-0.1, 0.9, wob(m[:, :, 3], 0.7) + rng.normal(0, 0.45, len(v))) * 0.7 * moss, 0, 0.6)[:, None] * A([0.42, 0.2, 0.66]); col = A([x[1] for x in v]) * (1 - g); tri += len(v) * len(s[4])
        J['tiles'].append({'kind': k[0], 'n': len(v), 'm': push(m), 'c': push(np.clip(np.c_[col * 0.8, own * 0.5], 0, 1).astype('f4')), 'shape': part(*s[:4], mean, s[4])})
    J['triangles'] = tri; J['seconds'] = round(time.time() - t0); open(f'{OUT}/{name}.bin', 'wb').write(blob); json.dump(J, open(f'{OUT}/{name}.json', 'w')); print(name, tri, 'triangles,', {k: len(d[4]) for k, d in D.items()}, 'tiles', sum(map(len, TILES.values())), J['seconds'], 's', flush=True)
