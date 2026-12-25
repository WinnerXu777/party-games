"""Writes walk.json: where people cannot walk because of this room's furniture."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(HERE, "..", ".."), os.path.join(HERE, "..", "..", "family_house", "live")]
import bpy                                                          # noqa: F401  (mathutils comes with it)
import walk as W
from living_room import dining as D, hall as H
from opera_stage.kit import T, Rz

c = lambda M, r: dict(t="c", x=round(float(M[0, 3]), 3), y=round(float(M[1, 3]), 3), r=r)
things = [c(D.TABLE, D.RAD + 0.01)] + [c(D.seat(k) @ T(0, -D.SEAT, 0), 0.22) for k in (1, 3, 4, 5)] + [c(D.seat(2) @ T(-0.13, -D.SEAT - 0.30, 0), 0.22), c(D.seat(6) @ T(0, -D.SEAT - 0.36, 0), 0.22)]
things += H.colliders(W, c)
W.save(dict(walkable=W.rooms(["living"])["living"], heights=[], colliders=W.posts("living") + things), os.path.join(HERE, "walk.json"))
