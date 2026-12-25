"""纸扎童男童女: a pair of paper attendants. Moulded paper heads with painted faces, printed robes pasted over bamboo hoops, torn where
the paper has given way. Their eyes are left without pupils, as custom asks."""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage as ndi
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, ball, join, rbox, revolve, sheet, tube
from .artwork import FONT
from .wear import blend, fbm, rgb, save, step

PI = math.pi
WHO = dict(boy=dict(side=-1, robe="#1d5540", dark="#0c2a20", trim="#b98a35", sash="#8c1f16", at=(-2.62, 5.80, 0.42)), girl=dict(side=1, robe="#a8505a", dark="#5c2229", trim="#2a6a52", sash="#27406c", at=(2.34, 5.62, -0.38)))
G = np.linspace


# ------------------------------------------------------------------ painted sheets
def crumple(n=1024, folds=11, seed=5):
    """Height of a sheet that was crushed and smoothed out again: it is folded over random lines, so every crease runs on straight until it meets another."""
    r = np.random.default_rng(seed); Y, X = np.meshgrid(G(-1, 1, n), G(-1, 1, n), indexing="ij"); wob = 0.010 * fbm(n, n, 3.0, seed + 1); X, Y = (X + wob).astype(np.float32), (Y + wob.T).astype(np.float32); h = np.zeros((n, n), np.float32)
    for k in range(folds):
        a = r.uniform(0, 2 * PI); c, s = math.cos(a), math.sin(a); d = X * c + Y * s; d = d - np.quantile(d[::16, ::16], r.uniform(0.25, 0.75)); m = np.where(d > 0, 2 * d, 0); X, Y = X - m * c, Y - m * s; h += np.abs(d) * r.uniform(0.4, 1.0) * r.choice([-1, 1]) * 1.12 ** k
    h = h - ndi.gaussian_filter(h, n / 14); return np.clip(0.5 + h / (6 * h.std()), 0, 1)

def brush(size, lines, over=2, soft=0.7):
    """Brush lines with a width of their own at every point. lines: (points (n, 2), widths, strength)."""
    im = Image.new("L", (size[0] * over, size[1] * over)); d = ImageDraw.Draw(im)
    for P, w, k in lines:
        P = np.asarray(P, float); t = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; q = np.arange(0, t[-1], 0.7); x, y, w = np.interp(q, t, P[:, 0]), np.interp(q, t, P[:, 1]), np.interp(q / t[-1], G(0, 1, len(w)), w)
        for a, b, c in zip(x, y, w): d.ellipse([(a - c) * over, (b - c) * over, (a + c) * over, (b + c) * over], fill=int(255 * k))
    return np.asarray(im.resize(size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(soft)), np.float32) / 255

def face(path, girl, seed):
    """Wrapped round the head, u = 0.5 is the nose. Painted in thin glue colour that has flaked, with rain tracks that began at the eyes."""
    W, H = 2048, 1024; m = W / 2; X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); mid, fine, low = fbm(H, W, 2.0, seed, 8), fbm(H, W, 1.0, seed + 1, 80), fbm(H, W, 3.0, seed + 2); K = "#191416"; t = G(0, 1, 26); dx, ax = X - m, np.abs(X - m)
    c = np.zeros((H, W, 3), np.float32) + rgb("#d9ceb8"); c *= (1 + 0.035 * low + 0.022 * mid + 0.03 * fine)[..., None]
    c = blend(c, "#b9331f", 0.80 * step(np.hypot((ax - 222) / 122, (Y - 660) / 92) + 0.030 * mid, 1.0, 0.30)); c = blend(c, "#b9331f", 0.16 * step(np.hypot((ax - 165) / 130, (Y - 490) / 50), 1.0, 0.2)); L = []; lids, white = np.zeros((H, W), np.float32), Image.new("L", (W, H)); wd = ImageDraw.Draw(white)
    for s in (-1, 1):
        x = m + s * (76 + 184 * t); up = 548 - 40 * np.sin(t * PI) ** 0.75 - 22 * t; lo = 548 + 17 * np.sin(t * PI) - 22 * t; wd.polygon([*zip(x, up), *zip(x[::-1], lo[::-1])], fill=255)
        L += [(np.c_[np.r_[x, x[-1] + s * 30], np.r_[up, up[-1] - 17]], [2.5, 5.5, 6.5, 6.0, 1.0], 1.0), (np.c_[x, lo], [1.0, 1.8, 1.8, 1.2], 0.75), (np.c_[m + s * (80 + 186 * t), 455 - 38 * np.sin(t * PI * 0.78) + 5 * t], [3.5, 8.0, 6.5, 1.2] if not girl else [2.0, 4.8, 4.2, 0.8], 0.95), (np.c_[m + s * (96 + 130 * t), 498 - 24 * np.sin(t * PI)], [0.8, 1.6, 0.8], 0.35)]
    c = blend(c, "#ece5d4", np.asarray(white.filter(ImageFilter.GaussianBlur(1.5)), np.float32) / 255); hair = np.maximum(step(np.where(ax < 470, 262 + 60 * (ax / 470) ** 3 + (18 * np.cos(dx / 70) if girl else 0), 2000) - Y + 5 * mid, -4, 5), step(ax - 486 + 0.10 * (Y - 600) * (Y > 600) + 4 * mid, -4, 5))
    lines = brush((W, H), L); c = blend(c, "#8a5a44", 0.55 * brush((W, H), [(np.array([(m - 10, 596), (m - 16, 640), (m - 30, 676), (m - 16, 692)]), [0.8, 1.4, 2.2, 1.2], 1), (np.array([(m + 30, 676), (m + 16, 692), (m, 697)]), [1.6, 1.8, 1.0], 1)]))
    lip = Image.new("L", (W, H)); u = G(-1, 1, 41); top = 771 - 21 * (1 - np.abs(u) ** 1.4) + 11 * np.exp(-(u / 0.20) ** 2); bot = 771 + 38 * (1 - np.abs(u) ** 1.7) ** 0.8; ImageDraw.Draw(lip).polygon([*zip(m + 58 * u, top), *zip(m + 58 * u[::-1], bot[::-1])], fill=255); c = blend(c, "#971a12", 0.94 * np.asarray(lip.filter(ImageFilter.GaussianBlur(1.6)), np.float32) / 255); L2 = brush((W, H), [(np.c_[m + 66 * u, 777 + 4 * np.cos(u * 6) - 5 * np.abs(u) ** 3], [1.0, 2.6, 2.2, 2.6, 1.0], 0.9)])
    c = blend(c, "#3a0a08", L2); c = blend(c, K, lines); c = blend(c, K, hair); c = blend(c, "#3d3638", hair * 0.30 * step(np.sin(X * 0.20 + 2 * low), 0.4, 1.0))
    if girl: c = blend(c, "#971a12", step(np.hypot(dx, Y - 385), 17, 14))
    # rain got in: tracks run from the eyes, and the colour went with them
    run = np.zeros((H, W), np.float32); r = np.random.default_rng(seed)
    for s, x0, end, w0 in ((-1, 150, 930, 7), (-1, 205, 760, 4), (1, 178, 980, 8), (1, 118, 720, 4), (1, 228, 850, 3)): cx = m + s * x0 + 7 * np.sin(Y / 57 + x0) + s * 0.02 * (Y - 560); run = np.maximum(run, np.exp(-((X - cx) / (w0 * (1 + 0.3 * np.sin(Y / 23)))) ** 2) * step(Y, 556, 575) * step(end - Y, 0, 120))
    c = blend(c, "#4b3f3a", run * 0.55); stain = step(low + 0.5 * mid - 1.5 * step(ax, 520, 200) * (Y < 700) + (Y - 512) / 420, 1.2, 1.5); edge = np.exp(-((low + 0.5 * mid - 1.5 * step(ax, 520, 200) * (Y < 700) + (Y - 512) / 420 - 1.25) / 0.05) ** 2); c = blend(c, "#8a7350", 0.32 * stain); c = blend(c, "#5a4527", 0.42 * edge)
    flake = step(fbm(H, W, 1.7, seed + 9, 14) + 0.5 * fine + 0.9 * run, 2.05, 2.2); c = blend(c, "#9c8a68", flake * 0.9); rim = np.clip(ndi.gaussian_filter(flake, 3) * 2, 0, 1) * (1 - flake); c = blend(c, "#51402b", rim * 0.30)
    crack = crumple(1024, 10, seed); gx = np.abs(np.gradient(crack)[0]) + np.abs(np.gradient(crack)[1]); gx = ndi.zoom(gx, (H / 1024, W / 1024), order=1); c = blend(c, "#6a5a42", 0.30 * step(gx, 0.02, 0.05)); save(c, path)

def robe(path, who, seed):
    """Printed paper round the whole figure: u runs round (0.5 is the front), v from hem to neck. Alpha is 0 where the paper has torn away."""
    W, H = 2560, 2048; X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); up = 1 - Y / H; mid, fine, low = fbm(H, W, 2.0, seed, 8), fbm(H, W, 1.0, seed + 1, 80), fbm(H, W, 3.0, seed + 2); r = np.random.default_rng(seed); c = np.zeros((H, W, 3), np.float32) + rgb(who["robe"]); trim = who["trim"]
    strip = np.floor(X / 320 + 0.02 * np.sin(Y / 300)); tone = r.uniform(0.86, 1.10, 12)[strip.astype(int) % 12]; c *= tone[..., None]          # pasted up from narrow sheets
    im = Image.new("L", (W, H)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 104); small = ImageFont.truetype(FONT, 46)
    for j, y in enumerate(range(250, 1640, 190)):                  # block-printed roundels, never quite in register
        for i in range(-1, 14):
            x, y_ = i * 197 + 98 * (j % 2) + r.normal(0, 4), y + r.normal(0, 4); d.ellipse([x - 72, y_ - 72, x + 72, y_ + 72], outline=255, width=5); d.ellipse([x - 62, y_ - 62, x + 62, y_ + 62], outline=255, width=2); d.text((x, y_), "寿" if (i + j) % 2 else "福", font=f, fill=255, anchor="mm")
            for q in range(4): a = q * PI / 2 + PI / 4; d.ellipse([x + 99 * math.cos(a) - 7, y_ + 99 * math.sin(a) - 7, x + 99 * math.cos(a) + 7, y_ + 99 * math.sin(a) + 7], fill=200)
    ink = np.asarray(im, np.float32) / 255 * step(fine + 0.8 * mid, -1.9, -0.2); c = blend(c, trim, ink * 0.62)
    band = lambda a, b: step(up, a - 0.001, a + 0.001) * step(b - up, -0.001, 0.001); c = blend(c, trim, band(0.0, 0.085)); c = blend(c, who["dark"], band(0.085, 0.092)); c = blend(c, who["sash"], band(0.572, 0.640)); wave = np.zeros((H, W), np.float32)
    for k in range(3): wave = np.maximum(wave, step(np.abs(np.hypot((X + (k % 2) * 45) % 90 - 45, Y - (H - 18 - 40 * k)) - 36) % 14, 5, 3) * (np.hypot((X + (k % 2) * 45) % 90 - 45, Y - (H - 18 - 40 * k)) < 44))
    c = blend(c, who["dark"], wave * band(0.0, 0.085) * 0.8); c = blend(c, who["dark"], 0.55 * step(np.abs(X - W / 2 - 60), 5, 2) * (up < 0.57))
    c *= (1 + 0.05 * mid + 0.05 * fine)[..., None]; fade = step(low + 0.4 * mid + 1.2 * np.exp(-((X / W - 0.42) / 0.16) ** 2), 0.3, 1.8); c = c + (c.mean(-1, keepdims=True) * 1.25 + 26 - c) * (fade * 0.42)[..., None]
    seam = (X / 320 + 0.02 * np.sin(Y / 300)) % 1; c = blend(c, who["dark"], 0.55 * step(seam, 0.018, 0.004)); c = blend(c, "#cbbd9c", 0.35 * step(np.abs(seam - 0.03), 0.006, 0.002)); wet = low * 0.6 + 0.35 * mid + 1.5 * np.exp(-up / 0.14); c = blend(c, "#4b3c26", 0.40 * step(wet, 1.15, 1.5)); c = blend(c, "#2b2114", 0.45 * np.exp(-((wet - 1.18) / 0.045) ** 2))
    # tears: long, following the grain of the paper, with a pale rim of torn fibre
    hole = np.zeros((H, W), np.float32) - 9
    for u, v, w, h in ((0.40, 0.26, 0.022, 0.15), (0.635, 0.11, 0.034, 0.13), (0.30, 0.02, 0.05, 0.07), (0.555, 0.39, 0.009, 0.06), (0.80, 0.30, 0.04, 0.12), (0.10, 0.15, 0.03, 0.14), (0.52, 0.0, 0.03, 0.035)): hole = np.maximum(hole, 1 - np.hypot((X / W - u - 0.22 * (up - v) - 0.012 * np.sin(up * 60 + u * 9)) / w, (up - v) / h))
    rag = 0.30 * fbm(H, W, 2.5, seed + 5, 10); hole = hole + rag
    c = blend(c, "#c9bea6", step(hole + 0.012 * fine, -0.11, -0.07)); c = blend(c, "#2a1d12", 0.35 * step(hole, -0.35, -0.12) * step(-0.10 - hole, 0, 0.03)); Image.fromarray(np.dstack([np.clip(c, 0, 255), 255 * (hole < 0.0)]).astype(np.uint8), "RGBA").save(path)

def banner(path, words, seed):
    """引魂幡: rough white paper with four brushed characters, frayed and stained at the foot."""
    W, H = 512, 2944; X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); mid, fine, low = fbm(H, W, 2.0, seed, 8), fbm(H, W, 1.0, seed + 1, 80), fbm(H, W, 3.0, seed + 2); c = np.zeros((H, W, 3), np.float32) + rgb("#cfc6b2"); c *= (1 + 0.04 * low + 0.03 * mid + 0.04 * fine)[..., None]
    im = Image.new("L", (W, H)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 340); [d.text((W / 2, 560 + 480 * k), ch, font=f, fill=255, anchor="mm") for k, ch in enumerate(words)]; d.rectangle([26, 26, W - 26, H - 26], outline=150, width=7); ink = np.asarray(im.filter(ImageFilter.GaussianBlur(1.6)), np.float32) / 255; bleed = np.asarray(im.filter(ImageFilter.GaussianBlur(22)), np.float32) / 255
    c = blend(c, "#6b6050", bleed * 0.35 * step(low, -0.5, 1.5)); c = blend(c, "#17130f", ink * (0.80 + 0.12 * mid).clip(0, 0.96)); wet = 0.6 * low + 0.35 * mid + 2.2 * np.exp(-(H - Y) / 500); c = blend(c, "#8a7046", 0.45 * step(wet, 1.1, 1.5)); c = blend(c, "#4f3c20", 0.5 * np.exp(-((wet - 1.15) / 0.05) ** 2))
    fray = np.minimum(np.minimum(X, W - X) - 5 - 4 * np.abs(mid) - 60 * step(np.abs(Y - 2120 - 40 * mid), 60, 0) * (X > W / 2), H - Y - 14 - 16 * np.abs(fbm(1, W, 1.6, seed + 4)) * 2); Image.fromarray(np.dstack([np.clip(c, 0, 255), 255 * (fray > 0)]).astype(np.uint8), "RGBA").save(path)

def paint(out):
    J = {"crumple": lambda p: save(255 * crumple(), p), "head_boy": lambda p: face(p, False, 61), "head_girl": lambda p: face(p, True, 67), "robe_boy": lambda p: robe(p, WHO["boy"], 81), "robe_girl": lambda p: robe(p, WHO["girl"], 87), "soul_boy": lambda p: banner(p, "接引西方", 91), "soul_girl": lambda p: banner(p, "早登仙界", 95)}; P = {}
    for k, make in J.items():
        P[k] = os.path.join(out, f"paper_{k}.png"); os.path.exists(P[k]) or make(P[k])
    return P

def materials(out):
    """One shader for all of them: a painted sheet, crumpled, thin enough to glow with a flame behind it, see-through where it is torn."""
    from .surfaces import Nodes, holed, translucent
    P = paint(out)
    for name, scale, amount, thin in (("head_boy", (3.0, 1.5, 1), 0.0012, 0.04), ("head_girl", (3.0, 1.5, 1), 0.0012, 0.04), ("robe_boy", (2.0, 1.6, 1), 0.0075, 0.16), ("robe_girl", (2.0, 1.6, 1), 0.0075, 0.16), ("soul_boy", (0.5, 2.9, 1), 0.0060, 0.25), ("soul_girl", (0.5, 2.9, 1), 0.0060, 0.25)):
        n = Nodes(name); uv = n.uv(); c, al = n.image(P[name], uv); h, _ = n.image(P["crumple"], n.vmath("MULTIPLY", uv, scale), "Non-Color", "MIRROR"); f = n.noise(n.pc(380), 1.0, 2.0); c = n.mix(c, n.value(c, 1.22, 0.85), n.mul(n.edge(), 0.4)); sh = translucent(n, n.principled(color=c, rough=0.62 if "robe" in name else 0.74, spec=0.35, normal=n.bump(n.add(h, n.mul(f, 0.012)), amount)), c, thin); n.finish(sh if "head" in name else holed(n, sh, al))


# ------------------------------------------------------------------ figures
def head():
    """Moulded paper head: brow, sockets, nose, lips and chin stand out where they are painted. Faces -Y, unit size."""
    def f(U, V):
        x, y = np.abs(U - 0.5) * 2048, (1 - V) * 1024; b = lambda cx, cy, sx, sy: np.exp(-((x - cx) / sx) ** 2 - ((y - cy) / sy) ** 2); nose = step(y, 560, 684) * step(720 - y, 0, 26)
        k = 1 + 0.028 * b(150, 462, 120, 34) - 0.052 * b(158, 540, 105, 42) + 0.030 * b(166, 536, 62, 26) - 0.012 * b(0, 540, 40, 60) + nose * (0.045 + 0.105 * step(y, 580, 690)) * np.exp(-(x / (22 + 20 * step(y, 590, 690))) ** 2) + 0.045 * b(34, 690, 17, 17) + 0.034 * b(226, 650, 110, 80) - 0.020 * b(120, 730, 40, 60) + 0.052 * b(0, 772, 62, 30) - 0.020 * b(0, 777, 60, 6) - 0.030 * b(0, 826, 60, 18) + 0.062 * b(0, 888, 78, 44) - 0.020 * b(400, 700, 90, 140)
        a, z = 2 * PI * (U - 0.5), 2 * V - 1; q = np.sqrt(np.clip(1 - np.abs(z) ** 2.5, 0, 1)) * k; z = z * (1 + 0.25 * (k - 1)); jaw = 1 - 0.17 * np.clip(-z, 0, 1) ** 1.2; return np.sin(a) * q * jaw, -np.cos(a) * q, z
    u = G(-1, 1, 113); u = 0.5 + 0.5 * np.sign(u) * (0.52 * np.abs(u) + 0.48 * np.abs(u) ** 2.4)   # rows and columns closer together round the nose
    v = G(-1, 1, 81); v = 0.5 - 0.5 * np.cos((v + 1) / 2 * PI); v = 0.45 * v + 0.55 * G(0, 1, 81) ** 1.15; return sheet(lambda U, V: f(np.interp(U, G(0, 1, 113), u), np.interp(V, G(0, 1, 81), v)), 112, 80), lambda U, V: (np.interp(U, G(0, 1, 113), u), np.interp(V, G(0, 1, 81), v))

def figure(tag, out=None):
    from .furnishings import bent
    w = WHO[tag]; sx = w["side"]; r = np.random.default_rng(3 + sx); b = Builder(f"paper_{tag}"); top, hat, pole = (Builder(f"paper_{tag}_{k}") for k in ("head", "hat", "banner")); cloth, face_, soul = "robe_" + tag, "head_" + tag, "soul_" + tag; trim = "craft_gold" if tag == "boy" else "craft_green"; Z0, ZH = 0.075, 0.89; b.add(rbox(0.46, 0.36, 0.05, 0.004, 2), "plank", T(0, 0, 0.025))
    for s in (-1, 1): b.add(ball(0.040, 0.078, 0.036, 18, 12), "craft_black", T(s * 0.062, -0.060 - 0.012 * (s > 0), 0.075), Rz(-s * 0.12)); b.add(tube([(s * 0.062 + 0.040 * math.cos(a), -0.060 - 0.012 * (s > 0) + 0.078 * math.sin(a), 0.056) for a in G(0, 2 * PI, 30)], 0.006, 5, caps=False), "white_paper")
    ks = [(0.075, 0.195, 0.150, 1.0), (0.20, 0.182, 0.142, 0.85), (0.40, 0.155, 0.118, 0.5), (0.60, 0.130, 0.097, 0.12), (0.63, 0.127, 0.095, 0.0), (0.72, 0.138, 0.098, 0), (0.84, 0.152, 0.094, 0), (0.90, 0.146, 0.086, 0), (0.935, 0.105, 0.070, 0), (0.962, 0.052, 0.048, 0)]; K = np.array(ks); jit = r.normal(0, 1, 15)
    def body(U, V):
        z = Z0 + V * (0.962 - Z0); a = 2 * PI * (U - 0.25); rx, ry, pl = (np.interp(z, K[:, 0], K[:, k]) for k in (1, 2, 3)); q = U * 15; i = np.floor(q).astype(int) % 15; t = q % 1; lean = 0.62 + 0.10 * jit[i]; fold = np.where(t < lean, t / lean, (1 - t) / (1 - lean)); k = 1 + pl * (0.115 * (fold - 0.5) + 0.012 * jit[i]) + 0.010 * np.sin(U * 31 + z * 23) * np.sin(z * 41 + U * 13); sag = -0.010 * pl * np.sin(U * 2 * PI * 2 + 1) * (V < 0.3)
        return rx * np.cos(a) * k, ry * np.sin(a) * k, z + sag * (1 - V)
    g = sheet(body, 210, 44); g.uv[:, 1] = g.v[:, 2] * 0 + g.uv[:, 1]; b.add(g, cloth)
    for z in (0.10, 0.27, 0.44, 0.60): a = G(0, 2 * PI, 41); b.add(tube(np.stack([np.interp(z, K[:, 0], K[:, 1]) * 0.93 * np.cos(a), np.interp(z, K[:, 0], K[:, 2]) * 0.93 * np.sin(a), 0 * a + z], 1), 0.0030, 5, caps=False), "bamboo_split")          # hoops and stays, seen through the tears
    for k in range(9): a = 2 * PI * k / 9 + 0.2; z = np.array([0.055, 0.2, 0.4, 0.62]); b.add(tube(np.stack([np.interp(z, K[:, 0], K[:, 1]) * 0.90 * np.cos(a), np.interp(z, K[:, 0], K[:, 2]) * 0.90 * np.sin(a), z], 1), 0.0034, 5), "bamboo_split")
    b.add(tube([(0, 0, 0.94), (0, 0, 1.03)], [0.040, 0.034], 18), "white_paper")
    for s in (-1, 1):                                              # crossed collar, pasted on
        P = bent((s * 0.050, 0.030, 0.972), (s * 0.052, -0.044, 0.958), (s * 0.022, -0.086, 0.87), (-s * 0.030, -0.098, 0.74), (-s * 0.055, -0.092, 0.645), n=22); tn = np.gradient(P, axis=0); out_ = np.stack([P[:, 0], P[:, 1] * 1.6, np.r_[G(0.10, 0, 8), G(0, 0, 14)]], 1); out_ /= np.linalg.norm(out_, axis=1, keepdims=True); side = np.cross(tn, out_); side /= np.linalg.norm(side, axis=1, keepdims=True)
        for w_, m_, lift in ((0.0165, "craft_" + ("gold" if tag == "boy" else "green"), 0.004), (0.0115, "white_paper", 0.0052)): b.add(Geo(np.vstack([P + side * w_ + out_ * (lift + 0.002 * (s > 0)), P - side * w_ + out_ * (lift + 0.002 * (s > 0))]), [(k, k + 22, k + 23, k + 1) for k in range(21)]), m_)
    grip = np.array([sx * 0.117, -0.172, 0.742])
    for s in (-1, 1):                                              # stiff paper sleeves with a wide cuff
        P = bent((s * 0.118, 0, 0.905), (s * 0.196, -0.012, 0.82), (s * 0.198, -0.080, 0.725), (s * 0.108, -0.150, 0.738), n=26); q = G(0, 1, 26); R = np.interp(q, [0, 0.12, 0.5, 1], [0.030, 0.046, 0.054, 0.080]) * (1 + 0.035 * np.sin(q * 34 + s) * (q > 0.15)); g = tube(P, R, 26, caps=False); g.uv = np.stack([0.12 + g.uv[:, 0] * 0.42, 0.32 + g.uv[:, 1] * 0.62], 1); b.add(g, cloth); d = P[-1] - P[-2]; d /= np.linalg.norm(d); b.add(tube([P[-1] - d * 0.026, P[-1] + d * 0.003], [0.0800, 0.0835], 26, caps=False), trim); b.add(tube([P[-1] + d * 0.002, P[-1] - d * 0.05], [0.0825, 0.066], 26, caps=False), "white_paper"); h = P[-1] + d * 0.020
        if s == sx:                                                # one hand closed round the pole
            b.add(ball(0.021, 0.026, 0.026, 16, 10), "white_paper", T(*(0.55 * h + 0.45 * grip)))
            for q in range(4): a = G(0.3, 4.4, 12) if s > 0 else PI - G(0.3, 4.4, 12); b.add(tube(np.stack([grip[0] + 0.0150 * np.cos(a + PI), grip[1] + 0.0150 * np.sin(a + PI) * -s * s, 0 * a + grip[2] - 0.020 + 0.0135 * q], 1), np.interp(G(0, 1, 12), [0, 0.85, 1], [0.0066, 0.0056, 0.0030]), 7), "white_paper")
        else:                                                      # the other held out flat, palm up, fingers a little apart
            b.add(ball(0.021, 0.030, 0.0095, 16, 10), "white_paper", T(*h))
            for q in range(4): o = (q - 1.5) * 0.0115; b.add(tube(bent(h + [o, -0.018, 0.001], h + [o * 1.25, -0.046, 0.000 - 0.002 * abs(q - 1.5)], h + [o * 1.4, -0.070 + 0.004 * abs(q - 1.2), 0.009 + 0.003 * q], n=8), [0.0060, 0.0058, 0.0056, 0.0053, 0.0050, 0.0046, 0.0040, 0.0022], 7), "white_paper")
            b.add(tube(bent(h + [-s * 0.016, 0.004, 0.003], h + [-s * 0.032, -0.012, 0.010], h + [-s * 0.034, -0.030, 0.018], n=7), [0.0068, 0.0066, 0.0062, 0.0058, 0.0052, 0.0044, 0.0024], 7), "white_paper")
    b_, b = b, top; g, uv = head(); U, V = g.uv.T; g.uv = np.stack(uv(U, V), 1); M = T(0, -0.004, 1.135) @ Rz(0.05 * sx) @ Rx(0.06) @ Ry(0.045 * sx); b.add(g, face_, M @ S(0.105, 0.103, 0.136), rnd=0.0)
    for s in (-1, 1): b.add(ball(0.010, 0.020, 0.030, 14, 10), "white_paper", M @ T(s * 0.101, 0.010, -0.012) @ Ry(s * 0.18)); b.add(tube([(0.004 * s, 0.014 * math.cos(a) , 0.022 * math.sin(a)) for a in G(-0.6, 3.6, 12)], 0.0028, 5), "white_paper", M @ T(s * 0.108, 0.010, -0.010) @ Ry(s * 0.18))
    if tag == "boy":
        b.add(revolve([(0.1060, 0.0), (0.1060, 0.016), (0.092, 0.060), (0.050, 0.086), (0, 0.092)], 40), "craft_black", M @ T(0, 0.004, 0.050)); b = hat         # shaved crown under the cap, inked black
        seg = 48; cap = revolve(list(zip(np.r_[0.1115, 0.1135 * np.cos(G(0, PI / 2, 16)) ** 0.62], np.r_[0.0, 0.014 + 0.098 * np.sin(G(0, PI / 2, 16))])), 72, wob=lambda th: 1 + 0.018 * np.abs(np.cos(th * 3))); b.add(cap, "craft_black", M @ T(0, 0.004, 0.050)); b.add(ball(0.015, 0.015, 0.013, 14, 10), "craft_red", M @ T(0, 0.004, 0.168)); b.add(revolve([(0.1140, 0.0), (0.1165, 0.002), (0.1165, 0.018), (0.1140, 0.020)], seg), "craft_gold", M @ T(0, 0.004, 0.049)); b.add(rbox(0.024, 0.004, 0.024, 0.002), "craft_red", M @ T(0, -0.1145, 0.072))
    else:
        for s in (-1, 1):
            for k in range(3): a = G(0, 2 * PI * 0.97, 30); b.add(tube(np.stack([(0.030 - 0.009 * k) * np.cos(a), (0.030 - 0.009 * k) * np.sin(a), 0 * a + 0.010 * k], 1), 0.0125, 8), "craft_black", M @ T(s * 0.084, 0.012, 0.118) @ Ry(s * 0.62))
            b.add(revolve([(0.040, -0.004), (0.0445, 0.0), (0.040, 0.004)], 24), "craft_red", M @ T(s * 0.080, 0.012, 0.112) @ Ry(s * 0.62)); [b.add(sheet(lambda U, V: (s * (0.108 + 0.018 * q) + (U - 0.5) * 0.011 + 0.006 * np.sin(V * 9 + q), -0.030 - 0.006 * q + 0.004 * np.sin(V * 6), 0.10 - V * (0.15 + 0.03 * q)), 1, 12), "craft_red", M) for q in (0, 1)]
        for k in range(5): b.add(revolve([(0, 0.004), (0.006, 0.003), (0.011, 0.0)], 10, wob=lambda th: 1 + 0.25 * np.cos(5 * th)), ("craft_red", "craft_pink", "craft_gold")[k % 3], M @ Rz((k - 2) * 0.26) @ T(0, -0.098, 0.082) @ Rx(1.15))
    b = pole; b.add(tube([(sx * 0.115, -0.170, 0.05), (sx * 0.1165, -0.172, 0.9), (sx * 0.121, -0.176, 1.90)], [0.0092, 0.0086, 0.0070], 9), "bamboo_split"); [b.add(revolve([(0.0088, -0.003), (0.0100, 0), (0.0088, 0.003)], 9), "bamboo_split", T(sx * 0.116, -0.171, z)) for z in (0.42, 0.93, 1.38, 1.72)]; px, py = sx * 0.119, -0.174
    b.add(tube([(px, py, 1.84), (px + sx * 0.11, py - 0.008, 1.90), (px + sx * 0.26, py - 0.010, 1.87)], 0.0045, 6), "bamboo_split"); cx = px + sx * 0.17
    curl = lambda V: 0.045 * np.clip(1 - V * 3.5, 0, 1) ** 2; g = sheet(lambda U, V: (cx + (U - 0.5) * 0.17 * (1 - 0.06 * (1 - V)) + 0.010 * np.sin(V * 5 + sx) * (1 - V), py - 0.010 + 0.022 * np.sin(V * 6 + sx) * (1 - V) + 0.010 * np.sin(U * 5 + V * 9) - curl(V) * (U - 0.2), 1.872 - (1 - V) * 0.98 + 0.4 * curl(V)), 14, 60); b.add(g, soul); b.add(tube([(cx - 0.088, py - 0.010, 1.872), (cx + 0.088, py - 0.010, 1.872)], 0.0045, 6), "bamboo_split")
    for q in (-1, 0, 1): L = 0.30 - 0.05 * abs(q) - 0.09 * (q == sx); g = sheet(lambda U, V: (cx + (U - 0.5) * 0.030 + q * 0.052 + 0.012 * np.sin(V * 5 + q * 2) * (1 - V), py - 0.012 + 0.022 * math.sin(sx) + 0.028 * np.sin(V * 6 + q) * (1 - V), 0.905 - (1 - V) * L), 3, 18); g.uv = np.stack([0.1 + 0.8 * g.uv[:, 0], 0.012 + 0.10 * g.uv[:, 1]], 1); b.add(g, soul)
    neck = (0, -0.002, 0.985); out = {f"paper_{tag}": (b_, (0, 0, 0), None), f"paper_{tag}_head": (top, neck, f"paper_{tag}")}
    if tag == "boy": out[f"paper_{tag}_hat"] = (hat, tuple((M @ np.array([0, 0.004, 0.050, 1.0]))[:3]), f"paper_{tag}_head")
    out[f"paper_{tag}_banner"] = (pole, tuple(grip), f"paper_{tag}"); return out
