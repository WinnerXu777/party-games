"""Build the texture arrays of the live manor from scanned materials (Poly Haven, CC0) and the rooms' own artwork.

    python materials.py --scans LIB --art opera_stage/textures --basisu PATH --out TEX

Writes col.ktx2 (colour, 1024), nrm.ktx2 (scans: normal x, normal y, roughness, metal; 1024), art.ktx2 (the same for the artwork; 512)
and layers.json (layer names and the size of one repeat in metres). Each scan is evened out to the same brightness, so that a
material's `tint` in materials.json is simply its real average colour divided by 0.25.
"""
import argparse, glob, json, os, subprocess
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, sobel
Image.MAX_IMAGE_PIXELS = None
SCANS = {  # layer: (scan, metres per repeat, quarter turns so that the grain runs along V, height of the relief)
    "stone": ("concrete_floor_02", 2.0, 0), "granite": ("stone_wall_03", 2.17, 0), "limestone": ("rock_boulder_dry", 1.8, 0), "slab": ("rock_surface", 2.0, 0),
    "plaster": ("worn_mossy_plasterwall", 1.8, 0), "lacquer_red": ("peeling_painted_wall", 1.8, 0), "lacquer_grey": ("peeling_painted_wall", 1.8, 0),
    "timber": ("fine_grained_wood", 0.6, 0), "furniture": ("wood_table_worn", 0.55, 1), "board": ("rough_wood", 0.5, 0), "velvet": ("velour_velvet", 0.28, 0),
    "jacquard": ("floral_jacquard", 0.25, 0), "metal": ("rust_coarse_01", 2.2, 0), "ground": ("brown_mud_leaves_01", 1.3, 0), "hessian": ("hessian_230", 0.27, 0), "bark": ("pine_bark", 2.0, 0), "moss": ("concrete_moss", 3.0, 0),
}
ART = dict(beam_art="beam_painting", coffer="coffer", landscape="landscape", rug="rug", brocade_red="brocade_red", brocade_gold="brocade_gold", brocade_blue="brocade_blue", skirt="skirt", chair_cover="chair_cover",
           door_cloth_l="door_l", door_cloth_r="door_r", lantern_silk="lantern_skin", drum_skin="drum_face", bluewhite="porcelain", plaque="plaque", couplet_l="couplet_l", couplet_r="couplet_r", sign_l="sign_l", sign_r="sign_r")
CALM = {"stone": 0.55, "slab": 0.8, "granite": 0.8, "timber": 0.85}
STRIP = {"beam_art"}
HARD = {"beam_art": .45, "coffer": .45, "landscape": .6, "drum_skin": .6, "bluewhite": .12, "plaque": .3, "couplet_l": .3, "couplet_r": .3, "sign_l": .3, "sign_r": .3}   # roughness; everything else is cloth
lin = lambda s: np.where(s <= 0.04045, s / 12.92, ((s + 0.055) / 1.055) ** 2.4)
srgb = lambda l: np.where(l <= 0.0031308, l * 12.92, 1.055 * np.clip(l, 0, 1) ** (1 / 2.4) - 0.055)
LUM = np.array([0.2126, 0.7152, 0.0722], np.float32)
hexlin = lambda h: lin(np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255)


def load(path, size, turns=0):
    im = Image.open(path).convert("RGB").resize((size, size), Image.LANCZOS); return np.rot90(np.asarray(im, np.float32) / 255, turns)

def level(c, target=0.25):
    """Take out broad light and dark areas (they betray the repeat), then bring the average brightness to `target`."""
    y = c @ LUM; w = gaussian_filter(y, c.shape[0] / 7, mode="wrap"); c = c * (y.mean() / np.maximum(w, 1e-3))[..., None] ** 0.6; return c * (target / (c @ LUM).mean())

def normals(n, turns):
    x, y = n[..., 0] * 2 - 1, n[..., 1] * 2 - 1                     # the map was turned by quarter turns, so its arrows must turn too
    for _ in range(turns % 4): x, y = -y, x
    return x, y

def pack(x, y, rough, metal): return np.dstack([x * .5 + .5, y * .5 + .5, rough, metal])

def strip(im):
    """A long painted beam, cut into four and stacked, so that it uses all of the square (materials.json: "strip"). Each row has a border of 8 pixels of its neighbour."""
    W, H, B = 1008, 240, 8; a = np.dstack([np.asarray(c.resize((W * 4, H), Image.LANCZOS)) for c in im.split()]); a = np.pad(a, ((B, B), (B, B), (0, 0)), mode="edge"); return Image.fromarray(np.vstack([a[:, i * W:i * W + W + 2 * B] for i in range(4)]))

def save(a, path): Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(path)

def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--scans", "--art", "--basisu", "--out")]; ap.add_argument("--size", type=int, default=1024); ap.add_argument("--relief", type=int, default=512, help="size of the relief maps: 512 for phones, 1024 for computers"); ap.add_argument("--only", default="col,nrm,art"); o = ap.parse_args(); S = o.size; T = os.path.join(o.out, "png"); os.makedirs(T, exist_ok=True); col, nrm, art = [], [], []
    for k, (scan, m, turns) in SCANS.items():
        col.append(k); nrm.append(k)
        if os.path.exists(f"{T}/n_{k}.png"): continue
        f = lambda kind: next(p for alt in kind.split("|") for p in glob.glob(os.path.join(o.scans, scan, f"*_{alt}_*.jpg")))
        c = lin(load(f("diff|col|col_01|col_1|color"), S, turns)); arm = load(f("arm"), S, turns); x, y = normals(load(f("nor_gl"), S, turns), turns); rough = arm[..., 1]; metal = np.zeros_like(rough); c = c * (0.35 + 0.65 * arm[..., :1])
        if k.startswith("lacquer"):                                # recolour the scan: the paint becomes lacquer, the bare patches stay
            sat = (c.max(-1) - c.min(-1)) / np.maximum(c.max(-1), 1e-3); bare = np.clip((0.52 - gaussian_filter(sat, 1.0, mode="wrap")) / 0.14, 0, 1); d = c @ LUM; d = np.clip(d / gaussian_filter(d, 24, mode="wrap"), 0.25, 1.6)[..., None]
            paint = hexlin("#8f1a10") if k == "lacquer_red" else np.full(3, 0.25, np.float32); ground = hexlin("#7d6a55") if k == "lacquer_red" else np.array([.30, .24, .19], np.float32)
            c = (paint * (1 - bare[..., None]) + ground * bare[..., None]) * d; rough = (0.34 + (rough - rough.mean()) * 0.5) * (1 - bare) + 0.86 * bare
        elif k == "metal":                                         # where the rust scan is dark, the gilding or bronze is tarnished
            d = level(c) @ LUM; t = np.clip((0.27 - d) / 0.16, 0, 1); c = np.repeat((0.29 - 0.11 * t)[..., None], 3, 2) * np.array([1.0, 0.98, 0.94]); rough = 0.28 + 0.30 * t + 0.10 * (rough - rough.mean()); metal = 1 - 0.35 * t
        else:
            c = level(c)
            if k in CALM: g = (c @ LUM)[..., None]; c = c * ((0.25 + (g - 0.25) * CALM[k]) / np.maximum(g, 1e-3))      # a floor looks camouflaged if the scan's own light and dark patches are too strong
        save(srgb(c), f"{T}/c_{k}.png"); save(pack(x, y, rough, metal), f"{T}/n_{k}.png")
    for k, name in ART.items():
        im = Image.open(os.path.join(o.art, name + ".png")); fit = lambda i, q: np.asarray(i.resize((q, q), Image.LANCZOS), np.float32) / 255; im = strip(im) if k in STRIP else im; save(fit(im.convert("RGB"), S), f"{T}/c_{k}.png"); col.append(k)       # the alpha channel says where gold is: colour and gold are resized apart
        s = S // 2; g = fit(im.convert("RGB"), s); gold = fit(im.getchannel("A"), s) if im.mode == "RGBA" else np.zeros((s, s), np.float32); h = gold * 0.8 + 0.2 * (g[..., :3] @ LUM); amt = 1.6 if k not in HARD else 0.9
        x = -sobel(h, 1, mode="wrap") * amt; y = sobel(h, 0, mode="wrap") * amt; l = np.sqrt(x * x + y * y + 1); r = np.full((s, s), HARD.get(k, 0.62)); save(pack(x / l, y / l, r * (1 - gold) + 0.32 * gold, gold * (0.85 if k not in ("drum_skin", "bluewhite", "landscape") else 0)), f"{T}/a_{k}.png"); art.append(k)
    run = lambda out, files, *a: subprocess.run([o.basisu, "-ktx2", "-tex_array", "-tex_type", "2darray", "-mipmap", *a, "-output_file", os.path.join(o.out, out), *sum((["-file", f] for f in files), [])], check=True, stdout=subprocess.DEVNULL)
    make = lambda n, *a: n in o.only.split(",") and run(n + ".ktx2", *a); make("col", [f"{T}/c_{k}.png" for k in col], "-q", "190", "-comp_level", "2"); uastc = ("-uastc", "-uastc_level", "1", "-uastc_rdo_l", "1.5", "-linear", "-ktx2_zstandard_level", "18"); [Image.merge("RGBA", [c.resize((o.relief, o.relief), Image.BOX) for c in Image.open(f"{T}/n_{k}.png").split()]).save(f"{T}/r_{k}.png") for k in nrm]; make("nrm", [f"{T}/r_{k}.png" for k in nrm], *uastc); make("art", [f"{T}/a_{k}.png" for k in art], *uastc)
    json.dump(dict(col=col, nrm=nrm, art=art, metres={k: v[1] for k, v in SCANS.items()}), open(os.path.join(o.out, "layers.json"), "w"), indent=1); print({f: round(os.path.getsize(os.path.join(o.out, f)) / 1e6, 2) for f in sorted(os.listdir(o.out)) if f.endswith(".ktx2")}, "MB")

if __name__ == "__main__": main()
