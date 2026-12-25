"""The night all the way round the hall: the courtyard's own sky, so that the moon and the clouds stay the same when one walks over, with the bamboo behind the yard walls in front of it.

    python live/sky.py LIVE/ancestral_hall.blend SKY_OF_THE_COURTYARD.webp SCALE OUT.webp [--width 4096] [--samples 32]

SCALE is the brightness of white in the courtyard's picture (`LOOK.sky` in its trial.js: 0.29 at night). The hall is turned a quarter against the courtyard: its moon stands to the south-west and the picture is rolled to match.
"""
import argparse, os, tempfile
import numpy as np
from PIL import Image


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(a) for a in ("blend", "sky")]; ap.add_argument("scale", type=float); ap.add_argument("out"); ap.add_argument("--width", type=int, default=4096); ap.add_argument("--samples", type=int, default=32); o = ap.parse_args()
    import bpy
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); sc = bpy.context.scene
    for x in bpy.data.objects:
        if x.type == "LIGHT": x.hide_render = x.name != "moonlight"
        elif x.type == "MESH" and "bamboo" not in x.name: x.visible_camera = False
    cam = bpy.data.cameras.new("round"); cam.type = "PANO"; cam.panorama_type = "EQUIRECTANGULAR"; cam.clip_end = 2000; c = bpy.data.objects.new("round", cam); sc.collection.objects.link(c); c.location = (0, -4, 1.2); c.rotation_euler = (np.pi / 2, 0, 0); sc.camera = c
    r = sc.render; r.engine = "CYCLES"; r.resolution_x, r.resolution_y, r.resolution_percentage = o.width, o.width // 2, 100; r.film_transparent = True; r.use_compositing = False; k = sc.cycles; k.device = "CPU"; k.samples = o.samples; k.use_adaptive_sampling = True; k.use_denoising = True; k.max_bounces = 3
    f = os.path.join(tempfile.mkdtemp(), "bamboo.exr"); r.image_settings.file_format = "OPEN_EXR"; r.image_settings.color_mode = "RGBA"; r.filepath = f; bpy.ops.render.render(write_still=True)
    i = bpy.data.images.load(f); a = np.empty(o.width * o.width // 2 * 4, np.float32); i.pixels.foreach_get(a); a = a.reshape(o.width // 2, o.width, 4)[::-1]                 # already multiplied by its opacity
    s = np.asarray(Image.open(o.sky).convert("RGB").resize((o.width, o.width // 2), Image.LANCZOS), np.float32) / 255; s = np.roll(s * s * o.scale, -o.width // 4, 1)
    a[..., :3] = (0.6 * a[..., :3] + 0.4 * a[..., :3].mean(-1, keepdims=True)) * 0.4                 # moonlight takes the colour out of leaves
    c = a[..., :3] + s * (1 - a[..., 3:]); Image.fromarray((np.sqrt(np.clip(c / o.scale, 0, 1)) * 255 + 0.5).astype(np.uint8)).save(o.out, quality=82, method=6); print("saved", o.out, os.path.getsize(o.out) // 1024, "kB")


if __name__ == "__main__": main()
