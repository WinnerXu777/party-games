"""Behind the curtain: the brick stove on which the medicine was boiled, its pots, and what the person who kept the fire needed."""
import math
import numpy as np
from family_house import furniture as F
from family_house.wear import drift, hewn, render
from opera_stage.kit import Geo, T, Rx, Ry, Rz, around, ball, extrude, rbox, revolve, room_in, sheet, tube, turn_about
from servants_room.bed import brick
from .cabinet import bundle
from .plan import CEIL, NORTH, STOVE

PI = math.pi
(X0, X1), (Y0, Y1), H = STOVE["x"], STOVE["y"], STOVE["h"]; W, D = Y1 - Y0, X1 - X0
M = T(X0, Y1, 0) @ Rz(-PI / 2)                                     # seen from its mouth: local x runs south, local y into the stove
MOUTH = (0.345, 0.615, 0.27, 0.52); ASH = (0.36, 0.60, 0.06, 0.18)     # x to x, z to z
POT, CAULDRON = (0.30, 0.27), (0.665, 0.40)                          # where the pots sit on the top
FLUE = (3.44, 3.74, 3.41, 3.75)                                     # the chimney: x to x, y to y

def bricks(b, K, w, z0, z1, seed, dark=0.0):
    """Courses of small bricks laid flat, joints half a brick apart; the lowest ones blackest."""
    r = np.random.default_rng(seed); n = round((z1 - z0) / 0.068); h = (z1 - z0) / n
    for i in range(n):
        z = z0 + (i + .5) * h; x = 0.0
        while x < w - 0.02: e = min(x + (0.115 if i % 2 and x == 0 else 0.235), w); e = w if w - e < 0.05 else e; b.add(brick(e - x - 0.007, h - 0.008, r).at(T((x + e) / 2, r.normal(0, 0.0018), z) @ Ry(r.normal(0, 0.005))), "brick_soot" if r.random() < dark - 0.45 * (z - z0) else "flue_brick_warm" if r.random() < 0.25 else "flue_brick", K); x = e
    b.add(rbox(w - 0.012, 0.02, z1 - z0, 0.001), "flue_joint", K, T(w / 2, 0.018, (z0 + z1) / 2))

def body(b):
    top = H - 0.055; a, c, z0, z1 = MOUTH
    render(b, M, W, 0.0, top, [MOUTH, ASH], [(0.13, 0.26, 0.10, 0.15, 0.80), (0.82, 0.55, 0.09, 0.13, 0.78), (0.79, 0.12, 0.07, 0.05, 0.0)], lime="kang_clay", cell=0.22, seed=21, wave=0.007)
    render(b, T(X1, Y1, 0) @ Rz(PI), D, 0.0, top, [], [], lime="kang_clay", seed=22, wave=0.006); render(b, T(X0, Y0, 0), D, 0.0, top, [], [(0.22, 0.52, 0.13, 0.17, 0.80)], lime="kang_clay", cell=0.25, seed=23, wave=0.006); b.add(drift(W, 0.06, 0.012, 24), "dust", M, T(0, -0.003, 0))
    b.add(rbox(W - 0.06, D - 0.07, 0.03, 0.002), "flue_joint", M, T(W / 2, D / 2 + 0.01, top - 0.02))
    # the top: bricks on the flat round the rim, clay between them, burnt black round the pots
    n = 4; [b.add(hewn(W / n - 0.007, 0.115, 0.055, 0.009, 0.0016, 0.0008, step=0.09, chips=2, grain="x"), "flue_brick_warm" if i == 2 else "flue_brick", M, T((i + .5) * W / n, 0.048, top + 0.027)) for i in range(n)]
    for y in (0.06, W - 0.06): [b.add(hewn(0.115, (D - 0.115) / 3 - 0.007, 0.055, 0.009, 0.0016, 0.0008, step=0.09, chips=1, grain="y"), "flue_brick", M, T(y, 0.108 + (j + .5) * (D - 0.115) / 3, top + 0.026)) for j in range(3)]
    f = F.creases(8, 6, 0.4); g = sheet(lambda U, V: (0.115 + U * (W - 0.23), 0.104 + V * (D - 0.104), top + 0.046 + 0.004 * f(U, V)), 9, 8); g.pc = g.v.copy(); g.uv = None; b.add(g, "kang_clay", M, rnd=0.5)
    for (x, y), rad in ((POT, 0.125), (CAULDRON, 0.195)):
        k = 26; e = np.linspace(0, 2 * PI, k + 1)[:-1]; o = rad * (1.10 + 0.10 * np.sin(e * 3 + x * 9) + 0.06 * np.sin(e * 7)); v = np.vstack([np.column_stack([x + o * np.cos(e), y + o * np.sin(e), np.full(k, top + 0.0545)]), [[x, y, top + 0.0545]]]); b.add(Geo(v, t=[(i, (i + 1) % k, k) for i in range(k)]), "soot", M, rnd=0.5)
    # the mouth: soot inside, ash, and embers that somebody has banked
    w, h, d = c - a, z1 - z0, 0.50; m = (a + c) / 2
    for sx, sy, sz, x, y, z in ((w + .04, d, .02, m, d / 2, z0 - .010), (w + .04, d, .02, m, d / 2, z1 + .010), (.02, d, h, a - .010, d / 2, (z0 + z1) / 2), (.02, d, h, c + .010, d / 2, (z0 + z1) / 2), (w, .02, h, m, d, (z0 + z1) / 2)): b.add(rbox(sx, sy, sz, 0.003), "soot", M, T(x, y + 0.030, z))
    for s, x in ((-1, a), (1, c)): [b.add(hewn(0.060, 0.070, h / 3 - 0.007, 0.007, 0.0016, 0.0008, step=0.05, chips=1, grain="z"), "brick_soot" if i else "flue_brick", M, T(x + s * 0.030, 0.014, z0 + (i + .5) * h / 3)) for i in range(3)]
    for i in range(5): q = (i - 2) * 0.30; b.add(hewn(0.066, 0.074, 0.105, 0.008, 0.0016, 0.0006, step=0.05, grain="z"), "brick_soot", M, T(m + 0.185 * math.sin(q) * 1.02, 0.012, z1 - 0.105 + 0.185 * math.cos(q) - 0.030) @ Ry(q))      # a flat arch
    b.add(hewn(w + 0.22, 0.13, 0.034, 0.008, 0.0016, 0.001, step=0.08, chips=3, grain="x"), "flue_brick", M, T(m, -0.038, z0 - 0.017))
    f = F.creases(3, 6, 0.3); g = sheet(lambda U, V: (a + U * w, 0.03 + V * (d - 0.02), z0 + 0.006 + 0.060 * np.sin(np.clip(V * 1.1, 0, 1) * PI) ** 0.8 * (0.5 + 0.5 * np.sin(U * PI)) + 0.007 * f(U * .4, V * .6)), 10, 12); g.pc = g.v.copy(); g.uv = None; b.add(g, "ash", M, rnd=0.5)
    r = np.random.default_rng(5); [b.add(hewn(l, 0.036, 0.034, 0.011, 0.003, 0.003, step=0.05, grain="x"), "soot", M, T(m + x, y, z0 + z) @ Rz(q) @ Rx(0.4)) for l, x, y, z, q in ((0.20, -0.02, 0.20, 0.076, 0.5), (0.17, 0.05, 0.30, 0.084, -0.4), (0.12, -0.05, 0.10, 0.045, 1.3))]
    b.part("apothecary.stove.fire", name=["embers", "余火"], state="flame", start="out", can=["light", "burn"], sound="stone", light=dict(at=[round(float(q), 3) for q in (M @ [m, -0.10, z0 + 0.10, 1])[:3]], strength=0.08, glow=0.05))
    for _ in range(26): x, y = r.normal(0, .045), 0.21 + r.normal(0, .055); s = r.uniform(.009, .019); b.add(ball(s, s * .8, s * .7, 6, 4), "ember", M, T(m + x, y, z0 + 0.074 + r.uniform(0, .016) - 2.2 * x * x) @ Rz(r.uniform(0, 3)))
    b.part()

def ash_box(b):
    """The hole under the fire, where the ash falls. A tile stands in front of it."""
    a, c, z0, z1 = ASH; w, h, d, m = c - a, z1 - z0, 0.42, (a + c) / 2
    b.part("apothecary.stove.ash_box", name=["ash box", "灰膛"], can=["search"], sound="stone", reach=1.8, holds=[room_in(M, (m, 0.24, z0 + 0.065), (w - 0.05, 0.26, 0.055))])
    for sx, sy, sz, x, y, z in ((w + .04, d, .02, m, d / 2, z0 - .010), (w + .04, d, .02, m, d / 2, z1 + .010), (.02, d, h, a - .010, d / 2, (z0 + z1) / 2), (.02, d, h, c + .010, d / 2, (z0 + z1) / 2), (w, .02, h, m, d, (z0 + z1) / 2)): b.add(rbox(sx, sy, sz, 0.003), "brick_soot", M, T(x, y + 0.030, z))
    f = F.creases(9, 6, 0.3); g = sheet(lambda U, V: (a + U * w, 0.03 + V * (d - 0.02), z0 + 0.012 + 0.016 * V + 0.006 * f(U * .5, V * .6)), 6, 8); g.pc = g.v.copy(); g.uv = None; b.add(g, "ash", M, rnd=0.5)
    b.part("apothecary.stove.ash_box.tile", of="apothecary.stove.ash_box", name=["ash box", "灰膛"], state="leaf", can=["open"], sound="stone", by_hand=True, slide=[round(float(q), 3) for q in M[:3, :3] @ np.array([-0.27, 0.0, 0.0])], values={"shut": "a tile stands before it", "open": "the tile is pushed aside"}); b.add(hewn(w + 0.030, 0.020, h + 0.060, 0.004, 0.0014, 0.0010, step=0.07, chips=3, grain="x"), "flag", M, T(m + 0.004, -0.030, (h + 0.060) / 2 + 0.003) @ Rx(-0.045) @ Ry(0.02)); b.part()

def pots(b):
    z = H + 0.001; P = M @ T(*POT, z) @ Rz(-0.5)                     # 药罐: round, unglazed, with a pipe of a handle and a lip
    b.part("apothecary.stove.pot", name=["medicine pot", "药罐"], can=["search", "lift", "break"], sound="china", holds=[room_in(P, (0, 0, 0.085), (0.085, 0.085, 0.07))], note="It still smells of something bitter.")
    prof = [(0.0, 0.0), (0.066, 0.0), (0.098, 0.030), (0.116, 0.074), (0.113, 0.110), (0.092, 0.143), (0.074, 0.156), (0.073, 0.166), (0.085, 0.176), (0.088, 0.181), (0.082, 0.182), (0.068, 0.168), (0.067, 0.156), (0.085, 0.142), (0.106, 0.108), (0.108, 0.075), (0.090, 0.034), (0.0, 0.012)]; b.add(revolve(prof, 26), "clay_pot", P); b.add(revolve([(0.0, 0.034), (0.088, 0.034)], 18), "black_water", P)
    b.add(tube([(0.105, 0, 0.098), (0.150, 0, 0.112), (0.205, 0, 0.132)], [0.021, 0.0175, 0.0195], 10), "clay_pot", P); b.add(tube([(0, -0.066, 0.158), (0, -0.092, 0.170), (0, -0.106, 0.181)], [0.018, 0.015, 0.011], 8, squash=0.7), "clay_pot", P); a = np.linspace(0, 2 * PI, 17)[:-1]; b.add(tube(np.stack([0.0935 * np.cos(a), 0.0935 * np.sin(a), 0 * a + 0.1435], 1), 0.0028, 4, closed=True), "string", P)
    b.part("apothecary.stove.pot_lid", of="apothecary.stove.pot", name=["medicine pot", "药罐"], state="leaf", can=["open"], sound="china", on="apothecary.stove.pot", by_hand=True, slide=[round(float(q), 3) for q in M[:3, :3] @ np.array([-0.04, -0.205, 0.0])][:2] + [-0.166], values={"shut": "covered", "open": "the lid lies on the edge of the stove"})
    b.add(revolve([(0.0, 0.176), (0.070, 0.172), (0.079, 0.184), (0.074, 0.190), (0.045, 0.204), (0.013, 0.211), (0.011, 0.220), (0.019, 0.231), (0.013, 0.240), (0.0, 0.242)], 22), "clay_pot", P)
    # an iron cauldron on the second hole, under a wooden lid
    C = M @ T(*CAULDRON, z + 0.056); b.part("apothecary.stove.cauldron", name=["iron cauldron", "铁锅"], can=["search", "strike"], sound="metal", holds=[room_in(C, (0, 0, 0.012), (0.20, 0.20, 0.05))])
    b.add(revolve([(0.0, -0.050), (0.09, -0.040), (0.155, -0.008), (0.180, 0.034), (0.186, 0.052), (0.196, 0.056), (0.198, 0.050), (0.190, 0.030), (0.182, 0.0)], 30), "stove_iron", C); [b.add(tube([(s * 0.186, -0.032, 0.046), (s * 0.222, -0.024, 0.056), (s * 0.228, 0, 0.058), (s * 0.222, 0.024, 0.056), (s * 0.186, 0.032, 0.046)], 0.0065, 6), "stove_iron", C) for s in (-1, 1)]
    b.part("apothecary.stove.cauldron_lid", of="apothecary.stove.cauldron", name=["iron cauldron", "铁锅"], state="leaf", can=["open"], sound="wood", by_hand=True, hinge=turn_about(C, (0, 0.190, 0.060), (1, 0, 0), -1.32), values={"shut": "covered", "open": "the lid leans against the wall"}); q = 4; R = 0.186
    for i in range(q):
        x0, x1 = -R + 2 * R * i / q + 0.0016, -R + 2 * R * (i + 1) / q - 0.0016; t = np.linspace(x0, x1, 7); y = np.sqrt(np.maximum(R * R - t * t, 0)); o = np.r_[np.column_stack([t, -y]), np.column_stack([t[::-1], y[::-1]])]; keep = np.r_[True, np.linalg.norm(np.diff(o, axis=0), axis=1) > 1e-4]; b.add(extrude(o[keep], 0.017, 0.003).at(Rx(-PI / 2)), "poor_wood", C, T(0, 0, 0.0655))
    [b.add(rbox(0.29, 0.030, 0.022, 0.005, 1, "x"), "poor_wood", C, T(0, s * 0.075, 0.085)) for s in (-1, 1)]; b.add(rbox(0.034, 0.180, 0.022, 0.006, 1, "y"), "poor_wood", C, T(0, 0, 0.106)); b.part()

def chimney(b):
    x0, x1, y0, y1 = FLUE; bricks(b, T(x0, y1, 0) @ Rz(-PI / 2), y1 - y0, H - 0.01, CEIL + 0.02, 31, 0.75); bricks(b, T(x0, y0, 0), x1 - x0, H - 0.01, CEIL + 0.02, 32, 0.75)

def round_about(b):
    """The shelf on the back wall with its pots and packets, firewood under it, a water jar, the fan."""
    r = np.random.default_rng(7); S_ = T(2.50, NORTH, 1.24); wood = "poor_wood_dark"; [b.add(hewn(0.60, 0.215, 0.026, 0.006, 0.0012, 0.0024, cup=0.002, step=0.25, chips=4, checks=2, grain="x"), wood, S_, T(0, -0.110, z)) for z in (0.0, 0.30)]; [b.add(hewn(0.030, 0.030, 0.36, 0.005, 0.001, 0.001, step=0.2, grain="z"), wood, S_, T(x, -0.200, 0.146)) for x in (-0.28, 0.28)]; [(b.add(hewn(0.034, 0.17, 0.034, 0.005, 0.001, 0.001, step=0.2, grain="y"), wood, S_, T(x, -0.088, -0.030)), b.add(hewn(0.034, 0.030, 0.19, 0.005, 0.001, 0.001, step=0.2, grain="z"), wood, S_, T(x, -0.016, -0.105)), b.add(tube([(x, -0.022, -0.185), (x, -0.150, -0.050)], 0.011, 6), wood, S_)) for x in (-0.24, 0.24)]
    jar = lambda R, h: [(0, 0), (R * .62, 0), (R * .92, h * .28), (R, h * .55), (R * .86, h * .82), (R * .60, h * .93), (R * .60, h * .97), (R * .70, h), (R * .52, h), (R * .50, h * .9), (0, h * .86)]
    for i, (x, y, R, h, mat) in enumerate(((-0.185, -0.105, .076, .165, "clay_pot"), (-0.010, -0.100, .066, .130, "clay_pot"), (0.170, -0.105, .078, .150, "clay_pot"))):
        J = S_ @ T(x, y, 0.313); b.part(f"apothecary.shelf.jar{i + 1}", name=["clay jar", "陶罐"], can=["lift", "break", "search"], sound="china"); b.add(revolve(jar(R, h), 20), mat, J); cap = ball(R * .74, R * .74, .020, 16, 6); b.add(Geo(np.maximum(cap.v, [-9, -9, -0.004]), cap.q, cap.t, pc=cap.v), "packet" if i != 1 else "linen_grey", J, T(0, 0, h + 0.004), rnd=0.5); a = np.linspace(0, 2 * PI, 15)[:-1]; b.add(tube(np.stack([R * .67 * np.cos(a), R * .67 * np.sin(a), 0 * a + h * .955], 1), 0.0034, 4, closed=True), "string", J)
    b.part()
    for i, (x, y, z, q) in enumerate(((-0.155, -0.105, 0, 0.05), (-0.147, -0.110, 1, -0.10), (0.010, -0.112, 0, -0.06))): packet(b, f"apothecary.shelf.packet{i + 1}", S_ @ T(x, y, 0.013 + z * 0.058) @ Rz(q), 0.135, 0.056, on="apothecary.shelf.packet1" if z else None)
    b.part("apothecary.shelf.bowls", name=["medicine bowls", "药碗"], can=["lift", "break"], sound="china"); K = S_ @ T(0.165, -0.105, 0.013); [b.add(revolve([(0, .008), (.020, .007), (.022, 0), (.027, 0), (.029, .009), (.050, .034), (.058, .054), (.0565, .055), (.047, .034), (.025, .013), (0, .012)], 20), "rough_china", K, T(0.002 * i, 0, 0.021 * i) @ Rx(0.02 * i)) for i in range(3)]; b.part()
    [(b.add(tube([(x, NORTH + .02, 2.10), (x, NORTH - .05, 2.108)], .004, 5), "iron"), bundle(b, T(x, NORTH - 0.052, 1.98) @ Rz(x * 7) @ Ry(PI), 0.23, 0.030, r, "herb_red" if x == 2.52 else "herb_leaf")) for x in (2.30, 2.52, 2.74)]
    # firewood, split thin, and a basket of charcoal
    B = T(2.46, 3.575, 0); b.part("apothecary.firewood", name=["firewood", "柴"], can=["search", "move"], state="pose", sound="wood", slide=[0.0, -0.26, 0.0], values={"0": "stacked at the wall", "1": "pulled away from the wall"}, holds=[room_in(B, (0, 0.137, 0.10), (0.36, 0.045, 0.14))])
    for i in range(17): row = i // 6; s = r.uniform(.024, .034); b.add(hewn(0.50 + r.uniform(-.06, .03), s * 2, s * 1.7, s * .8, .0045, .005, step=0.11, chips=1, grain="x"), "poor_wood" if i % 3 else "cedar", B, T(r.uniform(-.03, .03), -0.185 + (i % 6 + .5 * (row % 2)) * 0.045, 0.027 + row * 0.050) @ Rx(r.uniform(0, 1.2)) @ Rz(r.normal(0, .035)))
    b.part(); C = T(0.485, 0.165, 0); R, h = 0.145, 0.19; b.part("apothecary.charcoal", name=["basket of charcoal", "炭篓"], can=["search"], sound="wood", holds=[room_in(C, (0, 0, .07), (.18, .18, .07))]); g = revolve([(0, .004), (R * .80, 0), (R * .95, h * .45), (R, h), (R * 1.04, h * 1.01), (R * .96, h), (R * .90, h * .6), (0, h * .62)], 22); a = np.arctan2(g.v[:, 1], g.v[:, 0]); g.pc = np.stack([a * R, np.hypot(g.v[:, 0], g.v[:, 1]), g.v[:, 2]], 1); g.uv = None; b.add(g, "tray_weave", C, rnd=0.5); a = np.linspace(0, 2 * PI, 23)[:-1]; b.add(tube(np.stack([R * 1.01 * np.cos(a), R * 1.01 * np.sin(a), 0 * a + h], 1), .008, 5, closed=True), "bamboo_old", C)
    for _ in range(22): e, c, l = r.uniform(0, 6.28), .115 * math.sqrt(r.random()), r.uniform(.05, .09); b.add(hewn(l, .030, .028, .009, .002, .002, step=.05, grain="x"), "soot", C, T(c * math.cos(e), c * math.sin(e), h * .72 + r.uniform(0, .035)) @ Rz(r.uniform(0, 6)) @ Ry(r.normal(0, .3)))
    b.part(); V = T(0.185, 0.185, 0); b.part("apothecary.water_jar", name=["water jar", "水缸"], can=["search", "strike"], sound="china", holds=[room_in(V, (0, 0, .12), (.14, .14, .14))]); R, h = .145, .42; b.add(revolve([(0, 0), (R * .66, 0), (R * .82, h * .18), (R, h * .60), (R * .97, h * .88), (R * .90, h * .95), (R * .98, h * .975), (R * .98, h), (R * .86, h), (R * .84, h * .93), (R * .92, h * .6), (R * .74, h * .3)], 28), "clay_pot", V); b.add(revolve([(0, h * .74), (R * .925, h * .74)], 20), "black_water", V)
    b.part("apothecary.water_jar.lid", of="apothecary.water_jar", name=["water jar", "水缸"], state="leaf", can=["open"], sound="wood", by_hand=True, slide=[0.0, 0.13, -0.30], hinge=turn_about(V, (0, 0, h + .01), (1, 0, 0), -1.25), values={"shut": "covered", "open": "the lid leans against the jar"}); [b.add(hewn(.100, 2 * math.sqrt(.152 ** 2 - max(abs(x) - .03, 0) ** 2) - .02, .020, .005, .001, .001, step=.12, chips=1, checks=1, grain="y"), "poor_wood", V, T(x, 0, h + .011)) for x in (-.102, 0.0, .102)]; b.add(rbox(.26, .032, .024, .006, 1, "x"), "poor_wood", V, T(0, 0, h + .032)); b.part()
    fan(b, M @ T(0.80, 0.02, H + 0.004) @ Rz(0.55))

def packet(b, id, K, w, h, on=None):
    """A dose of medicine in coarse paper: a flat pyramid tied crosswise."""
    b.part(id, name=["packet of medicine", "药包"], can=["lift", "search"], sound="paper", **(dict(on=on) if on else {})); r = np.random.default_rng(int(K[0, 3] * 1e4) % 997); s = np.array([(-1, -1), (0, -1.02), (1, -1), (1.02, 0), (1, 1), (0, 1.02), (-1, 1), (-1.02, 0)]); v = np.vstack([np.column_stack([s * w / 2 * k + r.normal(0, .0018, (8, 2)), z + r.normal(0, .0016, 8)]) for k, z in ((.90, .002), (1.0, h * .45), (.76, h * .93), (.30, h))]); v[:8, 2] = 0.0005
    q = [(8 * k + i, 8 * k + (i + 1) % 8, 8 * k + 8 + (i + 1) % 8, 8 * k + 8 + i) for k in range(3) for i in range(8)]; b.add(Geo(v, q, g=[list(range(24, 32))]), "packet", K, rnd=0.5); z = h + .0025; [b.add(tube([(-.5 * w, 0, h * .42), (-.40 * w, 0, h * .95), (0, 0, z), (.40 * w, 0, h * .95), (.5 * w, 0, h * .42)], .0017, 4), "string", K, Rz(a)) for a in (0.0, PI / 2)]; b.add(tube([(-.016, .004, z), (-.010, .018, z + .006), (0, 0, z + .002), (.012, -.018, z + .006), (.016, -.002, z)], .0015, 4), "string", K); b.part()

def fan(b, K):
    """蒲扇: a palm leaf cut round, its rim sewn, its edge scorched."""
    b.part("apothecary.fan", name=["palm-leaf fan", "蒲扇"], can=["lift", "burn"], sound="paper"); n = 22; a = np.linspace(-2.62, 2.62, n); R = .118 * (1 + .04 * np.cos(a * 2)); g = sheet(lambda U, V: (V * np.interp(U, np.linspace(0, 1, n), R * np.sin(a)), .10 + V * np.interp(U, np.linspace(0, 1, n), R * np.cos(a)), .006 + .010 * V ** 2 * np.cos(U * PI * 11) * .35 + .012 * V ** 2), n - 1, 3, v=(.03, 1)); ang = np.interp(g.uv[:, 0], np.linspace(0, 1, n), a); g.pc = np.stack([ang * .10, 0 * ang, g.uv[:, 1] * .12], 1); g.uv = None; b.add(g, "palm", K, rnd=0.5); b.add(Geo(g.v - [0, 0, .0012], g.q[:, ::-1], pc=g.pc), "palm", K, rnd=0.5)
    b.add(tube(np.stack([R * np.sin(a), .10 + R * np.cos(a), .018 + .003 * np.cos(np.linspace(0, 1, n) * PI * 11)], 1), .0026, 4), "bamboo_old", K); b.add(tube([(0, .09, .009), (0, -.02, .008), (0, -.155, .010)], [.0045, .0075, .0065], 6), "bamboo_old", K); b.part()

def hanging_lamp(b):
    """An old travelling lamp with panes of horn, hung from a joist so that one saw the colour of the steam."""
    K = T(2.42, 3.02, CEIL + 0.005); w, h = 0.062, 0.150; z0 = -0.335; id = "apothecary.hanging_lamp"; b.part(id, name=["hanging lamp", "熬药挂灯"], can=["light", "strike"], state="flame", start="out", sound="metal", light=dict(at=[round(float(v), 3) for v in (K @ [0, 0, z0 + 0.085, 1])[:3]], strength=0.34, glow=0.8)); add = lambda g, m, *t, **k: b.add(g, m, K, *t, **k)
    [add(rbox(2 * w + q, 2 * w + q, 0.009, 0.003), "iron", T(0, 0, z)) for q, z in ((0.018, z0), (0.012, z0 + h))]; [add(rbox(0.008, 0.008, h, 0.002, 1), "iron", T(sx * w, sy * w, z0 + h / 2)) for sx in (-1, 1) for sy in (-1, 1)]
    add(around(w * 0.95, w * 0.95, [(0.0, z0 + h + 0.003), (-0.030, z0 + h + 0.030), (-0.042, z0 + h + 0.038), (-0.042, z0 + h + 0.054)]), "iron"); add(rbox(w * 0.7, w * 0.7, 0.006, 0.002), "iron", T(0, 0, z0 + h + 0.056)); n = 6; L = -(z0 + h + 0.060); [add(tube([(0.007 * math.cos(a), 0, (L / n) * 0.62 * math.sin(a)) for a in np.arange(8) * PI / 4], 0.0018, 4, closed=True), "iron", T(0, 0, -L + (i + .5) * L / n) @ Rz(i * PI / 2)) for i in range(n)]
    for q in range(4): g = sheet(lambda U, V: ((U - .5) * (2 * w - 0.006), 0.0010 * np.sin(U * 6 + q) * np.sin(V * 5), (V - .5) * (h - 0.010)), 2, 2); g.pc = g.v.copy(); g.uv = None; add(g, "horn_pane", Rz(q * PI / 2) @ T(0, -w + 0.004, z0 + h / 2), rnd=0.5)
    add(revolve([(0.0, 0.0), (0.0130, 0.0), (0.0125, 0.045), (0.009, 0.048), (0.0, 0.044)], 12), "candle", T(0, 0, z0 + 0.006)); add(revolve([(0.0, 0.0), (0.0045, 0.007), (0.0050, 0.013), (0.0, 0.038)], 8), "flame", T(0, 0, z0 + 0.055)); b.part()

def build(b): body(b); ash_box(b); pots(b); chimney(b); round_about(b); hanging_lamp(b)
