"""The rockery as it is really built: scanned garden stones, stacked upright against the shape of the caves until no bare core shows.

rock.py gives the shape (where air must be, where people walk). Here every stone is dropped with its own turn and size on a spot that is still bare
and pushed back until it touches nothing it must keep clear of. What little stays open between the stones shows the core: rubble, soil and lime.
"""
import hashlib
import math
import os
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from scipy import ndimage
from scipy.spatial import cKDTree
from opera_stage import kit
from . import rock, scans

STONES = []                                                        # the thirteen scans: dict(name, ob, pts)
PLACED = []                                                        # (scan, 4x4 matrix) of every stone in the rockery


def load(tc):
    """The scanned stones as templates, each standing on its own origin at the size it was scanned (1.2 to 3.3 m)."""
    from .surfaces import scan_rock
    STONES.clear(); r = np.random.default_rng(1)
    for k in scans.ROCKS:
        old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=scans.model(k)); new = sorted((o for o in bpy.data.objects if o not in old and o.type == "MESH"), key=lambda o: o.name); mat = None
        for o in new:
            me = o.data; pics = {w: n.image for n in me.materials[0].node_tree.nodes if n.type == "TEX_IMAGE" for w in ("diff", "nor", "rough", "arm") if f"_{w}" in n.image.name} if mat is None else None; mat = mat or scan_rock("scan_" + k, pics); me.materials.clear(); me.materials.append(mat); me.transform(o.matrix_world); o.matrix_world.identity(); o.name = me.name = "tpl_" + o.name.split("_")[-1]
            v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); v = v.reshape(-1, 3); c = (v.min(0) + v.max(0)) / 2; v -= c; me.vertices.foreach_set("co", v.ravel()); me.update()
            for q in list(o.users_collection): q.objects.unlink(o)
            tc.objects.link(o); i = [int(r.integers(len(v)))]; d = np.linalg.norm(v - v[i[0]], axis=1)
            for _ in range(419): i.append(int(d.argmax())); d = np.minimum(d, np.linalg.norm(v - v[i[-1]], axis=1))            # points spread evenly over its skin
            STONES.append(dict(name=o.name, ob=o, pts=v[i].astype(np.float64), wide=float(np.hypot(*(v.max(0) - v.min(0))[:2]) / math.sqrt(2)), high=float(np.ptp(v[:, 2]))))


def plants(tc):
    """Scanned plants as templates, standing on their root: {kind: [objects]}."""
    from .surfaces import plant
    out = {}
    for k in scans.PLANTS:
        old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=scans.model(k)); new = sorted((o for o in bpy.data.objects if o not in old), key=lambda o: o.name); mat = None; out[k] = []
        for o in [q for q in new if q.type == "MESH"]:
            me = o.data
            if mat is None: mat = plant("plant_" + k, {w: n.image for n in me.materials[0].node_tree.nodes if n.type == "TEX_IMAGE" for w in ("diff", "nor", "arm") if f"_{w}" in n.image.name})
            me.materials.clear(); me.materials.append(mat); o.matrix_world.identity(); o.name = me.name = "tpl_" + o.name; [q.objects.unlink(o) for q in list(o.users_collection)]; tc.objects.link(o); out[k].append(o)
    return out


class Field:
    """A volume that can be asked for its value anywhere (metres); outside the box it is open air."""
    def __init__(self, d, ax): self.d, self.lo, self.step = d, np.array([a[0] for a in ax]), float(ax[0][1] - ax[0][0])
    def __call__(self, p): return ndimage.map_coordinates(self.d, ((np.asarray(p) - self.lo) / self.step).T, order=1, mode="nearest")


def rot(yaw, ax, ay): return (kit.Rz(yaw) @ kit.Rx(ax) @ kit.Ry(ay))[:3, :3]


def stack(shape, keep, views, seed=4, cache=None):
    """cache: a file that keeps the places; they are worked out again only when rock.py or this file has changed. Choose a place for every stone. shape: signed distance to the bare rockery (below 0 = stone). keep: above 0 where nothing may stand. views: eye points."""
    from skimage.measure import marching_cubes
    key = hashlib.sha1(b"".join(open(m, "rb").read() for m in (rock.__file__, __file__)) + str((shape.step, seed)).encode()).hexdigest(); PLACED.clear()
    if cache and os.path.exists(cache):
        z = np.load(cache)
        if str(z["key"]) == key: PLACED.extend((int(k), M) for k, M in zip(z["scan"], z["place"])); print(f"  {len(PLACED)} stones as before", flush=True); return PLACED
    r = np.random.default_rng(seed); q = shape.d[::2, ::2, ::2]; q = np.pad(q, 1, constant_values=1.0); s = 2 * shape.step; v, f, n, _ = marching_cubes(q, 0.0); v = (v - 1) * s + shape.lo; tree = BVHTree.FromPolygons(v.tolist(), f.tolist(), all_triangles=True)
    e = 0.03; n = np.stack([shape(v + e * u) - shape(v - e * u) for u in np.eye(3)], 1); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
    near = cKDTree(views); ok = np.zeros(len(v), bool); todo = np.flatnonzero(~((n[:, 2] > 0.8) & (v[:, 2] < 0.2)) & (keep(v) < 0.10) & (v[:, 2] > np.where(v[:, 0] < -3.2, -1.2, -0.75)))
    dist, who = near.query(v[todo], k=min(60, len(views)))
    for i, dd, ww in zip(todo, dist, who):                          # only what somebody can see is worth a stone
        a = Vector(v[i] + 0.05 * n[i])
        for j in ww[::3]:
            u = Vector(views[j]) - a; L = u.length
            if u.dot(Vector(n[i])) > 0 and tree.ray_cast(a, u / L, L)[0] is None: ok[i] = True; break
    P, N = v[ok], n[ok]; skin = cKDTree(P); bare = np.ones(len(P), bool); print(f"  {len(P):,} visible points of the rockery to cover", flush=True)
    for size, tries, need, count in (((0.95, 1.45), 9, 0.30, 700), ((0.60, 0.95), 8, 0.12, 900), ((0.36, 0.60), 6, 0.045, 900), ((0.22, 0.36), 5, 0.02, 700)):
        cand = r.permutation(len(P)); done = 0
        for i in cand:
            if done >= count: break
            if not bare[i]: continue
            p, m = P[i], N[i]; best = None
            for _ in range(tries):
                k = int(r.integers(len(STONES))); S = STONES[k]; w = r.uniform(*size) / S["wide"]; R = rot(r.uniform(0, 2 * math.pi), r.normal(0, 0.16) + (math.pi / 2 if r.random() < 0.10 else 0), r.normal(0, 0.16)) * w; X = S["pts"] @ R.T; proud = r.uniform(-0.03, 0.11) if size[0] > 0.5 else r.uniform(-0.07, 0.01); t = p + m * (proud - (X @ m).max() * 0.80); near_enough = True
                for _ in range(14):                                  # back into the wall until it stands clear
                    Y = X + t; bad = max(float((shape(Y) - proud).max()), float(keep(Y).max()))
                    if bad < 0.008: break
                    t = t - m * (bad * 0.85 + 0.004)
                    if (t - p) @ m < -(X @ m).max() - 0.10: near_enough = False; break
                else: near_enough = bad < 0.02
                if not near_enough: continue
                Y = X + t; sunk = (shape(Y) < 0.02).mean()
                if sunk < (0.55 if size[0] > 0.5 else 0.68): continue                                                           # it has to lie in the heap, not float before it
                c = skin.query_ball_point(t, np.linalg.norm(X, axis=1).max() + 0.1); c = np.array(c, int)
                if not len(c): continue
                d, _ = cKDTree(Y).query(P[c], distance_upper_bound=0.115 if size[0] > 0.5 else 0.08); g = c[np.isfinite(d)]; gain = float(bare[g].sum()) * s * s * 0.6
                if gain > need and (best is None or gain > best[0]): M = np.eye(4); M[:3, :3] = R; M[:3, 3] = t; best = (gain, k, M, g)
            if best: PLACED.append((best[1], best[2])); bare[best[3]] = False; done += 1
        print(f"  stones of {size[0]:.2f} to {size[1]:.2f} m: {done}, still bare {bare.mean() * 100:.0f}%", flush=True)
    if cache: np.savez(cache, key=key, scan=[k for k, _ in PLACED], place=[M for _, M in PLACED])
    return PLACED


def lay(coll):
    """Put the chosen stones into the scene: one object per scan, which shows it at every place."""
    for k, S in enumerate(STONES):
        m = [M for q, M in PLACED if q == k]
        if m: kit.scatter(f"rockery_stones_{k + 1:02d}", S["ob"], m, coll)
    print(f"  {len(PLACED)} stones, {sum(len(STONES[k]['ob'].data.polygons) for k, _ in PLACED):,} faces shown", flush=True)


def simpler(ob, faces):
    """A copy of a mesh object with about this many faces."""
    md = ob.modifiers.new("low", "DECIMATE"); md.ratio = min(1.0, faces / len(ob.data.polygons)); me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.remove(md); return me

def crumbs(tc, n=5):
    """Five of the scans again with few faces, for the small broken stone on the ground."""
    out = []
    for S in STONES[6:6 + n]: o = bpy.data.objects.new(S["name"] + "_small", simpler(S["ob"], 260)); tc.objects.link(o); out.append(o)
    return out


def surface(core):
    """Everything stone as one search tree, and the middle, direction and area of each of its faces (for setting plants and lamps on it)."""
    V, F, m = [], [], 0
    def mesh(me): v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); me.calc_loop_triangles(); f = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get("vertices", f); return v.reshape(-1, 3), f.reshape(-1, 3)
    low = {}
    for k, S in enumerate(STONES): me = simpler(S["ob"], 1500); low[k] = mesh(me); bpy.data.meshes.remove(me)
    for v, f in [mesh(core.data)] + [(low[k][0] @ M[:3, :3].T + M[:3, 3], low[k][1]) for k, M in PLACED]: V.append(v); F.append(f + m); m += len(v)
    V, F = np.concatenate(V), np.concatenate(F); a = V[F]; n = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); L = np.linalg.norm(n, axis=1) + 1e-12; return BVHTree.FromPolygons(V.tolist(), F.tolist(), all_triangles=True), (a.mean(1), n / L[:, None], L / 2)
