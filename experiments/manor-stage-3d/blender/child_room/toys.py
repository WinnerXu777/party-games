"""The things in the youngest child's room that no other room has: his drawings, the shadow theatre, the rocking horse, the rattle drum, the kite, the nanny's bundle, and what lies about.

Every function takes the builder, the thing's name and a frame M as in family_house/furniture.py: the origin on the floor (or the table) under the middle of the thing, +X along it, looking along -Y.
Pictures come from paint.py by name, see sheets/places.json."""
import json
import math
import os
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from family_house import furniture as F
from family_house.wear import hewn, torn
from opera_stage import kit
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, ball, extrude, rbox, revolve, room_in, sheet, tube, turn_about

PI = math.pi
ART = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "sheets", "places.json")))
r4 = lambda v: [round(float(q), 4) for q in v]


# ------------------------------------------------------------------ pictures
def lay(g, key, X, Y):
    """Puts the picture `key` on a piece: X, Y from 0 to 1 are places in the picture."""
    a, b, c, d = ART["places"][key]; g.uv = np.stack([a + np.clip(X, 0, 1) * (c - a), b + np.clip(Y, 0, 1) * (d - b)], 1); return g

def torn_at(p, level, above):
    """The part of an outline above or below a height, with a ragged edge. The outline must cross that height only twice."""
    out = []; cut = []; up = lambda q: (q[1] > level) == above
    for a, c in zip(p, np.roll(p, -1, 0)):
        if up(a): out.append(tuple(a))
        if up(a) != up(c):
            q = a + (c - a) * (level - a[1]) / (c[1] - a[1]); cut.append(q); out.append(tuple(q))
            if up(a): out.append(None)
    i = out.index(None); a, c = (cut if up(p[0]) else cut[::-1]); return np.array(out[:i] + [(a[0] + (c[0] - a[0]) * k / 8, level + (0.012 if k % 2 else -0.009) * (1 + 0.5 * math.sin(k * 5))) for k in range(1, 8)] + out[i + 1:])

def cutout(b, M, key, h, thick=0.0028, mat="child_things", torn=None):
    """A figure cut out of leather or paper along its outline, h high, standing on z = 0 of M, painted on both sides. torn: (height from 0 to 1, whether what lies above it is wanted)."""
    w = h * ART["pixels"][key][0] / ART["pixels"][key][1]; p = np.array(ART["outline"][key]); p = torn_at(p, *torn) if torn else p; g = extrude(np.stack([(p[:, 0] - 0.5) * w, p[:, 1] * h], 1), thick, 0.0006); b.add(lay(g, key, g.v[:, 0] / w + 0.5, g.v[:, 2] / h), mat, M, rnd=0.5); return w

_wall = {}
def drape(b, M, key, h, mat, lift=0.005):
    """Charcoal or chalk on a wall: the sheet follows the uneven plaster behind it. M: the middle of the picture's lower edge on the wall, looking along -Y."""
    if "room" not in _wall: _wall["room"] = [BVHTree.FromPolygons([o.matrix_world @ v.co for v in o.data.vertices], [p.vertices for p in o.data.polygons]) for n in ("room_child",) if (o := bpy.data.objects.get(n))]
    w = h * ART["pixels"][key][0] / ART["pixels"][key][1]; nu, nv = max(2, round(w / 0.07)), max(2, round(h / 0.07)); g = sheet(lambda U, V: ((U - 0.5) * w, 0 * U, V * h), nu, nv); lay(g, key, g.uv[:, 0], g.uv[:, 1]); d = Vector(M[:3, 1])
    for i, v in enumerate(g.v): o = Vector((M @ [v[0], -0.10, v[2], 1])[:3]); far = [q[3] for t in _wall["room"] if (q := t.ray_cast(o, d, 0.25))[0] is not None]; g.v[i, 1] = (min(far) - 0.10 if far else 0.0) - lift
    b.add(g, mat, M, rnd=0.5); return w

def drawings(b, id, W, family, far):
    """The child's drawings, in four steps. W(y, z): frame of a spot on the wall. family, far: where the family stands and where the hat begins, along the wall."""
    said = {"0": "the family, and somebody with a big hat, far away", "1": "the hat is closer", "2": "the hat stands behind the smallest one", "3": "the family is rubbed out"}; px = 0.001649; base = 1.000
    for k in "0123":
        b.part(f"{id}.{k}", of=id, name=["drawings on the wall", "墙上的画"], state="pose", can=["read"], sound="stone", shown=[k], values=said, start="0", pivot=r4((W(family, base))[:3, 3]), **(dict(hidden=True) if k != "0" else {}))
        if k < "3": drape(b, W(family, base), "family", 330 * px, "child_marks")
        else: drape(b, W(family, base), "wiped", 330 * px, "child_marks", 0.004)
        if k == "0": drape(b, W(far, base + 0.17), "hat0", 150 * px, "child_marks")
        if k == "1": drape(b, W(far + 0.68, base), "hat1", 300 * px, "child_marks")
        if k == "2": drape(b, W(family - 0.655, base), "hat2", 640 * px, "child_marks", 0.007)
    for i, y in enumerate((0.44, 0.22, -0.22, -0.44, 0.0)): n = f"child.drawn_{'friend' + str(i + 1) if i < 4 else 'stranger'}"; b.part(n, name=["drawn figure with a lantern", "画上提灯的人"] if i < 4 else ["drawn figure without a lantern", "画上没提灯的人"], state="pose", can=[], sound="stone", hidden=True); drape(b, W(family + y, base), f"visitor{i + 1}", 214 * px, "child_marks", 0.008)
    b.part(f"{id}.sun", of=id, state="pose"); drape(b, W(family + 0.34, 1.64), "sun", 150 * px, "child_marks"); b.part()


# ------------------------------------------------------------------ poses
def pose(A, B, pivot):
    """How a thing gets from the frame A to the frame B, for `poses` of Builder.part: turned about its pivot, then moved."""
    D = B @ np.linalg.inv(A); q = Matrix(D[:3, :3].tolist()).to_quaternion(); p = np.array([*pivot, 1.0]); return dict(quat=r4([q.x, q.y, q.z, q.w]), move=r4((D @ p - p)[:3]))

STILL = dict(quat=[0.0, 0.0, 0.0, 1.0], move=[0.0, 0.0, 0.0])


# ------------------------------------------------------------------ the shadow theatre
def rods(b, M, h, low, thick=0.0022, arm=True):
    """Two bamboo rods on the back of a puppet, one at the neck and one at the hand."""
    b.add(tube([(-0.008, 0.0045, h * 0.70), (-0.010, 0.0050, h * 0.3), (-0.012, 0.0045, low)], thick, 6), "bamboo_dry", M)
    if arm: b.add(tube([(h * 0.13, 0.0045, h * 0.36), (h * 0.09, 0.0055, h * 0.15), (h * 0.03, 0.0045, low)], thick * 0.85, 6), "bamboo_dry", M)

def low_table(b, id, M, w, d, h, wood="panel_warm", name=("low table", "矮案")):
    """A low table with a waist, cusped aprons and feet that turn in."""
    b.part(id, name=list(name), can=["strike", "mark"], sound="wood"); add = lambda g, *m: b.add(g, wood, M, *m); n = 3
    for i in range(n): add(hewn(w, d / n - 0.0015, 0.030, 0.006, 0.0006, 0.0008, step=0.4, checks=int(i == 1), grain="x"), T(0, -d / 2 + (i + .5) * d / n, h - 0.015))
    add(rbox(w - 0.07, d - 0.07, 0.026, 0.004, 1, "x"), T(0, 0, h - 0.042))
    for s in (-1, 1): add(F.apron(w - 0.10, 0.085, 0.030, 0.022), T(0, s * (d / 2 - 0.036), h - 0.052)); add(F.apron(d - 0.10, 0.085, 0.030, 0.022), T(s * (w / 2 - 0.036), 0, h - 0.052) @ Rz(PI / 2))
    for sx in (-1, 1):
        for sy in (-1, 1): add(hewn(0.046, 0.046, h - 0.055, 0.009, 0.0007, 0.0010, step=0.18, chips=2, checks=1, grain="z"), T(sx * (w / 2 - 0.046), sy * (d / 2 - 0.046), (h - 0.055) / 2)); add(rbox(0.060, 0.060, 0.034, 0.012, 2, "z"), T(sx * (w / 2 - 0.050), sy * (d / 2 - 0.050), 0.017))
        add(rbox(0.026, d - 0.13, 0.026, 0.006, 1, "y"), T(sx * (w / 2 - 0.046), 0, 0.14))
    b.part()

def screen(b, id, M, w=0.60, h=0.44, wood="toy_red"):
    """The small cloth screen of a child's shadow theatre, on two feet. Its cloth can be torn. The shadow on it is a piece of its own, for when a light stands behind."""
    b.part(id, name=["small shadow screen", "小影幕"], can=["search", "strike"], sound="wood"); add = lambda g, *m, mat=wood: b.add(g, mat, M, *m); f = 0.028; z0 = 0.050
    for s in (-1, 1): add(hewn(f, 0.024, h + 0.02, 0.005, 0.0005, 0.0008, step=0.12, chips=1, grain="z"), T(s * (w - f) / 2, 0, z0 + (h - 0.02) / 2)); add(extrude([(-0.080, 0), (0.080, 0), (0.074, 0.016), (0.030, 0.030), (0.018, 0.052), (-0.018, 0.052), (-0.030, 0.030), (-0.074, 0.016)], 0.026, 0.004), T(s * (w - f) / 2, 0, 0) @ Rz(PI / 2)); add(ball(0.017, 0.017, 0.019, 12, 8), T(s * (w - f) / 2, 0, z0 + h + 0.014), mat="silk_gold")
    for z in (z0 + 0.012, z0 + h - f / 2): add(hewn(w - 2 * f + 0.002, 0.022, f, 0.005, 0.0005, 0.0006, step=0.2, chips=1, grain="x"), T(0, 0, z))
    top = z0 + h - f; add(extrude([(-w / 2 + 0.03, 0), (w / 2 - 0.03, 0), *[(x * (w / 2 - 0.03), 0.030 + 0.030 * math.cos(x * PI / 2) + 0.010 * math.cos(x * PI * 5)) for x in np.linspace(1, -1, 25)]], 0.014, 0.003), T(0, 0, z0 + h)); C = M @ T(0, 0.004, (z0 + 0.026 + top) / 2); cw, ch = w - 2 * f, top - z0 - 0.026
    [add(tube([(x, -0.013, top + 0.012), (x + 0.004, -0.0135, top + 0.001), (x, 0.012, top - 0.004)], 0.0016, 5), mat="string") for x in np.linspace(-cw / 2 + 0.02, cw / 2 - 0.02, 13)]
    b.part(f"{id}.cloth", of=id, name=["cloth of the screen", "影幕布"], state="whole", can=["break", "mark"], sound="cloth", shown=["whole"], on=id); g = sheet(lambda U, V: ((U - .5) * cw, 0.0035 * np.sin(U * PI * 5 + 1) * np.sin(V * PI) + 0.002 * np.sin(V * 9), (V - .5) * ch), 12, 8); g.pc = g.v.copy(); g.uv = None; b.add(g, "screen_cloth", C, rnd=0.5)
    b.part(f"{id}.torn", of=id, state="whole", can=["break"], shown=["broken"], hidden=True, on=id); g = torn(cw, ch, lambda x, z: 0.003 * np.sin(x * 14) * np.sin(z * 11), 61); g.pc = g.v.copy(); g.uv = None; b.add(g, "screen_cloth", C, rnd=0.5)
    b.part(f"{id}.shadow", name=["shadow on the screen", "幕上的影子"], can=[], sound="cloth", hidden=True, on=id); p = np.array(ART["outline"]["hat"]); hh = ch * 0.93; ww = hh * ART["pixels"]["hat"][0] / ART["pixels"]["hat"][1]; g = Geo(np.stack([(0.5 - p[:, 0]) * ww, 0 * p[:, 0], p[:, 1] * hh], 1), g=[list(range(len(p)))[::-1]]); b.add(g, "soot", C, T(0.05, -0.0095, -ch / 2 + 0.002)); b.part(); return z0

def puppet_box(b, id, M, w=0.40, d=0.30, h=0.095, wood="toy_wood"):
    """Flat box for puppets, lined with cloth, with a lid. What lies in it, from below: `child.hat_puppet`, and two of the heroes. Returns the height of its floor."""
    t = 0.012; lh = 0.026; bh = h - lh; add = lambda g, *m, mat=wood: b.add(g, mat, M, *m); b.part(id, name=["puppet box", "皮影箱"], can=["search", "strike"], sound="wood", holds=[room_in(M, (0, 0, bh * 0.62), (w - 0.05, d - 0.05, bh * 0.45))])
    for s in (-1, 1): add(rbox(w, t, bh, 0.003, 1, "x"), T(0, s * (d - t) / 2, bh / 2)); add(rbox(t, d - 2 * t, bh, 0.003, 1, "y"), T(s * (w - t) / 2, 0, bh / 2))
    add(rbox(w - 2 * t, d - 2 * t, 0.008, 0.001, 1, "x"), T(0, 0, 0.004), mat="plank"); P, C = F.pad(-w / 2 + t, w / 2 - t, [(d / 2 - t, 0), (-d / 2 + t, 0)], 0.006, 9, base=0.008, amp=0.0015, nu=9, nv=6, soft=0.02, size=0.2); F.laid(b, M, P, C, "linen")
    [add(rbox(0.022, 0.022, bh * 0.98, 0.002, 1, "z"), T(sx * (w / 2 - 0.0098), sy * (d / 2 - 0.0098), bh / 2), mat="brass") for sx in (-1, 1) for sy in (-1, 1)]; add(rbox(0.030, 0.003, 0.026, 0.001), T(0, -d / 2 - 0.001, bh - 0.016), mat="brass"); L = M @ T(0, 0, bh)
    b.part(f"{id}.lid", of=id, name=["lid of the puppet box", "皮影箱盖"], state="leaf", can=["open"], sound="wood", hinge=turn_about(L, (0, d / 2, 0.002), (1, 0, 0), -1.72), on=id)
    for s in (-1, 1): b.add(rbox(w, t, lh - 0.012, 0.002, 1, "x"), wood, L, T(0, s * (d - t) / 2, (lh - 0.010) / 2)); b.add(rbox(t, d - 2 * t, lh - 0.012, 0.002, 1, "y"), wood, L, T(s * (w - t) / 2, 0, (lh - 0.010) / 2))
    [b.add(rbox(w + 0.008, (d + 0.008) / 2 - 0.0008, 0.012, 0.004, 1, "x"), wood, L, T(0, s * (d + 0.008) / 4, lh - 0.006)) for s in (-1, 1)]; b.add(rbox(0.026, 0.003, 0.030, 0.001), "brass", L, T(0, -d / 2 - 0.0035, 0.006)); b.part(); return 0.0165

PUPPET = {"general": ["the general", "将军"], "lady": ["the lady", "小姐"], "old": ["the old man", "老生"], "clown": ["the clown", "丑角"], "scholar": ["the scholar", "书生"], "boy": ["the boy", "童子"]}
def puppet(b, id, M, kind, h=0.26, low=-0.09, on=None, **about):
    b.part(id, name=[f"shadow puppet: {PUPPET[kind][0]}", f"皮影：{PUPPET[kind][1]}"], can=["lift"], sound="cloth", **(dict(on=on) if on else {}), **about); cutout(b, M, kind, h); rods(b, M, h, low); b.part()

def rack(b, id, M, kinds, gap=0.108, wood="toy_wood"):
    """A block with holes in which the puppets stand on their rods. kinds: what stands there, from the left; a name in round brackets is the puppet that is missing: its hole is empty until somebody brings it back."""
    n = len(kinds); w = n * gap + 0.02; b.part(id, name=["stand for the puppets", "皮影插座"], can=["search"], sound="wood", note="the empty hole belongs to child.lost_puppet"); b.add(hewn(w, 0.044, 0.030, 0.005, 0.0006, 0.0006, step=0.10, chips=2, grain="x"), wood, M, T(0, 0, 0.015))
    for i, k in enumerate(kinds): x = (i - (n - 1) / 2) * gap; [b.add(revolve([(0.0034, 0.0), (0.0075, 0.0), (0.0075, 0.0012), (0.0034, 0.0015)], 10), "charcoal", M, T(x + q, 0, 0.0296)) for q in (-0.012, 0.008)]
    b.part()
    for i, k in enumerate(kinds): x = (i - (n - 1) / 2) * gap; lost = k.startswith("("); k = k.strip("()"); a = (0.10, -0.16, 0.07, -0.06)[i % 4]; puppet(b, "child.lost_puppet" if lost else f"child.puppet_{k}", M @ T(x, 0, 0.118 + 0.006 * (i % 2)) @ Rz(a) @ Ry((0.03, -0.045, 0.02, 0.0)[i % 4]), k, on=id, **(dict(hidden=True, values={"home": "back in its hole"}) if lost else {}))

def hat_puppet(b, id, A, behind, turned, h=0.275):
    """The puppet with the big hat and no face. It lies face down at the bottom of the box (0), stands behind the screen (1), or in front of it, turned to the corner with the stool (2)."""
    p = r4(A[:3, 3]); same = dict(state="pose", can=["search", "lift", "break"], sound="cloth", by_hand=True, pivot=p, poses={"0": STILL, "1": pose(A, behind, p), "2": pose(A, turned, p)}, values={"0": "face down in the puppet box, under the others", "1": "upright behind the screen", "2": "in front of the screen, turned towards the stool in the corner", "broken": "torn across the robe"}, start="0")
    b.part(id, name=["shadow puppet without a face", "无面皮影"], shown=["whole"], **same); cutout(b, A, "hat", h); rods(b, A, h, -0.030, arm=False)
    b.part(f"{id}.torn", of=id, shown=["broken"], hidden=True, **same); cutout(b, A, "hat", h, torn=(0.24, True)); rods(b, A, h, -0.030, arm=False); cutout(b, A @ T(0.012, 0.0032, 0.004) @ Ry(0.32), "hat", h, torn=(0.24, False)); b.part()


# ------------------------------------------------------------------ the rocking horse
def loft(C, U, V, hu, hv, seg=16, power=0.86, ends=True):
    """Rings round a line: C the middles, U and V the two directions of each ring, hu and hv its half sizes. power below 1 makes it squarer, as if carved with a knife."""
    C, U, V = (np.asarray(q, float) for q in (C, U, V)); a = np.arange(seg) * 2 * PI / seg; c, s = np.cos(a), np.sin(a); c, s = np.sign(c) * np.abs(c) ** power, np.sign(s) * np.abs(s) ** power; n = len(C); hu, hv = np.asarray(hu, float)[:, None, None], np.asarray(hv, float)[:, None, None]; P = C[:, None] + U[:, None] * hu * c[None, :, None] + V[:, None] * hv * s[None, :, None]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]
    pc = np.stack([hu[..., 0] * c, hv[..., 0] * s, np.repeat(L[:, None], seg, 1)], -1).reshape(-1, 3); i, j = [q.ravel() for q in np.meshgrid(np.arange(n - 1), np.arange(seg), indexing="ij")]; f = lambda p, q: p * seg + q % seg; Q = np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1); g = Geo(P.reshape(-1, 3), Q, g=[list(range(seg))[::-1], [(n - 1) * seg + k for k in range(seg)]] if ends else [], pc=pc)
    a, c_, d = g.v[Q[seg]][:3]; out = g.v[Q[seg]].mean(0) - C[1:3].mean(0)
    if np.dot(np.cross(c_ - a, d - a), out) < 0: g.q = g.q[:, ::-1]; g.g = [p[::-1] for p in g.g]
    return g

def along(p, n):
    """n points on a smooth line through the points p, whatever numbers they carry."""
    from scipy.interpolate import CubicSpline
    p = np.asarray(p, float); return CubicSpline(np.linspace(0, 1, len(p)), p)(np.linspace(0, 1, n))

def side_on(P):
    """For a line in the XZ plane: the direction across it that points up or forward."""
    t = np.gradient(P, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); return np.stack([-t[:, 2], 0 * t[:, 0], t[:, 0]], 1)

def lock(b, M, root, out, drop, L, r, seed, mat="horse_hair", n=5):
    """A strand of hair that leaves the wood in the direction `out` and then hangs down."""
    q = np.random.default_rng(seed); t = np.linspace(0, 1, n)[:, None]; out, drop = np.asarray(out, float), np.asarray(drop, float); P = np.asarray(root, float) + out * L * 0.42 * np.sin(t * PI / 2) + drop * L * t ** 1.7 + q.normal(0, 0.006, (n, 3)) * t; b.add(tube(P, np.interp(t[:, 0], [0, 0.35, 1], [r * 0.8, r, r * 0.25]), 5, squash=0.6), mat, M, rnd=0.35 + 0.3 * q.random())

def chip(g, where, seed):
    """Chips in the paint: single points of the shape are laid bare, never two side by side, so that the wood shows in spots. where: from the points to how likely a chip is there."""
    q = np.random.default_rng(seed); near = {}; [(near.setdefault(int(a), set()).update(map(int, f)), None) for f in g.q for a in f]; p = where(g.v); bare = set()
    for i in q.permutation(len(g.v)):
        if q.random() < p[i] and not near.get(int(i), set()) & bare: bare.add(int(i))
    g.edge = np.zeros(len(g.v)); g.edge[list(bare)] = q.uniform(0.75, 1.0, len(bare)); return g

def rocking_horse(b, id, M, R=1.05, sway=0.18):
    """Carved and painted, on two red runners that are part of a circle with the radius R, so that it rolls on the floor without sinking in. It looks along +X. Poses: level, nose down, nose up."""
    p = r4(M[:3, 3]); roll = lambda a: pose(M, M @ T(R * a, 0, R) @ Ry(a) @ T(0, 0, -R), p); add = lambda g, mat, *m, **k: b.add(g, mat, M, *m, **k); Y = np.array([0, 1.0, 0])
    b.part(id, name=["rocking horse", "摇木马"], state="pose", can=["move", "search", "strike", "mark"], sound="wood", pivot=p, poses={"0": STILL, "1": roll(sway), "2": roll(-sway)}, values={"0": "level", "1": "nose down", "2": "nose up"}, start="0", ms=700)
    a = np.linspace(-0.47, 0.50, 30); low = np.stack([R * np.sin(a), R - R * np.cos(a)], 1); r1 = R - 0.050 - 0.006 * np.cos(a * 9); up = np.stack([r1 * np.sin(a), R - r1 * np.cos(a)], 1)
    for s in (-1, 1):
        add(extrude([*low, (low[-1][0] + 0.016, low[-1][1] + 0.030), (up[-1][0] + 0.004, up[-1][1] + 0.022), *up[::-1], (up[0][0] - 0.004, up[0][1] + 0.022), (low[0][0] - 0.016, low[0][1] + 0.030)], 0.030, 0.005), "toy_red", T(0, s * 0.155, 0)); [add(revolve([(0.0, 0.004), (0.017, 0.004), (0.022, 0.0)], 14), "silk_gold", T(x, s * 0.171, R - R * math.cos(math.asin(x / R)) + 0.026) @ Rx(-s * PI / 2)) for x in (-0.40, 0.0, 0.43)]
    for x in (-0.345, -0.055, 0.055, 0.345): z = R - math.sqrt(R * R - x * x) + 0.050; add(hewn(0.052 if abs(x) > 0.1 else 0.074, 0.350, 0.017, 0.005, 0.0006, 0.0008, step=0.12, chips=1, checks=1, grain="y"), "toy_wood", T(x, 0, z + 0.007) @ Ry(-math.asin(x / R)))
    # legs: at a gallop, the fore pair reaching forward and the hind pair back
    for s in (-1, 1):
        for top, knee, foot, q in (((0.165, 0.060, 0.430), (0.250, 0.108, 0.275), (0.300, 0.150, 0.098), 1), ((-0.185, 0.062, 0.440), (-0.255, 0.108, 0.262), (-0.305, 0.150, 0.100), -1)):
            c = along([(a_, s * b_, c_) for a_, b_, c_ in (top, ((top[0] + knee[0]) / 2 + 0.012, (top[1] + knee[1]) / 2, (top[2] + knee[2]) / 2), knee, ((knee[0] + foot[0]) / 2 - 0.010 * q, (knee[1] + foot[1]) / 2, (knee[2] + foot[2]) / 2), foot)], 11); t = np.gradient(c, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); U = np.cross(t, Y); U /= np.linalg.norm(U, axis=1, keepdims=True); V = np.cross(U, t); k = np.linspace(0, 1, 11)
            add(chip(loft(c, U, V, np.interp(k, [0, .25, .5, .62, .85, 1], [.058, .044, .027, .025, .020, .026]), np.interp(k, [0, .25, .5, .62, .85, 1], [.036, .030, .022, .020, .017, .022]), 10), lambda v: 0.10 + 0.55 * (np.abs(v[:, 2] - knee[2]) < 0.045) + 0.35 * (v[:, 2] < 0.14), int(q + s * 5 + 30)), "horse_paint"); f = foot; add(loft([(f[0], s * f[1], f[2] + 0.016), (f[0] + 0.004, s * f[1], f[2] - 0.004), (f[0] + 0.010, s * f[1], R - math.sqrt(R * R - f[0] ** 2) + 0.044)], [(1, 0, 0)] * 3, [(0, 1, 0)] * 3, [.026, .031, .037], [.021, .025, .028], 10), "charcoal")
    q = along([(-0.300, 0.452, .012, .018), (-0.292, 0.450, .060, .066), (-0.250, 0.448, .088, .094), (-0.160, 0.438, .090, .092), (-0.050, 0.426, .080, .080), (0.050, 0.428, .081, .082), (0.130, 0.440, .086, .096), (0.200, 0.455, .076, .098), (0.246, 0.466, .046, .070), (0.258, 0.468, .012, .020)], 21); C = np.stack([q[:, 0], 0 * q[:, 0], q[:, 1]], 1); g = loft(C, [(0, 1, 0)] * 21, [(0, 0, 1)] * 21, q[:, 2], q[:, 3], 20, 0.92); add(chip(g, lambda v: 0.09 + 0.30 * (np.abs(v[:, 0] + 0.02) < 0.17) + 0.35 * (v[:, 0] > 0.225) + 0.30 * (v[:, 0] < -0.27), 5), "horse_paint")
    q = along([(0.165, 0.470, .070, .100), (0.215, 0.555, .054, .080), (0.262, 0.640, .042, .062), (0.296, 0.715, .036, .052), (0.310, 0.752, .026, .036)], 11); C = np.stack([q[:, 0], 0 * q[:, 0], q[:, 1]], 1); add(chip(loft(C, [(0, 1, 0)] * 11, side_on(C), q[:, 2], q[:, 3], 16, 0.9), lambda v: 0.10 + 0 * v[:, 0], 6), "horse_paint")
    q = along([(0.262, 0.770, .012, .016), (0.275, 0.764, .036, .046), (0.330, 0.742, .043, .058), (0.385, 0.702, .037, .046), (0.436, 0.662, .029, .033), (0.474, 0.632, .031, .034), (0.496, 0.614, .022, .024), (0.500, 0.610, .008, .010)], 18); C = np.stack([q[:, 0], 0 * q[:, 0], q[:, 1]], 1); H = side_on(C); g = loft(C, [(0, 1, 0)] * 18, H, q[:, 2], q[:, 3], 16, 0.84); add(chip(g, lambda v: 0.08 + 0.55 * (v[:, 0] > 0.455), 7), "horse_paint"); at = lambda x: [np.interp(x, q[:, 0], q[:, i]) for i in (1, 2, 3)]
    def strap(x, w=0.0075, mat="toy_red", grow=1.05): i = int(np.argmin(np.abs(C[:, 0] - x))); e = np.linspace(0, 2 * PI, 25)[:-1]; k = 0.84; cu, sv = (np.sign(f(e)) * np.abs(f(e)) ** k for f in (np.cos, np.sin)); add(tube(C[i] + np.outer(cu * q[i, 2] * grow, Y) + sv[:, None] * H[i] * q[i, 3] * grow, w, 5, closed=True, squash=0.45), mat); return i
    nose, brow = strap(0.448), strap(0.300)
    for s in (-1, 1):
        x = np.linspace(C[nose][0], C[brow][0], 6); add(tube([(v, s * (at(v)[1] * 1.04 + 0.001), at(v)[0] - 0.010) for v in x], 0.0070, 5, squash=0.45), "toy_red"); add(revolve([(0.0, 0.007), (0.009, 0.006), (0.014, 0.0)], 12), "brass", T(C[nose][0], s * (q[nose, 2] * 1.03), C[nose][2]) @ Rx(-s * PI / 2)); z, hw, _ = at(0.352)
        E = T(0.352, s * hw * 0.955, z + 0.013) @ Rx(-s * (PI / 2 - 0.18)); add(ball(0.0155, 0.0125, 0.0060, 14, 8), "cream", E); add(ball(0.0098, 0.0098, 0.0042, 12, 6), "lacquer_black", E, T(0.001, 0, 0.0036)); add(tube([(0.329, s * hw * 0.985, z + 0.020), (0.348, s * hw * 1.02, z + 0.033), (0.372, s * hw * 0.975, z + 0.020)], [0.0018, 0.0034, 0.0018], 5), "lacquer_black"); add(ball(0.0052, 0.0030, 0.0040, 8, 6), "lacquer_black", T(0.482, s * 0.0265, 0.636))
        add(loft([(0.286, s * 0.022, 0.800), (0.281, s * 0.026, 0.822), (0.276, s * 0.029, 0.846), (0.274, s * 0.029, 0.862)], [(1, 0, 0)] * 4, [(0, 1, 0)] * 4, [.016, .017, .011, .002], [.010, .010, .007, .002], 8), "horse_paint"); add(tube([(0.440, s * 0.014, 0.6300), (0.462, s * 0.027, 0.6185), (0.481, s * 0.024, 0.6085)], 0.0022, 5), "lacquer_black")
        # reins, from the bit over the neck
        add(tube(along([(C[nose][0], s * (q[nose, 2] + 0.008), C[nose][2]), (0.380, s * 0.064, 0.600), (0.285, s * 0.066, 0.575), (0.190, s * 0.052, 0.600), (0.165, 0.0, 0.606)], 14), 0.0042, 5, squash=0.6), "rope")
    # a red strap round the breast with five bells: whoever rocks him is heard
    e = np.linspace(-2.05, 2.05, 23); breast = np.stack([0.118 + 0.150 * np.cos(e / 2.05 * PI / 2) ** 0.8, 0.093 * np.sin(e / 2.05 * PI / 2), 0.478 - 0.035 * np.cos(e / 2.05 * PI / 2)], 1); add(tube(breast, 0.0085, 5, squash=0.4), "toy_red"); [(add(ball(0.0135, 0.0135, 0.0125, 12, 8), "brass", T(*(breast[i] + [0.010, 0, -0.018]))), add(rbox(0.004, 0.020, 0.0022, 0.0005), "charcoal", T(*(breast[i] + [0.012, 0, -0.0305])))) for i in (5, 8, 11, 14, 17)]
    add(tube([(0.250, -0.150, 0.632), (0.250, 0.150, 0.632)], 0.0125, 10), "toy_wood"); [add(ball(0.019, seg=12, rings=8), "toy_red", T(0.250, s * 0.152, 0.632)) for s in (-1, 1)]
    for i in range(15): t = i / 14; x, z = 0.150 + 0.128 * t + 0.030 * math.sin(t * PI) * -0.4, 0.578 + 0.205 * t; s = 1 if i % 4 else -1; lock(b, M, (x - 0.020 + 0.014 * t, s * 0.006, z + 0.006), (-0.55, s * 0.62, 0.35), (-0.10, s * 0.10, -0.95), 0.120 - 0.030 * t, 0.0098, 40 + i)
    for i in range(5): lock(b, M, (0.292 + 0.004 * i, (i - 2) * 0.007, 0.808), (0.55, (i - 2) * 0.12, 0.35), (0.50, (i - 2) * 0.05, -0.62), 0.070, 0.0065, 70 + i, n=4)
    for i in range(12): a = i * 2.4; lock(b, M, (-0.292, 0.012 * math.cos(a), 0.492 + 0.012 * math.sin(a)), (-0.62 + 0.05 * math.cos(a), 0.10 * math.cos(a), 0.42), (-0.22 + 0.10 * math.sin(a), 0.12 * math.cos(a), -0.95), 0.250 + 0.03 * math.sin(i * 1.7), 0.0100, 90 + i, n=6)
    add(revolve([(0.017, -0.010), (0.021, 0.0), (0.017, 0.010)], 12), "toy_red", T(-0.300, 0, 0.497) @ Ry(-1.0))
    # saddle cloth and saddle: they follow the back
    def over(x0, x1, half, off, mat, nu, na, edge=None):
        qx = np.linspace(x0, x1, nu + 1); qa = np.linspace(-half, half, na + 1); X, A = np.meshgrid(qx, qa, indexing="ij"); B = np.array([(-0.300, 0.452, .012, .018), (-0.292, 0.450, .060, .066), (-0.250, 0.448, .088, .094), (-0.160, 0.438, .090, .092), (-0.050, 0.426, .080, .080), (0.050, 0.428, .081, .082), (0.130, 0.440, .086, .096)]); zc, hw, hh = (np.interp(X, B[:, 0], B[:, i]) for i in (1, 2, 3)); o = off(X, A) if callable(off) else off; sn, cs = np.sin(A), np.cos(A); k = 0.92; P = np.stack([X, np.sign(sn) * np.abs(sn) ** k * (hw + o), zc + np.sign(cs) * np.abs(cs) ** k * (hh + o)], -1); g = F._grid(P); g.pc = np.stack([(A * 0.09).ravel(), 0 * X.ravel(), X.ravel()], 1); n = np.cross(P[1, 0] - P[0, 0], P[0, 1] - P[0, 0]); g.q = g.q if n[1] * -1 > 0 else g.q[:, ::-1]; add(g, mat, rnd=0.5)
    over(-0.150, 0.095, 1.95, lambda X, A: 0.0065 + 0.0025 * np.sin(A * 7), "quilt_blue", 7, 18); [over(x0, x0 + 0.018, 1.97, 0.0095, "silk_gold", 1, 16) for x0 in (-0.154, 0.082)]; over(-0.105, 0.062, 1.05, lambda X, A: 0.013 + 0.030 * np.clip((X - 0.020) / 0.042, 0, 1) ** 2 * np.cos(A * 1.2) + 0.026 * np.clip((-0.060 - X) / 0.045, 0, 1) ** 2 * np.cos(A * 1.2), "toy_red", 9, 12); add(tube(along([(-0.02, 0.092, 0.405), (-0.02, 0.070, 0.365), (-0.02, 0, 0.340), (-0.02, -0.070, 0.365), (-0.02, -0.092, 0.405)], 11), 0.0085, 5, squash=0.4), "toy_red"); b.part()


# ------------------------------------------------------------------ small toys
def disc(r, key, n=28, k=0.985):
    """A round picture in the XY plane, face up."""
    a = np.arange(n) * 2 * PI / n; v = np.stack([r * np.cos(a), r * np.sin(a), 0 * a], 1); return lay(Geo(v, g=[list(range(n))]), key, 0.5 + 0.5 * k * np.cos(a), 0.5 + 0.5 * k * np.sin(a))

def rattle_drum(b, id, M, r=0.052, d=0.044, L=0.20):
    """拨浪鼓: a small drum on a stick, with a bead on a string at each side. M: the lower end of the stick, which runs along +Z; the painted skins look along -Y and +Y. It turns about its stick."""
    b.part(id, name=["rattle drum", "拨浪鼓"], state="pose", can=["lift", "strike"], sound="wood", loud=True, hinge=turn_about(M, (0, 0, 0), (0, 0, 1), 0.5), values={"0": "still", "1": "half turned, as if somebody had just shaken it"}); add = lambda g, mat, *m, **k: b.add(g, mat, M, *m, **k); c = L + r - 0.006; D = T(0, 0, c) @ Rx(PI / 2)
    add(revolve([(r * 0.93, -d / 2), (r * 1.00, -d / 2 + 0.003), (r * 1.07, -d / 6), (r * 1.07, d / 6), (r * 1.00, d / 2 - 0.003), (r * 0.93, d / 2)], 30), "toy_red", D)
    for s in (-1, 1): F_ = D if s > 0 else T(0, 0, c) @ Rx(-PI / 2); add(disc(r * 0.965, "drum"), "child_things", F_, T(0, 0, d / 2 + 0.0004)); [add(ball(0.0026, 0.0026, 0.0020, 6, 4), "brass", F_, T(r * 1.005 * math.cos(q), r * 1.005 * math.sin(q), d / 2 - 0.0045)) for q in np.arange(14) * 2 * PI / 14]
    add(revolve([(0.0, 0.0), (0.0065, 0.0), (0.0095, 0.004), (0.0075, 0.012), (0.0062, 0.030), (0.0075, 0.075), (0.0068, 0.130), (0.0085, 0.165), (0.0060, 0.178), (0.0085, 0.190), (0.0070, L)], 12), "toy_wood"); add(revolve([(0.005, 0.0), (0.008, 0.004), (0.005, 0.010), (0.007, 0.015), (0.0, 0.022)], 10), "toy_red", T(0, 0, c + r * 1.05))
    for s, q in ((-1, 0.010), (1, 0.030)): e = np.array([s * (r * 1.07 + 0.020), -0.006, c - 0.036 - q]); add(tube(along([(s * r * 1.05, 0, c), (s * (r * 1.07 + 0.012), -0.003, c - 0.006), tuple(e)], 6), 0.0016, 5), "string"); add(ball(0.0078, seg=10, rings=7), "toy_wood", T(*e) @ T(0, 0, -0.006))
    [add(tube([(0.004 * k, -0.006, 0.010), (0.010 + 0.004 * k, -0.012, -0.004), (0.016 + 0.006 * k, -0.012, 0.004)], 0.0016, 4), "tassel_red") for k in (-1, 0, 1)]; b.part()

def spinning_top(b, id, M, on=None):
    """A top cut from jujube wood, 8 cm high, lying on its side, so that one can read what is cut into it. M: where it lies; the flat end looks along -Y and up."""
    tip = math.atan2(0.037, 0.052); A = M @ T(0, 0.045, 0.0012) @ Rx(PI / 2 - tip); b.part(id, name=["spinning top", "陀螺"], can=["lift", "read"], sound="wood", **(dict(on=on) if on else {})); add = lambda g, mat: b.add(g, mat, A)
    add(revolve([(0.0, 0.0), (0.0035, 0.001), (0.0050, 0.008), (0.0140, 0.024), (0.0265, 0.038), (0.0325, 0.044)], 26), "toy_wood"); add(revolve([(0.0325, 0.044), (0.0355, 0.0485), (0.0368, 0.0535)], 26), "toy_green"); add(revolve([(0.0368, 0.0535), (0.0370, 0.0600), (0.0362, 0.0660)], 26), "toy_red"); add(revolve([(0.0362, 0.0660), (0.0362, 0.0745), (0.0350, 0.0775), (0.0335, 0.0783)], 26), "toy_wood"); b.add(disc(0.0336, "top"), "child_things", A, T(0, 0, 0.0784)); b.part()

def cloth_ball(b, id, M, r=0.075, roll=(0.5, 0.0)):
    """A ball sewn from eight strips of cloth. It lies somewhere else in its second position."""
    b.part(id, name=["cloth ball", "布球"], state="pose", can=["lift", "move"], sound="cloth", slide=r4(M[:3, :3] @ np.array([*roll, 0])), values={"0": "where the child left it", "1": "somewhere else"}); n = 8; C = M @ T(0, 0, r * 0.96) @ Rx(0.7) @ Ry(0.4)
    for i, mat in enumerate(("quilt_red", "patch_ochre", "quilt_blue", "linen", "quilt_green", "patch_rose", "patch_plum", "patch_ochre")): b.add(sheet(lambda U, V: tuple(r * (1 - 0.030 * np.abs(2 * U - 1) ** 4) * (1 - 0.05 * np.cos(V * PI) ** 8) * q for q in (np.sin(V * PI) * np.cos((i + U) * 2 * PI / n), np.sin(V * PI) * np.sin((i + U) * 2 * PI / n), -np.cos(V * PI))), 4, 12), mat, C)
    for g, m, _ in b.items[-n:]: g.pc = (g.v @ np.linalg.inv(C)[:3, :3].T + np.linalg.inv(C)[:3, 3]); g.uv = None; g.q = kit.clean(g).q
    [b.add(ball(0.014, 0.014, 0.006, 10, 5), "quilt_red", C, T(0, 0, s * r * 0.955)) for s in (-1, 1)]; b.part()

def kite(b, id, M, h=0.55, lean=0.30, covers=None):
    """The swallow kite, leaning with its back against a wall at +Y of M; its two tail ends stand on the floor. It falls forward on its face and shows what is behind it."""
    A = M @ T(0, 0, 0.010) @ Rx(-lean); b.part(id, name=["swallow kite", "燕子风筝"], state="leaf", can=["move", "mark"], sound="paper", hinge=turn_about(M, (0, 0, 0.012), (1, 0, 0), PI / 2 + lean - 0.03), values={"shut": "leans against the wall", "open": "lies on its face"}, holds=[room_in(M, (0, 0.120, 0.21), (0.36, 0.080, 0.34))], **(dict(covers=covers) if covers else {})); w = cutout(b, A, "kite", h, 0.0030); P = lambda x, z, y=0.0045: (x * w, y, z * h); add = lambda p, r, mat="bamboo_dry", n=5: b.add(tube(p, r, n), mat, A)
    [b.add(tube(along(q, 13), k, 5), "bamboo_dry", A) for q, k in (([P(-.480, .680), P(-.29, .800, .010), P(0, .742, .014), P(.29, .800, .010), P(.480, .680)], .0028), ([P(-.470, .600), P(-.25, .452, .009), P(0, .485, .013), P(.25, .452, .009), P(.470, .600)], .0025))]; add([P(0, .965), P(0, .72, .010), P(0, .345)], .0030); [add([P(0, .50, .009), P(s * .10, .30), P(s * .235, .045)], .0025) for s in (-1, 1)]; [b.add(kit.tube([P(x - .010, z, .010), P(x + .010, z + .012, .018), P(x + .010, z - .012, .018), P(x - .010, z, .010)], .0012, 4), "string", A) for x, z in ((0, .742), (0, .487), (-.2, .787), (.2, .787), (-.2, .455), (.2, .455))]
    b.add(tube(along([P(0, .74, -.004), P(.03, .66, -.010), P(.02, .52, -.009), P(0, .46, -.004)], 9), .0009, 4), "string", A)
    b.part()                                                       # its ribbons stay on the floor when it falls
    for s in (-1, 1): t = np.linspace(0, 1, 15); x = s * (.250 * w) + s * 0.03 * np.sin(t * 5); q = np.stack([x + 0 * t, 0.004 - 0.28 * t - 0.02 * np.sin(t * 9 + s), 0.0045 + 0.0045 * np.abs(np.sin(t * 7 + s)) * np.sin(t * PI)], 1); d = np.gradient(q, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); o = np.stack([-d[:, 1], d[:, 0], 0 * t], 1) * 0.011; g = Geo(np.vstack([q - o, q + o]), [(i, i + 1, i + 16, i + 15) for i in range(14)]); g.pc = g.v.copy(); b.add(g, "tassel_red", M)

def charcoal(b, id, M):
    """What he drew with: a shallow tray with burnt willow sticks and red chalk, and some that rolled away."""
    r = np.random.default_rng(8); b.part(id, name=["charcoal and red chalk", "炭条和红粉笔"], can=["lift"], sound="wood"); w, d = 0.170, 0.095; add = lambda g, mat, *m: b.add(g, mat, M, *m); add(rbox(w, d, 0.007, 0.002, 1, "x"), "toy_wood", T(0, 0, 0.0045)); [add(rbox(w, 0.008, 0.022, 0.002, 1, "x"), "toy_wood", T(0, s * (d / 2 - 0.004), 0.012)) for s in (-1, 1)]; [add(rbox(0.008, d - 0.016, 0.022, 0.002, 1, "y"), "toy_wood", T(s * (w / 2 - 0.004), 0, 0.012)) for s in (-1, 1)]
    for i in range(9):
        L = r.uniform(0.032, 0.085); q = 0.0050 if i % 3 else 0.0062; out = i > 6; x, y, a = (r.uniform(-0.03, 0.03), -0.032 + 0.0115 * i, r.normal(0, 0.12)) if not out else ((0.13, 0.03, 0.9) if i == 7 else (-0.02, -0.105, 2.6)); t = np.linspace(-.5, .5, 5); add(tube(np.stack([t * L, 0.0012 * np.sin(t * 9 + i), 0 * t], 1), q * (1 + 0.10 * np.sin(t * 21 + i)), 7), "charcoal" if i % 3 else "red_chalk", T(x, y, (0.0082 if not out else 0.0005) + q) @ Rz(a))
    b.part()

def papers(b, spots):
    """Loose sheets with drawings, on the floor: (frame, picture, which way they have curled)."""
    for i, (M, k, curl) in enumerate(spots): h = 0.205; w = h * ART["pixels"][k][0] / ART["pixels"][k][1]; b.part(f"child.{k}", name=["a drawing on paper", "纸上的画"], can=["lift", "read"], sound="paper"); g = sheet(lambda U, V: ((U - .5) * w, (V - .5) * h, 0.0065 + curl * (np.clip(np.abs(U - .5) * 2 - 0.35, 0, 1) ** 2 * (0.4 + V) + 0.35 * np.clip(0.3 - V, 0, 1) ** 1.5) + 0.0012 * np.sin(U * 7 + i) * np.sin(V * 6)), 8, 8); lay(g, k, g.uv[:, 0], g.uv[:, 1]); b.add(g, "child_things", M, rnd=0.5)
    b.part()

def tiger_cap(b, id, M, r=0.082, on=None):
    """虎头帽: a quilted cap with ears and the face of a tiger. M: where its open end rests, the face looks along -Y."""
    b.part(id, name=["tiger cap", "虎头帽"], can=["lift", "search"], sound="cloth", **(dict(on=on) if on else {})); H = 0.118; prof = lambda V: (np.where(V < .25, 1.0 + 0.03 * np.sin(V * 12), np.cos(np.clip((V - .25) / .75, 0, 1) * PI / 2) ** 0.62), np.where(V < .25, V / .25 * 0.034, 0.034 + (H - 0.034) * np.sin(np.clip((V - .25) / .75, 0, 1) * PI / 2)))
    def dome(U, V, grow=0.0): k, z = prof(V); a = U * 2 * PI; puff = 1 + 0.014 * np.sin(a * 8) * np.sin(V * PI); return (r + grow) * k * puff * np.cos(a) * 0.94, (r + grow) * k * puff * np.sin(a) * 1.06, z + grow * 0.6
    g = sheet(dome, 28, 11); g.pc = np.stack([g.uv[:, 0] * 2 * PI * r, 0 * g.uv[:, 0], g.uv[:, 1] * 0.16], 1); g.uv = None; b.add(kit.clean(g), "patch_ochre", M); g = sheet(lambda U, V: dome(U, V, -0.004), 20, 7); g.pc = g.v.copy(); g.uv = None; g.q = g.q[:, ::-1]; b.add(kit.clean(g), "linen_grey", M)
    g = sheet(lambda U, V: dome(0.75 + (U - .5) * 0.40, 0.10 + V * 0.62, 0.0032), 14, 8); lay(g, "tiger", g.uv[:, 0], g.uv[:, 1]); b.add(g, "child_things", M, rnd=0.5); q = np.linspace(0, 2 * PI, 33)[:-1]; b.add(tube(np.stack([r * 0.97 * np.cos(q), r * 1.09 * np.sin(q), 0.006 + 0.002 * np.sin(q * 9)], 1), 0.0095 * (1 + 0.12 * np.sin(q * 11)), 7, closed=True), "linen", M)
    for s in (-1, 1): E = M @ T(s * 0.056, -0.012, 0.092) @ Ry(s * 0.55); b.add(ball(0.027, 0.0085, 0.030, 12, 8), "patch_ochre", E); b.add(ball(0.0165, 0.0040, 0.019, 10, 6), "quilt_red", E, T(0, -0.0072, 0.001)); b.add(ball(0.010, seg=8, rings=6), "tassel_red", E, T(0, 0, 0.032))
    b.part()

def tiger_shoes(b, id, M, size=0.62, **k):
    """The shared pair of shoes, small and red, with a tiger's ears, eyes and nose on each toe."""
    F.shoes(b, id, M, size=size, cloth="shoe_red", gap=0.120, **k); b.part(id)
    for s in (-1, 1):
        N = M @ T(s * 0.120 * size / 2, 0, 0) @ S(size); face = lambda U, V, k=1.0: (0.034 * k * np.sin((U - .5) * 2.7), -0.082 - 0.030 * k * np.sin((.5 - V) * 2.5), 0.0475 + 0.0115 * k * np.cos((U - .5) * 2.7) * np.cos((.5 - V) * 2.5)); r_ = lambda U, V: (0.5 + (U - .5) * np.sqrt(1 - 0.55 * (2 * V - 1) ** 2), 0.5 + (V - .5) * np.sqrt(1 - 0.55 * (2 * U - 1) ** 2)); g = sheet(lambda U, V: ((q := face(*r_(U, V)))[0], q[1], q[2] - 0.55 * (-0.082 - q[1]) * (q[1] < -0.082) - 0.25 * (-0.082 - q[1]) * (q[1] >= -0.082)), 10, 8); lay(g, "tiger", *r_(g.uv[:, 0], g.uv[:, 1])); b.add(g, "child_things", N, rnd=0.5)
        for q in (-1, 1): b.add(ball(0.0125, 0.0050, 0.0150, 10, 6), "patch_ochre", N, T(q * 0.0270, -0.056, 0.064) @ Ry(q * 0.4)); b.add(ball(0.0075, 0.0026, 0.0095, 8, 5), "quilt_red", N, T(q * 0.0270, -0.0605, 0.064) @ Ry(q * 0.4))
    b.part()

def straw_cushion(b, id, M, r=0.19, h=0.06, worn=0.0):
    """蒲团: a round cushion of plaited straw. worn: how deep somebody has sat it down."""
    b.part(id, name=["straw cushion", "蒲团"], can=["move", "search"], state="pose", sound="cloth", slide=r4(M[:3, :3] @ np.array([0.0, -0.35, 0.0])), values={"0": "in front of the screen", "1": "pushed away"}); n = 7; c = r / (n + 0.35); top = lambda t: h - 0.012 - worn * max(0.0, 1 - t * t * 1.15); q = [(0.0, top(0) + 0.004)]
    for i in range(n): x = c * (i + 0.85); z = top((i + .5) / n); q += [(x + c * 0.5 * math.sin(a), z + 0.0115 * math.cos(a) - 0.0115 * (1 - math.cos(a)) * 0.6) for a in (-1.35, -0.6, 0.0, 0.6, 1.35)]
    for z0, z1 in ((h - 0.018, h * 0.52), (h * 0.50, 0.006)): m = (z0 + z1) / 2; k = (z0 - z1) / 2; q += [(r - 0.007 + 0.010 * math.cos(a), m + k * math.sin(a)) for a in (1.2, 0.5, -0.5, -1.2)]
    q += [(r - 0.02, 0.002), (0.0, 0.002)]; g = revolve(q[::-1], 40, wob=lambda a: 1 + 0.012 * np.sin(a * 5) + 0.006 * np.sin(a * 11)); g.v[:, 2] += 0.0016 * np.sin(np.arctan2(g.v[:, 1], g.v[:, 0]) * 24 + g.v[:, 0] * 300) * (g.v[:, 2] > 0.01); b.add(g, "straw_round", M); b.part()

# ------------------------------------------------------------------ the bed, and the nanny
PATCHES = ("quilt_red", "quilt_blue", "patch_ochre", "quilt_green", "linen", "patch_plum", "patch_rose", "patch_dark", "patch_sky", "quilt_red", "patch_ochre")
def patchwork(b, id, cloth, size=0.135, seed=3):
    """百家被, a quilt of a hundred families: scraps of cloth begged from the neighbours, so that they all watch over the child. Takes a quilt from family_house/furniture.py and cuts its upper cloth into squares."""
    r = np.random.default_rng(seed); items, whose = [], []; pick = {}
    for (g, m, rnd), w in zip(b.items, b.whose):
        if m != cloth or not (w or "").startswith(id): items.append((g, m, rnd)); whose.append(w); continue
        c = g.pc[g.q].mean(1); i, j = np.floor(c[:, 2] / size).astype(int), np.floor(c[:, 0] / size).astype(int); key = i * 1000 + j
        for k in np.unique(key):
            q = g.q[key == k]; u, inv = np.unique(q, return_inverse=True); a = tuple(divmod(int(k) + 500, 1000))
            if a not in pick: near = {pick.get((a[0] - 1, a[1])), pick.get((a[0], a[1] - 1))}; pick[a] = (r.choice([p for p in PATCHES if p not in near]), r.random())
            items.append((Geo(g.v[u], inv.reshape(-1, 4), pc=g.pc[u]), str(pick[a][0]), 0.25 + 0.5 * pick[a][1])); whose.append(w)
    b.items, b.whose = items, whose

def sleeping_mat(b, id, M, w, d, h=0.050):
    """The nanny's place across the door: a plaited mat with a cloth border, curled at one corner, and on it a quilted pad with the hollow of somebody who has slept on her side for years. Returns the height of the pad."""
    b.part(id, name=["the nanny's mat", "奶娘的铺席"], can=["search", "mark"], sound="cloth"); f = F.creases(31, 6, 0.6); W, D = w + 0.02, d + 0.02; lift = lambda X, Y: 0.0045 + 0.0030 * np.clip(f(X, Y), 0, 1) + 0.055 * np.clip((X / W + 0.5) + (0.5 - Y / D) - 1.62, 0, 1) ** 1.6 + 0.004 * np.clip(np.abs(Y) / D * 2 - 0.9, 0, 1) * np.sin(X * 11) * 5
    def flat(x0, x1, y0, y1, nu, nv, up): g = sheet(lambda U, V: ((x := x0 + (x1 - x0) * U), (y := y0 + (y1 - y0) * V), lift(x, y) + up), nu, nv); g.pc = g.v[:, [0, 2, 1]].copy(); g.uv = None; return g
    b.add(flat(-W / 2, W / 2, -D / 2, D / 2, 30, 12, 0.0), "mat_straw", M, rnd=0.4); [b.add(flat(-W / 2 - 0.002, W / 2 + 0.002, s * D / 2 - (0.030 if s > 0 else 0.002), s * D / 2 + (0.002 if s > 0 else 0.030), 30, 1, 0.0022), "bundle_cloth", M, rnd=0.5) for s in (-1, 1)]
    P, C = F.pad(-w / 2 + 0.05, w / 2 - 0.05, [(d / 2 - 0.045, 0), (-d / 2 + 0.045, 0)], h - 0.012, 12, base=0.011, amp=0.0045, nu=34, nv=22, soft=0.045, size=0.35); X, Y = P[..., 0], P[..., 1]; inner = np.clip((P[..., 2] - 0.030) / 0.010, 0, 1); P[..., 2] -= inner * (0.0055 * np.exp(-((((Y + 0.31) / 0.082) % 1 - 0.5) / 0.13) ** 2) + 0.013 * np.exp(-((X - 0.18) / 0.42) ** 2 - ((Y + 0.03) / 0.15) ** 2) + 0.006 * np.exp(-((X + 0.35) / 0.12) ** 2 - ((Y - 0.05) / 0.10) ** 2)); F.laid(b, M, P, C, "linen_grey"); b.part(); return h

def cloth_tiger(b, id, M, on=None):
    """布老虎: the tiger that guards a child's sleep, sewn from yellow cloth and stuffed with bran. It looks along -Y."""
    b.part(id, name=["cloth tiger", "布老虎"], can=["lift", "search"], sound="cloth", **(dict(on=on) if on else {})); add = lambda g, mat, *m, **k: b.add(g, mat, M, *m, **k); X = [(1, 0, 0)]
    q = along([(0.150, 0.066, .012, .014), (0.142, 0.070, .042, .044), (0.105, 0.076, .058, .054), (0.040, 0.074, .056, .050), (-0.020, 0.082, .056, .054), (-0.055, 0.090, .040, .044), (-0.066, 0.092, .012, .014)], 15); C = np.stack([0 * q[:, 0], q[:, 0], q[:, 1]], 1); add(loft(C, X * 15, [(0, 0, 1)] * 15, q[:, 2], q[:, 3], 18, 0.95), "patch_ochre")
    for i, y in enumerate((0.118, 0.088, 0.056, 0.024)): j = int(np.argmin(np.abs(q[:, 0] - y))); e = np.linspace(0.05, PI - 0.05, 13); add(tube(np.stack([np.cos(e) * q[j, 2] * 1.01, y + 0.008 * np.sin(e * 6), q[j, 1] + np.sin(e) * q[j, 3] * 1.01], 1), 0.0050 * np.sin(np.linspace(0.35, PI - 0.35, 13)), 5, squash=0.5), "charcoal")
    for sx in (-1, 1):
        for y in (-0.022, 0.108): add(loft([(sx * 0.040, y, 0.062), (sx * 0.045, y - 0.002, 0.034), (sx * 0.046, y - 0.006, 0.012), (sx * 0.046, y - 0.008, 0.0015)], X * 4, [(0, 1, 0)] * 4, [.024, .023, .025, .020], [.026, .024, .028, .023], 12), "patch_ochre"); add(tube([(sx * 0.046 + 0.023 * math.cos(t), y - 0.006 + 0.026 * math.sin(t), 0.014) for t in np.linspace(0, 2 * PI, 13)[:-1]], 0.0022, 4, closed=True), "quilt_red")
    H = T(0, -0.082, 0.118) @ Rx(0.10); add(ball(0.066, 0.050, 0.056, 20, 13), "patch_ochre", H); g = sheet(lambda U, V: (0.067 * np.sin((U - .5) * 2.35) * np.cos((V - .5) * 1.9), -0.0525 * np.cos((U - .5) * 2.35) * np.cos((V - .5) * 1.9), 0.058 * np.sin((V - .5) * 1.9)), 12, 8); lay(g, "tiger", g.uv[:, 0], g.uv[:, 1]); b.add(g, "child_things", M, H, rnd=0.5)
    for s in (-1, 1): E = H @ T(s * 0.048, 0.004, 0.050) @ Ry(s * 0.6); add(ball(0.022, 0.0075, 0.024, 12, 8), "patch_ochre", E); add(ball(0.0135, 0.0036, 0.015, 10, 6), "quilt_red", E, T(0, -0.0062, 0.001))
    t = np.linspace(0, 1, 10); add(tube(np.stack([0.020 * np.sin(t * 5), 0.148 + 0.040 * np.sin(t * 2.6), 0.080 + 0.115 * t ** 1.2], 1), np.interp(t, [0, 1], [.0125, .0085]), 9), "patch_ochre"); add(ball(0.0125, seg=9, rings=6), "lacquer_black", T(0.020 * math.sin(5), 0.148 + 0.040 * math.sin(2.6), 0.197)); add(tube([(0.052 * math.cos(a), -0.050 + 0.046 * math.sin(a), 0.092 + 0.012 * math.sin(a)) for a in np.linspace(0, 2 * PI, 19)[:-1]], 0.0045, 5, closed=True), "quilt_red"); add(ball(0.0095, seg=10, rings=7), "brass", T(0, -0.097, 0.072)); b.part()

def rabbit_lantern(b, id, M, roll=0.6):
    """兔子灯: a paper rabbit on four wooden wheels, pulled along on a string at the Lantern Festival. It looks along -Y. Nothing burns in it; its paper has a glow of its own that the game can turn up."""
    b.part(id, name=["rabbit lantern", "兔子灯"], state="pose", can=["move", "search"], sound="paper", slide=r4(M[:3, :3] @ np.array([0, -roll, 0])), values={"0": "by the wall", "1": "rolled away by itself"}); add = lambda g, mat, *m, **k: b.add(g, mat, M, *m, **k); hull = along([(0.165, 0.150, .020, .022), (0.150, 0.152, .062, .064), (0.095, 0.160, .086, .086), (0.010, 0.158, .086, .080), (-0.070, 0.160, .070, .068), (-0.098, 0.166, .034, .040)], 13)
    def skin(q, seg, seed): C = np.stack([0 * q[:, 0], q[:, 0], q[:, 1]], 1); g = loft(C, [(1, 0, 0)] * len(q), [(0, 0, 1)] * len(q), q[:, 2], q[:, 3], seg, 1.0); n = np.repeat(np.arange(len(q)) % 2, seg); mid = np.repeat(C, seg, 0); g.v = mid + (g.v - mid) * (1 - 0.030 * n)[:, None]; return g      # the paper sinks in between the hoops
    add(skin(hull, 16, 1), "lantern_paper", rnd=0.55); hoop = lambda y, z, a, c: add(tube(np.stack([a * 0.997 * np.cos(e := np.linspace(0, 2 * PI, 25)[:-1]), 0 * e + y, z + c * 0.997 * np.sin(e)], 1), 0.0022, 4, closed=True), "bamboo_dry"); [hoop(*hull[i]) for i in (2, 4, 6, 8, 10)]
    head = along([(-0.075, 0.222, .016, .018), (-0.088, 0.226, .044, .046), (-0.130, 0.228, .056, .054), (-0.175, 0.216, .040, .040), (-0.200, 0.208, .014, .016)], 9); add(skin(head, 14, 2), "lantern_paper", rnd=0.6); [hoop(*head[i]) for i in (2, 4, 6)]
    for s in (-1, 1):
        ear = extrude([(0, 0), (0.014, 0.020), (0.017, 0.065), (0.010, 0.115), (0, 0.135), (-0.010, 0.115), (-0.017, 0.065), (-0.014, 0.020)], 0.0030, 0.0006); E = T(s * 0.024, -0.105, 0.272) @ Rz(s * 0.35) @ Rx(-0.55 if s > 0 else -0.30) @ Ry(s * 0.16); add(ear, "lantern_paper", E, rnd=0.6); add(extrude([(0, 0.012), (0.007, 0.040), (0.006, 0.090), (0, 0.112), (-0.006, 0.090), (-0.007, 0.040)], 0.0012, 0.0002), "patch_rose", E, T(0, -0.0022, 0)); add(ball(0.0100, 0.0040, 0.0105, 12, 7), "quilt_red", T(s * 0.0465, -0.150, 0.234) @ Rz(s * 1.15)); add(ball(0.0048, 0.0030, 0.0052, 8, 6), "lacquer_black", T(s * 0.0500, -0.1525, 0.234) @ Rz(s * 1.15))
        for y in (-0.062, 0.092): add(revolve([(0.0, -0.009), (0.036, -0.009), (0.040, -0.005), (0.040, 0.005), (0.036, 0.009), (0.0, 0.009)], 22), "toy_wood", T(s * 0.094, y, 0.0405) @ Ry(PI / 2)); add(ball(0.008, 0.008, 0.005, 9, 5), "toy_red", T(s * 0.105, y, 0.0405) @ Ry(PI / 2))
        add(rbox(0.014, 0.225, 0.016, 0.003, 1, "y"), "toy_wood", T(s * 0.055, 0.015, 0.0590))
    [add(tube([(-0.104, y, 0.0405), (0.104, y, 0.0405)], 0.0055, 7), "toy_wood") for y in (-0.062, 0.092)]; [add(rbox(0.124, 0.014, 0.012, 0.003, 1, "x"), "toy_wood", T(0, y, 0.0715)) for y in (-0.075, 0.105)]; add(extrude([(-0.0052, 0.0), (0.0, 0.0065), (0.0052, 0.0), (0.0, -0.0045)], 0.004, 0.001), "patch_rose", T(0, -0.201, 0.213))
    e = np.linspace(0, 2 * PI, 49)[:-1]; ring = lambda y, a, c, z, k: np.stack([a * np.cos(e), y + k * np.cos(e * 12), z + c * np.sin(e)], 1); u, v = ring(-0.078, 0.046, 0.044, 0.212, 0.0), ring(-0.068, 0.064, 0.060, 0.206, 0.006); g = Geo(np.vstack([u, v]), [(i, (i + 1) % 48, 48 + (i + 1) % 48, 48 + i) for i in range(48)]); g.pc = g.v.copy(); add(g, "tassel_red")
    for i in range(9): a = i * 0.7; add(tube([(0.012 * math.cos(a), 0.164, 0.152 + 0.012 * math.sin(a)), (0.024 * math.cos(a), 0.180, 0.150 + 0.022 * math.sin(a)), (0.030 * math.cos(a), 0.190, 0.136 + 0.026 * math.sin(a))], [0.003, 0.0045, 0.001], 4), "linen")
    add(tube(along([(0.0, -0.085, 0.066), (0.010, -0.130, 0.030), (0.050, -0.190, 0.0035), (0.110, -0.215, 0.0035), (0.150, -0.170, 0.0035), (0.120, -0.125, 0.0035), (0.170, -0.110, 0.0035)], 22), 0.0021, 4), "tassel_red"); add(tube([(0.150, -0.130, 0.0060), (0.195, -0.090, 0.0060)], 0.0052, 7), "toy_wood"); b.part()

def bundle(b, id, M, r=0.17):
    """包袱: what the nanny owns, tied up in a cloth. Shut it is a knot with two ears, open the cloth lies flat with folded clothes on it. In it lies her charm. Returns how high the clothes lie."""
    names = ["the nanny's bundle", "奶娘的包袱"]; hold = [room_in(M, (0, 0, 0.09), (0.18, 0.16, 0.07))]; b.part(f"{id}.shut", of=id, name=names, state="leaf", can=["open", "search"], sound="cloth", shown=["shut"], start="shut", holds=hold, values={"shut": "tied", "open": "untied"}); H = 0.215; f = F.creases(5, 6, 0.22)
    def sack(U, V):                                                 # clothes push from within, and every fold runs up into the knot
        a = U * 2 * PI; sq = 1 + 0.13 * np.cos(4 * a + 0.3) * np.sin(V * PI) + 0.05 * np.sin(3 * a + 1); k = np.interp(V, [0, .08, .26, .48, .70, .85, .94, 1], [.78, 1.0, 1.12, 1.06, .80, .44, .20, .14]); z = np.interp(V, [0, .08, .26, .48, .70, .85, .94, 1], [.003, .010, .055, .112, .160, .184, .197, .208]); up = np.clip((V - .22) / .55, 0, 1) ** 1.3; ph = a * 11 + 1.8 * np.sin(a * 2 + 1) + 0.9 * np.sin(V * 5 + a); fold = np.abs(np.sin(ph / 2)) ** 0.7 * 2 - 1
        q = r * k * sq * (1 + up * 0.115 * fold + 0.045 * np.sin(a * 5 + V * 6) * np.sin(V * PI)); return q * np.cos(a) * 1.14 + 0.010 * f(z * 2, a * 0.2), q * np.sin(a) * 0.90 + 0.010 * f(a * 0.2, z * 2), z - 0.010 * up * (1 - fold) * np.sin(V * PI) + 0.006 * np.sin(a * 3) * np.sin(V * PI)
    g = sheet(sack, 66, 16); g.pc = np.stack([g.uv[:, 0] * 2 * PI * r, 0 * g.uv[:, 0], g.uv[:, 1] * 0.34], 1); g.uv = None; b.add(g, "bundle_cloth", M, rnd=0.5)
    b.add(ball(0.034, 0.028, 0.024, 14, 8).warp(lambda v: v * (1 + 0.10 * np.sin(np.arctan2(v[:, 1], v[:, 0]) * 5 + v[:, 2] * 60))[:, None]), "bundle_cloth", M, T(0, 0, 0.216), rnd=0.5)
    for s, a in ((-1, 0.25), (1, -0.35)):                          # the two ears of the knot
        g = sheet(lambda U, V: (0.022 + V * 0.120, (U - .5) * np.interp(V, [0, .25, .7, 1], [.030, .070, .082, .012]), 0.004 + 0.052 * np.sin(V * 2.2) - 0.030 * V ** 2 + 0.012 * np.cos((U - .5) * 9) * np.sin(V * PI)), 8, 9); g.pc = g.v.copy(); g.uv = None; b.add(g, "bundle_cloth", M, T(0, 0, 0.208) @ Rz((0 if s > 0 else PI) + a), rnd=0.5)
    b.part(f"{id}.open", of=id, name=names, state="leaf", can=["open", "search"], sound="cloth", shown=["open"], hidden=True, start="shut", holds=hold); q = F.creases(9, 7, 0.30); L = 0.60
    g = sheet(lambda U, V: ((U - .5) * L * (1 - 0.06 * np.sin(V * PI)), (V - .5) * L * 0.86 * (1 - 0.06 * np.sin(U * PI)), 0.006 + 0.016 * np.clip(q(U * L, V * L), 0, 1) + 0.030 * np.clip(np.abs(U - .5) + np.abs(V - .5) - 0.72, 0, 1) * 2), 22, 20); g.pc = g.v[:, [0, 2, 1]].copy(); g.uv = None; b.add(g, "bundle_cloth", M, Rz(0.5), rnd=0.5); top = 0.020 + F.stack(b, M @ T(-0.02, 0.01, 0.020) @ Rz(0.12), 0.26, 0.20, ["linen_grey", "patch_rose", "quilt_plain"], 6); b.part(); return top

def charm(b, id, M):
    """The nanny's folded prayer, a temple charm with a line in charcoal on its back. It lies on her clothes, inside the bundle, and is seen when the bundle is open."""
    b.part(id, name=["the nanny's charm", "奶娘的平安符"], can=["lift", "read"], sound="paper", hidden=True, note="show it when child.nanny_mat.bundle is open"); s = 0.092; g = sheet(lambda U, V: ((U - .5) * s, (V - .5) * s, 0.0012 * np.abs(np.sin(U * 2 * PI)) + 0.0012 * np.abs(np.sin(V * 2 * PI)) + 0.004 * np.clip(U + V - 1.6, 0, 1)), 8, 8); lay(g, "charm", g.uv[:, 0], g.uv[:, 1]); b.add(g, "child_things", M, rnd=0.5); b.part()

def sewing_basket(b, id, M):
    """Her basket: thread, scissors, and the sole of a small shoe that was never finished."""
    r0 = 0.135; b.part(id, name=["sewing basket", "针线笸箩"], can=["lift"], sound="wood"); add = lambda g, mat, *m, **k: b.add(g, mat, M, *m, **k)
    add(revolve([(0.0, 0.004), (r0 * .86, 0.004), (r0 * .96, 0.018), (r0 * 1.0, 0.040), (r0 * 1.03, 0.066), (r0 * 1.015, 0.069), (r0 * .97, 0.066), (r0 * .94, 0.040), (r0 * .90, 0.020), (r0 * .80, 0.012), (0.0, 0.012)], 32, wob=lambda a: 1 + 0.008 * np.sin(a * 16)), "mat_straw"); q = np.linspace(0, 2 * PI, 37)[:-1]; add(tube(np.stack([r0 * 1.02 * np.cos(q), r0 * 1.02 * np.sin(q), 0.068 + 0.0015 * np.sin(q * 18)], 1), 0.0065, 6, closed=True), "bamboo_dry")
    for x, y, r, m in ((-0.070, 0.045, 0.026, "tassel_red"), (-0.018, 0.076, 0.023, "linen"), (-0.088, -0.018, 0.021, "quilt_blue")): add(ball(r, r, r * 0.92, 14, 9).warp(lambda v: v * (1 + 0.035 * np.sin((v[:, 2] * 0.8 + v[:, 0] * 0.6) / r * 9))[:, None]), m, T(x, y, 0.012 + r * 0.92))
    P, C = F.pad(-0.05, 0.05, [(0.045, 0), (-0.045, 0)], 0.012, 4, amp=0.004, nu=8, nv=6, soft=0.02, size=0.1); F.laid(b, M @ T(0.045, -0.045, 0.012) @ Rz(0.5), P, C, "quilt_red"); t = np.linspace(0, 2 * PI, 25)[:-1]; u = 0.5 - np.cos(t) / 2; half = 0.024 * np.sin(np.clip(u, 0, 1) * PI) ** 0.45 * np.interp(u, [0, .3, .62, 1], [.95, 1, .75, .82]); add(extrude(np.stack([np.sign(np.sin(t)) * half, (u - .5) * 0.135], 1), 0.009, 0.002), "shoe_sole", T(0.040, 0.040, 0.030) @ Rz(0.9) @ Rx(PI / 2 - 0.10))
    for s in (-1, 1): N = T(-0.010, -0.080, 0.022) @ Rz(0.25 + s * 0.16); add(extrude([(0, -0.004), (0.075, -0.0005), (0.075, 0.0008), (0, 0.005)], 0.0025, 0.0006), "iron", N, Rx(PI / 2) @ T(0, s * 0.0014, 0)); a = np.linspace(0, 2 * PI, 17)[:-1]; add(tube(np.stack([-0.028 + 0.028 * np.cos(a), s * 0.012 + 0.015 * np.sin(a), 0 * a], 1), 0.0024, 5, closed=True), "iron", N)
    b.part()
