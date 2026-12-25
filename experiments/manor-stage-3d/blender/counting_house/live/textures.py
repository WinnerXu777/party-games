"""The textures of the live Counting House: the shared scans, four more that an indoor room needs, and its own painted pictures gathered into six big ones.

    python textures.py --tools ../../../live --scans SCANS --art /tmp/ch/textures --basisu PATH --out TEX

SCANS holds one folder per scan with its _diff_, _nor_gl_ and _arm_ picture (Poly Haven, CC0, 2k). Paper and the cut side of a block of paper are drawn here.
"""
import argparse, glob, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from layout import ATLAS, FILES, TEXTURES  # noqa: E402
SCANS = {"old_plaster": ("grey_plaster_02", 2.4, 0), "old_wood": ("old_wood_floor", 2.2, 1), "linen": ("rough_linen", 0.30, 0), "paper": ("own_paper", 0.62, 0), "pages": ("own_pages", 0.12, 0)}
ROUGH = {"ch_round": .5, "ch_signs": .42, "ch_tall": .5}             # pages, labels and tags are paper


def _save(folder, colour, height, rough, bump):
    os.makedirs(folder, exist_ok=True); n = os.path.basename(folder); u8 = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
    dx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) * bump; dy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) * bump; l = np.sqrt(dx * dx + dy * dy + 1)
    u8(colour).save(f"{folder}/{n}_diff_1k.jpg", quality=95); u8(np.dstack([-dx / l, dy / l, 1 / l]) * .5 + .5).save(f"{folder}/{n}_nor_gl_1k.jpg", quality=95); u8(np.dstack([np.ones_like(rough), rough, np.zeros_like(rough)])).save(f"{folder}/{n}_arm_1k.jpg", quality=95)

def paper(folder, S=1024):
    """Handmade mulberry paper: long fibres, thin and thick clouds, old folds and brown spots."""
    rng = np.random.default_rng(7); f = Image.new("L", (S, S), 0); d = ImageDraw.Draw(f); cloud = lambda s: (lambda a: (a - a.mean()) / a.std())(gaussian_filter(rng.standard_normal((S, S)), s, mode="wrap"))
    for _ in range(5200):
        p = rng.random(2) * S; a = rng.random() * 6.283; bend = rng.normal() * .05; pts = []
        for _ in range(rng.integers(5, 16)): pts.append(p.copy()); a += bend + rng.normal() * .12; p = p + 7 * np.array([np.cos(a), np.sin(a)])
        for ox in (-S, 0, S):
            for oy in (-S, 0, S): d.line([(x + ox, y + oy) for x, y in pts], fill=int(rng.integers(70, 255)))
    fibre = gaussian_filter(np.asarray(f, np.float32) / 255, .7, mode="wrap"); fold = np.zeros((S, S), np.float32); g = Image.new("L", (S, S), 0); d = ImageDraw.Draw(g)
    for _ in range(11):
        a = np.array([rng.random() * S, rng.random() * S]); b = a + rng.normal(size=2) * 330
        for ox in (-S, 0, S):
            for oy in (-S, 0, S): d.line([(a[0] + ox, a[1] + oy), (b[0] + ox, b[1] + oy)], fill=255, width=2)
    fold = gaussian_filter(np.asarray(g, np.float32) / 255, 2.2, mode="wrap") * 2; thick = cloud(26) * .5 + cloud(7) * .3; spot = np.clip(cloud(9) - 2.1, 0, 1)
    v = 1 + .05 * thick + .13 * (fibre - fibre.mean()) - .10 * fold; c = np.array([.86, .77, .58]) * v[..., None] * (1 - spot[..., None] * np.array([.12, .24, .36])); _save(folder, c, .55 * fibre + .5 * thick * .4 - fold * .9, np.clip(.86 + .05 * thick, 0, 1).astype(np.float32), 2.2)

def pages(folder, S=1024):
    """Hundreds of thin leaves seen from the side. Seen from a step away single leaves are finer than a pixel, so the uneven bundles, gaps and thumb marks have to say that this is paper."""
    rng = np.random.default_rng(3); noise = lambda s: (lambda a: a / a.std())(gaussian_filter(rng.standard_normal((S, S)), s, mode="wrap"))
    def cuts(lo, hi):
        y, e = 0.0, []
        while y < S - lo: e.append(y); y += rng.uniform(lo, hi)
        return np.array(e)
    def strips(e, row): i = np.clip(np.searchsorted(e, row, side="right") - 1, 0, len(e) - 1); w = np.append(e[1:], S)[i] - e[i]; return i, (row - e[i]) / w, w
    row = np.arange(S)[:, None] + 2.4 * noise((40, 110)) + .7 * noise((10, 50)); row = np.clip(row % S, 0, S - 1e-3); leaf, bundle = cuts(2.4, 4.6), cuts(9, 34); i, t, _ = strips(leaf, row); j, u, w = strips(bundle, row); out, tone, deep = rng.random(len(leaf)), rng.random(len(bundle)), rng.random(len(bundle)) ** 2
    h = np.sin(np.clip(t, 0, 1) * np.pi) ** .5 * (.4 + .6 * out[i]); gap = np.exp(-(np.minimum(u, 1 - u) * w / 1.3) ** 2) * (.35 + .65 * deep[j]); thumb = np.clip(noise((60, 45)) - .7, 0, 2)
    v = (.62 + .38 * h) * (.80 + .28 * tone[j]) * (1 - .72 * gap) * (1 - .22 * thumb); _save(folder, np.array([.80, .74, .60]) * v[..., None], .5 * h - 1.4 * gap + .5 * tone[j], np.full((S, S), .92, np.float32), 1.1)

def scratched(marks, wood):
    """Tally marks cut into old boards: pale wood in every scratch."""
    w = Image.open(wood).convert("RGB").resize((marks.width, marks.width)).rotate(90); b = np.vstack([np.asarray(w, np.float32)] * 2)[:marks.height] / 255; g = b.mean(-1, keepdims=True); b = np.array([.30, .20, .13]) * (g / g.mean()) ** 1.3; k = np.asarray(marks.convert("L"), np.float32)[..., None] / 255
    return Image.fromarray((np.clip(b * (1 - k) + np.array([.78, .63, .44]) * k, 0, 1) * 255).astype(np.uint8))

def pictures(art, out, wood, S=2048):
    """Put the painted pictures where layout.py says. The fourth channel says where there is gold."""
    os.makedirs(out, exist_ok=True)
    for t in TEXTURES:
        c = Image.new("RGB", (S, S), (70, 60, 46)); g = Image.new("L", (S, S), 0)
        for k, (n, x, y, w, h) in ATLAS.items():
            if n != t: continue
            i = Image.open(os.path.join(art, FILES.get(k, k) + ".png")); m = S // 128
            if k == "scratched_boards": i = scratched(i, wood)
            a, b, p, q = round(x * S), round(y * S), round(w * S), round(h * S); rgb = i.convert("RGB").resize((p, q), Image.LANCZOS); sx = 0 if x == 0 else m
            c.paste(rgb.resize((p + 2 * sx, q + 2 * m), Image.BILINEAR, box=(0, 0, p, q)), (a - sx, b - m)); c.paste(rgb, (a, b))
            if i.mode == "RGBA" and i.getchannel("A").getextrema()[0] < 250 and k in ("motto", "sign", "couplet_l", "couplet_r", "tally_face"): g.paste(i.getchannel("A").resize((p, q), Image.LANCZOS), (a, b))
        Image.merge("RGBA", (*c.split(), g)).save(os.path.join(out, t + ".png"))


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--tools", "--scans", "--art", "--basisu", "--out")]; o, rest = ap.parse_known_args(); sys.path.insert(0, os.path.abspath(o.tools)); import materials as M
    M.SCANS.update(SCANS); M.ART = {t: t for t in TEXTURES}; M.HARD = {t: ROUGH.get(t, .85) for t in TEXTURES}
    for n, make in (("own_paper", paper), ("own_pages", pages)):
        if not os.path.exists(os.path.join(o.scans, n)): make(os.path.join(o.scans, n))
    pictures(o.art, os.path.join(o.out, "pictures"), glob.glob(os.path.join(o.scans, "old_wood_floor", "*_diff_*"))[0]); sys.argv = ["materials.py", "--scans", o.scans, "--art", os.path.join(o.out, "pictures"), "--basisu", o.basisu, "--out", o.out, *rest]; M.main()

if __name__ == "__main__": main()
