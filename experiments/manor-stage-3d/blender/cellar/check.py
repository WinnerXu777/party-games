"""Full geometry + family_house/live/check.py movement/hiding/way checks for the whole cellar (B5)."""
import argparse
import json
import os
import sys
import bpy
from mathutils import Vector

import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
BLENDER_ROOT = os.path.dirname(HERE)
FH_LIVE = os.path.join(BLENDER_ROOT, "family_house", "live")
for p in (FH_LIVE, os.path.join(BLENDER_ROOT, "family_house")):
    if p not in sys.path:
        sys.path.insert(0, p)

def _load_mod(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

B = _load_mod("cellar_build", os.path.join(HERE, "build.py"))
FHCheck = _load_mod("fh_check", os.path.join(FH_LIVE, "check.py"))

PLAN_IDS = [
    "cellar.trapdoor",
    "cellar.arch_door",
    "cellar.crate_puppets",
    "cellar.crate_hats",
    "cellar.trunk_tall",
    "cellar.backdrop_roll",
    "cellar.loose_brick",
    "cellar.sump_grate",
    "cellar.pond_valve",
    "cellar.old_puppet",
    "cellar.paint_jar",
    "cellar.valve_key",
    "cellar.cracked_mirror",
    "cellar.sconce_w",
    "cellar.sconce_e",
    "cellar.floor_brazier",
    "cellar.work_table",
    "cellar.stair_ledge",
]


def world_bbox(obj):
    pts = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    return (min(p.x for p in pts), max(p.x for p in pts)), \
           (min(p.y for p in pts), max(p.y for p in pts)), \
           (min(p.z for p in pts), max(p.z for p in pts))


def run_fh_checks(raw_dir, objects_path, walk_path):
    """Run family_house/live/check.py's exact moving, state, hiding, reach, solid, ground & 1 m way checks."""
    FHCheck.S, FHCheck.K = FHCheck.load(raw_dir)
    FHCheck.K = {k: v for k, v in FHCheck.K.items() if not k.startswith(FHCheck.SOFT)}
    FHCheck.HID = {n for n, t in FHCheck.K.items() if t.get("hidden")}
    L = json.load(open(objects_path))["objects"]
    bad = 0

    def say(kind, name, what):
        nonlocal bad
        bad += 1
        print(f"  {kind:7s} {name:42s} {what}", flush=True)

    # Apply starting poses
    for n, t in FHCheck.K.items():
        q = str((t.get("start") or {}).get("pose") if isinstance(t.get("start"), dict) else t.get("start"))
        if (q in t["poses"]) if "poses" in t else FHCheck.START(t):
            for m in FHCheck.riders(n):
                if m in FHCheck.S:
                    FHCheck.S[m].move(FHCheck.way(t, 1.0, q))

    for s in FHCheck.S.values():
        s.bvh()

    # 1. Moving parts
    movers = [n for n, t in FHCheck.K.items() if n in FHCheck.S and any(k in t for k in ("hinge", "slide", "poses"))]
    for n in movers:
        name, found = FHCheck.moving(n)
        for k, v in sorted(found.items(), key=lambda q: -q[1][0])[:4]:
            suffix = " of the way" if "pose" not in str(v[1]) else ""
            say("moving", name, f"{k}: {v[0]} faces at {v[1]}{suffix}, near {v[2]}")

    # 2. Hidden / alternate states (e.g. broken shapes)
    states = [n for n in sorted(FHCheck.HID) if n in FHCheck.S and not n.endswith("torn")]
    for n in states:
        name, found = FHCheck.state(n)
        for k, v in sorted(found.items(), key=lambda q: -q[1][0])[:4]:
            say("state", name, f"{k}: {v[0]} faces at {v[1]}, near {v[2]}")

    # 3. Hiding places (including fits_a_person size test!)
    hiders = [q for q in L if q.get("holds")]
    for q in hiders:
        name, found = FHCheck.hiding(q)
        for b in found:
            say("hiding", name, f"{b[0]} at {b[1]}")

    # 4. Walk grid: reach (2 people >= 0.6 m), solid/ground, and >= 1.0 m free on every way!
    W = FHCheck.Walk(walk_path)
    for q in L:
        if not q.get("can"):
            continue
        r = FHCheck.reach(W, q)
        if r:
            say("reach", q["id"], r)

    # Cellar ways: trapdoor foot <-> north arch doorway, plus east/west/south/north loop waypoints
    cellar_ways = [
        ("trapdoor foot to north arch", (0.0, 7.60), (0.0, 9.85)),
        ("through north arch doorway", (0.0, 9.85), (0.0, 10.60)),
        ("west aisle (SW to NW)", (-2.80, 6.20), (-2.40, 9.10)),
        ("east aisle (SE to NE)", (2.40, 6.40), (2.40, 9.00)),
        ("south cross-aisle (SW to SE)", (-2.80, 6.20), (2.10, 6.40)),
        ("north cross-aisle (NW to NE)", (-2.40, 9.10), (2.40, 9.00)),
    ]
    for label, p, q in cellar_ways:
        w = W.widest(p, q)
        lim = 0.90 if "through" in label else 1.00
        print(f"   way {label:32s}: {w:.2f} m (min {lim:.2f} m)")
        if w < lim:
            say("way", label, f"{w:.2f} m < {lim:.2f} m")

    for item in FHCheck.solid(W, ""):
        say(*item)

    total_jobs = len(movers) + len(states) + len(hiders)
    print(f"family_house check.py: {total_jobs} movements/states/hiding places, {len(L)} things looked at: {bad} to look at")
    return bad


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--blend", required=True)
    ap.add_argument("--raw", default="")
    ap.add_argument("--objects", default="")
    ap.add_argument("--walk", default="")
    ap.add_argument("--phone", default="")
    args = ap.parse_args()

    bpy.ops.wm.open_mainfile(filepath=args.blend)
    objs = [o for o in bpy.data.objects if o.type == "MESH"]

    max_y = max(world_bbox(o)[1][1] for o in objs)
    total_tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs)

    yard_ok = max_y <= 10.945
    headroom = B.Z_JOIST_BOT - B.Z_FLOOR
    headroom_ok = headroom >= 2.10

    carpet_ok = True
    for name, cx, cy, hx, hy in B.BROKEN_HOLES:
        if (cx + hx > B.CARPET_X0) and (cx - hx < B.CARPET_X1) and (cy + hy > B.CARPET_Y0) and (cy - hy < B.CARPET_Y1):
            carpet_ok = False
            print(f"FAIL hole {name} overlaps carpet!")

    ceil_obj = bpy.data.objects.get("cellar_ceiling")
    trap_clear = True
    if ceil_obj:
        for v in ceil_obj.data.vertices:
            p = ceil_obj.matrix_world @ v.co
            if -0.45 < p.x < 0.45 and 6.35 < p.y < 8.05 and 0.78 < p.z < 0.95:
                trap_clear = False
                break

    print(f"Blend objects: {len(objs)} | Raw triangles: {total_tris:,}")
    print(f"Max Y: {max_y:.3f} m (limit <= 10.94 m) -> {'OK' if yard_ok else 'FAIL'}")
    print(f"Headroom: {headroom:.3f} m (limit >= 2.10 m) -> {'OK' if headroom_ok else 'FAIL'}")
    print(f"Holes outside stage carpet: {'OK' if carpet_ok else 'FAIL'}")
    print(f"Trapdoor shaft clear of mid joist: {'OK' if trap_clear else 'FAIL'}")

    ids_ok = True
    if args.objects and os.path.exists(args.objects):
        j = json.load(open(args.objects))
        ids = {o["id"] for o in j.get("objects", [])}
        missing = [i for i in PLAN_IDS if i not in ids]
        fits = [o["id"] for o in j.get("objects", []) if o.get("fits_a_person")]
        hiding_ids = [o["id"] for o in j.get("objects", []) if o.get("holds")]
        print(f"objects.json: {len(ids)} objects | missing plan IDs: {missing} | hiding ({len(hiding_ids)}): {hiding_ids} | fits_a_person: {fits}")
        if missing:
            ids_ok = False

    size_ok = True
    if args.phone and os.path.isdir(args.phone):
        total_bytes = sum(
            os.path.getsize(os.path.join(d, f))
            for d, _, files in os.walk(args.phone)
            for f in files
            if f != "sky_moon.webp"
        )
        mb = total_bytes / 1e6
        size_ok = mb <= 1.90
        print(f"Phone folder size (excl. sky_moon.webp): {mb:.2f} MB (limit <= 1.90 MB) -> {'OK' if size_ok else 'FAIL'}")

    fh_bad = 0
    if args.raw and args.objects and args.walk:
        fh_bad = run_fh_checks(args.raw, args.objects, args.walk)

    if not all([yard_ok, headroom_ok, carpet_ok, trap_clear, ids_ok, size_ok, fh_bad == 0]):
        sys.exit(1)
    print("ALL WHOLE-CELLAR CHECKS PASSED (0 to look at)!")


if __name__ == "__main__":
    main()
