#!/usr/bin/env python3
"""Make a small cover.webp next to any cover.png over 60 KB (the home page loads covers on a phone).
   python3 tools/webp-covers.py     then     node tools/scaffold-games.js   (it prefers cover.webp when it exists)"""
import glob, os
from PIL import Image
for png in sorted(glob.glob(os.path.join(os.path.dirname(__file__), "..", "assets", "games", "*", "generated", "cover.png"))):
    if os.path.getsize(png) < 60 * 1024: continue
    out = png[:-4] + ".webp"
    Image.open(png).convert("RGB").save(out, "WEBP", quality=80, method=6)
    print(os.path.relpath(out), os.path.getsize(png) // 1024, "KB ->", os.path.getsize(out) // 1024, "KB")
