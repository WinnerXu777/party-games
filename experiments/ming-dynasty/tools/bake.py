#!/usr/bin/env python3
"""bake.py RAW SKY OUT: turns CC0 pictures from Poly Haven into this city's small texture set.
Each surface becomes two pictures: NAME_c.jpg (colour around the middle, so a part's own tint decides the hue) and
NAME_n.jpg (red, green: the slope; blue: roughness). Skies are cut at the horizon, so no byte is spent below it."""
import sys, numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
raw, sky, out = sys.argv[1:4]
# name: (source, how much of its own hue stays, how flat the large patches get, contrast, size, turn)
SETS = {
 'brick':  ('castle_brick_07', .10, .55, .80, 1024, 0),
 'pave':   ('large_grey_tiles', .55, .50, 1.0, 1024, 0),
 'marble': ('marble_01', .15, .3, 1.5, 1024, 0),
 'plaster':('white_plaster_rough_02', .10, .75, .42, 1024, 0),
 'plank':  ('wood_planks_grey', .5, .3, 1.0, 1024, 0),
 'grain':  ('rosewood_veneer1', .15, .7, .8, 512, 0),
 'rock':   ('marble_rock_01', .4, .5, .8, 1024, 0),
 'bark':   ('bark_brown_02', .4, .6, .9, 512, 0),
 'earth':  ('forrest_ground_01', .8, .7, .9, 768, 0),
 'grass':  ('leafy_grass', .8, .6, .9, 768, 0),
}
lin = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
srgb = lambda a: np.where(a <= .0031308, a * 12.92, 1.055 * np.clip(a, 0, None) ** (1 / 2.4) - .055)
for name, (src, hue, flat, con, n, _) in SETS.items():
    d = Image.open(f'{raw}/{src}_d.jpg').convert('RGB').resize((n, n), Image.LANCZOS)
    a = lin(np.asarray(d) / 255.); L = a @ [.2126, .7152, .0722]
    t = Image.fromarray(np.tile(L, (3, 3)).astype('f')).resize((15, 15), Image.BOX).resize((3 * n, 3 * n), Image.BICUBIC)
    low = np.asarray(t)[n:2 * n, n:2 * n]; k = (L.mean() / low) ** flat
    a = a * k[..., None]; L = L * k; g = (L / L.mean()) ** con; g /= g.mean()
    rat = a / a.reshape(-1, 3).mean(0) / (L / L.mean())[..., None].clip(1e-3)
    c = g[..., None] * (1 + (rat - 1) * hue)
    Image.fromarray((srgb(np.clip(c * .4, 0, 1)) * 255).round().astype('u1')).save(f'{out}/{name}_c.jpg', quality=80, optimize=True)
    nn = np.asarray(Image.open(f'{raw}/{src}_n.jpg').convert('RGB').resize((n, n), Image.LANCZOS)).copy()
    r = np.asarray(Image.open(f'{raw}/{src}_r.jpg').convert('L').resize((n, n), Image.LANCZOS)); nn[..., 2] = r
    Image.fromarray(nn).save(f'{out}/{name}_n.jpg', quality=80, subsampling=0, optimize=True)
for name, src in {'day': 'kloofendal_48d_partly_cloudy_puresky', 'evening': 'kloppenheim_06_puresky', 'night': 'qwantani_moonrise_puresky'}.items():
    im = Image.open(f'{sky}/{src}.jpg').convert('RGB'); w, h = im.size; im = im.crop((0, 0, w, int(h * .52)))
    im.resize((4096, int(4096 * im.height / w)), Image.LANCZOS).save(f'{out}/../sky/{name}.jpg', quality=82 if name != 'night' else 78, optimize=True)
    s = np.asarray(im.resize((512, int(512 * im.height / w)), Image.BOX)).sum(2); i = np.unravel_index(s.argmax(), s.shape); b = s >= s.max() - 6; ys, xs = np.nonzero(b); print(name, 'sun u %.4f height %.1f deg' % (xs.mean() / 512, 90 - ys.mean() / (s.shape[0]) * 93.6))
