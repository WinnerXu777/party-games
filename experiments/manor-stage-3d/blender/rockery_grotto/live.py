"""A light copy of the grotto for drawing live on a phone: the same stones and things, without the faces nobody can see.

    python rockery_grotto/live.py --open OUT/rockery_grotto.blend --stones OUT/stones.npz --out LIVE        # LIVE/grotto.glb and LIVE/report.json

Needs embreex (pip install embreex). What it does: every stone gets a simpler skin that keeps the scan's own light directions (normals) and picture
coordinates; rays from everywhere a player can stand decide which faces stay; the open sky each point sees is measured and stored with it.

In the file: every thing of objects.json is a node of its own (grotto.thing.part) with its places as extras (pose_shut, pose_open, in its parent's axes;
state "broken" for the pieces, which start hidden); the rest is one mesh per part of the room and kind of surface. The far bank of the pond is one painted card. COLOR_0 is a tint for the picture (a stone's own tone, dirt, damp), its fourth number is how open the place is (ambient occlusion, 0 to 1).
"""
import argparse
import json
import math
import multiprocessing as mp
import os
import re
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy  # noqa: E402
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402
from scipy.spatial import cKDTree  # noqa: E402
from rockery_grotto import rock, scans, stones  # noqa: E402

LEFT_OUT = ("Beyond the west door", "Beyond the north gate", "Templates", "Cameras", "Moonlight", "Hand lantern")
FAR = ("willow", "maple", "bamboo_0", "bamboo_1", "far_bank", "bank_", "lotus_flowers")                                              # over the water: shown as one painted card
SPARSE = dict(lotus_pads=(0.99, 36), court_bamboo=(0.15, 22), roof_maple=(0.16, 16), edge_grass=(0.4, 90), edge_weeds=(0.5, 160), ferns=(0.8, 220), fallen_stones=(1.0, 44))        # share of the plants that stay (each a little bigger), faces per plant
FACES = dict(flagstones=42000, floor_bed=7000, garden_walls=1500, wall_coping=14000, tunnel_frame=3600, door_frames=2400, door_irons=300, steps_to_the_gate=2600, wall_bricks=1500, slab=4200, name=4800, tablet=2400, tabletFoot=900, table=1800, dressingTable=2400, mask=2800, goBlack=44, goWhite=44, stoneNext=60, bowlBlack=600, bowlWhite=600, lantern=1300, chimeFrame=900, mirror=700, mirrorStand=700, gateWest=800, gateNorth=800, prints=1250, robe=3600, sleeve=800, hat=2400, boat=4200, stoneMouth=900, stoneGallery=900, stoneCave=900, handStone=160, paving=500, leaves=1700, jar=1500, piece=320, dish=260, lamp=420, flame=60, tray=60, stool=950, roots=900)      # triangles; names of things without "grotto." and numbers
R = np.random.default_rng(7)


# ------------------------------------------------------------------ meshes as plain arrays
class Part:
    """Triangles with everything the picture needs. v: points, f: corners, uv and n: per corner."""
    def __init__(self, v, f, uv, n, mat, name="", own=False): self.v, self.f, self.uv, self.n, self.mat, self.name, self.own = v, f, uv, n, mat, name, own; self.tone = np.ones((len(v), 3), np.float32); self.ao = np.ones(len(v), np.float32); self.wet = np.zeros(len(v), np.float32)
    def moved(self, M): A = M[:3, :3]; B = np.linalg.inv(A).T; n = self.n @ B.T; n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9; p = Part(self.v @ A.T + M[:3, 3], self.f if np.linalg.det(A) > 0 else self.f[:, ::-1], self.uv if np.linalg.det(A) > 0 else self.uv[:, ::-1], n if np.linalg.det(A) > 0 else n[:, ::-1], self.mat, self.name, self.own); return p
    def keep(self, k): f = self.f[k]; u = np.unique(f); re = np.zeros(len(self.v), np.int64); re[u] = np.arange(len(u)); p = Part(self.v[u], re[f], self.uv[k], self.n[k], self.mat, self.name, self.own); p.tone, p.ao, p.wet = self.tone[u], self.ao[u], self.wet[u]; return p

def read(me, mats=None):
    """The triangles of a Blender mesh, one Part per material."""
    me.calc_loop_triangles(); T = me.loop_triangles; m = len(T); v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); f = np.empty(m * 3, np.int32); T.foreach_get("vertices", f); l = np.empty(m * 3, np.int32); T.foreach_get("loops", l); k = np.empty(m, np.int32); T.foreach_get("material_index", k)
    n = np.empty(len(me.loops) * 3, np.float32); me.corner_normals.foreach_get("vector", n); uv = np.zeros(len(me.loops) * 2, np.float32); me.uv_layers and me.uv_layers[0].data.foreach_get("uv", uv); n, uv = n.reshape(-1, 3)[l].reshape(-1, 3, 3), uv.reshape(-1, 2)[l].reshape(-1, 3, 2); v, f = v.reshape(-1, 3), f.reshape(-1, 3)
    names = [q.name if q else "none" for q in me.materials] or ["none"]; return [Part(v, f, uv, n, names[i]).keep(k == i) for i in np.unique(k) if i < len(names)]

def simpler(ob_or_me, faces, normals=True, flat=False):
    """A copy with about this many triangles that keeps the light directions of the full mesh."""
    me = ob_or_me if isinstance(ob_or_me, bpy.types.Mesh) else ob_or_me.data; full = sum(len(p.vertices) - 2 for p in me.polygons)
    if faces >= full: return read(me)
    o = bpy.data.objects.new("tmp", me); bpy.context.scene.collection.objects.link(o); w = o.modifiers.new("w", "WELD"); w.merge_threshold = 1e-5; d = o.modifiers.new("d", "DECIMATE"); d.use_collapse_triangulate = True; d.ratio = max(faces / full, 1e-4); low = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); out = read(low); bpy.data.meshes.remove(low)
    if normals:
        src = read(me); P = np.concatenate([s.v[s.f].reshape(-1, 3) for s in src]); N = np.concatenate([s.n.reshape(-1, 3) for s in src]); tree = cKDTree(P)
        for p in out:                                               # the nearest corner of the full mesh that faces the same way lends its normal
            a = p.v[p.f]; g = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-12; g = np.repeat(g, 3, 0); _, i = tree.query(a.reshape(-1, 3), k=min(8, len(P)), workers=-1); c = N[i]; fit = (c * g[:, None]).sum(-1) - 0.02 * np.arange(c.shape[1]); best = c[np.arange(len(c)), fit.argmax(1)]
            if flat: best = np.where((fit.max(1) < 0.955)[:, None], g, best)                              # a cut stone or board: rounded edges must not shade the whole face
            p.n = best.reshape(-1, 3, 3)
    return out


# ------------------------------------------------------------------ rays
def _shoot(job):
    from embreex import rtcore_scene as E
    from embreex.mesh_construction import TriangleMesh
    global SCENE
    kind, a, seed = job; r = np.random.default_rng(seed)
    if "SCENE" not in globals() or SCENE is None: SCENE = E.EmbreeScene(); TriangleMesh(SCENE, SOUP)
    if kind == "see":
        seen = np.zeros(len(SOUP), bool)
        for p in a: d = r.normal(size=(42000, 3)).astype(np.float32); h = SCENE.run(np.tile(p.astype(np.float32), (len(d), 1)), d); seen[h[h >= 0]] = True
        return seen
    P, N = a; K = 48; open_ = np.zeros(len(P), np.float32)
    for _ in range(K): d = r.normal(size=P.shape); d /= np.linalg.norm(d, axis=1, keepdims=True); d = d + N * 1.02; d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; q = SCENE.run((P + N * 0.012).astype(np.float32), d.astype(np.float32), query="DISTANCE"); open_ += np.clip(q / 2.2, 0, 1) ** 0.6
    return open_ / K

def pocket(v):
    """How deep inside a hiding place in the rock a point lies, 0 to 1. A lamp carried by a player would light these as brightly as the wall around them, and they would not be seen as holes."""
    best = np.zeros(len(v), np.float32)
    for k in rock.HOLLOWS: p, u = rock.hollow(k); q = v - p; out = q @ u; side = np.abs(q[:, 0] * u[1] - q[:, 1] * u[0]); h = q[:, 2]; t = np.clip((0.02 - out) / 0.30, 0, 1); best = np.maximum(best, t * t * (3 - 2 * t) * (side < 0.40) * (h > -0.12) * (h < 0.60) * (out > -0.75))
    return best

def shoot(kind, items):
    global SCENE; SCENE = None; n = 4 * (os.cpu_count() or 4)
    with mp.get_context("fork").Pool(os.cpu_count()) as pool:
        if kind == "see": return np.any(pool.map(_shoot, [("see", items[i::n], i) for i in range(n)]), 0)
        P, N = items; cut = np.array_split(np.arange(len(P)), n); return np.concatenate(pool.map(_shoot, [("open", (P[c], N[c]), i) for i, c in enumerate(cut)]))

def eyes():
    x, y = [q.ravel() for q in np.meshgrid(np.arange(-8.9, 3.2, 0.40), np.arange(0.3, 16.2, 0.40), indexing="ij")]; k = rock.inside(x, y, -0.34); r = np.random.default_rng(1); p = [(a + r.normal(0, 0.05), b + r.normal(0, 0.05), h) for a, b in zip(x[k], y[k]) for h in (0.6, 1.25, 1.7, 2.0)]
    return np.array(p + [(4.4, 11.4, 0.6), (4.4, 11.4, 1.2), (4.0, 11.4, 1.7), (-8.9, 9.0, 2.1), (-8.2, 9.0, 1.9), (0, -0.5, 1.6), (0, -1.5, 1.6)] + [(-3.7, 5.35, h) for h in (0.9, 1.6)] + [(-4.4, 4.5, h) for h in (0.0, 0.8)] + [(-5.1, 3.8, h) for h in (-0.5, 0.2)])


# ------------------------------------------------------------------ gather the room
def zone(c):
    """Which part of the room a point is in; each part is drawn only when it can be in view."""
    x, y = c[:, 0], c[:, 1]; return np.select([y < 4.3, x < -4.4, (x < -1.5) & (y < 13.2) | (y < 7.0) & (x < 1.2), (y > 12.6) & (x < 0.6)], ["court", "cleft", "back", "nook"], "cave")

def the_rock(places, S):
    """Every stone of the rockery with a skin of about 7 cm faces, plus the core behind them."""
    out = []; z = np.load(places); r = np.random.default_rng(3); cache = {}
    for k, M in zip(z["scan"], z["place"]):
        w = np.linalg.norm(M[:3, 0]); area = S[k]["area"] * w * w; high = M[2, 3] > 2.6; want = area / (0.0052 if high else 0.0030); level = int(np.clip(round(math.log2(max(want, 60) / 60)), 0, 6))
        if (k, level) not in cache: cache[k, level] = simpler(S[k]["ob"], 60 * 2 ** level)
        for q in cache[k, level]: p = q.moved(M); p.name = "rock"; p.tone[:] = r.uniform(0.72, 1.28) * np.array([1, r.uniform(0.96, 1.04), r.uniform(0.94, 1.06)]); out.append(p)
    print(f"  {len(z['scan'])} stones: {sum(len(p.f) for p in out):,} triangles before anything is taken away", flush=True); return out

def budget(name, full):
    """How many triangles a thing may have."""
    if name.startswith("grotto."):
        q = name.split("."); k = q[-1].rstrip("0123456789")
        if k == "piece": return FACES["piece"]
        if len(q) == 2 and re.fullmatch(r"ivy(\d+|Court|Cleft)", q[1]): return int(full * 0.30)
        return FACES.get(q[1]) or FACES.get("sleeve" if k.startswith("sleeve") else k if len(q) > 2 and k in FACES else q[1].rstrip("0123456789"), 700)
    return FACES.get(name, 1000)

def the_rest():
    deps = bpy.context.evaluated_depsgraph_get(); home = {o.name: c.name for c in bpy.data.collections for o in c.objects}; out = []; cache = {}
    found = [(i.object.original, (i.parent if i.is_instance else i.object).original, i.is_instance, np.array(i.matrix_world)) for i in deps.object_instances if i.object.type == "MESH"]      # nothing may be made while Blender walks through its instances
    for o, own, copied, M in found:
        coll = home.get(own.name, "")
        if own.name.startswith("rockery_stones") or coll in LEFT_OUT or own.name.startswith("tpl_") or own.hide_render and "state" not in own or coll == "Pond" and own.name.startswith(FAR) or own.name.startswith("lotus_pads") and M[0, 3] > 10.5: continue
        few = next((q for k, q in SPARSE.items() if own.name.startswith(k)), None); leafy = few and copied and (o.name.startswith("tpl_") or few[0] < 1)
        if leafy and "culm" not in o.data.name and "wood" not in o.data.name:
            if R.random() > few[0]: continue
            M = M.copy(); M[:3, :3] *= few[0] ** -0.45
        key = (o.data.name, own.name if not copied and o.data.users < 2 else "")
        if key not in cache:
            me = o.data; full = sum(len(p.vertices) - 2 for p in me.polygons); want = few[1] if few and few[1] and leafy else budget(own.name, full)
            if "culm" in o.data.name or "wood" in o.data.name: want = 5000
            if own.name.startswith("wall_coping"): want = 24
            if own.name == "rockery_core": want = 60000
            cache[key] = simpler(me, want, flat=coll in ("Doors", "Floors", "Garden walls", "Hidden way", "Boat") or own.name.startswith(("grotto.paving", "grotto.brick", "wall_bricks", "grotto.plaster", "grotto.tablet", "grotto.dressingTable", "grotto.table")))
        for q in cache[key]:
            p = q.moved(M); p.name = own.name; p.own = "id" in own; p.ob = own; p.data = o.data.name; out.append(p)
            if p.mat == "rubble": a = p.v[p.f]; k = np.abs(np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0])).argmax(1); p.uv = np.stack([np.where(k[:, None] == 0, a[..., 1], a[..., 0]), np.where(k[:, None] == 2, a[..., 1], a[..., 2])], -1)      # it has no picture coordinates of its own: seen from the side each face looks to
    return out


# ------------------------------------------------------------------ pictures and materials
def pictures(folder):
    """The scans' pictures at phone size, already in the room's colours. Returns material name -> (colour, normal, orm, metres one picture covers)."""
    os.makedirs(folder, exist_ok=True); out = {}
    def put(name, im, q=88): p = os.path.join(folder, name + ".jpg"); im.save(p, quality=q); return p
    def tinted(path, tint, sat, val, size): a = np.asarray(Image.open(path).convert("RGB").resize((size, size), Image.LANCZOS), np.float32) / 255; a = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4) * np.array(tint); g = a.max(-1, keepdims=True); a = (g + (a - g) * sat) * val; a = np.clip(a, 0, 1); a = np.where(a <= 0.0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - 0.055); return Image.fromarray((a * 255 + 0.5).astype(np.uint8))
    def plain(path, size): return Image.open(path).convert("RGB").resize((size, size), Image.LANCZOS)
    for i, k in enumerate(scans.ROCKS): d = os.path.join(scans.FOLDER, k, "textures", k); out["scan_" + k] = (put(k, tinted(d + "_diff_2k.jpg", ((1.0, 1.16, 1.62), (1.0, 1.02, 1.14))[i], 0.65, 1.6, 2048)), put(k + "_nor", plain(d + "_nor_gl_2k.jpg", 1024)), put(k + "_rough", plain(d + "_rough_2k.jpg", 1024)), 0)
    for m, k, size, tint, sat, val in (("paver", "rock_08", 1.5, (0.80, 0.92, 1.10), 0.55, 0.95), ("granite", "rock_01", 1.2, (0.98, 1.0, 1.08), 0.5, 1.1), ("slab", "rock_boulder_dry", 1.7, (0.92, 0.96, 0.97), 0.65, 0.62), ("bed", "mud_forest", 2.2, (1, 1, 1), 0.55, 1.15), ("rubble", "brown_mud_rocks_01", 1.1, (1, 1, 1), 0.6, 1.2), ("plaster", "worn_mossy_plasterwall", 1.8, (1, 1, 1), 0.8, 1.1)): t = lambda w: scans.texture(k, w); out[m] = (put(m, tinted(t("Diffuse"), tint, sat, val, 1024)), put(m + "_nor", plain(t("nor_gl"), 1024)), put(m + "_rough", plain(t("Rough"), 512)), size)
    for a, b in (("bluestone", "paver"), ("table_stone", "granite"), ("stele_stone", "slab"), ("touched", "slab"), ("soil", "bed")): out[a] = out[b]
    for k in scans.PLANTS: d = os.path.join(scans.FOLDER, k, "textures", k); out["plant_" + k] = (put(k, tinted(d + "_diff_1k.jpg", (1, 1, 1), 0.85, 0.95, 1024)), put(k + "_nor", plain(d + "_nor_gl_1k.jpg", 512)), put(k + "_rough", plain(d + "_arm_1k.jpg", 512).split()[1].convert("RGB")), 0)
    for m, f in (("go_grid", "go_board"), ("mask_face", "blank_mask")): q = next(i for i in bpy.data.images if i.name.startswith(f)); a = np.empty(q.size[0] * q.size[1] * 4, np.float32); q.pixels.foreach_get(a); out[m] = (put(m, Image.fromarray((a.reshape(q.size[1], q.size[0], 4)[::-1, :, :3] * 255 + 0.5).astype(np.uint8)).resize((512, 512), Image.LANCZOS)), None, 0.45, 0)
    return out

FLAT = dict(jar_glaze="#33241a", water="#04080a", mirror_face="#8a6c3e", ink_stone="#23282a", plank="#4a3526", rack_wood="#4a2618", boat_wood="#3c3228", oil="#2a1808")      # where the middle of the colours would mislead
def flat_colour(name):
    """One colour, shine and metalness for a material made of noise and formulas: read off a small render of a plain ball would be slow, so the middle of its colours is taken."""
    m = bpy.data.materials.get(name); c = [0.3, 0.3, 0.3]; rough, metal, glow = 0.6, 0.0, 0.0
    if m and m.node_tree:
        p = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None); cols = [np.array(s.default_value[:3]) for n in m.node_tree.nodes if n.type == "MIX" and n.data_type == "RGBA" for s in (n.inputs[6], n.inputs[7]) if not s.is_linked]
        if p: c = list(p.inputs["Base Color"].default_value[:3]) if not p.inputs["Base Color"].is_linked else list(np.mean(cols[:2], 0)) if cols else c; rough = p.inputs["Roughness"].default_value if not p.inputs["Roughness"].is_linked else 0.55; metal = p.inputs["Metallic"].default_value
        if any(n.type == "EMISSION" for n in m.node_tree.nodes) or p and p.inputs["Emission Strength"].default_value > 0: glow = 1.0
    if name in FLAT: c = [((int(FLAT[name][i:i + 2], 16) / 255 + 0.055) / 1.055) ** 2.4 for i in (1, 3, 5)]; rough = 0.05 if name == "water" else rough
    return c, rough, metal, glow

THIN = ("leaf", "plant", "paper", "silk", "robe", "petal", "grass", "sleeve", "cloth", "lotus", "straw", "wet_print")
ALONE = ("water", "mirror_face", "wet_print")                                                                             # plain colours that a game will want to treat for itself
PALETTE = {}                                                                                                             # plain material -> its square in the palette picture

def sort_of(name, pics):
    """Which material of the file a material of the scene goes into. All plain colours share a few, with their colours in one small picture."""
    if name in pics or name in ALONE: return name
    PALETTE.setdefault(name, len(PALETTE)); glow = flat_colour(name)[3] and name in ("flame", "lantern_paper"); return "glow" if glow else "plain_thin" if any(q in name for q in THIN) else "plain"

def palette(folder):
    """Two small pictures: colour, and shine with metalness, one square of 8 x 8 for every plain material."""
    n = 16; a = np.zeros((n, n, 3)); b = np.zeros((n, n, 3)); srgb = lambda v: np.where(v <= 0.0031308, v * 12.92, 1.055 * np.maximum(v, 1e-9) ** (1 / 2.4) - 0.055)
    for name, k in PALETTE.items(): c, rough, metal, _ = flat_colour(name); a[k // n, k % n] = srgb(np.clip(np.array(c), 0, 1)); b[k // n, k % n] = (1, rough, metal)
    out = []
    for name, q in (("palette", a), ("palette_orm", b)): p = os.path.join(folder, name + ".png"); Image.fromarray((np.clip(q, 0, 1) * 255 + 0.5).astype(np.uint8)).resize((n * 8, n * 8), Image.NEAREST).save(p); out.append(p)
    return out

def material(name, pics, folder):
    m = bpy.data.materials.new("live_" + name); m.use_backface_culling = not any(q in name for q in THIN + ("plain_thin", "mask", "glow")); t = m.node_tree; b = next(n for n in t.nodes if n.type == "BSDF_PRINCIPLED"); L = t.links.new; im = lambda p, cs: (lambda q: (setattr(q, "image", bpy.data.images.load(p, check_existing=True)), setattr(q.image.colorspace_settings, "name", cs), q)[-1])(t.nodes.new("ShaderNodeTexImage")); b.inputs["Metallic"].default_value = 0
    if name in pics:
        c, n, r, size = pics[name]; L(im(c, "sRGB").outputs[0], b.inputs["Base Color"])
        if n: q = t.nodes.new("ShaderNodeNormalMap"); L(im(n, "Non-Color").outputs[0], q.inputs["Color"]); L(q.outputs[0], b.inputs["Normal"])
        if isinstance(r, str): s = t.nodes.new("ShaderNodeSeparateColor"); L(im(r, "Non-Color").outputs[0], s.inputs[0]); L(s.outputs[1], b.inputs["Roughness"])
        else: b.inputs["Roughness"].default_value = r
    elif name in ("plain", "plain_thin", "glow"):
        c, orm = palette(folder); c = im(c, "sRGB"); L(c.outputs[0], b.inputs["Base Color"]); s = t.nodes.new("ShaderNodeSeparateColor"); L(im(orm, "Non-Color").outputs[0], s.inputs[0]); L(s.outputs[1], b.inputs["Roughness"]); L(s.outputs[2], b.inputs["Metallic"])
        if name == "glow": L(c.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 3.0
    else: c, rough, metal, _ = flat_colour(name); b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    return m

CARD = dict(eye=(4.6, 10.4, 1.25), wide=math.radians(150), low=math.radians(-7.5), high=math.radians(44), far=12.0)
def far_bank(folder, width=1900, samples=24):
    """The far side of the pond by moonlight as one picture on a curved card: everything over there is too far away to walk to."""
    path = os.path.join(folder, "far_bank.jpg")
    if os.path.exists(path): return path
    from opera_stage.build import pano_camera
    sc = bpy.context.scene; W = int(width * 2 * math.pi / CARD["wide"]); cam = pano_camera(W); cam.location = CARD["eye"]; cam.rotation_euler = (math.pi / 2, 0, -math.pi / 2); hidden = []
    for c in bpy.data.collections:
        if c.name not in ("Pond", "Garden walls", "Moonlight", "Templates") and c.name in bpy.context.scene.collection.children and not c.hide_render: c.hide_render = True; hidden.append(c)
    r = sc.render; r.use_border = r.use_crop_to_border = True; H = r.resolution_y; r.border_min_x, r.border_max_x = 0.5 - CARD["wide"] / 4 / math.pi, 0.5 + CARD["wide"] / 4 / math.pi; r.border_min_y, r.border_max_y = 0.5 + CARD["low"] / math.pi, 0.5 + CARD["high"] / math.pi; sc.cycles.samples = samples; r.filepath = path[:-4] + ".png"; bpy.ops.render.render(write_still=True); Image.open(r.filepath).convert("RGB").save(path, quality=88); os.remove(r.filepath); r.use_border = False
    for c in hidden: c.hide_render = False
    return path

def card(path, coll):
    n, k = 40, 14; a = np.linspace(0.5, -0.5, n + 1) * CARD["wide"]; e = np.linspace(CARD["low"], CARD["high"], k + 1); x, y, z = CARD["eye"]; V = [(x + CARD["far"] * math.cos(q), y + CARD["far"] * math.sin(q), z + CARD["far"] * math.tan(h)) for h in e for q in a]; F = [(j * (n + 1) + i, (j + 1) * (n + 1) + i, (j + 1) * (n + 1) + i + 1, j * (n + 1) + i + 1) for j in range(k) for i in range(n)]
    me = bpy.data.meshes.new("far_bank"); me.from_pydata(V, [], F); u = me.uv_layers.new(name="UVMap"); [setattr(u.data[l.index], "uv", ((l.vertex_index % (n + 1)) / n, (l.vertex_index // (n + 1)) / k)) for l in me.loops]; m = bpy.data.materials.new("live_far_bank"); t = m.node_tree; b = next(q for q in t.nodes if q.type == "BSDF_PRINCIPLED"); q = t.nodes.new("ShaderNodeTexImage"); q.image = bpy.data.images.load(path); b.inputs["Base Color"].default_value = (0, 0, 0, 1); t.links.new(q.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 1.0; me.materials.append(m); o = bpy.data.objects.new("far_bank", me); coll.objects.link(o); return len(F) * 2


# ------------------------------------------------------------------ write
def near0(uv): return uv - np.floor(uv.reshape(-1, 2).min(0)) if len(uv) else uv                                                # whole pictures away makes no difference, small numbers pack better

def mesh(name, parts, mats, pics, coll, folder):
    """One Blender object from many parts: one slot per material."""
    sort = {p.mat: sort_of(p.mat, pics) for p in parts}; names = sorted(set(sort.values())); V, F, UV, N, K, C, W = [], [], [], [], [], [], []; m = 0
    for p in parts: V.append(p.v); F.append(p.f + m); UV.append(near0(p.uv / (pics[p.mat][3] or 1)) if p.mat in pics else np.full(p.uv.shape, 0.5) if p.mat in ALONE else np.broadcast_to([(PALETTE[p.mat] % 16 + 0.5) / 16, 1 - (PALETTE[p.mat] // 16 + 0.5) / 16], p.uv.shape)); N.append(p.n); K.append(np.full(len(p.f), names.index(sort[p.mat]))); C.append(np.column_stack([p.tone, p.ao])); W.append(p.wet); m += len(p.v)
    V, F, UV, N, K, C, W = [np.concatenate(q) for q in (V, F, UV, N, K, C, W)]; _, one = np.unique(np.sort(F, 1), axis=0, return_index=True); one = np.sort(one[(F[one, 0] != F[one, 1]) & (F[one, 1] != F[one, 2]) & (F[one, 0] != F[one, 2])]); F, UV, N, K = F[one], UV[one], N[one], K[one]; me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set("co", V.astype(np.float32).ravel()); me.loops.add(len(F) * 3); me.loops.foreach_set("vertex_index", F.astype(np.int32).ravel()); me.polygons.add(len(F)); me.polygons.foreach_set("loop_start", np.arange(len(F), dtype=np.int32) * 3); me.polygons.foreach_set("material_index", K.astype(np.int32)); me.polygons.foreach_set("use_smooth", np.ones(len(F), bool)); me.update(calc_edges=True)
    u = me.uv_layers.new(name="UVMap"); u.data.foreach_set("uv", UV.astype(np.float32).ravel()); a = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT"); a.data.foreach_set("color", C.astype(np.float32).ravel()); a = me.attributes.new("_WET", "FLOAT", "POINT"); a.data.foreach_set("value", W.astype(np.float32)); me.normals_split_custom_set(N.reshape(-1, 3).astype(np.float32).tolist())
    for q in names: me.materials.append(mats.setdefault(q, None) or mats.__setitem__(q, material(q, pics, folder)) or mats[q])
    o = bpy.data.objects.new(name, me); coll.objects.link(o); return o

def damp(P):
    """How wet a place is, 0 to 1: the tide line at the pond, water running down, the foot of every wall."""
    f = lambda s, k: rock.sample(rock.FINE, P * s + k, 2.0); near = np.clip((P[:, 0] - 1.7) / 1.9, 0, 1); tide = np.clip((0.5 - P[:, 2]) / 0.6, 0, 1) * near; low = np.clip((0.55 - P[:, 2] - 0.12 * f(1, 0)) / 0.45, 0, 1) * 0.7; run = np.clip((rock.sample(rock.FINE, P * np.array([1, 1, 0.12]), 0.9) - 0.4) / 0.9, 0, 1) * 0.8; return np.maximum(np.maximum(tide, low), run).astype(np.float32)


def main(argv):
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("--open", required=True); a("--stones", required=True); a("--out", required=True); o = ap.parse_args(argv); out = os.path.abspath(o.out); os.makedirs(out, exist_ok=True); t = time.time(); global SOUP
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.open)); bpy.context.view_layer.layer_collection.children["Templates"].exclude = False; S = []
    for n in range(1, 14): ob = bpy.data.objects[f"tpl_rock{n:02d}"]; S.append(dict(ob=ob, area=sum(p.area for p in ob.data.polygons)))
    bpy.context.view_layer.layer_collection.children["Templates"].exclude = True; parts = the_rock(o.stones, S) + the_rest(); print(f"gathered {sum(len(p.f) for p in parts):,} triangles in {time.time() - t:.0f}s", flush=True)
    leafy = lambda p: any(q in p.mat for q in ("leaf", "plant", "grass", "lotus", "water", "petal")); opens = lambda p: p.own and ("pose_open" in p.ob and p.name != "grotto.table.top" or "state" in p.ob or p.name.startswith(("grotto.go", "grotto.mask", "grotto.handStone")) or p.ob.hide_render); solid = [p for p in parts if not leafy(p) and not opens(p)]
    SOUP = np.concatenate([p.v[p.f] for p in solid]).astype(np.float32); seen = shoot("see", eyes()); i = 0; keep = {}
    for p in solid:
        k = seen[i:i + len(p.f)]; i += len(p.f); ring = np.zeros(len(p.v), bool); ring[p.f[k].ravel()] = True
        if not p.own: keep[id(p)] = p.keep(k | ring[p.f].all(1)) if k.any() else None                                       # and the neighbours of what is seen, so no holes open up
    parts = [q for q in (keep.get(id(p), p) for p in parts) if q is not None and len(q.f)]; by = {}; [by.__setitem__(p.name, by.get(p.name, 0) + len(p.f)) for p in parts]; print("  most:", ", ".join(f"{k} {v:,}" for k, v in sorted(by.items(), key=lambda q: -q[1])[:16]))
    print(f"in view: {sum(len(p.f) for p in parts):,} triangles, {time.time() - t:.0f}s", flush=True)
    SOUP = np.concatenate([p.v[p.f] for p in parts if not leafy(p) and not opens(p)]).astype(np.float32); P, N = [], []
    for p in parts:
        n = np.zeros_like(p.v); np.add.at(n, p.f.ravel(), p.n.reshape(-1, 3)); P.append(p.v); N.append(n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9))
        if p.name == "flagstones": P[-1] = np.column_stack([p.v[:, :2], np.full(len(p.v), 0.02, np.float32)]); N[-1] = np.tile(np.float32([0, 0, 1]), (len(p.v), 1))     # measured on top of the paving, not down in its joints
    q = shoot("open", (np.concatenate(P), np.concatenate(N))); i = 0; print(f"ambient occlusion {time.time() - t:.0f}s", flush=True)
    for p in parts: p.ao = q[i:i + len(p.v)] * (1 - 0.6 * pocket(p.v)); i += len(p.v); p.wet = damp(p.v) if p.name == "rock" or p.mat in ("paver", "rubble", "bluestone") else p.wet; p.tone = p.tone * (1 - 0.45 * p.wet[:, None]) * (0.55 + 0.45 * np.clip(p.ao / 0.35, 0, 1))[:, None] * (1 - 0.7 * pocket(p.v))[:, None]
    folder = os.path.join(out, "pictures"); pics = pictures(folder); card_picture = far_bank(folder); mats = {}; [sort_of(p.mat, pics) for p in parts]; sc = bpy.data.scenes.new("live"); C = sc.collection; count = {}; own, still = {}, {}
    for p in parts:
        if p.own: own.setdefault(p.name, []).append(p)
        else:
            z = zone(p.v[p.f].mean(1)); kind = "rock" if p.name in ("rock", "rockery_core") else "plants" if leafy(p) else "place"
            for k in np.unique(z): still.setdefault(f"{k}_{kind}", []).append(p.keep(z == k))
    for x in list(bpy.data.objects): x.name = "old " + x.name                                                    # the light copies take over the names
    for n, ps in still.items(): mesh(n, ps, mats, pics, C, folder); count[n] = sum(len(p.f) for p in ps)
    count["far_bank"] = card(card_picture, C); new, shared = {}, {}
    for n, ps in own.items():
        src = bpy.data.objects["old " + n]; like = shared.get(ps[0].data); count[n] = sum(len(p.f) for p in ps)
        if like: q = bpy.data.objects.new(n, like); C.objects.link(q)                                               # go stones: one mesh for all of a colour
        else: q = mesh(n, ps, mats, pics, C, folder); q.data.transform(src.matrix_world.inverted())
        if n.startswith("grotto.go") and src.data.users > 1: shared[ps[0].data] = q.data
        q.matrix_world = src.matrix_world.copy(); new[n] = (q, src)
        for k in ("pose_open", "pose_shut", "state", "breaks"):
            if k in src: q[k] = src[k] if isinstance(src[k], str) else list(src[k])
    for l in [x for x in bpy.data.objects if x.type == "LIGHT" and "id" in x]: e = bpy.data.objects.new(l.name[4:], None); e.matrix_world = l.matrix_world.copy(); e["watts"] = l.data.energy; C.objects.link(e); new[e.name] = (e, l)
    for q, src in new.values():
        up = src.parent and new.get(src.parent.name[4:])
        if up: q.parent = up[0]; q.matrix_parent_inverse.identity(); q.matrix_basis = up[1].matrix_world.inverted() @ src.matrix_world
    bpy.context.window.scene = sc; bpy.ops.export_scene.gltf(filepath=os.path.join(out, "grotto.glb"), use_active_scene=True, export_extras=True, export_attributes=True, export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_normals=True, export_tangents=False, export_yup=True, export_image_format="AUTO", export_apply=False)
    total = sum(count.values()); json.dump(dict(triangles=total, parts=dict(sorted(count.items(), key=lambda q: -q[1])), bytes=os.path.getsize(os.path.join(out, "grotto.glb"))), open(os.path.join(out, "report.json"), "w"), indent=1); os.path.exists(o.open.replace("rockery_grotto.blend", "objects.json")) and open(os.path.join(out, "objects.json"), "w").write(open(o.open.replace("rockery_grotto.blend", "objects.json")).read()); print(f"{total:,} triangles, {len(new)} nodes, {len(mats) + 1} materials, {os.path.getsize(os.path.join(out, 'grotto.glb')) / 1e6:.1f} MB, {time.time() - t:.0f}s", flush=True)


if __name__ == "__main__": main(sys.argv[1:])
