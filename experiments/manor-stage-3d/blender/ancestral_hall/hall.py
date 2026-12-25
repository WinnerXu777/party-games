"""The building: timber frame, roof, walls, lattice doors, the shrine and the way round behind it, and the forecourt.

Local axes: the front doors face -Y, X = 0 runs through the middle of the hall, floor at Z = 0, metres.
In the manor the hall stands east of the Opera Stage at the end of the east bridge, front doors facing west (see MANOR in build.py).

    y -6.0  garden wall with the moon gate            y 6.4-7.75  shrine, closed at the back by a board screen
    y -0.9  edge of the veranda                       y 7.8-9.5   passage behind the shrine
    y  1.8  door wall                                 x -5.6, y 8.65  side door (towards the Counting House)
"""
import math
import numpy as np
from opera_stage import architecture as OA, kit
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, around, beam, extrude, join, place, rbox, revolve, scatter, sheet, tube

PI = math.pi
rng = np.random.default_rng(41)
XF, XG = 2.2, 5.6                                                  # inner frames, gable walls
YS = (0.0, 1.8, 7.8, 9.6)                                          # column lines
PURLINS = [(-0.92, 3.33), (0.0, 3.72), (1.8, 4.57), (3.3, 5.42), (4.8, 6.47), (6.3, 5.42), (7.8, 4.57), (9.6, 3.72), (10.5, 3.33)]
REL = {}                                                           # carved reliefs, filled by build.py
LIVE = False                                                       # True: carvings carry their place on the picture sheets of carvings.py, for the version drawn live
C = kit.collection


# ------------------------------------------------------------------ carving and shaped timber
def relief(name, step=2, pierce=True, back=0.012, scale=1.0, seg=None, segz=None):
    """Carved panel from a height field: front face at -Y, solid sides, pierced where the height is zero. seg and segz cut out a part (x0, x1), (z0, z1)."""
    R = REL[name]; H = R.H[::step, ::step] * scale; x, z = R.x[::step], R.z[::step]
    if seg: k = (x >= seg[0]) & (x <= seg[1]); H, x = H[:, k], x[k]
    if segz: k = (z >= segz[0]) & (z <= segz[1]); H, z = H[k], z[k]
    nz, nx = H.shape; solid = H > 2e-4 if pierce else np.ones_like(H, bool); X, Z = np.meshgrid(x, z); idx = np.arange(nx * nz).reshape(nz, nx); q = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1); keep = solid[:-1, :-1] & solid[:-1, 1:] & solid[1:, 1:] & solid[1:, :-1]
    front = np.stack([X, -H, Z], -1).reshape(-1, 3); g = H.min(); e = np.sqrt(np.clip((H - g) / max(H.max() - g, 1e-6), 0, 1)).ravel(); F = q[keep]; vs, qs, es = [front], [F], [e]                       # the root lifts stems and leaves out of the dark ground, so they are gilded too
    if pierce:                                                     # walls round every hole, down to the back
        E = np.vstack([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 3]], F[:, [3, 0]]]); key = np.sort(E, 1); u, inv, cnt = np.unique(key[:, 0] * nx * nz + key[:, 1], return_inverse=True, return_counts=True); B = E[cnt[inv.ravel()] == 1]; bk = front.copy(); bk[:, 1] = back; vs.append(bk); es.append(e * 0); m = len(front); qs.append(np.stack([B[:, 1], B[:, 0], B[:, 0] + m, B[:, 1] + m], 1))
    v, f, e = np.vstack(vs), np.vstack(qs), np.concatenate(es); used = np.unique(f); re = np.zeros(len(v), np.int64); re[used] = np.arange(len(used)); return Geo(v[used], re[f], edge=e[used], uv=on_sheet(name, v[used]))

def on_sheet(name, v):
    """Where the points of a carving lie on the picture sheets; nothing for the full model."""
    if not LIVE: return None
    from ancestral_hall import carvings
    return carvings.place(name, v[:, 0], v[:, 2])

def hollow(w, h, d):
    """Inside of a box that is open at the front (-Y): two sides, floor, ceiling and back, all facing inwards. Front opening centred on the origin."""
    a, b = w / 2, h / 2; v = [(-a, 0, -b), (a, 0, -b), (a, 0, b), (-a, 0, b), (-a, d, -b), (a, d, -b), (a, d, b), (-a, d, b)]
    parts = [[v[i] for i in q] for q in ((4, 5, 6, 7), (0, 1, 5, 4), (3, 7, 6, 2), (0, 4, 7, 3), (1, 2, 6, 5))]; return join([Geo(q, [(0, 1, 2, 3)]) for q in parts])

def boards_across(b, w, h, d, mat, n, M):
    """Narrow panel made of n loose-fitting boards side by side."""
    for k in range(n): b.add(rbox(w / n - 0.004, d, h, 0.004, 1, "z"), mat, M @ T((k - (n - 1) / 2) * w / n, 0, 0))

def brick_patch(b, loose, w, h, M, seed):
    """Where the plaster has come away: courses of grey brick a finger's depth behind the face, with a ragged rim of plaster. One brick is left out (loose = (course, index)) and returned as (centre x, centre z, width, height)."""
    r = np.random.default_rng(seed); bw, bh, j = 0.285, 0.098, 0.011; n = int(h / (bh + j)) + 1; gap = None; b.add(sheet(lambda U, V: ((U - 0.5) * w, 0.036 + 0 * U, (V - 0.5) * h), 1, 1), "mortar", M) if loose is None else None
    for c in range(n):
        z = -h / 2 + (c + 0.5) * (bh + j); x = -w / 2 - bw * (0.5 if c % 2 else 0.95); k = 0
        while x < w / 2:
            x0, x1 = max(x, -w / 2), min(x + bw, w / 2); z1 = min(z + bh / 2, h / 2)
            if x1 - x0 > 0.02 and z1 - (z - bh / 2) > 0.02:
                if loose == (c, k): gap = ((x0 + x1) / 2, (z - bh / 2 + z1) / 2, x1 - x0, z1 - z + bh / 2)
                else: b.add(rbox(x1 - x0, 0.06, z1 - z + bh / 2, 0.006, 2), "dado_brick", M @ T((x0 + x1) / 2, 0.047 + r.normal(0, 0.0025), (z - bh / 2 + z1) / 2) @ Rz(r.normal(0, 0.008)))
                k += 1
            x += bw + j
    if gap: gx, gz, gw, gh = gap; xs, zs = [-w / 2, gx - gw / 2, gx + gw / 2, w / 2], [-h / 2, gz - gh / 2, gz + gh / 2, h / 2]; [b.add(Geo([(xs[i], 0.038, zs[k]), (xs[i + 1], 0.038, zs[k]), (xs[i + 1], 0.038, zs[k + 1]), (xs[i], 0.038, zs[k + 1])], [(0, 1, 2, 3)]), "mortar", M) for i in range(3) for k in range(3) if (i, k) != (1, 1)]
    m = 96; t = np.arange(m) / m * 4; e = np.floor(t).astype(int); f = t - e; O = np.where(e[:, None] == 0, np.stack([f - 0.5, 0 * f - 0.5], 1), np.where(e[:, None] == 1, np.stack([0 * f + 0.5, f - 0.5], 1), np.where(e[:, None] == 2, np.stack([0.5 - f, 0 * f + 0.5], 1), np.stack([0 * f - 0.5, 0.5 - f], 1)))) * [w, h]
    q = np.cumsum(r.normal(0, 0.010, m)); q = q - np.linspace(q[0], q[-1], m); q = np.clip(0.034 + q + 0.007 * r.normal(0, 1, m), 0.012, 0.085); I = O - np.sign(O) * np.minimum(np.abs(O), 1) * 0 - O / np.maximum(np.abs(O / [w / 2, h / 2]).max(1), 1e-6)[:, None] * 0; c_ = np.abs(O) / [w / 2, h / 2]; I = O - np.sign(O) * q[:, None] * np.clip((c_ - 0.70) / 0.30, 0, 1)
    ring = lambda P, y: np.stack([P[:, 0], np.full(m, y), P[:, 1]], 1); v = np.vstack([ring(O, 0.0), ring(I, 0.0), ring(I + np.sign(I) * 0.004, 0.040)]); b.add(Geo(v, [(k, (k + 1) % m, m + (k + 1) % m, m + k) for k in range(m)] + [(m + k, m + (k + 1) % m, 2 * m + (k + 1) % m, 2 * m + k) for k in range(m)]), "plaster", M); return gap

def trim(g, f):
    """Cut a sheet along f = 0 and keep the part where f > 0. Corners just outside are pulled on to the line, so the edge is smooth."""
    q = g.q[(f[g.q] > 0).any(1)]; E = np.vstack([q[:, [i, (i + 1) % 4]] for i in range(4)] + [q[:, [0, 2]], q[:, [1, 3]]]); E = np.vstack([E, E[:, ::-1]]); E = E[(f[E[:, 0]] <= 0) & (f[E[:, 1]] > 0)]; t = f[E[:, 0]] / (f[E[:, 0]] - f[E[:, 1]]); n = len(g.v); w = np.bincount(E[:, 0], minlength=n)
    move = lambda P: P + np.stack([np.bincount(E[:, 0], (P[E[:, 1], k] - P[E[:, 0], k]) * t, n) for k in range(P.shape[1])], 1) / np.maximum(w, 1)[:, None]; return Geo(move(g.v), q, uv=move(g.uv))

def torn(g, seed, holes=5, size=0.085):
    """Paper with finger holes and one long rip. The edges of every hole are pushed about, so they do not follow the grid."""
    r = np.random.default_rng(seed); lo, hi = g.v.min(0), g.v.max(0); x, z = g.v[:, 0], g.v[:, 2]; d = np.full(len(x), 9.0); at = [(r.uniform(lo[0] + 0.05, hi[0] - 0.05), r.uniform(lo[2] + 0.06, hi[2] - 0.2), size * r.uniform(0.25, 0.8), size * r.uniform(0.25, 0.8), 0.0) for _ in range(holes)] + [(r.uniform(lo[0] + 0.10, hi[0] - 0.10), lo[2] + (hi[2] - lo[2]) * r.uniform(0.35, 0.6), 0.055, 0.36, r.normal(0, 0.20))]
    for cx, cz, a, b, lean in at: u, v = x - cx - lean * (z - cz), z - cz; an = np.arctan2(v / b, u / a); d = np.minimum(d, np.hypot(u / a, v / b) / (1 + 0.28 * np.sin(an * 3 + cx * 40) + 0.16 * np.sin(an * 7 + cz * 30)))
    d = d + 0.10 * np.sin(x * 260 + 5 * np.sin(z * 90)) * np.sin(z * 230 + 4 * np.sin(x * 70)); o = trim(Geo(g.v.copy(), g.q, uv=g.uv), d - 1); near = np.exp(-((d - 1) / 0.35) ** 2); o.v[:, 1] += near * r.uniform(-0.022, 0.010, len(d)); o.v[:, 0] += near * r.normal(0, 0.0025, len(d)); o.v[:, 2] += near * r.normal(0, 0.0025, len(d)); return o

def staple(b, x, z):
    """Iron bracket on the inside of a door leaf that takes the bar."""
    b.add(join([rbox(0.05, 0.012, 0.13, 0.003), rbox(0.05, 0.075, 0.012, 0.003).at(T(0, 0.034, -0.040)), rbox(0.05, 0.012, 0.075, 0.003).at(T(0, 0.072, -0.008))]), "iron", T(x, 0.032, z))

def slab(w, d, h, ch=0.0022):
    """Floor tile or roof brick seen from one side only: face at Z = h / 2, bevelled rim and sides, no back. 18 triangles."""
    a, b = w / 2, d / 2; ring = lambda i, z: [(-a + i, -b + i, z), (a - i, -b + i, z), (a - i, b - i, z), (-a + i, b - i, z)]; v = ring(ch, h / 2) + ring(0, h / 2 - ch) + ring(0, -h / 2)
    return Geo(v, [(0, 1, 2, 3)] + [(i + k, i + (k + 1) % 4, i - 4 + (k + 1) % 4, i - 4 + k) for i in (4, 8) for k in range(4)], edge=[0.0] * 4 + [1.0] * 4 + [0.3] * 4)

def plate(P, h):
    """Flat piece with any outline (counter-clockwise), top at Z = h / 2, no back."""
    n = len(P); return Geo([(x, y, h / 2) for x, y in P] + [(x, y, -h / 2) for x, y in P], [(n + k, n + (k + 1) % n, (k + 1) % n, k) for k in range(n)], g=[range(n)])

def raised(name, step=1, sink=0.0008):
    """Carving that stands out of a solid board: only the motifs, their rims sunk a hair below the face so no edge shows. Front face at -Y."""
    R = REL[name]; H = R.H[::step, ::step]; x, z = R.x[::step], R.z[::step]; nz, nx = H.shape; X, Z = np.meshgrid(x, z); idx = np.arange(nx * nz).reshape(nz, nx); q = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1); on = H > 2e-4
    f = q[on[:-1, :-1] | on[:-1, 1:] | on[1:, 1:] | on[1:, :-1]]; used = np.unique(f); re = np.zeros(nx * nz, np.int64); re[used] = np.arange(len(used)); v = np.stack([X, sink - H, Z], -1).reshape(-1, 3)[used]; return Geo(v, re[f], uv=on_sheet(name, v), edge=np.sqrt(np.clip(H / max(H.max(), 1e-6), 0, 1)).ravel()[used])

def apron(name, W, h, t=0.022):
    """牙板: the board under a table top. Cusped lower edge with a rounded bead, scrollwork on the face. Top edge at Z = 0, front at -Y."""
    u = np.linspace(-1, 1, 141); q = np.abs(u); k = np.clip((q - 0.91) / 0.09, 0, 1); low = -h * (0.62 + 0.38 * k * k * (3 - 2 * k) + 0.07 * np.sin(np.clip((q - 0.74) / 0.17, 0, 1) * PI) ** 2 + 0.13 * np.exp(-(u * W / 2 / 0.045) ** 2)); P = np.stack([u * W / 2, low], 1)
    bead = tube(np.stack([P[:, 0] * (1 - 0.006 / W), 0 * u - t / 2, low + 0.006], 1), 0.0034, 6); return [extrude([*map(tuple, P), (W / 2, 0), (-W / 2, 0)], t, 0.0025, "x"), bead, raised(name).at(T(0, -t / 2, -0.31 * h))]

def moon_beam(L, h, d, crown=0.05):
    """月梁: crescent beam along X, back arched, ends drawn down and rounded, a carved groove at each shoulder."""
    t = np.linspace(-1, 1, 33); top = h / 2 + crown * (1 - np.abs(t) ** 2.6) - 0.16 * h * np.clip((np.abs(t) - 0.86) / 0.14, 0, 1) ** 2; low = -h / 2 + crown * 1.3 * (1 - np.abs(t) ** 6) ; pts = [(a * L / 2, b) for a, b in zip(t, low)] + [(a * L / 2, b) for a, b in zip(t[::-1], top[::-1])]; G = [extrude(pts, d, 0.022)]
    for sg in (-1, 1):
        for f in (-1, 1):
            a = np.linspace(0, 1, 14); P = np.stack([sg * (L / 2 - 0.10 - 0.34 * a), np.full(14, f * (d / 2 + 0.001)), -h * 0.30 + h * 0.62 * np.sin(a * PI / 2) - 0.02], 1); G.append(tube(P, np.linspace(0.011, 0.004, 14), 6)); s = kit.spiral(sg * (L / 2 - 0.13), -h * 0.20, 0.05, 0.010, 0 if sg < 0 else PI, 1.3 * sg, 18); s[:, 1] = f * (d / 2 + 0.001); G.append(tube(s, 0.007, 6))
    return join(G)

def poses(ob, **states):
    """Fixed positions a game can switch between, kept on the object itself: name=(location, rotation). Used by build.py --state."""
    for k, (loc, rot) in states.items(): ob["pose_" + k] = [float(v) for v in (*loc, *rot)]

def post(b, x, y, z1, r=0.19, mat="post", z0=0.0):
    n = len(b.items); OA.column(b, x, y, z0, z1, r, mat, "bluestone", 0.32); b.items[n:] = [i for i in b.items[n:] if i[1] != "gold"]

def roof_z(y):
    p = np.array(PURLINS); return np.interp(y, p[:, 0], p[:, 1])


# ------------------------------------------------------------------ frame and roof
def frames():
    """抬梁式: columns, crescent beams, carved hump blocks, purlins, ties and braces."""
    c = C("Hall frame"); b = Builder("columns")
    for sx in (-1, 1):
        for x in (XF, XG):
            for y in YS: post(b, sx * x, y, roof_z(y) - 0.10, 0.195 if x == XF else 0.17)
    b.build(c); b = Builder("beams"); hump = relief("hump", 2)
    for x in (-XG, -XF, XF, XG):
        w = 0.26 if abs(x) == XF else 0.20; F = T(x, 0, 0) @ Rz(PI / 2)
        b.add(moon_beam(5.96, 0.44, w, 0.06), "timber", F, T(4.8, 0, 4.16)); b.add(moon_beam(3.10, 0.34, w * 0.9, 0.04), "timber", F, T(4.8, 0, 5.03)); b.add(rbox(0.86, w * 0.8, 0.26, 0.05, 3), "timber", F, T(4.8, 0, 5.34)); b.add(rbox(0.30, w * 0.8, 0.92, 0.03, 2, "z"), "timber", F, T(4.8, 0, 5.86))
        for y in (3.3, 6.3): b.add(rbox(0.66, w * 0.85, 0.24, 0.05, 3), "timber", F, T(y, 0, 4.52)); b.add(rbox(0.32, w * 0.95, 0.34, 0.02, 2), "timber", F, T(y, 0, 4.76)); b.add(rbox(0.30, w, 0.18, 0.02, 2), "timber", F, T(y, 0, 5.24))
        for y0, y1 in ((0, 1.8), (7.8, 9.6)): b.add(moon_beam(y1 - y0 - 0.02, 0.30, w * 0.8, 0.05), "timber", F, T((y0 + y1) / 2, 0, 3.36)); b.add(rbox(0.26, w * 0.7, 0.34, 0.05, 3), "timber", F, T((y0 + y1) / 2, 0, 3.74))
        for f in (-1, 1) if abs(x) == XF else (-1 if x > 0 else 1,):                                       # carved humps show on both faces
            for y, z, s in ((3.3, 4.53, 1.0), (6.3, 4.53, 1.0), (4.8, 5.36, 1.15)): b.add(hump, "carved", T(x, y, z), Rz(PI / 2 * f), T(0, -w * 0.43, 0), S(s))
    b.build(c); b = Builder("purlins_and_ties"); brace = relief("brace", 2, back=0.030, scale=1.6)
    for y, z in PURLINS[1:-1]:
        for x0, x1 in ((-XG - 0.1, -XF), (-XF, XF), (XF, XG + 0.1)): L = x1 - x0; b.add(revolve([(0.0, 0), (0.112, 0), (0.118, 0.02), (0.118, L - 0.02), (0.112, L), (0, L)], 22).at(Ry(PI / 2)), "timber", T(x0, y, z)); b.add(rbox(L, 0.07, 0.17, 0.01), "timber", T((x0 + x1) / 2, y, z - 0.21))
    for y, z, h in ((0.0, 3.30, 0.34), (1.8, 4.05, 0.30), (7.8, 4.05, 0.30), (9.6, 3.30, 0.30)):
        for x0, x1 in ((-XG, -XF), (-XF, XF), (XF, XG)):
            L = x1 - x0; b.add(rbox(L, 0.13, h, 0.018, 2), "timber", T((x0 + x1) / 2, y, z))
            for sg, x in ((1, x0 + 0.18), (-1, x1 - 0.18)):
                if y in (0.0, 1.8, 7.8): s = 1.0 if L > 4 else 0.8; b.add(brace, "carved", T(x + sg * 0.34 * s, y - 0.02, z - h / 2 - 0.20 * s) @ S(sg * s, 1, s))
    b.build(c)

def roof():
    """Round rafters with thin grey bricks between them (望砖), limewashed joints, and clay tiles outside."""
    c = C("Hall roof"); P = np.array(PURLINS); b = Builder("rafters"); pitch = 0.212; xs = np.arange(-5.62, 5.63, pitch); bricks = []; lift = 0.165
    for k in range(len(P) - 1):
        (y0, z0), (y1, z1) = P[k], P[k + 1]; L = math.hypot(y1 - y0, z1 - z0); u = np.array([0, y1 - y0, z1 - z0]) / L; nrm = np.array([0, -u[2], u[1]]); M0 = kit.frame(np.array([0, y0, z0]), (1, 0, 0), u, nrm)
        for x in xs: b.add(revolve([(0.0, -0.03), (0.040, -0.03), (0.043, 0.0), (0.043, L + 0.03), (0, L + 0.03)], 10).at(Rx(-PI / 2)), "rafter", M0 @ T(x + rng.normal(0, 0.004), 0, lift) @ Rz(rng.normal(0, 0.002)))
        m = int(L / 0.108)
        for i in range(m):
            for x in xs[:-1] + pitch / 2: bricks.append(M0 @ T(x + rng.normal(0, 0.003), (i + 0.5) * L / m, lift + 0.053 + abs(rng.normal(0, 0.0016))) @ Rz(rng.normal(0, 0.012)) @ Ry(rng.normal(0, 0.012)))
    b.build(c); t = Builder("tpl_roof_brick"); t.add(slab(pitch - 0.006, 0.104, 0.018, 0.003).at(Rx(PI)), "roof_brick", rnd=0); tb = t.build(C("Templates")); scatter("roof_bricks", tb, bricks, c)
    s = Builder("roof_deck")                                       # mortar bed above the bricks keeps the sky out
    for k in range(len(P) - 1): (y0, z0), (y1, z1) = P[k], P[k + 1]; s.add(sheet(lambda U, V: ((U - 0.5) * 11.5, y0 + (y1 - y0) * V, z0 + (z1 - z0) * V + lift + 0.085), 1, 1), "lime")
    s.build(c); OA.tile_templates(C("Templates")); cov, pan, cap, drp = [], [], [], []; q = np.linspace(P[0, 0] - 0.10, 4.8, 200); z = roof_z(np.maximum(q, P[0, 0])) + 0.32 - 0.41 * np.clip(P[0, 0] - q, 0, 1); A = np.r_[0, np.cumsum(np.hypot(np.diff(q), np.diff(z)))]
    for i in range(55):
        for cover in (True, False):
            x = -5.72 + (i + (0 if cover else 0.5)) * 0.2118
            for j, a in enumerate(np.arange(0, A[-1], 0.165)):
                y = np.interp(a, A, q); y2 = np.interp(a + 0.05, A, q); z0, z2 = np.interp(y, q, z), np.interp(y2, q, z); u = kit.unit([0, y2 - y, z2 - z0]) if y2 > y else u; w = rng.normal(0, 1, 3); F = kit.frame(np.array([x + 0.004 * w[0], y, z0 + (0.05 if cover else 0)]), (1, 0, 0), u, np.cross((1, 0, 0), u)) @ Rx(-0.07) @ Rz(0.02 * w[1]) @ Ry(0.02 * w[2])
                (cov if cover else pan).append(F)
                if j == 0: (cap if cover else drp).append(F @ T(0, -0.045, 0))
    for nm, l in (("cover", cov), ("pan", pan), ("eave_cover", cap), ("drip", drp)): scatter("hall_tiles_" + nm, OA.TPL[nm], l, c)
    r = Builder("hall_ridge"); r.add(rbox(11.8, 0.24, 0.42, 0.03, 2), "roof_tile", T(0, 4.8, 6.92)); r.add(rbox(11.9, 0.34, 0.09, 0.03, 2), "roof_tile", T(0, 4.8, 7.16)); r.build(c)


# ------------------------------------------------------------------ floor and walls
TILE = (0.44, 25, 22)                                              # width, and how many across and deep
LOOSE_TILES = {"A": (3, 5, "x"), "B": (18, 5, "-x"), "C": (12, 7, "y"), "D": (8, 19, "x"), "E": (19, 20, "-x"), "F": (4, 12, "x")}     # column, row, and the side they are turned over to. C lies under the middle cushion

def tile_at(k):
    """Middle of a loose tile."""
    i, j, _ = LOOSE_TILES[k]; s, nx, ny = TILE; return (i - (nx - 1) / 2) * s, 0.36 + (j + 0.5) * s * 0.955

def on_loose(x, y): return any(abs(x - a) < 0.27 and abs(y - b) < 0.27 for a, b in map(tile_at, LOOSE_TILES))

def floors():
    """Every tile gets its own corner of the painted tile sheet, turned at random, and has settled a little differently from its neighbours."""
    c = C("Hall shell"); b = Builder("floor_bricks"); s, nx, ny = TILE; r = np.random.default_rng(6)
    def paint(g, w, d):                                            # sheet: four tiles across, two up
        k, turn = r.integers(0, 8), r.integers(0, 4); u, v = g.v[:, 0] / w, g.v[:, 1] / d
        for _ in range(turn): u, v = -v, u
        g.uv = np.stack([(k % 4 + 0.5 + np.clip(u, -0.499, 0.499)) / 4, (k // 4 + 0.5 + np.clip(v, -0.499, 0.499)) / 2], 1); return g
    sag = [(r.uniform(-5, 5), r.uniform(1, 9), r.uniform(0.5, 1.3), r.uniform(-0.004, 0.002)) for _ in range(16)]; low = lambda x, y: sum(h * math.exp(-((x - u) ** 2 + (y - v) ** 2) / q ** 2) for u, v, q, h in sag)
    loose = {(i, j): (k, way) for k, (i, j, way) in LOOSE_TILES.items()}; pits = Builder("floor_hollows")
    for i in range(nx):
        for j in range(ny):
            x = (i - (nx - 1) / 2) * s; y = 0.36 + (j + 0.5) * s * 0.955; gap = 0.0035 + abs(r.normal(0, 0.0014)); w, d = s - gap, s * 0.955 - gap; e = 0.2; tx, ty = (low(x, y + e) - low(x, y - e)) / (2 * e), -(low(x + e, y) - low(x - e, y)) / (2 * e)
            M = T(x + r.normal(0, 0.0007), y + r.normal(0, 0.0007), -0.03 + low(x, y) + min(r.normal(0, 0.0014), 0.0022)) @ Rx(tx + r.normal(0, 0.0026)) @ Ry(ty + r.normal(0, 0.0026)) @ Rz(r.normal(0, 0.0022))
            if (i, j) in loose:                                    # not bedded in lime: turns over on its edge, and there is a brick-lined hole under it
                tag, way = loose[i, j]; w, d, h = w - 0.004, d - 0.004, 0.042; ax = {"x": 0, "y": PI / 2, "-x": PI, "-y": -PI / 2}[way]; half = (w if "x" in way else d) / 2; t = Builder(f"loose_tile_{tag}"); g = paint(rbox(w, d, h, 0.0030, 1), w, d); low_ = g.v[:, 2] < -h / 2 + 0.004; g.edge = np.where(low_, 0.0, g.edge); P = Rz(-ax) @ T(-half * math.cos(ax), -half * math.sin(ax), -h / 2)
                top = Geo(g.v, g.q[(g.v[g.q][:, :, 2] > -h / 2 + 1e-4).any(1)], uv=g.uv, edge=g.edge); back = Geo([(-w / 2 + 0.003, -d / 2 + 0.003, -h / 2), (-w / 2 + 0.003, d / 2 - 0.003, -h / 2), (w / 2 - 0.003, d / 2 - 0.003, -h / 2), (w / 2 - 0.003, -d / 2 + 0.003, -h / 2)], [(0, 1, 2, 3)]); t.add(top, "floor_brick", P); t.add(back, "mortar", P)
                o = t.build(c); loc = (x + half * math.cos(ax), y + half * math.sin(ax), low(x, y) - 0.0004); poses(o, shut=(loc, (0, 0, ax)), open=((loc[0], loc[1], 0.004), (0, 3.06, ax))); o.location = loc; o.rotation_euler = (0, 0, ax)
                pits.add(hollow(s - 0.001, s * 0.955 - 0.001, 0.234), "soil", T(x, y, low(x, y) - 0.005) @ Rx(-PI / 2)); pits.add(sheet(lambda U, V: ((U - 0.5) * (s - 0.02), (V - 0.5) * (s * 0.955 - 0.02), 0.012 * np.sin(U * 7 + i) * np.cos(V * 6 + j)), 10, 10), "soil", T(x, y, -0.222)); continue
            if r.random() < 0.10:                                  # cracked across: two pieces a hair apart
                a = r.uniform(-0.35, 0.35); n = 48; t = np.linspace(-0.5, 0.5, n); k = a * t * d + 0.0052 * np.cumsum(r.normal(0, 0.62, n)) + r.normal(0, 0.0006, n); k -= k.mean(); L = [(t_ * w, k_) for t_, k_ in zip(t, k)]; g = []; st = r.bit_generator.state
                for sg in (-1, 1): pts = [(px, pz + sg * 0.0005) for px, pz in L] + ([(w / 2, d / 2), (-w / 2, d / 2)] if sg > 0 else [(w / 2, -d / 2), (-w / 2, -d / 2)]); r.bit_generator.state = st; g.append(paint(plate(pts[::sg], 0.06), w, d))
                q = float(r.random()); [b.add(p, "floor_brick", M, T(0, 0, r.normal(0, 0.0012)), Rx(r.normal(0, 0.004)), rnd=q) for p in g]
            else: b.add(paint(slab(w, d, 0.06), w, d), "floor_brick", M)
    n = lambda x, y: 0.0016 * np.sin(x * 23 + 3 * np.sin(y * 7)) * np.sin(y * 19 + 2 * np.sin(x * 5)) + 0.0010 * np.sin(x * 61) * np.sin(y * 57); lows = np.vectorize(low); g = sheet(lambda U, V: ((U - 0.5) * nx * s, 0.36 + V * ny * s * 0.955, lows((U - 0.5) * nx * s, 0.36 + V * ny * s * 0.955) - 0.0042 + n(U * 11.0, V * 9.24)), nx * 3, ny * 3); mid = g.v[g.q].mean(1); at = zip(((mid[:, 0] / s + nx / 2) // 1).astype(int), ((mid[:, 1] - 0.36) / (s * 0.955) // 1).astype(int)); g.q = g.q[[p not in loose for p in at]]; b.add(g, "joint")      # sand and dust in the joints
    b.build(c); pits.build(c)
    p = Builder("veranda_and_steps")
    for i in range(7): p.add(rbox(1.62, 0.60, 0.16, 0.014, 2), "bluestone", T(-4.92 + i * 1.64, 0.02, -0.080 + r.normal(0, 0.001))); p.add(rbox(1.62, 0.56, 0.16, 0.014, 2), "bluestone", T(-4.92 + i * 1.64, -0.57, -0.082 + r.normal(0, 0.001)))
    p.add(rbox(11.5, 1.1, 0.40, 0.02), "granite", T(0, -0.32, -0.36))
    for k in range(3): [p.add(rbox(1.30, 0.36, 0.15, 0.016, 2, "x"), "bluestone", T(sx * 0.655, -1.02 - 0.32 * k, -0.075 - 0.15 * k + 0.0)) for sx in (-1, 1)]
    p.build(c)

STRIP = lambda k: -0.6 + k * 10.6 / 24                                # the gable walls are built in 24 upright strips; a cavity takes the width of one
CAVITIES = {"niche": (-1, 17, 1.72, 2.20, 0.20), "dado_W": (-1, 7, 0.22, 0.88, 0.20), "dado_E": (1, 11, 0.22, 0.88, 0.20), "brick_E": (1, 14, 1.36, 1.78, 0.0)}      # side, strip, bottom, top, depth
BRICK_N = (-1.32, 1.33, 0.62, 0.46)                               # bare bricks in the back wall of the passage: centre x, z, width, height

def walls():
    """Limewashed gable walls in the timber frame, a brick dado, the back wall, and the opening for the side door."""
    c = C("Hall shell"); b = Builder("gable_walls"); t = Builder("wall_timbers"); Y = np.array(PURLINS)
    for sx in (-1, 1):
        door = (8.13, 9.17, 2.16) if sx < 0 else None; ys = np.r_[-0.6, Y[1:-1, 0], 10.0]
        for y0, y1 in zip(np.linspace(-0.6, 10.0, 25)[:-1], np.linspace(-0.6, 10.0, 25)[1:]):
            z0 = 0.0
            if door and y1 > door[0] + 1e-6 and y0 < door[1] - 1e-6: y0, y1 = (y0, y1); z0 = door[2]
            a, d = roof_z(y0) + 0.22, roof_z(y1) + 0.22; v = [(sx * x, y, z) for x in (5.60, 5.86) for y, z in ((y0, z0), (y1, z0), (y1, d), (y0, a))]; g = Geo(v, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1)] if sx < 0 else [(3, 2, 1, 0), (4, 5, 6, 7), (1, 5, 4, 0)]); hole = next((q for q in CAVITIES.values() if q[0] == sx and abs(STRIP(q[1]) - y0) < 1e-6), None)
            if hole: _, _, h0, h1, _ = hole; x_ = sx * 5.60; face = lambda z0_, z1_, z2_, z3_: Geo([(x_, y0, z0_), (x_, y1, z1_), (x_, y1, z2_), (x_, y0, z3_)], [(0, 1, 2, 3) if sx < 0 else (3, 2, 1, 0)]); g.q = g.q[1:]; b.add(face(z0, z0, h0, h0), "plaster"); b.add(face(h1, h1, d, a), "plaster")
            b.add(g, "plaster")
        a = roof_z(-0.6) + 0.22; b.add(Geo([(sx * 5.60, -0.6, 0), (sx * 5.86, -0.6, 0), (sx * 5.86, -0.6, a), (sx * 5.60, -0.6, a)], [(0, 1, 2, 3) if sx > 0 else (3, 2, 1, 0)]), "plaster", rnd=0.5)      # the wall's front end
        if door:                                                   # jambs cut to the exact opening
            for y0, y1 in ((np.linspace(-0.6, 10.0, 25)[19], door[0]), (door[1], np.linspace(-0.6, 10.0, 25)[23])):
                if y1 > y0: b.add(rbox(0.26, y1 - y0, door[2], 0.004), "plaster", T(sx * 5.73, (y0 + y1) / 2, door[2] / 2))
        for y in (3.3, 4.8, 6.3): t.add(rbox(0.10, 0.20, roof_z(y) - 0.2, 0.012, 1, "z"), "timber", T(sx * 5.57, y, (roof_z(y) - 0.2) / 2))
        for z, y0, y1 in ((0.10, 1.8, 7.8), (1.02, 1.8, 7.8), (2.60, 1.8, 7.8), (3.36, 0.0, 9.6)): t.add(rbox(0.12, y1 - y0, 0.17, 0.012), "timber", T(sx * 5.57, (y0 + y1) / 2, z))
        for y0, y1 in ((1.98, 3.2), (3.4, 4.7), (4.9, 6.2), (6.4, 7.62)):
            cut = next(((STRIP(q[1]), STRIP(q[1] + 1)) for n, q in CAVITIES.items() if n.startswith("dado") and q[0] == sx and y0 < STRIP(q[1]) < y1), None)
            for u, v in ((y0, cut[0]), (cut[1], y1)) if cut else ((y0, y1),): v - u > 0.01 and t.add(rbox(0.05, v - u, 0.80, 0.006, 1, "y"), "plank", T(sx * 5.585, (u + v) / 2, 0.55))
            if cut: [t.add(rbox(0.05, cut[1] - cut[0], q1 - q0, 0.005, 1, "y"), "plank", T(sx * 5.585, sum(cut) / 2, (q0 + q1) / 2)) for q0, q1 in ((0.15, 0.225), (0.875, 0.95))]
        b.add(rbox(0.36, 1.6, 1.0, 0.02), "bluestone", T(sx * 5.74, -0.2, -0.05))     # stands 4 cm proud of the plaster
    for sx, y0, y1 in ((1, 0.5, 9.85), (-1, 0.5, 8.09), (-1, 9.21, 9.85)): b.add(rbox(0.34, y1 - y0, 0.24, 0.012, 2), "bluestone", T(sx * 5.625, (y0 + y1) / 2, 0.045))       # stone footing
    b.add(rbox(11.2, 0.30, 0.24, 0.012, 2), "bluestone", T(0, 9.735, 0.045)); cavities(c, b); x, z, w, h = BRICK_N
    for x0, x1, z0, z1 in ((-5.8, x - w / 2, -0.02, 3.98), (x + w / 2, 5.8, -0.02, 3.98), (x - w / 2, x + w / 2, -0.02, z - h / 2), (x - w / 2, x + w / 2, z + h / 2, 3.98)): n = max(1, round((x1 - x0) / 0.6)); b.add(sheet(lambda U, V: (x0 + U * (x1 - x0), 0 * U + 9.77, z0 + V * (z1 - z0)), n, 1), "plaster")
    b.add(rbox(11.6, 0.05, 4.0, 0.004), "plaster", T(0, 10.005, 1.98)); t.add(rbox(11.1, 0.10, 0.14, 0.01), "timber", T(0, 9.74, 0.08)); b.build(c); t.build(c)


def cavities(c, b):
    """What the walls hide: a plastered niche behind a portrait, two loose panels in the board dado, two loose bricks where the plaster has fallen."""
    for tag, (sx, k, z0, z1, d) in CAVITIES.items():
        y0, y1 = STRIP(k), STRIP(k + 1); w = y1 - y0; M = T(sx * 5.60, (y0 + y1) / 2, (z0 + z1) / 2) @ Rz(-sx * PI / 2)
        if tag == "niche": b.add(hollow(w, z1 - z0, d), "plaster", M); b.add(rbox(w - 0.01, d + 0.01, 0.022, 0.004), "altar_wood", M @ T(0, d / 2 - 0.004, -(z1 - z0) / 2 + 0.011))
        elif tag.startswith("dado"):
            b.add(hollow(w, z1 - z0, d), "dado_brick", M); p = Builder("panel_" + tag); boards_across(p, w - 0.006, z1 - z0 - 0.008, 0.026, "plank", 3, T(0, 0, (z1 - z0) / 2)); [p.add(rbox(w - 0.03, 0.018, 0.045, 0.004), "plank", T(0, 0.021, z_)) for z_ in (0.10, z1 - z0 - 0.10)]; p.add(revolve([(0, 0), (0.009, 0.001), (0.010, 0.005), (0.005, 0.009), (0, 0.010)], 12).at(Rx(PI / 2)), "iron", T(0, -0.013, z1 - z0 - 0.05)); o = p.build(c); loc = (sx * 5.573, (y0 + y1) / 2, z0 + 0.004); poses(o, shut=(loc, (0, 0, -sx * PI / 2)), open=(loc, (1.50, 0, -sx * PI / 2))); o.location, o.rotation_euler = loc, (0, 0, -sx * PI / 2)
        else: loose_brick(c, b, "brick_E", w, z1 - z0, M, (1, 1), 14, (sx * 5.36, (y0 + y1) / 2 + 0.08, 0.052), 1.2, 0.20)
    x, z, w, h = BRICK_N; loose_brick(c, b, "brick_N", w, h, T(x, 9.77, z), (1, 1), 15, (x + 0.16, 9.50, 0.052), 0.35)

def loose_brick(c, b, tag, w, h, M, which, seed, floor, turn, deep=0.17):
    x, z, bw, bh = brick_patch(b, which, w, h, M, seed); b.add(hollow(bw, bh, deep), "dado_brick", M @ T(x, 0.038, z)); p = Builder("loose_" + tag); p.add(rbox(bw - 0.006, 0.100, bh - 0.006, 0.006, 2), "dado_brick", T(0, 0.050, 0)); o = p.build(c); at = (M @ np.array([x, 0.010, z, 1.0]))[:3]; a = math.atan2(M[1, 0], M[0, 0]); poses(o, shut=(at, (0, 0, a)), open=(floor, (0, 0, a + turn))); o.location, o.rotation_euler = at, (0, 0, a)


# ------------------------------------------------------------------ lattice doors
def leaf(name, w, h, pattern, coll, loc, angle=0.0, sg=1, lattice_h=0.60):
    """One 槅扇 leaf hung on its left edge (sg = 1) or right edge (sg = -1): paper lattice over carved panels. The object turns on its own hinge."""
    b = Builder(name); f = 0.062; d = 0.052; X = sg * w / 2; hl = h * lattice_h; zl = h - f - hl / 2; b.items = []
    for x in (f / 2, w - f / 2): b.add(rbox(f, d, h, 0.007, 2), "door_wood", T(sg * x, 0, h / 2))
    zs = [f / 2, h - f / 2, h - f - hl - f / 2, h - f - hl - f * 1.5 - 0.17, h - f - hl - f * 2.5 - 0.17 - (h - 4 * f - hl - 0.17)]
    for z in zs[:4]: b.add(rbox(w - 2 * f, d * 0.96, f, 0.006, 2), "door_wood", T(X, 0, z))
    b.add(OA.lattice(w - 2 * f + 0.02, hl, pattern, 0.016, 0.026, 0.022), "door_wood", T(X, -0.004, zl)); pane = lambda U, V: ((U - 0.5) * (w - 2 * f), 0.013 + 0.0025 * np.sin(U * 9 + V * 23) + 0.002 * np.sin(V * 31), (V - 0.5) * hl)
    p = Builder(name + "_paper"); p.add(sheet(pane, 12, 30), "door_paper", T(X, 0, zl)); q = Builder(name + "_paper_torn"); q.add(torn(sheet(pane, 44, 110), len(name) * 7 + ord(name[-1])), "door_paper", T(X, 0, zl))
    zw = h - f - hl - f - 0.085; hw = 0.17; zp = (h - f - hl - 2 * f - hw + f) / 2; hp = h - f - hl - 2 * f - hw - f
    for g, z, H_, W0, H0 in ((relief("door_waist", 3, False), zw, hw, 0.56, 0.17), (relief("door_skirt", 3, False), zp, hp, 0.56, 0.62)):
        M = T(X, -0.010, z) @ S((w - 2 * f + 0.004) / W0, 1.0, (H_ + 0.004) / H0); b.add(g, "carved_dark", M); b.add(g, "carved_dark", T(X, 0.010, z) @ Rz(PI) @ S((w - 2 * f + 0.004) / W0, 1.0, (H_ + 0.004) / H0))
    for z in (h * 0.44,): b.add(revolve([(0, 0.0), (0.022, 0.0), (0.024, 0.004), (0.010, 0.010), (0, 0.012)], 16).at(Rx(PI / 2)), "iron", T(sg * (w - f / 2), -d / 2, z)); b.add(tube([(sg * (w - f / 2) + 0.032 * math.sin(t), -d / 2 - 0.012, z - 0.032 + 0.032 * math.cos(t)) for t in np.linspace(0, 2 * PI, 18)], 0.0035, 6), "iron")
    if name in ("door_centre_3", "door_centre_4"): staple(b, sg * (w - 0.17), 1.02)
    pin = (sg * 0.026, 0.026, 0.0); loc = tuple(np.add(loc, pin)); parts = [b, p, q]                # it turns on a pin at its inner face, so it clears its neighbour
    for k in parts: k.items = [(g.at(T(*(-np.array(pin)))), m, r_) for g, m, r_ in k.items]
    ob = b.build(coll, 40); ob.location = loc; ob.rotation_euler = (0, 0, angle); poses(ob, open=(loc, (0, 0, angle if abs(angle) > 0.5 else 1.25 * sg)), shut=(loc, (0, 0, 0)))
    for g, when in ((p, "whole"), (q, "broken")): o = g.build(coll, 180); o.parent = ob; o["shown"] = when; o.hide_render = when != "whole"
    return ob

def doors():
    c = C("Doors"); b = Builder("door_frames"); y = 1.8; H = 2.86
    for x0, x1, n, tag in ((-XF, XF, 6, "centre"), (-XG, -XF, 4, "left"), (XF, XG, 4, "right")):
        a, z = x0 + 0.20, x1 - 0.20; L = z - a; m = (a + z) / 2; sill = 0.20 if n == 6 else 0.14
        b.add(rbox(L, 0.11, sill, 0.016, 2), "frame", T(m, y, sill / 2)); b.add(rbox(L, 0.13, 0.14, 0.012), "frame", T(m, y, sill + H + 0.08)); b.add(rbox(L, 0.12, 0.10, 0.012), "frame", T(m, y, 3.86)); [b.add(rbox(0.09, 0.12, 3.8, 0.010), "frame", T(q, y, 1.95)) for q in (a + 0.045, z - 0.045)]
        z0, z1 = sill + H + 0.15, 3.81; k = 3 if n == 6 else 2                                             # fixed transom lights
        for i in range(k): w = (L - 0.18) / k; q = a + 0.09 + (i + 0.5) * w; b.add(OA.lattice(w - 0.02, z1 - z0, "ice", 0.015, 0.024, 0.030), "door_wood", T(q, y, (z0 + z1) / 2)); b.add(sheet(lambda U, V: ((U - 0.5) * (w - 0.03), 0 * U + 0.012, (V - 0.5) * (z1 - z0 - 0.02)), 8, 6), "door_paper", T(q, y, (z0 + z1) / 2))
        w = (L - 0.18) / n; x = a + 0.09
        for i in range(n):
            left = i % 2 == 0; ang = {("centre", 2): 1.30, ("centre", 3): -1.12, ("centre", 1): -0.05, ("right", 1): -0.16}.get((tag, i), 0.0); hx = x + i * w + (0.002 if left else w - 0.002); leaf(f"door_{tag}_{i + 1}", w - 0.004, H, "step" if n == 6 else "grid", c, (hx, y, sill + 0.004), ang, 1 if left else -1)
    b.build(c)
    s = Builder("side_door_frame"); x = -5.70; y0, y1, h = 8.13, 9.17, 2.16; [s.add(rbox(0.36, 0.11, h + 0.2, 0.014, 2), "frame", T(x, q, h / 2 - 0.1)) for q in (y0, y1)]; s.add(rbox(0.36, 1.30, 0.14, 0.014, 2), "frame", T(x, 8.65, h + 0.02)); s.add(rbox(0.36, 1.0, 0.26, 0.014, 2), "bluestone", T(x, 8.65, -0.02)); s.build(c)
    d = Builder("side_door"); w = 0.92; H = 2.0                    # plank door on its own hinge, ajar
    for k in range(4): d.add(rbox(w / 4 - 0.003, 0.045, H, 0.005), "plank", T(w * (k + 0.5) / 4, 0, H / 2))
    for z in (0.32, 1.02, 1.72): d.add(rbox(w - 0.04, 0.035, 0.09, 0.008), "plank", T(w / 2, 0.038, z)); [d.add(kit.ball(0.013, 0.013, 0.008, 10, 5), "iron", T(w * (k + 0.5) / 4, -0.024, z), Rx(PI / 2)) for k in range(4)]
    d.add(revolve([(0, 0), (0.045, 0), (0.048, 0.006), (0.020, 0.020), (0, 0.022)], 20).at(Rx(PI / 2)), "iron", T(w - 0.10, -0.022, 1.02)); d.add(tube([(w - 0.10 + 0.05 * math.sin(t), -0.044, 0.975 + 0.05 * math.cos(t)) for t in np.linspace(0, 2 * PI, 24)], 0.006, 8), "iron"); o = d.build(c); o.location = (-5.62, 8.19, 0.12); o.rotation_euler = (0, 0, PI / 2 - 0.62); poses(o, open=(o.location, (0, 0, PI / 2 - 0.62)), shut=(o.location, (0, 0, PI / 2)))


# ------------------------------------------------------------------ shrine and screen
PEEP = (0.29, 2.19)                                                # x and height of the peephole in the boards behind the shrine

def chipped(span, z0, z1):
    """Outline of a board from span[0] to span[1] with its right (1) or left (-1) edge chipped away at the peephole, 2 cm deep and 20 cm tall."""
    a, z, side = span; k = np.array([(0.0, -0.105), (0.011, -0.075), (0.019, -0.030), (0.016, 0.020), (0.021, 0.062), (0.007, 0.090), (0.0, 0.102)]); h = PEEP[1]
    if side > 0: return [(a, z0), (z, z0)] + [(z - d, h + v) for d, v in k] + [(z, z1), (a, z1)]
    return [(a, z0), (z, z0), (z, z1), (a, z1)] + [(a + d, h + v) for d, v in k[::-1]]

def shrine():
    """神龛: carved and gilded shrine between the rear columns, open at the front, closed behind by the board screen (太师壁) that hides the passage."""
    c = C("Shrine"); b = Builder("shrine_case"); W = 3.94; y0, y1 = 6.42, 7.72; zt = 3.16; m = (y0 + y1) / 2; D = y1 - y0
    b.add(around(W / 2, D / 2, [(0.09, 0), (0.09, 0.07), (0.05, 0.09), (0.05, 0.12), (0.015, 0.15), (0.0, 0.17), (-0.03, 0.17)], 1.0), "frame", T(0, m, 0)); b.add(around(W / 2, D / 2, [(-0.03, 0.47), (0.0, 0.47), (0.02, 0.49), (0.05, 0.52), (0.06, 0.56), (0.06, 0.60), (-0.3, 0.60)], 1.0), "frame", T(0, m, 0)); pl = relief("plinth", 2, False)
    for sx in (-1, 1): b.add(rbox(0.03, D - 0.03, 0.31, 0.004), "frame", T(sx * (W / 2 - 0.016), m, 0.32)); [b.add(rbox(0.07, 0.035, 0.31, 0.005), "frame", T(sx * x, y0 + 0.0175, 0.32)) for x in (0.65, 1.935)]
    b.add(rbox(W - 0.02, 0.03, 0.31, 0.004), "frame", T(0, y1 - 0.016, 0.32)); b.add(hollow(1.23, 0.30, 0.50), "plank", T(0, y0 + 0.004, 0.32))
    for sx, tag in ((-1, "W"), (1, "E")):                          # cupboards behind the side carvings: the carved panel is a flap that drops forward
        b.add(hollow(1.215, 0.30, 0.52), "plank", T(sx * 1.2925, y0 + 0.004, 0.32)); f = Builder(f"shrine_flap_{tag}"); f.add(rbox(1.205, 0.024, 0.286, 0.005), "frame", T(0, 0.0, 0.145)); f.add(pl, "gilt_dark", T(0, -0.012, 0.145) @ S(1.02, 1, 0.80)); f.add(rbox(1.10, 0.014, 0.05, 0.004), "plank", T(0, 0.018, 0.23)); o = f.build(c); loc = (sx * 1.2925, y0 - 0.004, 0.176); poses(o, shut=(loc, (0, 0, 0)), open=(loc, (1.47, 0, 0))); o.location = loc
    dr = Builder("shrine_drawer"); dw, dd = 1.20, 0.42; dr.add(rbox(dw, 0.026, 0.275, 0.006), "frame", T(0, 0.0, 0.32)); dr.add(pl, "gilt_dark", T(0, -0.013, 0.32) @ S(1.0, 1, 0.76)); [dr.add(rbox(0.018, dd, 0.20, 0.003), "plank", T(sx * (dw / 2 - 0.05), dd / 2, 0.31)) for sx in (-1, 1)]; dr.add(rbox(dw - 0.1, 0.018, 0.20, 0.003), "plank", T(0, dd, 0.31)); dr.add(rbox(dw - 0.1, dd, 0.014, 0.003), "plank", T(0, dd / 2, 0.215))      # hidden drawer behind the middle carving
    do = dr.build(c); do.location = (0, y0 - 0.016, 0); poses(do, shut=((0, y0 - 0.016, 0), (0, 0, 0)), open=((0, y0 - 0.30, 0), (0, 0, 0)))
    for sx in (-1, 1):
        for y in (y0 + 0.05, y1 - 0.05): b.add(rbox(0.11, 0.11, zt - 0.6, 0.014, 2), "frame", T(sx * (W / 2 - 0.06), y, (zt + 0.6) / 2))
        b.add(rbox(0.05, D - 0.2, zt - 0.6, 0.006, 1, "z"), "red_old", T(sx * (W / 2 - 0.05), m, (zt + 0.6) / 2)); b.add(relief("side", 2), "gilt", T(sx * (W / 2 - 0.29), y0 + 0.03, 1.70) @ S(1.0, 1.3, 1.02)); b.add(rbox(0.05, 0.06, zt - 0.6, 0.008), "frame", T(sx * (W / 2 - 0.47), y0 + 0.04, (zt + 0.6) / 2))
    b.add(relief("valance", 2, back=0.02), "gilt", T(0, y0 + 0.02, zt - 0.28) @ S(0.96, 1.5, 1.0)); b.add(rbox(W, D, 0.06, 0.01), "frame", T(0, m, zt + 0.03)); b.add(rbox(W - 0.2, 0.05, 0.05, 0.01), "gilt", T(0, y0 + 0.02, zt - 0.51))
    b.add(around(W / 2, D / 2, [(0.0, 0), (0.05, 0.02), (0.07, 0.07), (0.05, 0.10), (0.06, 0.13), (0.16, 0.20), (0.19, 0.26), (0.19, 0.30), (0.0, 0.32)], 1.0), "frame", T(0, m, zt + 0.02)); b.add(relief("valance", 2, back=0.02), "gilt_dark", T(0, y0 - 0.10, zt + 0.50) @ S(1.02, 1.5, 0.72))
    [b.add(extrude(chipped(q, 0.6, zt), 0.05, 0.004, "z"), "red_old", T(0, y1 - 0.03, 0)) for q in ((-W / 2 + 0.05, PEEP[0], 1), (PEEP[0], 0.885, -1))]
    [b.add(rbox(x1 - x0, 0.05, z1 - z0, 0.004, 1, "z"), "red_old", T((x0 + x1) / 2, y1 - 0.03, (z0 + z1) / 2)) for x0, x1, z0, z1 in ((0.887, 1.433, 0.6, 1.372), (0.887, 1.433, 1.955, zt), (1.435, W / 2 - 0.05, 0.6, zt))]; [b.add(rbox(0.018, y1 - 0.05 - y, z1 - z0, 0.003), "plank", T(x, (y1 - 0.05 + y) / 2, (z0 + z1) / 2)) for x in (0.873, 1.447) for y, z0, z1 in ((TIERS[3][1] - 0.07, 1.362, 1.634), (TIERS[4][1] - 0.07, 1.672, 1.944))]; b.build(c)      # two pigeonholes behind the steps, reached through the flap in the board screen
    s = Builder("shrine_steps")
    for k, (z, y) in enumerate(TIERS): s.add(rbox(W - 0.24, y1 - y + 0.10, 0.035, 0.007, 2), "red_old", T(0, (y1 + y - 0.10) / 2, z - 0.018)); s.add(rbox(W - 0.24, 0.022, 0.27 if k else 0.125, 0.004), "red_old", T(0, y - 0.085, z - 0.17 if k else z - 0.0975)); s.add(rbox(W - 0.24, 0.012, 0.014, 0.003), "gilt", T(0, y - 0.105, z - 0.018))
    s.build(c); p = Builder("back_screen"); n = 7; w = 2 * (XF - 0.17) / n
    for k in range(n):
        x = -XF + 0.17 + k * w
        if k in (3, 4): p.add(extrude(chipped((x + 0.003, x + w - 0.003, 1 if k == 3 else -1), 0.02, 3.88), 0.045, 0.004, "z"), "plank", T(0, 7.80, 0))
        elif k == 5:                                               # the middle of this board is a flap: it gives on to the pigeonholes behind the shrine steps
            for z0, z1 in ((0.02, 1.372), (2.528, 3.88)): p.add(rbox(w - 0.006, 0.045, z1 - z0, 0.005, 1, "z"), "plank", T(x + w / 2, 7.80, (z0 + z1) / 2))
            f = Builder("screen_flap"); f.add(rbox(w - 0.010, 0.024, 1.146, 0.004, 1, "z"), "plank", T((w - 0.010) / 2, -0.012, 0.573)); [f.add(rbox(w - 0.06, 0.018, 0.06, 0.004), "plank", T((w - 0.010) / 2, -0.033, z)) for z in (0.16, 0.99)]; o = f.build(c); loc = (x + 0.005, 7.8225, 1.377); poses(o, shut=(loc, (0, 0, 0)), open=(loc, (0, 0, 1.85))); o.location = loc
        else: p.add(rbox(w - 0.006, 0.045, 3.86, 0.005), "plank", T(x + w / 2, 7.80, 1.95))
    for z in (0.09, 1.3, 2.6, 3.84): p.add(rbox(2 * XF - 0.3, 0.09, 0.13, 0.012), "timber", T(0, 7.83, z))
    p.build(c)

TIERS = [(0.74 + 0.31 * k, 6.70 + 0.215 * k) for k in range(5)]    # height and front line of each step of the shrine

def partitions():
    """Side bays between hall and passage: left, a plain opening behind a silk hanging; right, four closed lattice leaves."""
    c = C("Doors"); b = Builder("passage_frames"); y = 7.8
    for sx, a, z in ((-1, -XG + 0.17, -XF - 0.17), (1, XF + 0.17, XG - 0.17)):
        L = z - a; m = (a + z) / 2; b.add(rbox(L, 0.12, 0.14, 0.012), "frame", T(m, y, 2.96)); b.add(OA.lattice(L - 0.02, 0.84, "meander", 0.018, 0.03, 0.04), "door_wood", T(m, y, 3.46))
        if sx < 0:
            for x0, x1 in ((a, a + 0.86), (z - 0.86, z)):
                for k in range(3): b.add(rbox(0.284, 0.04, 2.86, 0.005), "plank", T(x0 + 0.143 + k * 0.287, y, 1.45))
                b.add(rbox(0.08, 0.12, 2.90, 0.010), "frame", T(x1 if x0 == a else x0, y, 1.45))
        else:
            for q in (a + 0.065, z - 0.045): b.add(rbox(0.13 if q < m else 0.09, 0.11, 2.86, 0.008), "frame", T(q, y, 1.46))      # jambs, clear of the column bases
            a, z = a + 0.13, z - 0.09; L = z - a
            for i in range(4):
                o = leaf(f"passage_door_{i + 1}", L / 4 - 0.004, 2.80, "grid", c, (a + i * L / 4 + (0.002 if i % 2 == 0 else L / 4 - 0.002), y, 0.06), 0.0, 1 if i % 2 == 0 else -1)
                poses(o, open=(o.location, (0, 0, 1.50 if i % 2 == 0 else -1.50)))                              # square to the wall: half of the passage stays free
            b.add(rbox(L + 0.22, 0.10, 0.06, 0.01), "frame", T(m, y, 0.03))
    b.build(c)


# ------------------------------------------------------------------ forecourt
def forecourt():
    """Small walled court with the moon gate (月洞门) that opens on the east bridge of the Opera Stage."""
    c = C("Forecourt"); b = Builder("forecourt_paving"); r = np.random.default_rng(17); g0 = -0.45
    y = -6.2
    while y < -0.95:
        d = r.uniform(0.42, 0.60); x = -7.4 - r.uniform(0, 0.6)
        while x < 7.6: w = r.uniform(0.7, 1.3); b.add(rbox(w - 0.012, d - 0.012, 0.12, 0.012, 2), "paver", T(x + w / 2, y + d / 2, g0 - 0.06 + r.normal(0, 0.003)) @ Rx(r.normal(0, 0.003)) @ Ry(r.normal(0, 0.003))); x += w
        y += d
    b.add(rbox(15.4, 7.6, 0.1, 0.01), "soil", T(0, -2.5, g0 - 0.13)); b.build(c)
    w = Builder("moon_gate_wall"); R = 1.22; zc = g0 + 1.18; h = 3.4; X = 7.6; up, down = math.atan2(h - 1.18, 2.2), math.atan2(1.28, 2.2); a = np.unique(np.r_[np.linspace(0, 2 * PI, 61), up, PI - up, PI + down, 2 * PI - down]); n = len(a) - 1      # with the four corners of the panel round the opening
    def outer(t): u, v = math.cos(t), math.sin(t); k = min((2.2 / abs(u)) if abs(u) > 1e-6 else 9e9, ((h + g0 - zc) / v) if v > 1e-6 else 9e9, ((zc - g0 + 0.1) / -v) if v < -1e-6 else 9e9); return u * k, v * k
    ring = [(R * math.cos(t), max(R * math.sin(t), g0 - zc + 0.03)) for t in a]; out = [outer(t) for t in a]
    for f in (-1, 1): v = [(p[0], f * 0.17, p[1]) for p in ring] + [(p[0], f * 0.17, p[1]) for p in out]; q = [(k, k + 1, k + 2 + n, k + 1 + n) for k in range(n)]; w.add(Geo(v, [t[::-1] for t in q] if f < 0 else q), "plaster", T(0, -6.2, zc))
    w.add(revolve([(R + 0.13, -0.21), (R + 0.02, -0.21), (R - 0.01, -0.18), (R - 0.01, 0.18), (R + 0.02, 0.21), (R + 0.13, 0.21)], 72).at(Rx(PI / 2)), "bluestone", T(0, -6.2, zc))
    for sx in (-1, 1): w.add(rbox(X - 2.2, 0.34, h, 0.01), "plaster", T(sx * (X + 2.2) / 2, -6.2, g0 + h / 2)); w.add(rbox(0.34, 9.0, h, 0.01), "plaster", T(sx * X, -1.9, g0 + h / 2))
    w.add(rbox(2 * X + 0.5, 0.62, 0.10, 0.02), "roof_tile", T(0, -6.2, g0 + h + 0.05)); w.add(rbox(2 * X + 0.5, 0.20, 0.30, 0.05, 2), "roof_tile", T(0, -6.2, g0 + h + 0.38)); tl = []
    for i in range(72):
        for sg in (-1, 1): F = T(-7.6 + i * 0.212, -6.2, g0 + h + 0.38) @ (np.eye(4) if sg < 0 else Rz(PI)) @ Rx(0.5); tl += [F @ T(0, -0.36 + 0.17 * q, 0.03) for q in range(2)]
    for sx in (-1, 1):                                             # the side walls carry the same tiled coping
        w.add(rbox(0.62, 9.0, 0.10, 0.02), "roof_tile", T(sx * X, -1.9, g0 + h + 0.05)); w.add(rbox(0.20, 9.0, 0.30, 0.05, 2), "roof_tile", T(sx * X, -1.9, g0 + h + 0.38))
        for i in range(41):
            for sg in (-1, 1): F = T(sx * X, -6.2 + i * 0.212, g0 + h + 0.38) @ Rz(sg * PI / 2) @ Rx(0.5); tl += [F @ T(0, -0.36 + 0.17 * q, 0.03) for q in range(2)]
    scatter("moon_gate_coping", OA.TPL["cover"], tl, c); w.build(c)

def side_lane():
    """The narrow walled lane outside the side door (边门): what shows when it stands open. It runs on from the forecourt's left wall."""
    c = C("Forecourt"); b = Builder("side_lane"); r = np.random.default_rng(23); y = 6.6
    while y < 11.4:
        d = r.uniform(0.40, 0.56); x = -7.5
        while x < -5.9: w = min(r.uniform(0.55, 0.95), -5.86 - x); b.add(rbox(w - 0.012, d - 0.012, 0.12, 0.012, 2), "paver", T(x + w / 2, y + d / 2, -0.20 + r.normal(0, 0.003)) @ Rx(r.normal(0, 0.003))); x += w
        y += d
    b.add(rbox(1.9, 5.4, 0.1, 0.01), "soil", T(-6.7, 9.0, -0.27)); b.add(rbox(0.34, 9.6, 3.4, 0.01), "plaster", T(-7.6, 7.4, 1.25)); b.add(rbox(0.62, 9.6, 0.10, 0.02), "roof_tile", T(-7.6, 7.4, 3.0)); b.add(rbox(0.22, 9.6, 0.26, 0.05, 2), "roof_tile", T(-7.6, 7.4, 3.16))
    b.add(rbox(1.9, 0.30, 3.4, 0.01), "plaster", T(-6.7, 6.5, 1.25)); [b.add(rbox(w, 0.30, h, 0.006), "plaster", T(x, 11.6, z)) for w, h, x, z in ((0.10, 3.4, -7.60, 1.25), (0.10, 3.4, -5.80, 1.25), (1.72, 0.93, -6.7, 2.485))]        # an opening 1.70 m wide and 2.02 m high for the Rockery Grotto's west gate
    b.add(rbox(0.30, 1.76, 3.4, 0.01), "plaster", T(-5.75, 10.86, 1.25), rnd=0.5); b.add(rbox(0.56, 1.76, 0.10, 0.02), "roof_tile", T(-5.75, 10.86, 3.0), rnd=0.5); b.add(rbox(0.20, 1.76, 0.26, 0.05, 2), "roof_tile", T(-5.75, 10.86, 3.16), rnd=0.5)      # from the hall's corner to the end of the lane
    p = Builder("side_lane_end"); p.add(rbox(1.72, 0.24, 2.59, 0.006), "plaster", T(-6.7, 11.62, 0.735)); p.build(C("Beyond the gate"))       # stands in for that gate while the grotto is not loaded
    b.add(rbox(0.40, 1.10, 0.14, 0.014, 2), "bluestone", T(-6.06, 8.65, -0.09)); b.build(c)

PATH_END = -10.3                                                    # x = 26.1 on the Opera Stage's axes, where the slabs of its bridge end

def beyond_gate():
    """What shows through the moon gate. `gate_path` belongs to the hall: it leads from the gate to the last slabs of the Opera Stage's east bridge. `bridge_end` stands in for the bridge and a dark garden wall while the Opera Stage is not loaded: hide the collection `Beyond the gate` once the two scenes are joined."""
    c = C("Beyond the gate"); far = Builder("bridge_end"); near = Builder("gate_path"); at = lambda y: near if y > PATH_END else far; r = np.random.default_rng(31); y = -6.45
    while y > -13.0:
        d = r.uniform(0.42, 0.60); x = -1.35
        while x < 1.35: w = min(r.uniform(0.7, 1.1), 1.40 - x); at(y - d / 2).add(rbox(w - 0.012, d - 0.012, 0.12, 0.012, 2), "paver", T(x + w / 2, y - d / 2, -0.51 + r.normal(0, 0.003))); x += w
        y -= d
    for sx in (-1, 1):
        for k in range(6): b = at(-7.0 - 1.15 * k); b.add(rbox(0.16, 0.16, 0.86, 0.02, 2), "bluestone", T(sx * 1.48, -7.0 - 1.15 * k, -0.02)); b.add(rbox(0.21, 0.21, 0.10, 0.03, 2), "bluestone", T(sx * 1.48, -7.0 - 1.15 * k, 0.45))
        for k in range(5): b = at(-8.15 - 1.15 * k); b.add(rbox(0.07, 1.0, 0.36, 0.01), "bluestone", T(sx * 1.48, -7.575 - 1.15 * k, -0.18)); b.add(rbox(0.10, 1.0, 0.09, 0.02), "bluestone", T(sx * 1.48, -7.575 - 1.15 * k, 0.18))
    near.add(rbox(3.3, 4.1, 0.1, 0.01), "soil", T(0, -8.35, -0.62), rnd=0.5); far.add(rbox(30, 6.5, 0.1, 0.01), "soil", T(0, -9.6, -0.64), rnd=0.5); near.build(C("Forecourt")); b = far
    b.add(rbox(30, 7.0, 0.1, 0.01), "soil", T(0, -16.3, -0.58)); b.add(rbox(26, 0.34, 3.2, 0.01), "plaster", T(0, -16.0, 1.1)); b.add(rbox(26.4, 0.62, 0.10, 0.02), "roof_tile", T(0, -16.0, 2.75)); b.add(rbox(26.4, 0.22, 0.26, 0.05, 2), "roof_tile", T(0, -16.0, 2.9)); b.build(c)

def bamboo():
    """Bamboo against the left garden wall: the moon throws its shadow on the paper doors."""
    from opera_stage import garden
    import bpy
    tc = C("Templates"); K = garden.foliage_templates(tc); c = C("Forecourt")
    for k, (x, y, s, a) in enumerate(((-5.6, -3.9, 0.92, 0.3), (-6.6, -2.6, 0.80, 2.0), (5.9, -4.6, 0.85, 4.0), (-7.05, 9.75, 0.62, 1.1), (-2.7, -9.6, 0.95, 0.9), (3.0, -11.0, 1.05, 2.6), (0.4, -14.6, 1.0, 5.1))):
        col = bpy.data.collections.new(f"bamboo_{k}"); tc.children.link(col); garden.bamboo_clump(f"bamboo_{k}", col, K, 71 + k, 13); place(f"bamboo_{k}", col, T(x, y, -0.45) @ Rz(a) @ S(s), c if y > -6 else C("Beyond the gate"))


def build(art):
    frames(); roof(); floors(); walls(); doors(); shrine(); partitions(); forecourt(); side_lane(); beyond_gate(); bamboo()
