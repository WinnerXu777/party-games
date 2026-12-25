"""The figures as a phone draws them, each one .glb and its textures.

    python build.py stand_in ROBE.npz OUTDIR"""
import json
import os
import sys

import numpy as np

import moves as M
from build_player import NAMES, PARENT, POSES, SIZE, Rig, game
from dress import bake, frame, lighter, openness, tangent, _which
from fast import Place, _fbm
from flesh import Skin, eye, lashes
from glb import Glb
from hair import bands, drawing, fall, scalp_points
from human import Human
from paint import bleed, hexc, over, save, step
from scan import EAST, EYES, Scan, triangles
from tailor import normals
from who import PLAYER, STAND_IN
from scipy.spatial import cKDTree

HERE = os.environ.get("WORK", "/home/user/w"); one = lambda n, b: np.eye(len(NAMES), dtype=np.float32)[[NAMES.index(b)]].repeat(n, 0)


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
        v, P, uv, q, idx = s.scan.part(*mats, offset=offset); x = s.x[idx]; t = triangles(q); t = t[:, ::-1] if flip else t; n = s.n[idx] if normal is None else normal(idx, t); used = np.unique(t); m = np.full(len(x), -1)
        if keep and keep < len(t): t = lighter(x, n, t, keep, weight=.5); used = np.unique(t)
        m[used] = np.arange(len(used)); uv = uv if uvf is None else uvf(idx, uv); g.mesh(name, game(x[used]) * SIZE, game(n[used]), m[t], s.w(idx)[used], uv[used], None if color is None else color(idx)[used]); return idx, t, uv, n


def surface(skin, head, t, uv, n, idx, ao=None, slope=1.5):                       # painted relief and the shape the light mesh has lost, as slopes along the texture
    h, S, m = skin.h, skin.S, skin.m; gy, gx = np.gradient(h); lx = np.linalg.norm(np.gradient(S, axis=1), axis=2); ly = np.linalg.norm(np.gradient(S, axis=0), axis=2); s = np.stack([-gx / np.maximum(lx, 2e-5), gy / np.maximum(ly, 2e-5)], -1); px = np.stack([uv[:, 0] * skin.n - .5, (1 - uv[:, 1]) * skin.n - .5], 1); w = _which(px, t, skin.n); T, B = frame(head.x[idx], uv, t); lo = Place(uv, t, skin.n, n); hi = Place(uv, skin.tris, skin.n, n); k = lo.m & hi.m & (w >= 0); d = tangent(lo.at[0], hi.at[0], T, B, np.maximum(w, 0)); d[~k] = 0; s = np.clip(s, -2, 2) + np.clip(d, -1, 1); s[~m] = 0
    return np.stack([bleed(np.clip(s[..., 0] / slope * .5 + .5, 0, 1).astype(np.float32), m), bleed(np.clip(s[..., 1] / slope * .5 + .5, 0, 1).astype(np.float32), m), bleed(np.clip(skin.r, .05, 1).astype(np.float32), m)], -1)


def scalp(skin, tone="#0b0908", bare=.0):                                         # short roots painted under the locks, thinning out over the hairline
    P = skin.P; e = hairline(P); a = np.arctan2(P[..., 0], P[..., 1] - .067); q = np.stack([a * .09, e * .25, 0 * e], -1).astype(np.float32); st = skin.fbm((.0012, .012, 1), 91, 3, q); lock = skin.fbm((.007, .03, 1), 92, 2, q); k = step(-.004, .013, e + (st - .5) * .022 + (lock - .5) * .012); k = np.clip(k * (.55 + .9 * st), 0, 1) if bare else k; skin.c = over(skin.c, hexc(tone) * (.5 + st)[..., None], k * .96); skin.r = skin.r * (1 - k) + .55 * k; skin.h = skin.h * (1 - .7 * k) + 3e-4 * (st - .5) * k; return skin


def eyes(g, head, gaze=(0, 0), look=.0150):
    s = head.scan
    for name, sl, m in (("eyeL", 0, "M_ScleraLeft"), ("eyeR", 1, "M_ScleraRight")):
        v, P, uv, q, idx = s.part(m); c = s.v[EYES[sl]].mean(0); d = v - c; front = d[:, 1] < -.002; t = triangles(q); t = t[front[t].all(1)]; a = np.array([np.sin(gaze[0]), -1, np.sin(gaze[1])]); a /= np.linalg.norm(a); u = np.stack([d[:, 0] - a[0] * look, d[:, 2] - a[2] * look], 1) / .025 + .5; x = head.x[idx]; n = normals(x, t); s_ = np.sign((n[front] @ (head.R @ [0, -1, 0])).sum()); t = t if s_ > 0 else t[:, ::-1]; n = n * s_; t = lighter(x, n, t, 260); used = np.unique(t); mm = np.full(len(x), -1); mm[used] = np.arange(len(used)); g.mesh(name, game(x[used]) * SIZE, game(n[used]), mm[t], one(len(used), "head"), u[used])


def stand_in(robe, out):
    H = Human(STAND_IN); rig = Rig(H, M.HANG); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); d = dict(np.load(robe)); F = np.load(f"{HERE}/fit.npz"); scan = Scan(F["stand_in"], {"eyeWide": .22, "mouthPress": .25, "browInnerUp": .12}, EAST)
    head = Head(scan, rig); hx = head.x; r = bake(d, 9000, n=2048, others=[(hx, head.tris)], seed=2, mud=.30); x, N, tris = r["high"]; head = Head(scan, rig, (x, N)); wt = robe_weights(r["pattern"], r["part"]); g.mesh("robe", game(r["x"]) * SIZE, game(r["n"]), r["tris"], wt, r["uv"]); print("robe", len(r["tris"]), flush=True)
    save(f"{out}/stand_in_robe_n.webp", r["detail"], quality=92, method=4); save(f"{out}/stand_in_robe_d.webp", r["wear"], quality=88, method=4)
    # skin
    sk = Skin(scan, n=2048, seed=1); sk.living(tone="#c4a78f", age=.45, beard=0, brows=.35, blood=.55); sk.opera(1); scalp(sk, bare=1); idx, t, uv, n = head.part(g, "face", ("M_Face",), (0, 0), 8000); save(f"{out}/stand_in_face_c.webp", bleed(np.clip(sk.c, 0, 1), sk.m), True, quality=93, method=4); save(f"{out}/stand_in_face_n.webp", surface(sk, head, t, uv, n, idx), quality=93, method=4)
    bk = Skin(scan, ("M_BackHead",), (1, 0), 1024, 1); bk.living(tone="#c4a78f", age=.45, beard=0, brows=0, blood=.55); scalp(bk, bare=1); idx, t, uv, n = head.part(g, "back", ("M_BackHead",), (1, 0), 1500); save(f"{out}/stand_in_back_c.webp", bleed(np.clip(bk.c, 0, 1), bk.m), True, quality=88, method=4); save(f"{out}/stand_in_back_n.webp", surface(bk, head, t, uv, n, idx), quality=88, method=4); print("skin", flush=True)
    eyes(g, head, (0, .02)); own = lambda idx, t: (lambda n: n * np.sign((n @ (head.R @ [0, -1, 0])).sum()))(normals(head.x[idx], t)); face_n = lambda idx, t: np.tile(head.R @ [0, -.94, .34], (len(idx), 1)); head.part(g, "wet", ("M_LacrimalFluid",), (4, 0), 0, lambda i, u: u * [.5, 1], normal=own); head.part(g, "lash", ("M_EyeLashes",), (6, 0), 520, normal=face_n)
    # hair: a parting a little off the middle, long locks over the shoulders, a few across the wiped half
    rng = np.random.default_rng(7); sv = np.concatenate([scan.quads("M_Face", "M_BackHead")[0]]); T = triangles(sv); back = lambda p: (p - head.at) @ head.R / head.k; solid = (np.concatenate([head.x[np.unique(T)], x]), np.concatenate([head.n[np.unique(T)], N])); parts = []; part_x = .006
    for layer, (count, lift, wide, seg) in enumerate(((150, .0035, .021, 14), (130, .0085, .017, 14), (46, .0125, .009, 13))):
        root, P = scalp_points(head.x, scan.P, T, count, rng, lambda p: hairline(p) - (.004 if layer < 2 else -.001)); side = np.sign(P[:, 0] - part_x + rng.normal(0, .0015, count)); fwd = step(.05, -.01, P[:, 1]); way = np.stack([side * (.9 - .35 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)), .30 - .20 * fwd + rng.normal(0, .10, count), .10 - .9 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)], 1); long = rng.uniform(.52, .74, count) * (1 - .12 * fwd); X, Nh = fall(root + 0, way @ head.R.T, solid, long, rng, lift=lift + rng.uniform(0, .004, count), wave=.018, weight=.42); parts.append(bands(X, Nh, wide * rng.uniform(.75, 1.25, count), seg, 8, rng, .18 if layer < 2 else .5))
        if layer < 2: k = parts[-1][3]; tile = np.floor(k[:, 0] * 8); parts[-1][3][:, 0] = (k[:, 0] * 8 - tile + tile % (4 if layer else 3)) / 8
    n_loose = 16; root, P = scalp_points(head.x, scan.P, T, 400, rng, lambda p: hairline(p)); k = np.flatnonzero((P[:, 1] < .02) & (P[:, 0] < .02) & (P[:, 0] > -.05))[:n_loose]; way = np.stack([rng.uniform(-.55, .15, len(k)), -np.ones(len(k)) * .8, np.full(len(k), .25)], 1); X, Nh = fall(root[k], way @ head.R.T, solid, rng.uniform(.24, .46, len(k)), rng, lift=.004, wave=.03, weight=.7); b = bands(X, Nh, rng.uniform(.004, .008, len(k)), 13, 8, rng, .5); u = b[3]; tile = np.floor(u[:, 0] * 8); u[:, 0] = (u[:, 0] * 8 - tile + 5 + tile % 3) / 8; parts.append(b)
    V = np.concatenate([p[0] for p in parts]); Nn = np.concatenate([p[1] for p in parts]); uv = np.concatenate([p[3] for p in parts]); off = np.cumsum([0] + [len(p[0]) for p in parts]); tr = np.concatenate([p[4] + o for p, o in zip(parts, off)]); round_n = V - (head.at + head.R @ [0, .067, -.02]); round_n[:, 2] *= .4; round_n /= np.linalg.norm(round_n, axis=1, keepdims=True); Nn = Nn * .6 + round_n * .6; Nn /= np.linalg.norm(Nn, axis=1, keepdims=True); ao = openness(V, Nn, [(V, tr), (head.x, head.tris), (x, tris)], 120, 900, .002); z = np.clip((head.at[2] - .16 - V[:, 2]) / .18, 0, 1); w = one(len(V), "head") * (1 - z)[:, None] + one(len(V), "chest") * z[:, None]; g.mesh("hair", game(V) * SIZE, game(Nn), tr, w, uv, np.stack([ao, z, 0 * z], 1)); print("hair", len(tr), flush=True)
    # how open every place of the head is, with the hair in the way
    soup = [(head.x, head.tris), (x, tris), (V, tr)]; ho = openness(head.x, head.n, soup, 160, 900, .003); json.dump(dict(size=SIZE, robe=r["size"].tolist(), bones=NAMES, poses={}, eye=(game(head.at) * SIZE).round(4).tolist()), open(f"{out}/stand_in.json", "w"))
    for name, mats, offs, n in (("face", ("M_Face",), (0, 0), 512), ("back", ("M_BackHead",), (1, 0), 256)): v, P, uv, q, idx = scan.part(*mats, offset=offs); pl = Place(uv, triangles(q), n, ho[idx]); save(f"{out}/stand_in_{name}_o.webp", bleed(pl.at[0], pl.m), quality=90)
    g.save(f"{out}/stand_in_raw.glb"); print("done")


if __name__ == "__main__": {"stand_in": stand_in}[sys.argv[1]](*sys.argv[2:4])
