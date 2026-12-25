"""What hangs on the Stand-In: loose hair down to the waist and two long white water sleeves that reach the floor.

    python hang_stand_in.py ROBE.npz POSES_E.npz OUT.npz
"""
import sys

import bpy
import numpy as np

import drape as D
import moves as M
import who
from faces import CANON, Head
from human import Human


def main(robe, poses, out, nu=30, nv=54, ha=64, hv=40):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 48; H = Human(CANON); m = H.pose(M.turns(H, M.HANG)); x = H.skin(m); body = [H.f[i] for i in H.faces("body")]; wr = np.load(poses)["hang"]; cloths = []; res = {}
    g = np.linspace(-1, 1, 9); D.solid(D.mesh("floor", [(a, b, 0) for b in g for a in g], [(j * 9 + i, j * 9 + i + 1, j * 9 + i + 10, j * 9 + i + 9) for j in range(8) for i in range(8)]), .004); D.solid(D.mesh("robe", wr, [[i for i in q if i >= 0] for q in np.load(robe)["f"]]), .005)
    hd = Head(who.STAND_IN); at = hd.h.head("head"); hx = hd.v + (m["head"] @ np.r_[H.head("head"), 1])[:3] - at; D.solid(D.mesh("head", hx, hd.quads), .006)
    for S, s in (("L", 1), ("R", -1)):                                             # a sleeve: a flat tube sewn to the cuff, a metre and more of thin silk
        w = (m["wrist." + S] @ np.r_[H.head("wrist." + S), 1])[:3]; V = []; rng = np.random.default_rng(7 if s > 0 else 8); ph = rng.uniform(0, 6, 3)
        for j in range(nv):
            z = w[2] + .02 - j / (nv - 1) * 1.16; k = min(1, j / 8)
            for i in range(nu): a = 2 * np.pi * i / nu; V.append((w[0] + (.030 + .012 * k) * np.sin(a) * (1 + .2 * np.sin(3 * a + ph[0])) + s * .012 * k, w[1] + (.045 + .075 * k) * np.cos(a) - .01 * k + .012 * k * np.sin(5 * a + ph[1]), z))
        V = np.array(V); V[:, 2] = np.where(V[:, 2] < .02, .02 + (V[:, 2] - .02) * .02, V[:, 2]) if False else V[:, 2]; V[:, 2] += .26 * (np.arange(len(V)) // nu) / nv * 0; F = [(j * nu + i, j * nu + (i + 1) % nu, (j + 1) * nu + (i + 1) % nu, (j + 1) * nu + i) for j in range(nv - 1) for i in range(nu)]
        low = V[:, 2].min(); extra = max(0, .03 - low); t = (V[:, 2].max() - V[:, 2]) / (V[:, 2].max() - low); V[:, 2] += extra * t; V[:, 1] -= .10 * np.sin(t * 9) * t * 0 + 0      # starts pushed together above the floor
        o = D.mesh("sleeve" + S, V, F); D.cloth(o, mass=.08, stretch=10, bend=.05, damp=3, air=1.5, pin=(np.arange(len(V)) < nu * 2) * 1.0, gap=.004, own=.003, quality=6); cloths.append(o); res["f_sleeve" + S] = np.array(F); res["n_sleeve"] = nu; t2 = np.array(V)
    top = hx[hd.of == hd.of[np.argmax(hx[:, 2])]].mean(0); c = np.array([0, top[1] + .012, 0]); V = []; a0 = .92; an = np.linspace(a0, 2 * np.pi - a0, ha)      # hair: leaves the face free, falls over shoulders and back
    ez = (m["head"] @ np.r_[H.head("eye.L"), 1])[2]
    for j in range(hv):
        t = j / (hv - 1); z = ez + .085 - t * .80
        for i, a in enumerate(an): r = .098 + .012 * min(1, t * 6) + .004 * np.sin(11 * a + 1) * min(1, t * 4) + .10 * max(0, t - .22); V.append((c[0] - r * np.sin(a) * (.92 if t < .2 else 1), -.045 - r * 1.12 * np.cos(a), z))
    F = [(j * ha + i, j * ha + i + 1, (j + 1) * ha + i + 1, (j + 1) * ha + i) for j in range(hv - 1) for i in range(ha - 1)]; o = D.mesh("hair", V, F); D.cloth(o, mass=.12, stretch=15, bend=.12, damp=4, air=1, pin=(np.arange(len(V)) < ha * 2) * 1.0, gap=.005, quality=6); cloths.append(o); res["f_hair"] = np.array(F); res["n_hair"] = ha
    r = D.run(110, lambda f: None, cloths, {110}, 20)[110]; np.savez(out, sleeveL=r[0], sleeveR=r[1], hair=r[2], **res)


if __name__ == "__main__": main(*sys.argv[1:4])
