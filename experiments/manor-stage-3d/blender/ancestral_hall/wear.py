"""Wear painted where it would really be: floor tiles with chips, scratches and pits, dust that gathers along walls and under furniture,
a floor polished by feet, and table tops with clean rings where things stood, wax, ash and scorch marks.

Smooth noise makes everything look equally cloudy. Here noise only breaks up marks that already have a reason to be where they are.
Every picture is painted once into OUT/textures and reused.
"""
import hashlib
import math
import os
import bpy
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
from scipy.spatial import ConvexHull

FLOOR = (-5.70, 0.20, 5.70, 9.90)                                  # the part of the hall floor that the wear map covers: x0, y0, x1, y1
TILES = 8                                                          # different floor tiles, in two rows of four


def fbm(h, w, beta, seed, lo=0.0, stretch=1.0):
    """Noise with a 1/f^beta spectrum, zero mean and unit spread. lo: leave out waves longer than 1/lo of the picture. stretch > 1 draws it out along x."""
    r = np.random.default_rng(seed); fy = np.fft.fftfreq(h)[:, None] * max(h, w); fx = np.fft.rfftfreq(w)[None] * max(h, w) * stretch; f = np.hypot(fy, fx); f[0, 0] = 1.0
    s = np.fft.rfft2(r.standard_normal((h, w)).astype(np.float32)) * f ** (-beta / 2); s[f < lo] = 0; s[0, 0] = 0; a = np.fft.irfft2(s, (h, w)).astype(np.float32); return a / a.std()

def step(a, x0, x1): t = np.clip((a - x0) / (x1 - x0), 0, 1); return t * t * (3 - 2 * t)
def rgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def blend(c, h, a): return c + (rgb(h) - c) * a[..., None]
def save(a, path): Image.fromarray(np.clip(a + 0.5, 0, 255).astype(np.uint8)).save(path)

def strokes(h, w, draw, blur=0.0, over=2):
    """Lines drawn at double size and brought down, so they stay thin and smooth. draw gets an ImageDraw and the scale."""
    im = Image.new("L", (w * over, h * over)); draw(ImageDraw.Draw(im), over); im = im.resize((w, h), Image.LANCZOS)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(blur)) if blur else im, np.float32) / 255


def floor_tile(seed, n=1024):
    """One hand-made clay tile, 44 cm: colour, height, roughness."""
    r = np.random.default_rng(seed); g = np.arange(n) + 0.5; X, Y = np.meshgrid(g, g); e = np.minimum(np.minimum(X, n - X), np.minimum(Y, n - Y))
    big, mid, fine = fbm(n, n, 3.2, seed + 1), fbm(n, n, 2.0, seed + 2, 6), fbm(n, n, 1.0, seed + 3, 40); wire = fbm(n, n, 2.2, seed + 4, 14, 0.06 if seed % 2 else 8.0)
    # chipped rim: the breaks follow coarse noise along the edge, with crumbly outlines
    bite = 5 + 3 * fbm(n, n, 2.0, seed + 5, 10) + 46 * np.clip(fbm(n, n, 2.4, seed + 6, 4) - 1.05, 0, 1.2) + 5 * np.abs(fbm(n, n, 1.4, seed + 7, 30)); chip = np.clip(1 - e / np.maximum(bite, 1.0), 0, 1)
    for _ in range(r.integers(0, 3)):                              # a corner knocked off
        cx, cy = r.choice([0, n], 2); d = np.hypot(X - cx, Y - cy) + 9 * mid; chip = np.maximum(chip, np.clip(1 - d / r.uniform(40, 105) + 0.10 * fine + 0.12 * mid, 0, 1) ** 0.6)
    pits = np.zeros((n, n), np.float32)
    for k, rad in ((1500, 0.8), (260, 1.5), (34, 2.6), (5, 4.5)):  # gas bubbles and lost grains, ragged rather than round
        m = np.zeros((n, n), np.float32); m[r.integers(0, n, k), r.integers(0, n, k)] = r.uniform(0.35, 1, k); b = ndi.gaussian_filter(m, rad); pits = np.maximum(pits, step(b / b.max() + 0.16 * fine + 0.10 * mid, 0.42, 0.80))
    def lines(d, s):
        for _ in range(r.integers(16, 34)):
            x, y, a, L, c = r.uniform(0, n), r.uniform(0, n), r.uniform(0, PI2), r.exponential(170) + 25, r.normal(0, 0.0012); p = []
            for t in np.linspace(0, L, 12): p.append((x * s, y * s)); x += math.cos(a) * L / 11; y += math.sin(a) * L / 11; a += c * L / 11
            d.line(p, fill=int(r.uniform(35, 190)), width=int(r.choice([1, 1, 2, 3])))
    scr = strokes(n, n, lines); crack = np.zeros((n, n), np.float32)
    if r.random() < 0.45:                                          # a hairline that never opened
        def walk(d, s):
            x, y, a = r.uniform(0.2, 0.8) * n, 0.0, r.normal(PI2 / 4, 0.25); p = [(x * s, y * s)]
            for _ in range(int(r.uniform(40, 120))): a += r.normal(0, 0.22) + 0.10 * (PI2 / 4 - a); x += 9 * math.cos(a); y += 9 * math.sin(a); p.append((x * s, y * s))
            d.line(p, fill=255, width=3)
        crack = strokes(n, n, walk)
    h = 0.62 + 0.050 * big + 0.030 * mid + 0.014 * fine + 0.022 * wire - 0.20 * pits - 0.42 * chip - 0.05 * scr - 0.22 * crack
    warm = r.uniform(0, 1); c = np.broadcast_to(rgb("#565a59") * (1 - warm) + rgb("#5e5b55") * warm, (n, n, 3)).copy() * r.uniform(0.80, 1.16)
    c *= (1 + 0.060 * big + 0.050 * mid + 0.050 * fine + 0.035 * wire)[..., None]; c = blend(c, "#8d8a80", 0.55 * step(fbm(n, n, 0.6, seed + 8, 90), 2.3, 3.0)); c = blend(c, "#2b2a28", pits * 0.60); c = blend(c, "#8f8c84", scr * 0.42)
    c = blend(c, "#787268", step(chip, 0.02, 0.40) * 0.70); c = blend(c, "#1a1918", np.maximum(crack * 0.85, step(4.0 - e, 0, 3) * 0.8))
    rough = 0.55 - 0.05 * step(h, 0.60, 0.70) + 0.05 * fine + 0.30 * step(chip, 0, 0.3) + 0.16 * scr + 0.2 * pits
    return np.clip(c, 0, 255), np.clip(h, 0, 1), np.clip(rough, 0, 1), step(chip, 0.05, 0.4)

def floor_tiles(out):
    a, b = os.path.join(out, "tile_color.png"), os.path.join(out, "tile_data.png")
    if os.path.exists(a) and os.path.exists(b): return a, b
    T = [floor_tile(100 + 37 * k) for k in range(TILES)]; rows = lambda f: np.vstack([np.hstack([f(T[r * 4 + k]) for k in range(4)]) for r in range(2)])
    save(rows(lambda t: t[0]), a); save(rows(lambda t: 255 * np.stack([t[1], t[2], t[3]], -1)), b); return a, b


PI2 = 2 * math.pi

WALK = [[(0, 1.9), (0.05, 3.0), (-0.45, 4.1), (-1.15, 4.75), (-1.15, 5.3)], [(0.05, 3.0), (0.52, 4.1), (1.12, 4.7), (1.12, 5.3)], [(-0.2, 2.6), (-1.6, 3.0), (-2.45, 3.9)], [(-0.45, 4.1), (-3.6, 4.95), (-4.6, 5.6), (-4.6, 7.6), (-4.3, 8.75), (0, 8.78), (4.4, 8.75), (4.8, 7.6), (4.8, 4.9), (3.0, 3.0), (0.3, 2.5)]]
LOOSE = ("paper_coins", *(f"paper_money_{k}" for k in range(1, 6)), "dry_leaves", "haze", "floor_bricks")     # things that lie about and leave no mark

def world_faces(ob):
    """Corner positions of every face of an object, in hall coordinates, and where each face starts."""
    m = ob.data; v = np.empty(len(m.vertices) * 3, np.float32); m.vertices.foreach_get("co", v); M = np.array(ob.matrix_world); L = np.empty(len(m.loops), np.int32); m.loops.foreach_get("vertex_index", L); st = np.empty(len(m.polygons), np.int32); m.polygons.foreach_get("loop_start", st)
    return (v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3])[L], st

def footprints(z=0.0, tol=0.012):
    """Outlines of everything that touches the plane at height z: the soles of table legs, trestles, cushions, cases."""
    out = []; bpy.context.view_layer.update()
    for ob in sorted(bpy.context.view_layer.objects, key=lambda o: o.name):
        if ob.type != "MESH" or ob.name in LOOSE or not len(ob.data.polygons): continue
        bb = np.array([ob.matrix_world @ v for v in map(__import__("mathutils").Vector, ob.bound_box)])
        if bb[:, 2].min() > z + tol or bb[:, 2].max() < z + 0.05: continue
        P, st = world_faces(ob); lo = np.maximum.reduceat(np.abs(P[:, 2] - z), st); end = np.r_[st[1:], len(P)]; out += [P[a:b, :2] for a, b in zip(st[lo < tol], end[lo < tol])]
    return out

def standing_on(table, height):
    """(x, y, radius, name, outline) in the table's own coordinates of everything that stands on it. The outline is None for round feet."""
    out = []; back = table.matrix_world.inverted(); hx, hy = max(abs(c[0]) for c in table.bound_box), max(abs(c[1]) for c in table.bound_box)
    for ob in sorted(bpy.context.view_layer.objects, key=lambda o: o.name):
        if ob.type != "MESH" or ob is table or ob.name in LOOSE or ob.hide_render or not len(ob.data.vertices): continue
        P = world_faces(ob)[0]
        if not len(P): continue
        low = P[:, 2].min() - table.matrix_world.translation.z - height
        if abs(low) > 0.012: continue
        q = P[P[:, 2] < P[:, 2].min() + 0.006]; q = np.c_[q, np.ones(len(q))] @ np.array(back).T; c = (q[:, :2].min(0) + q[:, :2].max(0)) / 2
        if abs(c[0]) < hx and abs(c[1]) < hy: 
            p = q[:, :2]; R = float(np.hypot(*(p - c).T).max()); hull = None
            if np.linalg.matrix_rank(p - c, 1e-4) == 2: h = ConvexHull(p); hull = None if h.volume > 0.90 * math.pi * R * R else p[h.vertices]
            out.append((float(c[0]), float(c[1]), R, ob.name, hull))
    return out

def gap(X, Y, thing, dx=0.0, dy=0.0):
    """How far each point lies outside a thing's foot; inside it is negative."""
    x, y, R, hull = (*thing, None)[:4]
    if hull is None: return np.hypot(X - x - dx, Y - y - dy) - R
    a, b = hull, np.roll(hull, -1, 0); n = np.stack([(b - a)[:, 1], -(b - a)[:, 0]], 1); n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); return np.max([(X - dx - p[0]) * m[0] + (Y - dy - p[1]) * m[1] for p, m in zip(a, n)], 0)

def key(*things): return hashlib.md5(repr([np.round(np.asarray(t, float), 3).tolist() for t in things]).encode()).hexdigest()[:8]

def floor_wear(out, feet, path=WALK):
    """Two maps of the whole floor. floor_wear: R dust, G polish, B damp. floor_marks: soot, ash, wax and scuffs, with alpha.
    feet: outlines of what stands on the floor, from footprints(); path: lines that people walk along."""
    tag = key(*feet); a, b = os.path.join(out, f"floor_wear_{tag}.png"), os.path.join(out, f"floor_marks_{tag}.png")
    if os.path.exists(a) and os.path.exists(b): return a, b
    x0, y0, x1, y1 = FLOOR; w = 4096; k = w / (x1 - x0); h = int((y1 - y0) * k); r = np.random.default_rng(77); gx, gy = np.meshgrid(x0 + (np.arange(w) + 0.5) / k, y1 - (np.arange(h) + 0.5) / k); gx, gy = gx.astype(np.float32), gy.astype(np.float32); at = lambda x, y: ((x - x0) * k, (y1 - y) * k)
    def dist(draw):                                                # distance in metres to whatever draw paints, worked out at quarter size
        q = 4; im = Image.new("L", (w // q, h // q), 255); draw(ImageDraw.Draw(im), lambda x, y: tuple(v / q for v in at(x, y))); d = ndi.gaussian_filter(ndi.distance_transform_edt(np.asarray(im) > 0), 1.6) * q / k; return np.asarray(Image.fromarray(d.astype(np.float32)).resize((w, h), Image.BILINEAR))
    def furniture(d, p): [d.polygon([p(*q) for q in f], fill=0) for f in feet]
    big, mid, fine, grit = fbm(h, w, 2.6, 1), fbm(h, w, 1.9, 2, 12), fbm(h, w, 1.0, 3, 60), fbm(h, w, 0.3, 4, 300)
    walk = dist(lambda d, p: [d.line([p(*q) for q in line], fill=0, width=1) for line in path]) + 0.07 * mid; stuff = dist(furniture); wall = np.minimum(np.minimum(gx - (-5.52), 5.52 - gx), np.minimum(np.abs(gy - 1.8), 9.58 - gy)) + 0.02 * mid
    polish = np.exp(-(np.clip(walk, 0, None) / 0.42) ** 2) * (0.80 + 0.12 * mid); inside = step(gy, 1.8, 1.95)
    dust = 0.30 + 0.62 * np.exp(-np.clip(wall, 0, None) / 0.20) + 0.42 * np.exp(-np.clip(stuff, 0, None) / 0.10) - 0.55 * polish + 0.10 * big; under = 1 - step(stuff, 0.008, 0.030); dust = dust * (1 - under) + (0.10 + 0.05 * mid) * under; dust *= 0.55 + 0.45 * inside
    def sweeps(d, s):                                              # the last time it was swept: short bristle arcs
        for _ in range(170):
            cx, cy = at(r.uniform(-5.2, 5.2), r.uniform(2.0, 9.4)); a0 = r.uniform(0, 360); R = r.uniform(0.35, 0.75) * k
            for q in range(26): rr = R + q * 0.007 * k + r.normal(0, 1.5); d.arc([(cx - rr) * s, (cy - rr) * s, (cx + rr) * s, (cy + rr) * s], a0 + r.normal(0, 3), a0 + r.uniform(18, 46), fill=int(r.uniform(20, 150)), width=int(r.integers(1, 4)))
    sweep = strokes(h, w, sweeps, 0.6, 1); dust = dust * (1 + 0.16 * fine + 0.10 * grit) - 0.22 * sweep * step(dust, 0.05, 0.5)
    def drags(d, s):                                               # feet of the trestles and of the chair, pulled across the floor
        for (u, v), (u2, v2), n, gap in (((0.55, 1.95), (3.52, 3.95), 2, 0.62), ((0.75, 1.95), (3.60, 5.15), 2, 0.62), ((-3.0, 3.2), (-2.35, 3.55), 2, 0.42)):
            for q in range(n):
                p = []; ox = (q - 0.5) * gap
                for t in np.linspace(0, 1, 40): p.append(tuple(c * s for c in at(u + (u2 - u) * t + ox * 0.8 + 0.05 * math.sin(t * 5 + q), v + (v2 - v) * t - ox * 0.5 + 0.03 * math.sin(t * 9)))); 
                d.line(p, fill=210, width=int(0.022 * k * s)); d.line([(x + 5, y + 4) for x, y in p], fill=140, width=3)
    drag = strokes(h, w, drags, 1.2, 1) * step(fine + 0.6 * mid, -1.6, 0.4)
    def shoes(d, s):                                               # scuffs of cloth shoes along the path
        for line in path:
            P = np.array(line, float); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]
            for _ in range(int(L[-1] * 9)):
                t = r.uniform(0, L[-1]); x, y = np.interp(t, L, P[:, 0]), np.interp(t, L, P[:, 1]); i = min(np.searchsorted(L, t), len(P) - 1); a = math.atan2(*(P[i] - P[max(i - 1, 0)])[::-1]) + r.normal(0, 0.35); x += r.normal(0, 0.26); y += r.normal(0, 0.26); f = int(r.uniform(25, 120))
                for o, ra, rb in ((0.055, 0.062, 0.043), (-0.075, 0.042, 0.032)):
                    cx, cy = at(x + o * math.cos(a), y + o * math.sin(a)); u = np.linspace(0, PI2, 18); d.polygon([((cx + k * (ra * math.cos(v) * math.cos(a) - rb * math.sin(v) * math.sin(a))) * s, (cy - k * (ra * math.cos(v) * math.sin(a) + rb * math.sin(v) * math.cos(a))) * s) for v in u], fill=f)
    shoe = strokes(h, w, shoes, 2.0, 1) * step(fine + 0.5 * grit, -1.2, 0.8); dust = np.clip(dust - 0.75 * drag - 0.40 * shoe, 0, 1)
    damp = step(0.62 * big + 0.42 * mid + 0.10 * fine + 1.9 * np.exp(-np.abs(gy - 1.35) / 0.55) * (np.abs(gx) < 5.6) + 0.9 * np.exp(-((gx + 5.2) ** 2 + (gy - 8.6) ** 2) / 0.9), 1.75, 2.05)
    save(255 * np.stack([dust, np.clip(polish, 0, 1), damp], -1), a)
    # marks with a colour of their own
    c = np.zeros((h, w, 3), np.float32) + rgb("#2a2724"); al = np.zeros((h, w), np.float32)
    def put(col, m): nonlocal c, al; m = np.clip(m, 0, 1); n = al + m * (1 - al); c = (c * (al * (1 - m))[..., None] + rgb(col) * m[..., None]) / np.maximum(n, 1e-4)[..., None]; al = n
    d = np.hypot(gx + 1.98, gy - 5.02) - 0.03 * mid; put("#14110f", 0.75 * np.exp(-(np.clip(d - 0.20, 0, None) / 0.13) ** 2) * (0.75 + 0.15 * fine)); put("#8b8780", 0.62 * step(grit + 1.1 * fine + 3.6 * np.exp(-d / 0.32), 3.4, 4.0))     # soot and ash at the brazier
    d = np.hypot((gx - 0.05) / 1.5, gy - 4.52) - 0.02 * mid; put("#8b8780", 0.55 * step(grit + 1.0 * fine + 3.0 * np.exp(-d / 0.22), 3.5, 4.1))
    def drops(d, s, col):
        for _ in range(46):
            x, y = (r.normal(0.66 * r.choice([-1, 1]), 0.16), r.normal(5.50, 0.06)) if r.random() < 0.5 else (r.normal(-2.95, 0.22), r.normal(3.42, 0.10)); cx, cy = at(x, y); q = r.uniform(0.0015, 0.0055) * k; d.ellipse([(cx - q) * s, (cy - q) * s, (cx + q) * s, (cy + q * r.uniform(0.8, 1.3)) * s], fill=235)
    put("#c9bfa6", strokes(h, w, lambda d, s: drops(d, s, 0), 0.4)); save(np.dstack([np.where(al[..., None] > 0.004, c, rgb("#2a2724")), 255 * al]), b); return a, b


def table_top(out, name, W, D, things, wax=(), ash=(), seed=0, width=2600):
    """Dust, clean rings, wipes, wax, ash and rings of spilt wine on one table top. things: (x, y, r) of what stands on it, in table coordinates (centre 0, 0).
    <name>_marks.png: colour with alpha. <name>_data.png: R how rough, G height, B worn to bare wood."""
    tag = key([t[:3] for t in things], [p for t in things if t[3] is not None for p in t[3]], wax, ash, (2,)); a, b = os.path.join(out, f"{name}_marks_{tag}.png"), os.path.join(out, f"{name}_data_{tag}.png")
    if os.path.exists(a) and os.path.exists(b): return a, b
    k = width / W; w, h = width, int(D * k); r = np.random.default_rng(seed); X, Y = np.meshgrid(((np.arange(w) + 0.5) / k - W / 2).astype(np.float32), (D / 2 - (np.arange(h) + 0.5) / k).astype(np.float32)); at = lambda x, y: ((x + W / 2) * k, (D / 2 - y) * k)
    mid, fine, grit = fbm(h, w, 2.0, seed + 1, 8), fbm(h, w, 1.1, seed + 2, 60), fbm(h, w, 0.2, seed + 3, 300); front = Y + D / 2; side = np.minimum(X + W / 2, W / 2 - X)
    dust = 0.36 + 0.30 * step(front, 0.05, D) + 0.03 * mid; height = np.full((h, w), 0.5, np.float32)
    for t in things:
        d = gap(X, Y, t); old = gap(X, Y, t, *r.normal(0, 0.010, 2)); dust += 0.16 * np.exp(-np.clip(d, 0, None) / 0.010) * (d > 0); dust = dust + (0.06 - dust) * step(-np.minimum(old, d), -0.003, 0.003)     # it was moved a little: a clean crescent
    def wipes(d, s):
        for _ in range(int(9 * W)):                                # sleeves and fingers along the front
            x, y, L, a = r.uniform(-W / 2, W / 2), -D / 2 + abs(r.normal(0.02, 0.10)), r.uniform(0.04, 0.16), r.normal(0, 0.7)
            for q in range(int(r.choice([1, 3, 4]))): u, v = at(x + 0.016 * q * math.sin(a), y + 0.017 * q * math.cos(a)); u2, v2 = at(x + 0.016 * q + L * math.cos(a), y + 0.017 * q + L * math.sin(a)); d.line([(u * s, v * s), ((u + u2) / 2 * s + r.normal(0, 6), (v + v2) / 2 * s), (u2 * s, v2 * s)], fill=int(r.uniform(70, 230)), width=int(0.011 * k * s), joint="curve")
    wipe = strokes(h, w, wipes, 1.4, 1) * step(fine, -1.8, 0.6); dust = np.clip(dust - 0.75 * wipe - 0.30 * step(0.035 - front, 0, 0.03), 0, 1) * (1 + 0.14 * fine + 0.20 * np.clip(grit, -2, 2))
    c = np.zeros((h, w, 3), np.float32) + rgb("#8c8474"); al = np.clip(dust, 0, 1) * 0.52
    def put(col, m): nonlocal c, al; m = np.clip(m, 0, 1); n = al + m * (1 - al); c = (c * (al * (1 - m))[..., None] + rgb(col) * m[..., None]) / np.maximum(n, 1e-4)[..., None]; al = n
    for x, y, q in ash: d = np.hypot(X - x, Y - y); put("#a19c92", 0.85 * step(1.3 * grit + 1.0 * fine + 4.2 * np.exp(-np.clip(d - q, 0, None) / 0.055), 3.6, 4.4))
    for _ in range(int(2 + 3 * W)):                                # rings left by wet cups
        x, y, q = r.uniform(-W / 2 + 0.1, W / 2 - 0.1), r.uniform(-D / 2 + 0.05, D / 2 - 0.05), r.uniform(0.018, 0.034); d = np.hypot(X - x, Y - y) + 0.0006 * mid; put("#120806", 0.42 * np.exp(-((d - q) / 0.0016) ** 2) * step(np.arctan2(Y - y, X - x) + r.uniform(-3, 3), -2.2, -1.2))
    waxy = np.zeros((h, w), np.float32)
    for x, y, q in wax:
        for _ in range(34): a_, d_ = r.uniform(0, PI2), q + r.exponential(0.018); s_ = r.uniform(0.0015, 0.0060) * (1.6 if d_ < q + 0.006 else 1); d = np.hypot(X - x - d_ * math.cos(a_), Y - y - d_ * math.sin(a_)) / s_; waxy = np.maximum(waxy, np.sqrt(np.clip(1 - d * d, 0, 1)) * min(1.0, s_ / 0.004))
    put("#d9ceb2", step(waxy, 0.05, 0.3)); height += 0.5 * waxy + 0.02 * np.clip(dust, 0, 1) * grit
    def cuts(d, s):
        for _ in range(int(60 * W)): x, y = r.uniform(0, w), r.uniform(0, h); L, t = r.exponential(0.05) * k, r.normal(0, 0.5) + (PI2 / 4 if r.random() < 0.15 else 0); d.line([(x * s, y * s), ((x + L * math.cos(t)) * s, (y + L * math.sin(t)) * s)], fill=int(r.uniform(60, 220)), width=int(r.choice([1, 2, 2, 3])))
    cut = strokes(h, w, cuts); height -= 0.10 * cut; bare = np.clip(step(0.55 * fine + 0.8 * mid + 3.2 * np.exp(-front / 0.012) + 1.4 * np.exp(-side / 0.010), 1.9, 2.6) + 0.6 * cut * step(front, 0.25 * D, 0), 0, 1)
    save(np.dstack([c, 255 * np.clip(al, 0, 1)]), a); save(255 * np.stack([np.clip(0.18 + 0.75 * np.clip(dust, 0, 1) + 0.25 * cut - 0.1 * step(waxy, 0.05, 0.3), 0, 1), np.clip(height, 0, 1), bare], -1), b); return a, b
