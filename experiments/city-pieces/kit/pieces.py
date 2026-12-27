"""The pieces of the city, one function for each kind; rich or poor, and what is in a wall, are settings.
   python pieces.py OUT [name ...]        needs the sheets' *_h.npy in OUT (skins.py). SAMPLES=4 for a quick look. Without names: all
A wall is 2 m wide, x 0 to 2, outer face at y = 0 looking to -y, foot at z = 0. A roof is a slice of 2 m through the whole house, z = 0 at the head of the wall.
A door leaf turns about x = 0, y = 0. Seams: walls and roofs of one kind go on into each other; the poor wall hides its seam behind a post."""
import os; from kit import *; import kit
GROUND, UPPER, DEEP = 3.4, 2.2, 8.0                         # the sizes of docs/manor-horror/town-pieces.md
SLOPE = {'rich': 0.55, 'poor': 0.45}; EAVE = 0.6; HEAD = 0.13 # HEAD: how high the tiles lie over the outer edge of the wall
wood = lambda a, b, w, h, **k: beam(a, b, w, h, **k)

def lattice(x0, x1, z0, z1, y, tint, kind):                # one leaf of a window, in front of paper
    fr = dict(r=0.004, seg=0.15, rough=0.0012, tint=tint); st = 0.045; up = dict(up=(0, 1, 0)); bar = dict(r=0.0025, seg=0.4, rough=0.0006, tint=tint * 0.95); sill = z0 + (z1 - z0) * 0.24
    for x in (x0 + st / 2, x1 - st / 2): wood((x, y, z0), (x, y, z1), st, 0.04, **up, **fr)
    for z in (z0 + st / 2, sill, z1 - st / 2): wood((x0 + st, y, z), (x1 - st, y, z), 0.038, st, **fr)
    block('board', ((x0 + x1) / 2, y + 0.008, (z0 + sill) / 2), (x1 - x0 - 2 * st + 0.01, 0.014, sill - z0 - st), r=0.004, seg=0.1, scale=2.0, col=COLS[1], tint=tint)
    a, b, lo, hi = x0 + st, x1 - st, sill + st / 2, z1 - st; h = lambda p, q, z: wood((p, y + 0.002, z), (q, y + 0.002, z), 0.014, 0.012, **bar); v = lambda x, p, q: wood((x, y, p), (x, y, q), 0.012, 0.018, **up, **bar); w, t = b - a, hi - lo
    if kind == 'nested':                                   # rectangles in each other, held by short bars
        for i in (1, 2): d = w * 0.17 * i; [v(x, lo + d, hi - d) for x in (a + d, b - d)]; [h(a + d, b - d, z) for z in (lo + d, hi - d)]
        d = w * 0.17; [v((a + b) / 2, p, q) for p, q in ((lo, lo + 2 * d), (hi - 2 * d, hi))]; [h(p, q, lo + t * k) for k in (0.3, 0.5, 0.7) for p, q in ((a, a + 2 * d), (b - 2 * d, b))]
        [v(a + d * k, z, z + d) for k in (0.5, 5.4) for z in (lo, hi - d)]
    else: [v(a + w * (i + 1) / 8, lo, hi) for i in range(7)]; [h(a, b, lo + t * k) for k in (0.2, 0.26, 0.74, 0.8)]

def carving(x0, x1, z0, z1):                               # a lintel: key pattern at the ends, scrolls, a flower in the middle
    key = A([[c == '#' for c in l] for l in ('#######', '......#', '#####.#', '#...#.#', '#.###.#', '#.....#', '#######')])[::-1]; cx, cz = (x0 + x1) / 2, (z0 + z1) / 2; t = np.linspace(0, 1, 90); path = []
    for s in (-1, 1):
        for i, k in enumerate((0.2, 0.36, 0.52)): a = t * 9.5; r = 0.058 * (1 - 0.88 * t); m = 1 if i % 2 else -1; path.append(np.c_[cx + s * (k + r * np.cos(a)), cz + m * (r * np.sin(a) + 0.004)])
        path.append(np.c_[cx + s * (0.12 + 0.52 * t), cz + 0.055 * np.sin(t * 9.7 + 0.4)])
    path = np.concatenate(path)
    def high(x, z):
        from scipy.spatial import cKDTree; edge = np.minimum(np.minimum(x - x0, x1 - x), np.minimum(z - z0, z1 - z)); h = 0.012 * smooth(0.022, 0.016, edge); u = np.minimum(x - x0, x1 - x) - 0.035; q = (z1 - z0 - 0.07) / 7; i, j = np.floor(u / q).astype(int), np.floor((z - z0 - 0.035) / q).astype(int); ok = (i >= 0) & (i < 7) & (j >= 0) & (j < 7); h = np.where(ok & key[np.clip(j, 0, 6), np.clip(i, 0, 6)], 0.009, h)
        d = cKDTree(path).query(np.c_[x.ravel(), z.ravel()])[0].reshape(x.shape); h = np.maximum(h, 0.011 * smooth(0.015, 0.004, d)); r = np.hypot(x - cx, z - cz); th = np.arctan2(z - cz, x - cx)
        for R, n, k, o in ((0.1, 8, 0.015, 0), (0.068, 8, 0.022, 0.39), (0.036, 6, 0.028, 0)): e = R * (0.72 + 0.28 * np.abs(np.cos((th + o) * n / 2))); h = np.maximum(h, np.where(r < e, k * (0.55 + 0.45 * np.sqrt(np.clip(1 - (r / e) ** 2, 0, 1))) * (0.75 + 0.25 * np.abs(np.cos((th + o) * n / 2))), 0))
        return np.maximum(h, 0.034 * np.sqrt(np.clip(1 - (r / 0.014) ** 2, 0, 1)))
    relief('stone', x0, x1, z0, z1, -0.03, high, tint=0.95)

def cut(rects, y, deep, tint=0.95):                        # cut stone, joints thin and straight
    for a, b, c, d in rects: block('stone', ((a + b) / 2, y + deep / 2, (c + d) / 2), (b - a - 0.004, deep, d - c - 0.004), r=0.008, seg=0.1, grain=0, scale=1.1, tint=A([1, 0.99, 0.965]) * tint * U(0.88, 1.03), rough=0.003, lump=0.2)

def core(high, hole, y, tint, end=0.0):                              # what one sees in the joints. A little too wide on purpose: edges that only touch glitter in the sun. Fine cells, so that its baked shade is that of a joint
    for a, b, c, d in around(end, 2 - end, 0, high, hole): a, b = max(a - 0.006, end), min(b + 0.006, 2 - end); block('stone', ((a + b) / 2, (y + 0.2) / 2, (c + d) / 2), (b - a, 0.2 - y, d - c + 0.012), r=0.002, seg=0.09, tint=tint)

def wall_rich(what='blank', high=GROUND):                  # fine grey brick; on the ground it stands on cut stone
    foot = 0.6 if high == GROUND else 0.0; hole = {'blank': None, 'door': (0.04, 1.96, 0.0, 2.6), 'window': (0.44, 1.56, foot + 0.4, high - 0.7 if foot else high - 0.5)}[what]
    core(high, hole, 0.01, 0.7)
    bricks(bond(0, 2, foot, high, [hole] if hole else []), tone=(0.6, 0.95))
    if foot:
        for i, (c, d) in enumerate(((0, 0.3), (0.3, foot))): cut([(max(a, 0), min(b, 2), c, d) for a, b in (((0, 1), (1, 2)) if i == 0 else ((0, 0.5), (0.5, 1.5), (1.5, 2)))] if what != 'door' else [(0, 0.05, c, d), (1.95, 2, c, d)], -0.022, 0.2, 0.98)
    if what == 'window':
        a, b, c, d = hole; cut([(a, a + 0.11, c + 0.1, d - 0.12), (b - 0.11, b, c + 0.1, d - 0.12)], -0.012, 0.2); cut([(a - 0.05, b + 0.05, d - 0.12, d + 0.02)], -0.03, 0.22); cut([(a - 0.07, b + 0.07, c - 0.01, c + 0.1)], -0.06, 0.26)
        if foot: cut([(a - 0.1, b + 0.1, d + 0.02, d + 0.075)], -0.075, 0.2); cut([(a - 0.06, b + 0.06, d + 0.075, d + 0.11)], -0.045, 0.2)
        m = (a + b) / 2; [lattice(p, q, c + 0.11, d - 0.13, 0.05 + s, 0.62, 'nested') for p, q, s in ((a + 0.115, m - 0.003, 0), (m + 0.003, b - 0.115, 0.003))]; block('paper', (m, 0.085, (c + d) / 2), (b - a - 0.2, 0.004, d - c - 0.2), r=0.001, seg=0.06); block('dark', (m, 0.15, (c + d) / 2), (b - a, 0.08, d - c), r=0.01, seg=1)
    if what == 'door':                                     # stone frame, carved lintel, a small moulding over it, threshold and step
        cut([(0.04, 0.2, 0.0, 0.34), (1.8, 1.96, 0.0, 0.34)], -0.05, 0.25); cut([(0.055, 0.2, 0.34, 2.24), (1.8, 1.945, 0.34, 2.24)], -0.025, 0.225); block('stone', (1, 0.085, 2.42), (1.92, 0.225, 0.36), r=0.006, seg=0.2, grain=0, tint=0.95); carving(0.05, 1.95, 2.25, 2.59)
        for i, (o, z) in enumerate(((0.05, 2.62), (0.09, 2.67), (0.14, 2.72))): cut([(0.04 - 0.02 * i, 1.96 + 0.02 * i, z - 0.025, z + 0.025)], -o, 0.15 + o)
        cut([(0.2, 1.8, 0.0, 0.17)], -0.0, 0.2, 0.9); block('stone', (1, -0.25, 0.055), (1.7, 0.5, 0.13), r=0.02, seg=0.05, grain=0, tint=0.92, rough=0.006)

def firewall(top, end, front=False):                       # the white side wall that stands higher than the roof: one step of it. end: from where its end at x = 0 is seen
    f = 0.6; T = 0.3; H = top - f; s = 0.0 if front else 2.6; w = lambda W, HH, place, keep, sh, n: sheet('clean', W, HH, place, keep, 0.04, sh, normal=n); out = 0.62 if front else 0.0; hold = lambda m: (m[:, 0] > -0.22) | (m[:, 2] > 5.35)
    w(2 + out, H, lambda u, v, h: np.c_[u - out, -h + 0.01, f + v], hold, (s, 0), (0, -1, 0)); w(2 + out, H, lambda u, v, h: np.c_[u - out, T + h - 0.01, f + v], lambda m: hold(m) & ((m[:, 0] < 0.02) | (m[:, 2] > 5.3)), (s + 0.0, 0), (0, 1, 0))
    for x, a, b in (((-0.22, f, 4.86), (-0.62, 5.35, top)) if front else ((0, end, top),)): w(T, b - a, lambda u, v, h: np.c_[np.full_like(u, x) - h + 0.01, u, a + v], lambda m: m[:, 0] > -9, (s + 1.1, a - f), (-1, 0, 0))
    for a, b, c, d in ([(-0.2, 2, 0, 4.9), (-0.6, 2, 5.35, top)] if front else [(0.02, 2, 0, top)]): block('stone', ((a + b) / 2, T / 2, (c + d) / 2), (b - a, T - 0.04, d - c), r=0.002, seg=1, tint=0.9)
    for i, (c, d) in enumerate(((0, 0.3), (0.3, f))): cut([(a, b, c, d) for a, b in (((-0.24, 1), (1, 2)) if i == 0 else ((-0.24, 0.5), (0.5, 1.5), (1.5, 2)))] if front else [(a, b, c, d) for a, b in (((0, 1), (1, 2)) if i == 0 else ((0, 0.5), (0.5, 1.5), (1.5, 2)))], -0.03, T + 0.06 if front else T, 0.98)
    if front:
        for i in range(5): o = 0.24 + 0.085 * i; block('stone', (0.5 - o / 2 - 0.25, T / 2, 4.9 + 0.1 * i), (o + 0.5, T + 0.03 + 0.008 * i, 0.094), r=0.014, seg=0.06, grain=0, tint=(1, 0.99, 0.96), rough=0.003)
    a = -out - 0.02; L = 2 - a
    for z, o in ((top + 0.02, 0.05), (top + 0.08, 0.11)): block('stone', (a + L / 2 - o / 2, T / 2, z), (L + o, T + 2 * o, 0.058), r=0.01, seg=0.08, grain=0, tint=(1, 0.99, 0.96), rough=0.003)
    c = T / 2; roof(a - 0.12, 2, (c - 0.36, top + 0.12), (c, top + 0.34), 0, 0, 0.62); roof(a - 0.12, 2, (c + 0.36, top + 0.12), (c, top + 0.34), 0, 0, 0.62)
    block('stone', (a - 0.06 + L / 2, c, top + 0.42), (L + 0.12, 0.17, 0.13), r=0.03, seg=0.06, grain=0, tint=0.6, rough=0.006); block('stone', (a - 0.06 + L / 2, c, top + 0.505), (L + 0.14, 0.13, 0.04), r=0.012, seg=0.08, grain=0, tint=0.42, rough=0.004)
    for i in range(4): block('stone', (a - 0.04 - 0.05 * i, c, top + 0.46 + 0.012 * i ** 1.6), (0.13, 0.15 - 0.012 * i, 0.12 - 0.012 * i), turn(0, 0.1 * i, 0), r=0.02, seg=0.05, grain=0, tint=0.55, rough=0.002)

def slab(k, tint, sag):                                    # boards under the tiles, front and back, bent like the roof
    for s in (-1, 1): e, r = A([1, 4 + s * (4 + EAVE - 0.05), HEAD - (EAVE - 0.05) * k]), A([1, 4, HEAD + 4 * k]); S = unit(r - e); X = A([1., 0, 0]) * -s; N = np.cross(X, S); L = np.linalg.norm(r - e); g = np.linspace(0, L, 13); q = e + S * g[:, None] - N * (0.035 + sag * np.sin(np.pi * g / L))[:, None]; [block('timber', (a + b) / 2, (2.012, np.linalg.norm(b - a) + 0.01, 0.02), np.c_[X, unit(b - a), np.cross(X, unit(b - a))], r=0.002, seg=0.5, grain=0, tint=tint) for a, b in zip(q[:-1], q[1:])]
def roof_piece(kind, patched=False):
    k = SLOPE[kind]; rich = kind == 'rich'; top = HEAD + 4 * k; F, R, B = (-EAVE, HEAD - EAVE * k), (4.0, top), (DEEP + EAVE, HEAD - EAVE * k)
    gone = (lambda x, s: abs(x - 1.02 + 0.12 * np.sin(s * 9)) < 0.42 and 1.3 < s + 0.1 * np.sin(x * 11) < 2.35) if patched else None
    o = dict(sag=0.06 if rich else 0.17, tint=0.6 if rich else 0.86, slip=0.004 if rich else 0.05); slab(k, 0.45, o['sag']); roof(0, 2, F, R, gone=gone, **o); roof(0, 2, B, R, **o); rafters(0, 2, F, R, 0.72); rafters(0, 2, B, R, 0.72)
    if patched:                                            # old boards over the hole, held down by stones
        S = unit(A([0, 4 + EAVE, (4 + EAVE) * k])); N = A([0, -S[2], S[1]]); at = lambda x, s, h: A([x, F[0], F[1]]) + S * s + N * (h - o['sag'] * np.sin(np.pi * s / np.hypot(4 + EAVE, (4 + EAVE) * k)))
        for i in range(5): block('board', at(0.62 + i * 0.2 + U(-0.02, 0.02), 1.85 + U(-0.1, 0.1), 0.055 + 0.022 * (i % 2)), (U(0.17, 0.22), U(1.35, 1.7), 0.022), np.c_[[1, 0, 0], S, N] @ turn(U(-0.02, 0.02), U(-0.03, 0.03), U(-0.06, 0.06)), r=0.004, seg=0.12, grain=1, scale=2.0, col=COLS[i], tint=U(0.7, 1.15) if i != 3 else 1.45, rough=0.002)
        for x, s in ((0.72, 1.4), (1.3, 1.5), (0.95, 2.3), (1.4, 2.25)): block('stone', at(x, s, 0.13), (U(0.14, 0.22), U(0.12, 0.18), U(0.08, 0.12)), np.c_[[1, 0, 0], S, N] @ turn(U(-.2, .2), U(-.2, .2), U(0, 3)), r=0.04, seg=0.03, tint=0.85, rough=0.02, lump=0.09)
    z = top + 0.02; X, Y, Z = A([1., 0, 0]), A([0, 1., 0]), A([0, 0, 1.])
    if rich:                                               # bed, a pierced band of tiles laid as scales, a course, tiles on edge
        c = lambda z, d, h, t: block('stone', (1, 4, z), (2, d, h), r=min(0.012, h / 3), seg=0.08, grain=0, tint=t, rough=0.002)
        c(z + 0.03, 0.26, 0.14, 0.6); c(z + 0.115, 0.22, 0.035, 0.42)
        for j in range(3):
            for i in range(14): x = (i + (0.5 if j % 2 else 0) + 0.25) * 2 / 14; put('cover', (x, 4 - 0.085, z + 0.135 + 0.056 * j), X, Y, Z, 0, 0.7, 0.3)
        block('dark', (1, 4, z + 0.22), (2, 0.02, 0.17), r=0.002, seg=1); c(z + 0.318, 0.2, 0.035, 0.42); c(z + 0.353, 0.16, 0.035, 0.6)
        for x in np.arange(0.0125, 2, 0.025): put('cover', (x, 4 - 0.075, z + 0.37 + 0.075), Z, Y, -X, 0, 0.62, 0.8)
    else:
        block('stone', (1, 4, z + 0.02), (2, 0.3, 0.13), r=0.04, seg=0.05, grain=0, tint=0.62, rough=0.022, lump=0.2)
        for x in np.arange(0, 2, 0.1): U() < 0.93 and put('cover', (x + U(-0.01, 0.01), 4, z + 0.075 + U(-0.008, 0.008)), Y, X, Z, -0.05, 0.85, 2.0)
        for _ in range(16): s = U(0.2, 4.2); tuft(U(0.1, 1.9), F[0] + s * 0.91, F[1] + s * 0.41 - 0.17 * np.sin(np.pi * s / 5.04) + 0.09, U(0.06, 0.2), kit.rng.integers(5, 13))
        for _ in range(7): tuft(U(0.1, 1.9), 4 + U(-0.12, 0.12), z + 0.08, U(0.08, 0.22), kit.rng.integers(6, 14))
def verge_poor():                                          # closes the poor roof over the gable: one more row of tiles and a board
    k = SLOPE['poor']; top = HEAD + 4 * k
    for e, y in ((-EAVE, 0), (DEEP + EAVE, 1)): roof(-0.2, 0, (e, HEAD - EAVE * k), (4, top), 0.17, 0, 0.86, 0.05); wood((-0.2, e, HEAD - EAVE * k - 0.1), (-0.2, 4, top - 0.1), 0.035, 0.17, tint=0.8, rough=0.008)
    block('stone', (-0.12, 4, top + 0.04), (0.26, 0.3, 0.13), r=0.04, seg=0.05, tint=0.62, rough=0.022)

def wall_poor(what='blank', shift=0.0, part=None):         # rubble and odd bricks, clay plaster over mud brick; part: which strip of a gable, 0 or 1
    if part is not None:                                   # the gable over it: planks
        k = SLOPE['poor']; x = 0.0
        while x < 1.98: w = min(U(0.13, 0.22), 2 - x); w = 2 - x if 2 - x - w < 0.08 else w; c = COLS[kit.rng.integers(7)]; h = (x + w / 2 + 2 * part) * k + HEAD - 0.12; h > 0.05 and block('board', (x + w / 2, 0.05 + U(-0.01, 0.01), h / 2), (w - U(0.004, 0.02), 0.026, h), turn(U(-0.006, 0.006), 0, U(-0.03, 0.03)), r=0.004, seg=0.12, scale=2.0, col=c, tint=1.4 if U() < 0.1 else U(0.6, 1.1), rough=0.002, lump=0.5); x += w
        wood((0, 0.03, 0.02), (2, 0.03, 0.02), 0.11, 0.13, tint=0.85, rough=0.008); part and wood((1.93, 0.02, 0.05), (1.93, 0.02, 4 * k), 0.1, 0.14, up=(1, 0, 0), tint=0.9, rough=0.008); return
    hole = {'blank': None, 'door': (0.45, 1.47, 0.0, 2.2), 'window': (0.62, 1.42, 1.2, 2.02)}[what]; f = 0.66
    core(GROUND, hole, 0.05, 0.6, 0.03)      # ends 3 cm short, or the wall round the corner looks through this one
    sides = [(0.03, 1.97)] if what != 'door' else [(0.03, 0.45), (1.47, 1.97)]
    for a, b in sides:
        course((a, -0.03), (b, -0.03), -0.03, 0.24, 0.2, 0, 0.78); m = a + (b - a) * U(0.35, 0.6) if b - a > 0.46 else b
        course((a, -0.015), (m, -0.015), 0.24, f - 0.0, 0.2, 0, 0.82); row = 0
        for z in np.arange(0.24, f - 0.03, 0.07):          # the rest mended with whatever brick was there
            x = m - U(0, 0.08)
            while x < b: l = U(0.13, 0.27); l = b - x if b - x - l < 0.06 else l; bricks([(x + 0.006, x + l - 0.006, z + 0.005, z + 0.064, int(U(0, 1e6)))], 0.0, tone=(0.5, 1.0) if U() < 0.6 else (0.7, 0.9), warm=0.45 if U() < 0.45 else 0.08, jit=0.007, chip=0.005, r=0.009); x += l
    sheet('poor', 2.0, GROUND - f, lambda u, v, h: np.c_[u, 0.012 - h, f + v], lambda m: np.ones(len(m), bool) if not hole else ~((m[:, 0] > hole[0]) & (m[:, 0] < hole[1]) & (m[:, 2] > hole[2]) & (m[:, 2] < hole[3])), 0.025, (shift, 0), 1.6, normal=(0, -1, 0)); wood((0, 0.01, 3.32), (2, 0.01, 3.32), 0.13, 0.15, tint=0.85, rough=0.008)
    if what == 'door':
        a, b, _, d = hole; wood((a + 0.022, 0.02, 0.02), (a + 0.037, 0.02, d), 0.16, 0.11, up=(0, 1, 0), rough=0.007); wood((b - 0.022, 0.02, 0.02), (b - 0.017, 0.02, d), 0.16, 0.11, up=(0, 1, 0), rough=0.007); wood((a - 0.24, 0.02, d + 0.0), (b + 0.17, 0.02, d + 0.025), 0.17, 0.15, tint=0.9, rough=0.01); wood((a, 0.04, 0.06), (b, 0.04, 0.06), 0.16, 0.12, tint=1.15, rough=0.008); block('stone', (0.95, -0.24, 0.02), (0.95, 0.4, 0.1), turn(0.01, 0.01, 0.05), r=0.03, seg=0.03, grain=0, tint=0.8, rough=0.014)
    if what == 'window':
        a, b, c, d = hole; [wood((x, 0.02, c), (x + o, 0.02, d), 0.15, 0.095, up=(0, 1, 0), rough=0.005) for x, o in ((a + 0.022, 0.008), (b - 0.022, -0.004))]; wood((a - 0.17, 0.02, d + 0.02), (b + 0.12, 0.02, d - 0.005), 0.16, 0.12, tint=0.9, rough=0.009); wood((a - 0.09, 0.0, c - 0.01), (b + 0.1, 0.0, c + 0.005), 0.21, 0.07, tint=1.1, rough=0.007)
        for i in range(3): x = a + 0.06 + (b - a - 0.12) * (i + 1) / 4; tube('timber', (x + U(-0.012, 0.012), 0.03, c), (x + U(-0.012, 0.012), 0.03, d), 0.019, 0.017, 10, 0.08, 1.1, 0.003)
        n = 90; xs, zs = np.meshgrid(np.linspace(a, b, n), np.linspace(c, d, n)); p = np.c_[xs.ravel(), 0.075 + 0.006 * wob(np.c_[xs.ravel(), zs.ravel(), xs.ravel() * 0], 0.15), zs.ravel()]; g = grid(n, n); m = p[g].mean(1); keep = wob(m, 0.22) + 0.35 * wob(m, 0.05) < 0.55; g = g[keep]; g = g if np.cross(p[g[0, 1]] - p[g[0, 0]], p[g[0, 2]] - p[g[0, 0]])[1] < 0 else g[:, ::-1]; M['paper'].add(p, np.broadcast_to(A([0, -1., 0]), p.shape), p[:, [0, 2]], 0.95, g); block('dark', ((a + b) / 2, 0.15, (c + d) / 2), (b - a, 0.06, d - c), r=0.01, seg=1)
    for a, b in sides: [tuft(U(a, b), -0.06 + U(-0.05, 0.02), -0.01, U(0.05, 0.2), kit.rng.integers(6, 15), 0.6) for _ in range(int(9 * (b - a)))]
def post_poor(): wood((0.05, 0.05, 0.0), (0.05, 0.05, GROUND + 0.02), 0.17, 0.17, tint=0.95, rough=0.009, r=0.02, seg=0.07); block('stone', (0.05, 0.04, 0.03), (0.3, 0.3, 0.14), r=0.03, seg=0.03, tint=0.85, rough=0.01)

def door_rich():                                           # one of two leaves, 0.8 x 2.06, studs and a ring. The other leaf is its mirror image
    W, H = 0.797, 2.06; e = (0.0, 0.27, 0.53, W)
    for i in range(3): block('board', ((e[i] + e[i + 1]) / 2, 0.03, H / 2), (e[i + 1] - e[i] - 0.002, 0.05, H), r=0.003, seg=0.12, scale=2.0, col=COLS[(1, 4, 5)[i]], tint=0.42 * U(0.95, 1.05), rough=0.0008, lump=0.5)
    for z in np.linspace(0.16, H - 0.16, 8):
        for x in np.linspace(0.08, W - 0.08, 6):
            if abs(z - 1.1) < 0.14 and x > W - 0.3: continue
            tube('iron', (x, 0.007, z), (x, -0.017, z), 0.021, sides=14, seg=0.004, rough=0, scale=1, bulge=lambda t: 0.021 * np.sqrt(np.clip(1.001 - t ** 2, 0, 1)), tint=1.15, cap=False)
    for z in (0.03, H - 0.03): block('iron', (W / 2, 0.002, z), (W - 0.01, 0.008, 0.055), r=0.003, seg=0.1, rough=0.0006)
    hx, hz = W - 0.13, 1.1; tube('iron', (hx, 0.006, hz), (hx, -0.012, hz), 0.075, 0.07, 6, 0.01, rough=0); tube('iron', (hx, -0.01, hz), (hx, -0.04, hz), 0.045, 0.02, 20, 0.004, rough=0, bulge=lambda t: 0.046 * np.sqrt(np.clip(1.1 - t ** 2, 0, 1))); th = np.linspace(0, 2 * np.pi, 33); q = lambda t: (hx + 0.062 * np.sin(t), -0.046 - 0.008 * np.cos(t), hz - 0.058 + 0.062 * np.cos(t)); [tube('iron', q(a), q(b), 0.0075, sides=10, seg=1, rough=0, cap=False) for a, b in zip(th[:-1], th[1:])]
    for z in (0.35, 1.7): wood((0.03, 0.085, z), (W - 0.03, 0.085, z), 0.06, 0.09, tint=0.6)
def door_poor():                                           # 0.9 x 2.0 of odd boards, two battens outside, a rope for a latch
    W, H = 0.9, 2.0; x = 0.0
    for i, w in enumerate((0.2, 0.15, 0.23, 0.13, 0.19)): lo, hi = U(0, 0.035), H - U(0, 0.05); block('board', (x + w / 2, 0.03 + U(-0.005, 0.005), (lo + hi) / 2), (w - U(0.004, 0.014), 0.028, hi - lo), turn(0, U(-0.006, 0.006), U(-0.02, 0.02)), r=0.004, seg=0.1, scale=2.0, col=COLS[(0, 3, 6, 2, 4)[i]], tint=(0.75, 1.0, 0.82, 1.6, 0.68)[i], rough=0.0022, lump=0.4); x += w
    for z, o in ((0.42, 0.02), (1.58, -0.035)): block('board', (W / 2, 0.003, z), (W - 0.05, 0.026, 0.115), turn(0, o, 0), r=0.004, seg=0.1, grain=0, scale=2.0, col=COLS[5], tint=0.9, rough=0.002); [tube('iron', (px, -0.008, z + d - o * (px - W / 2)), (px, -0.016, z + d - o * (px - W / 2)), 0.007, 0.004, 8, 0.01, rough=0) for px in (0.1, 0.27, 0.46, 0.65, 0.8) for d in (-0.03, 0.03)]
    P = A([[0.80, 0.02, 1.10], [0.80, -0.012, 1.10], [0.815, -0.024, 1.03], [0.835, -0.024, 0.97], [0.86, -0.024, 1.0], [0.868, -0.022, 1.07], [0.85, -0.018, 1.12], [0.81, -0.022, 1.115], [0.79, -0.024, 1.04], [0.783, -0.022, 0.9], [0.788, -0.02, 0.82]]); [tube('board', a, b + (b - a) * 0.12, 0.0075, sides=8, seg=0.02, tint=1.9, rough=0.0015, scale=0.05) for a, b in zip(P[:-1], P[1:])]

ROOF = [((1, 4, -1.6), (2.0, 7.8, 3.1))]                    # the house under a roof while its shade is worked out
PIECES = {
    'wall_rich_blank': (wall_rich, {}, dict(eave=True)), 'wall_rich_door': (wall_rich, dict(what='door'), dict(eave=True)), 'wall_rich_window': (wall_rich, dict(what='window'), dict(eave=True)),
    'wall_rich_upper': (wall_rich, dict(what='window', high=UPPER), dict(ground=False, near=[((1, 0, 2.5), (6, 1.3, 0.4))])),
    'fire_rich_low': (firewall, dict(top=7.3, end=0, front=True), {}), 'fire_rich_high': (firewall, dict(top=8.75, end=7.2), {}),
    'door_rich': (door_rich, {}, dict(near=[((0.4, 0, 2.3), (4, 0.5, 0.2)), ((-0.12, 0, 1), (0.2, 0.3, 2.4))])), 'roof_rich': (roof_piece, dict(kind='rich'), dict(ground=False, near=ROOF, moss=0.25)),
    'wall_poor_blank': (wall_poor, {}, dict(eave=True)), 'wall_poor_blank2': (wall_poor, dict(shift=6.0), dict(eave=True)), 'wall_poor_door': (wall_poor, dict(what='door', shift=2.0), dict(eave=True)), 'wall_poor_window': (wall_poor, dict(what='window', shift=4.2), dict(eave=True)),
    'gable_poor_low': (wall_poor, dict(part=0), dict(ground=False)), 'gable_poor_high': (wall_poor, dict(part=1), dict(ground=False)), 'post_poor': (post_poor, {}, {}),
    'door_poor': (door_poor, {}, dict(near=[((0.4, 0, 2.2), (4, 0.4, 0.2))])), 'roof_poor': (roof_piece, dict(kind='poor'), dict(ground=False, near=ROOF, moss=0.9)), 'roof_poor_patched': (roof_piece, dict(kind='poor', patched=True), dict(ground=False, near=ROOF, moss=0.9)), 'verge_poor': (verge_poor, {}, dict(ground=False, moss=0.9)),
}
DAMP = {'rich': 0.35, 'poor': 1.0}
def scene():                                               # not a piece: the street and plain houses far away that the pieces are shown in
    street(-14, 16, -8.0, 0.35); ground(-14, 16, -8, 0.4, -0.02, 'mud', 0.005); ground(-14, 16, -8, 0.4, -0.0065, 'water', 0, 1.0); ground(-14, 16, 0.4, 12, -0.03, 'mud', 0.012, 0.08)
    for h in ((-16, 14, 9, 8, 5.4, 2.2, 0.85), (-5.5, 15.5, 8, 8, 5.8, 2.3, 0.8), (4.5, 14.5, 7, 8, 5.2, 2.2, 0.75), (13, 15, 9, 8, 6.2, 2.4, 0.8), (18, 2, 7, 8, 5.7, 2.3, 0.75), (-24, 1, 8, 8, 5.5, 2.3, 0.8), (-22, -17, 9, 6.4, 5.5, 2.3, 0.75), (-10, -18, 9, 6.4, 6.0, 2.3, 0.75), (2, -18, 8, 6.4, 5.4, 2.3, 0.75), (13, -17, 9, 6.4, 5.8, 2.3, 0.75)): far(*h)
    for x, y in JOINT_AT: tuft(x, y, -0.012, U(0.025, 0.08), kit.rng.integers(4, 11))
    q = A([[-60, -40, -0.05], [60, -40, -0.05], [60, 60, -0.05], [-60, 60, -0.05]]); flat_('field', q, A([0, 0, 1.]), q[:, :2] / 1.6, 0.42, A([[0, 1, 2], [0, 2, 3]]))
if __name__ == '__main__':
    S = int(os.environ.get('SAMPLES', 24))
    for name in sys.argv[2:] or [*PIECES, 'scene']:
        fresh(sum(map(ord, name)))
        if name == 'scene': scene(); save(name, S, ground=False); continue
        f, how, bake = PIECES[name]; f(**how); bake = dict(bake); row = [((x, 0.108, 1.7), (2, 0.184, 3.4)) for x in (-1.008, 3.008)] if name.startswith('wall') else []; bake['near'] = bake.get('near', []) + row      # walls get neighbours
        save(name, S, **{**dict(damp=DAMP['rich' if 'rich' in name else 'poor']), **bake})
