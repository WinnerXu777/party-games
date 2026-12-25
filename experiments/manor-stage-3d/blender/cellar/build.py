"""Cellar under the Opera Stage (台下地窖) — Step A sample.

Whole cellar in rough blockout with exact repaired A3 courtyard-axis measures
(docs/manor-horror/antigravity-cellar-plan.md), plus one finished corner
(NW: x = -4.00..-1.60, y = 7.80..10.30) using shared Poly Haven CC0 scans.
Nothing is built in the back yard or outside experiments/manor-stage-3d/blender/cellar/.

Usage:
  /tmp/cellar_venv/bin/python build.py --scans /tmp/cellar_scans --out /tmp/cellar_out --render all
"""

import argparse
import glob
import math
import os
import bpy
import bmesh
from mathutils import Euler, Matrix, Vector

# ---- Exact courtyard-axis dimensions from repaired A3 plan (722a54b) ----
X_MIN, X_MAX = -4.00, 4.00
Y_MIN, Y_MAX = 5.25, 10.30
Z_FLOOR = -1.40
Z_JOIST_BOT = 0.765
Z_JOIST_TOP = 0.965
Z_DECK_TOP = 1.020
WALL_T = 0.42

# Stage deck (matches opera_stage/architecture.py)
DECK_X0, DECK_X1 = -4.49, 4.49
DECK_Y0, DECK_Y1 = 4.76, 10.74
NUM_PLANKS = 34
SLIT_W = 0.030  # 30 mm gap outside stage carpet

# Stage carpet (opaque above deck; all slits & holes stay strictly outside!)
CARPET_X0, CARPET_X1 = -2.35, 2.35
CARPET_Y0, CARPET_Y1 = 5.60, 8.70

# Four broken-board holes (strictly outside carpet): (cx, cy, hx, hy)
BROKEN_HOLES = [
    ("nw_hole", -2.70, 9.20, 0.06, 0.15),   # 12 x 30 cm directly over finished NW corner
    ("ne_hole",  2.75, 9.15, 0.055, 0.14),
    ("w_hole",  -3.10, 7.10, 0.055, 0.12),
    ("e_hole",   3.10, 7.35, 0.06, 0.13),
]

# Trapdoor shaft & split mid joist
TRAP_X0, TRAP_X1 = -0.50, 0.50
TRAP_Y0, TRAP_Y1 = 6.30, 8.10

# North upright arch & door (interior only; nothing in back yard beyond y = 10.94)
ARCH_X0, ARCH_X1 = -0.60, 0.60
ARCH_Y0, ARCH_Y1 = 10.30, 10.94
ARCH_Z_TOP = 0.765  # 2.165 m clear headroom

# Finished NW corner boundary
FIN_X1 = -1.60
FIN_Y0 = 7.80


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def ensure_col(name, parent=None):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    (parent or bpy.context.scene.collection).children.link(col)
    return col


def link_obj(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)
    return obj


def set_box_uv(bm, scale=1.0):
    uv_layer = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in f.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x, co.y
            elif ax >= ay:
                u, v = co.y, co.z
            else:
                u, v = co.x, co.z
            loop[uv_layer].uv = (u * scale, v * scale)


def make_box(name, x0, x1, y0, y1, z0, z1, mat, col, bevel=0.0, uv_scale=0.5, subdiv=0):
    bm = bmesh.new()
    cx, cy, cz = 0.5 * (x0 + x1), 0.5 * (y0 + y1), 0.5 * (z0 + z1)
    sx, sy, sz = (x1 - x0), (y1 - y0), (z1 - z0)
    bmesh.ops.create_cube(bm, size=1.0, matrix=Matrix.Translation((cx, cy, cz)) @ Matrix.Diagonal((sx, sy, sz, 1.0)))
    if subdiv > 0:
        bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=subdiv, use_grid_fill=True)
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
    bm.normal_update()
    set_box_uv(bm, uv_scale)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    if mat:
        obj.data.materials.append(mat)
    return link_obj(obj, col)


def make_cyl(name, center, radius, depth, mat, col, segs=20, rot=(0, 0, 0), uv_scale=1.0):
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=segs,
        radius1=radius,
        radius2=radius,
        depth=depth,
    )
    rot_m = Euler(rot, "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=Matrix.Translation(center) @ rot_m, verts=bm.verts)
    bm.normal_update()
    set_box_uv(bm, uv_scale)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    if mat:
        obj.data.materials.append(mat)
    return link_obj(obj, col)


def make_torus(name, center, major_r, minor_r, mat, col, major_seg=28, minor_seg=12, rot=(0, 0, 0)):
    bm = bmesh.new()
    rings = []
    for i in range(major_seg):
        theta = 2.0 * math.pi * i / major_seg
        ct, st = math.cos(theta), math.sin(theta)
        ring = []
        for j in range(minor_seg):
            phi = 2.0 * math.pi * j / minor_seg
            r = major_r + minor_r * math.cos(phi)
            v = bm.verts.new((r * ct, r * st, minor_r * math.sin(phi)))
            ring.append(v)
        rings.append(ring)
    for i in range(major_seg):
        r0 = rings[i]
        r1 = rings[(i + 1) % major_seg]
        for j in range(minor_seg):
            jn = (j + 1) % minor_seg
            bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))
    rot_m = Euler(rot, "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=Matrix.Translation(center) @ rot_m, verts=bm.verts)
    bm.normal_update()
    set_box_uv(bm, 2.0)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    if mat:
        obj.data.materials.append(mat)
    return link_obj(obj, col)


def find_tex(scans_dir, scan_name, keys):
    if not scans_dir:
        return None
    d = os.path.join(scans_dir, scan_name)
    if not os.path.isdir(d):
        return None
    for k in keys:
        hits = sorted(glob.glob(os.path.join(d, f"*{k}*")))
        if hits:
            return hits[0]
    return None


def make_pbr_mat(name, scans_dir, scan_name, tint=(1, 1, 1), tint_fac=0.0,
                 rough_mul=1.0, rough_add=0.0, metallic=0.0, normal_str=1.0, uv_scale=1.0, fallback=(0.35, 0.32, 0.28)):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Metallic"].default_value = metallic
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    diff_p = find_tex(scans_dir, scan_name, ["_diff_", "_col_"])
    nor_p = find_tex(scans_dir, scan_name, ["_nor_gl_"])
    rough_p = find_tex(scans_dir, scan_name, ["_rough_"])
    arm_p = find_tex(scans_dir, scan_name, ["_arm_"])

    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (uv_scale, uv_scale, uv_scale)
    nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])

    if diff_p:
        tex_d = nt.nodes.new("ShaderNodeTexImage")
        tex_d.image = bpy.data.images.load(diff_p, check_existing=True)
        nt.links.new(mp.outputs["Vector"], tex_d.inputs["Vector"])
        col_out = tex_d.outputs["Color"]
        if tint_fac > 0.0:
            mix = nt.nodes.new("ShaderNodeMix")
            mix.data_type = "RGBA"
            mix.blend_type = "MULTIPLY"
            mix.inputs["Factor"].default_value = tint_fac
            mix.inputs["B"].default_value = (*tint, 1.0)
            nt.links.new(col_out, mix.inputs["A"])
            col_out = mix.outputs["Result"]
        nt.links.new(col_out, bsdf.inputs["Base Color"])
    else:
        bsdf.inputs["Base Color"].default_value = (*fallback, 1.0)

    if rough_p:
        tex_r = nt.nodes.new("ShaderNodeTexImage")
        tex_r.image = bpy.data.images.load(rough_p, check_existing=True)
        tex_r.image.colorspace_settings.name = "Non-Color"
        nt.links.new(mp.outputs["Vector"], tex_r.inputs["Vector"])
        m_mul = nt.nodes.new("ShaderNodeMath")
        m_mul.operation = "MULTIPLY_ADD"
        m_mul.use_clamp = True
        m_mul.inputs[1].default_value = rough_mul
        m_mul.inputs[2].default_value = rough_add
        nt.links.new(tex_r.outputs["Color"], m_mul.inputs[0])
        nt.links.new(m_mul.outputs["Value"], bsdf.inputs["Roughness"])
    elif arm_p:
        tex_a = nt.nodes.new("ShaderNodeTexImage")
        tex_a.image = bpy.data.images.load(arm_p, check_existing=True)
        tex_a.image.colorspace_settings.name = "Non-Color"
        nt.links.new(mp.outputs["Vector"], tex_a.inputs["Vector"])
        sep = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(tex_a.outputs["Color"], sep.inputs["Color"])
        m_mul = nt.nodes.new("ShaderNodeMath")
        m_mul.operation = "MULTIPLY_ADD"
        m_mul.use_clamp = True
        m_mul.inputs[1].default_value = rough_mul
        m_mul.inputs[2].default_value = rough_add
        nt.links.new(sep.outputs["Green"], m_mul.inputs[0])
        nt.links.new(m_mul.outputs["Value"], bsdf.inputs["Roughness"])
    else:
        bsdf.inputs["Roughness"].default_value = min(1.0, max(0.05, 0.75 * rough_mul + rough_add))

    if nor_p:
        tex_n = nt.nodes.new("ShaderNodeTexImage")
        tex_n.image = bpy.data.images.load(nor_p, check_existing=True)
        tex_n.image.colorspace_settings.name = "Non-Color"
        nt.links.new(mp.outputs["Vector"], tex_n.inputs["Vector"])
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.inputs["Strength"].default_value = normal_str
        nt.links.new(tex_n.outputs["Color"], nmap.inputs["Color"])
        nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])

    return mat


def make_simple_mat(name, color, roughness=0.85, metallic=0.0, emission=None, emit_str=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if emission is not None and emit_str > 0.0:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emit_str
    return mat


def build_materials(scans_dir):
    return {
        # Real Poly Haven CC0 PBR materials for the finished NW corner
        "stone_damp": make_pbr_mat(
            "cellar_stone_damp", scans_dir, "stone_wall_03",
            tint=(0.58, 0.60, 0.56), tint_fac=0.50, rough_mul=0.88, normal_str=1.35, uv_scale=0.32,
            fallback=(0.24, 0.25, 0.23),
        ),
        "stone_moss": make_pbr_mat(
            "cellar_stone_moss", scans_dir, "concrete_moss",
            tint=(0.55, 0.62, 0.48), tint_fac=0.55, rough_mul=0.72, normal_str=1.25, uv_scale=0.7,
            fallback=(0.18, 0.22, 0.16),
        ),
        "floor_wet": make_pbr_mat(
            "cellar_floor_wet", scans_dir, "concrete_floor_02",
            tint=(0.45, 0.47, 0.45), tint_fac=0.6, rough_mul=0.52, normal_str=1.1, uv_scale=0.75,
            fallback=(0.20, 0.21, 0.20),
        ),
        "timber_rough": make_pbr_mat(
            "cellar_timber_rough", scans_dir, "rough_wood",
            tint=(0.52, 0.38, 0.26), tint_fac=0.6, rough_mul=0.92, normal_str=1.25, uv_scale=0.9,
            fallback=(0.22, 0.15, 0.10),
        ),
        "crate_wood": make_pbr_mat(
            "cellar_crate_wood", scans_dir, "wood_table_worn",
            tint=(0.68, 0.50, 0.34), tint_fac=0.5, rough_mul=0.85, normal_str=1.1, uv_scale=1.1,
            fallback=(0.30, 0.21, 0.14),
        ),
        "iron_rust": make_pbr_mat(
            "cellar_iron_rust", scans_dir, "rust_coarse_01",
            tint=(0.52, 0.42, 0.36), tint_fac=0.45, rough_mul=0.75, metallic=0.82, normal_str=1.1, uv_scale=1.6,
            fallback=(0.22, 0.16, 0.14),
        ),
        "rope_hessian": make_pbr_mat(
            "cellar_rope_hessian", scans_dir, "hessian_230",
            tint=(0.74, 0.64, 0.48), tint_fac=0.45, rough_mul=0.95, normal_str=1.2, uv_scale=2.2,
            fallback=(0.42, 0.34, 0.22),
        ),
        "puddle": make_simple_mat("cellar_puddle", (0.04, 0.05, 0.05), roughness=0.04, metallic=0.05),
        "dark_throat": make_simple_mat("cellar_dark_throat", (0.012, 0.014, 0.015), roughness=0.95),
        "jar_clay": make_simple_mat("cellar_jar_clay", (0.58, 0.54, 0.46), roughness=0.35),
        "lantern_paper": make_simple_mat(
            "stage_lantern_paper", (0.98, 0.68, 0.30), roughness=0.6,
            emission=(1.0, 0.58, 0.18), emit_str=18.0,
        ),
        "carpet_under": make_simple_mat("stage_carpet_block", (0.14, 0.05, 0.04), roughness=0.95),
        # Clean matte clay blockout materials for the rough parts of Step A
        "rough_wall": make_simple_mat("rough_blockout_wall", (0.28, 0.27, 0.25), roughness=0.92),
        "rough_wood": make_simple_mat("rough_blockout_wood", (0.24, 0.19, 0.14), roughness=0.88),
        "rough_prop": make_simple_mat("rough_blockout_prop", (0.34, 0.31, 0.27), roughness=0.85),
    }


def build_shell_and_blockout(mats):
    c_shell = ensure_col("Rough_Cellar_Shell")
    c_props = ensure_col("Rough_Props_Blockout")

    # Floor: rough east + south sections (finished NW corner builds real flagstones)
    make_box("floor_rough_east", FIN_X1, X_MAX, Y_MIN, Y_MAX, Z_FLOOR - 0.12, Z_FLOOR, mats["rough_wall"], c_shell)
    make_box("floor_rough_sw", X_MIN, FIN_X1, Y_MIN, FIN_Y0, Z_FLOOR - 0.12, Z_FLOOR, mats["rough_wall"], c_shell)

    # South wall (full rough)
    make_box("wall_south", X_MIN - WALL_T, X_MAX + WALL_T, Y_MIN - WALL_T, Y_MIN, Z_FLOOR, Z_JOIST_TOP, mats["rough_wall"], c_shell)
    # East wall (full rough)
    make_box("wall_east", X_MAX, X_MAX + WALL_T, Y_MIN, Y_MAX, Z_FLOOR, Z_JOIST_TOP, mats["rough_wall"], c_shell)
    # West wall south half (y = 5.25..FIN_Y0 rough; north half finished)
    make_box("wall_west_south", X_MIN - WALL_T, X_MIN, Y_MIN, FIN_Y0, Z_FLOOR, Z_JOIST_TOP, mats["rough_wall"], c_shell)

    # North wall east of finished NW corner & flanking the north arch (x = -0.60..0.60)
    make_box("wall_north_mid_w", FIN_X1, ARCH_X0, Y_MAX, Y_MAX + WALL_T, Z_FLOOR, Z_JOIST_TOP, mats["rough_wall"], c_shell)
    make_box("wall_north_east", ARCH_X1, X_MAX + WALL_T, Y_MAX, Y_MAX + WALL_T, Z_FLOOR, Z_JOIST_TOP, mats["rough_wall"], c_shell)
    # Lintel above arch opening (z = 0.765..0.965)
    make_box("arch_lintel", ARCH_X0, ARCH_X1, Y_MAX, ARCH_Y1, ARCH_Z_TOP, Z_JOIST_TOP, mats["rough_wall"], c_shell)

    # North archway tunnel walls (y = 10.30..10.94) + upright cellar.arch_door at y = 10.94
    make_box("arch_jamb_w", ARCH_X0 - 0.24, ARCH_X0, Y_MAX, ARCH_Y1, Z_FLOOR, Z_JOIST_TOP, mats["rough_wall"], c_shell, bevel=0.015)
    make_box("arch_jamb_e", ARCH_X1, ARCH_X1 + 0.24, Y_MAX, ARCH_Y1, Z_FLOOR, Z_JOIST_TOP, mats["rough_wall"], c_shell, bevel=0.015)
    make_box("arch_floor", ARCH_X0 - 0.24, ARCH_X1 + 0.24, Y_MAX, ARCH_Y1, Z_FLOOR - 0.12, Z_FLOOR, mats["rough_wall"], c_shell)
    # Upright cellar.arch_door (leaves a 1.5 cm moonlit crack at east edge for visual reading)
    make_box("cellar.arch_door", ARCH_X0 + 0.02, ARCH_X1 - 0.02, ARCH_Y1 - 0.07, ARCH_Y1, Z_FLOOR + 0.01, ARCH_Z_TOP - 0.01, mats["rough_wood"], c_shell, bevel=0.01)
    make_box("cellar.arch_door_bar", ARCH_X0 + 0.08, ARCH_X1 - 0.08, ARCH_Y1 - 0.13, ARCH_Y1 - 0.07, -0.35, -0.25, mats["iron_rust"], c_shell, bevel=0.006)

    # Rough ceiling joists (outside finished NW corner: y=5.60 full; split y=7.00; east parts of y=8.40 & y=9.80)
    make_box("joist_560", X_MIN, X_MAX, 5.52, 5.68, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.01)
    # SPLIT y = 7.00 joist: ends cleanly at x = ±0.55 around trapdoor!
    make_box("joist_700_west", X_MIN, -0.55, 6.92, 7.08, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.01)
    make_box("joist_700_east",  0.55, X_MAX, 6.92, 7.08, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.01)
    # Trapdoor framing trimmers & headers
    make_box("trap_trimmer_s", -0.55, 0.55, 6.20, 6.30, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.008)
    make_box("trap_trimmer_n", -0.55, 0.55, 8.10, 8.20, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.008)
    make_box("trap_header_w", -0.63, -0.55, 6.20, 8.20, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.008)
    make_box("trap_header_e",  0.55,  0.63, 6.20, 8.20, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.008)
    # East halves of north joists (west halves built with finished timber in NW corner)
    make_box("joist_840_east", FIN_X1, X_MAX, 8.32, 8.48, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.01)
    make_box("joist_980_east", FIN_X1, X_MAX, 9.72, 9.88, Z_JOIST_BOT, Z_JOIST_TOP, mats["rough_wood"], c_shell, bevel=0.01)

    # Trapdoor leaf slightly propped ajar + 10-rung wooden ladder along south shaft edge (y = 6.36)
    make_box("cellar.trapdoor_leaf", -0.48, 0.48, 6.34, 8.06, Z_DECK_TOP + 0.01, Z_DECK_TOP + 0.055, mats["rough_wood"], c_shell, bevel=0.008)
    for sx in (-0.28, 0.28):
        make_box(f"ladder_rail_{sx:.2f}", sx - 0.03, sx + 0.03, 6.34, 6.42, Z_FLOOR, Z_DECK_TOP - 0.04, mats["rough_wood"], c_shell, bevel=0.006)
    for i in range(10):
        rz = Z_FLOOR + 0.20 + i * 0.23
        make_box(f"ladder_rung_{i}", -0.26, 0.26, 6.35, 6.41, rz - 0.02, rz + 0.02, mats["rough_wood"], c_shell, bevel=0.005)

    # Rough blockout props for remaining cellar zones (exact A3 footprints)
    # Central worktable (cellar.work_table)
    make_box("cellar.work_table_top", -0.90, 0.90, 8.55, 9.25, Z_FLOOR + 0.72, Z_FLOOR + 0.78, mats["rough_prop"], c_props, bevel=0.008)
    for lx in (-0.84, 0.84):
        for ly in (8.61, 9.19):
            make_box(f"work_table_leg_{lx:.2f}_{ly:.2f}", lx - 0.035, lx + 0.035, ly - 0.035, ly + 0.035, Z_FLOOR, Z_FLOOR + 0.72, mats["rough_prop"], c_props)
    # East tall costume trunk (cellar.trunk_tall, fits_a_person: 1.00 x 0.75 x 1.85 m)
    make_box("cellar.trunk_tall", 3.15, 3.92, 8.60, 9.60, Z_FLOOR, Z_FLOOR + 1.85, mats["rough_prop"], c_props, bevel=0.015)
    # East hat crate (cellar.crate_hats)
    make_box("cellar.crate_hats", 3.00, 3.85, 6.40, 7.20, Z_FLOOR, Z_FLOOR + 0.62, mats["rough_prop"], c_props, bevel=0.012)
    # Leaning painted backdrop roll along south-east wall (cellar.backdrop_roll)
    make_box("cellar.backdrop_roll", 1.10, 2.75, 5.32, 5.56, Z_FLOOR, Z_FLOOR + 1.65, mats["rough_prop"], c_props, bevel=0.01)
    # Damp clay floor brazier (cellar.floor_brazier)
    make_cyl("cellar.floor_brazier", (1.65, 7.65, Z_FLOOR + 0.18), 0.24, 0.36, mats["rough_prop"], c_props, segs=16)


def build_stage_deck_with_gaps(mats):
    """34 stage deck planks with 30 mm slits + 4 broken holes strictly outside stage carpet."""
    c_deck = ensure_col("Stage_Deck_And_Gaps")
    pitch = (DECK_X1 - DECK_X0) / NUM_PLANKS

    # Stage carpet above deck (blocks light cleanly over x=-2.35..2.35, y=5.60..8.70)
    make_box("stage_carpet_blocker", CARPET_X0, CARPET_X1, CARPET_Y0, CARPET_Y1, Z_DECK_TOP + 0.002, Z_DECK_TOP + 0.022, mats["carpet_under"], c_deck)

    for i in range(NUM_PLANKS):
        px0 = DECK_X0 + i * pitch
        px1 = px0 + pitch
        cx = 0.5 * (px0 + px1)

        # In finished NW corner use real weathered timber; elsewhere rough wood
        in_nw = (cx < FIN_X1 + 0.3)
        mat = mats["timber_rough"] if in_nw else mats["rough_wood"]

        # Inside carpet X span? Keep slit closed inside carpet Y, open outside carpet Y!
        overlaps_carpet_x = (px1 > CARPET_X0 and px0 < CARPET_X1)
        overlaps_trap_x = (px1 > TRAP_X0 and px0 < TRAP_X1)

        # Determine Y segments for this plank to cut out trapdoor & any broken hole
        y_cuts = [(DECK_Y0, DECK_Y1)]

        def subtract_y(segs, ya, yb):
            out = []
            for a, b in segs:
                if yb <= a or ya >= b:
                    out.append((a, b))
                else:
                    if a < ya:
                        out.append((a, ya))
                    if b > yb:
                        out.append((yb, b))
            return out

        if overlaps_trap_x:
            y_cuts = subtract_y(y_cuts, TRAP_Y0, TRAP_Y1)

        for hname, hx, hy, hwx, hwy in BROKEN_HOLES:
            if px1 > hx - hwx and px0 < hx + hwx:
                y_cuts = subtract_y(y_cuts, hy - hwy, hy + hwy)

        for seg_idx, (ya, yb) in enumerate(y_cuts):
            # Split around carpet Y if overlaps_carpet_x so uncovered north/south aprons still have 30 mm slits
            sub_segs = []
            if overlaps_carpet_x:
                if ya < CARPET_Y0:
                    sub_segs.append((ya, min(yb, CARPET_Y0), True))
                if yb > CARPET_Y0 and ya < CARPET_Y1:
                    sub_segs.append((max(ya, CARPET_Y0), min(yb, CARPET_Y1), False))
                if yb > CARPET_Y1:
                    sub_segs.append((max(ya, CARPET_Y1), yb, True))
            else:
                sub_segs.append((ya, yb, True))

            for k, (sa, sb, has_slit) in enumerate(sub_segs):
                if sb - sa < 0.02:
                    continue
                inset = 0.5 * SLIT_W if has_slit else 0.002
                make_box(
                    f"deck_plank_{i:02d}_{seg_idx}_{k}",
                    px0 + inset, px1 - inset, sa, sb,
                    Z_JOIST_TOP, Z_DECK_TOP,
                    mat, c_deck,
                    bevel=0.004 if in_nw else 0.0,
                    uv_scale=0.6,
                )

    # Jagged splintered wood teeth framing the NW broken-board hole (-2.70, 9.20)
    hx, hy = -2.70, 9.20
    splinters = [
        (hx - 0.09, hx - 0.04, hy - 0.17, hy - 0.10, 0.04),
        (hx + 0.03, hx + 0.09, hy + 0.09, hy + 0.17, -0.05),
        (hx - 0.08, hx - 0.03, hy + 0.08, hy + 0.16, 0.03),
    ]
    for idx, (x0, x1, y0, y1, dz) in enumerate(splinters):
        make_box(f"nw_hole_splinter_{idx}", x0, x1, y0, y1, Z_JOIST_TOP - 0.015, Z_DECK_TOP - 0.01, mats["timber_rough"], c_deck, bevel=0.003, uv_scale=1.5)

    # Stage standing lantern standing just north-west of the NW broken hole (clearly visible looking up, never blocking downward rays!)
    lx, ly = -2.76, 9.42
    lb = make_box("stage_lantern_base", lx - 0.13, lx + 0.13, ly - 0.13, ly + 0.13, Z_DECK_TOP, Z_DECK_TOP + 0.035, mats["timber_rough"], c_deck, bevel=0.005)
    body = make_box("stage_lantern_body", lx - 0.11, lx + 0.11, ly - 0.11, ly + 0.11, Z_DECK_TOP + 0.035, Z_DECK_TOP + 0.46, mats["lantern_paper"], c_deck, bevel=0.008)
    cap = make_box("stage_lantern_cap", lx - 0.15, lx + 0.15, ly - 0.15, ly + 0.15, Z_DECK_TOP + 0.46, Z_DECK_TOP + 0.51, mats["timber_rough"], c_deck, bevel=0.008)
    for o in (lb, body, cap):
        o.visible_shadow = False
    # Four slender timber lantern corner posts for crisp silhouette looking up
    for sx in (-0.115, 0.115):
        for sy in (-0.115, 0.115):
            p = make_box(f"stage_lantern_post_{sx:.2f}_{sy:.2f}", lx + sx - 0.012, lx + sx + 0.012, ly + sy - 0.012, ly + sy + 0.012, Z_DECK_TOP + 0.03, Z_DECK_TOP + 0.47, mats["timber_rough"], c_deck)
            p.visible_shadow = False
    # Subtle dark silhouette wooden shoes standing beside stage lantern above NW slits
    make_box("stage_shoe_hint_l", lx - 0.34, lx - 0.24, ly - 0.30, ly - 0.08, Z_DECK_TOP, Z_DECK_TOP + 0.09, mats["iron_rust"], c_deck, bevel=0.01)
    make_box("stage_shoe_hint_r", lx - 0.20, lx - 0.10, ly - 0.28, ly - 0.06, Z_DECK_TOP, Z_DECK_TOP + 0.09, mats["iron_rust"], c_deck, bevel=0.01)


def build_finished_nw_corner(mats):
    """Museum-grade finished NW corner: x = -4.00..-1.60, y = 7.80..10.30."""
    c_fin = ensure_col("Finished_NW_Corner")

    # 1. Damp stone walls with recessed damp plinth & individual chamfered quoins
    # West wall finished (y = 7.80..10.30)
    make_box("nw_wall_west_upper", X_MIN - WALL_T, X_MIN, FIN_Y0, Y_MAX, Z_FLOOR + 0.50, Z_JOIST_TOP, mats["stone_damp"], c_fin, bevel=0.012, uv_scale=0.55)
    make_box("nw_wall_west_plinth", X_MIN - WALL_T, X_MIN + 0.03, FIN_Y0, Y_MAX, Z_FLOOR, Z_FLOOR + 0.50, mats["stone_moss"], c_fin, bevel=0.012, uv_scale=0.65)
    # North wall finished (x = -4.00..-1.60), cut cleanly around well grate (x = -2.80..-2.10, z = -1.10..-0.10)
    make_box("nw_wall_north_left", X_MIN - WALL_T, -2.80, Y_MAX, Y_MAX + WALL_T, Z_FLOOR, Z_JOIST_TOP, mats["stone_damp"], c_fin, bevel=0.012, uv_scale=0.55)
    make_box("nw_wall_north_right", -2.10, FIN_X1, Y_MAX, Y_MAX + WALL_T, Z_FLOOR, Z_JOIST_TOP, mats["stone_damp"], c_fin, bevel=0.012, uv_scale=0.55)
    make_box("nw_wall_north_above_grate", -2.80, -2.10, Y_MAX, Y_MAX + WALL_T, -0.10, Z_JOIST_TOP, mats["stone_damp"], c_fin, bevel=0.012, uv_scale=0.55)
    make_box("nw_wall_north_below_grate", -2.80, -2.10, Y_MAX, Y_MAX + WALL_T, Z_FLOOR, -1.10, mats["stone_moss"], c_fin, bevel=0.012, uv_scale=0.65)
    # Damp mossy stone baseboard along north wall flanks
    make_box("nw_baseboard_n1", X_MIN, -2.80, Y_MAX - 0.03, Y_MAX, Z_FLOOR, Z_FLOOR + 0.34, mats["stone_moss"], c_fin, bevel=0.01, uv_scale=0.7)
    make_box("nw_baseboard_n2", -2.10, FIN_X1, Y_MAX - 0.03, Y_MAX, Z_FLOOR, Z_FLOOR + 0.34, mats["stone_moss"], c_fin, bevel=0.01, uv_scale=0.7)

    # Corner stone quoins at (-4.00, 10.30) for rich grazing lantern relief
    for qi in range(7):
        qz0 = Z_FLOOR + 0.06 + qi * 0.30
        qz1 = qz0 + 0.27
        long_x = 0.26 if (qi % 2 == 0) else 0.16
        long_y = 0.16 if (qi % 2 == 0) else 0.26
        make_box(f"nw_quoin_{qi}", X_MIN, X_MIN + long_x, Y_MAX - long_y, Y_MAX, qz0, qz1,
                 mats["stone_moss"] if qi < 2 else mats["stone_damp"], c_fin, bevel=0.014, uv_scale=0.8)

    # 2. Flagstone floor grid (5 x 5 slabs with recessed dark grout seams + organic glossy puddle under NW hole!)
    make_box("nw_subfloor_grout", X_MIN, FIN_X1, FIN_Y0, Y_MAX, Z_FLOOR - 0.12, Z_FLOOR - 0.012, mats["dark_throat"], c_fin)
    nx, ny = 5, 5
    dx = (FIN_X1 - X_MIN) / nx
    dy = (Y_MAX - FIN_Y0) / ny
    for ix in range(nx):
        for iy in range(ny):
            sx0 = X_MIN + ix * dx + 0.012
            sx1 = X_MIN + (ix + 1) * dx - 0.012
            sy0 = FIN_Y0 + iy * dy + 0.012
            sy1 = FIN_Y0 + (iy + 1) * dy - 0.012
            dz = ((ix * 7 + iy * 13) % 5 - 2) * 0.0025
            mat_tile = mats["stone_moss"] if (ix == 0 or iy == ny - 1) else mats["floor_wet"]
            make_box(f"nw_flagstone_{ix}_{iy}", sx0, sx1, sy0, sy1, Z_FLOOR - 0.04, Z_FLOOR + dz, mat_tile, c_fin, bevel=0.008, uv_scale=0.75)

    # Organic glossy puddle directly beneath the NW broken-board hole (-2.70, 9.20)
    bm_p = bmesh.new()
    pts = []
    for k in range(20):
        ang = 2.0 * math.pi * k / 20.0
        r = 0.42 + 0.10 * math.sin(3 * ang + 0.4) + 0.06 * math.cos(5 * ang)
        pts.append(bm_p.verts.new((-2.64 + r * 1.15 * math.cos(ang), 9.10 + r * 0.85 * math.sin(ang), Z_FLOOR + 0.004)))
    bm_p.faces.new(pts)
    bm_p.normal_update()
    me_p = bpy.data.meshes.new("nw_puddle")
    bm_p.to_mesh(me_p)
    bm_p.free()
    ob_p = bpy.data.objects.new("nw_puddle", me_p)
    ob_p.data.materials.append(mats["puddle"])
    link_obj(ob_p, c_fin)

    # 3. Finished weathered ceiling joists (y = 8.40 and y = 9.80 across NW bay) + wrought-iron hanger straps
    for jy in (8.40, 9.80):
        make_box(f"nw_joist_{jy:.2f}", X_MIN, FIN_X1, jy - 0.085, jy + 0.085, Z_JOIST_BOT, Z_JOIST_TOP, mats["timber_rough"], c_fin, bevel=0.012, uv_scale=0.75)
        # Wall iron hanger strap & bolts
        make_box(f"nw_joist_strap_{jy:.2f}", X_MIN + 0.01, X_MIN + 0.22, jy - 0.095, jy + 0.095, Z_JOIST_BOT - 0.01, Z_JOIST_BOT + 0.09, mats["iron_rust"], c_fin, bevel=0.004)
        # Timber corbel bracket under west end of joist
        make_box(f"nw_corbel_{jy:.2f}", X_MIN, X_MIN + 0.28, jy - 0.065, jy + 0.065, Z_JOIST_BOT - 0.16, Z_JOIST_BOT, mats["timber_rough"], c_fin, bevel=0.01)

    # 4. Sub-grade well grate (cellar.sump_grate: x = -2.80..-2.10, y = 10.30, z = -1.10..-0.10)
    # Stone lintel, sill, jambs, pitch-black throat receding 0.55 m north, and 7 rusted iron bars!
    make_box("grate_sill", -2.88, -2.02, Y_MAX - 0.06, Y_MAX + 0.36, -1.18, -1.10, mats["stone_moss"], c_fin, bevel=0.012)
    make_box("grate_lintel", -2.88, -2.02, Y_MAX - 0.06, Y_MAX + 0.36, -0.10, 0.02, mats["stone_damp"], c_fin, bevel=0.012)
    make_box("grate_jamb_l", -2.88, -2.80, Y_MAX - 0.04, Y_MAX + 0.36, -1.10, -0.10, mats["stone_damp"], c_fin, bevel=0.01)
    make_box("grate_jamb_r", -2.10, -2.02, Y_MAX - 0.04, Y_MAX + 0.36, -1.10, -0.10, mats["stone_damp"], c_fin, bevel=0.01)
    # Deep dark culvert throat behind bars
    make_box("grate_throat_back", -2.85, -2.05, Y_MAX + 0.42, Y_MAX + 0.48, -1.15, -0.05, mats["dark_throat"], c_fin)
    make_box("grate_throat_bot", -2.85, -2.05, Y_MAX + 0.02, Y_MAX + 0.44, -1.16, -1.10, mats["dark_throat"], c_fin)
    make_box("grate_throat_top", -2.85, -2.05, Y_MAX + 0.02, Y_MAX + 0.44, -0.10, -0.04, mats["dark_throat"], c_fin)
    # Rusted wrought-iron grate frame + 7 vertical bars + 2 crossbars
    for bi in range(7):
        bx = -2.74 + bi * 0.097
        make_cyl(f"cellar.sump_grate_bar_{bi}", (bx, Y_MAX + 0.04, -0.60), 0.013, 0.98, mats["iron_rust"], c_fin, segs=10)
    for bz in (-0.86, -0.34):
        make_box(f"cellar.sump_grate_cross_{bz:.2f}", -2.80, -2.10, Y_MAX + 0.01, Y_MAX + 0.07, bz - 0.018, bz + 0.018, mats["iron_rust"], c_fin, bevel=0.004)

    # 5. Pond sluice valve & cast-iron pipe (cellar.pond_valve on west wall at y = 8.20, z = -0.68)
    vy, vz = 8.22, -0.68
    # Stone culvert collar & drainage trough at base
    make_box("sluice_collar", X_MIN, X_MIN + 0.09, vy - 0.28, vy + 0.28, vz - 0.28, vz + 0.28, mats["stone_moss"], c_fin, bevel=0.014)
    make_cyl("sluice_pipe", (X_MIN + 0.14, vy, vz), 0.075, 0.28, mats["iron_rust"], c_fin, segs=18, rot=(0, math.pi / 2, 0))
    make_cyl("sluice_flange", (X_MIN + 0.11, vy, vz), 0.115, 0.035, mats["iron_rust"], c_fin, segs=18, rot=(0, math.pi / 2, 0))
    make_cyl("sluice_stem", (X_MIN + 0.27, vy, vz), 0.022, 0.14, mats["iron_rust"], c_fin, segs=12, rot=(0, math.pi / 2, 0))
    # 6-spoke wrought-iron handwheel
    make_torus("cellar.pond_valve_rim", (X_MIN + 0.34, vy, vz), 0.19, 0.018, mats["iron_rust"], c_fin, rot=(0, math.pi / 2, 0))
    for si in range(6):
        ang = si * math.pi / 3.0
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=8, radius1=0.010, radius2=0.010, depth=0.37)
        m = Matrix.Translation((X_MIN + 0.34, vy, vz)) @ Euler((ang, 0, 0), "XYZ").to_matrix().to_4x4()
        bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
        bm.normal_update()
        set_box_uv(bm, 2.0)
        mesh = bpy.data.meshes.new(f"valve_spoke_{si}")
        bm.to_mesh(mesh)
        bm.free()
        obj = bpy.data.objects.new(f"valve_spoke_{si}", mesh)
        obj.data.materials.append(mats["iron_rust"])
        link_obj(obj, c_fin)
    # Resting iron sluice wrench (cellar.valve_key) leaning beneath valve
    make_cyl("cellar.valve_key", (X_MIN + 0.16, vy + 0.34, Z_FLOOR + 0.28), 0.014, 0.56, mats["iron_rust"], c_fin, segs=10, rot=(0.24, 0.16, 0))

    # 6. West wall oil sconce (cellar.sconce_w at y = 9.05, z = 0.05)
    make_box("sconce_w_plate", X_MIN, X_MIN + 0.03, 8.99, 9.11, -0.05, 0.16, mats["iron_rust"], c_fin, bevel=0.005)
    make_box("sconce_w_arm", X_MIN + 0.02, X_MIN + 0.18, 9.035, 9.065, -0.02, 0.01, mats["iron_rust"], c_fin, bevel=0.003)
    make_cyl("sconce_w_cup", (X_MIN + 0.17, 9.05, 0.03), 0.048, 0.045, mats["iron_rust"], c_fin, segs=14)

    # 7. Planked wooden puppet prop crate (cellar.crate_puppets: x=-3.68..-2.96, y=9.25..9.88, z=-1.40..-0.86)
    cx0, cx1, cy0, cy1, cz0, cz1 = -3.68, -2.96, 9.25, 9.88, Z_FLOOR, Z_FLOOR + 0.54
    # Main body + recessed horizontal plank slats & corner battens
    make_box("cellar.crate_puppets_core", cx0 + 0.02, cx1 - 0.02, cy0 + 0.02, cy1 - 0.02, cz0 + 0.02, cz1 - 0.04, mats["crate_wood"], c_fin, bevel=0.006, uv_scale=1.1)
    for pi in range(4):
        pz0 = cz0 + 0.02 + pi * 0.125
        pz1 = pz0 + 0.115
        make_box(f"crate_plank_s_{pi}", cx0, cx1, cy0, cy0 + 0.025, pz0, pz1, mats["crate_wood"], c_fin, bevel=0.004, uv_scale=1.2)
        make_box(f"crate_plank_e_{pi}", cx1 - 0.025, cx1, cy0, cy1, pz0, pz1, mats["crate_wood"], c_fin, bevel=0.004, uv_scale=1.2)
    # Corner battens & iron straps
    for bx in (cx0, cx1 - 0.05):
        for by in (cy0, cy1 - 0.05):
            make_box(f"crate_post_{bx:.2f}_{by:.2f}", bx, bx + 0.05, by, by + 0.05, cz0, cz1 - 0.03, mats["timber_rough"], c_fin, bevel=0.005)
    # Slightly askew wooden lid (suggesting somebody opened it)
    lid = make_box("cellar.crate_puppets_lid", cx0 - 0.01, cx1 + 0.01, cy0 - 0.01, cy1 + 0.01, cz1 - 0.03, cz1 + 0.015, mats["crate_wood"], c_fin, bevel=0.006, uv_scale=1.1)
    lid.location = (0.0, 0.0, 0.0)
    # Iron front clasp on crate
    make_box("crate_iron_clasp", 0.5 * (cx0 + cx1) - 0.035, 0.5 * (cx0 + cx1) + 0.035, cy0 - 0.012, cy0 + 0.005, cz1 - 0.10, cz1 + 0.01, mats["iron_rust"], c_fin, bevel=0.003)

    # 8. Coiled hemp rope (hessian_230) stacked on crate corner + chipped white greasepaint jar (cellar.paint_jar)
    for ri in range(3):
        make_torus(f"nw_rope_coil_{ri}", (-3.18, 9.48, cz1 + 0.035 + ri * 0.032), 0.13 - ri * 0.015, 0.018, mats["rope_hessian"], c_fin, major_seg=24, minor_seg=10)
    make_cyl("cellar.paint_jar_body", (-3.48, 9.46, cz1 + 0.085), 0.055, 0.14, mats["jar_clay"], c_fin, segs=18)
    make_cyl("cellar.paint_jar_neck", (-3.48, 9.46, cz1 + 0.165), 0.036, 0.03, mats["jar_clay"], c_fin, segs=16)


def setup_lighting_and_world():
    c_light = ensure_col("Lights")

    # Pitch-dark damp underground world (tiny cool bounce so shadowed blockout remains readable)
    world = bpy.data.worlds.new("CellarWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.010, 0.013, 0.018, 1.0)
    bg.inputs["Strength"].default_value = 0.25

    def add_point(name, loc, energy, color, radius=0.05):
        ld = bpy.data.lights.new(name, type="POINT")
        ld.energy = energy
        ld.color = color
        ld.shadow_soft_size = radius
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        link_obj(lo, c_light)
        return lo

    # 1. Stage lantern ABOVE the deck planks at (-2.72, 9.28, 1.32) — throws crisp golden bars through 30 mm slits & NW hole!
    add_point("stage_lantern_nw_above", (-2.72, 9.28, 1.32), 950.0, (1.0, 0.54, 0.16), radius=0.025)
    # Second softer stage lantern above east/north slits so east ceiling slits also glow faintly
    add_point("stage_lantern_ne_above", (2.60, 9.10, 1.30), 260.0, (1.0, 0.58, 0.22), radius=0.04)

    # 2. Cool faint moonlight outside the north upright arch door (peeking through crack)
    add_point("moon_outside_arch", (0.25, 11.25, 0.35), 65.0, (0.45, 0.62, 0.95), radius=0.15)

    # 3. Handheld player lantern (repositioned per camera view before rendering!)
    hand = add_point("player_hand_lantern", (-0.65, 7.65, -0.10), 65.0, (1.0, 0.66, 0.30), radius=0.06)
    return hand


def configure_cycles(samples=64, width=1280, height=720):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 6
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 2
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = 0.55


def point_camera(cam, eye, target, lens=24.0):
    cam.location = Vector(eye)
    direction = Vector(target) - Vector(eye)
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lens
    cam.data.clip_start = 0.05
    cam.data.clip_end = 50.0


def render_views(out_dir, pic_dir, hand_lamp, which, samples=64):
    c_cam = ensure_col("Cameras")
    cam_data = bpy.data.cameras.new("CellarCam")
    cam = bpy.data.objects.new("CellarCam", cam_data)
    link_obj(cam, c_cam)
    bpy.context.scene.camera = cam

    views = {
        # 1. From the trapdoor foot looking NW toward the finished corner, well grate, valve, crate & ceiling gaps
        "view_trapdoor": {
            "eye": (-0.25, 7.65, 0.10),
            "target": (-3.05, 9.35, -0.52),
            "lens": 22.0,
            "lamp": (-0.75, 7.85, 0.00),
            "lamp_energy": 68.0,
        },
        # 2. From the north arch looking S-SW across the whole cellar (trapdoor ladder, split y=7 beam, finished NW corner on right)
        "view_arch": {
            "eye": (0.12, 10.22, 0.14),
            "target": (-1.30, 7.50, -0.45),
            "lens": 21.0,
            "lamp": (0.35, 9.75, -0.05),
            "lamp_energy": 88.0,
        },
        # 3. Standing in the finished NW corner looking steeply UP at the 30 mm slits & jagged broken hole with the glowing stage lantern above!
        "view_gaps": {
            "eye": (-2.55, 8.68, -0.35),
            "target": (-2.74, 9.34, 1.15),
            "lens": 20.0,
            "lamp": (-2.15, 8.55, -0.55),
            "lamp_energy": 34.0,
        },
    }

    configure_cycles(samples=samples)
    os.makedirs(pic_dir, exist_ok=True)
    targets = list(views.keys()) if which == "all" else [w.strip() for w in which.split(",") if w.strip()]
    for name in targets:
        v = views[name]
        point_camera(cam, v["eye"], v["target"], lens=v["lens"])
        hand_lamp.location = Vector(v["lamp"])
        hand_lamp.data.energy = v["lamp_energy"]
        out_png = os.path.join(pic_dir, f"{name}.png")
        bpy.context.scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print(f"RENDERED: {out_png}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--scans", default="/tmp/cellar_scans", help="Folder with Poly Haven CC0 scan folders")
    ap.add_argument("--out", default="/tmp/cellar_out", help="Output folder outside repo for .blend")
    ap.add_argument("--pics", default=None, help="Output folder for PNG renders (default: script folder)")
    ap.add_argument("--render", default="none", help="'all', comma list, or 'none'")
    ap.add_argument("--samples", type=int, default=64)
    args = ap.parse_args()

    clear_scene()
    mats = build_materials(args.scans)
    build_shell_and_blockout(mats)
    build_stage_deck_with_gaps(mats)
    build_finished_nw_corner(mats)
    hand_lamp = setup_lighting_and_world()

    os.makedirs(args.out, exist_ok=True)
    blend_path = os.path.join(args.out, "cellar_sample.blend")
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"SAVED: {blend_path}")

    if args.render != "none":
        pic_dir = args.pics or os.path.dirname(os.path.abspath(__file__))
        render_views(args.out, pic_dir, hand_lamp, args.render, samples=args.samples)


if __name__ == "__main__":
    main()
