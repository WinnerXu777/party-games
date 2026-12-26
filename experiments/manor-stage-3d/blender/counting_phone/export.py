"""Take the finished Counting House out of Blender for the phone, in the form of the family rooms: plain triangles for ../../live/mesh.py, and things.json as Builder.part would have written it.

    python export.py OUT/counting_house.blend RAW          objects.json lies beside the Blender file

The model is only read. What is different from the full version (../counting_house/live/export.py):
left out   the collections `Hall stand-in` and `Lane` (the Ancestral Hall brings both), the path beyond the yard gate, dust, floor nails, crumbs of plaster, and the 4,371 bricks under the roof, which become one brick-coloured surface
one node   what has no name of its own in objects.json is joined to the thing it belongs to: the beads of an abacus, handles, wicks, the pieces of a broken cup
start      a thing that can be turned and moved at once, or has more than two positions, is taken as it lies when the night begins, and gets `poses`; everything else is taken shut, with a hinge or a slide
"""
import importlib.util, json, os, re, sys
import bpy, numpy as np
from mathutils import Euler, Matrix
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import plan                                                                       # noqa: E402
from layout import ATLAS                                                          # noqa: E402
LIVE = os.path.abspath(os.path.join(HERE, "..", "..", "live")); FULL = os.path.join(HERE, "..", "counting_house", "live")
LEAVE = {"Hall stand-in", "Lane"}; GONE = re.compile(r"^(moon|tpl_|dust_|path_|floor_nails|bamboo_lane)"); SMALL = re.compile(r"^tpl_(floor_nail|crumb|house_brick)")
THIN = {"tpl_bamboo_spray": (28, 3.15), "tpl_dry_leaf": (3, 1.1)}                    # every 28th spray of bamboo, three times as large
ART = set(ATLAS) | {"bluewhite"}
r4 = lambda v: [round(float(x), 4) + 0.0 for x in v]

def full():
    """The functions of the full version's exporter; its own layout.py must not get in the way of ours."""
    s = importlib.util.spec_from_file_location("full_export", os.path.join(FULL, "export.py")); m = importlib.util.module_from_spec(s); mine = sys.modules.pop("layout"); s.loader.exec_module(m); sys.modules["layout"] = mine; m.ATLAS = ATLAS; return m

def world(o, pose):
    M = Matrix.Translation(pose[:3]) @ Euler(pose[3:]).to_matrix().to_4x4(); return (o.parent.matrix_world @ o.matrix_parent_inverse @ M) if o.parent else M

def bead_of(d):
    """A bead of an abacus is two flat cones, foot to foot: five sides, 10 triangles instead of 54."""
    p = d["pos"]; lo, hi = p.min(0), p.max(0); c = (lo + hi) / 2; h = (hi - lo) / 2; thin = int(np.argmin(h)); u, w = [i for i in range(3) if i != thin]; a = np.arange(5) * np.pi * 0.4; ring = np.tile(c, (5, 1)); ring[:, u] += h[u] * np.cos(a); ring[:, w] += h[w] * np.sin(a); tips = np.tile(c, (2, 1)); tips[0, thin] -= h[thin]; tips[1, thin] += h[thin]
    out = ring - c; out /= np.linalg.norm(out, axis=1, keepdims=True); v = np.vstack([ring, tips[:1], ring, tips[1:]]).astype(np.float32); F = []; N = np.zeros((12, 3)); up = np.eye(3)[thin]
    for s, e in ((0, -1), (6, 1)):
        N[s:s + 5] = out * 0.8 + up * e * 0.6; N[s + 5] = up * e
        for j in range(5): t = [s + 5, s + j, s + (j + 1) % 5]; q = np.cross(v[t[1]] - v[t[0]], v[t[2]] - v[t[0]]); F.append(t if q @ (v[t].mean(0) - c) > 0 else t[::-1])
    z = np.zeros(12, np.float32); return dict(pos=v, nor=N.astype(np.float32), uv=v[:, :2], rnd=z + float(d["rnd"].mean()), edge=z, pc=v, own=z, tri=np.array(F, np.int32), mat=np.zeros(len(F), np.int32))

def tube_of(d, sides=5, step=0.6):
    """A bamboo culm for the phone: the same bends and thickness, five sides and a ring every 0.6 m instead of every joint."""
    P, R = d["pos"], d["rnd"]; out = []; key = np.round(R * 1e6).astype(int)
    for k in np.unique(key):
        p = P[key == k]; lo, hi = p[:, 2].min(), p[:, 2].max()
        if lo > 0.5 or hi - lo < 0.6: continue                                     # the twigs, which share one number, and stumps
        z = np.linspace(lo, hi, max(3, int((hi - lo) / step) + 1)); w = (z[1] - z[0]) * 0.62; rings = []
        for q in z:
            s = p[np.abs(p[:, 2] - q) < w]; s = s if len(s) > 5 else p[np.argsort(np.abs(p[:, 2] - q))[:12]]; c = s.mean(0); rings.append((*c[:2], q, float(np.percentile(np.linalg.norm(s[:, :2] - c[:2], axis=1), 60))))
        out.append((k / 1e6, np.array(rings)))
    V, N, F, S, U = [], [], [], [], []; n = 0
    for r, ring in out:
        a = np.arange(sides) * 2 * np.pi / sides; c = np.column_stack([np.cos(a), np.sin(a), 0 * a]); v = (ring[:, None, :3] + c[None] * np.maximum(ring[:, None, 3:4] * 0.85, 0.004)).reshape(-1, 3); m = len(ring); V.append(v); N.append(np.tile(c, (m, 1))); S.append(np.full(len(v), r)); U.append(np.column_stack([np.tile(a, m) * 0.05, v[:, 2]]))
        for i in range(m - 1):
            for j in range(sides): b, e = n + i * sides + j, n + i * sides + (j + 1) % sides; F += [(b, e, e + sides), (b, e + sides, b + sides)]
        n += len(v)
    v = np.vstack(V).astype(np.float32); z = np.zeros(len(v), np.float32); f = np.array(F, np.int32); return dict(pos=v, nor=np.vstack(N).astype(np.float32), uv=np.vstack(U).astype(np.float32), rnd=np.concatenate(S).astype(np.float32), edge=z, pc=v, own=z, tri=f, mat=np.zeros(len(f), np.int32))

def merge(L):
    """Several pieces (matrix, arrays, material names) as one, in the room's axes."""
    names = []; out = {k: [] for k in ("pos", "nor", "uv", "rnd", "edge", "pc", "own", "tri", "mat")}; n = 0
    for M, d, mats in L:
        A = M[:3, :3]; ren = np.array([names.index(m) if m in names else names.append(m) or len(names) - 1 for m in mats] or [0]); q = d["nor"] @ np.linalg.inv(A); q /= np.maximum(np.linalg.norm(q, axis=1, keepdims=True), 1e-9)
        for k in ("uv", "rnd", "edge", "pc", "own"): out[k].append(d[k])
        out["pos"].append(d["pos"] @ A.T + M[:3, 3]); out["nor"].append(q); out["tri"].append((d["tri"][:, ::-1] if np.linalg.det(A) < 0 else d["tri"]) + n); out["mat"].append(ren[d["mat"]]); n += len(d["pos"])
    f = lambda k: np.concatenate(out[k]); return dict(M=np.eye(4, dtype=np.float32)[None], mats=np.array(names), **{k: f(k).astype(np.float32) for k in ("pos", "nor", "uv", "rnd", "edge", "pc", "own")}, tri=f("tri").astype(np.int32), mat=f("mat").astype(np.int32))

def describe(things, D, box):
    """Every node with what the family house's tools want to know about it. Also which node each mesh goes to."""
    out, to = {}, {}
    for t in things:
        id = t["id"]; can = t["can"]; parts = {p["node"]: p for p in t.get("parts", [])}; pieces = t.get("broken") or []; whole = set(t.get("whole") or [])
        known = dict(name=t["name"], can=can, sound=t["sound"], reach=t["reach"])
        for k in (id, *[k for k in parts if k != id], *whole):
            if k not in D or not len(D[k].data.vertices): continue
            o = D[k]; p = parts.get(k); e = out[k] = dict(id=k, of=id, pivot=r4(o.matrix_world.translation), can=[]); to[k] = k
            if k != id and id in D and len(D[id].data.vertices): e["on"] = id
            elif t.get("on") and t["on"] in D: e["on"] = t["on"]
            if "break" in can and (k in whole or not whole and k == id): e["shown"] = ["whole"]
            if not p: continue
            if p["state"] == "flame": e.update(state="flame", can=["light"]); continue
            leaf = p["state"] == "leaf"; e["state"] = p["state"]; names = ["shut", "open"] if leaf else [str(i) for i in range(len(p["to"]) + 1)]; W = {n: np.array(world(o, list(o["pose_" + n]))) for n in names}; start = str(p.get("start", names[0])); simple = len(names) == 2 and start == names[0] or leaf and start == "open" and ("slide" in p) != ("axis" in p)
            A = W[names[0] if simple else start]; e["pivot"] = r4(A[:3, 3]); e["_at"] = A.tolist(); e["start"] = start; go = {}
            for n, B in W.items(): R = B[:3, :3] @ np.linalg.inv(A[:3, :3]); q = Matrix(R.tolist()).to_quaternion(); go[n] = dict(quat=[round(q.x, 5), round(q.y, 5), round(q.z, 5), round(q.w, 5)], move=r4(B[:3, 3] - A[:3, 3]))
            other = go[names[1]]; turned = abs(other["quat"][3]) < 0.99999; moved = np.linalg.norm(other["move"]) > 1e-4
            if simple and turned != moved:
                if moved: e["slide"] = other["move"]
                else:
                    ax, turn = (p["axis"], p["turn"]) if leaf else (p["to"][0]["axis"], p["to"][0]["turn"]); e["hinge"] = dict(at=e["pivot"], axis=ax, turn=plan.TURN.get(k, turn))
            else: e["poses"] = go
            e["can"] = ["open"] if leaf else ["move"]
            if p.get("ms"): e["ms"] = p["ms"]
        lost = [k for k in pieces if k in D]
        if lost: k = lost[0] if len(lost) == 1 else id + ".broken"; to.update({q: k for q in lost}); out[k] = dict(id=k, of=id, pivot=r4(D[lost[0]].matrix_world.translation), can=[], state="whole", shown=["broken"], hidden=True); id in out and len(lost) == 1 and out[k].update(on=id)
        first = next((k for k in (id, *parts, *whole) if k in out), None)
        if first: out[first].update({**known, "can": can}); out[first].update({k: t[k] for k in ("holds", "blocks") if k in t}); out[first].setdefault("state", dict(zip(("lift", "break", "light"), ("place", "whole", "flame"))).get(next((c for c in can if c in ("lift", "break")), ""), "pose"))
        if t.get("hides_a_person") and first: out[first]["fits_a_person"] = True
        if first and id in plan.NEEDS: out[first]["needs"] = plan.NEEDS[id]
        if t.get("buried") and first: out[first]["buried"] = True
    return out, to

def main(blend, raw):
    F = full(); os.makedirs(raw, exist_ok=True); take = F.borrow(os.path.join(LIVE, "export.py"), "take", ART=ART); things = json.load(open(os.path.join(os.path.dirname(os.path.abspath(blend)), "objects.json")))["objects"]
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(blend)); D = {o.name: o for o in bpy.data.objects if o.type == "MESH"}; away = {o.name for c in LEAVE for o in bpy.data.collections[c].all_objects}
    for o in D.values(): o.name.startswith("counting.") and setattr(o, "hide_render", False); o.name.startswith("counting.") and setattr(o, "hide_viewport", False)
    [F.first_position(o) for o in D.values()]; [F.into_atlas(m) for m in bpy.data.meshes]; bpy.context.view_layer.update(); known, to = describe(things, D, None)
    for k, e in known.items():
        if "_at" in e: A = Matrix(e.pop("_at")); o = D[k]; o.matrix_world = A
    bpy.context.view_layer.update(); [known[k].update(pivot=r4(D[k].matrix_world.translation)) for k in known if k in D]
    def owner(k):
        """The node a mesh goes to: itself, or the nearest one above it that has a name in objects.json."""
        q = k
        while q and q not in to: q = D[q].parent.name if q in D and D[q].parent else None
        return to[q] if q else next((to[a] for a in (k.rsplit(".", n)[0] for n in range(1, k.count(".") + 1)) if a in to), None)
    dg = bpy.context.evaluated_depsgraph_get(); data, inst, joined, n, joints = {}, {}, {}, {}, []
    for i in dg.object_instances:
        x = i.object; k = x.original.name; host = i.parent.original.name if i.parent else k
        if x.type != "MESH" or not len(x.data.polygons) or (host in away and not host.startswith("counting.")) or (not i.is_instance and GONE.match(k)): continue
        if i.is_instance and (GONE.match(host) or SMALL.match(k)): continue
        if k in THIN: n[k] = n.get(k, 0) + 1
        if k in THIN and n[k] % THIN[k][0]: continue
        M = np.array(i.matrix_world); M[:3, :3] *= THIN.get(k, (1, 1.0))[1]
        if k not in data:
            d, mats = take(x.data), [s.name if s else "" for s in x.data.materials]
            if k == "house_walls": d, mats = F.dry_plaster(d, mats); inside = ((d["pos"] > plan.FLOATS[0]) & (d["pos"] < plan.FLOATS[1])).all(1); stay = ~inside[d["tri"]].all(1); d = dict(d, tri=d["tri"][stay], mat=d["mat"][stay])
            if k == "tpl_bamboo_spray": d = F.light_spray(d)
            if k.endswith("_culms"): d = tube_of(d)
            if ".bead_" in k: d = bead_of(d)
            if k == "house_roof_deck": mats = ["roof_brick"]
            data[k] = d, mats
        own = owner(k) if k.startswith("counting.") and not i.is_instance else None
        if own: joined.setdefault(own, []).append((M, *data[k])); own != k and joints.append((k, own))
        else: inst.setdefault(k, []).append(M)
    # a dark board behind the yard gate, until the strip of the Sutra Pavilion is built
    a, b = plan.YARD_GATE; x = plan.YARD_GATE_X + 0.42; v = np.array([(x, a - .7, -.4), (x, b + .7, -.4), (x, b + .7, 2.9), (x, a - .7, 2.9)], np.float32); z = np.zeros(4, np.float32); joined["counting.stop.yard"] = [(np.eye(4), dict(pos=v, nor=np.tile([-1, 0, 0], (4, 1)).astype(np.float32), uv=v[:, 1:], rnd=z + .5, edge=z, pc=v, own=z, tri=np.array([(0, 2, 1), (0, 3, 2)], np.int32), mat=np.zeros(2, np.int32)), ["ink"])]; known["counting.stop.yard"] = dict(id="counting.stop.yard", of="counting.stop.yard", pivot=r4(v.mean(0)), can=[], state="pose", name=["dark behind the gate", "门外暗处"])
    total = 0
    for k, L in inst.items(): d, mats = data[k]; np.savez(os.path.join(raw, k + ".npz"), M=np.array(L, np.float32), mats=np.array(mats), **d); total += len(L) * len(d["tri"])
    for k, L in joined.items(): d = merge(L); np.savez(os.path.join(raw, k + ".npz"), **d); total += len(d["tri"])
    known = {k: e for k, e in known.items() if k in joined}; [e.pop("on") for e in known.values() if e.get("on") not in known and "on" in e]
    json.dump(known, open(os.path.join(raw, "things.json"), "w"), ensure_ascii=False, indent=0); json.dump(joints, open(os.path.join(raw, "joined.json"), "w"))
    print(f"{len(inst) + len(joined)} meshes, {total:,} triangles, {len(known)} nodes; {len(joints)} smaller pieces joined to their thing")

if __name__ == "__main__": main(*sys.argv[-2:])
