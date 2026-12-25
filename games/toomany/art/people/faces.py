"""Heads: the face shape, its own texture layout (the face gets most of the pixels) and the painting of skin and opera make-up."""
import numpy as np

from human import Human, both, macro, target
from paint import bleed, cells, fbm, hexc, noise, over, raster, relief, step

CANON = macro("male", "asian", 0.2, height=0.25)                                   # every place on a face is named by where it lies on this one


def spread(t, k=1.7): return t * (1 + k) / (1 + k * np.abs(t))


def layout(vt, P):
    """The head's part of the base mesh's texture, turned upright and swollen towards the nose, over the top nine tenths; the neck is a strip along the bottom and the ears sit in the corners."""
    x, y = vt[:, 0], vt[:, 1]; u = spread((y - .484) / .338); d = x - .868; v = spread(np.where(d < 0, d / .230, d / .128)); out = np.stack([.5 - .5 * u, .55 - .45 * v], 1)
    ear = x < .2; l = x < .08; throat = ~ear & (x < .63)
    e = np.stack([(x - np.where(l, .044, .119)) / .066, (y - .592) / .088], 1) * .042; out[ear] = (np.where(l[:, None], [.05, .048], [.95, .048]) + e)[ear]
    out[throat] = np.stack([.5 + P[:, 0] * 2.6, .046 + (P[:, 2] + .15) * .62], 1)[throat]; return out, ear, throat


class Head:
    def __init__(self, shape, neck=1.475):
        self.c = Human(CANON); self.h = h = Human(shape); c = self.c; keep = []; low = neck
        for i in h.faces("body"):
            q = c.f[i]; t = np.array([c.vt[k] for k in c.ft[i]]); z = c.v[q]
            if t[:, 0].min() > .75 and t[:, 1].max() < .14: continue                # the inside of the mouth
            if (t[:, 0] > .63).all() and z[:, 2].min() > low - .02 or (t[:, 0] < .16).all() and (t[:, 1] > .54).all() and (t[:, 1] < .64).all(): keep.append(i)
            elif t[:, 0].max() < .56 and t[:, 0].min() > .2 and t[:, 1].min() > .75 and np.abs(q := z)[:, 0].max() < .11 and z[:, 2].min() > low: keep.append(i)
        pair = {}; self.quads = []
        for i in keep: self.quads.append([pair.setdefault((a, b), len(pair)) for a, b in zip(h.f[i], h.ft[i])])
        k = np.array(list(pair)); self.of = k[:, 0]; self.tris = np.array([t for q in self.quads for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3])) if len(q) == 4] + [q for q in self.quads if len(q) == 3])
        self.v = h.v[self.of]; self.P = c.v[self.of] - [0, 0, c.head("eye.L")[2]]; self.eye = h.head("eye.L"); self.uv, e, t = layout(h.vt[k[:, 1]], self.P); self.ear = e.astype(float)

    def mask(self, *names):                                                        # where a face control pulls, 0..1: a soft selection of lips, nose, brows
        m = np.zeros(len(self.c.v))
        for n in names: i, d = target(n); l = np.linalg.norm(d, axis=1); m[i] = np.maximum(m[i], l / l.max())
        return m[self.of]

    def line(self, group, top):                                                    # the edge of the eyelids, from the strips the base mesh keeps for eyelashes
        v = self.c.v[self.c.verts(group)] - [0, 0, self.c.head("eye.L")[2]]; return v


def near(P, pts):                                                                  # distance of every pixel to a cloud of points, in blocks
    from scipy.spatial import cKDTree
    return cKDTree(pts).query(P.reshape(-1, 3))[0].reshape(P.shape[:-1]).astype(np.float32)


def stroke(x, z, path, w0, w1):                                                    # a brush stroke along a path: 1 inside, soft at its rim. path: [(x, z)], width from w0 to w1
    p = np.asarray(path, float); n = 60; s = np.linspace(0, 1, len(p)); t = np.linspace(0, 1, n); deg = min(3, len(p) - 1); q = np.stack([np.polyval(np.polyfit(s, p[:, k], deg), t) for k in (0, 1)], 1); out = np.full(x.shape, 9.0, np.float32)
    w = w0 + (w1 - w0) * t
    for i in range(n): out = np.minimum(out, np.hypot(x - q[i, 0], z - q[i, 1]) / w[i])
    return 1 - step(.72, 1.12, out)


def skin(head, n=1024, tone="#c79a7c", age=0.2, seed=1, beard=0.0, pale=0.0):
    """Living (or no longer living) skin: linear colour, roughness, height in metres and the places"""
    up = head.mask("mouth/mouth-upperlip-volume-incr"); lo = head.mask("mouth/mouth-lowerlip-volume-incr"); nose = head.mask("nose/nose-volume-incr"); cheek = head.mask("cheek/l-cheek-volume-incr", "cheek/r-cheek-volume-incr")
    m, P, S, lips, nose, cheek, ear = raster(head.uv, head.tris, n, head.P, head.v, np.stack([up, lo], 1), nose, cheek, head.ear); x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x)
    lash = np.concatenate([head.line("helper-l-eyelashes-1", 0), head.line("helper-l-eyelashes-2", 0)]); lash = np.concatenate([lash, lash * [-1, 1, 1]]); lid = near(P, lash)
    lip = step(.30, .52, np.maximum(lips[..., 0], lips[..., 1])) * step(.040, .030, ax) * (np.abs(z + .0785) < .016); front = step(-.02, -.08, y)
    big = fbm(P, .028, seed); mid = fbm(P, .007, seed + 3); fine = fbm(P, .0018, seed + 5, 3)
    c = np.ones(P.shape, np.float32) * hexc(tone); c = c * (1 + (big - .5)[..., None] * [.30, .36, .40]) * (1 + (mid - .5)[..., None] * [.16, .24, .24]) * (1 + (fine - .5)[..., None] * .16)
    blood = np.clip(.75 * nose * front + .55 * cheek * front + .5 * step(.013, .004, lid) + .8 * ear, 0, 1) * (.6 + .8 * mid); c = c * (1 - blood[..., None] * np.array([.05, .24, .24]) * (1 - pale))
    veins = np.exp(-(np.abs(fbm(P, .016, seed + 9, 3) - .5) / .010) ** 2) * step(.55, .75, big) ; c = c * (1 - veins[..., None] * np.array([.10, .05, .02]) * (.5 + pale))
    c = over(c, hexc("#9a5a50"), lip * .8 * (1 - .55 * pale)); c = c * (1 - .35 * (step(.0045, .0015, lid) * (1 - lip)))[..., None]
    jaw = step(.02, -.05, z + .07) * step(-.115, -.095, z) * front * step(.35, .1, lip) * (1 - lip); c = c * (1 - beard * .30 * jaw[..., None] * np.array([1, .85, .7]) * (.6 + .8 * fbm(P, .0016, seed + 11, 2))[..., None])
    p1, p2 = cells(P, .00125, seed); pore = step(.42, .12, p1) * front * (1 - lip) * (.35 + .65 * np.clip(nose + cheek + step(.02, .05, z) * .6, 0, 1))
    folds = np.abs(fbm(P * [1, 1, 1], (.0055, .0055, .0016), seed + 21, 3) - .5); cross = np.abs(fbm(P, (.0016, .0016, .0040), seed + 22, 3) - .5); hatch = step(.05, .0, folds) + .6 * step(.05, 0, cross)
    brow = step(.022, .045, z) * step(.055, .03, ax) * front; lines = step(.075, .0, np.abs(((z - .03 + .0022 * np.sin(x * 60) + .003 * (big - .5)) / .0105) % 1 - .5)) * brow
    crow = step(.045, .055, ax) * step(.075, .06, ax) * step(.022, .0, np.abs(z)); rays = step(.16, .0, np.abs((np.arctan2(z + .002, ax - .043) * 5.5 + (mid - .5)) % 1 - .5)) * crow
    groove = np.sin((x + .0012 * (mid - .5) * 4) * 2 * np.pi / .0019) * lip
    h = -4.5e-5 * pore - 2.2e-5 * hatch * (1 - lip) - (1.2e-4 * lines + 1.6e-4 * rays) * np.clip(age * 1.3 - .1, 0, 1) + 6e-5 * groove + 1.1e-4 * (fbm(P, .004, seed + 31, 3) - .5)
    r = .50 - .10 * nose * front + .07 * (mid - .5) - .10 * lip + .10 * (1 - front) + .1 * age * .3; c = c * (1 - .22 * pore)[..., None]
    if pale: g = c.mean(-1, keepdims=True); c = c * (1 - .55 * pale) + (g * np.array([1.0, .97, .90])) * .55 * pale
    return dict(m=m, P=P, S=S, x=x, y=y, z=z, ax=ax, c=c, r=r, h=h, lip=lip, lid=lid, front=front, big=big, mid=mid, fine=fine, nose=nose, cheek=cheek, ear=ear, folds=folds, seed=seed, hatch=hatch)


CROWN = np.array([0, .012, .122])                                                  # where the hair is gathered


def scalp(P, rag=0.0, soft=.004):                                                             # 1 where hair grows: over the forehead, in front of and behind the ears, down to the nape
    y = P[..., 1]; line = np.interp(y, [-.150, -.125, -.105, -.080, -.055, -.040, -.015, .02, .06], [.076, .068, .050, .040, -.018, -.028, -.040, -.085, -.100]); return step(-.003, soft, P[..., 2] - line + rag)


def hair(s, col="#0d0a0a", grey=0.0):
    """Hair combed back to a knot on the crown."""
    P, seed = s["P"], s["seed"]; d = P - CROWN; a = np.arctan2(d[..., 0], -d[..., 1]); r = np.linalg.norm(d, axis=-1); q = np.stack([a * .10, r * .06, r * 0], -1).astype(np.float32); fine = fbm(q, (.0011, .02, 1), seed + 61, 3); lock = fbm(q, (.006, .02, 1), seed + 62, 2)
    k = scalp(P, (fine - .5) * .016 + (lock - .5) * .008); thin = step(.30, .55, fine + .5 * k); k = k * np.clip(thin + step(.0, .012, P[..., 2] - .08), 0, 1); c = hexc(col) * (1 - grey) + hexc("#a8a39a") * grey
    s["c"] = over(s["c"], c * (.45 + 1.1 * fine)[..., None], k); s["r"] = s["r"] * (1 - k) + (.42 + .16 * lock) * k; s["h"] = s["h"] * (1 - k) + k * (5e-4 * (fine - .5) + 9e-4 * (lock - .5)); s["hair"] = k; return s


def headdress(s, side):
    """Half dressed: the black band that pulls the brows up goes all the way round, the flat strip of hair pasted along the cheek is on the finished side only."""
    P, z = s["P"], s["z"]; x = s["x"] * side; d = P - CROWN; q = np.stack([z * .35 + x * .1, z * .02, x * 0], -1).astype(np.float32); fine = fbm(q * 1.0, (.0009, .02, 1), s["seed"] + 81, 3); w = (fbm(P, .006, 82, 2) - .5) * .002
    edge = np.interp(z, [-.092, -.075, -.045, 0, .030, .050, .062], [.075, .064, .0595, .0615, .0600, .050, .022]); strip = step(-.0012, .0012, x - edge + w) * step(-.088, -.082, z) * step(.02, .0, P[..., 1]) * (x > 0); s["c"] = over(s["c"], hexc("#070606") * (.4 + 1.3 * fine)[..., None], strip); s["r"] = s["r"] * (1 - strip) + .26 * strip; s["h"] = s["h"] * (1 - strip) + strip * (2e-4 * fine + 9e-4)
    lo = .0565 + .020 * np.clip((s["ax"] - .02) / .05, 0, 1) * 0 - .012 * np.clip((s["ax"] - .045) / .04, 0, 1); band = step(-.0010, .0010, z - lo + w * .6) * step(.0012, -.0012, z - lo - .030 + w); weave = fbm(np.stack([z * 1.0, d[..., 0] * .05, d[..., 1] * .05], -1).astype(np.float32), (.0014, .01, .01), 83, 2)
    s["c"] = over(s["c"], hexc("#15100f") * (.6 + .8 * weave)[..., None], band); s["r"] = s["r"] * (1 - band) + .70 * band; s["h"] = s["h"] * (1 - band) + band * (1.4e-3 + 5e-4 * weave); return s


def finish(s, scale=1.0):
    n = relief(s["h"] * scale, s["S"], s["m"]); return bleed(np.clip(s["c"], 0, 1), s["m"]), bleed(np.clip(s["r"], .12, 1), s["m"]), bleed(n * .5 + .5, s["m"])


def white(s, k=1.0, col="#e9e2d6", edge=-.098):
    """The white ground of opera make-up, put on by hand: thin over the bones, thick in the folds, ending raggedly below the jaw and at the ears."""
    P, x, z, ax = s["P"], s["x"], s["z"], s["ax"]; rag = (fbm(P, .012, 41) - .5) * .020 + (fbm(P, .003, 42, 2) - .5) * .006
    face = step(.008, -.004, ax - .068 + rag * .8 + .10 * np.clip(-z - .055, 0, 1)) * step(edge - .006, edge + .008, z + rag + .25 * np.clip(ax - .03, 0, 1) * 0) * step(.02, -.03, s["y"] + .02) * (1 - s["ear"])
    smear = fbm(P, (.030, .02, .0022), 43, 3); thin = .97 - .20 * step(.56, .74, smear) - .22 * step(.62, .80, s["big"]); d1, d2 = cells(P + (s["mid"][..., None] - .5) * .004, .0062, 44); crack = step(.055, .0, d2 - d1)
    moves = np.clip(np.exp(-((ax - .036 - .30 * (-.045 - z)) / .006) ** 2) * step(-.03, -.045, z) * step(-.085, -.07, z) + np.exp(-((z + .012) / .008) ** 2) * step(.05, .058, ax) + .30 * step(.030, .05, z), 0, 1)      # where a face creases: beside the mouth, at the eyes, on the forehead
    crack = crack * moves; a = face * thin * (1 - .8 * crack) * k
    s["c"] = over(s["c"], hexc(col) * 1.0, a) * (1 + .10 * (smear - .5) * a)[..., None] * (1 - .22 * step(.0, .5, a) * np.clip(s["hatch"], 0, 1) * .35)[..., None]; s["r"] = s["r"] * (1 - a) + (.62 + .10 * (s["mid"] - .5)) * a
    s["h"] = s["h"] * (1 - .55 * a) + a * (7e-5 * (smear - .5) + 5e-5) - 1.6e-4 * crack * face; s["ground"] = a; return s


def painted(s, side, stop=0.0):
    """The finished side of a 旦 (dan) face: rouge from brow to cheek, a long black eye, a lifted brow, small red lips. side: 1 its left, -1 its right. The colour stops at the middle line, not quite straight."""
    P, z, lid = s["P"], s["z"], s["lid"]; x = s["x"] * side; f = s["front"] * (1 - s["ear"]); half = step(-.0012, .0016, x - stop + (fbm(P, .008, 51, 3) - .5) * .008)
    ex, ez = x - .036, z + .001; red = 1.15 * np.exp(-((ex - .004) / .023) ** 2 - ((ez - .004) / np.where(ez > 0, .022, .040)) ** 2); red = np.maximum(red, .95 * np.exp(-((x - .013) / .008) ** 2 - ((z - .008) / .016) ** 2)); patch = .86 + .28 * fbm(P, .0016, 52, 2)
    k = np.clip(red * 1.0, 0, 1) * half * f * patch; s["c"] = over(s["c"], hexc("#c8374a"), k * .86); s["c"] = over(s["c"], hexc("#a81f33"), np.clip(red - .72, 0, 1) * 2.2 * half * f * patch)
    lx, lz = s["x"] * side, z; eye = stroke(lx, lz, [(.0165, -.0065), (.024, .0012), (.034, .0036), (.044, .0026), (.055, .0072), (.067, .0165)], .0021, .0016); low = stroke(lx, lz, [(.022, -.0068), (.032, -.0088), (.043, -.0058), (.054, .0020), (.065, .0140)], .0010, .0014)
    ink = np.maximum(np.maximum(eye, low), step(.0026, .0012, lid) * (lx > 0)); brow = stroke(lx, lz, [(.013, .0165), (.026, .0275), (.045, .0350), (.062, .0420), (.073, .0510)], .0030, .0012); ink = np.maximum(ink, brow) * f * (.90 + .1 * s["fine"])
    s["c"] = over(s["c"], hexc("#120d0e"), ink * half); s["r"] = s["r"] * (1 - ink * half) + .42 * ink * half; lx2 = np.abs(s["x"]); lipz = z + .0782
    mouth = (lipz < .0098 - .30 * lx2 - .0024 * np.exp(-(lx2 / .0024) ** 2)) & (lipz > -.0118 + .011 * (lx2 / .0165) ** 2) & (lx2 < .0170); from scipy.ndimage import gaussian_filter
    mouth = gaussian_filter(mouth.astype(np.float32), 1.6) * half * f; s["c"] = over(s["c"], hexc("#9c1420"), mouth * .95); s["r"] = s["r"] * (1 - mouth) + .34 * mouth; s["h"] = s["h"] + 3e-5 * mouth; return s


def paper_doll(s):
    """The dead of the front row are painted like the paper servants burnt at a funeral: a round red spot on each cheek and a very small mouth."""
    P, z, ax = s["P"], s["z"], s["ax"]; f = s["front"] * (1 - s["ear"]); wear = .55 + .9 * (fbm(P, .006, 71, 3) - .25); spot = step(.0165, .0125, np.hypot(ax - .040, z + .043) + (fbm(P, .004, 72, 2) - .5) * .004) * f * np.clip(wear, 0, 1); s["c"] = over(s["c"], hexc("#a8323a"), spot * .72)
    lipz = z + .0782; mouth = step(1.15, .85, np.hypot(s["x"] / .0105, lipz / .0095)) * f * np.clip(wear + .2, 0, 1); s["c"] = over(s["c"], hexc("#8c1a22"), mouth * .85); s["c"] = s["c"] * (1 - .75 * step(.0030, .0010, s["lid"]) * f)[..., None]
    brow = stroke(ax, z, [(.014, .0205), (.030, .0250), (.050, .0225)], .0022, .0010) * f; s["c"] = over(s["c"], hexc("#1a1414"), brow * .85); return s


def eyeball(gaze=(0, 0), iris="#2a1710", n=256, dull=0.0, seed=5):
    """Texture of an eye seen from the front (the disc fills the square), and its roughness."""
    Y, X = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1; Y = -Y; q = np.stack([X * .012, Y * .012, X * 0], -1).astype(np.float32); r = np.hypot(X, Y); a = np.arctan2(Y, X); k = .47
    white = hexc("#d9cfc4") * (1 - .30 * step(.55, 1.0, r))[..., None] * (1 + .10 * (fbm(q, .004, seed) - .5))[..., None]; v = np.exp(-(np.abs(fbm(q + np.stack([a * .002, r * .001, r * 0], -1).astype(np.float32), (.0022, .0022, .01), seed + 1, 3) - .5) / .02) ** 2) * step(.45, .9, r); white = over(white, hexc("#a33a30"), v * .5)
    fib = .75 + .5 * noise(np.stack([a * 6, r * 1.2, r * 0], -1).astype(np.float32), .16, seed + 2); ir = hexc(iris)[None, None] * (fib * (.55 + 1.5 * np.exp(-((r - .27) / .10) ** 2)))[..., None]; ir = ir * (1 - .75 * step(.38, .47, r))[..., None]; c = over(white, ir * 0 + 1, 0); c = c * step(k - .02, k + .03, r)[..., None] + ir * (1 - step(k - .02, k + .03, r))[..., None]
    c = c * step(.17, .20, r)[..., None] + .002; 
    if dull: c = over(c, hexc("#a9aaa2"), dull * step(.60, .30, r) * .75)
    return c
