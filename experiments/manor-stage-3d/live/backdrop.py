"""Everything beyond the room itself (far hall, trees, ponds, sky) as one picture all the way round, for the live version.

    python backdrop.py SCENE.blend OUT --near NAMES.json --set moon --width 4096 --samples 64
"""
import bpy, sys, os, re, json, argparse, time
ap = argparse.ArgumentParser(); a = ap.add_argument; a("blend"); a("out"); a("--near", help="names of what is not in the picture"); a("--only", help="or: the pattern of what is"); a("--halo", type=float, nargs=3, metavar=("FROM", "POWER", "HOW_MUCH"), help="a softer glow round the moon, for example 0.1 3.5 0.45"); a("--set", default="moon"); a("--hills", action="store_true", help="wooded hills all round, 170 m away, so that no gap between two walls shows the edge of the world"); a("--width", type=int, default=4096); a("--samples", type=int, default=64); a("--at", type=float, nargs=3, default=(0, -3, 1.65)); a("--inside", type=float, nargs=4, help="x0 y0 x1 y1: trees that stand in this box are left out too (trees.py makes them)"); o = ap.parse_args()
t0 = time.time(); bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); sc = bpy.context.scene; near = json.load(open(o.near)) if o.near else [f"(?!({o.only})$).*"]; hidden = 0
for ob in bpy.data.objects:
    if ob.type == "LIGHT": ob.hide_render = o.set == "moon" and ob.name not in ("moonlight", "sky_key"); continue
    if any(re.fullmatch(p, ob.name) for p in near) or o.inside and ob.type == "EMPTY" and ob.instance_collection and o.inside[0] < ob.location.x < o.inside[2] and o.inside[1] < ob.location.y < o.inside[3]: ob.visible_camera = False; hidden += 1
if o.hills:
    import math, random; from mathutils import noise, Vector
    n, R, v, f = 1440, 170, [], []
    for i in range(n):
        a = i / n * 2 * math.pi; d = Vector((math.cos(a), math.sin(a), 0)); h = 9 + 7 * noise.noise(d * 2.3) + 3.5 * noise.noise(d * 7 + Vector((4, 0, 0))) + 1.6 * abs(noise.noise(d * 60)) + 0.9 * noise.noise(d * 170); v += [(d.x * R, d.y * R, -14), (d.x * R, d.y * R, max(h, 3))]; j = (i + 1) % n; f.append((2 * i, 2 * j, 2 * j + 1, 2 * i + 1))
    me = bpy.data.meshes.new("hills"); me.from_pydata(v, [], f); hill = bpy.data.objects.new("hills", me); sc.collection.objects.link(hill); m = bpy.data.materials.new("hills"); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); e = t.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (0.0105, 0.0150, 0.0270, 1); q = t.nodes.new("ShaderNodeOutputMaterial"); t.links.new(e.outputs[0], q.inputs[0]); me.materials.append(m); hill.visible_shadow = hill.visible_diffuse = hill.visible_glossy = False
if o.halo:
    p = next(n for n in sc.world.node_tree.nodes if n.type == "MATH" and n.operation == "POWER" and abs(n.inputs[1].default_value - 5) < 1e-3); p.inputs[1].default_value = o.halo[1]; p.inputs[0].links[0].from_node.inputs["From Min"].default_value = o.halo[0]; m = p.outputs[0].links[0].to_node; next(i for i in m.inputs if not i.is_linked and i.enabled).default_value = o.halo[2]
if o.set == "moon":
    for m in bpy.data.materials:
        if not m.node_tree or m.name == "moon_surface": continue
        for n in m.node_tree.nodes:
            s = {"EMISSION": "Strength", "BSDF_PRINCIPLED": "Emission Strength"}.get(n.type)
            if s: [m.node_tree.links.remove(l) for l in list(n.inputs[s].links)]; n.inputs[s].default_value = 0.0
cam = bpy.data.cameras.new("pano"); cam.type = "PANO"; cam.panorama_type = "EQUIRECTANGULAR"; cam.clip_start = 0.05; cam.clip_end = 2000; c = bpy.data.objects.new("pano", cam); sc.collection.objects.link(c); c.location = o.at; c.rotation_euler = (1.5707963, 0, 0); sc.camera = c
r = sc.render; r.engine = "CYCLES"; r.resolution_x, r.resolution_y, r.resolution_percentage = o.width, o.width // 2, 100; k = sc.cycles; k.device = "CPU"; k.samples = o.samples; k.use_adaptive_sampling = True; k.adaptive_threshold = 0.03; k.use_denoising = True; k.denoiser = "OPENIMAGEDENOISE"; k.max_bounces = 4
bpy.context.view_layer.use_pass_z = True; sc.use_nodes = False; r.use_compositing = False; r.image_settings.media_type = "MULTI_LAYER_IMAGE" if hasattr(r.image_settings, "media_type") else None; r.image_settings.file_format = "OPEN_EXR_MULTILAYER"; r.image_settings.color_depth = "32"; r.filepath = os.path.abspath(o.out); r.use_border = False
print("hidden from the camera:", hidden, flush=True); bpy.ops.render.render(write_still=True); print(f"backdrop done in {time.time() - t0:.0f}s")
