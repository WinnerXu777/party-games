"""Skin as it is: blood and pigment under a rough, oily surface with pores, a net of fine lines, creases, hairs and marks. Every pattern is laid out on the average face of the scans (metres from between the eyes), then worn by whichever head."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial import cKDTree

from fast import Place
from paint import bleed, hexc, over, relief, step
from scan import triangles


class Sheet:
    """A flat drawing in front of the face, x to its left and z up, to be laid on the skin."""
    def __init__(s, x0, x1, z0, z1, mm=.05, grey=0): s.b = (x0, x1, z0, z1); s.k = 1000 / mm; s.im = Image.new("L", (int((x1 - x0) * s.k), int((z1 - z0) * s.k)), grey); s.d = ImageDraw.Draw(s.im)
    def at(s, p): return [((x - s.b[0]) * s.k, (s.b[3] - z) * s.k) for x, z in p]
    def line(s, p, w0, w1, v=255):                                                 # tapering from w0 to w1 metres wide
        q = s.at(p); n = len(q) - 1
        for i in range(n):
            w = (w0 + (w1 - w0) * i / max(n - 1, 1)) * s.k; s.d.line([q[i], q[i + 1]], fill=int(v), width=max(1, int(round(w))))
            if w > 3: r = w / 2; x, y = q[i]; s.d.ellipse([x - r, y - r, x + r, y + r], fill=int(v))
    def dot(s, x, z, r, v=255): (a, b), = s.at([(x, z)]); r *= s.k; s.d.ellipse([a - r, b - r, a + r, b + r], fill=int(v))
    def array(s, blur=0): return np.asarray(s.im.filter(ImageFilter.GaussianBlur(blur * s.k)) if blur else s.im, np.float32) / 255
    def on(s, X, Z, blur=0): return map_coordinates(s.array(blur), [(s.b[3] - Z) * s.k - .5, (X - s.b[0]) * s.k - .5], order=1, mode="constant")


def curve(p, n=24):                                                               # a smooth line through a few points
    p = np.asarray(p, float); t = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]); return PchipInterpolator(t, p)(np.linspace(0, t[-1], n))


def edges(q):                                                                      # the open rims of a mesh, one list of vertices for each
    e = {}
    for f in q:
        a = [int(i) for i in f if i >= 0]
        for i, j in zip(a, a[1:] + a[:1]): k = (min(i, j), max(i, j)); e[k] = e.get(k, 0) + 1
    near = {}; [(near.setdefault(i, []).append(j), near.setdefault(j, []).append(i)) for (i, j), c in e.items() if c == 1]; out = []; seen = set()
    for i in near:
        todo, ring = [i], []
        while todo:
            j = todo.pop()
            if j not in seen: seen.add(j); ring.append(j); todo += near[j]
        if ring: out.append(ring)
    return out


class Skin:
    def __init__(s, scan, mats=("M_Face",), offset=(0, 0), n=2048, seed=1):
        v, P, uv, q, idx = scan.part(*mats, offset=offset); s.scan, s.n, s.seed, s.uv, s.quads, s.verts, s.idx = scan, n, seed, uv, q, v, idx; s.tris = triangles(q); s.pl = Place(uv, s.tris, n, P, v); s.m = s.pl.m; s.P, s.S = s.pl.at; s.x, s.y, s.z = (s.P[..., i] for i in range(3)); s.ax = np.abs(s.x)
        rims = edges(scan.quads("M_Face")[0]); C = scan.P; mid = lambda r: C[r].mean(0); s.rim = {}
        for r in rims:
            c = mid(r)
            if len(r) < 60: s.rim["L" if c[0] > 0 else "R"] = C[r]
            elif len(r) < 100: s.rim["mouth"] = C[r]
        s.lid = s.far(np.concatenate([s.rim["L"], s.rim["R"]])); s.gap = s.far(s.rim["mouth"]); s.front = step(.012, -.004, s.y); M = scan.marks
        top = PchipInterpolator(*M[48:55][:, [0, 2]].T); low = PchipInterpolator(*M[[48, 59, 58, 57, 56, 55, 54]][:, [0, 2]].T); xx = np.clip(s.x, -.0253, .0253); s.liptop, s.liplow = top(xx), low(xx)
        s.lipz = np.minimum(s.liptop - s.z, s.z - s.liplow); s.lip = step(-.0006, .0010, s.lipz + (s.fbm(.0016, 9, 3) - .5) * .0010) * step(.0256, .0235, s.ax) * step(0, -.01, s.y); s.big, s.mid, s.fine = s.fbm(.030, 1), s.fbm(.0075, 2), s.fbm(.0016, 3, 3)

    def far(s, pts):                                                               # distance to a ring of points, filled in between
        from scipy.spatial import cKDTree
        t = cKDTree(pts); d, j = t.query(pts, k=3); p = np.concatenate([pts * (1 - k) + pts[j[:, i]] * k for i in (1, 2) for k in np.linspace(0, .5, 6)]); return cKDTree(p).query(s.P.reshape(-1, 3), workers=-1)[0].reshape(s.m.shape).astype(np.float32)
    def fbm(s, size, seed=0, n=4, P=None): return s.pl.fbm(size, s.seed * 101 + seed, n, P)
    def cells(s, size, seed=0, P=None): return s.pl.cells(size, s.seed * 101 + seed, P)
    def blob(s, x, z, rx, rz=None): return np.exp(-((s.ax - x) / rx) ** 2 - ((s.z - z) / (rz or rx)) ** 2)

    def living(s, tone="#d0a285", age=.35, beard=.5, brows=1.0, blood=1.0, tan=0.0):
        x, y, z, ax, f, lip, big, mid, fine = s.x, s.y, s.z, s.ax, s.front, s.lip, s.big, s.mid, s.fine; dry = 1 - lip; rng = np.random.default_rng(s.seed); s.age = age
        nose = s.blob(0, -.036, .016, .020) * step(-.018, -.030, y); wing = s.blob(.0135, -.041, .006, .009) * step(-.012, -.022, y); cheek = s.blob(.040, -.034, .019, .020) * step(.012, -.002, y); ear = step(.0705, .0775, ax) * step(.012, .030, y)
        lidz = step(.0125, .0015, s.lid) * dry; bag = s.blob(.031, -.0165, .015, .0075) * step(.010, -.002, y); socket = np.maximum(s.blob(.016, .002, .008, .011), .8 * s.blob(.034, .010, .016, .006)); chin = s.blob(0, -.098, .016, .012)
        s.nose, s.cheek, s.bag, s.wing, s.ear = nose, cheek, bag, wing, ear
        # blood: nose, cheeks, ears, lids, and the red mottling under all skin
        mott = s.fbm(.0042, 21, 3); hem = .16 + blood * (.42 * nose + .55 * wing + .34 * cheek + .62 * ear + .34 * lidz + .16 * chin + .20 * bag) * (.55 + .9 * mid) + .34 * (mott - .5) + .22 * (big - .5) + .10 * (fine - .5)
        spots = s.cells(.021, 22); hem += .55 * step(.10, .03, spots[0]) * (spots[2] > .72) * f                             # a few healing spots
        net = np.exp(-(np.abs(s.fbm(.0055, 23, 3) - .5) / .010) ** 2) * (wing + .5 * nose + .35 * cheek); hem += .30 * net
        # pigment: sun on the forehead and the cheekbones, brown round the eyes, freckles, moles
        mel = .10 + .22 * (big - .5) + .16 * (mid - .5) + .13 * (fine - .5) + (.14 + tan) * step(.02, .055, z) * f + .34 * socket * f + .26 * lidz + .24 * bag * (.6 + .8 * age) + .10 * s.blob(0, -.055, .022, .006) + .20 * step(-.110, -.135, z) + .22 * step(.0022, .0004, np.abs(s.lipz)) * f * step(.0256, .0235, ax)
        fr = s.cells(.0062, 24); mel += .30 * step(.26, .06, fr[0]) * (fr[2] > .62) * step(.35, .6, big + .5 * cheek) * f * (.4 + age); old = s.cells(.017, 25); mel += .55 * age * step(.24, .12, old[0] + .25 * (mid - .5)) * (old[2] > .66)
        for i in range(5): a, b = rng.uniform(-.055, .055), rng.uniform(-.10, .06); r = rng.uniform(.0006, .0012); mel += 1.4 * step(r * 1.35, r * .75, np.hypot(x - a, z - b)) * f * (np.hypot(a, b + .07) > .03)
        c = hexc(tone) * 1.13 * np.exp(-np.clip(mel, 0, 9)[..., None] * np.array([.42, .72, 1.05]) - np.clip(hem, 0, 9)[..., None] * np.array([.05, .62, .52]))
        lipc = hexc("#a8625a") * (.80 + .45 * s.fbm((.0011, .004, .004), 26, 3))[..., None] * (1 - .35 * step(.0045, .0, s.gap))[..., None]; c = over(c, lipc, lip * .82); c *= (1 - .55 * step(.0016, .0002, s.gap) * lip)[..., None]
        c *= (1 - .40 * step(.0016, .0004, s.lid))[..., None]                                                              # the wet pink rim, darker where the lashes grow
        # relief, in metres
        k = 1 - .75 * lidz; p = s.cells(.00118, 31); big_p = s.cells(.00172, 32); oily = np.clip(nose + .9 * wing + .75 * cheek * step(.052, .03, ax) + .35 * step(.03, .05, z) * f + .4 * chin, 0, 1)
        pore = step(.34, .08, p[0]) * (.35 + .65 * p[2]) * (.35 + .65 * oily) * f * dry * k; hole = step(.24, .06, big_p[0]) * (big_p[2] > .45) * oily * f * dry * k; q = s.P + (s.fbm(.004, 33, 2)[..., None] - .5) * .003; g = s.cells((.00085, .00085, .00060), 34, q); net = step(.16, .0, g[1] - g[0]); g2 = s.cells((.0021, .0021, .0014), 35, q); net2 = step(.10, .0, g2[1] - g2[0])
        h = -5.5e-5 * pore - 1.0e-4 * hole - 1.6e-5 * net * dry - 2.4e-5 * net2 * dry * (1 - .6 * oily) + 1.1e-4 * (s.fbm(.0042, 36, 3) - .5) * dry + 2.6e-5 * (s.fbm(.0007, 37, 2) - .5)
        cr, hair = s.creases(rng, age); h += -2.6e-4 * cr; hem_line = cr
        ver = s.fbm((.00105, .02, .006), 38, 3); ver2 = np.abs(s.fbm((.0021, .02, .012), 39, 2) - .5); h += lip * (2.0e-4 * (ver - .5) - 1.3e-4 * step(.05, .0, ver2)); peel = s.cells((.0024, .004, .0017), 40); h += lip * 4e-5 * step(.0, .5, peel[0]) * (peel[2] > .6)
        c *= (1 - .30 * pore - .42 * hole - .16 * np.clip(hem_line, 0, 1) - .05 * net)[..., None]
        r = .47 - .12 * oily + .08 * (mid - .5) + .06 * (fine - .5) + .10 * pore - .06 * lidz - .05 * lip + .10 * (1 - f); r = r - .20 * step(.0014, .0002, s.lid)
        # hairs
        jaw = step(-.052, -.068, z) * step(-.135, -.112, z) * step(.004, .001, -s.lipz * 0 + s.lip * .01) * dry; tash = s.blob(.011, -.0545, .014, .0045) * dry; where = np.clip(jaw * step(.075, .05, ax) * (.35 + .65 * step(.03, .0, y)) * (1 - s.blob(.030, -.072, .010, .010)) + 1.2 * tash, 0, 1); st = s.cells(.00125, 41); hairdot = step(.30, .10, st[0]) * where * (st[2] > .25)
        c *= (1 - beard * (.16 * where * (.6 + .8 * mid)))[..., None] * np.array([.94, .98, 1.0]) ** (beard * where)[..., None]; c = over(c, hexc("#2a201c"), hairdot * .62 * beard); h += beard * 7e-5 * hairdot
        if brows: b = s.brows(rng, brows); c = over(c, hexc("#17110f"), b * .93); h += 1.0e-4 * b; r = r * (1 - b) + .5 * b; s.brow = b
        s.c, s.r, s.h = c, r, h; s.pore = np.clip(pore + hole + .5 * net + .5 * net2, 0, 1); s.crease = cr; return s

    def creases(s, rng, age):
        """Lines that a face folds along: under and beside the eyes, across the forehead, from nose to mouth, round the neck."""
        X, Z = s.x, s.z; a = Sheet(-.075, .075, -.16, .085, .08); wob = lambda n, k: np.cumsum(rng.normal(0, k, n)) * .5; V = lambda t: int(np.clip(t, 0, 1) * 255)
        for m in (-1, 1):
            for i in range(3 + int(6 * age)):                                      # under the eye
                t = rng.uniform(0, 1); z0 = -.0088 - .0105 * t; x0 = .019 + rng.uniform(0, .006); x1 = .044 + rng.uniform(-.008, .006); p = [(m * u, z0 - .0050 * np.sin(np.pi * k) + .0060 * k + w) for u, k, w in zip(np.linspace(x0, x1, 12), np.linspace(0, 1, 12), wob(12, .00012))]; a.line(p, .00025, .0005, V(.25 + .45 * age * rng.uniform(.5, 1)))
            for i in range(2 + int(7 * age)):                                      # crow's feet
                g = np.radians(rng.uniform(-34, 38)); r0, r1 = .0035 + rng.uniform(0, .002), .010 + .014 * rng.uniform(.3, 1); p = [(m * (.0455 + r * np.cos(g) * .95), -.0005 + r * np.sin(g) + w - .10 * r * k) for r, k, w in zip(np.linspace(r0, r1, 10), np.linspace(0, 1, 10), wob(10, .00015))]; a.line(p, .0006, .0002, V((.35 + .6 * rng.uniform(.4, 1)) * min(1, age * 1.6)))
            p = curve([(m * .0165, -.0395), (m * .0225, -.049), (m * .0285, -.060), (m * .0315, -.071)]); a.line(p, .0010, .0004, V(.20 + .55 * age))                                                       # nose to mouth
            p = curve([(m * .0262, -.0725), (m * .0285, -.078), (m * .0292, -.085)]); a.line(p, .0008, .0003, V(.12 + .5 * age))
            for i in range(2): p = curve([(m * (.0042 + .002 * i), .0045), (m * (.0050 + .002 * i), .013), (m * (.0062 + .0025 * i), .021)]); a.line(p, .0007, .0003, V(.55 * age * rng.uniform(.4, 1)))                           # between the brows
        for i in range(5):                                                         # forehead
            z0 = .037 + .0085 * i + rng.uniform(-.001, .001); w = rng.uniform(.028, .046); x = np.linspace(-w, w, 40); p = np.stack([x + rng.uniform(-.004, .004), z0 + .0022 * np.cos(x * 75 + rng.uniform(-1, 1)) + wob(40, .00012)], 1); a.line(p, .0007, .0007, V(age * rng.uniform(.35, .85)))
        for i in range(4): z0 = -.128 - .011 * i; x = np.linspace(-.05, .05, 30); a.line(np.stack([x, z0 - .006 * (1 - (x / .05) ** 2) + wob(30, .0002)], 1), .0008, .0008, V(.3 + .5 * age))
        one = a.on(X, Z, .00022); two = a.on(X, Z, .0008); return (.75 * one + 1.1 * two) * step(.03, .0, s.y), a

    def brows(s, rng, k=1.0, arch=0.0):
        """Each hair is one stroke: upwards at the inner end, lying down along the brow further out."""
        a = Sheet(-.066, .066, .008, .042, .05); line = PchipInterpolator([0, .25, .6, 1], np.array([[.0125, .0195], [.0245, .0238], [.0410, .0268 + arch], [.0580, .0195]]))
        for m in (-1, 1):
            for i in range(int(430 * k)):
                t = rng.beta(1.15, 1.25); x, z = line(t); w = .0036 * (1 - .72 * max(t - .35, 0) / .65) * (.75 + .5 * min(t / .2, 1)); z += rng.normal(0, .42) * w; g = np.radians(np.interp(t, [0, .12, .4, 1], [82, 58, 24, -22]) + rng.normal(0, 9) + (-22 if z > line(t)[1] else 14)); l = rng.uniform(.0042, .0085) * (1 - .35 * t); d = np.linspace(0, 1, 7); bend = -np.radians(26) * d
                p = np.stack([m * (x + np.cumsum(np.cos(g + bend)) * l / 7), z + np.cumsum(np.sin(g + bend)) * l / 7], 1); a.line(p, .00013, .00005, 150 + 105 * rng.random())
        return np.clip(a.on(s.x, s.z, .00003) * 1.05 + .30 * a.on(s.x, s.z, .0011), 0, 1) * s.front

    def opera(s, side=1, wiped=1.0, ground="#ddd3c4"):
        """The make-up of a 旦 (dan) role in greasepaint, put on by hand and then half wiped off with a sleeve: side is the finished half (1 its left)."""
        x, z, ax, f, lip = s.x * side, s.z, s.ax, s.front * (1 - s.ear), s.lip; N = s.fbm; rng = np.random.default_rng(s.seed + 50); c, r, h = s.c, s.r, s.h
        # where the sleeve went: from the brow outwards and down across the other cheek, in streaks that follow the drag
        g = np.radians(-58); dx, dz = -np.cos(g), np.sin(g); al, ac = x * dx + z * dz, -x * dz + z * dx; q = np.stack([al, ac, 0 * al], -1).astype(np.float32); st = .55 * N((.060, .0032, 1), 51, 4, q) + .45 * N((.030, .0011, 1), 52, 3, q)
        half = step(.004, -.010, x + .010 * (N(.020, 53) - .5) + .004 * np.sin(z * 90)) * wiped; rub = half * step(.030, -.004, z - .030) ; gone = np.clip(rub * step(.34, .60, st + .18 * step(-.02, -.05, x) - .10 * step(-.06, -.09, z)) * 1.05, 0, 1)
        # the white ground: fingers left it uneven, it cracks where the face moves, sweat has lifted it at the hairline, it stops short of the jaw
        rag = (N(.014, 54) - .5) * .022 + (N(.003, 55, 3) - .5) * .007; face = step(.006, -.007, ax - .0665 + rag * .7 + .16 * np.clip(-z - .050, 0, 1)) * step(-.108, -.090, z + rag) * step(.0865, .072, z + rag * 1.2) * f; finger = N((.018, .02, .0032), 56, 3); thick = .90 - .16 * step(.52, .72, finger) - .22 * step(.55, .80, s.big) - .16 * s.nose + .05 * s.mid
        ck = s.cells((.0052, .0052, .0036), 57, s.P + (s.mid[..., None] - .5) * .005); fine = s.cells(.0019, 58); moves = np.clip(s.blob(.034, -.058, .010, .022) + s.blob(.046, -.002, .012, .012) + .8 * s.blob(0, -.05, .02, .008) + .7 * s.blob(0, .012, .012, .012) + .5 * step(.03, .045, z) + s.bag * .8, 0, 1)
        crack = np.clip(step(.085, .0, ck[1] - ck[0]) + .5 * step(.09, .0, fine[1] - fine[0]), 0, 1) * moves * f; crease = np.clip(s.crease * 1.5, 0, 1); a = face * thick * (1 - .75 * crack) * (1 - .70 * crease) * (1 - .55 * s.pore * (1 - .5 * s.mid)); a *= 1 - gone * .90; a = np.clip(a, 0, 1)
        W = hexc(ground) * (.93 + .14 * finger[..., None]) * (1 - .10 * s.pore)[..., None]; c = over(c, W, a); r = r * (1 - a) + (.56 + .12 * (s.mid - .5) + .10 * s.fine * .5) * a; h = h + a * (9e-5 * (finger - .5) + 5e-5 + 3e-5 * (s.fine - .5)) - 1.3e-4 * crack * face
        # rouge from the brow over the eyelid down the cheek, rubbed in with a finger
        ex, ez = x - .034, z - .002; red = 1.25 * np.exp(-((ex - .006) / .024) ** 2 - (ez / np.where(ez > 0, .020, .043)) ** 2); red = np.maximum(red, 1.05 * np.exp(-((x - .0145) / .0075) ** 2 - ((z - .010) / .016) ** 2)); k = np.clip(red, 0, 1) * step(-.001, .006, x + .3 * (N(.01, 59) - .5) * .02) * f * (.74 + .5 * N(.0034, 60, 3)) * (1 - .4 * s.pore); c = over(c, hexc("#b3283c"), k * .84); c = over(c, hexc("#861426"), np.clip(red - .78, 0, 1) * 2.0 * (x > 0) * f)
        # black: lids and brows with a brush, then dragged
        a_ = Sheet(-.085, .085, -.10, .075, .06); P = lambda p, w0, w1: a_.line([(side * u, w) for u, w in curve(p, 40)], w0, w1)
        P([(.0175, -.0050), (.024, .0030), (.033, .0050), (.043, .0032), (.054, .0085), (.066, .0185)], .0034, .0014); P([(.021, -.0072), (.032, -.0088), (.043, -.0046), (.054, .0040), (.064, .0155)], .0015, .0016); P([(.0125, .0185), (.025, .0285), (.043, .0360), (.060, .0425), (.071, .0510)], .0046, .0010); ink = a_.on(s.x, z, .00028) * f * (.80 + .3 * s.fine) * (1 - .35 * s.pore)
        c = over(c, hexc("#0c0909"), np.clip(ink * 1.05, 0, 1)); r = r * (1 - ink) + .50 * ink
        wet = s.lid; run = Sheet(-.085, .085, -.13, .03, .06); n0 = int(9 * wiped)
        for i in range(n0): u = -rng.uniform(.020, .044); z0 = -.007; L = rng.uniform(.016, .055) if i < 4 else rng.uniform(.006, .02); p = [(side * (u + w), z0 - L * t) for t, w in zip(np.linspace(0, 1, 26), np.cumsum(rng.normal(0, .00022, 26)))]; run.line(p, rng.uniform(.0007, .0015), .0004, 255 * rng.uniform(.5, 1))
        tears = run.on(s.x, z, .00025) * f * (1 - .5 * gone); smear = rub * step(.44, .72, .6 * N((.045, .0022, 1), 61, 4, q) + .4 * N((.03, .0007, 1), 62, 2, q)); near = np.exp(-((al - .012) / .030) ** 2) * np.exp(-((ac + .010) / .024) ** 2); black = np.clip(tears * .75 + .95 * smear * near + 1.0 * step(.0050, .0005, s.lid) * (x < 0) * wiped * (.6 + .6 * s.mid), 0, 1) * f; c = over(c, hexc("#120d0d"), black * .88); r = r * (1 - black) + .46 * black
        redsm = np.clip(rub * step(.42, .70, .5 * N((.055, .0036, 1), 63, 4, q) + .5 * st) * np.exp(-((ac + .024) / .030) ** 2), 0, 1); c = over(c, hexc("#8c1f2c"), redsm * .55 * (1 - black))
        # a small mouth painted inside the real one, the colour pulled off to one side
        lz = s.lipz; m = step(-.0002, .0010, lz) * step(.0195, .0150, ax + .6 * np.abs(z + .070) * 0); edge = .75 + .4 * N(.0014, 64, 3); drag = rub * step(.45, .7, st) * np.exp(-((z + .074 + .5 * (x + .012)) / .006) ** 2) * step(-.052, -.02, x); m = np.clip(m * edge * (1 - .35 * half * step(.4, .6, st)) + .8 * drag, 0, 1) * f; c = over(c, hexc("#7d0f1a"), m * .92); r = r * (1 - m) + .36 * m
        s.c, s.r, s.h, s.ground = c, r, h, a; return s

    def finish(s, scale=1.0): n = relief(s.h * scale, s.S, s.m); return bleed(np.clip(s.c, 0, 1), s.m), bleed(np.clip(s.r, .08, 1), s.m), bleed(n * .5 + .5, s.m)


def eye(iris="#24140d", n=512, seed=5, dull=0.0, radius=.0060, tired=.5):
    """Front of an eyeball: colour, laid on by (x, z) / 0.0125 from the point the eye looks towards."""
    from fast import _fbm
    Y, X = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1; Y = -Y; r = np.hypot(X, Y) * .0125; a = np.arctan2(Y, X); one = np.ones(n * n, bool); N = lambda q, s, k, o=4: _fbm(np.ascontiguousarray(q.reshape(-1, 3).astype(np.float32)), one, *s, seed + k, o).reshape(n, n); q = np.stack([X * .0125, Y * .0125, 0 * X], -1); ring = np.stack([np.cos(a), np.sin(a), r * 60], -1)
    sc = hexc("#cfc0b2") * (1 - .20 * step(.007, .0125, r))[..., None] * (1 + .16 * (N(q, (.004,) * 3, 0) - .5))[..., None]; sc = over(sc, hexc("#c08a78"), (.18 + .5 * tired) * step(.0075, .0125, r) * (.4 + 1.2 * N(q, (.003,) * 3, 1))); warp = q + (N(q, (.0016,) * 3, 2, 3)[..., None] - .5) * .0016
    v = np.stack([a * .010, r * .22, 0 * r], -1) + warp * .9; vein = np.exp(-(np.abs(N(v, (.0026,) * 3, 3, 3) - .5) / .011) ** 2) * step(.0066, .0100, r) + .8 * np.exp(-(np.abs(N(v, (.0011,) * 3, 4, 2) - .5) / .016) ** 2) * step(.0078, .0115, r); sc = over(sc, hexc("#8e2f28"), np.clip(vein, 0, 1) * (.25 + .5 * tired))
    t = r / radius; fib = N(ring * [14, 14, .5], (1,) * 3, 5, 3); fib2 = N(ring * [34, 34, 1.2], (1,) * 3, 6, 2); I = hexc(iris) * (.35 + 1.1 * fib + .6 * (fib2 - .5) + 1.0 * np.exp(-((t - .46) / .10) ** 2) * (.5 + fib))[..., None]; I *= (1 - .82 * step(.80, 1.0, t))[..., None]; pupil = step(.335, .30, t + .02 * (fib - .5)); I = I * (1 - pupil[..., None]) + .0015
    c = over(sc, I, step(1.06, .95, t)); c *= (1 - .25 * np.exp(-((t - 1.06) / .10) ** 2))[..., None]
    if dull: c = over(c, hexc("#9aa0a0"), dull * step(1.05, .75, t) * (.6 + .5 * N(q, (.002,) * 3, 7)))
    return np.clip(c, 0, 1)


def lashes(n=1024, seed=3, wet=.5):
    """Coverage of the eyelash strips: three layers above and three below the eye, both eyes side by side; roots at the top of each strip. Real lashes cross and stick together in little groups."""
    rng = np.random.default_rng(seed); im = Image.new("L", (n * 2, n * 2), 0); d = ImageDraw.Draw(im); m = n * 2
    for k, (v0, v1) in enumerate([(.848, .988), (.682, .822), (.516, .656), (.346, .486), (.180, .320), (.014, .154)]):
        upper = k < 3
        for half in (0, 1):
            u0 = .012 + .498 * half; groups = 15 if upper else 11
            for g in range(groups):
                c = (g + rng.uniform(.1, .9)) / groups; tip = c + rng.normal(0, .02) + (.05 if half else -.05) * (2 * (c if half else 1 - c) - .6)
                for i in range(rng.integers(2, 5) if upper else rng.integers(1, 3)):
                    a = c + rng.normal(0, .016); b = tip + rng.normal(0, .014 * (1.4 - wet)); out = c if half else 1 - c; L = (rng.uniform(.42, .66) * (.65 + .5 * out) if upper else rng.uniform(.30, .55) * (.7 + .3 * out)); t = np.linspace(0, 1, 14); x = (u0 + .478 * (a + (b - a) * t ** 1.6)) * m; y = (1 - (v1 - (v1 - v0) * L * t)) * m
                    for j in range(13): d.line([(x[j], y[j]), (x[j + 1], y[j + 1])], fill=int(255 * (1 - .25 * t[j])), width=max(1, int(round((4.6 if upper else 3.0) * (1 - t[j]) ** .8 * n / 1024))))
    return np.asarray(im.resize((n, n), Image.LANCZOS), np.float32) / 255
