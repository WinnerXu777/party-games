# pack.py RAW.bin LIGHT.json OUT : the worked-out light as lossless pictures in tiles of 124 x 104 cells (49.6 x 41.6 m), each tile in four pictures; the same at half the fineness for phones;
# and the rough light of the whole town, which is loaded first. If light.cpp was given only a part of the town, just the cells of that part are changed in the tiles that are there already.
# Pictures 0, 1, 2 hold the colours of the three volumes, picture 3 their fourth values; layers lie side by side, 7 in a row.
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
raw, info, out = sys.argv[1:4]
info = json.load(open(info)); X, Y, Z = info['n']; TX, TY = 124, 104; os.makedirs(out, exist_ok=True)
part = info.get('part'); cut = part and [min(n, max(0, round((v - m) / info['cell']))) for v, m, n in zip(part, info['min'][:2] * 2, (X, Y, X, Y))]      # the part in cells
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
def read(name, z, y, x):
    r = np.zeros((3, z, y, x, 4), np.uint8)
    for i in range(4):
        im = np.asarray(Image.open(f'{out}/{name}_{i}.webp').convert('RGB'))
        for k in range(z):
            v = im[k // 7 * y:k // 7 * y + y, k % 7 * x:k % 7 * x + x]
            if i < 3: r[i, k, ..., :3] = v
            else: r[:, k, ..., 3] = np.moveaxis(v, -1, 0)
    return r
tiles = [(i, j) for j in range(-(-Y // TY)) for i in range(-(-X // TX))]; jobs = []; rough = read('rough', -(-Z // 4), Y // 4, X // 4) if part else less(a, 4)
for i, j in tiles:
    x, y = i * TX, j * TY; t = np.array(a[:, :, y:y + TY, x:x + TX])
    if part:
        x0, y0, x1, y1 = max(cut[0] - x, 0), max(cut[1] - y, 0), min(cut[2] - x, TX), min(cut[3] - y, TY)
        if x0 >= x1 or y0 >= y1: continue
        new = t; t = read(f'fine_{i}_{j}', *t.shape[1:4]); t[:, :, y0:y1, x0:x1] = new[:, :, y0:y1, x0:x1]; q = less(t, 4); rough[:, :, y // 4:y // 4 + q.shape[2], x // 4:x // 4 + q.shape[3]] = q
    jobs += [(t, f'fine_{i}_{j}'), (less(t, 2), f'small_{i}_{j}')]
jobs.append((rough, 'rough'))
with ThreadPoolExecutor(4) as p: list(p.map(save, jobs))
json.dump({'fine': {'min': info['min'], 'n': [X, Y, Z], 'cell': info['cell'], 'tile': [TX, TY], 'rough': 4, 'tiles': tiles}, 'small': {'min': info['min'], 'n': [X // 2, Y // 2, -(-Z // 2)], 'cell': info['cell'] * 2, 'tile': [TX // 2, TY // 2], 'rough': 2, 'tiles': tiles}}, open(f'{out}/town.json', 'w'))
