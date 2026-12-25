"""Build the Midnight Manor Ancestral Hall (祠堂) as a realistic Blender 5.2 scene, and render it.

    python build.py --out OUT                                       # build and save OUT/ancestral_hall.blend
    python build.py --out OUT --render enter,altar                  # stills from the named cameras (or 'all')
    python build.py --open OUT/ancestral_hall.blend --out OUT --render enter --lamps off    # every flame out: hand lantern and moon only

Needs the opera_stage package beside it (shared mesh kit and shaders). Units are metres.
MANOR is where the hall stands in the Opera Stage's axes: across the east bridge, front doors facing west.
"""
import argparse
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy  # noqa: E402
from opera_stage.build import depth_mode, join_seam, pano_camera, pano_look  # noqa: E402  (the same 360-degree camera and depth scale)

MANOR = dict(location=(36.4, 1.8, 0.45), rotation_z_degrees=-90)   # the hall's origin in the Opera Stage scene; the moon gate then fills the garden wall at x = 30

PANO = {  # viewpoints for 360-degree pictures: x, y, eye height. The four corners are where players stand; censer, coffin and coffin_in are close-ups
    "gate": (0, -4.9, 1.15), "court": (0, -2.7, 1.15), "porch": (0, 0.35, 1.60), "door": (0, 2.75, 1.60), "centre": (0, 4.15, 1.60),
    "corner_fl": (-4.7, 2.6, 1.60), "corner_fr": (4.9, 2.6, 1.60), "corner_bl": (-4.55, 8.7, 1.60), "corner_br": (4.68, 8.7, 1.60),
    "left": (-4.7, 4.9, 1.60), "left_b": (-4.6, 6.9, 1.60), "right": (4.9, 5.0, 1.60), "right_b": (4.85, 7.0, 1.60), "passage": (0, 8.7, 1.60),
    "register": (-3.9, 3.05, 1.60), "mid_e": (1.95, 3.40, 1.60), "altar_w": (-1.12, 5.10, 1.60), "altar_e": (1.12, 5.10, 1.60),
    "censer": (0, 5.36, 1.95), "coffin": (2.95, 3.55, 1.66), "coffin_in": (3.85, 4.00, 0.70),
    "passage_w": (-1.05, 8.78, 1.60), "passage_e": (1.05, 8.78, 1.60), "drawer": (1.35, 4.72, 0.80), "peephole": (0.29, 7.63, 2.19)}


def materials(out):
    """An empty scene with every picture, material and carving of the hall. Returns the pictures by name."""
    from ancestral_hall import artwork, hall, papercraft, portraits, surfaces, touch
    bpy.ops.wm.read_factory_settings(use_empty=True); tex = os.path.join(out, "textures"); art = artwork.paint_all(tex) | portraits.paint(tex) | dict(altar_cloth=touch.altar_cloth_art(os.path.join(tex, "altar_cloth.png"))); surfaces.make_all(art); papercraft.materials(tex); hall.REL.update(artwork.reliefs()); return art

def build_scene(out):
    from ancestral_hall import furnishings, hall, light, objects, surfaces
    from opera_stage import kit
    t = time.time(); tex = os.path.join(out, "textures"); art = materials(out); print(f"artwork and materials {time.time() - t:.0f}s", flush=True)
    hall.build(art); print(f"hall {time.time() - t:.0f}s", flush=True); furnishings.build(out); print(f"furnishings {time.time() - t:.0f}s", flush=True); surfaces.settle_dust(tex); print(f"wear {time.time() - t:.0f}s", flush=True)
    light.world(); light.moonlight(); light.lamps(furnishings.LIGHTS); light.cameras(); light.haze(); light.finish(); objects.install()
    kit.MATERIALS["flame"].cycles.emission_sampling = "NONE"; bpy.context.view_layer.layer_collection.children["Templates"].exclude = True
    print(f"built in {time.time() - t:.0f}s: {len(bpy.data.objects)} objects, {sum(len(m.polygons) for m in bpy.data.meshes):,} unique faces", flush=True)


GROUPS = dict(doors=("door3", "door4"), side=("sideDoor",), drawer=("shrineDrawer",), passage=("passageDoor3", "passageDoor4"), cloth=("redCloth",), lamp=("passageLamp",))     # short names for --state
WORDS = dict(on="shut", off="open")

def solid(without):
    """Everything that can hide something, as one search tree: all single objects except the named ones. Tiles, leaves and other scattered copies are left out."""
    from mathutils.bvhtree import BVHTree
    import numpy as np
    dg = bpy.context.evaluated_depsgraph_get(); V, F, n = [], [], 0
    for i in dg.object_instances:
        o = i.object
        if i.is_instance or o.type != "MESH" or o.hide_render or o.name in without or o.name == "haze": continue
        m = o.data; m.calc_loop_triangles(); v = np.empty(len(m.vertices) * 3, np.float32); m.vertices.foreach_get("co", v); f = np.empty(len(m.loop_triangles) * 3, np.int32); m.loop_triangles.foreach_get("vertices", f)
        M = np.array(i.matrix_world); V.append(v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]); F.append(f.reshape(-1, 3) + n); n += len(m.vertices)
    return BVHTree.FromPolygons(np.vstack(V).tolist(), np.vstack(F).tolist(), all_triangles=True)

def changed_region(spot, change, was, tree):
    """Part of a 360-degree picture that differs once `change` is made to the state `was`: (left, right, bottom, top) as fractions, or None if this spot cannot see it.
    Tests points of the moving objects in both positions against `tree`, then adds a margin for their shadows. left > right means that the part crosses the back seam."""
    from mathutils import Vector
    import numpy as np
    what = change.split("=")[0]; eye = Vector(spot); hits = []
    for spec in (was, change):
        set_state(spec); bpy.context.view_layer.update()
        for n in moving(what):
            o = bpy.data.objects[n]
            if o.hide_render: continue
            v = o.data.vertices
            for i in range(0, len(v), max(1, len(v) // 1500)):
                d = o.matrix_world @ v[i].co - eye; far = d.length
                if tree.ray_cast(eye, d / far, far - 0.02)[0] is None: hits.append((np.arctan2(d.x, d.y), np.arcsin(d.z / far), 0.06 + (0.9 if what == "doors" else 0.45) / max(far, 0.45)))
    if len(hits) < 8: return None
    lon, lat, m = np.array(hits).T; m = min(m.max(), 0.7); q = np.sort(lon); gap = np.diff(np.r_[q, q[0] + 2 * np.pi]); k = int(gap.argmax()); wide = 2 * np.pi - gap[k] + 2 * m / max(np.cos(np.abs(lat).max()), 0.3)
    mid = q[(k + 1) % len(q)] + (2 * np.pi - gap[k]) / 2; lo, hi = max(0.0, 0.5 + (lat.min() - m) / np.pi), min(1.0, 0.5 + (lat.max() + m) / np.pi)
    return (0.0, 1.0, lo, hi) if wide > 5.6 else ((0.5 + (mid - wide / 2) / (2 * np.pi)) % 1.0, (0.5 + (mid + wide / 2) / (2 * np.pi)) % 1.0, lo, hi)

def members(what): return GROUPS.get(what) or ((what.removeprefix("hall."),) if what != "all" else tuple(json.loads(bpy.context.scene["things"])))

def moving(what): return [o.name for m in members(what) for o in bpy.data.objects if o.get("thing") == m and o.type == "MESH" and (o.get("shown") or any(k.startswith("pose_") for k in o.keys()))]

def set_state(spec):
    """Put things in fixed states, e.g. 'coffin=shut,doors=shut,vaseW=broken,oilLamp2=out,chair=1'. Names are those in objects.json, or one of GROUPS."""
    from ancestral_hall import objects
    for item in filter(None, spec.split(",")):
        what, how = item.split("=")
        if what in ("cloth", "lamp") and how in WORDS: how = WORDS[how] if what == "cloth" else dict(on="lit", off="out")[how]
        for m in members(what): objects.show(m, how)

def lamps_off(moon=0.4, watts=150):
    """The state the game needs: no lamp or candle burns, the moon is faint, the player's own light is just right of the camera at hand height."""
    from ancestral_hall import light
    for n in ("Lamps", "Candles"): bpy.data.collections[n].hide_render = True
    for o in bpy.data.collections["Moonlight"].objects: o.data.energy *= moon
    bg = next(x for x in bpy.context.scene.world.node_tree.nodes if x.type == "BACKGROUND"); bg.inputs[1].default_value *= moon; light.hand_lantern((0, 0, 0), watts)


def main(argv):
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("--out", required=True); a("--open"); a("--render", default=""); a("--pano", default="", help="360-degree pictures from PANO, or all"); a("--depth", default="", help="matching 16-bit depth"); a("--change", default="", help="second state, e.g. coffin=open: only the changed part is rendered, over the first pictures in OUT"); a("--spots", default="all", help="where to look for --change"); a("--resume", action="store_true"); a("--lamps", default="on", choices=["on", "off", "even"], help="off: hand lantern and faint moon; even: flat neutral light for a game that lights the picture itself"); a("--width", type=int, default=1920); a("--height", type=int, default=1080); a("--samples", type=int, default=160); a("--no-save", action="store_true"); a("--state", default=""); a("--hide", default="", help="collections or objects to leave out, e.g. 'Coffin,Paper attendants,Litter,tablet_3_04'"); a("--haze", action="store_true", help="add incense haze; slow and needs many samples"); a("--exposure", type=float); a("--tag", default=""); a("--live", action="store_true", help="carvings on picture sheets, for the version drawn live (see live/README.md)"); o = ap.parse_args(argv)
    out = os.path.abspath(o.out); os.makedirs(out, exist_ok=True)
    if o.open: bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.open))
    else:
        from ancestral_hall import hall
        hall.LIVE = o.live; build_scene(out)
    if not o.open:
        from ancestral_hall import objects
        doc = objects.export(os.path.join(out, "objects.json"), MANOR); print(f"objects.json: {len(doc['objects'])} things, {sum(len(x['parts']) for x in doc['objects'])} parts", flush=True)
    if not o.open and not o.no_save: bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, "ancestral_hall.blend"), compress=True); print("saved", flush=True)
    if not (o.render or o.pano or o.depth or o.change): return
    from ancestral_hall.light import CAMERAS
    from mathutils import Vector
    sc = bpy.context.scene; sc.cycles.samples = o.samples; sc.render.resolution_x, sc.render.resolution_y = o.width, o.height
    set_state(o.state)
    for n in filter(None, o.hide.split(",")): (bpy.data.collections.get(n) or bpy.data.objects[n]).hide_render = True
    bpy.data.collections["Haze"].hide_render = not o.haze
    if o.exposure is not None: sc.view_settings.exposure = o.exposure
    if o.lamps == "off": lamps_off()
    if o.lamps == "even":
        from ancestral_hall import light
        light.even()
    for c in CAMERAS if o.render == "all" else filter(None, o.render.split(",")):
        t = time.time(); cam = sc.camera = bpy.data.objects["cam_" + c]
        if o.lamps == "off": bpy.data.objects["hand_lantern"].location = cam.location + cam.rotation_euler.to_matrix() @ Vector((0.42, -0.48, -0.55))
        if o.lamps == "even": light.even_inside(c == "coffin_inside")
        path = os.path.join(out, f"{c}{dict(on='', off='_lantern', even='_even')[o.lamps]}{o.tag}.png"); sc.render.filepath = path; bpy.ops.render.render(write_still=True); print(f"rendered {path} in {time.time() - t:.0f}s", flush=True)
    spots = lambda names, kind: [(p, q) for p in (PANO if names == "all" else filter(None, names.split(","))) for q in [os.path.join(out, f"{kind}_{p}{o.tag}.png")] if not (o.resume and os.path.exists(q))]
    def shoot(path, after=None): t = time.time(); part = path[:-4] + ".part.png"; sc.render.filepath = part; bpy.ops.render.render(write_still=True); after and after(part); os.replace(part, path); print(f"rendered {path} in {time.time() - t:.0f}s", flush=True)
    if o.pano:
        pad = o.width // 32; cam = pano_camera(o.width, pad); cam.data.clip_start = 0.02
        if o.lamps != "even": pano_look()
        for p, path in spots(o.pano, dict(on="pano", off="lantern", even="even")[o.lamps]):
            cam.location = PANO[p]
            if o.lamps == "even": light.even_inside(p == "coffin_in")
            if o.lamps == "off": bpy.data.objects["hand_lantern"].location = cam.location + Vector((0.42, 0.10, -0.50))
            shoot(path, lambda f: join_seam(f, pad))
    if o.change:                                                    # second states: render the part that changes over the finished first picture
        import numpy as np
        from PIL import Image
        cam = pano_camera(o.width, 0); cam.data.clip_start = 0.02; kind = dict(on="pano", even="even")[o.lamps]; name = "_" + o.change.replace("=", "_"); r = sc.render; r.use_border = True; r.use_crop_to_border = False; W, H = o.width, o.width // 2
        if o.lamps != "even": pano_look()
        tree = solid(moving(o.change.split("=")[0]))
        for p in PANO if o.spots == "all" else o.spots.split(","):
            path = os.path.join(out, f"{kind}_{p}{name}.png"); first = os.path.join(out, f"{kind}_{p}.png")
            if o.resume and os.path.exists(path): continue
            box = changed_region(PANO[p], o.change, o.state, tree)
            if not box: print(f"{p} does not see {o.change}", flush=True); continue
            cam.location = PANO[p]; pic = np.asarray(Image.open(first).convert("RGB"), np.float32).copy(); t = time.time(); f = W // 128
            if o.lamps == "even": light.even_inside(p == "coffin_in")
            turn = 0.0 if box[0] < box[1] else 0.5; a, b = (box[0] + turn) % 1.0, (box[1] + turn) % 1.0 or 1.0; cam.rotation_euler[2] = -2 * np.pi * turn          # a part across the seam: turn the camera round
            r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = a, b, box[2], box[3]; part = path[:-4] + ".part.png"; r.filepath = part; bpy.ops.render.render(write_still=True)
            new = np.asarray(Image.open(part).convert("RGB"), np.float32); x = (np.arange(W) + 0.5) / W; y = 1 - (np.arange(H) + 0.5) / H
            soft = lambda q, lo, hi, n: np.clip(np.minimum((q - lo) * n / f if lo > 0 else 1.0, (hi - q) * n / f if hi < 1 else 1.0), 0, 1); k = (soft(y, box[2], box[3], H)[:, None] * soft(x, a, b, W)[None])[..., None]
            if turn: new, k = np.roll(new, -W // 2, 1), np.roll(k, -W // 2, 1)
            os.remove(part); Image.fromarray((pic * (1 - k) + new * k + 0.5).astype(np.uint8)).save(path); print(f"rendered {path} in {time.time() - t:.0f}s, {100 * (b - a) * (box[3] - box[2]):.0f}% of the picture", flush=True)
        r.use_border = False; set_state(o.change)
        if not o.depth: return
        o.tag, o.depth = name, ",".join(p for p in PANO if os.path.exists(os.path.join(out, f"{kind}_{p}{name}.png")))
    if o.depth:
        cam = pano_camera(o.width); cam.data.clip_start = 0.02; d = depth_mode()
        for p, path in spots(o.depth, "depth"): cam.location = PANO[p]; d.inputs[1].default_value = PANO[p]; shoot(path)


if __name__ == "__main__": main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
