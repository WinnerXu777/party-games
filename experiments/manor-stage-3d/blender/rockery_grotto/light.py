"""Light, cameras and finish. Shares the night sky, the even light and the hand lantern with the Ancestral Hall, so the rooms match.
Every flame sits in one of two collections that can be switched off as a group: Lamps (paper lanterns) and Candles (oil lamps, river lamps)."""
import bpy
from mathutils import Vector
from ancestral_hall.light import MOON, WARM, even, finish, hand_lantern, lamps, world  # noqa: F401
from opera_stage import kit, lighting as OL

CAMERAS = {  # name: position, target, focal length mm
    "forecourt": ((-0.05, 0.45, 1.60), (0.35, 4.0, 1.75), 17),
    "fork":      ((0.45, 4.75, 1.60), (-0.10, 7.0, 1.15), 20),
    "cave":      ((1.55, 8.35, 1.62), (1.35, 12.0, 1.20), 15),
    "cave_back": ((0.25, 12.35, 1.62), (2.4, 8.9, 0.75), 16),
    "water":     ((2.05, 9.05, 1.60), (5.6, 10.9, 0.25), 18),
    "table":     ((-0.35, 9.15, 1.62), (0.85, 10.35, 0.62), 24),
    "gallery":   ((-3.35, 7.75, 1.60), (-3.45, 11.5, 1.30), 18),
    "peephole":  ((-3.35, 10.15, 1.46), (-1.0, 10.10, 1.49), 24),
    "chimes":    ((-2.75, 11.85, 1.60), (-3.80, 12.85, 1.05), 20),
    "nook":      ((-1.85, 13.75, 1.60), (-1.90, 15.7, 1.05), 18),
    "mirror":    ((-1.95, 14.95, 1.52), (-1.95, 15.75, 0.92), 24),
    "mask":      ((1.72, 9.35, 1.10), (2.45, 8.72, 0.52), 35),
    "cleft":     ((-4.55, 8.80, 1.60), (-9.3, 9.0, 1.75), 18),
    "slab":      ((-2.35, 7.05, 1.60), (-3.25, 5.85, 1.05), 18),
    "boat":      ((2.70, 11.15, 1.60), (4.9, 11.5, -0.2), 20),
    "look_back": ((4.85, 10.75, 0.95), (0.6, 10.3, 1.20), 16),
}


def moonlight(level=1.0):
    """The moon itself, and the cold light the open sky sends down each opening."""
    c = kit.collection("Moonlight"); l = bpy.data.lights.new("moonlight", "SUN"); l.energy = 3.8 * level; l.color = (0.52, 0.68, 1.0); l.angle = 0.009; o = bpy.data.objects.new("moonlight", l); o.rotation_euler = MOON.to_track_quat("Z", "Y").to_euler(); c.objects.link(o); blue = (0.50, 0.66, 1.0)
    OL.lamp("sky_roof_hole", "AREA", (0.40, 9.95, 5.3), 240 * level, blue, (1.0, 1.0), (0.95, 10.3, 0.0), coll="Moonlight"); OL.lamp("sky_forecourt", "AREA", (0.2, 1.6, 5.2), 170 * level, blue, (3.6, 2.8), (0.2, 1.9, 0.0), coll="Moonlight"); OL.lamp("sky_cleft", "AREA", (-6.6, 9.0, 5.6), 190 * level, blue, (4.0, 0.8), (-6.6, 9.0, 0.0), coll="Moonlight"); OL.lamp("sky_pond", "AREA", (9.4, 10.6, 3.2), 220 * level, blue, (3.0, 2.0), (4.0, 10.3, -0.2), coll="Moonlight")

def cameras():
    c = kit.collection("Cameras")
    for name, (p, t, mm) in CAMERAS.items(): d = bpy.data.cameras.new(name); d.lens = mm; d.clip_start = 0.02; d.clip_end = 300; o = bpy.data.objects.new("cam_" + name, d); o.location = p; o.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); c.objects.link(o)
    d = bpy.data.cameras.new("plan"); d.type = "ORTHO"; d.ortho_scale = 20.5; d.clip_start = 18.3; d.clip_end = 40; o = bpy.data.objects.new("cam_plan", d); o.location = (0.4, 8.6, 20.0); c.objects.link(o)     # floor plan: everything above 1.7 m is cut away
    bpy.context.scene.camera = bpy.data.objects["cam_forecourt"]
