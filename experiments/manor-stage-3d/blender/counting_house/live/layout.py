"""Where every painted picture of the room lies in the shared picture textures: material -> (texture, x, y, width, height), measured from the top left in parts of the whole.
A picture that goes all the way round (lantern paper, porcelain) takes the full width, so that its ends meet."""
P = 1 / 128                                                          # a margin, or small versions of the texture would mix neighbours
def _rows(name, *rows):
    out, y = {}, 0.0
    for k, h in rows: out[k] = (name, 0.0 if k in ROUND else P, y + P, 1.0 if k in ROUND else 1 - 2 * P, h - 2 * P); y += h
    assert y <= 1.0001, name; return out
def _columns(name, *columns):
    out, x = {}, 0.0
    for k, w in columns: out[k] = (name, x + P, P, w - 2 * P, 1 - 2 * P); x += w
    assert x <= 1.0001, name; return out

ROUND = {"house_lantern", "bluewhite"}
ATLAS = {**_rows("ch_round", ("house_lantern", 0.5), ("bluewhite", 0.5)), **_rows("ch_pages_a", ("page_0", 0.5), ("page_1", 0.5)), **_rows("ch_pages_b", ("page_2", 0.5), ("page_head", 0.5)),
         **_rows("ch_signs", ("motto", 0.27), ("sign", 0.32), ("tally_face", 0.41)), **_rows("ch_small", ("page_blank", 0.25), ("labels", 0.40), ("numbers", 0.20), ("name_tags", 0.15)),
         **_columns("ch_tall", ("scratched_boards", 0.44), ("couplet_l", 0.19), ("couplet_r", 0.19), ("warning", 0.18)), **_rows("ch_web", ("cobweb", 1.0))}
FILES = dict(house_lantern="house_lantern", bluewhite="porcelain", sign="sign", tally_face="tally_boards", scratched_boards="scratches")       # where the file has another name than the material
TEXTURES = sorted({v[0] for v in ATLAS.values()})
