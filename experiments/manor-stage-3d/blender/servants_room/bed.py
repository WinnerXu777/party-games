"""The long brick bed of the six (通铺) with everything on it and round it: seven quilts, the middle curtain, the stove opening, the chimney with the loose brick and the Kitchen God, washing on a line."""
import math
import numpy as np
from family_house import furniture as F
from family_house.wear import drift, hewn, render
from opera_stage import kit
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, ball, extrude, join, rbox, revolve, room_in, sheet, tube, turn_about
from servants_room.common import BED_N, CURTAIN, FLUE, FRONT, NO, PI, PLACES, R, SO, STOVE, TOP, W, Cloth, bag, loft, nail, paper, rope


# ------------------------------------------------------------------ the bed itself
def body(b):
    M = T(FRONT, SO, 0) @ Rz(PI / 2); L = BED_N - SO; u = lambda y: y - SO; y0, y1, z0, z1 = STOVE
    render(b, M, L, 0.0, 0.47, [(u(y0), u(y1), z0, z1)], [(0.62, 0.22, 0.24, 0.10, 0.74), (2.55, 0.15, 0.30, 0.09, 0.80), (3.10, 0.36, 0.10, 0.05, 0.0)], lime="kang_clay", cell=0.30, seed=31, wave=0.006); b.add(drift(L, 0.07, 0.012, 32), "dust", M, T(0, -0.004, 0))
    N = T(FRONT, BED_N, 0) @ Rz(PI); w = FRONT - FLUE[1]; render(b, N, w, 0.0, 0.47, [], [(0.40, 0.24, 0.20, 0.11, 0.76)], lime="kang_clay", seed=33, wave=0.006); b.add(rbox(FRONT - W - 0.05, L - 0.02, 0.03, 0.004), "kang_clay", T((W + FRONT) / 2, SO + L / 2, 0.485))
    # the wooden edge, polished by those who climb over it. It is worn most where nobody has a place
    b.part("servants.bed", name=["long brick bed", "通铺"], can=["strike", "mark"], sound="wood")
    for a, c in ((SO + 0.02, 3.02), (3.03, BED_N + 0.02)):
        g = hewn(0.150, c - a, 0.092, 0.020, 0.0010, 0.0014, wane=0.4, step=0.10, checks=1, grain="y").at(T(0, (a + c) / 2, 0)); dip = sum((0.017 if k == 7 else 0.006) * np.exp(-((g.v[:, 1] - y) / 0.15) ** 2) for k, y in PLACES.items()); top = np.clip(g.v[:, 2] / 0.046, 0, 1); out = np.clip(g.v[:, 0] / 0.075, 0, 1); g.v[:, 2] -= dip * top * (0.55 + 0.45 * out); g.v[:, 0] -= dip * 0.5 * out * top; b.add(g, "kang_edge", T(FRONT - 0.045, 0, 0.502))
    b.add(hewn(0.150, 0.0 + (FRONT - 0.12 - FLUE[1]), 0.088, 0.016, 0.0010, 0.0012, step=0.3, chips=2, grain="y"), "kang_edge", T((FLUE[1] + FRONT - 0.12) / 2, BED_N - 0.058, 0.500) @ Rz(PI / 2)); b.part()
    # three mats of split reed, one over the other, bound with blue cloth
    for i, (a, c) in enumerate(((SO + 0.03, 2.30), (2.22, 3.86), (3.78, BED_N - 0.12))):
        x0, x1 = W + 0.03, FRONT - 0.125; z = TOP - 0.004 + 0.0045 * (i % 2); f = F.creases(40 + i, 5, 1.1); g = sheet(lambda U, V: (x0 + U * (x1 - x0), a + V * (c - a), z + 0.0025 * f(U * 1.7, V * 1.6 + i) + 0 * U), 10, 9); g.pc = g.v.copy(); g.uv = None; g.uv = None; b.add(g, "servants_reed", rnd=0.5)
        for y in (a + 0.012, c - 0.012): b.add(rbox(x1 - x0, 0.030, 0.006, 0.0025, 1, "x"), "quilt_ink", T((x0 + x1) / 2, y, z + 0.0015))
    for k, y in PLACES.items(): i = 1 + (k * 2) % 3; paper(b, T(W + 0.010 + 0.002 * (k % 2), y + 0.012 * (-1) ** k, 0.905 + 0.012 * (k % 3)) @ Rz(PI / 2) @ Ry(0.012 * (-1) ** k), 0.60, 0.79, f"leaf{i}", "servants_leaf", wave=0.0015, seed=k)

def bedding(b):
    """Six quilts are rolled up against the wall, each with its pillow at the edge. The seventh is spread out, its pillow is hollow, and its shoes are not of straw."""
    cloth = {1: "servants_calico", 2: "quilt_ash", 3: "quilt_ink", 4: "quilt_mud", 5: "quilt_ink", 6: "quilt_ash", 7: "quilt_seven"}; ends = {1: "quilt_ink", 2: "quilt_mud", 3: "servants_calico", 4: "quilt_ink", 5: "quilt_ash", 6: "quilt_mud", 7: "linen_grey"}; who = {1: "laundress", 2: "maid", 3: "maid", 4: "porter", 5: "cook", 6: "steward"}; wen = {1: "洗衣妇", 2: "丫头", 3: "丫头", 4: "门房", 5: "厨子", 6: "管家"}
    for k, y in PLACES.items():
        seven = k == 7; F.quilt(b, f"servants.bed.quilt{k}", T(-13.72, y, TOP + 0.002), w=1.34, d=0.565, cloth=cloth[k], lining="linen_grey" if k % 2 else "linen", start="spread" if seven else "rolled", hang=0.0, shapes=("spread", "back", "rolled") if seven else ("spread", "rolled"), seed=60 + 7 * k, thick=0.062 if seven else 0.048, name=("the seventh quilt", "第七床被子") if seven else (f"quilt of the {who[k]}", f"{wen[k]}的被子"))
        for id, q in b.things.items(): id.startswith(f"servants.bed.quilt{k}") and q.update(reach=2.2)              # one leans over the bed to get at it
        if seven:
            for id, q in b.things.items(): id.startswith("servants.bed.quilt7") and q.update(buried=True, can=q["can"] + ["search"], holds=[room_in(T(-13.72, y, TOP), (0, 0, 0.030), (0.36, 0.36, 0.045))])      # flat things can lie under it
        F.pillow(b, f"servants.bed.pillow{k}", T(-12.925, y + 0.015 * (-1) ** k, TOP + 0.001) @ Rz(PI / 2 + 0.03 * (-1) ** k), w=0.40, d=0.165, h=0.108, cloth={1: "linen_grey", 2: "quilt_ash", 3: "linen_grey", 4: "quilt_ash", 5: "linen_grey", 6: "quilt_mud", 7: "linen"}[k], ends=ends[k], start="hollow" if seven else "full", seed=80 + k)
    F.shoes(b, "servants.bed.shoes", T(-12.30, PLACES[7], 0) @ Rz(PI / 2), seed=5)
    for i, (y, x, a) in enumerate(((1.70, -12.31, 0.06), (3.60, -12.34, -0.10))): F.shoes(b, f"servants.sandals{i + 1}", T(x, y, 0) @ Rz(PI / 2 + a), straw=True, cloth="mat_straw", sole="mat_straw", seed=6 + i, name=("straw sandals", "草鞋"))

def boot(b, M, shaft=0.20, mud=0.0, seed=0, lean=0.0):
    """厚底靴: a stage boot with a thick white sole, toe at -Y. mud: how high the dry mud reaches."""
    t = np.linspace(0, 2 * PI, 27)[:-1]; y = -np.cos(t) * 0.135; q = 0.5 + y / 0.27; x = np.sign(np.sin(t)) * 0.047 * np.clip(np.sin(np.clip(q, 0, 1) * PI), 0, 1) ** 0.42 * np.interp(q, [0, 0.3, 0.65, 1], [0.95, 1.0, 0.80, 0.86]); s = extrude(np.stack([x, -y], 1), 0.046, 0.006).at(Rx(PI / 2)); b.add(s, "boot_sole", M, T(0, 0, 0.023))
    g = loft([(0, -0.131, 0.058, 0.010, 0.010, 0.0), (0, -0.126, 0.062, 0.030, 0.018, 0.0), (0, -0.095, 0.068, 0.043, 0.028, 0.0), (0, -0.045, 0.078, 0.045, 0.036, 0.10), (0, 0.010, 0.095, 0.041, 0.052, 0.40), (0, 0.050, 0.130, 0.043, 0.066, 0.95), (0.001, 0.066, 0.175, 0.048, 0.064, 1.40), *[(0.03 * lean * v ** 2, 0.066 + 0.05 * lean * v ** 2, 0.175 + shaft * v, 0.050 + 0.010 * v, 0.066 + 0.006 * v, PI / 2) for v in (0.35, 0.7, 1.0)]], 16)
    f = F.creases(seed, 6, 0.10); n = g.v - [0, 0.03, 0.1]; n /= np.linalg.norm(n, axis=1, keepdims=True); g.v = g.v + n * (0.0035 * f(g.v[:, 0] * 2 + g.v[:, 2], g.v[:, 1]))[:, None]; zc = g.v[g.q].mean(1); low = zc[:, 2] < mud + 0.022 * f(zc[:, 0] * 2, zc[:, 1] * 2 + zc[:, 2])
    for keep, mat in ((~low, "boot_cloth"), (low, "mud_dry")): keep.any() and b.add(Geo(g.v, g.q[keep], pc=g.pc), mat, M, rnd=0.5)
    r = loft([(0.03 * lean, 0.066 + 0.05 * lean, 0.174 + shaft, 0.057, 0.069, PI / 2), (0, 0.066, 0.19 + shaft * 0.45, 0.046, 0.060, PI / 2)], 16, False); r.q = r.q[:, ::-1]; b.add(r, "soot", M); c = loft([(0, 0.066, 0.19 + shaft * 0.45, 0.046, 0.060, PI / 2)] * 2, 16, True); b.add(c, "soot", M)

def curtain(b):
    """中间的布帘: the men sleep in the north, the women in the south. The seventh place lies right behind it."""
    x0, x1 = W + 0.06, FRONT - 0.10; b.add(tube([(W - 0.01, CURTAIN, 2.035), ((x0 + x1) / 2, CURTAIN, 2.028), (FRONT - 0.02, CURTAIN, 2.035)], 0.0145, 8), "bamboo_old"); b.add(hewn(0.060, 0.060, 1.62, 0.011, 0.0009, 0.0016, step=0.4, chips=2, checks=1, grain="z"), "poor_wood_dark", T(FRONT - 0.050, CURTAIN, 0.54 + 0.81)); b.add(ball(0.034, 0.034, 0.026, 10, 6), "poor_wood_dark", T(FRONT - 0.050, CURTAIN, 2.160)); b.add(rbox(0.034, 0.10, 0.10, 0.008), "poor_wood_dark", T(W + 0.016, CURTAIN, 2.035))
    for shape in ("shut", "open"):
        b.part(f"servants.middle_curtain.{shape}", of="servants.middle_curtain", name=["middle curtain", "中间布帘"], state="leaf", can=["open", "search", "mark"] if shape == "shut" else ["open", "search"], sound="cloth", shown=[shape], start="shut", values={"open": "pushed back to the wall", "shut": "drawn across the bed"}, **(dict(hidden=True) if shape == "open" else {}), **(dict(fits_a_person=True, holds=[room_in(T(0, 0, 0), (-13.25, CURTAIN + 0.36, 1.21), (0.60, 0.50, 1.24))]) if shape == "shut" else {}))
        F.curtain(b, T(0, CURTAIN, 0) @ S(1, 1 if shape == "shut" else 1.9, 1), x0, x1 if shape == "shut" else x0 + 0.40, 2.035, TOP + 0.105, "servants_calico", None, 7 if shape == "shut" else 9, 10 if shape == "shut" else 8, 16)
    b.part("servants.curtain_feet", name=["toes of two boots", "帘下靴尖"], state="pose", can=[], sound="cloth", shown=["1"], hidden=True, start="0", values={"0": "nothing", "1": "somebody stands behind the shut curtain"}, note="for one phone only, while the curtain is shut")
    for s in (-1, 1): boot(b, T(-13.04 + s * 0.080, CURTAIN + 0.048 + 0.006 * s, TOP) @ Rz(s * 0.12), 0.12, seed=s + 3)
    b.part()


# ------------------------------------------------------------------ stove, chimney, Kitchen God
def stove(b):
    y0, y1, z0, z1 = STOVE; M = T(FRONT, (y0 + y1) / 2, 0) @ Rz(PI / 2); w, h, d = y1 - y0, z1 - z0, 0.66; zc = (z0 + z1) / 2
    for sx, sy, sz, x, y, z in ((w + 0.04, d, 0.02, 0, d / 2, z0 - 0.010), (w + 0.04, d, 0.02, 0, d / 2, z1 + 0.010), (0.02, d, h, -w / 2 - 0.010, d / 2, zc), (0.02, d, h, w / 2 + 0.010, d / 2, zc), (w, 0.02, h, 0, d, zc)): b.add(rbox(sx, sy, sz, 0.003), "soot", M, T(x, y + 0.012, z))
    for s in (-1, 1):                                                # bricks on edge round the opening, black from the smoke
        for i in range(3): b.add(hewn(0.070, 0.060, h / 3 - 0.008, 0.006, 0.0012, 0.0006, step=0.2, grain="z"), "brick_soot" if i > 0 else "flue_brick", M, T(s * (w / 2 + 0.038), 0.018, z0 + (i + .5) * h / 3))
    for i in range(3): b.add(hewn((w + 0.15) / 3 - 0.008, 0.064, 0.056, 0.006, 0.0012, 0.0006, step=0.2, grain="x"), "brick_soot", M, T((i - 1) * (w + 0.15) / 3, 0.018, z1 + 0.030))
    f = F.creases(3, 6, 0.3); g = sheet(lambda U, V: ((U - .5) * w, 0.05 + V * (d - 0.06), z0 + 0.012 + 0.055 * np.sin(np.clip(V * 1.15, 0, 1) * PI) ** 0.7 * (0.55 + 0.45 * np.sin(U * PI)) + 0.007 * f(U * 0.5, V * 0.6)), 12, 14); g.pc = g.v.copy(); g.uv = None; b.add(g, "ash", M, rnd=0.5); b.add(hewn(0.34, 0.055, 0.050, 0.014, 0.0030, 0.004, step=0.06, grain="x"), "soot", M, T(0.02, 0.50, z0 + 0.075) @ Rz(0.35) @ Rx(0.4))
    b.part("servants.stove_opening", name=["stove opening under the bed", "炕洞灶口"], can=["search"], sound="stone", reach=1.8, holds=[room_in(M, (0.05, 0.41, z0 + 0.225), (0.32, 0.32, 0.19))]); b.add(hewn(w + 0.12, 0.11, 0.030, 0.007, 0.0012, 0.0008, step=0.2, chips=2, grain="x"), "flue_brick", M, T(0, -0.040, 0.0155))      # the step in front of it
    b.part("servants.stove_opening.door", of="servants.stove_opening", name=["iron stove door", "铁灶门"], state="leaf", can=["open", "strike"], sound="metal", loud=True, hinge=turn_about(M, (w / 2 + 0.014, -0.026, 0), (0, 0, 1), 1.95)); dw, dh = w + 0.030, h + 0.010; D = M @ T(0, -0.022, zc + 0.012); bar = lambda sx, sz, x, z, y=0.0: b.add(rbox(sx, 0.007, sz, 0.002, 1), "stove_iron", D, T(x, y, z))
    bar(dw, 0.055, 0, dh / 2 - 0.0275); bar(dw, dh * 0.50, 0, -dh * 0.25); n = 7; [bar(0.030, dh * 0.50 - 0.055 + 0.004, -dw / 2 + 0.015 + i * (dw - 0.03) / (n - 1), dh * 0.25 - 0.0275) for i in range(n)]; [bar(dw * 0.94, 0.026, -0.006, z, -0.006) for z in (dh * 0.36, -dh * 0.34)]; [b.add(ball(0.007, 0.005, 0.007, 7, 4), "stove_iron", D, T(x, -0.011, z)) for z in (dh * 0.36, -dh * 0.34) for x in (-0.19, 0.0, 0.17)]
    [b.add(tube([(dw / 2, -0.004, z - 0.02), (dw / 2, -0.004, z + 0.02)], 0.009, 7), "stove_iron", D) for z in (dh * 0.36, -dh * 0.34)]; F.plate_and_ring(b, D @ T(-dw / 2 + 0.050, -0.004, -0.028), 0.028, "stove_iron")
    b.part("servants.stage_shoe", name=["muddy stage boot", "沾泥的戏靴"], can=["lift", "search"], sound="cloth", home="servants.stove_opening"); boot(b, M @ T(-0.010, 0.120, z0 + 0.118) @ Rz(-0.18) @ Ry(1.22) @ Rx(-PI / 2 + 0.10), 0.20, 0.125, 8, 0.8); b.part()

FLAT, EDGE, PITCH = 0.050, 0.130, 0.196                             # 空斗墙: a flat course, a course of bricks on edge, and nothing behind them
LOOSE = 7                                                           # the course with the loose brick
def brick(w, h, r, e=0.0045, deep=0.030):
    """The front of one brick with rubbed edges; the rest of it is inside the wall."""
    v = [(x * (w / 2 - c), y, z * (h / 2 - c)) for y, c in ((0.0, e), (e, 0.0), (deep, 0.0)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; g = Geo(v, [(0, 1, 2, 3), *[(4 * k + 4 + i, 4 * k + 4 + (i + 1) % 4, 4 * k + (i + 1) % 4, 4 * k + i) for k in range(2) for i in range(4)]], edge=np.repeat([0.3, 1.0, 0.0], 4)); g.v[:8] += r.normal(0, 0.0011, (8, 3)); return g

def brickface(b, M, w, z0, rows, u0=0.0, hole=None, seed=0):
    r = np.random.default_rng(seed)
    for i in range(rows):
        for z, h, L in ((i * PITCH, FLAT, 0.24), (i * PITCH + FLAT + 0.008, EDGE, 0.25)):
            if z + h < z0: continue
            x = u0; short = (i + (h == EDGE)) % 2 == 1
            while x < w - 0.02:
                e = min(x + (L * 0.72 if short and x == u0 else L), w); e = w if w - e < 0.05 else e; mid = (x + e) / 2
                if not (hole and h == EDGE and i == hole[0] and x - 0.01 < hole[1] < e + 0.01): b.add(brick(e - x - 0.008, h, r).at(T(mid, r.normal(0, 0.0016), z + h / 2) @ Ry(r.normal(0, 0.004))), "flue_brick_warm" if r.random() < 0.25 else "flue_brick", M)
                else: hole[2].append((x, e, z, h))
                x = e

def chimney(b):
    x0, x1, y0, y1 = FLUE; ME = T(x1, y0, 0) @ Rz(PI / 2); MN = T(x1, y1, 0) @ Rz(PI); MS = T(x0, y0, 0); w, d = y1 - y0, x1 - x0; found = []; rows = 11
    brickface(b, ME, w, 0.0, rows, 0.0, (LOOSE, 0.30, found), 1); brickface(b, MN, d, 0.0, rows, 0.104, None, 2); brickface(b, MS, d - 0.104, 0.50, rows, 0.0, None, 3)
    a, e, z, h = found[0]; u, zc = (a + e) / 2, z + h / 2
    for p, q, s, t in ((0.006, a, 0.0, 3.4), (e, w - 0.006, 0.0, 3.4), (a, e, 0.0, z - 0.004), (a, e, z + h + 0.004, 3.4)): b.add(rbox(q - p, 0.02, t - s, 0.001), "flue_joint", ME, T((p + q) / 2, 0.018, (s + t) / 2))
    b.add(rbox(d - 0.03, 0.02, 3.4, 0.001), "flue_joint", MN, T(d / 2 + 0.010, 0.018, 1.7)); b.add(rbox(d - 0.03, 0.02, 2.9, 0.001), "flue_joint", MS, T(d / 2 - 0.010, 0.018, 1.95))
    # above, the lime has stayed on
    for M, wide, k in ((ME, w, 1), (MN, d, 2), (MS, d, 3)):
        r = np.random.default_rng(k); q = np.linspace(0, 1, 15); low = 2.02 + 0.05 * np.sin(q * 5 + k) + r.normal(0, 0.022, 15); lo = lambda U: np.interp(U, q, low); g = sheet(lambda U, V: (-0.008 + U * (wide + 0.016), -0.010 - 0.004 * np.sin(U * 4 + V * 9 + k), lo(U) + V * (3.30 - lo(U))), 14, 6); g.pc = g.v.copy(); g.uv = None; b.add(g, "plaster_smoke", M, rnd=0.5); g = sheet(lambda U, V: (-0.008 + U * (wide + 0.016), -0.010 + 0.014 * V, lo(U) + 0.006 * V), 14, 1); g.pc = g.v.copy(); g.uv = None; b.add(Geo(g.v, g.q[:, ::-1], pc=g.pc), "mud_plaster", M, rnd=0.5)
    front, e = e, min(e, w - 0.036); deep = 0.24                                                      # what is behind the loose brick
    u = (a + e) / 2
    b.part("servants.loose_brick", name=["loose brick in the chimney", "松动的砖"], can=["search"], sound="stone", holds=[room_in(ME, (u, 0.175, zc), (e - a - 0.03, 0.15, h - 0.02))])
    for sx, sy, sz, x, y, zz in ((e - a, deep, 0.01, u, deep / 2, z - 0.004), (e - a, deep, 0.01, u, deep / 2, z + h + 0.004), (0.01, deep, h, a - 0.002, deep / 2, zc), (0.01, deep - 0.055, h, e + 0.002, deep / 2 + 0.0275, zc), (e - a, 0.01, h, u, deep, zc)): b.add(rbox(sx, sy, sz, 0.001), "brick_soot", ME, T(x, y + 0.030, zz))
    b.part("servants.loose_brick.brick", of="servants.loose_brick", name=["loose brick in the chimney", "松动的砖"], state="leaf", can=["open"], sound="stone", by_hand=True, slide=[0.17, 0.03, round(-(z - 0.004), 3)], values={"shut": "in the wall", "open": "pulled out, on the floor"}); g = hewn(front - a - 0.013, 0.056, h - 0.007, 0.007, 0.0012, 0.0008, step=0.12, chips=1, grain="x"); b.add(g, "flue_brick_warm", ME, T((a + front) / 2, 0.018, zc) @ Rz(0.030))
    b.part("servants.alley_slat", name=["steward's tally slat", "备弄竹签"], can=["lift", "read"], sound="wood", home="servants.loose_brick", note="Someone walked the back alley, trying every bolt softly."); L = ME @ T(u - 0.004, 0.068, z + 0.062) @ Rx(-0.16) @ Ry(0.24); b.add(rbox(0.220, 0.0050, 0.0305, 0.0012, 1, "x"), "bamboo_old", L, T(0, 0.0030, 0)); paper(b, L, 0.218, 0.0295, "slat", wave=0.0); b.part()
    # the Kitchen God looks on, and somebody has pasted a strip of paper over his mouth
    G = ME @ T(w / 2 - 0.002, -0.0085, 1.205); b.part("servants.stove_god", name=["print of the Kitchen God", "灶君像"], can=["read", "break", "search", "mark"], state="whole", shown=["whole"], sound="paper"); paper(b, G, 0.300, 0.422, "god", curl=0.012, wave=0.0012, seed=4)
    b.part("servants.stove_god.broken", of="servants.stove_god", name=["torn print", "撕破的灶君像"], can=[], state="whole", shown=["broken"], hidden=True, sound="paper"); torn(b, G, 0.300, 0.422)
    b.part("servants.stove_god.plaster", of="servants.stove_god.plaster", name=["black plaster over his mouth", "封嘴的膏药"], state="leaf", can=["open"], sound="paper", on="servants.stove_god", hinge=turn_about(G, (0, -0.0045, 0.064), (1, 0, 0), -2.30), values={"shut": "his mouth is pasted shut", "open": "turned up: he can speak"}); K = G @ T(0.001, -0.0036, 0.0395) @ Ry(PI / 4 + 0.10); g = sheet(lambda U, V: ((U - .5) * 0.047, -0.0014 * np.sin(U * PI) * np.sin(V * PI), (V - .5) * 0.047), 4, 4); g.pc = g.v.copy(); g.uv = None; b.add(g, "quilt_ash", K, rnd=0.5); q = np.arange(16) * PI / 8; b.add(extrude([(0.0165 * math.cos(t) * (1 + 0.05 * math.sin(3 * t)), 0.0165 * math.sin(t)) for t in q], 0.0016, 0.0005), "plaster_patch", K, T(0, -0.0024, 0))
    b.part(); s = G @ T(0, 0, -0.262); b.add(rbox(0.290, 0.105, 0.018, 0.004, 1, "x"), "poor_wood_dark", s, T(0, -0.050, 0)); [b.add(rbox(0.018, 0.075, 0.050, 0.004), "poor_wood_dark", s, T(x, -0.034, -0.033)) for x in (-0.10, 0.10)]
    b.part("servants.incense", name=["incense for the Kitchen God", "灶前香"], can=["light"], state="flame", start="out", sound="stone", light=dict(at=[round(float(v), 3) for v in (s @ [-0.055, -0.052, 0.16, 1])[:3]], strength=0.05, glow=0.25)); q = s @ T(-0.055, -0.052, 0.009); b.add(revolve([(0.0, 0.0), (0.024, 0.0), (0.030, 0.012), (0.031, 0.040), (0.027, 0.041), (0.025, 0.034), (0.0, 0.034)], 16), "clay_pot", q); b.add(revolve([(0.026, 0.033), (0.012, 0.038), (0.0, 0.039)], 12), "ash", q)
    for i, (x, y, a_, L) in enumerate(((0, 0, 0.0, 0.145), (0.009, 0.004, 0.10, 0.120), (-0.009, 0.005, -0.09, 0.060))): c, k = math.cos(a_), math.sin(a_); b.add(tube([(x, y, 0.030), (x + k * L, y, 0.030 + c * L)], 0.0013, 4), "tassel_red" if i == 2 else "sorghum", q); i < 2 and b.add(ball(0.0021, seg=6, rings=4), "ember", q, T(x + k * L, y, 0.030 + c * L))
    b.part("servants.sugar_dish", name=["malt sugar for the Kitchen God", "灶糖"], can=["lift"], sound="china"); q = s @ T(0.065, -0.050, 0.009); b.add(revolve([(0.0, 0.004), (0.018, 0.004), (0.019, 0.0), (0.023, 0.0), (0.024, 0.005), (0.038, 0.016), (0.0365, 0.018), (0.022, 0.009), (0.0, 0.008)], 18), "rough_china", q); [b.add(tube([(-0.024 + 0.010 * i, -0.010 + 0.004 * (i % 2), 0.0175 + 0.006 * (i % 2)), (0.010 + 0.008 * i, 0.012 - 0.006 * (i % 3), 0.0185 + 0.005 * (i % 2))], 0.0050, 6), "malt_sugar", q) for i in range(3)]; b.part()

def torn(b, M, w, h):
    """The upper left corner of the print is all that still hangs there."""
    from servants_room.papers import cut
    u0, v0, u1, v1 = cut("god"); n = 14; t = np.linspace(0, 1, n); r = np.random.default_rng(5); low = 0.42 + 0.50 * t ** 1.4 + r.normal(0, 0.022, n); g = sheet(lambda U, V: ((U - .5) * w, -0.012 * (1 - V) ** 2, ((np.interp(U, t, low)) + V * (1 - np.interp(U, t, low)) - .5) * h), n - 1, 5); g.uv = np.stack([u0 + (g.v[:, 0] / w + .5) * (u1 - u0), v0 + (g.v[:, 2] / h + .5) * (v1 - v0)], 1); b.add(g, "servants_papers", M, rnd=0.5)

def wood(b):
    """What the porter has to split tomorrow, and the tongs."""
    M = T(-13.30, 5.405, 0); b.part("servants.firewood", name=["bundle of firewood", "柴捆"], can=["search"], sound="wood", holds=[room_in(M, (0, -0.212, 0.12), (0.38, 0.075, 0.18))]); [b.add(hewn(L, 0.014, 0.012, 0.004, 0.002, 0.002, step=0.05, grain="x"), "split_wood", M, T(x, y, 0.007) @ Rz(a)) for x, y, a, L in ((-0.10, -0.225, 0.2, 0.09), (0.09, -0.195, -0.3, 0.07), (0.16, -0.235, 0.9, 0.05))]
    b.part("servants.firewood.bundle", of="servants.firewood", name=["bundle of firewood", "柴捆"], state="pose", can=["move"], sound="wood", slide=[0.0, 0.37, 0.0], values={"0": "against the bed", "1": "pulled away"}); r = np.random.default_rng(9)
    for i, (y, z) in enumerate([(-0.12, 0.034), (-0.045, 0.032), (0.035, 0.036), (0.115, 0.034), (-0.085, 0.092), (-0.005, 0.096), (0.078, 0.094), (-0.045, 0.152), (0.036, 0.154), (0.0, 0.205)]):
        s = r.uniform(0.027, 0.036); g = hewn(0.60 + r.uniform(-0.08, 0.05), s * 1.9, s * 1.8, s * 0.75, 0.0045, 0.006, step=0.10, chips=1, grain="x"); b.add(g, "fire_wood" if i % 3 else "split_wood", M, T(r.uniform(-0.03, 0.03), y, z) @ Rx(r.uniform(0, 1.2)) @ Rz(r.normal(0, 0.03)))
    for x in (-0.15, 0.16): t = np.linspace(0, 2 * PI, 15)[:-1]; p = np.stack([x + 0.008 * np.sin(t * 2), 0.0 + 0.162 * np.cos(t) * np.interp(np.sin(t), [-1, 1], [1.0, 0.52]), 0.121 + 0.122 * np.sin(t)], 1); b.add(tube(p, 0.0065, 5, closed=True), "rope", M)
    b.part("servants.tongs", name=["fire tongs", "火钳"], can=["lift", "strike"], sound="metal"); M = T(-12.86, BED_N + 0.105, 0.0) @ Rx(0.15); [b.add(tube([(s * 0.030, 0, 0.012), (s * 0.018, 0, 0.16), (s * 0.006, 0, 0.36), (s * 0.018, 0, 0.44), (s * 0.026, 0, 0.55)], [0.004, 0.0045, 0.0055, 0.005, 0.0045], 6), "iron", M) for s in (-1, 1)]; b.add(ball(0.010, 0.008, 0.010, 8, 5), "iron", M, T(0, 0, 0.36)); b.part()


# ------------------------------------------------------------------ on the women's side
LINE = [np.array([W + 0.02, 1.30, 1.87]), np.array([-11.95, 0.845, 1.90])]
def line(b):
    """A washing line in front of the window, with small things on it: towels, foot wraps, socks."""
    p, q = LINE; sag = lambda t: p + (q - p) * t + np.array([0, 0, -0.05 * math.sin(t * PI)]); rope(b, [sag(t) for t in np.linspace(0, 1, 9)], 0.0035); nail(b, T(W, 1.30, 1.87) @ Rz(PI / 2), 0.03); a = np.linspace(0, 2 * PI, 17)[:-1]; b.add(tube(np.stack([-11.95 + 0.112 * np.cos(a), 0.72 + 0.112 * np.sin(a), 1.905 + 0.004 * np.sin(2 * a)], 1), 0.0045, 5, closed=True), "rope")
    u = (q - p) / np.linalg.norm(q - p); yaw = math.atan2(u[1], u[0])
    for i, (t, w, f, k, cloth, name) in enumerate(((0.16, 0.30, 0.40, 0.33, "servants_calico", ("towel", "手巾")), (0.33, 0.24, 0.27, 0.36, "linen", ("foot wrap", "裹脚布")), (0.46, 0.22, 0.34, 0.25, "linen_grey", ("foot wrap", "裹脚布")))):
        c = sag(t); b.part(f"servants.washing{i + 1}", name=list(name), can=["lift", "mark"], sound="cloth"); S_ = np.r_[np.linspace(-k, -0.02, 7), -0.010, 0.0, 0.010, np.linspace(0.02, f, 8)]; cr = F.creases(90 + i, 6, 0.25); s = np.linspace(0, 1, 11); U, V = np.meshgrid(s, S_, indexing="ij"); side = np.clip(V / 0.012, -1, 1); down = np.maximum(np.abs(V) - 0.006, 0); wave = 0.010 * np.sin(U * 7 + i + side) * np.clip(down / 0.2, 0, 1); P = np.stack([(U - .5) * w * (1 - 0.05 * down / 0.4), side * -0.0075 + wave + 0.004 * cr(U * w, V), 0.0075 - down + 0.006 * cr(U * w + 1, V) * (down > 0.1)], -1); g = F._grid(P); g.pc = np.stack([(U * w).ravel(), 0 * U.ravel(), V.ravel()], 1); b.add(g, cloth, T(*c) @ Rz(yaw), rnd=0.5)
    c = sag(0.60)
    for s in (-1, 1):
        b.part(f"servants.sock{'WE'[s > 0]}", of="servants.socks", name=["cloth socks", "布袜"], can=["lift"], sound="cloth"); K = T(*c) @ Rz(yaw) @ T(s * 0.070, 0, 0); n = 12; prof = [(-0.045, 0.0), (0.045, 0.0), (0.042, -0.17), (0.050, -0.20), (0.115, -0.235), (0.125, -0.262), (0.110, -0.280), (0.0, -0.284), (-0.042, -0.270), (-0.050, -0.235), (-0.042, -0.17)]; b.add(extrude(prof[::-1], 0.012, 0.005), "linen", K, T(0, 0, -0.006)); b.add(rbox(0.018, 0.014, 0.050, 0.004), "bamboo_old", K, T(0, 0, -0.002))
    b.part()

def sill(b):
    """A sole that somebody was stitching, and a comb."""
    z = 0.985; b.part("servants.sole", name=["half-stitched shoe sole", "纳了一半的鞋底"], can=["lift"], sound="cloth"); M = T(-13.62, 0.635, z) @ Rz(1.25); t = np.linspace(0, 2 * PI, 25)[:-1]; y = -np.cos(t) * 0.118; q = 0.5 + y / 0.236; x = np.sign(np.sin(t)) * 0.040 * np.clip(np.sin(np.clip(q, 0, 1) * PI), 0, 1) ** 0.42 * np.interp(q, [0, 0.3, 0.65, 1], [0.95, 1.0, 0.76, 0.84]); b.add(extrude(np.stack([x, -y], 1), 0.013, 0.003).at(Rx(PI / 2)), "linen", M, T(0, 0, 0.0075))
    for j in range(9): [b.add(rbox(0.0055, 0.0016, 0.0016, 0.0004), "string", M, T(-0.026 + 0.0130 * i + 0.006 * (j % 2), -0.095 + 0.015 * j, 0.0148)) for i in range(5) if abs(-0.026 + 0.0130 * i) < 0.034 * np.interp(j, [0, 3, 8], [0.75, 1, 0.8])]
    b.add(tube([(0.012, 0.030, 0.0145), (0.030, 0.045, 0.030), (0.020, 0.075, 0.018), (0.050, 0.095, 0.002), (0.030, 0.140, 0.002), (0.055, 0.170, 0.002)], 0.0009, 4), "string", M); b.add(tube([(0.055, 0.170, 0.003), (0.058, 0.205, 0.003)], [0.0011, 0.0004], 5), "iron", M)
    b.part("servants.comb", name=["wooden comb", "木梳"], can=["lift"], sound="wood"); M = T(-12.95, 0.62, z) @ Rz(0.5); a = np.linspace(0, PI, 13); b.add(extrude([(0.056 * math.cos(q), 0.022 * math.sin(q)) for q in a], 0.008, 0.0025).at(Rx(-PI / 2)), "poor_wood_dark", M, T(0, 0, 0.0045)); [b.add(rbox(0.0032, 0.030, 0.0042, 0.0006), "poor_wood_dark", M, T(-0.050 + 0.1 * i / 15, -0.014, 0.0045)) for i in range(16) if i not in (4, 11)]; b.part()

def build(b): b = Cloth(b); body(b); bedding(b); curtain(b); stove(b); chimney(b); wood(b); line(b); sill(b)
