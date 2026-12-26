"""Trees for the live version: each one is a flat picture that turns towards the visitor, rendered in its own place and light.

    python trees.py SCENE.blend OUT --walk ../walk.json [--set lamps] [--samples 48] [--only maple]

Takes every tree (an instanced collection) that stands inside the garden walls. OUT gets one EXR per tree and trees.json: where it stands, how big its picture is, and from where it was taken.
treepic.py packs them into one picture for the phone. Close by, a flat tree is no good: keep a few metres between it and wherever a visitor can stand.
"""
import bpy, sys, os, re, json, math, argparse, time
from mathutils import Vector
ap = argparse.ArgumentParser(); a = ap.add_argument; a("blend"); a("out"); a("--walk", required=True); a("--set", default="lamps"); a("--samples", type=int, default=48); a("--only", default="."); a("--inside", type=float, nargs=4, default=(-28, -24, 28, 21)); o = ap.parse_args()
bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); sc = bpy.context.scene; os.makedirs(o.out, exist_ok=True); W = json.load(open(o.walk))["walkable"]; SPOTS = [(0, -3), (0, -14), (19, 1.8), (-19, 1.8), (13, 1.8), (-13, 1.8)]
trees = [e for e in bpy.data.objects if e.type == "EMPTY" and e.instance_collection and re.match(r"^(pine_|willow|maple|bamboo_|camellia)", e.name)]
inside = [e for e in trees if o.inside[0] < e.location.x < o.inside[2] and o.inside[1] < e.location.y < o.inside[3] and re.match(o.only, e.name)]
for b in bpy.data.objects:                                                      # only the tree itself is in the picture; everything else still throws light and shade on it
    if b.type == "LIGHT" or b.type != "EMPTY" and not (b.name.startswith("tpl_") or any(b.name in e.instance_collection.all_objects for e in trees)): b.visible_camera = False      # a template counts together with whatever scatters it
    if o.set == "moon" and b.type == "LIGHT": b.hide_render = b.name not in ("moonlight", "sky_key")
if o.set == "moon":                                                             # by night no lantern burns: their paper must not light the leaves either (as in backdrop.py)
    for m in bpy.data.materials:
        for n in m.node_tree.nodes if m.node_tree and m.name != "moon_surface" else []:
            s = {"EMISSION": "Strength", "BSDF_PRINCIPLED": "Emission Strength"}.get(n.type)
            if s: [m.node_tree.links.remove(l) for l in list(n.inputs[s].links)]; n.inputs[s].default_value = 0.0
def reach(e):
    lo, hi = Vector((1e9,) * 3), Vector((-1e9,) * 3); dg = bpy.context.evaluated_depsgraph_get()
    for i in dg.object_instances:
        if i.is_instance and i.parent and i.parent.original == e and i.object.type == "MESH":
            for c in i.object.bound_box: p = i.matrix_world @ Vector(c); lo = Vector(map(min, lo, p)); hi = Vector(map(max, hi, p))
    return lo, hi
cam = bpy.data.cameras.new("flat"); cam.type = "ORTHO"; co = bpy.data.objects.new("flat", cam); sc.collection.objects.link(co); sc.camera = co
r = sc.render; r.engine = "CYCLES"; r.film_transparent = True; r.resolution_percentage = 100; r.use_persistent_data = True; k = sc.cycles; k.device = "CPU"; k.samples = o.samples; k.use_adaptive_sampling = True; k.adaptive_threshold = 0.03; k.use_denoising = True; k.denoiser = "OPENIMAGEDENOISE"; k.max_bounces = 3; k.transparent_max_bounces = 16; r.use_compositing = False
if hasattr(r.image_settings, "media_type"): r.image_settings.media_type = "IMAGE"
r.image_settings.file_format = "OPEN_EXR"; r.image_settings.color_mode = "RGBA"; r.image_settings.color_depth = "16"; t0 = time.time(); out = []
gap = lambda x, y: min(math.hypot(max(w[0] - x, 0, x - w[2]), max(w[1] - y, 0, y - w[3])) for w in W)
for e in trees: e.hide_render = True
for e in inside:
    x, y = e.location.x, e.location.y; lo, hi = reach(e); s = min(SPOTS, key=lambda q: math.hypot(q[0] - x, q[1] - y)); d = Vector((x - s[0], y - s[1], 0)).normalized(); side = Vector((d.y, -d.x, 0)); half = 0
    for cx in (lo.x, hi.x):
        for cy in (lo.y, hi.y): half = max(half, abs((Vector((cx, cy, 0)) - Vector((x, y, 0))).dot(side)))
    far = max(gap(x, y), 1.5); tall = hi.z - lo.z; per = min(max(620 / far, 24), 118)      # so many pixels a metre: about one for one on a phone from the closest spot
    w, h = (max(16, int(math.ceil(v * per / 4)) * 4) for v in (2 * half, tall)); r.resolution_x, r.resolution_y = w, h; cam.ortho_scale = max(2 * half, tall); cam.clip_start = 0.1; cam.clip_end = 40
    co.location = Vector((x, y, (lo.z + hi.z) / 2)) - d * 20; co.rotation_euler = (math.pi / 2, 0, math.atan2(-d.x, d.y)); e.hide_render = False; r.filepath = os.path.abspath(os.path.join(o.out, e.name)); bpy.ops.render.render(write_still=True); e.hide_render = True
    out.append(dict(name=e.name, at=[round(x, 3), round(y, 3)], z=[round(lo.z, 3), round(hi.z, 3)], half=round(half, 3), px=[w, h], gap=round(far, 2))); print(e.name, w, h, f"{far:.1f} m away", f"{time.time() - t0:.0f}s", flush=True)
json.dump(out, open(os.path.join(o.out, "trees.json"), "w"), indent=0)
