"""The cellar under the Opera Stage (台下地窖). README.md says how to build and look at it.

    P build.py --tex OUT/tex --out OUT        # OUT/tex comes from family_house/live/sheets.py

Interior x -4 to 4, y 5.25 to 10.30, the arch passage to y 10.94, and nothing beyond that. The room is Antigravity's (plan 722a54b, model e5f1202); the second pass keeps its measures,
names and hiding places and makes the surfaces anew: age.py has the timber, the stonework and the mud, props.py what was left behind, papers.py the painted pictures."""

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
from family_house import furniture as F
from family_house.furniture import room_in, turn_about, r4
from cellar import age, papers
from cellar.age import planks, nail, timber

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


DRY, DARK, OLD = "cellar_wood_plank", "cellar_wood_dark", "cellar_wood_grey"      # boards; posts and beams; what has lain bare longest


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
    """Which stone lies here: several kinds side by side, darker near the floor and round the sluice."""
    ze = z + float(rng.uniform(-0.24, 0.24)) - leak_boost - 0.13 * math.sin(along * 1.35 + 0.5)
    if ze < -1.12:
        return "cellar_stone_wet"
    if ze < -0.60:
        return "cellar_stone_damp" if rng.random() < 0.75 else "cellar_stone_wet"
    return ("cellar_stone_dry", "cellar_stone_pale", "cellar_stone_grit", "cellar_stone_damp")[int(rng.choice(4, p=(0.40, 0.24, 0.22, 0.14)))]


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

    # Stones of many sizes on all four walls; on the east wall and high in the south wall a few have fallen out
    zt = Z_JOIST_TOP + 0.02
    sump, arch, brick = (SUMP_X0, SUMP_X1, SUMP_Z0, SUMP_Z1), (ARCH_X0, ARCH_X1, Z_FLOOR - 0.05, ARCH_Z_TOP), (BRICK_X0, BRICK_X1, BRICK_Z0, BRICK_Z1)
    for side, at, a, d, holes, gone, leak in (
            ("west", X_MIN, Y_MIN, Y_MAX, [], [], lambda y: 0.42 * math.exp(-((y - 7.95) / 1.1) ** 2)),
            ("east", X_MAX, Y_MIN, Y_MAX, [], [(9.36, 0.10, 0.30, 0.26)], lambda y: 0.14 * math.exp(-((y - 8.50) / 1.8) ** 2)),
            ("north", Y_MAX, X_MIN, X_MAX, [sump, arch], [], lambda x: 0.28 * math.exp(-((x + 2.8) / 1.4) ** 2)),
            ("south", Y_MIN, X_MIN, X_MAX, [brick], [(0.72, 0.34, 0.34, 0.22)], lambda x: 0.16 * math.exp(-((x + 3.2) / 1.5) ** 2))):
        M, sg = age.wall(side, at)
        n = age.lay(b, rng, M, sg, a, d, Z_FLOOR - 0.03, zt, lambda u, z: stone_mat_for_z(z, u, leak(u), rng), holes, gone)
        print(f"{side} wall: {n} stones have fallen out")
        for u, z, ru, rz in gone:                                        # behind them earth, and small stones that still sit in it
            b.add(sheet(lambda U, V: ((U - 0.5) * 2.4 * ru, (V - 0.5) * 2.4 * rz, -0.024 + 0.010 * np.sin(U * 9 + V * 5) * np.sin(V * 11)), 8, 7), "cellar_mud", M, T(sg * u, z, 0))
            age.crumbs(b, rng, M @ T(sg * u, z - rz * 0.8, -0.012), 9, (ru * 0.8, 0.03), ("cellar_stone_pale", "cellar_mud"), (0.02, 0.05))
    # What is left of the plaster
    box = lambda a, d: (a, d, Z_FLOOR + 0.05, zt)
    age.remnant(b, *age.wall("south", Y_MIN), [(-3.10, 0.55, 1.05, 0.62), (-0.62, 0.72, 0.62, 0.34), (3.05, 0.42, 0.62, 0.70), (0.95, -0.42, 0.24, 0.17)], box(X_MIN, X_MAX), seed=1)
    age.remnant(b, *age.wall("east", X_MAX), [(6.00, 0.50, 0.78, 0.55), (7.95, 0.66, 0.60, 0.42), (9.95, 0.72, 0.34, 0.30), (7.62, -0.30, 0.26, 0.30)], box(Y_MIN, Y_MAX), seed=2)
    age.remnant(b, *age.wall("north", Y_MAX), [(-3.45, 0.50, 0.52, 0.55), (-1.45, 0.60, 0.58, 0.42), (1.50, 0.36, 0.72, 0.60), (3.35, 0.60, 0.60, 0.46)], box(X_MIN, X_MAX), seed=3)
    age.remnant(b, *age.wall("west", X_MIN), [(5.90, 0.42, 0.62, 0.60), (6.75, -0.10, 0.24, 0.20), (9.75, 0.62, 0.45, 0.44)], box(Y_MIN, Y_MAX), seed=4)

    # The upright arch passage (y = 10.30..10.94): a long lintel and dressed blocks in its sides
    arch_d = ARCH_Y1 - ARCH_Y0
    arch_yc = 0.5 * (ARCH_Y0 + ARCH_Y1)
    b.add(hewn(1.50, arch_d - 0.022, Z_JOIST_TOP - ARCH_Z_TOP + 0.02, 0.014, 0.0025, 0.0, step=0.18, chips=4, grain="x"), "cellar_stone_damp",
          T(0.0, arch_yc, 0.5 * (ARCH_Z_TOP + Z_JOIST_TOP) + 0.01))
    for sx in (-1, 1):
        z = Z_FLOOR - 0.02
        for h in (0.42, 0.31, 0.47, 0.36, 0.33, 0.30):
            h = min(h, ARCH_Z_TOP - z)
            b.add(hewn(0.14, arch_d - 0.026, h - 0.009, 0.012, 0.0022, 0.0, step=0.20, chips=3, grain="y"), stone_mat_for_z(z + h / 2, sx, 0, rng),
                  T(sx * 0.672, arch_yc, z + h / 2), rnd=float(rng.uniform(0.1, 0.9)))
            z += h
    # Dark outer backdrop sheet at y = 10.935 behind arch door so open door shows dark night yard (not grey void)
    b.add(rbox(1.36, 0.01, ARCH_Z_TOP - Z_FLOOR + 0.06, 0.001), "soot",
          T(0.0, 10.935, 0.5 * (Z_FLOOR + ARCH_Z_TOP)))

    b.build(coll)


def build_floor_and_water(coll):
    """Flagstones of many sizes, sunk and tilted, with mud in the joints. Damp and standing water lie on them as pictures that thin out, so no stone is wet up to its edge and dry beyond it."""
    rng = np.random.default_rng(2088)
    bf = Builder("cellar_floor")
    bf.add(sheet(lambda U, V: (X_MIN - 0.08 + U * 8.16, Y_MIN - 0.08 + V * 5.21, Z_FLOOR - 0.013 + 0.004 * np.sin(U * 41) * np.sin(V * 29)), 24, 16), "cellar_silt")
    bf.add(rbox(1.36, ARCH_Y1 - ARCH_Y0 - 0.02, 0.04, 0.003), "cellar_silt", T(0.0, 0.5 * (ARCH_Y0 + ARCH_Y1) - 0.01, Z_FLOOR - 0.034))
    px, py = -3.05, 8.55
    for area, small in (((X_MIN, X_MAX, Y_MIN, Y_MAX), (0.42, 0.66)), ((-0.62, 0.62, Y_MAX + 0.01, ARCH_Y1 - 0.02), (0.30, 0.34))):
        for a, d, c, e in age.quilt(rng, *area, band=small, wide=(0.44, 0.95), split=0.35):
            cx, cy = 0.5 * (a + d), 0.5 * (c + e)
            near = math.exp(-((cx - px) / 1.0) ** 2 - ((cy - py) / 1.0) ** 2)
            g, mid = age.stone(rng, [(a, c), (d, c), (d, e), (a, e)], joint=0.016, bulge=0.0025, deep=0.034, step=0.16, rag=0.004, chip=0.35)
            tilt = Rx(float(rng.normal(0, 0.006))) @ Ry(float(rng.normal(0, 0.006)))
            mat = ("cellar_flag_dry", "cellar_flag_pale", "cellar_flag_worn")[int(rng.choice(3, p=(0.5, 0.25, 0.25)))]
            bf.add(g, mat, T(mid[0], mid[1], Z_FLOOR - 0.012 * near + float(rng.normal(0, 0.0028))) @ tilt, rnd=float(rng.uniform(0.15, 0.85)))
    # Mud washed up along the walls, deepest under the sluice
    for x, y, turn, L, wide, high, k in ((-3.98, 5.95, PI / 2, 1.35, 0.12, 0.035, 1), (-3.98, 8.62, PI / 2, 0.95, 0.20, 0.050, 2), (3.98, 7.95, -PI / 2, 0.35, 0.10, 0.03, 3), (3.98, 9.60, -PI / 2, 0.62, 0.20, 0.055, 4),
                                         (-2.70, 10.28, 0.0, 2.0, 0.10, 0.030, 5), (3.30, 10.28, 0.0, 0.35, 0.12, 0.04, 6), (2.30, 5.27, PI, 0.45, 0.10, 0.03, 7), (1.35, 5.27, PI, 1.85, 0.12, 0.035, 8), (3.6, 5.27, PI, 0.6, 0.13, 0.04, 9)):
        bf.add(age.silt(L, wide * 1.5, high * 1.3, seed=k), "cellar_silt", T(x, y, Z_FLOOR), Rz(turn), rnd=0.4)
    bf.build(coll)

    bw = Builder("cellar_water")
    def lie(name, mat, x, y, w, d, turn, z, n=8):
        u0, v0, u1, v1 = papers.cut(papers.TRACES, name)
        g = sheet(lambda U, V: ((U - 0.5) * w, (V - 0.5) * d, np.zeros_like(U)), n, n)
        g.uv = np.stack([u0 + g.uv[:, 0] * (u1 - u0), v0 + g.uv[:, 1] * (v1 - v0)], 1)
        bw.add(g, mat, T(x, y, Z_FLOOR + z), Rz(turn), rnd=0.5)
    bw.part("cellar.traces", name=["wet floor", "湿地面"], can=[], sound="stone")      # a part of its own, although nobody can do anything with it: mesh.py takes away what lies behind solid things, and these are to be seen through
    for k, (x, y, w, d, turn) in enumerate(((-2.85, 8.40, 3.3, 3.2, 0.4), (-3.1, 7.3, 2.0, 2.2, 2.0), (-1.75, 9.25, 1.9, 1.7, 4.1), (2.72, 9.05, 1.2, 1.3, 1.1), (3.05, 7.25, 1.0, 1.1, 5.2))):
        lie("damp", "cellar_damp", x, y, w, d, turn, 0.0075 + 0.0004 * k)
    for k, (x, y, w, d, turn) in enumerate(((-3.05, 8.40, 2.1, 1.75, 0.3), (-3.42, 7.72, 1.25, 1.35, 2.2), (-2.35, 8.95, 1.2, 0.95, 1.2))):
        lie("water", "cellar_pool", x, y, w, d, turn, 0.0105 + 0.0004 * k, 6)
    bw.build(coll)


def _splinter_end(b, rng, x0, x1, y_edge, sign_y, z_bot, z_top):
    """Where a board has broken: long splinters along the grain, each of its own width and length, thin and pointed towards the break."""
    x = x0 + 0.001
    while x < x1 - 0.004:
        w = min(float(rng.uniform(0.007, 0.034)), x1 - x); L = float(rng.uniform(0.02, 0.06) + (0.09 * rng.random() if rng.random() < 0.4 else 0)) + 0.03
        th = (z_top - z_bot) * float(rng.uniform(0.35, 0.9)); lift = float(rng.uniform(0, 1)) * ((z_top - z_bot) - th); lean = float(rng.uniform(-0.4, 0.4)); tip = float(rng.uniform(0.02, 0.35))
        t = np.array([0, 0.3, 0.6, 0.85, 1.0]); k = np.interp(t, [0, 0.3, 1], [1, 1, tip]) * np.r_[1, 1, rng.uniform(0.8, 1.15, 3)]
        v = np.array([(x + w / 2 + sx * w / 2 * q + lean * w * u * u, y_edge + sign_y * (u * L - 0.03), z_bot + lift + th / 2 + sz * th / 2 * (0.35 + 0.65 * q) - 0.012 * u * u) for u, q in zip(t, k) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
        f = [(4 * i + j, 4 * i + (j + 1) % 4, 4 * i + 4 + (j + 1) % 4, 4 * i + 4 + j) for i in range(4) for j in range(4)] + [(16, 17, 18, 19)]
        g = Geo(v, f, edge=np.repeat([0, 0, 0.4, 0.8, 1.0], 4)); g.pc = np.stack([v[:, 0] - x, v[:, 2], v[:, 1]], 1); b.add(g, "cellar_split" if rng.random() < 0.6 else "cellar_deck", rnd=float(rng.uniform(0.1, 0.9))); x += w


def build_ceiling_and_structure(coll):
    """House-wood joists, split mid-joist + trapdoor trimmers, corner posts, ladder, and splintered stage deck."""
    rng = np.random.default_rng(3099)
    bc = Builder("cellar_ceiling")
    bs = Builder("cellar_structure")

    jh = Z_JOIST_TOP - Z_JOIST_BOT  # 0.20 m
    jzc = 0.5 * (Z_JOIST_BOT + Z_JOIST_TOP)

    # Full E-W joists (family_house `rafter` material — dark aged timber, NOT pink!)
    for jy in (5.60, 8.40, 9.80):
        bc.add(timber(0.15, jh, 8.04, cracks=4, step=0.30), DARK, T(0.0, jy, jzc), Ry(PI / 2) @ Rz(PI / 2), rnd=float(rng.uniform(0.15, 0.85)))

    # Split mid joist at y = 7.00 — terminates at x = ±0.55 so trapdoor shaft is 100% clear!
    for x0, x1 in [(-4.02, -0.55), (0.55, 4.02)]:
        bc.add(timber(0.15, jh, x1 - x0, cracks=4, step=0.28), DARK, T(0.5 * (x0 + x1), 7.00, jzc), Ry(PI / 2) @ Rz(PI / 2), rnd=float(rng.uniform(0.15, 0.85)))

    # Trapdoor headers (y = 6.25, 8.15) and side trimmers (x = ±0.55)
    for hy in (6.25, 8.15):
        bc.add(timber(0.10, jh, 1.22, cracks=2, wane=0.009), DARK, T(0.0, hy, jzc), Ry(PI / 2) @ Rz(PI / 2), rnd=0.45)
    for tx in (-0.55, 0.55):
        bc.add(timber(0.10, jh, 1.92, cracks=2, wane=0.009), DARK, T(tx, 7.20, jzc), Rx(PI / 2), rnd=0.55)

    # Four squared posts on rough stones. Their feet have drawn up water: three tones of the same timber. A short bracket carries the beam at the head
    bp = Builder("cellar_posts")
    post_h = Z_JOIST_BOT - (Z_FLOOR + 0.10)
    for i, (px, py) in enumerate([(-3.84, 5.56), (3.84, 5.56), (-3.84, 9.84), (3.84, 9.84)]):
        k = float(rng.uniform(0.2, 0.8))
        age.foot(bp, timber(0.185, 0.185, post_h, cracks=5, wane=0.020, facet=0.003, worn=0.9), T(px, py, Z_FLOOR + 0.10 + post_h / 2) @ Rz(float(rng.normal(0, 0.03))),
                 ("cellar_wood_rot", "cellar_wood_foot", DARK), (-post_h / 2 + 0.30, -post_h / 2 + 0.78), k)
        g, _ = age.stone(rng, [(-0.15, -0.15), (0.15, -0.15), (0.15, 0.15), (-0.15, 0.15)], joint=0.01, bulge=0.004, deep=0.13, step=0.1, chip=0.7)
        bp.add(g, "cellar_stone_damp", T(px, py, Z_FLOOR + 0.10), rnd=float(rng.uniform(0.2, 0.8)))
        s = -1 if px > 0 else 1
        bp.add(extrude([(0.0, 0.0), (0.0, -0.20), (0.05, -0.19), (0.13, -0.10), (0.20, -0.075), (0.29, -0.03), (0.30, 0.0)][::s], 0.075, 0.007), DARK, T(px + s * 0.09, py + (0.04 if py < 7 else -0.04), Z_JOIST_BOT - 0.003) @ S(s, 1, 1), rnd=float(rng.uniform(0.2, 0.8)))
        for a, z in ((0.05, 0.62), (-0.04, 0.70)): bp.add(revolve([(0.012, 0.0), (0.010, 0.012), (0.0, 0.014)], 7), OLD, T(px + a, py + (0.092 if py < 7 else -0.092), z), Rx(-PI / 2 if py < 7 else PI / 2), rnd=0.7)
    bp.build(coll)

    # Steep wooden ladder inside trapdoor shaft (dark weathered cellar wood)
    z0, z1 = Z_FLOOR, Z_JOIST_TOP
    y0, y1 = 6.96, 6.46
    h_lad = z1 - z0
    dy_lad = y1 - y0
    L_lad = math.hypot(h_lad, dy_lad)
    tilt = math.atan2(-dy_lad, h_lad)
    M_lad = T(0.0, 0.5 * (y0 + y1), 0.5 * (z0 + z1)) @ Rx(tilt)
    for sx in (-0.23, 0.23):
        bs.add(timber(0.055, 0.085, L_lad, cracks=2, wane=0.010, facet=0.0015, step=0.25, worn=0.6), OLD, M_lad, T(sx, 0, 0), rnd=0.3 + abs(sx + 0.23))
    for i in range(9):
        rz = -L_lad / 2 + 0.22 + i * (L_lad - 0.42) / 8
        dip = 0.010 * float(rng.uniform(0.6, 1.4))                    # trodden hollow in the middle
        bs.add(hewn(0.46, 0.046, 0.038, 0.009, 0.0010, 0.001, step=0.06, grain="x").warp(lambda v: v - np.c_[0 * v[:, 0], 0 * v[:, 0], dip * np.exp(-(v[:, 0] / 0.10) ** 2) * (v[:, 2] > 0)]), DRY, M_lad, T(0, 0, rz) @ Ry(float(rng.normal(0, 0.012))), rnd=float(rng.random()))
        for sx in (-0.23, 0.23):
            if i % 3 == 1: bs.add(tube([(sx + 0.036 * math.cos(a), 0.052 * math.sin(a), rz + 0.030 * math.sin(a * 0.5 + 1)) for a in np.linspace(0, 4 * PI, 15)], 0.0055, 3), "cellar_rope", M_lad, rnd=0.4)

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
                   "cellar_deck", T(pxc, 0.5 * (ya + yb), pzc), rnd=float(rng.uniform(0.10, 0.92)))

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
    planks(bt, DRY, M_t, 0.90, 1.70, 4, 0.040, gap=0.007)
    for dy in (-0.54, 0.54):
        bt.add(hewn(0.86, 0.08, 0.024, 0.005, 0.001, 0.001, step=0.3, chips=1, checks=1, grain="x"), DARK, M_t, T(0.0, dy, -0.031))
        [nail(bt, "cellar_iron", M_t @ T(x, dy + 0.012 * (i % 2), -0.043) @ Rx(PI)) for i, x in enumerate((-0.34, -0.11, 0.12, 0.33))]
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
        planks(ba, DRY, M_d @ Rx(PI / 2), leaf_w, dh, 3, 0.044, gap=0.006, cracks=0.8, chips=2)
        for bz in (-0.75, 0.0, 0.75):
            ba.add(hewn(leaf_w - 0.04, 0.024, 0.090, 0.006, 0.0012, 0.0015, step=0.25, chips=1, checks=1, grain="x"), DARK, M_d, T(0.0, -0.032, bz), rnd=float(0.5 + 0.3 * bz))
            [nail(ba, "cellar_iron", M_d @ T(x, -0.044, bz + 0.018 * (i % 2 * 2 - 1)) @ Rx(PI / 2), 0.010) for i, x in enumerate((-0.20, -0.02, 0.17))]
        for bz in (-0.65, 0.65):
            ba.add(hewn(0.34, 0.007, 0.036, 0.002, 0.0008, 0.001, step=0.12, grain="x"), "cellar_iron", M_d, T(s * 0.10, -0.030, bz + 0.02))
        ba.add(rbox(0.06, 0.022, 0.08, 0.003), "cellar_iron", M_d, T(-s * 0.20, -0.048, -0.10))
    ba.build(coll)


def build_wooden_sluice(coll):
    """Review fix #3: Traditional wooden pond sluice board in a carved stone groove, lifted by a timber windlass."""
    bs = Builder("cellar_decor")
    cy = 7.95
    bs.add(rbox(0.16, 0.56, 0.52, 0.004), "soot", T(X_MIN - 0.04, cy, Z_FLOOR + 0.26))
    def block(mat, x, y, z, w, d, h, g="z"): bs.add(hewn(w, d, h, 0.013, 0.0024, 0.0, step=0.16, chips=3, grain=g), mat, T(x, y, z), rnd=float(age.R.uniform(0.1, 0.9)))
    block("cellar_stone_wet", X_MIN + 0.16, cy, Z_FLOOR + 0.035, 0.36, 0.96, 0.07, "y")
    block("cellar_stone_damp", X_MIN + 0.13, cy, Z_FLOOR + 1.38, 0.28, 1.02, 0.14, "y")
    for sy in (-1, 1):
        py = cy + sy * 0.35; z = Z_FLOOR + 0.05
        for i, h in enumerate((0.46, 0.38, 0.44) if sy < 0 else (0.36, 0.49, 0.43)):                    # each jamb of three blocks, with the groove for the board in all of them
            m = ("cellar_stone_wet", "cellar_stone_damp", "cellar_stone_grit")[i]
            for x, y, w, d in ((0.06, py, 0.11, 0.14), (0.25, py, 0.10, 0.14), (0.14, py + sy * 0.08, 0.26, 0.08)): block(m, X_MIN + x, y, z + h / 2, w, d, h - 0.006)
            z += h
    for sy in (-1, 1):
        bs.add(timber(0.08, 0.24, 0.34, cracks=3, wane=0.010, step=0.08), DARK, T(X_MIN + 0.17, cy + sy * 0.34, Z_FLOOR + 1.56), Ry(PI / 2) @ Rz(PI / 2), rnd=0.4 + 0.1 * sy)
    block("cellar_stone_damp", X_MIN + 0.14, 7.12, Z_FLOOR + 0.17, 0.26, 0.32, 0.34)

    # Coiled hemp rope + dark damp timber drain bucket next to sluice
    pts = []
    for k in range(36):
        th = k * 0.42
        rr = 0.085 + 0.022 * (k / 36.0)
        pts.append((-3.68 + rr * math.cos(th), 8.80 + rr * math.sin(th), Z_FLOOR + 0.016 + 0.006 * (k // 12)))
    bs.add(tube(pts, 0.012, 6), "cellar_rope")
    M_k = T(-3.66, 8.80, Z_FLOOR + 0.004) @ Rx(0.03)                     # a bucket of staves, one of them sprung, with black water in it
    n = 13
    for i in range(n):
        a = 2 * PI * i / n; r0, r1 = 0.108, 0.136; tall = 0.285 + float(age.R.normal(0, 0.005)) - (0.05 if i == 4 else 0); wd = 2 * PI * r1 / n * 0.95
        g = hewn(wd, 0.017, tall, 0.004, 0.0007, 0.0006, step=0.10, chips=1, grain="z").warp(lambda v: np.c_[v[:, 0] * (r0 + (r1 - r0) * (v[:, 2] / 0.285 + 0.5)) / r1, v[:, 1], v[:, 2]])
        bs.add(g, "cellar_wood_foot" if i % 3 else OLD, M_k @ Rz(a) @ T(0, r0 + (r1 - r0) / 2 + (0.007 if i == 4 else 0), tall / 2) @ Rx(-math.atan2(r1 - r0, 0.285)), rnd=float(age.R.random()))
    bs.add(revolve([(0.0, 0.03), (0.108, 0.03)], 13), "cellar_wood_rot", M_k); bs.add(revolve([(0.0, 0.150), (0.115, 0.150)], 16), "cellar_water", M_k)
    for hz, hr in [(0.055, 0.124), (0.205, 0.140)]:
        bs.add(revolve([(hr, -0.012), (hr + 0.003, -0.010), (hr + 0.004, 0.010), (hr + 0.001, 0.012)], 22), "cellar_iron", M_k @ T(0, 0, hz) @ Rx(0.02))
    bs.add(tube([(0.137 * math.cos(a), 0.03 - 0.10 * math.sin(a), 0.262 + 0.05 * math.sin(a)) for a in np.linspace(0, PI, 12)], 0.007, 5), "cellar_rope", M_k)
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
        age.foot(bv, timber(0.056, 0.153, 0.76, cracks=3, wane=0.006, facet=0.0012, step=0.12), M_b @ T(0.0, dy, 0.0), ("cellar_wood_rot", "cellar_wood_foot"), (-0.06,), 0.5 + dy)
    for dz in (-0.24, 0.24):
        bv.add(hewn(0.068, 0.48, 0.036, 0.003, 0.0008, 0.0006, step=0.12, grain="y"), "cellar_iron", M_b, T(0.0, 0.0, dz))
    for dy in (-0.16, 0.16):
        bv.add(tube([(0.0, dy, 0.38), (0.0, dy, 0.96)], 0.010, 6), "cellar_rope", M_b)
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
            bv.add(tube(rc, 0.009, 5), "cellar_rope", M_w)
    # Iron axle extending through both brackets + forged wooden-grip crank arm on south end (0.16 m radius clears wall)
    bv.add(tube([(0.0, -0.44, 0.0), (0.0, 0.38, 0.0)], 0.014, 8), "cellar_iron", M_w)
    bv.add(rbox(0.030, 0.024, 0.18, 0.004), "cellar_iron", M_w, T(0.0, -0.44, -0.08))
    bv.add(column(0.018, 0.12, seg=8), "cellar_wood_plank", M_w @ T(0.0, -0.44, -0.16) @ Rx(PI / 2))
    bv.build(coll)


def _build_hinged_crate(coll, obj_id, name_en, name_zh, cx, cy, w, d, h, paper=None, tones=None):
    """Build a traditional mortised dark timber prop box with hinged lid (opening -1.48 rad around north edge)."""
    b = Builder(obj_id)
    th = 0.030
    bh = h - 0.045
    M = T(cx, cy, Z_FLOOR)
    b.part(obj_id, name=[name_en, name_zh], can=["search", "mark"], sound="wood",
           holds=[room_in(M, (0.0, 0.0, th + 0.5 * (bh - th - 0.02)),
                          (w - 2 * th - 0.04, d - 2 * th - 0.04, bh - th - 0.05))])
    b.add(rbox(w - 0.02, d - 0.02, th, 0.003), "cellar_wood_foot", M, T(0.0, 0.0, 0.5 * th))
    H = bh - th
    for sy in (-1, 1): planks(b, DRY, M @ T(0.0, sy * (0.5 * d - 0.5 * th), th + 0.5 * H) @ Rz(PI if sy > 0 else 0) @ Rx(PI / 2) @ Rz(PI / 2), H, w, 3, th * 0.92, gap=0.005, cracks=0.8, tones=tones)
    for sx in (-1, 1): planks(b, DRY, M @ T(sx * (0.5 * w - 0.5 * th), 0.0, th + 0.5 * H) @ Rz(sx * PI / 2) @ Rx(PI / 2) @ Rz(PI / 2), H, d - 2 * th, 3, th * 0.92, gap=0.005, cracks=0.6, tones=tones)
    for sx in (-1, 1):                                                     # upright battens the boards are nailed to, darker at the foot
        age.foot(b, timber(0.060, 0.018, H + 0.01, cracks=1, wane=0.005, facet=0.0009, step=0.10), M @ T(sx * (0.5 * w - 0.075), -0.5 * d - 0.007, th + 0.5 * H), ("cellar_wood_rot", DARK), (-0.12,), 0.5 + 0.2 * sx)
        [nail(b, "cellar_iron", M @ T(sx * (0.5 * w - 0.075) + 0.012 * (i % 2 * 2 - 1), -0.5 * d - 0.016, z) @ Rx(PI / 2), 0.0065) for i, z in enumerate((0.08, 0.16, 0.25, 0.33, 0.42))]
        b.add(tube([(sx * (0.5 * w + 0.004), -0.07, bh - 0.12), (sx * (0.5 * w + 0.026), -0.05, bh - 0.17), (sx * (0.5 * w + 0.030), 0.0, bh - 0.19), (sx * (0.5 * w + 0.026), 0.05, bh - 0.17), (sx * (0.5 * w + 0.004), 0.07, bh - 0.12)], 0.0085, 5), "cellar_rope", M)
    if paper: F.picture(b, M @ T(0.17 * w, -0.5 * d - 0.0110, th + 0.52 * H) @ Ry(0.05), 0.115, 0.23, "cellar_paint", papers.cut(papers.FLAT, paper), curl=0.004)
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.add(rbox(0.042, 0.042, 0.048, 0.002), "cellar_iron", M,
                  T(sx * (0.5 * w - 0.015), sy * (0.5 * d - 0.015), bh - 0.03))
    b.add(rbox(0.075, 0.014, 0.065, 0.002), "cellar_bronze", M, T(0.0, -0.5 * d - 0.005, bh - 0.05))

    L = M @ T(0.0, 0.0, bh + 0.003)
    b.part(f"{obj_id}.lid", of=obj_id, name=[f"{name_en} lid", f"{name_zh}盖"],
           state="leaf", can=["open", "mark"], sound="wood", start="shut",
           hinge=turn_about(L, (0.0, 0.5 * d, 0.018), (1, 0, 0), -1.48), on=obj_id)
    planks(b, DRY, L @ T(0.0, 0.0, 0.018) @ Rz(PI / 2), d + 0.016, w + 0.016, 3, 0.032, gap=0.006, ends=0.006, cracks=1.0, chips=2, tones=tones)
    for sx in (-0.35 * w, 0.35 * w):
        b.add(timber(0.058, 0.016, d - 0.03, cracks=1, wane=0.005, facet=0.0009, step=0.12), DARK, L @ T(sx, 0.0, 0.041) @ Rx(PI / 2), rnd=0.5 + sx)
        [nail(b, "cellar_iron", L @ T(sx + 0.012 * (i % 2 * 2 - 1), y, 0.0495), 0.0065) for i, y in enumerate((-0.21, -0.12, 0.02, 0.12, 0.21))]
    b.build(coll)


def build_hiding_places(coll):
    """All 6 hiding places from the plan (boxes, tall fits_a_person trunk, leaning flat, loose brick, sump grate)."""
    # Hiding #1: Puppet prop box (NW along north wall, clear of NW corner post at x=-3.84)
    _build_hinged_crate(coll, "cellar.crate_puppets", "puppet prop box", "旧皮影箱",
                        cx=-3.24, cy=9.84, w=0.80, d=0.58, h=0.52, paper="puppets")

    # Hiding #2: Bamboo-hat crate (NE along north wall)
    _build_hinged_crate(coll, "cellar.crate_hats", "bamboo-hat crate", "斗笠箱",
                        cx=2.70, cy=9.84, w=0.76, d=0.56, h=0.52, paper="hats", tones=(OLD, DRY, OLD))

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
    planks(bt, DRY, M_tr @ T(0.0, 0.0, th - 0.02), tw + 0.02, td + 0.02, 3, 0.036, ends=0.005, cracks=1.0, chips=2)
    planks(bt, DRY, M_tr @ T(0.5 * tw - 0.5 * wt, 0.0, 0.5 * th) @ Rz(PI / 2) @ Rx(PI / 2), td, th - 0.08, 4, wt * 0.9)
    for sy in (-1, 1):
        planks(bt, DRY, M_tr @ T(-0.5 * wt, sy * (0.5 * td - 0.5 * wt), 0.5 * th) @ Rx(PI / 2), tw - wt, th - 0.08, 3, wt * 0.9, cracks=0.8)
    for sy in (-1, 1):
        age.foot(bt, timber(0.044, 0.044, th - 0.045, cracks=2, wane=0.007, facet=0.001, worn=0.8), M_tr @ T(-0.5 * tw + 0.021, sy * (0.5 * td - 0.021), 0.5 * (th - 0.045)), ("cellar_wood_rot", DARK), (-0.70,), 0.5 + 0.2 * sy)
    # the rail the costumes hung from
    bt.add(tube([(0.17, -0.40, th - 0.14), (0.17, 0.40, th - 0.14)], 0.011, 7), OLD, M_tr)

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
        D = M_dr @ Rz(-PI / 2) @ Rx(PI / 2)                               # X along the door, Y up, Z towards whoever stands in front of it
        for q in (-1, 1): bt.add(timber(0.062, 0.030, door_h, cracks=2, wane=0.005, facet=0.0009, step=0.24, worn=0.9 if q == sy else 0.2), DARK, M_dr @ T(0.0, q * (0.5 * door_w - 0.031), 0.0) @ Rz(PI / 2), rnd=0.5 + 0.2 * q * sy)
        planks(bt, DRY, D @ T(0.0, 0.0, -0.003), door_w - 0.118, door_h - 0.02, 2, 0.018, gap=0.004, cracks=1.0)
        for z in (-0.5 * door_h + 0.045, -0.10, 0.42, 0.5 * door_h - 0.035):
            bt.add(hewn(0.030, door_w - 0.116, 0.074, 0.005, 0.001, 0.0008, step=0.12, chips=1, checks=1, grain="y"), DARK, M_dr, T(-0.001, 0.0, z), rnd=float(0.5 + z * 0.4))
        for z in (-0.62, 0.62): bt.add(hewn(0.005, 0.20, 0.034, 0.002, 0.0006, 0.0006, step=0.08, grain="y"), "cellar_iron", M_dr, T(-0.018, sy * (0.5 * door_w - 0.105), z))
        if sy < 0: F.picture(bt, M_dr @ T(-0.0095, 0.005, 0.165) @ Rz(-PI / 2) @ Ry(-0.04), 0.17, 0.34, "cellar_paint", papers.cut(papers.FLAT, "costumes"), curl=0.006)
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
        age.foot(bb, timber(0.055, 0.045, 1.66, cracks=2, wane=0.006, facet=0.0011), M_bd @ T(sx, 0.0, 0.84) @ tilt_bd, ("cellar_wood_rot", DRY), (-0.62,), 0.5 + 0.4 * sx)
    for sz in (0.06, 0.84, 1.62):
        bb.add(timber(0.036, 0.05, 1.08, cracks=1, wane=0.006, facet=0.0011), DRY, M_bd @ T(0.0, -0.004, sz) @ tilt_bd @ Ry(PI / 2) @ Rz(PI / 2), rnd=float(sz % 1))
    # The painted cloth, nailed to the front of the frame. It looks into the room (+Y), sags between its nails and is torn through beside the pavilion
    r = np.random.default_rng(77); W, H = 1.13, 1.625; Mc = M_bd @ T(0.0, 0.0, 0.84) @ tilt_bd @ T(0.0, 0.025, 0.0) @ Rz(PI)
    box = np.vstack([np.linspace(p, q, n, endpoint=False) for p, q, n in (((-W / 2, -H / 2), (W / 2, -H / 2), 12), ((W / 2, -H / 2), (W / 2, H / 2), 16), ((W / 2, H / 2), (-W / 2, H / 2), 12), ((-W / 2, H / 2), (-W / 2, -H / 2), 16))])
    box[1:12, 1] += r.uniform(-0.004, 0.018, 11)
    tear = np.array([(-0.400, 0.300), (-0.385, 0.215), (-0.392, 0.120), (-0.370, 0.030), (-0.376, -0.050), (-0.352, -0.115), (-0.290, -0.128), (-0.225, -0.108), (-0.170, -0.122), (-0.205, -0.085), (-0.262, -0.050), (-0.300, 0.010), (-0.330, 0.095), (-0.352, 0.200), (-0.383, 0.290)]) + r.normal(0, 0.004, (15, 2))
    slit = np.array([(0.415, -0.52), (0.430, -0.60), (0.422, -0.70), (0.440, -0.62), (0.436, -0.545)])
    gx, gz = np.meshgrid(np.linspace(-0.46, 0.46, 13) * W, np.linspace(-0.47, 0.47, 18) * H); v, f = age._fill(box, [tear, slit], np.stack([gx.ravel(), gz.ravel()], 1) + r.normal(0, 0.006, (gx.size, 2)))
    sag = lambda x, z: 0.007 * np.sin(x * 7 + 1.2 * np.sin(z * 3)) * np.cos(z * 2.2) - 0.012 * np.exp(-((x + 0.28) / 0.13) ** 2 - ((z - 0.02) / 0.2) ** 2) - 0.010 * np.clip((-H / 2 + 0.10 - z) / 0.10, 0, 1) * (1 + np.sin(x * 11))
    u0, v0, u1, v1 = papers.cut(papers.FLAT, "scene", 6); at = lambda x, z: np.stack([u0 + (np.asarray(x) / W + 0.5).clip(0, 1) * (u1 - u0), v0 + (np.asarray(z) / H + 0.5).clip(0, 1) * (v1 - v0)], 1)
    P = np.column_stack([v[:, 0], sag(v[:, 0], v[:, 1]) - 0.004, v[:, 1]]); a = P[f]; f = np.where((np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0])[:, 1] > 0)[:, None], f[:, ::-1], f); bb.add(Geo(P, t=f, uv=at(v[:, 0], v[:, 1])), "cellar_paint", Mc, rnd=0.5)
    # the torn corner hangs down and shows the bare back of the cloth
    b0 = papers.cut(papers.FLAT, "bare"); n = 8; k = np.linspace(0, 1, n + 1)[:, None]; top = np.stack([np.interp(k[:, 0], [0, 1], [-0.352, -0.19]), -0.115 - 0.012 * np.sin(k[:, 0] * PI)], 1); U = np.linspace(0, 1, 7)
    fl = np.stack([np.stack([top[:, 0] + 0.02 * u * (0.5 - k[:, 0]), -0.010 - 0.050 * np.sin(u * 2.4) * (1 - 0.4 * k[:, 0]), top[:, 1] - u * (0.20 - 0.10 * k[:, 0] + 0.015 * np.sin(k[:, 0] * 17))], 1) for u in U], 1).reshape(-1, 3); i, j = np.meshgrid(np.arange(n), np.arange(6), indexing="ij"); q = lambda a_, c_: (a_ * 7 + c_).ravel()
    bb.add(Geo(fl, np.stack([q(i, j + 1), q(i + 1, j + 1), q(i + 1, j), q(i, j)], 1), uv=np.stack([b0[0] + np.repeat(k[:, 0], 7) * 0.12, b0[1] + np.tile(U, n + 1) * 0.12], 1)), "cellar_paint", Mc, rnd=0.5)
    for x in np.linspace(-0.53, 0.53, 9): [nail(bb, "cellar_iron", Mc @ T(float(x), sag(float(x), z) - 0.005, z) @ Rx(PI / 2), 0.007) for z in (0.785, -0.755) if r.random() < 0.8]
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
    bl.add(hewn(0.35, 0.18, 0.25, 0.014, 0.0012, 0.0, step=0.18, chips=2, grain="x"), "cellar_brick_loose", M_br)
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
    planks(bw, DRY, M_wt @ T(0.0, 0.0, th - 0.019), tw, td - 0.10, 4, 0.036, gap=0.005, cracks=1.0, chips=3, tones=(DRY, OLD, DRY, DRY))
    for sy in (-1, 1): bw.add(timber(0.048, 0.040, tw + 0.012, cracks=1, wane=0.007, facet=0.001, step=0.10), DARK, M_wt @ T(0.0, sy * (0.5 * td - 0.024), th - 0.020) @ Ry(PI / 2) @ Rz(PI / 2), rnd=0.5 + 0.2 * sy)
    for sy in (-0.5 * td + 0.07, 0.5 * td - 0.07):
        bw.add(hewn(tw - 0.08, 0.030, 0.09, 0.005, 0.001, 0.001, step=0.2, chips=1, checks=1, grain="x"), DARK, M_wt, T(0.0, sy, th - 0.09))
    for sx in (-0.5 * tw + 0.06, 0.5 * tw - 0.06):
        bw.add(hewn(0.030, td - 0.14, 0.09, 0.005, 0.001, 0.001, step=0.25, chips=2, checks=2, grain="y"), DARK, M_wt, T(sx, 0.0, th - 0.09))
        for sy in (-0.5 * td + 0.07, 0.5 * td - 0.07):
            age.foot(bw, timber(0.060, 0.060, th - 0.04, cracks=2, wane=0.008, facet=0.0012, step=0.13), M_wt @ T(sx, sy, 0.5 * (th - 0.04)), ("cellar_wood_rot", "cellar_wood_foot", DARK), (-0.26, -0.10), 0.5 + sx)
    bw.add(timber(0.045, 0.040, td - 0.16, cracks=1, wane=0.008, facet=0.0012, worn=1.2), DARK, M_wt @ T(0.0, 0.0, 0.22) @ Rx(PI / 2), rnd=0.35)
    for sy in (-1, 1): bw.add(timber(0.035, 0.040, tw - 0.12, cracks=1, wane=0.007, facet=0.001, step=0.12), DARK, M_wt @ T(0.0, sy * (0.5 * td - 0.07), 0.22) @ Ry(PI / 2), rnd=0.6)
    bw.build(coll)

    bl = Builder("cellar.stair_ledge")
    M_sl = T(1.47, 10.01, Z_FLOOR)
    bl.part("cellar.stair_ledge", name=["arch stone ledge", "拱门石台"],
            can=["mark"], sound="stone",
            places={"stair_ledge.1": [1.45, 10.00, Z_FLOOR + 0.64],
                    "stair_ledge.2": [1.85, 10.00, Z_FLOOR + 0.64]})
    bl.add(hewn(1.22, 0.50, 0.08, 0.012, 0.0012, 0.0, step=0.20, chips=2, grain="x"), "cellar_stone_pale", M_sl, T(0.0, 0.0, 0.60))
    for sx in (-0.42, 0.42):
        z = 0.0
        for h in (0.24, 0.32): bl.add(hewn(0.28, 0.44, h - 0.006, 0.014, 0.0026, 0.0, step=0.12, chips=3, grain="y"), "cellar_stone_damp" if z else "cellar_stone_wet", M_sl, T(sx, 0.0, z + h / 2), rnd=float(0.5 + sx * 0.7)); z += h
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
    # A flat figure of painted hide (papers.py), its two rods beside it
    flat = Rx(-PI / 2); u0, v0, u1, v1 = papers.cut(papers.TRACES, "puppet")
    F.picture(bp, M_p @ T(0.0, -0.02, 0.005) @ Rz(1.25) @ flat, 0.46, 0.302, "cellar_puppet", (u0, v0, u1, v1), wave=0.0015)
    bp.add(tube([(-0.01, 0.02, 0.009), (0.13, -0.32, 0.007)], 0.0035, 5), "plain_wood", M_p)
    bp.add(tube([(0.10, 0.03, 0.009), (0.17, -0.29, 0.007)], 0.0035, 5), "plain_wood", M_p)
    bp.part("cellar.old_puppet.broken", of="cellar.old_puppet",
            name=["chipped shadow puppet", "旧皮影"], state="whole",
            can=["lift"], sound="wood", shown=["broken"], start="whole", hidden=True)
    m = u0 + (u1 - u0) * 0.38                                             # torn across the chest
    F.picture(bp, M_p @ T(-0.03, 0.12, 0.004) @ Rz(1.9) @ flat, 0.46 * 0.38, 0.302, "cellar_puppet", (u0, v0, m, v1), wave=0.0015)
    F.picture(bp, M_p @ T(0.05, -0.09, 0.004) @ Rz(0.7) @ flat, 0.46 * 0.62, 0.302, "cellar_puppet", (m, v0, u1, v1), wave=0.0015)
    bp.add(tube([(-0.05, -0.10, 0.006), (-0.09, -0.26, 0.006)], 0.0035, 5), "plain_wood", M_p)
    bp.build(coll)

    # 2. White greasepaint stoneware jar (cellar.paint_jar — lift, break) on work_table
    bj = Builder("cellar.paint_jar")
    M_j = T(3.56, 6.46, Z_FLOOR + 0.782)
    bj.part("cellar.paint_jar.whole", of="cellar.paint_jar",
            name=["white greasepaint jar", "油彩瓷罐"], state="whole",
            can=["lift", "break"], sound="china", shown=["whole"], start="whole")
    j_prof = [(0.0, 0.0), (0.052, 0.0), (0.072, 0.065), (0.070, 0.125),
              (0.046, 0.155), (0.052, 0.168), (0.040, 0.168), (0.040, 0.128), (0.0, 0.128)]
    bj.add(revolve(j_prof, 16), "cellar_jar", M_j)
    bj.add(revolve([(0.0, 0.128), (0.039, 0.128), (0.039, 0.136), (0.0, 0.136)], 12), "cellar_pigment", M_j)
    bj.add(revolve([(0.0, 0.0), (0.050, 0.0), (0.048, 0.015), (0.016, 0.025), (0.0, 0.025)], 14),
           "cellar_jar", M_j @ T(-0.11, 0.05, 0.0))
    bj.part("cellar.paint_jar.broken", of="cellar.paint_jar",
            name=["white greasepaint jar", "油彩瓷罐"], state="whole",
            can=["lift"], sound="china", shown=["broken"], start="whole", hidden=True)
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
    # a forged leaf nailed to the wall, a bent arm, and on it a shallow dish of oil with a lip for the wick
    b.add(extrude([(0.0, -0.125), (0.022, -0.09), (0.036, -0.02), (0.030, 0.045), (0.044, 0.075), (0.0, 0.125), (-0.044, 0.075), (-0.030, 0.045), (-0.036, -0.02), (-0.022, -0.09)], 0.008, 0.002), "cellar_iron", M @ Rz(PI / 2))
    for z_n in (-0.075, 0.062): nail(b, "cellar_iron", M @ T(side_x * 0.004, 0.0, z_n) @ Ry(side_x * PI / 2), 0.009)
    b.add(tube([(0.0, 0.0, -0.045), (side_x * 0.030, 0.0, -0.060), (side_x * 0.062, 0.0, -0.045), (side_x * 0.070, 0.0, -0.006)], [0.010, 0.008, 0.007, 0.007], 6), "cellar_iron", M)
    lip = lambda th: 1 + 0.22 * np.exp(-((((th - (0 if side_x > 0 else PI)) + PI) % (2 * PI) - PI) / 0.30) ** 2)
    b.add(revolve([(0.0, -0.004), (0.030, -0.003), (0.052, 0.012), (0.058, 0.026), (0.054, 0.027), (0.046, 0.015), (0.0, 0.008)], 20, wob=lip), "cellar_brazier", M @ T(side_x * 0.07, 0.0, 0.0))
    b.add(revolve([(0.0, 0.016), (0.047, 0.016)], 18), "oil", M @ T(side_x * 0.07, 0.0, 0.0))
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
            state="flame", can=["light", "search"], sound="china", start="out",
            light=dict(at=[bx, by, round(Z_FLOOR + 0.54, 3)], strength=0.70, glow=2.2))
    # Three-footed clay basin, thrown by hand, black with soot, held together by an iron hoop; grey ash with dead charcoal in it
    r = np.random.default_rng(31); wob = lambda th: 1 + 0.010 * np.sin(2 * th + 1) + 0.006 * np.sin(5 * th)
    prof = [(0.0, 0.070), (0.10, 0.068), (0.155, 0.085), (0.200, 0.140), (0.226, 0.215), (0.234, 0.290), (0.229, 0.340), (0.236, 0.352), (0.250, 0.362), (0.255, 0.378), (0.248, 0.392), (0.232, 0.394), (0.216, 0.384), (0.208, 0.355), (0.200, 0.300), (0.190, 0.270)]
    bf.add(revolve(prof, 30, wob=wob), "cellar_brazier", M_br)
    bf.add(revolve([(0.2345, 0.262), (0.2385, 0.264), (0.2395, 0.284), (0.2355, 0.287)], 30, wob=wob), "cellar_iron", M_br)
    for k in range(3):
        a = k * 2 * PI / 3 + 0.4
        bf.add(tube([(0.115 * math.cos(a), 0.115 * math.sin(a), 0.115), (0.165 * math.cos(a), 0.165 * math.sin(a), 0.085), (0.178 * math.cos(a), 0.178 * math.sin(a), 0.040), (0.172 * math.cos(a), 0.172 * math.sin(a), 0.0)], [0.042, 0.036, 0.026, 0.030], 8), "cellar_brazier", M_br)
    for sx in (-1, 1): bf.add(tube([(sx * (0.232 + 0.026 * math.sin(t)), 0.045 * math.cos(t), 0.322 - 0.034 * math.sin(t) ** 2) for t in np.linspace(0, PI, 9)], 0.0075, 6), "cellar_iron", M_br)
    ash = sheet(lambda U, V: (0.206 * U * np.cos(V * 2 * PI), 0.206 * U * np.sin(V * 2 * PI), 0.296 + 0.045 * (1 - U ** 2) + 0.007 * np.sin(V * 2 * PI * 3 + U * 7) * U * (1 - U) * 4), 6, 20); ash.uv = None
    bf.add(ash, "cellar_ash", M_br)
    for k in range(15):
        a, d = r.uniform(0, 2 * PI), 0.15 * math.sqrt(r.random()); L = r.uniform(0.035, 0.075)
        bf.add(hewn(L, r.uniform(0.016, 0.026), 0.020, 0.005, 0.0018, 0.0, step=0.02, grain="x"), "cellar_coal" if k % 4 else "cellar_ash", M_br @ T(d * math.cos(a), d * math.sin(a), 0.345 - 0.9 * d * d + 0.004) @ Rz(r.uniform(0, 6.3)) @ Ry(r.normal(0, 0.25)), rnd=float(r.random()))
    bf.add(ball(0.030, 0.026, 0.016, 8, 5), "room_paper", M_br @ T(0.0, 0.0, 0.345))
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

    from cellar import props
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
    props.build(root)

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
