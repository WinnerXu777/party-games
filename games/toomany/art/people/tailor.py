"""Clothes cut from flat cloth and sewn: flat pieces, laid round a body with its arms out, stitched together and left to fall (extended position based dynamics in small steps, compiled).
Lengths in metres, weights in kilograms. The flat pattern is also the texture layout, so weave, hems and seams run the way they do in real clothes."""
import numpy as np
from numba import njit, prange
from scipy.spatial import Delaunay, cKDTree


# ---------------------------------------------------------------- flat pieces
def resample(p, h):
    p = np.asarray(p, float); t = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]); n = max(int(round(t[-1] / h)), 1); s = np.linspace(0, t[-1], n + 1); return np.stack([np.interp(s, t, p[:, k]) for k in (0, 1)], 1)


def inside(poly, q):
    x, y = q[:, 0], q[:, 1]; a = poly; b = np.roll(poly, -1, 0); r = np.zeros(len(q), bool)
    for (x0, y0), (x1, y1) in zip(a, b):
        if y0 == y1: continue
        r ^= ((y0 > y) != (y1 > y)) & (x < (x1 - x0) * (y - y0) / (y1 - y0) + x0)
    return r


def piece(edges, h, seed=0):
    """edges: name -> points along one side of the piece, one after another, closing the outline. Returns the flat points, the triangles and the points along each side."""
    pts, where, at = [], {}, 0
    for n, p in edges.items(): r = resample(p, h); where[n] = np.arange(at, at + len(r)); pts.append(r[:-1]); at += len(r) - 1
    rim = np.concatenate(pts); where = {n: k % len(rim) for n, k in where.items()}; lo, hi = rim.min(0), rim.max(0); H = h * np.sqrt(3) / 2; rows = np.arange(lo[1], hi[1] + H, H); g = np.concatenate([np.stack([np.arange(lo[0], hi[0] + h, h) + (i % 2) * h / 2, np.full(len(np.arange(lo[0], hi[0] + h, h)), y)], 1) for i, y in enumerate(rows)])
    g += np.random.default_rng(seed).normal(0, .10 * h, g.shape); g = g[inside(rim, g)]; g = g[cKDTree(rim).query(g)[0] > .55 * h]; q = np.concatenate([rim, g]); t = Delaunay(q).simplices; c = q[t].mean(1); t = t[inside(rim, c)]
    a = (q[t[:, 1], 0] - q[t[:, 0], 0]) * (q[t[:, 2], 1] - q[t[:, 0], 1]) - (q[t[:, 2], 0] - q[t[:, 0], 0]) * (q[t[:, 1], 1] - q[t[:, 0], 1]); t = t[np.abs(a) > .02 * h * h]; a = a[np.abs(a) > .02 * h * h]; t[a < 0] = t[a < 0][:, ::-1]; return q, t, where


# ---------------------------------------------------------------- the cloth
def colours(groups, n):                                                            # sets of constraints that share no point can be solved at the same time
    used = [0] * n; c = np.zeros(len(groups), np.int64)
    for i, g in enumerate(groups.tolist()):
        m = 0
        for k in g: m |= used[k]
        b = 0
        while m >> b & 1: b += 1
        c[i] = b
        for k in g: used[k] |= 1 << b
    o = np.argsort(c, kind="stable"); return o, np.concatenate([[0], np.cumsum(np.bincount(c))])


@njit(parallel=True, fastmath=True, cache=True)
def _stretch(x, w, T, B, S, off, dt, soft, squeeze):
    for c in range(len(off) - 1):
        for t in prange(off[c], off[c + 1]):
            i, j, k = T[t, 0], T[t, 1], T[t, 2]; wi, wj, wk = w[i], w[j], w[k]
            for ax in range(3):
                e1x = x[j, 0] - x[i, 0]; e1y = x[j, 1] - x[i, 1]; e1z = x[j, 2] - x[i, 2]; e2x = x[k, 0] - x[i, 0]; e2y = x[k, 1] - x[i, 1]; e2z = x[k, 2] - x[i, 2]
                if ax < 2:
                    a = B[t, 0, ax]; b = B[t, 1, ax]; ux = e1x * a + e2x * b; uy = e1y * a + e2y * b; uz = e1z * a + e2z * b; l = np.sqrt(ux * ux + uy * uy + uz * uz) + 1e-12; C = l - 1.0; ux /= l; uy /= l; uz /= l; s = -(a + b); den = wj * a * a + wk * b * b + wi * s * s
                    if den <= 0: continue
                    d = -C / (den + (squeeze if C < 0 else 5e-5) * S[t] / (dt * dt))
                    x[j, 0] += wj * a * d * ux; x[j, 1] += wj * a * d * uy; x[j, 2] += wj * a * d * uz; x[k, 0] += wk * b * d * ux; x[k, 1] += wk * b * d * uy; x[k, 2] += wk * b * d * uz; x[i, 0] += wi * s * d * ux; x[i, 1] += wi * s * d * uy; x[i, 2] += wi * s * d * uz
                else:
                    a0 = B[t, 0, 0]; b0 = B[t, 1, 0]; a1 = B[t, 0, 1]; b1 = B[t, 1, 1]; ux = e1x * a0 + e2x * b0; uy = e1y * a0 + e2y * b0; uz = e1z * a0 + e2z * b0; vx = e1x * a1 + e2x * b1; vy = e1y * a1 + e2y * b1; vz = e1z * a1 + e2z * b1; C = ux * vx + uy * vy + uz * vz
                    g1x = a0 * vx + a1 * ux; g1y = a0 * vy + a1 * uy; g1z = a0 * vz + a1 * uz; g2x = b0 * vx + b1 * ux; g2y = b0 * vy + b1 * uy; g2z = b0 * vz + b1 * uz; g0x = -g1x - g2x; g0y = -g1y - g2y; g0z = -g1z - g2z; den = wj * (g1x * g1x + g1y * g1y + g1z * g1z) + wk * (g2x * g2x + g2y * g2y + g2z * g2z) + wi * (g0x * g0x + g0y * g0y + g0z * g0z)
                    if den <= 0: continue
                    d = -C / (den + soft * S[t] / (dt * dt)); x[j, 0] += wj * d * g1x; x[j, 1] += wj * d * g1y; x[j, 2] += wj * d * g1z; x[k, 0] += wk * d * g2x; x[k, 1] += wk * d * g2y; x[k, 2] += wk * d * g2z; x[i, 0] += wi * d * g0x; x[i, 1] += wi * d * g0y; x[i, 2] += wi * d * g0z


@njit(parallel=True, fastmath=True, cache=True)
def _bend(x, w, E, K, A, off, dt):
    for c in range(len(off) - 1):
        for e in prange(off[c], off[c + 1]):
            den = A[e] / (dt * dt)
            for q in range(4): den += w[E[e, q]] * K[e, q] * K[e, q]
            for d in range(3):
                s = 0.0
                for q in range(4): s += K[e, q] * x[E[e, q], d]
                s /= -den
                for q in range(4): x[E[e, q], d] += w[E[e, q]] * K[e, q] * s


@njit(fastmath=True, cache=True)
def _stitch(x, w, P, L, k):
    for s in range(len(P)):
        i, j = P[s]; dx, dy, dz = x[j, 0] - x[i, 0], x[j, 1] - x[i, 1], x[j, 2] - x[i, 2]; l = np.sqrt(dx * dx + dy * dy + dz * dz) + 1e-12
        if l <= L: continue
        m = k * (l - L) / l / (w[i] + w[j] + 1e-12); x[i, 0] += w[i] * m * dx; x[i, 1] += w[i] * m * dy; x[i, 2] += w[i] * m * dz; x[j, 0] -= w[j] * m * dx; x[j, 1] -= w[j] * m * dy; x[j, 2] -= w[j] * m * dz


@njit(parallel=True, fastmath=True, cache=True)
def _body(x, p, w, q, n, u, thick, mu, dt):                                        # q, n, u: the nearest place on the body, its outward direction and how it moves
    for i in prange(len(x)):
        if w[i] == 0: continue
        d = (x[i, 0] - q[i, 0]) * n[i, 0] + (x[i, 1] - q[i, 1]) * n[i, 1] + (x[i, 2] - q[i, 2]) * n[i, 2] - thick
        if d >= 0 or d < -.08: continue
        for a in range(3): x[i, a] -= d * n[i, a]
        s = [0.0, 0.0, 0.0]; vn = 0.0
        for a in range(3): s[a] = x[i, a] - p[i, a] - u[i, a] * dt; vn += s[a] * n[i, a]
        l = 0.0
        for a in range(3): s[a] -= vn * n[i, a]; l += s[a] * s[a]
        l = np.sqrt(l) + 1e-12; m = min(1.0, -mu * d / l)
        for a in range(3): x[i, a] -= m * s[a]


@njit(cache=True)
def _grid(x, cell):
    n = len(x); lo = np.array([x[:, 0].min(), x[:, 1].min(), x[:, 2].min()]) - cell; dim = np.empty(3, np.int64)
    for a in range(3): dim[a] = int((x[:, a].max() - lo[a]) / cell) + 3
    key = np.empty(n, np.int64); count = np.zeros(dim[0] * dim[1] * dim[2] + 1, np.int64)
    for i in range(n): k = (int((x[i, 0] - lo[0]) / cell) * dim[1] + int((x[i, 1] - lo[1]) / cell)) * dim[2] + int((x[i, 2] - lo[2]) / cell); key[i] = k; count[k + 1] += 1
    for k in range(len(count) - 1): count[k + 1] += count[k]
    at = count.copy(); order = np.empty(n, np.int64)
    for i in range(n): order[at[key[i]]] = i; at[key[i]] += 1
    return lo, dim, count, order


@njit(parallel=True, fastmath=True, cache=True)
def _near(x, uv, part, seam, along, lo, dim, count, order, cell, r, rest, most):     # which points of other folds are close to each point
    n = len(x); out = np.full((n, most), -1, np.int64)
    for i in prange(n):
        a = int((x[i, 0] - lo[0]) / cell); b = int((x[i, 1] - lo[1]) / cell); c = int((x[i, 2] - lo[2]) / cell); m = 0
        for u in range(max(a - 1, 0), min(a + 2, dim[0])):
            for v in range(max(b - 1, 0), min(b + 2, dim[1])):
                for w in range(max(c - 1, 0), min(c + 2, dim[2])):
                    k = (u * dim[1] + v) * dim[2] + w
                    for s in range(count[k], count[k + 1]):
                        j = order[s]
                        if j == i or m >= most: continue
                        if (x[i, 0] - x[j, 0]) ** 2 + (x[i, 1] - x[j, 1]) ** 2 + (x[i, 2] - x[j, 2]) ** 2 > r * r: continue
                        if part[i] == part[j] and (uv[i, 0] - uv[j, 0]) ** 2 + (uv[i, 1] - uv[j, 1]) ** 2 < rest * rest: continue
                        if seam[i] >= 0 and seam[i] == seam[j] and abs(along[i] - along[j]) < 2.2 * rest: continue
                        out[i, m] = j; m += 1
    return out


@njit(parallel=True, fastmath=True, cache=True)
def _apart(x, p, w, pairs, layer, mid, d, h, mu, out):
    n = len(x)
    for i in prange(n):
        out[i, 0] = out[i, 1] = out[i, 2] = 0.0; m = 0
        if w[i] == 0: continue
        for s in range(pairs.shape[1]):
            j = pairs[i, s]
            if j < 0: break
            a = x[i, 0] - x[j, 0]; b = x[i, 1] - x[j, 1]; c = x[i, 2] - x[j, 2]; l2 = a * a + b * b + c * c
            if l2 >= d * d: continue
            l = np.sqrt(l2) + 1e-9; k = (d - l) / l * w[i] / (w[i] + w[j]); out[i, 0] += a * k; out[i, 1] += b * k; out[i, 2] += c * k; m += 1; f = mu * w[i] / (w[i] + w[j])
            for q in range(3): out[i, q] -= f * ((x[i, q] - p[i, q]) - (x[j, q] - p[j, q]))
        if m > 0:
            g = 1.0 / max(m * .6, 1.0)
            for q in range(3): out[i, q] *= g
    for i in prange(n):
        for q in range(3): x[i, q] += out[i, q]


@njit(parallel=True, fastmath=True, cache=True)
def _step(x, p, v, w, dt, g, drag, top):
    for i in prange(len(x)):
        for a in range(3): p[i, a] = x[i, a]
        if w[i] == 0: continue
        v[i, 2] -= g * dt; k = np.exp(-drag * dt); l = 0.0
        for a in range(3): v[i, a] *= k; l += v[i, a] ** 2
        l = np.sqrt(l); m = min(1.0, top / (l * dt + 1e-12))
        for a in range(3): x[i, a] += v[i, a] * m * dt


@njit(parallel=True, fastmath=True, cache=True)
def _speed(x, p, v, dt):
    for i in prange(len(x)):
        for a in range(3): v[i, a] = (x[i, a] - p[i, a]) / dt


class Cloth:
    def __init__(s, x, uv, tris, part=None, weight=.28, bend=6e-5, stiff=None, seams=(), shear=.012, squeeze=.004, size=None, layer=None, mid=0.0):
        """seams: lists of pairs of points to be pulled together. bend: newton metres; stiff: how many times that, for each point (collars, hems).
        size: how much larger than its pattern each point's cloth has grown (worn cloth is never quite flat). layer: 1 for a front that lies under another, 2 for the one on top."""
        n = len(x); s.x = np.ascontiguousarray(x, np.float64).copy(); s.v = np.zeros_like(s.x); s.p = s.x.copy(); s.uv = np.ascontiguousarray(uv, np.float64); s.part = np.zeros(n, np.int64) if part is None else np.asarray(part, np.int64); s.stiff = np.ones(n) if stiff is None else np.asarray(stiff, float); s.shear, s.squeeze, s.tmp = shear, squeeze, np.zeros_like(s.x); s.pairs = np.concatenate([np.asarray(q, np.int64).reshape(-1, 2) for q in seams]) if len(seams) else np.zeros((0, 2), np.int64); s.tris = np.asarray(tris, np.int64)
        s.seam = np.full(n, -1, np.int64); s.along = np.zeros(n); h = np.sqrt(np.mean(np.sum((s.uv[tris[:, 0]] - s.uv[tris[:, 1]]) ** 2, 1))); s.h = h
        for k, q in enumerate(seams):
            q = np.asarray(q); e = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(s.uv[q[:, 0]], axis=0), axis=1))])
            for c in (0, 1):
                for o in np.unique(s.part[q[:, c]]): m = np.flatnonzero(s.part == o); d, j = cKDTree(s.uv[q[:, c]]).query(s.uv[m]); near = d < 2.4 * h; s.seam[m[near]] = k; s.along[m[near]] = e[j[near]]
        X = s.uv[s.tris]; D = np.stack([X[:, 1] - X[:, 0], X[:, 2] - X[:, 0]], 2); area = np.abs(np.linalg.det(D)) / 2; o, s.toff = colours(s.tris, n); s.T = s.tris[o]; s.B = np.linalg.inv(D)[o] / (1.0 if size is None else np.asarray(size)[s.tris].mean(1)[o][:, None, None]); s.layer = np.zeros(n, np.int64) if layer is None else np.asarray(layer, np.int64); s.mid = mid; s.S = 1 / area[o]; m = np.zeros(n); [np.add.at(m, s.tris[:, k], area * weight / 3) for k in range(3)]; s.mass = m; s.w = 1 / m
        e = {}; 
        for t, f in enumerate(s.tris.tolist()):
            for k in range(3): i, j = f[k], f[(k + 1) % 3]; e.setdefault((min(i, j), max(i, j)), []).append((t, f[(k + 2) % 3]))
        E = np.array([(i, j, q[0][1], q[1][1]) for (i, j), q in e.items() if len(q) == 2]); U = s.uv[E]; cot = lambda a, b, c: ((b - a) * (c - a)).sum(1) / np.maximum(np.abs((b - a)[:, 0] * (c - a)[:, 1] - (b - a)[:, 1] * (c - a)[:, 0]), 1e-12); x0, x1, x2, x3 = (U[:, k] for k in range(4))
        c1, c2, c3, c4 = cot(x0, x1, x2), cot(x0, x1, x3), cot(x1, x0, x2), cot(x1, x0, x3); K = np.stack([c3 + c4, c1 + c2, -c1 - c3, -c2 - c4], 1); ar = lambda a, b, c: np.abs((b - a)[:, 0] * (c - a)[:, 1] - (b - a)[:, 1] * (c - a)[:, 0]) / 2; A = ar(x0, x1, x2) + ar(x0, x1, x3); kb = bend * s.stiff[E].mean(1); o, s.boff = colours(E, n); s.E, s.K, s.A = E[o], K[o], (A / (3 * kb))[o]; s.bend = bend

    def run(s, seconds, body, dt=1 / 2400, thick=.0045, own=.0062, mu=.35, drag=1.0, g=9.8, stitch=None, extra=None, every=6, quiet=True, t0=0.0):
        """body(t) -> points, outward directions. stitch(t) -> how far apart sewn points may still be. extra(cloth, t): anything else that holds the cloth, called after every small step."""
        n = int(round(seconds / dt)); q0, n0 = body(t0); tree = of = None
        for i in range(n):
            t = t0 + i * dt
            if i % every == 0:
                q1, n1 = body(t + every * dt); tree, of = (tree, of) if of is q0 else (cKDTree(q0), q0); j = tree.query(s.x, workers=-1)[1]; bq, bn = q0[j], n0[j]; bu = (q1[j] - bq) / (every * dt); q0, n0 = q1, n1; lo, dim, cnt, order = _grid(s.x, own * 1.5); pairs = _near(s.x, s.uv, s.part, s.seam, s.along, lo, dim, cnt, order, own * 1.5, own * 1.45, max(own * 1.45, 1.05 * s.h), 24)
            _step(s.x, s.p, s.v, s.w, dt, g, drag, own * .30); _stretch(s.x, s.w, s.T, s.B, s.S, s.toff, dt, s.shear, s.squeeze); _bend(s.x, s.w, s.E, s.K, s.A, s.boff, dt)
            if len(s.pairs): _stitch(s.x, s.w, s.pairs, stitch(t) if stitch else 0.0, .8)
            if extra: extra(s, t, dt)
            _apart(s.x, s.p, s.w, pairs, s.layer, s.mid, own, .8 * s.h, .06, s.tmp); _body(s.x, s.p, s.w, bq + bu * dt * (i % every + 1), bn, bu, thick, mu, dt); _speed(s.x, s.p, s.v, dt)
        return s.x


def normals(x, t):
    f = np.cross(x[t[:, 1]] - x[t[:, 0]], x[t[:, 2]] - x[t[:, 0]]); n = np.zeros_like(x); [np.add.at(n, t[:, k], f) for k in range(3)]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)


def finer(uv0, part0, tris0, x0, uv, part):                                       # lay a finer cut of the same pieces on a coarse one that has already fallen
    out = np.zeros((len(uv), 3))
    for k in np.unique(part):
        b = np.flatnonzero(part == k); T = tris0[(part0[tris0] == k).all(1)]; j = cKDTree(uv0[T].mean(1)).query(uv[b], k=8)[1]; P = uv0[T[j]]; d = np.stack([P[..., 1, :] - P[..., 0, :], P[..., 2, :] - P[..., 0, :]], -1); w = np.linalg.solve(d, (uv[b][:, None] - P[..., 0, :])[..., None])[..., 0]; w = np.concatenate([1 - w.sum(-1, keepdims=True), w], -1); m = np.argmax(w.min(-1), 1); r = np.arange(len(b)); out[b] = np.einsum("ij,ijk->ik", np.clip(w[r, m], -.5, 1.5), x0[T[j[r, m]]])
    return out
