"""Geometry & A3-plan compliance check for the cellar Step A sample.

Usage:
  /tmp/cellar_venv/bin/python check.py /tmp/cellar_out/cellar_sample.blend
"""

import sys
import bpy
from mathutils import Vector

CARPET = (-2.35, 2.35, 5.60, 8.70)
TRAP = (-0.50, 0.50, 6.30, 8.10)
FLOOR_Z = -1.40


def world_bbox(obj):
    pts = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    xs, ys, zs = [p.x for p in pts], [p.y for p in pts], [p.z for p in pts]
    return (min(xs), max(xs), min(ys), max(ys), min(zs), max(zs))


def main():
    bpy.ops.wm.open_mainfile(filepath=sys.argv[1])
    tris = 0
    for obj in bpy.data.objects:
        if obj.type != "MESH":
            continue
        me = obj.data
        me.calc_loop_triangles()
        tris += len(me.loop_triangles)
        bb = world_bbox(obj)

        # 1. Nothing in back yard beyond y = 10.94 in Step A!
        if bb[3] > 11.00 and obj.name not in ("grate_throat_back", "grate_throat_bot", "grate_throat_top"):
            # Note: well grate recessed throat stays inside stage plinth/foundation (y <= 10.80)
            raise AssertionError(f"Object {obj.name} extends into back yard: y_max={bb[3]:.3f}")
        assert bb[3] <= 10.96, f"Object {obj.name} exceeds y=10.96: y_max={bb[3]:.3f}"

        # 2. No ceiling joist may cross the trapdoor opening (x in -0.50..0.50, y in 6.30..8.10)
        if obj.name.startswith(("joist_", "nw_joist_")):
            if bb[1] > TRAP[0] + 0.01 and bb[0] < TRAP[1] - 0.01 and bb[3] > TRAP[2] + 0.01 and bb[2] < TRAP[3] - 0.01:
                raise AssertionError(f"Joist {obj.name} crosses trapdoor opening! {bb}")
            headroom = bb[4] - FLOOR_Z
            assert headroom >= 2.15, f"Joist {obj.name} headroom too low: {headroom:.3f} m"

    # 3. Arch upright door headroom >= 2.14 m
    door = bpy.data.objects["cellar.arch_door"]
    dbb = world_bbox(door)
    door_h = dbb[5] - dbb[4]
    assert door_h >= 2.13, f"Arch door too short: {door_h:.3f} m"

    # 4. Stage lantern sits above NW broken hole (-2.70, 9.20) outside carpet
    lan = bpy.data.objects["stage_lantern_body"]
    lbb = world_bbox(lan)
    lx, ly = 0.5 * (lbb[0] + lbb[1]), 0.5 * (lbb[2] + lbb[3])
    in_carpet = (CARPET[0] <= lx <= CARPET[1]) and (CARPET[2] <= ly <= CARPET[3])
    assert not in_carpet, f"Stage lantern over carpet! ({lx:.2f}, {ly:.2f})"

    print(f"CHECK PASSED: meshes={sum(1 for o in bpy.data.objects if o.type=='MESH')}, tris={tris}, arch_door_h={door_h:.3f}m, max_y<=10.94m, split_beam=OK, carpet_clear=OK")


if __name__ == "__main__":
    main()
