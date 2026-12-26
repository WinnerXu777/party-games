"""Everything beyond the room itself (far hall, trees, ponds, sky) as one picture all the way round, for the live version.

    python backdrop.py SCENE.blend OUT --near NAMES.json --set moon --width 4096 --samples 64
"""
import bpy, sys, os, re, json, argparse, time
ap = argparse.ArgumentParser(); a = ap.add_argument; a("blend"); a("out"); a("--near", required=True); a("--set", default="moon"); a("--width", type=int, default=4096); a("--samples", type=int, default=64); a("--at", type=float, nargs=3, default=(0, -3, 1.65)); o = ap.parse_args()
t0 = time.time(); bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); sc = bpy.context.scene; near = json.load(open(o.near)); hidden = 0
for ob in bpy.data.objects:
    if ob.type == "LIGHT": ob.hide_render = o.set == "moon" and ob.name not in ("moonlight", "sky_key"); continue
    if any(re.fullmatch(p, ob.name) for p in near): ob.visible_camera = False; hidden += 1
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
