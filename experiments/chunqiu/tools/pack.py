# pack.py RAW.bin LIGHT.json OUT : the worked-out light as lossless pictures, whole and at half the fineness for phones.
# Pictures 0, 1, 2 hold the colours of the three volumes, picture 3 their fourth values; layers lie side by side, 7 in a row.
import json, os, sys
import numpy as np
from PIL import Image
raw, info, out = sys.argv[1:4]
info = json.load(open(info)); X, Y, Z = info['n']; os.makedirs(out, exist_ok=True)
a = np.fromfile(raw, np.uint8).reshape(3, Z, Y, X, 4)
def save(a, name, cell):
    z, y, x = a.shape[1:4]; rows = -(-z // 7)
    for i in range(4):
        v = a[i, ..., :3] if i < 3 else np.moveaxis(a[..., 3], 0, -1)
        im = np.zeros((rows * y, 7 * x, 3), np.uint8)
        for k in range(z): im[k // 7 * y:k // 7 * y + y, k % 7 * x:k % 7 * x + x] = v[k]
        Image.fromarray(im).save(f'{out}/{name}{i}.webp', lossless=True, quality=60, method=4)
    json.dump({'min': info['min'], 'n': [x, y, z], 'cell': cell}, open(f'{out}/{name}.json', 'w'))
save(a, 'fine', info['cell'])
h = a[:, :Z // 2 * 2, :Y // 2 * 2, :X // 2 * 2].reshape(3, Z // 2, 2, Y // 2, 2, X // 2, 2, 4).mean((2, 4, 6)).astype(np.uint8)
save(h, 'small', info['cell'] * 2)
