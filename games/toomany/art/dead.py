"""The dead skin of the Stand-In (src/dead.js), painted over Caleb's two skins: the calm one (a) and the one drawn over the bone (b).   python dead.py
Reads people/v2/stand_in_face_{a,b}_{c,n}.webp, writes img/dead-{a,b}.webp (color) and img/dead-{a,b}-n.webp (slopes, and how dull)"""
import os
import numpy as np
from PIL import Image

HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); N = 1024; rng = np.random.default_rng(13)
Y, X = np.mgrid[0:N, 0:N] / N                                                                       # the sheet: the face from the front, forehead at the top
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(fx, fy, octaves=5):
    out = np.zeros((N, N)); amp = 1; total = 0
    for o in range(octaves):
        w, h = max(2, int(fx * 2 ** o)), max(2, int(fy * 2 ** o)); out += amp * np.asarray(Image.fromarray((rng.random((h, w)) * 255).astype(np.uint8)).resize((N, N), Image.BICUBIC), float) / 255; total += amp; amp *= .55
    return out / total
line = lambda f, w: np.exp(-((f - .5) / w) ** 2)
hexc = lambda s: np.array([int(s[i:i + 2], 16) / 255 for i in (1, 3, 5)])
def over(c, col, k): k = np.clip(k, 0, 1)[..., None]; return c * (1 - k) + hexc(col) * k

EYES = [(.362, .272), (.638, .272)]                                                                 # where the two holes are
def holes(rx, ry): return np.minimum(*[np.hypot((X - x + .10 * (Y - y) * s) / rx, (Y - y) / ry) for (x, y), s in zip(EYES, (1, -1))])

big, mid, fine, warp = noise(5, 5), noise(18, 18), noise(90, 90, 3), noise(9, 9)
veins = np.clip(line(noise(9, 9, 5), .010) + .8 * line(noise(17, 17, 4), .012), 0, 1); wrinkles = line(noise(22, 60, 4), .03)
runs = np.zeros((N, N))                                                                              # what has run out of the eyes and dried
for x, y in EYES:
    for i in range(12):
        x0 = x + rng.normal(0, .034); w = rng.uniform(.0015, .0045); end = y + rng.uniform(.04, .16) if i > 3 else rng.uniform(.25, .60); path = x0 + .016 * (noise(2, 7, 2) - .5) * (Y - y) * 6; runs = np.maximum(runs, np.exp(-((X - path) / w) ** 2) * step(y - .01, y + .01, Y) * (1 - step(end - .10, end, Y)) * rng.uniform(.55, 1))
spots, yellow, violet, green, where, damp = noise(34, 34, 4), noise(5, 7), noise(6, 5), noise(4, 6), noise(5, 5), noise(12, 12)
for k in "ab":
    src = np.asarray(Image.open(f"{HERE}/people/v2/stand_in_face_{k}_c.webp").convert("RGB").resize((N, N), Image.LANCZOS), float) / 255; g = src.mean(-1, keepdims=True); hair = step(.42, .20, g[..., 0]) * step(.32, .20, Y)
    c = np.ones((N, N, 3)) * hexc("#8b8b80"); c *= (.78 + .40 * (big - .5) + .34 * (mid - .5) + .22 * (fine - .5) + .9 * (np.clip(g[..., 0], .5, .75) - .64) * (k == "a"))[..., None]
    c = over(c, "#5d6864", .50 * step(.44, .72, green)); c = over(c, "#6b5a62", .45 * step(.48, .74, violet)); c = over(c, "#85795a", .30 * step(.50, .74, yellow))
    c = over(c, "#33303c", .55 * veins * step(.42, .62, where)); c = over(c, "#2c2420", .35 * step(.62, .78, spots))                     # it lay in the damp: lividity, veins, mould
    if k == "b": c *= (.55 + .62 * np.clip(g / .72, 0, 1.12)); wet = step(.62, .30, g[..., 0]) * step(.34, .40, Y); c = over(c, "#2a0b0b", .75 * wet * (1 - hair))      # drawn over the bone: raw where it is thin
    d = holes(.115, .062); e = d + .55 * (warp - .5) + .22 * (mid - .5); c = over(c, "#33262b", .80 * step(2.1, .85, e)); c = over(c, "#0b0506", .97 * step(1.12, .82, e)); c = over(c, "#3a1614", .25 * np.exp(-((e - 1.10) / .10) ** 2))
    c = over(c, "#0c0606", .80 * runs); sunk = np.exp(-(((np.abs(X - .5) - .235) / .055) ** 2 + ((Y - .56) / .13) ** 2)); c *= (1 - .55 * sunk)[..., None]; c = over(c, "#0a0808", hair)
    c *= (1 - .30 * step(.60, .95, Y))[..., None]; Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)).save(f"{HERE}/img/dead-{k}.webp", quality=82, method=6)
    n = np.asarray(Image.open(f"{HERE}/people/v2/stand_in_face_{k}_n.webp").convert("RGB").resize((N, N), Image.LANCZOS), float) / 255
    h = .5 * veins + .8 * mid + .25 * fine - .7 * wrinkles - 1.0 * runs * .3 - 1.6 * step(1.2, .8, e); gy, gx = np.gradient(h)
    n[..., 0] = np.clip(n[..., 0] - gx * 1.1, 0, 1); n[..., 1] = np.clip(n[..., 1] + gy * 1.1, 0, 1); n[..., 2] = np.clip(.62 - .34 * step(.45, .62, damp) - .30 * runs - .20 * step(1.6, .9, e) + .10 * (fine - .5), .14, 1); Image.fromarray((n * 255).astype(np.uint8)).save(f"{HERE}/img/dead-{k}-n.webp", quality=62, method=6)
