"""A second, coarse list of triangles for the heads, over the same points, for people farther away: python far_heads.py KIT      (after faces.py)"""
import heapq, json, sys
import numpy as np

for sex in "MF":
    f = f"{sys.argv[1]}/head_{sex}"; h = json.load(open(f + ".json")); b = open(f + ".bin", "rb").read()
    if "far" in h: b = b[:h["far"][0]]
    g = lambda k, t: np.frombuffer(b, t, h[k][1], h[k][0]); x = g("at", "f4").reshape(-1, 3).astype(float); T = g("tris", "u4").reshape(-1, 3).astype(int); same = g("same", "u4").astype(int); shared = np.bincount(same)[same] > 1
    near = {i: set() for i in range(len(x))}; tris = {i: tuple(t) for i, t in enumerate(T)}
    for i, t in tris.items(): [near[v].add(i) for v in t]
    n = lambda p, q, r: np.cross(x[q] - x[p], x[r] - x[p]); heap = []; face = lambda v: 1 + 2.5 * (x[v, 1] < x[:, 1].min() + .05)
    def look(a):                                                                   # what it costs to move point a onto a neighbour
        if shared[a]: return
        for t in near[a]:
            for c in tris[t]:
                if c != a:
                    d = x[c] - x[a]; e = max((abs(d @ (m := n(*tris[k]))) / (np.linalg.norm(m) + 1e-12) for k in near[a]), default=0); heapq.heappush(heap, ((e + .06 * np.linalg.norm(d)) * face(a), a, c, len(near[a])))
    [look(a) for a in near]; left = len(tris)
    while heap and left > 760:
        _, a, c, k = heapq.heappop(heap)
        if k != len(near[a]) or not near[a] or not any(c in tris[t] for t in near[a]): continue
        ok = True
        for t in near[a]:
            if c in tris[t]: continue
            u, v = n(*tris[t]), n(*[c if q == a else q for q in tris[t]])
            if u @ v < .3 * np.linalg.norm(u) * np.linalg.norm(v) or np.linalg.norm(v) < 1e-9: ok = False; break
        if not ok: continue
        for t in list(near[a]):
            old = tris[t]; [near[q].discard(t) for q in old]
            if c in old: del tris[t]; left -= 1
            else: tris[t] = tuple(c if q == a else q for q in old); [near[q].add(t) for q in tris[t]]
        [look(q) for q in {q for t in near[c] for q in tris[t]}]
    q = np.array(list(tris.values()), "u4"); b += b"\0" * (-len(b) % 4); h["far"] = [len(b), int(q.size)]; open(f + ".bin", "wb").write(b + q.tobytes()); json.dump(h, open(f + ".json", "w")); print(sex, len(T), "->", len(q))
