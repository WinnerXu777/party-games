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
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import Delaunay, ConvexHull

RB = os.environ.get("RB", "RB") + "/Assets/"
PEOPLE = {                                                                         # avatar, clip, clothes in metres (flat widths, as a tailor measures them)
    "porter": dict(avatar="Adults/Male_Adult_09", clip="m_walk_neutral_01", chest=.30, hem=.34, long=-.19, cuff=.10, sleeve=.12, leg=.16, short=.10),
    "clerk": dict(avatar="Adults/Male_Adult_10", clip="m_walk_stroll_01", chest=.30, hem=.39, long=-.72, cuff=.11, sleeve=.13, leg=.15, short=.05, slit=.42),
    "elder": dict(avatar="Adults/Male_Adult_05", clip="m_walk_slow_01", chest=.335, hem=.37, long=-.22, cuff=.11, sleeve=.13, leg=.16, short=.08, belly=.05),
    "woman": dict(avatar="Adults/Female_Adult_12", clip="f_walk_neutral_03", chest=.28, hem=.35, long=-.30, cuff=.125, sleeve=.13, leg=.16, short=.09, slit=.16),
}
BAND = .030                                                                         # how high the collar stands
STEP, EASE, SETTLE, ROUNDS = float(os.environ.get("STEP", .0135)), 24, 16, int(os.environ.get("ROUNDS", 2))                                      # mesh of the cloth; frames to take the first pose, to hang, rounds of two steps before the one that is kept


def foot(a): return np.where(np.cos(a) > 0, -.045, .028) * np.cos(a) ** 2                  # where the collar begins, above or below the joint of the neck; a: 0 in front, pi behind


def load(path):
    old = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=path); new = [o for o in bpy.data.objects if o not in old]
    return next(o for o in new if o.type == "ARMATURE"), [o for o in new if o.type == "MESH"]


def clip(name):
    """the bones' own turns in every frame, and the way of the hips"""
    arm, m = load(f"{RB}Animations/all_animations_max_motextr_xy/{name}.max.fbx"); a = arm.animation_data.action; r = [int(x) for x in a.frame_range]; out = []
    for i in range(r[0], r[1] + 1): bpy.context.scene.frame_set(i); out.append({b.name: b.parent.matrix.inverted() @ b.matrix if b.parent else arm.matrix_world @ b.matrix for b in arm.pose.bones})
    for o in [arm, *m]: bpy.data.objects.remove(o)
    return out


def mix(a, b, k): (p, q, _), (s, t, _) = a.decompose(), b.decompose(); return p.lerp(s, k), q.slerp(t, k)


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
    t0 = time.time(); K = PEOPLE[name]; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.fps = 30; F = clip(K["clip"])
    n = K["avatar"].split("/")[1]; arm, (body,) = load(f"{RB}Avatars/{K['avatar']}/Export/{n}.fbx"); u = "Sports_Female_01" if "Female" in n else "Sports_Male_01"; spare, (under,) = load(f"{RB}Avatars/Professions/{u}/Export/{u}.fbx")      # the avatar gives head and hands; the clothes lie on a bare body with the same skeleton
    for o in (arm, body, spare, under): o.animation_data_clear()
    for m in under.modifiers: m.object = arm
    under.parent = None; bpy.context.view_layer.update(); print("skeletons differ by (mm)", max(1000 * (spare.data.bones[b.name].head_local - b.head_local).length * arm.scale[0] for b in arm.data.bones if b.name in spare.data.bones and "Finger" not in b.name))
    bpy.context.view_layer.update()
    W = arm.matrix_world.copy(); J = {b.name[6:]: np.array(W @ b.head_local) for b in arm.data.bones}; N = len(F) - 1; B = arm.pose.bones
    # ---- the walk: first pose, hang, then rounds with the way walked for real, so that the air pushes the cloth
    total = EASE + SETTLE + 10 + N * (ROUNDS + 1); way0, way1 = [f["Bip01 Pelvis"].translation for f in (F[0], F[-1])]; stride = np.array(way1 - way0)
    def phase(i):                                                                  # which moment of the clip, counted over all rounds
        i -= EASE + SETTLE
        return 0 if i <= 0 else i * i / 40 if i < 20 else i - 10
    pel = lambda f: W.inverted() @ f["Bip01 Pelvis"]                               # the clip's skeleton rests in another pose, so turns are taken from bone to bone, not from the rest
    for b in B: b.rotation_mode = "QUATERNION"
    for i in range(total + 1):
        ph = phase(i); r, k = divmod(ph, N); k0 = int(k); a, b = F[k0], F[k0 + 1]; e = min(1, i / EASE); e = e * e * (3 - 2 * e)
        for pb in B:
            if pb.name not in a: continue
            if pb.name == "Bip01 Pelvis": p, u = mix(pel(a), pel(b), k - k0); p = p + (arm.matrix_world.to_3x3().inverted() @ Vector(stride * r)); M = pb.bone.matrix_local.inverted() @ (Matrix.Translation(p) @ u.to_matrix().to_4x4()); p, u, _ = M.decompose()
            else: p, u = mix(a[pb.name], b[pb.name], k - k0); u = (pb.parent.bone.matrix_local.inverted() @ pb.bone.matrix_local).to_quaternion().inverted() @ u; p = Vector()
            pb.location = p * e; pb.rotation_quaternion = Quaternion().slerp(u if u.w >= 0 else -u, e); pb.keyframe_insert("location", frame=i); pb.keyframe_insert("rotation_quaternion", frame=i)
    sc.frame_start = 0; sc.frame_end = total; sc.frame_set(0); bpy.context.view_layer.update(); print("walk", time.time() - t0, "stride", stride.round(3), "frames", N, flush=True)
    # ---- the body as something the cloth lies on: skin without hair cards
    bm = body.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); V = np.array([(body.matrix_world @ v.co)[:] for v in bm.vertices]); ma = [m.name for m in body.data.materials]
    under.parent = arm; under.matrix_parent_inverse = body.matrix_parent_inverse.copy(); under.matrix_basis = body.matrix_basis.copy(); under.name = "under"; bpy.context.view_layer.update(); ma2 = [m.name for m in under.data.materials]; import bmesh
    g = bmesh.new(); g.from_mesh(under.data); bmesh.ops.delete(g, geom=[f for f in g.faces if "opacity" in ma2[f.material_index]], context="FACES"); bmesh.ops.remove_doubles(g, verts=g.verts, dist=.01); belly = K.get("belly", 0); mid = 1.08
    for v in g.verts:                                                              # a stouter person
        p = under.matrix_world @ v.co; v.co += v.normal * (belly * np.exp(-((p.z - mid) / .16) ** 2) * (abs(p.x) < .24) * (.25 + 1.05 * max(0, -v.normal.y) ** 1.5)) / arm.scale[0]
    g.to_mesh(under.data); g.free(); V2 = np.array([(under.matrix_world @ v.co)[:] for v in under.data.vertices])
    col = under.modifiers.new("hit", "COLLISION"); under.collision.thickness_outer = .004; under.collision.cloth_friction = 6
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
    wz, cz, hz = T[2] + .13, T[2] - .13, .0 + K["short"]; wa = V2[(abs(V2[:, 2] - wz) < .03) & (abs(V2[:, 0]) < .20)]; rx, ry, wy = np.ptp(wa[:, 0]) / 2 + .012, np.ptp(wa[:, 1]) / 2 + .012, (wa[:, 1].max() + wa[:, 1].min()) / 2; w = np.pi * (rx + ry) / 4 * 1.12; l = K["leg"]; cx = A[0]
    r = [(w, wz), (max(w, T[0] + .15), cz + .05), (cx + l, hz), (cx - l + .02, hz), (.004, cz)]; O2 = r + [(-x, z) for x, z in r[:-1]][::-1]; sew2 = {0, 1, 3, 4, 6, 7}
    def place2(p, s, d):
        k = np.clip((wz - p[1]) / .10, 0, 1); a = np.clip(p[0] / w, -1, 1) * np.pi / 2; e = np.array([rx * np.sin(a), wy + s * ry * np.cos(a)]); yl = np.interp(p[1], [A[2], C[2], T[2]], [A[1], C[1], T[1]]); fr = np.array([p[0], yl + s * round_(d, .09) * np.interp(p[1], [0, .3, .8, 1], [.15, .10, .13, .15])]); q = e * (1 - k) + fr * k; return (q[0], q[1], p[1])
    leg_o, leg_d = garment("trousers", O2, sew2, place2); g = leg_o.vertex_groups.new(name="pin"); g.add([i for i, z in enumerate(leg_d["z"]) if z > wz - .03], 1, "REPLACE"); 
    fit(leg_o, leg_d, skin, [i for i, z in enumerate(leg_d["z"]) if z > wz - .03])
    fz = leg_d["z"]; fx = leg_d["x"]; soft = np.clip((cz - fz) / .25, 0, 1) * .03; low = np.clip((C[2] + .06 - fz) / .12, 0, 1); high = np.clip((T[2] + .02 - fz) / .16, 0, 1); G = {"Bip01 Pelvis": 1 - high}
    for side in "LR": on = (fx * J[side + " Thigh"][0] > 0) * high; G[f"Bip01 {side} Thigh"] = on * (1 - low); G[f"Bip01 {side} Calf"] = on * low
    for b, k in G.items():
        h = leg_o.vertex_groups.new(name=b)
        for i in np.flatnonzero(k > 0): h.add([int(i)], float(k[i]), "REPLACE")
    for i in np.flatnonzero(soft > 0): g.add([int(i)], float(soft[i]), "REPLACE")
    mo = leg_o.modifiers.new("follow", "ARMATURE"); mo.object = arm
    cloth(leg_o, q * 3, .25, .35, "pin"); leg_o.modifiers.new("hit", "COLLISION"); leg_o.collision.thickness_outer = .003; g = top_o.vertex_groups.new(name="pin"); g.add([int(i) for i in top_d["held"]], 1, "REPLACE")
    for b, k in (("Bip01 Neck", .45), ("Bip01 Spine2", .55)): g = top_o.vertex_groups.new(name=b); g.add(list(range(top_d["n"])), k, "REPLACE")
    mo = top_o.modifiers.new("follow", "ARMATURE"); mo.object = arm; cloth(top_o, q, .28, .5, "pin")
    dg = bpy.context.evaluated_depsgraph_get(); keep = {}; first = EASE + SETTLE + 10 + N * ROUNDS
    def points(o): e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.data; v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); M = np.array(e.matrix_world); return v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]
    frames = []
    for i in range(total + 1):
        sc.frame_set(i)
        if i >= first or i == first - N: frames.append((phase(i), points(top_o), points(leg_o), points(body), points(under)))
    before, frames = frames[0], frames[1:]; back = lambda f: np.array(stride) * (f / N); D = dict(N=N, stride=stride, fps=30, joints=np.array([J[k] for k in ("Head", "Neck", "Pelvis")]))
    shift = lambda f, x: (x - back(f)).astype(np.float32)
    for k, (d, j) in dict(top=(top_d, 1), trousers=(leg_d, 2)).items():
        X = np.array([shift(f[0], f[j][d["all"]]) for f in frames]); gap = X[-1] - X[0]; print(k, len(d["tris"]), "triangles; the round closes to (mm)", 1000 * np.linalg.norm(gap, axis=1).mean().round(5), "at worst", 1000 * np.linalg.norm(gap, axis=1).max().round(4)); X = X[:-1] - gap[None] * (np.arange(N) / N - .5)[:, None, None]
        D |= {k: X, k + "_tris": d["tris"], k + "_uv": d["uv"], k + "_flat": d["flat"]}
    X = np.array([shift(f[0], f[3]) for f in frames])[:-1]; me = body.data; me.calc_loop_triangles(); uv = me.uv_layers[0].data; D |= dict(body=X, body_tris=np.array([t.vertices[:] for t in me.loop_triangles]), body_uv=np.array([[uv[l].uv[:] for l in t.loops] for t in me.loop_triangles], np.float32), body_mat=np.array([t.material_index for t in me.loop_triangles]), mats=np.array(ma))
    me = under.data; me.calc_loop_triangles(); uv = me.uv_layers[0].data; D |= dict(under=np.array([shift(f[0], f[4]) for f in frames])[:-1], under_tris=np.array([t.vertices[:] for t in me.loop_triangles]), under_uv=np.array([[uv[l].uv[:] for l in t.loops] for t in me.loop_triangles], np.float32), under_mat=np.array([t.material_index for t in me.loop_triangles]), under_rest=V2, under_mats=np.array(ma2))
    bones = {b.name: np.array([0]) for b in B}; HM = []                             # how the head and the feet move, for what is put on them
    for i in range(first, first + N): sc.frame_set(i); HM.append([np.array(Matrix.Translation(Vector(-back(phase(i)))) @ arm.matrix_world @ B["Bip01 " + b].matrix @ B["Bip01 " + b].bone.matrix_local.inverted() @ W.inverted()) for b in ("Head", "L Foot", "R Foot", "L Toe0", "R Toe0", "Spine2", "L Hand", "R Hand", "L Calf", "R Calf")])
    D["moves"] = np.array(HM); D["rest_body"] = V; vg = {g.index: g.name for g in body.vertex_groups}; D["owner"] = np.array([vg[max(v.groups, key=lambda g: g.weight).group][6:] if v.groups else "" for v in body.data.vertices])
    np.savez_compressed(f"{out}/{name}.npz", **D); bpy.ops.wm.save_as_mainfile(filepath=f"{out}/{name}.blend", compress=True); print("done", round(time.time() - t0), "s")


if __name__ == "__main__": main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 7)
