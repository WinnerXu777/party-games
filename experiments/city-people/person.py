"""One townsperson: a body with a photographed face, a recorded walk, and clothes that are cut flat, sewn and simulated while they walk.

    RB=/path/to/microsoft-rocketbox python person.py NAME OUT [quality]     (names: PEOPLE below; needs pip install bpy scipy)

Writes OUT/NAME.npz (every point in every moment of the loop) and OUT/NAME.blend (the master). Metres, z up, walking towards -y.
"""
import glob, os, sys, time
import bpy
import numpy as np
from mathutils import Matrix, Quaternion, Vector
from mathutils.bvhtree import BVHTree
from scipy.interpolate import RegularGridInterpolator
from scipy.ndimage import gaussian_filter, gaussian_filter1d
from scipy.spatial import Delaunay, ConvexHull

RB = os.environ.get("RB", "RB") + "/Assets/"
PEOPLE = {                                                                         # avatar, clips (walk, stand), clothes in metres (flat widths, as a tailor measures them)
    "porter": dict(avatar="Adults/Male_Adult_09", clip="m_walk_neutral_01", stand="m_idle_look_around_01", chest=.30, hem=.34, long=-.19, cuff=.10, sleeve=.12, leg=.16, short=.10),
    "clerk": dict(avatar="Adults/Male_Adult_10", clip="m_walk_stroll_01", stand="m_idle_neutral_01", chest=.30, hem=.39, long=-.72, cuff=.11, sleeve=.13, leg=.15, short=.05, slit=.42),
    "elder": dict(avatar="Professions/Business_Male_07", clip="m_walk_slow_01", stand="m_idle_neutral_02", chest=.335, hem=.37, long=-.22, cuff=.11, sleeve=.13, leg=.16, short=.08, belly=.05),
    "woman": dict(avatar="Adults/Female_Adult_11", clip="f_walk_neutral_03", stand="f_idle_look_around_01", chest=.28, hem=.35, long=-.30, cuff=.125, sleeve=.13, leg=.16, short=.09, slit=.16),
    "granny": dict(avatar="Adults/Female_Adult_11", clip="f_walk_slow_01", stand="f_idle_neutral_01", chest=.30, hem=.37, long=-.34, cuff=.13, sleeve=.14, leg=.15, short=.10, slit=.18, belly=.03, stoop=13),
    "boy": dict(avatar="Children/Male_Child_01", clip="m_walk_neutral_02", stand="m_idle_look_around_03", chest=.30, hem=.34, long=-.17, cuff=.10, sleeve=.125, leg=.155, short=.12, size=.79),
    "keeper": dict(avatar="Professions/Business_Male_02", clip="m_walk_neutral_03", stand="m_idle_look_around_02", chest=.31, hem=.38, long=-.60, cuff=.10, sleeve=.125, leg=.15, short=.06, slit=.36, belly=.035),
    "lady": dict(avatar="Adults/Female_Adult_11", clip="f_walk_stroll_01", stand="f_idle_neutral_02", chest=.29, hem=.42, long=-.36, cuff=.165, sleeve=.15, slit=.22, skirt=.39, short=.075),
}                                                                                  # size: made as big as a grown-up, on whose bare body the clothes lie, and drawn smaller
FOLLOW = float(os.environ.get("FOLLOW", .03))
BAND = .030                                                                         # how high the collar stands
STEP, EASE, SETTLE, ROUNDS = float(os.environ.get("STEP", .0135)), 24, 16, int(os.environ.get("ROUNDS", 1))                                      # mesh of the cloth; frames to take the first pose, to hang, rounds of two steps before the one that is kept


def foot(a): return np.where(np.cos(a) > 0, -.045, .028) * np.cos(a) ** 2                  # where the collar begins, above or below the joint of the neck; a: 0 in front, pi behind


def load(path):
    old = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=path); new = [o for o in bpy.data.objects if o not in old]
    return next(o for o in new if o.type == "ARMATURE"), [o for o in new if o.type == "MESH"]


def clip(name, where="xy"):
    """the bones' own turns in every frame, and the way of the hips"""
    arm, m = load(f"{RB}Animations/all_animations_max_motextr_{where}/{name}.max.fbx"); a = arm.animation_data.action; r = [int(x) for x in a.frame_range]; out = []
    for i in range(r[0], r[1] + 1): bpy.context.scene.frame_set(i); out.append({b.name: b.parent.matrix.inverted() @ b.matrix if b.parent else arm.matrix_world @ b.matrix for b in arm.pose.bones})
    for o in [arm, *m]: bpy.data.objects.remove(o)
    return out


def mix(a, b, k): (p, q, _), (s, t, _) = a.decompose(), b.decompose(); return p.lerp(s, k), q.slerp(t, k)


PEL = "Bip01 Pelvis"
smooth = lambda k: (lambda k: k * k * (3 - 2 * k))(float(np.clip(k, 0, 1)))
flat = lambda v: Vector((v[0], v[1], 0))


def between(a, b, k):                                                              # two poses mixed
    if k <= 0: return a
    if k >= 1: return b
    out = {}
    for n in a:
        if n in b: p, q = mix(a[n], b[n], k); out[n] = Matrix.Translation(p) @ q.to_matrix().to_4x4()
    return out


def apart(a, b):                                                                   # how different two poses are, legs and arms, in degrees
    d = lambda q: np.degrees(2 * np.arccos(min(1, abs(q.w)))); return sum(d(a[n].to_quaternion().rotation_difference(b[n].to_quaternion())) for n in (f"Bip01 {s} {b_}" for s in "LR" for b_ in ("Thigh", "Calf", "UpperArm")))


def night(K):
    """everything a person does, one after the other: stand, turn left, turn right, start, walk, stop. All recorded clips begin and end in the same standing pose, only the walk is each person's own. Returns the pose and the ground under it for every frame, and where each act lies"""
    g_ = K["clip"][0]; F = clip(K["clip"]); idle = clip(K["stand"], "static"); skip = max(1, round(len(idle) / (12 if os.environ.get("SHORT") else 160))); idle = idle[:-1][::skip] + idle[-1:]; stand = idle[0]; N = len(F) - 1; seq, acts = [], {}
    P = np.array([f[PEL].translation[:2] for f in F]); stride = P[-1] - P[0]; own = lambda ph: P[ph % N] - P[0] - stride * (ph % N) / N              # where the hips are, seen from a point that goes evenly
    def go(pose, xy=None, ground=(0, 0, 0), world=Matrix()):                       # xy: where the hips are; ground: the point under the person and the way it looks
        m = pose[PEL].copy()
        if xy is not None: m.translation[0], m.translation[1] = xy
        x, y, a = ground; seq.append(({**pose, PEL: world @ m}, world @ Matrix.Translation((x, y, 0)) @ Matrix.Rotation(a, 4, "Z")))
    def act(name, first, loop=False, step=1, **more): acts[name] = dict(first=first, count=len(seq) - first, loop=loop, step=step, **more)
    for i in range(EASE + SETTLE): go(stand)
    a = len(seq); [go(p) for p in idle]; act("stand", a, True, skip); world = Matrix()
    for side in ("left", "right"):
        T = clip(f"{g_}_turn_{side}_90", "xyz"); a = len(seq); rel = [t[PEL] @ stand[PEL].inverted() for t in T]; yaw = np.unwrap([np.arctan2(m[1][0], m[0][0]) for m in rel]); full = np.pi / 2 * (1 if side == "left" else -1); s = np.maximum.accumulate(np.clip(gaussian_filter1d(yaw / full, 3), 0, 1)); s = (s - s[0]) / (s[-1] - s[0]); end = np.array(T[-1][PEL].translation[:2])
        for t, k in zip(T, s): go(t, None, (*(end * k), full * k), world)
        world = world @ Matrix.Translation((*end, 0)) @ Matrix.Rotation(full, 4, "Z"); [go(stand, None, (0, 0, 0), world) for _ in range(10)]; act(side, a)
    A, Z = clip(f"{g_}_walk_start"), clip(f"{g_}_walk_stop"); j = min(range(N), key=lambda k: apart(A[-1], F[k]) + .5 * apart(A[-3], F[k - 2])); jz = min(range(N), key=lambda k: apart(Z[0], F[k]) + .5 * apart(Z[2], F[(k + 2) % N])); print("the start comes into the walk at", j, "of", N, round(apart(A[-1], F[j]) / 6, 1), "degrees; the stop leaves it at", jz, round(apart(Z[0], F[jz]) / 6, 1))
    B, S = 12, len(A) - 1; a = len(seq); pa = lambda C, i: np.array(C[i][PEL].translation[:2]); step = lambda ph: P[ph % N + 1] - P[ph % N]; way = [pa(A, 0)]; w = [smooth((i - S + B) / B) for i in range(S + 1)]
    for i in range(S): k = (w[i] + w[i + 1]) / 2; way.append(way[-1] + (pa(A, i + 1) - pa(A, i)) * (1 - k) + step(j - S + i) * k)
    off = own(j); g0 = way[-1] - off
    for i in range(S + 1): go(between(A[i], F[(j - S + i) % N], w[i]), way[i], (*(way[i] - off * smooth(i / S) - way[0] * (1 - smooth(i / S))), 0), world)
    ph = j; ground = lambda ph: g0 + stride * (ph - j) / N; walk = lambda ph: go(F[ph % N], ground(ph) + own(ph), (*ground(ph), 0), world)
    for _ in range(12): ph += 1; walk(ph)                                          # the cloth gets used to the walk
    act("start", a, into=ph % N); more = (-ph) % N + ROUNDS * N
    for _ in range(more - 1): ph += 1; walk(ph)
    a = len(seq)
    for _ in range(N + 1): ph += 1; walk(ph)
    act("walk", a, True)
    while ph % N != (jz - 1) % N: ph += 1; walk(ph)
    a = len(seq); ph += 1; S = len(Z) - 1; way = [ground(ph) + own(ph)]; w = [1 - smooth(i / B) for i in range(S + 1)]; off = own(ph)
    for i in range(S): k = (w[i] + w[i + 1]) / 2; way.append(way[-1] + (pa(Z, i + 1) - pa(Z, i)) * (1 - k) + step(ph + i) * k)
    for i in range(S + 1): go(between(Z[i], F[(ph + i) % N], w[i]), way[i], (*(way[i] - off * (1 - smooth(i / S))), 0), world)
    for _ in range(16): go(stand, way[-1], (*way[-1], 0), world)
    act("stop", a, out=ph % N); acts["walk"]["stride"] = stride.tolist(); return seq, acts, N, stride, skip


def lattice(outline, h):
    """a flat piece of cloth: its edge at even steps, and triangles inside. Returns points, triangles, and the number of the outline's side for each point of the edge (-1 inside)"""
    from matplotlib.path import Path
    edge, side = [], []
    for i, (a, b) in enumerate(zip(outline, outline[1:] + outline[:1])):
        a, b = np.array(a), np.array(b); n = max(1, round(np.linalg.norm(b - a) / h)); edge += [a + (b - a) * k / n for k in range(n)]; side += [i] * n
    edge = np.array(edge); lo, hi = edge.min(0), edge.max(0); g = np.array([(lo[0] + (i + .5 * (j % 2)) * h, lo[1] + j * h * .866) for j in range(int((hi[1] - lo[1]) / h / .866) + 2) for i in range(int((hi[0] - lo[0]) / h) + 2)])
    P = Path(edge); g = g[P.contains_points(g)]; d = np.min(np.linalg.norm(g[:, None] - edge[None], axis=2), axis=1); p = np.vstack([edge, g[d > .55 * h]]); t = Delaunay(p).simplices; c = p[t].mean(1); t = t[P.contains_points(c)]
    a = p[t]; u, v = a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]; w = u[:, 0] * v[:, 1] - u[:, 1] * v[:, 0]; t[w < 0] = t[w < 0][:, ::-1]; t = t[abs(w) > 1e-8]; loose = np.setdiff1d(np.arange(len(p)), t); near = np.linalg.norm(p[t].mean(1)[None] - p[loose][:, None], axis=2).argmin(1); extra = [[i, *t[k][:2]] for i, k in zip(loose, near)]; return p, np.vstack([t, extra]).astype(int) if extra else t, np.array(side + [-1] * (len(p) - len(edge)))      # a corner without a triangle would fall for ever


def garment(name, outline, sew, place, collar=None):
    """front and back from the same outline, one on the other like a folded shirt; `sew`: the sides that are joined; `place(p, s, d)` puts a flat point before (s=-1) or behind (s=1) the body, d is how far it is from a seam"""
    p, t, side = lattice(outline, STEP); n = len(p); e = int((side >= 0).sum()); on = np.array([side[i] in sew or side[i - 1] in sew and side[i] != side[i - 1] for i in range(e)]); d = np.linalg.norm(p[:, None] - p[:e][on][None], axis=2).min(1)
    flat = np.concatenate([np.c_[p[:, 0], np.full(n, -.001), p[:, 1]], np.c_[p[:, 0], np.full(n, .001), p[:, 1]]]); x = np.array([place(q, -1, k) for q, k in zip(p, d)] + [place(q, 1, k) for q, k in zip(p, d)]); tris = np.concatenate([t, t[:, ::-1] + n]); uv = np.concatenate([p, p + [2, 0]]); pairs = [(i, i + n) for i in range(e) if on[i]]
    if collar: w = np.clip(1 - (flat[n:2 * n, 0] / collar[2]) ** 2, 0, 1) * np.clip(1 - (collar[3] - flat[n:2 * n, 2]) / .30, 0, 1) ** 2; flat[n:2 * n, 2] += .080 * w      # the back is cut higher at the neck than the front
    held = []
    if collar:                                                                     # a band stands on the neckline
        k0 = [i for i in range(e) if side[i] in collar[0]]; k0 = k0 + [(k0[-1] + 1) % e]; ring = [k0, [i + n for i in k0]]; C = collar[1]
        for f, k in enumerate(ring):
            last = k; s_ = np.sign(flat[k[-1]][0] - flat[k[0]][0]); T_ = np.array([.5 + s_ * (2 * i / (len(k) - 1) - 1) / 2 for i in range(len(k))]); x[k] = [C(None, 0, 2 * f - 1, t) for t in T_]; held += k
            for r in (1, 2, 3):
                b = len(flat); q = flat[k] + [0, (-1 if f == 0 else 1) * BAND / 3 * r, 0]; h = np.array([C(None, r / 3, 2 * f - 1, t) for t in T_]); flat = np.vstack([flat, q]); x = np.vstack([x, h]); uv = np.vstack([uv, np.c_[flat[k][:, 0] + 4 + 2 * f, np.full(len(k), BAND / 3 * r)]]); now = list(range(b, b + len(k))); held += now
                for i in range(len(k) - 1): a = [last[i], last[i + 1], now[i + 1], now[i]]; a = a if f else a[::-1]; tris = np.vstack([tris, [a[0], a[1], a[2]], [a[0], a[2], a[3]]])
                last = now
                if f == 0: ring_front = ring_front + [now] if r > 1 else [now]
                else: pairs += [(ring_front[r - 1][0], now[0]), (ring_front[r - 1][-1], now[-1])]
    to = np.arange(len(x))                                                         # the seams are one point in the simulation and two in the picture, because the pattern is the texture
    for i, j in pairs: to[j] = i
    used, inv = np.unique(to, return_inverse=True); flat[:, 1] *= to == np.arange(len(x)); me = bpy.data.meshes.new(name); me.from_pydata(x[used].tolist(), [], inv[tris].tolist()); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    return o, dict(tris=tris, uv=uv, all=inv, n=len(used), flat=flat, z=flat[used][:, 2], x=flat[used][:, 0], held=np.unique(inv[held]) if held else [])


def fit(o, d, skin, held, near=.010, rounds=1500):
    """draws the cloth round the body until every thread is as long as in the flat pattern. Blender 5.3 does not use the pattern by itself (a "rest shape key" changes nothing without a word), so the shape in which the cloth starts has to have the right size already"""
    n = d["n"]; x = np.array([v.co[:] for v in o.data.vertices]); e = np.vstack([d["tris"][:, [0, 1]], d["tris"][:, [1, 2]], d["tris"][:, [2, 0]]]); L = np.linalg.norm(d["flat"][e[:, 0]] * [1, 0, 1] - d["flat"][e[:, 1]] * [1, 0, 1], axis=1); e = np.sort(d["all"][e], 1); e, i = np.unique(e, axis=0, return_index=True); L = L[i]
    free = np.ones(n); free[held] = 0; keep = ~((free[e[:, 0]] == 0) & (free[e[:, 1]] == 0)); e, L = e[keep], L[keep]; i, j = e.T; wi, wj = free[i], free[j]; many = np.bincount(np.r_[i, j], minlength=n).clip(1)
    add = lambda v, w: np.stack([np.bincount(i, v[:, k], n) + np.bincount(j, w[:, k], n) for k in range(3)], 1)
    for step in range(rounds):
        v = x[j] - x[i]; l = np.linalg.norm(v, axis=1).clip(1e-9); c = (l - L) / l * np.where(l > L, 1, .1) / (wi + wj); x += 1.5 * add(v * (c * wi)[:, None], -v * (c * wj)[:, None]) / many[:, None]
        x[:, 2] -= .00002 * free * (step < rounds * .7); x += (.05 if step < rounds * .7 else .02) * free[:, None] * (add(x[j], x[i]) / many[:, None] - x)
        if step % 10 == 9:
            for k in np.flatnonzero(free):
                q, m, _, far = skin.find_nearest(x[k], .06)
                if q is not None:
                    h = (Vector(x[k]) - q).dot(m)
                    if h < near: x[k] = q + m * near
    s = np.linalg.norm(x[j] - x[i], axis=1) / L; print(o.name, "threads against the pattern: middle", np.median(s).round(3), "longest of a hundred", np.quantile(s, .99).round(3), "worst", s.max().round(2), flush=True); o.data.vertices.foreach_set("co", x.astype(np.float32).ravel()); o.data.update(); return s, e, x


def cloth(o, q, weight, bend, pin=None):
    m = o.modifiers.new("cloth", "CLOTH"); s = m.settings; s.quality = q; s.mass = weight; s.tension_stiffness = s.compression_stiffness = 18; s.shear_stiffness = 6; s.bending_stiffness = bend; s.tension_damping = s.compression_damping = 8; s.shear_damping = 5; s.bending_damping = .6; s.air_damping = 1.5
    c = m.collision_settings; c.distance_min = .004; c.collision_quality = 3; c.use_self_collision = True; c.self_distance_min = .003; c.friction = 8
    if pin: s.vertex_group_mass = pin; s.pin_stiffness = 1
    return m


def main(name, out, q=7):
    t0 = time.time(); K = PEOPLE[name]; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.fps = 30; seq, acts, N, stride, _ = night(K); total = len(seq) - 1
    n = K["avatar"].split("/")[1]; arm, (body,) = load(f"{RB}Avatars/{K['avatar']}/Export/{n}.fbx"); u = "Sports_Female_01" if "Female" in n else "Sports_Male_01"; under_name = u; spare, (under,) = load(f"{RB}Avatars/Professions/{u}/Export/{u}.fbx")      # the avatar gives head and hands; the clothes lie on a bare body with the same skeleton
    for o in (arm, body, spare, under): o.animation_data_clear()
    if K.get("size"):                                                              # a child's skeleton is a grown-up's at 0.79; its names begin differently
        k = (spare.matrix_world @ spare.data.bones["Bip01 Neck"].head_local).z / (arm.matrix_world @ arm.data.bones["Bip02 Neck"].head_local).z; print("grown by", k)
        for b in list(arm.data.bones): b.name = b.name.replace("Bip02", "Bip01")
        for g in body.vertex_groups: g.name = g.name.replace("Bip02", "Bip01")
        at = body.matrix_world.copy(); body.data.transform(Matrix.Scale(k, 4)); arm.data.transform(Matrix.Scale(k, 4)); arm.location *= k; bpy.context.view_layer.update(); body.matrix_world = at; bpy.context.view_layer.update()
    for m in under.modifiers: m.object = arm
    under.parent = None; bpy.context.view_layer.update(); print("skeletons differ by (mm)", max(1000 * (spare.data.bones[b.name].head_local - b.head_local).length * arm.scale[0] for b in arm.data.bones if b.name in spare.data.bones and "Finger" not in b.name))
    bpy.context.view_layer.update()
    W = arm.matrix_world.copy(); J = {b.name[6:]: np.array(W @ b.head_local) for b in arm.data.bones}; B = arm.pose.bones
    # ---- the movements, walked for real, so that the air pushes the cloth. Turns are taken from bone to bone, because the clips' skeleton rests in another pose
    bend = {}                                                                      # an old back: forward in the spine, the head lifted again, the arms still hanging
    if K.get("stoop"):
        by = lambda b, a, own=True: (lambda M: (M.inverted() @ Matrix.Rotation(np.radians(a), 3, "X") @ M).to_quaternion())((W.to_3x3().normalized() @ B[b].bone.matrix_local.to_3x3() if own else W.to_3x3().normalized() @ B[b].parent.bone.matrix_local.to_3x3())); s_ = K["stoop"]
        bend = {"Bip01 Spine1": (1, by("Bip01 Spine1", s_ * .5)), "Bip01 Spine2": (1, by("Bip01 Spine2", s_ * .5)), "Bip01 Neck": (1, by("Bip01 Neck", s_ * .25)), "Bip01 Head": (1, by("Bip01 Head", -s_ * .75)), "Bip01 L UpperArm": (0, by("Bip01 L UpperArm", -s_ * 1.2, False)), "Bip01 R UpperArm": (0, by("Bip01 R UpperArm", -s_ * 1.2, False))}
    for b in B: b.rotation_mode = "QUATERNION"
    last = {}
    for i, (pose, _) in enumerate(seq):
        e = smooth(i / EASE)
        for pb in B:
            if pb.name not in pose: continue
            if pb.name == PEL: M = pb.bone.matrix_local.inverted() @ (W.inverted() @ pose[PEL]); p, u, _ = M.decompose()
            else: u = pose[pb.name].to_quaternion(); u = u @ bend[pb.name][1] if bend.get(pb.name, (0,))[0] else bend[pb.name][1] @ u if pb.name in bend else u; u = (pb.parent.bone.matrix_local.inverted() @ pb.bone.matrix_local).to_quaternion().inverted() @ u; p = Vector()
            if i <= EASE: u = Quaternion().slerp(u if u.w >= 0 else -u, e)
            elif u.dot(last[pb.name]) < 0: u = -u
            last[pb.name] = u.copy(); pb.location = p * e; pb.rotation_quaternion = u; pb.keyframe_insert("location", frame=i); pb.keyframe_insert("rotation_quaternion", frame=i)
    sc.frame_start = 0; sc.frame_end = total; sc.frame_set(0); bpy.context.view_layer.update(); print("movements", time.time() - t0, "stride", stride.round(3), "frames", total, {k: (a["first"], a["count"]) for k, a in acts.items()}, flush=True)
    # ---- the body as something the cloth lies on: skin without hair cards
    bm = body.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); V = np.array([(body.matrix_world @ v.co)[:] for v in bm.vertices]); ma = [m.name for m in body.data.materials]
    under.parent = arm; under.matrix_world = body.matrix_world.copy(); under.name = "under"; bpy.context.view_layer.update(); ma2 = [m.name for m in under.data.materials]; import bmesh
    g = bmesh.new(); g.from_mesh(under.data); bmesh.ops.delete(g, geom=[f for f in g.faces if "opacity" in ma2[f.material_index]], context="FACES"); bmesh.ops.remove_doubles(g, verts=g.verts, dist=.01); belly = K.get("belly", 0); mid = 1.08
    for v in g.verts:                                                              # a stouter person
        p = under.matrix_world @ v.co; v.co += v.normal * (belly * np.exp(-((p.z - mid) / .16) ** 2) * (abs(p.x) < .24) * (.25 + 1.05 * max(0, -v.normal.y) ** 1.5)) / arm.scale[0]
    if under_name == "Sports_Female_01":                                           # the swimming suit has edges in which cloth gets caught: everything between hip and shoulder is laid on one smooth surface
        MW = under.matrix_world.copy(); MI = MW.inverted(); g.verts.ensure_lookup_table(); tree = BVHTree.FromPolygons([MW @ v.co for v in g.verts], [[v.index for v in f.verts] for f in g.faces]); hs, an = np.arange(.70, 1.46, .01), np.linspace(-np.pi, np.pi, 73); R_ = np.zeros((len(hs), 73)); inner = [MW @ v.co for v in g.verts]; axis = [np.mean([(p.y) for p in inner if abs(p.z - h) < .03 and abs(p.x) < .12]) for h in hs]; axis = gaussian_filter1d(axis, 3)
        for a_, h in enumerate(hs):
            for b_, t in enumerate(an):
                d = Vector((np.sin(t), -np.cos(t), 0)); o = Vector((0, axis[a_], h)); far = 0; at = 0
                while True:                                                        # the outermost skin that is not yet the arm
                    hit = tree.ray_cast(o + d * (at + 1e-4), d, .25)[3]
                    if hit is None or (at + hit) * abs(d.x) > .175: break
                    at += hit + 1e-4; far = at
                R_[a_, b_] = far
        bad = R_ < .05; R_[bad] = np.nan
        for a_ in range(len(hs)):
            ok = ~np.isnan(R_[a_]); R_[a_] = np.interp(an, an[ok], R_[a_][ok], period=2 * np.pi) if ok.any() else .12
        R_ = gaussian_filter(R_, (2.5, 2), mode=("nearest", "wrap")); prof = RegularGridInterpolator((hs, an), R_, bounds_error=False, fill_value=None)
        for v, p in zip(g.verts, inner):
            k = smooth((p.z - .80) / .06) * smooth((1.34 - p.z) / .06) * smooth((.19 - abs(p.x)) / .03)
            if k > 0: y_ = float(np.interp(p.z, hs, axis)); t = np.arctan2(p.x, -(p.y - y_)); r_ = float(prof((p.z, t))); v.co = MI @ p.lerp(Vector((r_ * np.sin(t), y_ - r_ * np.cos(t), p.z)), k)
    if under_name == "Sports_Female_01":                                           # and the trunk itself is taken out, with all its folded edges, for a new one of clean rings that moves with the same bones
        from scipy.spatial import cKDTree; keep_ = [v for v, p in zip(g.verts, inner) if .74 < p.z < 1.42 and abs(p.x) < .19]; near = cKDTree([(MW @ v.co)[:] for v in keep_]); dl = g.verts.layers.deform.verify(); bones_ = [{k: w for k, w in v[dl].items()} for v in keep_]; out_ = []
        for f_ in g.faces:
            p = MW @ f_.calc_center_median(); y_ = float(np.interp(p.z, hs, axis)); m = MW.to_3x3().normalized() @ f_.normal; r_ = Vector((p.x, p.y - y_, 0)).normalized()
            if .82 < p.z < 1.33 and (abs(p.x) < .165 or abs(p.x) < .19 and m.dot(r_) < .1): out_.append(f_)
        bmesh.ops.delete(g, geom=out_, context="FACES"); rows = []
        for h in np.arange(.80, 1.351, .025):
            y_ = float(np.interp(h, hs, axis)); row = []
            for t in np.linspace(-np.pi, np.pi, 37)[:-1]:
                r_ = float(prof((h, t))); q_ = Vector((r_ * np.sin(t), y_ - r_ * np.cos(t), h)); v = g.verts.new(MI @ q_); dist, idx = near.query(q_[:], k=4); w4 = 1 / (dist + .003); w4 /= w4.sum(); all_ = {}
                for k4, w_ in zip(idx, w4):
                    for b_, x_ in bones_[k4].items(): all_[b_] = all_.get(b_, 0) + x_ * w_
                for b_, x_ in all_.items(): v[dl][b_] = x_
                row.append(v)
            rows.append(row)
        for lo_, hi_ in zip(rows[:-1], rows[1:]):
            for c in range(36): g.faces.new((lo_[c], lo_[(c + 1) % 36], hi_[(c + 1) % 36], hi_[c]))
        g.normal_update()
    g.to_mesh(under.data); g.free(); V2 = np.array([(under.matrix_world @ v.co)[:] for v in under.data.vertices])
    col = under.modifiers.new("hit", "COLLISION"); under.collision.thickness_outer = .009; under.collision.cloth_friction = 6
    S, E, H, P, T, C, A = (J[k] for k in ("L UpperArm", "L Forearm", "L Hand", "Neck", "L Thigh", "L Calf", "L Foot")); sx = np.sign(S[0]); S, E, H, T, C, A = (v * [sx, 1, 1] for v in (S, E, H, T, C, A))
    ax = (H - S)[[0, 2]]; L = np.linalg.norm(ax); ax /= L; nn = np.array([-ax[1], ax[0]]); s0 = S[[0, 2]]; tor = V2[(abs(V2[:, 0]) < .2) & (V2[:, 2] > T[2]) & (V2[:, 2] < S[2])]; yf, yb = tor[:, 1].min(), tor[:, 1].max(); ym = (yf + yb) / 2
    # ---- the collar stands where the neck begins: in the pit of the throat in front, on the shoulders at the sides, under the nape behind. It follows the measured neck, so that the neck above it is seen
    skin = BVHTree.FromPolygons(V2.tolist(), [f.vertices[:] for f in under.data.polygons]); turns, heights = np.radians(np.arange(0, 181, 10)), np.arange(-.08, .0901, .01)
    def thick(a, h):                                                               # from the middle of the neck to the skin
        o = Vector((0, P[1], P[2] + h)); d = Vector((np.sin(a), -np.cos(a), 0)); hit = skin.ray_cast(o + d * .30, -d, .30)[3]; return .30 - hit if hit is not None else .06
    neck_r = RegularGridInterpolator((turns, heights), gaussian_filter1d(np.array([[thick(a, h) for h in heights] for a in turns]), 1, axis=0), bounds_error=False, fill_value=None)
    def collar(x, k, f, t):                                                        # f: front or back, t: 0..1 along the neckline, k: 0 at the foot of the band, 1 at its edge
        a = (t - .5) * np.pi; b = abs(a) if f < 0 else np.pi - abs(a); z = float(foot(b)); r = (neck_r((b, z)).item() + .009) * (1 - k) + (neck_r((b, z + BAND)).item() + .011) * k; return (r * np.sin(b) * np.sign(a), P[1] - r * np.cos(b), P[2] + z + BAND * k)
    # ---- jacket or gown: one flat cut with the sleeves on it, as Chinese clothes were made; no seam on the shoulder
    neck, nz, hemz = .082, P[2] + .010, T[2] - .04 + K["long"]; top = s0 + nn * .052; cuff = s0 + ax * (L + .02); pit = np.array([K["chest"], (s0 + ax * .17 - nn * K["sleeve"])[1] - .035])
    right = [(neck, nz), tuple(top + [-.02, .008]), tuple(cuff + nn * .055), tuple(cuff - nn * (2 * K["cuff"] - .055)), tuple(pit + ax * .05 - nn * -.012), tuple(pit), (K["hem"], hemz + K.get("slit", .12)), (K["hem"] + .012, hemz)]
    left = [(-x, z) for x, z in right][::-1]; arc = [(-neck * np.cos(a), nz - .085 * np.sin(a)) for a in np.linspace(0, np.pi, 9)][1:-1]; O = right + left + arc; m = len(right); sew = {0, 1, 3, 4, 5} | {2 * m - 2 - i for i in (0, 1, 3, 4, 5)}
    round_ = lambda d, r: np.sqrt(1 - (1 - np.clip(d / r, 0, 1)) ** 2)
    def place(p, s, d):
        x, z = abs(p[0]), p[1]; k = np.clip((x - .17) / .10, 0, 1); u = np.clip((np.array([x, z]) - s0) @ ax / L, 0, 1); ya = S[1] + (H[1] - S[1]) * u; y0 = ym * (1 - k) + ya * k; r = ((yb - yf) / 2 + .03) * (1 - k) + (.085 - .02 * u) * k; return (p[0], y0 + s * r * round_(d, .12 * (1 - k) + .07 * k), z + .02 * (1 - k))
    top_o, top_d = garment("top", O, sew, place, (set(range(2 * m - 1, len(O))), collar, neck, nz))
    fit(top_o, top_d, skin, top_d["held"])
    # ---- trousers: wide, held at the waist
    wz, cz, hz = T[2] + .13, T[2] - .13, .0 + K["short"]; wa = V2[(abs(V2[:, 2] - wz) < .03) & (abs(V2[:, 0]) < .20)]; rx, ry, wy = np.ptp(wa[:, 0]) / 2 + .012, np.ptp(wa[:, 1]) / 2 + .012, (wa[:, 1].max() + wa[:, 1].min()) / 2; w = np.pi * (rx + ry) / 4 * 1.12; l = K.get("leg", .15); cx = A[0]
    r = [(w, wz), (max(w, T[0] + .15), cz + .05), (cx + l, hz), (cx - l + .02, hz), (.004, cz)]; O2 = r + [(-x, z) for x, z in r[:-1]][::-1]; sew2 = {0, 1, 3, 4, 6, 7}
    if K.get("skirt"): O2 = [(w, wz), (K["skirt"], hz), (-K["skirt"], hz), (-w, wz)]; sew2 = {0, 2}
    def place2(p, s, d):
        if K.get("skirt"): half = np.interp(p[1], [hz, wz], [K["skirt"], w]); k = np.clip((wz - p[1]) / .25, 0, 1); a = np.clip(p[0] / half, -1, 1) * np.pi / 2; r_ = 2 * half / np.pi; return ((rx * (1 - k) + r_ * k) * np.sin(a), wy + s * (ry * (1 - k) + r_ * k) * np.cos(a), p[1])
        k = np.clip((wz - p[1]) / .10, 0, 1); a = np.clip(p[0] / w, -1, 1) * np.pi / 2; e = np.array([rx * np.sin(a), wy + s * ry * np.cos(a)]); yl = np.interp(p[1], [A[2], C[2], T[2]], [A[1], C[1], T[1]]); fr = np.array([p[0], yl + s * round_(d, .09) * np.interp(p[1], [0, .3, .8, 1], [.15, .10, .13, .15])]); q = e * (1 - k) + fr * k; return (q[0], q[1], p[1])
    leg_o, leg_d = garment("trousers", O2, sew2, place2); g = leg_o.vertex_groups.new(name="pin"); g.add([i for i, z in enumerate(leg_d["z"]) if z > wz - .03], 1, "REPLACE"); 
    fit(leg_o, leg_d, skin, [i for i, z in enumerate(leg_d["z"]) if z > wz - .03])
    fz = leg_d["z"]; fx = leg_d["x"]; soft = np.clip((cz - fz) / .25, 0, 1) * (0 if K.get("skirt") else .03); low = np.clip((C[2] + .06 - fz) / .12, 0, 1); high = np.clip((T[2] + .02 - fz) / .16, 0, 1); G = {"Bip01 Pelvis": 1 - high}
    for side in "LR": on = (fx * J[side + " Thigh"][0] > 0) * high; G[f"Bip01 {side} Thigh"] = on * (1 - low); G[f"Bip01 {side} Calf"] = on * low
    for b, k in G.items():
        h = leg_o.vertex_groups.new(name=b)
        for i in np.flatnonzero(k > 0): h.add([int(i)], float(k[i]), "REPLACE")
    for i in np.flatnonzero(soft > 0): g.add([int(i)], float(soft[i]), "REPLACE")
    mo = leg_o.modifiers.new("follow", "ARMATURE"); mo.object = arm
    cloth(leg_o, q * 3, .25, .35, "pin"); leg_o.modifiers.new("hit", "COLLISION"); leg_o.collision.thickness_outer = .003; g = top_o.vertex_groups.new(name="pin"); g.add([int(i) for i in top_d["held"]], 1, "REPLACE")
    along = np.array([(np.array([abs(x), z]) - s0) @ ax for x, z in zip(top_d["x"], top_d["z"])]); arm_ = np.clip((along - .06) / .10, 0, 1) * (abs(top_d["x"]) > K["chest"] + .02); fore = np.clip((along - np.linalg.norm((E - S)[[0, 2]]) + .04) / .08, 0, 1)      # the sleeves follow the arms a little, or an arm swinging fast slips out
    G = {"Bip01 Neck": .45 * (1 - arm_), "Bip01 Spine2": .55 * (1 - arm_)}
    for side in "LR": on = (top_d["x"] * J[side + " UpperArm"][0] > 0) * arm_; G[f"Bip01 {side} UpperArm"] = on * (1 - fore); G[f"Bip01 {side} Forearm"] = on * fore
    for b, k in G.items():
        h = top_o.vertex_groups.new(name=b)
        for i in np.flatnonzero(k > 0): h.add([int(i)], float(k[i]), "REPLACE")
    for i in np.flatnonzero(arm_ > 0): g.add([int(i)], float(FOLLOW * arm_[i]), "REPLACE")
    mo = top_o.modifiers.new("follow", "ARMATURE"); mo.object = arm; cloth(top_o, q, .28, .5, "pin")
    for o in (top_o, leg_o): o.modifiers["cloth"].point_cache.frame_start = 0; o.modifiers["cloth"].point_cache.frame_end = total      # it is 250 by itself, and the cloth stands still after that without a word
    def points(o): e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.data; v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); M = np.array(e.matrix_world); return v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]
    kept = {i for a in acts.values() for i in range(a["first"], a["first"] + a["count"])}; got = {}; names = ("Head", "L Foot", "R Foot", "L Toe0", "R Toe0", "Spine2", "L Hand", "R Hand", "L Calf", "R Calf")
    # ---- are the arms in the sleeves? How far the middle of the cuff is from the wrist: more than 14 cm means that an arm has come out
    cuffs = {sd: np.flatnonzero((top_d["x"] * J[sd + " Hand"][0] > 0) & (abs(top_d["x"]) > abs(top_d["x"]).max() - .03)) for sd in "LR"}
    def worn(): x = points(top_o); return {sd: round(100 * float(np.linalg.norm(x[c].mean(0) - np.array(arm.matrix_world @ B[f"Bip01 {sd} Hand"].head))), 1) for sd, c in cuffs.items()}
    if os.environ.get("ONLY"):                                                     # ONLY=45: a look at the first moments, within a minute
        for i in range(int(os.environ["ONLY"]) + 1):
            sc.frame_set(i)
            if i % 5 == 0: print("cuffs", i, worn(), flush=True)
        np.savez(f"{out}/{name}_only.npz", top=points(top_o)[top_d["all"]][None], top_tris=top_d["tris"], trousers=points(leg_o)[leg_d["all"]][None], trousers_tris=leg_d["tris"], under=points(under)[None], under_tris=np.array([p.vertices[:3] for p in under.data.polygons]))
        return
    for i in range(total + 1):
        sc.frame_set(i)
        if i >= EASE and i % 40 == 39:
            print("cuffs", worn(), flush=True)
            if max(worn().values()) > 15: sys.exit("an arm has come out of its sleeve: stopped, before it costs half an hour")
        if i % 100 == 0: print("frame", i, "of", total, round(time.time() - t0), "s", flush=True)
        if i not in kept: continue
        G = np.array(seq[i][1].inverted()); on = lambda x: (x @ G[:3, :3].T + G[:3, 3]).astype(np.float32); got[i] = (on(points(top_o)), on(points(leg_o)), on(points(body)), on(points(under)), np.array([G @ np.array(arm.matrix_world @ B["Bip01 " + b].matrix @ B["Bip01 " + b].bone.matrix_local.inverted() @ W.inverted()) for b in names]))
    # ---- every act by itself, seen from the ground under the person; the ends are brought together, so that one act goes over into the next without a jump
    D = dict(N=N, stride=stride, fps=30, joints=np.array([J[k] for k in ("Head", "Neck", "Pelvis")])); order = ["walk", "stand", "left", "right", "start", "stop"]; X = {}; table = []; o_ = 0
    for n_ in order:
        a = acts[n_]; f = list(range(a["first"], a["first"] + a["count"])); X[n_] = [np.array([got[i][k] for i in f]) for k in range(5)]
        for k, (d, what) in enumerate(((top_d, "top"), (leg_d, "legs"))): X[n_][k] = X[n_][k][:, d["all"]]
        g = [seq[a["first"]][1].inverted() @ seq[i][1] for i in f]; yaw = np.unwrap([np.arctan2(m[1][0], m[0][0]) for m in g]); a["ground"] = [[round(float(v), 5) for v in (*m.translation[:2], y)] for m, y in zip(g, yaw)]
        for k in (0, 1):
            x = X[n_][k]; m = len(x)
            if a["loop"]: gap = x[-1] - x[0]; print(n_, "top legs".split()[k], "the round closes to (mm)", round(1000 * float(np.linalg.norm(gap, axis=1).mean()), 1), "at worst", round(1000 * float(np.linalg.norm(gap, axis=1).max()), 1)); x -= gap[None] * (np.arange(m) / (m - 1) - .5)[:, None, None]
            else:
                e0 = X["walk"][k][a["out"]] if "out" in a else X["stand"][k][0]; e1 = X["walk"][k][a["into"]] if "into" in a else X["stand"][k][0]; g0, g1 = e0 - x[0], e1 - x[-1]; print(n_, "top legs".split()[k], "is brought in by (mm)", round(1000 * float(np.linalg.norm(g0, axis=1).mean()), 1), round(1000 * float(np.linalg.norm(g1, axis=1).mean()), 1)); x += g0[None] * np.array([1 - smooth(i / 14) for i in range(m)])[:, None, None] + g1[None] * np.array([1 - smooth((m - 1 - i) / 14) for i in range(m)])[:, None, None]
        if a["loop"]: X[n_] = [x[:-1] for x in X[n_]]
        table.append(dict(name=n_, at=o_, count=len(X[n_][0]), loop=a["loop"], step=a["step"], ground=a["ground"], **{k: a[k] for k in ("into", "out") if k in a})); o_ += len(X[n_][0])
    whole = [np.concatenate([X[n_][k] for n_ in order]) for k in range(5)]; import json; D["acts"] = json.dumps(table)
    for k, d, j in (("top", top_d, 0), ("trousers", leg_d, 1)): D |= {k: whole[j], k + "_tris": d["tris"], k + "_uv": d["uv"], k + "_flat": d["flat"]}
    me = body.data; me.calc_loop_triangles(); uv = me.uv_layers[0].data; D |= dict(body=whole[2], body_tris=np.array([t.vertices[:] for t in me.loop_triangles]), body_uv=np.array([[uv[l].uv[:] for l in t.loops] for t in me.loop_triangles], np.float32), body_mat=np.array([t.material_index for t in me.loop_triangles]), mats=np.array(ma))
    me = under.data; me.calc_loop_triangles(); uv = me.uv_layers[0].data; D |= dict(under=whole[3], under_tris=np.array([t.vertices[:] for t in me.loop_triangles]), under_uv=np.array([[uv[l].uv[:] for l in t.loops] for t in me.loop_triangles], np.float32), under_mat=np.array([t.material_index for t in me.loop_triangles]), under_rest=V2, under_mats=np.array(ma2))
    D["moves"] = whole[4]; D["rest_body"] = V; vg = {g.index: g.name for g in body.vertex_groups}; D["owner"] = np.array([vg[max(v.groups, key=lambda g: g.weight).group][6:] if v.groups else "" for v in body.data.vertices])
    np.savez(f"{out}/{name}.npz", **D); bpy.ops.wm.save_as_mainfile(filepath=f"{out}/{name}.blend", compress=True); print("done", round(time.time() - t0), "s")


if __name__ == "__main__": main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 7)
