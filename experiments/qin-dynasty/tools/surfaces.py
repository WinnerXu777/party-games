"""The surfaces of the Qin city, from CC0 scans (Poly Haven) and from drawing. python3 surfaces.py SRC OUT [names]
Every colour picture is evened to a linear mean of 0.5, so that the tint given in the code is the true colour of a thing.
The second picture of each surface (name_n) holds the normal in red and green and the roughness in blue."""
import sys, cv2, numpy as np
S, O, ONLY = sys.argv[1], sys.argv[2], sys.argv[3:]
N = 2048; rng = np.random.default_rng(221)
lin = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
srgb = lambda a: np.where(a <= .0031308, a * 12.92, 1.055 * np.clip(a, 0, 1) ** (1 / 2.4) - .055)
def rd(n, k):
    a = cv2.imread(f'{S}/{n}_{k}.jpg')[:, :, ::-1]; return cv2.resize(a, (N, N), interpolation=cv2.INTER_AREA).astype('f4') / 255
blur = lambda a, s: cv2.resize(cv2.GaussianBlur(np.tile(cv2.resize(a, (256, 256), interpolation=cv2.INTER_AREA), (3, 3) + (1,) * (a.ndim - 2)), (0, 0), s * 256 / N)[256:512, 256:512], (N, N), interpolation=cv2.INTER_CUBIC)
def even(c, hue, con, flat):
    c = lin(c); b = blur(c, 210); c = c / (1 + flat * (b / b.mean((0, 1)) - 1)); L = c @ np.float32([.2126, .7152, .0722]); m = c.mean((0, 1))
    c = L[..., None] * (1 - hue) + c / m * L.mean() * hue; return .5 * np.clip(c / c.mean((0, 1)), 1e-3, None) ** con
def nrm(h, m, k=1.):
    x, y = [(np.roll(h, -1, a) - np.roll(h, 1, a)) / 2 / m * k for a in (1, 0)]; l = np.sqrt(x * x + y * y + 1); return np.dstack([-x / l * .5 + .5, y / l * .5 + .5])
def save(n, c, nor, r):
    if r.ndim == 3: r = r[..., 0]
    c = srgb(np.clip(c * .5 / c.mean((0, 1)), 0, 1)); p = np.dstack([nor[..., 0], nor[..., 1], r])
    for d, s in (('fine', 2048), ('small', 1024)):
        for q, e, w in ((c, '', 80), (p, '_n', 84)): cv2.imwrite(f'{O}/{d}/{n}{e}.webp', (np.clip(cv2.resize(q.astype('f4'), (s, s), interpolation=cv2.INTER_AREA), 0, 1) * 255 + .5).astype('u1')[:, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, w])
    print(n, flush=True)
def noise(fx, fy, o=5, fall=.55):
    out = np.zeros((N, N), 'f4')
    for i in range(o):
        a, b = fx << i, fy << i
        if max(a, b) > N: break
        g = np.pad(rng.standard_normal((b, a)).astype('f4'), 2, mode='wrap'); q = cv2.resize(g, None, fx=N / a, fy=N / b, interpolation=cv2.INTER_CUBIC); x, y = round(2 * N / a), round(2 * N / b); out += q[y:y + N, x:x + N] * fall ** i
    return out / out.std()
want = lambda n: not ONLY or n in ONLY
Y, X = np.mgrid[0:N, 0:N].astype('f4') / N
SCANS = dict(plaster=('white_plaster_rough_01', .25, .7, .85), timber=('dark_wood', .15, .62, .7), smooth=('black_oak_veneer', .1, .7, .8), boards=('wood_planks_dirt', .25, .75, .6), slab=('monastery_stone_floor', .55, .8, .5), ashlar=('japanese_stone_wall', .7, .9, .4), thatch=('thatch_roof_angled', .4, .9, .5), bark=('pine_bark', .8, .9, .6), linen=('hessian_380', .3, 1., .8), grass=('leafy_grass', .9, .9, .4), dirt=('dirt_floor', .6, .9, .6), clay=('clay_plaster', .5, 1.2, .6))
for n, (s, h, c, f) in SCANS.items():
    if not want(n): continue
    q = [rd(s, k) for k in ('diff', 'nor_gl', 'rough')]
    if n in ('timber', 'smooth'): q = [cv2.rotate(a, cv2.ROTATE_90_CLOCKWISE) for a in q]; q[1] = np.dstack([1 - q[1][..., 1], q[1][..., 0], q[1][..., 2]]) if n == 'timber' else np.dstack([1 - q[1][..., 1], q[1][..., 0], q[1][..., 2]])
    save(n, even(q[0], h, c, f), q[1], q[2])
if want('earth'):                                                            # 4 m of pounded layers, 6 to 9 cm each, with the marks of the boards and the round marks of the rammers
    e = [0.]
    while e[-1] < 3.9: e.append(e[-1] + rng.uniform(.06, .09))
    e = np.array(e) * 4 / (e[-1] + .075); y = Y * 4 + .010 * noise(2, 2, 4) + .003 * noise(20, 12, 3); w = y % 4; i = np.clip(np.searchsorted(e, w, 'right') - 1, 0, len(e) - 1); lo = e[i]; hi = np.append(e, 4)[i + 1]; t = (w - lo) / (hi - lo)
    tone = rng.normal(0, 1, len(e))[i]; j = np.exp(-(np.minimum(t, 1 - t) * (hi - lo) / .005) ** 2); by = np.abs((w / .5) % 1 - .5) * .5; board = np.exp(-((.25 - by) / .006) ** 2); chip = np.clip(noise(9, 14, 6) - 1.0, 0, 2); q = rd('excavated_soil_wall', 'diff').mean(-1); q = (q - blur(q, 60)) / .05; g = noise(90, 90, 4)
    h = .004 * np.sin(np.clip(t, 0, 1) * np.pi) ** .6 - .004 * j * (noise(5, 9, 4) > -.6) - .003 * board - .014 * chip + .004 * g
    c = 1 + .045 * tone + .11 * noise(4, 5, 5) + .10 * q.clip(-3, 3) + .05 * g - .09 * j - .08 * board - .10 * chip; c = c[..., None] * (1 + np.dstack([.02 * tone, tone * 0, -.03 * tone])); save('earth', c.clip(.05, 2), nrm(h, 4 / N), np.clip(.93 + .03 * noise(20, 20, 3), .8, 1))
if want('hollow'):                                                           # stamped floor bricks, 2 m: lozenge nets, sun rings, small squares
    n = 5; x, y = X * n, Y * n; bx, by = x.astype(int) % n, y.astype(int) % n; u, v = x % 1, y % 1; ed = np.minimum(np.minimum(u, 1 - u), np.minimum(v, 1 - v)); k = np.array([[(i * 2 + j * 3) % 5 for i in range(n)] for j in range(n)])[by, bx]; g = 5; a, b = ((u - .07) / .86 * g), ((v - .07) / .86 * g); fa, fb = a % 1 - .5, b % 1 - .5; d = np.abs(fa) + np.abs(fb); r = np.hypot(fa, fb); ang = np.arctan2(fb, fa)
    net = (np.abs(d - .5) < .05) | (np.abs(d - .3) < .04) | (d < .1); sun = (np.abs(r - .4) < .045) | (r < .11) | ((r > .16) & (r < .33) & (np.cos(ang * 8) > .55)); sq = (np.maximum(np.abs(fa), np.abs(fb)) < .42) & (np.maximum(np.abs(fa), np.abs(fb)) > .33) | (np.maximum(np.abs(fa), np.abs(fb)) < .14)
    st = np.where(k < 2, net, np.where(k == 2, sun, np.where(k == 3, sq, False))) & (ed > .07) | ((ed > .04) & (ed < .055)); st = cv2.GaussianBlur(st.astype('f4'), (0, 0), 2.2); wear = np.clip(.7 + .4 * noise(5, 5, 5), .05, 1); gap = np.clip(1 - ed / .018, 0, 1)
    save('hollow', (1 + .09 * rng.normal(0, 1, (n, n))[by, bx] + .06 * noise(7, 7, 7) - .5 * gap + .13 * st * wear)[..., None] * np.float32([1, 1, 1]), nrm(cv2.GaussianBlur(.0035 * st * wear - .008 * gap + .0010 * noise(70, 70, 4), (0, 0), 1), 2 / N), np.clip(.82 + .05 * noise(16, 16, 4) - .1 * wear, .5, 1))
if want('tile'):                                                             # grey tiles with the marks of the cord-wrapped beater; six along the picture
    k = 6; t = (Y * k) % 1; row = (Y * k).astype(int); lane = (X * 8).astype(int); tone = rng.normal(0, 1, (k, 8))[row, lane]; cord = np.sin(X * 2 * np.pi * 150 + .5 * noise(6, 6, 3)); lip = np.exp(-(np.minimum(t, 1 - t) / .03) ** 2); li = np.clip(noise(8, 8, 6) - 1.1, 0, 1); c = 1 + .12 * tone + .07 * noise(9, 9, 6) + .05 * cord - .45 * lip
    save('tile', np.dstack([c * (1 + .12 * li), c * (1 + .13 * li), c * (1 - .06 * li)]).clip(.05, 2), nrm(.010 * t + .0009 * cord + .001 * noise(30, 30, 4), 2.4 / N), np.clip(.88 + .04 * noise(30, 30, 3), .7, 1))
if want('mat'):                                                              # a rush mat in twill, 0.8 m
    n = 40; x, y = X * n, Y * n; i, j = x.astype(int), y.astype(int); over = ((i + 2 * j) % 4) < 2; fu, fv = np.where(over, y % 1, x % 1), np.where(over, (x + 2 * j) % 2 / 2, (y + 2 * i) % 2 / 2); h = np.sin(np.pi * fu) ** .5 * .5 + .25 * np.sin(np.pi * np.clip(fv, 0, 1)); tone = np.where(over, rng.normal(0, 1, (n, 1))[j, 0], rng.normal(0, 1, (n, 1))[i, 0]); fib = np.where(over, noise(8, 512, 2), noise(512, 8, 2))
    c = (.55 + .6 * h) * (1 + .08 * tone + .05 * fib + .05 * noise(5, 5, 5)) + np.where(over, .05, -.03); save('mat', c[..., None] * np.float32([1.03, 1, .93]), nrm(.004 * h + .0004 * fib, .8 / N), np.clip(.75 + .05 * tone, .5, 1))
if want('armour'):                                                           # laced leather plates, 0.4 m wide: seven across, six down; each lies over the next, with its laces
    nx, ny = 8, 6; x = X * nx; i = x.astype(int); y = Y * ny; j = y.astype(int); u, v = x % 1, y % 1; e = np.minimum(np.minimum(u, 1 - u) / 1.0, np.minimum(v, 1 - v) * 1.25); edge = np.clip(1 - e / .045, 0, 1); rv = np.zeros_like(X)
    for a, b in ((.25, .16), (.75, .16), (.25, .3), (.75, .3), (.25, .84), (.75, .84)): rv = np.maximum(rv, np.clip(1 - np.hypot((u - a) * 1.0, (v - b) * 1.25) / .05, 0, 1))
    lace = ((np.abs(u - .25) < .032) | (np.abs(u - .75) < .032)) & (v > .12) & (v < .34) | ((np.abs(u - .5) < .04) & ((v < .1) | (v > .93))); lace = cv2.GaussianBlur(lace.astype('f4'), (0, 0), 2)
    c = 1 + .1 * rng.normal(0, 1, (ny, nx))[j % ny, i % nx] + .07 * noise(10, 10, 6) - .75 * edge; c = .5 * c[..., None] * np.float32([1, .96, .92]) * (1 - lace[..., None]) + lace[..., None] * np.float32([1.9, .42, .3]); save('armour', c.clip(.03, 6), nrm(cv2.GaussianBlur((.007 * v + .004 * np.sin(np.pi * u) - .006 * edge + .002 * lace + .002 * rv).astype('f4'), (0, 0), 2), .4 / N), np.clip(.5 + .06 * noise(16, 16, 4) + .3 * lace, .3, 1))
if want('coat'):                                                             # short hair: horses, cattle, and heads
    f = noise(300, 10, 3, .7) * .7 + noise(90, 6, 4) * .5; c = 1 + .13 * f + .05 * noise(4, 4, 5); save('coat', c[..., None].clip(.1, 2) * np.float32([1, 1, 1]), nrm(.0011 * f, .5 / N), np.clip(.55 + .08 * f, .3, .9))
