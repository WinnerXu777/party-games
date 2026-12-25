"""The night sky over the yard: a low moon in thin cloud, a few stars, and the roofs and trees of the manor beyond the walls.   python sky.py sky_moon.webp
Stored as live.js reads it: north in the middle, square root of the light."""
import sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
W, H = 2048, 1024; MOON = np.array([-0.416, 0.399, -0.817]); MOON = MOON / np.linalg.norm(MOON); rng = np.random.default_rng(11)
lon = ((np.arange(W) + .5) / W - .5) * 2 * np.pi; lat = (.5 - (np.arange(H) + .5) / H) * np.pi; cl, sl = np.cos(lat)[:, None], np.sin(lat)[:, None]; d = np.dstack([np.sin(lon) * cl, np.broadcast_to(sl, (H, W)), -np.cos(lon) * cl]); m = np.clip(d @ MOON, -1, 1); a = np.degrees(np.arccos(m)); up = np.clip(d[..., 1], 0, 1)
def cloud(seed):                                                     # noise on the sphere itself, so that nothing shows where the picture closes
    r = np.random.default_rng(seed); out = 0; q = d * np.array([1.0, 3.2, 1.0])
    for o in range(6):
        f = 2.0 * 2 ** o; g = r.random((64, 64, 64)).astype(np.float32); p = q * f + r.random(3) * 64; i = np.floor(p).astype(int); t = p - i; t = t * t * (3 - 2 * t); v = 0
        for c in range(8): b = [(c >> k) & 1 for k in range(3)]; v = v + g[tuple((i[..., k] + b[k]) % 64 for k in range(3))] * np.prod([t[..., k] if b[k] else 1 - t[..., k] for k in range(3)], axis=0)
        out = out + v * .55 ** o
    return out / sum(.55 ** o for o in range(6))
c = np.clip((cloud(5) - .46) / .22, 0, 1) ** 1.4; sky = np.array([.0052, .0072, .0120]) * (1.6 - up)[..., None]; near = np.exp(-a / 5.0) * .09 + np.exp(-a / 22.0) * .016
sky = sky + near[..., None] * np.array([.75, .88, 1.0]) * (.35 + .9 * c)[..., None] + c[..., None] * np.array([.004, .0052, .0078]); disc = np.clip((.62 - a) / .06, 0, 1) * (1 - .55 * c); sky = sky + disc[..., None] * np.array([1.0, .97, .88]) * 1.1
s = np.zeros((H, W)); n = 1500; y = (np.arccos(rng.random(n)) / np.pi * H).astype(int); s[np.clip(y, 0, H - 1), rng.integers(0, W, n)] = rng.random(n) ** 7 * .30; sky = sky + (gaussian_filter(s, .42) * (1 - c) ** 3)[..., None]
f = Image.new("L", (W * 2, H * 2), 0); g = ImageDraw.Draw(f); at = lambda az, el: ((az / 360 + .5) * W * 2, (.5 - el / 180) * H * 2)
def roof(az, w, el, h):                                              # a hall seen from afar: swept eaves and a straight ridge
    u = np.linspace(-1, 1, 41); eave = [at(az + x * w, el + 1.6 * abs(x) ** 5 * h / 4) for x in u]; ridge = [at(az + x * w * .62, el + h + .5 * abs(x) ** 6) for x in u[::-1]]; g.polygon(eave + ridge, fill=255); g.rectangle([*at(az - w * .8, el), *at(az + w * .8, -4)], fill=255)
for r in ((38, 13, 9, 5), (62, 9, 7, 4), (-58, 15, 10, 6), (-88, 10, 8, 4), (150, 20, 17, 8), (-150, 14, 11, 6)): roof(*r)
for az in np.arange(-180, 180, .8):                                 # tree tops
    top = 7 + 3.2 * np.sin(az * .09) + 2.0 * np.sin(az * .31 + 1) + rng.random() * 1.6
    for _ in range(9): x, y0 = at(az + rng.normal() * .9, top - rng.random() * 5); q = 4 + rng.random() * 9; g.ellipse([x - q, y0 - q * .7, x + q, y0 + q * .7], fill=235)
    g.rectangle([*at(az - .5, top - 4), *at(az + .5, -4)], fill=255)
k = np.asarray(f.resize((W, H), Image.LANCZOS), np.float32) / 255; sky = sky * (1 - k[..., None]) + k[..., None] * (np.array([.0016, .0021, .0031]) + near[..., None] * .05); sky[lat < -.02] = np.array([.0012, .0015, .0022])
top = .14; Image.fromarray((np.sqrt(np.clip(sky / top, 0, 1)) * 255 + .5).astype(np.uint8)).save(sys.argv[1], quality=88); print("top", top)
