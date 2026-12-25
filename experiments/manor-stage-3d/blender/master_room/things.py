"""The things that only the old master's room has: medicine chest, desk and chair, folding screen, the bolster in his robe, night lamp, water pipe, spectacles, almanac, packets, scroll and what he keeps behind the bed.

Same rules as family_house/furniture.py: every function takes the builder, the name of the thing and a frame M whose origin lies on the floor (or on what the thing stands on) under its middle; the thing looks along -Y, its back is at +Y."""
import math
import numpy as np
from family_house import furniture as F
from family_house.shell import RING
from family_house.wear import hewn
from opera_stage import kit
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, ball, extrude, rbox, revolve, room_in, sheet, tube, turn_about
from . import papers

PI = math.pi
WOOD, BRASS = "master_wood", "brass"

def box(sx, sy, sz):
    """A plain box of 12 triangles for what is seen only from inside a drawer."""
    h = np.array([sx, sy, sz]) / 2; v = np.array([(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]) * h; g = Geo(v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]); return g.grain("xyz"[int(np.argmax([sx, sy, sz]))])

def paper(b, M, w, h, name, sheet_="master_papers", **k): F.picture(b, M, w, h, sheet_, at=papers.at(name), **k)
def lying(x=0.0, y=0.0, z=0.0, turn=0.0):
    """Frame of a picture that lies on something, face up, its upper edge away from the one who reads it."""
    return T(x, y, z) @ Rz(turn) @ Rx(-PI / 2)
def slide(M, x=0.0, y=0.0, z=0.0): return F.r4(M[:3, :3] @ np.array([x, y, z]))
def begin(b, id, state):
    """Let a thing with several shapes begin the night in another one."""
    for a in b.things.values():
        if a.get("of") == id and "shown" in a: a["start"] = state; a.pop("hidden", None); state in a["shown"] or a.update(hidden=True)

def ease(b, ids, M, by, top):
    """Curtains that are tied to a post bulge into it. This moves them a little into the bed (`by`, along Y of M), nothing at the rail and all of it 25 cm below."""
    inv = np.linalg.inv(M)
    for (g, _, _), w in zip(b.items, b.whose):
        if w in ids: g.v = g.v + np.clip((top - (g.v @ inv[:3, :3].T + inv[:3, 3])[:, 2:]) / 0.25, 0, 1) * (M[:3, :3] @ np.array([0, by, 0]))

def ring_handle(b, M, r=0.0135):
    b.add(revolve([(0.0, 0.0042), (0.0075, 0.0042), (0.0125, 0.0018), (0.0135, 0.0)], 12).at(Rx(PI / 2)), BRASS, M); b.add(ball(0.0042, seg=7, rings=4), BRASS, M, T(0, -0.0075, 0)); b.add(RING(r, 0.0019, 12, 5), BRASS, M, T(0, -0.0100, -r * 0.95))


# ------------------------------------------------------------------ the medicine chest
SMALL, LARGE = (0.232, 0.176, 0.330), (0.481, 0.236, 0.335)            # width, height and depth of the drawers

def drawer(b, id, M, size, on, words, go, wood=WOOD, label=None, herb=None, seed=0):
    """A drawer that really is a box. M: the middle of its front, on the outer face."""
    w, h, d = size; r = np.random.default_rng(seed); th = 0.018; z0 = -h / 2 + 0.012; hi = h * 0.72
    b.part(id, name=list(words), state="leaf", can=["open", "search"], sound="wood", slide=slide(M, y=-go), on=on, holds=[room_in(M, (0, th + (d - th) / 2, z0 + 0.012 + (0.040 if herb else 0.004) + (hi - 0.06) / 2), (w - 0.036, d - th - 0.026, hi - 0.062))])
    b.add(rbox(w, th, h, 0.004, 1, "x"), wood, M, T(0, th / 2, 0)); f = 0.020; b.add(rbox(w - 2 * f, 0.007, h - 2 * f, 0.003, 1, "x"), wood, M, T(0, -0.0015, 0))
    for s in (-1, 1): b.add(box(0.008, d - th, hi), "plank", M, T(s * (w / 2 - 0.007), th + (d - th) / 2, z0 + hi / 2))
    b.add(box(w - 0.022, 0.008, hi - 0.006), "plank", M, T(0, d - 0.005, z0 + hi / 2 - 0.003)); b.add(box(w - 0.022, d - th - 0.002, 0.007), "plank", M, T(0, th + (d - th) / 2, z0 + 0.0045))
    if label: paper(b, M @ T(r.normal(0, 0.002), -0.0072, h * 0.15) @ Ry(r.normal(0, 0.025)), 0.046, 0.077, label, wave=0.0004); ring_handle(b, M @ T(0, -0.005, -h * 0.27))
    else: F.bail(b, M @ T(0, -0.005, h * 0.10), BRASS, 0.080)
    if herb:                                                     # what is left in it, heaped up towards the back
        n, m = 7, 8; W, D = w - 0.028, d - th - 0.016; q = F.creases(seed + 3, 6, 0.10); g = sheet(lambda U, V: ((U - .5) * W, th + 0.005 + V * D, z0 + 0.012 + (0.008 + 0.026 * V ** 1.5) * np.clip(np.minimum(np.minimum(U, 1 - U) * 6, 1), 0.35, 1) + 0.004 * q(U * W, V * D)), n, m); g.pc = g.v.copy(); g.uv = None; b.add(g, herb, M)
    b.part()

def medicine_chest(b, id, M, W=1.06, D=0.40):
    """药柜: sixteen small drawers with paper labels over two large ones. Every drawer is a thing of its own: `<id>.drawer1` to `16` from the upper left, `17` and `18` below. Returns the height of its top and the frames of the drawers' fronts."""
    p = 0.040; hx, hy = W / 2 - p / 2, D / 2 - p / 2; z0, rail = 0.115, 0.013; inner = W - 2 * p; low = z0 + rail; H4 = low + LARGE[1] + 0.004 + rail; top = H4 + 4 * (SMALL[1] + 0.004 + rail)
    b.part(id, name=["medicine chest", "药柜"], can=["strike", "mark"], sound="wood"); add = lambda g, *m, mat=WOOD, **k: b.add(g, mat, M, *m, **k)
    for sx in (-1, 1):
        for sy in (-1, 1): add(hewn(p, p, top, 0.008, 0.0006, 0.0008, step=0.4, chips=2 if sy < 0 else 0, checks=1, grain="z"), T(sx * hx, sy * hy, top / 2)); add(rbox(p + 0.012, p + 0.012, 0.026, 0.008, 1, "z"), T(sx * hx, sy * hy, 0.013))
        add(rbox(0.014, D - 2 * p + 0.004, top - z0, 0.002, 1, "z"), T(sx * (hx + 0.006), 0, (top + z0) / 2)); [add(rbox(0.026, D - 2 * p + 0.002, 0.040, 0.004, 1, "y"), T(sx * (hx + 0.004), 0, q)) for q in (z0 + 0.020, H4 - rail / 2, top - 0.020)]
    add(box(inner, 0.010, top - z0), T(0, hy + 0.010, (top + z0) / 2), mat="plank")
    for q in [z0 + rail / 2, H4 - rail / 2] + [H4 + k * (SMALL[1] + 0.004 + rail) - rail / 2 for k in (1, 2, 3, 4)]: add(rbox(inner, D - 0.030, rail, 0.003, 1, "x"), T(0, 0.0, q))
    cw = (inner - 3 * 0.012) / 4; [add(rbox(0.012, D - 0.036, top - H4 - 0.004, 0.003, 1, "z"), T(-inner / 2 + k * (cw + 0.012) - 0.006, 0.0, (top + H4) / 2)) for k in (1, 2, 3)]; add(rbox(0.012, D - 0.036, LARGE[1] + 0.004, 0.003, 1, "z"), T(0, 0, (low + H4 - rail) / 2))
    add(F.apron(inner, 0.075, 0.030, 0.020), T(0, -hy, z0)); [add(F.apron(D - 2 * p, 0.060, 0.026, 0.016), T(s * hx, 0, z0) @ Rz(PI / 2)) for s in (-1, 1)]
    t = top + 0.002; add(kit.around(W / 2 - 0.006, D / 2 - 0.006, [(0.0, t - 0.004), (0.014, t), (0.026, t + 0.012), (0.028, t + 0.022), (0.022, t + 0.030), (-0.05, t + 0.030)], 0.8)); [add(rbox(W - 0.06, (D - 0.06) / 2 - 0.0008, 0.020, 0.003, 1, "x"), T(0, s * (D - 0.06) / 4, t + 0.0195)) for s in (-1, 1)]; H = t + 0.030; b.part()
    fr = {}; heaps = ["herb_brown", "herb_dark", "herb_pale", "herb_red", "herb_pale", "herb_amber", "herb_brown", "herb_dark", "herb_dark", "herb_pale", "herb_dark", "herb_amber", "herb_dark", "herb_red", "herb_dark", "herb_pale"]
    for i in range(16):
        c, k = i % 4, 3 - i // 4; fr[i + 1] = M @ T(-inner / 2 + cw / 2 + c * (cw + 0.012), -D / 2 - 0.003, H4 + k * (SMALL[1] + 0.004 + rail) + (SMALL[1] + 0.004) / 2)
        drawer(b, f"{id}.drawer{i + 1}", fr[i + 1], SMALL, id, ("small drawer", "小抽屉"), 0.26, label=f"herb{i + 1}", herb=None if i == 0 else heaps[i], seed=30 + i)
    for i, s in ((17, -1), (18, 1)): fr[i] = M @ T(s * (LARGE[0] / 2 + 0.0085), -D / 2 - 0.003, low + (LARGE[1] + 0.004) / 2); drawer(b, f"{id}.drawer{i}", fr[i], LARGE, id, ("large drawer", "大抽屉"), 0.27, seed=30 + i)
    return H, fr

def packet(b, id, M, number, on=None):
    """One dose of herbs in brown paper, tied crosswise, with a red label. Its string has never been undone."""
    b.part(id, name=["unopened packet of herbs", "未拆的药包"], can=["lift", "read"], sound="paper", **(dict(on=on) if on else {})); q = F.creases(number + 5, 6, 0.12); w, h = 0.112, 0.052; r = np.random.default_rng(number)
    g = rbox(w, w, h, 0.013, 2, "x").at(T(0, 0, h / 2)); b.add(g.warp(lambda v: v + np.stack([0 * v[:, 0], 0 * v[:, 0], (v[:, 2] > h * 0.6) * 0.006 * np.cos(v[:, 0] / w * 2.6) * np.cos(v[:, 1] / w * 2.6)], 1) + 0.0016 * np.stack([q(v[:, 0], v[:, 1]), q(v[:, 1], v[:, 2]), 0 * v[:, 0]], 1)), "master_wrap", M, rnd=0.3 + 0.05 * number)
    b.add(rbox(w * 0.60, w * 0.99, 0.004, 0.0015, 1, "x"), "master_wrap", M, T(0.012, 0, h + 0.0040), rnd=0.5)                      # the flap the paper is folded with
    paper(b, M @ lying(0.022, 0.002, h + 0.0078, r.normal(0, 0.04)), 0.040, 0.080, f"packet{number}", wave=0.0004)
    e = w / 2 + 0.0025; k = h + 0.0095; loop = [(-e, 0.004), (-e, h * 0.5), (-e, h - 0.006), (-e + 0.010, h + 0.003), (0, k), (e - 0.010, h + 0.003), (e, h - 0.006), (e, h * 0.5), (e, 0.004), (0, 0.0015)]
    for a in (0, PI / 2): b.add(tube([(x, 0.0, z) for x, z in loop], 0.0016, 4, closed=True), "string", M, Rz(a + r.normal(0, 0.04)), T(0, -0.006, 0))
    for s in (-1, 1): t = np.linspace(0, 2 * PI, 11)[:-1]; b.add(tube(np.stack([s * (0.013 - 0.013 * np.cos(t)), 0.007 * np.sin(t), k + 0.002 + 0.0045 * (1 - np.cos(t)) / 2], 1), 0.0014, 4, closed=True), "string", M, Rz(0.5))
    b.part()


# ------------------------------------------------------------------ desk and chair
def desk(b, id, M, W=1.25, D=0.46, H=0.80):
    """书案 with one drawer. Returns the height of its top."""
    p = 0.044; hx, hy = W / 2 - 0.075, D / 2 - 0.040; t = 0.034; b.part(id, name=["desk", "书案"], can=["strike", "mark"], sound="wood"); add = lambda g, *m, mat=WOOD, **k: b.add(g, mat, M, *m, **k); w = 0.40
    [add(hewn(W - 0.09, D / 2 - 0.0008, t, 0.006, 0.0006, 0.0006, step=0.35, chips=2, checks=1, grain="x"), T(0, s * D / 4, H - t / 2)) for s in (-1, 1)]; [add(hewn(0.044, D + 0.004, t + 0.003, 0.007, 0.0006, 0.0005, step=0.3, chips=2, grain="y"), T(s * (W / 2 - 0.022), 0, H - t / 2)) for s in (-1, 1)]
    for sx in (-1, 1):
        for sy in (-1, 1): g = hewn(p, p, H - t, 0.009, 0.0006, 0.0008, step=0.25, chips=2, checks=1, grain="z"); add(g.warp(lambda v, sx=sx, sy=sy: v + np.stack([sx * 0.012 * (0.5 - v[:, 2] / (H - t)) ** 2 * 4 * (v[:, 2] < 0), sy * 0.008 * (0.5 - v[:, 2] / (H - t)) ** 2 * 4 * (v[:, 2] < 0), 0 * v[:, 0]], 1)), T(sx * hx, sy * hy, (H - t) / 2))
        add(F.apron(2 * hy - p, 0.085, 0.036, 0.020), T(sx * hx, 0, H - t) @ Rz(PI / 2)); [add(rbox(0.024, 2 * hy - p, 0.030, 0.006, 1, "y"), T(sx * hx, 0, q)) for q in (0.14,)]
    add(rbox(2 * hx - p, 0.020, 0.100, 0.004, 1, "x"), T(0, hy, H - t - 0.050)); n = (2 * hx - p - w - 0.012) / 2; [add(F.apron(n, 0.090, 0.036, 0.020), T(s * (w / 2 + 0.006 + n / 2), -hy, H - t)) for s in (-1, 1)]; [add(rbox(0.012, 2 * hy, 0.106, 0.002, 1, "y"), T(s * (w / 2 + 0.006), 0, H - t - 0.053)) for s in (-1, 1)]; add(rbox(w + 0.024, 2 * hy + 0.02, 0.010, 0.002, 1, "x"), T(0, 0, H - t - 0.111)); b.part()
    drawer(b, f"{id}.drawer", M @ T(0, -hy - 0.012, H - t - 0.053), (w - 0.004, 0.100, 0.33), id, ("drawer of the desk", "书案抽屉"), 0.24, seed=77); return H

def armchair(b, id, M, start="0"):
    """官帽椅: armchair with a yoke-shaped top rail and a bent splat, a woven seat gone hollow."""
    b.part(id, name=["armchair", "官帽椅"], state="pose", can=["move", "strike"], sound="wood", slide=slide(M, y=0.24), values={"0": "looks at the door", "1": "pushed back"}, start=start); add = lambda g, *m, mat=WOOD, **k: b.add(g, mat, M, *m, **k); X, Y, z = 0.262, 0.205, 0.475
    for s in (-1, 1):
        add(tube([(s * X, Y, 0), (s * X, Y, 0.24), (s * X, Y, z), (s * X * 0.98, Y + 0.008, 0.64), (s * X * 0.95, Y + 0.030, 0.84), (s * X * 0.93, Y + 0.052, 1.00), (s * X * 0.93, Y + 0.056, 1.055)], [0.0185, 0.018, 0.0175, 0.016, 0.015, 0.0145, 0.014], 9))
        add(tube([(s * X, -Y, 0), (s * X, -Y, 0.24), (s * X, -Y, z), (s * X, -Y - 0.004, 0.58), (s * X, -Y + 0.004, 0.685)], [0.0185, 0.018, 0.0175, 0.0155, 0.0145], 9))
        add(tube([(s * X * 0.97, Y + 0.018, 0.745), (s * (X + 0.012), Y - 0.09, 0.735), (s * (X + 0.022), 0.0, 0.715), (s * (X + 0.016), -Y + 0.08, 0.698), (s * X, -Y - 0.012, 0.690), (s * (X - 0.004), -Y - 0.040, 0.690)], [0.013, 0.0145, 0.0155, 0.0155, 0.0155, 0.012], 9)); add(tube([(s * (X - 0.004), 0.01, z), (s * (X + 0.026), 0.012, 0.58), (s * (X + 0.022), 0.008, 0.71)], [0.012, 0.0125, 0.009], 7))
        add(rbox(0.024, 2 * Y, 0.030, 0.007, 1, "y"), T(s * X, 0, 0.165)); add(F.apron(2 * Y - 0.03, 0.060, 0.026, 0.016), T(s * X, 0, z - 0.035) @ Rz(PI / 2))
    t = np.linspace(-1, 1, 13); add(tube(np.stack([t * 0.315, Y + 0.058 + 0.014 * np.cos(t * PI / 2) + 0.012 * (np.abs(t) > 0.85), 1.060 + 0.022 * np.cos(t * PI / 2) ** 2 + 0.010 * np.abs(t) ** 6], 1), 0.0135 + 0.0085 * np.exp(-(t / 0.36) ** 2), 9))
    g = hewn(0.150, 0.013, 1.052 - z, 0.004, 0.0003, 0.0003, step=0.075, grain="z"); add(g.warp(lambda v: v + np.stack([0 * v[:, 0], Y - 0.002 + 0.058 * ((v[:, 2] + 0.29) / 0.58) - 0.022 * np.sin((v[:, 2] + 0.29) / 0.58 * 2 * PI), 0 * v[:, 0]], 1)), T(0, 0, (z + 1.052) / 2)); add(revolve([(0.0, 0.0025), (0.030, 0.0025), (0.034, 0.0)], 18).at(Rx(PI / 2)), T(0, Y + 0.0590, 0.93) @ Rx(-0.045))
    for y, q in ((-Y, 0.036), (Y, 0.036)): add(rbox(2 * X + 0.030, 0.052, q, 0.009, 2, "x"), T(0, y, z - q / 2 + 0.006))
    for s in (-1, 1): add(rbox(0.052, 2 * Y - 0.050, 0.036, 0.009, 2, "y"), T(s * X, 0, z - 0.012))
    seat = sheet(lambda U, V: ((U - .5) * (2 * X - 0.044), (V - .5) * (2 * Y - 0.044), z - 0.001 - 0.020 * np.sin(U * PI) * np.sin(V * PI)), 8, 7); seat.pc = seat.v.copy(); seat.uv = None; add(seat, mat="mat_straw"); under = sheet(lambda U, V: ((.5 - U) * (2 * X - 0.044), (V - .5) * (2 * Y - 0.044), z - 0.026 + 0 * U), 1, 1); under.pc = under.v.copy(); under.uv = None; add(under, mat="mat_straw")
    add(F.apron(2 * X - 0.03, 0.070, 0.030, 0.016), T(0, -Y, z - 0.030)); add(rbox(2 * X, 0.040, 0.028, 0.008, 2, "x"), T(0, -Y - 0.004, 0.105)); add(rbox(2 * X, 0.024, 0.028, 0.007, 1, "x"), T(0, Y, 0.205)); b.part()


# ------------------------------------------------------------------ on the desk
def almanac(b, id, M, on, w=0.32, d=0.22):
    """The almanac, open at the last ten days of a month. Six are crossed out. A piece of its outer margin has been torn off."""
    b.part(id, name=["almanac", "历书"], can=["read", "lift"], sound="paper", on=on); b.add(rbox(w + 0.010, d + 0.008, 0.004, 0.0015, 1, "x"), "master_cover", M, T(0, 0, 0.002))
    z = lambda U: 0.0055 + 0.0105 * np.sin(np.clip(np.abs(U - 0.5) * 2, 0, 1) ** 0.55 * PI * 0.80) + 0.0008 * np.sin(U * 21); g = sheet(lambda U, V: ((U - .5) * w, (V - .5) * d, z(U)), 18, 2); u0, v0, u1, v1 = papers.at("almanac"); g.uv = np.stack([u0 + g.uv[:, 0] * (u1 - u0), v0 + g.uv[:, 1] * (v1 - v0)], 1); b.add(g, "master_papers", M, rnd=0.5)
    for s in (-1, 1): q = sheet(lambda U, V: ((U - .5) * w * -s, 0 * U + s * d / 2, 0.0035 + (z(0.5 + (U - 0.5) * -s) - 0.0035) * V), 18, 1); q.pc = q.v[:, [2, 1, 0]] * [4, 1, 1]; q.uv = None; b.add(q, "master_pages", M)
    for s in (-1, 1): q = sheet(lambda U, V: (0 * U + s * w / 2, (U - .5) * d * s, 0.0035 + (z(np.array(1.0)) - 0.0035) * V), 1, 1); q.pc = q.v[:, [2, 0, 1]] * [4, 1, 1]; q.uv = None; b.add(q, "master_pages", M)
    b.part()

def spectacles(b, id, M, on):
    """Round brass spectacles, folded. M: on the page."""
    b.part(id, name=["spectacles", "老花镜"], can=["lift"], sound="metal", on=on); r = 0.0215; L = M @ T(0, 0, 0.0105) @ Rx(0.16)
    for s in (-1, 1): b.add(RING(r, 0.0016, 20, 5).at(Rx(PI / 2)), BRASS, L, T(s * 0.0285, 0, 0)); b.add(tube([(s * 0.0510, 0, 0.0005), (s * 0.0550, 0.003, -0.001), (s * 0.0540, 0.010, -0.004), (s * 0.010, 0.016, -0.0060 - 0.001 * s), (-s * 0.036, 0.013, -0.0068 - 0.001 * s)], 0.0014, 5), BRASS, L)
    t = np.linspace(0, PI, 7); b.add(tube(np.stack([0.0078 * np.cos(t), 0.0062 * np.sin(t), 0.0012 * np.sin(t)], 1), 0.0015, 5), BRASS, L); b.part()

def water_pipe(b, id, M, on):
    """水烟袋: water pipe of brass: an oval water vessel, a long bent mouthpiece, the bowl, and a box for tobacco beside it."""
    b.part(id, name=["water pipe", "水烟袋"], can=["lift", "strike"], sound="metal", on=on); add = lambda g, *m, mat=BRASS: b.add(g, mat, M, *m)
    add(revolve([(0.0, 0.0), (0.036, 0.0), (0.039, 0.004), (0.036, 0.010), (0.0355, 0.030), (0.0355, 0.076), (0.037, 0.084), (0.034, 0.092), (0.020, 0.098), (0.0, 0.099)], 24), S(1, 0.62, 1)); add(revolve([(0.0365, 0.040), (0.0378, 0.043), (0.0378, 0.062), (0.0365, 0.065)], 24), S(1, 0.62, 1), mat="gong")
    add(revolve([(0.0, 0.0), (0.016, 0.0), (0.0165, 0.003), (0.0155, 0.070), (0.0175, 0.072), (0.0175, 0.086), (0.012, 0.092), (0.004, 0.094), (0.005, 0.100), (0.0, 0.104)], 16), T(0.052, 0, 0)); add(rbox(0.018, 0.016, 0.055, 0.003, 1, "z"), T(0.036, 0, 0.040))
    add(tube([(-0.016, 0, 0.090), (-0.017, 0, 0.112), (-0.019, 0, 0.150), (-0.026, 0, 0.195), (-0.042, 0, 0.238), (-0.070, 0, 0.272), (-0.106, 0, 0.290), (-0.142, 0, 0.294), (-0.158, 0, 0.292)], [0.0075, 0.0060, 0.0056, 0.0052, 0.0050, 0.0048, 0.0046, 0.0044, 0.0056], 8)); add(ball(0.0095, 0.0095, 0.007, 10, 6), T(-0.018, 0, 0.128))
    add(tube([(0.012, 0, 0.092), (0.012, 0, 0.140), (0.012, 0, 0.158)], [0.0068, 0.0056, 0.0056], 8)); add(revolve([(0.0056, 0.156), (0.0105, 0.166), (0.0115, 0.178), (0.0098, 0.179), (0.0075, 0.168), (0.0, 0.166)], 12), T(0.012, 0, 0)); add(revolve([(0.0, 0.1755), (0.0088, 0.1750)], 10), T(0.012, 0, 0), mat="soot")
    add(tube([(-0.017, -0.006, 0.118), (-0.030, -0.018, 0.100), (-0.040, -0.024, 0.072)], 0.0012, 4), mat="silk_gold"); add(tube([(-0.040, -0.024, 0.074), (-0.0405, -0.0245, 0.058), (-0.0405, -0.025, 0.026)], [0.0035, 0.0055, 0.0075], 7), mat="tassel_red"); b.part()

def ink_and_brush(b, id, M, on):
    """The red ink the days were crossed out with, dried up, and the brush across the dish."""
    b.part(f"{id}_dish", name=["dish of red ink", "朱墨碟"], can=["lift"], sound="china", on=on); b.add(revolve([(0.0, 0.003), (0.020, 0.0), (0.024, 0.002), (0.040, 0.012), (0.043, 0.0155), (0.0405, 0.0155), (0.022, 0.006), (0.0, 0.005)], 24), "cream", M); b.add(revolve([(0.0, 0.0072), (0.024, 0.0072)], 18), "red_ink", M)
    b.part(f"{id}_brush", name=["writing brush", "毛笔"], can=["lift"], sound="wood", on=f"{id}_dish"); B = M @ T(0.010, 0.004, 0.0185) @ Rz(0.7) @ Ry(PI / 2 + 0.07); b.add(tube([(0, 0, -0.075), (0, 0, 0.0), (0, 0, 0.105)], [0.0042, 0.0043, 0.0040], 9), "bamboo", B); b.add(revolve([(0.0, -0.112), (0.0014, -0.104), (0.0042, -0.092), (0.0050, -0.082), (0.0040, -0.074)], 9), "red_ink", B); b.part()

BOWL = [(0.0, 0.004), (0.022, 0.004), (0.024, 0.0), (0.027, 0.0), (0.027, 0.007), (0.046, 0.020), (0.060, 0.042), (0.066, 0.064)]
def medicine_bowl(b, id, M, on):
    """A bowl of medicine that was brought and never drunk: it has dried to a black ring. It can break."""
    b.part(f"{id}.whole", of=id, name=["medicine bowl", "药碗"], state="whole", can=["lift", "break"], sound="china", shown=["whole"], on=on); g = revolve(BOWL, 28); L = g.uv[:, 1].max(); g.uv = np.stack([g.uv[:, 0], 0.10 + 0.80 * g.uv[:, 1] / L], 1); b.add(g, "bluewhite", M, rnd=0.5)
    b.add(revolve([(0.066, 0.064), (0.0635, 0.0645), (0.057, 0.042), (0.043, 0.022), (0.024, 0.011), (0.0, 0.0095)], 28), "cream", M); b.add(revolve([(0.0585, 0.0475), (0.0575, 0.0440), (0.0560, 0.0410)], 28), "tea", M, S(0.995, 0.995, 1)); b.add(revolve([(0.0, 0.0245), (0.0440, 0.0245)], 24), "tea", M)
    b.part(f"{id}.broken", of=id, state="whole", can=["break"], sound="china", shown=["broken"], hidden=True, on=on); [b.add(g, "cream", M) for g in kit.shards([(0.004, 0.004), (0.027, 0.007), (0.046, 0.020), (0.060, 0.042), (0.066, 0.064)], 8, 21, 0.003, 0.0, 0.075)]; b.add(revolve([(0.0, 0.0012), (0.050, 0.0012)], 14, wob=lambda t: 1 + 0.25 * np.sin(3 * t) + 0.12 * np.sin(7 * t + 1)), "tea", M); b.part()

def jar(b, id, M, on):
    """A lidded jar for pills. The lid is taken off by hand."""
    b.part(id, name=["pill jar", "药罐"], state="leaf", can=["search", "strike"], sound="china", on=on, holds=[room_in(M, (0, 0, 0.082), (0.080, 0.080, 0.085))]); g = revolve([(0.0, 0.003), (0.046, 0.0), (0.050, 0.004), (0.062, 0.040), (0.074, 0.090), (0.070, 0.125), (0.050, 0.146), (0.041, 0.152), (0.041, 0.166)], 30); L = g.uv[:, 1].max(); g.uv = np.stack([g.uv[:, 0], g.uv[:, 1] / L], 1); b.add(g, "bluewhite", M, rnd=0.5)
    b.add(revolve([(0.041, 0.166), (0.0365, 0.166), (0.0365, 0.150), (0.066, 0.122), (0.069, 0.090), (0.057, 0.040), (0.045, 0.008), (0.0, 0.007)], 26), "cream", M)
    b.part(f"{id}.lid", of=id, name=["lid", "盖子"], state="leaf", can=["open"], sound="china", on=id, by_hand=True, slide=slide(M, 0.135, -0.02, -0.1565)); b.add(revolve([(0.0, 0.157), (0.044, 0.157), (0.048, 0.160), (0.048, 0.182), (0.043, 0.190), (0.018, 0.197), (0.009, 0.199), (0.007, 0.203), (0.013, 0.209), (0.012, 0.217), (0.0, 0.222)], 26), "cream", M); b.part()


# ------------------------------------------------------------------ the one who lies in the bed
def sleeper(b, id, M, cap="master.cap"):
    """A bolster in the master's robe, on its side with its face to the wall (+Y). M: on the mattress, +X towards the head. It breathes by turning a little about the edge at the wall: at 1 the shoulder is 2.5 cm higher. Its cap is a thing of its own.
    Returns the height of the body at (x, y), for the quilt that lies on it."""
    from scipy.interpolate import PchipInterpolator as I
    X = np.array([-0.66, -0.62, -0.50, -0.34, -0.20, -0.06, 0.06, 0.17, 0.28, 0.38, 0.46, 0.53, 0.585, 0.635]); top = np.array([0.090, 0.170, 0.225, 0.285, 0.335, 0.345, 0.305, 0.262, 0.300, 0.362, 0.392, 0.358, 0.292, 0.252]); low = np.array([0.0] * 11 + [0.028, 0.078, 0.108]); wide = np.array([0.20, 0.25, 0.28, 0.31, 0.33, 0.33, 0.29, 0.255, 0.275, 0.295, 0.290, 0.245, 0.180, 0.150]); mid = np.array([0.13, 0.13, 0.12, 0.11, 0.10, 0.10, 0.105, 0.11, 0.105, 0.10, 0.10, 0.105, 0.11, 0.11])
    ft, fl, fw, fy = (I(X, q) for q in (top, low, wide, mid)); e = 0.84
    def skin(x, a, out=0.0):
        """A point of the body at x, seen from its middle under the angle a: 0 the wall, a quarter turn up."""
        c, s, z0 = np.cos(a), np.sin(a), fl(x); h = ft(x) - z0; return fy(x) + np.sign(c) * np.abs(c) ** e * fw(x) / 2 + c * out, z0 + np.where(s >= 0, h * (0.40 + 0.60 * np.abs(s) ** e), h * 0.40 * (1 - np.abs(s) ** 0.7)) + s * out
    b.part(id, name=["somebody in the bed", "床上的人"], state="pose", can=["search", "move"], sound="cloth", hinge=turn_about(M, (0, 0.31, 0.0), (1, 0, 0), -0.075), values={"0": "still", "1": "breathed in"})
    waist = 0.165; xs = np.r_[-0.66, -0.645, np.linspace(-0.62, 0.54, 36), 0.565, 0.59, 0.615, 0.635]; n = 30; a = np.arange(n + 1) * 2 * PI / n - PI / 2; XX, A = np.meshgrid(xs, a, indexing="ij"); f, big = F.creases(41, 7, 0.26), F.creases(42, 4, 0.7); near = lambda x, w: np.exp(-((XX - x) / w) ** 2)
    fold = 0.017 * f(XX * 1.5, A * 0.17) + 0.014 * big(XX, A * 0.2)
    fold = fold + 0.017 * np.sin(A * 9 + 2.2 * np.sin(XX * 7)) * near(waist, 0.13) * (1 - near(waist, 0.030)) - 0.014 * near(waist, 0.022)                    # gathered by the sash
    fold = fold + 0.016 * np.abs(np.sin((XX * 0.9 + (A - PI) * 0.16) * 24)) ** 0.7 * near(0.38, 0.11) * np.clip(np.sin(A - 0.9), 0, 1)                                       # pulled from the shoulder
    edge = lambda x: np.interp(x, [-0.40, 0.33, 0.57], [0.42, 0.55, 1.05]); soft = np.clip(np.minimum(XX + 0.66, 0.635 - XX) / 0.08, 0, 1) * (1 - 0.95 * np.exp(-((A - edge(XX)) / 0.16) ** 2) * (np.abs(XX - waist) > 0.035)); Y, Z = skin(XX, A, fold * soft); Z = np.maximum(Z, 0.002); P = np.stack([XX, Y, Z], -1); g = F._grid(P); g.uv = np.stack([A * 0.19 / 0.42, XX / 0.42 + 0.31], -1).reshape(-1, 2)
    v = g.v[g.q[len(g.q) // 2 + 6]]; g.q = g.q if np.dot(np.cross(v[1] - v[0], v[2] - v[0]), v.mean(0) - [v[:, 0].mean(), 0.10, 0.15]) > 0 else g.q[:, ::-1]; b.add(g, "master_robe", M, rnd=0.5)
    ring = lambda x, out: np.stack([0 * a[:-1] + x, skin(x, a[:-1], out)[0], np.maximum(skin(x, a[:-1], out)[1], 0.004)], 1)
    b.add(tube(ring(waist, -0.006), 0.017, 6, closed=True, squash=0.45, up=(0, 0, 1)), "robe_black", M)                                                          # the sash, knotted at the back
    y, z = skin(waist, 2.75, 0.016); b.add(ball(0.021, 0.015, 0.019, 9, 6), "robe_black", M, T(waist, y, z)); [b.add(tube([(waist, y - 0.004, z), (waist + s * 0.020, y - 0.022, z - 0.030), (waist + s * 0.034, y - 0.027, z - 0.085), (waist + s * 0.030, y - 0.028, z - 0.140 - 0.03 * s)], [0.010, 0.015, 0.017, 0.018], 6, squash=0.30, up=(0, 1, 0)), "robe_black", M) for s in (-1, 1)]
    # an empty sleeve has slid down the back
    t = np.linspace(0, 1, 19); sx = I([0, 0.18, 0.5, 0.8, 1], [0.500, 0.440, 0.300, 0.130, 0.010])(t); sa = I([0, 0.18, 0.5, 0.8, 1], [1.45, 1.72, 2.18, 2.48, 2.62])(t); r = np.interp(t, [0, 0.14, 0.5, 1], [0.050, 0.080, 0.090, 0.100]); lift = np.interp(t, [0, 0.12, 0.5, 0.8, 1], [-0.030, 0.010, 0.020, 0.020, 0.018])
    y, z = skin(sx, sa, lift); C = np.stack([sx, y, z], 1); y1, z1 = skin(sx, sa, lift + 0.05); N = np.stack([0 * sx, y1 - y, z1 - z], 1); N /= np.linalg.norm(N, axis=1, keepdims=True); K = np.gradient(C, axis=0); K /= np.linalg.norm(K, axis=1, keepdims=True); N -= K * (N * K).sum(1, keepdims=True); N /= np.linalg.norm(N, axis=1, keepdims=True); B = np.cross(K, N); m = 16; q = np.arange(m + 1) * 2 * PI / m; hq = F.creases(43, 7, 0.16)
    TT, Q = np.meshgrid(t, q, indexing="ij"); over = np.sin(Q); w = r[:, None] * np.cos(Q); thick = r[:, None] * np.where(over > 0, 0.40 - 0.24 * np.clip((TT - 0.6) / 0.4, 0, 1), 0.16) * over + np.clip(over, 0, 1) * (0.020 * hq(TT * 0.8, w) + 0.016 * (np.abs(np.sin(TT * 15 + w * 14)) ** 0.7 - 0.5) * np.exp(-((TT - 0.50) / 0.24) ** 2)); g = F._grid(C[:, None] + B[:, None] * w[..., None] + N[:, None] * thick[..., None]); g.uv = np.stack([(w + 0.12) / 0.42, TT * 0.62 / 0.42], -1).reshape(-1, 2); v = g.v[g.q[8 * m + 4]]; g.q = g.q if np.dot(np.cross(v[1] - v[0], v[2] - v[0]), N[8]) > 0 else g.q[:, ::-1]; b.add(g, "master_robe", M, rnd=0.5)
    end = g.v[-(m + 1):-1]; b.add(tube(end, 0.0045, 5, closed=True), "linen_grey", M); b.add(Geo(np.vstack([end, [end.mean(0) + K[-1] * -0.05]]), t=[(i, (i + 1) % m, m) for i in range(m)] + [((i + 1) % m, i, m) for i in range(m)]), "robe_black", M)     # the cuff, nothing in it
    # standing collar; on the side of the wall the overlap with its knotted buttons
    k = np.array([0.598, 0.606, 0.655, 0.662, 0.655]); g = F._grid(np.stack([np.stack([0 * a + x + 0.010 * np.sin(a), skin(0.632, a, o)[0], skin(0.632, a, o)[1]], 1) for x, o in zip(k, (0.004, 0.010, 0.004, 0.0, -0.006))])); v = g.v[g.q[n + 7]]; g.q = g.q if np.dot(np.cross(v[1] - v[0], v[2] - v[0]), v.mean(0) - [v[:, 0].mean(), 0.11, 0.18]) > 0 else g.q[:, ::-1]; b.add(g, "robe_black", M)
    ex = np.linspace(0.57, -0.40, 26); seam = np.stack([ex, *skin(ex, edge(ex), 0.002)], 1); b.add(tube(seam, 0.0055, 5), "silk_gold", M); [b.add(ball(0.0085, seg=8, rings=5), "silk_gold", M, T(*seam[i])) for i in (3, 7, 14, 19)]
    # where a head should be: a roll of old linen, tied off at the neck and at the crown, on the pillow
    hx = np.array([0.612, 0.632, 0.648, 0.674, 0.708, 0.748, 0.788, 0.828, 0.863, 0.888, 0.903]); hr = np.array([0.060, 0.056, 0.062, 0.078, 0.0875, 0.0900, 0.0870, 0.0790, 0.0600, 0.0340, 0.0060]); hz = 0.182; H, Q = np.meshgrid(np.arange(len(hx)), np.arange(23) * 2 * PI / 22 - PI / 2, indexing="ij"); c, s = np.cos(Q), np.sin(Q); g1 = F.creases(44, 6, 0.10); d = 0.0045 * g1(hx[H] * 1.4, Q * 0.085) * np.clip(hr[H] / 0.07, 0, 1) + 0.0035 * np.sin(Q * 11) * np.exp(-((hx[H] - 0.640) / 0.028) ** 2); R = hr[H] + d
    g = F._grid(np.stack([hx[H], 0.110 + c * R * 0.94, hz + np.where(s < 0, 0.88, 1.0) * s * R], -1)); g.pc = np.stack([Q * 0.085, 0 * Q, hx[H]], -1).reshape(-1, 3); v = g.v[g.q[22 * 5 + 5]]; g.q = g.q if np.dot(np.cross(v[1] - v[0], v[2] - v[0]), v.mean(0) - [v[:, 0].mean(), 0.110, hz]) > 0 else g.q[:, ::-1]; b.add(g, "linen_grey", M, rnd=0.5); b.add(tube(np.stack([0 * a[:-1] + 0.654, 0.110 + 0.064 * np.cos(a[:-1]), hz + 0.066 * np.sin(a[:-1])], 1), 0.0042, 5, closed=True), "string", M)
    b.add(tube([(0.674 + 0.010 * i, 0.110 + 0.0865 - 0.00012 * (i - 7) ** 2, hz + 0.010 + 0.0045 * (-1) ** i) for i in range(15)], 0.0012, 4), "string", M); b.part()
    # 瓜皮帽: skullcap of six pieces, a red knob on top
    b.part(cap, name=["the master's cap", "瓜皮帽"], can=["lift"], sound="cloth", on=id); C = M @ T(0.770, 0.110, hz + 0.007) @ Ry(PI / 2 - 0.20); six = lambda t: 1 - 0.022 * np.abs(np.cos(3 * t)) ** 6; W = S(1.075, 1.075, 1.22)
    b.add(revolve([(0.0905, 0.002), (0.0915, 0.020), (0.0905, 0.036), (0.084, 0.062), (0.069, 0.084), (0.042, 0.099), (0.0, 0.104)], 36, wob=six), "cap_silk", C, W); b.add(revolve([(0.0, 0.099), (0.040, 0.094), (0.066, 0.080), (0.081, 0.059), (0.0870, 0.035), (0.0875, 0.004)], 24), "robe_black", C, W); b.add(revolve([(0.0870, 0.001), (0.0885, -0.0015), (0.0935, -0.001), (0.0945, 0.004), (0.0940, 0.017), (0.0915, 0.019)], 32), "robe_black", C, W); b.add(ball(0.0125, 0.0125, 0.0105, 12, 8), "tassel_red", C, W @ T(0, 0, 0.109)); b.add(rbox(0.020, 0.005, 0.015, 0.002, 1), "jade", C, W @ T(0, 0.0945, 0.013)); b.part()
    legs = I([-0.99, -0.95, -0.80, -0.60, -0.40, -0.30], [0.0, 0.130, 0.150, 0.195, 0.262, 0.30])                                                               # only pillows, but under the quilt they pass for legs
    def over(x, y):
        x = np.asarray(x, float); body = (x > -0.99) & (x < 0.635); q = np.clip(x, -0.66, 0.635); h = np.where(x < -0.30, legs(np.clip(x, -0.99, -0.30)), ft(q)); c = np.where(x < -0.30, 0.10 + 0.05 * np.clip((x + 0.30) / -0.6, 0, 1), fy(q)); w = np.where(x < -0.30, np.interp(x, [-0.95, -0.30], [0.24, 0.31]), fw(q)); return np.where(body, h * np.sqrt(np.clip(1 - ((y - c) / (w / 2 * 1.30)) ** 2, 0, 1)), 0.0)
    return over

def quilt_over(b, id, M, over, x0, x1, d, cloth, lining, seed=5, thick=0.045, gap=0.020):
    """The quilt spread over somebody: it follows the body `over`(x, y) and falls off it in long folds. The thrown back shape comes from the shared quilt, at the foot of the bed."""
    F.quilt(b, id, M @ T(x0 + 0.38, 0, 0), w=0.76, d=d, cloth=cloth, lining=lining, start="spread", hang=0.0, shapes=("back",), seed=seed, thick=0.05); about = dict(b.things[f"{id}.back"], values={k: F.QUILT[k] for k in ("spread", "back")}); b.things[f"{id}.back"] = dict(about, hidden=True); b.part(f"{id}.spread", **{**{k: v for k, v in about.items() if k != "hidden"}, "shown": ["spread"], "can": ["move", "mark"]})
    def base(x, y):
        soft = sum(over(x + q, y + r) for q in (-0.05, 0, 0.05) for r in (-0.05, 0, 0.05)) / 9; h = np.maximum(soft, over(x, y)); return h + gap * np.clip(h / 0.05, 0, 1) + 0.012 * np.clip(h / 0.1, 0, 1) * np.sin(x * 34 + y * 9) * np.clip(1 - h / 0.24, 0, 1) + 0.020 * np.clip(h / 0.12, 0, 1) * (np.abs(np.sin((x * 0.8 - y * 1.1) * 13 + 1.5 * np.sin(y * 7))) ** 0.6 - 0.6)
    r = np.random.default_rng(seed); P, C = F.pad(lambda v: x0 + 0.02 * v, lambda v: x1 + 0.05 * (v - .5) + 0.02 * np.sin(v * 6), [(d / 2, 0.0), (-d / 2, 0.0)], thick, seed + 2, base=base, amp=0.020, nu=34, nv=28); band = np.repeat((C[:-1, :, 0].mean(1) > x1 - 0.17)[:, None], P.shape[1] - 1, 1); F.laid(b, M, P, C, (cloth, ~band), (lining, band)); b.part()

def drape(b, id, M, x0, x1, z0, z1, cloth, tie, start="shut", seed=0, name=("bed curtain", "床帐")):
    """One curtain for one side of the bed, drawn from the post at x0 to x1, or tied to that post."""
    for shape in ("open", "shut"): b.part(f"{id}.{shape}", of=id, name=list(name), state="leaf", can=["open", "mark"] if shape == "shut" else ["open"], sound="cloth", shown=[shape], start=start, values={"open": "tied to its post", "shut": "drawn"}, **(dict(hidden=True) if shape != start else {})); F.curtain(b, M, x0, x1 if shape == "shut" else x0 + (x1 - x0) * 0.42, z0, z1 + (0 if shape == "shut" else 0.03), cloth, tie if shape == "open" else None, seed + (shape == "shut") * 11, 8 if shape == "shut" else 6)
    b.part()


# ------------------------------------------------------------------ beside and behind the bed
def night_lamp(b, id, M, on):
    """A little oil lamp on a stem in a brass saucer, with a ring to carry it by."""
    b.part(id, name=["night lamp", "夜灯"], can=["light", "lift"], sound="metal", on=on); add = lambda g, *m, mat=BRASS: b.add(g, mat, M, *m)
    add(revolve([(0.0, 0.002), (0.050, 0.0), (0.054, 0.003), (0.074, 0.014), (0.080, 0.020), (0.0785, 0.0225), (0.071, 0.0175), (0.052, 0.0085), (0.020, 0.0095), (0.013, 0.014), (0.0085, 0.024), (0.0125, 0.034), (0.0085, 0.044), (0.0075, 0.074), (0.012, 0.084), (0.030, 0.092), (0.041, 0.104), (0.0435, 0.114), (0.0415, 0.1145), (0.037, 0.105), (0.026, 0.097), (0.0, 0.095)], 28)); add(revolve([(0.0, 0.1055), (0.0375, 0.1055)], 20), mat="oil"); add(RING(0.0165, 0.0026, 14, 6), T(0.092, 0, 0.0235)); add(extrude([(0.036, 0.108), (0.050, 0.1125), (0.054, 0.117), (0.050, 0.1175), (0.036, 0.1145)], 0.013, 0.0015))
    add(tube([(0.0, 0.004, 0.1060), (0.022, 0.001, 0.1090), (0.040, 0, 0.1165), (0.050, 0, 0.1225)], 0.0020, 5), mat="wick"); add(revolve([(0.0, 0.0), (0.0052, 0.007), (0.0062, 0.014), (0.0038, 0.029), (0.0, 0.046)], 10), T(0.0515, 0, 0.1195), mat="flame"); b.part()

def wax_plugs(b, id, M, on):
    """Two lumps of beeswax, pinched flat, with the marks of nails."""
    b.part(id, name=["two lumps of beeswax", "两团蜜蜡"], can=["lift"], sound="stone", on=on)
    for x, y, t, k in ((0.0, 0.0, 0.3, 1.0), (-0.024, -0.003, 1.4, 0.92)): g = ball(0.0105 * k, 0.0092 * k, 0.0064 * k, 14, 8); b.add(g.warp(lambda v: v * [1, 1, 1] - np.stack([0 * v[:, 0], 0 * v[:, 0], (v[:, 2] > 0) * 0.0030 * (np.exp(-((v[:, 0] - 0.003) / 0.0014) ** 2) + np.exp(-((v[:, 0] + 0.004) / 0.0014) ** 2)) * (np.abs(v[:, 1]) < 0.006)], 1)), "beeswax", M, T(x, y, 0.0062 * k) @ Rz(t))
    b.part()

def folding_screen(b, id, M, n=3, w=0.355, h=1.52, bend=0.36, go=(0.80, 0.0)):
    """围屏 of three leaves, a faded landscape on its front. M: its middle. It hides what lies behind it until somebody pushes it aside."""
    b.part(id, name=["folding screen", "屏风"], state="pose", can=["move", "mark"], sound="wood", slide=slide(M, *go), values={"0": "stands before the gap beside the bed", "1": "pushed aside"}, covers="master.mat"); x = -n * w * math.cos(bend) / 2; f = 0.030; low = 0.42
    for i in range(n):
        s = 1 if i % 2 == 0 else -1; K = M @ T(x + i * w * math.cos(bend), -s * w * math.sin(bend) / 2, 0) @ Rz(s * bend) @ T(0.004, 0, 0); W = w - 0.008; add = lambda g, *m, mat=WOOD, **k: b.add(g, mat, K, *m, **k)
        [add(hewn(f, 0.024, h, 0.006, 0.0005, 0.0008, step=0.5, chips=1, checks=1, grain="z"), T(q, 0, h / 2)) for q in (f / 2, W - f / 2)]; [add(rbox(W - 2 * f + 0.002, 0.020, k, 0.004, 1, "x"), T(W / 2, 0, z)) for z, k in ((h - f / 2, f), (low, f), (0.115, f))]
        add(rbox(W - 2 * f + 0.004, 0.008, low - 0.115 - f + 0.004, 0.001, 1, "z"), T(W / 2, 0, (low + 0.115) / 2)); add(rbox(W - 2 * f - 0.035, 0.016, low - 0.115 - f - 0.035, 0.005, 1, "z"), T(W / 2, 0, (low + 0.115) / 2)); add(F.apron(W - 2 * f, 0.055, 0.022, 0.014), T(W / 2, 0, 0.100))
        ph = h - f - low - f / 2; pw = W - 2 * f; u0 = 0.27 + 0.235 * i; F.picture(b, K @ T(W / 2, -0.004, low + f / 2 + ph / 2), pw + 0.004, ph + 0.004, "master_screen", at=(u0, 0.02, u0 + 0.232, 0.86), wave=0.0012, back="room_paper", seed=i)
    b.part()

def trip_bells(b, id, p, q, n=4):
    """A string from the wall to the bed post, a hand above the floor, with little brass bells: nobody could come round the bed without waking him."""
    b.part(id, name=["string of little bells", "绊铃"], can=["strike", "lift"], sound="metal", loud=True, reach=1.8); p, q = np.array(p, float), np.array(q, float); t = np.linspace(0, 1, 13); L = p + (q - p) * t[:, None] - np.array([0, 0, 0.018]) * np.sin(t * PI)[:, None]; b.add(tube(L, 0.0017, 5), "tassel_red"); b.add(tube([p + (0.014, 0, 0.002), p - (0.030, 0, 0.0)], 0.0030, 6), "iron")
    b.add(ball(0.0045, seg=6, rings=4), "tassel_red", T(*q))
    for i in range(n): k = (i + 0.8) / (n + 0.6); at = p + (q - p) * k - np.array([0, 0, 0.018 * math.sin(k * PI)]); b.add(RING(0.0038, 0.0009, 8, 4), "brass", T(*at) @ T(0, 0, -0.004)); b.add(revolve([(0.0, -0.0145), (0.006, -0.0135), (0.0112, -0.0085), (0.0126, -0.0025), (0.0138, 0.0), (0.0126, 0.0025), (0.0112, 0.0085), (0.006, 0.0130), (0.0, 0.0145)], 14), "brass", T(*at) @ T(0, 0, -0.021) @ Rz(i * 1.3)); b.add(rbox(0.0200, 0.0024, 0.004, 0.0005), "soot", T(*at) @ T(0, 0, -0.0342) @ Rz(i * 1.3))
    b.part()

def scroll(b, id, M, w=0.54, h=1.30, art=(0.40, 0.533)):
    """Hanging scroll with the character for long life. M: the middle of its upper stick, on the wall."""
    b.part(id, name=["scroll: long life", "寿字挂轴"], can=["read", "mark"], sound="paper"); g = sheet(lambda U, V: ((U - .5) * w, -0.004 - 0.010 * (1 - V) + 0.0022 * np.sin(U * 5 + 1) * np.sin(V * 9), -h * (1 - V)), 8, 12); g.pc = g.v.copy(); g.uv = None; b.add(g, "master_mount", M, rnd=0.5)
    y = lambda z: -0.004 + 0.010 * z / h; cz = -0.62; F.picture(b, M @ T(0, y(cz) - 0.0045, cz) @ Rx(-0.0075), *art, "master_views", at=(0.5 + 0.0665, 0.004, 1.0 - 0.0615, 0.496), wave=0.0010); [b.add(rbox(0.030, 0.0016, -(cz + art[1] / 2) - 0.004, 0.0005, 1, "z"), "silk_gold", M, T(s * w * 0.18, y(-0.18) - 0.0022, (cz + art[1] / 2) / 2)) for s in (-1, 1)]
    b.add(tube([(-w / 2 - 0.012, -0.006, 0.004), (w / 2 + 0.012, -0.006, 0.004)], 0.0085, 8), WOOD, M); b.add(tube([(-w / 2 - 0.006, -0.018, -h), (w / 2 + 0.006, -0.018, -h)], 0.0150, 10), "master_mount", M); [b.add(revolve([(0.0125, 0.0), (0.0175, 0.004), (0.0175, 0.022), (0.013, 0.027), (0.0, 0.028)], 12).at(Ry(s * PI / 2)), WOOD, M, T(s * (w / 2 + 0.004), -0.018, -h)) for s in (-1, 1)]
    b.add(tube([(-w * 0.32, -0.006, 0.012), (0, -0.006, 0.095), (w * 0.32, -0.006, 0.012)], 0.0016, 4), "string", M); b.add(tube([(0, 0.012, 0.094), (0, -0.016, 0.098)], 0.0030, 6), "iron", M); b.part()

def clock_pin(b, id, places):
    """The brass pin that stops the clock in the living room, for the task that asks for it. The game shows it in one of three places; until then it is nowhere. places: name -> (frame, what it lies on, words)."""
    for k, (M, on, words) in places.items():
        b.part(f"{id}.{k}", of=id, name=["brass clock pin", "铜插销"], state="pose", can=["lift"], sound="metal", shown=[k], values={"away": "not here tonight", **{q: w for q, (_, _, w) in places.items()}}, **(dict(on=on) if on else {})); R = M @ T(0, 0, 0.0042) @ Ry(PI / 2)
        b.add(revolve([(0.0, -0.040), (0.0016, -0.038), (0.0030, -0.030), (0.0034, 0.018), (0.0062, 0.020), (0.0062, 0.0235), (0.0034, 0.025), (0.0030, 0.030)], 9), BRASS, R); b.add(RING(0.0062, 0.0015, 10, 5), BRASS, M, T(0.0355, 0, 0.0030) @ Rx(PI / 2 - 0.15)); b.add(tube([(-0.028, -0.0068, 0.0042), (-0.028, 0.0068, 0.0042)], 0.0014, 5), BRASS, M)
    b.part(); begin(b, id, "away")

def spittoon(b, id, M):
    b.part(id, name=["spittoon", "痰盂"], state="pose", can=["move", "strike", "search"], sound="metal", loud=True, slide=slide(M, 0.0, -0.22), values={"0": "beside the desk", "1": "kicked away"}, holds=[room_in(M, (0, 0, 0.066), (0.085, 0.085, 0.06))]); b.add(revolve([(0.0, 0.004), (0.060, 0.0), (0.066, 0.004), (0.060, 0.014), (0.082, 0.040), (0.093, 0.075), (0.084, 0.110), (0.050, 0.134), (0.041, 0.148), (0.050, 0.166), (0.088, 0.186), (0.095, 0.189), (0.094, 0.1925), (0.086, 0.190), (0.046, 0.168), (0.0375, 0.148), (0.047, 0.131), (0.080, 0.108), (0.0895, 0.075), (0.078, 0.042), (0.052, 0.013), (0.0, 0.011)], 28), BRASS, M); b.part()

def cane(b, id, foot, head):
    """A gnarled walking stick that leans on the wall."""
    b.part(id, name=["walking stick", "拐杖"], can=["lift", "strike"], sound="wood"); p, q = np.array(foot, float), np.array(head, float); L = np.linalg.norm(q - p); z = (q - p) / L; x = np.cross([0, 1, 0], z); x /= np.linalg.norm(x); M = kit.frame(p, x, np.cross(z, x), z); t = np.linspace(0, 1, 15); w = np.stack([0.007 * np.sin(t * 11), 0.006 * np.sin(t * 8 + 1), t * (L - 0.02)], 1); r = 0.0115 + 0.0025 * t + 0.0022 * np.abs(np.sin(t * 17)) ** 6
    b.add(tube(w, r, 9), "elm", M); e = w[-1]; h = np.array([(0.0, -0.030, -0.018), (0.001, -0.018, 0.004), (0.0, 0.006, 0.014), (0.0, 0.034, 0.012), (0.0, 0.060, -0.002), (0.0, 0.075, -0.016)]) + e; b.add(tube(h, [0.012, 0.0165, 0.0185, 0.0165, 0.015, 0.011], 9), "elm", M); b.add(revolve([(0.0, 0.0), (0.0115, 0.0), (0.013, 0.004), (0.013, 0.030), (0.0125, 0.032)], 10), "iron", M); b.part()

def bottle(b, id, M):
    b.part(id, name=["clay bottle", "陶瓶"], can=["lift", "strike"], sound="china"); b.add(revolve([(0.0, 0.003), (0.040, 0.0), (0.045, 0.006), (0.056, 0.050), (0.055, 0.090), (0.040, 0.122), (0.020, 0.140), (0.0165, 0.168), (0.0215, 0.178), (0.019, 0.180), (0.0125, 0.168), (0.0125, 0.140), (0.0, 0.138)], 22), "clay_pot", M); b.part()

def spectacle_case(b, id, M, on):
    """Case of dark brocade with a worn clasp; the son's note lies inside. The lid turns up."""
    w, d, h, t = 0.170, 0.062, 0.017, 0.0035; b.part(id, name=["spectacle case", "眼镜盒"], can=["lift", "search"], sound="cloth", on=on); add = lambda g, *m, mat="master_case": b.add(g, mat, M, *m); [add(rbox(w, t, h, 0.0014, 1, "x"), T(0, s * (d - t) / 2, h / 2)) for s in (-1, 1)]; [add(rbox(t, d - 2 * t, h, 0.0014, 1, "y"), T(s * (w - t) / 2, 0, h / 2)) for s in (-1, 1)]; add(rbox(w - 0.004, d - 0.004, 0.003, 0.0008, 1, "x"), T(0, 0, 0.0016)); add(box(w - 0.010, d - 0.010, 0.002), T(0, 0, 0.0042), mat="quilt_red"); add(rbox(0.018, 0.003, 0.010, 0.001), T(0, -d / 2 - 0.0012, h - 0.006), mat=BRASS)
    b.part(f"{id}.lid", of=id, state="leaf", can=["open"], sound="cloth", on=id, hinge=turn_about(M, (0, d / 2, h + 0.0006), (1, 0, 0), -1.25)); g = rbox(w + 0.001, d + 0.001, 0.0085, 0.0032, 2, "x"); add(g.warp(lambda v: v + np.stack([0 * v[:, 0], 0 * v[:, 0], (v[:, 2] > 0) * 0.0035 * np.cos(v[:, 0] / w * 2.8) * np.cos(v[:, 1] / d * 2.8)], 1)), T(0, 0, h + 0.0052)); add(rbox(0.016, 0.0028, 0.012, 0.001), T(0, -d / 2 - 0.0022, h + 0.001), mat=BRASS)
    b.part(f"{id}.note", name=["red note", "红纸条"], can=["read", "lift"], sound="paper", on=id); paper(b, M @ T(0, 0, 0.0075) @ Rz(PI / 2) @ Rx(-PI / 2), 0.050, 0.150, "note", wave=0.0005); b.part()
