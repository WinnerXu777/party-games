"""Shared furniture of the family house. The rooms import these functions and never copy them:

    from family_house import furniture as F
    b = Builder("master_furniture")                                # what cannot move ends up in this object
    F.canopy_bed(b, "master.bed", T(4.80, 3.30, 0) @ Rz(-PI / 2), cloth="curtain_plain", quilt="quilt_green")
    b.build(coll)

Every function takes the builder, the name of the thing (room.thing), and a frame M: its origin lies on the floor under the middle of the thing (or on the mattress for bedding), +X runs along the thing,
and the thing looks along -Y, so its back belongs to a wall at +Y. What moves becomes a part of its own (kit.Builder.part) and carries everything export.py and objects.py want to know. A thing that has
several shapes (a curtain, a quilt, a pillow) is several parts of which one is shown: `shown` names the state, `hidden` is set on those that are not there at the start.

Colours are arguments: every wood, cloth and quilt in live/materials.json fits. Measures are arguments too, but the hinges and hiding places follow them."""
import math
import numpy as np
from opera_stage import architecture as OA, kit
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, around, ball, extrude, join, rbox, revolve, room_in, sheet, tube, turn_about
from .shell import RING, bar, brace, lattice
from .wear import hewn

PI = math.pi
r4 = lambda v: [round(float(q), 4) for q in v]


def pose(M=None, axis=(0, 0, 1), angle=0.0, move=(0, 0, 0)):
    """One position for `poses` of a part that has more than two: b.part(id, state="pose", poses={"0": pose(), "1": pose(M, (1, 0, 0), 0.18), "2": pose(M, (1, 0, 0), -0.18)}, start="0", values={...}).
    It turns about the part's pivot (give `pivot=[x, y, z]`, otherwise the middle of its foot), then moves; axis and move are in the frame M. "0" is how the thing is built, and how the night should begin: live.js does not bring a part into another pose by itself."""
    R = np.eye(3) if M is None else M[:3, :3]; a = R @ np.array(axis, float); a = a / np.linalg.norm(a) * math.sin(angle / 2); return dict(quat=[*r4(a), round(math.cos(angle / 2), 5)], move=r4(R @ np.array(move, float)))


# ------------------------------------------------------------------ cloth
def creases(seed, n=7, size=0.5):
    """Folds that run in a few directions across a cloth: a function of two positions in metres, between about -1 and 1, with sharp crests like real creases."""
    r = np.random.default_rng(seed); a = r.uniform(0, PI, n); k = 2 * PI / (size * r.uniform(0.45, 1.6, n)); p = r.uniform(0, 6.28, n); w = r.uniform(0.4, 1.0, n); w /= w.sum() * 0.55; q = r.uniform(0.6, 1.6, (n, 2))
    return lambda x, y: sum(w[i] * (0.62 - np.abs(np.sin((x * math.cos(a[i]) + y * math.sin(a[i])) * k[i] / 2 + p[i] + 0.8 * np.sin(q[i, 0] * 3 * y + q[i, 1] * 2 * x + p[i])))) for i in range(n))

def _grid(P, keep=None):
    """Points (nu, nv, 3) as a surface whose cloth pattern follows the points' own coordinates."""
    nu, nv = P.shape[0] - 1, P.shape[1] - 1; i, j = [q.ravel() for q in np.meshgrid(np.arange(nu), np.arange(nv), indexing="ij")]; f = lambda a, b: a * (nv + 1) + b; q = np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1); return Geo(P.reshape(-1, 3), q if keep is None else q[keep.ravel()])

def _steps(n, r=0.10):
    """0 to 1 with extra steps close to both ends, where a quilt bends down."""
    e = np.array([0, 0.10, 0.28, 0.55]) * r; return np.r_[e, np.linspace(r, 1 - r, n), 1 - e[::-1]]

def pad(x0, x1, path, H, seed, base=0.0, amp=0.008, nu=30, nv=18, soft=0.055, size=0.5):
    """A soft layer that lies on something: a quilt, a mattress. path: how it runs across, points (y, z) from the back to the front, so it can hang over an edge. x0, x1: where it ends to the left and to the right, numbers or functions of the
    way across (0 to 1). H: how thick. base: number or function (x, y) of what it lies on. Returns the points and the flat positions in the cloth."""
    p = np.asarray(path, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; W = s[-1]; v = _steps(nv, min(0.2, soft * 1.6 / W)); y, z = np.interp(v * W, s, p[:, 0]), np.interp(v * W, s, p[:, 1]); d = np.gradient(np.stack([y, z], 1), axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); n = np.stack([-d[:, 1], d[:, 0]], 1) * (1 if d[0, 0] > 0 else -1); n *= np.where(n[:, 1:] < -0.01, -1, 1)
    a, c = (q(v) if callable(q) else np.full(len(v), float(q)) for q in (x0, x1)); u = _steps(nu, min(0.2, soft * 1.6 / abs(np.mean(c - a)))); X = a + (c - a) * u[:, None]; wide = np.abs(c - a); e = np.minimum(np.minimum(u, 1 - u)[:, None] * wide, np.minimum(v, 1 - v) * W); lift = H * np.clip(1 - (1 - np.clip(e / soft, 0, 1)) ** 2.2, 0, 1) ** 0.5
    f = creases(seed, size=size); big = creases(seed + 1, 4, 1.4); w = np.clip(e / 0.05, 0, 1); lift = lift + w * (amp * f(X, v * W + 0 * X) + amp * 0.8 * big(X, v * W + 0 * X)); X = X + w * 0; b0 = base(X, y + 0 * X) if callable(base) else base
    P = np.stack([X, y + n[:, 0] * lift, z + n[:, 1] * lift + b0], -1); edge = 0.006 * f(X * 1.3 + 4, v * W + 0 * X); P[..., 0] += (1 - w) * edge; return P, np.stack([X, 0 * X, v * W + 0 * X], -1)

def laid(b, M, P, C, *cloth):
    """Adds a pad. cloth: (material, mask of faces) pairs, or one material."""
    for mat, keep in cloth if isinstance(cloth[0], tuple) else [(cloth[0], None)]:
        g = _grid(P, keep); g.pc = C.reshape(-1, 3)[:, [2, 1, 0]]; a = g.v[g.q[len(g.q) // 2]]; up = np.cross(a[1] - a[0], a[2] - a[0])[2] > 0
        if not up: g.q = g.q[:, ::-1]
        b.add(g, mat, M, rnd=0.5)


# ------------------------------------------------------------------ bedding
QUILT = {"spread": "spread out", "back": "thrown back", "rolled": "rolled up"}

def quilt(b, id, M, w=1.45, d=1.0, cloth="quilt_blue", lining="linen", start="spread", hang=0.16, shapes=("spread", "back", "rolled"), head=1, seed=1, name=("quilt", "被子"), on=None, thick=0.055):
    """A cotton quilt in up to three shapes: spread out, thrown back towards the foot, rolled up at the foot. M: middle of the place it covers, at the height of the mattress. w along the sleeper, d from the wall to the front edge of the
    bed; hang: how far it falls over that edge. head = 1: the sleeper's head is at +X."""
    M = M @ S(head, 1, 1) if head < 0 else M; more = dict(on=on) if on else {}; yb, yf = d / 2, -d / 2; path = [(yb, 0.0), (yf + 0.03, 0.0), (yf - 0.005, -0.010), (yf - 0.018, -0.040), (yf - 0.022, -hang)] if hang else [(yb, 0.0), (yf, 0.0)]
    for shape in shapes:
        b.part(f"{id}.{shape}", of=id, name=list(name), state="pose", can=["move", "mark"] if shape == "spread" else ["move"], sound="cloth", shown=[shape], values={k: QUILT[k] for k in shapes}, start=start, **(dict(hidden=True) if shape != start else {}), **more)
        if shape == "spread":
            r = np.random.default_rng(seed); q = r.uniform(-0.02, 0.02, 4); P, C = pad(lambda v: -w / 2 + q[0] + q[1] * v, lambda v: w / 2 + q[2] + q[3] * v, path, thick, seed, amp=0.019); band = np.repeat((C[:-1, :, 0].mean(1) > w / 2 - 0.22)[:, None], P.shape[1] - 1, 1); laid(b, M, P, C, (cloth, ~band), (lining, band))
        elif shape == "back":                                       # the lower half still lies there; the upper half is folded over it, lining up, and crumpled
            fold = lambda v: w * 0.10 + 0.20 * (v - 0.45) + 0.03 * np.sin(v * 7 + seed); end = lambda v: -w * 0.27 + 0.26 * (v - 0.3) + 0.04 * np.sin(v * 5 + 2 * seed)
            P, C = pad(-w / 2, lambda v: fold(v) - 0.05, path, thick * 0.9, seed + 3, amp=0.012); laid(b, M, P, C, cloth); path2 = [(yb - 0.01, 0.0), (yf + 0.03, 0.0), (yf - 0.030, -0.015), (yf - 0.055, -0.050), (yf - 0.060, -hang * 0.8)] if hang else [(yb - 0.02, 0.0), (yf + 0.03, 0.0)]
            P, C = pad(end, fold, path2, thick * 1.5, seed + 4, base=lambda X, Y: 0 * X, amp=0.026, nu=26, nv=20, soft=0.10, size=0.42); lift = thick * 0.95 * np.clip((fold(np.linspace(0, 1, P.shape[1])) - P[..., 0]) / 0.09, 0, 1); rim = np.clip(np.minimum(P[..., 1] - yf + 0.03, yb - P[..., 1]) / 0.05, 0, 1) ** 0.5; P[..., 2] += lift * rim * (P[..., 2] > -0.02); P[..., 1] -= lift * np.clip(-P[..., 2] / 0.02, 0, 1); laid(b, M, P, C, lining)
        else:                                                       # a roll tied with a band
            n = 3.1; t = np.linspace(0.12, 1, 40); a = t * n * 2 * PI; R = 0.145 * t; L = d * 0.80; c = np.stack([R * np.cos(a), R * np.sin(a)], 1); out = c / np.linalg.norm(c, axis=1, keepdims=True); f = creases(seed + 6, 5, 0.3)
            for sg, off, mat in ((1, 0.0, cloth), (-1, -0.026, lining)):
                q = c + out * off; ys = np.r_[-L / 2, -L / 2 + 0.02, np.linspace(-L / 2 + 0.08, L / 2 - 0.08, 7), L / 2 - 0.02, L / 2]; puff = np.interp(np.abs(ys), [0, L / 2 - 0.08, L / 2 - 0.02, L / 2], [0, 0, -0.004, -0.014]); P = np.stack([q[:, None, 0] + out[:, None, 0] * puff, ys + 0 * q[:, :1], q[:, None, 1] + out[:, None, 1] * puff], -1); P += (0.004 * f(P[..., 1], a[:, None] * 0.1))[..., None] * out[:, None, [0, 0, 1]] * [1, 0, 1]
                g = _grid(P); g.pc = np.stack([np.repeat(a * R.mean(), len(ys)), 0 * P[..., 0].ravel(), P[..., 1].ravel()], 1); g.q = g.q if sg > 0 else g.q[:, ::-1]; b.add(g, mat, M, T(-w / 2 + 0.17, 0.02, 0.146), rnd=0.5)
            from scipy.spatial import ConvexHull
            last = c[ConvexHull(c).vertices]; last = last * (1 + 0.004 / np.linalg.norm(last, axis=1, keepdims=True))
            for y in (-0.62, 0.62): b.add(tube(np.stack([last[:, 0], 0 * last[:, 0], last[:, 1]], 1), 0.006, 4, closed=True, squash=1.6), "linen_grey", M, T(-w / 2 + 0.17, 0.02 + y * L / 2, 0.146))
    b.part()

def picture(b, M, w, h, mat, at=(0.0, 0.0, 1.0, 1.0), curl=0.0, wave=0.002, back=None, seed=0):
    """A piece of paper or silk with a picture of the room's own on it (live/sheets.py). It looks along -Y with M in its middle; T(x, y, z) @ Rx(-PI / 2) lays it on a table, face up. mat: a material with "art": true. at: its place on the sheet, (left, bottom, right, top) from 0 to 1.
    curl: how far its two lower corners have come away from the wall, in metres. back: material of the other side; without it the picture shows through, mirrored. A picture the game changes is a part of its own: one part for each state, with `shown`."""
    r = np.random.default_rng(seed); p, q = r.uniform(0, 6, 2); n = lambda L: int(np.clip(L / 0.09, 2, 14)); u0, v0, u1, v1 = at
    y = lambda U, V: wave * np.sin(U * 5 + p) * np.sin(V * 4 + q) - curl * np.clip(1 - V * 2.2, 0, 1) ** 2 * (0.25 + 3 * (U - 0.5) ** 2)
    g = sheet(lambda U, V: ((U - 0.5) * w, y(U, V), (V - 0.5) * h), n(w), n(h)); g.uv = np.stack([u0 + g.uv[:, 0] * (u1 - u0), v0 + g.uv[:, 1] * (v1 - v0)], 1); b.add(g, mat, M, rnd=0.5)
    if back: g = sheet(lambda U, V: ((0.5 - U) * w, y(1 - U, V) + 0.0025, (V - 0.5) * h), n(w), n(h)); g.pc = g.v.copy(); g.uv = None; b.add(g, back, M, rnd=0.5)

def cushion(w, d, h, hollow=False, seed=0, n=22, seg=20, cap=0.075):
    """A stuffed bolster with flat sewn-on ends, lying along X on z = 0. hollow: a head has lain in it. Returns (the long part, the two ends)."""
    e = w * cap; x = np.r_[-w / 2, -w / 2, np.linspace(-w / 2 + e, w / 2 - e, n), w / 2, w / 2]; k = np.r_[0.0, 0.90, [0.985 + 0.05 * math.cos(q * PI / 2) for q in np.linspace(-1, 1, n)], 0.90, 0.0]; a = np.arange(seg) * 2 * PI / seg + PI / seg; c, s = np.cos(a), np.sin(a); sq = 0.42
    Y = np.sign(c) * np.abs(c) ** sq * d / 2 * k[:, None]; Z = np.sign(s) * np.abs(s) ** sq * h / 2 * k[:, None]; X = np.repeat(x[:, None], seg, 1); f = creases(seed, 6, 0.16); up = np.clip(Z / (h / 2), 0, 1); soft = np.clip((w / 2 - np.abs(X)) / (2 * e), 0, 1); Z += up * soft * 0.007 * f(X, Y); Y += 0.004 * soft * f(X * 1.3, Z * 2 + 1)
    if hollow: q = np.exp(-((X - 0.02) / (0.23 * w)) ** 2 - ((Y + 0.01) / (0.42 * d)) ** 2); t = np.arctan2((Y + 0.01) / d, (X - 0.02) / w); Z -= up * q * (0.50 * h + 0.010 * np.cos(t * 7)); Y *= 1 + 0.12 * np.exp(-((X - 0.02) / (0.28 * w)) ** 2); Z *= 0.97
    P = np.stack([X, Y, np.maximum(Z + h / 2 * 0.985, 0.0)], -1); m = len(x); i, j = [q.ravel() for q in np.meshgrid(np.arange(m - 1), np.arange(seg), indexing="ij")]; g = lambda u, v: u * seg + v % seg; Q = np.stack([g(i, j), g(i, j + 1), g(i + 1, j + 1), g(i + 1, j)], 1); v = P.reshape(-1, 3); pc = np.stack([v[:, 1], v[:, 2], v[:, 0]], 1); end = (i < 2) | (i >= m - 3)
    return kit.clean(Geo(v, Q[~end], pc=pc)), kit.clean(Geo(v, Q[end], pc=pc[:, [2, 1, 0]]))

def pillow(b, id, M, w=0.46, d=0.19, h=0.125, cloth="linen", ends="quilt_red", start="full", seed=0, name=("pillow", "枕头"), on=None):
    """Bolster-shaped pillow with sewn-on end pieces, plump or with the hollow of a head. M: under its middle, on the mattress; the sleeper's neck lies across it, so its long side is X of M."""
    for shape in ("full", "hollow"):
        b.part(f"{id}.{shape}", of=id, name=list(name), state="pose", can=["lift", "search"], sound="cloth", shown=[shape], values={"full": "plump", "hollow": "somebody has lain on it"}, start=start, holds=[room_in(M, (0, 0, 0.02), (w * 0.8, d * 0.8, 0.03))], **(dict(hidden=True) if shape != start else {}), **(dict(on=on) if on else {})); body, tips = cushion(w, d, h, shape == "hollow", seed); b.add(body, cloth, M, rnd=0.5); b.add(tips, ends, M, rnd=0.5)
    b.part()

def mattress(b, M, w, d, h=0.075, cloth="linen", seed=3, mat="mat_straw"):
    """A thin cotton mattress on a straw mat, flattened by years of the same sleeper. Returns the height of its top."""
    b.add(rbox(w, d, 0.016, 0.005, 1, "x"), mat, M, T(0, 0, 0.008)); P, C = pad(-w / 2 + 0.02, w / 2 - 0.02, [(d / 2 - 0.02, 0), (-d / 2 + 0.02, 0)], h - 0.016, seed, base=0.016, amp=0.005, nu=22, nv=12, soft=0.05); dip = 0.012 * np.exp(-(P[..., 0] / (0.36 * w)) ** 2 - (P[..., 1] / (0.30 * d)) ** 2); P[..., 2] -= dip; laid(b, M, P, C, cloth); return h - 0.004

def curtain(b, M, x0, x1, z0, z1, cloth, tied=None, seed=0, folds=7, nv=22):
    """One half of a bed curtain in the plane y = 0 of M: from the post at x0 to its free edge at x1, from the rail at z0 down to z1. tied: the height at which it is bound to the post."""
    r = np.random.default_rng(seed); W = abs(x1 - x0); sg = 1 if x1 > x0 else -1; nu = folds * 6; t = np.linspace(0, 1, nu + 1); s = np.linspace(0, 1, nv + 1); H = z0 - z1; ph = np.cumsum(np.r_[0, r.uniform(0.75, 1.25, nu)]); ph = ph / ph[-1] * folds * 2 * PI + r.uniform(0, 6); am = 0.75 + 0.25 * np.sin(np.linspace(0, 9, nu + 1) + seed)
    if tied: k = (z0 - tied) / H; up = np.clip(s / k, 0, 1); dn = np.clip((s - k) / (1 - k), 0, 1); w = np.where(s < k, 0.115 + (W - 0.115) * np.clip(1 - up ** 2.1, 0, 1) ** 0.75, 0.115 + 0.17 * (1 - np.exp(-4.5 * dn))); a = np.where(s < k, 0.026 + 0.022 * up, 0.048 - 0.006 * dn) * np.where(np.abs(s - k) < 0.03, 0.8, 1); lead = 0.035 * np.exp(-((s - k) / 0.12) ** 2)
    else: w = W * (1 + 0.012 * np.sin(s * 3 + seed)); a = 0.020 + 0.014 * s; lead = 0 * s
    a = a * np.interp(s, [0, 0.05], [0.35, 1.0])
    T_, S_ = np.meshgrid(t, s, indexing="ij"); f = creases(seed + 2, 5, 0.5); X = x0 + sg * (w * T_ + 0.004 * f(T_ * 2, S_ * 2)); Y = a * am[:, None] * np.sin(ph[:, None] + 0.35 * np.sin(S_ * 4 + seed)) - lead + 0.006 * f(T_ * 1.5 + 3, S_ * 2) * S_; Z = z0 - H * S_ + (0.010 * np.sin(ph * 0.5)[:, None] + 0.012 * f(T_ * 2, 0 * S_)) * S_ ** 3
    if tied: Z = Z - 0.05 * T_ * np.where(S_ < k, np.sin(np.clip(S_ / k, 0, 1) * PI), 0)
    P = np.stack([X, Y, Z], -1); g = _grid(P); g.pc = np.stack([(T_ * W * 1.6).ravel(), 0 * X.ravel(), Z.ravel()], 1); b.add(g, cloth, M, rnd=0.5)
    b.add(rbox(W, 0.040, 0.050, 0.014, 2, "x"), cloth, M, T((x0 + x1) / 2, 0, z0 - 0.004), rnd=0.5)                                # the heading, sewn round the rail
    if tied: q = np.linspace(0, 2 * PI, 17)[:-1]; b.add(tube(np.stack([x0 + sg * (0.058 + 0.074 * np.cos(q)), -0.036 + 0.062 * np.sin(q), tied + 0.012 * np.cos(q)], 1), 0.011, 6, closed=True, squash=1.7), "silk_gold", M); b.add(tube([(x0 + sg * 0.02, -0.095, tied - 0.01), (x0 + sg * 0.03, -0.105, tied - 0.10), (x0 + sg * 0.025, -0.100, tied - 0.17)], [0.007, 0.008, 0.013], 6), "silk_gold", M)

def curtains(b, id, M, L, z0, z1, cloth, tie, start="open", seed=0, name=("bed curtain", "床帐"), gap=0.0):
    """Both halves in both shapes: tied to the posts, and drawn along the rail."""
    for s, k in ((-1, "W"), (1, "E")):
        for shape in ("open", "shut"): b.part(f"{id}.curtain{k}.{shape}", of=f"{id}.curtain{k}", name=list(name), state="leaf", can=["open", "mark"] if shape == "shut" else ["open"], sound="cloth", shown=[shape], start=start, values={"open": "tied to its post", "shut": "drawn"}, **(dict(hidden=True) if shape != start else {})); curtain(b, M, s * L / 2, s * (gap if shape == "shut" else 0.07 * L), z0, z1 + (0.0 if shape == "shut" else 0.03), cloth, tie if shape == "open" else None, seed + (s > 0) * 5 + (shape == "shut") * 11, 8 if shape == "shut" else 7)
    b.part()


# ------------------------------------------------------------------ beds
def apron(w, h, drop, th=0.028):
    """Board under a seat with the cusped lower edge of old furniture (壶门)."""
    t = np.linspace(0, 1, 9); q = [(w * (0.5 - 0.10 - 0.36 * k), -h + (h - drop) * (0.55 * math.sin(k * PI / 2) ** 0.8 + 0.45 * k ** 6)) for k in t]; low = [(-x, z) for x, z in q] + q[::-1][1:]; return extrude([(-w / 2, 0), (-w / 2, -h), *low, (w / 2, -h), (w / 2, 0)], th, 0.004)

def fence(b, M, w, h, wood, pattern="step", n=2):
    """Low lattice railing round a bed, in the XZ plane, standing on z = 0."""
    b.add(lattice(w, h - 0.02, pattern, 0.028, n), wood, M, T(0, 0, (h - 0.02) / 2)); b.add(rbox(w, 0.046, 0.026, 0.008, 1, "x"), wood, M, T(0, 0, h - 0.013))

def canopy_bed(b, id, M, L=2.10, D=1.36, H=2.24, wood="bed_wood", cloth="curtain_blue", quilt="quilt_red", lining="linen", sheet="linen", start="open", bed="spread", head=1, pillows=1, hollow="full", step=True, seed=0, name=("canopy bed", "架子床"), pattern="step", under=True):
    """架子床: a bed like a small room, with six posts, low railings, a carved frieze and curtains on a rail. One can lie under it. Curtains: `<id>.curtainW/E`; bedding: `<id>.quilt`, `<id>.pillow`; the step in front: `<id>.step`.
    start: "open" or "shut" curtains. bed: shape of the quilt. head: which end the sleeper's head is at (+1 = +X). Returns the height of the mattress top."""
    z = 0.50; p = 0.066; hx, hy = L / 2 - p / 2, D / 2 - p / 2; dx = min(0.64, hx - 0.26); zf = H - 0.34; add = lambda g, *m, mat=wood, **k: b.add(g, mat, M, *m, **k)
    for y in (-hy, hy): add(hewn(L, 0.080, 0.085, 0.010, 0.0008, 0.0010, step=0.5, chips=3, checks=1, grain="x"), T(0, y * 1.004, z - 0.0425))
    for x in (-hx, hx): add(hewn(0.080, D - 0.10, 0.085, 0.010, 0.0008, 0.0010, step=0.5, chips=2, grain="y"), T(x * 1.003, 0, z - 0.0425))
    add(rbox(L - 0.03, D - 0.03, 0.030, 0.004), T(0, 0, z - 0.100)); add(apron(L - 0.06, 0.135, 0.050), T(0, -hy + 0.006, z - 0.114)); [add(apron(D - 0.06, 0.135, 0.050), T(s * (hx - 0.006), 0, z - 0.114) @ Rz(PI / 2)) for s in (-1, 1)]
    for sx in (-1, 1):
        for sy in (-1, 1): add(hewn(0.088, 0.088, z - 0.10, 0.014, 0.0008, 0.0010, step=0.2, chips=2, checks=1, grain="z"), T(sx * (hx - 0.004), sy * (hy - 0.004), (z - 0.10) / 2)); add(rbox(0.108, 0.108, 0.052, 0.018, 2, "z"), T(sx * (hx - 0.010), sy * (hy - 0.010), 0.026))
    b.part(id, name=list(name), can=["search", "strike", "mark"], sound="wood", fits_a_person=under, holds=[room_in(M, (0, 0, 0.17), (L - 0.30, D - 0.30, 0.32))] if under else []); add(rbox(L - 0.30, 0.012, 0.030, 0.003, 1, "x"), T(0, -hy - 0.040, z - 0.043)); b.part()
    [add(rbox(L - 0.10, (D - 0.10) / 6 - 0.006, 0.018, 0.003, 1, "x"), T(0, -D / 2 + 0.05 + (i + .5) * (D - 0.10) / 6, z - 0.012), mat="plank") for i in range(6)]
    for x, y in [(sx * hx, sy * hy) for sx in (-1, 1) for sy in (-1, 1)] + [(-dx, -hy), (dx, -hy)]: add(hewn(p, p, H - z, 0.012, 0.0007, 0.0012, step=0.6, chips=2, checks=1, grain="z"), T(x, y, (H + z) / 2)); add(rbox(p + 0.022, p + 0.022, 0.030, 0.008), T(x, y, z + 0.015))
    fh = 0.36; n = 3; w = (2 * hx - p) / n; [fence(b, M @ T(-hx + p / 2 + (i + .5) * w, hy, z + 0.01), w - 0.004, fh, wood, pattern) for i in range(n)]; [fence(b, M @ T(s * hx, 0, z + 0.01) @ Rz(PI / 2), 2 * hy - p, fh, wood, pattern) for s in (-1, 1)]; [fence(b, M @ T(s * (hx + dx) / 2, -hy, z + 0.01), hx - dx - p, fh, wood, pattern, 1) for s in (-1, 1)]
    # frieze: two rails, boards between them, carved in front
    for y in (-hy, hy): [add(rbox(2 * hx - p, 0.036, 0.034, 0.006, 1, "x"), T(0, y, q)) for q in (zf, H - 0.045)]; add(rbox(2 * hx - p, 0.012, H - zf - 0.05, 0.002, 1, "x"), T(0, y, (zf + H - 0.04) / 2))
    for x in (-hx, hx): [add(rbox(0.036, 2 * hy - p, 0.034, 0.006, 1, "y"), T(x, 0, q)) for q in (zf, H - 0.045)]; add(rbox(0.012, 2 * hy - p, H - zf - 0.05, 0.002, 1, "y"), T(x, 0, (zf + H - 0.04) / 2))
    spans = [(-hx + p / 2, -dx - p / 2), (-dx + p / 2, 0), (0, dx - p / 2), (dx + p / 2, hx - p / 2)]
    for a, c in spans:
        m = c - a; k = max(1, round(m / 0.30)); hh = H - zf - 0.10; add(OA.scrollwork(m - 0.09, hh, k, 0.0085, 6), T((a + c) / 2, -hy - 0.009, (zf + H - 0.045) / 2) @ S(1 if a < 0 else -1, 1, 1)); [add(rbox(0.016, 0.022, hh + 0.03, 0.003, 1, "z"), T(q, -hy, (zf + H - 0.045) / 2)) for q in (a + 0.012, c - 0.012)]
    [add(brace(0.27, 0.15, 0.026, False), T(s * (dx - p / 2), -hy, zf - 0.016) @ S(-s, 1, 1)) for s in (-1, 1)]
    add(around(L / 2 - 0.01, D / 2 - 0.01, [(0.0, H - 0.028), (0.020, H - 0.020), (0.020, H - 0.004), (0.046, H + 0.020), (0.050, H + 0.040), (0.0, H + 0.044)], 0.9)); add(rbox(L - 0.02, D - 0.02, 0.014, 0.002, 1, "x"), T(0, 0, H + 0.020), mat="ceiling_board")
    add(tube([(-hx + 0.02, -hy + 0.052, zf - 0.030), (hx - 0.02, -hy + 0.052, zf - 0.030)], 0.011, 8)); curtains(b, id, M @ T(0, -hy + 0.052, 0), 2 * hx - p, zf - 0.030, z + 0.030, cloth, 1.18, start, seed)
    top = z + mattress(b, M @ T(0, 0.030, z - 0.002), L - 0.13, D - 0.22, 0.080, sheet, seed + 3)
    if quilt: globals()["quilt"](b, f"{id}.quilt", M @ T(-head * 0.20, 0.030, top), L - 0.62, D - 0.25, quilt, lining, bed, 0.0, head=head, seed=seed + 1)
    if pillows: [pillow(b, f"{id}.pillow{'' if pillows == 1 else i + 1}", M @ T(head * (L / 2 - 0.24), 0.02 + ((i + .5) / pillows - 0.5) * 0.95, top - 0.004) @ Rz(PI / 2 + 0.06 * (-1) ** i), start=hollow, seed=seed + i, ends=quilt or "quilt_red") for i in range(pillows)]
    if step: bed_step(b, f"{id}.step", M @ T(0, -D / 2 - 0.24, 0), 1.26, wood=wood)
    return top

def bed_step(b, id, M, w=1.2, d=0.36, h=0.15, wood="bed_wood", name=("bed step", "脚踏")):
    """Low step in front of a bed. Something flat fits under it."""
    b.part(id, name=list(name), state="pose", can=["move", "search", "strike"], sound="wood", slide=r4(M[:3, :3] @ np.array([0.0, -0.45, 0.0])), values={"0": "in front of the bed", "1": "pushed away"}, holds=[room_in(M, (0, 0, 0.04), (w - 0.24, d - 0.14, 0.07))])
    [b.add(rbox(w, d / 2 - 0.0012, 0.034, 0.007, 2, "x"), wood, M, T(0, s * d / 4, h - 0.017)) for s in (-1, 1)]; [b.add(rbox(0.05, d - 0.03, h - 0.034, 0.008, 1, "y"), wood, M, T(s * (w / 2 - 0.06), 0, (h - 0.034) / 2)) for s in (-1, 1)]; [b.add(apron(w - 0.17, 0.055, 0.022, 0.018), wood, M, T(0, s * (d / 2 - 0.022), h - 0.034)) for s in (-1, 1)]; b.part()

def plain_bed(b, id, M, L=1.95, D=0.95, wood="plain_wood", quilt="quilt_plain", lining="linen_grey", sheet="linen_grey", bed="spread", head=1, rail=False, hollow="full", seed=0, name=("bed", "木床"), z=0.44, pillows=1):
    """A plain bed of boards: four legs, a headboard, a low rail in front if a child sleeps in it. One can look and lie under it. Returns the height of the mattress top."""
    p = 0.062; hx, hy = L / 2 - p / 2, D / 2 - p / 2; add = lambda g, *m, mat=wood, **k: b.add(g, mat, M, *m, **k)
    for sx in (-1, 1):
        h = 0.92 if sx == head else 0.64
        for sy in (-1, 1): add(hewn(p, p, h, 0.010, 0.0010, 0.0015, step=0.3, chips=2, checks=2, grain="z"), T(sx * hx, sy * hy, h / 2)); add(rbox(p + 0.010, p + 0.010, 0.018, 0.006), T(sx * hx, sy * hy, h + 0.007))
        add(hewn(0.030, 2 * hy - p, 0.075, 0.006, 0.0008, 0.0012, step=0.4, chips=1, checks=1, grain="y"), T(sx * hx, 0, h - 0.055)); n = 3; [add(rbox(0.014, (2 * hy - p) / n - 0.004, h - z - 0.12, 0.003, 1, "z"), T(sx * hx, -hy + p / 2 + (i + .5) * (2 * hy - p) / n, (z + h - 0.10) / 2)) for i in range(n)]
    for y in (-hy, hy): add(hewn(2 * hx - p, 0.036, 0.115, 0.008, 0.0010, 0.0015, step=0.5, chips=3, checks=1, grain="x"), T(0, y, z - 0.058))
    n = 7; [add(hewn((2 * hx) / n - 0.012, D - 0.05, 0.020, 0.004, 0.0010, 0.0010, step=0.4, chips=1, grain="y"), T(-hx + (i + .5) * 2 * hx / n, 0, z - 0.012), mat="plank") for i in range(n)]
    b.part(id, name=list(name), can=["search", "strike", "mark"], sound="wood", fits_a_person=True, holds=[room_in(M, (0, 0, 0.17), (L - 0.24, D - 0.20, 0.32))]); add(rbox(L - 0.36, 0.010, 0.050, 0.003, 1, "x"), T(0, -hy - 0.020, z - 0.058)); b.part()
    if rail: w = 0.95; x = head * (hx - p / 2 - w / 2); fence(b, M @ T(x, -hy, z + 0.02), w, 0.30, wood, "grid"); add(rbox(p * 0.8, p * 0.8, 0.36, 0.008, 1, "z"), T(x - head * (w / 2 + 0.02), -hy, z + 0.16)); add(ball(0.030, seg=10, rings=6), T(x - head * (w / 2 + 0.02), -hy, z + 0.355))
    top = z + mattress(b, M @ T(0, 0.0, z - 0.002), L - 0.14, D - 0.11, 0.062, sheet, seed + 3)
    if quilt: globals()["quilt"](b, f"{id}.quilt", M @ T(-head * 0.16, 0.0, top), L - 0.55, D - 0.13, quilt, lining, bed, 0.0 if rail else 0.10, head=head, seed=seed + 1)
    if pillows: pillow(b, f"{id}.pillow", M @ T(head * (L / 2 - 0.21), 0.0, top - 0.004) @ Rz(PI / 2 + 0.05), w=min(0.46, D * 0.5), start=hollow, seed=seed, ends=quilt or "quilt_plain")
    return top


# ------------------------------------------------------------------ shoes
def shoe(b, M, side=1, L=0.25, W=0.088, cloth="shoe_cloth", sole="shoe_sole", straw=False):
    """One cloth shoe, toe at -Y. side: 1 = right, -1 = left."""
    t = np.linspace(0, 2 * PI, 29)[:-1]; y = -np.cos(t) * L / 2; u = (0.5 + y / L); half = W / 2 * np.clip(np.sin(np.clip(u, 0, 1) * PI), 0, 1) ** 0.42 * np.interp(u, [0, 0.28, 0.62, 1], [0.94, 1.0, 0.74, 0.80]); x = np.sign(np.sin(t)) * half + side * 0.012 * np.sin(u * PI) * np.interp(u, [0, 0.4, 1], [-0.6, -0.4, 0.5]); O = np.stack([x, y], 1)
    s = extrude(np.stack([O[:, 0], -O[:, 1]], 1), 0.016, 0.003).at(Rx(PI / 2)); b.add(s, sole, M, T(0, 0, 0.008))
    if straw: [b.add(tube([(-W * 0.44, q, 0.016), (-W * 0.30, q - 0.006, 0.050), (0, q - 0.012, 0.064), (W * 0.30, q - 0.006, 0.050), (W * 0.44, q, 0.016)], 0.0055, 6, squash=1.8), cloth, M) for q in (-0.050, -0.022)]; b.add(tube([(-W * 0.34, L * 0.25, 0.016), (-W * 0.34, L * 0.40, 0.045), (0, L * 0.485, 0.055), (W * 0.34, L * 0.40, 0.045), (W * 0.34, L * 0.25, 0.016)], 0.0055, 6), cloth, M); return
    q = np.stack([x * 0.62 + side * 0.002, L * 0.150 + y * 0.62], 1); q[:, 1] = np.minimum(q[:, 1], L * 0.455); back = np.clip((u - 0.45) / 0.55, 0, 1); rows = []                                 # the opening, further back than the sole
    for k, v in enumerate(np.linspace(0, 1, 6)): out = 1 + 0.10 * math.sin(v * PI) * (1 - v * 0.5); c = O * 0.985 * (1 - v ** 1.5) * out + q * (1 - (1 - v ** 1.5) * 1.0); rows.append(np.column_stack([c, 0.015 + (0.050 + 0.010 * back) * v ** 0.72]))
    rows.append(np.column_stack([q * [0.93, 0.97] + [0, L * 0.004], rows[-1][:, 2] - 0.003])); rows.append(np.column_stack([q * [0.90, 0.95] + [0, L * 0.006], np.full(len(t), 0.020)])); R = np.array(rows); n = len(t); i, j = [a.ravel() for a in np.meshgrid(np.arange(len(rows) - 1), np.arange(n), indexing="ij")]; f = lambda a, c: a * n + c % n; Q = np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1); v = R.reshape(-1, 3); g = Geo(v, Q, pc=v.copy())
    a, c, d = v[Q[2]][:3]; g.q = g.q if np.dot(np.cross(c - a, d - a), [*(a[:2] - O.mean(0)), 0]) > 0 else g.q[:, ::-1]; b.add(g, cloth, M, rnd=0.5); b.add(Geo(R[-1], g=[list(range(n))]), sole, M); rim = R[5] + [0, 0, 0.0005]; b.add(tube(rim, 0.0022, 4, closed=True), "linen_grey", M)

def shoes(b, id, M, size=1.0, cloth="shoe_cloth", sole="shoe_sole", straw=False, start="0", name=("pair of shoes", "鞋"), gap=0.105, seed=0):
    """A pair in front of a bed. M: its middle on the floor, with the bed at +Y, so at the start the toes point away from the bed (a shoe that points at a bed invites a ghost). The pair turns round as one thing."""
    r = np.random.default_rng(seed); b.part(id, name=list(name), state="pose", can=["move", "lift", "search"], sound="cloth", hinge=turn_about(M, (0, 0, 0), (0, 0, 1), PI), values={"0": "toes away from the bed", "1": "toes towards the bed"}, start=start)
    for s in (-1, 1): shoe(b, M @ T(s * gap * size / 2, r.normal(0, 0.006), 0) @ Rz(s * -0.05 + r.normal(0, 0.03)) @ S(size), -s, cloth=cloth, sole=sole, straw=straw)
    b.part()


# ------------------------------------------------------------------ wardrobe and chest
def plate_and_ring(b, M, r=0.034, metal="brass"):
    """Round lock plate with a drop ring, on a surface that looks along -Y."""
    b.add(revolve([(0.0, 0.0045), (r * 0.45, 0.005), (r * 0.9, 0.003), (r, 0.0)], 18).at(Rx(PI / 2)), metal, M); b.add(ball(0.0065, seg=8, rings=5), metal, M, T(0, -0.008, 0)); b.add(RING(r * 0.52, 0.0028, 14), metal, M, T(0, -0.0125, -r * 0.50))

def panelled(b, M, w, h, wood, inner=None, th=0.026, middle=True):
    """Door of frame and raised panel. Origin at its lower left corner on the outer face, which looks along -Y."""
    f = 0.058; b_ = lambda g, *m: b.add(g, wood, M, *m); [b_(rbox(f, th, h, 0.005, 1, "z"), T(x, th / 2, h / 2)) for x in (f / 2, w - f / 2)]; rows = [0, h * 0.60, h] if middle else [0, h]; [b_(rbox(w - 2 * f + 0.004, th - 0.002, f, 0.005, 1, "x"), T(w / 2, th / 2, min(max(q, f / 2), h - f / 2))) for q in rows]
    for lo, hi in zip(rows[:-1], rows[1:]): lo += f if lo == 0 else f / 2; hi -= f if hi == h else f / 2; b.add(rbox(w - 2 * f + 0.008, 0.012, hi - lo + 0.008, 0.002, 1, "z"), inner or wood, M, T(w / 2, th * 0.55, (lo + hi) / 2)); b.add(rbox(w - 2 * f - 0.05, 0.010, hi - lo - 0.05, 0.006, 2, "z"), inner or wood, M, T(w / 2, th * 0.55 - 0.009, (lo + hi) / 2))

def wardrobe(b, id, M, w=1.16, d=0.62, h=1.98, wood="bed_wood", panel=None, metal="brass", clothes=("quilt_blue", "linen_grey", "quilt_plain"), name=("wardrobe", "衣柜"), seed=0):
    """圆角柜: tall cupboard with two doors. Empty below a high shelf of folded clothes, so a grown person can stand in it. Doors: `<id>.doorW/E`."""
    p = 0.056; z0 = 0.16; hx, hy = w / 2 - p / 2, d / 2 - p / 2; add = lambda g, *m, mat=wood, **k: b.add(g, mat, M, *m, **k); top = h - 0.045
    for sx in (-1, 1):
        for sy in (-1, 1): add(hewn(p, p, top, 0.014, 0.0007, 0.0010, step=0.5, chips=2, checks=1, grain="z"), T(sx * hx, sy * hy, top / 2))
        for q, k in ((z0 - 0.02, 0.05), (top - 0.03, 0.06)): add(rbox(0.036, 2 * hy - p, k, 0.005, 1, "y"), T(sx * hx, 0, q))
        add(rbox(0.014, 2 * hy - p + 0.006, top - z0 - 0.02, 0.003, 1, "z"), T(sx * (hx + 0.004), 0, (top + z0) / 2), mat=panel or wood)
    for y, k in ((-hy, 1), (hy, 0)): [add(rbox(2 * hx - p, 0.036, q, 0.005, 1, "x"), T(0, y, zz)) for zz, q in ((z0 - 0.02, 0.05), (top - 0.03, 0.06))]
    n = 4; [add(rbox((2 * hx - p) / n - 0.003, 0.012, top - z0 - 0.02, 0.002, 1, "z"), T(-hx + p / 2 + (i + .5) * (2 * hx - p) / n, hy, (top + z0) / 2), mat="plank") for i in range(n)]; add(rbox(w - p, d - p, 0.018, 0.003, 1, "x"), T(0, 0, z0 - 0.006), mat="plank"); add(rbox(w - p, d - p, 0.014, 0.003, 1, "x"), T(0, 0, top - 0.02), mat="plank")
    add(around(w / 2 - 0.01, d / 2 - 0.01, [(0.0, top - 0.004), (0.026, top), (0.034, top + 0.018), (0.030, h - 0.008), (0.022, h), (-0.10, h)], 0.8)); add(rbox(w - 0.10, d - 0.10, 0.02, 0.003, 1, "x"), T(0, 0, h - 0.011)); add(apron(2 * hx - p, 0.075, 0.030, 0.020), T(0, -hy, z0 - 0.045)); zs = 1.64; add(rbox(w - p - 0.02, d - 0.10, 0.018, 0.003, 1, "x"), T(0, 0.02, zs), mat="plank")
    r = np.random.default_rng(seed + 2); x = -w / 2 + 0.22
    for i in range(3): stack(b, M @ T(x + i * 0.35, 0.03, zs + 0.009), 0.30, 0.34, [clothes[(i + j) % len(clothes)] for j in range(int(r.integers(2, 4)))], seed + i)
    dw = (2 * hx - p) / 2 - 0.002; dh = top - 0.06 - z0 - 0.010
    for s, k in ((-1, "W"), (1, "E")):
        b.part(f"{id}.door{k}", of=id, name=list(name), state="leaf", can=["open", "search", "strike", "mark"], sound="wood", fits_a_person=True, hinge=turn_about(M, (s * (hx - p / 2 - 0.004), -hy - 0.018, z0 + 0.008), (0, 0, 1), s * 1.90), holds=[room_in(M, (0, 0.0, (z0 + zs) / 2), (w - 0.18, d - 0.15, zs - z0 - 0.04))])
        F = M @ T(-hx + p / 2 + 0.001 if s < 0 else 0.001, -hy - 0.016, z0 + 0.008); panelled(b, F, dw, dh, wood, panel); plate_and_ring(b, F @ T(dw - 0.029 if s < 0 else 0.029, -0.001, dh * 0.60 + 0.02), 0.046, metal); [b.add(revolve([(0.0075, -0.035), (0.0085, -0.03), (0.0085, 0.03), (0.0075, 0.035)], 8), metal, M, T(s * (hx - p / 2 - 0.004), -hy - 0.022, z0 + 0.008 + q * dh)) for q in (0.12, 0.88)]
    b.part()

def stack(b, M, w, d, cloths, seed=0):
    """Folded clothes, one on the other."""
    z = 0.0; r = np.random.default_rng(seed)
    for i, c in enumerate(cloths): h = r.uniform(0.035, 0.055); q = r.uniform(-0.012, 0.012, 2); g = rbox(w * r.uniform(0.9, 1), d * r.uniform(0.9, 1), h, 0.45 * h, 2, "x"); f = creases(seed + i, 5, 0.3); g.v[:, 2] += 0.004 * f(g.v[:, 0], g.v[:, 1]); b.add(g, c, M, T(q[0], q[1], z + h / 2) @ Rz(r.normal(0, 0.03))); z += h * 0.96
    return z

def chest(b, id, M, w=0.92, d=0.52, h=0.50, wood="bed_wood", metal="brass", name=("clothes chest", "衣箱"), stand=True, seed=0, inner="plank"):
    """Camphor chest with a lid that turns back, brass on its corners and a round lock plate. Hollow. Leave 14 cm behind it for the open lid. Lid: `<id>.lid`."""
    z0 = 0.10 if stand else 0.0; bh = (h - z0) * 0.74; th = 0.020; add = lambda g, *m, mat=wood, **k: b.add(g, mat, M, *m, **k)
    if stand: [add(rbox(w - 0.02, 0.040, 0.034, 0.006, 1, "x"), T(0, s * (d / 2 - 0.03), z0 - 0.017)) for s in (-1, 1)]; [add(rbox(0.040, d - 0.02, 0.034, 0.006, 1, "y"), T(s * (w / 2 - 0.03), 0, z0 - 0.0172)) for s in (-1, 1)]; [add(rbox(0.055, 0.055, z0 - 0.03, 0.010, 1, "z"), T(sx * (w / 2 - 0.035), sy * (d / 2 - 0.035), (z0 - 0.03) / 2)) for sx in (-1, 1) for sy in (-1, 1)]
    b.part(id, name=list(name), can=["search", "strike", "mark"], sound="wood", holds=[room_in(M, (0, 0, z0 + th + (bh - th) / 2), (w - 0.06, d - 0.06, bh - th - 0.02))]); Z = M @ T(0, 0, z0)
    for s in (-1, 1): b.add(rbox(w, th, bh, 0.004, 1, "x"), wood, Z, T(0, s * (d / 2 - th / 2), bh / 2)); b.add(rbox(th, d - 2 * th, bh, 0.003, 1, "y"), wood, Z, T(s * (w / 2 - th / 2), 0, bh / 2))
    b.add(rbox(w - 2 * th, d - 2 * th, 0.014, 0.002, 1, "x"), inner, Z, T(0, 0, 0.010)); _corners(b, Z, w, d, 0.0, bh, metal, (0.0, bh)); b.add(extrude([(0.052 * math.cos(q), 0.052 * math.sin(q) if q <= PI else 0.052 * math.sin(q)) for q in np.linspace(0, 2 * PI, 25)[:-1]], 0.005, 0.0015), metal, Z, T(0, -d / 2 - 0.001, bh - 0.062)); b.add(tube([(0, -d / 2 - 0.004, bh - 0.045), (0, -d / 2 - 0.018, bh - 0.045)], 0.006, 8), metal, Z); [bail(b, Z @ T(s * w / 2, 0, bh * 0.62) @ Rz(s * PI / 2), metal) for s in (-1, 1)]
    lh = h - z0 - bh; L = Z @ T(0, 0, bh); b.part(f"{id}.lid", of=id, name=["lid of the chest", "箱盖"], state="leaf", can=["open", "mark"], sound="wood", hinge=turn_about(L, (0, d / 2, 0.002), (1, 0, 0), -1.35), on=id)
    for s in (-1, 1): b.add(rbox(w, th, lh - 0.014, 0.003, 1, "x"), wood, L, T(0, s * (d / 2 - th / 2), lh / 2 - 0.004)); b.add(rbox(th, d - 2 * th, lh - 0.014, 0.003, 1, "y"), wood, L, T(s * (w / 2 - th / 2), 0, lh / 2 - 0.004))
    [b.add(rbox(w + 0.012, (d + 0.012) / 2 - 0.0008, 0.018, 0.006, 2, "x"), wood, L, T(0, s * (d + 0.012) / 4, lh - 0.009)) for s in (-1, 1)]; _corners(b, L, w, d, 0.003, lh - 0.016, metal, (lh - 0.02,)); b.add(rbox(0.050, 0.004, 0.075, 0.0015), metal, L, T(0, -d / 2 - 0.004, 0.012)); b.part()

def _corners(b, M, w, d, z0, z1, metal, at):
    """Brass wrapped round the corners of a box: a strip up each edge, and a plate at the heights `at`."""
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = M @ T(sx * (w / 2 + 0.001), sy * (d / 2 + 0.001), 0); b.add(rbox(0.030, 0.030, z1 - z0, 0.0025, 1, "z"), metal, c, T(-sx * 0.0135, -sy * 0.0135, (z0 + z1) / 2))
            for z in at: s = 1 if z < (z0 + z1) / 2 else -1; tri = [(0.0, 0.0), (-0.078, 0.0), (-0.052, 0.024), (-0.028, 0.030), (-0.024, 0.078), (0.0, 0.078)]; b.add(extrude([(q * sx, r * s) for q, r in tri], 0.006, 0.001), metal, c, T(0, -sy * 0.0005, min(max(z, z0), z1)))

def bail(b, M, metal="brass", w=0.095):
    """Drop handle on two bosses, on a surface that looks along -Y."""
    [b.add(revolve([(0.0, 0.006), (0.010, 0.0055), (0.017, 0.002), (0.018, 0.0)], 12).at(Rx(PI / 2)), metal, M, T(s * w / 2, 0, 0)) for s in (-1, 1)]; b.add(tube([(-w / 2, -0.012, 0.0), (-w / 2, -0.014, -0.030), (-w * 0.34, -0.014, -0.046), (w * 0.34, -0.014, -0.046), (w / 2, -0.014, -0.030), (w / 2, -0.012, 0.0)], 0.0045, 6), metal, M)


# ------------------------------------------------------------------ small pieces
def stool(b, id, M, h=0.47, size=0.40, round_=True, wood="bed_wood", push=(0.0, -0.42), name=("stool", "凳子"), seed=0):
    """Stool with a waisted frame and spreading legs, round (圆凳) or square (方凳). push: how far it goes when somebody pushes it back, along X and Y of M."""
    b.part(id, name=list(name), state="pose", can=["move", "strike"], sound="wood", slide=r4(M[:3, :3] @ np.array([push[0], push[1], 0.0])), values={"0": "in its place", "1": "pushed back"}); add = lambda g, *m: b.add(g, wood, M, *m); R = size / 2
    if round_: add(revolve([(0.0, h - 0.032), (R * 0.93, h - 0.032), (R * 0.99, h - 0.024), (R, h - 0.014), (R * 0.985, h - 0.003), (R * 0.95, h), (0.0, h - 0.003)], 28)); add(revolve([(R * 0.84, h - 0.075), (R * 0.86, h - 0.070), (R * 0.86, h - 0.034), (R * 0.80, h - 0.032)], 24))
    else: [add(rbox(size, size / 2 - 0.001, 0.030, 0.007, 2, "x"), T(0, s * size / 4, h - 0.015)) for s in (-1, 1)]; [add(rbox(size * 0.80, 0.020, 0.042, 0.004, 1, "x"), Rz(k * PI / 2) @ T(0, -size * 0.40, h - 0.050)) for k in range(4)]
    for k in range(4):
        a = PI / 4 + k * PI / 2; c, s = math.cos(a), math.sin(a); r0, r1 = (R * 0.80, R * 0.97) if round_ else (size * 0.56, size * 0.62); t = np.linspace(0, 1, 5); rr = r0 + (r1 - r0) * t ** 1.4 + 0.012 * np.sin(t * PI); add(tube(np.stack([rr * c, rr * s, (h - 0.034) * (1 - t)], 1), np.interp(t, [0, 0.7, 0.92, 1], [0.0195, 0.015, 0.0165, 0.021]), 8)); q = PI / 2 * (k + 1) + PI / 4
        z = 0.115 + 0.035 * (k % 2); rz = r0 + (r1 - r0) * (1 - z / h) ** 1.4 + 0.004; add(tube([(rz * c, rz * s, z), (rz * math.cos(q), rz * math.sin(q), z)], 0.010, 6))
    b.part()

def candle(b, id, M, h=0.10, r=0.014, name=("candle", "蜡烛"), on=None, lit=True):
    """Tallow candle that has run, with its flame. M: where it stands."""
    b.part(id, name=list(name), can=["light", "lift"], sound="wood", **(dict(on=on) if on else {})); rr = np.random.default_rng(int(h * 1000)); b.add(revolve([(0.0, 0.0), (r * 1.7, 0.0), (r * 1.5, 0.004), (r * 1.08, 0.010), (r * 0.98, h * 0.6), (r, h - 0.004), (r * 0.8, h), (r * 0.45, h - 0.006), (0.0, h - 0.007)], 14), "candle", M)
    for k in range(4): a = rr.uniform(0, 6.28); l = h * rr.uniform(0.25, 0.75); b.add(tube([(r * 0.97 * math.cos(a), r * 0.97 * math.sin(a), h - 0.004), (r * 1.06 * math.cos(a), r * 1.06 * math.sin(a), h - l * 0.6), (r * 1.10 * math.cos(a), r * 1.10 * math.sin(a), h - l)], [0.002, 0.0026, 0.0038], 5), "candle", M)
    b.add(tube([(0, 0, h - 0.008), (0.001, 0, h + 0.004), (0.003, 0.001, h + 0.011)], 0.0011, 4), "wick", M)
    if lit: b.add(revolve([(0.0, 0.0), (0.0052, 0.007), (0.0060, 0.014), (0.0036, 0.028), (0.0, 0.044)], 10), "flame", M, T(0.002, 0, h + 0.004))
    b.part()

def candle_stick(b, id, M, h=0.16, metal="brass", left=0.10, name=("candlestick", "烛台")):
    """Pricket stick for a table; the candle on it is a part of its own, `<id>.candle`."""
    b.part(id, name=list(name), can=["lift", "strike"], sound="metal"); b.add(revolve([(0.0, 0.0), (0.052, 0.0), (0.054, 0.006), (0.044, 0.014), (0.020, 0.024), (0.011, 0.040), (0.016, h * 0.42), (0.009, h * 0.50), (0.0095, h - 0.020), (0.018, h - 0.012), (0.040, h - 0.006), (0.043, h + 0.002), (0.039, h), (0.012, h - 0.004), (0.0, h - 0.004)], 22), metal, M); candle(b, f"{id}.candle", M @ T(0, 0, h - 0.004), left, on=id)

def candle_stand(b, id, M, h=1.22, wood="bed_wood", metal="brass", left=0.13, push=(0.0, -0.5), name=("candle stand", "灯台")):
    """灯台: a post on two crossed feet with little brackets, a dish on top and a candle in it. It can be pushed or fall."""
    b.part(id, name=list(name), state="pose", can=["move", "strike"], sound="wood", slide=r4(M[:3, :3] @ np.array([push[0], push[1], 0.0])), values={"0": "in its place", "1": "pushed aside"}); add = lambda g, *m, mat=wood: b.add(g, mat, M, *m); foot = [(-0.17, 0.0), (-0.115, 0.0), (-0.10, 0.018), (0.10, 0.018), (0.115, 0.0), (0.17, 0.0), (0.165, 0.030), (0.10, 0.050), (0.03, 0.062), (-0.03, 0.062), (-0.10, 0.050), (-0.165, 0.030)]
    for k in range(2): add(extrude(foot, 0.044, 0.005), Rz(PI / 4 + k * PI / 2) @ T(0, 0, -0.0 * k)); [add(brace(0.105, 0.20, 0.016, False), Rz(PI / 4 + k * PI / 2) @ T(s * 0.012, 0, 0.058) @ S(s, 1, -1)) for s in (-1, 1)]
    add(hewn(0.034, 0.034, h - 0.09, 0.008, 0.0006, 0.0010, step=0.3, chips=2, checks=1, grain="z"), T(0, 0, 0.05 + (h - 0.09) / 2)); [add(rbox(0.050, 0.050, 0.016, 0.005), T(0, 0, q)) for q in (0.32, h - 0.13)]; [add(brace(0.075, 0.075, 0.012, False), Rz(k * PI / 2) @ T(0.014, 0, h - 0.045)) for k in range(4)]
    add(revolve([(0.0, h - 0.045), (0.085, h - 0.045), (0.092, h - 0.036), (0.092, h - 0.024), (0.086, h - 0.018), (0.080, h - 0.028), (0.0, h - 0.028)], 26)); add(revolve([(0.0, h - 0.027), (0.030, h - 0.027), (0.032, h - 0.021), (0.016, h - 0.017), (0.0, h - 0.016)], 18), mat=metal); candle(b, f"{id}.candle", M @ T(0, 0, h - 0.018), left, on=id)


# ------------------------------------------------------------------ for looking at them
def preview(coll):
    """One of everything, set up in the empty rooms: only for pictures and to try the scripts (build.py --show), never part of the house. The names say in which room each thing stands."""
    from opera_stage.kit import Builder
    b = Builder("lady_furniture"); canopy_bed(b, "lady.bed", T(-8.42, 2.75, 0) @ Rz(PI / 2), cloth="curtain_red", quilt="quilt_blue", start="open", bed="back", hollow="hollow"); shoes(b, "lady.shoes", T(-6.70, 3.35, 0) @ Rz(PI / 2), cloth="shoe_red", seed=2); wardrobe(b, "lady.wardrobe", T(-5.80, 6.36, 0)); chest(b, "lady.chest", T(-4.58, 2.6, 0) @ Rz(-PI / 2)); candle_stand(b, "lady.stand", T(-7.25, 4.65, 0)); stool(b, "lady.stool", T(-5.55, 3.2, 0)); stool(b, "lady.stool2", T(-5.3, 4.05, 0) @ Rz(0.3), round_=False)
    plain_bed(b, "servants.bed", T(-10.0, 5.45, 0) @ Rz(-PI / 2)); shoes(b, "servants.shoes", T(-10.85, 5.7, 0) @ Rz(-PI / 2), straw=True, cloth="mat_straw", sole="mat_straw", seed=4)
    bed = T(-13.9, 3.6, 0) @ Rz(PI / 2); plain_bed(b, "servants.bed2", bed, quilt="quilt_red", lining="linen", sheet="linen", bed="rolled", rail=True, wood="bed_wood", D=0.95); b.build(coll)
