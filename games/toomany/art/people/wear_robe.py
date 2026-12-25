"""The robe worn through every pose: cloth simulated over the moving body, one long take per part, so that the folds of each pose are the folds the movement left.

    python wear_robe.py ROBE.npz a|b|c|d|e OUT.npz        # a: stand, offer, raise; b: walk, sit; c: reach; d: a seated guest; e: both arms down. The parts can run side by side, about 3 minutes each.
"""
import sys

import bpy
import numpy as np
from scipy.spatial import cKDTree

import drape as D
import moves as M
from faces import CANON
from human import Human

TAKES = dict(a=[(84, M.CUT, M.STAND, None), (44, M.STAND, M.STAND, "stand"), (56, M.STAND, M.OFFER, None), (44, M.OFFER, M.OFFER, "offer"), (48, M.OFFER, M.RAISE, None), (44, M.RAISE, M.RAISE, "raise")],
             b=[(84, M.CUT, M.STAND, None), (30, M.STAND, M.STAND, None), (160, "walk", None, None), (24, M.STAND, M.STAND, None), (80, M.STAND, M.SIT, None), (44, M.SIT, M.SIT, "sit")],
             c=[(84, M.CUT, M.STAND, None), (20, M.STAND, M.STAND, None), (56, M.STAND, M.REACH, None), (48, M.REACH, M.REACH, "reach")],
             d=[(84, M.CUT, M.STAND, None), (10, M.STAND, M.STAND, None), (80, M.STAND, M.SEATED, None), (56, M.SEATED, M.SEATED, "seated")],
             e=[(84, M.CUT, M.HANG, None), (56, M.HANG, M.HANG, "hang")])                  # (frames, from, to, name to keep it under)


def main(robe, part, out):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 48; H = Human(CANON); r = np.load(robe); V = r["v"]; F = [[i for i in q if i >= 0] for q in r["f"]]; has = lambda *n: [H.order.index(b) for b in H.order if any(s in b for s in n)]
    hand = H.W[:, has("wrist", "finger", "metacarpal")].sum(1); foot = H.W[:, has("toe", "foot")].sum(1); faces = [q for q in (H.f[i] for i in H.faces("body")) if hand[q].max() < .5 and foot[q].max() < .6 and H.v[q, 2].max() < 1.72]          # hands and feet would only snag
    cutpose = H.pose(M.turns(H, M.CUT)); B0 = H.skin(cutpose); bv = H.verts("body"); d, i = cKDTree(B0[bv]).query(V, k=4); w = 1 / (d + .004) ** 2; w /= w.sum(1, keepdims=True); W = (H.W[bv][i] * w[..., None]).sum(1); inv = {b: np.linalg.inv(cutpose[b]) for b in cutpose}
    P = []; keep = {}; start = 114
    for n, a, b, name in TAKES[part]:
        for i in range(1, n + 1):
            if a != "walk": P.append(M.mix(a, b, i / n)); continue
            P.append(M.walk((i / 40) % 1, min(1, i / 40))); j = i - (n - 40)
            if j > 0 and j % 5 == 0: keep[len(P)] = f"walk{(j // 5) % 8}"
        if name: keep[len(P)] = name
    MX = [H.pose(M.turns(H, p)) for p in P]; body = D.solid(D.mesh("body", H.skin(cutpose), faces), .009); o = D.mesh("robe", V, F); z = V[:, 2]; waist = np.exp(-((z - 1.08) / .022) ** 2) * (np.abs(V[:, 0]) < .23); waist[waist < .05] = 0; pin = (z > 1.54) * 1.0
    for S in ("L", "R"):                                                           # the seam along the top of each sleeve stays on the arm, held firmly at the wrist
        a, e = ((cutpose[b + S] @ np.r_[H.head(b + S), 1])[:3] for b in ("upperarm01.", "wrist.")); t = e - a; l = np.linalg.norm(t); t /= l; u = np.array([0, 0, 1.0]) - t * t[2]; u /= np.linalg.norm(u); q = V - a; along = q @ t; k = np.exp(-(q @ np.cross(t, u) / .022) ** 2) * (q @ u > 0) * (along > .02); pin = np.maximum(pin, k * np.clip(.12 + .88 * np.exp(-((along - l * .97) / .03) ** 2), 0, 1))
    pin[pin < .04] = 0; part_of = lambda S, *n: W[:, [H.order.index(b) for b in H.order if b.startswith(n) and b.endswith("." + S)]].sum(1); lead = {}
    for S in "LR": lead["upperarm01." + S] = part_of(S, "upperarm", "shoulder"); lead["lowerarm01." + S] = part_of(S, "lowerarm", "wrist", "finger", "metacarpal")
    lead["spine01"] = np.clip(1 - sum(lead.values()), 0, 1); D.lead(o, lead, {b: [m[b] @ inv[b] for m in MX] for b in lead}); D.cloth(o, pin=pin, tight=waist, tighter=.32, own=.004, bend=2.5, alone=(np.abs(V[:, 0]) < .26) * 1.0, quality=5); wind = floor = None
    sits = {"b": 124, "d": 136}.get(part, 0)
    if part == "b":
        bpy.ops.object.effector_add(type="WIND", rotation=(-np.pi / 2, 0, 0)); wind = bpy.context.object.field; wind.strength = 0; wind.flow = .3           # the air a walker walks into
    if sits:
        soles = [min(H.skin(m)[bv, 2].min(), .6) for m in MX[-sits:]]; g = np.linspace(-1, 1, 21); FV = np.array([(x, y, 0) for y in g for x in g]); floor = D.solid(D.mesh("floor", FV - [0, 0, .5], [(j * 21 + i, j * 21 + i + 1, j * 21 + i + 22, j * 21 + i + 21) for j in range(20) for i in range(20)]), .006)            # sitting down: the floor comes up instead of the person going down

    def move(f):
        D.put(body, H.skin(MX[f - 1]))
        if wind: i = f - start; wind.strength = 130 * np.clip(i / 40, 0, 1) * np.clip((176 - i) / 16, 0, 1)
        if sits: n = f - (len(P) - sits); D.put(floor, FV + [0, 0, soles[n - 1] - .004 if n > 24 else -.5 + .48 * max(n, 0) / 24])
    got = D.run(len(P), move, [o], set(keep), 40); np.savez(out, **{keep[f]: got[f][0] for f in got})


if __name__ == "__main__": main(*sys.argv[1:4])
