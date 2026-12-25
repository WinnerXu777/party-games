"""Build the Midnight Manor Opera Stage (戏台) as a realistic Blender 5.2 scene, and render it.

    python build.py --out OUT                                  # build and save OUT/opera_stage.blend
    python build.py --out OUT --render hero,gate               # stills from the named cameras (or 'all')
    python build.py --out OUT --light day --render overview    # same model in morning light
    python build.py --out OUT --pano gate,courtyard            # 360-degree panoramas for the walk-through tour
    python build.py --out OUT --depth all                      # matching 16-bit depth panoramas

Runs with Blender 5.2 as a Python module (pip install "bpy==5.2.*" numpy scipy scikit-image pillow) or inside
Blender: blender -b -P build.py -- --out OUT. Units are metres, +X east, +Y north (the stage), +Z up. The floor
plan is the one of the original build_stage.py, so walk.json and the tour's viewpoints still fit.
"""
import argparse
import json
import math
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy  # noqa: E402

H, WF = 1.02, 0.50                                                 # stage deck and pavilion floor heights
PANO = {  # viewpoints of the tour: x, y, eye height
    "gate": (0, -15.2, 1.65), "courtyard": (0, -3.0, 1.65), "stage": (0, 7.0, H + 1.62), "wing_w": (-5.9, 8.3, 2.12), "wing_e": (5.9, 8.5, 2.12), "bridge": (19.0, 1.8, 1.65), "path": (0, -9.5, 1.65),
    "court_w": (-6.0, -3.0, 1.65), "court_e": (6.0, -3.0, 1.65), "front": (0, 2.4, 1.65), "front_w": (-7.0, 2.4, 1.65), "front_e": (7.0, 2.4, 1.65), "bridge_w": (-19.0, 1.8, 1.65), "n01": (13.5, 1.8, 1.65), "n02": (-13.5, 1.8, 1.65),
    "n03": (-9.0, -8.0, 1.65), "n04": (9.0, -8.0, 1.65), "n05": (-5.0, -10.0, 1.65), "n06": (5.0, -10.0, 1.65), "n07": (-9.0, -1.0, 1.65), "n08": (9.0, -1.0, 1.65), "n09": (9.0, 6.0, 2.12), "n10": (-3.0, -6.0, 1.65),
    "n11": (3.0, -6.0, 1.65), "n12": (-4.0, 4.0, 1.65), "n13": (4.0, 4.0, 1.65), "n14": (-3.0, 10.0, 2.64), "n15": (2.0, 10.0, 2.64), "n16": (-9.0, 8.0, 2.12), "n17": (-9.0, -5.0, 1.65), "n18": (-8.0, 5.0, 1.93), "n19": (9.0, -5.0, 1.65), "n20": (0, -12.4, 1.65)}


def artwork(folder):
    """Paint every texture once; later runs reuse the files."""
    from opera_stage import textures as X
    X.OUT = folder; os.makedirs(folder, exist_ok=True)
    jobs = dict(beam=("beam_painting.png", X.beam_painting), coffer=("coffer.png", X.coffer), plaque=("plaque.png", X.plaque), couplet_r=("couplet_r.png", lambda: X.couplet("戏台小天地", "couplet_r.png")), couplet_l=("couplet_l.png", lambda: X.couplet("天地大戏台", "couplet_l.png")),
        brocade_red=("brocade_red.png", lambda: X.brocade("brocade_red.png", "#8a1610", "#4a0806")), brocade_gold=("brocade_gold.png", lambda: X.brocade("brocade_gold.png", "#b98a3c", "#6b4614")), brocade_blue=("brocade_blue.png", lambda: X.brocade("brocade_blue.png", "#1f3f78", "#0f2247")),
        skirt=("skirt.png", X.table_skirt), rug=("rug.png", X.rug), door_l=("door_l.png", lambda: X.door_curtain("door_l.png", "#1f3f78")), door_r=("door_r.png", lambda: X.door_curtain("door_r.png", "#1f3f78")), sign_l=("sign_l.png", lambda: X.door_sign("出将", "sign_l.png")), sign_r=("sign_r.png", lambda: X.door_sign("入相", "sign_r.png")),
        lantern=("lantern_skin.png", X.lantern_skin), drum=("drum_face.png", X.drum_face), landscape=("landscape.png", X.landscape), chair=("chair_cover.png", X.chair_cover), moon=("moon.png", X.moon), porcelain=("porcelain.png", X.porcelain))
    return {k: (os.path.join(folder, f) if os.path.exists(os.path.join(folder, f)) else make()) for k, (f, make) in jobs.items()}


def build_scene(out, light="night"):
    from opera_stage import architecture, garden, kit, lighting, materials, props
    t = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); art = artwork(os.path.join(out, "textures")); materials.make_all(art); print(f"materials ready {time.time() - t:.0f}s", flush=True)
    architecture.build(H); props.build(H, WF); garden.build(); getattr(lighting, light)(art); lighting.cameras(); lighting.finish(light == "night"); lighting.settings(night_mode=light == "night")
    for m in ("lantern_silk", "lantern_paper", "flame"): kit.MATERIALS[m].cycles.emission_sampling = "NONE"     # their light comes from lamps inside, which is cleaner
    bpy.context.view_layer.layer_collection.children["Templates"].exclude = True
    for me in bpy.data.meshes: me.name = me.name.replace("tpl_", "part_")
    print(f"built in {time.time() - t:.0f}s: {len(bpy.data.objects)} objects, {sum(len(m.polygons) for m in bpy.data.meshes):,} unique faces", flush=True)


def statistics():
    """Faces as rendered, counting every instance."""
    n = 0; k = 0
    for i in bpy.context.evaluated_depsgraph_get().object_instances:
        if i.object.type == "MESH": n += len(i.object.data.polygons); k += 1
    return dict(rendered_faces=n, instances=k, unique_faces=sum(len(m.polygons) for m in bpy.data.meshes), materials=len(bpy.data.materials))


def render(path, after=None):
    t = time.time(); tmp = path[:-4] + ".part.png"; bpy.context.scene.render.filepath = tmp; bpy.ops.render.render(write_still=True); after and after(tmp); os.replace(tmp, path); print(f"rendered {path} in {time.time() - t:.0f}s", flush=True)


def pano_camera(res, pad=0):
    """Equirectangular camera facing north. pad: extra columns past due south on both sides, which join_seam blends together."""
    sc = bpy.context.scene; d = bpy.data.cameras.new("pano"); d.type = "PANO"; d.panorama_type = "EQUIRECTANGULAR"; d.clip_end = 1000; o = bpy.data.objects.new("cam_pano", d); sc.collection.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0); sc.camera = o; d.longitude_max = math.pi * (1 + 2 * pad / res); d.longitude_min = -d.longitude_max; sc.render.resolution_x, sc.render.resolution_y = res + 2 * pad, res // 2; return o


def join_seam(path, pad):
    """Cross-fade the overlapping columns so that bloom and denoising match where the left and right edges meet."""
    import numpy as np
    from PIL import Image
    a = np.asarray(Image.open(path).convert("RGB"), np.float32); w = a.shape[1] - 2 * pad; f = (0.5 + 0.5 * (np.arange(pad) + 0.5) / pad)[None, :, None]; b = a[:, pad:pad + w].copy()
    b[:, :pad] = b[:, :pad] * f + a[:, pad + w:] * (1 - f); b[:, -pad:] = b[:, -pad:] * f[:, ::-1] + a[:, :pad] * (1 - f[:, ::-1])
    Image.fromarray((b + 0.5).astype(np.uint8)).save(path)


def pano_look():
    """Panoramas have no picture edge, so no vignette; a little brighter than the stills because the viewer shows them on phones."""
    sc = bpy.context.scene; sc.view_settings.exposure += 0.45
    for n in sc.compositing_node_group.nodes:
        if n.type == "MATH" and n.operation == "MULTIPLY_ADD": n.inputs[1].default_value, n.inputs[2].default_value = 0.0, 1.0


def depth_mode():
    """Every surface emits log distance from the camera: t = ln(d / 0.25 m) / ln 480. One unfiltered sample is exact."""
    sc = bpy.context.scene; m = bpy.data.materials.new("Depth"); nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new; geo = N("ShaderNodeNewGeometry"); dist = N("ShaderNodeVectorMath"); dist.operation = "DISTANCE"; L(geo.outputs["Position"], dist.inputs[0]); v = dist.outputs["Value"]
    for op, k in (("LOGARITHM", math.e), ("SUBTRACT", math.log(0.25)), ("DIVIDE", math.log(480.0))): q = N("ShaderNodeMath"); q.operation = op; q.inputs[1].default_value = k; L(v, q.inputs[0]); v = q.outputs[0]
    e = N("ShaderNodeEmission"); o = N("ShaderNodeOutputMaterial"); L(v, e.inputs[0]); L(e.outputs[0], o.inputs[0]); w = bpy.data.worlds.new("DepthWorld"); bg = next(x for x in w.node_tree.nodes if x.type == "BACKGROUND"); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1.0; sc.world = w; sc.view_layers[0].material_override = m; sc.compositing_node_group = None
    c = sc.cycles; c.samples = 1; c.use_denoising = False; c.use_adaptive_sampling = False; c.filter_width = 0.01; vs = sc.view_settings; vs.view_transform = "Raw"; vs.look = "None"; vs.exposure = 0.0; sc.render.dither_intensity = 0.0; f = sc.render.image_settings; f.color_mode = "BW"; f.color_depth = "16"
    if "moon" in bpy.data.objects: bpy.data.objects["moon"].hide_render = True
    return dist


def main(argv):
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("--out", required=True); a("--light", default="night", choices=["night", "day"]); a("--render"); a("--pano"); a("--depth"); a("--resume", action="store_true", help="skip panoramas already in OUT"); a("--width", type=int, default=1920); a("--height", type=int, default=1080); a("--samples", type=int, default=160); a("--open", help="render from a saved .blend instead of building"); a("--no-save", action="store_true"); o = ap.parse_args(argv)
    out = os.path.abspath(o.out); os.makedirs(out, exist_ok=True)
    if o.open: bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.open))
    else: build_scene(out, o.light)
    if not o.open and not o.no_save:
        json.dump(statistics(), open(os.path.join(out, "stats.json"), "w"), indent=1); bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, "opera_stage.blend" if o.light == "night" else f"opera_stage_{o.light}.blend"), compress=True); print("saved", flush=True)
    sc = bpy.context.scene; sc.cycles.samples = o.samples; sc.render.resolution_x, sc.render.resolution_y = o.width, o.height; tag = "" if o.light == "night" else "_" + o.light
    if o.render:
        from opera_stage.lighting import CAMERAS
        for c in CAMERAS if o.render == "all" else o.render.split(","): sc.camera = bpy.data.objects["cam_" + c]; render(os.path.join(out, f"{c}{tag}.png"))
    todo = lambda names, kind: [p for p in (PANO if names == "all" else names.split(",")) if not (o.resume and os.path.exists(os.path.join(out, f"{kind}_{p}.png")))]
    if o.pano:
        pad = o.width // 32; cam = pano_camera(o.width, pad); pano_look()
        for p in todo(o.pano, "pano"): cam.location = PANO[p]; render(os.path.join(out, f"pano_{p}.png"), lambda f: join_seam(f, pad))
    if o.depth:
        cam = pano_camera(o.width); d = depth_mode()
        for p in todo(o.depth, "depth"): cam.location = PANO[p]; d.inputs[1].default_value = PANO[p]; render(os.path.join(out, f"depth_{p}.png"))


if __name__ == "__main__": main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
