"""The six portraits: Antigravity's paintings, cut close, cleaned for lantern light and named, with the measures of the eyes, which are not paint but parts that can look around (hall.py, `gaze`).

The paintings are docs/manor-horror/pictures/family-house-art/living_portrait_*.png, made for this room on branch ag/round-eleven-family-house-art. They are dark, as old silk is; by lantern nobody would see more than a face, so the shadows are lifted. All positions below are pixels of the paintings.
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__)); FONT = os.path.join(HERE, "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf")
ART = os.environ.get("PORTRAITS") or os.path.join(HERE, "..", "..", "..", "..", "docs", "manor-horror", "pictures", "family-house-art")
SIZE = (512, 720)                                                   # of a portrait on the sheet

def fbm(h, w, beta, seed, lo=0.0, stretch=1.0):
    r = np.random.default_rng(seed); fy = np.fft.fftfreq(h)[:, None] * max(h, w); fx = np.fft.rfftfreq(w)[None] * max(h, w) * stretch; f = np.hypot(fy, fx); f[0, 0] = 1.0
    s = np.fft.rfft2(r.standard_normal((h, w)).astype(np.float32)) * f ** (-beta / 2); s[f < lo] = 0; s[0, 0] = 0; a = np.fft.irfft2(s, (h, w)).astype(np.float32); return a / a.std()

def step(a, x0, x1): t = np.clip((a - x0) / (x1 - x0), 0, 1); return t * t * (3 - 2 * t)
def rgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def blend(c, h, a): return c + ((rgb(h) if isinstance(h, str) else h) - c) * a[..., None]

# cut: middle, top and width of the piece that hangs in the room. Each eye: the upper lid from left to right, the lower lid from left to right, then the iris (x, y, radius)
SITTERS = {
    1: dict(art="1", label="祖考", cut=(342.5, 71, 335), eyes=(
        ([(313, 199.8), (317, 197.8), (320, 196.2), (324, 195.7), (327, 196.9), (330, 199.3), (331.5, 200.8)], [(313, 199.8), (317, 201.6), (322, 202.7), (327, 202.4), (331.5, 200.8)], (322.8, 198.8, 3.9)),
        ([(353.5, 200.8), (355.5, 198.8), (358, 196.9), (361.5, 195.6), (366, 195.9), (369, 197.8), (373, 199.8), (375, 200.7)], [(353.5, 200.8), (358, 202.3), (363, 202.8), (369, 202.2), (375, 200.7)], (362.7, 198.8, 3.9)))),
    2: dict(art="2", label="祖妣", cut=(341, 100, 410), eyes=(
        ([(301, 245), (305, 242.3), (309, 239.9), (314, 239.4), (318, 240.4), (321.5, 243.3), (325.5, 246.7)], [(301, 245), (306, 246.9), (312, 248), (318, 248), (325.5, 246.7)], (312.7, 242.9, 4.8)),
        ([(356, 246.8), (359, 244), (363, 240.6), (367, 239.5), (372, 240.4), (377, 243.4), (381, 246)], [(356, 246.8), (362, 248.1), (369, 248.2), (375, 247.4), (381, 246)], (368.5, 242.9, 4.8)))),
    3: dict(art="3", label="", cut=(341, 74, 345), eyes=(
        ([(307, 211), (311, 209.4), (315, 207), (319, 206.5), (323, 207.9), (326, 210.8), (328.3, 213.3)], [(307, 211), (312, 213.4), (318, 214.5), (324, 214.5), (328.3, 213.3)], (317.9, 210, 4.1)),
        ([(353, 213.5), (355.5, 210.8), (359, 207.5), (363, 206.5), (367.5, 207.1), (371, 209.4), (376, 211.5)], [(353, 213.5), (358, 214.6), (364, 214.6), (370, 213.5), (376, 211.5)], (363.2, 210, 4.1)))),
    4: dict(art="4", label="曾祖妣", cut=(341, 97, 325), eyes=(
        ([(311.5, 217.3), (315, 215.8), (318, 213.9), (322, 213), (326, 213.9), (328.5, 216.3), (330, 218.6)], [(311.5, 217.3), (316, 219), (321, 220), (326, 219.9), (330, 218.6)], (321.6, 216.1, 3.7)),
        ([(353, 218.5), (355, 216), (358, 213.9), (361.5, 213), (365.5, 213.7), (369, 215.8), (372.5, 217.2)], [(353, 218.5), (357, 219.9), (362, 220), (367, 219), (372.5, 217.2)], (361.6, 216.1, 3.7)))),
    5: dict(art="5", label="始祖", cut=(341, 90, 335), eyes=(
        ([(311, 223.6), (315, 221.8), (318, 220), (322, 219.1), (325.5, 220), (328, 222.2), (330.5, 224.6)], [(311, 223.6), (316, 225.6), (321.5, 226.4), (326, 226.2), (330.5, 224.6)], (321.4, 222.3, 3.8)),
        ([(351.5, 224.6), (354, 222), (357, 219.7), (360.5, 219), (364.5, 219.7), (368, 221.8), (372.5, 224)], [(351.5, 224.6), (356, 226.2), (361, 226.4), (367, 225.7), (372.5, 224)], (360.9, 222.3, 3.8)))),
    6: dict(art="6", label="二世祖", cut=(341, 107, 325), eyes=(
        ([(311.5, 230), (315, 228.6), (318, 227.1), (322, 226.5), (326, 227.5), (328.5, 229.7), (330.5, 231.8)], [(311.5, 230), (316, 232.2), (321, 233.3), (326, 233.1), (330.5, 231.8)], (321.6, 229.5, 3.7)),
        ([(353, 231.8), (355, 229.4), (358, 227.2), (361.5, 226.5), (365.5, 227.1), (369, 229), (372.5, 230.3)], [(353, 231.8), (357, 233.1), (362, 233.3), (367, 232.3), (372.5, 230.3)], (361.6, 229.5, 3.7)))),
    "turned": dict(art="3_turned", label="", cut=(341, 74, 345), eyes=(
        ([(322, 213), (327, 211.2), (331.5, 209), (336, 208.4), (339.5, 209), (342.5, 211.8), (344.5, 214.4)], [(322, 213), (328, 215.1), (335, 216.3), (340, 216), (344.5, 214.4)], (334.6, 211.9, 4.1)),
        ([(369, 213.3), (372, 210.8), (376, 207.6), (379, 206.8), (383, 207.4), (386, 209.3), (388, 211)], [(369, 213.3), (374, 214.8), (380, 214.7), (385, 213.3), (388, 211)], (378.8, 210.7, 3.8))))}

HEAD = (262, 89, 149, 266)                                          # left, top, width, height of what changes when the third one turns its head

def on_sheet(k, p):
    """A point of the painting in pixels of the cut portrait."""
    m, top, w = SITTERS[k]["cut"]; q = SIZE[0] / w; return (p[0] - m) * q + SIZE[0] / 2, (p[1] - top) * q

def paint(k):
    """The portrait as it hangs in the room, 512 x 720. The strip with the name is glued on; on the third nothing is written."""
    s = SITTERS[k]; m, top, wide = s["cut"]; w, h = SIZE; q = wide / w; im = Image.open(os.path.join(ART, f"living_portrait_{s['art']}.png")).convert("RGB").transform(SIZE, Image.AFFINE, (q, 0, m - wide / 2, 0, q, top), Image.BICUBIC)
    c = np.asarray(im, np.float32) / 255; soft = np.asarray(im.filter(ImageFilter.GaussianBlur(1.6)), np.float32) / 255; c = np.clip(c + 0.55 * (c - soft), 0, 1); c = 255 * c ** 0.66; seed = 40 + (3 if k == "turned" else k); fine, mid = fbm(h, w, 1.0, seed, 60), fbm(h, w, 2.0, seed + 9, 8)
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32); c *= (1 + 0.030 * fine + 0.020 * np.sin(X * 2.2) * np.sin(Y * 2.2))[..., None]
    x0, y0, x1, y1 = 448, 26, 486, 196; e = np.minimum(np.minimum(X - x0, x1 - X), np.minimum(Y - y0, y1 - Y)) + 0.8 * fine; strip = step(e, -0.6, 0.8); c = blend(c, "#241a10", 0.5 * step(e, -6, 0) * (1 - strip)); c = blend(c, rgb("#a98c5a") * (1 + 0.06 * mid + 0.04 * fine)[..., None], strip); n = len(s["label"])
    if n: ink = Image.new("L", SIZE); d = ImageDraw.Draw(ink); f = ImageFont.truetype(FONT, 36); [d.text(((x0 + x1) / 2, y0 + (y1 - y0) * (i + 0.5) / n), t, font=f, fill=235, anchor="mm") for i, t in enumerate(s["label"])]; c = blend(c, "#1c1410", np.asarray(ink, np.float32) / 255 * (0.95 - 0.25 * step(mid, 0.6, 1.6)))
    return np.clip(c, 0, 255), np.zeros((h, w), np.float32)

def iris(n=78):
    """A dark brown iris with its ring, fibres and pupil. The disc fills the square."""
    Y, X = np.mgrid[0:n, 0:n].astype(np.float32); x, y = (X + 0.5) / n * 2 - 1, (Y + 0.5) / n * 2 - 1; r, a = np.hypot(x, y), np.arctan2(y, x); t = np.random.default_rng(3); rays = sum(np.sin(a * k + t.uniform(0, 6)) * t.uniform(0.3, 1) for k in (17, 23, 31, 44)) / 2.4
    c = np.zeros((n, n, 3), np.float32) + rgb("#23170e"); c = blend(c, "#5d4327", step(r, 0.95, 0.45) * (0.35 + 0.25 * rays) * step(y, -0.5, 0.6)); c = blend(c, "#0a0705", step(r, 0.74, 0.95)); c = blend(c, "#060404", step(r, 0.50, 0.42)); c = blend(c, "#0c0706", 0.55 * step(y, -0.1, -0.9))
    return np.clip(blend(c, "#efe6d2", 0.7 * step(np.hypot(x + 0.28, y + 0.32), 0.14, 0.06)), 0, 255), np.zeros((n, n), np.float32)

def white(w=120, h=78):
    """The white of an eye: old ivory, darker under the upper lid and red in the corners."""
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32); x, y = (X + 0.5) / w * 2 - 1, (Y + 0.5) / h; a = fbm(h, w, 2.0, 12, 3); c = np.zeros((h, w, 3), np.float32) + rgb("#d9ccb2"); c = blend(c, "#a8553c", 0.30 * step(np.abs(x) + 0.03 * a, 0.50, 1.0)); vein = step(np.abs(fbm(h, w, 2.2, 5, 5)), 0.10, 0.0) * step(np.abs(x), 0.2, 0.7); c = blend(c, "#b0402c", 0.30 * vein)
    return np.clip(blend(c, "#3a2616", 0.55 * step(y + 0.01 * a, 0.42, 0.16)), 0, 255), np.zeros((h, w), np.float32)
