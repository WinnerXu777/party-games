"""Measures of the Counting House for its phone files. Room axes in metres: x east, y north, z up, from the middle of the front wall, as in ../counting_house. PLACE is that point in the Opera Stage's axes, not turned."""
PLACE = dict(location=[43.0, 9.4, 0.45], rotation_z_degrees=0)
NAME = ["Counting House", "账房"]
SOUTH, NORTH, WEST, EAST = 0.16, 7.76, -4.78, 4.78                # inner faces of the walls
PARTITION = 2.72                                                  # the counter, its bars and its gate stand on this line
CEIL = 3.05                                                       # underside of the loft
GATE = (-3.22, -2.30)                                             # gap in the counter, along x
FRONT, BACK, YARD_GATE = (3.62, 4.58), (3.42, 4.42), (9.60, 10.60) # door openings: along x, along x, along y
YARD_GATE_X, YARD_Z = 5.0, -0.14
# id, where it leads, the middle of the threshold, the way out, clear width, clear height. doors.json says the same in the manor's axes
DOORS = [("counting.front_door", "the lane shared with the Ancestral Hall", (4.10, 0.0, 0.0), "south", 0.96, 2.05), ("counting.back_door", "its own yard", (3.92, 7.80, 0.0), "north", 1.00, 2.05), ("counting.yard_gate", "the strip of the Sutra Pavilion, not built yet", (5.0, 10.10, YARD_Z), "east", 1.00, 2.05)]
# the way through the house, as spots to walk between: check.py wants 0.9 m on each stretch
WAY = [("lane door", (4.10, 0.75)), ("public side of the counter gate", (-2.76, 1.95)), ("clerks' side of the counter gate", (-2.76, 3.62)), ("inside the back door", (3.92, 7.05)), ("yard", (3.92, 8.60)), ("yard gate", (4.35, 10.10))]
# What the phone version sets right in the data of the full model; ../counting_house itself stays as it is. check.py found each of them
TURN = {"counting.counter_gate": 2.93, "counting.yard_gate": 2.40, "counting.counter_cupboard_1.door": 1.75}      # a little less far, so that they stop at the wall and not in it
HOLDS = {"counting.cupboard": dict(at=[4.33, 5.8, 1.02], size=[0.62, 1.0, 1.70]), "counting.loft_trunk_3": dict(at=[-4.2, 4.3, 3.312], size=[0.84, 0.46, 0.29]), "counting.sleeping_mat": dict(at=[0.35, 3.45, 3.113], size=[1.2, 0.5, 0.004])}
SHUT = {"open": {"counting.counter_gate": "shut"}}
NEEDS = {"counting.cash_drawer_1": SHUT, "counting.cash_drawer_2": SHUT, "counting.counter_cupboard_1": SHUT, "counting.counter_cupboard_2": SHUT,      # the open gate lies in front of them
         "counting.counter_gate": {"open": {k: "shut" for k in ("counting.cash_drawer_1", "counting.cash_drawer_2", "counting.counter_cupboard_1", "counting.counter_cupboard_2")}},
         "counting.loft_hatch": {"shut": {"counting.loft_ladder": "1"}}, "counting.loft_ladder": {"0": {"counting.loft_hatch": "open"}}}
FLOATS = ((-3.4, 7.83, 1.05), (-2.25, 7.96, 2.32))                # a patch of broken plaster that hangs in the air before the west window, seen from the yard: left out
