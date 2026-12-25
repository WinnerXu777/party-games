"""Baked light for the live rooms, one value per vertex. Ray tracing on the processor (embree): no graphics card needed.

    python bake.py ao    --room room.npz                                                               soft contact shading
    python bake.py light --room room.npz --set moon --look looks/moon.json --lights lights.json --tex TEX   the light of one evening

A look says how bright the moon and the sky are and whether the lamps burn. Stored are the colour of the light and the side it comes from, so relief
in the scans still shows. The moon's own direct light is not stored: live.js gives it sharp shadows.
"""
import argparse, json, os, re, sys, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))


def points(d, k, seed=0, near=0.04, far=0.34):
    """k measuring points per vertex: on the faces round it, a little inside each face and 4 mm above, so that they do not sit in a joint."""
    rng = np.random.default_rng(seed); T = d["tri"].astype(np.int64); V = d["pos"]; n = len(V); corner = T.ravel(); order = rng.permutation(len(corner)); order = order[np.argsort(corner[order], kind="stable")]; start = np.searchsorted(corner[order], np.arange(n)); cnt = np.bincount(corner, minlength=n); out = []
    for i in range(k):
        c = order[start + i % np.maximum(cnt, 1)]; t = T[c // 3]; b = rng.random((n, 2)) * (far - near) + near; p = V[t[:, 0]] * 0; w = np.zeros((n, 3)); w[np.arange(n), c % 3] = 1 - b.sum(1); w[np.arange(n), (c + 1) % 3] = b[:, 0]; w[np.arange(n), (c + 2) % 3] = b[:, 1]
        P = V[t]; p = (P * w[:, :, None]).sum(1); g = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); g /= np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-12); s = np.sign((g * d["nor"]).sum(1, keepdims=True)); out.append((p + g * np.where(s == 0, 1, s) * 0.004).astype(np.float32))
    return out


def frame(n):
    s = np.where(n[:, 2] >= 0, 1.0, -1.0); a = -1 / (s + n[:, 2]); b = n[:, 0] * n[:, 1] * a; return np.stack([1 + s * n[:, 0] ** 2 * a, s * b, -s * n[:, 0]], 1), np.stack([b, s + n[:, 1] ** 2 * a, -n[:, 1]], 1)


def ao_part(a):
    V, T, P, N, seed, rays, far = a; from embreex.rtcore_scene import EmbreeScene; from embreex.mesh_construction import TriangleMesh
    tri = V[T]; sc = EmbreeScene(); TriangleMesh(sc, tri); g = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); rng = np.random.default_rng(seed); occ = np.zeros(len(P)); back = np.zeros(len(P)); t, b = frame(N); r0 = rng.random((len(P), 2))
    for i in range(rays):                                           # cosine-weighted directions, spread evenly and turned at random for each point
        u = (i + r0[:, 0]) / rays; f = 2 * np.pi * (i * 0.61803399 + r0[:, 1]); r = np.sqrt(u); q = (t * (r * np.cos(f))[:, None] + b * (r * np.sin(f))[:, None] + N * np.sqrt(1 - u)[:, None]).astype(np.float32); h = sc.run(P, q, dists=np.full(len(P), far, np.float32), output=1); k = h["primID"] >= 0; occ[k] += (1 - h["tfar"][k] / far) ** 0.7; back[k] += (g[h["primID"][k]] * q[k]).sum(1) > 0
    return 1 - occ / rays, back / rays


def ao(o):
    from multiprocessing import Pool
    d = dict(np.load(o.room)); t0 = time.time(); K = 2; res = []; n = len(d["pos"]); cut = np.array_split(np.arange(n), 4); N = d["nor"].astype(np.float32)
    with Pool(4) as pool:
        for k, P in enumerate(points(d, K)): r = pool.map(ao_part, [(d["solidV"], d["solidT"], P[c], N[c], k * 9 + i, o.rays, o.far) for i, c in enumerate(cut)]); res.append((np.concatenate([x[0] for x in r]), np.concatenate([x[1] for x in r])))
    a = np.array([x[0] for x in res]); ok = np.array([x[1] < 0.45 for x in res]).astype(float)
    with Pool(4) as pool:                                           # ends that are buried in another piece: measure further along the same face, where it comes into view
        lost = np.flatnonzero(ok.sum(0) == 0); d["rescue"] = np.full((n, 3), np.nan, np.float32); more = np.zeros((2, n))
        for k, P in enumerate(points(d, 6, 77, 0.05, 0.48)):
            r = pool.map(ao_part, [(d["solidV"], d["solidT"], P[c], N[c], 200 + k * 9 + i, 16, o.far) for i, c in enumerate(np.array_split(lost, 4))]); x, y = (np.concatenate([q[j] for q in r]) for j in (0, 1)); g = y < 0.3; more[0, lost[g]] += x[g]; more[1, lost[g]] += 1; new = lost[g]; new = new[np.isnan(d["rescue"][new, 0])]; d["rescue"][new] = P[new]
    got = more[1] > 0; ok[:, got] = 0; ok[0, got] = 1; a[0, got] = more[0, got] / more[1, got]; print(f"{len(lost):,} buried points, {got.sum():,} measured further along"); v = np.where(ok.sum(0) > 0, (a * ok).sum(0) / np.maximum(ok.sum(0), 1), a.min(0)); bad = ok.sum(0) == 0; v[bad] = fill(d, v, ~bad)[bad]; d["ao"] = v.astype(np.float32); d["inside"] = bad; np.savez(o.room, **d); print(f"ambient occlusion for {n:,} vertices in {time.time() - t0:.0f}s, mean {v.mean():.2f}, {bad.sum():,} hidden points filled in")


def fill(d, v, good, rounds=6):
    """Vertices that lie inside something take the value of their neighbours."""
    v = np.array(v, float); one = v.ndim == 1; v = v[:, None] if one else v; T = d["tri"].astype(np.int64); a = np.concatenate([T[:, 0], T[:, 1], T[:, 2]]); b = np.concatenate([T[:, 1], T[:, 2], T[:, 0]]); a, b = np.concatenate([a, b]), np.concatenate([b, a]); g = good.copy()
    for _ in range(rounds):
        w = np.bincount(a, g[b], len(v)); s = np.stack([np.bincount(a, g[b] * v[b, i], len(v)) for i in range(v.shape[1])], 1); new = ~g & (w > 0); v[new] = s[new] / w[new, None]; g |= new
    if (~g).any() and g.any():                                      # whole surfaces with no good point of their own, such as petals carved into a stone bud: the nearest good point that faces the same way
        from scipy.spatial import cKDTree; at = lambda k: np.column_stack([d["pos"][k], d["nor"][k] * 0.15]); src = np.flatnonzero(g); k = np.flatnonzero(~g); v[k] = v[src[cKDTree(at(src)).query(at(k))[1]]]
    return v[:, 0] if one else v


def surfaces(d, tex, mats):
    """The average colour of every material, for the light that bounces."""
    from PIL import Image
    lin = lambda s: np.where(s <= 0.04045, s / 12.92, ((s + 0.055) / 1.055) ** 2.4); out = []
    for n in d["names"]:
        m = mats[str(n)]; out.append(lin(np.array([int(m["hex"][i:i + 2], 16) for i in (1, 3, 5)]) / 255.0) if m.get("hex") else lin(np.asarray(Image.open(os.path.join(tex, "png", f"c_{m['col']}.png")).convert("RGB").resize((32, 32), Image.BOX), float) / 255).mean((0, 1)))
    return np.clip(np.array(out), 0, 0.8)


def sky(q, look):
    """The night sky seen in direction q: paler near the horizon and round the moon, and darkness below the horizon."""
    up = np.clip(q[:, 2:3], 0, 1); m = np.clip(q @ -np.array(look["moon"]["dir"]), 0, 1)[:, None]; c = np.array(look["horizon"]) * (1 - up) ** 3 + np.array(look["zenith"]) * (1 - (1 - up) ** 3) + np.array(look["moon"]["color"]) * (0.10 * m ** 6 + 0.25 * m ** 60); return np.where(q[:, 2:3] < -0.02, 0, c)


def lamp_light(sc, P, N, lamps, rng, rays):
    """Direct light of all lamps on points P with normals N: colour, and brightness times the direction it comes from."""
    E = np.zeros((len(P), 3)); D = np.zeros((len(P), 3)); LUM = np.array([.2126, .7152, .0722])
    for l in lamps:
        c = np.array(l["color"]) * l["power"]; pos = np.array(l["pos"])
        if l["kind"] == "sun":
            w = -np.array(l["dir"]); cs = N @ w; i = np.flatnonzero(cs > 0); h = sc.run(P[i], np.repeat(w[None].astype(np.float32), len(i), 0), np.full(len(i), 90, np.float32)); i = i[h < 0]; E[i] += c * cs[i, None]; D[i] += w * (c @ LUM); continue
        v = pos - P; d2 = (v * v).sum(1); reach = c.max() / 4e-4; i = np.flatnonzero((d2 < reach) & ((v * N).sum(1) > -0.3 * np.sqrt(d2)))
        for _ in range(rays):
            if l["kind"] == "point": s = rng.normal(size=(len(i), 3)); s *= l["radius"] / np.linalg.norm(s, axis=1, keepdims=True)
            else: a = rng.random((len(i), 2)) * 2 - 1; s = a[:, :1] * np.array(l["u"]) + a[:, 1:] * np.array(l["v"])
            v = pos + s - P[i]; d = np.linalg.norm(v, axis=1); v /= d[:, None]; cs = (v * N[i]).sum(1); f = 1 / np.maximum(d, 0.25) ** 2 / rays
            if l["kind"] == "area": f *= np.clip(-(v @ np.array(l["dir"])), 0, 1)
            k = np.flatnonzero((cs > 0) & (f > 0)); j = i[k]; stop = np.maximum(d[k] - (l.get("radius", 0) * 2.6 + 0.02), 0.01); h = sc.run(P[j], v[k].astype(np.float32), stop.astype(np.float32)); k = k[h < 0]; j = i[k]; E[j] += c * (cs[k] * f[k])[:, None]; D[j] += v[k] * (f[k] * (c @ LUM))[:, None]
    return E, D


def trace(V, T):
    from embreex.rtcore_scene import EmbreeScene; from embreex.mesh_construction import TriangleMesh
    sc = EmbreeScene(); TriangleMesh(sc, V[T].astype(np.float32)); return sc


def direct_part(a):
    V, T, P, N, lamps, seed, rays = a; return lamp_light(trace(V, T), P, N, lamps, np.random.default_rng(seed), rays)


def gather_part(a):
    """Light from the sky and from lit surfaces, over the half sphere above each point."""
    V, T, B, B2, P, N, look, seed, rays = a; sc = trace(V, T); g = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); rng = np.random.default_rng(seed); E = np.zeros((len(P), 3)); D = np.zeros((len(P), 3)); t, b = frame(N); r0 = rng.random((len(P), 2)); LUM = np.array([.2126, .7152, .0722])
    for i in range(rays):
        u = (i + r0[:, 0]) / rays; f = 2 * np.pi * (i * 0.61803399 + r0[:, 1]); r = np.sqrt(u); z = np.sqrt(1 - u); side = t * (r * np.cos(f))[:, None] + b * (r * np.sin(f))[:, None]; q = (side + N * z[:, None]).astype(np.float32); h = sc.run(P, q); L = np.zeros((len(P), 3)); k = h >= 0; L[~k] = sky(q[~k], look); j = h[k]; front = (g[j] * q[k]).sum(1) < 0; L[k] = np.where(front[:, None], B[j], B2[j]); E += L; D += side * ((L @ LUM) / np.maximum(z, 0.25))[:, None]
    return E / rays, D / rays


def light(o):
    """The light of one evening on every vertex: lamps straight from the lamps, then sky and one bounce over all surfaces, about a minute for a million vertices."""
    from multiprocessing import Pool; from mesh import split; from parts import materials
    d = dict(np.load(o.room)); t0 = time.time(); look = json.load(open(o.look)); lamps = [l for l in json.load(open(o.lights)) if not any(re.match(p, l["name"]) for p in look["leave_out"])] if look["lamps"] else []; [l.update(power=l["power"] * look.get("gain", 1)) for l in lamps]; mats = materials(o.materials); col = surfaces(d, o.tex, mats); m = d["solidM"]; keep = ~np.isin(m, [i for i, n in enumerate(d["names"]) if "glow" in mats[str(n)]]); through = np.array([mats[str(n)].get("through", 0) for n in d["names"]])      # what glows lets the light of its flame out; `through`: paper that shows the light behind it
    V = np.column_stack([d["solidV"], np.zeros_like(d["solidV"])]).astype(np.float64); V, T, m = split(V, d["solidT"][keep].astype(np.int64), m[keep], np.full(keep.sum(), 0.8)); V = V[:, :3].astype(np.float32); C = V[T].mean(1); G = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); G /= np.maximum(np.linalg.norm(G, axis=1, keepdims=True), 1e-12)
    sun = dict(kind="sun", name="moon", dir=look["moon"]["dir"], color=look["moon"]["color"], power=1.0, pos=[0, 0, 0]); parts = lambda n: np.array_split(np.arange(n), 4); N = d["nor"].astype(np.float32); inside = d["inside"]
    with Pool(4) as pool:
        S = (C + G * 0.004).astype(np.float32); r = pool.map(direct_part, [(V, T, S[c], G[c], lamps + [sun], i, 1) for i, c in enumerate(parts(len(S)))]); lit = np.concatenate([x[0] for x in r]); amb = np.array(look["zenith"]) * 0.35 + lit.mean(0) * 0.25; thin = np.flatnonzero(through[m] > 0); behind = np.zeros_like(lit)
        if len(thin): r = pool.map(direct_part, [(V, T, (C[thin[c]] - G[thin[c]] * 0.004).astype(np.float32), -G[thin[c]], lamps + [sun], 90 + i, 1) for i, c in enumerate(parts(len(thin)))]); behind[thin] = np.concatenate([x[0] for x in r])
        k = through[m][:, None]; B = (col[m] * (lit + amb + k * behind)).astype(np.float32); B2 = (np.where(k > 0, col[m] * (behind + amb + k * lit), 0)).astype(np.float32); print(f"{len(T):,} surfaces lit at {time.time() - t0:.0f}s", flush=True)
        P = points(d, 2, 3); E = D = 0; k = ~np.isnan(d["rescue"][:, 0]); [p.__setitem__(k, d["rescue"][k]) for p in P]
        for k, p in enumerate(P):
            r = pool.map(gather_part, [(V, T, B, B2, p[c], N[c], look, 10 * k + i, o.rays // 2) for i, c in enumerate(parts(len(p)))]); E = E + np.concatenate([x[0] for x in r]) / 2; D = D + np.concatenate([x[1] for x in r]) / 2
            if lamps: r = pool.map(direct_part, [(V, T, p[c], N[c], lamps, 50 + 10 * k + i, 2) for i, c in enumerate(parts(len(p)))]); E = E + np.concatenate([x[0] for x in r]) / 2; D = D + np.concatenate([x[1] for x in r]) / 2
        thin = np.flatnonzero(through[d["mat"]] > 0)
        if len(thin):
            p, q = P[0][thin] - N[thin] * 0.008, -N[thin]; r = pool.map(gather_part, [(V, T, B, B2, p[c], q[c], look, 70 + i, o.rays) for i, c in enumerate(parts(len(p)))]); s = pool.map(direct_part, [(V, T, p[c], q[c], lamps + [sun], 80 + i, 4) for i, c in enumerate(parts(len(p)))]); E[thin] += through[d["mat"][thin]][:, None] * (np.concatenate([x[0] for x in r]) + np.concatenate([x[0] for x in s]))
    print(f"{len(N):,} vertices lit at {time.time() - t0:.0f}s", flush=True); finish(o, d, np.column_stack([E, D]).astype(np.float32))


def finish(o, d, v):
    """Fill in the points that lie inside something, smooth the noise between neighbours that face the same way, and store colour and direction."""
    N = d["nor"].astype(float); D = v[:, 3:] - N * (v[:, 3:] * N).sum(1, keepdims=True); v = fill(d, np.column_stack([v[:, :3], D]), ~d["inside"]); T = d["tri"].astype(np.int64)
    p, q = np.concatenate([T[:, 0], T[:, 1], T[:, 2], T[:, 1], T[:, 2], T[:, 0]]), np.concatenate([T[:, 1], T[:, 2], T[:, 0], T[:, 0], T[:, 1], T[:, 2]]); dist = np.linalg.norm(d["pos"][p] - d["pos"][q], axis=1); w = np.clip((N[p] * N[q]).sum(1), 0, 1) ** 8 * np.exp(-dist / 0.12)
    for _ in range(o.smooth): s = 1 + np.bincount(p, w, len(v)); v = np.stack([(v[:, i] + np.bincount(p, w * v[q, i], len(v))) / s for i in range(6)], 1)
    ey = np.maximum(v[:, :3] @ np.array([.2126, .7152, .0722]), 1e-6); d[o.set] = np.maximum(v[:, :3], 0).astype(np.float32); D = v[:, 3:] / ey[:, None] / 2; D /= np.maximum(np.linalg.norm(D, axis=1, keepdims=True), 1); d[o.set + "_dir"] = D.astype(np.float32); np.savez(o.room, **d); print("saved", o.set, "middle", np.median(v[:, :3], 0).round(5), "brightest", np.percentile(v[:, :3], 99.9).round(3))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("what", choices=["ao", "light"]); a("--room", required=True); a("--lights"); a("--look", help="looks/<set>.json"); a("--tex"); a("--set", default="moon"); a("--rays", type=int, default=0); a("--far", type=float, default=2.2); a("--smooth", type=int, default=2); a("--materials"); o = ap.parse_args(); o.rays = o.rays or {"ao": 40, "light": 64}[o.what]; globals()[o.what](o)
