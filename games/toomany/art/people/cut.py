"""Cutting the clothes: closed shapes round the body (distance fields), opened at neck, cuffs and hem and turned into an even quad mesh that a cloth simulation can drape."""
import bpy
import bmesh
import numpy as np
from skimage.measure import marching_cubes


def smin(a, b, k): h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)


def grid(lo, hi, step):
    ax = [np.arange(a, b + step, step) for a, b in zip(lo, hi)]; G = np.stack(np.meshgrid(*ax, indexing="ij"), -1); return G, np.array(lo)


def stack(P, zs, a, b, y):                                                         # a body of ellipses piled up along z: half widths a, half depths b, centres y
    z = P[..., 2]; A, B, Y = (np.interp(z, zs, k) for k in (a, b, y)); r = np.sqrt((P[..., 0] / A) ** 2 + ((P[..., 1] - Y) / B) ** 2) + 1e-9
    return np.maximum((r - 1) * np.minimum(A, B), np.maximum(zs[0] - z, z - zs[-1]))


def tube(P, a, b, high, wide, drop):
    """A flattened straight tube from a to b that hangs down from that line: half heights, half widths and how far its middle hangs below, each given from start to end."""
    a = np.asarray(a, float); T = np.asarray(b, float) - a; L = np.linalg.norm(T); T /= L; U = np.array([0, 0, -1.0]) + T * T[2]; U /= np.linalg.norm(U); V = np.cross(T, U)
    q = P - a; t = q @ T; k = np.clip(t / L, 0, 1); x = np.linspace(0, 1, len(high)); h, w, d = (np.interp(k, x, r) for r in (high, wide, drop))
    e = (np.sqrt(((q @ U - d) / h) ** 2 + ((q @ V) / w) ** 2) - 1) * np.minimum(h, w); return np.maximum(e, np.maximum(-t, t - L))


def round_body(P, bvh, away, z0):                                                   # `away` outside the skin, for everything above z0
    out = np.full(P.shape[:-1], 1.0); q = np.argwhere(P[..., 2] > z0)
    for i, j, k in q:
        c, n, _, d = bvh.find_nearest(P[i, j, k], 0.12)
        if c is not None: out[i, j, k] = (d if (P[i, j, k] - np.array(c)) @ np.array(n) > 0 else -d) - away
    return out


def mesh_of(field, lo, step, name):
    v, f, _, _ = marching_cubes(np.pad(field, 1, constant_values=1.0), 0.0); v = (v - 1) * step + lo
    me = bpy.data.meshes.new(name); me.from_pydata(v.tolist(), [], f[:, ::-1].tolist()); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o


def cut(o, planes):
    """planes: (point, direction, near). Faces on the side the direction points to are taken away, and the edge that is left is laid exactly on the plane.
    near = (centre, radius) keeps a cut to one place, such as a cuff."""
    bm = bmesh.new(); bm.from_mesh(o.data)
    for p, d, near in planes:
        p = np.array(p, float); d = np.array(d, float); bm.verts.ensure_lookup_table(); far = lambda c: (np.array(c) - p) @ d > 0 and (near is None or np.linalg.norm(np.array(c) - near[0]) < near[1])
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if far(f.calc_center_median())], context="FACES")
        for v in bm.verts:
            q = np.array(v.co)
            if v.is_boundary and abs((q - p) @ d) < 0.03 and (near is None or np.linalg.norm(q - near[0]) < near[1]): v.co = q - d * ((q - p) @ d)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS"); bm.normal_update(); bm.to_mesh(o.data); bm.free(); return o


def quads(o, faces, voxel=0.011):
    """Even four-sided faces that follow the shape. The voxel pass first clears the slivers, and QuadriFlow refuses edges under a tenth of a millimetre, so it works on a mesh a hundred times as big."""
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o; o.data.remesh_voxel_size = voxel; bpy.ops.object.voxel_remesh()
    v = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get("co", v); o.data.vertices.foreach_set("co", v * 100); o.data.update()
    if "FINISHED" not in bpy.ops.object.quadriflow_remesh(use_mesh_symmetry=False, use_preserve_sharp=False, use_preserve_boundary=False, mode="FACES", target_faces=faces, seed=1): raise RuntimeError("quadriflow")
    v = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get("co", v); o.data.vertices.foreach_set("co", v / 100); o.data.update(); return o
