"""Light and cameras of the family house. The rules are those of the other rooms: Lamps, Candles and Hand lantern are collections of their own, the moon is the Opera Stage's."""
import math
import bpy
from mathutils import Vector
from opera_stage import kit, lighting as OL
from opera_stage.materials import Nodes
from . import plan as P

MOON = Vector((-0.416, 0.817, 0.399)).normalized()                 # towards the moon, as over the courtyard: it stands behind the house, so the yard and the veranda lie in shadow
WARM = (1.0, 0.56, 0.27)
E = 1.60                                                           # eye height
def _doors():
    """A view from every door of every room, one step inside, across the room."""
    out = {}
    for k, q in P.ROOMS.items():
        x0, x1 = q["x"]; m = (x0 + x1) / 2; f = sum(q["front"]) / 2; a = sum(q["back"]) / 2; out[f"{k}_front"] = ((f, 0.95, E), (m + (m - f) * 0.5, 5.6, 1.25), 17); out[f"{k}_back"] = ((a, 6.45, E), (m + (m - a) * 0.6, 1.4, 1.20), 17)
    s = sum(P.SIDE) / 2; out["lady_side"] = ((-4.35, s, E), (-8.6, 2.4, 1.2), 17); out["living_side_west"] = ((-3.65, s, E), (3.2, 2.2, 1.3), 17); out["living_side_east"] = ((3.65, s, E), (-3.2, 2.2, 1.3), 17); out["master_side_west"] = ((4.35, s, E), (8.6, 2.4, 1.2), 17); out["master_side_east"] = ((8.95, s, E), (4.6, 2.4, 1.2), 17); out["child_side"] = ((9.65, s, E), (13.9, 2.4, 1.2), 17); return out

CAMERAS = {  # name: position, target, focal length in mm
    **_doors(),
    "yard": ((0.6, -10.2, E - 0.2), (-0.6, 0.0, 2.3), 17), "yard_back": ((-0.8, -1.6, E), (0.3, -11.6, 1.3), 18), "yard_well": ((-0.6, -4.2, E - 0.2), (-2.9, -6.6, 0.3), 22), "steps": ((-0.6, -7.6, E - 0.2), (-2.9, -11.6, 1.6), 20), "stage_door": ((-2.85, -11.1, 2.42), (0.6, 0.0, 1.7), 17),
    "veranda_west": ((1.0, -0.32, E), (-14.0, -0.2, 1.4), 17), "veranda_east": ((-1.0, -0.32, E), (14.0, -0.2, 1.4), 17), "front_up": ((-3.2, -5.2, E - 0.2), (2.2, 0.6, 4.7), 20),
    "alley_west": ((3.6, 7.45, E), (-14.0, 7.8, 1.35), 17), "alley_east": ((-3.6, 7.45, E), (14.4, 7.8, 1.35), 17), "stairs": ((3.9, 7.70, E), (8.6, 8.5, 2.7), 18), "closet": ((7.6, 7.25, E), (8.9, 8.5, 0.8), 20),
}


def world(level=1.0):
    w = bpy.data.worlds.new("Night sky"); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear(); n = Nodes.__new__(Nodes); n.nt = nt; out = n.new("ShaderNodeOutputWorld"); d = n.new("ShaderNodeTexCoord").outputs["Generated"]; z = n.sep(d)[2]
    c = n.mix("#26365a", "#0a1430", n.rng(z, -0.02, 0.40)); g = n.math("POWER", n.rng(n.vmath("DOT_PRODUCT", d, tuple(MOON)), 0.45, 1.0, 0, 1, False), 3.0); c = n.mix(c, "#6a80ad", n.mul(g, 0.6)); bg = n.new("ShaderNodeBackground"); n.link(c, bg.inputs[0]); bg.inputs[1].default_value = 0.6 * level; n.link(bg.outputs[0], out.inputs[0])

def moonlight(level=1.0):
    c = kit.collection("Moonlight"); l = bpy.data.lights.new("moonlight", "SUN"); l.energy = 2.0 * level; l.color = (0.52, 0.68, 1.0); l.angle = 0.009; o = bpy.data.objects.new("moonlight", l); o.rotation_euler = MOON.to_track_quat("Z", "Y").to_euler(); c.objects.link(o)

def hand_lantern(cam, watts=150):
    """The player's own lantern: one warm light at hand height, a little to the right."""
    at = cam.location + cam.rotation_euler.to_matrix() @ Vector((0.42, -0.46, -0.50)); old = bpy.data.objects.get("hand_lantern")
    if old: old.location = at; return
    OL.lamp("hand_lantern", "POINT", at, watts, (1.0, 0.60, 0.30), 0.05, coll="Hand lantern")

def cameras():
    c = kit.collection("Cameras")
    for name, (p, t, mm) in CAMERAS.items(): d = bpy.data.cameras.new(name); d.lens = mm; d.clip_start = 0.02; d.clip_end = 200; o = bpy.data.objects.new("cam_" + name, d); o.location = p; o.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); c.objects.link(o)
    bpy.context.scene.camera = bpy.data.objects["cam_living_front"]

def finish(exposure=1.6):
    OL.finish(True); OL.settings(); sc = bpy.context.scene; ms = sc.world.mist_settings; ms.start, ms.depth = 6.0, 60.0; sc.view_settings.exposure = exposure; c = sc.cycles; c.transparent_max_bounces = 12; c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 4; c.sample_clamp_indirect = 4.0
