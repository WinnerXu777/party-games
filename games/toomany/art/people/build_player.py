"""A player's figure as one .glb: robe (with its simulated poses as extra shapes), collar, sash, head, hands, shoes, veil and hat, on one skeleton.

    python build_player.py ROBE_CUT.npz POSES_A.npz POSES_B.npz POSES_C.npz VEIL.npz OUT.glb
"""
import json
import sys

import numpy as np
import bpy  # noqa: F401  (brings mathutils)
from mathutils.bvhtree import BVHTree
from scipy.spatial import cKDTree

import moves as M
from faces import CANON, Head, scalp
from glb import Glb, normals
from human import Human, aim, rot
from paint_parts import hand_uv

SIZE = .955                                                                        # the base body is 1.80 m; the eyes of a player are at 1.65 m less the hat's stoop
BONES = {"hips": ("root", None), "spine": ("spine03", "hips"), "chest": ("spine01", "spine"), "neck": ("neck01", "chest"), "head": ("head", "neck")}
for s, S in (("L", ".L"), ("R", ".R")): BONES.update({"arm" + s: ("upperarm01" + S, "chest"), "fore" + s: ("lowerarm01" + S, "arm" + s), "hand" + s: ("wrist" + S, "fore" + s), "thigh" + s: ("upperleg01" + S, "hips"), "shin" + s: ("lowerleg01" + S, "thigh" + s), "foot" + s: ("foot" + S, "shin" + s)})
BONES["drape"] = ("neck01", "chest")                                                # the veil turns with the head but does not nod with it
NAMES = list(BONES); PARENT = [BONES[b][1] for b in NAMES]
POSES = {"raise": M.RAISE, "offer": M.OFFER, "reach": M.REACH, "sit": M.SIT, **{f"walk{i}": M.walk(i / 8) for i in range(8)}}
game = lambda v: np.stack([-v[..., 0], v[..., 2], v[..., 1]], -1)                   # Blender's axes -> the game's: y up, looking north (-z)


def bone_of(H):                                                                    # which of our bones each bone of the base mesh belongs to
    own = {BONES[b][0]: b for b in NAMES if b != "drape"}; out = {}
    for b in H.order: out[b] = own.get(b) or out.get(H.bones[b]["parent"], "hips")
    return out


def quat(R):
    from mathutils import Matrix
    q = Matrix(R.tolist()).to_quaternion(); return [q.x, q.y, q.z, q.w]


class Rig:
    def __init__(self, H, base=M.STAND):
        self.H = H; self.of = bone_of(H); self.G = np.zeros((len(H.v), len(NAMES)), np.float32)
        for i, b in enumerate(H.order): self.G[:, NAMES.index(self.of[b])] += H.W[:, i]
        self.base = H.pose(M.turns(H, base)); self.inv = {b: np.linalg.inv(self.base[BONES[b][0]]) for b in NAMES}
        self.places = np.array([(self.base[BONES[b][0]] @ np.r_[H.head(BONES[b][0]), 1])[:3] for b in NAMES])

    def moved(self, pose): m = self.H.pose(M.turns(self.H, pose)); return {b: m[BONES[b][0]] @ self.inv[b] for b in NAMES}

    def back(self, x, weights, pose):                                              # from a posed place to where it would be in the base pose, and the turn there
        m = self.moved(pose); A = np.einsum("vb,bij->vij", weights, np.stack([m[b] for b in NAMES])); I = np.linalg.inv(A); return np.einsum("vij,vj->vi", I[:, :3, :3], x) + I[:, :3, 3], I[:, :3, :3]

    def table(self):                                                               # every pose as one turn per bone, relative to its parent, in the game's axes
        C = np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0]], float); out = {}
        for n, p in POSES.items():
            m = self.moved(p); g = {b: C @ m[b][:3, :3] @ C.T for b in NAMES}; own = {b: quat(g[BONES[b][1]].T @ g[b] if BONES[b][1] else g[b]) for b in NAMES}; out[n] = {b: [round(k, 4) for k in q] for b, q in own.items() if abs(q[3]) < .99999}
        return out


def quads2tris(F): return np.array([t for q in F for t in ([(q[0], q[1], q[2]), (q[0], q[2], q[3])] if len(q) > 3 and q[3] >= 0 else [tuple(q[:3])])])


class Surface:                                                                     # places on a cloth, named on the uncut, undraped shape and followed through all its poses
    def __init__(self, V, T): self.V = V; self.T = T; self.b = BVHTree.FromPolygons(V.tolist(), T.tolist())
    def find(self, p):
        i = []; w = []
        for q in p:
            c, n, f, d = self.b.find_nearest(q); a, b, e = self.V[self.T[f]]; k = np.linalg.lstsq(np.stack([b - a, e - a], 1), np.array(c) - a, rcond=None)[0]; i.append(self.T[f]); w.append([1 - k.sum(), *k])
        return np.array(i), np.array(w)


def occlusion(v, n, trees, rays=48, far=.35, seed=0):                              # how much of the open air each place sees
    rng = np.random.default_rng(seed); d = rng.normal(size=(rays, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True); out = np.zeros(len(v))
    for i in range(len(v)):
        e = d * np.sign(d @ n[i])[:, None] + n[i] * .6; o = v[i] + n[i] * .006; s = 0
        for r in e:
            r = r / np.linalg.norm(r); h = min((t.ray_cast(o, r, far)[3] or far) for t in trees); s += h / far
        out[i] = s / rays
    return out


def fingers(H, side, curl, thumb=25):                                              # bends the fingers; curl: degrees per joint
    t = {}; S = "." + side; k = [H.head(f"finger{f}-1{S}") for f in range(2, 6)]; palm = np.cross(k[0] - H.head("wrist" + S), k[3] - H.head("wrist" + S)); palm /= np.linalg.norm(palm)
    for f in range(2, 6):
        for j in range(1, 4): b = f"finger{f}-{j}{S}"; d = H.tail(b) - H.head(b); ax = np.cross(d, palm); t[b] = rot(ax, (curl[j - 1] + (f - 2) * 4) * (1 if side == "L" else -1))
    for j in range(1, 4): b = f"finger1-{j}{S}"; d = H.tail(b) - H.head(b); t[b] = rot(np.cross(d, palm), thumb * (.5 if j == 1 else 1) * (1 if side == "L" else -1))
    return t


def limb(g, H, name, faces, x, wg, uvf=None, colr=None, group=None):
    pr = {}; qs = [[pr.setdefault((a, b), len(pr)) for a, b in zip(H.f[i], H.ft[i])] for i in faces]; k = np.array(list(pr)); fs = {}; sm = np.array([fs.setdefault(a, n) for n, a in enumerate(k[:, 0])]); tr = quads2tris([q + [-1] * (4 - len(q)) for q in qs]); v = x[k[:, 0]]; n = normals(v, tr, sm); g.mesh(name, game(v) * SIZE, game(n), tr, wg[k[:, 0]], (uvf or (lambda k: H.vt[k[:, 1]]))(k), None if colr is None else colr[k[:, 0]]); return k


def eyes(g, at, r=.0126, a=14, b=8):                                               # two eyeballs, only their front halves
    v = []; uv = []; tr = []
    for c in at:
        k = len(v); v.append(c + [0, -r - .0022, 0]); uv.append((.5, .5))
        for j in range(1, b):
            t = j / (b - 1) * 1.45
            for i in range(a): p = np.array([np.sin(t) * np.sin(2 * np.pi * i / a), -np.cos(t), np.sin(t) * np.cos(2 * np.pi * i / a)]); v.append(c + p * r - [0, .0022, 0]); uv.append((.5 + p[0] * .5, .5 + p[2] * .5))
        for i in range(a):
            n = (i + 1) % a; tr.append((k, k + 1 + n, k + 1 + i))
            for j in range(b - 2): p, q = k + 1 + j * a, k + 1 + (j + 1) * a; tr += [(p + i, p + n, q + n), (p + i, q + n, q + i)]
    v = np.array(v); n = normals(v, np.array(tr)); s = np.sign((n * [0, -1, 0]).sum()); w = np.zeros((len(v), len(NAMES))); w[:, NAMES.index("head")] = 1; g.mesh("eyes", game(v) * SIZE, game(n * s), np.array(tr) if s > 0 else np.array(tr)[:, ::-1], w, np.array(uv))


def shoes(g, H, Bs, rig, n=13, k=14, low=0.0, sock=.20):
    """Black cloth shoes with white soles, turned round the feet, and white socks up to where the robe hides them. Second colour channel: the white parts."""
    foot = H.W[:, [i for i, b in enumerate(H.order) if "foot" in b or "toe" in b]].sum(1); Bs = Bs - [0, 0, low]
    for s, S in ((1, "L"), (-1, "R")):
        f = Bs[(foot > .3) & (Bs[:, 0] * s > 0) & (Bs[:, 2] < .10)]; ax = f[:, 1]; lo, hi = ax.min() - .008, ax.max() + .006; t = np.linspace(0, 1, n); ys = lo + (hi - lo) * (.5 - .5 * np.cos(np.pi * t)); mid = []; half = []; top = []
        for y in ys: q = f[np.abs(ax - y) < .016]; q = q if len(q) > 3 else f[np.argsort(np.abs(ax - y))[:12]]; mid.append((q[:, 0].min() + q[:, 0].max()) / 2); half.append((q[:, 0].max() - q[:, 0].min()) / 2 + .005); top.append(min(q[:, 2].max() + .007, .098))
        sm = lambda a: np.convolve(np.pad(a, 1, "edge"), [.25, .5, .25], "valid"); mid, half, top = (sm(sm(np.array(a))) for a in (mid, half, top)); end = np.sqrt(np.clip(1 - np.abs(2 * t - 1) ** 5, .0, 1)); v = []; c = []; uv = []
        prof = [(-.55, 0, 1), (-1, .0, 1), (-1.05, .012, 1), (-1.0, .015, 0), (-1.0, .25, 0), (-.86, .62, 0), (-.5, .92, 0), (0, 1, 0), (.5, .92, 0), (.86, .62, 0), (1.0, .25, 0), (1.0, .015, 0), (1.05, .012, 1), (1, 0, 1), (.55, 0, 1)]
        for j in range(n):
            for x, z, w in prof: h = max(top[j] * (.55 + .45 * end[j]), .02); v.append((mid[j] + x * half[j] * max(end[j], .05), ys[j], .001 + (z if z < .02 else .012 + z * (h - .012)))); c.append((.55 if z < .02 else .9, w, .55)); uv.append((x * .05, ys[j]))
        m = len(prof); q = [(j * m + i, j * m + (i + 1) % m, (j + 1) * m + (i + 1) % m, (j + 1) * m + i) for j in range(n - 1) for i in range(m)]; base = len(v); a = Bs[(H.W[:, H.order.index("lowerleg02." + S)] > .6) & (Bs[:, 0] * s > 0)].mean(0); f0 = np.array([mid[8], ys[8], .07])
        for j in range(4):
            for i in range(10): e = 2 * np.pi * i / 10; p = f0 + (a * [1, 1, 0] + [0, 0, .34] - f0) * j / 3 * sock / .34; r = [.036, .040, .046, .055][j]; v.append(p + [r * np.sin(e), r * np.cos(e) * 1.1, 0]); c.append((.8 - .2 * j / 3, 1, .25)); uv.append((i / 10 * .25, p[2]))
        q += [(base + j * 10 + i, base + j * 10 + (i + 1) % 10, base + (j + 1) * 10 + (i + 1) % 10, base + (j + 1) * 10 + i) for j in range(3) for i in range(10)]; v = np.array(v); tr = quads2tris(q); nn = normals(v, tr); o = v - np.array([mid.mean(), 0, .04]); w = np.zeros((len(v), len(NAMES))); w[:, NAMES.index("foot" + S)] = 1; w[base + 10:] = 0; w[base + 10:, NAMES.index("shin" + S)] = 1
        if (nn[:base] * o[:base] * [1, 0, 1]).sum() < 0: tr = tr[:, ::-1]; nn = -nn
        g.mesh("shoe" + S, game(v + [0, 0, low]) * SIZE, game(nn), tr, w, np.array(uv), np.array(c))


def hems(F, n, rounds=10):                                                         # takes the little teeth out of the hems, and the finest crumpling out of the cloth
    e = {}
    for q in F.tolist():
        q = [x for x in q if x >= 0]
        for a, b in zip(q, q[1:] + q[:1]): e[(min(a, b), max(a, b))] = e.get((min(a, b), max(a, b)), 0) + 1
    rim = {}; nb = {}
    for (a, b), k in e.items():
        for x, y in ((a, b), (b, a)):
            nb.setdefault(x, []).append(y)
            if k == 1: rim.setdefault(x, []).append(y)
    i = np.array([x for x, y in rim.items() if len(y) == 2]); r = np.array([rim[x] for x in i]); inner = np.array([x for x in nb if x not in rim]); near = np.array([(nb[x] * 8)[:8] for x in inner])
    def iron(v):
        v = v.astype(float).copy()
        for _ in range(rounds): v[i] = .5 * v[i] + .25 * (v[r[:, 0]] + v[r[:, 1]])
        for _ in range(2): v[inner] = .6 * v[inner] + .4 * v[near].mean(1)
        return v
    return iron


def clothes(g, H, rig, V, F, stand, X, POSES, ends=True):
    """Robe, collars, white under-collar, sash. V, F: the robe as it was cut; stand: draped in the pose of the skeleton; X: draped in the other poses."""
    T = quads2tris(F); iron = hems(F, len(V)); stand = iron(stand); X = {k: iron(v) for k, v in X.items()}; body = H.faces("body"); bv = H.verts("body"); MC = H.pose(M.turns(H, M.CUT)); B0 = H.skin(MC)

    # the robe: weights from the nearest skin, legs left out (the skirt's own shapes carry it), smoothed over the cloth
    d, i = cKDTree(B0[bv]).query(V, k=6); w = 1 / (d + .006) ** 2; w /= w.sum(1, keepdims=True); W = (rig.G[bv][i] * w[..., None]).sum(1); legs = [NAMES.index(x + s) for x in ("thigh", "shin", "foot") for s in "LR"]; W[:, 0] += W[:, legs].sum(1); W[:, legs] = 0
    low = np.clip((1.12 - V[:, 2]) / .12, 0, 1) * (np.abs(V[:, 0]) < .40); arms = [NAMES.index(x + s) for x in ("arm", "fore", "hand") for s in "LR"]; k = W[:, arms].sum(1) * low; W[:, arms] *= (1 - low)[:, None]; W[:, 0] += k
    nb = [[] for _ in V]; [(nb[q[j]].append(q[(j + 1) % 4]), nb[q[(j + 1) % 4]].append(q[j])) for q in F.tolist() if q[3] >= 0 for j in range(4)]
    L = np.array([(sorted(set(n)) + [n[0]] * 9)[:9] if n else [i] * 9 for i, n in enumerate(nb)])
    for _ in range(10): W = .4 * W + .6 * W[L].mean(1)
    W /= W.sum(1, keepdims=True)

    # texture places in metres along the cloth, with a seam down the back and at the armholes
    ang = np.arctan2(V[:, 0], -(V[:, 1] + .015)); cen = V[F[:, :4]].mean(1); sl = np.abs(cen[:, 0]) > np.interp(cen[:, 2], [1.0, 1.15, 1.45, 1.5], [9, .235, .215, 9]); pair = {}; FF = []
    for q, s, m in zip(F.tolist(), sl, cen):
        t = 1 if s and m[0] > 0 else 2 if s else 0; al = ang[q[:4]]; wrap = t == 0 and al.max() - al.min() > np.pi; FF.append([pair.setdefault((x, t, bool(wrap and ang[x] < 0)), len(pair)) for x in q if x >= 0])
    key = np.array([(x, t, u) for x, t, u in pair]); o = key[:, 0].astype(int); uv = np.zeros((len(o), 2))
    for n, (x, t, u) in enumerate(key):
        p = V[x]
        if t == 0: uv[n] = ((ang[x] + 2 * np.pi * u) * .26, p[2])
        else: q = p - [0.19 * (1 if t == 1 else -1), 0, 1.44]; dr = np.array([.79 * (1 if t == 1 else -1), 0, -.613]); uv[n] = (q @ np.cross(dr, [0, 1, 0]) + (.5 if q[1] > 0 else 0), q @ dr)
    cut_at = np.maximum(np.interp(np.abs(np.arctan2(V[:, 0], -(V[:, 1] + .02))), [0, .55, 1.57, 2.4, np.pi], [1.405, 1.505, 1.548, 1.565, 1.568]), 1.470); over = (V[:, 2] > cut_at + .004) & (np.abs(V[:, 0]) < .12); tri = quads2tris([f + [-1] * (4 - len(f)) for f, q in zip(FF, F.tolist()) if not all(over[x] for x in q if x >= 0)])
    first = {}; same = np.array([first.setdefault(x, n) for n, x in enumerate(o)])
    nrm = lambda v: normals(v[o], tri, same); base_n = nrm(stand)
    btris = [q for q in ([H.f[i] for i in body])]; Bs = H.skin(rig.base); tree = [BVHTree.FromPolygons(stand.tolist(), T.tolist()), BVHTree.FromPolygons(Bs.tolist(), btris)]
    ao = occlusion(stand, normals(stand, T), tree)
    # inside the crossed collar the white under-robe shows
    pathL = np.array([(0, .075, 1.57), (.062, .035, 1.568), (.078, -.02, 1.545), (.055, -.095, 1.505), (.0, -.15, 1.405), (-.07, -.16, 1.28), (-.125, -.135, 1.13)]); pathR = pathL * [-1, 1, 1]; pathR = pathR[:5]
    sx = np.interp(V[:, 2], pathL[::-1][:5, 2], pathL[::-1][:5, 0]); inner = ((V[:, 2] > 1.40) & (np.abs(V[:, 0]) < np.abs(sx) + .012) & (V[:, 1] < .0)).astype(float); dirt = np.clip((.34 - stand[:, 2]) / .30, 0, 1) ** 1.6
    col = np.stack([ao, inner, dirt], 1)[o]; shapes = {}
    for n in POSES:
        x, R = rig.back(X[n], W, POSES[n]); nn = np.einsum("vij,vj->vi", R[o], nrm(X[n])); nn /= np.linalg.norm(nn, axis=1, keepdims=True); shapes[n] = (game(x[o] - stand[o]) * SIZE, game(nn - base_n))
    flip = lambda t: np.asarray(t)                                                 # the change of axes is a turn, so the faces keep their direction
    g.mesh("robe", game(stand[o]) * SIZE, game(base_n), flip(tri), W[o], uv, col, shapes)
    print("robe", len(o), "vertices", len(tri), "triangles")

    # bands laid on the cloth: collars, sash
    surf = Surface(V, T); Vn = normals(V, T)
    def band(name, path, width, lift, n=54, m=5, side=1, soft=3):
        p = np.asarray(path, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; t = np.linspace(0, s[-1], n); from scipy.interpolate import PchipInterpolator
        c = PchipInterpolator(s, p)(t); tn = np.gradient(c, axis=0); tn /= np.linalg.norm(tn, axis=1, keepdims=True); i, w = surf.find(c); up = np.einsum("nk,nkj->nj", w, Vn[i]); ac = np.cross(tn, up); ac /= np.linalg.norm(ac, axis=1, keepdims=True); off = np.linspace(-.5, .5, m); P = (c[:, None] + ac[:, None] * (off * width * side)[None, :, None]).reshape(-1, 3); i, w = surf.find(P)
        q = [(a * m + b, a * m + b + 1, (a + 1) * m + b + 1, (a + 1) * m + b) for a in range(n - 1) for b in range(m - 1)]; tr = quads2tris(q); uv = np.stack([np.repeat(t, m), np.tile(off * width, n)], 1); bulge = np.tile(lift * (1 - .75 * (np.abs(off) * 2) ** 6), n)
        def at(v):
            vn = normals(v, T); x = np.einsum("nk,nkj->nj", w, v[i]); y = np.einsum("nk,nkj->nj", w, vn[i]); y /= np.linalg.norm(y, axis=1, keepdims=True); G = x.reshape(n, m, 3).copy()
            for _ in range(soft): G[1:-1] = .5 * G[1:-1] + .25 * (G[2:] + G[:-2])          # the band is stiffer than the cloth under it
            return G.reshape(-1, 3) + y * bulge[:, None]
        x0 = at(stand); w2 = np.einsum("nk,nkj->nj", w, W[i]); n0 = normals(x0, tr); sgn = np.sign((n0 * np.einsum("nk,nkj->nj", w, normals(stand, T)[i])).sum()); n0 = n0 * sgn; sh = {}
        for k in POSES: x, R = rig.back(at(X[k]), w2, POSES[k]); y = np.einsum("vij,vj->vi", R, normals(at(X[k]), tr) * sgn); sh[k] = (game(x - x0) * SIZE, game(y - n0))
        g.mesh(name, game(x0) * SIZE, game(n0), tr if sgn > 0 else tr[:, ::-1], w2, uv, np.stack([np.einsum("nk,nk->n", w, ao[i]) * (1 - .35 * (np.abs(np.tile(off, n)) * 2) ** 4), 0 * bulge, 0 * bulge], 1), sh)
    pathU = np.array([(0, .070, 1.576), (.056, .033, 1.574), (.069, -.02, 1.553), (.043, -.080, 1.520), (.006, -.120, 1.470), (-.020, -.134, 1.432)]); band("under", pathU * [-1, 1, 1], .036, .003, soft=9); band("under2", pathU, .036, .0055, soft=9)
    band("collar", pathR, .050, .005); band("collar2", pathL, .054, .0085)

    # the sash: pulled taut round the waist, one knot, two ends that hang on the skirt
    tor = np.abs(V[:, 0]) < .30
    def waist(v, z0, zs, nA=64):
        s = v[tor & (np.abs(V[:, 2] - 1.08) < .16)]; c = s.mean(0); a = np.arctan2(s[:, 0] - c[0], -(s[:, 1] - c[1])); rr = np.hypot(s[:, 0] - c[0], s[:, 1] - c[1]); out = []
        for z in zs:
            row = []
            for q in np.linspace(-np.pi, np.pi, nA, endpoint=False): e = np.abs((a - q + np.pi) % (2 * np.pi) - np.pi); k = (e < .22) & (np.abs(s[:, 2] - z) < .03); row.append(rr[k].max() if k.any() else np.nan)
            row = np.array(row); bad = np.isnan(row); row[bad] = np.interp(np.flatnonzero(bad), np.flatnonzero(~bad), row[~bad], period=nA) if bad.any() else row[bad]
            for _ in range(4): row = .5 * row + .25 * (np.roll(row, 1) + np.roll(row, -1))
            out.append(row)
        out = np.array(out); A = np.linspace(-np.pi, np.pi, nA, endpoint=False); prof = np.array([.004, .010, .009, .012, .009, .011, .004])[:, None]; R = out.mean(0) * .5 + out * .5 + prof; return np.stack([c[0] + R * np.sin(A), c[1] - R * np.cos(A), np.repeat(np.asarray(zs)[:, None], nA, 1)], -1).reshape(-1, 3)
    zs = np.linspace(1.035, 1.125, 7); nA = 64; q = [(j * nA + i, j * nA + (i + 1) % nA, (j + 1) * nA + (i + 1) % nA, (j + 1) * nA + i) for j in range(6) for i in range(nA)]; tr = quads2tris(q); x0 = waist(stand, 1.08, zs); w2 = np.zeros((len(x0), len(NAMES))); w2[:, 0] = .5; w2[:, 1] = .5; n0 = normals(x0, tr); sh = {}
    for k in POSES: x, R = rig.back(waist(X[k], 1.08, zs), w2, POSES[k]); sh[k] = (game(x - x0) * SIZE, game(np.einsum("vij,vj->vi", R, normals(x, tr)) - n0) * 0)
    g.mesh("sash", game(x0) * SIZE, game(n0), tr, w2, np.stack([np.tile(np.linspace(0, .9, nA), 7), np.repeat(zs, nA)], 1), np.stack([np.repeat([.55, .9, .8, 1, .8, .9, .6], nA), np.zeros(len(x0)), np.zeros(len(x0))], 1), sh)
    for j, (x_, l, tilt) in enumerate(() if not ends else ((-.035, .46, .012), (.006, .39, -.01))):
        band(f"end{j}", [(x_ + .0, -.20, 1.055), (x_ + tilt, -.21, 1.0), (x_ + tilt * 1.5, -.215, .9), (x_ + tilt * 2, -.24, 1.055 - l)], .040, .013 + .005 * j, 26, 4)


# one outline for each friend. (radius, height) from the crown to the rim and back up inside; top: how many of them are the outside
HATS = (("hat", [(.036, 1.962), (.040, 1.950), (.030, 1.940), (.055, 1.928), (.12, 1.888), (.20, 1.838), (.28, 1.792), (.345, 1.762), (.352, 1.757), (.347, 1.752), (.28, 1.779), (.20, 1.824), (.12, 1.872), (.03, 1.905)], 9),                  # a wide bamboo cone
        ("hat1", [(.030, 1.955), (.070, 1.945), (.100, 1.915), (.112, 1.870), (.114, 1.810), (.120, 1.792), (.20, 1.782), (.30, 1.768), (.392, 1.744), (.397, 1.738), (.390, 1.736), (.30, 1.756), (.20, 1.769), (.118, 1.778), (.108, 1.810), (.105, 1.870), (.05, 1.93)], 9),       # a flat brim round a black crown
        ("hat2", [(.05, 1.930), (.12, 1.912), (.19, 1.876), (.245, 1.825), (.280, 1.765), (.298, 1.700), (.304, 1.655), (.298, 1.650), (.288, 1.700), (.270, 1.763), (.235, 1.818), (.18, 1.865), (.11, 1.900), (.03, 1.915)], 7),                       # a deep bell
        ("hat3", [(.010, 2.120), (.028, 2.075), (.060, 2.005), (.105, 1.925), (.155, 1.855), (.215, 1.790), (.275, 1.742), (.280, 1.735), (.272, 1.735), (.21, 1.780), (.15, 1.843), (.10, 1.912), (.05, 1.995)], 7))                                   # a tall point


def hat(g, name, prof, top, seg=48):
    hv = []; hu = []; ho = []; R = max(r for r, _ in prof)
    for j, (r, z) in enumerate([(.0005, prof[0][1] + .004)] + prof):
        for i in range(seg + 1): t = 2 * np.pi * i / seg; w = 1 + .006 * np.sin(3 * t + 1) + .004 * np.sin(7 * t); hv.append((r * w * np.sin(t), -.045 - r * w * np.cos(t), z + .004 * np.sin(2 * t + .5) * r / .35)); hu.append((.5 + r * np.sin(t) / .72 * min(1, .355 / R), (.5 + r * np.cos(t) / .72 * min(1, .355 / R)) * .5 + (.5 if j <= top else 0))); ho.append(1 if j <= top + 1 else max(.1, .4 - .1 * (j - top - 2)))
    n = len(prof); q = [(j * (seg + 1) + i, (j + 1) * (seg + 1) + i, (j + 1) * (seg + 1) + i + 1, j * (seg + 1) + i + 1) for j in range(n) for i in range(seg)]; hv = np.array(hv); w = np.zeros((len(hv), len(NAMES))); w[:, NAMES.index("head")] = 1; tr = quads2tris(q); sm = np.array([k - seg if k % (seg + 1) == seg else k for k in range(len(hv))]); ho = np.array(ho); g.mesh(name, game(hv) * SIZE, game(normals(hv, tr, sm)), tr, w, np.array(hu), np.stack([ho, 0 * ho, 0 * ho], 1))


def straw(g, H, rig, Bs, nu=60, nv=7):
    """A 蓑衣: three tiers of straw over the shoulders, open in front."""
    body = H.verts("body"); tree = cKDTree(Bs[body]); shape = lambda z: (np.interp(z, [.95, 1.2, 1.36, 1.44, 1.50, 1.56], [.385, .355, .305, .240, .140, .074]), np.interp(z, [.95, 1.2, 1.36, 1.44, 1.50, 1.56], [.275, .235, .190, .150, .110, .080])); v = []; uv = []; q = []; ao = []; rng = np.random.default_rng(3)
    for k, (z0, z1, out) in enumerate(((1.40, 1.00, 0), (1.49, 1.20, .016), (1.565, 1.37, .030))):
        base = len(v); wob = rng.uniform(0, 6, 4)
        for j in range(nv):
            t = j / (nv - 1); z = z0 + (z1 - z0) * t; ax, ay = shape(z); gap = np.interp(z, [1.0, 1.35, 1.56], [.92, .50, .16])
            for i in range(nu): u = i / (nu - 1); a = gap + (2 * np.pi - 2 * gap) * u; r = 1 + .035 * t * (np.sin(9 * a + wob[0]) + .6 * np.sin(17 * a + wob[1])); v.append((np.sin(a) * (ax * r + out + .035 * t), -.015 - np.cos(a) * (ay * r + out + .035 * t), z - .02 * t * np.sin(5 * a + wob[2]) + .03 * abs(np.sin(a)) * (z < 1.45) * 0)); uv.append((u, 1 - t)); ao.append(.45 + .55 * min(1, t * 1.6) if k < 2 else 1)
        q += [(base + j * nu + i, base + j * nu + i + 1, base + (j + 1) * nu + i + 1, base + (j + 1) * nu + i) for j in range(nv - 1) for i in range(nu - 1)]
    v = np.array(v); tr = quads2tris(q); d, i = tree.query(v, k=8); w = 1 / (d + .03) ** 2; w /= w.sum(1, keepdims=True); W = (rig.G[body][i] * w[..., None]).sum(1); legs = [NAMES.index(x + s) for x in ("thigh", "shin", "foot", "hand") for s in "LR"]; W[:, NAMES.index("chest")] += W[:, legs].sum(1); W[:, legs] = 0; W = W * .62; W[:, NAMES.index("chest")] += .38; n = normals(v, tr); s = np.sign((n * (v - [0, -.015, 1.3]) * [1, 1, .2]).sum()); ao = np.array(ao); g.mesh("straw", game(v) * SIZE, game(n * s), tr if s > 0 else tr[:, ::-1], W, np.array(uv), np.stack([ao, 0 * ao, 0 * ao], 1))


def main(cut, a, b, c, veil, out):
    H = Human(CANON); rig = Rig(H); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); body = H.faces("body"); r = np.load(cut); X = {k: v.astype(float) for f in (a, b, c) for k, v in np.load(f).items()}; stand = X.pop("stand"); Bs = H.skin(rig.base)
    clothes(g, H, rig, r["v"], r["f"], stand, X, {k: v for k, v in POSES.items() if k in X})

    # head, eyes, hands, shoes
    hand = np.zeros(len(H.v)); [hand.__iadd__(H.W[:, H.order.index(b)]) for b in H.order if any(s in b for s in ("wrist", "finger", "metacarpal"))]; fist = {**M.turns(H, M.STAND), **fingers(H, "R", (72, 92, 58), 44), **fingers(H, "L", (16, 22, 14), 10)}; hv = H.skin(H.pose(fist)); lower = hand + H.W[:, [H.order.index(b + s) for b in ("lowerarm02", "lowerarm01", "upperarm02") for s in (".L", ".R")]].sum(1)
    limb(g, H, "hands", [i for i in body if lower[H.f[i]].min() > .55], hv, rig.G, lambda k: np.clip(hand_uv(H.vt[k[:, 1]]), .004, .996))
    Fm = H.pose(fist); joint = lambda f, j: (Fm[f"finger{f}-{j}.R"] @ np.r_[H.head(f"finger{f}-{j}.R"), 1])[:3]; grip = np.mean([joint(f, j) for f in range(2, 6) for j in (1, 2, 3)], 0); along = np.mean([joint(2, j) - joint(5, j) for j in (1, 2)], 0)            # where a stick goes through the right fist, and which way
    shoes(g, H, Bs, rig)
    hd = Head(CANON); m = rig.base["head"]; hw = rig.G[hd.of]; x = H.skin(rig.base)[hd.of]; tr = quads2tris([q + [-1] * (4 - len(q)) for q in hd.quads]); fs = {}; sm = np.array([fs.setdefault(a, n) for n, a in enumerate(hd.of)]); x = x + normals(x, tr, sm) * (.009 * scalp(hd.P, 0, .030))[:, None]; g.mesh("face", game(x) * SIZE, game(normals(x, tr, sm)), tr, hw, hd.uv)
    eyes(g, [(m @ np.r_[hd.eye * [k, 1, 1], 1])[:3] for k in (1, -1)])

    # hats and veil turn with the head
    for name, prof, top in HATS: hat(g, name, prof, top)
    straw(g, H, rig, Bs)
    z = np.load(veil); x0 = z["stand"].astype(float); tr = quads2tris(z["f"]); n0 = normals(x0, tr); w2 = np.zeros((len(x0), len(NAMES))); k = np.clip((1.72 - x0[:, 2]) / .30, 0, 1); w2[:, NAMES.index("head")] = 1 - k; w2[:, NAMES.index("drape")] = k; nu = int((x0[:, 2] > 1.7515).sum()); a = np.arctan2(x0[:, 0], -(x0[:, 1] + .045)); y = z["blow"].astype(float); nn = int(z["nu"]); uv = np.stack([(np.arange(len(x0)) % nn) / nn * 1.5, (np.arange(len(x0)) // nn) * .0214], 1)
    va = occlusion(x0, n0, [BVHTree.FromPolygons(x0.tolist(), z["f"].tolist())], 32, .06)
    g.mesh("veil", game(x0) * SIZE, game(n0), tr, w2, uv, np.stack([va, 0 * va, 0 * va], 1), {"blow": (game(y - x0) * SIZE, game(normals(y, tr) - n0))})
    g.save(out); json.dump(dict(size=SIZE, grip=(game(grip) * SIZE).round(4).tolist(), along=(game(along) / np.linalg.norm(along)).round(4).tolist(), bones=NAMES, poses=rig.table(), eye=(game((rig.base["eye.L"] @ np.r_[H.head("eye.L"), 1])[:3]) * SIZE).round(4).tolist()), open(out[:-4] + ".json", "w"), separators=(",", ":")); print("written", out)


if __name__ == "__main__": main(*sys.argv[1:])
