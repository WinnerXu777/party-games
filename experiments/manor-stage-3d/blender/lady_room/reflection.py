"""What the lady's mirror shows: her own room, taken from behind the glass, in three states. Writes sheets/lady_mirror.png and its places into sheets/places.json.

    python reflection.py --blend OUT/lady_room.blend --people PEOPLE --node NPM          # 1.5 min
    python reflection.py ... --again --gain 1.2                                          # 2 s: only the glass itself, brighter or darker, over the pictures of the last time
    python reflection.py ... --quick 2                                                   # one of the three, small, to try a pose: OUT/mirror2.png

    0  the bed, its curtain shut
    1  one half of the curtain is open, and somebody has lain on the pillow
    2  the curtain is shut, and somebody stands behind whoever looks into the glass. The frame cuts off their head

PEOPLE holds the characters' files stand_in.glb, stand_in_robe_d.webp, stand_in_robe_n.webp, hands_c.webp and hair.webp (games/toomany/people/v2 on the characters' branch; nothing there is changed): the one who should not be there wears the same robe in the mirror as in the house.
The camera is the mirrored eye of a player in front of the table, and the light a white lantern at their hand: the colour of the flame comes from the game when it lights the glass. The player does not see themselves, in no state."""
import argparse, json, math, os, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy                                                         # noqa: E402
from mathutils import Matrix, Vector                               # noqa: E402
from PIL import Image                                              # noqa: E402
from scipy.ndimage import gaussian_filter as blur, zoom            # noqa: E402
from lady_room import build as B, things as Y                      # noqa: E402

N, W, H = 1024, 386, 510                                           # the sheet and one glass on it
SLOTS = {"mirror0": (0, 0), "mirror1": (W, 0), "mirror2": (0, H)}
EYE = (-5.36, 3.62, 1.65)                                          # a player one step from the table
FIGURE = (-6.14, 2.715, 0.16)                                      # where the other one stands, and how far they have turned to the glass
HAND = -1.0                                                        # how far the hand that one sees is turned, so that its back shows
ON_TABLE = ("lady.dressing_table", "lady.jewel_box", "lady.candlestick", "lady.powder_box", "lady.hair_oil", "lady.wooden_comb", "lady.silver_comb", "lady.earrings", "lady.hair_string", "lady.jade_bangle", "lady.hairpin", "lady.stool")

def camera(sc):
    """The mirrored eye. What it sees through the glass, turned left to right, is what the player sees in it."""
    G = Y.mirror_frame(B.TABLE @ Y.T(0, 0, Y.TABLE_H)); C, right, n, up = (Vector(G[:3, i]) for i in (3, 0, 1, 2)); n = -n; e = Vector(EYE); far = (e - C).dot(n); eye = e - 2 * far * n; foot = eye + far * n; r = -right
    d = bpy.data.cameras.new("mirror"); o = bpy.data.objects.new("mirror", d); sc.collection.objects.link(o); m = Matrix((r, up, -n)).transposed().to_4x4(); m.translation = eye; o.matrix_world = m; d.sensor_fit = "HORIZONTAL"; d.sensor_width = Y.GLASS_W * 100; d.lens = far * 100; d.shift_x = (C - foot).dot(r) / Y.GLASS_W; d.shift_y = (C - foot).dot(up) / Y.GLASS_W; d.clip_start = far + 0.012; d.clip_end = 60; sc.camera = o; return o

def surface(name, colour, rough, tone=None, relief=None, cut=None, sheen=0.0):
    """tone: a picture whose red channel darkens the colour. relief: red and green are the slope, blue is how much light gets into a fold. cut: a picture whose alpha is the shape, for hair."""
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; p = t.nodes["Principled BSDF"]; p.inputs["Roughness"].default_value = rough; p.inputs["Sheen Weight"].default_value = sheen; new = t.nodes.new; link = t.links.new
    def picture(f): i = new("ShaderNodeTexImage"); i.image = bpy.data.images.load(f, check_existing=True); i.image.colorspace_settings.name = "Non-Color"; return i
    def times(a, b): k = new("ShaderNodeMath"); k.operation = "MULTIPLY"; [link(q, k.inputs[n]) if hasattr(q, "node") else setattr(k.inputs[n], "default_value", q) for n, q in enumerate((a, b))]; return k.outputs[0]
    def parts(i): c = new("ShaderNodeSeparateColor"); link(i.outputs[0], c.inputs[0]); return c.outputs
    k = 1.0
    if tone: k = times(parts(picture(tone))[0], 1.7)
    if relief: r = parts(picture(relief)); k = times(k, r[2]); v = new("ShaderNodeCombineColor"); link(r[0], v.inputs[0]); link(r[1], v.inputs[1]); v.inputs[2].default_value = 1; q = new("ShaderNodeNormalMap"); q.inputs[0].default_value = 1.0; link(v.outputs[0], q.inputs[1]); link(q.outputs[0], p.inputs["Normal"])
    if cut: link(picture(cut).outputs[1], p.inputs["Alpha"])
    x = new("ShaderNodeVectorMath"); x.operation = "SCALE"; x.inputs[0].default_value = colour; link(k, x.inputs[3]) if k != 1.0 else setattr(x.inputs[3], "default_value", 1.0); link(x.outputs[0], p.inputs["Base Color"]); return m

def figure(people, node):
    """The Stand-In as it stands in the house."""
    plain = os.path.join(bpy.app.tempdir, "stand_in.glb"); subprocess.run(["node", os.path.join(HERE, "plain_glb.mjs"), node, os.path.join(people, "stand_in.glb"), plain], check=True)
    import addon_utils; addon_utils.enable("io_scene_gltf2"); old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=plain); new = [o for o in bpy.data.objects if o not in old]; at = lambda f: os.path.join(people, f); robe = surface("robe", (0.0105, 0.0092, 0.0090), 0.9, at("stand_in_robe_d.webp"), at("stand_in_robe_n.webp"), sheen=0.0); skin = surface("skin", (0.080, 0.068, 0.054), 0.55, at("hands_c.webp")); hair = surface("hair", (0.0015, 0.0013, 0.0013), 0.75, cut=at("hair.webp")); under = surface("under", (0.06, 0.055, 0.047), 0.9)
    for o in new:
        if o.type == "ARMATURE": arm = o; continue
        keep = {"robe": robe, "hands": skin, "hair": hair, "under": under, "under2": under, "back": skin, "face": skin}.get(o.name.split(".")[0])
        if keep is None: o.hide_render = True; continue
        o.data.materials.clear(); o.data.materials.append(keep)
    x, y, turn = FIGURE; arm.matrix_world = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(-math.pi / 2 + turn, 4, "Z") @ arm.matrix_world; bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    for o in new:                                                   # the arm inside the sleeve would stick out of its folds
        if o.name.split(".")[0] == "hands": import bmesh; e = o.evaluated_get(dg); high = {i for i, v in enumerate(e.to_mesh().vertices) if (e.matrix_world @ v.co).z > 0.865}; m = bmesh.new(); m.from_mesh(o.data); bmesh.ops.delete(m, geom=[v for v in m.verts if v.index in high], context="VERTS"); m.to_mesh(o.data); m.free()
    return arm

def pose(arm, bone, axis, angle):
    """Turns a bone about an axis of the room, through its own joint."""
    b = arm.pose.bones[bone]; M = arm.matrix_world @ b.matrix; p = M.translation; b.matrix = arm.matrix_world.inverted() @ Matrix.Translation(p) @ Matrix.Rotation(angle, 4, Vector(axis)) @ Matrix.Translation(-p) @ M; bpy.context.view_layer.update()

def aged(a, r):
    """The silver behind the glass has grown old: grey, blind towards the edges, with brown spots along them."""
    h, w = a.shape[:2]; g = a @ np.array([0.30, 0.59, 0.11]); a = a * 0.84 + g[..., None] * np.array([0.155, 0.165, 0.15]); noise = lambda s: (lambda q: (q - q.min()) / np.ptp(q))(blur(r.normal(0, 1, (h, w)), s)); Y_, X = np.mgrid[0:h, 0:w]; e = np.minimum(np.minimum(X, w - 1 - X), np.minimum(Y_, h - 1 - Y_)) / w
    blind = np.clip(1.10 - e / (0.018 + 0.060 * noise(26)), 0, 1) ** 1.8; a = a * (1 - 0.55 * blind[..., None]) + np.array([0.030, 0.024, 0.017]) * blind[..., None]; near = np.clip(1 - e / 0.13, 0, 1) ** 2; spots = np.clip((noise(3.2) * 0.62 + noise(1.2) * 0.38 - 0.775 + 0.27 * near) * 6, 0, 1)[..., None]; a = a * (1 - 0.85 * spots) + np.array([0.012, 0.009, 0.006]) * spots
    veil = noise(40) ** 2 * 0.0015; return a * (0.95 + 0.10 * noise(9))[..., None] + veil[..., None] * np.array([1.0, 1.05, 1.0])

def main():
    ap = argparse.ArgumentParser(); a = ap.add_argument; [a(f, required=True) for f in ("--blend", "--people", "--node")]; a("--quick", type=int); a("--samples", type=int, default=64); a("--gain", type=float, default=1.35); a("--again", action="store_true"); o = ap.parse_args(); out = os.path.dirname(os.path.abspath(o.blend)); from family_house import build
    sheet = Image.new("RGB", (N, N), (30, 26, 20)); path = os.path.join(HERE, "sheets", "lady_mirror.png"); todo = [o.quick] if o.quick is not None else [0, 1, 2]
    for k in [] if o.again else todo:
        bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); sc = bpy.context.scene; camera(sc); build.set_state({0: "", 1: "lady.bed.curtainE=open,lady.bed.pillow=hollow,lady.bed.quilt=back", 2: ""}[k]); [setattr(q, "hide_render", True) for q in bpy.data.objects if q.name.startswith(ON_TABLE)]
        if k == 1: bpy.data.objects["lady.bed.pillow.hollow"].location += Vector((0.10, -0.34, 0.0))      # in the mirror it lies where one sees it
        for q in bpy.data.objects:
            if q.type == "LIGHT" and q.data.type != "SUN": q.hide_render = True
        l = bpy.data.lights.new("white lantern", "POINT"); l.energy = 95; l.color = (1, 0.94, 0.86); l.shadow_soft_size = 0.07; q = bpy.data.objects.new("white lantern", l); q.location = (EYE[0] + 0.30, EYE[1] + 0.33, 1.22); sc.collection.objects.link(q)
        if k == 2: arm = figure(o.people, o.node); pose(arm, "head", (0, 1, 0), 0.10); pose(arm, "handL", (0, 0, 1), HAND)
        sc.render.engine = "CYCLES"; s = 1 if o.quick is not None else 2; sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W * s, H * s, 100; sc.cycles.samples = 32 if o.quick is not None else o.samples; sc.cycles.use_denoising = True; sc.view_settings.view_transform = "Raw"; sc.view_settings.look = "None"; sc.view_settings.exposure = 0; sc.use_nodes = False if hasattr(sc, "use_nodes") else None; sc.render.image_settings.file_format = "OPEN_EXR"; sc.render.image_settings.color_mode = "RGB"; sc.render.filepath = f = os.path.join(out, f"mirror{k}.exr"); bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(f, check_existing=False); v = np.array(im.pixels[:], np.float32).reshape(H * s, W * s, -1)[::-1, ::-1, :3]; print(k, "linear", np.percentile(v.mean(-1), [5, 50, 90, 99]).round(4)); np.save(os.path.join(out, f"mirror{k}.npy"), v)
    for k in todo:
        v = np.load(os.path.join(out, f"mirror{k}.npy")); s = v.shape[0] // H; v = v * o.gain; v = v * (np.maximum(v.mean(-1, keepdims=True), 1e-5) / 0.05) ** 0.12; v = aged(v.astype(float), np.random.default_rng(77)); v = np.clip(v, 0, 1); v = np.where(v < 0.0031308, v * 12.92, 1.055 * v ** (1 / 2.4) - 0.055); p = Image.fromarray((v * 255 + 0.5).astype(np.uint8)).resize((W, H), Image.LANCZOS)
        if o.quick is not None: p.save(os.path.join(out, f"mirror{k}.png"))
        else: sheet.paste(p, SLOTS[f"mirror{k}"])
    if o.quick is None:
        sheet.save(path); q = os.path.join(HERE, "sheets", "places.json"); d = json.load(open(q)); d["places"].update({k: [round((x + 1) / N, 5), round(1 - (y + H - 1) / N, 5), round((x + W - 1) / N, 5), round(1 - (y + 1) / N, 5)] for k, (x, y) in SLOTS.items()}); json.dump(d, open(q, "w"), separators=(",", ":")); print("sheets/lady_mirror.png")

if __name__ == "__main__": main()
