"""What hangs on the walls: the bell board, the six pegs with the things of the six, the shelf, the porter's clapper, and the small things by the door."""
import math
import numpy as np
from family_house import furniture as F
from family_house.shell import RING
from family_house.wear import hewn
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, ball, extrude, join, rbox, revolve, room_in, sheet, tube, turn_about
from servants_room.common import BELLS, BENCH, CUPBOARD, E, NO, PEGS, PI, R, SO, Cloth, bag, nail, paper, rope

WHO = {1: ("old master's room", "老爷房"), 2: ("lady's room", "太太房"), 3: ("youngest child's room", "小少爷房"), 4: ("daughter's room", "小姐房"), 5: ("eldest son's room", "大少爷房"), 6: ("no room", "没有房间")}
BELL = [(0.0345, 0.0), (0.0365, 0.002), (0.0330, 0.010), (0.0285, 0.028), (0.0262, 0.044), (0.0215, 0.054), (0.0120, 0.0605), (0.0, 0.062)]

def bells(b):
    """铃板: a bell for every bedroom, five cords that go through the wall, and six bells."""
    M = BELLS; w, h = 0.98, 0.30; add = lambda g, m, *t, **k: b.add(g, m, M, *t, **k)
    b.part("servants.bell_board", name=["board with the bells", "铃板"], can=["strike", "mark"], sound="wood")
    for z, hh in ((h / 4, h / 2 - 0.003), (-h / 4, h / 2 - 0.003)): add(hewn(w, 0.022, hh, 0.004, 0.0007, 0.0009, step=0.3, chips=3, checks=2, grain="x"), "poor_wood_dark", T(0, -0.015, z))
    [add(rbox(0.045, 0.012, h + 0.03, 0.004, 1, "z"), "poor_wood", T(s * (w / 2 - 0.075), -0.0305, 0)) for s in (-1, 1)]; [add(ball(0.006, 0.004, 0.006, 7, 4), "iron", T(s * (w / 2 - 0.075), -0.037, z)) for s in (-1, 1) for z in (-0.11, 0.11)]
    add(hewn(0.92, 0.028, 0.065, 0.005, 0.0007, 0.0008, step=0.3, chips=2, grain="x"), "poor_wood", T(0, -0.016, 0.600))          # the strip with the holes through which the cords leave the room
    for k in range(1, 7):
        x = 0.350 - 0.140 * (k - 1); top = 0.118; y = -0.074; none = k == 6
        # a curved iron spring carries the bell, so that it goes on trembling after the pull
        b.part("servants.bell_board"); a = np.linspace(0, 1, 9); add(tube(np.stack([0 * a + x, -0.024 - 0.050 * np.sin(a * PI / 2), top + 0.012 + 0.022 * np.sin(a * PI) - 0.010 * a], 1), [0.0036] * 6 + [0.0032, 0.0028, 0.0024], 5, squash=0.55), "iron"); add(ball(0.005, seg=7, rings=4), "iron", T(x, y, top + 0.003))
        if none: rope(b, [M @ np.array(q) for q in ((x, y, top + 0.006, 1), (x + 0.006, -0.05, top + 0.05, 1), (x + 0.004, -0.030, top + 0.10, 1))] and [tuple((M @ np.array([*q, 1.0]))[:3]) for q in ((x, y, top + 0.006), (x + 0.008, -0.050, top + 0.055), (x + 0.004, -0.028, top + 0.105), (x - 0.010, -0.030, top + 0.085), (x + 0.012, -0.034, top + 0.070), (x + 0.020, -0.036, top + 0.030))], 0.0026, "tassel_red"); nail(b, M @ T(x + 0.004, 0, top + 0.105), 0.032)      # its cord goes nowhere: it is knotted to a nail
        else: rope(b, [tuple((M @ np.array([*q, 1.0]))[:3]) for q in ((x, y, top + 0.006), (x + 0.002 * (-1) ** k, -0.062, 0.30), (x - 0.002, -0.046, 0.48), (x, -0.032, 0.592), (x, -0.012, 0.602))], 0.0026, "tassel_red"); add(revolve([(0.0060, 0.0), (0.0095, 0.002), (0.0095, 0.005), (0.0050, 0.007)], 10).at(Rx(PI / 2)), "bone", T(x, -0.029, 0.601))
        P = M @ T(x, y, top); b.part(f"servants.bell_board.bell{k}", of=f"servants.bell_board.bell{k}", name=[f"bell of the {WHO[k][0]}" if not none else "the bell of no room", f"{WHO[k][1]}的铃"], state="pose", can=["strike", "move"], sound="metal", loud=True, on="servants.bell_board", pivot=[round(float(v), 4) for v in P[:3, 3]], poses={"0": F.pose(), "1": F.pose(None, (0, 1, 0), 0.10), "2": F.pose(None, (0, 1, 0), -0.10), "3": F.pose(None, (0, 1, 0), 0.35), "4": F.pose(None, (0, 1, 0), -0.35)}, start="0", values={"0": "still", "1": "trembles", "2": "trembles, the other way", "3": "rings", "4": "rings, the other way"}, note="to and fro between 1 and 2: something moves there. Between 3 and 4: somebody pulls the cord")
        mat = "bronze_dull" if none else "bronze_bell"; add2 = lambda g, m, *t: b.add(g, m, P, *t); add2(RING(0.0085, 0.0018, 12).at(Rz(PI / 2)), "iron", T(0, 0, -0.0085)); add2(RING(0.0070, 0.0024, 12), mat, T(0, 0, -0.0200)); add2(revolve([(r_, z) for r_, z in BELL], 15), mat, T(0, 0, -0.0870)); add2(revolve([(0.0, 0.050), (0.0235, 0.041), (0.0300, 0.010), (0.0345, 0.0)][::-1], 12), "bronze_dull", T(0, 0, -0.0870)); add2(tube([(0, 0, -0.032), (0.002, 0.001, -0.088)], 0.0014, 4), "iron"); add2(ball(0.0072, seg=9, rings=6), "iron", T(0.002, 0.001, -0.092))
        b.part("servants.bell_board"); zt = -0.010; nail(b, M @ T(x, -0.022, zt), 0.016)
        if none: rope(b, [tuple((M @ np.array([*q, 1.0]))[:3]) for q in ((x - 0.004, -0.035, zt), (x, -0.036, zt + 0.007), (x + 0.004, -0.034, zt - 0.004), (x + 0.002, -0.031, zt - 0.030), (x + 0.010, -0.030, zt - 0.044))], [0.0022, 0.0022, 0.0022, 0.0024, 0.0006], "tassel_red"); [rope(b, [tuple((M @ np.array([*q, 1.0]))[:3]) for q in ((x + 0.002, -0.031, zt - 0.028), (x + d, -0.030, zt - 0.050))], [0.0015, 0.0004], "tassel_red", 4) for d in (-0.008, 0.001)]; b.add(rbox(0.050, 0.0012, 0.100, 0.0004), "poor_wood", M, T(x, -0.0262, zt - 0.068))      # the wood under it has stayed pale where a tag used to hang
        else: b.part(f"servants.bell_board.tag{k}", of=f"servants.bell_board.tag{k}", name=[f"tag: {WHO[k][0]}", f"{WHO[k][1]}铃牌"], can=["lift", "read"], sound="wood", on="servants.bell_board"); tag(b, M @ T(x, -0.031, zt) @ Ry(0.05 * (-1) ** k + 0.02), k)
    b.part()

def tag(b, M, k):
    """A tag of cedar on a red cord; its nail at the origin, or its hole when it lies loose."""
    b.add(tube([(-0.0035, -0.002, 0.003), (0, -0.0025, 0.0075), (0.0035, -0.002, 0.003), (0.002, -0.006, -0.024), (-0.002, -0.006, -0.024)], 0.0013, 4, closed=True), "tassel_red", M); b.add(rbox(0.046, 0.0070, 0.092, 0.0018, 1, "z"), "poor_wood", M, T(0, -0.0050, -0.063)); paper(b, M @ T(0, -0.0088, -0.063), 0.0440, 0.0900, f"tag{k}", wave=0.0); b.add(revolve([(0.0026, 0.0), (0.0034, 0.0006), (0.0, 0.0007)], 8).at(Rx(PI / 2)), "soot", M, T(0, -0.0089, -0.026))

def pegs(b):
    """Six pegs, and what each of the six hangs up in the evening."""
    M = PEGS; z = 1.665; add = lambda g, m, *t, **k: b.add(g, m, M, *t, **k); X = lambda k: (k - 3.5) * 0.270
    b.part("servants.pegs", name=["board with six pegs", "挂钩板"], can=["mark"], sound="wood"); add(hewn(1.64, 0.030, 0.105, 0.006, 0.0008, 0.0012, step=0.3, chips=4, checks=2, grain="x"), "poor_wood_dark", T(0, -0.017, z)); [add(ball(0.007, 0.004, 0.007, 7, 4), "iron", T(x, -0.033, z)) for x in (-0.76, -0.01, 0.755)]
    for k in range(1, 7): add(tube([(X(k), -0.02, z), (X(k), -0.075, z + 0.016), (X(k), -0.095, z + 0.026)], [0.0115, 0.0100, 0.0105], 9), "poor_wood"); add(ball(0.0135, 0.010, 0.0135, 9, 6), "poor_wood", T(X(k), -0.099, z + 0.027)); paper(b, M @ T(X(k) + 0.004 * (-1) ** k, -0.009, z + 0.101) @ Ry(0.04 * (-1) ** k), 0.078, 0.072, f"trade{k}", wave=0.0012, curl=0.004, seed=k)
    b.part(); hook = lambda k: M @ T(X(k), -0.062, z + 0.013)
    lamp(b, hook(1) @ T(0, -0.012, 0)); knives(b, hook(2)); pole(b, hook(3)); apron(b, "servants.apron1", hook(4), "servants_calico", 1); apron(b, "servants.apron2", hook(5), "linen_grey", 2); bat(b, hook(6))

def lamp(b, M):
    """The old steward's hand lamp: a frame of iron with panes of horn."""
    w, h = 0.058, 0.165; z0 = -0.300; b.part("servants.lamp", name=["the steward's lamp", "管家的提灯"], can=["lift", "strike"], sound="metal"); add = lambda g, m, *t, **k: b.add(g, m, M, *t, **k)
    add(tube([(-w, 0, z0 + h - 0.004), (-w * 0.92, 0, z0 + h + 0.055), (-w * 0.35, 0, z0 + h + 0.122), (0, 0, 0.0085), (w * 0.35, 0, z0 + h + 0.122), (w * 0.92, 0, z0 + h + 0.055), (w, 0, z0 + h - 0.004)], 0.0026, 6), "iron"); add(rbox(2 * w + 0.016, 2 * w + 0.016, 0.010, 0.003), "iron", T(0, 0, z0)); add(rbox(2 * w + 0.010, 2 * w + 0.010, 0.008, 0.003), "iron", T(0, 0, z0 + h))
    [add(rbox(0.0075, 0.0075, h, 0.002, 1), "iron", T(sx * w, sy * w, z0 + h / 2)) for sx in (-1, 1) for sy in (-1, 1)]; [add(rbox(*((2 * w, 0.004, 0.005) if q % 2 == 0 else (0.004, 2 * w, 0.005)), 0.001), "iron", Rz(0) @ T(*((0, s * w, z0 + h * 0.5) if q % 2 == 0 else (s * w, 0, z0 + h * 0.5)))) for q in range(2) for s in (-1, 1)]
    prof = [(1.0, 0.004), (0.78, 0.022), (0.46, 0.036), (0.34, 0.040), (0.34, 0.056)]
    from opera_stage.kit import around
    for (p, a), (q, c) in zip(prof[:-1], prof[1:]): add(around(w * p, w * p, [(0.0, z0 + h + a), (w * (q - p), z0 + h + c)]), "iron")
    add(rbox(w * 0.9, w * 0.9, 0.006, 0.002), "iron", T(0, 0, z0 + h + 0.060)); add(revolve([(0.0, 0.0), (0.018, 0.0), (0.020, 0.008), (0.0145, 0.009), (0.0145, 0.016), (0.0, 0.016)], 14), "iron", T(0, 0, z0 + 0.005))
    at = [round(float(v), 3) for v in (M @ [0, 0, z0 + 0.085, 1])[:3]]; b.part("servants.lamp.candle", of="servants.lamp.candle", name=["light in the steward's lamp", "提灯烛火"], can=["light"], state="flame", start="out", sound="paper", on="servants.lamp", light=dict(at=at, strength=0.30, glow=0.8))
    for q in range(4): g = sheet(lambda U, V: ((U - .5) * (2 * w - 0.006), 0.0008 * np.sin(U * 6 + q) * np.sin(V * 5), (V - .5) * (h - 0.010)), 2, 2); g.pc = g.v.copy(); g.uv = None; b.add(g, "horn_pane", M, Rz(q * PI / 2) @ T(0, -w + 0.004, z0 + h / 2), rnd=0.5)
    add(revolve([(0.0, 0.0), (0.0125, 0.0), (0.012, 0.050), (0.009, 0.053), (0.0, 0.049)], 12), "candle", T(0, 0, z0 + 0.020)); add(revolve([(0.0, 0.0), (0.0045, 0.007), (0.0050, 0.013), (0.0, 0.038)], 8), "flame", T(0, 0, z0 + 0.075)); b.part()

def knives(b, M):
    """The cook's knives, rolled up in canvas."""
    b.part("servants.knife_roll", name=["the cook's knife roll", "厨子的刀卷"], can=["lift", "strike"], sound="cloth"); z = -0.190; L = 0.225; n = 26; t = np.linspace(0, 1, n); a = 0.4 + t * 2.35 * 2 * PI; rr = 0.020 + 0.022 * t; ys = np.r_[-L / 2, -L / 2 + 0.01, np.linspace(-L / 2 + 0.04, L / 2 - 0.04, 4), L / 2 - 0.01, L / 2]; f = F.creases(4, 5, 0.12); P = np.stack([np.repeat(ys[None], n, 0), -0.012 + (rr * np.cos(a))[:, None] + 0 * ys, z + (rr * np.sin(a))[:, None] * (1 + 0.05 * np.sin(ys * 20)) + 0.002 * f(ys + 0 * a[:, None], a[:, None] * 0.05)], -1); g = F._grid(P); g.pc = np.stack([np.repeat(ys[None], n, 0).ravel(), 0 * P[..., 0].ravel(), np.repeat((a * 0.035)[:, None], len(ys), 1).ravel()], 1); g.q = g.q[:, ::-1]; b.add(g, "quilt_mud", M, rnd=0.5); [b.add(rbox(L - 0.02, 0.030 - 0.002 * i, 0.004, 0.001), "quilt_mud", M, T(0, -0.012, z - 0.010 + 0.010 * i)) for i in range(3)]
    q = np.linspace(0, 2 * PI, 15)[:-1]
    for s in (-1, 1): b.add(tube(np.stack([s * 0.070 + 0 * q, -0.012 + 0.0455 * np.cos(q), z + 0.0455 * np.sin(q)], 1), 0.0042, 5, closed=True, squash=1.6), "linen_grey", M); b.add(tube([(s * 0.070, -0.012, z + 0.045), (s * 0.045, -0.004, z + 0.105), (0, 0.0, 0.0065)], 0.0028, 5), "rope", M)
    for y, zz, L2, r in ((-0.020, 0.008, 0.095, 0.0098), (-0.002, -0.010, 0.080, 0.0085), (-0.026, -0.016, 0.070, 0.0080)): b.add(tube([(L / 2 - 0.02, y, z + zz), (L / 2 + 0.018, y, z + zz)], 0.0052, 7), "iron", M); b.add(tube([(L / 2 + 0.010, y, z + zz), (L / 2 + 0.022, y, z + zz), (L / 2 + L2 * 0.7, y, z + zz - 0.001), (L / 2 + L2, y, z + zz - 0.002)], [r * 0.8, r, r * 0.86, r], 8), "poor_wood_dark", M)
    b.part()

def pole(b, M):
    """The porter's carrying pole, and on its hook the paper lantern with the name of the house."""
    b.part("servants.lantern_pole", name=["the porter's lantern pole", "门房的灯笼杆"], can=["lift", "strike"], sound="wood"); y = 0.034; p = [(0.004 * math.sin(k * 1.3), y, -1.455 + k * 0.146) for k in range(11)]; b.add(tube(p, 0.0135, 9), "bamboo_old", M); [b.add(revolve([(0.0135, -0.006), (0.0158, -0.002), (0.0158, 0.002), (0.0135, 0.006)], 9), "bamboo_old", M, T(0.004 * math.sin(k * 1.3 + 0.6), y, -1.375 + k * 0.196)) for k in range(7)]; b.add(tube([(-0.009, y - 0.015, -0.030), (0, 0.0, 0.0065), (0.009, y - 0.015, -0.030)], 0.0022, 5), "rope", M); b.add(tube([(0, y, 0.000), (0, y, 0.020)], [0.0145, 0.010], 8), "iron", M)
    N = M @ T(0.0, -0.055, -0.340); b.part("servants.paper_lantern", name=["paper lantern of the house", "沈府灯笼"], can=["lift", "light", "break", "read"], state="flame", start="out", sound="paper", light=dict(at=[round(float(v), 3) for v in N[:3, 3]], strength=0.30, glow=0.9)); r0, h = 0.088, 0.190; nn, m = 24, 11; prof = lambda v: r0 * (0.62 + 0.38 * np.sin(np.clip(v, 0, 1) * PI) ** 0.55) * (1 - 0.030 * np.abs(np.sin(v * PI * m)) ** 0.5)
    from servants_room.papers import cut
    u0, v0, u1, v1 = cut("lantern"); g = sheet(lambda U, V: (prof(V) * np.cos(U * 2 * PI - PI / 2 - PI / 2), prof(V) * np.sin(U * 2 * PI - PI / 2 - PI / 2), (V - .5) * h), nn, 2 * m); g.uv = np.stack([u0 + g.uv[:, 0] * (u1 - u0), v0 + g.uv[:, 1] * (v1 - v0)], 1); b.add(g, "servants_paper_glow", N, rnd=0.5)
    for s in (-1, 1): b.add(revolve([(0.040, -0.006), (0.058, -0.006), (0.060, 0.0), (0.058, 0.006), (0.040, 0.006), (0.040, -0.006)], 22), "poor_wood_dark", N, T(0, 0, s * h / 2))
    b.add(rbox(0.09, 0.014, 0.006, 0.002), "poor_wood_dark", N, T(0, 0, -h / 2)); b.add(revolve([(0.0, 0.0), (0.0095, 0.0), (0.009, 0.050), (0.0, 0.048)], 10), "candle", N, T(0, 0, -h / 2 + 0.004)); b.add(revolve([(0.0, 0.0), (0.0045, 0.007), (0.0050, 0.013), (0.0, 0.036)], 8), "flame", N, T(0, 0, -h / 2 + 0.056)); b.add(tube([(-0.052, 0, h / 2), (-0.030, 0.02, h / 2 + 0.075), (0, 0.055, 0.340 + 0.0065), (0.030, 0.02, h / 2 + 0.075), (0.052, 0, h / 2)], 0.0018, 5), "iron", N)
    b.part()

def apron(b, id, M, cloth, seed):
    """A short working apron on its neck loop: gathered at the top, so nobody can take it for anything but an apron."""
    b.part(id, name=["maid's apron", "丫头的围裙"], can=["lift", "search", "mark"], sound="cloth", holds=[room_in(M, (0, -0.045, -0.36), (0.15, 0.04, 0.14))]); H = 0.60; f = F.creases(seed + 20, 6, 0.3); r = np.random.default_rng(seed); ph = r.uniform(0, 6)
    U, V = np.meshgrid(np.linspace(0, 1, 23), np.linspace(0, 1, 15), indexing="ij"); wide = np.interp(V, [0, 0.10, 0.34, 0.42, 1.0], [0.060, 0.125, 0.175, 0.200, 0.250]); fold = (0.5 + 0.5 * np.sin(U * 3.3 * 2 * PI + ph + 1.0 * np.sin(V * 2.4) + 0.7 * np.sin(U * 5 + seed))) * (0.72 + 0.28 * np.sin(U * 9 + V * 3 + seed)); deep = np.interp(V, [0, 0.3, 1], [0.028, 0.034, 0.042]); P = np.stack([(U - .5) * wide + 0.006 * np.sin(V * 5 + seed), 0.038 - deep * fold * np.sin(np.clip(U, 0, 1) * PI) ** 0.35 - 0.012 + 0.004 * f(U * 0.6, V * 0.6), -0.055 - H * V * (1 - 0.05 * np.sin(U * PI)) + 0.010 * f(U * 0.4 + 3, V)], -1); g = F._grid(P); g.pc = np.stack([(U * 0.52).ravel(), 0 * U.ravel(), (-V * H).ravel()], 1); b.add(g, cloth, M, rnd=0.5)
    b.add(tube([(-0.024, 0.024, -0.058), (-0.012, 0.012, -0.020), (0, 0.0, 0.0065), (0.012, 0.012, -0.020), (0.024, 0.024, -0.058)], 0.0030, 5, squash=1.5), "linen_grey", M); q = P[0, 6]; [b.add(tube([(s * 0.092, 0.026, -0.300), (s * 0.118, 0.018, -0.360), (s * 0.108 + 0.008, 0.022, -0.500), (s * 0.120, 0.020, -0.590 - 0.03 * s)], 0.0036, 5, squash=1.8), "linen_grey", M) for s in (-1, 1)]; b.part()

def bat(b, M):
    """棒槌: the laundress beats the washing with it."""
    b.part("servants.bat", name=["the laundress's bat", "棒槌"], can=["lift", "strike"], sound="wood", loud=True); half = [(0.013, 0.0), (0.015, 0.02), (0.0125, 0.045), (0.0125, 0.13), (0.028, 0.18), (0.040, 0.24), (0.043, 0.36), (0.040, 0.445), (0.030, 0.462)]; poly = [(-x, -0.055 - z) for x, z in half] + [(x, -0.055 - z) for x, z in half[::-1]]; b.add(extrude(poly, 0.030, 0.008, "z"), "wash_wood", M, T(0, 0.018, 0) @ Ry(0.03)); b.add(tube([(-0.010, 0.012, -0.068), (-0.009, 0.004, -0.030), (0, 0.0, 0.0065), (0.009, 0.004, -0.030), (0.010, 0.012, -0.068)], 0.0022, 5), "rope", M); b.part()

def shelf(b):
    """A shelf over the cupboard with what little they own."""
    M = T(E, 2.03, 1.600) @ Rz(-PI / 2); b.part("servants.shelf", name=["shelf", "搁板"], can=["mark"], sound="wood"); b.add(hewn(1.10, 0.245, 0.026, 0.005, 0.0008, 0.0025, step=0.3, chips=4, checks=1, grain="x"), "poor_wood", M, T(0, -0.128, -0.013)); [b.add(extrude([(0.0, 0.0), (0.0, -0.17), (0.022, -0.17), (0.045, -0.10), (0.10, -0.045), (0.19, -0.028), (0.19, 0.0)], 0.030, 0.004), "poor_wood_dark", M, T(x, 0, -0.026) @ Rz(-PI / 2)) for x in (-0.40, 0.40)]
    for i, (x, w, d, h, c, sd) in enumerate(((-0.39, 0.25, 0.19, 0.185, "servants_calico", 0), (0.405, 0.23, 0.18, 0.165, "quilt_mud", 2))): b.part(f"servants.bundle{i + 1}", name=["bundle of clothes", "包袱"], can=["lift", "search"], sound="cloth", holds=[room_in(M, (x, -0.130, 0.055), (w * 0.6, d * 0.6, 0.07))]); bag(b, M @ T(x, -0.130, 0.001), w, d, h, c, sd)
    b.part(); F.stack(b, M @ T(-0.115, -0.125, 0.0), 0.225, 0.19, ["quilt_ink", "linen_grey", "quilt_mud"], 4)
    w, d, h = 0.235, 0.165, 0.110; Q = M @ T(0.140, -0.130, 0.001); t = 0.009; b.part("servants.small_box", name=["small wooden box", "小木匣"], can=["search", "lift"], sound="wood", holds=[room_in(Q, (0, 0, h / 2), (w - 0.03, d - 0.03, h - 0.03))]); [b.add(rbox(w, t, h, 0.002, 1, "x"), "poor_wood_dark", Q, T(0, s * (d - t) / 2, h / 2)) for s in (-1, 1)]; [b.add(rbox(t, d - 2 * t, h, 0.002, 1, "y"), "poor_wood_dark", Q, T(s * (w - t) / 2, 0, h / 2)) for s in (-1, 1)]; b.add(rbox(w - t, d - t, 0.008, 0.001), "poor_wood", Q, T(0, 0, 0.005)); b.add(rbox(0.020, 0.003, 0.026, 0.001), "brass", Q, T(0, -d / 2 - 0.001, h - 0.016))
    b.part("servants.small_box.lid", of="servants.small_box", name=["lid of the small box", "匣盖"], state="leaf", can=["open"], sound="wood", on="servants.small_box", hinge=turn_about(Q, (0, d / 2 - 0.002, h + 0.002), (1, 0, 0), -1.42)); b.add(rbox(w + 0.008, d + 0.006, 0.014, 0.004, 1, "x"), "poor_wood_dark", Q, T(0, -0.001, h + 0.0085)); b.add(rbox(0.016, 0.003, 0.018, 0.001), "brass", Q, T(0, -d / 2 - 0.0045, h + 0.004)); b.part()

def clapper(b):
    """梆子: the porter strikes the watches of the night on it."""
    M = T(-10.18, NO, 1.52); b.part(); nail(b, M, 0.050); b.part("servants.clapper", name=["watchman's clapper", "梆子"], can=["lift", "strike"], sound="wood", loud=True); Z = -0.115; g = hewn(0.255, 0.066, 0.072, 0.018, 0.0010, 0.0012, step=0.06, chips=2, checks=1, grain="x"); b.add(g, "poor_wood", M, T(0, -0.044, Z)); b.add(rbox(0.190, 0.003, 0.011, 0.001), "soot", M, T(0, -0.0765, Z - 0.008)); b.add(tube([(-0.095, -0.044, Z + 0.034), (-0.030, -0.046, -0.020), (0, -0.040, 0.010), (0.030, -0.046, -0.020), (0.095, -0.044, Z + 0.034)], 0.0026, 5), "rope", M)
    b.add(tube([(0.055, -0.088, Z + 0.120), (0.040, -0.090, Z - 0.060), (0.036, -0.090, Z - 0.110)], [0.0070, 0.0082, 0.0125], 8), "poor_wood_dark", M); b.add(tube([(0.004, -0.046, 0.004), (0.036, -0.074, 0.012), (0.055, -0.088, Z + 0.112)], 0.0016, 4), "rope", M); b.part()

def corner(b):
    """By the front door: straw hat, broom. Beside the back door: a string of garlic."""
    M = T(-11.555, SO, 1.72) @ Rz(PI); nail(b, M, 0.05); b.part("servants.straw_hat", name=["straw hat", "斗笠"], can=["lift", "search"], sound="cloth", holds=[room_in(M, (0, -0.030, -0.080), (0.13, 0.028, 0.09))]); g = revolve([(0.215, 0.0), (0.219, 0.004), (0.150, 0.030), (0.080, 0.066), (0.030, 0.098), (0.0, 0.112)], 30); g.uv = np.stack([g.v[:, 0], g.v[:, 1]], 1) / 0.24; q = revolve([(0.0, 0.106), (0.030, 0.092), (0.080, 0.060), (0.150, 0.024), (0.215, 0.0)], 30); q.uv = np.stack([q.v[:, 0], q.v[:, 1]], 1) / 0.24; H = M @ T(0, -0.012, -0.012) @ Rx(PI / 2) @ Rx(-0.10); b.add(g, "servants_wicker", H); b.add(q, "servants_wicker", H); b.add(tube([(0.217 * math.cos(a), 0.217 * math.sin(a), 0.002) for a in np.arange(28) * PI / 14], 0.0045, 5, closed=True), "bamboo_old", H); b.part()
    B = T(-9.63, 0.93, 0) @ Rz(0.7); b.part("servants.broom", name=["broom", "扫帚"], can=["lift", "strike"], sound="wood"); Q = B @ Rx(-0.14); r = np.random.default_rng(6); b.add(tube([(0, 0, 0.30), (0.004, 0, 0.80), (0, 0, 1.36)], [0.0135, 0.0125, 0.0115], 8), "bamboo_old", Q); s = sheet(lambda U, V: ((0.022 + 0.105 * V ** 1.3) * np.cos(U * 2 * PI) * (1 + 0.05 * np.sin(U * 40)), (0.020 + 0.034 * V) * np.sin(U * 2 * PI) * (1 + 0.10 * np.sin(U * 58)), 0.42 - 0.405 * V + 0.016 * V ** 4 * np.sin(U * 50)), 44, 7); s.pc = np.stack([s.uv[:, 0] * 0.5, 0 * s.uv[:, 0], s.uv[:, 1] * 0.42], 1); s.uv = None; b.add(s, "sorghum", Q); b.add(revolve([(0.0, 0.0), (0.10, 0.0)], 12), "sorghum", Q, T(0, 0, 0.055) @ S(1, 0.45, 1)); [b.add(tube([(k_ * math.cos(a), k_ * 0.62 * math.sin(a), zz) for a in np.arange(12) * PI / 6], 0.0042, 5, closed=True), "rope", Q) for zz, k_ in ((0.385, 0.0285), (0.335, 0.041), (0.285, 0.055))]; b.part()
    G = T(-12.42, NO, 1.86); nail(b, G, 0.035); b.part("servants.garlic", name=["string of garlic", "蒜辫"], can=["lift"], sound="cloth"); r = np.random.default_rng(7); b.add(tube([(0, -0.030, 0.006), (0.003, -0.026, -0.10), (-0.003, -0.026, -0.28), (0, -0.024, -0.40)], [0.004, 0.009, 0.009, 0.004], 6), "mat_straw", G)
    for i in range(11): a = r.uniform(-0.5, 0.5) + (i % 3 - 1) * 1.05; z = -0.075 - i * 0.031; s = r.uniform(0.020, 0.026); g = ball(s, s, s * 0.9, 12, 8); t = np.arctan2(g.v[:, 1], g.v[:, 0]); g.v[:, :2] *= (1 + 0.06 * np.cos(t * 6))[:, None]; g.v[:, 2] += 0.45 * s * np.clip(g.v[:, 2] / s, 0, 1) ** 3; b.add(g, "garlic", G, T(math.sin(a) * 0.026, -0.030 - math.cos(a) * 0.018, z) @ Rz(a) @ Rx(0.5))
    b.part()

def build(b): b = Cloth(b); bells(b); pegs(b); shelf(b); clapper(b); corner(b)
