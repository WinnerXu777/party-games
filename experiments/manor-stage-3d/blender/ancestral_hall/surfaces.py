"""Shaders for the Ancestral Hall. Built from the Opera Stage families (opera_stage/materials.py), older, drier and dustier."""
from opera_stage import kit
from opera_stage.materials import Nodes, cloth, glaze, lacquer, leaf, metal, painted, plaster, simple, stone, wood, bark, paper as lit_paper  # noqa: F401


def floor_brick(name="floor_brick"):
    """Square clay floor tiles (方砖), oiled and polished by feet down the middle, dusty towards the walls, damp in patches."""
    n = Nodes(name); r = n.rnd(); P = n.pc(); W = n.world(); s = n.sep(W)
    big = n.noise(W, 0.55, 5.0, 0.6); mid = n.noise(P, 7.0, 5.0, 0.62); fine = n.noise(P, 85.0, 3.0, 0.6); pit = n.rng(n.noise(P, 150.0, 2.0, 0.6), 0.64, 0.72)
    c = n.mix("#2f3334", "#5b5f5e", n.rng(n.add(n.mul(mid, 0.6), n.mul(fine, 0.4)), 0.30, 0.70)); c = n.value(c, n.rng(r, 0, 1, 0.72, 1.24, False), n.rng(n.math("FRACT", n.mul(r, 5.7)), 0, 1, 0.7, 1.5, False), n.rng(n.math("FRACT", n.mul(r, 9.3)), 0, 1, 0.47, 0.53, False))
    c = n.mix(c, "#17181a", n.mul(pit, 0.7)); walk = n.rng(n.math("ABSOLUTE", s[0]), 2.6, 0.7); worn = n.mul(walk, n.rng(big, 0.30, 0.60)); damp = n.rng(n.noise(W, 0.8, 5.0, 0.62), 0.53, 0.66)
    c = n.value(c, n.rng(damp, 0, 1, 1.0, 0.55, False)); dust = n.mul(n.mul(n.rng(n.noise(W, 2.4, 6.0, 0.66), 0.38, 0.70), n.rng(walk, 0, 1, 0.75, 0.18, False)), n.rng(damp, 0, 1, 1.0, 0.1, False)); c = n.mix(c, "#7d7466", n.mul(dust, 0.60))
    c = n.mix(c, "#6d6a64", n.mul(n.mul(n.edge(), n.rng(mid, 0.45, 0.62)), 0.5)); rg = n.add(n.math("SUBTRACT", n.add(0.46, n.mul(fine, 0.16)), n.mul(worn, 0.24)), n.mul(dust, 0.35)); rg = n.lerp(rg, 0.17, n.mul(damp, 0.75))
    return n.finish(n.principled(color=c, rough=rg, normal=n.bump(n.math("SUBTRACT", n.add(n.mul(mid, 0.8), n.mul(fine, 0.22)), n.mul(pit, 0.5)), 0.0022)))


def gilt(name="gilt", under="#4a0d08", gold="#c8923e", dull=0.55, dust=0.5):
    """Gold leaf over red lacquer on carving: bright on the high points, worn to lacquer on the edges, soot in the hollows.
    The carving's own height arrives in the 'edge' attribute (0 = ground, 1 = highest)."""
    n = Nodes(name); h = n.edge(); P = n.pc(); a = n.noise(P, 16.0, 4.0, 0.65); b = n.noise(P, 130.0, 3.0, 0.6); lost = n.rng(n.add(n.mul(a, 0.75), n.mul(b, 0.25)), 0.50, 0.64); low = n.rng(h, 0.42, 0.10)
    c = n.mix(gold, "#8a5a20", n.mul(n.rng(a, 0.3, 0.6), dull)); bare = n.math("MAXIMUM", n.mul(lost, 0.85), n.mul(low, 0.8)); c = n.mix(c, under, bare); c = n.mix(c, "#120b08", n.mul(low, 0.75)); d = n.mul(n.mul(n.rng(n.up(), 0.35, 0.95), n.rng(n.noise(n.world(), 9.0, 4.0), 0.30, 0.65)), dust); c = n.mix(c, "#80745f", d)
    return n.finish(n.principled(color=c, metal=n.math("SUBTRACT", 0.92, n.add(n.mul(bare, 0.85), n.mul(d, 0.9)), clamp=True), rough=n.add(n.add(0.30, n.mul(b, 0.18)), n.add(n.mul(bare, 0.2), n.mul(d, 0.4))), normal=n.bump(b, 0.0005)))


def carved_wood(name, light, dark, dust=0.5):
    """Unpainted carving: dark hollows, handled highlights, dust on every ledge."""
    n = Nodes(name); h = n.edge(); P = n.pc(); a = n.noise(n.pc(60, 60, 5), 1.0, 3.0, 0.6); b = n.noise(P, 6.0, 4.0); c = n.mix(dark, light, n.mul(n.rng(h, 0.02, 0.75), n.rng(a, 0.2, 0.8, 0.55, 1.0))); c = n.value(c, n.rng(b, 0.3, 0.7, 0.75, 1.15))
    d = n.mul(n.mul(n.rng(n.up(), 0.30, 0.95), n.rng(n.noise(n.world(), 9.0, 4.0), 0.30, 0.65)), dust); c = n.mix(c, "#80745f", d); return n.finish(n.principled(color=c, rough=n.add(n.add(0.36, n.mul(a, 0.2)), n.mul(d, 0.4)), normal=n.bump(a, 0.0005)))


def translucent(n, sh, c, k):
    t = n.new("ShaderNodeBsdfTranslucent"); n.put(t.inputs[0], c); m = n.new("ShaderNodeMixShader"); m.inputs[0].default_value = k; n.link(sh, m.inputs[1]); n.link(t.outputs[0], m.inputs[2]); return m.outputs[0]

def door_paper(name="door_paper"):
    """Mulberry paper on the door lattice: yellowed, water-stained, with torn holes that let real light through."""
    n = Nodes(name); P = n.pc(); r = n.rnd(); a = n.noise(P, 3.0, 5.0, 0.62); f = n.noise(P, 55.0, 4.0, 0.66); c = n.mix("#8d7a58", "#d9ceb2", n.rng(n.add(n.mul(a, 0.7), n.mul(f, 0.3)), 0.30, 0.62)); st = n.noise(P, 1.9, 6.0, 0.6); ring = n.rng(n.math("ABSOLUTE", n.math("SUBTRACT", st, 0.52)), 0.0, 0.022, 1.0, 0.0); c = n.mix(c, "#5b4426", n.mul(ring, 0.55))
    sh = translucent(n, n.principled(color=c, rough=0.85, normal=n.bump(n.add(f, n.mul(a, 0.5)), 0.0016)), n.value(c, 1.05), 0.58)
    tear = n.math("GREATER_THAN", n.add(n.noise(P, 2.3, 3.0, 0.5), n.mul(n.noise(P, 21.0, 3.0, 0.6), 0.10)), 0.735); t = n.new("ShaderNodeBsdfTransparent"); m = n.new("ShaderNodeMixShader"); n.link(tear, m.inputs[0]); n.link(sh, m.inputs[1]); n.link(t.outputs[0], m.inputs[2]); return n.finish(m.outputs[0])

def silk(name="white_silk", col="#d8d2c4", deep="#a79f8c", k=0.30, stain=0.6):
    """Thin mourning silk, grey with age towards the hem."""
    n = Nodes(name); P = n.pc(); a = n.noise(P, 1.7, 5.0, 0.6); f = n.noise(P, 700.0, 1.0); c = n.mix(deep, col, n.rng(a, 0.30, 0.66)); run = n.rng(n.noise(n.pc(9, 9, 0.7), 1.0, 5.0, 0.6), 0.55, 0.80); c = n.mix(c, "#6a5b42", n.mul(run, stain * 0.6))
    return n.finish(translucent(n, n.principled(color=c, rough=0.62, sheen=0.35, sheen_rough=0.4, normal=n.bump(f, 0.0003)), c, k))

def lantern_paper(name, art):
    """Unlit white lantern gores; the ribs show faintly when a flame burns inside."""
    n = Nodes(name); u = n.uv(); c, _ = n.image(art, u); rib = n.math("ABSOLUTE", n.math("SINE", n.mul(n.sep(u)[0], 20 * 3.14159265))); c = n.value(c, n.rng(rib, 0.0, 0.30, 0.72, 1.0)); f = n.noise(n.pc(60), 1.0, 3.0)
    return n.finish(translucent(n, n.principled(color=c, rough=0.8, normal=n.bump(f, 0.0008)), n.value(c, 0.95), 0.50))

def picture(name, path, rough=0.8, bump=0.0006, weave=900.0):
    n = Nodes(name); c, g = n.image(path, n.uv(), ext="EXTEND", interp="Cubic"); f = n.noise(n.pc(weave), 1.0, 1.0); return n.finish(n.principled(color=n.mix(c, "#c58f3c", n.mul(g, 0.35)), metal=n.mul(g, 0.5), rough=n.lerp(rough, 0.40, g), normal=n.bump(f, bump * 0.3)))

def sheet_paper(name, col, dark, k=0.18, crease=0.5):
    """Coloured craft paper with creases (paper attendants, joss paper folds)."""
    n = Nodes(name); P = n.pc(); a = n.noise(P, 6.0, 5.0, 0.6); v = n.voronoi(n.vmath("ADD", P, n.vmath("MULTIPLY", n.noise(P, 7.0, 2.0, out="Color"), (0.08, 0.08, 0.08))), 11.0, "DISTANCE_TO_EDGE"); cr = n.rng(v, 0.0, 0.035, 1.0, 0.0); c = n.mix(dark, col, n.rng(a, 0.28, 0.62)); c = n.mix(c, n.value(c, 1.35, 0.8), n.mul(cr, 0.35 * crease))
    return n.finish(translucent(n, n.principled(color=c, rough=0.66, normal=n.bump(n.add(n.mul(cr, 0.6), n.noise(P, 90.0, 3.0)), 0.0016 * crease)), c, k))

def cobweb(name="cobweb"):
    """Dusty web: a see-through sheet of fine threads."""
    n = Nodes(name); u = n.uv(); s = n.sep(u); w = n.noise(n.pc(4), 1.0, 2.0); ra = n.rng(n.math("ABSOLUTE", n.math("SINE", n.mul(s[0], 26.0))), 0.0, 0.05, 1.0, 0.0); ci = n.rng(n.math("ABSOLUTE", n.math("SINE", n.add(n.mul(s[1], 60.0), n.mul(w, 9.0)))), 0.0, 0.10, 1.0, 0.0); d = n.rng(n.noise(n.pc(14), 1.0, 4.0), 0.50, 0.75, 0.0, 0.16)
    al = n.math("MINIMUM", n.add(n.math("MAXIMUM", n.mul(ra, 0.55), n.mul(ci, 0.35)), d), 1.0); return n.finish(n.principled(color="#a39b8c", rough=0.9, alpha=al))

def bronze(name="censer_bronze"):
    """Old cast bronze: brown-black patina, verdigris in the hollows, warm metal where hands touch."""
    n = Nodes(name); P = n.pc(); h = n.edge(); a = n.noise(P, 9.0, 5.0, 0.65); b = n.noise(P, 70.0, 3.0); c = n.mix("#7d5426", "#2f2014", n.rng(a, 0.36, 0.62)); g = n.mul(n.rng(n.add(n.mul(a, 0.7), n.mul(b, 0.3)), 0.54, 0.64), 0.55); c = n.mix(c, "#3f6a58", g); c = n.mix(c, "#c08a45", n.mul(h, 0.65)); d = n.mul(n.rng(n.up(), 0.5, 0.95), n.rng(b, 0.35, 0.6)); c = n.mix(c, "#80745f", n.mul(d, 0.30))
    return n.finish(n.principled(color=c, metal=n.math("SUBTRACT", 0.95, n.add(n.mul(g, 0.8), n.mul(d, 0.3)), clamp=True), rough=n.add(n.add(0.30, n.mul(b, 0.16)), n.mul(g, 0.35)), normal=n.bump(n.add(a, n.mul(b, 0.3)), 0.0012)))


def make_all(art):
    lacquer("post", "#2a1410", "#120a08", "#6a4a30", 0.32, 0.45, 0.45, 0.9); lacquer("frame", "#3a1610", "#190a07", "#5e3d26", 0.38, 0.30, 0.55, 0.9); lacquer("red_old", "#6e1710", "#3f0c08", "#3a2012", 0.36, 0.35, 0.55, 0.9); lacquer("coffin", "#2c1510", "#150a08", "#3a1d12", 0.18, 0.90, 0.30, 0.35); lacquer("coffin_red", "#6a120b", "#3d0906", "#2a120b", 0.28, 0.60, 0.40, 0.5); lacquer("tablet_body", "#4a140d", "#230a07", "#2f1a10", 0.30, 0.45, 0.45, 0.8); lacquer("lacquer_black", "#16110f", "#0a0808", "#40220f", 0.26, 0.6, 0.35)
    wood("timber", "#5d3d27", "#22140b", 0.56, dust=0.55, bump=0.0009, wear_amt=0.35); wood("rafter", "#4e3524", "#1d120b", 0.66, dust=0.2, bump=0.0009, tone=0.45); wood("door_wood", "#573320", "#22110a", 0.46, coat=0.10, dust=0.35, wear="#8f6642", wear_amt=0.7); wood("altar_wood", "#4b2114", "#190906", 0.30, fig=12.0, coat=0.35, dust=0.45, wear="#8a5030", tone=0.12); wood("plank", "#6a4b34", "#2b1a10", 0.60, dust=0.35, bump=0.0012, tone=0.4, wear="#8b6c4e"); wood("incense_stick", "#7a1f16", "#4a100b", 0.7, tone=0.2)
    floor_brick(); plaster(); stone("bluestone", "#6f797b", "#3b4447", rough=0.52, moss=0.12, polish=0.16); stone("granite", "#8e8f8a", "#4f5251", moss=0.45); stone("paver", "#7d8184", "#42474b", wet=0.9, moss=0.45, stain=0.35, rough=0.64); simple("roof_brick_dark", "#33363a", 0.9); wood("lime", "#8d877b", "#6b655a", 0.9, tone=0.1, bump=0.0004)
    n = Nodes("roof_brick"); P = n.pc(); r = n.rnd(); a = n.noise(P, 22.0, 4.0, 0.6); c = n.mix("#3c4146", "#747a7d", n.rng(a, 0.3, 0.7)); c = n.value(c, n.rng(r, 0, 1, 0.6, 1.3, False)); w = n.rng(n.noise(n.world(), 1.1, 5.0, 0.62), 0.55, 0.70); c = n.mix(c, "#b0a999", n.mul(w, 0.55)); n.finish(n.principled(color=c, rough=0.92, normal=n.bump(a, 0.003)))
    from opera_stage.materials import clay
    clay(); gilt(); gilt("gilt_dark", "#2a0a06", "#a87a34", 0.75, 0.7); carved_wood("carved", "#6b442a", "#1c0e07"); carved_wood("carved_dark", "#54301d", "#140906"); metal("gold", "#c8923e", "#4a2f12", 0.34, 0.7); metal("brass", "#a87f3e", "#46351c", 0.36, 0.7); metal("iron", "#34302e", "#5a2f1a", 0.55, 0.75); metal("pewter", "#8d8f8e", "#3c3d3b", 0.36, 0.6); bronze()
    door_paper(); silk(); silk("red_cloth", "#8f140e", "#4d0906", 0.10, 0.25); cloth("tassel_red", "#a5140c", "#5c0805", 0.6, 0.8); silk("banner", "#ded8c8", "#b9b19d", 0.25, 0.4); lantern_paper("mourning_lantern", art["lantern"]); cobweb()
    painted("tablet_face", art["tablets"], 0.34, 0.25, dirt=0.3, leaf=0.55); painted("tablet_blank", art["tablets"], 0.34, 0.25, False, dirt=0.3); painted("founder", art["founder"], 0.30, 0.3, dirt=0.2, leaf=0.5); [painted(k, art[k], 0.28, 0.45, dirt=0.3, leaf=0.45) for k in ("motto", "name_board", "couplet_l", "couplet_r")]
    [picture(k, art[k]) for k in ("portrait_a", "portrait_b", "portrait_c", "ledger", "face_boy", "face_girl")]; picture("spirit_money", art["money"], 0.75); sheet_paper("white_paper", "#ddd6c6", "#b3a994", 0.30); sheet_paper("scroll_mount", "#8d8468", "#5c543e", 0.05, 0.2); sheet_paper("scroll_silk", "#5b6656", "#38402f", 0.05, 0.2)
    for k, c, d in (("red", "#9a1c14", "#5a0e0a"), ("green", "#1f5a45", "#0f3227"), ("blue", "#23437a", "#122548"), ("gold", "#b98a35", "#7a5518"), ("pink", "#b45a62", "#7a3038"), ("black", "#1c191c", "#0d0b0d")): sheet_paper("craft_" + k, c, d)
    glaze("celadon", "#a9bfa6", "#7f9d86"); glaze("bluewhite", "#e8eae6", "#ccd4d2", art["porcelain"]); glaze("cream", "#ddd3bc", "#b9ab8c"); simple("wax", "#e6dcc4", 0.42, sss=0.5, sss_r=(0.02, 0.011, 0.006), sss_s=1.0); simple("wax_red", "#8c1410", 0.40, sss=0.4, sss_r=(0.02, 0.004, 0.003), sss_s=1.0); simple("ash", "#8b8780", 0.97); simple("char", "#151312", 0.95); simple("flame", "#ffb050", 0.5, emit="#ffa040", emit_str=42.0); simple("ember", "#3a1208", 0.9, emit="#ff4a12", emit_str=5.0); simple("wick", "#1a1512", 0.9)
    simple("straw", "#9a7b46", 0.85); simple("incense_coil", "#6b4a2a", 0.9); simple("robe_cover", "#1d2a44", 0.7); wood("rosewood", "#4b2114", "#190906", 0.32, fig=12.0, coat=0.3, dust=0.4, wear="#8a5030", tone=0.12); wood("elm", "#6b4428", "#3a2212", 0.42, dust=0.4); wood("rush", "#a98a55", "#5e4624", 0.80, tone=0.25, bump=0.0012, dust=0.3); simple("rice", "#e4ddcb", 0.55, sss=0.2, sss_r=(0.01, 0.008, 0.006), sss_s=0.5); simple("bun", "#ddd2b8", 0.6, sss=0.3, sss_r=(0.02, 0.012, 0.007), sss_s=0.6); simple("orange", "#a8561a", 0.45, sss=0.15, sss_r=(0.02, 0.008, 0.003), sss_s=0.5); simple("apple", "#7a1a14", 0.32, coat=0.3); simple("bamboo_split", "#a5895a", 0.55); simple("rope", "#6e5a3c", 0.9); simple("oil", "#6a4210", 0.08); simple("void", "#000000", 1.0); simple("tassel_white", "#cfc8b8", 0.8); simple("soil", "#2a2017", 0.95)
    leaf("bamboo_leaf", "#6f9a44", "#33602c", 0.42, 0.38, "#b09a55"); wood("bamboo", "#7d9a4a", "#55742f", 0.34, fig=4.0, coat=0.25, tone=0.18, wear="#c8c08a", bump=0.0003); leaf("dry_leaf", "#7a5a30", "#4a3218", 0.7, 0.2)
    for k in ("bark_pine", "bark_willow", "silk_gold", "timber_red", "paint_green"): simple(k, "#4a3a28")                          # shared templates of the Opera Stage ask for these
    for k in ("pine_needle", "willow_leaf", "broad_leaf", "maple_leaf", "grass", "lotus", "petal"): leaf(k, "#54762e", "#1f3a18") if k != "maple_leaf" else leaf(k, "#8a5a2a", "#4e2c14", 0.6, 0.2)
