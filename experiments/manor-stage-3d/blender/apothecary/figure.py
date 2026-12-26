"""针灸铜人, the bronze figure on which needling was taught: cast in one piece, dark with handling, every point a spot of inlaid brass.

The body is a formula (how far a point is from the skin), turned into a mesh by scikit-image and thinned out by Blender. It stands a little smaller than a grown man, arms away from the sides and palms to the front, as such figures do.
"""
import math
import bpy
import numpy as np
from family_house import furniture as F
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from opera_stage.kit import Geo, T, Rz, rbox, tube
from skimage.measure import marching_cubes
from .plan import FIGURE

PI = math.pi
STEP, FACES = 0.0036, 12000                                        # the grid of the formula, and how many triangles stay
BASE = 0.165                                                       # height of the block it stands on
M = T(*FIGURE, 0) @ Rz(-0.16)                                      # it looks along -Y, to the curtain
TURN = math.radians(25)

# ------------------------------------------------------------------ the formula
def oval(P, c, r):
    q = (P - c) / r; k = np.sqrt((q * q).sum(-1)); k2 = np.sqrt((q / r * q / r).sum(-1)); return k * (k - 1) / np.maximum(k2, 1e-6)

def limb(P, a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); d = b - a; h = np.clip(((P - a) @ d) / (d @ d), 0, 1); return np.linalg.norm(P - a - h[..., None] * d, axis=-1) - (ra + (rb - ra) * h)

def melt(a, b, k): h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def carve(a, b, k): return -melt(-a, b, k)

def body(P):
    """How far each point of P is from the skin. One half is worked out and used for both sides."""
    P = P.copy(); P[..., 0] = np.abs(P[..., 0]); o = lambda c, r: oval(P, np.array(c, float), np.array(r, float)); l = lambda *q: limb(P, *q)
    # trunk
    d = o((0, .004, 1.075), (.150, .092, .165)); d = melt(d, o((.066, -.052, 1.125), (.072, .044, .052)), .035); d = melt(d, o((0, -.018, .915), (.126, .096, .130)), .06); d = melt(d, o((0, .004, .800), (.140, .100, .100)), .05)
    d = melt(d, l((0, .014, 1.300), (0, .012, 1.205), .046, .056), .025); d = melt(d, l((.020, .016, 1.240), (.140, .010, 1.176), .036, .042), .035); d = melt(d, o((.158, .006, 1.150), (.054, .054, .058)), .035); d = carve(d, l((.018, -.092, 1.205), (.105, -.080, 1.192), .004, .003), .016)
    d = carve(d, o((0, -.118, .930), (.007, .012, .008)), .006); d = carve(d, l((0, .118, 1.17), (0, .112, .84), .012, .010), .03)      # navel and spine
    # arms
    d = melt(d, l((.176, .006, 1.140), (.203, .012, .905), .042, .033), .022); d = melt(d, o((.186, -.012, 1.04), (.034, .036, .070)), .02); a = l((.203, .012, .905), (.212, -.034, .690), .0345, .0225); a = melt(a, o((.206, .000, .845), (.036, .036, .065)), .02); d = melt(d, a, .018)
    h = o((.2135, -.046, .635), (.032, .0155, .044)); h = melt(h, l((.212, -.036, .690), (.213, -.044, .650), .021, .024), .02)
    for i, (x, e) in enumerate(((.190, .545), (.2055, .530), (.221, .533), (.236, .552))): z = .600; f = l((x * .55 + .2135 * .45, -.047, z), (x, -.056, (z + e) / 2), .0092, .0084); f = np.minimum(f, l((x, -.056, (z + e) / 2), (x, -.074, e), .0084, .0070)); h = melt(h, f, .006)
    f = l((.189, -.052, .652), (.172, -.070, .615), .0115, .0095); f = np.minimum(f, l((.172, -.070, .615), (.170, -.080, .588), .0095, .0080)); d = melt(d, melt(h, f, .010), .010)
    # legs and feet
    g = l((.074, .004, .780), (.083, -.004, .430), .082, .049); g = melt(g, o((.084, -.020, .425), (.040, .036, .048)), .025); g = melt(g, l((.083, .000, .420), (.087, .012, .085), .044, .0285), .025); g = melt(g, o((.086, .030, .310), (.043, .042, .095)), .03); g = carve(g, o((.088, .052, .425), (.028, .018, .035)), .02)
    t = melt(l((.090, .022, .038), (.098, -.092, .016), .036, .022), o((.096, -.075, .018), (.040, .062, .024)), .015); t = melt(t, l((.088, .010, .090), (.094, -.050, .040), .028, .020), .03)
    for i, (x, y, r) in enumerate(((.075, -.146, .0135), (.092, -.146, .0098), (.105, -.139, .0090), (.1165, -.129, .0082), (.127, -.116, .0076))): t = melt(t, l((x * .8 + .098 * .2, -.100, .014), (x, y, r * .9), r * .95, r), .005)
    g = melt(g, np.maximum(t, -P[..., 2]), .014); g = melt(g, l((.058, .014, .098), (.114, .014, .094), .012, .012), .015); d = melt(d, g, .02)
    # short trousers, tied with a sash
    w = l((.078, .002, .790), (.097, -.002, .505), .092, .100); fold = .0045 * np.sin(np.arctan2(P[..., 1], P[..., 0] - .088) * 9 + P[..., 2] * 14) * np.clip((.80 - P[..., 2]) / .2, 0, 1); w = melt(w + fold, o((0, .002, .815), (.150, .112, .085)), .03); w = np.maximum(w, .520 - P[..., 2] + .008 * np.sin(P[..., 0] * 55)); w = np.maximum(w, P[..., 2] - .872); inner = l((.078, .002, .70), (.097, -.002, .45), .072, .086); w = np.maximum(w, -np.maximum(inner, P[..., 2] - .535)); d = np.minimum(d, w)
    s = np.hypot((np.hypot(P[..., 0] / .149, (P[..., 1] - .002) / .113) - 1) * .125, (P[..., 2] - .866) * .62) - .0125; d = melt(d, s, .006)
    for x0, x1, z in ((.004, .026, .700), (.016, .052, .735)): d = melt(d, np.maximum(l((x0, -.116, .866), (x1, -.128, z), .010, .013), np.abs(P[..., 1] + .122 + .004 * np.sin(P[..., 2] * 60)) - .006), .004)
    d = melt(d, o((.004, -.122, .866), (.019, .014, .016)), .006)
    # head
    e = o((0, .010, 1.412), (.079, .094, .092)); e = melt(e, o((0, -.022, 1.350), (.058, .064, .066)), .03); e = melt(e, o((0, -.068, 1.303), (.024, .018, .016)), .022); e = melt(e, o((.040, -.055, 1.352), (.022, .022, .024)), .02)
    e = carve(e, o((.031, -.098, 1.388), (.022, .012, .0125)), .012); e = melt(e, np.minimum(l((.013, -.0835, 1.4075), (.034, -.0790, 1.4110), .0052, .0048), l((.034, -.0790, 1.4110), (.054, -.0660, 1.4045), .0048, .0036)), .012); e = melt(e, o((.031, -.0735, 1.3855), (.0165, .0125, .0100)), .003); e = carve(e, l((.016, -.0880, 1.3815), (.046, -.0775, 1.3820), .0011, .0009), .002)       # brow, the lids of closed eyes, and the line between them
    n = l((0, -.080, 1.400), (0, -.1015, 1.3535), .0065, .0105); n = melt(n, o((.0095, -.0920, 1.3500), (.0070, .0095, .0068)), .005); e = melt(e, n, .010); e = carve(e, o((.0058, -.1000, 1.3435), (.0028, .0050, .0024)), .002)
    e = melt(e, o((0, -.0815, 1.3265), (.0205, .0095, .0050)), .005); e = melt(e, o((0, -.0800, 1.3165), (.0165, .0090, .0052)), .004); e = carve(e, l((0, -.0915, 1.3212), (.0245, -.0780, 1.3235), .0012, .0010), .003)
    r = o((.0810, .012, 1.372), (.0085, .0195, .0330)); r = melt(r, o((.0790, .002, 1.337), (.0070, .0100, .0130)), .008); r = carve(r, o((.0890, .006, 1.374), (.0050, .0105, .0200)), .004); e = melt(e, r, .006); e = melt(e, o((0, .026, 1.508), (.030, .030, .024)), .010); e = melt(e, np.hypot(np.hypot(P[..., 0], P[..., 1] - .024) - .0275, P[..., 2] - 1.494) - .0052, .003)
    return melt(d, e, .016)

def skin():
    """The formula as a mesh of FACES triangles, with its feet on z = 0."""
    lo, hi = np.array((-.265, -.170, -.012)), np.array((.265, .140, 1.552)); n = np.ceil((hi - lo) / STEP).astype(int); half = n[0] // 2 + 1; ax = [(np.arange(k) - (0 if i else (half - 1))) * STEP + (lo[i] if i else 0) for i, k in enumerate((half, n[1], n[2]))]
    D = np.empty((half, n[1], n[2]), np.float32)
    for k in range(0, n[2], 24): Z = ax[2][k:k + 24]; D[:, :, k:k + 24] = body(np.stack(np.meshgrid(ax[0], ax[1], Z, indexing="ij"), -1))
    D = np.concatenate([D, D[-2::-1]], 0); v, f, _, _ = marching_cubes(D, 0.0, spacing=(STEP,) * 3); v = v + [ax[0][0], lo[1], lo[2]]; me = bpy.data.meshes.new("figure"); me.from_pydata(v.tolist(), [], f[:, ::-1].tolist()); ob = bpy.data.objects.new("figure", me); bpy.context.scene.collection.objects.link(ob)
    g = ob.vertex_groups.new(name="thin"); face = (v[:, 2] > 1.28) & (v[:, 1] < 0.02); [g.add(np.flatnonzero(k).tolist(), w, "REPLACE") for k, w in ((~face, 1.0), (face, 0.75))]; m = ob.modifiers.new("thin", "DECIMATE"); m.ratio = FACES / len(f); m.vertex_group = "thin"; m.vertex_group_factor = 0.02;      # the face keeps more than its share
    dg = bpy.context.evaluated_depsgraph_get(); q = ob.evaluated_get(dg).to_mesh(); q.calc_loop_triangles(); v = np.array([p.co[:] for p in q.vertices]); t = np.array([p.vertices[:] for p in q.loop_triangles]); ob.evaluated_get(dg).to_mesh_clear(); bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
    w = v[t]; vol = np.einsum("ij,ij->i", w[:, 0], np.cross(w[:, 1], w[:, 2])).sum(); return v, t if vol > 0 else t[:, ::-1]

# ------------------------------------------------------------------ the points
LINES = [                                                          # (x, z) down the front and the back of the right half, and how many points
    ("f", [(0, 1.445), (0, 1.422)], 2), ("f", [(0, 1.285), (0, .900)], 13), ("f", [(.026, 1.185), (.030, .900)], 9), ("f", [(.074, 1.180), (.080, 1.02), (.056, .93)], 8), ("f", [(.112, 1.165), (.118, 1.06)], 4),
    ("f", [(.186, 1.120), (.203, .910), (.212, .700)], 11), ("f", [(.172, 1.10), (.192, .910), (.202, .705)], 9), ("f", [(.208, .660), (.2055, .560)], 4), ("f", [(.082, .480), (.094, .400), (.098, .120)], 10), ("f", [(.066, .470), (.070, .380), (.076, .110)], 8), ("f", [(.092, .072), (.098, .040)], 2),
    ("f", [(.052, 1.366), (.046, 1.335)], 2), ("b", [(0, 1.44), (0, 1.27)], 4), ("b", [(0, 1.22), (0, .89)], 11), ("b", [(.036, 1.20), (.036, .90)], 10), ("b", [(.072, 1.18), (.070, .92)], 7), ("b", [(.186, 1.10), (.206, .72)], 9), ("b", [(.085, .47), (.087, .13)], 8)]

def points(v, t):
    """Every spot as a small round plate that lies on the skin."""
    tree = BVHTree.FromPolygons(v.tolist(), t.tolist()); out = []
    for side, way, n in LINES:
        way = np.array(way, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(way, axis=0), axis=1))]; k = np.linspace(0, s[-1], n); x, z = (np.interp(k, s, way[:, i]) for i in (0, 1)); y = -1 if side == "f" else 1
        for a, c in zip(x, z):
            for m in ((1, -1) if a > 1e-6 else (1,)):
                p, nr, _, _ = tree.ray_cast(Vector((a * m, y * 0.4, c)), Vector((0, -y, 0)))
                if p is None or abs(nr.y) < 0.25: continue
                nr = np.array(nr) * (1 if nr.y * y > 0 else -1); u = np.cross(nr, (0, 0, 1)); u /= np.linalg.norm(u); w = np.cross(nr, u); e = np.arange(6) * PI / 3; out.append((np.array(p), nr, np.array(p) + nr * 0.0007 + 0.0036 * (np.cos(e)[:, None] * u + np.sin(e)[:, None] * w)))
    return out

def needle(b, id, p, n, L, on):
    """A silver needle with a coiled grip, stuck in at p."""
    n = np.array(n, float); n = n / np.linalg.norm(n); at = lambda k: tuple(p + n * k); b.part(id, name=["silver needle", "银针"], can=["lift"], sound="metal", on=on, reach=1.8); b.add(tube([at(-.003), at(L)], .0011, 5), "silver_bright", M, T(0, 0, BASE)); b.add(tube([at(L * .42), at(L * .47), at(L * .93), at(L)], [.0012, .0025, .0025, .0014], 6), "silver_bright", M, T(0, 0, BASE)); b.part()

def build(b):
    X = M @ T(0, 0, BASE); v, t = skin(); id = "apothecary.bronze_figure"
    [b.add(rbox(w, d, h, .007, 2, "x"), "bluestone", M, T(0, -.018, z + h / 2)) for w, d, h, z in ((.350, .340, .085, 0.0), (.310, .300, .060, .085))]; b.add(rbox(.285, .275, .021, .004, 1, "x"), "bronze_figure", M, T(0, -.018, .1545))
    b.part(id, name=["bronze figure", "针灸铜人"], state="pose", can=["search", "move", "mark", "strike"], sound="metal", ms=2600, poses={"0": F.pose(), "1": F.pose(M, (0, 0, 1), TURN)}, start="0", values={"0": "looking at the curtain", "1": "turned aside"}, reach=1.8); b.add(Geo(v, t=t, pc=v.copy()), "bronze_figure", X, rnd=.5)
    P = points(v, t); b.add(Geo(np.vstack([q[2] for q in P]), g=[list(range(6 * i, 6 * i + 6))[::1 if np.dot(np.cross(q[2][1] - q[2][0], q[2][2] - q[2][1]), q[1]) > 0 else -1] for i, q in enumerate(P)]), "brass_point", X, rnd=.5); b.part()
    tree = BVHTree.FromPolygons(v.tolist(), t.tolist()); hit = lambda x, z: np.array(tree.ray_cast(Vector((x, -.4, z)), Vector((0, 1, 0)))[0])
    for i, (x, z, n, L) in enumerate(((.004, 1.424, (.10, -1, .34), .066), (-.012, 1.240, (-.25, -1, .22), .060), (.212, .640, (.35, -1, .28), .056))): needle(b, f"{id}.needle{i + 1}", hit(x, z), n, L, id)
