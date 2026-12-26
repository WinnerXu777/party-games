"""A small writer for .glb files: skinned meshes with extra shapes (morph targets), nothing else."""
import json
import struct

import numpy as np

KIND = {1: "SCALAR", 2: "VEC2", 3: "VEC3", 4: "VEC4", 16: "MAT4"}; TYPE = {"f": 5126, "H": 5123, "B": 5121, "I": 5125}


class Glb:
    def __init__(self): self.bin = bytearray(); self.j = dict(asset=dict(version="2.0"), scene=0, scenes=[dict(nodes=[])], nodes=[], meshes=[], materials=[], accessors=[], bufferViews=[], skins=[])

    def acc(self, a, t, norm=False, target=None, box=False):
        a = np.ascontiguousarray(a, dict(f="<f4", H="<u2", B="u1", I="<u4")[t]); k = 1 if a.ndim == 1 else int(np.prod(a.shape[1:]))
        while len(self.bin) % 4: self.bin.append(0)
        v = dict(buffer=0, byteOffset=len(self.bin), byteLength=a.nbytes); self.bin += a.tobytes()
        if target: v["target"] = target
        self.j["bufferViews"].append(v); d = dict(bufferView=len(self.j["bufferViews"]) - 1, componentType=TYPE[t], count=len(a), type=KIND[k])
        if norm: d["normalized"] = True
        if box: d["min"] = a.min(0).tolist(); d["max"] = a.max(0).tolist()
        self.j["accessors"].append(d); return len(self.j["accessors"]) - 1

    def node(self, **k): self.j["nodes"].append(k); return len(self.j["nodes"]) - 1

    def skeleton(self, names, parents, places):                                    # joints with no turn of their own in the pose the meshes are bound in
        first = len(self.j["nodes"])
        for n, p, x in zip(names, parents, places): self.node(name=n, translation=(np.asarray(x) - (places[names.index(p)] if p else 0)).tolist())
        for i, p in enumerate(parents):
            if p: self.j["nodes"][first + names.index(p)].setdefault("children", []).append(first + i)
            else: self.j["scenes"][0]["nodes"].append(first + i)
        inv = np.tile(np.eye(4), (len(names), 1, 1)); inv[:, :3, 3] = -np.asarray(places); self.j["skins"].append(dict(joints=[first + i for i in range(len(names))], inverseBindMatrices=self.acc(inv.transpose(0, 2, 1).reshape(-1, 16), "f")))

    def mesh(self, name, v, n, tris, weights=None, uv=None, color=None, shapes=None, extra=None):
        """weights: V x bones; shapes: {name: (moved by, normal changed by)}"""
        at = dict(POSITION=self.acc(v, "f", target=34962, box=True), NORMAL=self.acc(n, "f", target=34962))
        if uv is not None: at["TEXCOORD_0"] = self.acc(uv, "f", target=34962)
        if color is not None: at["COLOR_0"] = self.acc(np.clip(color * 255 + .5, 0, 255), "B", True, 34962)
        if weights is not None:
            j = np.argsort(-weights, 1)[:, :4]; w = np.take_along_axis(weights, j, 1); w = w / w.sum(1, keepdims=True); w = np.round(w * 255); w[:, 0] += 255 - w.sum(1); at["JOINTS_0"] = self.acc(np.where(w > 0, j, 0), "B", target=34962); at["WEIGHTS_0"] = self.acc(w, "B", True, 34962)
        p = dict(attributes=at, indices=self.acc(np.asarray(tris).ravel(), "H" if len(v) < 65535 else "I", target=34963), material=self.mat(name)); m = dict(name=name, primitives=[p])
        if shapes: p["targets"] = [dict(POSITION=self.acc(a, "f", target=34962, box=True), NORMAL=self.acc(b, "f", target=34962)) for a, b in shapes.values()]; m["extras"] = dict(targetNames=list(shapes)); m["weights"] = [0] * len(shapes)
        self.j["meshes"].append(m); k = dict(name=name, mesh=len(self.j["meshes"]) - 1)
        if weights is not None: k["skin"] = 0
        if extra: k["extras"] = extra
        self.j["scenes"][0]["nodes"].append(self.node(**k))

    def mat(self, name): self.j["materials"].append(dict(name=name, doubleSided=True)); return len(self.j["materials"]) - 1

    def save(self, path):
        self.j["buffers"] = [dict(byteLength=len(self.bin))]; j = json.dumps(self.j, separators=(",", ":")).encode(); j += b" " * (-len(j) % 4); b = bytes(self.bin) + b"\0" * (-len(self.bin) % 4)
        open(path, "wb").write(struct.pack("<III", 0x46546C67, 2, 28 + len(j) + len(b)) + struct.pack("<II", len(j), 0x4E4F534A) + j + struct.pack("<II", len(b), 0x004E4942) + b)


def normals(v, tris, same=None):
    """Smooth normals; same: index of the first vertex at the same place, so that seams in the texture do not show."""
    n = np.zeros_like(v, dtype=float); t = np.asarray(tris); f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    for k in range(3): np.add.at(n, t[:, k] if same is None else same[t[:, k]], f)
    if same is not None: n = n[same]
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
