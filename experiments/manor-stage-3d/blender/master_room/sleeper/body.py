"""The one who lies in the bed, step 1: whose shape it is and how he lies. An old, thin man on his right side, knees drawn up, his face to the wall.

    MPFB=/path/to/mpfb/data        # the add-on MPFB from extensions.blender.org, unzipped; its base mesh, targets and rig are CC0 (MakeHuman)

Metres. Standing: z up, he looks towards -y, his left hand is at +x. Lying: x towards the head, y towards the wall he faces, z up from the mattress."""
import gzip, json, os
import numpy as np

MPFB = os.environ["MPFB"]                                                    # the folder data of MPFB 2, see ../README.md
SHAPE = {"macrodetails/asian-male-old": 1.0, "macrodetails/universal-male-old-averagemuscle-averageweight": 0.45, "macrodetails/universal-male-old-averagemuscle-minweight": 0.55, "macrodetails/height/male-old-averagemuscle-averageweight-maxheight": 0.12,
         "neck/measure-neck-circ-decr": 0.45, "head/head-age-incr": 0.5, "head/head-fat-decr": 0.6, "ears/l-ear-scale-incr": 0.45, "ears/r-ear-scale-incr": 0.45, "ears/l-ear-lobe-incr": 0.8, "ears/r-ear-lobe-incr": 0.8, "ears/l-ear-wing-incr": 0.35, "ears/r-ear-wing-incr": 0.35,
         "cheek/l-cheek-volume-decr": 0.8, "cheek/r-cheek-volume-decr": 0.8, "cheek/l-cheek-bones-incr": 0.5, "cheek/r-cheek-bones-incr": 0.5}


def rot(axis, deg):
    a = np.array({"x": [1, 0, 0], "y": [0, 1, 0], "z": [0, 0, 1]}[axis] if isinstance(axis, str) else axis, float); a /= np.linalg.norm(a); t = np.radians(deg); K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]]); return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K

def aim(a, b):
    """The smallest turn that takes direction a to direction b."""
    a = np.asarray(a, float) / np.linalg.norm(a); b = np.asarray(b, float) / np.linalg.norm(b); c = np.cross(a, b); s = np.linalg.norm(c); return np.eye(3) if s < 1e-9 else rot(c, np.degrees(np.arctan2(s, a @ b)))

TURN = rot("z", 180); LIE = rot("y", 90) @ TURN                                  # with his face to the wall; then he tips over onto his right side

def normals(x, t):
    f = np.cross(x[t[:, 1]] - x[t[:, 0]], x[t[:, 2]] - x[t[:, 0]]); n = np.zeros_like(x); [np.add.at(n, t[:, k], f) for k in range(3)]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)


class Man:
    """The base mesh with its shape and its bones."""
    def __init__(s, shape=SHAPE):
        v, vt, f, ft, g, name = [], [], [], [], [], ""
        for line in open(f"{MPFB}/3dobjs/base.obj"):
            p = line.split()
            if not p: continue
            if p[0] == "v": v.append([float(q) for q in p[1:4]])
            elif p[0] == "vt": vt.append([float(q) for q in p[1:3]])
            elif p[0] == "g": name = p[1]
            elif p[0] == "f": q = [x.split("/") for x in p[1:]]; f.append([int(x[0]) - 1 for x in q]); ft.append([int(x[1]) - 1 for x in q]); g.append(name)
        v = np.array(v); s.vt, s.f, s.ft, s.g = np.array(vt), f, ft, np.array(g)
        for n, k in shape.items():
            a = np.array([[float(q) for q in l.split()] for l in gzip.open(f"{MPFB}/targets/{n}.target.gz", "rt") if l.strip() and l[0] != "#"]).reshape(-1, 4); v[a[:, 0].astype(int)] += a[:, 1:] * k
        s.v = np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1) * 0.1; body = s.verts("body"); s.v[:, 2] -= s.v[body, 2].min()
        s.bones = json.load(open(f"{MPFB}/rigs/standard/rig.default.json")); W = json.load(open(f"{MPFB}/rigs/standard/weights.default.json"))["weights"]; s.order = []
        def add(b):
            if b in s.order: return
            p = s.bones[b].get("parent"); p and add(p); s.order.append(b)
        [add(b) for b in s.bones]; s.W = np.zeros((len(v), len(s.order)), np.float32)
        for b, l in W.items():
            if b in s.order and l: a = np.array(l); s.W[a[:, 0].astype(int), s.order.index(b)] = a[:, 1]
        s.W[:, 0] += s.W.sum(1) < 1e-6; s.W /= s.W.sum(1, keepdims=True)
    def faces(s, *groups): return [i for i, g in enumerate(s.g) if g in groups]
    def verts(s, *groups): return np.unique([k for i in s.faces(*groups) for k in s.f[i]])
    def tris(s, *groups): f = [s.f[i] for i in s.faces(*groups)]; return np.array([(q[0], q[1], q[2]) for q in f] + [(q[0], q[2], q[3]) for q in f if len(q) == 4])
    def at(s, b, e="head"):
        q = s.bones[b][e]; return s.v[s.verts(q["cube_name"])].mean(0) if q["strategy"] == "CUBE" else s.v[q["vertex_index"]] if q["strategy"] == "VERTEX" else s.v[q["vertex_indices"]].mean(0)
    def head(s, b): return s.joint[b]
    def pose(s, turns, root=None):
        """turns: bone -> 3x3 in the axes of the one who stands, applied at the bone's own joint on top of what its parents do. root: 4x4 for the whole man. Returns bone -> 4x4."""
        M = {}
        for b in s.order:
            p = s.bones[b].get("parent"); A = M[p] if p else (np.eye(4) if root is None else root); R = turns.get(b)
            if R is not None: h = s.joint[b]; T = np.eye(4); T[:3, :3] = R; T[:3, 3] = h - R @ h; A = A @ T
            M[b] = A
        return M
    @property
    def joint(s):
        if not hasattr(s, "_j"): s._j = {b: s.at(b) for b in s.order}
        return s._j
    def skin(s, M, v=None):
        v = s.v if v is None else v; B = np.einsum("vb,bij->vij", s.W, np.stack([M[b] for b in s.order])); return np.einsum("vij,vj->vi", B[:, :3, :3], v) + B[:, :3, 3]


# directions of upper arm and forearm; hip and knee in degrees, forwards is positive; the back bent forwards
SEWN = dict(Lu=(1, 0, .02), Lf=(1, 0, .02), Ru=(-1, 0, .02), Rf=(-1, 0, .02), Lh=0, Lk=2, Rh=0, Rk=2, Ls=0, Rs=0, back=0, neck=0, tilt=0, shrugL=0, shrugR=0, toes=0)
SLEEP = dict(Lu=(.10, -.40, -1), Lf=(-.62, -1, -.30), Ru=(-.05, -1, -.62), Rf=(.03, -.62, .78), Lh=56, Lk=78, Rh=36, Rk=60, Ls=25, Rs=-1, back=26, neck=14, tilt=-3, shrugL=14, shrugR=16, toes=28)

def mix(a, b, k):
    k = float(np.clip(k, 0, 1)); k = k * k * (3 - 2 * k); out = {}
    for n in a: x, y = (np.asarray(q[n], float) for q in (a, b)); x, y = (x / np.linalg.norm(x), y / np.linalg.norm(y)) if x.ndim else (x, y); out[n] = x * (1 - k) + y * k
    return out

def turns(m, p):
    t = {}; 
    for s, d in (("L", 1), ("R", -1)):
        a, b, c = (m.joint[k + s] for k in ("upperarm01.", "lowerarm01.", "wrist.")); R = aim(b - a, p[s + "u"]); C = rot("z", -d * p["shrug" + s]); t["clavicle." + s] = C; t["upperarm01." + s] = C.T @ R; t["lowerarm01." + s] = R.T @ aim(R @ (c - b), p[s + "f"]) @ R
        t["upperleg01." + s] = rot("y", d * p[s + "s"]) @ rot("x", -p[s + "h"]); t["lowerleg01." + s] = rot("x", p[s + "k"]); t["foot." + s] = rot("x", p["toes"])
    for b in ("spine05", "spine04", "spine03", "spine02", "spine01"): t[b] = rot("x", p["back"] / 5)
    back = rot("x", p["back"]); [t.update({f"clavicle.{s}": t[f"clavicle.{s}"]}) for s in "LR"]
    for s in "LR": C = t["clavicle." + s]; R = aim(m.joint["lowerarm01." + s] - m.joint["upperarm01." + s], p[s + "u"]); t["upperarm01." + s] = (back @ C).T @ R      # the arms point where the pose says, whatever the back does
    for b in ("neck01", "neck02", "neck03", "head"): t[b] = rot("y", p["tilt"] / 4) @ rot("x", p["neck"] / 4)
    return t


def lie(m, p=SLEEP, k=1.0, up=0.0, head=0.955):
    """The whole man's place in the bed: k of the way from standing (0) to lying (1), `up` above the mattress. head: where the crown of his head comes to lie."""
    key = json.dumps({n: np.round(np.asarray(v, float), 4).tolist() for n, v in SLEEP.items()})
    if getattr(m, "_lie", (None,))[0] != key: R = np.eye(4); R[:3, :3] = LIE; x = m.skin(m.pose(turns(m, SLEEP), R))[m.verts("body")]; m._lie = key, np.array([head - x[:, 0].max(), 0.045 - np.median(x[(x[:, 0] > x[:, 0].max() - 0.9), 1]), 0.012 - np.percentile(x[:, 2], 0.4)]), m.joint["spine03"]
    _, to, mid = m._lie; A = np.eye(4); A[:3, :3] = rot("y", 90 * k) @ TURN; end = np.eye(4); end[:3, :3] = LIE; end[:3, 3] = to; c = (end @ np.r_[mid, 1])[:3]; A[:3, 3] = mid * (1 - k) + c * k - A[:3, :3] @ mid + [0, 0, up]; return A


if __name__ == "__main__":
    m = Man(); b = m.verts("body"); print("height", np.ptp(m.v[b, 2]).round(3)); x = m.skin(m.pose(turns(m, SLEEP), lie(m))); print(x[b].min(0).round(3), x[b].max(0).round(3)); h = x[b]; h = h[h[:, 0] > 0.76]; print("head", h.min(0).round(3), h.max(0).round(3)); np.savez("/tmp/man.npz", x=x, t=m.tris("body"), b=b)
