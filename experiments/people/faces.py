"""Many faces from the heads of Rocketbox: python faces.py M|F OUT      (RB: microsoft-rocketbox, HEADS: heads.pkl of heads.py)

All men's heads have the same points in the face, and so have all women's. So one head is stored per sex, and each face is a table of how far every point moves.
Shape: always mostly from the heads of East Asian people, with a part of somebody else, a part of its own (jaw, nose, cheeks, eyes), and age. `far` faces are the traders from the west.
Skin: one picture for scalp, ears, neck and eyes that all share, and a square of 512 points with the face. All have the same middle colour, so the page can give each person their own.
Writes OUT/head_M.json + .bin (points, triangles, bones, table of shapes), base_M.jpg, face_M_NN.jpg (colour), .._n.jpg (normal), .._h.jpg (where hair and brows are).
"""
import glob, json, os, pickle, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

RB = os.environ.get("RB", "RB") + "/Assets/Avatars/"; HEADS = os.environ.get("HEADS", "heads.pkl"); HERE = os.path.dirname(os.path.abspath(__file__))
S = 1024; Y, X = np.mgrid[0:S, 0:S].astype(np.float32); LUM = np.array([.3, .59, .11], np.float32); TONE = np.array([.80, .62, .50], np.float32); BOX = (256, 112, 512)      # the square of the face: x, y, size
A, P, C = "Adults/", "Professions/", "Children/"
BASE = dict(M=(P + "Business_Male_04", A + "Male_Adult_09"), F=(P + "Medical_Female_01", P + "Medical_Female_01"))      # shape of the skull, picture of the hair
a9, b2, a10 = A + "Male_Adult_09", P + "Business_Male_02", A + "Male_Adult_10"
m1, a12, a3, s2, a11 = P + "Medical_Female_01", A + "Female_Adult_12", A + "Female_Adult_03", P + "Sports_Female_02", A + "Female_Adult_11"
M_ = lambda k: (A + "Male_Adult_%02d" % k); W_ = lambda k: (A + "Female_Adult_%02d" % k)
# shape: {head: part}; skin: (head for eyes and nose, head for the rest); own: jaw, chin, nose, cheeks, eyes, brow, lips in mm-like steps; age 0..1
FACES = dict(M=[
    dict(shape={a9: 1}, skin=(a9, a9)), dict(shape={b2: 1}, skin=(b2, b2)), dict(shape={a10: .9, a9: .1}, skin=(a10, a10)),
    dict(shape={a9: .6, M_(12): .3, b2: .1}, skin=(b2, M_(7)), jaw=3, nose=2), dict(shape={b2: .65, M_(16): .35}, skin=(a9, M_(16)), jaw=-3, chin=2), dict(shape={a10: .6, M_(13): .4}, skin=(a9, M_(13)), cheeks=3, jaw=2),
    dict(shape={a9: .5, a10: .5}, skin=(a10, M_(2)), nose=-1, eyes=1), dict(shape={b2: .6, M_(14): .3, a9: .1}, skin=(b2, M_(14)), cheeks=-3, age=.25), dict(shape={a9: .7, M_(8): .3}, skin=(a10, M_(8)), lips=2, chin=-2),
    dict(shape={b2: .5, a10: .3, M_(4): .2}, skin=(a10, M_(20)), brow=2, jaw=2), dict(shape={a9: .65, P + "Construction_Male_05": .35}, skin=(a9, P + "Construction_Male_05"), cheeks=5, jaw=4), dict(shape={b2: .7, M_(6): .3}, skin=(b2, M_(6)), eyes=2, nose=-2),
    dict(shape={a10: .7, P + "Business_Male_07": .3}, skin=(a10, P + "Business_Male_07"), age=.55, cheeks=-2), dict(shape={a9: .7, P + "Business_Male_07": .3}, skin=(a9, P + "Business_Male_07"), age=.85, jaw=2), dict(shape={b2: .65, M_(3): .35}, skin=(b2, M_(3)), age=.9, cheeks=-4),
    dict(shape={a9: .5, b2: .3, P + "Business_Male_04": .2}, skin=(a9, P + "Business_Male_04"), age=.45, brow=2), dict(shape={a10: .65, M_(5): .35}, skin=(a10, P + "Business_Male_07"), age=1, cheeks=-5, nose=2), dict(shape={b2: .6, M_(12): .4}, skin=(b2, M_(11)), lips=3, nose=2, jaw=-1),
    dict(shape={C + "Male_Child_01": .65, b2: .35}, skin=(b2, C + "Male_Child_01"), child=1), dict(shape={C + "Male_Child_01": .6, a9: .5}, skin=(a9, C + "Male_Child_01"), child=1, cheeks=3), dict(shape={C + "Male_Child_01": .4, C + "Male_Child_02": .3, a10: .3}, skin=(b2, C + "Male_Child_01"), child=1, nose=1),
    dict(shape={M_(15): 1}, skin=(M_(15), M_(15)), far=1), dict(shape={M_(17): 1}, skin=(M_(17), M_(17)), far=1), dict(shape={M_(19): .9}, skin=(M_(19), M_(19)), far=1),
], F=[
    dict(shape={m1: 1}, skin=(m1, m1)), dict(shape={s2: 1}, skin=(W_(4), s2)), dict(shape={a3: .9, s2: .1}, skin=(W_(15), s2)), dict(shape={a12: 1}, skin=(W_(9), W_(9))),
    dict(shape={a11: .6, W_(4): .3, s2: .1}, skin=(a11, W_(4)), cheeks=3), dict(shape={s2: .65, W_(9): .35}, skin=(m1, W_(9)), jaw=2, nose=1), dict(shape={m1: .55, W_(15): .3, a3: .15}, skin=(s2, W_(15)), eyes=2, jaw=-2),
    dict(shape={a3: .6, W_(1): .3, m1: .1}, skin=(m1, W_(1)), cheeks=4, chin=-2), dict(shape={a12: .65, W_(7): .35}, skin=(a11, W_(7)), lips=2, nose=-1), dict(shape={a3: .5, P + "Business_Female_01": .4}, skin=(m1, P + "Medical_Female_03"), nose=1, brow=1),
    dict(shape={s2: .5, m1: .5}, skin=(a11, P + "Medical_Female_02"), jaw=-3, chin=2, eyes=1), dict(shape={m1: .7, W_(17): .3}, skin=(s2, W_(17)), cheeks=5, jaw=2), dict(shape={a12: .5, a3: .5}, skin=(m1, P + "Business_Female_04"), chin=1),
    dict(shape={s2: .7, W_(2): .3}, skin=(s2, W_(2)), age=.45, cheeks=-1), dict(shape={m1: .65, W_(2): .35}, skin=(m1, W_(2)), age=.8, cheeks=-3), dict(shape={a3: .65, W_(9): .3}, skin=(a11, W_(9)), age=1, jaw=2, cheeks=-2), dict(shape={a12: .6, W_(13): .4}, skin=(s2, W_(13)), age=.6, nose=2),
    dict(shape={C + "Female_Child_01": .65, s2: .35}, skin=(s2, C + "Female_Child_01"), child=1), dict(shape={C + "Female_Child_02": .5, m1: .5}, skin=(m1, C + "Female_Child_01"), child=1, cheeks=3), dict(shape={C + "Female_Child_01": .4, a3: .6}, skin=(m1, C + "Female_Child_01"), child=1),
    dict(shape={A + "Female_Party_02": 1}, skin=(A + "Female_Party_02",) * 2, far=1),
])
ALL = pickle.load(open(HEADS, "rb")); G = lambda a, s: gaussian_filter(a, (s, s, 0) if a.ndim == 3 else s)


def photo(avatar, what): f = glob.glob(f"{RB}{avatar}/Textures/*_{what}.tga")[0]; return np.asarray(Image.open(f).convert("RGB").resize((S, S), Image.LANCZOS)).astype(np.float32) / 255


def head(avatar):
    """the points of a head once each: picture place, place from between the eyes at a grown-up's size, triangles, bones"""
    h = ALL[avatar]; k = 1.2658 if "Child" in avatar else 1; eye = (h["J"]["LEye"] + h["J"]["REye"]) / 2; key = np.c_[h["uv"].round(4), h["vi"]]; u, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); return h["uv"][first], (h["p"][first] - eye) * k, inv.reshape(-1, 3), h["vi"][first], h, eye


def inside(u, v, soft=40): r = np.hypot((u - 512) / 152, (v - 372) / np.where(v < 372, 175, 200)); k = np.clip((1 - r) * 160 / soft + .5, 0, 1); return k * k * (3 - 2 * k)      # 1 in the face, 0 on hair, ears and neck


def main(sex, out):
    os.makedirs(out, exist_ok=True); sk = json.load(open(HERE + "/skeleton.json")); skull, hair = BASE[sex]; uv, p, tri, vi, h, eye = head(skull)
    # ---- one skull: a ponytail and its ribbon are loose pieces and go
    n = len(p); weld = np.unique(p.round(4), axis=0, return_inverse=True)[1].ravel(); lab = np.arange(weld.max() + 1); T = weld[tri]
    for _ in range(300):
        low = lab[T].min(1); new = lab.copy(); np.minimum.at(new, T.ravel(), np.repeat(low, 3))
        if (new == lab).all(): break
        lab = new
    lab = lab[weld]; big = lab[np.argmin(np.linalg.norm(p - [0, -.05, -.03], axis=1))]; ok = np.array([l == big or p[lab == l][:, 1].max() < .06 for l in lab]); keep = ok[tri].all(1); c_ = photo(hair, 'head_color'); g_ = gaussian_filter((c_[..., 0] - c_[..., 2] > .25) * (Y < 125) * 1.0, 3); tu, tv = (uv[tri].mean(1) * [1, -1] + [0, 1]).T * S; keep &= ~((tv > 640) & (tu > 380) | (sex == 'F') & (g_[tv.astype(int).clip(0, S - 1), tu.astype(int).clip(0, S - 1)] > .4) | (p[tri][:, :, 1].max(1) > .185)); print(sex, "pieces", len(np.unique(lab)), "triangles", keep.sum(), "of", len(tri))
    tri = tri[keep]; used = np.unique(tri); to = np.full(n, -1); to[used] = np.arange(len(used)); tri = to[tri]; uv, p, vi, weld = uv[used], p[used], vi[used], np.unique(weld[used], return_inverse=True)[1].ravel(); n = len(p); u_, v_ = uv[:, 0] * S, (1 - uv[:, 1]) * S; m = inside(u_, v_); parts = (v_ > 640) & (u_ < 380)      # eyes, teeth
    side = lambda q: np.c_[q[0], .004 * np.tanh(q[1][:, 0] / .01)]; mine = side((uv, p))
    def move(avatar):                                                              # from the skull's own face to this one: exact in the face, fading over scalp, ears and neck
        u2, q, *_ = head(avatar); d, i = cKDTree(side((u2, q))).query(mine); D = q[i] - p; good = (d < 2e-3) & ((m > .5) | parts) & (np.linalg.norm(D, axis=1) < .05); t = cKDTree(p[good]); r, j = t.query(p, 14); w = np.exp(-(r / .02) ** 2) + 1e-9; w /= w.sum(1, keepdims=True); near = (D[good][j] * w[..., None]).sum(1); fall = np.exp(-(r[:, 0] / .05) ** 2); return np.where(good[:, None], D, near * fall[:, None])
    moves = {a: move(a) for f in FACES[sex] for a in f["shape"]}; x, y, z = p.T; sg = np.sign(x); ax = abs(x); at = lambda x0, z0, s, s2=None: np.exp(-((ax - x0) / s) ** 2 - ((z - z0) / (s2 or s)) ** 2) * (y < .03) * ~parts
    shapes = []
    for f in FACES[sex]:
        d = sum(w * moves[a] for a, w in f["shape"].items()); g = lambda k: f.get(k, 0) * .001; back = np.clip((.05 - y) / .06, 0, 1)
        d = d + np.c_[sg * (g("jaw") * at(.055, -.075, .03) + g("cheeks") * at(.055, -.035, .028) + g("nose") * .6 * at(.014, -.043, .009, .012) + g("eyes") * .3 * at(.03, 0, .016)), -g("chin") * at(0, -.105, .02) - g("nose") * at(0, -.04, .010, .014) * .8 - g("brow") * at(.02, .018, .022, .010) - g("lips") * at(0, -.073, .018, .009) - g("cheeks") * .5 * at(.04, -.04, .024), -g("chin") * .8 * at(0, -.11, .03) + g("eyes") * .25 * at(.032, .008, .014, .007) - g("eyes") * .25 * at(.032, -.008, .014, .007)]
        if not f.get("far"):                                                       # what the mixing with other heads takes away: flat bridge of the nose, low brow, narrower eyes that rise outwards, broad cheekbones
            q = .75; fr = (y < .03) & ~parts; lid = np.exp(-((ax - .031) / .013) ** 2 - ((z - .0055) / .0035) ** 2) * fr; inner = np.exp(-((ax - .017) / .006) ** 2 - ((z - .001) / .006) ** 2) * fr; outer = np.exp(-((ax - .046) / .007) ** 2 - ((z - .000) / .006) ** 2) * fr; bridge = np.exp(-(ax / .010) ** 2 - ((z + .004) / .013) ** 2) * fr; ridge = np.exp(-((ax - .026) / .022) ** 2 - ((z - .020) / .008) ** 2) * fr
            d = d + q * np.c_[sg * (.0022 * at(.056, -.026, .017) + .0010 * at(.016, -.045, .008)) - sg * .0012 * inner, .0024 * bridge + .0015 * ridge + .0012 * at(0, -.040, .009, .010) - .0018 * lid - .0015 * at(.045, -.028, .016), -.0019 * lid - .0008 * inner + .0011 * outer]
        o = f.get("age", 0)
        if o: d = d + o * np.c_[-sg * .0035 * at(.052, -.05, .022), .0045 * at(.045, -.05, .020) + .002 * at(0, -.073, .02, .01), -.0045 * at(.045, -.08, .028) - .0016 * at(.045, .004, .012, .008)]
        d = np.stack([np.bincount(weld, d[:, k]) / np.bincount(weld) for k in range(3)], 1)[weld]; shapes.append(d)
    # ---- bones: those of our skeleton
    names = sk["names"]; W = [[(b, w) for b, w in h["w"][int(i)]] for i in vi]; bone, weight = np.zeros((n, 4), np.uint8), np.zeros((n, 4), np.float32)
    for i, w in enumerate(W):
        t = {}
        for b, k in w: b = b if b in names else "MJaw" if "BottomLip" in b or "MouthBottom" in b or "Tongue" in b else "Head"; t[b] = t.get(b, 0) + k
        for j, (b, k) in enumerate(sorted(t.items(), key=lambda q: -q[1])[:4]): bone[i, j] = names.index(b); weight[i, j] = k
    weight /= weight.sum(1, keepdims=True); J = np.array(sk[sex]["at"]); mine_eye = J[names.index("Head")] + (eye - h["J"]["Head"]); neck = np.clip((-z - .10) / .10, 0, 1)[:, None]; q = p + mine_eye + (J[names.index("Neck")] - h["J"]["Neck"] - (J[names.index("Head")] - h["J"]["Head"])) * neck
    # ---- the picture that all share
    def level(c, mask): L = G(c * mask[..., None], 70) / np.maximum(G(mask, 70), 1e-3)[..., None]; return c / np.maximum(L, .04) * TONE
    c0 = photo(hair, "head_color"); n0 = photo(hair, "head_normal"); l0 = c0 @ LUM; body = Y < 640
    dark = gaussian_filter(np.clip((.40 - l0) / .14, 0, 1), 1.0); gold = gaussian_filter(((c0[..., 0] - c0[..., 2] > .25) & (Y < 125)).astype(np.float32), 4) > .03; dark[gold] = 1
    ears = np.exp(-(((abs(X - 512) - 268) / 50) ** 2 + ((Y - 355) / 74) ** 2) ** 3); face = ((X - 512) / 182) ** 2 + ((Y - 372) / 182) ** 2 < 1; h0 = dark * (1 - ears) * ~face * body; h0 = np.clip(G(np.maximum(h0, (G(h0, 6) > .55) * 1.0), .8), 0, 1); skin = ((1 - np.clip(h0 * 1.5, 0, 1)) * (l0 > .25) * body).astype(np.float32); base = level(c0, skin + 1e-4)
    if sex == "F":                                                                 # straight hair in place of curls: the grain of the men's combed hair
        q9 = photo(a9, "head_color") @ LUM; grain = np.clip(q9, .04, .3); h2 = np.clip((.36 - q9) / .1, 0, 1); grain = np.where(h2 > .5, grain, .12); n9 = photo(a9, "head_normal"); n0 = n0 * (1 - h0[..., None]) + n9 * h0[..., None]
    else: grain = l0
    if True: strand = grain / np.maximum(gaussian_filter(grain, 10), .03); strand = np.clip(strand, .5, 1.7); hc = (.105 * strand)[..., None] * np.array([1, .93, .88]); base = base * (1 - h0[..., None]) + hc * h0[..., None]
    low = ~body; base[low] = c0[low]; ir = (((X - 268) ** 2 + (Y - 955) ** 2) < 27 ** 2)[..., None]; base = base * (1 - .55 * gaussian_filter(ir.astype(np.float32), (1.5, 1.5, 0))); e = (X - 268) ** 2 + (Y - 955) ** 2 < 66 ** 2
    mask0 = h0.copy()
    def skin_of(a):
        c = photo(a, "head_color"); l = c @ LUM; f_ = inside(X, Y, 30); hairy = np.clip((.30 - l) / .1, 0, 1); hairy = hairy * (Y < 300) if True else hairy; w_ = f_ * (1 - hairy) * (np.clip((l - .12) / .1, 0, 1)) + 1e-4; L = level(c, w_); gap = np.clip(gaussian_filter((hairy * (Y < 262) * ((abs(X - 512) > 128) | (Y < 236))), 5) * 3, 0, 1)[..., None]; fill = G(L * w_[..., None] * (1 - gap), 16) / np.maximum(G(w_ * (1 - gap[..., 0]), 16), 1e-3)[..., None]; L = L * (1 - gap) + fill * gap; return np.clip(L, 0, 1.15), photo(a, "head_normal")
    cut = lambda a: a[BOX[1]:BOX[1] + BOX[2], BOX[0]:BOX[0] + BOX[2]]; save = lambda a, k, q=88: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(f"{out}/{k}.jpg", quality=q, subsampling=0)
    old, oldn = photo(P + "Business_Male_07", "head_color"), photo(P + "Business_Male_07", "head_normal"); fine = (old @ LUM) / np.maximum(gaussian_filter(old @ LUM, 14), .05); cache = {}
    F_ = inside(X, Y, 46) * np.clip((Y - 208) / 22, 0, 1) if sex == "M" else inside(X, Y, 46) * np.clip((Y - 205) / 26, 0, 1); core = np.exp(-(((X - 512) / 118) ** 2 + ((Y - 300) / 62) ** 2) ** 3); core = np.maximum(core, np.exp(-(((X - 512) / 40) ** 2 + ((Y - 360) / 50) ** 2) ** 2))      # eyes, brows and nose from one head, cheeks and mouth from the other
    for k, f in enumerate(FACES[sex]):
        a, b = f["skin"]
        for q_ in (a, b):
            if q_ not in cache: cache[q_] = skin_of(q_)
        w = core[..., None] if a != b else 1; c = cache[a][0] * w + cache[b][0] * (1 - w); nn = cache[a][1] * w + cache[b][1] * (1 - w)
        if f.get("child"): c = c * .35 + G(c, 1.5) * .65; nn = nn * .4 + np.array([.5, .5, 1]) * .6
        lum0 = c @ LUM; g = c @ LUM; even = g[..., None] * TONE / (TONE @ LUM); lips = np.exp(-(((X - 512) / 56) ** 2 + ((Y - 428) / 24) ** 2) ** 2)[..., None]; c = c * .62 + even * .38; c = c * (1 - lips * .35) + (even * (np.array([1.12, .80, .78]) if sex == 'F' and not f.get('age') else np.array([1.05, .90, .88]))) * lips * .35      # one kind of skin colour; less lipstick
        R = np.random.default_rng(k * 7 + (sex == 'F')); c = c * (1 + np.array([.05, -.05, -.04]) * R.uniform(-.2, .9) * np.exp(-(((abs(X - 512) - 85) / 45) ** 2 + ((Y - 385) / 40) ** 2))[..., None]) * (1 + np.array([.010, 0, -.010]) * R.uniform(-1, 1))
        if sex == 'M' and not f.get('child') and not f.get('far') and R.random() < .7: c = c * (1 - R.uniform(.05, .2) * np.array([.8, 1, 1]) * (np.exp(-(((X - 512) / 120) ** 2 + ((Y - 480) / 55) ** 2) ** 2) + .8 * np.exp(-(((X - 512) / 45) ** 2 + ((Y - 402) / 13) ** 2) ** 2)).clip(0, 1)[..., None] * (.8 + .5 * gaussian_filter(R.standard_normal((S, S)), .8))[..., None])
        for _ in range(R.integers(0, 4) if not f.get('child') else 0): mx, my, ms = R.uniform(400, 624), R.uniform(300, 500), R.uniform(1.2, 2.6); c = c * (1 - .55 * np.exp(-((X - mx) ** 2 + (Y - my) ** 2) / ms ** 2))[..., None]
        eye_ = (abs(abs(X - 512) - 62) < 40) & (abs(Y - 286) < 26); hole = gaussian_filter((eye_ & (c[..., 0] - c[..., 1] > .10) & (lum0 < .36)).astype(np.float32), 1.0); up = np.clip(np.roll(hole, -5, 0) + np.roll(hole, -3, 0) - hole * .3, 0, 1); c = c * (1 - up * (.62 if sex == 'F' else .42))[..., None]
        o = f.get("age", 0)
        if o: calm = (1 - np.exp(-(((abs(X - 512) - 62) / 40) ** 2 + ((Y - 285) / 20) ** 2) ** 2)) * (1 - np.exp(-(((X - 512) / 52) ** 2 + ((Y - 428) / 22) ** 2) ** 2)) * o * (b != P + "Business_Male_07"); c = c * (1 + (np.clip(fine, .55, 1.3) - 1) * 1.1 * calm)[..., None]; nn = nn + (oldn - G(oldn, 18)) * 1.3 * calm[..., None]
        lum = c @ LUM; brow = gaussian_filter(np.clip((.44 - lum) / .16, 0, 1), .8) * ((Y > 232) & (Y < 278) & (abs(X - 512) < 135) & (abs(X - 512) > 14)); beard = gaussian_filter(np.clip((.40 - lum) / .16, 0, 1), .8) * ((Y > 385) & (abs(Y - 428) + (abs(X - 512) > 50) * 99 > 9)) if f.get("far") else 0 * lum; thick = gaussian_filter(brow, R.uniform(1.2, 2.6)) * R.uniform(.9, 1.5); brow = np.maximum(brow, np.clip(thick, 0, .85) * (.75 + .25 * np.clip(R.standard_normal((S, S)), -1, 1))) if sex == 'M' else brow; lum = np.minimum(lum, .42 - .2 * brow) if sex == 'M' else lum; hm = np.maximum(brow, beard); c = c * (1 - hm[..., None] * .75) + (lum * .5)[..., None] * np.array([1, .93, .88]) * hm[..., None] * .75
        if f.get("far"): Fk = np.maximum(F_, inside(X, Y, 20) * (Y > 380))
        else: Fk = F_
        Fk = Fk[..., None]; full = base * (1 - Fk) + c * Fk; nf = n0 * (1 - Fk) + nn * Fk; hh = mask0 * (1 - Fk[..., 0]) + hm * Fk[..., 0]; save(cut(full), f"face_{sex}_{k:02d}"); v = nf * 2 - 1; v /= np.maximum(np.linalg.norm(v, axis=2, keepdims=True), 1e-6); save(cut(v * .5 + .5), f"face_{sex}_{k:02d}_n", 85); save(cut(hh), f"face_{sex}_{k:02d}_h", 85)
    save(base, f"base_{sex}", 90); save(n0, f"base_{sex}_n", 88); save(mask0, f"base_{sex}_h", 88)
    # ---- file
    buf = b""; head_ = dict(sex=sex, points=n, box=[b / S for b in BOX], faces=[{k: v for k, v in f.items() if k in ("age", "child", "far")} for f in FACES[sex]])
    def put(k, a): nonlocal buf; buf += b"\0" * (-len(buf) % 4); head_[k] = [len(buf), int(a.size)]; buf += a.tobytes()
    from unfold import unfold; shapes = unfold(q, tri, weld, np.array(shapes))
    put("at", q.astype("f4")); put("uv", np.c_[uv[:, 0], 1 - uv[:, 1]].astype("f4")); put("same", weld.astype("u4")); put("tris", tri.astype("u4")); put("bone", bone); put("weight", (weight * 255).round().astype("u1")); put("shapes", (np.array(shapes) * 20000).round().clip(-32767, 32767).astype("i2")); head_["unit"] = 1 / 20000
    json.dump(head_, open(f"{out}/head_{sex}.json", "w")); open(f"{out}/head_{sex}.bin", "wb").write(buf); print(sex, n, "points", len(tri), "triangles", len(shapes), "faces", len(buf) // 1024, "KB")


if __name__ == "__main__": main(sys.argv[1], sys.argv[2])
