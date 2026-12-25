"""Write a room as the small files the phone loads.

    python pack.py --room room.npz --tex TEX --node NODE_MODULES_PARENT --out DIR [--sets moon,lamps]

room.bin          geometry: positions to 0.7 mm, texture coordinates, normals, contact shading; ordered in blocks of 4 x 4 m so that blocks outside the view are skipped
light_<set>.bin   one set of baked light: colour, and the side it comes from
Both are compressed with meshoptimizer (the server's gzip or brotli takes off some more).
"""
import argparse, json, os, struct, subprocess, tempfile
import numpy as np
from parts import materials
HERE = os.path.dirname(os.path.abspath(__file__)); CELL = 4.0


def oct8(n):
    w = np.abs(n).sum(1, keepdims=True); n = np.where(w > 1e-6, n / np.maximum(w, 1e-6), [0, 1, 0]); x, y = n[:, 0], n[:, 1]; s = lambda v: np.where(v >= 0, 1.0, -1.0); low = n[:, 2] < 0      # at the tip of a shard both sides cancel out: up
    return np.stack([np.where(low, (1 - np.abs(y)) * s(x), x), np.where(low, (1 - np.abs(x)) * s(y), y)], 1)


def table(names, mats, layers):
    """One row of 6 x 4 numbers per material, read by the shader. Colours are linear; `tint` multiplies a scan whose average brightness is 0.25."""
    lin = lambda h: [((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92 for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))]; rows = []
    for n in names:
        m = mats[n]; art = bool(m.get("art")); L = m["col"]; tint = [c / 0.25 for c in lin(m["hex"])] if m.get("hex") else [1, 1, 1]; e = m.get("edge") or ["#000000", 0]; g = m.get("glow") or ["#000000", 0]
        rows.append([[layers["col"].index(L), layers["art" if art else "nrm"].index(L), 3.0 if m.get("cut") else 2.0 if m.get("strip") else float(art), m.get("bump", 1)], [*tint, m.get("sat", 1)], [*m.get("rough", [1, 0]), m.get("moss", 0), m.get("wet", 0)], [*lin(e[0]), e[1]], [*[c * g[1] for c in lin(g[0])], m.get("sheen", 0)]])
    return rows


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--room", "--tex", "--node", "--out")]; ap.add_argument("--sets", default=""); ap.add_argument("--far", type=float, default=0.012, help="how far, in metres, the rougher shapes for distant blocks and for shadows may be off"); ap.add_argument("--materials"); ap.add_argument("--about", help="<room>.json with `probe`, `box` and `moon`: where reflections are taken from, the walls that mirror them, and the ground the moon reaches (middle, half width, half height)"); o = ap.parse_args(); d = np.load(o.room); os.makedirs(o.out, exist_ok=True); T = d["tri"].astype(np.int64)
    y_up = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1); P, N = y_up(d["pos"]), y_up(d["nor"]); lo = P.min(0); size = float((P.max(0) - lo).max()); n = len(P); names = [str(x) for x in d["names"]]
    c = P[T].mean(1); part = d["part"].astype(int) if "part" in d else np.zeros(n, int); parts = json.loads(str(d["parts"])) if "parts" in d else []; flip = lambda v: [v[0], v[2], -v[1]]
    for p in parts:                                                     # y up; a part belongs to one block as a whole
        a, b = np.array(flip(p["lo"])), np.array(flip(p["hi"])); p.update(lo=np.minimum(a, b).tolist(), hi=np.maximum(a, b).tolist(), pivot=flip(p["pivot"]))
        for k in ("hinge", "slide"):
            if k in p: p[k] = dict(p[k], axis=flip(p[k]["axis"])) if k == "hinge" else flip(p[k])
        if "poses" in p: p["poses"] = {v: dict(quat=[*flip(q["quat"][:3]), q["quat"][3]], move=flip(q["move"])) for v, q in p["poses"].items()}
    if parts: mid = np.array([[0, 0, 0]] + [(np.array(p["lo"]) + p["hi"]) / 2 for p in parts]); q = part[T[:, 0]]; c = np.where(q[:, None] > 0, mid[q], c)
    key = np.floor((c - lo) / [CELL, 100, CELL]).astype(np.int64); code = key[:, 0] * 1000 + key[:, 2]; order = np.argsort(code, kind="stable"); T = T[order]; code = code[order]; cut = np.flatnonzero(np.r_[True, code[1:] != code[:-1], True]); uv = np.maximum(d["uv"], 0); step = max(float(uv.max()) / 65535, 1 / 4096)
    u8 = lambda a: np.clip(np.round(a * 255), 0, 255).astype(np.uint8); s8 = lambda a: np.clip(np.round(a * 127), -127, 127).astype(np.int8); q = np.round((P - lo) / size * 65535).astype(np.uint16); mr = d["mat"].astype(np.uint16) + (u8(d["rnd"]).astype(np.uint16) << 8)
    geo = np.column_stack([q, mr, np.round(uv / step).astype(np.uint16), part.astype(np.uint16)]).astype(np.uint16).view(np.uint8).reshape(n, 16); nor = np.column_stack([s8(oct8(N)).view(np.uint8), u8(d["edge"]), u8(d["ao"])]); streams = {"geo": geo, "nor": nor}; sets = [s for s in o.sets.split(",") if s]; scales = {}
    for s in sets: scales[s] = float(np.percentile(d[s], 99.95)); streams[s] = np.column_stack([u8(np.sqrt(np.clip(d[s] / scales[s], 0, 1))), np.zeros(n, np.uint8), s8(y_up(d[s + "_dir"])).view(np.uint8), np.zeros(n, np.uint8)])
    tmp = tempfile.mkdtemp(); T.astype(np.uint32).tofile(f"{tmp}/idx"); [a.tofile(f"{tmp}/{k}") for k, a in streams.items()]; P.astype(np.float32).tofile(f"{tmp}/lodpos"); np.column_stack([N * 0.010, uv * 0.02, d["ao"] * 0.015] + [np.sqrt(np.clip(d[s] / scales[s], 0, 1)).mean(1) * 0.05 for s in sets]).astype(np.float32).tofile(f"{tmp}/lodatt"); json.dump(dict(n=n, far=o.far, cuts=cut.tolist(), streams={k: a.shape[1] for k, a in streams.items()}), open(f"{tmp}/job.json", "w"))
    subprocess.run(["node", os.path.join(HERE, "pack.mjs"), tmp], env=dict(os.environ, NODE_MODULES_AT=o.node), check=True); mats = materials(o.materials); PT = P[T]; far = json.load(open(f"{tmp}/far.json")); total = far[-1][0] + far[-1][1]; cells = [dict(start=int(a) * 3, count=int(b - a) * 3, far=far[i], min=PT[a:b].min((0, 1)).round(3).tolist(), max=PT[a:b].max((0, 1)).round(3).tolist()) for i, (a, b) in enumerate(zip(cut[:-1], cut[1:]))]
    def write(name, head, parts):
        blob = b""; head["parts"] = {}
        for k in parts: b = open(f"{tmp}/{k}.enc", "rb").read(); head["parts"][k] = [len(blob), len(b)]; blob += b + b"\0" * (-len(b) % 4)
        h = json.dumps(head, separators=(",", ":")).encode(); h += b" " * (-len(h) % 4); open(os.path.join(o.out, name), "wb").write(struct.pack("<I", len(h)) + h + blob); print(name, round((len(blob) + len(h)) / 1e6, 2), "MB")
    about = json.load(open(o.about)) if o.about else {}; write("room.bin", dict(**{k: about[k] for k in ("probe", "box", "moon", "moonDir") if k in about}, vertices=n, indices=total, lo=lo.tolist(), size=size, uv=step, cells=cells, things=parts, materials=table(names, mats, json.load(open(os.path.join(o.tex, "layers.json"))))), ["idx", "geo", "nor"]); [write(f"light_{s}.bin", dict(vertices=n, scale=scales[s]), [s]) for s in sets]; print(f"{n:,} vertices, {len(T):,} triangles, {len(cells)} blocks, {total // 3 - len(T):,} triangles in the rough version; on the graphics chip {(n * 28 + total * 4) / 1e6:.0f} MB")

if __name__ == "__main__": main()
