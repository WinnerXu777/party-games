"""Measures of the Apothecary (药房), after docs/manor-horror/antigravity-apothecary-plan.md.

Room axes in metres: x east, y north, z up. The zero lies on the floor in the south-west corner of the hall, inside its walls. PLACE is that point in the Opera Stage's axes, not turned; the plan gives its numbers in those.
Built so far is the western half: the stair, the hall with the hundred-drawer cabinet, the passage behind it, and behind the curtain the stove. The counter, the bronze figure and the tunnel door are still to come.
"""
PLACE = dict(location=[48.46, 13.55, -0.84], rotation_z_degrees=0)
NAME = ["Apothecary", "药房"]
EAST, NORTH = 2.74, 3.75                                          # inner faces: the hall's east wall, the wall behind the stove
BAY = (3.14, 1.30, 2.60)                                          # the recess for the counter: its east wall, from y to y
ALCOVE = (3.74, 2.60)                                             # the place where medicine is boiled: its east wall, and where it begins
CEIL = 2.36                                                       # underside of the ceiling boards; the joists hang to 2.25
STAIR = (0.64, 1.84); STEPS, RISE, TREAD = 7, 1.15 / 7, 0.30      # x to x; the flight ends at y = 0
LAND = (-2.90, -2.10); TOP = 1.15                                 # the landing, and how high it lies
HEAD = [3.30, 3.14, 2.98, 2.82, 2.66, 2.50, 2.36]                 # the stepped ceiling over the seven treads, from the top
CAB = dict(x=(0.70, 1.16), y=(1.20, 3.00), h=2.10)                # the cabinet; the passage behind it is x 0 to 0.70
CURTAIN = 2.60
STOVE = dict(x=(2.84, 3.69), y=(2.70, 3.65), h=0.86)
# id, where it leads, middle of the threshold, way out, width, height. Neither has its real door yet
DOORS = [("apothecary.lane_door", "the forecourt of the grotto", (1.24, -2.90, TOP), "south", 1.00, 2.10), ("apothecary.tunnel_door", "the grotto's tunnel", (EAST, 0.60, 0.0), "east", 1.20, 2.15)]
WAY = [("landing", (1.24, -2.45), 0.9), ("foot of the stair", (1.24, 0.55), 0.9), ("in front of the drawers", (1.95, 1.95), 0.9), ("behind the curtain", (2.10, 3.15), 0.9), ("north end of the passage", (0.45, 3.30), 0.65), ("in the passage", (0.35, 2.10), 0.65), ("foot of the stair", (1.24, 0.55), 0.65)]
# under the names that the family house's scripts use
ROOMS = dict(apothecary=dict(x=(0.0, ALCOVE[0]), name=NAME)); YF, YB = 0.0, NORTH; PARTITIONS = {}
