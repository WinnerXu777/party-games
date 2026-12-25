"""The Stand-In without its disguise: an understudy half made up, in the plain white of the dressing room, with loose hair and long water sleeves.

    python build_stand_in.py ROBE_CUT.npz POSES_E.npz HANGING.npz OUT.glb
"""
import json
import sys

import bpy  # noqa: F401
import numpy as np
from mathutils.bvhtree import BVHTree

import build_player as B
import moves as M
import who
from faces import CANON, Head, scalp
from glb import Glb, normals
from human import Human
from paint_parts import hand_uv


class Plain(Glb):                                                                  # no bones: it stands still, only the head turns
    def mesh(self, name, v, n, tris, weights=None, uv=None, color=None, shapes=None, extra=None): super().mesh(name, v, n, tris, None, uv, color)


def main(cut, poses, hang, out):
    H = Human(CANON); r = np.load(cut); rig = B.Rig(H, M.HANG); g = Plain(); stand = np.load(poses)["hang"].astype(float); B.clothes(g, H, rig, r["v"], r["f"], stand, {}, {}, ends=False)
    t = {**M.turns(H, M.HANG), **B.fingers(H, "R", (10, 14, 10), 6), **B.fingers(H, "L", (10, 14, 10), 6)}; hv = H.skin(H.pose(t)); hand = H.W[:, [i for i, b in enumerate(H.order) if any(s in b for s in ("wrist", "finger", "metacarpal", "lowerarm02"))]].sum(1); B.limb(g, H, "hands", [i for i in H.faces("body") if hand[H.f[i]].min() > .55], hv, rig.G, lambda k: np.clip(hand_uv(H.vt[k[:, 1]]), .004, .996)); B.shoes(g, H, H.skin(rig.base), rig)
    hd = Head(who.STAND_IN); m = rig.base["head"]; tr = B.quads2tris([q + [-1] * (4 - len(q)) for q in hd.quads]); fs = {}; sm = np.array([fs.setdefault(a, n) for n, a in enumerate(hd.of)]); p0 = rig.places[B.NAMES.index("neck")]; at = hd.h.head("head"); x = hd.v + (m @ np.r_[H.head("head"), 1])[:3] - at; x = x + normals(x, tr, sm) * (.007 * scalp(hd.P, 0, .030))[:, None]; w = rig.G[hd.of]
    on_neck = lambda name, v, n, tr, uv, turn, ao=None: g.mesh(name, B.game(v - p0) * B.SIZE, B.game(n), tr, None, uv, np.stack([np.ones(len(v)) if ao is None else ao, np.zeros(len(v)), turn], 1))
    on_neck("head", x, normals(x, tr, sm), tr, hd.uv, np.clip(w[:, B.NAMES.index("head")] + .5 * w[:, B.NAMES.index("neck")], 0, 1)); eye = Glb(); keep = {}; eye.mesh = lambda name, v, n, tr, w, uv: keep.update(v=v, n=n, tr=tr, uv=uv)
    B.eyes(eye, [x0 + (m @ np.r_[H.head("head"), 1])[:3] - at for x0 in (hd.eye, hd.eye * [-1, 1, 1])]); g.mesh("eyes", keep["v"] - B.game(p0) * B.SIZE, keep["n"], keep["tr"], None, keep["uv"], np.stack([np.ones(len(keep["v"])), 0 * keep["v"][:, 0], np.ones(len(keep["v"]))], 1))
    z = np.load(hang); trees = [BVHTree.FromPolygons(stand.tolist(), B.quads2tris(r["f"]).tolist())]
    for n, k in (("sleeveL", "n_sleeve"), ("sleeveR", "n_sleeve"), ("hair", "n_hair")):
        v = z[n].astype(float); f = z["f_" + n]; nu = int(z[k]); tr = B.quads2tris(f); nn = normals(v, tr); i = np.arange(len(v)); j = i // nu; ao = B.occlusion(v, nn, trees + [BVHTree.FromPolygons(v.tolist(), tr.tolist())], 24, .10)
        if n == "hair": rows = j.max(); on_neck(n, v, nn, tr, np.stack([(i % nu) / (nu - 1), 1 - j / rows], 1), np.clip(1.15 - j / rows * 2.2, 0, 1), ao)
        else: g.mesh(n, B.game(v) * B.SIZE, B.game(nn), tr, None, np.stack([(i % nu) / nu * .5, j * .022], 1), np.stack([ao, 0 * ao, 0 * ao], 1))
    g.save(out); json.dump(dict(neck=(B.game(p0) * B.SIZE).round(4).tolist(), drop=0), open(out[:-4] + ".json", "w")); print("written", out)


if __name__ == "__main__": main(*sys.argv[1:5])
