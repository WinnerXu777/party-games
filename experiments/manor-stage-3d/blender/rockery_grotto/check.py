"""Measure the finished room: how wide and high every passage really is, and whether each viewpoint stands free.

    python rockery_grotto/check.py OUT/rockery_grotto.blend
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402
from rockery_grotto import rock  # noqa: E402
from rockery_grotto.build import PANO  # noqa: E402

SOFT = ("ivy", "fern", "edge_", "grass", "leaves", "root", "bamboo", "maple", "print", "water", "fallen", "leaves")            # a body brushes past these


def main(path):
    bpy.ops.wm.open_mainfile(filepath=path)
    for o in bpy.data.objects:
        if any(s in o.name.lower() for s in SOFT) or o.name == "grotto.slab": o.hide_viewport = True
    deps = bpy.context.evaluated_depsgraph_get(); sc = bpy.context.scene; bad = 0
    def far(p, d, most=3.0): hit, q, _, _, ob, _ = sc.ray_cast(deps, Vector(p), Vector(d), distance=most); return ((q - Vector(p)).length, ob.name) if hit else (most, "")
    for k in rock.WALK:
        Q = rock.CURVES[k]; Q = Q[Q[:, 4] >= 0]; Q = Q[(Q[:, 0] > -8.9)]; wide, high = [], []
        for i in range(2, len(Q) - 2, 4):
            u = Q[i + 1, :2] - Q[i - 1, :2]; u /= np.linalg.norm(u); side = (-u[1], u[0], 0); back = (u[1], -u[0], 0); w = []
            for z in (0.35, 0.9, 1.4): p = (Q[i, 0], Q[i, 1], Q[i, 4] + z); a, b = far(p, side), far(p, back); w.append((a[0] + b[0], z, a[1] if a[0] < b[0] else b[1]))
            wide.append((*min(w), Q[i, 0], Q[i, 1])); high.append((far((Q[i, 0], Q[i, 1], Q[i, 4] + 0.6), (0, 0, 1), 9)[0] + 0.6, Q[i, 0], Q[i, 1]))
        a, h = min(wide), min(high); print(f"{k:9s} narrowest {a[0]:.2f} m at height {a[1]} near ({a[3]:.1f}, {a[4]:.1f}) by {a[2]};  lowest ceiling {h[0]:.2f} m near ({h[1]:.1f}, {h[2]:.1f})"); bad += a[0] < 0.95 or h[0] < 1.85
    r = [Vector((np.cos(t) * np.cos(s), np.sin(t) * np.cos(s), np.sin(s))) for t in np.linspace(0, 2 * np.pi, 24, endpoint=False) for s in (-0.5, 0, 0.5)]
    for k, p in PANO.items():
        d, n = min(far(p, u) for u in r)
        if d < 0.45: print(f"viewpoint {k}: {n} is only {d:.2f} m away"); bad += k not in ("boat", "peephole")
    print("all clear" if not bad else f"{bad} to look at"); return bad


if __name__ == "__main__": sys.exit(1 if main(os.path.abspath(sys.argv[1])) else 0)
