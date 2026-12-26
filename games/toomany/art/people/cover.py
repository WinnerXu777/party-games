"""What everybody wears over the head at night, so that nobody can be told from anybody: a dark hood, a square of coloured cloth hanging over the face, and the band that holds both.
Cut flat and left to fall like the robe (tailor.py). build.py puts it on the friend. Metres, z up, the face looks towards -y."""
import numpy as np
from scipy.spatial import cKDTree

from fast import _fbm
from tailor import Cloth, normals, piece

BROW, MID = .050, .066                                                             # how high above the eyes the band sits; the middle of the head behind the eyes


def _bez(*p, n=12): t = np.linspace(0, 1, n)[:, None]; k = len(p) - 1; from math import comb; return sum(comb(k, i) * (1 - t) ** (k - i) * t ** i * np.array(q, float) for i, q in enumerate(p))


def _worn(q, seed, k=.03): return 1 + k * (_fbm(np.c_[q, 0 * q[:, 0]].astype(np.float32), np.ones(len(q), bool), .06, .06, 1, seed, 3) - .5)


def ring(at, z, tilt=.10): return lambda x: x[:, 2] - (at[2] + z - tilt * (x[:, 1] - at[1]))      # how far a point is above the band: it sits lower at the back of the head


def hood(solid, at, h=.0075, seed=1):
    """solid: points and outward directions of head, neck and shoulders. Two sides, sewn over the crown and down the back."""
    e = dict(front=_bez((-.012, -.215), (-.016, -.10), (.004, -.02), (-.056, .052)), top=_bez((-.056, .052), (-.036, .126), (.120, .186), (.206, .055)), back=_bez((.206, .055), (.226, -.04), (.150, -.10), (.180, -.205)), foot=[(.180, -.205), (-.012, -.215)]); q, t, w = piece(e, h, seed); n = len(q); part = np.repeat([0, 1], n); uv = np.concatenate([q, q * [-1, 1]]); tr = np.concatenate([t[:, ::-1], t + n]); seams = [np.stack([w[k], w[k] + n], 1) for k in ("top", "back")]; s = np.where(part == 0, 1, -1)      # drawn as the head is seen from the side
    x = np.stack([s * .112, at[1] + np.abs(uv[:, 0]) * np.where(np.abs(uv[:, 0]) == uv[:, 0] * np.where(part == 0, 1, -1), 1, -1), at[2] + uv[:, 1]], 1); rim = np.tile(cKDTree(q[w["front"]]).query(q)[0], 2) < .012; c = Cloth(x, uv, tr, part, weight=.24, bend=2.0e-5, stiff=1 + 3 * rim, seams=seams, size=_worn(uv, seed)); pts, nor = solid; high = ring(at, BROW)
    r0 = pts[np.abs(high(pts)) < .010]; a0 = np.arctan2(r0[:, 0], -(r0[:, 1] - at[1] - MID)); d0 = np.hypot(r0[:, 0], r0[:, 1] - at[1] - MID); A = np.linspace(-np.pi, np.pi, 73); lim = np.array([d0[np.abs((a0 - a + np.pi) % (2 * np.pi) - np.pi) < .12].max() for a in A]) + .0055
    tip = np.array([w["top"][0], w["top"][0] + n, w["top"][1], w["top"][1] + n]); f0 = pts[(np.abs(high(pts)) < .010) & (np.abs(pts[:, 0]) < .012) & (pts[:, 1] < at[1] + MID)].min(0); goal = np.array([[0, f0[1] - .005, at[2] + BROW - .10 * (f0[1] - at[1])]] * 2 + [[0, f0[1] - .003, at[2] + BROW - .10 * (f0[1] - at[1]) + .0075]] * 2)
    neck = lambda p: p[:, 2] - (at[2] - .150 + .25 * (p[:, 1] - at[1] - .10))
    def hold(c, t_, dt):                                                           # the band round the brow and a cord round the neck, drawn tight one after the other
        k = min(1, t_ / .25); d = goal - c.x[tip]; c.x[tip] += d * (1 - np.exp(-dt / .02)) * k                       # the seam starts at the middle of the brow
        for f, wide, t0, lim_ in ((high, .013, .25, None), (neck, .010, 1.3, .080)):
            k = min(1, max(0, (t_ - t0) / .6))
            if k <= 0: continue
            m = np.abs(f(c.x)) < wide; p = c.x[m]; cy = at[1] + (MID if lim_ is None else .082); a = np.arctan2(p[:, 0], -(p[:, 1] - cy)); r = np.hypot(p[:, 0], p[:, 1] - cy); L = np.interp(a, A, lim) if lim_ is None else lim_; L = L + .08 * (1 - k); g = np.maximum(r / L, 1); p[:, 0] /= g; p[:, 1] = cy + (p[:, 1] - cy) / g; p[:, 2] = p[:, 2] * (1 - k) + c.p[m, 2] * k; c.x[m] = p
            if k == 1 and lim_ is None: c.w[m] = 0                                 # from here on the band holds what lies under it
    go = dict(dt=1 / 2000, own=.0062, thick=.0040, extra=hold); c.run(.9, lambda s_: solid, stitch=lambda s_: .25 * max(0, 1 - s_ / .5), drag=5.0, g=.4, **go); c.run(1.7, lambda s_: solid, drag=3.0, t0=.9, **go);      # sewn together before it can fall
    c.run(.4, lambda s_: solid, drag=14.0, t0=2.6, **go); p_ = np.concatenate(seams); c.x[p_[:, 0]] = c.x[p_[:, 1]] = (c.x[p_[:, 0]] + c.x[p_[:, 1]]) / 2; return dict(x=c.x, n=normals(c.x, tr), uv=uv, t=tr, part=part, pairs=np.concatenate(seams), rim=rim)


def brow(x, at, wide=.10):                                                         # the outline of everything worn so far at the height of the band: angle -> distance
    r = x[np.abs(ring(at, BROW)(x)) < .009]; a = np.arctan2(r[:, 0], -(r[:, 1] - at[1] - MID)); d = np.hypot(r[:, 0], r[:, 1] - at[1] - MID); A = np.linspace(-np.pi, np.pi, 145); L = np.array([(lambda m: d[m].max() if m.any() else np.nan)(np.abs((a - q + np.pi) % (2 * np.pi) - np.pi) < wide) for q in A]); ok = ~np.isnan(L); L = np.interp(A, A[ok], L[ok])
    for _ in range(8): L[1:-1] = .5 * L[1:-1] + .25 * (L[2:] + L[:-2]); L[0] = L[-1] = (L[1] + L[-2]) / 2
    return A, L


def along(A, L, at, s, z, out=0.0):                                                # a point s metres round the head from the middle of the brow, z above the band
    X = np.stack([L * np.sin(A), -L * np.cos(A)], 1); e = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(X, axis=0), axis=1))]); e -= np.interp(0, A, e); a = np.interp(s, e, A); r = np.interp(a, A, L) + out; y = at[1] + MID - r * np.cos(a); return np.stack([r * np.sin(a), y, at[2] + BROW - .10 * (y - at[1]) + z], -1), a


def outline(x, face, at, top=.07, low=-.62, step=.005, m=180):
    """One closed skin round everything a hanging cloth can touch: at every height the string that would be drawn round it. The edges of the hood no longer catch the cloth. In front it follows the face (points) itself, so that brow, nose and chin press through."""
    from scipy.ndimage import gaussian_filter
    from scipy.spatial import ConvexHull
    zs = np.arange(low, top, step); a = np.linspace(-np.pi, np.pi, m, endpoint=False); D = np.stack([np.sin(a), -np.cos(a)], 1); R = np.zeros((len(zs), m)); q = x - at - [0, MID, 0]
    for i, z in enumerate(zs): k = q[np.abs(q[:, 2] - z) < step * 1.1][:, :2]; e = ConvexHull(k).equations; c = D @ e[:, :2].T; R[i] = np.where(c > 1e-6, -e[:, 2] / np.maximum(c, 1e-6), 9).min(1)
    f = face - at - [0, MID, 0]; fa = np.arctan2(f[:, 0], -f[:, 1]); fr = np.hypot(f[:, 0], f[:, 1]); own = R.copy()
    for i, z in enumerate(zs):
        k = np.abs(f[:, 2] - z) < step * 1.1
        if k.sum() > 40 and z > -.115: d = np.abs((a[:, None] - fa[k] + np.pi) % (2 * np.pi) - np.pi); r = np.where(d < .06, fr[k], 0).max(1); own[i] = np.where(r > 0, r, R[i])
    w = np.clip((.84 - np.abs(a)) / .34, 0, 1); R = R + (np.minimum(own, R) - R) * w * w * (3 - 2 * w); low_ = np.flatnonzero(zs < -.085)
    for j in range(m):                                                             # and between chin and chest nothing pulls it in
        up = []
        for i in low_:
            while len(up) > 1 and (R[up[-1], j] - R[up[-2], j]) * (i - up[-2]) <= (R[i, j] - R[up[-2], j]) * (up[-1] - up[-2]): up.pop()
            up.append(i)
        R[low_, j] = np.interp(low_, up, R[up, j])
    R = gaussian_filter(R, (1.0, .7), mode=("nearest", "wrap")); X = np.stack([R * np.sin(a), -R * np.cos(a), np.repeat(zs[:, None], m, 1)], -1) + at + [0, MID, 0]; t = np.array([r for j in range(len(zs) - 1) for i in range(m) for r in ((j * m + i, j * m + (i + 1) % m, (j + 1) * m + (i + 1) % m), (j * m + i, (j + 1) * m + (i + 1) % m, (j + 1) * m + i))]); X = X.reshape(-1, 3); n = normals(X, t); return X, n * np.sign((n * (X - at - [0, MID, 0]))[:, :2].sum()), (zs, a, R)


def _linen(x, q, t, hem, seed): return Cloth(x, q, t, weight=.17, bend=5e-6, stiff=1 + 4 * hem, shear=.02, size=_worn(q, seed, .045) + .030 * (_fbm(np.c_[q[:, 0] * 2.2, q[:, 1] * .8, 0 * q[:, 0]].astype(np.float32), np.ones(len(q), bool), .030, .030, 1, seed + 3, 3) - .5))


def square(solid, at, A, L, wide=.290, long=.375, foot=.320, h=.0060, seed=2):
    """The coloured cloth: its upper edge lies under the band, the rest hangs. Pleats at the temples give it room for the face."""
    e = dict(top=[(-wide / 2, 0), (wide / 2, 0)], right=[(wide / 2, 0), (foot / 2, -long)], foot=[(foot / 2, -long), (-foot / 2, -long)], left=[(-foot / 2, -long), (-wide / 2, 0)]); q, t, w = piece(e, h, seed); s = q[:, 0] * .72 * np.interp(-q[:, 1], [0, long], [1, wide / foot]); pl = .0042 * (1 - np.cos((np.abs(q[:, 0]) - .022) / .029 * 2 * np.pi)) * (np.abs(q[:, 0]) > .022) * (np.abs(q[:, 0]) < .138); x, a = along(A, L, at, s, .010, .0040); go = np.clip((-q[:, 1] - .024) / .10, 0, 1); flat = np.stack([q[:, 0], np.full(len(q), at[1] - .075), x[:, 2]], 1); x = x + np.stack([np.sin(a), -np.cos(a), 0 * a], 1) * (pl + .012 * go)[:, None]; x += (flat - x) * go[:, None]; x[:, 2] += q[:, 1]
    edge = np.minimum(np.abs(q[:, 1] + long), np.abs(np.abs(q[:, 0]) - np.interp(-q[:, 1], [0, long], [wide / 2, foot / 2]))); hem = edge < .012; c = _linen(x, q, t, hem, seed); pin = q[:, 1] > -.027; c.w[pin] = 0; c.x[pin] = along(A, L, at, s[pin], .010 + q[pin, 1], .0040)[0] + np.stack([np.sin(a), -np.cos(a), 0 * a], 1)[pin] * pl[pin, None]; go = dict(dt=1 / 2200, own=.0042, thick=.0050); near = lambda c, r, z: np.exp(-((c.x[:, 0] / r) ** 2 + ((c.x[:, 2] - at[2] - z) / (r * 1.3)) ** 2))
    def air(k, mouth=0.0): return lambda c, t_, dt_: c.x.__setitem__((slice(None), 1), c.x[:, 1] + (1 - (c.w == 0)) * (k * near(c, .075, -.030) + mouth * near(c, .030, -.068)) * dt_ * dt_)
    c.run(1.6, lambda s_: solid, drag=2.5, extra=air(3.5), **go); c.run(.4, lambda s_: solid, drag=14.0, t0=1.6, extra=air(3.5), **go); x0 = c.x.copy(); c.run(.8, lambda s_: solid, drag=8.0, t0=2.0, extra=air(12.0, 45.0), **go)      # hanging still; and drawn in by a breath
    return dict(x=x0, n=normals(x0, t), uv=q, t=t, pin=pin, hem=edge, breath=c.x.copy())


KEYS = (.45, .75, .95, 1.10, 1.25, 1.38, 1.50, 1.62, 1.74, 1.86, 1.98, 2.10)        # seconds


def slip(c, solid, grid, at, seed=2):
    """The cloth comes loose and slides down over the face, slowly at first, one side ahead of the other; past the chin it falls. c: what square() made, resting. Returns its shape at every KEYS"""
    from scipy.interpolate import RegularGridInterpolator
    zs, a, R = grid; far = RegularGridInterpolator((zs, np.r_[a, np.pi]), np.concatenate([R, R[:, :1]], 1), bounds_error=False, fill_value=None); C_ = _linen(c["x"], c["uv"], c["t"], c["hem"] < .012, seed); pin = np.flatnonzero(c["pin"]); p = c["x"][pin] - at - [0, MID, 0]; pa = np.arctan2(p[:, 0], -p[:, 1]); off = np.hypot(p[:, 0], p[:, 1]) - far(np.c_[p[:, 2], pa]); C_.w[pin] = 0; own = 1 / C_.mass[pin]; free = np.zeros(len(pin), bool)
    def slide(q, t, dt):
        z = p[:, 2] - .185 * (t / 1.40) ** 2.3 * (1 + .22 * np.sin(pa)); go = (z < -.105) & ~free; q.w[pin[go]] = own[go]; free[go] = True; k = ~free; d = far(np.c_[z[k], pa[k]]) + np.maximum(off[k], .003); q.x[pin[k]] = np.stack([d * np.sin(pa[k]), -d * np.cos(pa[k]), z[k]], 1) + at + [0, MID, 0]
    at_, out = 0.0, []
    for k in KEYS: C_.run(k - at_, lambda s_: solid, t0=at_, dt=1 / 2200, own=.0042, thick=.0045, drag=1.2, extra=slide); at_ = k; out.append(C_.x.copy())
    return out


def band(x, at, wide=.031, m=160, n=9, seed=6):                                     # a strip of the same cloth, folded once, over everything
    A, L = brow(x, at, .05); s = np.linspace(-np.pi, np.pi, m, endpoint=False); v = np.linspace(-.5, .5, n); G = np.stack([np.tile(s * .1, (n, 1)), np.repeat(v[:, None] * wide, m, 1), 0 * np.zeros((n, m))], -1).astype(np.float32); f = _fbm(G.reshape(-1, 3), np.ones(m * n, bool), .05, .007, 1, seed, 3).reshape(n, m) - .5; r = np.interp(s, A, L)[None] + .0022 + .0016 * (1 - (2 * np.abs(v[:, None])) ** 4) + .0030 * f; y = at[1] + MID - r * np.cos(s); X = np.stack([r * np.sin(s), y, at[2] + BROW - .10 * (y - at[1]) + v[:, None] * wide * (1 + .12 * np.sin(s * 3 + 1))], -1).reshape(-1, 3)
    t = np.array([q for j in range(n - 1) for i in range(m) for q in ((j * m + i, j * m + (i + 1) % m, (j + 1) * m + (i + 1) % m), (j * m + i, (j + 1) * m + (i + 1) % m, (j + 1) * m + i))]); N = normals(X, t); g = np.sign((N * (X - at - [0, MID, BROW]))[:, :2].sum()); return dict(x=X, n=N * g, uv=np.stack([np.tile(s * .1, n), np.repeat(v * wide, m)], 1), t=t if g > 0 else t[:, ::-1], back=X[(n // 2) * m])
