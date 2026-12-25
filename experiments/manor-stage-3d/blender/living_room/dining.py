"""The round table, laid for five with six bowls, and its six stools. House axes, metres. `python build.py` puts everything together."""
import math
import numpy as np
from family_house import furniture as F
from family_house.shell import bar
from opera_stage import kit, props
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, ball, extrude, join, rbox, revolve, room_in, sheet, tube, turn_about

PI = math.pi; W, DARK = "living_wood", "bed_wood"; R = np.random.default_rng(77)
TABLE = T(0.0, 2.95, 0) ; TOP, RAD = 0.785, 0.66                     # middle, height and radius of the round table
SEAT = 0.95                                                         # how far the middle of a stool is from the table's middle when somebody sits at it
ANGLE = {1: 60, 2: 180, 3: 120, 4: 240, 5: 300, 6: 0}               # where the stools stand, in degrees from the east. None stands in the way from the front door; the sixth is alone at the east side
def seat(k): return TABLE @ Rz(math.radians(ANGLE[k]) + PI / 2)       # frame of a place at the table: who sits there is at -Y and looks along +Y

def glaze(profile, seg=26, v=(0.0, 1.0), times=1.0):
    """A turned piece of porcelain with the painted band of `bluewhite`: v is how much of its height is laid on the wall, times: how often round."""
    g = revolve(profile, seg); s = g.uv[:, 1] / g.uv[:, 1].max(); g.uv = np.stack([g.uv[:, 0] * times, v[0] + s * (v[1] - v[0])], 1); return g

BOWL = [(0.0, 0.006), (0.027, 0.006), (0.029, 0.0), (0.033, 0.0), (0.034, 0.008), (0.046, 0.018), (0.057, 0.037), (0.0625, 0.058), (0.0645, 0.066)]
def bowl(b, M, n=24):
    b.add(glaze(BOWL, n, (0.22, 0.76), 1.0), "bluewhite", M); b.add(revolve([(0.0645, 0.066), (0.0620, 0.0655), (0.055, 0.038), (0.042, 0.021), (0.0, 0.015)], n), "cream", M)

def rice(b, M, z, r, high, seed, bitten=False):
    """Rice in a bowl: heaped, or eaten down on one side."""
    q = np.random.default_rng(seed); a = np.linspace(0, 1, 7); g = revolve([(r * math.cos(t * PI / 2), z + high * math.sin(t * PI / 2)) for t in a], 20); d = np.hypot(g.v[:, 0], g.v[:, 1]); g.v[:, 2] += 0.0016 * np.sin(g.v[:, 0] * 700 + seed) * np.sin(g.v[:, 1] * 640) * (d < r * 0.95) - (0.016 * np.exp(-((g.v[:, 0] - 0.02) ** 2 + (g.v[:, 1] + 0.012) ** 2) / 0.0007) if bitten else 0); g.pc = g.v.copy(); g.uv = None; b.add(g, "rice", M)
    b.add(join([ball(0.0036, 0.0015, 0.0013, 5, 3).at(T(x, y, z + high * math.sqrt(max(0, 1 - (x * x + y * y) / r ** 2)) + 0.0012), Rz(w)) for x, y, w in zip(q.normal(0, r * 0.36, 16), q.normal(0, r * 0.36, 16), q.uniform(0, 6, 16)) if x * x + y * y < 0.8 * r * r]), "rice", M)

def stick(L=0.25): return [rbox(0.0062, 0.0062, L * 0.62, 0.0008, 1, "z").at(T(0, 0, L * 0.69)), revolve([(0.0, 0.0), (0.0018, 0.0), (0.0028, L * 0.38)], 7)]      # one chopstick, its tip at the origin
def pair(b, M, gap=0.008, wide=0.0):
    for s in (-1, 1): [b.add(g, "lacquer_black", M, T(s * gap / 2, 0, 0) @ Ry(s * wide)) for g in stick()]

def fish(b, M, L=0.25):
    """A steamed carp, one side already eaten down to the bone."""
    t = np.linspace(0, 1, 15); wide = 0.030 * np.sin(np.clip(t * 1.12, 0, 1) * PI) ** 0.7 + 0.006 * (t > 0.85); tall = 0.017 * np.sin(np.clip(t * 1.1, 0, 1) * PI) ** 0.75 + 0.004
    def f(U, V): a = V * PI; w, h = np.interp(U, t, wide), np.interp(U, t, tall); gone = np.clip(np.sin((U - 0.42) / 0.30 * PI), 0, 1) * (np.abs(U - 0.57) < 0.15) * np.clip(np.cos(a) * 2, 0, 1); return (U - 0.5) * L, w * np.cos(a) + 0.012 * np.sin(U * 3), h * np.sin(a) * (1 - 0.72 * gone) + 0.001
    b.add(sheet(f, 26, 9), "fish", M); b.add(extrude([(0, -0.006), (0.036, -0.034), (0.029, 0.0), (0.038, 0.030), (0, 0.006)], 0.004, 0.001).at(Rx(-PI / 2)), "fish", M, T(L * 0.48, 0.001, 0.006))
    b.add(ball(0.0045, seg=8, rings=5), "cream", M, T(-L * 0.40, 0.011, 0.0135)); b.add(ball(0.0022, seg=6, rings=4), "soot", M, T(-L * 0.402, 0.012, 0.0175)); [b.add(tube([(x, 0.002, 0.0050), (x + 0.004, 0.012, 0.0065), (x + 0.006, 0.022, 0.004)], 0.0008, 4), "cream", M) for x in np.linspace(-0.012, 0.045, 9)]; b.add(tube([(-0.03, 0.002, 0.0062), (0.06, 0.004, 0.0062)], 0.0014, 5), "cream", M)
    for k in range(14): x, y, a = R.uniform(-0.10, 0.10), R.uniform(-0.035, 0.035), R.uniform(0, 6); b.add(rbox(0.034, 0.0022, 0.0022, 0.0006), "greens", M, T(x, y, 0.012 + 0.010 * math.cos(y * 40)), Rz(a), Ry(R.normal(0, 0.2)))

def plate(b, M, r, n=36, band=(0.42, 0.62), oval=1.0):
    Z = M @ S(1, oval, 1); b.add(glaze([(0.0, 0.004), (r * 0.52, 0.004), (r * 0.54, 0.0), (r * 0.58, 0.0), (r * 0.60, 0.007), (r * 0.82, 0.014), (r, 0.026)], n, (0.3, 0.7), 2), "bluewhite", Z); b.add(glaze([(r, 0.026), (r * 0.985, 0.0285), (r * 0.80, 0.0175), (r * 0.62, 0.0115)], n, band, 2), "bluewhite", Z); b.add(revolve([(r * 0.62, 0.0115), (0.0, 0.0105)], n), "cream", Z)

def heap(b, M, r, high, mat, seed, n=70, size=(0.022, 0.009, 0.003), base="tea"):
    """Food in a dish: many small pieces on a low mound."""
    q = np.random.default_rng(seed); b.add(revolve([(r, 0.0), (r * 0.6, high * 0.45), (0.0, high * 0.75)], 18), base, M); G = []
    for _ in range(n): a, d = q.uniform(0, 6.28), r * 0.93 * math.sqrt(q.random()); G.append(rbox(size[0] * q.uniform(0.6, 1.3), size[1] * q.uniform(0.7, 1.3), size[2], min(size) * 0.4).at(T(d * math.cos(a), d * math.sin(a), 0.002 + high * (1 - (d / r) ** 2) * q.uniform(0.7, 1.05)), Rz(q.uniform(0, 6)), Rx(q.normal(0, 0.5)), Ry(q.normal(0, 0.35))))
    b.add(join(G), mat, M)

def ring_apron(r, z, drop, th, n=96, bend=0.0):
    """The board under a round top. drop(angle): how far it hangs down there."""
    a = np.arange(n) * 2 * PI / n; d = np.array([drop(q) for q in a]); lv = [0.0, 0.35, 0.8, 1.0]; ring = lambda rad, k: np.stack([(rad + bend * math.sin(k * PI)) * np.cos(a), (rad + bend * math.sin(k * PI)) * np.sin(a), z - d * k], 1); P = np.stack([ring(r, k) for k in lv] + [ring(r - 0.004, 1.0) - [0, 0, 0.003], ring(r - th, 1.0), ring(r - th, 0.0)], 0); m = len(P); i, j = [q.ravel() for q in np.meshgrid(np.arange(m - 1), np.arange(n), indexing="ij")]; f = lambda p, q: p * n + q % n
    v = P.reshape(-1, 3); g = Geo(v, np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1), pc=np.stack([v[:, 2], np.tile(np.zeros(n), m), np.tile(a * r, m)], 1), edge=np.repeat([0, 0, 0.2, 1, 1, 0, 0], n)); w = g.v[g.q[0]]; out = np.cross(w[1] - w[0], w[2] - w[0]) @ [*w[0][:2], 0] > 0; g.q = g.q if out else g.q[:, ::-1]; return g

def table(b):
    """圆桌: a top of boards in a ring of eight pieces, a waist, a cusped apron, six bowed legs and a low ring with a disc between them, where something can lie."""
    b.part("living.table", name=["round dining table", "圆饭桌"], can=["search", "mark", "strike"], sound="wood", holds=[room_in(TABLE, (0, 0, 0.225), (0.20, 0.20, 0.06))]); add = lambda g, *m, mat=W, **k: b.add(g, mat, TABLE, *m, **k); h = TOP; r0 = RAD - 0.105; flat = Rx(-PI / 2)
    for k in range(8):                                              # the ring: grain runs round
        a = np.linspace(-PI / 8 + 0.0006, PI / 8 - 0.0006, 7); out = [(RAD * math.sin(q), RAD * math.cos(q)) for q in a]; inn = [(r0 * math.sin(q), r0 * math.cos(q)) for q in a[::-1]]; add(extrude(out + inn, 0.034, 0.0045), Rz(k * PI / 4), T(0, 0, h - 0.017), flat)
    n = 6; e = r0 - 0.0008; xs = np.linspace(-e, e, n + 1)
    for x0, x1 in zip(xs[:-1], xs[1:]):                             # and five boards inside, cut to the circle
        t = np.linspace(x0 + 0.0005, x1 - 0.0005, 7); y = np.sqrt(np.maximum(e * e - t * t, 1e-5)); add(extrude([*zip(t, y), *zip(t[::-1], -y[::-1])], 0.028, 0.0018, "z"), T(0, 0, h - 0.0155 + R.normal(0, 0.0004)), flat)
    add(revolve([(RAD - 0.16, h - 0.060), (RAD - 0.085, h - 0.060), (RAD - 0.080, h - 0.048), (RAD - 0.060, h - 0.040), (RAD - 0.030, h - 0.034)], 56)); add(revolve([(RAD - 0.10, h - 0.092), (RAD - 0.100, h - 0.058)], 56)); add(revolve([(RAD - 0.14, h - 0.098), (RAD - 0.080, h - 0.098), (RAD - 0.074, h - 0.092), (RAD - 0.080, h - 0.086), (RAD - 0.100, h - 0.085)], 56))
    cusp = lambda q: 0.078 - 0.030 * abs(math.sin(q * 3 + PI / 2)) ** 0.7 + 0.010 * math.cos(q * 12); add(ring_apron(RAD - 0.084, h - 0.096, cusp, 0.022, 96, 0.006))
    for k in range(6):
        a = PI / 6 + k * PI / 3; L = Rz(a); path = [(RAD - 0.094, 0, h - 0.094), (RAD - 0.070, 0, h - 0.17), (RAD - 0.082, 0, h - 0.30), (RAD - 0.150, 0, 0.27), (RAD - 0.190, 0, 0.13), (RAD - 0.170, 0, 0.050), (RAD - 0.130, 0, 0.022)]; p = np.asarray(F_spline(path, 5)); add(tube(p, np.interp(np.linspace(0, 1, len(p)), [0, 0.16, 0.45, 0.72, 0.90, 1], [0.034, 0.036, 0.026, 0.020, 0.023, 0.019]), 10, squash=1.25), L); add(ball(0.024, 0.023, 0.020, 12, 8), L, T(RAD - 0.124, 0, 0.019))
        add(OA_scroll(0.105, 0.052), L, T(RAD - 0.050, 0, h - 0.150), Rz(PI / 2), Rx(-0.15)); add(rbox(RAD - 0.185 - 0.13, 0.026, 0.024, 0.006, 1, "x"), L, T((RAD - 0.185 + 0.13) / 2, 0, 0.170))
    add(tube([(0.395 * math.cos(q), 0.395 * math.sin(q), 0.170) for q in np.arange(48) * 2 * PI / 48], 0.0145, 8, closed=True, squash=0.9)); add(revolve([(0.0, 0.164), (0.150, 0.164), (0.158, 0.172), (0.158, 0.182), (0.150, 0.190), (0.140, 0.187), (0.0, 0.187)], 32)); b.part()

def F_spline(path, n):
    from scipy.interpolate import CubicSpline
    p = np.asarray(path, float); return CubicSpline(np.arange(len(p)), p)(np.linspace(0, len(p) - 1, (len(p) - 1) * n + 1))

def OA_scroll(w, h): return kit.scrollwork(w, h, 2, 0.0055, 5, leaf=False)

def stools(b):
    for k in (1, 3, 4, 5): F.stool(b, f"living.stool{k}", seat(k) @ T(R.normal(0, 0.02), -SEAT + R.uniform(-0.02, 0.05), 0) @ Rz(R.uniform(-0.3, 0.3)), wood=W, push=(0, -0.30), seed=k)
    M = seat(2) @ T(-0.13, -SEAT - 0.30, 0); F.stool(b, "living.stool2", M @ Rz(0.35), wood=W, push=tuple((Rz(-0.35)[:3, :3] @ [0.13, 0.30, 0])[:2])); b.part("living.stool2", name=["stool, pushed back", "推开的凳子"], values={"0": "pushed back in a hurry", "1": "at the table"})
    M = seat(6) @ T(0, -SEAT - 0.36, 0); F.stool(b, "living.stool6", M, wood=W); b.part("living.stool6", name=["the sixth stool", "第六张凳子"], poses={"0": F.pose(), "1": F.pose(M, move=(0, 0.18, 0)), "2": F.pose(M, move=(0, 0.36, 0))}, start="0", values={"0": "away from the table", "1": "closer", "2": "at the table"}); b.things["living.stool6"].pop("slide"); b.part()

def places(b):
    """Five have eaten. The sixth bowl is full, and the chopsticks stand upright in it, as they are set for the dead."""
    for k in range(1, 7):
        M = seat(k) @ T(0, 0, TOP); six = k == 6; at = M @ T(-0.035, -0.475, 0) @ Rz(R.uniform(0, 6)); z0, r, high = [(0, 0, 0), (0.028, 0.050, 0.006), (0.036, 0.054, 0.010), (0.022, 0.043, 0.005), None, (0.034, 0.053, 0.008), (0.054, 0.0595, 0.030)][k] or (0, 0, 0); p = [float(x) for x in at[:3, 3]]
        b.part(f"living.bowl{k}", name=["the sixth bowl", "第六只碗"] if six else ["rice bowl", "饭碗"], can=["lift", "break"], sound="china", state="whole", shown=["whole"], **(dict(loud=True) if six else {})); bowl(b, at)
        if high: rice(b, at, z0, r, high, k, not six)
        else: b.add(join([ball(0.0036, 0.0015, 0.0013, 5, 3).at(T(0.035 * math.cos(q), 0.035 * math.sin(q), 0.021), Rz(q)) for q in (0.4, 1.5, 1.9, 4.0)]), "rice", at)
        b.part(f"living.bowl{k}.broken", of=f"living.bowl{k}", name=["broken bowl", "碎碗"], state="whole", sound="china", shown=["broken"], hidden=True, pivot=p); out = seat(k) @ T(0, -0.80 if not six else -0.86, 0.003); [b.add(g, "bluewhite", out, rnd=0.1 * j) for j, g in enumerate(kit.shards([(0.0, 0.004), (0.033, 0.004), (0.050, 0.022), (0.0625, 0.062)], 6, 30 + k, 0.003, spread=0.13))]
        flat = M @ T(0.075, -0.335, 0.0115) @ Rz(R.normal(0, 0.05)) @ Rx(PI / 2 + 0.020)
        if six:
            up = at @ T(0.0, 0.0, 0.030); up[:3, :3] = M[:3, :3]; lean = up @ Ry(0.05) @ Rx(-0.04); b.part("living.bowl6.chopsticks", of="living.bowl6.chopsticks", name=["upright chopsticks", "插着的筷子"], can=["move", "lift"], state="pose", sound="wood", by_hand=True, on="living.bowl6", pivot=[float(x) for x in lean[:3, 3]], values={"0": "flat beside the bowl", "1": "upright in the rice"}, start="1")
            pair(b, lean, 0.016, 0.015); Q = flat[:3, :3] @ lean[:3, :3].T; from mathutils import Matrix; q = Matrix(Q.tolist()).to_quaternion(); b.things["living.bowl6.chopsticks"]["poses"] = {"1": F.pose(), "0": dict(quat=[round(v, 5) for v in (q.x, q.y, q.z, q.w)], move=[round(float(v), 4) for v in flat[:3, 3] - lean[:3, 3]])}
        else: b.part(f"living.chopsticks{k}", name=["chopsticks", "筷子"], can=["lift"], sound="wood"); pair(b, flat, 0.010 if k != 2 else 0.020, 0.0 if k != 2 else 0.05)
        b.part(); b.add(glaze([(0.0, 0.0), (0.010, 0.0), (0.012, 0.004), (0.008, 0.010), (0.0, 0.0105)], 10, (0.4, 0.6)), "bluewhite", M, T(0.0750, -0.350, 0) @ S(2.0, 0.8, 0.9))                          # rest for the chopsticks
        b.part(f"living.cup{k}", name=["wine cup", "酒盅"], can=["lift"], sound="china"); c = M @ T(-0.115, -0.355, 0); b.add(glaze([(0.0, 0.003), (0.011, 0.003), (0.012, 0.0), (0.014, 0.0), (0.014, 0.006), (0.021, 0.016), (0.0245, 0.034)], 18, (0.25, 0.75)), "bluewhite", c); b.add(revolve([(0.0245, 0.034), (0.0230, 0.0338), (0.018, 0.016), (0.0, 0.009)], 18), "cream", c); k in (1, 3, 6) and b.add(revolve([(0.0, 0.026), (0.0216, 0.026)], 18), "tea", c); b.part()

def dishes(b):
    C = TABLE @ T(0, 0, TOP); at = lambda x, y, a=0.0: C @ T(x, y, 0) @ Rz(a)
    b.part("living.fish", name=["fish on a plate", "蒸鱼"], can=["lift"], sound="china"); M = at(0.02, 0.215, 0.12); plate(b, M, 0.175, 40, oval=0.62); b.add(revolve([(0.0, 0.0135), (0.112, 0.0135)], 28), "tea", M @ S(1, 0.62, 1)); fish(b, M @ T(0, 0, 0.0135))
    b.part("living.tureen", name=["soup tureen", "汤盆"], can=["search"], sound="china", holds=[room_in(at(-0.03, -0.03), (0, 0, 0.060), (0.09, 0.09, 0.05))]); M = at(-0.03, -0.03, 0.3); b.add(glaze([(0.0, 0.008), (0.048, 0.008), (0.050, 0.0), (0.057, 0.0), (0.058, 0.012), (0.086, 0.034), (0.100, 0.066), (0.102, 0.094)], 36, (0.18, 0.74), 1.5), "bluewhite", M); b.add(revolve([(0.102, 0.094), (0.098, 0.094), (0.096, 0.066), (0.082, 0.038), (0.050, 0.018), (0.0, 0.016)], 36), "cream", M); b.add(revolve([(0.0, 0.032), (0.076, 0.032)], 26), "tea", M)
    [b.add(ball(0.013, 0.010, 0.016, 8, 6), "cream", M, T(s * 0.108, 0, 0.066)) for s in (-1, 1)]
    b.part("living.tureen.lid", of="living.tureen", name=["lid of the tureen", "汤盆盖"], state="leaf", can=["open", "lift"], sound="china", by_hand=True, on="living.tureen", slide=[0.03, -0.215, 0.045 - 0.140], start="shut", loud=True); L = M @ T(0, 0, 0.096); b.add(glaze([(0.104, 0.000), (0.106, 0.004), (0.098, 0.018), (0.066, 0.036), (0.026, 0.044), (0.012, 0.045)], 36, (0.24, 0.72), 1.5), "bluewhite", L); b.add(revolve([(0.104, 0.000), (0.098, 0.000), (0.092, 0.014), (0.060, 0.030), (0.0, 0.037)], 28), "cream", L); b.add(revolve([(0.010, 0.044), (0.009, 0.052), (0.017, 0.060), (0.016, 0.068), (0.0, 0.074)], 18), "cream", L)
    b.part("living.greens", name=["cold greens", "凉菜"], can=["lift"], sound="china"); M = at(0.205, 0.02); plate(b, M, 0.095); heap(b, M @ T(0, 0, 0.012), 0.058, 0.026, "greens", 5, 80, (0.030, 0.007, 0.0022))
    b.part("living.meat", name=["braised meat", "红烧肉"], can=["lift"], sound="china"); M = at(-0.235, 0.075); plate(b, M, 0.092); q = np.random.default_rng(3); [b.add(rbox(0.026, 0.024, 0.017, 0.004, 2), "meat", M, T(0.034 * math.cos(a) * d, 0.034 * math.sin(a) * d, 0.021 + z), Rz(q.uniform(0, 6)), Rx(q.normal(0, 0.15))) for a, d, z in ((0, 1, 0), (1.3, 1, 0), (2.7, 1.05, 0), (4.0, 1, 0), (5.1, 1.1, 0), (0.5, 0.35, 0.016), (3.2, 0.5, 0.015))]; b.add(revolve([(0.0, 0.0145), (0.056, 0.0135)], 22), "tea", M)
    b.part("living.seeds", name=["melon seeds", "瓜子"], can=["lift"], sound="china"); M = seat(2) @ T(-0.235, -0.44, TOP); props.dish(b, M, "bluewhite", "seeds")
    b.part("living.shells", name=["seed shells", "瓜子壳"], can=["search"], sound="paper"); G = []; q = np.random.default_rng(12)      # the shells lie where the stool was pushed back
    for _ in range(90): x, y = q.normal(-0.17, 0.045), q.normal(-0.55, 0.035); y > -0.645 and G.append(ball(0.0062, 0.0036, 0.0011, 6, 3).at(seat(2), T(x, y, TOP + 0.0016 + 0.003 * q.random() * math.exp(-((x + 0.17) ** 2 + (y + 0.55) ** 2) / 0.001)), Rz(q.uniform(0, 6)), Rx(q.normal(0, 0.3))))
    b.add(join(G), "shells"); b.part(); G = [ball(0.0062, 0.0036, 0.0011, 6, 3).at(seat(2), T(q.normal(-0.20, 0.10), q.normal(-0.80, 0.10), 0.0035), Rz(q.uniform(0, 6)), Rx(q.normal(0, 0.2))) for _ in range(46)]; b.add(join(G), "shells")
    b.part("living.wine_pot", name=["wine pot", "酒壶"], can=["lift", "strike"], sound="metal", loud=True); M = at(0.185, -0.175, 2.2); b.add(revolve([(0.0, 0.0), (0.036, 0.0), (0.038, 0.004), (0.036, 0.010), (0.046, 0.030), (0.049, 0.055), (0.042, 0.082), (0.024, 0.104), (0.018, 0.122), (0.017, 0.146), (0.023, 0.158), (0.0215, 0.160), (0.0, 0.158)], 28), "pewter", M); b.add(revolve([(0.022, 0.160), (0.021, 0.166), (0.010, 0.174), (0.005, 0.178), (0.008, 0.186), (0.0, 0.192)], 18), "pewter", M)
    b.add(tube(F_spline([(0.044, 0, 0.040), (0.070, 0, 0.060), (0.080, 0, 0.105), (0.098, 0, 0.140)], 5), np.linspace(0.010, 0.0042, 16), 9), "pewter", M); b.add(tube(F_spline([(-0.018, 0, 0.140), (-0.052, 0, 0.142), (-0.068, 0, 0.100), (-0.045, 0, 0.055)], 5), 0.0042, 7), "pewter", M); b.part()

def build(b): table(b); stools(b); places(b); dishes(b)
