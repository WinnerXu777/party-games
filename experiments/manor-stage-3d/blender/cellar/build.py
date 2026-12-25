"""Cellar under the Opera Stage (台下地窖) — Step A sample (repaired for live game renderer).

Built with opera_stage.kit, family_house.wear, and family_house.surfaces so it exports
directly through family_house/live/phone.py and renders in the game's own Three.js
renderer via family_house/live/shoot.js (no Cycles fallback, zero new texture downloads).

Exact courtyard-axis measures from repaired A3 plan (antigravity-cellar-plan.md):
  - Interior: x = -4.00..4.00, y = 5.25..10.30, floor z = -1.40
  - Headroom: joist underside z = 0.765 (2.165 m clear), deck top z = 1.020
  - Split mid joist at y = 7.00 around trapdoor shaft (x = -0.50..0.50, y = 6.30..8.10)
  - North upright arch door: x = -0.60..0.60, y = 10.30..10.94, clear h = 2.165 m
    (nothing built in the back yard beyond y = 10.94)
  - 30 mm plank slits & 4 broken-board holes strictly outside stage carpet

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

from opera_stage import kit
from opera_stage.kit import Builder, Geo, S, T, Rx, Ry, Rz, ball, beam, extrude, join, rbox, revolve, sheet, tube
from family_house import surfaces
from family_house.wear import R as WR, chunk, column, hewn, slab

PI = math.pi

# ---- Exact courtyard-axis measures from repaired A3 plan ----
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

# Stage carpet (opaque above deck; all slits & holes stay strictly outside!)
CARPET_X0, CARPET_X1 = -2.35, 2.35
CARPET_Y0, CARPET_Y1 = 5.60, 8.70

# Four broken-board holes strictly outside carpet: (name, cx, cy, hx, hy)
BROKEN_HOLES = [
    ("nw_hole", -2.70, 9.20, 0.06, 0.15),   # 12 x 30 cm directly over finished NW corner
    ("ne_hole",  2.75, 9.15, 0.055, 0.14),
    ("w_hole",  -3.10, 7.10, 0.055, 0.12),
    ("e_hole",   3.10, 7.35, 0.06, 0.13),
]

# Trapdoor shaft
TRAP_X0, TRAP_X1 = -0.50, 0.50
TRAP_Y0, TRAP_Y1 = 6.30, 8.10

# North upright arch & door (interior only; nothing beyond y = 10.94)
ARCH_X0, ARCH_X1 = -0.60, 0.60
ARCH_Y0, ARCH_Y1 = 10.30, 10.94
ARCH_Z_TOP = 0.765

# Finished NW corner boundary
FIN_X1 = -1.20
FIN_Y0 = 7.40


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


def stone_mat_for_z(z, along=0.0, leak_boost=0.0):
    """Organic dampness & moss rising higher near the valve and NW corner (no flat stripe or green slab)."""
    ze = z - leak_boost - 0.14 * math.sin(along * 1.45 + 0.6)
    if ze < -1.04:
        return "cellar_stone_wet"
    if ze < -0.42:
        return "cellar_stone_damp"
    return "cellar_stone_dry"


def build_nw_masonry(coll):
    """Laid running-bond stone block walls with deep recessed mortar joints & damp lower courses."""
    rng = np.random.default_rng(1042)
    b = Builder("cellar_nw_masonry")

    wall_h = Z_JOIST_TOP - Z_FLOOR  # 2.365 m
    z0 = Z_FLOOR - 0.03
    course_h = 0.215
    n_courses = int(math.ceil((Z_JOIST_TOP - z0) / course_h))
    joint = 0.011

    # Recessed dark damp mortar backing planes (18 mm behind nominal inner face)
    b.add(rbox(0.06, Y_MAX - FIN_Y0 + 0.06, wall_h + 0.12, 0.002), "cellar_mortar",
          T(X_MIN - 0.048, 0.5 * (FIN_Y0 + Y_MAX), 0.5 * (Z_FLOOR + Z_JOIST_TOP)))
    b.add(rbox(FIN_X1 - X_MIN + 0.06, 0.06, wall_h + 0.12, 0.002), "cellar_mortar",
          T(0.5 * (X_MIN + FIN_X1), Y_MAX + 0.048, 0.5 * (Z_FLOOR + Z_JOIST_TOP)))

    # West wall: inner face at x = X_MIN (-4.00), facing +X, spanning y = FIN_Y0..Y_MAX
    for c in range(n_courses):
        zc = z0 + (c + 0.5) * course_h
        if zc - 0.5 * course_h > Z_JOIST_TOP + 0.02:
            break
        bh = min(course_h - joint, (Z_JOIST_TOP + 0.02) - (zc - 0.5 * course_h))
        y = FIN_Y0 + (0.24 if c % 2 else 0.0)
        if c % 2:
            bw0 = 0.24 - joint
            g = slab(bw0, bh, 0.055, ch=0.008, chip=0.42, crack=0.0, size=0.65, step=0.22)[0]
            depth_jit = float(rng.normal(0.0, 0.0035))
            M = T(X_MIN + depth_jit, FIN_Y0 + 0.12, zc) @ Ry(PI / 2) @ Rz(PI / 2)
            b.add(g, stone_mat_for_z(zc + float(rng.uniform(-0.18, 0.18)), FIN_Y0 + 0.12, 0.05), M, rnd=float(rng.uniform(0.15, 0.90)))
        while y < Y_MAX - 0.08:
            step = float(rng.uniform(0.40, 0.56))
            y1 = min(y + step, Y_MAX)
            bw = (y1 - y) - joint
            if bw < 0.14:
                break
            ym = 0.5 * (y + y1)
            leak = 0.32 * math.exp(-((ym - 8.92) / 0.85) ** 2)
            g = slab(bw, bh, 0.055, ch=0.008, chip=0.48, crack=0.08 if bw > 0.36 else 0.0, size=0.70, step=0.22)
            depth_jit = float(rng.normal(0.0, 0.0040))
            M = T(X_MIN + depth_jit, ym, zc) @ Ry(PI / 2) @ Rz(PI / 2)
            mat = stone_mat_for_z(zc + float(rng.uniform(-0.20, 0.20)), ym, leak)
            k = float(rng.uniform(0.10, 0.92))
            for piece in g:
                b.add(piece, mat, M, rnd=k)
            y = y1

    # North wall: inner face at y = Y_MAX (10.30), facing -Y, spanning x = X_MIN..FIN_X1
    for c in range(n_courses):
        zc = z0 + (c + 0.5) * course_h
        if zc - 0.5 * course_h > Z_JOIST_TOP + 0.02:
            break
        bh = min(course_h - joint, (Z_JOIST_TOP + 0.02) - (zc - 0.5 * course_h))
        x = X_MIN + (0.0 if c % 2 else 0.25)
        if not (c % 2):
            bw0 = 0.25 - joint
            g = slab(bw0, bh, 0.055, ch=0.008, chip=0.42, crack=0.0, size=0.65, step=0.22)[0]
            depth_jit = float(rng.normal(0.0, 0.0035))
            M = T(X_MIN + 0.125, Y_MAX + depth_jit, zc) @ Rx(PI / 2)
            b.add(g, stone_mat_for_z(zc + float(rng.uniform(-0.18, 0.18)), X_MIN + 0.125, 0.22), M, rnd=float(rng.uniform(0.15, 0.90)))
        while x < FIN_X1 - 0.08:
            step = float(rng.uniform(0.40, 0.58))
            x1 = min(x + step, FIN_X1)
            bw = (x1 - x) - joint
            if bw < 0.14:
                break
            xm = 0.5 * (x + x1)
            leak = 0.22 * math.exp(-((xm - X_MIN) / 1.15) ** 2)
            g = slab(bw, bh, 0.055, ch=0.008, chip=0.48, crack=0.08 if bw > 0.36 else 0.0, size=0.70, step=0.22)
            depth_jit = float(rng.normal(0.0, 0.0040))
            M = T(xm, Y_MAX + depth_jit, zc) @ Rx(PI / 2)
            mat = stone_mat_for_z(zc + float(rng.uniform(-0.20, 0.20)), xm, leak)
            k = float(rng.uniform(0.10, 0.92))
            for piece in g:
                b.add(piece, mat, M, rnd=k)
            x = x1

    # Small fallen stone & mortar crumbs along the damp wall-floor angle (natural decay, no skirting slab)
    for cx, cy in [(-3.91, 8.22), (-3.89, 8.58), (-3.92, 9.30), (-3.76, 10.19), (-2.64, 10.21), (-2.12, 10.18)]:
        for _ in range(3):
            s = float(rng.uniform(0.016, 0.036))
            dx, dy = float(rng.uniform(-0.07, 0.07)), float(rng.uniform(-0.07, 0.07))
            b.add(chunk(s, seg=7, rings=4, flat=0.55), "cellar_stone_wet",
                  T(cx + dx, cy + dy, Z_FLOOR + s * 0.25), Rz(float(rng.uniform(0, 2 * PI))), rnd=float(rng.random()))

    b.build(coll)


def build_nw_floor_and_puddle(coll):
    """Worn staggered flagstones with recessed dark joints and mirror-gloss water pooling inside the joints."""
    rng = np.random.default_rng(2088)
    bf = Builder("cellar_nw_floor")
    bw = Builder("cellar_nw_water")

    # Damp dark mud/mortar bed beneath all recessed joints
    bf.add(rbox(FIN_X1 - X_MIN + 0.12, Y_MAX - FIN_Y0 + 0.12, 0.024, 0.002), "soil",
           T(0.5 * (X_MIN + FIN_X1), 0.5 * (FIN_Y0 + Y_MAX), Z_FLOOR - 0.032))

    # Puddle basin centered beneath NW broken hole & sluice drain drip zone
    px, py = -3.05, 8.95

    def floor_sag(x, y):
        d2 = ((x - px) / 0.72) ** 2 + ((y - py) / 0.68) ** 2
        return -0.0075 * math.exp(-d2)

    row_d = 0.44
    col_w = 0.54
    joint = 0.018
    y = FIN_Y0
    r_idx = 0
    while y < Y_MAX - 0.05:
        y1 = min(y + row_d, Y_MAX)
        sd = (y1 - y) - joint
        x = X_MIN + (0.24 if r_idx % 2 else 0.0)
        if r_idx % 2:
            sw0 = 0.24 - joint
            cx0, cy0 = X_MIN + 0.12, 0.5 * (y + y1)
            dist = math.hypot(cx0 - px, cy0 - py)
            mat = "cellar_flag_wet" if dist < 1.15 else "cellar_flag_dry"
            for piece in slab(sw0, sd, 0.038, ch=0.006, chip=0.40, crack=0.0, size=0.65, step=0.22):
                bf.add(piece, mat, T(cx0, cy0, Z_FLOOR + floor_sag(cx0, cy0) + float(rng.normal(0, 0.0014))),
                       rnd=float(rng.uniform(0.15, 0.90)))
        while x < FIN_X1 - 0.05:
            x1 = min(x + col_w, FIN_X1)
            sw = (x1 - x) - joint
            if sw < 0.12:
                break
            cx, cy = 0.5 * (x + x1), 0.5 * (y + y1)
            dist = math.hypot(cx - px, cy - py)
            mat = "cellar_flag_wet" if dist < 1.18 else "cellar_flag_dry"
            z_top = Z_FLOOR + floor_sag(cx, cy) + float(rng.normal(0, 0.0015))
            k = float(rng.uniform(0.12, 0.92))
            for piece in slab(sw, sd, 0.038, ch=0.006, chip=0.42, crack=0.14 if sw > 0.36 else 0.0, size=0.72, step=0.24):
                bf.add(piece, mat, T(cx, cy, z_top), rnd=k)
            x = x1
        y = y1
        r_idx += 1

    # Continuous dark mirror-gloss water film sitting INSIDE the recessed flagstone joints (z = Z_FLOOR - 0.0095):
    # Every stone face stays visible (wet & glossy around the drip zone) while the 18 mm recessed joints
    # and chipped stone corners pool with dark glossy water that mirrors the lantern light!
    water_z = Z_FLOOR - 0.0095
    g_water = sheet(
        lambda U, V: (
            -3.98 + U * 2.15,
            7.85 + V * 2.25,
            np.full_like(U, water_z),
        ),
        14, 14,
    )
    bw.add(g_water, "cellar_water")

    bf.build(coll)
    bw.build(coll)


def build_sluice_valve(coll):
    """Late-Qing / early-Republic forged-iron & bronze pond sluice valve (水闸铁轮) on the west wall."""
    b = Builder("cellar_valve")
    vy, vz = 8.92, -0.78

    # Carved dark bluestone conduit collar mortared into west masonry wall
    for piece in slab(0.36, 0.36, 0.055, ch=0.010, chip=0.35, crack=0.0, size=0.6):
        b.add(piece, "cellar_stone_damp", T(X_MIN + 0.032, vy, vz) @ Ry(PI / 2))

    # Main cast-iron inlet pipe emerging +X from west wall, with bolted flange collar
    pipe_prof = [
        (0.060, 0.00), (0.062, 0.04), (0.092, 0.045), (0.092, 0.072),
        (0.060, 0.076), (0.056, 0.255), (0.088, 0.260), (0.088, 0.285),
        (0.058, 0.290), (0.058, 0.340), (0.0, 0.340),
    ]
    b.add(revolve(pipe_prof, seg=24), "cellar_iron", T(X_MIN + 0.01, vy, vz) @ Ry(PI / 2))

    # 8 forged hex bolts around the inner wall flange
    for i in range(8):
        ang = i * PI / 4.0
        by = vy + 0.076 * math.cos(ang)
        bz = vz + 0.076 * math.sin(ang)
        b.add(revolve([(0.010, 0.0), (0.010, 0.036), (0.0, 0.036)], seg=6), "cellar_iron",
              T(X_MIN + 0.052, by, bz) @ Ry(PI / 2))

    # Vertical gate-valve body & lower drain elbow dropping into the wet floor gully
    body_x = X_MIN + 0.32
    body_prof = [
        (0.052, -0.58), (0.058, -0.45), (0.062, -0.18), (0.086, -0.14),
        (0.086, 0.14), (0.064, 0.17), (0.042, 0.20), (0.042, 0.24), (0.0, 0.24),
    ]
    b.add(revolve(body_prof, seg=24), "cellar_iron", T(body_x, vy, vz))

    # Forged-iron arched yoke + bronze packing nut & threaded rising stem
    for sy in (-1, 1):
        pts = [(body_x, vy + sy * 0.065, vz + 0.16),
               (body_x, vy + sy * 0.082, vz + 0.27),
               (body_x, vy + sy * 0.052, vz + 0.37),
               (body_x, vy, vz + 0.40)]
        b.add(tube(pts, 0.013, seg=8), "cellar_iron")
    # Bronze packing gland & bridge nut
    b.add(revolve([(0.036, 0.0), (0.036, 0.048), (0.026, 0.052), (0.026, 0.072), (0.0, 0.072)], seg=6),
          "cellar_bronze", T(body_x, vy, vz + 0.22))
    b.add(revolve([(0.032, 0.0), (0.032, 0.036), (0.0, 0.036)], seg=6),
          "cellar_bronze", T(body_x, vy, vz + 0.382))
    # Threaded spindle rising to the handwheel hub
    b.add(revolve([(0.015, 0.0), (0.015, 0.25), (0.0, 0.25)], seg=16),
          "cellar_bronze", T(body_x, vy, vz + 0.22))

    # Interactive forged-iron 6-spoke handwheel (horizontal on top of gate valve + wooden turning peg)
    wx, wy, wz = body_x, vy, vz + 0.465
    wheel_r = 0.175
    b.part("cellar.valve", name=["pond sluice valve", "放水闸轮"], can=["move"], sound="metal",
           hinge=dict(at=[wx, wy, wz], axis=[0, 0, 1], turn=2.094))
    # Outer iron rim (32-segment closed tube)
    ring_pts = [(wheel_r * math.cos(2 * PI * i / 32), wheel_r * math.sin(2 * PI * i / 32), 0.0) for i in range(32)]
    b.add(tube(ring_pts, 0.016, seg=10, closed=True), "cellar_iron", T(wx, wy, wz))
    # 6 tapered forged spokes
    for i in range(6):
        ang = i * PI / 3.0
        p0 = (0.026 * math.cos(ang), 0.026 * math.sin(ang), -0.008)
        p1 = ((wheel_r - 0.006) * math.cos(ang), (wheel_r - 0.006) * math.sin(ang), 0.0)
        b.add(tube([p0, p1], [0.014, 0.010], seg=8), "cellar_iron", T(wx, wy, wz))
    # Central bronze hub & lock nut
    b.add(revolve([(0.036, -0.024), (0.036, 0.018), (0.022, 0.030), (0.0, 0.030)], seg=18),
          "cellar_bronze", T(wx, wy, wz))
    # Turned hardwood turning grip peg on one side of rim (traditional Chinese wheel grip)
    grip_prof = [(0.0, 0.0), (0.011, 0.0), (0.013, 0.025), (0.016, 0.055), (0.014, 0.088), (0.008, 0.096), (0.0, 0.096)]
    b.add(revolve(grip_prof, seg=14), "door_wood", T(wx + wheel_r * 0.92, wy, wz + 0.010))
    b.part()

    b.build(coll)


def build_crate_jar_rope(coll):
    """Chinese opera troupe prop trunk (戏箱), glazed stoneware paint jar (油彩瓷罐), and coiled hemp rope."""
    # ---- 1. Opera prop trunk (cellar.crate) ----
    bc = Builder("cellar_crate")
    M = T(-3.36, 9.76, Z_FLOOR) @ Rz(-0.07)
    W, D, H = 0.96, 0.54, 0.48
    skid_h = 0.042

    # Two worn wooden skids keeping trunk off wet flagstones
    for sx in (-0.36, 0.36):
        bc.add(hewn(0.075, D + 0.02, skid_h, 0.006, 0.001, 0.0015, step=0.25, grain="y"),
               "board_dark", M, T(sx, 0.0, skid_h / 2))

    z_base = skid_h
    z_top = z_base + H

    # Hollow trunk box: bottom plank + 4 framed recessed walls (real mortised stiles + sunken side boards)
    bc.add(hewn(W - 0.04, D - 0.04, 0.026, 0.004, 0.0008, 0.001, step=0.35, grain="x"),
           "cellar_crate", M, T(0, 0, z_base + 0.013))
    # Four corner stiles
    for sx in (-1, 1):
        for sy in (-1, 1):
            bc.add(hewn(0.055, 0.055, H, 0.006, 0.001, 0.001, step=0.25, grain="z"),
                   "door_wood", M, T(sx * (W / 2 - 0.028), sy * (D / 2 - 0.028), z_base + H / 2))
    # Top & bottom horizontal rails on front/back and sides
    for sy in (-1, 1):
        for zr in (z_base + 0.032, z_top - 0.032):
            bc.add(hewn(W - 0.08, 0.042, 0.055, 0.005, 0.001, 0.001, step=0.30, grain="x"),
                   "door_wood", M, T(0, sy * (D / 2 - 0.022), zr))
        # Recessed horizontal panel boards (3 planks per face, set 14 mm inward!)
        for k in range(3):
            zp = z_base + 0.08 + (k + 0.5) * ((H - 0.16) / 3.0)
            bc.add(hewn(W - 0.10, 0.018, (H - 0.17) / 3.0 - 0.005, 0.003, 0.0008, 0.001, step=0.35, grain="x"),
                   "cellar_crate", M, T(0, sy * (D / 2 - 0.036), zp), rnd=0.2 + 0.25 * k)
    for sx in (-1, 1):
        for zr in (z_base + 0.032, z_top - 0.032):
            bc.add(hewn(0.042, D - 0.08, 0.055, 0.005, 0.001, 0.001, step=0.25, grain="y"),
                   "door_wood", M, T(sx * (W / 2 - 0.022), 0, zr))
        for k in range(3):
            zp = z_base + 0.08 + (k + 0.5) * ((H - 0.16) / 3.0)
            bc.add(hewn(0.018, D - 0.10, (H - 0.17) / 3.0 - 0.005, 0.003, 0.0008, 0.001, step=0.25, grain="y"),
                   "cellar_crate", M, T(sx * (W / 2 - 0.036), 0, zp), rnd=0.3 + 0.2 * k)

    # Forged iron corner straps (L-brackets) & brass lock plate on front (-Y)
    for sx in (-1, 1):
        for sy in (-1, 1):
            for zs in (z_base + 0.05, z_top - 0.05):
                bc.add(rbox(0.095, 0.008, 0.036, 0.002), "cellar_iron", M,
                       T(sx * (W / 2 - 0.046), sy * (D / 2 + 0.003), zs))
                bc.add(rbox(0.008, 0.095, 0.036, 0.002), "cellar_iron", M,
                       T(sx * (W / 2 + 0.003), sy * (D / 2 - 0.046), zs))
    # Traditional round brass lock plate (铜面叶) on front face
    bc.add(revolve([(0.0, 0.0), (0.068, 0.0), (0.068, 0.005), (0.0, 0.005)], seg=24),
           "cellar_bronze", M, T(0.0, -D / 2 - 0.004, z_top - 0.055), Rx(PI / 2))
    # Side iron carrying bails
    for sx in (-1, 1):
        bail = [(sx * (W / 2 + 0.010), -0.085, z_base + H * 0.58),
                (sx * (W / 2 + 0.022), -0.075, z_base + H * 0.44),
                (sx * (W / 2 + 0.022),  0.075, z_base + H * 0.44),
                (sx * (W / 2 + 0.010),  0.085, z_base + H * 0.58)]
        bc.add(tube(bail, 0.0075, seg=8), "cellar_iron", M)

    # Folded opera brocade tucked inside the slightly ajar trunk
    bc.add(rbox(0.46, 0.34, 0.14, 0.025, k=2), "robe_red", M, T(-0.14, 0.02, z_base + 0.12), Rz(0.08))
    bc.add(rbox(0.32, 0.28, 0.09, 0.020, k=2), "silk_gold", M, T(0.22, -0.02, z_base + 0.10), Rz(-0.14))

    # Hinged trunk lid (closed flat so the greasepaint jar sits solidly on its right half)
    bc.part("cellar.crate.lid", of="cellar.crate", name=["prop trunk lid", "戏箱盖"], can=["open", "search"],
            sound="wood", hinge=dict(at=[float((M @ [0, D / 2, z_top, 1])[0]),
                                         float((M @ [0, D / 2, z_top, 1])[1]),
                                         z_top], axis=[1, 0, 0], turn=-1.45))
    bc.add(hewn(W + 0.02, D + 0.02, 0.032, 0.006, 0.001, 0.0015, step=0.35, grain="x"),
           "door_wood", M, T(0, 0, z_top + 0.016))
    for sx in (-0.34, 0.34):
        bc.add(rbox(0.034, D + 0.03, 0.008, 0.002), "cellar_iron", M, T(sx, 0, z_top + 0.034))
    bc.part()
    bc.build(coll)

    # ---- 2. Glazed stoneware greasepaint jar (cellar.jar) ----
    # Sitting on the crate's front-right corner, clearly visible in closeup!
    bj = Builder("cellar_jar")
    J = M @ T(0.22, -0.08, z_top + 0.032)
    bj.part("cellar.jar", name=["greasepaint jar", "油彩瓷罐"], can=["lift", "break"], sound="china")
    # Unglazed stoneware foot ring
    foot_prof = [(0.0, 0.004), (0.048, 0.004), (0.056, 0.0), (0.062, 0.0), (0.065, 0.016)]
    bj.add(revolve(foot_prof, seg=32), "clay_pot", J)
    # Rounded glazed porcelain/stoneware belly, tapered shoulder, and rolled lip rim (32 segments)
    jar_prof = [
        (0.065, 0.016), (0.082, 0.052), (0.090, 0.098), (0.085, 0.142),
        (0.066, 0.174), (0.054, 0.188), (0.062, 0.200), (0.060, 0.212),
        (0.050, 0.212), (0.046, 0.194), (0.044, 0.155), (0.0, 0.155),
    ]
    bj.add(revolve(jar_prof, seg=32), "cellar_jar", J)
    # Dried vermilion opera greasepaint residue crusted inside the open jar mouth
    bj.add(revolve([(0.0, 0.160), (0.044, 0.160), (0.046, 0.178), (0.042, 0.178), (0.0, 0.164)], seg=24),
           "cellar_pigment", J)
    # Separate domed stoneware lid with pinched finial resting beside the jar on the crate top
    L = M @ T(0.04, -0.11, z_top + 0.032) @ Ry(0.10)
    lid_prof = [
        (0.046, 0.0), (0.046, 0.008), (0.064, 0.012), (0.064, 0.022),
        (0.052, 0.034), (0.024, 0.044), (0.012, 0.048), (0.017, 0.060),
        (0.012, 0.070), (0.0, 0.072),
    ]
    bj.add(revolve(lid_prof, seg=28), "cellar_jar", L)
    bj.part()
    bj.build(coll)

    # ---- 3. Genuine helical coiled hemp rope (cellar.rope) ----
    # Resting on the wet flagstones between the valve and crate, with loose tail draping out!
    br = Builder("cellar_rope")
    rx, ry = -3.44, 9.24
    br.part("cellar.rope", name=["coiled hemp rope", "麻绳卷"], can=["lift"], sound="cloth")
    # Build a true continuous 2-layer 6-turn spiral-helical path (NOT disconnected torus rings!)
    r_rope = 0.0145
    pts = []
    # Bottom spiral layer: 3.5 turns spiraling outward from r = 0.11 to 0.195
    n1 = 140
    for i in range(n1):
        t = i / (n1 - 1)
        ang = t * 3.5 * 2 * PI
        rad = 0.108 + 0.088 * t + 0.004 * math.sin(ang * 2.3)
        z = Z_FLOOR + r_rope + 0.002 * math.sin(ang * 3.0)
        pts.append((rx + rad * math.cos(ang), ry + rad * math.sin(ang), z))
    # Climb smoothly onto second layer and spiral inward for 2.5 turns
    n2 = 100
    for i in range(1, n2):
        t = i / (n2 - 1)
        ang = (3.5 + t * 2.5) * 2 * PI
        rad = 0.188 - 0.068 * t + 0.004 * math.cos(ang * 1.9)
        z = Z_FLOOR + r_rope + (2.0 * r_rope * 0.90) * min(1.0, t * 4.5) + 0.002 * math.sin(ang * 2.0)
        pts.append((rx + rad * math.cos(ang), ry + rad * math.sin(ang), z))
    # Loose rope tail spilling down off the coil onto the damp flagstones toward the valve
    tail_start = pts[-1]
    tail = [
        (tail_start[0] - 0.06, tail_start[1] - 0.08, Z_FLOOR + 0.032),
        (rx - 0.16, ry - 0.18, Z_FLOOR + r_rope + 0.002),
        (rx - 0.08, ry - 0.27, Z_FLOOR + r_rope),
        (rx + 0.06, ry - 0.29, Z_FLOOR + r_rope),
    ]
    pts.extend(tail)
    br.add(tube(pts, r_rope, seg=9, closed=False, caps=True), "rope")
    br.part()
    br.build(coll)


def build_lanterns(coll):
    """Traditional Chinese timber-and-paper cellar wall sconce & glowing stage lantern above NW hole."""
    bl = Builder("cellar_lantern")

    # 1. Cellar hanging wooden paper lantern on north stone wall (-3.42, 10.22, -0.05)
    lx, ly, lz = -3.42, Y_MAX - 0.02, -0.05
    # Forged-iron wall scroll bracket
    bl.add(rbox(0.044, 0.014, 0.18, 0.003), "cellar_iron", T(lx, ly - 0.005, lz + 0.26))
    bl.add(tube([(lx, ly, lz + 0.30), (lx, ly - 0.14, lz + 0.33), (lx, ly - 0.24, lz + 0.28)], 0.008, seg=6), "cellar_iron")

    C = T(lx, ly - 0.24, lz)
    bl.part("cellar.lantern", name=["cellar wall lantern", "地窖壁灯"], can=["light"], sound="wood",
            light=dict(at=[lx, ly - 0.24, lz], strength=0.45, glow=1.6))
    bl.add(tube([(0, 0, 0.28), (0, 0, 0.18)], 0.0035, seg=5), "cellar_iron", C)
    # Tiered carved wood cap & bottom tray
    bl.add(extrude([(-0.115, 0.145), (0.115, 0.145), (0.042, 0.195), (-0.042, 0.195)], 0.18, 0.004), "frame", C)
    for zz in (-0.145, 0.140):
        bl.add(rbox(0.185, 0.185, 0.020, 0.003), "frame", C, T(0, 0, zz))
    for sx in (-1, 1):
        for sy in (-1, 1):
            bl.add(rbox(0.018, 0.018, 0.285, 0.003, 1, "z"), "frame", C, T(sx * 0.075, sy * 0.075, 0.0))
    # Four warm translucent oiled-paper panes
    for k in range(4):
        bl.add(rbox(0.134, 0.003, 0.260, 0.0005), "lantern_paper", C, Rz(k * PI / 2), T(0, -0.074, 0.0))
        bl.add(rbox(0.136, 0.010, 0.010, 0.002), "frame", C, Rz(k * PI / 2), T(0, -0.079, 0.03))
    bl.add(revolve([(0.0, -0.135), (0.015, -0.135), (0.014, -0.055), (0.0, -0.055)], seg=10), "candle", C)
    bl.add(revolve([(0.0, -0.055), (0.007, -0.042), (0.005, -0.025), (0.0, -0.005)], seg=8), "flame", C)
    bl.part()
    bl.build(coll)

    # 2. Glowing opera-stage lantern sitting on stage deck right beside/over the NW broken hole (-2.70, 9.36, 1.38)
    # Offset slightly north and open-framed underneath so looking straight up through the broken hole & 30 mm slits
    # shows warm glowing paper panels and golden light spilling down onto the rough board edges (not a dark bottom block!)
    bs = Builder("cellar_stage_lamp")
    S0 = T(-2.72, 9.34, Z_DECK_TOP + 0.40)
    bs.part("cellar.stage_lamp", name=["stage floor lantern", "戏台地灯"], can=["light"], sound="wood",
            light=dict(at=[-2.72, 9.24, Z_DECK_TOP + 0.30], strength=2.8, glow=2.6))
    # Wooden top crown & slim corner stiles (no opaque solid floor plate blocking the view from below)
    bs.add(rbox(0.30, 0.30, 0.024, 0.004), "frame", S0, T(0, 0, 0.22))
    for sx in (-1, 1):
        for sy in (-1, 1):
            bs.add(rbox(0.022, 0.022, 0.44, 0.004, 1, "z"), "frame", S0, T(sx * 0.125, sy * 0.125, 0.0))
    for k in range(4):
        bs.add(rbox(0.23, 0.004, 0.40, 0.001), "lantern_paper", S0, Rz(k * PI / 2), T(0, -0.122, 0.0))
    # Glowing lantern silk underside & warm flame directly visible up through the broken board hole
    bs.add(rbox(0.24, 0.24, 0.004, 0.001), "lantern_paper", S0, T(0, 0, -0.195))
    bs.add(revolve([(0.0, -0.14), (0.040, -0.04), (0.028, 0.08), (0.0, 0.16)], seg=10), "flame", S0)
    bs.part()
    bs.build(coll)


def build_ceiling_and_deck(coll):
    """Worn timber joists (split mid joist around trapdoor) + stage planks with 30 mm slits & 4 broken holes."""
    rng = np.random.default_rng(3033)
    b = Builder("cellar_ceiling")

    joist_h = Z_JOIST_TOP - Z_JOIST_BOT  # 0.20 m
    joist_z = 0.5 * (Z_JOIST_BOT + Z_JOIST_TOP)

    # Full-span longitudinal joists at y = 5.45, 8.60, 10.10 (hewn worn timbers!)
    for jy in (5.45, 8.60, 10.10):
        b.add(hewn(X_MAX - X_MIN, 0.18, joist_h, 0.012, 0.0018, 0.003, step=0.65, chips=3, checks=2, grain="x"),
              "cellar_joist", T(0.0, jy, joist_z), rnd=float(rng.uniform(0.2, 0.85)))

    # Mid joist at y = 7.00 SPLIT cleanly around the trapdoor shaft (x = -0.50..0.50)
    b.add(hewn(TRAP_X0 - X_MIN, 0.18, joist_h, 0.012, 0.0018, 0.0025, step=0.60, chips=2, checks=1, grain="x"),
          "cellar_joist", T(0.5 * (X_MIN + TRAP_X0), 7.00, joist_z), rnd=0.35)
    b.add(hewn(X_MAX - TRAP_X1, 0.18, joist_h, 0.012, 0.0018, 0.0025, step=0.60, chips=2, checks=1, grain="x"),
          "cellar_joist", T(0.5 * (TRAP_X1 + X_MAX), 7.00, joist_z), rnd=0.65)

    # Trapdoor trimmer headers & side bearers
    for ty in (TRAP_Y0 - 0.07, TRAP_Y1 + 0.07):
        b.add(hewn(TRAP_X1 - TRAP_X0 + 0.28, 0.14, joist_h, 0.010, 0.0015, 0.002, step=0.45, grain="x"),
              "cellar_joist", T(0.0, ty, joist_z))
    for tx in (TRAP_X0 - 0.07, TRAP_X1 + 0.07):
        b.add(hewn(0.14, TRAP_Y1 - TRAP_Y0, joist_h, 0.010, 0.0015, 0.002, step=0.45, grain="y"),
              "cellar_joist", T(tx, 0.5 * (TRAP_Y0 + TRAP_Y1), joist_z))

    # Transverse joists in the NW corner so looking up shows rich authentic Chinese floor framing
    for jx in (-3.35, -2.10):
        b.add(hewn(0.14, Y_MAX - 8.60 - 0.18, 0.15, 0.010, 0.0015, 0.002, step=0.45, chips=1, checks=1, grain="y"),
              "cellar_joist", T(jx, 0.5 * (8.60 + Y_MAX), Z_JOIST_TOP - 0.075), rnd=float(rng.uniform(0.2, 0.8)))

    # 34 stage deck planks running along Y with 30 mm slits outside carpet & 4 broken-board holes
    plank_pitch = (DECK_X1 - DECK_X0) / NUM_PLANKS
    plank_thick = Z_DECK_TOP - Z_JOIST_TOP  # 0.055 m
    plank_z = 0.5 * (Z_JOIST_TOP + Z_DECK_TOP)

    for i in range(NUM_PLANKS):
        px0 = DECK_X0 + i * plank_pitch
        px1 = px0 + plank_pitch
        pcx = 0.5 * (px0 + px1)

        # Build slit-free over carpet x-band; 30 mm gap (15 mm each side) outside carpet!
        outside_carpet_x = (px1 <= CARPET_X0) or (px0 >= CARPET_X1)
        gap = SLIT_W if outside_carpet_x else 0.004
        w = max(0.08, plank_pitch - gap)

        # Split plank along Y around trapdoor shaft and any broken hole overlapping its X band
        cuts = []
        if px1 > TRAP_X0 and px0 < TRAP_X1:
            cuts.append((TRAP_Y0, TRAP_Y1))
        for _, hcx, hcy, hhx, hhy in BROKEN_HOLES:
            if px1 > hcx - hhx and px0 < hcx + hhx:
                cuts.append((hcy - hhy, hcy + hhy))
        # Outside carpet Y band (y > CARPET_Y1 or y < CARPET_Y0) gets full 30 mm slits even inside carpet X
        if not outside_carpet_x:
            # Split into under-carpet tight section and north/south slit sections
            segs = [(DECK_Y0, CARPET_Y0, SLIT_W), (CARPET_Y0, CARPET_Y1, 0.004), (CARPET_Y1, DECK_Y1, SLIT_W)]
        else:
            segs = [(DECK_Y0, DECK_Y1, SLIT_W)]

        for sy0, sy1, sgap in segs:
            sw = max(0.08, plank_pitch - sgap)
            spans = [(sy0, sy1)]
            for cy0, cy1 in cuts:
                nxt = []
                for a, c in spans:
                    if cy1 <= a or cy0 >= c:
                        nxt.append((a, c))
                    else:
                        if cy0 > a + 0.04:
                            nxt.append((a, cy0))
                        if cy1 < c - 0.04:
                            nxt.append((cy1, c))
                spans = nxt
            for a, c in spans:
                L = c - a
                if L < 0.05:
                    continue
                # Use worn hewn boards in the visible NW quadrant, clean rbox elsewhere
                in_nw = (pcx < -0.8 and c > 7.2)
                if in_nw:
                    g = hewn(sw, L, plank_thick, 0.005, 0.0012, 0.0020, step=0.55, chips=1, grain="y")
                else:
                    g = rbox(sw, L, plank_thick, 0.004, grain="y")
                b.add(g, "cellar_plank", T(pcx, 0.5 * (a + c), plank_z + float(rng.normal(0, 0.0012))),
                      rnd=float(rng.uniform(0.15, 0.90)))

    # Opaque stage carpet above deck (only inside CARPET bounds) so no light ever leaks through carpet
    b.add(rbox(CARPET_X1 - CARPET_X0, CARPET_Y1 - CARPET_Y0, 0.014, 0.003), "velvet_red",
          T(0.5 * (CARPET_X0 + CARPET_X1), 0.5 * (CARPET_Y0 + CARPET_Y1), Z_DECK_TOP + 0.008))

    # Timber support posts under the outer joists (hewn columns)
    for px, py in [(-3.82, 8.60), (-3.82, 10.10), (-1.55, 8.60), (3.82, 8.60), (3.82, 10.10), (-3.82, 5.45), (3.82, 5.45)]:
        b.add(hewn(0.16, 0.16, Z_JOIST_BOT - Z_FLOOR, 0.010, 0.0018, 0.0025, step=0.55, chips=2, checks=1, grain="z"),
              "post", T(px, py, 0.5 * (Z_FLOOR + Z_JOIST_BOT)), rnd=float(rng.uniform(0.2, 0.8)))

    b.build(coll)


def build_ladder(coll):
    """Worn wooden ladder descending from the trapdoor shaft to the cellar floor."""
    b = Builder("cellar_ladder")
    # Ladder leans slightly south from trapdoor north edge (y = 6.50, z = 0.96) to floor (y = 6.85, z = -1.40)
    z0, z1 = Z_FLOOR, Z_JOIST_TOP
    y0, y1 = 6.95, 6.45
    h = z1 - z0
    dy = y1 - y0
    L = math.hypot(h, dy)
    tilt = math.atan2(-dy, h)
    M = T(0.0, 0.5 * (y0 + y1), 0.5 * (z0 + z1)) @ Rx(tilt)

    for sx in (-0.23, 0.23):
        b.add(hewn(0.055, 0.085, L, 0.008, 0.0012, 0.002, step=0.45, chips=1, grain="z"), "door_wood", M, T(sx, 0, 0))
    n_rungs = 8
    for i in range(n_rungs):
        rz = -L / 2 + 0.24 + i * (L - 0.44) / (n_rungs - 1)
        b.add(hewn(0.46, 0.042, 0.036, 0.006, 0.001, 0.001, step=0.25, grain="x"), "plank", M, T(0, 0, rz))

    b.build(coll)


def build_blockout_shell(coll):
    """Rough cellar enclosure outside the finished NW corner + north upright arch (y <= 10.94 only!)."""
    b = Builder("cellar_blockout")
    h = Z_JOIST_TOP - Z_FLOOR
    zc = 0.5 * (Z_FLOOR + Z_JOIST_TOP)

    # Rest of floor outside finished NW corner
    b.add(rbox(X_MAX - FIN_X1, Y_MAX - Y_MIN, 0.08, 0.004), "cellar_blockout",
          T(0.5 * (FIN_X1 + X_MAX), 0.5 * (Y_MIN + Y_MAX), Z_FLOOR - 0.04))
    b.add(rbox(FIN_X1 - X_MIN, FIN_Y0 - Y_MIN, 0.08, 0.004), "cellar_blockout",
          T(0.5 * (X_MIN + FIN_X1), 0.5 * (Y_MIN + FIN_Y0), Z_FLOOR - 0.04))

    # South wall (y = Y_MIN)
    b.add(rbox(X_MAX - X_MIN + 2 * WALL_T, WALL_T, h + 0.10, 0.004), "cellar_blockout",
          T(0.0, Y_MIN - WALL_T / 2, zc))
    # East wall (x = X_MAX)
    b.add(rbox(WALL_T, Y_MAX - Y_MIN + 2 * WALL_T, h + 0.10, 0.004), "cellar_blockout",
          T(X_MAX + WALL_T / 2, 0.5 * (Y_MIN + Y_MAX), zc))
    # West wall south of finished NW corner (y = Y_MIN..FIN_Y0) + backing behind NW corner
    b.add(rbox(WALL_T, FIN_Y0 - Y_MIN, h + 0.10, 0.004), "cellar_blockout",
          T(X_MIN - WALL_T / 2, 0.5 * (Y_MIN + FIN_Y0), zc))
    b.add(rbox(WALL_T - 0.08, Y_MAX - FIN_Y0 + 0.08, h + 0.10, 0.004), "cellar_blockout",
          T(X_MIN - 0.08 - (WALL_T - 0.08) / 2, 0.5 * (FIN_Y0 + Y_MAX), zc))

    # North wall east of FIN_X1, leaving upright arch doorway open at x = ARCH_X0..ARCH_X1 (-0.60..0.60)
    # Segment between FIN_X1 (-1.20) and ARCH_X0 (-0.60)
    b.add(rbox(ARCH_X0 - FIN_X1, WALL_T, h + 0.10, 0.004), "cellar_blockout",
          T(0.5 * (FIN_X1 + ARCH_X0), Y_MAX + WALL_T / 2, zc))
    # Backing behind NW north wall
    b.add(rbox(FIN_X1 - X_MIN + 0.08, WALL_T - 0.08, h + 0.10, 0.004), "cellar_blockout",
          T(0.5 * (X_MIN + FIN_X1), Y_MAX + 0.08 + (WALL_T - 0.08) / 2, zc))
    # Segment east of ARCH_X1 (+0.60..+4.00)
    b.add(rbox(X_MAX - ARCH_X1, WALL_T, h + 0.10, 0.004), "cellar_blockout",
          T(0.5 * (ARCH_X1 + X_MAX), Y_MAX + WALL_T / 2, zc))

    # North upright arch jambs, lintel & shut double door (strictly within y = 10.30..10.94, clear h = 2.165 m!)
    arch_d = ARCH_Y1 - ARCH_Y0  # 0.64 m
    arch_yc = 0.5 * (ARCH_Y0 + ARCH_Y1)
    b.add(rbox(ARCH_X1 - ARCH_X0 + 0.24, arch_d, Z_JOIST_TOP - ARCH_Z_TOP, 0.004), "bluestone",
          T(0.0, arch_yc, 0.5 * (ARCH_Z_TOP + Z_JOIST_TOP)))
    for sx in (-1, 1):
        b.add(rbox(0.12, arch_d, ARCH_Z_TOP - Z_FLOOR, 0.004), "bluestone",
              T(sx * (0.60 + 0.06), arch_yc, 0.5 * (Z_FLOOR + ARCH_Z_TOP)))
    # Shut double wooden door inside arch at y = 10.90 (never protruding past 10.94!)
    b.add(rbox(ARCH_X1 - ARCH_X0 - 0.02, 0.06, ARCH_Z_TOP - Z_FLOOR - 0.02, 0.004), "door_wood",
          T(0.0, ARCH_Y1 - 0.04, 0.5 * (Z_FLOOR + ARCH_Z_TOP)))

    # Dark stage interior enclosure above the deck (y <= 10.94) so moon/sky never leaks blue through the 30 mm slits
    b.add(rbox(9.2, 6.1, 0.04, 0.002), "soot", T(0.0, 7.80, 2.35))
    b.add(rbox(9.2, 0.04, 1.40, 0.002), "soot", T(0.0, 10.85, 1.70))
    b.add(rbox(0.04, 6.1, 1.40, 0.002), "soot", T(-4.55, 7.80, 1.70))

    b.build(coll)


def build_all(tex, out):
    clear_scene()
    os.makedirs(out, exist_ok=True)
    surfaces.make_all(tex, out, here=HERE)

    root = ensure_col("Cellar")
    build_nw_masonry(root)
    build_nw_floor_and_puddle(root)
    build_sluice_valve(root)
    build_crate_jar_rope(root)
    build_lanterns(root)
    build_ceiling_and_deck(root)
    build_ladder(root)
    build_blockout_shell(root)

    # Apply family_house scan UVs to every mesh so grain & stone scans match the phone renderer
    for obj in bpy.data.objects:
        if obj.type == "MESH":
            surfaces.scan_uv(obj.data)

    blend_path = os.path.join(out, "cellar.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    tri_total = sum(len(o.data.polygons) for o in bpy.data.objects if o.type == "MESH")
    print(f"Saved {blend_path} ({len(bpy.data.objects)} objects, ~{tri_total:,} faces)")
    return blend_path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tex", required=True, help="TEX folder produced by live/materials.py")
    ap.add_argument("--out", required=True, help="Output folder outside the repo for cellar.blend")
    args = ap.parse_args()
    build_all(args.tex, args.out)


if __name__ == "__main__":
    main()
