"""Writes walk.json: where people cannot walk because of what stands in the child's room.   python live/walk.py"""
import os
import sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(HERE, "..", ".."), os.path.join(HERE, "..", "..", "family_house", "live")]
import bpy                                                         # noqa: E402,F401  (mathutils comes with it)
import walk as W                                                   # noqa: E402
from child_room import build as B                                  # noqa: E402
from opera_stage.kit import T                                      # noqa: E402

W.save(dict(walkable=W.rooms(["child"])["child"], heights=[], colliders=W.posts("child") + [
    W.around(B.BED, B.BED_L, B.BED_D), W.around(B.STAND, 0.34, 0.34), W.around(B.MAT @ T(-0.60, 0.02), 0.32, 0.54), W.around(B.BUNDLE, 0.36, 0.36), W.around(B.CHEST, B.CHEST_W, B.CHEST_D), W.around(B.STOOL, B.STOOL_S, B.STOOL_S),
    *[dict(t="c", x=round(float(q[0]), 3), y=round(float(q[1]), 3), r=r) for q, r in ((B.HORSE @ [0.30, 0, 0, 1], 0.27), (B.HORSE @ [0, 0, 0, 1], 0.24), (B.HORSE @ [-0.30, 0, 0, 1], 0.27))],
    W.around(B.TABLE, B.TABLE_W, B.TABLE_D), W.around(B.KITE @ T(0, 0.08), B.KITE_W, 0.22), W.around(B.RABBIT, 0.26, 0.42), W.around(B.WARDROBE, 1.16, 0.62)]), os.path.join(HERE, "walk.json"))
