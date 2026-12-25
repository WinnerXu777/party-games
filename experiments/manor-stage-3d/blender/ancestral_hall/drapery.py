"""Cloth settled by Blender's own cloth solver. Each result is cached as OUT/cloth/<name>.npy so later builds are instant."""
import math
import os
import bpy
import numpy as np
from opera_stage import kit
from opera_stage.kit import Geo

OUT = None                                                         # cache folder, set by furnishings.build
PI = math.pi


def grid(nu, nv):
    i, j = np.meshgrid(np.arange(nu), np.arange(nv), indexing="ij"); f = lambda a, b: (a * (nv + 1) + b).ravel(); return np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1)

def settle(name, pose, rest, nu, nv, pins, frames=70, colliders=(), stiff=14.0, bend=0.35, mass=0.18, damping=2.0, gap=0.006):
    """pose, rest: (n, 3) start positions and flat shape of an (nu+1) x (nv+1) sheet; pins: bool per vertex; colliders: Geo solids."""
    path = os.path.join(OUT, name + ".npy")
    if os.path.exists(path): return np.load(path)
    sc = bpy.data.scenes.new("cloth_" + name); q = grid(nu, nv); made = []
    def obj(nm, v, f): me = bpy.data.meshes.new(nm); me.from_pydata([tuple(map(float, p)) for p in v], [], [tuple(map(int, p)) for p in f]); o = bpy.data.objects.new(nm, me); sc.collection.objects.link(o); made.append(o); return o
    for k, g in enumerate(colliders): o = obj(f"solid_{k}", g.v, [*g.q, *g.t, *g.g]); o.modifiers.new("c", "COLLISION"); o.collision.thickness_outer = gap; o.collision.cloth_friction = 12
    o = obj("cloth", pose, q); o.shape_key_add(name="Basis"); key = o.shape_key_add(name="flat"); key.data.foreach_set("co", np.asarray(rest, np.float32).ravel()); key.value = 0.0; vg = o.vertex_groups.new(name="pin"); vg.add([int(k) for k in np.flatnonzero(pins)], 1.0, "REPLACE"); m = o.modifiers.new("cloth", "CLOTH"); s = m.settings
    s.quality = 8; s.mass = mass; s.air_damping = damping; s.tension_stiffness = s.compression_stiffness = stiff; s.shear_stiffness = stiff * 0.5; s.bending_stiffness = bend; s.tension_damping = s.compression_damping = 5; s.rest_shape_key = key
    if pins.any(): s.vertex_group_mass = "pin"
    m.collision_settings.use_collision = bool(colliders); m.collision_settings.distance_min = gap; m.point_cache.frame_start = 1; m.point_cache.frame_end = frames; sc.frame_start, sc.frame_end = 1, frames
    for f in range(1, frames + 1): sc.frame_set(f)
    ev = o.evaluated_get(sc.view_layers[0].depsgraph); v = np.empty(len(pose) * 3, np.float32); ev.data.vertices.foreach_get("co", v); v = v.reshape(-1, 3); os.makedirs(OUT, exist_ok=True); np.save(path, v)
    for x in made: bpy.data.objects.remove(x)
    bpy.data.scenes.remove(sc); return v

def as_geo(v, nu, nv, w, h):
    """Settled sheet as a smooth surface whose piece coordinates follow the weave (so stains run with the cloth)."""
    U, V = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1), indexing="ij"); uv = np.stack([U, V], -1).reshape(-1, 2); return Geo(v, grid(nu, nv), pc=np.stack([uv[:, 0] * w, 0 * uv[:, 0], uv[:, 1] * h], 1), uv=uv)

def curtain(name, width, height, cloth=2.0, folds=5, nu=96, nv=72, depth=0.07, seed=0):
    """Hanging length tied to a rod at a few points only, so the top sags between the ties and no two folds match. X across, hangs down from Z = 0."""
    r = np.random.default_rng(seed); u = np.linspace(0, 1, nu + 1); V = np.linspace(0, 1, nv + 1); ties = np.r_[0, np.cumsum(r.uniform(0.55, 1.45, folds))]; ties /= ties[-1]; at = np.r_[0, np.cumsum(r.uniform(0.65, 1.35, folds))]; at /= at[-1]; ph = np.interp(u, ties, np.arange(folds + 1)); big = np.interp(u, ties, r.uniform(0.6, 1.4, folds + 1))
    x = np.interp(u, ties, at) - 0.5; y = -depth * big * np.sin(ph * PI) ** 2 * np.where(np.floor(ph) % 2 < 1, 1, -0.7); pin = np.zeros((nu + 1, nv + 1), bool); pin[[int(round(t * nu)) for t in ties], -1] = True; pin[0, -1] = pin[-1, -1] = True
    down = -(1 - V) * height; sway = 0.05 * (1 - V) ** 1.5; pose = np.stack([(x * width)[:, None] + sway * math.sin(seed) + 0 * V, y[:, None] * (0.7 + 0.5 * (1 - V)) + r.normal(0, 0.003, (nu + 1, nv + 1)), np.broadcast_to(down, (nu + 1, nv + 1))], -1); rest = np.stack([np.broadcast_to(((u - 0.5) * width * cloth)[:, None], (nu + 1, nv + 1)), np.zeros((nu + 1, nv + 1)), np.broadcast_to(down, (nu + 1, nv + 1))], -1)
    return as_geo(settle(name, pose.reshape(-1, 3), rest.reshape(-1, 3), nu, nv, pin.ravel(), 70, bend=0.12, damping=1.2), nu, nv, width * cloth, height)

def swag(name, points, slack=1.22, width=0.95, tail=(1.6, 1.6), nu_per=34, nv=26, seed=0):
    """Length of silk tied up at the given points with loops between them and a tail falling at each end."""
    r = np.random.default_rng(seed); P = np.asarray(points, float); S_, X, G, pin = [], [], [], []; s = 0.0; n = len(P)
    def add(p, g, pn, ds):
        nonlocal s; s += ds; S_.append(s); X.append(p); G.append(g); pin.append(pn)
    m = max(8, int(nu_per * tail[0] / 1.2))
    for k in range(m): t = k / m; add(P[0] + np.array([-0.05 * (1 - t), -0.02, -tail[0] * (1 - t)]), 0.10 + 0.45 * (1 - t) ** 0.6, False, tail[0] / m)
    for i in range(n - 1):
        L = np.linalg.norm(P[i + 1] - P[i]) * slack; sag = math.sqrt(max(slack ** 2 - 1, 0) * 3 / 8) * np.linalg.norm(P[i + 1] - P[i])
        for k in range(nu_per): t = k / nu_per; add(P[i] * (1 - t) + P[i + 1] * t - np.array([0, 0.03 * math.sin(t * PI), sag * 4 * t * (1 - t)]), 0.10 + 0.60 * math.sin(t * PI) ** 0.7, k == 0, L / nu_per)
    for k in range(m + 1): t = k / m; add(P[-1] + np.array([0.05 * t, -0.02, -tail[1] * t]), 0.10 + 0.45 * t ** 0.6, k == 0, tail[1] / m)
    nu = len(S_) - 1; S_, X, G, pin = np.array(S_), np.array(X), np.array(G), np.array(pin); tn = np.gradient(X, axis=0); tn /= np.linalg.norm(tn, axis=1, keepdims=True); side = np.cross(tn, np.array([0, 1.0, 0])); side /= np.maximum(np.linalg.norm(side, axis=1, keepdims=True), 1e-6); w = np.linspace(-0.5, 0.5, nv + 1)
    pose = X[:, None] + side[:, None] * (w[None] * width * G[:, None])[..., None] + np.array([0, 1.0, 0])[None, None] * (0.028 * np.sin(w * 7 * 2 * PI)[None] * (1.05 - G)[:, None] + r.normal(0, 0.002, (nu + 1, nv + 1)))[..., None]
    rest = np.stack([np.broadcast_to(S_[:, None], (nu + 1, nv + 1)), np.zeros((nu + 1, nv + 1)), np.broadcast_to(w[None] * width, (nu + 1, nv + 1))], -1); return as_geo(settle(name, pose.reshape(-1, 3), rest.reshape(-1, 3), nu, nv, np.repeat(pin[:, None], nv + 1, 1).ravel(), 70), nu, nv, S_[-1], width)

def fall(name, w, h, nu, nv, start, colliders, frames=70, turn=np.eye(4), **kw):
    """Flat cloth dropped from `start` on to solids."""
    U, V = np.meshgrid(np.linspace(-0.5, 0.5, nu + 1), np.linspace(-0.5, 0.5, nv + 1), indexing="ij"); r = np.random.default_rng(5); v = np.stack([U * w, V * h, r.normal(0, 0.0015, U.shape)], -1).reshape(-1, 3) @ turn[:3, :3].T; return as_geo(settle(name, v + np.asarray(start), v, nu, nv, np.zeros(len(v), bool), frames, colliders, **kw), nu, nv, w, h)

def sash(name, length, cloth, width, nu, nv, offset, beam):
    """Long strip, gathered into loose pleats, thrown over a beam: X along the strip."""
    U, V = np.meshgrid(np.linspace(-0.5, 0.5, nu + 1), np.linspace(-0.5, 0.5, nv + 1), indexing="ij"); r = np.random.default_rng(8); x = U * length + offset; drop = np.clip(np.abs(x) - 0.17, 0, None); pose = np.stack([np.clip(x, -0.17, 0.17), V * width * (1 + 0.5 * np.clip(drop / 2, 0, 1)), 0.03 - drop + 0.022 * np.sin(V * 9 * PI) * (np.abs(x) < 0.17) + r.normal(0, 0.001, U.shape)], -1)
    pose[..., 0] += np.sign(x) * (np.abs(x) > 0.17) * (0.03 + 0.026 * np.sin(V * 9 * PI)); rest = np.stack([U * length, V * cloth, 0 * U], -1); return as_geo(settle(name, pose.reshape(-1, 3), rest.reshape(-1, 3), nu, nv, np.zeros(U.size, bool), 60, [beam], bend=0.2, gap=0.008, damping=2.0), nu, nv, length, cloth)

def heap(name, length, width, lay=0.5, seed=3):
    """A length of cloth that has slid down and lies in loose layers, folded over itself as it came."""
    from opera_stage.kit import T, rbox
    nu, nv = int(length / 0.028), int(width / 0.045); U, V = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(-0.5, 0.5, nv + 1), indexing="ij"); r = np.random.default_rng(seed); s = U * length; k = np.floor(s / lay); f = s / lay - k; x = (np.where(k % 2 < 1, f, 1 - f) - 0.5) * lay * (1 + 0.25 * np.sin(k * 1.9 + seed)); turn = 0.55 * np.sin(k * 1.3 + seed) + 0.4
    y = V * width * 0.62 + 0.05 * np.sin(k * 2.1 + seed) + 0.02 * np.sin(s * 11); z = 0.03 + 0.045 * s / lay + 0.03 * np.sin(V * 11 + s * 6) + r.normal(0, 0.002, U.shape); pose = np.stack([x * np.cos(turn) - y * np.sin(turn), x * np.sin(turn) + y * np.cos(turn), z], -1).reshape(-1, 3); rest = np.stack([s, V * width, 0 * U], -1).reshape(-1, 3)
    return as_geo(settle(name, pose, rest, nu, nv, np.zeros(U.size, bool), 45, [rbox(3, 3, 0.04, 0.004).at(T(0, 0, -0.022))], bend=0.08, damping=3.0, gap=0.005), nu, nv, length, width)
