"""The textures of the live grotto: the manor's shared scans where they fit, four of its own for ground and cut stone, the scanned stones on eight pictures, and one sheet with plants, mask and go board.

    python live/textures.py --tools T --scans SHARED_SCANS --own GROTTO_SCANS --blend rockery_grotto.blend --basisu PATH --out TEX

SHARED_SCANS: the folders of manor-look/scans; GROTTO_SCANS: what ../scans.py fetched (all Poly Haven, CC0). Writes col.ktx2, nrm.ktx2, art.ktx2, layers.json as the shared materials.py does, and
materials.json: ./materials.json together with the colours of the stones from layout.py. The names and places of the first two layers and of moss are fixed, because live.js uses them for stains.
"""
import argparse, json, os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from layout import PIECES, ROCKS, SHEET, SMALL, W, layer, stones  # noqa: E402
SCANS = dict(stone=("concrete_floor_02", 2.0, 0), granite=("rock_01", 1.2, 0), limestone=("rock_boulder_dry", 1.8, 0), slab=("rock_surface", 2.0, 0), plaster=("worn_mossy_plasterwall", 1.8, 0), rubble=("brown_mud_rocks_01", 1.1, 0), paver=("rock_08", 1.5, 0),
             timber=("fine_grained_wood", 0.6, 0), bed=("mud_forest", 2.2, 0), board=("rough_wood", 0.5, 0), lacquer_grey=("peeling_painted_wall", 1.8, 0), jacquard=("floral_jacquard", 0.25, 0), metal=("rust_coarse_01", 2.2, 0), ground=("brown_mud_leaves_01", 1.3, 0), hessian=("hessian_230", 0.27, 0), bark=("pine_bark", 2.0, 0), moss=("concrete_moss", 3.0, 0))
OWN = ("rock_01", "brown_mud_rocks_01", "rock_08", "mud_forest")
lin = lambda s: np.where(s <= 0.04045, s / 12.92, ((s + 0.055) / 1.055) ** 2.4)
srgb = lambda l: np.where(l <= 0.0031308, l * 12.92, 1.055 * np.clip(l, 1e-9, 1) ** (1 / 2.4) - 0.055)
LUM = np.array([0.2126, 0.7152, 0.0722], np.float32)
read = lambda p, mode="RGB": np.asarray(Image.open(p).convert(mode), np.float32) / 255
image = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def spread(a, there):
    """Fill the empty parts of a sheet with the nearest picture, or small versions of it would get dark seams."""
    i = distance_transform_edt(~there, return_distances=False, return_indices=True); return a[tuple(i)]

def like_the_shared(own, shared):
    """The grotto's own ground scans under the names that materials.py looks for."""
    for k in OWN:
        d = os.path.join(shared, k); os.makedirs(d, exist_ok=True); r = read(os.path.join(own, k, "Rough.jpg"), "L")
        for a, b in (("Diffuse", "diff"), ("nor_gl", "nor_gl")): Image.open(os.path.join(own, k, a + ".jpg")).convert("RGB").save(os.path.join(d, f"{k}_{b}_2k.jpg"), quality=95)
        image(np.dstack([np.ones_like(r), r, np.zeros_like(r)])).save(os.path.join(d, f"{k}_arm_2k.jpg"), quality=95)

def stone_sheets(own, out, size=1024, relief=512):
    """Each sheet of stones: gaps filled, broad light and dark evened out, brought to the common brightness of 0.25 (the colour comes from layout.TONES), then cut into its four pieces."""
    for k in ROCKS:
        t = os.path.join(own, k, "textures", k); raw = read(t + "_diff_2k.jpg"); there = raw.max(-1) > 0.03; there = gaussian_filter(there.astype(np.float32), 2) > 0.9; c = spread(lin(raw), there); y = c @ LUM; w = gaussian_filter(y, 90); c = c * ((y.mean() / np.maximum(w, 1e-3)) ** 0.75)[..., None]
        c = c / c[there].mean(0) ** 0.75; c = c * 0.25 / (c[there] @ LUM).mean(); g = (c @ LUM)[..., None]; c = c * (np.clip(0.25 * (g / 0.25) ** 0.85, 0, 0.9) / np.maximum(g, 1e-4)); c = srgb(c); n = spread(read(t + "_nor_gl_2k.jpg"), there); r = spread(read(t + "_rough_2k.jpg", "L"), there)
        for i, (x, y) in enumerate(PIECES):
            S = len(c); a, b, q = round(x * S), round((1 - y - W) * S), round(W * S); cut = lambda p: p[b:b + q, a:a + q]; image(cut(c)).resize((size, size), Image.LANCZOS).save(os.path.join(out, layer(k, i) + ".png")); Image.merge("RGBA", [z.resize((relief, relief), Image.LANCZOS) for z in (*image(cut(n)).split()[:2], image(cut(r)), Image.new("L", (q, q), 0))]).save(os.path.join(out, layer(k, i) + "_n.png"))

def small_sheet(own, blend, out, size=1024, relief=512):
    """Plants, the blank mask and the go board on one sheet."""
    import bpy
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(blend)); C = Image.new("RGB", (size, size), (70, 72, 60)); N = Image.new("RGBA", (relief, relief), (128, 128, 150, 0))
    for k, (x, y, w) in SMALL.items():
        if k.startswith("plant_"):
            q = k[6:]; t = os.path.join(own, q, "textures", q); raw = read(t + "_diff_1k.jpg"); there = raw.max(-1) > 0.16; l = lin(spread(raw, there)); c = srgb(l * 0.20 / (l[there] @ LUM).mean()); n = image(read(t + "_nor_gl_1k.jpg")); r = Image.open(t + "_arm_1k.jpg").convert("RGB").split()[1]
        else:
            i = next(i for i in bpy.data.images if i.name.startswith({"mask_face": "blank_mask", "go_grid": "go_board"}[k])); a = np.empty(i.size[0] * i.size[1] * 4, np.float32); i.pixels.foreach_get(a); c = a.reshape(i.size[1], i.size[0], 4)[::-1, :, :3]; g = gaussian_filter(c.mean(-1), 1.5); gy, gx = np.gradient(g); s = 5.0; l = np.sqrt((gx * s) ** 2 + (gy * s) ** 2 + 1); n = image(np.dstack([-gx * s / l, gy * s / l, 1 / l]) * 0.5 + 0.5); r = Image.new("L", n.size, 115 if k == "mask_face" else 140)
        p, a, b = round(w * size), round(x * size), round((1 - y - w) * size); C.paste(image(c).resize((p, p), Image.LANCZOS), (a, b)); h = relief / size; p, a, b = round(p * h), round(a * h), round(b * h); N.paste(Image.merge("RGBA", [z.resize((p, p), Image.LANCZOS) for z in (*n.split()[:2], r, Image.new("L", n.size, 0))]), (a, b))
    C.save(os.path.join(out, SHEET + ".png")); N.save(os.path.join(out, SHEET + "_n.png"))


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--tools", "--scans", "--own", "--blend", "--basisu", "--out")]; ap.add_argument("--relief", type=int, default=512); o, rest = ap.parse_known_args(); sys.path.insert(0, os.path.abspath(o.tools)); import materials as M
    P = os.path.join(o.out, "pictures"); os.makedirs(P, exist_ok=True); like_the_shared(o.own, o.scans); stone_sheets(o.own, P); small_sheet(o.own, o.blend, P); art = [layer(k, i) for k in ROCKS for i in range(len(PIECES))] + [SHEET]; M.SCANS = SCANS; M.ART = {k: k for k in art}; M.HARD = {}; plain = M.save
    def save(a, path):                                                # these pictures bring their own relief
        k = os.path.basename(path)
        if k.startswith("a_"): Image.open(os.path.join(P, k[2:-4] + "_n.png")).save(path)
        else: plain(a, path)
    M.save = save; sys.argv = ["materials.py", "--scans", o.scans, "--art", P, "--basisu", o.basisu, "--out", o.out, "--relief", str(o.relief), *rest]; M.main()
    json.dump(json.load(open(os.path.join(HERE, "materials.json"))) | stones(), open(os.path.join(o.out, "materials.json"), "w"), indent=0)


if __name__ == "__main__": main()
