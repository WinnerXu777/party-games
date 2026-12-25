"""Lets the cloth in the lady's room fall: the linen over her mirror, the same linen pulled off, her coat over the screen, the towel on the washstand.

    python drape.py [cloth_shut cloth_open jacket towel]          # 1 min: sheets/drapes.npz, which things.py reads

Each cloth is a pattern in metres that Blender's cloth simulation drops over simple shapes of the same size as the furniture. Saved are the points, the faces and each point's place in the pattern, in tenths of a millimetre."""
import math
import os
import subprocess
import sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy                                                         # noqa: E402
from lady_room import things as Y                                  # noqa: E402
from opera_stage.kit import T, Rz, rbox, tube, ball                # noqa: E402

OUT = os.path.join(HERE, "sheets", "drapes.npz")


def grid(x0, x1, y0, y1, cell):
    """The points of a rectangular pattern and its quads."""
    nx, ny = round((x1 - x0) / cell), round((y1 - y0) / cell); X, Y_ = np.meshgrid(np.linspace(x0, x1, nx + 1), np.linspace(y0, y1, ny + 1), indexing="ij"); f = lambda i, j: (i * (ny + 1) + j).ravel(); i, j = np.meshgrid(np.arange(nx), np.arange(ny), indexing="ij")
    return np.stack([X.ravel(), Y_.ravel()], 1), np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1)

def over(s, r, top):
    """A line that comes up one side, runs over a round edge of radius r at the height `top` and down the other. s: metres along it, 0 on the crest, negative on the side of -Y. Returns y and z."""
    a = np.clip(s / r, -math.pi / 2, math.pi / 2); down = np.maximum(np.abs(s) - r * math.pi / 2, 0); return r * np.sin(a), top - r + r * np.cos(a) - down

def fall(rest, quads, start, solids, frames=110, pin=None, mass=0.22, stiff=0.6, gap=0.005, own=True):
    """Drops a cloth. rest: its flat pattern, start: where its points begin; solids: Geo pieces that stand in its way."""
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.frame_start, sc.frame_end = 1, frames
    for k, g in enumerate(solids):
        me = bpy.data.meshes.new(f"solid{k}"); me.from_pydata([tuple(p) for p in g.v], [], [*map(tuple, g.q.tolist()), *map(tuple, g.t.tolist()), *map(tuple, g.g)]); ob = bpy.data.objects.new(me.name, me); sc.collection.objects.link(ob); ob.modifiers.new("hit", "COLLISION"); ob.collision.thickness_outer = gap; ob.collision.cloth_friction = 25; ob.collision.use_culling = False
    me = bpy.data.meshes.new("cloth"); me.from_pydata([tuple(p) for p in start], [], quads.tolist()); ob = bpy.data.objects.new("cloth", me); sc.collection.objects.link(ob); ob.shape_key_add(name="Basis"); flat = ob.shape_key_add(name="flat", from_mix=False); flat.data.foreach_set("co", np.asarray(rest, np.float32).ravel()); flat.value = 0.0
    if pin is not None: g = ob.vertex_groups.new(name="pin"); g.add([int(i) for i in np.where(pin)[0]], 1.0, "REPLACE")
    m = ob.modifiers.new("cloth", "CLOTH"); q = m.settings; q.rest_shape_key = flat; q.quality = 10; q.mass = mass; q.air_damping = 3.0; q.tension_stiffness = q.compression_stiffness = 25; q.shear_stiffness = 8; q.bending_stiffness = stiff; q.tension_damping = q.compression_damping = q.shear_damping = 15; q.bending_damping = 1.0
    if pin is not None: q.vertex_group_mass = "pin"
    c = m.collision_settings; c.collision_quality = 5; c.distance_min = gap; c.use_self_collision = own; c.self_distance_min = 0.004; c.self_friction = 8; m.point_cache.frame_start, m.point_cache.frame_end = 1, frames; last = None
    for f in range(1, frames + 1):
        sc.frame_set(f)
        if f >= frames - 1: e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); w = e.to_mesh(); co = np.empty(len(w.vertices) * 3, np.float32); w.vertices.foreach_get("co", co); e.to_mesh_clear(); move = 0 if last is None else np.linalg.norm((co - last).reshape(-1, 3), axis=1).max(); last = co.copy()
    print(f"   still moving {move * 1000:.1f} mm a frame at the end"); return last.reshape(-1, 3).astype(float)

def mirror_shape():
    """The dressing mirror in simple pieces, on the table top."""
    G = Y.mirror_frame(np.eye(4)); w, h, f = Y.GLASS_W / 2 + 0.046, Y.GLASS_H / 2 + 0.046, 0.042; px = Y.GLASS_W / 2 + f + 0.024
    return [rbox(2 * w, 0.036, 2 * h, 0.010, 2).at(G), rbox(Y.GLASS_W * 0.66, 0.026, 0.11, 0.012, 2).at(G, T(0, 0, h + 0.004)), *[tube([(s * px, Y.GLASS_Y, 0.0), (s * px, Y.GLASS_Y, 0.70), (s * px, Y.GLASS_Y, 0.745)], [0.018, 0.018, 0.012], 10) for s in (-1, 1)], rbox(2 * px + 0.04, 0.21, 0.05, 0.01).at(T(0, Y.GLASS_Y, 0.025)), table_shape()]

def table_shape(): return rbox(Y.TABLE_W + 0.004, Y.TABLE_D + 0.004, 0.10, 0.012, 2).at(T(0, 0, -0.050))


def cloth_shut():
    p, q = grid(-0.42, 0.42, -0.66, 0.66, 0.020); r = np.random.default_rng(1); s = p[:, 1] - 0.115; y, z = over(s, 0.045, 0.905); lean = Y.GLASS_Y + (z - Y.GLASS_Z) * math.tan(Y.TILT); k = 0.004 * np.sin(p[:, 0] * 30 + 0.6 * np.sin(s * 5)) + r.normal(0, 0.0004, len(p)); return p, q, np.stack([p[:, 0] * 0.985, np.where(y < 0, lean, Y.GLASS_Y + 0.0625) + y * 1.05 + (y < 0) * (k - 0.004), z], 1), mirror_shape(), dict(frames=110, iron=5)

def cloth_open():
    """Pulled off by one corner: it lies in folds over the left end of the table. Laid by hand, not dropped."""
    p, q = grid(-0.42, 0.42, -0.66, 0.66, 0.020); r = np.random.default_rng(2); L, across = 0.42 - p[:, 0], p[:, 1] / 1.32; ease = lambda u: u * u * (3 - 2 * u); down = ease(np.clip((L - 0.20) / 0.64, 0, 1)); a = np.interp(across + 0.035 * np.sin(L * 6 + 2) * down, np.linspace(-0.5, 0.5, 8), 2 * math.pi * np.cumsum(np.r_[0, r.uniform(0.35, 1.0, 7)])); tall = np.interp(across, np.linspace(-0.5, 0.5, 8), r.uniform(0.45, 1.25, 8)); high = (0.009 + 0.029 * down ** 0.7) * tall; lift = 0.004 + high * (1 + np.sin(a) + 0.22 * np.sin(2 * a + 1 + 3 * L)); s = (L - 0.20) * (1 - 0.13 * across) - 0.012 * np.sin(across * 14) * down
    t = np.clip(s / 0.014, 0, math.pi / 2); edge = -Y.TABLE_W / 2 + 0.012; x = np.where(s < 0, edge - s, edge - 0.014 * np.sin(t)); z = np.where(s < 0, 0.0, 0.014 * np.cos(t) - 0.014 - np.maximum(s - 0.022, 0)); f = np.maximum(Y.F.creases(5, 6, 0.30)(p[:, 0], p[:, 1]), -0.6) * 0.0075; w = 0.27 + 0.13 * down; return p, q, np.stack([x - np.sin(t) * (lift + f), -0.045 + across * w + 0.010 * np.cos(a) * tall, z + np.cos(t) * (lift + f)], 1), None, {}

def jacket():
    """A coat laid over the top of the screen on its side: one sleeve hangs down in front."""
    c = 0.02; p, q = grid(-Y.SLEEVE, Y.SLEEVE, 0, Y.BODY_L, c); m = p[q].mean(1); q = q[(m[:, 1] < Y.SLEEVE_W) | (np.abs(m[:, 0]) < Y.BODY_W / 2)]; used, inv = np.unique(q, return_inverse=True); p, q = p[used], inv.reshape(-1, 4); near = lambda a, b: np.abs(a - b) < c * 0.3; ax = np.abs(p[:, 0])
    seam = near(p[:, 1], 0) | (near(p[:, 1], Y.SLEEVE_W) & (ax > Y.BODY_W / 2 - 0.001)) | (near(ax, Y.BODY_W / 2) & (p[:, 1] > Y.SLEEVE_W) & (p[:, 1] < Y.SLEEVE_W + 0.10)); n = len(p); twin = np.arange(n); free = np.where(~seam)[0]; twin[free] = n + np.arange(len(free)); P = np.vstack([p, p[free]]); layer = np.r_[np.where(seam, 0.5, 0.0), np.ones(len(free))]; Q = np.vstack([q, twin[q][:, ::-1]])      # layer 0: the back of the coat, 1: its front
    x = P[:, 0] * np.where(P[:, 1] > Y.SLEEVE_W, 1 + Y.FLARE / Y.BODY_W * (P[:, 1] - Y.SLEEVE_W) / (Y.BODY_L - Y.SLEEVE_W), 1); flat = np.stack([x, P[:, 1], layer * 0.001], 1); along = 0.985 - P[:, 1]; A, _ = Y.screen_panels(); mid = np.interp(along, [M[0, 3] for M in A] + [(A[2] @ [Y.SCREEN_W, 0, 0, 1])[0]], [M[1, 3] for M in A] + [(A[2] @ [Y.SCREEN_W, 0, 0, 1])[1]])
    out = 0.022 + 0.014 * layer; s = x - (-0.02) - 0.10 * (P[:, 1] - 0.3) * 0.25; yy, zz = over(-s, 0.040, Y.SCREEN_H + 0.045); r = np.random.default_rng(3); start = np.stack([along, mid + np.sign(yy) * np.minimum(np.abs(yy) + out * np.minimum(np.abs(yy) / 0.03, 1), 0.08), zz + out * np.maximum(1 - np.abs(yy) / 0.04, 0)], 1) + r.normal(0, 0.0008, (len(P), 3)); solids = [rbox(Y.SCREEN_W + 0.006, 0.030, 0.98, 0.010, 2).at(M, T(Y.SCREEN_W / 2, 0, Y.SCREEN_H - 0.49 - 0.012 * (i % 2))) for i, M in enumerate(A)]
    pc = np.stack([x, P[:, 1]], 1); back = len(q); return pc, Q, start, solids, dict(frames=150, rest=flat, mass=0.35, stiff=0.9, front=back)

def towel():
    p, q = grid(-0.17, 0.17, -0.45, 0.45, 0.018); s = p[:, 1] - 0.09; x0, y0, z0 = Y.washstand_rail(); yy, zz = over(s, 0.026, z0 + 0.030); r = np.random.default_rng(4); start = np.stack([p[:, 0] * 0.90 - 0.06, y0 + yy + (yy < 0) * -0.012 * np.abs(np.sin(p[:, 0] * 30)), zz], 1) + r.normal(0, 0.0006, (len(p), 3)); return p, q, start, [tube([(-0.31, y0, z0), (0.31, y0, z0)], 0.0145, 12), rbox(0.36, 0.030, 0.30, 0.004).at(T(0, y0, 1.12))], dict(frames=100, stiff=0.8)


def settle(name):
    """One cloth, from its pattern to where it lies."""
    pc, q, start, solids, k = globals()[name](); front = k.pop("front", None); iron = k.pop("iron", 0); rest = k.pop("rest", np.c_[pc, 0 * pc[:, 0]]); v = fall(rest, q, start, solids, **k) if solids else start
    for _ in range(iron): m = np.zeros_like(v); c = np.zeros(len(v)); e = np.vstack([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]]); e = np.vstack([e, e[:, ::-1]]); np.add.at(m, e[:, 0], v[e[:, 1]]); np.add.at(c, e[:, 0], 1); inner = c >= 7; v = np.where(inner[:, None], v * 0.5 + m / c[:, None] * 0.5, v)      # small crumples out, the folds stay
    if front is not None: f = np.unique(q[front:]); new = np.full(len(v), -1); new[f] = len(v) + np.arange(len(f)); q = np.vstack([q[:front], new[q[front:]]]); v = np.vstack([v, v[f]]); pc = np.vstack([pc, pc[f] + [2.0, 0.0]])      # the front of the coat gets its own place in the pattern, 2 m further on
    return name, v, q, pc


if __name__ == "__main__":
    names = sys.argv[1:] or ["cloth_shut", "cloth_open", "jacket", "towel"]; part = lambda name: os.path.join(HERE, "sheets", f"_{name}.npz")
    if names[0] == "--one":
        name, v, q, pc = settle(names[1]); print(f"{name}: {len(v)} points, from {v.min(0).round(3)} to {v.max(0).round(3)}"); np.savez(part(name), **{name: np.round(v * 1e4).astype(np.int16), name + "_q": q.astype(np.uint16), name + "_pc": np.round(pc * 1e4).astype(np.int16)}); sys.exit()
    assert not any([p.wait() for p in [subprocess.Popen([sys.executable, os.path.abspath(__file__), "--one", n]) for n in names]]); keep = dict(np.load(OUT)) if os.path.exists(OUT) else {}      # each cloth in a Blender of its own, side by side
    for n in names: keep.update(np.load(part(n))); os.remove(part(n))
    np.savez_compressed(OUT, **keep); print("sheets/drapes.npz", os.path.getsize(OUT) // 1024, "kB")
