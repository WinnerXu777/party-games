"""Quick look: stick people in one picture. sheet([(name, clip, frames)], out): each row a clip from the side (looking at its left) and half turned"""
import numpy as np
from PIL import Image, ImageDraw
from body import IX, NAMES, PAR, SK
LINES = [(a, b) for a, b in [("Pelvis", "Spine1"), ("Spine1", "Neck"), ("Neck", "Head"), *[(f"{s} {a}", f"{s} {b}") for s in "LR" for a, b in (("UpperArm", "Forearm"), ("Forearm", "Hand"), ("Hand", "Finger2"), ("Thigh", "Calf"), ("Calf", "Foot"), ("Foot", "Toe0"))], ("L UpperArm", "R UpperArm"), ("L Thigh", "R Thigh")]]
def sheet(rows, out, cell=(120, 150), scale=62, many=14, views=(90, 35), tools={}):
    W, H = cell; im = Image.new("RGB", (W * many, H * len(rows) * len(views)), "white"); d = ImageDraw.Draw(im)
    for r, (name, c, f) in enumerate(rows):
        c.solve(); f = np.linspace(0, len(c) - 1, many).astype(int) if f is None else f
        for v, a in enumerate(views):
            a = np.radians(a); y0 = H * (r * len(views) + v + 1) - 8; d.line([0, y0, W * many, y0], fill="#ddd"); d.text((3, y0 - H + 12), f"{name} {len(c)}", fill="black")
            for i, t in enumerate(f[:many]):
                o = c.P[0] * [1, 1, 0] if not c.stride.any() else c.way[t] * [1, 1, 0]; q = lambda x: (W * (i + .5) + ((x - o) @ [np.cos(a), np.sin(a), 0]) * scale, y0 - x[2] * scale)
                for m, n in LINES: d.line([q(c.X[t, IX[m]]), q(c.X[t, IX[n]])], fill="#c33" if m[0] == "R" else "#26c" if m[0] == "L" else "#222", width=2)
                h = q(c.X[t, IX["Head"]] + [0, 0, .11]); d.ellipse([h[0] - 6, h[1] - 7, h[0] + 6, h[1] + 7], outline="#222"); d.text((W * (i + .5) - 10, y0 - 2), str(t), fill="#999")
                for s, (g, x) in c.held.items():
                    from scipy.spatial.transform import Rotation as R
                    if s in tools: p, z = tools[s]; e = R.from_quat(g[t]).apply([[0, 0, p], [0, 0, z]]) + x[t]; d.line([q(e[0]), q(e[1])], fill="#383", width=2)
    im.save(out, quality=88)
