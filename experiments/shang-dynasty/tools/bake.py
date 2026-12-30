"""bake.py RAW BIG OUT [names]: makes the surfaces of the Shang city. RAW and BIG hold the CC0 scans named in the README (Poly Haven); everything drawn here is our own."""
import os, sys, cv2, numpy as np
from scipy.ndimage import gaussian_filter as G
RAW, BIG, OUT = sys.argv[1:4]; Z = int(os.environ.get('FINE', 1))      # FINE=2: twice as fine each way, for computers; saved as *_2k
rs = np.random.RandomState(7)
rd = lambda p: cv2.imread(p).astype('f4') / 255
raw = lambda n: rd(f'{RAW}/{n}.jpg')
def save(n, im, q=82): cv2.imwrite(f'{OUT}/{n}{"_2k" if Z > 1 else ""}.webp', np.clip(im * 255 + .5, 0, 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, q])
def noise(n, cells, seed=0, aspect=1):
    """smooth noise that repeats; aspect > 1 stretches it along x"""
    r = np.random.RandomState(seed + cells); cx = max(1, int(cells / aspect)); a = r.rand(cells, cx).astype('f4')
    return cv2.resize(np.pad(a, 3, mode='wrap'), None, fx=n / cx, fy=n / cells, interpolation=cv2.INTER_CUBIC)[3 * n // cells:3 * n // cells + n, 3 * n // cx:3 * n // cx + n]
def fbm(n, c, seed=0, k=4, aspect=1): return sum((noise(n, c * 2 ** i, seed + i, aspect) - .5) * .55 ** i for i in range(k))
def normal(h, s):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s
    v = np.dstack([-dx, dy, np.ones_like(h)]); v /= np.linalg.norm(v, axis=2, keepdims=True); return (v * .5 + .5)[:, :, ::-1]
def addn(a, b):
    p, q = a * 2 - 1, b * 2 - 1; v = np.dstack([p[:, :, 0] * q[:, :, 0], p[:, :, 1] + q[:, :, 1], p[:, :, 2] + q[:, :, 2]]); v /= np.linalg.norm(v, axis=2, keepdims=True); return v * .5 + .5
fit = lambda im, n=1024 * Z: cv2.resize(im, (n, n), interpolation=cv2.INTER_AREA)
def toned(im, bgr, keep=1.0, sat=.5):
    """the scan with its own light and dark, but around another colour"""
    g = im.mean(2, keepdims=True); k = g / g.mean(); tint = im / np.maximum(g, .02); tint = tint / tint.mean((0, 1)); return np.array(bgr, 'f4') * (1 + (k - 1) * keep) * (1 + (tint - 1) * sat)
def flat(im, s=90): g = im.mean(2, keepdims=True); return im * (g.mean() / np.maximum(cv2.GaussianBlur(g, (0, 0), s, borderType=cv2.BORDER_REFLECT)[..., None], .05))
def loopy(im, m):
    """makes the upper and lower edge meet"""
    h = im.shape[0] - m; a = np.linspace(0, 1, m)[:, None, None].astype('f4'); o = im[:h].copy(); o[:m] = im[:m] * a + im[h:h + m] * (1 - a); return o
N = 1024 * Z
# ---- rammed earth: 3 m square, thirty beaten layers of about ten centimetres, each a little different, the joints washed out
def rammed():
    y = np.arange(N)[:, None] / N; bend = fbm(N, 3, 5, 3) * .010 + fbm(N, 16, 9, 3) * .004
    cuts = np.cumsum(rs.uniform(.75, 1.3, 30)); cuts = np.concatenate([[0], cuts / cuts[-1]]); yy = (y + bend) % 1; idx = np.clip(np.searchsorted(cuts, yy) - 1, 0, 29)
    lo, hi = cuts[idx], cuts[idx + 1]; t = (yy - lo) / (hi - lo); joint = np.exp(-((np.minimum(t, 1 - t)) / .10) ** 2)
    deep = np.clip(.5 + fbm(N, 6, 21, 4) * 1.6, 0, 1); proud = rs.uniform(-.5, .5, 30)[idx]; hue = rs.uniform(-1, 1, 30)[idx]
    grit = fbm(N, 64, 31, 3); holes = np.clip((noise(N, 48, 3) - .82) * 6, 0, 1); h = proud * .5 - joint * (.5 + 1.2 * deep) + grit * .5 + fbm(N, 10, 40, 3) * .35 - holes * .6
    soil = fit(flat(raw('excavated_soil_wall_Diffuse_2k'))); base = toned(soil, (.40, .565, .70), .75, .3)
    c = base * (1 + .085 * hue[..., None] + .10 * grit[..., None] - .26 * (joint * deep)[..., None] - .10 * holes[..., None] + .22 * fbm(N, 3, 77, 3)[..., None]); c[:, :, 0] *= 1 - .05 * hue
    save('rammed_col', c); save('rammed_nor', addn(normal(G(h, 1.1 * Z ** .6, mode='wrap'), 3.0 * Z), (fit(raw('excavated_soil_wall_nor_gl_2k')) - np.array((1, .5, .5), 'f4')) * np.array((1, .3, .3), 'f4') + np.array((1, .5, .5), 'f4')), 88)
# ---- thatch
def thatch():
    c, n = [loopy(raw(f'reed_roof_04_{k}_2k')[300:2048 - 40, :], 330) for k in ('Diffuse', 'nor_gl')]
    c = flat(c, 200); save('thatch_col', toned(fit(c), (.30, .44, .56), 1.25, .75)); save('thatch_nor', fit(n), 86)
# ---- trodden earth, and grass with bare spots
def ground():
    a, b = fit(flat(raw('dirt_floor_Diffuse_2k'))), fit(flat(raw('brown_mud_dry_Diffuse_2k'))); m = np.clip(.38 + fbm(N, 4, 3, 5) * 2.2, 0, 1)[..., None]
    save('earth_col', toned(a, (.36, .50, .615), 1.1, .5) * (1 - m) + toned(b, (.29, .415, .525), .85, .5) * m); save('earth_nor', fit(raw('dirt_floor_nor_gl_2k')) * (1 - m) + fit(raw('brown_mud_dry_nor_gl_2k')) * m, 86)
    g = fit(flat(raw('leafy_grass_Diffuse_2k'))); h = fit(flat(raw('grass_ground_Diffuse_2k'))); m = np.clip(.5 + fbm(N, 4, 13, 5) * 2, 0, 1)[..., None]
    save('grass_col', toned(g, (.17, .335, .31), 1.15, .8) * (1 - m) + toned(h, (.19, .36, .36), 1.2, .9) * m); save('grass_nor', fit(raw('leafy_grass_nor_gl_2k')), 82)
def woods():
    k = f'{Z}k'; tall = (512 * Z, 1024 * Z)
    save('plank_col', toned(raw(f'old_planks_02_Diffuse_{k}'), (.30, .40, .49), 1.0, .6)); save('plank_nor', raw(f'old_planks_02_nor_gl_{k}'), 86)
    c, n = raw(f'japanese_cedar_bark_Diffuse_{k}'), raw(f'japanese_cedar_bark_nor_gl_{k}')
    save('log_col', toned(cv2.resize(c, tall, interpolation=cv2.INTER_AREA), (.27, .37, .46), 1.0, .5)); save('log_nor', cv2.resize(n, tall, interpolation=cv2.INTER_AREA), 86)
    if Z == 1: save('bark_col', toned(raw('tree_small_02_branch_diff_1k'), (.34, .42, .47), 1.1, .5)[::2, ::2], 80); save('bark_nor', raw('tree_small_02_branch_nor_gl_1k')[::2, ::2], 84)
    else: save('bark_col', toned(raw('tree_small_02_branch_diff_1k'), (.34, .42, .47), 1.1, .5), 80); save('bark_nor', raw('tree_small_02_branch_nor_gl_1k'), 84)
    p = raw(f'patterned_clay_plaster_Diffuse_{k}'); st = fbm(N, 4, 60, 5)[..., None]; save('lime_col', toned(flat(p, 90 * Z), (.74, .83, .87), .55, .3) * (1 + .22 * np.minimum(st, 0) + .05 * st)); save('lime_nor', raw(f'patterned_clay_plaster_nor_gl_{k}'), 84)
# ---- the beast mask of the bronzes, drawn as heights: thunder spirals below, the mask above them with its own cut lines
def leiwen(w, h, cell):
    im = np.zeros((h, w), 'f4'); s = cell
    for j in range(-1, h // s + 1):
        for i in range(-1, w // s + 1):
            x, y = i * s + (j % 2) * s // 2, j * s; a, b = x + 2, x + s - 3; c, d = y + 2, y + s - 3; g = max(3, s // 9); pts = [(a, d)]
            while b - a > g and d - c > g: pts += [(a, c), (b, c), (b, d), (a + 2 * g, d)]; a += 2 * g; c += 2 * g; b -= 2 * g; d -= 2 * g
            if (i + j) % 2: pts = [(2 * x + s - p, q) for p, q in pts]
            cv2.polylines(im, [np.array(pts, 'i4')], False, 1, g, cv2.LINE_AA)
    return im
def spiral(cx, cy, r, turns, sx=1, a0=0.):
    t = np.linspace(0, 1, 90); a = a0 + t * turns * 2 * np.pi; q = r * (1 - t) ** .85; return np.stack([cx + sx * q * np.cos(a), cy + q * np.sin(a)], 1)
def mask(W=2048, H=1024):
    base, cut = np.zeros((H, W // 2), 'f4'), np.zeros((H, W // 2), 'f4')
    P = lambda p: (np.array(p) * [W / 2, H] * [1, 1]).astype('i4')                     # x: 0 is the middle line, 1 the outer edge
    def body(*p): cv2.fillPoly(base, [P(p)], 1, cv2.LINE_AA)
    def band(p, w): cv2.polylines(base, [P(p)], False, 1, w, cv2.LINE_AA)
    def line(p, w=9): cv2.polylines(cut, [P(p)], False, 1, w, cv2.LINE_AA)
    # horn: a great C that curls in at its end
    a = np.linspace(-2.5, 1.45, 60); band([(.36 + .22 * np.cos(t), .245 + .16 * np.sin(t)) for t in a], 92); band([(.17, .40), (.36, .405), (.40, .40)], 70)
    line([(.36 + .22 * np.cos(t), .245 + .16 * np.sin(t)) for t in a], 10)
    # brow and nose
    body((0, .10), (.075, .10), (.075, .52), (.16, .66), (.15, .80), (.05, .80), (0, .74)); line([(.045, .16), (.045, .55), (.10, .67), (.095, .74), (.05, .72)]); line([(.16, .47), (.22, .435), (.38, .44), (.47, .50)], 12); band([(.14, .485), (.22, .455), (.38, .46), (.48, .52)], 34)
    # jaw: from the nose outwards, hooked, with teeth
    band([(.17, .80), (.30, .775), (.46, .80), (.54, .88), (.47, .945), (.39, .90)], 70); line([(.18, .80), (.30, .775), (.46, .80), (.535, .88), (.47, .94), (.41, .90)], 10); body((.20, .83), (.255, .83), (.235, .93)); body((.30, .82), (.35, .82), (.33, .915))
    # ear, body and tail that run out to the side
    body((.60, .40), (.68, .34), (.73, .42), (.69, .52), (.61, .52)); line([(.64, .48), (.63, .42), (.68, .39), (.69, .46), (.66, .47)])
    band([(.62, .66), (.76, .62), (.87, .52), (.90, .30), (.82, .16), (.70, .17), (.70, .27), (.78, .29)], 84); line([(.60, .665), (.76, .62), (.87, .52), (.90, .30), (.82, .16), (.71, .17), (.71, .265), (.78, .28)], 10)
    band([(.66, .74), (.70, .88), (.80, .92), (.88, .86)], 54); line([(.66, .74), (.70, .88), (.80, .92), (.88, .86)], 9); band([(.80, .72), (.93, .70)], 40)
    for cx, cy, r, s in [(.36, .245, .07, 1), (.79, .40, .055, -1)]: cv2.polylines(base, [(spiral(cx * W / 2, cy * H, r * H * 1.15, 2.2, s)).astype('i4')], False, 1, 15, cv2.LINE_AA)
    # the eye
    eye = np.zeros_like(base); cv2.ellipse(eye, tuple(int(v) for v in P([(.31, .60)])[0]), (112, 74), -8, 0, 360, 1, -1, cv2.LINE_AA); base = np.maximum(base, eye); ball = np.zeros_like(base); cv2.ellipse(ball, tuple(int(v) for v in P([(.31, .60)])[0]), (62, 58), 0, 0, 360, 1, -1, cv2.LINE_AA)
    ring = np.zeros_like(base); cv2.ellipse(ring, tuple(int(v) for v in P([(.31, .60)])[0]), (90, 62), -8, 0, 360, 1, 9, cv2.LINE_AA); pup = np.zeros_like(base); cv2.ellipse(pup, tuple(int(v) for v in P([(.31, .60)])[0]), (26, 10), 0, 0, 360, 1, -1, cv2.LINE_AA)
    cut = np.maximum(cut, ring); two = lambda v: np.concatenate([v[:, ::-1], v], 1); return [two(v) for v in (base, cut, ball, pup)]
def bronze():
    base, cut, ball, pup = mask(); W, H = 2048, 1024; lei = leiwen(W, H, 64); keep = np.clip(1 - G(base, 5) * 4, 0, 1)
    d = cv2.distanceTransform((base > .5).astype('u1'), cv2.DIST_L2, 5); dome = np.sqrt(np.clip(d / 20, 0, 1)); ed = cv2.distanceTransform((ball > .5).astype('u1'), cv2.DIST_L2, 5)
    h = lei * keep * .30 + dome * .95 * (base > .5) - cut * .34 * (base > .5) + np.sqrt(np.clip(ed / 55, 0, 1)) * .8 - pup * .5; m = 26                # a raised frame around the field
    edge = np.zeros_like(h); edge[:m] = edge[-m:] = 1; edge[:, :m] = edge[:, -m:] = 1; h = np.maximum(h, edge * .9); h = G(h, 1.5); low = np.clip(1 - h * 1.35, 0, 1) * .85
    h2, l2 = [cv2.resize(v.astype('f4'), (1024, 512), interpolation=cv2.INTER_AREA) for v in (h, low)]; save('mask_nor', normal(h2, 5.0), 90); save('mask_low', np.dstack([l2] * 3), 80)
    L = np.zeros((512, 1024), 'f4'); L = leiwen(1024, 512, 64); L = G(L, 1.2); save('lei_nor', normal(L * .6, 4.0), 90)
    # the same mask as a wall painting in red and black on lime
    lime = cv2.resize(cv2.imread(f'{OUT}/lime_col.webp').astype('f4') / 255, (1024, 512)); worn = np.clip(1.15 + fbm(1024, 12, 90, 5)[:512] * 2.6, 0, 1); r2 = lambda v: cv2.resize(v.astype('f4'), (1024, 512), interpolation=cv2.INTER_AREA)
    red, blk = r2(np.clip(base - cut - ball, 0, 1)) * worn, r2(np.clip(np.maximum(np.clip(cv2.dilate(base, np.ones((13, 13))) - base, 0, 1), np.maximum(cut * base, ball - pup)), 0, 1)) * worn; fr = r2(edge) * worn
    c = lime * (1 - red[..., None]) + np.array([.10, .13, .50]) * red[..., None]; c = c * (1 - blk[..., None]) + np.array([.07, .07, .08]) * blk[..., None]; c = c * (1 - fr[..., None]) + np.array([.10, .12, .44]) * fr[..., None]; save('mural_col', c)
    # lacquered beam: black spirals on red, 4 : 1
    b = np.zeros((512, 2048), 'f4'); b = leiwen(2048, 512, 256); w = np.clip(1.2 + fbm(2048, 24, 95, 4)[:512] * 1.4, .5, 1); c = np.array([.085, .115, .43]) * (1 - (b * w)[..., None]) + np.array([.05, .055, .07]) * (b * w)[..., None]
    c *= (1 + .3 * fbm(2048, 8, 99, 5)[:512])[..., None]; c[:36] = c[-36:] = np.array([.06, .07, .09]); save('beam_col', cv2.resize(c.astype('f4'), (1024, 256), interpolation=cv2.INTER_AREA))
    # banner: the dark bird on undyed silk (the Shang held white in honour)
    c = np.ones((1024, 384, 3), 'f4') * [.62, .74, .80]; c *= (1 + .16 * fbm(1024, 6, 101, 5)[:, :384])[..., None]; b = np.zeros((1024, 384), 'f4'); r = np.zeros((1024, 384), 'f4')
    def curve(im, p, w):                                                  # a brush stroke: points and widths
        from scipy.interpolate import make_interp_spline as sp
        p = np.array(p, 'f4'); t = np.linspace(0, 1, 60); k = np.linspace(0, 1, len(p))
        q = sp(k, p, k=min(3, len(p) - 1))(t); ww = np.interp(t, np.linspace(0, 1, len(w)), w)
        for (x, y), v in zip(q, ww): cv2.circle(im, (int(x * 16), int(y * 16)), int(max(v, 1) * 16), 1, -1, cv2.LINE_AA, 4)
    for oy, s in ((255, 1), (705, -1)):                                   # the dark bird as it was written on bones: crest, hooked beak, long falling tail
        X = lambda *p: [(192 + s * x, oy + y) for x, y in p]
        curve(b, X((-62, -78), (-30, -60), (10, -10), (30, 40), (22, 100)), [19, 26, 46, 44, 16]); curve(b, X((-62, -92), (-52, -98), (-48, -86)), [27, 28, 25]); curve(b, X((-82, -96), (-106, -88), (-108, -66)), [13, 9, 2]); curve(b, X((-46, -118), (-26, -146), (12, -150), (26, -128), (10, -118)), [9, 10, 9, 7, 4]); curve(b, X((-60, -118), (-56, -146), (-36, -168)), [8, 7, 2])
        curve(b, X((36, 60), (72, 120), (74, 176), (112, 186), (128, 160), (108, 148)), [20, 17, 13, 11, 8, 4]); curve(b, X((18, 92), (26, 140), (12, 178), (-14, 176)), [15, 11, 8, 3]); curve(b, X((-6, 70), (-16, 112), (-50, 116)), [8, 7, 3])
        curve(r, X((-28, -34), (18, -40), (66, 4), (74, 74), (52, 96)), [5, 7, 7, 6, 3]); eye = (192 - s * 64, oy - 94); b[cv2.circle(np.zeros_like(b), eye, 12, 1, -1) > 0] = 0; cv2.circle(r, eye, 7, 1, -1, cv2.LINE_AA)
    b = np.clip(b - G(r, 1.2) * 1.6, 0, 1)
    r[:, 14:34] = r[:, -34:-14] = 1; b[:, :12] = b[:, -12:] = 1
    for y in (30, 468, 960): b[y:y + 12] = 1; r[y + 18:y + 24] = 1
    for v, k in ((b, (.09, .09, .10)), (r, (.11, .15, .52))): c = c * (1 - v[..., None]) + np.array(k) * v[..., None]
    save('banner_col', c)
# ---- leaves: sprays put together from scanned leaves. One picture of 2 x 2: broad leaves, willow, grass, reed
def piece(name, col, x0, y0, x1, y1):
    p = f'{BIG}/{name}__'; import glob; c = cv2.imread(glob.glob(p + col + '.*')[0]).astype('f4') / 255; a = cv2.imread(glob.glob(p + ('leaves_alpha' if 'leaves' in col else 'Alpha') + '.*')[0], 0).astype('f4') / 255
    return c[y0:y1, x0:x1], a[y0:y1, x0:x1]
def stamp(C, A, pc, x, y, ang, s, k, foot=(.5, 1.)):
    c, a = pc; h, w = a.shape; M = cv2.getRotationMatrix2D((w * foot[0], h * foot[1]), ang, s); M[:, 2] += [x - w * foot[0], y - h * foot[1]]
    a2 = cv2.warpAffine(a, M, A.shape[::-1], flags=cv2.INTER_AREA); c2 = cv2.warpAffine(c, M, A.shape[::-1], flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); C[:] = C * (1 - a2[..., None]) + c2 * k * a2[..., None]; A[:] = np.maximum(A, a2)
def leaves():
    S = 1024; k = 1024 / 300; box = lambda *b: [int(v * k) for v in b]; U = rs.uniform; out = []
    lv = [piece('shrub_01', 'Diffuse', *box(*b)) for b in [(130, 1, 212, 112), (62, 122, 142, 242), (212, 118, 280, 230)]]; wl = [piece('shrub_02', 'Diffuse', *box(*b)) for b in [(156, 92, 186, 232), (204, 118, 240, 246), (48, 90, 94, 240)]]
    def bg(c): return np.ones((S, S, 3), 'f4') * c, np.zeros((S, S), 'f4')
    C, A = bg((.10, .24, .17))
    def twig(p, q, w): cv2.line(C, tuple(map(int, p)), tuple(map(int, q)), (.13, .20, .26), w, cv2.LINE_AA); cv2.line(A, tuple(map(int, p)), tuple(map(int, q)), 1, w, cv2.LINE_AA)
    twig((512, 1020), (520, 90), 12)
    for i in range(13):
        t = i / 12; y = 930 - t * 820; s = -1 if i % 2 else 1; L = 400 * (1 - .55 * t) * U(.8, 1.1); a = np.radians(28 + 26 * t); q = (516 + s * L * np.cos(a), y - L * np.sin(a)); twig((516, y), q, 5)
        for j in range(9): f = (j + 1) / 9; stamp(C, A, lv[rs.randint(3)], 516 + (q[0] - 516) * f, y + (q[1] - y) * f, U(-75, 75) - s * 40, U(.28, .42), U(.55, .95))
    for j in range(8): stamp(C, A, lv[rs.randint(3)], 518 + U(-20, 20), 90 + j * 20, U(-80, 80), U(.3, .42), U(.7, 1.))
    out.append((C, A)); C, A = bg((.16, .30, .24))
    for i in range(9):
        x = 70 + i * 110 + U(-25, 25); end = U(780, 1010); xs = lambda y: x + 22 * np.sin(y / 190 + i)
        for y in range(0, int(end), 22): twig((xs(y), y), (xs(y + 22), y + 22), 4)
        for y in range(20, int(end), 21): stamp(C, A, wl[rs.randint(3)], xs(y), y, 180 + (U(18, 50) * (1 if (y // 21) % 2 else -1)), U(.24, .34), U(.75, 1.15))
    out.append((C, A)); C, A = bg((.12, .26, .22)); gm = [piece('grass_medium_02', q, *box(*b)) for q in ('Diffuse', 'Diffuse', 'dry_diff') for b in [(8, 2, 48, 292), (42, 48, 90, 294), (272, 2, 298, 296), (196, 46, 232, 266)]]
    for i in range(130): stamp(C, A, gm[rs.randint(12)], 512 + rs.normal() * 170, 1030, U(-34, 34), U(.35, .92), U(.55, 1.05))
    out.append((C, A)); C, A = bg((.18, .34, .32))
    for i in range(16):
        x = 90 + i * 56 + U(-20, 20); lean = U(-70, 70); top = U(60, 330); pts = np.array([(x + lean * t * t, 1024 - (1024 - top) * t) for t in np.linspace(0, 1, 12)], 'i4'); cv2.polylines(C, [pts], False, (.27, .47, .47), 7, cv2.LINE_AA); cv2.polylines(A, [pts], False, 1, 7, cv2.LINE_AA)
        for j in range(4): p = pts[3 + j * 2]; stamp(C, A, gm[rs.randint(8)], p[0], p[1], U(20, 60) * (1 if j % 2 else -1), U(.30, .46), U(.7, 1.1))
        for j in range(26): t = j / 26; e = (pts[-1][0] + U(-26, 26) * (1.1 - t), pts[-1][1] - 40 + 130 * t + U(-20, 14)); s = (pts[-1][0], pts[-1][1] + 60 * t); K = tuple(np.array((.50, .64, .72)) * U(.75, 1.1)); cv2.line(C, tuple(map(int, s)), tuple(map(int, e)), K, 4, cv2.LINE_AA); cv2.line(A, tuple(map(int, s)), tuple(map(int, e)), 1, 4, cv2.LINE_AA)
    out.append((C, A)); full = []
    for C, A in out:                                              # the colour runs on under the edge, so that no dark rim shows from afar
        w = A[..., None]; b, n = C * w, w.copy()
        for s in (3, 9, 27): b2, n2 = G(C * w, (s, s, 0)), G(w, (s, s, 0)); m = n < .02; b = np.where(m, b2, b); n = np.where(m, n2, n)
        C = np.where(w > .6, C, b / np.maximum(n, 1e-3)); C = np.where(n < .004, C.mean((0, 1)), C); full.append(np.dstack([C, A]))
    at = np.vstack([np.hstack(full[:2]), np.hstack(full[2:])]); save('leaves', cv2.resize(at.astype('f4'), (2048, 2048)), 80)
def skies():
    for n, f in (('day', 'kloofendal_48d_partly_cloudy_puresky'), ('evening', 'belfast_sunset_puresky')):
        im = rd(f'{BIG}/{f}.jpg')[:2048 + 64]                   # the upper half and a little of the haze
        cv2.imwrite(f'{OUT}/sky_{n}.webp', (im * 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 74]); s = cv2.resize(im, (4096, im.shape[0] // 2), interpolation=cv2.INTER_AREA); cv2.imwrite(f'{OUT}/sky_{n}_small.webp', (s * 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 72])
if __name__ == '__main__':
    only = sys.argv[4:]
    for f in (rammed, thatch, ground, woods, bronze, leaves, skies):
        if not only or f.__name__ in only: f(); print(f.__name__)
