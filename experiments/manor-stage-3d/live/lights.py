"""List the lights of a Blender scene for bake.py.   python lights.py SCENE.blend lights.json   (intensity: radiance of a white surface facing the light, times distance squared)"""
import bpy, json, math, re, sys
bpy.ops.wm.open_mainfile(filepath=sys.argv[-2]); out = []; r3 = lambda v: [round(float(x), 4) for x in v]
for o in bpy.data.objects:
    if o.type != "LIGHT" or o.hide_render: continue
    l = o.data; M = o.matrix_world; d = dict(name=o.name, pos=r3(M.translation), color=r3(l.color)); axis = -M.col[2].to_3d().normalized()
    if l.type == "POINT": d.update(kind="point", radius=round(l.shadow_soft_size, 4), power=l.energy / (4 * math.pi ** 2))
    elif l.type == "AREA": sx, sy = l.size, l.size_y if l.shape in ("RECTANGLE", "ELLIPSE") else l.size; d.update(kind="area", dir=r3(axis), u=r3(M.col[0].to_3d() * sx / 2), v=r3(M.col[1].to_3d() * sy / 2), power=l.energy / math.pi ** 2)
    elif l.type == "SUN": d.update(kind="sun", dir=r3(axis), power=l.energy / math.pi)
    else: continue
    out.append(d)
json.dump(out, open(sys.argv[-1], "w"), indent=0); print(len(out), "lights")
