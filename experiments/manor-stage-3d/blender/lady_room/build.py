"""The bedroom of the lady of the house (太太房) in the family house, with everything in it.

    python build.py --tex TEX --out OUT                    # 20 s: OUT/lady_room.blend. TEX comes from family_house/live/sheets.py, see README.md

The empty room comes from family_house. Below is where things stand; what they look like is in things.py and family_house/furniture.py, what is painted on them in paint.py, what the mirror shows in reflection.py, how the cloth fell in drape.py."""
import os
import sys
from math import pi
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from family_house import build, furniture as F                    # noqa: E402
from opera_stage.kit import Builder, Rx, Ry, Rz, T, room_in, sheet      # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
# Where things stand: x -9.2 to -4.1, y 0.7 to 6.7. The free way runs from the front door (-5.3, 0.7) between bed and dressing table to the back door (-8.4, 6.7) and to the side door (-4.1, 5.8).
BED = T(-8.47, 3.55) @ Rz(pi / 2); BED_L, BED_D = 2.10, 1.36       # its back to the west wall, the head to the north
SHOES = T(-7.215, 3.30) @ Rz(pi / 2 - 0.05)
TABLE = T(-4.36, 3.55) @ Rz(-pi / 2)                               # the dressing table; whoever sits at it sees the bed behind her back
STOOL = T(-4.93, 3.52) @ Rz(-pi / 2 + 0.2); STOOL_R = 0.205
CHEST = T(-4.52, 2.00) @ Rz(-pi / 2); CHEST_W, CHEST_D, CHEST_H = 0.94, 0.52, 0.56
SCREEN = T(-7.10, 0.98) @ Rz(pi / 2)                               # from the wall by the front door into the room; its corner is dark
WASH = T(-8.945, 1.20) @ Rz(pi / 2)
KEYS = T(-7.20, 6.695, 1.10); KEYS_W = 0.44
BOOK_TABLE = T(-7.20, 6.49); BOOK_W, BOOK_D, BOOK_H = 0.46, 0.38, 0.68
SHRINE = T(-5.84, 6.515); SHRINE_W, SHRINE_D, SHRINE_H = 1.04, 0.34, 0.76
NAIL = T(-5.84, 6.688, 2.28)                                       # the scroll hangs over the shrine
FRONT_LEAF = T(-5.3 + 0.0045 + 0.033, 0.6660, 1.235) @ Rz(pi)      # the edge of the front door's east leaf, seen from the room

def furnish(coll):
    from lady_room import things as Y
    b = Builder("lady_furniture"); top = Y.TABLE_H; on = lambda x, y, z=0.0: TABLE @ T(x, y, top + z); book = lambda x, y, z=0.0: BOOK_TABLE @ T(x, y, BOOK_H + z); altar = lambda x, y, z=0.0: SHRINE @ T(x, y, SHRINE_H + z)
    F.canopy_bed(b, "lady.bed", BED, L=BED_L, D=BED_D, wood="redwood", cloth="curtain_tea", quilt="quilt_teal", lining="linen", start="shut", bed="spread", seed=8, name=("the lady's bed", "太太的床")); [F.curtain(b, BED @ Rz(s * pi / 2) @ T(0, -(BED_L / 2 - 0.085), 0), -BED_D / 2 + 0.150, BED_D / 2 - 0.135, 1.87, 0.55, "curtain_tea", seed=31 + s, folds=5, nv=8) for s in (-1, 1)]; Y.ease(b, ["lady.bed.curtainW.open", "lady.bed.curtainE.open"], BED, 0.034, 1.87); F.shoes(b, "lady.bed.shoes", SHOES, size=0.90, cloth="silk_plum", seed=5, name=("embroidered shoes", "绣花鞋"))
    # by the east wall: the mirror and what lies in front of it
    Y.dressing_table(b, "lady.dressing_table", TABLE); Y.mirror(b, "lady.dressing_table.mirror", on(0, 0)); Y.mirror_cloth(b, "lady.dressing_table.mirror_cloth", on(0, 0)); Y.drum_stool(b, "lady.stool", STOOL)
    D = Y.jewel_box(b, "lady.jewel_box", on(0.385, -0.110) @ Rz(-0.05)); Y.earrings(b, "lady.earrings", D[0] @ T(-0.065, -0.01), "lady.jewel_box.drawer1"); Y.ribbon(b, "lady.hair_string", D[0] @ T(0.035, 0.0), "lady.jewel_box.drawer1"); Y.bangle(b, "lady.jade_bangle", D[1] @ T(-0.050, 0.004), "lady.jewel_box.drawer2"); Y.hairpin(b, "lady.hairpin", D[2] @ T(0.0, -0.028) @ Rz(0.10), "lady.jewel_box.drawer3")
    F.candle_stick(b, "lady.candlestick", on(0.468, 0.150), h=0.15, left=0.085); Y.powder_box(b, "lady.powder_box", on(-0.170, -0.155)); Y.oil_bottle(b, "lady.hair_oil", on(-0.105, -0.068)); Y.comb(b, "lady.wooden_comb", on(0.140, -0.075) @ Rz(0.35), hair=5); Y.comb(b, "lady.silver_comb", on(0.0, -0.155) @ Rz(-0.12), 0.098, 0.044, 24, "silver_old", True, name=("silver comb", "银梳"), hidden=True)
    F.chest(b, "lady.chest", CHEST, CHEST_W, CHEST_D, CHEST_H, wood="old_boxwood", name=("camphor chest", "樟木箱"), seed=6); low, high = Y.robes(b, "lady.chest.robes", CHEST @ T(0, 0, 0.119), CHEST_W - 0.06, CHEST_D - 0.05); inside = 0.10 + (CHEST_H - 0.10) * 0.74; b.part("lady.chest", holds=[room_in(CHEST, (0.12, 0.10, (0.119 + high + 0.05 + inside) / 2), (0.44, 0.20, inside - 0.119 - high - 0.07))]); b.part(); Y.slip(b, "lady.camphor_list", CHEST @ T(-0.225, 0.075, 0.119 + low + 0.014) @ Rz(0.16) @ Rx(-0.03), "camphor_list", 0.185, 0.119, ("list of winter clothes", "冬衣单"), on="lady.chest.robes")
    # the dark corner
    Y.folding_screen(b, "lady.folding_screen", SCREEN); Y.thrown_jacket(b, "lady.jacket", SCREEN, "lady.folding_screen"); Y.washstand(b, "lady.washstand", WASH); Y.towel(b, "lady.towel", WASH, "lady.washstand")
    # by the back door: the keys and the book in which she counts who sleeps in the house
    from lady_room.paint import KEYS as TAGS
    Y.key_cupboard(b, "lady.key_cupboard", KEYS, TAGS); Y.small_table(b, "lady.book_table", BOOK_TABLE, BOOK_W, BOOK_D, BOOK_H); Y.count_book(b, "lady.count_book", book(-0.035, -0.035) @ Rz(0.05)); Y.brush(b, "lady.brush", book(0.176, -0.045, 0.0048) @ Rz(pi / 2 + 0.10)); Y.cinnabar_dish(b, "lady.cinnabar", book(0.170, 0.120))
    # the shrine, and what is scratched behind it
    Y.shrine_table(b, "lady.shrine_shelf", SHRINE, SHRINE_W, SHRINE_D, SHRINE_H); Y.goddess(b, "lady.shrine_statue", altar(0.0, 0.070)); Y.burner(b, "lady.incense_burner", altar(0.0, -0.095)); Y.slip(b, "lady.shrine_slip", altar(-0.350, -0.075, 0.0004) @ Rz(0.14), "shrine_slip", 0.150, 0.1095, ("prayer slip", "许愿笺"), curl=0.0); Y.pewter_stick(b, "lady.shrine_shelf.stick", "lady.shrine_shelf.candle", altar(-0.300, 0.030, 0.0030)); Y.offering(b, "lady.offering", altar(-0.152, -0.090)); Y.tray(b, "lady.tea_tray", altar(0.215, -0.068) @ Rz(-0.04)); Y.vase(b, "lady.vase", altar(0.405, 0.085)); Y.petals(b, "lady.petals", altar(0.36, 0.035))
    b.part("lady.shrine_tally", name=["tally scratched into the wall", "墙上刻的数"], can=["read"], sound="stone"); Y.on_wall(b, NAIL @ T(0.0, 0.0, 1.52 - 2.28), "tally", 0.372, 0.2827); b.part(); Y.hung_scroll(b, "lady.shrine_scroll", NAIL, covers="lady.shrine_tally")
    b.part("lady.door_scratches", name=["scratches on the door", "门缝边的抓痕"], can=["read"], sound="wood", on="house.lady.frontDoor.leafE"); g = sheet(lambda U, V: ((U - .5) * 0.063, 0 * U, (V - .5) * 0.24), 1, 1); b.add(Y.lay(g, "door", g.uv[:, 0], g.uv[:, 1]), "lady_marks", FRONT_LEAF, rnd=0.5); b.part(); b.build(coll)
    for o in coll.all_objects:                                      # scratches and embroidery throw no shadow, on the phone neither
        if o.type == "MESH" and len(o.data.materials) == 1 and o.data.materials[0].name == "lady_marks": o.visible_shadow = False

CAMERAS = dict(front=((-5.3, 0.95, 1.6), (-7.2, 5.2, 0.95), 17), back=((-8.35, 6.35, 1.6), (-5.4, 1.4, 0.9), 17), side=((-4.4, 5.8, 1.6), (-8.4, 2.6, 0.8), 17), mirror=((-5.45, 3.5, 1.45), (-4.3, 3.55, 1.10), 24), shrine=((-5.9, 5.2, 1.45), (-5.84, 6.6, 1.20), 26), keys=((-7.2, 5.4, 1.5), (-7.2, 6.6, 1.25), 26), bed=((-6.0, 3.0, 1.5), (-8.4, 3.7, 0.8), 20), corner=((-6.0, 2.6, 1.5), (-7.6, 1.1, 0.8), 22))

if __name__ == "__main__": build.main(sys.argv[1:], furnish, "lady_room", CAMERAS, HERE)
