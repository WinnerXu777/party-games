"""Pictures that belong to one room: portraits, scrolls, a child's drawings, a page of an almanac. The courtyard has none of these, so they are new layers behind its own.

    python live/sheets.py --own ../master_room/sheets --tex TEX --node NPM --out OUT/tex

--own is a folder with square PNG files, one for each sheet; put as many small pictures on one sheet as fit, because every sheet costs a phone about 0.2 MB. 1024 x 1024 pixels are used. Where the alpha channel is above 0 lies gold leaf; leave it out if there is none.
The file name is the layer's name, so begin it with the room: master_papers.png. A line in the room's materials.json makes a material of it:

    "master_papers": {"col": "master_papers", "art": true, "bump": 0.3, "rough": [1.3, 0]}

furniture.picture() puts a piece of a sheet on a wall, a table or a scroll. OUT/tex takes the place of TEX in build.py and phone.py, and is the last word for shoot.js. OUT/tex/add is what the game needs besides the shared textures: col.ktx2, art.ktx2 and layers.json, whose `shared` says how
many layers of each kind are the courtyard's. In room.bin a higher number than those is a layer of `add`. The Ancestral Hall brings its own layers in the same way.
"""
import argparse, glob, json, os, shutil, stat, subprocess, sys
import numpy as np
from PIL import Image
from scipy.ndimage import sobel
HERE = os.path.dirname(os.path.abspath(__file__)); LIVE = os.path.abspath(os.path.join(HERE, "..", "..", "..", "live")); WEB = os.path.join(LIVE, "..", "web", "tex", "v1"); sys.path.insert(0, LIVE)
from materials import LUM, pack, save                                           # noqa: E402

def sheet(path, png, k, size=1024):
    """The two pictures of one layer: its colour, and its relief, roughness and gold. Paint is a little raised where it is light, as in materials.py."""
    im = Image.open(path); fit = lambda i, q: np.asarray(i.resize((q, q), Image.LANCZOS), np.float32) / 255; save(fit(im.convert("RGB"), size), f"{png}/c_{k}.png"); s = size // 2; g = fit(im.convert("RGB"), s); gold = fit(im.getchannel("A"), s) if im.mode == "RGBA" else np.zeros((s, s), np.float32)
    h = gold * 0.8 + 0.2 * (g @ LUM); x = -sobel(h, 1) * 0.9; y = sobel(h, 0) * 0.9; l = np.sqrt(x * x + y * y + 1); save(pack(x / l, y / l, 0.62 * (1 - gold) + 0.32 * gold, gold * 0.85), f"{png}/a_{k}.png")

def main():
    ap = argparse.ArgumentParser(); a = ap.add_argument; [a(f, required=True) for f in ("--own", "--tex", "--node", "--out")]; o = ap.parse_args(); png = os.path.join(o.out, "png"); add = os.path.join(o.out, "add"); os.makedirs(png, exist_ok=True); os.makedirs(add, exist_ok=True)
    tool = os.path.join(o.node, "node_modules", "basis_universal", "bin", "basisu"); os.chmod(tool, os.stat(tool).st_mode | stat.S_IXUSR); L = json.load(open(os.path.join(o.tex, "layers.json"))); own = sorted(glob.glob(os.path.join(o.own, "*.png"))); names = [os.path.basename(p)[:-4] for p in own]
    if not names: raise SystemExit(f"no PNG in {o.own}")
    if set(names) & set(L["col"]): raise SystemExit(f"the courtyard has a layer of that name: {set(names) & set(L['col'])}")
    for f in glob.glob(os.path.join(o.tex, "png", "*.png")): to = os.path.join(png, os.path.basename(f)); os.path.lexists(to) or os.symlink(os.path.abspath(f), to)
    [sheet(p, png, k) for p, k in zip(own, names)]; new = dict(L, col=L["col"] + names, art=L["art"] + names); json.dump(new, open(os.path.join(o.out, "layers.json"), "w"), indent=1); shutil.copy(os.path.join(WEB, "nrm.ktx2"), o.out)
    json.dump(dict(shared=dict(col=len(L["col"]), art=len(L["art"])), col=names, art=names), open(os.path.join(add, "layers.json"), "w"), indent=1)
    fine = ("-uastc", "-uastc_level", "1", "-uastc_rdo_l", "1.5", "-linear", "-ktx2_zstandard_level", "18")
    jobs = [subprocess.Popen([tool, "-ktx2", "-tex_type", "2darray", "-mipmap", *how, "-output_file", to, *sum((["-file", f"{png}/{q}_{k}.png"] for k in ks), [])], stdout=subprocess.DEVNULL) for to, q, ks, how in (
        (os.path.join(add, "col.ktx2"), "c", names, ("-q", "190", "-comp_level", "2")), (os.path.join(add, "art.ktx2"), "a", names, fine),
        (os.path.join(o.out, "col.ktx2"), "c", new["col"], ("-q", "190", "-comp_level", "1")), (os.path.join(o.out, "art.ktx2"), "a", new["art"], fine))]
    if any([j.wait() for j in jobs]): raise SystemExit("basisu failed")
    print(f"{len(names)} sheets: {', '.join(names)}; for the game {sum(os.path.getsize(os.path.join(add, f)) for f in os.listdir(add)) / 1e6:.2f} MB")

if __name__ == "__main__": main()
