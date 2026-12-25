"""Hand-cut stone after two hundred years outdoors: no straight edges, no true faces, corners knocked off."""
import math
import bmesh
import numpy as np
from . import rock


def project(b):
    """Pictures lie flat on every side, shifted and turned for every piece. UVs are metres."""
    uv, rnd = b.loops.layers.uv.active, b.verts.layers.float.get("rnd")
    for f in b.faces:
        k = max(range(3), key=lambda i: abs(f.normal[i])); i, j = ((1, 2), (0, 2), (0, 1))[k]; r = f.verts[0][rnd] if rnd else 0.0; c, s = (math.cos(r * 97), math.sin(r * 97)) if k == 2 else (1.0, 0.0)
        for l in f.loops: x, y = l.vert.co[i], l.vert.co[j]; l[uv].uv = (c * x - s * y + r * 37, s * x + c * y + r * 91)

def lay_flat(ob):
    """Only the picture projection, for walls and other plain pieces."""
    b = bmesh.new(); b.from_mesh(ob.data); b.normal_update(); b.verts.ensure_lookup_table(); project(b); b.to_mesh(ob.data); b.free(); return ob


def weather(ob, size=0.03, wave=0.004, chip=0.014, keep=None):
    """Break the skin of ob into small faces and wear it. size: longest edge (m). wave: how far faces wander. chip: deepest bite out of an edge. keep(x, y, z) -> True where nothing may change."""
    me = ob.data; b = bmesh.new(); b.from_mesh(me)
    for l in [q for q in b.loops.layers.float_vector.values() if q.name == "custom_normal"]: b.loops.layers.float_vector.remove(l)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=2e-5); bmesh.ops.triangulate(b, faces=b.faces)
    for _ in range(9):
        long = [e for e in b.edges if e.calc_length() > size * 1.35]
        if not long: break
        bmesh.ops.subdivide_edges(b, edges=long, cuts=1, use_grid_fill=False); bmesh.ops.triangulate(b, faces=[f for f in b.faces if len(f.verts) > 3])
    b.normal_update(); b.verts.ensure_lookup_table(); project(b)
    v = np.array([p.co for p in b.verts]); n = np.array([p.normal for p in b.verts]); W = v @ np.array(ob.matrix_world.to_3x3()).T + np.array(ob.matrix_world.translation); out = np.zeros(len(v)); m = v.copy()
    E = np.array([[q.index for q in e.verts] for e in b.edges]); deg = np.bincount(E.ravel(), minlength=len(v))[:, None]
    for _ in range(2): s = np.zeros_like(m); np.add.at(s, E[:, 0], m[E[:, 1]]); np.add.at(s, E[:, 1], m[E[:, 0]]); m = s / np.maximum(deg, 1)       # the surface with its corners rubbed off
    out = np.clip(((v - m) * n).sum(1) / (size * 0.35), 0, 1.6); bite = np.clip(rock.sample(rock.FINE, W, 0.55) * 0.55 + rock.sample(rock.FINE, W + 3.1, 0.21) * 0.45 + 0.15, 0, 1.6)
    d = -out * (0.18 + bite) * chip + wave * (0.7 * rock.sample(rock.FINE, W, 1.3) + 0.35 * rock.sample(rock.FINE, W + 1.7, 0.30))
    if keep is not None: d[keep(*v.T)] = 0
    w = v + n * d[:, None] - (v - m) * (out[:, None] * 0.25)
    for p, q in zip(b.verts, w): p.co = q
    for f in b.faces: f.smooth = True
    b.to_mesh(me); b.free(); me.set_sharp_from_angle(angle=math.radians(52)); me.update(); return ob
