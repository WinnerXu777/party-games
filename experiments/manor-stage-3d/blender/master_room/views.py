"""Paints sheets/master_views.png: the three pictures behind the peephole and the character on the scroll.

    python views.py --tex TEX [--living ../living_room] [--only 0,1,2,3] [--samples 64]

TEX is the folder of ../../live/materials.py. The brush font is the Opera Stage's (Ma Shan Zheng, Open Font License). Each picture is a quarter of the sheet, 512 x 512:

    upper left   the living room seen through the hole, nobody in it
    upper right  the same, and somebody in a wide hat stands at its far end
    lower left   an eye
    lower right  寿, for the scroll over the medicine chest

The living room is the finished one from ../living_room, or from the folder given with --living; then TEX has to be the one that ../family_house/live/sheets.py makes from its sheets. Without that folder a stand-in is built: a table, six stools, two candles. After a new sheet run sheets.py, build.py and phone.py for this room."""
import argparse, math, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE)); sys.path.insert(0, HERE); sys.path[:] = [p for p in sys.path if p != HERE] + [HERE]
from PIL import Image, ImageDraw, ImageFilter, ImageFont
OUT = os.path.join(HERE, "sheets", "master_views.png"); Q = 512; PI = math.pi


# ------------------------------------------------------------------ the living room
def room(b):
    """Stand-in for the furnished living room: only what one makes out by two candles from 0.84 m above the floor."""
    from family_house import furniture as F
    from opera_stage.kit import T, Rz, revolve
    M = T(-0.15, 3.10, 0); b.add(revolve([(0.0, 0.775), (0.52, 0.775), (0.545, 0.765), (0.545, 0.745), (0.50, 0.730), (0.0, 0.730)], 48), "bed_wood", M); b.add(revolve([(0.0, 0.73), (0.44, 0.73), (0.45, 0.66), (0.42, 0.64), (0.09, 0.62), (0.07, 0.45), (0.10, 0.25), (0.13, 0.12), (0.34, 0.06), (0.36, 0.0), (0.0, 0.0)], 32), "bed_wood", M)
    for i in range(6): a = i * PI / 3 + 0.25; r = 0.78 if i != 2 else 1.02; F.stool(b, f"view.stool{i}", M @ T(r * math.cos(a), r * math.sin(a), 0) @ Rz(a)); c = M @ T(0.38 * math.cos(a), 0.38 * math.sin(a), 0.775); b.add(revolve([(0.0, 0.003), (0.026, 0.0), (0.030, 0.008), (0.056, 0.038), (0.062, 0.058), (0.058, 0.058), (0.0, 0.030)], 20), "cream", c)
    F.candle_stick(b, "view.candle", M @ T(-0.05, 0.04, 0.775)); F.candle_stand(b, "view.stand", T(-3.05, 2.05, 0)); F.candle_stand(b, "view.stand2", T(-2.75, 4.65, 0))

def somebody(b):
    """Robe, sleeves, no face, a hat as wide as a door is narrow. Seen from 7 m as a shape against the light."""
    from opera_stage.kit import T, Rz, Rx, Ry, S, ball, revolve, tube
    M = T(-3.20, 4.27, 0); fold = lambda t: 1 + 0.035 * np.sin(9 * t) + 0.02 * np.sin(17 * t + 1); b.add(revolve([(0.0, 0.0), (0.29, 0.0), (0.285, 0.10), (0.25, 0.45), (0.215, 0.85), (0.19, 1.08), (0.205, 1.25), (0.215, 1.38), (0.17, 1.47), (0.075, 1.52), (0.0, 1.53)], 44, wob=fold), "soot", M, S(0.72, 1.0, 1))
    for s in (-1, 1): b.add(tube([(0.0, s * 0.17, 1.42), (0.02, s * 0.25, 1.28), (0.04, s * 0.285, 1.05), (0.07, s * 0.28, 0.84), (0.08, s * 0.275, 0.62)], [0.07, 0.085, 0.095, 0.125, 0.150], 14, squash=0.45, up=(1, 0, 0)), "soot", M)
    b.add(ball(0.085, 0.075, 0.115, 14, 10), "soot", M, T(0.02, 0, 1.615)); b.add(revolve([(0.0, 1.80), (0.05, 1.785), (0.12, 1.735), (0.34, 1.665), (0.385, 1.645), (0.38, 1.638), (0.11, 1.715), (0.0, 1.76)], 48), "soot", M, Ry(0.03))

def look(tex, work, who, samples, path, living):
    import bpy
    from mathutils import Vector
    if living: sys.path.insert(0, os.path.dirname(living))
    from family_house import build, light
    from opera_stage import kit, lighting as OL
    def furnish(coll):
        b = kit.Builder("view")
        if living: from living_room import build as L; L.furnish(coll)
        else: room(b)
        who and somebody(b); b.items and b.build(coll)
    build.build_scene(tex, work, ("shell",), False, furnish, living); sc = bpy.context.scene; W = (1.0, 0.52, 0.22)
    if living: from living_room import hall; lamps = [((float(M[0, 3]), float(M[1, 3]) - 0.24, 1.08), 16.0) for M in hall.LANTERNS.values()] + [((-3.0, 1.55, 1.25), 9.0), ((-3.0, 4.9, 1.25), 5.0)]
    else: lamps = [((-0.20, 3.14, 1.00), 5.0), ((-3.05, 2.05, 1.42), 17.0), ((-2.75, 4.65, 1.42), 8.0)]
    for i, (p, e) in enumerate(lamps): OL.lamp(f"flame{i}", "POINT", p, e, W, 0.012, coll="Candles")
    d = bpy.data.cameras.new("hole"); d.angle = math.radians(50); d.clip_start = 0.01; o = bpy.data.objects.new("hole", d); o.location = (3.86, 3.30, 0.84); o.rotation_euler = (Vector((-3.9, 3.02, 1.05)) - o.location).to_track_quat("-Z", "Y").to_euler(); sc.collection.objects.link(o); sc.camera = o; shoot(sc, samples, path, 2.4)

def shoot(sc, samples, path, exposure):
    import bpy
    sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.render.resolution_x = sc.render.resolution_y = Q; sc.render.resolution_percentage = 100; sc.view_settings.exposure = exposure; sc.render.filepath = path; bpy.ops.render.render(write_still=True)


# ------------------------------------------------------------------ the eye
def noise(shape, cell, seed):
    r = np.random.default_rng(seed); q = Image.fromarray((r.random((max(2, shape[0] // cell) + 1, max(2, shape[1] // cell) + 1)) * 255).astype(np.uint8)); return np.asarray(q.resize(shape[::-1], Image.BICUBIC), np.float32) / 255 - 0.5

def ball_picture(path, n=1400):
    """White of the eye with its veins, a pale iris, a pupil like the prick of a needle. 1 unit is 1 cm; the picture is 2.4 cm wide."""
    y, x = np.mgrid[0:n, 0:n].astype(np.float32); x = (x / n - .5) * 2.4; z = (.5 - y / n) * 2.4; r = np.hypot(x, z); a = np.arctan2(z, x); c = np.empty((n, n, 3), np.float32); c[:] = (0.80, 0.75, 0.66); c *= (1 - 0.30 * np.clip((r - 0.6) / 0.6, 0, 1) ** 1.5)[..., None]; c *= (1 + 0.10 * noise((n, n), 60, 1))[..., None]
    v = Image.new("L", (n, n)); d = ImageDraw.Draw(v); g = np.random.default_rng(7); px = lambda q: (n * (q[0] / 2.4 + .5), n * (.5 - q[1] / 2.4))
    def vein(p, way, long, w, deep=0):
        L = [p]
        for _ in range(int(long / 0.02)):
            way += g.normal(0, 0.24); p = p + 0.02 * np.array([math.cos(way), math.sin(way)])
            if np.hypot(*p) < 0.66: break
            L.append(p); deep < 2 and g.random() < 0.07 and vein(p, way + g.choice([-1, 1]) * g.uniform(0.4, 1.0), long * 0.5, w * 0.6, deep + 1)
        len(L) > 1 and d.line([px(q) for q in L], fill=int(150 + 60 * g.random()), width=max(1, round(w)))
    for i in range(30): t = g.choice([0.0, PI]) + g.normal(0, 0.55); vein(1.19 * np.array([math.cos(t), math.sin(t)]), t + PI + g.normal(0, 0.3), g.uniform(0.25, 0.62), g.uniform(1.5, 4.0))
    v = np.asarray(v.filter(ImageFilter.GaussianBlur(1.3)), np.float32)[..., None] / 255; c = c * (1 - 0.72 * v) + np.array((0.48, 0.07, 0.04)) * 0.72 * v
    R = 0.575; ray = np.interp((a % (2 * PI)) * 60, np.arange(378), np.random.default_rng(3).random(378)); ray2 = np.interp((a % (2 * PI)) * 25, np.arange(159), np.random.default_rng(4).random(159)); t = np.clip((r - 0.10) / (R - 0.10), 0, 1); iris = np.stack([0.80 - 0.16 * t, 0.86 - 0.16 * t, 0.84 - 0.12 * t], -1) * (0.70 + 0.34 * ray * (0.4 + 0.6 * t) + 0.26 * ray2)[..., None]; iris *= (1 - 0.72 * np.clip((r - 0.47) / 0.09, 0, 1) ** 1.4)[..., None]; iris *= (1 - 0.35 * np.exp(-((r - 0.24) / 0.03) ** 2))[..., None]; iris *= np.clip((r - 0.092) / 0.022, 0.01, 1)[..., None]
    k = np.clip((R + 0.02 - r) / 0.05, 0, 1)[..., None]; c = c * (1 - k) + iris * k; Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)).save(path)

def eye(work, samples, path):
    import bpy
    from mathutils import Vector
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = "CYCLES"; tex = os.path.join(work, "ball.png"); ball_picture(tex); coll = sc.collection
    def mesh(name, v, q, uv=None, col=None):
        me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(v, float).tolist(), [], np.asarray(q).tolist()); me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
        if uv is not None: me.uv_layers.new().data.foreach_set("uv", np.asarray(uv, np.float32)[[l.vertex_index for l in me.loops]].ravel())
        if col is not None: me.color_attributes.new("tone", "FLOAT_COLOR", "POINT").data.foreach_set("color", np.c_[col, np.ones(len(col))].astype(np.float32).ravel())
        o = bpy.data.objects.new(name, me); coll.objects.link(o); return o
    def skin(name, rough, **k):
        m = bpy.data.materials.new(name); m.use_nodes = True; p = m.node_tree.nodes["Principled BSDF"]; p.inputs["Roughness"].default_value = rough; [p.inputs[a.replace("_", " ")].__setattr__("default_value", c) for a, c in k.items()]; return m, m.node_tree, p
    grid = lambda nu, nv: [(i * nv + j, i * nv + j + 1, (i + 1) * nv + j + 1, (i + 1) * nv + j) for i in range(nu - 1) for j in range(nv - 1)]
    # the ball, with the bulge over the iris
    n = 220; u = np.linspace(-1.17, 1.17, n); X, Z = np.meshgrid(u, u); r = np.hypot(X, Z); f = np.minimum(1, 1.17 / np.maximum(r, 1e-6)); X, Z = X * f, Z * f; r = np.hypot(X, Z); Y = -np.sqrt(1.2 ** 2 - r ** 2) - 0.09 * np.clip(1 - (r / 0.62) ** 2, 0, 1) ** 1.2
    m, nt, p = skin("ball", 0.22, Coat_Weight=1.0, Coat_Roughness=0.03, Subsurface_Weight=0.12, Subsurface_Scale=0.12); i = nt.nodes.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(tex); nt.links.new(i.outputs[0], p.inputs["Base Color"]); mesh("ball", np.stack([X, Y, Z], -1).reshape(-1, 3), grid(n, n), np.stack([X / 2.4 + .5, Z / 2.4 + .5], -1).reshape(-1, 2)).data.materials.append(m)
    # lids and what lies round them: rings that widen from the edge of the opening
    nt_, nr = 420, 260; th = np.linspace(0, 2 * PI, nt_); d = np.r_[-0.10, -0.05, 0.0, np.linspace(0.012, 1, nr - 3) ** 1.35 * 3.6]; D, A = np.meshgrid(d, th, indexing="ij"); c, s = np.cos(A), np.sin(A); w = np.maximum(D, 0); up = s > 0; ragged = 0.012 * np.sin(A * 9) + 0.008 * np.sin(A * 23 + 1)
    x = 0.02 + (1.13 + w * 0.98) * c; z = np.where(up, (0.66 + ragged + w * 1.02) * np.abs(s) ** (0.86 + 0.14 * np.clip(w, 0, 1)), -(0.545 + ragged + w * 1.0) * np.abs(s) ** (0.95)) + 0.05 * c * np.exp(-w) * -1.0; z = z - 0.09 * np.clip((x - 0.8) / 0.4, 0, 1) * np.exp(-w * 2)
    rr = np.hypot(x, z); lid = -np.sqrt(np.maximum(1.225 ** 2 - rr ** 2, 0.0)) * (rr < 1.225) + np.clip(rr - 1.0, 0, None) * 0.55; face = -0.42 - 0.62 * np.exp(-((z - 2.1) / 0.85) ** 2) * (1 - 0.10 * x) + 0.055 * (x - 0.3) ** 2 * (x < 0.3) - 0.42 * np.clip((x - 1.0) / 1.4, 0, 1.6) ** 1.5 - 0.34 * np.exp(-((z + 2.6) / 1.1) ** 2)
    k = 0.16; y = -k * np.logaddexp(-(lid - 0.085 * np.clip((D + 0.05) / 0.06, 0, 1)) / k, -face / k) + 0.02
    line = lambda at, wide, deep: deep * np.exp(-((w - at) / wide) ** 2); n1 = noise(D.shape, 26, 2); n2 = noise(D.shape, 9, 3); n3 = noise(D.shape, 4, 4)
    y = y + np.where(up, line(0.36 + 0.05 * np.sin(A * 2) + 0.03 * n1, 0.045, 0.17) + line(0.52 + 0.08 * n1, 0.03, 0.05), line(0.24 + 0.05 * n1, 0.035, 0.055) + line(0.62 + 0.14 * n1 + 0.10 * np.cos(A), 0.07, 0.12) + line(0.92 + 0.2 * n1, 0.05, 0.05)) * np.abs(s) ** 0.6
    y = y + 0.05 * np.exp(-((np.abs(np.angle(np.exp(1j * (A - PI)))) - 0.0) / 0.5) ** 2) * np.sin(A * 46 + 3 * n1) * np.clip(w / 0.3, 0, 1) * np.exp(-((w - 0.9) / 0.6) ** 2); y = y + np.clip(w / 0.15, 0, 1) * (0.030 * n1 + 0.018 * n2 + 0.011 * n3)
    y[0] = lid[0] + 0.02; tone = np.empty((*D.shape, 3)); tone[:] = (0.64, 0.625, 0.58); red = np.exp(-(w / 0.07) ** 2)[..., None]; tone = tone * (1 - red) + np.array((0.52, 0.22, 0.17)) * red; dark = (np.exp(-((w - 0.55) / 0.55) ** 2) * np.where(up, 0.38, 0.55))[..., None]; tone = tone * (1 - dark) + np.array((0.30, 0.20, 0.20)) * dark; tone *= (1 + 0.30 * n1 + 0.25 * n3)[..., None]
    m, nt, p = skin("skin", 0.62, Subsurface_Weight=0.25, Subsurface_Scale=0.10); a = nt.nodes.new("ShaderNodeVertexColor"); a.layer_name = "tone"; vo = nt.nodes.new("ShaderNodeTexVoronoi"); vo.feature = "DISTANCE_TO_EDGE"; vo.inputs["Scale"].default_value = 6.5; ra = nt.nodes.new("ShaderNodeMapRange"); ra.inputs["From Max"].default_value = 0.018; bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = 0.30; bu.inputs["Distance"].default_value = 0.02; tc = nt.nodes.new("ShaderNodeNewGeometry"); wa = nt.nodes.new("ShaderNodeTexNoise"); wa.inputs["Scale"].default_value = 2.0; ad = nt.nodes.new("ShaderNodeVectorMath"); ad.operation = "MULTIPLY_ADD"; ad.inputs[1].default_value = (0.35, 0.35, 0.35)
    L = nt.links.new; L(tc.outputs["Position"], ad.inputs[2]); L(wa.outputs["Color"], ad.inputs[0]); L(ad.outputs[0], vo.inputs["Vector"]); L(vo.outputs["Distance"], ra.inputs["Value"]); L(ra.outputs[0], bu.inputs["Height"]); L(bu.outputs[0], p.inputs["Normal"]); mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs["Factor"].default_value = 0.10; L(a.outputs[0], mx.inputs[6]); L(ra.outputs[0], mx.inputs[7]); L(mx.outputs[2], p.inputs["Base Color"])
    mesh("face", np.stack([x, y, z], -1).reshape(-1, 3), grid(*D.shape), None, tone.reshape(-1, 3)).data.materials.append(m)
    # lashes, few and stuck together; the little lump in the corner; the brim of the hat
    from opera_stage.kit import ball as lump, tube; g = np.random.default_rng(5); lash = skin("lash", 0.5, Base_Color=(0.012, 0.009, 0.008, 1))[0]
    def add(name, G, m): mesh(name, G.v, [list(t) + [t[-1]] * 0 for t in (G.q.tolist() if G.q is not None and len(G.q) else [])]).data.materials.append(m)
    for up_, count, long in ((1, 46, 0.42), (-1, 26, 0.20)):
        for q in np.linspace(0.30, PI - 0.30, count) + g.normal(0, 0.03, count): j = int((q if up_ > 0 else 2 * PI - q) / (2 * PI) * (nt_ - 1)); e = np.array([x[3, j], y[3, j] - 0.01, z[3, j]]); out = np.array([math.cos(q) * 0.55 + g.normal(0, 0.18), -0.75, up_ * 0.25]); l = long * g.uniform(0.6, 1.1); t = np.linspace(0, 1, 6)[:, None]; add("lash", tube(e + out * l * t + np.array([0, 0, up_ * 0.55 * l]) * t ** 2.2, np.linspace(0.011, 0.002, 6), 5, caps=False), lash)
    G = lump(0.13, 0.10, 0.10, 14, 10); G.v = G.v * [0.8, 0.8, 0.8] + [1.05, -0.52, -0.12]; add("corner", G, skin("wet", 0.2, Base_Color=(0.42, 0.15, 0.12, 1), Subsurface_Weight=0.3, Subsurface_Scale=0.05)[0])
    t = np.linspace(-1.1, 1.1, 90); straw = skin("straw", 0.8, Base_Color=(0.16, 0.10, 0.055, 1))[0]
    for i in range(9): R0 = 9.0 + i * 0.13; add("brim", tube(np.stack([R0 * np.sin(t), -2.6 + i * 0.16 + 0.03 * np.sin(t * 160 + i * PI), 1.42 + i * 0.10 + R0 * (1 - np.cos(t)) * -0.42 + 0.0 * t], 1), 0.085, 7, caps=False), straw)
    for name, p, e, size, c in (("lantern", (-3.2, -6.0, -3.0), 230, 0.45, (1.0, 0.62, 0.34)), ("rest", (4.0, -6.0, 0.5), 16, 2.0, (0.45, 0.58, 0.85))): l = bpy.data.lights.new(name, "AREA"); l.energy = e; l.size = size; l.color = c; o = bpy.data.objects.new(name, l); o.location = p; o.rotation_euler = (Vector((0, -1, 0)) - o.location).to_track_quat("-Z", "Y").to_euler(); coll.objects.link(o)
    w_ = bpy.data.worlds.new("dark"); sc.world = w_; w_.use_nodes = True; w_.node_tree.nodes["Background"].inputs[0].default_value = (0, 0, 0, 1); cd = bpy.data.cameras.new("hole"); cd.angle = math.radians(25); cd.clip_start = 0.01; o = bpy.data.objects.new("hole", cd); o.location = (0.0, -9.6, 0.10); o.rotation_euler = (PI / 2, 0, 0); coll.objects.link(o); sc.camera = o; sc.view_settings.view_transform = "AgX"; shoot(sc, samples, path, 0.10)


# ------------------------------------------------------------------ the scroll
def longevity():
    """寿 with a dry brush on old paper, and a red seal without a name."""
    n = 1024; r = np.random.default_rng(11); paper = np.empty((n, n, 3), np.float32); paper[:] = (0.63, 0.53, 0.37); g = 0.5 + noise((n, n), 200, 1) * 0.5 + noise((n, n), 50, 2) * 0.18 + noise((n, n), 5, 3) * 0.10; paper *= (0.80 + 0.36 * g)[..., None]; y, x = np.mgrid[0:n, 0:n] / n; edge = np.minimum(np.minimum(x - 0.13, 0.87 - x), np.minimum(y, 1 - y)); paper *= (0.72 + 0.28 * np.clip(edge / 0.10, 0, 1) ** 0.6)[..., None]
    [paper.__setitem__((slice(int(q * n), int(q * n) + 3), slice(None)), paper[int(q * n): int(q * n) + 3] * 0.86) for q in (0.21, 0.40, 0.605, 0.81)]                                               # it was kept rolled
    f = ImageFont.truetype(os.path.join(HERE, "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf"), 760); im = Image.new("L", (n, n)); d = ImageDraw.Draw(im); q = d.textbbox((0, 0), "寿", font=f); d.text(((n - q[2] - q[0]) / 2, 455 - (q[3] + q[1]) / 2), "寿", 255, font=f); im = im.resize((int(n * 0.88), n), Image.LANCZOS); t = Image.new("L", (n, n)); t.paste(im, (int(n * 0.06), 0)); ink = np.asarray(t.filter(ImageFilter.GaussianBlur(2.0)), np.float32) / 255
    streak = np.asarray(Image.fromarray(((noise((n, n), 3, 5) + 0.5) * 255).astype(np.uint8)).resize((n, n)).transform((n, n), Image.AFFINE, (0.10, 0.02, 0, -0.35, 1, 200), Image.BICUBIC), np.float32) / 255; dry = np.clip((noise((n, n), 170, 8) - 0.02) * 4, 0, 1); ink = np.clip((ink - 0.42) * 5, 0, 1) * (1 - 0.75 * dry * (streak > 0.52)); paper = paper * (1 - ink[..., None] * 0.93) + np.array((0.035, 0.03, 0.028)) * ink[..., None] * 0.93
    s = Image.new("L", (110, 110), 0); d = ImageDraw.Draw(s); d.rounded_rectangle((4, 4, 105, 105), 10, fill=235); [d.line(k, fill=0, width=8) for k in (((28, 20), (28, 90)), ((28, 24), (82, 24)), ((82, 24), (82, 60)), ((46, 42), (66, 42)), ((46, 42), (46, 88)), ((46, 88), (86, 88)), ((66, 60), (66, 74)))]; s = np.asarray(s.rotate(-3).filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255 * (0.65 + 0.5 * r.random((110, 110)))
    k = np.clip(s, 0, 1)[..., None] * 0.85; paper[838:948, 700:810] = paper[838:948, 700:810] * (1 - k) + np.array((0.46, 0.07, 0.035)) * k; return Image.fromarray((np.clip(paper, 0, 1) * 255).astype(np.uint8)).resize((Q, Q), Image.LANCZOS)

def through_the_hole(im, gain=1.0):
    """Round, and dark towards the edge of the hole."""
    y, x = np.mgrid[0:Q, 0:Q]; r = np.hypot(x - Q / 2 + .5, y - Q / 2 + .5) / (Q / 2); a = np.asarray(im.convert("RGB"), np.float32) * gain * np.clip((0.985 - r) / 0.30, 0, 1)[..., None] ** 0.8; return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("--tex", required=True); a("--living", default=os.path.join(HERE, "..", "living_room")); a("--only", default="0,1,2,3"); a("--samples", type=int, default=96); a("--work", default="/tmp/master_views"); o = ap.parse_args(); os.makedirs(o.work, exist_ok=True); living = os.path.abspath(o.living) if os.path.isdir(o.living) else None; sheet = Image.open(OUT).convert("RGB") if os.path.exists(OUT) else Image.new("RGB", (2 * Q, 2 * Q), (30, 26, 22))
    if sheet.size != (2 * Q, 2 * Q): sheet = sheet.resize((2 * Q, 2 * Q))
    for k in o.only.split(","):
        p = os.path.join(o.work, f"view{k}.png")
        if k in "01": look(os.path.abspath(o.tex), o.work, k == "1", o.samples, p, living); sheet.paste(through_the_hole(Image.open(p)), (Q * int(k), 0))
        elif k == "2": eye(o.work, o.samples, p); sheet.paste(through_the_hole(Image.open(p)), (0, Q))
        else: sheet.paste(longevity(), (Q, Q))
    sheet.save(OUT); print("saved", OUT)
