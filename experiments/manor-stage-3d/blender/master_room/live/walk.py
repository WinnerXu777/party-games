"""Where people can walk in the old master's room: python live/walk.py writes live/walk.json. The way behind the bed is 0.6 m wide and open at its north end; the folding screen shuts the south end until it is pushed aside."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(HERE, "..", ".."), os.path.join(HERE, "..", "..", "family_house", "live")]
import bpy                                               # noqa: F401  (mathutils comes with it)
import walk as W
from master_room import build as B
from opera_stage.kit import T
W.save(dict(walkable=W.rooms(["master"])["master"], heights=[], colliders=W.posts("master") + [W.around(B.BED, B.L, B.D), W.around(B.BED @ T(0, -B.D / 2 - 0.24), 1.26, 0.36), W.around(B.WARDROBE, 1.16, 0.62), W.around(B.CHEST, 1.06, 0.40), W.around(B.DESK, 1.25, 0.46), W.around(B.CHAIR, 0.60, 0.46, 0.0), W.around(B.STAND, 0.37, 0.37),
       W.around(B.SCREEN, 1.02, 0.15), W.around(B.SPITTOON, 0.18, 0.18), dict(t="c", x=9.05, y=4.05, r=0.13), dict(t="c", x=4.285, y=2.36, r=0.07)]), os.path.join(HERE, "walk.json"))
