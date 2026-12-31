"""Leaves and grass on one sheet of four pictures, cut from CC0 scans (Poly Haven). python3 leaves.py SRC OUT
top left: locust; top right: mulberry; below left: pine; below right, in quarters: willow, grass, reeds, dry grass."""
import sys, cv2, numpy as np, math
S, O = sys.argv[1], sys.argv[2]; rng = np.random.default_rng(3); H = 1024
def cut(n, d, a, x0, y0, x1, y1):
    c = cv2.imread(f'{S}/{n}_{d}.jpg').astype('f4') / 255; m = cv2.imread(f'{S}/{n}_{a}.jpg', 0).astype('f4') / 255; N = c.shape[0]; s = np.s_[int(y0 * N):int(y1 * N), int(x0 * N):int(x1 * N)]; return own(np.dstack([c[s], m[s]]))
def own(im, thin=0):
    "keeps only the biggest thing in the cutting; thin: also takes off strips narrower than this"
    a = (im[..., 3] > .4).astype('u1')
    if thin: a = cv2.morphologyEx(a, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (thin, thin)))
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(a, np.ones((5, 5), 'u1'))); k = 1 + st[1:, 4].argmax(); keep = (lab == k) & ((a > 0) if thin else True); im = im.copy(); im[..., 3] *= keep; ys, xs = np.nonzero(im[..., 3] > .1); return im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
def stamp(sheet, im, x, y, size, ang, root=(.5, 1.), light=1.):
    "puts im down so that its root lies at x, y and it grows towards ang (0 = up), size = its height"
    h, w = im.shape[:2]; k = size / h; im = cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_AREA) if k < 1 else im; h, w = im.shape[:2]; k = size / h; c, s = math.cos(ang) * k, math.sin(ang) * k; rx, ry = root[0] * w, root[1] * h
    M = np.float32([[c, -s, x - c * rx + s * ry], [s, c, y - s * rx - c * ry]]); N = sheet.shape[0]; q = im.copy(); q[..., :3] *= q[..., 3:]; q = cv2.warpAffine(q, M, (sheet.shape[1], N)); a = q[..., 3:]
    shade = cv2.GaussianBlur(a[..., 0], (0, 0), 7)[..., None] * .45; sheet[..., :3] = sheet[..., :3] * (1 - shade) * (1 - a) + q[..., :3] * light; sheet[..., 3:] = np.maximum(sheet[..., 3:], a)
new = lambda h=H, w=H: np.zeros((h, w, 4), 'f4')
J = [cv2.rotate(cut('jacaranda_tree', 'leaves_diff', 'leaves_alpha', .16, .02, 1., .48), cv2.ROTATE_90_COUNTERCLOCKWISE), cv2.rotate(cut('jacaranda_tree', 'leaves_diff', 'leaves_alpha', .24, .585, 1., 1.), cv2.ROTATE_90_CLOCKWISE)]
def locust():
    s = new()
    for i in range(20): a = (1 if i % 2 else -1) * rng.uniform(.1, 1) * 1.7 * (1 - i / 34); t = i / 19; stamp(s, J[i % 2], H / 2 + rng.uniform(-60, 60), H * .97 - t * H * .52, H * rng.uniform(.34, .48), a, light=.62 + .5 * t)
    return s
def full(n, d, a): c = cv2.imread(f'{S}/{n}_{d}.jpg').astype('f4') / 255; return np.dstack([c, cv2.imread(f'{S}/{n}_{a}.jpg', 0).astype('f4') / 255])
F = full('tree_small_02', 'leaves_diff', 'leaves_alpha'); L = []
for x0, y0, x1, y1 in ((.02, .17, .2, .3), (.05, .295, .22, .42), (.05, .44, .21, .54), (.04, .575, .22, .705), (.07, .71, .22, .83), (.24, .395, .42, .51), (.25, .52, .43, .64), (.26, .75, .42, .86)): L.append(cv2.rotate(own(F[int(y0 * 2048):int(y1 * 2048), int(x0 * 2048):int(x1 * 2048)], 61), cv2.ROTATE_90_CLOCKWISE))
def twig(s, x, y, a, l, n, light):
    pts = [(x + math.sin(a + .25 * t * math.sin(x)) * l * t, y - math.cos(a + .25 * t * math.sin(x)) * l * t) for t in np.linspace(0, 1, n)]
    for p, q in zip(pts, pts[1:]): cv2.line(s, tuple(int(v) for v in p), tuple(int(v) for v in q), (.1, .2, .22, 1), 4, cv2.LINE_AA)
    for j, (px, py) in enumerate(pts[1:]): stamp(s, L[rng.integers(len(L))], px, py, rng.uniform(95, 135), a + (1 if j % 2 else -1) * rng.uniform(.5, 1.3) * (j < n - 2), (.5, 1.), light * rng.uniform(.8, 1.15))
def mulberry():
    s = new()
    for i in range(22): t = i / 21; twig(s, H / 2 + rng.uniform(-80, 80), H * .96 - t * H * .45, (1 if i % 2 else -1) * rng.uniform(.1, 1.5) * (1 - t * .5), H * rng.uniform(.3, .44), 8, .55 + .55 * t)
    return s
Q = [cut('pine_tree_01', 'twig_diff', 'twig_alpha', .035, .05, .205, .42)]; Q.append(Q[0][:, ::-1])
def pine():
    s = new()
    for i in range(26): t = i / 25; stamp(s, Q[i % 2], H / 2 + rng.uniform(-150, 150), H * .97 - t * H * .5, H * rng.uniform(.26, .42), (1 if i % 4 < 2 else -1) * rng.uniform(.1, 1.35), light=.6 + .55 * t)
    return s
W = [cut('grass_medium_02', 'Diffuse', 'Alpha', .355, .12, .425, .75), cut('grass_medium_02', 'Diffuse', 'Alpha', .9, .1, .97, .98)]
def willow():
    s = new(512, 512)
    for k in range(5):
        x = 60 + k * 98; pts = [(x + 16 * math.sin(j / 9 + k), 4 + j * 12.4) for j in range(41 - (k * 7) % 11)]
        for a, b in zip(pts, pts[1:]): cv2.line(s, tuple(int(v) for v in a), tuple(int(v) for v in b), (.16, .3, .3, 1), 3, cv2.LINE_AA)
        for j, (px, py) in enumerate(pts): stamp(s, W[0], px, py, rng.uniform(80, 125), (1 if j % 2 else -1) * rng.uniform(2.3, 2.9), (.5, .98), rng.uniform(.8, 1.25))
    return s
G = [cut('grass_medium_01', 'Diffuse', 'Alpha', *b) for b in ((.19, .74, .48, .885), (.57, .74, .8, .86), (0, .86, .18, .985), (.56, .86, .77, .995))]
def grass():
    s = new(512, 512)
    for i in range(12): stamp(s, G[i % 4], 256 + rng.uniform(-130, 130), 506, rng.uniform(230, 430), rng.uniform(-.25, .25), light=rng.uniform(.75, 1.1))
    return s
def reeds():
    s = new(512, 512)
    for i in range(26): stamp(s, W[i % 2], 256 + rng.uniform(-120, 120), 508, rng.uniform(280, 500), rng.uniform(-.42, .42), light=rng.uniform(.6, 1.05))
    return s
sheet = np.vstack([np.hstack([locust(), mulberry()]), np.hstack([pine(), np.vstack([np.hstack([willow(), grass()]), np.hstack([reeds(), grass() * np.float32([.62, 1.0, 1.35, 1])])])])])
a = np.clip(sheet[..., 3], 0, 1); c = sheet[..., :3] / np.maximum(a, 1e-3)[..., None]; c[a < .05] = 0
fill, w = c * a[..., None], a.copy()                                                   # colour runs on under the clear parts, so far-off leaves get no dark rims
for k in (2, 5, 12, 30, 80): b = cv2.GaussianBlur(fill, (0, 0), k); q = cv2.GaussianBlur(w, (0, 0), k)[..., None]; c = np.where(a[..., None] > .5, c, np.where((q > .02) & (c.sum(-1, keepdims=True) == 0), b / np.maximum(q, 1e-4), c))
out = (np.clip(np.dstack([c, a]), 0, 1) * 255).astype('u1')
cv2.imwrite(f'{O}/fine/leaves.webp', out, [cv2.IMWRITE_WEBP_QUALITY, 88]); cv2.imwrite(f'{O}/small/leaves.webp', cv2.resize(out, (1024, 1024), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 88]); cv2.imwrite('/tmp/w/l.jpg', cv2.resize((out[..., :3] * (a[..., None])).astype('u1'), (1300, 1300)))
