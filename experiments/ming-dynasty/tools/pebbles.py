"""Draws tex/pebble_c.jpg and tex/pebble_n.jpg, the river pebbles of the lantern lane. Ours alone, no picture from elsewhere. Needs numpy and Pillow."""
import numpy as np
from PIL import Image
S, N = 1024, 620; rng = np.random.default_rng(1430); P = rng.random((N, 2)); g = np.stack(np.meshgrid(np.arange(128) + .5, np.arange(128) + .5), -1).reshape(-1, 2) / 128
for _ in range(12):  # spread the stones evenly; the picture tiles without a seam
    d = g[:, None] - P[None]; d -= np.round(d); k = (d ** 2).sum(-1).argmin(1)
    for i in range(N):
        m = d[k == i, i]
        if len(m): P[i] = (P[i] + m.mean(0) * .8) % 1
ang = rng.random(N) * np.pi; st = np.sqrt(rng.uniform(1.0, 1.6, N)); size = rng.uniform(.5, .66, N); ca, sa = np.cos(ang), np.sin(ang); xs = (np.arange(S) + .5) / S; F = np.zeros((S, S)); I = np.zeros((S, S), int)
for r in range(0, S, 16):
    q = np.stack(np.meshgrid(xs, xs[r:r + 16]), -1).reshape(-1, 1, 2) - P[None]; q -= np.round(q); u = q[..., 0] * ca + q[..., 1] * sa; v = -q[..., 0] * sa + q[..., 1] * ca
    D = np.sqrt((u / st) ** 2 + (v * st) ** 2) * np.sqrt(N); o = np.argpartition(D, 1, 1)[:, :2]; a = np.take_along_axis(D, o, 1); s = a.argsort(1); o = np.take_along_axis(o, s, 1); a = np.take_along_axis(a, s, 1)
    e, f = a[:, 1] - a[:, 0], (size[o[:, 0]] - a[:, 0]) * 1.5; F[r:r + 16] = (-.06 * np.logaddexp(-e / .06, -f / .06)).reshape(-1, S); I[r:r + 16] = o[:, 0].reshape(-1, S)
t = np.clip((F - .04) / .5, 0, 1); H = np.sqrt(1 - (1 - t) ** 2)
def noise(f, s):
    z = np.fft.rfft2(np.random.default_rng(s).normal(size=(S, S))); kx, ky = np.fft.rfftfreq(S) * S, np.fft.fftfreq(S) * S; z *= np.exp(-((kx[None] ** 2 + ky[:, None] ** 2) / f ** 2)); n = np.fft.irfft2(z, (S, S)); return n / n.std()
base = np.array([[176, 173, 166], [146, 148, 150], [198, 190, 172], [122, 124, 128], [176, 152, 130], [212, 208, 198]], float)[rng.choice(6, N, p=[.32, .26, .16, .12, .06, .08])] * rng.uniform(.9, 1.1, (N, 1))
c = base[I] * (1 + noise(40, 2) * .05 + noise(160, 3) * .04)[..., None] * (.74 + .26 * H)[..., None]; mortar = np.array([104, 98, 87.]) * (1 + noise(200, 4) * .1)[..., None]; k = np.clip(F / .08, 0, 1)[..., None]
Image.fromarray(np.clip(mortar * (1 - k) + c * k, 0, 255).astype('uint8')).save('tex/pebble_c.jpg', quality=88)
h = H * 9 + noise(200, 5) * .12; n = np.stack([-(np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
Image.fromarray(((n * .5 + .5) * 255).astype('uint8')).save('tex/pebble_n.jpg', quality=88)
