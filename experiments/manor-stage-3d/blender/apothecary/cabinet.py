"""百眼柜, the hundred-drawer cabinet. Twenty-four drawers really open. They have no rear end, and the cabinet has no back behind them: whoever pulls one out far enough for it to tip looks straight through into the passage."""
import math
import numpy as np
from family_house import furniture as F
from family_house.wear import hewn
from opera_stage.kit import Geo, T, Rx, Ry, Rz, around, ball, rbox, revolve, room_in, sheet, tube
from .labels import cut
from .plan import CAB

PI = math.pi
M = T(CAB["x"][1], CAB["y"][0], 0) @ Rz(PI / 2)                    # local x runs north along the front, local y into the cabinet
W, D, H = CAB["y"][1] - CAB["y"][0], CAB["x"][1] - CAB["x"][0], CAB["h"]
N, SIDE, FOOT, CROWN, BAR = 10, 0.036, 0.10, 0.070, 0.015
PX, PZ = (W - 2 * SIDE) / N, (H - FOOT - CROWN) / N                 # from one drawer to the next
FW, FH = PX - BAR - 0.003, PZ - BAR - 0.004                         # a drawer's front
OPEN = {(1, 7): "leaves", (3, 7): "slices", (6, 7): None, (9, 7): "roots", (0, 6): "berries", (2, 6): "leaves", (3, 6): None, (5, 6): None, (6, 6): "roots", (9, 6): "leaves",
        (0, 5): "slices", (1, 5): "roots", (3, 5): "berries", (4, 5): None, (5, 5): "leaves", (6, 5): "slices", (9, 5): "slices", (0, 4): "leaves", (1, 4): None, (3, 4): "roots", (4, 4): "berries", (5, 4): "roots", (6, 4): None, (9, 4): "leaves"}       # (column, row from below): what lies in it. None in the two columns where the curtain hangs
SCRAPED = (5, 6)                                                   # somebody has scraped the name off this one
PULL, TIP = 0.30, math.radians(8.5)                                # how far it comes out, and how far it tips then
LIFT = 0.012                                                       # its box hangs this much higher than its front, so that it clears the bar while it comes out and tips at once

cell = lambda i, j: (SIDE + (i + .5) * PX, FOOT + (j + .5) * PZ)
name_of = lambda i, j: (N - 1 - j) * N + i                         # which label: read from the top

def front(b, K, i, j, r):
    """The front of a drawer with its label and ring; K: its middle, looking along -Y."""
    old = r.random() < 0.3; g = rbox(FW, 0.020, FH, 0.0045, 1, "x"); hand = np.exp(-(g.v[:, 0] / 0.05) ** 2 - ((g.v[:, 2] + 0.06) / 0.04) ** 2); g.v[:, 1] += np.where(g.v[:, 1] < 0, 0.002 * hand, 0); b.add(g, "drawer_old" if old else "drawer", K, T(0, 0.010, 0))
    L = K @ T(r.normal(0, 0.0012), -0.0012, 0.020) @ Ry(r.normal(0, 0.018))
    if (i, j) == SCRAPED:                                           # bare cedar, one corner of the paper still sticks
        b.add(scrape(0.036, 0.047, r), "cedar", L, rnd=0.5); u0, v0, u1, v1 = cut(name_of(i, j)); v = np.array([(-0.033, 0.043), (-0.009, 0.043), (-0.013, 0.034), (-0.021, 0.031), (-0.024, 0.021), (-0.033, 0.017)]); b.add(Geo(np.column_stack([v[:, 0], 0 * v[:, 0] - 0.0012, v[:, 1]]), g=[list(range(6))[::-1]], uv=np.stack([u0 + (v[:, 0] / 0.066 + .5) * (u1 - u0), v0 + (v[:, 1] / 0.088 + .5) * (v1 - v0)], 1)), "apothecary_labels", L, rnd=0.5)
    else: F.picture(b, L, 0.066, 0.0875, "apothecary_labels", cut(name_of(i, j)), curl=0.004 if r.random() < 0.16 else 0.0, wave=0.0006, seed=int(r.integers(99)))
    P = K @ T(0, 0, -0.045); b.add(revolve([(0.0, 0.0035), (0.008, 0.0035), (0.0145, 0.0015), (0.0155, 0.0)], 10).at(Rx(PI / 2)), "brass_dull", P); b.add(ball(0.0042, seg=6, rings=4), "brass_dull", P, T(0, -0.005, 0)); a = np.linspace(0, 2 * PI, 11)[:-1]; b.add(tube(np.stack([0.0125 * np.cos(a), 0 * a, 0.0125 * np.sin(a)], 1), 0.0019, 4, closed=True), "brass_dull", P, T(0, -0.0085, -0.0115) @ Rx(0.12) @ Rz(r.normal(0, 0.12)))

def scrape(w, h, r):
    n = 20; a = np.arange(n) * 2 * PI / n; k = 1 / np.maximum(np.abs(np.cos(a)), np.abs(np.sin(a))) ** 0.8 * r.uniform(0.86, 1.06, n); v = np.column_stack([w * k * np.cos(a), np.full(n, -0.0002), h * k * np.sin(a)]); return Geo(np.vstack([v, [[0, 0.0006, 0]]]), t=[(i, (i + 1) % n, n) for i in range(n)])

def fill(b, K, what, r, w, d):
    """A thin layer of something dried on the floor of the drawer."""
    f = F.creases(int(r.integers(999)), 6, 0.12); mat = dict(roots="herb_root", slices="herb_slice", leaves="herb_leaf", berries="herb_red")[what]; g = sheet(lambda U, V: ((U - .5) * w, V * d, 0.008 + 0.010 * np.clip(1.5 - V, 0, 1) + 0.0045 * f(U * w * 2, V * d * 2) * np.sin(U * PI) ** 0.3), 7, 12); g.pc = g.v.copy(); g.uv = None; b.add(g, mat, K, rnd=0.5)
    for _ in range(dict(roots=12, slices=16, leaves=12, berries=22)[what]):
        x, y, q = r.uniform(-.42, .42) * w, r.uniform(0.04, 0.90) * d, K @ T(0, 0, 0); l = r.uniform(0.03, 0.065); at = T(x, y, 0.022 - 0.008 * y / d) @ Rz(r.uniform(0, 6)) @ Ry(r.normal(0, 0.22))
        if what == "roots": b.add(tube([(-l / 2, 0, 0), (0, r.uniform(-.006, .006), 0.003), (l / 2, 0, 0)], [0.004, 0.0065, 0.0025], 5), mat, q, at)
        elif what == "slices": b.add(revolve([(0, -0.0008), (r.uniform(0.010, 0.016), -0.0008), (0.011, 0.0012), (0, 0.0004)], 8), mat, q, at)
        elif what == "leaves": b.add(sheet(lambda U, V: ((V - .5) * l, (U - .5) * 0.022 * np.sin(np.clip(V, .03, .97) * PI), 0.007 * np.abs(U - .5) + 0.004 * np.sin(V * 5)), 2, 4), mat, q, at)
        else: b.add(ball(r.uniform(0.0042, 0.0065), seg=6, rings=4), mat, q, at)

def drawer(b, k, i, j, r):
    """Drawer k of those that open. A drawer rests on the bar below it: it comes out, and then turns down over that bar."""
    x, z = cell(i, j); z0 = z - FH / 2; K = M @ T(x, 0.004, z); iw, ln, side = FW - 0.004, 0.395, 0.110; open_ = F.pose(M, (1, 0, 0), TIP, (0, -PULL, 0)); pivot = [round(float(q), 4) for q in (M @ [x, PULL + 0.004, z0, 1])[:3]]
    b.part(f"apothecary.cabinet.drawer_{k:02d}", name=["medicine drawer", "药抽屉"], state="leaf", can=["open", "search"], sound="wood", pivot=pivot, poses={"shut": F.pose(), "open": open_}, values={"shut": "pushed in", "open": "pulled out and tipped: one sees through the cabinet"}, holds=[room_in(M, (x, 0.12, z0 + 0.055), (iw - 0.03, 0.17, 0.06))], reach=1.8, **(dict(note="The name has been scraped off, down to the pale wood. The drawer is empty.") if (i, j) == SCRAPED else {}))
    front(b, K, i, j, r); B = M @ T(x, 0.020, z0 + LIFT); add = lambda g, *m: b.add(g, "drawer_old", B, *m)
    [add(hewn(0.009, ln, side, 0.0025, 0.0004, 0.0004, step=0.2, chips=1, grain="y"), T(s * (iw / 2 - 0.0045), ln / 2, side / 2 + 0.004)) for s in (-1, 1)]; add(rbox(iw - 0.002, ln, 0.007, 0.0015, 1, "y"), T(0, ln / 2, 0.0065))
    if OPEN[i, j]: fill(b, B @ T(0, 0.006, 0.004), OPEN[i, j], r, iw - 0.020, ln - 0.05); add(rbox(iw - 0.02, 0.006, 0.026, 0.0015, 1, "x"), T(0, ln - 0.010, 0.022))      # a low strip keeps the herbs in
    b.part()

def case(b):
    """The cabinet itself. Boards between all rows and columns, a back only where nobody is meant to look through."""
    add = lambda g, *m, mat="cabinet_frame": b.add(g, mat, M, *m); d0, dm = 0.004, D / 2 + 0.002
    for s in (0, 1): add(hewn(SIDE, D, H - 0.03, 0.007, 0.0010, 0.0012, step=0.4, chips=2, grain="z"), T(SIDE / 2 + s * (W - SIDE), D / 2, (H - 0.03) / 2))
    for j in range(N + 1): add(rbox(W - 2 * SIDE + 0.004, D - 0.010, BAR, 0.0022, 1, "x"), T(W / 2, dm, FOOT + j * PZ))
    for i in range(1, N): add(rbox(BAR, D - 0.012, H - FOOT - CROWN, 0.0022, 1, "z"), T(SIDE + i * PX, dm + d0, (FOOT + H - CROWN) / 2))
    add(hewn(W - 0.01, 0.034, FOOT - 0.010, 0.006, 0.0012, 0.0012, step=0.3, chips=4, checks=1, grain="x"), T(W / 2, 0.020, FOOT / 2 - 0.004)); add(rbox(W - 0.02, 0.016, FOOT, 0.002, 1, "x"), T(W / 2, D - 0.012, FOOT / 2))
    add(around(W / 2 - 0.004, D / 2 - 0.004, [(0.0, H - CROWN), (0.010, H - CROWN + 0.008), (0.012, H - 0.034), (0.030, H - 0.014), (0.032, H - 0.002), (0.0, H + 0.004)], 0.9), T(W / 2, D / 2, 0)); add(rbox(W - 0.01, D - 0.01, 0.016, 0.002, 1, "x"), T(W / 2, D / 2, H - 0.008))
    for j in range(N):                                              # the back, as seen from the passage: rough boards, and a hole for every drawer that opens
        shut = [i for i in range(N) if (i, j) not in OPEN]; runs = np.split(shut, np.flatnonzero(np.diff(shut) > 1) + 1)
        for q in runs: a, c = SIDE + q[0] * PX, SIDE + (q[-1] + 1) * PX; b.add(hewn(c - a, 0.012, PZ - 0.004, 0.003, 0.0008, 0.0010, step=0.4, chips=1, checks=int(c - a > 0.5), grain="x"), "poor_wood", M, T((a + c) / 2, D - 0.004, FOOT + (j + .5) * PZ))
    b.part("apothecary.cabinet", name=["hundred-drawer cabinet", "百子柜"], can=["search", "strike"], sound="wood", fits_a_person=True, holds=[room_in(T(0, 0, 0), (0.36, 2.30, 0.92), (0.56, 0.62, 1.70))], note="Behind it is a passage. Whoever stands there sees the hall through every open drawer.")
    [b.add(hewn(0.052, 0.018, H - 0.10, 0.004, 0.0010, 0.0014, step=0.5, chips=1, checks=1, grain="z"), "poor_wood", M, T(x, D + 0.009, H / 2)) for x in (0.045, W - 0.045)]; b.part()

def on_top(b):
    """Baskets and tied stalks up on the cabinet, under the ceiling."""
    r = np.random.default_rng(6); Z = M @ T(0, 0, H + 0.004)
    for k, (x, y, rad, h) in enumerate(((0.28, 0.21, 0.135, 0.105), (1.12, 0.22, 0.150, 0.090))):
        g = revolve([(0, 0.003), (rad * .82, 0.0), (rad * .96, h * .4), (rad, h * .92), (rad * 1.03, h), (rad * .97, h), (rad * .92, h * .5), (rad * .7, h * .55), (0, h * .62)], 20); g.uv = None; a = np.arctan2(g.v[:, 1], g.v[:, 0]); g.pc = np.stack([a * rad, np.hypot(g.v[:, 0], g.v[:, 1]), g.v[:, 2]], 1); b.add(g, "tray_weave", Z, T(x, y, 0), rnd=0.5); a = np.linspace(0, 2 * PI, 21)[:-1]; b.add(tube(np.stack([rad * 1.01 * np.cos(a), rad * 1.01 * np.sin(a), 0 * a + h], 1), 0.007, 5, closed=True), "bamboo_old", Z, T(x, y, 0))
        for _ in range(9): e = r.uniform(0, 6.28); c = rad * 0.6 * math.sqrt(r.random()); b.add(tube([(-0.04, 0, 0), (0, 0.004, 0.006), (0.04, 0, 0)], [0.004, 0.007, 0.003], 5), "herb_root", Z, T(x + c * math.cos(e), y + c * math.sin(e), h * .66) @ Rz(e * 3) @ Ry(r.normal(0, .2)))
    for x, a in ((0.72, 0.12), (1.56, -0.2)): bundle(b, Z @ T(x, 0.20, 0.035) @ Rz(PI / 2 + a) @ Ry(PI / 2), 0.30, 0.036, r)

def bundle(b, K, L, rad, r, mat="herb_leaf", n=15):
    """Dried stalks tied once in the middle, along Z of K."""
    for k in range(n):
        a, c = r.uniform(0, 6.28), rad * math.sqrt(r.random()) * 0.8; p = lambda t, o: (c * math.cos(a) * o + r.normal(0, .003), c * math.sin(a) * o + r.normal(0, .003), (t - .5) * L); b.add(tube([p(0, 1.0), p(0.45, 0.75), p(1.0, 1.75)], [0.0028, 0.0034, 0.0022], 4), "herb_root" if k % 3 == 0 else mat, K)
        if k % 2: q = p(r.uniform(.78, 1.0), 1.6); b.add(sheet(lambda U, V: ((U - .5) * 0.022 * np.sin(np.clip(V, .05, .95) * PI), 0.005 * np.sin(V * 4), V * 0.055), 2, 3), mat, K, T(*q) @ Rz(a) @ Rx(-0.7))
    a = np.linspace(0, 2 * PI, 11)[:-1]; [b.add(tube(np.stack([rad * .72 * np.cos(a), rad * .72 * np.sin(a), 0 * a + z], 1), 0.0032, 4, closed=True), "string", K) for z in (-0.018, -0.011)]

def build(b):
    r = np.random.default_rng(12); case(b); on_top(b); n = {q: k + 1 for k, q in enumerate(sorted(OPEN, key=lambda q: (-q[1], q[0])))}
    for j in range(N):
        for i in range(N):
            if (i, j) in OPEN: drawer(b, n[i, j], i, j, r)
            else: x, z = cell(i, j); front(b, M @ T(x + r.normal(0, .0007), 0.004 + abs(r.normal(0, .0022)) * -1, z) @ Rz(r.normal(0, .006)), i, j, r)
