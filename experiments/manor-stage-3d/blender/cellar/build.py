"""Cellar under the Opera Stage (台下地窖) — Whole room (Round Four B5).

Built to the accepted plan (antigravity-cellar-plan.md, 722a54b) with all four
Round Three review repairs:
  1. Darker, more uneven stone courses with varied course heights, crumbling
     recessed mortar joints, and far less green moss.
  2. Family-house aged timber materials (post, frame, rafter, door_wood,
     ceiling_board, plank, panel_dark) for all posts, beams, joists, ceiling
     planks, ladder, and doors (no pinkish smooth wood).
  3. Traditional Chinese wooden pond sluice board sliding in carved stone
     grooves on the west wall, lifted by a timber-and-iron windlass with crank
     (replaces the factory iron valve).
  4. Jagged splintered grain breaks around all four broken ceiling holes
     (no sawn rectangular cutouts).

Strict boundary: interior x = -4.00..4.00, y = 5.25..10.30, north upright arch
passage y = 10.30..10.94 (nothing built in the back yard beyond y = 10.94).

Usage:
  P build.py --tex /tmp/fh_tex --out /tmp/cellar_out
"""

import argparse
import math
import os
import sys
import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
BLENDER_ROOT = os.path.dirname(HERE)
if BLENDER_ROOT not in sys.path:
    sys.path.insert(0, BLENDER_ROOT)

from opera_stage.kit import Builder, Geo, S, T, Rx, Ry, Rz, ball, extrude, join, rbox, revolve, sheet, tube
from family_house import surfaces
from family_house.wear import chunk, column, hewn, slab
from family_house.furniture import room_in, turn_about, r4

PI = math.pi

# ---- Exact courtyard-axis measures from plan (722a54b) ----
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
SLIT_W = 0.030

# Stage carpet (opaque above deck; all slits & broken holes stay strictly outside!)
CARPET_X0, CARPET_X1 = -2.35, 2.35
CARPET_Y0, CARPET_Y1 = 5.60, 8.70

# Four broken-board holes strictly outside carpet: (name, cx, cy, hx, hy)
BROKEN_HOLES = [
    ("nw_hole", -2.70, 9.20, 0.06, 0.15),
    ("ne_hole",  2.75, 9.15, 0.055, 0.14),
    ("w_hole",  -3.10, 7.10, 0.055, 0.12),
    ("e_hole",   3.10, 7.35, 0.06, 0.13),
]

# Trapdoor shaft
TRAP_X0, TRAP_X1 = -0.50, 0.50
TRAP_Y0, TRAP_Y1 = 6.30, 8.10

# North upright arch & door (strictly y <= 10.94; nothing in back yard!)
ARCH_X0, ARCH_X1 = -0.60, 0.60
ARCH_Y0, ARCH_Y1 = 10.30, 10.94
ARCH_Z_TOP = 0.765

# Sump grate recess in north wall aligned with family_house well (x = -2.45)
SUMP_X0, SUMP_X1 = -2.74, -2.16
SUMP_Z0, SUMP_Z1 = -1.12, -0.40

# Loose brick recess in south wall
BRICK_X0, BRICK_X1 = 1.46, 1.84
BRICK_Z0, BRICK_Z1 = -0.92, -0.64

# Varied stone course heights (uneven vernacular masonry, summing ~2.43 m)
COURSE_HS = [0.27, 0.19, 0.25, 0.17, 0.26, 0.21, 0.28, 0.18, 0.24, 0.17, 0.22]


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system = "METRIC"
    bpy.context.scene.unit_settings.scale_length = 1.0


def ensure_col(name, parent=None):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    (parent or bpy.context.scene.collection).children.link(col)
    return col


def stone_mat_for_z(z, along=0.0, leak_boost=0.0, rng=None):
    """Dark uneven stone tones with subtle dampness near the bottom and sluice (much less green)."""
    jitter = float(rng.uniform(-0.22, 0.22)) if rng is not None else 0.0
    ze = z + jitter - leak_boost - 0.13 * math.sin(along * 1.35 + 0.5)
    if ze < -1.06:
        return "cellar_stone_wet"
    if ze < -0.44:
        return "cellar_stone_damp"
    if rng is not None and rng.random() < 0.28:
        return "cellar_stone_pale"
    return "cellar_stone_dry"


def _add_wall_courses(b, rng, axis, coord, u_min, u_max, cutouts, leak_fn, flip=False):
    """Build laid uneven running-bond stone courses along one full cellar wall.
    axis: 'x' (wall runs along X at y=coord) or 'y' (wall runs along Y at x=coord).
    cutouts: list of (u0, u1, z0, z1) rectangular openings to leave clear.
    """
    z_cur = Z_FLOOR - 0.03
    for c_idx, ch in enumerate(COURSE_HS):
        z0 = z_cur
        z1 = min(z_cur + ch, Z_JOIST_TOP + 0.02)
        z_cur = z1
        if z1 - z0 < 0.08:
            break
        zc = 0.5 * (z0 + z1)
        # Crumbling wider mortar joints on select lower/mid courses
        joint_v = float(rng.uniform(0.011, 0.019))
        bh = (z1 - z0) - joint_v

        u = u_min + (0.28 if c_idx % 2 else 0.0)
        spans = []
        if c_idx % 2:
            spans.append((u_min, min(u_min + 0.28, u_max)))
        while u < u_max - 0.06:
            step = float(rng.uniform(0.46, 0.72))
            u1 = min(u + step, u_max)
            if u1 - u >= 0.16:
                spans.append((u, u1))
            elif spans:
                spans[-1] = (spans[-1][0], u1)
            u = u1

        for ua, ub in spans:
            # Clip against cutouts (archway, sump niche, loose brick recess)
            pieces = [(ua, ub)]
            for cu0, cu1, cz0, cz1 in cutouts:
                if z1 <= cz0 + 0.01 or z0 >= cz1 - 0.01:
                    continue
                nxt = []
                for pa, pb in pieces:
                    if pb <= cu0 + 0.01 or pa >= cu1 - 0.01:
                        nxt.append((pa, pb))
                    else:
                        if pa < cu0 - 0.08:
                            nxt.append((pa, cu0))
                        if pb > cu1 + 0.08:
                            nxt.append((cu1, pb))
                pieces = nxt

            for pa, pb in pieces:
                joint_h = float(rng.uniform(0.012, 0.022))
                bw = (pb - pa) - joint_h
                if bw < 0.10:
                    continue
                um = 0.5 * (pa + pb)
                # Occasional crumbling recessed stone block
                crumble = rng.random() < 0.14
                depth_jit = float(rng.normal(-0.008 if crumble else 0.0, 0.0065))
                if flip:
                    depth_jit = -depth_jit
                g = slab(bw, bh, 0.058, ch=0.009, chip=0.58 if crumble else 0.44,
                         crack=0.09 if (bw > 0.42 and rng.random() < 0.45) else 0.0,
                         size=0.72, step=0.28)
                if axis == "y":
                    # West wall (x=-4, +X face) or East wall (x=+4, -X face)
                    x_pos = coord + (depth_jit if coord < 0 else -depth_jit)
                    M = T(x_pos, um, zc) @ Ry(PI / 2 if coord < 0 else -PI / 2) @ Rz(PI / 2)
                else:
                    # North wall (y=10.3, -Y face) or South wall (y=5.25, +Y face)
                    y_pos = coord + (depth_jit if coord > 7.5 else -depth_jit)
                    M = T(um, y_pos, zc) @ Rx(PI / 2 if coord > 7.5 else -PI / 2)
                mat = stone_mat_for_z(zc, um, leak_fn(um), rng)
                k = float(rng.uniform(0.08, 0.94))
                for piece in g:
                    b.add(piece, mat, M, rnd=k)


def build_masonry(coll):
    """All four cellar walls in dark uneven coursed stone with recessed crumbling mortar & recesses."""
    rng = np.random.default_rng(1042)
    b = Builder("cellar_masonry")

    h = Z_JOIST_TOP - Z_FLOOR
    zc = 0.5 * (Z_FLOOR + Z_JOIST_TOP)

    # Recessed dark mortar backing behind all four walls (stays strictly within y <= 10.94!)
    b.add(rbox(0.08, Y_MAX - Y_MIN + 0.16, h + 0.14, 0.002), "cellar_mortar",
          T(X_MIN - 0.068, 0.5 * (Y_MIN + Y_MAX), zc))
    b.add(rbox(0.08, Y_MAX - Y_MIN + 0.16, h + 0.14, 0.002), "cellar_mortar",
          T(X_MAX + 0.068, 0.5 * (Y_MIN + Y_MAX), zc))

    # South mortar backing with cutout behind loose_brick recess (recess back at y = 5.02)
    b.add(rbox(BRICK_X0 - (X_MIN - 0.08), 0.08, h + 0.14, 0.002), "cellar_mortar",
          T(0.5 * (X_MIN - 0.08 + BRICK_X0), Y_MIN - 0.068, zc))
    b.add(rbox((X_MAX + 0.08) - BRICK_X1, 0.08, h + 0.14, 0.002), "cellar_mortar",
          T(0.5 * (BRICK_X1 + X_MAX + 0.08), Y_MIN - 0.068, zc))
    b.add(rbox(BRICK_X1 - BRICK_X0 + 0.04, 0.08, BRICK_Z0 - (Z_FLOOR - 0.06), 0.002), "cellar_mortar",
          T(0.5 * (BRICK_X0 + BRICK_X1), Y_MIN - 0.068, 0.5 * (Z_FLOOR - 0.06 + BRICK_Z0)))
    b.add(rbox(BRICK_X1 - BRICK_X0 + 0.04, 0.08, (Z_JOIST_TOP + 0.08) - BRICK_Z1, 0.002), "cellar_mortar",
          T(0.5 * (BRICK_X0 + BRICK_X1), Y_MIN - 0.068, 0.5 * (BRICK_Z1 + Z_JOIST_TOP + 0.08)))
    # Loose-brick stone cavity lining (y = 5.02..5.24, x = 1.44..1.86, z = -0.94..-0.62)
    b.add(rbox(0.46, 0.05, 0.36, 0.002), "cellar_mortar", T(0.5 * (BRICK_X0 + BRICK_X1), 5.00, 0.5 * (BRICK_Z0 + BRICK_Z1)))
    b.add(rbox(0.44, 0.24, 0.03, 0.002), "cellar_stone_damp", T(0.5 * (BRICK_X0 + BRICK_X1), 5.13, BRICK_Z0 - 0.015))
    b.add(rbox(0.44, 0.24, 0.03, 0.002), "cellar_stone_damp", T(0.5 * (BRICK_X0 + BRICK_X1), 5.13, BRICK_Z1 + 0.015))
    for sx in (BRICK_X0 - 0.015, BRICK_X1 + 0.015):
        b.add(rbox(0.03, 0.24, BRICK_Z1 - BRICK_Z0 + 0.04, 0.002), "cellar_stone_damp",
              T(sx, 5.13, 0.5 * (BRICK_Z0 + BRICK_Z1)))

    # North mortar backing split around sump grate recess AND north arch doorway (y <= 10.94!)
    b.add(rbox(SUMP_X0 - (X_MIN - 0.08), 0.08, h + 0.14, 0.002), "cellar_mortar",
          T(0.5 * (X_MIN - 0.08 + SUMP_X0), Y_MAX + 0.068, zc))
    b.add(rbox(ARCH_X0 - SUMP_X1, 0.08, h + 0.14, 0.002), "cellar_mortar",
          T(0.5 * (SUMP_X1 + ARCH_X0), Y_MAX + 0.068, zc))
    b.add(rbox(SUMP_X1 - SUMP_X0 + 0.04, 0.08, SUMP_Z0 - (Z_FLOOR - 0.06), 0.002), "cellar_mortar",
          T(0.5 * (SUMP_X0 + SUMP_X1), Y_MAX + 0.068, 0.5 * (Z_FLOOR - 0.06 + SUMP_Z0)))
    b.add(rbox(SUMP_X1 - SUMP_X0 + 0.04, 0.08, (Z_JOIST_TOP + 0.08) - SUMP_Z1, 0.002), "cellar_mortar",
          T(0.5 * (SUMP_X0 + SUMP_X1), Y_MAX + 0.068, 0.5 * (SUMP_Z1 + Z_JOIST_TOP + 0.08)))
    b.add(rbox((X_MAX + 0.08) - ARCH_X1, 0.08, h + 0.14, 0.002), "cellar_mortar",
          T(0.5 * (ARCH_X1 + X_MAX + 0.08), Y_MAX + 0.068, zc))

    # Sump grate stone culvert niche (x = -2.74..-2.16, y = 10.28..10.58, z = -1.12..-0.40)
    b.add(rbox(0.66, 0.06, 0.78, 0.002), "cellar_mortar", T(-2.45, 10.60, 0.5 * (SUMP_Z0 + SUMP_Z1)))
    b.add(rbox(0.62, 0.34, 0.04, 0.003), "cellar_stone_wet", T(-2.45, 10.44, SUMP_Z0 - 0.02))
    b.add(rbox(0.62, 0.34, 0.05, 0.003), "cellar_stone_damp", T(-2.45, 10.44, SUMP_Z1 + 0.025))
    for sx in (SUMP_X0 - 0.025, SUMP_X1 + 0.025):
        b.add(rbox(0.05, 0.34, SUMP_Z1 - SUMP_Z0 + 0.06, 0.003), "cellar_stone_wet",
              T(sx, 10.44, 0.5 * (SUMP_Z0 + SUMP_Z1)))

    # Solid outer envelope walls behind mortar so light never leaks from outside (strictly y <= 10.94)
    b.add(rbox(0.24, Y_MAX - Y_MIN + 0.6, h + 0.2, 0.002), "soot", T(X_MIN - 0.24, 0.5 * (Y_MIN + Y_MAX), zc))
    b.add(rbox(0.24, Y_MAX - Y_MIN + 0.6, h + 0.2, 0.002), "soot", T(X_MAX + 0.24, 0.5 * (Y_MIN + Y_MAX), zc))
    b.add(rbox(X_MAX - X_MIN + 0.6, 0.24, h + 0.2, 0.002), "soot", T(0.0, Y_MIN - 0.32, zc))
    b.add(rbox(ARCH_X0 - (X_MIN - 0.3), 0.22, h + 0.2, 0.002), "soot", T(0.5 * (X_MIN - 0.3 + ARCH_X0), 10.76, zc))
    b.add(rbox((X_MAX + 0.3) - ARCH_X1, 0.22, h + 0.2, 0.002), "soot", T(0.5 * (ARCH_X1 + X_MAX + 0.3), 10.76, zc))

    # Laid uneven stone courses on ALL FOUR WALLS
    _add_wall_courses(b, rng, "y", X_MIN, Y_MIN, Y_MAX, [],
                      lambda y: 0.36 * math.exp(-((y - 7.95) / 1.1) ** 2))
    _add_wall_courses(b, rng, "y", X_MAX, Y_MIN, Y_MAX, [],
                      lambda y: 0.14 * math.exp(-((y - 8.50) / 1.8) ** 2))
    _add_wall_courses(b, rng, "x", Y_MAX, X_MIN, X_MAX,
                      [(SUMP_X0, SUMP_X1, SUMP_Z0, SUMP_Z1), (ARCH_X0, ARCH_X1, Z_FLOOR - 0.05, ARCH_Z_TOP)],
                      lambda x: 0.24 * math.exp(-((x + 2.8) / 1.4) ** 2))
    _add_wall_courses(b, rng, "x", Y_MIN, X_MIN, X_MAX,
                      [(BRICK_X0, BRICK_X1, BRICK_Z0, BRICK_Z1)],
                      lambda x: 0.12 * math.exp(-((x + 3.2) / 1.5) ** 2))

    # North upright stone arch tunnel (y = 10.30..10.94, clear opening x = -0.60..0.60, z = -1.40..0.765)
    arch_d = ARCH_Y1 - ARCH_Y0
    arch_yc = 0.5 * (ARCH_Y0 + ARCH_Y1)
    # Stone lintel & jambs framing the upright arch cleanly inside y <= 10.94
    b.add(rbox(1.48, arch_d, Z_JOIST_TOP - ARCH_Z_TOP + 0.02, 0.006), "cellar_stone_damp",
          T(0.0, arch_yc, 0.5 * (ARCH_Z_TOP + Z_JOIST_TOP) + 0.01))
    for sx in (-1, 1):
        for z_seg in np.linspace(Z_FLOOR + 0.18, ARCH_Z_TOP - 0.18, 6):
            b.add(rbox(0.14, arch_d - 0.01, 0.34, 0.006), "cellar_stone_damp",
                  T(sx * (0.60 + 0.07), arch_yc, float(z_seg)), rnd=float(rng.uniform(0.2, 0.8)))
    # Dark outer backdrop sheet at y = 10.935 behind arch door so open door shows dark night yard (not grey void)
    b.add(rbox(1.36, 0.01, ARCH_Z_TOP - Z_FLOOR + 0.06, 0.001), "soot",
          T(0.0, 10.935, 0.5 * (Z_FLOOR + ARCH_Z_TOP)))

    # Fallen mortar & limestone rubble tucked tight against all four wall bases (outside W.room > 0.10!)
    rubble_spots = [
        (-3.93, 6.20), (-3.92, 8.62), (-3.93, 9.25), (-3.72, 10.22),
        (-1.60, 10.22), (0.72, 10.22), (3.45, 10.22), (3.92, 9.35),
        (3.92, 5.55), (0.60, 5.31), (-0.85, 5.31), (-3.55, 5.31),
    ]
    for cx, cy in rubble_spots:
        for _ in range(3):
            s = float(rng.uniform(0.014, 0.032))
            dx, dy = float(rng.uniform(-0.04, 0.04)), float(rng.uniform(-0.04, 0.04))
            b.add(chunk(s, seg=6, rings=3, flat=0.55), "cellar_stone_wet",
                  T(cx + dx, cy + dy, Z_FLOOR + s * 0.25), Rz(float(rng.uniform(0, 2 * PI))), rnd=float(rng.random()))

    b.build(coll)


def build_floor_and_water(coll):
    """Full-cellar worn flagstones with recessed joints and dark glossy water pooling near the sluice & NW hole."""
    rng = np.random.default_rng(2088)
    bf = Builder("cellar_floor")
    bw = Builder("cellar_water")

    # Damp dark mud/mortar bed beneath all floor joints (includes arch threshold strictly within y <= 10.94)
    bf.add(rbox(X_MAX - X_MIN + 0.20, Y_MAX - Y_MIN + 0.20, 0.03, 0.002), "soil",
           T(0.0, 0.5 * (Y_MIN + Y_MAX), Z_FLOOR - 0.034))
    bf.add(rbox(1.36, ARCH_Y1 - ARCH_Y0 - 0.02, 0.04, 0.003), "cellar_flag_dry",
           T(0.0, 0.5 * (ARCH_Y0 + ARCH_Y1) - 0.01, Z_FLOOR - 0.02))

    # Drip puddle basin centered near sluice culvert & NW broken hole
    px, py = -3.15, 8.35

    def floor_sag(x, y):
        d2 = ((x - px) / 0.85) ** 2 + ((y - py) / 0.90) ** 2
        return -0.007 * math.exp(-d2)

    row_d = 0.56
    col_w = 0.68
    joint = 0.018
    y = Y_MIN
    r_idx = 0
    while y < Y_MAX - 0.05:
        y1 = min(y + row_d, Y_MAX)
        sd = (y1 - y) - joint
        x = X_MIN + (0.30 if r_idx % 2 else 0.0)
        if r_idx % 2:
            sw0 = 0.30 - joint
            cx0, cy0 = X_MIN + 0.15, 0.5 * (y + y1)
            dist = math.hypot(cx0 - px, cy0 - py)
            mat = "cellar_flag_wet" if dist < 1.55 else "cellar_flag_dry"
            for piece in slab(sw0, sd, 0.038, ch=0.006, chip=0.38, crack=0.0, size=0.70, step=0.32):
                bf.add(piece, mat, T(cx0, cy0, Z_FLOOR + floor_sag(cx0, cy0) + float(rng.normal(0, 0.0014))),
                       rnd=float(rng.uniform(0.15, 0.90)))
        while x < X_MAX - 0.05:
            x1 = min(x + col_w, X_MAX)
            sw = (x1 - x) - joint
            if sw < 0.14:
                break
            cx, cy = 0.5 * (x + x1), 0.5 * (y + y1)
            dist = math.hypot(cx - px, cy - py)
            mat = "cellar_flag_wet" if dist < 1.55 else "cellar_flag_dry"
            z_top = Z_FLOOR + floor_sag(cx, cy) + float(rng.normal(0, 0.0015))
            k = float(rng.uniform(0.12, 0.92))
            for piece in slab(sw, sd, 0.038, ch=0.006, chip=0.40, crack=0.10 if (sw > 0.48 and rng.random() < 0.35) else 0.0,
                              size=0.72, step=0.32):
                bf.add(piece, mat, T(cx, cy, z_top), rnd=k)
            x = x1
        y = y1
        r_idx += 1

    # Mirror-gloss water film sitting INSIDE the recessed joints around the west sluice & NW drip zone
    water_z = Z_FLOOR - 0.0095
    g_water = sheet(
        lambda U, V: (
            -3.98 + U * 2.45,
            7.20 + V * 2.65,
            np.full_like(U, water_z),
        ),
        10, 10,
    )
    bw.add(g_water, "cellar_water")

    bf.build(coll)
    bw.build(coll)


def _splinter_end(b, rng, x0, x1, y_edge, sign_y, z_bot, z_top):
    """Build jagged broken-along-the-grain plank splinters anchored into the plank end (no floating faces)."""
    w = x1 - x0
    n_teeth = max(4, int(round(w / 0.026)))
    tw = w / n_teeth
    for i in range(n_teeth):
        tx0 = x0 + i * tw + 0.001
        tx1 = x0 + (i + 1) * tw - 0.001
        tw_i = max(0.010, tx1 - tx0)
        txm = 0.5 * (tx0 + tx1)
        length = float(rng.uniform(0.035, 0.105))
        anchor = 0.030  # overlaps solidly back into plank end
        total_len = length + anchor
        th = (z_top - z_bot) * float(rng.uniform(0.45, 0.85))
        # Solid tapered splinter box anchored back into board edge
        ym = y_edge + sign_y * (0.5 * length - 0.5 * anchor)
        droop = float(rng.uniform(0.01, 0.09)) * (-sign_y)
        b.add(rbox(tw_i * float(rng.uniform(0.55, 0.92)), total_len, th, 0.002),
              "split_wood" if i % 2 else "ceiling_board",
              T(txm, ym, z_bot + 0.5 * th + 0.004) @ Rx(droop),
              rnd=float(rng.uniform(0.2, 0.85)))


def build_ceiling_and_structure(coll):
    """House-wood joists, split mid-joist + trapdoor trimmers, corner posts, ladder, and splintered stage deck."""
    rng = np.random.default_rng(3099)
    bc = Builder("cellar_ceiling")
    bs = Builder("cellar_structure")

    jh = Z_JOIST_TOP - Z_JOIST_BOT  # 0.20 m
    jzc = 0.5 * (Z_JOIST_BOT + Z_JOIST_TOP)

    # Full E-W joists (family_house `rafter` material — dark aged timber, NOT pink!)
    for jy in (5.60, 8.40, 9.80):
        bc.add(hewn(8.04, 0.15, jh, 0.012, 0.0018, 0.003, step=0.60, chips=2, grain="x"),
               "rafter", T(0.0, jy, jzc), rnd=float(rng.uniform(0.15, 0.85)))

    # Split mid joist at y = 7.00 — terminates at x = ±0.55 so trapdoor shaft is 100% clear!
    for x0, x1 in [(-4.02, -0.55), (0.55, 4.02)]:
        bc.add(hewn(x1 - x0, 0.15, jh, 0.012, 0.0018, 0.003, step=0.55, chips=2, grain="x"),
               "rafter", T(0.5 * (x0 + x1), 7.00, jzc), rnd=float(rng.uniform(0.15, 0.85)))

    # Trapdoor headers (y = 6.25, 8.15) and side trimmers (x = ±0.55)
    for hy in (6.25, 8.15):
        bc.add(hewn(1.22, 0.10, jh, 0.010, 0.0014, 0.002, step=0.40, chips=1, grain="x"),
               "cellar_wood_dark", T(0.0, hy, jzc), rnd=0.45)
    for tx in (-0.55, 0.55):
        bc.add(hewn(0.10, 1.92, jh, 0.010, 0.0014, 0.002, step=0.45, chips=1, grain="y"),
               "cellar_wood_dark", T(tx, 7.20, jzc), rnd=0.55)

    # Four dark aged house-wood corner posts standing solidly on their stone plinths (column starts at z=0!)
    post_h = Z_JOIST_BOT - (Z_FLOOR + 0.08)
    for px, py in [(-3.84, 5.56), (3.84, 5.56), (-3.84, 9.84), (3.84, 9.84)]:
        bs.add(column(0.095, post_h, seg=10, step=0.55), "cellar_wood_dark",
               T(px, py, Z_FLOOR + 0.08), rnd=float(rng.uniform(0.2, 0.8)))
        # Stone plinth base under each post
        bs.add(rbox(0.24, 0.24, 0.08, 0.006), "cellar_stone_wet", T(px, py, Z_FLOOR + 0.04))

    # Steep wooden ladder inside trapdoor shaft (dark weathered cellar wood)
    z0, z1 = Z_FLOOR, Z_JOIST_TOP
    y0, y1 = 6.96, 6.46
    h_lad = z1 - z0
    dy_lad = y1 - y0
    L_lad = math.hypot(h_lad, dy_lad)
    tilt = math.atan2(-dy_lad, h_lad)
    M_lad = T(0.0, 0.5 * (y0 + y1), 0.5 * (z0 + z1)) @ Rx(tilt)
    for sx in (-0.23, 0.23):
        bs.add(hewn(0.055, 0.085, L_lad, 0.008, 0.0012, 0.002, step=0.45, chips=1, grain="z"),
               "cellar_wood_dark", M_lad, T(sx, 0, 0))
    for i in range(9):
        rz = -L_lad / 2 + 0.22 + i * (L_lad - 0.42) / 8
        bs.add(hewn(0.46, 0.042, 0.036, 0.006, 0.001, 0.001, step=0.25, grain="x"),
               "cellar_wood_plank", M_lad, T(0, 0, rz))

    # Stage deck planks (34 N-S boards with 30 mm slits & 4 jagged splintered broken holes outside carpet!)
    deck_w = DECK_X1 - DECK_X0
    pitch = deck_w / NUM_PLANKS
    pw = pitch - SLIT_W
    pt = Z_DECK_TOP - Z_JOIST_TOP  # 0.055 m
    pzc = 0.5 * (Z_JOIST_TOP + Z_DECK_TOP)

    for i in range(NUM_PLANKS):
        px0 = DECK_X0 + i * pitch + SLIT_W / 2
        px1 = px0 + pw
        pxc = 0.5 * (px0 + px1)

        # Cut out trapdoor shaft and any overlapping broken holes (wider by splinter zone along Y)
        cuts = []
        hole_edges = []
        if px1 > TRAP_X0 and px0 < TRAP_X1:
            cuts.append((TRAP_Y0, TRAP_Y1))
        for hname, hcx, hcy, hhx, hhy in BROKEN_HOLES:
            if px1 > hcx - hhx and px0 < hcx + hhx:
                # Pull solid board ends slightly back so jagged grain splinters bridge the break!
                ya = hcy - hhy - 0.03
                yb = hcy + hhy + 0.03
                cuts.append((ya, yb))
                hole_edges.append((ya, +1))
                hole_edges.append((yb, -1))
        cuts.sort()

        spans = []
        y_cur = DECK_Y0
        for ca, cb in cuts:
            if ca > y_cur + 0.04:
                spans.append((y_cur, ca))
            y_cur = max(y_cur, cb)
        if DECK_Y1 > y_cur + 0.04:
            spans.append((y_cur, DECK_Y1))

        for ya, yb in spans:
            bc.add(hewn(pw, yb - ya, pt, 0.005, 0.001, 0.0015, step=0.70, chips=1, grain="y"),
                   "ceiling_board", T(pxc, 0.5 * (ya + yb), pzc), rnd=float(rng.uniform(0.10, 0.92)))

        # Add jagged split-wood grain splinters protruding into each broken hole!
        for y_edge, sign_y in hole_edges:
            _splinter_end(bc, rng, px0, px1, y_edge, sign_y, Z_JOIST_TOP, Z_DECK_TOP)

    # Dark stage ceiling hood above deck (strictly y <= 10.90, z = 3.05 so open trapdoor clears it)
    bs.add(rbox(9.2, 6.2, 0.04, 0.002), "soot", T(0.0, 7.80, 3.05))
    bs.add(rbox(9.2, 0.04, 2.15, 0.002), "soot", T(0.0, 10.88, 2.00))
    bs.add(rbox(9.2, 0.04, 2.15, 0.002), "soot", T(0.0, 4.72, 2.00))
    for sx in (-4.56, 4.56):
        bs.add(rbox(0.04, 6.2, 2.15, 0.002), "soot", T(sx, 7.80, 2.00))

    bc.build(coll)
    bs.build(coll)


def build_doors(coll):
    """Interactive cellar.trapdoor (hinged upward) and cellar.arch_door (double inward leaves, y <= 10.90)."""
    # 1. Stage trapdoor (cellar.trapdoor) — opens UPWARD (-1.40 rad) around north top edge y = 8.08
    bt = Builder("cellar.trapdoor")
    M_t = T(0.0, 7.20, Z_JOIST_TOP + 0.025)
    bt.part("cellar.trapdoor", name=["stage trapdoor", "舞台暗门"], state="leaf",
            can=["open", "mark"], sound="wood", start="shut",
            hinge=turn_about(M_t, (0.0, 0.87, 0.026), (1, 0, 0), -1.40))
    for dx in (-0.34, -0.115, 0.115, 0.34):
        bt.add(hewn(0.215, 1.70, 0.040, 0.004, 0.001, 0.001, step=0.5, grain="y"),
               "cellar_wood_dark", M_t, T(dx, 0.0, 0.0))
    for dy in (-0.54, 0.54):
        bt.add(rbox(0.86, 0.08, 0.024, 0.004), "cellar_wood_dark", M_t, T(0.0, dy, -0.028))
    bt.add(rbox(0.09, 0.09, 0.012, 0.002), "cellar_iron", M_t, T(0.0, -0.64, -0.026))
    bt.build(coll)

    # 2. North upright arch double door (cellar.arch_door) — strictly within y = 10.82..10.90 (< 10.94!)
    ba = Builder("cellar.arch_door")
    dh = ARCH_Z_TOP - Z_FLOOR - 0.03
    dzc = Z_FLOOR + 0.015 + 0.5 * dh
    leaf_w = 0.56
    for side, s, ang in [("leafW", -1, -1.52), ("leafE", 1, 1.52)]:
        cx = s * 0.295
        M_d = T(cx, 10.84, dzc)
        piv_local = (s * 0.28, -0.03, 0.0)
        ba.part(f"cellar.arch_door.{side}", of="cellar.arch_door",
                name=["cellar arch door", "地窖拱门"], state="leaf",
                can=["open", "mark"], sound="wood", start="shut",
                hinge=turn_about(M_d, piv_local, (0, 0, 1), ang))
        ba.add(hewn(leaf_w, 0.048, dh, 0.006, 0.001, 0.002, step=0.5, grain="z"),
               "cellar_wood_dark", M_d)
        for bz in (-0.75, 0.0, 0.75):
            ba.add(rbox(leaf_w - 0.04, 0.022, 0.085, 0.004), "rafter", M_d, T(0.0, -0.032, bz))
        for bz in (-0.65, 0.65):
            ba.add(rbox(0.32, 0.008, 0.032, 0.002), "cellar_iron", M_d, T(s * 0.11, -0.044, bz))
        ba.add(rbox(0.06, 0.022, 0.08, 0.003), "cellar_iron", M_d, T(-s * 0.20, -0.048, -0.10))
    ba.build(coll)


def build_wooden_sluice(coll):
    """Review fix #3: Traditional wooden pond sluice board in a carved stone groove, lifted by a timber windlass."""
    bs = Builder("cellar_decor")
    cy = 7.95
    bs.add(rbox(0.16, 0.56, 0.52, 0.004), "soot", T(X_MIN - 0.04, cy, Z_FLOOR + 0.26))
    bs.add(rbox(0.36, 0.96, 0.07, 0.006), "cellar_stone_wet", T(X_MIN + 0.16, cy, Z_FLOOR + 0.035))
    bs.add(rbox(0.28, 1.02, 0.14, 0.008), "cellar_stone_damp", T(X_MIN + 0.13, cy, Z_FLOOR + 1.38))
    for sy in (-1, 1):
        py = cy + sy * 0.35
        bs.add(rbox(0.11, 0.14, 1.28, 0.006), "cellar_stone_wet", T(X_MIN + 0.06, py, Z_FLOOR + 0.69))
        bs.add(rbox(0.10, 0.14, 1.28, 0.006), "cellar_stone_wet", T(X_MIN + 0.25, py, Z_FLOOR + 0.69))
        bs.add(rbox(0.26, 0.08, 1.28, 0.006), "cellar_stone_damp", T(X_MIN + 0.14, py + sy * 0.08, Z_FLOOR + 0.69))
    # Twin heavy dark timber windlass cheek brackets mounted into west wall above stone lintel
    for sy in (-1, 1):
        bs.add(hewn(0.34, 0.08, 0.24, 0.006, 0.001, 0.001, step=0.2, grain="x"),
               "cellar_wood_dark", T(X_MIN + 0.17, cy + sy * 0.34, Z_FLOOR + 1.56))
    # Small stone corbel beside sluice to hold cellar.valve_key
    bs.add(rbox(0.26, 0.32, 0.34, 0.006), "cellar_stone_damp", T(X_MIN + 0.14, 7.12, Z_FLOOR + 0.17))

    # Coiled hemp rope + dark damp timber drain bucket next to sluice
    pts = []
    for k in range(36):
        th = k * 0.42
        rr = 0.085 + 0.022 * (k / 36.0)
        pts.append((-3.68 + rr * math.cos(th), 8.80 + rr * math.sin(th), Z_FLOOR + 0.016 + 0.006 * (k // 12)))
    bs.add(tube(pts, 0.012, 6), "mat_straw")
    b_prof = [(0.0, 0.0), (0.11, 0.0), (0.135, 0.28), (0.122, 0.28), (0.10, 0.022), (0.0, 0.022)]
    bs.add(revolve(b_prof, 14), "cellar_wood_dark", T(-3.66, 8.80, Z_FLOOR + 0.002))
    for hz, hr in [(0.06, 0.118), (0.22, 0.133)]:
        ring = [(hr * math.cos(a), hr * math.sin(a), hz) for a in np.linspace(0, 2 * PI, 16)]
        bs.add(tube(ring, 0.006, 5), "cellar_iron", T(-3.66, 8.80, Z_FLOOR + 0.002))
    bs.build(coll)

    # Interactive cellar.pond_valve: wooden sluice board (slides UP in stone groove) + centered wooden windlass drum & crank
    bv = Builder("cellar.pond_valve")
    M_b = T(X_MIN + 0.16, cy, Z_FLOOR + 0.48)
    bv.part("cellar.pond_valve.board", of="cellar.pond_valve",
            name=["wooden pond sluice", "池塘木水闸"], state="pose",
            can=["move"], sound="wood", start="0",
            slide=[0.0, 0.0, 0.36],
            values={"0": "sluice lowered", "1": "sluice raised"})
    for dy in (-0.16, 0.0, 0.16):
        bv.add(hewn(0.056, 0.152, 0.76, 0.005, 0.001, 0.001, step=0.35, grain="z"),
               "cellar_wood_plank", M_b, T(0.0, dy, 0.0))
    for dz in (-0.24, 0.24):
        bv.add(rbox(0.068, 0.48, 0.036, 0.003), "cellar_iron", M_b, T(0.0, 0.0, dz))
    for dy in (-0.16, 0.16):
        bv.add(tube([(0.0, dy, 0.38), (0.0, dy, 0.96)], 0.010, 6), "mat_straw", M_b)
    bv.add(rbox(0.035, 0.40, 0.035, 0.004), "cellar_iron", M_b, T(0.0, 0.0, 0.39))

    M_w = T(X_MIN + 0.26, cy, Z_FLOOR + 1.56)
    bv.part("cellar.pond_valve.windlass", of="cellar.pond_valve",
            name=["wooden pond sluice", "池塘木水闸"], state="pose",
            can=["move"], sound="wood", start="0",
            hinge=turn_about(M_w, (0.0, 0.0, 0.0), (0, 1, 0), 2 * PI),
            values={"0": "sluice lowered", "1": "sluice raised"})
    # Drum barrel centered cleanly between the twin cheek brackets (column runs 0..0.56 -> offset +0.28 along Y!)
    bv.add(column(0.066, 0.56, seg=12, step=0.25), "cellar_wood_dark", M_w @ T(0.0, 0.28, 0.0) @ Rx(PI / 2))
    # Two rope coil groups aligned with the two sluice lift ropes at y = ±0.16
    for y_base in (-0.18, 0.12):
        for k in range(3):
            ry = y_base + k * 0.025
            rc = [(0.074 * math.cos(a), ry, 0.074 * math.sin(a)) for a in np.linspace(0, 2 * PI, 14)]
            bv.add(tube(rc, 0.009, 5), "mat_straw", M_w)
    # Iron axle extending through both brackets + forged wooden-grip crank arm on south end (0.16 m radius clears wall)
    bv.add(tube([(0.0, -0.44, 0.0), (0.0, 0.38, 0.0)], 0.014, 8), "cellar_iron", M_w)
    bv.add(rbox(0.030, 0.024, 0.18, 0.004), "cellar_iron", M_w, T(0.0, -0.44, -0.08))
    bv.add(column(0.018, 0.12, seg=8), "cellar_wood_plank", M_w @ T(0.0, -0.44, -0.16) @ Rx(PI / 2))
    bv.build(coll)


def _build_hinged_crate(coll, obj_id, name_en, name_zh, cx, cy, w, d, h, interior_props=None):
    """Build a traditional mortised dark timber prop box with hinged lid (opening -1.48 rad around north edge)."""
    b = Builder(obj_id)
    th = 0.030
    bh = h - 0.045
    M = T(cx, cy, Z_FLOOR)
    b.part(obj_id, name=[name_en, name_zh], can=["search", "mark"], sound="wood",
           holds=[room_in(M, (0.0, 0.0, th + 0.5 * (bh - th - 0.02)),
                          (w - 2 * th - 0.04, d - 2 * th - 0.04, bh - th - 0.05))])
    b.add(rbox(w, d, th, 0.003), "cellar_wood_dark", M, T(0.0, 0.0, 0.5 * th))
    b.add(hewn(w, th, bh - th, 0.004, 0.001, 0.001, step=0.4, grain="x"), "cellar_wood_plank", M,
          T(0.0, -0.5 * d + 0.5 * th, th + 0.5 * (bh - th)))
    b.add(hewn(w, th, bh - th, 0.004, 0.001, 0.001, step=0.4, grain="x"), "cellar_wood_plank", M,
          T(0.0,  0.5 * d - 0.5 * th, th + 0.5 * (bh - th)))
    for sx in (-1, 1):
        b.add(hewn(th, d - 2 * th, bh - th, 0.004, 0.001, 0.001, step=0.4, grain="y"), "cellar_wood_plank", M,
              T(sx * (0.5 * w - 0.5 * th), 0.0, th + 0.5 * (bh - th)))
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.add(rbox(0.042, 0.042, 0.048, 0.002), "cellar_iron", M,
                  T(sx * (0.5 * w - 0.015), sy * (0.5 * d - 0.015), bh - 0.03))
    b.add(rbox(0.075, 0.014, 0.065, 0.002), "cellar_bronze", M, T(0.0, -0.5 * d - 0.005, bh - 0.05))

    L = M @ T(0.0, 0.0, bh + 0.003)
    b.part(f"{obj_id}.lid", of=obj_id, name=[f"{name_en} lid", f"{name_zh}盖"],
           state="leaf", can=["open", "mark"], sound="wood", start="shut",
           hinge=turn_about(L, (0.0, 0.5 * d, 0.018), (1, 0, 0), -1.48), on=obj_id)
    b.add(hewn(w + 0.016, d + 0.016, 0.038, 0.004, 0.001, 0.001, step=0.4, grain="x"),
          "cellar_wood_dark", L, T(0.0, 0.0, 0.020))
    for sx in (-0.35 * w, 0.35 * w):
        b.add(rbox(0.045, d - 0.06, 0.010, 0.002), "cellar_iron", L, T(sx, 0.0, 0.042))
    b.build(coll)


def build_hiding_places(coll):
    """All 6 hiding places from the plan (boxes, tall fits_a_person trunk, leaning flat, loose brick, sump grate)."""
    # Hiding #1: Puppet prop box (NW along north wall, clear of NW corner post at x=-3.84)
    _build_hinged_crate(coll, "cellar.crate_puppets", "puppet prop box", "旧皮影箱",
                        cx=-3.24, cy=9.84, w=0.80, d=0.58, h=0.52)

    # Hiding #2: Bamboo-hat crate (NE along north wall)
    _build_hinged_crate(coll, "cellar.crate_hats", "bamboo-hat crate", "斗笠箱",
                        cx=2.70, cy=9.84, w=0.76, d=0.56, h=0.52)

    # Hiding #3: Upright costume trunk (east wall, fits_a_person = True!)
    bt = Builder("cellar.trunk_tall")
    tx, ty = 3.59, 8.50
    tw, td, th = 0.64, 0.88, 1.78
    wt = 0.036
    M_tr = T(tx, ty, Z_FLOOR)
    bt.part("cellar.trunk_tall", name=["upright costume trunk", "立式大戏箱"],
            can=["search", "mark"], sound="wood", fits_a_person=True,
            holds=[room_in(M_tr, (0.01, 0.0, 0.04 + 0.78), (0.48, 0.70, 1.50))])
    bt.add(rbox(tw, td, 0.04, 0.004), "cellar_wood_dark", M_tr, T(0.0, 0.0, 0.02))
    bt.add(rbox(tw + 0.02, td + 0.02, 0.04, 0.004), "cellar_wood_dark", M_tr, T(0.0, 0.0, th - 0.02))
    bt.add(hewn(wt, td, th - 0.08, 0.004, 0.001, 0.001, step=0.5, grain="z"), "cellar_wood_plank",
           M_tr, T(0.5 * tw - 0.5 * wt, 0.0, 0.5 * th))
    for sy in (-1, 1):
        bt.add(hewn(tw - wt, wt, th - 0.08, 0.004, 0.001, 0.001, step=0.5, grain="z"), "cellar_wood_plank",
               M_tr, T(-0.5 * wt, sy * (0.5 * td - 0.5 * wt), 0.5 * th))
    for sy in (-1, 1):
        bt.add(rbox(0.042, 0.042, th, 0.004), "cellar_wood_dark", M_tr,
               T(-0.5 * tw + 0.021, sy * (0.5 * td - 0.021), 0.5 * th))

    door_h = th - 0.10
    door_w = 0.5 * (td - 2 * wt) - 0.008
    for side, sy, ang in [("doorS", -1, 1.85), ("doorN", 1, -1.85)]:
        dy_c = sy * (0.5 * door_w + 0.004)
        M_dr = M_tr @ T(-0.5 * tw - 0.002, dy_c, 0.5 * th)
        piv_loc = (-0.016, sy * (0.5 * door_w), 0.0)
        bt.part(f"cellar.trunk_tall.{side}", of="cellar.trunk_tall",
                name=["upright costume trunk", "立式大戏箱"], state="leaf",
                can=["open", "search", "mark"], sound="wood", start="shut",
                fits_a_person=True,
                hinge=turn_about(M_dr, piv_loc, (0, 0, 1), ang))
        bt.add(hewn(0.032, door_w, door_h, 0.004, 0.001, 0.001, step=0.5, grain="z"),
               "cellar_wood_dark", M_dr)
        bt.add(rbox(0.010, 0.045, 0.14, 0.002), "cellar_bronze", M_dr, T(-0.019, -sy * (0.5 * door_w - 0.04), 0.0))
    bt.build(coll)

    # Hiding #4: Leaning painted backdrop flat (south wall, slides +1.25 m east!)
    bb = Builder("cellar.backdrop_roll")
    M_bd = T(-2.25, 5.52, Z_FLOOR)
    bb.part("cellar.backdrop_roll", name=["leaning painted flat", "靠墙景片"],
            state="pose", can=["move", "open", "search", "mark"], sound="wood", start="0",
            slide=[1.25, 0.0, 0.0],
            values={"0": "leaning against the wall", "1": "slid aside"},
            holds=[room_in(T(-2.25, 5.44, Z_FLOOR + 0.34), (0.0, 0.0, 0.0), (0.76, 0.16, 0.54))])
    tilt_bd = Rx(0.07)
    for sx in (-0.56, 0.56):
        bb.add(hewn(0.05, 0.045, 1.66, 0.004, 0.001, 0.001, step=0.45, grain="z"),
               "cellar_wood_dark", M_bd @ T(sx, 0.0, 0.84) @ tilt_bd)
    for sz in (0.06, 0.84, 1.62):
        bb.add(hewn(1.16, 0.042, 0.05, 0.004, 0.001, 0.001, step=0.45, grain="x"),
               "cellar_wood_dark", M_bd @ T(0.0, 0.0, sz) @ tilt_bd)
    bb.add(rbox(1.08, 0.016, 1.54, 0.002), "cellar_backdrop", M_bd @ T(0.0, 0.004, 0.84) @ tilt_bd)
    bb.build(coll)

    # Hiding #5: Damp loose foundation brick (solid stone block sliding out of south wall recess)
    bl = Builder("cellar.loose_brick")
    bx = 0.5 * (BRICK_X0 + BRICK_X1)
    bz = 0.5 * (BRICK_Z0 + BRICK_Z1)
    M_br = T(bx, 5.20, bz)
    bl.part("cellar.loose_brick", name=["damp foundation brick", "墙脚松砖"],
            state="pose", can=["move", "open", "search"], sound="stone", start="0",
            slide=[0.0, 0.30, 0.0],
            values={"0": "flush in the wall", "1": "pulled loose"},
            holds=[room_in(T(bx, 5.14, bz), (0.0, 0.0, 0.0), (0.28, 0.16, 0.20))])
    bl.add(rbox(0.35, 0.18, 0.25, 0.010), "cellar_brick_loose", M_br)
    bl.build(coll)

    # Hiding #6: Well-side iron sump grate (north wall x = -2.45, hinges open +1.75 rad on EAST jamb!)
    bg = Builder("cellar.sump_grate")
    gx = 0.5 * (SUMP_X0 + SUMP_X1)
    gz = 0.5 * (SUMP_Z0 + SUMP_Z1)
    gw = SUMP_X1 - SUMP_X0 - 0.03
    gh = SUMP_Z1 - SUMP_Z0 - 0.03
    M_gr = T(gx, 10.25, gz)
    bg.part("cellar.sump_grate", name=["well-side iron grate", "井侧铁栅"],
            state="leaf", can=["open", "search"], sound="metal", start="shut",
            hinge=turn_about(M_gr, (0.5 * gw, -0.02, 0.0), (0, 0, 1), 1.75),
            holds=[room_in(T(gx, 10.44, gz), (0.0, 0.0, 0.0), (0.44, 0.20, 0.54))])
    for sx in (-0.5 * gw + 0.015, 0.5 * gw - 0.015):
        bg.add(rbox(0.026, 0.026, gh, 0.002), "cellar_iron", M_gr, T(sx, 0.0, 0.0))
    for sz in (-0.5 * gh + 0.015, 0.0, 0.5 * gh - 0.015):
        bg.add(rbox(gw, 0.024, 0.024, 0.002), "cellar_iron", M_gr, T(0.0, 0.0, sz))
    for bx_bar in np.linspace(-0.5 * gw + 0.09, 0.5 * gw - 0.09, 5):
        bg.add(tube([(float(bx_bar), 0.0, -0.5 * gh + 0.02), (float(bx_bar), 0.0, 0.5 * gh - 0.02)], 0.009, 6),
               "cellar_iron", M_gr)
    bg.build(coll)


def build_tables_and_ledges(coll):
    """cellar.work_table (east wall) and cellar.stair_ledge (north wall east of arch) — spots & writing surfaces."""
    bw = Builder("cellar.work_table")
    M_wt = T(3.60, 6.80, Z_FLOOR)
    tw, td, th = 0.62, 1.44, 0.78
    bw.part("cellar.work_table", name=["backstage prop table", "后台条桌"],
            can=["search", "mark"], sound="wood",
            places={"work_table.1": [3.56, 7.12, Z_FLOOR + th],
                    "work_table.2": [3.56, 6.46, Z_FLOOR + th]})
    bw.add(hewn(tw, td, 0.045, 0.005, 0.001, 0.001, step=0.5, grain="y"),
           "cellar_wood_dark", M_wt, T(0.0, 0.0, th - 0.0225))
    for sy in (-0.5 * td + 0.07, 0.5 * td - 0.07):
        bw.add(rbox(tw - 0.08, 0.032, 0.09, 0.003), "cellar_wood_dark", M_wt, T(0.0, sy, th - 0.09))
    for sx in (-0.5 * tw + 0.06, 0.5 * tw - 0.06):
        bw.add(rbox(0.032, td - 0.14, 0.09, 0.003), "cellar_wood_dark", M_wt, T(sx, 0.0, th - 0.09))
        for sy in (-0.5 * td + 0.07, 0.5 * td - 0.07):
            bw.add(hewn(0.056, 0.056, th - 0.045, 0.005, 0.001, 0.001, step=0.4, grain="z"),
                   "cellar_wood_dark", M_wt, T(sx, sy, 0.5 * (th - 0.045)))
    bw.add(rbox(0.04, td - 0.16, 0.04, 0.003), "cellar_wood_dark", M_wt, T(0.0, 0.0, 0.22))
    bw.build(coll)

    bl = Builder("cellar.stair_ledge")
    M_sl = T(1.47, 10.01, Z_FLOOR)
    bl.part("cellar.stair_ledge", name=["arch stone ledge", "拱门石台"],
            can=["mark"], sound="stone",
            places={"stair_ledge.1": [1.45, 10.00, Z_FLOOR + 0.64],
                    "stair_ledge.2": [1.85, 10.00, Z_FLOOR + 0.64]})
    bl.add(rbox(1.22, 0.50, 0.08, 0.008), "cellar_stone_damp", M_sl, T(0.0, 0.0, 0.60))
    for sx in (-0.42, 0.42):
        bl.add(rbox(0.28, 0.44, 0.56, 0.008), "cellar_stone_wet", M_sl, T(sx, 0.0, 0.28))
    bl.add(rbox(0.58, 0.38, 0.54, 0.006), "cellar_stone_damp", M_sl, T(0.0, 0.02, 0.27))
    bl.build(coll)


def build_liftables_and_breakables(coll):
    """All 4 liftables (3 breakable with whole + hidden broken states)."""
    # 1. Chipped shadow puppet (cellar.old_puppet — lift, break) on work_table
    bp = Builder("cellar.old_puppet")
    M_p = T(3.54, 7.12, Z_FLOOR + 0.782)
    bp.part("cellar.old_puppet.whole", of="cellar.old_puppet",
            name=["chipped shadow puppet", "旧皮影"], state="whole",
            can=["lift", "break"], sound="wood", shown=["whole"], start="whole")
    # Flat articulated cut-leather opera silhouette + twin thin bamboo control rods
    bp.add(rbox(0.16, 0.26, 0.006, 0.001), "cellar_puppet", M_p, T(0.0, 0.0, 0.004))
    bp.add(rbox(0.075, 0.085, 0.006, 0.001), "cellar_puppet", M_p, T(0.0, 0.16, 0.004))
    bp.add(tube([(-0.02, -0.08, 0.008), (-0.06, -0.34, 0.008)], 0.004, 6), "plank", M_p)
    bp.add(tube([(0.05, 0.04, 0.008), (0.14, -0.26, 0.008)], 0.004, 6), "plank", M_p)
    bp.part("cellar.old_puppet.broken", of="cellar.old_puppet",
            name=["chipped shadow puppet", "旧皮影"], state="whole",
            can=["lift"], sound="wood", shown=["broken"], start="whole", hidden=True)
    bp.add(rbox(0.11, 0.12, 0.005, 0.001), "cellar_puppet", M_p @ T(-0.04, 0.06, 0.003) @ Rz(0.5))
    bp.add(rbox(0.09, 0.11, 0.005, 0.001), "cellar_puppet", M_p @ T(0.05, -0.05, 0.003) @ Rz(-0.7))
    bp.add(tube([(-0.05, -0.10, 0.006), (-0.09, -0.26, 0.006)], 0.004, 6), "plank", M_p)
    bp.build(coll)

    # 2. White greasepaint stoneware jar (cellar.paint_jar — lift, break) on work_table
    bj = Builder("cellar.paint_jar")
    M_j = T(3.56, 6.46, Z_FLOOR + 0.782)
    bj.part("cellar.paint_jar.whole", of="cellar.paint_jar",
            name=["white greasepaint jar", "油彩瓷罐"], state="whole",
            can=["lift", "break"], sound="ceramic", shown=["whole"], start="whole")
    j_prof = [(0.0, 0.0), (0.052, 0.0), (0.072, 0.065), (0.070, 0.125),
              (0.046, 0.155), (0.052, 0.168), (0.040, 0.168), (0.040, 0.128), (0.0, 0.128)]
    bj.add(revolve(j_prof, 16), "cellar_jar", M_j)
    bj.add(revolve([(0.0, 0.128), (0.039, 0.128), (0.039, 0.136), (0.0, 0.136)], 12), "cellar_pigment", M_j)
    bj.add(revolve([(0.0, 0.0), (0.050, 0.0), (0.048, 0.015), (0.016, 0.025), (0.0, 0.025)], 14),
           "cellar_jar", M_j @ T(-0.11, 0.05, 0.0))
    bj.part("cellar.paint_jar.broken", of="cellar.paint_jar",
            name=["white greasepaint jar", "油彩瓷罐"], state="whole",
            can=["lift"], sound="ceramic", shown=["broken"], start="whole", hidden=True)
    for dx, dy, rot in [(-0.05, 0.03, 0.4), (0.06, -0.04, 1.3), (0.02, 0.07, 2.2), (-0.06, -0.05, -0.8)]:
        bj.add(rbox(0.055, 0.042, 0.010, 0.002), "cellar_jar", M_j @ T(dx, dy, 0.005) @ Rz(rot))
    bj.add(revolve([(0.0, 0.002), (0.09, 0.002), (0.09, 0.006), (0.0, 0.006)], 12), "cellar_pigment", M_j)
    bj.build(coll)

    # 3. Backstage cracked bronze hand mirror (cellar.cracked_mirror — lift, break, mark) on stair_ledge
    bm = Builder("cellar.cracked_mirror")
    M_m = T(1.45, 10.00, Z_FLOOR + 0.642)
    bm.part("cellar.cracked_mirror.whole", of="cellar.cracked_mirror",
            name=["backstage hand mirror", "裂纹铜镜"], state="whole",
            can=["lift", "break", "mark"], sound="metal", shown=["whole"], start="whole")
    bm.add(revolve([(0.0, 0.0), (0.095, 0.0), (0.095, 0.012), (0.0, 0.012)], 18), "cellar_bronze", M_m)
    bm.add(revolve([(0.0, 0.012), (0.082, 0.012), (0.082, 0.014), (0.0, 0.014)], 18), "cellar_mirror_face", M_m)
    bm.add(rbox(0.024, 0.14, 0.010, 0.003), "cellar_bronze", M_m, T(0.0, -0.15, 0.006))
    bm.part("cellar.cracked_mirror.broken", of="cellar.cracked_mirror",
            name=["backstage hand mirror", "裂纹铜镜"], state="whole",
            can=["lift"], sound="metal", shown=["broken"], start="whole", hidden=True)
    bm.add(rbox(0.085, 0.075, 0.010, 0.002), "cellar_bronze", M_m @ T(-0.04, 0.02, 0.005) @ Rz(0.35))
    bm.add(rbox(0.075, 0.068, 0.010, 0.002), "cellar_mirror_face", M_m @ T(0.05, -0.02, 0.005) @ Rz(-0.5))
    bm.add(rbox(0.024, 0.14, 0.010, 0.003), "cellar_bronze", M_m @ T(0.02, -0.14, 0.005) @ Rz(0.2))
    bm.build(coll)

    # 4. Iron sluice wrench bar (cellar.valve_key — lift) resting on stone corbel beside west sluice
    bk = Builder("cellar.valve_key")
    M_k = T(X_MIN + 0.16, 7.12, Z_FLOOR + 0.345)
    bk.part("cellar.valve_key", name=["iron sluice wrench", "扳手铁杆"],
            can=["lift"], sound="metal")
    bk.add(tube([(0.0, -0.14, 0.012), (0.0, 0.14, 0.012)], 0.012, 8), "cellar_iron", M_k)
    bk.add(rbox(0.068, 0.048, 0.020, 0.003), "cellar_iron", M_k, T(0.0, 0.14, 0.012))
    bk.add(rbox(0.024, 0.024, 0.014, 0.002), "soot", M_k, T(0.0, 0.14, 0.016))
    bk.build(coll)


def _build_wall_sconce(coll, obj_id, name_en, name_zh, x, y, z, side_x):
    """Forged iron wall oil sconce with glass/paper flame cup (tucked tight to wall, outside W.room > 0.10)."""
    b = Builder(obj_id)
    M = T(x, y, z)
    fx = x + side_x * 0.05
    b.part(obj_id, name=[name_en, name_zh], state="flame", can=["light"], sound="metal", start="out",
           light=dict(at=[round(fx, 3), round(y, 3), round(z + 0.05, 3)], strength=0.65, glow=2.4))
    b.add(rbox(0.018, 0.075, 0.20, 0.003), "cellar_iron", M)
    b.add(tube([(0.0, 0.0, -0.02), (side_x * 0.07, 0.0, 0.0)], 0.008, 6), "cellar_iron", M)
    b.add(revolve([(0.0, 0.0), (0.045, 0.0), (0.052, 0.036), (0.042, 0.036), (0.0, 0.008)], 12),
          "cellar_bronze", M @ T(side_x * 0.07, 0.0, -0.005))
    b.add(revolve([(0.0, 0.012), (0.038, 0.012), (0.038, 0.022), (0.0, 0.022)], 10),
          "oil", M @ T(side_x * 0.07, 0.0, -0.005))
    b.add(ball(0.016, 0.016, 0.022), "room_paper", M @ T(side_x * 0.07, 0.0, 0.045))
    b.build(coll)


def build_flames(coll):
    """All 3 flames from the plan + overhead stage lantern above NW broken hole for view_gaps_up."""
    # Flame #1: West wall oil sconce
    _build_wall_sconce(coll, "cellar.sconce_w", "west wall oil sconce", "西墙油灯",
                       x=X_MIN + 0.02, y=9.05, z=-0.05, side_x=+1)
    # Flame #2: East wall oil sconce
    _build_wall_sconce(coll, "cellar.sconce_e", "east wall oil sconce", "东墙油灯",
                       x=X_MAX - 0.02, y=6.80, z=-0.05, side_x=-1)

    # Flame #3: Damp clay charcoal brazier (cellar.floor_brazier — light, search) at (2.66, 5.64)
    bf = Builder("cellar.floor_brazier")
    bx, by = 2.66, 5.64
    M_br = T(bx, by, Z_FLOOR)
    bf.part("cellar.floor_brazier", name=["damp clay brazier", "瓦炭盆"],
            state="flame", can=["light", "search"], sound="ceramic", start="out",
            light=dict(at=[bx, by, round(Z_FLOOR + 0.44, 3)], strength=0.70, glow=2.2))
    # Squat traditional three-footed clay brazier basin with dark ash bed & glowing ember bed
    prof = [(0.0, 0.06), (0.14, 0.06), (0.22, 0.24), (0.24, 0.38), (0.21, 0.40),
            (0.18, 0.36), (0.16, 0.26), (0.0, 0.26)]
    bf.add(revolve(prof, 16), "cellar_brazier", M_br)
    for k in range(3):
        a = k * 2 * PI / 3
        bf.add(rbox(0.05, 0.05, 0.09, 0.006), "cellar_brazier", M_br @ T(0.13 * math.cos(a), 0.13 * math.sin(a), 0.045))
    bf.add(revolve([(0.0, 0.26), (0.17, 0.26), (0.16, 0.31), (0.0, 0.32)], 12), "cellar_ash", M_br)
    bf.add(ball(0.042, 0.042, 0.032), "room_paper", M_br @ T(0.0, 0.0, 0.34))
    bf.build(coll)

    # Stage overhead lantern above NW broken hole (for view_gaps_up warm glow through splinters)
    bl = Builder("cellar.stage_lamp")
    M_s = T(-2.70, 9.20, 1.38)
    bl.part("cellar.stage_lamp", name=["stage lantern above", "台上灯笼"],
            state="flame", can=[], sound="wood", start="out",
            light=dict(at=[-2.70, 9.20, 1.38], strength=1.55, glow=2.8))
    bl.add(ball(0.16, 0.16, 0.18), "room_paper", M_s)
    bl.build(coll)


def build_all(tex, out):
    clear_scene()
    os.makedirs(out, exist_ok=True)
    surfaces.make_all(tex, out, here=HERE)

    root = ensure_col("Cellar")
    build_masonry(root)
    build_floor_and_water(root)
    build_ceiling_and_structure(root)
    build_doors(root)
    build_wooden_sluice(root)
    build_hiding_places(root)
    build_tables_and_ledges(root)
    build_liftables_and_breakables(root)
    build_flames(root)

    # Apply family_house scan UVs to every mesh so grain & stone scans match the phone renderer
    for obj in bpy.data.objects:
        if obj.type == "MESH":
            surfaces.scan_uv(obj.data)

    blend_path = os.path.join(out, "cellar.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    tri_total = sum(sum(len(p.vertices) - 2 for p in o.data.polygons)
                    for o in bpy.data.objects if o.type == "MESH")
    print(f"Saved {blend_path} ({len(bpy.data.objects)} objects, {tri_total:,} tris)")
    return blend_path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tex", required=True, help="TEX folder produced by live/materials.py")
    ap.add_argument("--out", required=True, help="Output folder outside the repo for cellar.blend")
    args = ap.parse_args()
    build_all(args.tex, args.out)


if __name__ == "__main__":
    main()
