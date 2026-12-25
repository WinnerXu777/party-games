"""The robe before it is worn: a crossed-collar robe with wide sleeves, cut for the straight-armed CUT pose.

    python sew_robe.py OUT.npz
"""
import sys

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

import moves as M
from cut import cut, grid, mesh_of, quads, round_body, smin, stack, tube
from faces import CANON
from human import Human


def main(out, step=.011):
    bpy.ops.wm.read_factory_settings(use_empty=True); H = Human(CANON); m = H.pose(M.turns(H, M.CUT)); bvh = BVHTree.FromPolygons(H.skin(m).tolist(), [H.f[i] for i in H.faces("body")]); P, lo = grid((-.90, -.40, 0), (.90, .36, 1.66), step)
    f = stack(P, [0, .3, .7, 1.05, 1.2, 1.32, 1.42, 1.50], [.365, .325, .26, .21, .20, .19, .165, .12], [.315, .28, .215, .17, .16, .150, .125, .08], [0, 0, -.01, -.02, -.02, -.015, -.01, 0]); f = smin(f, round_body(P, bvh, .016, 1.22), .02); planes = [((0, 0, .05), (0, 0, -1), None), ((0, -.02, 1.585), (0, -.45, 1), None)]
    for S in "LR":
        a, w = ((m[b + S] @ np.r_[H.head(b + S), 1])[:3] for b in ("upperarm01.", "wrist.")); d = (w - a) / np.linalg.norm(w - a); f = smin(f, tube(P, a - d * .03, w + d * .14, [.10, .125, .15, .17, .185], [.066, .066, .062, .056, .052], [.045, .065, .095, .115, .13]), .03); p = w + d * .115; planes.append((p, d, (p, .35)))
    o = mesh_of(f, lo, step, "robe"); quads(o, 11000); cut(o, planes); np.savez(out, v=np.array([v.co for v in o.data.vertices]), f=np.array([(list(p.vertices) + [-1] * 4)[:4] for p in o.data.polygons]))


if __name__ == "__main__": main(sys.argv[1])
