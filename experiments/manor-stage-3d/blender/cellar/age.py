"""Age for the cellar: what is squarer, damper and rougher than the house's own tools (family_house/wear.py) make it.

  timber    squared post or beam cut with an adze: flat uneven faces, worn corners, long open drying cracks
  foot      one timber in several tones: the lower end has drawn up water for years
  quilt     irregular stonework: how a wall or a floor is divided into stones of many sizes
  stone     one rough block with a broken outline and a bulging face
  lay       a whole wall of them, with openings, holes and warped courses
  remnant   what is left of a wall's plaster, two coats thick
  silt      mud washed up against a wall
  planks    boards side by side: no two alike, with gaps
"""
import math
import numpy as np
from family_house.wear import R, _fill, blotch, chunk, hewn, inside, wander
from opera_stage.kit import Geo, T, Rz, frame, revolve

PI = math.pi


def timber(w, d, L, cracks=3, wane=0.014, facet=0.0022, step=0.21, worn=0.0):
    """Squared timber centred on the origin, grain along Z. facet: how deep the adze bit. worn: how much is rubbed off the corners in the middle of its length."""
    n = max(3, int(L / step)); t = np.linspace(-L / 2, L / 2, n + 1); t[1:-1] += R.normal(0, step * 0.12, n - 1); m = len(t); s = t / L + 0.5
    faces = [(np.array([0, 1.0]), np.array([1.0, 0]), w / 2, d / 2), (np.array([-1.0, 0]), np.array([0, 1.0]), d / 2, w / 2), (np.array([0, -1.0]), np.array([-1.0, 0]), w / 2, d / 2), (np.array([1.0, 0]), np.array([0, -1.0]), d / 2, w / 2)]
    split = {}
    for k in R.permutation(4)[:min(cracks, 4)]: split[int(k)] = [(R.uniform(-0.45, 0.45), R.uniform(-0.15, 0.4), R.uniform(0.45, 1.0), R.uniform(0.6, 1.4))]
    if cracks > 4: split[0].append((R.uniform(0.5, 0.7), 0.1, 0.5, 0.7))
    pos, edge = [], []
    for k, (nr, al, half, out) in enumerate(faces):                                # clockwise, so every face runs from +half to -half along `al`
        c0, c1 = (np.clip(wane * (1 + wander(t, 1.1, 0.35)) * (1 + worn * np.exp(-((s - 0.45) / 0.22) ** 2)), 0.004, 0.40 * half) for _ in range(2)); q = [(half - c0, 0 * t, 1.0), (0.35 * half * np.ones(m), 0 * t, 0.0), (-0.35 * half * np.ones(m), 0 * t, 0.0), (-half + c1, 0 * t, 1.0)]
        for at, a0, ln, big in split.get(k, []):
            g = np.sin(np.clip((s - a0) / ln, 0, 1) * PI) ** 0.5; mid = at * half + wander(t, 0.007, 0.22); wd = 0.0004 + 0.0042 * g * big; q = [p for p in q if abs(float(np.mean(p[0])) - at * half) > 0.012] + [(mid + wd, 0 * t, 0.35), (mid, -0.0004 - 0.026 * g * big, 0.0), (mid - wd, 0 * t, 0.35)]
        for a, dep, e in sorted(q, key=lambda p: -float(np.mean(p[0]))): cut = facet * R.normal(0, 1, m) * (0.5 if e == 1.0 else 1.0); pos.append(al[None] * a[:, None] + nr[None] * (out + dep + cut - (0.0015 if e == 1.0 else 0))[:, None]); edge.append(np.full(m, e))
    P = np.stack(pos, 1); N = P.shape[1]; bow = np.stack([wander(t, 0.0045, 1.3), wander(t, 0.0045, 1.3)], 1) * np.sin(s * PI)[:, None]; P = P + bow[:, None]; Z = np.repeat(t[:, None], N, 1); v = np.dstack([P, Z]).reshape(-1, 3); i, j = np.meshgrid(np.arange(m - 1), np.arange(N), indexing="ij"); f = lambda a, b: (a * N + b % N).ravel()
    return Geo(v, np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1), g=[list(range(N)), [(m - 1) * N + k for k in range(N)][::-1]], edge=np.stack(edge, 1).ravel())


def foot(b, g, M, mats, heights, rnd):
    """Adds one timber in several materials. mats: from the bottom up; heights: where each gives way to the next, ragged."""
    z = g.v[g.q][:, :, 2].mean(1); col = np.unique(np.round(np.arctan2(g.v[g.q][:, :, 1].mean(1), g.v[g.q][:, :, 0].mean(1)) * 3).astype(int), return_inverse=True)[1]; z = z + R.uniform(-0.13, 0.13, col.max() + 1)[col]; k = np.searchsorted(np.array(heights), z)
    for i, m in enumerate(mats): b.add(Geo(g.v, g.q[k == i], g=[p for p in g.g if (g.v[p[0], 2] > 0) == (i > 0) and i in (0, len(mats) - 1)], pc=g.pc, edge=g.edge), m, M, rnd=rnd)


# ------------------------------------------------------------------ stone
def quilt(r, u0, u1, v0, v1, band=(0.30, 0.52), wide=(0.34, 0.88), split=0.6):
    """Rectangles (u0, u1, v0, v1) of very different sizes that fill an area: no course runs on for long."""
    out, v = [], v0
    while v < v1 - 1e-6:
        h = r.uniform(*band); h = v1 - v if v1 - v - h < band[0] * 0.6 else h; u = u0
        while u < u1 - 1e-6:
            w = r.uniform(*wide); w = u1 - u if u1 - u - w < wide[0] * 0.55 else w
            if h > band[0] * 1.05 and r.random() < split:
                k = v + h * r.uniform(0.34, 0.66)
                for a, c in ((v, k), (k, v + h)):
                    if w > 0.50 and r.random() < 0.55: m = u + w * r.uniform(0.3, 0.7); out += [(u, m, a, c), (m, u + w, a, c)]
                    else: out.append((u, u + w, a, c))
            else: out.append((u, u + w, v, v + h))
            u += w
        v += h
    return out


def without(q, holes, least=0.055):
    """What is left of rectangles when the openings are taken out."""
    for a, d, c, e in holes:
        nxt = []
        for u0, u1, v0, v1 in q:
            if u1 <= a or u0 >= d or v1 <= c or v0 >= e: nxt.append((u0, u1, v0, v1)); continue
            nxt += [(u0, u1, v0, c), (u0, u1, e, v1), (u0, a, max(v0, c), min(v1, e)), (d, u1, max(v0, c), min(v1, e))]
        q = [p for p in nxt if p[1] - p[0] > least and p[3] - p[2] > least]
    return q


def stone(r, corners, joint=0.012, bulge=0.012, deep=0.055, step=0.21, rag=0.0050, chip=0.4):
    """A block seen from +Z: corners counter-clockwise, face near z = 0. Returns (shape, middle)."""
    c = np.array(corners, float); mid = c.mean(0); c = c - mid; size = np.ptp(c, 0); q = []
    c = c * (1 - joint / np.maximum(size, 1e-6)) ; low = min(size)
    for i in range(4):
        a, p, n = c[i], c[i - 1], c[(i + 1) % 4]; s = r.uniform(0.012, 0.22 if r.random() < chip else 0.05, 2) * low; q += [a + (p - a) / max(np.linalg.norm(p - a), 1e-6) * s[0], a + (n - a) / max(np.linalg.norm(n - a), 1e-6) * s[1]]
    pts = []
    for a, d in zip(q, q[1:] + q[:1]): n = max(1, int(np.linalg.norm(d - a) / step)); k = a + (d - a) * np.arange(n)[:, None] / n; k[1:] += r.normal(0, rag, k[1:].shape); pts.append(k)
    p = np.vstack(pts); n = len(p); ins = np.minimum(r.uniform(0.008, 0.026, n), 0.2 * low)[:, None]; l = np.linalg.norm(p, axis=1, keepdims=True); p2 = p * (1 - ins / l); p3 = p * r.uniform(0.42, 0.66, n)[:, None]; z = lambda v: np.broadcast_to(v, n)[:, None]
    v = np.vstack([np.hstack([p, z(-deep)]), np.hstack([p, z(-r.uniform(0.006, 0.020, n) * min(1, bulge / 0.008))]), np.hstack([p2, z(r.normal(0, 0.0016, n) * min(1, bulge / 0.008))]), np.hstack([p3, z(bulge * (r.uniform(0.35, 1.0) + r.normal(0, 0.10, n)))]), [[0, 0, bulge * r.uniform(0.3, 1.0)]]]); i = np.arange(n); j = (i + 1) % n
    return Geo(v, np.vstack([np.stack([i + k * n, j + k * n, j + (k + 1) * n, i + (k + 1) * n], 1) for k in range(3)]), t=np.stack([i + 3 * n, j + 3 * n, np.full(n, 4 * n)], 1), edge=np.r_[np.zeros(n), np.ones(n), np.full(n, 0.25), np.zeros(n + 1)]), mid


def wall(side, at):
    """Frame of a wall: X runs along it as somebody sees it who stands in the room, Y up, Z out of the wall. Returns (frame, sign): u = sign * x or y."""
    f = dict(west=((0, 1, 0), (1, 0, 0), 1), east=((0, -1, 0), (-1, 0, 0), -1), north=((1, 0, 0), (0, -1, 0), 1), south=((-1, 0, 0), (0, 1, 0), -1))[side]; o = (at, 0, 0) if side in ("west", "east") else (0, at, 0); return frame(o, f[0], (0, 0, 1), f[1]), f[2]


def lay(b, r, M, sg, u0, u1, z0, z1, mat, holes=(), gone=(), warp=0.022, **k):
    """A wall of stones. holes: (u0, u1, z0, z1) in world numbers; gone: (u, z, radius u, radius z) where stones have fallen out; mat: function (u, z) -> material."""
    u0, u1 = sorted((sg * u0, sg * u1)); holes = [(*sorted((sg * a, sg * d)), c, e) for a, d, c, e in holes]; ph = r.uniform(0, 6.28, 4); n = 0
    def bend(u, z):
        near = min([1.0] + [math.hypot(max(a - u, 0, u - d), max(c - z, 0, z - e)) / 0.35 for a, d, c, e in holes]) * min(1, (u - u0) / 0.3, (u1 - u) / 0.3); return u + near * warp * 0.6 * math.sin(z * 4.1 + ph[2] + u), z + near * warp * (math.sin(u * 1.3 + ph[0]) + 0.6 * math.sin(u * 3.1 + ph[1] + z * 2))
    for a, d, c, e in without(quilt(r, u0, u1, z0, z1), holes):
        m = ((a + d) / 2, (c + e) / 2)
        if any(((m[0] - sg * x) / rx) ** 2 + ((m[1] - z) / rz) ** 2 < 1 for x, z, rx, rz in gone): n += 1; continue
        g, mid = stone(r, [bend(a, c), bend(d, c), bend(d, e), bend(a, e)], **k); b.add(g, mat(sg * m[0], m[1]), M, T(mid[0], mid[1], r.normal(0, 0.006) - (0.014 if r.random() < 0.12 else 0)), rnd=float(r.uniform(0.05, 0.95)))
    return n


def remnant(b, M, sg, spots, box, lime="cellar_plaster", mud="cellar_mud", seed=0):
    """Plaster that has not fallen yet. spots: (u, z, radius u, radius z) in world numbers; box: (u0, u1, z0, z1) of the wall."""
    r = np.random.default_rng(seed); u0, u1 = sorted((sg * box[0], sg * box[1])); lo, hi = np.array([u0, box[2]]), np.array([u1, box[3]])
    for u, z, ru, rz in spots:
        q = blotch(sg * u, z, ru, rz, max(30, int(60 * max(ru, rz))), 0.33, r); c = q.mean(0)
        for mat, k, top, low in ((mud, 1.0, 0.012, -0.012), (lime, 0.86, 0.022, 0.011)):
            p = c + (q - c) * k * (r.uniform(0.92, 1.04, len(q))[:, None] if k < 1 else 1); p = np.clip(p, lo, hi); p = p[np.r_[True, np.linalg.norm(np.diff(p, axis=0), axis=1) > 1e-4]]; ex = np.stack([r.uniform(p[:, 0].min(), p[:, 0].max(), int(26 * ru * rz) + 6), r.uniform(p[:, 1].min(), p[:, 1].max(), int(26 * ru * rz) + 6)], 1)
            v, f = _fill(p, [], ex); y = top + 0.0045 * np.sin(v[:, 0] * 3.1 + 1) * np.sin(v[:, 1] * 4.3) + r.normal(0, 0.0012, len(v)); P = np.column_stack([v, y]); a = P[f]; f = np.where((np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0])[:, 2] < 0)[:, None], f[:, ::-1], f); b.add(Geo(P, t=f), mat, M, rnd=0.5)
            n = len(p); i = np.arange(n); j = (i + 1) % n; o = c + (p - c) * 1.006; b.add(Geo(np.vstack([np.column_stack([o, np.full(n, low)]), np.column_stack([p, top + 0.0045 * np.sin(p[:, 0] * 3.1 + 1) * np.sin(p[:, 1] * 4.3)])]), np.stack([i, j, j + n, i + n], 1), edge=np.r_[np.zeros(n), np.ones(n)]), mat, M, rnd=0.5)


# ------------------------------------------------------------------ what lies about
def silt(L, wide=0.13, high=0.035, step=0.14, seed=0):
    """Mud against a wall: from the origin along +X, out towards -Y. Its thin edge dips below the floor, so the shore follows the uneven stones."""
    r = np.random.default_rng(seed); n = max(3, int(L / step)); x = np.linspace(0, L, n + 1); end = np.sin(np.clip(np.linspace(0, 1, n + 1), 0.02, 0.98) * PI) ** 0.4; w = np.clip(wide * (0.8 + wander(x, 0.9, 0.35, r)), 0.03, 3 * wide) * end; h = np.clip(high * (0.8 + wander(x, 0.8, 0.25, r)), 0.006, 3 * high) * end; s = np.array([0, 0.3, 0.65, 1.0]); q = np.array([1.0, 0.62, 0.22, 0.0])
    v = np.stack([np.repeat(x[:, None], 4, 1) + r.normal(0, 0.012, (n + 1, 4)), -w[:, None] * s, h[:, None] * q * r.uniform(0.75, 1.2, (n + 1, 4)) - 0.010 * s], -1).reshape(-1, 3); i, j = np.meshgrid(np.arange(n), np.arange(3), indexing="ij"); f = lambda a, c: (a * 4 + c).ravel(); return Geo(v, np.stack([f(i, j + 1), f(i + 1, j + 1), f(i + 1, j), f(i, j)], 1))


def crumbs(b, r, M, n, spread, mats, size=(0.012, 0.045)):
    """A spill of broken stone and plaster, biggest in the middle. spread: along the wall (X of M) and away from it (+Y)."""
    for _ in range(n):
        a, d = r.uniform(0, 2 * PI), abs(r.normal(0, 0.62)); s = r.uniform(*size) * (1.25 - 0.5 * min(d, 1.2)); b.add(chunk(s, seg=6, rings=3, flat=r.uniform(0.45, 0.8)), mats[int(r.integers(len(mats)))], M, T(spread[0] * d * math.cos(a), spread[1] * (0.12 + d * abs(math.sin(a))), s * 0.22), Rz(r.uniform(0, 2 * PI)), rnd=float(r.random()))


def planks(b, mat, M, w, h, n, th, gap=0.004, ends=0.004, cracks=0.4, chips=1, tones=None):
    """Boards side by side in the XY plane of M, grain along Y, centred. Every one has its own width, thickness and tone."""
    k = R.uniform(0.82, 1.2, n); k = k / k.sum() * w; x = -w / 2
    for i, q in enumerate(k):
        g = hewn(q - gap, h - abs(R.normal(0, ends)), th * R.uniform(0.86, 1.0), min(0.006, th * 0.3), 0.0011, 0.0016, cup=R.normal(0, 0.0014), step=0.34, chips=chips, checks=int(R.random() < cracks), grain="y"); b.add(g, tones[i % len(tones)] if tones else mat, M, T(x + q / 2, R.normal(0, ends * 0.5), R.normal(0, 0.0012)), rnd=float(R.uniform(0.05, 0.95))); x += q


def nail(b, mat, M, r=0.008): b.add(revolve([(r, 0.0), (r * 0.8, r * 0.45), (0.0, r * 0.65)], 6), mat, M, rnd=0.5)
