"""Furnishings: lanterns, curtains, the painted screen, table and chairs, tea tables, instruments, costumes."""
import math
import numpy as np
from scipy.interpolate import CubicSpline
from . import kit
from .kit import Builder, Geo, T, S, Rx, Ry, Rz, rbox, revolve, tube, extrude, sheet, beam, ball, join, scrollwork, spiral, place, unit, frame
from .architecture import lattice, column, sparrow_brace

PI = math.pi
rng = np.random.default_rng(31)
LAMPS = []                                                         # (x, y, z, size, kind) for lighting.py


# ------------------------------------------------------------------ lanterns
def tassel(b, M, L=0.34, r=0.030, mat="tassel_red", n=70, knot="gold"):
    """Silk tassel: a bead, a bound head and separate hanging threads."""
    b.add(ball(r * 0.75), "celadon", M, T(0, 0, -0.03)); b.add(revolve([(r * 0.35, -0.115), (r * 0.95, -0.105), (r * 1.0, -0.085), (r * 0.62, -0.072), (r * 0.72, -0.060), (r * 0.40, -0.045)][::1], 14), mat, M); b.add(revolve([(r * 0.70, -0.080), (r * 0.80, -0.076), (r * 0.70, -0.070)], 14), knot, M); th = []
    for k in range(n):
        a = rng.uniform(0, 2 * PI); q = r * math.sqrt(rng.uniform(0.02, 1)); sw = rng.normal(0, 0.006, 2); l = L * rng.uniform(0.90, 1.0); t = np.linspace(0, 1, 4)
        P = np.stack([q * math.cos(a) * (0.92 + 0.25 * t) + sw[0] * t ** 2, q * math.sin(a) * (0.92 + 0.25 * t) + sw[1] * t ** 2, -0.10 - l * t], 1); th.append(tube(P, 0.0022, 3, caps=False))
    b.add(join(th), mat, M)

def round_lantern(coll):
    """大红灯笼: 28 silk gores over split-bamboo ribs, gilt collars, cord and tassel. Radius 0.30 at scale 1."""
    b = Builder("round_lantern"); skin = Builder("round_lantern_silk"); n = 28; a = np.linspace(-1.12, 1.12, 21); prof = [(0.302 * math.cos(t) ** 0.86, 0.262 * math.sin(t) / math.sin(1.12)) for t in a]; g = revolve(prof, n * 6, wob=lambda th: 1 - 0.030 * (1 - np.abs(np.sin(th * n / 2))) ** 2)
    g.uv[:, 1] /= g.uv[:, 1].max(); skin.add(g, "lantern_silk", rnd=0.0); r_ = prof[-1][0]
    for sg in (1, -1):
        z = sg * 0.262; pr = [(r_ + 0.004, 0.0), (r_ + 0.016, 0.004), (r_ + 0.018, 0.020), (r_ + 0.006, 0.030), (r_ + 0.004, 0.052), (r_ + 0.014, 0.060), (r_ + 0.012, 0.074), (r_ * 0.86, 0.080), (r_ * 0.30, 0.084), (0.0, 0.085)]
        b.add(revolve(pr, 36).at(T(0, 0, z), S(1, 1, sg)), "gold"); [b.add(ball(0.0065, seg=6, rings=4), "gold", T((r_ + 0.008) * math.cos(k * PI / 12), (r_ + 0.008) * math.sin(k * PI / 12), z + sg * 0.041), rnd=0.5) for k in range(24)]
    b.add(tube([(0, 0, 0.34), (0, 0, 0.375), (0.018, 0, 0.395), (0, 0, 0.415), (-0.018, 0, 0.395), (0, 0, 0.375)], 0.0045, 6), "brass"); tassel(b, T(0, 0, -0.345), 0.36, 0.034, n=110)
    for k in range(6): M = T(0.150 * math.cos(k * PI / 3), 0.150 * math.sin(k * PI / 3), -0.330); b.add(tube([(0, 0, 0.02), (0, 0, -0.012)], 0.002, 4), "tassel_gold", M); tassel(b, M @ T(0, 0, 0.02) @ S(0.55), 0.17, 0.018, "tassel_gold", 22)
    return b.build(coll, 60).data, skin.build(coll, 60).data

def palace_lantern(coll):
    """Hexagonal palace lantern (宫灯): rosewood frame, painted silk panes, dragon-head crooks and tassels."""
    b = Builder("palace_lantern"); skin = Builder("palace_lantern_panes"); R = 0.24; H = 0.46; hexa = [(R * math.cos(k * PI / 3), R * math.sin(k * PI / 3)) for k in range(6)]
    for k in range(6):
        p, q = np.array(hexa[k]), np.array(hexa[(k + 1) % 6]); m = (p + q) / 2; an = math.atan2(*(q - p)[::-1]); M = T(m[0], m[1], 0) @ Rz(an + PI); L = np.linalg.norm(q - p); b.add(rbox(0.022, 0.022, H + 0.05, 0.004), "rosewood", T(p[0], p[1], 0))
        for z in (-H / 2, H / 2): b.add(rbox(L, 0.022, 0.028, 0.004), "rosewood", M, T(0, 0, z))
        skin.add(rbox(L - 0.02, 0.004, H - 0.02, 0.001), "lantern_paper", M); b.add(lattice(L - 0.012, H - 0.02, "step", 0.006, 0.010, 0.014), "rosewood", M, T(0, -0.004, 0)); b.add(scrollwork(L * 0.9, 0.075, 3, 0.0045, 5), "gold", M, T(0, 0, H / 2 + 0.065)); b.add(scrollwork(L * 0.9, 0.055, 3, 0.004, 5), "gold", M, T(0, 0, -H / 2 - 0.05))
        u = unit([p[0], p[1], 0]); P = np.array([np.array([p[0], p[1], H / 2 + 0.02]) + u * d + np.array([0, 0, z]) for d, z in ((-0.10, 0.10), (0.0, 0.085), (0.08, 0.10), (0.12, 0.15), (0.095, 0.185), (0.065, 0.165))]); b.add(tube(P, [0.012, 0.012, 0.011, 0.010, 0.008, 0.005], 6), "gold"); tassel(b, T(*(P[3] + np.array([0, 0, -0.02]))) @ S(0.7), 0.22, 0.020, "tassel_red", 26)
    b.add(revolve([(R * 0.98, H / 2 + 0.014), (R * 0.86, H / 2 + 0.05), (R * 0.45, H / 2 + 0.11), (0.05, H / 2 + 0.15), (0.05, H / 2 + 0.18), (0.022, H / 2 + 0.20), (0, H / 2 + 0.21)], 6), "rosewood"); b.add(revolve([(0, -H / 2 - 0.06), (0.06, -H / 2 - 0.05), (R * 0.9, -H / 2 - 0.014)], 6), "rosewood"); tassel(b, T(0, 0, -H / 2 - 0.05), 0.34, 0.034, n=80)
    return b.build(coll, 40).data, skin.build(coll, 40).data

def lanterns(coll, tcoll):
    R = round_lantern(tcoll); P = palace_lantern(tcoll); c = Builder("lantern_hangers")
    def lamp(name, parts, M):
        for part, tag in zip(parts, ("", "_silk")): place(name + tag, part, M, coll).visible_shadow = not tag
    def hang(x, y, z, s, cord): lamp("lantern", R, T(x, y, z) @ Rz(rng.uniform(0, 6.28)) @ Rx(rng.normal(0, 0.012)) @ S(s)); c.add(tube([(x, y, z + 0.40 * s), (x, y, z + 0.40 * s + cord)], 0.006, 5), "rope"); LAMPS.append((x, y, z, s, "round"))
    for sx in (-1, 1):
        hang(sx * 3.05, 4.30, 3.42, 1.35, 1.20); hang(sx * 7.45, 4.78, 2.98, 0.95, 0.75); hang(sx * 1.55, -11.72, 2.42, 0.92, 0.80)
        for y in (-10.2, -5.0, 0.2, 4.1):                           # lamp posts in the railing, lantern on a carved crook
            x = sx * 10.7; b = c; b.add(rbox(0.34, 0.34, 0.22, 0.02, 2), "bluestone", T(x, y, 0.11)); b.add(rbox(0.26, 0.26, 0.10, 0.02, 2), "bluestone", T(x, y, 0.27)); b.add(rbox(0.11, 0.11, 2.45, 0.014, 2), "lacquer_red", T(x, y, 1.52)); b.add(rbox(0.17, 0.17, 0.05, 0.012), "gold", T(x, y, 2.74)); b.add(ball(0.055, 0.055, 0.075), "gold", T(x, y, 2.83))
            t = np.linspace(0, 1, 16); b.add(tube(np.stack([x - sx * 0.62 * t, np.full(16, y), 2.40 + 0.26 * np.sin(t * PI * 0.72)], 1), np.linspace(0.030, 0.020, 16), 8), "lacquer_red"); b.add(tube(spiral(0, 0, 0.075, 0.012, PI if sx > 0 else 0, 1.2 * (-1 if sx > 0 else 1), 20) + np.array([x - sx * 0.68, y, 2.60]), np.linspace(0.018, 0.008, 20), 6), "gold")
            br, car = sparrow_brace(0.40, 0.24, 0.035); M = T(x, y, 2.40) @ (S(-1, 1, 1) if sx > 0 else np.eye(4)); b.add(car, "gold", M, S(0.95, 1, 1)); hang(x - sx * 0.58, y, 2.10, 0.78, 0.18)
        c.add(revolve([(0.085, 0), (0.070, 4.35)], 20), "lacquer_red", T(sx * 10.72, -6.5, 0)); c.add(revolve([(0.10, 0), (0.12, 0.03), (0.07, 0.08), (0.09, 0.14), (0.0, 0.22)], 16), "gold", T(sx * 10.72, -6.5, 4.33)); c.add(rbox(0.42, 0.42, 0.26, 0.03, 2), "bluestone", T(sx * 10.72, -6.5, 0.13))
    f = lambda x: 4.25 - 0.95 * (1 - (x / 10.7) ** 2) ; X = np.linspace(-10.7, 10.7, 60); c.add(tube(np.stack([X, np.full(60, -6.5), f(X)], 1), 0.010, 6), "rope")
    for x in (-8.4, -5.2, -2.1, 2.1, 5.2, 8.4): hang(x, -6.5, f(x) - 0.62, 0.95, 0.24)        # a gap in the middle keeps the name board in view
    for sx in (-1, 1): lamp("palace_lantern", P, T(sx * 2.35, 7.0, 4.02) @ Rz(PI / 6)); c.add(tube([(sx * 2.35, 7.0, 4.42), (sx * 2.35, 7.0, 5.24)], 0.006, 5), "rope"); LAMPS.append((sx * 2.35, 7.0, 4.02, 1.0, "palace")); lamp("palace_lantern", P, T(sx * 7.35, 8.2, 3.15) @ Rz(PI / 6) @ S(0.85)); c.add(tube([(sx * 7.35, 8.2, 3.48), (sx * 7.35, 8.2, 4.35)], 0.006, 5), "rope"); LAMPS.append((sx * 7.35, 8.2, 3.15, 0.85, "palace"))
    c.build(coll)


# ------------------------------------------------------------------ cloth
def fringe(b, P, L=0.09, mat="tassel_gold", step=0.0055):
    """Row of hanging threads under a polyline, with a twisted cord along its top."""
    P = np.asarray(P, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = max(2, int(s[-1] / step)); q = np.linspace(0, s[-1], n); X = np.stack([np.interp(q, s, P[:, j]) for j in range(3)], 1); tn = np.gradient(X, axis=0); tn /= np.maximum(np.linalg.norm(tn, axis=1, keepdims=True), 1e-9)
    w = step * 0.42; j = rng.normal(0, 0.004, (n, 2)); l = L * rng.uniform(0.92, 1.03, n); lo = X - np.c_[np.zeros(n), np.zeros(n), l] + np.c_[j, np.zeros(n)]; up = X
    v = np.stack([up - tn * w, up + tn * w, lo + tn * w * 1.2, lo - tn * w * 1.2], 1).reshape(-1, 3); b.add(Geo(v, np.arange(4 * n).reshape(-1, 4)), mat); b.add(tube(P, 0.009, 6, caps=False), mat)

def tied_drape(b, sx, x_out, top, bottom, W0, tie=0.60, y=5.42, folds=15, mat="velvet_red"):
    """Heavy stage curtain gathered to a tie-back. Cloth length across is conserved, so folds deepen as it narrows."""
    ph = rng.uniform(-0.5, 0.5, folds * 2 + 3); H = top - bottom; Lc = W0 * 1.75
    def width(V): a = np.where(V < tie, 0.30 + (W0 - 0.30) * (1 - np.clip(V / tie, 0, 1) ** 2.5), 0.30 + 0.62 * (1 - np.exp(-np.clip(V - tie, 0, 1) * 5.0))); return a
    def f(U, V):
        w = width(V); uu = U + 0.010 * np.interp(U * folds * 2, np.arange(len(ph)), ph); amp = np.clip(Lc / (4 * folds) * np.sqrt(np.clip(1 - (w / Lc) ** 2, 0.05, 1)), 0.01, 0.075); gather = np.exp(-((V - tie) / 0.035) ** 2); amp = amp * (1 - 0.55 * gather)
        a = 2 * PI * folds * uu + 0.8 * np.sin(V * 5 + U * 3); fold = np.sin(a) + 0.28 * np.sin(2 * a + 1.0) + 0.16 * np.sin(0.37 * a + 4 * V)
        x = x_out - w * U + 0.006 * np.cos(a) * (w / W0); belly = 0.10 * np.sin(np.clip(V / tie, 0, 1) * PI) * U + 0.05 * np.where(V > tie, 1 - np.exp(-(V - tie) * 9), 0); sag = 0.05 * np.where(V < tie, np.sin(V / tie * PI), 0) * U
        return sx * x, y - belly - amp * fold - 0.03 * gather * np.cos((U - 0.5) * PI), top - V * H - sag
    nu, nv = folds * 22, 90
    for u0, u1, m, k in ((0.0, 0.955, mat, nu), (0.955, 1.0, "silk_gold", 14)):
        g = sheet(f, k, nv, (u0, u1), (0, 0.975)); g.pc = np.c_[g.uv[:, 0] * Lc, np.zeros(len(g.v)), g.uv[:, 1] * H]; b.add(g if sx < 0 else Geo(g.v, g.q[:, ::-1], pc=g.pc, uv=g.uv), m, rnd=0.3)
    g = sheet(f, nu, 3, (0, 1), (0.945, 0.985)); g.v[:, 1] -= 0.004; g.pc = np.c_[g.uv[:, 0] * Lc, np.zeros(len(g.v)), g.uv[:, 1] * H]; b.add(g, "silk_gold", rnd=0.6); U = np.linspace(0, 1, nu); P = np.stack(f(U, np.full(nu, 0.985)), 1); fringe(b, P, 0.10)
    zt = top - tie * H; cx = sx * (x_out - 0.15); a = np.linspace(0, 2 * PI, 40)                 # tie-back cord with two tassels
    for d in (-0.018, 0.018): b.add(tube(np.stack([cx + 0.185 * np.cos(a), y - 0.03 + 0.105 * np.sin(a), zt + d + 0.05 * sx * np.cos(a)], 1), 0.017, 8, closed=False), "tassel_gold")
    for d in (0.0, 0.07): M = T(cx - sx * (0.05 + d), y - 0.155, zt - 0.05 - d * 0.6); b.add(tube([(0, 0.03, 0.06), (0, 0.0, 0.0), (0, 0, -0.03)], 0.008, 6), "tassel_gold", M); tassel(b, M @ S(1.3), 0.26, 0.036, "tassel_gold", 90)

def curtains(coll):
    b = Builder("stage_curtains")
    for sx in (-1, 1): b.part("stage.curtain" + "_EW"[sx], name=["stage curtain", "幕布"], can=["open", "search", "mark"], sound="cloth", holds=[kit.room_in(T(sx * 3.70, 5.72, 1.02), (0, 0, 0.75), (0.35, 0.25, 1.4))], hinge=kit.turn_about(np.eye(4), (sx * 3.93, 5.42, 1.05), (0, 0, sx), 0.7)); tied_drape(b, sx, 3.93, 4.02, 1.05, 1.55)
    b.part()
    n = 5; W = 7.72; s = W / n; z = 4.04; y = 5.36                                              # swagged valance with gold fringe and jabots
    for i in range(n):
        x0 = -W / 2 + i * s; e = 0.02 * (i % 2)
        def f(U, V): c = np.clip(1 - (2 * U - 1) ** 2, 0, 1); pl = np.sin(V * 2 * PI * 5.5); d = 0.05 + V * 0.36; return x0 + s * (0.5 + (U - 0.5) * (1.04 - 0.10 * V)), y - e - 0.03 - 0.12 * V * c ** 0.6 - 0.024 * pl * c ** 0.5 * (1 - 0.4 * V), z - 0.05 * V - d * c ** 0.85
        g = sheet(f, 60, 66); g.uv = g.uv * np.array([1.5, 0.75]); b.add(g, "brocade_red"); U = np.linspace(0, 1, 60); fringe(b, np.stack(f(U, np.ones(60)), 1), 0.085)
    for i in range(n + 1):
        x = -W / 2 + i * s; k = 0.30
        def j(U, V): a = 2 * PI * 3 * U; return x + (U - 0.5) * k * (0.55 + 0.55 * V), y - 0.10 - 0.030 * np.sin(a) * (0.5 + 0.5 * V) - 0.02 * V, z + 0.01 - V * (0.62 + 0.10 * np.cos(a))
        g = sheet(j, 60, 24); g.uv = g.uv * np.array([0.5, 0.7]); b.add(g, "brocade_gold"); U = np.linspace(0, 1, 60); fringe(b, np.stack(j(U, np.ones(60)), 1), 0.075, "tassel_red"); b.add(join([ball(0.055, 0.045, 0.055), *[ball(0.040, 0.018, 0.022).at(T(0.055 * math.cos(q * PI / 3), 0, 0.055 * math.sin(q * PI / 3)), Ry(-q * PI / 3)) for q in range(6)]]), "gold", T(x, y - 0.135, z - 0.01))
    b.add(revolve([(0.028, 0), (0.028, 7.95)], 14).at(Ry(PI / 2)), "brass", T(-3.975, 5.40, 4.06)); b.build(coll, 70)


def screen(coll, H):
    """Six-fold screen with the blue-green landscape, standing in a shallow zigzag on carved feet."""
    b = Builder("landscape_screen"); n = 6; W, h = 4.36, 2.72; w = W / n; z0 = H + 0.13; a = 0.16; p = np.array([0.0, 0.0]); x0 = -W * math.cos(a) / 2
    for i in range(n):
        sg = 1 if i % 2 == 0 else -1; M = T(x0 + (i + 0.5) * w * math.cos(a), 10.30, z0) @ Rz(sg * a); f = 0.055; iw = w - 2 * f; top = h * 0.835; bt = 0.30
        s_ = -1 if i < 3 else 1; b.part(f"stage.screen{i + 1}", name=["painted screen", "屏风"], can=["move", "search", "mark"], sound="wood", holds=[kit.room_in(M, (0, 0.16, 0.8), (0.50, 0.14, 1.2))], hinge=kit.turn_about(M, (-s_ * w / 2, 0, 0), (0, 0, s_ * sg), 1.1), **({} if i in (2, 3) else {"on": f"stage.screen{i + 1 - s_}"}))
        g = sheet(lambda U, V: ((U - 0.5) * iw, np.full_like(U, -0.012), bt + V * (top - bt)), 1, 1); g.uv = np.stack([(i + g.uv[:, 0]) / n, g.uv[:, 1]], 1); b.add(g, "landscape", M); b.add(rbox(iw, 0.02, h - 0.05, 0.003), "board_dark", M, T(0, 0.006, h / 2))
        for sx in (-1, 1): b.add(rbox(f, 0.042, h + 0.10, 0.007, 2), "rosewood", M, T(sx * (w - f) / 2, 0, h / 2 - 0.05)); b.add(rbox(f * 1.02, 0.046, 0.10, 0.006), "brass", M, T(sx * (w - f) / 2, 0, -0.05)); b.add(rbox(f * 1.02, 0.046, 0.05, 0.006), "brass", M, T(sx * (w - f) / 2, 0, h - 0.02))
        for z, d in ((0.03, 0.06), (bt - 0.02, 0.05), (top + 0.02, 0.05), (h - 0.03, 0.06)): b.add(rbox(iw + 0.004, 0.038, d, 0.006, 2), "rosewood", M, T(0, 0, z))
        for z0_, z1_ in ((0.06, bt - 0.045), (top + 0.045, h - 0.06)): c = (z0_ + z1_) / 2; b.add(rbox(iw, 0.014, z1_ - z0_, 0.003), "lacquer_black", M, T(0, -0.006, c)); b.add(scrollwork(iw * 0.88, (z1_ - z0_) * 0.72, 3, 0.0085, 6), "gold", M, T(0, -0.016, c))
        for z in (bt, top): b.add(rbox(iw, 0.006, 0.010, 0.002), "gold", M, T(0, -0.021, z))
        for sx in (-1, 1): b.add(rbox(0.010, 0.006, top - bt, 0.002), "gold", M, T(sx * iw / 2, -0.021, (top + bt) / 2))
    b.build(coll)


def carpet(coll, H):
    b = Builder("stage_carpet"); w, d = 4.7, 3.05; b.part("stage.carpet", name=["carpet", "地毯"], can=["move", "mark"], sound="cloth", slide=[0, 0.8, 0])
    def f(U, V): x = (U - 0.5) * w; y = (V - 0.5) * d; return x, y, 0.012 + 0.004 * np.sin(x * 2.1 + y) * np.sin(y * 3.3) + 0.010 * np.exp(-((x - 1.9 - 0.2 * y) / 0.09) ** 2) * np.exp(-((y + 1.0) / 0.5) ** 2)
    b.add(sheet(f, 120, 80), "rug", T(0, 7.15, H)); b.add(rbox(w - 0.02, d - 0.02, 0.005, 0.002), "robe_black", T(0, 7.15, H + 0.0035))
    for sx in (-1, 1):
        th = []
        for y in np.arange(-d / 2 + 0.01, d / 2, 0.012): j = rng.normal(0, 0.008, 2); th.append(tube([(sx * w / 2, y, 0.012), (sx * (w / 2 + 0.05), y + j[0] * 0.5, 0.006), (sx * (w / 2 + 0.10 + j[1]), y + j[0], 0.004)], 0.0026, 4, caps=False))
        b.add(join(th), "string", T(0, 7.15, H))
    b.build(coll)


# ------------------------------------------------------------------ furniture
def armchair(b, M, cover="chair_cover"):
    """官帽椅: yoke-back armchair with an embroidered cover over the back."""
    w, d, sh = 0.58, 0.46, 0.50; W = "rosewood"
    for sx in (-1, 1):
        b.add(tube([(sx * w / 2 * 1.03, -d / 2, 0), (sx * w / 2, -d / 2, 0.25), (sx * w / 2, -d / 2, sh), (sx * w / 2 * 1.02, -d / 2 + 0.02, sh + 0.20)], [0.019, 0.018, 0.018, 0.015], 10), W, M); b.add(tube([(sx * w / 2 * 1.03, d / 2, 0), (sx * w / 2, d / 2, sh), (sx * w / 2 * 0.97, d / 2 + 0.02, sh + 0.35), (sx * w / 2 * 0.95, d / 2 + 0.055, sh + 0.64)], [0.019, 0.019, 0.017, 0.015], 10), W, M)
        b.add(tube([(sx * w / 2 * 1.06, -d / 2 - 0.03, sh + 0.20), (sx * w / 2 * 1.05, -0.05, sh + 0.215), (sx * w / 2, d / 2 + 0.012, sh + 0.25)], 0.0165, 10), W, M); b.add(tube([(sx * w / 2, 0.0, sh), (sx * w / 2 * 1.08, 0.01, sh + 0.10), (sx * w / 2 * 1.04, 0.0, sh + 0.21)], 0.011, 8), W, M); b.add(rbox(0.026, d, 0.034, 0.006), W, M, T(sx * w / 2, 0, 0.14))
    b.add(tube([(-0.35, d / 2 + 0.05, sh + 0.635), (-0.22, d / 2 + 0.058, sh + 0.645), (-0.10, d / 2 + 0.055, sh + 0.675), (0.10, d / 2 + 0.055, sh + 0.675), (0.22, d / 2 + 0.058, sh + 0.645), (0.35, d / 2 + 0.05, sh + 0.635)], [0.014, 0.018, 0.024, 0.024, 0.018, 0.014], 10), W, M)
    b.add(rbox(w + 0.03, d + 0.03, 0.035, 0.010, 2, "x"), W, M, T(0, 0, sh)); b.add(rbox(w - 0.08, d - 0.08, 0.012, 0.005), "elm", M, T(0, 0, sh + 0.016)); b.add(rbox(w, 0.026, 0.045, 0.006), W, M, T(0, -d / 2, 0.09)); b.add(rbox(w, 0.026, 0.034, 0.006), W, M, T(0, d / 2, 0.18)); [b.add(rbox(w - 0.03, 0.018, 0.05, 0.006), W, M, T(0, s_ * d / 2, sh - 0.045)) for s_ in (-1, 1)]
    sp = sheet(lambda U, V: ((U - 0.5) * 0.15, d / 2 + 0.02 + 0.03 * V + 0.022 * np.sin(V * 2 * PI), sh + 0.02 + V * 0.63), 4, 16); b.add(sp, W, M)
    if cover:                                                       # cloth over the crest, down the back rest, across the seat and down the front
        path = np.array([(d / 2 + 0.115, sh + 0.10), (d / 2 + 0.10, sh + 0.45), (d / 2 + 0.085, sh + 0.66), (d / 2 + 0.055, sh + 0.705), (d / 2 + 0.018, sh + 0.66), (d / 2 - 0.012, sh + 0.40), (d / 2 - 0.022, sh + 0.10), (d / 2 - 0.06, sh + 0.032), (0.0, sh + 0.029), (-d / 2 - 0.005, sh + 0.029), (-d / 2 - 0.026, sh + 0.0), (-d / 2 - 0.032, sh - 0.20), (-d / 2 - 0.036, sh - 0.40)]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))]; L = s[-1]
        cy, cz = CubicSpline(s, path[:, 0]), CubicSpline(s, path[:, 1])
        def f(U, V):                                                # soft drape: rounded turns, slack across the back rest, loose folds at the hems
            q = V * L; lin = np.interp(q, s, path[:, 0]), np.interp(q, s, path[:, 1]); y = 0.55 * lin[0] + 0.45 * np.clip(cy(q), lin[0] - 0.02, lin[0] + 0.02); z = 0.55 * lin[1] + 0.45 * np.clip(cz(q), lin[1] - 0.02, lin[1] + 0.02); hang = np.clip((V - 0.80) * 6, 0, 1); rest = np.exp(-((V - 0.50) / 0.10) ** 2)
            return (U - 0.5) * (0.435 + 0.006 * np.sin(V * 31)), y - (0.007 * np.sin(U * 13 + 0.6) + 0.004 * np.sin(U * 27 + 2)) * hang - (0.006 * np.sin(U * 5.5 + V * 26) + 0.003 * np.sin(U * 17 - V * 40)) * rest - 0.010 * hang, z + 0.003 * np.sin(U * 8 + V * 60) * np.exp(-((V - 0.72) / 0.05) ** 2) + 0.003
        g = sheet(f, 48, 220); g.uv = np.stack([g.uv[:, 0], 1 - g.uv[:, 1]], 1); b.add(g, cover, M); U = np.linspace(0, 1, 20); [fringe(b, (np.stack(f(U, np.full(20, v_)), 1)) @ M[:3, :3].T + M[:3, 3], 0.05) for v_ in (0.0, 1.0)]

def judge_table(coll, H):
    """一桌二椅: the table and two chairs of the opera stage, with an official's desk set."""
    b = Builder("stage_table"); w, d, h = 1.72, 0.74, 0.84; M = T(0, 8.75, H); desk = lambda id, en, zh, sound, can=("lift",), **k: b.part("stage.judge." + id, name=[en, zh], can=list(can), sound=sound, on="stage.judge", **k); b.part("stage.judge", name=["the judge's table", "公案"], can=["search", "mark"], sound="wood", holds=[kit.room_in(M, (0, 0, 0.36), (1.45, 0.55, 0.70))])
    b.add(rbox(w, d, 0.05, 0.014, 2, "x"), "rosewood", M, T(0, 0, h - 0.025)); [b.add(rbox(0.065, 0.065, h - 0.05, 0.010, 2), "rosewood", M, T(sx * (w / 2 - 0.07), sy * (d / 2 - 0.07), (h - 0.05) / 2)) for sx in (-1, 1) for sy in (-1, 1)]; [b.add(rbox(w - 0.2, 0.03, 0.10, 0.008), "rosewood", M, T(0, sy * (d / 2 - 0.07), h - 0.11)) for sy in (-1, 1)]
    P = np.array([(-w / 2 - 0.012, d / 2 - 0.05), (-w / 2 - 0.012, -d / 2 - 0.012), (w / 2 + 0.012, -d / 2 - 0.012), (w / 2 + 0.012, d / 2 - 0.05)]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; L = s[-1]     # embroidered frontal wraps three sides
    def skirt(U, V):
        q = U * L; x = np.interp(q, s, P[:, 0]); y = np.interp(q, s, P[:, 1]); fold = (0.010 * np.sin(q * 21) + 0.006 * np.sin(q * 47 + 1)) * (1 - V) ** 0.7; front = (q > s[1]) & (q < s[2]); side = np.where(q <= s[1], -1, 1); return np.where(front, x, x + side * (fold + 0.022 * (1 - V))), np.where(front, y - fold - 0.022 * (1 - V), y), 0.03 + V * (h - 0.025)
    g = sheet(skirt, 260, 14); u = (g.uv[:, 0] * L - s[1]) / w; g.uv = np.stack([np.where(u < 0, u + 1, np.where(u > 1, u - 1, u)), g.uv[:, 1]], 1); desk("cloth", "the table's cloth", "桌围", "cloth", ("open", "search", "mark"), hinge=kit.turn_about(M, (0, -d / 2 - 0.012, h), (1, 0, 0), -1.15)); b.add(g, "skirt", M); U = np.linspace(0, 1, 200); Q = np.stack(skirt(U, np.zeros(200)), 1); fringe(b, Q @ M[:3, :3].T + M[:3, 3] + np.array([0, 0, 0.055]), 0.075)
    b.part("stage.judge"); b.add(rbox(w + 0.03, d + 0.03, 0.006, 0.002), "brocade_red", M, T(0, 0, h + 0.003)); D = M @ T(0, 0, h + 0.006)
    desk("gavel", "the judge's gavel", "惊堂木", "wood", ("lift", "strike")); b.add(rbox(0.15, 0.055, 0.035, 0.006, 2), "rosewood", D, T(0.10, -0.16, 0.0175), Rz(0.2)); desk("brushes", "brush pot", "笔筒", "china", ("lift", "break")); b.add(revolve([(0, 0), (0.052, 0), (0.055, 0.01), (0.050, 0.06), (0.054, 0.12), (0.047, 0.12), (0.044, 0.02), (0, 0.018)], 24), "bluewhite", D, T(0.52, 0.02, 0))
    for k in range(5): a = k * 1.3; top = np.array([0.03 * math.cos(a), 0.03 * math.sin(a), 0.25 + 0.02 * (k % 3)]); b.add(tube([(0.012 * math.cos(a), 0.012 * math.sin(a), 0.02), top], 0.0045, 6), "bamboo", D, T(0.52, 0.02, 0)); b.add(tube([top, top * np.array([1.1, 1.1, 1]) + np.array([0, 0, 0.022]), top * np.array([1.15, 1.15, 1]) + np.array([0, 0, 0.045])], [0.005, 0.0065, 0.001], 8), "robe_black", D, T(0.52, 0.02, 0))
    desk("seal", "wrapped seal box", "印匣", "cloth", ("lift", "open")); Q = D @ T(-0.05, 0.12, 0) @ Rz(0.25); K = Q @ T(0, 0, 0.168); b.add(revolve([(0, 0), (0.126, 0), (0.134, 0.010), (0.133, 0.105), (0.122, 0.120), (0.070, 0.136), (0.030, 0.158), (0.022, 0.170), (0, 0.172)], 4), "brocade_gold", Q, Rz(PI / 4))      # seal box wrapped in brocade, tied on top
    for sx in (-1, 1):
        t = np.linspace(0, 1, 22); b.add(tube(np.stack([sx * 0.062 * np.sin(PI * t) ** 0.8, 0.020 * np.sin(2 * PI * t), 0.006 + 0.026 * np.sin(PI * t) + 0.004 * np.cos(2 * PI * t)], 1), 0.0095, 8, squash=0.45), "brocade_gold", K); b.add(tube([(0, 0, 0), (sx * 0.03, -0.03, 0.004), (sx * 0.062, -0.062, -0.022), (sx * 0.075, -0.080, -0.050)], [0.008, 0.012, 0.013, 0.010], 8, squash=0.3), "brocade_gold", K)
    b.add(ball(0.019), "brocade_gold", K, T(0, 0, 0.004)); desk("inkstone", "ink stone", "砚台", "stone"); b.add(rbox(0.20, 0.13, 0.022, 0.006, 2), "robe_black", D, T(0.30, -0.08, 0.011)); desk("paper", "sheet of paper", "状纸", "paper", ("lift", "read", "mark")); b.add(rbox(0.36, 0.24, 0.003, 0.001), "cream", D, T(-0.16, -0.17, 0.002), Rz(-0.08))
    for sx in (-1, 1):                                              # brass candlesticks
        C = D @ T(sx * 0.70, 0.10, 0); desk("candle" + "_EW"[sx], "candlestick", "烛台", "metal", ("light", "lift")); b.add(revolve([(0, 0), (0.060, 0), (0.062, 0.008), (0.030, 0.022), (0.014, 0.045), (0.022, 0.065), (0.012, 0.085), (0.012, 0.15), (0.020, 0.165), (0.045, 0.175), (0.046, 0.181), (0.010, 0.180)], 24), "brass", C); b.add(revolve([(0.014, 0.18), (0.014, 0.30), (0.011, 0.305), (0, 0.300)], 14), "candle", C); b.add(revolve([(0, 0.308), (0.006, 0.318), (0.0055, 0.330), (0, 0.352)], 10), "flame", C); LAMPS.append((sx * 0.70, 8.85, H + h + 0.34, 0.3, "candle"))
    for sx in (-1, 1): b.part("stage.chair" + "_EW"[sx], name=["armchair", "官帽椅"], can=["move", "mark"], sound="wood"); armchair(b, T(sx * 1.38, 8.95, H) @ Rz(sx * 0.22))
    b.build(coll)

def flags(coll, H):
    """Pairs of embroidered command flags in a turned stand at each side of the stage."""
    b = Builder("stage_flags")
    for sx in (-1, 1):
        X, Y = sx * 3.42, 9.45; st = "stage.flags" + "_EW"[sx]; b.part(st, name=["stand of command flags", "令旗架"], can=["move"], sound="wood"); b.add(revolve([(0, 0), (0.24, 0), (0.25, 0.03), (0.20, 0.06), (0.15, 0.08), (0.17, 0.16), (0.12, 0.24), (0.14, 0.40), (0.16, 0.44), (0.0, 0.44)], 32), "rosewood", T(X, Y, H)); b.add(revolve([(0.162, 0.41), (0.170, 0.425), (0.162, 0.44)], 32), "brass", T(X, Y, H))
        for k in range(4):
            a = k * PI / 2 + 0.6; lean = 0.085; M = T(X + 0.07 * math.cos(a), Y + 0.07 * math.sin(a), H + 0.40) @ Rz(a) @ Ry(lean); L = 2.05; b.part(f"{st}.flag{k + 1}", name=["command flag", "令旗"], can=["lift", "move"], sound="cloth", on=st, pivot=[float(x) for x in M[:3, 3]]); b.add(tube([(0, 0, 0), (0, 0, L)], 0.013, 10), "lacquer_red", M); b.add(revolve([(0.014, L), (0.030, L + 0.02), (0.012, L + 0.05), (0.034, L + 0.12), (0.0, L + 0.26)], 4), "gold", M); tassel(b, M @ T(0.02, 0, L + 0.02) @ S(0.9), 0.16, 0.026, "tassel_red", 40)
            def f(U, V): droop = 0.72 * U; return 0.012 + 0.34 * U * np.cos(0.55 * U), 0.055 * np.sin(U * 6.5 + V * 2.0 + k) * U ** 0.7 + 0.018 * np.sin(U * 17 + k) * U, L - 0.05 - V * 0.62 * (1 - 0.25 * U) - droop * 0.55 * U ** 0.6
            g = sheet(f, 50, 24); g.uv = g.uv * np.array([0.7, 0.8]); b.add(g, ("brocade_blue", "brocade_red", "brocade_gold", "brocade_red")[k], M); t = np.linspace(0, 1, 40); [fringe(b, np.stack(f(t, np.full(40, 1.0)), 1) @ M[:3, :3].T + M[:3, 3], 0.05, "tassel_gold", 0.008)]
    b.build(coll, 60)

def drum_stool(b, M, h=0.46, r=0.185):
    pr = [(0, 0), (r * 0.80, 0), (r * 0.84, 0.012), (r * 0.82, 0.03), (r * 0.94, h * 0.25), (r * 1.0, h * 0.5), (r * 0.94, h * 0.75), (r * 0.84, h - 0.045), (r * 0.90, h - 0.030), (r * 0.92, h - 0.012), (r * 0.88, h), (r * 0.84, h)]; b.add(revolve(pr, 40), "elm", M); b.add(revolve([(r * 0.86, h - 0.008), (r * 0.855, h - 0.001), (r * 0.83, h + 0.003), (0, h + 0.004)], 40).grain("y"), "elm", M)
    for z, q in ((h * 0.14, 0.885), (h * 0.86, 0.885)): b.add(revolve([(r * q, z - 0.012), (r * q + 0.009, z - 0.007), (r * q + 0.009, z + 0.007), (r * q, z + 0.012)], 40), "elm", M); b.add(join([ball(0.0085, seg=8, rings=5).at(T((r * q + 0.008) * math.cos(k * PI / 10), (r * q + 0.008) * math.sin(k * PI / 10), z)) for k in range(20)]), "brass", M)
    for k in range(5):                                              # carved panels on the belly
        a = k * 2 * PI / 5; t = np.linspace(0, 2 * PI, 30); P = np.stack([(r * (0.99 + 0.012 - 0.10 * (np.sin(t) * 0.6) ** 2)) * np.cos(a + 0.42 * np.cos(t)), (r * (0.99 + 0.012 - 0.10 * (np.sin(t) * 0.6) ** 2)) * np.sin(a + 0.42 * np.cos(t)), h / 2 + h * 0.21 * np.sin(t)], 1); b.add(tube(P, 0.0055, 5), "elm", M)

def teapot(b, M, mat="bluewhite", s=1.0):
    K = M @ S(s); b.add(revolve([(0, 0), (0.046, 0), (0.048, 0.006), (0.052, 0.010), (0.074, 0.035), (0.082, 0.062), (0.074, 0.092), (0.050, 0.112), (0.040, 0.116), (0.040, 0.112), (0, 0.112)], 36), mat, K); b.add(revolve([(0.043, 0.114), (0.044, 0.120), (0.034, 0.130), (0.014, 0.137), (0.007, 0.140), (0.007, 0.145), (0.013, 0.152), (0.011, 0.162), (0, 0.166)], 28), mat, K); t = np.linspace(0, 1, 12)
    def bend(*p): p = np.array(p); q = np.linspace(0, len(p) - 1, 26); f = CubicSpline(np.arange(len(p)), p)(q); return np.c_[f[:, 0], 0 * q, f[:, 1]]
    b.add(tube(bend((0.052, 0.040), (0.088, 0.052), (0.108, 0.082), (0.122, 0.112), (0.142, 0.126)), np.linspace(0.021, 0.0080, 26), 14), mat, K)          # spout and handle both start inside the wall
    b.add(tube(bend((-0.062, 0.096), (-0.092, 0.112), (-0.124, 0.102), (-0.134, 0.074), (-0.114, 0.046), (-0.070, 0.036)), np.interp(np.linspace(0, 1, 26), [0, 0.15, 0.6, 1], [0.0085, 0.0068, 0.0062, 0.0080]), 10), mat, K)

def cup(b, M, mat="bluewhite", tea=True):
    b.add(revolve([(0, 0.004), (0.030, 0.004), (0.050, 0.010), (0.058, 0.017), (0.057, 0.019), (0.030, 0.010), (0, 0.009)], 28), mat, M); b.add(revolve([(0, 0.010), (0.016, 0.010), (0.017, 0.016), (0.026, 0.026), (0.034, 0.045), (0.038, 0.060), (0.036, 0.060), (0.031, 0.045), (0.023, 0.029), (0, 0.024)], 28), mat, M)
    if tea: b.add(revolve([(0, 0.050), (0.0325, 0.050)], 28), "tea", M)

def dish(b, M, mat, food):
    b.add(revolve([(0, 0), (0.035, 0), (0.036, 0.010), (0.070, 0.020), (0.085, 0.032), (0.083, 0.034), (0.066, 0.024), (0, 0.016)], 32), mat, M)
    if food == "seeds": b.add(join([ball(0.0075, 0.0045, 0.0028, 6, 4).at(T(*(0.045 * math.sqrt(rng.random()) * np.array([math.cos(q), math.sin(q)])), 0.022 + 0.014 * rng.random()), Rz(rng.uniform(0, 6)), Rx(rng.uniform(-0.6, 0.6))) for q in rng.uniform(0, 6.28, 90)]), "seeds", M)
    else: [b.add(revolve([(0, 0), (0.022, 0), (0.025, 0.006), (0.024, 0.017), (0.019, 0.021), (0, 0.022)], 16, wob=lambda th: 1 + 0.05 * np.cos(th * 8)), "candle", M, T(0.036 * math.cos(q), 0.036 * math.sin(q), 0.019 + z), rnd=rng.random()) for q, z in ((0.3, 0), (2.4, 0), (4.5, 0), (1.2, 0.022))]

def folding_fan(b, M):
    n = 18; a = np.linspace(-1.15, 1.15, n * 2 + 1); r0, r1 = 0.085, 0.235; v = []
    for r in (r0, r1): v += [(r * math.sin(t), r * math.cos(t), 0.006 + (0.007 if k % 2 else 0.0) * r / r1) for k, t in enumerate(a)]
    m = len(a); q = [(k, k + 1, k + 1 + m, k + m) for k in range(m - 1)]; b.add(Geo(v, q), "cream", M); [b.add(rbox(0.007, 0.235 if k in (0, n) else 0.10, 0.002, 0.0006), "rosewood", M, Rz(-t), T(0, 0.1175 if k in (0, n) else 0.05, 0.004)) for k, t in enumerate(a[::2])]

def table_set(coll, k):
    """Square tea table (八仙桌) with four drum stools; three different table tops."""
    b = Builder(f"tea_table_{'abc'[k]}"); w, h = 0.94, 0.78; W = "elm"
    for sg in (-1, 1): b.add(rbox(w, 0.10, 0.034, 0.010, 2, "x"), W, T(0, sg * (w / 2 - 0.05), h - 0.017)); b.add(rbox(0.10, w - 0.20, 0.034, 0.010, 2, "y"), W, T(sg * (w / 2 - 0.05), 0, h - 0.017))
    for i in range(3): b.add(rbox((w - 0.2) / 3 - 0.002, w - 0.2, 0.026, 0.004, 1, "y"), W, T((i - 1) * (w - 0.2) / 3, 0, h - 0.018))
    for sx, sy in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
        x, y = sx * (w / 2 - 0.075), sy * (w / 2 - 0.075); b.add(rbox(0.062, 0.062, h - 0.05, 0.010, 2), W, T(x, y, (h - 0.05) / 2 + 0.015)); b.add(rbox(0.078, 0.078, 0.045, 0.016, 2), W, T(x + sx * 0.004, y + sy * 0.004, 0.0225))
    t = np.linspace(-1, 1, 21); L = w - 0.21
    for q in range(4):                                              # waist, beaded apron and hump-back stretchers
        M = Rz(q * PI / 2) @ T(0, -(w / 2 - 0.075), 0); b.add(rbox(w - 0.13, 0.026, 0.030, 0.006), W, M, T(0, 0, h - 0.048)); low = [(x * L / 2, -0.052 - 0.030 * abs(x) ** 5 - 0.010 * math.cos(x * PI * 2)) for x in t]; b.add(extrude(low + [(L / 2, 0), (-L / 2, 0)], 0.024, 0.005), W, M, T(0, -0.012, h - 0.062))
        P = np.stack([t * L / 2, 0 * t, h - 0.215 + 0.055 * np.clip(1 - (np.abs(t) / 0.62) ** 6, 0, 1)], 1); b.add(tube(P, 0.014, 8), W, M); [b.add(revolve([(0.010, 0), (0.018, 0.018), (0.010, 0.036)], 10), W, M, T(x * L / 2, 0, h - 0.150)) for x in (-0.35, 0, 0.35)]
    for q in range(4): a = q * PI / 2 + rng.normal(0, 0.10); r = 0.74 + rng.uniform(-0.05, 0.10); drum_stool(b, T(r * math.cos(a), r * math.sin(a), 0) @ Rz(rng.uniform(0, 6)))
    top = T(0, 0, h); mt = ("bluewhite", "celadon", "bluewhite")[k]; b.add(rbox(0.40, 0.26, 0.016, 0.006, 2), "rosewood", top, T(0.02, 0.04, 0.010), Rz(0.15)); [b.add(rbox(0.40 if s_[1] else 0.010, 0.010 if s_[1] else 0.26, 0.020, 0.003), "rosewood", top, T(0.02, 0.04, 0.026), Rz(0.15), T(s_[0] * 0.195, s_[1] * 0.125, 0)) for s_ in ((1, 0), (-1, 0), (0, 1), (0, -1))]
    teapot(b, top @ T(-0.05, 0.05, 0.019) @ Rz(0.5 + k), mt); [cup(b, top @ T(x, y, z), mt, True) for x, y, z in (((0.13, 0.04, 0.018), (0.28, -0.24, 0), (-0.29, -0.20, 0), (-0.26, 0.29, 0)), ((0.12, 0.08, 0.018), (0.32, 0.18, 0), (-0.30, 0.10, 0)), ((0.12, 0.02, 0.018), (0.30, -0.10, 0), (-0.08, -0.33, 0), (-0.33, 0.16, 0)))[k]]
    dish(b, top @ T(0.05, -0.23, 0), mt, "seeds"); dish(b, top @ T(0.27, 0.29, 0) if k != 1 else top @ T(-0.20, -0.26, 0), mt, "cakes")
    if k == 1: folding_fan(b, top @ T(0.22, -0.30, 0) @ Rz(0.9))
    if k == 2: C = top @ T(-0.28, -0.20, 0); b.add(revolve([(0, 0), (0.055, 0), (0.057, 0.010), (0.045, 0.018), (0.02, 0.022), (0, 0.022)], 24), "brass", C); b.add(revolve([(0.018, 0.02), (0.018, 0.085), (0, 0.082)], 14), "candle", C); b.add(revolve([(0, 0.086), (0.006, 0.096), (0.0055, 0.108), (0, 0.130)], 10), "flame", C)
    return b.build(coll).data

def broken_china(coll):
    """Shards of a cup, a dish and a teapot, two sets in blue and white (b) and one in green (g) of each, out of sight. The game brings a set to the spot where something of that kind breaks."""
    b = Builder("broken_china"); kinds = dict(cup=([(0, 0), (0.020, 0), (0.024, 0.008), (0.038, 0.030), (0.044, 0.052)], 5, 0.16, "bbg"), plate=([(0, 0.004), (0.045, 0.004), (0.070, 0.014), (0.083, 0.024)], 5, 0.18, "bbg"), pot=([(0, 0), (0.045, 0), (0.068, 0.030), (0.074, 0.060), (0.060, 0.095), (0.030, 0.115)], 8, 0.24, "bbg")); n = 0
    for kind, (profile, pieces, spread, sets) in kinds.items():
        for k, glaze in enumerate(sets, 1): n += 1; at = T(-7.2 + n * 1.4, -1.9, 0.004); b.part(f"stage.broken.{kind}{k}", name=["shards", "碎瓷"], sound="china", hidden=True, state="whole", shown=["broken"], pivot=[float(x) for x in at[:3, 3]]); [b.add(g, {"b": "bluewhite", "g": "celadon"}[glaze], at, rnd=0.03 + 0.1 * j) for j, g in enumerate(kit.shards(profile, pieces, 20 + n, 0.003, spread=spread))]
    b.build(coll, 60)

TABLES = [(x, -0.2) for x in (-6.4, -3.2, 0.0, 3.2, 6.4)] + [(x, -3.6) for x in (-4.8, -1.6, 1.6, 4.8)]
def tea_tables(coll, tcoll):
    V = [table_set(tcoll, k) for k in range(3)]
    for i, (x, y) in enumerate(TABLES):
        k = (1, 0, 2, 0, 1, 0, 2, 1, 0)[i]; a = (i * 5 % 4) * PI / 2 + rng.normal(0, 0.05); M = T(x, y, 0.004) @ Rz(a); place("tea_table", V[k], M, coll)
        if k == 2: p = M @ np.array([-0.28, -0.20, 0.89, 1]); LAMPS.append((p[0], p[1], p[2], 0.3, "candle"))


# ------------------------------------------------------------------ instruments and costumes
def great_drum(b, M):
    r, h = 0.47, 0.62; pr = [(r * 0.90, 0), (r * 0.93, 0.015), (r * 1.06, h * 0.25), (r * 1.12, h * 0.5), (r * 1.06, h * 0.75), (r * 0.93, h - 0.015), (r * 0.90, h)]; b.add(revolve(pr, 56), "lacquer_red", M)
    for z, sg in ((0.0, -1), (h, 1)):
        g = sheet(lambda U, V: (r * 0.93 * U * np.cos(V * 2 * PI), r * 0.93 * U * np.sin(V * 2 * PI), np.full_like(U, z + sg * 0.006)), 6, 56); g.uv = 0.5 + 0.5 * np.stack([g.uv[:, 0] * np.cos(g.uv[:, 1] * 2 * PI), g.uv[:, 0] * np.sin(g.uv[:, 1] * 2 * PI)], 1); b.add(g if sg > 0 else Geo(g.v, g.q[:, ::-1], pc=g.pc, uv=g.uv), "drum_skin", M); b.add(revolve([(r * 0.93, z + sg * 0.006), (r * 0.955, z - sg * 0.005), (r * 0.985, z - sg * 0.055), (r * 0.975, z - sg * 0.060)][::sg], 56), "skin_drum_edge", M)
        for q, m in ((0.022, 60), (0.044, 60)): b.add(join([ball(0.0085, seg=8, rings=5).at(T((r * 0.965 + 0.10 * q) * math.cos((k + (q > 0.03) * 0.5) * 2 * PI / m), (r * 0.965 + 0.10 * q) * math.sin((k + (q > 0.03) * 0.5) * 2 * PI / m), z - sg * q)) for k in range(m)]), "brass", M)
    for k in range(4): a = k * PI / 2 + PI / 4; C = M @ T(r * 1.13 * math.cos(a), r * 1.13 * math.sin(a), h / 2) @ Rz(a); b.add(revolve([(0, 0), (0.035, 0), (0.030, 0.012), (0, 0.02)], 16).at(Ry(PI / 2)), "brass", C); b.add(tube([(0.022 + 0.0, 0.045 * math.sin(t), -0.045 + 0.045 * math.cos(t)) for t in np.linspace(0, 2 * PI, 24)], 0.006, 8), "brass", C)

def drum_side(coll, WF):
    """West pavilion: great drum on its stand, gong in a carved frame, small drum, cymbals and beaters."""
    b = Builder("percussion"); D = T(-7.0, 6.75, WF); b.part("stage.drum", name=["great drum", "大鼓"], can=["strike", "mark"], sound="skin", hinge=kit.turn_about(D @ Rz(0.5), (0, 0, 1.12), (1, 0, 0), 0.05)); great_drum(b, D @ T(0, 0, 1.12) @ Rz(0.5 - PI / 2) @ Ry(1.22) @ T(0, 0, -0.31))
    b.part("stage.drumStand", name=["drum stand", "鼓架"], can=["mark"], sound="wood")
    for k in range(4):                                              # stand with curled feet
        a = k * PI / 2 + PI / 4 + 0.5; u = np.array([math.cos(a), math.sin(a)]); P = [(u[0] * q, u[1] * q, z) for q, z in ((0.52, 0.02), (0.46, 0.06), (0.36, 0.30), (0.40, 0.62), (0.50, 0.98))]; t = np.linspace(0, 1, 5); q = np.linspace(0, 1, 20); P = np.array(P); b.add(tube(np.stack([np.interp(q, t, P[:, j]) for j in range(3)], 1), 0.026, 10), "lacquer_red", D); b.add(ball(0.045), "gold", D, T(*P[-1])); b.add(tube(spiral(0, 0, 0.05, 0.012, -PI / 2, 1.1, 16) @ np.array([[u[0], u[1], 0], [0, 0, 0], [0, 0, 1]]) + np.array([u[0] * 0.53, u[1] * 0.53, 0.066]), np.linspace(0.024, 0.010, 16), 8), "lacquer_red", D)
    for z in (0.20, 0.52): [b.add(beam((0.37 * math.cos(k * PI / 2 + PI / 4 + 0.5), 0.37 * math.sin(k * PI / 2 + PI / 4 + 0.5), z), (0.37 * math.cos(k * PI / 2 + 3 * PI / 4 + 0.5), 0.37 * math.sin(k * PI / 2 + 3 * PI / 4 + 0.5), z), 0.035), "lacquer_red", D) for k in range(4)]
    for q in (0.0, 0.10): b.part("stage.drumStick" + "12"[q > 0], name=["drumstick", "鼓槌"], can=["lift"], sound="wood"); b.add(tube([(0.35 + q, -0.40, 0.03), (0.55 + q, -0.75, 0.02)], [0.010, 0.013], 8), "elm", D); b.add(ball(0.020), "robe_red", D, T(0.55 + q, -0.75, 0.022))
    b.part("stage.gongFrame", name=["gong frame", "锣架"], can=["mark"], sound="wood"); G = T(-9.05, 6.35, WF) @ Rz(0.42); w, h = 1.02, 1.55                                         # gong
    for sx in (-1, 1): b.add(rbox(0.06, 0.06, h, 0.010, 2), "rosewood", G, T(sx * w / 2, 0, h / 2)); b.add(rbox(0.075, 0.46, 0.07, 0.02, 2), "rosewood", G, T(sx * w / 2, 0, 0.035)); br, car = sparrow_brace(0.24, 0.20, 0.03); [b.add(g, m, G, T(sx * (w / 2 - 0.03), 0, h - 0.04), S(-sx, 1, 1)) for g, m in ((br, "rosewood"), (car, "gold"))]; b.add(tube(spiral(0, 0, 0.09, 0.015, 0 if sx > 0 else PI, 1.2 * sx, 24), np.linspace(0.020, 0.010, 24), 8), "gold", G, T(sx * (w / 2 + 0.06), 0, h + 0.10))
    b.add(rbox(w + 0.22, 0.065, 0.075, 0.014, 2), "rosewood", G, T(0, 0, h)); b.add(rbox(w - 0.05, 0.04, 0.05, 0.008), "rosewood", G, T(0, 0, 0.30)); b.add(scrollwork(0.8, 0.14, 4, 0.011, 6), "gold", G, T(0, 0, h + 0.11)); R = 0.355; b.part("stage.gong", name=["gong", "大锣"], can=["strike", "mark"], sound="gong", hinge=kit.turn_about(G, (0, 0, h - 0.03), (1, 0, 0), 0.25)); b.add(revolve([(0, 0.030), (0.085, 0.030), (0.10, 0.012), (0.22, 0.006), (0.30, 0.0), (R - 0.015, -0.006), (R, -0.02), (R - 0.006, -0.075), (R - 0.012, -0.075), (R - 0.014, -0.02), (0.28, -0.010), (0, 0.010)], 64), "gong", G, T(0, -0.0, 0.92), Rx(PI / 2)); [b.add(tube([(sx * 0.16, 0.03, 0.92 + 0.31), (sx * 0.17, 0, h - 0.03)], 0.006, 6), "tassel_red", G) for sx in (-1, 1)]
    b.part("stage.drumBench", name=["bench", "条凳"], can=["mark"], sound="wood"); B = T(-8.35, 5.62, WF); b.add(rbox(0.85, 0.32, 0.035, 0.010, 2), "elm", B, T(0, 0, 0.44)); [b.add(beam((sx * 0.33, sy * 0.10, 0.43), (sx * 0.38, sy * 0.14, 0), 0.04), "elm", B) for sx in (-1, 1) for sy in (-1, 1)]
    for x, r_ in ((-0.22, 0.13), (0.02, 0.13)): b.part("stage.cymbal" + "12"[x > 0], name=["cymbal", "钹"], can=["lift", "strike"], sound="metal", on="stage.drumBench"); b.add(revolve([(r_, 0), (r_ * 0.9, 0.006), (r_ * 0.45, 0.012), (r_ * 0.36, 0.035), (r_ * 0.15, 0.048), (0, 0.050)], 40), "brass", B, T(x, 0.02 - x * 0.2, 0.459)); tassel(b, B @ T(x, 0.02 - x * 0.2, 0.52) @ Rx(1.3) @ S(0.6), 0.16, 0.024, "tassel_red", 26)
    b.part("stage.smallDrum", name=["small drum", "板鼓"], can=["lift", "strike"], sound="skin", on="stage.drumBench"); b.add(revolve([(0.0, 0.0), (0.115, 0), (0.135, 0.02), (0.130, 0.075), (0.09, 0.098), (0, 0.102)], 40).grain("y"), "elm", B, T(0.29, 0, 0.458)); b.add(revolve([(0.05, 0.1005), (0.0, 0.1035)][::-1], 30), "drum_skin", B, T(0.29, 0, 0.458)); b.part("stage.stoolW1", name=["drum stool", "鼓凳"], can=["move"], sound="wood"); drum_stool(b, T(-8.3, 6.15, WF)); b.part("stage.stoolW2", name=["drum stool", "鼓凳"], can=["move"], sound="wood"); drum_stool(b, T(-6.15, 6.0, WF)); b.build(coll)

def pipa(b, M):
    """Four-string lute: pear body, bent neck, frets, pegs."""
    t = np.linspace(0, 1, 40); w = 0.158 * np.sqrt(np.clip(1 - ((t - 0.30) / 0.30) ** 2, 0, 1)) * (t < 0.30) + (t >= 0.30) * (0.134 * (0.5 + 0.5 * np.cos(np.clip((t - 0.30) / 0.58, 0, 1) * PI)) + 0.024); z = t * 0.78
    def back(U, V): a = V * PI; ww = np.interp(U, t, w); return ww * np.cos(a), 0.012 + 0.42 * ww * np.sin(a), U * 0.78
    b.add(sheet(back, 40, 20), "rosewood", M); b.add(extrude([*zip(w, z)] + [*zip(-w[::-1], z[::-1])], 0.012, 0.003, "z"), "string", M, T(0, 0.008, 0)); b.add(tube([(0, 0.02, 0.76), (0, 0.022, 0.86), (0, 0.05, 0.96), (0, 0.10, 1.00)], [0.022, 0.020, 0.018, 0.010], 10), "rosewood", M); [b.add(rbox(0.052 if q > 5 else 0.044, 0.012, 0.006, 0.002), "string", M, T(0, -0.004, 0.30 + 0.036 * q)) for q in range(14)]; b.add(rbox(0.09, 0.014, 0.014, 0.004), "elm", M, T(0, -0.004, 0.11))
    for k in range(4): x = (k - 1.5) * 0.011; b.add(tube([(x * 1.5, -0.010, 0.11), (x, -0.012, 0.60), (x * 0.8, 0.004, 0.88)], 0.0009, 4), "brass", M); b.add(tube([(0, 0.035, 0.875 + 0.025 * k), ((1 if k % 2 else -1) * 0.065, 0.035, 0.875 + 0.025 * k)], [0.004, 0.008], 8), "rosewood", M)

def string_side(coll, WF):
    """East pavilion: zither on trestles, lute on a stand, two-string fiddle, stools."""
    b = Builder("strings"); b.part("stage.zither", name=["zither", "古筝"], can=["strike", "mark"], sound="string"); Z = T(7.35, 6.55, WF) @ Rz(0.10); L = 1.62
    def top(U, V): x = (U - 0.5) * L; y = (V - 0.5) * (0.29 - 0.05 * U); return x, y, 0.70 + 0.030 * np.cos((V - 0.5) * PI) + 0.012 * np.cos((U - 0.5) * PI)
    b.add(sheet(top, 40, 14), "elm", Z); b.add(extrude([(-L / 2, 0.625), (L / 2, 0.635), (L / 2, 0.702), (-L / 2, 0.702)], 0.262, 0.006), "rosewood", Z)
    b.part("stage.zither.strings", name=["the zither's strings", "筝弦"], can=["strike", "break"], sound="string", on="stage.zither")
    for k in range(21):
        v = (k + 0.5) / 21; y = (v - 0.5) * 0.25; u = 0.22 + 0.5 * (k / 21); x = (u - 0.5) * L; h = 0.70 + 0.030 * math.cos((v - 0.5) * PI) + 0.012; b.add(extrude([(-0.015, 0), (0.015, 0), (0.003, 0.034), (-0.003, 0.034)], 0.006, 0.0015), "string", Z, T(x, y, h), Rz(PI / 2)); b.add(tube([(-L / 2 + 0.06, y, h - 0.004), (x, y, h + 0.035), (L / 2 - 0.10, y * 0.84, h - 0.006)], 0.0008, 4), "brass", Z)
    b.part("stage.zither")
    for sx in (-1, 1): [b.add(beam((sx * 0.52, sy * 0.15, 0.625), (sx * 0.56, sy * 0.19, 0), 0.040), "rosewood", Z) for sy in (-1, 1)]; b.add(rbox(0.05, 0.34, 0.05, 0.010, 2), "rosewood", Z, T(sx * 0.53, 0, 0.60)); b.add(rbox(0.032, 0.33, 0.032, 0.008), "rosewood", Z, T(sx * 0.55, 0, 0.18)); b.add(rbox(0.055, 0.27 - 0.03 * sx, 0.022, 0.006), "rosewood", Z, T(sx * (L / 2 - 0.05), 0, 0.725))
    b.part("stage.luteStand", name=["lute stand", "琵琶架"], can=["move"], sound="wood"); Q = T(8.95, 6.7, WF) @ Rz(-0.45); [b.add(beam((sx * 0.13, -0.10, 0.02), (sx * 0.10, 0.10, 0.55), 0.028), "rosewood", Q) for sx in (-1, 1)]; [b.add(rbox(0.30, 0.028, 0.030, 0.006), "rosewood", Q, T(0, y, z)) for y, z in ((-0.095, 0.10), (0.07, 0.44))]; b.add(beam((0, 0.30, 0.0), (0, 0.10, 0.50), 0.028), "rosewood", Q); b.part("stage.lute", name=["lute", "琵琶"], can=["lift", "strike"], sound="string", on="stage.luteStand"); pipa(b, Q @ T(0, -0.10, 0.125) @ Rx(-0.33))
    b.part("stage.stoolE1", name=["drum stool", "鼓凳"], can=["move"], sound="wood"); E = T(6.1, 6.55, WF); drum_stool(b, E); b.part("stage.fiddle", name=["two-string fiddle", "二胡"], can=["lift", "strike"], sound="string", on="stage.stoolE1"); F = E @ T(0.05, -0.02, 0.47) @ Ry(0.16) @ Rx(-0.05); b.add(revolve([(0.048, 0), (0.052, 0.01), (0.044, 0.09), (0.046, 0.12)], 6).at(Rx(PI / 2)), "rosewood", F, T(0, 0.05, 0.05)); b.add(tube([(0, 0, 0), (0, 0, 0.74), (0, 0.02, 0.80)], [0.010, 0.009, 0.007], 8), "rosewood", F); [b.add(tube([(0, -0.02, z), (0, 0.10, z)], [0.006, 0.009], 8), "rosewood", F) for z in (0.62, 0.69)]; [b.add(tube([(x, -0.055, 0.06), (x * 0.5, -0.008, 0.66)], 0.0009, 4), "brass", F) for x in (-0.006, 0.006)]
    b.part("stage.stoolE2", name=["drum stool", "鼓凳"], can=["move"], sound="wood"); drum_stool(b, T(7.30, 7.35, WF)); b.part("stage.stoolE3", name=["drum stool", "鼓凳"], can=["move"], sound="wood"); drum_stool(b, T(8.55, 7.25, WF)); b.build(coll)

def robe(b, M, mat, trim="silk_gold", seed=0):
    """Opera robe on a hanger: overlapping collar, hem band, wide sleeves ending in white water-sleeves."""
    r = np.random.default_rng(seed); ph = r.uniform(0, 6, 3); L = 1.28
    def body(U, V):
        a = U * 2 * PI; sh = np.clip(V / 0.10, 0, 1) ** 0.5; rx = 0.055 + 0.165 * sh + 0.045 * V; ry = 0.030 + 0.045 * sh + 0.045 * V; f = 1 + (0.13 * np.sin(a * 7 + ph[0]) + 0.08 * np.sin(a * 12 + ph[1])) * V ** 1.2; return rx * np.cos(a) * f, ry * np.sin(a) * f, -V * L - 0.02 * (1 - np.abs(np.cos(a))) * (1 - sh)
    for v0, v1, m in ((0, 0.90, mat), (0.90, 0.985, trim), (0.985, 1.0, mat)):
        g = sheet(body, 120, 26 if v0 == 0 else 3, (0, 1), (v0, v1)); g.uv = g.uv * np.array([1.6, 1.7]); b.add(g, m, M, rnd=0.4)
    for sx in (-1, 1):
        def sleeve(U, V): a = U * 2 * PI; w = 0.060 + 0.115 * V ** 0.8; f = 1 + 0.10 * np.sin(a * 5 + ph[2]) * V; return sx * (0.195 + 0.085 * np.sin(np.clip(V * 1.4, 0, 1) * PI / 2)) + 0.030 * np.cos(a) * f, w * np.sin(a) * f * 0.62, -0.055 - 0.80 * V + 0.05 * (1 - V) * np.cos(a) * sx * -1
        for v0, v1, m in ((0, 0.72, mat), (0.72, 0.78, trim), (0.78, 1.0, "robe_white")): g = sheet(sleeve, 40, 16 if v0 == 0 else 5, (0, 1), (v0, v1)); g.uv = g.uv * np.array([0.6, 0.9]); b.add(g if sx < 0 else Geo(g.v, g.q[:, ::-1], pc=g.pc, uv=g.uv), m, M, rnd=0.4)
    t = np.linspace(0, 1, 20); b.add(tube(np.stack([-0.050 + 0.15 * t, -0.050 - 0.055 * np.sin(t * PI / 2), -0.01 - 0.52 * t], 1), 0.016, 6, squash=0.5), trim, M); b.add(tube(np.stack([0.050 - 0.08 * t, -0.052 - 0.045 * t, -0.01 - 0.16 * t], 1), 0.015, 6, squash=0.5), trim, M); b.add(tube([(-0.21, 0, -0.045), (0, 0, 0.0), (0.21, 0, -0.045)], 0.011, 8), "elm", M); b.add(tube([(0, 0, 0), (0, 0, 0.06), (0.0, 0.03, 0.085), (0, 0.05, 0.06)], 0.004, 6), "brass", M)

def chest(b, M, id, w=0.92, d=0.54, h=0.52, on=None):
    """Lacquered travelling chest: boards all round an empty inside, a lid on a hinge at the back, a round lock plate cut in two."""
    f = -d / 2 - 0.004; t = 0.022; g = 0.0; zl = h * 0.765; about = dict(sound="wood", name=["small costume box", "小戏箱"] if on else ["costume chest", "戏箱"]); keep = kit.RNG.bit_generator.state; r0 = float(kit.RNG.random()); wood = lambda q, *m: b.add(q, "lacquer_dark", M, *m, rnd=(r0 + 0.013 * len(b.items)) % 1)
    def band(z, up):                                                # brass round the corners: in front, at the side, behind
        for sx in (-1, 1):
            for sy in (-1, 1): b.add(rbox(0.09, 0.016, 0.035, 0.004), "brass", M, T(sx * (w / 2 - 0.030), sy * (d / 2 + 0.007), z))
            b.add(rbox(0.016, d + 0.026, 0.035, 0.004), "brass", M, T(sx * (w / 2 + 0.007), 0, z))
    half = lambda sg: [(0.090 * math.cos(a), sg * 0.003 + 0.090 * math.sin(a)) for a in np.linspace(0, sg * PI, 25)][::sg]
    b.part(id, can=["open", "search", "mark"], holds=[kit.room_in(M, (0, 0, 0.063 + (h * 0.76 - 0.063) / 2), (w - 2 * t - 0.02, d - 2 * t - 0.02, h * 0.76 - 0.075))], **({"on": on} if on else {}), **about)
    for sy in (-1, 1): wood(rbox(w, t, h * 0.72, 0.008, 2, "x"), T(0, sy * (d - t) / 2, h * 0.40))
    for sx in (-1, 1): wood(rbox(t, d - 2 * t - 0.001, h * 0.72, 0.004, 1, "y"), T(sx * (w - t) / 2, 0, h * 0.40))
    b.add(rbox(w - 2 * t, d - 2 * t, 0.016, 0.002, 1, "x"), "elm", M, T(0, 0, 0.055)); b.add(rbox(w + 0.03, d + 0.03, 0.05, 0.010), "rosewood", M, T(0, 0, 0.025)); [band(z, 0) for z in (0.09, h * 0.70)]
    b.add(extrude(half(-1), 0.007, 0.002), "brass", M, T(0, f - 0.003, zl)); b.add(rbox(0.09, 0.020, 0.028, 0.008), "brass", M, T(0, f - 0.032, h * 0.67))
    for sx in (-1, 1): b.add(rbox(0.012, 0.14, 0.05, 0.004), "brass", M, T(sx * (w / 2 + 0.012), 0, h * 0.5)); b.add(tube([(sx * (w / 2 + 0.030), 0.06 * math.cos(t_), h * 0.5 - 0.055 * math.sin(t_)) for t_ in np.linspace(0, PI, 14)], 0.007, 8), "brass", M)
    b.part(id + ".lid", on=id, state="leaf", hinge=kit.turn_about(M, (0, d / 2, zl), (-1, 0, 0), 1.75), can=["open", "mark"], sound="wood", name=["lid", "箱盖"]); top = h * 0.995; hs = top - zl - 0.026
    wood(rbox(w + 0.02, d + 0.02, 0.028, 0.012, 3, "x"), T(0, 0, top - 0.014))
    for sy in (-1, 1): wood(rbox(w + 0.02, t, hs, 0.006, 2, "x"), T(0, sy * (d + 0.02 - t) / 2, zl + hs / 2 + 0.002))
    for sx in (-1, 1): wood(rbox(t, d + 0.02 - 2 * t, hs, 0.004, 1, "y"), T(sx * (w + 0.02 - t) / 2, 0, zl + hs / 2 + 0.002))
    [band(z, 1) for z in (h * 0.81, h * 0.955)]; b.add(extrude(half(1), 0.007, 0.002), "brass", M, T(0, f - 0.003, zl)); b.add(rbox(0.035, 0.022, 0.09, 0.006), "brass", M, T(0, f - 0.018, h * 0.74)); b.part()
    kit.RNG.bit_generator.state = keep; kit.RNG.random(18)          # the pieces after it keep the shades they had when a chest was 18 pieces

def costume_side(coll, sx, WF):
    b = Builder(f"costumes_{'west' if sx < 0 else 'east'}"); X, Y = sx * 7.35, 10.02; w = 2.95; h = 1.95; side = "_EW"[sx]
    for s_ in (-1, 1): b.add(rbox(0.06, 0.06, h, 0.010, 2), "rosewood", T(X + s_ * w / 2, Y, WF + h / 2)); b.add(rbox(0.075, 0.50, 0.07, 0.02, 2), "rosewood", T(X + s_ * w / 2, Y, WF + 0.035)); [b.add(beam((X + s_ * w / 2, Y + q * 0.20, WF + 0.06), (X + s_ * w / 2, Y + q * 0.02, WF + 0.42), 0.028), "rosewood") for q in (-1, 1)]; b.add(tube(spiral(0, 0, 0.075, 0.012, 0 if s_ > 0 else PI, 1.2 * s_, 22) + np.array([X + s_ * (w / 2 + 0.10), Y, WF + h + 0.03]), np.linspace(0.020, 0.010, 22), 8), "gold")
    b.add(revolve([(0.022, 0), (0.022, w + 0.16)], 12).at(Ry(PI / 2)), "rosewood", T(X - w / 2 - 0.08, Y, WF + h)); b.add(rbox(w, 0.035, 0.045, 0.008), "rosewood", T(X, Y, WF + 0.22)); mats = ["robe_red", "brocade_blue", "brocade_gold", "robe_green", "robe_purple", "brocade_red"]; mats = mats if sx < 0 else mats[::-1]
    for k, m in enumerate(mats): b.part(f"stage.robe{side}{k + 1}", name=["opera robe", "戏服"], can=["move", "search", "mark"], sound="cloth", slide=[0.30, 0, 0], pivot="top", holds=[kit.room_in(T(X - w / 2 + 0.28 + k * (w - 0.56) / 5, Y + 0.33, WF + 1.1), (0, 0, 0), (0.40, 0.22, 0.60))]); robe(b, T(X - w / 2 + 0.28 + k * (w - 0.56) / 5, Y, WF + h - 0.085) @ Rz(rng.normal(0.35 * sx, 0.12)), m, "silk_gold" if m != "brocade_gold" else "robe_red", k + 10 * (sx > 0))
    chest(b, T(sx * 9.35, 9.55, WF) @ Rz(-sx * PI / 2), "stage.chest" + side); chest(b, T(sx * 9.40, 9.55, WF + 0.52) @ Rz(-sx * (PI / 2 + 0.12)), "stage.box" + side, 0.62, 0.40, 0.34, on=f"stage.chest{side}.lid")
    pot = [(0, 0), (0.09, 0), (0.12, 0.05), (0.13, 0.16), (0.10, 0.26), (0.055, 0.31), (0.05, 0.36), (0.062, 0.40)]; b.part(f"stage.vase{side}.broken", name=["shards", "碎瓷"], sound="china", hidden=True, state="whole", shown=["broken"]); [b.add(g, "bluewhite", T(sx * 9.45, 8.50, WF), rnd=0.05 + 0.1 * k) for k, g in enumerate(kit.shards(pot, 9, 5 + sx))]
    b.part("stage.vase" + side, name=["blue and white vase", "青花瓶"], can=["search", "break", "lift"], sound="china", state="whole", shown=["whole"], holds=[kit.room_in(T(sx * 9.52, 8.55, WF), (0, 0, 0.14), (0.16, 0.16, 0.22))]); [b.add(revolve([(0, 0), (0.09, 0), (0.12, 0.05), (0.13, 0.16), (0.10, 0.26), (0.055, 0.31), (0.05, 0.36), (0.062, 0.40), (0.054, 0.40), (0.044, 0.35), (0, 0.33)], 40), "bluewhite", T(sx * 9.52, 8.55, WF))]; b.build(coll, 60)


def build(H=1.02, WF=0.5):
    tc = kit.collection("Templates"); C = kit.collection; st = C("Stage props"); wg = C("Wing props")
    lanterns(C("Lanterns"), tc); curtains(st); screen(st, H); carpet(st, H); judge_table(st, H); flags(st, H); tea_tables(C("Tea tables"), tc); broken_china(C("Tea tables")); drum_side(wg, WF); string_side(wg, WF)
    for sx in (-1, 1): costume_side(wg, sx, WF)
