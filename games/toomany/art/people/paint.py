"""Painting on a mesh: every pixel of a texture knows where on the body it lies, so colours and fine relief are functions of the place and have no seams."""
import numpy as np
from PIL import Image


def raster(uv, tris, n, *attrs):
    """uv: V x 2, tris: T x 3. Returns the mask and, for each attribute (V x k), its value at every pixel of an n x n texture (row 0 is the top, v = 1)."""
    A = np.concatenate([np.asarray(a, np.float32).reshape(len(uv), -1) for a in attrs], 1); out = np.zeros((n, n, A.shape[1]), np.float32); mask = np.zeros((n, n), bool)
    p = np.stack([uv[:, 0] * n - .5, (1 - uv[:, 1]) * n - .5], 1)
    for t in np.asarray(tris):
        a, b, c = p[t]; x0, y0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int); x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, n - 1), min(y1, n - 1)
        if x1 < x0 or y1 < y0: continue
        d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(d) < 1e-12: continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); u = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / d; v = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / d; w = 1 - u - v
        k = (u >= -1e-3) & (v >= -1e-3) & (w >= -1e-3)
        if k.any(): out[Y[k], X[k]] = u[k][:, None] * A[t[0]] + v[k][:, None] * A[t[1]] + w[k][:, None] * A[t[2]]; mask[Y[k], X[k]] = True
    res = []; i = 0
    for a in attrs: k = int(np.prod(np.shape(a)[1:])) if np.ndim(a) > 1 else 1; res.append(out[..., i:i + k] if np.ndim(a) > 1 else out[..., i]); i += k
    return (mask, *res)


def bleed(img, mask, n=12):                                                       # carry the colours a little past the edge of every island, for the smaller copies of the texture
    img = img.copy(); m = mask.copy()
    for _ in range(n):
        s = np.zeros_like(img); c = np.zeros(m.shape, np.float32)
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            r = np.roll(m, (dy, dx), (0, 1)); c += r; s += np.roll(img, (dy, dx), (0, 1)) * (r[..., None] if img.ndim == 3 else r)
        k = ~m & (c > 0); img[k] = s[k] / (c[k][:, None] if img.ndim == 3 else c[k]); m |= k
    if (~m).any(): img[~m] = img[mask].mean(0)
    return img


def _h(i, j, k, s):
    n = (i * 374761393 + j * 668265263 + k * 2147483647 + s * 1274126177) & 0xffffffff; n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff; return ((n ^ (n >> 16)) & 0xffffff).astype(np.float32) / 16777215.0


def noise(p, size, seed=0):                                                       # smooth random values 0..1 with blobs of about `size` metres; size may be a triple for streaks
    q = p / np.asarray(size, np.float32); i = np.floor(q).astype(np.int64); f = (q - i).astype(np.float32); f = f * f * (3 - 2 * f); r = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): r = r + _h(i[..., 0] + a, i[..., 1] + b, i[..., 2] + c, seed) * (f[..., 0] if a else 1 - f[..., 0]) * (f[..., 1] if b else 1 - f[..., 1]) * (f[..., 2] if c else 1 - f[..., 2])
    return r


def fbm(p, size, seed=0, n=4):
    r = 0; t = 0; s = np.asarray(size, np.float32)
    for o in range(n): r = r + noise(p, s / 2 ** o, seed + o * 17) * 0.5 ** o; t += 0.5 ** o
    return r / t


def cells(p, size, seed=0):                                                       # distance to the nearest and second nearest of scattered points, in units of size: pores, cracks
    q = p / size; i = np.floor(q).astype(np.int64); d1 = np.full(p.shape[:-1], 9.0, np.float32); d2 = d1.copy()
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            for c in (-1, 0, 1):
                g = [i[..., 0] + a, i[..., 1] + b, i[..., 2] + c]; d = sum((g[k] + _h(*g, seed + 7 * k) - q[..., k]) ** 2 for k in range(3)).astype(np.float32); d2 = np.where(d < d1, d1, np.minimum(d2, d)); d1 = np.minimum(d1, d)
    return np.sqrt(d1), np.sqrt(d2)


def step(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def over(base, col, k): k = np.clip(k, 0, 1)[..., None]; return base * (1 - k) + np.asarray(col, np.float32) * k
def lin(c): c = np.asarray(c, np.float32) / 255; return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4).astype(np.float32)
def srgb(c): c = np.clip(c, 0, 1); return np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
def hexc(h): return lin([int(h[i:i + 2], 16) for i in (1, 3, 5)])


def relief(h, P, mask):
    """Height in metres over the surface -> tangent space normals (x along u, y along v)."""
    def along(axis, sign):
        d = (np.roll(P, -1, axis) - np.roll(P, 1, axis)); l = np.linalg.norm(d, axis=-1); g = (np.roll(h, -1, axis) - np.roll(h, 1, axis)) * sign; ok = mask & np.roll(mask, 1, axis) & np.roll(mask, -1, axis) & (l > 1e-7) & (l < .02); return np.where(ok, g / np.maximum(l, 1e-7), 0)
    n = np.stack([-along(1, 1), -along(0, -1), np.ones_like(h)], -1); return n / np.linalg.norm(n, axis=-1, keepdims=True)


def save(path, img, color=False, **kw): Image.fromarray((np.clip(srgb(img) if color else img, 0, 1) * 255 + .5).astype(np.uint8)).save(path, **kw)
