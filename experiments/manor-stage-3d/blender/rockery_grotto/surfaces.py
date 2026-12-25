"""Shaders and painted artwork for the Rockery Grotto. Built from the families of the Opera Stage and the Ancestral Hall, wetter and mossier."""
import math
import os
import bpy
from opera_stage import textures as X
from opera_stage.materials import Nodes, bark, clay, cloth, glaze, ground, lacquer, leaf, metal, paper, rock as taihu, simple, stone, wood
from ancestral_hall.surfaces import bronze, picture, sheet_paper, silk

from . import scans

NAME = "留音"                                                       # "where sound stays": the name cut over the mouth of the cave, read from the right


# ------------------------------------------------------------------ pictures
def paint_all(folder):
    """Two small pictures: the grid of the go board and the blank face of the opera mask. Existing files are used again."""
    X.OUT = folder; os.makedirs(folder, exist_ok=True); jobs = dict(board=("go_board.png", go_board), mask=("blank_mask.png", blank_mask))
    return {k: (os.path.join(folder, f) if os.path.exists(os.path.join(folder, f)) else make()) for k, (f, make) in jobs.items()}

def go_board(n=1536):
    """19 by 19 lines cut into the stone top, rubbed away where hands lie."""
    a = X.Art(n, n, "#6d7272"); m = n * 0.055; s = (n - 2 * m) / 18
    for k in range(19): q = m + k * s; a.d.line([(m, q), (n - m, q)], fill=X.rgb("#1d1f1f"), width=5); a.d.line([(q, m), (q, n - m)], fill=X.rgb("#1d1f1f"), width=5)
    for i in (3, 9, 15):
        for j in (3, 9, 15): x, y = m + i * s, m + j * s; a.d.ellipse([x - 11, y - 11, x + 11, y + 11], fill=X.rgb("#1d1f1f"))
    return a.save("go_board.png", 1, lambda q: X.aged(q, 0.75, 3, "#4a4c46"))

def blank_mask(n=1024):
    """A white base coat and nothing else: the face of somebody who was never given a part."""
    a = X.Art(n, n, "#e6e0d2"); return a.save("blank_mask.png", 1, lambda q: X.aged(q, 0.55, 9, "#8a7c62"))


# ------------------------------------------------------------------ stone and water
def grotto_rock(name="grotto_rock"):
    """Stacked Taihu limestone: every stone its own grey, lime mortar and dirt in the joints, black hollows, drip marks, a tide line at the pond."""
    n = Nodes(name); W = n.world(); s = n.sep(W); st = n.attr("stone", "Factor"); jo = n.attr("joint", "Factor"); a = n.noise(W, 2.1, 6.0, 0.62); b = n.noise(W, 17.0, 5.0, 0.64); g = n.noise(W, 120.0, 3.0, 0.6); up = n.up()
    c = n.mix("#4a4d49", "#a09f92", n.rng(n.add(n.mul(a, 0.55), n.mul(b, 0.45)), 0.30, 0.70)); c = n.value(c, n.rng(st, 0, 1, 0.62, 1.28, False), n.rng(n.math("FRACT", n.mul(st, 7.3)), 0, 1, 0.5, 1.7, False), n.rng(n.math("FRACT", n.mul(st, 3.9)), 0, 1, 0.482, 0.512, False))
    vein = n.mul(n.rng(n.math("ABSOLUTE", n.math("SUBTRACT", n.noise(W, 1.3, 2.0, 0.5, 0.4), 0.5)), 0.0, 0.006, 1.0, 0.0), n.rng(a, 0.50, 0.62)); c = n.mix(c, "#b9b6a8", n.mul(vein, 0.40)); c = n.value(c, n.rng(g, 0.3, 0.7, 0.88, 1.10))
    pt = n.new("ShaderNodeNewGeometry").outputs["Pointiness"]; c = n.value(c, n.rng(pt, 0.455, 0.545, 0.40, 1.28)); mortar = n.mul(n.rng(jo, 0.10, 0.75), n.rng(n.noise(W, 5.0, 4.0), 0.38, 0.55)); c = n.mix(c, "#8b8472", n.mul(mortar, 0.38)); c = n.mix(c, "#1f1e1a", n.mul(n.rng(jo, 0.55, 1.0), 0.60))
    run = n.rng(n.noise(n.comb(n.mul(s[0], 4.2), n.mul(s[1], 4.2), n.mul(s[2], 0.55)), 1.0, 5.0, 0.62), 0.52, 0.72); c = n.mix(c, n.value(c, 0.34, 1.0), n.mul(run, 0.85))                                                      # water that ran down the walls
    calc = n.mul(n.rng(n.noise(n.comb(n.mul(s[0], 6.0), n.mul(s[1], 6.0), n.mul(s[2], 0.8)), 1.0, 5.0, 0.6), 0.62, 0.74), n.rng(s[2], 0.7, 2.2)); c = n.mix(c, "#cfcabb", n.mul(calc, 0.42))                                       # pale lime left by drips
    near = n.rng(s[0], 1.9, 3.6); tide = n.mul(n.rng(s[2], 0.45, -0.15), near); c = n.mix(c, "#1b2416", n.mul(tide, 0.85))
    low = n.add(n.mul(n.rng(s[2], 1.1, 0.0), 0.35), n.mul(n.rng(up, 0.2, 0.85), 0.55)); mo = n.mul(low, n.rng(n.add(n.mul(n.noise(W, 1.7, 6.0, 0.68), 0.75), n.mul(b, 0.25)), 0.47, 0.60)); c = n.mix(c, n.mix("#22301a", "#51602f", n.noise(W, 75.0, 2.0)), mo)
    wet = n.math("MAXIMUM", n.mul(run, 0.75), tide); rg = n.lerp(n.add(0.58, n.mul(b, 0.22)), 0.20, wet); rg = n.lerp(rg, 0.95, mo); return n.finish(n.principled(color=c, rough=rg, spec=0.45, normal=n.bump(n.add(n.add(n.mul(a, 0.8), n.mul(b, 0.60)), n.add(n.mul(g, 0.12), n.mul(n.math("SQRT", n.voronoi(n.vmath("ADD", W, n.vmath("MULTIPLY", n.noise(W, 9.0, 3.0, out="Color"), (0.08, 0.08, 0.08))), 26.0)), 0.30))), 0.034)))

def scan_rock(name, pics):
    """One sheet of scanned stones, brought to a common weathered grey. On top of the photograph: dirt where stones meet, moss where rain falls, damp towards the pond."""
    n = Nodes(name); uv = n.uv(); W = n.world(); s = n.sep(W); rnd = n.new("ShaderNodeObjectInfo").outputs["Random"]; up = n.up()
    def pic(k, cs): q = n.new("ShaderNodeTexImage"); q.image = pics[k]; q.image.colorspace_settings.name = cs; n.put(q.inputs[0], uv); return q.outputs["Color"]
    c = pic("diff", "sRGB"); first = name.endswith("01"); c = n.mix(c, (1.0, 1.16, 1.62, 1) if first else (1.0, 1.02, 1.14, 1), 1.0, "MULTIPLY"); c = n.value(c, n.rng(rnd, 0, 1, 1.25, 2.05, False), n.rng(n.math("FRACT", n.mul(rnd, 7.3)), 0, 1, 0.45, 0.85, False))
    ao = n.new("ShaderNodeAmbientOcclusion"); ao.samples = 4; ao.inputs["Distance"].default_value = 0.22; ao = ao.outputs["AO"]; big = n.noise(W, 1.6, 6.0, 0.66); fine = n.noise(W, 22.0, 4.0, 0.62)
    dirt = n.rng(n.add(ao, n.mul(n.math("SUBTRACT", fine, 0.5), 0.35)), 0.62, 0.22); c = n.mix(c, "#1c1812", n.mul(dirt, 0.72))
    run = n.rng(n.noise(n.comb(n.mul(s[0], 4.2), n.mul(s[1], 4.2), n.mul(s[2], 0.5)), 1.0, 5.0, 0.62), 0.53, 0.70); near = n.rng(s[0], 1.7, 3.6); tide = n.mul(n.rng(s[2], 0.50, -0.10), near); low = n.mul(n.rng(n.add(s[2], n.mul(big, 0.5)), 0.62, 0.18), 0.7); wet = n.math("MAXIMUM", n.math("MAXIMUM", n.mul(run, 0.8), tide), low)
    mo = n.mul(n.rng(up, 0.35, 0.80), n.rng(n.add(n.mul(big, 0.7), n.mul(fine, 0.3)), 0.44, 0.56)); mo = n.mul(mo, n.rng(ao, 0.30, 0.70)); c = n.mix(c, n.mix("#1d2a12", "#5a6a2c", n.noise(W, 90.0, 3.0, 0.7)), n.mul(mo, 0.85)); c = n.value(c, n.lerp(1.0, 0.50, wet))
    rg = n.lerp(n.rng(pic("rough", "Non-Color"), 0, 1, 0.25, 1.0, False), 0.16, n.mul(wet, 0.85)); rg = n.lerp(rg, 0.95, mo); m = n.new("ShaderNodeNormalMap"); n.put(m.inputs["Color"], pic("nor", "Non-Color")); m.inputs["Strength"].default_value = 1.1
    return n.finish(n.principled(color=c, rough=rg, spec=0.5, normal=n.bump(n.add(n.mul(fine, n.add(0.3, n.mul(mo, 0.9))), n.mul(n.noise(W, 140.0, 3.0, 0.65), 0.18)), 0.006, 1.0, m.outputs[0])))

def scanned(n, name, size, vec=None, blend=0.3):
    """The three pictures of a scanned surface, projected from three sides in world space; size: metres one picture covers. Returns colour, roughness, normal."""
    vec = n.vmath("DIVIDE", vec or n.world(), (size,) * 3)
    def pic(which, cs): q = n.new("ShaderNodeTexImage"); q.image = bpy.data.images.load(scans.texture(name, which), check_existing=True); q.image.colorspace_settings.name = cs; q.projection = "BOX"; q.projection_blend = blend; n.put(q.inputs[0], vec); return q.outputs["Color"]
    return pic("Diffuse", "sRGB"), pic("Rough", "Non-Color"), pic("Displacement", "Non-Color")

def tiled(n, name, size):
    """The pictures of a scanned surface on a mesh's own UVs (metres); size: metres one picture covers. Returns colour, roughness, normal map node output."""
    uv = n.vmath("DIVIDE", n.uv(), (size,) * 3)
    def pic(which, cs): q = n.new("ShaderNodeTexImage"); q.image = bpy.data.images.load(scans.texture(name, which), check_existing=True); q.image.colorspace_settings.name = cs; n.put(q.inputs[0], uv); return q.outputs["Color"]
    m = n.new("ShaderNodeNormalMap"); n.put(m.inputs["Color"], pic("nor_gl", "Non-Color")); return pic("Diffuse", "sRGB"), pic("Rough", "Non-Color"), m

def occluded(n, reach=0.15): a = n.new("ShaderNodeAmbientOcclusion"); a.samples = 4; a.inputs["Distance"].default_value = reach; return a.outputs["AO"]

def dressed(name, scan, size, tint=(1, 1, 1), sat=0.7, val=1.0, spread=0.25, rough=(0.35, 1.0), moss=0.4, wet=0.0, strength=1.0, worn=0.0):
    """Cut stone from a scan: its own tone for every piece, dirt in the corners, moss on what faces up, puddles where wet is above 0, polish where worn is."""
    n = Nodes(name); W = n.world(); c, rg, nm = tiled(n, scan, size); nm.inputs["Strength"].default_value = strength; r = n.rnd(); ao = occluded(n); big = n.noise(W, 1.9, 6.0, 0.66); fine = n.noise(W, 26.0, 4.0, 0.62); up = n.up()
    c = n.value(n.mix(c, (*tint, 1), 1.0, "MULTIPLY"), n.rng(r, 0, 1, val * (1 - spread), val * (1 + spread), False), sat); dirt = n.rng(n.add(ao, n.mul(n.math("SUBTRACT", fine, 0.5), 0.4)), 0.80, 0.35); c = n.mix(c, "#17130d", n.mul(dirt, 0.75))
    green, _, _ = tiled(n, "concrete_moss", 1.5); mo = n.mul(n.mul(n.rng(up, 0.3, 0.8), n.rng(n.add(n.mul(big, 0.65), n.mul(fine, 0.35)), 0.62 - 0.16 * moss, 0.74 - 0.16 * moss)), n.rng(ao, 0.95, 0.55, 0.25, 1.0)); c = n.mix(c, n.value(green, 0.55, 0.75), n.mul(mo, 0.9))
    pool = n.mul(n.rng(n.add(n.noise(W, 0.9, 3.0, 0.55), n.mul(fine, 0.03)), 0.60 - 0.12 * wet, 0.66 - 0.12 * wet), n.rng(up, 0.95, 0.99)) if wet else 0.0; damp = n.rng(big, 0.62 - 0.3 * wet, 0.80 - 0.3 * wet, 0.0, 0.75) if wet else 0.0
    if wet: c = n.value(c, n.lerp(1.0, 0.52, n.math("MAXIMUM", pool, damp)))
    rr = n.lerp(n.rng(rg, 0, 1, *rough, False), 0.95, mo)
    if worn: rr = n.lerp(rr, 0.26, n.mul(worn, n.rng(up, 0.8, 0.97)))
    if wet: rr = n.lerp(n.lerp(rr, 0.24, damp), 0.03, pool); nm.inputs["Strength"].default_value = 1.0; n.put(nm.inputs["Strength"], n.lerp(strength, 0.06, pool))
    return n.finish(n.principled(color=c, rough=rr, spec=0.5, normal=n.bump(n.mul(fine, n.add(0.2, n.mul(mo, 1.0))), 0.004, 1.0, nm.outputs[0])))

def soil(name, moss=0.5, size=2.2):
    n = Nodes(name); W = n.world(); c, rg, nm = tiled(n, "mud_forest", size); g, _, _ = tiled(n, "concrete_moss", 1.3); f = n.rng(n.add(n.mul(n.noise(W, 2.2, 6.0, 0.68), 0.7), n.mul(n.noise(W, 30.0, 3.0), 0.3)), 0.60 - 0.2 * moss, 0.70 - 0.2 * moss); c = n.mix(n.value(c, 1.15, 0.55), n.value(g, 0.5, 0.75), f); return n.finish(n.principled(color=c, rough=n.lerp(0.55, 0.95, f), normal=n.bump(n.noise(W, 45.0, 4.0, 0.7), 0.012, 1.0, nm.outputs[0])))

def old_plaster(name="plaster"):
    """Limewash gone grey, with green damp climbing from the ground and black runs under the coping."""
    n = Nodes(name); c, rg, nm = tiled(n, "worn_mossy_plasterwall", 1.8); s = n.sep(n.world()); big = n.noise(n.world(), 0.8, 5.0, 0.65); damp = n.rng(n.add(s[2], n.mul(big, 1.6)), 1.75, 0.65); run = n.mul(n.rng(n.noise(n.comb(n.mul(s[0], 7.0), n.mul(s[1], 7.0), n.mul(s[2], 0.35)), 1.0, 4.0, 0.6), 0.50, 0.68), n.rng(s[2], 1.6, 3.2))
    c = n.value(c, 1.15, 0.8); c = n.mix(c, n.mix("#3a3f2c", "#5d5f4c", big), n.mul(damp, 0.62)); c = n.mix(c, "#24231f", n.mul(run, 0.6)); return n.finish(n.principled(color=c, rough=n.rng(rg, 0, 1, 0.6, 1.0, False), normal=nm.outputs[0]))

def plant(name, pics):
    """A scanned plant: its photograph with see-through leaf shapes, light passing through the blades."""
    n = Nodes(name); uv = n.uv()
    def pic(im, cs): q = n.new("ShaderNodeTexImage"); q.image = im; q.image.colorspace_settings.name = cs; n.put(q.inputs[0], uv); return q
    d = pic(pics["diff"], "sRGB"); r = n.new("ShaderNodeObjectInfo").outputs["Random"]; c = n.value(d.outputs["Color"], n.rng(r, 0, 1, 0.7, 1.25, False), 0.85); m = n.new("ShaderNodeNormalMap"); n.put(m.inputs["Color"], pic(pics["nor"], "Non-Color").outputs["Color"]); p = n.new("ShaderNodeBsdfPrincipled"); n.put(p.inputs["Base Color"], c); n.put(p.inputs["Normal"], m.outputs[0]); p.inputs["Roughness"].default_value = 0.42
    t = n.new("ShaderNodeBsdfTranslucent"); n.put(t.inputs[0], n.value(c, 1.5)); a = n.new("ShaderNodeMixShader"); a.inputs[0].default_value = 0.25; n.link(p.outputs[0], a.inputs[1]); n.link(t.outputs[0], a.inputs[2]); return n.finish(a.outputs[0])

def rubble(name="rubble"):
    """The core behind the stones: soil, lime and broken stone, darker where it is deep."""
    n = Nodes(name); c, rg, h = scanned(n, "brown_mud_rocks_01", 1.1); ao = n.new("ShaderNodeAmbientOcclusion"); ao.samples = 4; ao.inputs["Distance"].default_value = 0.30; W = n.world(); pale = n.rng(n.noise(W, 2.4, 5.0, 0.66), 0.50, 0.66); c = n.value(n.mix(c, "#8b8573", n.mul(pale, 0.5)), 1.35, 0.60); c = n.value(c, n.rng(ao.outputs["AO"], 0.15, 0.75, 0.30, 1.0))
    return n.finish(n.principled(color=c, rough=n.rng(rg, 0, 1, 0.45, 1.0, False), normal=n.bump(h, 0.045)))

def pond_water(name="water"):
    """Black, nearly still water with a skin of dust and duckweed at the edges."""
    n = Nodes(name); W = n.world(); h = n.add(n.noise(W, 1.1, 2.0, 0.5, 0.5), n.mul(n.noise(W, 5.0, 2.0), 0.12)); film = n.rng(n.noise(W, 0.55, 6.0, 0.7), 0.60, 0.74)
    return n.finish(n.principled(color=n.mix("#060b0a", "#16200f", film), rough=n.rng(film, 0, 1, 0.02, 0.22, False), ior=1.333, spec=0.5, normal=n.bump(h, 0.010)))

def carved_red(name="cinnabar"):
    n = Nodes(name); a = n.noise(n.pc(26), 1.0, 5.0, 0.65); lost = n.rng(a, 0.50, 0.62); return n.finish(n.principled(color=n.mix("#8a1c12", "#5c5f59", lost), rough=0.72, normal=n.bump(a, 0.002)))

def mirror(name="mirror_face"):
    """Polished bronze gone cloudy: it gives back light and shapes, never a clear face."""
    n = Nodes(name); a = n.noise(n.pc(9), 1.0, 5.0, 0.62); b = n.noise(n.pc(70), 1.0, 3.0); spot = n.rng(a, 0.54, 0.66); return n.finish(n.principled(color=n.mix("#b08a50", "#3f5a4a", n.mul(spot, 0.8)), metal=n.rng(spot, 0, 1, 1.0, 0.5, False), rough=n.add(n.rng(a, 0.3, 0.6, 0.10, 0.26), n.mul(spot, 0.4)), normal=n.bump(b, 0.0002)))

def footprint(name="wet_print"):
    """Wet mark on stone: only darker and shinier, see-through towards its edge (vertex attribute 'edge')."""
    n = Nodes(name); al = n.mul(n.rng(n.add(n.attr("edge", "Factor"), n.mul(n.noise(n.world(), 34.0, 4.0), 0.5)), 0.42, 0.72), 0.72); return n.finish(n.principled(color="#0a0c0c", rough=0.08, spec=0.6, alpha=al))


def make_all(art):
    grotto_rock(); rubble(); pond_water(); carved_red(); mirror(); footprint(); bronze("old_bronze"); taihu(); ground(); old_plaster(); clay()
    dressed("paver", "rock_08", 1.5, (0.80, 0.92, 1.10), 0.55, 0.95, 0.30, (0.40, 1.0), 0.45, 1.0); dressed("bluestone", "rock_08", 1.5, (0.74, 0.90, 1.12), 0.55, 0.85, 0.15, (0.35, 0.95), 0.35, 0.45); dressed("granite", "rock_01", 1.2, (0.98, 1.0, 1.08), 0.5, 1.15, 0.15, (0.4, 1.0), 0.5)
    dressed("table_stone", "rock_01", 1.1, (0.95, 1.0, 1.10), 0.5, 1.10, 0.10, (0.35, 0.95), 0.12, worn=0.75); dressed("slab", "rock_boulder_dry", 1.7, (0.92, 0.94, 0.92), 0.7, 0.62, 0.05, (0.45, 1.0), 0.25); dressed("stele_stone", "rock_boulder_dry", 1.7, (0.90, 0.97, 1.06), 0.55, 0.62, 0.05, (0.4, 1.0), 0.35)
    dressed("touched", "rock_boulder_dry", 1.7, (1.0, 0.98, 0.90), 0.7, 1.05, 0.05, (0.15, 0.55), 0.0)                                            # carving that hands have polished
    stone("ink_stone", "#2f3334", "#191c1d", rough=0.30, moss=0.0, polish=0.2, stain=0.25, tone=0.05); stone("chime_stone", "#6f7f7a", "#3c4947", rough=0.30, moss=0.06, polish=0.2, stain=0.2); soil("bed", 0.45); soil("soil", 0.3)
    wood("plank", "#5f4734", "#261a11", 0.62, dust=0.10, bump=0.0014, tone=0.4, wear="#8b6c4e"); wood("frame", "#3c2015", "#170b07", 0.50, dust=0.10, wear="#6b4a30"); wood("boat_wood", "#4d4034", "#1d1712", 0.66, bump=0.0018, tone=0.35, wear="#7d6a55"); wood("rack_wood", "#5a2f1c", "#210d07", 0.40, coat=0.12, wear="#8a5a38"); wood("bamboo_pole", "#8a7a48", "#4d4324", 0.45, fig=4.0, coat=0.1, tone=0.18, wear="#b8a878", bump=0.0004); wood("hat_straw", "#a58a58", "#5b4626", 0.85, tone=0.25, bump=0.0014)
    metal("iron", "#34302e", "#5a2f1a", 0.55, 0.75); metal("brass", "#a87f3e", "#46351c", 0.34, 0.65); metal("gold", "#c8923e", "#4a2f12", 0.34, 0.7); lacquer("box_red", "#74170f", "#3f0c08", "#2a120b", 0.28, 0.6, 0.45, 0.7); lacquer("lacquer_black", "#16110f", "#0a0808", "#40220f", 0.26, 0.6, 0.35)
    silk("robe_plain", "#d5cebd", "#9d9582", 0.22, 0.75); silk("robe_white", "#d8d2c4", "#a79f8c", 0.25, 0.6); cloth("robe_trim", "#8c8676", "#5d584b", 0.6, 0.4); silk("sleeve_silk", "#e4dfd2", "#b6ae9b", 0.34, 0.45); cloth("robe_lining", "#6b2018", "#3a0e0a", 0.6, 0.4); sheet_paper("white_paper", "#ddd6c6", "#b3a994", 0.30); sheet_paper("lotus_paper", "#d9929a", "#a8505e", 0.45, 0.6); sheet_paper("lotus_pale", "#e8c9c4", "#c08f90", 0.45, 0.6); sheet_paper("lotus_leaf", "#3f6a48", "#234030", 0.25, 0.5); paper("lantern_paper", 2.2, "#ffbe6a", "#f08a30")
    picture("go_grid", art["board"], 0.5); picture("mask_face", art["mask"], 0.42, 0.0004); glaze("celadon", "#a9bfa6", "#7f9d86"); glaze("bluewhite", "#e8eae6", "#ccd4d2"); simple("go_white", "#ddd9cc", 0.28); simple("go_black", "#17181a", 0.30); simple("clay_lamp", "#6b4a34", 0.8); simple("oil", "#4a2c0a", 0.06); simple("wick", "#1a1512", 0.9); simple("wax", "#e6dcc4", 0.42, sss=0.5, sss_r=(0.02, 0.011, 0.006), sss_s=1.0); simple("rouge", "#a01c22", 0.6); simple("powder", "#e9e4da", 0.95); simple("ink", "#0c0c0e", 0.5); simple("soot", "#0e0c0b", 0.98); simple("flame", "#ffb050", 0.5, emit="#ffa040", emit_str=42.0); simple("void", "#000000", 1.0); simple("rope", "#6e5a3c", 0.9); simple("cord_red", "#7e1a12", 0.8); simple("tassel_red", "#8c1810", 0.75); simple("tassel_white", "#cfc8b8", 0.8)
    leaf("bamboo_leaf", "#6f9a44", "#33602c", 0.42, 0.38, "#b09a55"); wood("bamboo", "#7d9a4a", "#55742f", 0.34, fig=4.0, coat=0.25, tone=0.18, wear="#c8c08a", bump=0.0003); leaf("dry_leaf", "#7a5a30", "#4a3218", 0.7, 0.2); leaf("ivy_leaf", "#3f6630", "#1b3518", 0.36, 0.30); leaf("fern_leaf", "#5b8a3c", "#2b4c22", 0.45, 0.36); bark("root", "#5a4736", "#241a12", 1.4, 0.010)
    bark("bark_pine", "#5b4030", "#1f1510"); bark("bark_willow", "#5d5444", "#201b14", 1.3, 0.012); leaf("pine_needle", "#3c6038", "#152c1c", 0.5, 0.18); leaf("willow_leaf", "#7c9a48", "#46692e", 0.45, 0.42, "#a08a3a"); leaf("broad_leaf", "#4f7a34", "#1f401e", 0.36, 0.30); leaf("maple_leaf", "#a84a22", "#6e2414", 0.45, 0.36); leaf("grass", "#54762e", "#1f3a18", 0.5, 0.3, "#8a7a44"); leaf("lotus", "#527f58", "#264f3a", 0.80, 0.2, spec=0.06); leaf("petal", "#f0c4cc", "#d98a9a", 0.5, 0.4); cloth("silk_gold", "#b27c2a", "#6a4312", 0.42, 0.6, "#f0c878", 0.12)
    [simple(k, "#4a3a28") for k in ("timber_red", "paint_green", "elm")]                                                                  # shared templates ask for these
