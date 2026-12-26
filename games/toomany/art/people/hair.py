"""Loose hair: locks that start on the scalp, fall under their own weight, slide over the head, the shoulders and the robe, and are drawn as narrow bands with single hairs cut out of them."""
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import cKDTree

from tailor import normals


def scalp_points(v, P, t, n, rng, edge):
    """n roots spread evenly over the part of the head where edge(P) > 0"""
    T = P[t]; a = np.linalg.norm(np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]), axis=1); k = edge(T.mean(1)) > 0; f = np.flatnonzero(k); f = rng.choice(f, n * 6, p=a[f] / a[f].sum()); b = rng.dirichlet((1, 1, 1), len(f)); p = np.einsum("ij,ijk->ik", b, v[t[f]]); q = np.einsum("ij,ijk->ik", b, T[f]); keep = [0]; far = np.linalg.norm(p - p[0], axis=1)
    for _ in range(n - 1): i = int(np.argmax(far)); keep.append(i); far = np.minimum(far, np.linalg.norm(p - p[i], axis=1))
    return p[keep], q[keep]


def fall(roots, way, solid, long, rng, step=.012, lift=.004, weight=.30, wave=.0, keep=.86):
    """roots -> strands (n x m x 3). way: first direction of each; solid: points and outward directions of everything the hair lies on; lift: how far each lock stays off it; weight: how fast it gives in to gravity."""
    pts, nor = solid; tree = cKDTree(pts); n = len(roots); m = int(np.max(long) / step) + 1; X = np.empty((n, m, 3)); x = roots.copy(); d = way / np.linalg.norm(way, axis=1, keepdims=True); lift = np.broadcast_to(lift, n); ph = rng.uniform(0, 6.28, (n, 3)); fr = rng.uniform(18, 40, (n, 3)); st = np.asarray(long) / (m - 1); N = np.empty_like(X); g = np.array([0, 0, -1.0])
    for i in range(m):
        k, j = tree.query(x, k=4); w = 1 / (k + 1e-4); w /= w.sum(1, keepdims=True); q = (pts[j] * w[..., None]).sum(1); u = (nor[j] * w[..., None]).sum(1); u /= np.linalg.norm(u, axis=1, keepdims=True) + 1e-9; h = ((x - q) * u).sum(1); want = lift * min(1, .25 + i / 5); push = np.maximum(want - h, 0) * (k[:, 0] < .05); x = x + u * push[:, None]; X[:, i] = x; N[:, i] = u
        d = d * keep + g * weight * (1 - keep) / .14 * .5 + wave * np.sin(ph + fr * (i * st)[:, None]); near = np.clip(1 - (h - want) / .006, 0, 1)[:, None]; into = np.minimum((d * u).sum(1, keepdims=True), 0); d = d - u * into * near; d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; x = x + d * st[:, None]
    return X, N


def bands(X, N, wide, seg, tiles, rng, twist=.35, up=None):
    """Each strand becomes a band wide metres across with seg pieces; v runs from root (1) to tip (0) in one of the strips of the drawing."""
    n, m = X.shape[:2]; X = np.concatenate([X[:, :1], gaussian_filter1d(X, 1.8, axis=1, mode="nearest")[:, 1:]], 1); N = gaussian_filter1d(N, 1.8, axis=1, mode="nearest"); N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-9; T0 = np.gradient(X, axis=1); T0 /= np.linalg.norm(T0, axis=2, keepdims=True) + 1e-9
    bend = np.linalg.norm(np.gradient(T0, axis=1), axis=2); dens = np.cumsum(.05 + gaussian_filter1d(bend, 1.2, axis=1) + .10 * (np.arange(m) < m * .12), axis=1); dens = (dens - dens[:, :1]) / (dens[:, -1:] - dens[:, :1]); i = np.stack([np.interp(np.linspace(0, 1, seg + 1), q, np.arange(m)) for q in dens])      # the pieces are short where a lock bends, long where it hangs
    lo = np.minimum(i.astype(int), m - 2); fr = (i - lo)[..., None]; r = np.arange(n)[:, None]; at = lambda A: A[r, lo] * (1 - fr) + A[r, lo + 1] * fr; P = at(X); T = at(T0); T /= np.linalg.norm(T, axis=2, keepdims=True) + 1e-9; M = at(N); S = np.cross(T, M); S /= np.linalg.norm(S, axis=2, keepdims=True) + 1e-9; t = i / (m - 1); a = (rng.normal(0, twist, n)[:, None] + rng.normal(0, twist, n)[:, None] * t)[..., None]; S = S * np.cos(a) + np.cross(T, S) * np.sin(a); M = np.cross(S, T); w = (np.asarray(wide)[:, None] * np.interp(t, [0, .08, .7, 1], [.55, 1, .95, .45]))[..., None] / 2
    V = np.stack([P - S * w, P + S * w], 2).reshape(-1, 3); Nn = np.repeat(M, 2, axis=1).reshape(-1, 3); Tn = np.repeat(T, 2, axis=1).reshape(-1, 3); k = rng.integers(0, tiles, n); fl = rng.random(n) < .5; u0 = (k + .02) / tiles; u1 = (k + .98) / tiles; u0, u1 = np.where(fl, u1, u0), np.where(fl, u0, u1); uv = np.stack([np.stack([np.repeat(u0[:, None], seg + 1, 1), 1 - t], 2), np.stack([np.repeat(u1[:, None], seg + 1, 1), 1 - t], 2)], 2).reshape(-1, 2)
    b = (np.arange(n)[:, None] * (seg + 1) + np.arange(seg)[None]).ravel() * 2; tri = np.stack([b, b + 1, b + 3, b, b + 3, b + 2], 1).reshape(-1, 3); return V, Nn, Tn, uv, tri


def drawing(tiles=8, w=2048, h=1024, seed=1):
    """One strip per kind of lock, from thick to a few loose hairs. Red: how light each hair is, green: its number, blue: depth, alpha: where there is hair."""
    rng = np.random.default_rng(seed); k = 2; W, H = w // tiles, h; out = np.zeros((h, w, 4), np.uint8)
    for t in range(tiles):
        full = [1.0, .9, .8, .62, .45, .30, .18, .10][t % 8]; im = Image.new("RGBA", (W * k, H), (10, 0, 0, 0)); d = ImageDraw.Draw(im); n = int(150 * full) + 5; cl = rng.uniform(.10, .90, 5 + int(6 * full)); order = np.argsort(rng.random(n))
        for i in order:
            c = cl[rng.integers(len(cl))]; a = c + rng.normal(0, .11); b = c + rng.normal(0, .05 + .05 * (1 - full)); end = rng.uniform(.72, 1.0) if rng.random() < .75 else rng.uniform(.35, .8); s = np.linspace(0, end, 40); x = (a + (b - a) * s ** .8 + .018 * np.sin(s * rng.uniform(3, 9) + rng.uniform(0, 6))) ; x = np.clip(x, .03, .97) * W * k; y = s * H; z = i / n; col = (int(60 + 195 * rng.random() ** 1.2 * (.45 + .55 * z)), int(255 * rng.random()), int(255 * z), 255); ww = rng.uniform(1.1, 2.3) * k
            for q in range(39): d.line([(x[q], y[q]), (x[q + 1], y[q + 1])], fill=col, width=max(1, int(round(ww * (1 - .6 * s[q] / end)))))
        a = np.asarray(im, np.float32); a = a.reshape(H, W, k, 4); cov = a[..., 3:].mean(2); rgb = (a[..., :3] * a[..., 3:]).sum(2) / np.maximum(a[..., 3:].sum(2), 1); m = cov[..., 0] < 1; rgb[m] = (rgb[~m]).mean(0) if (~m).any() else 0; out[:, t * W:(t + 1) * W] = np.concatenate([rgb, cov], -1).clip(0, 255).astype(np.uint8)
    return out
