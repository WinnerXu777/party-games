"""Second states and small things: what a vase looks like in pieces, a curtain pulled aside, a rolled-up scroll, and the ritual objects
that ring, are thrown or are carried. Everything here is a separate object with its origin on its hinge or its foot."""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, ball, extrude, frame, join, rbox, revolve, sheet, tube
from . import drapery
from .hall import hollow, poses, trim

PI = math.pi
G = np.linspace


def put(b, coll, loc=(0, 0, 0), rot=(0, 0, 0), angle=48.0, shown=None, parent=None):
    from . import furnishings
    return furnishings.put(b, coll, loc, rot, angle, None, parent, shown)

def loose(parts, coll, place, angle=48.0, first=None):
    """Objects made in one shared space but each with its own pivot. parts: {name: (Builder, pivot, parent name)}; place: 4x4 of the whole."""
    made = {}
    for name, (b, pivot, parent) in parts.items():
        b.items = [(g.at(T(*(-np.asarray(pivot, float)))), m, r) for g, m, r in b.items]; ob = b.build(__import__("opera_stage.kit", fromlist=["kit"]).collection(coll), angle); base = np.asarray(parts[parent][1], float) if parent else np.zeros(3)
        if parent: ob.parent = made[parent]; ob.location = np.asarray(pivot, float) - base
        else: from mathutils import Matrix; ob.matrix_world = Matrix((place @ T(*pivot)).tolist())
        made[name] = ob
    return made


# ------------------------------------------------------------------ broken things
def shards(profile, mat, seg=72, n=8, seed=0, spread=(0.13, 0.10), thick=0.0045, keep=0.0, up=0.5, inside="china_white", shift=0.0):
    """A turned vessel in n pieces. profile: outside from foot to lip. The piece round the foot stays standing; the others lie round it as they would come to rest.
    Breaks run straight between the pieces' centres; the corners of the mesh are drawn on to the break, so edges are clean. Returns [(shape, material)]."""
    r = np.random.default_rng(seed); P = np.asarray(profile, float); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; cell = P[:, 0].max() * 2 * PI / seg; m = max(12, int(L[-1] / cell)); q = G(0, L[-1], m); P = np.stack([np.interp(q, L, P[:, 0]), np.interp(q, L, P[:, 1])], 1); P[0, 0] = max(P[0, 0], 0.0004); g = revolve(P, seg); H, R = P[:, 1].max(), P[:, 0].max(); foot = keep * H; ns = n - 1; a0 = r.uniform(0, 2 * PI)
    ang = a0 + np.arange(ns) * 2.4 + r.normal(0, 0.15, ns); high = foot + (H - foot) * (np.arange(ns) + 0.5) / ns; site = np.stack([R * np.cos(ang), R * np.sin(ang), high], 1); q = g.q; C = g.v[q].mean(1); lab = np.argmin(np.linalg.norm(C[:, None] - site[None], axis=2), 1) + 1; lab[C[:, 2] < foot] = 0; spot = {}; at = [spot.setdefault(tuple(np.round(p, 6)), len(spot)) for p in g.v]; near = [set() for _ in spot]; [near[at[v]].add(int(l)) for f, l in zip(q, lab) for v in f]; V = g.v.copy(); slope = np.gradient(P, axis=0); slope /= np.maximum(np.linalg.norm(slope, axis=1, keepdims=True), 1e-9); th = np.tile(np.linspace(0, 2 * PI, seg + 1), m); row = np.repeat(np.arange(m), seg + 1); out_ = np.stack([slope[row, 1] * np.cos(th), slope[row, 1] * np.sin(th), -slope[row, 0]], 1)
    for i, group in enumerate(near[k] for k in at):                # draw the corners along a break on to it
        if len(group) < 2: continue
        o = sorted(group); planes = [(np.array([0, 0, 1.0]), foot) if a == 0 else ((site[b - 1] - site[a - 1]) / np.linalg.norm(site[b - 1] - site[a - 1]), (site[b - 1] @ site[b - 1] - site[a - 1] @ site[a - 1]) / 2 / np.linalg.norm(site[b - 1] - site[a - 1])) for a, b in zip(o, o[1:])]
        for _ in range(5 if len(planes) > 1 else 2):
            for u, d in planes: w = u - (u @ out_[i]) * out_[i]; step = -(V[i] @ u - d) / max(w @ w, 0.05) * w; V[i] += step * min(1.0, 1.2 * cell / max(np.linalg.norm(step), 1e-9))
    out = []
    for k in range(n):
        F = q[lab == k]
        if len(F) < 4: continue
        used = np.unique(F); re = np.zeros(len(V), int); re[used] = np.arange(len(used)); F = re[F]; v, uv = V[used], g.uv[used]; fn = np.cross(v[F[:, 2]] - v[F[:, 0]], v[F[:, 3]] - v[F[:, 1]]); same = {}; at = np.array([same.setdefault(tuple(np.round(p, 6)), len(same)) for p in v]); nr = np.zeros((len(same), 3)); [np.add.at(nr, at[F[:, i]], fn) for i in range(4)]; nr = (nr / np.maximum(np.linalg.norm(nr, axis=1, keepdims=True), 1e-12))[at]; N = len(v)
        E = np.vstack([F[:, [i, (i + 1) % 4]] for i in range(4)]); K = np.sort(at[E], 1); E, K = E[K[:, 0] != K[:, 1]], K[K[:, 0] != K[:, 1]]; _, inv, cnt = np.unique(K[:, 0] * N + K[:, 1], return_inverse=True, return_counts=True); B = E[cnt[inv.ravel()] == 1]; back = v - nr * thick
        if k: z = nr.mean(0); z /= np.linalg.norm(z); x = np.cross([0, 0, 1.0], z); x /= max(np.linalg.norm(x), 1e-6); M = np.eye(4); M[:3, :3] = np.stack([x, np.cross(z, x), z]); a = ang[k - 1] + r.normal(0, 0.2); d = r.uniform(0.75, 1.15); M = Rx(r.normal(0, 0.05)) @ Ry(r.normal(0, 0.05)) @ Rz(r.uniform(0, 6)) @ (Rx(PI) if r.random() > up else np.eye(4)) @ M @ T(*(-v.mean(0))); low = min((p @ M[2, :3]).min() for p in (v, back)) + M[2, 3]; M = T(shift + spread[0] * d * math.cos(a), spread[1] * d * math.sin(a), 0.0004 - low) @ M
        else: M = np.eye(4)
        out += [(Geo(v, F, uv=uv).at(M), mat), (Geo(back, F[:, ::-1], uv=uv).at(M), inside), (Geo(np.vstack([v[B], back[B]]).reshape(2, -1, 3).reshape(-1, 3), [(2 * i + 1, 2 * i, 2 * i + 2 * len(B), 2 * i + 1 + 2 * len(B)) for i in range(len(B))]).at(M), inside)]
    return out


def snap(b, coll, loc, rot, z, lay, cut="raw_wood", lean=0.12, jag=0.005, angle=48.0, splinters=5, seed=1):
    """The thing in b broken across at height z: the lower part stands where it stood, the upper part lies at `lay` (a 4x4 in the thing's own space). The break shows fresh material."""
    import bmesh
    import bpy
    from mathutils import Matrix, Vector
    from opera_stage import kit
    r = np.random.default_rng(seed); ob = put(b, coll, loc, rot, angle, "broken"); me = ob.data; me.materials.append(kit.MATERIALS[cut]); raw = len(me.materials) - 1; n = Vector((math.sin(lean), 0, math.cos(lean))); whole = bmesh.new()
    for keep in (-1, 1):
        bm = bmesh.new(); bm.from_mesh(me); g = bmesh.ops.bisect_plane(bm, geom=[*bm.verts, *bm.edges, *bm.faces], plane_co=(0, 0, z), plane_no=n, clear_outer=keep < 0, clear_inner=keep > 0)["geom_cut"]; made = bmesh.ops.triangle_fill(bm, edges=[e for e in g if isinstance(e, bmesh.types.BMEdge)], use_beauty=True)["geom"]
        for f in made:
            if isinstance(f, bmesh.types.BMFace): f.material_index = raw; f.smooth = False
        for v in g:
            if isinstance(v, bmesh.types.BMVert): v.co += n * jag * (math.sin(v.co.x * 310 + 2) + 0.6 * math.sin(v.co.x * 830 + v.co.y * 500))
        if keep > 0: bm.transform(Matrix(lay.tolist()))
        t = bpy.data.meshes.new("half"); bm.to_mesh(t); bm.free(); whole.from_mesh(t); bpy.data.meshes.remove(t)
    base = min(v.co.z for v in whole.verts if v.co.z > -1) if splinters else 0; foot = lay[:3, 3]
    for _ in range(splinters):
        L, w = r.uniform(0.010, 0.032), r.uniform(0.0012, 0.0030); M = T(foot[0] + r.normal(0, 0.05), foot[1] + r.normal(0, 0.03), lay[2, 3] + w) @ Rz(r.uniform(0, 6)); c = [whole.verts.new((M @ np.array([*p, 1.0]))[:3]) for p in ((-L, -w, 0), (-L * 0.8, w, 0), (L, 0, 0), (-L * 0.7, 0, w))]
        for f in ((0, 1, 2), (0, 2, 3), (2, 1, 3), (1, 0, 3)): whole.faces.new([c[i] for i in f]).material_index = raw
    whole.to_mesh(me); whole.free(); me.update(); return ob

def slashed(g, cuts, curl=0.018):
    """A sheet with long cuts in it: (x, z, length, half width, lean). The lips of each cut stand away from the sheet."""
    x, z = g.v[:, 0], g.v[:, 2]; d = np.full(len(x), 9.0)
    for cx, cz, L, w, lean in cuts: c, s_ = math.cos(lean), math.sin(lean); u, v = (x - cx) * c + (z - cz) * s_, -(x - cx) * s_ + (z - cz) * c; d = np.minimum(d, np.hypot(u / (w * (1 + 0.35 * np.sin(v * 37 + cx * 50) * np.sin(v * 13))), v / (L / 2)))
    o = trim(Geo(g.v.copy(), g.q, uv=g.uv), d - 1); o.v[:, 1] -= curl * np.exp(-((d - 1) / 0.9) ** 2) * np.sin(x * 60 + z * 7) ** 2; return o


# ------------------------------------------------------------------ cloth in its second position
def gathered(name, width, height, cloth, folds, seed, top=0.10):
    """A curtain pushed to one side and tied back with a strip of its own cloth at hand height."""
    nu, nv = 96, 60; U, V = np.meshgrid(G(0, 1, nu + 1), G(0, 1, nv + 1), indexing="ij"); r = np.random.default_rng(seed); w = np.interp(V, [0, 0.36, 0.42, 0.48, 1.0], [0.72, 0.42, 0.34, 0.46, 1.0]); ph = U * folds * 2 * PI + 0.5 * np.sin(U * 9 + seed); d = np.interp(V, [0, 0.36, 0.42, 0.48, 1.0], [0.052, 0.034, 0.024, 0.036, 0.042])
    x = (U - 0.5) * width * w + 0.012 * np.sin(ph * 0.5 + V * 3); y = d * np.sin(ph + 0.6 * np.sin(V * 5 + U * 3)) * (0.75 + 0.35 * np.sin(U * 17 + seed)) + 0.006 * np.sin(V * 23 + ph); z = -(1 - V) * height + 0.014 * np.sin(U * 5) * (1 - V); v = np.stack([x, y, z], -1).reshape(-1, 3); return drapery.as_geo(v, nu, nv, cloth, height)

def altar_cloth_art(path):
    """桌围: indigo mourning cloth with pale block-printed roundels and a wave border, sun-faded at the folds."""
    from .portraits import brocade
    from .wear import blend, fbm, rgb, step
    from PIL import ImageFont
    from .artwork import FONT
    if os.path.exists(path): return path
    W, H = 2560, 1024; X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); lo, md, fn = fbm(H, W, 3.0, 5), fbm(H, W, 2.0, 6, 10), fbm(H, W, 1.0, 7, 80); c = np.zeros((H, W, 3), np.float32) + rgb("#1c2a48"); im = Image.new("L", (W, H)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 118)
    for j in range(4):
        for i in range(-1, 14): x, y = i * 215 + 107 * (j % 2), 150 + j * 178; d.ellipse([x - 82, y - 82, x + 82, y + 82], outline=255, width=6); d.ellipse([x - 71, y - 71, x + 71, y + 71], outline=255, width=2); d.text((x, y), "寿" if j % 2 else "奠", font=f, fill=255, anchor="mm")
    d.rectangle([0, 0, W, 34], fill=255); d.rectangle([0, 838, W, 846], fill=255)
    for i in range(-1, 30):
        for q in (56, 42, 28, 14): d.arc([i * 92 - q, 940 - q, i * 92 + q, 940 + q], 180, 360, fill=255, width=6); d.arc([i * 92 + 46 - q, 986 - q, i * 92 + 46 + q, 986 + q], 180, 360, fill=255, width=6)
    ink = np.asarray(im, np.float32) / 255 * step(fn + 0.9 * md, -1.7, -0.1); c = blend(c, "#b9b6a6", ink * 0.72); c *= (1 + 0.07 * md + 0.05 * fn)[..., None]; fade = step(lo + 0.5 * md, 0.2, 1.8); c = blend(c, "#5c6472", fade * 0.35); wet = 0.6 * lo + 0.3 * md + 1.8 * np.exp(-(H - Y) / 130); c = blend(c, "#3a2f22", 0.42 * step(wet, 1.1, 1.6)); Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)).save(path); return path

def altar_cloth():
    """The cloth under the front edge of the altar table, in two halves that part in the middle. There is room behind it for two people."""
    y, z, h, w = 5.71, 0.80, 0.745, 1.165; b = Builder("altar_cloth_rail"); b.add(tube([(-1.21, y, z + 0.004), (1.21, y, z + 0.004)], 0.007, 8), "iron"); put(b, "Altar")
    for sx, tag in ((-1, "W"), (1, "E")):
        g = drapery.curtain(f"altar_cloth_{tag}", w, h, 1.22, 7, 84, 30, 0.026, 31 + sx); g.uv = np.stack([(g.uv[:, 0] + (sx > 0)) / 2, g.uv[:, 1]], 1); b = Builder(f"altar_cloth_{tag}"); b.add(g, "altar_cloth"); put(b, "Altar", (sx * w / 2, y, z), (0, 0, 0), 180, "shut")
        g = gathered(f"altar_cloth_{tag}_open", 0.24, h, w * 1.22, 8, 5 + sx); g.uv = np.stack([(g.uv[:, 0] + (sx > 0)) / 2, g.uv[:, 1]], 1); b = Builder(f"altar_cloth_{tag}_open"); b.add(g, "altar_cloth"); a = G(0, 2 * PI, 25); b.add(tube(np.stack([0.050 * np.cos(a), 0.034 * np.sin(a), 0 * a - h * 0.58], 1), 0.007, 6, squash=0.5), "white_paper"); put(b, "Altar", (sx * (w - 0.13), y, z), (0, 0, 0), 180, "open")


# ------------------------------------------------------------------ things that ring, are thrown, are carried
def ritual():
    top = 1.02; b = Builder("bell"); b.add(revolve([(0.0, 0.026), (0.030, 0.026), (0.052, 0.036), (0.064, 0.060), (0.068, 0.092), (0.070, 0.112), (0.0725, 0.116), (0.0715, 0.119), (0.0665, 0.117), (0.0640, 0.092), (0.060, 0.062), (0.049, 0.041), (0.0, 0.033)], 48), "censer_bronze"); [b.add(tube([(0.0705 * math.cos(a), 0.0705 * math.sin(a), z) for a in G(0, 2 * PI, 49)], 0.0012, 5, caps=False), "censer_bronze") for z in (0.104, 0.108)]
    c = Builder("bell_cushion"); c.add(revolve([(0, 0), (0.050, 0.0), (0.066, 0.008), (0.069, 0.018), (0.060, 0.028), (0.030, 0.029), (0, 0.026)], 36, wob=lambda t: 1 + 0.02 * np.sin(6 * t)), "red_cloth"); put(c, "Altar", (-0.88, 5.80, top)); put(b, "Altar", (-0.88, 5.80, top))
    b = Builder("bell_striker"); b.add(tube([(0, 0, 0), (0.17, 0, 0)], [0.0060, 0.0048], 10), "altar_wood"); b.add(ball(0.016, 0.0105, 0.0105, 14, 10), "tassel_red", T(-0.008, 0, 0)); put(b, "Altar", (-0.96, 5.685, top + 0.0108), (0, 0, 0.10))
    # 木鱼: hollow, with a mouth cut right through, a scaled back and a round tail handle
    b = Builder("wooden_fish"); u = G(0, 1, 49); g = ball(0.072, 0.060, 0.050, 48, 32); v = g.v; mouth = np.exp(-((v[:, 2] - 0.002) / 0.0055) ** 2) * (v[:, 1] < 0.012); v[:, :2] *= (1 - 0.42 * mouth * np.clip(-v[:, 1] / 0.05 + 0.5, 0, 1))[:, None]; scale = np.sin(np.arctan2(v[:, 0], v[:, 2]) * 11) * np.sin(v[:, 1] * 330) * (v[:, 1] > 0.004) * (v[:, 2] > 0); g.v = v * (1 + 0.012 * scale)[:, None]; b.add(g, "red_old", T(0, 0, 0.048)); b.add(tube([(0, 0.050 + 0.016 * math.cos(a), 0.062 + 0.017 * math.sin(a)) for a in G(-2.4, 2.4, 22)], 0.0062, 8), "red_old"); [b.add(ball(0.0065, 0.0065, 0.0065, 12, 8), "gilt", T(s * 0.050, -0.026, 0.070)) for s in (-1, 1)]
    c = Builder("fish_cushion"); c.add(revolve([(0, 0), (0.052, 0.0), (0.070, 0.008), (0.073, 0.017), (0.062, 0.026), (0, 0.020)], 36, wob=lambda t: 1 + 0.02 * np.sin(6 * t)), "red_cloth"); put(c, "Altar", (0.88, 5.80, top)); put(b, "Altar", (0.88, 5.80, top + 0.016), (0, 0, -0.25)); b = Builder("fish_mallet"); b.add(tube([(0, 0, 0), (0.19, 0, 0)], [0.0045, 0.0055], 10), "bamboo_split"); b.add(ball(0.019, 0.0125, 0.0125, 14, 10), "altar_wood", T(-0.010, 0, 0)); put(b, "Altar", (0.80, 5.690, top + 0.0128), (0, 0, -0.08))
    # 筊杯: two crescent blocks, flat on one side and round on the other; how they land is the answer
    n = 25; t = G(-1, 1, n); half = 0.052; rim_o, rim_i = 0.030 * np.sqrt(np.clip(1 - t * t, 0, 1)) + 0.004, -0.004 + 0.012 * np.sqrt(np.clip(1 - t * t, 0, 1))
    def moon(U, V): o, i = np.interp(U * 2 - 1, t, rim_o), np.interp(U * 2 - 1, t, rim_i); a = V * PI; return (U * 2 - 1) * half, (o + i) / 2 + (o - i) / 2 * np.cos(a), 0.020 * np.sqrt(np.clip(1 - (U * 2 - 1) ** 2, 0, 1)) * np.sin(a)
    for k, (x, y, a, flip) in enumerate(((-0.40, 4.80, 0.4, 0), (-0.30, 4.745, 2.2, 1))):
        b = Builder(f"moon_block_{k + 1}"); g = sheet(moon, 24, 14); g.q = g.q[:, ::-1]; f = sheet(lambda U, V: ((U * 2 - 1) * half, np.interp(U * 2 - 1, t, rim_i) + V * (np.interp(U * 2 - 1, t, rim_o) - np.interp(U * 2 - 1, t, rim_i)), 0 * U), 24, 2); f.q = f.q[:, ::-1]; b.add(g, "red_old", rnd=0.3); b.add(f, "red_old", rnd=0.3); ob = put(b, "Altar", (x, y, 0.8212), (0, 0, a)); flat, round_ = ((x, y, 0.8212), (0, 0, a)), ((x, y, 0.8408), (PI, 0, a)); poses(ob, **{"0": flat, "1": round_}); ob.location, ob.rotation_euler = (flat, round_)[flip]; ob["start"] = str(flip)
    # 签筒: a bamboo cup of numbered fortune sticks, one of them sticking out
    b = Builder("fortune_cup"); b.add(revolve([(0, 0.004), (0.034, 0.004), (0.036, 0), (0.0385, 0.004), (0.0375, 0.07), (0.0385, 0.135), (0.0365, 0.137), (0.0335, 0.132), (0.0330, 0.012), (0, 0.010)], 36), "bamboo_split"); [b.add(tube([(0.0384 * math.cos(a), 0.0384 * math.sin(a), z) for a in G(0, 2 * PI, 37)], 0.0016, 5, caps=False), "red_old") for z in (0.022, 0.112)]; put(b, "Altar", (0.0, 5.36, 0.82)); r = np.random.default_rng(8); b = Builder("fortune_sticks")
    for k in range(30): a = r.uniform(0, 2 * PI); q = 0.027 * math.sqrt(r.random()); lean = r.normal(0, 0.055, 2); b.add(extrude([(-0.0038, 0), (0.0038, 0), (0.0040, 0.178), (0.0, 0.186), (-0.0040, 0.178)], 0.0016, 0.0004, "x"), "bamboo_split", T(q * math.cos(a), q * math.sin(a), 0.012) @ Rx(lean[0]) @ Ry(lean[1]) @ Rz(r.uniform(0, 6)) @ S(1, 1, r.uniform(0.94, 1.0)))
    put(b, "Altar", (0.0, 5.36, 0.82)); b = Builder("fortune_stick_drawn"); b.add(extrude([(-0.0040, 0), (0.0040, 0), (0.0042, 0.186), (0.0, 0.195), (-0.0042, 0.186)], 0.0018, 0.0004, "x"), "bamboo_split"); b.add(rbox(0.0076, 0.0022, 0.030, 0.0004), "craft_red", T(0, 0, 0.172)); put(b, "Altar", (0.012, 5.352, 0.834 + 0.030), (0.10, 0.12, 0.4))

def hand_things():
    """Fire tongs by the brazier, brush and ink stone on the register table, a pillow in the coffin, the bar for the front doors."""
    b = Builder("fire_tongs"); [b.add(tube([(0, s * 0.004, 0), (0.10, s * 0.012, 0), (0.30, s * 0.020, 0), (0.46, s * 0.010, 0), (0.50, s * 0.016, 0)], [0.0050, 0.0046, 0.0042, 0.0040, 0.0052], 8), "iron") for s in (-1, 1)]; b.add(tube([(0.015 * math.cos(a) - 0.014, 0.015 * math.sin(a), 0) for a in G(0.3, 2 * PI - 0.3, 20)], 0.0045, 8), "iron"); put(b, "Hall furniture", (-1.80, 5.42, 0.0062), (0, 0, 0.35))
    x, y, z = -3.02, 3.95, 0.80; b = Builder("ink_stone"); b.add(rbox(0.082, 0.125, 0.018, 0.004, 2), "slate", T(0, 0, 0.009)); b.add(revolve([(0.020, 0.0), (0.030, 0.0), (0.030, 0.004), (0.020, 0.004)], 24), "slate", T(0, -0.018, 0.0165)); b.add(revolve([(0, 0.0192), (0.022, 0.0192)], 24), "lacquer_black", T(0, -0.018, 0)); put(b, "Hall furniture", (x + 0.13, y + 0.395, z), (0, 0, 0.12)); b = Builder("ink_brush"); b.add(tube([(0, 0, 0), (0.175, 0, 0)], [0.0042, 0.0040], 12), "bamboo_split"); b.add(revolve([(0.0, -0.040), (0.0022, -0.030), (0.0050, -0.014), (0.0046, 0.0)], 12).at(Ry(PI / 2)), "tassel_white"); b.add(revolve([(0.0, -0.041), (0.0024, -0.030), (0.0040, -0.022)], 12).at(Ry(PI / 2)), "lacquer_black"); put(b, "Hall furniture", (x - 0.13, y + 0.40, z + 0.0050), (0, 0, 0.25))
    b = Builder("coffin_pillow"); g = ball(0.19, 0.075, 0.050, 36, 18); g.v[:, 2] = np.sign(g.v[:, 2]) * np.abs(g.v[:, 2] / 0.05) ** 0.7 * 0.05 + 0.016 * np.exp(-((np.abs(g.v[:, 0]) - 0.16) / 0.03) ** 2) * (g.v[:, 2] > 0); b.add(g, "curtain_silk"); [b.add(revolve([(0, 0.0), (0.046, 0.0), (0.050, 0.006), (0.046, 0.012), (0, 0.012)], 24).at(Ry(PI / 2)), "craft_red", T(s * 0.184 - 0.006, 0, 0.0)) for s in (-1, 1)]; put(b, "Coffin", (3.85, 3.80, 0.44 + 0.130), (0, 0, 0.05))
    b = Builder("door_bar"); b.add(rbox(1.62, 0.055, 0.075, 0.009, 2, "x"), "elm"); b.add(rbox(0.05, 0.034, 0.05, 0.005), "elm", T(0.0, 0.042, 0.0)); home, across = ((3.66, 2.10, 0.0285), (PI / 2, 0, 0.035)), ((0.0, 1.8 + 0.066, 0.20 + 0.004 + 1.02 + 0.006), (0, 0, 0)); ob = put(b, "Doors", *home); poses(ob, **{"0": home, "1": across})
