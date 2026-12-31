"""From pieces to a file for the page: python wear.py tang NAME|all OUT      (RB, KIT, CACHE as in body.py)

OUT/DYNASTY_NAME.bin.gz + an entry in OUT/DYNASTY_NAME.json: three versions of one outfit, for near, middle and far. One mesh each, one order to draw a hundred people.
Per point: place, facing, uv in metres, 4 bones, 4 weights, and four small numbers: what it is made of, light and shade, distance to a border (up to 25 cm), softness (how much a stout person widens it)."""
import gzip, importlib, json, os, sys, time
import bpy
import numpy as np
from mathutils import Vector
from scipy.spatial import cKDTree

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import body as D                                                                  # noqa: E402

FAR = (1, .30, .075)


def shade(p, block):
    """how much of the sky each point sees, 0..1"""
    n = D.normals(p); rng = np.random.default_rng(1); d = rng.standard_normal((40, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True); d[:, 2] += .35; d /= np.linalg.norm(d, axis=1, keepdims=True); weld, inv = np.unique(p.x.round(4), axis=0, return_inverse=True); inv = inv.ravel(); first = np.zeros(len(weld), int); first[inv] = np.arange(len(inv)); out = np.ones(len(weld))
    for i, j in enumerate(first):
        o = Vector(p.x[j] + n[j] * .006); see = tot = 0.
        for v in d:
            c = float(v @ n[j])
            if c > .05: tot += c; h = block.ray_cast(o, Vector(v), .6); see += c if h[0] is None else c * min(1, h[3] / .6) ** .7
        out[i] = see / max(tot, 1e-6)
    return out[inv]


def fewer(p, share):
    """the same piece with fewer triangles; everything the points know is read off the full piece"""
    if share >= 1 or len(p.tri) < 40: return p
    weld, inv = np.unique(p.x.round(5), axis=0, return_inverse=True); inv = inv.ravel(); t = inv[p.tri]; ok = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2]); src = p.tri[ok]; t = t[ok]; me = bpy.data.meshes.new("f"); me.from_pydata(weld.tolist(), [], t.tolist()); me.update(); o = bpy.data.objects.new("f", me); bpy.context.collection.objects.link(o); m = o.modifiers.new("d", "DECIMATE"); m.ratio = share; m.use_collapse_triangulate = True; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; x = np.array([v.co[:] for v in e.vertices]); tri = np.array([q.vertices[:3] for q in e.polygons]); bpy.data.objects.remove(o)
    if len(tri) < 4: return p
    T = D.tree(p.x, src); f = np.cross(x[tri[:, 1]] - x[tri[:, 0]], x[tri[:, 2]] - x[tri[:, 0]]); nx, nt, get = [], [], []; seen = {}                        # a corner gets its cloth from the side its triangle lies on, so front and back keep their own threads
    for q in tri:
        c = Vector(x[q].mean(0)); k = T.find_nearest(c)[2]; side = p.uv[src[k]].mean(0)[0] // 1 if p.soft.max() > 0 else 0; new = []
        for v in q:
            key = (v, side)
            if key not in seen:
                pt = Vector(x[v] * .92 + np.array(c) * .08); k2 = T.find_nearest(pt)[2]; s3 = src[k2]; a, b, d = p.x[s3]; M = np.linalg.lstsq(np.c_[b - a, d - a], x[v] - a, rcond=None)[0]; u = np.clip([1 - M.sum(), *M], 0, 1); seen[key] = len(nx); nx.append(x[v]); get.append((s3, u / u.sum()))
            new.append(seen[key])
        nt.append(new)
    s3 = np.array([g[0] for g in get]); u = np.array([g[1] for g in get]); g = lambda a: (a[s3] * u[..., None]).sum(1) if a.ndim == 2 else (a[s3] * u).sum(1); return D.Piece(np.array(nx), np.array(nt), g(p.uv), p.what[s3[np.arange(len(s3)), u.argmax(1)]], g(p.w), g(p.trim), g(p.tone), g(p.soft), p.level[s3[:, 0]])


def tidy(p):
    """every corner of a triangle where the material changes gets its own point; then only used points stay"""
    key = np.c_[p.tri.ravel(), np.repeat(p.what[p.tri[:, 0]], 3)]; u, inv = np.unique(key, axis=0, return_inverse=True); i = u[:, 0]; return D.Piece(p.x[i], inv.reshape(-1, 3), p.uv[i], u[:, 1], p.w[i], p.trim[i], p.tone[i], p.soft[i], p.level[i])


def save(name, sex, ps, more, out, B):
    ps = [p for p in ps if p is not None and len(p.tri)]; buf = b""; head = dict(name=name, sex=sex, **more, near=[])
    whole = D.join([p for p in ps if not hasattr(p, 'free')]); block = D.tree(np.concatenate([whole.x, B.hx]), np.concatenate([whole.tri, B.htri + len(whole.x)]))
    for p in ps: p.tone = p.tone * 1.; p.ao = shade(p, block); p.tone2 = p.tone; p.tone = p.ao * p.tone
    def put(a): nonlocal buf; buf += b"\0" * (-len(buf) % 4); at = len(buf); buf += a.tobytes(); return at
    for share in FAR:
        part = lambda p: max(share ** (.55 if p.level.max() > 0 and len(p.tri) < 3000 else 1), min(1, 30 / len(p.tri))); q = tidy(D.join([fewer(p, part(p)) for p in ps])); n = len(q.x); N = D.normals(q); o = np.argsort(-q.w, 1)[:, :4]; w = np.take_along_axis(q.w, o, 1); w /= w.sum(1, keepdims=True).clip(1e-9); wi = np.floor(w * 255).astype(int); wi[:, 0] += 255 - wi.sum(1); o[wi == 0] = 0
        head["near"].append(dict(points=n, tris=len(q.tri), at=put(q.x.astype("f4")), facing=put((N * 127).round().astype("i1").copy() if False else np.c_[N * 127, np.zeros(n)].round().astype("i1")), uv=put(q.uv.astype("f4")), bone=put(o.astype("u1")), weight=put(wi.astype("u1")), more=put(np.c_[q.what * 8 + np.clip(q.level, 0, 7).round(), np.clip(q.tone, 0, 1.25) / 1.25 * 255, np.clip(q.trim / .25, 0, 1) * 255, q.soft * 255].round().clip(0, 255).astype("u1")), index=put(q.tri.astype("u2" if n < 65536 else "u4")), wide=n >= 65536))
    head["bytes"] = len(buf); gz = gzip.compress(buf, 9); open(f"{out}/{name}.bin.gz", "wb").write(gz); json.dump(head, open(f"{out}/{name}.json", "w")); print(name, [(m["points"], m["tris"]) for m in head["near"]], len(gz) // 1024, "KB", flush=True)


if __name__ == "__main__":
    M = importlib.import_module(sys.argv[1]); names = list(M.WEAR) if sys.argv[2] == "all" else sys.argv[2].split(","); os.makedirs(sys.argv[3], exist_ok=True)
    for n in names: t = time.time(); f, sex, more = M.WEAR[n]; B = D.Body(sex); B.scene(); ps = f(B); save(f"{sys.argv[1]}_{n}", sex, ps, ({} if more.get('skirt') or not hasattr(B, 'room_') else dict(room=B.room_)) | more, sys.argv[3], B); print(n, round(time.time() - t), "s", flush=True)
