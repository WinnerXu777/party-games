"""The measures of the family house (内宅), in one place. Every room imports them from here.

House axes in metres: the middle of the front is (0, 0, 0), x east, y north, z up. PLACE is that point in the Opera Stage's axes, not turned.
The numbers are those of docs/manor-horror/living-quarters.md, with the doors and pillars as corrected with Caleb on 25 December 2026.
"""
PLACE = dict(location=[0.0, 22.6, 0.2], rotation_z_degrees=0)
CEIL = 3.30                                                        # underside of the ceiling boards; the beams hang below it
DOOR_H = 2.15
YF, YB = 0.70, 6.70                                                # inner faces of the front and the back wall of the rooms
FRONT = (0.45, 0.70)                                               # the front wall, from its outer to its inner face
BACK = (6.70, 6.90)                                                # the wall to the alley
ALLEY = (-14.5, 6.9, 14.5, 8.9)
ROOMS = {  # x: inner faces. front, back: door openings along x. windows: middles. hinge: the side on which the back door hangs
    "servants": dict(name=["servants' room", "下房"], x=(-14.5, -9.4), front=(-11.2, -10.0), back=(-13.9, -12.9), hinge="W", windows=(-13.275,), floor="brick", lattice="grid"),
    "lady": dict(name=["lady's room", "太太房"], x=(-9.2, -4.1), front=(-5.9, -4.7), back=(-8.9, -7.9), hinge="E", windows=(-7.975,), floor="board", lattice="ice"),
    "living": dict(name=["living room", "大堂"], x=(-3.9, 3.9), front=(-1.2, 1.2), back=(2.3, 3.3), hinge="W", windows=(-2.65, 2.65), floor="brick", lattice="step"),
    "master": dict(name=["old master's room", "老爷房"], x=(4.1, 9.2), front=(4.7, 5.9), back=(7.9, 8.9), hinge="W", windows=(7.975,), floor="board", lattice="step"),
    "child": dict(name=["youngest child's room", "小少爷房"], x=(9.4, 14.5), front=(10.0, 11.2), back=(12.9, 13.9), hinge="E", windows=(13.275,), floor="board", lattice="grid"),
}
WINDOW = (1.50, 1.16, 0.98)                                        # width, height, sill
SIDE = (5.30, 6.30)                                                # side doors, along y
PARTITIONS = {"servants": (-9.4, -9.2, None), "lady": (-4.1, -3.9, "lady"), "living": (3.9, 4.1, "master"), "master": (9.2, 9.4, "child")}      # x0, x1, and the room its door opens into (None: no door)
PEEPHOLE = (3.30, 0.84)                                            # y, z of the hole between the living room and the old master's bed: the eyes of somebody who sits on the mat
NICHE = dict(at=(-3.9, 2.60, 1.72), size=(0.15, 0.40, 0.46))       # behind one of the living room's portraits, in its west wall: depth, width, height
PILLARS = [-14.6 + i * 29.2 / 11 for i in range(12)]; PILLAR_Y, PILLAR_R = -0.75, 0.165
INNER = [(-2.5, 5.0), (2.5, 5.0)]                                  # the two pillars of the living room: the back screen stands between them, the heights are cut into one
DADO = 0.70                                                         # height of the wood panels along the walls of the three good rooms
VERANDA = (-14.6, -1.0, 14.6, 0.45)
UP = dict(z=4.15, top=6.90, w=13.0, wall=(1.35, 1.60), pillars=[-13 + i * 26 / 9 for i in range(10)], pillar_y=0.15, doors={"daughter": (-9.3, -8.1), "loft": (-0.8, 0.8), "son": (8.1, 9.3)})
STAIRS = dict(x=(4.6, 9.2), y=(8.0, 8.9), steps=19)                # one on each side; both begin near the middle and climb outward
EAST_DOOR = (7.4, 8.6)                                             # end of the alley, along y
YARD_Z = -0.20                                                     # the yard lies as low as the courtyard
YARD = (-4.0, -11.5, 4.0, -1.0)
STAGE_Y, STAGE_Z, STAGE_DOORS = -11.66, 0.82, (-2.85, 2.85)        # the back of the stage in house axes: (y 10.94, z 1.02) in the courtyard's
