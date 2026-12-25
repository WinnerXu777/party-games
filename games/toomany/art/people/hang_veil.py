"""The gauze veil hung from the hat's brim over the robed figure: still, and pushed back by the air of walking.

    python hang_veil.py ROBE.npz POSES_A.npz OUT.npz
"""
import sys

import bpy
import numpy as np

import drape as D
import moves as M
from faces import CANON
from human import Human


def main(robe, poses, out, nu=144, nv=22):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 48; H = Human(CANON); body = [H.f[i] for i in H.faces("body")]; x = H.skin(H.pose(M.turns(H, M.STAND))); ph = np.random.default_rng(4).uniform(0, 6.28, 6); V = []
    for j in range(nv):
        k = j / (nv - 1)
        for i in range(nu): a = 2 * np.pi * i / nu; w = .0065 * np.sin(13 * a + ph[0]) + .0050 * np.sin(21 * a + ph[1] + .4 * np.sin(3 * a)) + .003 * np.sin(5 * a + ph[2]); r = .238 + w * (.5 + .9 * k) + .012 * k; V.append((r * np.sin(a), -.045 - r * np.cos(a), 1.752 - k * .45))
    V = np.array(V); F = [(j * nu + i, j * nu + (i + 1) % nu, (j + 1) * nu + (i + 1) % nu, (j + 1) * nu + i) for j in range(nv - 1) for i in range(nu)]; D.solid(D.mesh("body", x, [q for q in body if x[q, 2].min() > 1.0]), .004); D.solid(D.mesh("robe", np.load(poses)["stand"], [[i for i in q if i >= 0] for q in np.load(robe)["f"]]), .004)
    o = D.mesh("veil", V, F); D.cloth(o, mass=.05, stretch=8, bend=.03, damp=2, air=2.5, pin=(np.arange(len(V)) < nu) * 1.0, gap=.004, quality=7); bpy.ops.object.effector_add(type="WIND", rotation=(-np.pi / 2, 0, 0)); e = bpy.context.object.field; e.flow = .4; e.strength = 0; e.noise = 1.5
    def air(f): e.strength = 0 if f < 90 else 130 * min(1, (f - 90) / 20)
    r = D.run(130, air, [o], {85, 130}, 40); np.savez(out, v=V, f=np.array(F), stand=r[85][0], blow=r[130][0], nu=nu)


if __name__ == "__main__": main(*sys.argv[1:4])
