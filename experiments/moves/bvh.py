import numpy as np
from scipy.spatial.transform import Rotation as R
def read(path, step=4, scale=.0564):
    """a BVH file: names, parents, global turns [frame, bone] and places in metres, y up. step 4: 120 to 30 pictures a second"""
    L = open(path).read().split("\n"); names, par, off, ch = [], [], [], []; stack = []; i = 0; cur = -1
    while not L[i].startswith("MOTION"):
        w = L[i].split(); i += 1
        if not w: continue
        if w[0] in ("ROOT", "JOINT"): names.append(w[1]); par.append(cur); off.append(None); ch.append(None); cur = len(names) - 1
        elif w[0] == "End": names.append(names[cur] + "End"); par.append(cur); off.append(None); ch.append([]); cur = len(names) - 1
        elif w[0] == "OFFSET": off[cur] = [float(x) for x in w[1:4]]
        elif w[0] == "CHANNELS": ch[cur] = w[2:]
        elif w[0] == "}": cur = par[cur]
    n = int(L[i + 1].split()[1]); D = np.array([l.split() for l in L[i + 3:i + 3 + n] if l.strip()], float); D = np.vstack([D[:1], D[1::step]]); F = len(D); G = [None] * len(names); P = np.zeros((F, len(names), 3)); k = 0
    for b in range(len(names)):
        c = ch[b]; r = R.identity(F); t = np.tile(off[b], (F, 1)).astype(float); rot = [(j, x) for j, x in enumerate(c) if "rot" in x]; pos = [(j, x) for j, x in enumerate(c) if "pos" in x]
        for j, x in pos: t[:, "XYZ".index(x[0])] = D[:, k + j]
        if rot: r = R.from_euler("".join(x[0] for _, x in rot), D[:, [k + j for j, _ in rot]], degrees=True)
        k += len(c); p = par[b]
        if p < 0: G[b], P[:, b] = r, t
        else: G[b], P[:, b] = G[p] * r, P[:, p] + G[p].apply(t)
    return names, par, np.stack([g.as_quat() for g in G], 1), P * scale
