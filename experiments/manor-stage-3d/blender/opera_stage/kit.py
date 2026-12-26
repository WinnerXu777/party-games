"""Mesh kit for the Opera Stage: numpy geometry in, clean Blender meshes out.

Every piece carries, besides its shape:
  pc    piece coordinates in metres, Z along the grain. Solid wood / stone shaders read this, so
        grain runs along each timber and wraps round its edges with no UV seams.
  rnd   one random number per piece (tone and offset variation).
  edge  1 on rounded edges, 0 on flats (wear and highlights).
Corner normals are area weighted, so rounded boxes shade like bevelled, face-weighted models.
"""
import json, math
import bpy
import numpy as np
from mathutils import Matrix

RNG = np.random.default_rng(20)


# ------------------------------------------------------------------ transforms
def T(x=0.0, y=0.0, z=0.0):
    m = np.eye(4); m[:3, 3] = (x, y, z); return m

def S(x=1.0, y=None, z=None):
    y = x if y is None else y; z = x if z is None else z
    return np.diag([x, y, z, 1.0])

def Rx(a):
    c, s = math.cos(a), math.sin(a); m = np.eye(4); m[1, 1] = c; m[1, 2] = -s; m[2, 1] = s; m[2, 2] = c; return m

def Ry(a):
    c, s = math.cos(a), math.sin(a); m = np.eye(4); m[0, 0] = c; m[0, 2] = s; m[2, 0] = -s; m[2, 2] = c; return m

def Rz(a):
    c, s = math.cos(a), math.sin(a); m = np.eye(4); m[0, 0] = c; m[0, 1] = -s; m[1, 0] = s; m[1, 1] = c; return m

def frame(o, x, y, z):
    m = np.eye(4); m[:3, 0] = x; m[:3, 1] = y; m[:3, 2] = z; m[:3, 3] = o; return m

def unit(v):
    v = np.asarray(v, float); return v / max(np.linalg.norm(v), 1e-12)


# ------------------------------------------------------------------ geometry
class Geo:
    """Vertices, quads, triangles, n-gons and per-vertex attributes of one piece (or several)."""
    def __init__(self, v, q=(), t=(), g=(), pc=None, uv=None, edge=None):
        self.v = np.asarray(v, float).reshape(-1, 3); n = len(self.v)
        self.q = np.asarray(q, np.int64).reshape(-1, 4); self.t = np.asarray(t, np.int64).reshape(-1, 3)
        self.g = [list(map(int, p)) for p in g]
        self.pc = self.v.copy() if pc is None else np.asarray(pc, float).reshape(-1, 3)
        self.uv = None if uv is None else np.asarray(uv, float).reshape(-1, 2)
        self.edge = np.zeros(n) if edge is None else np.asarray(edge, float)

    def at(self, *mats):
        """Copy moved by the product of the given 4x4 matrices (applied right to left)."""
        M = np.eye(4)
        for m in mats: M = M @ m
        o = Geo(self.v @ M[:3, :3].T + M[:3, 3], self.q, self.t, self.g, self.pc, self.uv, self.edge)
        if np.linalg.det(M[:3, :3]) < 0:
            o.q = o.q[:, ::-1]; o.t = o.t[:, ::-1]; o.g = [p[::-1] for p in o.g]
        return o

    def warp(self, fn):
        """Copy with positions replaced by fn(v); piece coordinates are kept."""
        return Geo(fn(self.v.copy()), self.q, self.t, self.g, self.pc, self.uv, self.edge)

    def grain(self, axis):
        """Say which local axis the grain runs along ('x', 'y' or 'z')."""
        order = dict(x=(1, 2, 0), y=(0, 2, 1), z=(0, 1, 2))[axis]
        self.pc = self.pc[:, order]; return self


def join(items):
    items = [g for g in items if len(g.v)]
    off = 0; vs, qs, ts, gs, pcs, uvs, es = [], [], [], [], [], [], []
    has_uv = any(g.uv is not None for g in items)
    for g in items:
        vs.append(g.v); qs.append(g.q + off); ts.append(g.t + off); gs += [[i + off for i in p] for p in g.g]
        pcs.append(g.pc); es.append(g.edge)
        if has_uv: uvs.append(g.uv if g.uv is not None else g.pc[:, :2])
        off += len(g.v)
    return Geo(np.vstack(vs), np.vstack(qs), np.vstack(ts), gs, np.vstack(pcs), np.vstack(uvs) if has_uv else None, np.concatenate(es))


def rbox(sx, sy, sz, r=0.008, k=1, grain=None):
    """Box with rounded edges, centred on the origin. Grain defaults to the longest side."""
    r = min(r, 0.45 * min(sx, sy, sz)); h = np.array([sx, sy, sz]) / 2
    a = np.linspace(0, math.pi / 2, k + 1)
    def axis(hh):
        inner = hh - r; s = np.tan(np.linspace(0, math.pi / 4, k + 1)) * r if k > 1 else np.array([0, r])
        pos = inner + s
        return np.concatenate([-pos[::-1], pos])
    vs, qs, es, off = [], [], [], 0
    for ax in range(3):
        u, w = [(1, 2), (2, 0), (0, 1)][ax]
        U, W = np.meshgrid(axis(h[u]), axis(h[w]), indexing="ij"); n = U.shape
        for sg in (-1, 1):
            p = np.zeros((U.size, 3)); p[:, u] = U.ravel(); p[:, w] = W.ravel(); p[:, ax] = sg * h[ax]
            c = np.clip(p, -(h - r), h - r); d = p - c; L = np.linalg.norm(d, axis=1, keepdims=True)
            on = np.sum(np.abs(p - c) > 1e-9, axis=1)
            es.append((on > 1).astype(float) * 1.0)
            vs.append(c + d / np.maximum(L, 1e-9) * r)
            i, j = np.meshgrid(np.arange(n[0] - 1), np.arange(n[1] - 1), indexing="ij"); idx = lambda a_, b_: (a_ * n[1] + b_).ravel() + off
            q = np.stack([idx(i, j), idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)], 1)
            qs.append(q if sg > 0 else q[:, ::-1]); off += U.size
    g = Geo(np.vstack(vs), np.vstack(qs), edge=np.concatenate(es))
    if grain is None: grain = "xyz"[int(np.argmax([sx, sy, sz]))]
    return g.grain(grain)


def revolve(profile, seg=32, start=0.0, sweep=2 * math.pi, wob=None):
    """Surface of revolution about Z. profile: [(radius, z), ...] from bottom to top (outside on the right)."""
    pr = np.asarray(profile, float); m = len(pr); closed = abs(sweep - 2 * math.pi) < 1e-6
    th = start + np.linspace(0, sweep, seg + 1)
    R = pr[:, 0][:, None] * (np.ones(seg + 1) if wob is None else wob(th))[None, :]
    v = np.stack([R * np.cos(th), R * np.sin(th), np.repeat(pr[:, 1][:, None], seg + 1, 1)], -1).reshape(-1, 3)
    i, j = np.meshgrid(np.arange(m - 1), np.arange(seg), indexing="ij"); f = lambda a, b: (a * (seg + 1) + b).ravel()
    q = np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1)
    s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))])
    uv = np.stack([np.repeat((th / (2 * math.pi))[None, :], m, 0), np.repeat(s[:, None], seg + 1, 1)], -1).reshape(-1, 2)
    return clean(Geo(v, q, uv=uv))


def clean(g):
    """Turn quads with a collapsed side into triangles and drop empty faces."""
    if not len(g.q): return g
    p = g.v[g.q]; same = np.linalg.norm(p - np.roll(p, -1, 1), axis=2) < 1e-7; n = same.sum(1)
    tris = []
    for row, s in zip(g.q[n == 1], same[n == 1]):
        k = int(np.argmax(s)); tris.append([row[i] for i in range(4) if i != k])
    g.q = g.q[n == 0]
    if tris: g.t = np.vstack([g.t, np.array(tris, np.int64)])
    return g


def tube(path, r, seg=8, closed=False, caps=True, squash=1.0, up=(0, 0, 1)):
    """Sweep a round (or squashed) section along a polyline. r: number or one radius per point."""
    P = np.asarray(path, float); n = len(P); r = np.broadcast_to(np.asarray(r, float), (n,))
    if closed: tan = np.roll(P, -1, 0) - np.roll(P, 1, 0)
    else: tan = np.gradient(P, axis=0)
    tan /= np.maximum(np.linalg.norm(tan, axis=1, keepdims=True), 1e-9)
    nr = np.asarray(up, float)
    if abs(np.dot(nr, tan[0])) > 0.95: nr = np.array([1.0, 0, 0]) if abs(tan[0][0]) < 0.9 else np.array([0, 1.0, 0])
    N = np.zeros((n, 3))
    for i in range(n):                                             # parallel transport, no twisting
        nr = nr - tan[i] * np.dot(nr, tan[i]); nr = nr / max(np.linalg.norm(nr), 1e-9); N[i] = nr
    B = np.cross(tan, N)
    a = np.linspace(0, 2 * math.pi, seg + 1); c, s = np.cos(a), np.sin(a)
    v = P[:, None] + r[:, None, None] * (N[:, None] * c[None, :, None] * squash + B[:, None] * s[None, :, None])
    L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))])
    pc = np.stack([r[:, None] * c, r[:, None] * s, np.repeat(L[:, None], seg + 1, 1)], -1).reshape(-1, 3)
    uv = np.stack([np.repeat((a / (2 * math.pi))[None], n, 0), np.repeat(L[:, None], seg + 1, 1)], -1).reshape(-1, 2)
    m = n if closed else n - 1
    i, j = np.meshgrid(np.arange(m), np.arange(seg), indexing="ij"); f = lambda a_, b_: ((a_ % n) * (seg + 1) + b_).ravel()
    q = np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1)
    g = []
    if caps and not closed:
        g = [list(range(seg))[::-1], [(n - 1) * (seg + 1) + k for k in range(seg)]]
    return Geo(v.reshape(-1, 3), q, g=g, pc=pc, uv=uv)


def extrude(poly, depth, ch=0.006, grain="x"):
    """Outline in the XZ plane (counter-clockwise seen from -Y) given thickness along Y, with chamfered rims."""
    p = np.asarray(poly, float); n = len(p)
    area = 0.5 * np.sum(p[:, 0] * np.roll(p[:, 1], -1) - np.roll(p[:, 0], -1) * p[:, 1])
    if area < 0: p = p[::-1]
    e0 = p - np.roll(p, 1, 0); e1 = np.roll(p, -1, 0) - p
    n0 = np.stack([-e0[:, 1], e0[:, 0]], 1); n1 = np.stack([-e1[:, 1], e1[:, 0]], 1)
    n0 /= np.maximum(np.linalg.norm(n0, axis=1, keepdims=True), 1e-9); n1 /= np.maximum(np.linalg.norm(n1, axis=1, keepdims=True), 1e-9)
    b = n0 + n1; b /= np.maximum(np.linalg.norm(b, axis=1, keepdims=True), 1e-9)
    ins = p + b * (ch / np.clip(np.sum(b * n0, 1), 0.45, 1.0))[:, None]
    h = depth / 2; m = min(2.4 * ch, 0.45 * depth)
    ring = lambda pts, y: np.stack([pts[:, 0], np.full(n, y), pts[:, 1]], 1)
    v = np.vstack([ring(ins, -h), ring(p, -h + ch), ring(p, -h + m), ring(p, h - m), ring(p, h - ch), ring(ins, h)])
    i = np.arange(n); j = (i + 1) % n; q = [np.stack([k * n + i, (k + 1) * n + i, (k + 1) * n + j, k * n + j], 1) for k in range(5)]
    e = np.repeat([0.0, 1.0, 0.0, 0.0, 1.0, 0.0], n)
    g = Geo(v, np.vstack(q), g=[list(range(n)), [5 * n + k for k in range(n)][::-1]], edge=e)
    return g.grain(grain)


def sheet(fn, nu, nv, u=(0, 1), v=(0, 1)):
    """Parametric surface: fn(U, V) -> (x, y, z) arrays; UVs are (U, V)."""
    U, V = np.meshgrid(np.linspace(*u, nu + 1), np.linspace(*v, nv + 1), indexing="ij")
    x, y, z = fn(U, V); p = np.stack([np.broadcast_to(x, U.shape), np.broadcast_to(y, U.shape), np.broadcast_to(z, U.shape)], -1).reshape(-1, 3)
    i, j = np.meshgrid(np.arange(nu), np.arange(nv), indexing="ij"); f = lambda a, b: (a * (nv + 1) + b).ravel()
    return Geo(p, np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1), uv=np.stack([U, V], -1).reshape(-1, 2))


def ball(rx, ry=None, rz=None, seg=20, rings=12):
    ry = rx if ry is None else ry; rz = rx if rz is None else rz
    a = np.linspace(-math.pi / 2, math.pi / 2, rings + 1)
    return revolve([(max(math.cos(t), 0.0), math.sin(t)) for t in a], seg).at(S(rx, ry, rz))


def around(hx, hy, profile, sub=1.0):
    """Mitred moulding round a rectangle. profile: [(outward offset, z), ...] bottom to top."""
    pr = np.asarray(profile, float); out = []
    s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))])
    for k, (ex, ey, tx, ty, half, dist) in enumerate([(0, -1, 1, 0, hx, hy), (1, 0, 0, 1, hy, hx), (0, 1, -1, 0, hx, hy), (-1, 0, 0, -1, hy, hx)]):
        n = max(1, int(round(2 * half / sub))); u = np.linspace(-1, 1, n + 1)
        U, I = np.meshgrid(u, np.arange(len(pr)), indexing="ij"); o = pr[I, 0]; z = pr[I, 1]
        a = U * (half + o); d = dist + o
        p = np.stack([ex * d + tx * a, ey * d + ty * a, z], -1).reshape(-1, 3)
        pc = np.stack([o, s[I], a], -1).reshape(-1, 3); uv = np.stack([a, s[I]], -1).reshape(-1, 2)
        i, j = np.meshgrid(np.arange(n), np.arange(len(pr) - 1), indexing="ij"); f = lambda a_, b_: (a_ * len(pr) + b_).ravel()
        out.append(Geo(p, np.stack([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], 1), pc=pc, uv=uv))
    return join(out)


def beam(p0, p1, w, d=None, r=0.008):
    """Rounded timber between two points; w across, d deep."""
    p0 = np.asarray(p0, float); p1 = np.asarray(p1, float); L = np.linalg.norm(p1 - p0); z = (p1 - p0) / L
    up = np.array([0, 0, 1.0]) if abs(z[2]) < 0.95 else np.array([0, 1.0, 0])
    x = unit(np.cross(up, z)); y = np.cross(z, x)
    return rbox(w, w if d is None else d, L, r, grain="z").at(frame((p0 + p1) / 2, x, y, z))


def spiral(cx, cz, r0, r1, a0, turns, n=26):
    t = np.linspace(0, 1, n); a = a0 + turns * 2 * math.pi * t; r = r0 + (r1 - r0) * t ** 0.8
    return np.stack([cx + r * np.cos(a), np.zeros(n), cz + r * np.sin(a)], 1)


def scrollwork(w, h, n=4, r=0.009, seg=6, leaf=True, taper=0.45):
    """Carved vine scroll (卷草) filling a w x h panel in the XZ plane, centred, in low relief."""
    out = []; t = np.linspace(0, 1, 24 * n + 1); amp = h * 0.26
    stem = np.stack([(t - 0.5) * w, np.zeros_like(t), amp * np.sin(t * n * math.pi)], 1)
    out.append(tube(stem, r, seg, squash=0.8))
    for k in range(n):
        x = (-0.5 + (k + 0.5) / n) * w; sg = 1 if k % 2 == 0 else -1; R = min(w / n * 0.40, h * 0.34)
        sp = spiral(x, sg * amp * 0.15, R, R * 0.12, sg * (math.pi * 0.95), -sg * 1.55, 34)
        out.append(tube(sp, np.linspace(r, r * taper, len(sp)), seg))
        out.append(ball(r * 1.9, seg=8, rings=6).at(T(*sp[-1])))
        if leaf:
            for a, s in ((0.5, 1.0), (1.4, 0.85), (2.5, 0.8), (-0.5, 0.75)):
                bx = x + R * 1.02 * math.cos(a * sg + 1.57 * sg); bz = sg * amp * 0.15 + R * 1.02 * math.sin(a * sg + 1.57 * sg)
                out.append(ball(r * 3.6 * s, r * 0.9, r * 1.5 * s, 8, 6).at(T(bx, 0, bz), Ry(-(a * sg + 1.57 * sg) - 0.7 * sg)))
    return join(out)


# ------------------------------------------------------------------ to Blender
MATERIALS = {}                                                     # name -> bpy material, filled by materials.py

def collection(name, parent=None):
    c = bpy.data.collections.get(name)
    if c is None:
        c = bpy.data.collections.new(name); (parent or bpy.context.scene.collection).children.link(c)
    return c


class Builder:
    """Collects pieces with their materials and writes one Blender object."""
    def __init__(self, name): self.name = name; self.items = []; self.things = {}; self.whose = []; self.now = None

    def part(self, id=None, **about):
        """What is added from here on belongs to the thing `id`, which becomes an object of its own; part() goes back to the rest. `about` is written into the object
        for the live version and objects.json: name=[English, Chinese], can=[...], sound, hinge (see turn_about), slide=[x, y, z], pivot="top" or [x, y, z], on=<id of what it stands on>, holds=[room_in(...)], hidden=True."""
        self.now = id
        if id and (about or id not in self.things): self.things.setdefault(id, {}).update(about)

    def add(self, geo, mat, *mats, rnd=None):
        g = geo.at(*mats) if mats else geo
        self.items.append((g, mat, float(RNG.random()) if rnd is None else rnd)); self.whose.append(self.now); return g

    def mirror_x(self, geo, mat, *mats):
        """Add the piece and its mirror image across the X = 0 plane."""
        g = geo.at(*mats) if mats else geo
        self.add(g, mat); self.add(g.at(S(-1, 1, 1)), mat)

    def mesh(self, angle=48.0, items=None):
        names = []; items = self.items if items is None else items
        for _, m, _ in items:
            if m not in names: names.append(m)
        V, PC, UV, E, R, piece, loops, sizes, mids = [], [], [], [], [], [], [], [], []; off = 0; hasuv = []
        for k, (g, m, r) in enumerate(items):
            n = len(g.v); V.append(g.v); PC.append(g.pc + np.array([r * 37.0, r * 91.0, r * 53.0])); E.append(g.edge); R.append(np.full(n, r)); piece.append(np.full(n, k))
            hasuv.append(np.full(n, g.uv is not None)); UV.append(g.uv if g.uv is not None else np.zeros((n, 2)))
            mi = names.index(m)
            for arr, s in ((g.q, 4), (g.t, 3)):
                if len(arr): loops.append((arr + off).ravel()); sizes.append(np.full(len(arr), s)); mids.append(np.full(len(arr), mi))
            for p in g.g: loops.append(np.array(p) + off); sizes.append(np.array([len(p)])); mids.append(np.array([mi]))
            off += n
        V = np.vstack(V); PC = np.vstack(PC); UV = np.vstack(UV); E = np.concatenate(E); R = np.concatenate(R); piece = np.concatenate(piece); hasuv = np.concatenate(hasuv)
        L = np.concatenate(loops).astype(np.int32); Z = np.concatenate(sizes).astype(np.int32); MI = np.concatenate(mids).astype(np.int32)
        start = np.concatenate([[0], np.cumsum(Z)[:-1]]).astype(np.int32); face = np.repeat(np.arange(len(Z)), Z)
        # polygon normals and areas (Newell)
        nxt = np.arange(len(L)) + 1; last = start + Z - 1; nxt[last] = start
        a, b = V[L], V[L[nxt]]; cr = np.cross(a - V[L[start]][face], b - V[L[start]][face])
        FN = np.stack([np.bincount(face, cr[:, i], len(Z)) for i in range(3)], 1); A = np.linalg.norm(FN, axis=1); FU = FN / np.maximum(A, 1e-14)[:, None]
        me = bpy.data.meshes.new(self.name)
        me.vertices.add(len(V)); me.vertices.foreach_set("co", V.astype(np.float32).ravel())
        me.loops.add(len(L)); me.loops.foreach_set("vertex_index", L)
        me.polygons.add(len(Z)); me.polygons.foreach_set("loop_start", start); me.polygons.foreach_set("material_index", MI)
        me.polygons.foreach_set("use_smooth", np.ones(len(Z), bool))
        me.update(calc_edges=True)
        me.attributes.new("custom_normal", "FLOAT_VECTOR", "CORNER").data.foreach_set("vector", _corner_normals(V, L, face, piece, FN, FU, angle).astype(np.float32).ravel())
        # UVs: given ones, or box projection of the piece coordinates in metres (V along the grain)
        lp = PC[L]; c, e = PC[L] - PC[L[start]][face], PC[L[nxt]] - PC[L[start]][face]; cr = np.cross(c, e); fn = np.abs(np.stack([np.bincount(face, cr[:, i], len(Z)) for i in range(3)], 1))[face]      # which way a face looks in its piece's own coordinates, whose axes follow the grain
        box = np.where((fn[:, 2] > np.maximum(fn[:, 0], fn[:, 1]))[:, None], lp[:, [0, 1]], np.where((fn[:, 0] > fn[:, 1])[:, None], lp[:, [1, 2]], lp[:, [0, 2]]))
        me.uv_layers.new(name="UVMap").data.foreach_set("uv", np.where(hasuv[L][:, None], UV[L], box).astype(np.float32).ravel())
        me.attributes.new("pc", "FLOAT_VECTOR", "POINT").data.foreach_set("vector", PC.astype(np.float32).ravel())
        me.attributes.new("rnd", "FLOAT", "POINT").data.foreach_set("value", R.astype(np.float32))
        me.attributes.new("edge", "FLOAT", "POINT").data.foreach_set("value", E.astype(np.float32))
        for m in names: me.materials.append(MATERIALS[m])
        me.validate(); me.update()
        return me

    def build(self, coll, angle=48.0, loc=None):
        first = None
        whose = self.whose if self.things else [None] * len(self.items)                 # a room may set items by hand, but not once things are named
        if len(whose) != len(self.items): raise ValueError(f"{self.name}: items were changed by hand after part(); use add()")
        for id in [None, *self.things]:
            items = [i for i, w in zip(self.items, whose) if w == id]
            if not items: continue
            me = self.mesh(angle, items); ob = bpy.data.objects.new(id or self.name, me); coll.objects.link(ob); first = first or ob
            if id:                                                  # its origin is the point it turns about, or the middle of its foot
                about = self.things[id]; co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3); lo, hi = co.min(0), co.max(0); mid = (lo + hi) / 2; pv = about.get("hinge", {}).get("at") or about.get("pivot", "bottom")
                if isinstance(pv, str): pv = [mid[0], mid[1], {"top": hi[2], "bottom": lo[2], "middle": mid[2]}[pv]]
                me.transform(Matrix.Translation([-float(x) for x in pv])); ob.location = pv; ob["thing"] = json.dumps(dict(about, id=id, pivot=[round(float(x), 4) for x in pv])); ob.hide_render = ob.hide_viewport = bool(about.get("hidden"))
        if loc is not None: first.location = loc
        return first


def turn_about(M, p, axis, turn):
    """A hinge for Builder.part: the point p and the axis are given in the thing's own frame M; `turn` in radians is how far it opens."""
    return dict(at=[round(float(x), 4) for x in (M @ np.array([*p, 1.0]))[:3]], axis=[round(float(x), 4) for x in M[:3, :3] @ np.array(axis, float)], turn=turn)


def room_in(M, p, size):
    """Free space for something hidden, for `holds`: its middle p and its size in the thing's own frame M, as a box along the room's axes."""
    return dict(at=[round(float(x), 3) for x in (M @ np.array([*p, 1.0]))[:3]], size=[round(float(x), 3) for x in np.abs(M[:3, :3]) @ np.array(size, float)])


def shards(profile, n, seed, thick=0.006, floor=0.0, spread=0.35):
    """A thrown pot after the fall: the wall of a turned shape broken into about n curved pieces, lying about on the floor."""
    r = np.random.default_rng(seed); pr = np.asarray(profile, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))]; s /= s[-1]; rows = max(2, round(math.sqrt(n / 1.6))); cols = max(3, round(n / rows)); out = []
    jag = r.uniform(-0.30, 0.30, (rows + 1, cols * 2 + 1)); jag[0] = jag[-1] = 0; side = r.uniform(-0.28, 0.28, (rows, cols, 5)); at = lambda v: (np.interp(v, s, pr[:, 0]), np.interp(v, s, pr[:, 1]))
    for i in range(rows):
        for j in range(cols):
            U, V = np.meshgrid(np.linspace(0, 1, 9), np.linspace(0, 1, 7), indexing="ij"); jj = lambda k: np.interp(np.arange(cols * 2 + 1), np.arange(cols * 2 + 1), jag[k])
            left, right = side[i, j], side[i, (j + 1) % cols]; q = np.linspace(0, 1, 5); u = j + U + np.interp(V, q, left) * (1 - U) + np.interp(V, q, right) * U; lo = np.interp(u * 2 % (cols * 2), np.arange(cols * 2 + 1), jj(i)); hi = np.interp(u * 2 % (cols * 2), np.arange(cols * 2 + 1), jj(i + 1)); v = (i + lo * (i > 0) + (1 + hi * (i < rows - 1) - lo * (i > 0)) * V) / rows
            th = u / cols * 2 * math.pi; R, Z = at(np.clip(v, 0, 1)); P = np.stack([R * np.cos(th), R * np.sin(th), Z], -1); Q = P * np.where(R[..., None] > thick * 1.5, 1 - thick / np.maximum(R[..., None], 1e-3), 1) * [1, 1, 0] + P * [0, 0, 1]; c = P.reshape(-1, 3).mean(0); n_ = c * [1, 1, 0]; n_ = n_ / max(np.linalg.norm(n_), 1e-6)
            a, b = P.shape[:2]; I = np.arange(a * b).reshape(a, b); quad = np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 4); rim = np.r_[I[:, 0], I[-1, 1:], I[-2::-1, -1], I[0, -2:0:-1]]; k = np.stack([rim, np.roll(rim, -1), np.roll(rim, -1) + a * b, rim + a * b], -1)
            z = np.array([0, 0, 1.0]); y = n_ * (1 if r.random() < 0.6 else -1); x = np.cross(y, z); B = np.stack([x, np.cross(y, x), y]); W = (np.vstack([P.reshape(-1, 3), Q.reshape(-1, 3)]) - c) @ B.T      # laid on its back or its face
            t = r.uniform(0, 6.283); lean = r.normal(0, 0.12, 2); W = W @ np.array([[math.cos(t), math.sin(t), 0], [-math.sin(t), math.cos(t), 0], [0, 0, 1]]); W[:, 2] += W[:, 0] * lean[0] + W[:, 1] * lean[1]; W[:, 2] -= W[:, 2].min(); d = spread * math.sqrt(r.random()); f = r.uniform(0, 6.283); W += [d * math.cos(f), d * math.sin(f), floor + 0.001]
            uv = np.stack([u / cols, v], -1).reshape(-1, 2); out.append(Geo(W, np.vstack([quad, quad[:, ::-1] + a * b, k[:, ::-1]]), uv=np.vstack([uv, uv])))
    return out


def _corner_normals(V, L, face, piece, FN, FU, angle):
    """Area-weighted normals, smooth across edges below `angle` degrees, never across separate pieces."""
    key = np.round(V * 20000).astype(np.int64); key = np.column_stack([piece, key])
    _, pid = np.unique(key, axis=0, return_inverse=True); cp = pid.ravel()[L]
    order = np.argsort(cp, kind="stable"); s = cp[order]; brk = np.flatnonzero(np.r_[True, s[1:] != s[:-1]]); cnt = np.diff(np.r_[brk, len(s)])
    out = np.zeros((len(L), 3)); cos = math.cos(math.radians(angle))
    for c in np.unique(cnt):                                       # groups of equal valence at once
        idx = order[(brk[cnt == c][:, None] + np.arange(c)[None])]; f = face[idx]
        for blk in range(0, len(idx), 200000):
            ii = idx[blk:blk + 200000]; ff = f[blk:blk + 200000]; u = FU[ff]; w = FN[ff]
            keep = np.einsum("aik,ajk->aij", u, u) > cos
            out[ii.ravel()] = np.einsum("aij,ajk->aik", keep.astype(float), w).reshape(-1, 3)
    ln = np.linalg.norm(out, axis=1, keepdims=True); bad = ln[:, 0] < 1e-12; out[bad] = FU[face[bad]]; ln[bad] = 1
    return out / ln


_SCATTER = None
def _scatter_group():
    """Geometry Nodes group: put one object on every point, using the points' rot / scl attributes."""
    global _SCATTER
    if _SCATTER: return _SCATTER
    ng = bpy.data.node_groups.new("Scatter", "GeometryNodeTree"); I = ng.interface
    I.new_socket("Geometry", in_out="INPUT", socket_type="NodeSocketGeometry"); I.new_socket("Object", in_out="INPUT", socket_type="NodeSocketObject")
    I.new_socket("Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry")
    n = ng.nodes; gi = n.new("NodeGroupInput"); go = n.new("NodeGroupOutput"); oi = n.new("GeometryNodeObjectInfo"); oi.inputs["As Instance"].default_value = True
    iop = n.new("GeometryNodeInstanceOnPoints"); e2r = n.new("FunctionNodeEulerToRotation")
    def named(a):
        x = n.new("GeometryNodeInputNamedAttribute"); x.data_type = "FLOAT_VECTOR"; x.inputs["Name"].default_value = a; return x.outputs["Attribute"]
    lk = ng.links.new
    lk(gi.outputs["Geometry"], iop.inputs["Points"]); lk(gi.outputs["Object"], oi.inputs["Object"]); lk(oi.outputs["Geometry"], iop.inputs["Instance"])
    lk(named("rot"), e2r.inputs["Euler"]); lk(e2r.outputs["Rotation"], iop.inputs["Rotation"]); lk(named("scl"), iop.inputs["Scale"]); lk(iop.outputs["Instances"], go.inputs["Geometry"])
    for i, nd in enumerate((gi, oi, e2r, iop, go)): nd.location = (i * 220, 0)
    _SCATTER = ng; return ng


def euler_of(M):
    """XYZ euler angles and scales of an (n, 4, 4) stack of matrices."""
    A = M[:, :3, :3]; s = np.linalg.norm(A, axis=1); R = A / s[:, None, :]
    y = np.arcsin(np.clip(-R[:, 2, 0], -1, 1))
    return np.stack([np.arctan2(R[:, 2, 1], R[:, 2, 2]), y, np.arctan2(R[:, 1, 0], R[:, 0, 0])], 1), s


def scatter(name, template, mats, coll):
    """One object that instances `template` at every matrix (no mesh data is copied)."""
    M = np.asarray(mats, float).reshape(-1, 4, 4); rot, scl = euler_of(M); n = len(M)
    me = bpy.data.meshes.new(name); me.vertices.add(n); me.vertices.foreach_set("co", M[:, :3, 3].astype(np.float32).ravel())
    me.attributes.new("rot", "FLOAT_VECTOR", "POINT").data.foreach_set("vector", rot.astype(np.float32).ravel())
    me.attributes.new("scl", "FLOAT_VECTOR", "POINT").data.foreach_set("vector", scl.astype(np.float32).ravel())
    ob = bpy.data.objects.new(name, me); coll.objects.link(ob)
    md = ob.modifiers.new("Scatter", "NODES"); g = _scatter_group(); md.node_group = g
    sid = [i.identifier for i in g.interface.items_tree if i.name == "Object" and i.in_out == "INPUT"][0]; getattr(md.properties.inputs, sid).value = template   # Blender 5.2 modifier inputs
    return ob


def place(name, data, M, coll):
    """Linked copy of a mesh or a collection instance at a matrix."""
    from mathutils import Matrix
    if isinstance(data, bpy.types.Collection):
        ob = bpy.data.objects.new(name, None); ob.instance_type = "COLLECTION"; ob.instance_collection = data; ob.empty_display_size = 0.2
    else: ob = bpy.data.objects.new(name, data)
    ob.matrix_world = Matrix(np.asarray(M).tolist()); coll.objects.link(ob); return ob
