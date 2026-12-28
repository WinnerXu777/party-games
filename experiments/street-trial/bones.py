"""Gives a finished person (../city-people) bones again, so that they can be hit, fall and get up, and brings recorded moves onto those bones.

    RB=/path/to/microsoft-rocketbox CMU=/path/to/cmu-mocap python bones.py NAME SITE/people

The page draws people from stored moments, which cannot react to anything. This reads SITE/people/NAME.json + .bin.gz, finds out which bones each
point follows (from how close it stays to the body while the person walks) and writes NAME.bones.json: skeleton, weights and the moves in MOVES.
"""
import base64, gzip, json, os, re, sys
import bpy
import numpy as np
from mathutils import Quaternion, Vector
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation as R

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, HERE + "/../city-people"]
import person as P                                                                # noqa: E402
from bvh import read                                                              # noqa: E402

CMU = os.environ.get("CMU", "CMU")
MOVES = {                                                                         # recording, first and last picture at 30 a second (mocap.cs.cmu.edu, free for any use)
    "guard": ("143_23", 14, 26), "jab": ("143_23", 28, 66), "cross": ("143_23", 66, 96), "body": ("143_23", 96, 126),
    "fall_back": ("90_18", 13, 60), "up_back": ("140_09", 14, 150), "up_front": ("140_01", 30, 142),
}
FOLLOWS = {"Pelvis": "Hips", "Spine": "LowerBack", "Spine1": "Spine", "Spine2": "Spine1", "Neck": "Neck1", "Head": "Head", **{f"{a} {b}": s + c for a, s in (("L", "Left"), ("R", "Right")) for b, c in (("Clavicle", "Shoulder"), ("UpperArm", "Arm"), ("Forearm", "ForeArm"), ("Hand", "Hand"), ("Thigh", "UpLeg"), ("Calf", "Leg"), ("Foot", "Foot"), ("Toe0", "ToeBase"))}}
WANTED = re.compile(r"Bip01 (Pelvis|Spine\d?|Neck|Head|[LR] (Clavicle|UpperArm|Forearm|Hand|Thigh|Calf|Foot|Toe0|Finger\d+))")
LIMBS = {f"{a} {b}": f"{a} {c}" for a in "LR" for b, c in (("UpperArm", "Forearm"), ("Forearm", "Hand"), ("Thigh", "Calf"), ("Calf", "Foot"))}
quat = lambda m: np.array([(q := m.to_quaternion().normalized()).x, q.y, q.z, q.w])


def finished(site, name):
    """every point of the finished person in every stored moment"""
    h = json.load(open(f"{site}/{name}.json")); buf = gzip.open(f"{site}/{name}.bin.gz").read(); n, M, K = h["points"], h["moments"], len(h["ways"]); at = lambda t, o, k: np.frombuffer(buf, t, k, o)
    mean = at("f4", h["mean"], n * 3).reshape(n, 3); mix = at("f4", h["mix"], M * K).reshape(M, K); ways = np.stack([at("i2" if w else "i1", o, n * 3).reshape(3, n) for o, w in h["ways"]]).astype(np.float32)
    return h, lambda f: mean + np.tensordot(mix[f], ways, 1).T, at("u4", h["same"], n), {k: at("u4", p[0], p[1]).reshape(-1, 3) for k, p in h["parts"].items()}


def chain(names, par, off, turn, hips):
    """bone to bone turns -> turns and places in the world; the hips are the first bone"""
    G, X = [], []
    for b, p in enumerate(par):
        if p < 0: G.append(R.from_quat(turn[b])); X.append(np.asarray(hips, float))
        else: G.append(G[p] * R.from_quat(turn[b])); X.append(X[p] + G[p].apply(off[b]))
    return np.array([g.as_quat() for g in G]), np.array(X)


def main(name, site):
    K = P.PEOPLE[name]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = 30; seq, acts, *_ = P.night(K)
    n = K["avatar"].split("/")[1]; arm, (body,) = P.load(f"{P.RB}Avatars/{K['avatar']}/Export/{n}.fbx"); u = "Sports_Female_01" if "Female" in n else "Sports_Male_01"; spare, (under,) = P.load(f"{P.RB}Avatars/Professions/{u}/Export/{u}.fbx")
    W = arm.matrix_world; keep = [b for b in arm.data.bones if b.name in seq[0][0] and WANTED.fullmatch(b.name)]
    names = [b.name[6:] for b in keep]; par = [names.index(b.parent.name[6:]) if b.name != P.PEL else -1 for b in keep]; rest = [(W @ b.matrix_local) for b in keep]; rq = np.array([quat(m) for m in rest]); rx = np.array([m.translation[:] for m in rest])
    off = [R.from_quat(rq[p]).inv().apply(rx[b] - rx[p]) if p >= 0 else np.zeros(3) for b, p in enumerate(par)]; print(len(names), "bones", names)
    def posed(i):                                                                 # the skeleton in one moment of the simulation, as person.py sets it
        pose = seq[i][0]; return np.array([quat(pose["Bip01 " + k]) for k in names]), np.array(pose[P.PEL].translation[:])
    def ground(i): return np.array(seq[i][1])
    # ---- the body's own points, and how they hang on the bones
    def flesh(o):
        me = o.data; g = {v.index: v.name[6:] for v in o.vertex_groups}; V = np.array([(o.matrix_world @ v.co)[:] for v in me.vertices]); w = np.zeros((len(V), len(names)), np.float32)
        up = {b.name[6:]: next((names.index(q.name[6:]) for q in [b, *b.parent_recursive] if q.name[6:] in names), 0) for b in arm.data.bones}
        for v in me.vertices:
            for e in v.groups: w[v.index, up.get(g[e.group], 0)] += e.weight
        return V, w / np.maximum(w.sum(1, keepdims=True), 1e-9)
    inv = [R.from_quat(q).inv() for q in rq]
    def bend(V, w, G, X): return sum(w[:, b, None] * (((R.from_quat(G[b]) * inv[b]).apply(V - rx[b])) + X[b]) for b in range(len(names)) if w[:, b].any())
    # ---- which bones each finished point follows: those of the body points it stays closest to in many moments of the walk
    h, points, same, parts = finished(site, name); A = {a["name"]: a for a in h["acts"]}; m0 = A["stand"]["first"]; shots = [(m0, acts["stand"]["first"])]
    for a, many in (("walk", 14), ("start", 4), ("left", 3)):
        c, N = A[a]["count"], acts[a]["count"]; m = np.unique(np.linspace(0, c - 1, many).astype(int)); shots += [(A[a]["first"] + i, acts[a]["first"] + int(round(i * N / c if A[a]["loop"] else i * (N - 1) / (c - 1)))) for i in m]
    H, S = flesh(body), flesh(under); pick = np.random.default_rng(1).permutation(len(S[0]))[:1800]; S = (S[0][pick], S[1][pick]); weights = np.zeros((h["points"], len(names)), np.float32); T = {k: np.unique(t) for k, t in parts.items()}; far = None; Y = []
    for m, i in shots:
        G, X = chain(names, par, off, *posed(i)); g = np.linalg.inv(ground(i)) if A["walk"]["first"] <= m < A["walk"]["first"] + A["walk"]["count"] or True else np.eye(4); loc = lambda V: V @ g[:3, :3].T + g[:3, 3]; Y.append((points(m), loc(bend(*S, G, X)), loc(bend(*H, G, X))))
    x0, _, h0 = Y[0]; bare = np.unique(np.concatenate([T[k] for k in ("head", "skin") if k in T])); d, j = cKDTree(h0).query(x0[bare]); weights[bare] = H[1][j]; print("skin lies", (1000 * d.mean()).round(1), "mm from the avatar, standing;", [round(1000 * float(cKDTree(y[2]).query(y[0][bare])[0].mean()), 1) for y in Y[1:]], "mm walking")
    rest_ = np.setdiff1d(np.arange(h["points"]), bare); on = {k: np.intersect1d(T[k], rest_) for k in T}
    for k, idx in on.items():
        B = S if k == "cloth" else (H[0][::3], H[1][::3])
        for c in np.array_split(idx, max(1, len(idx) // 3000)):
            D = 0
            for y in Y: b = y[1] if k == "cloth" else y[2][::3]; D = D + np.sqrt(np.maximum(((y[0][c] ** 2).sum(1)[:, None] + (b ** 2).sum(1)[None] - 2 * y[0][c] @ b.T), 0))
            D /= len(Y); q = np.argpartition(D, 8, 1)[:, :8]; e = np.take_along_axis(D, q, 1); e = np.exp(-((e - e.min(1, keepdims=True)) / .018) ** 2); e /= e.sum(1, keepdims=True); weights[c] = np.einsum("pk,pkb->pb", e, B[1][q])
    if "cloth" in on:                                                             # evened out along the cloth
        t = np.concatenate([parts["cloth"]]); s = same[t]; e = np.concatenate([s[:, [0, 1]], s[:, [1, 2]], s[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]); N = h["points"]; L = coo_matrix((np.ones(len(e), np.float32), (e[:, 0], e[:, 1])), (N, N)).tocsr(); L.data[:] = 1; deg = np.maximum(np.asarray(L.sum(1)).ravel(), 1); q = np.zeros_like(weights); cnt = np.bincount(same, minlength=N); np.add.at(q, same, weights); q /= np.maximum(cnt, 1)[:, None]; roots = np.unique(same[on["cloth"]])
        for _ in range(14): q[roots] = .5 * q[roots] + .5 * (L[roots] @ q) / deg[roots][:, None]
        weights[on["cloth"]] = q[same[on["cloth"]]]
    top = np.argsort(-weights, 1)[:, :4]; w4 = np.take_along_axis(weights, top, 1); w4 /= np.maximum(w4.sum(1, keepdims=True), 1e-9); w8 = np.round(w4 * 255).astype(int); w8[:, 0] += 255 - w8.sum(1)
    G0, X0 = chain(names, par, off, *posed(shots[0][1])); g = np.linalg.inv(ground(shots[0][1])); assert abs(g[:3, :3] - np.eye(3)).max() < 1e-3; X0 = X0 + g[:3, 3]
    # ---- how well the bones alone draw the walk, against the simulated cloth
    full = np.zeros_like(weights); np.put_along_axis(full, top, w4, 1); i0 = [R.from_quat(q).inv() for q in G0]
    for (m, i), y in list(zip(shots, Y))[1:15:4]:
        G, X = chain(names, par, off, *posed(i)); z = sum(full[:, b, None] * ((R.from_quat(G[b]) * i0[b]).apply(x0 - X0[b]) + X[b]) for b in range(len(names))); gi = np.linalg.inv(ground(i)); e = np.linalg.norm(z @ gi[:3, :3].T + gi[:3, 3] - y[0], axis=1); print("moment", m, "points off by (mm)", (1000 * e.mean()).round(1), "worst of a hundred", (1000 * np.quantile(e, .99)).round(1))
    # ---- recorded moves, turned from their skeleton to ours: both start as a T
    turn = R.from_matrix([[1, 0, 0], [0, 0, -1], [0, 1, 0]]); main_ = [k for k in names if k in FOLLOWS]; moves = {}; leg = np.linalg.norm(off[names.index("L Calf")]) + np.linalg.norm(off[names.index("L Foot")])
    standing = np.array([(R.from_quat(G0[p]).inv() * R.from_quat(G0[b])).as_quat() if p >= 0 else G0[b] for b, p in enumerate(par)]); bones_of = {}
    for mv, (c, a, z) in MOVES.items():
        if c not in bones_of: bones_of[c] = read(f"{CMU}/data/{int(c.split('_')[0]):03d}/{c}.bvh")
        bn, bp, BG, BX = bones_of[c]; ix = lambda k: bn.index(FOLLOWS[k]); size = leg / (np.linalg.norm(BX[0, bn.index("LeftLeg")] - BX[0, bn.index("LeftUpLeg")]) + np.linalg.norm(BX[0, bn.index("LeftFoot")] - BX[0, bn.index("LeftLeg")]))
        ref = {}
        for k in main_:
            r0 = R.from_quat(rq[names.index(k)])
            if k in LIMBS: v = rx[names.index(LIMBS[k])] - rx[names.index(k)]; s = turn.apply(BX[0, ix(LIMBS[k])] - BX[0, ix(k)]); r0 = R.align_vectors([s / np.linalg.norm(s)], [v / np.linalg.norm(v)])[0] * r0
            ref[k] = r0
        F = range(a, z + 1); Q, Z = [], []
        for f in F:
            glob = {k: turn * R.from_quat(BG[f, ix(k)]) * R.from_quat(BG[0, ix(k)]).inv() * turn.inv() * ref[k] for k in main_}; q = standing.copy()
            for k in ("L UpperArm", "R UpperArm", "L Thigh", "R Thigh"):          # elbows and knees bend like hinges: the upper bone rolls until they do
                low = LIMBS[k]; a_, c_ = glob[k].apply([1, 0, 0]), glob[low].apply([1, 0, 0]); n_ = -np.cross(a_, c_); s_ = np.linalg.norm(n_); w_ = float(np.clip((s_ - .1) / .25, 0, 1)); z0 = glob[k].apply([0, 0, 1]); z_ = z0 * (1 - w_) + w_ * n_ / max(s_, 1e-6)
                for o_, x_ in ((k, a_), (low, c_)): z2 = z_ - x_ * (z_ @ x_); z2 /= np.linalg.norm(z2); glob[o_] = R.from_matrix(np.c_[x_, np.cross(z2, x_), z2])
            g_ = []
            for b, k in enumerate(names):
                g_.append(glob[k] if k in glob else g_[par[b]] * R.from_quat(standing[b])); q[b] = (g_[par[b]].inv() * g_[b] if par[b] >= 0 else g_[b]).as_quat()
            Q.append(q); Z.append(turn.apply(BX[f, 0]) * size)
        Q, Z = np.array(Q), np.array(Z); fwd = lambda q: (R.from_quat(q) * R.from_quat(rq[0]).inv()).apply([0, -1, 0])
        i_ = -1 if mv.startswith("up_") else 0; v = fwd(Q[i_, 0]); yaw = R.from_euler("z", -np.arctan2(v[0], -v[1])); Q[:, 0] = (yaw * R.from_quat(Q[:, 0])).as_quat(); Z = yaw.apply(Z - [*Z[i_][:2], 0])      # looks along -y when it stands, at the middle
        low = np.array([bend(*S, *chain(names, par, off, q, p))[:, 2].min() for q, p in zip(Q, Z)]); from scipy.ndimage import gaussian_filter1d, minimum_filter1d
        lift = np.minimum(gaussian_filter1d(minimum_filter1d(low, 5), 2), low + .012); Z[:, 2] -= lift; print(mv, c, len(Q), "pictures; lowest point was", low.round(3)[::max(1, len(low) // 8)], flush=True)
        for b in range(len(names)):
            for f in range(1, len(Q)):
                if Q[f, b] @ Q[f - 1, b] < 0: Q[f, b] *= -1
        moves[mv] = dict(count=len(Q), q=pack(np.round(Q[:, [names.index(k) for k in main_]] * 32767).astype("<i2")), hips=np.round(Z, 4).tolist())
    json.dump(dict(names=names, par=par, off=np.round(off, 5).tolist(), rest=np.round(G0, 6).tolist(), at=np.round(X0, 5).tolist(), stand=np.round(standing, 6).tolist(), moment=m0, moved=[names.index(k) for k in main_], bones=pack(top.astype("u1")), weights=pack(w8.astype("u1")), fps=30, moves=moves), open(f"{site}/{name}.bones.json", "w")); print("MB", round(os.path.getsize(f"{site}/{name}.bones.json") / 1e6, 2))


pack = lambda a: base64.b64encode(a.tobytes()).decode()
if __name__ == "__main__": main(*sys.argv[1:3])
