"""The slow inner loops of painting: values at every pixel of a texture, compiled."""
import numpy as np
from numba import njit, prange


@njit(inline="always")
def _h(i, j, k, s):
    n = (i * 374761393 + j * 668265263 + k * 1440662683 + s * 1274126177) & 0xffffffff; n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff; return ((n ^ (n >> 16)) & 0xffffff) / 16777215.0


@njit(inline="always")
def _n(x, y, z, s):
    i = int(np.floor(x)); j = int(np.floor(y)); k = int(np.floor(z)); u = x - i; v = y - j; w = z - k; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10); w = w * w * w * (w * (w * 6 - 15) + 10); r = 0.0
    for a in range(2):
        for b in range(2):
            for c in range(2): r += _h(i + a, j + b, k + c, s) * (u if a else 1 - u) * (v if b else 1 - v) * (w if c else 1 - w)
    return r


@njit(parallel=True, fastmath=True, cache=True)
def _fbm(p, m, sx, sy, sz, seed, n):
    out = np.zeros(p.shape[0], np.float32)
    for q in prange(p.shape[0]):
        if not m[q]: continue
        r = 0.0; t = 0.0; f = 1.0; a = 1.0
        for o in range(n): r += a * _n(p[q, 0] / sx * f, p[q, 1] / sy * f, p[q, 2] / sz * f, seed + 17 * o); t += a; f *= 2.03; a *= .5
        out[q] = r / t
    return out


@njit(parallel=True, fastmath=True, cache=True)
def _cells(p, m, sx, sy, sz, seed):
    a = np.zeros(p.shape[0], np.float32); b = np.zeros(p.shape[0], np.float32); d = np.zeros(p.shape[0], np.float32)
    for q in prange(p.shape[0]):
        if not m[q]: continue
        x = p[q, 0] / sx; y = p[q, 1] / sy; z = p[q, 2] / sz; i = int(np.floor(x)); j = int(np.floor(y)); k = int(np.floor(z)); d1 = 9.0; d2 = 9.0; who = 0.0
        for u in range(-1, 2):
            for v in range(-1, 2):
                for w in range(-1, 2):
                    e = (i + u + _h(i + u, j + v, k + w, seed) - x) ** 2 + (j + v + _h(i + u, j + v, k + w, seed + 7) - y) ** 2 + (k + w + _h(i + u, j + v, k + w, seed + 14) - z) ** 2
                    if e < d1: d2 = d1; d1 = e; who = _h(i + u, j + v, k + w, seed + 21)
                    elif e < d2: d2 = e
        a[q] = np.sqrt(d1); b[q] = np.sqrt(d2); d[q] = who
    return a, b, d


@njit(cache=True)
def _raster(p, tris, A, out, mask):
    n = out.shape[0]; w_ = out.shape[1]
    for t in range(tris.shape[0]):
        i, j, k = tris[t]; ax, ay, bx, by, cx, cy = p[i, 0], p[i, 1], p[j, 0], p[j, 1], p[k, 0], p[k, 1]; d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
        if abs(d) < 1e-12: continue
        for y in range(max(int(np.floor(min(ay, by, cy))), 0), min(int(np.ceil(max(ay, by, cy))), n - 1) + 1):
            for x in range(max(int(np.floor(min(ax, bx, cx))), 0), min(int(np.ceil(max(ax, bx, cx))), w_ - 1) + 1):
                u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d; v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d; w = 1 - u - v
                if u < -1e-3 or v < -1e-3 or w < -1e-3: continue
                mask[y, x] = True
                for c in range(A.shape[1]): out[y, x, c] = u * A[i, c] + v * A[j, c] + w * A[k, c]


def three(s): return (float(s),) * 3 if np.ndim(s) == 0 else tuple(map(float, s))


class Place:
    """The pixels of one texture that lie on a surface: patterns are functions of the place on the body, so nothing has a seam."""
    def __init__(self, uv, tris, n, *attrs):                                       # n: size or (rows, columns)
        rows, cols = (n, n) if np.ndim(n) == 0 else n; A = np.concatenate([np.asarray(a, np.float32).reshape(len(uv), -1) for a in attrs], 1); self.m = np.zeros((rows, cols), bool); out = np.zeros((rows, cols, A.shape[1]), np.float32)
        _raster(np.stack([uv[:, 0] * cols - .5, (1 - uv[:, 1]) * rows - .5], 1).astype(np.float64), np.asarray(tris, np.int64), A, out, self.m); self.at = []; i = 0
        for a in attrs: k = int(np.prod(np.shape(a)[1:])) if np.ndim(a) > 1 else 1; self.at.append(out[..., i:i + k] if np.ndim(a) > 1 else out[..., i]); i += k
        self.P = self.at[0]; self._m = self.m.ravel()

    def fbm(self, size, seed=0, n=4, P=None): return _fbm(np.ascontiguousarray((self.P if P is None else P).reshape(-1, 3)), self._m, *three(size), seed, n).reshape(self.m.shape)
    def cells(self, size, seed=0, P=None): return [x.reshape(self.m.shape) for x in _cells(np.ascontiguousarray((self.P if P is None else P).reshape(-1, 3)), self._m, *three(size), seed)]
