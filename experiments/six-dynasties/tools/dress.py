"""The clothes, hair, hats and handheld things of about 450, cut on the bodies of unpack.py and hung on the bones and nets of move.py.
python dress.py X move.npz TEX OUT   (TEX: pictures of the heads and beasts, layers in the order of SKINS)   writes OUT/people.bin and OUT/people.json
Sources for the cut: the Seven Sages bricks of Xishanqiao, the Nymph of the Luo scroll, the brick pictures of Dengxian, the painted screen of Sima Jinlong."""
import sys, json, gzip, numpy as np
from scipy.interpolate import LinearNDInterpolator, NearestNDInterpolator
from scipy.spatial import cKDTree
import move as mv
from move import NU, NV, SA, SS, unit, CUT, Rx, Rz
X, MV, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
D = np.load(MV); MEN, WOMEN = 'Sports_Male_01', 'Sports_Female_02'; rng = np.random.default_rng(4)
SKINS = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
MAIN, TRIM, UNDER, SASH, BLACK, SKIN, STRAW, WOOD, WHITE, BRONZE = range(10)                      # colours: four chosen for each person, the rest always the same
class Rig:
    def __init__(s, sex):
        s.sex = sex; s.b = [str(v) for v in D[sex + '_bones']]; s.i = {n: k for k, n in enumerate(s.b)}; s.rest = D[sex + '_rest']; s.cloth = D[sex + '_cloth']; s.nb = len(s.b)
        d = np.load(f'{X}/{MEN if sex == "M" else WOMEN}.npz'); ab = [str(v) for v in d['bones']]; par = d['parent']
        def to(k):
            while ab[k] not in s.i: k = par[k]
            return s.i[ab[k]]
        s.map = np.array([to(k) for k in range(len(ab))]); s.d = d; s.v = d['v'].astype(float); s.wi = s.map[d['wi']]; s.ww = d['ww']; s.t = d['t']; s.m = d['m']; s.uv = d['uv']; body = s.m == 0; s.bt = s.t[body]; s.buv = s.uv[body]
        W = np.zeros((len(s.v), s.nb)); np.add.at(W, (np.arange(len(s.v))[:, None], s.wi), s.ww); s.W = W; n = np.zeros_like(s.v); f = np.cross(s.v[s.t[:, 1]] - s.v[s.t[:, 0]], s.v[s.t[:, 2]] - s.v[s.t[:, 0]])
        # one point for all that lie together, so that a widened skin has no cracks
        _, inv = np.unique(np.round(s.v, 4), axis=0, return_inverse=True); inv = inv.reshape(-1); nn = np.zeros((inv.max() + 1, 3))
        for k in range(3): np.add.at(nn, inv[s.t[:, k]], f)
        s.n = unit(nn)[inv]; s.inv = inv; used = np.unique(s.bt); s.tree = cKDTree(s.v[used]); s.used = used
    def at(s, name): return s.rest[s.i[name], :3, 3]
    def near(s, P, k=6, ban=()):
        "weights like the nearest skin"
        d, j = s.tree.query(P, k=k); w = 1 / (d + .01) ** 2; w /= w.sum(1, keepdims=True); W = np.einsum('nk,nkb->nb', w, s.W[s.used[j]])
        for b in ban: W[:, s.i[b]] = 0
        return top4(W / np.maximum(W.sum(1, keepdims=True), 1e-9))
def top4(W): j = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, j, 1); return j, w / np.maximum(w.sum(1, keepdims=True), 1e-9)
R = {s: Rig(s) for s in 'MF'}
class Piece:
    def __init__(s, rig): s.rig = rig; s.P, s.U, s.S, s.K, s.I, s.W, s.T, s.n = [], [], [], [], [], [], [], 0; s.N = []
    def add(s, P, T, U, slot, kind, I, W, N=None):
        P = np.asarray(P, float).reshape(-1, 3); n = len(P); s.P.append(P); s.T.append(np.asarray(T, int).reshape(-1, 3) + s.n); s.U.append(np.asarray(U, float).reshape(-1, 2)); s.S.append(np.broadcast_to(np.asarray(slot, int), n).copy()); s.K.append(np.full(n, KIND.index(kind))); s.I.append(np.asarray(I, int).reshape(-1, 4)); s.W.append(np.asarray(W, float).reshape(-1, 4)); s.N.append(np.full((n, 3), np.nan) if N is None else np.asarray(N, float)); s.n += n; return s
    def on(s, bone, P, T, U, slot, kind, N=None): n = len(np.asarray(P).reshape(-1, 3)); return s.add(P, T, U, slot, kind, np.tile([s.rig.i[bone], 0, 0, 0], (n, 1)), np.tile([1., 0, 0, 0], (n, 1)), N)
KIND = ['linen', 'silk', 'mat', 'timber', 'iron', 'bronze', 'clay', 'hair', 'lacquer', 'skin', 'lamel', 'glaze', 'bark']
def quads(a, b, closed=True):
    T = [];
    for i in range(a if closed else a - 1):
        for j in range(b - 1): p, q = i * b + j, ((i + 1) % a) * b + j; T += [(p, q, q + 1), (p, q + 1, p + 1)]
    return np.array(T)
def loft(rings, sides=16, sup=1.):
    "rings: [middle, x half, y half] with x, y as vectors or numbers"
    P = [];
    for i in range(sides + 1):
        a = i / sides * 2 * np.pi
        for c, x, y in rings:
            x = np.array([x, 0, 0]) if np.isscalar(x) else np.asarray(x); y = np.array([0, y, 0]) if np.isscalar(y) else np.asarray(y); P.append(np.asarray(c) + x * np.sin(a) - y * np.cos(a))
    P = np.array(P); n = len(rings); L = np.concatenate([[0], np.cumsum([np.linalg.norm(np.asarray(rings[k + 1][0]) - np.asarray(rings[k][0])) + .5 * abs(np.linalg.norm(np.atleast_1d(rings[k + 1][1])) - np.linalg.norm(np.atleast_1d(rings[k][1]))) for k in range(n - 1)])]); r = max(np.linalg.norm(np.atleast_1d(q[1])) for q in rings); U = np.array([(i / sides * 6.28 * r, L[j]) for i in range(sides + 1) for j in range(n)]); return P, quads(sides + 1, n, False), U
def rod(a, b, r0, r1=None, sides=7, steps=2, prof=None):
    a, b = np.asarray(a, float), np.asarray(b, float); z = unit(b - a); x = unit(np.cross(z, [0, 1, 0] if abs(z[1]) < .9 else [1, 0, 0])); y = np.cross(z, x); prof = prof or [(t, r0 + ((r1 if r1 is not None else r0) - r0) * t) for t in np.linspace(0, 1, steps)]; return loft([(a + (b - a) * t, x * r, y * r) for t, r in prof], sides)
def curve(pts, r, sides=6, fine=5):
    "a tube along a soft line"
    pts = np.asarray(pts, float); t = np.linspace(0, len(pts) - 1, (len(pts) - 1) * fine + 1); i = np.clip(t.astype(int), 0, len(pts) - 2); f = (t - i)[:, None]; g = lambda k: pts[np.clip(k, 0, len(pts) - 1)]; a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2); P = b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); D_ = unit(np.gradient(P, axis=0)); x = np.cross(D_[0], [0, 1, 0] if abs(D_[0][1]) < .9 else [1, 0, 0]); rr = np.interp(t, np.arange(len(pts)), r) if np.ndim(r) else np.full(len(t), r); Q = []
    for k in range(len(P)): x = unit(x - D_[k] * (x @ D_[k])); Q.append((P[k], x * rr[k], np.cross(D_[k], x) * rr[k]))
    return loft(Q, sides)
def ball(c, rx, ry, rz, n=12): return loft([(np.asarray(c) + [0, 0, -np.cos(t) * rz], np.sin(t) * rx + 1e-4, np.sin(t) * ry + 1e-4) for t in np.linspace(0, np.pi, n // 2 + 2)], n)
def slab(pts, d, axis=1):
    "a flat shape [[x, z], ...] made d thick"
    pts = np.asarray(pts, float); n = len(pts); c = pts.mean(0); A = np.array([(p[0], -d / 2, p[1]) for p in pts] + [(c[0], -d / 2, c[1])]); B = A + [0, d, 0]; P = np.vstack([A, B, A[:n], B[:n]]); T = [];
    for i in range(n): j = (i + 1) % n; T += [(i, j, n), (n + 1 + j, n + 1 + i, 2 * n + 1), (2 * n + 2 + i, 3 * n + 2 + i, 3 * n + 2 + j), (2 * n + 2 + i, 3 * n + 2 + j, 2 * n + 2 + j)]
    return P, np.array(T), np.stack([P[:, 0], P[:, 2]], 1)
# ---------------------------------------------------------------- cutting on the body
def widened(rig, keep, grow, smooth=6):
    "the skin of the body, taken further out by grow(points) and smoothed: a garment that already knows its bones"
    T = rig.bt[keep(rig.v[rig.bt].mean(1))]; ids = np.unique(rig.inv[T]); where = -np.ones(rig.inv.max() + 1, int); where[ids] = np.arange(len(ids)); T2 = where[rig.inv[T]]; first = np.zeros(rig.inv.max() + 1, int); first[rig.inv[::-1]] = np.arange(len(rig.inv))[::-1]; k = first[ids]; P = rig.v[k].copy(); N = rig.n[k]; W = rig.W[k]
    nb = [set() for _ in ids]
    for a, b, c in T2: nb[a] |= {b, c}; nb[b] |= {a, c}; nb[c] |= {a, b}
    P = P + N * np.asarray(grow(P)).reshape(-1, 1)
    edge = {}
    for t in T2:
        for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): e = (min(a, b), max(a, b)); edge[e] = edge.get(e, 0) + 1
    rim = {v for e, c in edge.items() if c == 1 for v in e}
    for _ in range(smooth): Q = P.copy(); 
    for _ in range(smooth): Q = np.array([P[i] if not nb[i] else P[i] * .5 + .5 * np.mean([P[j] for j in (nb[i] & rim if i in rim else nb[i]) or nb[i]], 0) for i in range(len(P))]); W = np.array([W[i] * .6 + .4 * np.mean([W[j] for j in nb[i]], 0) if nb[i] else W[i] for i in range(len(P))]); P = Q
    I, w = top4(W); return P, T2, np.stack([np.arctan2(P[:, 0], -P[:, 1]) * .17, P[:, 2]], 1), I, w
def skirt(rig, v0, v1, off=0., fold=.02, u0=0., u1=1., nu=88, nv=22, trim=.05, slot=MAIN, edge=TRIM, lean=None, shape=None):
    "cloth that lies on the net round the legs, with folds; u: round, 0 in front; v: down"
    C = rig.cloth[:NU * NV].reshape(NU, NV, 3); U = np.linspace(u0, u1, nu + 1); V = np.linspace(v0, v1, nv + 1); u, v = np.meshgrid(U, V, indexing='ij')
    if shape is not None: v = shape(u, v)
    a = u * NU; i = np.floor(a).astype(int); f = a - i; b = np.clip(v * (NV - 1), 0, NV - 1 - 1e-6); j = np.floor(b).astype(int); g = b - j; I = np.stack([(i % NU) * NV + j, ((i + 1) % NU) * NV + j, (i % NU) * NV + j + 1, ((i + 1) % NU) * NV + j + 1], -1); W = np.stack([(1 - f) * (1 - g), f * (1 - g), (1 - f) * g, f * g], -1); ang = u * 2 * np.pi; c = CUT[rig.sex]; r = np.array(c['r']); x, y = np.interp(v, r[:, 0], r[:, 1]), np.interp(v, r[:, 0], r[:, 2]); P = np.stack([np.sin(ang) * x, -np.cos(ang) * y + c['y'] * (1 - v * .6) + (.05 * v if rig.sex == 'F' else 0), c['top'] + (c['hem'] - c['top']) * v], -1)
    N = unit(np.stack([np.sin(ang) / x, -np.cos(ang) / y, 0 * u], -1)); ph = rng.random(4) * 6; w = .5 * np.sin(ang * 13 + ph[0] + .8 * np.sin(ang * 3 + ph[1])) + .3 * np.sin(ang * 21 + ph[2]) + .35 * np.sin(ang * 7 + ph[3] + v); P += N * (off + fold * w * np.clip(v * 1.6, 0, 1))[..., None]; S = np.full(u.shape, slot)
    if trim: S[:, -max(1, int(round(trim * nv / (v1 - v0) * 1.0))) - 1:] = edge
    n = nu + 1; m = nv + 1; T = quads(n, m, False); per = 2 * np.pi * .24; return P.reshape(-1, 3), T, np.stack([u * per, v * .95], -1).reshape(-1, 2), S.reshape(-1), (I + rig.nb).reshape(-1, 4), W.reshape(-1, 4), S
def sleeves(p, slot=MAIN, edge=TRIM, kind='linen', wide=1.):
    rig = p.rig
    for q, S in enumerate('LR'):
        base = rig.nb + NU * NV + q * SA * SS; C = rig.cloth[NU * NV + q * SA * SS:][:SA * SS].reshape(SA, SS, 3); nu, nv = SA * 3, (SS - 1) * 3; u, v = np.meshgrid(np.arange(nu + 1) / nu, np.arange(nv + 1) / nv, indexing='ij'); a = u * SA; i = np.floor(a).astype(int); f = a - i; b = np.clip(v * (SS - 1), 0, SS - 1 - 1e-6); j = np.floor(b).astype(int); g = b - j; I = np.stack([(i % SA) * SS + j, ((i + 1) % SA) * SS + j, (i % SA) * SS + j + 1, ((i + 1) % SA) * SS + j + 1], -1); W = np.stack([(1 - f) * (1 - g), f * (1 - g), (1 - f) * g, f * g], -1); P = np.einsum('abk,abkc->abc', W, C.reshape(-1, 3)[I]); s = 1 if S == 'L' else -1
        n = unit(np.cross(np.gradient(P, axis=0), np.gradient(P, axis=1))); mid = P.mean(0, keepdims=True); n *= np.sign(((P - mid) * n).sum(-1).mean()); w = np.sin(u * 2 * np.pi * 5 + v * 4) * .6 + .4 * np.sin(u * 2 * np.pi * 9 + 1); P = P + n * (.010 * w * v)[..., None]; slots = np.where(v > .88, edge, slot); p.add(P, quads(nu + 1, nv + 1, False), np.stack([u * .9, v * .62], -1), slots.reshape(-1), kind, I + base, W)
def tube(p, bones, rings, slot, kind, sides=18, closed=False):
    "a sleeve or trouser leg that follows its bones; rings: (place along, half width, half depth, shift down)"
    rig = p.rig; J = np.array([rig.at(b) for b in bones]); Rr = []; Wt = []
    for t, rx, ry, dz in rings:
        k = int(min(t, len(J) - 1.001)); f = t - k; c = J[k] + (J[k + 1] - J[k]) * f; d = unit(J[k + 1] - J[k]); x = unit(np.cross(d, [0, 1, 0])); y = np.cross(x, d); Rr.append((c + np.array([0, 0, -dz]), x * rx, -y * ry)); w = np.zeros(rig.nb); near = f; e = .22
        if k + 1 < len(J) - 1 and near > 1 - e: q = .5 * (near - 1 + e) / e; w[rig.i[bones[k + 1]]] += q; w[rig.i[bones[k]]] += 1 - q
        elif k > 0 and near < e: q = .5 + .5 * near / e; w[rig.i[bones[k]]] += q; w[rig.i[bones[k - 1]]] += 1 - q
        else: w[rig.i[bones[k]]] = 1
        Wt.append(w)
    P, T, U = loft(Rr, sides); P = P.reshape(sides + 1, len(rings), 3); g = np.arange(sides + 1) / sides * 6.283; ripple = np.array([.05 * np.sin(g * 5 + k) + .03 * np.sin(g * 8 - k) for k in np.arange(len(rings)) * .3]).T; c = np.array([r[0] for r in Rr]); P = c + (P - c) * (1 + ripple[..., None]); I, w = top4(np.array(Wt)); I, w = np.tile(I, (sides + 1, 1)), np.tile(w, (sides + 1, 1)); sl = np.asarray(slot) if np.ndim(slot) else np.full(len(rings), slot); p.add(P, T, U, np.tile(sl, sides + 1), kind, I, w)
def front(rig, P):
    "how far forward a garment lies at x, z"
    f = P[:, 1] < rig.at('Spine1')[1] + .03; l, n = LinearNDInterpolator(P[f][:, [0, 2]], P[f][:, 1]), NearestNDInterpolator(P[f][:, [0, 2]], P[f][:, 1]); return lambda x, z: np.where(np.isnan(l(x, z)), n(x, z), l(x, z))
def band(p, P, line, width, slot, kind='silk', out=.007, n=26, ban=()):
    "a strip laid on a garment along a line of (x, z)"
    F = front(p.rig, P); line = np.array(line, float); t = np.linspace(0, len(line) - 1, n + 1); xz = np.stack([np.interp(t, np.arange(len(line)), line[:, k]) for k in (0, 1)], 1); d = unit(np.gradient(xz, axis=0)); s = np.stack([d[:, 1], -d[:, 0]], 1); Q = [];
    for k in (-1, 0, 1): q = xz + s * width / 2 * k; Q.append(np.stack([q[:, 0], F(q[:, 0], q[:, 1]) - out * (1.25 if k == 0 else .8), q[:, 1]], 1))
    Q = np.stack(Q, 1); y = Q[..., 1]; 
    for _ in range(3): y[1:-1] = np.minimum(y[1:-1], .5 * y[1:-1] + .25 * (y[2:] + y[:-2]))
    I, W = p.rig.near(Q.reshape(-1, 3)); p.add(Q, quads(n + 1, 3, False), np.stack(np.broadcast_arrays(np.linspace(0, 1, n + 1)[:, None] * .6, np.array([[0, .5, 1]]) * width), -1), slot, kind, I, W)
arms = ('UpperArm', 'Forearm', 'Hand')
def torso(rig, grow=.022, low=.90, sl=.26):
    sh = abs(rig.at('L UpperArm')[0]); nz = rig.at('Neck')[2]
    def keep(c): x = np.abs(c[:, 0]); return (c[:, 2] > low) & (c[:, 2] < nz + .012 - np.clip(.10 - x, 0, 1) * .55 * (c[:, 1] < rig.at('Neck')[1] - .02)) & (x < sh + .11)
    def g(P): k = np.clip((P[:, 2] - low) / .3, 0, 1); chest = np.exp(-((P[:, 2] - 1.27) / .12) ** 2) * (P[:, 1] < 0); return grow * (1.15 - .25 * k) - (.012 * (P[:, 2] > nz - .07))
    return widened(rig, keep, g, 8 if rig.sex == 'M' else 12)
def collar(p, P, waist, inner=True, deep=.0, wide=.045):
    rig = p.rig; nz = rig.at('Neck')[2]; w = .068 if rig.sex == 'M' else .056
    if inner:
        for s in (1, -1): band(p, P, [(s * w * .86, nz + .004), (s * w * .5, nz - .07 - deep), (-s * .035, nz - .17 - deep)], .03, WHITE, 'linen', .004)
    for s, o in ((1, .006), (-1, .012)): band(p, P, [(s * w, nz + .006), (s * w * .72, nz - .07 - deep * .6), (-s * .02, nz - .20 - deep), (-s * .12, waist)], wide, TRIM, 'silk', o)
    # behind the neck the band closes
    a = np.linspace(-1.75, 1.75, 15); Q = np.array([[(w + .004) * np.sin(t) * k, rig.at('Neck')[1] + .012 + (w * .92) * np.cos(t) * k, nz + h + .012 * np.cos(t)] for t in a for k, h in ((1.12, -.018), (1.02, .012), (.93, .016))]); I, W = rig.near(Q); p.add(Q, quads(15, 3, False), np.stack([np.repeat(a * .07, 3), np.tile([0, .02, .04], 15)], 1), TRIM, 'silk', I, W)
def belt(p, z0, z1, slot=SASH, rx=None, grow=.012, kind='silk'):
    rig = p.rig; c = CUT[rig.sex]; x, y, _, _ = c['r'][0][1] + grow, c['r'][0][2] + grow, 0, 0; rows = [(z0, 1.03), (z0 + (z1 - z0) * .12, 1.06), ((z0 + z1) / 2, 1.05), (z1 - (z1 - z0) * .12, 1.05), (z1, 1.01)]; P, T, U = loft([((0, c['y'], z), x * k, y * k) for z, k in rows], 28); n = len(P); W = np.zeros((n, 4)); W[:, 0] = .55; W[:, 1] = .45; p.add(P, T, U, slot, kind, np.tile([rig.i['Pelvis'], rig.i['Spine'], 0, 0], (n, 1)), W)
def hang(p, u, w, v1, slot=SASH, off=.022, kind='silk', taper=1., v0=0., wave=0.):
    "a ribbon or panel hanging on the robe"
    P, T, U, S, I, W, _ = skirt(p.rig, v0, v1, off, .006, u - w / 2, u + w / 2, 6, 14, 0, slot); s = P.reshape(7, 15, 3)
    if taper != 1 or wave: c = s.mean(0, keepdims=True); k = np.linspace(1, taper, 15)[None, :, None]; s = c + (s - c) * k; s[..., 0] += wave * np.sin(np.linspace(0, 7, 15))
    p.add(s, T, U, slot, kind, I, W)
def shoes(p, kind='toe', slot=BLACK):
    rig = p.rig
    for S in 'LR':
        a, t = rig.at(f'{S} Foot'), rig.at(f'{S} Toe0'); d = unit((t - a) * [1, 1, 0]); x = np.array([-d[1], d[0], 0]); g = np.array([a[0], a[1], 0]); L = .215 if rig.sex == 'M' else .185; F = lambda s, w, z0, z1: [(g + d * s + [0, 0, (z0 + z1) / 2]), w, (z1 - z0) / 2]; prof = [(-.085, .012, .02, .06), (-.075, .034, 0, .085), (-.02, .042, 0, .10), (.05, .045, 0, .085), (.12, .050, 0, .06), (.17, .046, 0, .048), (L, .036, .004, .044), (L + .018, .012, .015, .03)]
        P, T, U = loft([(c, x * w, np.array([0, 0, h])) for c, w, h in (F(*q) for q in prof)], 14); f = ((P - g) @ d) > .12; I = np.where(f[:, None], [rig.i[f'{S} Toe0'], 0, 0, 0], [rig.i[f'{S} Foot'], 0, 0, 0]); p.add(P, T, U, slot, 'silk' if kind != 'straw' else 'mat', I, np.tile([1., 0, 0, 0], (len(P), 1)))
        if kind == 'toe':                                                             # the high toe that keeps the hem off the ground
            c = g + d * (L + .004); Q = np.array([c + x * w * k + [0, 0, z] + d * (.012 * (z - .03) / .05) for z, w in ((.02, .034), (.06, .040), (.095, .042), (.115, .030)) for k in (-1, -.33, .33, 1)]); Q = np.vstack([Q, Q + d * .012]); T = quads(4, 4, False); T = np.vstack([T, T + 16]); p.on(f'{S} Toe0', Q, T, np.stack([Q[:, 0], Q[:, 2]], 1), slot, 'silk')
def skin(p, keep, layer):
    "bare parts of the body with their own picture"
    rig = p.rig; sel = keep(rig.v[rig.bt].mean(1), rig.W[rig.bt].mean(1)); pack(p, rig.v, rig.bt[sel], rig.buv[sel], layer, rig.wi, rig.ww)
def pack(p, V, T, UV, layer, wi, ww, N=None):
    key = {}; ids = []; pts, uv = [], []; _, inv = np.unique(np.round(V, 4), axis=0, return_inverse=True); inv = inv.reshape(-1); f = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); nn = np.zeros((inv.max() + 1, 3))
    for k in range(3): np.add.at(nn, inv[T[:, k]], f)
    nn = unit(nn)
    for t, q in zip(T, UV):
        for a, b in zip(t, q):
            k = (int(a), round(float(b[0]), 5), round(float(b[1]), 5))
            if k not in key: key[k] = len(pts); pts.append(a); uv.append(b)
            ids.append(key[k])
    pts = np.array(pts); uv = np.array(uv); uv = np.stack([uv[:, 0] % 1.0001, 1 - uv[:, 1] % 1.0001], 1); p.pic = True; p.add(V[pts], np.array(ids), uv, layer_of(layer), 'skin', wi[pts], ww[pts], nn[inv[pts]])
def hands(p, layer):
    rig = p.rig; ids = [k for n, k in rig.i.items() if 'Hand' in n or 'Finger' in n]; skin(p, lambda c, W: W[:, ids].sum(1) + .9 * (W[:, [rig.i['L Forearm'], rig.i['R Forearm']]].sum(1) * (np.abs(c[:, 0]) > (.47 if rig.sex == 'M' else .43))) > .5, layer)
# ---------------------------------------------------------------- the costumes
layers = []
def layer_of(n):
    if n not in layers: layers.append(n)
    return layers.index(n)
OUTFIT = {}; HEAD = {}; HAT = {}; PROP = {}
def outfit(name, sex):
    def go(f): p = Piece(R[sex]); f(p); OUTFIT[name] = (sex, p); return f
    return go
def robe_edge(p, slot=TRIM):
    "the left side over the right: its border runs down the front"
    P, T, U, S, I, W, _ = skirt(p.rig, 0, .985, .006, .02, .0, .16, 14, 22, 0, slot); s = P.reshape(15, 23, 3); I = I.reshape(15, 23, 4); W = W.reshape(15, 23, 4)
    keep = slice(6, 9); Q = s[keep]; T = quads(3, 23, False); n = Q.shape[0] * 23; p.add(Q, T, U.reshape(15, 23, 2)[keep], slot, 'silk', I[keep], W[keep])
def gown(p, belt_z=None, kind='linen', wide=True, trim=.05, edge=True, collar_deep=.0):
    rig = p.rig; c = CUT[rig.sex]; P, T, U, I, W = torso(rig, .024 if rig.sex == 'M' else .016, c['top'] - .03); p.add(P, T, U, MAIN, kind, I, W); s = skirt(rig, 0, 1, 0, .020 if rig.sex == 'M' else .026, trim=trim); p.add(*s[:4], kind, *s[4:6])
    if edge: robe_edge(p)
    if wide: sleeves(p, kind=kind)
    collar(p, P, c['top'] + .03, deep=collar_deep); return P
def mid_sleeves(p, slot=MAIN, edge=TRIM, w=.095, end=1.92, kind='linen'):
    for S in 'LR': tube(p, [f'{S} {n}' for n in arms], [(.10, .080, .080, 0), (.4, .078, .078, .004), (.8, .074, .076, .01), (1.05, .072, .078, .015), (1.35, w * .85, w, .03), (1.7, w * .92, w * 1.2, .05), (end - .1, w * .96, w * 1.32, .06), (end - .09, w * .97, w * 1.33, .06), (end, w, w * 1.38, .064)], [slot] * 7 + [edge] * 2, kind)
def trousers(p, slot=UNDER, tied=True, end=2., w=.105, kind='linen'):
    for S in 'LR':
        r = [(.0, .115, .125, 0), (.12, .118, .125, 0), (.4, .112, .118, 0), (.75, .1, .108, 0), (.93, .094, .1, 0)] + ([(1.06, .068, .074, 0), (1.10, .066, .072, 0), (1.18, .098, .102, 0), (1.5, w * 1.12, w * 1.15, 0), (1.8, w * 1.24, w * 1.3, 0), (1.93, w * 1.25, w * 1.32, 0)] if tied else [(1.1, .092, .1, 0), (1.5, .085, .092, 0), (1.8, .08, .088, 0), (1.9, .078, .086, 0)]); r = [q for q in r if q[0] <= end]; sl = [slot] * len(r)
        tube(p, [f'{S} {n}' for n in ('Thigh', 'Calf', 'Foot')], r, sl, kind)
        if tied: tube(p, [f'{S} {n}' for n in ('Thigh', 'Calf', 'Foot')], [(1.05, .074, .08, 0), (1.12, .074, .08, 0)], SASH, 'silk')
    P, T, U, I, W = widened(p.rig, lambda c: (c[:, 2] > .74) & (c[:, 2] < 1.08) & (np.abs(c[:, 0]) < .3), lambda P: .022 + 0 * P[:, 0], 6); p.add(P, T, U, slot, kind, I, W)
@outfit('scholar', 'M')
def _(p): gown(p, collar_deep=.03); belt(p, .985, 1.075); hang(p, .015, .035, .72); hang(p, -.03, .032, .60, off=.026); hang(p, .5, .05, .001 + .4, TRIM); shoes(p); hands(p, 'men')
@outfit('official', 'M')
def _(p): gown(p, kind='silk'); belt(p, .99, 1.065, BLACK, kind='lacquer'); hang(p, .0, .15, .60, TRIM, .014); hang(p, .14, .03, .78, SASH, .02); shoes(p); hands(p, 'men')
@outfit('monk', 'M')
def _(p):
    P = gown(p, trim=0, edge=False); belt(p, 1.0, 1.05, MAIN, kind='linen'); rig = p.rig                      # the patched cloth over the left shoulder
    K, T, U, I, W = torso(rig, .036, 1.0); f = K[T].mean(1); keep = (f[:, 0] * .75 + (f[:, 2] - 1.24)) > -.02; p.add(K, T[keep], U, TRIM, 'linen', I, W); s = skirt(rig, .0, .74, .016, .018, -.38, .30, 60, 16, 0, TRIM, shape=lambda u, v: v * (1 - .25 * np.abs(u + .04) / .34)); p.add(*s[:4], 'linen', *s[4:6]); band(p, K, [(.14, 1.44), (.03, 1.25), (-.10, 1.09), (-.15, 1.03)], .035, SASH, 'linen', .004); shoes(p, 'straw', STRAW); hands(p, 'men')
def short(p, down, kind='linen'):
    rig = p.rig; P, T, U, I, W = torso(rig, .022, 1.0); p.add(P, T, U, MAIN, kind, I, W); s = skirt(rig, 0, down, -.004, .016, nu=66, nv=10, trim=.045); p.add(*s[:4], kind, *s[4:6]); collar(p, P, 1.05); return P
@outfit('townsman', 'M')
def _(p): short(p, .56); mid_sleeves(p); trousers(p, tied=False); belt(p, .99, 1.05); hang(p, .03, .03, .34); shoes(p, 'flat'); hands(p, 'men')
@outfit('rider', 'M')
def _(p): short(p, .30, 'silk'); mid_sleeves(p, w=.12, kind='silk'); trousers(p); belt(p, .985, 1.05, BLACK, kind='lacquer'); shoes(p, 'flat'); hands(p, 'men')
@outfit('soldier', 'M')
def _(p):
    rig = p.rig; short(p, .34); mid_sleeves(p, w=.105); trousers(p); K, T, U, I, W = torso(rig, .042, 1.0); f = K[T].mean(1); p.add(K, T[(np.abs(f[:, 0]) < .155) & (f[:, 2] < 1.47)], U, BLACK, 'lamel', I, W); s = skirt(rig, .0, .24, .016, .0, nu=44, nv=6, trim=0, slot=BLACK); p.add(*s[:4], 'lamel', *s[4:6]); belt(p, .985, 1.045, SASH, grow=.03)
    for s in (-1, 1): band(p, K, [(s * .115, 1.475), (s * .11, 1.38)], .04, SASH, 'silk', .006, 6)
    shoes(p, 'flat'); hands(p, 'men')
@outfit('labourer', 'M')
def _(p):
    rig = p.rig; short(p, .27); mid_sleeves(p, w=.078, end=1.12); trousers(p, tied=False, end=1.1); belt(p, .985, 1.03, SASH, kind='linen'); legs = [rig.i[f'{S} {n}'] for S in 'LR' for n in ('Calf', 'Foot', 'Toe0')]; fore = [k for n, k in rig.i.items() if any(v in n for v in ('Forearm', 'Hand', 'Finger'))]; skin(p, lambda c, W: ((W[:, legs].sum(1) > .5) & (c[:, 2] < .53)) | (W[:, fore].sum(1) > .5), 'men')
    for S in 'LR':                                                                     # straw sandals
        a, t = rig.at(f'{S} Foot'), rig.at(f'{S} Toe0'); d = unit((t - a) * [1, 1, 0]); x = np.array([-d[1], d[0], 0]); g = np.array([a[0], a[1], .004]); Q = np.array([g + d * s + x * w * k + [0, 0, z] for s, w in ((-.085, .03), (-.03, .042), (.08, .05), (.16, .05), (.21, .03)) for k, z in ((-1, 0), (1, 0), (1, .012), (-1, .012), (-1, 0))]); p.on(f'{S} Foot', Q, quads(5, 5, False), Q[:, :2], STRAW, 'mat')
def lady(p, stripes=False, kind='silk', wide=True):
    rig = p.rig; c = CUT['F']; P, T, U, I, W = torso(rig, .014, c['top'] - .02); p.add(P, T, U, MAIN, kind, I, W); s = skirt(rig, 0, 1, 0, .026, trim=.04, slot=UNDER, nu=96); S = s[6].copy()
    if stripes: a = (np.arange(97) // 4) % 2; S[:, :-2] = np.where(a[:, None] == 1, SASH, UNDER)
    p.add(*s[:3], S.reshape(-1), kind, *s[4:6]); collar(p, P, c['top'] + .02, wide=.036); belt(p, 1.045, 1.15, TRIM if stripes else SASH); return P
@outfit('lady', 'F')
def _(p):
    lady(p); sleeves(p, kind='silk'); s = skirt(p.rig, 0, .34, .012, .012, nu=70, nv=8, trim=.03, slot=MAIN); p.add(*s[:4], 'silk', *s[4:6])                           # the points that hang under the apron, and the long ribbons
    for k, u in enumerate((-.24, -.15, -.06, .06, .15, .24)): hang(p, u, .10, .60 + .05 * (k % 2), (MAIN, TRIM)[k % 2], .020 + .004 * (k % 2), taper=.04)
    hang(p, .0, .13, .52, TRIM, .030, taper=.75)
    for u in (-.33, -.42, .33, .42): hang(p, u, .022, .97, SASH, .035, wave=.014)
    hang(p, .012, .026, .70, SASH, .036); hang(p, -.012, .026, .62, SASH, .038); shoes(p, 'toe', TRIM); hands(p, 'women')
@outfit('woman', 'F')
def _(p): lady(p, True, 'linen'); mid_sleeves(p, w=.10); hang(p, .02, .026, .5, TRIM, .02); hang(p, -.012, .026, .42, TRIM, .022); shoes(p, 'flat'); hands(p, 'women')
@outfit('maid', 'F')
def _(p): lady(p, False, 'linen'); mid_sleeves(p, w=.075, end=1.85); hang(p, 0, .17, .55, WHITE, .016, kind='linen', taper=1.1); shoes(p, 'flat'); hands(p, 'women')
# ---------------------------------------------------------------- heads, hair, hats
def head(name, body, layer=None, cut=None, child=False):
    d = np.load(f'{X}/{body}.npz'); sex = 'F' if body.startswith(('Female', 'Sports_Female')) else 'M'; rig = R[sex]; ab = [str(v) for v in d['bones']]; par = d['parent']; p = Piece(rig)
    def to(k):
        while ab[k] not in rig.i or ab[k].startswith(('REye', 'LEye')): k = par[k]
        return rig.i[ab[k]]
    wi = np.array([to(k) for k in range(len(ab))])[d['wi']]; mats = [str(m) for m in d['mats']]; sel = d['m'] == next(k for k, m in enumerate(mats) if m.endswith('head')); T, UV = d['t'][sel], d['uv'][sel]; V = d['v'].astype(float)
    if cut is not None: k = cut(V[T].mean(1), UV.mean(1)); T, UV = T[k], UV[k]
    a = ab.index('Head'); M = rig.rest[rig.i['Head']][:3, 3]; h = d['rest'][a][:3, 3]
    if child: V = (V - h) / .79 * 1.14 + M
    else: V = V - h + M
    low = V[:, 2] < rig.at('Neck')[2] - (.13 if not child else .05); T2 = ~low[T].all(1); pack(p, V, T[T2], UV[T2], layer or name, wi, d['ww']); HEAD[name] = (sex, p); return V[np.unique(T[T2])]
row = lambda uv: 1 - uv[:, 1] % 1
men = [('wang', 'Male_Adult_09'), ('gu', 'Male_Adult_10'), ('xie', 'Business_Male_02'), ('tao', 'Male_Adult_14'), ('lu', 'Male_Adult_15'), ('elder', 'Male_Adult_05'), ('old', 'Business_Male_07'), ('monk', 'Business_Male_04')]; V = {n: head(n, b, cut=(lambda c, uv: ~((row(uv) > .60) & (uv[:, 0] % 1 > .30))) if n in ('lu', 'wang') else None) for n, b in men}; VF = {n: head(n, b, l) for n, b, l in (('mei', 'Female_Adult_11', None), ('lan', 'Sports_Female_02', None))}; head('boy', 'Male_Child_01', child=True)
def skull(P, z): q = P[np.abs(P[:, 2] - z) < .012]; q = q[q[:, 1] < q[:, 1].min() + .235] if len(q) else P; return np.abs(q[:, 0]).max(), q[:, 1].min(), q[:, 1].max()
men_v = np.vstack([V[n] for n in ('gu', 'xie', 'tao', 'old')]); wom_v = VF['lan']; TOP = {'M': men_v[:, 2].max(), 'F': wom_v[:, 2].max()}
def cap(z0, z1, grow, sex='M', n=8, sides=24, shut=True, tilt=0.):
    "rings that fit the skull"
    P = men_v if sex == 'M' else wom_v; out = []
    for z in np.linspace(z0, z1, n): x, a, b = skull(P, min(z, TOP[sex] - .012)); f = 1. if z < TOP[sex] - .02 else max(.05, 1 - ((z - TOP[sex] + .02) / .03) ** 2 * .5); out.append(((0, (a + b) / 2, z), (x + grow) * f, ((b - a) / 2 + grow) * f))
    return out
def hat(name, sex='M'):
    def go(f): p = Piece(R[sex]); f(p); HAT[name] = (sex, p); return f
    return go
def h(p, shape, slot, kind): p.on('Head', *shape, slot, kind)
Z, ZF = TOP['M'], TOP['F']; HC = (men_v[men_v[:, 2] > Z - .1][:, 1].min() + men_v[men_v[:, 2] > Z - .1][:, 1].max()) / 2; HF = (wom_v[wom_v[:, 2] > ZF - .1][:, 1].min() + wom_v[wom_v[:, 2] > ZF - .1][:, 1].max()) / 2
def knot(p, r=.034, y=.02, tall=.055): h(p, ball((0, HC + y, Z + tall * .55), r, r, tall * .7), BLACK, 'hair'); h(p, loft([((0, HC + y, Z - .004), r * .9, r * .9), ((0, HC + y, Z + .014), r * .85, r * .85)], 12), TRIM, 'silk')
def crown(p, slot=BLACK, kind='hair', drop=.055, grow=.004):
    "hair combed up over the skull, or a cloth drawn tight on it"
    c = cap(Z - drop, Z + .003, grow, n=7); c.append(((0, HC, Z + .006), .01, .01)); P, T, U = loft(c, 28); f = (P[:, 1] < HC - .03) & (P[:, 2] < Z - drop + .012); P[f, 2] += .012; h(p, (P, T, U), slot, kind)
@hat('knot')
def _(p): crown(p, drop=.05); knot(p); h(p, rod((-.06, HC + .02, Z + .026), (.06, HC + .02, Z + .026), .0035), WOOD, 'timber')
@hat('small crown')                                                                  # 小冠: a little crown round the knot, with a pin
def _(p): crown(p, drop=.05); knot(p, .03); h(p, loft([((0, HC + .02, Z + .004), .036, .044), ((0, HC + .016, Z + .03), .038, .048), ((0, HC + .03, Z + .058), .034, .036), ((0, HC + .045, Z + .062), .024, .016)], 14), BLACK, 'lacquer'); h(p, rod((-.085, HC + .02, Z + .024), (.085, HC + .02, Z + .024), .004), BRONZE, 'bronze')
@hat('gauze cage')                                                                   # 漆纱笼冠: stiff lacquered gauze over the small crown
def _(p):
    crown(p, drop=.05); h(p, loft([((0, HC, Z - .055), .090, .108), ((0, HC, Z - .03), .094, .110), ((0, HC + .004, Z + .04), .086, .096), ((0, HC + .008, Z + .105), .092, .098), ((0, HC + .008, Z + .112), .086, .092), ((0, HC + .008, Z + .114), .01, .01)], 26), BLACK, 'lacquer')
    for s in (-1, 1): h(p, slab([(-.022, -.055), (.022, -.055), (.018, -.12), (-.018, -.12)], .004), BLACK, 'lacquer'); P = p.P[-1]; P[:] = np.stack([s * (.091 + np.abs(P[:, 1])), HC + P[:, 0] + .0, Z + P[:, 2]], 1)
    for s in (-1, 1): h(p, curve([(s * .088, HC - .01, Z - .12), (s * .075, HC - .05, Z - .18), (s * .012, HC - .075, Z - .245)], .0028), SASH, 'silk')
@hat('head cloth')                                                                   # 幅巾: a cloth tied behind, its ends hanging
def _(p):
    c = cap(Z - .062, Z - .004, .010, n=5) + [((0, HC + .015, Z + .022), .072, .078), ((0, HC + .022, Z + .05), .046, .05), ((0, HC + .03, Z + .064), .02, .02)]; P, T, U = loft(c, 26); P += np.stack([0 * P[:, 0], 0 * P[:, 0], .005 * np.sin(np.arctan2(P[:, 0], P[:, 1]) * 6)], 1); h(p, (P, T, U), UNDER, 'linen'); h(p, loft([(q[0], q[1] + .004, q[2] + .004) for q in cap(Z - .062, Z - .04, .010, n=3)], 26), UNDER, 'linen')
    for s in (-1, 1): Q = np.array([(s * (.012 + .022 * t) + w * .016, HC + .125 + .02 * t, Z - .055 - .15 * t) for t in np.linspace(0, 1, 7) for w in (-1, 1)]); h(p, (Q, quads(7, 2, False), Q[:, [0, 2]]), UNDER, 'linen')
@hat('winged cloth')                                                                 # 菱角巾, as the sages wear it
def _(p):
    crown(p, UNDER, 'linen', .060, .009)
    for s in (-1, 1): h(p, curve([(0, HC + .03, Z + .03), (s * .05, HC + .03, Z + .052), (s * .095, HC + .035, Z + .03)], [.034, .026, .006], 8), UNDER, 'linen')
    knot(p, .03, .03, .05)
@hat('straw')                                                                        # 笠
def _(p):
    crown(p, drop=.05); rings = [((0, HC, Z - .035), .285, .285), ((0, HC, Z - .028), .287, .287), ((0, HC, Z + .02), .19, .19), ((0, HC, Z + .065), .10, .10), ((0, HC, Z + .10), .045, .045), ((0, HC, Z + .118), .004, .004)]; h(p, loft(rings, 30), STRAW, 'mat'); h(p, loft([((0, HC, Z - .036), .284, .284), ((0, HC, Z + .012), .17, .17), ((0, HC, Z + .05), .07, .07)], 24), STRAW, 'mat')
    for s in (-1, 1): h(p, curve([(s * .10, HC, Z + .02), (s * .083, HC - .02, Z - .13), (s * .01, HC - .072, Z - .247)], .0025), WOOD, 'linen')
@hat('helmet')
def _(p):
    h(p, loft([(q[0], q[1], q[2]) for q in cap(Z - .075, Z, .016, n=7)] + [((0, HC, Z + .025), .055, .06), ((0, HC, Z + .042), .018, .018), ((0, HC, Z + .075), .008, .008)], 22), BLACK, 'iron'); h(p, rod((0, HC, Z + .07), (0, HC + .03, Z + .19), .012, .03, 8), TRIM, 'silk')
    a = np.linspace(-2.3, 2.3, 17); Q = np.array([((.094 + .03 * v) * np.sin(t), HC + (.112 + .04 * v) * np.cos(t), Z - .07 - .17 * v) for t in a for v in (0, .33, .66, 1)]); h(p, (Q, quads(17, 4, False), np.stack([np.repeat(a * .1, 4), Q[:, 2]], 1)), BLACK, 'lamel')
@hat('shaved')
def _(p): h(p, ball((0, HC, Z - .03), .002, .002, .002, 6), SKIN, 'clay')
def beard(p, long=.12, w=.028, slot=BLACK):
    "a moustache with hanging ends and a pointed beard, in separate locks"
    jaw = men_v[(men_v[:, 2] < Z - .19) & (men_v[:, 2] > Z - .24) & (np.abs(men_v[:, 0]) < .02)][:, 1].min(); y = jaw
    for k in range(11): x = (k - 5) / 5 * w; h(p, curve([(x, y + .010 + abs(x) * .5, Z - .222), (x * .9, y - .006 + abs(x) * .4, Z - .222 - long * .4), (x * .35 + rng.uniform(-.006, .006), y + .012, Z - .222 - long * rng.uniform(.8, 1.05))], [.006, .0055, .0008], 5, 4), slot, 'hair')
    for s in (-1, 1):
        for k in range(3): h(p, curve([(s * .003, y - .010, Z - .163 - k * .0015), (s * .020, y - .0085, Z - .165 - k * .002), (s * .034, y + .006, Z - .178 - k * .003), (s * (.040 + k * .002), y + .013, Z - .203 - long * .25)], [.003, .0032, .0022, .0006], 4, 4), slot, 'hair')
for n in ('knot', 'small crown', 'gauze cage', 'head cloth', 'winged cloth'):
    q = Piece(R['M'])
    for a in ('P', 'U', 'S', 'K', 'I', 'W', 'T', 'N'): setattr(q, a, [v.copy() for v in getattr(HAT[n][1], a)])
    q.n = HAT[n][1].n; beard(q, .13 if n != 'knot' else .06, .024 if n != 'knot' else .018); HAT[n + ' beard'] = ('M', q)
def hairdo(p, drop=.075):
    c = cap(ZF - drop, ZF + .003, .007, 'F', n=7); c.append(((0, HF, ZF + .009), .01, .01)); P, T, U = loft(c, 28); f = np.clip((HF - P[:, 1]) / .09, 0, 1); P[:, 2] += f * np.clip((ZF - drop + .05 - P[:, 2]) / .05, 0, 1) * .045; h(p, (P, T, U), BLACK, 'hair'); x, a, b = skull(wom_v, ZF - .12)
    for s in (-1, 1): h(p, curve([(s * (x - .002), HF - .035, ZF - .07), (s * (x + .004), HF - .015, ZF - .105), (s * (x - .004), HF + .03, ZF - .145), (s * .02, HF + .10, ZF - .15)], [.016, .022, .022, .012], 7), BLACK, 'hair')
def pins(p, z, y, w=.09, n=2):
    for k in range(n): s = 1 if k % 2 else -1; h(p, rod((s * w * .2, y, z), (s * w, y - .01, z + .03 + .01 * k), .003), BRONZE, 'bronze'); h(p, ball((s * w, y - .01, z + .032 + .01 * k), .010, .006, .012, 8), BRONZE, 'bronze'); h(p, curve([(s * w, y - .01, z + .025), (s * w * 1.02, y - .012, z - .01), (s * w, y - .012, z - .04)], .0016, 4), BRONZE, 'bronze')
@hat('flying loops', 'F')                                                            # 飞天髻
def _(p):
    hairdo(p); h(p, ball((0, HF + .02, ZF + .012), .045, .045, .03), BLACK, 'hair')
    for s in (-1, 0, 1): h(p, curve([(s * .025, HF + .03, ZF + .01), (s * .075 - .018 * (s == 0), HF + .03, ZF + .08), (s * .085, HF + .02, ZF + .16 + .03 * (s == 0)), (s * .04 + .022 * (s == 0), HF + .015, ZF + .13), (s * .015, HF + .02, ZF + .02)], [.018, .014, .012, .013, .016], 8), BLACK, 'hair')
    pins(p, ZF + .03, HF - .02, .10); h(p, ball((0, HF - .045, ZF + .022), .018, .006, .014, 8), BRONZE, 'bronze')
@hat('cross bun', 'F')                                                               # 十字髻
def _(p): hairdo(p); h(p, ball((0, HF + .02, ZF + .03), .04, .036, .05), BLACK, 'hair'); [h(p, curve([(s * .02, HF + .02, ZF + .045), (s * .07, HF + .015, ZF + .06), (s * .092, HF + .01, ZF + .03), (s * .088, HF + .005, ZF - .03)], [.022, .024, .02, .008], 8), BLACK, 'hair') for s in (-1, 1)]; h(p, loft([((0, HF + .02, ZF + .012), .044, .04), ((0, HF + .02, ZF + .024), .042, .038)], 14), TRIM, 'silk'); pins(p, ZF + .05, HF - .01, .075, 1)
@hat('leaning bun', 'F')                                                             # 倭堕髻
def _(p): hairdo(p); h(p, curve([(-.03, HF + .02, ZF - .005), (.0, HF + .01, ZF + .05), (.045, HF - .01, ZF + .055), (.075, HF - .02, ZF + .02), (.05, HF - .02, ZF - .005)], [.03, .034, .034, .028, .014], 9), BLACK, 'hair'); h(p, rod((-.07, HF + .02, ZF + .015), (.07, HF, ZF + .04), .003), WOOD, 'timber')
@hat('low bun', 'F')
def _(p): hairdo(p); h(p, ball((0, HF + .105, ZF - .085), .045, .035, .04), BLACK, 'hair'); h(p, loft([(q[0], q[1] + .003, q[2] + .003) for q in cap(ZF - .045, ZF - .028, .007, 'F', n=3)], 24), TRIM, 'linen')
@hat('child knots')                                                                  # 总角
def _(p): 
    for s in (-1, 1): h(p, ball((s * .065, HC + .01, Z + .045), .036, .036, .034), BLACK, 'hair'); h(p, loft([((s * .055, HC + .01, Z + .012), .026, .026), ((s * .058, HC + .01, Z + .022), .025, .025)], 10), TRIM, 'silk')
# ---------------------------------------------------------------- things in the hand, each made for one movement
def held(name, sex, clip, bone):
    def go(f):
        rig = R[sex]; W = D[f'{sex}_{clip}_W']; k = rig.i[bone]; w = W[len(W) // 2]; M = rig.rest[k] @ np.linalg.inv(w[k]); p = Piece(rig); f(p, lambda n: w[rig.i[n], :3, 3]); 
        for q in range(len(p.P)): p.P[q] = p.P[q] @ M[:3, :3].T + M[:3, 3]; p.I[q][:] = [k, 0, 0, 0]; p.W[q][:] = [1, 0, 0, 0]
        PROP[name] = (sex, p); return f
    return go
grip = lambda J, S: J(f'{S} Hand') * .35 + J(f'{S} Finger2') * .65
def put(p, shape, slot, kind): p.on('Head', *shape, slot, kind)
@held('spear', 'M', 'guard', 'L Hand')
def _(p, J): g = grip(J, 'L'); put(p, rod((g[0], g[1], .01), (g[0], g[1], 2.35), .016, .014), WOOD, 'lacquer'); q = slab([(-.0, 0), (.026, .05), (.018, .18), (0, .30), (-.018, .18), (-.026, .05)], .012); put(p, (q[0] + [g[0], g[1], 2.34], *q[1:]), BLACK, 'iron'); put(p, rod((g[0], g[1], 2.33), (g[0], g[1] + .01, 2.16), .012, .045, 9), TRIM, 'silk')
@held('halberd flag', 'M', 'guard', 'L Hand')
def _(p, J): g = grip(J, 'L'); put(p, rod((g[0], g[1], .01), (g[0], g[1], 2.7), .017, .014), WOOD, 'lacquer'); a = np.array([(g[0], g[1] + .02 + t * .55, 2.6 - v * .8 - t * .15 * v + .02 * np.sin(t * 6)) for t in np.linspace(0, 1, 9) for v in (0, .5, 1)]); a[:, 0] += .03 * np.sin((a[:, 1] - g[1]) * 11); put(p, (a, quads(9, 3, False), a[:, 1:]), TRIM, 'silk')
@held('scroll', 'M', 'read', 'R Hand')
def _(p, J): a, b = grip(J, 'L') + [0, -.01, .02], grip(J, 'R') + [0, -.01, .02]; Q = np.array([a + (b - a) * t + [0, -.02 * np.sin(t * 3.14), z] for t in np.linspace(0, 1, 9) for z in (-.12, .12)]); put(p, (Q, quads(9, 2, False), Q[:, [0, 2]]), WHITE, 'silk'); [put(p, rod(q + [0, 0, -.135], q + [0, 0, .135], .014, sides=9), WHITE if k else WOOD, 'silk') for k, q in ((1, a), (0, b))]
@held('scroll low', 'M', 'kneelread', 'R Hand')
def _(p, J): a, b = grip(J, 'L') + [0, -.01, .02], grip(J, 'R') + [0, -.01, .02]; Q = np.array([a + (b - a) * t + [0, -.02 * np.sin(t * 3.14), z] for t in np.linspace(0, 1, 9) for z in (-.12, .12)]); put(p, (Q, quads(9, 2, False), Q[:, [0, 2]]), WHITE, 'silk'); [put(p, rod(q + [0, 0, -.135], q + [0, 0, .135], .014, sides=9), WHITE if k else WOOD, 'silk') for k, q in ((1, a), (0, b))]
def loads(p, c, fill):
    s = c + np.array([0, 0, 0]); put(p, curve([s + [0, -.72, -.07], s + [0, -.35, .0], s, s + [0, .35, .0], s + [0, .72, -.07]], [.012, .018, .02, .018, .012], 7), WOOD, 'timber')
    for e in (-1, 1):
        q = s + [0, e * .70, -.07]; b = np.array([q[0], q[1], .42])
        for a in range(4): v = np.array([np.cos(a * 1.571 + .78), np.sin(a * 1.571 + .78), 0]) * .19; put(p, rod(q, b + v + [0, 0, .20], .004, sides=4), WOOD, 'linen')
        if fill == 'jar': put(p, loft([(b + [0, 0, z], r, r) for z, r in ((0, .09), (.03, .13), (.14, .17), (.22, .16), (.27, .10), (.30, .085), (.32, .095))], 14), UNDER, 'glaze')
        else: put(p, loft([(b + [0, 0, z], r, r) for z, r in ((0, .13), (.01, .15), (.18, .20), (.20, .205), (.20, .19), (.16, .18), (.16, .001))], 16), STRAW, 'mat'); [put(p, ball(b + [.12 * np.cos(k * 2.4) * (k % 3) / 2, .12 * np.sin(k * 2.4) * (k % 3) / 2, .185 + .03 * (k % 2)], .055, .055, .045, 8), SASH, 'clay') for k in range(9)]
for n in ('basket', 'jar'):
    def f(p, J, n=n): loads(p, (J('R UpperArm') * .72 + J('Neck') * .28) + [0, 0, .075], n)
    held('pole ' + n, 'M', 'carry', 'Spine2')(f)
def tub(p, J): c = (grip(J, 'L') + grip(J, 'R')) / 2 + [0, -.06, -.02]; put(p, loft([(c + [0, 0, z], r, r * .8) for z, r in ((-.09, .12), (-.08, .14), (.05, .175), (.065, .18), (.065, .165), (.03, .155), (.03, .001))], 18), STRAW, 'mat'); [put(p, ball(c + [.085 * np.cos(k * 2.4) * (k % 3) / 1.6, .07 * np.sin(k * 2.4) * (k % 3) / 1.6, .055], .04, .04, .035, 8), SASH, 'clay') for k in range(11)]
held('tub', 'M', 'basket', 'Spine2')(tub); held('tub f', 'F', 'basket', 'Spine2')(tub)
@held('punt pole', 'M', 'punt', 'L Hand')
def _(p, J): a, b = grip(J, 'L'), grip(J, 'R'); d = unit(a - b); put(p, rod(b - d * 2.2, a + d * 1.5, .019, .015, 7), STRAW, 'bark')
@held('broom', 'M', 'sweep', 'L Hand')
def _(p, J):
    a, b = grip(J, 'L'), grip(J, 'R'); d = unit(a - b); e = b - d * (b[2] - .42) / d[2]; put(p, rod(e, a + d * .25, .012, .011, 7), WOOD, 'bark')
    for k in range(16): g = k * 2.4; put(p, curve([e, e - d * .2 + np.array([np.cos(g), np.sin(g), 0]) * .03, np.array([e[0] - d[0] * .6 + .13 * np.cos(g) * (k % 3 + 1) / 3, e[1] - d[1] * .6 + .10 * np.sin(g), .015])], [.007, .006, .002], 4, 3), STRAW, 'mat')
@held('rod', 'M', 'fish', 'R Hand')
def _(p, J): g = grip(J, 'R'); tip = g + [0, -2.6, .75]; put(p, curve([g + [0, .3, -.12], g, g + [0, -1.3, .42], tip], [.011, .010, .006, .002], 6), STRAW, 'bark'); put(p, rod(tip, tip + [0, -.05, -1.9], .0012, sides=3), WHITE, 'silk')
@held('whisk', 'M', 'kneeltalk', 'R Hand')
def _(p, J): g = grip(J, 'R'); put(p, rod(g + [0, .06, -.05], g + [0, -.14, .10], .008), WOOD, 'lacquer'); q = slab([(-.03, 0), (.03, 0), (.075, .10), (.07, .20), (0, .25), (-.07, .20), (-.075, .10)], .012); a = q[0] @ Rx(.9).T + g + [0, -.13, .09]; put(p, (a, *q[1:]), WHITE, 'silk')       # 麈尾
@held('cup', 'M', 'kneeldrink', 'R Hand')
def _(p, J): g = grip(J, 'R') + [.03, -.03, .02]; put(p, loft([(g + [0, 0, z], r * 1.45, r) for z, r in ((-.02, .018), (-.015, .024), (.012, .042), (.012, .038), (-.008, .022))], 16), WOOD, 'lacquer')
@held('parasol', 'F', 'parasol', 'L Hand')
def _(p, J): g = grip(J, 'L'); t = np.array([g[0] - .02, g[1] + .02, 2.05]); put(p, rod(g - [0, 0, .25], t, .010), WOOD, 'timber'); put(p, loft([(t + [0, 0, -.16], .56, .56), (t + [0, 0, -.15], .56, .56), (t + [0, 0, -.06], .35, .35), (t + [0, 0, .0], .06, .06), (t + [0, 0, .03], .004, .004)], 16), TRIM, 'silk'); [put(p, rod(t - [0, 0, .02], t + [.55 * np.cos(a), .55 * np.sin(a), -.155], .004, sides=4), WOOD, 'bark') for a in np.arange(8) * .785]
# ---------------------------------------------------------------- packing
def finish(p):
    P, U, S, K, I, W, T, N = (np.concatenate(getattr(p, a)) for a in 'PUSKIWTN'); f = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); T = T[np.linalg.norm(f, axis=1) > 1e-9]; f = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); key = np.concatenate([np.round(P, 4), K[:, None], (np.arange(len(P)) * 0)[:, None]], 1); _, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.reshape(-1); n = np.zeros((inv.max() + 1, 3))
    for k in range(3): np.add.at(n, inv[T[:, k]], f)
    n = unit(n)[inv]; q = ~np.isnan(N[:, 0]); n[q] = N[q]; return P, n, U, S, K, I, W, T
blob = []; at = 0; index = dict(kinds=KIND, layers=[], rigs={}, clips={}, meshes={})
def put_(a):
    global at
    a = np.ascontiguousarray(a); b = a.tobytes(); b += b'\0' * (-len(b) % 4); o = at; blob.append(b); at += len(b); return [o, a.size]
for group, table in (('outfit', OUTFIT), ('head', HEAD), ('hat', HAT), ('prop', PROP)):
    for name, (sex, p) in table.items():
        P, N, U, S, K, I, W, T = finish(p); pic = K == KIND.index('skin'); U = np.where(pic[:, None], U * 65535, (U * 4096).round().astype('<i2').view('<u2').astype(float))
        w = np.round(W * 255).astype(int); w[:, 0] += 255 - w.sum(1); order = np.argsort(pic[T].all(1), kind='stable'); T = T[order]; cloth = int((~pic[T].all(1)).sum()); index['meshes'][f'{group}/{name}'] = dict(sex=sex, n=len(P), t=len(T), cloth=cloth, P=put_(np.round(P * 8000).astype('<i2')), N=put_(np.concatenate([np.round(N * 127), np.zeros((len(N), 1))], 1).astype('i1')), U=put_(U.astype('<u2')), K=put_(np.stack([S, K], 1).astype('u1')), I=put_(I.astype('<u2')), W=put_(w.clip(0, 255).astype('u1')), T=put_(T.astype('<u2')))
index['layers'] = layers
for sex in 'MF':
    rig = R[sex]; index['rigs'][sex] = dict(bones=rig.b, rest=np.round(rig.rest, 5).reshape(len(rig.b), 16).tolist(), cloth=put_(np.round(rig.cloth * 8000).astype('<i2')), net=[NU, NV, SA, SS])
    for k in D.files:
        if k.startswith(sex + '_') and k.endswith('_W'):
            n = k[2:-2]; W = D[k]; Zc = D[f'{sex}_{n}_Z']; q = mv.quat(W[..., :3, :3].astype(float)); info = D[f'{sex}_{n}_i']; index['clips'][f'{sex}/{n}'] = dict(f=len(W), fps=float(info[0]), v=round(float(info[1]), 3), q=put_(np.round(q * 32767).astype('<i2')), p=put_(np.round(W[..., :3, 3] * 8000).astype('<i2')), c=put_(np.round(Zc * 8000).clip(-32767, 32767).astype('<i2')))
open(OUT + '/people.bin', 'wb').write(gzip.compress(b''.join(blob), 9)); json.dump(index, open(OUT + '/people.json', 'w'), separators=(',', ':'))
print(len(b''.join(blob)) / 1e6, 'MB,', len(open(OUT + '/people.bin', 'rb').read()) / 1e6, 'packed'); print({k: (v['n'], v['t']) for k, v in index['meshes'].items()}); print(layers)
