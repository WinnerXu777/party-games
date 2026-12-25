"""Take the Counting House out of Blender for the live version (../../../live): triangles of every object, the list of parts, lights, and where one can walk.

    python export.py --tools ../../../live --blend counting_house.blend --objects objects.json --out RAW

RAW/*.npz    one file per object or shared template, as mesh.py expects. The broken pieces, which the blend keeps hidden, come along
parts.json   one entry per object in objects.json, per moving part and per broken piece: its box, hinge or slide, what it stands on, and whether it starts out of sight
Everything is written in its first position (shut, whole), so that the hinges and turns in objects.json can be used as they are.
"""
import argparse, ast, json, os, re, sys
import bpy, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from layout import ATLAS  # noqa: E402
SKIP = re.compile(r"^(moon|tpl_)"); THIN = {"tpl_bamboo_spray": (4, 1.5)}      # templates only through their copies; of the bamboo every fourth spray, larger: from two metres off it looks the same
INSIDE = (-4.78, 0.16, 4.78, 7.76, 3.6)                              # plaster within these walls has seen smoke, not rain


def borrow(path, name, **known):
    """One function out of a script that cannot be imported because it does its work at once."""
    tree = ast.parse(open(path).read()); f = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == name); env = dict(np=np, bpy=bpy, **known); exec(compile(ast.Module([f], []), path, "exec"), env); return env[name]

def first_position(o):
    for k in ("pose_shut", "pose_0"):
        if k in o: q = list(o[k]); o.location, o.rotation_euler = q[:3], q[3:]; return

def into_atlas(me):
    """Pictures share a few big textures: move their coordinates to the place where layout.py put them."""
    if not me.uv_layers: return
    names = [m.name if m else "" for m in me.materials]
    if not set(names) & set(ATLAS): return
    uv = np.empty(len(me.loops) * 2, np.float32); layer = me.uv_layers[0].uv; layer.foreach_get("vector", uv); uv = uv.reshape(-1, 2); mi = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("material_index", mi); n = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("loop_total", n); of = np.repeat(mi, n)
    for i, k in enumerate(names):
        if k in ATLAS: _, x, y, w, h = ATLAS[k]; s = of == i; q = np.clip(uv[s], 0, 1); uv[s] = np.column_stack([x + q[:, 0] * w, 1 - y - h + q[:, 1] * h])
    layer.foreach_set("vector", uv.ravel())

def dry_plaster(d, mats):
    """The walls carry plaster on both sides; indoors it is another material."""
    if "plaster" not in mats: return d, mats
    i = mats.index("plaster"); c = d["pos"][d["tri"]].mean(1); a = INSIDE; s = (d["mat"] == i) & (c[:, 0] > a[0]) & (c[:, 0] < a[2]) & (c[:, 1] > a[1]) & (c[:, 1] < a[3]) & (c[:, 2] < a[4]); m = d["mat"].copy(); m[s] = len(mats); return dict(d, mat=m), [*mats, "plaster_in"]

def rules(box, tris):
    """How much each object may be simplified (metres) and how long its edges may stay for the baked light. Small things keep their shape: the error follows their size."""
    out = [["house_walls", 0.004, 0.30], ["(floor|loft_floor|ceiling|wall_|posts|counter_bars)", 0.004, 0.45], [r"counting\\..*paper|counting\\..*torn", 0.002, 0.10], [r"counting\\.gown", 0.0015, 0.3], ["tpl_bamboo_spray", 0.0001, 9], [".*_culms", 0.012, 1.2],
           ["tpl_cover", 0.010, 9], ["tpl_(pan|drip|eave_cover)", 0.018, 9], ["tpl_house_brick", 0.02, 9], ["tpl_crumb", 0.004, 9], ["tpl_dry_leaf", 0.01, 9], ["tpl_floor_nail", 0.002, 9], ["house_|yard_|path_|lane_", 0.008, 0.7]]; groups = {}
    for k, (lo, hi) in box.items():
        if k.startswith("counting."): e = 0.0005 if re.search(r"account|ledger|cap_|balance", k) else min(max(float(np.linalg.norm(hi - lo)) * 0.006, 0.0005), 0.004); groups.setdefault(round(e, 4), []).append(re.escape(k))
    return [[a.replace("\\\\", "\\"), b, c] for a, b, c in out] + [["(" + "|".join(sorted(v, key=len, reverse=True)) + ")$", e, 0.35] for e, v in sorted(groups.items())]

def light_spray(d):
    """A bamboo spray for the live version: every leaf becomes a kite of two triangles as long as before and a little wider, so that far away it does not thin out to a needle."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    t = d["tri"]; n = len(d["pos"]); _, same = np.unique(np.round(d["pos"] * 1e5).astype(int), axis=0, return_inverse=True); same = same.ravel(); m = same.max() + 1; g = same[t]; _, c = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), shape=(m, m)), directed=False); of = c[same]; V, F, S = [], [], []
    for k in np.unique(of[t[:, 0]]):
        q = np.flatnonzero(of == k); p = d["pos"][q]; o = p.mean(0); w, a = np.linalg.eigh(np.cov((p - o).T)); x = (p - o) @ a[:, 2]; y = (p - o) @ a[:, 1]; wide = np.abs(y).max()
        if x.max() - x.min() < 0.02: continue
        if wide < 0.0028: wide = 0.002                               # the twig itself
        else: wide *= 1.45
        mid = x.min() + (x.max() - x.min()) * 0.38; i = len(V) * 4; V.append(np.array([o + a[:, 2] * x.min(), o + a[:, 2] * mid + a[:, 1] * wide, o + a[:, 2] * x.max(), o + a[:, 2] * mid - a[:, 1] * wide])); F += [(i, i + 1, i + 2), (i, i + 2, i + 3)]; S += [np.tile(a[:, 0], (4, 1))]
    v = np.vstack(V).astype(np.float32); z = np.zeros(len(v), np.float32); f = np.array(F, np.int32); mat = np.bincount(d["mat"]).argmax(); return dict(pos=v, nor=np.vstack(S).astype(np.float32), uv=v[:, :2], rnd=np.repeat(np.random.default_rng(2).random(len(V)), 4).astype(np.float32), edge=z, pc=v, own=z, tri=f, mat=np.full(len(f), mat, np.int32))

def part_list(things, box, parent, hidden):
    """One entry per thing that can be taken, moved or broken. `on` is what it rides on: the drawer it lies in, the table it stands on."""
    out, seen = [], set()
    def add(k, t, **more):
        if k in seen or k not in box: return
        seen.add(k); lo, hi = box[k]; mid = (lo + hi) / 2; e = dict(id=k, thing=t["id"], lo=lo.round(4).tolist(), hi=hi.round(4).tolist(), pivot=[round(float(x), 4) for x in (mid[0], mid[1], lo[2])], can=t["can"], **more); out.append(e)
        if k in hidden: e["hidden"] = True
    for t in things:
        for p in t.get("parts", []):
            if p["state"] == "flame": hidden.add(p["node"]); add(p["node"], t, on=t["id"]); continue                      # nothing burns until somebody lights it
            more = {"on": t["id"]} if p["node"] != t["id"] else {"on": t["on"]} if t.get("on") else {}
            if p["state"] == "leaf" and "axis" in p: more["hinge"] = dict(axis=p["axis"], turn=p["turn"])
            if p["state"] == "leaf" and "slide" in p: more["slide"] = p["slide"]
            add(p["node"], t, **more)
            if p["node"] in seen: out[-1]["pivot"] = (p.get("hinge") or p["to"][0]["hinge"]) if out[-1]["id"] == p["node"] else out[-1]["pivot"]
        add(t["id"], t, **({"on": t["on"]} if t.get("on") else {}))
        for k in t.get("whole", []): add(k, t, on=t["id"])
        for k in t.get("broken", []): add(k, t, **({"on": t["id"]} if k.endswith(".torn") else {}))
    known = {e["id"] for e in out}; by = {t["id"]: t for t in things}
    for k in box:                                                   # what hangs on a thing without a name of its own: beads, handles, flames
        if k in known or not k.startswith("counting."): continue
        p = parent.get(k)
        while p and p not in known: p = parent.get(p)
        p = p or next((q for q in (k.rsplit(".", n)[0] for n in range(1, k.count(".") + 1)) if q in known), None)
        if p: add(k, by[next(e["thing"] for e in out if e["id"] == p)], on=p)
    ids = {e["id"] for e in out}
    for e in out:
        if e.get("on") not in ids: e.pop("on", None)
    return out


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--tools", "--blend", "--objects", "--out")]; o = ap.parse_args(); os.makedirs(o.out, exist_ok=True)
    take = borrow(os.path.join(o.tools, "export.py"), "take", ART=set(ATLAS)); things = json.load(open(o.objects))["objects"]; bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); hidden = set(); parent = {}
    for x in bpy.data.objects:
        if x.type != "MESH": continue
        first_position(x); parent[x.name] = x.parent.name if x.parent else None
        if x.name.startswith("counting.") and x.hide_render: hidden.add(x.name)
        if x.name.startswith("counting."): x.hide_render = x.hide_viewport = False; x.hide_set(False)
    done = set()
    for m in bpy.data.meshes: into_atlas(m)
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); inst, data, box, n = {}, {}, {}, {}
    for i in dg.object_instances:
        x = i.object; k = x.original.name
        if x.type != "MESH" or not len(x.data.polygons) or (not i.is_instance and SKIP.match(k)): continue
        if k in THIN: n[k] = n.get(k, 0) + 1
        if k in THIN and n[k] % THIN[k][0]: continue
        M = np.array(i.matrix_world); M[:3, :3] *= THIN.get(k, (1, 1.0))[1]; name = k
        if k not in data and k not in done: data[k] = (take(x.data), [s.name if s else "" for s in x.data.materials])
        inst.setdefault(name, []).append(M)
        if not i.is_instance: c = np.array([x.matrix_world @ v.co for v in x.data.vertices]); box[k] = (c.min(0), c.max(0))
    total = 0
    for k, (d, mats) in data.items():
        if k == "house_walls": d, mats = dry_plaster(d, mats)
        if k == "tpl_bamboo_spray": d = light_spray(d); print("bamboo spray:", len(d["tri"]), "triangles")
        np.savez(os.path.join(o.out, k + ".npz"), M=np.array(inst[k], np.float32), mats=np.array(mats), **d); total += len(inst[k]) * len(d["tri"])
    parts = part_list(things, box, parent, hidden); json.dump(parts, open(os.path.join(o.out, "parts.json"), "w"), ensure_ascii=False)
    loose = [k for k in box if k.startswith("counting.") and k not in {p["id"] for p in parts}]
    solid = [[*b[0][:2].round(3).tolist(), *b[1][:2].round(3).tolist()] for k, b in box.items() if k.startswith("counting.") and k not in hidden and b[0][2] < 0.7 and b[1][2] > 0.30 and max(b[1][:2] - b[0][:2]) > 0.25 and not re.search(r"door|gate|window|bolt|drawer|cupboard_\d|bench|hat|niche|gown|brick", k)]
    json.dump(solid, open(os.path.join(o.out, "solid.json"), "w")); json.dump(dict(pieces=rules(box, data)), open(os.path.join(o.out, "rules.json"), "w")); print(f"{len(data)} meshes, {total:,} triangles, {len(parts)} parts ({sum('hidden' in p for p in parts)} out of sight, {sum('on' in p for p in parts)} ride on another), without a part: {loose[:20]}")

if __name__ == "__main__": main()
