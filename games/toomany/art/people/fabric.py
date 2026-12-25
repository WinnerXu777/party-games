"""The small textures every figure shares: eye, lashes, locks of hair, and two woven cloths made from scans.
    python fabric.py OUT_DIR SCANS_DIR      # SCANS_DIR: crepe_georgette and rough_linen from Poly Haven (CC0), *_nor_gl.jpg and *_diffuse.jpg at 1k"""
import sys

import numpy as np
from PIL import Image

from flesh import eye, lashes
from hair import drawing
from paint import save

out, scans = sys.argv[1:3]


def tile(name, to, n=1024):                                                       # red, green: slopes; blue: how light the thread is
    q = np.asarray(Image.open(f"{scans}/{name}_nor_gl.jpg").convert("RGB").resize((n, n), Image.LANCZOS), float) / 255 * 2 - 1; d = np.asarray(Image.open(f"{scans}/{name}_diffuse.jpg").convert("L").resize((n, n), Image.LANCZOS), float); d = d / d.mean(); s = q[..., :2] / np.maximum(q[..., 2:], .3); s = s * .12 / np.abs(s).mean(); d = 1 + (d - 1) * min(.12 / d.std(), 6)
    Image.fromarray((np.clip(np.dstack([s[..., 0] * .5 + .5, s[..., 1] * .5 + .5, d * .5]), 0, 1) * 255 + .5).astype(np.uint8)).save(f"{out}/{to}.webp", quality=68, method=6)


save(f"{out}/eye.webp", eye(), True, quality=92); save(f"{out}/lash.webp", lashes(512), quality=82); Image.fromarray(drawing()).save(f"{out}/hair.webp", quality=74, method=6, exact=True); tile("crepe_georgette", "weave_silk"); tile("rough_linen", "weave_linen")
