"""Everything that stands, hangs or lies in the hall. Each thing a player might open, move, take or look at is its own named
object, modelled round its own base point or hinge, so a game can move it, swap it or leave it out."""
import math
import os
import numpy as np
from opera_stage import kit, props as OP
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, around, ball, extrude, join, rbox, revolve, scatter, sheet, spiral, tube
from . import artwork, drapery, papercraft, touch
from .hall import TIERS, XF, apron, on_loose, poses, relief, roof_z

PI = math.pi
rng = np.random.default_rng(77)
LIGHTS = []                                                        # name, x, y, z, watts, radius, collection
C = kit.collection


def put(b, coll, loc=(0, 0, 0), rot=(0, 0, 0), angle=48.0, pivot=None, parent=None, shown=None):
    """Build an object. pivot: the point of the model it hinges or hangs from, which becomes its origin (loc still says where the model's own zero lies).
    parent: it goes wherever that object goes. shown: the state in which it is there, such as 'broken' (or two, 'shut broken'); second states start hidden."""
    from mathutils import Euler, Matrix, Vector
    if pivot is not None: b.items = [(g.at(T(*(-np.asarray(pivot, float)))), m, r) for g, m, r in b.items]
    ob = b.build(C(coll), angle); M = Matrix.LocRotScale(Vector(loc), Euler(rot), None) @ Matrix.Translation(Vector(pivot or (0, 0, 0)))
    if parent is not None: M = parent.matrix_basis.inverted() @ M; ob.parent = parent
    ob.location, ob.rotation_euler = M.to_translation(), M.to_euler()
    if shown: ob["shown"] = shown; ob.hide_render = any(v in LATER for v in shown.split())
    return ob

LATER = ("broken", "open", "1", "2")                               # second states: hidden until somebody acts

def bent(*p, n=26):
    from scipy.interpolate import CubicSpline
    p = np.array(p, float); return CubicSpline(np.arange(len(p)), p)(np.linspace(0, len(p) - 1, n))

def flame(name, x, y, z, watts, s=1.0, coll="Candles", parent=None, lit=True):
    """A flame is a small bright body plus the lamp that does the lighting; both sit in the same switchable group."""
    b = Builder(name); b.add(revolve([(0, 0.0), (0.0048, 0.006), (0.0062, 0.015), (0.0046, 0.030), (0.0018, 0.045), (0, 0.054)], 12), "flame", S(s)); ob = put(b, coll, (x, y, z), parent=parent, shown="lit"); ob.visible_shadow = False; LIGHTS.append((name + "_light", x, y, z + 0.022 * s, watts, 0.012 * s, coll)); ob.hide_render = not lit; return ob


# ------------------------------------------------------------------ tablets
def tablet(name, cell, h=0.40, w=0.128, body="tablet_body", face="tablet_face", cover=None):
    """神主牌: stepped lotus foot, slab with a gilt inscription, cloud crest. Material slot 'tablet_face' can be swapped for 'tablet_blank'.
    cover: a Builder that receives the front board, which slides up out of its grooves; behind it is the pale inner slip where the true name and hours are written (内函)."""
    b = Builder(name); y = 0.0; ped = 0.072
    for sx, sy, z, sz, m in ((1.62, 0.100, 0.009, 0.018, body), (1.42, 0.084, 0.025, 0.014, "gilt"), (1.30, 0.070, 0.040, 0.018, body), (1.44, 0.082, 0.054, 0.012, "gilt"), (1.54, 0.090, 0.066, 0.012, body)): b.add(rbox(w * sx, sy, sz, 0.004, 2), m, T(0, y, z))
    hb = h - ped - 0.045; u0, v0 = (cell % 16) / 16, 1 - (cell // 16 + 1) / 4
    g = sheet(lambda U, V: ((U - 0.5) * (w - 0.012), 0 * U - 0.0126, ped + 0.004 + V * (hb - 0.008)), 1, 1); g.uv = np.stack([u0 + g.uv[:, 0] / 16, v0 + g.uv[:, 1] / 4], 1); (cover or b).add(g, face)
    if cover: cover.add(rbox(w - 0.008, 0.007, hb - 0.002, 0.002, 1, "z"), body, T(0, -0.0088, ped + 0.001 + hb / 2)); b.add(rbox(w, 0.016, hb + 0.01, 0.004, 2, "z"), body, T(0, 0.004, ped + hb / 2)); b.add(sheet(lambda U, V: ((U - 0.5) * (w - 0.040), 0 * U - 0.0046, ped + 0.014 + V * (hb - 0.030)), 1, 1), "name_slip")
    else: b.add(rbox(w, 0.024, hb + 0.01, 0.004, 2, "z"), body, T(0, 0, ped + hb / 2))
    k = w / 0.112; top = ped + hb; a = np.linspace(0, PI, 15); b.add(extrude([(-w * 0.56, 0.0)] + [(w * 0.56 * math.cos(t), 0.010 + 0.040 * math.sin(t) ** 0.8) for t in a[::-1]] + [(w * 0.56, 0.0)], 0.026, 0.003), body, T(0, 0, top)); b.add(relief("tablet_crest", 1, True), "gilt", T(0, -0.013, top + 0.021) @ S(k * 0.98, 1.2, 0.85)); [b.add(rbox(0.008, 0.028, hb, 0.003), "gilt", T(sx * (w / 2 + 0.001), 0, ped + hb / 2)) for sx in (-1, 1)]
    return b

COUNT = (7, 12, 13, 12, 10); GAP = (2, 8); FACING_AWAY = (1, 9); COVERED = (0, 1); BLANK = (3, 8)      # step 1 holds seven large tablets with empty fronts for names written in play

def tablets(out):
    k = 0; bodies = ("tablet_body", "lacquer_black", "tablet_body", "frame")
    for t, n in enumerate(COUNT):
        z, y = TIERS[t]; xs = np.linspace(-1.60, 1.60, n) if t < 4 else np.r_[np.linspace(-1.60, -0.44, 5), np.linspace(0.44, 1.60, 5)]; h = (0.47, 0.40, 0.41, 0.42, 0.44)[t]; w = 0.215 if t == 0 else 0.128; xs = xs * 0.93 if t == 0 else xs
        for i, x in enumerate(xs):
            k += 1
            if (t, i) == GAP: continue                             # one ancestor is missing
            hh = h * rng.uniform(0.95, 1.05); loc = (x + rng.normal(0, 0.006), y + 0.045 + rng.normal(0, 0.006), z); empty = t == 0 or (t, i) == BLANK; face = "tablet_blank" if empty else "tablet_face"
            front = Builder(f"name_tablet_{i + 1}_front") if t == 0 else None; wood = bodies[int(rng.integers(4))]; turn = (0, 0, PI + 0.12 if (t, i) == FACING_AWAY else rng.normal(0, 0.045)); ob = put(tablet(f"name_tablet_{i + 1}" if t == 0 else f"tablet_{t + 1}_{i + 1:02d}", 63 if empty else k - 1, hh, w, wood, face, front), "Tablets", loc, turn, shown="whole" if front else None)
            if front: f = put(front, "Tablets", loc, turn, parent=ob, shown="whole"); touch.snap(tablet(f"name_tablet_{i + 1}_pieces", 63, hh, w, wood, face), "Tablets", loc, turn, 0.20 + 0.012 * (i % 3), T({0: 0.19, 6: -0.19}.get(i, 0.02 * (-1) ** i), -0.255, -0.126) @ Rz(0.10 * (-1) ** i) @ Rx(-0.56) @ Ry(-0.12) @ T(0, 0, -0.20 - 0.012 * (i % 3)), seed=i); poses(f, shut=((0, 0, 0), (0, 0, 0)), open=((0.004, -0.0165, 0.62 * hh), (0, 0.03, 0)))
            if (t, i) == COVERED:                                  # red cloth: the tablet of someone who is still alive
                g = drapery.fall("red_cloth_long", 0.62, 0.98, 48, 72, (0.0, 0.0, hh + 0.04), [rbox(w * 1.16, 0.060, hh, 0.012, 2).at(T(0, 0, hh / 2)), rbox(w * 1.64, 0.112, 0.074, 0.010, 2).at(T(0, 0, 0.037)), rbox(1.2, 0.60, 0.02, 0.004).at(T(0, 0, -0.012))], 80, bend=0.10, gap=0.004); b = Builder("tablet_red_cloth"); b.add(g, "red_cloth"); put(b, "Tablets", loc, (0, 0, 0.05), 180, shown="shut"); g = drapery.heap("red_cloth_heap", 0.98, 0.62, 0.36, 7); b = Builder("tablet_red_cloth_off"); b.add(g, "red_cloth"); put(b, "Tablets", (-1.88, 5.98, 0.0), (0, 0, 1.9), 180, shown="open")
    b = Builder("tablet_founder"); w, h = 0.235, 0.62               # the first ancestor, on the top step
    for sx, sy, z, sz, m in ((1.9, 0.17, 0.014, 0.028, "lacquer_black"), (1.7, 0.15, 0.040, 0.024, "gilt"), (1.55, 0.13, 0.068, 0.032, "lacquer_black"), (1.72, 0.15, 0.094, 0.020, "gilt"), (1.8, 0.16, 0.114, 0.020, "lacquer_black")): b.add(rbox(w * sx, sy, sz, 0.006, 2), m, T(0, 0, z))
    b.add(rbox(w + 0.05, 0.036, h, 0.006, 2, "z"), "lacquer_black", T(0, 0, 0.12 + h / 2)); b.add(sheet(lambda U, V: ((U - 0.5) * w, 0 * U - 0.0186, 0.135 + V * (h - 0.03)), 1, 1), "founder"); side = relief("side", 2)
    for sx in (-1, 1): b.add(side, "gilt", T(sx * (w / 2 + 0.045), -0.004, 0.12 + h / 2) @ S(0.30, 0.9, h / 2.1))
    b.add(relief("crest", 1), "gilt", T(0, -0.010, 0.12 + h + 0.045) @ S(0.98, 1.3, 1.0)); put(b, "Tablets", (0, TIERS[4][1] + 0.05, TIERS[4][0]))


# ------------------------------------------------------------------ altar
def altar_table():
    """翘头案: long altar table with turned-up ends, carved apron and panel legs."""
    b = Builder("altar_table"); W, D, H = 3.05, 0.46, 1.02; M = "altar_wood"; b.add(rbox(W, D, 0.055, 0.010, 2, "x"), "altar_table_top", T(0, 0, H - 0.028))
    for sx in (-1, 1):
        a = np.linspace(0, 1, 12); low = [(q * 0.15, 0.085 * q ** 2.2) for q in a]; up = [(q * 0.14, 0.055 + 0.080 * q ** 1.8) for q in a]; b.add(extrude(low + [(0.170, 0.105), (0.160, 0.140)] + up[::-1], D, 0.006, "y").at(S(sx, 1, 1)), M, T(sx * (W / 2 - 0.004), 0, H - 0.055)); X = sx * 1.24
        for y in (-1, 1): b.add(rbox(0.075, 0.075, H - 0.055, 0.012, 2), M, T(X, y * (D / 2 - 0.06), (H - 0.055) / 2))
        b.add(rbox(0.030, D - 0.19, H - 0.32, 0.006, 1, "z"), M, T(X, 0, H / 2 + 0.02)); b.add(rbox(0.11, D + 0.02, 0.075, 0.016, 2), M, T(X, 0, 0.0375)); b.add(rbox(0.034, D - 0.19, 0.05, 0.006), M, T(X, 0, 0.20))
    for f in (-1, 1): b.add(rbox(W - 0.46, 0.022, 0.030, 0.006), M, T(0, f * (D / 2 - 0.055), H - 0.245)); b.add(rbox(W - 0.46, 0.022, 0.030, 0.006), M, T(0, f * (D / 2 - 0.055), H - 0.070))
    [b.add(g, M, T(0, -(D / 2 - 0.055), H - 0.083)) for g in apron("altar_apron", W - 0.52, 0.17)]; put(b, "Altar", (0, 5.84, 0.0))

def censer():
    """铜香炉: bronze tripod with bridge handles and beast-mask bosses, heaped with ash. One of the six weapons of 子夜深宅."""
    b = Builder("bronze_censer"); M = "censer_bronze"; r = 0.165; z = 0.105
    b.add(revolve([(0.0, z), (0.08, z + 0.004), (0.135, z + 0.030), (0.163, z + 0.070), (0.166, z + 0.105), (0.150, z + 0.138), (0.136, z + 0.152), (0.138, z + 0.166), (0.156, z + 0.180), (0.172, z + 0.186), (0.174, z + 0.198), (0.164, z + 0.202), (0.148, z + 0.194), (0.128, z + 0.166), (0.125, z + 0.14)], 64), M)
    for k in range(3):
        a = k * 2 * PI / 3 + PI / 2; P = np.array([(0.118, 0.150), (0.140, 0.115), (0.146, 0.075), (0.134, 0.038), (0.140, 0.010), (0.143, 0.0)]); R = [0.038, 0.034, 0.027, 0.020, 0.023, 0.026]; b.add(tube(np.stack([P[:, 0] * math.cos(a), P[:, 0] * math.sin(a), P[:, 1]], 1), R, 16), M); b.add(ball(0.030, 0.020, 0.026, 14, 8), M, Rz(a), T(0.152, 0, 0.128)); [b.add(ball(0.008, seg=8, rings=5), M, Rz(a), T(0.174, s * 0.012, 0.135)) for s in (-1, 1)]
    for s in (-1, 1): q = bent((s * 0.142, 0, z + 0.160), (s * 0.195, 0, z + 0.170), (s * 0.208, 0, z + 0.225), (s * 0.196, 0, z + 0.290), (s * 0.150, 0, z + 0.296), (s * 0.146, 0, z + 0.240), (s * 0.158, 0, z + 0.196)); b.add(tube(q, 0.0135, 12, squash=1.5), M)
    n = 40
    for k in range(n): a = 2 * PI * k / n; b.add(ball(0.0068, seg=8, rings=5), M, T(0.1665 * math.cos(a), 0.1665 * math.sin(a), z + 0.120), rnd=0.5)
    for k in range(8): a = 2 * PI * k / 8 + PI / 8; b.add(tube(spiral(0, 0, 0.024, 0.004, 0, 1.6, 22), 0.0036, 6), M, Rz(a), T(0.1675, 0, z + 0.085), Rz(PI / 2), Rx(0.0), rnd=0.5)
    b.add(sheet(lambda U, V: (0.146 * U * np.cos(V * 2 * PI), 0.146 * U * np.sin(V * 2 * PI), z + 0.172 + 0.020 * (1 - U ** 2) + 0.004 * np.sin(U * 13 + 3 * np.cos(V * 2 * PI)) ), 14, 40), "ash"); put(b, "Altar", (0, 5.80, 1.02), (0, 0, 0.06))
    b = Builder("incense_stubs"); r = np.random.default_rng(4)
    for k in range(3):
        c = Builder(f"incense_stick_{k + 1}"); L = 0.24 - 0.02 * k; at, lean = (0.034 * (k - 1), 5.80, 1.315), (0, 0.05 * (k - 1), 0); c.add(tube([(0, 0, -0.05), (0, 0, 0.10)], 0.0016, 6), "incense_stick"); c.add(tube([(0, 0, 0.02), (0, 0, L)], 0.0030, 7), "straw"); c.add(revolve([(0.0031, 0), (0.0026, 0.004), (0, 0.006)], 8), "ash", T(0, 0, L - 0.001)); ob = put(c, "Altar", at, lean, shown="whole"); c.name += "_pieces"; touch.snap(c, "Altar", at, lean, 0.075, T(0.03 * (k - 1), -0.045 + 0.02 * k, 0.012) @ Rz(0.5 * k) @ Ry(PI / 2) @ T(0, 0, -0.15), "straw", splinters=0, jag=0.001)
        e = Builder(f"incense_stick_{k + 1}_ember"); e.add(ball(0.0036, 0.0036, 0.006, 8, 5), "ember", T(0, 0, L + 0.003)); put(e, "Altar", at, lean, parent=ob, shown="lit whole")
    for _ in range(26): a = r.uniform(0, 6.28); q = 0.12 * math.sqrt(r.random()); b.add(tube([(0, 0, -0.03), (0, 0, r.uniform(0.012, 0.06))], 0.0015, 5), "incense_stick", T(q * math.cos(a), q * math.sin(a), 0), Rx(r.normal(0, 0.25)), Ry(r.normal(0, 0.25)))
    put(b, "Altar", (0, 5.80, 1.02 + 0.105 + 0.190))

def candles():
    """A tall pair of white candles on pewter pricket sticks. The left one burns; the right one has guttered and gone out."""
    for sx, tag, h, lit in ((-1, "left", 0.36, True), (1, "right", 0.25, True)):
        x, y, z = sx * 0.66, 5.80, 1.02; b = Builder(f"candlestick_{tag}"); b.add(revolve([(0, 0), (0.088, 0), (0.090, 0.010), (0.070, 0.022), (0.044, 0.040), (0.026, 0.064), (0.020, 0.090), (0.034, 0.108), (0.040, 0.122), (0.030, 0.138), (0.018, 0.156), (0.016, 0.215), (0.028, 0.232), (0.032, 0.246), (0.024, 0.262), (0.018, 0.282), (0.030, 0.300), (0.066, 0.312), (0.074, 0.322), (0.074, 0.328), (0.050, 0.322), (0.0, 0.318)], 44), "pewter"); put(b, "Altar", (x, y, z))
        c = Builder(f"candle_{tag}"); r = np.random.default_rng(5 + sx); q = 0.024; c.add(revolve([(q * 1.05, 0), (q * 1.02, 0.02), (q, h * 0.5), (q * 0.99, h - 0.012), (q * 0.90, h - 0.002), (q * 0.72, h - 0.004), (q * 0.45, h - 0.014), (0, h - 0.016)], 30, wob=lambda t: 1 + 0.03 * np.sin(3 * t + 1) + 0.02 * np.sin(7 * t)), "wax")
        for k in range(11): a = r.uniform(0, 6.28); L = r.uniform(0.04, 0.9 * h); t = np.linspace(0, 1, 9); e = q * 1.02; c.add(tube(np.stack([(e + 0.001) * np.cos(a + 0.10 * np.sin(t * 3)), (e + 0.001) * np.sin(a + 0.10 * np.sin(t * 3)), h - 0.006 - L * t], 1), 0.0042 * (0.7 + 0.5 * t ** 2) * r.uniform(0.8, 1.3), 8), "wax"); c.add(ball(0.0068, 0.0062, 0.010, 10, 7), "wax", T((e + 0.001) * math.cos(a + 0.01), (e + 0.001) * math.sin(a + 0.01), h - 0.008 - L))
        c.add(revolve([(0, 0), (0.052, 0), (0.049, 0.007), (0.030, 0.016), (0, 0.020)], 30, wob=lambda t: 1 + 0.10 * np.sin(4 * t) + 0.07 * np.sin(9 * t + 1)), "wax"); c.add(tube([(0, 0, h - 0.018), (0.001, 0, h), (0.003, 0.001, h + 0.010)], 0.0016, 6), "wick"); ob = put(c, "Altar", (x, y, z + 0.320), shown="whole"); c.name += "_pieces"; touch.snap(c, "Altar", (x, y, z + 0.320), (0, 0, 0), 0.075, T(sx * 0.02, -0.165, -0.320 + 0.031) @ Rz(0.25 * sx) @ Ry(PI / 2) @ T(0, 0, -(h + 0.075) / 2), "wax", splinters=4, jag=0.003); flame(f"candle_flame_{tag}", x + 0.002, y, z + 0.320 + h + 0.006, 20, 1.35, parent=ob)["shown"] = "lit whole"

def altar_dressing():
    for sx, tag in ((-1, "left"), (1, "right")):                   # vases with dead branches
        P0 = [(0, 0), (0.052, 0), (0.055, 0.012), (0.060, 0.03), (0.088, 0.12), (0.094, 0.17), (0.080, 0.22), (0.045, 0.262), (0.036, 0.30), (0.038, 0.33), (0.054, 0.352)]; at = (sx * 1.10, 5.86, 1.02); b = Builder(f"vase_{tag}"); b.add(revolve(P0 + [(0.050, 0.353), (0.034, 0.33), (0.031, 0.29), (0.040, 0.262), (0.074, 0.22), (0.088, 0.17), (0.082, 0.12), (0.054, 0.03), (0, 0.02)], 48), "bluewhite"); put(b, "Altar", at, shown="whole"); b = Builder(f"vase_{tag}_pieces"); [b.add(g, m, rnd=0.5) for g, m in touch.shards(P0, "bluewhite", 72, 9, 41 + sx, (0.19, 0.115), 0.0055, 0.10, shift=0.135 * sx)]; put(b, "Altar", at, shown="broken"); b = Builder(f"vase_{tag}_branches"); r = np.random.default_rng(20 + sx)
        for k in range(6):
            a = r.uniform(0, 6.28); P = [np.array([0.0, 0, 0.29])]; d = np.array([0.22 * math.cos(a), 0.14 * math.sin(a), 1.0])
            for q in range(7): d = d + r.normal(0, 0.16, 3) + np.array([0.05 * math.cos(a), 0.03 * math.sin(a), -0.05]); P.append(P[-1] + 0.062 * d / np.linalg.norm(d)); q > 1 and b.add(tube([P[-1], P[-1] + r.normal(0, 0.035, 3) + [0, 0, 0.03], P[-1] + r.normal(0, 0.05, 3) + [0, 0, 0.07]], [0.0022, 0.0016, 0.0008], 5), "char")
            b.add(tube(P, np.linspace(0.0042, 0.0016, len(P)), 6), "char")
        a = r.uniform(0, 3); ob = put(b, "Altar", at, (0, 0, a), pivot=(0, 0, 0.02)); poses(ob, whole=(ob.location, ob.rotation_euler), broken=((sx * 0.98, 5.77, 1.040), (0, sx * (PI / 2 - 0.17), a)))
    for k, x in enumerate((-0.40, -0.27, 0.27, 0.40)):              # small oil lamps
        b = Builder(f"oil_lamp_{k + 1}"); b.add(revolve([(0, 0), (0.026, 0), (0.028, 0.006), (0.014, 0.016), (0.012, 0.030), (0.030, 0.040), (0.040, 0.054), (0.041, 0.060), (0.036, 0.056), (0.0, 0.046)], 28), "brass"); b.add(revolve([(0, 0.0535), (0.0355, 0.0535)], 28), "oil"); b.add(tube([(0.006, 0, 0.052), (0.024, 0, 0.056), (0.034, 0, 0.064)], 0.0018, 6), "wick"); y = 5.70 + 0.012 * (k % 2); ob = put(b, "Altar", (x, y, 1.02), (0, 0, -PI / 2)); flame(f"oil_flame_{k + 1}", x, y - 0.033, 1.02 + 0.062, 3.2, 0.62, parent=ob)

    LIGHTS.append(("shrine_glow", 0.0, 6.56, 2.55, 16, 0.10, "Candles"))      # the flames below, thrown back by the gilt valance

def offering_table():
    b = Builder("offering_table"); W, D, H = 1.16, 0.86, 0.82; M = "altar_wood"; b.add(rbox(W, D, 0.045, 0.012, 2, "x"), "offering_table_top", T(0, 0, H - 0.0225)); b.add(around(W / 2 - 0.05, D / 2 - 0.05, [(0, 0), (-0.012, 0.012), (-0.012, 0.045), (0.0, 0.055)], 2), M, T(0, 0, H - 0.10))
    for sx in (-1, 1):
        for sy in (-1, 1): x, y = sx * (W / 2 - 0.085), sy * (D / 2 - 0.085); b.add(tube([(x, y, H - 0.10), (x, y, 0.20), (x - sx * 0.004, y - sy * 0.004, 0.08), (x + sx * 0.012, y + sy * 0.012, 0.0)], [0.036, 0.032, 0.029, 0.037], 4), M)
    for turn, name, w, d in ((0, "table_apron", W, D), (PI, "table_apron", W, D), (PI / 2, "table_apron_side", D, W), (-PI / 2, "table_apron_side", D, W)): [b.add(g, M, Rz(turn) @ T(0, -(d / 2 - 0.070), H - 0.098)) for g in apron(name, w - 0.20, 0.16)]
    X, Y = 0.0, 5.05; put(b, "Altar", (X, Y, 0)); r = np.random.default_rng(15)
    P0 = [(0, 0), (0.030, 0), (0.030, 0.010), (0.050, 0.028), (0.070, 0.060), (0.074, 0.070)]; at = (X, Y - 0.10, H); grains = lambda n_, spread, z0, rise: join([ball(0.0034, 0.0034, 0.0062, 6, 4).at(T(spread * math.sqrt(q) * math.cos(a), spread * math.sqrt(q) * math.sin(a), z0 + rise * (1 - q)), Rx(c), Ry(d)) for q, a, c, d in zip(r.random(n_), r.uniform(0, 6.28, n_), r.uniform(-1.6, 1.6, n_), r.uniform(-1.6, 1.6, n_))])
    b = Builder("rice_bowl_pieces"); [b.add(g, m, rnd=0.5) for g, m in touch.shards(P0, "bluewhite", 60, 7, 5, (0.105, 0.085), 0.0035, 0.16)]; b.add(grains(560, 0.085, 0.004, 0.036), "rice"); b.add(revolve([(0.078, 0.0), (0.060, 0.016), (0.02, 0.033), (0, 0.035)], 24, wob=lambda t: 1 + 0.12 * np.sin(3 * t + 1)), "rice"); put(b, "Altar", at, (0, 0, 0.3), shown="broken"); r = np.random.default_rng(15)
    b = Builder("rice_bowl"); b.add(revolve(P0 + [(0.071, 0.070), (0.046, 0.032), (0, 0.02)], 40), "bluewhite"); b.add(join([ball(0.0034, 0.0034, 0.0062, 6, 4).at(T(0.066 * math.sqrt(q) * math.cos(a), 0.066 * math.sqrt(q) * math.sin(a), 0.066 + 0.036 * (1 - q)), Rx(c), Ry(d)) for q, a, c, d in zip(r.random(620), r.uniform(0, 6.28, 620), r.uniform(-1.6, 1.6, 620), r.uniform(-1.6, 1.6, 620))]), "rice"); b.add(revolve([(0.068, 0.060), (0.05, 0.082), (0, 0.098)], 24), "rice")
    put(b, "Altar", at, (0, 0, 0.3), shown="whole")
    for k, s_ in enumerate((-1, 1)): b = Builder(f"chopstick_{k + 1}"); b.add(tube([(0, 0, 0), (0, 0, 0.215)], [0.0030, 0.0040], 8), "lacquer_black"); q = ((X + s_ * 0.006, Y - 0.10, H + 0.05), (-0.018, 0.02 * s_ + 0.018, 0)); ob = put(b, "Altar", *q); poses(ob, whole=q, broken=((X - 0.10 + 0.01 * k, Y + 0.11 + 0.03 * k, H + 0.0045), (PI / 2, 0, 1.25 + 0.27 * k)))   # standing in rice: food for the dead
    for tag, x, fruit, R, n in (("buns", -0.33, "bun", 0.034, (6, 3, 1)), ("oranges", 0.33, "orange", 0.034, (5, 3, 1))):
        b = Builder(f"dish_{tag}"); b.add(revolve([(0, 0), (0.048, 0), (0.050, 0.022), (0.036, 0.030), (0.040, 0.040), (0.096, 0.056), (0.114, 0.070), (0.111, 0.072), (0.09, 0.062), (0, 0.054)], 44), "celadon"); z = 0.086; put(b, "Altar", (X + x, Y + 0.06, H)); b = Builder(f"{fruit}_1"); b.add(revolve([(0, -0.026), (0.022, -0.0258), (0.0275, -0.0235)] + [(0.035 * math.cos(t) ** 0.92, -0.006 + (0.036 if t > 0 else 0.022) * math.sin(t)) for t in np.linspace(-0.78, PI / 2 - 0.001, 15)], 32) if fruit == "bun" else ball(R, R, R * 0.90, 22, 14), fruit); b.add(*((ball(0.0055, 0.0055, 0.002, 10, 5), "wax_red", T(0, 0, 0.030)) if fruit == "bun" else (revolve([(0.0042, 0.0), (0.0030, 0.0022), (0, 0.0026)], 5), "char", T(0, 0, R * 0.90 - 0.0012)))); one = None; count = 0
        for q, m in enumerate(n):
            for k in range(m):
                a = 2 * PI * k / max(m, 1) + q; rr = 0.0 if m == 1 else R / math.sin(PI / m) * 1.01; at, turn = (X + x + rr * math.cos(a), Y + 0.06 + rr * math.sin(a), H + z), ((0, 0) if fruit == "bun" else tuple(r.normal(0, 0.5, 2))) + (r.uniform(0, 6),); count += 1
                if one is None: one = put(b, "Altar", at, turn)
                else: ob = kit.place(f"{fruit}_{count}", one.data, np.eye(4), C("Altar")); ob.location, ob.rotation_euler = at, turn
            z += R * 1.45
    P0 = [(0, 0), (0.015, 0), (0.016, 0.006), (0.024, 0.018), (0.029, 0.038)]
    for k in range(3):                                             # the third cup has fallen over and is empty
        at, turn = ((X + (k - 1) * 0.105, Y - 0.30, H), (0, 0, k)) if k != 2 else ((X + 0.135, Y - 0.27, H + 0.0285), (PI / 2 + 0.05, 0, 0.7)); b = Builder(f"wine_cup_{k + 1}"); b.add(revolve(P0 + [(0.0275, 0.038), (0.022, 0.019), (0, 0.010)], 28), "bluewhite"); k != 2 and b.add(revolve([(0, 0.030), (0.0262, 0.030)], 28), "oil"); put(b, "Altar", at, turn, shown="whole")
        b = Builder(f"wine_cup_{k + 1}_pieces"); [b.add(g, m, rnd=0.5) for g, m in touch.shards(P0, "bluewhite", 48, 5, 60 + k, (0.042, 0.036), 0.0022, 0.14)]; a = np.linspace(0, 2 * PI, 41); k != 2 and b.add(revolve([(0, 0.0012), (0.048, 0.0010), (0.054, 0.0002)], 40, wob=lambda t: 1 + 0.22 * np.sin(2 * t + k) + 0.10 * np.sin(5 * t)), "oil"); put(b, "Altar", (at[0], at[1], H), (0, 0, k), shown="broken")
    b = Builder("spirit_money_stack")
    for k in range(26): b.add(rbox(0.135, 0.135, 0.0022, 0.0006), "straw", T(r.normal(0, 0.003), r.normal(0, 0.003), 0.0012 + 0.0025 * k), Rz(r.normal(0, 0.035)))
    g = sheet(lambda U, V: ((U - 0.5) * 0.132, (V - 0.5) * 0.132, 0.0665 + 0.010 * np.clip(U - 0.7, 0, 1) ** 1.5 * 6), 12, 4); b.add(g, "spirit_money", Rz(0.05)); put(b, "Altar", (X + 0.43, Y - 0.24, H), (0, 0, 0.25))


# ------------------------------------------------------------------ hall furniture
def braid(P, up, r, width=0.0105, rise=0.0042, lay=0.056, leaf=0.13, steps=7, flat=0.62):
    """Three-strand plait of rush along the line P. Every strand is made of overlapping leaves, so each leaf has its own shade."""
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = int(L[-1] / lay * steps); q = np.linspace(0, L[-1], n); C = np.stack([np.interp(q, L, P[:, k]) for k in range(3)], 1); tn = np.gradient(C, axis=0); tn /= np.linalg.norm(tn, axis=1, keepdims=True)
    U = np.broadcast_to(np.asarray(up, float), C.shape); U = U - tn * (U * tn).sum(1, keepdims=True); U = U / np.linalg.norm(U, axis=1, keepdims=True); B = np.cross(tn, U); out = []; per = max(4, int(leaf / lay * steps))
    for k in range(3):
        a = q / lay * 2 * PI + k * 2 * PI / 3; S_ = C + B * (width * np.sin(a) + r.normal(0, 0.0006, n))[:, None] + U * (rise * np.sin(2 * a) + r.normal(0, 0.0004, n))[:, None]; i = int(r.integers(0, per))
        for j in range(i - per, n - 2, per):
            seg = S_[max(j, 0):j + per + 2]; m = len(seg)
            if m > 3: out.append(tube(seg, 0.0084 * r.uniform(0.86, 1.1) * np.interp(np.linspace(0, 1, m), [0, 0.12, 0.85, 1], [0.8, 1, 1, 0.55]), 5, caps=False, squash=flat, up=U[max(j, 0)]))
    return out

def cushions():
    """蒲团: kneeling cushions of plaited rush. Knees have pressed two hollows into them, and leaves have come loose round the rim."""
    r = np.random.default_rng(12); b = Builder("cushion_1"); R = 0.262; dent = lambda v: np.stack([v[:, 0], v[:, 1], v[:, 2] * (1 - 0.26 * sum(np.exp(-((v[:, 0] - s * 0.085) ** 2 + (v[:, 1] + 0.02) ** 2) / 0.0052) for s in (-1, 1)) - 0.05 * np.sin(v[:, 0] * 14 + v[:, 1] * 9))], 1)
    turns = 7.7; t = np.linspace(0, 1, 1400); an = np.sqrt(t) * turns * 2 * PI; q = 0.012 + (R - 0.026) * np.sqrt(t); lay = np.stack([q * np.cos(an), q * np.sin(an), 0.0665 - 0.010 * (q / R) ** 6], 1); [b.add(g.warp(dent), "rush") for g in braid(lay, (0, 0, 1), r)]
    for z, k in ((0.014, 0.985), (0.034, 1.0), (0.055, 0.972)): u = np.linspace(0, 2 * PI, 200) + z * 40; P = np.stack([R * k * np.cos(u), R * k * np.sin(u), 0 * u + z + 0.002 * np.sin(u * 3 + z * 90)], 1); [b.add(g.warp(dent), "rush") for g in braid(P, (0, 0, 1), r, 0.0045, 0.0085, flat=0.85)]
    b.add(revolve([(0, 0.003), (R - 0.014, 0.003), (R - 0.006, 0.030), (R - 0.014, 0.052), (0, 0.055)], 40).warp(dent), "rush_dark")
    for _ in range(46): a = r.uniform(0, 2 * PI); L = r.uniform(0.02, 0.10); d = a + r.normal(0, 0.9); p = np.array([R * 0.99 * math.cos(a), R * 0.99 * math.sin(a), r.uniform(0.008, 0.062)]); e = p + [L * math.cos(d), L * math.sin(d), r.uniform(-0.3, 0.25) * L]; e[2] = max(e[2], 0.004); b.add(tube(bent(p, (p + e) / 2 + [0, 0, 0.012], e, n=5), [0.0016, 0.0015, 0.0013, 0.0010, 0.0005], 4, caps=False, squash=0.4), "rush")
    ob = put(b, "Hall furniture", (-0.88, 3.42, 0.0), (0, 0, 0.2)); all_ = [ob] + [kit.place(f"cushion_{k}", ob.data, T(x, y, 0) @ Rz(a), C("Hall furniture")) for k, x, y, a in ((2, 0.0, 3.38, 1.1), (3, 1.05, 3.54, 2.3))]
    for ob, x, y, a in zip(all_, (-1.02, 0.22, 1.42), (2.86, 2.62, 3.02), (0.9, 2.2, 3.3)): poses(ob, **{"0": (ob.location, ob.rotation_euler), "1": ((x, y, 0), (0, 0, a))})      # kicked aside: the middle one lies on a loose tile

def coffin():
    """An empty coffin kept ready in the side bay (寿材). Body, lid and trestles are separate; the lid is pushed back to show that nothing is inside."""
    L = 2.25; X, Y, Z = 3.85, 4.60, 0.44; n = 34; b = Builder("coffin")
    A = lambda v: 0.395 - 0.085 * v; Hh = lambda v: 0.66 - 0.13 * v + 0.05 * np.abs(2 * v - 1) ** 5
    def ring(inset, floor):                                         # section from the left rim, down, across, up to the right rim
        def f(U, V):
            a = A(V) - inset; h = Hh(V); s = np.abs(2 * U - 1); side = np.clip((s - 0.38) / 0.62, 0, 1); x = np.sign(U - 0.5) * a * np.where(side > 0, 0.80 + 0.20 * np.sin(np.clip(side, 0, 1) * PI * 0.62) / math.sin(PI * 0.62) * 1.0 + 0.045 * np.sin(side * PI), s / 0.38 * 0.80); z = floor + (h - floor) * np.where(side > 0, side ** 1.05, 0); return x, (V - 0.5) * L, z
        return f
    o = sheet(ring(0.0, 0.0), 2 * n, 40); o.pc = o.v[:, [0, 2, 1]]; i = sheet(ring(0.062, 0.075), 2 * n, 40); i.pc = i.v[:, [0, 2, 1]]; i.q = i.q[:, ::-1]; b.add(o, "coffin", rnd=0.3); b.add(i, "plank", rnd=0.6)
    for k, U in ((0, 0.0), (1, 1.0)): v = np.linspace(0, 1, 41); p = [np.stack(np.broadcast_arrays(*ring(q, f)(np.full(41, U), v)), 1) for q, f in ((0.0, 0.0), (0.062, 0.075))]; g = Geo(np.vstack(p), [(j, j + 1, j + 42, j + 41) for j in range(40)]); g.q = g.q[:, ::-1] if k == 0 else g.q; b.add(g, "coffin_red", rnd=0.2)
    hd = relief("coffin_head", 2, False)
    for v, sg in ((0.035, -1), (0.965, 1)):
        u = np.linspace(0, 1, 2 * n + 1); x, _, z = ring(0.02, 0.012)(u, np.full(2 * n + 1, v)); pts = np.stack([x, z], 1)[::-1]; b.add(extrude(pts, 0.05, 0.004, "x"), "coffin_red", T(0, (v - 0.5) * L, 0), rnd=0.4)
        if sg < 0: b.add(hd, "gilt", T(0, (v - 0.5) * L - 0.026, 0.35) @ S(0.92, 1, 0.88))
        else: b.add(hd, "gilt_dark", T(0, (v - 0.5) * L + 0.026, 0.28) @ Rz(PI) @ S(0.72, 1, 0.70))
    put(b, "Coffin", (X, Y, Z), (0, 0, 0.0), 40)
    d = Builder("coffin_lid"); LL = L + 0.20; up = lambda V: 0.085 * np.abs(2 * V - 1) ** 4; w = lambda V: A(np.clip(V, 0, 1)) + 0.055
    def top(U, V): t = (U - 0.5) * 2; return w(V) * np.sin(t * 1.30) / math.sin(1.30), (V - 0.5) * LL, 0.055 + 0.155 * (np.cos(t * 1.30) - math.cos(1.30)) / (1 - math.cos(1.30)) + up(V)
    def under(U, V): return (U - 0.5) * 2 * w(V), (V - 0.5) * LL, up(V)
    e = lambda U, V: (np.where(U < 0.5, -1, 1) * w(V), (V - 0.5) * LL, 0)
    g = sheet(top, 36, 40); g.pc = g.v[:, [0, 2, 1]]; d.add(g, "coffin", rnd=0.3); g = sheet(under, 4, 40); g.q = g.q[:, ::-1]; g.pc = g.v[:, [0, 2, 1]]; d.add(g, "plank", rnd=0.7)
    for sx in (-1, 1): g = sheet(lambda U, V: (sx * w(V), (V - 0.5) * LL, up(V) + 0.055 * U), 1, 40); g.q = g.q[:, ::-1] if sx < 0 else g.q; g.pc = g.v[:, [0, 2, 1]]; d.add(g, "coffin", rnd=0.3)
    for V_, sg in ((0.0, -1), (1.0, 1)): u = np.linspace(0, 1, 37); x, y, z = np.broadcast_arrays(*top(u, np.full(37, V_))); base = up(V_); v = [(p, y[0], q) for p, q in zip(x, z)] + [(x[-1], y[0], base), (x[0], y[0], base)]; g = Geo(v, g=[list(range(39)) if sg > 0 else list(range(39))[::-1]]); d.add(g, "coffin_red", rnd=0.4)
    lid = put(d, "Coffin", (X + 0.06, Y + 0.74, Z + 0.600), (-0.050, 0.0, -0.060), 40); poses(lid, open=(lid.location, lid.rotation_euler), shut=((X, Y, Z + 0.632), (-0.056, 0, 0)))
    for k, y in enumerate((-0.72, 0.72)):
        t = Builder(f"coffin_trestle_{k + 1}"); t.add(rbox(0.98, 0.20, 0.055, 0.010, 2), "plank", T(0, 0, 0.412))
        for sx in (-1, 1): [t.add(kit.beam((sx * 0.38, s * 0.06, 0.39), (sx * 0.45, s * 0.12, 0.0), 0.05), "plank") for s in (-1, 1)]; t.add(rbox(0.035, 0.20, 0.045, 0.006), "plank", T(sx * 0.425, 0, 0.14))
        t.add(rbox(0.82, 0.03, 0.05, 0.006), "plank", T(0, 0, 0.27)); put(t, "Coffin", (X, Y + y, 0.0), (0, 0, 0.02 * (1 - 2 * k)))

def brazier():
    """Iron pan where paper money was burnt; the ash still glows a little."""
    b = Builder("brazier"); b.add(revolve([(0, 0.13), (0.12, 0.13), (0.21, 0.16), (0.255, 0.23), (0.275, 0.262), (0.272, 0.272), (0.250, 0.262), (0.205, 0.182), (0.0, 0.16)], 44, wob=lambda t: 1 + 0.006 * np.sin(5 * t)), "iron"); r = np.random.default_rng(12)
    for k in range(3): a = k * 2 * PI / 3 + 0.5; b.add(tube([(0.17 * math.cos(a), 0.17 * math.sin(a), 0.16), (0.23 * math.cos(a), 0.23 * math.sin(a), 0.07), (0.215 * math.cos(a), 0.215 * math.sin(a), 0.0)], [0.020, 0.015, 0.018], 8), "iron")
    b.add(sheet(lambda U, V: (0.225 * U * np.cos(V * 2 * PI), 0.225 * U * np.sin(V * 2 * PI), 0.205 + 0.028 * (1 - U ** 2) + 0.008 * np.sin(9 * U + 4 * np.sin(V * 6.28)) * np.cos(V * 6.28 * 3)), 16, 48), "ash")
    for _ in range(90):
        a = r.uniform(0, 6.28); q = 0.20 * math.sqrt(r.random()); s = r.uniform(0.014, 0.045); g = sheet(lambda U, V: ((U - 0.5) * s * 2, (V - 0.5) * s * 1.5, 0.010 * np.sin(U * r.uniform(2, 5)) + 0.008 * np.cos(V * 4)), 4, 3); b.add(g, "char" if r.random() < 0.72 else "straw", T(q * math.cos(a), q * math.sin(a), 0.226 + 0.02 * r.random() - 0.05 * q), Rz(r.uniform(0, 6)), Rx(r.normal(0, 0.5)), Ry(r.normal(0, 0.5)))
    for _ in range(26): a = r.uniform(0, 6.28); q = 0.13 * math.sqrt(r.random()); b.add(ball(r.uniform(0.005, 0.012), None, 0.004, 8, 5), "ember", T(q * math.cos(a), q * math.sin(a), 0.231), Rz(a))
    x, y = -1.98, 5.02; hot = Builder("brazier_embers"); [hot.add(g, m, rnd=r) for g, m, r in b.items if m == "ember"]; b.items = [i for i in b.items if i[1] != "ember"]; ob = put(b, "Hall furniture", (x, y, 0)); put(hot, "Candles", (x, y, 0), parent=ob, shown="lit"); LIGHTS.append(("brazier_glow", x, y, 0.29, 2.0, 0.10, "Candles"))

def register_table():
    """族谱: the family register lies open on a small table; one name has been blacked out. The chair has gone over."""
    b = Builder("register_table"); W, D, H = 0.96, 0.52, 0.80; b.add(rbox(W, D, 0.036, 0.010, 2, "x"), "register_table_top", T(0, 0, H - 0.018)); [b.add(rbox(0.05, 0.05, H - 0.036, 0.008, 2), "altar_wood", T(sx * (W / 2 - 0.07), sy * (D / 2 - 0.06), (H - 0.036) / 2)) for sx in (-1, 1) for sy in (-1, 1)]; b.add(rbox(W - 0.18, 0.022, 0.125, 0.005), "altar_wood", T(0, D / 2 - 0.06, H - 0.099)); [b.add(rbox(0.022, D - 0.16, 0.125, 0.005), "altar_wood", T(sx * (W / 2 - 0.07), 0, H - 0.099)) for sx in (-1, 1)]; [b.add(rbox(w_, 0.034, h_, 0.004), "altar_wood", T(0, -(D / 2 - 0.06), z_)) for w_, h_, z_ in ((W - 0.18, 0.016, H - 0.044), (W - 0.18, 0.018, H - 0.153), (0.030, 0.095, H - 0.098))]; b.add(rbox(W - 0.17, D - 0.13, 0.010, 0.002), "plank", T(0, 0, H - 0.160)); [b.add(rbox(0.022, D - 0.16, 0.05, 0.005), "altar_wood", T(sx * (W / 2 - 0.07), 0, 0.16)) for sx in (-1, 1)]; X, Y = -3.02, 3.95; R = PI / 2; put(b, "Hall furniture", (X, Y, 0), (0, 0, R))
    for sx, tag in ((-1, "S"), (1, "N")):                          # a drawer on each side of the middle post; the fronts face the chair
        w, d, h = 0.366, 0.36, 0.088; q = Builder(f"register_drawer_{tag}"); q.add(rbox(w, 0.018, h, 0.003), "altar_wood", T(0, 0, 0)); [q.add(rbox(0.010, d, h - 0.022, 0.002), "plank", T(s_ * (w / 2 - 0.012), d / 2, -0.008)) for s_ in (-1, 1)]; q.add(rbox(w - 0.02, 0.010, h - 0.022, 0.002), "plank", T(0, d - 0.004, -0.008)); q.add(rbox(w - 0.02, d, 0.006, 0.001), "plank", T(0, d / 2, -h / 2 + 0.010))
        q.add(revolve([(0, 0), (0.017, 0), (0.016, 0.002), (0.006, 0.003), (0.005, 0.008), (0, 0.009)], 20).at(Rx(PI / 2)), "brass", T(0, -0.009, 0.006)); a = np.linspace(0, 2 * PI, 25); q.add(tube(np.stack([0.016 * np.cos(a), 0 * a - 0.0165, 0.016 * np.sin(a) - 0.010], 1), 0.0022, 6, caps=False), "brass"); at = lambda out_: tuple((T(X, Y, 0) @ Rz(R) @ np.array([sx * 0.200, -(D / 2 - 0.060) - out_, H - 0.0985, 1.0]))[:3]); ob = put(q, "Hall furniture", at(0.0), (0, 0, R)); poses(ob, shut=(at(0.0), (0, 0, R)), open=(at(0.25), (0, 0, R)))
    b = Builder("family_register_shut"); b.add(rbox(0.245, 0.325, 0.034, 0.003), "straw", T(0, 0, 0.0195)); [b.add(rbox(0.250, 0.330, 0.004, 0.001), "robe_cover", T(0, 0, z_)) for z_ in (0.002, 0.0385)]; b.add(rbox(0.006, 0.330, 0.036, 0.002), "robe_cover", T(-0.123, 0, 0.020)); b.add(rbox(0.050, 0.215, 0.0008, 0.0002), "white_paper", T(-0.075, 0.025, 0.0409)); put(b, "Hall furniture", (X, Y + 0.02, H), (0, 0, R + 0.08), shown="shut").hide_render = True
    g = Builder("family_register"); g.add(rbox(0.50, 0.33, 0.006, 0.002), "robe_cover", T(0, 0, 0.003))
    for s in (-1, 1): g.add(sheet(lambda U, V: (s * 0.240 * U, (V - 0.5) * 0.32, 0.007 + 0.024 * np.sin(np.clip(U * 1.15, 0, 1) * PI) ** 0.7 * (1 - 0.55 * U)), 24, 2) if s > 0 else (lambda q: Geo(q.v, q.q[:, ::-1], uv=q.uv))(sheet(lambda U, V: (-0.240 * U, (V - 0.5) * 0.32, 0.007 + 0.024 * np.sin(np.clip(U * 1.15, 0, 1) * PI) ** 0.7 * (1 - 0.55 * U)), 24, 2)), "ledger")
    for it in g.items[1:]: it[0].uv = np.stack([0.5 + it[0].v[:, 0] / 0.48, it[0].v[:, 1] / 0.32 + 0.5], 1)
    put(g, "Hall furniture", (X, Y + 0.02, H), (0, 0, R + 0.08), shown="open").hide_render = False; b = Builder("candle_stub"); b.add(revolve([(0, 0), (0.05, 0), (0.052, 0.006), (0.02, 0.012), (0.016, 0.02), (0.016, 0.055), (0.010, 0.060), (0, 0.055)], 24), "wax"); b.add(tube([(0, 0, 0.05), (0.002, 0, 0.068)], 0.0014, 5), "wick"); ob = put(b, "Hall furniture", (X + 0.02, Y - 0.36, H)); flame("stub_flame", X + 0.022, Y - 0.36, H + 0.064, 9.0, 0.8, parent=ob, lit=False)
    c = Builder("chair"); OP.armchair(c, np.eye(4), None); q = ((-2.28, 3.52, 0.292), (PI / 2, 0.0, 2.55)); poses(put(c, "Hall furniture", *q), **{"0": q, "1": ((-2.08, 3.93, 0.0), (0, 0, -PI / 2 + 0.12))})

def passage_stool():
    """Somebody stood on this stool to watch the hall through the chipped joint in the boards."""
    b = Builder("passage_stool"); h = 0.58; b.add(rbox(0.40, 0.27, 0.034, 0.007, 2), "elm", T(0, 0, h - 0.017))
    for sx in (-1, 1):
        for sy in (-1, 1): b.add(rbox(0.038, 0.034, h - 0.02, 0.005, 1, "z"), "elm", T(sx * 0.165, sy * 0.105, (h - 0.03) / 2) @ Rx(sy * 0.05) @ Ry(-sx * 0.07))
        b.add(rbox(0.026, 0.21, 0.030, 0.004, 1, "y"), "elm", T(sx * 0.175, 0, 0.20))
    for sy in (-1, 1): b.add(rbox(0.33, 0.024, 0.030, 0.004), "elm", T(0, sy * 0.110, 0.29))
    q = ((0.33, 8.06, 0.0), (0, 0, 0.13)); poses(put(b, "Hall furniture", *q), **{"0": q, "1": ((0.62, 8.42, 0.150), (PI / 2 - 0.05, 0, 1.1))})


def passage_lamp():
    """One oil lamp on a small wall shelf behind the shrine, left burning. It sits close to the wall, clear of the walking path."""
    x, y, z = 0.0, 9.765, 1.36; b = Builder("passage_shelf"); b.add(rbox(0.26, 0.15, 0.022, 0.004), "altar_wood", T(0, -0.075, 0)); b.add(rbox(0.22, 0.018, 0.15, 0.004), "altar_wood", T(0, -0.010, 0.085))
    for s in (-1, 1): b.add(extrude(np.array([(0, 0), (0.115, 0), (0.095, -0.030), (0.045, -0.055), (0.022, -0.105), (0, -0.125)]), 0.018, 0.002, "x"), "altar_wood", T(s * 0.085, 0, -0.011) @ Rz(-PI / 2))
    put(b, "Hall furniture", (x, y, z)); b = Builder("passage_lamp")
    b.add(revolve([(0, 0), (0.030, 0), (0.032, 0.006), (0.014, 0.018), (0.012, 0.045), (0.034, 0.058), (0.048, 0.076), (0.049, 0.083), (0.043, 0.078), (0.0, 0.066)], 28), "brass"); b.add(revolve([(0, 0.0745), (0.042, 0.0745)], 28), "oil"); b.add(tube([(0.0, -0.006, 0.074), (0, -0.028, 0.079), (0, -0.041, 0.088)], 0.0020, 6), "wick")
    ob = put(b, "Hall furniture", (x, y - 0.085, z + 0.011)); flame("passage_flame", x, y - 0.127, z + 0.097, 14.0, 0.75, parent=ob)


def attendants():
    """The heads are set on loosely and turn; hat and spirit banner come off."""
    for tag in papercraft.WHO:
        x, y, a = papercraft.WHO[tag]["at"]; made = touch.loose(papercraft.figure(tag), "Paper attendants", T(x, y, 0) @ Rz(a), 40); head = made[f"paper_{tag}_head"]; poses(head, **{"0": (head.location, (0, 0, 0)), "1": (head.location, (0.05, 0, 0.95 * papercraft.WHO[tag]["side"])), "2": (head.location, (0, 0, PI)), "3": ((-0.30 * papercraft.WHO[tag]["side"], -0.34, 0.118), (0.35, PI / 2 - 0.12, 0.6))})


# ------------------------------------------------------------------ hung things
def boards():
    b = Builder("motto_board"); w, h = 2.45, 0.77; b.add(sheet(lambda U, V: ((U - 0.5) * w, 0 * U - 0.036, (V - 0.5) * h), 1, 1), "motto"); b.add(rbox(w + 0.02, 0.06, h + 0.02, 0.008), "lacquer_black")
    v = relief("valance", 3, False)
    for s in (-1, 1): b.add(rbox(w + 0.22, 0.10, 0.10, 0.024, 3), "gilt", T(0, -0.01, s * (h / 2 + 0.045)), rnd=0.2); b.add(rbox(0.10, 0.10, h + 0.04, 0.024, 3), "gilt", T(s * (w / 2 + 0.045), -0.01, 0), rnd=0.2)
    ob = put(b, "Boards and scrolls", (0, 6.12, 4.02), (0.20, 0, 0), pivot=(1.0, 0.02, h / 2 + 0.02)); poses(ob, **{"0": (ob.location, ob.rotation_euler), "1": (ob.location, (0.10, -0.15, 0.44))})      # one hook has pulled out: it hangs by the other
    b = Builder("board_hangers"); [b.add(tube([(s * 1.0, 6.04, 4.38), (s * 1.0, 6.28, 5.20)], 0.008, 6), "iron") for s in (-1, 1)]; put(b, "Boards and scrolls")
    for s, tag in ((-1, "couplet_l"), (1, "couplet_r")): b = Builder(tag); w, h = 0.27, 2.12; b.add(sheet(lambda U, V: ((U - 0.5) * w, 0 * U - 0.019, (V - 0.5) * h), 1, 1), tag); b.add(rbox(w + 0.03, 0.035, h + 0.03, 0.007, 2, "z"), "lacquer_black"); b.add(tube([(0, 0, h / 2), (0, 0.0, h / 2 + 0.32)], 0.005, 6), "iron"); ob = put(b, "Boards and scrolls", (s * 2.16, 6.20, 2.42), (0, 0, 0.0), pivot=(0, 0, h / 2 + 0.32)); poses(ob, **{"0": (ob.location, (0, 0, 0)), "1": (ob.location, (0, -s * 0.20, 0))})
    for tag, x, y, a, w, tilt in (("portrait_b", -5.43, 5.56, PI / 2, 0.84, 0.0), ("portrait_a", -5.43, 7.06, PI / 2, 0.84, 0.012), ("portrait_c", 5.43, 4.05, -PI / 2, 0.84, -0.045)):
        h = w * 1800 / 1100; warp = lambda U, V: 0.006 * np.sin(V * 9 + x) + 0.004 * np.sin(U * 7); top = (0, 0.01, (h + 0.62) / 2 + 0.20); claws = [(-0.13 + 0.115 * k + 0.02 * (k == 1), 0.30 - 0.05 * k, 0.66 - 0.10 * abs(k - 1), 0.016 + 0.004 * (k == 1), -0.42 + 0.05 * k) for k in range(3)]
        for state in ("whole", "broken"):                          # as painted, and slashed three times across the face
            b = Builder(tag + ("_slashed" if state == "broken" else "")); n = (10, 24) if state == "whole" else (84, 200); cut = (lambda g: g) if state == "whole" else (lambda g: touch.slashed(g, claws))
            b.add(cut(sheet(lambda U, V: ((U - 0.5) * w, -0.010 + warp(U, V), (V - 0.5) * h), *n)), tag); b.add(cut(sheet(lambda U, V: ((U - 0.5) * (w + 0.14), -0.004 + warp(U, V), (V - 0.5) * (h + 0.62) + 0.06), *n)), "scroll_silk"); [b.add(revolve([(0.020, -w / 2 - 0.12), (0.024, -w / 2 - 0.11), (0.024, -w / 2 - 0.075), (0.014, -w / 2 - 0.07), (0.014, w / 2 + 0.07), (0.024, w / 2 + 0.075), (0.024, w / 2 + 0.11), (0.020, w / 2 + 0.12)], 16).at(Ry(PI / 2)), "altar_wood", T(0, -0.004, z)) for z in (-(h + 0.62) / 2 + 0.05, (h + 0.62) / 2 + 0.07)]; b.add(tube([(-0.22, 0, (h + 0.62) / 2 + 0.07), (0, 0.01, (h + 0.62) / 2 + 0.20), (0.22, 0, (h + 0.62) / 2 + 0.07)], 0.003, 5), "rope"); put(b, "Boards and scrolls", (x, y, 1.98), (0, tilt, a), pivot=top, shown="shut " + state)
        z0 = (h + 0.62) / 2 + 0.07; b = Builder(tag + "_rolled"); L = 0.52; b.add(sheet(lambda U, V: ((U - 0.5) * (w + 0.14), -0.004 - 0.030 * (1 - V) ** 2 + warp(U, V) * V, z0 - (1 - V) * L), 10, 14), "scroll_silk"); t = np.linspace(0, 7.2 * 2 * PI, 260); sp = 0.018 + 0.0042 * t / (2 * PI); P = np.stack([sp * np.cos(t), sp * np.sin(t)], 1); g = Geo(np.vstack([np.stack([0 * t + e_ * (w + 0.14) / 2, P[:, 0], P[:, 1]], 1) for e_ in (-1, 1)]), [(i, i + 1, i + 261, i + 260) for i in range(259)]); C_ = T(0, -0.034 - 0.005, z0 - L - 0.018); b.add(g, "scroll_silk", C_)
        for sg in (-1, 1): b.add(revolve([(0.0, 0.0), (0.014, 0.0), (0.014, 0.010), (0.024, 0.014), (0.024, 0.050), (0.018, 0.056), (0, 0.056)], 16).at(Ry(sg * PI / 2)), "altar_wood", C_ @ T(sg * (w / 2 + 0.066), 0, 0))
        b.add(revolve([(0.020, -w / 2 - 0.12), (0.024, -w / 2 - 0.11), (0.024, -w / 2 - 0.075), (0.014, -w / 2 - 0.07), (0.014, w / 2 + 0.07), (0.024, w / 2 + 0.075), (0.024, w / 2 + 0.11), (0.020, w / 2 + 0.12)], 16).at(Ry(PI / 2)), "altar_wood", T(0, -0.004, z0)); b.add(tube([(-0.22, 0, z0), (0, 0.01, z0 + 0.13), (0.22, 0, z0)], 0.003, 5), "rope")
        for sg in (-1, 1): q_ = np.linspace(0, 2 * PI, 25); b.add(tube(np.stack([0 * q_ + sg * 0.17, 0.0495 * np.cos(q_), 0.0495 * np.sin(q_)], 1), 0.0028, 5, caps=False), "craft_red", C_); b.add(tube([(sg * 0.17, -0.052, 0.01), (sg * 0.172, -0.058, -0.06), (sg * 0.166, -0.052, -0.13)], 0.0026, 5), "craft_red", C_)
        put(b, "Boards and scrolls", (x, y, 1.98), (0, 0, a), pivot=top, shown="open")

def lanterns():
    """Tall white mourning lanterns (奠)."""
    n = 20; t = np.linspace(-1.30, 1.30, 25); prof = [(0.245 * math.cos(q) ** 0.62, 0.40 * math.sin(q) / math.sin(1.30)) for q in t]
    for sx, tag in ((-1, "left"), (1, "right")):
        x, y, z = sx * 1.62, 4.45, 3.02; s = Builder(f"lantern_{tag}_paper"); g = revolve(prof, n * 6, wob=lambda th: 1 - 0.022 * (1 - np.abs(np.sin(th * n / 2))) ** 2); g.uv[:, 1] /= g.uv[:, 1].max(); s.add(g, "mourning_lantern", rnd=0.0); r0 = prof[-1][0]; rot = (0.012 * sx, 0.02, -PI + 0.18 * sx); ob = put(s, "Lanterns", (x, y, z), rot, 60); ob.visible_shadow = False
        b = Builder(f"lantern_{tag}")
        for sg in (-1, 1): b.add(revolve([(r0 + 0.004, 0.0), (r0 + 0.014, 0.004), (r0 + 0.014, 0.042), (r0 + 0.004, 0.050), (r0 - 0.008, 0.050), (r0 - 0.008, 0.0)], 32).at(T(0, 0, sg * 0.40), S(1, 1, sg)), "lacquer_black")
        for k in range(3): a = k * PI / 3; b.add(tube([(r0 * math.cos(a), r0 * math.sin(a), 0.44), (0, 0, 0.53), (-r0 * math.cos(a), -r0 * math.sin(a), 0.44)], 0.003, 5), "iron")
        b.add(tube([(0, 0, 0.52), (0, 0, roof_z(y) - z - 0.1)], 0.005, 6), "rope"); b.add(rbox(2 * r0, 0.02, 0.012, 0.003), "bamboo_split", T(0, 0, -0.42)); b.add(revolve([(0.020, -0.41), (0.020, -0.31), (0, -0.31)], 14), "wax")
        for k in range(46): a = rng.uniform(0, 6.28); q = 0.028 * math.sqrt(rng.random()); L = rng.uniform(0.30, 0.36); b.add(tube([(q * math.cos(a), q * math.sin(a), -0.47), (1.3 * q * math.cos(a) + rng.normal(0, 0.006), 1.3 * q * math.sin(a), -0.47 - L)], 0.0022, 3, caps=False), "tassel_white")
        b.add(ball(0.030, 0.030, 0.026, 16, 10), "tassel_white", T(0, 0, -0.462)); put(b, "Lanterns", (x, y, z), rot); LIGHTS.append((f"lantern_{tag}_light", x, y, z - 0.10, 30, 0.05, "Lamps"))     # the right one has burnt out

def coils():
    """盘香: great spiral incense coils hanging from the purlins."""
    for k, (x, y, z, s) in enumerate(((-0.72, 4.75, 4.62, 1.0), (0.74, 4.45, 4.78, 0.92), (-3.7, 5.2, 3.72, 0.95), (3.95, 6.1, 3.60, 0.9))):
        b = Builder(f"incense_coil_{k + 1}"); t = np.linspace(0, 1, 620); an = t * 9.5 * 2 * PI; q = 0.03 + 0.36 * t; P = np.stack([q * np.cos(an), q * np.sin(an), -0.74 * t ** 1.15], 1) * s; b.add(tube(P, 0.0078, 7), "incense_coil"); b.add(ball(0.0085, 0.0085, 0.0085, 8, 6), "ember", T(*P[-1])); b.add(revolve([(0, -0.030), (0.0100, -0.024), (0.0092, 0.0)], 8), "ash", T(*P[-1]) @ Rz(an[-1]) @ Rx(-PI / 2)); H = min(roof_z(y) - z - 0.12, 2.2)
        for m in range(3): a = m * 2 * PI / 3 + 0.4; e = P[int(620 * 0.70) + 21 * m]; b.add(tube([(0, 0, 0.10), e * np.array([1, 1, 1])], 0.0012, 4), "rope")
        b.add(tube([(0, 0, -0.01), (0, 0, H)], 0.003, 5), "rope"); put(b, "Incense coils", (x, y, z), (0.02, -0.015, k * 1.3))

def silks(out):
    y = 6.12; g = drapery.swag("shrine_swag", [(-1.92, y, 3.50), (-0.66, y, 3.52), (0.66, y, 3.50), (1.92, y, 3.52)], 1.20, 0.80, (2.05, 1.75), seed=2); b = Builder("white_silk_swag"); b.add(g, "white_silk")
    for x, z in ((-1.92, 3.50), (-0.66, 3.52), (0.66, 3.50), (1.92, 3.52)): b.add(join([ball(0.055, 0.045, 0.050, 18, 12).at(T(0.0, -0.05, 0.0))] + [ball(0.075, 0.030, 0.050, 16, 10).at(T(s * 0.085, -0.055, 0.012), Ry(-0.35 * s)) for s in (-1, 1)]), "white_silk", T(x, y, z))
    put(b, "White silk", (0, 0, 0), (0, 0, 0), 180)
    for k, (x, w) in enumerate(((-4.42, 0.74), (-3.62, 0.70))): g = drapery.curtain(f"passage_length_{k}", w, 2.74, 1.9, (5, 4)[k], 96, 72, 0.075, 11 + k); b = Builder(f"passage_curtain_{('left', 'right')[k]}"); b.add(g, "curtain_silk"); put(b, "White silk", (x, 7.70, 2.86), (0, 0, 0), 180, shown="shut"); sg = (-1, 1)[k]; a = np.linspace(0, 2 * PI, 33); b = Builder(f"passage_curtain_{('left', 'right')[k]}_open"); b.add(touch.gathered(f"passage_open_{k}", 0.34, 2.74, w * 1.9, 7 + k, 21 + k), "curtain_silk"); b.add(tube(np.stack([0.068 * np.cos(a), 0.052 * np.sin(a), 0 * a - 2.74 * 0.58 + 0.01 * np.sin(a)], 1), 0.012, 6, squash=0.45, caps=False), "white_silk"); put(b, "White silk", (x + sg * (w / 2 - 0.14), 7.70, 2.86), (0, 0, 0), 180, shown="open")
    b = Builder("curtain_rod"); b.add(revolve([(0.016, 0), (0.016, 1.75)], 12).at(Ry(PI / 2)), "bamboo_split", T(-4.90, 7.70, 2.87)); put(b, "White silk")
    beam = rbox(0.30, 2.0, 0.46, 0.05, 3).at(T(0, 0, -0.24)); g = drapery.sash("sash", 5.6, 0.62, 0.20, 200, 24, 0.45, beam); b = Builder("white_silk_sash"); b.add(g, "white_silk"); put(b, "White silk", (XF, 5.02, 4.43), (0, 0, 0.0), 180, shown="0"); b = Builder("white_silk_sash_fallen"); b.add(drapery.heap("sash_heap", 5.6, 0.62, 0.55, 4), "white_silk"); put(b, "White silk", (XF + 0.12, 5.02, 0), (0, 0, 0.5), 180, shown="1")      # 白绫, thrown over the beam: one of the six weapons


# ------------------------------------------------------------------ neglect
def coin(R, curl, lift, torn=0.0, seed=0):
    """Paper coin with a square hole: curls along one axis, one side lifts, and a piece may be torn out."""
    r = np.random.default_rng(seed); n = 28; a = np.linspace(0, 2 * PI, n + 1); q = 0.29 * R; c, s = np.cos(a), np.sin(a); hole = q / np.maximum(np.abs(c), np.abs(s)); rim = R * (1 + 0.02 * np.sin(a * 5 + seed)); bite = np.exp(-(((a - 2.1 + PI) % (2 * PI) - PI) / 0.30) ** 2) * torn * (1 + 0.25 * np.sin(a * 23)); rim = np.maximum(rim * (1 - bite), hole * 1.12); rim[-1] = rim[0]
    V, UV = [], []
    for f in (0.0, 0.5, 1.0): d = hole + (rim - hole) * f; x, y = d * c, d * s; V.append(np.stack([x, y, 0.0012 + curl * x * x + lift * np.clip(y / R, 0, 1) ** 2 * R + 0.0008 * np.sin(x * 160 + seed) * np.sin(y * 130)], 1)); UV.append(np.stack([0 * d + f, a / (2 * PI)], 1))
    return Geo(np.vstack(V), [(m * (n + 1) + k, (m + 1) * (n + 1) + k, (m + 1) * (n + 1) + k + 1, m * (n + 1) + k + 1) for m in range(2) for k in range(n)], uv=np.vstack(UV))

def joss(w, curl, seed):
    """Square sheet of spirit money (纸钱) with a foil patch, curled by damp or heat."""
    r = np.random.default_rng(seed); a = r.uniform(0, PI); g = sheet(lambda U, V: ((U - 0.5) * w, (V - 0.5) * w, 0.0015 + curl * np.clip(((U - 0.5) * math.cos(a) + (V - 0.5) * math.sin(a)) * w + 0.012, 0, 1) ** 2 + 0.0012 * np.sin(U * 9 + seed) * np.sin(V * 7)), 8, 8); return g

def litter():
    """Paper money where it would end up: thrown thick round the fire and the altar, trodden along the path, blown into corners and against anything that stands."""
    r = np.random.default_rng(33); tc = C("Templates"); kinds, sheets = [], []
    for k, (g, m) in enumerate(((coin(0.040, 3.0, 0.05), "coin_paper"), (coin(0.041, 9.0, 0.35, 0, 1), "coin_paper"), (coin(0.039, -3.5, 0.6, 0.62, 2), "coin_paper"), (coin(0.040, 16.0, 0.1, 0.35, 3), "coin_burnt"), (joss(0.105, 6.0, 4), "spirit_money"), (joss(0.100, 14.0, 5), "spirit_money"))): b = Builder(f"tpl_paper_{k}"); b.add(g, m, rnd=0); sheets.append((g, m)); kinds.append(b.build(tc, 180))
    solid = lambda x, y: on_loose(x, y) or (abs(x) < 1.62 and 5.66 < y < 6.02 and abs(x) > 1.14) or (abs(x) < 2.18 and 6.18 < y < 7.95) or math.hypot(x + 1.98, y - 5.02) < 0.20 or not (1.93 < y < 9.45 and abs(x) < 5.35) or min(math.hypot(x - a, y - c) for a, c in ((-0.88, 3.42), (0, 3.38), (1.05, 3.54))) < 0.30; M = [[] for _ in kinds]
    # centre, spread, how many, how high it is heaped, chance of each kind
    white, mixed, burnt = (0.5, 0.28, 0.17, 0.03, 0.02, 0), (0.22, 0.2, 0.1, 0.03, 0.27, 0.18), (0.08, 0.14, 0.10, 0.40, 0.14, 0.14)
    heaps = [((-1.72, 4.70), (0.24, 0.20), 30, 0.020, burnt), ((-2.02, 4.62), (0.34, 0.22), 16, 0.010, mixed), ((-0.95, 5.42), (0.20, 0.10), 26, 0.024, mixed), ((0.92, 5.50), (0.24, 0.09), 18, 0.018, mixed), ((0.1, 4.44), (0.42, 0.13), 14, 0.006, white), ((3.20, 4.62), (0.11, 0.55), 26, 0.016, white), ((4.52, 4.5), (0.10, 0.5), 12, 0.010, white), ((-5.18, 7.35), (0.10, 0.26), 18, 0.022, white), ((-3.95, 7.62), (0.45, 0.05), 14, 0.014, white), ((5.18, 2.2), (0.09, 0.20), 14, 0.022, white), ((-1.4, 2.02), (0.7, 0.05), 12, 0.008, white), ((-2.55, 3.3), (0.35, 0.3), 8, 0.004, white), ((-5.1, 9.2), (0.16, 0.12), 9, 0.012, white)]
    def lay(x, y, z, p, wild, into=None): k = int(r.choice(6, p=np.array(p) / sum(p))); (M[k].append if into is None else lambda m: into.append((k, m)))(T(x, y, z) @ Rz(r.uniform(0, 6.28)) @ Rx(r.normal(0, wild)) @ Ry(r.normal(0, wild)) @ S(r.uniform(0.82, 1.12)))
    aside = ((0.3, -1), (-1, 0.35), (0.1, -1), (0.2, -1), (0, -1), (-1, 0.2), (1, 0.1), (1, -0.2), (0.1, -1), (-0.1, 1), (0, 1), (0.2, -1), (1, -0.1))      # which way a foot or a broom sends them
    def pile(name, notes, shown):                                  # no corner may dip into the floor
        b = Builder(name); [b.add(g.at(T(0, 0, max(0.0, 0.0006 - g.v[:, 2].min()))), sheets[k][1], rnd=0) for k, m in notes for g in [sheets[k][0].at(m)]]; return put(b, "Litter", angle=180, pivot=(x, y, 0), shown=shown)
    for i, ((x, y), (sx, sy), n, h, p) in enumerate(heaps):       # every heap is one object, lying or swept aside
        notes, swept = [], []; u = np.array(aside[i]) / np.hypot(*aside[i]); reach = 0.30 + 1.1 * abs(u[0] * sx + u[1] * sy)
        for _ in range(n):
            dx, dy = r.normal(0, 1, 2) * (0.5 + 0.7 * r.random()); near = math.exp(-(dx * dx + dy * dy) / 1.2)
            if not solid(x + dx * sx, y + dy * sy): lay(x + dx * sx, y + dy * sy, 0.001 + h * near * r.random(), p, 0.04 + 9 * h * near, notes)
        for k, m in notes: d = m[:2, 3] - (x, y); side = d @ (-u[1], u[0]) * 0.8 + r.normal(0, 0.09); q = np.array((x, y)) + u * (reach + abs(r.normal(0, 0.11)) - 0.5 * side * side) + side * np.array((-u[1], u[0])); swept.append((k, T(q[0], q[1], 0.002 + 0.034 * r.random()) @ Rz(r.uniform(0, 6.28)) @ Rx(r.normal(0, 0.30)) @ Ry(r.normal(0, 0.30))))
        pile(f"paper_heap_{i + 1}", notes, "0"); pile(f"paper_heap_{i + 1}_swept", swept, "1")
    for line in ([(0.1, 2.0), (0.0, 3.0), (-0.55, 4.0), (-1.2, 4.8)], [(0.0, 2.6), (0.55, 4.1), (1.1, 4.7)], [(-1.2, 4.6), (-3.6, 5.0), (-4.6, 6.0), (-4.4, 8.7), (-1.0, 8.8)]):
        P = np.array(line); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]
        for t in np.cumsum(r.exponential(0.30, 40)): x, y = np.interp(t, L, P[:, 0]) + r.normal(0, 0.20), np.interp(t, L, P[:, 1]) + r.normal(0, 0.16); t < L[-1] and not solid(x, y) and lay(x, y, 0.001, white, 0.02)
    for i, (x, y) in enumerate(((-0.17, 5.31), (0.13, 5.33), (0.40, 5.31))): notes = []; lay(x, y, 0.823, mixed, 0.02, notes); b = Builder(f"table_note_{i + 1}"); [b.add(sheets[k][0], sheets[k][1], rnd=0) for k, m in notes]; m = notes[0][1]; put(b, "Altar", m[:3, 3], (0, 0, math.atan2(m[1, 0], m[0, 0])), 180)
    for k, tpl in enumerate(kinds): scatter("paper_coins" if k == 0 else f"paper_money_{k}", tpl, M[k], C("Litter"))
    clear = lambda x, y: not solid(x, y)
    from opera_stage.garden import leaf_blade
    b = Builder("tpl_dry_leaf"); b.add(leaf_blade(0.075, 0.018, -0.35, 5, 0.5), "dry_leaf", rnd=0); lf = b.build(tc); M = []
    for _ in range(150): x = r.normal(0, 0.9); y = 1.95 + abs(r.exponential(0.8)); clear(x, y) and y < 5.4 and M.append(T(x, y, 0.004) @ Rz(r.uniform(0, 6)) @ Rx(r.normal(0, 0.15)) @ S(r.uniform(0.6, 1.2)))
    M += [T(r.uniform(-5.5, 5.5), r.uniform(-0.7, 1.7), 0.004) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.6, 1.3)) for _ in range(90)] + [T(r.uniform(-7, 7), r.uniform(-6, -2), -0.445) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.6, 1.3)) for _ in range(160)]; scatter("dry_leaves", lf, M, C("Litter"))

def webs():
    """Dusty webs slung across the corners of the frame. Each is its own object: a whole web says that nobody has passed there tonight."""
    r = np.random.default_rng(9); count = 0
    def web(p, q, s, sag=0.16):                                    # corner p with two arms p + q and p + s
        nonlocal count; count += 1; b = Builder(f"cobweb_{count}")
        q, s = np.array(q, float), np.array(s, float); b.add(sheet(lambda U, V: tuple(((q[i] * (1 - V) + s[i] * V) * U * (1 - sag * np.sin(V * PI)) - (0.10 * np.sin(U * PI) * (i == 2))) for i in range(3)), 10, 10), "cobweb"); put(b, "Litter", p, angle=180, shown="whole")
    for sx in (-1, 1):
        for y in (1.98, 7.6): d = 1 if y < 5 else -1; web((sx * 2.2, y, 4.0), (0, d * r.uniform(0.6, 1.0), 0.02), (0, 0, -r.uniform(0.7, 1.1))); web((sx * 2.36, y, 3.86), (sx * r.uniform(0.6, 0.9), 0, 0), (0, 0, -r.uniform(0.5, 0.9))); web((sx * 5.45, y, 3.28), (0, d * 0.9, 0), (-sx * 0.9, 0, 0.1))
        web((sx * 2.2, 3.55, 4.42), (0, 0.9, 0.0), (0, 0.1, 0.45)); web((sx * 1.90, 6.42, 3.10), (-sx * 0.42, 0, 0), (0, 0, -0.42)); web((sx * 5.45, 1.98, 2.55), (0, 0.7, 0), (-sx * 0.8, 0, 0.0))
    web((3.41, 3.48, 0.40), (0.86, 0.0, 0.0), (0.05, 0.02, -0.38), 0.10); web((-1.16, 5.66, 0.70), (0.0, 0.36, 0.0), (0.0, 0.04, -0.60), 0.10)      # low down: between the coffin's trestles, and under the altar table


def build(out):
    drapery.OUT = os.path.join(out, "cloth")
    for n in ("Lamps", "Candles", "Altar", "Tablets"): C(n)
    tablets(out); altar_table(); censer(); candles(); altar_dressing(); offering_table(); cushions(); coffin(); brazier(); register_table(); passage_lamp(); passage_stool(); attendants(); boards(); lanterns(); coils(); silks(out); touch.altar_cloth(); touch.ritual(); touch.hand_things(); litter(); webs()
