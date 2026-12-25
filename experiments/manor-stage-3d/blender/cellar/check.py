"""Numeric checks for the Step A cellar sample (.blend and live phone export)."""
import argparse
import json
import os
import sys
import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)
import build as B


def world_bbox(obj):
    pts = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    xs = [p.x for p in pts]
    ys = [p.y for p in pts]
    zs = [p.z for p in pts]
    return (min(xs), max(xs)), (min(ys), max(ys)), (min(zs), max(zs))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--blend", required=True)
    ap.add_argument("--objects", default="")
    args = ap.parse_args()

    bpy.ops.wm.open_mainfile(filepath=args.blend)
    objs = [o for o in bpy.data.objects if o.type == "MESH"]

    max_y = max(world_bbox(o)[1][1] for o in objs)
    total_tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs)

    # Check 1: Nothing built in back yard beyond north arch outer plane (y <= 10.94 + 2 mm tol)
    yard_ok = max_y <= 10.945

    # Check 2: Headroom from floor (-1.40) to joist underside (+0.765) == 2.165 m >= 2.10 m
    headroom = B.Z_JOIST_BOT - B.Z_FLOOR
    headroom_ok = headroom >= 2.10

    # Check 3: Every broken hole is strictly outside stage carpet (x -2.35..2.35, y 5.60..8.70)
    carpet_ok = True
    for name, cx, cy, hx, hy in B.BROKEN_HOLES:
        in_x = (cx + hx > B.CARPET_X0) and (cx - hx < B.CARPET_X1)
        in_y = (cy + hy > B.CARPET_Y0) and (cy - hy < B.CARPET_Y1)
        if in_x and in_y:
            carpet_ok = False
            print(f"FAIL hole {name} overlaps carpet!")

    # Check 4: Split mid joist leaves trapdoor shaft clear
    # Check vertices of cellar_ceiling inside trapdoor interior (x -0.45..0.45, y 6.35..8.05, z 0.78..0.95)
    ceil_obj = bpy.data.objects.get("cellar_ceiling")
    trap_clear = True
    if ceil_obj:
        for v in ceil_obj.data.vertices:
            p = ceil_obj.matrix_world @ v.co
            if -0.45 < p.x < 0.45 and 6.35 < p.y < 8.05 and 0.78 < p.z < 0.95:
                trap_clear = False
                break

    # Check 5: No smooth green skirting object remains
    no_skirting = not any("skirt" in o.name.lower() or "moss_slab" in o.name.lower() for o in objs)

    print(f"Objects: {len(objs)} | Triangles: {total_tris:,}")
    print(f"Max Y: {max_y:.3f} m (limit <= 10.94 m) -> {'OK' if yard_ok else 'FAIL'}")
    print(f"Headroom: {headroom:.3f} m (limit >= 2.10 m) -> {'OK' if headroom_ok else 'FAIL'}")
    print(f"Holes outside stage carpet: {'OK' if carpet_ok else 'FAIL'}")
    print(f"Trapdoor shaft clear of mid joist: {'OK' if trap_clear else 'FAIL'}")
    print(f"No smooth green skirting slab: {'OK' if no_skirting else 'FAIL'}")

    if args.objects and os.path.exists(args.objects):
        j = json.load(open(args.objects))
        ids = [o["id"] for o in j.get("objects", [])]
        print(f"Phone objects.json: {len(ids)} objects -> {ids[:12]}")

    if not all([yard_ok, headroom_ok, carpet_ok, trap_clear, no_skirting]):
        sys.exit(1)
    print("ALL CELLAR CHECKS PASSED!")


if __name__ == "__main__":
    main()
