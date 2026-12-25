"""Pack the trees of trees.py into one picture for the phone.

    python treepic.py TREES --basisu PATH --out DIR [--scale 0.8] [--width 4096]

DIR gets trees.ktx2 (colour square-root encoded, so that dark parts keep their steps, and the outline in the fourth channel) and trees.json (where each tree stands and which piece of the picture is its own).
"""
import argparse, json, os, subprocess
import numpy as np, OpenEXR
from PIL import Image
from scipy.ndimage import distance_transform_edt
ap = argparse.ArgumentParser(); a = ap.add_argument; a("trees"); a("--basisu", required=True); a("--out", required=True); a("--scale", type=float, default=0.8); a("--width", type=int, default=4096); o = ap.parse_args()
T = json.load(open(os.path.join(o.trees, "trees.json"))); pics = []
for t in T:
    c = np.asarray(next(iter(OpenEXR.File(os.path.join(o.trees, t["name"] + ".exr")).parts[0].channels.values())).pixels, np.float32); A = np.clip(c[..., 3], 0, 1); rgb = np.maximum(c[..., :3], 0) / np.maximum(A, 1e-3)[..., None]; ok = A > 0.04
    rows, cols = np.flatnonzero(ok.any(1)), np.flatnonzero(ok.any(0)); y0, y1, x0, x1 = rows[0], rows[-1] + 1, cols[0], cols[-1] + 1; h, w = A.shape; m = 2 * t["half"] / w; tall = t["z"][1] - t["z"][0]; mz = max(2 * t["half"], tall) / max(w, h)
    t.update(left=round((w / 2 - x0) * m, 3), right=round((x1 - w / 2) * m, 3)); mid = (t["z"][0] + t["z"][1]) / 2; t["z"] = [round(mid - (y1 - h / 2) * mz, 3), round(mid + (h / 2 - y0) * mz, 3)]
    near = distance_transform_edt(A < 0.25, return_distances=False, return_indices=True); rgb = rgb[near[0], near[1]]                                                          # leaf colour carries on beyond the outline, so that no dark rim shows when the picture gets small
    k = lambda v, mode: Image.fromarray(v[y0:y1, x0:x1], mode).resize((max(4, round((x1 - x0) * o.scale)), max(4, round((y1 - y0) * o.scale))), Image.BOX if o.scale < 0.6 else Image.LANCZOS); pics.append((t, [k(rgb[..., i], "F") for i in range(3)], k(A, "F")))
top = float(np.percentile(np.concatenate([np.stack([np.asarray(i) for i in p], -1)[np.asarray(a) > 0.5].ravel() for _, p, a in pics]), 99.7)); pics.sort(key=lambda p: -p[2].height); x = y = row = 4; spots = []
for t, p, a_ in pics:
    w, h = a_.size
    if x + w + 8 > o.width: x = 4; y += row + 8; row = 0
    row = max(row, h); spots.append((x, y)); x += w + 8
H = (y + row + 4 + 255) // 256 * 256; sheet = np.zeros((H, o.width, 4), np.uint8); sheet[..., :3] = 40
for (t, p, a_), (x, y) in zip(pics, spots):
    c = np.stack([np.asarray(i) for i in p], -1); al = np.asarray(a_); h, w = al.shape; sheet[y:y + h, x:x + w, :3] = np.sqrt(np.clip(c / top, 0, 1)) * 255 + 0.5; sheet[y:y + h, x:x + w, 3] = np.clip(al, 0, 1) * 255 + 0.5; t["cut"] = [x, y, x + w, y + h]
    for e in range(1, 5): sheet[y:y + h, x - e, :3] = sheet[y:y + h, x, :3]; sheet[y:y + h, x + w - 1 + e, :3] = sheet[y:y + h, x + w - 1, :3]
os.makedirs(o.out, exist_ok=True); f = os.path.join(o.trees, "sheet.png"); Image.fromarray(sheet).save(f); json.dump(dict(size=[o.width, H], top=round(top, 4), trees=[{k: t[k] for k in ("name", "at", "z", "left", "right", "cut")} for t in T]), open(os.path.join(o.out, "trees.json"), "w"), separators=(",", ":"))
subprocess.run([o.basisu, "-ktx2", "-mipmap", "-linear", "-q", "200", "-comp_level", "2", "-output_file", os.path.join(o.out, "trees.ktx2"), "-file", f], check=True, stdout=subprocess.DEVNULL); print(o.width, H, "top", round(top, 3), round(os.path.getsize(os.path.join(o.out, "trees.ktx2")) / 1e6, 2), "MB")
