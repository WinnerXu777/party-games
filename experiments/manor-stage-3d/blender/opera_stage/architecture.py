"""Buildings: tiled hip-and-gable roofs, bracket sets, columns, the carved stage base, paving, walls, gate."""
import math
import numpy as np
from . import kit
from .kit import Builder, Geo, T, S, Rx, Ry, Rz, rbox, revolve, tube, extrude, sheet, around, beam, ball, join, scrollwork, scatter, frame, unit

PI = math.pi
rng = np.random.default_rng(7)
TPL = {}                                                           # shared template objects


# ------------------------------------------------------------------ roof
class Roof:
    """Xieshan (歇山) roof surface: concave slopes, gables on the short sides, eaves sweeping up at the corners.

    a, b   half size of the eave rectangle        g   half distance between the gables
    h      rise from eave to ridge                lift, reach   how far corners rise and push out
    """
    def __init__(self, cx, cy, z0, a, b, g, h, lift=0.9, reach=0.35, span=2.6):
        self.c = np.array([cx, cy]); self.z0, self.a, self.b, self.g, self.h, self.lift, self.reach, self.span = z0, a, b, g, h, lift, reach, min(span, 0.62 * min(a, b) + 0.4)

    def rise(self, t): t = np.clip(t, 0, 1); return self.h * (0.52 * t + 0.48 * t * t)

    def side(self, k, s, d):
        """Point on slope k (0 south, 1 east, 2 north, 3 west): s along the eave, d plan distance in from the eave."""
        half, run = (self.a, self.b) if k % 2 == 0 else (self.b, self.a)
        s = np.asarray(s, float); d = np.asarray(d, float); z = self.z0 + self.rise(d / self.b)
        c = np.clip(1 - np.maximum(half - np.abs(s), d) / self.span, 0, 1); z = z + self.lift * c ** 2.3; push = self.reach * c ** 1.7
        u = s + np.sign(s) * push; w = run - d + push
        x, y = {0: (u, -w), 1: (w, u), 2: (-u, w), 3: (-w, -u)}[k]
        return np.stack(np.broadcast_arrays(x + self.c[0], y + self.c[1], z), -1)

    def top(self, k): return self.b if k % 2 == 0 else self.a - self.g          # plan depth of a slope

    def limit(self, k, s):
        """How far in from the eave the slope runs at s before it meets the hip (or the ridge)."""
        half = self.a if k % 2 == 0 else self.b; inn = half - np.abs(s)
        return np.where(np.abs(s) <= self.g, self.b, np.minimum(inn, self.b)) if k % 2 == 0 else np.minimum(inn, self.top(k))


def tile_templates(coll):
    if "cover" in TPL: return
    def shell(r0, r1, L, a0, a1, th, n=8, bow=0.0, lip=0.0):
        """Tapered curved tile lying along +Y (uphill), rounded front lip."""
        def f(U, V):
            an = a0 + (a1 - a0) * U; r = r0 + (r1 - r0) * V; return r * np.cos(an), (V - 0.0) * L, r * np.sin(an) + bow
        o = sheet(f, n, 1); i = sheet(lambda U, V: ((r0 + (r1 - r0) * V - th) * np.cos(a0 + (a1 - a0) * U), V * L, (r0 + (r1 - r0) * V - th) * np.sin(a0 + (a1 - a0) * U) + bow), n, 1)
        m = n + 1; front = [[2 * k, 2 * (k + 1), 2 * (k + 1) + 2 * m, 2 * k + 2 * m] for k in range(n)]
        g = join([o, i]); g.q = np.vstack([o.q[:, ::-1], i.q + len(o.v), np.array(front)]); g.uv = None; g.pc = g.v.copy(); return g
    def tpl(name, build):
        b = Builder("tpl_" + name); build(b); TPL[name] = b.build(coll, 40)
    tpl("cover", lambda b: b.add(shell(0.072, 0.064, 0.225, 0.0, PI, 0.013), "roof_tile", rnd=0))
    tpl("pan", lambda b: b.add(shell(0.17, 0.165, 0.235, 1.25 * PI, 1.75 * PI, 0.012, 6, bow=0.135), "roof_tile", rnd=0))
    def eave_cover(b):                                             # 瓦当: round end cap with a moulded boss
        b.add(shell(0.073, 0.066, 0.25, 0.0, PI, 0.014), "roof_tile", rnd=0)
        cap = revolve([(0.0, 0.012), (0.012, 0.016), (0.026, 0.006), (0.034, 0.006), (0.040, 0.013), (0.046, 0.006), (0.060, 0.006), (0.066, 0.017), (0.078, 0.017), (0.080, 0.010), (0.080, -0.010), (0.0, -0.010)], 24)
        b.add(cap, "roof_tile", T(0, 0.0, 0.0), Rx(PI / 2), rnd=0)
        for k in range(8): b.add(ball(0.0065, seg=6, rings=4), "roof_tile", T(0.050 * math.cos(k * PI / 4), -0.008, 0.050 * math.sin(k * PI / 4)), rnd=0)
    tpl("eave_cover", eave_cover)
    def drip(b):                                                   # 滴水: scalloped drip tongue
        b.add(shell(0.17, 0.165, 0.25, 1.25 * PI, 1.75 * PI, 0.012, 6, bow=0.135), "roof_tile", rnd=0)
        xs = np.linspace(-0.118, 0.118, 13); up = 0.135 - np.sqrt(0.17 ** 2 - xs ** 2); lo = up - 0.085 * np.cos(xs / 0.118 * PI / 2) ** 0.8 - 0.012 - 0.010 * np.cos(xs / 0.118 * PI * 2.5) ** 2
        b.add(extrude(np.r_[np.stack([xs, lo], 1), np.stack([xs[::-1], up[::-1]], 1)], 0.014, 0.003), "roof_tile", Rx(-0.22), rnd=0)
    tpl("drip", drip)
    def rafter(b): b.add(revolve([(0.0, 0), (0.036, 0.0), (0.041, 0.005), (0.041, 1.0), (0.0, 1.0)], 12), "timber_red", Rx(-PI / 2), rnd=0); b.add(revolve([(0, -0.003), (0.030, -0.002), (0.033, 0.002)], 12), "paint_green", Rx(-PI / 2), rnd=0)
    tpl("rafter", rafter)
    def flying(b): b.add(rbox(0.062, 1.0, 0.066, 0.005), "timber_red", T(0, 0.5, 0), rnd=0); b.add(rbox(0.050, 0.006, 0.054, 0.002), "paint_green", T(0, -0.001, 0), rnd=0)
    tpl("flying", flying)
    def beast(b):                                                  # 走兽: small seated ridge guardian
        for g, m in ((ball(0.050, 0.065, 0.075), (T(0, 0.03, 0.10),)), (ball(0.036, 0.042, 0.040), (T(0, -0.03, 0.20),)), (ball(0.020, 0.030, 0.018), (T(0, -0.068, 0.190),)), (rbox(0.09, 0.17, 0.03, 0.006), (T(0, 0.01, 0.015),))): b.add(g, "roof_tile", *m, rnd=0)
        for sx in (-1, 1):
            b.add(tube([(sx * 0.026, -0.030, 0.11), (sx * 0.030, -0.052, 0.06), (sx * 0.030, -0.055, 0.02)], 0.014, 6), "roof_tile", rnd=0); b.add(tube([(sx * 0.018, -0.02, 0.228), (sx * 0.030, 0.0, 0.262)], [0.010, 0.003], 6), "roof_tile", rnd=0)
        b.add(tube([(0, 0.08, 0.06), (0, 0.125, 0.12), (0, 0.10, 0.19), (0, 0.075, 0.17)], [0.018, 0.016, 0.012, 0.006], 6), "roof_tile", rnd=0)
    tpl("beast", beast)


def lay_tiles(name, R, coll, detail=True, pitch=0.21, course=0.165):
    """Courses of pan and cover tiles on all four slopes, plus end caps, rafters and boards."""
    cov, pan, ecap, drp, raf, fly = [], [], [], [], [], []
    for k in range(4):
        half = R.a if k % 2 == 0 else R.b; n = int(round(2 * half / pitch)); st = 2 * half / n
        for i in range(n + 1):
            for cover in (True, False):
                if not cover and i == n: continue
                s = -half + (i + (0.0 if cover else 0.5)) * st; s = np.clip(s, -half + 0.03, half - 0.03); lim = float(R.limit(k, s)); d = np.linspace(0, max(lim, 0.02), 90); P = R.side(k, np.full(90, s), d)
                L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; m = max(1, int(L[-1] / course)); q = np.arange(m) * course
                pts = np.stack([np.interp(q, L, P[:, j]) for j in range(3)], 1); nxt = np.stack([np.interp(np.minimum(q + 0.06, L[-1] + 0.0), L, P[:, j]) for j in range(3)], 1); prv = np.stack([np.interp(np.maximum(q - 0.06, 0), L, P[:, j]) for j in range(3)], 1)
                up = nxt - prv; dn = np.interp(q, L, d); e = R.side(k, np.full(m, s + 0.02), dn) - R.side(k, np.full(m, s - 0.02), dn)
                for j in range(m):
                    y = unit(up[j]); x = e[j] - y * np.dot(e[j], y); x = unit(x); z = np.cross(x, y); w = rng.normal(0, 1, 4)
                    tilt = 0.075 if cover else 0.06; M = frame(pts[j] + z * ((0.048 if cover else 0.0) + 0.003 * w[0]) + x * 0.004 * w[1], x, y, z) @ Rx(-tilt) @ Rz(0.018 * w[2]) @ Ry(0.02 * w[3])
                    if j == 0 and detail: (ecap if cover else drp).append(M @ T(0, -0.045, 0))
                    else: (cov if cover else pan).append(M)
        if detail:                                                  # rafters: round ones below, square flying ones to the edge, fanned at corners
            nr = int(round(2 * (half + R.reach) / 0.235)); inset = min(1.55, R.top(k) * 0.8)
            for i in range(nr + 1):
                s = (-half + 0.05) + (2 * half - 0.1) * i / nr; lim = half - inset * 0.92; si = np.sign(s) * (lim + (abs(s) - lim) * 0.16) if abs(s) > lim else s
                E = R.side(k, s, 0.07); I = R.side(k, si, inset); Q = R.side(k, s + (si - s) * 0.33, inset * 0.33); down = np.array([0, 0, -1.0])
                for A, B, dz, lst in ((Q + (Q - I) * 0.05, I, 0.150, raf), (E, Q + (I - Q) * 0.35, 0.082, fly)):
                    A = A + down * dz; B = B + down * dz; y = unit(B - A); x = unit(np.cross(y, [0, 0, 1.0])); z = np.cross(x, y); lst.append(frame(A, x, y, z) @ S(1, np.linalg.norm(B - A), 1))
    for nm, lst in (("cover", cov), ("pan", pan), ("eave_cover", ecap), ("drip", drp), ("rafter", raf), ("flying", fly)):
        if lst: scatter(f"{name}_{nm}", TPL[nm], lst, coll)
    b = Builder(name + "_boards")                                   # roof boards (seen from below) and bedding (seen between tiles)
    for k in range(4):
        half = R.a if k % 2 == 0 else R.b
        def surf(dz):
            def f(U, V):
                s = (U * 2 - 1) * half; lim = R.limit(k, s) if k % 2 else np.minimum(np.where(np.abs(s) <= R.g, R.b, half - np.abs(s)), R.b); P = R.side(k, s, V * lim); return P[..., 0], P[..., 1], P[..., 2] + dz
            return f
        u = sheet(surf(-0.045), 72, 14); lo = u.warp(lambda v: v + np.array([0, 0, 0.0])); lo.q = lo.q[:, ::-1]; lo.pc = lo.v[:, [1, 2, 0]] if k % 2 == 0 else lo.v[:, [0, 2, 1]]; lo.uv = None; b.add(lo, "timber_red", T(0, 0, -0.012)); b.add(u, "soil")
        if detail:
            s = np.linspace(-half, half, 60); P = R.side(k, s, 0.02); b.add(tube(P + np.array([0, 0, -0.045]), 0.028, 4, up=(0, 0, 1)), "timber_red"); P = R.side(k, s, 0.52); b.add(tube(P + np.array([0, 0, -0.105]), 0.022, 4), "timber_red")
    b.build(coll)


def ridge_dragon(b, M, s=1.0):
    """正吻: scrolled fish-dragon finial that bites the end of the main ridge; +X points outward."""
    t = np.linspace(0, 1, 30); body = np.stack([0.02 + 0.26 * np.sin(t * PI * 0.95) - 0.05 * t, np.zeros(30), 0.05 + 0.74 * t], 1); tail = kit.spiral(-0.02, 0.80, 0.17, 0.03, 0.15, 1.35, 30); path = np.vstack([body[:-2], tail[::1]])
    path = np.vstack([np.stack([np.interp(np.linspace(0, 1, 50), np.linspace(0, 1, len(path)), path[:, j]) for j in range(3)], 1)]); r = 0.165 * (1 - 0.74 * np.linspace(0, 1, 50) ** 0.9); G = [tube(path, r, 12, squash=0.80)]
    G += [ball(0.19, 0.13, 0.17).at(T(-0.02, 0, 0.13)), ball(0.11, 0.085, 0.062).at(T(-0.19, 0, 0.19)), ball(0.10, 0.075, 0.045).at(T(-0.18, 0, 0.05)), tube([(-0.02, 0, 0.19), (0.02, 0, 0.29), (0.10, 0, 0.33)], [0.03, 0.02, 0.006], 6)]
    for sy in (-1, 1): G += [ball(0.030, seg=8, rings=6).at(T(-0.12, sy * 0.098, 0.215)), tube(kit.spiral(0.05, 0.14, 0.085, 0.015, 0.4, 1.3, 24) + np.array([0, sy * 0.128, 0.03]), np.linspace(0.024, 0.010, 24), 6)]
    for k in range(9):
        i = 6 + k * 4; p = path[i]; q = path[min(i + 1, 49)] - path[i - 1]; o = unit(np.array([q[2], 0, -q[0]])); G.append(tube([p + o * r[i] * 0.6, p + o * (r[i] + 0.055) + unit(q) * 0.05], [0.036, 0.008], 6))
    b.add(join(G), "roof_tile", M, S(s))


def ridges(name, R, coll, scale=1.0, beasts=4):
    """Main ridge with openwork band and dragons, gable ridges, hip ridges with guardians, and the gables themselves."""
    b = Builder(name + "_ridges"); cx, cy = R.c; zr = R.z0 + R.h; k = scale; L = 2 * R.g + 0.10
    prof = [(0.115, -0.10), (0.115, 0.06), (0.150, 0.075), (0.150, 0.105), (0.085, 0.13), (0.075, 0.36), (0.115, 0.385), (0.125, 0.42), (0.10, 0.445), (0.075, 0.455), (0.066, 0.50), (0.036, 0.53), (0.0, 0.54)]; prof = [(x * k, z * k) for x, z in prof]
    t = np.linspace(-1, 1, 41); sway = 0.10 * k * np.abs(t) ** 2.4
    for sg in (-1, 1):
        P = np.array(prof); X, I = np.meshgrid(t, np.arange(len(P)), indexing="ij"); v = np.stack([cx + X * L / 2, cy + sg * P[I, 0], zr + P[I, 1] + np.interp(X, t, sway)], -1).reshape(-1, 3); n = len(P)
        i, j = np.meshgrid(np.arange(40), np.arange(n - 1), indexing="ij"); f = lambda a_, b_: (a_ * n + b_).ravel(); q = np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1); b.add(Geo(v, q if sg < 0 else q[:, ::-1], pc=v[:, [1, 2, 0]]), "roof_tile", rnd=0.3)
        sc = scrollwork(L * 0.90, 0.21 * k, max(6, int(L / 0.36)), 0.011 * k, 5); b.add(sc.warp(lambda v: v + np.stack([0 * v[:, 0], 0 * v[:, 0], np.interp(v[:, 0] / (L / 2), t, sway)], 1)), "roof_tile", T(cx, cy + sg * 0.081 * k, zr + 0.245 * k), rnd=0.7)
    for sx in (-1, 1): ridge_dragon(b, T(cx + sx * L / 2, cy, zr + 0.06 * k) @ S(sx, 1, 1), 1.02 * k)
    def ridge_line(P, w, h, mat="roof_tile"):
        """Ridge of stacked courses following a polyline."""
        P = np.asarray(P); tn = np.gradient(P, axis=0); tn /= np.linalg.norm(tn, axis=1, keepdims=True); sd = np.cross(tn, [0, 0, 1.0]); sd /= np.linalg.norm(sd, axis=1, keepdims=True); up = np.cross(sd, tn)
        pr = np.array([(-1.15, -0.35), (-1.15, 0.12), (-1.3, 0.16), (-1.3, 0.28), (-0.85, 0.34), (-0.80, 0.66), (-1.0, 0.72), (-0.9, 0.86), (-0.5, 0.98), (0, 1.02), (0.5, 0.98), (0.9, 0.86), (1.0, 0.72), (0.80, 0.66), (0.85, 0.34), (1.3, 0.28), (1.3, 0.16), (1.15, 0.12), (1.15, -0.35)]); m = len(pr); n = len(P)
        v = (P[:, None] + sd[:, None] * (pr[None, :, 0, None] * w / 2) + up[:, None] * (pr[None, :, 1, None] * h)).reshape(-1, 3); L_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
        i, j = np.meshgrid(np.arange(n - 1), np.arange(m - 1), indexing="ij"); f = lambda a_, b_: (a_ * m + b_).ravel(); pc = np.stack([np.tile(pr[:, 0] * w, n), np.tile(pr[:, 1] * h, n), np.repeat(L_, m)], 1)
        b.add(Geo(v, np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1)[:, ::-1], g=[list(range(m)), [(n - 1) * m + q for q in range(m)][::-1]], pc=pc), mat); return tn, up
    zg = float(R.rise((R.a - R.g) / R.b)); dg = R.a - R.g
    for sx in (-1, 1):
        for sy in (-1, 1):                                          # gable ridges down the front and back slopes, then hip ridges to the corners
            face = 0 if sy < 0 else 2; s = sx * R.g * (1 if face == 0 else -1); d = np.linspace(R.b, dg * 0.96, 22); P = R.side(face, np.full(22, s), d) + np.array([0, 0, 0.04]); ridge_line(P, 0.17 * k, 0.24 * k)
            b.add(ball(0.10 * k, 0.12 * k, 0.12 * k), "roof_tile", T(*(P[-1] + np.array([0, sy * 0.06, 0.16 * k]))))
            d = np.linspace(dg, -0.10, 34); sc = sx * (R.a - np.maximum(d, 0)) * (1 if face == 0 else -1); H = R.side(face, sc, np.maximum(d, 0)); ext = np.maximum(-d, 0)[:, None] * np.array([sx, sy, 0.55]); H = H + ext * 1.2 + np.array([0, 0, 0.02]); tn, up = ridge_line(H, 0.18 * k, 0.25 * k)
            tip = H[-1]; o = unit(np.array([sx, sy, 0.0])); t2 = np.linspace(0, 1, 16); horn = tip + np.outer(t2 * 0.50 * k, o) + np.outer((0.10 + 0.52 * t2 ** 2.0) * k, [0, 0, 1.0]); b.add(tube(horn, np.linspace(0.075, 0.014, 16) * k, 8, squash=1.15), "roof_tile")
            b.add(tube(np.stack([horn[-1] + o * (0.05 * math.cos(a) - 0.05) * k + np.array([0, 0, 0.05 * math.sin(a) * k]) for a in np.linspace(0, 1.5 * PI, 14)]), np.linspace(0.014, 0.006, 14) * k, 6), "roof_tile")
            ang = math.atan2(sy, sx) + PI / 2
            for q in range(beasts): i = 31 - 3 * q; TPL.setdefault("_beasts", []).append(T(*(H[i] + up[i] * 0.235 * k)) @ Rz(ang) @ S(1.05 * k))
        x = cx + sx * (R.g - 0.10); y = np.linspace(-1, 1, 41); half = R.b - dg; top = R.z0 + R.rise(1 - np.abs(y) * half / R.b); base = R.z0 + zg     # gable wall, bargeboards, hanging fish
        v = np.r_[np.stack([np.full(41, x), cy + y * half, np.full(41, base - 0.15)], 1), np.stack([np.full(41, x), cy + y * half, top], 1)]; q = np.stack([np.arange(40), np.arange(1, 41), np.arange(42, 82), np.arange(41, 81)], 1); b.add(Geo(v, q if sx > 0 else q[:, ::-1], pc=v[:, [0, 2, 1]]), "lacquer_red", rnd=0.4)
        for off, w, mat in ((0.115, 0.30, "lacquer_red"), (0.145, 0.045, "gold")):
            o_ = np.stack([np.full(41, x + sx * off), cy + y * half, top - 0.02], 1); i_ = o_ - np.array([0, 0, w * k]); bk = o_ - np.array([sx * 0.05, 0, 0]); ik = i_ - np.array([sx * 0.05, 0, 0]); v = np.vstack([i_, o_, bk, ik]); q = np.vstack([np.stack([np.arange(40) + r * 41, np.arange(1, 41) + r * 41, np.arange(1, 41) + ((r + 1) % 4) * 41, np.arange(40) + ((r + 1) % 4) * 41], 1) for r in range(4)]); b.add(Geo(v, q if sx > 0 else q[:, ::-1], pc=v[:, [0, 2, 1]]), mat)
        sw = scrollwork(half * 0.95, (R.h - zg) * 0.42, 4, 0.017 * k, 6); b.add(sw, "gold", T(x + sx * 0.02, cy, base + (R.h - zg) * 0.26), Rz(PI / 2)); b.add(join([ball(0.09 * k, 0.03, 0.15 * k), ball(0.045 * k, 0.03, 0.07 * k).at(T(0, 0, -0.18 * k))]), "gold", T(x + sx * 0.15, cy, R.z0 + R.h - 0.36 * k), Rz(PI / 2))
        for q in range(3): b.add(revolve([(0, 0), (0.045 * k, 0.0), (0.045 * k, 0.012), (0.02 * k, 0.03), (0, 0.034)], 12), "gold", T(x + sx * 0.14, cy, R.z0 + R.h - (0.22) * k + 0.0), Ry(sx * PI / 2), T(0, (q - 1) * 0.16 * k, 0))
    b.build(coll)
    if beasts and TPL.get("_beasts"): scatter(name + "_beasts", TPL["beast"], TPL.pop("_beasts"), coll)


# ------------------------------------------------------------------ bracket sets
def arm(L, h=0.105, w=0.078, nose=0.0):
    """Bracket arm (拱): flat top, ends cut in the traditional curve. nose > 0 adds a slanted beak (昂) at +X."""
    c = h * 0.95
    right = [(L / 2 - c * 1.25 + c * 1.25 * math.sin(a), -h / 2 + h * 0.68 * (1 - math.cos(a))) for a in np.linspace(0, PI / 2, 7)] + [(L / 2, h / 2)]
    if nose: right = [(L / 2 - 0.05, -h / 2), (L / 2 + nose * 0.55, -h * 0.95), (L / 2 + nose, -h * 1.55), (L / 2 + nose * 1.02, -h * 1.38), (L / 2 + nose * 0.62, -h * 0.25), (L / 2 + 0.03, h / 2)]
    left = [(-x, z) for x, z in ([(L / 2 - c * 1.25 + c * 1.25 * math.sin(a), -h / 2 + h * 0.68 * (1 - math.cos(a))) for a in np.linspace(0, PI / 2, 7)] + [(L / 2, h / 2)])][::-1]
    return extrude(right + left, w, 0.007)

def block(w=0.105, h=0.070):
    """Bearing block (斗): square top, waisted foot."""
    return join([rbox(w, w, h * 0.55, 0.005).at(T(0, 0, h * 0.225)), revolve([(w * 0.50, -0.0), (w * 0.60, h * 0.20), (w * 0.70, h * 0.52)], 4, PI / 4).at(T(0, 0, -h * 0.5))])

def bracket_template(coll, name="dougong", tiers=2):
    """One complete bracket set; +Y is the inside, -Y the street side."""
    if name in TPL: return TPL[name]
    b = Builder("tpl_" + name); A, B, D = "paint_a", "paint_b", "paint_red"
    b.add(rbox(0.23, 0.23, 0.085, 0.008), B, T(0, 0, 0.115), rnd=0.1); b.add(revolve([(0.115, 0), (0.125, 0.03), (0.163, 0.078)], 4, PI / 4), B, rnd=0.1)
    z = 0.200
    for q in range(tiers):
        L = 0.56 + 0.30 * q; y0 = 0.0; b.add(arm(L), A, T(0, 0, z), rnd=0.1); reach = 0.24 * (q + 1); b.add(arm(2 * reach + 0.10, nose=0.17), A, T(0, 0, z + 0.002), Rz(-PI / 2), rnd=0.1)
        for sx in (-1, 0, 1): b.add(block(), B, T(sx * (L / 2 - 0.055), 0, z + 0.088), rnd=0.1)
        for sy in (-1, 1): b.add(block(), B, T(0, sy * (reach - 0.0), z + 0.088), rnd=0.1)
        if q > 0:
            for sy in (-1, 1): b.add(arm(0.50), A, T(0, sy * 0.24, z), rnd=0.1); [b.add(block(), B, T(sx * 0.195, sy * 0.24, z + 0.088), rnd=0.1) for sx in (-1, 1)]
        z += 0.170
    for y in [0.24 * k for k in range(-tiers, tiers + 1)]: b.add(arm(0.72 if abs(y) == 0.24 * tiers else 0.9), A, T(0, y, z), rnd=0.1); [b.add(block(), B, T(sx * 0.30, y, z + 0.088), rnd=0.1) for sx in (-1, 0, 1)]
    b.add(rbox(0.075, 0.24 * tiers * 2 + 0.34, 0.12, 0.006), D, T(0, 0, z), rnd=0.1)
    TPL[name] = b.build(coll); return TPL[name]


# ------------------------------------------------------------------ columns, frames, joinery
def column(b, x, y, z0, z1, r=0.21, mat="lacquer_red", base="bluestone", bh=0.30):
    """Lacquered column with slight entasis on a carved drum plinth."""
    H = z1 - z0 - bh; t = np.linspace(0, 1, 9); b.add(revolve([(r * (1.0 - 0.09 * u ** 2), z0 + bh + H * u) for u in t], 40), mat)
    q = r * 1.30; pr = [(q * 1.22, 0), (q * 1.22, 0.05), (q * 1.12, 0.065), (q * 1.02, 0.075), (q * 1.10, 0.10), (q * 1.20, 0.15), (q * 1.17, 0.20), (q * 1.05, 0.245), (q * 0.93, 0.262), (q * 0.93, 0.285), (q * 0.88, 0.30), (r * 0.9, 0.30)]
    b.add(revolve([(a, z0 + c * bh / 0.30) for a, c in pr], 48), base); b.add(rbox(q * 2.75, q * 2.75, 0.08, 0.012), base, T(x * 0, y * 0, z0 + 0.0)); n0 = len(b.items) - 3
    for k in range(24): a = k * PI / 12; b.add(ball(0.012, seg=6, rings=4), base, T((q * 1.10) * math.cos(a), (q * 1.10) * math.sin(a), z0 + 0.225 * bh / 0.30), rnd=0.5); b.add(ball(q * 0.115, 0.012, 0.035, 8, 6), base, T((q * 1.185) * math.cos(a), (q * 1.185) * math.sin(a), z0 + 0.145 * bh / 0.30), Rz(a + PI / 2), rnd=0.5)
    for zz, w in ((z1 - 0.30, 0.02), (z1 - 0.10, 0.02)): b.add(revolve([(r * 0.90, zz - w), (r * 0.965, zz - w * 0.6), (r * 0.965, zz + w * 0.6), (r * 0.90, zz + w)], 40), "gold")
    for i in range(n0, len(b.items)): g, m, q_ = b.items[i]; b.items[i] = (g.at(T(x, y, 0)), m, q_)

def painted_beam(b, x0, x1, y, z, h, d, inner=True):
    """Architrave whose faces carry the beam painting."""
    L = x1 - x0; b.add(rbox(L, d, h, 0.02, 2), "timber_red", T((x0 + x1) / 2, y, z))
    for sg in (-1, 1) if inner else (-1,):
        g = sheet(lambda U, V: (x0 + U * L, np.full_like(U, y + sg * (d / 2 + 0.003)), z - h * 0.47 + V * h * 0.94), 24, 1); g.pc = g.v[:, [1, 2, 0]]
        if sg > 0: g.q = g.q[:, ::-1]
        b.add(g, "beam_art")

def sparrow_brace(w=0.62, h=0.34, th=0.05):
    """雀替: carved corner brace under a beam; origin at the corner, extends +X and -Z."""
    a = np.linspace(0, 1, 15); low = [(w * (1 - t), -h * (0.18 + 0.82 * t ** 1.6) - 0.018 * math.sin(t * 5 * PI)) for t in a]; pts = [(0, 0), *[(0, -h)][::-1], *low[::-1], (w, 0)]; sc = scrollwork(w * 0.74, h * 0.50, 3, 0.010, 6)
    return extrude(pts, th, 0.006), join([sc.at(T(w * 0.42, sg * th * 0.5, -h * 0.30), Ry(0.18)) for sg in (-1, 1)])

def lattice(w, h, pattern="step", t=0.018, d=0.03, frame_w=0.055):
    """Window or door lattice in the XZ plane, centred. Patterns: step (步步锦), ice (冰裂纹), grid, meander."""
    G = [rbox(w, d * 1.5, frame_w, 0.005).at(T(0, 0, sg * (h - frame_w) / 2)) for sg in (-1, 1)] + [rbox(frame_w, d * 1.5, h - 2 * frame_w, 0.005).at(T(sg * (w - frame_w) / 2, 0, 0)) for sg in (-1, 1)]
    W, H = w - 2 * frame_w, h - 2 * frame_w
    def bar(x0, z0, x1, z1, k=1.0):
        L = math.hypot(x1 - x0, z1 - z0)
        if L > 0.01: G.append(rbox(L + t * 0.5, d, t * k, 0.003).at(T((x0 + x1) / 2, 0, (z0 + z1) / 2), Ry(-math.atan2(z1 - z0, x1 - x0))))
    if pattern == "grid":
        nx, nz = max(2, round(W / 0.11)), max(2, round(H / 0.11)); [bar(-W / 2 + W * i / nx, -H / 2, -W / 2 + W * i / nx, H / 2) for i in range(1, nx)]; [bar(-W / 2, -H / 2 + H * i / nz, W / 2, -H / 2 + H * i / nz) for i in range(1, nz)]
    elif pattern == "step":
        for k in range(1, 4):
            q = k / 4; x, z = W / 2 * (1 - q), H / 2 * (1 - q); [bar(-x, sg * z, x, sg * z) for sg in (-1, 1)]; [bar(sg * x, -z, sg * x, z) for sg in (-1, 1)]; x0, z0 = W / 2 * (1 - q + 0.25), H / 2 * (1 - q + 0.25)
            for sg in (-1, 1):
                for f in ((-0.5, 0.5) if k % 2 else (0.0,)): bar(f * x, sg * z, f * x, sg * z0); bar(sg * x, f * z, sg * x0, f * z)
        bar(-W / 8, 0, W / 8, 0); bar(0, -H / 8, 0, H / 8)
    elif pattern == "meander":
        n = max(2, round(W / 0.16)); s = W / n
        for i in range(n):
            x = -W / 2 + i * s; bar(x, -H / 2, x, H / 2); bar(x, H * 0.25, x + s * 0.7, H * 0.25); bar(x + s * 0.7, H * 0.25, x + s * 0.7, -H * 0.25); bar(x + s * 0.7, -H * 0.25, x + s * 0.3, -H * 0.25)
    else:                                                           # cracked ice: jittered Voronoi edges
        from scipy.spatial import Voronoi
        r = np.random.default_rng(int(w * 1000 + h * 77)); nx, nz = max(3, round(W / 0.17)), max(3, round(H / 0.17)); p = np.array([((i + 0.5 + r.uniform(-0.42, 0.42)) / nx * W - W / 2, (j + 0.5 + r.uniform(-0.42, 0.42)) / nz * H - H / 2) for i in range(nx) for j in range(nz)])
        p = np.vstack([p] + [p * np.array(m) + np.array(o) for m, o in (((-1, 1), (W, 0)), ((-1, 1), (-W, 0)), ((1, -1), (0, H)), ((1, -1), (0, -H)))]); vo = Voronoi(p)
        for a, c in vo.ridge_vertices:
            if a < 0 or c < 0: continue
            A, C = vo.vertices[a], vo.vertices[c]
            if max(abs(A[0]), abs(C[0])) < W / 2 + 0.01 and max(abs(A[1]), abs(C[1])) < H / 2 + 0.01: bar(*A, *C)
    return join(G)

def window(b, M, w, h, pattern="step", wood="timber", glow="window_paper", lit=True):
    """Lattice window with glowing paper; M maps the XZ plane (front = -Y) to the wall."""
    b.add(lattice(w, h, pattern), wood, M); g = rbox(w - 0.04, 0.006, h - 0.04, 0.001); b.add(g, glow if lit else "board_dark", M, T(0, 0.018, 0))
    f = 0.075
    for sg in (-1, 1): b.add(rbox(w + 2 * f + 0.10, 0.13, f, 0.008), wood, M, T(0, 0.02, sg * (h / 2 + f / 2))); b.add(rbox(f, 0.11, h, 0.008), wood, M, T(sg * (w / 2 + f / 2), 0.02, 0))
    b.add(rbox(w + 0.30, 0.20, 0.045, 0.008), wood, M, T(0, -0.02, -h / 2 - f - 0.02))

def baluster_rail(b, p0, p1, h=0.92, z=0.0, posts=True, mat="lacquer_red", gap=1.55):
    """Timber railing: turned posts with lotus finials, moulded rails and a meander lattice between."""
    p0 = np.array([*p0, z], float); p1 = np.array([*p1, z], float); L = np.linalg.norm(p1 - p0); n = max(1, round(L / gap)); d = (p1 - p0) / L; a = math.atan2(d[1], d[0]); s = L / n
    for i in range(n + 1):
        if not posts: break
        p = p0 + d * s * i; b.add(rbox(0.115, 0.115, h + 0.06, 0.012), mat, T(p[0], p[1], z + (h + 0.06) / 2), Rz(a)); b.add(revolve([(0.050, 0), (0.062, 0.012), (0.040, 0.030), (0.056, 0.055), (0.062, 0.085), (0.044, 0.125), (0.016, 0.150), (0.0, 0.156)], 16), "gold" if i % 2 == 0 else mat, T(p[0], p[1], z + h + 0.06))
        b.add(rbox(0.15, 0.15, 0.08, 0.012), "bluestone", T(p[0], p[1], z + 0.04), Rz(a))
    for i in range(n):
        c = p0 + d * s * (i + 0.5); M = T(c[0], c[1], z) @ Rz(a); w = s - 0.115
        b.add(revolve([(0.034, 0), (0.034, w)], 12).at(Ry(PI / 2)), mat, M, T(-w / 2, 0, h - 0.02)); b.add(rbox(w, 0.05, 0.055, 0.006), mat, M, T(0, 0, h - 0.20)); b.add(rbox(w, 0.055, 0.07, 0.006), mat, M, T(0, 0, 0.16))
        for f in (-0.25, 0.25): b.add(revolve([(0.018, 0), (0.030, 0.03), (0.036, 0.06), (0.022, 0.095), (0.030, 0.13)], 10), "gold", M, T(f * w, 0, h - 0.17))
        b.add(lattice(w, h - 0.42, "meander", 0.020, 0.024, 0.030), mat, M, T(0, 0, (h - 0.20 + 0.16) / 2 - 0.0))


# ------------------------------------------------------------------ the scene's structures
LOOSE = {"stage.slabW": (-8.6, -2.4), "stage.slabE": (8.5, -6.2)}      # slabs that can be lifted
def paving(coll):
    """Courtyard of hand-cut slabs in broken bond, each a little different in height, tilt and tone, with a kerb and joints of soil."""
    b = Builder("paving"); r = np.random.default_rng(3); X0, X1, Y0, Y1 = -10.72, 10.72, -11.72, 12.22; y = Y0; row = 0; holes = []
    while y < Y1 - 0.05:
        d = min(r.uniform(0.44, 0.56), Y1 - y); x = X0 - r.uniform(0, 0.6)
        while x < X1:
            w = r.uniform(0.70, 1.25); a, c = max(x, X0), min(x + w, X1); x += w
            if c - a < 0.08: continue
            if y > 5.4 and abs((a + c) / 2) < 10 and y < 10.4: continue                       # under the buildings
            cx, cy = (a + c) / 2, y + d / 2; g = rbox(c - a - 0.014, d - 0.014, 0.12, 0.010, 2, "x"); j = r.normal(0, 0.0045, 4)
            g = g.warp(lambda v: v + np.stack([j[0] * np.sign(v[:, 1]) * (np.abs(v[:, 0]) / 0.5) ** 2, j[1] * np.sign(v[:, 0]) * 0.8 * (np.abs(v[:, 1]) / 0.25) ** 2, 0 * v[:, 0]], 1))
            loose = next((k for k, (hx, hy) in LOOSE.items() if a < hx < c and y < hy < y + d), None)
            if loose: holes.append((loose, a + 0.05, y + 0.05, c - 0.05, y + d - 0.05)); b.part(loose, name=["loose slab", "松动的石板"], can=["open", "search", "mark"], sound="stone", holds=[kit.room_in(T(cx, cy, -0.225), (0, 0, 0), (c - a - 0.16, d - 0.16, 0.18))], hinge=kit.turn_about(np.eye(4), (cx, y + d, 0.0), (-1, 0, 0), 1.2))
            b.add(g, "paver", T(cx, cy, -0.060 + r.normal(0, 0.0022)), Rx(r.normal(0, 0.0035)), Ry(r.normal(0, 0.0025)), rnd=r.random()); b.part()
        y += d; row += 1
    bed = [(-11.0, -12.0, 11.0, 12.5)]; r0 = float(kit.RNG.random())    # soil bed, cut round the hollows
    for id, x0, y0, x1, y1 in holes:
        bed = [q for a0, b0, a1, b1 in bed for q in ([(a0, b0, x0, b1), (x1, b0, a1, b1), (x0, b0, x1, y0), (x0, y1, x1, b1)] if a0 < x0 and x1 < a1 and b0 < y0 and y1 < b1 else [(a0, b0, a1, b1)])]; u, v = x1 - x0, y1 - y0; C = T((x0 + x1) / 2, (y0 + y1) / 2, -0.24); b.part(id + ".hollow", name=["hollow under the slab", "石板下的暗格"], sound="stone")
        for q, m in ((rbox(u, v, 0.03, 0.004), T(0, 0, -0.10)), *((rbox(u, 0.03, 0.22, 0.004, 1, "x"), T(0, s_ * v / 2, 0)) for s_ in (-1, 1)), *((rbox(0.03, v, 0.22, 0.004, 1, "y"), T(s_ * u / 2, 0, 0)) for s_ in (-1, 1))): b.add(q, "granite", C, m, rnd=0.37)
        b.part()
    [b.add(rbox(a1 - a0, b1 - b0, 0.30, 0.004), "soil", T((a0 + a1) / 2, (b0 + b1) / 2, -0.165), rnd=r0) for a0, b0, a1, b1 in bed]; b.add(rbox(3.30, 4.40, 0.30, 0.02), "soil", T(0, -14.20, -0.165))          # soil bed that fills the joints
    def kerb(p0, p1):
        p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); n = max(1, round(L / 1.7)); a = math.atan2(*(p1 - p0)[::-1])
        for i in range(n): c = p0 + (p1 - p0) * (i + 0.5) / n; b.add(rbox(L / n - 0.010, 0.34, 0.40, 0.022, 2, "x"), "granite", T(c[0], c[1], -0.185 + r.normal(0, 0.002)), Rz(a))
    for sx in (-1, 1): kerb((sx * 10.88, -11.95), (sx * 10.88, 0.75)); kerb((sx * 10.88, 2.85), (sx * 10.88, 12.45))
    kerb((-11, -11.9), (-1.95, -11.9)); kerb((1.95, -11.9), (11, -11.9)); kerb((-11, 12.4), (11, 12.4))
    for sx in (-1, 1): b.add(rbox(1.94, 0.118, 0.30, 0.012, 2, "x"), "granite", T(sx * 0.975, -11.786, -0.150))       # threshold stones under the gate
    for k in range(10):                                             # approach path south of the gate
        y = -12.05 - k * 0.42
        for i, x in enumerate(np.linspace(-1.55, 1.55, 4) + (0.26 if k % 2 else -0.26)): b.add(rbox(1.015, 0.405, 0.14, 0.012, 2, "x"), "paver", T(np.clip(x, -1.45, 1.45), y, -0.07 + r.normal(0, 0.004)), Ry(r.normal(0, 0.004)))
    b.build(coll)


def stage_base(coll, H):
    """须弥座: moulded marble base with carved panels, timber deck, front steps and a low front balustrade."""
    b = Builder("stage_base"); hx, hy = 4.42, 2.92; cy = 7.75; h = H - 0.09
    pr = [(0.14, 0.0), (0.14, 0.10), (0.125, 0.115), (0.10, 0.125), (0.10, 0.20), (0.085, 0.22), (0.055, 0.255), (0.015, 0.285), (0.0, 0.295), (0.0, 0.31), (-0.05, 0.315), (-0.05, 0.615), (0.0, 0.62), (0.0, 0.635), (0.015, 0.645), (0.055, 0.675), (0.085, 0.71), (0.10, 0.73), (0.10, 0.80), (0.115, 0.815), (0.12, h), (-0.4, h)]
    b.add(around(hx, hy, pr, 0.6), "marble", T(0, cy, 0))
    def petals(z, up):                                              # lotus-petal bands above and below the waist
        for k, (L, M) in enumerate(((2 * hx, T(0, cy - hy, 0)), (2 * hy, T(hx, cy, 0) @ Rz(PI / 2)), (2 * hy, T(-hx, cy, 0) @ Rz(-PI / 2)))):
            n = int(L / 0.155)
            for i in range(n): b.add(ball(0.066, 0.030, 0.050, 10, 6), "marble", M, T(-L / 2 + L * (i + 0.5) / n, -0.052, z), Rx(-0.7 * up), rnd=0.35)
    petals(0.245, 1); petals(0.690, -1)
    for L, M, n in ((2 * hx, T(0, cy - hy, 0), 9), (2 * hy, T(hx, cy, 0) @ Rz(PI / 2), 5), (2 * hy, T(-hx, cy, 0) @ Rz(-PI / 2), 5)):
        s = L / n
        for i in range(n + 1): b.add(rbox(0.12, 0.07, 0.30, 0.012, 2), "marble", M, T(-L / 2 + s * i, 0.035, 0.465)); b.add(revolve([(0.028, 0), (0.036, 0.03), (0.018, 0.075), (0.036, 0.12), (0.028, 0.15)], 10), "marble", M, T(-L / 2 + s * i, -0.002, 0.39))
        for i in range(n):
            if M[1, 3] < 5 and abs(-L / 2 + s * (i + 0.5)) < 1.2: continue
            c = M @ T(-L / 2 + s * (i + 0.5), 0, 0.465); b.add(scrollwork(s - 0.24, 0.23, 4, 0.0125, 6), "marble", c, T(0, 0.045, 0))
            for sg in (-1, 1): b.add(rbox(s - 0.15, 0.02, 0.012, 0.004), "marble", c, T(0, 0.045, sg * 0.132))
    r = np.random.default_rng(5); n = 34; w = 8.98 / n                                           # deck boards run front to back
    for i in range(n):
        x = -4.49 + (i + 0.5) * w; y = 4.76; cuts = sorted(r.uniform(5.8, 9.8, 2)) if i % 2 else [r.uniform(6.6, 9.0)]
        for y1 in [*cuts, 10.74]:
            if y1 - y > 0.25: b.add(rbox(w - 0.004, y1 - y - 0.003, 0.055, 0.0035, 1, "y"), "deck", T(x + r.normal(0, 0.0008), (y + y1) / 2, H - 0.0275 + r.normal(0, 0.0007)), Ry(r.normal(0, 0.002)))
            for yy in (y + 0.05, y1 - 0.05):
                for sx in (-1, 1): b.add(revolve([(0, 0.0015), (0.006, 0.0012), (0.008, 0)], 8), "iron", T(x + sx * w * 0.30, yy, H), rnd=0.5)
            y = y1
    b.add(rbox(9.08, 0.07, 0.14, 0.014, 2), "lacquer_red", T(0, 4.745, H - 0.075)); b.add(rbox(9.08, 0.02, 0.022, 0.004), "gold", T(0, 4.705, H - 0.075)); [b.add(rbox(0.07, 6.0, 0.14, 0.014, 2), "lacquer_red", T(sx * 4.505, 7.75, H - 0.075)) for sx in (-1, 1)]
    for k in range(5):                                              # steps: two blocks per tread, worn nosing
        d = 1.5 - 0.3 * k; top = (k + 1) * H / 5 - (0.004 if k == 4 else 0); y = 5.0 - d + 0.17
        for sx in (-1, 1): b.add(rbox(1.292, 0.345, H / 5 - 0.003, 0.016, 2, "x").warp(lambda v: v - np.stack([0 * v[:, 0], 0 * v[:, 0], 0.010 * np.exp(-((v[:, 0] + sx * 0.35) / 0.32) ** 2) * (v[:, 2] > 0)], 1)), "granite", T(sx * 0.648, y - 0.005, top - H / 10))
        b.add(rbox(2.58, max(d - 0.34, 0.05), top - 0.01, 0.01), "granite", T(0, 5.0 - (d - 0.34) / 2, (top - 0.01) / 2))
    for sx in (-1, 1):                                              # sloping cheek stones with a drum stone at the foot
        b.add(extrude([(3.40, 0.0), (5.0, 0.0), (5.0, H - 0.01), (4.86, H - 0.01), (3.40, 0.12)], 0.24, 0.014, "x"), "granite", T(sx * 1.43, 0, 0), Rz(PI / 2), S(1, 1, 1)); D = join([revolve([(0, 0), (0.10, 0.0), (0.15, 0.012), (0.20, 0.0), (0.235, 0.02), (0.25, 0.05), (0.25, 0.17), (0.235, 0.20), (0.20, 0.22), (0.15, 0.208), (0.10, 0.22), (0, 0.22)], 40)]).at(Ry(PI / 2))
        b.add(D, "marble", T(sx * 1.43 - 0.11, 3.42, 0.38)); b.add(rbox(0.28, 0.62, 0.15, 0.02, 2), "marble", T(sx * 1.43, 3.42, 0.075)); b.add(rbox(0.22, 0.34, 0.12, 0.03, 2), "marble", T(sx * 1.43, 3.42, 0.17))
        for q in range(12): a = q * PI / 6; b.add(ball(0.012, seg=6, rings=4), "marble", T(sx * 1.43 + sx * 0.112, 3.42 + 0.218 * math.cos(a), 0.38 + 0.218 * math.sin(a)), rnd=0.5)
        b.add(scrollwork(0.24, 0.16, 2, 0.010, 6), "marble", T(sx * 1.43 + sx * 0.112, 3.42, 0.38), Rz(PI / 2)); baluster_rail(b, (sx * 1.62, 4.90), (sx * 3.86, 4.90), 0.44, H, gap=1.12)
    b.build(coll)


def stage_frame(coll, tcoll, H):
    """Columns, painted architraves, brackets, ceiling with a spiral caisson, valance lattices, back wall with the two player doors."""
    b = Builder("stage_frame"); Z1 = 4.70; X = 4.15; Ys = (5.25, 10.25)
    for sx in (-1, 1):
        for y in Ys: column(b, sx * X, y, H, Z1)
    for y in Ys: painted_beam(b, -X, X, y, 4.47, 0.42, 0.24); b.add(rbox(8.95, 0.34, 0.12, 0.012, 2), "timber_red", T(0, y, 4.75)); b.add(rbox(8.2, 0.16, 0.10, 0.01), "lacquer_red", T(0, y, 4.10)); [b.add(rbox(8.95, 0.012, 0.018, 0.003), "gold", T(0, y + sg * 0.173, 4.75)) for sg in (-1, 1)]
    for sx in (-1, 1):
        g = Builder("x"); painted_beam(g, -2.5, 2.5, 0, 4.47, 0.42, 0.22)
        for q, m, r_ in g.items: b.add(q, m, T(sx * X, 7.75, 0), Rz(PI / 2), rnd=r_)
        b.add(rbox(0.32, 5.9, 0.12, 0.012, 2), "timber_red", T(sx * X, 7.75, 4.75))
    brd, car = sparrow_brace(0.74, 0.40); brace = lambda M: (b.add(brd, "lacquer_red", M), b.add(car, "gold", M))
    for y in Ys: brace(T(-X + 0.19, y, 4.05)); brace(T(X - 0.19, y, 4.05) @ S(-1, 1, 1))
    b.add(lattice(8.2 - 0.22, 0.30, "meander", 0.020, 0.028, 0.035), "lacquer_red", T(0, 5.25, 4.255 - 0.0), rnd=0.5)
    for i in range(7): b.add(join([ball(0.035, 0.035, 0.05), ball(0.022, 0.022, 0.03).at(T(0, 0, -0.065))]), "gold", T(-3.0 + i, 5.25, 4.02))
    # brackets on the wall plate
    bracket_template(tcoll); M = []; zb = 4.81
    for x in np.linspace(-X, X, 9): M += [T(x, 5.25, zb), T(x, 10.25, zb) @ Rz(PI)]
    for y in np.linspace(5.25, 10.25, 6)[1:-1]: M += [T(X, y, zb) @ Rz(PI / 2), T(-X, y, zb) @ Rz(-PI / 2)]
    scatter("stage_brackets", TPL["dougong"], [m @ S(0.98) for m in M], coll)
    def infill(L, n, M, h, k):                                      # 垫栱板: painted boards between the bracket sets
        for i in range(n):
            x = -L / 2 + L * (i + 0.5) / n; w_ = L / n - 0.10 * k; b.add(rbox(w_, 0.03, h, 0.006), "paint_red", M, T(x, 0, h / 2)); b.add(revolve([(0, 0.012), (0.03 * k, 0.010), (0.045 * k, 0.0)], 14).at(Rx(PI / 2)), "gold", M, T(x, -0.014, h * 0.55))
    infill(8.3, 8, T(0, 5.27, zb), 0.70, 1.0); infill(8.3, 8, T(0, 10.23, zb) @ Rz(PI), 0.70, 1.0); infill(5.0, 5, T(X - 0.02, 7.75, zb) @ Rz(PI / 2), 0.70, 1.0); infill(5.0, 5, T(-X + 0.02, 7.75, zb) @ Rz(-PI / 2), 0.70, 1.0)
    for y0 in (-0.48, 0, 0.48):                                     # purlins carried by the brackets
        for y, sg in ((5.25, 1), (10.25, -1)): b.add(revolve([(0.062, 0), (0.062, 9.6 - 0.0)], 16).at(Ry(PI / 2)), "timber_red", T(-4.8, y + y0 * sg, zb + 0.66))
        for sx in (-1, 1): b.add(revolve([(0.062, 0), (0.062, 6.0)], 16).at(Rx(-PI / 2)), "timber_red", T(sx * (X + y0), 4.75, zb + 0.66))
    b.build(coll)

    c = Builder("stage_ceiling"); z = 5.26; pit = 1.42; n = 9; m = 6; W, D = 8.1, 4.8; cx, cy = 0, 7.75      # coffers round an octagonal caisson (藻井)
    for i in range(n):
        for j in range(m):
            x = -W / 2 + W * (i + 0.5) / n; y = cy - D / 2 + D * (j + 0.5) / m
            if math.hypot(x, y - cy) < pit + 0.25: continue
            g = sheet(lambda U, V: (x + (U - 0.5) * (W / n - 0.06), y + (0.5 - V) * (D / m - 0.06), np.full_like(U, z + 0.05)), 1, 1); c.add(g, "coffer")
    for i in range(n + 1):
        x = -W / 2 + W * i / n; hw = math.sqrt(max(0, pit ** 2 - x ** 2)); c.add(beam((x, cy - D / 2, z), (x, cy - hw, z), 0.075, 0.09), "paint_green"); c.add(beam((x, cy + hw, z), (x, cy + D / 2, z), 0.075, 0.09), "paint_green")
    for j in range(m + 1):
        y = cy - D / 2 + D * j / m; hw = math.sqrt(max(0, pit ** 2 - (y - cy) ** 2)); c.add(beam((-W / 2, y, z), (-hw - 0.001, y, z), 0.075, 0.09), "paint_green"); c.add(beam((hw + 0.001, y, z), (W / 2, y, z), 0.075, 0.09), "paint_green")
    oct_ = lambda R, z0, h, w, mat: c.add(revolve([(R + w, z0), (R, z0), (R - 0.02, z0 + h * 0.3), (R, z0 + h), (R + w, z0 + h)], 8, PI / 8), mat); oct_(pit, z - 0.05, 0.16, 0.34, "gold")
    zt = z + 0.10; Rr = pit - 0.02; mini = []
    for q in range(5):                                              # spiralling tiers of small gilt brackets
        cnt = 24; off = q * 0.115
        for k in range(cnt): a = 2 * PI * k / cnt + off; mini.append(T(Rr * math.cos(a), cy + Rr * math.sin(a), zt) @ Rz(a + PI / 2) @ S(0.36 - 0.035 * q))
        c.add(revolve([(Rr + 0.02, zt), (Rr + 0.02, zt + 0.22), (Rr - 0.17, zt + 0.235), (Rr - 0.19, zt + 0.25), (Rr - 0.17, zt + 0.265)], 48), "paint_red"); c.add(revolve([(Rr - 0.165, zt + 0.225), (Rr - 0.195, zt + 0.235), (Rr - 0.195, zt + 0.262), (Rr - 0.165, zt + 0.27)], 48), "gold"); Rr -= 0.215; zt += 0.215
    scatter("caisson_brackets", TPL["dougong"], mini, coll); c.add(revolve([(0, zt - 0.10), (0.10, zt - 0.09), (0.16, zt - 0.03), (0.26, zt - 0.01), (0.30, zt + 0.02), (Rr + 0.03, zt + 0.03)], 40), "gold"); c.add(ball(0.13), "brass", T(0, cy, zt - 0.14))
    for i, (g, mt, r_) in enumerate(c.items):
        if mt in ("gold", "paint_red", "brass") and abs(g.v[:, 1].mean()) < 1.0: c.items[i] = (g.at(T(0, cy, 0)), mt, r_)
    c.build(coll)

    w = Builder("stage_back_wall"); y = 10.62; zc = (H + 4.26) / 2; hh = 4.26 - H
    for x0, x1 in ((-4.0, -3.42), (-2.28, 2.28), (3.42, 4.0)):
        k = max(1, round((x1 - x0) / 0.62)); s = (x1 - x0) / k
        for i in range(k):
            x = x0 + (i + 0.5) * s; w.add(rbox(s - 0.05, 0.05, hh - 0.10, 0.008), "lacquer_red", T(x, y + 0.02, zc)); w.add(rbox(0.07, 0.10, hh, 0.012), "lacquer_dark", T(x0 + i * s, y, zc))
            for zz, hz in ((H + 0.45, 0.66), (zc + 0.42, 1.75)):
                for sg in (-1, 1): w.add(rbox(s - 0.17, 0.016, 0.018, 0.004), "gold", T(x, y - 0.012, zz + sg * hz / 2)); w.add(rbox(0.018, 0.016, hz, 0.004), "gold", T(x + sg * (s - 0.17) / 2, y - 0.012, zz))
            w.add(scrollwork(s - 0.24, 0.36, 2, 0.012, 6), "gold", T(x, y - 0.012, H + 0.45))
        w.add(rbox(0.07, 0.10, hh, 0.012), "lacquer_dark", T(x1, y, zc))
    w.add(rbox(8.2, 0.14, 0.12, 0.014), "lacquer_dark", T(0, y, H + 0.06)); w.add(rbox(8.2, 0.14, 0.12, 0.014), "lacquer_dark", T(0, y, 4.20)); w.add(rbox(8.4, 0.03, 3.5, 0.004), "board_dark", T(0, y + 0.32, H + 1.7))
    for sx in (-1, 1):                                              # 出将 / 入相: the entrance and exit doors, each with a curtain, a carved hood and a sign
        x = sx * 2.85; [w.add(rbox(0.11, 0.16, 2.72, 0.014), "lacquer_dark", T(x + s_ * 0.60, y - 0.02, H + 1.36)) for s_ in (-1, 1)]; w.add(rbox(1.34, 0.18, 0.13, 0.014), "lacquer_dark", T(x, y - 0.02, H + 2.72)); w.add(rbox(1.1, 0.05, 0.42, 0.008), "lacquer_red", T(x, y + 0.01, H + 3.02))
        a = np.linspace(0, 1, 25); arch = [((t - 0.5) * 1.10, 0.0) for t in a[::-1]] ; low = [((t - 0.5) * 1.10, -0.16 - 0.10 * abs(2 * t - 1) ** 1.5 - 0.02 * math.cos(t * 8 * PI)) for t in a]; w.add(extrude(low + arch, 0.05, 0.006), "lacquer_red", T(x, y - 0.06, H + 2.66)); w.add(scrollwork(0.92, 0.13, 6, 0.008, 6), "gold", T(x, y - 0.088, H + 2.57))
        g = sheet(lambda U, V: ((U - 0.5) * 0.86, np.full_like(U, -0.031), (V - 0.5) * 0.344), 1, 1); w.add(g, "sign_l" if sx < 0 else "sign_r", T(x, y - 0.12, H + 3.02), Rx(0.10)); w.add(rbox(0.94, 0.055, 0.42, 0.014, 2), "gold", T(x, y - 0.12, H + 3.02), Rx(0.10))
        def drape(U, V):                                            # door curtain with soft hanging folds
            f = (1 - V) ** 0.8; return (U - 0.5) * 1.10 * (1 - 0.05 * (1 - V)), -0.05 + (0.030 * np.sin(U * 5 * 2 * PI + 0.6) + 0.014 * np.sin(U * 11 * 2 * PI)) * (0.35 + 0.65 * f), V * 2.46
        w.part("stage.door" + ("Out" if sx < 0 else "In"), name=["stage door", "出将门" if sx < 0 else "入相门"], can=["open", "search", "strike", "mark"], sound="cloth", holds=[kit.room_in(T(x, y + 0.14, H), (0, 0, 1.2), (0.9, 0.2, 2.0))], hinge=kit.turn_about(T(x, y - 0.08, H + 2.50), (0, 0, 0), (1, 0, 0), -0.75)); g = sheet(drape, 90, 30); w.add(g, "door_cloth_l" if sx < 0 else "door_cloth_r", T(x, y - 0.03, H + 0.04)); w.part(); w.add(revolve([(0.018, 0), (0.018, 1.12)], 10).at(Ry(PI / 2)), "brass", T(x - 0.56, y - 0.08, H + 2.52))
    w.build(coll)


def plaque_and_couplets(coll, H):
    b = Builder("plaque"); M = T(0, 4.93, 4.40) @ Rx(0.16); w, h = 2.05, 0.76; b.part("stage.plaque", name=["name board", "匾额"], can=["move", "mark", "read"], sound="wood", hinge=kit.turn_about(M, (0, 0, h / 2 + 0.1), (1, 0, 0), 0.3))
    g = sheet(lambda U, V: ((U - 0.5) * w, np.full_like(U, -0.046), (V - 0.5) * h), 1, 1); b.add(g, "plaque", M); b.add(rbox(w + 0.02, 0.08, h + 0.02, 0.01), "lacquer_black", M)
    for sg in (-1, 1): b.add(rbox(w + 0.26, 0.13, 0.115, 0.03, 3), "gold", M, T(0, -0.01, sg * (h / 2 + 0.05))); b.add(rbox(0.115, 0.13, h + 0.05, 0.03, 3), "gold", M, T(sg * (w / 2 + 0.05), -0.01, 0)); b.add(scrollwork(w, 0.095, 14, 0.010, 6), "gold", M, T(0, -0.075, sg * (h / 2 + 0.05))); b.add(scrollwork(h, 0.095, 5, 0.010, 6), "gold", M, T(sg * (w / 2 + 0.05), -0.075, 0), Ry(PI / 2))
    b.add(join([scrollwork(0.9, 0.17, 4, 0.015, 6), ball(0.07, 0.04, 0.07).at(T(0, 0, 0.04))]), "gold", M, T(0, -0.02, h / 2 + 0.18))
    for sx in (-1, 1):                                              # couplet boards curve round the front columns
        b.part("stage.couplet" + "_EW"[sx], name=["couplet board", "楹联"], can=["read", "mark", "search"], sound="wood", pivot="top", slide=[0, -0.12, 0]); R = 0.255; L = 2.0; n = 16; an = 0.62; name = "couplet_l" if sx < 0 else "couplet_r"
        f = lambda r: (lambda U, V: (r * np.sin((U - 0.5) * 2 * an), -r * np.cos((U - 0.5) * 2 * an), (V - 0.5) * L)); face = sheet(f(R), n, 6); back = sheet(f(R - 0.028), n, 6); back.q = back.q[:, ::-1]; Mc = T(sx * 4.15, 5.25, H + 1.92); b.add(face, name, Mc); b.add(back, "lacquer_black", Mc)
        for zz in (-L / 2, L / 2): b.add(tube([(0.262 * math.sin(a), -0.262 * math.cos(a) + 0.012, zz) for a in np.linspace(-an, an, 14)], 0.020, 8), "gold", Mc)
        for s_ in (-1, 1): b.add(rbox(0.024, 0.036, L, 0.008), "gold", Mc, Rz(s_ * an), T(0, -R + 0.012, 0))
    b.build(coll)


def wing(coll, tcoll, sx, WF=0.5):
    """Side pavilion: plinth, boarded floor, columns, lattice windows glowing in plastered walls, tiled roof."""
    b = Builder(f"wing_{'west' if sx < 0 else 'east'}"); cx = sx * 7.35; hx, hy, cy = 2.80, 3.0, 8.0
    b.add(around(hx, hy, [(0.05, 0), (0.05, 0.08), (0.0, 0.10), (0.0, WF - 0.16), (0.03, WF - 0.14), (0.05, WF - 0.12), (0.05, WF - 0.012), (0.04, WF), (-0.5, WF)], 0.9), "granite", T(cx, cy, 0)); r = np.random.default_rng(11 + sx)
    for i in range(22): w = 5.5 / 22; x = cx - 2.75 + (i + 0.5) * w; b.add(rbox(w - 0.004, 5.85, 0.045, 0.003, 1, "y"), "deck", T(x, cy, WF + 0.004), Ry(r.normal(0, 0.002)))
    for y in (5.3, 10.7):
        for dx in (-2.55, 2.55): column(b, cx + dx, y, WF, 3.62, 0.165, bh=0.24)
    for y in (5.3, 10.7): g = Builder("x"); painted_beam(g, -2.5, 2.5, 0, 3.42, 0.30, 0.18); [b.add(q, m, T(cx, y, 0), rnd=r_) for q, m, r_ in g.items]; b.add(rbox(5.5, 0.27, 0.09, 0.01), "timber_red", T(cx, y, 3.66)); b.add(rbox(5.0, 0.12, 0.08, 0.01), "lacquer_red", T(cx, y, 3.14))
    for dx in (-2.55, 2.55): g = Builder("x"); painted_beam(g, -2.6, 2.6, 0, 3.42, 0.30, 0.18); [b.add(q, m, T(cx + dx, cy, 0), Rz(PI / 2), rnd=r_) for q, m, r_ in g.items]; b.add(rbox(0.27, 5.7, 0.09, 0.01), "timber_red", T(cx + dx, cy, 3.66))
    brd, car = sparrow_brace(0.55, 0.30, 0.045)
    for s_ in (-1, 1): M = T(cx + s_ * 2.40, 5.3, 3.10) @ S(-s_, 1, 1); b.add(brd, "lacquer_red", M); b.add(car, "gold", M)
    b.add(lattice(4.8, 0.24, "meander", 0.018, 0.024, 0.03), "lacquer_red", T(cx, 5.3, 3.26 - 0.0)); M = []
    for x in np.linspace(-2.55, 2.55, 6): M += [T(cx + x, 5.3, 3.70), T(cx + x, 10.7, 3.70) @ Rz(PI)]
    for y in np.linspace(5.3, 10.7, 6)[1:-1]: M += [T(cx + 2.55, y, 3.70) @ Rz(PI / 2), T(cx - 2.55, y, 3.70) @ Rz(-PI / 2)]
    scatter(b.name + "_brackets", TPL["dougong"], [m @ S(0.72) for m in M], coll)
    for y0 in (-0.35, 0, 0.35):
        for y in (5.3, 10.7): b.add(revolve([(0.05, 0), (0.05, 6.1)], 14).at(Ry(PI / 2)), "timber_red", T(cx - 3.05, y + y0, 4.18))
        for dx in (-2.55, 2.55): b.add(revolve([(0.05, 0), (0.05, 6.4)], 14).at(Rx(-PI / 2)), "timber_red", T(cx + dx + y0, cy - 3.2, 4.18))
    for i in range(9): b.add(beam((cx - 2.5 + 5.0 * i / 8, 5.3, 4.32), (cx - 2.5 + 5.0 * i / 8, 10.7, 4.32), 0.09, 0.12), "timber")
    b.add(rbox(5.3, 5.6, 0.02, 0.004, 1, "x"), "board_dark", T(cx, cy, 4.39))
    def wall(M, L, wins, pat):
        """Plaster wall with openings; local X along the wall, front = -Y."""
        z0, z1, top = WF + 0.72, WF + 2.18, 3.28; edges = [-L / 2]
        for w_ in wins: edges += [w_ - 0.55, w_ + 0.55]
        edges.append(L / 2)
        for a, c in zip(edges[::2], edges[1::2]): b.add(rbox(c - a, 0.20, top - WF, 0.004), "plaster", M, T((a + c) / 2, 0.06, (top + WF) / 2))
        for w_ in wins:
            b.add(rbox(1.1, 0.20, z0 - WF, 0.004), "plaster", M, T(w_, 0.06, (z0 + WF) / 2)); b.add(rbox(1.1, 0.20, top - z1, 0.004), "plaster", M, T(w_, 0.06, (top + z1) / 2)); window(b, M @ T(w_, 0.0, (z0 + z1) / 2), 0.95, 1.30, pat)
        b.add(rbox(L, 0.06, 0.14, 0.008), "timber", M, T(0, -0.06, WF + 0.09))
    wall(T(cx, 10.74, 0), 4.9, (-1.5, 0, 1.5), "step"); wall(T(cx + sx * 2.60, cy, 0) @ Rz(-sx * PI / 2), 5.1, (-1.45, 0, 1.45), "ice")
    for k in range(2): [b.add(rbox(1.28, 0.33 + 0.30 * k, 0.163, 0.016, 2, "x"), "granite", T(cx + s_ * 0.645, 4.80 - 0.15 * k, 0.33 - 0.165 * k - 0.082)) for s_ in (-1, 1)]
    b.build(coll); R = Roof(cx + sx * 0.22, 8.0, 3.98, 3.14, 3.62, 1.55, 1.95, 0.72, 0.28, 2.0); lay_tiles(b.name + "_roof", R, coll); ridges(b.name + "_roof", R, coll, 0.74, 3)


def gate(coll, tcoll):
    """South gate: two columns on drum stones, painted lintel, bracketed tiled roof."""
    b = Builder("gate"); y = -11.2
    for sx in (-1, 1): column(b, sx * 2.3, y, 0.0, 3.32, 0.21); b.add(rbox(0.16, 1.5, 0.14, 0.012), "lacquer_dark", T(sx * 2.3, y, 2.95)); [b.add(beam((sx * 2.3, y + s_ * 0.62, 0.12), (sx * 2.3, y + s_ * 0.18, 2.4), 0.10), "lacquer_red") for s_ in (-1, 1)]; [b.add(rbox(0.30, 0.34, 0.24, 0.02, 2), "bluestone", T(sx * 2.3, y + s_ * 0.62, 0.12)) for s_ in (-1, 1)]
    painted_beam(b, -2.75, 2.75, y, 3.08, 0.36, 0.22); b.add(rbox(6.0, 0.42, 0.10, 0.012), "timber_red", T(0, y, 3.36)); b.add(rbox(4.2, 0.13, 0.12, 0.01), "lacquer_red", T(0, y, 2.66)); b.add(lattice(4.18, 0.20, "meander", 0.018, 0.026, 0.028), "lacquer_red", T(0, y, 2.81)); brd, car = sparrow_brace(0.62, 0.34)
    for s_ in (-1, 1): M = T(s_ * 2.10, y, 2.60) @ S(-s_, 1, 1); b.add(brd, "lacquer_red", M); b.add(car, "gold", M)
    scatter("gate_brackets", TPL["dougong"], [T(x, y, 3.41) @ S(0.68) for x in np.linspace(-2.75, 2.75, 8)], coll)
    for y0 in (-0.33, 0, 0.33): b.add(revolve([(0.05, 0), (0.05, 6.3)], 14).at(Ry(PI / 2)), "timber_red", T(-3.15, y + y0, 3.87))
    b.build(coll); R = Roof(0, y, 3.62, 3.5, 1.72, 2.55, 1.42, 0.62, 0.26, 1.5); lay_tiles("gate_roof", R, coll); ridges("gate_roof", R, coll, 0.70, 3)


def perimeter(coll):
    """Red railings round the court, and the garden walls beyond with tiled copings and tracery windows."""
    b = Builder("railings")
    for sx in (-1, 1): baluster_rail(b, (sx * 10.7, -11.1), (sx * 10.7, 0.78)); baluster_rail(b, (sx * 10.7, 2.82), (sx * 10.7, 4.55)); baluster_rail(b, (sx * 2.62, -11.2), (sx * 10.62, -11.2))
    b.build(coll); w = Builder("garden_walls"); tiles, pans, caps, drips = [], [], [], []; r = np.random.default_rng(9)
    def run(p0, p1, h=3.3, th=0.42, wins=True):
        p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); a = math.atan2(*(p1 - p0)[::-1]); c = (p0 + p1) / 2; M = T(c[0], c[1], -0.4) @ Rz(a); w.add(rbox(L, th, h, 0.01), "plaster", M, T(0, 0, h / 2)); w.add(rbox(L, th + 0.12, 0.62, 0.02), "granite", M, T(0, 0, 0.31)); w.add(rbox(L, th + 0.16, 0.09, 0.01), "roof_tile", M, T(0, 0, h + 0.03)); w.add(rbox(L, th + 0.34, 0.07, 0.01), "roof_tile", M, T(0, 0, h + 0.10)); w.add(rbox(L, 0.20, 0.26, 0.04, 2), "roof_tile", M, T(0, 0, h + 0.44))
        n = int(L / 0.21)
        for i in range(n):
            x = -L / 2 + (i + 0.5) * L / n
            for sg in (-1, 1):
                F = M @ T(x, 0, h + 0.38) @ (np.eye(4) if sg < 0 else Rz(PI)) @ Rx(0.52)
                for q in range(2): J = Rz(r.normal(0, 0.02)); tiles.append(F @ T(0, -0.33 + 0.17 * q, 0.045) @ J); pans.append(F @ T(0.105, -0.33 + 0.17 * q, 0.0) @ J)
                caps.append(F @ T(0, -0.40, 0.045)); drips.append(F @ T(0.105, -0.40, 0.0))
        if wins:
            m = max(1, int(L / 7.5))
            for i in range(m):
                x = -L / 2 + L * (i + 0.5) / m
                for sg in (-1, 1): F = M @ T(x, 0, 2.05) @ (np.eye(4) if sg < 0 else Rz(PI)); w.add(lattice(1.25, 1.05, "ice", 0.030, 0.06, 0.07), "bluestone", F, T(0, -th / 2 - 0.02, 0)); w.add(rbox(1.13, 0.02, 0.93, 0.004), "board_dark", F, T(0, -th / 2 - 0.004, 0)); [w.add(rbox(1.42, 0.10, 0.10, 0.012), "roof_tile", F, T(0, -th / 2 - 0.02, s_ * 0.56)) for s_ in (-1, 1)]; [w.add(rbox(0.10, 0.10, 1.05, 0.012), "roof_tile", F, T(s_ * 0.66, -th / 2 - 0.02, 0)) for s_ in (-1, 1)]
    run((-30, 28), (-30, -28)); run((30, -28), (30, 28)); run((-30, -26), (-6, -26)); run((6, -26), (30, -26)); run((-6, -26), (6, -26)); run((-30, 24), (-15.6, 24)); run((15.6, 24), (30, 24)); w.build(coll)
    for nm, lst in (("cover", tiles), ("pan", pans), ("eave_cover", caps), ("drip", drips)): scatter("garden_walls_" + nm, TPL[nm], lst, coll)


def far_hall(coll):
    """The two-storey hall of the mansion behind the stage, its windows lit."""
    b = Builder("far_hall"); y0 = 22.6; W = 14.6
    b.add(rbox(2 * W + 1.2, 7.0, 0.6, 0.03), "granite", T(0, 26, -0.1))
    for fl, (z0, h) in enumerate(((0.2, 3.3), (4.35, 2.75))):
        w = W - fl * 1.6; y = y0 + fl * 0.9; n = 11 - fl * 2; s = 2 * w / n
        b.add(rbox(2 * w, 0.25, h, 0.01), "plaster", T(0, y + 0.55, z0 + h / 2))
        for i in range(n + 1): b.add(revolve([(0.17, z0), (0.16, z0 + h)], 20), "lacquer_red", T(-w + i * s, y, 0))
        b.add(rbox(2 * w + 0.4, 0.24, 0.36, 0.02), "timber_red", T(0, y, z0 + h - 0.12))
        for i in range(n):
            x = -w + (i + 0.5) * s; lit = (i * 7 + fl * 3) % 5 != 0
            for q in (-1, 0, 1): window(b, T(x + q * s * 0.30, y + 0.34, z0 + h * 0.50), s * 0.26, h * 0.62, "step" if fl else "grid", lit=lit)
        if fl: baluster_rail(b, (-w - 0.3, y - 0.7), (w + 0.3, y - 0.7), 0.85, z0, gap=1.9); b.add(rbox(2 * w + 1.2, 1.9, 0.16, 0.02), "timber_red", T(0, y - 0.05, z0 - 0.08))
    b.build(coll)
    for nm, R, k in (("far_hall_skirt_roof", Roof(0, 26, 3.55, 16.4, 5.2, 15.0, 2.1, 0.7, 0.3), 0.9), ("far_hall_roof", Roof(0, 26, 7.0, 15.2, 4.9, 11.6, 3.3, 1.2, 0.45), 1.2)): lay_tiles(nm, R, coll, pitch=0.24, course=0.19); ridges(nm, R, coll, k, 4)


def bridges(coll):
    """Flat stone bridges to east and west: slab deck on a low arch, carved posts and panels."""
    b = Builder("bridges"); r = np.random.default_rng(12)
    for sx in (-1, 1):
        for k in range(18):
            x = sx * (11.35 + 0.70 * k - 0.0)
            if abs(x) > 23.2: break
            for q in (-1, 1): b.add(rbox(0.69, 0.915, 0.20, 0.014, 2, "y"), "granite", T(x, 1.8 + q * 0.46, -0.10 + r.normal(0, 0.002)))
        b.add(rbox(12.1, 1.82, 0.10, 0.01), "soil", T(sx * 17.2, 1.8, -0.066))                                      # packed joints
        a = np.linspace(0, PI, 40); L = 5.6; arch = [(math.cos(t) * (L / 2 - 0.7), -1.15 + math.sin(t) * 0.86) for t in a]; out = [(-L / 2 - 3.2, -1.15), (-L / 2 - 3.2, -0.21), (L / 2 + 3.2, -0.21), (L / 2 + 3.2, -1.15)]
        [b.add(extrude(out + arch, 0.30, 0.012, "x"), "granite", T(sx * 17.2, 1.8 + q * 0.95, 0)) for q in (-1, 1)]; b.add(sheet(lambda U, V: ((L / 2 - 0.7) * np.cos(U * PI), (V - 0.5) * 2.1, -1.15 + 0.86 * np.sin(U * PI)), 40, 1), "granite", T(sx * 17.2, 1.8, 0))
        n = 8; s = 11.6 / n
        for q in (-1, 1):
            for k in range(n + 1):
                x = sx * (11.35 + s * k); b.add(rbox(0.20, 0.20, 0.86, 0.018, 2), "bluestone", T(x, 1.8 + q * 1.0, 0.42)); b.add(revolve([(0.085, 0), (0.10, 0.02), (0.07, 0.04), (0.092, 0.08), (0.105, 0.14), (0.080, 0.21), (0.030, 0.26), (0, 0.27)], 20), "bluestone", T(x, 1.8 + q * 1.0, 0.85))
                for p in range(8): t = p * PI / 4; b.add(ball(0.030, 0.012, 0.055, 8, 6), "bluestone", T(x + 0.095 * math.cos(t), 1.8 + q * 1.0 + 0.095 * math.sin(t), 0.96), Rz(t + PI / 2), rnd=0.5)
                if k < n: c = T(sx * (11.35 + s * (k + 0.5)), 1.8 + q * 1.0, 0); b.add(rbox(s - 0.20, 0.11, 0.13, 0.03, 2), "bluestone", c, T(0, 0, 0.70)); b.add(rbox(s - 0.20, 0.09, 0.40, 0.012, 2), "bluestone", c, T(0, 0, 0.22)); [b.add(scrollwork(s - 0.42, 0.24, 4, 0.012, 6), "bluestone", c, T(0, z_ * 0.046, 0.23)) for z_ in (-1, 1)]; [b.add(revolve([(0.03, 0), (0.05, 0.05), (0.055, 0.10), (0.03, 0.16), (0.045, 0.22)], 12), "bluestone", c, T(f * s, 0, 0.42)) for f in (-0.22, 0.22)]
        for k in range(3):
            for j in range(4): b.add(rbox(0.98, 0.88, 0.18, 0.014, 2), "granite", T(sx * (23.6 + k * 1.0), 0.48 + j * 0.9, -0.09 + r.normal(0, 0.003)))
    b.build(coll)


def build(H=1.02):
    """Create all structures, grouped into collections."""
    import bpy
    tc = kit.collection("Templates"); tile_templates(tc); bracket_template(tc); C = kit.collection
    paving(C("Courtyard")); perimeter(C("Courtyard")); bridges(C("Courtyard"))
    stage_base(C("Stage"), H); stage_frame(C("Stage"), tc, H); plaque_and_couplets(C("Stage"), H)
    R = Roof(0, 7.75, 4.98, 5.75, 4.35, 3.35, 2.75, 1.05, 0.42, 2.9); lay_tiles("stage_roof", R, C("Stage")); ridges("stage_roof", R, C("Stage"), 1.0, 5)
    for sx in (-1, 1): wing(C("Wings"), tc, sx)
    gate(C("Gate"), tc); far_hall(C("Far hall"))
