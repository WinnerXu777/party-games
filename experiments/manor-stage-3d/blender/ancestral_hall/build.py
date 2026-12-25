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

MANOR = dict(location=(36.4, 1.8, 0.45), rotation_z_degrees=-90)   # the hall's origin in the Opera Stage scene; the moon gate then fills the garden wall at x = 30


def build_scene(out):
    from ancestral_hall import artwork, furnishings, hall, light, surfaces
    from opera_stage import kit
    t = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); art = artwork.paint_all(os.path.join(out, "textures")); surfaces.make_all(art); hall.REL.update(artwork.reliefs()); print(f"artwork and materials {time.time() - t:.0f}s", flush=True)
    hall.build(art); print(f"hall {time.time() - t:.0f}s", flush=True); furnishings.build(out); print(f"furnishings {time.time() - t:.0f}s", flush=True)
    light.world(); light.moonlight(); light.lamps(furnishings.LIGHTS); light.cameras(); light.haze(); light.finish()
    kit.MATERIALS["flame"].cycles.emission_sampling = "NONE"; bpy.context.view_layer.layer_collection.children["Templates"].exclude = True
    print(f"built in {time.time() - t:.0f}s: {len(bpy.data.objects)} objects, {sum(len(m.polygons) for m in bpy.data.meshes):,} unique faces", flush=True)


PARTS = dict(coffin=("coffin_lid",), doors=("door_centre_3", "door_centre_4"), side=("side_door",), drawer=("shrine_drawer",), passage=("passage_door_3", "passage_door_4"))

def set_state(spec):
    """Fixed states for the game, e.g. 'coffin=shut,doors=shut,side=open,drawer=open,passage=open,cloth=off'."""
    for item in filter(None, spec.split(",")):
        what, how = item.split("=")
        if what == "cloth": bpy.data.objects["tablet_red_cloth"].hide_render = how == "off"; continue
        for n in PARTS[what]: o = bpy.data.objects[n]; q = list(o["pose_" + how]); o.location, o.rotation_euler = q[:3], q[3:]

def lamps_off(moon=0.4, watts=150):
    """The state the game needs: no lamp or candle burns, the moon is faint, the player's own light is just right of the camera at hand height."""
    from ancestral_hall import light
    for n in ("Lamps", "Candles"): bpy.data.collections[n].hide_render = True
    for o in bpy.data.collections["Moonlight"].objects: o.data.energy *= moon
    bg = next(x for x in bpy.context.scene.world.node_tree.nodes if x.type == "BACKGROUND"); bg.inputs[1].default_value *= moon; light.hand_lantern((0, 0, 0), watts)


def main(argv):
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("--out", required=True); a("--open"); a("--render"); a("--lamps", default="on", choices=["on", "off", "even"], help="off: hand lantern and faint moon; even: flat neutral light for a game that lights the picture itself"); a("--width", type=int, default=1920); a("--height", type=int, default=1080); a("--samples", type=int, default=160); a("--no-save", action="store_true"); a("--state", default=""); a("--hide", default="", help="collections or objects to leave out, e.g. 'Coffin,Paper attendants,Litter,tablet_3_04'"); a("--haze", action="store_true", help="add incense haze; slow and needs many samples"); a("--exposure", type=float); a("--tag", default=""); o = ap.parse_args(argv)
    out = os.path.abspath(o.out); os.makedirs(out, exist_ok=True)
    if o.open: bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.open))
    else: build_scene(out)
    if not o.open and not o.no_save: bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, "ancestral_hall.blend"), compress=True); print("saved", flush=True)
    if not o.render: return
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
    for c in CAMERAS if o.render == "all" else o.render.split(","):
        t = time.time(); cam = sc.camera = bpy.data.objects["cam_" + c]
        if o.lamps == "off": bpy.data.objects["hand_lantern"].location = cam.location + cam.rotation_euler.to_matrix() @ Vector((0.42, -0.48, -0.55))
        path = os.path.join(out, f"{c}{dict(on='', off='_lantern', even='_even')[o.lamps]}{o.tag}.png"); sc.render.filepath = path; bpy.ops.render.render(write_still=True); print(f"rendered {path} in {time.time() - t:.0f}s", flush=True)


if __name__ == "__main__": main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
