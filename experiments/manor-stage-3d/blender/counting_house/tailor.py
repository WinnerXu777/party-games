"""The clerks' long gowns, hung up by Blender's cloth solver so that the folds are the ones real cotton makes. drape() returns plain vertex grids;
the result is kept in OUT/gowns.npz, so only the first build pays for it (about ten seconds)."""
import math
import os
import bpy
import numpy as np

PI = math.pi
NU, NV, SU, SV = 72, 44, 20, 18                                    # body round x down, sleeve round x down
LENGTH, SLIT = 1.30, 0.70                                          # neck to hem; the side seams are open below this share of it


def _hang(name, V, F, pins, seed, frames=46, mass=0.30, bend=0.08):
    """Let a mesh fall into place while some of its vertices are held."""
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in V], [], [tuple(int(i) for i in f) for f in F]); ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); g = ob.vertex_groups.new(name="pin"); g.add([int(i) for i in pins], 1.0, "REPLACE")
    m = ob.modifiers.new("Cloth", "CLOTH"); s = m.settings; s.quality = 6; s.mass = mass; s.tension_stiffness = s.compression_stiffness = 18; s.shear_stiffness = 6; s.bending_stiffness = bend; s.air_damping = 2.2; s.vertex_group_mass = "pin"; m.collision_settings.use_collision = False; m.point_cache.frame_start = 1; m.point_cache.frame_end = frames; sc = bpy.context.scene
    for f in range(1, frames + 1): sc.frame_set(f)
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; out = np.zeros(len(e.vertices) * 3, np.float32); e.vertices.foreach_get("co", out); sc.frame_set(1); bpy.data.objects.remove(ob); bpy.data.meshes.remove(me); return out.reshape(-1, 3).astype(float)

def faces(nu, nv, slit=None):
    """Quads of a tube grid (nu round, nv down); slit: rows below which the two side seams are left open."""
    out = []
    for i in range(nu):
        for j in range(nv):
            if slit and j >= slit and i in (0, nu // 2): continue
            a, b = i * (nv + 1), (i + 1) % nu * (nv + 1); out.append((a + j, a + j + 1, b + j + 1, b + j))
    return np.array(out)

def _body(r):
    a = (np.arange(NU) + 0.5) / NU * 2 * PI; v = np.linspace(0, 1, NV + 1); A, V = np.meshgrid(a, v, indexing="ij"); ph = r.uniform(0, 6.28, 5); w = 0.205 + 0.035 * np.clip(V * 5, 0, 1) + 0.060 * V; dp = 0.016 + 0.12 * np.clip(V * 4, 0, 1) + 0.12 * V
    x = w * np.sign(np.cos(A)) * np.abs(np.cos(A)) ** 0.85; y = dp * np.sin(A) * (1 + 0.30 * np.sin(5 * A + ph[0]) * V + 0.22 * np.sin(9 * A + ph[1]) * V + 0.10 * np.sin(3 * A + ph[2])); fall = 0.050 * (np.clip(np.abs(x) - 0.045, 0, None) / 0.16) ** 1.1 * np.exp(-V * 6)
    return np.stack([x, y, -V * LENGTH - fall], -1).reshape(-1, 3)

def _sleeve(s, r):
    a = np.arange(SU) / SU * 2 * PI; v = np.linspace(0, 1, SV + 1); A, V = np.meshgrid(a, v, indexing="ij"); ph = r.uniform(0, 6.28, 3); c = s * (0.192 + 0.052 * np.clip(V * 9, 0, 1) ** 0.6 + 0.050 * np.sin(np.clip(V * 1.6, 0, 1) * PI / 2)); t = 0.030 + 0.020 * np.clip(V * 5, 0, 1); q = 0.070 + 0.010 * V + 0.010 * np.sin(2 * A + ph[0])
    return np.stack([c + t * np.cos(A) * (1 + 0.2 * np.sin(3 * A + ph[1])), q * np.sin(A) + 0.006 - 0.045 * V ** 2, -0.112 - 0.55 * V - 0.055 * np.cos(A) * s * (1 - V) ** 3], -1).reshape(-1, 3)

def _clear(g, body, s):
    """Lay a sleeve against the front of the gown instead of through it."""
    G, B = g.reshape(SU, SV + 1, 3), body.reshape(NU, NV + 1, 3); front = B[NU // 2:]; v = np.linspace(0, 1, SV + 1)
    G[:, :, 0] += s * 0.035 * v; need = np.zeros(SV + 1)
    for j in range(3, SV + 1):                                     # how far this ring reaches behind the cloth under it
        z = G[:, j, 2].mean(); row = front[:, int(np.argmin(np.abs(front[:, :, 2].mean(0) - z)))]; o = np.argsort(row[:, 0]); x = G[:, j, 0]; k = (x > row[:, 0].min()) & (x < row[:, 0].max()); need[j] = max(0.0, float((G[k, j, 1] - np.interp(x[k], row[o, 0], row[o, 1])).max()) + 0.010) if k.any() else 0.0
    need = np.convolve(np.pad(np.maximum.accumulate(need), 3, "edge"), np.ones(7) / 7, "valid"); t = np.clip(v * SV / 7, 0, 1); G[:, :, 1] -= need * t * t * (3 - 2 * t)
    for j, w in enumerate((0.0, 0.62, 0.88)):                      # the seam at the shoulder: gathered shut and tucked into the gown, so that nobody looks down an open sleeve
        c = G[:, j].mean(0); G[:, j] = c + (G[:, j] - c) * w; G[:, j, 0] -= s * (0.030, 0.012, 0.0)[j]; G[:, j, 2] += (0.020, 0.012, 0.004)[j]
    return G.reshape(-1, 3)

def drape(folder, variants=4):
    """[(body, left sleeve, right sleeve)] with each piece as vertices in grid order (round, down)."""
    path = os.path.join(folder, "gowns.npz")
    if not os.path.exists(path):
        out = {}
        for k in range(variants):
            r = np.random.default_rng(300 + k); top = [i * (NV + 1) for i in range(NU)]; out[f"body_{k}"] = _hang("gown", _body(r), faces(NU, NV, int(NV * SLIT)), top + [t + 1 for t in top], k); rim = [i * (SV + 1) for i in range(SU)]
            a = np.sin((np.arange(NU) + 0.5) / NU * 2 * PI); v = np.linspace(0, 1, NV + 1); gap = (0.004 + 0.030 * np.clip(v * 4, 0, 1) + 0.020 * v)[None] * (np.sign(a) * np.abs(a) ** 0.5)[:, None]; b = out[f"body_{k}"]; y = b[:, 1].reshape(NU, NV + 1); sg = np.sign(a)[:, None]; y = sg * np.logaddexp(0, (sg * y + 0.004) / 0.012) * 0.012 + gap; b[:, 1] = y.ravel()      # the wearer is gone but front and back do not touch
            for s, n in ((-1, "l"), (1, "r")): g = _hang("sleeve", _sleeve(s, r), faces(SU, SV), rim, k, 34, bend=0.6); out[f"{n}_{k}"] = _clear(g, b, s)
        np.savez_compressed(path, **out)
    d = np.load(path); return [(d[f"body_{k}"], d[f"l_{k}"], d[f"r_{k}"]) for k in range(variants)]
