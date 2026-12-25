"""Does everything really open? Reads the built scene and objects.json and looks for solid things in the way.

    python check.py OUT/counting_house.blend [ID ...]

moving  a part cuts into something on the way from one position to the next (things that touch it at rest are left out)
hiding  a hiding place that is not empty once its lid, door or drawer is open
wall    something stands before a wall that is meant for writing        spot   something already stands where a thing should be put down"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy  # noqa: E402
import numpy as np  # noqa: E402
from mathutils import Euler, Matrix, Vector  # noqa: E402
from mathutils.bvhtree import BVHTree  # noqa: E402

SOFT = ("cobweb", "dust", "tpl_", "dry_leaves", "fallen_plaster", "bamboo", "loose_sheet", "coin_")      # may be brushed aside


def tris(me):
    me.calc_loop_triangles(); v = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", v); t = np.zeros(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get("vertices", t); return v.reshape(-1, 3), t.reshape(-1, 3)

class Solid:
    def __init__(s, o): s.o = o; s.v, s.t = tris(o.data); s.lo, s.hi = s.v.min(0), s.v.max(0); s.at(o.matrix_world)
    def at(s, M): M = np.array(M); s.w = s.v @ M[:3, :3].T + M[:3, 3]; s.a, s.b = s.w.min(0), s.w.max(0); s.tree = None; return s
    def bvh(s): s.tree = s.tree or BVHTree.FromPolygons(s.w.tolist(), s.t.tolist()); return s.tree

def box(at, size, k=0.94): h = np.array(size) / 2 * k; v = [np.array(at) + h * [sx, sy, sz] for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]; return BVHTree.FromPolygons([tuple(q) for q in v], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]), np.min(v, 0), np.max(v, 0)

def main(blend, only=()):
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(blend)); data = json.load(open(os.path.join(os.path.dirname(os.path.abspath(blend)), "objects.json"))); D = bpy.data.objects; tpl = set(bpy.data.collections["Templates"].objects); bad = 0
    S = {o.name: Solid(o) for o in D if o.type == "MESH" and o not in tpl and not o.hide_render and len(o.data.polygons) and not any(k in o.name for k in SOFT)}
    def hits(tree, a, b, skip=()): return {n: len(q) for n, s in S.items() if n not in skip and (s.a < b).all() and (s.b > a).all() for q in [tree.overlap(s.bvh())] if q}
    def pose(o, p): M = Matrix.Translation(p[:3]) @ Euler(p[3:]).to_matrix().to_4x4(); return (o.parent.matrix_world @ o.matrix_parent_inverse @ M) if o.parent else M
    def say(kind, name, found): nonlocal bad; bad += 1; print(f"{kind:7s} {name:40s} " + ", ".join(f"{n.replace('counting.', '')} {k}" for n, k in sorted(found.items(), key=lambda q: -q[1])[:5]), flush=True)
    loose = {q["id"] for q in data["objects"] if "lift" in q["can"]}
    for j in data["objects"]:
        if only and not any(k in j["id"] for k in only): continue
        nodes = [e["node"] for e in j.get("parts", ())]; family = {n for n in S if n in nodes or n == j["id"] or n.startswith(j["id"] + ".") or any(D[n].parent and D[n].parent.name == q for q in nodes)} | {q["id"] for q in data["objects"] if q.get("on") == j["id"]}
        for e in j.get("parts", ()):
            if e["node"] not in S or e["state"] == "flame": continue
            o = D[e["node"]]; s = S[o.name]; ps = [list(o[k]) for k in (("pose_shut", "pose_open") if e["state"] == "leaf" else sorted(k for k in o.keys() if k.startswith("pose_") and k[5:].isdigit()))]; start = s.at(pose(o, ps[0])); first = hits(start.bvh(), start.a, start.b, family)
            for q in ps[1:]:
                last = {}
                for k in ((0.5, 0.75, 1.0) if e["state"] == "leaf" and ("turn" in e) != ("slide" in e) else (1.0,)):     # a board lifted out by hand does not go in a straight line
                    m = s.at(pose(o, [a + (b - a) * k for a, b in zip(ps[0], q)])); new = {n: c for n, c in hits(m.bvh(), m.a, m.b, family).items() if c > 20 + 2 * first.get(n, 0)}; [last.update({n: max(c, last.get(n, 0))}) for n, c in new.items()]
                last and say("moving", e["node"], last)
            s.at(o.matrix_world)
        if j.get("holds"):
            opened = [(S[n], D[n]) for n in nodes if n in S and "pose_open" in D[n]]; [s.at(pose(o, list(o["pose_open"]))) for s, o in opened]
            for h in j["holds"]: q = D[h["in"]] if h.get("in") in S and "pose_open" in D[h["in"]] else None; t, a, b = box((pose(q, list(q["pose_open"])) @ pose(q, list(q["pose_shut"])).inverted() @ Vector(h["at"]))[:] if q else h["at"], h["size"]); f = hits(t, a, b, loose | {h.get("in")} | ({j["id"]} if j.get("buried") else set())); f and say("hiding", j["id"], f)
            [s.at(o.matrix_world) for s, o in opened]
    if not only:
        for w in data["walls_for_marks"]: n = np.array(w["normal"], float); side = np.abs(n) < 0.5; size = np.where(side, 0.0, 0.10); size[side] = [w["size"][0], w["size"][1]]; t, a, b = box(np.array(w["at"]) + n * 0.09, size, 0.98); f = hits(t, a, b); f and say("wall", w["name"], f)
        for p in data["spots"]: t, a, b = box(np.array(p["at"]) + [0, 0, 0.11], (0.16, 0.16, 0.18) if min(p["size"]) > 0.13 else (0.09, 0.09, 0.18), 1); f = hits(t, a, b, {p["on"]}); f and say("spot", p["name"], f)
    print(f"{bad} to look at"); return bad


if __name__ == "__main__": main(sys.argv[1], sys.argv[2:])
