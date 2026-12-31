"""No face may have a fold: where a changed face turns a triangle inside out, the change is evened out with its neighbours until it does not."""
import json, sys
import numpy as np


def unfold(at, tris, same, move, rounds=400):
    """at: the first face, move: how far each point goes [faces, points, 3], same: number of the place that points share"""
    n = same.max() + 1; first = np.zeros(n, int); first[same[::-1]] = np.arange(len(same))[::-1]; T = same[tris]; x0 = at[first]; f = lambda x: np.cross(x[T[:, 1]] - x[T[:, 0]], x[T[:, 2]] - x[T[:, 0]]); u = lambda v: v / np.linalg.norm(v, axis=1, keepdims=True).clip(1e-12); n0 = u(f(x0)); solid = (T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2]); e = np.unique(np.sort(np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1), axis=0); c = np.bincount(e.ravel(), minlength=n).clip(1)[:, None]; out = move.copy()
    for k in range(len(move)):
        d = move[k][first].astype(float)
        for r in range(rounds):
            bad = solid & ((u(f(x0 + d)) * n0).sum(1) < .25)
            if not bad.any(): break
            b = np.zeros(n, bool); b[T[bad]] = True
            if r % 12 == 11: b[e[b[e].any(1)]] = True
            a = np.zeros_like(d); np.add.at(a, e[:, 0], d[e[:, 1]]); np.add.at(a, e[:, 1], d[e[:, 0]]); d[b] = .4 * d[b] + .6 * (a / c)[b]
        out[k] = d[same]; print(k, "folds left", int(bad.sum()), "after", r, flush=True)
    return out


if __name__ == "__main__":
    f = sys.argv[1]; h = json.load(open(f + ".json")); b = bytearray(open(f + ".bin", "rb").read()); g = lambda n, t: np.frombuffer(bytes(b), t, h[n][1], h[n][0]); S = g("shapes", "i2").reshape(len(h["faces"]), -1, 3) * h["unit"]; q = unfold(g("at", "f4").reshape(-1, 3), g("tris", "u4").reshape(-1, 3), g("same", "u4").astype(int), S); i = (q / h["unit"]).round().astype("i2").tobytes(); b[h["shapes"][0]:h["shapes"][0] + len(i)] = i; open(f + ".bin", "wb").write(b)
