"""Tools for dressing people in the rest pose of skeleton.json: the bare body, clothes that are cut flat, sewn, put on and hang by their own weight, and things made round the head, waist and feet.
Used by the clothes of each dynasty (tang.py). Everything ends as a Piece: points, triangles, bones, and what each point is made of.
RB: microsoft-rocketbox; KIT: folder with head_M.json from faces.py; CACHE: a folder for the smoothed bodies."""
import json, os, pickle, sys
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from scipy.interpolate import RegularGridInterpolator
from scipy.ndimage import gaussian_filter1d, maximum_filter1d, median_filter
from scipy.spatial import ConvexHull, cKDTree

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + "/../city-people")
import person as P                                                                # noqa: E402   the tailor of the first eight townspeople

SK = json.load(open(HERE + "/skeleton.json")); NAMES = SK["names"]; IX = {k: i for i, k in enumerate(NAMES)}
# what a point is made of: three dyes that every person has for themselves, then things that always look the same
A, B, C, SKIN, HAIR, BLACK, GOLD, STRAW, WHITE, RED, LEATHER, JADE, STEEL, WOOD, PLATE, BRONZE, BADGE, SCALE, FUR, HIDE = range(20)
smooth = lambda x: (lambda k: k * k * (3 - 2 * k))(np.clip(x, 0, 1))


class Piece:
    """points, triangles, uv (metres along the threads), what (material), bone weights [n, 58], trim: metres to the nearest edge with a border, tone: light and shade of its own"""
    def __init__(s, x, tri, uv=None, what=A, w=None, trim=None, tone=None, soft=0, level=0): n = len(x); s.x = np.asarray(x, float); s.tri = np.asarray(tri, int); s.uv = np.zeros((n, 2)) if uv is None else np.asarray(uv, float); s.what = np.full(n, what) if np.isscalar(what) else np.asarray(what); s.w = np.zeros((n, len(NAMES))) if w is None else w; s.trim = np.full(n, 9.) if trim is None else trim; s.tone = np.ones(n) if tone is None else tone; s.soft = np.full(n, float(soft)) if np.isscalar(soft) else soft; s.level = np.full(n, float(level)) if np.isscalar(level) else level
    def on(s, **bones): s.w[:] = 0; [s.w.__setitem__((slice(None), IX[k.replace("_", " ")]), v) for k, v in bones.items()]; return s
    def moved(s, d): s.x = s.x + d; return s


def join(ps): o = np.cumsum([0] + [len(p.x) for p in ps]); cat = lambda k: np.concatenate([getattr(p, k) for p in ps]); return Piece(cat("x"), np.concatenate([p.tri + a for p, a in zip(ps, o)]), cat("uv"), cat("what"), cat("w"), cat("trim"), cat("tone"), cat("soft"), cat("level"))


def tree(x, tri): return BVHTree.FromPolygons(np.asarray(x).tolist(), np.asarray(tri).tolist())


def sheet(P_, closed=False, what=A, soft=0, uv=None, flip=False):
    """a grid of points [rows, columns, 3] as a surface"""
    r, c = P_.shape[:2]; P_ = np.concatenate([P_, P_[:, :1]], 1) if closed else P_; c = P_.shape[1]; i = np.arange(r * c).reshape(r, c); a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel(); t = np.concatenate([np.c_[a, b, d], np.c_[a, d, e]]); t = t[:, ::-1] if flip else t
    if uv is None: u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P_, axis=1), axis=2).mean(0))]; v = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P_, axis=0), axis=2).mean(1))]; uv = np.stack(np.meshgrid(u, v), -1)
    x = P_.reshape(-1, 3); t = t[np.linalg.norm(np.cross(x[t[:, 1]] - x[t[:, 0]], x[t[:, 2]] - x[t[:, 0]]), axis=1) > 1e-9]; return Piece(x, t, uv.reshape(-1, 2), what, soft=soft)


def tube(path, r, k=10, what=HAIR, flat=1, cap=True):
    """a round or flattened strand along a path; r may change along it"""
    path = np.asarray(path, float); n = len(path); r = np.broadcast_to(r, n).astype(float); d = np.gradient(path, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; up = np.array([1., 0, 0]) if abs(d[0, 0]) < .8 else np.array([0, 0, 1.]); R = []
    for i in range(n): s = np.cross(d[i], up); s /= np.linalg.norm(s) + 1e-9; up = np.cross(s, d[i]); a = np.linspace(0, 2 * np.pi, k, endpoint=False); R.append(path[i] + r[i] * (np.cos(a)[:, None] * up + np.sin(a)[:, None] * s * flat))
    if cap: R = [np.repeat(path[:1], k, 0)] + R + [np.repeat(path[-1:], k, 0)]
    return sheet(np.array(R), True, what, flip=False)


def ball(c, r, what=HAIR, n=9, m=14):
    r = np.broadcast_to(r, 3); a, e = np.linspace(0, 2 * np.pi, m, endpoint=False), np.linspace(np.pi / 2, -np.pi / 2, n); G = np.array([[(np.cos(f) * np.cos(t), np.cos(f) * np.sin(t), np.sin(f)) for t in a] for f in e]) * r + c; return sheet(G, True, what, flip=True)


class Body:
    def __init__(s, sex):
        s.sex = sex; s.J = {k: np.array(v) for k, v in zip(NAMES, SK[sex]["at"])}; f = f"{os.environ.get('CACHE', '.')}/body_{sex}.pkl"
        if not os.path.exists(f): pickle.dump(s.make(), open(f, "wb"))
        s.__dict__.update(pickle.load(open(f, "rb"))); s.skin = tree(s.x, s.tri); s.flesh = tree(s.sx, s.stri); s.near = cKDTree(s.x)
        k = os.environ.get("KIT", "kit"); h = json.load(open(f"{k}/head_{sex}.json")); b = open(f"{k}/head_{sex}.bin", "rb").read(); g = lambda n, t: np.frombuffer(b, t, h[n][1], h[n][0]); from PIL import Image
        s.hx = g("at", "f4").reshape(-1, 3).astype(float); s.htri = g("tris", "u4").reshape(-1, 3); s.huv = g("uv", "f4").reshape(-1, 2); s.skull = tree(s.hx, s.htri); s.mask = np.asarray(Image.open(f"{k}/base_{sex}_h.jpg").convert("L")).astype(float) / 255; s.crown = s.J["Head"] + [0, .012, .115]
    def make(s):
        bpy.ops.wm.read_factory_settings(use_empty=True); u = "Sports_Female_01" if s.sex == "F" else "Sports_Male_01"; arm, (o,) = P.load(f"{P.RB}Avatars/Professions/{u}/Export/{u}.fbx"); me = o.data; me.calc_loop_triangles(); W = np.array(o.matrix_world); x = np.array([v.co[:] for v in me.vertices]) @ W[:3, :3].T + W[:3, 3]; tri = np.array([t.vertices[:] for t in me.loop_triangles]); mat = np.array([t.material_index for t in me.loop_triangles]); head = [i for i, m in enumerate(me.materials) if "body" not in m.name]
        gn = {g.index: g.name[6:] for g in o.vertex_groups}; w = np.zeros((len(x), len(NAMES)))
        def own(b):                                                                # bones that we do not have go to the next one that we have
            if b in IX: return b
            if "Finger" in b: q = b.split("Finger"); d = q[1][0]; d = "2" if d in "34" else d; r = q[0] + "Finger" + d + ("1" if len(q[1]) > 1 else ""); return r
            return "Head"
        for v in me.vertices:
            for g in v.groups: w[v.index, IX[own(gn[g.group])]] += g.weight
        w /= w.sum(1, keepdims=True).clip(1e-9); solid = P.skin_round(o, x); mw = W; sx = np.array([v.co[:] for v in solid.data.vertices]) @ mw[:3, :3].T + mw[:3, 3]; stri = np.array([p.vertices[:3] for p in solid.data.polygons]); d, i = cKDTree(x).query(sx, k=6); k = 1 / (d + .003); k /= k.sum(1, keepdims=True)
        import glob; from PIL import Image
        t = np.asarray(Image.open(glob.glob(f"{P.RB}Avatars/Professions/{u}/Textures/*body_color.tga")[0]).convert("RGB").resize((1024, 1024))).astype(float) / 255; lum = t @ [.3, .59, .11]; uv = np.zeros((len(x), 2)); L = me.uv_layers[0].data
        for lp in me.loops: uv[lp.vertex_index] = L[lp.index].uv[:]
        tone = lum[((1 - uv[:, 1] % 1) * 1023).astype(int), (uv[:, 0] % 1 * 1023).astype(int)]
        return dict(sx=x, stri=tri[~np.isin(mat, head)], sw=w, tone=tone, x=sx, tri=stri, w=(w[i] * k[..., None]).sum(1))      # s*: the real skin; the others: the smooth closed body on which the cloth lies
    # ---------------------------------------------------------------- bones for cloth
    def follow(s, x, loose=.0):
        """cloth on body and arms goes with the skin under it"""
        d, i = s.near.query(x, k=24); k = np.exp(-((d - d[:, :1]) / .035) ** 2) + 1e-6; k /= k.sum(1, keepdims=True); w = (s.w[i] * k[..., None]).sum(1); return w
    def skirt(s, x, w, top=None, fade=.10):
        """below the hips the cloth goes with the six strips of the skirt; `w`: the bones above"""
        hip, knee = s.J["L Thigh"][2], s.J["L Calf"][2]; top = hip + .06 if top is None else top; down = smooth((top - x[:, 2]) / fade); ang = np.degrees(np.arctan2(x[:, 0], -(x[:, 1] - s.J["Pelvis"][1]))) % 360; strips = [(25, "FL"), (90, "SL"), (155, "BL"), (205, "BR"), (270, "SR"), (335, "FR")]; out = np.zeros_like(w); mid = (hip + knee) / 2 + .02; low = smooth((mid + .07 - x[:, 2]) / .14)
        for j, (a, n) in enumerate(strips):
            before, after = (a - strips[j - 1][0]) % 360, (strips[(j + 1) % 6][0] - a) % 360; e = (ang - a + 180) % 360 - 180; k = smooth(np.where(e < 0, 1 + e / before, 1 - e / after)); out[:, IX["Skirt " + n]] = k * (1 - low); out[:, IX[f"Skirt {n}1"]] = k * low
        out /= out.sum(1, keepdims=True).clip(1e-9); return w * (1 - down[:, None]) + out * down[:, None]
    def legs(s, x):
        """trousers go with thigh and shin only"""
        hip, knee = s.J["L Thigh"][2], s.J["L Calf"][2]; w = np.zeros((len(x), len(NAMES))); high = smooth((hip + .02 - x[:, 2]) / .16); low = smooth((knee + .06 - x[:, 2]) / .12); left = smooth((x[:, 0] + .025) / .05); w[:, IX["Pelvis"]] = 1 - high
        for sd, k in (("L", left), ("R", 1 - left)): w[:, IX[sd + " Thigh"]] = high * k * (1 - low); w[:, IX[sd + " Calf"]] = high * k * low
        return w
    # ---------------------------------------------------------------- the tailor
    def scene(s):
        bpy.ops.wm.read_factory_settings(use_empty=True); s.layers = []; s.dressed = []; s.put_on(s.x, s.tri, .007, "body"); s.over = s.skin
    def put_on(s, x, tri, thick, name):
        me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(x).tolist(), [], np.asarray(tri).tolist()); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.modifiers.new("hit", "COLLISION"); o.collision.thickness_outer = thick; o.collision.cloth_friction = 8; s.layers.append((np.asarray(x), np.asarray(tri))); n = np.cumsum([0] + [len(a) for a, _ in s.layers]); s.over = tree(np.concatenate([a for a, _ in s.layers]), np.concatenate([t + k for (_, t), k in zip(s.layers, n)]))
    def fitted(s, o, d, held, near, rounds, *more, **kw):
        """puts a piece on and lets it hang, or takes it from the cupboard if the same piece was made before on the same clothes"""
        import hashlib; h = hashlib.md5(); x0 = np.array([v.co[:] for v in o.data.vertices]); [h.update(np.ascontiguousarray(a).tobytes()) for a in (x0.round(5), d["flat"].round(5), *(l[0].round(4) for l in s.layers), *(m for m in more if isinstance(m, np.ndarray)), *(v for v in kw.values() if isinstance(v, np.ndarray)))]; h.update(repr([near, rounds, [m for m in more if not isinstance(m, np.ndarray)], {k: v for k, v in kw.items() if not isinstance(v, np.ndarray)}]).encode()); f = f"{os.environ.get('CACHE', '.')}/cloth_{h.hexdigest()}.npy"
        if os.path.exists(f): bpy.data.objects.remove(o); return np.load(f)
        P.fit(o, d, s.over, held, near=near, rounds=rounds); x = s.hang(o, d, *more, **kw); np.save(f, x); return x
    def even(s, w, tri, rounds=10):
        """spreads bone weights a little over the cloth, so that nothing tears where two parts meet"""
        e = np.unique(np.sort(np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]), 1), axis=0); n = len(w); c = np.bincount(e.ravel(), minlength=n).clip(1)[:, None]
        for _ in range(rounds): a = np.zeros_like(w); np.add.at(a, e[:, 0], w[e[:, 1]]); np.add.at(a, e[:, 1], w[e[:, 0]]); w = .4 * w + .6 * a / c
        return w / w.sum(1, keepdims=True)
    def cling(s, x, last=False, reach=.05, rounds=0, tri=None):
        """whatever lies on the clothes goes where the cloth under it goes: the bones of the nearest cloth"""
        out = np.zeros((len(x), len(NAMES))); far = np.full(len(x), np.inf)
        for q in s.dressed[-1:] if last else s.dressed:
            T = tree(q.x, q.tri)
            for i, p in enumerate(x):
                hit = T.find_nearest(Vector(p))
                if hit[0] is not None and hit[3] < far[i] - .004 * (q is not s.dressed[0]): a, b, c = q.x[q.tri[hit[2]]]; k = np.linalg.lstsq(np.c_[b - a, c - a], np.array(hit[0]) - a, rcond=None)[0]; u = np.clip([1 - k.sum(), *k], 0, 1); u /= u.sum(); out[i] = u @ q.w[q.tri[hit[2]]]; far[i] = hit[3]
        return s.even(out, tri, rounds) if rounds else out
    def press(s, x, d, rounds=14):
        """irons the seams: where two halves are sewn together the cloth would stand up as a fin"""
        a, tri = d["all"], d["all"][d["tris"]]; n = len(x); e = np.unique(np.sort(np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]), 1), axis=0); c = np.bincount(e.ravel(), minlength=n).clip(1)[:, None]; k = (np.bincount(a[np.unique(d["tris"])], minlength=n) > 1) * 1.; half = d["flat"][:, 1] if False else None; use = np.sort(np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]), 1); _, i, m = np.unique(use, axis=0, return_index=True, return_counts=True); k[np.unique(use[i[m == 1]])] = 0      # free edges stay
        for _ in range(2): g = np.zeros(n); np.maximum.at(g, e[:, 0], k[e[:, 1]]); np.maximum.at(g, e[:, 1], k[e[:, 0]]); k = np.maximum(k, g * .6)
        k[np.unique(use[i[m == 1]])] = 0; x = x.copy()
        for _ in range(rounds): q = np.zeros_like(x); np.add.at(q, e[:, 0], x[e[:, 1]]); np.add.at(q, e[:, 1], x[e[:, 0]]); x += (q / c - x) * .55 * k[:, None]
        return x
    def hang(s, o, d, pin, frames=70, bend=.6, weight=.28, shrink=None, quality=9):
        """lets a piece hang. shrink: how much shorter the threads of each point become, for belts"""
        sc = bpy.context.scene; g = o.vertex_groups.new(name="pin")
        for i, v in enumerate(pin): v > 0 and g.add([i], float(min(1, v)), "REPLACE")
        m = P.cloth(o, quality, weight, bend, "pin"); m.settings.bending_model = "ANGULAR"; m.collision_settings.distance_min = .005
        if shrink is not None:
            h = o.vertex_groups.new(name="shrink"); [h.add([i], float(v), "REPLACE") for i, v in enumerate(shrink) if v > 0]; m.settings.vertex_group_shrink = "shrink"; m.settings.shrink_min = 0; m.settings.shrink_max = 1
        m.point_cache.frame_start = 0; m.point_cache.frame_end = frames; sc.frame_start = 0; sc.frame_end = frames
        for i in range(frames + 1): sc.frame_set(i)
        e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; v = np.empty(len(e.vertices) * 3, np.float32); e.vertices.foreach_get("co", v); v = v.reshape(-1, 3).astype(float); bpy.data.objects.remove(o); return v
    def neck(s):
        """from the middle of the neck to the skin, by angle (0 in front) and height"""
        N = s.J["Neck"]; turns, hs = np.radians(np.arange(0, 181, 10)), np.arange(-.12, .0901, .01)
        def thick(a, h): o = Vector((0, N[1], N[2] + h)); d = Vector((np.sin(a), -np.cos(a), 0)); hit = s.skin.ray_cast(o + d * .30, -d, .30)[3]; return .30 - hit if hit is not None else .06
        return RegularGridInterpolator((turns, hs), gaussian_filter1d(np.array([[thick(a, h) for h in hs] for a in turns]), 1, axis=0), bounds_error=False, fill_value=None)
    def front(s, x, z, back=False, over=None):
        """the outermost surface in front of (or behind) the place x, z"""
        k = 1 if back else -1; hit = (over or s.over).ray_cast(Vector((x, k * .6, z)), Vector((0, -k, 0)), 1.2)[0]; return hit[1] if hit is not None else s.J["Spine2"][1] + k * .10
    def top(s, long, chest=.30, hem=.36, cuff=.11, sleeve=.12, arm=1., slit=.0, neck="round", vee=.16, band=.024, belt=None, tight=.3, step=.019, frames=70, wide=0, bend=.6, off=.0, what=A):
        """a robe or jacket, cut in one flat piece with its sleeves. long: hem, metres from the hip joint (minus is down); arm: part of the arm that the sleeve covers; neck: round or vee; belt: height above the hip joint; wide: metres that a wide sleeve hangs below the arm"""
        P.STEP, P.BAND = step, band; J = s.J; S, E, H, N, T = (J[k] for k in ("L UpperArm", "L Forearm", "L Hand", "Neck", "L Thigh")); ax = (H - S)[[0, 2]]; L = np.linalg.norm(ax); ax /= L; nn = np.array([-ax[1], ax[0]]); s0 = S[[0, 2]]; q = s.x; tor = q[(abs(q[:, 0]) < .2) & (q[:, 2] > T[2]) & (q[:, 2] < S[2])]; yf, yb = tor[:, 1].min(), tor[:, 1].max(); ym = (yf + yb) / 2; NR = s.neck(); far = L * arm + .02
        def collar(_, k, f, t):
            a = (t - .5) * np.pi; b = abs(a) if f < 0 else np.pi - abs(a); z = float(P.foot(b)) + off * np.cos(b) ** 2 * (-1 if f < 0 else 0); r = (NR((b, z)).item() + .012) * (1 - k) + (NR((b, z + band)).item() + (.003 if neck == 'vee' else .009)) * k
            if neck == "vee" and f < 0:
                u = 1 - b / (np.pi / 2); x = (NR((np.pi / 2, 0.)).item() + .014) * (1 - u) ** .9 * np.sign(a) if u < 1 else 0; z = N[2] + .0 - vee * u ** 1.1; y0 = N[1]; y = s.front(x, z) - .012; k2 = smooth(u * 2.2); return (x, y0 * (1 - k2) + y * k2 - .003 * k, z + band * k * (1 - .6 * u))
            return (r * np.sin(b) * np.sign(a), N[1] - r * np.cos(b), N[2] + z + band * k)
        nk, nz, hemz = .082, N[2] + .010, T[2] + long; top_ = s0 + nn * .052; end = s0 + ax * far; pit = np.array([chest, (s0 + ax * .17 - nn * sleeve)[1] - .035]); low = 2 * cuff - .055 + wide
        right = [(nk, nz), tuple(top_ + [-.02, .008]), tuple(end + nn * .055), tuple(end - nn * low), tuple(pit + ax * .05 + nn * .012), tuple(pit), (hem, hemz + max(slit, .012)), (hem + .012, hemz)]
        drop = np.array([0., -1.]) if wide > .15 else -nn; e2 = end + drop * low; back = min(.30, far * .55); side_ = lambda z: chest + (hem - chest) * np.clip((pit[1] - z) / (pit[1] - hemz), 0, 1)
        while back > .08 and (lambda q: q[0] < side_(q[1]) + .075 and q[1] < pit[1])(end - ax * back + drop * low * .92): back -= .01      # the bag of the sleeve must not run into the skirt of the robe
        while low > .15 and (lambda q: q[0] < side_(q[1]) + .055 and q[1] < pit[1])(end - ax * back + drop * low * .92): low -= .01
        e2, e3 = end + drop * low, end - ax * back + drop * low * .92
        if wide: right[3:4] = [tuple(e2), tuple(e3)]
        left = [(-x, z) for x, z in right][::-1]; dip = .085 + (vee - .06 if neck == "vee" else off * .7); arc = [(-nk * np.cos(a), nz - dip * (np.sin(a) if neck == "round" else (1 - abs(np.cos(a))) ** .9)) for a in np.linspace(0, np.pi, 9)][1:-1]; O = right + left + arc; m = len(right); openings = {2 if not wide else 2, m - 2 if slit else -1, m - 1}; sew = {i for i in range(m - 1) if i not in openings}; sew |= {2 * m - 2 - i for i in sew}
        rnd = lambda d, r: np.sqrt(1 - (1 - np.clip(d / r, 0, 1)) ** 2)
        def place(p, sgn, d): x, z = abs(p[0]), p[1]; k = np.clip((x - .17) / .10, 0, 1); u = np.clip((np.array([x, z]) - s0) @ ax / L, 0, 1); ya = S[1] + (H[1] - S[1]) * u; y0 = ym * (1 - k) + ya * k; r = ((yb - yf) / 2 + .045) * (1 - k) + (.085 - .02 * u) * k; return (p[0], y0 + sgn * r * rnd(d, .12 * (1 - k) + .07 * k), z + .02 * (1 - k))
        o, d = P.garment("top", O, sew, place, (set(range(2 * m - 1, len(O))), collar, nk, nz)); pin = np.zeros(d["n"]); pin[d["held"]] = 1; fx, fz = d["x"], d["z"]; shrink = None
        if belt is not None: shrink = tight * np.exp(-((fz - T[2] - belt) / .035) ** 4) * (abs(fx) < chest + .10)
        x = s.fitted(o, d, d["held"], .012, 900, pin, frames, bend, shrink=shrink); x = s.press(x, d); al = (abs(fx) - s0[0]) * ax[0] + (fz - s0[1]) * ax[1]; across = -((abs(fx) - s0[0]) * nn[0] + (fz - s0[1]) * nn[1]); ap, cp = (pit - s0) @ ax, -((pit - s0) @ nn); on_ = lambda q: ((q - s0) @ ax, -((q - s0) @ nn)); (a3, c3), (a2, c2) = (on_(e3), on_(e2)) if wide else ((far - .01, low), (far, low)); limit = np.interp(al, [ap, max(ap + .02, min(ap + .05, a3 - .01)), max(a3, ap + .03), max(a2, a3 + .01, ap + .04)], [cp, cp, c3, c2]) + .012; isarm = (al > .12) & (across < limit) & ((abs(fx) > chest + .004) | (al > ap + .05)); w = s.follow(x)
        armw = np.zeros_like(w); el = np.linalg.norm((E - S)[[0, 2]]); fore = smooth((al - el + .05) / .10); lf = (fx * S[0] > 0)
        for sd, on in (("L", lf), ("R", ~lf)): armw[on, IX[sd + " UpperArm"]] = (1 - fore)[on]; armw[on, IX[sd + " Forearm"]] = fore[on]
        k = (smooth((al - .10) / .08) * isarm)[:, None]; w = w * (1 - k) + armw * k                                     # hands and hips do not pull at a sleeve
        no = [IX[b] for b in NAMES if "Hand" in b or "Finger" in b or b == "Head"]; w[:, no] = 0; body = ~isarm; bad = [IX[f"{a} {b}"] for a in "LR" for b in ("Forearm", "Thigh", "Calf", "Foot", "Toe0")]; w[np.ix_(body, bad)] = 0; w[body & (fz < T[2] + .20), :] *= (np.array([k_ in ("Pelvis", "Spine", "Spine1", "Spine2") for k_ in NAMES])); empty = w.sum(1) < 1e-6; w[empty, IX["Pelvis"]] = 1; w /= w.sum(1, keepdims=True)
        w[np.ix_(body & (fz < pit[1] + .02), [IX['L UpperArm'], IX['R UpperArm']])] = 0; empty = w.sum(1) < 1e-6; w[empty, IX['Spine2']] = 1; w /= w.sum(1, keepdims=True); w = s.even(w, d['all'][d['tris']], 14)
        w[body] = s.skirt(x[body], w[body]); w = s.even(w, d['all'][d['tris']], 2)
        if wide:
            hangs = (wide > .15) * smooth((across - .06) / .17) * smooth((al - el + .06) / .1) * isarm
            for sd, on in (("L", lf), ("R", ~lf)): h = hangs * on; w *= (1 - h)[:, None]; w[:, IX[sd + " Sleeve"]] += h
        e1 = end + nn * .055; t_ = (e2 - e1) / np.linalg.norm(e2 - e1); edge_ = abs((abs(fx) - e1[0]) * t_[1] - (fz - e1[1]) * t_[0])
        trim = np.minimum(np.where(body, fz - hemz, 9), np.where(isarm, edge_, 9)); s.put_on(x, d["all"][d["tris"]], .004, "top"); a = d["all"]; pc = Piece(x[a], d["tris"], d["uv"], what, w[a], trim[a].clip(0), soft=1.0); pc.flat = d["flat"][:, [0, 2]]; pc.isarm = isarm[a]; pc.same = a; pc.hem = hemz; pc.al = al[a]; pc.fx = fx[a]; pc.fz = fz[a]; s.dressed.append(pc)
        if neck == 'vee': pc.tri = pc.tri[~(d['uv'][pc.tri][:, :, 0] > 3.2).all(1)]          # the crossed collar is a strip of its own
        return pc
    def lower(s, waist, hem, width=None, leg=.13, step=.021, frames=50, what=B, bend=.4, tuck=0):
        """trousers, or with `width` (half the hem, flat) a skirt. waist, hem: height above the ground"""
        P.STEP = step; J = s.J; T, Cf, An = (J[k] for k in ("L Thigh", "L Calf", "L Foot")); cz = T[2] - .12; wa = s.x[(abs(s.x[:, 2] - waist) < .03) & (abs(s.x[:, 0]) < (.165 if s.sex == 'M' else .15))]; g_ = .012 + .007 * (len(s.layers) - 1); rx, ry, wy = np.ptp(wa[:, 0]) / 2 + g_, np.ptp(wa[:, 1]) / 2 + g_, (wa[:, 1].max() + wa[:, 1].min()) / 2; w = np.pi * (rx + ry) / 4 * (1.18 if width else 1.12); cx = An[0]
        r = [(w, waist), (max(w, T[0] + .13), cz + .05), (cx + leg, hem), (cx - leg + .02, hem), (.004, cz)]; O = r + [(-x, z) for x, z in r[:-1]][::-1]; sew = {0, 1, 3, 4, 6, 7}
        if width: O = [(w, waist), (width, hem), (-width, hem), (-w, waist)]; sew = {0, 2}
        rnd = lambda d, r: np.sqrt(1 - (1 - np.clip(d / r, 0, 1)) ** 2)
        def place(p, sg, d):
            if width: half = np.interp(p[1], [hem, waist], [width, w]); k = np.clip((waist - p[1]) / .25, 0, 1); a = np.clip(p[0] / half, -1, 1) * np.pi / 2; r_ = 2 * half / np.pi; return ((rx * (1 - k) + max(r_, rx + .02) * k) * np.sin(a), wy + sg * (ry * (1 - k) + max(r_, ry + .03) * k) * np.cos(a), p[1])
            k = np.clip((waist - p[1]) / .10, 0, 1); a = np.clip(p[0] / w, -1, 1) * np.pi / 2; e = np.array([rx * np.sin(a), wy + sg * ry * np.cos(a)]); yl = np.interp(p[1], [An[2], Cf[2], T[2]], [An[1], Cf[1], T[1]]); fr = np.array([p[0], yl + sg * rnd(d, .09) * np.interp(p[1], [0, .3, .8, 1], [.15, .10, .13, .15])]); q = e * (1 - k) + fr * k; return (q[0], q[1], p[1])
        o, d = P.garment("lower", O, sew, place); z = d["z"]; held = [i for i, v in enumerate(z) if v > waist - .028]; pin = np.where(z > waist - .028, 1., 0); x = s.fitted(o, d, held, .011, 700, pin, frames, bend, quality=9 if width else 14); x = s.press(x, d)
        if width: up = s.follow(x); keep = np.array([k in ("Pelvis", "Spine", "Spine1", "Spine2") for k in NAMES]); up = up * keep; up[up.sum(1) < 1e-6, IX["Pelvis"]] = 1; up /= up.sum(1, keepdims=True); W = s.skirt(x, up, fade=.12)
        else: W = s.legs(x)
        s.put_on(x, d["all"][d["tris"]], .003, "lower"); a = d["all"]; pc = Piece(x[a], d["tris"], d["uv"], what, W[a], np.maximum(0, z - hem)[a], soft=1.0); pc.flat = d["flat"][:, [0, 2]]; pc.isarm = np.zeros(len(a), bool)
        if width and getattr(s, "fan", 0): pc.uv = pc.uv.copy(); pc.uv[:, 0] = pc.flat[:, 0] / np.interp(pc.flat[:, 1], [hem, waist], [width, w]) * .40           # panels that narrow to the waist, for stripes
        pc.same = a; s.dressed.append(pc); return pc
    # ---------------------------------------------------------------- strips and rings laid on the clothes
    def lay(s, pts, width, what=C, lift=.004, w=None, rows=3, thick=.0):
        """a ribbon along points (x, z, back?) on the outermost surface of the front or back; width in metres, across the way"""
        P_ = np.array([[x, s.front(x, z, bk), z] for x, z, bk in pts]); P_[:, 1] = gaussian_filter1d(P_[:, 1], 2.0); d = np.gradient(P_, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); up = np.array([[0, 1. if bk else -1., 0] for *_, bk in pts]); sd = np.cross(d, up); sd /= np.linalg.norm(sd, axis=1, keepdims=True); G = np.array([[p + e * width * k + u * (lift + thick * (1 - abs(2 * k) ** 4)) for k in np.linspace(-.5, .5, rows)] for p, e, u in zip(P_, sd, up)]); 
        for i in range(len(G)):
            for j in range(rows): y = s.front(G[i, j, 0], G[i, j, 2], pts[i][2]); G[i, j, 1] = (max if pts[i][2] else min)(G[i, j, 1], y + up[i, 1] * lift)
        pc = sheet(G, False, what); n = np.cross(pc.x[pc.tri[:, 1]] - pc.x[pc.tri[:, 0]], pc.x[pc.tri[:, 2]] - pc.x[pc.tri[:, 0]]).sum(0); pc.tri = pc.tri if n @ up.mean(0) > 0 else pc.tri[:, ::-1]; pc.w = s.cling(pc.x) if w is None else w(pc.x); pc.soft[:] = 1; pc.level[:] = 2; return pc
    def ring(s, z, high, out=.004, what=BLACK, n=40, dip=0, rows=4, last=False):
        """a belt round everything at one height"""
        cy = s.J["Pelvis"][1] + .0; R = []; worn = s.dressed[-1:] if last else s.dressed + getattr(s, "laid", []); no = lambda q: getattr(q, "isarm", np.zeros(len(q.x), bool)); over = tree(np.concatenate([q.x for q in worn]), np.concatenate([q.tri[~no(q)[q.tri].any(1)] + k for q, k in zip(worn, np.cumsum([0] + [len(q.x) for q in worn]))])) if worn else s.over
        for a in np.linspace(0, 2 * np.pi, n, endpoint=False):
            d = Vector((np.sin(a), -np.cos(a), 0)); r = [(lambda h: .6 - h if h is not None else np.nan)(over.ray_cast(Vector((0, cy, z + dip * np.cos(a) + k)) + d * .6, -d, .6)[3]) for k in (-high / 2, 0, high / 2)]; R.append(r)
        R = np.array(R, float); R[np.isnan(R)] = np.nanmedian(R); R = np.minimum(R, np.minimum(np.median(R) * 1.45, .22)); R = np.sort(R, 1)[:, 1]; hug = gaussian_filter1d(np.maximum(R, gaussian_filter1d(R, 2., mode="wrap")), 1.2, mode="wrap") + out - .015; R = hug
        for q in worn + [q for q in getattr(s, 'shown', []) if not any(q is k for k in worn)]:      # a belt pulls the cloth in: what lies under it goes behind it, what is above and below bulges out
            e = q.x[:, :2] - [0, cy]; r = np.linalg.norm(e, axis=1); t = np.arctan2(e[:, 0], -e[:, 1]) % (2 * np.pi); away = np.maximum(0, abs(q.x[:, 2] - z - dip * np.cos(t)) - high / 2 + .002); most = np.interp(t, np.linspace(0, 2 * np.pi, n + 1), np.r_[hug, hug[0]]) - (.006 if q is worn[-1] or any(q is k for k in getattr(s, 'laid', [])) else .014) + 3.2 * away ** 1.25; f = np.where(no(q) | (away > .06), 1, np.minimum(1, most / r.clip(.01))); q.x[:, :2] = [0, cy] + e * f[:, None]
        hug = np.repeat(hug[:, None], 3, 1); a = np.linspace(0, 2 * np.pi, n, endpoint=False); G = np.array([[((hug[j, q] + e) * np.sin(t), cy - (hug[j, q] + e) * np.cos(t), z + dip * np.cos(t) + h) for j, t in enumerate(a)] for h, e, q in [(-high / 2, -.012, 0), (-high / 2, 0, 0), (0, .001, 1), (high / 2, 0, 2), (high / 2, -.032, 2)]]); pc = sheet(G, True, what); pc.w = s.cling(pc.x, last, tri=pc.tri, rounds=3); pc.level[:] = 2; pc.R = R; pc.cy = cy; pc.soft[:] = 1; return pc
    def wrap(s, way, width, what=C, lift=.005, rows=4, steps=40, w=None, curl=0, waves=0):
        """a long cloth over everything, along points in space: a shawl, a sash over the shoulder. width: one number, or one for each point"""
        from scipy.interpolate import CubicSpline
        way = np.asarray(way, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(way, axis=0), axis=1))]; T = np.linspace(0, t[-1], steps); q = CubicSpline(t, way)(T); wd = np.interp(T, t, np.broadcast_to(width, len(way))); d = np.gradient(q, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); lo, hi = s.J["L Thigh"][2] - .5, s.J["Neck"][2] - .13; G = []
        for i in range(steps):
            c = np.array([0, s.J["Spine2"][1], np.clip(q[i, 2], lo, hi)]); n = q[i] - c; n /= np.linalg.norm(n); e = np.cross(d[i], n); e /= np.linalg.norm(e); row = []
            for k in np.linspace(-.5, .5, rows): p = q[i] + e * wd[i] * k; c2 = np.array([0, c[1], np.clip(p[2], lo, hi)]); u = p - c2; u /= np.linalg.norm(u); h = s.over.ray_cast(Vector(c2 + u * .7), Vector(-u), .7)[0]; p2 = np.array(h) if h is not None and np.linalg.norm(np.array(h) - p) < .12 else p; row.append(p2 + u * (lift + waves * (1 + np.sin(k * 14 + T[i] * 9)) / 2))
            G.append(row)
        G = np.array(G); G = gaussian_filter1d(G, .8, axis=0); pc = sheet(G, False, what); m = np.cross(pc.x[pc.tri[:, 1]] - pc.x[pc.tri[:, 0]], pc.x[pc.tri[:, 2]] - pc.x[pc.tri[:, 0]]); o = pc.x[pc.tri].mean(1) - np.c_[np.zeros(len(pc.tri)), np.full(len(pc.tri), s.J["Spine2"][1]), np.clip(pc.x[pc.tri].mean(1)[:, 2], lo, hi)]; pc.tri = pc.tri if (m * o).sum() > 0 else pc.tri[:, ::-1]; pc.w = s.cling(pc.x, tri=pc.tri, rounds=12) if w is None else w(pc.x); pc.level[:] = 3; pc.soft[:] = 1; return pc
    def slice(s, z, sd):
        """where the leg on one side is cut by a level: points on its edge"""
        x = s.sx; on = s.stri[(x[s.stri][:, :, 0] * s.J[sd + " Foot"][0] > 0).all(1)]; out = []
        for a, b in ((0, 1), (1, 2), (2, 0)): p, q = x[on[:, a]], x[on[:, b]]; k = (p[:, 2] - z) * (q[:, 2] - z) < 0; t = ((z - p[k, 2]) / (q[k, 2] - p[k, 2]))[:, None]; out.append((p[k] + (q[k] - p[k]) * t)[:, :2])
        return np.concatenate(out)
    # ---------------------------------------------------------------- feet and bare skin
    def shoe(s, sd, high=.075, out=.007, what=BLACK, sole=HIDE, point=.02, lip=0):
        """a shoe round the foot; high: how far up it reaches (a boot: .30)"""
        An, To = s.J[sd + " Foot"], s.J[sd + " Toe0"]; f = (To - An)[:2]; f /= np.linalg.norm(f); r = np.array([-f[1], f[0]]); q = s.sx[(s.sx[:, 2] < .13) & (s.sx[:, 0] * An[0] > 0)]; u, v = (q[:, :2] - An[:2]) @ f, (q[:, :2] - An[:2]) @ r; a, b = u.min() - out, u.max() + out + point; cols = 18; R = []
        for t in np.r_[0, .5 - .5 * np.cos(np.linspace(.35, np.pi - .25, 14)), .998]:
            c = a + (b - a) * t; near = abs(u - np.clip(c, u.min() + .02, u.max() - .02)) < .018; lo, hi = v[near].min() - out, v[near].max() + out; top = max(.030, q[near, 2].max() + out) if c > .06 else high; k = np.sqrt(max(0, 1 - (2 * max(t, .5) - 1) ** 5)) if t > .5 else np.sqrt(max(0, 1 - (1 - 2 * min(t, .5)) ** 6)); m = (lo + hi) / 2; h = (hi - lo) / 2 * max(k, .12); top = max(.020, min(top, .11 if c > .035 else top)) * (1 if t < .9 else .8) + lip * smooth((t - .75) / .25); row = []
            for e in np.linspace(0, 2 * np.pi, cols, endpoint=False): cc, ss = np.cos(e), np.sin(e); x_ = np.sign(cc) * abs(cc) ** .75 * h; z_ = .012 + (top - .012) * max(0, ss) ** .85 if ss > 0 else .012 * (1 + max(-1, ss * 3)) ; row.append([*(An[:2] + f * c + r * (m + x_)), max(z_, .0)])
            R.append(row)
        R = [[list(np.mean(R[0], 0))] * cols] + R + [[list(np.mean(R[-1], 0))] * cols]; G = np.array(R); pc = sheet(G, True, what); 
        n = np.cross(pc.x[pc.tri[:, 1]] - pc.x[pc.tri[:, 0]], pc.x[pc.tri[:, 2]] - pc.x[pc.tri[:, 0]]); c_ = pc.x[pc.tri].mean(1) - pc.x.mean(0); pc.tri = pc.tri if (n * c_).sum() > 0 else pc.tri[:, ::-1]; pc.what[(pc.x[:, 2] < .0105) & ((pc.x[:, :2] - An[:2]) @ f < b - .02)] = sole; k = smooth(((pc.x[:, :2] - An[:2]) @ f - np.linalg.norm((To - An)[:2]) + .02) / .04); pc.w[:, IX[sd + " Foot"]] = 1 - k; pc.w[:, IX[sd + " Toe0"]] = k; out_ = [pc]
        if high > .12:                                                             # the shaft of a boot
            rows = []; T = np.linspace(0, 2 * np.pi, cols, endpoint=False); q = s.sx[s.sx[:, 0] * An[0] > 0]
            for z in np.linspace(.05, high, 8): m = s.slice(max(z, .12), sd); c = (m.max(0) + m.min(0)) / 2; h = (m.max(0) - m.min(0)) / 2 + out + .010 * smooth((z - .10) / .2); rows.append([[c[0] + h[0] * np.cos(t), c[1] + h[1] * np.sin(t), z] for t in T])
            b_ = sheet(np.array(rows), True, what); b_.tri = b_.tri; k = smooth((b_.x[:, 2] - .07) / .06); b_.w[:, IX[sd + " Foot"]] = 1 - k; b_.w[:, IX[sd + " Calf"]] = k; out_.append(b_)
        return join(out_)
    def bare(s, arms=.07, legs=None, chest=None):
        """the skin that can be seen: hands (and `arms` metres above the wrist), feet and legs up to `legs`, throat down to `chest`"""
        x = s.sx; hand = np.zeros(len(x), bool)
        for sd in "LR": H, E = s.J[sd + " Hand"], s.J[sd + " Forearm"]; d = (H - E) / np.linalg.norm(H - E); hand |= ((x - H) @ d > -arms) & (x[:, 0] * H[0] > 0) & (abs(x[:, 0]) > .28)
        show = hand.copy()
        if legs: show |= (x[:, 2] < legs) & (abs(x[:, 0]) < .3)
        t = s.stri[show[s.stri].all(1)]; 
        if chest:                                                                  # throat and breast from the smooth body, a little under the skin of the neck
            q = Piece(s.x, s.tri); n = normals(q); y = s.x - n * (.003 + .009 * smooth((s.x[:, 2] - s.J['Neck'][2] + .075) / .05))[:, None]; 
            for j in np.flatnonzero((s.x[:, 2] > s.J["Neck"][2] - .16) & (abs(s.x[:, 0]) < .2)):      # never outside the neck of the head
                h, m, _, far = s.skull.find_nearest(Vector(y[j]), .05)
                if h is not None and (Vector(y[j]) - h).dot(m) > -.004: y[j] = h - m * .004
            t2 = s.tri[((s.x[:, 2] > chest) & (s.x[:, 2] < s.J["Neck"][2] + .03) & (abs(s.x[:, 0]) < .17))[s.tri].all(1)]; u = np.unique(t2); to = np.full(len(y), -1); to[u] = np.arange(len(u)); return Piece(y[u], to[t2], np.c_[y[u, 0], y[u, 2]], SKIN, s.w[u])
        used = np.unique(t); to = np.full(len(x), -1); to[used] = np.arange(len(used)); tone = s.tone[used] / np.median(s.tone[hand]); return Piece(x[used], to[t], np.c_[x[used, 0], x[used, 2]], SKIN, s.sw[used], tone=np.clip(tone, .55, 1.25))
    def throat(s, deep=.20):
        """neck and upper breast in one smooth piece; its upper edge goes into the neck of the head, so that there is no seam to see"""
        N = s.J["Neck"]; hs = np.r_[.030, .026, .022, .016, .008, np.linspace(-.002, -deep, 18)]; turns = np.radians(np.arange(0, 360, 9)); R = np.zeros((len(hs), len(turns)))
        for i, h in enumerate(hs):
            for j, a in enumerate(turns): d = Vector((np.sin(a), -np.cos(a), 0)); hit = s.skin.ray_cast(Vector((0, N[1], N[2] + h)) + d * .5, -d, .5)[3]; R[i, j] = min(.5 - hit if hit is not None else .06, .062 + 1.15 * max(0, .03 - h) if np.cos(a) < .25 else .17)
        R[np.ix_(hs < -.05, np.cos(turns) < .1)] = .045; R = gaussian_filter1d(gaussian_filter1d(R, 1, axis=1, mode="wrap"), .7, axis=0) + np.where(hs > .025, .0005, .0025)[:, None]; G = np.stack([R * np.sin(turns), N[1] - R * np.cos(turns), np.repeat(N[2] + hs[:, None], len(turns), 1)], -1); pc = sheet(G, True, SKIN, flip=True); n = normals(pc); pc.tri = pc.tri if (n[:, 1] * (pc.x[:, 1] - N[1])).sum() > 0 else pc.tri[:, ::-1]; pc.w = s.follow(pc.x); return pc
    # ---------------------------------------------------------------- hats and hair round the skull
    def dome(s, f, what=BLACK, low=-.35, n=26, m=40, centre=None, edge=0):
        """a surface round the head. f(a, e, r, hair): distance from the middle of the head, for direction a (0 in front, plus to the left), height e (radians), r: distance to the skin there, hair: 1 where hair grows. low: lowest e, a number or a function of a"""
        c = s.crown if centre is None else centre; az = np.linspace(0, 2 * np.pi, m, endpoint=False); lows = np.array([low(a) if callable(low) else low for a in az]); E = lows + (np.pi / 2 - lows) * np.linspace(0, 1, n)[:, None]; R, H = np.full((n, m), .09), np.zeros((n, m)); D_ = np.stack([np.cos(E) * np.sin(az), -np.cos(E) * np.cos(az), np.sin(E)], -1)
        for j in range(n):
            for i in range(m):
                d = Vector(D_[j, i]); hit = s.skull.ray_cast(Vector(c) + d * .4, -d, .4)
                if hit[3] is not None: R[j, i] = .4 - hit[3]; t = s.htri[hit[2]]; p = np.array(hit[0]); a, b, e = s.hx[t]; k = np.linalg.lstsq(np.c_[b - a, e - a], p - a, rcond=None)[0]; uv = s.huv[t[0]] * (1 - k.sum()) + s.huv[t[1]] * k[0] + s.huv[t[2]] * k[1]; H[j, i] = s.mask[int(np.clip(uv[1], 0, .999) * 1024), int(np.clip(uv[0], 0, .999) * 1024)]
        q = median_filter(np.concatenate([R[:, -8:], R, R[:, :8]], 1), (7, 7))[:, 8:-8]; q = gaussian_filter1d(gaussian_filter1d(q, 1.5, axis=0), 1.5, axis=1, mode='wrap'); k = smooth((-np.cos(az) + .1) / .4); R = R * (1 - k) + q * k          # the back of the women's skull has holes where their own hair was
        H = gaussian_filter1d(gaussian_filter1d(H, 1.1, axis=1, mode="wrap"), .8, axis=0); G = [[np.array(c) + D_[j, i] * f(az[i] if az[i] <= np.pi else az[i] - 2 * np.pi, E[j, i], R[j, i], H[j, i]) for i in range(m)] for j in range(n)]
        pc = sheet(np.array(G), True, what); pc.hairy = np.c_[H, H[:, :1]].ravel(); pc.on(Head=1); return pc


def carve(p, f, lift=0, what=None, rim=True, level=1, round_=0):
    """the part of a piece where the numbers f (one a point) are above zero, cut clean along the line where they are zero, lifted off the cloth and given an edge: armour, aprons, patches"""
    T, cols = [], {}; K = ("x", "uv", "w", "trim", "tone", "soft"); D = {k: [getattr(p, k)] for k in K}; n = len(p.x); N0 = normals(p); D["n"] = [N0]; made = {}; fx = f - .0
    def cut(a, b):
        nonlocal n
        if (a, b) not in made:
            u = fx[a] / (fx[a] - fx[b])
            for k in K: v = getattr(p, k); D[k].append((v[a] + (v[b] - v[a]) * u)[None])
            D["n"].append((N0[a] + (N0[b] - N0[a]) * u)[None]); made[(a, b)] = made[(b, a)] = n; n += 1
        return made[(a, b)]
    for t in p.tri:
        on = fx[t] > 0; m = on.sum()
        if m == 3: T.append(list(t))
        elif m == 1: a, b, c = np.roll(t, -int(np.argmax(on))); T.append([a, cut(a, b), cut(a, c)])
        elif m == 2: c, a, b = np.roll(t, -int(np.argmin(on))); u, v = cut(a, c), cut(b, c); T += [[a, b, v], [a, v, u]]
    T = np.array(T); D = {k: np.concatenate(v) for k, v in D.items()}; used = np.unique(T); to = np.full(n, -1); to[used] = np.arange(len(used)); T = to[T]; D = {k: v[used] for k, v in D.items()}; x = D["x"]; weld, inv = np.unique(x.round(5), axis=0, return_inverse=True); inv = inv.ravel(); Nw = np.zeros_like(weld); np.add.at(Nw, inv, D["n"]); Nw /= np.linalg.norm(Nw, axis=1, keepdims=True).clip(1e-9); y = weld + Nw * lift; t = inv[T]; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); eo = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); key = np.sort(e, 1); _, ix, cnt = np.unique(key, axis=0, return_index=True, return_counts=True); edge = ix[cnt == 1]
    if round_:                                                                     # stiff things do not take every fold of the cloth under them
        c = np.bincount(key.ravel(), minlength=len(weld)).clip(1)[:, None]; free = np.ones(len(weld)); free[np.unique(e[edge])] = .5; y0 = y.copy()
        for _ in range(round_): a = np.zeros_like(y); np.add.at(a, e[:, 0], y[e[:, 1]]); np.add.at(a, e[:, 1], y[e[:, 0]]); y = y + (a / (2 * np.bincount(e.ravel(), minlength=len(weld)).clip(1)[:, None] / 2) - y) * .5 * free[:, None]
        d = ((y - y0) * Nw).sum(1); y = y - Nw * np.minimum(d, 0)[:, None]
    q = Piece(y[inv], T, D["uv"], p.what[0] if what is None else what, D["w"], D["trim"], D["tone"], D["soft"], level)
    if rim and len(edge):
        a, b = eo[edge].T; m = len(edge); base = [q.x[a], q.x[b], q.x[b] - Nw[inv[b]] * lift * .9, q.x[a] - Nw[inv[a]] * lift * .9]; o = np.arange(m); r = Piece(np.concatenate(base), np.concatenate([np.c_[o, o + 2 * m, o + m], np.c_[o, o + 3 * m, o + 2 * m]]), q.uv[np.r_[a, b, b, a]], q.what[np.r_[a, b, b, a]], q.w[np.r_[a, b, b, a]], q.trim[np.r_[a, b, b, a]], q.tone[np.r_[a, b, b, a]], q.soft[np.r_[a, b, b, a]], level); q = join([q, r])
    return q


def crowded(ps, keep=.0):
    """leaves out triangles of inner layers that nobody can see: every corner has cloth close outside it"""
    out = []
    for i, p in enumerate(ps):
        outer = [q for q in ps[i + 1:] if getattr(q, "hides", True) and q.soft.max() > 0]
        if not outer or getattr(p, "always", False): out.append(p); continue
        T = tree(np.concatenate([q.x for q in outer]), np.concatenate([q.tri + k for q, k in zip(outer, np.cumsum([0] + [len(q.x) for q in outer]))])); n = normals(p); hid = np.zeros(len(p.x), bool)
        for j in range(len(p.x)): o = Vector(p.x[j]); d = Vector(n[j]); h = [T.ray_cast(o + d * .002, (d + Vector(e)).normalized(), .30)[3] for e in ((0, 0, 0), (0, 0, .5), (0, 0, -.55), (.35, 0, -.1), (-.35, 0, -.1))]; hid[j] = all(v is not None for v in h)
        t = p.tri[~hid[p.tri].all(1)]; used = np.unique(t); to = np.full(len(p.x), -1); to[used] = np.arange(len(used)); q = Piece(p.x[used], to[t], p.uv[used], p.what[used], p.w[used], p.trim[used], p.tone[used], p.soft[used], p.level[used]); out.append(q)
    return out


def normals(p):
    weld = np.unique(p.x.round(5), axis=0, return_inverse=True)[1].ravel(); a, b, c = p.x[p.tri[:, 0]], p.x[p.tri[:, 1]], p.x[p.tri[:, 2]]; f = np.cross(b - a, c - a); N = np.zeros((weld.max() + 1, 3)); [np.add.at(N, weld[p.tri[:, k]], f) for k in range(3)]; N = N[weld]; return N / np.linalg.norm(N, axis=1, keepdims=True).clip(1e-12)
