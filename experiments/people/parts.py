"""What the wardrobes of all dynasties are sewn with: ways of making, not clothes. Every hat, hairstyle and outfit itself is in the file of its dynasty."""
import numpy as np
from mathutils import Vector
from scipy.ndimage import gaussian_filter1d
from body import *
from body import P, IX, tree                                                      # noqa: F401

g = lambda x, s: np.exp(-(x / s) ** 2)




def cap_of_hair(b, puff=.010, high=0, what=HAIR, n=30, m=48, back=0, side=0):
    """hair combed up; its edge goes under the skin at the hairline"""
    def f(a, e, r, h): h = max(h, smooth((-np.cos(a) - .05) / .3) * smooth((e + .52) / .15)); k = smooth((h - .35) / .5); top = smooth((e - .1) / 1.0); fr = .5 + .5 * np.cos(a); return r - .004 + k * (.006 + puff + high * top * (.35 + .65 * fr) + back * (1 - fr) * smooth((e + .6) / .6) + side * g(abs(np.sin(a)) - 1, .4) * smooth((e + .1) / .5))
    p = b.dome(f, what, -.75, n, m); p.tri = p.tri[(p.hairy[p.tri] > .04).any(1)]; th = np.arctan2(p.x[:, 0] - b.crown[0], -(p.x[:, 1] - b.crown[1])); p.uv = np.c_[th * .09, p.x[:, 2]]; return p


def beard(b, long=.10, wide=1., lip=True):
    """hairs in thin tapering strands from the chin, and a moustache"""
    R = np.random.default_rng(4); out = []; y = lambda x, z: b.front(x, z, over=b.skull); J = b.J["Head"]; zc = min(z for z in np.arange(J[2] - .06, J[2] + .02, .002) if y(0, z) < J[1] - .085)      # the edge of the chin
    for i in range(26): x = R.normal(0, .015 * wide); x = np.clip(x, -.032, .032); z = zc + .006 + R.uniform(0, .010) + abs(x) * .25; p = np.array([x, y(x, z) + .004, z]); l = long * R.uniform(.7, 1.05) * (1 - abs(x) * 12); t = np.linspace(0, 1, 6); out.append(tube(np.c_[p[0] * (1 - .35 * t) + R.normal(0, .003) * t, p[1] - .010 * np.sin(t * 1.6) + .012 * t * t, p[2] - l * t], .0042 * (1 - t) ** .6 + .0004, 5))
    if lip:
        zl = J[2] + .034                                                           # between nose and mouth
        for s in (-1, 1):
            for i in range(12): x0 = s * R.uniform(.002, .017); z = zl + R.uniform(-.002, .004); p = np.array([x0, y(x0, z) + .0015, z]); t = np.linspace(0, 1, 6); xs = p[0] + s * (.026 * t); out.append(tube(np.c_[xs, [min(y(q, z - .030 * k ** 2 * (.6 + long * 4)), p[1] + .02) - .0015 + .0015 * k for q, k in zip(xs, t)], p[2] - .016 * t - .022 * t ** 3 * (.4 + long * 6)], .0017 * (1 - t) ** .5 + .0003, 5))
    p = join(out); return p.on(MJaw=.0, Head=1)


def belt(b, h=.10, plates=GOLD, what=BLACK, tail=True):
    z = b.J["L Thigh"][2] + h; r = b.ring(z, .030, .007, what); out = [r]; n = 40
    if plates:
        for j in range(0, n, 3): a = 2 * np.pi * j / n; R = r.R[j] + .003; q = np.array([[((R + e) * np.sin(a + u), r.cy - (R + e) * np.cos(a + u), z + v) for u in (-.07, -.06, .06, .07)] for v, e in ((-.012, -.003), (-.011, .002), (.011, .002), (.012, -.003))]); p = sheet(q, False, plates); p.w = near(r, p.x); p.level[:] = 3; p.soft[:] = 1; out.append(p)
    return out


def near(p, x):
    from scipy.spatial import cKDTree
    return p.w[cKDTree(p.x).query(x)[1]]


def band(b, vee, x1, z1, width=.045, what=C, tall=None):
    """the crossed collar, one strip that stands at the back of the neck and lies down on the breast. The wearer's left side lies on top and goes on to the right hip, as everywhere in China; the other side goes under it"""
    from body import P
    N = b.J["Neck"]; NR = b.neck(); r0 = NR((np.pi / 2, 0.)).item() + .014; tall = tall or width * .82; out = []
    for s, lift in ((-1, .007), (1, .013)):
        u = np.linspace(0, 1, 22); mid = np.c_[s * (r0 * (1 - u) ** .9 + width * .30), N[2] - vee * u ** 1.1 - width * .12]
        if s > 0: k = np.linspace(0, 1, 16)[1:]; mid = np.r_[mid, mid[-1] + (np.array([x1, z1]) - mid[-1]) * k[:, None]]; u = np.r_[u, 1 + k]
        else: mid, u = mid[:-1], u[:-1]
        mid = np.c_[gaussian_filter1d(mid[:, 0], 1.2, mode="nearest"), gaussian_filter1d(mid[:, 1], 1.2, mode="nearest")]; d = np.gradient(mid, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); side = np.c_[d[:, 1], -d[:, 0]]; h_ = 9; side = side if side[h_, 0] * s < 0 else -side; rows = []                      # towards the opening
        for a in np.linspace(np.pi, np.pi / 2, 12)[:-1]: z = float(P.foot(a)); base = NR((a, z)).item() + .017 + lift * .4; top = NR((a, z + tall)).item() + .007 + lift * .4; rows.append([[s * r * np.sin(a), N[1] - r * np.cos(a), N[2] + z + h] for r, h in [(base + (top - base) * k, -.004 + (tall + .004) * k) for k in np.linspace(0, 1, 5)]])
        stand = np.array(rows[-1])
        for m, e, k in zip(mid, side, u):
            q = np.array([[m[0] + e[0] * w, 0, m[1] + e[1] * w] for w in np.linspace(-width / 2, width / 2, 5)]); q[:, 1] = [b.front(x, z) - lift for x, _, z in q]; h = smooth(k / .42)
            if h < 1: st = stand + [0, -.09 * k, -.06 * k]; st[:, 0] = stand[:, 0] * (1 - .25 * k); q = st * (1 - h) + q * h
            rows.append(q)
        G = np.array(rows); G = np.concatenate([G[:1], (G[:-2] + 2 * G[1:-1] + G[2:]) / 4, G[-1:]]); n = len(rows); on = lambda G, k: gaussian_filter1d(np.concatenate([G[6:0:-1] * [-1, 1, 1], G]), k, axis=0, mode='nearest')[6:]; G = on(G, 1.6)      # the two halves meet at the back
        for turn in range(3):                                                        # nowhere inside the cloth, on any side of the neck
            for i in range(n):
                for j in range(5):
                    p_, m_, *_ = b.over.find_nearest(Vector(G[i, j]))
                    if p_ is None: continue
                    m_ = np.array(m_); m_ = m_ if m_ @ (np.array(p_) - [0, N[1] + .02, min(N[2] - .08, p_[2])]) > 0 else -m_; G[i, j] += m_ * max(0, lift - (G[i, j] - np.array(p_)) @ m_)
            if turn < 2: G = on(G, 1.0)
        G[0, :, 0] = -s * .004; inn = G[:, -1:] + [0, .010, -.012]; out_ = G[:, :1] + [0, .008, 0]; G = np.concatenate([out_, G, inn], 1); p = sheet(G, False, what); m = np.cross(p.x[p.tri[:, 1]] - p.x[p.tri[:, 0]], p.x[p.tri[:, 2]] - p.x[p.tri[:, 0]]); c = p.x[p.tri].mean(1) - [0, N[1] + .02, N[2] - .1]; p.tri = p.tri if (m * c).sum() > 0 else p.tri[:, ::-1]; p.w = b.cling(p.x, tri=p.tri, rounds=4); p.soft[:] = np.repeat(np.r_[np.zeros(11), smooth(u / .5)], 7); p.level[:] = 1 + (s > 0); out.append(p)
    b.bands = getattr(b, 'bands', []) + out; return out


def cut(p, below): t = p.tri[((p.x[p.tri][:, :, 2] > below) | p.isarm[p.tri]).all(1)]; q = Piece(p.x, t, p.uv, p.what, p.w, p.trim, p.tone, p.soft, p.level); return q


def boots(b, high=.315, what=BLACK, sole=HIDE): return [b.shoe("L", high, what=what, sole=sole), b.shoe("R", high, what=what, sole=sole)]


def shoes(b, what=BLACK, lip=0, sole=HIDE): return [b.shoe("L", .062, what=what, lip=lip, sole=sole), b.shoe("R", .062, what=what, lip=lip, sole=sole)]


def ties(b, z, long, x=0, what=C, w=.022):
    out = [ball([x, b.front(x, z) - .008, z], (.020, .008, .013), what, 6, 10)]; out[0].w = b.cling(out[0].x); out[0].soft[:] = 1
    for s in (-1, 1): t = np.linspace(0, 1, 14); out.append(b.lay([(x + s * (.008 + .022 * k), z - .008 - long * k * (1 - .12 * (s > 0)), False) for k in t], w, what, .007))
    for q in out: q.tie = 1; q.level[:] = 4
    return out


def tree_of(p):
    from body import tree
    return tree(p.x, p.tri)


def robe(b, long=-.66, head=None, plates=GOLD, cuff=.095, hem=.40, sleeve=.12, slit=.42, wide=0, shoe=boots, legs=.13, **k):
    F = b.sex == "F"; lo = b.lower(b.J["L Thigh"][2] + .10, .12, leg=.105, what=B); t = b.top(long, chest=.255 if F else .280, hem=hem - .05 * F, cuff=cuff, sleeve=sleeve, slit=slit, belt=.09, tight=.32, wide=wide, band=.020, **k); be = belt(b, .09, plates); return crowded([cut(lo, .285), t]) + be + shoe(b) + [b.bare(), b.throat(.10)] + (head(b) if head else [])


def worker(b, hat=None, hold=.105):
    """crossed jacket to the hips, tied with a cloth, trousers bound at the shin, straw shoes"""
    hp = b.J["L Thigh"][2]; lo = b.lower(hp + .10, .20, leg=.125, what=B); t = b.top(-.24, chest=.285, hem=.335, cuff=.10, sleeve=.112, slit=.10, neck="vee", vee=.17, band=.040, belt=.085, tight=.30, arm=.80); N = b.J["Neck"][2]; ps = crowded([lo, t]); ps += band(b, .17, -.115, hp + .115, .042) + [b.ring(hp + .085, .045, .010, C)]; ps[-1].soft[:] = 1; ps += ties(b, hp + .085, .20, .05, C, .026)
    for s in "LR":                                                                  # shins bound with strips of cloth
        q = b.sx[b.sx[:, 0] * b.J[s + " Foot"][0] > 0]; rows = []
        for z in np.linspace(.085, .225, 7): m = b.slice(max(z, .12), s); c, h = (m.max(0) + m.min(0)) / 2, (m.max(0) - m.min(0)) / 2 + .009 + .003 * (int(z * 37) % 2); rows.append([[c[0] + h[0] * np.cos(a), c[1] + h[1] * np.sin(a), z] for a in np.linspace(0, 2 * np.pi, 16, endpoint=False)])
        p = sheet(np.array(rows), True, WHITE); p.w[:, IX[s + " Calf"]] = 1; p.tone[:] = .75; ps.append(p)
    return ps + shoes(b, STRAW, sole=STRAW) + [b.bare(arms=.20), b.throat(.22)] + (hat(b) if hat else [cap_of_hair(b)])


def with_apron(b, ps, top=None, long=.50, what=WHITE, half=(.155, .185), ring=True):
    hp = b.J["L Thigh"][2]; z0 = (hp + .105) if top is None else top; G = []
    for z in np.linspace(z0, z0 - long, 20):
        w_ = half[0] + (half[1] - half[0]) * (z0 - z) / long; G.append([[x, b.front(x, z) - .017, z] for x in np.linspace(-w_, w_, 13)])
    from scipy.ndimage import gaussian_filter
    G = np.array(G); G[..., 1] = np.minimum(G[..., 1], gaussian_filter(G[..., 1], 1.5) - .002); p = sheet(G, False, what); up = b.cling(p.x); hem = min(q.x[~q.isarm, 2].min() for q in b.dressed[-1:]); k = smooth((hem + .10 - p.x[:, 2]) / .08)[:, None]; p.w = b.even(up * (1 - k) + b.skirt(p.x, up) * k, p.tri, 4); p.level[:] = 3; p.soft[:] = 1; n = np.cross(p.x[p.tri[:, 1]] - p.x[p.tri[:, 0]], p.x[p.tri[:, 2]] - p.x[p.tri[:, 0]]).sum(0); p.tri = p.tri if n[1] < 0 else p.tri[:, ::-1]
    if not ring: return ps + [p]
    b.laid = getattr(b, 'laid', []) + [p]; r = b.ring(z0 - .008, .028, .012, what); r.soft[:] = 1; return [q for q in ps if not getattr(q, 'tie', 0)] + [p, r]




# ---------------------------------------------------------------- the cut of a whole outfit
def suit(b, long=-.66, neck="round", vee=.17, collar=.042, collar_to=None, cuff=.095, sleeve=.115, arm=1., wide=0, chest=None, hem=None, slit=.12, waist=.09, tight=.30, legs=.12, leg=.105, tuck=None, skirt=None, over=False, high=.020, what=A, collar_what=C, bend=.6):
    """trousers (legs: their hem above the ground, None: none seen), robe or jacket, skirt. skirt: (waist, half width, hem); over: the jacket hangs over the skirt. waist: height of the belt above the hip joint, None: loose. neck round: `high` is how far the collar stands"""
    F = b.sex == "F"; hp = b.J["L Thigh"][2]; chest = chest or (.245 if F else .280); hem = hem or (chest + (.09 if long < -.4 else .055)); lay = []; vee_ = neck == "vee"
    if skirt and over: lay.append(b.lower(hp + skirt[0], skirt[2], width=skirt[1], what=B))
    elif legs is not None and not skirt: lay.append(b.lower(hp + .10, legs, leg=leg, what=B))
    t = b.top(long, chest=chest, hem=hem, cuff=cuff, sleeve=sleeve, slit=slit, neck=neck, vee=vee, band=collar if vee_ else high, belt=None if skirt and not over else waist, tight=tight, arm=arm, wide=wide, bend=bend, what=what)
    if neck != "vee": t.what[t.uv[:, 0] > 3.2] = collar_what
    if tuck and lay: lay[0] = cut_plain(lay[0], tuck)
    if skirt and not over: s = b.lower(hp + skirt[0], skirt[2], width=skirt[1], what=B); lay += [cut(t, hp + skirt[0] - .05), s]
    else: lay.append(t); t.level[:] = 1 if skirt else 0
    if legs is not None and not skirt:
        b.room_ = round(.037 + max(0, leg - .110) * .9, 4)                             # wide trousers need room under the jacket
        if long < -.6 and slit < .2: lay[0].tri = lay[0].tri[(lay[0].x[lay[0].tri][:, :, 2] < hp + long + .09).any(1)]      # nobody sees them under a long robe
    out = crowded(lay); b.shown = out[:-1]
    if vee_: x1, z1 = collar_to or ((-.03, hp + skirt[0] - .01) if skirt and not over else (-.115 - .02 * (long < -.4), hp + (waist or .05) + .02)); out += band(b, vee, x1, z1, collar, collar_what)
    b.worn = t; b.hem_ = skirt[2] if skirt else .20 if legs is None else legs; return out


def cut_plain(p, below): t = p.tri[(p.x[p.tri][:, :, 2] > below).all(1)]; return Piece(p.x, t, p.uv, p.what, p.w, p.trim, p.tone, p.soft, p.level)
def skin(b, arms=.05, deep=.20, legs=None): legs = max(legs or 0, getattr(b, 'hem_', .10) + .08); return [b.bare(arms=arms, legs=legs), b.throat(deep)]


def sash(b, h=.085, high=.05, long=.25, x=.0, what=C, w=.026, out=.010, knot=True):
    """a cloth belt with two hanging ends"""
    z = b.J["L Thigh"][2] + h; r = b.ring(z, high, out, what); r.soft[:] = 1; r.tie = 1; return [r] + (ties(b, z, long, x, what, w) if knot else [])


def facing(b, t, gap, width, what=C, level=3, lift=.012):
    """the straight band of an open coat: from the back of the neck over the breast to the hem, on both sides"""
    from body import P
    N = b.J["Neck"]; NR = b.neck(); T = tree_of(t); body = ~t.isarm if hasattr(t, 'isarm') else np.ones(len(t.x), bool); out = []; r0 = NR((np.pi / 2, 0.)).item() + .022
    def fr(x, z): h = T.ray_cast(Vector((x, -.6, z)), Vector((0, 1, 0)), .75)[0]; return h[1] if h is not None else np.nan
    for s in (-1, 1):
        xc = gap + width / 2; low = t.x[body & (abs(t.x[:, 0] * s - xc) < .035) & (t.x[:, 1] < N[1] - .02), 2].min(); rows = []
        for a in np.linspace(np.pi, np.pi / 2, 12)[:-1]: z = float(P.foot(a)); r1, r2 = NR((a, z)).item() + .026, NR((a, z + width * .7)).item() + .012; rows.append([[s * (r1 + (r2 - r1) * k) * np.sin(a), N[1] - (r1 + (r2 - r1) * k) * np.cos(a), N[2] + z + .002 + width * .7 * k] for k in np.linspace(0, 1, 5)])
        stand = np.array(rows[-1]); Z = np.linspace(N[2] - .015, low + .001, 46)
        for i, z in enumerate(Z):
            h = smooth((N[2] - z) / .13); x = s * (r0 + (xc - r0) * h); q = np.array([[x - s * w, 0, z] for w in np.linspace(-width / 2, width / 2, 5)]); y = np.array([fr(X, min(z_, N[2] - .05)) for X, _, z_ in q]); q[:, 1] = np.where(np.isnan(y), np.nanmean(y) if not np.isnan(y).all() else rows[-1][2][1], y) - lift
            if h < 1: st = stand + [0, -.05 * (N[2] - z) / .13, z - stand[0, 2]] * np.array([1, 1, .6]); q = st * (1 - h) + q * h
            rows.append(q)
        G = np.array(rows); on = lambda G, k: gaussian_filter1d(np.concatenate([G[6:0:-1] * [-1, 1, 1], G]), k, axis=0, mode='nearest')[6:]; G = on(G, 1.3)
        for turn in range(3):
            for i in range(len(G)):
                for j in range(5):
                    p_, m_, *_ = T.find_nearest(Vector(G[i, j]), .06)
                    if p_ is None: continue
                    m_ = np.array(m_); m_ = m_ if m_ @ (np.array(p_) - [0, N[1] + .02, min(N[2] - .08, p_[2])]) > 0 else -m_; G[i, j] += m_ * max(0, lift - (G[i, j] - np.array(p_)) @ m_)
            if turn < 2: G = on(G, .8)
        G[-1, :, 2] = low; G[0, :, 0] = -s * .004; G = np.concatenate([G[:, :1] + [0, .010, 0], G, G[:, -1:] + [0, .010, 0]], 1); p = sheet(G, False, what); m = np.cross(p.x[p.tri[:, 1]] - p.x[p.tri[:, 0]], p.x[p.tri[:, 2]] - p.x[p.tri[:, 0]]); c = p.x[p.tri].mean(1) - [0, N[1] + .02, N[2] - .1]; p.tri = p.tri if (m[:, :2] * c[:, :2]).sum() > 0 else p.tri[:, ::-1]; p.w = b.cling(p.x, tri=p.tri, rounds=3); p.soft[:] = 1; p.level[:] = level; out.append(p)
    return out


def overcoat(b, long=-.5, gap=.045, edge=.030, wide=0, cuff=.11, sleeve=.125, arm=1., slit=.35, chest=None, hem=None, what=A, trim=C, neck_gap=.02, level=2):
    """a coat open in front, hung over everything that is worn already; its two front edges have a band"""
    F = b.sex == "F"; N = b.J["Neck"]; vest = arm < .2; t = b.worn if vest else b.top(long, chest=chest or (.265 if F else .30), hem=hem or (.36 if F else .39), cuff=cuff, sleeve=sleeve, slit=slit, neck="round", band=.018, wide=wide, arm=arm, what=what); t.tri = t.tri if vest else t.tri[~(t.uv[t.tri][:, :, 0] > 3.2).all(1)]; x, y, z = t.x.T; front = y < N[1] - .02; f = np.where(front, abs(x) - gap - neck_gap * smooth((z - N[2] + .16) / .12), 9.)
    f = np.minimum.reduce([f, np.where(t.isarm, .128 - t.al, .25), np.where(t.isarm, 9, z - b.J['L Thigh'][2] - long)]) if vest else np.minimum(f, .25); body = carve(t, f if vest else f - edge if edge else f, .008 if vest else .003, None, level=level); body.what[:] = what; out = [body]
    if edge: out += facing(b, body if vest else t, gap, edge + .004, trim, level + 1)
    for p in out: p.hides = False
    b.worn = t; return out


def stripe(b, line, width, what=C, lift=.006, t=None, level=2):
    """a band sewn on a garment. line(x, y, z, angle): distance from its middle, metres"""
    t = t or b.worn; a = np.arctan2(t.x[:, 0], -(t.x[:, 1] - b.J["Pelvis"][1])); d = line(*t.x.T, a); return carve(t, np.where(t.isarm, -1., width / 2 - abs(d)), lift, what, level=level)


def spiral(b, z0, turns=.8, drop=.55, width=.06, what=C, t=None):
    """the edge of a robe whose front is wound round the body: it goes round from the wearer's left breast down to the back"""
    def f(x, y, z, a): u = ((-a) % (2 * np.pi)) / (2 * np.pi); return (z - (z0 - drop * u)) * .85
    return stripe(b, f, width, what, t=t)


def plates(b, what=LEATHER, bottom=.125, hole=.16, shoulder=.092, sides=True, flaps=.24, pads=.165, lift=.013, neck=.10, gap=5):
    """armour cut to the body of the robe that is worn: breast and back, flaps over the thighs (0: none), shoulders (0: none)"""
    hp, N, y0 = b.J["L Thigh"][2], b.J["Neck"][2], b.J["Spine2"][1]; t = b.worn; x, z, ax = t.x, t.x[:, 2], abs(t.x[:, 0]); out = []
    h = .30 - (.30 - hole) * smooth((z - (N - .31)) / .12) - ax; k = np.hypot(ax / shoulder, (z - N - .01) / np.where(x[:, 1] < y0, neck, .045)) - 1; f = np.minimum.reduce([z - hp - bottom, h, k * .1]); c = carve(t, f, lift, what, round_=14, level=2); c.uv = np.c_[np.arctan2(c.x[:, 0], y0 - c.x[:, 1]) * .16, c.x[:, 2]]; out.append(c)
    if flaps: a = np.degrees(np.arctan2(x[:, 0], -(x[:, 1] - b.J["Pelvis"][1]))); q = np.minimum(abs(a) - gap, 176 - abs(a)) * .0035; f = np.minimum.reduce([hp + .075 - z, z - (hp - flaps), q if gap else np.full(len(z), 9.), np.where(t.isarm, -1., 9)]); c = carve(t, f, lift * .8, what, round_=6, level=2); c.uv = np.c_[np.arctan2(c.x[:, 0], y0 - c.x[:, 1]) * .18, c.x[:, 2]]; out.append(c)
    if pads: f = np.minimum.reduce([t.al - .015, pads - t.al, z - (b.J['L UpperArm'][2] - .10 - .62 * t.al), ax - .165]); c = carve(t, f, lift * .95, what, round_=8, level=2); c.uv = np.c_[c.x[:, 1], np.hypot(c.x[:, 0], c.x[:, 2] - N)]; out.append(c)
    for q in getattr(b, 'bands', []):                                                # the collar ends where the armour covers it
        m = q.x[q.tri].mean(1); q.tri = q.tri[~(((m[:, 1] < y0) | (m[:, 2] < N - .15)) & (np.hypot(m[:, 0] / shoulder, (m[:, 2] - N - .01) / neck) > 1.12) & (m[:, 2] < N - .03) & (m[:, 2] > hp + min(bottom, .08)))]
    for q in out: q.isarm = np.full(len(q.x), bool(pads) and q is out[-1])
    b.laid = getattr(b, 'laid', []) + out; return out


def badge(b, size=.13, drop=.20, back=False, what=16, t=None): N = b.J["Neck"][2]; t = t or b.worn; x, y, z = t.x.T; s = (y > b.J["Spine2"][1]) == back; q = carve(t, np.where(s & ~t.isarm, size - np.maximum(abs(x), abs(z - N + drop)), -1.), .005, what, level=2); q.uv = np.c_[q.x[:, 0], q.x[:, 2] - N + drop] / size; return q


def shins(b, low=.085, high=.225, what=WHITE, tone=.75, ribs=.003):
    """strips of cloth round the shins"""
    out = []
    for s in "LR":
        rows = []
        for z in np.linspace(low, high, 7 + int((high - low) / .06)): m = b.slice(max(z, .12), s); c, h = (m.max(0) + m.min(0)) / 2, (m.max(0) - m.min(0)) / 2 + .009 + ribs * (int(z * 37) % 2); rows.append([[c[0] + h[0] * np.cos(a), c[1] + h[1] * np.sin(a), z] for a in np.linspace(0, 2 * np.pi, 16, endpoint=False)])
        p = sheet(np.array(rows), True, what); p.w[:, IX[s + " Calf"]] = 1; p.tone[:] = tone; out.append(p)
    return out


# ---------------------------------------------------------------- for hats and hair: c is the middle of the skull, its top is about .10 above
def stack(b, rings, what=BLACK, square=2., n=32, at=(0, 0, 0), cap=True, lean=0):
    """a hat from rings, from the bottom up: (height, half width, half depth, forward shift)"""
    c = b.crown + np.array(at); a = np.linspace(0, 2 * np.pi, n, endpoint=False); e = 2 / square; q = lambda v: np.sign(v) * abs(v) ** e; R = [[(c[0] + rx * q(np.sin(t)), c[1] - ry * q(np.cos(t)) - s, c[2] + h) for t in a] for h, rx, ry, *r in rings for s in [r[0] if r else 0]]
    if cap: R.append([list(np.mean(R[-1], 0))] * n)
    p = sheet(np.array(R), True, what); i = p.x[p.tri]; m = np.cross(i[:, 1] - i[:, 0], i[:, 2] - i[:, 0]); o = i.mean(1) - c; p.tri = p.tri if (m[:, :2] * o[:, :2]).sum() > 0 else p.tri[:, ::-1]; return p.on(Head=1)


def box(c, size, what=BLACK, tilt=0, turn=0, bevel=0):
    """a board or block. tilt: backward, turn: about the vertical, degrees"""
    s = np.array(size) / 2; q = np.array([[x, y, z] for z in (-1, 1) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]) * s; f = np.array([[0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7]] + [t for i in range(4) for j in [(i + 1) % 4] for t in ([i, j, j + 4], [i, j + 4, i + 4])]); a, u = np.radians(tilt), np.radians(turn); q = q @ np.array([[1, 0, 0], [0, np.cos(a), np.sin(a)], [0, -np.sin(a), np.cos(a)]]) @ np.array([[np.cos(u), np.sin(u), 0], [-np.sin(u), np.cos(u), 0], [0, 0, 1]]); x = q[f].reshape(-1, 3) + np.asarray(c); return Piece(x, np.arange(len(x)).reshape(-1, 3), x[:, [0, 2]], what).on(Head=1)


def headband(b, what=RED, low=.36, dip=.20, rows=5, out=.014, tail=.12, side=0):
    c = b.dome(lambda a, e, r, h: max(r, .086) + out, what, lambda a: low - dip * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 2.4), n=26); c.tri = c.tri[(c.tri // 41 < rows).all(1)]; k = b.crown + [side, .098, .0]; return [c.on(Head=1)] + ([tube([k, k + [s * .02, .015, -tail * .42], k + [s * .03, .010, -tail]], [.008, .012, .008], 6, what, .35).on(Tail=1) for s in (-1, 1)] if tail else [])


def hood(b, what=C, puff=.012, top=.0, low=(.42, .34, .30), lumps=.002, knot=None):
    """cloth that covers the hair: low at the back, above the ears at the sides"""
    lo = lambda a: low[0] - low[1] * smooth(abs((a + np.pi) % (2 * np.pi) - np.pi) / 1.6) - low[2] * smooth((abs((a + np.pi) % (2 * np.pi) - np.pi) - 1.6) / 1.2); p = [b.dome(lambda a, e, r, h: max(r, .086) + puff + .007 + top * g(e - 1.35, .35) + lumps * np.sin(a * 7 + e * 5) * np.cos(e), what, lo).on(Head=1)]
    if knot: p.append(ball(b.crown + np.array(knot[0]), knot[1], what).on(Head=1))
    return p


def topknot(b, at=(0, .015, .108), r=(.026, .026, .030), tie=C, pin=WOOD): c = b.crown + np.array(at); return [ball(c, r).on(Head=1), tube([c - [0, 0, r[2] * .85], c - [0, 0, r[2] * .35]], r[0] * .80, 12, tie).on(Head=1)] + ([tube([c + [-.048, 0, 0], c + [.048, 0, 0]], .0028, 6, pin).on(Head=1)] if pin else [])


def plait(b, long=.55, r=.013, what=HAIR, end=C, start=-.02, side=0):
    """a plait down the back, on the two tail bones"""
    c = b.crown; z0 = c[2] + start; Z = np.linspace(z0, z0 - long, 40); y = [max(c[1] + .098 - .03 * smooth((z0 - z) / .10) if z > b.J["Neck"][2] + .02 else -9, b.front(side, z, True) + r * .9) for z in Z]; y = gaussian_filter1d(y, 1.5); k = (z0 - Z); way = np.c_[side + 0 * Z, y, Z]; rad = r * (1 - .35 * k / long) * (1 + .22 * abs(np.sin(k * 95))) ; p = tube(way, rad, 8, what); d = z0 - p.x[:, 2]; a, e = smooth((d - .04) / .08), smooth((d - .24) / .12); p.w[:] = 0; p.w[:, IX["Head"]] = 1 - a; p.w[:, IX["Tail"]] = a * (1 - e); p.w[:, IX["Tail1"]] = a * e; q = tube([way[-1], way[-1] - [0, 0, .06]], [r * .75, r * .5], 7, end); q.w[:, IX["Tail1"]] = 1; p.free = q.free = 1; return [p, q]


def pins(b, pts, r=.0026, what=GOLD): return [tube([b.crown + np.array(p), b.crown + np.array(q)], r, 6, what).on(Head=1) for p, q in pts]
def coil(b, way, r, what=HAIR, k=12, flat=1.):
    way = np.asarray(way, float); r = np.broadcast_to(r, len(way)).astype(float)
    if 3 < len(way) < 9: from scipy.interpolate import CubicSpline; t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(way, axis=0), axis=1))]; T = np.linspace(0, t[-1], 26); way, r = CubicSpline(t, way)(T), np.interp(T, t, r)
    return tube(b.crown + np.asarray(way, float), r, k, what, flat).on(Head=1)
def lump(b, at, r, what=HAIR, n=9, m=14): return ball(b.crown + np.array(at), r, what, n, m).on(Head=1)
def ring_way(r, n=18, at=(0, 0, 0), axis="x"): t = np.linspace(0, 2 * np.pi, n); z = np.zeros(n); q = {"x": np.c_[z, r * np.sin(t), r * np.cos(t)], "y": np.c_[r * np.sin(t), z, r * np.cos(t)], "z": np.c_[r * np.sin(t), r * np.cos(t), z]}[axis]; return q + np.array(at)
def buttons(b, pts, what=GOLD, r=.006): out = [ball([x, b.front(x, z) - .008, z], (r, r * .8, r), what, 5, 8) for x, z in pts]; [(q.w.__setitem__(slice(None), b.cling(q.x)), q.soft.__setitem__(slice(None), 1)) for q in out]; return out
def loose(b, hem=.10): pass


def cone_hat(b, r=.24, high=.15, lift=.055, what=STRAW, dome=1., strap=HIDE, lip=.0):
    """a wide woven hat with a strap under the chin"""
    c = b.crown + [0, 0, lift]; k = np.linspace(.008, 1, 9); G = np.array([[(c[0] + r * u * np.sin(t), c[1] - r * u * np.cos(t), c[2] + high * (1 - u ** dome) - .045 + lip * smooth((u - .8) / .2)) for t in np.linspace(0, 2 * np.pi, 32, endpoint=False)] for u in k]); top = sheet(G, True, what); top.uv = np.c_[np.tile(np.linspace(0, .94, 33), 9), np.repeat(k * r, 33)]; low = Piece(top.x - [0, 0, .004], top.tri[:, ::-1], top.uv, what); J = b.J["Head"]; s = tube([c + [.082, -.02, -.03], J + [.070, -.030, .02], J + [.035, -.075, -.025], J + [0, -.088, -.035], J + [-.035, -.075, -.025], J + [-.070, -.030, .02], c + [-.082, -.02, -.03]], .0022, 5, strap); return [q.on(Head=1) for q in (top, low, s)]
