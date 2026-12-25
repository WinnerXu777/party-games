"""The textures of the live Ancestral Hall: the shared scans, three more that an indoor room needs, the hall's painted pictures on eight sheets, and its carvings on three.

    python live/textures.py --tools T --scans SCANS --art LIVE/textures --carved LIVE --blend LIVE/ancestral_hall.blend --basisu PATH --out TEX

SCANS holds one folder per scan with its colour, _nor_gl_ and _arm_ picture (Poly Haven, CC0, 2k). LIVE is where ../carvings.py and ../build.py --live wrote.
"""
import argparse, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.dirname(os.path.dirname(HERE))]
from layout import ATLAS, CARVED, FILES, SHEETS  # noqa: E402
SCANS = {"old_plaster": ("grey_plaster_02", 2.4, 0), "old_wood": ("old_wood_floor", 2.2, 1), "linen": ("rough_linen", 0.30, 0), "paper": ("own_paper", 0.62, 0)}
ROUGH = {"hall_round": .5, "hall_tablets": .38, "hall_boards": .5, "hall_silk_b": .75}             # the rest is paper and cloth
GOLD = {"motto", "couplet_l", "couplet_r", "founder", "tablet_face", "tablet_blank", "spirit_money", "cobweb"}       # pictures whose fourth channel marks gold leaf, or the threads of the web


def paper(folder, S=1024):
    """Handmade mulberry paper: long fibres, thin and thick clouds, old folds and brown spots. (The Counting House draws the same.)"""
    rng = np.random.default_rng(7); f = Image.new("L", (S, S), 0); d = ImageDraw.Draw(f); cloud = lambda s: (lambda a: (a - a.mean()) / a.std())(gaussian_filter(rng.standard_normal((S, S)), s, mode="wrap")); os.makedirs(folder, exist_ok=True); name = os.path.join(folder, os.path.basename(folder))
    for _ in range(5200):
        p = rng.random(2) * S; a = rng.random() * 6.283; bend = rng.normal() * .05; pts = []
        for _ in range(rng.integers(5, 16)): pts.append(p.copy()); a += bend + rng.normal() * .12; p = p + 7 * np.array([np.cos(a), np.sin(a)])
        ink = int(rng.integers(70, 255)); [d.line([(x + ox, y + oy) for x, y in pts], fill=ink) for ox in (-S, 0, S) for oy in (-S, 0, S)]
    fibre = gaussian_filter(np.asarray(f, np.float32) / 255, .7, mode="wrap"); g = Image.new("L", (S, S), 0); d = ImageDraw.Draw(g)
    for _ in range(11): a = np.array([rng.random() * S, rng.random() * S]); b = a + rng.normal(size=2) * 330; [d.line([(a[0] + ox, a[1] + oy), (b[0] + ox, b[1] + oy)], fill=255, width=2) for ox in (-S, 0, S) for oy in (-S, 0, S)]
    fold = gaussian_filter(np.asarray(g, np.float32) / 255, 2.2, mode="wrap") * 2; thick = cloud(26) * .5 + cloud(7) * .3; spot = np.clip(cloud(9) - 2.1, 0, 1); c = np.array([.86, .77, .58]) * (1 + .05 * thick + .13 * (fibre - fibre.mean()) - .10 * fold)[..., None] * (1 - spot[..., None] * np.array([.12, .24, .36])); h = .55 * fibre + .2 * thick - fold * .9
    dx, dy = [(np.roll(h, -1, k) - np.roll(h, 1, k)) * 2.2 for k in (1, 0)]; l = np.sqrt(dx * dx + dy * dy + 1); u8 = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)); rough = np.clip(.86 + .05 * thick, 0, 1); u8(c).save(name + "_diff_1k.jpg", quality=95); u8(np.dstack([-dx / l, dy / l, 1 / l]) * .5 + .5).save(name + "_nor_gl_1k.jpg", quality=95); u8(np.dstack([np.ones_like(rough), rough, np.zeros_like(rough)])).save(name + "_arm_1k.jpg", quality=95)

def table_tops(blend, out):
    """The three table tops seen from straight above, with their dust, rings and wax: photographed from the hall itself, because they are painted by the material and not by a picture."""
    import bpy
    from ancestral_hall.carvings import photograph
    from ancestral_hall.surfaces import TOPS
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(blend)); sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 0; sc.render.film_transparent = True; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGB"; sc.render.dither_intensity = 0; sc.view_settings.look = "None"; sc.view_settings.exposure = 0; sc.render.use_compositing = False
    cam = bpy.data.objects.new("over", bpy.data.cameras.new("over")); cam.data.type = "ORTHO"; sc.collection.objects.link(cam); sc.camera = cam
    for name, (W, D, H) in TOPS.items():
        m = bpy.data.materials[name + "_top"]; ob = next(o for o in bpy.data.objects if o.type == "MESH" and m.name in o.data.materials)
        for o in bpy.data.objects: o.hide_render = o is not ob
        cam.matrix_world = ob.matrix_world.copy(); cam.location = ob.matrix_world @ __import__("mathutils").Vector((0, 0, H + 1)); cam.data.ortho_scale = max(W, D); sc.render.resolution_x, sc.render.resolution_y = 2048, round(2048 * D / W); photograph(m, "colour", os.path.join(out, name + "_top.png"), 8, [ob])

def web(path, S=1024):
    """A dusty cobweb: left is the corner it hangs from, right its open edge. The fourth channel says where there is thread (`"cut"` in materials.json)."""
    rng = np.random.default_rng(12); i = Image.new("L", (S * 2, S * 2), 0); d = ImageDraw.Draw(i); q = 2 * S; ray = np.sort(np.r_[0.01, (np.arange(1, 13) + rng.uniform(-.3, .3, 12)) / 13, 0.99]); at = lambda u, v: (u * q, (1 - v) * q)
    for v in ray: w = rng.normal(0, .006, 9); d.line([at(u, v + w[j]) for j, u in enumerate(np.linspace(0, 1, 9))], fill=int(rng.integers(150, 235)), width=int(rng.integers(5, 10)))
    for u in np.cumsum(rng.uniform(.028, .060, 40)) + .05:
        for a, b in zip(ray[:-1], ray[1:]):
            if u > 1.02 or rng.random() < .10 + .25 * u: continue
            p, r = u + rng.normal(0, .006, 2); s = rng.uniform(.012, .030) * (1 + u); t = np.linspace(0, 1, 9); d.line([at(p + (r - p) * k - s * 4 * k * (1 - k), a + (b - a) * k) for k in t], fill=int(rng.integers(90, 200)), width=int(rng.integers(3, 7)))
    m = np.asarray(i.resize((S, S), Image.BOX), np.float32) / 255; n = lambda s: (lambda a: (a - a.mean()) / a.std())(gaussian_filter(rng.standard_normal((S, S)), s)); m = np.clip(m + gaussian_filter(m, 5) * .55 + np.clip(n(16) + .5 * n(4) - 1.0, 0, 1) * .30 * (gaussian_filter(m, 9) > .05), 0, 1); c = np.array([.60, .57, .51]) * (1 + .10 * n(12))[..., None]
    Image.fromarray((np.clip(np.dstack([c, m]), 0, 1) * 255 + .5).astype(np.uint8), "RGBA").save(path)


def pictures(art, out, S=2048):
    """Put the painted pictures where layout.py says. The fourth channel says where there is gold."""
    os.makedirs(out, exist_ok=True)
    for t in SHEETS:
        c = Image.new("RGB", (S, S), (70, 60, 46)); g = Image.new("L", (S, S), 0); m = S // 128
        for k, (n, x, y, w, h) in ATLAS.items():
            if n != t: continue
            i = Image.open(os.path.join(out if k.endswith("_top") or k == "cobweb" else art, FILES.get(k, k) + ".png")); a, b, p, q = round(x * S), round(y * S), round(w * S), round(h * S); rgb = i.convert("RGB").resize((p, q), Image.LANCZOS); sx = 0 if x == 0 else m; sy = 0 if y == 0 else m
            c.paste(rgb.resize((p + 2 * sx, q + 2 * sy), Image.BILINEAR), (a - sx, b - sy)); c.paste(rgb, (a, b)); k in GOLD and i.mode == "RGBA" and g.paste(i.getchannel("A").resize((p, q), Image.LANCZOS), (a, b))
        Image.merge("RGBA", (*c.split(), g)).save(os.path.join(out, t + ".png"))


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--tools", "--scans", "--art", "--carved", "--blend", "--basisu", "--out")]; ap.add_argument("--relief", type=int, default=512); o, rest = ap.parse_known_args(); sys.path.insert(0, os.path.abspath(o.tools)); import materials as M
    M.SCANS.update(SCANS); M.ART = {t: t for t in (*SHEETS, *CARVED)}; M.HARD = {t: ROUGH.get(t, .85) for t in SHEETS}; P = os.path.join(o.out, "pictures"); os.makedirs(P, exist_ok=True)
    if not os.path.exists(os.path.join(o.scans, "own_paper")): paper(os.path.join(o.scans, "own_paper"))
    if not os.path.exists(os.path.join(P, "altar_table_top.png")): table_tops(o.blend, P)
    web(os.path.join(P, "cobweb.png")); pictures(o.art, P); [Image.open(os.path.join(o.carved, k + ".png")).save(os.path.join(P, k + ".png")) for k in CARVED]; plain = M.save
    def save(a, path):                                                # the carvings bring their own directions, measured on the full relief
        k = os.path.basename(path)[2:-4]
        if os.path.basename(path).startswith("a_") and k in CARVED: Image.merge("RGBA", [c.resize((512, 512), Image.BOX) for c in Image.open(os.path.join(o.carved, k + "_n.png")).split()]).save(path)
        else: plain(a, path)
    M.save = save; sys.argv = ["materials.py", "--scans", o.scans, "--art", P, "--basisu", o.basisu, "--out", o.out, "--relief", str(o.relief), *rest]; M.main()

if __name__ == "__main__": main()
