"""Where every painted picture of the hall lies on the shared picture sheets: material -> (sheet, left, top, width, height) in parts of the sheet, measured from the top left.
A picture that goes all the way round (lantern, porcelain, a paper head) takes the full width, so that its ends meet. The carvings have sheets of their own, see ../carvings.py."""
P = 1 / 128                                                          # a rim, or small versions of the sheet would mix neighbours
ROUND = {"mourning_lantern", "bluewhite", "head_boy", "head_girl"}
_PLACES = {
    "hall_round": dict(mourning_lantern=(0, 0, 1, .5), bluewhite=(0, .5, 1, .5)),
    "hall_heads": dict(head_boy=(0, 0, 1, .5), head_girl=(0, .5, 1, .5)),
    "hall_robes": dict(robe_boy=(0, 0, 1, .5), robe_girl=(0, .5, 1, .5)),
    "hall_silk_a": dict(portrait_a=(0, 0, .5, 1), portrait_b=(.5, 0, .5, 1)),
    "hall_silk_b": dict(portrait_c=(0, 0, .5, 1), couplet_l=(.5, 0, .125, 1), couplet_r=(.625, 0, .125, 1), soul_boy=(.75, 0, .125, 1), soul_girl=(.875, 0, .125, 1)),
    "hall_boards": dict(motto=(0, 0, 1, .315), altar_table_top=(0, .315, 1, .155), offering_table_top=(0, .47, .58, .53), register_table_top=(.58, .47, .42, .235), ledger=(.58, .705, .42, .295)),
    "hall_cloth": dict(altar_cloth=(0, 0, 1, .41), founder=(0, .41, .165, .59), spirit_money=(.165, .41, .30, .30), cobweb=(.47, .41, .53, .59)),
    "hall_tablets": dict(tablet_face=(0, 0, 1, 1), tablet_blank=(0, 0, 1, 1)),
}
def _in(k, s, x, y, w, h):
    p = 0 if s == "hall_tablets" else P; q = 0 if k in ROUND else p; return s, x + q, y + p, w - 2 * q, h - 2 * p
ATLAS = {k: _in(k, s, *r) for s, places in _PLACES.items() for k, r in places.items()}
SHEETS = list(_PLACES)
FILES = dict(bluewhite="porcelain", couplet_l="hall_couplet_l", couplet_r="hall_couplet_r", tablet_face="tablets", tablet_blank="tablets", head_boy="paper_head_boy", head_girl="paper_head_girl", robe_boy="paper_robe_boy", robe_girl="paper_robe_girl",
             soul_boy="paper_soul_boy", soul_girl="paper_soul_girl", portrait_a="portrait_a_silk", portrait_b="portrait_b_silk", portrait_c="portrait_c_silk")      # where the file has another name than the material
CARVED = {"carved_gilt1": "gilt", "carved_gilt2": "gilt", "carved_wood": "wood"}
