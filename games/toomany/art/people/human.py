"""People from the MakeHuman base mesh (CC0): shape, age, expression and pose, as plain numpy arrays.

    MH=/path/to/makehuman/makehuman/data        # https://github.com/makehumancommunity/makehuman, folder makehuman/data (assets are CC0)

Units are metres, z up, the person looks towards -y and their left hand is at +x (Blender's front view).
"""
import json
import os

import numpy as np

MH = os.environ.get("MH", "/home/user/dl/mh/makehuman/data")


def _obj(path):
    v, vt, f, ft, g, name = [], [], [], [], [], ""
    for line in open(path):
        p = line.split()
        if not p: continue
        if p[0] == "v": v.append([float(x) for x in p[1:4]])
        elif p[0] == "vt": vt.append([float(x) for x in p[1:3]])
        elif p[0] == "g": name = p[1]
        elif p[0] == "f": q = [x.split("/") for x in p[1:]]; f.append([int(x[0]) - 1 for x in q]); ft.append([int(x[1]) - 1 if len(x) > 1 and x[1] else 0 for x in q]); g.append(name)
    return np.array(v), np.array(vt), f, ft, np.array(g)


_cache = {}


def base():
    if "base" not in _cache: _cache["base"] = _obj(f"{MH}/3dobjs/base.obj")
    return _cache["base"]


def target(name):
    if name not in _cache:
        a = np.array([[float(x) for x in l.split()] for l in open(f"{MH}/targets/{name}.target") if l.strip() and l[0] != "#"]).reshape(-1, 4)          # some targets are empty
        _cache[name] = (a[:, 0].astype(int), a[:, 1:4])
    return _cache[name]


def macro(sex="male", race="asian", age=0.3, height=0.0, weight=0.0):
    """age 0 young .. 1 old; height and weight -1 .. 1"""
    t = {}
    for a, k in (("young", 1 - age), ("old", age)):
        if k <= 0: continue
        t[f"macrodetails/{race}-{sex}-{a}"] = k; w = "minweight" if weight < 0 else "maxweight"
        t[f"macrodetails/universal-{sex}-{a}-averagemuscle-averageweight"] = k * (1 - abs(weight))
        if weight: t[f"macrodetails/universal-{sex}-{a}-averagemuscle-{w}"] = k * abs(weight)
        if height: t[f"macrodetails/height/{sex}-{a}-averagemuscle-averageweight-{'max' if height > 0 else 'min'}height"] = k * abs(height)
    return t


def both(name, k):                                                                 # the same change on the left and the right side
    a, b = name.split("/"); return {f"{a}/l-{b}": k, f"{a}/r-{b}": k}


class Human:
    def __init__(self, targets):
        v, self.vt, self.f, self.ft, self.g = base(); v = v.copy()
        for n, k in targets.items():
            i, d = target(n); v[i] += d * k
        self.raw = v; self.v = np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1) * 0.1        # decimetres, y up -> metres, z up
        d = json.load(open(f"{MH}/rigs/default.mhskel")); self.bones = d["bones"]; self.joints = {k: self.v[i].mean(0) for k, i in d["joints"].items()}
        w = json.load(open(f"{MH}/rigs/default_weights.mhw"))["weights"]; self.order = []; seen = set()
        def add(b):
            if b in seen: return
            p = self.bones[b]["parent"]
            if p: add(p)
            seen.add(b); self.order.append(b)
        for b in self.bones: add(b)
        self.W = np.zeros((len(v), len(self.order)), np.float32)
        for b, l in w.items():
            if b in seen and l: a = np.array(l); self.W[a[:, 0].astype(int), self.order.index(b)] = a[:, 1]
        s = self.W.sum(1, keepdims=True); self.W[:, 0] += (s[:, 0] < 1e-6); self.W /= np.maximum(self.W.sum(1, keepdims=True), 1e-6)
        z = self.v[self.verts("body"), 2].min(); self.v[:, 2] -= z; self.joints = {k: p - [0, 0, z] for k, p in self.joints.items()}

    def head(self, b): return self.joints[self.bones[b]["head"]]
    def tail(self, b): return self.joints[self.bones[b]["tail"]]
    def faces(self, *groups): return [i for i, g in enumerate(self.g) if g in groups]
    def verts(self, *groups): return np.unique([k for i in self.faces(*groups) for k in self.f[i]])

    def pose(self, turns):
        """turns: bone -> 3x3 matrix in world axes, applied at the bone's own joint on top of what its parents do. Returns bone -> 4x4."""
        M = {}
        for b in self.order:
            p = self.bones[b]["parent"]; A = M[p] if p else np.eye(4); R = turns.get(b)
            if R is not None: h = self.head(b); T = np.eye(4); T[:3, :3] = R; T[:3, 3] = h - R @ h; A = A @ T
            M[b] = A
        return M

    def skin(self, M, v=None):
        v = self.v if v is None else v; A = np.stack([M[b] for b in self.order]); B = np.einsum("vb,bij->vij", self.W, A)
        return np.einsum("vij,vj->vi", B[:, :3, :3], v) + B[:, :3, 3]


def rot(axis, deg):
    a = np.array({"x": [1, 0, 0], "y": [0, 1, 0], "z": [0, 0, 1]}[axis] if isinstance(axis, str) else axis, float); a /= np.linalg.norm(a); t = np.radians(deg)
    K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]]); return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K


def aim(a, b):
    """the smallest turn that takes direction a to direction b"""
    a = np.asarray(a, float) / np.linalg.norm(a); b = np.asarray(b, float) / np.linalg.norm(b); c = np.cross(a, b); s = np.linalg.norm(c)
    return np.eye(3) if s < 1e-9 else rot(c, np.degrees(np.arctan2(s, a @ b)))


def arm(H, side, upper, fore):
    """Turns for one arm (side: L or R) so that the upper arm and the forearm point these ways."""
    a, b, c = (H.head(k + side) for k in ("upperarm01.", "lowerarm01.", "wrist.")); R = aim(b - a, upper); return {"upperarm01." + side: R, "lowerarm01." + side: R.T @ aim(R @ (c - b), fore) @ R}


def part(R, k):                                                                    # the same turn, k of the way
    c = np.clip((np.trace(R) - 1) / 2, -1, 1); t = np.arccos(c)
    if t < 1e-6: return np.eye(3)
    return rot(np.array([R[2, 1] - R[1, 2], R[0, 2] - R[2, 0], R[1, 0] - R[0, 1]]), np.degrees(t) * k)
