"""Draping: a body that moves (plain arrays, one set of positions per frame) and clothes that fall over it (Blender's cloth simulation)."""
import bpy
import numpy as np


def mesh(name, v, f, mat=None):
    me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(v).tolist(), [], [list(map(int, q)) for q in f]); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = True
    if mat: me.materials.append(mat)
    return o


def put(o, v): o.data.vertices.foreach_set("co", np.asarray(v, np.float32).ravel()); o.data.update()


def solid(o, outer=0.006, friction=8.0):
    o.modifiers.new("Collision", "COLLISION"); c = o.collision; c.thickness_outer = outer; c.thickness_inner = 0.05; c.cloth_friction = friction; c.damping = 0.6; return o


def group(o, name, w):
    g = o.vertex_groups.new(name=name)
    for i, k in enumerate(w):
        if k > 0: g.add([i], float(k), "REPLACE")
    return g


def cloth(o, mass=0.25, stretch=20.0, bend=0.4, damp=8.0, air=1.2, pin=None, tight=None, tighter=0.0, gap=0.006, own=0.0, alone=None, quality=8, fast=1.0):
    """tight, tighter: a vertex group that pulls together, such as the waist under a sash. own: thickness for colliding with itself (0: off); alone: weights of the parts that need not."""
    m = o.modifiers.new("Cloth", "CLOTH"); s = m.settings; s.quality = quality; s.mass = mass; s.air_damping = air; s.time_scale = fast
    s.tension_stiffness = s.compression_stiffness = stretch; s.shear_stiffness = stretch * 0.4; s.bending_stiffness = bend; s.tension_damping = s.compression_damping = s.shear_damping = damp; s.bending_damping = 0.5
    if pin is not None: group(o, "pin", pin); s.vertex_group_mass = "pin"; s.pin_stiffness = 1.0
    if tight is not None: group(o, "tight", tight); s.vertex_group_shrink = "tight"; s.shrink_min = 0.0; s.shrink_max = tighter
    c = m.collision_settings; c.use_collision = True; c.distance_min = gap; c.collision_quality = 3; c.use_self_collision = own > 0; c.self_distance_min = max(own, 0.001)
    if alone is not None and own > 0: group(o, "alone", alone); c.vertex_group_self_collisions = "alone"
    m.point_cache.frame_start = 1; m.point_cache.frame_end = 5000; return m


def now(o):
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); v = np.empty(len(e.data.vertices) * 3, np.float32); e.data.vertices.foreach_get("co", v); return v.reshape(-1, 3).copy()


def run(frames, move, clothes, keep, say=60):
    """move(frame) puts the bodies in place. keep: frames to remember. Returns {frame: [positions of each cloth]}"""
    sc = bpy.context.scene; out = {}; sc.frame_start = 1; sc.frame_end = frames
    for f in range(1, frames + 1):
        move(f); sc.frame_set(f)
        if f in keep: out[f] = [now(o) for o in clothes]
        if f % say == 0: print("frame", f, "lowest", [round(float(now(o)[:, 2].min()), 3) for o in clothes], flush=True)
    return out


def lead(o, weights, moves):
    """Lets the pinned places of a cloth follow the body. weights: {bone: weight per vertex}, moves: {bone: [4x4 matrix per frame]}, both from the pose the cloth was cut in.
    (Changing the cloth's own mesh during the simulation would start it again, so an armature does it.)"""
    from mathutils import Matrix
    a = bpy.data.objects.new("lead", bpy.data.armatures.new("lead")); bpy.context.scene.collection.objects.link(a); bpy.context.view_layer.objects.active = a; bpy.ops.object.mode_set(mode="EDIT")
    for b in weights: e = a.data.edit_bones.new(b); e.head = (0, 0, 0); e.tail = (0, 0, 1)
    bpy.ops.object.mode_set(mode="OBJECT"); m = o.modifiers.new("lead", "ARMATURE"); m.object = a
    for b, w in weights.items():
        group(o, b, w); p = a.pose.bones[b]; p.rotation_mode = "QUATERNION"; r = p.bone.matrix_local; q0 = None
        for f, M in enumerate(moves[b], 1):
            p.matrix_basis = r.inverted() @ Matrix(M.tolist()) @ r
            if q0 is not None and q0.dot(p.rotation_quaternion) < 0: p.rotation_quaternion.negate()
            q0 = p.rotation_quaternion.copy(); p.keyframe_insert("location", frame=f); p.keyframe_insert("rotation_quaternion", frame=f)
