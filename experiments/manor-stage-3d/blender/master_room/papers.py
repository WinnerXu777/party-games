"""Paints the papers of the old master's room on one sheet, sheets/master_papers.png: the almanac, the torn strip of its margin, the hire slip, the son's note, the labels of the medicine chest and of the packets, two talismans.

    python papers.py --fonts FONTS [--out sheets]

FONTS holds three free fonts (all SIL Open Font License, from github.com/google/fonts, folder ofl): notoserifsc/NotoSerifSC[wght].ttf for print, zhimangxing/ZhiMangXing-Regular.ttf and longcang/LongCang-Regular.ttf for hands.
The brush font of the talismans is the courtyard's, ../opera_stage/fonts. The finished sheet is in the repo, so this is needed only to change it.

PLACE says where each picture lies, in pixels from the upper left corner of the 1024 sheet; at() turns that into what furniture.picture() wants. build.py imports both.

What is written: old papers run in columns from right to left, without punctuation. The words of the four finds are those of docs/manor-horror/antigravity-family-house-finds.md. In the almanac the stems and branches (丙子, 丁丑 ...) and the
twelve day officers (建除满平定执破危成收开闭) follow each other as in a real one, and what each day is good for fits its officer. It names no month and no year
(who can read one will find the eighth month in it, because 建 falls on 酉)."""
import argparse, math, os
import numpy as np

SIZE = 1024
HERBS = ["酸枣仁", "远志", "茯神", "朱砂", "龙骨", "琥珀", "柏子仁", "合欢皮", "夜交藤", "人参", "灵芝", "黄精", "何首乌", "枸杞", "龟板", "天麻"]      # nine for somebody who cannot sleep, seven for somebody who does not want to die
PLACE = dict(almanac=(4, 4, 704, 484), strip=(716, 4, 96, 360), note=(820, 4, 110, 330), receipt=(4, 496, 432, 240), blot=(444, 496, 60, 150), stroke=(512, 496, 60, 150), talisman1=(580, 496, 120, 320), talisman2=(708, 496, 120, 320))
PLACE |= {f"herb{i + 1}": (4 + (i % 8) * 46, 744 + (i // 8) * 74, 42, 70) for i in range(16)} | {f"packet{i + 1}": (4 + i * 54, 896, 50, 100) for i in range(7)}

def at(name):
    x, y, w, h = PLACE[name]; e = 0.75; return ((x + e) / SIZE, 1 - (y + h - e) / SIZE, (x + w - e) / SIZE, 1 - (y + e) / SIZE)

def main():
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
    from scipy.ndimage import gaussian_filter
    ap = argparse.ArgumentParser(); ap.add_argument("--fonts", required=True); here = os.path.dirname(os.path.abspath(__file__)); ap.add_argument("--out", default=os.path.join(here, "sheets")); o = ap.parse_args(); K = 3; rng = np.random.default_rng(1911)
    files = dict(print=os.path.join(o.fonts, "NotoSerifSC[wght].ttf"), hand=os.path.join(o.fonts, "ZhiMangXing-Regular.ttf"), pen=os.path.join(o.fonts, "LongCang-Regular.ttf"), brush=os.path.join(here, "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf")); cache = {}
    def font(kind, px, weight=500):
        if (kind, px, weight) not in cache:
            f = ImageFont.truetype(files[kind], int(px))
            if kind == "print": f.set_variation_by_axes([weight])
            cache[kind, px, weight] = f
        return cache[kind, px, weight]
    def noise(w, h, s): n = gaussian_filter(rng.normal(0, 1, (h, w)), s, mode="wrap"); return n / max(n.std(), 1e-9)

    class Paper:
        """One piece, painted K times as large and made smaller at the end. Ink is laid on as on real paper: a little uneven, soaked in at its edge."""
        def __init__(s, name, base, dirt=0.10, fibre=0.035, edge=0.30):
            x, y, w, h = PLACE[name]; s.at, s.w, s.h = (x, y, w, h), w * K, h * K; W, H = s.w, s.h; c = np.array([int(base[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255; n = 0.75 * noise(W, H, 30 * K / 3) + 0.22 * noise(W, H, 7 * K / 3); f = noise(W, H, (0.7, 5)) + noise(W, H, (4, 0.7))
            Y, X = np.mgrid[0:H, 0:W]; d = np.minimum(np.minimum(X, W - 1 - X), np.minimum(Y, H - 1 - Y)) / K; rim = np.exp(-(d / 9.0) * (1.2 + 0.5 * noise(W, H, 12))); v = 1 + dirt * np.clip(n, -2, 1.2) + fibre * f - edge * np.clip(rim, 0, 1); s.a = np.clip(c[None, None] * v[..., None] ** np.array([1.0, 1.12, 1.35]), 0, 1).astype(np.float32); s.new()
        def new(s): s.ink = Image.new("L", (s.w, s.h), 0); s.d = ImageDraw.Draw(s.ink); return s
        def text(s, kind, px, x, y, t, step=1.0, weight=500, wob=0.0, turn=0.0):
            """A column from (x, y) downwards; x is its middle, y the top of the first sign, in pixels of the sheet."""
            f = font(kind, px * K, weight)
            for i, ch in enumerate(t):
                if ch == " ": y += px * 0.45; continue
                q = Image.new("L", (int(px * K * 1.7),) * 2, 0); ImageDraw.Draw(q).text((q.width / 2, q.height / 2), ch, 255, f, anchor="mm")
                if wob or turn: q = q.rotate(turn + rng.normal(0, 3.5 * wob), Image.BICUBIC); q = q.resize((max(1, int(q.width * (1 + 0.06 * wob * rng.normal()))), max(1, int(q.height * (1 + 0.06 * wob * rng.normal())))), Image.BICUBIC)
                s.ink.paste(255, (int(x * K - q.width / 2 + wob * rng.normal(0, 0.05) * px * K), int((y + px * 0.5) * K - q.height / 2)), q); y += px * step
            return y
        def line(s, pts, w): s.d.line([(x * K, y * K) for x, y in pts], 255, max(1, int(w * K)), "curve")
        def brush(s, pts, w0, w1=None, dry=0.0):
            """A stroke that is pressed on at its start and lifted at its end."""
            p = np.array(pts, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; n = max(8, int(t[-1] * K / 2)); u = np.linspace(0, t[-1], n); x, y = np.interp(u, t, p[:, 0]), np.interp(u, t, p[:, 1]); x, y = gaussian_filter(x, n / 40, mode="nearest"), gaussian_filter(y, n / 40, mode="nearest"); w1 = w0 * 0.3 if w1 is None else w1
            for i in range(n):
                k = i / (n - 1); r = (w0 + (w1 - w0) * k) * (0.8 + 0.25 * math.sin(k * 3.1)) * K / 2
                if dry and rng.random() < dry * k: continue
                s.d.ellipse([x[i] * K - r, y[i] * K - r, x[i] * K + r, y[i] * K + r], fill=255)
        def print_(s, color, strength=0.92, soak=0.5, worn=0.25):
            m = np.asarray(s.ink.filter(ImageFilter.GaussianBlur(soak * K * 0.55)), np.float32) / 255; n = np.clip(1 - worn * np.clip(noise(s.w, s.h, 2.2) - 0.4, 0, 2) - worn * 0.5 * np.clip(noise(s.w, s.h, 9), 0, 2), 0.15, 1); k = (m * strength * n)[..., None]; c = np.array([int(color[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255; s.a = s.a * (1 - k) + s.a * c * k * 0.55 + c * k * 0.45; return s.new()
        def fold(s, x=None, y=None, dark=0.22):
            Y, X = np.mgrid[0:s.h, 0:s.w]; d = (X - x * K if x is not None else Y - y * K) / K; s.a *= (1 - dark * np.exp(-(d / 1.0) ** 2) + dark * 0.4 * np.exp(-((d - 2.2) / 1.3) ** 2))[..., None]
        def stain(s, x, y, r, c=(0.80, 0.70, 0.52), ring=0.5):
            Y, X = np.mgrid[0:s.h, 0:s.w]; d = np.hypot(X / K - x, Y / K - y) + 0.10 * r * noise(s.w, s.h, 14); k = (1 / (1 + np.exp((d - r) / 1.4)) * (1 - ring) + ring * np.exp(-((d - r) / 1.8) ** 2))[..., None]; s.a *= 1 - k * (1 - np.array(c, np.float32))
        def put(s): x, y, w, h = s.at; sheet.paste(Image.fromarray((np.clip(s.a, 0, 1) * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS), (x, y))

    sheet = Image.new("RGB", (SIZE, SIZE), "#8a7a58"); INK, RED, OLD = "#17130f", "#8e1d12", "#5a1a10"

    # ---- the almanac: two pages, five days on each, read from the right
    p = Paper("almanac", "#b9a67c", 0.09); W, H = PLACE["almanac"][2:]; mid = W / 2; GAN, ZHI, JIAN = "甲乙丙丁戊己庚辛壬癸", "子丑寅卯辰巳午未申酉戌亥", "建除满平定执破危成收开闭"
    DAY = ["十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八"]
    GOOD = dict(建="出行 上任", 除="沐浴 扫舍", 满="祭祀 祈福", 平="修墙 涂壁", 定="会友 裁衣", 执="捕捉 种植", 破="破屋 坏垣", 危="安床 祭祀", 成="开市 嫁娶", 收="纳财 收租", 开="求医 入学", 闭="筑堤 补洞"); BAD = dict(建="动土 开仓", 除="出行 嫁娶", 满="服药 求医", 平="开渠 移徙", 定="诉讼 出行", 执="开市 移徙", 破="诸事 不宜", 危="登高 行船", 成="诉讼", 收="安葬 出行", 开="安葬 动土", 闭="开市 求医")
    top, bot = 50, H - 26; pages = [(mid + 26, W - 34), (34, mid - 26)]
    for a, c in pages: p.line([(a, top), (c, top), (c, bot), (a, bot), (a, top)], 2.0); p.line([(a + 4, top + 4), (c - 4, top + 4), (c - 4, bot - 4), (a + 4, bot - 4), (a + 4, top + 4)], 0.7); [p.line([(a + 4 + (c - a - 8) * i / 5, top + 4), (a + 4 + (c - a - 8) * i / 5, bot - 4)], 0.8) for i in range(1, 5)]; p.line([(a + 4, top + 92), (c - 4, top + 92)], 0.7); p.line([(a + 4, top + 156), (c - 4, top + 156)], 0.7); p.line([(a + 4, top + 282), (c - 4, top + 282)], 0.7)
    for t, (a, c) in zip(("逐日宜忌", "趋吉避凶"), pages): f = [q for q in t[::-1]]; [p.text("print", 21, (a + c) / 2 + (i - 1.5) * 40, 16, ch, weight=800) for i, ch in enumerate(f)]
    p.print_(RED, 0.85); xs = []
    for i, d in enumerate(DAY):
        a, c = pages[i // 5]; w = (c - a - 8) / 5; x = c - 4 - (i % 5 + 0.5) * w; xs.append(x); n = 12 + i; g, z = GAN[n % 10], ZHI[n % 12]; j = JIAN[(n + 3) % 12]      # 丙子 is the thirteenth of the sixty
        p.text("print", 31, x, top + 14, d, 1.12, 900); p.text("print", 21, x, top + 102, g + z, 1.12, 700); p.text("print", 19, x, top + 164, "宜", weight=900)
        for k, (words, y0) in enumerate(((GOOD[j], top + 188), (BAD[j], top + 314))): [p.text("print", 17.5, x + (0.5 - q) * 22 * (len(words.split()) > 1), y0, t, 1.12 if len(t) < 4 else 1.05, 600) for q, t in enumerate(words.split())]
        p.text("print", 19, x, top + 290, "忌", weight=900); p.text("print", 18, x, bot - 34, j, weight=700)
    p.print_(INK, 0.9)
    for i, x in enumerate(xs[:6]):                                   # six days crossed out, each hand a little less steady than the one before
        q = 1 + i * 0.35; r = lambda s: rng.normal(0, s * q); p.brush([(x - 24 + r(2), top + 12 + r(3)), (x + r(2), top + 48 + r(2)), (x + 25 + r(2), top + 88 + r(3))], 4.6, 2.2); p.brush([(x + 24 + r(2), top + 13 + r(3)), (x + r(2), top + 50 + r(2)), (x - 24 + r(2), top + 86 + r(4))], 4.4, 1.6)
    p.print_("#7c140c", 0.95, worn=0.12); x = xs[6]; t = np.linspace(0.4, 6.9, 40); p.brush(np.stack([x + (30 + 1.5 * np.sin(3 * t)) * np.cos(t), top + 50 + (44 + 2 * np.cos(2 * t)) * np.sin(t)], 1).tolist(), 3.2, 1.6); p.print_("#7c140c", 0.9, worn=0.1)      # the next day has a ring round it, and after that nothing
    p.fold(x=mid, dark=0.42); [p.fold(x=q, dark=0.05) for q in (mid - 6, mid + 6)]; p.stain(560, 395, 42, (0.80, 0.70, 0.55)); p.stain(150, 60, 26, (0.86, 0.78, 0.62))
    Y, X = np.mgrid[0:p.h, 0:p.w]; Y, X = Y / K, X / K; e = 29 + 3.2 * np.sin(Y / 19) + 2.0 * np.sin(Y / 6.3 + 1) + 1.0 * noise(p.w, p.h, 5); hole = (X < e) & (Y > 62 + 8 * np.sin(X / 7)) & (Y < 420 + 6 * np.sin(X / 5))      # the margin that was torn off: the page below shows
    lip = gaussian_filter(hole.astype(np.float32), 2.2 * K); under = p.a[:, ::-1].mean(-1, keepdims=True) * np.array([0.93, 0.82, 0.60]) * 0.86; p.a = np.where(hole[..., None], under * (1 - 0.55 * np.clip(1.25 - lip, 0, 1))[..., None], p.a); w = np.clip(lip * 2.6, 0, 1) * (~hole); p.a = np.clip(p.a * (1 + 0.28 * w[..., None]), 0, 1); p.put()

    # ---- the strip torn from it (finds: master.almanac_strip)
    p = Paper("strip", "#b9a67c", 0.12); w, h = PLACE["strip"][2:]; p.line([(9, 0), (9, h)], 1.8); p.line([(14, 0), (14, h)], 0.7); p.print_(RED, 0.8)
    p.text("pen", 31, 80, 20, "鼓断", 1.04, wob=0.9); p.text("pen", 31, 50, 44, "门外站着人", 1.05, wob=1.0, turn=-2); p.text("pen", 31, 21, 86, "不敲", 1.10, wob=1.2, turn=3); p.print_(INK, 0.95, 0.7, 0.3); p.stain(60, 250, 30, (0.82, 0.74, 0.60), 0.2); p.stain(28, 90, 24, (0.86, 0.78, 0.64), 0.2)
    k = np.asarray(gaussian_filter(p.a, (1, 7 * K, 0)))[:, :]; m = np.clip((np.mgrid[0:p.h, 0:p.w][0] / K - 215) / 30, 0, 1)[..., None] * 0.35; p.a = p.a * (1 - m) + k * m; p.fold(y=118, dark=0.28); p.fold(y=242, dark=0.28); p.put()

    # ---- the son's note in the spectacle case (finds: master.spectacle_case)
    p = Paper("note", "#a3271b", 0.10, 0.03, 0.25); p.text("brush", 46, 82, 26, "爹", wob=0.2); p.text("brush", 40, 38, 62, "戴上它再看戏", 1.04, wob=0.25); p.print_("#140b08", 0.96, 0.5, 0.12); p.fold(y=165, dark=0.30); p.put()

    # ---- the hire slip (finds: master.actor_receipt): the lower half of a contract, with half a seal and nobody's name
    p = Paper("receipt", "#a8946a", 0.13, 0.055); w, h = PLACE["receipt"][2:]; top_ = 10
    p.d.rectangle([(w * 0.70) * K, -52 * K, (w * 0.70 + 104) * K, 52 * K], outline=255, width=int(6 * K)); f = font("brush", 50 * K); p.d.text(((w * 0.70 + 52) * K, 14 * K), "沈府", 255, f, anchor="mm"); p.print_("#92180e", 0.80, 0.8, 0.7)
    for x, t, y in ((372, "三十两", 58), (286, "不留名", 40), (200, "替一夜", 40)): p.text("brush", 52, x, y, t, 1.05, wob=0.3)
    p.text("brush", 27, 108, 24, "立契人", 1.02, wob=0.2); p.print_(INK, 0.93, 0.5, 0.28); [p.line([(q, 8), (q, h - 10)], 0.8) for q in (72, 146, 242, 330, 414)]; p.print_("#6e3a20", 0.45, 0.4, 0.5); p.stain(240, 214, 50, (0.84, 0.76, 0.62), 0.3); p.fold(x=172, dark=0.25); p.fold(x=300, dark=0.2); base = p.a.copy(); p.put()
    # the empty place under 立契人, twice more: a wet blot, and a stroke that somebody began. (60 x 150 pixels cut from x 80, y 86 of the slip)
    for name in ("blot", "stroke"):
        q = Paper(name, "#a8946a"); q.a = base[86 * K:236 * K, 80 * K:140 * K].copy()
        if name == "blot": q.d.ellipse([20 * K, 22 * K, 38 * K, 42 * K], fill=255); q.d.ellipse([27 * K, 36 * K, 35 * K, 50 * K], fill=255); q.d.ellipse([44 * K, 60 * K, 48 * K, 64 * K], fill=255)
        else: q.d.ellipse([18 * K, 20 * K, 34 * K, 36 * K], fill=255); q.brush([(24, 28), (30, 40), (29, 58), (33, 74), (30, 92), (22, 104)], 8.0, 2.0); q.brush([(24, 28), (40, 24), (47, 27)], 5.5, 2.0)
        n = gaussian_filter(np.asarray(q.ink, np.float32), 2.6 * K) / 255; q.a *= (1 - 0.40 * np.clip(n * 2.2, 0, 1))[..., None]; q.print_("#0b0908", 0.98, 0.9, 0.05); q.put()

    # ---- labels: sixteen drawers, seven packets
    for i, t in enumerate(HERBS): p = Paper(f"herb{i + 1}", "#b5a27a", 0.14, 0.04, 0.35); n = len(t); px = 27 if n == 2 else 21; p.text("brush", px, 21, 35 - n * px * 0.51, t, 1.02, wob=0.25); p.print_(INK, 0.92, 0.35, 0.35); p.line([(3, 3), (39, 3), (39, 67), (3, 67), (3, 3)], 0.9); p.print_(OLD, 0.6, 0.3, 0.5); p.put()
    for i in range(7): p = Paper(f"packet{i + 1}", "#a02c1d", 0.08, 0.03, 0.2); p.text("brush", 22, 33, 8, "安神汤", 0.98, wob=0.15); p.text("brush", 15, 12, 10, "临睡温服", 1.0, wob=0.15); p.text("brush", 17, 32, 78, "一二三四五六七"[i], wob=0.1); p.print_("#120a07", 0.96, 0.3, 0.1); p.put()

    # ---- talismans against whatever comes at night
    for name, words in (("talisman1", "镇宅"), ("talisman2", "平安")):
        p = Paper(name, "#b98f35", 0.11, 0.04, 0.35); w, h = 120, 320; one = name == "talisman1"
        p.text("brush", 46, 60, 14, "敕令", 0.86, wob=0.15); p.brush([(14, 100), (60, 92), (106, 101)], 6, 4); p.brush([(14, 100), (10, 128)], 6, 3); p.brush([(106, 101), (111, 130)], 6, 3)
        if one: [p.brush([(60 + s * q, 112), (60 + s * (q + 12), 128), (60 + s * (q - 2), 142)], 4.5, 3) for s in (-1, 1) for q in (10, 30)]; p.brush([(60, 104), (60, 150)], 6, 5)
        else: t = np.linspace(0, 5 * math.pi, 90); p.brush(np.stack([60 + (34 - t * 1.6) * np.cos(t), 128 + (17 - t * 0.7) * np.sin(t)], 1).tolist(), 4.6, 3)
        p.text("brush", 58, 60, 150, words, 0.88, wob=0.15); t = np.linspace(0, 1, 60); p.brush(np.stack([60 + 40 * np.sin(t * 3 * math.pi) * (1 - 0.35 * t), 258 + 44 * t], 1).tolist(), 6.5, 3.5, 0.15); [p.brush([(60 + s * 44, 150), (60 + s * 50, 205), (60 + s * 42, 262), (60 + s * 47, 304)], 5, 2.5, 0.15) for s in (-1, 1)]
        p.print_("#8a160d", 0.93, 0.6, 0.25); p.stain(80 if one else 30, 270, 26, (0.75, 0.62, 0.42), 0.4); p.put()
    os.makedirs(o.out, exist_ok=True); sheet.save(os.path.join(o.out, "master_papers.png")); print("master_papers.png")

if __name__ == "__main__": main()
