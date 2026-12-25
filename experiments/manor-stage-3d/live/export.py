"""Take the pieces of a manor scene that a visitor can come near, as plain triangle arrays for the live version.

    python export.py SCENE.blend RAW [RULES.json]

Objects made with Builder.part() (blender/opera_stage/kit.py) are things of their own: things.json lists them with their hinges. Hidden ones, such as the shards of a vase, are exported too.
RULES.json can hold "export", to take another part of the same scene as a room of its own (garden.json): `only` which objects, `beyond` [names, box]: of these only what lies outside the box,
`near` [names, boxes]: of these only what lies in one of the boxes.
"""
import bpy, sys, os, re, json, numpy as np
RULES = json.load(open(sys.argv.pop())).get("export") if sys.argv[-1].endswith(".json") else None; BLEND, OUT = sys.argv[-2:]
bpy.ops.wm.open_mainfile(filepath=BLEND); things = {o.name: json.loads(o["thing"]) for o in bpy.data.objects if "thing" in o}
for k in things: bpy.data.objects[k].hide_viewport = False
dg = bpy.context.evaluated_depsgraph_get(); os.makedirs(OUT, exist_ok=True)
SKIP = re.compile(r"^(far_hall|moon|pine_|bamboo_|willow|maple|reeds|lotus|turf|tpl_|boulders|camellia|lilyturf|ground|pond_water)")
SOLO_FAR = {"scholar_rock.002", "scholar_rock.005", "scholar_rock.006", "scholar_rock.007", "scholar_rock.012", "scholar_rock.013", "stone_lantern.003", "stone_lantern.004", "stone_lantern.007", "stone_lantern.008", "stone_lantern.009", "stone_lantern.010"} | {f"stone_lantern_paper.{i:03d}" for i in (2, 3, 6, 7, 8, 9)}

ART = set("beam_art coffer landscape rug brocade_red brocade_gold brocade_blue skirt chair_cover door_cloth_l door_cloth_r lantern_silk drum_skin bluewhite plaque couplet_l couplet_r sign_l sign_r".split())

def take(me):
    me.calc_loop_triangles(); n = len(me.loop_triangles); nl = len(me.loops); nv = len(me.vertices)
    tl = np.empty(n * 3, np.int32); me.loop_triangles.foreach_get("loops", tl); mi = np.empty(n, np.int32); me.loop_triangles.foreach_get("material_index", mi)
    lv = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", lv); co = np.empty(nv * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
    nr = np.empty(nl * 3, np.float32); me.corner_normals.foreach_get("vector", nr); nr = nr.reshape(-1, 3)
    uv = np.zeros((nl, 2), np.float32)
    if me.uv_layers: a = np.empty(nl * 2, np.float32); me.uv_layers[0].uv.foreach_get("vector", a); uv = a.reshape(-1, 2)
    def attr(name, dim=1):
        a = me.attributes.get(name)
        if a is None or a.domain != "POINT": return np.zeros((nv, dim), np.float32)
        x = np.empty(nv * dim, np.float32); a.data.foreach_get("vector" if dim == 3 else "value", x); return x.reshape(-1, dim)
    rnd, edge, pc = attr("rnd"), attr("edge"), attr("pc", 3); pc = pc - rnd * np.array([37.0, 91.0, 53.0], np.float32)     # the kit shifts every piece by its random number
    art = np.array([bool(s) and s.name in ART for s in me.materials] or [False])[mi]; keep = np.repeat(art, 3)
    v = lv[tl]; q = np.where(keep[:, None], np.round(uv[tl] * 20000).astype(np.int32), 0); _, near = np.unique(np.column_stack([np.round(co * 20000).astype(np.int32), np.round(rnd * 1e6).astype(np.int32)]), axis=0, return_inverse=True)
    g = near.ravel()[v]; N = nr[tl]; mean = np.stack([np.bincount(g, N[:, i], g.max() + 1) for i in range(3)], 1); mean /= np.maximum(np.linalg.norm(mean, axis=1, keepdims=True), 1e-9); worst = np.full(len(mean), 1.0); np.minimum.at(worst, g, (N * mean[g]).sum(1))
    soft = (worst > 0.80)[g]; N = np.where(soft[:, None], mean[g], N); nr = nr.copy(); nr[tl] = N                       # one normal per corner unless the edge is really sharp
    key = np.column_stack([g, np.where(soft[:, None], 0, np.round(N * 12).astype(np.int32)), q]); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); f = tl[first]
    # pieces that carry their own UVs (tubes, turned parts, cloth) are not box projected: note them, so that round timber can be wrapped
    P = pc[lv] + rnd[lv] * np.array([37.0, 91.0, 53.0], np.float32); box = np.minimum(np.minimum(np.abs(uv - P[:, [0, 1]]).sum(1), np.abs(uv - P[:, [1, 2]]).sum(1)), np.abs(uv - P[:, [0, 2]]).sum(1)); own = (box > 0.01).astype(np.float32)
    return dict(pos=co[lv[f]], nor=nr[f], uv=uv[f], rnd=rnd[lv[f], 0], edge=edge[lv[f], 0], pc=pc[lv[f]], own=own[f], tri=inv.reshape(-1, 3).astype(np.int32), mat=mi)

inst, solo, seen = {}, 0, {}
for i in dg.object_instances:
    o = i.object
    if o.type != "MESH" or not len(o.data.polygons): continue
    k = o.original.name; par = i.parent.original.name if i.parent else ""; M = np.array(i.matrix_world)
    if RULES:
        n, x, y = par or k, M[0, 3], M[1, 3]; far, near = RULES.get("beyond"), RULES.get("near")
        if not re.match(RULES["only"], n): continue
        if par and far and re.match(far[0], n) and far[1][0] < x < far[1][2] and far[1][1] < y < far[1][3]: continue
        if par and near and re.match(near[0], n) and not any(b[0] < x < b[2] and b[1] < y < b[3] for b in near[1]): continue
        inst.setdefault(k, []).append(M)
    elif k.startswith("tpl_"):
        if re.match(r"^(far_hall|turf|camellia|pine_|bamboo|willow|maple|reeds|lotus|lilyturf|boulders)", par) and not par.startswith("kerb"): continue
        x, y = M[0, 3], M[1, 3]
        if par.startswith("garden_walls") and (abs(x) > 17 or y > 13 or y < -13): continue
        inst.setdefault(k, []).append(M)
        if par.startswith("potted"): pass
    elif SKIP.match(k) or k in SOLO_FAR: continue
    else: inst.setdefault(k, []).append(M)
    if k not in seen: seen[k] = (take(o.data), [s.name if s else "" for s in o.data.materials])
for k, (d, mats) in seen.items():
    np.savez(os.path.join(OUT, k + ".npz"), M=np.array(inst[k], np.float32), mats=np.array(mats), **d); solo += len(inst[k]) * len(d["tri"])
    print(f"{k:28} x{len(inst[k]):5} {len(d['tri']):8} tris")
json.dump(things, open(os.path.join(OUT, "things.json"), "w"), indent=0, ensure_ascii=False); print("total", solo, "triangles,", len(things), "things")
