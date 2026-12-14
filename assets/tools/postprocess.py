#!/usr/bin/env python3
"""Turn raw AI-generated images into game-ready PNGs.

    raw images:        assets/raw/<same path as in manifest.json>   (.png/.jpg/.webp)
    game-ready output: assets/generated/<path>.png
    index for game:    assets/generated/available.json

What it does, per manifest entry (only if a raw file exists):
  * chroma-key background -> transparent (flood fill from the image border, so the
    same color INSIDE the subject is kept), plus a soft edge and colour-fringe cleanup
  * sprite: crop to the subject, scale to fit and centre it ("align": "bottom" in the manifest
            puts the subject on the bottom edge instead; the top-down art does not need that)
  * strip:  split into N frames, scale all frames by the SAME factor, re-centre and
            align each frame so the animation does not jitter
  * background: cover-crop to size; "seamless: mirror" makes a horizontally tileable image
Then it writes available.json, which the game reads to decide which art to use.

Usage:
    python3 assets/tools/postprocess.py            # process everything that has a raw file
    python3 assets/tools/postprocess.py --check    # just list what is done / missing
    python3 assets/tools/postprocess.py --only camels/poppy.png --tol 80
    python3 assets/tools/postprocess.py --dir assets/games/odd        # one game's own asset folder
Requires: Pillow (pip install pillow)
"""
import argparse
import json
import sys
from collections import deque
from datetime import datetime, timezone
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is required: pip install pillow")

ROOT = Path(__file__).resolve().parents[1]          # the folder that holds manifest.json, raw/ and generated/
RAW, OUT = ROOT / "raw", ROOT / "generated"
EXTS = (".png", ".jpg", ".jpeg", ".webp")
MARGIN = 6


def find_raw(rel):
    stem = RAW / Path(rel).with_suffix("")
    for e in EXTS:
        if stem.with_suffix(e).exists():
            return stem.with_suffix(e)
    return None


def dist(a, b):
    return max(abs(a[0] - b[0]), abs(a[1] - b[1]), abs(a[2] - b[2]))


def key_color(im, hint=None, tol=60):
    """Find the background colour. Prefer the manifest's chroma colour (adjusted to the green the
    model actually painted); otherwise use the most common colour on the image border."""
    w, h = im.size
    px = im.load()
    border = [px[x, 0][:3] for x in range(w)] + [px[x, h - 1][:3] for x in range(w)] + \
             [px[0, y][:3] for y in range(h)] + [px[w - 1, y][:3] for y in range(h)]
    if hint:
        hint = tuple(int(hint.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4))
        near = [c for c in border if dist(c, hint) <= tol * 1.5]
        if len(near) >= 0.05 * len(border):
            return tuple(sum(c[i] for c in near) // len(near) for i in range(3))
    bins = {}
    for c in border:
        bins.setdefault((c[0] // 24, c[1] // 24, c[2] // 24), []).append(c)
    best = max(bins.values(), key=len)
    return tuple(sum(c[i] for c in best) // len(best) for i in range(3))


def cutout(im, tol, hint=None):
    """Remove a flat background connected to the image border. Returns RGBA."""
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    if all(px[x, y][3] < 16 for x, y in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1))):
        return im                                                       # already transparent
    key = key_color(im, hint, tol)
    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        q.append((x, 0)); q.append((x, h - 1))
    for y in range(h):
        q.append((0, y)); q.append((w - 1, y))
    while q:
        x, y = q.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or seen[y * w + x]:
            continue
        r, g, b, a = px[x, y]
        if dist((r, g, b), key) > tol:
            continue
        seen[y * w + x] = 1
        px[x, y] = (r, g, b, 0)
        q.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    # soft edge + de-fringe for pixels touching the removed area
    for y in range(h):
        for x in range(w):
            if seen[y * w + x]:
                continue
            near = False
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < w and 0 <= ny < h and seen[ny * w + nx]:
                    near = True
                    break
            if not near:
                continue
            r, g, b, a = px[x, y]
            d = dist((r, g, b), key)
            if d < tol * 2:
                a = int(255 * (d - tol) / tol)
            if key[1] > key[0] + 60 and key[1] > key[2] + 60:           # green key: pull green spill down
                g = min(g, max(r, b) + 12)
            elif key[0] > key[1] + 60 and key[2] > key[1] + 60:          # magenta key: pull red/blue spill down
                r, b = min(r, g + 30), min(b, g + 30)
            px[x, y] = (r, g, b, max(0, min(255, a)))
    return im


def fit(sub, box_w, box_h, align="bottom"):
    """Scale an RGBA subject (already cropped) to fit inside box and return (img, x, y) placement."""
    s = min(box_w / sub.width, box_h / sub.height)
    sub = sub.resize((max(1, round(sub.width * s)), max(1, round(sub.height * s))), Image.LANCZOS)
    x = (box_w - sub.width) // 2
    y = box_h - sub.height if align == "bottom" else (box_h - sub.height) // 2
    return sub, x, y


def bbox_crop(im):
    bb = im.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox()
    return im.crop(bb) if bb else im


def make_sprite(im, size, align="center"):
    w, h = size
    sub, x, y = fit(bbox_crop(im), w - 2 * MARGIN, h - 2 * MARGIN, align)
    out = Image.new("RGBA", size, (0, 0, 0, 0))
    out.paste(sub, (x + MARGIN, y + MARGIN), sub)
    return out


def make_strip(im, size, frames, align):
    W, H = size
    fw = W // frames
    cols = [im.crop((round(i * im.width / frames), 0, round((i + 1) * im.width / frames), im.height)) for i in range(frames)]
    subs = [bbox_crop(c) for c in cols]
    s = min((fw - 2 * MARGIN) / max(c.width for c in subs), (H - 2 * MARGIN) / max(c.height for c in subs))
    out = Image.new("RGBA", size, (0, 0, 0, 0))
    for i, c in enumerate(subs):
        c = c.resize((max(1, round(c.width * s)), max(1, round(c.height * s))), Image.LANCZOS)
        x = i * fw + (fw - c.width) // 2
        y = H - MARGIN - c.height if align == "bottom" else (H - c.height) // 2
        out.paste(c, (x, y), c)
    return out


def cover(im, size):
    W, H = size
    s = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    l, t = (im.width - W) // 2, (im.height - H) // 2
    return im.crop((l, t, l + W, t + H))


def mirror_tile(im, size):
    W, H = size
    half = im.resize((W // 2, H), Image.LANCZOS)
    out = Image.new(im.mode, (W, H))
    out.paste(half, (0, 0))
    out.paste(half.transpose(Image.FLIP_LEFT_RIGHT), (W // 2, 0))
    return out


def process(a, tol):
    raw = find_raw(a["path"])
    if not raw:
        return None, "no raw file"
    im = Image.open(raw)
    raw_w = a["size"][0] // 2 if a.get("seamless") == "mirror" else a["size"][0]   # mirrored art is generated at half width
    ar_raw, ar_want = im.width / im.height, raw_w / a["size"][1]
    note = ""
    if abs(ar_raw / ar_want - 1) > 0.25:
        note = f"(warning: raw aspect {ar_raw:.2f} vs wanted {ar_want:.2f})"
    if a.get("background") == "chroma":
        im = cutout(im, tol, a.get("chroma"))
    else:
        im = im.convert("RGBA")
    kind = a["kind"]
    if kind == "sprite":
        out = make_sprite(im, tuple(a["size"]), a.get("align", "center"))
    elif kind == "strip":
        out = make_strip(im, tuple(a["size"]), a["frames"], a.get("align", "center"))
    else:
        out = mirror_tile(im, tuple(a["size"])) if a.get("seamless") == "mirror" else cover(im, tuple(a["size"]))
        if a.get("background") == "opaque":
            out = out.convert("RGB").convert("RGBA")
    dest = OUT / a["path"]
    dest.parent.mkdir(parents=True, exist_ok=True)
    out.save(dest, optimize=True)
    return dest, note


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--only", help="process only this manifest path (e.g. camels/poppy.png)")
    ap.add_argument("--tol", type=int, default=60, help="background colour tolerance 0-255 (default 60)")
    ap.add_argument("--check", action="store_true", help="only report status")
    ap.add_argument("--dir", help="asset folder to process (default: assets/). For one game: assets/games/<id>")
    args = ap.parse_args()
    global ROOT, RAW, OUT
    if args.dir:
        ROOT = Path(args.dir).resolve()
        if not (ROOT / "manifest.json").exists():
            sys.exit(f"No manifest.json in {ROOT}")
        RAW, OUT = ROOT / "raw", ROOT / "generated"

    manifest = json.loads((ROOT / "manifest.json").read_text())
    assets = manifest["assets"]
    done, missing = [], []
    for a in assets:
        if args.only and a["path"] != args.only:
            continue
        if args.check:
            (done if (OUT / a["path"]).exists() else missing).append(a)
            continue
        dest, note = process(a, args.tol)
        if dest:
            print(f"ok      {a['path']:<32} {note}")
            done.append(a)
        else:
            print(f"skipped {a['path']:<32} ({note})")
            missing.append(a)

    present = sorted(a["path"] for a in assets if (OUT / a["path"]).exists())
    if not args.check:
        OUT.mkdir(parents=True, exist_ok=True)
        (OUT / "available.json").write_text(json.dumps(
            {"generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"), "files": present}, indent=2) + "\n")
    t1 = [a for a in assets if a["tier"] == 1]
    t1_done = [a for a in t1 if (OUT / a["path"]).exists()]
    print(f"\n{len(present)}/{len(assets)} assets ready, tier 1: {len(t1_done)}/{len(t1)}")
    if args.check:
        for a in missing:
            print(f"  missing  tier {a['tier']}  {a['path']}")


if __name__ == "__main__":
    main()
