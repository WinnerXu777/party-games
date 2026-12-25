"""Carvings as pictures, for drawing the hall live on a phone.

    python ancestral_hall/carvings.py --out OUT/live            # carved_gilt1, carved_gilt2, carved_wood: .png colour, _n.png light directions, roughness and metal, _h.png height

The full hall keeps every carving as real geometry (hall.relief). Here the same height fields are laid out side by side on square sheets, painted by the hall's own
materials and photographed straight from the front, so the pictures match the full model exactly. sheet() then gives hall.relief a coarse copy with picture coordinates.
A panel that repeats (door leaves, plinth, roof braces) uses the same piece of a sheet everywhere.
"""
import argparse
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import numpy as np  # noqa: E402

SIZE, GAP = 1024, 8                                                # pixels a side, empty rim round each piece
# sheet: (material, [(carving, pixels per metre, cut into n along its long side, left, top)]); the pieces of a cut carving follow each other downwards ("v") or to the right ("h")
SHEETS = {
    "carved_gilt1": ("gilt", [("valance", 783, 3, "v", 8, 8)]),
    "carved_gilt2": ("gilt", [("side", 690, 2, "h", 8, 8), ("coffin_head", 800, 1, "h", 450, 8), ("crest", 1000, 1, "h", 450, 500), ("tablet_crest", 1000, 1, "h", 860, 500), ("plinth", 800, 1, "h", 8, 744)]),
    "carved_wood": ("carved_dark", [("door_skirt", 950, 1, "h", 8, 8), ("door_waist", 950, 1, "h", 8, 606), ("altar_apron", 700, 2, "v", 8, 776), ("table_apron", 660, 1, "h", 8, 936), ("table_apron_side", 660, 1, "h", 612, 936), ("brace", 600, 1, "h", 556, 8), ("hump", 600, 1, "h", 556, 260)]),
}


def pieces():
    """carving -> list of (sheet, along, from, to, left, top, pixels per metre): which stretch of it lies where. `along` is 0 when it is cut across its width, 1 across its height."""
    from ancestral_hall.hall import REL
    out = {}
    for sheet, (_, items) in SHEETS.items():
        for name, ppm, n, way, left, top in items:
            R = REL[name]; k = 0 if R.w >= R.h else 1; L = (R.w, R.h)[k]; out[name] = []
            for i in range(n):
                a, b = -L / 2 + L * i / n, -L / 2 + L * (i + 1) / n; w, h = ((b - a), R.h) if k == 0 else (R.w, (b - a)); out[name].append((sheet, k, a, b, left, top, ppm))
                if left + w * ppm > SIZE - 4 or top + h * ppm > SIZE - 4: raise SystemExit(f"{name} does not fit on {sheet}: {left + w * ppm:.0f} x {top + h * ppm:.0f}")
                left, top = (left, top + h * ppm + GAP) if way == "v" else (left + w * ppm + GAP, top)
    return out


def place(name, x, z):
    """What hall.relief notes on a carving in the live build: which carving it is (1000 and more, in twos) and where on it, 0 to 1 each way."""
    from ancestral_hall.hall import REL
    R = REL[name]; return np.stack([1000 + 2 * list(REL).index(name) + np.clip(x / R.w + 0.5, 0, 1), np.clip(z / R.h + 0.5, 0, 1)], -1)

def on_sheets(uv, start, n):
    """Turn those notes into sheets and picture coordinates. uv: one row per face corner; start, n: the corners of each face. Returns the sheet of each face ("" = no carving) and all coordinates. A face belongs to the piece its middle lies on."""
    from ancestral_hall.hall import REL
    names = list(REL); face = np.repeat(np.arange(len(n)), n); k = np.where(uv[start, 0] >= 999, np.floor((uv[start, 0] - 1000) / 2 + 1e-6), -1).astype(int); sheet = np.full(len(n), "", dtype="U16"); out = uv.astype(np.float64); P = pieces()
    for i in np.unique(k[k >= 0]):
        R = REL[names[i]]; x = (uv[:, 0].astype(float) - 1000 - 2 * i - 0.5) * R.w; z = (uv[:, 1] - 0.5) * R.h; mine = k == i
        for q, (sh, way, a, b, left, top, ppm) in enumerate(P[names[i]]):
            m = np.bincount(face, x if way == 0 else z, len(n)) / n; on = mine & ((m >= a) | (q == 0)) & ((m < b) | (q == len(P[names[i]]) - 1)); x0, z1 = (a, R.h / 2) if way == 0 else (-R.w / 2, b); c = on[face]; sheet[on] = sh; out[c] = np.stack([(left + (x[c] - x0) * ppm) / SIZE, 1 - (top + (z1 - z[c]) * ppm) / SIZE], -1)
    return sheet, out


def lay_out(sheet):
    """The carvings of one sheet as one Blender object of 1 x 1 m, standing upright like in the hall."""
    from ancestral_hall import hall
    from opera_stage import kit
    from opera_stage.kit import S, T
    b = kit.Builder(sheet); mat, items = SHEETS[sheet]
    for name, *_ in items:
        for sh, k, a, b_, left, top, ppm in pieces()[name]:
            R = hall.REL[name]; s = ppm / SIZE; m = 0.004; g = hall.relief(name, 1, False, seg=(a - m, b_ + m) if k == 0 else None, segz=(a - m, b_ + m) if k else None); x0, z1 = (a, R.h / 2) if k == 0 else (-R.w / 2, b_)
            b.add(g, mat, T(left / SIZE - 0.5 - x0 * s, 0, 0.5 - top / SIZE - z1 * s) @ S(s, s, s), rnd=0.31)
    return b.build(kit.collection("Sheets"))


def photograph(mat, what, path, samples, on=None):
    """One picture of the sheet (or of the objects `on`) seen straight on, showing one property of the material instead of its look."""
    import bpy
    m = mat.copy(); nt = m.node_tree; p = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"); out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"); em = nt.nodes.new("ShaderNodeEmission")
    def feed(sock, to):
        if sock.is_linked: nt.links.new(sock.links[0].from_socket, to)
        else: to.default_value = tuple(sock.default_value) if hasattr(sock.default_value, "__len__") else (to.default_value.__class__(sock.default_value) if not hasattr(to.default_value, "__len__") else (sock.default_value,) * 3 + (1,))
    if what == "colour": feed(p.inputs["Base Color"], em.inputs[0])
    elif what == "surface":                                        # red roughness, green metal, blue how open the spot is
        c = nt.nodes.new("ShaderNodeCombineColor"); ao = nt.nodes.new("ShaderNodeAmbientOcclusion"); ao.inputs["Distance"].default_value = 0.022; ao.samples = 24; feed(p.inputs["Roughness"], c.inputs[0]); feed(p.inputs["Metallic"], c.inputs[1]); nt.links.new(ao.outputs["AO"], c.inputs[2]); nt.links.new(c.outputs[0], em.inputs[0])
    else:                                                          # x right, y up, z towards the eye; the sheet faces -Y
        x = nt.nodes.new("ShaderNodeSeparateXYZ"); c = nt.nodes.new("ShaderNodeCombineColor"); n = p.inputs["Normal"]; g = nt.nodes.new("ShaderNodeNewGeometry"); nt.links.new(n.links[0].from_socket if n.is_linked else g.outputs["Normal"], x.inputs[0]) if what == "normal" else nt.links.new(g.outputs["Position"], x.inputs[0])
        for i, (axis, k, o) in enumerate(((0, 0.5, 0.5), (2, 0.5, 0.5), (1, -0.5, 0.5)) if what == "normal" else ((1, -25.0, 0.0),) * 3): q = nt.nodes.new("ShaderNodeMath"); q.operation = "MULTIPLY_ADD"; nt.links.new(x.outputs[axis], q.inputs[0]); q.inputs[1].default_value = k; q.inputs[2].default_value = o; nt.links.new(q.outputs[0], c.inputs[i])
        nt.links.new(c.outputs[0], em.inputs[0])
    nt.links.new(em.outputs[0], out.inputs["Surface"]); sc = bpy.context.scene
    for o in on or bpy.data.collections["Sheets"].objects:
        for k in o.material_slots:
            if k.material == mat: k.material = m
    sc.view_settings.view_transform = "Standard" if what == "colour" else "Raw"; sc.cycles.samples = samples; sc.render.filepath = path; bpy.ops.render.render(write_still=True)


def main():
    import bpy
    from PIL import Image
    from scipy import ndimage
    ap = argparse.ArgumentParser(); ap.add_argument("--out", required=True); ap.add_argument("--only", default=",".join(SHEETS)); o = ap.parse_args(); os.makedirs(o.out, exist_ok=True)
    from ancestral_hall import build, hall
    from opera_stage import kit
    build.materials(o.out); sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 0
    sc.render.resolution_x = sc.render.resolution_y = SIZE; sc.render.film_transparent = True; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"; sc.render.dither_intensity = 0; sc.view_settings.look = "None"
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); cam.data.type = "ORTHO"; cam.data.ortho_scale = 1.0; cam.location = (0, -2, 0); cam.rotation_euler = (np.pi / 2, 0, 0); sc.collection.objects.link(cam); sc.camera = cam
    for sheet in o.only.split(","):
        mat = kit.MATERIALS[SHEETS[sheet][0]]; P = {}
        for what, n in (("colour", 16), ("surface", 12), ("normal", 16), ("height", 1)): f = os.path.join(o.out, f"_{sheet}_{what}.png"); ob = lay_out(sheet); photograph(mat, what, f, n); bpy.data.objects.remove(ob); P[what] = np.asarray(Image.open(f).convert("RGBA"), np.float32) / 255; os.remove(f)
        there = P["colour"][..., 3] > 0.99; near = ndimage.distance_transform_edt(~there, return_distances=False, return_indices=True); fill = lambda a: a[near[0], near[1]]                                  # the rims repeat the nearest carving, so nothing foreign bleeds in from afar
        ao = np.clip(fill(P["surface"][..., 2]), 0, 1) ** 1.3; c = fill(P["colour"][..., :3]); lin = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4) * (0.25 + 0.75 * ao)[..., None]; c = np.where(lin <= 0.0031308, lin * 12.92, 1.055 * lin ** (1 / 2.4) - 0.055)
        n = fill(P["normal"][..., :3]); s = fill(P["surface"]); save = lambda a, tail: Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save(os.path.join(o.out, sheet + tail + ".png"))
        save(c, ""); save(np.dstack([n[..., 0], n[..., 1], s[..., 0], s[..., 1]]), "_n"); save(fill(P["height"][..., 0]), "_h"); print(sheet, "average colour", lin.mean((0, 1)).round(3), f"filled {there.mean():.0%}", flush=True)

if __name__ == "__main__": main()
