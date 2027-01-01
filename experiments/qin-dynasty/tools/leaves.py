"""Leaves, needles and grass on one sheet, put together from CC0 scans (Poly Haven). python3 leaves.py SRC OUT
2048 wide: pine and elm above; mulberry, willow, grass, reeds, millet and dry grass below (each 512)."""
import sys, cv2, numpy as np, math
S, O = sys.argv[1], sys.argv[2]; rng = np.random.default_rng(12)
def cut(n, d, a, x0, y0, x1, y1):
    c = cv2.imread(f'{S}/{n}_{d}.jpg').astype('f4') / 255; m = cv2.imread(f'{S}/{n}_{a}.jpg', 0).astype('f4') / 255; h, w = m.shape; s = np.s_[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)]; im = np.dstack([c[s], m[s]]); q = (im[..., 3] > .4).astype('u1'); k, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(q, np.ones((5, 5), 'u1'))); im[..., 3] *= lab == 1 + st[1:, 4].argmax(); ys, xs = np.nonzero(im[..., 3] > .1); return im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
def put(sh, im, x, y, size, ang, light=1., wide=1., hue=None):
    k = size / im.shape[0]; im = cv2.resize(im, None, fx=k * wide, fy=k, interpolation=cv2.INTER_AREA); h, w = im.shape[:2]; c, s = math.cos(ang), math.sin(ang); M = np.float32([[c, -s, x - c * w / 2 + s * h], [s, c, y - s * w / 2 - c * h]]); q = im.copy(); q[..., :3] *= q[..., 3:]; q = cv2.warpAffine(q, M, (sh.shape[1], sh.shape[0])); a = q[..., 3:]
    sd = cv2.GaussianBlur(a[..., 0], (0, 0), 6)[..., None] * .4; sh[..., :3] = sh[..., :3] * (1 - sd) * (1 - a) + q[..., :3] * light * (1 if hue is None else np.float32(hue)); sh[..., 3:] = np.maximum(sh[..., 3:], a)
new = lambda n: np.zeros((n, n, 4), 'f4'); stem = lambda s, p, q, w, c=(.1, .17, .2, 1): cv2.line(s, tuple(int(v) for v in p), tuple(int(v) for v in q), c, w, cv2.LINE_AA)
T = [cut('pine_tree_01', 'twig_diff', 'twig_alpha', .035, .05, .205, .42)]; T.append(T[0][:, ::-1])
L = [cut('island_tree_02', 'leaves_diff', 'leaves_alpha', *b) for b in ((.0, .0, .15, .4), (.16, .0, .33, .4), (.51, .0, .66, .4), (.0, .6, .18, .98), (.2, .55, .38, .98), (.4, .6, .57, .98))]
G = [cut('grass_medium_01', 'diff', 'alpha', *b) for b in ((.19, .74, .48, .885), (.57, .74, .8, .86), (0, .86, .18, .985), (.56, .86, .77, .995))]; B = [cut('grass_medium_02', 'diff', 'alpha', .355, .12, .425, .75), cut('grass_medium_02', 'diff', 'alpha', .9, .1, .97, .98)]
def pine():                                                                  # needles lie in flat clouds
    s = new(1024)
    for i in range(34): t = i / 33; a = (1 if i % 2 else -1) * (1.5 - 1.1 * t) * rng.uniform(.75, 1.1); put(s, T[i % 2], 512 + rng.uniform(-200, 200) * (1 - t * .5), 990 - t * 480, rng.uniform(280, 430), a, .5 + .6 * t)
    return s
def spray(n, twigs, size, wide, hue, long):
    s = new(n); q = n / 1024
    for i in range(twigs):
        t = i / (twigs - 1); a = (1 if i % 2 else -1) * rng.uniform(.15, 1.55) * (1 - .45 * t); x, y = n / 2 + rng.uniform(-50, 50) * q, n * .97 - t * n * .45; l = n * rng.uniform(.3, .46) * long; m = 9; p = [(x + math.sin(a + .4 * u * (1 if a > 0 else -1)) * l * u, y - math.cos(a) * l * u) for u in np.linspace(0, 1, m)]
        for j in range(m - 1): stem(s, p[j], p[j + 1], max(1, int(5 * q)))
        for j in range(1, m): put(s, L[rng.integers(len(L))], *p[j], size * q * rng.uniform(.8, 1.2) * (1 - .35 * j / m), a + (1 if j % 2 else -1) * rng.uniform(.6, 1.2) * (j < m - 1), (.5 + .6 * t) * rng.uniform(.8, 1.2), wide, hue)
    return s
def willow():
    s = new(512)
    for k in range(5):
        x = 52 + k * 102; p = [(x + 15 * math.sin(j / 8 + k * 2), 3 + j * 12.3) for j in range(41 - k * 5 % 9)]
        for a, b in zip(p, p[1:]): stem(s, a, b, 3, (.16, .28, .27, 1))
        for j, q in enumerate(p): put(s, L[j % 6], *q, rng.uniform(70, 110), (1 if j % 2 else -1) * rng.uniform(2.35, 2.95), rng.uniform(.8, 1.25), .36, (.9, 1.12, 1))
    return s
def blades(im, n, lo, hi, lean, spread, light=1., hue=None):
    s = new(512)
    for i in range(n): put(s, im[i % len(im)], 256 + rng.uniform(-spread, spread), 508, rng.uniform(lo, hi), rng.uniform(-lean, lean), rng.uniform(.65, 1.1) * light, 1, hue)
    return s
def millet():
    s = blades(B, 9, 200, 330, .55, 90, .95)
    for k in range(6):
        x = 70 + k * 74; f = 1 if k % 2 else -1; p = [(256 + (x - 256) * t ** .8, 508 - 440 * t) for t in np.linspace(0, 1, 9)]; [stem(s, a, b, 4, (.2, .42, .42, 1)) for a, b in zip(p, p[1:])]; X, Y = p[-1]
        for j in range(120): t = rng.random(); w = 13 * math.sin(math.pi * min(1, t * .9 + .1)); c = rng.uniform(.75, 1.25); cv2.circle(s, (int(X + f * 45 * t * t + rng.uniform(-w, w)), int(Y + 8 + t * 105)), 4, (.12 * c, .40 * c, .60 * c, 1), -1, cv2.LINE_AA)
    return s
low = [spray(512, 15, 150, .95, (1.0, 1.05, .9), 1), willow(), blades(G, 12, 220, 430, .25, 130), blades(B, 26, 290, 500, .4, 110)]; low2 = [millet(), blades(G, 13, 200, 420, .3, 130, 1, (.6, .98, 1.32)), spray(512, 12, 105, .6, (.9, .95, .85), .9), blades(B, 14, 300, 500, .25, 120, .9, (.7, 1.0, 1.25))]
sheet = np.vstack([np.hstack([pine(), spray(1024, 26, 118, .62, (.95, 1.0, .85), 1)]), np.hstack(low), np.hstack(low2)])
a = np.clip(sheet[..., 3], 0, 1); c = sheet[..., :3] / np.maximum(a, 1e-3)[..., None]; c[a < .05] = 0; f, w = c * a[..., None], a.copy()
for k in (2, 5, 12, 30, 80): b = cv2.GaussianBlur(f, (0, 0), k); q = cv2.GaussianBlur(w, (0, 0), k)[..., None]; c = np.where(a[..., None] > .5, c, np.where((q > .02) & (c.sum(-1, keepdims=True) == 0), b / np.maximum(q, 1e-4), c))
o = (np.clip(np.dstack([c, a]), 0, 1) * 255).astype('u1'); cv2.imwrite(f'{O}/fine/leaves.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 88]); cv2.imwrite(f'{O}/small/leaves.webp', cv2.resize(o, (1024, 1024), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 88]); cv2.imwrite('/tmp/l.jpg', cv2.resize((o[..., :3] * a[..., None] + 90 * (1 - a[..., None])).astype('u1'), (1100, 1100)))
