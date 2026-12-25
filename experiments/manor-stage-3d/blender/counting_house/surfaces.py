"""Shaders for the Counting House: the Ancestral Hall's families (ancestral_hall/surfaces.py) in plainer, more worn colours, plus paper, ink and coin.
make_all(art, age) paints everything; age 1 is the empty house of tonight, age 0.25 the same room on the night of the murder."""
from ancestral_hall import surfaces as HS
from ancestral_hall.surfaces import (Nodes, cloth, cobweb, door_paper, floor_brick, glaze, lacquer, lantern_paper, leaf, metal, painted, picture, plaster, sheet_paper,
                                     simple, stone, translucent, wood)
from opera_stage.materials import clay


def floor_boards(name="floor_board", dust=0.45):
    """Wide pine boards behind the counter: grey with dust along the walls, bare and dark where the clerks walked for years."""
    n = Nodes(name); r = n.rnd(); W = n.world(); s = n.sep(W); fibre = n.noise(n.pc(150, 150, 3.5), 1.0, 3.0, 0.65); warp = n.noise(n.pc(3, 3, 0.35), 1.0, 2.0); base = n.noise(n.pc(8, 8, 0.4), 1.0, 2.0, 0.5)
    rings = n.math("PINGPONG", n.add(n.mul(base, 22.0), n.mul(warp, 6.0)), 1.0); c = n.mix("#2a1a10", "#6b4a31", n.rng(n.add(n.mul(rings, 0.45), n.mul(fibre, 0.65)), 0.18, 0.86)); c = n.value(c, n.rng(r, 0, 1, 0.70, 1.20, False), n.rng(n.math("FRACT", n.mul(r, 7.3)), 0, 1, 0.75, 1.05, False))
    big = n.noise(W, 0.7, 5.0, 0.6); worn = n.rng(big, 0.38, 0.62); c = n.value(c, n.rng(worn, 0, 1, 1.0, 0.72, False)); d = n.mul(n.mul(n.rng(n.noise(W, 2.6, 6.0, 0.66), 0.36, 0.70), n.rng(worn, 0, 1, 1.0, 0.25, False)), dust); c = n.mix(c, "#7d7466", d); c = n.mix(c, "#8b6c4e", n.mul(n.mul(n.edge(), n.rng(fibre, 0.4, 0.6)), 0.35))
    ink = n.mul(n.rng(n.noise(W, 3.1, 4.0, 0.6), 0.70, 0.72), 0.75); c = n.mix(c, "#0f0d0d", ink)                                          # old ink stains
    return n.finish(n.principled(color=c, rough=n.add(n.add(0.42, n.mul(fibre, 0.2)), n.mul(d, 0.35)), normal=n.bump(n.add(n.mul(fibre, 0.7), n.mul(rings, 0.4)), 0.0010)))

def page_edge(name="page_edge"):
    """The side of a paper block: hundreds of thin leaves, thumbed grey."""
    n = Nodes(name); s = n.sep(n.pc()); r = n.rnd(); a = n.noise(n.pc(5), 1.0, 4.0); lines = n.noise(n.comb(n.mul(s[0], 3.0), n.mul(s[1], 3.0), n.mul(s[2], 900.0)), 1.0, 2.0); c = n.mix("#8f7f5d", "#d6c9a4", n.rng(n.add(n.mul(lines, 0.6), n.mul(a, 0.4)), 0.30, 0.66)); c = n.value(c, n.rng(r, 0, 1, 0.72, 1.08, False))
    return n.finish(n.principled(color=c, rough=0.9, normal=n.bump(lines, 0.0006)))

def earth(name, a, b, straw=0.0, bump=0.004, grit=26.0):
    """Mud plaster, lime mortar, raw brick and dust: dry, uneven, no shine. straw: chopped straw showing on the surface."""
    n = Nodes(name); P = n.pc(); r = n.rnd(); big = n.noise(P, 5.0, 4.0, 0.6); fine = n.noise(P, grit * 4, 4.0, 0.7); c = n.value(n.mix(a, b, n.rng(n.add(n.mul(big, 0.6), n.mul(fine, 0.4)), 0.32, 0.66)), n.rng(r, 0, 1, 0.80, 1.16, False)); h = n.add(n.mul(fine, 0.7), n.mul(big, 0.8))
    if straw: s = n.rng(n.noise(n.comb(n.mul(n.sep(P)[0], 34.0), n.mul(n.sep(P)[1], 34.0), n.mul(n.sep(P)[2], 240.0)), 1.0, 1.0, 0.3, 1.6), 0.64, 0.70); c = n.mix(c, "#c0a66e", n.mul(s, straw)); h = n.add(h, n.mul(s, 0.35))
    return n.finish(n.principled(color=c, rough=0.95, normal=n.bump(h, bump)))

def dust(name="dust"):
    """Dust gathered along the walls; it thins out to nothing at UV v = 1."""
    n = Nodes(name); W = n.world(); f = n.noise(W, 60.0, 5.0, 0.7); v = n.sep(n.uv())[1]; c = n.mix("#4e463a", "#8b8170", n.rng(f, 0.3, 0.7)); a = n.rng(n.add(n.math("SUBTRACT", 1.0, v), n.mul(n.math("SUBTRACT", f, 0.5), 0.9)), 0.12, 0.62); return n.finish(n.principled(color=c, rough=1.0, normal=n.bump(f, 0.003), alpha=a))

def coin_stack(name="coin_stack"):
    """Coins seen from the side, threaded together: a worn rim every three millimetres, dirt between them."""
    n = Nodes(name); z = n.sep(n.pc())[2]; k = n.math("PINGPONG", z, 0.0015); rim = n.rng(k, 0.0002, 0.0009); t = n.noise(n.pc(9, 9, 330), 1.0, 1.0); c = n.mix("#1f1710", n.mix("#5b3d22", "#a87b45", n.rng(t, 0.3, 0.7)), rim); return n.finish(n.principled(color=c, metal=n.mul(rim, 0.8), rough=0.46, normal=n.bump(rim, 0.0010)))

def scratched(name, path, light="#5d412c", dark="#241409"):
    """Boards cut with tally marks: the fresh wood shows pale in every scratch."""
    n = Nodes(name); fibre = n.noise(n.pc(150, 150, 4), 1.0, 3.0, 0.65); big = n.noise(n.pc(2.4), 1.0, 4.0); c = n.mix(dark, light, n.rng(n.add(n.mul(fibre, 0.7), n.mul(big, 0.3)), 0.25, 0.75)); _, k = n.image(path, n.uv(), ext="EXTEND", interp="Cubic")
    c = n.mix(c, "#c9a77c", n.mul(k, 0.9)); return n.finish(n.principled(color=c, rough=0.66, normal=n.bump(n.math("SUBTRACT", n.mul(fibre, 0.25), k), 0.0022)))

def cut_paper(name, path, rough=0.85):
    """Atlas picture without gilding (labels, tags, pages)."""
    n = Nodes(name); c, _ = n.image(path, n.uv(), ext="EXTEND", interp="Cubic"); f = n.noise(n.pc(260), 1.0, 2.0); return n.finish(n.principled(color=c, rough=rough, normal=n.bump(f, 0.0004)))

def oil_paper(name, art):
    """Oiled lantern paper, the ribs showing through."""
    n = Nodes(name); u = n.uv(); c, _ = n.image(art, u); rib = n.math("ABSOLUTE", n.math("SINE", n.mul(n.sep(u)[1], 15 * 3.14159265))); c = n.value(c, n.rng(rib, 0.0, 0.30, 0.74, 1.0)); f = n.noise(n.pc(60), 1.0, 3.0)
    return n.finish(translucent(n, n.principled(color=c, rough=0.6, normal=n.bump(f, 0.0008)), n.value(c, 0.95), 0.50))


def make_all(art, age=1.0):
    d = lambda v: v * age                                           # dust and wear fade with age
    lacquer("post", "#2a1410", "#120a08", "#6a4a30", 0.34, 0.40, d(0.5), 0.9); lacquer("frame", "#33170f", "#160a07", "#5e3d26", 0.40, 0.25, d(0.6), 0.9); lacquer("lacquer_black", "#16110f", "#0a0808", "#40220f", 0.28, 0.5, d(0.4)); lacquer("red_old", "#6e1710", "#3f0c08", "#3a2012", 0.38, 0.30, d(0.6), 0.9); lacquer("lacquer_dark", "#3a130d", "#1a0a07", "#5a3a22", 0.36, 0.3, d(0.5)); lacquer("counter_front", "#3b2016", "#1a0d08", "#7a5636", 0.36, 0.35, d(0.55), 1.0)
    wood("timber", "#5d3d27", "#22140b", 0.56, dust=d(0.55), bump=0.0009, wear_amt=0.35); wood("rafter", "#4e3524", "#1d120b", 0.66, dust=0.2, bump=0.0009, tone=0.45); wood("door_wood", "#573320", "#22110a", 0.46, coat=0.10, dust=d(0.35), wear="#8f6642", wear_amt=0.7); wood("plank", "#6a4b34", "#2b1a10", 0.60, dust=d(0.35), bump=0.0012, tone=0.4, wear="#8b6c4e"); wood("ceiling_board", "#4f3827", "#1f130c", 0.70, dust=0.1, bump=0.0010, tone=0.45)
    wood("counter_top", "#7a5232", "#33190d", 0.30, fig=6.0, coat=0.25, dust=d(0.30), tone=0.15, wear="#b08656", wear_amt=1.0); wood("desk_wood", "#4b2114", "#190906", 0.32, fig=12.0, coat=0.30, dust=d(0.45), wear="#8a5030", tone=0.12); wood("table_wood", "#6b4529", "#2b170c", 0.44, fig=8.0, coat=0.08, dust=d(0.40), wear="#9c7348", tone=0.18); wood("shelf_wood", "#4d3120", "#1c100a", 0.56, dust=d(0.5), tone=0.2); wood("rosewood", "#4b2114", "#190906", 0.32, fig=12.0, coat=0.3, dust=d(0.4), wear="#8a5030", tone=0.12); wood("elm", "#6b4428", "#3a2212", 0.42, dust=d(0.4)); wood("boxwood", "#a87a44", "#6b4420", 0.36, coat=0.2, tone=0.12, wear="#d0a870"); wood("bead_wood", "#4a2415", "#1c0c07", 0.26, coat=0.45, tone=0.1, wear="#8a5030")
    wood("lime", "#8d877b", "#6b655a", 0.9, tone=0.1, bump=0.0004); floor_brick(); floor_boards(dust=d(0.5)); plaster(); stone("bluestone", "#6f797b", "#3b4447", rough=0.52, moss=0.12, polish=0.16); stone("granite", "#8e8f8a", "#4f5251", moss=0.45); stone("paver", "#7d8184", "#42474b", wet=0.9, moss=0.45, stain=0.35, rough=0.64); clay(); simple("soil", "#2a2017", 0.95)
    n = Nodes("roof_brick"); P = n.pc(); r = n.rnd(); a = n.noise(P, 22.0, 4.0, 0.6); c = n.mix("#3c4146", "#747a7d", n.rng(a, 0.3, 0.7)); n.finish(n.principled(color=n.value(c, n.rng(r, 0, 1, 0.6, 1.3, False)), rough=0.92, normal=n.bump(a, 0.003)))
    earth("mud_plaster", "#57493a", "#857560", 0.55); earth("wall_brick", "#4a4d4c", "#7c7c78", 0.0, 0.003); earth("wall_mortar", "#7a7264", "#a59b86", 0.0, 0.005); earth("crumbs", "#8d8674", "#c9c3b2", 0.0, 0.002); dust(); coin_stack()
    metal("iron", "#3a3634", "#5a2f1a", 0.50, 0.70); metal("worn_iron", "#8a8580", "#4a3022", 0.32, 0.45); metal("black_iron", "#2b2a2b", "#4a2a1a", 0.38, 0.45); metal("brass", "#a87f3e", "#46351c", 0.36, 0.7); metal("bronze", "#8a6636", "#2f3a2c", 0.42, 0.7); metal("copper", "#8f5e34", "#33291d", 0.44, 0.8); metal("silver", "#c9c8c2", "#55524c", 0.30, 0.6); metal("gold", "#c8923e", "#4a2f12", 0.34, 0.7); HS.gilt("gilt", dust=d(0.5)); HS.carved_wood("carved", "#6b442a", "#1c0e07", d(0.5)); HS.carved_wood("carved_dark", "#54301d", "#140906", d(0.5))
    door_paper(); sheet_paper("fresh_paper", "#e2d8bf", "#bfae88", 0.55, 0.15); cobweb(); page_edge(); sheet_paper("loose_paper", "#d8c9a4", "#a08e66", 0.20); cloth("book_cover", "#23344f", "#141e30", 0.80, 0.25); cloth("book_red", "#7a1a14", "#3d0906", 0.80, 0.25); cloth("gown", "#272d39", "#12161f", 0.78, 0.35, trans=0.05); cloth("gown_lining", "#8b8776", "#5f5b4d", 0.8, 0.2); cloth("cap", "#17151a", "#0a090c", 0.7, 0.5); cloth("cap_red", "#8f1a14", "#4a0906", 0.6, 0.5); simple("shoe_sole", "#cfc8b4", 0.85); cloth("shoe", "#17161a", "#0a0a0c", 0.8, 0.4); cloth("rope", "#8a7048", "#4d3b22", 0.85, 0.2); cloth("cushion", "#4a2a2a", "#241213", 0.85, 0.4)
    painted("motto", art["motto"], 0.28, 0.45, dirt=0.3 * age, leaf=0.45); painted("sign", art["sign"], 0.28, 0.45, dirt=0.3 * age, leaf=0.45); [painted(k, art[k], 0.28, 0.45, dirt=0.3 * age, leaf=0.45) for k in ("couplet_l", "couplet_r")]; painted("warning", art["warning"], 0.4, 0.2, False, dirt=0.4 * age); painted("numbers", art["numbers"], 0.5, 0.05, False, dirt=0.2); painted("tally_face", art["boards"], 0.32, 0.30, False, dirt=0.15)
    [cut_paper(k, art[k]) for k in ("labels", "name_tags", "page_blank", "page_head", "page_0", "page_1", "page_2")]; oil_paper("house_lantern", art["lantern"]); scratched("scratched_boards", art["scratches"])
    glaze("celadon", "#a9bfa6", "#7f9d86"); glaze("bluewhite", "#e8eae6", "#ccd4d2", art["porcelain"]); glaze("cream", "#ddd3bc", "#b9ab8c"); glaze("vat", "#4a3220", "#22140b", rough=0.22); simple("wax", "#e6dcc4", 0.42, sss=0.5, sss_r=(0.02, 0.011, 0.006), sss_s=1.0); simple("wax_red", "#8c1410", 0.40, sss=0.4, sss_r=(0.02, 0.004, 0.003), sss_s=1.0); simple("wick", "#1a1512", 0.9); simple("flame", "#ffb050", 0.5, emit="#ffa040", emit_str=42.0); simple("oil", "#6a4210", 0.08); simple("tea", "#5a2c0c", 0.05); simple("ink", "#0b0b0d", 0.12); simple("ink_stone", "#24262a", 0.42); simple("hair", "#141112", 0.6); simple("bamboo_split", "#a5895a", 0.55); simple("straw_line", "#5e4a28", 0.8); simple("black_water", "#04070a", 0.03); simple("seal_paste", "#a5180f", 0.35); simple("seal_stone", "#8a6a4a", 0.25, sss=0.2, sss_r=(0.02, 0.012, 0.008), sss_s=0.5); simple("ash", "#8b8780", 0.97); simple("char", "#151312", 0.95)
    leaf("bamboo_leaf", "#6f9a44", "#33602c", 0.42, 0.38, "#b09a55"); wood("bamboo", "#7d9a4a", "#55742f", 0.34, fig=4.0, coat=0.25, tone=0.18, wear="#c8c08a", bump=0.0003); leaf("dry_leaf", "#7a5a30", "#4a3218", 0.7, 0.2)
    for k in ("bark_pine", "bark_willow", "silk_gold", "timber_red", "paint_green"): simple(k, "#4a3a28")                          # shared templates of the Opera Stage ask for these
    for k in ("pine_needle", "willow_leaf", "broad_leaf", "maple_leaf", "grass", "lotus", "petal"): leaf(k, "#54762e", "#1f3a18")
