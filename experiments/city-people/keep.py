"""python keep.py pack IN.npz OUT.npz | unpack IN.npz OUT.npz     a simulation at a tenth of its size, to be kept: every moment as the difference from the one before, in steps of 0.2 mm. finish.py needs it unpacked"""
import sys, numpy as np
how, a, b = sys.argv[1:4]; D = dict(np.load(a)); big = [k for k in ("top", "trousers", "body", "under") if k in D]
for k in big:
    if how == "pack": q = np.round(D[k] / 2e-4).astype(np.int32); d = np.diff(q, axis=0, prepend=0 * q[:1]); assert abs(d).max() < 32767; D[k] = d.astype(np.int16).transpose(2, 0, 1)
    else: D[k] = (np.cumsum(D[k].transpose(1, 2, 0).astype(np.int32), 0) * 2e-4).astype(np.float32)
(np.savez_compressed if how == "pack" else np.savez)(b, **D)
