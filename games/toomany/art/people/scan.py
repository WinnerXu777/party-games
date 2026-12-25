"""Heads from the ICT face model (MIT licence, USC Institute for Creative Technologies): a mesh and shape vectors made from light-stage scans of real people.

    ICT=/path/to/ICT-FaceKit/FaceXModel        # https://github.com/ICT-VGL/ICT-FaceKit

Units are metres, z up, the face looks towards -y, the origin lies between the eyes. No head here is a likeness: every one is a mixture of the 100 shape vectors.
"""
import os
from multiprocessing import Pool

import numpy as np

ICT = os.environ.get("ICT", "/home/user/dl/ict/FaceXModel"); CACHE = os.environ.get("ICT_CACHE", "/home/user/w/ict.npz")
MARKS = [1225, 1888, 1052, 367, 1719, 1722, 2199, 1447, 966, 3661, 4390, 3927, 3924, 2608, 3272, 4088, 3443, 268, 493, 1914, 2044, 1401, 3615, 4240, 4114, 2734, 2509, 978, 4527, 4942, 4857, 1140, 2075, 1147, 4269, 3360, 1507, 1542, 1537, 1528, 1518, 1511, 3742, 3751, 3756, 3721, 3725, 3732, 5708, 5695, 2081, 0, 4275, 6200, 6213, 6346, 6461, 5518, 5957, 5841, 5702, 5711, 5533, 6216, 6207, 6470, 5517, 5966]
EYES = (slice(21451, 23021), slice(23021, 24591))                                  # left and right eyeball


def _read(path, full=False):
    v, vt, f, ft, g, mat = [], [], [], [], [], None
    for l in open(path):
        if l.startswith("v "): v.append(l.split()[1:4])
        elif not full: continue
        elif l.startswith("vt "): vt.append(l.split()[1:3])
        elif l.startswith("usemtl"): mat = l.split()[1]
        elif l.startswith("f "): q = [t.split("/") for t in l.split()[1:]]; q += [("0", "0")] * (4 - len(q)); f.append([int(t[0]) - 1 for t in q]); ft.append([int(t[1]) - 1 for t in q]); g.append(mat)
    v = np.array(v, np.float32); return (v, np.array(vt, np.float32), np.array(f), np.array(ft), np.array(g)) if full else v


def load():
    if not os.path.exists(CACHE):
        v, vt, f, ft, g = _read(f"{ICT}/generic_neutral_mesh.obj", True); names = sorted(n[:-4] for n in os.listdir(ICT) if n.endswith(".obj") and n != "generic_neutral_mesh.obj")
        with Pool() as p: s = p.map(_read, [f"{ICT}/{n}.obj" for n in names])
        np.savez(CACHE, v=v, vt=vt, f=f, ft=ft, g=g, names=np.array(names), d=np.array(s) - v)
    return np.load(CACHE)


def up(p): return np.stack([p[..., 0], -p[..., 2], p[..., 1]], -1) * .01            # centimetres, y up -> metres, z up


class Scan:
    def __init__(self, identity=None, expression=None, moves=()):
        d = load(); names = list(d["names"]); D = d["d"]; v = d["v"].astype(float); self.f, self.ft, self.vt, self.g = d["f"], d["ft"], d["vt"], d["g"].astype(str); c = up(v); mid = (c[EYES[0]].mean(0) + c[EYES[1]].mean(0)) / 2; self.P = c - mid      # P: the same place on the average head
        if identity is not None: v = v + np.einsum("k,kvj->vj", identity, D[[names.index(f"identity{i:03d}") for i in range(100)]])
        for n, k in (expression or {}).items():
            for m in ([n] if n in names else [n + "_L", n + "_R"]): v = v + k * D[names.index(m)]
        s = up(v); s = s - (s[EYES[0]].mean(0) + s[EYES[1]].mean(0)) / 2; soft = np.ones(len(s)); soft[EYES[0]] = soft[EYES[1]] = 0; P = self.P
        for at, r, d in moves:                                                     # sculpting by hand, the same on both sides: a soft pull of d millimetres round a place, r wide (all in millimetres)
            for side in ((1, -1) if at[0] else (1,)): k = np.exp(-(((P * 1000 - np.array(at) * [side, 1, 1]) / np.array(r)) ** 2).sum(1)) * soft; s = s + k[:, None] * np.array(d) * [side, 1, 1] * .001
        self.v = s; self.marks = self.P[MARKS]

    def quads(self, *mats): k = np.isin(self.g, mats); return self.f[k], self.ft[k]

    def part(self, *mats, offset=(0, 0)):
        """Vertices split where the texture is split: positions, places, uv, quads (-1 pads a triangle), and which vertex of the scan each one is"""
        f, ft = self.quads(*mats); key = np.stack([f.ravel(), ft.ravel()], 1); ok = key[:, 0] >= 0; u, inv = np.unique(key[ok], axis=0, return_inverse=True); q = np.full(len(key), -1); q[ok] = inv.ravel(); q = q.reshape(-1, 4); return self.v[u[:, 0]], self.P[u[:, 0]], self.vt[u[:, 1]] - offset, q, u[:, 0]


def triangles(q): a = q[:, :3]; b = q[q[:, 3] >= 0][:, [0, 2, 3]]; return np.concatenate([a, b])


# a flatter bridge, fuller upper lids that fold over the inner corner, wider cheekbones: the shape vectors alone stay too close to the average of the people who were scanned
EAST = [((0, -25, 3), (10, 30, 14), (0, 2.6, 0)), ((22, -16, 21), (20, 30, 9), (0, 1.6, 0)), ((31, -10, 8.5), (15, 14, 5), (0, -1.5, -1.3)), ((18.2, -8, .5), (4.5, 8, 4.5), (.9, -.9, -1.5)), ((45, -1, 0), (8, 14, 7), (.3, 0, .9)), ((44, -2, -26), (14, 30, 12), (1.0, -1.8, 0)), ((0, -45, -33), (11, 20, 10), (0, 2.2, .3)), ((13, -24, -42), (6, 14, 7), (1.0, 0, 0)), ((0, -30, -64), (24, 20, 10), (0, -1.0, 0))]
