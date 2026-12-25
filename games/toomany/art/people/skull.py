"""Skin with nobody's face in it: a sheet of rubber pulled over a skull.

The skull is what is left when the flesh is taken off a scanned face: every place goes in by as much as skin and muscle are thick there, with holes for eyes and nose, teeth from the scan, and a lower jaw that swings.
The skin is the scanned face mesh, eyes and lips sewn shut, which wants to be as small as it can, may not go into the bone, and is sucked into every hole. Millimetres, z up, the face looks towards -y."""
import os
import sys

import numpy as np
from numba import njit, prange
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

from flesh import edges
from scan import EAST, Scan, triangles

LO = np.array([-100., -75., -215.]); STEP = 1.25; DIM = (161, 157, 253)              # the grid distances are kept on


def soft(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def normals(v, t): n = np.zeros_like(v); f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); [np.add.at(n, t[:, k], f) for k in range(3)]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)


def split(t, n):                                                                   # every triangle into four; returns the triangles and which two points each new one lies between
    e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1); u, inv = np.unique(e, axis=0, return_inverse=True); a, b, c = (inv.ravel().reshape(3, -1) + n); return np.concatenate([np.stack(q, 1) for q in ((t[:, 0], a, c), (a, t[:, 1], b), (c, b, t[:, 2]), (a, b, c))]), u


class Mask:
    """the face mesh, finer, once with eyes and lips sewn (.g: which sewn point each point is) and once with the lips open"""
    def __init__(s, scan, lips=True):
        t = triangles(scan.quads("M_Face")[0]); s.use = np.unique(t); no = np.full(len(scan.v), -1); no[s.use] = np.arange(len(s.use)); t = no[t]; P = scan.P[s.use] * 1000; glue = np.arange(len(P)); s.upper = s.lower = None
        for r in edges(scan.quads("M_Face")[0]):
            if len(r) > 100: continue
            idx = no[np.array(r)]; a = P[idx]; lo, hi = idx[np.argmin(a[:, 0])], idx[np.argmax(a[:, 0])]; set_ = set(idx.tolist()); cnt = {}; link = {}
            for f in t[np.isin(t, idx).sum(1) >= 2]:
                for i, j in ((0, 1), (1, 2), (2, 0)): k = (min(f[i], f[j]), max(f[i], f[j])); cnt[k] = cnt.get(k, 0) + 1
            for (i, j), c in cnt.items():
                if c == 1 and i in set_ and j in set_: link.setdefault(i, []).append(j); link.setdefault(j, []).append(i)
            def chain(i, j):
                p = [i, j]
                while p[-1] != hi: p.append([k for k in link[p[-1]] if k != p[-2]][0])
                return p
            A, B = (chain(lo, k) for k in link[lo]); A, B = (A, B) if P[A[1:-1], 2].mean() > P[B[1:-1], 2].mean() else (B, A)
            if a[:, 2].mean() < -40: s.upper, s.lower = np.array(A[1:-1]), np.array(B[1:-1])
            if a[:, 2].mean() < -40 and not lips: continue
            for i in A[1:-1]: glue[i] = B[1:-1][int(np.argmin(np.abs(P[B[1:-1], 0] - P[i, 0])))]
        rep, s.g = np.unique(glue, return_inverse=True); s.n0 = len(rep); s.c = np.bincount(s.g); T = s.g[t]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 2] != T[:, 0])]; s.t0 = T; s.t, s.mid = split(T, s.n0); s.P = s.fine(s.sew(P)); s.n = len(s.P)
        e = np.concatenate([s.t[:, [0, 1]], s.t[:, [1, 2]], s.t[:, [2, 0]]]); u, c = np.unique(np.sort(e, 1), axis=0, return_counts=True); s.rim = np.zeros(s.n, bool); s.rim[u[c == 1]] = True; s.rim &= (s.P[:, 1] > 30) | (s.P[:, 2] < -130) | (s.P[:, 2] > 60); a = np.concatenate([u, u[:, ::-1]]); o = np.argsort(a[:, 0], kind="stable"); s.nb = a[o, 1]; s.at = np.searchsorted(a[o, 0], np.arange(s.n + 1))
    def sew(s, X): return np.stack([np.bincount(s.g, X[:, i]) / s.c for i in range(3)], 1)
    def flat(s, X, free):                                                          # lids, nostrils and lips laid out without a fold: every free point in the middle of its neighbours
        from scipy.sparse import coo_matrix, diags
        from scipy.sparse.linalg import splu
        k = np.diff(s.at); i = np.repeat(np.arange(s.n), k); L = coo_matrix((np.ones(len(i)), (i, s.nb)), (s.n, s.n)).tocsr(); f = np.flatnonzero(free & ~s.rim); o = np.setdiff1d(np.arange(s.n), f); A = splu((diags(k[f].astype(float)) - L[f][:, f]).tocsc()); Y = X.copy(); b = L[f][:, o] @ X[o]; Y[f] = np.stack([A.solve(b[:, j]) for j in range(3)], 1); return Y
    def dent(s, X, inside, by, power=.6):                                          # where nothing is behind it the skin is drawn in, like a sail: by (mm) in the middle of each hole, nothing at its rim
        from scipy.sparse import coo_matrix, diags
        from scipy.sparse.csgraph import connected_components
        from scipy.sparse.linalg import splu
        k = np.diff(s.at); i = np.repeat(np.arange(s.n), k); w = np.linalg.norm(X[i] - X[s.nb], axis=1); g = 1 / np.maximum(w, .2); L = coo_matrix((g, (i, s.nb)), (s.n, s.n)).tocsr(); area = np.zeros(s.n); a = np.linalg.norm(np.cross(X[s.t[:, 1]] - X[s.t[:, 0]], X[s.t[:, 2]] - X[s.t[:, 0]]), axis=1) / 6; [np.add.at(area, s.t[:, j], a) for j in range(3)]
        f = np.flatnonzero(inside & ~s.rim); u = np.zeros(s.n); u[f] = splu((diags(np.asarray(L[f].sum(1)).ravel()) - L[f][:, f]).tocsc()).solve(area[f]); lab = connected_components(L[f][:, f])[1]; top = np.zeros(lab.max() + 1); np.maximum.at(top, lab, u[f]); u[f] /= np.maximum(top[lab], 1e-9); return X + (u ** power * by)[:, None] * [0, 1, 0], u
    def fine(s, Y): return np.concatenate([Y, (Y[s.mid[:, 0]] + Y[s.mid[:, 1]]) / 2])


def field(x, n, pts, deep=60, shell=1e9):                                                      # distance to a surface given by points with normals, negative inside
    d, j = cKDTree(x).query(pts, distance_upper_bound=deep, workers=-1); ok = j < len(x); out = np.full(len(pts), float(deep)); q = pts[ok] - x[j[ok]]; s = (q * n[j[ok]]).sum(1); out[ok] = np.where((s < 0) & (d[ok] < shell), -1, 1) * np.where(d[ok] < 3, np.abs(s), d[ok]); return out


def flesh(P):
    """how thick skin and muscle are, in millimetres, by the place on the average face"""
    x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; b = lambda cx, cz, rx, rz, k=2: np.exp(-(np.abs((x - cx) / rx) ** k + np.abs((z - cz) / rz) ** k)); t = np.full(len(P), 5.0)
    t += 15 * b(0, -34, 15, 17, 3) - 1.5 * b(0, 0, 8, 12)                            # the nose is gristle: nothing of it stays
    t += 6 * b(0, -72, 26, 17, 3)                                                    # lips
    t += 17 * soft(30, 46, x) * soft(-36, -52, z) * soft(-108, -84, z) * soft(60, 40, y)      # cheeks, from the cheekbone to the jaw
    t += 9 * soft(48, 60, x) * soft(-6, 8, z) * soft(62, 40, z) * soft(40, 20, y)     # temples
    t += 1.5 * b(0, -108, 20, 9); t = t * (1 - np.maximum(soft(26, 58, z), soft(34, 54, y) * soft(20, 40, x)) * .85); return t * soft(-128, -112, z) + .3


class Skull:
    def __init__(s, scan, thin=1.0, holes=1.0):
        M = Mask(scan); X = M.fine(M.sew(scan.v[M.use] * 1000)); N = normals(X, M.t); b = scan.quads("M_BackHead")[0]; bt = triangles(b); bn = normals(scan.v * 1000, bt); bu = np.unique(bt); G = np.stack(np.meshgrid(*(LO[i] + STEP * np.arange(DIM[i]) for i in range(3)), indexing="ij"), -1).reshape(-1, 3); face = field(np.concatenate([X, scan.v[bu] * 1000]), np.concatenate([N, bn[bu]]), G)
        near = cKDTree(X).query(G, workers=-1)[1]; f = face + gaussian_filter((thin * flesh(M.P)[near]).reshape(DIM), 3.2).ravel(); f = gaussian_filter(f.reshape(DIM), 1.2).ravel(); x, y, z = np.abs(G[:, 0]), G[:, 1], G[:, 2]
        if holes:
            a = np.radians(-12); u, w = x - 33, z - 1; u, w = u * np.cos(a) - w * np.sin(a), u * np.sin(a) + w * np.cos(a); eye = ((np.abs(u) / 19.5) ** 2.6 + (np.abs(w) / 16.5) ** 2.6 + (np.abs(y - 4) / 34) ** 2.6) ** (1 / 2.6) - 1; nose = ((x / (6.5 + 5.5 * soft(-22, -44, z))) ** 2 + ((z + 34) / 15.5) ** 2 + ((y + 8) / 24) ** 2) ** .5 - 1; f = np.maximum(f, -holes * 15 * np.minimum(eye, nose * .7))
        v, q = scan.v * 1000, triangles(scan.quads("M_Teeth")[0]); nn = normals(v, q); u = np.unique(q); up = scan.P[u, 2] > -.0735; q2 = triangles(scan.quads("M_GumsTongue")[0]); n2 = normals(v, q2); u2 = np.unique(q2); u2 = u2[v[u2, 1] < 4]; up2 = scan.P[u2, 2] > -.0735
        cut = -73.5 + .10 * (y + 20); s.up = np.minimum(np.maximum(f, cut - z), np.minimum(field(v[u[up]], nn[u[up]], G, shell=3), field(v[u2[up2]], n2[u2[up2]], G, shell=2.5))).reshape(DIM); back = soft(46, 58, y) * 200; s.low = np.minimum(np.maximum(f, z - cut + back), np.minimum(field(v[u[~up]], nn[u[~up]], G, shell=3), field(v[u2[~up2]], n2[u2[~up2]], G, shell=2.5))).reshape(DIM); s.neck = (face + .3 + 400 * (z > -128 + .9 * np.clip(y, 0, 50))).reshape(DIM) if False else np.maximum(face + .3, z + 132 - .95 * np.clip(y, 0, 60)).reshape(DIM)
    def jaw(s, open_, drop=0, ahead=0, side=0):                                      # degrees, millimetres: rigid, round the joint in front of the ears
        a = np.radians(open_); R = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]); c = np.array([0, 42., -22.]); r = np.radians(side); S = np.array([[np.cos(r), 0, np.sin(r)], [0, 1, 0], [-np.sin(r), 0, np.cos(r)]]); R = S @ R; return R, c - R @ c + [side * .35, -ahead, -drop]


@njit(inline="always")
def _at(F, x, y, z):
    x = min(max((x + 100.) / 1.25, 0.), F.shape[0] - 1.001); y = min(max((y + 75.) / 1.25, 0.), F.shape[1] - 1.001); z = min(max((z + 215.) / 1.25, 0.), F.shape[2] - 1.001); i = int(x); j = int(y); k = int(z); u = x - i; v = y - j; w = z - k; r = 0.
    for a in range(2):
        for b in range(2):
            for c in range(2): r += F[i + a, j + b, k + c] * (u if a else 1 - u) * (v if b else 1 - v) * (w if c else 1 - w)
    return r


@njit(inline="always")
def _bone(up, low, neck, R, t, x, y, z):
    a, b, c = x - t[0], y - t[1], z - t[2]; return min(_at(up, x, y, z), _at(low, R[0, 0] * a + R[1, 0] * b + R[2, 0] * c, R[0, 1] * a + R[1, 1] * b + R[2, 1] * c, R[0, 2] * a + R[1, 2] * b + R[2, 2] * c), _at(neck, x, y, z))


@njit(parallel=True, fastmath=True, cache=True)
def pull(X, A, k, nb, at, tris, up, low, neck, R, t, skin, suck, rounds, tight, still, deep):
    """rounds of: be smaller, be sucked in, stay out of the bone. A, k: where a point is held, and how firmly; suck: one over the radius (mm) a bubble would have there; tight: how much of the way to its neighbours a point goes; deep: how far (mm) it can be sucked away from where it lies by itself (still); skin: how thick it is"""
    n = X.shape[0]; Y = X.copy(); N = np.zeros_like(X); gap = np.zeros(n)
    for r in range(rounds):
        N[:] = 0
        for q in range(tris.shape[0]):
            a, b, c = tris[q]; ux, uy, uz = X[b, 0] - X[a, 0], X[b, 1] - X[a, 1], X[b, 2] - X[a, 2]; vx, vy, vz = X[c, 0] - X[a, 0], X[c, 1] - X[a, 1], X[c, 2] - X[a, 2]; w = (uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx)
            for i in (a, b, c):
                for j in range(3): N[i, j] += w[j]
        for i in prange(n):
            m0 = m1 = m2 = 0.; c = at[i + 1] - at[i]
            for q in range(at[i], at[i + 1]): m0 += X[nb[q], 0]; m1 += X[nb[q], 1]; m2 += X[nb[q], 2]
            l = (N[i, 0] ** 2 + N[i, 1] ** 2 + N[i, 2] ** 2) ** .5 + 1e-12; f = min(min(max(gap[i] / 2., 0.), 1.) * suck[i] / 12, .12 / l); f *= min(max((deep[i] - ((X[i, 0] - still[i, 0]) ** 2 + (X[i, 1] - still[i, 1]) ** 2 + (X[i, 2] - still[i, 2]) ** 2) ** .5) / 2., 0.), 1.); x = X[i, 0] + tight[i] * (m0 / c - X[i, 0]) - N[i, 0] * f; y = X[i, 1] + tight[i] * (m1 / c - X[i, 1]) - N[i, 1] * f; z = X[i, 2] + tight[i] * (m2 / c - X[i, 2]) - N[i, 2] * f; h = k[i]; x += (A[i, 0] - x) * h; y += (A[i, 1] - y) * h; z += (A[i, 2] - z) * h
            if h < .9:
                for _ in range(2):
                    d = _bone(up, low, neck, R, t, x, y, z) - skin[i]
                    if d >= 0: break
                    e = .7; gx = _bone(up, low, neck, R, t, x + e, y, z) - _bone(up, low, neck, R, t, x - e, y, z); gy = _bone(up, low, neck, R, t, x, y + e, z) - _bone(up, low, neck, R, t, x, y - e, z); gz = _bone(up, low, neck, R, t, x, y, z + e) - _bone(up, low, neck, R, t, x, y, z - e); g = (gx * gx + gy * gy + gz * gz) ** .5 + 1e-9; s = min(-d, 1.5); x += gx / g * s; y += gy / g * s; z += gz / g * s
            Y[i, 0] = x; Y[i, 1] = y; Y[i, 2] = z; gap[i] = _bone(up, low, neck, R, t, x, y, z) - skin[i]
        X[:] = Y
    return N, gap


@njit(parallel=True, cache=True)
def front(X, up, low, neck, R, t, skin):                                          # how far forward the bone comes at each point, seen from the front
    y = np.zeros(len(X))
    for i in prange(len(X)):
        y[i] = -74.
        while y[i] < 60 and _bone(up, low, neck, R, t, X[i, 0], y[i], X[i, 2]) > skin: y[i] += .25
    return y


@njit(parallel=True, cache=True)
def behind(X, up, low, neck, R, t):                                                # how much air there is behind the skin, looking from the front
    d = np.zeros(len(X))
    for i in prange(len(X)):
        y = X[i, 1] + .5
        while d[i] < 60 and _bone(up, low, neck, R, t, X[i, 0], y, X[i, 2]) > .4: y += .4; d[i] += .4
    return d


CALM, WAIL = (0, 0, 0), (31, 27, 10)                                                # how the jaw hangs: degrees, millimetres down, millimetres forward


def pulled(who, keep="/home/user/w/nf"):
    """The two states of somebody's skin when the face is gone: calm, and with the jaw dropped under it. Points in millimetres from between the eyes; hollow: 1 in the middle of a hole; gap: how far the bone is"""
    f = f"{keep}/{who}_skin.npz"; scan = Scan(np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fit.npz"))[who], {"eyeBlink": 1.0}, EAST); M = Mask(scan)
    if os.path.exists(f): return scan, M, dict(np.load(f))
    S = Skull(scan); X0 = M.fine(M.sew(scan.v[M.use] * 1000)); x, y, z = np.abs(M.P[:, 0]), M.P[:, 1], M.P[:, 2]; hold = np.clip(np.maximum.reduce([soft(40, 58, y), soft(62, 76, z), soft(-150, -168, z), soft(62, 70, x) * soft(-60, -40, z)]), 0, 1) ** 2; hold[M.rim] = 1; zero = np.zeros(M.n)
    def go(X, jaw, skin, rounds, steps=1, plug=0):
        thick = (skin + plug * np.exp(-(x / 20) ** 2 - ((z + 47) / 15) ** 2)) * (1 - hold) * soft(-128, -112, z) * (1 - .9 * soft(40, 66, z)) + .1
        for i in range(steps): R, t = S.jaw(*np.array(jaw) * (i + 1) / steps); _, gap = pull(X, X0, hold, M.nb, M.at, M.t, S.up, S.low, S.neck, R, t, thick, zero, rounds // steps, np.full(M.n, .5), X, zero)
        return X, gap
    def holes(X, jaw, skin, eye, nose, mouth, power):
        R, t = S.jaw(*jaw); a, b = np.abs(X[:, 0]), X[:, 2]; d = behind(X, S.up, S.low, S.neck, R, t); e, n, m = (np.hypot((a - q[0]) / q[2], (b - q[1]) / q[3]) for q in ((33, 0, 27, 23), (0, -34, 15, 21), (0, -108, 36, 48))); k = (d > skin + 4) & (X[:, 1] < 34) & ((e < 1) | (n < 1) | (m < 1)); by = np.maximum.reduce([eye * soft(1, .7, e), nose * soft(1, .6, n), mouth * soft(1, .8, m)]); Y, u = M.dent(X, k, np.minimum(by, np.maximum(d - 1, 0)), power)
        for _ in range(6): Y += (.4 * soft(0, .02, u) * (1 - hold))[:, None] * (np.stack([np.add.reduceat(Y[M.nb, j], M.at[:-1]) for j in range(3)], 1) / np.diff(M.at)[:, None] - Y)
        return Y, u
    free = (y < 25) & ((((x - 32) / 25) ** 2 + ((z - 1) / 22) ** 2 < 1) | ((x / 36) ** 2 + ((z + 58) / 44) ** 2 < 1)); X = M.flat(X0, free); R, t = S.jaw(0); X[free, 1] = front(X, S.up, S.low, S.neck, R, t, 7.2)[free]; X = M.flat(X, (y < 25) & (((X[:, 0] / 19) ** 2 + ((X[:, 2] + 34) / 23) ** 2) < 1)); X, _ = go(X, CALM, 7.0, 2500, plug=6); X, g1 = go(X, CALM, 5.0, 2000, plug=6); calm, u1 = holes(X, CALM, 5, 8, 0, 0, .9); X, g2 = go(X.copy(), WAIL, .9, 4500, 60); wail, u2 = holes(X, WAIL, .9, 18, 6, 27, .75)
    R, t = S.jaw(*WAIL); d = dict(first=X0, calm=calm, wail=wail, gap1=g1, gap2=g2, hollow1=u1, hollow2=u2, jawR=R, jawT=t); np.savez(f, **d); return scan, M, d
