"""Turns a simulated person (person.py) into what the page draws: every point in every second moment of the walk, shade, the painted pattern, hats, hair, shoes and buttons.

    RB=/path/to/microsoft-rocketbox python finish.py NAME OUT SITE

SITE/people/NAME.json + .bin (points as 16 bit numbers, one row of a texture for each moment) and the pictures.
"""
import glob, json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import bpy                                                                          # first, it brings mathutils
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from scipy.spatial import ConvexHull, cKDTree
from scipy.interpolate import RegularGridInterpolator
from scipy.ndimage import gaussian_filter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from person import PEOPLE, foot

RB = os.environ.get("RB", "RB") + "/Assets/Avatars/"
WEAR = {                                                                           # what is put on: hat, plait, bare or stockinged legs, how the jacket closes, how worn the cloth is
    "porter": dict(hat="straw", tail=1, plait=.42, legs="bare", close="middle", worn=.9, patch=2, seed=3),
    "clerk": dict(hat="cap", plait=.55, legs="sock", close="side", worn=.15, patch=0, seed=5),
    "elder": dict(hat="felt", plait=.30, legs="sock", close="side", worn=.5, patch=1, seed=7, grey=.55),
    "woman": dict(hat=None, plait=0, legs="sock", close="side", worn=.3, patch=0, seed=11, trim=1, bun=1, tail=1),
}
PX = 680; HALF = 1024                                                              # points of the pattern picture in a metre; one half for the front, one for the back


def normals(x, tris, same=None):
    n = np.zeros_like(x); a, b, c = (x[tris[:, i]] for i in range(3)); f = np.cross(b - a, c - a)
    for i in range(3): np.add.at(n, tris[:, i], f)
    if same is not None: s = np.zeros_like(n); np.add.at(s, same, n); n = s[same]
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)


def lathe(profile, k=36, squash=1.0):
    a = np.linspace(0, 2 * np.pi, k, endpoint=False); p = np.array([[r * np.cos(t), r * np.sin(t) * squash, z] for r, z in profile for t in a]); m = len(profile); f = []
    for i in range(m - 1):
        for j in range(k): q = [i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j]; f += [q[:3], [q[0], q[2], q[3]]]
    uv = np.array([[j / k * 6, i * .25] for i in range(m) for j in range(k)]); return p, np.array(f), uv


class Set:                                                                         # one material: points over time, triangles, uv, tint
    def __init__(s): s.x, s.n, s.t, s.uv, s.c, s.k = [], [], [], [], [], 0
    def add(s, x, t, uv, tint, same=None):
        n = np.array([normals(f, t, same) for f in x]); m = x.shape[1]; s.x.append(x); s.n.append(n); s.t.append(np.asarray(t) + s.k); s.uv.append(uv); s.c.append(np.broadcast_to(np.asarray(tint, float), (m, 4)).copy()); s.k += m


def corners(tris, uv):
    """points split where the picture is split"""
    key = np.c_[tris.reshape(-1), np.round(uv.reshape(-1, 2) * 8192).astype(int)]; u, i, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); return u[:, 0].astype(int), uv.reshape(-1, 2)[i], inv.reshape(-1, 3)


def main(name, out, site):
    D = dict(np.load(f"{out}/{name}.npz")); K, W = PEOPLE[name], WEAR[name]; NF = int(D["N"]); F = NF // 2; R = np.random.default_rng(W["seed"]); os.makedirs(site + "/people", exist_ok=True)
    def pick_(a): t = np.arange(F) * NF / F; i = t.astype(int); k = (t - i).reshape(-1, *[1] * (a.ndim - 1)); return a[i] * (1 - k) + a[(i + 1) % NF] * k      # every second moment; between two when the number is odd
    A = f"{RB}{K['avatar']}/Textures/"; U = RB + "Professions/" + ("Sports_Female_01" if "Female" in K["avatar"] else "Sports_Male_01") + "/Textures/"; mv = pick_(D["moves"]); names = ["Head", "L Foot", "R Foot", "L Toe0", "R Toe0", "Spine2", "L Hand", "R Hand", "L Calf", "R Calf"]; move = lambda p, b: np.einsum("fij,pj->fpi", mv[:, names.index(b), :3, :3], p) + mv[:, names.index(b), None, :3, 3]
    S = {k: Set() for k in ("cloth", "head", "hair", "skin", "things")}
    # ---- cloth
    top, tr = pick_(D["top"]), pick_(D["trousers"]); uv = D["top_uv"].copy(); flat = D["top_flat"]; z1 = flat[:, 2].max() + .02
    def at(u, back=False): return np.c_[(u[:, 0] + .753 + (1.506 if back else 0)) / 3.012, (z1 - u[:, 1]) / 1.506]
    f = uv[:, 0] < 1; b = (uv[:, 0] >= 1) & (uv[:, 0] < 3.2); q = np.zeros_like(uv); q[f] = at(uv[f]); q[b] = at(uv[b] - [2, 0], True); q[~f & ~b] = [.985, .01]
    pair = lambda x: np.unique(np.round(x[0], 5), axis=0, return_inverse=True)[1].ravel()
    S["cloth"].add(top, D["top_tris"], q, [0, 0, 0, 1], pair(top)); S["cloth"].add(tr, D["trousers_tris"], np.c_[.02 + .001 * tr[0, :, 0], np.full(tr.shape[1], .985)], [1, 0, 0, 1], pair(tr))
    grain = [uv, D["trousers_uv"]]
    # ---- shoes: the hull of the foot, soft black cloth on a white sole of many layers
    V2 = D["under_rest"]
    for side in "LR":
        sg = np.sign(V2[:, 0]) == (1 if side == "L" else -1); p = V2[sg & (V2[:, 2] < .082)]; y0, y1 = p[:, 1].min(), p[:, 1].max(); ring = []; levels = [(0, .006), (.012, .009), (.0125, .005), (.03, .007), (.046, .008), (.066, .008)]
        for z, grow in levels:
            r = p[(p[:, 2] < z + .03)][:, :2] if z < .03 else p[(p[:, 2] > z - .008)][:, :2]; h = r[ConvexHull(r).vertices]; c = h.mean(0); an = np.linspace(0, 2 * np.pi, 40, endpoint=False); d = np.c_[np.cos(an), np.sin(an)]; hh = np.vstack([h, h[:1]]); s = np.linspace(0, 1, 30)[:, None]; e = np.vstack([a + (b2 - a) * s for a, b2 in zip(hh[:-1], hh[1:])]); an2 = np.arctan2(e[:, 1] - c[1], e[:, 0] - c[0]); o = np.argsort(an2); rad = np.interp(an, (an2[o]) % (2 * np.pi) if 0 else an2[o], np.linalg.norm(e - c, axis=1)[o], period=2 * np.pi) + grow; rad = (rad + np.roll(rad, 1) + np.roll(rad, -1)) / 3; ring.append(np.c_[c + d * rad[:, None], np.full(40, z)])
        x = np.vstack([*ring, [[*ring[0][:, :2].mean(0), 0]]]); t = [];
        for i in range(len(ring) - 1):
            for j in range(40): a, b2, c2, d2 = i * 40 + j, i * 40 + (j + 1) % 40, (i + 1) * 40 + (j + 1) % 40, (i + 1) * 40 + j; t += [[a, b2, c2], [a, c2, d2]]
        t += [[len(x) - 1, (j + 1) % 40, j] for j in range(40)]; k = np.clip((np.quantile(p[:, 1], .30) - x[:, 1]) / .03 + .5, 0, 1)[None, :, None]; mv_ = move(x, side + " Foot") * (1 - k) + move(x, side + " Toe0") * k; tint = np.array([[2 if z > .0122 else 3, 0, 0, 1] for z in x[:, 2]]); S["cloth"].add(mv_, np.array(t), np.full((len(x), 2), .985), tint); grain.append(x[:, :2] * 1.0)
    # ---- head and hair with their photographed skin; hands and legs from the bare body
    mats = [str(m) for m in D["mats"]]; im = D["body_mat"]; body = pick_(D["body"]); of = lambda word: D["body_tris"][np.isin(im, [i for i, m in enumerate(mats) if word in m])]
    # ---- where a hat sits: on the bare skull, not on the hair; the hair below it is pressed flat
    B0 = D["rest_body"]; H = B0[np.unique(of("head"))]; hz = V2[:, 2].max(); eye = B0[np.isin(D["owner"], ["LEye", "REye"])].mean(0); sk_ = V2[V2[:, 2] > eye[2] + .02]; cy = (sk_[:, 1].min() + sk_[:, 1].max()) / 2; mid = np.array([0, cy, eye[2] + .015]); skull = BVHTree.FromPolygons(V2.tolist(), D["under_tris"].tolist())
    def brim(a): return eye[2] + .030 - .022 * np.cos(np.pi - a)                   # its lower edge: a is 0 in front and pi behind; the middle of the forehead, above the ears, low at the back
    up_ = np.linspace(-.5, np.pi / 2, 48); an_ = np.linspace(-np.pi, np.pi, 73); way_ = lambda a, e: np.stack([np.sin(a) * np.cos(e), -np.cos(a) * np.cos(e), np.sin(e)], -1)
    G_ = np.array([[(lambda h: h if h else .09)(skull.ray_cast(Vector(mid), Vector(way_(a, e)))[3]) for e in up_] for a in an_[:-1]]); G_ = gaussian_filter(G_, (1.5, 1.5), mode=("wrap", "nearest")); skull_r = RegularGridInterpolator((an_, up_), np.vstack([G_, G_[:1]]), bounds_error=False, fill_value=None)
    def edge_up(a):                                                                # how steep one looks from the middle of the head at the edge of the cap
        e = np.zeros_like(a)
        for _ in range(12): e = np.arcsin(np.clip((brim(abs(a)) - mid[2]) / skull_r(np.c_[a, e]), -.9, .9))
        return e
    press = np.zeros_like(B0); a_ = lambda q: np.arctan2(q[:, 0], -q[:, 1])
    if W.get("tail"):                                                              # a modern ponytail is laid flat on the head, under the plait or the bun
        d_ = B0 - mid; e_ = np.arctan2(d_[:, 2], np.hypot(d_[:, 0], d_[:, 1])); r_ = B0 - D["joints"][1]; tail = np.flatnonzero((r_[:, 1] > .085) & ((np.linalg.norm(d_, axis=1) > skull_r(np.c_[np.full(len(d_), 2.35), e_.clip(-.5)]) + .030) | (r_[:, 2] < .075))); e_ = e_[tail].clip(-.42); press[tail] = mid + way_(a_(d_[tail]), e_) * (skull_r(np.c_[np.full(len(tail), 2.35), e_]) + .010)[:, None] - B0[tail]
    if W["hat"]:
        d_ = B0 + press - mid; l_ = np.linalg.norm(d_, axis=1); az = a_(d_); e_ = np.arcsin(np.clip(d_[:, 2] / l_, -1, 1)); below = (edge_up(az) - e_).clip(0) if W["hat"] != "straw" else (.25 - e_).clip(0); most = skull_r(np.c_[az, e_.clip(up_[0])]) + .004 + .06 * below ** 1.5 + 9 * (e_ < -.45); less = np.minimum(1, most / l_); press += d_ * (less - 1)[:, None]
    hit = np.intersect1d(np.flatnonzero(abs(press).max(1) > 0), of("head")); body[:, hit] += np.einsum("fij,pj->fpi", mv[:, names.index("Head"), :3, :3], press[hit])
    for key, word in (("head", "head"), ("hair", "opacity")):
        on = np.isin(im, [i for i, m in enumerate(mats) if word in m])
        if not on.any() or key == "hair" and W["hat"]: continue
        if key == "head":                                                          # what lies under the collar is left out, or it comes through the cloth
            r_ = D["rest_body"] - D["joints"][1]; low = r_[:, 2] < foot(abs(np.arctan2(r_[:, 0], -r_[:, 1]))) + .004; on &= ~(low & (r_[:, 1] < .10))[D["body_tris"]].all(1)
        if key == "hair" and W.get("bun"): on &= (D["rest_body"][D["body_tris"]][:, :, 1] < cy).all(1)
        v, u, t = corners(D["body_tris"][on], D["body_uv"][on]); S[key].add(body[:, v], t, u * [1, -1] + [0, 1], [1, 1, 1, 1], pair(body[:, v]))
    ub = D["under_tris"]; um = [str(m) for m in D["under_mats"]]; c = V2[ub].mean(1); on = np.isin(D["under_mat"], [i for i, m in enumerate(um) if "body" in m]) & ((abs(c[:, 0]) > .30) | (c[:, 2] < .52)) & (c[:, 2] > .052); v, u, t = corners(ub[on], D["under_uv"][on]); x = pick_(D["under"])[:, v]; sock = (V2[v][:, 2] < .6) & (W["legs"] == "sock"); S["skin"].add(x, t, u * [1, -1] + [0, 1], np.where(sock[:, None], [0, 0, 0, 1], [1, 1, 1, 1]), pair(x))
    c = V2[ub].mean(1) - D["joints"][1]; on = (c[:, 2] > -.03) & (c[:, 2] < .075) & (np.hypot(c[:, 0], c[:, 1]) < .085) & (c[:, 1] > -.02); v = np.unique(ub[on]); x = pick_(D["under"])[:, v]; cn = x.mean(1, keepdims=True); S["skin"].add(cn + (x - cn) * [.93, .93, 1], np.searchsorted(v, ub[on]), np.full((len(v), 2), .63), [1, 1, 1, 1])      # a neck inside the collar, where the model of the head ends
    # ---- hat, plait, buttons
    def on_head(p, tilt=0): a = np.radians(tilt); q = p.copy(); q[:, 1], q[:, 2] = p[:, 1] * np.cos(a) - p[:, 2] * np.sin(a), p[:, 1] * np.sin(a) + p[:, 2] * np.cos(a); return q + [0, cy, hz]
    marks = []
    def put(x, t, uv, tint, weave=False): S["things"].add(x, t, uv, tint); marks.append(uv if weave else np.zeros((x.shape[1], 2)))
    if W["hat"] == "straw":                                                        # the ring inside lies on the forehead, so the edge comes down to the brows; a cord goes under the chin
        dz, tilt = -.040, -5
        pr = [(.236, -.052), (.242, -.056), (.236, -.049)] + [(r, -.049 + .125 * (1 - r / .236) ** .92) for r in np.linspace(.21, .012, 14)] + [(.001, .082)]; p, t, u = lathe(pr, 64); a = np.arctan2(p[:, 1], p[:, 0]); p[:, 2] += .003 * np.sin(a * 5 + 1) * (p[:, 0] ** 2 + p[:, 1] ** 2) ** .5 / .23; r = np.hypot(p[:, 0], p[:, 1]); shade = .72 + .35 * np.random.default_rng(1).random(len(p)); col = np.c_[np.outer(shade, [.60, .46, .25]), np.ones(len(p))]; put(move(on_head(p + [0, 0, dz], tilt), "Head"), t, np.c_[p[:, 0] * 3 + 10, p[:, 1] * 3 + 10], col, True)
        p, t, u = lathe([(.225, -.060), (.10, .012), (.001, .070)], 48); put(move(on_head(p + [0, 0, dz], tilt), "Head"), t[:, ::-1], u, [.16, .11, .06, 1])
        face = BVHTree.FromPolygons((B0 + press).tolist(), of("head").tolist()); c_ = np.array([0, eye[1] + .075, eye[2] - .035]); line = []
        for b_ in np.linspace(-2.25, 2.25, 61):                                    # from temple to temple, under the chin
            dn = np.array([np.sin(b_), -.42 * np.cos(b_) if abs(b_) < np.pi / 2 else 0, -np.cos(b_)]); dn /= np.linalg.norm(dn); far = face.ray_cast(Vector(c_ + dn * .25), Vector(-dn), .25)[3]; line.append(c_ + dn * ((.25 - far if far is not None else .08) + .002))
        line = gaussian_filter(np.array(line), (1.5, 0), mode="nearest"); T_ = np.gradient(line, axis=0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True); s_ = np.cross(T_, [0, 1, 0]); s_ /= np.linalg.norm(s_, axis=1, keepdims=True); q_ = np.cross(T_, s_); k = 6; an = np.arange(k) * 2 * np.pi / k; p = (line[:, None] + .0017 * (np.cos(an)[None, :, None] * s_[:, None] + np.sin(an)[None, :, None] * q_[:, None])).reshape(-1, 3); t = np.array([[i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k] for i in range(60) for j in range(k)] + [[i * k + j, (i + 1) * k + (j + 1) % k, (i + 1) * k + j] for i in range(60) for j in range(k)]); put(move(p, "Head"), t, np.zeros((len(p), 2)), [.05, .04, .03, 1])
    if W["hat"] in ("cap", "felt"):                                                # six pieces of cloth on the skull, with a band
        c0 = (.018, .017, .02) if W["hat"] == "cap" else (.075, .055, .04); n_ = 72; a = np.linspace(-np.pi, np.pi, n_, endpoint=False); e0 = edge_up(a); rows = [(0, .001), (0, .0095), (.10, .0105), (.24, .0100), (.26, .0075)] + [(k_, .0075 + .010 * k_ ** 2) for k_ in np.linspace(.32, .985, 14)]; p = []
        for k_, out_ in rows: e = e0 + (np.pi / 2 - e0) * k_; seam = .0016 * np.exp(-((a / (np.pi / 3) - np.round(a / (np.pi / 3))) / .06) ** 2) * (k_ > .27); p.append(mid + way_(a, e) * (skull_r(np.c_[a, e]) + out_ - seam)[:, None])
        top_ = mid + [0, 0, float(skull_r((0, np.pi / 2))) + .0175]; p = np.vstack([*p, top_[None]]); m_ = len(rows); t = [q_ for i in range(m_ - 1) for j in range(n_) for q_ in ([i * n_ + j, i * n_ + (j + 1) % n_, (i + 1) * n_ + (j + 1) % n_], [i * n_ + j, (i + 1) * n_ + (j + 1) % n_, (i + 1) * n_ + j])] + [[(m_ - 1) * n_ + j, (m_ - 1) * n_ + (j + 1) % n_, m_ * n_] for j in range(n_)]; put(move(p, "Head"), np.array(t), np.zeros((len(p), 2)), [*c0, 1])
        if W["hat"] == "cap": p, t, u = lathe([(.001, 0), (.006, .003), (.008, .008), (.006, .013), (.001, .0155)], 14); put(move(p + top_ - [0, 0, .001], "Head"), t, u, [.30, .02, .015, 1])
    if W.get("bun"):                                                               # hair wound three times and held by a silver pin
        c_ = mid + way_(np.pi, .10) * (skull_r((2.35, .10)).item() + .022); k = 60; pr = [(.001, .030), (.012, .030), (.016, .026), (.020, .027), (.027, .024), (.031, .019), (.035, .018), (.041, .010), (.043, .0), (.040, -.012), (.030, -.022)]; p, t, u = lathe(pr, k); a = np.arctan2(p[:, 1], p[:, 0]); p *= 1 + .02 * np.sin(a * 3 + p[:, 2:3].T[0] * 150)[:, None]; p = np.c_[p[:, 0], p[:, 2], p[:, 1] * .92]; h = R.random(len(p)) * .006; put(move(p + c_, "Head"), t[:, ::-1], u, np.c_[np.outer(h + .012, [1, .93, .86]), np.ones(len(p))])
        p, t, u = lathe([(.0005, -.062), (.0014, -.058), (.0018, .055), (.0045, .058), (.005, .062), (.003, .067), (.0005, .068)], 10); p = np.c_[p[:, 2], p[:, 0] + .012 - p[:, 2] * .05, p[:, 1] + p[:, 2] * .35]; put(move(p + c_, "Head"), t, u, [.42, .42, .40, 1])
    if W["plait"]:                                                                 # it lies on the middle of the back, wherever the cloth is in that moment
        line = np.flatnonzero(b & (abs(uv[:, 0] - 2) < .012)); line = line[np.argsort(-flat[line, 2])]; nape = H[(abs(H[:, 0]) < .02)]; nape = nape[nape[:, 1] > cy]; nk = nape[np.argmin(abs(nape[:, 2] - (hz - .185)))]; L = W["plait"]; m = int(L / .005); X = np.zeros((F, m, 3)); NN = np.zeros((F, m, 3))
        for f_ in range(F):
            st = move(nk[None] + [0, .002, .02], "Head")[f_][0]; pts = top[f_][line]; keep = pts[:, 2] < st[2] - .07; w = np.vstack([st, st + [0, .012, -.035], pts[keep] + [0, .016, 0]]); w = np.vstack([gaussian_filter(np.pad(w[:, i], 6, mode="edge"), 1.6)[6:-6] for i in range(3)]).T; w[0] = st; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(w, axis=0), axis=1))]; X[f_] = np.c_[[np.interp(np.arange(m) * .005, d, w[:, i]) for i in range(3)]].T
        X = (np.roll(X, 1, 0) + 2 * X + np.roll(X, -1, 0)) / 4; k = 9; P, T_, col = [], [], []
        for s in range(3):                                                         # three strands that go over and under one another
            ph = np.arange(m) * .005 / .042 * 2 * np.pi + s * 2 * np.pi / 3; thick = np.interp(np.arange(m) / m, [0, .1, .85, 1], [.8, 1, .6, .15]); off = np.c_[np.sin(ph) * .0085, np.sin(2 * ph) * .0045] * thick[:, None]; rr = .0078 * thick
            for i in range(m):
                for j in range(k): an = 2 * np.pi * j / k; P.append((i, off[i, 0] + rr[i] * np.cos(an), off[i, 1] + rr[i] * .9 * np.sin(an)))
            for i in range(m - 1):
                for j in range(k): a_, b_, c_, d_ = (i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j); o = s * m * k; T_ += [[o + a_, o + c_, o + b_], [o + a_, o + d_, o + c_]]
        P = np.array(P); i = P[:, 0].astype(int); x = X[:, i] + np.stack([np.broadcast_to(P[:, 1], (F, len(P))), np.broadcast_to(P[:, 2], (F, len(P))), np.zeros((F, len(P)))], 2); g = W.get("grey", 0); h = R.random(len(P)) * .012; put(x, np.array(T_), np.c_[P[:, 1] * 30, i * .02], np.c_[np.outer(h + .014 + g * .16, [1, .93, .86]), np.ones(len(P))])
    neckz = flat[(abs(flat[:, 0]) < .01) & f, 2].max(); pit = (K["chest"], np.interp(.5, [0, 1], [0, 0])); pz = z1 - .33; way = [(0, neckz - .012), (-.02, neckz - .05), (-.09, neckz - .10), (-.17, neckz - .15), (-(K["chest"] - .045), pz - .04), (-(K["chest"] - .03), pz - .14), (-(K["hem"] - .03), flat[:, 2].min() + K.get("slit", .12))]
    knots = [way[0], way[2], way[4], (-(K["chest"] - .03), pz - .20), (-(K["chest"] - .025), pz - .30)] if W["close"] == "side" else [(0, z) for z in np.linspace(neckz - .02, flat[:, 2].min() + .10, 6)]
    ft = np.flatnonzero(f); tree = cKDTree(uv[ft]); N0 = S["cloth"].n[0]
    for k in knots:
        i = ft[tree.query(k)[1]]; j = ft[tree.query((k[0] + .03, k[1]))[1]]; p, t, u = lathe([(.0001, -.004), (.0045, -.002), (.0055, .001), (.0035, .0045), (.0001, .0055)], 10); bar = np.array([[s * .021, c_ * .0024, h_] for s in (-1, 1) for c_, h_ in ((-1, 0), (-.6, .0022), (.6, .0022), (1, 0))]); bt = np.array([[a_, a_ + 1, a_ + 5] for a_ in range(3)] + [[a_, a_ + 5, a_ + 4] for a_ in range(3)]); pp = np.vstack([p, bar]); tt = np.vstack([t, bt[:, ::-1] + len(p)]); x = np.zeros((F, len(pp), 3))
        for f_ in range(F): n = N0[f_, i]; e = top[f_, j] - top[f_, i]; e -= n * (e @ n); e /= np.linalg.norm(e); g = np.cross(n, e); x[f_] = top[f_, i] + n * .0025 + pp @ np.array([e, g, n])
        put(x, tt, np.zeros((len(pp), 2)), [.03, .028, .03, 1])
    # ---- shade: how open each point lies, the mean of four moments
    allx = [np.concatenate([np.concatenate(s.x, 1)[f_] for s in S.values() if s.k]) for f_ in range(F)]; o = 0; T = []
    for s in S.values():
        if s.k: s.at = o; T.append(np.concatenate(s.t) + o); o += s.k
    T = np.concatenate(T); alln = [np.concatenate([np.concatenate(s.n, 1)[f_] for s in S.values() if s.k]) for f_ in range(F)]; rays = 26; g = (np.arange(rays) + .5) / rays; ph = np.arange(rays) * 2.399963; up = np.sqrt(1 - g); base = np.c_[np.sqrt(g) * np.cos(ph), np.sqrt(g) * np.sin(ph), up]; ao = np.zeros(o); moments = [0, F // 4, F // 2, 3 * F // 4]
    for f_ in moments:
        X_, N_ = allx[f_], alln[f_]; bv = BVHTree.FromPolygons(X_.tolist(), T.tolist()); a = np.where(abs(N_[:, 2:3]) < .9, [[0, 0, 1.]], [[1., 0, 0]]); tx = np.cross(a, N_); tx /= np.maximum(np.linalg.norm(tx, axis=1, keepdims=True), 1e-9); ty = np.cross(N_, tx)
        for i in range(o):
            d = base @ np.array([tx[i], ty[i], N_[i]]); p = Vector(X_[i] + N_[i] * .004); h = 0
            for r in d:
                l = bv.ray_cast(p, Vector(r), .35)[3]
                if l is not None: h += 1 - (l / .35) ** .7
            ao[i] += 1 - h / rays
    ao /= len(moments)
    # ---- the pattern as a picture: seams, hems, borders, wear, dirt, patches (red: light and dark; green: border; blue: height)
    big = 2; I = [Image.new("L", (2048 * big, 1024 * big), c) for c in (0, 0, 0)]; d = [ImageDraw.Draw(i) for i in I]; px = lambda p, back=False: tuple((np.array([(p[0] + .753 + (1.506 if back else 0)) / 3.012 * 2048, (z1 - p[1]) / 1.506 * 1024]) * big).tolist())
    e = lambda k: flat[k][[0, 2]]
    import collections; cnt = collections.Counter(tuple(sorted(q_)) for t in D["top_tris"] for q_ in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0]))); twin = np.unique(np.round(D["top"][0], 5), axis=0, return_inverse=True, return_counts=True); twin = twin[2][twin[1].ravel()] > 1; rim = [q_ for q_, n in cnt.items() if n == 1 and not (twin[q_[0]] and twin[q_[1]])]      # hems and cuffs; a seam or a fold has no border
    for a_, b_ in rim:
        if max(uv[a_, 0], uv[b_, 0]) > 3.2: continue
        bk = uv[a_, 0] > 1; l = [px(e(a_), bk), px(e(b_), bk)]; d[0].line(l, fill=255, width=int(.012 * PX * big)); W.get("trim") and d[1].line(l, fill=255, width=int(.056 * PX * big)); d[2].line(l, fill=255, width=int(.040 * PX * big))
    l = [px(p) for p in way] if W["close"] == "side" else [px((0, neckz)), px((0, flat[:, 2].min()))]; edge = Image.new("L", I[0].size, 0); ImageDraw.Draw(edge).line(l, fill=255, width=int(.006 * PX * big), joint="curve"); d[2].line(l, fill=255, width=int(.034 * PX * big), joint="curve"); W.get("trim") and d[1].line(l, fill=255, width=int(.034 * PX * big), joint="curve")
    small = lambda i, r: gaussian_filter(np.asarray(i.resize((2048, 1024), Image.LANCZOS)).astype(np.float32) / 255, r); noise = lambda s: (lambda n: (n - n.mean()) / n.std())(gaussian_filter(R.standard_normal((1024, 2048)).astype(np.float32), s)); yy = z1 - np.mgrid[0:1024, 0:2048][0] / 1024 * 1.506; line = small(edge, .6); hem = small(I[2], .8); w = W["worn"]
    light = 1 + w * .10 * noise(38) + w * .05 * noise(9) + .03 * noise(2.5); light *= 1 - .55 * line; light *= 1 - .20 * w * np.exp(-(yy - flat[:, 2].min()) / .10).clip(0, 1); light += w * .07 * small(I[0], 2.2); height = hem * .9 + .25 * noise(5) * .2 - 1.2 * line
    for i in range(W["patch"]):                                                    # a mended place
        cx_, cy_ = [(1480, 420), (560, 600), (1700, 520)][i]; a_, b_ = R.integers(38, 62, 2); g_ = np.zeros((1024, 2048), np.float32); g_[cy_ - b_:cy_ + b_, cx_ - a_:cx_ + a_] = 1; g_ = gaussian_filter(g_, 1.2); light = light * (1 - g_) + (light * R.uniform(.72, 1.3)) * g_; height += g_ * .8
    gy, gx = np.gradient(gaussian_filter(height, .8)); nm = np.dstack([-gx * 2.4, gy * 2.4, np.ones_like(gx)]); nm /= np.linalg.norm(nm, axis=2, keepdims=True)
    Image.fromarray((np.dstack([light * .62, small(I[1], .8), hem]).clip(0, 1) * 255).astype(np.uint8)).save(f"{site}/people/{name}_cut.jpg", quality=90); Image.fromarray((nm * 127 + 128).astype(np.uint8)).save(f"{site}/people/{name}_cutn.jpg", quality=92)
    # ---- skin: the photographs, with black hair and brown eyes for everybody
    def photo(path, size=1024): return np.asarray(Image.open(path).resize((size, size), Image.LANCZOS)).astype(np.float32) / 255
    def dark(c, g=0):
        l = c[..., :3] @ np.array([.3, .59, .11]); sat = c[..., :3].max(-1) - c[..., :3].min(-1); hair = np.clip((.40 - l) / .16, 0, 1); hair = gaussian_filter(hair, 1.2); return hair, l
    pic = lambda w_: glob.glob(A + f"*_{w_}.tga"); hd = photo(pic("head_color")[0]); hair, l = dark(hd); region = np.ones((1024, 1024)); yy_, xx_ = np.mgrid[0:1024, 0:1024]; face = (yy_ > 215) & (yy_ < 640) & (xx_ > 380) & (xx_ < 660); hair *= ((yy_ < 560) | (xx_ > 470)) * np.where(face, .75, 1); g_ = W.get("grey", 0); target = (l * .62)[..., None] * np.array([1.0, .95, .92]) + (g_ * .22 * l ** .5)[..., None]; hd3 = hd[..., :3] * (1 - hair[..., None]) + target * hair[..., None]
    ey = ((xx_ - 268) ** 2 + (yy_ - 955) ** 2 < 62 ** 2) if "Female" in K["avatar"] or name == "elder" else None
    if ey is not None: iris = np.clip((.62 - l) / .2, 0, 1) * ey; hd3 = hd3 * (1 - iris[..., None]) + (l[..., None] * np.array([.62, .36, .20])) * iris[..., None]
    if name == "woman": q_ = hd3[455:505, 245:262].mean((0, 1)); m_ = np.zeros((1024, 1024)); m_[372:475, 165:222] = 1; m_ = gaussian_filter(m_, 8)[..., None]; hd3 = hd3 * (1 - m_) + q_ * m_
    tone = np.array(dict(porter=(.94, .91, .88), clerk=(.98, .95, .93), elder=(.84, .80, .74), woman=(.96, .94, .92))[name]); sk = 1 - hair[..., None] * .9; hd3 = hd3 * (1 + (tone - 1) * sk); Image.fromarray((hd3.clip(0, 1) * 255).astype(np.uint8)).save(f"{site}/people/{name}_head.jpg", quality=92)
    Image.open(pic("head_normal")[0]).convert("RGB").resize((1024, 1024), Image.LANCZOS).save(f"{site}/people/{name}_headn.jpg", quality=92); cheek = hd3[470:540, 430:480].reshape(-1, 3).mean(0) if name != "elder" else hd3[250:300, 470:560].reshape(-1, 3).mean(0)
    if pic("opacity_color"): a = photo(pic("opacity_color")[0]); l = a[..., :3] @ np.array([.3, .59, .11]); sk = np.clip((l - .42) / .1, 0, 1); a3 = (l * .62)[..., None] * np.array([1, .95, .92]) + (g_ * .22 * l ** .5)[..., None]; al = a[..., 3] * (1 - sk); Image.fromarray((np.dstack([a3, al]).clip(0, 1) * 255).astype(np.uint8)).save(f"{site}/people/{name}_hair.png")
    bc = photo(glob.glob(U + "*body_color.tga")[0]); mean = bc[620:700, 560:700, :3].reshape(-1, 3).mean(0); Image.fromarray(((bc[..., :3] * (cheek / mean) ** .85).clip(0, 1) * 255).astype(np.uint8)).save(f"{site}/people/{name}_skin.jpg", quality=90); Image.open(glob.glob(U + "*body_normal.tga")[0]).convert("RGB").resize((1024, 1024), Image.LANCZOS).save(f"{site}/people/{name}_skinn.jpg", quality=90)
    # ---- one file
    X = np.array(allx); N_ = np.array(alln); lo, hi = X.min((0, 1)), X.max((0, 1)); P16 = np.round((X - lo) / (hi - lo) * 65535 - 32768).astype(np.int16); blob = []; head = dict(name=name, frames=F, points=o, lo=lo.tolist(), span=(hi - lo).tolist(), seconds=float(D["N"]) / 30, stride=float(np.linalg.norm(D["stride"])), parts={}); off = 0
    def put_(a):
        nonlocal off
        a = np.ascontiguousarray(a); raw = a.tobytes(); raw += b"\0" * (-len(raw) % 4); blob.append(raw); s = off; off += len(raw); return s
    head["p"] = put_(P16); head["n"] = put_(np.round(N_ * 127).astype(np.int8)); UV = np.concatenate([np.concatenate(s.uv) for s in S.values() if s.k]); C = np.concatenate([np.concatenate(s.c) for s in S.values() if s.k]); C[:, 3] = ao; C[S["cloth"].at:S["cloth"].at + S["cloth"].k, 0] /= 8; head["uv"] = put_(UV.astype(np.float32)); head["c"] = put_(np.round(C.clip(0, 1) * 255).astype(np.uint8)); G = np.zeros((o, 2), np.float32); G[S["cloth"].at:S["cloth"].at + S["cloth"].k] = np.concatenate(grain); G[S["things"].at:S["things"].at + S["things"].k] = np.concatenate(marks); head["grain"] = put_(G)
    for k, s in S.items():
        if s.k: t = np.concatenate(s.t) + s.at; head["parts"][k] = [put_(t.astype(np.uint32)), int(t.size), int(s.at), int(s.k)]
    open(f"{site}/people/{name}.bin", "wb").write(b"".join(blob)); json.dump(head, open(f"{site}/people/{name}.json", "w")); print(name, "triangles", {k: v[1] // 3 for k, v in head["parts"].items()}, "points", o, "moments", F, "MB", round(off / 1e6, 1))


if __name__ == "__main__": main(*sys.argv[1:4])
