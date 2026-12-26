"""The small textures: bamboo hat, hands, lantern paper, woven cloth.

    python paint_parts.py OUT_FOLDER SCANS_FOLDER FONT.ttf        # scans: rough_linen from Poly Haven (CC0), 1k jpg
"""
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter

from faces import CANON
from human import Human
from paint import bleed, cells, fbm, hexc, lin, noise, over, raster, relief, save, step


def webp(path, img, color=False, q=86): save(path, img, color, quality=q, method=6)
def bump(h, size): gy, gx = np.gradient(h); n = np.stack([-gx / size, gy / size, np.ones_like(h)], -1); return n / np.linalg.norm(n, axis=-1, keepdims=True) * .5 + .5


def hat(out, n=1024):
    """A 斗笠: split bamboo woven in three directions over oiled leaves, bound at the rim. Upper half of the texture: the top; lower half: the inside."""
    Y, X = np.mgrid[0:n, 0:n].astype(np.float32); u = (X + .5) / n; v = 1 - (Y + .5) / n; top = v >= .5; vv = np.where(top, v - .5, v) * 2; x = (u - .5) * .72; y = (vv - .5) * .72; r = np.hypot(x, y); a = np.arctan2(x, y); p = np.stack([x, y, top * .5], -1).astype(np.float32)
    leaf = fbm(np.stack([a * .12, r * .15, top * 1.0], -1).astype(np.float32), (.004, .05, 1), 3, 3); rib = np.abs((a * 9 / np.pi + .3 * noise(p, .05, 5)) % 1 - .5); c = over(np.ones((n, n, 3), np.float32) * hexc("#4a3a24"), hexc("#7a6238"), leaf) * (1 - .35 * step(.03, 0, rib))[..., None]; h = .0006 * leaf - .0010 * step(.04, 0, rib)
    if True:
        pitch = .0225
        for k in range(3):
            t = k * np.pi / 3 + .1; q = (x * np.cos(t) + y * np.sin(t)) / pitch; s = (-x * np.sin(t) + y * np.cos(t)); i = np.floor(q); f = np.abs(q - i - .5) * pitch; over_ = .5 + .5 * np.sin((s / pitch + i * .5) * np.pi * 1.1547 + k * 2.1); w = .0030 + .0006 * noise(np.stack([i * .7, s * 0, s * 0 + k], -1).astype(np.float32), .5, 7); m = step(w, w - .0007, f); grain = fbm(np.stack([q * .02, s * .05, i * .1 + k], -1).astype(np.float32), (.0006, .02, .05), 9, 2)
            tone = hexc("#a98a52") * (.62 + .5 * noise(np.stack([i * .9 + k * 5, i * 0, i * 0], -1).astype(np.float32), .5, 11) + .35 * (grain - .5))[..., None]; hh = .0011 + .0007 * over_ - .0004 * (f / w) ** 2; k2 = m * (hh > h); c = c * (1 - .45 * step(w + .0016, w, f) * (1 - m))[..., None]; c = over(c, tone, k2); h = np.where(k2 > .5, hh, h)
    for R in (.10, .19, .275): m = step(.0032, .0020, np.abs(r - R)); c = over(c, hexc("#8a6c3c") * (.8 + .3 * np.sin(a * 260))[..., None], m); h = np.maximum(h, m * .0022)
    rim = step(.333, .336, r); wrap = .5 + .5 * np.sin(a * 190); c = over(c, hexc("#5a4326") * (.65 + .6 * wrap)[..., None], rim); h = np.where(rim > .5, .002 + .0012 * wrap, h); old = fbm(p, .06, 13, 4); c = c * (.66 + .62 * old)[..., None] * (1 - .30 * step(.25, .34, r) * fbm(p, .02, 14))[..., None]; c = np.where(top[..., None], c, c * [.80, .74, .66])
    webp(f"{out}/hat_c.webp", c, True); webp(f"{out}/hat_n.webp", bump(gaussian_filter(h, .7), .72 / n))


def hands(out, n=512):
    H = Human(CANON); w = H.W[:, [i for i, b in enumerate(H.order) if any(s in b for s in ("wrist", "finger", "metacarpal", "lowerarm02"))]].sum(1); F = [i for i in H.faces("body") if w[H.f[i]].min() > .5]; pr = {}; q = [[pr.setdefault((a, b), len(pr)) for a, b in zip(H.f[i], H.ft[i])] for i in F]; k = np.array(list(pr)); uv = H.vt[k[:, 1]]
    joint = np.array([H.head(f"finger{f}-{j}{s}") for f in range(1, 6) for j in (2, 3) for s in (".L", ".R")] + [H.head(f"finger{f}-1{s}") for f in range(2, 6) for s in (".L", ".R")]); tip = np.array([H.tail(f"finger{f}-3{s}") for f in range(1, 6) for s in (".L", ".R")]); base = np.array([H.head(f"finger{f}-3{s}") for f in range(1, 6) for s in (".L", ".R")])
    nrm = np.zeros_like(H.v)
    for i in F: a, b, c = H.v[H.f[i][:3]]; m = np.cross(b - a, c - a); nrm[H.f[i]] += m
    nrm /= np.maximum(np.linalg.norm(nrm, axis=1, keepdims=True), 1e-9); U = hand_uv(uv); m, P, N = raster(U, [t for f in q for t in ((f[0], f[1], f[2]), (f[0], f[2], f[3]))], n, H.v[k[:, 0]], nrm[k[:, 0]])
    from scipy.spatial import cKDTree
    d = cKDTree(joint).query(P.reshape(-1, 3))[0].reshape(m.shape); e, i = cKDTree(tip).query(P.reshape(-1, 3)); e = e.reshape(m.shape); back = (N * -np.array([0, 0, 1.0])).sum(-1); back = np.clip(-back, 0, 1)
    c = np.ones((n, n, 3), np.float32) * hexc("#c79a7c"); b = fbm(P, .02, 1); f = fbm(P, .004, 2); c = c * (1 + (b - .5)[..., None] * [.25, .34, .36]) * (1 + (f - .5)[..., None] * [.12, .2, .2]); red = np.exp(-(d / .011) ** 2) * .5 + np.exp(-(e / .012) ** 2) * .6; c = c * (1 - red[..., None] * np.array([.04, .24, .22])); vein = step(.035, 0, np.abs(fbm(P, .018, 8, 2) - .5)) * back; c = c * (1 - vein[..., None] * [.12, .05, .03])
    crease = step(.07, 0, np.abs(fbm(P, (.004, .004, .0018), 5, 3) - .5)); h = -8e-5 * crease * (.4 + np.exp(-(d / .010) ** 2) * 1.6) + 2.2e-4 * vein; ax = (tip - base)[i].reshape(P.shape); ax = ax / np.linalg.norm(ax, axis=-1, keepdims=True); mid = tip[i].reshape(P.shape) - ax * .010; off = P - mid; al = (off * ax).sum(-1); nail = step(.0078, .0070, np.abs(al)) * step(.55, .75, back) * step(.0062, .0052, np.linalg.norm(off - al[..., None] * ax - (off * N).sum(-1, keepdims=True) * N, axis=-1)); c = over(c, hexc("#d9b3a0"), nail * .7); h = h + nail * 3e-4
    c = c * (1 - .30 * step(.5, .72, fbm(P, .011, 21, 4)) * .6)[..., None]; webp(f"{out}/hands_c.webp", bleed(np.clip(c, 0, 1), m), True); webp(f"{out}/hands_n.webp", bleed(relief(h, P, m) * .5 + .5, m))


def hand_uv(uv): return np.stack([(uv[:, 0] - .358) / (.770 - .358), (uv[:, 1] - .005) / .195], 1)


def lantern(out, font, n=512):
    """Oiled paper with the family's name in red, front and back: how much light it lets through, and the ink."""
    im = Image.new("L", (n * 2, n), 0); d = ImageDraw.Draw(im); f = ImageFont.truetype(font, int(n * .54))
    for k in (0, 1): d.text((n * (k + .5), n * .5), "沈", font=f, fill=255, anchor="mm")
    ink = gaussian_filter(np.asarray(im, np.float32) / 255, .8)[:, :]; Y, X = np.mgrid[0:n, 0:2 * n].astype(np.float32); p = np.stack([X / n, Y / n, X * 0], -1).astype(np.float32); fib = fbm(p, (.05, .006, 1), 3, 4); blot = fbm(p, .16, 4, 4); paper = .84 + .34 * (fib - .5) + .40 * (blot - .5) - .22 * step(.58, .86, fbm(p, .09, 6, 4)); webp(f"{out}/lantern.webp", np.stack([np.clip(paper, 0, 1), ink * (.86 + .2 * fib), np.clip(blot, 0, 1)], -1))


def wave(n, lo, hi, seed, squash=(1, 1)):                                          # smooth random values that repeat at the edges; lo, hi: how many blobs fit across
    f = np.fft.fft2(np.random.default_rng(seed).normal(size=(n, n))); k = np.fft.fftfreq(n) * n; r = np.hypot(k[:, None] * squash[0], k[None] * squash[1]); w = np.exp(-(np.log(np.maximum(r, .01) / np.sqrt(lo * hi)) / np.log(hi / lo) * 2) ** 2); v = np.fft.ifft2(f * w).real; return v / v.std()


def crease(out, n=1024):
    """Old cloth: a metre of it, creased by folding and wear, faded where it rubs, with stains. Red, green: slope; blue: how light it is."""
    ridge = lambda a, b, s, q=(1, 1): np.exp(-np.sqrt(wave(n, a, b, s, q) ** 2 + .06) * 1.7); worn = step(-.2, 1.4, wave(n, 1, 3, 9)); h = .8 * ridge(2, 5, 1, (.9, 1.1)) * step(1.2, -.6, wave(n, 1, 3, 12)) + .9 * ridge(3, 8, 2, (1.5, .7)) * worn + .35 * wave(n, 2, 5, 4) + .16 * wave(n, 9, 22, 13); slub = .10 * wave(n, 60, 150, 5, (.12, 1)) + .10 * wave(n, 60, 150, 6, (1, .12)); h = gaussian_filter(h, 3, mode="wrap") + slub * .05
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)); gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)); k = 2.4; fade = .5 + .085 * wave(n, 2, 5, 7) + .05 * wave(n, 8, 20, 8) + .13 * slub + .10 * (h - h.mean()) - .10 * step(1.0, 1.9, wave(n, 2, 6, 10)); webp(f"{out}/crease.webp", np.stack([.5 - gx * k, .5 + gy * k, np.clip(fade, 0, 1)], -1), q=84)


def weave(out, scans):
    a = lambda k: np.asarray(Image.open(f"{scans}/rough_linen_{k}.jpg").convert("RGB").resize((512, 512), Image.LANCZOS), np.float32) / 255; g = lin(a("diffuse") * 255).mean(-1); g = g / gaussian_filter(g, 40, mode="wrap") * .5; n = a("nor_gl"); webp(f"{out}/weave.webp", np.stack([n[..., 0], n[..., 1], np.clip(g, 0, 1)], -1), q=88)       # red, green: slope; blue: how light each thread is


def brocade(out, scans, n=1024):
    """Silk woven with flowers. Red, green: slope; blue: how light; the flowers are the lighter, smoother threads."""
    a = lambda k: np.asarray(Image.open(f"{scans}/floral_jacquard_{k}.jpg").convert("RGB").resize((n, n), Image.LANCZOS), np.float32) / 255; g = lin(a("diffuse") * 255).mean(-1); g = step(.8, 1.35, g / g.mean()) * .62 + .19; m = a("nor_gl"); webp(f"{out}/brocade.webp", np.stack([m[..., 0], m[..., 1], np.clip(g, 0, 1)], -1), q=82)


if __name__ == "__main__":
    o, s, f = sys.argv[1:4]; os.makedirs(o, exist_ok=True); part = sys.argv[4:] or ["hat", "hands", "lantern", "weave", "crease", "brocade"]
    if "hat" in part: hat(o)
    if "hands" in part: hands(o)
    if "lantern" in part: lantern(o, f)
    if "weave" in part: weave(o, s)
    if "crease" in part: crease(o)
    if "brocade" in part: brocade(o, s)
