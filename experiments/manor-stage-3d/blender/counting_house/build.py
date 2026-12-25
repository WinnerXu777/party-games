"""Build the Midnight Manor Counting House (账房) as a realistic Blender 5.2 scene, and render it.

    python build.py --out OUT                                       # build and save OUT/counting_house.blend
    python build.py --out OUT --render enter,clerks                 # stills from the named cameras (or 'all')
    python build.py --open OUT/counting_house.blend --out OUT --render enter --lamps off    # every flame out: hand lantern and moon only

Needs the opera_stage and ancestral_hall packages beside it (shared mesh kit, shaders and the lane). Units are metres.
MANOR is where the house stands in the Opera Stage's axes: north of the Ancestral Hall, across the lane from its side door.
"""
import argparse
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy  # noqa: E402
from opera_stage.build import depth_mode, join_seam, pano_camera, pano_look  # noqa: E402  (the same 360-degree camera and depth scale)

MANOR = dict(location=(43.0, 9.4, 0.45), rotation_z_degrees=0)     # the house's origin in the Opera Stage scene: the lane's paving is then the hall's own

PANO = {  # viewpoints for 360-degree pictures: x, y, eye height. scale, seat_7, cupboard_in and loft are close-ups or hiding places
    "lane_w": (2.05, -1.0, 1.46), "lane": (4.10, -0.95, 1.46), "door": (4.05, 1.10, 1.60), "front_e": (2.60, 1.35, 1.60), "front_c": (0.40, 1.35, 1.60), "front_w": (-1.90, 1.30, 1.60), "ladder": (-3.00, 1.20, 1.60),
    "gate": (-2.78, 2.72, 1.60), "desk_s": (-2.30, 3.55, 1.60), "mid_s": (0.20, 3.60, 1.60), "box": (3.30, 3.75, 1.60), "table_e": (3.50, 4.90, 1.60), "cupboard": (3.35, 5.90, 1.60), "exit": (3.90, 6.90, 1.60),
    "mid_n": (0.50, 6.65, 1.60), "gowns": (-1.90, 6.40, 1.60), "desk": (-2.10, 4.90, 1.60), "desk_back": (-3.85, 4.45, 1.60),
    "scale": (0.0, 1.95, 1.60), "seat_7": (2.72, 5.10, 1.20), "cupboard_in": (4.35, 5.85, 1.55), "loft": (-3.95, 1.30, 3.50), "yard": (3.90, 9.40, 1.46), "yard_gate": (4.30, 10.10, 1.46)}


def build_scene(out, age=1.0):
    from ancestral_hall import artwork as hall_artwork, hall
    from counting_house import artwork, furnishings, house, light, surfaces
    from opera_stage import kit
    t = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); art = artwork.paint_all(os.path.join(out, "textures")); surfaces.make_all(art, age); hall.REL.update(hall_artwork.reliefs()); print(f"artwork and materials {time.time() - t:.0f}s", flush=True)
    house.build(art, age); print(f"house {time.time() - t:.0f}s", flush=True); furnishings.build(out); print(f"furnishings {time.time() - t:.0f}s", flush=True)
    light.world(); light.moonlight(); light.lamps(furnishings.LIGHTS); light.cameras(); light.finish()
    kit.MATERIALS["flame"].cycles.emission_sampling = "NONE"; bpy.context.view_layer.layer_collection.children["Templates"].exclude = True
    print(f"built in {time.time() - t:.0f}s: {len(bpy.data.objects)} objects, {sum(len(m.polygons) for m in bpy.data.meshes):,} unique faces", flush=True)


PARTS = dict(front=("front_door_1", "front_door_2"), back=("back_door",), yard=("yard_gate",), gate=("counter_gate",), window=("window_centre_2",), drawer=("desk_drawer",), box=("strongbox_lid", "strongbox_lock"), cupboard=("cupboard_door_left", "cupboard_door_right"), hatch=("loft_hatch",), floor=("loose_floorboard",), balance=("balance_beam", "balance_pan_left", "balance_pan_right"))

def set_state(spec):
    """Fixed states for the game, e.g. 'front=shut,back=open,yard=open,gate=shut,window=shut,drawer=open,box=open,cupboard=ajar,hatch=shut,floor=open,balance=level,gown=off,abacus=1307'."""
    from counting_house.furnishings import set_abacus
    for item in filter(None, spec.split(",")):
        what, how = item.split("=")
        if what == "abacus": set_abacus(how); continue
        if what == "gown":                                          # the seventh gown is gone: somebody is wearing it
            for n in ("gown_7", "cap_7", "gown_tag_7"): bpy.data.objects[n].hide_render = how == "off"
            continue
        for n in PARTS[what]: o = bpy.data.objects[n]; q = list(o["pose_" + how]); o.location, o.rotation_euler = q[:3], q[3:]

def lamps_off(moon=0.4, watts=85):
    """The state the game needs: no lamp or candle burns, the moon is faint, the player's own light is just right of the camera at hand height."""
    from counting_house import light
    for n in ("Lamps", "Candles"): bpy.data.collections[n].hide_render = True
    for o in bpy.data.collections["Moonlight"].objects: o.data.energy *= moon
    bg = next(x for x in bpy.context.scene.world.node_tree.nodes if x.type == "BACKGROUND"); bg.inputs[1].default_value *= moon; light.hand_lantern((0, 0, 0), watts)


def main(argv):
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("--out", required=True); a("--open"); a("--render", default=""); a("--pano", default="", help="360-degree pictures from PANO, or all"); a("--depth", default="", help="matching 16-bit depth"); a("--resume", action="store_true"); a("--lamps", default="on", choices=["on", "off", "even"], help="off: hand lantern and faint moon; even: flat neutral light for a game that lights the picture itself"); a("--width", type=int, default=1920); a("--height", type=int, default=1080); a("--samples", type=int, default=160); a("--no-save", action="store_true"); a("--age", type=float, default=1.0, help="1: the empty house of tonight; 0.25: walls whole and wood cleaner, for the night of the murder (also --hide Litter,Brazier)"); a("--state", default=""); a("--hide", default="", help="collections or objects to leave out, e.g. 'Litter,Gowns,clerk_ledger_7'"); a("--exposure", type=float); a("--tag", default=""); o = ap.parse_args(argv)
    out = os.path.abspath(o.out); os.makedirs(out, exist_ok=True)
    if o.open: bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.open))
    else: build_scene(out, o.age)
    if not o.open and not o.no_save: bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, "counting_house.blend"), compress=True); print("saved", flush=True)
    if not (o.render or o.pano or o.depth): return
    from counting_house import light
    from mathutils import Vector
    sc = bpy.context.scene; sc.cycles.samples = o.samples; sc.render.resolution_x, sc.render.resolution_y = o.width, o.height
    set_state(o.state)
    for n in filter(None, o.hide.split(",")): (bpy.data.collections.get(n) or bpy.data.objects[n]).hide_render = True
    if o.exposure is not None: sc.view_settings.exposure = o.exposure
    if o.lamps == "off": lamps_off()
    if o.lamps == "even": light.even()
    for c in light.CAMERAS if o.render == "all" else filter(None, o.render.split(",")):
        t = time.time(); cam = sc.camera = bpy.data.objects["cam_" + c]
        if o.lamps == "off": bpy.data.objects["hand_lantern"].location = cam.location + cam.rotation_euler.to_matrix() @ Vector((0.42, -0.48, -0.55))
        if o.lamps == "even": light.even_inside(c)
        path = os.path.join(out, f"{c}{dict(on='', off='_lantern', even='_even')[o.lamps]}{o.tag}.png"); sc.render.filepath = path; bpy.ops.render.render(write_still=True); print(f"rendered {path} in {time.time() - t:.0f}s", flush=True)
    spots = lambda names, kind: [(p, q) for p in (PANO if names == "all" else filter(None, names.split(","))) for q in [os.path.join(out, f"{kind}_{p}{o.tag}.png")] if not (o.resume and os.path.exists(q))]
    def shoot(path, after=None): t = time.time(); part = path[:-4] + ".part.png"; sc.render.filepath = part; bpy.ops.render.render(write_still=True); after and after(part); os.replace(part, path); print(f"rendered {path} in {time.time() - t:.0f}s", flush=True)
    if o.pano:
        pad = o.width // 32; cam = pano_camera(o.width, pad)
        if o.lamps != "even": pano_look()
        for p, path in spots(o.pano, dict(on="pano", off="lantern", even="even")[o.lamps]):
            cam.location = PANO[p]
            if o.lamps == "even": light.even_inside(p)
            if o.lamps == "off": bpy.data.objects["hand_lantern"].location = cam.location + Vector((0.42, 0.10, -0.50))
            shoot(path, lambda f: join_seam(f, pad))
    if o.depth:
        cam = pano_camera(o.width); d = depth_mode()
        for p, path in spots(o.depth, "depth"): cam.location = PANO[p]; d.inputs[1].default_value = PANO[p]; shoot(path)


if __name__ == "__main__": main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
