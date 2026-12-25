"""The living room (大堂) of the family house: the empty house from ../family_house, and everything that stands in this room.

    python build.py --tex OUT/tex --out OUT [--render table,screen --samples 64]       # README.md has all the commands. OUT/tex comes from ../family_house/live/sheets.py
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
from family_house import build                                      # noqa: E402
from opera_stage.kit import Builder                                 # noqa: E402

CAMERAS = dict(table=((-1.55, 1.75, 1.55), (0.15, 3.05, 0.80), 26), screen=((0.0, 1.3, 1.6), (0.0, 5.0, 1.45), 22))

def furnish(coll):
    from living_room import dining, hall
    b = Builder("living_furniture"); dining.build(b); hall.build(b); b.build(coll)

if __name__ == "__main__": build.main(sys.argv[1:], furnish, "living_room", CAMERAS, HERE)
