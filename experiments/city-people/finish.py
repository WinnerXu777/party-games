"""Turns a simulated person (person.py) into what the page draws: every point in some 150 moments of all movements, shade, the painted pattern, hats, hair, apron, shoes and buttons.

    RB=/path/to/microsoft-rocketbox python finish.py NAME OUT SITE

SITE/people/NAME.json + .bin.gz (the middle shape, and some 60 ways in which it changes, mixed anew for each moment) and the pictures.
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
import face, gzip

RB = os.environ.get("RB", "RB") + "/Assets/Avatars/"
WEAR = {                                                                           # what is put on: hat, plait, bare or stockinged legs, how the jacket closes, how worn the cloth is
    "porter": dict(hat="straw", tail=1, plait=.42, legs="bare", close="middle", worn=.9, patch=2, seed=3),
    "clerk": dict(hat="cap", plait=.55, legs="sock", close="side", worn=.15, patch=0, seed=5),
    "elder": dict(hat="felt", plait=.30, legs="sock", close="side", worn=.5, patch=1, seed=7, grey=.6, beard=1),
    "woman": dict(hat=None, plait=0, legs="sock", close="side", worn=.3, patch=0, seed=11, trim=1, bun=1, tail=1),
    "granny": dict(hat="band", plait=0, legs="sock", close="side", worn=.55, patch=1, seed=13, bun=.85, tail=1, grey=.75),
    "boy": dict(hat=None, plait=.24, legs="bare", close="middle", worn=.7, patch=1, seed=17),
    "keeper": dict(hat=None, plait=.52, legs="sock", close="side", worn=.2, patch=0, seed=19, apron=1),
    "lady": dict(hat=None, plait=0, legs="sock", close="side", worn=0, patch=0, seed=23, trim=2, bun=1.12, tail=1, jewels=1, silk=1),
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
    def __init__(s): s.x, s.same, s.t, s.uv, s.c, s.k = [], [], [], [], [], 0
    def add(s, x, t, uv, tint, same=None):
        m = x.shape[1]; s.x.append(x); s.same.append(np.arange(m) + s.k if same is None else np.unique(same, return_index=True)[1][same] + s.k); s.t.append(np.asarray(t) + s.k); s.uv.append(uv); s.c.append(np.broadcast_to(np.asarray(tint, float), (m, 4)).copy()); s.k += m


def corners(tris, uv):
    """points split where the picture is split"""
    key = np.c_[tris.reshape(-1), np.round(uv.reshape(-1, 2) * 8192).astype(int)]; u, i, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); return u[:, 0].astype(int), uv.reshape(-1, 2)[i], inv.reshape(-1, 3)


def main(name, out, site):
    D = dict(np.load(f"{out}/{name}.npz")); K, W = PEOPLE[name], WEAR[name]; R = np.random.default_rng(W["seed"]); os.makedirs(site + "/people", exist_ok=True)
    acts = json.loads(str(D["acts"])); when, table = [], []; every = dict(walk=2, stand=6, left=3, right=3, start=2, stop=2.7)      # which moments are kept; between two of them the page mixes
    for a in acts:
        n_ = a["count"]; m = max(2, round(n_ / every[a["name"]])); t = np.arange(m) * n_ / m if a["loop"] else np.linspace(0, n_ - 1, m); g = np.array(a["ground"]); table.append(dict(name=a["name"], first=len(when), count=m, loop=a["loop"], seconds=round((n_ if a["loop"] else n_ - 1) * a["step"] / 30, 4), ground=[[round(float(np.interp(q, np.arange(len(g)), g[:, k])), 4) for k in range(3)] for q in t] + ([[round(float(v), 4) for v in g[-1]]] if a["loop"] else []), **{k: round(a[k] / acts[0]["count"], 5) for k in ("into", "out") if k in a})); when += [(a["at"] + int(q), a["at"] + (int(q) + 1 if not a["loop"] or int(q) + 1 < n_ else 0) if int(q) < n_ - 1 or a["loop"] else a["at"] + int(q), q % 1) for q in t]
    i0, i1, kk = (np.array(v) for v in zip(*when)); F = len(when)
    def pick_(a): k = kk.reshape(-1, *[1] * (a.ndim - 1)); return (a[i0] * (1 - k) + a[i1] * k).astype(np.float32)
    first = {a["name"]: a for a in table}
    U = RB + "Professions/" + ("Sports_Female_01" if "Female" in K["avatar"] else "Sports_Male_01") + "/Textures/"; mv = pick_(D["moves"]); names = ["Head", "L Foot", "R Foot", "L Toe0", "R Toe0", "Spine2", "L Hand", "R Hand", "L Calf", "R Calf"]; move = lambda p, b: np.einsum("fij,pj->fpi", mv[:, names.index(b), :3, :3], p) + mv[:, names.index(b), None, :3, 3]
    S = {k: Set() for k in ("cloth", "head", "hair", "skin", "things")}
    # ---- cloth
    top, tr = pick_(D["top"]), pick_(D["trousers"]); uv = D["top_uv"].copy(); flat = D["top_flat"]; hipz = D["joints"][2][2]; tie = hipz + .10; mz = move(np.array([[0, 0, tie]]), "Spine2"); z1 = flat[:, 2].max() + .02
    def at(u, back=False): return np.c_[(u[:, 0] + .753 + (1.506 if back else 0)) / 3.012, (z1 - u[:, 1]) / 1.506]
    f = uv[:, 0] < 1; b = (uv[:, 0] >= 1) & (uv[:, 0] < 3.2); q = np.zeros_like(uv); q[f] = at(uv[f]); q[b] = at(uv[b] - [2, 0], True); q[~f & ~b] = [.985, .01]
    if W.get("apron"):                                                             # its strings draw the gown together at the waist
        on = (abs(flat[:, 0]) < K["chest"] + .03) & (f | b); g_ = np.exp(-(((flat[:, 2] - tie) / np.where(flat[:, 2] > tie, .05, .13)) ** 2)) * on; ring = on & (abs(flat[:, 2] - tie) < .04); mid_ = top[:, ring].mean(1)[:, None]; k_ = (.15 * g_)[None, :, None] * np.array([1, 1, 0]); top = (top - (top - mid_) * k_).astype(np.float32)
        low = tr[:, D["trousers_flat"][:, 2] > tie - .16]; tr = tr.copy(); g2 = np.exp(-(((D["trousers_flat"][:, 2] - tie) / .13) ** 2)); tr -= (tr - mid_) * (.17 * g2)[None, :, None] * np.array([1, 1, 0], np.float32)
    pair = lambda x: np.unique(np.round(x[0], 5), axis=0, return_inverse=True)[1].ravel()
    S["cloth"].add(top, D["top_tris"], q, [0, 0, 0, 1], pair(top)); tf = D["trousers_flat"]; cover = flat[f, 2].min() + K.get("slit", .12) + .06; tt = D["trousers_tris"]; tt = tt[(tf[tt][:, :, 2] < cover).any(1)]      # what always lies under the jacket is left out, so that it cannot come through
    used = np.unique(tt); tt = np.searchsorted(used, tt); tr, tf, tuv = tr[:, used], tf[used], D["trousers_uv"][used]; rise = tf[:, 2] - tf[:, 2].min(); edge_ = np.clip((.115 - rise) / .008, 0, 1) if K.get("skirt") else 0 * rise
    # where a knee has pushed the skirt or the trousers through the jacket, they go back under it
    panels = D["top_tris"][(f | b)[D["top_tris"]].all(1)]; edges = np.r_[tt[:, :2], tt[:, 1:]]; tr = tr.copy()
    for i in range(F):
        jacket = BVHTree.FromPolygons(top[i].tolist(), panels.tolist()); axis = tr[i].mean(0); way = (tr[i] - axis) * [1, 1, 0]; way /= np.maximum(np.linalg.norm(way, axis=1, keepdims=True), 1e-9); back = np.zeros(len(way))
        for j in np.flatnonzero(tr[i, :, 2] > top[i, f | b, 2].min() - .01):
            far = jacket.ray_cast(Vector(tr[i, j] + way[j] * .008), Vector(-way[j]), .05)[3]; back[j] = max(far - .002, 0) if far is not None else 0      # 6 mm under it
        for _ in range(3): near = back.copy(); np.maximum.at(near, edges[:, 0], back[edges[:, 1]] * .8); np.maximum.at(near, edges[:, 1], back[edges[:, 0]] * .8); back = near
        tr[i] -= (way * back[:, None]).astype(np.float32)
    S["cloth"].add(tr, tt, np.c_[.02 + .001 * tr[0, :, 0], np.full(tr.shape[1], .985)], np.c_[np.full(len(tf), 4 if K.get("skirt") else 1), edge_, np.zeros(len(tf)), np.ones(len(tf))], pair(tr))
    grain = [uv, tuv]
    # ---- the apron lies on the gown wherever that is in the moment, a little smoother than it, with strings round neck and waist
    if W.get("apron"):
        from matplotlib.tri import Triangulation
        ftri = D["top_tris"][f[D["top_tris"]].all(1)]; btri = D["top_tris"][b[D["top_tris"]].all(1)]; look_ = {}
        for key, tri_ in (("f", ftri), ("b", btri)): T0 = Triangulation(flat[:, 0], flat[:, 2], tri_); look_[key] = (T0.get_trifinder(), tri_)
        def on_gown(p, key="f"):                                                   # points of the flat pattern on the simulated gown: place and the way out
            find, tri_ = look_[key]; i = find(p[:, 0], p[:, 1]); bad = i < 0
            if bad.any(): c_ = flat[tri_].mean(1)[:, [0, 2]]; i[bad] = cKDTree(c_).query(p[bad])[1]
            t_ = tri_[i]; a_, b_, c_ = (flat[t_[:, k]][:, [0, 2]] for k in range(3)); d_ = (b_[:, 0] - a_[:, 0]) * (c_[:, 1] - a_[:, 1]) - (c_[:, 0] - a_[:, 0]) * (b_[:, 1] - a_[:, 1]); v_ = ((p[:, 0] - a_[:, 0]) * (c_[:, 1] - a_[:, 1]) - (c_[:, 0] - a_[:, 0]) * (p[:, 1] - a_[:, 1])) / d_; w_ = ((b_[:, 0] - a_[:, 0]) * (p[:, 1] - a_[:, 1]) - (p[:, 0] - a_[:, 0]) * (b_[:, 1] - a_[:, 1])) / d_; w3 = np.clip(np.c_[1 - v_ - w_, v_, w_], 0, 1); w3 /= w3.sum(1, keepdims=True); return np.einsum("pk,fpki->fpi", w3, top[:, t_])
        neck_z = flat[(abs(flat[:, 0]) < .01) & f, 2].max(); zt, zb_ = neck_z - .17, hipz - .40; H_ = .012; zs = np.arange(zt, zb_, -H_); nx = 41; us = np.linspace(-1, 1, nx)
        half = lambda z: np.interp(z, [zb_, tie - .02, tie + .03, zt], [.285, .262, .20, .115]); P_ = np.array([[u * half(z), z] for z in zs for u in us]); x = on_gown(P_).reshape(F, len(zs), nx, 3); smooth_ = gaussian_filter(np.pad(x, ((0, 0), (8, 8), (8, 8), (0, 0)), mode="reflect", reflect_type="odd"), (0, 2.2, 2.2, 0))[:, 8:-8, 8:-8]; gx, gz = np.gradient(smooth_, axis=2), np.gradient(smooth_, axis=1); n_ = np.cross(gz, gx); n_ /= np.maximum(np.linalg.norm(n_, axis=3, keepdims=True), 1e-9)
        if n_[0, 5, nx // 2, 1] > 0: n_ = -n_
        out_ = np.maximum(((x - smooth_) * n_).sum(3), 0); from_ = np.stack([np.max([np.roll(np.roll(o_, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)], 0) for o_ in out_]); from_ = gaussian_filter(from_, (0, 1, 1)); x = smooth_ + n_ * (np.maximum(from_, out_) + .0055)[..., None]; q_ = np.arange(len(zs) * nx).reshape(len(zs), nx); a_, b_, c_, d_ = q_[:-1, :-1].ravel(), q_[:-1, 1:].ravel(), q_[1:, 1:].ravel(), q_[1:, :-1].ravel(); t_ = np.r_[np.c_[a_, d_, c_], np.c_[a_, c_, b_]]
        rim_ = (abs(np.tile(us, len(zs))) > .94) | (np.repeat(np.arange(len(zs)), nx) < 2) | (np.repeat(np.arange(len(zs)), nx) > len(zs) - 4); S["cloth"].add(x.reshape(F, -1, 3), t_, np.full((len(P_), 2), .985), np.c_[np.full(len(P_), 5), rim_ * .6, np.zeros(len(P_)), np.ones(len(P_))]); grain.append(P_); apron = x
        def string(pts, wide=.010):                                                # a flat band through points (moments, points, 3)
            pts = gaussian_filter(pts, (0, 1.2, 0), mode="nearest"); m_ = pts.shape[1]; T_ = np.gradient(pts, axis=1); T_ /= np.maximum(np.linalg.norm(T_, axis=2, keepdims=True), 1e-9); away = pts - body_mid; away[..., 2] = 0; away /= np.maximum(np.linalg.norm(away, axis=2, keepdims=True), 1e-9); s_ = np.cross(T_, away); s_ /= np.maximum(np.linalg.norm(s_, axis=2, keepdims=True), 1e-9); y = np.concatenate([pts - s_ * wide, pts + s_ * wide, pts + away * .003], 1); a_ = np.arange(m_ - 1); t_ = np.r_[np.c_[a_, a_ + 1, a_ + 2 * m_ + 1], np.c_[a_, a_ + 2 * m_ + 1, a_ + 2 * m_], np.c_[a_ + 2 * m_, a_ + 2 * m_ + 1, a_ + m_ + 1], np.c_[a_ + 2 * m_, a_ + m_ + 1, a_ + m_]]; S["cloth"].add(y, t_, np.full((3 * m_, 2), .985), [5, .6, 0, 1]); grain.append(np.c_[np.tile(np.arange(m_) * .01, 3), np.repeat([0, .02, .01], m_)])
        body_mid = top[:, ring].mean(1)[:, None]; edge_x = K["chest"] + .012; lift = lambda y: y + (lambda v: v / np.maximum(np.linalg.norm(v, axis=2, keepdims=True), 1e-9))((y - body_mid) * np.array([1, 1, 0])) * .007
        for sg in (-1, 1): p1 = np.c_[np.linspace(sg * half(tie) * .97, sg * edge_x, 8), np.full(8, tie)]; p2 = np.c_[np.linspace(sg * edge_x, 0, 26), np.full(26, tie)]; string(np.concatenate([lift(on_gown(p1)), lift(on_gown(p2, "b"))], 1), .009)
        for sg in (-1, 1):                                                         # over the shoulders to the collar behind
            shoulder = flat[f & (abs(flat[:, 0] - sg * .10) < .02), 2].max() - .004; p1 = np.c_[np.linspace(sg * .108, sg * .100, 16), np.linspace(zt - .030, shoulder, 16)]; p2 = np.c_[np.linspace(sg * .100, 0, 14), shoulder - .055 * np.sin(np.linspace(0, np.pi / 2, 14))]; y = np.concatenate([on_gown(p1), on_gown(p2, "b")], 1); y[..., 2] += .004; y[:, :10, 1] -= .006; y[:, -12:, 1] += .009; y[:, 10:-10, 2] += .004; string(y, .008)
        knot = lift(on_gown(np.array([[0, tie]]), "b"))
        for sg in (-1, 1):                                                         # the bow at the back: a loop and an end on each side
            a_ = np.linspace(0, 2 * np.pi, 18); loop_ = np.c_[sg * (.034 - .034 * np.cos(a_)), .008 + .006 * np.sin(a_ / 2), .016 * np.sin(a_) - .012 * (1 - np.cos(a_))]; string(knot + loop_[None], .007); end_ = np.c_[sg * np.linspace(0, .03, 14), np.full(14, .008), -np.linspace(0, .17, 14)]; below_ = on_gown(np.c_[end_[:, 0], tie + end_[:, 2]], "b"); y = below_ + [0, .009, 0]; string(y, .007)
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
    B0 = D["rest_body"].copy(); ht = of("head"); vuv = np.zeros((len(B0), 2)); vuv[ht.ravel()] = D["body_uv"][np.isin(im, [i for i, m in enumerate(mats) if "head" in m])].reshape(-1, 2); hv = np.unique(ht); eye = B0[np.isin(D["owner"], ["LEye", "REye"])].mean(0)
    move_by = np.zeros_like(B0); move_by[hv] = face.shape(name, K["avatar"], vuv[hv], B0[hv] - eye); big = face.FACES[name].get("big", 0); joint = D["joints"][1]
    if big: grow = lambda p: (p - joint) * (big * np.clip((p[:, 2] - joint[2] - .01) / .06, 0, 1))[:, None]; move_by += grow(B0 + move_by); V2 = V2 + grow(V2)      # a child's head is larger
    B0 = B0 + move_by; H = B0[np.unique(of("head"))]; hz = V2[:, 2].max(); eye = B0[np.isin(D["owner"], ["LEye", "REye"])].mean(0); sk_ = V2[V2[:, 2] > eye[2] + .02]; cy = (sk_[:, 1].min() + sk_[:, 1].max()) / 2; mid = np.array([0, cy, eye[2] + .015]); skull = BVHTree.FromPolygons(V2.tolist(), D["under_tris"].tolist())
    def brim(a): return eye[2] + .030 - .022 * np.cos(np.pi - a)                   # its lower edge: a is 0 in front and pi behind; the middle of the forehead, above the ears, low at the back
    up_ = np.linspace(-.5, np.pi / 2, 48); an_ = np.linspace(-np.pi, np.pi, 73); way_ = lambda a, e: np.stack([np.sin(a) * np.cos(e), -np.cos(a) * np.cos(e), np.sin(e)], -1)
    G_ = np.array([[(lambda h: h if h else .09)(skull.ray_cast(Vector(mid), Vector(way_(a, e)))[3]) for e in up_] for a in an_[:-1]]); G_ = gaussian_filter(G_, (1.5, 1.5), mode=("wrap", "nearest")); skull_r = RegularGridInterpolator((an_, up_), np.vstack([G_, G_[:1]]), bounds_error=False, fill_value=None)
    def edge_up(a):                                                                # how steep one looks from the middle of the head at the edge of the cap
        e = np.zeros_like(a)
        for _ in range(12): e = np.arcsin(np.clip((brim(abs(a)) - mid[2]) / skull_r(np.c_[a, e]), -.9, .9))
        return e
    press = move_by.copy(); a_ = lambda q: np.arctan2(q[:, 0], -q[:, 1])
    if W.get("tail"):                                                              # a modern ponytail is laid flat on the head, under the plait or the bun
        d_ = B0 - mid; e_ = np.arctan2(d_[:, 2], np.hypot(d_[:, 0], d_[:, 1])); r_ = B0 - D["joints"][1]; tail = np.flatnonzero((r_[:, 1] > .085) & ((np.linalg.norm(d_, axis=1) > skull_r(np.c_[np.full(len(d_), 2.35), e_.clip(-.5)]) + .030) | (r_[:, 2] < .075))); e_ = e_[tail].clip(-.42); press[tail] += mid + way_(a_(d_[tail]), e_) * (skull_r(np.c_[np.full(len(tail), 2.35), e_]) + .010)[:, None] - B0[tail]
    if face.FACES[name].get("shaved"):                                             # a shaved head has no thickness of hair, and what is left is combed flat
        d_ = B0 + press - move_by - mid; l_ = np.linalg.norm(d_, axis=1); az = a_(d_); e_ = np.arcsin(np.clip(d_[:, 2] / l_, -1, 1)); u_, v_ = vuv[:, 0] * 1024, (1 - vuv[:, 1]) * 1024; ear_ = (abs(abs(u_ - 512) - 262) < 62) & (abs(v_ - 352) < 95); far = np.clip((d_[:, 2] + .012) / .02, 0, 1) * (abs(az) < 1.5) + np.clip((d_[:, 2] + .085) / .03, 0, 1) * (abs(az) >= 1.5); far[ear_ | (v_ > 640)] = 0; most = skull_r(np.c_[az, e_.clip(up_[0])]) + np.where(abs(az) < 1.5, .0015, .006); press += d_ * ((np.minimum(1, most / l_) - 1) * far)[:, None]
    if W["hat"]:
        d_ = B0 + press - move_by - mid; l_ = np.linalg.norm(d_, axis=1); az = a_(d_); e_ = np.arcsin(np.clip(d_[:, 2] / l_, -1, 1)); below = (edge_up(az) - e_).clip(0) if W["hat"] != "straw" else (.25 - e_).clip(0); most = skull_r(np.c_[az, e_.clip(up_[0])]) + .004 + .06 * below ** 1.5 + 9 * (e_ < -.45); less = np.minimum(1, most / l_); press += d_ * (less - 1)[:, None]
    cut = np.zeros(len(B0), bool)
    if W.get("bun"):                                                               # under a bun the ponytail is cut off, and smooth hair closes the place; its picture is that of the hair beside it
        Q = B0 + press - move_by; d_ = Q - mid; far = np.linalg.norm(d_, axis=1); up_a = np.arcsin(d_[:, 2] / far); az = a_(d_) % (2 * np.pi); cut[tail] = True; whole = of("head"); whole = whole[~cut[whole].any(1)]; tree = BVHTree.FromPolygons(Q.tolist(), whole.tolist())
        n1, n2 = 33, 37; aa, ee = np.meshgrid(np.linspace(np.pi - 1.0, np.pi + 1.0, n2), np.linspace(1.2, .2, n1)); hole = (abs(aa - np.pi) < .62) & (ee > .42) & (ee < 1.02); hits = [tree.ray_cast(Vector(mid), Vector(v)) for v in way_(aa, ee).reshape(-1, 3)]; rr = np.array([h[3] or .09 for h in hits]).reshape(n1, n2)
        for _ in range(1500): g_ = (np.roll(rr, 1, 0) + np.roll(rr, -1, 0) + np.roll(rr, 1, 1) + np.roll(rr, -1, 1)) / 4; rr = np.where(hole, g_, rr)
        level = RegularGridInterpolator((ee[::-1, 0], aa[0]), rr[::-1]); near = (abs(az - np.pi) < .60) & (up_a > .44) & (up_a < 1.0) & np.isin(np.arange(len(Q)), whole); cut[np.flatnonzero(near)[far[near] > level(np.c_[up_a[near], az[near]]) + .004]] = True      # what still stood up where the tail began
        ring_ = ((abs(aa - np.pi) / .78) ** 3 + (abs(ee - .72) / .42) ** 3) ** (1 / 3); inside = ring_ <= 1.08; side = np.pi - .62 - .55 * (aa - (np.pi - .62)).clip(0); side = np.where(aa < np.pi - .62, aa, side); pad = mid + way_(aa, ee) * (rr + np.interp(ring_, [.8, 1.05], [.0012, -.0015]))[..., None]; pad_uv = []
        huv = D["body_uv"][np.isin(im, [i for i, m in enumerate(mats) if "head" in m])]; allt = of("head"); keep = np.flatnonzero(~np.isin(allt, tail).any(1))
        for v in way_(side, ee).reshape(-1, 3):
            h = tree.ray_cast(Vector(mid), Vector(v)); t_ = Q[whole[h[2]]]; w3 = np.linalg.solve(np.c_[t_[0], t_[1], t_[2]], np.array(h[0])); pad_uv.append(w3 / w3.sum() @ huv[keep[h[2]]])
        q_ = np.arange(n1 * n2).reshape(n1, n2); a1, b1, c1, d1 = q_[:-1, :-1].ravel(), q_[:-1, 1:].ravel(), q_[1:, 1:].ravel(), q_[1:, :-1].ravel(); t_ = np.r_[np.c_[a1, d1, c1], np.c_[a1, c1, b1]]; t_ = t_[inside.ravel()[t_].all(1)]; S["head"].add(move(pad.reshape(-1, 3), "Head"), t_, np.array(pad_uv) * [1, -1] + [0, 1], [1, 1, 1, 1])
    hit = np.intersect1d(np.flatnonzero(abs(press).max(1) > 0), of("head")); ear_y = B0[hv][(abs(abs(vuv[hv][:, 0] * 1024 - 512) - 262) < 30) & (abs((1 - vuv[hv][:, 1]) * 1024 - 352) < 60)][:, 1].mean() - eye[1]; body[:, hit] += np.einsum("fij,pj->fpi", mv[:, names.index("Head"), :3, :3], press[hit])
    for key, word in (("head", "head"), ("hair", "opacity")):
        on = np.isin(im, [i for i, m in enumerate(mats) if word in m])
        if not on.any() or key == "hair" and (W["hat"] or W["plait"]): continue
        if key == "head":                                                          # what lies under the collar is left out, or it comes through the cloth
            on &= ~cut[D["body_tris"]].any(1)
            r_ = D["rest_body"] - D["joints"][1]; low = r_[:, 2] < foot(abs(np.arctan2(r_[:, 0], -r_[:, 1]))) + .004; on &= ~(low & (r_[:, 1] < .10))[D["body_tris"]].all(1)
        if key == "hair" and W.get("bun"): on &= (D["rest_body"][D["body_tris"]][:, :, 1] < cy - .03).all(1)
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
        face_ = BVHTree.FromPolygons((D["rest_body"] + press).tolist(), of("head").tolist()); c_ = np.array([0, eye[1] + .075, eye[2] - .035]); line = []
        for b_ in np.linspace(-2.25, 2.25, 61):                                    # from temple to temple, under the chin
            dn = np.array([np.sin(b_), -.42 * np.cos(b_) if abs(b_) < np.pi / 2 else 0, -np.cos(b_)]); dn /= np.linalg.norm(dn); far = face_.ray_cast(Vector(c_ + dn * .25), Vector(-dn), .25)[3]; line.append(c_ + dn * ((.25 - far if far is not None else .08) + .002))
        line = gaussian_filter(np.array(line), (1.5, 0), mode="nearest"); T_ = np.gradient(line, axis=0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True); s_ = np.cross(T_, [0, 1, 0]); s_ /= np.linalg.norm(s_, axis=1, keepdims=True); q_ = np.cross(T_, s_); k = 6; an = np.arange(k) * 2 * np.pi / k; p = (line[:, None] + .0017 * (np.cos(an)[None, :, None] * s_[:, None] + np.sin(an)[None, :, None] * q_[:, None])).reshape(-1, 3); t = np.array([[i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k] for i in range(60) for j in range(k)] + [[i * k + j, (i + 1) * k + (j + 1) % k, (i + 1) * k + j] for i in range(60) for j in range(k)]); put(move(p, "Head"), t, np.zeros((len(p), 2)), [.05, .04, .03, 1])
    if W["hat"] in ("cap", "felt", "band"):                                                # six pieces of cloth on the skull, with a band
        c0 = (.018, .017, .02) if W["hat"] == "cap" else (.075, .055, .04) if W["hat"] == "felt" else (.012, .011, .013); n_ = 72; a = np.linspace(-np.pi, np.pi, n_, endpoint=False); e0 = edge_up(a); rows = [(0, .001), (0, .0095), (.10, .0105), (.24, .0100), (.26, .0075)] + [(k_, .0075 + .010 * k_ ** 2) for k_ in np.linspace(.32, .985, 14)]; p = []; band_ = W["hat"] == "band"
        if band_: wide_ = .20 + .16 * np.cos(a) ** 2 * (np.cos(a) > 0); rows = [(0, .001), (0, .0060), (.5, .0078), (1, .0066), (1, .001)]
        for k_, out_ in rows: e = e0 + ((np.pi / 2 - e0) if not band_ else wide_) * k_; seam = .0016 * np.exp(-((a / (np.pi / 3) - np.round(a / (np.pi / 3))) / .06) ** 2) * (k_ > .27); p.append(mid + way_(a, e) * (skull_r(np.c_[a, e]) + out_ - seam)[:, None])
        top_ = mid + [0, 0, float(skull_r((0, np.pi / 2))) + .0175]; p = np.vstack([*p, top_[None]]); m_ = len(rows); t = [q_ for i in range(m_ - 1) for j in range(n_) for q_ in ([i * n_ + j, i * n_ + (j + 1) % n_, (i + 1) * n_ + (j + 1) % n_], [i * n_ + j, (i + 1) * n_ + (j + 1) % n_, (i + 1) * n_ + j])] + [[(m_ - 1) * n_ + j, (m_ - 1) * n_ + (j + 1) % n_, m_ * n_] for j in range(n_)]; t = np.array(t)[:(m_ - 1) * n_ * 2] if band_ else np.array(t); p = p[:-1] if band_ else p; put(move(p, "Head"), t, np.zeros((len(p), 2)), [*c0, 1])
        if band_: e1 = edge_up(np.zeros(1)) + .18; p, t, u = lathe([(.001, -.009), (.007, -.006), (.0095, 0), (.007, .006), (.001, .009)], 14); p = np.c_[p[:, 0], -p[:, 2] * .6, p[:, 1]]; put(move(p + mid + way_(np.zeros(1), e1) * (skull_r(np.c_[np.zeros(1), e1]) + .0088)[:, None], "Head"), t, u, [.10, .24, .15, 1])      # a green stone in the middle
        if W["hat"] == "cap": p, t, u = lathe([(.001, 0), (.006, .003), (.008, .008), (.006, .013), (.001, .0155)], 14); put(move(p + top_ - [0, 0, .001], "Head"), t, u, [.30, .02, .015, 1])
    if W.get("bun"):                                                               # hair wound three times and held by a silver pin
        c_ = mid + way_(np.pi, .10) * (skull_r((2.35, .10)).item() + .022); k = 60; pr = [(.001, .030), (.012, .030), (.016, .026), (.020, .027), (.027, .024), (.031, .019), (.035, .018), (.041, .010), (.043, .0), (.040, -.012), (.030, -.022)]; p, t, u = lathe(pr, k); a = np.arctan2(p[:, 1], p[:, 0]); p *= W["bun"] * (1 + .02 * np.sin(a * 3 + p[:, 2:3].T[0] * 150))[:, None]; g = W.get("grey", 0); p = np.c_[p[:, 0], p[:, 2], p[:, 1] * .92]; h = R.random(len(p)) * .006; put(move(p + c_, "Head"), t[:, ::-1], u, np.c_[np.outer(h + .012 + g * .30, [1, .95, .90]), np.ones(len(p))])
        p, t, u = lathe([(.0005, -.062), (.0014, -.058), (.0018, .055), (.0045, .058), (.005, .062), (.003, .067), (.0005, .068)], 10); p = np.c_[p[:, 2], p[:, 0] + .012 - p[:, 2] * .05, p[:, 1] + p[:, 2] * .35]; put(move(p + c_, "Head"), t, u, [.50, .33, .08, 1] if W.get("jewels") else [.42, .42, .40, 1])
        if W.get("jewels"):                                                        # two flowers of red silk beside the bun, and a green drop at each ear
            for sg, col, sz, dz_ in ((1, (.42, .012, .02), 1.0, .012), (1, (.55, .10, .10), .7, -.018), (-1, (.42, .012, .02), .75, .010)):
                at_ = c_ + np.array([sg * .047, -.008, dz_]); out_v = np.array([sg * .75, .55, .25]); out_v /= np.linalg.norm(out_v); s1 = np.cross(out_v, [0, 0, 1]); s1 /= np.linalg.norm(s1); s2 = np.cross(out_v, s1)
                for ring_, count, r0, up0 in ((0, 7, .017, .002), (1, 6, .012, .006), (2, 4, .006, .010)):
                    for i in range(count): an = 2 * np.pi * i / count + ring_ * .5; dr = s1 * np.cos(an) + s2 * np.sin(an); sd = np.cross(out_v, dr); g2 = np.array([[u_, v_] for u_ in np.linspace(0, 1, 4) for v_ in np.linspace(-1, 1, 5)]); w_ = np.sin(np.pi * (.12 + .78 * g2[:, 0])) * .0075; p = at_ + sz * (dr * (g2[:, :1] * r0) + sd * (g2[:, 1] * w_)[:, None] + out_v * (up0 + .006 * g2[:, 0] ** 2 + .003 * g2[:, 1] ** 2)[:, None]); q4 = np.arange(20).reshape(4, 5); a4, b4, c4, d4 = q4[:-1, :-1].ravel(), q4[:-1, 1:].ravel(), q4[1:, 1:].ravel(), q4[1:, :-1].ravel(); put(move(p, "Head"), np.r_[np.c_[a4, b4, c4], np.c_[a4, c4, d4]], np.zeros((20, 2)), np.c_[np.outer(.55 + .6 * g2[:, 0], col), np.ones(20)])
            for sg in (-1, 1):
                q = B0[hv]; q = q[(abs(vuv[hv][:, 0] * 1024 - 512 - sg * 262) < 45) & (abs((1 - vuv[hv][:, 1]) * 1024 - 385) < 60)]; lobe = q[q[:, 2].argmin()]; sx_ = np.sign(lobe[0]); p, t, u = lathe([(.0004, .002), (.0008, -.008), (.0032, -.012), (.0044, -.017), (.0032, -.022), (.0004, -.024)], 10); put(move(p + lobe + [sx_ * .003, 0, .004], "Head"), t, u, [.05, .22, .12, 1])
    if W["plait"]:                                                                 # it lies on the middle of the back, wherever the cloth is in that moment
        line = np.flatnonzero(b & (abs(uv[:, 0] - 2) < .012)); line = line[np.argsort(-flat[line, 2])]; nape = H[(abs(H[:, 0]) < .02)]; nape = nape[nape[:, 1] > cy]; nk = nape[np.argmin(abs(nape[:, 2] - (hz - .185)))]; L = W["plait"]; m = int(L / .005); X = np.zeros((F, m, 3)); NN = np.zeros((F, m, 3))
        for f_ in range(F):
            st = move(nk[None] + [0, .002, .02], "Head")[f_][0]; pts = top[f_][line]; keep = pts[:, 2] < st[2] - .07; w = np.vstack([st, st + [0, .012, -.035], pts[keep] + [0, .016, 0]]); w = np.vstack([gaussian_filter(np.pad(w[:, i], 6, mode="edge"), 1.6)[6:-6] for i in range(3)]).T; w[0] = st; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(w, axis=0), axis=1))]; X[f_] = np.c_[[np.interp(np.arange(m) * .005, d, w[:, i]) for i in range(3)]].T
        for a in table: s_ = slice(a["first"], a["first"] + a["count"]); q = X[s_]; X[s_] = (np.roll(q, 1, 0) + 2 * q + np.roll(q, -1, 0)) / 4 if a["loop"] else np.r_[q[:1], (q[:-2] + 2 * q[1:-1] + q[2:]) / 4, q[-1:]]
        k = 9; P, T_, col = [], [], []
        for s in range(3):                                                         # three strands that go over and under one another
            ph = np.arange(m) * .005 / .042 * 2 * np.pi + s * 2 * np.pi / 3; thick = np.interp(np.arange(m) / m, [0, .1, .85, 1], [.8, 1, .6, .15]); off = np.c_[np.sin(ph) * .0085, np.sin(2 * ph) * .0045] * thick[:, None]; rr = .0078 * thick
            for i in range(m):
                for j in range(k): an = 2 * np.pi * j / k; P.append((i, off[i, 0] + rr[i] * np.cos(an), off[i, 1] + rr[i] * .9 * np.sin(an)))
            for i in range(m - 1):
                for j in range(k): a_, b_, c_, d_ = (i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j); o = s * m * k; T_ += [[o + a_, o + c_, o + b_], [o + a_, o + d_, o + c_]]
        P = np.array(P); i = P[:, 0].astype(int); x = X[:, i] + np.stack([np.broadcast_to(P[:, 1], (F, len(P))), np.broadcast_to(P[:, 2], (F, len(P))), np.zeros((F, len(P)))], 2); g = W.get("grey", 0); h = R.random(len(P)) * .012; put(x, np.array(T_), np.c_[P[:, 1] * 30, i * .02], np.c_[np.outer(h + .014 + g * .16, [1, .93, .86]), np.ones(len(P))])
    neckz = flat[(abs(flat[:, 0]) < .01) & f, 2].max(); pit = (K["chest"], np.interp(.5, [0, 1], [0, 0])); pz = z1 - .33; way = [(0, neckz - .012), (-.02, neckz - .05), (-.09, neckz - .10), (-.17, neckz - .15), (-(K["chest"] - .045), pz - .04), (-(K["chest"] - .03), pz - .14), (-(K["hem"] - .03), flat[:, 2].min() + K.get("slit", .12))]
    knots = [way[0], way[2], way[4], (-(K["chest"] - .03), pz - .20), (-(K["chest"] - .025), pz - .30)] if W["close"] == "side" else [(0, z) for z in np.linspace(neckz - .02, flat[:, 2].min() + .10, 6)]
    ft = np.flatnonzero(f); tree = cKDTree(uv[ft]); N0 = np.array([normals(x, D["top_tris"], pair(top)) for x in top])
    for k in knots:
        i = ft[tree.query(k)[1]]; j = ft[tree.query((k[0] + .03, k[1]))[1]]; p, t, u = lathe([(.0001, -.004), (.0045, -.002), (.0055, .001), (.0035, .0045), (.0001, .0055)], 10); bar = np.array([[s * .021, c_ * .0024, h_] for s in (-1, 1) for c_, h_ in ((-1, 0), (-.6, .0022), (.6, .0022), (1, 0))]); bt = np.array([[a_, a_ + 1, a_ + 5] for a_ in range(3)] + [[a_, a_ + 5, a_ + 4] for a_ in range(3)]); pp = np.vstack([p, bar]); tt = np.vstack([t, bt[:, ::-1] + len(p)]); x = np.zeros((F, len(pp), 3))
        for f_ in range(F): n = N0[f_, i]; e = top[f_, j] - top[f_, i]; e -= n * (e @ n); e /= np.linalg.norm(e); g = np.cross(n, e); x[f_] = top[f_, i] + n * .0025 + pp @ np.array([e, g, n])
        put(x, tt, np.zeros((len(pp), 2)), [.03, .028, .03, 1])
    if W.get("beard"):                                                             # a thin beard: strands from the chin and from the corners of the mouth
        fb = BVHTree.FromPolygons((D["rest_body"] + press).tolist(), of("head").tolist()); strands = [(R.normal(0, .011), -.093 + R.normal(0, .005), R.uniform(.045, .075), 0) for _ in range(70)] + [(sg * R.uniform(.005, .025), -.060 + R.normal(0, .0014), R.uniform(.014, .030), sg) for sg in (-1, 1) for _ in range(30)]; P_, T_, C_ = [], [], []
        for x_, z_, l_, sg in strands:
            h_ = fb.ray_cast(Vector((x_, eye[1] - .2, eye[2] + z_)), Vector((0, 1, 0)), .3)[0]
            if h_ is None: continue
            m_ = 6; s_ = np.linspace(0, 1, m_); c_ = np.array(h_)[None] + np.c_[sg * .016 * s_ + x_ * -.35 * s_ * (sg == 0), -.007 * np.sin(s_ * 2.2) + .004 * s_, -l_ * s_ + .002]; w_ = .0011 * (1 - s_ * .8); o_ = len(P_) * 2 * m_; P_.append(np.r_[c_ - np.c_[w_, 0 * w_, 0 * w_], c_ + np.c_[w_, 0 * w_, 0 * w_]]); i = np.arange(m_ - 1); T_.append(np.r_[np.c_[i, i + 1, i + m_ + 1], np.c_[i, i + m_ + 1, i + m_]] + o_); C_.append(np.full((2 * m_, 3), R.uniform(.16, .40)))
        P_ = np.concatenate(P_); put(move(P_, "Head"), np.concatenate(T_), np.zeros((len(P_), 2)), np.c_[np.concatenate(C_) * [1, .97, .92], np.ones(len(P_))])
    # ---- shade: how open each point lies, the mean of four moments
    allx = [np.concatenate([np.concatenate(s.x, 1)[f_] for s in S.values() if s.k]) for f_ in range(F)]; o = 0; T = []
    for s in S.values():
        if s.k: s.at = o; T.append(np.concatenate(s.t) + o); o += s.k
    T = np.concatenate(T); same = np.concatenate([np.concatenate(s.same) + s.at for s in S.values() if s.k]); rays = 26; g = (np.arange(rays) + .5) / rays; ph = np.arange(rays) * 2.399963; up = np.sqrt(1 - g); base = np.c_[np.sqrt(g) * np.cos(ph), np.sqrt(g) * np.sin(ph), up]; ao = np.zeros(o); moments = [0, first["walk"]["count"] // 2, first["stand"]["first"], first["left"]["first"] + first["left"]["count"] // 2]
    for f_ in moments:
        X_ = allx[f_]; N_ = normals(X_, T, same); bv = BVHTree.FromPolygons(X_.tolist(), T.tolist()); a = np.where(abs(N_[:, 2:3]) < .9, [[0, 0, 1.]], [[1., 0, 0]]); tx = np.cross(a, N_); tx /= np.maximum(np.linalg.norm(tx, axis=1, keepdims=True), 1e-9); ty = np.cross(N_, tx)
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
        bk = uv[a_, 0] > 1; l = [px(e(a_), bk), px(e(b_), bk)]; d[0].line(l, fill=255, width=int(.012 * PX * big)); W.get("trim") and d[1].line(l, fill=255, width=int(.056 * PX * big * W["trim"])); d[2].line(l, fill=255, width=int(.040 * PX * big))
    l = [px(p) for p in way] if W["close"] == "side" else [px((0, neckz)), px((0, flat[:, 2].min()))]; edge = Image.new("L", I[0].size, 0); ImageDraw.Draw(edge).line(l, fill=255, width=int(.006 * PX * big), joint="curve"); d[2].line(l, fill=255, width=int(.034 * PX * big), joint="curve"); W.get("trim") and d[1].line([px((.012, neckz + .05))] + l, fill=255, width=int(.034 * PX * big * W["trim"]), joint="curve")
    small = lambda i, r: gaussian_filter(np.asarray(i.resize((2048, 1024), Image.LANCZOS)).astype(np.float32) / 255, r); noise = lambda s: (lambda n: (n - n.mean()) / n.std())(gaussian_filter(R.standard_normal((1024, 2048)).astype(np.float32), s)); yy = z1 - np.mgrid[0:1024, 0:2048][0] / 1024 * 1.506; line = small(edge, .6); hem = small(I[2], .8); w = W["worn"]
    light = 1 + w * .10 * noise(38) + w * .05 * noise(9) + .03 * noise(2.5); light *= 1 - .55 * line; light *= 1 - .20 * w * np.exp(-(yy - flat[:, 2].min()) / .10).clip(0, 1); light += w * .07 * small(I[0], 2.2); height = hem * .9 + .25 * noise(5) * .2 - 1.2 * line
    for i in range(W["patch"]):                                                    # a mended place
        cx_, cy_ = [(1480, 420), (560, 600), (1700, 520)][i]; a_, b_ = R.integers(38, 62, 2); g_ = np.zeros((1024, 2048), np.float32); g_[cy_ - b_:cy_ + b_, cx_ - a_:cx_ + a_] = 1; g_ = gaussian_filter(g_, 1.2); light = light * (1 - g_) + (light * R.uniform(.72, 1.3)) * g_; height += g_ * .8
    gy, gx = np.gradient(gaussian_filter(height, .8)); nm = np.dstack([-gx * 2.4, gy * 2.4, np.ones_like(gx)]); nm /= np.linalg.norm(nm, axis=2, keepdims=True)
    Image.fromarray((np.dstack([light * .62, small(I[1], .8), hem]).clip(0, 1) * 255).astype(np.uint8)).save(f"{site}/people/{name}_cut.jpg", quality=92, subsampling=0); Image.fromarray((nm * 127 + 128).astype(np.uint8)).save(f"{site}/people/{name}_cutn.jpg", quality=92)
    # ---- skin: the pictures of face.py
    def photo(path, size=1024): return np.asarray(Image.open(path).resize((size, size), Image.LANCZOS)).astype(np.float32) / 255
    hd3, hn, cards = face.look(name, K["avatar"], ear_y); save = lambda a, to, **k: Image.fromarray((a * 255).astype(np.uint8)).save(f"{site}/people/{name}_{to}", **k); save(hd3, "head.jpg", quality=92); save(hn, "headn.jpg", quality=92); cheek = face.cheek(hd3)
    if S["hair"].k: save(cards, "hair.png")
    bc = photo(glob.glob(U + "*body_color.tga")[0]); hu = D["under_uv"][np.isin(D["under_mat"], [i for i, m in enumerate(um) if "body" in m]) & (abs(V2[ub].mean(1)[:, 0]) > np.quantile(abs(V2[ub].mean(1)[:, 0]), .85))].reshape(-1, 2); hu = np.c_[(1 - hu[:, 1]) * 1023, hu[:, 0] * 1023].astype(int) % 1024; mean = np.median(bc[hu[:, 0], hu[:, 1], :3], 0); Image.fromarray(((bc[..., :3] * cheek * .93 / mean).clip(0, 1) * 255).astype(np.uint8)).save(f"{site}/people/{name}_skin.jpg", quality=90); Image.open(glob.glob(U + "*body_normal.tga")[0]).convert("RGB").resize((1024, 1024), Image.LANCZOS).save(f"{site}/people/{name}_skinn.jpg", quality=90)
    # ---- one file
    X = np.array(allx, np.float32); mean = X.mean(0); Z = (X - mean).reshape(F, -1); ev, U_ = np.linalg.eigh((Z @ Z.T).astype(np.float64)); o_ = np.argsort(-ev); U_ = U_[:, o_]; ways = (U_.T @ Z); left_ = np.sqrt(np.maximum(ev[o_][::-1].cumsum()[::-1], 0) / (F * o)); n_ways = int(np.searchsorted(-left_, -.0011)) + 1      # so many ways of changing that the points lie right to about a millimetre
    U_, ways = U_[:, :n_ways], ways[:n_ways].reshape(n_ways, o, 3); fine = .0010 / np.maximum(abs(U_).max(0), 1e-9) / np.sqrt(n_ways) * 1.6; code = np.round(ways / fine[:, None, None]); back = np.einsum("fk,kpi->fpi", U_ * fine, code) + mean; err = np.linalg.norm(back - X, axis=2); wide = [bool(abs(c).max() > 127) for c in code]
    blob = []; off = 0; head = dict(name=name, points=o, moments=F, size=K.get("size", 1), silk=W.get("silk", 0), acts=table, stride=float(np.linalg.norm(D["stride"])), seconds=first["walk"]["seconds"], parts={})
    def put_(a):
        nonlocal off
        a = np.ascontiguousarray(a); raw = a.tobytes(); raw += b"\0" * (-len(raw) % 4); blob.append(raw); s = off; off += len(raw); return s
    order = lambda c: np.ascontiguousarray(c.T)                                    # all x, then all y, then all z: packs better
    head["mean"] = put_(mean.astype(np.float32)); head["mix"] = put_((U_ * fine).astype(np.float32)); head["ways"] = [[put_(order(c).astype(np.int16 if w else np.int8)), int(w)] for c, w in zip(code, wide)]; head["same"] = put_(same.astype(np.uint32))
    UV = np.concatenate([np.concatenate(s.uv) for s in S.values() if s.k]); C = np.concatenate([np.concatenate(s.c) for s in S.values() if s.k]); C[:, 3] = ao; C[S["cloth"].at:S["cloth"].at + S["cloth"].k, 0] /= 8; head["uv"] = put_(UV.astype(np.float32)); head["c"] = put_(np.round(C.clip(0, 1) * 255).astype(np.uint8)); G = np.zeros((o, 2), np.float32); G[S["cloth"].at:S["cloth"].at + S["cloth"].k] = np.concatenate(grain); G[S["things"].at:S["things"].at + S["things"].k] = np.concatenate(marks); head["grain"] = put_(G)
    for k, s in S.items():
        if s.k: t = np.concatenate(s.t) + s.at; head["parts"][k] = [put_(t.astype(np.uint32)), int(t.size), int(s.at), int(s.k)]
    raw = gzip.compress(b"".join(blob), 9); open(f"{site}/people/{name}.bin.gz", "wb").write(raw); json.dump(head, open(f"{site}/people/{name}.json", "w")); print(name, "triangles", {k: v[1] // 3 for k, v in head["parts"].items()}, "points", o, "moments", F, "ways", n_ways, "off by (mm)", round(1000 * err.mean(), 2), "worst of a thousand", round(1000 * float(np.quantile(err, .999)), 1), "MB", round(off / 1e6, 1), "packed", round(len(raw) / 1e6, 1))


if __name__ == "__main__": main(*sys.argv[1:4])
