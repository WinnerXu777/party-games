"""Physically based shaders for the Opera Stage.

Wood, stone, lacquer, clay, plaster and foliage are solid procedural materials driven by the piece
coordinates the mesh kit stores ('pc', Z along the grain), so they stay sharp at any distance and wrap
round edges. Painted and woven surfaces use the artwork from textures.py. Colours are given as sRGB hex.
"""
import bpy
from . import kit


def lin(h, a=1.0):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (a,)


class Nodes:
    """Thin wrapper that makes node trees readable as expressions."""
    def __init__(self, name):
        self.mat = bpy.data.materials.new(name); self.nt = self.mat.node_tree; self.nt.nodes.clear()
        self.out = self.nt.nodes.new("ShaderNodeOutputMaterial"); kit.MATERIALS[name] = self.mat

    def new(self, t, **props):
        n = self.nt.nodes.new(t)
        for k, v in props.items(): setattr(n, k, v)
        return n

    def link(self, a, b): self.nt.links.new(a, b)

    def put(self, sock, v):
        if v is None: return
        if isinstance(v, bpy.types.NodeSocket): self.link(v, sock)
        elif isinstance(v, str): sock.default_value = lin(v)
        else: sock.default_value = v

    # inputs
    def attr(self, name, out="Vector"): n = self.new("ShaderNodeAttribute"); n.attribute_name = name; return n.outputs[out]
    def pc(self, sx=1.0, sy=None, sz=None):
        sy = sx if sy is None else sy; sz = sx if sz is None else sz
        return self.vmath("MULTIPLY", self.attr("pc"), (sx, sy, sz))
    def world(self): return self.new("ShaderNodeNewGeometry").outputs["Position"]
    def up(self): return self.sep(self.new("ShaderNodeNewGeometry").outputs["Normal"])[2]
    def rnd(self):
        """Per piece random, also different for every scattered instance."""
        a = self.attr("rnd", "Factor"); b = self.new("ShaderNodeObjectInfo").outputs["Random"]; return self.math("FRACT", self.math("ADD", a, b))
    def edge(self): return self.attr("edge", "Factor")
    def sep(self, v): n = self.new("ShaderNodeSeparateXYZ"); self.put(n.inputs[0], v); return n.outputs
    def comb(self, x, y, z):
        n = self.new("ShaderNodeCombineXYZ")
        for s, v in zip(n.inputs, (x, y, z)): self.put(s, v)
        return n.outputs[0]

    # maths
    def math(self, op, a, b=None, c=None, clamp=False):
        n = self.new("ShaderNodeMath"); n.operation = op; n.use_clamp = clamp
        for s, v in zip(n.inputs, (a, b, c)): self.put(s, v)
        return n.outputs[0]
    def mul(self, a, b): return self.math("MULTIPLY", a, b)
    def add(self, a, b): return self.math("ADD", a, b)
    def vmath(self, op, a, b=None):
        n = self.new("ShaderNodeVectorMath"); n.operation = op; self.put(n.inputs[0], a)
        if b is not None: self.put(n.inputs[1], b)
        return n.outputs["Value"] if op in ("LENGTH", "DISTANCE", "DOT_PRODUCT") else n.outputs["Vector"]
    def rng(self, v, a, b, c=0.0, d=1.0, smooth=True):
        n = self.new("ShaderNodeMapRange"); n.interpolation_type = "SMOOTHSTEP" if smooth else "LINEAR"
        for k, x in (("Value", v), ("From Min", a), ("From Max", b), ("To Min", c), ("To Max", d)): self.put(n.inputs[k], x)
        return n.outputs[0]
    def mix(self, a, b, f, mode="MIX"):
        n = self.new("ShaderNodeMix"); n.data_type = "RGBA"; n.blend_type = mode; self.put(n.inputs[0], f); self.put(n.inputs[6], a); self.put(n.inputs[7], b); return n.outputs[2]
    def lerp(self, a, b, f):
        """Mix two plain numbers (or value sockets)."""
        n = self.new("ShaderNodeMix"); self.put(n.inputs[0], f); self.put(n.inputs[2], a); self.put(n.inputs[3], b); return n.outputs[0]
    def value(self, col, v, sat=1.0, hue=0.5):
        n = self.new("ShaderNodeHueSaturation"); self.put(n.inputs["Hue"], hue); self.put(n.inputs["Saturation"], sat); self.put(n.inputs["Value"], v); self.put(n.inputs["Color"], col); return n.outputs[0]

    # patterns
    def noise(self, vec, scale=1.0, detail=3.0, rough=0.55, dist=0.0, out="Factor"):
        n = self.new("ShaderNodeTexNoise"); self.put(n.inputs["Vector"], vec); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = detail
        n.inputs["Roughness"].default_value = rough; n.inputs["Distortion"].default_value = dist; return n.outputs[out]
    def voronoi(self, vec, scale=1.0, feature="F1", out="Distance"):
        n = self.new("ShaderNodeTexVoronoi"); n.feature = feature; self.put(n.inputs["Vector"], vec); n.inputs["Scale"].default_value = scale; return n.outputs[out]
    def image(self, path, vec=None, cs="sRGB", ext="REPEAT", interp="Linear"):
        n = self.new("ShaderNodeTexImage"); n.image = bpy.data.images.load(path, check_existing=True); n.image.colorspace_settings.name = cs; n.image.alpha_mode = "CHANNEL_PACKED"
        n.extension = ext; n.interpolation = interp
        if vec is not None: self.put(n.inputs[0], vec)
        return n.outputs["Color"], n.outputs["Alpha"]
    def uv(self, sx=1.0, sy=1.0):
        n = self.new("ShaderNodeUVMap"); n.uv_map = "UVMap"; return n.outputs[0] if sx == sy == 1.0 else self.vmath("MULTIPLY", n.outputs[0], (sx, sy, 1.0))
    def bump(self, h, dist, strength=1.0, normal=None):
        """dist in metres: the height of a 0..1 change in h."""
        n = self.new("ShaderNodeBump"); n.inputs["Strength"].default_value = strength; n.inputs["Distance"].default_value = dist; self.put(n.inputs["Height"], h); self.put(n.inputs["Normal"], normal); return n.outputs[0]

    # outputs
    def principled(self, **kw):
        n = self.new("ShaderNodeBsdfPrincipled"); names = dict(color="Base Color", rough="Roughness", metal="Metallic", normal="Normal", coat="Coat Weight", coat_rough="Coat Roughness",
            coat_normal="Coat Normal", sheen="Sheen Weight", sheen_rough="Sheen Roughness", sheen_tint="Sheen Tint", emit="Emission Color", emit_str="Emission Strength", trans="Transmission Weight",
            ior="IOR", sss="Subsurface Weight", sss_r="Subsurface Radius", sss_s="Subsurface Scale", spec="Specular IOR Level", alpha="Alpha", aniso="Anisotropic", diffuse_rough="Diffuse Roughness")
        for k, v in kw.items(): self.put(n.inputs[names[k]], v)
        return n.outputs[0]
    def finish(self, shader, volume=None):
        self.link(shader, self.out.inputs["Surface"])
        for i, n in enumerate(self.nt.nodes): n.location = ((i % 12) * 200 - 2400, -(i // 12) * 260)
        return self.mat


# ------------------------------------------------------------------ families
def wood(name, light, dark, rough=0.42, fig=9.0, coat=0.0, wear="#b58a5a", wear_amt=0.5, dust=0.0, tone=0.35, bump=0.0006):
    """Solid timber: growth rings, fibres and pores along the grain, tone per board, worn edges."""
    n = Nodes(name); r = n.rnd()
    warp = n.noise(n.pc(3.0, 3.0, 0.35), 1.0, 2.0); base = n.noise(n.pc(fig, fig, fig * 0.05), 1.0, 2.0, 0.5)
    rings = n.add(n.mul(n.math("PINGPONG", n.add(n.mul(base, 26.0), n.mul(warp, 7.0)), 1.0), 0.55), n.mul(n.math("PINGPONG", n.add(n.mul(base, 7.0), n.mul(warp, 3.0)), 1.0), 0.45))
    fibre = n.noise(n.pc(160, 160, 4.0), 1.0, 3.0, 0.65); pores = n.rng(n.noise(n.pc(420, 420, 9.0), 1.0, 1.0), 0.60, 0.72)
    f = n.add(n.mul(rings, 0.45), n.mul(fibre, 0.65)); col = n.mix(dark, light, n.rng(f, 0.18, 0.86)); col = n.mix(col, dark, n.mul(pores, 0.55))
    col = n.value(col, n.rng(r, 0, 1, 1 - tone, 1 + tone, False), n.rng(n.math("FRACT", n.mul(r, 7.3)), 0, 1, 0.85, 1.1, False), n.rng(n.math("FRACT", n.mul(r, 3.7)), 0, 1, 0.488, 0.508, False))
    patch = n.noise(n.pc(2.2), 1.0, 4.0); col = n.value(col, n.rng(patch, 0.25, 0.75, 0.78, 1.14))
    w = n.mul(n.mul(n.edge(), n.rng(n.noise(n.pc(26, 26, 7), 1.0, 3.0), 0.42, 0.68)), wear_amt); col = n.mix(col, wear, w)
    if dust: d = n.mul(n.mul(n.rng(n.up(), 0.6, 0.98), n.rng(n.noise(n.world(), 5.0, 4.0), 0.35, 0.75)), dust); col = n.mix(col, "#8d8474", d)
    rg = n.add(n.mul(fibre, 0.20), n.add(rough - 0.12, n.mul(patch, 0.10)))
    if dust: rg = n.add(rg, n.mul(d, 0.35))
    nor = n.bump(n.add(n.mul(fibre, 0.7), n.mul(rings, 0.4)), bump)
    return n.finish(n.principled(color=col, rough=rg, normal=nor, coat=coat, coat_rough=0.16))


def lacquer(name, base, deep, under="#2a120b", rough=0.30, coat=0.55, grime=0.5, chips=0.8):
    """Old Chinese lacquer: deep gloss coat, sun-faded patches, hairline cracks and chipped edges."""
    n = Nodes(name); r = n.rnd(); big = n.noise(n.pc(1.4, 1.4, 0.8), 1.0, 4.0); fine = n.noise(n.pc(40, 40, 14), 1.0, 3.0)
    col = n.mix(deep, base, n.rng(n.add(n.mul(big, 0.8), n.mul(fine, 0.2)), 0.30, 0.68)); col = n.value(col, n.rng(r, 0, 1, 0.86, 1.10, False))
    cr = n.noise(n.pc(34, 34, 1.3), 1.0, 2.0, 0.5); crack = n.rng(n.math("ABSOLUTE", n.math("SUBTRACT", cr, 0.5)), 0.0, 0.012, 1.0, 0.0); crack = n.mul(crack, n.rng(big, 0.45, 0.65))
    ch = n.mul(n.mul(n.edge(), n.rng(n.noise(n.pc(22, 22, 9), 1.0, 4.0, 0.7), 0.54, 0.60)), chips); bare = n.math("MAXIMUM", n.mul(crack, 0.7), ch)
    col = n.mix(col, under, bare); g = n.mul(n.rng(n.noise(n.world(), 2.6, 5.0, 0.65), 0.45, 0.80), grime); col = n.mix(col, n.value(col, 0.35, 0.7), g)
    rg = n.add(n.add(rough - 0.06, n.mul(fine, 0.14)), n.add(n.mul(g, 0.30), n.mul(bare, 0.35)))
    nor = n.bump(n.math("SUBTRACT", n.mul(n.noise(n.pc(9, 9, 3), 1.0, 2.0), 0.6), n.mul(bare, 0.5)), 0.0012)
    ct = n.math("SUBTRACT", coat, n.add(n.mul(bare, coat), n.mul(g, coat * 0.6)), clamp=True)
    return n.finish(n.principled(color=col, rough=rg, normal=nor, coat=ct, coat_rough=n.add(0.07, n.mul(fine, 0.12)), coat_normal=nor))


def stone(name, light, dark, speck="#1d1e1f", rough=0.62, moss=0.35, wet=0.0, stain=0.5, bump=0.0022, tone=0.22, polish=0.0):
    """Granite or bluestone: crystals, veins and pitting; moss in damp hollows; optional rain film."""
    n = Nodes(name); r = n.rnd(); P = n.pc(); W = n.world()
    big = n.noise(P, 2.4, 5.0, 0.6); mid = n.noise(P, 13.0, 4.0, 0.6); cry = n.noise(P, 190.0, 2.0, 0.6); sp = n.rng(n.noise(P, 330.0, 1.0), 0.62, 0.70)
    col = n.mix(dark, light, n.rng(n.add(n.mul(big, 0.55), n.add(n.mul(mid, 0.25), n.mul(cry, 0.22))), 0.30, 0.72)); col = n.mix(col, speck, n.mul(sp, 0.55))
    col = n.value(col, n.rng(r, 0, 1, 1 - tone, 1 + tone, False), 1.0, n.rng(n.math("FRACT", n.mul(r, 5.1)), 0, 1, 0.485, 0.515, False))
    st = n.mul(n.rng(n.noise(W, 0.9, 5.0, 0.6), 0.48, 0.76), stain); col = n.mix(col, n.value(col, 0.42, 1.1, 0.49), st)
    col = n.mix(col, light, n.mul(n.mul(n.edge(), n.rng(mid, 0.45, 0.65)), 0.35))
    rg = n.add(n.add(rough - 0.10, n.mul(mid, 0.16)), n.mul(cry, 0.08)); h = n.add(n.mul(big, 0.9), n.add(n.mul(mid, 0.45), n.mul(cry, 0.10)))
    if polish: rg = n.math("SUBTRACT", rg, n.mul(n.rng(n.noise(W, 1.7, 2.0), 0.35, 0.65), polish))
    if moss:
        m = n.mul(n.rng(n.add(n.mul(n.noise(W, 1.3, 6.0, 0.68), 0.75), n.mul(n.noise(W, 24.0, 3.0), 0.25)), 0.54, 0.66), moss)
        col = n.mix(col, n.mix("#25341a", "#4a5a26", n.noise(W, 60.0, 2.0)), m); rg = n.add(rg, n.mul(m, 0.25))
    nor = n.bump(h, bump)
    if wet:                                                         # thin rain film: dark, glossy, flat where it pools
        pud = n.noise(W, 0.42, 4.0, 0.55); damp = n.rng(pud, 0.18, 0.66); pool = n.mul(n.rng(n.add(pud, n.mul(big, 0.10)), 0.525, 0.580), wet); up = n.rng(n.up(), 0.9, 0.99); damp = n.mul(n.mul(damp, up), wet); pool = n.mul(pool, up)
        col = n.value(col, n.rng(damp, 0, 1, 0.94, 0.70, False), 1.06); col = n.mix(col, n.value(col, 0.80), pool); rg = n.lerp(rg, 0.20, n.mul(damp, 0.62)); rg = n.lerp(rg, 0.035, pool)
        rip = n.bump(n.noise(W, 7.0, 2.0), 0.0004); sm = n.new("ShaderNodeMix"); sm.data_type = "VECTOR"; n.link(pool, sm.inputs[0]); n.link(nor, sm.inputs[4]); n.link(rip, sm.inputs[5]); nor = sm.outputs[1]
    return n.finish(n.principled(color=col, rough=rg, normal=nor))


def clay(name="roof_tile", base="#4b5157", dark="#24282c"):
    """Fired grey roof tile: every tile a slightly different firing, with soot, lichen and moss."""
    n = Nodes(name); r = n.rnd(); W = n.world(); P = n.pc()
    m1 = n.noise(P, 9.0, 4.0, 0.6); m2 = n.noise(P, 120.0, 2.0); col = n.mix(dark, base, n.rng(n.add(n.mul(m1, 0.7), n.mul(m2, 0.3)), 0.28, 0.68))
    col = n.value(col, n.rng(r, 0, 1, 0.58, 1.34, False), n.rng(n.math("FRACT", n.mul(r, 9.1)), 0, 1, 0.5, 1.6, False), n.rng(n.math("FRACT", n.mul(r, 4.7)), 0, 1, 0.46, 0.53, False))
    li = n.rng(n.add(n.mul(n.noise(W, 1.6, 5.0, 0.65), 0.7), n.mul(n.noise(W, 38.0, 2.0), 0.3)), 0.55, 0.64); col = n.mix(col, n.mix("#6d7564", "#8b8f80", m2), n.mul(li, 0.45))
    mo = n.rng(n.add(n.mul(n.noise(W, 0.8, 6.0, 0.7), 0.75), n.mul(n.noise(W, 45.0, 2.0), 0.25)), 0.56, 0.64); col = n.mix(col, n.mix("#26331a", "#4d5a28", m2), n.mul(mo, 0.75))
    rg = n.add(0.44, n.add(n.mul(m1, 0.18), n.mul(mo, 0.3)))
    return n.finish(n.principled(color=col, rough=rg, normal=n.bump(n.add(n.mul(m1, 0.8), n.mul(m2, 0.25)), 0.0022)))


def metal(name, base, tarnish, rough=0.30, dirt=0.55, bump=0.0005, scale=1.0):
    n = Nodes(name); P = n.pc(); a = n.noise(P, 7.0 * scale, 5.0, 0.65); b = n.noise(P, 90.0 * scale, 3.0); t = n.mul(n.rng(n.add(n.mul(a, 0.75), n.mul(b, 0.25)), 0.44, 0.66), dirt)
    col = n.mix(base, tarnish, t); rg = n.add(n.add(rough - 0.05, n.mul(b, 0.16)), n.mul(t, 0.30))
    return n.finish(n.principled(color=col, metal=n.math("SUBTRACT", 1.0, n.mul(t, 0.55)), rough=rg, normal=n.bump(n.add(a, n.mul(b, 0.4)), bump)))


def paint(name, col, edge="#e6dcc2", rough=0.46, gold_edge=False, alt=None):
    """Mineral paint on timber with the pale outline that bracket arms carry on their chamfers."""
    n = Nodes(name); a = n.noise(n.pc(5), 1.0, 5.0, 0.65); b = n.noise(n.pc(70, 70, 24), 1.0, 3.0); c = n.mix(col, alt, n.math("GREATER_THAN", n.rnd(), 0.5)) if alt else n.mix(col, col, 0.0)
    c = n.value(c, n.rng(a, 0.25, 0.75, 0.68, 1.18)); e = n.rng(n.edge(), 0.35, 0.65); c = n.mix(c, edge, n.mul(e, 0.92)); chip = n.rng(n.add(n.mul(a, 0.55), n.mul(b, 0.45)), 0.615, 0.645)
    c = n.mix(c, "#5a3f2a", n.mul(chip, 0.8)); g = n.rng(n.noise(n.world(), 3.0, 5.0), 0.45, 0.8); c = n.mix(c, n.value(c, 0.4, 0.8), n.mul(g, 0.45))
    return n.finish(n.principled(color=c, metal=n.mul(e, 0.9) if gold_edge else 0.0, rough=n.add(rough - 0.08, n.mul(b, 0.22)), normal=n.bump(n.math("SUBTRACT", n.mul(b, 0.4), n.mul(chip, 0.6)), 0.0007), coat=0.08, coat_rough=0.3))


def plaster(name="plaster"):
    """Limewash over brick: rain streaks below the coping, rising damp, hairline cracks, bare patches."""
    n = Nodes(name); W = n.world(); s = n.sep(W); flow = n.comb(n.mul(s[0], 5.0), n.mul(s[1], 5.0), n.mul(s[2], 0.32)); streak = n.rng(n.noise(flow, 1.0, 5.0, 0.62), 0.46, 0.74)
    big = n.noise(W, 0.8, 5.0, 0.6); fine = n.noise(W, 34.0, 4.0, 0.6); col = n.mix("#a69e8e", "#cfc7b5", n.rng(n.add(n.mul(big, 0.7), n.mul(fine, 0.3)), 0.32, 0.66)); col = n.mix(col, "#4e4a41", n.mul(streak, 0.62))
    damp = n.mul(n.rng(s[2], 1.1, 0.0), n.rng(n.noise(W, 2.4, 5.0), 0.34, 0.60)); col = n.mix(col, "#494a3a", n.mul(damp, 0.75))
    v = n.voronoi(n.vmath("ADD", W, n.vmath("MULTIPLY", n.noise(W, 2.6, 4.0, out="Color"), (0.5, 0.5, 0.5))), 1.1, "DISTANCE_TO_EDGE"); crack = n.mul(n.rng(v, 0.0, 0.006, 1.0, 0.0), n.rng(big, 0.42, 0.6)); col = n.mix(col, "#2e2a24", n.mul(crack, 0.8))
    bare = n.rng(n.add(n.mul(n.noise(W, 0.9, 6.0, 0.66), 0.8), n.mul(fine, 0.2)), 0.615, 0.63); col = n.mix(col, "#7b6a57", n.mul(bare, 0.85))
    h = n.math("SUBTRACT", n.add(n.mul(big, 0.8), n.mul(fine, 0.35)), n.add(n.mul(crack, 0.5), n.mul(bare, 0.7)))
    return n.finish(n.principled(color=col, rough=0.88, normal=n.bump(h, 0.005)))


def silk_art(name, path, rough=0.52, sheen=0.14, weave=1.0, sx=1.0, sy=1.0, trans=0.0, val=1.0):
    """Woven or embroidered cloth from artwork whose alpha is the gold thread."""
    n = Nodes(name); u = n.uv(sx, sy); c, g = n.image(path, u); P = n.pc(); fold = n.noise(P, 3.0, 4.0); th = n.math("SINE", n.mul(n.sep(n.uv())[1], 5200.0))
    c = n.value(c, n.mul(n.rng(fold, 0.25, 0.75, 0.78, 1.12), val)); c = n.mix(c, "#c98f35", n.mul(g, 0.55)); h = n.add(n.mul(g, 0.8), n.mul(n.noise(P, 700.0, 1.0), 0.18 * weave))
    sh = n.principled(color=c, metal=n.mul(g, 0.75), rough=n.lerp(rough, 0.34, g), sheen=sheen, sheen_rough=0.4, normal=n.bump(h, 0.0009))
    if trans: t = n.new("ShaderNodeBsdfTranslucent"); n.put(t.inputs[0], c); m = n.new("ShaderNodeMixShader"); m.inputs[0].default_value = trans; n.link(sh, m.inputs[1]); n.link(t.outputs[0], m.inputs[2]); sh = m.outputs[0]
    return n.finish(sh)


def cloth(name, col, deep, rough=0.75, sheen=0.9, tint=None, trans=0.0, alt=None):
    """Plain silk or velvet with a soft pile and slight unevenness in the dye."""
    n = Nodes(name); P = n.pc(); a = n.noise(P, 2.2, 5.0, 0.6); b = n.noise(P, 620.0, 1.0); c = n.mix(deep, col, n.rng(a, 0.28, 0.70))
    sh = n.principled(color=c, rough=rough, sheen=sheen, sheen_rough=0.35, sheen_tint=tint or col, normal=n.bump(b, 0.0004))
    if trans: t = n.new("ShaderNodeBsdfTranslucent"); n.put(t.inputs[0], c); m = n.new("ShaderNodeMixShader"); m.inputs[0].default_value = trans; n.link(sh, m.inputs[1]); n.link(t.outputs[0], m.inputs[2]); sh = m.outputs[0]
    return n.finish(sh)


def glaze(name, col, tint, pattern=None, rough=0.06):
    """Glazed porcelain; pattern is underglaze artwork wrapped round the pot."""
    n = Nodes(name); P = n.pc(); a = n.noise(P, 14.0, 3.0); c = n.mix(tint, col, n.rng(a, 0.3, 0.6))
    if pattern: c = n.mix(c, n.image(pattern, n.uv(1.0, 8.5))[0], 1.0, "MULTIPLY")
    return n.finish(n.principled(color=c, rough=rough, sss=0.08, sss_r=(0.01, 0.01, 0.008), sss_s=0.4, coat=1.0, coat_rough=0.03, normal=n.bump(a, 0.0004)))


def leaf(name, light, dark, rough=0.42, trans=0.35, autumn=None, spec=0.5):
    n = Nodes(name); r = n.rnd(); g = n.new("ShaderNodeNewGeometry").outputs["Random Per Island"]; q = n.math("FRACT", n.add(r, n.mul(g, 3.1))); c = n.mix(dark, light, q)
    c = n.value(c, n.rng(n.noise(n.world(), 1.4, 3.0), 0.3, 0.7, 0.70, 1.2)); c = n.mix(c, autumn, n.rng(q, 0.90, 0.95)) if autumn else c
    sh = n.principled(color=c, rough=rough, spec=spec, normal=n.bump(n.noise(n.pc(40), 1.0, 2.0), 0.001))
    t = n.new("ShaderNodeBsdfTranslucent"); n.put(t.inputs[0], n.value(c, 1.5, 1.15, 0.485)); m = n.new("ShaderNodeMixShader"); m.inputs[0].default_value = trans; n.link(sh, m.inputs[1]); n.link(t.outputs[0], m.inputs[2])
    return n.finish(m.outputs[0])


def bark(name, light, dark, scale=1.0, bump=0.02):
    n = Nodes(name); v = n.vmath("ADD", n.pc(22 * scale, 22 * scale, 5 * scale), n.vmath("MULTIPLY", n.noise(n.pc(9 * scale), 1.0, 3.0, out="Color"), (1.2, 1.2, 1.2))); d = n.voronoi(v, 1.0, "DISTANCE_TO_EDGE")
    pl = n.rng(d, 0.02, 0.30); f = n.noise(n.pc(60, 60, 14), 1.0, 4.0); c = n.mix(dark, light, n.mul(pl, n.rng(f, 0.2, 0.8, 0.4, 1.0))); mo = n.rng(n.noise(n.world(), 2.6, 5.0, 0.66), 0.55, 0.68); c = n.mix(c, "#3a4a22", n.mul(mo, 0.6))
    return n.finish(n.principled(color=c, rough=0.86, normal=n.bump(n.add(pl, n.mul(f, 0.3)), bump)))


def rock(name="taihu"):
    """Weathered Taihu limestone: pale ridges, dark hollows, streaks, lichen and moss on ledges."""
    n = Nodes(name); W = n.world(); s = n.sep(W); a = n.noise(W, 1.7, 7.0, 0.62); b = n.noise(W, 14.0, 5.0, 0.62); f = n.noise(n.comb(n.mul(s[0], 7), n.mul(s[1], 7), n.mul(s[2], 1.1)), 1.0, 4.0)
    pt = n.new("ShaderNodeNewGeometry").outputs["Pointiness"]; c = n.mix("#3f423f", "#a3a498", n.rng(n.add(n.mul(a, 0.6), n.mul(b, 0.4)), 0.32, 0.68)); c = n.mix(c, "#2a2c2a", n.mul(n.rng(f, 0.5, 0.75), 0.6))
    c = n.value(c, n.rng(pt, 0.44, 0.56, 0.42, 1.30)); mo = n.mul(n.rng(n.up(), 0.25, 0.85), n.rng(n.add(n.mul(n.noise(W, 2.2, 6.0, 0.68), 0.75), n.mul(b, 0.25)), 0.44, 0.56)); c = n.mix(c, n.mix("#23321a", "#4c5d2a", n.noise(W, 70.0, 2.0)), n.mul(mo, 0.9))
    return n.finish(n.principled(color=c, rough=n.add(0.62, n.mul(mo, 0.3)), normal=n.bump(n.add(a, n.mul(b, 0.4)), 0.03)))


def ground(name="earth"):
    n = Nodes(name); W = n.world(); a = n.noise(W, 0.7, 7.0, 0.65); b = n.noise(W, 9.0, 5.0, 0.65); c = n.noise(W, 80.0, 3.0); m = n.rng(n.add(n.mul(a, 0.7), n.mul(b, 0.3)), 0.44, 0.56)
    col = n.mix(n.mix("#241b12", "#4a3b29", c), n.mix("#18260f", "#3c4e1f", c), m); return n.finish(n.principled(color=col, rough=n.rng(b, 0.3, 0.7, 0.62, 0.95), normal=n.bump(n.add(b, n.mul(c, 0.4)), 0.03)))


def water(name="water"):
    n = Nodes(name); W = n.world(); h = n.add(n.noise(W, 1.3, 3.0, 0.5, 0.6), n.mul(n.noise(W, 6.0, 2.0), 0.18)); film = n.rng(n.noise(W, 0.6, 6.0, 0.7), 0.62, 0.72)
    return n.finish(n.principled(color=n.mix("#0b1512", "#1c2a14", film), rough=n.rng(film, 0, 1, 0.015, 0.16, False), ior=1.333, spec=0.5, normal=n.bump(h, 0.020)))


def lantern_silk(name, art, strength=1.7):
    """Red silk lit from within: hottest round the flame, darker at the ribs and poles, gold papercut on top."""
    n = Nodes(name); u = n.uv(); c, g = n.image(art, u); s = n.sep(u); v = s[1]; mid = n.math("SUBTRACT", 1.0, n.math("ABSOLUTE", n.math("SUBTRACT", n.mul(v, 2.0), 0.90)), clamp=True); lw = n.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = 0.35
    rib = n.math("ABSOLUTE", n.math("SINE", n.mul(s[0], 28 * 3.14159265))); body = n.mul(n.rng(mid, 0.0, 0.95, 0.16, 1.0), n.rng(lw.outputs["Facing"], 0.0, 0.9, 1.0, 0.34)); body = n.mul(body, n.rng(rib, 0.0, 0.45, 0.42, 1.0)); body = n.mul(body, n.rng(n.noise(n.pc(26, 26, 7), 1.0, 3.0), 0.2, 0.8, 0.82, 1.1))
    e = n.mix("#d01a06", "#ff6a1c", n.math("POWER", body, 1.5)); e = n.mix(e, "#3a0803", n.mul(g, 0.70)); st = n.mul(body, strength)
    return n.finish(n.principled(color=n.mix("#7d0f08", c, 0.6), rough=0.42, metal=n.mul(g, 0.6), sheen=0.3, emit=e, emit_str=st, normal=n.bump(n.noise(n.pc(500), 1.0, 1.0), 0.0003)))


def paper(name="window_paper", strength=1.7, warm="#ffb55a", deep="#e87a26"):
    """Oiled window paper with an uneven glow from the lamps behind it (varies from pane to pane)."""
    n = Nodes(name); W = n.world(); a = n.noise(W, 0.9, 3.0); f = n.noise(W, 60.0, 4.0, 0.65); r = n.rnd(); k = n.mul(n.rng(a, 0.28, 0.72, 0.35, 1.15), n.rng(f, 0.2, 0.8, 0.86, 1.06)); k = n.mul(k, n.rng(r, 0, 1, 0.7, 1.1, False))
    return n.finish(n.principled(color="#d9c49a", rough=0.8, emit=n.mix(deep, warm, n.rng(k, 0.3, 1.0)), emit_str=n.mul(k, strength), normal=n.bump(f, 0.001)))


def painted(name, path, rough=0.42, coat=0.15, gloss_gold=True, ext="EXTEND", dirt=0.4, val=1.0, leaf=0.88):
    """Artwork painted or gilded on a hard surface (beams, plaques, screen, drum heads)."""
    n = Nodes(name); c, g = n.image(path, n.uv(), ext=ext, interp="Cubic"); P = n.pc(); b = n.noise(P, 60.0, 4.0, 0.6); a = n.noise(n.world(), 2.4, 5.0); d = n.mul(n.rng(a, 0.46, 0.8), dirt); c = n.value(c, val); c = n.mix(c, n.value(c, 0.45, 0.8), d)
    m = n.mul(g, leaf) if gloss_gold else 0.0; r = n.add(n.lerp(rough, 0.28, g) if gloss_gold else rough, n.add(n.mul(b, 0.14), n.mul(d, 0.2)))
    return n.finish(n.principled(color=n.mix(c, "#d39a3a", n.mul(g, 0.5)) if gloss_gold else c, metal=m, rough=r, coat=coat, coat_rough=0.14, normal=n.bump(n.add(n.mul(g, 0.8) if gloss_gold else 0.0, n.mul(b, 0.3)), 0.0012)))


def simple(name, col, rough=0.6, metal=0.0, **kw):
    n = Nodes(name); a = n.noise(n.pc(12), 1.0, 4.0); return n.finish(n.principled(color=n.value(n.mix(col, col, 0.0), n.rng(a, 0.3, 0.7, 0.75, 1.15)), rough=rough, metal=metal, normal=n.bump(a, 0.0008), **kw))


def make_all(art):
    """Create every material. art: dict of artwork paths from textures.py."""
    lacquer("lacquer_red", "#8c1a10", "#5e0f09"); lacquer("lacquer_dark", "#3a130d", "#1a0a07", "#5a3a22", grime=0.35); lacquer("lacquer_black", "#16110f", "#0a0808", "#40220f", 0.22, 0.8, 0.2)
    wood("timber", "#7a4526", "#2e170c", 0.50); wood("timber_red", "#7c2c1a", "#36110a", 0.48, wear="#8a5a3a"); wood("deck", "#94683c", "#4c2f18", 0.40, fig=7.0, coat=0.10, dust=0.30, tone=0.24, wear="#5a3a20", wear_amt=0.8)
    wood("rosewood", "#6b2f1a", "#250d07", 0.30, fig=12.0, coat=0.35, wear="#9a5c36", tone=0.15); wood("elm", "#8a5c36", "#56351d", 0.40, fig=8.0, coat=0.14, dust=0.18, tone=0.16); wood("board_dark", "#4a2c1b", "#1e100a", 0.62, dust=0.2)
    stone("paver", "#8c9093", "#4f5458", wet=1.0, moss=0.40, stain=0.26, rough=0.64); stone("granite", "#9a9b96", "#5c5f5e", moss=0.40); stone("bluestone", "#7f8a8c", "#454f52", rough=0.5, moss=0.25, polish=0.18); stone("marble", "#c9c4b6", "#8f8a7c", "#6d675a", 0.46, 0.18, stain=0.6)
    clay(); metal("gold", "#e0a848", "#6a4415"); metal("brass", "#c79a4a", "#5a4320", 0.34); metal("bronze", "#a9793a", "#3b3a24", 0.36, 0.7); metal("gong", "#d09a50", "#6a4a22", 0.40, 0.5); metal("iron", "#3b3a3a", "#5a2f1a", 0.5, 0.6)
    paint("paint_a", "#1d5f55", alt="#1c4586"); paint("paint_b", "#1c4586", alt="#1d5f55"); paint("paint_red", "#8a2216", edge="#d3a044"); paint("paint_green", "#1f5b48", edge="#d3a044", gold_edge=True); plaster()
    cloth("velvet_red", "#7a0c0a", "#350403", 0.8, 1.0, "#c2402c"); cloth("silk_gold", "#b27c2a", "#6a4312", 0.42, 0.6, "#f0c878", 0.12); cloth("tassel_red", "#a5140c", "#5c0805", 0.6, 0.8); cloth("tassel_gold", "#c08a34", "#7a5118", 0.45, 0.6); cloth("rope", "#8a7048", "#4d3b22", 0.85, 0.2)
    for k, (a, b) in dict(red=("#8f1a14", "#4a0906"), blue=("#23467f", "#0f2247"), green=("#2a6b4e", "#113526"), purple=("#573069", "#29133a"), white=("#cfc4ad", "#8c806a"), black=("#1d1b22", "#0b0a0e")).items(): cloth("robe_" + k, a, b, 0.48, 0.5)
    silk_art("brocade_red", art["brocade_red"]); silk_art("brocade_gold", art["brocade_gold"]); silk_art("brocade_blue", art["brocade_blue"]); silk_art("skirt", art["skirt"]); silk_art("chair_cover", art["chair"]); silk_art("door_cloth_l", art["door_l"]); silk_art("door_cloth_r", art["door_r"]); silk_art("rug", art["rug"], 0.92, 0.22, 3.0)
    glaze("celadon", "#a9bfa6", "#7f9d86"); glaze("bluewhite", "#f2f4f2", "#dfe6e6", art["porcelain"]); glaze("cream", "#e6ddc8", "#cdbf9f"); simple("tea", "#5a2c0c", 0.05); simple("seeds", "#6e4a2a", 0.6); simple("candle", "#e8d9b8", 0.5, sss=0.4, sss_r=(0.02, 0.01, 0.005), sss_s=1.0)
    painted("beam_art", art["beam"]); painted("coffer", art["coffer"]); painted("plaque", art["plaque"], 0.24, 0.6, dirt=0.15, leaf=0.35); painted("couplet_l", art["couplet_l"], 0.24, 0.6, dirt=0.15, leaf=0.35); painted("couplet_r", art["couplet_r"], 0.24, 0.6, dirt=0.15, leaf=0.35); painted("sign_l", art["sign_l"], 0.26, 0.5, dirt=0.15, leaf=0.35); painted("sign_r", art["sign_r"], 0.26, 0.5, dirt=0.15, leaf=0.35)
    painted("landscape", art["landscape"], 0.50, 0.05, False, dirt=0.15); painted("drum_skin", art["drum"], 0.55, 0.05, False, dirt=0.2)
    leaf("pine_needle", "#3c6038", "#152c1c", 0.5, 0.18); leaf("willow_leaf", "#7c9a48", "#46692e", 0.45, 0.42, "#a08a3a"); leaf("bamboo_leaf", "#6f9a44", "#33602c", 0.42, 0.38, "#b09a55"); leaf("broad_leaf", "#4f7a34", "#1f401e", 0.36, 0.30); leaf("maple_leaf", "#a84a22", "#6e2414", 0.45, 0.36); leaf("grass", "#54762e", "#1f3a18", 0.5, 0.3, "#8a7a44"); leaf("lotus", "#527f58", "#264f3a", 0.80, 0.2, spec=0.06); leaf("petal", "#f0c4cc", "#d98a9a", 0.5, 0.4)
    bark("bark_pine", "#6b4a35", "#231710"); bark("bark_willow", "#5d5444", "#201b14", 1.3, 0.012); wood("bamboo", "#7d9a4a", "#55742f", 0.34, fig=4.0, coat=0.25, tone=0.18, wear="#c8c08a", bump=0.0003)
    simple("moss_pot", "#2f4218", 0.95); rock(); ground(); water(); lantern_silk("lantern_silk", art["lantern"]); paper(); paper("lantern_paper", 2.6, "#ffbe6a", "#f08a30"); simple("flame", "#ffb050", 0.5, emit="#ff9a3a", emit_str=60.0); simple("skin_drum_edge", "#b89a68", 0.7); simple("string", "#d9cda8", 0.4); simple("soil", "#2a2017", 0.95)
