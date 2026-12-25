"""How the friend's robe falls while they walk: eight moments of two steps, added to a robe that robe.py has already draped.

    python walk.py ROBE.npz [seconds for two steps]"""
import sys, time

import numpy as np

import moves as M
from robe import FRIEND, PLAYER, STAND, CUT, T, Wearer, cut, lay, sash
from tailor import Cloth, finer

STEPS, AIR = 8, .8                                                                # moments kept; how hard the air pushes the cloth back, in metres per second squared


class Walker(Wearer):
    """stands until 4.2 seconds, then walks on the spot"""
    def __init__(s, *a, beat=1.15): super().__init__(*a); s.beat = beat; s.t0 = 4.2
    def pose(s, t):
        if t <= s.t0: return super().pose(t)
        q = t - s.t0; return M.walk(q / s.beat % 1, min(1, q / .6) ** 2 * (3 - 2 * min(1, q / .6)), STAND)


def main(robe, beat=1.15):
    beat = float(beat); d = dict(np.load(robe)); h = .010; H2 = max(1.7 * h, .017); k = FRIEND; t0 = time.time(); W = Walker(PLAYER, [(0, T), (1.0, T), (2.0, CUT), (2.9, STAND), (4.2, STAND)], beat=beat); H = W.H; c = cut(k, H2); stiff = 1 + 14 * (c["collar"] < .055) + 3 * (c["hem"] < .022)
    C = Cloth(lay(c, k, H), c["uv"], c["tris"], c["part"], k["weight"], k["bend"], stiff, c["seams"], size=c["size"], layer=c["layer"], mid=H.head("spine03")[1]); belt = sash(H, H.head("spine03")[2] - .03, .8, 2.0, k["chest"]); go = dict(dt=1 / 1800, own=.62 * H2, drag=2.0, thick=.006)
    fine = lambda x: finer(c["uv"], c["part"], c["tris"], x, d["uv"], d["part"]); C.run(4.2, W, stitch=lambda t: .45 * max(0, 1 - t / .7), extra=belt, **go); d["base_walk"] = fine(C.x); print("standing", time.time() - t0, "from the first drape (mm):", 1000 * np.linalg.norm(d["base_walk"] - d["base"], axis=1).mean(), flush=True)
    def push(q, t, dt): belt(q, t, dt); q.x[:, 1] += AIR * min(1, (t - 4.2) / .6) * dt * dt
    at, first = 4.2, 4.2 + 2 * beat                                               # two rounds to settle, then the third is kept
    for i in range(STEPS): to = first + i * beat / STEPS; C.run(to - at, W, t0=at, extra=push, **go); at = to; d[f"pose_walk{i}"] = fine(C.x)
    C.run(first + beat - at, W, t0=at, extra=push, **go); print("does the round close (mm):", 1000 * np.linalg.norm(fine(C.x) - d["pose_walk0"], axis=1).mean(), "moves (mm):", 1000 * np.linalg.norm(d["pose_walk4"] - d["pose_walk0"], axis=1).mean(), time.time() - t0, flush=True); np.savez(robe, **d)


if __name__ == "__main__": main(*sys.argv[1:])
