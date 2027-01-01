"""The animals: Rocketbox bodies (MIT, see LICENSE-Rocketbox.md) with small movements of our own. python3 beasts.py X OUT   (X: what unpack.py wrote)
Writes OUT/beasts.bin and OUT/beasts.json in the same form as people.bin, so that the page draws them with the same code."""
import sys, json, gzip, numpy as np
X, OUT = sys.argv[1:3]; blob = []; at = 0; index = dict(kinds=['skin', 'clay'], layers=[], rigs={}, clips={}, meshes={})
def put(a):
    global at
    a = np.ascontiguousarray(a); b = a.tobytes(); b += b'\0' * (-len(b) % 4); o = at; blob.append(b); at += len(b); return [o, a.size]
def quat(R):
    q = np.zeros(4); t = np.trace(R)
    if t > 0: s = np.sqrt(t + 1) * 2; q[:] = (R[2, 1] - R[1, 2]) / s, (R[0, 2] - R[2, 0]) / s, (R[1, 0] - R[0, 1]) / s, s / 4
    else: i = np.argmax(np.diag(R)); j, k = (i + 1) % 3, (i + 2) % 3; s = np.sqrt(1 + R[i, i] - R[j, j] - R[k, k]) * 2; q[i] = s / 4; q[j] = (R[j, i] + R[i, j]) / s; q[k] = (R[k, i] + R[i, k]) / s; q[3] = (R[k, j] - R[j, k]) / s
    return q
rot = lambda ax, a: (lambda c, s: {'x': np.array([[1, 0, 0], [0, c, -s], [0, s, c]]), 'y': np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]), 'z': np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])}[ax])(np.cos(a), np.sin(a))
def pose(d, turns, lift=0):
    "turns: bone -> list of (axis, angle), in the axes of the world, round the bone's own joint"
    B = list(d['bones']); P = d['parent']; M = []
    for i, b in enumerate(B):
        m = np.eye(4) if P[i] < 0 else M[P[i]].copy(); 
        if P[i] < 0: m[2, 3] += lift
        for ax, a in turns.get(b, []): r = np.eye(4); c = d['rest'][i, :3, 3]; r[:3, :3] = rot(ax, a); r[:3, 3] = c - r[:3, :3] @ c; m = m @ r
        M.append(m)
    return np.array(M)
def uniq(d):
    key = {}; V, UV, N, WI, WW, T = [], [], [], [], [], []; v = d['v']; t = d['t']; f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); n = np.zeros_like(v)
    for k in range(3): np.add.at(n, t[:, k], f)
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
    for tri, uv in zip(t, d['uv']):
        r = []
        for a, u in zip(tri, uv):
            k = (int(a), round(float(u[0]), 4), round(float(u[1]), 4))
            if k not in key: key[k] = len(V); V.append(v[a]); UV.append([u[0] % 1.0001, 1 - u[1] % 1.0001]); N.append(n[a]); WI.append(d['wi'][a]); WW.append(d['ww'][a])
            r.append(key[k])
        T.append(r)
    return [np.array(q) for q in (V, UV, N, WI, WW, T)]
def tube(pts, rs, sides=9):
    pts = np.array(pts, float); V, N, T = [], [], []
    for i, (p, r) in enumerate(zip(pts, rs)):
        z = pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]; z /= np.linalg.norm(z); x = np.cross([0, 1, 0.1], z); x /= np.linalg.norm(x); y = np.cross(z, x)
        for j in range(sides): a = j / sides * 2 * np.pi; q = x * np.cos(a) * 1.25 + y * np.sin(a) * .8; V.append(p + q * r); N.append(q)
    for i in range(len(pts) - 1):
        for j in range(sides): a, b = i * sides + j, i * sides + (j + 1) % sides; T += [[a, b, b + sides], [a, b + sides, a + sides]]
    return np.array(V), np.array(N), np.array(T)
FOUR = dict(L='LH', R='RH')
def quad(d, name, A, lift, spd):
    legs = [('L Thigh', 'L Calf', 'L Foot', 0.), ('R Thigh', 'R Calf', 'R Foot', .5), ('L UpperArm', 'L Forearm', 'L Hand', .25), ('R UpperArm', 'R Forearm', 'R Hand', .75)]; B = list(d['bones']); neck = [b for b in B if b.startswith('Neck')]; tail = [b for b in B if b.startswith('Tail')]; C = {}
    def body(t, k=1): o = {}; [o.setdefault(b, []).append(('z', .13 * k * np.sin(t * 6.283 + i * .5) / len(tail) * 2.5)) for i, b in enumerate(tail)]; return o
    F = []
    for i in range(60):
        t = i / 60; o = body(t); o['Spine1'] = [('x', .008 * np.sin(t * 12.566))]; o['Head'] = [('z', .16 * np.sin(t * 6.283) ** 3), ('x', .05 * np.sin(t * 6.283 * 2))]; [o.setdefault(b, []).append(('z', .07 * np.sin(t * 6.283) ** 3)) for b in neck]; [o.setdefault(e, []).append(('z', .25 * max(0, np.sin(t * 6.283 * 3 + j)) ** 6)) for j, e in enumerate(b for b in B if b.startswith('Ear'))]; F.append(pose(d, o))
    C['stand'] = (F, 12, 0); F = []; down = {'Bull_Brown_01': .66, 'Pig_Pink_01': .34, 'Goat_White_01': 1.0, 'Deer_Roe_Tabby_01': 1.05, 'Horse_LightBrown_01': 1.05}.get(name, .8)
    for i in range(60):
        t = i / 60; o = body(t); [o.setdefault(b, []).append(('x', down * 1.25 / len(neck))) for b in neck]; o['Head'] = [('x', -down * .25 + .06 * np.sin(t * 6.283 * 5)), ('z', .1 * np.sin(t * 6.283))]; F.append(pose(d, o))
    C['eat'] = (F, 12, 0); F = []; n = 32
    for i in range(n):
        t = i / n; o = body(t, .6)
        for a, b, c, ph in legs:
            p = (t + ph) % 1; q = p / .62 if p < .62 else (p - .62) / .38; s = 1 - 2 * q if p < .62 else -1 + 2 * (q * q * (3 - 2 * q)); u = 0 if p < .62 else np.sin(q * np.pi); hind = 'Thigh' in a
            o[a] = [('x', -A * s - (.25 * lift * u if not hind else .15 * lift * u))]; o[b] = [('x', (-.75 if hind else .75) * lift * u * (-1 if hind else 1))]; o[c] = [('x', (.55 if hind else .5) * lift * u)]
        o['Head'] = [('x', .05 * np.sin(t * 12.566))]; [o.setdefault(b, []).append(('x', .03 * np.sin(t * 12.566 + 1))) for b in neck]; F.append(pose(d, o, .01 * np.sin(t * 12.566)))
    leg = d['rest'][B.index('L Thigh')][2, 3]; C['walk'] = (F, n * spd / (2 * np.sin(A) * leg / .62), spd); return C
def bird(d, name, spd):
    B = list(d['bones']); neck = [b for b in B if b.startswith('Neck')]; C = {}; F = []; rng = np.random.default_rng(3); goose = 'Goose' in name or 'Duck' in name
    for i in range(72):
        t = i / 72; o = {}; look = .5 * np.tanh(4 * np.sin(t * 6.283)) + .25 * np.tanh(6 * np.sin(t * 18.85 + 1)); o['Head'] = [('z', look)]; [o.setdefault(b, []).append(('z', look * .2)) for b in neck]; o['Tail'] = [('z', .3 * max(0, np.sin(t * 6.283 * 9)) * (t > .8))]; F.append(pose(d, o))
    C['stand'] = (F, 12, 0); F = []
    for i in range(48):
        t = i / 48; k = min(1, max(0, np.sin(t * np.pi) * 3)); peck = .14 * np.sin(t * 6.283 * 7); o = {b: [('x', k * ((1.9 if goose else 1.35) + peck) / len(neck))] for b in neck}; o['Head'] = [('x', k * (.1 if goose else .35))]; o['Spine1'] = [('x', .3 * k)]; F.append(pose(d, o))
    C['eat'] = (F, 12, 0); F = []; n = 20
    for i in range(n):
        t = i / n; o = {'Pelvis': [('y', .07 * np.sin(t * 6.283) * (1.6 if goose else 1))]}
        for s, ph in (('L', 0.), ('R', .5)):
            p = (t + ph) % 1; q = p / .6 if p < .6 else (p - .6) / .4; w = 1 - 2 * q if p < .6 else -1 + 2 * q; u = 0 if p < .6 else np.sin(q * np.pi); o[f'{s} Thigh'] = [('x', -.36 * w - .35 * u)]; o[f'{s} Calf'] = [('x', .5 * u)]; o[f'{s} Foot'] = [('x', .5 * u)]
        a = .12 * np.sin(t * 12.566); o[neck[0]] = [('x', a)]; o['Head'] = [('x', -a)]; F.append(pose(d, o))
    leg = d['rest'][B.index('L Thigh')][2, 3]; C['walk'] = (F, n * spd / (2 * np.sin(.36) * leg / .6), spd); return C
ALL = dict(ox=('Bull_Brown_01', quad, .24, .8, .75), buffalo=('Bull_Brown_01', quad, .24, .8, .6), pig=('Pig_Pink_01', quad, .3, .8, .5), goat=('Goat_White_01', quad, .34, .9, .7), dog=('Dog_Beagle_01', quad, .45, 1., .9), dogbig=('Dog_GermanShepard_01', quad, .42, 1., .95), deer=('Deer_Roe_Tabby_01', quad, .32, .9, .7), horse=('Horse_LightBrown_01', quad, .32, .9, 1.),
    hen=('Bird_Chicken_Brown_01', bird, .3), henwhite=('Bird_Chicken_White_01', bird, .3), cock=('Bird_Rooster_Brown_01', bird, .35), goose=('Bird_Goose_White_01', bird, .3), goosegrey=('Bird_Goose_Grey_01', bird, .3), duck=('Bird_Duck_Female_01', bird, .2), drake=('Bird_Duck_Male_01', bird, .2))
lay = []
for name, (src, f, *a) in ALL.items():
    d = {k: v for k, v in np.load(f'{X}/{src}.npz').items()}; d['rest'] = d['rest'].astype(float); d['rest'][:, :3, :3] /= np.linalg.norm(d['rest'][:, :3, :3], axis=1, keepdims=True); V, UV, N, WI, WW, T = uniq(d); K = np.zeros((len(V), 2), int)
    if src not in lay: lay.append(src)
    K[:, 0] = lay.index(src); cloth = 0; UV = UV * 65535; B = list(d['bones'])
    if name == 'buffalo':
        h = d['rest'][B.index('Head')][:3, 3]; q = [tube([h + [s * .09, .01, .09], h + [s * .26, .05, .13], h + [s * .43, .16, .15], h + [s * .52, .31, .2], h + [s * .5, .45, .27]], [.052, .05, .04, .026, .006]) for s in (-1, 1)]; n0 = len(V); add = [(v, n, t) for v, n, t in q]; k = 0; TT = []
        for v, n, t in add: V = np.vstack([V, v]); N = np.vstack([N, n / np.linalg.norm(n, axis=1, keepdims=True)]); UV = np.vstack([UV, (np.stack([np.zeros(len(v)), np.linspace(0, .5, len(v))], 1) * 4096)]); K = np.vstack([K, np.tile([4, 1], (len(v), 1))]); WI = np.vstack([WI, np.tile([B.index('Head'), 0, 0, 0], (len(v), 1))]); WW = np.vstack([WW, np.tile([1, 0, 0, 0], (len(v), 1))]); TT.append(t + n0 + k); k += len(v)
        TT = np.vstack(TT); cloth = len(TT); T = np.vstack([TT, T])
    w = np.round(WW * 255).astype(int); w[:, 0] += 255 - w.sum(1)
    index['meshes']['beast/' + name] = dict(sex=name, n=len(V), t=len(T), cloth=cloth, P=put(np.round(V * 8000).astype('<i2')), N=put(np.concatenate([np.round(N * 127), np.zeros((len(N), 1))], 1).astype('i1')), U=put(UV.astype('<u2')), K=put(K.astype('u1')), I=put(WI.astype('<u2')), W=put(w.clip(0, 255).astype('u1')), T=put(T.astype('<u2')))
    index['rigs'][name] = dict(bones=B, rest=np.round(d['rest'], 5).reshape(len(B), 16).tolist())
    for clip, (F, fps, v) in f(d, src, *a).items():
        W = np.array(F) @ d['rest']; index['clips'][f'{name}/{clip}'] = dict(f=len(W), fps=round(float(fps), 2), v=v, q=put(np.round(np.array([[quat(m[:3, :3] / np.linalg.norm(m[:3, :3], axis=0)) for m in fr] for fr in W]) * 32767).astype('<i2')), p=put(np.round(W[..., :3, 3] * 8000).astype('<i2')))
index['layers'] = lay; raw = gzip.compress(b''.join(blob), 9); open(OUT + '/beasts.bin', 'wb').write(raw); json.dump(index, open(OUT + '/beasts.json', 'w'), separators=(',', ':')); print(len(raw) / 1e6, lay)
