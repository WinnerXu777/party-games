"""Midnight Manor, Opera Stage (戏台) as a 3D scene.

Run headless with Blender's Python module (pip install bpy):

    python build_stage.py --out ../ [--render previews/]

Writes stage.glb (the scene), meta.json (spawn points, lights, walkable area,
colliders) and optionally still renders. Everything is procedural: no external
assets. Units are metres. Blender axes: +X east, +Y north (the stage is north),
+Z up. The glTF exporter converts to Y-up.
"""
import bpy, bmesh, math, json, os, sys, random, argparse, tempfile
from mathutils import Vector, Matrix, noise
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument("--out", required=True)
ap.add_argument("--render", default=None)
ap.add_argument("--samples", type=int, default=48)
ap.add_argument("--res", type=int, default=960)
ap.add_argument("--only", default=None)
ap.add_argument("--pano", default=None, help="comma list of spawn names to render as equirect panoramas")
ap.add_argument("--depth", default=None, help="comma list (or 'all') of spawn names to render as 16-bit depth panoramas (depth_<name>.png)")
args = ap.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])

bpy.ops.wm.read_factory_settings(use_empty=True)
OUT = os.path.abspath(args.out)
TEX = tempfile.mkdtemp(prefix="stagetex_")
rng = random.Random(7)
H = 1.02  # stage deck height

# ---------------------------------------------------------------- textures
def save(arr, name):
    arr = np.clip(arr, 0, 1)
    Image.fromarray((arr * 255).astype(np.uint8)).save(os.path.join(TEX, name))
    return os.path.join(TEX, name)

def hexrgb(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])


def fnoise(n, beta=2.0, seed=0, ax=1.0, ay=1.0):
    """Tileable 1/f^beta noise in 0..1 (anisotropic via ax, ay)."""
    r = np.random.default_rng(seed)
    f = np.fft.fftfreq(n)[:, None] * ay; g = np.fft.fftfreq(n)[None, :] * ax
    k = np.sqrt(f ** 2 + g ** 2); k[0, 0] = 1.0
    x = np.fft.ifft2(np.fft.fft2(r.standard_normal((n, n))) / k ** (beta / 2)).real
    return (x - x.min()) / (x.max() - x.min())

def sstep(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def normal_from(h, strength):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    nrm = np.dstack([-dx * strength, dy * strength, np.ones_like(h)])
    nrm /= np.linalg.norm(nrm, axis=2, keepdims=True)
    return nrm * 0.5 + 0.5

def pbr(name, color, height, rough, nstr=40.0):
    """Write base colour (sRGB jpg), tangent-space normal (+Y up) and packed ORM (G = roughness)."""
    c = save(color, name + "_c.jpg"); nrm = save(normal_from(height, nstr), name + "_n.png")
    orm = save(np.dstack([np.ones_like(rough), rough, np.zeros_like(rough)]), name + "_orm.jpg")
    return dict(color=c, normal=nrm, orm=orm)

def pbr_stone(n=1024, slabs=6):
    r = np.random.default_rng(3)
    yy, xx = np.mgrid[0:n, 0:n]
    sx = (xx * slabs / n) % 1.0; sy = (yy * slabs / n) % 1.0
    d = np.minimum(np.minimum(sx, 1 - sx), np.minimum(sy, 1 - sy))
    ids = np.minimum(yy * slabs // n, slabs - 1) * slabs + np.minimum(xx * slabs // n, slabs - 1); tone = r.random(slabs * slabs)[ids]; lift = r.random(slabs * slabs)[ids]
    micro = fnoise(n, 2.4, 1); mid = fnoise(n, 3.0, 2); big = fnoise(n, 3.6, 4)
    grout = 1 - sstep(d, 0.006, 0.028)
    h = sstep(d, 0.0, 0.05) * 0.8 + 0.13 * micro + 0.06 * mid + 0.04 * lift - 0.1 * grout
    col = hexrgb("#b0aa9c")[None, None, :] * (0.84 + 0.24 * tone[..., None]) * (0.86 + 0.26 * big[..., None]) * (0.88 + 0.22 * micro[..., None])
    col = col * (1 + 0.06 * (tone[..., None] - 0.5) * np.array([1, 0, -1.2])[None, None, :])
    stain = sstep(mid, 0.55, 0.9) * 0.25
    col = col * (1 - stain[..., None]) + stain[..., None] * hexrgb("#4d5a3c")
    col = col * (1 - grout[..., None] * 0.4) + grout[..., None] * hexrgb("#262b20") * 0.3
    rough = 0.5 + 0.3 * micro - 0.15 * stain
    return pbr("stone", col, h, rough, 55)

def pbr_planks(n=1024, planks=8):
    r = np.random.default_rng(5); w = n // planks
    yy, xx = np.mgrid[0:n, 0:n]; pid = xx // w; u = (xx % w) / w
    grain = fnoise(n, 2.6, 6, ax=1.0, ay=0.045); fine = fnoise(n, 1.6, 7, ax=1.0, ay=0.03); mot = fnoise(n, 3.2, 8)
    tone = r.random(planks)[pid]; off = r.random(planks)[pid] * 40
    ring = 0.5 + 0.5 * np.sin((u * (7 + 6 * tone) + grain * 9 + off) * 6.2832)
    gap = 1 - sstep(np.minimum(u, 1 - u), 0.0, 0.018)
    joint = np.zeros((n, n))
    for pidx in range(planks):
        jy = int(r.integers(80, n - 80)); joint[jy:jy + 3, pidx * w:(pidx + 1) * w] = 1.0
    base = hexrgb("#a07445")[None, None, :]
    col = base * (0.55 + 0.7 * tone[..., None] * 0.5 + 0.35 * ring[..., None] * 0.6) * (0.85 + 0.3 * mot[..., None])
    col = col * (1 - 0.82 * np.maximum(gap, joint)[..., None])
    h = 0.35 * ring + 0.35 * fine - 0.8 * np.maximum(gap, joint)
    return pbr("planks", col, h, 0.42 + 0.3 * grain - 0.18 * np.maximum(gap, joint), 18)

def pbr_roof(n=1024):
    yy, xx = np.mgrid[0:n, 0:n]; x = xx / n; y = yy / n
    rib = 0.5 + 0.5 * np.cos(x * 6.2832 * 14)               # cover/pan tile ribs along the slope
    ry = (y * 6) % 1.0
    lap = sstep(ry, 0.0, 0.16) * (1 - 0.35 * ry)           # overlapping courses
    micro = fnoise(n, 2.2, 11); streak = fnoise(n, 2.8, 12, ax=1.0, ay=0.12); lich = fnoise(n, 3.4, 13)
    h = 0.55 * rib * (0.6 + 0.4 * lap) + 0.35 * lap + 0.15 * micro
    shade = (0.38 + 0.62 * rib) * (0.55 + 0.45 * lap)
    col = hexrgb("#4a525a")[None, None, :] * shade[..., None] * (0.8 + 0.4 * micro[..., None]) * (0.85 + 0.3 * streak[..., None])
    lc = sstep(lich, 0.62, 0.85) * 0.35
    col = col * (1 - lc[..., None]) + lc[..., None] * hexrgb("#6b7c55") * shade[..., None]
    return pbr("roof", col, h, 0.62 + 0.3 * micro - 0.15 * lc, 60)

def pbr_plaster(n=1024):
    micro = fnoise(n, 2.0, 21); mid = fnoise(n, 3.0, 22); streak = fnoise(n, 2.6, 23, ax=1.0, ay=0.08)
    col = hexrgb("#928d80")[None, None, :] * (0.8 + 0.3 * mid[..., None]) * (0.9 + 0.15 * micro[..., None])
    st = sstep(streak, 0.55, 0.9) * 0.4
    col = col * (1 - st[..., None]) + st[..., None] * hexrgb("#3d3a33")
    return pbr("plaster", col, 0.5 * micro + 0.3 * mid, 0.9 - 0.1 * st, 28)

def pbr_ground(n=1024):
    a = fnoise(n, 2.6, 31); b = fnoise(n, 1.8, 32); c = fnoise(n, 3.4, 33); g = fnoise(n, 1.2, 34)
    moss = sstep(a, 0.4, 0.7); soil = sstep(c, 0.5, 0.8)
    col = hexrgb("#1c3321")[None, None, :] * (0.6 + 0.8 * b[..., None]) * moss[..., None] + hexrgb("#2e2518")[None, None, :] * (1 - moss[..., None]) * (0.6 + 0.8 * b[..., None])
    col = col * (1 - 0.3 * soil[..., None]) + soil[..., None] * 0.3 * hexrgb("#3a3a30")
    col *= (0.85 + 0.3 * g[..., None])
    return pbr("ground", col, 0.5 * b + 0.5 * g, 0.9 - 0.2 * moss, 45)

def pbr_rock(n=1024):
    a = fnoise(n, 2.4, 41); b = fnoise(n, 1.8, 42); c = fnoise(n, 3.2, 43)
    ridge = 1 - np.abs(2 * a - 1)
    lich = sstep(c, 0.55, 0.8) * 0.5
    col = hexrgb("#757a78")[None, None, :] * (0.65 + 0.5 * ridge[..., None]) * (0.85 + 0.3 * b[..., None])
    col = col * (1 - lich[..., None]) + lich[..., None] * hexrgb("#4a6a3a") * 0.9
    return pbr("rock", col, 0.7 * ridge + 0.3 * b, 0.85, 70)

def pbr_bark(n=512):
    a = fnoise(n, 2.2, 51, ax=1.0, ay=0.05); b = fnoise(n, 1.6, 52, ax=1.0, ay=0.15)
    ridge = 1 - np.abs(2 * a - 1)
    col = hexrgb("#3d2c20")[None, None, :] * (0.4 + 0.9 * ridge[..., None]) * (0.8 + 0.4 * b[..., None])
    return pbr("bark", col, ridge, 0.9, 50)

def pbr_wood(n=512, hexc="#4a2c18", name="wood"):
    grain = fnoise(n, 2.6, 61, ax=1.0, ay=0.05); fine = fnoise(n, 1.5, 62, ax=1.0, ay=0.03)
    ring = 0.5 + 0.5 * np.sin((grain * 12) * 6.2832)
    col = hexrgb(hexc)[None, None, :] * (0.9 + 0.7 * ring[..., None] * 0.7) * (0.85 + 0.3 * fine[..., None])
    return pbr(name, col, 0.4 * ring + 0.3 * fine, 0.5 + 0.2 * grain, 14)

def pbr_cloth(hexc, name, n=512):
    yy, xx = np.mgrid[0:n, 0:n]; weave = 0.5 + 0.25 * np.sin(xx * 6.2832 / 4) + 0.25 * np.sin(yy * 6.2832 / 4)
    mot = fnoise(n, 2.4, 71)
    col = hexrgb(hexc)[None, None, :] * (0.7 + 0.35 * weave[..., None]) * (0.88 + 0.24 * mot[..., None])
    return pbr(name, col, weave * 0.5 + 0.2 * mot, 0.88, 24)

def tex_screen(w=1024, h=640):
    r = np.random.default_rng(11)
    yy = np.linspace(0, 1, h)[:, None]
    sky = hexrgb("#f1d9a0")[None, None, :] * (1 - yy[..., None]) + hexrgb("#f5ead0")[None, None, :] * yy[..., None]
    img = np.repeat(sky, w, 1)
    x = np.arange(w) / w * 6.28318
    cx, cy = int(w * 0.68), int(h * 0.30); rad = int(h * 0.12)
    Y, X = np.ogrid[:h, :w]
    mask = (X - cx) ** 2 + (Y - cy) ** 2 < rad ** 2
    img[mask] = hexrgb("#c23a2a")
    for layer, (col, base, amp) in enumerate([("#8f8a7a", 0.58, 0.10), ("#5d6258", 0.70, 0.12), ("#2d332f", 0.84, 0.10)]):
        prof = base * h - amp * h * sum(np.sin(x * k + r.random() * 6.28) / k for k in (1, 2, 3, 5))
        for xi in range(w):
            top = int(prof[xi]); img[top:, xi] = hexrgb(col)
        band = np.clip(1 - np.abs(np.arange(h)[:, None] - (base * h + 0.12 * h)) / (0.05 * h), 0, 1) * 0.25
        img = img * (1 - band[..., None]) + hexrgb("#f5ead0") * band[..., None]
    # pine branch silhouette, left
    d = Image.fromarray((img * 255).astype(np.uint8)); dr = ImageDraw.Draw(d)
    dr.line([(0, int(h * 0.12)), (int(w * 0.28), int(h * 0.26))], fill=(40, 30, 24), width=9)
    for i in range(6):
        sx = int(w * (0.04 + 0.04 * i)); sy = int(h * (0.13 + 0.02 * i))
        for a in (-0.5, 0.0, 0.5):
            dr.line([(sx, sy), (sx + 40, sy + 30 + 50 * a)], fill=(34, 64, 40), width=5)
    dr.rectangle([6, 6, w - 7, h - 7], outline=(217, 164, 65), width=8)
    return save(np.asarray(d) / 255.0, "screen.jpg")

def tex_plaque(w=512, h=192):
    img = Image.new("RGB", (w, h), (74, 16, 14)); d = ImageDraw.Draw(img)
    d.rectangle([5, 5, w - 6, h - 6], outline=(217, 164, 65), width=6)
    try:
        f = ImageFont.truetype("/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc", 128)
        tw = d.textlength("戏台", font=f); d.text(((w - tw) / 2, 22), "戏台", font=f, fill=(233, 189, 90))
    except Exception:
        pass
    return save(np.asarray(img) / 255.0, "plaque.jpg")

# --------------------------------------------------------------- materials
def lin(c):
    c = np.asarray(hexrgb(c) if isinstance(c, str) else c)
    return tuple(float(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c)

MATS = {}
def mk(name, color="#ffffff", tex=None, scale=2.0, rough=0.6, metal=0.0, emit=None, emit_tex=False, double=False, smooth=False,
       emit_strength=1.0, coat=0.0, sheen=0.0, nstr=1.0, spec=0.5):
    """tex: a pbr() dict (colour + normal + ORM) or a path to a plain emissive/colour image."""
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = rough; bsdf.inputs["Metallic"].default_value = metal
    bsdf.inputs["Base Color"].default_value = (*lin(color), 1)
    if coat: bsdf.inputs["Coat Weight"].default_value = coat; bsdf.inputs["Coat Roughness"].default_value = 0.12
    if sheen: bsdf.inputs["Sheen Weight"].default_value = sheen; bsdf.inputs["Sheen Roughness"].default_value = 0.5
    def img(path, cs):
        im = nt.nodes.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(path); im.image.colorspace_settings.name = cs
        im.interpolation = "Smart"; return im
    if isinstance(tex, dict):
        c = img(tex["color"], "sRGB"); nt.links.new(c.outputs["Color"], bsdf.inputs["Base Color"])
        n = img(tex["normal"], "Non-Color"); nm = nt.nodes.new("ShaderNodeNormalMap"); nm.inputs["Strength"].default_value = nstr
        nt.links.new(n.outputs["Color"], nm.inputs["Color"]); nt.links.new(nm.outputs["Normal"], bsdf.inputs["Normal"])
        o = img(tex["orm"], "Non-Color"); sp = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(o.outputs["Color"], sp.inputs["Color"]); nt.links.new(sp.outputs["Green"], bsdf.inputs["Roughness"]); nt.links.new(sp.outputs["Blue"], bsdf.inputs["Metallic"])
    elif tex:
        im = img(tex, "sRGB"); nt.links.new(im.outputs["Color"], bsdf.inputs["Base Color"])
        if emit_tex:
            nt.links.new(im.outputs["Color"], bsdf.inputs["Emission Color"]); bsdf.inputs["Emission Strength"].default_value = emit_strength
    if emit and not emit_tex:
        bsdf.inputs["Emission Color"].default_value = (*lin(emit), 1); bsdf.inputs["Emission Strength"].default_value = emit_strength
    m.use_backface_culling = not double
    MATS[name] = dict(mat=m, scale=scale, smooth=smooth)
    return name

mk("stone", tex=pbr_stone(), scale=4.0, nstr=1.4)
mk("planks", tex=pbr_planks(), scale=2.0, nstr=0.8)
mk("roof", tex=pbr_roof(), scale=2.0, nstr=1.2)
mk("moss", tex=pbr_ground(), scale=6.0)
mk("plaster", tex=pbr_plaster(), scale=3.0)
mk("rock", tex=pbr_rock(), scale=2.5, smooth=True)
mk("bark", tex=pbr_bark(), scale=1.5)
mk("wood", tex=pbr_wood(), scale=1.2)
mk("redwood", tex=pbr_wood(hexc="#4d1a14", name="redwood"), scale=1.2)
mk("screen", tex=tex_screen(), rough=0.7, emit_tex=True, emit_strength=0.03)
mk("plaque", tex=tex_plaque(), rough=0.4, emit_tex=True, emit_strength=0.12)
mk("red", "#8e1d17", rough=0.28, coat=0.9)                 # lacquer
mk("gold", "#d6a23a", rough=0.28, metal=1.0)
mk("brass", "#9c7a35", rough=0.4, metal=1.0)
mk("cream", "#e6dcc3", rough=0.35, coat=0.4)               # glazed porcelain
mk("dark", "#1c1a1a", rough=0.7)
mk("water", "#050f12", rough=0.03)
mk("leaf", "#1f4a2a", rough=0.75, smooth=True, double=True)
mk("leaf2", "#2f6a38", rough=0.75, smooth=True, double=True)
mk("bamboo", "#5d8f4a", rough=0.5, coat=0.3)
mk("lantern", "#7a1608", rough=0.45, emit="#ff4a10", emit_strength=3.2, smooth=True, double=True)
mk("paper", "#f2dfb4", rough=0.9, emit="#ffb457", emit_strength=2.2, double=True)
mk("paint_green", "#245c4c", rough=0.45, coat=0.3)
mk("paint_blue", "#1f4a86", rough=0.45, coat=0.3)
mk("cloth_red", tex=pbr_cloth("#7a1810", "cl_red"), scale=1.0, double=True, sheen=0.8)
mk("cloth_gold", tex=pbr_cloth("#a8791f", "cl_gold"), scale=1.0, double=True, sheen=0.8)
mk("cloth_blue", tex=pbr_cloth("#244c96", "cl_blue"), scale=1.0, double=True, sheen=0.6)
mk("cloth_green", tex=pbr_cloth("#2a6c46", "cl_green"), scale=1.0, double=True, sheen=0.6)
mk("cloth_purple", tex=pbr_cloth("#5e3578", "cl_purple"), scale=1.0, double=True, sheen=0.6)

# --------------------------------------------------------------- builder
BM = {}
def bm_of(mat):
    if mat not in BM:
        BM[mat] = bmesh.new()
    return BM[mat]

def faces_of(verts):
    fs = set()
    for v in verts:
        for f in v.link_faces: fs.add(f)
    return fs

def xf(c, s=(1, 1, 1), rz=0.0, rx=0.0, ry=0.0):
    M = Matrix.Translation(c) @ Matrix.Rotation(rz, 4, "Z") @ Matrix.Rotation(ry, 4, "Y") @ Matrix.Rotation(rx, 4, "X")
    S = Matrix.Diagonal((s[0], s[1], s[2], 1.0))
    return M @ S

def smooth_set(mat, fs):
    if MATS[mat]["smooth"]:
        for f in fs: f.smooth = True

def cube_m(mat, M, mind, bevel=True):
    """Cube from matrix M (already scaled), edges bevelled so highlights catch like real edges."""
    bm = bm_of(mat)
    ret = bmesh.ops.create_cube(bm, size=1.0, matrix=M)
    fs = faces_of(ret["verts"]); w = min(0.022, 0.28 * mind)
    if bevel and w > 0.004:
        edges = list({e for f in fs for e in f.edges})
        r2 = bmesh.ops.bevel(bm, geom=edges, offset=w, offset_type="OFFSET", segments=2, profile=0.6, affect="EDGES")
        fs = {f for f in fs if f.is_valid} | {f for f in r2["faces"] if f.is_valid}
    return fs

def box(mat, c, s, rz=0.0, rx=0.0, ry=0.0, bevel=True):
    return cube_m(mat, xf(c, s, rz, rx, ry), min(s), bevel)

def cyl(mat, c, r, h, seg=16, r2=None, rz=0.0, rx=0.0, ry=0.0, caps=True):
    bm = bm_of(mat)
    ret = bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h, matrix=xf(c, (1, 1, 1), rz, rx, ry))
    fs = faces_of(ret["verts"]); smooth_set(mat, fs); return fs

def sph(mat, c, s, seg=14, rings=8, rz=0.0):
    bm = bm_of(mat)
    ret = bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=1.0, matrix=xf(c, s, rz))
    fs = faces_of(ret["verts"])
    for f in fs: f.smooth = True
    return fs

def beam(mat, p0, p1, w=0.1, w2=None):
    p0 = Vector(p0); p1 = Vector(p1); d = p1 - p0; L = d.length
    R = d.to_track_quat("Z", "Y").to_matrix().to_4x4()
    M = Matrix.Translation((p0 + p1) / 2) @ R @ Matrix.Diagonal((w, w2 or w, L, 1.0))
    return cube_m(mat, M, min(w, w2 or w), bevel=w >= 0.07)

CUSTOM_UV = set()   # faces whose UVs were set explicitly (bmesh face.tag is clobbered by operators like bevel)
def raw_mesh(mat, verts, faces, tag=False, uvs=None):
    bm = bm_of(mat); vs = [bm.verts.new(v) for v in verts]
    uvl = bm.loops.layers.uv.verify()
    fs = []
    for idx in faces:
        try: f = bm.faces.new([vs[i] for i in idx])
        except ValueError: continue
        if uvs:
            for l, i in zip(f.loops, idx): l[uvl].uv = uvs[i]
        if tag: CUSTOM_UV.add(f)
        fs.append(f)
    return fs

FIT = []
def fit(mat, fs, normal, x0, z0, w, h):
    """Map faces looking along `normal` onto the 0..1 texture rectangle."""
    FIT.append((mat, fs, Vector(normal), x0, z0, w, h))

def hip_roof(mat, cx, cy, z0, a, b, r, h, lift=0.6, p=1.7, th=0.3, n=44, ceiling="redwood"):
    uvs = {}
    top, bot = [], []
    def zf(x, y):
        tx = max(abs(x) - r, 0) / (a - r); ty = abs(y) / b
        t = max(tx, ty)
        z = z0 + h * (1 - t) ** p + lift * (abs(x) / a) ** 6 * (abs(y) / b) ** 6
        side = tx > ty
        L = math.hypot(a - r, h) if side else math.hypot(b, h)
        return z, ((y if side else x), t * L)
    for j in range(n + 1):
        for i in range(n + 1):
            x = -a + 2 * a * i / n; y = -b + 2 * b * j / n
            z, uv = zf(x, y)
            top.append((cx + x, cy + y, z)); bot.append((cx + x, cy + y, z - th)); uvs[len(top) - 1] = uv
    idx = lambda i, j: j * (n + 1) + i
    quads = [(idx(i, j), idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)) for j in range(n) for i in range(n)]
    verts = top + bot; off = len(top)
    faces = list(quads)
    rim = [(i, 0) for i in range(n)] + [(n, j) for j in range(n)] + [(n - i, n) for i in range(n)] + [(0, n - j) for j in range(n)]
    for k in range(len(rim)):
        a0 = idx(*rim[k]); a1 = idx(*rim[(k + 1) % len(rim)])
        faces.append((a0, a1, a1 + off, a0 + off))
    uvmap = {i: ((uv[0]) / 2.0, uv[1] / 2.0) for i, uv in uvs.items()}
    uvmap.update({i + off: uvmap[i] for i in range(len(top))})
    fs = raw_mesh(mat, verts, faces, tag=True, uvs=uvmap)
    # ceiling (underside), separate material so it reads as red timber from inside
    cf = raw_mesh(ceiling, bot, [q[::-1] for q in quads], tag=False)
    # ridge + ends
    zr = z0 + h
    box("roof", (cx, cy, zr + 0.14), (2 * r + 1.0, 0.55, 0.38))
    for sx in (-1, 1):
        cyl("roof", (cx + sx * (r + 0.55), cy, zr + 0.5), 0.2, 0.7, 8, r2=0.06, ry=0)
    for sx in (-1, 1):                                          # hip ridges running to the upturned corners
        for sy in (-1, 1):
            pts = []
            for k in range(15):
                t = k / 14; x = r + (a - r) * t; y = b * t
                pts.append((cx + sx * x, cy + sy * y, zf(x, y)[0] + 0.1))
            for p0, p1 in zip(pts, pts[1:]): beam("roof", p0, p1, 0.26, 0.2)
            cyl("roof", (pts[-1][0], pts[-1][1], pts[-1][2] + 0.18), 0.12, 0.34, 8, r2=0.03)
    step = 0.3                                                  # round eave-tile ends and rafter heads
    for xx in np.arange(-a + 0.2, a - 0.1, step):
        for sy in (-1, 1):
            zz = zf(float(xx), sy * b)[0]
            cyl("dark", (cx + float(xx), cy + sy * (b - 0.02), zz - 0.1), 0.075, 0.04, 10, rx=math.pi / 2)
            cyl("redwood", (cx + float(xx), cy + sy * (b - 0.5), zz - 0.3), 0.045, 0.9, 6, rx=math.pi / 2)
    for yy in np.arange(-b + 0.2, b - 0.1, step):
        for sx in (-1, 1):
            zz = zf(sx * a, float(yy))[0]
            cyl("dark", (cx + sx * (a - 0.02), cy + float(yy), zz - 0.1), 0.075, 0.04, 10, ry=math.pi / 2)
    return fs

def cloth(mat, p0, p1, zb, zt, amp=0.07, waves=6, seg=24, zseg=6):
    p0 = Vector((p0[0], p0[1], 0)); p1 = Vector((p1[0], p1[1], 0)); d = (p1 - p0); L = d.length; dn = d.normalized(); nrm = Vector((-dn.y, dn.x, 0))
    verts, faces = [], []
    for j in range(zseg + 1):
        for i in range(seg + 1):
            t = i / seg; z = zb + (zt - zb) * j / zseg
            w = amp * math.sin(t * waves * 6.283) * (0.4 + 0.6 * (1 - j / zseg))
            q = p0 + dn * (L * t) + nrm * w; verts.append((q.x, q.y, z))
    for j in range(zseg):
        for i in range(seg):
            a = j * (seg + 1) + i; faces.append((a, a + 1, a + seg + 2, a + seg + 1))
    raw_mesh(mat, verts, faces, tag=False)

LIGHTS = []
def lantern(x, y, z, s=1.0, key=False, power=40, hang=True, cord=0.0):
    ry, rz = 0.3 * s, 0.36 * s
    sph("lantern", (x, y, z), (ry, ry, rz), 28, 16)
    for zz in (-0.22, -0.08, 0.08, 0.22):                       # gold hoops
        rr = 0.3 * math.sqrt(1 - (zz / 0.36) ** 2) * 1.025 * s
        cyl("gold", (x, y, z + zz * s), rr, 0.016 * s, 28)
    for zz, sg in ((0.36, 1), (-0.36, -1)):
        cyl("gold", (x, y, z + zz * s * 0.98), 0.12 * s, 0.07 * s, 18, r2=0.09 * s if sg > 0 else 0.14 * s)
    cyl("red", (x, y, z - 0.62 * s), 0.014 * s, 0.4 * s, 6); sph("red", (x, y, z - 0.86 * s), (0.05 * s, 0.05 * s, 0.09 * s), 8, 6)
    if cord: cyl("dark", (x, y, z + 0.4 * s + cord / 2), 0.012, cord, 5)
    LIGHTS.append(dict(p=[x, y, z], power=power, key=key, s=s))

def dougong(x, y, z, s=1.0):
    """Interlocking timber bracket set that carries the eave (斗拱)."""
    box("paint_blue", (x, y, z + 0.09 * s), (0.62 * s, 0.62 * s, 0.18 * s))
    for k, (ln, zz) in enumerate(((1.5, 0.27), (2.1, 0.46))):
        box("paint_green", (x, y, z + zz * s), (ln * s, 0.26 * s, 0.17 * s)); box("paint_green", (x, y, z + (zz + 0.0) * s), (0.26 * s, ln * 0.75 * s, 0.17 * s))
        for sx in (-1, 1):
            box("paint_blue", (x + sx * (ln / 2 - 0.12) * s, y, z + (zz + 0.15) * s), (0.26 * s, 0.3 * s, 0.13 * s))
            box("gold", (x + sx * (ln / 2) * s, y, z + zz * s), (0.02 * s, 0.27 * s, 0.17 * s), bevel=False)
    box("redwood", (x, y, z + 0.66 * s), (2.2 * s, 0.34 * s, 0.12 * s))

def pillar(x, y, z0, z1, r=0.24, base=True, bracket=True):
    cyl("red", (x, y, (z0 + z1) / 2), r, z1 - z0, 16)
    if base:
        cyl("stone", (x, y, z0 + 0.14), r * 1.55, 0.28, 16)
    cyl("gold", (x, y, z1 - 0.18), r * 1.1, 0.12, 16)
    box("redwood", (x, y, z1 + 0.12), (r * 3.2, r * 3.2, 0.3))
    if bracket: dougong(x, y, z1 + 0.28, 0.5)

def rock(cx, cy, cz, size, seed, tall=1.8):
    bm = bm_of("rock"); r = random.Random(seed)
    ret = bmesh.ops.create_icosphere(bm, subdivisions=5, radius=1.0, matrix=xf((cx, cy, cz), (size, size * 0.8, size * tall)))
    off = Vector((r.random() * 50, r.random() * 50, r.random() * 50))
    for v in ret["verts"]:
        p = Vector(((v.co.x - cx) / size, (v.co.y - cy) / (size * 0.8), (v.co.z - cz) / (size * tall)))
        n1 = noise.noise(p * 1.6 + off); n2 = abs(noise.noise(p * 3.4 + off)); n3 = noise.noise(p * 9.0 + off)
        k = 1.0 + 0.36 * n1 - 0.22 * n2 + 0.04 * n3 + 0.05 * math.sin(p.z * 9 + n1 * 3)
        v.co = Vector((cx, cy, cz)) + Vector((p.x * size * k, p.y * size * 0.8 * k, p.z * size * tall * k))
    fs = faces_of(ret["verts"])
    for f in fs: f.smooth = True

def pine(x, y, s=1.0, seed=0):
    r = random.Random(seed)
    cyl("bark", (x, y, 1.7 * s), 0.17 * s, 3.4 * s, 10, r2=0.09 * s, rx=r.uniform(-0.05, 0.05))
    for k in range(7):
        ang = r.uniform(0, 6.283); z = (1.6 + 0.62 * k) * s; ln = (1.5 - 0.1 * k) * s
        bx, by = x + math.cos(ang) * ln, y + math.sin(ang) * ln
        beam("bark", (x, y, z - 0.2 * s), (bx, by, z + 0.15 * s), 0.1 * s)
        for q in range(3):
            px = bx + r.uniform(-0.5, 0.5) * s; py = by + r.uniform(-0.5, 0.5) * s; pz = z + 0.15 * s + r.uniform(0, 0.25) * s
            w = r.uniform(0.7, 1.1) * s
            sph("leaf" if (k + q) % 2 else "leaf2", (px, py, pz), (w, w * 0.9, 0.22 * s), 14, 7)

def bamboo(x, y, s=1.0, seed=0):
    r = random.Random(seed)
    for k in range(6):
        px = x + r.uniform(-0.7, 0.7); py = y + r.uniform(-0.7, 0.7); h = r.uniform(4.0, 6.5) * s
        tilt = r.uniform(-0.12, 0.12)
        cyl("bamboo", (px, py, h / 2), 0.045, h, 6, rx=tilt, ry=r.uniform(-0.1, 0.1))
        sph("leaf2", (px + tilt * h * -0.3, py, h * 0.92), (0.55, 0.55, 0.35), 8, 5)

def bonsai(x, y, s=1.0):
    cyl("redwood", (x, y, 0.28 * s), 0.34 * s, 0.56 * s, 10, r2=0.26 * s)
    cyl("bark", (x, y, 0.8 * s), 0.05 * s, 0.6 * s, 6, rx=0.15)
    sph("leaf", (x, y, 1.2 * s), (0.5 * s, 0.5 * s, 0.32 * s), 10, 6)
    sph("leaf2", (x + 0.2 * s, y - 0.1 * s, 1.0 * s), (0.34 * s, 0.34 * s, 0.22 * s), 10, 6)

def table(x, y):
    box("wood", (x, y, 0.74), (0.92, 0.92, 0.07))
    for dx in (-1, 1):
        for dy in (-1, 1): box("wood", (x + dx * 0.38, y + dy * 0.38, 0.37), (0.07, 0.07, 0.74))
    for dx, dy in ((0.75, 0), (-0.75, 0), (0, 0.75), (0, -0.75)):
        cyl("wood", (x + dx, y + dy, 0.2), 0.17, 0.4, 24, r2=0.19)
    cyl("cream", (x - 0.1, y + 0.05, 0.86), 0.08, 0.14, 10); sph("cream", (x - 0.1, y + 0.05, 0.84), (0.1, 0.1, 0.08), 10, 6)
    cyl("cream", (x + 0.2, y - 0.1, 0.8), 0.035, 0.05, 8); cyl("cream", (x + 0.12, y + 0.2, 0.8), 0.035, 0.05, 8)

def lattice_panel(cx, cy, cz, w, h, facing):
    """Window with a paper-glow pane and a real timber lattice. facing: '-y' | '+y' | '-x' | '+x'."""
    alongx = facing in ("-y", "+y"); sg = -1 if facing[0] == "-" else 1
    def B(mat, u, v, du, dv, depth, off=0.0):
        if alongx: box(mat, (cx + u, cy + sg * off, cz + v), (du, depth, dv), bevel=False)
        else: box(mat, (cx + sg * off, cy + u, cz + v), (depth, du, dv), bevel=False)
    B("paper", 0, 0, w, h, 0.02)
    nx, ny = 4, 6
    for i in range(nx + 1): B("redwood", -w / 2 + w * i / nx, 0, 0.05, h, 0.05, 0.03)
    for j in range(ny + 1): B("redwood", 0, -h / 2 + h * j / ny, w, 0.045, 0.05, 0.03)
    for i in range(nx):                                         # small diagonal ice-crack bars
        B("redwood", -w / 2 + w * (i + 0.5) / nx, h * 0.25, 0.02, h * 0.25, 0.04, 0.03)
    B("redwood", 0, h / 2 + 0.07, w + 0.3, 0.14, 0.16, 0.04); B("redwood", 0, -h / 2 - 0.07, w + 0.34, 0.14, 0.2, 0.06)
    for sx in (-1, 1): B("redwood", sx * (w / 2 + 0.07), 0, 0.14, h + 0.28, 0.14, 0.04)

# ================================================================ THE SCENE
COLL = []   # circles [x,y,r] and rects ["r", x0,y0,x1,y1]
def ccirc(x, y, r): COLL.append(dict(t="c", x=x, y=y, r=r))
def crect(x0, y0, x1, y1): COLL.append(dict(t="r", x0=x0, y0=y0, x1=x1, y1=y1))

# --- ground -----------------------------------------------------------------
box("moss", (0, 0, -0.55), (160, 160, 0.3))                       # garden floor (top at -0.4)
box("stone", (0, 0.25, -0.16), (22, 24.5, 0.32))                   # courtyard slab, top at 0
box("stone", (0, -13.6, -0.2), (3.8, 4.4, 0.4))                    # path beyond the gate
for sx in (-1, 1):                                                 # ponds + banks
    box("water", (sx * 17.0, -4.0, -0.32), (11, 20, 0.06))
    box("stone", (sx * 16.9, 1.8, -0.17), (12.5, 2.0, 0.34))       # bridge deck
    for dy in (-0.98, 0.98): box("stone", (sx * 16.9, 1.8 + dy, 0.2), (12.5, 0.18, 0.4))
    for k in range(5): box("stone", (sx * (11.2 + 2.4 * k), 1.8 + 1.0, 0.55), (0.3, 0.3, 0.7)); box("stone", (sx * (11.2 + 2.4 * k), 1.8 - 1.0, 0.55), (0.3, 0.3, 0.7))
    for k in (-1, 0, 1): cyl("stone", (sx * (12.5 + 3.4 * (k + 1)), 1.8, -0.7), 0.35, 1.0, 8)
    box("stone", (sx * 23.9, 1.8, -0.16), (3.0, 3.6, 0.32))        # far landing
    box("water", (sx * 22.0, -6.5, -0.32), (6, 14, 0.06))

# --- stage platform ----------------------------------------------------------
box("redwood", (0, 7.75, (H - 0.1) / 2), (8.6, 5.6, H - 0.1))
box("planks", (0, 7.75, H - 0.05), (8.9, 5.9, 0.1))
box("gold", (0, 4.96, H - 0.5), (8.9, 0.04, 0.06))
for k in range(5):                                                  # front stairs
    d = 1.5 - 0.3 * k; top = (k + 1) * H / 5 - (0.03 if k == 4 else 0)
    box("stone", (0, 5.0 - d / 2 - 0.02 + 0.02, top / 2), (2.6, d, top))
crect(-4.45, 4.8, -1.4, 5.3); crect(1.4, 4.8, 4.45, 5.3)

# pillars + beams + roof over the stage
for sx in (-1, 1):
    for y in (5.25, 10.25):
        pillar(sx * 4.15, y, H, 4.7)
        ccirc(sx * 4.15, y, 0.4)
for y in (5.25, 10.25):
    box("redwood", (0, y, 4.55), (8.7, 0.34, 0.5)); box("gold", (0, y, 4.28), (8.7, 0.37, 0.07))
    for xx in (-2.6, -1.3, 0, 1.3, 2.6): dougong(xx, y, 4.98, 0.5)
    for xx in np.arange(-4.0, 4.01, 0.4): box("paint_green" if int(round(xx / 0.4)) % 2 else "paint_blue", (float(xx), y - 0.18 if y < 8 else y + 0.18, 4.45), (0.2, 0.04, 0.28), bevel=False)
for sx in (-1, 1):
    box("redwood", (sx * 4.15, 7.75, 4.55), (0.34, 5.3, 0.5))
hip_roof("roof", 0, 7.75, 4.85, 5.6, 4.2, 2.3, 2.7, lift=0.75)
pq = box("plaque", (0, 4.95, 4.05), (2.2, 0.1, 0.72)); fit("plaque", pq, (0, -1, 0), -1.1, 3.69, 2.2, 0.72)

# painted folding screen + back wall
back = box("red", (0, 10.65, (H + 4.7) / 2), (8.7, 0.3, 4.7 - H))
for sx in (-1, 1):
    box("redwood", (sx * 2.85, 10.62, 1.9 + H / 2), (1.1, 0.34, 3.3))   # dark door recesses
    box("gold", (sx * 2.85, 10.46, 3.65), (1.2, 0.05, 0.08))
scr = box("screen", (0, 10.38, 2.75), (4.6, 0.08, 3.0))
fit("screen", scr, (0, -1, 0), -2.3, 1.25, 4.6, 3.0)
box("gold", (0, 10.38, 4.3), (4.8, 0.14, 0.12)); box("gold", (0, 10.38, 1.2), (4.8, 0.14, 0.12))
for sx in (-1, 1): box("gold", (sx * 2.35, 10.38, 2.75), (0.12, 0.14, 3.2))
for y in (10.46,): pass

# curtains and banners
cloth("cloth_red", (-4.0, 5.45), (-1.7, 5.45), 1.5, 4.4, amp=0.12, waves=3.5)
cloth("cloth_red", (4.0, 5.45), (1.7, 5.45), 1.5, 4.4, amp=0.12, waves=3.5)
cloth("cloth_gold", (-4.0, 5.38), (4.0, 5.38), 4.0, 4.45, amp=0.06, waves=10, zseg=2)
for sx in (-1, 1):
    cyl("wood", (sx * 3.4, 9.7, H + 1.5), 0.04, 3.0, 6)
    box("cloth_red" if sx < 0 else "cloth_blue", (sx * 3.4 + sx * 0.0, 9.7, H + 2.3), (0.02, 0.9, 0.55))
    box("gold", (sx * 3.4, 9.7, H + 3.0), (0.08, 0.08, 0.08))

# stage props: the judge's table, chairs, a drum-stool
box("redwood", (0, 8.7, H + 0.42), (1.9, 0.8, 0.84)); box("cloth_red", (0, 8.28, H + 0.45), (1.9, 0.03, 0.78)); box("wood", (0, 8.7, H + 0.86), (2.0, 0.9, 0.06))
for sx in (-1, 1):
    box("wood", (sx * 1.35, 9.2, H + 0.25), (0.5, 0.5, 0.5)); box("wood", (sx * 1.35, 9.45, H + 0.85), (0.5, 0.06, 0.8))
sph("cream", (0.4, 8.7, H + 0.95), (0.08, 0.08, 0.1), 8, 6)
ccirc(0, 8.7, 1.2)

# --- backstage wings ---------------------------------------------------------
WF = 0.5
for sx in (-1, 1):
    cx = sx * 7.35
    box("planks", (cx, 8.0, WF / 2), (5.7, 6.1, WF))                       # wing floor
    for y in (5.3, 10.7):
        for dx in (-2.55, 2.55):
            pillar(cx + dx, y, WF, 3.9, r=0.2, bracket=False)
    for dx in (-2.55, 2.55): box("redwood", (cx + dx, 8.0, 3.7), (0.3, 5.4, 0.4))
    for y in (5.3, 10.7): box("redwood", (cx, y, 3.7), (5.1, 0.3, 0.4))
    hip_roof("roof", cx, 8.0, 3.85, 3.5, 3.5, 1.0, 1.9, lift=0.55)
    # back + outer walls with glowing lattice windows
    box("plaster", (cx, 10.9, 1.9), (5.7, 0.3, 3.4)); box("plaster", (cx + sx * 2.85, 8.0, 1.9), (0.3, 5.8, 3.4))
    for dx in (-1.5, 0, 1.5): lattice_panel(cx + dx, 10.73, 2.05, 1.0, 1.4, "-y")
    for yy in (6.6, 8.0, 9.4): lattice_panel(cx + sx * 2.68, yy, 2.05, 1.0, 1.4, "+x" if sx < 0 else "-x")
    # lantern at the wing front
    lantern(cx, 5.3, 3.1, 0.9, key=True, power=90, cord=0.5)
    # ramp in front (reads as two steps)
    box("stone", (cx, 4.78, 0.12), (5.6, 0.5, 0.24)); box("stone", (cx, 4.5, 0.06), (5.6, 0.1, 0.12))
    crect(sx * 4.2 - 0.2, 5.0, sx * 4.7, 11.0)
    crect(sx * 10.3, 5.0, sx * 10.8, 11.0)

# left wing: ceremonial drum + gong; right wing: strings + stools; costume racks at the back
# drum
cyl("red", (-7.2, 6.6, 1.1), 0.5, 0.62, 20, ry=math.pi / 2, rx=0.0)
cyl("cream", (-7.2 - 0.32, 6.6, 1.1), 0.46, 0.03, 20, ry=math.pi / 2); cyl("cream", (-7.2 + 0.32, 6.6, 1.1), 0.46, 0.03, 20, ry=math.pi / 2)
for dx, dy in ((-0.45, -0.3), (0.45, -0.3), (-0.45, 0.3), (0.45, 0.3)): beam("wood", (-7.2 + dx, 6.6 + dy, WF), (-7.2 + dx * 0.4, 6.6, 1.0), 0.07)
ccirc(-7.2, 6.6, 0.85)
# gong
for dx in (-0.5, 0.5): box("wood", (-8.9 + dx, 6.2, 1.2), (0.08, 0.08, 1.4))
box("wood", (-8.9, 6.2, 1.95), (1.2, 0.08, 0.08)); cyl("gold", (-8.9, 6.2, 1.35), 0.36, 0.04, 24, rx=math.pi / 2)
ccirc(-8.9, 6.2, 0.75)
# strings and stools (right wing)
for dx in (-0.5, 0.5): cyl("wood", (7.3 + dx, 6.6, 0.8), 0.17, 0.5, 10)
box("wood", (7.3, 6.6, 0.72), (1.3, 0.55, 0.06))
box("wood", (7.5, 6.55, 0.82), (0.9, 0.5, 0.07)); sph("wood", (7.2, 6.6, 0.82), (0.24, 0.09, 0.3))
box("wood", (7.2, 6.8, 0.8), (0.06, 0.04, 0.55))
ccirc(7.3, 6.6, 0.95)
# costume racks and chests
for sx in (-1, 1):
    rx = sx * 7.4
    for dx in (-1.3, 1.3): box("wood", (rx + dx, 10.2, 0.5 + 0.9), (0.08, 0.08, 1.8))
    box("wood", (rx, 10.2, 2.3), (2.7, 0.08, 0.08))
    for k, cm in enumerate(["cloth_red", "cloth_blue", "cloth_gold", "cloth_green", "cloth_purple"]):
        box(cm, (rx - 1.0 + k * 0.5, 10.2, 1.55), (0.42, 0.05, 1.3))
    box("wood", (rx + sx * 1.9, 9.6, 0.5 + 0.28), (0.9, 0.55, 0.55)); box("gold", (rx + sx * 1.9, 9.32, 0.5 + 0.38), (0.12, 0.03, 0.14))
    ccirc(rx + sx * 1.9, 9.6, 0.6)

# --- audience courtyard ------------------------------------------------------
TABLES = [(x, -0.2) for x in (-6.4, -3.2, 0, 3.2, 6.4)] + [(x, -3.6) for x in (-4.8, -1.6, 1.6, 4.8)]
for x, y in TABLES:
    table(x, y); ccirc(x, y, 1.15)
for sx in (-1, 1):
    bonsai(sx * 2.6, 3.9, 1.1); ccirc(sx * 2.6, 3.9, 0.5)
    bonsai(sx * 9.0, -9.6, 1.3); ccirc(sx * 9.0, -9.6, 0.6)
    bonsai(sx * 9.0, 4.0, 1.0); ccirc(sx * 9.0, 4.0, 0.5)

# perimeter: low wall + red railing
for sx in (-1, 1):
    xr = sx * 10.7
    for k in range(0, 21):
        y = -11.1 + k * 0.76
        if 0.9 < y < 2.7: continue                       # bridge opening
        box("red", (xr, y, 0.55), (0.12, 0.12, 1.1))
    for y0, y1 in ((-11.1, 0.9), (2.7, 4.6)):
        for z in (0.95, 0.5): box("red", (xr, (y0 + y1) / 2, z), (0.09, y1 - y0, 0.09))
        crect(xr - 0.1, y0, xr + 0.1, y1)
for k in range(0, 29):
    x = -10.7 + k * 0.76
    if abs(x) < 2.1: continue                              # gate opening
    box("red", (x, -11.2, 0.55), (0.12, 0.12, 1.1))
for x0, x1 in ((-10.7, -2.1), (2.1, 10.7)):
    for z in (0.95, 0.5): box("red", ((x0 + x1) / 2, -11.2, z), (x1 - x0, 0.09, 0.09))
    crect(x0, -11.3, x1, -11.1)
# gate canopy
for sx in (-1, 1):
    pillar(sx * 2.3, -11.2, 0.0, 3.3, r=0.26); ccirc(sx * 2.3, -11.2, 0.4)
box("redwood", (0, -11.2, 3.15), (5.2, 0.4, 0.45))
hip_roof("roof", 0, -11.2, 3.5, 3.4, 1.6, 1.5, 1.35, lift=0.5)
# lantern posts + the hanging string of lanterns
for sx in (-1, 1):
    for y, key in ((-10.2, True), (-5.0, False), (0.2, True), (4.4, False)):
        x = sx * 10.7
        cyl("stone", (x, y, 0.8), 0.17, 1.6, 8); box("stone", (x, y, 1.65), (0.5, 0.5, 0.1))
        lantern(x - sx * 0.0, y, 2.1, 0.8, key=key, power=40)
for sx in (-1, 1): lantern(sx * 2.3, -11.2, 2.6, 1.0, key=True, power=70, cord=0.4)
N = 7
for i in range(N):
    t = i / (N - 1); x = -10.7 + 21.4 * t; z = 3.9 - 1.0 * math.sin(t * math.pi)
    if i in (0, N - 1): continue
    lantern(x, -6.5, z, 1.0, key=(i in (2, 4)), power=60, cord=0.3)
for i in range(N - 1):
    for u in range(8):
        t0 = (i + u / 8) / (N - 1); t1 = (i + (u + 1) / 8) / (N - 1)
        z0 = 3.9 - 1.0 * math.sin(t0 * math.pi); z1 = 3.9 - 1.0 * math.sin(t1 * math.pi)
        beam("dark", (-10.7 + 21.4 * t0, -6.5, z0 + 0.44), (-10.7 + 21.4 * t1, -6.5, z1 + 0.44), 0.025)
for sx in (-1, 1): cyl("redwood", (sx * 10.8, -6.5, 2.1), 0.1, 4.2, 8)
# big stage lanterns hanging from the roof front
for sx in (-1, 1): lantern(sx * 3.1, 4.95, 3.35, 1.3, key=False, power=70, cord=0.7)
# lights on the stage itself
LIGHTS.append(dict(p=[0, 7.4, 3.6], power=90, key=True, s=0, stage=True))
LIGHTS.append(dict(p=[0, 2.5, 2.8], power=70, key=True, s=0, stage=True))

# --- garden around ----------------------------------------------------------
for i, (x, y, s) in enumerate([(-14.5, -13.5, 1.8), (-13.0, 7.2, 2.2), (-17, 8.5, 1.5), (14.5, -13.5, 1.9), (13.4, 7.0, 2.2), (17.5, 9.0, 1.4), (-24, -10, 1.7), (24, -11, 1.6), (-11.8, -15.5, 1.3), (11.8, -15.5, 1.3)]):
    rock(x, y, 0.3, s, 10 + i)
    ccirc(x, y, s * 0.9)
for i, (x, y) in enumerate([(-15, 14), (-9, 17), (9, 17), (15, 14), (-22, 9), (22, 9), (-24, -17), (24, -17), (0, 22), (-19, -20), (19, -20), (-5, -22), (6, -23)]):
    pine(x, y, 1.0 + (i % 3) * 0.15, i)
for i, (x, y) in enumerate([(-12.5, 13.5), (12.5, 13.5), (-25.5, 3), (25.5, 3), (-17, 17), (17, 17)]):
    bamboo(x, y, 1.0, 40 + i)
# the mansion's far halls, dim and dark, with a few lit windows
box("plaster", (0, 26, 2.0), (30, 4, 4.0)); hip_roof("roof", 0, 26, 4.0, 17, 4.6, 12.0, 4.0, lift=0.8)
for x in (-12, -6, 6, 12): lattice_panel(x, 23.9, 2.2, 1.2, 1.5, "-y")
box("plaster", (0, 33, 1.8), (80, 0.6, 3.6)); box("plaster", (0, -33, 1.8), (80, 0.6, 3.6))
box("plaster", (-33, 0, 1.8), (0.6, 66, 3.6)); box("plaster", (33, 0, 1.8), (0.6, 66, 3.6))
for k in range(-4, 5):
    box("roof", (k * 8.0, 32.8, 3.8), (7.6, 0.9, 0.35)); box("roof", (k * 8.0, -32.8, 3.8), (7.6, 0.9, 0.35))
    box("roof", (-32.8, k * 8.0, 3.8), (0.9, 7.6, 0.35)); box("roof", (32.8, k * 8.0, 3.8), (0.9, 7.6, 0.35))

# ------------------------------------------------------------ finalize meshes
def finalize():
    objs = []
    for name, bm in BM.items():
        bm.normal_update()
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        bm.normal_update()
        uvl = bm.loops.layers.uv.verify(); sc = MATS[name]["scale"]
        fit_map = {}
        for m, fs, n, x0, z0, w, h in FIT:
            if m != name: continue
            for f in fs: fit_map[f] = (n, x0, z0, w, h)
        for f in bm.faces:
            if f in fit_map:
                n, x0, z0, w, h = fit_map[f]
                if f.normal.dot(n) > 0.9:
                    for l in f.loops:
                        c = l.vert.co; u = c.x if abs(n.y) > 0.9 else c.y
                        l[uvl].uv = ((u - x0) / w, (c.z - z0) / h)
                    continue
            if f in CUSTOM_UV: continue
            nx, ny, nz = abs(f.normal.x), abs(f.normal.y), abs(f.normal.z)
            for l in f.loops:
                c = l.vert.co
                if nz >= nx and nz >= ny: uv = (c.x, c.y)
                elif ny >= nx: uv = (c.x, c.z)
                else: uv = (c.y, c.z)
                l[uvl].uv = (uv[0] / sc, uv[1] / sc)
        me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
        me.materials.append(MATS[name]["mat"])
        ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); objs.append(ob)
        if name in ("lantern",): ob.visible_shadow = False
    return objs


OBJS = finalize()
sc = bpy.context.scene

# ---- meta for the web viewer ------------------------------------------------
WALK = [
    [-10.3, -10.9, 10.3, 4.9],            # courtyard
    [-1.9, -16.0, 1.9, -10.8],            # path beyond the gate
    [-1.2, 3.5, 1.2, 5.3],                # stairs
    [-3.95, 5.0, 3.95, 10.2],             # stage deck
    [4.7, 4.5, 9.9, 10.5], [-9.9, 4.5, -4.7, 10.5],   # wings
    [10.2, 1.0, 24.5, 2.6], [-24.5, 1.0, -10.2, 2.6],  # bridges + landings
]
HEIGHTS = [  # later entries win
    dict(rect=[-3.95, 5.0, 3.95, 10.2], z=H),
    dict(rect=[-1.2, 3.5, 1.2, 5.0], ramp="y", y0=3.5, y1=5.0, z0=0.0, z1=H),
    dict(rect=[4.7, 4.5, 9.9, 10.5], ramp="y", y0=4.5, y1=5.3, z0=0.0, z1=WF),
    dict(rect=[-9.9, 4.5, -4.7, 10.5], ramp="y", y0=4.5, y1=5.3, z0=0.0, z1=WF),
]
meta = dict(
    units="metres, Blender axes (x east, y north, z up)", eye=1.62, stage_height=H,
    walkable=WALK, heights=HEIGHTS, colliders=COLL,
    spawns=dict(
        gate=dict(p=[0, -15.2], look=[0, 8, 2.4], label="Gate"),
        courtyard=dict(p=[0, -2.0], look=[0, 8, 2.2], label="Courtyard"),
        stage=dict(p=[0, 6.2], look=[0, -9, 1.6], label="On stage"),
        wing=dict(p=[-6.2, 8.2], look=[-9, 6.2, 1.4], label="Drum wing"),
        bridge=dict(p=[19.0, 1.8], look=[0, 1.8, 1.2], label="Bridge"),
    ),
    orbit=dict(target=[0, 3, 1.5], distance=30, pitch=0.62, yaw=0.0),
    lights=[dict(p=l["p"], power=l["power"], key=l["key"], s=l["s"], stage=l.get("stage", False)) for l in LIGHTS],
    bounds=[-33, -33, 33, 33],
)
os.makedirs(OUT, exist_ok=True)
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"), indent=1)

# ---- export ------------------------------------------------------------------
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "stage.glb"), export_format="GLB", export_lights=False, export_cameras=False,
                          export_image_format="JPEG", export_jpeg_quality=82, export_yup=True, export_apply=True)
print("exported", os.path.getsize(os.path.join(OUT, "stage.glb")) // 1024, "KB;", sum(len(o.data.polygons) for o in OBJS), "faces;", len(LIGHTS), "lights")

# ---- optional still renders --------------------------------------------------
def post(path, bloom=0.55, vignette=0.22, grain=0.012):
    """Cheap photographic finish: highlight bloom, vignette, a little film grain."""
    from PIL import ImageFilter
    im = Image.open(path).convert("RGB"); a = np.asarray(im).astype(np.float32) / 255.0
    lum = a.max(axis=2, keepdims=True); hi = np.clip((lum - 0.72) / 0.28, 0, 1) ** 1.5 * a
    h = Image.fromarray((np.clip(hi, 0, 1) * 255).astype(np.uint8))
    acc = np.zeros_like(a)
    for rad, wt in ((6, 0.5), (18, 0.35), (50, 0.35)):
        acc += np.asarray(h.filter(ImageFilter.GaussianBlur(rad))).astype(np.float32) / 255.0 * wt
    a = 1 - (1 - a) * (1 - np.clip(acc * bloom, 0, 1))
    hh, ww = a.shape[:2]; yy, xx = np.mgrid[0:hh, 0:ww]
    v = 1 - vignette * (((xx / ww - 0.5) ** 2 + (yy / hh - 0.5) ** 2) * 2.2)
    a = a * v[..., None] + np.random.default_rng(1).normal(0, grain, a.shape)
    Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(path)

if args.render:
    os.makedirs(args.render, exist_ok=True)
    wd = bpy.data.worlds.new("Night"); wd.use_nodes = True; nt = wd.node_tree
    for n_ in list(nt.nodes):
        if n_.type != "OUTPUT_WORLD": nt.nodes.remove(n_)
    out = [n_ for n_ in nt.nodes if n_.type == "OUTPUT_WORLD"][0]
    sky = nt.nodes.new("ShaderNodeTexSky"); sky.sky_type = "MULTIPLE_SCATTERING"; sky.sun_elevation = math.radians(-12); sky.sun_rotation = math.radians(200)
    sky.sun_disc = False; sky.air_density = 1.0
    bg = nt.nodes.new("ShaderNodeBackground"); bg.inputs["Strength"].default_value = 0.22
    nt.links.new(sky.outputs["Color"], bg.inputs["Color"])
    # faint deep-blue night base + a starfield (upper hemisphere only)
    base = nt.nodes.new("ShaderNodeBackground"); base.inputs["Color"].default_value = (0.006, 0.012, 0.034, 1); base.inputs["Strength"].default_value = 1.0
    tc = nt.nodes.new("ShaderNodeTexCoord"); vor = nt.nodes.new("ShaderNodeTexVoronoi"); vor.voronoi_dimensions = "3D"; vor.feature = "F1"
    vor.inputs["Scale"].default_value = 85.0; vor.inputs["Randomness"].default_value = 1.0
    nt.links.new(tc.outputs["Generated"], vor.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB"); ramp.color_ramp.elements[0].position = 0.0; ramp.color_ramp.elements[0].color = (1, 1, 1, 1)
    ramp.color_ramp.elements[1].position = 0.11; ramp.color_ramp.elements[1].color = (0, 0, 0, 1); ramp.color_ramp.interpolation = "EASE"
    nt.links.new(vor.outputs["Distance"], ramp.inputs["Fac"])
    sr = nt.nodes.new("ShaderNodeSeparateColor"); nt.links.new(ramp.outputs["Color"], sr.inputs["Color"])
    sv = nt.nodes.new("ShaderNodeSeparateColor"); nt.links.new(vor.outputs["Color"], sv.inputs["Color"])
    sz = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Generated"], sz.inputs["Vector"])
    def mth(op, a=None, b=None):
        m_ = nt.nodes.new("ShaderNodeMath"); m_.operation = op
        if a is not None: nt.links.new(a, m_.inputs[0])
        if b is not None: m_.inputs[1].default_value = b
        return m_
    var = mth("ADD", sv.outputs["Red"], 0.0); m1 = mth("MULTIPLY"); nt.links.new(sr.outputs["Red"], m1.inputs[0]); nt.links.new(var.outputs[0], m1.inputs[1])
    up = mth("GREATER_THAN", sz.outputs["Z"], 0.04); m2 = mth("MULTIPLY"); nt.links.new(m1.outputs[0], m2.inputs[0]); nt.links.new(up.outputs[0], m2.inputs[1])
    keep = mth("GREATER_THAN", sv.outputs["Red"], 0.86); m2b = mth("MULTIPLY"); nt.links.new(m2.outputs[0], m2b.inputs[0]); nt.links.new(keep.outputs[0], m2b.inputs[1])
    m3 = mth("MULTIPLY", m2b.outputs[0], 14.0)
    stars = nt.nodes.new("ShaderNodeBackground"); stars.inputs["Color"].default_value = (0.82, 0.9, 1.0, 1); nt.links.new(m3.outputs[0], stars.inputs["Strength"])
    a1 = nt.nodes.new("ShaderNodeAddShader"); a2 = nt.nodes.new("ShaderNodeAddShader")
    nt.links.new(bg.outputs["Background"], a1.inputs[0]); nt.links.new(base.outputs["Background"], a1.inputs[1])
    nt.links.new(a1.outputs["Shader"], a2.inputs[0]); nt.links.new(stars.outputs["Background"], a2.inputs[1])
    nt.links.new(a2.outputs["Shader"], out.inputs["Surface"])
    # haze lives in a finite box around the courtyard so the sky stays visible beyond it
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, -2, 4.5)); fog = bpy.context.object; fog.scale = (66, 66, 10); fog.name = "FogBox"
    fm = bpy.data.materials.new("Fog"); fm.use_nodes = True; fnt = fm.node_tree
    for n_ in list(fnt.nodes):
        if n_.type != "OUTPUT_MATERIAL": fnt.nodes.remove(n_)
    fvol = fnt.nodes.new("ShaderNodeVolumePrincipled"); fvol.inputs["Density"].default_value = 0.0035; fvol.inputs["Anisotropy"].default_value = 0.35
    fvol.inputs["Color"].default_value = (0.72, 0.8, 1.0, 1)
    fnt.links.new(fvol.outputs["Volume"], [n_ for n_ in fnt.nodes if n_.type == "OUTPUT_MATERIAL"][0].inputs["Volume"])
    fog.data.materials.append(fm); fog.visible_shadow = False
    sc.world = wd
    for L in LIGHTS:
        ld = bpy.data.lights.new("L", "POINT"); ld.energy = L["power"] * 14; ld.color = (1.0, 0.58, 0.28); ld.shadow_soft_size = 0.18 * max(L["s"], 0.8)
        if L.get("stage"): ld.color = (1.0, 0.72, 0.42); ld.shadow_soft_size = 0.5
        lo = bpy.data.objects.new("L", ld); lo.location = L["p"]; sc.collection.objects.link(lo)
    sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = args.samples; sc.cycles.use_denoising = True
    sc.cycles.denoiser = "OPENIMAGEDENOISE"; sc.cycles.max_bounces = 7; sc.cycles.sample_clamp_indirect = 4.0; sc.cycles.volume_bounces = 1
    sc.cycles.volume_step_rate = 2.0; sc.cycles.volume_max_steps = 64
    sc.render.resolution_x = args.res; sc.render.resolution_y = int(args.res * 9 / 16)
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = 0.3
    cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam")); sc.collection.objects.link(cam); sc.camera = cam
    shots = {
        "a_gate": ((0, -15.2, 1.65), (0, 7, 2.5), 20),
        "b_audience": ((-6.5, -7.5, 1.65), (1.5, 6.5, 2.0), 24),
        "c_from_stage": ((0, 9.4, 2.7), (0, -5, 1.4), 20),
        "d_bird": ((-17, -24, 15), (0, 2, 1), 30),
        "e_wing": ((-5.6, 5.4, 1.9), (-8.8, 8.8, 1.4), 22),
        "f_closeup": ((-1.6, -2.4, 1.3), (0.0, 7.0, 2.7), 35),
    }
    cam.data.sensor_width = 36
    PANO = {  # name: (x, y, eye z)  -- all spots are north-aligned equirect, image centre = north (+Y)
        "gate": (0, -15.2, 1.65), "courtyard": (0, -3.0, 1.65), "stage": (0, 7.0, H + 1.62),
        "wing_w": (-5.9, 8.3, 0.5 + 1.62), "wing_e": (5.9, 8.5, 0.5 + 1.62), "bridge": (19.0, 1.8, 1.65),
        # stepping stones for the walk joystick
        "path": (0, -9.5, 1.65), "court_w": (-6.0, -3.0, 1.65), "court_e": (6.0, -3.0, 1.65), "front": (0, 2.4, 1.65),
        "front_w": (-7.0, 2.4, 1.65), "front_e": (7.0, 2.4, 1.65), "bridge_w": (-19.0, 1.8, 1.65),
        # a denser grid so that walking freely never takes you far from a viewpoint (made by a greedy fill of the walkable area)
        "n01": (13.5, 1.8, 1.65),
        "n02": (-13.5, 1.8, 1.65),
        "n03": (-9.0, -8.0, 1.65),
        "n04": (9.0, -8.0, 1.65),
        "n05": (-5.0, -10.0, 1.65),
        "n06": (5.0, -10.0, 1.65),
        "n07": (-9.0, -1.0, 1.65),
        "n08": (9.0, -1.0, 1.65),
        "n09": (9.0, 6.0, 2.12),
        "n10": (-3.0, -6.0, 1.65),
        "n11": (3.0, -6.0, 1.65),
        "n12": (-4.0, 4.0, 1.65),
        "n13": (4.0, 4.0, 1.65),
        "n14": (-3.0, 10.0, 2.64),
        "n15": (2.0, 10.0, 2.64),
        "n16": (-9.0, 8.0, 2.12),
        "n17": (-9.0, -5.0, 1.65),
        "n18": (-8.0, 5.0, 1.93),
        "n19": (9.0, -5.0, 1.65),
    }
    if args.pano:
        shots = {}
        cam.data.type = "PANO"; cam.data.panorama_type = "EQUIRECTANGULAR"
        sc.render.resolution_x = args.res; sc.render.resolution_y = args.res // 2
        for nm in args.pano.split(","):
            cam.location = PANO[nm]; cam.rotation_euler = (math.pi / 2, 0, 0)
            sc.render.filepath = os.path.join(args.render, "pano_" + nm + ".png")
            bpy.ops.render.render(write_still=True); post(sc.render.filepath, vignette=0.0)
            Image.open(sc.render.filepath).convert("RGB").save(sc.render.filepath[:-4] + ".jpg", quality=88, optimize=True)
            print("PANO DONE", nm, flush=True)
    if args.depth:
        # Depth panorama: every surface becomes an emission shader whose grey value is log(distance from the camera), so one
        # un-filtered sample per pixel is an exact distance map. t = ln(d / 0.25 m) / ln(480): 0 is 0.25 m, 1 is 120 m (or the sky).
        shots = {}
        cam.data.type = "PANO"; cam.data.panorama_type = "EQUIRECTANGULAR"
        sc.render.resolution_x = args.res; sc.render.resolution_y = args.res // 2
        fog.hide_render = True
        dm = bpy.data.materials.new("Depth"); dm.use_nodes = True; dt = dm.node_tree
        for n_ in list(dt.nodes): dt.nodes.remove(n_)
        geo = dt.nodes.new("ShaderNodeNewGeometry"); dist = dt.nodes.new("ShaderNodeVectorMath"); dist.operation = "DISTANCE"
        lg = dt.nodes.new("ShaderNodeMath"); lg.operation = "LOGARITHM"; lg.inputs[1].default_value = math.e
        ad = dt.nodes.new("ShaderNodeMath"); ad.operation = "ADD"; ad.inputs[1].default_value = -math.log(0.25)
        dv = dt.nodes.new("ShaderNodeMath"); dv.operation = "DIVIDE"; dv.inputs[1].default_value = math.log(480.0); dv.use_clamp = True
        em = dt.nodes.new("ShaderNodeEmission"); eo = dt.nodes.new("ShaderNodeOutputMaterial")
        dt.links.new(geo.outputs["Position"], dist.inputs[0]); dt.links.new(dist.outputs["Value"], lg.inputs[0]); dt.links.new(lg.outputs["Value"], ad.inputs[0])
        dt.links.new(ad.outputs["Value"], dv.inputs[0]); dt.links.new(dv.outputs["Value"], em.inputs["Color"]); dt.links.new(em.outputs["Emission"], eo.inputs["Surface"])
        dw = bpy.data.worlds.new("DepthWorld"); dw.use_nodes = True; bgn = dw.node_tree.nodes["Background"]
        bgn.inputs["Color"].default_value = (1, 1, 1, 1); bgn.inputs["Strength"].default_value = 1.0; sc.world = dw
        sc.view_layers[0].material_override = dm
        sc.cycles.samples = 1; sc.cycles.use_denoising = False; sc.cycles.use_adaptive_sampling = False; sc.cycles.filter_width = 0.01
        sc.view_settings.view_transform = "Raw"; sc.view_settings.look = "None"; sc.view_settings.exposure = 0.0; sc.view_settings.gamma = 1.0
        sc.render.dither_intensity = 0.0; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_depth = "16"; sc.render.image_settings.color_mode = "BW"
        for nm in (PANO if args.depth == "all" else args.depth.split(",")):
            cam.location = PANO[nm]; cam.rotation_euler = (math.pi / 2, 0, 0); dist.inputs[1].default_value = PANO[nm]
            sc.render.filepath = os.path.join(args.render, "depth_" + nm + ".png")
            bpy.ops.render.render(write_still=True); print("DEPTH DONE", nm, flush=True)
    for nm, (pos, tgt, lens) in shots.items():
        if args.only and args.only != nm: continue
        cam.location = pos; cam.data.lens = lens
        cam.rotation_euler = (Vector(tgt) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()
        sc.render.filepath = os.path.join(args.render, nm + ".png")
        bpy.ops.render.render(write_still=True); post(sc.render.filepath)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(args.render, "stage.blend"))
