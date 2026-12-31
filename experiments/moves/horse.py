"""The horse ("Bay Horse" by vinish.dev, CC BY 4.0) -> horse.json, horse.bin.gz: python horse.py BAY-HORSE.glb OUT
Mesh in three levels, with what is body, black points, white sock and mane kept apart so that every horse gets its own coat, and its paces 30 a second in the form of clips.json (32 bones). Pictures: horse_col.png, horse_nor.png (four tiles one above the other: fur, hair, hoof, eye)."""
import sys, json, gzip, os
import bpy, numpy as np
from PIL import Image
from scipy.spatial.transform import Rotation as R, Slerp
glb, OUT = sys.argv[-2:]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glb); S = bpy.context.scene
arm = next(o for o in bpy.data.objects if o.type == "ARMATURE"); ob = bpy.data.objects["Bay_Horse_Body"]; NAMES = [b.name for b in arm.data.bones]; IX = {k: i for i, k in enumerate(NAMES)}; PAR = [IX[b.parent.name] if b.parent else -1 for b in arm.data.bones]; W = np.array(arm.matrix_world)
REST = np.array([W @ np.array(b.matrix_local) for b in arm.data.bones]); REST[:, :3, :3] /= np.linalg.norm(REST[:, :3, :3], axis=1, keepdims=True)
blob, at = [], 0
def put(a):
    global at
    b = np.ascontiguousarray(a).tobytes(); b += b"\0" * (-len(b) % 4); o = at; blob.append(b); at += len(b); return [o, int(a.size)]
KIND = dict(Coat=0, Hair=1, Hoof=2, Hoof_Light=2, Sole=2, Eye_Brown=3, Lash=1)
def mesh(ratio):
    o = ob.copy(); o.data = ob.data.copy(); S.collection.objects.link(o)
    for m in [m for m in o.modifiers]: o.modifiers.remove(m)
    if ratio < 1: d = o.modifiers.new("d", "DECIMATE"); d.ratio = ratio; d.use_collapse_triangulate = True
    m = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()), preserve_all_data_layers=True, depsgraph=bpy.context.evaluated_depsgraph_get()); M = np.array(o.matrix_world); n = len(m.vertices); L = len(m.loops)
    v = np.zeros(n * 3); m.vertices.foreach_get("co", v); v = v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; li = np.zeros(L, int); m.loops.foreach_get("vertex_index", li); no = np.zeros(L * 3); m.corner_normals.foreach_get("vector", no); no = no.reshape(-1, 3) @ M[:3, :3].T; no /= np.linalg.norm(no, axis=1, keepdims=True) + 1e-9; uv = np.zeros(L * 2); m.uv_layers[0].data.foreach_get("uv", uv); uv = uv.reshape(-1, 2); co = np.zeros(L * 4); m.color_attributes["Color"].data.foreach_get("color_srgb", co); co = co.reshape(-1, 4)[:, :3]
    m.calc_loop_triangles(); T = np.zeros(len(m.loop_triangles) * 3, int); m.loop_triangles.foreach_get("loops", T); mi = np.zeros(len(m.loop_triangles), int); m.loop_triangles.foreach_get("material_index", mi); mats = [x.name for x in ob.data.materials]; kind = np.array([KIND.get(k, -1) for k in mats])[mi]; ok = kind >= 0; T, mi, kind = T.reshape(-1, 3)[ok], mi[ok], kind[ok]
    g2b = [IX.get(g.name, 0) for g in ob.vertex_groups]; I = np.zeros((n, 4), int); Q = np.zeros((n, 4))
    for i, x in enumerate(m.vertices):
        g = sorted(((e.weight, g2b[e.group]) for e in x.groups), reverse=True)[:4]; s = sum(a for a, _ in g) or 1
        for j, (a, b) in enumerate(g): I[i, j], Q[i, j] = b, a / s
    K = np.zeros(L, int); K[T.ravel()] = np.repeat(kind, 3); lum = co.max(1); red = co[:, 0] - co[:, 2]
    body = np.clip((red - .06) / .28, 0, 1); white = np.clip((co.min(1) - .35) / .3, 0, 1) * (K == 0) * (v[li][:, 2] < .75); extra = np.where(K == 0, body, np.where(K == 1, .5 + .5 * np.clip(lum, 0, 1), 1.)); light = np.isin(K, [2]) * np.isin(np.array(li) * 0 + 1, [1])
    rows = np.c_[np.round(v[li] * 8000), np.round(no * 127), np.round(uv * 1024), np.round(extra * 255), np.round(white * 255), K].astype(int); used = np.unique(T); key = np.c_[li, rows][used]; _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); back = np.zeros(L, int); back[used] = inv.ravel(); a = rows[used][first]; w = li[used][first]; T = back[T]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; q = np.round(Q[w] * 255).astype(int); q[:, 0] += 255 - q.sum(1); print("mesh", ratio, len(a), len(T), "uv", a[:, 6:8].min(), a[:, 6:8].max(), "colours", np.unique(np.round(co[K == 0], 1), axis=0)[:12].tolist())
    assert abs(a[:, :3]).max() < 32767 and abs(a[:, 6:8]).max() < 32767
    return dict(n=len(a), t=len(T), P=put(a[:, :3].astype("<i2")), N=put(np.c_[a[:, 3:6], np.zeros(len(a))].astype("i1")), U=put(a[:, 6:8].astype("<i2")), C=put(np.c_[a[:, 8:11], np.zeros(len(a))].astype("u1")), I=put(I[w].astype("u1")), W=put(q.astype("u1")), T=put(T.astype("<u4")))
LOD = [mesh(k) for k in (1, .22, .045)]

# ---- what a horse wears: cut from its own body, a little farther out, so that it moves with the skin
from mathutils.bvhtree import BVHTree
from mathutils import Vector
_m = ob.data; _M = np.array(ob.matrix_world); _V = np.array([v.co[:] for v in _m.vertices]) @ _M[:3, :3].T + _M[:3, 3]; coat = [tuple(p.vertices) for p in _m.polygons if ob.data.materials[p.material_index].name == "Coat"]; SKIN = BVHTree.FromPolygons([tuple(v) for v in _V], coat)
_g = [IX.get(g.name, 0) for g in ob.vertex_groups]; _w = np.zeros((len(_V), len(NAMES)))
for i, x in enumerate(_m.vertices):
    for e in x.groups: _w[i, _g[e.group]] += e.weight
_w /= _w.sum(1, keepdims=True) + 1e-9
CLOTH, LEATHER, METAL, TRIM, WOOD = 4, 5, 6, 7, 8
class Wear:
    def __init__(o): o.v, o.t, o.uv, o.k, o.w = [], [], [], [], []
    def add(o, v, t, uv, kind, w=None):
        v = np.asarray(v, float); n = sum(map(len, o.v)); o.v.append(v); o.t.append(np.asarray(t, int) + n); o.uv.append(np.asarray(uv, float)); o.k.append(np.full(len(v), kind))
        if w is None:
            w = []
            for p in v: _c, _n, f, _d = SKIN.find_nearest(Vector(p)); q = coat[f]; d = 1 / (np.linalg.norm(_V[list(q)] - p, axis=1) + 1e-3); w.append((_w[list(q)] * d[:, None]).sum(0) / d.sum())
        elif isinstance(w, dict): a = np.zeros(len(NAMES)); [a.__setitem__(IX[k], x) for k, x in w.items()]; w = np.tile(a, (len(v), 1))
        o.w.append(np.asarray(w)); return o
    def grid(o, P, kind, uv=None, w=None, thick=.006, close=False):                 # P [a, b, 3]: a sheet with two sides
        a, b = P.shape[:2]; du = np.gradient(P, axis=0); dv = np.gradient(P, axis=1); n = np.cross(du, dv); n /= np.linalg.norm(n, axis=2, keepdims=True) + 1e-9; I = np.arange(a * b).reshape(a, b); q = np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3); uv = np.stack(np.meshgrid(np.arange(a) * .05, np.arange(b) * .05, indexing="ij"), -1).reshape(-1, 2) if uv is None else uv
        E = np.r_[I[:, 0], I[-1, 1:], I[::-1, -1][1:], I[0, ::-1][1:]]; m = a * b; rim = np.array([[x, y, y + m, x, y + m, x + m] for x, y in zip(E[:-1], E[1:])]).reshape(-1, 3)[:, ::-1]
        return o.add(np.r_[(P + n * thick / 2).reshape(-1, 3), (P - n * thick / 2).reshape(-1, 3)], np.r_[q, q[:, ::-1] + m, rim], np.r_[uv, uv], kind, None if w is None else w)
    def strap(o, pts, width, kind, off=.006, n=40, side=None, w=None, snap=True, loop=False):    # a band along points, laid on the skin; side: the way of its width where that is not along the skin
        pts = np.array(pts, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]; u = np.linspace(0, s[-1], n); from scipy.interpolate import PchipInterpolator as PI; p = np.stack([PI(s, pts[:, k])(u) for k in range(3)], 1); N = np.zeros_like(p)
        for i in range(n):
            c, m, f, d = SKIN.find_nearest(Vector(p[i])); m = np.array(m); N[i] = m
            if snap: p[i] = np.array(c) + m * off
        for _ in range(3): N[1:-1] = (N[:-2] + N[1:-1] * 2 + N[2:]) / 4; p[1:-1] = (p[:-2] + p[1:-1] * 2 + p[2:]) / 4
        N /= np.linalg.norm(N, axis=1, keepdims=True); d = np.gradient(p, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; b = np.cross(d, N); b /= np.linalg.norm(b, axis=1, keepdims=True); P = p[:, None] + b[:, None] * np.linspace(-.5, .5, 3)[None, :, None] * width; return o.grid(P, kind, w=w, thick=.005)
    def tube(o, pts, r, kind, sides=8, w=None):
        pts = np.array(pts, float); r = np.broadcast_to(r, len(pts)); d = np.gradient(pts, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; x = np.cross(d, [.3, .2, .93]); x /= np.linalg.norm(x, axis=1, keepdims=True); y = np.cross(d, x); a = np.arange(sides) * 2 * np.pi / sides; P = pts[:, None] + r[:, None, None] * (x[:, None] * np.cos(a)[None, :, None] + y[:, None] * np.sin(a)[None, :, None]); k = len(pts); I = np.arange(k * sides).reshape(k, sides); J = np.roll(I, -1, 1); q = np.stack([I[:-1], J[:-1], J[1:], I[:-1], J[1:], I[1:]], -1).reshape(-1, 3); caps = [[I[0, 0], I[0, j + 1], I[0, j]] for j in range(1, sides - 1)] + [[I[-1, 0], I[-1, j], I[-1, j + 1]] for j in range(1, sides - 1)]
        return o.add(P.reshape(-1, 3), np.r_[q, caps], np.stack(np.meshgrid(np.arange(k) * .04, np.arange(sides) * .04, indexing="ij"), -1).reshape(-1, 2), kind, w)
    def ring(o, at, r, thick, kind, axis=(1, 0, 0), w=None):
        axis = np.array(axis, float); axis /= np.linalg.norm(axis); x = np.cross(axis, [0, .3, 1]); x /= np.linalg.norm(x); y = np.cross(axis, x); a = np.linspace(0, 2 * np.pi, 15); return o.tube(np.array(at) + r * (np.cos(a)[:, None] * x + np.sin(a)[:, None] * y), thick, kind, 6, w)
    def done(o):
        v, t, uv, k, w = np.concatenate(o.v), np.concatenate(o.t), np.concatenate(o.uv), np.concatenate(o.k), np.concatenate(o.w); f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); n = np.zeros_like(v); [np.add.at(n, t[:, i], f) for i in range(3)]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
        I = np.argsort(-w, axis=1)[:, :4]; q = np.take_along_axis(w, I, 1); q = np.round(q / q.sum(1, keepdims=True) * 255).astype(int); q[:, 0] += 255 - q.sum(1); return dict(n=len(v), t=len(t), P=put(np.round(v * 8000).astype("<i2")), N=put(np.c_[np.round(n * 127), np.zeros(len(v))].astype("i1")), U=put(np.round(uv * 1024).astype("<i2")), C=put(np.c_[np.full(len(v), 255), np.zeros(len(v)), k, np.zeros(len(v))].astype("u1")), I=put(I.astype("u1")), W=put(q.astype("u1")), T=put(t.astype("<u4")))
def round_body(y, a, off, reach=.9, zc=1.28):                                      # the skin seen from the middle of the body, a: 0 up, +left, -right
    o = Vector((0, y, zc)); d = Vector((np.sin(a), 0, np.cos(a))); h = SKIN.ray_cast(o + d * reach, -d); p = np.array(h[0]) if h[0] is not None else np.array(o + d * .3); m = np.array(h[1]) if h[0] is not None else np.array(d); return p + m * off
def cover(w, y0, y1, a1, off, kind, na=33, ny=17, low=None):                       # a cloth over the back between y0 and y1, down to the angle a1 on both sides
    P = np.array([[round_body(y, a, off) for a in np.linspace(-a1, a1, na)] for y in np.linspace(y0, y1, ny)])
    for _ in range(4): Q = P.copy(); P[1:-1] = (Q[:-2] + 2 * Q[1:-1] + Q[2:]) / 4; Q = P.copy(); P[:, 1:-1] = (Q[:, :-2] + 2 * Q[:, 1:-1] + Q[:, 2:]) / 4
    return P
BACK = {"Spine": .52, "Chest": .48}; WEAR = {}
def belt(w, y, width, kind, off=.008, top=0.): a = np.linspace(top, 2 * np.pi - top, 60); P = np.array([round_body(y, q, off) for q in a]); return w.strap(P, width, kind, off, 72)
def bridle():
    w = Wear(); H = {"Head": 1.}
    for s in (1, -1):
        w.strap([(s * .062, -1.492, 1.60), (s * .10, -1.38, 1.76), (s * .125, -1.27, 1.90), (s * .10, -1.17, 2.06), (s * .03, -1.13, 2.13), (0, -1.125, 2.135)], .020, LEATHER, w=H); w.ring((s * .072, -1.495, 1.592), .034, .0045, METAL, w=H); w.tube([(s * .072, -1.495, 1.592), (0, -1.50, 1.585)], .006, METAL, w=H)
        w.strap([(s * .115, -1.20, 1.98), (s * .12, -1.10, 1.86), (s * .06, -1.10, 1.74), (0, -1.12, 1.70)], .016, LEATHER, w=H)
    w.strap([(.09, -1.36, 1.72), (.075, -1.42, 1.80), (0, -1.45, 1.84), (-.075, -1.42, 1.80), (-.09, -1.36, 1.72)], .020, LEATHER, w=H); w.strap([(.09, -1.36, 1.72), (.05, -1.34, 1.64), (0, -1.34, 1.63), (-.05, -1.34, 1.64), (-.09, -1.36, 1.72)], .018, LEATHER, w=H); w.strap([(.115, -1.20, 2.00), (.08, -1.28, 2.06), (0, -1.30, 2.09), (-.08, -1.28, 2.06), (-.115, -1.20, 2.00)], .022, TRIM, w=H); return w
def saddle_cloth(a1=1.55, y0=-.30, y1=.36):
    w = Wear(); w.grid(cover(w, y0, y1, a1, .012, CLOTH), CLOTH)
    P = cover(w, y0 - .008, y0 + .03, a1 + .02, .0135, TRIM, ny=3); w.grid(P, TRIM); P = cover(w, y1 - .03, y1 + .008, a1 + .02, .0135, TRIM, ny=3); w.grid(P, TRIM)
    for s in (1, -1): w.grid(np.array([[round_body(y, s * a, .0135) for a in np.linspace(a1 - .11, a1 + .02, 3)[::s]] for y in np.linspace(y0, y1, 15)]), TRIM)
    return w
def pad():                                                                         # Qin and Han: a stuffed pad, no stirrups
    w = saddle_cloth(1.25, -.22, .30); P = np.array([[round_body(y, a, .016 + .055 * np.sin(np.pi * np.clip((y + .16) / .40, 0, 1)) ** .5 * np.cos(min(abs(a) * 1.25, 1.57)) ** .6 + .03 * (abs(y - .04) / .2) ** 4 * (abs(a) < .7)) for a in np.linspace(-1.0, 1.0, 25)] for y in np.linspace(-.16, .24, 17)]); w.grid(P, LEATHER); belt(w, .02, .05, LEATHER, .016); straps(w); return w
def straps(w, breast=True, tail=True, tassels=True):
    if breast: w.strap([(.29, -.14, 1.30), (.30, -.42, 1.28), (.24, -.66, 1.22), (.10, -.78, 1.18), (0, -.80, 1.17), (-.10, -.78, 1.18), (-.24, -.66, 1.22), (-.30, -.42, 1.28), (-.29, -.14, 1.30)], .030, LEATHER, .008, 70)
    if tail:
        for s in (1, -1): w.strap([(s * .20, .30, 1.50), (s * .33, .55, 1.40), (s * .26, .82, 1.33), (s * .05, .93, 1.36)], .026, LEATHER, .008, 40)
    if tassels:
        for x, y, z in [(.28, -.50, 1.27), (.17, -.735, 1.20), (0, -.80, 1.17), (-.17, -.735, 1.20), (-.28, -.50, 1.27), (.31, .52, 1.41), (-.31, .52, 1.41), (.30, .72, 1.355), (-.30, .72, 1.355)]:
            c, m, *_ = SKIN.find_nearest(Vector((x, y, z))); p = np.array(c) + np.array(m) * .02; w.tube([p, p - [0, 0, .02], p - [0, 0, .09], p - [0, 0, .13]], [.012, .022, .020, .004], TRIM, 7)
def saddle(flap=True):                                                             # from 450 on: a wooden tree with a high front and back, stirrups, flaps against the mud
    w = saddle_cloth(1.85 if flap else 1.5, -.34 if flap else -.30, .42 if flap else .36); ys = np.linspace(-.20, .28, 25); A = np.linspace(-1, 1, 23); top = 1.625
    def z(y, a): u = (y + .20) / .48; seat = .035 + .13 * max(0, 1 - u / .22) ** 1.6 + .10 * max(0, (u - .74) / .26) ** 1.7; return seat
    P = np.array([[round_body(y, a * (.72 - .22 * abs((y - .04) / .24)), .018) + np.array([0, 0, 1.]) * z(y, a) * (1 - abs(a) ** 3) for a in A] for y in ys]); w.grid(P, WOOD, w=BACK, thick=.022); Q = P[4:-5, 3:-3] + [0, 0, .016]; w.grid(Q, LEATHER, w=BACK, thick=.012); belt(w, .02, .055, LEATHER, .018); straps(w)
    for s in (1, -1):
        p = [(s * .285, -.02, 1.42), (s * .345, -.03, 1.30), (s * .36, -.03, 1.18), (s * .36, -.03, 1.085)]; w.tube(p, .010, LEATHER, 6, BACK); a = np.linspace(0, 2 * np.pi, 19); w.tube(np.array([(s * .36 + .0 * np.cos(q), -.03 + .066 * np.sin(q), 1.015 + .075 * np.cos(q)) for q in a]), .0065, METAL, 6, BACK); w.grid(np.array([[(s * .36 + x, -.03 + y, .946) for x in (-.032, 0, .032)] for y in (-.062, 0, .062)]), METAL, w=BACK, thick=.008)
    return w
def harness():                                                                     # breast strap, girth and back strap for shafts
    w = Wear(); w.strap([(.29, .10, 1.24), (.30, -.42, 1.24), (.24, -.66, 1.19), (.10, -.78, 1.16), (0, -.80, 1.15), (-.10, -.78, 1.16), (-.24, -.66, 1.19), (-.30, -.42, 1.24), (-.29, .10, 1.24)], .062, LEATHER, .010, 80); belt(w, .02, .060, LEATHER, .012); w.grid(cover(w, -.09, .12, .62, .026, LEATHER, 15, 7), WOOD, w=BACK, thick=.03)
    for s in (1, -1): w.ring((s * .315, .02, 1.26), .035, .007, METAL, (0, 1, 0), BACK)
    return w
def yoke():                                                                        # Shang to Qin: a wooden fork over the neck, under the bar of the chariot
    w = Wear(); C = {"Chest": .6, "Neck1": .4}; w.tube([(0, -.42, 1.93), (0, -.42, 1.83), (0, -.42, 1.78)], [.022, .03, .034], METAL, 10, C)
    for s in (1, -1): w.tube([(0, -.42, 1.80), (s * .09, -.44, 1.72), (s * .20, -.48, 1.55), (s * .27, -.52, 1.38), (s * .31, -.55, 1.27), (s * .35, -.56, 1.30)], [.03, .028, .025, .022, .018, .012], WOOD, 9, C)
    w.strap([(.27, -.52, 1.36), (.22, -.68, 1.24), (0, -.80, 1.17), (-.22, -.68, 1.24), (-.27, -.52, 1.36)], .05, LEATHER, .010, 50); belt(w, -.10, .055, LEATHER, .012); return w
for k, f in dict(bridle=bridle, cloth=saddle_cloth, pad=pad, saddle=saddle, harness=harness, yoke=yoke).items(): WEAR[k] = f().done(); print("wear", k, WEAR[k]["n"], WEAR[k]["t"])

# ---- paces
[setattr(t, "mute", True) for t in arm.animation_data.nla_tracks]; FPS = 30
def take(name, n=None):
    a = bpy.data.actions[name]; arm.animation_data.action = a; arm.animation_data.action_slot = a.slots[0]; f0, f1 = a.frame_range; sec = (f1 - f0) / S.render.fps; n = n or max(2, round(sec * FPS)); G = np.zeros((n, len(NAMES), 4)); X = np.zeros((n, len(NAMES), 3))
    for i in range(n):
        f = f0 + (f1 - f0) * i / n; S.frame_set(int(f), subframe=f - int(f))
        for j, k in enumerate(NAMES): M = W @ np.array(arm.pose.bones[k].matrix); X[i, j] = M[:3, 3]; G[i, j] = R.from_matrix(M[:3, :3] / np.linalg.norm(M[:3, :3], axis=0)).as_quat()
    return G, X, sec
def local(G, X):
    q = np.zeros_like(G); p = np.zeros_like(X)
    for b, a in enumerate(PAR):
        if a < 0: q[:, b], p[:, b] = G[:, b], X[:, b]
        else: g = R.from_quat(G[:, a]).inv(); q[:, b], p[:, b] = (g * R.from_quat(G[:, b])).as_quat(), g.apply(X[:, b] - X[:, a])
    return q, p
def whole(q, p):
    G, X = np.zeros_like(q), np.zeros_like(p)
    for b, a in enumerate(PAR):
        if a < 0: G[:, b], X[:, b] = q[:, b], p[:, b]
        else: g = R.from_quat(G[:, a]); G[:, b], X[:, b] = (g * R.from_quat(q[:, b])).as_quat(), X[:, a] + g.apply(p[:, b])
    return G, X
def mix(A, B, k):                                                                  # two sets of moments, k [F]: how much of B
    (qa, pa), (qb, pb) = local(*A), local(*B); k = k[:, None, None]; s = np.sign((qa * qb).sum(-1, keepdims=True)); q = qa * (1 - k) + qb * s * k; q /= np.linalg.norm(q, axis=-1, keepdims=True); return whole(q, pa * (1 - k) + pb * k)
HOOF = [f"{e}_Hoof_{s}" for e in ("Front", "Hind") for s in "LR"]
def pace(X):                                                                       # how fast the ground goes by: the hooves that are down move back with it
    h = X[:, [IX[k] for k in HOOF]]; v = (np.roll(h, -1, 0) - np.roll(h, 1, 0))[..., 1] * FPS / 2; down = h[..., 2] < h[..., 2].min(0) + .025; print("   ground per hoof", [round(float(np.median(v[down[:, i], i])), 2) for i in range(4)], "down", down.mean(0).round(2), "spread", round(float(v[down].std()), 2)); return float(np.median(v[down]))
clips, rows, first = [], [], 0
def clip(name, G, X, sec, loop=True, v=0., way=None, **more):
    global first
    n = len(G); m = dict(id=name, first=first, count=n, loop=loop, seconds=round(sec, 4), stride=round(v * sec, 4), **more)
    if way is not None: m["way"] = np.round(way, 4).tolist()
    clips.append(m); first += n; rows.append(np.concatenate([np.round(G * 32767), np.round(X * 8000)], 2).astype("<i2"))
raw = {k: take(k) for k in ("Idle", "Graze", "Walk", "Trot", "Gallop", "Rear")}; speed = {}
for a, b in (("Idle", "h_stand"), ("Graze", "h_graze"), ("Walk", "h_walk"), ("Trot", "h_trot"), ("Gallop", "h_gallop")):
    G, X, sec = raw[a]; print(b, len(G), round(sec, 2), "root", np.ptp(X[:, 0], 0).round(3)); speed[a] = pace(X) if a in ("Walk", "Trot", "Gallop") else 0.; clip(b, G, X, sec, True, speed[a])
G, X, sec = raw["Rear"]; clip("h_rear", G, X, sec, False)
def change(name, a, b, seconds, ia, ib):                                           # one pace grows out of another; the ground follows
    (Ga, Xa, sa), (Gb, Xb, sb) = raw[a], raw[b]; n = round(seconds * FPS) + 1; t = np.arange(n) / FPS; k = np.clip(t / seconds, 0, 1); k = k * k * (3 - 2 * k); fa = (ia + np.round(t / sa * len(Ga)).astype(int)) % len(Ga); fb = (ib + np.round((t - seconds) / sb * len(Gb)).astype(int)) % len(Gb); G, X = mix((Ga[fa], Xa[fa]), (Gb[fb], Xb[fb]), k); v = speed[a] * (1 - k) + speed[b] * k; clip(name, G, X, seconds, False, way=np.r_[0, np.cumsum((v[1:] + v[:-1]) / 2 / FPS)], begins=[a, ia / len(Ga)], ends=[b, ib / len(Gb)])
change("h_start", "Idle", "Walk", 1.1, 0, 0); change("h_stop", "Walk", "Idle", 1.1, 0, 0); change("h_walk_trot", "Walk", "Trot", .8, 0, 0); change("h_trot_walk", "Trot", "Walk", .8, 0, 0); change("h_trot_gallop", "Trot", "Gallop", .7, 0, 0); change("h_gallop_trot", "Gallop", "Trot", .7, 0, 0); change("h_head_down", "Idle", "Graze", 1.6, 0, 0); change("h_head_up", "Graze", "Idle", 1.6, 0, 0)
A = np.concatenate(rows).reshape(first, -1); D = A.copy(); D[1:] -= A[:-1]; index = dict(version=1, bones=len(NAMES), names=NAMES, parent=PAR, rest=np.round(np.c_[R.from_matrix(REST[:, :3, :3]).as_quat(), REST[:, :3, 3]], 6).tolist(), rows=first, clips=clips, data=put(D.astype("<i2")), lod=LOD, wear=WEAR)
raw_ = gzip.compress(b"".join(blob), 9); open(OUT + "/horse.bin.gz", "wb").write(raw_); json.dump(index, open(OUT + "/horse.json", "w"), separators=(",", ":")); np.savez_compressed(OUT + "/made_horse.npz", names=NAMES, **{f"{c['id']}_{k}": A[c["first"]:c["first"] + c["count"]].reshape(c["count"], -1, 7)[..., s] / d for c in clips for k, s, d in (("G", slice(0, 4), 32767.), ("X", slice(4, 7), 8000.))})
tmp = OUT + "/_t.png"
def tile(name):
    i = bpy.data.images[name]; i.filepath_raw = tmp; i.file_format = "PNG"; i.save(); a = Image.open(tmp).convert("RGB").resize((512, 512), Image.LANCZOS); return a
for f, L in (("horse_col.png", ("fur", "hair", "hoof", "eyeBrown")), ("horse_nor.png", ("fur_normal", "hair_normal", "hoof_normal", None))):
    o = Image.new("RGB", (512, 2048), (128, 128, 255)); [o.paste(tile(k), (0, 512 * i)) for i, k in enumerate(L) if k]; o.save(f"{OUT}/{f}")
os.remove(tmp); print(first, "rows", len(raw_) / 1e6, "MB")
