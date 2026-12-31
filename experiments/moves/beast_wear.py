"""What the animals of beasts.py wear and carry: halter, pads, packs, the yoke of the ox, the horns of a water buffalo. Laid on the skin by looking for it from outside."""
import numpy as np
from mathutils import Vector
CLOTH, LEATHER, METAL, TRIM, WOOD, STRAW, SACK, HORN = 4, 5, 6, 7, 8, 9, 10, 11
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
class Wear:
    def __init__(o, s): o.s, o.v, o.t, o.uv, o.k, o.w = s, [], [], [], [], []; o.n = 0
    def weights(o, P, w):
        W = np.zeros((len(P), len(o.s.bones)))
        if isinstance(w, dict):
            for b, a in w.items(): W[:, o.s.ix[b]] = a
        else: V = o.s.raw["P"]; W = np.array([o.s.raw["W"][np.argsort(((V - p) ** 2).sum(1))[:3]].mean(0) for p in P])
        return W
    def add(o, P, T, uv, kind, w=None): P = np.asarray(P, float).reshape(-1, 3); o.v.append(P); o.t.append(np.asarray(T, int) + o.n); o.uv.append(np.asarray(uv, float).reshape(-1, 2)); o.k.append(np.full(len(P), kind)); o.w.append(o.weights(P, w)); o.n += len(P)
    def grid(o, P, kind, w=None, thick=0.):
        P = np.asarray(P, float); a, b = P.shape[:2]; I = np.arange(a * b).reshape(a, b); T = np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3); c = P.reshape(-1, 3); m = P[a // 2, b // 2] - c.mean(0); uv = np.stack(np.meshgrid(np.linspace(0, np.linalg.norm(np.diff(P[:, b // 2], axis=0), axis=1).sum(), a), np.linspace(0, np.linalg.norm(np.diff(P[a // 2], axis=0), axis=1).sum(), b), indexing="ij"), -1); o.add(P, T, uv, kind, w)
    def tube(o, pts, r, kind, sides=9, w=None, caps=True):
        pts = np.array(pts, float); r = np.broadcast_to(r, len(pts)); d = unit(np.gradient(pts, axis=0)); x = unit(np.cross(d, [.31, .17, .93])); y = np.cross(d, x); a = np.arange(sides) * 2 * np.pi / sides; P = pts[:, None] + r[:, None, None] * (x[:, None] * np.cos(a)[None, :, None] + y[:, None] * np.sin(a)[None, :, None]); k = len(pts); I = np.arange(k * sides).reshape(k, sides); J = np.roll(I, -1, 1); q = np.stack([I[:-1], J[:-1], J[1:], I[:-1], J[1:], I[1:]], -1).reshape(-1, 3); c = [[I[0, 0], I[0, j + 1], I[0, j]] for j in range(1, sides - 1)] + [[I[-1, 0], I[-1, j], I[-1, j + 1]] for j in range(1, sides - 1)] if caps else np.zeros((0, 3), int); o.add(P, np.r_[q, np.array(c, int).reshape(-1, 3)], np.stack(np.meshgrid(np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))], np.arange(sides) * float(r.mean()) * .7, indexing="ij"), -1), kind, w)
    def ball(o, c, size, kind, w=None, square=1., n=14):                            # a sack or bale: square < 1 makes it fuller in its corners
        a, b = np.meshgrid(np.linspace(0, 2 * np.pi, n * 2 + 1), np.linspace(.02, np.pi - .02, n), indexing="ij"); f = lambda v: np.sign(v) * abs(v) ** square; o.grid(np.stack([c[0] + size[0] * f(np.cos(a) * np.sin(b)), c[1] + size[1] * f(np.sin(a) * np.sin(b)), c[2] + size[2] * f(np.cos(b))], -1), kind, w)
    def done(o):
        v, t, uv, k, w = (np.concatenate(x) for x in (o.v, o.t, o.uv, o.k, o.w)); f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); n = np.zeros_like(v); [np.add.at(n, t[:, i], f) for i in range(3)]; q = np.round(v * 5000).astype(int); _, back = np.unique(np.c_[q, k], axis=0, return_inverse=True); back = back.ravel(); m = np.zeros((back.max() + 1, 3)); np.add.at(m, back, n); return dict(P=v, N=unit(m[back]), U=uv % 7.9, W=w, T=t, K=k)


def wear(s):
    P = s.raw["P"]; X = lambda b: s.rest[s.ix[b]]; h = s.rest[0, 2]; out = {}
    if s.k not in ("ox", "cow", "camel", "donkey", "goat"): return out
    def mid(y): q = P[(abs(P[:, 1] - y) < .06 * h) & (P[:, 2] > .55 * h)]; return (q[:, 2].max() + q[:, 2].min()) / 2 if len(q) else h
    def body(y, a, off, zc=None):
        o = Vector((0, y, mid(y) if zc is None else zc)); d = Vector((np.sin(a), 0, np.cos(a))); p = s.skin.ray_cast(o + d * 1.4 * h, -d); return np.array(o + d * .2 * h if p[0] is None else p[0]) + (np.array(p[1]) if p[0] is not None else np.array(d)) * off
    def soft(Q, times=3):
        for _ in range(times): R_ = Q.copy(); Q[1:-1] = (R_[:-2] + 2 * R_[1:-1] + R_[2:]) / 4; R_ = Q.copy(); Q[:, 1:-1] = (R_[:, :-2] + 2 * R_[:, 1:-1] + R_[:, 2:]) / 4
        return Q
    def cover(y0, y1, a1, off, na=29, ny=15): zs = [mid(y) for y in (y0, y1)]; return soft(np.array([[body(y, a, off, np.interp(y, (y0, y1), zs)) for a in np.linspace(a1, -a1, na)] for y in np.linspace(y0, y1, ny)]))
    def belt(w, y, wide, kind, off=.010, a0=0., a1=2 * np.pi): zc = mid(y); a = np.linspace(a1, a0, 49); Q = np.array([[body(y + d, q, off, zc) for q in a] for d in (-wide / 2, 0, wide / 2)]); w.grid(soft(Q, 1), kind)
    # halter: rings round the muzzle and behind the ears, straps along the cheeks
    H = X("Head"); ax = unit(s.muzzle - H); side = np.array([1., 0, 0]); up = np.cross(side, ax); long = np.linalg.norm(s.muzzle - H); hw = {"Head": 1.}; W = Wear(s); r = .011 if s.k != "goat" else .006
    def loop(f, off=.004, tilt=0.):
        o = H + ax * long * f; L = []
        for a in np.linspace(0, 2 * np.pi, 33): d = side * np.sin(a) + (up * np.cos(tilt) + ax * np.sin(tilt)) * np.cos(a); p = s.skin.ray_cast(Vector(o + d * .5 * h), Vector(-d), .5 * h); L.append(np.array(p[0]) + np.array(p[1]) * (off + r * .6) if p[0] is not None else o + d * .08 * h)
        L = np.array(L)
        for _ in range(2): L = (np.roll(L[:-1], 1, 0) + 2 * L[:-1] + np.roll(L[:-1], -1, 0)) / 4; L = np.r_[L, L[:1]]
        return L
    nose = loop(.72); W.tube(nose, r, LEATHER, 7, hw, False); back = loop(.12 if s.k != "camel" else .22, tilt=-.35); W.tube(back, r, LEATHER, 7, hw, False)
    for i in (8, 24): L = np.linspace(nose[i], back[i], 9); L = np.array([(lambda q, p: np.array(q[0]) + np.array(q[1]) * (.004 + r * .6))(s.skin.find_nearest(Vector(p)), p) for p in L]); W.tube(L, r, LEATHER, 7, hw)
    W.tube(H + ax * long * .74 + (nose[16] - H - ax * long * .72) * 1.0 + .022 * h * np.array([[0, np.cos(a), np.sin(a) - 1] for a in np.linspace(0, 2 * np.pi, 13)]), .0045, METAL, 6, hw, False); out["halter"] = W.done()
    if s.k in ("goat", "cow"): return out
    B = {"Spine1": 1.}
    if s.k == "ox":
        W = Wear(s); y = -.70; zc = mid(y); A = np.linspace(1.75, -1.75, 25); Q = np.array([body(y, a, .040, zc) for a in A]); Q[:, 1] = y - .05 * abs(np.sin(A))
        for _ in range(3): Q[1:-1] = (Q[:-2] + 2 * Q[1:-1] + Q[2:]) / 4
        w = {"Spine2": .75, "Neck": .25}; W.tube(Q, .038 - .012 * abs(np.linspace(-1, 1, 25)) ** 2, WOOD, 10, w); q = P[(abs(P[:, 1] - y) < .05) & (abs(P[:, 0]) < .06)]; low = q[:, 2].min() - .02; e = np.linspace(0, np.pi, 25); L = np.c_[Q[0][0] * np.cos(e) , np.full(25, y - .02), Q[0][2] - (Q[0][2] - low) * np.sin(e) ** .8]; L[0], L[-1] = Q[0], Q[-1]; W.tube(L, .012, STRAW, 7, w)
        for q in (Q[1], Q[-2]): W.tube(q + .03 * np.array([[0, np.cos(a), np.sin(a)] for a in np.linspace(0, 2 * np.pi, 13)]), .008, STRAW, 6, w, False)
        s.yoke = Q; out["yoke"] = W.done()
        W = Wear(s)                                                                # a water buffalo's horns: long, flat, swept back in a half moon
        for m in (1, -1): t = np.linspace(0, 1, 19); a = t * 2.35; r_ = .30; base = X("Head") + [.075 * m, .015, .10]; C = np.c_[base[0] + m * r_ * (np.sin(a) * .95), base[1] + r_ * (1 - np.cos(a)) * .80, base[2] + .10 * np.sin(a * .8) + .02 * t]; W.tube(C, .040 * (1 - t) ** .75 + .003, HORN, 10, hw)
        out["horns"] = W.done()
    else:
        c = dict(camel=(-.04, .34, .10), donkey=(.10, .24, 0.))[s.k]; y0 = c[0]; W = Wear(s); half = c[1] / 2 if s.k == "camel" else c[1]
        if s.k == "donkey":
            W.grid(cover(y0 - .24, y0 + .24, 1.30, .012), CLOTH); W.grid(cover(y0 - .245, y0 - .215, 1.32, .0135, ny=3), TRIM); W.grid(cover(y0 + .215, y0 + .245, 1.32, .0135, ny=3), TRIM); belt(W, y0, .045, LEATHER, .014); out["cloth"] = W.done()
            W = Wear(s); W.grid(cover(y0 - .24, y0 + .24, 1.30, .012), CLOTH); Q = np.array([[body(y, a, .02 + .045 * np.sin(np.pi * u) ** .5 * np.cos(min(abs(a) * 1.5, 1.57)) ** .6) for a in np.linspace(.95, -.95, 19)] for u, y in zip(np.linspace(0, 1, 13), np.linspace(y0 - .17, y0 + .17, 13))]); W.grid(Q, LEATHER, B); belt(W, y0, .045, LEATHER, .014); out["pad"] = W.done()
            for name in ("baskets", "sacks"):
                W = Wear(s); W.grid(cover(y0 - .24, y0 + .24, 1.30, .012), CLOTH); belt(W, y0, .045, LEATHER, .014); top = body(y0, 0, .02)[2]; wide = abs(body(y0, 1.45, .012)[0])
                for y in (y0 - .17, y0 + .17): W.tube([(m * (wide + .02) * np.sin(a), y, top - .16 + (.19) * np.cos(a)) for m in (1,) for a in np.linspace(-1.35, 1.35, 15)], .016, WOOD, 8, B)
                for m in (1, -1):
                    x = m * (wide + .185)
                    if name == "baskets":
                        z = np.linspace(0, 1, 9); a = np.linspace(0, 2 * np.pi, 29); rad = .15 + .035 * np.sin(z * 1.9); W.grid(np.array([[(x + r_ * np.cos(q), y0 + 1.35 * r_ * np.sin(q), top - .50 + .40 * u) for q in a] for u, r_ in zip(z, rad)])[:, ::-1], STRAW, B); W.grid(np.array([[(x + r_ * np.cos(q), y0 + 1.35 * r_ * np.sin(q), top - .13 + .05 * (1 - (r_ / .18) ** 2) + .012 * np.sin(q * 7 + r_ * 60)) for q in a] for r_ in np.linspace(.178, .001, 7)])[:, ::-1], CLOTH, B); W.tube([(x + .184 * np.cos(q), y0 + 1.35 * .184 * np.sin(q), top - .10) for q in a], .012, STRAW, 7, B, False)
                    else:
                        W.ball((x - m * .02, y0, top - .30), (.165, .30, .235), SACK, B, .72)
                        for y in (y0 - .13, y0 + .13): W.tube([(x - m * .02 + .172 * np.cos(q) * abs(np.cos(q)) ** -.28, y, top - .30 + .243 * np.sign(np.sin(q)) * abs(np.sin(q)) ** .72) for q in np.linspace(.01, 2 * np.pi - .01, 25)], .008, STRAW, 6, B, False)
                out[name] = W.done()
        else:
            top = body(y0, 0, .02)[2]; wide = abs(body(y0, 1.45, .012, 1.35)[0]); W.grid(cover(y0 - .20, y0 + .22, 1.45, .014), CLOTH); W.grid(cover(y0 - .205, y0 - .17, 1.47, .016, ny=3), TRIM); W.grid(cover(y0 + .19, y0 + .225, 1.47, .016, ny=3), TRIM); belt(W, y0, .06, LEATHER, .016); out["cloth"] = W.done()
            W = Wear(s); Q = np.array([[body(y, a, .03 + .05 * np.cos(min(abs(a) * 1.3, 1.57)) ** .6) for a in np.linspace(1.05, -1.05, 19)] for y in np.linspace(y0 - .16, y0 + .18, 11)]); W.grid(cover(y0 - .20, y0 + .22, 1.45, .014), CLOTH); W.grid(cover(y0 - .205, y0 - .17, 1.47, .016, ny=3), TRIM); W.grid(cover(y0 + .19, y0 + .225, 1.47, .016, ny=3), TRIM); W.grid(soft(Q), TRIM, B); belt(W, y0, .06, LEATHER, .016); out["pad"] = W.done()
            W = Wear(s); W.grid(cover(y0 - .20, y0 + .22, 1.45, .014), CLOTH); belt(W, y0, .06, LEATHER, .016)
            for m in (1, -1):
                x = m * (wide + .17); W.tube([(m * (wide * .55), y0 - .52, top - .05), (m * (wide + .05), y0 - .52, top - .32)], .020, WOOD, 8, B); W.tube([(m * wide, y0 - .62, top - .30), (m * wide, y0 + .66, top - .30)], .022, WOOD, 8, B); W.ball((x, y0 + .02, top - .42), (.20, .52, .30), SACK, B, .62)
                for y in (y0 - .28, y0 + .02, y0 + .32): W.tube([(x + .208 * np.sign(np.cos(q)) * abs(np.cos(q)) ** .62, y, top - .42 + .31 * np.sign(np.sin(q)) * abs(np.sin(q)) ** .62) for q in np.linspace(0, 2 * np.pi, 29)], .010, STRAW, 6, B, False)
            for i, (dx, dz, k) in enumerate(((-.10, .10, TRIM), (.10, .10, CLOTH), (0, .24, TRIM))): W.tube([(q, y0 + .02 + dx * 1.0, top + dz) for q in np.linspace(-.42, .42, 9)], [.07, .082, .085, .085, .080, .085, .085, .082, .07], k, 14, B)
            out["pack"] = W.done()
    return out
