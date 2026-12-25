"""Turn the rendered surroundings (backdrop.py) into the picture the phone loads: square-root encoded, so that dark parts keep their steps, with mist by distance.

    python skypic.py backdrop.exr sky_moon.webp --width 4096 --mist 0.010 --mist-color 0.012 0.016 0.026
"""
import argparse, json
import numpy as np, OpenEXR
from PIL import Image
ap = argparse.ArgumentParser(); a = ap.add_argument; a("exr"); a("out"); a("--width", type=int, default=4096); a("--mist", type=float, default=0.0); a("--mist-color", type=float, nargs=3, default=(0, 0, 0)); a("--colour", type=float, default=1.0, help="less than 1: paler colours"); a("--top", type=float, default=99.7); a("--quality", type=int, default=82); o = ap.parse_args()
ch = {k: v for p in OpenEXR.File(o.exr).parts for k, v in p.channels.items()}; find = lambda *ends: next((ch[k].pixels for e in ends for k in ch if k.endswith(e)), None); c = find("Combined", "Combined.RGBA", "Combined.RGB")
if c is None: c = np.dstack([find("Combined." + x) for x in "RGB"])
z = find("Depth.Z", "Depth.V", "Depth", "Z"); c = np.asarray(c, np.float32)[..., :3]; z = np.asarray(z, np.float32); z = z if z.ndim == 2 else z[..., 0]
g = (c @ np.array([.2126, .7152, .0722], np.float32))[..., None]; c = g + (c - g) * o.colour; far = z > 400; t = np.where(far, 1.0, np.exp(-o.mist * np.maximum(z, 0)))[..., None]; c = c * t + np.array(o.mist_color, np.float32) * (1 - t); top = float(np.percentile(c, o.top)); im = Image.fromarray((np.sqrt(np.clip(c / top, 0, 1)) * 255 + 0.5).astype(np.uint8))
if o.width != im.width: im = im.resize((o.width, o.width // 2), Image.LANCZOS)
im.save(o.out, quality=o.quality, method=6); print(json.dumps(dict(scale=top, middle=np.median(c, (0, 1)).round(5).tolist(), sky=float(far.mean().round(3)))))
