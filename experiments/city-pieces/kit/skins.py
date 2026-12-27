"""The skins that these pieces need beside those of the sample: python skins.py SCANS OUT [sheet ...]   (first sample/skins.py SCANS OUT for timber, board, stone, tile, mud)
clean: lime plaster kept well (firewalls). poor: clay plaster over mud brick, much of it gone. brick: the face of a grey brick."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../sample'))
from walls import *
from concurrent.futures import ProcessPoolExecutor
SHEETS = [dict(name='clean', width=5.2, high=8.9, seed=31, ground=0.6, wetx=[(0.5, 7.0, 0.5), (2.9, 8.6, 0.5), (4.4, 8.6, 0.4)], bare=-1.1, dirty=0.6, firm=3.0),
          dict(name='poor', width=8.0, high=2.8, seed=47, ground=0.45, wetx=[(0.6, 2.8, 0.8), (3.1, 2.8, 0.9), (4.9, 1.2, 0.8), (7.2, 2.8, 1.0)], bare=0.22, tone=(0.80, 0.66, 0.47), under=(1.4, 1.08, 0.75), core=(0.60, 0.46, 0.33))]
if __name__ == '__main__':
    c = lin(img('concrete_floor_02_diff')); g = c.mean(2, keepdims=True); c = (g * 0.75 + 0.25 * g.mean() + (c - g) * 0.12) * np.float32([0.93, 1.0, 1.05]) * 1.15; put = lambda a, k: Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save(f'{OUT}/brick_{k}.jpg', quality=88)
    a = img('concrete_floor_02_arm').copy(); a[..., 1] = 0.7 + 0.28 * a[..., 1]; a[..., 2] = 0; put(srgb(c)[::2, ::2], 'col'); put(img('concrete_floor_02_nor')[::2, ::2], 'nor'); put(a[::2, ::2], 'arm')
    only = sys.argv[3:]
    with ProcessPoolExecutor(2) as p: [f.result() for f in [p.submit(sheet, **j) for j in SHEETS if not only or j['name'] in only]]
