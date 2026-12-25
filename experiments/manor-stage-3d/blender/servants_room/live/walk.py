"""Writes walk.json: where people cannot walk because of this room's furniture.   python live/walk.py"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(HERE, "..", ".."), os.path.join(HERE, "..", "..", "family_house", "live")]
import bpy                                                          # noqa: E402,F401  (mathutils comes with it)
import walk as W                                                    # noqa: E402
from servants_room import common as C                               # noqa: E402
from opera_stage.kit import T                                       # noqa: E402

c = lambda M, r: dict(t="c", x=round(float(M[0, 3]), 3), y=round(float(M[1, 3]), 3), r=r); r = lambda a, b, d, e: dict(t="r", x0=round(a, 3), y0=round(b, 3), x1=round(d, 3), y1=round(e, 3))
things = [r(C.W, C.SO, C.FRONT + 0.03, C.BED_N + 0.02), r(C.W, C.BED_N, C.FLUE[1] + 0.02, C.FLUE[3] + 0.02), r(-13.68, 5.14, -12.80, 5.60), W.around(C.CUPBOARD, C.CUP_W + 0.05, C.CUP_D + 0.05), W.around(C.BENCH, 1.24, 0.25), c(C.BASKET, 0.385), c(C.VAT, 0.36), W.around(C.TABLE, 0.56, 0.40), W.around(C.STOOL, 0.34, 0.34), r(-9.75, 0.70, -9.4, 1.10)]
W.save(dict(walkable=W.rooms(["servants"])["servants"], heights=[], colliders=W.posts("servants") + things), os.path.join(HERE, "walk.json"))
