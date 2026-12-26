"""Build the family house (内宅) of the Midnight Manor as a Blender scene, and render it.

    python build.py --tex TEX --out OUT                                    # build and save OUT/family_house.blend
    python build.py --open OUT/family_house.blend --out OUT --render yard,lady_front      # pictures by lantern light from the named cameras (or 'all')
    python build.py --open ... --out ... --render closet --state "house.alley.closetE=open"

TEX is made from the free scans by ../../live/materials.py (README.md has the two commands). Units are metres, x east, y north, floor at 0; plan.PLACE says where the house stands in the manor.
"""
import argparse
import fnmatch
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy  # noqa: E402
from mathutils import Matrix, Quaternion, Vector  # noqa: E402


def build_scene(tex, out, parts=("shell", "outside"), show=False, furnish=None, here=None):
    """The empty house, and in it whatever furnish(collection) builds."""
    from opera_stage import architecture as OA, kit
    from family_house import light, surfaces
    t = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); surfaces.make_all(tex, out, here); say = lambda what: print(f"{what} {time.time() - t:.0f}s", flush=True); say("materials"); C = kit.collection; OA.tile_templates(C("Templates"))
    if "shell" in parts: from family_house import shell; shell.build(C("Rooms")); say("rooms")
    if "outside" in parts: from family_house import outside; outside.build(C); say("outside")
    if show: from family_house import furniture; furniture.preview(C("Shared furniture, for show")); say("furniture")
    if furnish: furnish(C("Furniture")); say("this room's own things")
    [surfaces.scan_uv(m) for m in bpy.data.meshes]; say("texture layout"); light.world(); light.moonlight(); light.cameras(); light.finish(); C("Templates"); bpy.context.view_layer.layer_collection.children["Templates"].exclude = True
    print(f"built in {time.time() - t:.0f}s: {len(bpy.data.objects)} objects, {sum('thing' in o for o in bpy.data.objects)} parts, {sum(len(m.polygons) for m in bpy.data.meshes):,} unique faces", flush=True)


def set_state(spec):
    """'house.lady.frontDoor=open,house.*.window=broken,lady.bed.quilt=rolled': the states of docs/manor-horror/objects.md. What stands on a part goes with it. A thing can also be put away: 'lady.stool=gone'."""
    things = {o.name: (o, json.loads(o["thing"])) for o in bpy.data.objects if "thing" in o}; bpy.context.view_layer.update()
    for item in filter(None, spec.split(",")):
        what, how = item.split("="); hit = [k for k, (_, a) in things.items() if fnmatch.fnmatch(k, what) or fnmatch.fnmatch(a.get("of", k), what)]; assert hit, f"no part called {what}"; far = 0.0 if how in ("shut", "0") else 1.0
        for k in hit:
            o, a = things[k]; before = o.matrix_world.copy(); M = Matrix(json.loads(o.get("rest", "null")) or [list(r) for r in before]); o["rest"] = json.dumps([list(r) for r in M]); shown = a.get("shown")
            if how == "gone" or shown and {how, *shown} <= {"whole", "broken"} | set(a.get("values", {})): o.hide_render = how == "gone" or how not in shown
            if how not in ("open", "shut", "0", "1", *a.get("poses", {})): continue
            if "poses" in a: q = a["poses"].get(how) or dict(quat=[0, 0, 0, 1], move=[0, 0, 0]); at = Matrix.Translation(Vector(a["pivot"])); x, y, z, w = q["quat"]; o.matrix_world = Matrix.Translation(Vector(q["move"])) @ at @ Quaternion((w, x, y, z)).to_matrix().to_4x4() @ at.inverted() @ M
            elif "hinge" in a: at = Matrix.Translation(Vector(a["hinge"].get("at", a["pivot"]))); o.matrix_world = at @ Matrix.Rotation(a["hinge"]["turn"] * far, 4, Vector(a["hinge"]["axis"])) @ at.inverted() @ M
            elif "slide" in a: o.matrix_world = Matrix.Translation(Vector(a["slide"]) * far) @ M
            else: continue
            bpy.context.view_layer.update(); D = o.matrix_world @ before.inverted(); todo, seen = [k], {k}
            while todo:                                             # paper goes with its leaf, a candle with its stand
                for k2, (o2, a2) in things.items():
                    if a2.get("on") in todo and k2 not in seen: o2.matrix_world = D @ o2.matrix_world; seen.add(k2); todo.append(k2)
                todo = [q for q in todo if q in seen and any(a2.get("on") == q and k2 not in seen for k2, (_, a2) in things.items())]
    bpy.context.view_layer.update()


def main(argv, furnish=None, name="family_house", cameras=None, here=None):
    """A furnished room calls this too: with a function that builds its things, the name of its folder, cameras of its own as in light.CAMERAS, and `here`, its folder, whose live/materials.json is laid over the house's (README.md, "A new room")."""
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("--out", required=True); a("--tex", help="folder made by live/materials.py"); a("--open"); a("--parts", default="shell,outside", help="to build only a piece of it"); a("--show", action="store_true", help="put the shared furniture into the rooms, to look at it"); a("--render", default=""); a("--state", default=""); a("--width", type=int, default=1920); a("--height", type=int, default=1080); a("--samples", type=int, default=96); a("--exposure", type=float); a("--tag", default=""); a("--no-save", action="store_true"); o = ap.parse_args(argv); out = os.path.abspath(o.out); os.makedirs(out, exist_ok=True)
    from family_house import light; light.CAMERAS.update(cameras or {})
    if o.open: bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.open))
    else:
        build_scene(os.path.abspath(o.tex), out, o.parts.split(","), o.show, furnish, here)
        if not o.no_save: bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, name + ".blend"), compress=True); print("saved", flush=True)
    if not o.render: return
    sc = bpy.context.scene; sc.cycles.samples = o.samples; sc.render.resolution_x, sc.render.resolution_y = o.width, o.height; set_state(o.state)
    if o.exposure is not None: sc.view_settings.exposure = o.exposure
    for c in light.CAMERAS if o.render == "all" else filter(None, o.render.split(",")): t = time.time(); cam = sc.camera = bpy.data.objects["cam_" + c]; light.hand_lantern(cam); sc.render.filepath = path = os.path.join(out, f"{c}{o.tag}.png"); bpy.ops.render.render(write_still=True); print(f"rendered {path} in {time.time() - t:.0f}s", flush=True)


if __name__ == "__main__": main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
