"""Step 4: what robe, quilt and head become in the room: seams closed, everything away that nobody can see, the sash tied, the quilt made thick. Writes figure.npz, which things.py puts into the bed.

    python finish.py --out DIR            # needs robe.npz, head.npz, quilt.npz and thrown.npz in DIR; writes figure.npz beside this file

Lengths in metres. x towards the head of the bed, y towards the wall, z up from the mattress."""
import argparse, os, sys
import numpy as np
from scipy.ndimage import binary_closing, binary_fill_holes, gaussian_filter, gaussian_filter1d, map_coordinates, maximum_filter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import ConvexHull, cKDTree
from embreex.mesh_construction import TriangleMesh
from embreex.rtcore_scene import EmbreeScene
from skimage.measure import marching_cubes
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import body as B                                                                 # noqa: E402
from head import tris                                                            # noqa: E402

BREATH = dict(at=(-0.60, -0.10, 0.0), axis=(0.957, 0.290, 0.0), turn=-0.026)      # he breathes by turning a little about a line under him, from his feet to his front: the feet lie still, the shoulder rises a centimetre
UP, DOWN, SOFT = 0.019, 0.009, 0.030                                              # the quilt: how thick above and below the middle of the cloth, and how far in from its edge it is thinner
FINE = 1e-4                                                                       # whole numbers in the file are tenths of a millimetre
BAND = 0.17                                                                       # its white lining, turned over at the head end
BED = np.array([[-1.0, -.56, 0], [1.0, -.56, 0], [1.0, .56, 0], [-1.0, .56, 0]]), np.array([[0, 1, 2], [0, 2, 3]])


def scene(*meshes):
    s = EmbreeScene(); TriangleMesh(s, np.concatenate([v[t] for v, t in meshes]).astype(np.float32)); return s

def breathe(p, k=1.0):
    a, w = np.array(BREATH["at"]), np.array(BREATH["axis"]); w = w / np.linalg.norm(w); t = BREATH["turn"] * k; q = p - a; return a + q * np.cos(t) + np.cross(w, q) * np.sin(t) + w * (q @ w)[:, None] * (1 - np.cos(t))

def seen(v, t, block, rays=72, far=1.5, least=1, ring=2):
    """Which triangles somebody beside the bed could see from anywhere, and those next to them. least: from how many of the 72 sides."""
    s = scene(*block); i = np.arange(rays) + .5; z = 1 - i / rays * 1.12; a = i * 2.39996; r = np.sqrt(np.clip(1 - z * z, 0, 1)); D = np.stack([r * np.cos(a), r * np.sin(a), z], 1).astype(np.float32); c = v[t].mean(1); n = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; ok = np.zeros(len(t), int)
    for d in D: o = c + n * (np.sign(n @ d)[:, None] * 6e-4); ok += s.run(o.astype(np.float32), np.tile(d, (len(o), 1)), np.full(len(o), far, np.float32), query="OCCLUDED") < 0
    ok = ok >= least
    for _ in range(ring): m = np.zeros(len(v), bool); m[t[ok]] = True; ok = m[t].any(1)
    return ok

def whole(v, t, ok, least):
    """Without the scraps: pieces of fewer than `least` triangles."""
    l = np.unique(np.round(v * 1e4).astype(np.int64), axis=0, return_inverse=True)[1].ravel()[t]; n = l.max() + 1; k = l[ok]; lab = connected_components(coo_matrix((np.ones(len(k) * 2), (k[:, :2].T.ravel(), k[:, 1:].T.ravel())), shape=(n, n)), directed=False)[1]; m = np.bincount(lab[k[:, 0]], minlength=n); return ok & (m[lab[l[:, 0]]] >= least)

def pick(v, t, keep, *more):
    u, q = np.unique(t[keep], return_inverse=True); return (v[u], q.reshape(-1, t.shape[1]), *(a[u] for a in more))

def steep(H, k, n=60):
    """The lowest landscape over H (upside down: call with -H) that nowhere rises more than k from one cell to the next."""
    for _ in range(n): D = np.pad(H, 1, mode="edge"); H = np.maximum(H, np.max([D[:-2, 1:-1], D[2:, 1:-1], D[1:-1, :-2], D[1:-1, 2:]], 0) - k)
    return H


def robe(R):
    """One skin instead of two halves with a seam between them; its outside looks out. Returns points, triangles, flat places and the number of each point across the seams."""
    n = len(R["x"]); p = R["pairs"]; lab = connected_components(coo_matrix((np.ones(len(p)), (p[:, 0], p[:, 1])), shape=(n, n)), directed=False)[1]; c = np.bincount(lab); x = np.stack([np.bincount(lab, R["x"][:, k]) / c for k in range(3)], 1)[lab]; t = R["tris"].astype(np.int64)
    near = cKDTree(R["body"]).query(x)[1]; bn = B.normals(R["body"], R["body_t"])[near]
    for q in (0, 1): m = R["part"][t[:, 0]] == q; f = np.cross(x[t[m, 1]] - x[t[m, 0]], x[t[m, 2]] - x[t[m, 0]]); t[m] = t[m] if (f * bn[t[m, 0]]).sum() > 0 else t[m][:, ::-1]
    return x, t, R["uv"] / 0.42, lab

def piping(R, x, t, lab, ok):
    """The dark band along the neck and down the upper front, where it can be seen."""
    T = lab[t]; e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); s = np.sort(e, 1); _, inv, c = np.unique(s, axis=0, return_inverse=True, return_counts=True); e = e[c[inv.ravel()] == 1]; first = np.full(lab.max() + 1, -1); first[lab[::-1]] = np.arange(len(lab))[::-1]; to = dict(e.tolist()); front = np.zeros(lab.max() + 1, bool); front[lab[(R["edge"] < .002) & ((R["part"] == 0) | (R["collar"] < .002))]] = True; see = np.zeros(lab.max() + 1, bool); see[lab[t[ok]]] = True; want = front & see
    a = next(k for k in to if not want[k]); ring = [a]
    while to[ring[-1]] != a: ring.append(to[ring[-1]])
    runs, now = [], []
    for k in ring + ring[:1]:
        if want[k]: now.append(k)
        else: runs.append(now); now = []
    out = []
    for r in runs:
        if len(r) < 6: continue
        p = gaussian_filter1d(x[first[r]], 1.2, axis=0, mode="nearest"); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; m = max(4, int(l[-1] / .020)); out.append(np.stack([np.interp(np.linspace(0, l[-1], m), l, p[:, i]) for i in range(3)], 1))
    return out

def sash(m, bones, R, x, t):
    """A band of black cloth pulled tight round the waist: it goes straight from fold to fold. Its knot sits in front, towards the wall, with two short ends."""
    A = bones["spine04"]; w = m.head("spine04")[2] - .01; trunk = (np.abs(R["uv"][t]).max(1) < [ROBE_CHEST + .02, 1.0]).all(1); k = trunk & (np.abs(((x[t].mean(1) - A[:3, 3]) @ A[:3, :3])[:, 2] - w) < .03); p = (x[np.unique(t[k])] - A[:3, 3]) @ A[:3, :3]; p = p[np.abs(p[:, 2] - w) < .016]; h = p[ConvexHull(p[:, :2]).vertices][:, :2]; h = np.vstack([h, h[:1]]); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(h, axis=0), axis=1))]; n = 56; s = np.arange(n) * l[-1] / n; q = np.stack([np.interp(s, l, h[:, i]) for i in (0, 1)], 1); q = np.stack([gaussian_filter1d(q[:, i], 1.0, mode="wrap") for i in (0, 1)], 1); d = np.roll(q, -1, 0) - np.roll(q, 1, 0); o = np.stack([d[:, 1], -d[:, 0]], 1); o /= np.linalg.norm(o, axis=1, keepdims=True); o *= np.sign(((q - q.mean(0)) * o).sum()); a = s * 2 * np.pi / l[-1]
    prof = np.array([[-.019, .0005], [-.018, .0040], [-.009, .0058], [.000, .0046], [.009, .0060], [.018, .0040], [.019, .0005]]); wave = .0035 * np.sin(a * 3 + 1) + .002 * np.sin(a * 7); v = np.stack([np.concatenate([q + o * (f + .0007 * np.sin(a * 11 + i)[:, None]), (w + z * (1 + .10 * np.sin(a * 5 + i)) + wave)[:, None]], 1) for i, (z, f) in enumerate(prof)], 0); i, j = np.meshgrid(np.arange(len(prof) - 1), np.arange(n), indexing="ij"); j2 = (j + 1) % n; f = np.stack([i * n + j, i * n + j2, (i + 1) * n + j2, (i + 1) * n + j], -1).reshape(-1, 4); put = lambda c: c @ A[:3, :3].T + A[:3, 3]; W = put(v.reshape(-1, 3)); W[:, 2] = np.maximum(W[:, 2], .003)
    g = W[f[:, 1]] - W[f[:, 0]], W[f[:, 3]] - W[f[:, 0]]; f = f if (np.cross(*g) * (W[f[:, 0]] - W.mean(0))).sum() > 0 else f[:, ::-1]; top = np.argmax(W[3 * n:4 * n] @ np.array([0, .75, .66])); K = W[3 * n + top]; N = (o[top] @ A[:3, :2].T); N /= np.linalg.norm(N); return W, f, K, N

def tail(K, N, solid, start, long, lean):
    """An end of the sash: it lies on the robe and hangs down from it to the mattress."""
    s = scene(solid, BED); p = [K + N * .006]; d = np.asarray(start, float); d /= np.linalg.norm(d)
    for _ in range(int(long / .012)):
        q = p[-1] + d * .012; o = q + N * .05; h = s.run(o[None].astype(np.float32), -N[None].astype(np.float32), output=1); r = h["tfar"][0] if h["primID"][0] >= 0 else 9.; q = o - N * (r - .004) if r < .055 else q + [0, 0, -.004]; q[2] = max(q[2], .004); p.append(q); d = d * .8 + (q - p[-2]) / .012 * .2 + np.array([lean, 0, -.10]); d /= np.linalg.norm(d)
    p = gaussian_filter1d(np.array(p), 1.5, axis=0, mode="nearest"); return p


def socks(v, q, g=.004):
    """Cloth socks: they do not follow the toes. Each foot is filled up as if with plaster, its hollows closed, and its smooth outside taken, with a few creases where it bends."""
    u, q = np.unique(q, return_inverse=True); q = q.reshape(-1, 4); v = v[u]; a, b = (c.ravel()[:, None, None] for c in np.meshgrid(*[np.linspace(0, 1, 6)] * 2)); lab = connected_components(coo_matrix((np.ones(q.size), (np.repeat(q[:, 0], 4), q.ravel())), shape=(len(v),) * 2), directed=False)[1]; V, T, n = [], [], 0; ball = np.linalg.norm(np.indices((9, 9, 9)) - 4, axis=0) < 4.2
    for k in np.flatnonzero(np.bincount(lab) > 500):
        r = v[q[lab[q[:, 0]] == k]]; p = ((r[None, :, 0] * (1 - a) + r[None, :, 1] * a) * (1 - b) + (r[None, :, 3] * (1 - a) + r[None, :, 2] * a) * b).reshape(-1, 3); lo = p.min(0) - .040; shape = tuple(np.ceil((p.max(0) + .040 - lo) / g).astype(int)); at = np.stack(np.meshgrid(*[np.arange(m) for m in shape], indexing="ij"), -1) * g + lo; near = (cKDTree(p).query(at.reshape(-1, 3), distance_upper_bound=.0052)[0] < .0052).reshape(shape)
        for a in range(3): near |= np.moveaxis(np.array([binary_fill_holes(c) for c in np.moveaxis(near, a, 0)]), 0, a)
        x, t, _, _ = marching_cubes(gaussian_filter(binary_closing(near, ball).astype(float), 1.6), .5); x = x * g + lo; w = np.linalg.eigh(np.cov((p - p.mean(0)).T))[1][:, 2]; h = (x - p.mean(0)) @ w; m = B.normals(x, t); m *= np.sign((m * (x - p.mean(0))).sum()); x = x + m * (-.0045 + .0008 * np.sin(h * 210 + 2.5 * np.sin(x[:, 1] * 60) + 2 * np.sin(x[:, 2] * 70)) * np.exp(-((h - .030) / .035) ** 2))[:, None]; x[:, 2] = np.maximum(x[:, 2], .002); V.append(x); T.append(t + n); n += len(x)
    return np.concatenate(V), np.concatenate(T).astype(np.int64)


def quilt(Q, solid, high=UP, low_=DOWN):
    """Thick and soft at the edges, nowhere through him, not even when he breathes in."""
    P = gaussian_filter(Q["x"], (.8, .8, 0), mode="nearest"); a, b = P.shape[:2]; at = np.meshgrid(np.linspace(0, a - 1, 2 * a - 1), np.linspace(0, b - 1, 2 * b - 1), indexing="ij"); P = np.stack([map_coordinates(P[..., k], at, order=3, mode="nearest") for k in range(3)], -1); uv = np.stack([map_coordinates(Q["uv"][..., k], at, order=1) for k in (0, 1)], -1); norm = lambda P: (lambda n: n / np.linalg.norm(n, axis=2, keepdims=True))(np.cross(np.gradient(P, axis=0), np.gradient(P, axis=1))); e = np.minimum(np.minimum(uv[..., 0] - uv[0, 0, 0], uv[-1, 0, 0] - uv[..., 0]), np.minimum(uv[..., 1] - uv[0, 0, 1], uv[0, -1, 1] - uv[..., 1])); prof = np.sqrt(np.clip(1 - (1 - np.clip(e / SOFT, 0, 1)) ** 2, 0, 1)); v, t = solid; g = .008; o = np.array([-1.2, -.8]); H = np.zeros((290, 200)); w = np.random.default_rng(1).dirichlet((1, 1, 1), 8)
    for k in (0, .5, 1): c = np.concatenate([(breathe(v, k)[t] * q[:, None]).sum(1) for q in w]); np.maximum.at(H, tuple(((c[:, :2] - o) / g).astype(int).T), c[:, 2])                                       # as high as he ever is
    for _ in range(4):
        N = norm(P); n = np.abs(N[..., 2]); need = np.clip(map_coordinates(H, np.moveaxis((P[..., :2] - o) / g - .5, 2, 0), order=1) + .0025 + np.where(N[..., 2] > 0, low_, high) * prof / np.maximum(n, .4) - P[..., 2], 0, .02) * np.clip((n - .35) / .3, 0, 1); P[..., 2] += gaussian_filter(maximum_filter(need, 5), 1.8); print(f"quilt lifted {need.max() * 1000:.1f} mm, {need.mean() * 1000:.1f} on the whole")
    N = norm(P); fine = .0010 * np.sin(uv[..., 0] * 61 + 3 * np.sin(uv[..., 1] * 13)) * np.sin(uv[..., 1] * 53 + 2 * np.sin(uv[..., 0] * 17)); top = P + N * ((high + fine) * prof)[..., None]; low = P - N * (low_ * prof)[..., None]; low[..., 2] = np.maximum(low[..., 2], .0115); top[..., 2] = np.maximum(top[..., 2], .0125)
    a, b = e.shape; i, j = np.meshgrid(np.arange(a - 1), np.arange(b - 1), indexing="ij"); f = np.stack([i * b + j, (i + 1) * b + j, (i + 1) * b + j + 1, i * b + j + 1], -1).reshape(-1, 4); f = f if (np.cross(P[1, 0] - P[0, 0], P[0, 1] - P[0, 0]) * N[0, 0]).sum() > 0 else f[:, ::-1]; V = np.concatenate([top.reshape(-1, 3), low.reshape(-1, 3)]); F = np.concatenate([f, f[:, ::-1] + a * b]); C = np.tile(np.stack([uv[..., 1], 0 * uv[..., 1], uv[..., 0]], -1).reshape(-1, 3), (2, 1)); T = np.concatenate([F[:, :3], F[:, [0, 2, 3]]]); s = seen(V, T, [solid, BED, (V, T)]).reshape(2, -1).any(0)
    white = np.tile((uv[i, j, 0] + uv[i + 1, j, 0]).ravel() / 2 > uv[-1, 0, 0] - BAND, 2); white[len(f):] = True                                              # below it is all lining
    row = int(np.searchsorted(uv[:, 0, 0], uv[-1, 0, 0] - BAND + .012)); line = P[row] + N[row] * ((high + fine[row]) * prof[row])[:, None]; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1))]; st = []
    for q in np.arange(.03, l[-1] - .03, .046): st.append(np.stack([np.stack([np.interp(q + k, l, (line + N[row] * z)[:, i]) for i in range(3)]) for k, z in ((0, -.002), (.004, .0012), (.013, .0016), (.022, .0012), (.026, -.002))]))
    return V, F[s], C, white[s], np.array(st)


ROBE_CHEST = 0.300

def main(out):
    R, S, Q = (dict(np.load(f"{out}/{n}.npz")) for n in ("robe", "head", "quilt")); m = B.Man(); bones = m.pose(B.turns(m, B.SLEEP), B.lie(m)); G = {}; x, t, uv, lab = robe(R); skin = S["skin.v"], tris(S["skin.q"]); feet = socks(S["socks.v"], S["socks.q"]); rn = B.normals(x, t); d, j = cKDTree(x).query(feet[0]); o = ((feet[0] - x[j]) * rn[j]).sum(1) + .004; k = (o > 0) & (o < .02) & (d < .025); feet[0][k] -= (o[:, None] * rn[j])[k]; legs = S["trousers.v"], tris(S["trousers.q"])
    n0, n1 = len(x), len(x) + len(legs[0]); body = np.concatenate([x, legs[0], feet[0]]), np.concatenate([t[seen(x, t, [(x, t), skin, BED])], legs[1] + n0, feet[1] + n1]); over = []
    for n, q, k in (("quilt", Q, (UP, DOWN)), ("thrown", dict(np.load(f"{out}/thrown.npz")), (.014, .007))): V, F, C, white, st = quilt(q, body, *k); G.update({n + ".v": V, n + ".q": F, n + ".pc": C, n + ".white": white, n + ".stitch": st}); G[n + ".v"], G[n + ".q"], G[n + ".pc"] = pick(V, F, np.ones(len(F), bool), C); over.append((V, tris(F))); print(n, len(F), "faces")
    t0 = t; see = lambda v, t, **k: seen(v, t, [(x, t0), legs, feet, skin, BED, over[0]], **k) | seen(v, t, [(x, t0), legs, feet, skin, BED, over[1]], **k)                                    # the quilt lies on him one way or the other
    ok = whole(x, t, see(x, t), 700); print(f"robe {len(t)} triangles, {ok.sum()} can be seen"); G["robe.v"], G["robe.t"], G["robe.uv"] = pick(x, t, ok, uv); [G.__setitem__(f"piping.{i}", p) for i, p in enumerate(piping(R, x, t, lab, ok))]
    W, f, K, N = sash(m, bones, R, x, t); G.update({"sash.v": W, "sash.q": f, "knot": np.stack([K, N])}); [G.__setitem__(f"tail.{i}", tail(K, N, (x, t), s, l, k)) for i, (s, l, k) in enumerate((((-.6, .5, -.6), .20, -.03), ((-.1, .6, -.7), .15, .04)))]
    s = see(*legs).reshape(2, -1).any(0); G["trousers.v"], G["trousers.q"] = pick(legs[0], S["trousers.q"], s); print("trousers", len(s), s.sum()); s = whole(*feet, see(*feet, least=3, ring=1), 400); G["socks.v"], G["socks.t"] = pick(*feet, s); print("socks", len(s), s.sum())
    g = .008; o = np.array([.60, -.36]); H = np.full((56, 90), 9.); c = np.concatenate([(skin[0][skin[1]] * w).sum(1) for w in np.random.default_rng(1).dirichlet((1, 1, 1), 12)[:, :, None]]); i = ((c[:, :2] - o) / g).astype(int); np.minimum.at(H, tuple(i.T), c[:, 2]); G.update({"under": -steep(-H, .9 * g), "under.at": np.r_[o, g]})      # how deep his head lies in the pillow
    s = seen(skin[0], skin[1], [skin, (x, t), (S["linen.v"], tris(S["linen.q"])), BED]).reshape(2, -1).any(0); print("skin", len(s), s.sum()); G["skin.v"], G["skin.q"], G["skin.uv"] = pick(S["skin.v"], S["skin.q"], s, S["skin.uv"]); [G.__setitem__(k, S[k]) for k in S if k.split(".")[0] in ("ears", "linen", "hem", "stitch", "cap", "braid", "tie", "locks", "collar", "ties") and not k.endswith(".n")]
    small = lambda k, a: np.round(a / FINE).astype(np.int16) if k.endswith((".v", ".uv")) and np.abs(a).max() < 32000 * FINE else a.astype(np.float32) if a.dtype.kind == "f" else a.astype(np.uint16) if a.dtype.kind in "iu" and a.max() < 65536 else a; G = {k: small(k, np.asarray(a)) for k, a in G.items()}; np.savez_compressed(f"{HERE}/figure.npz", **G, breath=np.array([*BREATH["at"], *BREATH["axis"], BREATH["turn"]])); print(f"figure.npz {os.path.getsize(HERE + '/figure.npz') / 1e6:.2f} MB")


if __name__ == "__main__": ap = argparse.ArgumentParser(); ap.add_argument("--out", required=True); main(ap.parse_args().out)
