"""From a robe as it fell (a hundred thousand small triangles) to one a phone can draw: a light mesh, with the folds, the seams and the shade between them kept in textures."""
import ctypes

import numpy as np
from meshoptimizer._loader import lib
from numba import njit, prange
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

from fast import Place
from paint import bleed, step
from tailor import normals


S_, F_, U_ = ctypes.c_size_t, ctypes.POINTER(ctypes.c_float), ctypes.POINTER(ctypes.c_uint); lib.meshopt_simplifyWithAttributes.argtypes = [U_, U_, S_, F_, S_, S_, F_, S_, F_, S_, ctypes.POINTER(ctypes.c_ubyte), S_, ctypes.c_float, ctypes.c_uint, F_]; lib.meshopt_simplifyWithAttributes.restype = S_     # the package forgets to say so itself


@njit(parallel=True, fastmath=True, cache=True)
def _open(P, N, T, V, dirs, n, eps):
    out = np.zeros((len(P), 4))
    for k in range(len(dirs)):
        d = dirs[k]; a = np.array([1.0, 0, 0]) if abs(d[0]) < .8 else np.array([0, 1.0, 0]); u = np.cross(a, d); u /= np.sqrt((u ** 2).sum()); v = np.cross(d, u); lo0 = lo1 = 1e9; hi0 = hi1 = -1e9; A = np.empty((len(V), 3))
        for i in range(len(V)): A[i, 0] = V[i] @ u; A[i, 1] = V[i] @ v; A[i, 2] = V[i] @ d; lo0 = min(lo0, A[i, 0]); hi0 = max(hi0, A[i, 0]); lo1 = min(lo1, A[i, 1]); hi1 = max(hi1, A[i, 1])
        s = (n - 3) / max(hi0 - lo0, hi1 - lo1); z = np.full((n, n), -1e9)
        for t in range(len(T)):
            i, j, m = T[t]; ax = (A[i, 0] - lo0) * s + 1; ay = (A[i, 1] - lo1) * s + 1; bx = (A[j, 0] - lo0) * s + 1; by = (A[j, 1] - lo1) * s + 1; cx = (A[m, 0] - lo0) * s + 1; cy = (A[m, 1] - lo1) * s + 1; det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
            if abs(det) < 1e-9: continue
            for y in range(int(min(ay, by, cy)), int(max(ay, by, cy)) + 1):
                for x in range(int(min(ax, bx, cx)), int(max(ax, bx, cx)) + 1):
                    p = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / det; q = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / det; r = 1 - p - q
                    if p >= -.02 and q >= -.02 and r >= -.02:
                        h = p * A[i, 2] + q * A[j, 2] + r * A[m, 2]
                        if h > z[y, x]: z[y, x] = h
        for i in prange(len(P)):
            c = N[i] @ d
            if c <= 0: continue
            q = P[i] + N[i] * eps; x = int((q @ u - lo0) * s + 1.5); y = int((q @ v - lo1) * s + 1.5); out[i, 3] += c
            if x < 0 or y < 0 or x >= n or y >= n or z[y, x] <= q @ d + eps:
                out[i, 0] += c
    return out


def openness(P, N, soup, rays=160, n=900, eps=.004):                               # how much of the open air each place sees, 0..1; soup: [(points, triangles), ...] of everything in the way
    V, T, k = [], [], 0
    for v, t in soup: V.append(v); T.append(np.asarray(t) + k); k += len(v)
    i = np.arange(rays) + .5; a = np.arccos(1 - 2 * i / rays); b = np.pi * (1 + 5 ** .5) * i; d = np.stack([np.cos(b) * np.sin(a), np.sin(b) * np.sin(a), np.cos(a)], 1); o = _open(P.astype(float), N.astype(float), np.concatenate(T).astype(np.int64), np.concatenate(V).astype(float), d, n, eps); return o[:, 0] / np.maximum(o[:, 3], 1e-9)


def lighter(x, n, tris, keep, extra=None, weight=.35):                             # fewer triangles, spent where the shape turns; extra: other shapes the same mesh has to take
    at = n * weight; w = [1.0] * 3
    if extra is not None: at = np.concatenate([at] + [e * 2.0 for e in extra], 1); w += [1.0] * 3 * len(extra)
    size = np.ptp(x, axis=0).max(); at = at.copy(); at[:, 3:] /= size; w = np.array(w, np.float32); at = at.astype(np.float32)
    if at.shape[1] > 30: at, w = at[:, :30], w[:30]
    i = np.ascontiguousarray(tris, np.uint32).ravel(); out = np.zeros(len(i), np.uint32); x = np.ascontiguousarray(x, np.float32); at = np.ascontiguousarray(at); m = lib.meshopt_simplifyWithAttributes(out.ctypes.data_as(U_), i.ctypes.data_as(U_), len(i), x.ctypes.data_as(F_), len(x), 12, at.ctypes.data_as(F_), at.shape[1] * 4, w.ctypes.data_as(F_), len(w), None, keep * 3, 1.0, 0, None); return out[:m].reshape(-1, 3).astype(np.int64)


def frame(x, uv, tris):                                                            # for every triangle, the directions in which the cloth's own x and y grow fastest, as the shader works them out
    a, b, c = (x[tris[:, k]] for k in range(3)); ua, ub, uc = (uv[tris[:, k]] for k in range(3)); e1, e2 = b - a, c - a; d1, d2 = ub - ua, uc - ua; n = np.cross(e1, e2); n2 = np.maximum((n * n).sum(1, keepdims=True), 1e-20); g1, g2 = np.cross(e2, n) / n2, np.cross(n, e1) / n2; return g1 * d1[:, :1] + g2 * d2[:, :1], g1 * d1[:, 1:] + g2 * d2[:, 1:]


class Atlas:
    """The flat pieces side by side on one square: metres -> 0..1"""
    def __init__(s, uv, part, gap=.012):
        q = uv.copy(); m = part == 1; s.lo = np.array([q[~m, 0].min(), q[:, 1].min()]) - gap; w = np.ptp(q[~m, 0]) + 2 * gap; s.size = np.array([2 * w, np.ptp(q[:, 1]) + 2 * gap]); s.shift = np.array([w - s.lo[0] - (q[m, 0].min() - gap), 0]); q[m, 0] = q[m, 0] - q[m, 0].min() + gap + w + s.lo[0]; s.uv = (q - s.lo) / s.size                                   # metres = atlas * size
    @property
    def metres(s): return s.uv * s.size


def tangent(low_n, hi_n, T, B, tri_of):                                    # the turn from the light mesh's normal to the real one, as slopes along the cloth
    n = low_n / np.maximum(np.linalg.norm(low_n, axis=-1, keepdims=True), 1e-9); h = hi_n / np.maximum(np.linalg.norm(hi_n, axis=-1, keepdims=True), 1e-9); c = np.maximum((n * h).sum(-1, keepdims=True), .25); d = h / c - n; d -= (d * n).sum(-1, keepdims=True) * n; t = T[tri_of]; b = B[tri_of]; t = t - (t * n).sum(-1, keepdims=True) * n; b = b - (b * n).sum(-1, keepdims=True) * n; t = t / np.maximum(np.linalg.norm(t, axis=-1, keepdims=True), 1e-9); b = b / np.maximum(np.linalg.norm(b, axis=-1, keepdims=True), 1e-9)
    tt, tb, bb = (t * t).sum(-1), (t * b).sum(-1), (b * b).sum(-1); dt, db = (d * t).sum(-1), (d * b).sum(-1); det = np.maximum(tt * bb - tb * tb, 1e-9); return np.stack([(dt * bb - db * tb) / det, (db * tt - dt * tb) / det], -1)


@njit(cache=True)
def _which(p, tris, n):                                                            # which triangle covers each pixel
    out = np.full((n, n), -1, np.int32)
    for t in range(len(tris)):
        i, j, k = tris[t]; ax, ay, bx, by, cx, cy = p[i, 0], p[i, 1], p[j, 0], p[j, 1], p[k, 0], p[k, 1]; d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
        if abs(d) < 1e-12: continue
        for y in range(max(int(np.floor(min(ay, by, cy))), 0), min(int(np.ceil(max(ay, by, cy))), n - 1) + 1):
            for x in range(max(int(np.floor(min(ax, bx, cx))), 0), min(int(np.ceil(max(ax, bx, cx))), n - 1) + 1):
                u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d; v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d
                if u >= -1e-3 and v >= -1e-3 and u + v <= 1.001: out[y, x] = t
    return out


def weld(x, pairs):                                                                # sewn edges meet exactly
    p = np.arange(len(x))
    def root(i):
        while p[i] != i: i = p[i]
        return i
    for a, b in pairs: a, b = root(a), root(b); p[max(a, b)] = min(a, b)
    r = np.array([root(i) for i in range(len(x))]); s = np.zeros_like(x); c = np.zeros(len(x)); np.add.at(s, r, x); np.add.at(c, r, 1); return (s / np.maximum(c, 1)[:, None])[r], r


def smooth_normals(x, tris, same): f = np.cross(x[tris[:, 1]] - x[tris[:, 0]], x[tris[:, 2]] - x[tris[:, 0]]); n = np.zeros_like(x); [np.add.at(n, same[tris[:, k]], f) for k in range(3)]; n = n[same]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)


def bake(d, keep, n=2048, others=(), poses=(), seed=1, mud=.22, slope=2.0, collar=.055, crumple=8e-4):
    """d: what robe.py saved. Returns the light mesh (which points of the heavy one it keeps, its triangles, normals, texture places) and the textures: slopes x and y with openness, and wear, dirt, trim."""
    x, same = weld(d["x"].astype(float), d["pairs"]); tris = d["tris"]; N = smooth_normals(x, tris, same); out = np.sign((N * (x - x.mean(0)) * [1, 1, 0]).sum()); tris = tris if out > 0 else tris[:, ::-1]; N = N * out
    # the cloth shades itself from both sides; what counts is the outer one
    ao = openness(x, N, [(x, tris), *others]); at = Atlas(d["uv"].astype(float), d["part"]); low = lighter(x, N, tris, keep, [d[p] - d["base"] for p in poses]); Nl = smooth_normals(x, low, same); T, B = frame(x, at.metres, low)
    pl = Place(at.uv, tris, n, np.c_[at.metres, d["part"] * 5.0], x, N, ao, d["seam"], d["hem"], d["edge"], d["collar"]); M, X, Nh, ao, seam, hem, edge, col = pl.at; lo = Place(at.uv, low, n, Nl); m = pl.m & lo.m; which = _which(np.stack([at.uv[:, 0] * n - .5, (1 - at.uv[:, 1]) * n - .5], 1), low, n); m &= which >= 0; s = tangent(lo.at[0], Nh, T, B, np.maximum(which, 0)); s[~m] = 0
    N3 = lambda size, k, o=4: pl.fbm(size, seed * 31 + k, o); z = X[..., 2]
    # sewing: a groove where two pieces meet with the folded edge under it, a turned hem with its row of stitches, a band along the neck
    wob = (N3(.02, 1) - .5) * .003; h = -1.1e-3 * np.exp(-(seam / .0016) ** 2) + 7e-4 * step(.0125, .010, seam + wob) * step(.001, .004, seam); h += 6e-4 * step(.0265, .0235, hem + wob); run = (M[..., 0] + M[..., 1]) / .0062 % 1; st = np.exp(-((hem - .0225) / .0009) ** 2) * step(.25, .35, run) * step(.95, .85, run); h -= 5e-4 * st; band = step(collar + .0012, collar - .0012, col + wob * .4); h += 1.5e-3 * band - 9e-4 * np.exp(-((col - collar - .001) / .0014) ** 2)
    h += 9e-4 * (N3(.011, 2, 3) - .5) + 2.4e-4 * (N3((.004, .004, .004), 3, 2) - .5); rid = lambda s_, k: (1 - np.abs(2 * N3(s_, k, 3) - 1)) ** 5; much = .35 + 1.3 * step(.42, .66, N3(.16, 21)); h += crumple * much * (rid((.020, .060, .03), 22) + .8 * rid((.055, .020, .03), 23) - .5 * rid((.035, .035, .03), 24)); px = at.size / n; gy, gx = np.gradient(h); s[..., 0] += -gx / px[0] * m; s[..., 1] += gy / px[1] * m
    # wear: faded where it rubs, dark with damp and mud at the bottom, greasy at the neck and the cuffs, stains
    ridge = np.clip((ao - gaussian_filter(ao, 14)) * 3, -1, 1); fade = .50 + .22 * (N3(.25, 4) - .5) + .30 * (N3(.045, 5) - .5) + .10 * (N3(.006, 6, 2) - .5) + .10 * ridge + .16 * np.exp(-np.minimum(hem, edge) / .004) - .10 * np.exp(-(seam / .003) ** 2) - .14 * st + .06 * step(1.30, 1.42, z)
    low_z = z - z.min(); dirt = step(mud, .0, low_z + (N3(.05, 7) - .5) * mud * 1.1 + (N3(.012, 8, 3) - .5) * .05) * (.65 + .6 * N3(.02, 9)); splash = pl.cells(.028, seed * 31 + 10); dirt = np.maximum(dirt, .8 * step(.30, .16, splash[0]) * (splash[2] > .66) * step(mud * 3.0, mud * .6, low_z)); stain = .6 * N3(.13, 11) + .4 * N3(.03, 12); dirt = np.maximum(dirt, .34 * step(.54, .74, stain)); dirt = np.maximum(dirt, .5 * np.exp(-(col / .02) ** 2) * (.3 + N3(.02, 13)))
    f = lambda a: bleed(a.astype(np.float32), m, 10); T1 = np.stack([np.clip(s[..., 0] / slope * .5 + .5, 0, 1), np.clip(s[..., 1] / slope * .5 + .5, 0, 1), np.clip(ao, 0, 1)], -1); T2 = np.stack([np.clip(fade, 0, 1), np.clip(dirt, 0, 1), band], -1); used = np.unique(low); idx = np.full(len(x), -1); idx[used] = np.arange(len(used))
    return dict(keep=used, tris=idx[low], x=x[used], n=Nl[used], uv=at.uv[used], size=at.size, same=same, ao=openness is not None, detail=f(T1), wear=f(T2), high=(x, N, tris), pattern=d["uv"][used], part=d["part"][used], band=d["collar"][used])
