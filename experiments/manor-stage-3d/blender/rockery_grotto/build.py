"""Build the Midnight Manor Rockery Grotto (假山) as a realistic Blender 5.2 scene, and render it.

    python build.py --out OUT                                                 # build and save OUT/rockery_grotto.blend
    python build.py --open OUT/rockery_grotto.blend --out OUT --render cave,nook
    python build.py --open ... --out OUT --pano all --lamps even --width 3072 --samples 10 --resume

Needs the opera_stage and ancestral_hall packages beside it (mesh kit, shaders, light). Units are metres.
MANOR is where the grotto stands in the Opera Stage's axes: its way in is the east end of the Ancestral Hall's side lane.
"""
import argparse
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy  # noqa: E402
from opera_stage.build import depth_mode, join_seam, pano_camera, pano_look  # noqa: E402  (the same 360-degree camera and depth scale)

MANOR = dict(location=(48.0, 8.5, 0.31), rotation_z_degrees=-90)   # in the Ancestral Hall's own axes: (-6.7, 11.6, -0.14), not turned

E = 1.60
PANO = {  # viewpoints for 360-degree pictures: x, y, eye height
    "door": (0.0, 0.62, E), "court": (0.30, 2.05, E), "mouth": (0.50, 3.75, E), "bend": (0.50, 5.05, E), "fork": (0.0, 6.15, E),
    "right": (1.45, 6.55, E), "right_b": (1.98, 7.60, E), "cave_s": (1.75, 8.75, E), "cave_e": (2.25, 10.35, E), "cave_w": (-0.65, 9.70, E), "cave_n": (0.95, 11.75, E), "shore": (2.55, 11.25, E),
    "slab": (-1.35, 6.35, E), "gallery_a": (-2.55, 6.85, E), "gallery_b": (-3.35, 7.90, E), "cross": (-3.65, 9.00, E), "gallery_c": (-3.55, 10.35, E), "chimes": (-3.10, 11.75, E), "back_a": (-2.15, 12.90, E), "back_b": (-0.80, 13.22, E),
    "nook": (-1.95, 14.55, E), "cleft_a": (-5.00, 8.80, E), "cleft_b": (-6.45, 9.10, E), "gate": (-8.55, 9.00, E + 0.42),
    "peephole": (-3.02, 10.15, 1.46), "mirror": (-1.95, 15.12, 1.46), "boat": (4.45, 11.38, 0.95)}

PARTS = dict(west=("gateWest.left", "gateWest.right", "barWest"), gate=("gateNorth.left", "gateNorth.right", "barNorth"), tunnel=("slab",), box=("makeupBox.lid",))      # --state west=shut,gate=open,tunnel=open,box=shut, or any thing that has two places: brick=open,jar.lid=open
LOOSE = dict(prints="prints", next="stoneNext")                    # short names for --state mask=off,prints=off


def build_scene(out, step):
    from ancestral_hall import furnishings as hall_things
    from opera_stage import kit
    from rockery_grotto import furnishings, grounds, light, surfaces, things
    t = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); surfaces.make_all(surfaces.paint_all(os.path.join(out, "textures"))); print(f"materials {time.time() - t:.0f}s", flush=True)
    grounds.SPOTS[:] = PANO.values(); grounds.build(step, os.path.join(out, "stones.npz")); print(f"rock and garden {time.time() - t:.0f}s", flush=True); furnishings.build(out); print(f"furnishings {time.time() - t:.0f}s", flush=True)
    light.world(); light.moonlight(); light.lamps(hall_things.LIGHTS); light.cameras(); light.finish(); LIST = things.finish(); open(os.path.join(out, "objects.json"), "w").write(things.dump(LIST))
    for m in ("flame", "lantern_paper"): kit.MATERIALS[m].cycles.emission_sampling = "NONE"
    bpy.context.view_layer.layer_collection.children["Templates"].exclude = True; print(f"built in {time.time() - t:.0f}s: {len(bpy.data.objects)} objects, {sum(len(m.polygons) for m in bpy.data.meshes):,} unique faces", flush=True)


def set_state(spec):
    """Fixed states for the game, e.g. 'west=shut,gate=open,tunnel=open,mask=off,jar=broken,brick=open'. Names as in objects.json, without 'grotto.'."""
    O = bpy.data.objects
    def show(o, on):
        o.hide_render = not on
        for c in o.children: "state" in c and on or show(c, on)                # the pieces of a broken thing stay hidden
    for item in filter(None, spec.split(",")):
        what, how = item.split("="); names = PARTS.get(what) or (LOOSE.get(what, what),)
        for n in names:
            o = O["grotto." + n]; pieces = [q for q in O if q.name.startswith(f"grotto.{n}.piece")]
            if how in ("on", "off"): show(o, how == "on")
            elif how in ("whole", "broken"): show(O[o.get("breaks", o.name)], how == "whole"); [setattr(q, "hide_render", how == "whole") for q in pieces]
            else: q = list(o["pose_" + how]); o.location, o.rotation_euler = q[:3], q[3:]


def main(argv):
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("--out", required=True); a("--open"); a("--step", type=float, default=0.05, help="grain of the volume the stones are stacked against, in metres"); a("--render", default=""); a("--pano", default="", help="360-degree pictures from PANO, or all"); a("--depth", default="", help="matching 16-bit depth"); a("--resume", action="store_true"); a("--lamps", default="on", choices=["on", "off", "even"], help="off: hand lantern and faint moon; even: flat neutral light for a game that lights the picture itself"); a("--width", type=int, default=1920); a("--height", type=int, default=1080); a("--samples", type=int, default=160); a("--no-save", action="store_true"); a("--state", default=""); a("--hide", default="", help="collections or objects to leave out, e.g. 'Only tonight,River lamps'"); a("--exposure", type=float); a("--tag", default=""); o = ap.parse_args(argv)
    out = os.path.abspath(o.out); os.makedirs(out, exist_ok=True)
    if o.open: bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.open))
    else: build_scene(out, o.step)
    if not o.open and not o.no_save: bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, "rockery_grotto.blend"), compress=True); print("saved", flush=True)
    if not (o.render or o.pano or o.depth): return
    from ancestral_hall.build import lamps_off
    from mathutils import Vector
    from rockery_grotto import light
    sc = bpy.context.scene; sc.cycles.samples = o.samples; sc.render.resolution_x, sc.render.resolution_y = o.width, o.height; set_state(o.state)
    for n in filter(None, o.hide.split(",")): (bpy.data.collections.get(n) or bpy.data.objects[n]).hide_render = True
    if o.exposure is not None: sc.view_settings.exposure = o.exposure
    if o.lamps == "off": lamps_off()
    if o.lamps == "even": light.even()
    def shoot(path, after=None): t = time.time(); part = path[:-4] + ".part.png"; sc.render.filepath = part; bpy.ops.render.render(write_still=True); after and after(part); os.replace(part, path); print(f"rendered {path} in {time.time() - t:.0f}s", flush=True)
    for c in light.CAMERAS if o.render == "all" else filter(None, o.render.split(",")):
        cam = sc.camera = bpy.data.objects["cam_" + c]
        if o.lamps == "off": bpy.data.objects["hand_lantern"].location = cam.location + cam.rotation_euler.to_matrix() @ Vector((0.42, -0.48, -0.55))
        shoot(os.path.join(out, f"{c}{dict(on='', off='_lantern', even='_even')[o.lamps]}{o.tag}.png"))
    spots = lambda names, kind: [(p, q) for p in (PANO if names == "all" else filter(None, names.split(","))) for q in [os.path.join(out, f"{kind}_{p}{o.tag}.png")] if not (o.resume and os.path.exists(q))]
    if o.pano:
        pad = o.width // 32; cam = pano_camera(o.width, pad)
        if o.lamps != "even": pano_look()
        for p, path in spots(o.pano, dict(on="pano", off="lantern", even="even")[o.lamps]):
            cam.location = PANO[p]
            if o.lamps == "off": bpy.data.objects["hand_lantern"].location = cam.location + Vector((0.42, 0.10, -0.50))
            shoot(path, lambda f: join_seam(f, pad))
    if o.depth:
        cam = pano_camera(o.width); d = depth_mode()
        for p, path in spots(o.depth, "depth"): cam.location = PANO[p]; d.inputs[1].default_value = PANO[p]; shoot(path)


if __name__ == "__main__": main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
