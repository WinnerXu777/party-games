"""Everything of the living room but the dining table: back screen, side table with clock, vase and empty mirror stand, armchairs, portraits, lanterns, brazier, the pillar with the heights, and the small things. House axes, metres."""
import math
import bpy
import numpy as np
from family_house import furniture as F, plan as P
from family_house.shell import RING, bar, lattice
from family_house.wear import hewn
from living_room.dining import F_spline as spline, W, DARK, glaze
from living_room import portraits as FACES
from living_room.papers import SHEET, cut
from opera_stage import kit, props
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, around, ball, extrude, frame, join, rbox, revolve, room_in, scrollwork, sheet, tube, turn_about

PI = math.pi; R = np.random.default_rng(5); on = lambda name: dict(mat=SHEET[name][0], at=cut(name))
SCREEN = 5.0                                                        # the back screen stands between the two pillars
SIDE = T(0.0, 4.715, 0); SIDE_TOP = 0.88                              # the long side table
CHAIRS = {1: T(-1.345, 4.655, 0), 2: T(1.345, 4.655, 0)}              # armchairs; the master's is the one in the east
LANTERNS = {1: T(-1.975, 4.52, 0), 2: T(1.975, 4.52, 0)}
BRAZIER = T(-2.02, 3.42, 0) @ Rz(0.3); CUPBOARD = T(0.0, 6.355, 0); JAR = T(1.74, 6.40, 0); TEA = T(-2.65, 0.935, 0) @ Rz(PI); STAND = T(3.52, 1.10, 0)
GUESTS = {3: T(-3.565, 2.05, 0) @ Rz(PI / 2), 4: T(-3.565, 3.33, 0) @ Rz(PI / 2), 5: T(3.565, 2.06, 0) @ Rz(-PI / 2)}; SMALL = {1: T(-3.62, 2.69, 0) @ Rz(PI / 2), 2: T(3.62, 2.66, 0) @ Rz(-PI / 2)}      # chairs and tea tables along the walls. The wall at the peephole (y 3.30, 0.84 high) stays free
WEST, EAST = -3.9, 3.9; PORTRAIT = {2: (WEST, 1.45), 1: (WEST, 2.60), 3: (WEST, 3.75), 4: (EAST, 3.95), 5: (EAST, 2.60), 6: (EAST, 1.45)}; HANG = 1.80      # wall, y; height of their middles

def bars(b, M, lines, mat, t=0.016, d=0.020):
    """Fretwork: straight bars from point to point in the XZ plane of M."""
    b.add(join([bar(p, q, t, d) for L in lines for p, q in zip(L[:-1], L[1:])]), mat, M)

def nice(b, M, w, d, h0, h1, mat, out=0.018):
    """A moulded edge round a rectangle, from h0 to h1."""
    b.add(around(w / 2, d / 2, [(-0.02, h0), (0.0, h0), (out * 0.55, h0 + (h1 - h0) * 0.30), (out * 0.45, h0 + (h1 - h0) * 0.42), (out, h0 + (h1 - h0) * 0.62), (out, h1 - 0.004), (out - 0.004, h1), (-0.05, h1)], 0.8), mat, M)


# ------------------------------------------------------------------ the back screen
def screen(b):
    """太师壁: boards in the middle with the scroll and the couplet; on both sides a carved window, of which the western one opens to the back. Over it the name of the hall."""
    M = T(0, SCREEN, 0); add = lambda g, *m, mat=DARK, **k: b.add(g, mat, M, *m, **k); X = (-2.325, -1.60, 1.60, 2.325); H = 2.36
    b.part("living.back_screen", name=["back screen", "太师壁"], can=["mark", "strike"], sound="wood")
    for x in X: add(hewn(0.075, 0.090, H, 0.010, 0.0007, 0.0010, step=0.6, chips=2, checks=1, grain="z"), T(x, 0, H / 2))
    add(hewn(4.70, 0.100, 0.085, 0.010, 0.0008, 0.0012, step=0.7, chips=2, checks=1, grain="x"), T(0, 0, H - 0.030)); add(hewn(4.60, 0.110, 0.110, 0.012, 0.0010, 0.0015, step=0.7, chips=3, checks=2, grain="x"), T(0, 0, 0.055))
    n = 4; w = (3.20 - 0.075) / n; z0, z1, mid = 0.110, H - 0.072, 0.60
    for i in range(n):                                              # four leaves of boards. Below, a carved panel in each
        x = -1.5625 + (i + 0.5) * w; f = 0.052
        for s in (-1, 1): add(rbox(f, 0.044, z1 - z0, 0.006, 1, "z"), T(x + s * (w / 2 - f / 2 - 0.0012), 0, (z0 + z1) / 2))
        for z in (z0 + f / 2, mid, z1 - f / 2): add(rbox(w - 2 * f, 0.040, f, 0.005, 1, "x"), T(x, 0, z))
        add(rbox(w - 2 * f + 0.004, 0.016, z1 - mid - f, 0.002, 1, "z"), T(x, 0.004, (z1 + mid) / 2), mat="panel_dark"); add(rbox(w - 2 * f + 0.004, 0.014, mid - z0 - 1.5 * f, 0.002, 1, "x"), T(x, 0.006, (z0 + f + mid - f / 2) / 2), mat="panel_dark"); add(scrollwork(w - 2 * f - 0.07, 0.24, 2, 0.0095, 6), T(x, -0.006, (z0 + f + mid - f / 2) / 2) @ S(1 if i % 2 else -1, 1, 1)); add(rbox(w - 2 * f - 0.02, 0.012, 0.012, 0.002, 1, "x"), T(x, -0.006, mid - f / 2 - 0.016)); add(rbox(w - 2 * f - 0.02, 0.012, 0.012, 0.002, 1, "x"), T(x, -0.006, z0 + f + 0.016))
    for z in (0.78, 1.62): add(hewn(3.14, 0.034, 0.060, 0.008, 0.0010, 0.0016, step=0.6, chips=2, checks=1, grain="x"), T(0, 0.036, z)); [add(rbox(0.040, 0.030, 0.150, 0.006, 1, "z"), T(-1.5625 + (i + 0.5) * w + 0.1, 0.062, z), Ry(0.10 * (-1) ** i)) for i in range(n)]        # battens and wedges on the back
    lo, hi = 0.655, H - 0.080
    for s in (-1, 1):                                               # the two windows, over a low panel
        x0, x1 = sorted((s * 1.6375, s * 2.2875)); w = x1 - x0; m = (x0 + x1) / 2; f = 0.05
        for q in (x0 + f / 2, x1 - f / 2): add(rbox(f, 0.044, lo - 0.06 - z0, 0.006, 1, "z"), T(q, 0, (z0 + lo - 0.06) / 2))
        for z in (z0 + f / 2, lo - 0.06 - f / 2): add(rbox(w - 2 * f, 0.040, f, 0.005, 1, "x"), T(m, 0, z))
        add(rbox(w - 2 * f + 0.004, 0.014, lo - 0.05 - z0 - 2 * f, 0.002, 1, "x"), T(m, 0.004, (z0 + lo - 0.06) / 2), mat="panel_dark"); add(scrollwork(w - 2 * f - 0.05, 0.22, 2, 0.0095, 6), T(m, -0.008, (z0 + lo - 0.06) / 2) @ S(s, 1, 1)); add(rbox(w, 0.130, 0.048, 0.010, 2, "x"), T(m, 0.010, lo - 0.036))
        if s > 0: wing(b, M, m, w - 0.004, lo, hi, DARK)
    b.part("living.back_screen.leafW", of="living.back_screen", name=["window in the back screen", "太师壁西扇"], state="leaf", can=["open"], sound="wood", hinge=turn_about(M, (-2.2855, 0.022, 0), (0, 0, 1), 1.75), start="shut"); wing(b, M, -1.9625, 0.644, lo + 0.005, hi, DARK); F.plate_and_ring(b, M @ T(-1.665, -0.0235, 1.36), 0.026)
    b.part("living.name_board", name=["name board: Hall of the Five Blessings", "匾额 五福堂"], can=["move", "strike"], state="pose", sound="wood", loud=True, hinge=turn_about(T(0, 4.86, 2.835), (-0.68, 0, 0), (0, 1, 0), 0.13), values={"0": "straight", "1": "one hook has given way"}); B = T(0, 4.800, 2.655) @ Rx(0.30); bw, bh = 1.44, 0.4245
    b.add(rbox(bw + 0.02, 0.026, bh + 0.02, 0.003), "lacquer_black", B, T(0, 0.016, 0)); F.picture(b, B, bw, bh, wave=0, **on("board"))
    for s in (-1, 1): b.add(rbox(bw + 0.13, 0.046, 0.062, 0.012, 2, "x"), DARK, B, T(0, 0.006, s * (bh / 2 + 0.028))); b.add(rbox(0.062, 0.046, bh, 0.012, 2, "z"), DARK, B, T(s * (bw / 2 + 0.028), 0.006, 0)); b.add(tube([(s * 0.62, 0.030, bh / 2 + 0.045), (s * 0.62, 0.038, bh / 2 + 0.095), (s * 0.62, 0.075, bh / 2 + 0.115)], 0.007, 6), "iron", B)
    b.part(); [b.add(rbox(0.055, 0.115, 0.050, 0.010, 2), DARK, T(s * 0.52, 4.905, 2.425)) for s in (-1, 1)]
    scroll(b); couplet(b)

def wing(b, M, x, w, lo, hi, mat):
    """One carved window: frame and lattice, a small carved panel at its foot."""
    h = hi - lo; b.add(lattice(w, h - 0.24, "step", 0.040, 3), mat, M, T(x, 0, lo + 0.24 + (h - 0.24) / 2)); [b.add(rbox(0.040, 0.036, 0.245, 0.004, 1, "z"), mat, M, T(x + s * (w / 2 - 0.020), 0, lo + 0.1225)) for s in (-1, 1)]; b.add(rbox(w - 0.08, 0.036, 0.040, 0.004, 1, "x"), mat, M, T(x, 0, lo + 0.020)); b.add(rbox(w - 0.078, 0.012, 0.170, 0.002, 1, "x"), "panel_dark", M, T(x, 0.004, lo + 0.1225)); b.add(scrollwork(w - 0.13, 0.125, 2, 0.007, 5), mat, M, T(x, -0.006, lo + 0.1225))

def scroll(b):
    """The painting in the middle: green mountains on silk, from the courtyard's screen, hung from a nail and rolled up a little at the foot."""
    M = T(0, SCREEN - 0.030, 0); w, h, top = 0.80, 1.22, 2.21; mw = w + 0.13
    b.part("living.scroll", name=["painted scroll", "中堂画"], can=["move", "mark"], state="pose", sound="paper", hinge=turn_about(M, (0, 0, top), (0, 1, 0), 0.07), values={"0": "straight", "1": "crooked"}, pivot="top"); z = top - 0.16 - h / 2
    b.add(F_flat(sheet(lambda U, V: ((U - 0.5) * mw, 0.0015 - 0.004 * np.sin(V * 9) * np.sin(U * PI), 0.645 + V * (top - 0.645)), 6, 14)), "silk_dull", M); F.picture(b, M @ T(0, -0.0062, z), w, h, "scroll_old", at=(0.535, 0.005, 0.935, 0.995), wave=0.0012)
    b.add(tube([(-mw / 2 - 0.02, 0, top), (mw / 2 + 0.02, 0, top)], 0.008, 8), DARK, M); b.add(tube([(-mw / 2 - 0.005, -0.012, 0.645), (mw / 2 + 0.005, -0.012, 0.645)], 0.0165, 12), "silk_dull", M); [b.add(revolve([(0.0, 0.0), (0.0125, 0.0), (0.015, 0.012), (0.021, 0.030), (0.019, 0.040), (0.0, 0.043)], 14).at(Ry(s * PI / 2)), W, M, T(s * (mw / 2 + 0.003), -0.012, 0.645)) for s in (-1, 1)]
    b.add(tube([(-0.22, 0, top + 0.004), (0, -0.002, top + 0.055), (0.22, 0, top + 0.004)], 0.0022, 5), "rope", M); b.part(); b.add(tube([(0, 0.008, top + 0.052), (0, -0.012, top + 0.056)], 0.003, 6), "iron", M)

def F_flat(g): g.pc = g.v.copy(); g.uv = None; return g

def couplet(b):
    """Two boards of black lacquer. The first line hangs on the right: 入座皆亲眷 (whoever sits down is family), 开门是故人 (whoever opens the door is an old friend)."""
    for k, x, name in (("right", 0.785, "上联"), ("left", -0.785, "下联")):
        w, h = 0.185, 0.185 * 1024 / 150; M = T(x, SCREEN - 0.042, 2.215 - h / 2); b.part(f"living.couplet.{k}", name=["couplet board, " + k, "楹联 " + name], can=["move", "strike"], state="pose", sound="wood", hinge=turn_about(M, (0, 0, h / 2), (0, 1, 0), 0.09), values={"0": "straight", "1": "crooked"}, pivot="top"); b.add(rbox(w + 0.012, 0.018, h + 0.012, 0.005, 2, "z"), "lacquer_black", M, T(0, 0.0105, 0)); F.picture(b, M @ Ry(PI / 2), h, w, wave=0, **on(k)); b.add(RING(0.013, 0.0022, 12, 5), "brass", M, T(0, 0.004, h / 2 + 0.012))
    b.part()


# ------------------------------------------------------------------ side table, clock, vase, mirror stand
def side_table(b):
    """条案: long table with ends that turn up, two openwork trestles and a drawer hidden in the apron."""
    M = SIDE; L, D, h = 2.03, 0.40, SIDE_TOP; add = lambda g, *m, mat=W, **k: b.add(g, mat, M, *m, **k)
    b.part("living.side_table", name=["long side table", "条案"], can=["mark", "strike"], sound="wood"); [add(hewn(L - 0.06, D / 2 - 0.0008, 0.042, 0.005, 0.0004, 0.0006, step=0.5, chips=1, grain="x"), T(0, s * D / 4, h - 0.021)) for s in (-1, 1)]; nice(b, M, L - 0.06, D, h - 0.046, h - 0.004, W, 0.010)
    for s in (-1, 1): p = [(-0.030, -0.042), (0.012, -0.042), (0.040, -0.020), (0.046, 0.020), (0.034, 0.052), (0.020, 0.044), (0.018, 0.012), (0.004, 0.0), (-0.030, 0.0)]; add(extrude([(s * x, z) for x, z in p], D + 0.012, 0.004, "z"), T(s * (L / 2 - 0.035), 0, h))
    zx = 0.72
    for s in (-1, 1):                                               # trestles
        for y in (-1, 1): add(hewn(0.052, 0.046, h - 0.045, 0.010, 0.0005, 0.0008, step=0.5, chips=1, checks=1, grain="z"), T(s * zx, y * (D / 2 - 0.055), (h - 0.045) / 2 + 0.020)); add(brace_(0.17, 0.105), T(s * (zx - 0.024), y * (D / 2 - 0.040), h - 0.046) @ S(-s, 1, 1)); add(brace_(0.17, 0.105), T(s * (zx + 0.024), y * (D / 2 - 0.040), h - 0.046) @ S(s, 1, 1))
        add(rbox(0.066, D - 0.010, 0.046, 0.012, 2, "y"), T(s * zx, 0, 0.023)); Q = M @ T(s * zx, 0, 0) @ Rz(PI / 2); b.add(rbox(D - 0.15, 0.026, 0.030, 0.005, 1, "x"), W, Q, T(0, 0, 0.12)); b.add(rbox(D - 0.15, 0.026, 0.030, 0.005, 1, "x"), W, Q, T(0, 0, h - 0.16)); b.add(lattice(D - 0.15, h - 0.31, "step", 0.020, 2), W, Q, T(0, 0, (h - 0.04) / 2))
    for y in (-1, 1): [add(rbox(zx - 0.246, 0.020, 0.070, 0.004, 1, "x"), T(s * (0.222 + (zx - 0.246) / 2), y * (D / 2 - 0.040), h - 0.081)) for s in (-1, 1)]; y > 0 and add(rbox(0.444, 0.020, 0.070, 0.004, 1, "x"), T(0, y * (D / 2 - 0.040), h - 0.081))
    add(rbox(0.46, D - 0.10, 0.008, 0.002, 1, "x"), T(0, 0.0, h - 0.122), mat="plank"); [add(rbox(0.010, D - 0.10, 0.075, 0.002, 1, "y"), T(s * 0.226, 0, h - 0.083), mat="plank") for s in (-1, 1)]
    b.part("living.side_table.drawer", of="living.side_table", name=["hidden drawer", "暗抽屉"], state="leaf", can=["open", "search"], sound="wood", slide=[0, -0.22, 0], on="living.side_table", holds=[room_in(M, (0, 0.01, h - 0.082), (0.38, 0.22, 0.040))]); d = D - 0.13
    add(rbox(0.440, 0.018, 0.066, 0.004, 1, "x"), T(0, -(D / 2 - 0.041), h - 0.081)); add(scrollwork(0.34, 0.046, 3, 0.0045, 5), T(0, -(D / 2 - 0.030), h - 0.081)); add(rbox(0.424, d, 0.006, 0.001, 1, "x"), T(0, 0.012, h - 0.112), mat="plank"); [add(rbox(0.008, d, 0.052, 0.001, 1, "y"), T(s * 0.210, 0.012, h - 0.086), mat="plank") for s in (-1, 1)]; add(rbox(0.424, 0.008, 0.052, 0.001, 1, "x"), T(0, 0.012 + d / 2, h - 0.086), mat="plank"); b.part()

def brace_(w, h):
    a = np.linspace(0, 1, 12); low = [(w * (1 - t), -h * (0.16 + 0.84 * t ** 1.7) - 0.010 * math.sin(t * 3 * PI)) for t in a[::-1]]; return extrude([(0, 0), (0, -h), *low[1:], (w, 0)], 0.018, 0.004)

def clock(b):
    """座钟: an English bracket clock in a rosewood case. Door with a brass bezel and a small carved window, behind it the pendulum; hollow behind the works. It strikes, and it is loud."""
    M = SIDE @ T(0.0, 0.020, SIDE_TOP); w, d, h = 0.300, 0.170, 0.400; add = lambda g, *m, mat=W, **k: b.add(g, mat, M, *m, **k); t = 0.012; zd, rd = 0.262, 0.098
    b.part("living.clock", name=["clock", "座钟"], can=["search", "strike", "lift"], sound="wood", loud=True, holds=[room_in(M, (0, 0.028, 0.120), (0.22, 0.070, 0.10))]); nice(b, M, w + 0.012, d + 0.012, 0.012, 0.050, W, 0.022); add(rbox(w + 0.03, d + 0.03, 0.020, 0.004, 1, "x"), T(0, 0, 0.022)); [add(ball(0.017, 0.017, 0.011, 12, 6), T(sx * w * 0.46, sy * d * 0.44, 0.0085), mat="brass") for sx in (-1, 1) for sy in (-1, 1)]
    for s in (-1, 1): add(rbox(t, d, h - 0.05, 0.003, 1, "z"), T(s * (w / 2 - t / 2), 0, 0.05 + (h - 0.05) / 2)); add(rbox(0.018, 0.018, h - 0.08, 0.005, 2, "z"), T(s * (w / 2 - 0.006), -d / 2 + 0.004, 0.05 + (h - 0.06) / 2)); add(rbox(0.004, 0.09, 0.14, 0.001), T(s * (w / 2 + 0.001), 0.005, 0.24), mat="brass"); add(tube([(s * (w / 2 + 0.002), -0.026, 0.345), (s * (w / 2 + 0.018), -0.026, 0.335), (s * (w / 2 + 0.020), 0, 0.318), (s * (w / 2 + 0.018), 0.026, 0.335), (s * (w / 2 + 0.002), 0.026, 0.345)], 0.0035, 6), mat="brass")
    add(rbox(w - 2 * t, 0.010, h - 0.06, 0.002, 1, "z"), T(0, d / 2 - 0.006, 0.05 + (h - 0.05) / 2)); add(rbox(w - 2 * t, d - 0.012, 0.010, 0.002, 1, "x"), T(0, 0, 0.055)); nice(b, M, w, d, h - 0.004, h + 0.026, W, 0.020)
    prof = [(1.0, 0.0), (0.98, 0.012), (0.86, 0.034), (0.66, 0.052), (0.52, 0.060), (0.50, 0.072), (0.0, 0.074)]; k = 9                 # the bell-shaped top
    for (a, z0), (c, z1) in zip(prof[:-2], prof[1:-1]): add(around(w / 2 * a, d / 2 * a, [(0.0, h + 0.026 + z0), (w / 2 * (c - a) * 0.6, h + 0.026 + z1)], 0.8))
    add(rbox(w * 0.52, d * 0.56, 0.008, 0.002, 1, "x"), T(0, 0, h + 0.098)); add(revolve([(0.0, 0.0), (0.012, 0.0), (0.008, 0.008), (0.016, 0.020), (0.014, 0.032), (0.005, 0.042), (0.0, 0.050)], 14), T(0, 0, h + 0.101), mat="brass"); [add(revolve([(0.0, 0.0), (0.009, 0.0), (0.006, 0.006), (0.011, 0.015), (0.008, 0.024), (0.0, 0.034)], 12), T(sx * (w / 2 - 0.008), sy * (d / 2 - 0.008), h + 0.024), mat="brass") for sx in (-1, 1) for sy in (-1, 1)]
    y0 = -d / 2 + 0.036; add(rbox(w - 2 * t - 0.002, 0.006, h - 0.182, 0.001), T(0, y0 + 0.004, 0.155 + (h - 0.16) / 2 + 0.008), mat="brass"); face(b, M @ T(0, y0 - 0.0010, zd), rd + 0.003)       # the plate with the face; below it one looks at the pendulum
    b.part("living.clock.door", of="living.clock", name=["door of the clock", "钟门"], state="leaf", can=["open", "break"], sound="wood", on="living.clock", hinge=turn_about(M, (-w / 2 + t + 0.004, -d / 2 + 0.003, 0), (0, 0, 1), -2.0)); fr = w - 2 * t - 0.004; f = 0.022; y = -d / 2 + 0.007
    for s in (-1, 1): add(rbox(f, 0.012, h - 0.072, 0.003, 1, "z"), T(s * (fr / 2 - f / 2), y, 0.064 + (h - 0.072) / 2))
    [add(rbox(fr - 2 * f, 0.012, f, 0.003, 1, "x"), T(0, y, z)) for z in (0.064 + f / 2, 0.146, h - 0.008 - f / 2)]; add(join([RING_(rd + 0.004, 0.0065, 44)]), T(0, y - 0.002, zd), mat="brass")
    for sx in (-1, 1):                                              # fretted corners round the bezel, and in the window below
        for sz in (-1, 1): add(corner(rd + 0.006, fr / 2 - f, (h - 0.030 - zd) if sz > 0 else (zd - 0.157)), T(0, y + 0.002, zd) @ S(sx, 1, sz))
    bars(b, M @ T(0, y, 0.115), [[(-0.10, -0.019), (-0.055, -0.019), (-0.055, 0.019), (-0.10, 0.019)], [(0.10, -0.019), (0.055, -0.019), (0.055, 0.019), (0.10, 0.019)]], W, 0.0045, 0.006); add(ball(0.006, seg=8, rings=5), T(fr / 2 - f / 2, y - 0.009, 0.20), mat="brass")
    b.part("living.clock.pendulum", name=["pendulum", "钟摆"], can=["move"], state="pose", sound="metal", on="living.clock", pivot=[float(v) for v in (M @ [0, y0 + 0.014, 0.245, 1])[:3]], poses={"0": F.pose(), "1": F.pose(M, (0, 1, 0), 0.25), "2": F.pose(M, (0, 1, 0), -0.25)}, start="0", values={"0": "hangs still", "1": "swung to one side", "2": "swung to the other side"}); add(rbox(0.004, 0.002, 0.135, 0.0005), T(0, y0 + 0.014, 0.178), mat="brass"); add(revolve([(0.0, -0.005), (0.016, -0.004), (0.0205, 0.0), (0.016, 0.004), (0.0, 0.005)], 24).at(Rx(PI / 2)), T(0, y0 + 0.014, 0.105), mat="brass")
    mid = M @ T(0, y0 - 0.004, zd); hand = lambda L, wd, a: extrude([(-wd * 0.35, -L * 0.16), (wd * 0.35, -L * 0.16), (wd * 0.4, 0), (wd * 0.35, L * 0.55), (wd, L * 0.68), (0, L), (-wd, L * 0.68), (-wd * 0.35, L * 0.55), (-wd * 0.4, 0)], 0.0016, 0.0003).at(Ry(a))
    b.part("living.clock.hands", name=["hands of the clock", "钟针"], can=["move"], state="pose", sound="metal", on="living.clock", hinge=turn_about(mid, (0, 0, 0), (0, 1, 0), PI / 6), start="0", values={"0": "five minutes to twelve", "1": "twelve"}); b.add(hand(0.074, 0.0045, -PI / 6), "soot", mid, T(0, -0.0045, 0)); b.add(revolve([(0.0, 0.0), (0.0065, 0.0), (0.005, 0.004), (0.0, 0.005)], 12).at(Rx(PI / 2)), "brass", mid, T(0, -0.0050, 0))
    b.part("living.clock.hour", of="living.clock.hands", name=["hands of the clock", "钟针"], state="pose", sound="metal", on="living.clock", hinge=turn_about(mid, (0, 0, 0), (0, 1, 0), PI / 72)); b.add(hand(0.050, 0.0065, -PI / 72), "soot", mid, T(0, -0.0018, 0)); b.part()

def face(b, M, r, n=48):
    """The round enamel face, cut out of its square on the sheet; it is a little domed."""
    u0, v0, u1, v1 = cut("clock"); a = np.arange(n) * 2 * PI / n; c, s = np.cos(a), np.sin(a); v = np.vstack([[[0, -0.003, 0]], np.stack([r * 0.7 * c, 0 * a - 0.0016, r * 0.7 * s], 1), np.stack([r * c, 0 * a, r * s], 1)]); i = np.arange(n); j = (i + 1) % n; g = Geo(v, np.stack([1 + i, 1 + n + i, 1 + n + j, 1 + j], 1), np.stack([0 * i, 1 + i, 1 + j], 1)); k = 0.985 * 0.5 / r; g.uv = np.stack([u0 + (u1 - u0) * (0.5 + v[:, 0] * k), v0 + (v1 - v0) * (0.5 + v[:, 2] * k)], 1); b.add(g, SHEET["clock"][0], M, rnd=0.5); b.add(RING_(r + 0.002, 0.004, n), "brass", M, T(0, 0.001, 0))

def RING_(r, t, n):
    """A flat moulded brass ring in the XZ plane."""
    return revolve([(r - t, 0.0), (r - t, 0.004), (r - t * 0.3, 0.008), (r + t * 0.5, 0.006), (r + t, 0.0)], n).at(Rx(PI / 2))

def corner(r, w, h):
    """What is left of a rectangle's corner outside a circle, as a thin board."""
    a = np.linspace(math.acos(min(1, w / r)) if w < r else 0.0, math.asin(min(1, h / r)) if h < r else PI / 2, 9); return extrude([(r * math.cos(q), r * math.sin(q)) for q in a] + ([(0, h)] if h > r else []) + [(w, h)] + ([(w, 0)] if w > r else []), 0.006, 0.0008)

VASE = [(0.0, 0.012), (0.052, 0.012), (0.056, 0.0), (0.066, 0.0), (0.068, 0.012), (0.074, 0.040), (0.092, 0.100), (0.110, 0.160), (0.116, 0.205), (0.104, 0.250), (0.072, 0.285), (0.046, 0.310), (0.042, 0.340), (0.048, 0.368), (0.062, 0.388), (0.066, 0.392)]
def vase(b):
    """The vase stands in the east, as it should; the mirror that belongs in the west is gone (东瓶西镜)."""
    M = SIDE @ T(0.66, 0.0, SIDE_TOP); b.add(revolve([(0.0, 0.0), (0.080, 0.0), (0.086, 0.006), (0.076, 0.014), (0.082, 0.022), (0.0, 0.022)], 28), DARK, M); V = M @ T(0, 0, 0.0225); p = [float(x) for x in V[:3, 3]]; b.part("living.vase", name=["blue and white vase", "青花瓶"], can=["lift", "break", "search", "strike"], state="whole", shown=["whole"], sound="china", loud=True, holds=[room_in(V, (0, 0, 0.175), (0.10, 0.10, 0.13))]); b.add(glaze([VASE[0]] + [tuple(q) for q in spline(VASE[1:], 2)], 40, (0.0, 1.0), 1.0), "bluewhite", V); b.add(revolve([(0.066, 0.392), (0.061, 0.390), (0.044, 0.366), (0.038, 0.340), (0.041, 0.312), (0.066, 0.284), (0.097, 0.250), (0.108, 0.205), (0.102, 0.160), (0.070, 0.050), (0.0, 0.020)], 28), "cream", V)
    b.part("living.vase.broken", of="living.vase", name=["broken vase", "碎花瓶"], state="whole", can=["search"], shown=["broken"], hidden=True, sound="china", pivot=p); [b.add(g, "bluewhite", T(0.60, 4.14, 0.003), rnd=0.05 * j) for j, g in enumerate(kit.shards(spline(VASE[1:], 1), 16, 8, 0.005, spread=0.30))]
    b.part("living.melon_tag", name=["seed merchant's slip", "瓜子铺小票"], can=["lift", "read"], sound="paper", note="五香瓜子二斤 别给小少爷"); F.picture(b, M @ T(0.082, -0.068, 0.0012) @ Rz(0.35) @ Rx(-PI / 2), 0.070, 0.100, wave=0.0002, back="linen", **on("melon_tag")); b.part()

def mirror_stand(b):
    """镜架: a small folding stand of rosewood, carved, with nothing on it. Its mirror is somewhere in the manor."""
    M = SIDE @ T(-0.66, 0.02, SIDE_TOP); add = lambda g, *m, mat=W, **k: b.add(g, mat, M, *m, **k); L = M @ T(0, 0.045, 0.030) @ Rx(-0.30); seat = (M @ T(0, 0.0, 0.056))[:3, 3]
    b.part("living.mirror_stand", name=["empty mirror stand", "空镜架"], can=["lift", "strike"], sound="wood", home="living.side_table", places={"mirror_stand": [float(v) for v in seat]}, note="the lady's mirror belongs here"); nice(b, M, 0.270, 0.150, 0.006, 0.030, W, 0.010); add(rbox(0.27, 0.15, 0.010, 0.003, 1, "x"), T(0, 0, 0.026)); [add(rbox(0.036, 0.030, 0.012, 0.004), T(sx * 0.125, sy * 0.062, 0.006)) for sx in (-1, 1) for sy in (-1, 1)]
    for s in (-1, 1): b.add(rbox(0.018, 0.016, 0.335, 0.004, 2, "z"), W, L, T(s * 0.112, 0, 0.165)); b.add(ball(0.014, 0.012, 0.018, 10, 6), W, L, T(s * 0.112, 0, 0.345)); add(tube(spline([(s * 0.080, -0.052, 0.030), (s * 0.080, -0.068, 0.046), (s * 0.080, -0.060, 0.064), (s * 0.080, -0.044, 0.058)], 4), 0.0060, 7)); add(rbox(0.012, 0.012, 0.225, 0.003, 1, "z"), T(s * 0.095, 0.110, 0.0) @ Rx(0.42) @ T(0, 0, 0.115))
    [b.add(rbox(0.224, 0.013, 0.018, 0.003, 1, "x"), W, L, T(0, 0, z)) for z in (0.045, 0.312)]; b.add(tube(spline([(-0.105, 0, 0.312), (-0.07, 0, 0.338), (-0.03, 0, 0.330), (0, 0, 0.362), (0.03, 0, 0.330), (0.07, 0, 0.338), (0.105, 0, 0.312)], 4), 0.0070, 7), W, L); b.add(scrollwork(0.150, 0.050, 2, 0.0042, 5), W, L, T(0, 0, 0.078))
    a = np.linspace(PI * 1.10, PI * 1.90, 15); b.add(tube([(0.101 * math.cos(q), -0.010, 0.196 + 0.101 * math.sin(q)) for q in a], 0.0055, 7), W, L); b.part()                    # the cradle that held the round mirror: it is clean, everything round it is dusty


# ------------------------------------------------------------------ armchairs
def armchair(b, k, M, name):
    """太师椅: square armchair of the late Qing. Its back steps down in fretwork to the arms, with a disc of marble in the middle."""
    w, d, sh = 0.570, 0.460, 0.485; L = 0.044; hx, hy = w / 2 - L / 2, d / 2 - L / 2; add = lambda g, *m, mat=W, **q: b.add(g, mat, M, *m, **q); b.part(f"living.armchair{k}", name=name, can=["mark", "strike"], sound="wood")
    for sx in (-1, 1):
        for sy in (-1, 1): add(hewn(L, L, sh - 0.03, 0.008, 0.0004, 0.0006, step=0.3, chips=1, checks=1, grain="z"), T(sx * hx, sy * hy, (sh - 0.03) / 2)); add(rbox(L + 0.014, L + 0.014, 0.034, 0.011, 2, "z"), T(sx * (hx - 0.004), sy * (hy - 0.004), 0.017))
    for z in (0.085, 0.150): z < 0.1 and add(rbox(2 * hx - L, 0.030, 0.034, 0.006, 1, "x"), T(0, -hy, z)); [add(rbox(0.024, 2 * hy - L, 0.028, 0.005, 1, "y"), T(s * hx, 0, 0.150)) for s in (-1, 1)] if z > 0.1 else None
    add(rbox(2 * hx - L, 0.024, 0.028, 0.005, 1, "x"), T(0, hy, 0.150)); nice(b, M, w - 0.004, d - 0.004, sh - 0.036, sh, W, 0.016); [add(rbox((w - 0.09) / 3 - 0.0008, d - 0.09, 0.012, 0.002, 1, "y"), T((i - 1) * (w - 0.09) / 3, 0, sh - 0.010)) for i in range(3)]; [add(rbox(w, 0.050, 0.030, 0.006, 1, "x"), T(0, s * (d / 2 - 0.025), sh - 0.017)) for s in (-1, 1)]; [add(rbox(0.050, d - 0.10, 0.030, 0.006, 1, "y"), T(s * (w / 2 - 0.025), 0, sh - 0.017)) for s in (-1, 1)]
    add(rbox(w - 0.07, d - 0.07, 0.024, 0.003, 1, "x"), T(0, 0, sh - 0.046)); [add(F.apron(2 * hx - L, 0.075, 0.034, 0.018), T(0, s * hy, sh - 0.057)) for s in (-1, 1)]; [add(F.apron(2 * hy - L, 0.075, 0.034, 0.018), T(s * hx, 0, sh - 0.057) @ Rz(PI / 2)) for s in (-1, 1)]
    B = M @ T(0, d / 2 - 0.020, sh); x0 = w / 2 - 0.018; q = 0.024; th = 0.030                                                                           # the back, stepping up to the middle
    bars(b, B, [[(-x0, 0), (-x0, 0.27), (-0.20, 0.27), (-0.20, 0.36), (-0.135, 0.36), (-0.135, 0.455), (0.135, 0.455), (0.135, 0.36), (0.20, 0.36), (0.20, 0.27), (x0, 0.27), (x0, 0)], [(-0.135, 0.0), (-0.135, 0.36)], [(0.135, 0.0), (0.135, 0.36)]], W, q, th); [b.add(rbox(q, th + 0.001, q, 0.003), W, B, T(x, 0, z)) for x, z in [(s * a, c) for s in (-1, 1) for a, c in ((x0, 0.27), (0.20, 0.27), (0.20, 0.36), (0.135, 0.36), (0.135, 0.455))]]
    fret = lambda s, o: [[(s * (x0 - 0.0), o + 0.20), (s * 0.170, o + 0.20), (s * 0.170, o + 0.045), (s * 0.225, o + 0.045), (s * 0.225, o + 0.150)], [(s * 0.200, 0.27), (s * 0.200, 0.200)], [(s * 0.135, 0.31), (s * 0.170, 0.31), (s * 0.170, 0.27)]]
    [bars(b, B, fret(s, 0.0), W, 0.014, 0.020) for s in (-1, 1)]; [b.add(rbox(0.246, 0.012, zh, 0.002, 1, "z"), "panel_dark", B, T(0, 0.004, zm)) for zm, zh in ((0.4095, 0.070), (0.055, 0.090))]; [b.add(rbox(0.250, 0.022, 0.016, 0.003, 1, "x"), W, B, T(0, 0, z)) for z in (0.367, 0.105)]
    b.add(rbox(0.246, 0.010, 0.246, 0.002, 1, "z"), "panel_dark", B, T(0, 0.006, 0.236)); b.add(revolve([(0.0, 0.004), (0.094, 0.004), (0.094, 0.0)], 32).at(Rx(PI / 2)), "marble_dream", B, T(0, 0.0, 0.236)); b.add(RING_(0.100, 0.0085, 32), W, B, T(0, 0.001, 0.236)); b.add(scrollwork(0.17, 0.040, 2, 0.0042, 5), W, B, T(0, -0.002, 0.410)); b.add(scrollwork(0.17, 0.050, 2, 0.0042, 5), W, B, T(0, -0.002, 0.052))
    for s in (-1, 1):                                               # the arms
        A = M @ T(s * x0, 0, sh) @ Rz(PI / 2); y0, y1 = -(d / 2 - 0.020), d / 2 - 0.036; bars(b, A, [[(y0, 0), (y0, 0.165), (y0 + 0.16, 0.165), (y0 + 0.16, 0.215), (y1, 0.215)]], W, q, th); [b.add(rbox(q, th + 0.001, q, 0.003), W, A, T(y, 0, z)) for y, z in ((y0, 0.165), (y0 + 0.16, 0.165), (y0 + 0.16, 0.215))]; bars(b, A, [[(y0, 0.110), (y0 + 0.060, 0.110), (y0 + 0.060, 0.045), (y0 + 0.200, 0.045), (y0 + 0.200, 0.120), (y0 + 0.120, 0.120), (y0 + 0.120, 0.165)], [(y0 + 0.270, 0.0), (y0 + 0.270, 0.215)], [(y0 + 0.270, 0.110), (y1, 0.110)]], W, 0.014, 0.020)
    b.part()

def footwarmer(b):
    """脚炉 under the master's chair: a brass pan with a pierced lid. Cold."""
    M = CHAIRS[2] @ T(0.02, -0.10, 0) @ Rz(0.4); b.part("living.footwarmer", name=["footwarmer", "脚炉"], can=["search", "strike"], sound="metal", holds=[room_in(M, (0, 0, 0.077), (0.10, 0.10, 0.045))]); b.add(revolve([(0.0, 0.006), (0.075, 0.006), (0.080, 0.0), (0.088, 0.004), (0.108, 0.034), (0.112, 0.074), (0.107, 0.108)], 32), "brass", M); b.add(revolve([(0.107, 0.108), (0.103, 0.108), (0.107, 0.074), (0.102, 0.036), (0.0, 0.014)], 28), "brass", M); b.add(revolve([(0.0, 0.046), (0.098, 0.038)], 22), "ash", M); b.add(tube(spline([(-0.111, 0, 0.090), (-0.120, 0, 0.140), (-0.075, 0, 0.196), (0, 0, 0.212), (0.075, 0, 0.196), (0.120, 0, 0.140), (0.111, 0, 0.090)], 4), 0.0052, 7), "brass", M @ Rz(0.9))
    L = M @ T(0, 0, 0.108); b.part("living.footwarmer.lid", of="living.footwarmer", name=["pierced lid", "脚炉盖"], state="leaf", can=["open", "lift"], sound="metal", by_hand=True, on="living.footwarmer", slide=[-0.10, -0.42, -0.099], loud=True); b.add(revolve([(0.110, -0.006), (0.1125, 0.0), (0.108, 0.010), (0.080, 0.017), (0.0, 0.021)], 32), "brass", L); b.add(revolve([(0.110, -0.006), (0.106, 0.0), (0.078, 0.013), (0.0, 0.017)], 24), "brass", L)
    b.add(join([revolve([(0.0045, 0.0), (0.0, 0.0006)], 6).at(T(q * math.cos(a), q * math.sin(a), 0.0212 - 0.0042 * (q / 0.08) ** 2)) for q, n in ((0.0, 1), (0.018, 6), (0.036, 10), (0.054, 14), (0.071, 18)) for a in np.arange(n) * 2 * PI / n]), "soot", L); b.part()


# ------------------------------------------------------------------ the six portraits
def silk(b, k, G, w, h):
    """A portrait on its silk with real openings for the eyes. Behind them, 3 mm deep, the whites. `turned`: portrait 3 with the piece round its head exchanged."""
    from mathutils.geometry import delaunay_2d_cdt; from mathutils import Vector
    s = FACES.SITTERS[k]; at = lambda p: ((p[0] / 512 - 0.5) * w, (0.5 - p[1] / 720) * h); lids = [[[at(FACES.on_sheet(k, q)) for q in spline([(*p, 0.0) for p in lid], 3)] for lid in e[:2]] for e in s["eyes"]]; holes = [np.array(a + c[-2:0:-1]) for a, c in lids]
    x0, y0, a, c = FACES.HEAD; (hx0, hy0), (hx1, hy1) = (at(FACES.on_sheet(3, q)) for q in ((x0, y0), (x0 + a, y0 + c))); box = [(hx0, hy0), (hx1, hy0), (hx1, hy1), (hx0, hy1)]; turned = k == "turned"
    P_, E_ = [], []; ring = lambda L: (E_.extend((len(P_) + i, len(P_) + (i + 1) % len(L)) for i in range(len(L))), P_.extend(L)); ring([(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]); [ring([tuple(q) for q in o]) for o in holes]; turned and ring(box)
    P_ += [(x, z) for x in np.linspace(-w / 2, w / 2, 7) for z in np.linspace(-h / 2, h / 2, 9) if all(np.hypot(*(o - (x, z)).T).min() > 0.02 for o in holes) and not (turned and min(abs(x - hx0), abs(x - hx1), abs(z - hy0), abs(z - hy1)) < 0.012)]
    V, _, F_, *_ = delaunay_2d_cdt([Vector(p) for p in P_], E_, [], 0, 1e-6); V = np.array([tuple(v) for v in V]); F_ = np.array([f for f in F_]); m = V[F_].mean(1); inside = lambda o, q: np.sum([((o[i, 1] > q[:, 1]) != (o[i - 1, 1] > q[:, 1])) & (q[:, 0] < (o[i - 1, 0] - o[i, 0]) * (q[:, 1] - o[i, 1]) / (o[i - 1, 1] - o[i, 1] + 1e-12) + o[i, 0]) for i in range(len(o))], 0) % 2 == 1
    keep = ~np.any([inside(o, m) for o in holes], 0); head = inside(np.array(box), m) if turned else np.zeros(len(m), bool); name = "p3" if turned else f"p{k}"; p, q = V[F_[:, 1]] - V[F_[:, 0]], V[F_[:, 2]] - V[F_[:, 0]]; n = p[:, 0] * q[:, 1] < p[:, 1] * q[:, 0]; F_[n] = F_[n][:, ::-1]
    for part, tile in ((keep & ~head, name), (keep & head, "turned")):
        if not part.any(): continue
        u0, v0, u1, v1 = cut(tile, 0.6); U, Z = ((V[:, 0] / w + 0.5), (V[:, 1] / h + 0.5)) if tile == name else ((hy0 - V[:, 1]) / (hy0 - hy1), 1 - (V[:, 0] - hx0) / (hx1 - hx0)); b.add(Geo(np.stack([V[:, 0], 0.0004 * np.sin(V[:, 0] * 9 + 1) * np.sin(V[:, 1] * 7) - (0.0002 if tile == "turned" else 0), V[:, 1]], 1), t=F_[part], uv=np.stack([u0 + U * (u1 - u0), v0 + Z * (v1 - v0)], 1)), SHEET[tile][0], G, rnd=0.7 if tile == "turned" else 0.5)      # apart from each other, or simplifying mixes the two pictures up at the seam
    for (up, low), o in zip(lids, holes): lo, hi = o.min(0) - 0.004, o.max(0) + 0.004; F.picture(b, G @ T((lo[0] + hi[0]) / 2, 0.0034, (lo[1] + hi[1]) / 2), hi[0] - lo[0], hi[1] - lo[1], "living_eyes", cut("white"), wave=0.0); L = np.linspace(0, 1, len(up)); b.add(tube([(x, 0.0001, z + 0.0002) for x, z in up], 0.0004 + 0.0010 * np.sin(PI * (0.10 + 0.82 * L)), 5), "cut_old", G); b.add(tube([(x, 0.0004, z) for x, z in low], 0.0005, 4), "lid", G)

def gaze(b, k, G, w, h):
    """The two irises of a portrait. They slide behind the lids, both by the same amount. What the game needs for it: the point between the eyes, which way is right and up on the picture, how far they may go (left, right, up, down) and the radius of the eyeball they seem to sit on."""
    s = FACES.SITTERS[k]; mm = w / 512; q = 512 / s["cut"][2] * mm; at = lambda p: (lambda x, y: ((x / 512 - 0.5) * w, (0.5 - y / 720) * h))(*FACES.on_sheet(k, p)); u0, v0, u1, v1 = cut("iris", 1.5); eyes = [e[2] for e in s["eyes"]]; n = 20
    for x, y, r in eyes:
        c = at((x, y)); r *= q; R_ = 1.7 * r; a = np.arange(n) * 2 * PI / n; rings = [0.0, 0.45, 0.78, 1.0]; P_ = [(0.0, 0.0)] + [(t * math.cos(i), t * math.sin(i)) for t in rings[1:] for i in a]; P_ = np.array(P_); d = R_ - np.sqrt(R_ ** 2 - (P_ ** 2).sum(1) * r * r); i = np.arange(n); j = (i + 1) % n
        b.add(Geo(np.stack([P_[:, 0] * r, d, P_[:, 1] * r], 1), np.vstack([np.stack([1 + m * n + i, 1 + (m + 1) * n + i, 1 + (m + 1) * n + j, 1 + m * n + j], 1) for m in range(2)]), np.stack([0 * i, 1 + i, 1 + j], 1), uv=np.stack([u0 + (P_[:, 0] / 2 + 0.5) * (u1 - u0), v0 + (P_[:, 1] / 2 + 0.5) * (v1 - v0)], 1)), "living_eyes", G, T(c[0], 0.0006, c[1]), rnd=0.5)
    reach = [min(x - e[0][0][0] for e, (x, _, r) in zip(s["eyes"], eyes)), min(e[0][-1][0] - x for e, (x, _, r) in zip(s["eyes"], eyes))]; r = eyes[0][2]; mid = G @ np.array([*np.mean([at(p[:2]) for p in eyes], 0)[[0]], 0.0, np.mean([at(p[:2])[1] for p in eyes]), 1.0])
    return dict(at=[round(float(v), 4) for v in mid[:3]], right=[round(float(v), 4) for v in G[:3, 0]], up=[round(float(v), 4) for v in G[:3, 2]], reach=[round(v * q, 4) for v in (reach[0] - 0.9 * r, reach[1] - 0.9 * r, 0.30 * r, 0.42 * r)], ball=round(2.0 * r * q, 4))

STEPS = 10                                                          # a track is this many pieces, shown one after the other as the drop comes past
def tears(b, k, G, w, h, id, on):
    """Tears of blood, hidden until the game switches them on: `<portrait>.tears`, "0" dry, "1" weeping. Blood stands behind the lower lids (`.well`) and brims over (`.rim`), a drop runs down from each eye (`.dropW/E`) and leaves its track behind (`.track1` and on). `runs` tells live/eyes.js how they come to be there slowly:
    `rise` how far the well comes up, `path` the way of a drop, `from` the part of the way (0 to 1) after which a piece of the track is there. The two eyes are never alike: one track ends at the jaw, the other runs on over the robe."""
    s = FACES.SITTERS[k]; r = np.random.default_rng(70 + k); at = lambda p: np.array((lambda x, y: ((x / 512 - 0.5) * w, (0.5 - y / 720) * h))(*FACES.on_sheet(k, p))); world = lambda x, y, z: [round(float(v), 4) for v in (G @ [x, y, z, 1])[:3]]; tid = f"{id}.tears"; long = 0 if k % 2 else 1; ways = []
    look = dict(of=tid, on=on, name=["tears of blood", "血泪"], can=[], state="pose", sound="paper", shown=["1"], hidden=True, start="0", values={"0": "dry", "1": "weeping: tears of blood"})
    for i, (up, low, (x, y, ri)) in enumerate(s["eyes"]):
        side = -1 if i == 0 else 1; L = 0.275 if i == long else 0.165; n = int(L / 0.0080); t = np.linspace(0, 1, n + 1); lid = at((x + side * 0.9, np.interp(x + side * 0.9, [p[0] for p in low], [p[1] for p in low]))); p0, p1 = r.uniform(0, 6, 2); z = lid[1] + 0.0008 - L * t; d = L * t; bend = side * 0.0085 * np.sin(np.clip(d / 0.085, 0, 1) * PI * 0.62) + 0.0026 * np.sin(d * 52 + p0) * np.clip(d / 0.03, 0, 1) + 0.0012 * np.sin(d * 131 + p1) * np.clip(d / 0.02, 0, 1); ways.append((lid[0] + bend, z, d, (0.0040 if i == long else 0.0033) * (0.74 + 0.16 * np.sin(d * 61 + p1) + 0.12 * np.sin(d * 149 + p0)) * np.interp(t, [0, 0.03, 0.10, 0.55, 0.93, 1], [1.7, 1.15, 0.95, 0.72, 0.66, 0.95])))
    b.part(f"{tid}.well", **look); b.things[f"{tid}.well"]["runs"] = dict(rise=[round(float(v), 4) for v in G[:3, 2] * 0.0042])
    for up, low, (x, y, ri) in s["eyes"]:                              # behind the silk. It rises by 4 mm; everything is built where it is at the end
        P_ = [at(p) for p in low]; X = np.array([p[0] for p in P_]); Z = np.array([p[1] for p in P_]); q = np.linspace(X[0] + 0.0012, X[-1] - 0.0012, 15); z = np.interp(q, X, Z); u = np.linspace(-1, 1, 15); top = z + 0.0038 - 0.0016 * u ** 2; v = np.vstack([np.stack([q, 0 * q + 0.0004, top], 1), np.stack([q, 0 * q - 0.0001, top - 0.0016], 1), np.stack([q, 0 * q + 0.0008, z - 0.0012], 1)]); i, j = [c.ravel() for c in np.meshgrid(np.arange(2), np.arange(14), indexing="ij")]; f = lambda p, c: p * 15 + c; b.add(Geo(v, np.stack([f(i + 1, j), f(i + 1, j + 1), f(i, j + 1), f(i, j)], 1)), "blood", G, rnd=0.5)
    b.part(f"{tid}.rim", **look); b.things[f"{tid}.rim"]["runs"] = {"from": 0.002}
    for up, low, (x, y, ri) in s["eyes"]:                              # it brims over: a wet edge along the lid, thickest where the drop hangs
        P_ = [at(p) for p in low]; X = np.array([p[0] for p in P_]); Z = np.array([p[1] for p in P_]); q = np.linspace(X[0], X[-1], 13); z = np.interp(q, X, Z); fat = np.sin(np.linspace(0.06, 0.94, 13) * PI) ** 0.8 * (1 + 0.25 * np.sin(q * 900 + k)); rows = [(z + 0.0009 * fat, 0.0), (z - 0.0006, 0.0013), (z - 0.0026 * fat, 0.0)]; v = np.vstack([np.stack([q, -0.0005 - hh * fat, zz], 1) for zz, hh in rows]); i, j = [c.ravel() for c in np.meshgrid(np.arange(2), np.arange(12), indexing="ij")]; f = lambda p, c: p * 13 + c; b.add(Geo(v, np.stack([f(i + 1, j), f(i + 1, j + 1), f(i, j + 1), f(i, j)], 1)), "blood", G, rnd=0.5)
    for m in range(STEPS):
        b.part(f"{tid}.track{m + 1}", **look); b.things[f"{tid}.track{m + 1}"]["runs"] = {"from": round((m + 1) / STEPS, 3)}
        for x, z, d, half in ways:
            n = len(x) - 1; a, c = round(n * m / STEPS), round(n * (m + 1) / STEPS); sl = slice(a, c + 1); X, Z, H = x[sl], z[sl], half[sl]; tx, tz = np.gradient(x)[sl], np.gradient(z)[sl]; l = np.hypot(tx, tz); nx, nz = -tz / l, tx / l; rows = [np.stack([X + nx * H * e, 0 * X - 0.0006 - hh * (H / 0.0045), Z + nz * H * e], 1) for e, hh in ((-1, 0.0), (-0.62, 0.0011), (0.0, 0.0016), (0.62, 0.0011), (1, 0.0))]; N = len(X); v = np.vstack(rows); i, j = [q.ravel() for q in np.meshgrid(np.arange(4), np.arange(N - 1), indexing="ij")]; f = lambda p, q: p * N + q; Q = np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1); e1, e2 = v[Q[0][1]] - v[Q[0][0]], v[Q[0][3]] - v[Q[0][0]]; Q = Q if np.cross(e1, e2)[1] < 0 else Q[:, ::-1]; b.add(Geo(v, Q), "blood", G, rnd=0.5)
    for (x, z, d, half), e in zip(ways, "WE"):
        c = (x[-1], -0.0008, z[-1]); b.part(f"{tid}.drop{e}", pivot=world(*c), **look); pick = np.unique(np.linspace(0, len(x) - 1, 24).astype(int)); b.things[f"{tid}.drop{e}"]["runs"] = dict(path=[world(x[i], -0.0008, z[i]) for i in pick]); g = ball(0.0050, 0.0026, 0.0080, 10, 6); up = np.clip(g.v[:, 2] / 0.0080, 0, 1); g.v[:, 0] *= 1 - 0.55 * up ** 1.3; g.v[:, 2] += 0.0045 * up ** 2; g.v[:, 1] = np.minimum(g.v[:, 1], 0.0004); b.add(g, "blood", G, T(*c), rnd=0.5)
    b.part()

def portraits(b):
    """Five of the family's dead and a sixth without a name. Number 1 hides the hole in the wall and opens like a door; all the others can hang crooked; number 3 can turn its head. The eyes of all of them can follow whoever stands in the room (live/eyes.js)."""
    pw, ph = 0.600, 0.600 * 720 / 512
    for k, (x, y) in PORTRAIT.items():
        M = T(x, y, HANG) @ Rz(PI / 2 if x < 0 else -PI / 2); hidden = k == 1; lean = 0.0 if hidden else 0.045; G = M @ T(0, -0.0165 if hidden else -0.018, -ph / 2 - 0.05) @ Rx(lean) @ T(0, 0, ph / 2 + 0.05); id = f"living.portrait{k}"; f = 0.052; W2, H2 = pw / 2 + f / 2, ph / 2 + f / 2; more = dict(name=[f"portrait of an ancestor", "祖先画像"] if k != 3 else ["portrait without a name", "无名画像"], sound="wood", pivot="top")
        if hidden: b.part(id, state="leaf", can=["open", "strike"], hinge=turn_about(G, (-W2 - f / 2, 0.012, 0), (0, 0, 1), -1.9), values={"shut": "hangs straight", "open": "swung away from the wall"}, **more)
        else: b.part(id, state="pose", can=["move", "strike"], hinge=turn_about(G, (0, 0, ph / 2 + 0.11), (0, 1, 0), 0.10 * (-1) ** k), values={"0": "hangs straight", "1": "hangs crooked"}, **more)
        b.add(rbox(pw + 0.02, 0.007, ph + 0.02, 0.001, 1, "z"), "plank", G, T(0, 0.0115, 0)); C = G @ T(0, 0.0015, 0); look = dict(name=["eyes of the portrait", "画中人的眼睛"], can=[], state="pose", sound="paper")
        for s in (-1, 1):
            b.add(rbox(f, 0.032, ph + 2 * f, 0.009, 2, "z"), DARK, G, T(s * W2, 0.0, 0)); b.add(rbox(pw, 0.031, f, 0.009, 2, "x"), DARK, G, T(0, 0.0, s * H2)); b.add(rbox(0.010, 0.010, ph + 0.004, 0.003, 1, "z"), "gold_old", G, T(s * (pw / 2 - 0.003), -0.0105, 0)); b.add(rbox(pw, 0.010, 0.010, 0.003, 1, "x"), "gold_old", G, T(0, -0.0105, s * (ph / 2 - 0.003)))
        if k != 3: silk(b, k, C, pw, ph)
        [b.add(RING(0.012, 0.0022, 10, 5), "brass", G, T(s * 0.16, 0.0, ph / 2 + f + 0.008)) for s in (-1, 1)]
        if k == 3:                                                  # the face is a piece of its own, a hair in front of the picture, there in one state only
            b.part(f"{id}.canvas", of=f"{id}.canvas", name=["face of the portrait", "画中人的脸"], can=["mark"], state="pose", sound="paper", shown=["0"], on=id, start="0", values={"0": "looks straight ahead", "1": "has turned its head"}); silk(b, 3, C, pw, ph); b.part(f"{id}.canvas.turned", of=f"{id}.canvas", state="pose", sound="paper", shown=["1"], hidden=True, on=id); silk(b, "turned", C, pw, ph)
            for q, n, v in ((3, "eyes", "0"), ("turned", "eyes.turned", "1")): b.part(f"{id}.{n}", of=f"{id}.canvas", on=id, shown=[v], **(dict(hidden=True) if v == "1" else {}), **look); b.things[f"{id}.{n}"]["gaze"] = gaze(b, q, C, pw, ph)
        else: b.part(f"{id}.eyes", of=f"{id}.eyes", on=id, **look); b.things[f"{id}.eyes"]["gaze"] = gaze(b, k, C, pw, ph)
        tears(b, k, C, pw, ph, id, f"{id}.canvas" if k == 3 else id)              # on the face that looks straight ahead: with the head turned they are gone
        b.part(); out = 0.020 if hidden else 0.064; [b.add(tube([(s * 0.16, 0.0, ph / 2 + f + 0.020), (s * 0.16, -out, ph / 2 + f + 0.018), (s * 0.16, -out - 0.004, ph / 2 + f + 0.030)], 0.0032, 6), "iron", M) for s in (-1, 1)]
    N = T(WEST - 0.070, 2.62, P.NICHE["at"][2] - 0.150) @ Rz(PI / 2); b.part("living.stool_slip", name=["torn slip of paper", "撕下的纸条"], can=["read", "lift"], sound="paper", note="外头六人争吵 堂里凳响"); F.picture(b, N @ Rx(-0.22), 0.060, 0.140, wave=0.001, curl=0.006, back="linen", **on("stool_slip")); b.part()


# ------------------------------------------------------------------ lanterns, brazier
def lantern(b, k, M):
    """立灯: standing lantern on a post with four feet; a box of paper between turned corner posts, a candle inside."""
    id = f"living.lantern{k}"; add = lambda g, *m, mat=W, **q: b.add(g, mat, M, *m, **q); h0, h1 = 0.88, 1.27; w = 0.125
    b.part(id, name=["standing lantern", "立灯"], state="pose", can=["move", "strike"], sound="wood", slide=[0.34 if k == 1 else -0.34, -0.42, 0], values={"0": "in its place", "1": "pushed aside"}); foot = [(0.0, 0.0), (0.150, 0.0), (0.172, 0.010), (0.170, 0.030), (0.145, 0.030), (0.120, 0.052), (0.070, 0.062), (0.030, 0.130), (0.0, 0.140)]
    [add(extrude(foot, 0.026, 0.005), Rz(PI / 4 + q * PI / 2) @ T(0.012, 0, 0)) for q in range(4)]; add(rbox(0.040, 0.040, h0 - 0.05, 0.007, 2, "z"), T(0, 0, (h0 - 0.05) / 2 + 0.04)); add(revolve([(0.020, 0.0), (0.034, 0.012), (0.036, 0.026), (0.022, 0.042)], 16), T(0, 0, 0.40)); [add(brace_(0.080, 0.110), Rz(q * PI / 2) @ T(0.018, 0, h0 - 0.022)) for q in range(4)]
    nice(b, M, 2 * w - 0.01, 2 * w - 0.01, h0 - 0.022, h0 + 0.010, W, 0.016); add(rbox(2 * w - 0.02, 2 * w - 0.02, 0.012, 0.002), T(0, 0, h0 + 0.002))
    for sx in (-1, 1):
        for sy in (-1, 1): add(rbox(0.019, 0.019, h1 - h0, 0.004, 1, "z"), T(sx * (w - 0.0095), sy * (w - 0.0095), (h0 + h1) / 2)); add(revolve([(0.0, 0.0), (0.010, 0.0), (0.007, 0.008), (0.012, 0.018), (0.006, 0.030), (0.0, 0.034)], 10), T(sx * (w - 0.0095), sy * (w - 0.0095), h1 + 0.030))
    nice(b, M, 2 * w - 0.01, 2 * w - 0.01, h1, h1 + 0.032, W, 0.018); add(rbox(2 * w - 0.05, 2 * w - 0.05, 0.008, 0.002, 1, "x"), T(0, 0, h1 + 0.024), mat=DARK); add(revolve([(0.050, 0.0), (0.050, 0.004), (0.040, 0.009), (0.034, 0.008), (0.034, 0.0)], 24), T(0, 0, h1 + 0.028), mat="brass"); add(revolve([(0.034, 0.0), (0.0, 0.0002)], 16), T(0, 0, h1 + 0.030), mat="soot")
    for q in range(4): Q = M @ Rz(q * PI / 2) @ T(0, -(w - 0.010), 0); bars(b, Q, [[(-0.106, h0 + 0.052), (0.106, h0 + 0.052)], [(-0.106, h1 - 0.052), (0.106, h1 - 0.052)], [(-0.062, h0 + 0.010), (-0.062, h1)], [(0.062, h0 + 0.010), (0.062, h1)]], W, 0.007, 0.010)
    b.part(f"{id}.candle", of=f"{id}.candle", name=["light in the standing lantern", "立灯烛火"], can=["light"], state="flame", sound="paper", start="out", on=id, light=dict(at=[round(float(M[0, 3]), 3), round(float(M[1, 3]), 3), 1.08], strength=0.45, glow=1.0))
    for q in range(4): Q = M @ Rz(q * PI / 2) @ T(0, -(w - 0.017), (h0 + h1) / 2 + 0.004); g = sheet(lambda U, V: ((U - .5) * 0.215, 0.0012 * np.sin(U * 9 + q) * np.sin(V * 11), (V - .5) * (h1 - h0 - 0.006)), 2, 3); b.add(F_flat(g), "lantern_paper", Q)
    add(revolve([(0.0, 0.0), (0.030, 0.0), (0.032, 0.006), (0.014, 0.010), (0.0, 0.010)], 14), T(0, 0, h0 + 0.008), mat="brass"); add(revolve([(0.0, 0.0), (0.014, 0.0), (0.014, 0.115), (0.010, 0.118), (0.0, 0.114)], 12), T(0, 0, h0 + 0.018), mat="candle"); add(revolve([(0.0, 0.0), (0.0055, 0.008), (0.0060, 0.016), (0.0, 0.046)], 8), T(0, 0, h0 + 0.136), mat="flame"); b.part()

def brazier(b):
    """火盆: an iron basin with brass handles in a square stand. Cold ash, a few coals, a pair of tongs, and in the ash what is left of the clock's key."""
    M = BRAZIER; q = np.random.default_rng(3); add = lambda g, *m, mat="iron", **k: b.add(g, mat, M, *m, **k); w = 0.50; h = 0.255; b.part("living.brazier", name=["charcoal brazier", "火盆"], can=["search", "strike"], sound="metal", loud=True, buried=True, holds=[room_in(M, (0.02, 0.02, 0.186), (0.18, 0.18, 0.045))])
    for s in (-1, 1): add(hewn(w, 0.062, 0.040, 0.008, 0.0008, 0.0010, step=0.3, chips=1, checks=1, grain="x"), T(0, s * (w / 2 - 0.031), h - 0.020), mat=DARK); add(hewn(0.062, w - 0.124, 0.040, 0.008, 0.0008, 0.0010, step=0.3, chips=1, checks=1, grain="y"), T(s * (w / 2 - 0.031), 0, h - 0.0205), mat=DARK); [add(rbox(w - 0.10, 0.020, 0.022, 0.004, 1, "x"), T(0, s * (w / 2 - 0.045), 0.075), mat=DARK), add(rbox(0.020, w - 0.10, 0.022, 0.004, 1, "y"), T(s * (w / 2 - 0.045), 0, 0.095), mat=DARK)]
    [add(hewn(0.048, 0.048, h - 0.030, 0.008, 0.0008, 0.0010, step=0.3, chips=1, checks=1, grain="z"), T(sx * (w / 2 - 0.040), sy * (w / 2 - 0.040), (h - 0.030) / 2), mat=DARK) for sx in (-1, 1) for sy in (-1, 1)]
    add(revolve([(0.0, 0.118), (0.110, 0.122), (0.165, 0.160), (0.186, 0.220), (0.190, 0.262), (0.222, 0.268), (0.226, 0.274), (0.222, 0.279)], 40)); add(revolve([(0.222, 0.279), (0.186, 0.272), (0.180, 0.222), (0.158, 0.168), (0.0, 0.135)], 36))
    for s in (-1, 1): add(tube(spline([(s * 0.206, -0.048, 0.276), (s * 0.236, -0.042, 0.296), (s * 0.250, 0.0, 0.302), (s * 0.236, 0.042, 0.296), (s * 0.206, 0.048, 0.276)], 4), 0.0052, 7), mat="brass")
    a = np.linspace(0, 2 * PI, 25)[:-1]; rr = np.array([0.0, 0.05, 0.10, 0.145, 0.176]); f = lambda x, y: 0.226 + 0.020 * np.exp(-((x + 0.03) ** 2 + (y - 0.02) ** 2) / 0.006) + 0.006 * np.sin(x * 60 + 1) * np.sin(y * 47) - 0.012 * np.exp(-((x - 0.07) ** 2 + (y + 0.05) ** 2) / 0.0012); X, Y = np.outer(rr, np.cos(a)), np.outer(rr, np.sin(a)); v = np.stack([X, Y, f(X, Y)], -1).reshape(-1, 3); i, j = [k.ravel() for k in np.meshgrid(np.arange(4), np.arange(24), indexing="ij")]; g = kit.clean(Geo(v, np.stack([i * 24 + j, (i + 1) * 24 + j, (i + 1) * 24 + (j + 1) % 24, i * 24 + (j + 1) % 24], 1))); add(g, mat="ash")
    coal = lambda s: rbox(s, s * q.uniform(0.6, 0.9), s * q.uniform(0.5, 0.8), s * 0.16, 1); lie = [(x, y) for x, y in zip(q.normal(-0.02, 0.055, 26), q.normal(0.02, 0.055, 26))]; [add(coal(q.uniform(0.020, 0.036)), T(x, y, float(f(np.array(x), np.array(y))) + 0.004), Rz(q.uniform(0, 6)), Rx(q.normal(0, 0.5)), mat="soot") for x, y in lie[:13]]; add(tube([(0.05, -0.16, 0.291), (-0.10, 0.215, 0.291)], 0.0036, 6), mat="iron"); add(tube([(0.07, -0.16, 0.291), (-0.075, 0.222, 0.291)], 0.0036, 6), mat="iron")
    b.part("living.brazier.coals", of="living.brazier.coals", name=["glowing coals", "炭火"], can=["light"], state="flame", sound="stone", on="living.brazier", start="out", light=dict(at=[round(float(M[0, 3]), 3), round(float(M[1, 3]), 3), 0.36], strength=0.18, glow=0.7)); [b.add(coal(q.uniform(0.018, 0.030)), "ember", M, T(x, y, float(f(np.array(x), np.array(y))) + 0.007), Rz(q.uniform(0, 6)), Rx(q.normal(0, 0.5))) for x, y in lie[13:]]
    K = M @ T(0.070, -0.060, 0.238) @ Rz(0.7) @ Rx(-PI / 2 + 0.28); b.part("living.charred_key", name=["charred clock key", "烧黑的钟匙"], can=["lift"], sound="metal"); b.add(join([RING(0.0105, 0.0024, 14, 6).at(T(s * 0.0110, 0, 0.034) @ S(1, 1, 1.15)) for s in (-1, 1)]), "brass_burnt", K); b.add(tube([(0, 0, 0.024), (0.0, 0, 0.004), (0.004, 0, -0.016), (0.013, 0.002, -0.030)], 0.0046, 8), "brass_burnt", K); b.part()


# ------------------------------------------------------------------ the heights on the pillar
def heights(b):
    """Each year the children stood against the western pillar. Three rows with a small sign; the fourth has none, begins at a child's height and ends, freshly cut, at that of a grown person."""
    body = [o for o in bpy.data.objects if o.type == "MESH" and any(m and m.name == "lacquer_dark" for m in o.data.materials)]; dg = bpy.context.evaluated_depsgraph_get(); c = np.array([*P.INNER[0], 0.0]); from mathutils import Vector
    def at(a, z):                                                   # a point on the worn wood, and the direction it looks
        n = np.array([math.sin(a), -math.cos(a), 0.0]); o = c + n * 0.6 + [0, 0, z]; best = 0.45
        for q in body: hit, p, _, _ = q.ray_cast(Vector(o), Vector(-n), distance=0.6); best = min(best, (p - Vector(o)).length) if hit else best
        return o - n * best, n
    def notch(a, z, w, fresh=False, tilt=0.0):
        L = [at(a + u * w / 0.30, z + tilt * u) for u in np.linspace(-1, 1, 7)]; r = 0.0036 * np.array([0.35, 0.9, 1.0, 1.0, 1.0, 0.85, 0.3]); b.add(tube([p - n * 0.0012 for p, n in L], r, 6, squash=0.9), "cut_new" if fresh else "cut_old"); fresh and b.add(tube([p - n * 0.0010 + [0, 0, 0.0052] for p, n in L], r * 0.8, 5), "cut_pale")
    def sign(a, z, lines):
        for L in lines: b.add(tube([at(a + 1.45 * u / 0.15, z + 1.45 * v)[0] for u, v in L], 0.0021, 5), "cut_old")
    b.part("living.pillar_cuts", name=["heights cut into the pillar", "柱上身高刻痕"], can=["read"], sound="wood", note="three rows with a circle, a flower and a fish, and a fourth without a sign"); r = np.random.default_rng(9); ring = lambda q, n=11, u=0.0, v=0.0: [(u + q * math.cos(k), v + q * math.sin(k)) for k in np.linspace(0, 2 * PI, n)]
    rows = [(-0.62, (0.86, 0.93, 1.01, 1.08, 1.16, 1.23, 1.31, 1.38, 1.44, 1.49, 1.53)), (-0.22, (0.83, 0.90, 0.98, 1.05, 1.13, 1.21, 1.28, 1.35, 1.40, 1.43)), (0.18, (0.81, 0.87, 0.95, 1.02, 1.08))]
    signs = ([ring(0.014)], [ring(0.006, 8)] + [ring(0.006, 8, 0.012 * math.cos(k), 0.012 * math.sin(k)) for k in np.arange(5) * 2 * PI / 5 + PI / 2], [[(-0.018, 0.0), (-0.006, 0.008), (0.008, 0.005), (0.018, -0.007)], [(-0.018, 0.0), (-0.006, -0.008), (0.008, -0.005), (0.018, 0.007)], [(0.018, -0.007), (0.018, 0.007)]])
    for (a, zs), lines in zip(rows, signs): [notch(a, z, 0.045 + r.uniform(-0.006, 0.006), tilt=r.uniform(-0.002, 0.002)) for z in zs]; sign(a, zs[0] - 0.058, lines)
    for i, z in enumerate((1.00, 1.13, 1.27, 1.40, 1.52, 1.62)): notch(0.60, z, 0.052, tilt=0.0015 * (-1) ** i)
    notch(0.60, 1.70, 0.054, True, 0.002)
    for v, zs in (("1", (1.755,)), ("2", (1.755, 1.80))): b.part(f"living.pillar_cuts.fresh{v}", of="living.pillar_cuts", name=["a new cut", "新刻痕"], state="pose", sound="wood", shown=[v], hidden=True, start="0", values={"0": "ends at 1.70 m", "1": "one cut more", "2": "two cuts more"}); [notch(0.60, z, 0.054, True, 0.002 * (-1) ** i) for i, z in enumerate(zs)]
    b.part("living.shavings", name=["fresh shavings", "新木屑"], can=["search"], sound="wood"); q = np.random.default_rng(14); foot = at(0.60, 0.40)[0]; [b.add(tube([(x + 0.007 * math.cos(t * w), y + 0.007 * math.sin(t * w), 0.004 + 0.0012 * t) for t in np.linspace(0, 4.5, 7)], 0.0018, 4, squash=2.2), "cut_pale") for x, y, w in zip(foot[0] + q.normal(0.03, 0.055, 16), foot[1] - 0.18 + q.normal(0, 0.035, 16), q.choice([-1, 1], 16))]; b.part()

def knife(b):
    """The knife that made the cuts lies behind the screen, on the sill of the western window."""
    for pose, hid in (("0", False), ("1", True)):
        M = T(-1.99, SCREEN + 0.052, 0.644) @ Rz(0.18); b.part(f"living.height_knife.{pose}", of="living.height_knife", name=["paring knife", "削刀"], can=["search"], state="pose", sound="metal", shown=[pose], start="0", values={"0": "clean", "1": "fresh shavings on the blade"}, **(dict(hidden=True) if hid else {})); b.add(extrude([(0.0, -0.008), (0.066, -0.0085), (0.092, 0.006), (0.060, 0.0085), (0.0, 0.0075)], 0.0022, 0.0006).at(Rx(-PI / 2)), "pewter", M, T(0, 0, 0.0030)); b.add(extrude([(-0.082, -0.008), (-0.078, -0.0105), (-0.030, -0.0085), (0.004, -0.0095), (0.004, 0.0095), (-0.030, 0.0085), (-0.078, 0.0105), (-0.082, 0.008)], 0.0100, 0.0035).at(Rx(-PI / 2)), "horn", M, T(0, 0, 0.0054)); b.add(rbox(0.006, 0.021, 0.0112, 0.002), "brass", M, T(0.002, 0, 0.0058))
        if hid: q = np.random.default_rng(4); [b.add(tube([(x + 0.006 * math.cos(t), y + 0.006 * math.sin(t), 0.0055 + 0.0014 * t) for t in np.linspace(0, 4, 6)], 0.0016, 4, squash=2.2), "cut_pale", M) for x, y in zip(q.uniform(0.0, 0.09, 9), q.normal(0, 0.012, 9))]
    b.part()


# ------------------------------------------------------------------ along the walls
def cupboard(b):
    F.wardrobe(b, "living.cupboard", CUPBOARD, 1.16, 0.60, 1.98, wood=DARK, clothes=("linen", "quilt_red", "linen_grey"), name=("cupboard for the table linen", "布草柜"), seed=6)

def umbrella_jar(b):
    """A tall porcelain jar with three oil-paper umbrellas behind the screen."""
    M = JAR; b.part("living.umbrella_jar", name=["jar for umbrellas", "伞缸"], can=["search", "strike"], sound="china", holds=[room_in(M, (-0.042, -0.036, 0.20), (0.07, 0.07, 0.30))]); b.add(glaze([(0.0, 0.010), (0.100, 0.010), (0.104, 0.0), (0.118, 0.0), (0.122, 0.016), (0.130, 0.080), (0.133, 0.250), (0.128, 0.420), (0.138, 0.455), (0.140, 0.462)], 36, (0, 1), 1.0), "bluewhite", M); b.add(revolve([(0.140, 0.462), (0.132, 0.460), (0.121, 0.425), (0.125, 0.250), (0.118, 0.040), (0.0, 0.024)], 30), "cream", M)
    for k, (x, y, a, t) in enumerate(((0.050, 0.045, 0.6, 0.14), (0.070, -0.030, -0.5, 0.17), (0.005, 0.075, 1.9, 0.13))):
        U = M @ T(x, y, 0.035) @ Rz(a) @ Rx(-t * 0.35); n = 14; top = 0.665 + 0.03 * k; paper_ = ("umbrella_oil", "umbrella_red", "umbrella_oil")[k]; b.part(f"living.umbrella{k + 1}", name=["oil-paper umbrella", "油纸伞"], can=["lift"], sound="paper", on="living.umbrella_jar")
        a_ = np.linspace(0, 2 * PI, 2 * n + 1)[:-1]; ridge = np.where(np.arange(2 * n) % 2 == 0, 1.0, 0.80); z = np.array([0.0, 0.03, 0.10, 0.35, 0.55, top - 0.02, top]); rr = np.array([0.006, 0.012, 0.017, 0.027, 0.033, 0.036, 0.034]); P_ = np.stack([rr[:, None] * ridge * np.cos(a_ + 0.25 * z[:, None]), rr[:, None] * ridge * np.sin(a_ + 0.25 * z[:, None]), np.repeat(z[:, None], 2 * n, 1)], -1); c = 2 * n; i, j = [q.ravel() for q in np.meshgrid(np.arange(6), np.arange(c), indexing="ij")]; v = P_.reshape(-1, 3); b.add(Geo(v, np.stack([i * c + j, i * c + (j + 1) % c, (i + 1) * c + (j + 1) % c, (i + 1) * c + j], 1), pc=v.copy()), paper_, U)
        for q in a_[::2]: b.add(tube([(0.0335 * math.cos(q + 0.17), 0.0335 * math.sin(q + 0.17), top - 0.004), (0.026 * math.cos(q + 0.17), 0.026 * math.sin(q + 0.17), top + 0.018)], [0.0032, 0.0024], 4), "bamboo_old", U)
        b.add(revolve([(0.026, top + 0.010), (0.010, top + 0.020), (0.0, top + 0.021)], 14), "soot", U); b.add(tube([(0, 0, top), (0, 0, top + 0.17)], 0.0082, 8), "bamboo_old", U); b.add(revolve([(0.0095, 0.0), (0.0125, 0.008), (0.0125, 0.070), (0.010, 0.078), (0.0, 0.080)], 12), "horn", U, T(0, 0, top + 0.13)); b.add(tube([(0.0345 * math.cos(q), 0.0345 * math.sin(q), 0.52) for q in np.arange(16) * PI / 8], 0.0026, 5, closed=True), "rope", U)
    b.part()

def window_table(b):
    """A narrow table under the western window: teapot in its basket-warmer's place, two cups, one of them turned over."""
    M = TEA; w, d, h = 0.94, 0.36, 0.80; b.part("living.tea_table", name=["narrow table", "茶几"], can=["mark", "strike"], sound="wood"); add = lambda g, *m, mat=DARK, **k: b.add(g, mat, M, *m, **k); [add(hewn(w, d / 2 - 0.0008, 0.030, 0.005, 0.0005, 0.0008, step=0.4, chips=1, grain="x"), T(0, s * d / 4, h - 0.015)) for s in (-1, 1)]
    for sx in (-1, 1):
        for sy in (-1, 1): add(hewn(0.042, 0.042, h - 0.03, 0.008, 0.0006, 0.0010, step=0.4, chips=1, checks=1, grain="z"), T(sx * (w / 2 - 0.045), sy * (d / 2 - 0.040), (h - 0.03) / 2))
        add(rbox(0.024, d - 0.12, 0.028, 0.004, 1, "y"), T(sx * (w / 2 - 0.045), 0, 0.16)); add(F.apron(d - 0.12, 0.070, 0.030, 0.016), T(sx * (w / 2 - 0.045), 0, h - 0.030) @ Rz(PI / 2))
    [add(F.apron(w - 0.13, 0.080, 0.034, 0.018), T(0, s * (d / 2 - 0.040), h - 0.030)) for s in (-1, 1)]; [add(rbox(w - 0.13, 0.022, 0.026, 0.004, 1, "x"), T(0, s * (d / 2 - 0.040), 0.13)) for s in (-1, 1)]
    top = M @ T(0, 0, h); b.part("living.teapot", name=["teapot", "茶壶"], can=["lift", "break", "search"], state="whole", shown=["whole"], sound="china", holds=[room_in(top @ T(-0.12, 0.01, 0), (0, 0, 0.056), (0.055, 0.055, 0.045))]); K = top @ T(-0.12, 0.01, 0) @ Rz(2.4); props.teapot(b, K); b.part("living.teapot.broken", of="living.teapot", name=["broken teapot", "碎茶壶"], state="whole", shown=["broken"], hidden=True, sound="china", pivot=[float(x) for x in K[:3, 3]]); [b.add(g, "bluewhite", M @ T(-0.12, -0.42, 0.003), rnd=0.1 * j) for j, g in enumerate(kit.shards([(0, 0), (0.045, 0), (0.068, 0.030), (0.074, 0.060), (0.060, 0.095), (0.030, 0.115)], 9, 21, 0.003, spread=0.20))]
    b.part("living.teacup1", name=["teacup", "茶杯"], can=["lift"], sound="china"); props.cup(b, top @ T(0.10, -0.06, 0)); b.part("living.teacup2", name=["teacup, turned over", "倒扣的茶杯"], can=["lift", "search"], sound="china"); props.cup(b, top @ T(0.27, 0.03, 0.0605) @ Rx(PI), tea=False); b.part()

def small_table(b, k, M):
    """方几: the little table between two guests' chairs, with a shelf below."""
    w, d, h = 0.40, 0.36, 0.665; hx, hy = w / 2 - 0.030, d / 2 - 0.030; add = lambda g, *m, mat=W, **q: b.add(g, mat, M, *m, **q); b.part(f"living.small_table{k}", name=["small tea table", "方几"], can=["mark", "strike", "search"], sound="wood", holds=[room_in(M, (0, 0, 0.30), (0.22, 0.18, 0.10))]); [add(rbox(w - 0.03, (d - 0.03) / 2 - 0.0006, 0.016, 0.002, 1, "x"), T(0, s * (d - 0.03) / 4, h - 0.010)) for s in (-1, 1)]; nice(b, M, w - 0.028, d - 0.028, h - 0.036, h, W, 0.014)
    for sx in (-1, 1):
        for sy in (-1, 1): add(hewn(0.036, 0.036, h - 0.034, 0.007, 0.0004, 0.0006, step=0.3, chips=1, grain="z"), T(sx * hx, sy * hy, (h - 0.034) / 2)); add(rbox(0.046, 0.046, 0.026, 0.009, 2, "z"), T(sx * (hx - 0.003), sy * (hy - 0.003), 0.013))
    [add(F.apron(2 * hx - 0.036, 0.064, 0.028, 0.015), T(0, s * hy, h - 0.036)) for s in (-1, 1)]; [add(F.apron(2 * hy - 0.036, 0.064, 0.028, 0.015), T(s * hx, 0, h - 0.036) @ Rz(PI / 2)) for s in (-1, 1)]; add(rbox(2 * hx + 0.02, 2 * hy + 0.02, 0.014, 0.003, 1, "x"), T(0, 0, 0.225)); [add(rbox(2 * hx - 0.036, 0.020, 0.024, 0.004, 1, "x"), T(0, s * hy, 0.210)) for s in (-1, 1)]; [add(rbox(0.020, 2 * hy - 0.036, 0.024, 0.004, 1, "y"), T(s * hx, 0, 0.210)) for s in (-1, 1)]; b.part()

def flower_stand(b):
    """花几 in the corner by the front window, with a plum tree nobody has watered."""
    M = STAND; h = 0.92; w = 0.31; add = lambda g, *m, mat=DARK, **k: b.add(g, mat, M, *m, **k); b.part("living.flower_stand", name=["flower stand", "花几"], can=["strike"], sound="wood"); [add(rbox(w, w / 2 - 0.0008, 0.024, 0.005, 1, "x"), T(0, s * w / 4, h - 0.012)) for s in (-1, 1)]
    for sx in (-1, 1):
        for sy in (-1, 1): add(tube(spline([(sx * 0.118, sy * 0.118, h - 0.024), (sx * 0.126, sy * 0.126, h - 0.12), (sx * 0.112, sy * 0.112, h * 0.45), (sx * 0.112, sy * 0.112, 0.10), (sx * 0.128, sy * 0.128, 0.010)], 3), [0.017, 0.018, 0.017, 0.016, 0.015, 0.014, 0.0135, 0.0135, 0.013, 0.013, 0.0145, 0.017, 0.018], 8))
    [add(F.apron(0.205, 0.075, 0.034, 0.014), Rz(k * PI / 2) @ T(0, -0.114, h - 0.024)) for k in range(4)]; add(rbox(0.225, 0.225, 0.014, 0.003, 1, "x"), T(0, 0, 0.235)); [add(rbox(0.200, 0.016, 0.020, 0.003, 1, "x"), Rz(k * PI / 2) @ T(0, -0.110, 0.220)) for k in range(4)]
    P_ = M @ T(0, 0, h); b.part("living.plum", name=["withered plum in a pot", "枯梅盆景"], can=["lift", "search", "break"], state="whole", shown=["whole"], sound="china", on="living.flower_stand", holds=[room_in(P_, (0.03, 0.03, 0.105), (0.05, 0.05, 0.02))], buried=True); b.add(revolve([(0.0, 0.010), (0.062, 0.010), (0.066, 0.0), (0.078, 0.0), (0.080, 0.014), (0.104, 0.060), (0.114, 0.110), (0.124, 0.116), (0.124, 0.126), (0.112, 0.126), (0.104, 0.112), (0.0, 0.112)], 32), "celadon", P_); b.add(revolve([(0.106, 0.110), (0.06, 0.119), (0.0, 0.122)], 20), "soil", P_)
    q = np.random.default_rng(31); limbs = []
    def grow(p, d, L, r, n):
        m = 5; Q = [np.array(p, float)]; d = np.array(d, float)
        for i in range(m): d = d / np.linalg.norm(d) + q.normal(0, 0.24, 3) + [0, 0, 0.05]; d /= np.linalg.norm(d); Q.append(Q[-1] + d * L / m)
        limbs.append((Q, r))
        if n: [grow(Q[i], d + q.normal(0, 0.8, 3), L * q.uniform(0.55, 0.8), r * 0.55, n - 1) for i in (2, 3, 5)]
    grow((0.0, 0.0, 0.112), (0.25, -0.12, 1.0), 0.30, 0.0125, 2); [b.add(tube(Q, np.linspace(r, r * 0.45, len(Q)), 6 if r > 0.004 else 4), "bark_plum", P_) for Q, r in limbs]; b.add(join([ball(0.0042, 0.0042, 0.0032, 5, 4).at(T(*Q[k])) for Q, r in limbs if r < 0.008 for k in (3, 5) if q.random() < 0.6]), "bud", P_)
    b.part("living.plum.broken", of="living.plum", name=["broken pot", "碎花盆"], state="whole", shown=["broken"], hidden=True, sound="china", pivot=[float(x) for x in P_[:3, 3]]); O = M @ T(-0.10, 0.52, 0.003); [b.add(g, "celadon", O, rnd=0.1 * j) for j, g in enumerate(kit.shards([(0.0, 0.0), (0.078, 0.0), (0.104, 0.060), (0.120, 0.120)], 8, 23, 0.006, spread=0.20))]; b.add(revolve([(0.115, 0.0), (0.075, 0.020), (0.03, 0.032), (0.0, 0.034)], 18, wob=lambda a: 1 + 0.18 * np.sin(a * 3 + 1)), "soil", O); b.part()

def scrapes(b):
    """Scratches in the bricks where the sixth stool goes to the table, again and again."""
    from living_room.dining import SEAT, seat
    q = np.random.default_rng(2)
    for x, y in ((-0.13, -0.13), (0.13, -0.13), (-0.13, 0.13), (0.13, 0.13)):
        for k in range(2): x1, L = x + q.normal(0, 0.007), q.uniform(0.24, 0.42); y0 = -SEAT - 0.36 + y + q.uniform(-0.02, 0.05); b.add(rbox(q.uniform(0.0035, 0.007), L, 0.0022, 0.0008, 1, "y"), "scratch", seat(6) @ T(x1, y0 + L / 2, 0.0022) @ Rz(q.normal(0, 0.03)))

def by_the_door(b):
    """The cat's dish. It has been licked clean."""
    M = T(1.60, 0.98, 0.0015); b.part("living.cat_dish", name=["cat's dish", "猫食碗"], can=["lift", "strike"], sound="china"); b.add(revolve([(0.0, 0.004), (0.040, 0.004), (0.043, 0.0), (0.050, 0.0), (0.054, 0.010), (0.074, 0.030), (0.078, 0.034), (0.074, 0.034), (0.050, 0.014), (0.0, 0.011)], 26), "clay_glaze", M); b.add(tube([(-0.030, -0.006, 0.0165), (0.0, 0.002, 0.0145), (0.030, 0.004, 0.0165)], 0.0012, 5), "cream", M); [b.add(tube([(x, -0.004 + x * 0.16, 0.016), (x + 0.004, 0.008 + x * 0.16, 0.0185)], 0.0007, 4), "cream", M) for x in np.linspace(-0.022, 0.018, 6)]; [b.add(tube([(x, 0.0 + x * 0.16, 0.016), (x + 0.004, -0.012 + x * 0.16, 0.0185)], 0.0007, 4), "cream", M) for x in np.linspace(-0.022, 0.018, 6)]; b.part()


def build(b):
    screen(b); side_table(b); clock(b); vase(b); mirror_stand(b); armchair(b, 1, CHAIRS[1], ["armchair", "太师椅"]); armchair(b, 2, CHAIRS[2], ["the master's armchair", "老爷的太师椅"]); footwarmer(b); [armchair(b, k, M, ["guest's chair", "客座椅"]) for k, M in GUESTS.items()]; [small_table(b, k, M) for k, M in SMALL.items()]; portraits(b); [lantern(b, k, M) for k, M in LANTERNS.items()]; brazier(b); heights(b); knife(b); cupboard(b); umbrella_jar(b); window_table(b); flower_stand(b); scrapes(b); by_the_door(b)

def colliders(W, c):
    """What stands where people walk. The screen is a wall from pillar to pillar, also when its window is open."""
    r = lambda x0, y0, x1, y1: dict(t="r", x0=x0, y0=y0, x1=x1, y1=y1)
    return [r(-2.40, 4.93, 2.40, 5.08), W.around(SIDE, 2.10, 0.42), *(W.around(M, 0.60, 0.50) for M in [*CHAIRS.values(), *GUESTS.values()]), *(W.around(M, 0.42, 0.38) for M in SMALL.values()), *(c(M, 0.18) for M in LANTERNS.values()), c(BRAZIER, 0.30), W.around(CUPBOARD, 1.18, 0.62), c(JAR, 0.16), W.around(TEA, 0.96, 0.38), W.around(STAND, 0.33, 0.33)]
