"""Things you can touch. The rest of the package builds meshes under short names; this file says what each of them is, what can be done with it and how it moves,
following docs/manor-horror/objects.md. finish() then renames every node to counting.<object> or counting.<object>.<part> and writes objects.json.

  thing("strongbox", "strongbox", "银柜", "open search mark", parts=[("strongbox_lid", "lid", "leaf")], holds=[...])
Positions come from the poses stored on the nodes (hall.poses): open and shut for a leaf, 0, 1, 2 for a pose. Nothing is written down twice."""
import json
import math
import os
import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from opera_stage import kit

ROOM = "counting"
THINGS, SPOTS, WALLS, CORNERS = {}, [], [], []


def thing(key, en, zh, can, node=None, parts=(), holds=(), reach=1.5, sound="wood", faces=None, blocks=None, whole=(), broken=None, **more):
    """node: the Blender object that is the body (default: same name as key). parts: (node, part name, state kind). holds: (node or None, middle, size), the middle measured
    from that node's origin along its own axes. broken: names of the hidden pieces or torn version."""
    assert key not in THINGS, key; THINGS[key] = dict(en=en, zh=zh, can=can.split(), node=key if node is None else node, parts=list(parts), holds=[holds] if holds and not isinstance(holds, list) else list(holds), reach=reach, sound=sound, faces=faces, blocks=blocks, whole=list(whole), broken=broken, more=more)

def spot(name, x, y, z, size=(0.3, 0.3), on=None): SPOTS.append(dict(name=name, at=[x, y, z], size=list(size), on=on))      # where a carried thing can be put down
def wall(name, at, normal, size): WALLS.append(dict(name=name, at=list(at), normal=list(normal), size=list(size)))              # clear face for writing or a hand print
def corner(name, x, y, z=0.0): CORNERS.append(dict(name=name, at=[x, y, z]))                                                   # out of sight: where a ghost can begin

def link(name, tpl, coll, M):
    """Linked copy of a template's mesh as an object of its own: cheap in the file and drawn as an instance."""
    o = bpy.data.objects.new(name, tpl.data if isinstance(tpl, bpy.types.Object) else tpl); kit.collection(coll).objects.link(o); o.matrix_world = Matrix(np.asarray(M).tolist()); return o

def hide(o, on=True): o.hide_render = on; o.hide_viewport = on; return o


# ------------------------------------------------------------------ breaking
def shatter(name, src, n, coll, at, spread, seed=1, flat=True):
    """The same thing in n pieces, lying where it fell: cut along planes between random points, every piece laid down on its broad side. at: the spot on the floor or table."""
    r = np.random.default_rng(seed); me = src.data; v = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", v); v = v.reshape(-1, 3); c = v[r.choice(len(v), 1)]
    while len(c) < n: far = np.min(np.linalg.norm(v[:, None] - c[None], axis=2), 1); c = np.vstack([c, v[r.choice(len(v), p=far ** 2 / (far ** 2).sum())]])      # points spread over the surface
    out = []
    for i in range(n):
        b = bmesh.new(); b.from_mesh(me)
        for j in range(n):
            if j != i: bmesh.ops.bisect_plane(b, geom=b.verts[:] + b.edges[:] + b.faces[:], plane_co=Vector((c[i] + c[j]) / 2), plane_no=Vector(c[j] - c[i]), clear_outer=True)
        edge = [e for e in b.edges if e.is_boundary]; edge and bmesh.ops.holes_fill(b, edges=edge, sides=0)
        if len(b.verts) < 4: b.free(); continue
        m = bpy.data.meshes.new(f"{name}_{len(out) + 1}"); b.to_mesh(m); b.free(); [m.materials.append(q) for q in me.materials]; p = np.array([q.co[:] for q in m.vertices]); mid = p.mean(0); q = p - mid; _, _, ax = np.linalg.svd(q, full_matrices=False); ax = ax if np.linalg.det(ax) > 0 else ax * [[1], [1], [-1]]; a = r.uniform(0, 2 * math.pi)
        M = kit.Rz(a) @ np.block([[ax, np.zeros((3, 1))], [np.zeros((1, 3)), 1]]) if flat else kit.Rz(r.normal(0, 0.3)); w = (q @ M[:3, :3].T); d = spread * math.sqrt((len(out) + 0.4) / n); th = 2.4 * len(out) + r.uniform(-0.4, 0.4)
        m.transform(Matrix.Translation(-Vector(mid))); o = bpy.data.objects.new(m.name, m); kit.collection(coll).objects.link(o); o.matrix_world = Matrix(M.tolist()); o.location = (at[0] + d * math.cos(th), at[1] + d * math.sin(th), at[2] - w[:, 2].min() + 0.0005); hide(o); out.append(o.name)
    return out


# ------------------------------------------------------------------ the list for the game
def _r(v, n=3): return [round(float(q), n) + 0.0 for q in v]

def _world(o, pose=None):
    if pose is None: return o.matrix_world.copy()
    from mathutils import Euler
    M = Matrix.Translation(pose[:3]) @ Euler(pose[3:]).to_matrix().to_4x4(); return (o.parent.matrix_world @ o.matrix_parent_inverse @ M) if o.parent else M

def _move(o, a, b):
    """How a node gets from pose a to pose b: a turn about its hinge, a slide, or both."""
    A, B = _world(o, a), _world(o, b); d = B.translation - A.translation; q = (B.to_3x3().normalized() @ A.to_3x3().normalized().transposed()).to_quaternion(); ax, an = q.to_axis_angle(); an = (an + math.pi) % (2 * math.pi) - math.pi; out = {"hinge": _r(A.translation)}
    if abs(an) > 1e-3: out.update(axis=_r(ax), turn=round(an, 3))
    if d.length > 1e-4: out["slide"] = _r(d)
    return out

def _box(obs, M=None):
    p = np.vstack([np.array([tuple(o.matrix_world @ Vector(c)) for c in o.bound_box]) for o in obs]); return (p.min(0) + p.max(0)) / 2, p.max(0) - p.min(0)

MS = dict(leaf=900, pose=700)

def _rests(items, D):
    """What every loose thing stands on: when that is opened, moved or taken, the thing on it has to be dealt with first."""
    sc, dg = bpy.context.scene, bpy.context.evaluated_depsgraph_get(); owner = {}; out = []
    for j, (key, t) in zip(items, THINGS.items()):
        for n in [t["node"], *[q[0] for q in t["parts"]], *t["whole"]]: owner.setdefault(n, j)
    for j, (key, t) in zip(items, THINGS.items()):
        if "lift" not in t["can"] or not D.get(t["node"] or ""): continue
        x, y, z = j["at"]; z -= j["size"][2] / 2 - 0.004; p = Vector((x, y, z))
        for _ in range(6):
            ok, q, _n, _i, o, _m = sc.ray_cast(dg, p, (0, 0, -1), distance=0.05)
            if not ok: break
            own = owner.get(o.name) or owner.get(o.parent.name if o.parent else "")
            if own is j: p = q - Vector((0, 0, 0.0005)); continue
            own and out.append((j, own["id"])); break
    return out

def finish(out):
    bpy.context.view_layer.update(); D = bpy.data.objects; items = []; names = {}
    for key, t in THINGS.items():
        body = D.get(t["node"]) if t["node"] else None; pn = [(D[n], p, k) for n, p, k in t["parts"]]; assert body or pn or t["holds"], f"{key}: no such node {t['node']}"; mid, size = _box([body] if body else [q[0] for q in pn]) if body or pn else t["holds"][0][1:];  j = {"id": f"{ROOM}.{key}", "name": [t["en"], t["zh"]], "at": _r(mid), "size": _r(size), "reach": t["reach"], "can": t["can"], "sound": t["sound"]}
        body and names.setdefault(body.name, f"{ROOM}.{key}"); parts = []
        for o, p, kind in ([(body, None, "pose")] if body and "pose_1" in body else []) + pn:
            p and names.setdefault(o.name, f"{ROOM}.{key}.{p}"); e = {"node": names[o.name], "state": kind}
            if kind == "leaf": e.update(_move(o, list(o["pose_shut"]), list(o["pose_open"])), start="open" if (Vector(o["pose_open"][:3]) - o.location).length + (Vector(o["pose_open"][3:]) - Vector(o.rotation_euler)).length < 1e-3 else "shut", ms=t["more"].get("ms", MS["leaf"]))
            elif kind == "pose": k = 0; e["to"] = []; [e["to"].append(_move(o, list(o["pose_0"]), list(o[f"pose_{q}"]))) for q in range(1, 9) if f"pose_{q}" in o]; now = np.r_[o.location, o.rotation_euler]; e["start"] = int(np.argmin([np.abs(np.array(o[f"pose_{q}"]) - now).sum() for q in range(9) if f"pose_{q}" in o])); e["ms"] = t["more"].get("ms", MS["pose"])
            elif kind == "flame": e["lamp"] = t["more"].get("lamp")
            parts.append(e)
        if parts: j["parts"] = parts
        if t["holds"]: j["holds"] = [{"at": _r((_world(D[n], list(D[n]["pose_shut"]) if n and "pose_shut" in D[n] else None) if n else Matrix()) @ Vector(at)), "size": _r(np.abs(np.round(np.array((D[n].matrix_world if n else Matrix()).to_3x3().normalized()))) @ np.array(s) if n and "pose_shut" in D[n] else s), **({"in": n} if n else {})} for n, at, s in t["holds"]]
        for n in t["whole"]: names.setdefault(n, f"{ROOM}.{key}.{n.split('_')[-1]}")
        if t["whole"]: j["whole"] = [names[n] for n in t["whole"]]
        if t["broken"] is not None: [names.setdefault(n, f"{ROOM}.{key}.{'torn' if len(t['broken']) == 1 else f'piece_{i + 1}'}") for i, n in enumerate(t["broken"])]; j["broken"] = [names[n] for n in t["broken"]]
        if t["faces"]: j["faces_for_marks"] = [{"at": _r(a), "normal": _r(n), "size": _r(s)} for a, n, s in t["faces"]]
        if t["blocks"]: j["blocks"] = t["blocks"]
        j.update({k: v for k, v in t["more"].items() if k not in ("ms", "lamp")}); items.append(j)
    rests = _rests(items, D)
    for j, o in rests: j["on"] = o
    for o in D:                                                    # beads, flames and the like that belong to a thing without being listed
        k = o.get("part_of"); k and names.setdefault(o.name, f"{ROOM}.{k}")
    for old, new in names.items(): D[old].name = new; assert D.get(new), new
    for j in items: [h.update({"in": names.get(h["in"], h["in"])}) for h in j.get("holds", ()) if "in" in h]
    data = dict(room=ROOM, name=["Counting House", "账房"], units="metres; x east, y north, z up, from the room's own origin", origin=[43.0, 9.4, 0.45], turn=0, objects=items, spots=SPOTS, walls_for_marks=WALLS, corners=CORNERS)
    path = os.path.join(out, "objects.json"); open(path, "w").write('{\n' + ",\n".join(f'"{k}": ' + ("[\n" + ",\n".join("  " + json.dumps(q, ensure_ascii=False) for q in v) + "\n]" if isinstance(v, list) and v and isinstance(v[0], dict) else json.dumps(v, ensure_ascii=False)) for k, v in data.items()) + "\n}\n"); print(f"{len(items)} things, {sum(len(j.get('parts', ())) for j in items)} moving parts, {sum(len(j.get('holds', ())) for j in items)} hiding places", flush=True); return data

def clear(): [q.clear() for q in (THINGS, SPOTS, WALLS, CORNERS)]
