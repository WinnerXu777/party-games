"""Everything a player can look at, open, take or count in the grotto. Each thing is its own object, modelled round its own base or hinge.

The idea behind the room: the nameless understudy had no dressing room on the stage. They made up here, by a cloudy mirror, and learned the
others' parts from an echo that always answered a moment late. Nothing in the pictures says so; the things only fit it.
"""
import math
import bmesh
import bpy
import numpy as np
from mathutils import Matrix
from ancestral_hall.furnishings import LIGHTS, bent, flame, put
from ancestral_hall.hall import poses
from opera_stage import garden, kit, props as OP
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, around, ball, extrude, join, rbox, revolve, scatter, sheet, tube
from . import rock
from .grounds import facing, ray
from .wear import weather

PI = math.pi
C = kit.collection
WATER = rock.WATER
TABLE = (0.72, 10.25)                                              # middle of the stone table
NOOK = (-1.95, 15.72)                                              # middle of the dressing table
BOAT = (4.64, 11.40)


# ------------------------------------------------------------------ the forecourt and the fork
def stele():
    """无字碑: a tablet of dark stone with nothing on it, facing whoever comes in. The face is flat and empty, for words written in play."""
    W, H = 0.80, 1.52; b = Builder("stele_base"); b.add(around(0.50, 0.17, [(0.03, 0), (0.03, 0.08), (0.0, 0.11), (-0.02, 0.15), (0.0, 0.19), (0.02, 0.23), (0.0, 0.25), (-0.2, 0.25)], 1.0), "stele_stone"); weather(put(b, "Grotto things", (0.0, 7.00, 0.0)), 0.035, 0.003, 0.016); b = Builder("stele")
    top = [(-W / 2, 0), (W / 2, 0), (W / 2, H - 0.26)] + [(W / 2 * math.cos(t), H - 0.26 + 0.26 * math.sin(t)) for t in np.linspace(0, PI, 25)[1:-1]] + [(-W / 2, H - 0.26)]; b.add(extrude(top, 0.17, 0.014, "z"), "stele_stone", rnd=0.5)
    x, z = W / 2 - 0.035, H - 0.32; rim = [(-x, 0.06), (x, 0.06), (x, z)] + [(x * math.cos(t), z + 0.225 * math.sin(t)) for t in np.linspace(0, PI, 25)[1:-1]] + [(-x, z)]; b.add(tube([(p, -0.088, q) for p, q in rim], 0.011, 8, closed=True), "stele_stone", rnd=0.5)
    for s in (-1, 1): sp = kit.spiral(s * 0.10, H - 0.14, 0.070, 0.012, PI if s > 0 else 0, 1.4 * s, 30); sp[:, 1] = -0.088; b.add(tube(sp, 0.009, 7), "stele_stone", rnd=0.5)
    at = (0.0, 7.00, 0.25); o = weather(put(b, "Grotto things", at), 0.035, 0.003, 0.016, lambda x, y, z: (np.abs(y) > 0.07) & (np.abs(x) < 0.345) & (z > 0.06) & (z < 1.16)); poses(o, shut=(at, (0, 0, 0)), open=(at, (0, 0, PI))); f = Builder("stele_face"); y = -0.0885; w, h = 0.66, 1.06; f.add(Geo([(-w / 2, y, 0.08), (w / 2, y, 0.08), (w / 2, y, 0.08 + h), (-w / 2, y, 0.08 + h)], [(0, 1, 2, 3)], uv=[(0, 0), (1, 0), (1, 1), (0, 1)]), "ink_stone", rnd=0.4); put(f, "Grotto things", at)

def split(me, z):
    """Two meshes out of one: the pieces below and above height z (pieces stay whole)."""
    out = []
    for up in (0, 1):
        q = me.copy(); b = bmesh.new(); b.from_mesh(q); todo = set(b.verts); gone = []
        while todo:
            isle, front = set(), [todo.pop()]
            while front: v = front.pop(); isle.add(v); near = [e.other_vert(v) for e in v.link_edges]; new = [w for w in near if w in todo]; todo.difference_update(new); front += new
            if (np.mean([v.co.z for v in isle]) > z) != bool(up): gone += list(isle)
        bmesh.ops.delete(b, geom=gone, context="VERTS"); b.to_mesh(q); b.free(); out.append(q)
    return out

def court_lantern():
    a, p = garden.stone_lantern(C("Templates")); x, y = 1.72, 1.50
    body, cap = split(a, 1.043)
    for d, n in ((body, "court_lantern"), (cap, "court_lantern_cap"), (p, "court_lantern_paper")): o = kit.place(n, d, T(x, y, -0.02) @ Rz(0.4) @ S(0.95), C("Grotto things")); o.visible_shadow = n != "court_lantern_paper"
    poses(bpy.data.objects["court_lantern_cap"], shut=((x, y, -0.02), (0, 0, 0.4)), open=((x + 0.40, y + 0.42, -0.02 - 1.03 * 0.95 + 0.02), (0, 0, 1.1)))
    LIGHTS.append(("court_lantern_light", x, y, 0.86, 60, 0.035, "Lamps"))

def niche_lamps():
    """灯龛: a saucer lamp in every hollow of the rock. The hollows are part of the rock; the lamps can be taken away, lit or put out one by one."""
    for k in range(len(rock.NICHES)):
        p, n = rock.niche(k); b = Builder(f"niche_lamp_{k + 1}"); b.add(revolve([(0, 0), (0.034, 0), (0.036, 0.008), (0.020, 0.020), (0.018, 0.045), (0.034, 0.058), (0.062, 0.076), (0.066, 0.088), (0.058, 0.086), (0.034, 0.068), (0, 0.062)], 28), "clay_lamp"); b.add(revolve([(0, 0.080), (0.056, 0.080)], 28), "oil"); b.add(tube([(0.010, 0, 0.078), (0.045, 0, 0.083), (0.064, 0, 0.096)], 0.0024, 6), "wick")
        a = math.atan2(n[1], n[0]); q = p + 0.07 * n; h = ray(q + [0, 0, 0.30], (0, 0, -1), 0.6); z = p[2] if h is None else h[0][2]; put(b, "Grotto things", (q[0], q[1], z - 0.004), (0, 0, a)); x, y = q[0] + 0.066 * n[0], q[1] + 0.066 * n[1]; flame(f"niche_flame_{k + 1}", x, y, z + 0.093, 24.0, 0.95)


# ------------------------------------------------------------------ the cave: table, stools, water
def stone_table():
    b = Builder("stone_table"); b.add(revolve([(0, 0), (0.27, 0), (0.28, 0.02), (0.26, 0.06), (0.20, 0.12), (0.165, 0.22), (0.165, 0.34), (0.20, 0.46), (0.255, 0.56), (0.29, 0.61), (0.285, 0.625), (0.235, 0.625), (0.215, 0.58), (0.195, 0.48), (0.170, 0.452), (0, 0.445)], 48, wob=lambda t: 1 + 0.030 * np.cos(8 * t)), "table_stone"); weather(put(b, "Grotto things", (*TABLE, 0)), 0.030, 0.0012, 0.009); b = Builder("stone_table_top"); b.add(revolve([(0, 0.0), (0.47, 0.0), (0.50, 0.007), (0.515, 0.025), (0.515, 0.065), (0.505, 0.080), (0.49, 0.085), (0, 0.085)], 72), "table_stone"); at = (*TABLE, 0.625); poses(weather(put(b, "Grotto things", at), 0.030, 0.0012, 0.009, lambda x, y, z: (z > 0.08) & (np.hypot(x, y) < 0.44) | (z < 0.005)), shut=(at, (0, 0, 0)), open=((TABLE[0] - 0.46, TABLE[1] + 0.13, 0.625), (0, 0, 0.7)))
    g = Builder("go_board"); w = 0.55; g.add(rbox(w, w, 0.045, 0.006, 2), "stele_stone", T(0, 0, 0.0225)); g.add(Geo([(-w / 2 + 0.008, -w / 2 + 0.008, 0.0456), (w / 2 - 0.008, -w / 2 + 0.008, 0.0456), (w / 2 - 0.008, w / 2 - 0.008, 0.0456), (-w / 2 + 0.008, w / 2 - 0.008, 0.0456)], [(0, 1, 2, 3)], uv=[(0, 0), (1, 0), (1, 1), (0, 1)]), "go_grid"); z = 0.710; put(g, "Grotto things", (*TABLE, z), (0, 0, 0.22))
    r = np.random.default_rng(19); m = w / 2 - 0.008; s = 2 * m * 0.89 / 18; used = {}; heads = [(4, 4), (14, 13), (4, 13), (13, 5), (9, 10)]                      # a game broken off in the middle: groups of both colours grown from five places
    for k in range(210):
        i, j = heads[int(r.integers(5))] if r.random() < 0.25 else list(used)[int(r.integers(len(used)))] if used else heads[0]; i, j = int(np.clip(i + r.integers(-1, 2), 0, 18)), int(np.clip(j + r.integers(-1, 2), 0, 18))
        if (i, j) not in used: used[i, j] = len(used) % 2
    one = ball(s * 0.47, s * 0.47, s * 0.21, 16, 8); data = []; count = [0, 0]; ca, sa = math.cos(0.22), math.sin(0.22)
    for m_ in ("go_black", "go_white"): b = Builder(m_); b.add(one, m_, rnd=0.5); data.append(b.mesh())
    for (i, j), c in used.items(): count[c] += 1; x, y = (i - 9) * s + r.normal(0, 0.0007), (j - 9) * s + r.normal(0, 0.0007); o = bpy.data.objects.new(f"{('go_black', 'go_white')[c]}_{count[c]:02d}", data[c]); o.location = (TABLE[0] + ca * x - sa * y, TABLE[1] + sa * x + ca * y, z + 0.0456 + s * 0.20); o.rotation_euler = (0, 0, r.uniform(0, 6)); C("Go stones").objects.link(o)
    n = Builder("go_stone_next"); n.add(one, "go_white", T(0, 0, s * 0.21)); put(n, "Grotto things", (TABLE[0] + 0.05, TABLE[1] - 0.385, z))
    for sx, tag, mat in ((-1, "black", "go_black"), (1, "white", "go_white")):
        b = Builder(f"go_bowl_{tag}"); b.add(revolve([(0, 0), (0.036, 0), (0.040, 0.006), (0.060, 0.022), (0.069, 0.046), (0.064, 0.066), (0.056, 0.074), (0.052, 0.073), (0.060, 0.050), (0.050, 0.020), (0, 0.012)], 36), "rack_wood"); [b.add(one, mat, T(0.040 * math.sqrt(q) * math.cos(a), 0.040 * math.sqrt(q) * math.sin(a), 0.050 + 0.010 * (1 - q) + e), Rx(e * 40)) for q, a, e in zip(r.random(34), r.uniform(0, 6.28, 34), r.uniform(-0.004, 0.004, 34))]; put(b, "Grotto things", (TABLE[0] + sx * 0.415, TABLE[1] - sx * 0.09, z))

def stools():
    """石鼓凳. Six stand round the table for the six guests; the seventh stands apart at the water with a face on it."""
    def stool(name):
        b = Builder(name); r, h = 0.185, 0.44; b.add(revolve([(0, 0), (r * 0.80, 0), (r * 0.86, 0.012), (r * 0.84, 0.035), (r * 0.95, h * 0.25), (r, h * 0.5), (r * 0.95, h * 0.75), (r * 0.84, h - 0.035), (r * 0.86, h - 0.012), (r * 0.80, h), (0, h + 0.002)], 44), "table_stone")
        for z in (h * 0.15, h * 0.85): b.add(join([ball(0.0095, seg=8, rings=5).at(T(r * 0.905 * math.cos(k * PI / 11), r * 0.905 * math.sin(k * PI / 11), z)) for k in range(22)]), "table_stone", rnd=0.5)
        return b
    for k in range(6): a = PI / 6 + k * PI / 3; d = 0.93 + (0.10 if k == 4 else 0.0); weather(put(stool(f"stool_{k + 1}"), "Grotto things", (TABLE[0] + d * math.cos(a), TABLE[1] + d * math.sin(a), 0), (0, 0, k * 1.3)), 0.022, 0.0012, 0.006)
    weather(put(stool("stool_7"), "Grotto things", (2.45, 8.72, 0), (0, 0, 0.7)), 0.022, 0.0012, 0.006); mask()

def mask():
    """素面: an opera mask with its white base coat and no paint. It lies on the seventh stool, leaning on nothing, eyes to the cave."""
    b = Builder("blank_mask"); w, h, d = 0.105, 0.145, 0.085
    def f(U, V):
        a = (U - 0.5) * PI * 0.94; e = (V - 0.5) * 2; q = np.sqrt(np.clip(1 - np.abs(e) ** 2.5, 0, 1)); ww = w * q * (1.0 - 0.14 * np.clip(-e, 0, 1)); x = ww * np.sin(a); y = -d * np.cos(a) * q ** 0.8; ax = np.abs(x)
        y = y - 0.024 * np.exp(-(x / 0.012) ** 2 - ((e + 0.02) / 0.22) ** 2) - 0.010 * np.exp(-(x / 0.018) ** 2 - ((e + 0.17) / 0.07) ** 2) + 0.015 * np.exp(-((ax - 0.040) / 0.020) ** 2 - ((e - 0.16) / 0.10) ** 2) - 0.007 * np.exp(-((ax - 0.040) / 0.030) ** 2 - ((e - 0.36) / 0.08) ** 2) - 0.007 * np.exp(-(x / 0.028) ** 2 - ((e + 0.46) / 0.07) ** 2) + 0.004 * np.exp(-(x / 0.030) ** 2 - ((e + 0.46) / 0.012) ** 2)
        return x, y, e * h
    g = sheet(f, 72, 90); P = g.v[g.q].mean(1); eye = (((np.abs(P[:, 0]) - 0.040) / 0.0195) ** 2 + ((P[:, 2] - 0.022) / 0.0072) ** 2) < 1; g.q = g.q[~eye]; g.uv = np.stack([g.uv[:, 0], g.uv[:, 1]], 1); b.add(g, "mask_face", rnd=0.0); back = g.warp(lambda v: v + np.array([0, 0.004, 0])); back.q = back.q[:, ::-1]; b.add(back, "rack_wood", rnd=0.2)
    for s in (-1, 1): b.add(tube(bent((s * 0.100, -0.008, 0.02), (s * 0.115, 0.03, 0.01), (s * 0.10, 0.06, -0.09), (s * 0.13, 0.09, -0.135)), 0.0022, 5), "cord_red")
    put(b, "Grotto things", (2.42, 8.76, 0.575), (-0.42, 0, -0.62), 180); r = np.random.default_rng(2); seeds = np.array([(-0.05, 0.08), (0.055, 0.07), (-0.045, -0.03), (0.05, -0.05), (0.0, -0.115)]); P = g.v[g.q].mean(1)[:, [0, 2]]; P = P + 0.006 * np.sin(P[:, ::-1] * 140); w = np.argmin(np.linalg.norm(P[:, None] - seeds, axis=2), 1); M = T(2.42, 8.76, 0.575) @ Rz(-0.62) @ Rx(-0.42)
    for k in range(5):
        q = Builder(f"blank_mask_piece_{k + 1}"); c = np.array([seeds[k][0], -0.055, seeds[k][1]])
        for s_, m_ in ((g, "mask_face"), (back, "rack_wood")): e = Geo(s_.v - c, s_.q[w == k], uv=s_.uv); u = np.unique(e.q); re = np.zeros(len(e.v), np.int64); re[u] = np.arange(len(u)); q.add(Geo(e.v[u], re[e.q], uv=e.uv[u]), m_, rnd=0.0)
        o = q.build(C("Grotto things"), 180); d_ = seeds[k] * 0.35; o.matrix_world = Matrix((M @ T(*(c + [d_[0], r.uniform(0, 0.012), d_[1]])) @ Rx(r.normal(0, 0.10)) @ Rz(r.normal(0, 0.12))).tolist()); o.hide_render = True

def boat():
    """A narrow garden punt moored inside the cave. A bamboo hat lies on the seat."""
    b = Builder("boat"); L, W = 2.75, 0.86; hull = lambda u: W / 2 * (1 - 0.62 * np.abs(2 * u - 1) ** 3.2); rise = lambda u: 0.17 * np.abs(2 * u - 1) ** 2.6
    def skin(inset, floor):
        def f(U, V): a = hull(U) - inset; s = np.abs(2 * V - 1); side = np.clip((s - 0.62) / 0.38, 0, 1); return (U - 0.5) * (L - 2 * inset), np.sign(V - 0.5) * a * np.where(side > 0, 0.84 + 0.16 * side, s / 0.62 * 0.84), rise(U) + floor + (0.34 - floor) * side
        return f
    o = sheet(skin(0, 0), 60, 28); o.pc = o.v[:, [1, 2, 0]]; i = sheet(skin(0.030, 0.095), 60, 28); i.pc = i.v[:, [1, 2, 0]]; o.q = o.q[:, ::-1]; b.add(o, "boat_wood", rnd=0.3); b.add(i, "boat_wood", rnd=0.6); u = np.linspace(0, 1, 50)
    for s in (-1, 1): b.add(tube(np.stack([(u - 0.5) * L, s * (hull(u) - 0.012), rise(u) + 0.345], 1), 0.021, 8, squash=0.8), "boat_wood", rnd=0.8)
    for s in (-1, 1): x = s * L / 2; b.add(rbox(0.05, 2 * float(hull(0.0)), 0.36, 0.012, 2, "y"), "boat_wood", T(x - s * 0.01, 0, 0.17 + 0.17), rnd=0.1)
    for x, w in ((-0.80, 0.24), (0.90, 0.24)): hw = float(hull(x / L + 0.5)); b.add(rbox(w, 2 * hw - 0.05, 0.028, 0.006, 2, "y"), "boat_wood", T(x, 0, 0.245 + float(rise(x / L + 0.5))))
    for x in np.linspace(-1.0, 1.0, 7): hw = float(hull(x / L + 0.5)); b.add(rbox(0.035, 2 * hw * 0.82, 0.03, 0.006, 1, "y"), "boat_wood", T(x, 0, 0.105 + float(rise(x / L + 0.5))))
    z = WATER - 0.07; rot = (0.02, 0, 0.05); put(b, "Boat", (*BOAT, z), rot, 60); hw = float(hull(0.10 / L + 0.5)); q = Builder("boat_seat"); q.add(rbox(0.26, 2 * hw - 0.05, 0.028, 0.006, 2, "y"), "boat_wood", T(0.13, 0, 0)); at = (BOAT[0] - 0.03, BOAT[1], z + 0.247 + float(rise(0.10 / L + 0.5))); poses(put(q, "Boat", at, rot), shut=(at, rot), open=(at, (rot[0], -1.75, rot[2]))); poses(bpy.data.objects["boat"], shut=((*BOAT, z), rot), open=((BOAT[0] + 0.55, BOAT[1] - 0.25, z), (rot[0], rot[1], -0.25))); p = Builder("boat_pole"); p.add(tube([(-1.45, 0, 0), (0, 0.012, 0.01), (1.55, 0, 0.0)], [0.017, 0.020, 0.016], 9), "bamboo_pole"); put(p, "Boat", (BOAT[0] + 0.15, BOAT[1] + 0.27, z + 0.40), (0, 0.02, 0.10))
    h = Builder("bamboo_hat"); a = np.linspace(0, 1, 26); prof = [(0.29 * q, 0.165 * (1 - q) ** 0.86 - 0.012 * q) for q in a]; g = revolve([(r_, z_) for r_, z_ in prof[::-1]], 72, wob=lambda t: 1 + 0.004 * np.sin(36 * t)); h.add(g, "hat_straw", rnd=0.4); inn = g.warp(lambda v: v - np.array([0, 0, 0.007])); inn.q, inn.t = inn.q[:, ::-1], inn.t[:, ::-1]; h.add(inn, "hat_straw", rnd=0.8)
    for q in np.linspace(0.12, 1.0, 9): r_, z_ = 0.29 * q, 0.165 * (1 - q) ** 0.86 - 0.012 * q; t = np.linspace(0, 2 * PI, 61)[:-1]; h.add(tube(np.stack([r_ * np.cos(t), r_ * np.sin(t), z_ + 0.002 + 0 * t], 1), 0.0045 if q > 0.98 else 0.0026, 5, closed=True), "hat_straw")
    put(h, "Boat", (BOAT[0] - 0.80, BOAT[1] - 0.05, z + 0.306), (0.03, 0.03, 0.5), 60)
    l = Builder("boat_lantern_pole"); l.add(tube(bent((0, 0, 0), (0.0, 0, 0.55), (0.02, 0, 1.02), (0.14, 0, 1.20), (0.26, 0, 1.17)), 0.011, 8), "bamboo_pole"); put(l, "Boat", (BOAT[0] + 1.18, BOAT[1] + 0.05, z + 0.20)); q = Builder("boat_lantern"); t = np.linspace(0, 1, 15); pr = [(0.045 + 0.075 * math.sin(PI * s) ** 0.7, 0.24 * s) for s in t]; q.add(revolve(pr, 40, wob=lambda t_: 1 + 0.012 * np.cos(16 * t_)), "lantern_paper"); [q.add(revolve([(0, k), (0.050, k), (0.050, k + 0.014), (0, k + 0.014)], 24), "rack_wood") for k in (-0.008, 0.234)]; q.add(tube([(0, 0, 0.245), (0, 0, 0.33)], 0.002, 5), "cord_red"); q.add(tube([(0, 0, -0.01), (0, 0, -0.13)], [0.010, 0.016], 8), "tassel_red")
    x, y, zz = BOAT[0] + 1.44, BOAT[1] + 0.05, z + 0.20 + 1.17 - 0.33; o = put(q, "Boat", (x, y, zz)); o.visible_shadow = False; LIGHTS.append(("boat_lantern_light", x, y, zz + 0.12, 55, 0.05, "Lamps"))
    rp = Builder("boat_rope"); rp.add(tube(bent((2.86, 11.93, 0.12), (2.98, 11.85, 0.02), (3.16, 11.62, -0.04), (3.33, 11.45, 0.12)), 0.010, 7), "rope"); [rp.add(tube([(2.83 + 0.088 * math.cos(t), 11.93 + 0.088 * math.sin(t), 0.12 + 0.016 * k + 0.002 * t) for t in np.linspace(0, 2 * PI, 24)], 0.0095, 6), "rope") for k in range(3)]; rp.build(C("Boat"))

RIVER = [(3.62, 9.05), (4.10, 9.72), (3.72, 10.38), (4.72, 8.92), (5.05, 9.85), (4.45, 10.55), (6.35, 10.25)]                                                  # the seventh has drifted out under the arch and does not burn

def river_lamps():
    """河灯: paper lotus lamps that carry a light for the dead across the water. Six burn; the seventh is dark."""
    r = np.random.default_rng(8)
    for k, (x, y) in enumerate(RIVER):
        b = Builder(f"river_lamp_{k + 1}"); b.add(revolve([(0, 0.0), (0.11, 0.0), (0.12, 0.012), (0, 0.014)], 24), "lotus_leaf"); m = "lotus_pale" if k == 6 else "lotus_paper"
        for ring, (n, el, L, w) in enumerate(((9, 0.42, 0.150, 0.080), (8, 0.88, 0.140, 0.074), (6, 1.22, 0.115, 0.062))): b.add(join([garden.leaf_blade(L * r.uniform(0.95, 1.05), w, -0.50, 7, 0.55).at(Rz(q * 2 * PI / n + ring * 0.35), T(0, 0.030, 0.014), Rx(el)) for q in range(n)]), m, rnd=0.3 + 0.1 * ring)
        b.add(revolve([(0, 0.012), (0.017, 0.012), (0.016, 0.050), (0, 0.052)], 16), "wax"); b.add(tube([(0, 0, 0.05), (0.001, 0, 0.060)], 0.0012, 5), "wick"); put(b, "River lamps", (x, y, WATER + 0.004), (r.normal(0, 0.03), r.normal(0, 0.03), r.uniform(0, 6)), 60)
        if k < 6: flame(f"river_flame_{k + 1}", x, y, WATER + 0.062, 11.0, 0.9)


# ------------------------------------------------------------------ the gallery: stone chimes
def chimes():
    """编磬: five bent stones hung by size on a wooden frame, each its own object so it can swing, and the mallet beside them."""
    M = T(-3.78, 12.84, 0) @ Rz(0.86); b = Builder("chime_frame"); W, H = 1.24, 1.62; pl = lambda n, p, rot=0.0: (tuple((M @ np.array([*p, 1.0]))[:3]), (0, 0, 0.86 + rot))
    for s in (-1, 1): b.add(rbox(0.060, 0.060, H, 0.010, 2, "z"), "rack_wood", T(s * W / 2, 0, H / 2)); b.add(rbox(0.09, 0.46, 0.08, 0.016, 2, "y"), "rack_wood", T(s * W / 2, 0, 0.04)); b.add(kit.beam((s * W / 2, -0.17, 0.07), (s * W / 2, -0.02, 0.42), 0.034, 0.030), "rack_wood")
    b.add(rbox(W + 0.30, 0.066, 0.085, 0.014, 2, "x"), "rack_wood", T(0, 0, H - 0.02)); b.add(rbox(W, 0.040, 0.050, 0.008, 2, "x"), "rack_wood", T(0, 0, 0.30))
    for s in (-1, 1): sp = kit.spiral(s * (W / 2 + 0.17), H + 0.045, 0.060, 0.012, PI / 2, -1.2 * s, 26); b.add(tube(sp, 0.013, 7), "rack_wood")
    o = b.build(C("Grotto things")); o.location, o.rotation_euler = pl("", (0, 0, 0))
    for k in range(5):
        s = 0.92 - 0.115 * k; x = (-0.44, -0.185, 0.045, 0.245, 0.42)[k]; c = Builder(f"chime_{k + 1}"); q = [(-0.150, -0.235), (-0.055, -0.275), (0.0, -0.150), (0.155, -0.175), (0.175, -0.085), (0.015, -0.020)]; c.add(extrude([(u * s * 0.72, v * s - 0.10) for u, v in q], 0.032, 0.005), "chime_stone", rnd=0.3 + 0.08 * k); c.add(tube([(0, 0.0, 0.0), (0.004, -0.020, -0.05), (0.004, -0.019, -0.10 - 0.045 * s), (0.004, 0.019, -0.10 - 0.045 * s), (0.004, 0.020, -0.05), (0, 0, 0)], 0.0035, 5), "cord_red"); o = c.build(C("Grotto things"), 40); o.location, o.rotation_euler = pl("", (x, 0, H - 0.062))
    q = M @ np.array([0.34, -0.36, 0.0, 1.0]); b = Builder("chime_lamp"); b.add(revolve([(0, 0), (0.062, 0), (0.066, 0.010), (0.030, 0.026), (0.022, 0.060), (0.024, 0.110), (0.040, 0.128), (0.074, 0.146), (0.079, 0.160), (0.070, 0.158), (0.040, 0.142), (0, 0.136)], 32), "clay_lamp"); b.add(revolve([(0, 0.152), (0.067, 0.152)], 28), "oil"); b.add(tube([(0.010, 0, 0.150), (0.050, 0, 0.154), (0.076, 0, 0.168)], 0.0026, 6), "wick"); put(b, "Grotto things", (q[0], q[1], 0.0), (0, 0, -0.71)); flame("chime_flame", q[0] + 0.076 * math.cos(-0.71), q[1] + 0.076 * math.sin(-0.71), 0.165, 20.0, 0.95)
    m = Builder("chime_mallet"); m.add(tube([(0, 0, 0), (0, 0, -0.34)], 0.0085, 8), "rack_wood"); m.add(revolve([(0, -0.05), (0.024, -0.05), (0.027, -0.035), (0.027, 0.035), (0.024, 0.05), (0, 0.05)], 20).at(Rx(PI / 2)), "rack_wood", T(0, 0, -0.35)); o = m.build(C("Grotto things")); o.location, o.rotation_euler = pl("", (W / 2 + 0.055, -0.02, 1.12), 0.2)


# ------------------------------------------------------------------ the nook: a dressing place nobody was told about
def broken_mirror(at, rot, R, top):
    """The mirror's face in seven pieces: five still hang in the frame, a little out of line, two have dropped on its lower bar, so that the broken mirror fits wherever the whole one did."""
    r = np.random.default_rng(21); a = np.linspace(0, 2 * PI, 241)[:-1]; rays = np.sort(np.linspace(0, 2 * PI, 8)[:-1] + r.normal(0, 0.14, 7)); mid = np.array([0.035, 0.045])
    for k in range(7):
        a0, a1 = rays[k], rays[(k + 1) % 7] + (2 * PI if k == 6 else 0); t = np.linspace(a0, a1, 14); rim = np.column_stack([np.cos(t), np.sin(t)]) * R
        def crack(p, seed): q = np.random.default_rng(seed); s = np.linspace(0, 1, 7)[1:-1, None]; u = p - mid; return mid + s * u + np.array([-u[1], u[0]]) * (q.normal(0, 0.05, 5)[:, None])
        o = np.vstack([mid, crack(rim[0], 100 + k), rim, crack(rim[-1], 100 + (k + 1) % 7)[::-1]]); c = o.mean(0); o = c + (o - c) * 0.985; b = Builder(f"mirror_piece_{k + 1}"); b.add(extrude(o - c, 0.0025, 0.0004), "mirror_face"); q = b.build(C("Dressing place"))
        if k in (4, 5): q.location, q.rotation_euler = (at[0] + (-0.075, 0.085)[k - 4], at[1] - (0.080, 0.105)[k - 4], top + 0.107 + 0.004 * (k - 4)), (-PI / 2 + 0.02, 0, (0.5, 2.4)[k - 4])
        else: M = T(*at) @ Rx(rot[0]) @ T(c[0], -0.0110, c[1]) @ Rx(r.normal(0, 0.035)) @ Rz(r.normal(0, 0.035)); q.matrix_world = Matrix(M.tolist())
        q.hide_render = True

def dressing_place(out):
    from ancestral_hall import drapery
    import os
    drapery.OUT = os.path.join(out, "cloth"); X, Y = NOOK; H = 0.74; t = Builder("dressing_table"); t.add(rbox(1.04, 0.46, 0.075, 0.016, 2, "x"), "table_stone", T(0, 0, H - 0.0375))
    for s in (-1, 1): t.add(rbox(0.20, 0.36, H - 0.075, 0.03, 3, "z"), "slab", T(s * 0.36, 0.02, (H - 0.075) / 2))
    weather(put(t, "Dressing place", (X, Y, 0)), 0.035, 0.003, 0.016, lambda x, y, z: (z > H - 0.004) & (np.abs(x) < 0.47) & (np.abs(y) < 0.19)); m = Builder("bronze_mirror"); b = Builder("mirror_stand"); R = 0.185; m.add(revolve([(0, 0.016), (R - 0.02, 0.016), (R, 0.012), (R + 0.010, 0.0), (R, -0.010), (R - 0.012, -0.012), (R - 0.016, -0.006), (0, -0.006)], 72).at(Rx(PI / 2) @ S(1, 1, -1)), "old_bronze"); m.add(ball(0.02), "old_bronze", T(0, 0.02, 0))
    for s in (-1, 1): b.add(tube(bent((s * 0.20, 0.09, 0.005), (s * 0.19, 0.03, 0.10), (s * 0.215, 0.0, 0.24), (s * 0.205, 0.0, 0.32), (s * 0.225, -0.005, 0.37)), 0.0095, 8), "rack_wood"); b.add(tube([(s * 0.20, 0.09, 0.012), (s * 0.20, -0.09, 0.012)], 0.011, 8), "rack_wood")
    b.add(tube([(-0.20, 0.02, 0.10), (0.20, 0.02, 0.10)], 0.0085, 8), "rack_wood"); put(b, "Dressing place", (X, Y + 0.08, H), (0, 0, 0)); at, rot = (X, Y + 0.08, H + 0.30), (-0.16, 0, 0); poses(put(m, "Dressing place", at, rot), shut=(at, rot), open=(at, (-0.16, 0, 2.9))); f = Builder("mirror_face"); f.add(revolve([(0, 0.0), (R - 0.016, 0.0)], 72).at(Rx(PI / 2)), "mirror_face", T(0, -0.0095, 0)); put(f, "Dressing place", at, rot); broken_mirror(at, rot, R - 0.016, H)
    b = Builder("makeup_box"); w, d, h = 0.26, 0.17, 0.105; b.add(rbox(w, d, 0.010, 0.003), "box_red", T(0, 0, 0.005)); [b.add(rbox(w, 0.009, h, 0.002, 1, "x"), "box_red", T(0, s * (d / 2 - 0.0045), h / 2)) for s in (-1, 1)]; [b.add(rbox(0.009, d, h, 0.002, 1, "y"), "box_red", T(s * (w / 2 - 0.0045), 0, h / 2)) for s in (-1, 1)]; [b.add(rbox(0.006, d - 0.01, 0.075, 0.002, 1, "y"), "lacquer_black", T(x, 0, 0.045)) for x in (-0.045, 0.045)]
    for x, m in ((-0.086, "rouge"), (0.0, "powder"), (0.086, "ink")): q = Builder(f"makeup_tray_{m}"); q.add(rbox(0.076, d - 0.022, 0.016, 0.003, 1), "lacquer_black"); q.add(rbox(0.068, d - 0.030, 0.026, 0.008, 2), m, T(0, 0, 0.006)); c, s = math.cos(-0.25), math.sin(-0.25); put(q, "Dressing place", (X + 0.33 + c * x, Y - 0.05 + s * x, H + 0.020), (0, 0, -0.25))
    b.add(revolve([(0, 0), (0.016, 0), (0.016, 0.004), (0, 0.005)], 16).at(Rx(PI / 2)), "brass", T(0, -d / 2, h * 0.7)); at = (X + 0.33, Y - 0.05, H); put(b, "Dressing place", at, (0, 0, -0.25)); l = Builder("makeup_lid"); l.add(rbox(w, d, 0.018, 0.004, 2), "box_red", T(0, -d / 2, 0.009)); l.add(tube([(-0.06, -d / 2, 0.019), (0.06, -d / 2, 0.019)], 0.0025, 5), "gold"); o = put(l, "Dressing place"); c, s = math.cos(-0.25), math.sin(-0.25); hp = (at[0] - s * d / 2, at[1] + c * d / 2, H + h); poses(o, shut=(hp, (0, 0, -0.25)), open=(hp, (-1.85, 0, -0.25))); o.location = hp; o.rotation_euler = (-1.85, 0, -0.25)
    for k, (x, y, m) in enumerate(((-0.17, -0.13, "rouge"), (-0.08, -0.155, "powder"), (0.015, -0.14, "ink"))): b = Builder(f"paint_dish_{k + 1}"); b.add(revolve([(0, 0), (0.018, 0), (0.019, 0.004), (0.036, 0.016), (0.035, 0.017), (0.017, 0.007), (0, 0.006)], 28), "bluewhite"); b.add(revolve([(0, 0.010), (0.022, 0.0105)], 24, wob=lambda t: 1 + 0.12 * np.sin(3 * t + k)), m); put(b, "Dressing place", (X + x, Y + y, H))
    b = Builder("face_brush"); b.add(tube([(0, 0, 0), (0.17, 0, 0)], 0.0045, 8), "bamboo_pole"); b.add(revolve([(0.0045, 0), (0.0062, 0.010), (0.0045, 0.026), (0, 0.036)], 12).at(Ry(PI / 2)), "ink", T(0.17, 0, 0)); put(b, "Dressing place", (X - 0.12, Y - 0.205, H + 0.0062), (0, 0, 0.10)); b = Builder("script_page"); g = sheet(lambda U, V: ((U - 0.5) * 0.24, (V - 0.5) * 0.30, 0.0015 + 0.016 * np.clip(U - 0.72, 0, 1) ** 1.5 * 6 + 0.002 * np.sin(V * 9)), 20, 20); b.add(g, "white_paper"); put(b, "Dressing place", (X - 0.355, Y - 0.06, H), (0, 0, 0.16), 180)
    b = Builder("nook_candle"); b.add(revolve([(0, 0), (0.045, 0), (0.048, 0.006), (0.020, 0.012), (0.016, 0.040), (0.032, 0.050), (0.030, 0.053), (0, 0.050)], 28), "brass"); b.add(revolve([(0.0125, 0.05), (0.012, 0.13), (0.009, 0.136), (0, 0.132)], 20, wob=lambda t: 1 + 0.05 * np.sin(3 * t)), "wax"); b.add(tube([(0, 0, 0.13), (0.001, 0, 0.143)], 0.0013, 5), "wick"); x, y = X + 0.10, Y - 0.17; x, y = X - 0.33, Y + 0.155; put(b, "Dressing place", (x, y, H)); flame("nook_flame", x, y, H + 0.140, 24, 1.1)
    b = Builder("robe_rail"); x0, y0, z = -0.98, 14.72, 1.86; b.add(tube([(0, 0, 0), (0.0, 0.52, 0.02), (0.0, 1.04, 0.0)], 0.017, 9), "bamboo_pole"); [b.add(tube([(0, y_, 0), (0.01, y_, 0.16), (0.0, y_, 0.62)], 0.006, 6), "rope") for y_ in (0.10, 0.94)]; put(b, "Dressing place", (x0, y0, z)); b = Builder("opera_robe"); OP.robe(b, np.eye(4), "robe_plain", "robe_trim", 5); at, rot = (x0, y0 + 0.50, z - 0.055), (0, 0, -PI / 2 + 0.12); poses(put(b, "Dressing place", at, rot, 60), shut=(at, rot), open=((x0 - 0.02, y0 + 0.16, z - 0.055), (0, 0, -PI / 2 + 1.05)))
    for s, L in ((-1, 0.92), (1, 1.12)):                            # water sleeves (水袖) hanging far below the cuffs
        g = drapery.curtain(f"water_sleeve_{L}", 0.15, L, 2.6, 4, 50, 40, 0.030, 3 + s); b = Builder("water_sleeve_" + ("left" if s < 0 else "right")); b.add(g, "sleeve_silk"); a = -PI / 2 + 0.12; x, y = 0.285 * s * math.cos(a), 0.285 * s * math.sin(a); put(b, "Dressing place", (x0 + x, y0 + 0.50 + y, z - 0.055 - 0.80), (0, 0, a), 180)


# ------------------------------------------------------------------ only tonight
def footprints():
    """Wet prints of bare feet: out of the water, round the table and away along the back passage to the nook. They only go one way."""
    P = np.array([(2.95, 11.40), (2.35, 11.62), (1.55, 11.82), (0.75, 12.35), (0.05, 12.98), (-0.85, 13.22), (-1.60, 13.35), (-1.92, 13.95), (-1.95, 14.75)]); from scipy.interpolate import CubicSpline
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; f = CubicSpline(s, P); b = Builder("wet_footprints"); q = np.arange(0.15, s[-1], 0.44); r = np.random.default_rng(4)
    for k, d in enumerate(q):
        p, u = f(d), f(d, 1); a = math.atan2(u[1], u[0]) - PI / 2; sd = 1 if k % 2 else -1; fade = 1 - 0.45 * k / len(q); M = T(*p, 0.0045) @ Rz(a + sd * -0.12) @ T(sd * 0.085, 0, 0) @ S(sd, 1, 1)
        for cx, cy, rx, ry in ((0.0, -0.085, 0.029, 0.036), (0.012, -0.020, 0.018, 0.060), (0.0, 0.050, 0.041, 0.040), (-0.031, 0.105, 0.0125, 0.016), (-0.008, 0.115, 0.0095, 0.012), (0.010, 0.111, 0.0085, 0.011), (0.025, 0.103, 0.0080, 0.010), (0.038, 0.090, 0.0075, 0.009)): g = sheet(lambda U, V: (cx + 1.25 * rx * U * np.cos(V * 2 * PI), cy + 1.25 * ry * U * np.sin(V * 2 * PI), 0 * U), 3, 20); g.edge = np.clip(1.15 - g.uv[:, 0], 0, 1) * fade; b.add(g.at(S(1, 1, 1)), "wet_print", M, rnd=0.0)
    o = b.build(C("Only tonight"), 180); o.visible_shadow = False

def litter():
    """Dry leaves blown in under the sky."""
    r = np.random.default_rng(12); K = Builder("tpl_dry_leaf"); K.add(garden.leaf_blade(0.085, 0.026, -0.25, 4, 0.5), "dry_leaf", rnd=0.0); o = K.build(C("Templates")); M = []
    for cx, cy, rx, ry, n in ((0.2, 1.7, 2.2, 1.7, 90), (0.7, 10.0, 1.7, 1.6, 34), (-5.8, 9.0, 2.6, 0.8, 90), (0.3, 4.0, 0.7, 1.2, 14)):
        x, y = r.normal(cx, rx * 0.5, n), r.normal(cy, ry * 0.5, n); k = rock.inside(x, y, -0.06); M += [T(a, c, 0.010) @ Rz(r.uniform(0, 6.3)) @ Rx(r.normal(0, 0.18)) @ Ry(r.normal(0, 0.25)) @ S(r.uniform(0.7, 1.2)) for a, c in zip(x[k], y[k]) if math.hypot(a - TABLE[0], c - TABLE[1]) > 0.35]
    scatter("dry_leaves", o, M, C("Only tonight"))


def build(out):
    LIGHTS.clear(); stele(); court_lantern(); niche_lamps(); stone_table(); stools(); boat(); river_lamps(); chimes(); dressing_place(out); footprints(); litter()
