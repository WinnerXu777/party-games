"""The faces' textures: colour with roughness in a second file's blue channel, and the fine relief of the skin.

    python paint_faces.py OUT_FOLDER [player stand_in guest]
"""
import sys

import numpy as np
from PIL import Image

import who
from faces import Head, eyeball, finish, hair, headdress, painted, paper_doll, skin, white
from paint import save


def shrink(a, n): return np.stack([np.asarray(Image.fromarray(a[..., k].astype(np.float32)).resize((n, n), Image.LANCZOS)) for k in range(a.shape[-1])], -1)


def bake(out, name):
    h = Head(getattr(who, name.upper())); big = 1024
    if name == "player": s = hair(skin(h, big, seed=2)); size, k = 512, 1.3
    elif name == "stand_in": s = headdress(hair(painted(white(skin(h, big, seed=3, pale=.35)), -1)), -1); size, k = 1024, 1.6
    else: s = hair(paper_doll(white(skin(h, big, age=.95, seed=8, pale=.8), .95, "#d3ccbe")), grey=.10); size, k = 512, 1.7
    c, r, n = finish(s, k); save(f"{out}/{name}_c.webp", shrink(c, size) if size != big else c, True, quality=88, method=6); save(f"{out}/{name}_n.webp", shrink(np.dstack([n[..., :2], r]), size), quality=88, method=6)      # red, green: relief; blue: roughness


if __name__ == "__main__":
    for w in sys.argv[2:] or ["player", "stand_in", "guest"]: bake(sys.argv[1], w)
    save(f"{sys.argv[1]}/eye.webp", eyeball(), True, quality=90, method=6)
