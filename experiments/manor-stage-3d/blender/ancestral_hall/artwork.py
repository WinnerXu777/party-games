"""Painted and carved artwork for the Ancestral Hall, drawn from scratch with numpy and Pillow.

Two kinds of output:
  pictures  PNGs whose alpha channel is the gold mask, the same convention as opera_stage/textures.py
  reliefs   height fields (metres) that props.py turns into real carved geometry, pierced where the height is zero
The family name 沈 (Shěn) is a working choice: it sounds almost like the 深 of 深宅. Change FAMILY to rename every tablet.
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage
from opera_stage import textures as X
from opera_stage.textures import Art, aged, fbm, rgb, rgbf, ss

FAMILY = "沈"
FONT = X.FONT
MOTTO = "慎终追远"                                                  # "honour the dead, remember those long gone" (Analects)
COUPLET = ("祖功宗德流芳远", "子孝孙贤世泽长")                      # traditional hall couplet
GENERATIONS = "世德延昌敬承文景安和"                                 # one character per generation, oldest first
GIVEN = "明清远山谦恒修远仁礼智信忠厚福安康宁云松柏江河林泉石溪舟"
WIVES = "王李陈林周吴郑赵钱孙冯蒋韩杨朱秦许何吕张孔曹严华金魏陶姜戚谢邹苏潘葛范彭"


# ------------------------------------------------------------------ carved reliefs
class Relief:
    """Height field in metres over a w x h panel, centred on the origin; every motif is a domed solid laid over the last."""
    def __init__(self, w, h, step=0.0022):
        self.w, self.h, self.step = w, h, step; self.nx, self.nz = int(round(w / step)) + 1, int(round(h / step)) + 1
        self.H = np.zeros((self.nz, self.nx), np.float32); self.x = np.linspace(-w / 2, w / 2, self.nx); self.z = np.linspace(-h / 2, h / 2, self.nz)

    def window(self, cx, cz, r):
        i0, i1 = np.searchsorted(self.x, (cx - r, cx + r)); j0, j1 = np.searchsorted(self.z, (cz - r, cz + r))
        return (slice(j0, j1), slice(i0, i1)) if i1 > i0 and j1 > j0 else None

    def dome(self, cx, cz, rx, rz, a, base, h, groove=0.0, ribs=5, cup=0.0):
        """Elliptical petal: long axis rx turned by a; groove cuts ribs along it, cup hollows the middle."""
        s = self.window(cx, cz, max(rx, rz) * 1.05)
        if s is None: return
        X_, Z_ = np.meshgrid(self.x[s[1]] - cx, self.z[s[0]] - cz); c, n = math.cos(a), math.sin(a)
        u, v = (X_ * c + Z_ * n) / rx, (-X_ * n + Z_ * c) / rz; d = 1 - u * u - v * v; k = np.sqrt(np.clip(d, 0, 1))
        q = base + h * (k ** 0.8 * (1 - cup * np.clip(d, 0, 1) ** 2) + groove * np.cos(v * ribs * math.pi) * k)
        self.H[s] = np.where(d > 0, np.maximum(self.H[s], q), self.H[s])

    def stem(self, P, r0, r1, base=0.0, k=1.0):
        """Rounded band along a polyline."""
        P = np.asarray(P, float); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; n = max(2, int(L[-1] / (min(r0, r1) * 0.35))); q = np.linspace(0, L[-1], n)
        for x, z, r in zip(np.interp(q, L, P[:, 0]), np.interp(q, L, P[:, 1]), np.linspace(r0, r1, n)): self.dome(x, z, r, r, 0, base, r * k)

    def curl(self, cx, cz, R, a0, turns, r=0.005, base=0.0):
        """Spiral that tightens to a bead."""
        t = np.linspace(0, 1, 44); a = a0 + turns * 2 * math.pi * t; q = R * (1 - 0.86 * t ** 0.85); P = np.stack([cx + q * np.cos(a), cz + q * np.sin(a)], 1)
        self.stem(P, r, r * 0.7, base); self.dome(*P[-1], r * 1.8, r * 1.8, 0, base, r * 2.0)

    def leaf(self, x, z, L, a, base=0.0):
        """Acanthus-like leaf: three lobes with a midrib."""
        for da, s in ((0.55, 0.62), (-0.55, 0.62), (0.0, 1.0)):
            b = a + da; self.dome(x + math.cos(b) * L * s * 0.5, z + math.sin(b) * L * s * 0.5, L * s * 0.55, L * 0.17, b, base, L * 0.10, 0.16, 3)

    def peony(self, x, z, R, base=0.0, seed=0):
        """Open peony: three whorls of ruffled petals round a beaded heart."""
        r = np.random.default_rng(seed)
        for ring, (n, q, s) in enumerate(((9, 0.62, 0.40), (7, 0.40, 0.33), (5, 0.20, 0.25))):
            for k in range(n):
                a = 2 * math.pi * (k + 0.5 * (ring % 2)) / n + r.normal(0, 0.06); self.dome(x + R * q * math.cos(a), z + R * q * math.sin(a), R * s * r.uniform(0.95, 1.1), R * s * 0.86, a, base + R * 0.10 * ring, R * 0.17, 0.12, 4, 0.45)
        self.dome(x, z, R * 0.17, R * 0.17, 0, base + R * 0.30, R * 0.13)
        for k in range(8): self.dome(x + R * 0.12 * math.cos(k * 0.785), z + R * 0.12 * math.sin(k * 0.785), R * 0.05, R * 0.05, 0, base + R * 0.34, R * 0.06)

    def cloud(self, x, z, s, base=0.0, flip=1):
        for cx, cz, q, a, t in ((0, 0.10, 0.42, 0.2 * math.pi, 1.1), (-0.62, -0.16, 0.32, 0.1 * math.pi, 1.05), (0.62, -0.16, 0.32, 0.9 * math.pi, -1.05)): self.curl(x + flip * cx * s, z + cz * s, q * s, a if flip > 0 else math.pi - a, t * flip, s * 0.075, base)
        self.stem([(x + s * (-0.95 + 1.9 * k / 12), z - s * 0.46 + s * 0.03 * math.sin(k)) for k in range(13)], s * 0.06, s * 0.04, base)

    def text(self, s, size, cx=0.0, cz=0.0, h=0.004, base=0.0, dx=0.0, dz=0.0):
        """Raised calligraphy with rounded strokes."""
        im = Image.new("L", (self.nx, self.nz), 0); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, int(size / self.step))
        for k, ch in enumerate(s): d.text(((cx + k * dx + self.w / 2) / self.step, (self.h / 2 - cz - k * dz) / self.step), ch, font=f, fill=255, anchor="mm")
        D = ndimage.distance_transform_edt(np.asarray(im)[::-1] > 127) * self.step; self.H = np.maximum(self.H, np.where(D > 0, base + h * np.sqrt(np.clip(D / (size * 0.045), 0, 1)), 0))

    def ring(self, x, z, R, r, base=0.0): t = np.linspace(0, 2 * math.pi, 80); self.stem(np.stack([x + R * np.cos(t), z + R * np.sin(t)], 1), r, r, base)

    def border(self, r=0.004, inset=0.006, base=0.0): x, z = self.w / 2 - inset, self.h / 2 - inset; self.stem([(-x, -z), (x, -z), (x, z), (-x, z), (-x, -z)], r, r, base)

    def ground(self, h=0.001): self.H = np.maximum(self.H, h); return self

    def scroll(self, n, amp=0.24, R=None, r=0.005, base=0.0, flowers=True, seed=0):
        """Peony scroll (缠枝牡丹): a waving stem, a curl or a flower in every bend, leaves between."""
        t = np.linspace(-0.5, 0.5, 40 * n); self.stem(np.stack([t * self.w, amp * self.h * np.sin((t + 0.5) * n * math.pi)], 1), r, r, base)
        for k in range(n):
            x = (-0.5 + (k + 0.5) / n) * self.w; sg = 1 if k % 2 == 0 else -1; q = R or min(self.w / n * 0.42, self.h * 0.40); z = -sg * amp * self.h * 0.35
            for da in (0.35, 1.05, 1.75, 2.45, 3.1): self.leaf(x + q * 0.72 * math.cos(da), z - sg * q * 0.72 * math.sin(da), q * 0.62, -sg * da, base)
            if flowers and k % 2 == 0: self.peony(x, z, q * 0.86, base + r, seed + k)
            else: self.curl(x, z, q * 0.80, sg * math.pi * 0.95, -sg * 1.5, r * 1.15, base); self.leaf(x, z, q * 0.6, sg * 1.2, base + r * 0.5)
            o = sg * (amp * self.h + (self.h / 2 - amp * self.h) * 0.52); g = (self.h / 2 - amp * self.h) * 0.62        # outer side of the bend: a tendril between two leaves and a bud
            for f in (-1, 1): self.leaf(x + f * q * 0.25, o - sg * g * 0.3, q * 0.62, sg * math.pi / 2 - f * sg * 1.05, base); self.curl(x + f * q * 0.70, o, g * 0.62, math.pi / 2 - f * 1.2, f * 1.2, r * 0.8, base)
            self.dome(x, o, g * 0.42, g * 0.36, 0, base, g * 0.34, 0.18, 3)
        return self


def reliefs():
    """Every carved panel of the hall, by name."""
    R = {}
    a = Relief(3.86, 0.42, 0.003); a.scroll(13, 0.20, r=0.008, seed=3); a.border(0.008, 0.008); R["valance"] = a
    a = Relief(0.30, 2.10, 0.003)                                  # openwork side strips of the shrine: vine climbing a panel
    b = Relief(2.10, 0.30, 0.003); b.scroll(8, 0.22, r=0.0075, seed=9); b.border(0.008, 0.008); a.H = b.H.T.copy(); R["side"] = a
    a = Relief(1.16, 0.34, 0.0026); a.scroll(5, 0.20, r=0.006, seed=21); a.border(0.006, 0.007); R["plinth"] = a.ground()
    a = Relief(0.56, 0.62, 0.0028)                                 # door skirt: vase of peonies in a cloud-cornered frame
    a.peony(0, 0.05, 0.13, 0.0, 5); a.peony(-0.12, -0.08, 0.07, 0.0, 6); a.peony(0.12, -0.08, 0.07, 0.0, 7)
    for s in (-1, 1): a.cloud(s * 0.17, 0.20, 0.065, flip=s); a.cloud(s * 0.17, -0.22, 0.065, flip=s); a.leaf(s * 0.10, 0.04, 0.12, 0.5 if s > 0 else math.pi - 0.5); a.leaf(s * 0.05, -0.16, 0.12, -1.0 if s > 0 else math.pi + 1.0)
    a.border(0.005, 0.012); R["door_skirt"] = a.ground()
    a = Relief(0.56, 0.17, 0.0026); a.scroll(4, 0.18, r=0.0045, flowers=False); a.border(0.004, 0.010); R["door_waist"] = a.ground()
    a = Relief(2.62, 0.17, 0.0028); a.scroll(15, 0.20, r=0.0055, seed=31); a.border(0.006, 0.006); R["altar_apron"] = a
    a = Relief(0.98, 0.15, 0.0026); a.scroll(6, 0.20, r=0.005, flowers=False); a.border(0.005, 0.005); R["table_apron"] = a
    a = Relief(0.70, 0.40, 0.0028)                                 # sparrow brace: filled from the corner outwards, trimmed below
    a.peony(-0.17, 0.06, 0.12, 0.0, 41); a.cloud(0.05, 0.08, 0.075); a.curl(0.20, 0.11, 0.06, 0.0, 1.4, 0.007); a.curl(-0.24, -0.09, 0.07, 1.0, 1.4, 0.007); a.curl(-0.08, -0.06, 0.05, 2.0, 1.3, 0.006)
    for q in np.linspace(0, 1, 9): a.leaf(-0.30 + 0.56 * q, 0.13 - 0.20 * (1 - q) ** 1.5, 0.10, -0.9 + 0.5 * q)
    a.stem([(-0.342, 0.192), (0.342, 0.192)], 0.008, 0.008); a.stem([(-0.342, 0.192), (-0.342, -0.18)], 0.008, 0.008); a.stem([(-0.342, -0.18), (-0.26, -0.17), (-0.16, -0.10), (0.02, -0.02), (0.20, 0.06), (0.342, 0.15), (0.342, 0.192)], 0.009, 0.007); R["brace"] = a
    a = Relief(0.62, 0.26, 0.0028)                                 # hump block between the beams
    a.cloud(0, 0.02, 0.13); a.cloud(-0.20, -0.04, 0.085, flip=-1); a.cloud(0.20, -0.04, 0.085); R["hump"] = a
    a = Relief(0.66, 0.60, 0.0028); a.ring(0, 0, 0.23, 0.009); a.ring(0, 0, 0.205, 0.004); a.text("寿", 0.30, h=0.012); [a.cloud(sx * 0.25, sz * 0.22, 0.055, flip=sx) for sx in (-1, 1) for sz in (-1, 1)]; R["coffin_head"] = a.ground()
    a = Relief(0.40, 0.16, 0.0014)                                 # crest of the founder's tablet: sun disc between clouds
    a.dome(0, 0.012, 0.036, 0.036, 0, 0.0, 0.016); a.ring(0, 0.012, 0.046, 0.004); [a.cloud(s * 0.085, -0.004, 0.050, flip=s) for s in (-1, 1)]; [a.cloud(s * 0.155, -0.032, 0.034, flip=s) for s in (-1, 1)]; [a.leaf(0.0, 0.05, 0.032, math.pi / 2 + q) for q in (-0.7, 0, 0.7)]; R["crest"] = a
    a = Relief(0.112, 0.050, 0.0010); a.cloud(0, 0.0, 0.034); [a.curl(s * 0.040, -0.008, 0.012, 0 if s > 0 else math.pi, 1.2 * s, 0.0022) for s in (-1, 1)]; R["tablet_crest"] = a
    return R


# ------------------------------------------------------------------ pictures
def tablet_names(n, seed=4):
    """Fictional ancestors: men by generation name, wives by their own family name."""
    r = np.random.default_rng(seed); out = []
    for k in range(n):
        if k % 3 == 2: out.append(f"先妣{FAMILY}门{WIVES[int(r.integers(len(WIVES)))]}氏之神位")
        else: out.append(f"先考{FAMILY}公讳{GENERATIONS[min(k // 7, 9)]}{GIVEN[int(r.integers(len(GIVEN)))]}之神位")
    return out

def tablet_atlas(n=64, cols=16, cw=176, ch=700):
    """One cell per tablet: gilt characters on lacquer, rubbed and sooty. The last cell is blank."""
    rows = math.ceil(n / cols); a = Art(cols * cw, rows * ch, "#2a0b08"); r = np.random.default_rng(8); base = ("#3c0f0a", "#1a100c", "#46130b", "#23130d", "#0f1a16")
    for k, s in enumerate(tablet_names(n)):
        x, y = (k % cols) * cw, (k // cols) * ch; a.rect(x, y, x + cw, y + ch, base[int(r.integers(5))])
        for q, w in ((9, 5), (20, 2)): a.d.rectangle([x + q, y + q, x + cw - q, y + ch - q], outline=rgb(a.GOLD), width=w); a.g.rectangle([x + q, y + q, x + cw - q, y + ch - q], outline=255, width=w)
        if k == n - 1: continue
        step = (ch - 70) / len(s)
        for i, c in enumerate(s): a.text(x + cw / 2 + r.normal(0, 1.0), y + 38 + step * (i + 0.5), c, step * 1.06)
    g = np.asarray(a.gm, np.float32) / 255; wear = ss(fbm(a.h, a.w, 1.9, 12), 0.62, 0.86); a.gm = Image.fromarray((g * (1 - 0.85 * wear) * 255).astype(np.uint8))
    im = np.asarray(a.im, np.float32); im = im * (1 - (g * wear * 0.7)[..., None]) + np.array(rgb("#3a2010")) * (g * wear * 0.7)[..., None]; a.im = Image.fromarray(im.astype(np.uint8))
    return a.save("tablets.png", 1, lambda q: aged(q, 0.45, 14, "#4a3c2a"))

def founder():
    a = Art(420, 1500, "#170d0a"); s = f"{FAMILY}氏历代先祖之神位"; a.d.rectangle([16, 16, 404, 1484], outline=rgb(a.GOLD), width=9); a.g.rectangle([16, 16, 404, 1484], outline=255, width=9)
    for k, c in enumerate(s): a.text(210, 110 + 142 * k, c, 150)
    return a.save("founder.png", 1, lambda q: aged(q, 0.35, 15))

def plaque(s, name, w=2600, h=820, right_to_left=True):
    """Horizontal name board. Old boards read from right to left."""
    a = Art(w, h, "#130f0d"); s = s[::-1] if right_to_left else s
    for k, c in enumerate(s): a.text(w * (0.5 + (k - (len(s) - 1) / 2) * 0.225), h * 0.5, c, h * 0.66)
    g = np.asarray(a.gm, np.float32) / 255; wear = ss(fbm(h, w, 2.0, 22), 0.60, 0.85); a.gm = Image.fromarray((g * (1 - 0.7 * wear) * 255).astype(np.uint8)); return a.save(name, 1, lambda q: aged(q, 0.5, 23, "#54483a"))

def couplet(s, name, w=330):
    h = int(w * (1.10 * len(s) + 0.9)); a = Art(w, h, "#15100d")
    a.d.rectangle([12, 12, w - 13, h - 13], outline=rgb(a.GOLD), width=6); a.g.rectangle([12, 12, w - 13, h - 13], outline=255, width=6)
    for k, c in enumerate(s): a.text(w / 2, w * (1.0 + 1.10 * k), c, w * 0.84)
    return a.save(name, 1, lambda q: aged(q, 0.5, 27, "#54483a"))

def mourning_lantern(w=2048, h=1024):
    """White paper gores with 奠 (offered to the dead) brushed on two sides. Alpha marks ink, not gold."""
    a = Art(w, h, "#e9e2d0")
    for x in (0.25, 0.75): a.ring(w * x, h * 0.5, h * 0.30, 12, "#1b1a1c"); a.text(w * x, h * 0.5, "奠", h * 0.46, "#1b1a1c")
    m = a.gm
    def stain(im):
        q = np.asarray(im.convert("RGB"), np.float32) / 255; b = fbm(h, w, 2.6, 31)[..., None]; f = fbm(h, w, 1.5, 32, 0.4, 2.2)[..., None]; run = ss(fbm(h, w, 2.2, 33, 0.4, 6.0), 0.62, 0.9)[..., None]
        q = q * (0.80 + 0.22 * f) * (1 - 0.25 * (1 - b)); q = q * (1 - 0.45 * run) + 0.45 * run * rgbf("#8a6f48"); return Image.fromarray((np.clip(q, 0, 1) * 255).astype(np.uint8))
    a.gm = m; return a.save("mourning_lantern.png", 1, stain)

def smooth(pts, n=16):
    """Closed Catmull-Rom outline."""
    P = np.asarray(pts, float); m = len(P); t = np.linspace(0, 1, n, endpoint=False)[:, None]; out = []
    for i in range(m):
        p0, p1, p2, p3 = P[i - 1], P[i], P[(i + 1) % m], P[(i + 2) % m]; out.append(0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t ** 2 + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    return [tuple(q) for q in np.vstack(out)]

def portrait(name, robe, trim, lady=False, ruined=None, seed=0, w=1100, h=1800):
    """Seated ancestor portrait on silk: frontal, symmetrical, formal robes. ruined: 'scratched' or 'stained' takes the face away."""
    a = Art(w, h, "#a98a5c"); m = w / 2; r = np.random.default_rng(seed); K = "#241a14"
    P = lambda pts, c, gold=False, ln=4: (a.poly(smooth(pts), c, gold), a.line(smooth(pts) + smooth(pts)[:1], ln, K, False))
    mir = lambda pts: [(m + x * sg, y) for sg, seq in ((1, pts), (-1, pts[::-1])) for x, y in seq]
    a.rect(0, h * 0.86, w, h, "#7a4a30"); [a.line([(0, h * 0.86 + k * 46), (w, h * 0.86 + k * 46)], 5, "#c39a4e", False) for k in range(6)]; [cloud_(a, x, h * 0.93, 34) for x in range(80, w, 156)]      # carpet
    P(mir([(0, 560), (250, 566), (300, 620), (300, 900), (290, 1290), (0, 1290)]), "#5e3420"); a.line([(m - 330, 640), (m - 300, 610), (m + 300, 610), (m + 330, 640)], 26, "#3b1f12", False)             # chair back
    P(mir([(0, 610), (120, 640), (225, 730), (330, 960), (420, 1180), (350, 1260), (330, 1500), (345, 1600), (0, 1612)]), robe)                                                                 # robe with wide sleeves
    for sg in (-1, 1): a.line([(m + sg * 190, 760), (m + sg * 236, 960), (m + sg * 170, 1130), (m + sg * 40, 1190)], 7, K, False); P([(m + sg * 60, 1105), (m + sg * 250, 1060), (m + sg * 415, 1185), (m + sg * 330, 1290), (m + sg * 120, 1255)], trim); a.line([(m + sg * 90, 1400), (m + sg * 120, 1590)], 5, K, False)
    a.rect(m - 330, 1540, m + 330, 1592, trim); [cloud_(a, m + x, 1560, 20) for x in range(-290, 300, 82)]; P(mir([(0, 1112), (95, 1116), (110, 1176), (60, 1216), (0, 1220)]), "#d9c7a6")            # joined sleeves
    a.rect(m - 118, 830, m + 118, 1066, "#1c2f52"); a.d.rectangle([m - 118, 830, m + 118, 1066], outline=rgb(a.GOLD), width=8); X.flower(a, m, 948, 84, ("#a23424", "#2a6a58", "#c9a24a"), (12, 9, 6), lw=3)  # rank badge
    for sx in (-1, 1): cloud_(a, m + sx * 74, 862, 18); cloud_(a, m + sx * 74, 1032, 18)
    P([(m - 74, 596), (m + 74, 596), (m + 26, 742), (m, 772), (m - 26, 742)], "#e3d6b8"); P(mir([(0, 1600), (60, 1604), (112, 1650), (50, 1690), (0, 1680)]), "#17141a")                               # collar, shoes
    P(mir([(0, 326), (92, 338), (128, 420), (118, 520), (70, 594), (0, 616)]), "#d8bd95")                                                                                                   # head
    if ruined != "scratched":
        for sg in (-1, 1): a.line([(m + sg * 26, 430), (m + sg * 54, 420), (m + sg * 84, 432)], 6, K, False); a.line([(m + sg * 28, 458), (m + sg * 52, 450), (m + sg * 78, 460)], 5, K, False); a.disc(m + sg * 53, 459, 7, K); a.line([(m + sg * 12, 512), (m + sg * 20, 516)], 4, K, False)
        a.line([(m - 4, 450), (m - 10, 500), (m, 520), (m + 10, 516)], 4, "#7a5636", False); a.line([(m - 30, 552), (m, 556), (m + 30, 552)], 7, "#8a3a2a", False)
        if not lady: [a.line([(m + q * 9, 566), (m + q * 14, 660 + 20 * (3 - abs(q)))], 5, "#7e7466", False) for q in range(-3, 4)]; [a.line([(m + sg * 14, 536), (m + sg * 58, 560), (m + sg * 70, 610)], 5, "#7e7466", False) for sg in (-1, 1)]
    if lady: P(mir([(0, 236), (110, 262), (168, 350), (138, 400), (96, 352), (0, 340)]), "#1a1416"); [a.disc(m + x, 268 + abs(x) * 0.42, 17, a.GOLD, True) for x in range(-120, 121, 40)]; [a.line([(m + sg * 150, 372), (m + sg * 156, 520)], 6) for sg in (-1, 1)]
    else: P(mir([(0, 222), (92, 236), (112, 300), (124, 352), (0, 340)]), "#1a1416"); [P([(m + sg * 118, 316), (m + sg * 300, 300), (m + sg * 330, 324), (m + sg * 300, 344), (m + sg * 118, 344)], "#1a1416") for sg in (-1, 1)]; a.disc(m, 268, 18, "#a33a2a")
    im = np.asarray(a.im, np.float32) / 255; b = fbm(h, w, 2.8, seed + 40); f = fbm(h, w, 1.3, seed + 41); weave = 0.97 + 0.03 * np.sin(np.arange(h) * 1.9)[:, None] * np.sin(np.arange(w) * 1.9)[None]; run = ss(fbm(h, w, 2.3, seed + 42, 0.35, 7.0), 0.58, 0.88)
    im = im * ((0.66 + 0.34 * b) * (0.88 + 0.2 * f) * weave)[..., None]; im = im * (1 - 0.5 * run[..., None]) + 0.5 * run[..., None] * rgbf("#4a3520"); Y, X_ = np.mgrid[0:h, 0:w].astype(np.float32)
    if ruined == "stained":                                        # damp has eaten the face
        d = np.hypot((X_ - m) / 190, (Y - 470) / 215) + 0.55 * (fbm(h, w, 2.0, seed + 43) - 0.5); k = ss(d, 1.05, 0.50)[..., None]; im = im * (1 - k) + k * rgbf("#1c130c") * (0.6 + 0.8 * f[..., None])
    if ruined == "scratched":
        q = Image.new("L", (w, h), 0); d = ImageDraw.Draw(q)
        for _ in range(70): x, y = m + r.normal(0, 52), 470 + r.normal(0, 70); t = r.normal(1.15, 0.22); L = r.uniform(60, 190); d.line([(x - L * math.cos(t), y - L * math.sin(t)), (x + L * math.cos(t), y + L * math.sin(t))], fill=int(r.uniform(120, 255)), width=int(r.integers(2, 7)))
        k = (np.asarray(q.filter(ImageFilter.GaussianBlur(0.8)), np.float32) / 255)[..., None]; im = im * (1 - k) + k * rgbf("#d9c49a") * (0.75 + 0.4 * f[..., None])
    a.im = Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)); a.gm = Image.fromarray((np.asarray(a.gm, np.float32) * 0.5).astype(np.uint8)); return a.save(name)

def cloud_(a, x, y, s): X.cloud(a, x, y, s, "#d9b468", False)

def ledger(w=1500, h=1000):
    """Two pages of the family register: columns of names joined by red descent lines, one name struck out."""
    a = Art(w, h, "#d8c49a"); r = np.random.default_rng(3); K = "#241c18"; rows = (170, 400, 630, 850); a.line([(w / 2, 0), (w / 2, h)], 6, "#8a744c", False)
    for pg in (0, 1):
        x0 = pg * w / 2 + 40; x1 = x0 + w / 2 - 80; a.d.rectangle([x0, 60, x1, h - 60], outline=rgb(K), width=5); [a.line([(x0, y - 90), (x1, y - 90)], 2, "#6a5138", False) for y in rows[1:]]
        for g, y in enumerate(rows):
            n = (1, 3, 5, 6)[g]; xs = [x0 + (x1 - x0) * (k + 0.5) / n for k in range(n)]
            for k, x in enumerate(xs):
                if g: a.line([(x, y - 78), (x, y - 62)], 4, "#a3301f", False)
                if (pg, g, k) == (0, 3, 2): a.rect(x - 26, y - 56, x + 26, y + 74, "#15100e"); continue
                [a.text(x, y - 30 + 50 * q, c, 50, K, False) for q, c in enumerate(FAMILY + GENERATIONS[g + pg * 4] + GIVEN[int(r.integers(len(GIVEN)))])]
            if g: a.line([(xs[0], y - 78), (xs[-1], y - 78)], 4, "#a3301f", False)
    a.gm = Image.new("L", (w, h), 0); return a.save("ledger.png", 1, lambda q: aged(q, 0.5, 51, "#6a5030"))

def paper_face(name, girl, n=1024):
    """Face of a paper attendant, wrapped round the head (u = 0.5 is the nose). By custom the eyes are left without pupils."""
    a = Art(n * 2, n, "#e8dfcf"); m = n; K = "#1d1719"; a.rect(0, 0, 2 * n, int(n * 0.36), K); a.rect(0, 0, int(n * 0.44), n, K); a.rect(int(n * 1.56), 0, 2 * n, n, K)
    a.poly(smooth([(m - 430, 300), (m, 250), (m + 430, 300), (m + 460, 560), (m + 330, 900), (m, 1010), (m - 330, 900), (m - 460, 560)]), "#e8dfcf")
    im = np.asarray(a.im, np.float32) / 255; Y, X_ = np.mgrid[0:n, 0:2 * n].astype(np.float32)
    for sg in (-1, 1): k = ss(np.hypot((X_ - m - sg * 215) / 105, (Y - 655) / 88), 1.0, 0.62)[..., None] * 0.88; im = im * (1 - k) + k * rgbf("#c5382c")
    a.im = Image.fromarray((im * 255).astype(np.uint8)); a.d = ImageDraw.Draw(a.im)
    t = np.linspace(0, 1, 24)
    for sg in (-1, 1):                                             # long narrow eyes, whites only
        x = m + sg * (78 + 176 * t); up = 545 - 40 * np.sin(t * math.pi) ** 0.8 - 16 * t; lo = 545 + 15 * np.sin(t * math.pi) - 16 * t; a.poly(list(zip(x, up)) + list(zip(x[::-1], lo[::-1])), "#f6f1e6"); a.line(list(zip(x, up)), 11, K, False); a.line(list(zip(x, lo)), 3, "#5a4438", False); a.line([(x[-1], up[-1]), (x[-1] + sg * 22, up[-1] - 14)], 7, K, False)
        a.line(list(zip(m + sg * (84 + 170 * t), 452 - 34 * np.sin(t * math.pi * 0.8))), 12, K, False)
    a.line([(m - 8, 590), (m - 26, 672), (m, 690), (m + 26, 676)], 5, "#a8785c", False); a.poly(smooth([(m - 62, 768), (m - 24, 750), (m, 760), (m + 24, 750), (m + 62, 768), (m, 806)]), "#a81e18"); a.line([(m - 70, 768), (m, 776), (m + 70, 768)], 4, "#4a0c08", False)
    if girl: a.disc(m, 372, 17, "#a81e18")
    a.gm = Image.new("L", (2 * n, n), 0); return a.save(name, 1, lambda q: aged(q, 0.28, 61, "#8a7a60"))

def spirit_money(n=512):
    """Joss paper: rough straw sheet with a rubbed foil square and a red stamp."""
    a = Art(n, n, "#c79f58"); a.rect(120, 120, n - 120, n - 120, "#d9b65a", True); a.text(n / 2, n / 2, "福", 230, "#a8321e", False); g = np.asarray(a.gm, np.float32); a.gm = Image.fromarray((g * (fbm(n, n, 1.6, 71) > 0.35)).astype(np.uint8))
    return a.save("spirit_money.png", 1, lambda q: aged(q, 0.4, 72, "#7a5a30"))


def paint_all(folder):
    """Draw everything once; later runs reuse the files."""
    X.OUT = folder; os.makedirs(folder, exist_ok=True); J = {
        "tablets": ("tablets.png", tablet_atlas), "founder": ("founder.png", founder), "motto": ("motto.png", lambda: plaque(MOTTO, "motto.png")), "name_board": ("name_board.png", lambda: plaque(FAMILY + "氏宗祠", "name_board.png")),
        "couplet_r": ("hall_couplet_r.png", lambda: couplet(COUPLET[0], "hall_couplet_r.png")), "couplet_l": ("hall_couplet_l.png", lambda: couplet(COUPLET[1], "hall_couplet_l.png")), "lantern": ("mourning_lantern.png", mourning_lantern),
        "portrait_a": ("portrait_a.png", lambda: portrait("portrait_a.png", "#26365a", "#8a2f22", False, None, 1)), "portrait_b": ("portrait_b.png", lambda: portrait("portrait_b.png", "#7a231a", "#23406a", True, "stained", 2)), "portrait_c": ("portrait_c.png", lambda: portrait("portrait_c.png", "#2c4a3e", "#7a2a1c", False, "scratched", 3)),
        "ledger": ("ledger.png", ledger), "face_boy": ("face_boy.png", lambda: paper_face("face_boy.png", False)), "face_girl": ("face_girl.png", lambda: paper_face("face_girl.png", True)), "money": ("spirit_money.png", spirit_money), "porcelain": ("porcelain.png", X.porcelain)}
    return {k: os.path.join(folder, f) if os.path.exists(os.path.join(folder, f)) else make() for k, (f, make) in J.items()}
