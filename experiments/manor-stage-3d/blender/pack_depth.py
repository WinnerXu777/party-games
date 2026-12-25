"""Pack Blender's 16-bit depth panoramas (depth_<id>.png, from opera_stage/build.py --depth, 2048 wide) into small lossless WebP files for the viewer.
Usage: python3 pack_depth.py <dir with depth_*.png> <out dir>   -> <out dir>/depth_<id>.webp, 1024x512, R = high byte, G = low byte
of t = ln(d / 0.25 m) / ln(480) scaled to 16 bits (so d = 0.25 * 480^t metres; t = 1 means 120 m or more, i.e. the sky)."""
import sys, os, glob
import numpy as np
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
for f in sorted(glob.glob(os.path.join(src, "depth_*.png"))):
    a = np.asarray(Image.open(f)).astype(np.uint32)
    if a.ndim == 3: a = a[..., 0]
    H, W = a.shape
    ys = ((np.arange(512) + 0.5) * H / 512).astype(int); xs = ((np.arange(1024) + 0.5) * W / 1024).astype(int)
    s = a[np.ix_(ys, xs)]                                            # nearest sample at texel centres: keeps silhouettes sharp
    rgb = np.stack([(s >> 8) & 255, s & 255, np.zeros_like(s)], -1).astype(np.uint8)
    out = os.path.join(dst, os.path.basename(f)[:-4] + ".webp")
    Image.fromarray(rgb).save(out, "WEBP", lossless=True, quality=100, method=6)
    print(out, os.path.getsize(out))
