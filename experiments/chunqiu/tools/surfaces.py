"""surfaces.py RAW OUT [names]: makes the surfaces, leaves and skies of the Chunqiu city. RAW holds the CC0 scans of Poly Haven named in the README
(NAME_c.jpg colour, NAME_n.jpg normal, sky_NAME.jpg); the patterns of bronze, stamped pottery, lacquer, silk and mats, the flags and the leaves are drawn here."""
import sys, cv2, numpy as np
from scipy.ndimage import gaussian_filter as G
RAW, OUT = sys.argv[1:3]; N = 2048; rs = np.random.RandomState(500)
rd = lambda p: cv2.imread(f'{RAW}/{p}.jpg').astype('f4') / 255
def save(n, im, q=84, small=True):
    im = np.clip(im * 255 + .5, 0, 255).astype('u1'); cv2.imwrite(f'{OUT}/{n}.webp', im, [cv2.IMWRITE_WEBP_QUALITY, q])
    if small: cv2.imwrite(f'{OUT}/small/{n}.webp', cv2.resize(im, None, fx=.375, fy=.375, interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 78])
def noise(n, cells, seed=0, ay=1, ax=1):
    cy, cx = max(1, int(cells * ay)), max(1, int(cells * ax)); a = np.random.RandomState(seed + cells).rand(cy, cx).astype('f4'); p = 3
    b = cv2.resize(np.pad(a, p, mode='wrap'), (n * (cx + 2 * p) // cx, n * (cy + 2 * p) // cy), interpolation=cv2.INTER_CUBIC); return b[p * n // cy:p * n // cy + n, p * n // cx:p * n // cx + n] - .5
def fbm(n, c, seed=0, k=5, **a): return sum(noise(n, c * 2 ** i, seed + i, **a) * .55 ** i for i in range(k))
def normal(h, s):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s; v = np.dstack([-dx, dy, np.ones_like(h)]); v /= np.linalg.norm(v, axis=2, keepdims=True); return (v * .5 + .5)[:, :, ::-1]
def addn(a, b, k=1.):
    p, q = a * 2 - 1, b * 2 - 1; v = np.dstack([p[:, :, 0] * q[:, :, 0], p[:, :, 1] + k * q[:, :, 1], p[:, :, 2] + k * q[:, :, 2]]); return v / np.linalg.norm(v, axis=2, keepdims=True) * .5 + .5
def even(im, s=150): g = cv2.GaussianBlur(im.mean(2), (0, 0), s, borderType=cv2.BORDER_WRAP if False else cv2.BORDER_REFLECT)[..., None]; return im * im.mean() / np.maximum(g, .04)
def tone(im, rgb, contrast=1., sat=.6):
    g = im.mean(2, keepdims=True); k = g / g.mean(); t = im / np.maximum(g, .02); t = t / t.mean((0, 1)); return np.array(rgb[::-1], 'f4') * (1 + (k - 1) * contrast) * (1 + (t - 1) * sat)
rgb = lambda *v: np.array(v[::-1], 'f4')
# ---- earth: beaten layers of the walls, clay on wattle, trodden ways, silt, grass
def rammed():
    y = np.arange(N)[:, None] / N; bend = fbm(N, 2, 5, 4) * .014 + fbm(N, 14, 9, 3) * .005; n = 26; cuts = np.concatenate([[0], np.cumsum(rs.uniform(.6, 1.4, n))]); cuts /= cuts[-1]; yy = (y + bend) % 1
    i = np.clip(np.searchsorted(cuts, yy) - 1, 0, n - 1); t = (yy - cuts[i]) / (cuts[i + 1] - cuts[i]); w = np.minimum(t, 1 - t); seam = np.exp(-(w / .09) ** 2) * np.clip(.65 + fbm(N, 7, 21) * 2, 0, 1.2); proud = rs.uniform(-1, 1, n)[i]; hue = rs.uniform(-1, 1, n)[i]
    dents = np.clip(noise(N, 40, 3) * noise(N, 40, 8) * 9, 0, 1) * (1 - seam); wash = np.clip(fbm(N, 26, 33, 4, ay=.12) * 2.2, -1, 1); soil = tone(even(rd('excavated_soil_wall_c')), (.66, .53, .37), .9, .4)
    c = soil * (1 + .09 * hue - .34 * seam + .09 * wash - .12 * dents + .30 * fbm(N, 3, 50))[..., None]; c = c * (1 - .16 * np.clip(hue, 0, 1)[..., None] * (1 - rgb(.95, .85, .78)))
    save('rammed_c', c); save('rammed_n', addn(normal(G(proud * .9 - seam * 2.4 - dents * 1.2 + fbm(N, 60, 60, 3) * .8, 1.6, mode='wrap'), 2.6), rd('excavated_soil_wall_n'), .8), 86)
def daub():
    c = tone(even(rd('clay_plaster_c')), (.70, .595, .44), 1.3, .5); straw = np.zeros((N, N), 'f4')
    for _ in range(5200):
        x, y, a, l = *rs.randint(0, N, 2), rs.uniform(0, np.pi), rs.uniform(14, 54); cv2.line(straw, (int(x), int(y)), (int(x + l * np.cos(a)), int(y + l * np.sin(a))), float(rs.uniform(.3, 1)), int(rs.choice([1, 2, 2, 3])), cv2.LINE_AA)
    crack = rd('clay_block_wall_c').mean(2); crack = np.clip((G(crack, 24, mode='wrap') - crack) * 5.5 - .25, 0, 1) * np.clip(fbm(N, 3, 71) * 3 + .35, 0, 1); st = fbm(N, 3, 81) 
    c = c * (1 + .20 * straw - .42 * crack + .34 * st)[..., None]; c = c * (1 - .22 * straw[..., None]) + rgb(.86, .75, .52) * .22 * straw[..., None]
    save('daub_c', c); save('daub_n', addn(addn(rd('clay_plaster_n'), rd('clay_block_wall_n'), .45), normal(straw * .5 + fbm(N, 9, 90, 4) * 3, 2.2)), 86)
def ground():
    a = tone(even(rd('forrest_ground_03_c')), (.56, .455, .33), 1.25, .5); m = tone(even(rd('brown_mud_02_c')), (.34, .285, .21), .9, .5); k = np.clip(.18 + fbm(N, 4, 11) * 2.2, 0, 1)[..., None]
    save('earth_c', a * (1 - k * .75) + m * k * .75); save('earth_n', addn(rd('forrest_ground_03_n'), rd('brown_mud_02_n'), .35), 86)
    save('mud_c', m); save('mud_n', rd('brown_mud_02_n'), 84)
    g = tone(even(rd('sparse_grass_c')), (.25, .31, .125), 1.2, .8); h = tone(even(rd('aerial_grass_rock_c')), (.34, .36, .17), .8, .5); k = np.clip(.4 + fbm(N, 5, 17) * 2, 0, 1)[..., None]; save('grass_c', g * (1 - k * .6) + h * k * .6); save('grass_n', rd('sparse_grass_n'), 82)
# ---- wood, thatch, bamboo
def woods():
    c = even(rd('thatch_roof_angled_c'), 200); save('thatch_c', tone(c, (.56, .455, .285), 1.15, .35) * (1 + .30 * fbm(N, 3, 23) + .20 * fbm(N, 40, 24, 3, ay=.1))[..., None]); save('thatch_n', rd('thatch_roof_angled_n'), 86)
    c = tone(even(rd('chinese_cedar_bark_c')), (.46, .355, .25), 1.25, .5); crack = np.clip(fbm(N, 70, 29, 3, ay=.05) * 3.4 - .55, 0, 1); save('log_c', c * (1 - .55 * crack[..., None])); save('log_n', addn(rd('chinese_cedar_bark_n'), normal(G(-crack, 1.2, mode='wrap'), 2.2)), 86)
    save('plank_c', tone(even(rd('weathered_planks_c'), 260), (.47, .375, .27), 1.15, .5)); save('plank_n', rd('weathered_planks_n'), 86)
    save('bamboo_c', tone(rd('bamboo_wall_c'), (.62, .52, .33), 1.05, .7)); save('bamboo_n', rd('bamboo_wall_n'), 86); save('wattle_c', tone(rd('bamboo_wall_02_c'), (.63, .515, .325), 1.1, .7)); save('wattle_n', rd('bamboo_wall_02_n'), 86)
    save('stone_c', tone(even(rd('mossy_rock_c')), (.47, .455, .39), .85, .45)); save('stone_n', rd('mossy_rock_n'), 86); save('rubble_c', tone(even(rd('rock_wall_10_c')), (.46, .42, .34), 1.1, .5)); save('rubble_n', rd('rock_wall_10_n'), 86)
    save('bark_c', tone(even(rd('bark_brown_02_c'))[:, :N // 2], (.36, .315, .235), 1.1, .5)); save('bark_n', rd('bark_brown_02_n')[:, :N // 2], 84); save('tile_c', tone(even(rd('dirt_c')), (.40, .39, .36), 1.1, .3), 80)
    save('hemp_n', cv2.resize(rd('hessian_230_n'), (1024, 1024), interpolation=cv2.INTER_AREA), 88)
# ---- drawn patterns
def mat():
    """a mat of split bamboo or rush, plaited two over two in a slant, as those found in Chu graves; undyed with dark red and black rhombs"""
    n = 1024; s = 16; y, x = np.mgrid[0:n, 0:n]; i, j = x // s, y // s; over = ((i + j) % 4) < 2; fx, fy = (x % s) / s, (y % s) / s; h = np.where(over, np.sqrt(np.clip(1 - (2 * fy - 1) ** 2, 0, 1)), np.sqrt(np.clip(1 - (2 * fx - 1) ** 2, 0, 1)) * .9); q = np.random.RandomState(4); a, b = q.uniform(.8, 1.12, 64), q.uniform(.8, 1.12, 64)
    c = np.ones((n, n, 3), 'f4') * rgb(.70, .575, .35) * np.where(over, a[j], b[i])[..., None] * (.5 + .55 * h)[..., None] * (1 + .25 * fbm(n, 60, 3, 3, ay=.3))[..., None]; save('mat_c', c); save('mat_n', normal(G(h.astype('f4'), .8), 3.2), 88)
def spiral(im, cx, cy, r, turns, w, flip=1, a0=0., v=1.):
    t = np.linspace(0, 1, 70); q = r * (1 - t * .86); a = a0 + flip * t * turns * 2 * np.pi; p = np.stack([cx + q * np.cos(a), cy + q * np.sin(a)], 1); cv2.polylines(im, [(p * 16).astype('i4')], False, v, w, cv2.LINE_AA, 4)
def snakes(w, h, cell):
    """interlaced little dragons (panhui), the pattern of the bronzes of this time: S-bodies in rows that bite one another"""
    im = np.zeros((h * 3, w * 3), 'f4'); cut = im.copy(); s = cell
    for j in range(3 * h // s):
        for i in range(3 * w // s):
            x, y = (i + .5) * s, (j + .5) * s; f = 1 if (i + j) % 2 else -1; t = np.linspace(-1, 1, 40); p = np.stack([x + f * s * .46 * np.sin(t * 2.5), y + s * .66 * t], 1); P = [(p * 16).astype('i4')]
            cv2.polylines(im, P, False, 0, int(s * .40), cv2.LINE_AA, 4); cv2.polylines(im, P, False, 1, int(s * .27), cv2.LINE_AA, 4); cv2.polylines(cut, P, False, 0, int(s * .40), cv2.LINE_AA, 4); cv2.polylines(cut, P, False, 1, max(1, int(s * .06)), cv2.LINE_AA, 4)
            for e, k in ((-1, 1), (1, -1)): spiral(im, x + f * e * s * .30, y + e * s * .56, s * .19, 1.2, max(2, int(s * .10)), f, 0 if e > 0 else np.pi); cv2.circle(cut, (int(x + f * e * s * .27), int(y + e * s * .50)), max(1, int(s * .05)), 1, -1, cv2.LINE_AA)
    return im[h:2 * h, w:2 * w], cut[h:2 * h, w:2 * w]
def bronze():
    a, c = snakes(1024, 1024, 128); h = G(a - .5 * c, 2.2); low = np.clip(1 - h * 1.3, 0, 1); save('cast_n', normal(h, 5.5), 90); save('cast_c', np.dstack([1 - .72 * low] * 3) * (1 + .25 * fbm(1024, 6, 61))[..., None], 82)
    p = fbm(1024, 5, 66) + .5 * fbm(1024, 40, 67, 3); save('patina_c', np.dstack([np.clip(.5 + p * 1.6, 0, 1)] * 3), 80)
def stamped():
    """beaten pottery: the potter's paddle leaves net, rhomb and thunder patterns all over the jar"""
    n = 1024; im = np.zeros((n, n), 'f4'); s = 128
    for j in range(n // s):
        for i in range(n // s):
            x, y = i * s, j * s
            if (i // 2 + j) % 3 == 0:
                for k in range(0, s, 16): cv2.line(im, (x + k, y), (x + k, y + s), 1, 5); cv2.line(im, (x, y + k), (x + s, y + k), 1, 5)
            elif (i // 2 + j) % 3 == 1:
                for k in range(2):
                    for l in range(2):
                        for r in (29, 19, 9): cv2.polylines(im, [np.array([(x + 32 + k * 64 - r, y + 32 + l * 64 - r), (x + 32 + k * 64 + r, y + 32 + l * 64 - r), (x + 32 + k * 64 + r, y + 32 + l * 64 + r), (x + 32 + k * 64 - r, y + 32 + l * 64 + r)])], True, 1, 4, cv2.LINE_AA)
            else:
                for k in range(0, s, 32):
                    for l in range(0, s, 32): cv2.line(im, (x + k, y + l), (x + k + 32, y + l + 32), 1, 4, cv2.LINE_AA); cv2.line(im, (x + k + 32, y + l), (x + k, y + l + 32), 1, 4, cv2.LINE_AA); cv2.line(im, (x + k, y + l), (x + k + 32, y + l), 1, 4)
    h = G(im * np.clip(.8 + fbm(n, 6, 5) * 1.6, .1, 1), 1.4, mode='wrap'); save('stamped_n', normal(h, 3.4), 88); save('stamped_c', np.dstack([.80 + .2 * h + .32 * fbm(n, 5, 8) + .12 * fbm(n, 80, 9, 2)] * 3), 82)
def lacquer():
    """red on black and black on red: running S-scrolls between lines. 4 : 1, two rows"""
    im = np.zeros((512, 1024), 'f4')
    for r in range(2):
        for i in range(-1, 9):
            x, y = i * 128 + 64, r * 256 + 128; t = np.linspace(-1, 1, 50); p = np.stack([x + 88 * t, y + 58 * np.sin(t * np.pi)], 1); cv2.polylines(im, [(p * 16).astype('i4')], False, 1, 17, cv2.LINE_AA, 4); spiral(im, x - 40, y - 8, 34, 1.4, 11, -1, 2.6); spiral(im, x + 40, y + 8, 34, 1.4, 11, -1, -.5); cv2.circle(im, (x, y - 74), 9, 1, -1, cv2.LINE_AA); cv2.circle(im, (x + 64, y + 74), 9, 1, -1, cv2.LINE_AA)
        for e, w in ((14, 13), (38, 5), (217, 5), (241, 13)): cv2.line(im, (0, r * 256 + e), (1024, r * 256 + e), 1, w)
    red, blk = rgb(.50, .085, .05), rgb(.045, .036, .032); k = np.clip(im * (1.1 + fbm(1024, 14, 12)[:512] * 1.1), 0, 1)[..., None]; w = (1 + .22 * fbm(1024, 5, 14)[:512])[..., None]; c = np.concatenate([blk * (1 - k[:256]) + red * k[:256], red * (1 - k[256:]) + blk * k[256:]]) * w; save('scroll_c', c, 86)
    n = 512; im = np.zeros((n, n), 'f4')                              # silk: rhombs with hooks, woven in one colour, light and dark
    for i in range(-1, 5):
        for j in range(-1, 5):
            x, y = i * 128 + (j % 2) * 64, j * 128
            for r, w in ((58, 7), (38, 5), (18, 7)): cv2.polylines(im, [np.array([(x, y - r), (x + r, y), (x, y + r), (x - r, y)])], True, 1, w, cv2.LINE_AA)
    save('silk_c', np.dstack([im] * 3), 86)
def flags():
    """the bird that the people of Yue honoured, over the sun. Three armies of Wu: white, red, black (Guoyu)"""
    W, H = 512, 1536; b = np.zeros((H, W), 'f4')
    def curve(p, w): 
        from scipy.interpolate import make_interp_spline as sp
        p = np.array(p, 'f4'); k = np.linspace(0, 1, len(p)); t = np.linspace(0, 1, 140); q = sp(k, p, k=min(3, len(p) - 1))(t); v = np.interp(t, np.linspace(0, 1, len(w)), w)
        for (x, y), r in zip(q, v): cv2.circle(b, (int(x * 16), int(y * 16)), int(r * 16), 1, -1, cv2.LINE_AA, 4)
    for oy, f in ((330, 1), (820, -1), (1290, 1)):
        X = lambda *p: [(256 + f * x, oy + y) for x, y in p]
        curve(X((-96, -70), (-60, -96), (-22, -60), (10, 10), (80, 46), (150, 20)), [10, 24, 30, 42, 24, 5]); curve(X((-100, -72), (-132, -60), (-150, -40)), [10, 7, 2]); curve(X((-62, -112), (-30, -160), (26, -156), (30, -122), (4, -118)), [9, 9, 7, 5, 3]); curve(X((-10, 10), (30, -60), (110, -96), (176, -80)), [22, 24, 15, 3]); curve(X((10, 0), (60, -30), (120, -40), (178, -26)), [20, 17, 11, 3])
        curve(X((60, 40), (120, 84), (110, 140), (60, 136), (74, 108)), [18, 13, 10, 7, 3]); curve(X((30, 44), (60, 104), (20, 160), (-20, 140)), [14, 11, 8, 3]); curve(X((-6, 40), (-22, 88), (-60, 96)), [9, 8, 3]); cv2.circle(b, (256 - f * 74, oy - 84), 9, 0, -1, cv2.LINE_AA)
        for r, w in ((26, 8),): cv2.circle(b, (256 - f * 150, oy + 50), r, 1, w, cv2.LINE_AA)
    e = np.zeros_like(b); 
    for x, w in ((20, 12), (44, 4), (W - 20, 12), (W - 44, 4)): cv2.line(e, (x, 0), (x, H), 1, w)
    b = np.maximum(b, e); weave = (1 + .10 * fbm(H, 5, 40)[:, :W])[..., None]
    out = [(np.array(g[::-1], 'f4') * (1 - b[..., None]) + np.array(m[::-1], 'f4') * b[..., None]) * weave for g, m in (((.80, .75, .64), (.10, .085, .08)), ((.52, .095, .06), (.80, .66, .36)), ((.075, .066, .07), (.70, .16, .09)))]; save('flags_c', np.hstack(out), 86)
# ---- leaves: a sheet of 4 x 2 pictures, 1024 each: willow, camphor, bamboo, reed; grass, lotus leaf, rice, mulberry
def leaves():
    S = 1024; U = rs.uniform; sheet = []
    def new(): return np.zeros((S, S, 3), 'f4'), np.zeros((S, S), 'f4')
    def leaf(C, A, x, y, ang, L, W, col, vein=1.18, tip=.55):
        t = np.linspace(0, 1, 16); w = W * np.sin(np.pi * t ** tip) ** .9; d, n = np.array([np.cos(ang), np.sin(ang)]), np.array([-np.sin(ang), np.cos(ang)]); mid = np.array([x, y]) + np.outer(t * L, d) + np.outer((t ** 2) * L * U(-.12, .12), n)
        for s, k in ((1, 1.), (-1, .82)): p = np.concatenate([mid, (mid + s * w[:, None] * n)[::-1]]); P = [(p * 16).astype('i4')]; cv2.fillPoly(C, P, tuple(float(v) for v in col * k), cv2.LINE_AA, 4); cv2.fillPoly(A, P, 1, cv2.LINE_AA, 4)
        cv2.polylines(C, [(mid * 16).astype('i4')], False, tuple(float(v) for v in col * vein), 1 if W < 14 else 2, cv2.LINE_AA, 4)
    def twig(C, A, p, col, w): p = [(np.array(p) * 16).astype('i4')]; cv2.polylines(C, p, False, tuple(float(v) for v in col), w, cv2.LINE_AA, 4); cv2.polylines(A, p, False, 1, w, cv2.LINE_AA, 4)
    C, A = new()                                                         # willow: hanging strands
    for i in range(12):
        x0 = 60 + i * 82 + U(-20, 20); n = 34; end = U(.72, .99); xs = [x0 + 26 * np.sin(k / n * 4 + i) * k / n for k in range(n)]; ys = [k / n * S * end for k in range(n)]; twig(C, A, list(zip(xs, ys)), rgb(.40, .36, .16), 4)
        for k in range(1, n): 
            for s in (-1, 1): leaf(C, A, xs[k], ys[k], np.pi / 2 + s * U(.25, .8), U(46, 84), U(5, 8), rgb(.38, .47, .15) * U(.65, 1.2))
    sheet.append((C, A)); C, A = new()                                   # camphor: a round spray
    for r in range(3):
        for i in range(34): a = U(0, 6.28); q = 400 * (1 - r * .27) * np.sqrt(U(.1, 1)); x, y = 512 + q * np.cos(a), 512 + q * np.sin(a); 
        for i in range(17):
            a = i * 2.4 + r; q = (410 - r * 120) * np.sqrt((i + 1) / 17); x, y = 512 + q * np.cos(a), 512 + q * np.sin(a); twig(C, A, [(512, 512), (x, y)], rgb(.25, .20, .11), 6 - r)
            for k in range(8): leaf(C, A, x, y, a + U(-1.9, 1.9), U(78, 130), U(18, 27), rgb(.23, .33, .10) * U(.55, 1.3) + rgb(.07, .05, 0) * U(0, 1))
    sheet.append((C, A)); C, A = new()                                   # bamboo: fans of narrow leaves
    for i in range(15):
        a = U(-2.7, -.45); q = U(120, 430); x, y = 512 + q * np.cos(a) * 1.1, 860 + q * np.sin(a) * 1.7; twig(C, A, [(512, 1010), (512 + (x - 512) * .4, 900 + (y - 900) * .6), (x, y)], rgb(.40, .42, .16), 5)
        for k in range(7): leaf(C, A, x, y, U(-.5, 3.6), U(130, 230), U(9, 15), rgb(.30, .42, .13) * U(.6, 1.25), tip=.4)
    sheet.append((C, A)); C, A = new()                                   # reeds with plumes
    for i in range(17):
        x = 80 + i * 54 + U(-20, 20); top = U(60, 380); lean = U(-70, 70); p = [(x + lean * t * t, S - (S - top) * t) for t in np.linspace(0, 1, 14)]; twig(C, A, p, rgb(.50, .48, .22) * U(.8, 1.1), 8)
        for k in range(3, 11): leaf(C, A, *p[k], -np.pi / 2 + (1 if k % 2 else -1) * U(.35, .9), U(170, 330), U(7, 12), rgb(.40, .45, .17) * U(.6, 1.2), tip=.35)
        if i % 2:
            for k in range(46): t = k / 46; twig(C, A, [(p[-1][0], p[-1][1] + 90 * t), (p[-1][0] + U(-44, 44) * (1.1 - t * .4), p[-1][1] - 70 + 150 * t + U(-20, 20))], rgb(.72, .62, .46) * U(.7, 1.15), 4)
    sheet.append((C, A)); C, A = new()                                   # grass
    for i in range(170): leaf(C, A, 512 + rs.normal() * 180, 1034, -np.pi / 2 + rs.normal() * .38, U(260, 960), U(7, 13), rgb(.34, .40, .13) * U(.5, 1.25) + rgb(.18, .10, .0) * (U() < .25) * U(0, 1), tip=.3)
    sheet.append((C, A)); y, x = np.mgrid[0:S, 0:S].astype('f4'); x, y = x - 512, y - 512; r, a = np.hypot(x, y) / 490, np.arctan2(y, x)      # lotus leaf from above
    vein = np.exp(-(np.abs(((a / (2 * np.pi) * 20) % 1) - .5) / (.030 / np.maximum(r, .08))) ** 2) * (r > .06); edge = 1 + .025 * np.sin(a * 9) + .02 * np.sin(a * 23); A = np.clip((edge * .98 - r) * 90, 0, 1); C = (rgb(.22, .36, .17)[None, None] * (1 - .25 * r[..., None] + .55 * vein[..., None] + .3 * fbm(S, 8, 5)[..., None])).astype('f4'); C = C * (1 - np.exp(-(r / .07) ** 2)[..., None]) + rgb(.55, .60, .32) * np.exp(-(r / .07) ** 2)[..., None]; sheet.append((C, A.astype('f4'))); C, A = new()   # rice in ear
    for i in range(70):
        b = 512 + rs.normal() * 90; leaf(C, A, b, 1034, -np.pi / 2 + rs.normal() * .30, U(420, 860), U(6, 10), rgb(.52, .50, .17) * U(.7, 1.2), tip=.3)
    for i in range(16):
        b, s = 512 + rs.normal() * 70, rs.choice([-1, 1]); top = U(140, 330); w = U(60, 230); p = [(b + s * w * t ** 2.5, 1030 - (1030 - top) * np.sin(t * 1.9) / .98) for t in np.linspace(0, 1, 18)]; twig(C, A, p, rgb(.60, .54, .22), 4)
        for k in range(11, 18):
            for _ in range(5): leaf(C, A, p[k][0] + U(-9, 9), p[k][1] + U(-9, 9), np.pi / 2 + U(-.6, .6), U(20, 32), 6, rgb(.78, .62, .25) * U(.8, 1.15))
    sheet.append((C, A)); C, A = new()                                   # mulberry: large light leaves on rods
    for i in range(7):
        a = -np.pi / 2 + (i - 3) * .30; p = [(512 + t * 900 * np.cos(a), 1010 + t * 940 * np.sin(a)) for t in np.linspace(0, 1, 12)]; twig(C, A, p, rgb(.36, .29, .18), 7)
        for k in range(2, 12): leaf(C, A, *p[k], a + (1 if k % 2 else -1) * U(.6, 1.2), U(110, 170), U(38, 54), rgb(.36, .47, .16) * U(.65, 1.2), 1.35, .62)
    sheet.append((C, A)); out = []
    for C, A in sheet:                                                   # the colour runs on beyond the edge, so that no dark rim shows from afar
        w = A[..., None]; b, n = C * w, w.copy()
        for s in (3, 9, 27, 80): b2, n2 = G(C * w, (s, s, 0)), G(w, (s, s, 0)); m = n < .02; b = np.where(m, b2, b); n = np.where(m, n2, n)
        out.append(np.dstack([np.where(w > .6, C, b / np.maximum(n, 1e-3)), A]))
    im = np.vstack([np.hstack(out[:4]), np.hstack(out[4:])]); im = cv2.resize(im.astype('f4'), (N, N // 2) if False else (3072, 1536), interpolation=cv2.INTER_AREA); save('leaves', im, 84)
SKY = dict(day=('kloofendal_38d_partly_cloudy_puresky', .20), evening=('wasteland_clouds_puresky', .10), night=('qwantani_moonrise_puresky', .88))
def skies():
    """the sun of every picture is turned to where we want it: a part of the round, 0 north, .25 east as seen on the map"""
    for n, (f, want) in SKY.items():
        im = rd('sky_' + f); h, w = im.shape[:2]; g = G(cv2.resize(im.mean(2), (720, 360), interpolation=cv2.INTER_AREA), 3); y, x = np.unravel_index(g[:178].argmax(), (178, 720)); print(n, im.shape, 'sun at', x / 720, 'height', 90 - y / 2)
        im = np.roll(im, int((want - x / 720) * w), 1)[:int(h * .54)]; im = cv2.resize(im, (6144, int(6144 * im.shape[0] / w)), interpolation=cv2.INTER_AREA)
        cv2.imwrite(f'{OUT}/sky_{n}.webp', (np.clip(im, 0, 1) * 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 80]); cv2.imwrite(f'{OUT}/small/sky_{n}.webp', (np.clip(cv2.resize(im, None, fx=1/3, fy=1/3, interpolation=cv2.INTER_AREA), 0, 1) * 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 74])
if __name__ == '__main__':
    import os; os.makedirs(OUT + '/small', exist_ok=True)
    for f in (rammed, daub, ground, woods, mat, bronze, stamped, lacquer, flags, leaves, skies):
        if not sys.argv[3:] or f.__name__ in sys.argv[3:]: f(); print(f.__name__, flush=True)
