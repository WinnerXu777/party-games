"""The figures as a phone draws them, each one .glb and its textures.

    python build.py stand_in ROBE.npz OUTDIR"""
import json
import os
import sys

import numpy as np

import moves as M
from build_player import HATS, NAMES, PARENT, POSES, SIZE, Rig, fingers, game, hat, limb, shoes
from paint_parts import hand_uv
from dress import bake, frame, lighter, openness, tangent, _which
from fast import Place, _fbm
from flesh import Skin, eye, lashes
from glb import Glb
from hair import bands, drawing, fall, scalp_points
from human import Human
from paint import bleed, hexc, over, save, step
from scan import EAST, EYES, Scan, triangles
from tailor import Cloth, normals, piece
from who import PLAYER, STAND_IN
from scipy.spatial import cKDTree

HERE = os.environ.get("WORK", os.path.dirname(os.path.abspath(__file__))); one = lambda n, b: np.eye(len(NAMES), dtype=np.float32)[[NAMES.index(b)]].repeat(n, 0)


def hairline(P): y, z = P[..., 1], P[..., 2]; return z - np.interp(y, [-.02, -.005, .012, .030, .045, .055, .061, .100, .112, .130, .150], [.071, .067, .058, .047, .034, .002, .046, .046, -.020, -.060, -.076])


def robe_weights(uv, part):                                                       # which bones carry which part of the flat pattern; the skirt hangs from the hips
    u = np.abs(uv[:, 0]); s = np.abs(uv[:, 1]); W = np.zeros((len(uv), len(NAMES)), np.float32); k = lambda a, b, x: step(a, b, x); arm = k(.17, .29, u) * k(.36, .24, s - .25 * k(.4, .7, u)); fore = k(.42, .52, u) * arm; hand = 0; low = k(.30, .50, s); hip = k(.42, .56, s); body = 1 - arm
    for p, S in ((0, "L"), (1, "R")): m = part == p; W[m, NAMES.index("arm" + S)] = (arm - fore)[m]; W[m, NAMES.index("fore" + S)] = fore[m]
    W[:, NAMES.index("chest")] = body * (1 - low); W[:, NAMES.index("spine")] = body * (low - np.minimum(hip, low)); W[:, NAMES.index("hips")] = body * np.minimum(hip, low); return W / W.sum(1, keepdims=True)


class Head:
    """A scanned head set on a body: where everything in it sits in the world"""
    def __init__(s, scan, rig, robe=None, scale=1.0):
        H = rig.H; m = rig.base["head"]; mid = (H.head("eye.L") + H.head("eye.R")) / 2; s.scan = scan; s.at = (m @ np.r_[mid, 1])[:3]; s.R = m[:3, :3]; s.k = scale; v = scan.v.copy(); s.x = v @ s.R.T * scale + s.at; P = scan.P
        s.neck = step(-.085, -.150, P[:, 2] - .25 * np.clip(P[:, 1], 0, .1)); s.x = s.x * (1 - s.neck[:, None]) + (v * scale + s.at) * s.neck[:, None]
        if robe is not None:                                                       # the shoulders stay under the cloth
            x, n = robe; t = cKDTree(x); low = np.flatnonzero(P[:, 2] < -.115)
            for _ in range(3): d, j = t.query(s.x[low]); h = ((s.x[low] - x[j]) * n[j]).sum(1) + .007; k = (h > 0) & (d < .035); s.x[low[k]] -= n[j[k]] * h[k][:, None]
        s.w = lambda idx: one(len(idx), "head") * (1 - s.neck[idx])[:, None] + (one(len(idx), "neck") * (1 - step(-.12, -.18, P[idx, 2]))[:, None] + one(len(idx), "chest") * step(-.12, -.18, P[idx, 2])[:, None]) * s.neck[idx][:, None]
        f = triangles(scan.quads("M_Face", "M_BackHead")[0]); s.tris = f; s.n = normals(s.x, f)

    def part(s, g, name, mats, offset, keep, uvf=None, color=None, normal=None, flip=False):
        v, P, uv, q, idx = s.scan.part(*mats, offset=offset); x = s.x[idx]; t = triangles(q); t = t[:, ::-1] if flip else t; out = (P[:, 2] < -.140) & (np.hypot(P[:, 0], P[:, 1] - .075) > .074); t = t[~out[t].all(1)];                       # no bare shoulders: the robe covers them
        n = s.n[idx] if normal is None else normal(idx, t); used = np.unique(t); m = np.full(len(x), -1)
        if keep and keep < len(t): t = lighter(x, n, t, keep, weight=.5); used = np.unique(t)
        m[used] = np.arange(len(used)); uv = uv if uvf is None else uvf(idx, uv); g.mesh(name, game(x[used]) * SIZE, game(n[used]), m[t], s.w(idx)[used], uv[used], None if color is None else color(idx)[used]); return idx, t, uv, n


def collars(g, rig, head, robe, edge, first="L", names=("under", "under2")):              # the white under-robe that shows at the neck: two bands crossing on the chest
    from scipy.interpolate import PchipInterpolator
    from scipy.ndimage import gaussian_filter1d
    H = rig.H; bv = H.verts("body"); bx = H.skin(rig.base); f = np.array([(q[a], q[a + 1], q[a + 2]) if a == 0 else (q[0], q[2], q[3]) for q in (H.f[i] for i in H.faces("body")) for a in (0, 1)]); bn = normals(bx, f); low = np.flatnonzero((bx[:, 2] < head.at[2] - .10) & np.isin(np.arange(len(bx)), bv)); k = np.flatnonzero(head.scan.P[:, 2] < -.10); k = k[np.isin(k, np.unique(head.tris))]; pts = np.concatenate([bx[low], head.x[k]]); nor = np.concatenate([bn[low], head.n[k]]); tree = cKDTree(pts)
    path = np.array([(0, .078, 1.590), (.060, .040, 1.588), (.076, -.015, 1.566), (.052, -.078, 1.540), (.008, -.110, 1.500), (-.030, -.128, 1.452), (-.052, -.136, 1.405)]); m, n = 7, 46
    for name, side, lift in ((names[0], 1 if first == "R" else -1, .0045), (names[1], 1 if first == "L" else -1, .0085)):
        p = path * [side, 1, 1] + [0, 0, head.at[2] - 1.687 - .012]; s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; t = np.linspace(0, s[-1], n); c = PchipInterpolator(s, p)(t); tn = np.gradient(c, axis=0); tn /= np.linalg.norm(tn, axis=1, keepdims=True)
        def lay(q, up): d, j = tree.query(q, k=12); w = 1 / (d + .004) ** 2; w /= w.sum(1, keepdims=True); u = (nor[j] * w[..., None]).sum(1); u /= np.linalg.norm(u, axis=1, keepdims=True); h = ((q[:, None] - pts[j]) * nor[j]).sum(2); h = (h * w).sum(1); return q + u * (up - h)[:, None], u
        c, u = lay(c, lift)
        for _ in range(12): c[1:-1] = .5 * c[1:-1] + .25 * (c[2:] + c[:-2])
        across = np.cross(tn, u); across /= np.linalg.norm(across, axis=1, keepdims=True); across *= np.sign(across[n // 2, 2]) * -1; off = np.array([-.0015, 0, .010, .020, .032, .048, .066]); up = np.array([-.004, 0, .0012, .0010, .0010, .0004, -.002]); G = np.stack([lay(c + across * o, lift + e)[0] for o, e in zip(off, up)], 1)
        for _ in range(6): G[1:-1] = .5 * G[1:-1] + .25 * (G[2:] + G[:-2])
        x = G.reshape(-1, 3); rx, rn = robe; rt = cKDTree(rx)
        for _ in range(4): dd, j = rt.query(x); hh = ((x - rx[j]) * rn[j]).sum(1) + .0045; kk = (hh > 0) & (dd < .04) & (edge[j] > .006); mv = np.zeros_like(x); mv[kk] = -rn[j[kk]] * hh[kk][:, None]; mv = mv.reshape(n, m, 3); mv = gaussian_filter1d(gaussian_filter1d(mv, 1.6, axis=0), .8, axis=1); x += mv.reshape(-1, 3)                       # it stays under the robe
        q = [(a * m + b, a * m + b + 1, (a + 1) * m + b + 1, (a + 1) * m + b) for a in range(n - 1) for b in range(m - 1)]; tr = np.array([r for a in q for r in ((a[0], a[1], a[2]), (a[0], a[2], a[3]))]); nn = normals(x, tr); sg = np.sign((nn * np.repeat(u, m, 0)).sum()); tr = tr if sg > 0 else tr[:, ::-1]; g.mesh(name, game(x) * SIZE, game(nn * sg), tr, one(len(x), "chest"), np.stack([np.repeat(t, m), np.tile(off, n)], 1))


def surface(skin, head, t, uv, n, idx, ao=None, slope=1.5):                       # painted relief and the shape the light mesh has lost, as slopes along the texture
    h, S, m = skin.h, skin.S, skin.m; gy, gx = np.gradient(h); lx = np.linalg.norm(np.gradient(S, axis=1), axis=2); ly = np.linalg.norm(np.gradient(S, axis=0), axis=2); s = np.stack([-gx / np.maximum(lx, 2e-5), gy / np.maximum(ly, 2e-5)], -1); px = np.stack([uv[:, 0] * skin.n - .5, (1 - uv[:, 1]) * skin.n - .5], 1); w = _which(px, t, skin.n); T, B = frame(head.x[idx], uv, t); lo = Place(uv, t, skin.n, n); hi = Place(uv, skin.tris, skin.n, n); k = lo.m & hi.m & (w >= 0); d = tangent(lo.at[0], hi.at[0], T, B, np.maximum(w, 0)); d[~k] = 0; s = np.clip(s, -2, 2) + np.clip(d, -1, 1); s[~m] = 0
    return np.stack([bleed(np.clip(s[..., 0] / slope * .5 + .5, 0, 1).astype(np.float32), m), bleed(np.clip(s[..., 1] / slope * .5 + .5, 0, 1).astype(np.float32), m), bleed(np.clip(skin.r, .05, 1).astype(np.float32), m)], -1)


def calm(d, rounds=60):                                                            # the long front edges hang straight instead of rippling
    u = np.where(d["part"] == 0, d["uv"][:, 0], -d["uv"][:, 0]); s = d["uv"][:, 1]; near = step(.085, .02, u - u.min()) * step(-.44, -.56, s); t = d["tris"]; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0); e = e[(near[e] > 0).any(1)]; x = d["x"].astype(float); c = np.zeros(len(x)); np.add.at(c, e.ravel(), 1); rim = np.abs(u - u.min()) < 1e-6
    er = e[rim[e].all(1)]; cr = np.zeros(len(x)); np.add.at(cr, er.ravel(), 1)
    for _ in range(rounds):
        m = np.zeros_like(x); np.add.at(m, e[:, 0], x[e[:, 1]]); np.add.at(m, e[:, 1], x[e[:, 0]]); m /= np.maximum(c, 1)[:, None]; r = np.zeros_like(x); np.add.at(r, er[:, 0], x[er[:, 1]]); np.add.at(r, er[:, 1], x[er[:, 0]]); m[rim & (cr > 1)] = (r / np.maximum(cr, 1)[:, None])[rim & (cr > 1)]; k = near * .5 * (cr != 1); x += (m - x) * k[:, None]
    d["x"] = x; return d


def scalp(skin, tone="#0b0908", bare=.0):                                         # short roots painted under the locks, thinning out over the hairline
    P = skin.P; e = hairline(P); a = np.arctan2(P[..., 0], P[..., 1] - .067); q = np.stack([a * .09, e * .25, 0 * e], -1).astype(np.float32); st = skin.fbm((.0012, .012, 1), 91, 3, q); lock = skin.fbm((.007, .03, 1), 92, 2, q); k = step(-.007, .009, e + (st - .5) * .020 + (lock - .5) * .010); k = np.clip(k * (.78 + .5 * st), 0, 1) if bare else k; skin.c = over(skin.c, hexc(tone) * (.5 + st)[..., None], k * .96); skin.r = skin.r * (1 - k) + .55 * k; skin.h = skin.h * (1 - .7 * k) + 3e-4 * (st - .5) * k; return skin


def eyes(g, head, gaze=(0, 0), look=.0150):
    s = head.scan
    for name, sl, m in (("eyeL", 0, "M_ScleraLeft"), ("eyeR", 1, "M_ScleraRight")):
        v, P, uv, q, idx = s.part(m); c = s.v[EYES[sl]].mean(0); d = v - c; front = d[:, 1] < -.002; t = triangles(q); t = t[front[t].all(1)]; a = np.array([np.sin(gaze[0]), -1, np.sin(gaze[1])]); a /= np.linalg.norm(a); u = np.stack([d[:, 0] - a[0] * look, d[:, 2] - a[2] * look], 1) / .025 + .5; x = head.x[idx]; n = normals(x, t); s_ = np.sign((n[front] @ (head.R @ [0, -1, 0])).sum()); t = t if s_ > 0 else t[:, ::-1]; n = n * s_; t = lighter(x, n, t, 260); used = np.unique(t); mm = np.full(len(x), -1); mm[used] = np.arange(len(used)); g.mesh(name, game(x[used]) * SIZE, game(n[used]), mm[t], one(len(used), "head"), u[used])


def stand_in(robe, out):
    H = Human(STAND_IN); rig = Rig(H, M.HANG); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); d = calm(dict(np.load(robe))); F = np.load(f"{HERE}/fit.npz"); scan = Scan(F["stand_in"], {"eyeWide": .22, "mouthPress": .25, "browInnerUp": .12}, EAST)
    head = Head(scan, rig); hx = head.x; r = bake(d, 8000, n=2048, others=[(hx, head.tris)], seed=2, mud=.30); x, N, tris = r["high"]; head = Head(scan, rig, (x, N)); wt = robe_weights(r["pattern"], r["part"]); g.mesh("robe", game(r["x"]) * SIZE, game(r["n"]), r["tris"], wt, r["uv"]); print("robe", len(r["tris"]), flush=True)
    save(f"{out}/stand_in_robe_n.webp", r["detail"], quality=92, method=4); save(f"{out}/stand_in_robe_d.webp", r["wear"], quality=88, method=4)
    collars(g, rig, head, (x, N), d["edge"], "R")
    # skin
    sk = Skin(scan, n=2048, seed=1); sk.living(tone="#c4a78f", age=.45, beard=0, brows=.35, blood=.55); sk.opera(1); scalp(sk, bare=1); idx, t, uv, n = head.part(g, "face", ("M_Face",), (0, 0), 6000); save(f"{out}/stand_in_face_c.webp", bleed(np.clip(sk.c, 0, 1), sk.m), True, quality=88, method=4); save(f"{out}/stand_in_face_n.webp", surface(sk, head, t, uv, n, idx), quality=82, method=4)
    bk = Skin(scan, ("M_BackHead",), (1, 0), 1024, 1); bk.living(tone="#c4a78f", age=.45, beard=0, brows=0, blood=.55); scalp(bk, bare=1); idx, t, uv, n = head.part(g, "back", ("M_BackHead",), (1, 0), 1500); save(f"{out}/stand_in_back_c.webp", bleed(np.clip(bk.c, 0, 1), bk.m), True, quality=88, method=4); save(f"{out}/stand_in_back_n.webp", surface(bk, head, t, uv, n, idx), quality=88, method=4); print("skin", flush=True)
    eyes(g, head, (0, .02)); own = lambda idx, t: (lambda n: n * np.sign((n @ (head.R @ [0, -1, 0])).sum()))(normals(head.x[idx], t)); face_n = lambda idx, t: np.tile(head.R @ [0, -.94, .34], (len(idx), 1)); head.part(g, "wet", ("M_LacrimalFluid",), (4, 0), 0, lambda i, u: u * [.5, 1], normal=own); head.part(g, "lash", ("M_EyeLashes",), (6, 0), 520, normal=face_n)
    # hair: a parting a little off the middle, long locks over the shoulders, a few across the wiped half
    rng = np.random.default_rng(7); sv = np.concatenate([scan.quads("M_Face", "M_BackHead")[0]]); T = triangles(sv); back = lambda p: (p - head.at) @ head.R / head.k; solid = (np.concatenate([head.x[np.unique(T)], x]), np.concatenate([head.n[np.unique(T)], N])); parts = []; part_x = .006
    for layer, (count, lift, wide, seg) in enumerate(((140, .0022, .021, 15), (130, .0050, .015, 16), (60, .0080, .008, 16))):
        root, P = scalp_points(head.x, scan.P, T, count, rng, lambda p: hairline(p) - (.004 if layer < 2 else -.001)); side = np.sign(P[:, 0] - part_x + rng.normal(0, .0015, count)); fwd = step(.05, -.01, P[:, 1]); way = np.stack([side * (.9 - .35 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)) * (.12 + .88 * step(.085, .035, P[:, 1])) + rng.normal(0, .10, count) * step(.03, .08, P[:, 1]), .30 - .20 * fwd + rng.normal(0, .10, count), .10 - .9 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)], 1); long = rng.uniform(.52, .74, count) * (1 - .12 * fwd); X, Nh = fall(root + 0, way @ head.R.T, solid, long, rng, lift=lift + rng.uniform(0, .003, count), wave=.030, weight=.42); parts.append(bands(X, Nh, wide * rng.uniform(.75, 1.25, count), seg, 8, rng, .18 if layer < 2 else .5))
        if layer < 2: k = parts[-1][3]; tile = np.floor(k[:, 0] * 8); parts[-1][3][:, 0] = (k[:, 0] * 8 - tile + tile % (4 if layer else 3)) / 8
    n_loose = 8; root, P = scalp_points(head.x, scan.P, T, 400, rng, lambda p: hairline(p)); k = np.flatnonzero((P[:, 1] < .02) & (P[:, 0] < .02) & (P[:, 0] > -.05))[:n_loose]; way = np.stack([rng.uniform(-.55, .15, len(k)), -np.ones(len(k)) * .8, np.full(len(k), .25)], 1); X, Nh = fall(root[k], way @ head.R.T, solid, rng.uniform(.24, .46, len(k)), rng, lift=.0018, wave=.10, weight=.6); b = bands(X, Nh, rng.uniform(.005, .010, len(k)), 16, 8, rng, .5); u = b[3]; tile = np.floor(u[:, 0] * 8); u[:, 0] = (u[:, 0] * 8 - tile + 5 + tile % 3) / 8; parts.append(b)
    V = np.concatenate([p[0] for p in parts]); Nn = np.concatenate([p[1] for p in parts]); uv = np.concatenate([p[3] for p in parts]); off = np.cumsum([0] + [len(p[0]) for p in parts]); tr = np.concatenate([p[4] + o for p, o in zip(parts, off)]); round_n = V - (head.at + head.R @ [0, .067, -.02]); round_n[:, 2] *= .4; round_n /= np.linalg.norm(round_n, axis=1, keepdims=True); Nn = Nn * .6 + round_n * .6; Nn /= np.linalg.norm(Nn, axis=1, keepdims=True); ao = openness(V, Nn, [(V, tr), (head.x, head.tris), (x, tris)], 120, 900, .002); z = np.clip((head.at[2] - .16 - V[:, 2]) / .18, 0, 1); w = one(len(V), "head") * (1 - z)[:, None] + one(len(V), "chest") * z[:, None]; g.mesh("hair", game(V) * SIZE, game(Nn), tr, w, uv, np.stack([ao, z, 0 * z], 1)); print("hair", len(tr), flush=True)
    # how open every place of the head is, with the hair in the way
    soup = [(head.x, head.tris), (x, tris), (V, tr)]; ho = openness(head.x, head.n, soup, 160, 900, .003); json.dump(dict(size=SIZE, robe=r["size"].tolist(), bones=NAMES, poses={}, eye=(game(head.at) * SIZE).round(4).tolist()), open(f"{out}/stand_in.json", "w"))
    for name, mats, offs, n in (("face", ("M_Face",), (0, 0), 512), ("back", ("M_BackHead",), (1, 0), 256)): v, P, uv, q, idx = scan.part(*mats, offset=offs); pl = Place(uv, triangles(q), n, ho[idx]); save(f"{out}/stand_in_{name}_o.webp", bleed(pl.at[0], pl.m), quality=90)
    g.save(f"{out}/stand_in_raw.glb"); print("done")


def ribbon(top, down, long, wide, solid, seed=0, h=.006):                          # an end of the belt: pinched at the knot, falling over the skirt
    q, t, at = piece(dict(a=[(-wide / 2, 0), (wide / 2, 0)], b=[(wide / 2, 0), (wide / 2, -long)], c=[(wide / 2, -long), (-wide / 2, -long + .012)], d=[(-wide / 2, -long + .012), (-wide / 2, 0)]), h, seed); out = np.array([down[0], down[1], 0]) / np.hypot(down[0], down[1]); across = np.cross([0, 0, 1], out); a = q[:, 0] / wide; pin = q[:, 1] > -h * .6; k = np.clip(-q[:, 1] / .05, .45, 1); x = top + across * (q[:, :1] * k[:, None]) + out * (.010 + .008 * np.abs(np.sin(a * 7 + seed)) * (1.45 - k))[:, None] + np.array([0, 0, 1]) * q[:, 1:]; c = Cloth(x, q, t, weight=.30, bend=1.2e-5); c.w[pin] = 0; pts, nor = solid; c.run(1.6, lambda s: (pts, nor), dt=1 / 1800, own=.004, drag=3, thick=.004); return c.x, normals(c.x, t), q, t


def belt(robe, uv, z, wide=.075, turns=2, seed=3):
    """The sash: two turns of folded cloth pulled tight, following the robe under it"""
    k = (np.abs(uv[:, 0]) < .305) & (np.abs(uv[:, 1]) > .16) & (np.abs(robe[:, 2] - z) < .10); s = robe[k]; c = np.array([0, (s[:, 1].min() + s[:, 1].max()) / 2]); a = np.arctan2(s[:, 0], -(s[:, 1] - c[1])); r = np.hypot(s[:, 0], s[:, 1] - c[1]); nA, nB = 288, 40; A = np.linspace(-np.pi, np.pi, nA, endpoint=False); lev = np.linspace(-.5, .5, nB); R = np.zeros((nB, nA))
    for j, l in enumerate(np.linspace(-.5, .5, 7)):
        row = np.array([(lambda m: r[m].max() if m.any() else np.nan)((np.abs((a - q + np.pi) % (2 * np.pi) - np.pi) < .10) & (np.abs(s[:, 2] - z - l * wide) < .014)) for q in A]); bad = np.isnan(row); row[bad] = np.interp(A[bad], A[~bad], row[~bad], period=2 * np.pi)
        for _ in range(40): row = np.maximum(.5 * row + .25 * (np.roll(row, 1) + np.roll(row, -1)), row * .985)
        R[(np.abs(lev - l) < .09)] = row
    R = np.maximum(R.mean(0), R * .55 + R.max(0) * .45); G = np.stack([np.tile(A * .16, (nB, 1)), np.repeat(lev[:, None] * wide, nA, 1), np.zeros((nB, nA))], -1).astype(np.float32); f = lambda s_, k_: _fbm(G.reshape(-1, 3), np.ones(nA * nB, bool), *s_, k_, 4).reshape(nB, nA); wrap = .5 - .5 * np.cos((A + np.pi)); end = np.minimum(1, (np.pi - np.abs(A)) / .5)
    lay = f((.14, .012, 1), seed); fold = np.abs(((lev[:, None] + .5) * 3.4 + .30 * np.sin(A * 1.0 + 1) + (f((.20, .05, 1), seed + 1) - .5) * 1.6) % 1 - .5) * 2; h = .0045 + .0040 * fold ** .6 + .0045 * (lay - .5); h *= (1 - (np.abs(lev) * 2) ** 8)[:, None]; r2 = R + h; tilt = .010 * np.sin(A + .6); x = np.stack([r2 * np.sin(A), c[1] - r2 * np.cos(A), z + lev[:, None] * wide * (1 - .10 * np.cos(A * 3 + 1)) + tilt], -1).reshape(-1, 3)
    tr = np.array([r_ for j in range(nB - 1) for i in range(nA) for r_ in ((j * nA + i, j * nA + (i + 1) % nA, (j + 1) * nA + (i + 1) % nA), (j * nA + i, (j + 1) * nA + (i + 1) % nA, (j + 1) * nA + i))]); n = normals(x, tr); sg = np.sign((n * (x - [0, c[1], z]) * [1, 1, 0]).sum()); front = x[(np.abs(A).argmin()) + nA * (nB // 2)]; return x, n * sg, tr if sg > 0 else tr[:, ::-1], np.stack([np.tile(A * .16, nB), np.repeat(lev * wide, nA)], 1), front


def knot(at, size=(.030, .017, .027), seed=5):                                      # cloth pulled through itself: folds run from the middle to the two ends
    m, n = 40, 28; a, b = np.meshgrid(np.linspace(0, 2 * np.pi, m, endpoint=False), np.linspace(.02, np.pi - .02, n)); d = np.stack([np.sin(b) * np.sin(a), -np.sin(b) * np.cos(a), np.cos(b)], -1); G = np.stack([d[..., 0] * .02 + d[..., 2] * .06, d[..., 2] * .008 - d[..., 0] * .02, d[..., 1] * .02], -1).astype(np.float32); f = _fbm(G.reshape(-1, 3), np.ones(m * n, bool), .012, .010, .02, seed, 3).reshape(n, m); r = .80 + .55 * np.abs(f - .5) * 2 + .22 * np.abs(d[..., 0]) + .12 * np.sin(d[..., 2] * 5 + d[..., 0] * 7); x = (at + d * r[..., None] * size).reshape(-1, 3); tr = np.array([q for j in range(n - 1) for i in range(m) for q in ((j * m + i, (j + 1) * m + i, (j + 1) * m + (i + 1) % m), (j * m + i, (j + 1) * m + (i + 1) % m, j * m + (i + 1) % m))]); nn = normals(x, tr); s = np.sign((nn * (x - at)).sum()); return x, nn * s, tr if s > 0 else tr[:, ::-1], np.stack([a.ravel() * .02, b.ravel() * .02], 1)


def veil(solid, head_at, r=.236, top=1.752, long=.47, gather=1.42, h=.0065, wind=0.0, seed=4):
    """A length of gauze gathered under the brim, its two edges meeting in front"""
    W = 2 * np.pi * r * gather; q, t, at = piece(dict(a=[(0, 0), (W, 0)], b=[(W, 0), (W, -long)], c=[(W, -long), (0, -long)], d=[(0, -long), (0, 0)]), h, seed); rng = np.random.default_rng(seed); ph = rng.uniform(0, 6.28, 6); u = q[:, 0]; a = (u / W) * 2 * np.pi * (1 + .012) - .006 * np.pi * 2; pl = .0170 * np.sin(u / .078 * 2 * np.pi + 1.4 * np.sin(u * 6 + ph[0])) + .003 * np.sin(u / .039 * 2 * np.pi + ph[1]); rr = r + pl * (1 + .5 * np.clip(-q[:, 1] / long, 0, 1)); x = np.stack([rr * np.sin(a), -.045 - rr * np.cos(a), top + q[:, 1]], 1); c = Cloth(x, q, t, weight=.045, bend=2.5e-6, shear=.03, size=1 + .02 * (_fbm(np.c_[q, 0 * u].astype(np.float32), np.ones(len(q), bool), .05, .05, 1, 3, 3) - .5)); c.w[q[:, 1] > -h * .6] = 0; pts, nor = solid; c.run(1.5, lambda s: (pts, nor), dt=1 / 2000, own=.0040, drag=3.0, thick=.006); c.run(.3, lambda s: (pts, nor), dt=1 / 2000, own=.0040, drag=12.0, thick=.006); return c.x, normals(c.x, t), q, t


def friend(robe, out):
    H = Human(PLAYER); rig = Rig(H, M.STAND); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); d = calm(dict(np.load(robe))); F = np.load(f"{HERE}/fit.npz"); scan = Scan(F["player"], {}, EAST); head = Head(scan, rig); poses = [p for p in ("raise", "offer", "reach", *(f"walk{i}" for i in range(8))) if "pose_" + p in d]; r = bake(d, 7000, n=2048, others=[(head.x, head.tris)], poses=["pose_" + p for p in poses if p not in ("walk1", "walk3", "walk5", "walk7")], seed=5, mud=.26); x, N, tris = r["high"]; head = Head(scan, rig, (x, N)); wt = robe_weights(r["pattern"], r["part"]); shapes = {}; keep = r["keep"]
    same = r["same"]; first = {}; low_same = np.array([first.setdefault(same[k], i) for i, k in enumerate(keep)]); from dress import smooth_normals
    for p in poses:                                                                # how the cloth moves apart from what the bones already do
        now, R = rig.back(d["pose_" + p][keep].astype(float), wt, POSES[p]); mv = now - d["base_walk" if p.startswith("walk") else "base"][keep]; s_ = np.zeros_like(mv); c_ = np.zeros(len(mv)); np.add.at(s_, low_same, mv); np.add.at(c_, low_same, 1); mv = (s_ / np.maximum(c_, 1)[:, None])[low_same]; n1 = smooth_normals(r["x"] + mv, r["tris"], low_same); n0 = smooth_normals(r["x"], r["tris"], low_same); shapes[p] = (game(mv) * SIZE, game(n1 - n0))
    g.mesh("robe", game(r["x"]) * SIZE, game(r["n"]), r["tris"], wt, r["uv"], None, shapes); print("robe", len(r["tris"]), flush=True); save(f"{out}/friend_robe_n.webp", r["detail"], quality=92, method=4); save(f"{out}/friend_robe_d.webp", r["wear"], quality=88, method=4); collars(g, rig, head, (x, N), d["edge"], "L"); solid = (x, N)
    # sash, knot, ends
    z = d["ring"][3]; hips = lambda n: (one(n, "hips") + one(n, "spine")) / 2; bx, bn, bt, bu, front = belt(x, d["uv"], z); lt = lighter(bx, bn, bt, 1500, weight=.6); used = np.unique(lt); m = np.full(len(bx), -1); m[used] = np.arange(len(used)); ao = openness(bx, bn, [(bx, bt), (x, tris)], 120, 900, .002); put = lambda name, x_, n_, u_, t_, keep_, w_, ao_: (lambda t2: (lambda us: g.mesh(name, game(x_[us]) * SIZE, game(n_[us]), np.searchsorted(us, t2), w_(len(us)), u_[us], np.stack([ao_[us], 0 * ao_[us], 0 * ao_[us]], 1)))(np.unique(t2)))(lighter(x_, n_, t_, keep_, weight=.6) if keep_ < len(t_) else t_); put("sash", bx, bn, bu, bt, 1500, hips, ao)
    k = front + [-.035, -.006, -.004]; j = np.argmin(np.linalg.norm(bx - k, axis=1)); k = bx[j] + bn[j] * .006; kx, kn, kt, ku = knot(k); put("knot", kx, kn, ku, kt, 420, hips, openness(kx, kn, [(kx, kt), (bx, bt)], 90, 700, .002)); both = (np.concatenate([x, bx]), np.concatenate([N, bn]))
    for i, (dx, l) in enumerate(((-.014, .50), (.012, .41))): ex, en, eu, et = ribbon(k + [dx, -.004, -.010], bn[j], l, .062, both, i + 1); s = np.sign((en @ bn[j]).sum()); ao = np.full(len(ex), .9); put(f"end{i}", ex, en * s, eu, et if s > 0 else et[:, ::-1], 380, lambda n: one(n, "hips"), ao)
    print("sash", flush=True)
    # skin
    sk = Skin(scan, n=2048, seed=9); sk.living(tone="#c99a7b", age=.30, beard=.45, brows=1.0, blood=.9); scalp(sk, bare=1); idx, t, uv, n = head.part(g, "face", ("M_Face",), (0, 0), 4200); half = lambda a: a.reshape(1024, 2, 1024, 2, 3).mean((1, 3)); save(f"{out}/friend_face_c.webp", half(bleed(np.clip(sk.c, 0, 1), sk.m)), True, quality=92, method=4); save(f"{out}/friend_face_n.webp", half(surface(sk, head, t, uv, n, idx)), quality=92, method=4); bk = Skin(scan, ("M_BackHead",), (1, 0), 512, 9); bk.living(tone="#c99a7b", age=.3, beard=0, brows=0); scalp(bk, bare=1); idx, t, uv, n = head.part(g, "back", ("M_BackHead",), (1, 0), 900); save(f"{out}/friend_back_c.webp", bleed(np.clip(bk.c, 0, 1), bk.m), True, quality=88); save(f"{out}/friend_back_n.webp", surface(bk, head, t, uv, n, idx), quality=88); eyes(g, head, (0, -.03)); face_n = lambda idx, t: np.tile(head.R @ [0, -.94, .34], (len(idx), 1)); head.part(g, "lash", ("M_EyeLashes",), (6, 0), 360, normal=face_n); print("skin", flush=True)
    # hands: the right one closed round the lantern's rod
    body = H.faces("body"); hand = np.zeros(len(H.v)); [hand.__iadd__(H.W[:, H.order.index(b)]) for b in H.order if any(s in b for s in ("wrist", "finger", "metacarpal"))]; fist = {**M.turns(H, M.STAND), **fingers(H, "R", (78, 102, 64), 54), **fingers(H, "L", (24, 34, 22), 16)}; Fm = H.pose(fist); hv = H.skin(Fm); lower = hand + H.W[:, [H.order.index(b + s) for b in ("lowerarm02", "lowerarm01") for s in (".L", ".R")]].sum(1); limb(g, H, "hands", [i for i in body if lower[H.f[i]].min() > .55], hv, rig.G, lambda k: np.clip(hand_uv(H.vt[k[:, 1]]), .004, .996)); joint = lambda f, j: (Fm[f"finger{f}-{j}.R"] @ np.r_[H.head(f"finger{f}-{j}.R"), 1])[:3]; grip = np.mean([joint(f, j) for f in range(2, 6) for j in (1, 2, 3)], 0); along = np.mean([joint(2, j) - joint(5, j) for j in (1, 2)], 0); shoes(g, H, H.skin(rig.base), rig)
    hat(g, *HATS[0]); vs = (np.concatenate([x, head.x]), np.concatenate([N, head.n])); vx, vn, vu, vt = veil(vs, head.at); o = np.sign((vn * (vx - [0, -.045, 1.5]) * [1, 1, 0]).sum()); used_n = vn * o; put_t = lighter(vx, used_n, vt, 6500, weight=.8); us = np.unique(put_t); kz = np.clip((1.72 - vx[us, 2]) / .30, 0, 1); w = one(len(us), "head") * (1 - kz)[:, None] + one(len(us), "drape") * kz[:, None]; g.mesh("veil", game(vx[us]) * SIZE, game(used_n[us]), np.searchsorted(us, put_t), w, vu[us]); print("veil", len(put_t), flush=True)
    soup = [(head.x, head.tris), (x, tris)]; ho = openness(head.x, head.n, soup, 160, 900, .003)
    for name, mats, offs, n in (("face", ("M_Face",), (0, 0), 256), ("back", ("M_BackHead",), (1, 0), 128)): v, P, uv, q, idx = scan.part(*mats, offset=offs); pl = Place(uv, triangles(q), n, ho[idx]); save(f"{out}/friend_{name}_o.webp", bleed(pl.at[0], pl.m), quality=90)
    json.dump(dict(size=SIZE, robe=r["size"].tolist(), grip=(game(grip) * SIZE).round(4).tolist(), along=(game(along) / np.linalg.norm(along)).round(4).tolist(), bones=NAMES, poses=rig.table(), eye=(game(head.at) * SIZE).round(4).tolist()), open(f"{out}/friend.json", "w"), separators=(",", ":")); g.save(f"{out}/friend_raw.glb"); print("done")


if __name__ == "__main__": {"stand_in": stand_in, "friend": friend}[sys.argv[1]](*sys.argv[2:4])
