"""Light and cameras of the Counting House. The rules are the Ancestral Hall's (ancestral_hall/light.py): Lamps, Candles and Hand lantern are collections that
can be switched off as a group, Moonlight is its own, and even() is the soft flat light for pictures the game lights by itself."""
import bpy
from mathutils import Vector
from ancestral_hall import light as HL
from ancestral_hall.light import even, hand_lantern  # noqa: F401  (used by build.py)
from opera_stage import kit, lighting as OL
from .house import WINDOWS, YN

MOON = Vector((-0.416, 0.817, 0.399)).normalized()                 # towards the moon: the Opera Stage's own, because this room uses its axes. It shines in through the north windows
COLD = (0.50, 0.66, 1.0)
CAMERAS = {  # name: position, target, focal length mm, f-stop, focus target
    "enter":     ((4.32, 0.98, 1.60), (-0.9, 3.5, 1.38), 17, None, None),
    "counter":   ((0.30, 0.95, 1.60), (-0.05, 5.0, 1.42), 20, None, None),
    "clerks":    ((3.25, 3.55, 1.62), (-2.2, 5.9, 1.05), 18, None, None),
    "seven":     ((3.05, 5.12, 1.46), (0.2, 5.08, 0.86), 24, None, None),
    "gowns":     ((-1.55, 5.95, 1.60), (-3.35, 7.3, 1.12), 22, None, None),
    "headdesk":  ((-1.65, 3.75, 1.62), (-4.3, 5.15, 1.20), 20, None, None),
    "ledger":    ((-3.72, 5.00, 1.55), (-2.95, 4.66, 0.82), 24, None, None),
    "table_near": ((-0.55, 3.95, 1.55), (-0.45, 5.0, 0.80), 28, None, None),
    "strongbox": ((2.70, 4.85, 1.58), (4.6, 3.75, 0.98), 22, None, None),
    "keys":      ((3.55, 3.86, 1.62), (4.7, 3.86, 1.56), 26, None, None),
    "cupboard":  ((2.55, 4.55, 1.58), (4.4, 5.95, 1.15), 22, None, None),
    "cupboard_inside": ((4.42, 5.80, 1.55), (2.6, 5.45, 1.25), 15, None, None),
    "back":      ((-0.10, 6.55, 1.60), (1.2, 2.2, 1.35), 18, None, None),
    "ladder":    ((-2.35, 2.18, 1.55), (-4.15, 1.05, 2.05), 17, None, None),
    "hatch":     ((-3.55, 2.02, 1.35), (-3.95, 1.05, 3.4), 17, None, None),
    "loft":      ((-3.82, 1.45, 3.52), (0.3, 3.3, 3.30), 20, None, None),
    "boards":    ((0.55, 2.10, 1.60), (-0.15, 0.2, 1.42), 20, None, None),
    "scale":     ((0.10, 1.90, 1.62), (0.0, 2.75, 1.38), 26, None, None),
    "counter_end": ((-1.3, 1.25, 1.60), (4.2, 2.0, 1.30), 20, None, None),
    "lane":      ((1.10, -1.18, 1.46), (4.6, 0.1, 1.35), 20, None, None),
    "yard":      ((1.20, 9.35, 1.46), (5.0, 10.0, 1.25), 18, None, None),
    "yard_back": ((3.9, 10.7, 1.46), (0.2, 8.0, 1.6), 18, None, None),
}


def world(): HL.MOON = MOON; HL.world()

def moonlight(level=1.0):
    c = kit.collection("Moonlight"); l = bpy.data.lights.new("moonlight", "SUN"); l.energy = 5.2 * level; l.color = (0.52, 0.68, 1.0); l.angle = 0.009; o = bpy.data.objects.new("moonlight", l); o.rotation_euler = MOON.to_track_quat("Z", "Y").to_euler(); c.objects.link(o)
    for n, (a, z) in WINDOWS.items(): OL.lamp(f"yard_glow_{n}", "AREA", ((a + z) / 2, YN + 0.95, 2.0), 7.5 * level * (z - a), COLD, (z - a + 0.3, 1.8), ((a + z) / 2, 4.5, 1.1), coll="Moonlight")      # light bounced off the yard, just outside each window

def lamps(points): HL.lamps(points)

def finish(): HL.finish(1.5)                                       # a low, dark room: exposed a third of a stop more than the hall

def even_inside(spot):
    """For the spot inside the cupboard: its boards let the even light through, or the picture with the doors shut would be black."""
    for n in ("cupboard", "cupboard.door_left", "cupboard.door_right"): o = bpy.data.objects["counting." + n]; o.visible_shadow = o.visible_diffuse = spot not in ("cupboard_in", "cupboard_inside")

def cameras():
    HL.CAMERAS.clear(); HL.CAMERAS.update(CAMERAS); HL.cameras()
