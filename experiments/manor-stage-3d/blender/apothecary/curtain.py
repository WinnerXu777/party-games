"""The linen curtain in front of the stove. It is one thing in two shapes, drawn and pushed back, and one can stand behind it."""
import numpy as np
from family_house import furniture as F
from opera_stage.kit import Geo, S, T, rbox, room_in, tube
from .plan import BAY, CAB, CURTAIN

RAIL = 2.135                                                       # it lies on the cabinet at one end and in the wall at the other

class Loom:
    """Cloth comes off the loom in narrow widths. This passes a curtain on in three of them, each of its own shade, with a darker hem sewn on and one mended place."""
    def __init__(s, b): s.b = b
    def add(s, g, mat, *mats, rnd=None):
        if len(g.q) < 200: return s.b.add(g, mat, *mats, rnd=rnd)
        c = g.pc[g.q].mean(1); u = (c[:, 0] - g.pc[:, 0].min()) / np.ptp(g.pc[:, 0]); z = c[:, 2]; width = np.minimum((u * 3).astype(int), 2); hem = z < 0.17; patch = (u > 0.40) & (u < 0.52) & (z > 0.62) & (z < 0.98)
        for k, m, tone in [(~hem & ~patch & (width == i), mat, t) for i, t in enumerate((0.30, 0.72, 0.45))] + [(hem, "curtain_hem", 0.4), (patch & ~hem, "curtain_patch", 0.5)]: k.any() and s.b.add(Geo(g.v, g.q[k], pc=g.pc), m, *mats, rnd=tone)

def build(b):
    x0, x1 = CAB["x"][1] + 0.06, BAY[0] - 0.015; b.add(tube([(0.98, CURTAIN, RAIL + 0.004), (2.05, CURTAIN, RAIL - 0.006), (BAY[0] + 0.06, CURTAIN, RAIL + 0.002)], 0.0150, 8), "bamboo_old"); b.add(rbox(0.05, 0.090, 0.10, 0.008), "poor_wood_dark", T(BAY[0] - 0.02, CURTAIN - 0.035, RAIL - 0.012))
    for shape in ("shut", "open"):
        b.part(f"apothecary.curtain.{shape}", of="apothecary.curtain", name=["curtain", "布帘"], state="leaf", can=["open", "search", "mark"] if shape == "shut" else ["open"], sound="cloth", shown=[shape], start="shut", values={"open": "pushed back to the wall", "shut": "drawn"}, **(dict(hidden=True) if shape == "open" else {}), **(dict(fits_a_person=True, holds=[room_in(T(0, 0, 0), (1.62, CURTAIN + 0.36, 0.92), (0.62, 0.46, 1.70))]) if shape == "shut" else {}))
        F.curtain(Loom(b), T(0, CURTAIN, 0) @ S(1, 1.7 if shape == "shut" else 2.0, 1), x1, x0 if shape == "shut" else x1 - 0.36, RAIL, 0.045, "curtain_linen", None, 17, 13 if shape == "shut" else 8, 22)
    b.part()
