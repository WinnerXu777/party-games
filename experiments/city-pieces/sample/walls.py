"""The plaster sheets of a house: old white plaster over grey brick, broken away where water runs and where the wall is damp.
   python walls.py SCANS OUT        SCANS: 2K scans from Poly Haven (scans.py). Makes OUT/<sheet>_{col,nor,arm}.jpg and OUT/<sheet>_h.npy (height in metres, for the mesh)
A sheet belongs to one piece of wall and never repeats. One picture point is 2 mm (4K for 8 m)."""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as blur, zoom, map_coordinates
Image.MAX_IMAGE_PIXELS = None
SCANS, OUT = sys.argv[1:3]; PX = 0.002
img = lambda n: np.asarray(Image.open(f'{SCANS}/{n}.jpg').convert('RGB'), np.float32) / 255
lin = lambda c: np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4).astype(np.float32); srgb = lambda c: np.where(c <= 0.0031308, c * 12.92, 1.055 * np.clip(c, 0, 1) ** (1 / 2.4) - 0.055)
def tiled(a, H, W, repeat, off=(0, 0)):                  # a scan laid over H x W points, one copy covers `repeat` metres
    k = a.shape[0] * PX / repeat; y = ((np.arange(H) * k + off[0] * a.shape[0]) % a.shape[0]).astype(np.int32); x = ((np.arange(W) * k + off[1] * a.shape[1]) % a.shape[1]).astype(np.int32); return a[y][:, x]
def noise(rng, H, W, size, stretch=1.0):                 # soft spots of about `size` metres; stretch: longer downwards
    h, w = int(H * PX / size / stretch) + 4, int(W * PX / size) + 4; g = rng.random((h, w), np.float32); z = zoom(g, (H / (h - 3), W / (w - 3)), order=3)[:H, :W]; return (z - z.mean()) / z.std()
def broken(rng, scan, H, W, repeat):                     # three copies of a scan, turned over and moved, that take turns in soft patches: so its marks do not come back in rows
    out = None; best = None
    for i, k in enumerate((1.0, 0.87, 1.16)):
        n = noise(rng, H, W, 0.75) + 0.25 * noise(rng, H, W, 0.12); o = rng.random(2); f = [a[::-1] if i == 1 else a[:, ::-1] if i == 2 else a for a in scan]; t = [tiled(a, H, W, repeat * k, o) for a in f]
        if out is None: out, best = t, n
        else: w = smooth(-0.07, 0.07, n - best); out = [a * (1 - (w[..., None] if a.ndim == 3 else w)) + b * (w[..., None] if a.ndim == 3 else w) for a, b in zip(out, t)]; best = np.maximum(best, n)
    return out
def smooth(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
S = {k: (lin(img(k + '_diff')), img(k + '_arm'), img(k + '_disp')[..., 0]) for k in ('white_rough_plaster', 'worn_brick_wall', 'concrete_floor_02')}

def sheet(name, width, high, seed, ground, wetx=(), bare=0.0, tone=(1.0, 0.975, 0.925), under=(1.95, 1.78, 1.5), core=(0.62, 0.59, 0.53), dirty=1.0, firm=0.0):
    """firm: how much more of the coat holds than usual. ground: how high the foot of this sheet lies over the street (damp climbs about 1 m). wetx: [(x, y, strength)], where water runs down from, in metres from the left and from the foot"""
    rng = np.random.default_rng(seed); W, H = int(width / PX), int(high / PX); y = (H - np.arange(H, dtype=np.float32))[:, None] * PX; x = np.arange(W, dtype=np.float32)[None] * PX
    pc, pa, ph = broken(rng, S['white_rough_plaster'], H, W, 1.9); bc, ba, bh = (tiled(a, H, W, 1.55, rng.random(2)) for a in S['worn_brick_wall']); gc, _, gh = (tiled(a, H, W, 1.3, rng.random(2)) for a in S['concrete_floor_02'])
    whole = 0.88 * smooth(-0.75, 0.35, firm + noise(rng, H, W, 0.9) + 0.35 * noise(rng, H, W, 0.2))      # where the coat still holds: only its fine grain is left of the scan
    soft = np.dstack([blur(pc[::4, ::4, i], 14)[np.arange(H) // 4][:, np.arange(W) // 4] for i in range(3)]); bright = np.median(pc.reshape(-1, 3)[::50], 0) * 1.12; pc = pc * (1 - whole[..., None]) + (bright * (0.75 + 0.25 * soft / soft.mean()) + np.clip(pc - soft, -0.035, 0.035)) * whole[..., None]; pa = np.stack([pa[..., i] * (1 - whole) + np.clip(pa[..., i], 0.85, 1) * whole for i in range(3)], -1); ph = ph * (1 - whole) + (0.5 + np.clip(ph - 0.5, -0.12, 0.12)) * whole
    big, mid, small, fine = noise(rng, H, W, 1.1), noise(rng, H, W, 0.32), noise(rng, H, W, 0.09), noise(rng, H, W, 0.022)
    damp = np.exp(-np.maximum(0, y + ground) / 0.7); run = np.zeros((H, W), np.float32)
    streak = 0.6 * noise(rng, H, W, 0.05, 14) + 0.4 * noise(rng, H, W, 0.016, 30)
    for px, py, s in wetx: run += s * np.exp(-((x - px) / 0.16) ** 2) * smooth(0.0, 0.12, py - y) * np.exp(-(py - y) / 1.1)
    top = np.exp(-(high - y) / 0.35)
    # where the plaster is gone: an edge at 0, inside > 0
    hole = big * 0.55 + mid * 0.42 + small * 0.2 + fine * 0.07 + damp * 1.7 + run * 0.7 + bare - 1.42; edge = smooth(-0.02, 0.05, hole)
    coat = smooth(-0.26, -0.18, hole + 0.12 * small)      # round a hole the white coat has gone first and the grey undercoat shows
    white = np.clip(pc.mean(2, keepdims=True) * 0.35 + pc * 0.65, 0, 1); white = white * np.float32(tone) * 0.9; grey = gc.mean(2, keepdims=True); gone = (0.55 * grey + 0.45 * grey.mean()) * np.float32(under); brick = (bc * 0.5 + 0.5 * bc.mean(2, keepdims=True)) * np.float32(core)
    col = white * (1 - coat[..., None]) + gone * coat[..., None]
    dirt = np.clip(0.12 * mid + 0.16 * big + 0.2, 0, 0.6) * dirty; col = col * (1 - dirt[..., None] * np.float32([0.45, 0.55, 0.8]))
    s = np.clip(smooth(-0.1, 1.8, streak) * (0.24 + 1.0 * top + 1.0 * run) + 0.55 * run * smooth(-1, 1.2, streak), 0, 0.9) * dirty; s = s[..., None]; col = col * (1 - s * np.float32([0.62, 0.62, 0.66]))
    m = np.clip(damp * (0.95 + 0.3 * mid), 0, 1)[..., None] * dirty; col = col * (1 - m * np.float32([0.66, 0.6, 0.74]))
    col = col * (1 - edge[..., None]) + brick * (1 - 0.45 * m) * edge[..., None]
    rim = np.exp(-(np.abs(hole + 0.02) / 0.035) ** 2)[..., None]; col = col * (1 - 0.12 * rim)
    plaster = 0.016 + 0.0022 * (ph - 0.5) + 0.0016 * mid + 0.0025 * big - 0.0022 * coat - 0.004 * smooth(-0.12, 0, hole); h = plaster * (1 - edge) + (0.004 + 0.007 * (blur(bh, 1.2) - bh.mean())) * edge
    h = h.astype(np.float32); gy, gx = np.gradient(blur(h, 0.7), PX); n = np.dstack([-gx, gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    ao = np.clip(1 + (h - blur(h, 9)) * 55, 0.35, 1) * np.where(edge > 0.5, ba[..., 0], pa[..., 0] ** 0.6); rough = np.clip(0.86 + 0.08 * edge - 0.12 * m[..., 0] + 0.04 * (gh - 0.5), 0.4, 1)
    save = lambda a, k, q: Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save(f'{OUT}/{name}_{k}.jpg', quality=q, subsampling=0 if k == 'nor' else 2)
    save(srgb(col), 'col', 90); save(n * 0.5 + 0.5, 'nor', 90); save(np.dstack([ao, rough, np.zeros_like(ao)]), 'arm', 86); np.save(f'{OUT}/{name}_h.npy', h[::5, ::5]); print(name, W, H, 'plaster gone', round(float((edge > 0.5).mean()), 2))

if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor
    jobs = [('front', 5.6, 1.7, 5, 3.9, [(0.95, 0.3, 1.3), (2.35, 0.3, 0.9), (3.4, 0.3, 1.1), (4.75, 0.3, 1.2)], 0.12), ('side', 8.0, 7.6, 11, 0.3, [(0.5, 5.3, 1.1), (3.2, 7.0, 0.6), (7.3, 5.2, 1.2), (5.4, 3.0, 0.7)], 0.0), ('wall', 7.0, 3.4, 23, 0.25, [(1.3, 3.4, 1.0), (4.1, 3.4, 1.3), (6.2, 3.4, 0.8)], 0.02)]
    with ProcessPoolExecutor(3) as p: [f.result() for f in [p.submit(sheet, *j) for j in jobs]]
