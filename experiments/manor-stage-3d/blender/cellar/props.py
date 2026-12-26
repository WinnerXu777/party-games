"""What was left behind down here, and what has come down since. Nothing in this file can be taken, opened or moved: it belongs to the room. Everything knee-high stands inside a collider of live/walk.json."""
import math
import numpy as np
from cellar import age, papers
from family_house.wear import chunk, hewn
from opera_stage.kit import Builder, Geo, T, Rx, Ry, Rz, extrude, frame, revolve, sheet, tube

PI = math.pi; Z = -1.40; CEIL = 0.765; OLD, DRY, DARK = "cellar_wood_grey", "cellar_wood_plank", "cellar_wood_dark"


def drum(b, r, M):
    """A stage drum on its side: staves with the red gone from them, one head burst, the nails still round its rim."""
    n = 16; prof = lambda t: 0.172 + 0.030 * np.cos(t * PI)
    for i in range(n):
        if i == 11: continue                                           # one stave is missing
        a = 2 * PI * i / n; L = 0.30; w = 2 * PI * 0.20 / n * 0.97; g = hewn(w, 0.014, L, 0.003, 0.0006, 0.0004, step=0.05, chips=1, grain="z").warp(lambda v: np.c_[v[:, 0] * prof(v[:, 2] / L) / 0.202, v[:, 1] + prof(v[:, 2] / L), v[:, 2]]); b.add(g, "cellar_drum", M @ Rz(a), rnd=float(r.random()))
    hide = lambda U, V: (0.178 * U * np.cos(V * 2 * PI), 0.178 * U * np.sin(V * 2 * PI), 0.152 + 0 * U); b.add(sheet(hide, 3, 16), "cellar_hide", M, rnd=0.4)
    q = np.linspace(0, 2 * PI, 27)[:-1]; ragged = 0.178 * (0.62 + 0.24 * np.sin(3 * q + 1) * np.sin(5 * q) + r.uniform(-0.10, 0.12, 26)); m = len(q); i = np.arange(m); j = (i + 1) % m; curl = r.uniform(0.0, 0.035, m)
    b.add(Geo(np.vstack([np.c_[0.180 * np.cos(q), 0.180 * np.sin(q), np.full(m, -0.152)], np.c_[ragged * np.cos(q), ragged * np.sin(q), -0.152 + curl]]), np.stack([i, i + m, j + m, j], 1)), "cellar_hide", M, rnd=0.6)
    for s in (-1, 1):
        b.add(revolve([(0.176, s * 0.128), (0.184, s * 0.130), (0.183, s * 0.153), (0.176, s * 0.155)], 24), "cellar_hide", M, rnd=0.3)
        for k in range(18): a = 2 * PI * k / 18; b.add(revolve([(0.006, 0.0), (0.0, 0.004)], 5), "cellar_iron", M @ Rz(a) @ T(0.184, 0, s * 0.141) @ Ry(PI / 2))


def halberd(b, r, foot, head, blade="moon"):
    """A stage weapon: a painted wooden blade on a bamboo pole. foot, head: where it stands and where it leans."""
    p, q = np.array(foot, float), np.array(head, float); L = np.linalg.norm(q - p); z = (q - p) / L; x = np.cross((1.0, 0, 0), z); x /= np.linalg.norm(x); M = frame(p, x, np.cross(z, x), z); t = np.linspace(0, L, 13); b.add(tube(np.c_[0.004 * np.sin(t * 2), 0 * t, t], [0.0135 + 0.0022 * (i % 3 == 0) for i in range(13)], 7), "cellar_bamboo", M, rnd=float(r.random()))
    shape = [(-0.018, 0.0), (0.020, 0.0), (0.060, 0.05), (0.082, 0.13), (0.070, 0.22), (0.020, 0.30), (0.036, 0.20), (0.020, 0.10), (-0.016, 0.06)] if blade == "moon" else [(-0.020, 0.0), (0.020, 0.0), (0.044, 0.07), (0.0, 0.27), (-0.044, 0.07)]
    b.add(extrude(shape, 0.012, 0.003, grain="z"), "cellar_silver", M @ T(0, 0, L - 0.03), rnd=0.5); b.add(revolve([(0.0, -0.05), (0.024, -0.045), (0.028, 0.0), (0.016, 0.02), (0.0, 0.02)], 9), "cellar_drum", M @ T(0, 0, L - 0.03))
    for k in range(9): a = k * 0.7; b.add(tube([(0.022 * math.cos(a), 0.022 * math.sin(a), 0.0), (0.040 * math.cos(a), 0.040 * math.sin(a), -0.05), (0.036 * math.cos(a), 0.036 * math.sin(a), -0.10 - 0.05 * r.random())], [0.0035, 0.004, 0.002], 4), "cellar_tassel", M @ T(0, 0, L - 0.075))


def roll(b, r, M, L, rad, mat):
    """A reed mat rolled up and tied: a real spiral, so its ends show the turns."""
    t = np.linspace(0, 1, 46); a = t * 2 * PI * 3.4; q = rad * (0.25 + 0.75 * t); x = np.linspace(-L / 2, L / 2, 7); V = np.stack([np.repeat(x[:, None], 46, 1) + 0.012 * np.sin(a * 1.3)[None] + (0.02 * t)[None] * np.sign(x)[:, None], (q * np.cos(a))[None] * (1 + 0.05 * np.sin(x * 5))[:, None], (q * np.sin(a))[None] * 0.93 + 0 * x[:, None]], -1).reshape(-1, 3)
    i, j = np.meshgrid(np.arange(6), np.arange(45), indexing="ij"); f = lambda c, d: (c * 46 + d).ravel(); g = Geo(V, np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1)); g.pc = np.stack([np.tile(np.cumsum(np.r_[0, np.hypot(np.diff(q * np.cos(a)), np.diff(q * np.sin(a)))]), 7), 0 * V[:, 0], V[:, 0]], 1); b.add(g, mat, M, rnd=float(r.random()))
    for s in (-0.28, 0.30): b.add(tube([(s * L + 0.008 * math.sin(3 * k), (rad + 0.007) * math.cos(k), (rad + 0.007) * 0.95 * math.sin(k)) for k in np.linspace(0, 2 * PI, 19)], 0.006, 5), "cellar_rope", M, rnd=0.2)


def hat(b, r, M, clean=False):
    """A wide bamboo hat."""
    n = 26; wob = lambda th: 1 + 0.012 * np.sin(3 * th + r.uniform(0, 6)); b.add(revolve([(0.196, 0.0), (0.200, 0.006), (0.140, 0.052), (0.075, 0.094), (0.030, 0.124), (0.0, 0.132)], n, wob=wob), "cellar_hat_straw", M, rnd=float(r.uniform(0.6, 0.9) if clean else r.uniform(0.1, 0.4)))
    b.add(tube([(0.198 * math.cos(a), 0.198 * math.sin(a), 0.003) for a in np.linspace(0, 2 * PI, n + 1)], 0.0045, 5), "cellar_bamboo", M, rnd=0.4)


def lay_trace(b, name, mat, p, along, down, w, h, sag=0.0, n=8):
    """A picture of cellar_traces with its upper left corner at p."""
    u0, v0, u1, v1 = papers.cut(papers.TRACES, name); p, a, d = (np.array(k, float) for k in (p, along, down)); nr = np.cross(a, d); g = sheet(lambda U, V: tuple(p[i] + a[i] * U * w + d[i] * (1 - V) * h + nr[i] * sag * np.sin(U * PI) * np.sin(V * PI) for i in range(3)), n, n)
    g.uv = np.stack([u0 + g.uv[:, 0] * (u1 - u0), v0 + g.uv[:, 1] * (v1 - v0)], 1); b.add(g, mat, rnd=0.5)


def rope(b, r, p, L, rad=0.009, mat="cellar_rope"):
    """A rope end over a nail in a beam: two unequal strands with frayed tips."""
    p = np.array(p, float)
    for s, k in ((-1, 1.0), (1, 0.62)):
        t = np.linspace(0, 1, 9); q = np.c_[p[0] + s * (0.012 + 0.010 * np.sin(t * 5)), p[1] + 0.008 * np.sin(t * 7 + s), p[2] - t * L * k]; b.add(tube(q, rad, 6), mat, rnd=0.4 + 0.2 * s)
        for _ in range(5): e = q[-1] + np.r_[r.normal(0, 0.016, 2), -r.uniform(0.02, 0.05)]; b.add(tube([q[-1] + [0, 0, 0.006], (q[-1] + e) / 2 + np.r_[r.normal(0, 0.004, 2), 0], e], [0.004, 0.003, 0.001], 3), mat, rnd=0.7)


def build(coll):
    r = np.random.default_rng(606); b = Builder("cellar_props")
    drum(b, r, T(0.30, 5.52, Z + 0.193) @ Rz(0.35) @ Ry(-PI / 2) @ Rz(1.9))
    halberd(b, r, (3.70, 9.20, Z), (3.955, 9.32, 0.18)); halberd(b, r, (3.72, 9.50, Z), (3.955, 9.42, 0.02), "spear")
    roll(b, r, T(-3.84, 6.32, Z + 0.115) @ Rz(PI / 2 + 0.04), 0.86, 0.115, "cellar_mat"); roll(b, r, T(-3.72, 6.28, Z + 0.085) @ Rz(PI / 2 - 0.10), 0.74, 0.080, "cellar_mat"); roll(b, r, T(-3.80, 6.35, Z + 0.275) @ Rz(PI / 2 + 0.11) @ Rx(0.8), 0.70, 0.070, "cellar_mat")
    M = T(3.40, 10.06, Z + 0.004); hat(b, r, M); hat(b, r, M @ T(0.012, -0.008, 0.030) @ Rz(1)); hat(b, r, M @ T(-0.010, 0.006, 0.060) @ Rz(2) @ Rx(0.03)); hat(b, r, M @ T(0.004, 0.010, 0.092) @ Rx(-0.04), clean=True)
    b.build(coll)

    # Where stones have fallen out of the walls they lie below, with what came down after them; plaster under every bare patch
    c = Builder("cellar_rubble"); st = ("cellar_stone_pale", "cellar_stone_dry", "cellar_stone_grit"); pl = ("cellar_plaster", "cellar_mud", "cellar_plaster")
    for x, y, z, w, d, h, turn in ((3.70, 9.80 - 0.62, 0.0, 0, 0, 0, 0), (0.98, 5.44, 0.075, 0.30, 0.19, 0.17, 0.5), (0.70, 5.40, 0.060, 0.22, 0.17, 0.14, -0.4), (0.86, 5.40, 0.200, 0.20, 0.15, 0.12, 1.1), (3.62, 9.02 + 0.36, 0.062, 0.24, 0.16, 0.14, 0.9)):
        if w: g, _ = age.stone(r, [(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)], joint=0.01, bulge=0.035, deep=h * 0.9, step=0.05, chip=2.2); c.add(g, ("cellar_stone_damp", "cellar_stone_grit")[int(r.integers(2))], T(x, y, Z + z + h / 2) @ Rz(turn) @ Rx(float(r.normal(0, 0.16))) @ Ry(float(r.normal(0, 0.16))), rnd=float(r.random()))
    small, big = (0.009, 0.026), (0.018, 0.075)
    for side, u, n, along, out, m, size in (("south", 0.80, 40, 0.62, 0.46, st + pl[:1], big), ("east", 9.34, 28, 0.30, 0.52, st + pl[:1], big), ("south", -1.40, 16, 0.42, 0.20, pl, small), ("south", 3.20, 10, 0.24, 0.16, pl, small), ("south", -3.15, 10, 0.24, 0.16, pl, small), ("east", 7.80, 18, 0.16, 0.30, pl, small),
                                            ("north", -1.45, 22, 0.40, 0.24, pl, small), ("north", 0.72, 6, 0.06, 0.2, pl, small), ("west", 6.98, 10, 0.10, 0.34, pl, small), ("west", 9.38, 12, 0.10, 0.40, st, small), ("west", 5.92, 6, 0.06, 0.40, pl, small)):
        x, y, turn = dict(south=(u, 5.27, 0.0), north=(u, 10.28, PI), west=(-3.98, u, -PI / 2), east=(3.98, u, PI / 2))[side]; age.crumbs(c, r, T(x, y, Z) @ Rz(turn), n, (along, out), m, size)
    for k in range(34):                                                    # single crumbs that feet have carried further
        s = float(r.uniform(0.005, 0.012)); c.add(chunk(s, seg=5, rings=2, flat=0.6), pl[k % 3] if k % 2 else st[k % 3], T(float(r.uniform(-3.7, 3.7)), float(r.uniform(5.5, 10.1)), Z + 0.003), rnd=float(r.random()))
    for x, y in ((2.72, 9.12), (-3.05, 7.05), (3.06, 7.42)):               # under the broken boards: what broke off
        for k in range(6): L = float(r.uniform(0.05, 0.20)); c.add(hewn(float(r.uniform(0.012, 0.035)), L, 0.010, 0.003, 0.0015, 0.002, step=0.05, grain="y"), "cellar_split" if k % 3 else OLD, T(x + float(r.normal(0, 0.10)), y + float(r.normal(0, 0.12)), Z + 0.009) @ Rz(float(r.uniform(0, 6.3))), rnd=float(r.random()))
    c.build(coll)

    w = Builder("cellar_webs"); w.part("cellar.webs", name=["cobwebs", "蛛网"], can=[], sound="cloth"); W = lambda *a, **k: lay_trace(w, *a, **k); X, Y, D = (1, 0, 0), (0, 1, 0), (0, 0, -1); nX, nY = (-1, 0, 0), (0, -1, 0); web = "cellar_web"
    W("web", web, (-3.74, 5.60, CEIL), X, D, 0.72, 0.42, sag=0.05); W("web", web, (3.74, 5.60, CEIL), nX, D, 0.60, 0.42, sag=0.05); W("web", web, (-3.86, 9.74, CEIL + 0.18), nY, D, 0.75, 0.58, sag=0.06); W("web", web, (3.88, 9.74, CEIL + 0.18), nY, D, 0.62, 0.58, sag=-0.05)
    W("web", web, (3.96, 7.10, CEIL + 0.18), Y, D, 0.70, 0.52, sag=0.04); W("web", web, (3.88, 6.16, Z + 0.68), Y, D, 0.50, 0.44, sag=0.03); W("web", web, (-3.94, 7.08, CEIL + 0.18), Y, D, 0.60, 0.46, sag=0.04); W("web", web, (-0.60, 7.09, CEIL + 0.02), nX, D, 0.44, 0.13)
    W("veil", web, (3.26, 8.33, CEIL + 0.01), X, D, 0.70, 0.40, sag=0.03); W("veil", web, (-3.95, 8.325, CEIL + 0.02), X, D, 0.95, 0.34, sag=0.04); W("veil", web, (1.2, 9.875, CEIL + 0.02), X, D, 1.1, 0.15, sag=0.02); W("veil", web, (-2.3, 6.92, CEIL + 0.02), X, D, 1.0, 0.13, sag=0.02); W("veil", web, (-1.9, 5.52, CEIL + 0.02), X, D, 1.3, 0.24, sag=0.03); W("veil", web, (-3.955, 7.62, Z + 1.44), Y, D, 0.66, 0.30)
    # lamp soot over the two wall lamps, water that has run down from the boards and the sluice
    W("soot", "cellar_damp", (-3.972, 8.86, 0.86), Y, D, 0.40, 0.92); W("soot", "cellar_damp", (3.972, 6.99, 0.86), nY, D, 0.40, 0.92)
    w.build(coll)
    h = Builder("cellar_ropes"); [rope(h, r, p, L) for p, L in (((-2.62, 5.515, CEIL + 0.06), 0.30), ((3.42, 9.71, CEIL + 0.05), 0.42), ((-3.35, 9.70, CEIL + 0.05), 0.24), ((1.92, 5.515, CEIL + 0.04), 0.34))]; h.build(coll)
