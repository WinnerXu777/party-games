"""The Apothecary (药房) of the Midnight Manor as a Blender scene (README.md).

    python build.py --tex OUT/tex --out OUT          # OUT/tex comes from ../family_house/live/sheets.py; writes OUT/apothecary.blend
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
from family_house import build                                      # noqa: E402
from opera_stage.kit import Builder                                 # noqa: E402

CAMERAS = dict(counter=((1.6, 2.0, 1.6), (2.9, 1.95, 0.9), 24), hall=((2.55, 0.35, 1.6), (1.1, 2.0, 1.1), 22), stove=((1.75, 2.9, 1.6), (3.3, 3.2, 0.75), 24))

def furnish(coll):
    from apothecary import cabinet, counter, curtain, doors, figure, room, stove
    skins = Builder("apothecary_backing")
    for what in (room, doors, cabinet, curtain, stove, counter, figure): b = Builder("apothecary_" + what.__name__.split(".")[-1]); b.skins = skins; what.build(b); b.build(coll)
    skins.build(coll)

if __name__ == "__main__": build.main([*sys.argv[1:], "--parts", "none"], furnish, "apothecary", CAMERAS, HERE)
