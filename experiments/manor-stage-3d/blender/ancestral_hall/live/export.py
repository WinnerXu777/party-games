"""Take the Ancestral Hall out of Blender for the version drawn live (../../../live). Built after the Counting House's exporter, which has the longer explanation.

    python build.py --live --out LIVE                                                # the same hall with its carvings on picture sheets
    python live/export.py --tools T --blend LIVE/ancestral_hall.blend --objects LIVE/objects.json --out LIVE/raw

raw/*.npz    one file per object or scattered template, as mesh.py expects it. Broken pieces and rolled-up scrolls come along, out of sight
parts.json   one entry per node of objects.json: its box, hinge, slide or positions, what it rides on, and in which states it is there
rules.json   how much each object may be simplified
"""
import argparse, ast, json, os, re, sys
import bpy, numpy as np
from mathutils import Euler, Matrix
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.dirname(os.path.dirname(HERE))]
from layout import ATLAS, CARVED  # noqa: E402
SKIP = re.compile(r"^(tpl_|haze)"); FAR = re.compile(r"^bamboo")               # templates only through their copies; the bamboo stands in the picture all the way round
SOFT = re.compile(r"hall\.cushion")                                                           # plaited rush
INSIDE = (-5.75, 0.0, 5.75, 9.9, 4.6)                                  # plaster within these walls has seen smoke, not rain


def borrow(path, name, **known):
    """One function out of a script that cannot be imported because it does its work at once."""
    tree = ast.parse(open(path).read()); f = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == name); env = dict(np=np, bpy=bpy, **known); exec(compile(ast.Module([f], []), path, "exec"), env); return env[name]

def matrix(q): return Matrix.Translation(q[:3]) @ Euler(q[3:]).to_matrix().to_4x4()

def first_position(o, at=None):
    """Hinged things stand at rest, all others as they are when the game begins."""
    for k in (f"pose_{at}", "pose_shut", "pose_whole", "pose_0"):
        if k in o: q = list(o[k]); o.location, o.rotation_euler = q[:3], q[3:]; return q

def loops(me):
    uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].uv.foreach_get("vector", uv); mi = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("material_index", mi); n = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("loop_total", n); return uv.reshape(-1, 2), mi, n

def onto_sheets(me):
    """Pictures share a few big sheets: move their coordinates to the place where layout.py put them. Table tops take theirs from where they lie on the table."""
    if not me.uv_layers: return
    names = [m.name if m else "" for m in me.materials]
    if not set(names) & set(ATLAS): return
    uv, mi, n = loops(me); of = np.repeat(mi, n); co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", lv); co = co.reshape(-1, 3)[lv]
    for i, k in enumerate(names):
        if k not in ATLAS: continue
        _, x, y, w, h = ATLAS[k]; s = of == i
        if k.endswith("_top"): from ancestral_hall.surfaces import TOPS; W, D, _ = TOPS[k[:-4]]; q = co[s][:, :2] / [W, D] + 0.5
        else: q = uv[s]
        q = np.clip(q, 0, 1); uv[s] = np.column_stack([x + q[:, 0] * w, 1 - y - h + q[:, 1] * h])
    me.uv_layers[0].uv.foreach_set("vector", uv.ravel())

def carved(me):
    """Carvings: every face finds its place on the sheets of carvings.py, and faces straight ahead, because the sheet's own directions hold all the relief. The coarse relief itself stays, so carvings still have depth."""
    from ancestral_hall import carvings
    if not me.uv_layers: return
    uv, mi, n = loops(me); start = np.concatenate([[0], np.cumsum(n)[:-1]]); face = np.repeat(np.arange(len(n)), n)
    if uv[:, 0].max(initial=0) < 1000: return
    sheet, uv = carvings.on_sheets(uv, start, n); on = sheet != ""; names = [m.name if m else "" for m in me.materials]
    for s in np.unique(sheet[on]):
        for m in np.unique(mi[sheet == s]): k = f"{names[m]}_{s}"; me.materials.append(bpy.data.materials.get(k) or bpy.data.materials.new(k)); mi[(sheet == s) & (mi == m)] = len(me.materials) - 1
    P = np.empty(len(n) * 3, np.float32); me.polygons.foreach_get("normal", P); P = P.reshape(-1, 3); A = np.empty(len(n), np.float32); me.polygons.foreach_get("area", A); lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", lv)
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    nv = len(me.vertices); piece = connected_components(coo_matrix((np.ones(len(lv)), (lv, lv[start][face])), shape=(nv, nv)), directed=False)[1][lv[start]]; add = lambda a: np.stack([np.bincount(piece, a[:, i]) for i in range(3)], 1); q = uv[start[:, None] + [0, 1, 2]].astype(float); a, b = q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]; turn = a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]
    d = add(P * (turn * on)[:, None]); whole = add(P * (A * on)[:, None]); d *= np.where((d * whole).sum(1) < -0.3 * np.linalg.norm(d, axis=1) * np.bincount(piece, A * on), -1, 1)[:, None]; d /= np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-12); front = d[piece]; N = np.empty(len(me.loops) * 3, np.float32); me.corner_normals.foreach_get("vector", N); N = N.reshape(-1, 3)      # a picture lies the right way round on the front and mirrored on the back, so the picture says where the front is even when the carving is closed behind
    f = (on & ((P * front).sum(1) > -0.5))[face]; N[f] = front[face][f]; me.polygons.foreach_set("material_index", mi); me.uv_layers[0].uv.foreach_set("vector", uv.astype(np.float32).ravel()); own = me.attributes.get("custom_normal"); own and me.attributes.remove(own); me.attributes.new("custom_normal", "FLOAT_VECTOR", "CORNER").data.foreach_set("vector", N.ravel()); me.update()

def indoors(d, mats):
    """The walls carry plaster on both sides; indoors it is another material."""
    if "plaster" not in mats: return d, mats
    i = mats.index("plaster"); c = d["pos"][d["tri"]].mean(1); a = INSIDE; s = (d["mat"] == i) & (c[:, 0] > a[0]) & (c[:, 0] < a[2]) & (c[:, 1] > a[1]) & (c[:, 1] < a[3]) & (c[:, 2] < a[4]); m = d["mat"].copy(); m[s] = len(mats); return dict(d, mat=m), [*mats, "plaster_in"]

def soft(d):
    """Fine plaiting: the many small creases become one soft surface, which can be made simpler."""
    _, first, new = np.unique(np.column_stack([np.round(d["pos"] * 1e5), np.round(d["uv"] * 1e3)]).astype(np.int64), axis=0, return_index=True, return_inverse=True); new = new.ravel(); N = np.stack([np.bincount(new, d["nor"][:, i]) for i in range(3)], 1); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    return dict(d, **{k: d[k][first] for k in ("pos", "uv", "rnd", "edge", "pc", "own")}, nor=N.astype(np.float32), tri=new[d["tri"]].astype(d["tri"].dtype))

def mend(k, d, mats, M):
    """What only shows when drawn live: corners without a direction, walls whose plaster would change shade from one block to the next, and floor dust that lies so close under the bricks that simpler bricks sink into it."""
    t = d["tri"]; P = d["pos"]; bad = np.linalg.norm(d["nor"], axis=1) < 0.5; pick = lambda *names: np.unique(t[np.isin(d["mat"], [i for i, m in enumerate(mats) if m in names])])
    if bad.any(): g = np.cross(P[t[:, 1]] - P[t[:, 0]], P[t[:, 2]] - P[t[:, 0]]); N = np.stack([np.bincount(t.ravel(), np.repeat(g[:, i], 3), len(P)) for i in range(3)], 1); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); N[np.linalg.norm(N, axis=1) < 0.5] = (0, 0, 1); d["nor"] = np.where(bad[:, None], N, d["nor"]).astype(np.float32)
    v = pick("plaster", "plaster_in", "mortar") if len(M) == 1 else []
    if len(v): _, q = np.unique(d["rnd"][v], return_inverse=True); d["rnd"] = d["rnd"].copy(); d["rnd"][v] = 0.5 + 4e-6 * q.ravel(); d["pc"] = d["pc"].copy(); d["pc"][v] = P[v]; d["own"] = d["own"].copy(); d["own"][v] = 0
    if k == "floor_bricks": v = pick("joint"); d["pos"] = P.copy(); d["pos"][v, 2] -= 0.007
    return d

def rules(box):
    """How much each object may be simplified (metres) and how long its edges may stay for the baked light. Small things keep their shape: the error follows their size."""
    out = [["(gable_walls|partitions|wall_)", 0.004, 0.35], ["floor_bricks", 0.004, 0.40], ["(beams|purlins_and_ties|columns)", 0.007, 0.6], ["(rafters|roof_bricks|roof_deck)", 0.012, 0.9], [r"hall\.(door|passageDoor|sideDoor|sash).*", 0.003, 0.35], ["(shrine_case|shrine_steps|back_screen|door_frames)", 0.004, 0.35],
           ["(white_silk_swag|curtain)", 0.005, 0.30], ["tpl_(cover|pan|drip|eave_cover)", 0.024, 9], ["tpl_roof_brick", 0.02, 9], ["tpl_(coin|money)", 0.003, 9], ["tpl_dry_leaf", 0.008, 9], [r"hall\.cushion", 0.009, 0.35], [r"hall\.riceBowl", 0.0009, 0.35], ["tpl_", 0.01, 9], ["(hall_ridge|hall_tiles|moon_gate|forecourt|side_lane|veranda|bridge)", 0.012, 0.8]]; groups = {}
    for k, (lo, hi) in box.items():
        if k.startswith("hall."): e = min(max(float(np.linalg.norm(hi - lo)) * 0.0022, 0.00018), 0.004); groups.setdefault(round(e, 4), []).append(re.escape(k))
    return out + [["(" + "|".join(sorted(v, key=len, reverse=True)) + ")$", e, 0.35] for e, v in sorted(groups.items())]

def part_list(things, box, obs, hidden):
    """One entry per node. `on` is what it rides on, `shown` the states in which it is there; positions other than a hinge or a slide are given as a turn round the pivot and a move."""
    out = []; r = lambda v, n=4: [round(float(x), n) for x in v]
    for t in things:
        for p in t["parts"]:
            k = p["node"]
            if k not in box: continue
            lo, hi = box[k]; o = obs[k]; at = list(o.matrix_world.translation); e = dict(id=k, thing=t["id"], lo=r(lo), hi=r(hi), pivot=r(at), can=t["can"], start=t.get("start", {}))
            for q in ("on", "shown", "state"):
                if q in p: e[q] = p[q]
            if t.get("on") and "on" not in e: e["on"] = t["on"]
            if "axis" in p: e["hinge"] = dict(axis=p["axis"], turn=p["turn"]); e["pivot"] = r(p["hinge"])
            if "slide" in p: e["slide"] = p["slide"]
            if "poses" in p:
                home = matrix(first_position(o, e["start"].get(p.get("state")))); up = (o.matrix_world @ home.inverted()); e["poses"] = {}
                for v in p["poses"]: D = up @ matrix(list(o["pose_" + v])) @ home.inverted() @ up.inverted(); q = D.to_quaternion(); e["poses"][v] = dict(quat=r((q.x, q.y, q.z, q.w), 5), move=r(np.array(D @ o.matrix_world.translation) - at))
            if k in hidden: e["hidden"] = True
            out.append(e)
    ids = {e["id"] for e in out}; [e.pop("on") for e in out if e.get("on") not in ids and "on" in e]; return out


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--tools", "--blend", "--objects", "--out")]; o = ap.parse_args(); os.makedirs(o.out, exist_ok=True); [os.remove(os.path.join(o.out, f)) for f in os.listdir(o.out) if f.endswith(".npz")]
    things = json.load(open(o.objects))["objects"]; bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); hidden = set(); obs = {}
    from ancestral_hall import artwork, hall
    hall.REL.update(artwork.reliefs())
    begin = {p["node"]: t.get("start", {}).get(p.get("state")) for t in things for p in t["parts"] if "poses" in p}
    for x in bpy.data.objects:
        if x.type != "MESH": continue
        first_position(x, begin.get(x.name)); obs[x.name] = x
        if x.name.startswith("hall."):
            if x.hide_render: hidden.add(x.name)
            x.hide_render = x.hide_viewport = False; x.hide_set(False)
    for m in bpy.data.meshes: carved(m); onto_sheets(m)
    art = set(ATLAS) | {m.name for m in bpy.data.materials if m.name.endswith(tuple(CARVED))}; take = borrow(os.path.join(o.tools, "export.py"), "take", ART=art); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); inst, data, box = {}, {}, {}
    for i in dg.object_instances:
        x = i.object; k = x.original.name; owner = i.parent.original.name if i.is_instance and i.parent else k
        if x.type != "MESH" or not len(x.data.polygons) or not i.is_instance and SKIP.match(k) or FAR.match(owner): continue
        if k not in data: data[k] = (take(x.data), [s.name if s else "" for s in x.data.materials])
        inst.setdefault(k, []).append(np.array(i.matrix_world))
        if not i.is_instance: c = np.array([x.matrix_world @ v.co for v in x.data.vertices]); box[k] = (c.min(0), c.max(0))
    total = 0; used = set()
    for k, (d, mats) in data.items():
        d, mats = indoors(soft(d) if SOFT.match(k) else d, mats); d = mend(k, dict(d), mats, inst[k]); used |= {mats[i] for i in np.unique(d["mat"])}; np.savez(os.path.join(o.out, k + ".npz"), M=np.array(inst[k], np.float32), mats=np.array(mats), **d); total += len(inst[k]) * len(d["tri"])
    parts = part_list(things, box, obs, hidden); lo, hi = box["side_lane_end"]; parts.append(dict(id="side_lane_end", thing="", lo=lo.round(4).tolist(), hi=hi.round(4).tolist(), pivot=((lo + hi) / 2).round(4).tolist(), can=[], start={}))      # closes the lane until the Rockery Grotto is loaded behind it: room.part("side_lane_end").show(false)
    dump = lambda a, f: json.dump(a, open(os.path.join(o.out, f), "w"), ensure_ascii=False); dump(parts, "parts.json"); dump(dict(pieces=rules(box), turn="groups"), "rules.json"); mine = json.load(open(os.path.join(HERE, "materials.json"))) | json.load(open(os.path.join(o.tools, "materials.json")))
    solid = [[*b[0][:2].round(3).tolist(), *b[1][:2].round(3).tolist()] for k, b in box.items() if k not in hidden and b[0][2] < 0.7 and b[1][2] > 0.35 and max(b[1][:2] - b[0][:2]) > 0.2 and k.startswith(("hall.", "coffin_trestle")) and not re.search(r"door|sash|heap|web|curtain|tile|brick|panel|cloth|Hat|niche", k, re.I)]; dump(solid, "solid.json")
    print(f"{len(data)} meshes, {total:,} triangles, {len(parts)} parts ({sum('hidden' in p for p in parts)} out of sight, {sum('on' in p for p in parts)} ride on another), nodes without a part: {[k for k in box if k.startswith('hall.') and k not in {p['id'] for p in parts}]}, materials without an entry: {sorted(used - set(mine))}")

if __name__ == "__main__": main()
