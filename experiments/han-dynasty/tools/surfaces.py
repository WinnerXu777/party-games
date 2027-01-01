"""Makes Han's surfaces from CC0 scans (Poly Haven). python3 surfaces.py SRC OUT
Every colour picture is evened out to a linear mean of 0.5, so that a tint in the code is the true colour of a thing.
The second picture of each surface holds the normal in red and green and the roughness in blue."""
import sys, cv2, numpy as np
S, O = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3:]                                                               # names to make, or none for all
rng = np.random.default_rng(5)
lin = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
srgb = lambda a: np.where(a <= .0031308, a * 12.92, 1.055 * np.clip(a, 0, 1) ** (1 / 2.4) - .055)
rd = lambda n, k, N=2048: cv2.resize(cv2.imread(f'{S}/{n}_{k}.jpg')[:, :, ::-1], (N, N), interpolation=cv2.INTER_AREA).astype('f4') / 255
def even(c, keep=.5, contrast=1., flat=0):
    """linear mean 0.5; keep: how much of the scan's own hue stays; flat: take out big blotches"""
    c = lin(c)
    if flat:
        N = c.shape[0]; q = np.tile(cv2.resize(c, (128, 128), interpolation=cv2.INTER_AREA), (3, 3, 1)); b = cv2.resize(cv2.GaussianBlur(q, (0, 0), 13)[128:256, 128:256], (N, N), interpolation=cv2.INTER_CUBIC); c = c / (1 + flat * (b / b.mean((0, 1)) - 1))
    L = c @ np.array([.2126, .7152, .0722], 'f4'); m = c.mean((0, 1)); own = c / m * L.mean(); c = L[..., None] * (1 - keep) + own * keep
    c = c / c.mean((0, 1)); return .5 * np.clip(c, 1e-3, None) ** contrast
def height_normal(h, metres_per_px, depth):
    g = lambda a, ax: (np.roll(a, -1, ax) - np.roll(a, 1, ax)) / 2
    x, y = -g(h, 1) * depth / metres_per_px, -g(h, 0) * depth / metres_per_px; l = np.sqrt(x * x + y * y + 1); return np.stack([x / l * .5 + .5, -y / l * .5 + .5, np.full_like(x, 1)], -1)
def save(name, col, nor, rough):
    if ONLY and name not in ONLY: return
    if rough.ndim == 3: rough = rough[..., 0]
    k = col.mean((0, 1)) / .5; col = np.clip(srgb(np.clip(col / k, 0, 1)), 0, 1)
    p = np.stack([nor[..., 0], nor[..., 1], rough], -1)
    for d, n in (('fine', 2048), ('small', 1024)):
        a, b = [(np.clip(cv2.resize(q.astype('f4'), (n, n), interpolation=cv2.INTER_AREA), 0, 1) * 255 + .5).astype('u1')[:, :, ::-1] for q in (col, p)]
        cv2.imwrite(f'{O}/{d}/{name}.webp', a, [cv2.IMWRITE_WEBP_QUALITY, 82]); cv2.imwrite(f'{O}/{d}/{name}_n.webp', b, [cv2.IMWRITE_WEBP_QUALITY, 86])
    print(name)
def noise(N, fx, fy, oct=5, fall=.55):
    out = np.zeros((N, N), 'f4')
    for o in range(oct):
        a, b = fx * 2 ** o, fy * 2 ** o
        if max(a, b) > N: break
        g = rng.standard_normal((b, a)).astype('f4'); g = np.pad(g, 2, mode='wrap'); big = cv2.resize(g, None, fx=N / a, fy=N / b, interpolation=cv2.INTER_CUBIC); x, y = round(2 * N / a), round(2 * N / b); out += big[y:y + N, x:x + N] * fall ** o
    return out / out.std()
# plain scans
for out, src, keep, con, flat in (('plaster', 'painted_plaster_wall', .6, 1.1, .6), ('timber', 'rough_wood', .25, .95, .7), ('smooth', 'fine_grained_wood', .3, .8, .8), ('boards', 'weathered_planks', .3, .9, .5), ('slab', 'large_grey_tiles', .8, 1., .3), ('ashlar', 'large_sandstone_blocks_01', .7, .95, .4), ('thatch', 'thatch_roof_angled', .4, .9, .5), ('bark', 'chinese_cedar_bark', .6, 1., .6), ('mat', 'hessian_230', .5, 1., .6), ('linen', 'rough_linen', 0, 1., .8), ('grass', 'grass_ground', 1., 1., .3), ('dirt', 'dirt_floor', .6, 1., .5), ('gravel', 'brown_mud_dry', .8, .95, .5), ('clay', 'clay_plaster', .5, 1.2, .5)):
    if not ONLY or out in ONLY: save(out, even(rd(src, 'd'), keep, con, flat), rd(src, 'n'), rd(src, 'r'))
# rammed earth: 4 m of layers, each 8 to 11 cm, pounded between boards
N = 2048; M = 4 / N
edges = [0.]
while edges[-1] < 4 - .13: edges.append(edges[-1] + rng.uniform(.075, .115))
edges = np.array(edges) * 4 / (edges[-1] + .09)
Y, X = np.mgrid[0:N, 0:N].astype('f4') * M
wave = Y + .012 * noise(N, 3, 2, 4) + .004 * noise(N, 24, 12, 3)
w = np.mod(wave, 4); i = np.clip(np.searchsorted(edges, w, 'right') - 1, 0, len(edges) - 1); lo = edges[i]; hi = np.append(edges, 4)[i + 1]; t = (w - lo) / (hi - lo)
tone = rng.normal(0, 1, len(edges))[i]
joint = np.exp(-((np.minimum(t, 1 - t) * (hi - lo)) / .007) ** 2); chip = np.clip(noise(N, 10, 30, 5) - .7, 0, 2)
grain = rd('dirt_floor', 'd').mean(-1); grain = (grain - cv2.resize(cv2.GaussianBlur(cv2.resize(grain, (256, 256), interpolation=cv2.INTER_AREA), (0, 0), 5), (2048, 2048))) / .08; gh = rd('clay_plaster', 'h')[..., 0]
h = .010 * np.sin(np.clip(t, 0, 1) * np.pi) ** .5 - .012 * joint * (1 + .6 * noise(N, 40, 40, 3)) - .012 * chip + .0035 * noise(N, 48, 96, 5) + .004 * (gh - gh.mean()) / gh.std() * .4
col = np.array([.50, .47, .43], 'f4') * (1 + .055 * tone + .05 * noise(N, 5, 9, 5) + .07 * grain.clip(-3, 3) * .6 - .34 * joint - .10 * chip)[..., None]
col *= 1 + np.stack([.02 * tone, 0 * tone, -.035 * tone], -1)
save('earth', col.clip(.02, 1.2), height_normal(h, M, 1.0), np.clip(.92 + .03 * noise(N, 20, 20, 3), .8, 1))
# hollow Han floor bricks, 2 m: squares of 40 cm with stamped lozenges and coins
n = 5; c = N // n; h = np.zeros((N, N), 'f4'); col = np.ones((N, N), 'f4'); Y, X = np.mgrid[0:N, 0:N] / (N / n); bx, by = np.floor(X).astype(int) % n, np.floor(Y).astype(int) % n; u, v = X % 1, Y % 1
e = np.minimum(np.minimum(u, 1 - u), np.minimum(v, 1 - v)); h -= .008 * np.clip(1 - e / .022, 0, 1); band = (e > .055) & (e < .075); h -= .0025 * band
g = 6; a, b = (u - .1) / .8 * g, (v - .1) / .8 * g; inside = e > .1; d = np.abs((a % 1) - .5) + np.abs((b % 1) - .5); rings = np.abs(d - .42) < .055; core = d < .14
kind = rng.integers(0, 3, (n, n))[by, bx]; r = np.hypot((a % 1) - .5, (b % 1) - .5); coin = (np.abs(r - .36) < .05) | ((np.abs((a % 1) - .5) < .11) & (np.abs((b % 1) - .5) < .11))
stamp = np.where(kind == 0, rings | core, np.where(kind == 1, coin, False)) & inside; soft = cv2.GaussianBlur(stamp.astype('f4'), (0, 0), 2); wear = np.clip(.75 + .4 * noise(N, 6, 6, 4), .1, 1); h += .0035 * soft * wear + .0012 * noise(N, 60, 60, 5)
col = 1 + .10 * rng.normal(0, 1, (n, n))[by, bx] + .05 * noise(N, 8, 8, 6) - .45 * np.clip(1 - e / .02, 0, 1) + .10 * soft * wear
save('brick', (.5 * col[..., None] * np.array([1.0, 1.0, 1.0])).clip(.02, 1).astype('f4'), height_normal(cv2.GaussianBlur(h.astype('f4'), (0, 0), 1), 2 / N, 1), np.clip(.8 + .05 * noise(N, 16, 16, 4) - .12 * wear * (e > .05), .5, 1))
# roof tile: along v one tile is 1/8 of the picture. u goes over the barrel
N = 1024; Y, X = np.mgrid[0:N, 0:N] / N; k = 8; row = np.floor(Y * k).astype(int) % k; t = (Y * k) % 1; tone = rng.normal(0, 1, (8, 16)); lane = (X * 4).astype(int) % 16
h = .012 * t + .0012 * noise(N, 30, 30, 5); lip = np.exp(-(np.minimum(t, 1 - t) / .035) ** 2); lichen = np.clip(noise(N, 9, 9, 6) - 1.1, 0, 1)
c = .5 * (1 + .13 * tone[row, lane] + .07 * noise(N, 10, 10, 6) - .5 * lip) ; c = np.stack([c * (1 + .10 * lichen), c * (1 + .12 * lichen), c * (1 - .04 * lichen)], -1); up = lambda a: cv2.resize(a.astype('f4'), (2048, 2048))
save('tile', up(c.clip(.02, 1)), up(height_normal(h.astype('f4'), 2.4 / N, 1)), up(np.clip(.86 + .04 * noise(N, 30, 30, 3), .7, 1)))
