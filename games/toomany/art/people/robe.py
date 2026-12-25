"""The robe the friends and the Stand-In wear: cut in the old way, front and back in one piece over the shoulder, a seam down the middle of the back, sleeves that run straight out, one front crossed over the other.

    python robe.py OUT.npz [friend|stand_in] [spacing in millimetres]"""
import sys

import numpy as np

from human import Human
from moves import CUT, HANG, OFFER, RAISE, REACH, STAND, mix, turns
from tailor import Cloth, finer, normals, piece
from who import PLAYER, STAND_IN

T = dict(STAND, Lu=(1, 0, .02), Lf=(1, 0, .02), Ru=(-1, 0, .02), Rf=(-1, 0, .02))
# half width at the underarm and the hem, depth of the armhole, reach from the middle to the cuff, half the opening of the cuff, the lowest point of the sleeve, length, how far the fronts overlap, neck
FRIEND = dict(chest=.300, hem=.455, arm=.255, reach=.88, cuff=.155, belly=.215, long=1.47, over=.215, neck=.082, waist=.42, weight=.26, bend=2.2e-5)
GHOST = dict(chest=.290, hem=.50, arm=.265, reach=1.34, cuff=.240, belly=.300, long=1.54, over=.225, neck=.082, waist=.42, weight=.16, bend=8e-6)


def pattern(k, h, seed=0):
    """one half: x from the middle of the back towards the cuff, y over the shoulder, front negative"""
    c, H, a, U, f, b, L, o, n, w = (k[i] for i in ("chest", "hem", "arm", "reach", "cuff", "belly", "long", "over", "neck", "waist")); t = np.linspace(0, 1, 14)[:, None]; bez = lambda *p: sum(np.array(q) * m for q, m in zip(p, ((1 - t) ** 2, 2 * t * (1 - t), t ** 2)))
    side = lambda s: bez((H, s * (L - .035)), (c + .02, s * (a + .30)), (c, s * a)); under = lambda s: bez((c, s * a), (c + .35 * (U - c), s * (b + .04)), (U, s * f)) if b > a else bez((c, s * a), (c + .10, s * b), (U, s * f))
    e = dict(centre=[(0, .016), (0, L)], hem_b=bez((0, L), (H * .5, L), (H, L - .035)), side_b=side(1), under_b=under(1), cuff=[(U, f), (U, -f)], under_f=under(-1)[::-1], side_f=side(-1)[::-1], hem_f=bez((H, -L + .035), (H * .5, -L), (-o, -L)), front=[(-o, -L), (-o, -w)], neck_f=bez((-o, -w), (-.05, -.24), (n, 0)), neck_b=bez((n, 0), (n * .55, .016), (0, .016)))
    q, t, at = piece(e, h, seed); return q, t, at


def cut(k, h, flip=False):
    """both halves; part 0 is the wearer's left. flip: closed the other way round, as only the dead wear it"""
    q, t, at = pattern(k, h); n = len(q); uv = np.concatenate([q, q * [-1, 1]]); tris = np.concatenate([t, t[:, ::-1] + n]); part = np.repeat([0, 1], n); s = [np.stack([at["centre"], at["centre"] + n], 1)]
    for m in (0, n): s += [np.stack([at["side_b"], at["side_f"][::-1]], 1) + m, np.stack([at["under_b"], at["under_f"][::-1]], 1) + m]
    from scipy.spatial import cKDTree
    d = lambda *names: cKDTree(np.concatenate([q[at[i]] for i in names])).query(q)[0]; collar = np.tile(d("neck_f", "neck_b"), 2); hem = np.tile(d("hem_b", "hem_f", "cuff", "front"), 2); edge = np.tile(d("front", "neck_f", "neck_b"), 2); seam = np.tile(d("side_b", "side_f", "under_b", "under_f", "centre"), 2)
    from fast import _fbm
    P = np.concatenate([uv, part[:, None] * 3.0], 1).astype(np.float32); one = np.ones(len(P), bool); N = lambda s, k: _fbm(P, one, s, s, s, k, 3) - .5; size = 1 + .050 * N(.075, 5) + .030 * N(.030, 6) + .022 * np.exp(-((seam - .016) / .012) ** 2) + .008 * np.exp(-((hem - .030) / .012) ** 2); size = 1 + (size - 1) * np.clip((edge - .045) / .05, 0, 1)     # worn cloth: stretched here and there, gathered a little along every seam
    u = np.where(part == 0, uv[:, 0], -uv[:, 0]); layer = np.where((uv[:, 1] < -.02) & (u < .24), np.where(part == (1 if flip else 0), 2, 1), 0)
    return dict(edge=edge, size=size, layer=layer, uv=uv, tris=tris, part=part, seams=s, collar=collar, hem=hem, seam=seam, at=at, n=n, out=1 if flip else 0)


def lay(c, k, H):                                                                  # round a body with its arms straight out, front and back a little away from it
    u, s = c["uv"].T; au = np.abs(u); z0 = H.head("upperarm01.L")[2]; ry = np.interp(au, [0, .10, .20, .30, 1], [.150, .155, .150, .105, .085]); top = np.interp(au, [0, .08, .16, .24, .5, 1], [z0 + .115, z0 + .110, z0 + .090, z0 + .075, z0 + .062, z0 + .062]) + .012; m = np.pi * ry / 2; a = np.clip(s, -m, m) / ry
    y = ry * np.sin(a); z = top - ry * (1 - np.cos(a)) - np.maximum(np.abs(s) - m, 0); inner = np.where(c["part"] == 0, u, -u); y = y - np.where(c["part"] == c["out"], .034, 0) * np.clip((.16 - inner) / .10, 0, 1) * (s < -.02) + .02; return np.stack([u, y, z], 1)


class Wearer:
    """the body inside: where its skin is at any moment, for the cloth to rest on"""
    def __init__(s, shape, plan):                                                 # plan: [(seconds, pose), ...]
        s.H = H = Human(shape); bv = H.verts("body"); fing = [i for i, b in enumerate(H.order) if b.startswith(("finger", "metacarpal"))]; s.k = bv[H.W[bv][:, fing].sum(1) < .5]; s.plan = plan; s.memo = {}
        idx = np.full(len(H.v), -1); idx[s.k] = np.arange(len(s.k)); f = [H.f[i] for i in H.faces("body")]; t = np.array([(q[0], q[1], q[2]) for q in f] + [(q[0], q[2], q[3]) for q in f if len(q) == 4]); t = idx[t]; s.t = t[(t >= 0).all(1)]; e = np.concatenate([s.t[:, [0, 1]], s.t[:, [1, 2]], s.t[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0); s.e = e
    def pose(s, t):
        a = s.plan[0]
        for b in s.plan:
            if b[0] >= t: return mix(a[1], b[1], (t - a[0]) / max(b[0] - a[0], 1e-9)) if b[0] > a[0] and a[1] is not b[1] else b[1]
            a = b
        return a[1]
    def matrices(s, p): return s.H.pose(turns(s.H, p))
    def __call__(s, t):                                                          # worked out sixty times a second, straight lines in between
        i = int(np.floor(t * 60 + 1e-6)); a, b = s.at(i), s.at(i + 1)
        if a is b: return a
        f = t * 60 - i; return a[0] * (1 - f) + b[0] * f, a[1]
    def at(s, i):
        p = s.pose(i / 60); key = id(p) if any(p is q[1] for q in s.plan) else i
        if key not in s.memo:
            if len(s.memo) > 3: s.memo.pop(next(iter(s.memo)))
            x = s.H.skin(s.matrices(p))[s.k]; n = normals(x, s.t); m = (x[s.e[:, 0]] + x[s.e[:, 1]]) / 2; nm = n[s.e[:, 0]] + n[s.e[:, 1]]; nm /= np.maximum(np.linalg.norm(nm, axis=1, keepdims=True), 1e-9); s.memo[key] = (np.concatenate([x, m]), np.concatenate([n, nm]))
        return s.memo[key]


def sash(H, z, t0, t1, chest, wide=.030, slack=.016):
    """A belt drawn tight between t0 and t1 round the waist at height z."""
    v = H.v[H.verts("body")]; v = v[(np.abs(v[:, 2] - z) < .03) & (np.abs(v[:, 0]) < .2)]; a, b, y = np.abs(v[:, 0]).max() + slack, np.ptp(v[:, 1]) / 2 + slack, (v[:, 1].max() + v[:, 1].min()) / 2
    def hold(c, t, dt):
        k = np.clip((t - t0) / (t1 - t0), 0, 1)
        if k <= 0: return
        m = np.abs(c.x[:, 2] - z) < wide; m &= (np.abs(c.uv[:, 0]) < chest + .01) & (np.abs(c.uv[:, 1]) > .16); A, B = a + (.34 - a) * (1 - k), b + (.24 - b) * (1 - k); p = c.x[m]; r = np.sqrt((p[:, 0] / A) ** 2 + ((p[:, 1] - y) / B) ** 2); g = np.maximum(r, 1); q = p.copy(); q[:, 0] /= g; q[:, 1] = y + (p[:, 1] - y) / g; q[:, 2] -= (p[:, 2] - c.p[m, 2]) * .9 * (r > .97) * k; c.x[m] = q
    hold.ring = (a, b, y, z, wide); return hold


def main(out, who="friend", mm=10):
    import time
    h = float(mm) / 1000; k, shape, flip = (FRIEND, PLAYER, False) if who == "friend" else (GHOST, STAND_IN, True); end = STAND if who == "friend" else HANG; t0 = time.time(); more = [("raise", RAISE), ("offer", OFFER), ("reach", REACH)] if who == "friend" else []
    plan = [(0, T), (1.0, T), (2.0, CUT), (2.9, end), (4.2, end)]; keep = {}; at = 4.2
    for n, p in more: plan += [(at + .9, p), (at + 2.0, p)]; keep[n] = at + 2.0; plan += [(at + 2.7, end)]; at += 2.7
    W = Wearer(shape, plan); H = W.H; H2 = max(1.7 * h, .017); c = cut(k, H2, flip); x = lay(c, k, H); stiff = lambda c: 1 + 14 * (c["collar"] < .055) + 3 * (c["hem"] < .022); make = lambda c, x: Cloth(x, c["uv"], c["tris"], c["part"], k["weight"], k["bend"], stiff(c), c["seams"], size=c["size"], layer=c["layer"], mid=H.head("spine03")[1])
    z = H.head("spine03")[2] - .03; belt = sash(H, z, .8, 2.0, k["chest"]); go = dict(dt=1 / 1800, own=.62 * H2, extra=belt, drag=2.0, thick=.006); C = make(c, x); C.run(4.2, W, stitch=lambda t: .45 * max(0, 1 - t / .7), **go); first = C.x.copy(); print("coarse", len(C.x), time.time() - t0, flush=True)
    f = cut(k, h, flip); F = make(f, finer(c["uv"], c["part"], c["tris"], C.x, f["uv"], f["part"])); still = Wearer(shape, [(0, end), (9, end)]); G = dict(dt=1 / 2600, own=.62 * h, extra=belt); F.run(1.2, still, drag=1.5, t0=5.0, **G); print("fine", len(F.x), time.time() - t0, flush=True); F.run(.4, still, drag=9.0, t0=6.2, **G); extra = {}
    t = 4.2
    for n, p in more: C.run(keep[n] - t, W, t0=t, **go); extra["pose_" + n] = finer(c["uv"], c["part"], c["tris"], C.x, f["uv"], f["part"]); t = keep[n]; print(n, time.time() - t0, flush=True)
    np.savez(out, x=F.x, uv=f["uv"], tris=f["tris"], part=f["part"], collar=f["collar"], hem=f["hem"], seam=f["seam"], edge=f["edge"], pairs=np.concatenate(f["seams"]), base=finer(c["uv"], c["part"], c["tris"], first, f["uv"], f["part"]), ring=np.array(belt.ring), body=still(5)[0][:len(W.k)], body_t=W.t, speed=np.linalg.norm(F.v, axis=1), **{"at_" + n: a for n, a in f["at"].items()}, n=f["n"], **extra); print("done", time.time() - t0, np.linalg.norm(F.v, axis=1).mean())


if __name__ == "__main__": main(*sys.argv[1:])
