"""Night and day lighting, cameras, and the photographic finish (bloom, haze, vignette) in the compositor."""
import math
import bpy
from mathutils import Vector
from . import kit, props
from .materials import Nodes, lin

FLAME = (1.0, 0.62, 0.34)
MOON_DIR = Vector((-0.416, 0.817, 0.399)).normalized()             # towards the moon: north-north-west, above the west pavilion

CAMERAS = {  # name: position, target, focal length mm, f-stop (None = deep focus), focus target
    "hero":      ((0.0, -6.25, 1.62), (0.0, 7.0, 2.95), 22, None, None),
    "audience":  ((-4.95, -5.95, 1.32), (-0.2, 6.0, 2.30), 30, 4.0, (-3.0, 0.5, 1.5)),
    "gate":      ((0.0, -16.3, 1.62), (0.0, 4.0, 2.55), 25, None, None),
    "eaves":     ((-7.4, -1.6, 2.1), (-2.6, 5.0, 4.75), 48, 5.6, (-3.05, 4.3, 3.4)),
    "stage":     ((-2.05, 5.75, 2.35), (0.75, 10.0, 2.05), 24, 5.6, (0.0, 8.6, 1.9)),
    "drums":     ((-5.55, 3.75, 1.95), (-7.75, 8.0, 1.45), 28, 5.6, (-7.0, 6.6, 1.6)),
    "pond":      ((20.6, -10.2, 0.75), (3.5, 5.6, 3.5), 28, None, None),
    "overview":  ((-19.5, -25.5, 15.5), (0.4, 2.2, 1.2), 34, None, None),
    "tea":       ((-2.38, -4.75, 1.22), (-1.52, -3.52, 0.82), 50, 2.8, (-1.62, -3.62, 0.86)),
}


def world_night():
    w = bpy.data.worlds.new("Night sky"); bpy.context.scene.world = w; nt = w.node_tree; nt.nodes.clear()
    n = Nodes.__new__(Nodes); n.nt = nt; out = n.new("ShaderNodeOutputWorld"); d = n.new("ShaderNodeTexCoord").outputs["Generated"]; z = n.sep(d)[2]
    base = n.mix("#2b3c5e", "#0a1430", n.rng(z, -0.02, 0.34)); base = n.mix(base, "#040916", n.rng(z, 0.25, 0.95))
    md = n.vmath("DOT_PRODUCT", d, tuple(MOON_DIR)); glow = n.math("POWER", n.rng(md, 0.55, 1.0, 0, 1, False), 5.0); base = n.mix(base, "#5a6f9a", n.mul(glow, 0.55))
    flat = n.vmath("DIVIDE", d, n.comb(n.add(z, 0.12), n.add(z, 0.12), 1.0)); c = n.noise(n.vmath("MULTIPLY", flat, (0.9, 1.7, 1.0)), 1.35, 7.0, 0.60, 0.5); cl = n.mul(n.rng(c, 0.50, 0.74), n.rng(z, 0.02, 0.22)); lit = n.mix("#141c30", "#8d9cc0", n.math("POWER", n.rng(md, 0.45, 1.0, 0, 1, False), 2.6)); base = n.mix(base, lit, n.mul(cl, 0.80))
    v = n.new("ShaderNodeTexVoronoi"); n.link(d, v.inputs["Vector"]); v.inputs["Scale"].default_value = 150.0; pick = n.sep(v.outputs["Color"]); st = n.mul(n.rng(v.outputs["Distance"], 0.050, 0.015), n.rng(pick[0], 0.86, 1.0)); st = n.mul(n.mul(st, n.rng(z, 0.05, 0.3)), n.math("SUBTRACT", 1.0, cl, clamp=True))
    bg = n.new("ShaderNodeBackground"); n.link(n.mix(base, "#ffffff", n.mul(st, 0.95)), bg.inputs[0]); s = n.add(1.9, n.mul(st, 5.0)); n.link(s, bg.inputs[1])
    n.link(bg.outputs[0], out.inputs[0]); return w

def moon(art):
    """The moon as a disc far behind the hall, plus the light it throws."""
    c = kit.collection("Lighting"); n = Nodes("moon_surface"); col, _ = n.image(art["moon"], n.vmath("ADD", n.vmath("MULTIPLY", n.new("ShaderNodeTexCoord").outputs["Normal"], (0.5, 0.5, 0.5)), (0.5, 0.5, 0.5))); e = n.new("ShaderNodeEmission"); n.link(n.mix(col, "#fff2d8", 0.25), e.inputs[0]); e.inputs[1].default_value = 3.2; m = n.finish(e.outputs[0]); m.cycles.emission_sampling = "NONE"
    me = kit.Builder("moon"); me.add(kit.ball(5.2, seg=64, rings=32), "moon_surface", rnd=0.0); ob = me.build(c, 180); ob.location = MOON_DIR * 420; ob.visible_shadow = False; ob.visible_diffuse = False
    l = bpy.data.lights.new("moonlight", "SUN"); l.energy = 0.80; l.color = (0.56, 0.70, 1.0); l.angle = 0.012; o = bpy.data.objects.new("moonlight", l); o.rotation_euler = MOON_DIR.to_track_quat("Z", "Y").to_euler(); c.objects.link(o)
    l = bpy.data.lights.new("sky_key", "SUN"); l.energy = 0.75; l.color = (0.50, 0.66, 1.0); l.angle = 0.5; o = bpy.data.objects.new("sky_key", l); o.rotation_euler = Vector((-0.55, -0.50, 0.67)).to_track_quat("Z", "Y").to_euler(); c.objects.link(o)     # soft blue key so the south-facing roofs read

def lamp(name, kind, loc, energy, color=FLAME, size=0.1, target=None, hidden=True, coll="Lighting", **kw):
    l = bpy.data.lights.new(name, kind); l.energy = energy; l.color = color
    if kind == "AREA": l.shape = "RECTANGLE"; l.size, l.size_y = size
    else: l.shadow_soft_size = size
    for k, v in kw.items(): setattr(l, k, v)
    o = bpy.data.objects.new(name, l); o.location = loc
    if target is not None: o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    o.visible_camera = False
    if hidden: o.visible_glossy = False
    kit.collection(coll).objects.link(o); return o

def night(art):
    world_night(); moon(art)
    for i, (x, y, z, s, kind) in enumerate(props.LAMPS):
        if kind == "round": lamp(f"lantern_flame_{i}", "POINT", (x, y, z), 88 * s ** 1.5, (1.0, 0.56, 0.28), 0.11 * s)
        elif kind == "palace": lamp(f"palace_flame_{i}", "POINT", (x, y, z), 58 * s, (1.0, 0.66, 0.35), 0.09)
        elif kind == "stone": lamp(f"stone_lantern_flame_{i}", "POINT", (x, y, z), 95, (1.0, 0.64, 0.33), 0.035)
        else: lamp(f"candle_flame_{i}", "POINT", (x, y, z), 2.6, (1.0, 0.55, 0.22), 0.012)
    lamp("stage_header", "AREA", (0, 5.75, 4.02), 165, (1.0, 0.70, 0.42), (6.6, 0.30), (0, 9.6, 1.9))      # oil lamps behind the valance
    lamp("caisson_glow", "AREA", (0, 7.75, 4.55), 16, (1.0, 0.68, 0.38), (1.6, 1.6), (0, 7.75, 9))
    lamp("ceiling_glow", "AREA", (0, 7.75, 3.6), 24, (1.0, 0.62, 0.34), (5.0, 3.0), (0, 7.75, 9))
    lamp("facade_fill", "AREA", (0, -3.2, 5.6), 190, (1.0, 0.66, 0.42), (9.0, 1.5), (0, 5.2, 4.2))        # glow of the lantern string on the front
    for sx in (-1, 1): lamp(f"wing_glow_{sx}", "AREA", (sx * 7.35, 6.2, 3.0), 26, (1.0, 0.66, 0.36), (3.6, 0.6), (sx * 7.35, 10.2, 1.4))
    for name, a, b_, w, e in (("stage", (0, 4.72, 4.36), (0, 4.0, 5.7), 8.2, 46), ("wing_w", (-7.45, 4.95, 3.30), (-7.45, 4.4, 4.5), 5.0, 20), ("wing_e", (7.45, 4.95, 3.30), (7.45, 4.4, 4.5), 5.0, 20), ("gate_s", (0, -11.55, 2.92), (0, -12.1, 4.2), 4.4, 16), ("gate_n", (0, -10.85, 2.92), (0, -10.3, 4.2), 4.4, 12)):
        lamp("eave_wash_" + name, "AREA", a, e, (1.0, 0.68, 0.40), (w, 0.10), b_)                         # lamps on the beams that light the brackets from below

def day(_art=None):
    """Soft morning light, for inspecting the model."""
    w = bpy.data.worlds.new("Morning sky"); bpy.context.scene.world = w; nt = w.node_tree; nt.nodes.clear(); out = nt.nodes.new("ShaderNodeOutputWorld"); bg = nt.nodes.new("ShaderNodeBackground"); s = nt.nodes.new("ShaderNodeTexSky"); s.sky_type = "MULTIPLE_SCATTERING"; s.sun_disc = False; s.sun_elevation = math.radians(32); s.sun_rotation = math.radians(212); nt.links.new(s.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 0.115; nt.links.new(bg.outputs[0], out.inputs[0])
    l = bpy.data.lights.new("sun", "SUN"); l.energy = 5.2; l.color = (1.0, 0.86, 0.68); l.angle = 0.012; o = bpy.data.objects.new("sun", l); o.rotation_euler = Vector((-0.52, -0.66, 0.56)).to_track_quat("Z", "Y").to_euler(); kit.collection("Lighting").objects.link(o)
    lamp("stage_header", "AREA", (0, 5.75, 4.02), 60, (1.0, 0.80, 0.58), (6.6, 0.30), (0, 9.6, 1.9)); lamp("ceiling_glow", "AREA", (0, 7.75, 3.6), 25, (1.0, 0.8, 0.6), (5.0, 3.0), (0, 7.75, 9))


def cameras():
    c = kit.collection("Cameras")
    for name, (p, t, mm, f, focus) in CAMERAS.items():
        d = bpy.data.cameras.new(name); d.lens = mm; d.clip_end = 1000; o = bpy.data.objects.new("cam_" + name, d); o.location = p; o.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); c.objects.link(o)
        if f: d.dof.use_dof = True; d.dof.aperture_fstop = f; d.dof.focus_distance = (Vector(focus) - Vector(p)).dot((Vector(t) - Vector(p)).normalized()); d.dof.aperture_blades = 9
    bpy.context.scene.camera = bpy.data.objects["cam_hero"]


def finish(night_mode=True):
    """Compositor: bloom from the flames, blue haze with distance, a gentle vignette."""
    sc = bpy.context.scene; vl = bpy.context.view_layer; vl.use_pass_mist = True; ms = sc.world.mist_settings; ms.start, ms.depth, ms.falloff = 10.0, 75.0, "LINEAR"
    g = bpy.data.node_groups.new("Photographic finish", "CompositorNodeTree"); sc.compositing_node_group = g; g.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor"); N = g.nodes; L = g.links.new
    rl = N.new("CompositorNodeRLayers"); out = N.new("NodeGroupOutput")
    def mix(a, b, f, mode="MIX"):
        m = N.new("ShaderNodeMix"); m.data_type = "RGBA"; m.blend_type = mode
        for s, v in ((m.inputs[0], f), (m.inputs[6], a), (m.inputs[7], b)):
            if isinstance(v, bpy.types.NodeSocket): L(v, s)
            else: s.default_value = v
        return m.outputs[2]
    k = N.new("ShaderNodeMath"); k.operation = "MULTIPLY"; L(rl.outputs["Mist"], k.inputs[0]); k.inputs[1].default_value = 0.26 if night_mode else 0.10
    img = mix(rl.outputs["Image"], lin("#2c3a5a") if night_mode else lin("#b9c6d4"), k.outputs[0])
    gl = N.new("CompositorNodeGlare"); gl.inputs["Type"].default_value = "Bloom"; gl.inputs["Quality"].default_value = "High"; gl.inputs["Threshold"].default_value = 1.1; gl.inputs["Strength"].default_value = 0.22 if night_mode else 0.06; gl.inputs["Size"].default_value = 0.55; L(img, gl.inputs["Image"])
    el = N.new("CompositorNodeEllipseMask"); el.inputs["Size"].default_value = (0.92, 0.92); bl = N.new("CompositorNodeBlur"); bl.inputs["Size"].default_value = (420, 420); L(el.outputs[0], bl.inputs["Image"]); v = N.new("ShaderNodeMath"); v.operation = "MULTIPLY_ADD"; L(bl.outputs[0], v.inputs[0]); v.inputs[1].default_value = 0.34; v.inputs[2].default_value = 0.66
    L(mix(gl.outputs["Image"], v.outputs[0], 1.0, "MULTIPLY"), out.inputs[0])
    for i, nd in enumerate(N): nd.location = (i * 220 - 900, 0)


def settings(samples=160, width=1920, height=1080, night_mode=True):
    sc = bpy.context.scene; r = sc.render; c = sc.cycles; r.engine = "CYCLES"; c.device = "CPU"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.015; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.use_light_tree = True
    c.max_bounces = 8; c.diffuse_bounces = 3; c.glossy_bounces = 4; c.transmission_bounces = 4; c.transparent_max_bounces = 8; c.sample_clamp_indirect = 3.0; c.caustics_reflective = False; c.caustics_refractive = False; c.blur_glossy = 0.6
    r.resolution_x, r.resolution_y, r.resolution_percentage = width, height, 100; r.film_transparent = False; r.compositor_device = "CPU"; r.use_persistent_data = True; r.image_settings.file_format = "PNG"
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = 0.55 if night_mode else 0.95
