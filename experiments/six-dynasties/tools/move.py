"""How the people of the city move, and how their long robes and wide sleeves follow. python move.py X OUT   (X: what unpack.py wrote)
Every recorded movement is put on one skeleton (men, women), made into a round, and the cloth is worked out on it: a net round the legs and one round each arm.
A net point later carries the garment like a bone does. Who sits on the floor kneels on his heels, as one did before chairs."""
import sys, numpy as np, numba as nb
X, OUT = sys.argv[1], sys.argv[2]; ONLY = sys.argv[3:]
NU, NV, SA, SS = 22, 9, 10, 7                                                              # robe: round, down; sleeve: round, along
unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-9)
def ortho(R): return R / np.linalg.norm(R[..., :, :], axis=-2, keepdims=True)
def quat(R):
    m = R; t = np.stack([1 + m[..., 0, 0] - m[..., 1, 1] - m[..., 2, 2], 1 - m[..., 0, 0] + m[..., 1, 1] - m[..., 2, 2], 1 - m[..., 0, 0] - m[..., 1, 1] + m[..., 2, 2], 1 + m[..., 0, 0] + m[..., 1, 1] + m[..., 2, 2]], -1); k = t.argmax(-1); q = np.zeros(m.shape[:-2] + (4,))
    c = [np.stack([t[..., 0], m[..., 1, 0] + m[..., 0, 1], m[..., 0, 2] + m[..., 2, 0], m[..., 2, 1] - m[..., 1, 2]], -1), np.stack([m[..., 1, 0] + m[..., 0, 1], t[..., 1], m[..., 2, 1] + m[..., 1, 2], m[..., 0, 2] - m[..., 2, 0]], -1), np.stack([m[..., 0, 2] + m[..., 2, 0], m[..., 2, 1] + m[..., 1, 2], t[..., 2], m[..., 1, 0] - m[..., 0, 1]], -1), np.stack([m[..., 2, 1] - m[..., 1, 2], m[..., 0, 2] - m[..., 2, 0], m[..., 1, 0] - m[..., 0, 1], t[..., 3]], -1)]
    for i in range(4): q[k == i] = c[i][k == i]
    return unit(q)
def mat(q):
    x, y, z, w = np.moveaxis(q, -1, 0); return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], -1), np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], -1), np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1)], -2)
def nlerp(a, b, t): return unit(a * (1 - t) + np.where((a * b).sum(-1, keepdims=True) < 0, -b, b) * t)
def Rx(a): c, s = np.cos(a), np.sin(a); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
def Rz(a): c, s = np.cos(a), np.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
class Rig:
    def __init__(s, body, clip):
        d = np.load(f'{X}/{body}.npz'); c = np.load(f'{X}/{clip}.npz'); all_ = [str(b) for b in d['bones']]; s.b = [str(b) for b in c['bones'] if str(b) in all_]; s.i = {n: k for k, n in enumerate(s.b)}; ix = [all_.index(n) for n in s.b]
        s.rest = d['rest'][ix].astype(float); s.rest[:, :3, :3] = ortho(s.rest[:, :3, :3]); par = d['parent']; s.p = [s.b.index(all_[par[k]]) if par[k] >= 0 and all_[par[k]] in s.b else -1 for k in ix]
        s.off = np.array([(s.rest[p, :3, :3].T @ (s.rest[k, :3, 3] - s.rest[p, :3, 3])) if p >= 0 else s.rest[k, :3, 3] for k, p in enumerate(s.p)]); s.loc = np.array([s.rest[p, :3, :3].T @ s.rest[k, :3, :3] if p >= 0 else s.rest[k, :3, :3] for k, p in enumerate(s.p)])
    def load(s, clip):
        c = np.load(f'{X}/{clip}.npz'); cb = [str(b) for b in c['bones']]; F = c['frames'].astype(float)[:, [cb.index(n) for n in s.b]]; R = ortho(F[..., :3, :3]); L = np.stack([np.einsum('fji,fjk->fik', R[:, p], R[:, k]) if p >= 0 else R[:, k] for k, p in enumerate(s.p)], 1); return quat(L), F[:, 0, :3, 3]
    def fk(s, Q, root):
        L = mat(Q); W = np.zeros(Q.shape[:2] + (4, 4)); W[..., 3, 3] = 1
        for k, p in enumerate(s.p):
            if p < 0: W[:, k, :3, :3] = L[:, k]; W[:, k, :3, 3] = root
            else: W[:, k, :3, :3] = W[:, p, :3, :3] @ L[:, k]; W[:, k, :3, 3] = W[:, p, :3, 3] + np.einsum('fij,j->fi', W[:, p, :3, :3], s.off[k])
        return W
def rounded(Q, root, a, n, fade):
    q = Q[a:a + n + fade].copy(); r = root[a:a + n + fade].copy(); f = min(fade, len(q) - n)
    for t in range(f): w = (t + 1) / (f + 1); w = w * w * (3 - 2 * w); q[t] = nlerp(q[n + t], q[t], w); r[t] = r[n + t] * (1 - w) + r[t] * w
    return q[:n], r[:n]
def kneel(rig, Q, root, spread=.13, low=.255):
    "legs folded under, the seat on the heels; what the recording does above the hips stays"
    Q, root = Q.copy(), root.copy(); i = rig.i; W0 = rig.rest; base = Q[:, i['Pelvis']].copy(); sp = mat(Q[:, i['Pelvis']]) @ mat(Q[:, i['Spine']]); P = W0[i['Pelvis'], :3, :3]; Q[:, i['Pelvis']] = quat(P); up = quat(P.T @ sp); Q[:, i['Spine']] = nlerp(np.broadcast_to(quat(rig.loc[i['Spine']]), up.shape), up, .8)
    for s, S in ((1, 'L'), (-1, 'R')):
        th = Rz(s * spread) @ Rx(-np.radians(70)); ca = Rz(-s * .04) @ Rx(np.radians(84)); fo = Rx(np.radians(150)); T, K, F = (W0[i[f'{S} {n}'], :3, :3] for n in ('Thigh', 'Calf', 'Foot')); a, b, c = th @ T, ca @ K, fo @ F; Q[:, i[f'{S} Thigh']] = quat(P.T @ a); Q[:, i[f'{S} Calf']] = quat(a.T @ b); Q[:, i[f'{S} Foot']] = quat(b.T @ c)
    m = root - root.mean(0); root = m * .4 + np.array([0, .12, low]); return Q, root
def rel(rig, bone):
    "limb turn as seen from the chest"
    return bone
# ---------------------------------------------------------------- cloth
@nb.njit(cache=True, fastmath=True)
def cloth(P, V, inv, E, L0, K, pinF, pin, capA, capB, capR, ign, frames, sub, it, dt, floor, rec):
    n = P.shape[0]; h = dt / sub; pa = pin[0].copy(); ca, cb = capA[0].copy(), capB[0].copy()
    for f in range(frames):
        qa, qb, qp = capA[f], capB[f], pin[f]
        for s in range(sub):
            w = (s + 1) / sub; O = P.copy()
            for i in range(n):
                if inv[i] > 0:
                    for k in range(3): V[i, k] *= .985
                    V[i, 2] -= 9.8 * h
                    for k in range(3): P[i, k] += V[i, k] * h
            for i in range(n):
                if pinF[i] > 0:
                    for k in range(3): t = pa[i, k] * (1 - w) + qp[i, k] * w; P[i, k] += (t - P[i, k]) * pinF[i]
            for _ in range(it):
                for e in range(E.shape[0]):
                    a, b = E[e]; x = P[b, 0] - P[a, 0]; y = P[b, 1] - P[a, 1]; z = P[b, 2] - P[a, 2]; l = (x * x + y * y + z * z) ** .5 + 1e-9; s2 = inv[a] + inv[b]
                    if s2 == 0: continue
                    k = K[e]
                    if l < L0[e]: k *= .35
                    d = (l - L0[e]) / l / s2 * k; P[a, 0] += x * d * inv[a]; P[a, 1] += y * d * inv[a]; P[a, 2] += z * d * inv[a]; P[b, 0] -= x * d * inv[b]; P[b, 1] -= y * d * inv[b]; P[b, 2] -= z * d * inv[b]
                for c in range(capR.shape[0]):
                    A0 = ca[c, 0] * (1 - w) + qa[c, 0] * w; A1 = ca[c, 1] * (1 - w) + qa[c, 1] * w; A2 = ca[c, 2] * (1 - w) + qa[c, 2] * w; D0 = cb[c, 0] * (1 - w) + qb[c, 0] * w - A0; D1 = cb[c, 1] * (1 - w) + qb[c, 1] * w - A1; D2 = cb[c, 2] * (1 - w) + qb[c, 2] * w - A2; dd = D0 * D0 + D1 * D1 + D2 * D2 + 1e-9
                    for i in range(n):
                        if inv[i] == 0 or ign[c, i]: continue
                        t = ((P[i, 0] - A0) * D0 + (P[i, 1] - A1) * D1 + (P[i, 2] - A2) * D2) / dd; t = min(1., max(0., t)); x = P[i, 0] - A0 - D0 * t; y = P[i, 1] - A1 - D1 * t; z = P[i, 2] - A2 - D2 * t; l = (x * x + y * y + z * z) ** .5 + 1e-9
                        if l < capR[c]: m = (capR[c] - l) / l; P[i, 0] += x * m; P[i, 1] += y * m; P[i, 2] += z * m
                for i in range(n):
                    if P[i, 2] < floor: P[i, 2] = floor
            for i in range(n):
                for k in range(3):
                    v = (P[i, k] - O[i, k]) / h; V[i, k] = max(-6., min(6., v))
                if P[i, 2] <= floor + .001: V[i, 0] *= .5; V[i, 1] *= .5
        pa = qp.copy(); ca = qa.copy(); cb = qb.copy(); rec[f] = P
def net(nu, nv, closed=True):
    E, K = [], []; I = lambda i, j: (i % nu) * nv + j
    for i in range(nu):
        for j in range(nv):
            if j + 1 < nv: E.append((I(i, j), I(i, j + 1))); K.append(1.)
            E.append((I(i, j), I(i + 1, j))); K.append(1.)
            if j + 1 < nv: E += [(I(i, j), I(i + 1, j + 1)), (I(i + 1, j), I(i, j + 1))]; K += [.35, .35]
            if j + 2 < nv: E.append((I(i, j), I(i, j + 2))); K.append(.12)
            E.append((I(i, j), I(i + 2, j))); K.append(.06)
    return np.array(E), np.array(K)
CUT = {'M': dict(top=1.03, hem=.045, r=[(0, .150, .118), (.12, .178, .150), (.35, .215, .19), (.7, .262, .235), (1, .31, .285)], drop=[.0, .05, .13, .23, .33, .42, .46], y=.0), 'F': dict(top=1.10, hem=.02, r=[(0, .122, .100), (.14, .165, .15), (.4, .225, .215), (.7, .30, .29), (1, .385, .40)], drop=[.0, .05, .14, .26, .38, .48, .53], y=.045)}
def robe(k):
    c = CUT[k]; P = np.zeros((NU, NV, 3)); t = np.linspace(0, 1, NV); a = np.arange(NU) / NU * 2 * np.pi; r = np.array(c['r']); x, y = np.interp(t, r[:, 0], r[:, 1]), np.interp(t, r[:, 0], r[:, 2])
    P[..., 0] = np.sin(a)[:, None] * x; P[..., 1] = -np.cos(a)[:, None] * y + c['y'] * (1 - t * .6) + (.05 * t if k == 'F' else 0); P[..., 2] = c['top'] + (c['hem'] - c['top']) * t; return P                 # u = 0 is the middle of the front
def arm(W, rig, S, R=None):
    "middle line of a sleeve, its upward side and its outer side, for each frame"
    i = rig.i; U, F, H = (W[:, i[f'{S} {n}'], :3, 3] for n in ('UpperArm', 'Forearm', 'Hand')); Fi = W[:, i[f'{S} Finger2'], :3, 3]; t = np.linspace(.12, 1, SS); C = []
    for v in t:
        q = v * 2.22
        C.append(U + (F - U) * min(q, 1) if q <= 1 else F + (H - F) * (q - 1) if q <= 2 else H + (Fi - H) * (q - 2) * 1.6)
    C = np.stack(C, 1); D = unit(np.gradient(C, axis=1)); z = np.zeros_like(D); z[..., 2] = 1; b = W[:, i[f'{S} UpperArm'], :3, 2][:, None]; b0 = unit(rig.rest[i[f'{S} UpperArm'], :3, :3].T @ np.array([.7 * (1 if S == 'L' else -1), 0, .7])); b = np.einsum('fij,j->fi', W[:, i[f'{S} UpperArm'], :3, :3], b0)[:, None]
    up = unit(z - (z * D).sum(-1, keepdims=True) * D + .25 * (b - (b * D).sum(-1, keepdims=True) * D)); return C, up, unit(np.cross(D, up))
def sleeve(C, up, out, drop):
    a = np.arange(SA) / SA * 2 * np.pi; r = np.linspace(.082, .058, SS); H = 2 * r + np.array(drop); return C[..., None, :] + up[..., None, :] * (r[:, None] - H[:, None] * (1 - np.cos(a)) / 2)[..., None] + out[..., None, :] * (r[:, None] * np.sin(a) * 1.05)[..., None]       # [.., SS, SA, 3]
def caps(W, rig):
    i = rig.i; J = lambda n: W[:, i[n], :3, 3]; A, B, R, N = [], [], [], []
    def c(a, b, r, n): A.append(a); B.append(b); R.append(r); N.append(n)
    for S in 'LR':
        c(J(f'{S} Thigh'), J(f'{S} Calf'), .098, 'leg'); c(J(f'{S} Calf'), J(f'{S} Foot'), .072, 'leg'); toe = J(f'{S} Toe0'); c(J(f'{S} Foot') * .6 + toe * .4, toe + (toe - J(f'{S} Foot')) * .45, .058, 'leg')
    x = unit(J('L Thigh') - J('R Thigh')); 
    for s in (-1, 1): c(J('Pelvis') + x * .055 * s, J('Spine2') + x * .06 * s, .118, 'body')
    for S in 'LR': c(J(f'{S} UpperArm'), J(f'{S} Forearm'), .050, S); c(J(f'{S} Forearm'), J(f'{S} Hand'), .043, S); c(J(f'{S} Hand'), J(f'{S} Finger2') * 1.6 - J(f'{S} Hand') * .6, .036, S)
    return np.stack(A, 1), np.stack(B, 1), np.array(R), N
def spread(sex, M, p):
    "a robe laid out round someone who kneels"
    a = np.arange(NU) / NU * 2 * np.pi; k = 1. if sex == 'M' else 1.1; prof = np.array([(.15, .12, .0, .39), (.20, .20, -.04, .335), (.26, .33, -.12, .27), (.30, .40, -.14, .18), (.33, .45, -.14, .08), (.38, .50, -.14, .03), (.43, .55, -.13, .025), (.47, .59, -.12, .03), (.50, .62, -.11, .025)]); P = np.zeros((NU, NV, 3)); wob = 1 + .07 * np.sin(a * 5 + 1)[:, None] * np.linspace(0, 1, NV) ** 2
    P[..., 0] = np.sin(a)[:, None] * prof[:, 0] * k * wob; P[..., 1] = -np.cos(a)[:, None] * prof[:, 1] * k * wob + prof[:, 2] + M[1]; P[..., 2] = prof[:, 3]; return P.reshape(-1, 3)
def run(rig, sex, W, start, floor=.012, looped=2, lead=45, down=False):
    "W: bones of one round. start: bones to come from (rest)"
    c = CUT[sex]; n = len(W); A0 = W[0] if down else start; seq = []
    qa, qb = quat(A0[:, :3, :3]), quat(W[0, :, :3, :3])
    for f in range(lead): t = min(1, f / (lead * .7)); t = t * t * (3 - 2 * t); m = np.tile(np.eye(4), (len(qa), 1, 1)); m[:, :3, :3] = mat(nlerp(qa, qb, t)); m[:, :3, 3] = A0[:, :3, 3] * (1 - t) + W[0, :, :3, 3] * t; seq.append(m)
    # keep the joints together on the way: rebuild from the hips
    seq = np.array(seq); L = np.stack([np.einsum('fji,fjk->fik', seq[:, p, :3, :3], seq[:, k, :3, :3]) if p >= 0 else seq[:, k, :3, :3] for k, p in enumerate(rig.p)], 1); seq = rig.fk(quat(L), seq[:, 0, :3, 3]); G = np.concatenate([seq] + [W] * looped); N = len(G); ca, cb, cr, nm = caps(G, rig); out = []; Pi = np.linalg.inv(rig.rest[rig.i['Pelvis']])
    P0 = robe(sex); E, K = net(NU, NV); p = P0.reshape(-1, 3); L0 = np.linalg.norm(p[E[:, 0]] - p[E[:, 1]], axis=1); hold = np.zeros(NU * NV); hold[::NV] = 1; hold[1::NV] = .25; inv = 1. - (hold == 1); M = np.einsum('fij,jk->fik', G[:, rig.i['Pelvis']], Pi); pin = np.einsum('fij,nj->fni', M[:, :3, :3], p) + M[:, None, :3, 3]; ig = np.array([[0 if m == 'leg' else 1] * len(p) for m in nm], 'u1'); rec = np.zeros((N, len(p), 3)); q = pin[0].copy()
    if down: lay = spread(sex, W[0, 0, :3, 3], p); q[hold < 1] = lay[hold < 1]; hold[hold < 1] = 0; L0 = np.linalg.norm(q[E[:, 0]] - q[E[:, 1]], axis=1)
    cloth(q, np.zeros_like(q), inv, E, L0, K, hold, pin, ca, cb, cr, ig, N, 10, 7, 1 / 30, floor, rec); out.append(rec[-n:])
    for S in 'LR':
        C, u, o = arm(G, rig, S); Cr, ur, or_ = arm(rig.rest[None], rig, S); R0 = sleeve(Cr, ur, or_, c['drop'])[0]; q0 = R0.transpose(1, 0, 2).reshape(-1, 3); E, K = net(SA, SS); L0 = np.linalg.norm(q0[E[:, 0]] - q0[E[:, 1]], axis=1); pin = sleeve(C, u, o, c['drop']).transpose(0, 2, 1, 3).reshape(N, -1, 3); hold = np.zeros((SA, SS)); hold[:, 0] = 1; hold[0] = 1; hold[1, 1:] = hold[-1, 1:] = .15; hold = hold.reshape(-1); inv = 1. - (hold == 1)
        r2 = np.array([v + (.03 if m == 'leg' else -.0 if m == S else 0) for v, m in zip(cr, nm)]); ig = np.array([[1 if m in 'LR' and m != S else 0] * len(q0) for m in nm], 'u1'); rec = np.zeros((N, len(q0), 3)); q = pin[0].copy(); cloth(q, np.zeros_like(q), inv, E, L0, K, hold, pin, ca, cb, r2, ig, N, 10, 7, 1 / 30, floor + .01, rec); out.append(rec[-n:])
    Z = np.concatenate(out, 1); f = max(3, n // 5)                                         # the last fifth goes over into the first frame
    for t in range(f): w = (t + 1) / (f + 1); w = w * w * (3 - 2 * w); Z[n - f + t] = Z[n - f + t] * (1 - w) + (Z[0] + (Z[n - f + t] - Z[n - 1]) * (1 - w) * .5) * w
    return Z
REST = {}
def rest_cloth(rig, sex): Cs = [sleeve(*arm(rig.rest[None], rig, S), CUT[sex]['drop'])[0].transpose(1, 0, 2).reshape(-1, 3) for S in 'LR']; return np.concatenate([robe(sex).reshape(-1, 3)] + Cs)
# name: recording, first frame, frames (0: one round of a walk), what to do with it
M = {'walk': ('m_walk_neutral_01', 0, 0, ''), 'stroll': ('m_walk_stroll_01', 0, 0, ''), 'slow': ('m_walk_slow_01', 0, 0, ''), 'carry': ('m_walk_neutral_01', 0, 0, 'pole'), 'scholar': ('m_walk_slow_01', 0, 0, 'clasp'), 'stand': ('m_idle_neutral_01', 20, 160, ''), 'look': ('m_idle_look_around_01', 0, 110, ''), 'talk': ('m_gestic_talk_neutral_01', 90, 200, ''), 'tell': ('m_gestic_talk_relaxed_01', 120, 200, ''), 'listen': ('m_gestic_listen_neutral_01', 60, 160, ''), 'salute': ('m_idle_breathe_01', 0, 66, 'clasp'),
     'guard': ('m_umbrella_idle_01', 60, 140, ''), 'read': ('m_idle_breathe_01', 0, 78, 'scroll'), 'punt': ('m_idle_waiting_01', 100, 160, 'staff sway'), 'sweep': ('m_idle_neutral_01', 20, 120, 'staff sway'), 'basket': ('m_walk_slow_01', 0, 0, 'tub'), 'work': ('m_work_mid', 40, 200, ''), 'bench': ('m_work_table', 40, 200, ''), 'crouch': ('m_crouch_idle', 20, 140, ''), 'stool': ('m_sit_chair_idle_neutral_01', 60, 160, ''), 'fish': ('m_sit_chair_idle_neutral_01', 300, 160, 'rod'), 'kneel': ('m_sit_table_idle_neutral_01', 100, 170, 'kneel'), 'kneeltalk': ('m_gestic_talk_neutral_02', 200, 200, 'kneel'), 'kneelwork': ('m_work_table', 40, 200, 'kneel'), 'kneelread': ('m_sit_table_idle_neutral_01', 400, 150, 'kneel scroll'), 'kneeldrink': ('m_drink_drinking', 60, 200, 'kneel'), 'pray': ('m_idle_breathe_01', 0, 66, 'kneel clasp')}
F = {'walk': ('f_walk_neutral_03', 0, 0, ''), 'stroll': ('f_walk_stroll_01', 0, 0, ''), 'slow': ('f_walk_slow_01', 0, 0, ''), 'glide': ('f_walk_slow_01', 0, 0, 'clasp'), 'stand': ('f_idle_neutral_02', 20, 160, ''), 'look': ('f_idle_look_around_01', 0, 110, ''), 'talk': ('f_gestic_talk_neutral_01', 90, 200, ''), 'tell': ('f_gestic_talk_relaxed_01', 120, 200, ''), 'listen': ('f_gestic_listen_neutral_01', 60, 160, ''), 'salute': ('f_idle_neutral_02', 100, 90, 'clasp'), 'basket': ('f_walk_slow_01', 0, 0, 'tub'), 'parasol': ('f_umbrella_idle_01', 60, 140, ''), 'work': ('f_work_mid', 40, 200, ''), 'crouch': ('f_crouch_idle', 20, 140, ''), 'kneel': ('f_sit_table_idle_neutral_01', 100, 170, 'kneel'), 'kneeltalk': ('f_gestic_talk_relaxed_01', 400, 200, 'kneel'), 'kneelwork': ('f_work_table', 40, 200, 'kneel'), 'pray': ('f_idle_neutral_02', 100, 90, 'kneel clasp')}
# where the hands go, seen from the chest (to the left, forward is minus, up), and the way the fingers point
REACH = {'clasp': {'L': ((.035, -.30, -.085), (-.9, -.35, .05)), 'R': ((-.035, -.30, -.10), (.9, -.35, .05))}, 'scroll': {'L': ((.14, -.37, -.20), (-.3, -.9, .25)), 'R': ((-.14, -.37, -.20), (.3, -.9, .25))}, 'pole': {'R': ((-.17, -.27, .10), (.1, -.5, .8))}, 'tub': {'L': ((.17, -.34, -.30), (-.35, -.9, .05)), 'R': ((-.17, -.34, -.30), (.35, -.9, .05))},
         'staff': {'L': ((.02, -.36, .06), (-.6, -.75, .1)), 'R': ((-.06, -.34, -.24), (.6, -.75, .1))}, 'rod': {'R': ((-.06, -.40, -.24), (.2, -.95, .1)), 'L': ((.10, -.30, -.30), (-.6, -.75, .1))}}
def clasp(rig, Q, root, what='clasp'):
    "the hands are led to a place, the elbows follow"
    i = rig.i; W = rig.fk(Q, root)
    for S, (to, point) in REACH[what].items():
        s = 1 if S == 'L' else -1
        a, b, h = (i[f'{S} {n}'] for n in ('UpperArm', 'Forearm', 'Hand')); l1, l2 = np.linalg.norm(rig.off[b]), np.linalg.norm(rig.off[h]); C = W[:, i['Spine2']]; ch = C[:, :3, 3]; rot = C[:, :3, :3] @ rig.rest[i['Spine2'], :3, :3].T; goal = ch + np.einsum('fij,j->fi', rot, np.array(to)); p = W[:, a, :3, 3]; d = goal - p; D = np.clip(np.linalg.norm(d, axis=1), .1, l1 + l2 - .01); e = d / D[:, None]; ca = (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D); pole = unit(np.einsum('fij,j->fi', rot, np.array([.75 * s, .1, -.75]))); n = unit(pole - (pole * e).sum(1, keepdims=True) * e); el = p + e * (ca * l1)[:, None] + n * (np.sqrt(np.maximum(0, 1 - ca * ca)) * l1)[:, None]
        def turned(k, x):                                                             # bone k with its length along x, the rest as near to the resting pose as can be
            y0 = np.einsum('fij,j->fi', rot, rig.rest[k, :3, 1]); z = unit(np.cross(x, y0)); return np.stack([x, np.cross(z, x), z], -1)
        A, B = turned(a, unit(el - p)), turned(b, unit(goal - el)); hx = unit(np.einsum('fij,j->fi', rot, np.array(point))); Hh = turned(h, hx); pc = W[:, rig.p[a], :3, :3]; Q[:, a] = quat(np.einsum('fji,fjk->fik', pc, A)); Q[:, b] = quat(np.einsum('fji,fjk->fik', A, B)); Q[:, h] = quat(np.einsum('fji,fjk->fik', B, Hh))
    return Q
def main():
    res = {}
    for sex, body, table in (('M', 'Sports_Male_01', M), ('F', 'Sports_Female_02', F)):
        rig = Rig(body, table['stand'][0]); res[sex + '_bones'] = rig.b; res[sex + '_rest'] = rig.rest; res[sex + '_cloth'] = rest_cloth(rig, sex); names = []
        for name, (clip, a, n, do) in table.items():
            if ONLY and name not in ONLY: continue
            Q, root = rig.load(clip); go = 0
            if n == 0: n = len(Q) - 1; d = root[-1] - root[0]; go = float(np.hypot(d[0], d[1])); t = np.arange(len(root))[:, None] / n; root = root - d * np.array([1, 1, 0]) * t; root[:, :2] -= root[:, :2].mean(0); ang = 0; Q, root = Q[:n].copy(), root[:n].copy(); e = min(5, n // 4)
            else: n = min(n, len(Q) - a - 5); Q, root = rounded(Q, root, a, n, min(30, len(Q) - a - n)); root[:, :2] -= root[:, :2].mean(0) if 'kneel' not in do else 0
            root[:, 2] *= rig.rest[0, 2, 3] / .9
            if 'kneel' in do: Q, root = kneel(rig, Q, root)
            if 'clasp' in do: Q = clasp(rig, Q, root)
            for k in REACH:
                if k in do.split() and k != 'clasp': Q = clasp(rig, Q, root, k)
            if 'sway' in do: g = .22 * np.sin(np.arange(n) / n * 4 * np.pi); k = rig.i['Spine1']; Q[:, k] = quat(mat(Q[:, k]) @ np.array([Rx(v) for v in g]))      # a bone's own x runs along it: the back turns to and fro
            W = rig.fk(Q, root)
            if table[name][2] == 0: tz = W[:, [rig.i['L Toe0'], rig.i['R Toe0']]][:, :, :3, 3]; vy = np.roll(tz[..., 1], -1, 0) - np.roll(tz[..., 1], 1, 0); lowest = tz[..., 2].argmin(1); go = float(np.median([vy[f, lowest[f]] for f in range(n)]) / 2 * n)       # a foot on the ground does not slide: that gives the way of one round
            Z = run(rig, sex, W, rig.rest, down='kneel' in do); step = 2 if n > 60 else 1; res[f'{sex}_{name}_W'] = W[::step].astype('f4'); res[f'{sex}_{name}_Z'] = Z[::step].astype('f4'); res[f'{sex}_{name}_i'] = np.array([30 / step, go / (n / 30)]); print(sex, name, n, 'm/s %.2f' % (go / (n / 30)), 'low %.2f' % W[:, rig.i['L Toe0'], 2, 3].min(), flush=True)
    np.savez_compressed(OUT, **res)
if __name__ == '__main__': main()
