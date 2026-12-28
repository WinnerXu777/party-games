"""Faces. All heads of Rocketbox have their photograph laid out in the same way, and all women, and nearly all men and boys, have the same points in the face. So shape, skin, wrinkles and hair can each come from another head.

    look(name, avatar) gives the pictures of the head and of the hair; shape(name, avatar, uv, p) gives how far every point of the head moves.
"""
import glob, os
import numpy as np
from PIL import Image
from scipy.interpolate import LinearNDInterpolator
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

RB = os.environ.get("RB", "RB") + "/Assets/Avatars/"
FACES = {                                                                          # shape and skin: (head, how much); tone: colour of the cheek; shaved: the front of the head; old: how much of the old man's wrinkles
    "porter": dict(tone=(.72, .54, .42), shaved=1),
    "clerk": dict(tone=(.83, .65, .52), shaved=1, ear="Professions/Business_Male_02"),
    "elder": dict(shape=("Adults/Male_Adult_09", .85), skin=("Adults/Male_Adult_09", .8), old=.95, tone=(.73, .55, .41), shaved=1, grey=.6),
    "keeper": dict(tone=(.83, .66, .53), shaved=1),
    "boy": dict(shape=("Professions/Business_Male_02", .6), skin=("Professions/Business_Male_02", .85), soft=1, tone=(.83, .64, .51), shaved=1, big=.09),
    "woman": dict(tone=(.80, .62, .50)),
    "granny": dict(shape=("Adults/Female_Adult_03", .45), skin=("Adults/Female_Adult_03", .5), old=1.0, tone=(.76, .59, .47), grey=.75),
    "lady": dict(shape=("Professions/Sports_Female_02", .9), skin=("Professions/Sports_Female_02", 1), tone=(.87, .71, .61)),
}
S = 1024; Y, X = np.mgrid[0:S, 0:S]
LUM = np.array([.3, .59, .11])


def photo(avatar, what, size=S):
    f = glob.glob(f"{RB}{avatar}/Textures/*_{what}.tga"); return np.asarray(Image.open(f[0]).resize((size, size), Image.LANCZOS)).astype(np.float32) / 255 if f else None


def points(avatar):
    """every point of a head: place in the photograph, place in space (metres, as big as a grown-up, from the middle between the eyes)"""
    import bpy
    old = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=f"{RB}{avatar}/Export/{avatar.split('/')[1]}.fbx"); new = [o for o in bpy.data.objects if o not in old]; m = next(o for o in new if o.type == "MESH"); a = next(o for o in new if o.type == "ARMATURE"); me = m.data; h = next(i for i, x in enumerate(me.materials) if "head" in x.name); uv = me.uv_layers[0].data
    W = a.matrix_world; b = a.data.bones[0].name[:5]; eye = np.array([(W @ a.data.bones[f"{b} {s}Eye"].head_local)[:] for s in "LR"]).mean(0); k = 1.2658 if "Child" in avatar else 1
    p = np.array([[*uv[l].uv, *(m.matrix_world @ me.vertices[me.loops[l].vertex_index].co)] for q in me.polygons if q.material_index == h for l in q.loop_indices]); p = np.unique(p.round(5), axis=0); p[:, 2:] = (p[:, 2:] - eye) * k
    for o in new: bpy.data.objects.remove(o)
    return p


def middle(u, v, soft):                                                            # 1 in the face, 0 on hair, ears and neck; u, v in points of the picture
    k = lambda x: np.clip(x / soft + .5, 0, 1); k2 = lambda x: k(x) ** 2 * (3 - 2 * k(x)); r = np.hypot((u - 512) / 150, (v - 392) / 178); return k2((1 - r) * 160)


def shape(name, avatar, uv, p):
    """uv (0..1, from below) and place in space from between the eyes, of every point of the head: how far it moves"""
    out = np.zeros_like(p); f = FACES[name]
    if f.get("shape"):
        q, w = f["shape"]; mine, other = points(avatar), points(q); key = lambda a: np.c_[a[:, :2], .004 * np.tanh(a[:, 2] / .01)]; d, i = cKDTree(key(other)).query(key(mine)); good = d < 1.5e-3; mine, other = mine[good], other[i[good]]
        d2, j = cKDTree(key(mine)).query(np.c_[uv, .004 * np.tanh(p[:, 0] / .01)]); delta = (other - mine)[j][:, 2:]; delta[d2 > 3e-3] = 0; u, v = uv[:, 0] * S, (1 - uv[:, 1]) * S; eyes = (v > 850) & (u < 380); out += delta * (w * np.where(eyes, 1, middle(u, v, 90)))[:, None]
    if f.get("old"):                                                               # cheeks fall in, the corners of the mouth and the skin of the jaw go down, the mouth is thinner
        u, v = uv[:, 0] * S, (1 - uv[:, 1]) * S; side = abs(u - 512); at = lambda x, y, s: np.exp(-((side - x) ** 2 + (v - y) ** 2) / s ** 2) * (v < 700); o = f["old"]
        out[:, 1] += o * (.0050 * at(75, 408, 34) + .0022 * at(0, 432, 26)); out[:, 2] -= o * (.0045 * at(70, 490, 44) + .0018 * at(48, 300, 26)); out[:, 0] -= o * np.sign(p[:, 0]) * .0035 * at(95, 420, 40)
    return out


def cheek(c): return np.median(np.r_[c[395:450, 400:440].reshape(-1, c.shape[-1]), c[395:450, 584:624].reshape(-1, c.shape[-1])], axis=0)[:3]


def look(name, avatar, ear_y):
    """ear_y: how far behind the eyes the front of the hair begins. Returns colour, normal (0..1) and the picture of the hair cards or None"""
    f = FACES[name]; R = np.random.default_rng(3); female = "Female" in avatar; c = photo(avatar, "head_color")[..., :3]; n = photo(avatar, "head_normal")[..., :3]; blur = lambda a, s: gaussian_filter(a, (s, s, 0) if a.ndim == 3 else s)
    if f.get("skin"):                                                              # the other face, in the light and colour of this one
        q, w = f["skin"]; o = photo(q, "head_color")[..., :3]; m = middle(X, Y, 90); hairy = "Sports_Female_02" in q or "Adult_03" in q
        if hairy: m = m * np.clip((Y - 225) / 24, 0, 1) * np.clip((X - 405) / 30, 0, 1)
        g = lambda a: blur(a * m[..., None], 40) / np.maximum(blur(m, 40), 1e-3)[..., None]; o = o * np.clip(g(c) / np.maximum(g(o), .02), .5, 2); no = photo(q, "head_normal")[..., :3]; m = (m * w)[..., None]
        if f.get("soft"): o = o * .5 + blur(o, 1.6) * .5
        c = c * (1 - m) + o * m; n = n * (1 - m) + no * m
    if f.get("ear"): o = photo(f["ear"], "head_color")[..., :3]; m = np.exp(-(((abs(X - 512) - 258) / 62) ** 2 + ((Y - 352) / 92) ** 2) ** 3)[..., None]; c = c * (1 - m) + o * cheek(c) / cheek(o) * m      # an ear without long hair over it
    lum = c @ LUM
    if female:                                                                     # a golden hair band
        gold = gaussian_filter((((c[..., 0] - c[..., 2]) > .22) & (Y < 130) & (abs(X - 512) > 100) | (Y < 118) & (c[..., 0] - c[..., 2] > .28)).astype(np.float32), 3) > .05; far = photo("Adults/Female_Adult_02", "head_color")[..., :3]; c[gold] = far[gold]
    # ---- one colour of skin
    gain = np.array(f["tone"]) / cheek(c); lum = c @ LUM; hair = gaussian_filter(np.clip((.40 - lum) / .16, 0, 1), 1.2); face = (Y > 215) & (Y < 640) & (X > 350) & (X < 674); eyeball = (Y > 840) & (X < 380); inner = (Y > 640) & (X < 200); skin = c * gain; even = np.array(f["tone"]) / (np.array(f["tone"]) @ LUM) * (skin @ LUM)[..., None]; skin = skin * .7 + even * .3; skin[eyeball | inner] = c[eyeball | inner]
    pts = points(avatar); a = pts[(pts[:, 1] > .32)]; at = np.c_[(X[::4, ::4].ravel() + .5) / S, 1 - (Y[::4, ::4].ravel() + .5) / S]; place = LinearNDInterpolator(a[:, :2], a[:, 2:])(at); out = np.isnan(place[:, 0]); place[out] = a[cKDTree(a[:, :2]).query(at[out])[1], 2:]; place = place.reshape(S // 4, S // 4, 3); place = np.asarray([np.asarray(Image.fromarray(place[..., k].astype(np.float32)).resize((S, S), Image.BILINEAR)) for k in range(3)]).transpose(1, 2, 0)
    if f.get("old"):                                                               # wrinkles and spots from an old man's skin, only the fine part of the picture
        q = "Professions/Business_Male_07"; o = photo(q, "head_color")[..., :3]; fine = (o @ LUM) / np.maximum(gaussian_filter(o @ LUM, 14), .05); m = middle(X, Y + 10, 110) * (1 - np.exp(-(((abs(X - 512) - 62) / 40) ** 2 + ((Y - 285) / 20) ** 2) ** 2)) * (1 - np.exp(-(((X - 512) / 52) ** 2 + ((Y - 428) / 22) ** 2) ** 2)); m = m * f["old"]; skin = skin * (1 + (np.clip(fine, .55, 1.35) - 1) * 1.15 * m)[..., None]; no = photo(q, "head_normal")[..., :3]; d = no - blur(no, 18); n = n + d * 1.2 * m[..., None]
        lips = np.exp(-(((X - 512) / 50) ** 2 + ((Y - 430) / 18) ** 2) ** 2)[..., None]; skin = skin * (1 - lips * .7) + (skin @ LUM)[..., None] * np.array(f["tone"]) / (np.array(f["tone"]) @ LUM) * lips * .7
    # ---- hair: black, or grey; combed back. Men and boys shaved the front of the head and plaited the rest
    grey = f.get("grey", 0); black = lambda l: (l * .62)[..., None] * np.array([1.0, .95, .92]) * (1 - grey * .5) + (grey * .50 * np.clip(l / .15, .15, 1.8) ** .5)[..., None] * np.array([1, .98, .95])
    if f.get("shaved"):
        comb = photo("Adults/Male_Adult_09", "head_color")[..., :3]; combn = photo("Adults/Male_Adult_09", "head_normal")[..., :3]; yb, zb = place[..., 1], place[..., 2]; line = ear_y - .010 + .002 * gaussian_filter(R.standard_normal((S, S)).astype(np.float32), 5) * 16; back = np.clip((yb - line) / .004, 0, 1) * (zb > -.075) * (Y < 640)
        ear = np.exp(-(((abs(X - 512) - 262) / 52) ** 2 + ((Y - 352) / 78) ** 2) ** 3); scalp = (Y < 640) & (abs(yb) + abs(zb) > 1e-5); full = photo("Adults/Male_Adult_09", "head_color")[..., :3] @ LUM; covered = np.clip((.42 - full) / .14, 0, 1); covered = gaussian_filter(np.maximum(covered, (zb > .02) * 1.0), 1.5); hairy = back * covered * (1 - ear)
        old_hair = gaussian_filter(np.maximum(hair, gaussian_filter(hair, 6) > .12).astype(np.float32), 3) * ~((Y > 243) & (Y < 640) & (abs(X - 512) < 142)) * (1 - ear) * scalp; bare = np.clip(old_hair * 1.6, 0, 1) * (1 - hairy); bare = np.maximum(bare, np.clip((zb - .062) / .012, 0, 1) * scalp * (1 - hairy))
        good = ((1 - np.clip(bare * 1.5, 0, 1)) * (1 - hairy) * (Y > 150) * (Y < 330) * (abs(X - 512) < 150) * (lum > .3)).astype(np.float32); fore = np.median(skin[225:240, 470:555].reshape(-1, 3), 0); near = gaussian_filter(good, 40)[..., None]; fore = (blur(skin * good[..., None], 40) + fore * .02) / (near + .02)      # the skin of the forehead goes on over the head
        stub = 1 + .05 * gaussian_filter(R.standard_normal((S, S)), .7) + .035 * gaussian_filter(R.standard_normal((S, S)), 14) * 14; up = np.clip((zb - .045) / .03, 0, 1) if not grey else 0 * zb; shaven = fore * np.stack([stub * (1 - .10 * up), stub * (1 - .07 * up), stub * (1 - .04 * up)], -1); b_ = (np.clip(gaussian_filter(np.clip(gaussian_filter(bare, 5) * 2.5, 0, 1), 5), 0, 1) * (1 - hairy) * ~((Y > 262) & (abs(X - 512) < 130)) * (1 - ear)); b_ = np.maximum(gaussian_filter(b_, 2), gaussian_filter(bare, 1.5))[..., None]; skin = skin * (1 - b_) + shaven * b_; n = n * (1 - b_) + np.array([.5, .5, 1]) * b_
        h = hairy[..., None]; skin = skin * (1 - h) + black(comb @ LUM) * h; n = n * (1 - h) + combn * h; brow = hair * ((Y > 243) & (Y < 640) & (abs(X - 512) < 142)) * .75; skin = skin * (1 - brow[..., None]) + black(lum) * brow[..., None]
    else:
        h = (hair * np.where(face, .75 if not f.get("old") else .5, 1) * (((Y < 560) | (X > 470)) & ~inner & ~eyeball))[..., None]; l2 = lum
        if grey: l2 = np.clip(lum * 1.7, 0, .6)
        skin = skin * (1 - h) + black(l2) * h
    e = (X - 268) ** 2 + (Y - 955) ** 2 < 62 ** 2; ring = c[(((X - 268) ** 2 + (Y - 955) ** 2) < 26 ** 2) & (((X - 268) ** 2 + (Y - 955) ** 2) > 13 ** 2)].mean(0)
    if ring[2] > ring[0] * .75: iris = (np.clip((.62 - lum) / .2, 0, 1) * e)[..., None]; skin = skin * (1 - iris) + lum[..., None] * np.array([.62, .36, .20]) * iris      # brown eyes for everybody
    o = photo(avatar, "opacity_color"); cards = None
    if o is not None: l = o[..., :3] @ LUM; bright = np.clip((l - .42) / .1, 0, 1); cards = np.dstack([black(np.clip(l * (1.7 if grey else 1), 0, .6)), o[..., 3] * (1 - bright)]).clip(0, 1)
    n = n * 2 - 1; n /= np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-6); return skin.clip(0, 1), n * .5 + .5, cards


if __name__ == "__main__":                                                         # python face.py OUT.jpg: all pictures of heads side by side
    import sys, bpy
    from person import PEOPLE
    names = sys.argv[2].split(",") if len(sys.argv) > 2 else list(FACES); bpy.ops.wm.read_factory_settings(use_empty=True); im = [np.vstack([look(n, PEOPLE[n]["avatar"], .085)[0][:680], look(n, PEOPLE[n]["avatar"], .085)[1][:680]]) for n in names]; Image.fromarray((np.hstack(im) * 255).astype(np.uint8)).resize((480 * len(im), 640)).save(sys.argv[1], quality=90)
