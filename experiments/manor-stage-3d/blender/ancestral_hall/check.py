"""Test of everything that can be touched: python ancestral_hall/check.py OUT/ancestral_hall.blend
Puts every thing in every state and looks for parts that run into something, missing states, hiding places that are too small, spots that are not free,
writing faces that are not flat, and things that two people cannot stand at. Prints what is wrong and how the room compares with the minimum of the game."""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy  # noqa: E402
import numpy as np  # noqa: E402
from mathutils import Vector  # noqa: E402
from ancestral_hall import objects as O  # noqa: E402

BELONGS = {("incense", "hall.censer"), ("sash", "beams"), ("brick", "gable_walls"), ("name2", "hall.redCloth")}         # stuck in the ash, laid over the beam, set in the wall, under its cloth
MIN = dict(hiding_places=5, liftable=3, spots=4, breakable=2, flames=2, movable_that_uncover=1, writing_faces=6, loud=2)

def depth(a, b):
    """How far corners of a reach into b: distance to b's surface for corners that lie on its inner side (95th of 100, so single stray corners do not count)."""
    v = a.v[((a.v >= b.lo - 1e-3) & (a.v <= b.hi + 1e-3)).all(1)]
    if not len(v): return 0.0
    v = v[np.random.default_rng(0).permutation(len(v))[:1500]]; d = []
    for p in v:
        q, n, _, far = b.tree.find_nearest(Vector(p), 0.25)
        if q is not None and (Vector(p) - q).dot(n) < -0.7 * far and far > 1e-5 and b.tree.ray_cast(Vector(p), n)[0] is not None: d.append(far)
    return float(np.percentile(d, 95)) if len(d) > 3 else 0.0

def crossing(a, others, least=0.008):
    """Things that a runs into by more than a resting contact, with the depth in millimetres."""
    out = {}
    for b in others:
        if b.near(a.lo, a.hi) and a.tree.overlap(b.tree):
            d = max(depth(a, b), depth(b, a))
            if d > least: out[b.name] = round(d * 1000)
    return out

def main(path):
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(path)); sc = bpy.context.scene; doc = json.load(open(os.path.join(os.path.dirname(os.path.abspath(path)), "objects.json"), encoding="utf-8")); things = {t["id"][5:]: t for t in doc["objects"]}; first = json.loads(sc["things"]); wrong = []; say = lambda *a: wrong.append(" ".join(map(str, a)))
    # ---- states against actions
    for id_, t in things.items():
        vs = set().union(*(O.values(o) for o in O.nodes(id_))) if O.nodes(id_) else set(); poses = {v for v in vs if O.kind(v) == "pose"}; can = t["can"]
        if "open" in can and not {"shut", "open"} <= vs: say(id_, "can be opened but has", vs)
        if "move" in can and len(poses) < 2: say(id_, "can be moved but has", vs)
        if "break" in can and "whole" not in vs: say(id_, "can be broken but has", vs)
        if "light" in can and "lit" not in vs and "light" not in t and not id_.startswith("coil"): say(id_, "can be lit but has no flame")
        if {"shut", "open"} & vs and "open" not in can: say(id_, "opens but does not say so")
        for o in O.nodes(id_):
            if o.type == "MESH" and not len(o.data.polygons): say(o.name, "is empty")
    # ---- every state: does anything run into anything
    base = O.Room(); rest = {n: s for n, s in base.all.items()}
    for id_, t in things.items():
        if id_.startswith("web"): continue                        # webs are fastened to what they touch
        ns = O.nodes(id_); vs = sorted(set().union(*(O.values(o) for o in ns)) - {"lit", "out"}) if ns else []; family = {o.name for o in ns} | {o.name for o in bpy.data.objects if o.parent in ns} | {o.name for o in bpy.data.objects if o.parent and o.parent.parent in ns}
        for v in vs:
            if first[id_].get(O.kind(v)) == v and v not in ("whole", "shut", "0"): continue
            O.show(id_, *first[id_].values()); O.show(id_, v); also = {k[5:]: q for k, q in (t.get("needs") or {}).get(v, {}).items()}; [O.show(k, q) for k, q in also.items()]; bpy.context.view_layer.update(); changed = {o.name for k in also for o in O.nodes(k)}
            for o in ns:
                if o.type != "MESH" or o.hide_render or not len(o.data.polygons): continue
                hit = crossing(O.Solid(o), [s for n, s in rest.items() if n not in family | changed] + [O.Solid(bpy.data.objects[n]) for n in changed if bpy.data.objects[n].type == "MESH" and not bpy.data.objects[n].hide_render])
                hit = {n: k for n, k in hit.items() if not any(id_.startswith(a) and n.startswith(b) for a, b in BELONGS)}
                if hit: print(f"cross {id_}={v} {o.name}: " + ", ".join(f"{n} {k}" for n, k in sorted(hit.items(), key=lambda q: -q[1])[:5]))
            [O.show(k, *first[k].values()) for k in also]
        if ns: O.show(id_, *first[id_].values())
    # ---- hiding places, spots, faces, room to stand
    count = dict.fromkeys(MIN, 0)
    for id_, t in things.items():
        for h in t.get("holds", []): s = sorted(h["size"]); big = s[0] > 0.10 and s[1] > 0.30; count["hiding_places"] += big; print(f"hold {id_}: {h['size']} {'a person or a head' if s[0] > 0.29 else 'a mirror' if big else 'small things'}")
        for n, p in t.get("spots", {}).items():
            count["spots"] += 1
            if any(o.get("home") == "hall." + n for o in things.values()): continue
            top = base.ray(np.add(p, (0, 0, 0.25)), (0, 0, -1), 0.6); clear = min(base.ray(np.add(p, (0, 0, 0.03)), (np.cos(a), np.sin(a), 0), 0.3) for a in np.linspace(0, 6.28, 16)); print(f"spot {n}: surface {0.25 - top:+.3f}, clear {clear:.2f}")
        for f in t.get("faces_for_marks", []):
            n, c = np.array(f["normal"], float), np.array(f["at"]); u = np.cross((0, 0, 1) if abs(n[2]) < 0.5 else (0, 1, 0), n); u /= np.linalg.norm(u); w = np.cross(n, u); d = np.array([base.ray(c + n * 0.12 + u * a * f["size"][0] / 2 + w * b * f["size"][1] / 2, -n, 0.4) - 0.12 for a in np.linspace(-0.95, 0.95, 9) for b in np.linspace(-0.95, 0.95, 9)])
            flat = np.mean(np.abs(d) < 0.045); wide = f["size"][0] >= 0.9 and f["size"][1] >= 0.55; count["writing_faces"] += bool(wide and flat > 0.85)
            if flat < 0.8 and t["sound"] != "cloth" and "marks_on" not in t: print(f"face {id_}: {flat:.0%} flat, middle off by {np.median(d):+.3f}")
        can = t["can"]; count["liftable"] += "lift" in can; count["breakable"] += "break" in can; count["flames"] += "light" in can; count["loud"] += bool(t.get("loud")); count["movable_that_uncover"] += "covers" in t
    step = 0.25; free = []
    for x in np.arange(-5.4, 5.41, step):
        for y in np.arange(-0.5, 9.6, step):
            if all(base.ray((x, y, z), (np.cos(a), np.sin(a), 0), 0.24) > 0.235 for z in (0.35, 0.75, 1.2, 1.6) for a in np.linspace(0, 5.5, 8)): free.append((x, y))
    free = np.array(free)
    for id_, t in things.items():
        d = np.hypot(*(free - t["at"][:2]).T); near = free[d < t["reach"]]
        if len(near) < 2 or np.ptp(near, axis=0).max() < 0.5: say(id_, f"room for {len(near)} standing points within {t['reach']} m, nearest {d.min():.2f} m")
    print("\n".join("WRONG " + w for w in wrong)); print(f"{len(things)} things, {len(wrong)} wrong"); [print(f"{k}: {v} (at least {MIN[k]})") for k, v in count.items()]

if __name__ == "__main__": main(sys.argv[1])
