"""The servants' room (下房) of the family house: the empty house from ../family_house, and everything that stands in this room.

    python build.py --tex OUT/tex --out OUT [--render bed,bells --samples 64]       # README.md has all the commands. OUT/tex comes from ../family_house/live/sheets.py
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
from family_house import build                                      # noqa: E402
from opera_stage.kit import Builder                                 # noqa: E402

CAMERAS = dict(bed=((-10.7, 1.3, 1.65), (-13.4, 3.4, 0.75), 24), bells=((-11.6, 4.7, 1.6), (-11.1, 6.7, 1.8), 30))

def furnish(coll):
    from servants_room import bed, floor, walls
    b = Builder("servants_furniture"); bed.build(b); walls.build(b); floor.build(b); b.build(coll)

if __name__ == "__main__": build.main(sys.argv[1:], furnish, "servants_room", CAMERAS, HERE)
