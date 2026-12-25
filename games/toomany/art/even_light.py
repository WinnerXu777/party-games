"""Even-light 360-degree pictures of a manor scene, for games where the players carry the only light.

    python even_light.py --blend opera_stage.blend --scene opera_stage --spots gate,courtyard --out OUT [--width 3072] [--samples 24]

The picture is what the surfaces look like in soft white light from everywhere: no lamps, no flames, no moonlight, no haze and
no bloom. The viewer multiplies it by the light of each lantern, so a lamp painted into the picture would look wrong. The sky is
the one thing that stays as it was at night (camera rays see the night sky, every other ray sees plain white).
The spots are the scene's own viewpoints (PANO in its build.py), so its existing depth maps fit these pictures.
"""
import argparse
import importlib
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "../../../experiments/manor-stage-3d/blender"))
import bpy  # noqa: E402


def even(sc):
    for o in bpy.data.objects:
        if o.type == "LIGHT": o.hide_render = True
    for m in bpy.data.materials:                                    # nothing glows, except the moon itself
        if not m.node_tree or m.name == "moon_surface": continue
        for n in m.node_tree.nodes:
            s = {"EMISSION": "Strength", "BSDF_PRINCIPLED": "Emission Strength"}.get(n.type)
            if not s: continue
            for l in list(n.inputs[s].links): m.node_tree.links.remove(l)
            n.inputs[s].default_value = 0.0
    nt = sc.world.node_tree; N = nt.nodes.new; L = nt.links.new
    out = next(n for n in nt.nodes if n.type == "OUTPUT_WORLD"); night = out.inputs[0].links[0].from_socket
    path = N("ShaderNodeLightPath"); white = N("ShaderNodeBackground"); white.inputs[0].default_value = (1, 1, 1, 1)
    k = N("ShaderNodeMapRange"); L(path.outputs["Is Glossy Ray"], k.inputs[0]); k.inputs[3].default_value, k.inputs[4].default_value = 1.0, 0.25   # wet stone and lacquer mirror a dim sky, not a white one
    L(k.outputs[0], white.inputs[1]); mix = N("ShaderNodeMixShader"); L(path.outputs["Is Camera Ray"], mix.inputs[0]); L(white.outputs[0], mix.inputs[1]); L(night, mix.inputs[2]); L(mix.outputs[0], out.inputs[0])
    sc.world.light_settings.distance = 2.5                          # rooms and roofs are not darker than the yard: light reaches everything within 2.5 m of free space
    c = sc.cycles; c.use_fast_gi = True; c.fast_gi_method = "REPLACE"; c.ao_bounces_render = 1; c.max_bounces = 3; c.diffuse_bounces = 2; c.glossy_bounces = 1; c.transmission_bounces = 2; c.transparent_max_bounces = 8
    c.use_adaptive_sampling = True; c.adaptive_threshold = 0.05; c.use_denoising = True; c.use_light_tree = False
    v = sc.view_settings; v.view_transform = "Standard"; v.look = "None"; v.exposure = 0.0; v.gamma = 1.0
    sc.render.use_compositing = False; sc.render.use_persistent_data = True


def main(argv):
    ap = argparse.ArgumentParser(); a = ap.add_argument
    a("--blend", required=True); a("--scene", default="opera_stage"); a("--spots", required=True); a("--out", required=True); a("--width", type=int, default=3072); a("--samples", type=int, default=24)
    o = ap.parse_args(argv); os.makedirs(o.out, exist_ok=True)
    build = importlib.import_module(o.scene + ".build"); bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); sc = bpy.context.scene; even(sc)
    r = sc.render; pad = o.width // 32; cam = build.pano_camera(o.width, pad); sc.cycles.samples = o.samples
    r.image_settings.file_format = "PNG"
    for p in o.spots.split(","):
        path = os.path.join(o.out, f"even_{p}.png")
        if os.path.exists(path): continue
        t = time.time(); tmp = path[:-4] + ".part.png"; cam.location = build.PANO[p]; r.filepath = tmp
        bpy.ops.render.render(write_still=True); build.join_seam(tmp, pad); os.replace(tmp, path); print(f"rendered {p} in {time.time() - t:.0f}s", flush=True)


if __name__ == "__main__": main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
