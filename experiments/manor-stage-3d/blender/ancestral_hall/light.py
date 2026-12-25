"""Light, cameras and the photographic finish. Every man-made light sits in one of three collections that can be switched off as a group:
Lamps (lanterns), Candles (altar flames) and Hand lantern (what a player would carry). Moonlight is its own collection."""
import math
import bpy
from mathutils import Vector
from opera_stage import kit, lighting as OL
from opera_stage.materials import Nodes

WARM = (1.0, 0.58, 0.27)
MOON = Vector((-0.817, -0.416, 0.399)).normalized()                # towards the moon: the Opera Stage's moon, turned into this hall's axes
CAMERAS = {  # name: position, target, focal length mm, f-stop, focus target
    "enter":    ((0.10, 2.52, 1.58), (0.0, 7.0, 1.86), 16, None, None),
    "altar":    ((-1.15, 3.55, 1.45), (0.25, 7.0, 1.55), 30, 4.0, (0.0, 5.75, 1.3)),
    "tablets":  ((-0.62, 5.05, 1.62), (0.18, 7.1, 1.38), 45, 2.8, (0.1, 6.95, 1.35)),
    "coffin":   ((0.35, 2.75, 1.60), (4.6, 5.1, 0.95), 24, 5.6, (3.8, 4.4, 1.0)),
    "back":     ((1.55, 4.25, 1.58), (-0.55, 1.0, 1.50), 20, None, None),
    "passage":  ((-3.05, 4.75, 1.58), (-4.25, 8.2, 1.45), 22, None, None),
    "behind":   ((4.7, 8.65, 1.60), (-5.0, 8.7, 1.30), 24, None, None),
    "left":     ((1.6, 2.6, 1.60), (-5.2, 5.6, 1.55), 22, None, None),
    "approach": ((-1.3, -5.3, 1.15), (0.25, 1.8, 1.75), 22, None, None),
    "censer_above": ((0.0, 5.42, 1.95), (0.0, 5.82, 1.18), 28, None, None),
    "altar_near":   ((0.0, 5.02, 1.50), (0.0, 6.60, 1.30), 24, None, None),
    "coffin_near":  ((2.95, 3.55, 1.66), (3.92, 4.55, 0.86), 24, None, None),
    "coffin_inside": ((3.85, 4.00, 0.66), (3.85, 4.57, 2.60), 15, None, None),
    "face":     ((1.80, 4.60, 1.38), (2.34, 5.62, 1.06), 42, 2.8, (2.30, 5.52, 1.13)),
    "register": ((-3.95, 3.10, 1.60), (-2.75, 4.05, 0.62), 28, None, None),
    "roof":     ((0.6, 2.5, 1.5), (-1.0, 6.0, 5.2), 20, None, None),
}


def world(level=1.0):
    w = bpy.data.worlds.new("Night sky"); bpy.context.scene.world = w; nt = w.node_tree; nt.nodes.clear(); n = Nodes.__new__(Nodes); n.nt = nt; out = n.new("ShaderNodeOutputWorld"); d = n.new("ShaderNodeTexCoord").outputs["Generated"]; z = n.sep(d)[2]
    c = n.mix("#26365a", "#0a1430", n.rng(z, -0.02, 0.40)); g = n.math("POWER", n.rng(n.vmath("DOT_PRODUCT", d, tuple(MOON)), 0.45, 1.0, 0, 1, False), 3.0); c = n.mix(c, "#6a80ad", n.mul(g, 0.6)); bg = n.new("ShaderNodeBackground"); n.link(c, bg.inputs[0]); bg.inputs[1].default_value = 1.5 * level; n.link(bg.outputs[0], out.inputs[0])

def moonlight(level=1.0):
    c = kit.collection("Moonlight"); l = bpy.data.lights.new("moonlight", "SUN"); l.energy = 5.2 * level; l.color = (0.52, 0.68, 1.0); l.angle = 0.009; o = bpy.data.objects.new("moonlight", l); o.rotation_euler = MOON.to_track_quat("Z", "Y").to_euler(); c.objects.link(o)
    lamp = OL.lamp                                                  # light bounced off the forecourt, just outside each bay of the paper doors
    for x, w in ((0.0, 3.9), (-3.9, 3.0), (3.9, 3.0)): lamp(f"court_glow_{x:+.0f}", "AREA", (x, 0.6, 2.0), 22 * level * w / 3, (0.50, 0.66, 1.0), (w, 3.0), (x, 4.0, 1.4), coll="Moonlight")

def lamps(points):
    """points: (name, x, y, z, watts, radius, collection) collected by the furnishings."""
    for name, x, y, z, watts, r, coll in points: OL.lamp(name, "POINT", (x, y, z), watts, WARM, r, coll=coll)

def hand_lantern(at, watts=150):
    """The player's lantern: one warm light at hand height."""
    OL.lamp("hand_lantern", "POINT", at, watts, (1.0, 0.60, 0.30), 0.06, coll="Hand lantern")

def kit_ember():
    """The glowing tips of incense and ash; they go out with the flames."""
    m = bpy.data.materials.get("ember"); return m and next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)

SHELL = ("roof_deck", "roof_bricks", "rafters", "hall_", "gable_walls", "wall_timbers", "moon_gate")

def even(strength=2.6):
    """Soft neutral light from everywhere and no flames: the pictures a game can light by itself. The roof and outer walls stay visible but let this light through."""
    for n in ("Lamps", "Candles", "Moonlight", "Haze"): bpy.data.collections[n].hide_render = True
    w = bpy.data.worlds.new("Even light"); nt = w.node_tree; bg = next(x for x in nt.nodes if x.type == "BACKGROUND"); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = strength; bpy.context.scene.world = w
    for o in bpy.data.objects:
        if o.name.startswith(SHELL): o.visible_shadow = o.visible_diffuse = False
    e = kit_ember(); e and setattr(e.inputs["Emission Strength"], "default_value", 0.0); sc = bpy.context.scene; sc.compositing_node_group = None; sc.view_settings.look = "None"; sc.view_settings.exposure = 0.0

def cameras():
    c = kit.collection("Cameras")
    for name, (p, t, mm, f, focus) in CAMERAS.items():
        d = bpy.data.cameras.new(name); d.lens = mm; d.clip_start = 0.02; d.clip_end = 300; o = bpy.data.objects.new("cam_" + name, d); o.location = p; o.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); c.objects.link(o)
        if f: d.dof.use_dof = True; d.dof.aperture_fstop = f; d.dof.focus_distance = (Vector(focus) - Vector(p)).dot((Vector(t) - Vector(p)).normalized()); d.dof.aperture_blades = 9
    bpy.context.scene.camera = bpy.data.objects["cam_enter"]

def haze(density=0.010):
    """Incense haze: a thin volume inside the hall, enough to show the moonbeams."""
    m = bpy.data.materials.new("haze"); nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new("ShaderNodeOutputMaterial"); v = nt.nodes.new("ShaderNodeVolumeScatter"); v.inputs["Color"].default_value = (0.86, 0.90, 1.0, 1); v.inputs["Density"].default_value = density; v.inputs["Anisotropy"].default_value = 0.35; nt.links.new(v.outputs[0], o.inputs["Volume"])
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 4.85, 2.4)); ob = bpy.context.object; ob.name = "haze"; ob.scale = (11.1, 9.3, 4.8); ob.data.materials.append(m); ob.display_type = "WIRE"; c = kit.collection("Haze"); [q.objects.unlink(ob) for q in list(ob.users_collection)]; c.objects.link(ob)

def finish(exposure=1.15):
    OL.finish(True); OL.settings(); sc = bpy.context.scene; ms = sc.world.mist_settings; ms.start, ms.depth = 6.0, 60.0; sc.view_settings.exposure = exposure; c = sc.cycles; c.volume_max_steps = 128; c.volume_bounces = 0; c.transparent_max_bounces = 12; c.max_bounces = 10; c.diffuse_bounces = 4; c.transmission_bounces = 6; c.sample_clamp_indirect = 4.0
