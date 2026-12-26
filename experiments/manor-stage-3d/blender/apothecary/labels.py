"""The room's one sheet: the hundred labels of the drawers, brushed on old paper.

    python labels.py sheets          # 3 s

Every name is a real drug of the old pharmacies and nothing more. Names that could be read as a message are left out on purpose: 当归 (should go home), 独活 (alone alive), 王不留行 (the king does not stay), 没药 (no medicine), 续断, 骨碎补, 桑寄生, 益母草, 使君子, 合欢.
"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); FONT = os.path.join(HERE, "..", "opera_stage", "fonts", "MaShanZheng-Regular.ttf")
N, COLS, ROWS = 1024, 12, 9; CW, CH = 85, 113
HERBS = """黄连 苦参 甘草 陈皮 白术 茯苓 川芎 白芍 熟地 生地 黄芪 党参 丹参 玄参 沙参 麦冬 天冬 半夏 厚朴 枳壳 枳实 木香 香附 砂仁 豆蔻 丁香 肉桂 干姜 细辛 麻黄 桂枝 荆芥 薄荷 桑叶 菊花 金银花 连翘 板蓝根 黄芩 黄柏 栀子 龙胆 知母 石膏 大黄 芒硝 火麻仁 泽泻 猪苓 车前子
滑石 木通 茵陈 金钱草 陈艾 羌活 威灵仙 五加皮 杜仲 牛膝 补骨脂 菟丝子 巴戟天 锁阳 肉苁蓉 枸杞子 山药 黄精 玉竹 石斛 红花 桃仁 泽兰 郁金 姜黄 莪术 三棱 乳香 蒲黄 三七 白及 地榆 槐花 山楂 神曲 麦芽 鸡内金 莱菔子 桔梗 贝母 杏仁 紫菀 款冬花 枇杷叶 苏子 酸枣仁 柏子仁 牡蛎 钩藤 天麻 防己 佩兰 苍术 藿香""".split()

def cut(i, inset=2.5):
    """Where label i lies on the sheet, as furniture.picture wants it."""
    x, y = i % COLS * CW, i // COLS * CH; return ((x + inset) / N, 1 - (y + CH - inset) / N, (x + CW - inset) / N, 1 - (y + inset) / N)

def main(out):
    r = np.random.default_rng(8); im = Image.new("RGB", (N, N), "#8d7a58"); d = ImageDraw.Draw(im); font = lambda s: ImageFont.truetype(FONT, s); blank = np.asarray(font(40).getmask("\u0378")); assert len(HERBS) >= 104 and len(set(HERBS)) == len(HERBS), len(HERBS)
    for h in HERBS:
        for c in h: m = np.asarray(font(40).getmask(c)); assert m.size and not (m.shape == blank.shape and (m == blank).all()), f"the font has no {c}"
    for i, h in enumerate(HERBS[:COLS * ROWS]):
        x, y = i % COLS * CW, i // COLS * CH; t = r.uniform(-14, 14); base = np.array([168, 146, 104]) + t + r.normal(0, 3, 3); d.rectangle((x, y, x + CW - 1, y + CH - 1), fill=tuple(int(v) for v in base)); d.rectangle((x + 6, y + 6, x + CW - 8, y + CH - 8), outline=(116, 44, 30), width=2)      # a red rule round the name
        k = len(h); s = 46 if k == 2 else 33; ink = tuple(int(v + r.uniform(0, 26)) for v in (24, 18, 14))
        for j, c in enumerate(h): d.text((x + CW / 2 + r.normal(0, 1.2), y + CH / 2 + (j - (k - 1) / 2) * s * 0.98 + r.normal(0, 1)), c, font=font(int(s * r.uniform(0.95, 1.05))), fill=ink, anchor="mm")
    a = np.asarray(im, np.float32); q = np.fft.fftfreq(N)[:, None] * N; p = np.fft.rfftfreq(N)[None] * N; f = np.hypot(q, p); f[0, 0] = 1
    cloud = lambda seed, b: (lambda z: z / z.std())(np.fft.irfft2(np.fft.rfft2(np.random.default_rng(seed).standard_normal((N, N))) * f ** (-b / 2) * (f > 6), (N, N))); a = a * (1 + 0.05 * cloud(1, 1.6) + 0.02 * cloud(2, 0.4))[..., None]; damp = np.clip(cloud(3, 2.2) - 0.9, 0, 1)[..., None]; a = a * (1 - damp * [0.30, 0.36, 0.46])
    os.makedirs(out, exist_ok=True); Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(os.path.join(out, "apothecary_labels.png")); print(len(HERBS), "names")

if __name__ == "__main__": main(sys.argv[1])
