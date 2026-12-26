"""The room's painted pictures on two sheets of 1024 pixels, for ../family_house/live/sheets.py.

    python pictures.py --art OUT/textures --scans SCANS --out sheets

OUT/textures is what ../counting_house/build.py paints. SCANS needs old_wood_floor for the scratched boards, as in the full version; without it they get a plain brown."""
import argparse, glob, os, sys
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE]
from layout import ATLAS, FILES, GOLD                                             # noqa: E402
import importlib.util
def full(name): s = importlib.util.spec_from_file_location("full_" + name, os.path.join(HERE, "..", "counting_house", "live", name + ".py")); m = importlib.util.module_from_spec(s); L = sys.modules.pop("layout", None); sys.path.insert(0, os.path.dirname(s.origin)); s.loader.exec_module(m); sys.path.pop(0); sys.modules["layout"] = L; return m

def main():
    ap = argparse.ArgumentParser(); a = ap.add_argument; [a(f, required=True) for f in ("--art", "--out")]; a("--scans", default=""); o = ap.parse_args(); S = 1024; os.makedirs(o.out, exist_ok=True); T = full("textures"); web = os.path.join(o.art, "cobweb.png"); os.path.exists(web) or T.web(web); wood = glob.glob(os.path.join(o.scans, "old_wood_floor", "*_diff_*"))
    for t in sorted({v[0] for v in ATLAS.values()}):
        c = Image.new("RGB", (S, S), (70, 60, 46)); g = Image.new("L", (S, S), 0)
        for k, (n, x, y, w, h) in ATLAS.items():
            if n != t: continue
            i = Image.open(os.path.join(o.art, FILES.get(k, k) + ".png"))
            if k == "scratched_boards" and wood: i = T.scratched(i, wood[0])
            a, b, p, q = round(x * S), round(y * S), round(w * S), round(h * S); m = 4; rgb = i.convert("RGB").resize((p, q), Image.LANCZOS); sx = 0 if p == S else m
            c.paste(rgb.resize((p + 2 * sx, q + 2 * m), Image.BILINEAR), (a - sx, b - m)); c.paste(rgb, (a, b))
            if k in GOLD and i.mode == "RGBA" and i.getchannel("A").getextrema()[0] < 250: g.paste(i.getchannel("A").resize((p, q), Image.LANCZOS), (a, b))
        im = Image.merge("RGBA", (*c.split(), g)) if g.getbbox() else c; im.save(os.path.join(o.out, t + ".png")); print(t, im.mode)

if __name__ == "__main__": main()
