"""The eight townspeople of ../city-people on the shared skeleton, to try movements on until the new people exist: python borrow.py PEOPLE_FOLDER OUT names...
Takes NAME.json, NAME.bin.gz (batch 1) and NAME.bones.json (../street-trial/bones.py)."""
import base64, gzip, json, sys
import numpy as np
from body import *
src, out = sys.argv[1:3]
for name in sys.argv[3:]:
    h = json.load(open(f"{src}/{name}.json")); buf = gzip.open(f"{src}/{name}.bin.gz").read(); d = json.load(open(f"{src}/{name}.bones.json")); n = h["points"]; at = lambda t, o, k: np.frombuffer(buf, t, k, o); K = len(h["ways"]); mix = at("f4", h["mix"], h["moments"] * K).reshape(-1, K)[d["moment"]]
    p = at("f4", h["mean"], n * 3).reshape(n, 3) + sum(w * at("i2" if q else "i1", o, n * 3).reshape(3, n).astype(float) for w, (o, q) in zip(mix, h["ways"])).T; b4 = np.frombuffer(base64.b64decode(d["bones"]), "u1").reshape(n, 4); w4 = np.frombuffer(base64.b64decode(d["weights"]), "u1").reshape(n, 4) / 255.; sk = SK["F" if name in ("woman", "granny", "lady") else "M"]
    def ours(k):
        if "Finger" in k: s, f = k.split(" Finger"); a, j = f[0], f[1:]; return IX[f"{s} Finger{a if a in '01' else '2'}{'' if not j else '1'}"]
        return IX[k]
    to = np.array([ours(k) for k in d["names"]]); W = np.zeros((n, len(NAMES))); [np.add.at(W, (np.arange(n), to[b4[:, k]]), w4[:, k]) for k in range(4)]
    c = at("u1", h["c"], n * 4).reshape(n, 4); what = np.round(c[:, 0] / 255 * 8).astype(int); parts = {k: at("u4", v[0], v[1]).reshape(-1, 3) for k, v in h["parts"].items()}; cloth = np.zeros(n, bool); cloth[np.unique(parts["cloth"])] = True; arms = W[:, [i for i, k in enumerate(NAMES) if any(q in k for q in ("Forearm", "Hand", "Finger", "UpperArm"))]].sum(1)
    g = at("f4", h["grain"], n * 2).reshape(n, 2); fx = abs((g[:, 0] + 1) % 2 - 1); panel = cloth & np.isin(what, (0, 5)) & (g[:, 0] < 3) & (g[:, 1] < 1.13 - np.maximum(0, fx - .30) * .9) & (fx < .50)      # the body of the jacket never follows an arm, though a hand hangs close to it
    armed = [i for i, k in enumerate(NAMES) if any(q in k for q in ("Forearm", "Hand", "Finger", "UpperArm"))]; W[np.ix_(panel, armed)] = 0; zs = [sk.at[IX[k], 2] for k in ("Pelvis", "Spine", "Spine1")]; f = np.interp(g[panel, 1], [zs[0], zs[1] + .04, zs[2]], [0, 1, 2]); left = np.maximum(0, 1 - W[panel].sum(1))
    for i, k in enumerate(("Pelvis", "Spine", "Spine1")): W[panel, IX[k]] += left * np.maximum(0, 1 - abs(f - i))
    arms = W[:, armed].sum(1)
    q = R.from_quat(np.array(d["rest"])); x = np.array(d["at"]); M = {to[i]: (q[i], x[i]) for i, k in enumerate(d["names"]) if "Finger" not in k or k.endswith(("0", "01", "1", "11", "2", "21"))}      # the pose in which they stand
    A = np.zeros((n, 3, 3)); T = np.zeros((n, 3))
    for b, (g, y) in M.items(): r = (g * sk.restR[b].inv()).as_matrix(); A += W[:, b, None, None] * r; T += W[:, b, None] * (y - r @ sk.at[b])
    rest = np.linalg.solve(A, (p - T)[..., None])[..., 0]; far = np.linalg.norm(rest - p, axis=1) > 1.2; print(name, "points", n, "strange", far.sum(), "low", rest[:, 2].min().round(3), "high", rest[:, 2].max().round(3)); rest[far] = p[far]
    cover = {"clerk": .30, "keeper": .30}.get(name, .66); legs = cloth & (what == 1) & (rest[:, 2] > cover - .08) & (name != "lady")      # trousers that nobody sees lie closer to the leg
    for s in "LR":
        a, b = sk.at[IX[f"{s} Thigh"]], sk.at[IX[f"{s} Calf"]]; e = legs & (rest[:, 0] * a[0] > 0); u = np.clip((a[2] - rest[e, 2]) / (a[2] - b[2]), 0, 1.6)[:, None]; mid = a + (b - a) * u; v = (rest[e] - mid) * [1, 1, 0]; l = np.linalg.norm(v, axis=1, keepdims=True); k = (smooth((rest[e, 2] - cover + .08) / .10) * smooth((.93 - rest[e, 2]) / .06))[:, None]; rest[e] -= v / np.maximum(l, 1e-6) * np.maximum(0, l - (.092 - .03 * np.clip(u, 0, 1))) * k * .9
    # the skirt: jacket or gown below the hips hangs on the strips
    hip = sk.at[IX["Skirt FL"], 2]; gown = cloth & np.isin(what, (0, 5) if name != "lady" else (0, 4, 5)) & (arms < .3) & (rest[:, 2] < hip - .0); k = smooth((hip + .01 - rest[:, 2]) / .12) * gown; cy = sk.at[0, 1]; an = np.degrees(np.arctan2(rest[:, 0], -(rest[:, 1] - cy))) % 360; S6 = [("FL", 25), ("SL", 90), ("BL", 155), ("BR", 205), ("SR", 270), ("FR", 335)]; low = smooth((sk.at[IX["Skirt FL1"], 2] + .07 - rest[:, 2]) / .14); V = np.zeros_like(W)
    for i, (s, a) in enumerate(S6):
        s2, a2 = S6[(i + 1) % 6]; span = (a2 - a) % 360; u = ((an - a) % 360) / span; on = u < 1; u = smooth(u)
        for z, v in ((s, 1 - u), (s2, u)): V[:, IX[f"Skirt {z}"]] += on * v * (1 - low); V[:, IX[f"Skirt {z}1"]] += on * v * low
    W = W * (1 - k[:, None]) + V * k[:, None]; top = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, top, 1); w /= w.sum(1, keepdims=True); w8 = np.round(w * 255).astype(int); w8[:, 0] += 255 - w8.sum(1)
    same = at("u4", h["same"], n); N = np.zeros((n, 3))
    for t in parts.values(): e = np.cross(rest[t[:, 1]] - rest[t[:, 0]], rest[t[:, 2]] - rest[t[:, 0]]); [np.add.at(N, same[t[:, j]], e) for j in range(3)]
    N = unit(N[same]); H = dict(name=name, points=n, size=h["size"], silk=h["silk"], sex=sk.sex, parts={}); blob = b""
    def put(a): global blob; o = len(blob); blob += a.tobytes(); blob += b"\0" * (-len(blob) % 4); return o
    for key, a in dict(p=rest.astype("<f4"), n=N.astype("<f4"), bone=top.astype("u1"), weight=w8.astype("u1"), uv=at("f4", h["uv"], n * 2), c=c, grain=at("f4", h["grain"], n * 2)).items(): H[key] = put(a)
    for key, t in parts.items(): H["parts"][key] = [put(t.astype("<u4")), t.size]
    gzip.open(f"{out}/{name}.body.gz", "wb").write(blob); json.dump(H, open(f"{out}/{name}.body.json", "w"))
