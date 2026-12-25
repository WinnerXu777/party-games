"""The materials of the house for Blender, made from the same scans and the same table as the live version (live/materials.json here, laid over ../../live/materials.json), so that a picture from
Blender and one from the phone show the same wood and the same plaster. TEX is what live/materials.py writes: its folder png/ holds every scan evened out to the same brightness.

A scan lies on each piece in the piece's own axes, so the grain follows the timber: scan_uv() writes that layout into the UV map "scan" of every mesh, in metres."""
import json
import os
import bpy
import numpy as np
from opera_stage import kit

HERE = os.path.dirname(os.path.abspath(__file__)); LIVE = os.path.join(os.path.dirname(os.path.dirname(HERE)), "live")
lin = lambda h: [((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92 for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))]
def table(here=None):
    """The courtyard's materials, over them the house's, over them those of the room in the folder `here`."""
    return {k: m for d in (LIVE, os.path.join(HERE, "live"), os.path.join(here or HERE, "live")) if os.path.exists(p := os.path.join(d, "materials.json")) for k, m in json.load(open(p)).items()}


class Graph:
    """A few shader nodes, written like sums."""
    def __init__(s, name): s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.nt = s.m.node_tree; s.nt.nodes.clear(); kit.MATERIALS[name] = s.m
    def node(s, kind, **k): n = s.nt.nodes.new("ShaderNode" + kind); [setattr(n, a, v) for a, v in k.items()]; return n
    def put(s, v, inp): s.nt.links.new(v, inp) if isinstance(v, bpy.types.NodeSocket) else setattr(inp, "default_value", v)
    def math(s, op, *a, clamp=False): n = s.node("Math", operation=op, use_clamp=clamp); [s.put(v, n.inputs[i]) for i, v in enumerate(a)]; return n.outputs[0]
    def mul(s, a, b): return s.math("MULTIPLY", a, b)
    def add(s, a, b): return s.math("ADD", a, b)
    def step(s, v, a, b): n = s.node("MapRange", interpolation_type="SMOOTHSTEP"); [s.put(x, n.inputs[i]) for i, x in enumerate((v, a, b))]; return n.outputs[0]
    def mix(s, k, a, b): n = s.node("Mix", data_type="RGBA"); s.put(k, n.inputs["Factor"]); s.put(a, n.inputs[6]); s.put(b, n.inputs[7]); return n.outputs[2]
    def times(s, c, v): n = s.node("VectorMath", operation="SCALE" if not isinstance(v, (list, tuple)) else "MULTIPLY"); s.put(c, n.inputs[0]); s.put(v, n.inputs["Scale" if n.operation == "SCALE" else 1]); return n.outputs[0]
    def attr(s, name): return s.node("Attribute", attribute_name=name).outputs["Fac"]
    def noise(s, at, scale, detail=4.0): n = s.node("TexNoise"); s.put(at, n.inputs["Vector"]); s.put(scale, n.inputs["Scale"]); s.put(detail, n.inputs["Detail"]); return n.outputs[0]


def picture(tex, out, kind, layer):
    """A scan as a small JPEG beside the scene, so that the packed file stays light."""
    from PIL import Image
    to = os.path.join(out, "textures", f"{kind}_{layer}.jpg"); os.makedirs(os.path.dirname(to), exist_ok=True)
    if not os.path.exists(to): q = Image.open(os.path.join(tex, "png", f"{'a' if kind == 'h' else kind}_{layer}.png")); (q.getchannel(q.getbands()[-1]) if kind == "h" else q.convert("RGB")).save(to, quality=90)      # h: where a picture with "cut" has something
    im = bpy.data.images.load(to, check_existing=True); im.colorspace_settings.name = "sRGB" if kind == "c" else "Non-Color"; return im


def make(name, m, tex, out, metres, uv="scan"):
    g = Graph(name); at = g.node("NewGeometry").outputs["Position"]; L = m["col"]; art = m.get("art"); edge = m.get("edge") or ["#000000", 0]; rough = m.get("rough", [1, 0]); size = 1.0 if art else metres.get(L, 1.0) * m.get("scale", 1.0)
    u = g.node("UVMap", uv_map="UVMap" if art else uv).outputs[0]; u = g.times(u, 1 / size); tint = [c / 0.25 for c in lin(m["hex"])] if m.get("hex") else [1, 1, 1]
    c = g.node("TexImage", image=picture(tex, out, "c", L)); g.put(u, c.inputs[0]); s = g.node("TexImage", image=picture(tex, out, "a" if art else "n", L)); g.put(u, s.inputs[0]); q = g.node("SeparateColor"); g.put(s.outputs[0], q.inputs[0])
    l = g.node("RGBToBW"); g.put(c.outputs[0], l.inputs[0]); l = l.outputs[0]; rnd = g.attr("rnd"); n1, n2 = g.noise(at, 0.35), g.noise(at, 1.7); n1, n2 = g.step(n1, 0.28, 0.72), g.step(n2, 0.28, 0.72)
    base = g.times(g.mix(m.get("sat", 1), l, c.outputs[0]), tint); r = g.math("ADD", g.mul(q.outputs[2], rough[0]), rough[1], clamp=True)
    if not art: base = g.times(base, g.mul(g.add(0.78, g.mul(rnd, 0.44)), g.add(0.72, g.mul(n1, 0.56))))
    if edge[1]: w = g.mul(g.step(g.mul(g.attr("edge"), g.add(0.45, g.add(g.mul(l, 1.7), g.mul(n2, 0.5)))), 0.45, 0.8), edge[1]); base = g.mix(w, base, g.times([*lin(edge[0])], g.add(0.6, g.mul(l, 1.6)))); r = g.add(g.mul(r, g.math("SUBTRACT", 1.0, w)), g.mul(w, 0.8))
    ao = g.node("AmbientOcclusion", samples=3, only_local=False); g.put(0.30, ao.inputs["Distance"]); dirt = g.step(g.add(ao.outputs["AO"], g.mul(g.math("SUBTRACT", n2, 0.5), 0.35)), 0.62, 0.12)
    if not m.get("sheen"): base = g.times(base, g.math("SUBTRACT", 1.0, g.mul(dirt, 0.58)))
    if m.get("moss"): k = g.mul(g.step(g.add(g.mul(dirt, 0.4), g.add(g.mul(n1, 0.5), g.mul(g.math("SUBTRACT", 0.42, l), 0.9))), 0.30, 0.75), m["moss"]); base = g.mix(k, base, g.times([0.030, 0.040, 0.012], g.add(0.5, g.mul(l, 2.0)))); r = g.add(r, g.mul(k, 0.2))
    if m.get("wet"): up = g.node("SeparateXYZ"); g.put(g.node("NewGeometry").outputs["Normal"], up.inputs[0]); k = g.mul(g.step(up.outputs[2], 0.7, 0.95), g.step(g.add(g.math("SUBTRACT", 1.0, n1), g.mul(g.math("SUBTRACT", 0.5, l), 0.35)), 0.5, 0.85)); base = g.times(base, g.math("SUBTRACT", 1.0, g.mul(k, 0.45))); r = g.add(g.mul(r, g.math("SUBTRACT", 1.0, k)), g.mul(k, 0.07))
    b = g.node("BsdfPrincipled"); g.put(base, b.inputs["Base Color"]); g.put(r, b.inputs["Roughness"]); g.put(0.92 if L == "metal" else 0.0, b.inputs["Metallic"])
    if m.get("bump", 1) and not art: v = g.node("CombineColor"); g.put(q.outputs[0], v.inputs[0]); g.put(q.outputs[1], v.inputs[1]); g.put(1.0, v.inputs[2]); n = g.node("NormalMap", uv_map=uv); g.put(min(m.get("bump", 1), 2.0), n.inputs["Strength"]); g.put(v.outputs[0], n.inputs["Color"]); g.put(n.outputs[0], b.inputs["Normal"])
    if m.get("sheen"): g.put(m["sheen"] * 0.5, b.inputs["Sheen Weight"])
    if m.get("cut"): h = g.node("TexImage", image=picture(tex, out, "h", L)); g.put(u, h.inputs[0]); g.put(g.math("GREATER_THAN", h.outputs[0], 0.08), b.inputs["Alpha"])
    if m.get("glow"): g.put([*lin(m["glow"][0]), 1], b.inputs["Emission Color"]); g.put(float(m["glow"][1]) if name == "flame" else 0.0, b.inputs["Emission Strength"])
    o = g.node("OutputMaterial"); end = b.outputs[0]
    if m.get("through"): t = g.node("BsdfTranslucent"); g.put(g.times(base, 1.6), t.inputs[0]); x = g.node("MixShader"); g.put(0.45, x.inputs[0]); g.put(end, x.inputs[1]); g.put(t.outputs[0], x.inputs[2]); end = x.outputs[0]
    g.put(end, o.inputs[0]); return g.m


def dust():
    """Dust along the walls. It thins out to nothing, which the phone cannot draw cheaply, so it is in the Blender file only."""
    g = Graph("dust"); at = g.node("NewGeometry").outputs["Position"]; f = g.noise(at, 60.0, 5.0); s = g.node("SeparateXYZ"); g.put(g.node("UVMap", uv_map="UVMap").outputs[0], s.inputs[0]); a = g.step(g.add(g.math("SUBTRACT", 1.0, s.outputs[1]), g.mul(g.math("SUBTRACT", f, 0.5), 0.9)), 0.12, 0.62); b = g.node("BsdfPrincipled"); g.put(g.mix(g.step(f, 0.3, 0.7), [*lin("#4e463a"), 1], [*lin("#857b6a"), 1]), b.inputs["Base Color"]); g.put(1.0, b.inputs["Roughness"]); g.put(a, b.inputs["Alpha"]); o = g.node("OutputMaterial"); g.put(b.outputs[0], o.inputs[0])


def make_all(tex, out, here=None):
    metres = json.load(open(os.path.join(tex, "layers.json")))["metres"]; mats = table(here); [make(k, m, tex, out, metres) for k, m in mats.items()]; dust(); return mats


def scan_uv(me, art=()):
    """Lay the scans on a mesh of the kit: seen from the side a face looks to in its piece's own axes; round pieces are unrolled. The same rule as texture() in live/mesh.py."""
    nl, nv, nf = len(me.loops), len(me.vertices), len(me.polygons)
    if not nl or "pc" not in me.attributes or "scan" in me.uv_layers: return
    def read(d, k, n, t=np.float32): a = np.empty(n, t); d.foreach_get(k, a); return a
    lv = read(me.loops, "vertex_index", nl, np.int32); st = read(me.polygons, "loop_start", nf, np.int32); ct = read(me.polygons, "loop_total", nf, np.int32); face = np.repeat(np.arange(nf), ct); rnd = read(me.attributes["rnd"].data, "value", nv); PC = read(me.attributes["pc"].data, "vector", nv * 3).reshape(-1, 3); uv = read(me.uv_layers["UVMap"].uv, "vector", nl * 2).reshape(-1, 2)
    own_pc = PC - rnd[:, None] * np.array([37.0, 91.0, 53.0], np.float32); P = PC[lv]; a = P - P[st][face]; nx = np.arange(nl) + 1; nx[st + ct - 1] = st; b = P[nx] - P[st][face]; cr = np.cross(a, b); n = np.abs(np.stack([np.bincount(face, cr[:, i], nf) for i in range(3)], 1))[face]; cap = n[:, 2] > np.maximum(n[:, 0], n[:, 1]); s = np.where(cap[:, None], P[:, [0, 1]], np.where((n[:, 0] > n[:, 1])[:, None], P[:, [1, 2]], P[:, [0, 2]]))
    near = np.min([np.abs(uv - P[:, k]).sum(1) for k in ([0, 1], [1, 2], [0, 2])], 0); own = np.bincount(face, near > 0.01, nf)[face] > 0.5 * ct[face]; Q = own_pc[lv]; rad = np.hypot(Q[:, 0], Q[:, 1]); _, g = np.unique(rnd[lv], return_inverse=True); c = np.bincount(g); mean = np.bincount(g, rad) / c; dev = np.sqrt(np.bincount(g, (rad - mean[g]) ** 2) / c)
    turned = own & (mean[g] > 0.05) & (dev[g] < 0.3 * mean[g]) & ~cap; an = np.arctan2(Q[:, 1], Q[:, 0]); first = an[st][face]; an = first + (an - first + np.pi) % (2 * np.pi) - np.pi; s = np.where(turned[:, None], np.stack([an * mean[g], Q[:, 2]], 1), s); me.uv_layers.new(name="scan").uv.foreach_set("vector", s.astype(np.float32).ravel())
