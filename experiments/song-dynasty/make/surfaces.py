"""Makes the surface pictures and skies of the Song city from Poly Haven scans (CC0).
surfaces.py SCANS HDRS OUT [names]. With SIZE=1536 and 2k scans it makes art/surfaces-fine for computers. Colours are divided by their mean, so a part's own tint decides its colour."""
import os, sys, cv2, numpy as np
from PIL import Image
scans, hdrs, out = sys.argv[1:4]
# layer order is the order in kit.js: name, scan, saturation kept, contrast, turn a quarter
LAYERS = [('wood','rough_wood',.35,1.0,0),('lacquer','fine_grained_wood',.3,.8,0),('planks','weathered_planks',.4,1.0,0),('plaster','grey_plaster_02',.8,.75,0),
 ('brick','castle_brick_02_white',.25,.75,0),('paving','short_bricks_floor',.3,.8,0),('slab','large_grey_tiles',.6,1.0,0),('earth','park_dirt',.6,1.0,0),
 ('rock','rock_face_03',.25,1.1,0),('roof',None,0,1,0),('thatch','thatch_roof_angled',.5,1.1,0),('linen','rough_linen',0,1.0,0),
 ('turf','grass_ground',1.0,1.0,0),('bark','pine_bark',.25,1.0,0),('clay','beige_wall_001',.5,1.0,0),('mat','bamboo_wall',.6,1.0,0)]
N = int(os.environ.get('SIZE', 1024)); INTO = 'surfaces' if N == 1024 else 'surfaces-fine'; os.makedirs(f'{out}/{INTO}', exist_ok=True)
rd = lambda p: cv2.resize(cv2.imread(p), (N, N))[..., ::-1].astype('f4') / 255
rng = np.random.default_rng(7)
def noise(n, beta):
    f = np.fft.fft2(rng.normal(size=(n, n))); k = np.hypot(np.fft.fftfreq(n)[:, None], np.fft.fftfreq(n)[None]); k[0, 0] = 1
    z = np.real(np.fft.ifft2(f / k ** beta)); return (z - z.mean()) / z.std()
def roof():
    """grey fired tile, 4 lanes wide and 8 tiles high; each tile ends in a step"""
    y, x = np.mgrid[0:N, 0:N] / N; v = (y * 8) % 1; lane = (x * 4).astype(int); row = (y * 8).astype(int)
    r = rng.random((8, 4)); tone = .82 + .36 * r[row, lane]
    fine, wide = noise(N, .9), noise(N, 1.6)
    h = (1 - v) * .9 + .05 * fine
    c = tone * (1 + .07 * fine + .1 * wide) * (1 - .6 * np.exp(-((1 - v) / .06) ** 2)) * (1 + .12 * np.exp(-(v / .05) ** 2))
    lichen = np.clip(noise(N, 1.3) - 1.5, 0, 1)[..., None]
    col = c[..., None] * np.array([.5, .5, .5]); col = col * (1 - lichen * .6) + lichen * .6 * np.array([.62, .63, .5])
    H = cv2.GaussianBlur(h.astype('f4'), (0, 0), 1.6); gx, gy = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) * 5, (np.roll(H, -1, 0) - np.roll(H, 1, 0)) * 5
    n = np.dstack([-gx, gy, np.ones_like(gx)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    return col, n * .5 + .5, np.clip(.78 + .07 * fine, 0, 1)
for i, (name, scan, sat, con, q) in enumerate(LAYERS):
    if len(sys.argv) > 4 and name not in sys.argv[4:]: continue
    if scan is None: col, nor, rgh = roof()
    else:
        col, nor, rgh, ao = [rd(f'{scans}/{scan}_{s}.jpg') for s in ('col', 'nor', 'rgh', 'ao')]; rgh = rgh.mean(2)
        lin = col ** 2.2 * (.35 + .65 * ao); flat = cv2.resize(cv2.GaussianBlur(np.tile(cv2.resize(lin, (64, 64), interpolation=cv2.INTER_AREA), (3, 3, 1)), (0, 0), 10), (3 * N, 3 * N))[N:2*N, N:2*N]
        lin = lin / flat * flat.mean((0, 1)) ; m = lin.mean((0, 1)); lin = lin / m
        g = lin.mean(2, keepdims=True); lin = g + (lin - g) * sat; lin = np.maximum(lin, 1e-3) ** con; lin /= lin.mean()
        col = np.clip(lin * .30, 0, 1) ** (1 / 2.2)          # the mean is 0.30 in linear light
    Image.fromarray((np.clip(col, 0, 1) * 255).astype('u1')).save(f'{out}/{INTO}/{i:02d}_{name}_col.webp', quality=80, method=6)
    Image.fromarray((np.clip(np.dstack([nor[..., 0], nor[..., 1], rgh]), 0, 1) * 255).astype('u1')).save(f'{out}/{INTO}/{i:02d}_{name}_nor.webp', quality=82, method=6)
for name, src, mean in () if len(sys.argv) > 4 or N > 1024 else (('day','kloofendal_48d_partly_cloudy_puresky',.42),('evening','kloppenheim_06_puresky',.36),('night','qwantani_moonrise_puresky',.10)):
    a = cv2.imread(f'{hdrs}/{src}.hdr', -1)[..., ::-1][:1120]; k = mean / np.median(a.mean(2)[200:950]); a = a * k
    if name == 'night': a = np.minimum(a, 6)
    c = np.sqrt(np.clip(a / (a + 1), 0, .985)); Image.fromarray((c * 255 + rng.random(c.shape)).clip(0, 255).astype('u1')).save(f'{out}/sky/{name}.webp', quality=95, method=6)
