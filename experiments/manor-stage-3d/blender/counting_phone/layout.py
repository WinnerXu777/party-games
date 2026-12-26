"""Where every painted picture of the room lies on its two sheets: material -> (sheet, left, top, width, height), measured from the top left in parts of the whole.
The full version (../counting_house/live/layout.py) spreads the same pictures over seven textures of 2048 pixels; a phone gets two of 1024. A picture that goes all the way round takes the full width."""
P = 1 / 256                                                       # a margin, or small versions of the texture would mix neighbours
_ = lambda sheet, x, y, w, h: (sheet, x + (P if w < 1 else 0), y + P, w - (2 * P if w < 1 else 0), h - 2 * P)
A, B = "counting_papers", "counting_signs"
ATLAS = {"page_0": _(A, 0, 0, .5, .31), "page_1": _(A, .5, 0, .5, .31), "page_2": _(A, 0, .31, .5, .31), "page_head": _(A, .5, .31, .5, .31), "labels": _(A, 0, .62, .6, .38), "numbers": _(A, .6, .62, .4, .14), "name_tags": _(A, .6, .76, .4, .12), "page_blank": _(A, .6, .88, .4, .12),
         "house_lantern": _(B, 0, 0, 1, .19), "motto": _(B, 0, .19, .62, .15), "sign": _(B, .62, .19, .38, .15), "couplet_l": _(B, 0, .34, .11, .66), "couplet_r": _(B, .11, .34, .11, .66), "warning": _(B, .22, .34, .13, .66), "scratched_boards": _(B, .35, .34, .25, .66), "tally_face": _(B, .60, .34, .40, .22), "cobweb": _(B, .60, .56, .40, .44)}
FILES = dict(sign="sign", tally_face="tally_boards", scratched_boards="scratches")       # where the picture has another name than the material
GOLD = {"motto", "sign", "couplet_l", "couplet_r", "tally_face", "cobweb"}               # the fourth channel: gold leaf, or thread in the cobweb
