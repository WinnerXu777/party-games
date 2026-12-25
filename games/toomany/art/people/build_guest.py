"""A guest of the front row, seated for good: robe closed on the wrong side, as the dead are dressed; hands on the knees; the head a separate piece that turns.

    python build_guest.py ROBE_CUT.npz POSES_D.npz OUT.glb
"""
import json
import sys

import bpy  # noqa: F401
import numpy as np

import build_player as B
import moves as M
import who
from faces import CANON, CROWN, Head, scalp
from glb import Glb, normals
from human import Human, rot
from paint_parts import hand_uv


class Mirrored(Glb):                                                               # everything is written as seen in a mirror, so the left side of the robe closes under the right
    def mesh(self, name, v, n, tris, weights=None, uv=None, color=None, shapes=None, extra=None): f = np.array([-1, 1, 1]); super().mesh(name, v * f, n * f, np.asarray(tris)[:, ::-1], None, uv, color)


def main(cut, d, out):
    H = Human(CANON); r = np.load(cut); rig = B.Rig(H, M.SEATED); g = Mirrored(); stand = np.load(d)["seated"].astype(float); B.clothes(g, H, rig, r["v"], r["f"], stand, {}, {}, ends=False)
    t = {**M.turns(H, M.SEATED), **B.fingers(H, "R", (12, 20, 12), 8), **B.fingers(H, "L", (12, 20, 12), 8)}
    for S, k in (("L", 1), ("R", -1)): d = H.tail("lowerarm02." + S) - H.head("lowerarm01." + S); t["lowerarm02." + S] = rot(d, 45 * k); t["wrist." + S] = rot([1, 0, 0], 14) @ rot(d, 45 * k)      # palms down on the knees
    hv = H.skin(H.pose(t)); hand = H.W[:, [i for i, b in enumerate(H.order) if any(s in b for s in ("wrist", "finger", "metacarpal", "lowerarm02"))]].sum(1); B.limb(g, H, "hands", [i for i in H.faces("body") if hand[H.f[i]].min() > .55], hv, rig.G, lambda k: np.clip(hand_uv(H.vt[k[:, 1]]), .004, .996)); x = H.skin(rig.base); low = x[H.verts("body"), 2].min(); B.shoes(g, H, x, rig, low=low, sock=.03)
    hd = Head(who.GUEST); m = rig.base["head"]; tr = B.quads2tris([q + [-1] * (4 - len(q)) for q in hd.quads]); fs = {}; sm = np.array([fs.setdefault(a, n) for n, a in enumerate(hd.of)]); p0 = rig.places[B.NAMES.index("neck")]; at = np.array([hd.h.head("head")]); x = hd.v + (m @ np.r_[at[0], 1])[:3] - at[0]
    x = x + normals(x, tr, sm) * (.009 * scalp(hd.P, 0, .030))[:, None]; g2 = lambda name, v, n, tr, uv, turn: g.mesh(name, B.game(v - p0) * B.SIZE, B.game(n), tr, None, uv, np.stack([np.ones(len(v)), np.zeros(len(v)), turn], 1)); g2("head", x, normals(x, tr, sm), tr, hd.uv, np.clip(rig.G[hd.of][:, B.NAMES.index("head")] + .5 * rig.G[hd.of][:, B.NAMES.index("neck")], 0, 1))
    top = np.argmin(np.linalg.norm(hd.P - CROWN, axis=1)); c = x[top]; u0 = hd.uv[top]; v = []; uv = []; a, b = 16, 9       # the knot of hair
    for j in range(b):
        e = j / (b - 1) * np.pi
        for i in range(a + 1): f = i / a * 2 * np.pi; w = 1 + .05 * np.sin(3 * f + 2 * e); v.append(c + [.036 * np.sin(e) * np.sin(f) * w, .012 + .036 * np.sin(e) * np.cos(f) * w, .012 + .026 * -np.cos(e)]); uv.append(u0 + [.10 * (2 * i / a - 1), -.03 * j / b])
    v = np.array(v); tr = np.array([t for j in range(b - 1) for i in range(a) for t in ((j * (a + 1) + i, j * (a + 1) + i + 1, (j + 1) * (a + 1) + i + 1), (j * (a + 1) + i, (j + 1) * (a + 1) + i + 1, (j + 1) * (a + 1) + i))]); n = normals(v, tr); s = np.sign((n * (v - v.mean(0))).sum()); g2("bun", v, n * s, tr if s > 0 else tr[:, ::-1], np.array(uv), np.ones(len(v)))
    g.save(out); json.dump(dict(neck=[round(float(k) * f, 4) for k, f in zip(B.game(p0) * B.SIZE, (-1, 1, 1))], drop=round(float(low) * B.SIZE, 4)), open(out[:-4] + ".json", "w")); print("written", out)


if __name__ == "__main__": main(*sys.argv[1:4])
