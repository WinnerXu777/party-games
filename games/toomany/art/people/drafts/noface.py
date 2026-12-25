"""The Stand-In without a face.  python noface.py ROBE.npz OUT"""
import sys, os, json, pickle
sys.path.insert(0, '/home/user/party-games/games/toomany/art/people')
import numpy as np
from build import *
from flesh import Sheet, curve, edges
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import splu
from scipy.ndimage import gaussian_filter, distance_transform_edt, map_coordinates
from scipy.interpolate import griddata

robe, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); fit = np.load(f"{HERE}/fit.npz"); mm = .001
bump = lambda P, x, z, rx, rz, k=2.0: np.exp(-(np.abs((np.abs(P[:, 0]) - x * mm) / (rx * mm)) ** k + np.abs((P[:, 2] - z * mm) / (rz * mm)) ** k))


class Drum:
    """The face mesh with eyes and lips sewn shut, and the numbers to pull it tight"""
    def __init__(s, scan):
        s.q = scan.quads("M_Face")[0]; tri = triangles(s.q); s.use = np.unique(tri); no = np.full(len(scan.v), -1); no[s.use] = np.arange(len(s.use)); s.P = scan.P[s.use]; t = no[tri]; glue = np.arange(len(s.use)); s.lip = np.zeros(len(s.use)); cnt = {}
        for f in t:
            for i, j in ((0, 1), (1, 2), (2, 0)): k = (min(f[i], f[j]), max(f[i], f[j])); cnt[k] = cnt.get(k, 0) + 1
        for r in edges(s.q):
            if len(r) > 100: continue
            idx = no[np.array(r)]; a = s.P[idx]; lo, hi = idx[np.argmin(a[:, 0])], idx[np.argmax(a[:, 0])]; s_ = set(idx.tolist()); link = {}
            for (i, j), c in cnt.items():
                if c == 1 and i in s_ and j in s_: link.setdefault(i, []).append(j); link.setdefault(j, []).append(i)
            def chain(i, j):
                path = [i, j]
                while path[-1] != hi: path.append([k for k in link[path[-1]] if k != path[-2]][0])
                return path
            A, B = (chain(lo, k) for k in link[lo]); A, B = (A, B) if s.P[A[1:-1], 2].mean() > s.P[B[1:-1], 2].mean() else (B, A)      # A: upper rim
            for i in A[1:-1]: glue[i] = B[1:-1][int(np.argmin(np.abs(s.P[B[1:-1], 0] - s.P[i, 0])))]
            if a[:, 2].mean() < -.04: s.upper, s.lower = np.array(A[1:-1]), np.array(B[1:-1])
        s.rep, s.g = np.unique(glue, return_inverse=True); T = s.g[t]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 2] != T[:, 0])]; n = s.n = len(s.rep); s.c = np.bincount(s.g, minlength=n); s.Q = np.stack([np.bincount(s.g, s.P[:, i], n) / s.c for i in range(3)], 1); s.T = T
        e = np.unique(np.sort(np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1), axis=0); w = np.ones(len(e)); A = coo_matrix((np.r_[w, w], (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); s.L = diags(1 / np.asarray(A.sum(1)).ravel()) @ A - diags(np.ones(n)); s.seam = np.zeros(n, bool); s.seam[s.g[s.upper]] = True
    def tight(s, v, free, seam=.02):
        """v: the scan's points. free: 0..1, how little of the old shape is kept"""
        X = v[s.use]; Y = np.stack([np.bincount(s.g, X[:, i], s.n) / s.c for i in range(3)], 1); W = np.where(free > 0, (1 - free) * .02 + seam * s.seam, 1e4); M = splu((s.L.T @ s.L + diags(W)).tocsc()); return np.stack([M.solve(W * Y[:, i]) for i in range(3)], 1), Y


def front_of(scan, *mats, res=.00025, box=(-.036, .036, -.135, -.035)):          # how far forward the teeth stand, seen from the front: a map of y over (x, z)
    f = triangles(scan.quads(*mats)[0]); v = scan.v; w, h = int((box[1] - box[0]) / res), int((box[3] - box[2]) / res); Z = np.full((h, w), .2); p = v[f]
    for t in p:
        x, z = (t[:, 0] - box[0]) / res, (t[:, 2] - box[2]) / res; x0, x1, z0, z1 = int(max(x.min(), 0)), int(min(x.max() + 1, w - 1)), int(max(z.min(), 0)), int(min(z.max() + 1, h - 1))
        if x1 < x0 or z1 < z0: continue
        gx, gz = np.meshgrid(np.arange(x0, x1 + 1), np.arange(z0, z1 + 1)); d = (z[1] - z[2]) * (x[0] - x[2]) + (x[2] - x[1]) * (z[0] - z[2])
        if abs(d) < 1e-9: continue
        a = ((z[1] - z[2]) * (gx - x[2]) + (x[2] - x[1]) * (gz - z[2])) / d; b = ((z[2] - z[0]) * (gx - x[2]) + (x[0] - x[2]) * (gz - z[2])) / d; c = 1 - a - b; k = (a >= -.01) & (b >= -.01) & (c >= -.01); y = a * t[0, 1] + b * t[1, 1] + c * t[2, 1]; s = Z[z0:z1 + 1, x0:x1 + 1]; s[k] = np.minimum(s[k], y[k])
    at = lambda x, z, M: map_coordinates(M, [(z - box[2]) / res, (x - box[0]) / res], order=1, mode="constant", cval=.2); return Z, at, res


def shape(ex, jaw, gape=0.0, seed=3):
    """one state of the skin. jaw: how far it is dropped; gape: how far the skin has torn"""
    sc = Scan(fit["stand_in"], ex, EAST); D = Drum(sc); Q = D.Q; P = Q; face = (Q[:, 1] < .03)
    free = np.zeros(D.n)
    for x, z, rx, rz, k in ((31, 1, 30, 24, .9988), (0, -72, 42, 34, 1.0), (0, -34, 28, 30, .9992)): d = np.sqrt(((np.abs(Q[:, 0]) - x * mm) / (rx * mm)) ** 2 + ((Q[:, 2] - z * mm) / (rz * mm)) ** 2); free = np.maximum(free, k * (d < 1) * face)
    Z, Y = D.tight(sc.v, free)
    y = Z[:, 1].copy(); hollow = lambda *a, **k: bump(Q, *a, **k) * face
    y += mm * (15.0 * hollow(32, 0, 17, 14, k=2.6) + 6.0 * hollow(60, 26, 15, 22) + 11.0 * hollow(47, -50, 15, 25) - 3.0 * hollow(50, -21, 16, 8) - 2.6 * hollow(24, 21, 26, 6) + 8.5 * hollow(5, -39, 7.5, 11, k=2.4) - 2.5 * hollow(0, -14, 6, 16) + 3.0 * hollow(26, -92, 12, 14)); Z[:, 1] = y; Z[:, 0] *= 1 - .07 * step(-.02, -.09, Q[:, 2]) * face
    Tm, at, res = front_of(sc, "M_Teeth"); skin = gaussian_filter(np.where(Tm < .15, Tm, np.nan_to_num(Tm)), 2); rows = Tm < .15
    # between the two rows nothing holds the skin: it is sucked in
    zz = np.array([[-.0555], [0]]); teeth = sc.v[np.unique(sc.quads("M_Teeth")[0])]; up_t = teeth[(sc.P[np.unique(sc.quads("M_Teeth")[0]), 2] > -.0735)]; lo_t = teeth[(sc.P[np.unique(sc.quads("M_Teeth")[0]), 2] <= -.0735)]; edge_u = np.percentile(up_t[(np.abs(up_t[:, 0]) < .012) & (up_t[:, 1] < np.percentile(up_t[:, 1], 30)), 2], 3); edge_l = np.percentile(lo_t[(np.abs(lo_t[:, 0]) < .012) & (lo_t[:, 1] < np.percentile(lo_t[:, 1], 30)), 2], 97); mid = (edge_u + edge_l) / 2; half = max((edge_u - edge_l) / 2, .001); print("teeth rows", edge_u, edge_l, "gap mm", 2000 * half)
    wide = .024; q = np.sqrt(np.clip((Z[:, 0] / wide) ** 2, 0, 9) + ((Z[:, 2] - mid) / (half + .002)) ** 2); inn = np.clip(1 - q ** 2, 0, 1) * face * (Z[:, 1] < .035); 
    ty = at(Z[:, 0], Z[:, 2], gaussian_filter(np.where(rows, Tm, .2), 0)); on = (ty < .1) & (np.abs(Z[:, 0]) < .030); Z[on, 1] = np.minimum(Z[on, 1], ty[on] - .0014); 
    for _ in range(3): Z[:, 1] += .5 * (D.L @ Z[:, 1]) * (free > .99) * (np.abs(Q[:, 2] + .072) < .03)
    Z[:, 1] += min(.026, .004 + half * .95) * inn ** .75; sc.sunk = np.zeros(len(sc.v)); sc.sunk[D.use] = inn[D.g]; V_ = Z[D.g]
    if gape:                                                                      # the seam gives way: both halves draw back to the teeth, in rags
        rng = np.random.default_rng(seed); X = V_; m = inn[D.g]; above = np.zeros(len(D.use)); dU = cKDTree(D.P[D.upper]).query(D.P)[0]; ring = D.P[:, 2] - np.interp(D.P[:, 0], np.sort(D.P[D.upper, 0]), D.P[D.upper][np.argsort(D.P[D.upper, 0]), 2]); sgn = np.where(ring >= -1e-5, 1.0, -1.0); sgn[D.lower] = -1; sgn[D.upper] = 1
        rag = np.interp(X[:, 0], np.linspace(-.03, .03, 26), gaussian_filter(rng.uniform(.35, 1.0, 26), .6)); g_ = gape * rag * np.clip(1 - (X[:, 0] / (wide * .92)) ** 2, 0, 1) ** .6; t = np.clip((X[:, 2] - mid) * sgn / half, 0, 1); t2 = np.where(m > 0, g_ + (1 - g_) * t, t); X[:, 2] = np.where(m > 0, mid + sgn * t2 * half, X[:, 2]); X[:, 1] += np.where(m > 0, -.008 * g_ * (1 - t), 0); V_ = X
    sc.v = sc.v.copy(); sc.v[D.use] = V_; sc.teeth = (Tm, at); sc.mid, sc.half = mid, half; return sc


blank = shape({"eyeBlink": 1.0, "jawOpen": .30, "cheekSquint": .3}, .3); wail = shape({"eyeBlink": 1.0, "jawOpen": 1.45, "browInnerUp": .5}, 1.4); torn = shape({"eyeBlink": 1.0, "jawOpen": 1.55, "browInnerUp": .5}, 1.4, gape=.92); H = Human(STAND_IN); rig = Rig(H, M.HANG); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); d = calm(dict(np.load(robe))); plain = Scan(fit["stand_in"], {}, EAST)
r = pickle.load(open("/home/user/w/gh/o/robe.pkl", "rb")); x, N, tris = r["high"]; head = Head(blank, rig, (x, N)); wt = robe_weights(r["pattern"], r["part"]); g.mesh("robe", game(r["x"]) * SIZE, game(r["n"]), r["tris"], wt, r["uv"])
wear = r["wear"].copy(); hi = Place(r["uv"], r["tris"], 2048, r["x"]); Zr = hi.at[0][..., 2]; fb = lambda s_, k, o=4: hi.fbm(s_, k, o); up_ = step(.95, .25, Zr + .30 * (fb(.16, 5) - .5) + .10 * (fb(.03, 6) - .5)); drip = step(.52, .66, fb((.018, .018, .30), 7)) * step(.7, 1.45, Zr); wet = np.clip(up_ + .75 * drip, 0, 1); wear[..., 0] *= 1 - .60 * wet; wear[..., 1] = np.clip(wear[..., 1] + .55 * step(.75, .10, Zr + .22 * (fb(.09, 8) - .5)) + .35 * step(.55, .7, fb(.12, 9)), 0, 1)
save(f"{out}/stand_in_robe_n.webp", r["detail"], quality=90, method=2); save(f"{out}/stand_in_robe_d.webp", wear, quality=85, method=2); collars(g, rig, Head(plain, rig, (x, N)), (x, N), d["edge"], "R")


def membrane(s, scan):
    """thin, cold, wet: what lies under it shows"""
    n0 = s.lip * 0; s.lid = n0 + .05; s.gap = n0 + .05; s.lip = n0; s.lipz = n0 - .02; s.living(tone="#a9b4b6", age=.10, beard=0, brows=0, blood=.05); x, z, ax, f = s.x, s.z, s.ax, s.front * (1 - s.ear); N = s.fbm; c, r_, h = s.c, s.r, s.h; c = c * .55 + hexc("#a7b1b4") * .45
    v_, _, uv_, q_, ix = scan.part("M_Face"); pl = Place(uv_, triangles(q_), s.n, v_, scan.sunk[ix][:, None]); S, sunk = pl.at; s.S = S; sunk = np.clip(sunk[..., 0] if sunk.ndim == 3 else sunk, 0, 1); s.sunk = sunk
    # the row of teeth under the skin
    Tm, at = scan.teeth; ty = gaussian_filter(np.where(Tm < .15, Tm, .03), 2.2); near = gaussian_filter((Tm < .15).astype(np.float32), 5); T_ = at(S[..., 0], S[..., 2], ty); K = np.clip(at(S[..., 0], S[..., 2], np.where(near > .02, near, 0)) , 0, 1) * step(.030, .024, np.abs(S[..., 0])) * (np.abs(z + .074) < .034); low = gaussian_filter(np.where(near > .3, ty, np.nan_to_num(ty)), 14); rel = at(S[..., 0], S[..., 2], low) - T_; tooth = np.clip(rel, -.0022, .0022) * np.clip(K * 1.4, 0, 1); h = h * .6 + 1.0 * tooth; 
    gaps = np.clip(-rel / .0010, 0, 1) * np.clip(K * 1.4, 0, 1); c = over(c, hexc("#4a3f45"), gaps * .55); c = over(c, hexc("#c9c4b0"), np.clip(rel / .0010, 0, 1) * np.clip(K * 1.3, 0, 1) * .35)
    # hollows: no flesh behind, so no light comes back
    sock = np.exp(-(((ax - .032) / .0185) ** 2 + ((z - .000) / .0150) ** 2) ** 1.4); nose = np.exp(-(((ax - .0045) / .0075) ** 2 + ((z + .039) / .0115) ** 2) ** 1.3); hol = np.clip(.95 * sock + .75 * nose, 0, 1); c = over(c, hexc("#15111a"), hol * (.72 + .3 * (s.mid - .5))); c = over(c, hexc("#241318"), np.clip(sunk * 1.25, 0, 1) * .84); c = over(c, hexc("#5b5a66"), .45 * np.exp(-((ax - .047) / .016) ** 2 - ((z + .050) / .025) ** 2) * f)
    # it is stretched: fine lines run towards whatever pulls
    def rays(cx, cz, r0, r1, num, k):
        dx, dz = x - cx, z - cz; rr = np.hypot(dx, dz * .9); a = np.arctan2(dz, dx); q = np.stack([np.cos(a) * num * .01, np.sin(a) * num * .01, rr * .10], -1).astype(np.float32); w = N((.0100, .0100, .010), k, 3, q); return (np.abs(w - .5) * 2) * step(r1, r0, rr) * step(r0 * .45, r0 * .8, rr)
    ten = rays(0, -.074, .024, .052, 9, 91) + .8 * rays(.032, 0, .017, .034, 7, 92) + .8 * rays(-.032, 0, .017, .034, 7, 93); lines = np.clip(1 - ten / .22, 0, 1) * np.clip(ten * 40, 0, 1); h = h - 3.0e-4 * lines * f; c *= (1 - .22 * lines * f)[..., None]; ver = N((.0016, .02, .020), 94, 3); h = h + sunk * 5e-4 * (ver - .5); c *= (1 - .35 * sunk * step(.55, .40, ver))[..., None]
    # what still runs under it
    vv = lambda sc_, k, w: np.exp(-(np.abs(N(sc_, k, 4) - .5) / w) ** 2); warp = step(.36, .60, N(.05, 97)); vein = np.clip(vv(.030, 95, .0065) + .7 * vv(.014, 96, .008), 0, 1) * (.35 + .65 * warp) * f * (1 - .6 * hol); c = over(c, hexc("#39364f"), vein * .58); h = h + .9e-4 * vein; fine_ = vv(.0055, 98, .012) * step(.5, .72, N(.018, 99)) * f; c = over(c, hexc("#6d3340"), fine_ * .42)
    blot = step(.52, .74, N(.024, 100)); c = over(c, hexc("#77778c"), blot * .34); c = over(c, hexc("#8f8f78"), step(.55, .8, N(.034, 102)) * .25)
    # where eyes and lips were: a line, healed over
    for cx, cz, w, k in ((.032, -.0035, .013, .8), (-.032, -.0035, .013, .8), (0, -.0725, .021, 1.0)): line = np.exp(-(((z - cz) - .10 * ((x - cx) ** 2) / w * (1 if cz > -.02 else -.4)) / .00055) ** 2) * step(w, w * .75, np.abs(x - cx)); h = h - 3.4e-4 * line * k; c = over(c, hexc("#4d3036"), line * .6 * k)
    r_ = .40 + .10 * (s.mid - .5) - .08 * step(.5, .7, N((.010, .010, .05), 101, 3)) + .05 * s.pore; s.c, s.r, s.h = np.clip(c, 0, 1), np.clip(r_, .14, 1).astype(np.float32), h; return s


def shapes_of(states, names, keep_idx=None):
    base = Head(blank, rig, (x, N)); res = {}
    for nm, sc in zip(names, states): h = Head(sc, rig, (x, N)); res[nm] = (h.x - base.x, h.n - base.n)
    return res


sk = membrane(Skin(plain, n=2048, seed=1), blank); scalp(sk, bare=1)
v, P, uv, q, idx = blank.part("M_Face"); X = head.x[idx]; t = triangles(q); o_ = (P[:, 2] < -.140) & (np.hypot(P[:, 0], P[:, 1] - .075) > .074); t = t[~o_[t].all(1)]; n = head.n[idx]; t = lighter(X, n, t, 15000, weight=.5); us = np.unique(t); mp = np.full(len(X), -1); mp[us] = np.arange(len(us)); sh = shapes_of([wail, torn], ["wail", "torn"]); sh = {k: (game(a[idx][us]) * SIZE, game(b[idx][us])) for k, (a, b) in sh.items()}
g.mesh("face", game(X[us]) * SIZE, game(n[us]), mp[t], head.w(idx)[us], uv[us], None, sh); sk.scan = blank; save(f"{out}/stand_in_face_c.webp", bleed(np.clip(sk.c, 0, 1), sk.m), True, quality=92, method=2); save(f"{out}/stand_in_face_n.webp", surface(sk, head, t, uv, n, idx), quality=90, method=2)
bk = Skin(blank, ("M_BackHead",), (1, 0), 1024, 1); bk.living(tone="#a9b4b6", age=.2, beard=0, brows=0, blood=.05); bk.c = bk.c * .6 + hexc("#8f989c") * .3; scalp(bk, bare=1); idx, t, uv, n = head.part(g, "back", ("M_BackHead",), (1, 0), 2500); save(f"{out}/stand_in_back_c.webp", bleed(np.clip(bk.c, 0, 1), bk.m), True, quality=88, method=2); save(f"{out}/stand_in_back_n.webp", surface(bk, head, t, uv, n, idx), quality=86, method=2); print("skin", flush=True)
for name, m in (("teeth", "M_Teeth"), ("gums", "M_GumsTongue")):                 # they stand as in the open mouth: closed, nobody sees them
    ht = Head(torn, rig, (x, N)); f = torn.quads(m)[0]; use = np.unique(f[f >= 0]); no = np.full(len(torn.v), -1); no[use] = np.arange(len(use)); tr = no[triangles(f)]; y = ht.x[use]; nn = normals(y, tr); ao = openness(y, nn, [(ht.x, ht.tris), (y, tr)], 90, 900, .001); lt = lighter(y, nn, tr, 6000, weight=.5); us = np.unique(lt); b = Head(blank, rig, (x, N)).x[use]; g.mesh(name, game(b[us] + [0, .004, 0]) * SIZE, game(nn[us]), np.searchsorted(us, lt), one(len(us), "head"), np.zeros((len(us), 2)) + .5, np.stack([ao[us], 0 * ao[us], 0 * ao[us]], 1), {"wail": (game(y[us] - b[us]) * SIZE, 0 * nn[us]), "torn": (game(y[us] - b[us]) * SIZE, 0 * nn[us])})

# hair: soaked, most of it in front
rng = np.random.default_rng(7); T = triangles(blank.quads("M_Face", "M_BackHead")[0]); uT = np.unique(T); solid = (np.concatenate([head.x[uT], x]), np.concatenate([head.n[uT], N])); parts = []; scan = blank
def locks(root_, way, long, lift, wide, seg, twist=.3, wave=.03, weight=.42, thin=False):
    Xh, Nh = fall(root_ + 0, way @ head.R.T, solid, long, rng, lift=lift, wave=wave, weight=weight); b = bands(Xh, Nh, wide, seg, 8, rng, twist); u = b[3]; tile = np.floor(u[:, 0] * 8); u[:, 0] = (u[:, 0] * 8 - tile + (4 + tile % 4 if thin else tile % 3)) / 8; parts.append(b)
for layer, (count, lift, wide, seg) in enumerate(((150, .0022, .019, 16), (150, .0050, .012, 18), (90, .0085, .006, 18))):
    root_, P = scalp_points(head.x, scan.P, T, count, rng, lambda p: hairline(p) - (.004 if layer < 2 else -.001)); side = np.sign(P[:, 0] - .010 + rng.normal(0, .0015, count)); fwd = step(.05, -.01, P[:, 1]); way = np.stack([side * (.9 - .35 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)) * (.12 + .88 * step(.085, .035, P[:, 1])) + rng.normal(0, .10, count) * step(.03, .08, P[:, 1]), .30 - .20 * fwd + rng.normal(0, .10, count), .10 - .9 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)], 1); locks(root_, way, rng.uniform(.62, .84, count) * (1 - .10 * fwd), lift + rng.uniform(0, .003, count), wide * rng.uniform(.75, 1.25, count), seg, .18 if layer < 2 else .5, thin=layer == 2)
for count, lift, wide, th in ((26, .003, .009, False), (30, .007, .005, True)):
    root_, P = scalp_points(head.x, scan.P, T, 900, rng, lambda p: hairline(p) - .001); k = np.flatnonzero((P[:, 1] < .045) & (np.abs(P[:, 0]) < .062)); k = k[(P[k, 0] > .022) | (P[k, 0] < -.046) | (rng.random(len(k)) < .06)][:count]; way = np.stack([.30 * P[k, 0] / .06 + rng.normal(0, .10, len(k)), -np.ones(len(k)), np.full(len(k), .25)], 1); locks(root_[k], way, rng.uniform(.42, .70, len(k)), lift + rng.uniform(0, .004, len(k)), wide * rng.uniform(.7, 1.3, len(k)), 18, .4, wave=.05, weight=.75, thin=th)
V = np.concatenate([p[0] for p in parts]); Nn = np.concatenate([p[1] for p in parts]); uv = np.concatenate([p[3] for p in parts]); off = np.cumsum([0] + [len(p[0]) for p in parts]); tr = np.concatenate([p[4] + o for p, o in zip(parts, off)]); round_n = V - (head.at + head.R @ [0, .067, -.02]); round_n[:, 2] *= .4; round_n /= np.linalg.norm(round_n, axis=1, keepdims=True); Nn = Nn * .6 + round_n * .6; Nn /= np.linalg.norm(Nn, axis=1, keepdims=True); ao = openness(V, Nn, [(V, tr), (head.x, head.tris), (x, tris)], 100, 900, .002); z = np.clip((head.at[2] - .16 - V[:, 2]) / .18, 0, 1); w = one(len(V), "head") * (1 - z)[:, None] + one(len(V), "chest") * z[:, None]; g.mesh("hair", game(V) * SIZE, game(Nn), tr, w, uv, np.stack([ao, z, 0 * z], 1)); print("hair", len(tr), flush=True)
# hands that hang too low
turn = {**M.turns(H, M.HANG), **fingers(H, "R", (16, 24, 20), 6), **fingers(H, "L", (10, 30, 26), 4)}; hv = H.skin(H.pose(turn)); lower = H.W[:, [i for i, b in enumerate(H.order) if any(s in b for s in ("wrist", "finger", "metacarpal", "lowerarm02", "lowerarm01"))]].sum(1); Fm = H.pose(turn)
for s_ in ("L", "R"):
    el, wr, tip = ((Fm[b] @ np.r_[H.head(b), 1])[:3] for b in (f"lowerarm01.{s_}", f"wrist.{s_}", f"finger3-3.{s_}")); m = (hv[:, 0] > .1) if (wr[0] > 0) else (hv[:, 0] < -.1); m &= lower > .3; dr = (tip - wr) / np.linalg.norm(tip - wr); fo = (wr - el) / np.linalg.norm(wr - el); a = np.clip(((hv - el) @ fo) / np.linalg.norm(wr - el), 0, 1); b = np.clip((hv - wr) @ dr, 0, 1); kn_ = np.clip(b - .075, 0, 1); hv = hv + (m * (a * .10))[:, None] * fo * 1.6 + (m * (b * .35 + kn_ * .95))[:, None] * dr
limb(g, H, "hands", [i for i in H.faces("body") if lower[H.f[i]].min() > .55], hv, rig.G, lambda k: np.clip(hand_uv(H.vt[k[:, 1]]), .004, .996))
soup = [(head.x, head.tris), (x, tris), (V, tr)]; ho = openness(head.x, head.n, soup, 160, 900, .003); json.dump(dict(size=SIZE, robe=r["size"].tolist(), bones=NAMES, poses={}, eye=(game(head.at) * SIZE).round(4).tolist()), open(f"{out}/stand_in.json", "w"))
for name, mats, offs, n in (("face", ("M_Face",), (0, 0), 512), ("back", ("M_BackHead",), (1, 0), 256)): v, P, uv, q, idx = scan.part(*mats, offset=offs); pl = Place(uv, triangles(q), n, ho[idx]); save(f"{out}/stand_in_{name}_o.webp", bleed(pl.at[0], pl.m), quality=90)
g.save(f"{out}/stand_in.glb"); print("done")
