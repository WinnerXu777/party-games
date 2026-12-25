"""Three versions of the Stand-In to choose from.  python ghosts.py a0|a1|b0|b1|c ROBE.npz OUTROOT"""
import sys, os, json, pickle
sys.path.insert(0, '/home/user/party-games/games/toomany/art/people')
import numpy as np
from build import *
from build import eyes as put_eyes
from flesh import Sheet, curve, edges
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import spsolve

which, robe, root = sys.argv[1:4]; out = f"{root}/{which}"; os.makedirs(out, exist_ok=True); kind = which[0]
F = np.load(f"{HERE}/fit.npz")["stand_in"]
EX = dict(a0={"eyeBlink": 1.0, "mouthClose": .0}, a1={"eyeBlink": 1.0, "jawOpen": 1.25, "mouthFunnel": .2, "browInnerUp": .6}, b0={"eyeWide": .3, "jawOpen": .35}, b1={"eyeWide": .9, "jawOpen": 1.5, "mouthFunnel": .25, "browInnerUp": .8, "mouthLowerDown": .3}, c={"eyeWide": 1.0, "mouthSmile": 1.3, "mouthStretch": .6, "mouthUpperUp": .75, "mouthLowerDown": .95, "jawOpen": .10, "cheekSquint": .3})[which]
scan = Scan(F, EX, EAST)


def smooth_over(scan, places, hold=0.0, inward=0.0):
    """The skin grows over eyes and mouth: rims are sewn together and everything round them is pulled as flat as a drum. places: (middle, half width x, half height z)"""
    q = scan.quads("M_Face")[0]; tri = triangles(q); use = np.unique(tri); no = np.full(len(scan.v), -1); no[use] = np.arange(len(use)); X = scan.v[use].copy(); P = scan.P[use]; t = no[tri]; glue = np.arange(len(use))
    for r in edges(q):
        if len(r) > 100: continue
        r = no[np.array(r)]; c = P[r].mean(0); a = P[r]; order = np.argsort(a[:, 0]); up_ = [i for i in range(len(r)) if X[r[i], 2] >= np.interp(X[r[i], 0], np.sort(X[r, 0]), X[r][np.argsort(X[r, 0]), 2])]; 
        # partners across the slit: the nearest one in x on the other side
        mid = np.median(a[:, 2]); side = np.zeros(len(r), bool); idx = np.array(r); 
        # split the ring at its two corners
        lo, hi = idx[np.argmin(a[:, 0])], idx[np.argmax(a[:, 0])]; nb = {}
        for f in t:
            for i, j in ((0, 1), (1, 2), (2, 0)):
                nb.setdefault((min(f[i], f[j]), max(f[i], f[j])), []).append(1)
        s_ = set(idx.tolist()); link = {}
        for (i, j), c_ in nb.items():
            if len(c_) == 1 and i in s_ and j in s_: link.setdefault(i, []).append(j); link.setdefault(j, []).append(i)
        def chain(i, j): 
            path = [i, j]
            while path[-1] != hi: n = [k for k in link[path[-1]] if k != path[-2]]; path.append(n[0])
            return path
        A, B = (chain(lo, k) for k in link[lo]); 
        for i in A[1:-1]: j = B[1:-1][int(np.argmin(np.abs(P[B[1:-1], 0] - P[i, 0])))]; glue[i] = j
        print("sewn", len(A), len(B))
    rep, g = np.unique(glue, return_inverse=True); T = g[t]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 2] != T[:, 0])]; n = len(rep); Y = np.zeros((n, 3)); c = np.zeros(n); np.add.at(Y, g, X); np.add.at(c, g, 1); Y /= c[:, None]; Q = np.zeros((n, 3)); np.add.at(Q, g, P); Q /= c[:, None]
    e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0); w = np.ones(len(e)); A = coo_matrix((np.r_[w, w], (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); L = diags(1 / np.asarray(A.sum(1)).ravel()) @ A - diags(np.ones(n)); free = np.zeros(n); deep = np.zeros(n)
    for (mx, my, mz), rx, rz, dig, k in places: 
        for s_ in ((1, -1) if mx else (1,)): d = np.sqrt(((Q[:, 0] - mx * s_) / rx) ** 2 + ((Q[:, 2] - mz) / rz) ** 2); free = np.maximum(free, k * (d < 1) * (Q[:, 1] < .02)); deep = np.maximum(deep, dig * np.clip(1 - d ** 2, 0, 1) ** 1.5)
    seam = np.zeros(n); seam[g[glue != np.arange(len(use))]] = 1; low = seam * (Q[:, 2] < -.04); zc = Y[low > 0, 2].mean() if low.any() else -.07; W = np.where(free > 0, (1 - free) * .02 + (.02 * low if which == 'a1' else 0), 1e4); M = (L.T @ L + diags(W)).tocsc(); Z = np.stack([spsolve(M, W * Y[:, i]) for i in range(3)], 1); 
    if which == 'a1': dd = np.sqrt((Z[:, 0] / .0245) ** 2 + ((Z[:, 2] - zc) / .034) ** 2); m_ = np.clip(1 - dd ** 2.4, 0, 1) ** .8 * (Q[:, 1] < .03) * (Z[:, 1] < .03); scan.sunk = np.zeros(len(scan.v)); scan.sunk[use] = m_[g]; Z[:, 1] += np.where(Q[:, 2] > -.04, deep, .030 * m_)
    else: Z[:, 1] += deep
    scan.v[use] = Z[g]; return scan


if kind == "a":
    scan = smooth_over(scan, [((.031, 0, .001), .029, .022, .0045, .998), ((0, 0, -.071), .040, .030 if which == "a0" else .040, .000 if which == "a0" else .020, 1.0), ((0, 0, -.034), .027, .028, 0, .9985)])
if kind == "c":                                                                   # a mouth that goes on where the cheeks should be; eyes a third larger
    P, v = scan.P, scan.v; f = np.exp(-((np.abs(P[:, 0]) - .024) / .013) ** 2 - ((P[:, 2] + .070) / .016) ** 2) * step(.02, -.0, P[:, 1]); s_ = np.sign(P[:, 0]); v[:, 0] += s_ * f * .017; v[:, 2] += f * .012; v[:, 1] += f * .010
    tt = np.unique(scan.quads("M_Teeth", "M_GumsTongue")[0]); v[tt, 0] *= 1.36; v[tt, 1] += .004 * np.abs(P[tt, 0] / .02) ** 2
    for s_ in (1, -1):
        c = np.array([.0317 * s_, 0, -.0005]); d = np.hypot((P[:, 0] - c[0]) / .020, (P[:, 2] - c[2]) / .014); k = np.exp(-d ** 4) * (P[:, 1] < .012); m = v[EYES[0 if s_ > 0 else 1]].mean(0); k[EYES[0]] = k[EYES[1]] = 0; v += k[:, None] * (v - m) * [.20, .06, .42]
if kind == "b":                                                                   # flesh has sunk in
    P, v = scan.P, scan.v; soft = np.ones(len(v)); soft[EYES[0]] = soft[EYES[1]] = 0
    for (x, y, z), r, d in (((.052, 0, -.052), (.016, .05, .024), .0065), ((.034, 0, .004), (.022, .03, .017), .0040), ((.058, .02, .035), (.018, .04, .026), .0040)):
        for s_ in (1, -1): v[:, 1] += d * soft * np.exp(-((P[:, 0] - x * s_) / r[0]) ** 2 - ((P[:, 2] - z) / r[2]) ** 2) * step(.04, 0, P[:, 1])

H = Human(STAND_IN); rig = Rig(H, M.HANG); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); d = calm(dict(np.load(robe)))


class Turned(Head):
    """the head can be turned right round: the skin of the neck twists with it"""
    def __init__(s, scan, rig, robe=None, scale=1.0, twist=0.0):
        super().__init__(scan, rig, robe, scale)
        if twist:
            c = s.at + s.R @ [0, .075, 0]; a = twist * step(-.185, -.122, scan.P[:, 2] + .55 * np.clip(.045 - scan.P[:, 1], 0, .065)); ca, sa = np.cos(a), np.sin(a); p = s.x - c; s.x = np.stack([p[:, 0] * ca - p[:, 1] * sa, p[:, 0] * sa + p[:, 1] * ca, p[:, 2]], 1) + c; Rz = np.array([[np.cos(twist), -np.sin(twist), 0], [np.sin(twist), np.cos(twist), 0], [0, 0, 1]]); s.at = Rz @ (s.at - c) + c; s.R = Rz @ s.R; s.n = normals(s.x, s.tris)


tw = np.pi * .97 if kind == "c" else 0.0; plain = Scan(F, {}, EAST); cache = f"{root}/robe.pkl"
if not os.path.exists(cache): h0 = Head(plain, rig); pickle.dump(bake(d, 8000, n=2048, others=[(h0.x, h0.tris)], seed=2, mud=.30), open(cache, "wb"))
r = pickle.load(open(cache, "rb")); x, N, tris = r["high"]; head = Turned(scan, rig, (x, N), twist=tw); wt = robe_weights(r["pattern"], r["part"]); g.mesh("robe", game(r["x"]) * SIZE, game(r["n"]), r["tris"], wt, r["uv"])

# ---- the robe: what has happened to it
wear = r["wear"].copy(); hi = Place(r["uv"], r["tris"], 2048, r["x"]); Z = hi.at[0][..., 2]; one_ = hi.m; fb = lambda s_, k, o=4: hi.fbm(s_, k, o)
if kind == "b":                                                                   # soaked: dark from below and where the hair drips, dirt drawn up by the water
    up_ = step(.95, .25, Z + .30 * (fb(.16, 5) - .5) + .10 * (fb(.03, 6) - .5)); drip = step(.52, .66, fb((.018, .018, .30), 7)) * step(.7, 1.45, Z); wet = np.clip(up_ + .75 * drip, 0, 1); wear[..., 0] = wear[..., 0] * (1 - .60 * wet) ; wear[..., 1] = np.clip(wear[..., 1] + .55 * step(.75, .10, Z + .22 * (fb(.09, 8) - .5)) + .35 * step(.55, .7, fb(.12, 9)), 0, 1)
if kind == "a": wear[..., 1] = np.clip(wear[..., 1] + .30 * step(.55, .72, fb(.14, 9)) + .4 * step(.35, .05, Z), 0, 1)
save(f"{out}/stand_in_robe_n.webp", r["detail"], quality=90, method=2); save(f"{out}/stand_in_robe_d.webp", wear, quality=85, method=2); collars(g, rig, Head(plain, rig, (x, N)), (x, N), d["edge"], "R")


# ---- faces
def blank(sk): sk.lid = np.full_like(sk.lid, .05); sk.gap = np.full_like(sk.gap, .05); sk.lip = sk.lip * 0; sk.lipz = np.full_like(sk.lipz, -.02); return sk


def drawn(s):
    """Skin where a face should be, and on it somebody has begun to paint one"""
    s.living(tone="#c9b7a4", age=.12, beard=0, brows=0, blood=.35); x, z, f = s.x, s.z, s.front * (1 - s.ear); N = s.fbm; c, r_, h = s.c, s.r, s.h; c = over(c, hexc("#cfc4b4"), .35 * f)
    rag = (N(.014, 54) - .5) * .024 + (N(.003, 55, 3) - .5) * .007; face = step(.006, -.006, np.abs(x) - .064 + rag * .7 + .16 * np.clip(-z - .050, 0, 1)) * step(-.108, -.092, z + rag) * step(.083, .070, z + rag * 1.2) * f; finger = N((.018, .02, .0032), 56, 3); ck = s.cells((.0060, .0060, .0044), 57, s.P + (s.mid[..., None] - .5) * .006); crack = step(.055, .0, ck[1] - ck[0]) * step(.35, .7, s.big + .3 * (s.mid - .5)); a = np.clip(face * (.94 - .14 * step(.5, .8, finger)) * (1 - .8 * crack), 0, 1); c = over(c, hexc("#e2dacd") * (.94 + .12 * finger[..., None]), a); r_ = r_ * (1 - a) + (.60 + .1 * (s.fine - .5)) * a; h = h + a * 7e-5 * finger - 1.4e-4 * crack * face
    for sd in (1, -1):                                                             # rouge, warm and round
        ex, ez = x * sd - .036, z + .006; k = np.clip(1.1 * np.exp(-(ex / .022) ** 2 - (ez / np.where(ez > 0, .024, .034)) ** 2), 0, 1) * step(-.002, .006, x * sd) * f * (.75 + .5 * N(.0034, 60 + sd, 3)); c = over(c, hexc("#b5343f"), k * (.78 if sd > 0 else .16))
    ink = Sheet(-.085, .085, -.11, .075, .05); P = lambda sd, p, w0, w1, v=255: ink.line([(sd * u, w) for u, w in curve(p, 50)], w0, w1, v)
    # its left: finished
    P(1, [(.0135, -.0035), (.020, .0055), (.030, .0098), (.041, .0082), (.052, .0070), (.066, .0150)], .0022, .0030); P(1, [(.0135, -.0035), (.022, -.0068), (.033, -.0078), (.044, -.0040), (.053, .0050)], .0008, .0014); P(1, [(.0115, .0215), (.024, .0318), (.042, .0365), (.058, .0360), (.071, .0420)], .0050, .0010)
    # its right: nothing yet but two strokes of charcoal
    P(-1, [(.0140, .0010), (.026, .0040), (.040, .0036), (.053, .0010)], .0005, .0003, 120); P(-1, [(.0150, .0290), (.030, .0345), (.048, .0330)], .0006, .0003, 105)
    ball = Sheet(-.085, .085, -.11, .075, .05); [ink.dot(a_, b_, rr, 255) for a_, b_, rr in ((.0315, .0012, .0068),)]; glint = Sheet(-.085, .085, -.11, .075, .05); [glint.dot(a_, b_, rr, 255) for a_, b_, rr in ((.0335, .0036, .0013),)]
    k = np.clip(ink.on(s.x, z, .00016) * 1.05, 0, 1) * f * (.86 + .22 * s.fine) * (1 - .25 * s.pore); c = over(c, hexc("#0b0908"), k); c = over(c, hexc("#d8d0c4"), glint.on(s.x, z, .0001) * .8); r_ = r_ * (1 - k) + .42 * k
    run = Sheet(-.085, .085, -.13, .03, .05); rng = np.random.default_rng(4)      # wet ink runs down
    for u, L in ((.0300, .060), (.0355, .034), (.0245, .020)): p = [(u + w, -.004 - L * t) for t, w in zip(np.linspace(0, 1, 30), np.cumsum(rng.normal(0, .00020, 30)))]; run.line(p, .0012, .0005, 230)
    k = run.on(s.x, z, .00020) * f; c = over(c, hexc("#0d0b0a"), k * .85); r_ = r_ * (1 - k) + .38 * k
    # a small mouth, painted where none is
    lz = np.maximum(((s.x - .0008) / .0135) ** 2 + ((z + .0745 - .0016 * np.exp(-((np.abs(s.x) - .0045) / .0032) ** 2) + .0004) / .0058) ** 2, 0); m = step(1.12, .86, lz + .25 * (N(.0016, 64, 3) - .5)) * f; line = np.exp(-((z + .0742 + .0008 * np.cos(s.x * 380)) / .0006) ** 2) * step(.0125, .010, np.abs(s.x)); c = over(c, hexc("#8e1220"), m * .95); c = over(c, hexc("#22060a"), line * .9 * f); drag = step(.45, .62, N((.03, .0022, .0022), 65, 3)) * np.exp(-((z + .076 + .25 * s.x) / .0045) ** 2) * step(.006, .016, s.x) * step(.046, .026, s.x); c = over(c, hexc("#8e1220"), drag * .55 * f); r_ = r_ * (1 - m) + .34 * m
    if which == "a1": vi, _, uvi, qi, ix = scan.part("M_Face"); dk = Place(uvi, triangles(qi), s.n, scan.sunk[ix]).at[0]; dk = dk[..., 0] if dk.ndim == 3 else dk; c *= (1 - .62 * np.clip(dk, 0, 1))[..., None] * np.array([1, .90, .88]) ** np.clip(dk, 0, 1)[..., None]      # nothing is behind the skin there
    s.c, s.r, s.h = c, r_, h; return s


def dead(s, face=True):
    s.living(tone="#a5a594", age=.75, beard=0, brows=.25 if face else 0, blood=.06); x, z, ax, f = s.x, s.z, s.ax, s.front; N = s.fbm; c, r_, h = s.c, s.r, s.h
    liv = step(.42, .72, N(.022, 71) * .7 + .3 * N(.006, 72)); c = over(c, hexc("#5f5866"), liv * .55); c = over(c, hexc("#59664f"), step(.5, .8, N(.030, 73)) * .40); c *= .82
    v1 = np.exp(-(np.abs(N(.022, 74, 3) - .5) / .012) ** 2); v2 = np.exp(-(np.abs(N(.010, 75, 3) - .5) / .014) ** 2); near = np.clip(s.blob(.058, .02, .022, .035) + s.blob(.05, -.06, .022, .03) + step(-.09, -.12, z) + .5 * step(.02, .05, z), 0, 1); vein = np.clip(v1 + .6 * v2, 0, 1) * near; c = over(c, hexc("#262433"), vein * .62); h = h + 1.2e-4 * vein
    if not face: s.c, s.r, s.h = c, r_ - .12, h; return s
    # what is left of the make-up lifts off in scales
    ck = s.cells((.0085, .0085, .0070), 76, s.P + (s.mid[..., None] - .5) * .008); there = step(.60, .56, N(.026, 77) * .75 + .5 * ck[2] * .6) * step(.0, .05, ck[1] - ck[0]) * step(.066, .060, ax) * step(-.105, -.098, z) * step(.078, .070, z) * f; there = there * step(.012, .017, s.lid) * step(.004, .009, s.gap); edge = np.clip(gaussian(there, 3) - there, 0, 1) * 2; c = over(c, hexc("#cdc5b6") * (.9 + .2 * s.fine[..., None]), there * .92); c *= (1 - .55 * np.clip(edge, 0, 1))[..., None]; r_ = r_ * (1 - there) + .7 * there; h = h + 2.6e-4 * there
    sock = np.clip(np.exp(-((ax - .033) / .021) ** 2 - ((z - .001) / .017) ** 2) * 1.5, 0, 1); c = over(c, hexc("#0f0b0d"), sock * (.66 + .3 * s.mid)); c = over(c, hexc("#3b0d10"), step(.0035, .0005, s.lid) * .8)
    lips = np.clip(step(-.004, .001, s.lipz) + step(.010, .002, s.gap), 0, 1) * f; c = over(c, hexc("#1b1216"), lips * (.65 + .35 * s.fine)); split = np.exp(-(((N((.0012, .02, .016), 78, 3)) - .5) / .035) ** 2) * step(.016, .004, s.gap) * f; c = over(c, hexc("#2c0608"), split * .8); h = h - 2.5e-4 * split
    rng = np.random.default_rng(6); run = Sheet(-.085, .085, -.16, .03, .06)
    for i in range(22): sd = 1 if i % 2 else -1; u = sd * rng.uniform(.018, .047); L = rng.uniform(.05, .13) if i < 9 else rng.uniform(.015, .05); p = [(u + w + .10 * sd * 0 * t, -.007 - L * t) for t, w in zip(np.linspace(0, 1, 40), np.cumsum(rng.normal(0, .00035, 40)))]; run.line(p, rng.uniform(.0010, .0032), .0006, 255 * rng.uniform(.6, 1))
    k = run.on(s.x, z, .0004) * f; c = over(c, hexc("#0a0708"), k * .90); r_ = r_ * (1 - k) + .22 * k; w = step(.45, .65, N((.006, .006, .05), 79, 3)); r_ = r_ - .22 * w * (1 - there); s.c, s.r, s.h = c, np.clip(r_, .12, 1), h; return s


def gaussian(a, k):
    from scipy.ndimage import gaussian_filter; return gaussian_filter(a, k)


def doll(s):
    s.living(tone="#cbb9a8", age=.18, beard=0, brows=.15, blood=.3); keep = s.x, s.pore, s.crease; s.x = np.abs(s.x); s.pore = s.pore * .25; s.crease = s.crease * .35; s.opera(1, wiped=0.0, ground="#ece6dc"); s.x, s.pore, s.crease = keep; c, r_, h = s.c, s.r, s.h; f = s.front; N = s.fbm
    ck = s.cells((.017, .017, .014), 81, s.P + (N(.012, 82, 3)[..., None] - .5) * .016); far_ = step(.30, .75, s.big + .35 * step(.03, .06, s.ax)); crack = np.exp(-((ck[1] - ck[0]) / .020) ** 2) * far_ * f * (1 - s.ear); c = over(c, hexc("#1a1210"), crack * .82); h = h - 2.2e-4 * crack; r_ = np.where(s.ground > .3, r_ * .62, r_)      # glazed
    lips = step(-.0012, .0008, s.lipz) * f; c = over(c, hexc("#e4ddd2") * (.86 + .2 * s.fine[..., None]), lips * .9); small = lips * step(.0135, .0105, s.ax + .003 * (N(.002, 86, 3) - .5)); c = over(c, hexc("#8a0f1c"), small * .96); c = over(c, hexc("#240508"), step(.0030, .0004, s.gap) * f * .9); r_ = r_ * (1 - lips) + .30 * lips      # the mouth that was painted is small. The one under the paint is not
    tear = np.exp(-(N((.0016, .02, .012), 87, 3) - .5) ** 2 / .0012) * step(.012, .002, s.gap) * step(.012, .018, s.ax) * f; c = over(c, hexc("#3a0a0d"), tear * .75); h = h - 2.4e-4 * tear
    cu = Sheet(-.085, .085, -.13, .095, .05)                                       # hair glued flat to the skin, as a 旦 wears it: curls over the forehead, a long lock down each cheek
    for u, w, rr in ((0, .0600, .0105), (.0185, .0575, .0102), (.0355, .0500, .0098), (.0485, .0370, .0092)):
        for sd in (1, -1): cu.dot(sd * u, w, rr)
    for sd in (1, -1): [cu.line([(sd * u, w) for u, w in curve(p, 60)], a_, b_) for p, a_, b_ in (([(.0600, .0420), (.0625, .010), (.0640, -.030), (.0590, -.062), (.0500, -.086)], .0200, .0050), ([(.0700, .0420), (.0740, .0), (.0720, -.04), (.0640, -.075)], .0220, .0060))]
    k = np.clip(cu.on(s.x, s.z, .00025), 0, 1) * step(.030, .018, s.y) * f + 0; st = N((.0009, .004, .004), 88, 3); k = np.clip(k, 0, 1); c = over(c, hexc("#0a0807") * (.5 + 1.1 * st[..., None]), k); ring_ = np.min([np.abs(np.hypot(s.ax - u, s.z - w) % .0034 - .0017) for u, w, _ in ((0, .0600, 0), (.0185, .0575, 0), (.0355, .0500, 0), (.0485, .0370, 0))], 0); r_ = r_ * (1 - k) + .30 * k; h = h + k * (3e-4 + 1.2e-4 * (st - .5) + 1.5e-4 * step(.0006, .0014, ring_)); s.c, s.r, s.h = c, np.clip(r_, .1, 1), h; return s


sk = Skin(plain if kind == "a" else scan, n=2048, seed=1)
if kind == "a": sk = drawn(blank(sk)); hollow = np.exp(-((sk.ax - .032) / .019) ** 2 - ((sk.z - .001) / .015) ** 2) * sk.front; sk.c = sk.c * (1 - .30 * hollow * (sk.x < 0))[..., None]; hairy = True
elif kind == "b": sk = dead(sk)
else: sk = doll(sk)
if kind == "c": e = hairline(sk.P); k = step(-.0005, .0012, e + .002 * (sk.fbm(.02, 90) - .5)); sk.c = over(sk.c, hexc("#090706"), k); sk.r = sk.r * (1 - k) + .28 * k
else: scalp(sk, bare=1)
if kind in "ab" and which != "x": sk.scan = scan
idx, t, uv, n = head.part(g, "face", ("M_Face",), (0, 0), 9000); v_, P_, uv_, q_, idx_ = scan.part("M_Face"); sk.pl = Place(uv_, triangles(q_), sk.n, P_, v_); sk.S = sk.pl.at[1]; save(f"{out}/stand_in_face_c.webp", bleed(np.clip(sk.c, 0, 1), sk.m), True, quality=90, method=2); save(f"{out}/stand_in_face_n.webp", surface(sk, head, t, uv, n, idx), quality=86, method=2)
bk = Skin(scan, ("M_BackHead",), (1, 0), 1024, 1)
if kind == "b": dead(bk, False)
else: bk.living(tone="#c9b7a4", age=.3, beard=0, brows=0, blood=.35)
if kind == "c": k = step(-.0005, .0012, hairline(bk.P)); w = step(-.10, -.085, bk.P[..., 2]) * (1 - k); bk.c = over(bk.c, hexc("#ece6dc"), .85 * w * step(.03, .0, bk.P[..., 1] * 0)); bk.c = over(bk.c, hexc("#090706"), k); bk.r = bk.r * (1 - k) + .28 * k
else: scalp(bk, bare=1)
idx, t, uv, n = head.part(g, "back", ("M_BackHead",), (1, 0), 2500); save(f"{out}/stand_in_back_c.webp", bleed(np.clip(bk.c, 0, 1), bk.m), True, quality=88, method=2); save(f"{out}/stand_in_back_n.webp", surface(bk, head, t, uv, n, idx), quality=86, method=2); print("skin", flush=True)

# ---- eyes, teeth
if kind != "a":
    from flesh import eye
    put_eyes(g, head, (0, .0) if kind == "c" else (0, .10)); face_n = lambda idx, t: np.tile(head.R @ [0, -.94, .34], (len(idx), 1)); 
    E = eye(iris="#1a100b", radius=.0036, tired=.35, dull=0) if kind == "c" else eye(iris="#8b8f8c", radius=.0056, tired=1.0, dull=.9); E = E if kind == "c" else np.clip(E * .45 + hexc("#b9bdb4") * .40, 0, 1); save(f"{out}/eye.webp", E, True, quality=92)
    if kind == "c": head.part(g, "lash", ("M_EyeLashes",), (6, 0), 520, normal=face_n)
    soup = [(head.x, head.tris)]
    for name, m in (("teeth", "M_Teeth"), ("gums", "M_GumsTongue")):
        f = scan.quads(m)[0]; use = np.unique(f[f >= 0]); no = np.full(len(scan.v), -1); no[use] = np.arange(len(use)); tr = no[triangles(f)]; y = head.x[use]; nn = normals(y, tr); mid = y.mean(0); sg = np.sign((nn @ (head.R @ [0, -1, 0]) * step(-.0, -.01, scan.P[use, 1])).sum()); nn = nn; ao = openness(y, nn, soup + [(y, tr)], 90, 900, .001); 
        lt = lighter(y, nn, tr, 7000, weight=.5); us = np.unique(lt); g.mesh(name, game(y[us]) * SIZE, game(nn[us]), np.searchsorted(us, lt), one(len(us), "head"), np.zeros((len(us), 2)) + .5, np.stack([ao[us], 0 * ao[us], 0 * ao[us]], 1))

# ---- hair
rng = np.random.default_rng(7); sv = scan.quads("M_Face", "M_BackHead")[0]; T = triangles(sv); uT = np.unique(T); solid = (np.concatenate([head.x[uT], x]), np.concatenate([head.n[uT], N])); parts = []
def locks(root_, way, long, lift, wide, seg, twist=.3, wave=.03, weight=.42, thin=False):
    X, Nh = fall(root_ + 0, way @ head.R.T, solid, long, rng, lift=lift, wave=wave, weight=weight); b = bands(X, Nh, wide, seg, 8, rng, twist); u = b[3]; tile = np.floor(u[:, 0] * 8); u[:, 0] = (u[:, 0] * 8 - tile + (4 + tile % 4 if thin else tile % 3)) / 8; parts.append(b)
if kind in "ab":
    lay_ = ((150, .0022, .021, 15), (140, .0050, .015, 16), (70, .0080, .008, 16)) if kind == "a" else ((150, .0022, .019, 16), (150, .0050, .012, 18), (90, .0085, .006, 18)); part_x = .001 if kind == "a" else .012
    for layer, (count, lift, wide, seg) in enumerate(lay_):
        root_, P = scalp_points(head.x, scan.P, T, count, rng, lambda p: hairline(p) - (.004 if layer < 2 else -.001)); side = np.sign(P[:, 0] - part_x + rng.normal(0, .0015, count)); fwd = step(.05, -.01, P[:, 1]); way = np.stack([side * (.9 - .35 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)) * (.12 + .88 * step(.085, .035, P[:, 1])) + rng.normal(0, .10, count) * step(.03, .08, P[:, 1]), .30 - .20 * fwd + rng.normal(0, .10, count), .10 - .9 * np.clip(np.abs(P[:, 0]) / .07, 0, 1)], 1); long = rng.uniform(.62, .84, count) * (1 - .10 * fwd); locks(root_, way, long, lift + rng.uniform(0, .003, count), wide * rng.uniform(.75, 1.25, count), seg, .18 if layer < 2 else .5, thin=layer == 2)
    if kind == "b":                                                               # over the face: a curtain far off, torn open where the mouth is when it stands before you
        for count, lift, wide, th in ((60, .003, .013, False), (60, .007, .008, True)) if which == "b0" else ((30, .003, .010, False), (34, .007, .006, True)):
            root_, P = scalp_points(head.x, scan.P, T, 900, rng, lambda p: hairline(p) - .001); k = np.flatnonzero((P[:, 1] < .045) & (np.abs(P[:, 0]) < .062)); 
            if which == "b1": k = k[(P[k, 0] > .012) | (P[k, 0] < -.038) | (rng.random(len(k)) < .10)]
            k = k[:count]; way = np.stack([.25 * P[k, 0] / .06 + rng.normal(0, .10, len(k)), -np.ones(len(k)), np.full(len(k), .25)], 1); locks(root_[k], way, rng.uniform(.42, .70, len(k)), lift + rng.uniform(0, .004, len(k)), wide * rng.uniform(.7, 1.3, len(k)), 18, .4, wave=.05, weight=.75, thin=th)
    else:
        root_, P = scalp_points(head.x, scan.P, T, 400, rng, lambda p: hairline(p)); k = np.flatnonzero((P[:, 1] < .02) & (P[:, 0] < .02) & (P[:, 0] > -.05))[:7]; way = np.stack([rng.uniform(-.55, .15, len(k)), -np.ones(len(k)) * .8, np.full(len(k), .25)], 1); locks(root_[k], way, rng.uniform(.24, .5, len(k)), .0018, rng.uniform(.004, .008, len(k)), 16, .5, wave=.10, weight=.6, thin=True)
else:                                                                             # combed up tight, and two flat curls glued to the cheeks
    root_, P = scalp_points(head.x, scan.P, T, 260, rng, lambda p: hairline(p) - .0015); top = np.array([0, .10, .095]); way = top - P; way /= np.linalg.norm(way, axis=1, keepdims=True); X = []; Nh = []; tree = cKDTree(scan.P[uT]); 
    for p in P: q = p + (top - p) * np.linspace(0, 1, 26)[:, None]; dd, j = tree.query(q); X.append(head.x[uT][j] + head.n[uT][j] * (.0022 + .002 * rng.random())); Nh.append(head.n[uT][j])
    b = bands(np.array(X), np.array(Nh), .016 * rng.uniform(.8, 1.2, len(P)), 12, 8, rng, .1); u = b[3]; tile = np.floor(u[:, 0] * 8); u[:, 0] = (u[:, 0] * 8 - tile + tile % 3) / 8; parts.append(b)
V = np.concatenate([p[0] for p in parts]); Nn = np.concatenate([p[1] for p in parts]); uv = np.concatenate([p[3] for p in parts]); off = np.cumsum([0] + [len(p[0]) for p in parts]); tr = np.concatenate([p[4] + o for p, o in zip(parts, off)]); round_n = V - (head.at + head.R @ [0, .067, -.02]); round_n[:, 2] *= .4; round_n /= np.linalg.norm(round_n, axis=1, keepdims=True); Nn = Nn * .6 + round_n * .6; Nn /= np.linalg.norm(Nn, axis=1, keepdims=True); ao = openness(V, Nn, [(V, tr), (head.x, head.tris), (x, tris)], 100, 900, .002); z = np.clip((head.at[2] - .16 - V[:, 2]) / .18, 0, 1); w = one(len(V), "head") * (1 - z)[:, None] + one(len(V), "chest") * z[:, None]; g.mesh("hair", game(V) * SIZE, game(Nn), tr, w, uv, np.stack([ao, z, 0 * z], 1)); print("hair", len(tr), flush=True)
if kind == "c": kx, kn, kt, ku = knot(head.at + head.R @ [0, .108, .092], size=(.052, .046, .044), seed=8); bc = head.at + head.R @ [0, .108, .092]; bd = kx - bc; bl = np.linalg.norm(bd / [.052, .046, .044], axis=1)[:, None]; kx = bc + bd / bl * (.93 + .07 * bl); kn = bd / np.linalg.norm(bd, axis=1)[:, None]; g.mesh("bun", game(kx) * SIZE, game(kn), kt, one(len(kx), "head"), ku, np.stack([np.full(len(kx), .8), 0 * kx[:, 0], 0 * kx[:, 0]], 1))

# ---- hands that hang too low
if kind == "b":
    turn = {**M.turns(H, M.HANG), **fingers(H, "R", (16, 24, 20), 6), **fingers(H, "L", (10, 30, 26), 4)}; hv = H.skin(H.pose(turn)); lower = H.W[:, [i for i, b in enumerate(H.order) if any(s in b for s in ("wrist", "finger", "metacarpal", "lowerarm02", "lowerarm01"))]].sum(1); Fm = H.pose(turn)
    for s_ in ("L", "R"):
        el, wr, tip = ((Fm[b] @ np.r_[H.head(b), 1])[:3] for b in (f"lowerarm01.{s_}", f"wrist.{s_}", f"finger3-3.{s_}")); m = (hv[:, 0] > .1) if (wr[0] > 0) else (hv[:, 0] < -.1); m &= lower > .3; dr = (tip - wr) / np.linalg.norm(tip - wr); fo = (wr - el) / np.linalg.norm(wr - el); a = np.clip(((hv - el) @ fo) / np.linalg.norm(wr - el), 0, 1); b = np.clip((hv - wr) @ dr, 0, 1); kn_ = np.clip(b - .075, 0, 1); hv = hv + (m * (a * .10))[:, None] * fo * 1.6 + (m * (b * .35 + kn_ * .95))[:, None] * dr
    print("hands reach down to", hv[lower > .5][:, 2].min()); limb(g, H, "hands", [i for i in H.faces("body") if lower[H.f[i]].min() > .55], hv, rig.G, lambda k: np.clip(hand_uv(H.vt[k[:, 1]]), .004, .996))
soup = [(head.x, head.tris), (x, tris), (V, tr)]; ho = openness(head.x, head.n, soup, 160, 900, .003); json.dump(dict(size=SIZE, robe=r["size"].tolist(), bones=NAMES, poses={}, eye=(game(head.at) * SIZE).round(4).tolist()), open(f"{out}/stand_in.json", "w"))
for name, mats, offs, n in (("face", ("M_Face",), (0, 0), 512), ("back", ("M_BackHead",), (1, 0), 256)): v, P, uv, q, idx = scan.part(*mats, offset=offs); pl = Place(uv, triangles(q), n, ho[idx]); save(f"{out}/stand_in_{name}_o.webp", bleed(pl.at[0], pl.m), quality=90)
g.save(f"{out}/stand_in.glb"); print("done", which)
