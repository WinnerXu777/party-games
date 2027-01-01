"""Leaves on one sheet, put together leaf by leaf from CC0 scans (Poly Haven: island_tree_02, shrub_03, grass_bermuda_01, fern_02). python3 leaves.py SRC TEXDIR
top left: bamboo; top right: camphor; below left: cypress; below right in quarters: willow, grass, reeds, parasol tree (wutong). In the last quarter's corner two swatches for single blades."""
import sys, cv2, math, numpy as np
S, O = sys.argv[1], sys.argv[2]; rng = np.random.default_rng(450)
def load(n): return np.dstack([cv2.imread(f'{S}/{n}_diff.jpg').astype('f4') / 255, cv2.imread(f'{S}/{n}_alpha.jpg', 0).astype('f4') / 255])
def cut(im, x0, y0, x1, y1):
    q = im[int(y0 * 2048):int(y1 * 2048), int(x0 * 2048):int(x1 * 2048)].copy(); a = cv2.morphologyEx((q[..., 3] > .4).astype('u1'), cv2.MORPH_OPEN, np.ones((3, 3), 'u1')); _, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(a, np.ones((5, 5), 'u1'))); q[..., 3] *= lab == 1 + st[1:, 4].argmax(); ys, xs = np.nonzero(q[..., 3] > .1); return q[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
def stamp(s, im, x, y, size, a, light=1., wide=1., root=(.5, 1.)):
    h, w = im.shape[:2]; k = size / h
    if k < 1: im = cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_AREA); h, w = im.shape[:2]; k = size / h
    c, q = math.cos(a) * k, math.sin(a) * k; rx, ry = root[0] * w, root[1] * h; M = np.float32([[c * wide, -q, x - c * wide * rx + q * ry], [q * wide, c, y - q * wide * rx - c * ry]]); p = im.copy(); p[..., :3] *= p[..., 3:]; p = cv2.warpAffine(p, M, (s.shape[1], s.shape[0])); A = p[..., 3:]; sh = cv2.GaussianBlur(A[..., 0], (0, 0), 6)[..., None] * .4; s[..., :3] = s[..., :3] * (1 - sh) * (1 - A) + p[..., :3] * light; s[..., 3:] = np.maximum(s[..., 3:], A)
def twig(s, a, b, c, w): cv2.line(s, tuple(int(v) for v in a), tuple(int(v) for v in b), (*c, 1), w, cv2.LINE_AA)
new = lambda n: np.zeros((n, n, 4), 'f4'); IS, SH, GR, FE = load('island_tree_02_leaves'), load('shrub_03'), load('grass_bermuda_01'), load('fern_02')
BL = [cut(GR, .915, .57, .942, 1.), cut(GR, .943, .57, .975, 1.)]; CA = [cut(IS, *b) for b in ((0, 0, .15, .42), (.15, 0, .34, .42), (.5, 0, .65, .42), (.0, .6, .18, 1), (.2, .55, .36, 1), (.4, .57, .58, 1))]; NA = [CA[0] * np.float32([.95, 1.12, 1, 1]), CA[4] * np.float32([.8, 1.05, .8, 1])]; WU = [cut(SH, .02, .3, .32, .66), cut(SH, .31, .1, .52, .36), cut(SH, .48, .58, .77, .95)]; TU = [cut(GR, *b) for b in ((.33, 0, .50, .33), (.03, .38, .22, .56), (.26, .38, .48, .56), (.52, .34, .73, .57), (.0, .66, .2, 1), (.44, .66, .64, 1), (.68, .64, .88, 1))]; FT = [cut(FE, .2, 0, .5, .8), cut(FE, .52, 0, .7, .5), cut(FE, .7, .08, .9, .92)]
def bamboo():
    s = new(1024)
    for i in range(30):
        t = i / 29; x, y = 512 + rng.uniform(-330, 330) * (.3 + .7 * t), 960 - t * 640 + rng.uniform(-60, 60); a = rng.uniform(-1.2, 1.2); twig(s, (512 + (x - 512) * .3, min(1000, y + 200)), (x, y), (.16, .38, .36), 4)
        for k in range(rng.integers(4, 7)): stamp(s, NA[k % 2], x, y, rng.uniform(150, 225), a + (k - 2.5) * .36 + math.pi * .0 + rng.uniform(-.1, .1), rng.uniform(.85, 1.3) * (.75 + .5 * t), .34)
    return s
def camphor():
    s = new(1024)
    for i in range(20):
        t = i / 19; a = (1 if i % 2 else -1) * rng.uniform(.1, 1.45) * (1 - .4 * t); x, y = 512 + rng.uniform(-70, 70), 985 - t * 460; L = rng.uniform(330, 440)
        e = lambda q: (x + math.sin(a) * L * q, y - math.cos(a) * L * q); twig(s, (x, y), e(1), (.12, .20, .24), 5)
        for j in range(11): q = .15 + j / 11 * .9; stamp(s, CA[rng.integers(6)], *e(q), rng.uniform(95, 135), a + (1 if j % 2 else -1) * rng.uniform(.3, 1.15), rng.uniform(.8, 1.2) * (.65 + .5 * t))
    return s * np.float32([.8, .9, .72, 1])
def cypress():
    s = new(1024)
    for i in range(150): t = i / 149; stamp(s, FT[i % 3], 512 + rng.uniform(-270, 270) * (1 - .5 * t), 1000 - t * 760 + rng.uniform(-40, 40), rng.uniform(130, 230), rng.uniform(-.75, .75), rng.uniform(.45, .8) * (.7 + .5 * t), .8)
    return s * np.float32([1.05, .92, .8, 1])
def willow():
    s = new(512)
    for k in range(6):
        x = 44 + k * 84; P = [(x + 14 * math.sin(j / 8 + k * 2), 3 + j * 12.2) for j in range(41 - (k * 5) % 9)]
        for a, b in zip(P, P[1:]): twig(s, a, b, (.14, .30, .32), 2)
        for j, p in enumerate(P): stamp(s, NA[j % 2], *p, rng.uniform(60, 92), (1 if j % 2 else -1) * rng.uniform(2.3, 2.85), rng.uniform(1., 1.5), .36)
    return s
def grass():
    s = new(512)
    for i in range(18): stamp(s, TU[i % 4], 256 + rng.uniform(-150, 150), 508, rng.uniform(180, 420), rng.uniform(-.25, .25), rng.uniform(.75, 1.15))
    return s
def reeds():
    s = new(512)
    for i in range(20): stamp(s, TU[4 + i % 3], 256 + rng.uniform(-130, 130), 510, rng.uniform(330, 500), rng.uniform(-.16, .16), rng.uniform(.6, 1.05))
    for i in range(9): stamp(s, BL[i % 2], 256 + rng.uniform(-120, 120), 510, rng.uniform(300, 480), rng.uniform(-.3, .3), rng.uniform(.6, 1), 1.6)
    return s
def wutong():
    s = new(512)
    for i in range(17): t = i / 16; a = (1 if i % 2 else -1) * rng.uniform(.1, 1.4); x, y = 236 + rng.uniform(-150, 130) * (1 - .3 * t), 440 - t * 230; twig(s, (246, 505), (x, y), (.2, .34, .34), 3); stamp(s, WU[i % 3], x, y, rng.uniform(120, 175), a, rng.uniform(.7, 1.1) * (.7 + .4 * t))
    s = s * np.float32([1.2, .92, .74, 1]); s[430:, 430:] = 0; a = cv2.GaussianBlur(BL[0][300:380, :], (0, 0), 3); g = a[..., :3][a[..., 3] > .6].mean(0); s[440:512, 440:476] = [*(g * 1.15), 1]; s[440:512, 476:512] = [.24, .50, .62, 1]; return s
P = np.vstack([np.hstack([bamboo(), camphor()]), np.hstack([cypress(), np.vstack([np.hstack([willow(), grass()]), np.hstack([reeds(), wutong()])])])]); a = np.clip(P[..., 3], 0, 1); c = P[..., :3] / np.maximum(a, 1e-3)[..., None]; c[a < .05] = 0; f = c * a[..., None]; w = a.copy()
for k in (2, 5, 12, 30, 80): b, q = cv2.GaussianBlur(f, (0, 0), k), cv2.GaussianBlur(w, (0, 0), k)[..., None]; c = np.where(a[..., None] > .5, c, np.where((q > .02) & (c.sum(-1, keepdims=True) == 0), b / np.maximum(q, 1e-4), c))
o = (np.clip(np.dstack([c, a]), 0, 1) * 255).astype('u1'); cv2.imwrite(f'{O}/fine/leaves.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 88]); cv2.imwrite(f'{O}/small/leaves.webp', cv2.resize(o, (1024, 1024), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 88])
if len(sys.argv) > 3: cv2.imwrite(sys.argv[3], cv2.resize((o[..., :3] * a[..., None] + 90 * (1 - a[..., None])).astype('u1'), (1200, 1200)))
