"""How the friend's robe falls while they walk: eight moments of two steps, added to a robe that robe.py has already draped.

    node art/people/gait.mjs && python walk.py ROBE.npz"""
import sys, time

import numpy as np

import moves as M
from robe import FRIEND, PLAYER, STAND, CUT, T, Wearer, cut, lay, sash
from tailor import Cloth, finer

STEPS, AIR, ROUNDS = 8, .8, 4                                                     # moments kept; how hard the air pushes the cloth back, in metres per second squared; rounds of two steps, the last one is kept


def tied(C, waist):
    """The front that lies outside stays with the one under it: next to it at the waist, looser towards the hem, where it has to open for the step."""
    from scipy.spatial import cKDTree
    a, b = (np.flatnonzero((C.layer == k) & (C.x[:, 2] < waist - .04)) for k in (2, 1)); d, j = cKDTree(C.x[b]).query(C.x[a]); near = d < .05; a, b = a[near], b[j[near]]; u = np.clip((waist - C.x[a, 2]) / (waist - C.x[:, 2].min()), 0, 1); far = d[near] + .010 + .30 * u ** 2
    def hold(c, dt):
        e = c.x[b] - c.x[a]; l = np.linalg.norm(e, axis=1); m = l > far; f = (1 - np.exp(-dt / .004)) * .5 * (1 - far[m] / l[m])[:, None] * e[m]; c.x[a[m]] += f; np.subtract.at(c.x, b[m], f)
    return hold


class Walker(Wearer):
    """stands until 4.2 seconds, then walks on the spot"""
    def __init__(s, *a, beat): super().__init__(*a); s.beat = beat; s.t0 = 4.2
    def pose(s, t):
        if t <= s.t0: return super().pose(t)
        q = t - s.t0; return M.walk(q / s.beat % 1, min(1, q / .6) ** 2 * (3 - 2 * min(1, q / .6)), STAND)


def main(robe):
    beat = M.beat(); d = dict(np.load(robe)); h = .010; H2 = max(1.7 * h, .017); k = FRIEND; t0 = time.time(); W = Walker(PLAYER, [(0, T), (1.0, T), (2.0, CUT), (2.9, STAND), (4.2, STAND)], beat=beat); H = W.H; c = cut(k, H2); stiff = 1 + 14 * (c["collar"] < .055) + 3 * (c["hem"] < .022)
    C = Cloth(lay(c, k, H), c["uv"], c["tris"], c["part"], k["weight"], k["bend"], stiff, c["seams"], size=c["size"], layer=c["layer"], mid=H.head("spine03")[1]); belt = sash(H, H.head("spine03")[2] - .03, .8, 2.0, k["chest"]); go = dict(dt=1 / 1800, own=.62 * H2, drag=2.0, thick=.006)
    fine = lambda x: finer(c["uv"], c["part"], c["tris"], x, d["uv"], d["part"]); C.run(4.2, W, stitch=lambda t: .45 * max(0, 1 - t / .7), extra=belt, **go); d["base_walk"] = fine(C.x); print("standing", time.time() - t0, "from the first drape (mm):", 1000 * np.linalg.norm(d["base_walk"] - d["base"], axis=1).mean(), flush=True)
    tie = tied(C, belt.ring[3])
    def push(q, t, dt): belt(q, t, dt); tie(q, dt); q.x[:, 1] += AIR * min(1, (t - 4.2) / .6) * dt * dt
    go.update(drag=5.0, mu=.22); at, last = 4.2, None
    for r in range(ROUNDS):                                                        # until one round ends where it began
        for i in range(STEPS): C.run(beat / STEPS, W, t0=at, extra=push, **go); at += beat / STEPS; d[f"pose_walk{(i + 1) % STEPS}"] = fine(C.x)
        if last is not None: print("round", r + 1, "does it close (mm):", 1000 * np.linalg.norm(d["pose_walk0"] - last, axis=1).mean(), "at worst", 1000 * np.linalg.norm(d["pose_walk0"] - last, axis=1).max(), time.time() - t0, flush=True)
        if r == ROUNDS - 1: off = d["pose_walk0"] - last
        last = d["pose_walk0"].copy()
    for i in range(1, STEPS + 1): d[f"pose_walk{i % STEPS}"] = d[f"pose_walk{i % STEPS}"] - off * (i / STEPS - .5)      # what is left of the difference is spread over the round
    print("moves (mm):", 1000 * np.linalg.norm(d["pose_walk4"] - d["pose_walk0"], axis=1).mean(), flush=True); np.savez(robe, **d)


if __name__ == "__main__": main(*sys.argv[1:])
