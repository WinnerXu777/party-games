"""Turn the exported pieces of a room into one light mesh for the live version.

    python mesh.py --raw RAW --tex TEX --rules opera.json --node NODE_MODULES_PARENT --out room.npz

Reduces triangles (simplify.mjs), gives every surface UVs in texture repeats, puts the copies in place and splits big faces so
that baked light has enough points. `rules` holds the allowed error in metres per piece name (first pattern that matches wins).
"""
import argparse, glob, json, os, re, subprocess, tempfile
import numpy as np
from parts import collect, materials
HERE = os.path.dirname(os.path.abspath(__file__))


def simplify(pieces, node, loose):
    d = tempfile.mkdtemp(); jobs = []
    for k, p in pieces.items():
        f = os.path.join(d, k + ".bin"); v = np.column_stack([p["pos"], p["nor"], p["uv"], p["rnd"], p["edge"]]).astype(np.float32); open(f, "wb").write(v.tobytes() + p["tri"].astype(np.uint32).tobytes() + p["mat"].astype(np.uint32).tobytes())
        jobs.append(dict(name=k, file=f, nv=len(v), nt=len(p["tri"]), error=p["error"], nw=p["nw"], uvw=0.05 if p["art"] else 0, prune=p["error"] > 0.006, loose=loose))
    n = 4; ps = []
    for i in range(n): j = os.path.join(d, f"job{i}.json"); json.dump(jobs[i::n], open(j, "w")); ps.append(subprocess.Popen(["node", os.path.join(HERE, "simplify.mjs"), j], env=dict(os.environ, NODE_MODULES_AT=node), stdout=subprocess.DEVNULL))
    if any(p.wait() for p in ps): raise SystemExit("simplify failed")
    for j in jobs:
        a = np.fromfile(j["file"] + ".out", np.uint32); n = len(a) // 4; p = pieces[j["name"]]; p["tri"], p["mat"] = a[:n * 3].reshape(-1, 3), a[n * 3:]


def texture(p, metres, tiling):
    """Texture coordinates with three parts per triangle corner, in repeats. The shader looks which way a face points in these coordinates and uses the
    other two, so scans are projected from the side without cutting the mesh at every edge, and the grain follows the timber. Round pieces are unrolled.
    Artwork is stored as (u, 0, v)."""
    t = p["tri"]; pc = p["pc"][t]; uv = p["uv"][t]; own = p["own"][t].mean(1) > 0.5; r = p["rnd"][t[:, 0]]; m = p["mat"]; til = tiling[m]; zero = np.zeros(pc.shape[:2])
    n = np.abs(np.cross(pc[:, 1] - pc[:, 0], pc[:, 2] - pc[:, 0])); cap = n[:, 2] > np.maximum(n[:, 0], n[:, 1])
    rad = np.linalg.norm(pc[:, :, :2], axis=2); _, g = np.unique(np.round(r * 1e6).astype(np.int64), return_inverse=True); cnt = np.bincount(g); mean = np.bincount(g, rad.mean(1)) / cnt; dev = np.sqrt(np.bincount(g, (rad.mean(1) - mean[g]) ** 2) / cnt)
    turned = own & (mean[g] > 0.05) & (dev[g] < 0.3 * mean[g]) & ~cap; a = np.arctan2(pc[:, :, 1], pc[:, :, 0]); a[:, 1:] = a[:, :1] + (a[:, 1:] - a[:, :1] + np.pi) % (2 * np.pi) - np.pi
    c = np.where(turned[:, None, None], np.dstack([a * mean[g][:, None], zero, pc[:, :, 2]]), pc) / metres[m][:, None, None] + np.stack([(r * 17.31) % 1, (r * 5.13) % 1, (r * 7.77) % 1], 1)[:, None]
    c = np.where(til[:, None, None], c, np.dstack([uv[:, :, 0], zero, uv[:, :, 1]])); lo = np.full((len(cnt), 3), 1e9); np.minimum.at(lo, g, c.min(1)); return c - np.floor(lo)[g][:, None]


def narrow(p):
    """Worn edges are painted on narrow bevels. Where the simpler shape has lost its bevel the wear would cover a whole face, so it is taken off there."""
    t = p["tri"]; P = p["pos"][t]; k = p["edge"][t].min(1) > 0.4; L = np.linalg.norm(P - np.roll(P, -1, 1), axis=2).max(1); h = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1) / np.maximum(L, 1e-9); w = np.zeros(len(p["pos"])); np.maximum.at(w, t[k].ravel(), np.repeat(h[k], 3)); s = np.clip((w - 0.010) / 0.03, 0, 1); p["edge"] = (p["edge"] * (1 - 0.8 * s)).astype(np.float32)


def thin(d, keep=1.0, widen=1.0, copies=1.0, grow=1.0):
    """Fewer needles and blades, each a little wider: from a few steps away the plant looks the same. Also fewer copies of a tuft, each a little bigger."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    rng = np.random.default_rng(7); t = d["tri"]; n = len(d["pos"]); at = np.unique(np.round(d["pos"] * 1e5).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); a = at[t]; m = at.max() + 1; _, lab = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[a[:, 0], a[:, 1]], np.r_[a[:, 1], a[:, 2]])), shape=(m, m)), directed=False); lab = lab[at]
    c = lab.max() + 1; s = rng.random(c) < keep; f = s[lab[t[:, 0]]]; d["tri"], d["mat"] = t[f], d["mat"][f]; pos = d["pos"].copy()
    for i in np.flatnonzero(s): v = lab == i; q = pos[v]; mid = q.mean(0); ax = np.linalg.svd(q - mid, full_matrices=False)[2][0]; along = ((q - mid) @ ax)[:, None] * ax; pos[v] = mid + along + (q - mid - along) * widen
    d["pos"] = pos; M = d["M"]; M = M[rng.random(len(M)) < copies].copy(); M[:, :3, :3] *= grow; d["M"] = M


def split(V, T, M, limit):
    """Halve the edges longer than `limit` (one length per triangle) until none is left. Shared edges are split the same way on both sides."""
    for _ in range(9):
        P = V[:, :3]; E = np.stack([T, np.roll(T, -1, 1)], 2); L = np.linalg.norm(P[E[:, :, 0]] - P[E[:, :, 1]], axis=2); long = L > limit[:, None]
        if not long.any(): break
        only = L >= L.max(1, keepdims=True) - 1e-6; long &= only                                                                                    # longest edge first keeps the triangles well shaped
        e = np.sort(E.reshape(-1, 2), 1); code = e[:, 0].astype(np.int64) * len(V) + e[:, 1]; marked = np.unique(code[long.ravel()]); hit = np.isin(code, marked).reshape(-1, 3); idx = np.searchsorted(marked, code).reshape(-1, 3) + len(V)
        a, b = marked // len(V), marked % len(V); mid = (V[a] + V[b]) / 2; mid[:, 3:6] /= np.maximum(np.linalg.norm(mid[:, 3:6], axis=1, keepdims=True), 1e-9); V = np.vstack([V, mid]); out, om, ol = [T[~hit.any(1)]], [M[~hit.any(1)]], [limit[~hit.any(1)]]
        for k in range(3):                                                                                                                         # one marked edge, two, or three
            s = hit[:, k] & ~hit[:, (k + 1) % 3] & ~hit[:, (k + 2) % 3]; t = np.roll(T[s], -k, 1); m = idx[s, k]; out += [np.stack([t[:, 0], m, t[:, 2]], 1), np.stack([m, t[:, 1], t[:, 2]], 1)]; om += [M[s]] * 2; ol += [limit[s]] * 2
            s = hit[:, k] & hit[:, (k + 1) % 3] & ~hit[:, (k + 2) % 3]; t = np.roll(T[s], -k, 1); m, q = idx[s, k], idx[s, (k + 1) % 3]; out += [np.stack([m, t[:, 1], q], 1), np.stack([t[:, 0], m, q], 1), np.stack([t[:, 0], q, t[:, 2]], 1)]; om += [M[s]] * 3; ol += [limit[s]] * 3
        s = hit.all(1); t, i = T[s], idx[s]; out += [np.stack([t[:, 0], i[:, 0], i[:, 2]], 1), np.stack([i[:, 0], t[:, 1], i[:, 1]], 1), np.stack([i[:, 2], i[:, 1], t[:, 2]], 1), i]; om += [M[s]] * 4; ol += [limit[s]] * 4
        T, M, limit = np.vstack(out), np.concatenate(om), np.concatenate(ol)
    return V, T, M


def seen(V, T, walk, rounds=130, facing=None):
    """Which triangles can be seen by somebody who stands where walk.json lets them stand (eyes 0.9 to 2 m up)? Undersides, backs of walls and far roof slopes go."""
    from embreex.rtcore_scene import EmbreeScene; from embreex.mesh_construction import TriangleMesh
    rng = np.random.default_rng(1); w = json.load(open(walk)); R = np.array(w["walkable"], float); area = (R[:, 2] - R[:, 0]) * (R[:, 3] - R[:, 1]); P = V[T].astype(np.float32); sc = EmbreeScene(); TriangleMesh(sc, P); vis = np.zeros(len(T), bool); front = np.zeros(len(T))
    def eyes(n):
        r = R[rng.choice(len(R), n, p=area / area.sum())]; p = np.column_stack([r[:, 0] + rng.random(n) * (r[:, 2] - r[:, 0]), r[:, 1] + rng.random(n) * (r[:, 3] - r[:, 1]), 0.9 + 1.1 * rng.random(n)]); p[:, 2] += r[:, 4] if R.shape[1] > 4 else 0      # a fifth number: the height of the floor, for a loft
        for h in w["heights"]:
            q = h["rect"]; i = (p[:, 0] >= q[0]) & (p[:, 0] <= q[2]) & (p[:, 1] >= q[1]) & (p[:, 1] <= q[3]); t = np.clip((p[:, 1] - h["y0"]) / (h["y1"] - h["y0"]), 0, 1) if h.get("ramp") else 0; p[i, 2] += (h["z0"] + (h["z1"] - h["z0"]) * t)[i] if h.get("ramp") else h["z"]
        return p
    for _ in range(rounds):
        i = np.arange(len(T)) if facing is not None else np.flatnonzero(~vis); b = rng.dirichlet((1, 1, 1), len(i))[:, :, None]; p = (P[i] * b).sum(1); e = eyes(len(i)); d = p - e; l = np.linalg.norm(d, axis=1); d /= l[:, None]; h = sc.run(e.astype(np.float32), d.astype(np.float32), (l * 1.001 + 0.002).astype(np.float32)); vis[i[h == i]] = True
        if facing is not None: k = h == i; front[i[k]] -= np.sign((d[k] * facing[i[k]]).sum(1))
    if facing is not None: return front
    full = P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]; size = np.linalg.norm(np.cross(*full), axis=1) / 2; touched = np.zeros(len(V), int); np.add.at(touched, T[vis].ravel(), 1); got = (touched[T] > 0).sum(1); return vis | ((got >= 2) & (size < 0.02)) | ((got >= 1) & (size >= 0.05))      # and those round them that chance missed, so that no holes show


def volume(V, T, N, q, n):
    """Is each piece (q: its number for every triangle) a closed shape, and how much does it hold? Less than nothing: it is inside out."""
    P = V[T, :3]; g = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); g *= np.sign((g * N).sum(1))[:, None]; add = lambda x: np.bincount(q, x, n); area = np.maximum(add(np.linalg.norm(g, axis=1)), 1e-12); mid = P.mean(1); c = np.stack([add(mid[:, i]) for i in range(3)], 1) / np.maximum(add(np.ones(len(q))), 1)[:, None]
    gap = np.linalg.norm(np.stack([add(g[:, i]) for i in range(3)], 1), axis=1); vol = add(((mid - c[q]) * g).sum(1)) / 6; return (gap < 0.02 * area) & (np.abs(vol) > 1e-3 * (area / 2) ** 1.5), vol      # the arrows of a closed shape add up to nothing


def small(d, size, low=-1e9):
    """Which triangles belong to a connected shape no longer than this, and nowhere lower than `low`?"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    P, T = d["pos"], d["tri"]; _, w = np.unique(np.round(P * 1e5).astype(np.int64), axis=0, return_inverse=True); t = w.ravel()[T]; c, l = connected_components(coo_matrix((np.ones(len(t) * 2), (t[:, :2].T.ravel(), t[:, 1:].T.ravel())), shape=(w.max() + 1,) * 2), directed=False)
    q = l[t[:, 0]]; lo, hi = np.full((c, 3), 1e9), np.full((c, 3), -1e9); [(np.minimum.at(lo, q, P[T[:, i]]), np.maximum.at(hi, q, P[T[:, i]])) for i in range(3)]; return (((hi - lo).max(1) < size) & (lo[:, 2] > low))[q]


def near_seen(V, T, i, s):
    """Of the triangles i: which belong to a connected shape (by place, not by point) that is seen somewhere?"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    t = T[i]; u, w = np.unique(np.round(V[t.ravel(), :3] * 1e5).astype(np.int64), axis=0, return_inverse=True); t = w.reshape(-1, 3); c, l = connected_components(coo_matrix((np.ones(len(t) * 2), (t[:, :2].T.ravel(), t[:, 1:].T.ravel())), shape=(len(u),) * 2), directed=False); q = l[t[:, 0]]; out = np.zeros(len(T), bool); out[i] = (np.bincount(q, s[i], c) > 0)[q]; return out


def turn(p):
    """A template that was modelled inside out."""
    closed, vol = volume(p["pos"], p["tri"].astype(np.int64), p["nor"][p["tri"]].sum(1), np.zeros(len(p["tri"]), int), 1)
    if closed[0] and vol[0] < 0: p["nor"] = -p["nor"]


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--raw", "--tex", "--rules", "--node", "--out")]; ap.add_argument("--walk", help="walk.json: leave out what nobody can see"); ap.add_argument("--parts", help="<room>_parts.json: what can move"); ap.add_argument("--materials", help="a room's own materials, laid over materials.json"); ap.add_argument("--beside", help="room.npz of the room next door: it keeps light away and hides things, but is not drawn"); o = ap.parse_args()
    layers = json.load(open(os.path.join(o.tex, "layers.json"))); mats = {k: m for k, m in materials(o.materials).items() if m["col"] in layers["col"]}; names = list(mats); rules = json.load(open(o.rules)); metres = np.array([layers["metres"].get(mats[n]["col"], 1.0) * mats[n].get("scale", 1.0) for n in names]); tiling = np.array([not mats[n].get("art") for n in names])
    rule = lambda k: next((r for r in rules["pieces"] if re.match(r[0], k)), [".", 0.004, 0.6]); pieces = {}
    for f in sorted(glob.glob(os.path.join(o.raw, "*.npz"))):
        k = os.path.basename(f)[:-4]; d = dict(np.load(f)); err = rule(k)[1]
        if err is None: continue
        if len(rule(k)) > 3 and len(d["tri"]): thin(d, **rule(k)[3])
        bad = [m for m in d["mats"] if str(m) not in mats]; ids = np.array([names.index(str(m)) if str(m) in mats else -1 for m in d["mats"]] or [-1]); keep = ids[d["mat"]] >= 0
        if bad: print("left out", k, bad)
        if not keep.any(): continue
        for r in ([rules["crop"]] if "crop" in rules else []) + rules.get("crops", []):                                                          # keep only what lies in this box, or with "out" what lies outside
            if re.match(r[0], k): c = d["pos"][d["tri"]].mean(1); b = r[1]; keep &= ((c[:, 0] > b[0]) & (c[:, 0] < b[2]) & (c[:, 1] > b[1]) & (c[:, 1] < b[3])) != (r[2:] == ["out"])
        d["tri"], d["mat"] = d["tri"][keep], ids[d["mat"][keep]]; d.update(error=err, nw=min(0.02, err * 4), art=not tiling[d["mat"]].any()); pieces[k] = d
        for r in rules.get("small", []):                                                                                                        # small thin things joined to a big object, such as petals on a bridge post, become "<object>_small" with a finer rule of their own
            if re.match(r[0], k) and len(d["tri"]): m = small(d, *r[1:]); pieces[k + "_small"] = dict(d, tri=d["tri"][m], mat=d["mat"][m], error=(e := rule(k + "_small")[1]), nw=min(0.02, e * 4)); d["tri"], d["mat"] = d["tri"][~m], d["mat"][~m]
    simplify(pieces, o.node, {i: mats[n]["loose"] for i, n in enumerate(names) if "loose" in mats[n]}); [narrow(p) for p in pieces.values() if len(p["tri"])]; [turn(p) for p in pieces.values() if len(p["tri"]) and len(p["M"]) > 1]; VV, TT, MM, LL, OO, off = [], [], [], [], [], 0; bits, where = [], []; rng = np.random.default_rng(4)
    for oi, (k, p) in enumerate(pieces.items()):
        if not len(p["tri"]): continue
        uv = texture(p, metres, tiling); t = p["tri"].ravel(); key = np.column_stack([t, np.round(uv.reshape(-1, 3) * 2048).astype(np.int64), np.repeat(p["mat"], 3)]); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); vi = t[first]; T = inv.reshape(-1, 3)
        pos, nor, u, r, e = p["pos"][vi], p["nor"][vi], uv.reshape(-1, 3)[first], p["rnd"][vi], p["edge"][vi]; pass
        for M in p["M"].astype(float):
            A = M[:3, :3]; N = nor @ np.linalg.inv(A); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); q = (r + (rng.random() if len(p["M"]) > 1 else 0)) % 1
            W3 = pos @ A.T + M[:3, 3]; which = np.zeros(len(pos), int)
            if len(p["M"]) == 1:                                                                                                                  # note the pieces of this object: box and main material of each
                _, which = np.unique(np.round(r * 1e6).astype(np.int64), return_inverse=True); c = which.max() + 1; lo, hi = np.full((c, 3), 1e9), np.full((c, 3), -1e9); np.minimum.at(lo, which, W3); np.maximum.at(hi, which, W3); mc = np.zeros((c, len(names))); np.add.at(mc, (which[T.ravel()], np.repeat(p["mat"], 3)), 1); where.append(which + len(bits)); bits += [(k, lo[i], hi[i], int(mc[i].argmax())) for i in range(c)]
            else: where.append(np.full(len(pos), -1))
            VV.append(np.column_stack([W3, N, u, q, e, np.zeros(len(pos))])); TT.append((T[:, ::-1] if np.linalg.det(A) < 0 else T) + off); MM.append(p["mat"]); LL.append(np.full(len(T), rule(k)[2])); OO.append(np.full(len(T), oi)); off += len(pos)
    V, T, M, L = np.vstack(VV), np.vstack(TT), np.concatenate(MM), np.concatenate(LL); n0 = len(T); keys = list(pieces); before = np.bincount(np.concatenate(OO), minlength=len(keys)); W = np.concatenate(MM) + 1000 * np.concatenate(OO)
    parts = []
    if o.parts: of, parts = collect(bits, json.load(open(o.parts)), names, json.load(open(own)) if os.path.exists(own := os.path.join(o.raw, "things.json")) else None); wh = np.concatenate(where); V[:, 11] = np.where(wh >= 0, of[wh], 0); print(len(parts), "things that can move,", f"{(V[T[:, 0], 11] > 0).sum():,} triangles")
    if o.walk and rules.get("turn") != "groups":                                                                                                                                    # pieces modelled inside out are turned: nobody may see the back of a surface. A closed shape is judged by its volume, an open one by the side that visitors see
        N3 = V[T, 3:6].sum(1); f = seen(V[:, :3], T, o.walk, 14, N3); wh = np.concatenate(where); q = wh[T[:, 0]]; k = q >= 0; n = np.bincount(q[k], f[k], len(bits)); a = np.bincount(q[k], np.abs(f[k]), len(bits)); closed, vol = volume(V, T[k], N3[k], q[k], len(bits)); bad = np.where(closed, vol < 0, (a > 3) & (n < -0.5 * a)); bad &= ~np.array([any(r[2:] == ["out"] and re.match(r[0], k) and min(abs(v - w) for v in (lo[0], hi[0]) for w in (r[1][0], r[1][2])) < 1.3 for r in rules.get("crops", [])) for k, lo, hi, _ in bits]); w2 = np.append(bad, False)[wh]; V[w2, 3:6] *= -1; print(bad.sum(), "pieces were inside out")      # a piece cut through at the edge of a crop is no longer closed, so its volume says nothing
    elif o.walk:                                                                                                                                  # "turn": "groups" in the rules: every connected piece of surface by itself, for a room whose pieces disagree within themselves (Ancestral Hall)
        N3 = V[T, 3:6].sum(1); f = seen(V[:, :3], T, o.walk, 60, N3); from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; c, wh = connected_components(coo_matrix((np.ones(len(T) * 2), (T[:, :2].T.ravel(), T[:, 1:].T.ravel())), shape=(len(V),) * 2), directed=False); q = wh[T[:, 0]]; n = np.bincount(q, f, c); a = np.bincount(q, np.abs(f), c); bad = (a > 3) & (n < -0.5 * a); V[bad[wh], 3:6] *= -1; print(bad.sum(), "faces or groups of faces were inside out")
    g = np.cross(V[T[:, 1], :3] - V[T[:, 0], :3], V[T[:, 2], :3] - V[T[:, 0], :3]); T = np.where(((g * V[T, 3:6].sum(1)).sum(1) < 0)[:, None], T[:, ::-1], T)
    full = (V[:, :3].astype(np.float32), T.astype(np.uint32), np.concatenate(MM).astype(np.int32), V[T[:, 0], 11])
    no = np.array([bool(mats[n].get("cut")) for n in names])[full[2]] | np.array([False] + [bool(p.get("hidden")) for p in parts])[np.round(full[3]).astype(int)]; full = (full[0], *(a[~no] for a in full[1:]))      # cobwebs, and what starts out of sight, keep no light away
    if o.beside:
        b = np.load(o.beside); assert [str(x) for x in b["names"]] == names[:len(b["names"])], "both rooms need the same materials first"; bV, bT = b["solidV"], b["solidT"]; own = np.zeros(len(bT), bool)
        for x0, y0, x1, y1 in rules.get("instead", []): own |= ((bV[:, 0] > x0) & (bV[:, 0] < x1) & (bV[:, 1] > y0) & (bV[:, 1] < y1))[bT].all(1)      # what this part draws instead of the room next door: the page gives the same boxes to loadRoom as `without`
        bT = bT[~own]; full = (np.vstack([full[0], bV]), np.vstack([full[1], bT + np.uint32(len(full[0]))]), np.concatenate([full[2], b["solidM"][~own]]), np.concatenate([full[3], np.zeros(len(bT))]))
    if o.walk: mv = V[T[:, 0], 11] > 0; s = mv.copy(); s[~mv] = seen(V[:, :3], T[~mv], o.walk) if not o.beside else seen(np.vstack([V[:, :3], bV]), np.vstack([T[~mv], bT.astype(T.dtype) + len(V)]), o.walk)[:(~mv).sum()];       # things that move stay whole, and what lies behind them stays too
    if o.walk and rules.get("small"): i = np.isin(W // 1000, [j for j, k in enumerate(keys) if k.endswith("_small")]); s |= near_seen(V, T, i, s)      # small carved things stay whole when any of it is seen: a missing leaf shows as a hole
    if o.walk and rules.get("always"): s |= np.array([bool(re.match(rules["always"], k)) for k in keys])[W // 1000]      # large and simple surfaces that fill the ground behind everything: a chance look may miss them
    if o.walk: T, W, L = T[s], W[s], L[s]; print(f"{n0:,} triangles, {s.sum():,} can be seen")
    P = V[T, :3]; e = np.linalg.norm(P - np.roll(P, -1, 1), axis=2).max(1); h = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1) / np.maximum(e, 1e-9); L = np.where(h < 0.07, 99.0, L)   # slivers do not ask for more points
    V, T, W = split(V, T, W, L); M = W % 1000; after = np.bincount(W // 1000, minlength=len(keys)); report = [(int(after[i]), k, len(pieces[k]["M"]), int(before[i])) for i, k in enumerate(keys)]
    vm = np.zeros(len(V), np.int32); vm[T.ravel()] = np.repeat(M, 3); used = np.zeros(len(V), bool); used[T.ravel()] = True; ren = np.cumsum(used) - 1
    np.savez(o.out, pos=V[used, :3].astype(np.float32), nor=V[used, 3:6].astype(np.float32), uv=V[used, 6:9].astype(np.float32), rnd=V[used, 9].astype(np.float32), edge=V[used, 10].astype(np.float32), mat=vm[used], tri=ren[T].astype(np.uint32), names=np.array(names), solidV=full[0], solidT=full[1], solidM=full[2], part=np.round(V[used, 11]).astype(np.uint16), parts=json.dumps(parts), solidP=np.round(full[3]).astype(np.uint16))
    for r in sorted(report, reverse=True)[:26]: print(*r)
    print(f"{n0:,} triangles, {len(T):,} after splitting big faces, {used.sum():,} vertices")

if __name__ == "__main__": main()
