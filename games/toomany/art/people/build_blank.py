"""The ghost's own head: nobody's face.  python build_blank.py stand_in ROBE.pkl OUT, or vanish ROBE.npz OUT"""
import json
import os
import pickle
import sys

import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

import moves as M
from build import HERE, Head, collars, eyes, hairline, one, robe_weights, scalp
from build_player import NAMES, PARENT, SIZE, Rig, fingers, game, limb
from dress import _which, frame, lighter, openness, tangent
from fast import Place, _cells, _fbm
from flesh import Skin
from glb import Glb
from hair import bands, fall, scalp_points
from human import Human
from paint import bleed, hexc, over, save, step
from paint_parts import hand_uv
from scan import EAST, Scan, triangles
from skull import pulled
from tailor import normals
from who import PLAYER, STAND_IN


class Seat:
    """puts points of a scanned head (metres from between its eyes) where they are on the body, as Head does for its own"""
    def __init__(s, head, robe): s.h, s.robe = head, robe
    def __call__(s, v, P):
        h = s.h; k = step(-.085, -.150, P[:, 2] - .25 * np.clip(P[:, 1], 0, .1))[:, None]; x = (v @ h.R.T * h.k + h.at) * (1 - k) + (v * h.k + h.at) * k; X, N = s.robe; t = cKDTree(X); low = np.flatnonzero(P[:, 2] < -.115)
        for _ in range(3): d, j = t.query(x[low]); a = ((x[low] - X[j]) * N[j]).sum(1) + .007; m = (a > 0) & (d < .035); x[low[m]] -= N[j[m]] * a[m][:, None]
        return x
    def weights(s, P): k = step(-.085, -.150, P[:, 2] - .25 * np.clip(P[:, 1], 0, .1))[:, None]; c = step(-.12, -.18, P[:, 2])[:, None]; n = len(P); return one(n, "head") * (1 - k) + (one(n, "neck") * (1 - c) + one(n, "chest") * c) * k


def slopes(h, S, m, rough, n, uv_low, x_low, n_low, t_low, uv, tris, n_fine, slope=1.5):      # painted relief, and the shape the light mesh has lost, as slopes along the texture (as build.surface)
    gy, gx = np.gradient(h); lx = np.linalg.norm(np.gradient(S, axis=1), axis=2); ly = np.linalg.norm(np.gradient(S, axis=0), axis=2); s = np.stack([-gx / np.maximum(lx, 2e-5), gy / np.maximum(ly, 2e-5)], -1); px = np.stack([uv_low[:, 0] * n - .5, (1 - uv_low[:, 1]) * n - .5], 1); w = _which(px, t_low, n); T, B = frame(x_low, uv_low, t_low); lo, hi = Place(uv_low, t_low, n, n_low), Place(uv, tris, n, n_fine); k = lo.m & hi.m & (w >= 0); d = tangent(lo.at[0], hi.at[0], T, B, np.maximum(w, 0)); d[~k] = 0; s = np.clip(s, -2, 2) + np.clip(d, -1.2, 1.2); s[~m] = 0
    return np.stack([bleed(np.clip(s[..., 0] / slope * .5 + .5, 0, 1).astype(np.float32), m), bleed(np.clip(s[..., 1] / slope * .5 + .5, 0, 1).astype(np.float32), m), bleed(np.clip(rough, .05, 1).astype(np.float32), m)], -1)


class Dead:
    """Skin without blood. calm: smooth, cold, a little wet. drawn: pulled over the bone until it is white there and dark where nothing is behind it"""
    def __init__(s, M_, uv, d, n=2048):
        s.n = n; s.pl = Place(uv, M_.t, n, M_.P / 1000, d["calm"] / 1000, d["wail"] / 1000, d["hollow1"][:, None], d["hollow2"][:, None], np.clip(d["gap2"], 0, 30)[:, None], d["bare"][:, None]); s.m = s.pl.m; s.P, s.A, s.B, u1, u2, gap, bare = s.pl.at; s.u1, s.u2, s.gap, s.bare = (np.clip(a[..., 0], 0, 99) for a in (u1, u2, gap, bare)); s.P2 = s.A * .5 + s.B * .5      # patterns lie on the calm skin, half way to the drawn one, so that neither is stretched too far
    def f(s, size, k, o=4, Q=None): return s.pl.fbm(size, k, o, s.A if Q is None else Q)
    def base(s):
        f = s.f; big, mid, fine = f(.034, 1), f(.009, 2), f(.0018, 3, 3); front = step(.030, .0, s.P[..., 1]); c = np.tile(hexc("#a5a59c"), (s.n, s.n, 1)).astype(np.float32); c *= (1 + .16 * (big - .5) + .12 * (mid - .5) + .10 * (fine - .5))[..., None]
        c = over(c, hexc("#8a8c93"), .55 * step(.46, .66, f(.027, 4))); c = over(c, hexc("#a99a86"), .45 * step(.52, .70, f(.040, 5))); c = over(c, hexc("#8b6f74"), .34 * step(.52, .72, f(.016, 6)))      # it lay in the damp: grey, yellow and dull violet stains
        vein = lambda size, k, w: np.exp(-(np.abs(f(size, k, 4) - .5) / w) ** 2); where = step(.40, .58, f(.045, 7)); v = np.clip(vein(.036, 8, .0060) + .75 * vein(.017, 9, .0075), 0, 1) * (.15 + .85 * where) * front; v = gaussian_filter(v, 1.2); c = over(c, hexc("#4b4f6c"), v * .50); red = vein(.0060, 10, .010) * step(.50, .70, f(.020, 11)) * front; c = over(c, hexc("#7c3b40"), red * .32)
        a, b, w = _cells(np.ascontiguousarray(s.A.reshape(-1, 3)), s.m.ravel(), .0014, .0014, .0014, 31); pore = step(.36, .08, a.reshape(s.m.shape)) * (.3 + .7 * w.reshape(s.m.shape)); a2, b2, _ = _cells(np.ascontiguousarray((s.A + (f(.004, 12, 2)[..., None] - .5) * .003).reshape(-1, 3)), s.m.ravel(), .0019, .0019, .0013, 32); net = step(.13, 0, (b2 - a2).reshape(s.m.shape)); c *= (1 - .14 * pore - .05 * net)[..., None]
        h = -4.0e-5 * pore - 1.8e-5 * net + 7e-5 * v + 1.3e-4 * (f(.0050, 13, 3) - .5) + 2.5e-5 * (f(.0008, 14, 2) - .5); r = .46 + .10 * (mid - .5) + .07 * (fine - .5) + .08 * pore - .12 * step(.52, .70, f((.010, .010, .030), 15, 3)); s.front, s.v, s.pore, s.net = front, v, pore, net; return c, r, h
    def calm(s):
        c, r, h = s.base(); c = over(c, hexc("#4a4650"), .50 * s.u1 ** 1.2); scar = np.exp(-(np.abs(s.f((.020, .020, .0032), 16, 3) - .5) / .020) ** 2) * s.u1; h = h - 6e-5 * scar; return c, r, h
    def drawn(s):
        c, r, h = s.base(); g, u = s.gap, s.u2; z = s.B[..., 2]; part = np.where(z > -.022, .80, np.where(z > -.060, .30, 1.0)); full = 1 - step(0, .05, u); tight = step(1.3, .2, g) * s.front * full; near = step(5, 1.5, g) * s.front * full; row = np.exp(-(((z + .062) / .014) ** 4)) * step(.034, .026, np.abs(s.B[..., 0])) * s.front + step(-.105, -.118, z) * step(.030, .022, np.abs(s.B[..., 0])) * s.front
        c = over(c, hexc("#cfcabb"), .60 * tight + .08 * near); c = over(c, hexc("#3f3035"), np.clip(row, 0, 1) * full * step(.35, 1.5, g) * step(6, 2.5, g) * .62); r = r - .13 * tight                                           # no blood where the bone presses, shade between the teeth
        hole = step(.02, .75, u) ** .8 * part; ver = s.f((.0036, .03, .045), 17, 3, s.B); cord = np.exp(-(np.abs(s.f((.0095, .05, .40), 23, 2, s.B) - .5) / .034) ** 2) * step(.03, .20, u) * step(-.072, -.080, z); fine = np.abs(s.f((.0011, .02, .014), 18, 3, s.B) - .5) * 2
        skin_ = over(np.tile(hexc("#6b4644"), (s.n, s.n, 1)), hexc("#3a2229"), step(.40, .62, ver)); c = over(c, skin_, np.clip(hole * 1.15, 0, 1) * .88); c = over(c, hexc("#0d0709"), step(.45, 1.0, u) * .30 * part); vein = np.exp(-(np.abs(s.f(.013, 19, 4, s.B) - .5) / .010) ** 2) * step(.02, .2, u) * part; c = over(c, hexc("#7a2a2c"), vein * .40); c = over(c, hexc("#a88479"), cord * .55); r = r - .20 * hole      # thin and wet: what is behind it is dark, cords of it hold the jaw
        line = step(.22, .02, fine) * step(.02, .15, u) * part; h = h + 2.2e-4 * (ver - .5) * hole - 7e-5 * line + 7e-4 * cord; edge = np.exp(-((u - .06) / .05) ** 2) * s.front * part; c = over(c, hexc("#8d5a55"), .34 * edge); rays = np.abs(s.f((.0035, .05, .0035), 20, 3, s.B) - .5) * 2; c *= (1 - .18 * step(.16, .02, rays) * near * (1 - tight))[..., None]
        tear = np.clip(.66 * u + .50 * s.f((.0036, .03, .050), 21, 4, s.B) + .12 * (s.f(.004, 22, 3, s.B) - .5) - .42 * cord, 0, 1); s.tear = np.where((z < -.070) & (u > .03), np.clip((tear - .35) / .65, 0, 1), 0); return c, r, h


def blank_face(g, M_, d, seat, scan, out, tag, keep=11000, n=2048, name="face", roots=True, first=None):
    """writes the mesh with its extra shape (wail) and the two pairs of textures. first: a living face the mesh starts from (another shape: gone)"""
    v, P, uv, q, idx = scan.part("M_Face"); at = np.full(len(scan.v), -1); at[idx[::-1]] = np.arange(len(idx))[::-1]; uv = M_.fine(np.stack([np.bincount(M_.g, uv[at[M_.use], i]) / M_.c for i in range(2)], 1)); P = M_.P / 1000; t = M_.t; long = np.max([np.linalg.norm(uv[t[:, i]] - uv[t[:, (i + 1) % 3]], axis=1) for i in range(3)], 0); print("across a seam", (long > .06).sum())
    A, B = (seat(d[k] / 1000, P) for k in ("calm", "wail")); nA, nB = normals(A, t), normals(B, t); o = (P[:, 2] < -.140) & (np.hypot(P[:, 0], P[:, 1] - .075) > .074); show = t[~o[t].all(1)]; low = lighter(A, nA, show, keep, extra=[nB, (B - A) * 6], weight=.5); us = np.unique(low); mp = np.full(len(A), -1); mp[us] = np.arange(len(us)); shapes = {"wail": (game(B[us] - A[us]) * SIZE, game(nB[us] - nA[us]))}; g.mesh(name, game(A[us]) * SIZE, game(nA[us]), mp[low], seat.weights(P[us]), uv[us], None, shapes); print(name, len(low), len(us), flush=True)
    d["bare"] = np.zeros(len(P)); s = Dead(M_, uv, d, n)
    for k, f, x_, n_, S in (("a", s.calm, A, nA, s.A), ("b", s.drawn, B, nB, s.B)):
        c, r, h = f()
        if roots: w = type("S", (), {})(); w.P = s.P; w.c, w.r, w.h = c, r, h; w.fbm = lambda size, k_, o_=4, q_=None: s.pl.fbm(size, k_, o_, q_); scalp(w, bare=1); c, r, h = w.c, w.r, w.h
        c = bleed(np.clip(c, 0, 1).astype(np.float32), s.m); save(f"{out}/{tag}_{k}_c.webp", c, True, quality=90, method=3)
        save(f"{out}/{tag}_{k}_n.webp", slopes(h, S, s.m, r, n, uv[us], x_[us], n_[us], mp[low], uv, t, n_), quality=90, method=3)
    return s, A, B, t, uv


def inside(g, scan, d, seat, sizes=(5200, 1200)):                                       # teeth, gums and the dark behind them, as they stand when the jaw hangs: nobody sees them before the skin tears
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    v = scan.v * 1000; w = v.copy(); fa = triangles(scan.quads("M_Teeth", "M_GumsTongue")[0]); e = np.concatenate([fa[:, [0, 1]], fa[:, [1, 2]]]); lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(v), len(v))))[1]; mid = np.bincount(lab, scan.P[:, 2]) / np.bincount(lab); low = mid[lab] < -.0705; k = np.where(np.isin(np.arange(len(v)), scan.quads("M_GumsTongue")[0]), step(-.066, -.076, scan.P[:, 2]), low)[:, None]; w = v * (1 - k) + (v @ d["jawR"].T + d["jawT"]) * k
    for name, mats, keep in (("teeth", "M_Teeth", sizes[0]), ("gums", "M_GumsTongue", sizes[1])):
        f = scan.quads(mats)[0]; u = np.unique(f[f >= 0]); no = np.full(len(v), -1); no[u] = np.arange(len(u)); t = no[triangles(f)]
        x = seat(w[u] / 1000, scan.P[u]); n = normals(x, t); ao = openness(x, n, [(x, t)], 60, 700, .001); lt = lighter(x, n, t, keep, weight=.4); us = np.unique(lt); g.mesh(name, game(x[us]) * SIZE, game(n[us]), np.searchsorted(us, lt), one(len(us), "head"), np.zeros((len(us), 2)) + .5, np.stack([ao[us], 0 * ao[us], 0 * ao[us]], 1))


def shade(M_, uv, A, B, t, soup, s, out, tag, n=512):                              # how open every place is, with hair and cloth in the way; green: when the skin tears there
    for k, X in (("a", A), ("b", B)): o = openness(X, normals(X, t), [(X, t), *soup], 160, 900, .003); pl = Place(uv, t, n, o[:, None]); r = bleed(pl.at[0], pl.m)[..., 0]; g = s.tear.reshape(n, s.n // n, n, s.n // n).mean((1, 3)) if k == "b" else r * 0; r = np.maximum(r, .40 * step(0, .12, bleed(s.u2.reshape(n, s.n // n, n, s.n // n).mean((1, 3)).astype(np.float32), pl.m))) if k == "b" else r; save(f"{out}/{tag}_{k}_o.webp", np.stack([r, bleed(g.astype(np.float32), pl.m), r * 0], -1), quality=92, method=3)


def hair(g, head, scan, solid, soup, rng, sheets=((150, .0022, .019, 16), (150, .0050, .012, 18), (90, .0085, .006, 18)), loose=7):
    """soaked, parted, hanging down both sides of the face like a curtain; a few threads stick to the skin"""
    T = triangles(scan.quads("M_Face", "M_BackHead")[0]); parts = []
    def locks(root, way, long, lift, wide, seg, twist=.3, wave=.03, weight=.42, thin=False):
        X, N = fall(root + 0, way @ head.R.T, solid, long, rng, lift=lift, wave=wave, weight=weight); b = bands(X, N, wide, seg, 8, rng, twist); u = b[3]; tile = np.floor(u[:, 0] * 8); u[:, 0] = (u[:, 0] * 8 - tile + (5 + tile % 3 if thin else tile % 3)) / 8; parts.append(b)
    for layer, (count, lift, wide, seg) in enumerate(sheets):
        root, P = scalp_points(head.x, scan.P, T, count, rng, lambda p: hairline(p) - (.004 if layer < 2 else -.001)); side = np.sign(P[:, 0] - .004 + rng.normal(0, .0015, count)); fwd = step(.05, -.01, P[:, 1]); way = np.stack([side * (.9 - .35 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)) * (.12 + .88 * step(.085, .035, P[:, 1])) + rng.normal(0, .10, count) * step(.03, .08, P[:, 1]), .30 - .20 * fwd + rng.normal(0, .10, count), .10 - .9 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)], 1); locks(root, way, rng.uniform(.62, .84, count) * (1 - .10 * fwd), lift + rng.uniform(0, .003, count), wide * rng.uniform(.75, 1.25, count), seg, .18 if layer < 2 else .5, thin=layer == 2)
    root, P = scalp_points(head.x, scan.P, T, 900, rng, lambda p: hairline(p) - .001); k = np.flatnonzero((P[:, 1] < .03) & (np.abs(P[:, 0]) < .055))[:loose]; way = np.stack([rng.uniform(-.6, .6, len(k)), -np.ones(len(k)) * .7, np.full(len(k), .2)], 1); locks(root[k], way, rng.uniform(.20, .55, len(k)), np.full(len(k), .0012), rng.uniform(.003, .006, len(k)), 22, .5, wave=.13, weight=.55, thin=True)
    V = np.concatenate([p[0] for p in parts]); N = np.concatenate([p[1] for p in parts]); uv = np.concatenate([p[3] for p in parts]); off = np.cumsum([0] + [len(p[0]) for p in parts]); tr = np.concatenate([p[4] + o for p, o in zip(parts, off)]); r = V - (head.at + head.R @ [0, .067, -.02]); r[:, 2] *= .4; r /= np.linalg.norm(r, axis=1, keepdims=True); N = N * .6 + r * .6; N /= np.linalg.norm(N, axis=1, keepdims=True); ao = openness(V, N, [(V, tr), *soup], 100, 900, .002); z = np.clip((head.at[2] - .16 - V[:, 2]) / .18, 0, 1); w = one(len(V), "head") * (1 - z)[:, None] + one(len(V), "chest") * z[:, None]; g.mesh("hair", game(V) * SIZE, game(N), tr, w, uv, np.stack([ao, z, 0 * z], 1)); print("hair", len(tr), flush=True); return V, tr


def stand_in(robe, out):
    os.makedirs(out, exist_ok=True); H = Human(STAND_IN); rig = Rig(H, M.HANG); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); r = pickle.load(open(robe, "rb")); x, N, tris = r["high"]; scan, M_, d = pulled("stand_in"); plain = Scan(np.load(f"{HERE}/fit.npz")["stand_in"], {}, EAST); head = Head(scan, rig, (x, N)); seat = Seat(head, (x, N)); wt = robe_weights(r["pattern"], r["part"]); g.mesh("robe", game(r["x"]) * SIZE, game(r["n"]), r["tris"], wt, r["uv"])
    wear = r["wear"].copy(); hi = Place(r["uv"], r["tris"], 2048, r["x"]); Zr = hi.at[0][..., 2]; f = lambda s_, k, o=4: hi.fbm(s_, k, o); up = step(.95, .25, Zr + .30 * (f(.16, 5) - .5) + .10 * (f(.03, 6) - .5)); drip = step(.52, .66, f((.018, .018, .30), 7)) * step(.7, 1.45, Zr); wet = np.clip(up + .75 * drip, 0, 1); wear[..., 0] *= 1 - .60 * wet; wear[..., 1] = np.clip(wear[..., 1] + .55 * step(.75, .10, Zr + .22 * (f(.09, 8) - .5)) + .35 * step(.55, .7, f(.12, 9)), 0, 1); save(f"{out}/stand_in_robe_n.webp", r["detail"], quality=90, method=2); save(f"{out}/stand_in_robe_d.webp", wear, quality=85, method=2); collars(g, rig, Head(plain, rig, (x, N)), (x, N), r["edge"] if "edge" in r else np.load("/home/user/w/g2.npz")["edge"], "R")
    s, A, B, t, uv = blank_face(g, M_, d, seat, scan, out, "stand_in_face"); inside(g, scan, d, seat)
    bk = Skin(scan, ("M_BackHead",), (1, 0), 1024, 1); bk.living(tone="#a9b4b6", age=.2, beard=0, brows=0, blood=.05); bk.c = bk.c * .6 + hexc("#8f989c") * .3; scalp(bk, bare=1); i, tb, uvb, n = head.part(g, "back", ("M_BackHead",), (1, 0), 2500); from build import surface; save(f"{out}/stand_in_back_c.webp", bleed(np.clip(bk.c, 0, 1), bk.m), True, quality=88, method=2); save(f"{out}/stand_in_back_n.webp", surface(bk, head, tb, uvb, n, i), quality=86, method=2); print("skin", flush=True)
    bu = np.unique(triangles(scan.quads("M_BackHead")[0])); solid = (np.concatenate([A, head.x[bu], x]), np.concatenate([normals(A, t), head.n[bu], N])); V, tr = hair(g, head, scan, solid, [(A, t), (head.x, triangles(scan.quads("M_BackHead")[0])), (x, tris)], np.random.default_rng(7)); soup = [(x, tris), (V, tr), (head.x, triangles(scan.quads("M_BackHead")[0]))]; shade(M_, uv, A, B, t, soup, s, out, "stand_in_face")
    turn = {**M.turns(H, M.HANG), **fingers(H, "R", (16, 24, 20), 6), **fingers(H, "L", (10, 30, 26), 4)}; hv = H.skin(H.pose(turn)); lower = H.W[:, [i for i, b in enumerate(H.order) if any(q in b for q in ("wrist", "finger", "metacarpal", "lowerarm02", "lowerarm01"))]].sum(1); Fm = H.pose(turn)
    for q in ("L", "R"):                                                          # hands that hang too low
        el, wr, tip = ((Fm[b] @ np.r_[H.head(b), 1])[:3] for b in (f"lowerarm01.{q}", f"wrist.{q}", f"finger3-3.{q}")); m = (hv[:, 0] > .1) if (wr[0] > 0) else (hv[:, 0] < -.1); m &= lower > .3; dr = (tip - wr) / np.linalg.norm(tip - wr); fo = (wr - el) / np.linalg.norm(wr - el); a = np.clip(((hv - el) @ fo) / np.linalg.norm(wr - el), 0, 1); b = np.clip((hv - wr) @ dr, 0, 1); hv = hv + (m * (a * .10))[:, None] * fo * 1.6 + (m * (b * .35 + np.clip(b - .075, 0, 1) * .95))[:, None] * dr
    limb(g, H, "hands", [i for i in H.faces("body") if lower[H.f[i]].min() > .55], hv, rig.G, lambda k: np.clip(hand_uv(H.vt[k[:, 1]]), .004, .996)); ho = openness(head.x, head.n, [(head.x, head.tris), *soup[:2]], 120, 900, .003); v, P, uv_, q, i = scan.part("M_BackHead", offset=(1, 0)); pl = Place(uv_, triangles(q), 256, ho[i]); save(f"{out}/stand_in_back_o.webp", bleed(pl.at[0], pl.m), quality=90)
    json.dump(dict(size=SIZE, robe=r["size"].tolist(), bones=NAMES, poses={}, eye=(game(head.at) * SIZE).round(4).tolist()), open(f"{out}/stand_in.json", "w")); g.save(f"{out}/stand_in.glb"); print("done")


def vanish(robe, out):
    """A friend's living face that goes away: shut (the eyes close), then gone (nothing is left). It is worn by the friend of build.py in place of its own face"""
    from build import calm as straight
    from skull import split
    os.makedirs(out, exist_ok=True); H = Human(PLAYER); rig = Rig(H, M.STAND); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); cloth = straight(dict(np.load(robe))); x, tris = cloth["x"].astype(float), cloth["tris"]; N = normals(x, tris); who = np.load(f"{HERE}/fit.npz")["player"]; live = Scan(who, {}, EAST); shut = Scan(who, {"eyeBlink": 1.0, "mouthPress": .3}, EAST); _, M_, d = pulled("player"); head = Head(live, rig, (x, N)); seat = Seat(head, (x, N)); no = np.full(len(live.v), -1); no[M_.use] = np.arange(len(M_.use)); t0 = no[triangles(live.quads("M_Face")[0])]; t, e = split(t0, len(M_.use)); fine = lambda a: np.concatenate([a, (a[e[:, 0]] + a[e[:, 1]]) / 2])
    row = {(int(a), int(b)): M_.n0 + i for i, (a, b) in enumerate(np.sort(M_.mid, 1))}; ge = np.sort(M_.g[e], 1); to = np.concatenate([M_.g, [a if a == b else row.get((int(a), int(b)), int(a)) for a, b in ge]]); v, P0, uv0, q, idx = live.part("M_Face"); at = np.full(len(live.v), -1); at[idx[::-1]] = np.arange(len(idx))[::-1]; uv = fine(uv0[at[M_.use]]); P = fine(live.P[M_.use])      # to: which point of the sewn skin each point of the open face becomes
    X, S, C = seat(fine(live.v[M_.use]), P), seat(fine(shut.v[M_.use]), P), seat(d["calm"][to] / 1000, P); nX, nS, nC = (normals(a, t) for a in (X, S, C)); o = (P[:, 2] < -.140) & (np.hypot(P[:, 0], P[:, 1] - .075) > .074); show = t[~o[t].all(1)]; low = lighter(X, nX, show, 6500, extra=[nC, (C - X) * 6], weight=.5); us = np.unique(low); mp = np.full(len(X), -1); mp[us] = np.arange(len(us)); g.mesh("face", game(X[us]) * SIZE, game(nX[us]), mp[low], seat.weights(P[us]), uv[us], None, {"shut": (game(S[us] - X[us]) * SIZE, game(nS[us] - nX[us])), "gone": (game(C[us] - X[us]) * SIZE, game(nC[us] - nX[us]))}); print("face", len(low), flush=True)
    sk = Skin(live, n=2048, seed=9); sk.living(tone="#c99a7b", age=.30, beard=.45, brows=1.0, blood=.9); scalp(sk, bare=1); half = lambda a: a.reshape(1024, 2, 1024, 2, 3).mean((1, 3)); save(f"{out}/vanish_l_c.webp", half(bleed(np.clip(sk.c, 0, 1), sk.m)), True, quality=92, method=4); save(f"{out}/vanish_l_n.webp", half(slopes(sk.h, sk.S, sk.m, sk.r, 2048, uv[us], X[us], nX[us], mp[low], uv, t, nX)), quality=92, method=4)
    F = type("F", (), dict(t=t, P=P * 1000)); s = Dead(F, uv, {**{k: d[k][to] for k in ("calm", "wail", "hollow1", "hollow2", "gap2")}, "bare": np.zeros(len(P))}, 2048); c, r, h = s.calm(); w = type("W", (), {})(); w.P, w.c, w.r, w.h = s.P, c, r, h; w.fbm = lambda size, k_, o_=4, q_=None: s.pl.fbm(size, k_, o_, q_); scalp(w, bare=1); save(f"{out}/vanish_a_c.webp", half(bleed(np.clip(w.c, 0, 1).astype(np.float32), s.m)), True, quality=92, method=4); save(f"{out}/vanish_a_n.webp", half(slopes(w.h, s.A, s.m, w.r, 2048, uv[us], C[us], nC[us], mp[low], uv, t, nC)), quality=92, method=4)
    for k, Y, n_ in (("l", X, nX), ("a", C, nC)): ao = openness(Y, n_, [(Y, t), (x, tris)], 140, 900, .003); pl = Place(uv, t, 256, ao[:, None]); r = bleed(pl.at[0], pl.m)[..., 0]; save(f"{out}/vanish_{k}_o.webp", np.stack([r, 0 * r, 0 * r], -1), quality=92)
    back = head.R @ [0, .024, 0]; mesh = g.mesh; g.mesh = lambda name, v_, n_, t_, w_, u_: mesh(name, v_, n_, t_, w_, u_, None, {"gone": (np.tile(game(back[None]) * SIZE, (len(v_), 1)), 0 * n_)}); eyes(g, head, (0, -.03)); g.mesh = mesh
    v, P1, uv1, q, idx = live.part("M_EyeLashes", offset=(6, 0)); tl = triangles(q); a, b = seat(v, P1), seat(shut.v[idx], P1); n_ = np.tile(head.R @ [0, -.94, .34], (len(a), 1)); tl = lighter(a, n_, tl, 520, weight=.5); u = np.unique(tl); mesh("lash", game(a[u]) * SIZE, game(n_[u]), np.searchsorted(u, tl), one(len(u), "head"), uv1[u], None, {"shut": (game(b[u] - a[u]) * SIZE, 0 * n_[u]), "gone": (np.tile(game(back[None]) * SIZE, (len(u), 1)), 0 * n_[u])})
    json.dump(dict(size=SIZE, bones=NAMES, poses={}), open(f"{out}/vanish.json", "w")); g.save(f"{out}/vanish.glb"); print("done")


if __name__ == "__main__": {"stand_in": stand_in, "vanish": vanish}[sys.argv[1]](*sys.argv[2:4])
