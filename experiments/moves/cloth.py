"""What hangs on a person swings: six strips of a skirt, two wide sleeves, a plait. Small chains with weight and air, pushed away by the legs. Gives turns and places of all 58 bones."""
import numpy as np
from numba import njit
from scipy.spatial.transform import Rotation as R
from body import IX, NAMES, PAR, NB, FPS, unit, spin, slerp
STRIPS = ["FL", "SL", "BL", "BR", "SR", "FR"]; L1, L2 = .24, .60; SUB = 4


def capsules(X):                                                                   # the legs in every frame: from, to, how thick at each end
    x = lambda k: X[:, IX[k]]; L = [(x(f"{s} Thigh"), x(f"{s} Calf"), .078, .105) for s in "LR"] + [(x(f"{s} Calf"), x(f"{s} Foot"), .100, .080) for s in "LR"]; return np.stack([l[0] for l in L], 1), np.stack([l[1] for l in L], 1), np.array([l[2] for l in L]), np.array([l[3] for l in L])


@njit(cache=True)
def out(p, w, a, b, r0, r1):                                                       # how far a point has to go to be outside the legs
    best, e = 0., np.zeros(3)
    for i in range(len(r0)):
        d = b[i] - a[i]; t = min(1., max(0., ((p - a[i]) * d).sum() / (d * d).sum())); q = p - a[i] - t * d; l = np.sqrt((q * q).sum()); r = r0[i] + (r1[i] - r0[i]) * t + w
        if r - l > best: best = r - l; e = q / max(l, 1e-6) * (r - l)
    return e


@njit(cache=True)
def hang(A, D1, D2, ca, cb, r0, r1, ring1, ring2, go, laps, warm, wide=.012):
    n = len(A); p1 = A[0] + D1[0] * L1; p2 = p1 + D2[0] * L2; v1 = np.zeros((6, 3)); v2 = np.zeros((6, 3)); h = 1 / FPS / SUB; O1 = np.zeros((n, 6, 3)); O2 = np.zeros((n, 6, 3)); pA = A[0].copy(); pa = ca[0].copy(); pb = cb[0].copy(); g = np.array([0., 0., -9.8 * h])
    for w in range(warm + laps * n):
        l, f = (0, 0) if w < warm else divmod(w - warm, n); off = go * l; qA, qa, qb = A[f] + off, ca[f] + off, cb[f] + off
        for u in range(SUB):
            k = (u + 1) / SUB; an = pA + (qA - pA) * k; a = pa + (qa - pa) * k; b = pb + (qb - pb) * k; o1, o2 = p1.copy(), p2.copy()
            v1 = (v1 + g) * (1 - 3.2 * h); v2 = (v2 + g) * (1 - 3.8 * h); p1 = p1 + v1 * h; p2 = p2 + v2 * h; p1 = p1 + (an + D1[f] * L1 - p1) * .05; p2 = p2 + (p1 + D2[f] * L2 - p2) * .006
            for it in range(5):
                for i in range(6):
                    j = (i + 1) % 6
                    for t in (.55, 1.): p1[i] += out(an[i] + (p1[i] - an[i]) * t, wide, a, b, r0, r1)
                    for t in (.3, .6, 1.): e = out(p1[i] + (p2[i] - p1[i]) * t, wide, a, b, r0, r1); p1[i] += e * (1 - t); p2[i] += e * t
                    e = out((p1[i] + p1[j]) / 2, wide * .5 if wide < .02 else wide, a, b, r0, r1) * .6; p1[i] += e; p1[j] += e
                    for t in (.4, .8): e = out(((p1[i] + p1[j]) * (1 - t) + (p2[i] + p2[j]) * t) / 2, wide * .5 if wide < .02 else wide, a, b, r0, r1); p1[i] += e * (1 - t); p1[j] += e * (1 - t); p2[i] += e * t; p2[j] += e * t
                for i in range(6):                                                 # the cloth between two strips does not stretch
                    j = (i + 1) % 6; d = p1[j] - p1[i]; s = np.sqrt((d * d).sum()); e = d * max(0., s - ring1[i] * 1.4) / max(s, 1e-6) * .4; p1[i] += e; p1[j] -= e; d = p2[j] - p2[i]; s = np.sqrt((d * d).sum()); e = d * max(0., s - ring2[i] * 1.6) / max(s, 1e-6) * .4; p2[i] += e; p2[j] -= e
                for i in range(6): d = p1[i] - an[i]; p1[i] = an[i] + d / np.sqrt((d * d).sum()) * L1; d = p2[i] - p1[i]; d[2] = min(d[2], -.02); p2[i] = p1[i] + d / np.sqrt((d * d).sum()) * L2; p1[i, 2] = max(p1[i, 2], .05); p2[i, 2] = max(p2[i, 2], .02)
            v1 = np.clip((p1 - o1) / h, -6, 6); v2 = np.clip((p2 - o2) / h, -6, 6)
        pA, pa, pb = qA, qa, qb; O1[f] = p1 - off; O2[f] = p2 - off
    return O1, O2


def everything(c, seat=None):
    """turns G [F, 58, 4] and places X [F, 58, 3] of all bones, in the world"""
    c.solve(); sk, n = c.sk, len(c); G = np.zeros((n, len(NAMES), 4)); X = np.zeros((n, len(NAMES), 3)); G[..., 3] = 1
    for b in range(NB): G[:, b], X[:, b] = c.G[b].as_quat(), c.X[:, b]
    for b in range(NB, len(NAMES)):                                                # as if stiff
        p = PAR[b]; g = R.from_quat(G[:, p]); G[:, b] = (g * R.from_quat(sk.local[b])).as_quat(); X[:, b] = X[:, p] + g.apply(sk.off[b])
        if NAMES[b] in c.held: G[:, b], X[:, b] = c.held[NAMES[b]]
    base = R.from_quat(G[:, 0]) * sk.restR[0].inv(); fx = np.array([IX[f"Skirt {s}"] for s in STRIPS]); lo = np.array([IX[f"Skirt {s}1"] for s in STRIPS]); d1 = unit(sk.at[lo] - sk.at[fx]); d2 = unit(d1 * [1, 1, 0] * .06 + [0, 0, -1]); ring1 = np.linalg.norm(sk.at[lo] - np.roll(sk.at[lo], -1, 0), axis=1); end = sk.at[lo] + d2 * L2; ring2 = np.linalg.norm(end - np.roll(end, -1, 0), axis=1)
    A = X[:, fx]; B = base.as_matrix(); D1, D2 = np.einsum("fij,kj->fki", B, d1), np.einsum("fij,kj->fki", B, d2); laps = 2 if c.loop else 1; go = np.zeros(3)
    if c.loop: go = np.r_[c.stride, 0]
    O1, O2 = hang(A.copy(), D1.copy(), D2.copy(), *capsules(X), ring1, ring2, go, laps, 25, getattr(c, 'wide', .012))
    O1, O2 = calm(O1 - A, c.loop) + A, calm(O2 - A, c.loop) + A
    face = unit(base.apply([0, -1., 0]) * [1, 1, 0] + 1e-9); out_ = np.c_[-face[:, 1], face[:, 0], np.zeros(n)]
    for i, s, t, up_, side in ((0, "L", .75, .14, -.02), (5, "R", .75, .14, -.02), (1, "L", .5, .02, .16), (4, "R", .5, .02, .16)):                    # and lies over the thighs
        h, k, f = X[:, IX[f"{s} Thigh"]], X[:, IX[f"{s} Calf"]], X[:, IX[f"{s} Foot"]]; q = ((k - f) * face).sum(1); on = np.clip((q - .22) / .14, 0, 1) * np.clip((.42 - X[:, IX["Pelvis"], 2] + k[:, 2]) / .16, 0, 1); on = (on * on * (3 - 2 * on))[:, None]; P = h + (k - h) * t + [0, 0, up_] + out_ * (side if s == "L" else -side); old = O1[:, i].copy(); O1[:, i] = A[:, i] + L1 * unit(unit(O1[:, i] - A[:, i]) * (1 - on) + unit(P - A[:, i]) * on); O2[:, i] += O1[:, i] - old
    for i, s, along, fore, side in ((0, "L", 0, .13, 0), (5, "R", 0, .13, 0), (1, "L", .45, 0, .15), (4, "R", .45, 0, .15), (2, "L", 1.2, 0, .04), (3, "R", 1.2, 0, .04)):       # who kneels has the skirt over the knees and round the shins down to the floor (what is too long goes under the knees, here simply into the ground)
        k, f = X[:, IX[f"{s} Calf"]], X[:, IX[f"{s} Foot"]]; h = X[:, IX["Pelvis"], 2] - k[:, 2]; q = ((k - f) * face).sum(1); on = np.clip((q - .22) / .14, 0, 1) * np.clip((.42 - h) / .16, 0, 1); on = (on * on * (3 - 2 * on))[:, None]
        P = k + (f - k) * along + face * fore + out_ * (side if s == "L" else -side); P[:, 2] = np.minimum(k[:, 2], f[:, 2]) - .13; O2[:, i] = O1[:, i] + L2 * unit(unit(O2[:, i] - O1[:, i]) * (1 - on) + unit(P - O1[:, i]) * on)
    for i in range(6):
        g1 = spin(D1[:, i], O1[:, i] - A[:, i]) * base; g2 = spin(g1.apply(d2[i]), O2[:, i] - O1[:, i]) * g1; G[:, fx[i]], G[:, lo[i]] = (g1 * sk.restR[fx[i]]).as_quat(), (g2 * sk.restR[lo[i]]).as_quat(); X[:, lo[i]] = X[:, fx[i]] + g1.apply(sk.at[lo[i]] - sk.at[fx[i]])
    for s in "LR":                                                                 # a wide sleeve hangs down from the forearm
        b = IX[f"{s} Sleeve"]; fore = R.from_quat(G[:, PAR[b]]) * sk.restR[PAR[b]].inv(); d = pendulum(X[:, b], .22, c.loop, go, 5.); g = spin(fore.apply([0, 0, -1]), d) * fore; G[:, b] = slerp((fore * sk.restR[b]).as_quat(), (g * sk.restR[b]).as_quat(), np.full(n, .85))
    t0, t1 = IX["Tail"], IX["Tail1"]; hd = R.from_quat(G[:, PAR[t0]]) * sk.restR[PAR[t0]].inv(); r0 = unit(sk.at[t1] - sk.at[t0]); back = (R.from_quat(G[:, IX["Spine2"]]) * sk.restR[IX["Spine2"]].inv()).apply([0, 1, 0]); d = pendulum(X[:, t0], .23, c.loop, go, 4., back, .10); g = spin(hd.apply(r0), d) * hd; G[:, t0] = (g * sk.restR[t0]).as_quat(); X[:, t1] = X[:, t0] + g.apply(sk.at[t1] - sk.at[t0]); d = pendulum(X[:, t1], .45, c.loop, go, 3., back, .06); g2 = spin(g.apply([0, 0, -1]), d) * g; G[:, t1] = (g2 * sk.restR[t1]).as_quat()
    return G, X


def join(G, X, sk, k, G0, w):
    """in a clip that ends (or begins) in another one, the cloth ends as it hangs there: G0, turns of all bones in the moment k that both share; w [F]: how much of it"""
    p0, p = R.from_quat(G0[0]), R.from_quat(G[:, 0]); s = w[:, None]
    for b in [IX[f"{h} {d}{e}"] for h in ("Skirt",) for d in STRIPS for e in ("", "1")] + [IX["L Sleeve"], IX["R Sleeve"], IX["Tail"], IX["Tail1"]]:
        q = 0 if NAMES[b].startswith("Skirt") else PAR[b]; there = R.from_quat(G[:, q]) * R.from_quat(G0[q]).inv() * R.from_quat(G0[b]); G[:, b] = slerp(G[:, b], there.as_quat(), w)
        if NAMES[b][-1] == "1": a = PAR[b]; X[:, b] = X[:, a] + R.from_quat(G[:, a]).apply(sk.off[b])
    return G, X


def calm(x, loop):
    from scipy.ndimage import gaussian_filter1d; return gaussian_filter1d(x, 1.1, axis=0, mode="wrap" if loop else "nearest")


@njit(cache=True)
def _pend(A, l, laps, go, air, back, lean, on):
    n = len(A); p = A[0] + np.array([0., 0., -l]); v = np.zeros(3); o = np.zeros((n, 3)); h = 1 / FPS / SUB; last = A[0].copy(); g = np.array([0., 0., -9.8 * h])
    for w in range(30 + laps * n):
        lap, f = (0, 0) if w < 30 else divmod(w - 30, n); a = A[f] + go * lap
        for u in range(SUB):
            x = last + (a - last) * (u + 1) / SUB; q = p; v = (v + g) * (1 - air * h); p = p + v * h
            if on: p = p + back[f] * max(0., lean * l - ((p - x) * back[f]).sum())
            d = p - x; p = x + d / np.sqrt((d * d).sum()) * l; v = (p - q) / h
        last = a; o[f] = p - a
    return o
def pendulum(A, l, loop, go, air, back=None, lean=0.):                             # the way a hanging thing points; back: it lies on the back and cannot go into it
    return unit(calm(_pend(A.copy(), l, 2 if loop else 1, go, air, np.zeros((len(A), 3)) if back is None else back.copy(), lean, back is not None), loop))
