"""Writes walk.json: where people cannot walk because of what stands in the lady's room.   python live/walk.py"""
import os
import sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(HERE, "..", ".."), os.path.join(HERE, "..", "..", "family_house", "live")]
import bpy                                                         # noqa: E402,F401  (mathutils comes with it)
import walk as W                                                   # noqa: E402
from lady_room import build as B, things as Y                      # noqa: E402
from opera_stage.kit import T                                      # noqa: E402

panels, _ = Y.screen_panels(); spots = [(B.SCREEN @ M @ [Y.SCREEN_W * u, 0, 0, 1])[:2] for M in panels for u in (0.17, 0.5, 0.83)]
W.save(dict(walkable=W.rooms(["lady"])["lady"], heights=[], colliders=W.posts("lady") + [
    W.around(B.BED, B.BED_L, B.BED_D), W.around(B.BED @ T(0, -B.BED_D / 2 - 0.24), 1.26, 0.36), W.around(B.TABLE, Y.TABLE_W, Y.TABLE_D), dict(t="c", x=round(float(B.STOOL[0, 3]), 3), y=round(float(B.STOOL[1, 3]), 3), r=0.21), W.around(B.CHEST, B.CHEST_W, B.CHEST_D),
    *[dict(t="c", x=round(float(x), 3), y=round(float(y), 3), r=0.075) for x, y in spots], W.around(B.WASH, 0.46, 0.44), W.around(B.BOOK_TABLE, B.BOOK_W, B.BOOK_D), W.around(B.SHRINE, B.SHRINE_W, B.SHRINE_D)]), os.path.join(HERE, "walk.json"))
