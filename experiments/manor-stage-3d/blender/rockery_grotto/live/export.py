"""Take the Rockery Grotto out of Blender for the version drawn live (../../../live), built after the Counting House's and the Ancestral Hall's exporters.

    python live/export.py --tools T --blend OUT/rockery_grotto.blend --stones OUT/stones.npz --objects OUT/objects.json --out RAW

raw/*.npz      one file per object or scattered template, as mesh.py expects it; the thousand scanned stones as one object with a simpler skin that keeps the scan's own light directions
parts.json     one entry per piece that can move, vanish or burn: its box, hinge or slide, what it rides on, in which states it is there
objects.json   the list of things with the common names of docs/manor-horror/objects.md (`objects`, `start`, `shown`, `light`)
walk.json      where a player can walk and how high the floor is there, measured on the finished stones; eyes.json is the same with the places only a ghost or a boatman reaches, for deciding what can be seen
rules.json     how much each object may be simplified
"""
import argparse, ast, json, math, os, re, sys
import bpy, numpy as np
from mathutils import Euler, Matrix
from scipy import ndimage
from scipy.spatial import cKDTree
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.dirname(os.path.dirname(HERE))]
import layout as L  # noqa: E402
from rockery_grotto import rock  # noqa: E402

LEFT_OUT = ("Templates", "Cameras", "Moonlight", "Hand lantern")
SKY = re.compile(r"^(willow|maple|bamboo_|bank_grass|path_bamboo)")                                             # stands in the picture all the way round (sky.py)
BEYOND = {"lane_stub": "west", "path_stub": "north", "path_wall": "north", "path_wall_coping": "north"}         # what one sees through the open gates; the game hides it when the next room is there
PLANTS = dict(lotus_pads=(0.99, 36), lotus_flowers=(1.0, 150), court_bamboo=(0.15, 22), roof_maple=(0.16, 16), edge_grass=(0.4, 90), edge_weeds=(0.5, 160), ferns=(0.8, 220), fallen_stones=(1.0, 44), shore_stones=(1.0, 160), bank_stones=(1.0, 36), dry_leaves=(1.0, 8))      # share of the plants that stay (each a little bigger), triangles per plant
LOOSE = dict(handStone=160, stoneMouth=900, stoneGallery=900, stoneCave=900)                                     # triangles of the stones that can be moved
IVY = 0.30                                                                                                       # share of the ivy's triangles
R = np.random.default_rng(7)


def borrow(path, name, **known):
    """One function out of a script that cannot be imported because it does its work at once."""
    tree = ast.parse(open(path).read()); f = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == name); env = dict(np=np, bpy=bpy, **known); exec(compile(ast.Module([f], []), path, "exec"), env); return env[name]


# ------------------------------------------------------------------ scanned things: fewer triangles, the scan's own light directions
class Part:
    """Triangles with everything the picture needs. v: points, f: corners, uv and n: per corner."""
    def __init__(self, v, f, uv, n, mat): self.v, self.f, self.uv, self.n, self.mat = v, f, uv, n, mat
    def moved(self, M): A = M[:3, :3]; n = self.n @ np.linalg.inv(A); n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9; k = 1 if np.linalg.det(A) > 0 else -1; return Part(self.v @ A.T + M[:3, 3], self.f[:, ::k], self.uv[:, ::k], n[:, ::k], self.mat)
    def keep(self, k): f = self.f[k]; u, i = np.unique(f, return_inverse=True); return Part(self.v[u], i.reshape(-1, 3), self.uv[k], self.n[k], self.mat)

def read(me):
    """The triangles of a Blender mesh, one Part per material."""
    me.calc_loop_triangles(); T = me.loop_triangles; m = len(T); g = lambda src, k, n, t: (lambda a: (src.foreach_get(k, a), a)[1])(np.empty(n, t)); v = g(me.vertices, "co", len(me.vertices) * 3, np.float32).reshape(-1, 3); f = g(T, "vertices", m * 3, np.int32).reshape(-1, 3); l = g(T, "loops", m * 3, np.int32); k = g(T, "material_index", m, np.int32)
    n = g(me.corner_normals, "vector", len(me.loops) * 3, np.float32).reshape(-1, 3)[l].reshape(-1, 3, 3); uv = g(me.uv_layers[0].data, "uv", len(me.loops) * 2, np.float32).reshape(-1, 2)[l].reshape(-1, 3, 2) if me.uv_layers else np.zeros((m, 3, 2), np.float32)
    names = [q.name if q else "none" for q in me.materials]; return [Part(v, f, uv, n, names[i]).keep(k == i) for i in np.unique(k) if i < len(names)]

def simpler(me, faces):
    """A copy with about this many triangles that keeps the light directions of the full mesh."""
    full = sum(len(p.vertices) - 2 for p in me.polygons)
    if faces >= full: return read(me)
    o = bpy.data.objects.new("tmp", me); bpy.context.scene.collection.objects.link(o); w = o.modifiers.new("w", "WELD"); w.merge_threshold = 1e-5; d = o.modifiers.new("d", "DECIMATE"); d.use_collapse_triangulate = True; d.ratio = max(faces / full, 1e-4); low = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); out = read(low); bpy.data.meshes.remove(low)
    src = read(me); P = np.concatenate([s.v[s.f].reshape(-1, 3) for s in src]); N = np.concatenate([s.n.reshape(-1, 3) for s in src]); tree = cKDTree(P)
    for p in out:                                                   # the nearest corner of the full mesh that faces the same way lends its normal
        a = p.v[p.f]; g = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-12; g = np.repeat(g, 3, 0); _, i = tree.query(a.reshape(-1, 3), k=min(8, len(P)), workers=-1); c = N[i]; fit = (c * g[:, None]).sum(-1) - 0.02 * np.arange(c.shape[1]); p.n = c[np.arange(len(c)), fit.argmax(1)].reshape(-1, 3, 3)
    return out

def onto_pieces(p):
    """A stone's triangles sorted by the piece of the sheet they lie on (layout.PIECES); the few that reach over two pieces are halved until they fit. Gives (piece, Part)."""
    P, N, U = p.v[p.f], p.n, p.uv; out = []
    for _ in range(6):
        left = np.ones(len(P), bool)
        for i, (x, y) in enumerate(L.PIECES):
            k = left & (U >= np.array([x, y]) - 1e-4).all((1, 2)) & (U <= np.array([x, y]) + L.W + 1e-4).all((1, 2)); left &= ~k
            if k.any(): out.append((i, P[k], (U[k] - [x, y]) / L.W, N[k]))
        P, U, N = P[left], U[left], N[left]
        if not len(P): break
        e = np.linalg.norm(U - np.roll(U, -1, 1), axis=2).argmax(1); turn = (np.arange(3) + e[:, None]) % 3; P, U, N = [np.take_along_axis(q, turn[:, :, None], 1) for q in (P, U, N)]; half = lambda q: np.concatenate([np.stack([q[:, 0], (q[:, 0] + q[:, 1]) / 2, q[:, 2]], 1), np.stack([(q[:, 0] + q[:, 1]) / 2, q[:, 1], q[:, 2]], 1)]); P, U, N = half(P), half(U), half(N)
    return out

def join(bits, mats):
    """[(positions, uv, normals, material, random number)] per corner, to the arrays of mesh.py. Texture that is laid on from the side (`own` 0) takes its place from where the surface lies."""
    P = np.concatenate([b[0].reshape(-1, 3) for b in bits]); U = np.concatenate([b[1].reshape(-1, 2) for b in bits]); N = np.concatenate([b[2].reshape(-1, 3) for b in bits]); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); r = np.concatenate([np.full(b[0].shape[0] * 3, b[4]) for b in bits]); mat = np.concatenate([np.full(len(b[0]), mats.index(b[3])) for b in bits])
    key = np.column_stack([np.round(P * 2e4), np.round(U * 8192), np.round(N * 24), np.round(r * 1e6)]).astype(np.int64); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); n = len(first)
    return dict(pos=P[first].astype(np.float32), nor=N[first].astype(np.float32), uv=U[first].astype(np.float32), rnd=r[first].astype(np.float32), edge=np.zeros(n, np.float32), pc=P[first].astype(np.float32), own=np.zeros(n, np.float32), tri=inv.reshape(-1, 3).astype(np.int32), mat=mat.astype(np.int32))

def small(p):
    """Plants, mask and go board lie together on one sheet."""
    x, y, w = L.SMALL[p.mat]; return np.clip(p.uv, 0.002, 0.998) * w + [x, y]

def dress(p, sheet, tone, r): return [(P, U, N, L.stone(sheet, i, tone), r) for i, P, U, N in onto_pieces(p)]

def tone_of(M, r):
    """The colour of a stone; those that touch the pond are wet."""
    x, z = M[0, 3], M[2, 3]; wet = z < 0.34 - 0.5 * max(0, 3.2 - x) and x > 1.6; return len(L.TONES) + int(r.integers(len(L.WET))) if wet else int(r.choice(len(L.TONES), p=[0.34, 0.30, 0.22, 0.14]))


# ------------------------------------------------------------------ the room
def the_rock(places):
    """Every stone of the rockery with a skin of about 7 cm faces."""
    z = np.load(places); r = np.random.default_rng(3); cache, out = {}, []; S = [bpy.data.objects[f"tpl_rock{n:02d}"].data for n in range(1, 14)]; area = [sum(p.area for p in m.polygons) for m in S]
    for k, M in zip(z["scan"], z["place"]):
        w = np.linalg.norm(M[:3, 0]); want = area[k] * w * w / (0.0052 if M[2, 3] > 2.6 else 0.0030); level = int(np.clip(round(math.log2(max(want, 60) / 60)), 0, 6))
        if (k, level) not in cache: cache[k, level] = simpler(S[k], 60 * 2 ** level)
        t, q = tone_of(M, r), r.random()
        for p in cache[k, level]: out += dress(p.moved(M), p.mat[5:], t, q)
    mats = sorted({b[3] for b in out}); return join(out, mats), mats

def first_position(o):
    if "pose_shut" in o: q = list(o["pose_shut"]); now = list(o.location) + list(o.rotation_euler); o.location, o.rotation_euler = q[:3], q[3:]; return "open" if np.abs(np.array(now) - q).max() > 1e-3 else "shut"
    return None

def mend(d):
    """Corners without a direction get that of their faces."""
    t, P = d["tri"], d["pos"]; bad = np.linalg.norm(d["nor"], axis=1) < 0.5
    if bad.any(): g = np.cross(P[t[:, 1]] - P[t[:, 0]], P[t[:, 2]] - P[t[:, 0]]); N = np.stack([np.bincount(t.ravel(), np.repeat(g[:, i], 3), len(P)) for i in range(3)], 1); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); N[np.linalg.norm(N, axis=1) < 0.5] = (0, 0, 1); d["nor"] = np.where(bad[:, None], N, d["nor"]).astype(np.float32)
    return d

def rules(box):
    """How much each object may be simplified (metres) and how long its edges may stay for the baked light. Small things keep their shape: the error follows their size."""
    out = [["(the_rock|plants_|grotto\\.(ivy|handStone|stone[MGC])|shore|bank_|fallen)", 0.00001, 0.45], ["rockery_core", 0.03, 0.6], ["(flagstones|steps_to_the_gate|tunnel_steps)", 0.005, 0.40], ["floor_bed", 0.010, 0.5], ["tpl_cover", 0.020, 9], ["garden_walls", 0.005, 1.5], ["(door_frames|tunnel_frame|landing_stone|wall_bricks)", 0.004, 0.35], ["far_bank", 0.05, 1.5], ["pond_water|grotto\\.water", 0.004, 0.8], ["beyond\\.", 0.014, 1.6], [".*_(culms|wood)", 0.010, 1.0], ["grotto\\.prints", 0.001, 0.3], ["grotto\\.name", 0.0035, 0.3], ["grotto\\.bowl", 0.0009, 0.3], ["grotto\\.leaves", 0.0005, 0.4]]; groups = {}
    for k, (lo, hi) in box.items():
        if k.startswith("grotto."): e = min(max(float(np.linalg.norm(hi - lo)) * 0.0024, 0.0002), 0.004); groups.setdefault(round(e, 4), []).append(re.escape(k))
    return out + [["(" + "|".join(sorted(v, key=len, reverse=True)) + ")$", e, 0.35] for e, v in sorted(groups.items())]


# ------------------------------------------------------------------ the list of things
def the_list(J, now, burns):
    """objects.json with the names all rooms share: `start`, `shown`, `light`, positions of a pose called 0 and 1, milliseconds for each movement."""
    MS = dict(stone=1500, wood=1000, cloth=900, leaves=900, metal=900, china=700, paper=500); out = []
    for t in J["things"]:
        t = {k: v for k, v in t.items() if k not in ("parts", "pieces", "breaks")} | dict(parts=[dict(p) for p in t["parts"] if not p["node"].endswith(".light")], start={}); src = next(q for q in J["things"] if q["id"] == t["id"]); ivy = src["id"] in IVY_OPENS
        if ivy: t["parts"][0].update(state="leaf", **IVY_OPENS[src["id"]], now="shut")
        for p in t["parts"]:
            s = p.get("state"); n = p.pop("now", None)
            if s in ("leaf", "pose"): p["ms"] = 2600 if src["id"] == "grotto.boat" else MS.get(t["sound"], 900); t["start"][s] = {"leaf": ("shut", "open"), "pose": ("0", "1")}[s][n == "open"]
            if s == "flame": t["start"]["flame"] = "out"
        if src["id"] in burns:
            t["start"]["flame"] = "out"; t["light"] = burns[src["id"]]; [p.update(state="flame") for p in t["parts"] if p["node"].endswith((".flame", ".paper"))]
        if "pieces" in src:
            t["start"]["whole"] = "whole"; gone = src["breaks"]; [p.update(shown=["whole"]) for p in t["parts"] if p["node"] == gone or p["node"].startswith(gone + ".")]; t["parts"] += [dict(node=k, shown=["broken"]) for k in src["pieces"]]
        if isinstance(t.get("blocks"), dict) and "pose" in t["start"]: t["blocks"] = {"0": t["blocks"]["shut"], "1": t["blocks"]["open"]}
        if src["id"] in NEEDS: t["needs"] = NEEDS[src["id"]]
        out.append(t)
    return {k: v for k, v in J.items() if k not in ("things", "placed")} | dict(place=J["placed"], objects=out)

IVY_OPENS = {"grotto.ivyCourt": dict(hinge=[2.30, 2.34, 1.6], axis=[0, 0, 1], turn=0.0, slide=[0.20, -0.43, 0.0]), "grotto.ivyCleft": dict(hinge=[-6.32, 8.40, 1.6], axis=[0, 0, 1], turn=0.0, slide=[0.52, 0.0, 0.0])}      # the ivy in front of a hollow is pushed aside like a curtain
NEEDS = {"grotto.brick": {"1": {"grotto.plaster": "1"}}, "grotto.barWest": {"0": {"grotto.gateWest": "shut"}}, "grotto.barNorth": {"0": {"grotto.gateNorth": "shut"}}, "grotto.gateWest": {"open": {"grotto.barWest": "1"}}, "grotto.gateNorth": {"open": {"grotto.barNorth": "1"}}}

def part_list(things, box, obs, hidden):
    out = []; r = lambda v, n=4: [round(float(x), n) for x in v]; seen = set()
    def add(k, thing, can=(), start=None, **more):
        if k in seen or k not in box: return
        seen.add(k); lo, hi = box[k]; up = obs[k].parent if k in obs else None; e = dict(id=k, thing=thing, lo=r(lo), hi=r(hi), pivot=r(obs[k].matrix_world.translation) if k in obs else r((lo + hi) / 2), can=list(can), start=start or {}, **more)
        if up and up.name.startswith("grotto."): e["on"] = up.name
        if k in hidden: e["hidden"] = True
        out.append(e)
    for t in things:
        for p in t["parts"]:
            more = {q: p[q] for q in ("state", "shown") if q in p}
            if p.get("state") in ("leaf", "pose"):
                if p.get("turn"): more["hinge"] = dict(axis=p["axis"], turn=p["turn"])
                if "slide" in p: more["slide"] = p["slide"]
            add(p["node"], t["id"], t["can"], t["start"], **more)
            if p.get("state") in ("leaf", "pose") and p["node"] in seen: out[-1]["pivot"] = p["hinge"]
    [add(k, k) for k in box if k.startswith("beyond.")]; ids = {e["id"] for e in out}; hid = {e["id"]: e for e in out}
    for e in out:                                                   # pieces of a broken thing lie where it stood: they ride on what it stood on, because it hides itself
        while e.get("on") in ids and e.get("shown") == ["broken"] and "whole" in hid[e["on"]].get("shown", []): up = hid[e["on"]].get("on"); e.pop("on"); up and e.update(on=up)
        if e.get("on") not in ids: e.pop("on", None)
    return out


# ------------------------------------------------------------------ where one can walk
def ways(solid, cell=0.05, body=0.20):
    """Free ground: the paved part of the caves, less everything between knee and head that is closer than `body` to the middle of a person. Gives rectangles as walk.json has them: they reach 0.10 m further on every side, because the game keeps that much from their edges."""
    x0, y0, nx, ny = -9.6, 0.0, 280, 340; X, Y = np.meshgrid(x0 + (np.arange(nx) + 0.5) * cell, y0 + (np.arange(ny) + 0.5) * cell, indexing="ij"); f = np.zeros((nx, ny)); d = np.full((nx, ny), -9.0)
    for k in rock.WALK:
        if k == "tunnel": continue
        a, w, _, z = rock.footprint(k, X, Y); q = w - a; f = np.where(q > d, z, f); d = np.maximum(d, q)
    for k, (cx, cy, rx, ry, h, z) in rock.ROOMS.items():
        if z > -0.5: q = (1 - np.hypot((X - cx) / rx, (Y - cy) / ry)) * min(rx, ry); f = np.where(q > d, z, f); d = np.maximum(d, q)
    ok = (d > 0.0) & (X < rock.shoreline(Y) - 0.15) & (Y > 0.30); floor = np.where(X < -7.0, np.interp(X, [-8.62, -8.60, -8.32, -8.30, -8.02, -8.0], [0.42, 0.28, 0.28, 0.14, 0.14, 0.0]), 0.0)
    P = solid; P = P[(P[:, 0] > x0) & (P[:, 0] < x0 + nx * cell - 1e-6) & (P[:, 1] > y0) & (P[:, 1] < y0 + ny * cell - 1e-6)]; i, j = ((P[:, :2] - [x0, y0]) / cell).astype(int).T; h = P[:, 2] - floor[i, j]; k = (h > 0.32) & (h < 1.72); full = np.zeros((nx, ny), bool); full[i[k], j[k]] = True
    free = ok & (ndimage.distance_transform_edt(~full) * cell > body); lab, _ = ndimage.label(free); s = lab[int((0.2 - x0) / cell), int((1.9 - y0) / cell)]; free = lab == s; left = free.copy(); rects = []
    while left.any():                                               # the biggest rectangle first
        h = np.zeros(ny, int); best = (0,)
        for a in range(nx):
            h = np.where(free[a], h + 1, 0); need = np.add.accumulate(left[a])
            for b in np.flatnonzero(left[a]):
                m = h[b]; lo = b
                while lo > 0 and h[lo - 1] >= m: lo -= 1
                hi = b
                while hi < ny - 1 and h[hi + 1] >= m: hi += 1
                n = left[a - m + 1:a + 1, lo:hi + 1].sum() if m * (hi - lo + 1) > best[0] else 0
                if n > best[0]: best = (n, a - m + 1, a + 1, lo, hi + 1)
        n, a, b, c, e = best; left[a:b, c:e] = False
        if n < 3 and len(rects) > 40: continue
        rects.append([a, b, c, e])
    out = [[round(x0 + a * cell - 0.1, 2), round(y0 + c * cell - 0.1, 2), round(x0 + b * cell + 0.1, 2), round(y0 + e * cell + 0.1, 2)] for a, b, c, e in rects]; return out, free, floor


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--tools", "--blend", "--stones", "--objects", "--out")]; o = ap.parse_args(); os.makedirs(o.out, exist_ok=True); [os.remove(os.path.join(o.out, f)) for f in os.listdir(o.out) if f.endswith(".npz")]
    J = json.load(open(o.objects)); bpy.ops.wm.open_mainfile(filepath=os.path.abspath(o.blend)); layers = bpy.context.view_layer.layer_collection.children; layers["Templates"].exclude = False; stone, stone_mats = the_rock(o.stones); layers["Templates"].exclude = True; print(f"stones: {len(stone['tri']):,} triangles", flush=True)
    take = borrow(os.path.join(o.tools, "export.py"), "take", ART=set(L.SMALL)); hidden, now, obs, burns = set(), {}, {}, {}
    for x in bpy.data.objects:
        if x.type == "LIGHT" and x.name.startswith("grotto."): burns[x.name.rsplit(".", 1)[0]] = dict(at=[round(float(v), 3) for v in x.matrix_world.translation], watts=round(x.data.energy, 2))
    for x in bpy.data.objects:
        if x.type != "MESH": continue
        p = first_position(x)
        if x.name.startswith("grotto."):
            obs[x.name] = x; now[x.name] = p
            if x.hide_render or x.get("state") == "broken": hidden.add(x.name)
            x.hide_render = x.hide_viewport = False; x.hide_set(False)
    bpy.context.view_layer.update(); home = {x.name: c.name for c in bpy.data.collections for x in c.objects}; found = [(i.object.original, (i.parent if i.is_instance and i.parent else i.object).original, i.is_instance, np.array(i.matrix_world)) for i in bpy.context.evaluated_depsgraph_get().object_instances if i.object.type == "MESH"]; plain, leafy, box, far, solid = {}, {}, {}, {}, []
    for x, own, copied, M in found:
        k, me = own.name, x.data
        if home.get(k) in LEFT_OUT or SKY.match(k) or k.startswith(("rockery_stones", "tpl_")) or not len(me.polygons): continue
        few = next((v for q, v in PLANTS.items() if k.startswith(q)), None); wood = "culm" in me.name or "wood" in me.name
        if k.startswith("lotus") and M[0, 3] > 12.5: continue
        if few and copied and not wood:
            if few[0] < 1 and R.random() > few[0]: continue
            M = M.copy(); M[:3, :3] *= few[0] ** -0.45; leafy.setdefault((me.name, few[1], "bank" if k.startswith("bank") else "shore" if k.startswith(("shore", "fallen")) else ""), []).append(M)
        elif k in BEYOND: far.setdefault("beyond." + BEYOND[k], []).append((me, M))
        else:
            plain.setdefault(x.name if copied else k, (me, []))[1].append(M)
            if not copied: c = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", c); c = c.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; box[k] = (c.min(0), c.max(0))
    total, used = 0, set()
    def put(name, d, mats, Ms=(np.eye(4),)): nonlocal total; mats = [str(m) for m in mats]; used.update(mats[i] for i in np.unique(d["mat"])); np.savez(os.path.join(o.out, name + ".npz"), M=np.array(Ms, np.float32), mats=np.array(mats), **mend(d)); total += len(d["tri"]) * len(Ms)
    put("the_rock", stone, stone_mats); r = np.random.default_rng(5)
    for (name, faces, kind), Ms in leafy.items():
        P = simpler(bpy.data.meshes[name], faces)
        if P[0].mat.startswith("scan_"): bits = [b for M in Ms for t, q in [(tone_of(M, r), r.random())] for p in P for b in dress(p.moved(M), p.mat[5:], t, q)]; Ms = (np.eye(4),)
        else: bits = [(p.v[p.f], small(p) if p.mat in L.SMALL else p.uv, p.n, p.mat, 0.0) for p in P]
        mats = sorted({b[3] for b in bits}); put(f"{kind or 'plants'}_{name}", join(bits, mats), mats, Ms)
    for k, (me, Ms) in plain.items():
        names = [m.name if m else "" for m in me.materials]; few = next((v for q, v in LOOSE.items() if k[7:].startswith(q)), None)
        if few: r2 = np.random.default_rng(len(k) * 7 + ord(k[-1])); bits = [b for t, q in [(int(r2.integers(len(L.TONES))), r2.random())] for p in simpler(me, few) for b in dress(p, p.mat[5:], t, q)]; mats = sorted({b[3] for b in bits}); put(k, join(bits, mats), mats, Ms)
        elif k.startswith("grotto.ivy"): full = sum(len(p.vertices) - 2 for p in me.polygons); bits = [(p.v[p.f], p.uv, p.n, p.mat, 0.3) for p in simpler(me, int(full * (0.6 if k in IVY_OPENS else IVY)))]; mats = sorted({b[3] for b in bits}); put(k, join(bits, mats), mats, Ms)
        else:
            d = take(me)
            if set(names) & set(L.SMALL): uv = d["uv"]; [uv.__setitem__(v, np.clip(uv[v], 0, 1) * L.SMALL[n][2] + L.SMALL[n][:2]) for i, n in enumerate(names) if n in L.SMALL for v in [np.unique(d["tri"][d["mat"] == i])]]
            if not any(a.name == "pc" for a in me.attributes): d["pc"] = d["pos"].copy(); d["own"][:] = 0
            put(k, d, names, Ms)
        if len(Ms) == 1 and not re.search(r"ivy|root|leaves|prints|water|\.gate|\.slab|paving|\.bar|rope|chime\d|piece", k) and k not in hidden: q = np.load(os.path.join(o.out, k + ".npz")); M = Ms[0]; solid.append((q["pos"][q["tri"]] @ M[:3, :3].T + M[:3, 3]).astype(np.float32))
    for k, items in far.items():                                    # one piece for each side, so that it can be put away as a whole
        D = [(take(me), [m.name if m else "" for m in me.materials], M) for me, M in items]; mats = sorted({n for _, ns, _ in D for n in ns}); n = np.cumsum([0] + [len(d["pos"]) for d, _, _ in D]); d = {q: np.concatenate([e[q] for e, _, _ in D]) for q in ("uv", "rnd", "edge", "pc", "own")}; d["pos"] = np.concatenate([e["pos"] @ M[:3, :3].T + M[:3, 3] for e, _, M in D]).astype(np.float32); d["nor"] = np.concatenate([e["nor"] @ np.linalg.inv(M[:3, :3]) for e, _, M in D]).astype(np.float32); d["tri"] = np.concatenate([e["tri"][:, ::1 if np.linalg.det(M[:3, :3]) > 0 else -1] + a for (e, _, M), a in zip(D, n)]).astype(np.int32); d["mat"] = np.concatenate([np.array([mats.index(m) for m in ns])[e["mat"]] for e, ns, _ in D]).astype(np.int32); put(k, d, mats); box[k] = (d["pos"].min(0), d["pos"].max(0))
    solid.append(stone["pos"][stone["tri"]]); S = np.concatenate(solid); pts = [S.mean(1)]
    for _ in range(3): b = R.dirichlet((1, 1, 1), len(S))[:, :, None]; pts.append((S * b).sum(1))
    big = S[np.linalg.norm(S - np.roll(S, 1, 1), axis=2).max(1) > 0.12]; [pts.append((big * R.dirichlet((1, 1, 1), len(big))[:, :, None]).sum(1)) for _ in range(60)]; rects, free, floor = ways(np.concatenate(pts)); heights = [dict(rect=[-8.30, 7.8, -8.0, 10.2], z=0.14), dict(rect=[-8.60, 7.8, -8.30, 10.2], z=0.28), dict(rect=[-9.8, 7.8, -8.60, 10.2], z=0.42)]
    things = the_list(J, now, burns); parts = part_list(things["objects"], box, obs, hidden); dump = lambda a, f: json.dump(a, open(os.path.join(o.out, f), "w"), ensure_ascii=False, separators=(",", ":")); dump(parts, "parts.json"); dump(things, "objects.json"); dump(dict(pieces=rules(box)), "rules.json"); dump(dict(walkable=rects, heights=heights, colliders=[]), "walk.json")
    extra = [[3.9, 11.1, 5.2, 11.7, -0.55], [-4.5, 4.2, -3.6, 5.2, -0.45], [-3.4, 5.4, -2.9, 6.3, 0.0], [-5.6, 3.3, -4.7, 4.1, -1.75], [-0.5, -1.2, 0.5, 0.4, 0.0], [-10.4, 8.6, -9.2, 9.4, 0.42]]; dump(dict(walkable=[[*q, 0.0][:5] for q in rects + extra], heights=heights, colliders=[]), "eyes.json"); np.save(os.path.join(o.out, "free.npy"), free)
    mine = json.load(open(os.path.join(HERE, "materials.json"))) | L.stones() | json.load(open(os.path.join(o.tools, "materials.json"))); print(f"{len(os.listdir(o.out)) - 7} meshes, {total:,} triangles, {len(parts)} parts ({sum('hidden' in p for p in parts)} out of sight, {sum('on' in p for p in parts)} ride on another), {len(rects)} rectangles to walk on ({free.sum() * 0.0025:.1f} m2); nodes without a part: {[k for k in box if k.startswith('grotto.') and k not in {p['id'] for p in parts}]}; materials without an entry: {sorted(used - set(mine))}")


if __name__ == "__main__": main()
