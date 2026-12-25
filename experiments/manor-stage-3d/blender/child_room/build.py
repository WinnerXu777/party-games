"""The youngest child's room (小少爷房) of the family house, with everything in it.

    python build.py --tex TEX --out OUT                    # 15 s: OUT/child_room.blend. TEX comes from family_house/live/sheets.py, see README.md

The empty room comes from family_house. Below is where things stand; what they look like is in toys.py and family_house/furniture.py, what is painted on them in paint.py."""
import os
import sys
from math import pi
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from family_house import build, furniture as F                    # noqa: E402
from opera_stage.kit import Builder, Rx, Ry, Rz, T      # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
# Where things stand: x 9.4 to 14.5, y 0.7 to 6.7. The free way runs from the front door (10.6, 0.7) past the horse to the back door (13.4, 6.7) and to the side door (9.4, 5.8).
BED = T(9.91, 3.88) @ Rz(pi / 2); BED_L, BED_D = 1.80, 0.90        # its back to the old master's wall, the head to the north
SHOES = T(10.60, 3.32) @ Rz(pi / 2 + 0.06)
STAND = T(9.75, 2.66)
MAT = T(10.50, 1.72); MAT_W, MAT_D = 1.74, 0.66                    # the nanny's, across the front door, just clear of its two leaves
BUNDLE = T(9.69, 1.10) @ Rz(0.5)
BASKET = T(9.72, 2.24)
CHEST = T(13.00, 1.14) @ Rz(pi); CHEST_W, CHEST_D, CHEST_H = 0.80, 0.48, 0.58      # under the window
DRUM = T(12.80, 0.655, 0.985) @ Rz(0.12) @ Rx(-0.20)               # on the window sill, above the chest
STOOL = T(14.06, 1.18) @ Rz(0.10); STOOL_S = 0.32                  # in the corner where one counts
HORSE = T(12.96, 3.52) @ Rz(pi - 0.38)
TABLE = T(11.15, 6.40); TABLE_W, TABLE_D, TABLE_H = 1.14, 0.44, 0.50
KITE = T(12.475, 6.470); KITE_W = 0.76
CUSHIONS = ((11.02, 5.40, 0.2, 0.006), (11.52, 5.34, 1.1, 0.026))   # x, y, turned, how deep it has been sat: the tiger sits on the first, nobody on the second
RABBIT = T(14.18, 4.16) @ Rz(-0.75)
WARDROBE = T(14.145, 5.02) @ Rz(-pi / 2)
EAST = lambda y, z: T(14.5, y, z) @ Rz(-pi / 2)                    # a spot on the wall with the drawings
NORTH = lambda x, z: T(x, 6.7, z)

def furnish(coll):
    from child_room import toys as Y
    b = Builder("child_furniture"); on = lambda x, y, z=TABLE_H: TABLE @ T(x, y, z)
    F.plain_bed(b, "child.bed", BED, L=BED_L, D=BED_D, wood="bed_wood", quilt="quilt_red", lining="linen", sheet="linen", rail=True, name=("the child's bed", "小少爷的床"), seed=4); Y.patchwork(b, "child.bed.quilt", "quilt_red"); Y.tiger_cap(b, "child.tiger_cap", BED @ T(BED_L / 2 - 0.031, -BED_D / 2 + 0.031, 0.878) @ Rz(-0.75), on="child.bed"); Y.tiger_shoes(b, "child.bed.shoes", SHOES, name=("tiger shoes", "虎头鞋"), seed=3)
    F.candle_stand(b, "child.stand", STAND, push=(0.55, 0.0), left=0.09)
    # the nanny
    top = Y.sleeping_mat(b, "child.nanny_mat", MAT, MAT_W, MAT_D)
    F.quilt(b, "child.nanny_quilt", MAT @ T(-0.10, 0, top), MAT_W - 0.40, MAT_D - 0.04, "quilt_plain", "linen_grey", "rolled", 0.0, seed=8, name=("the nanny's quilt", "奶娘的被子"), thick=0.045); F.pillow(b, "child.nanny_pillow", MAT @ T(MAT_W / 2 - 0.20, 0, top - 0.004) @ Rz(pi / 2 - 0.12), 0.40, 0.16, 0.10, cloth="linen_grey", ends="quilt_plain", seed=5, name=("the nanny's pillow", "奶娘的枕头"))
    top = Y.bundle(b, "child.nanny_mat.bundle", BUNDLE); Y.charm(b, "child.nanny_charm", BUNDLE @ T(0.0, 0.01, top + 0.004) @ Rz(2.28 - 0.5)); Y.sewing_basket(b, "child.sewing_basket", BASKET)
    # under the window and in the corner
    F.chest(b, "child.toy_chest", CHEST, CHEST_W, CHEST_D, CHEST_H, wood="toy_red", name=("toy chest", "玩具箱"), seed=2); lid = 0.10 + (CHEST_H - 0.10) - 0.018 - 0.0045; b.part("child.chest_chalk", name=["chalk marks inside the lid", "箱盖里的粉笔字"], can=["read"], sound="wood", on="child.toy_chest.lid"); g = Y.sheet(lambda U, V: ((U - .5) * 0.50, 0 * U, (V - .5) * 0.348), 6, 5); Y.lay(g, "chalk", g.uv[:, 0], g.uv[:, 1]); b.add(g, "child_chalk", CHEST, T(0.02, 0, lid) @ Rx(pi / 2), rnd=0.5); b.part()
    Y.rattle_drum(b, "child.rattle_drum", DRUM); F.stool(b, "child.low_stool", STOOL, h=0.27, size=STOOL_S, round_=False, wood="panel_warm", push=(0.0, 0.95), name=("low stool", "矮凳"), seed=3); Y.spinning_top(b, "child.wooden_top", STOOL @ T(0.03, -0.02, 0.27) @ Rz(-2.46), on="child.low_stool")
    # the wall with the drawings, and what he drew with
    Y.drawings(b, "child.drawing_wall", EAST, 3.72, 1.80); Y.charcoal(b, "child.charcoal", T(14.22, 3.02) @ Rz(1.2)); Y.papers(b, [(T(13.92, 2.62) @ Rz(-1.2), "paper1", 0.035), (T(13.72, 4.28) @ Rz(-2.0), "paper3", 0.05), (T(11.86, 5.52) @ Rz(0.35), "paper2", 0.02)])
    Y.rocking_horse(b, "child.rocking_horse", HORSE); Y.cloth_ball(b, "child.ball", T(12.20, 4.75) @ Rz(0.6), roll=(-0.9, 0.35))
    # the shadow theatre
    Y.low_table(b, "child.puppet_table", TABLE, TABLE_W, TABLE_D, TABLE_H, wood="bed_wood"); SCREEN = on(0.225, -0.085); lift = Y.screen(b, "child.screen", SCREEN); F.candle_stick(b, "child.screen_candle", on(0.225, 0.120), h=0.09, left=0.06, name=("candle behind the screen", "幕后的蜡烛")); BOX = on(-0.325, -0.055); floor = Y.puppet_box(b, "child.puppet_box", BOX)
    flat = lambda x, y, z, a, back=1: BOX @ T(x, y, floor + z) @ Rz(a) @ Rx(-pi / 2 * back)      # lying; back = -1: on its face
    Y.hat_puppet(b, "child.hat_puppet", flat(0.150, -0.035, 0.008, -pi / 2 + 0.05, -1), SCREEN @ T(0.03, 0.040, lift + 0.010) @ Rx(0.07) @ Rz(pi), on(0.335, -0.150, TABLE_H + 0.034) @ Rz(-0.30) @ Rx(-0.03)); Y.puppet(b, "child.puppet_scholar", flat(-0.140, 0.045, 0.0165, -pi / 2 - 0.05), "scholar", low=-0.02, on="child.puppet_box"); Y.puppet(b, "child.puppet_clown", flat(0.150, -0.050, 0.026, pi / 2 + 0.10), "clown", low=-0.02, on="child.puppet_box")
    Y.rack(b, "child.puppet_rack", on(-0.335, 0.178), ("general", "lady", "(boy)", "old")); [Y.straw_cushion(b, f"child.cushion{i + 1}", T(x, y) @ Rz(a), worn=w) for i, (x, y, a, w) in enumerate(CUSHIONS)]; Y.cloth_tiger(b, "child.cloth_tiger", T(*CUSHIONS[0][:2], 0.0530) @ Rz(pi - 0.12), on="child.cushion1"); Y.rabbit_lantern(b, "child.rabbit_lantern", RABBIT)
    # by the back door
    b.part("child.hands", name=["two hands drawn on the wall", "墙上描的两只手"], can=["read"], sound="stone"); Y.drape(b, NORTH(12.475, 0.135), "hands", 0.27, "child_chalk"); b.part(); Y.kite(b, "child.kite", KITE, h=0.68, lean=0.25, covers="child.hands"); b.part("child.new_year_print", name=["New Year print", "年画"], can=["read"], sound="paper"); Y.drape(b, T(9.4, 3.80, 1.22) @ Rz(pi / 2), "print", 0.47, "child_marks", 0.004); b.part(); F.wardrobe(b, "child.wardrobe", WARDROBE, wood="bed_wood", panel="panel_warm", clothes=("quilt_blue", "patch_rose", "linen", "quilt_green"), seed=6); b.build(coll)
    for o in coll.all_objects:                                      # chalk, charcoal and the print on the wall throw no shadow, on the phone neither
        if o.type == "MESH" and any(m and m.name in ("child_marks", "child_chalk") for m in o.data.materials): o.visible_shadow = False

CAMERAS = dict(front=((10.6, 0.95, 1.6), (12.6, 5.4, 0.95), 17), back=((13.4, 6.4, 1.6), (11.0, 1.4, 0.9), 17), side=((9.7, 5.8, 1.6), (13.9, 2.6, 0.8), 17), horse=((11.6, 2.5, 1.35), (13.0, 3.55, 0.45), 28), drawings=((12.95, 4.3, 1.35), (14.5, 3.1, 1.2), 22), theatre=((11.0, 5.2, 1.35), (11.15, 6.4, 0.68), 26), bed=((11.6, 2.9, 1.5), (9.9, 4.1, 0.55), 22))

if __name__ == "__main__": build.main(sys.argv[1:], furnish, "child_room", CAMERAS, HERE)
