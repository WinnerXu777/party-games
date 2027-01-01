# Takes one calm face out of people.bin for the statues: writes sculpt.js.  python3 face.py PEOPLE_DIR ../sculpt.js
import sys, json, gzip, numpy as np
d, out = sys.argv[1:3]; j = json.load(open(d + '/people.json')); b = gzip.open(d + '/people.bin').read(); m = j['meshes']['head/lan']
g = lambda k, t: np.frombuffer(b, t, m[k][1], m[k][0]); P = g('P', 'i2').reshape(-1, 3) / 8000.; N = g('N', 'i1').reshape(-1, 4)[:, :3] / 127.; T = g('T', 'u2').reshape(-1, 3)
P = P - [P[:, 0].mean(), P[:, 1].mean(), P[:, 2].max() - .24]; print(P.min(0), P.max(0), len(P), len(T))
key = {}; ix = []; Q = []; M = []
for p, n in zip(P, N):
    k = tuple(np.round(p * 2000).astype(int))
    if k not in key: key[k] = len(Q); Q.append(p); M.append(n.copy())
    else: M[key[k]] += n
    ix.append(key[k])
Q = np.array(Q); M = np.array(M); M /= np.linalg.norm(M, axis=1, keepdims=True) + 1e-9; T = np.array(ix)[T]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]
open(out, 'w').write('// A calm face for the statues, made by tools/face.py from a head of the Microsoft Rocketbox library (MIT, see LICENSE-Rocketbox.md).\nexport const SCULPT = { face: { p: %s, n: %s, f: %s } };\n' % tuple(json.dumps([float(v) if i < 2 else int(v) for v in a.round(3 if i else 4).ravel()] if i < 2 else a.ravel().tolist(), separators=(',', ':')) for i, a in enumerate([Q, M, T])))
