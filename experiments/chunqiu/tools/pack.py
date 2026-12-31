# pack.py RAW.bin LIGHT.json OUT [i_j ...] : the worked-out light as lossless pictures in tiles of 124 x 104 cells (49.6 x 41.6 m), each tile in four pictures; the same at half the
# fineness for phones; and the rough light of the whole town, which is loaded first. With names of tiles only those are written anew, and the rough light is mended there.
# Pictures 0, 1, 2 hold the colours of the three volumes, picture 3 their fourth values; layers lie side by side, 7 in a row.
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
raw, info, out = sys.argv[1:4]; only = set(sys.argv[4:])
info = json.load(open(info)); X, Y, Z = info['n']; TX, TY = 124, 104; os.makedirs(out, exist_ok=True)
a = np.memmap(raw, np.uint8, 'r').reshape(3, Z, Y, X, 4)
def save(job):
    a, name = job; z, y, x = a.shape[1:4]; rows = -(-z // 7)
    for i in range(4):
        v = a[i, ..., :3] if i < 3 else np.moveaxis(a[..., 3], 0, -1)
        im = np.zeros((rows * y, 7 * x, 3), np.uint8)
        for k in range(z): im[k // 7 * y:k // 7 * y + y, k % 7 * x:k % 7 * x + x] = v[k]
        Image.fromarray(im).save(f'{out}/{name}_{i}.webp', lossless=True, quality=60, method=4)
def less(a, k):
    z, y, x = [-(-n // k) for n in a.shape[1:4]]; p = np.pad(a, ((0, 0), *[(0, m * k - n) for m, n in zip((z, y, x), a.shape[1:4])], (0, 0)), mode='edge')
    return p.reshape(3, z, k, y, k, x, k, 4).mean((2, 4, 6)).astype(np.uint8)
def rough_now():
    z, y, x = -(-Z // 4), Y // 4, X // 4; r = np.zeros((3, z, y, x, 4), np.uint8)
    for i in range(4):
        im = np.asarray(Image.open(f'{out}/rough_{i}.webp').convert('RGB'))
        for k in range(z):
            v = im[k // 7 * y:k // 7 * y + y, k % 7 * x:k % 7 * x + x]
            if i < 3: r[i, k, ..., :3] = v
            else: r[:, k, ..., 3] = np.moveaxis(v, -1, 0)
    return r
tiles = [(i, j) for j in range(-(-Y // TY)) for i in range(-(-X // TX))]; jobs = []; rough = rough_now() if only else less(a, 4)
for i, j in tiles:
    if only and f'{i}_{j}' not in only: continue
    t = np.array(a[:, :, j * TY:(j + 1) * TY, i * TX:(i + 1) * TX]); jobs += [(t, f'fine_{i}_{j}'), (less(t, 2), f'small_{i}_{j}')]
    if only: q = less(t, 4); rough[:, :, j * TY // 4:j * TY // 4 + q.shape[2], i * TX // 4:i * TX // 4 + q.shape[3]] = q
jobs.append((rough, 'rough'))
with ThreadPoolExecutor(4) as p: list(p.map(save, jobs))
json.dump({'fine': {'min': info['min'], 'n': [X, Y, Z], 'cell': info['cell'], 'tile': [TX, TY], 'rough': 4, 'tiles': tiles}, 'small': {'min': info['min'], 'n': [X // 2, Y // 2, -(-Z // 2)], 'cell': info['cell'] * 2, 'tile': [TX // 2, TY // 2], 'rough': 2, 'tiles': tiles}}, open(f'{out}/town.json', 'w'))
