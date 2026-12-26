"""The two ways out: a pair of plank doors to the forecourt at the top of the stair, and a pair to the tunnel, which a bar out of the wall holds shut."""
import math
from family_house.furniture import RING
from family_house.shell import double_door, lining
from family_house.wear import hewn
from opera_stage.kit import T, Ry, Rz, rbox, revolve
from .plan import DOORS, EAST, THICK

PI = math.pi
LANE, TUNNEL = DOORS
IN = 0.225                                                         # how deep in the wall the tunnel's door hangs
ROOM = T(EAST + IN, TUNNEL[2][1], 0) @ Rz(PI / 2)                  # its frame: +Y looks into the hall, x runs north
BAR = (1.10, 1.32, 1.18)                                           # height, length, how far it slides back into the wall

def dark(b, k, M, w, h, leads):
    """What one sees behind an open door as long as this room is shown alone. The game leaves it out when the neighbour is there."""
    b.part(f"apothecary.stop.{k}", name=["the dark behind the door", "门后暗处"], can=[], note=f"stands in for {leads}"); b.add(rbox(w + 0.16, 0.02, h + 0.10, 0.002), "mud_dark", M, T(0, 0, h / 2), rnd=0.5); b.part()

def lane(b):
    id, leads, (x, y, z), _, w, h = LANE; M = T(x, y - 0.015, z); double_door(b, id, ["door to the forecourt", "院门"], M, w, "plank", 1.42, outer=False, inner=[(1.22, "bolt_old")], h=h - 0.03, seed=5); [b.part(f"{id}.leaf{k}", loud=True) for k in "WE"]; b.part()
    lining(b, T(x, y, 0) @ Rz(PI), -w / 2, w / 2, z, z + h, 0.10, w=0.072); dark(b, "lane", T(x, y - 0.125, z - 0.03), w, h, leads)

def tunnel(b):
    id, leads, (_, y, _), _, w, h = TUNNEL; double_door(b, id, ["door to the tunnel", "暗道木门"], ROOM, w - 0.004, "plank", 1.40, outer=False, h=h - 0.03, seed=8); [b.part(f"{id}.leaf{k}", loud=True) for k in "WE"]; b.part()
    [b.add(hewn(0.055, THICK - IN - 0.050, h, 0.006, 0.0010, 0.0010, step=0.4, chips=2, checks=1, grain="z"), "frame", ROOM, T(s * (w / 2 - 0.028), -0.060, h / 2)) for s in (-1, 1)]; b.add(hewn(w - 0.11, 0.035, 0.055, 0.006, 0.0010, 0.0010, step=0.4, chips=1, grain="x"), "frame", ROOM, T(0, -0.064, h - 0.028)); b.add(hewn(w - 0.01, 0.13, 0.05, 0.010, 0.0014, 0.0010, step=0.1, chips=3, grain="x"), "bluestone", ROOM, T(0, -0.045, -0.011))
    dark(b, "tunnel", T(EAST + THICK + 0.015, y, -0.03) @ Rz(PI / 2), w, h, leads); z, L, go = BAR; out = 0.076; frame = ROOM @ T(-w / 2 + 0.0035, out, z) @ Rz(-PI / 2)
    # the bar comes out of a hole in the south side of the opening and goes into one in the north side
    b.part(f"{id}.bar", of=f"{id}.bar", name=["wooden bar", "门杠"], state="pose", can=["move"], sound="wood", loud=True, slide=[0.0, round(go, 3), 0.0], needs={"move": {id: "shut"}}, values={"0": "pushed back into the wall", "1": "across the door"}, locks=id)
    b.add(hewn(L, 0.046, 0.072, 0.009, 0.0016, 0.0016, step=0.2, chips=3, checks=1, grain="x"), "bolt_old", ROOM, T(-w / 2 - L / 2 + 0.004, out, z)); b.add(RING(0.019, 0.0024), "iron", ROOM, T(-w / 2 + 0.0070, out, z - 0.012) @ Rz(PI / 2)); b.add(revolve([(0, 0.005), (0.007, 0.004), (0.010, 0.0)], 8).at(Ry(PI / 2)), "iron", ROOM, T(-w / 2 + 0.004, out, z + 0.008)); b.part()
    hole = ROOM @ T(w / 2 - 0.0035, out, z); b.add(rbox(0.002, 0.056, 0.084, 0.0005), "soot", hole)
    for K in (hole, frame @ Rz(PI / 2)): [b.add(rbox(0.004, 0.012, 0.108, 0.001), "iron", K, T(0, s * 0.035, 0)) for s in (-1, 1)]; [b.add(rbox(0.004, 0.058, 0.012, 0.001), "iron", K, T(0, 0, s * 0.048)) for s in (-1, 1)]

def build(b): lane(b); tunnel(b)
