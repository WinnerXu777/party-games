"""Put the before-and-after page together in one folder.   python build.py DATA(web) TEX BASIS BEFORE AFTER OUT"""
import os, shutil, sys
from PIL import Image
web, tex, basis, before, after, out = sys.argv[1:]; here = os.path.dirname(os.path.abspath(__file__)); shutil.rmtree(out, ignore_errors=True); os.makedirs(out + "/data/basis"); os.makedirs(out + "/img")
for f in ("room.bin", "light_moon.bin", "light_lamps.bin", "sky_moon.webp", "sky_lamps.webp"): shutil.copy(f"{web}/{f}", f"{out}/data/{f}")
for f in ("col.ktx2", "nrm.ktx2", "art.ktx2"): shutil.copy(f"{tex}/{f}", f"{out}/data/{f}")
for f in ("basis_transcoder.js", "basis_transcoder.wasm"): shutil.copy(f"{basis}/{f}", f"{out}/data/basis/{f}")
shutil.copy(here + "/../../walk.json", out + "/data/walk.json"); shutil.copy(here + "/../../blender/opera_stage/objects.json", out + "/data/objects.json"); shutil.copy(here + "/index.html", out); shutil.copy(here + "/../trial.bundle.js", out)
for name, old, new in (("tm_court", "tm_court", "tm/court"), ("tm_courtwalk", "tm_courtwalk", "tm/courtwalk"), ("tm_stage", "tm_stage", "tm/stage"), ("tour_court", "phone_court", "tour/court"), ("tour_courtwalk", "phone_courtwalk", "tour/courtwalk"), ("tour_gate", "phone_gate", "tour/gate")):
    for k, f in (("old", f"{before}/{old}.jpg"), ("new", f"{after}/{new}.jpg")): Image.open(f).convert("RGB").save(f"{out}/img/{name}_{k}.jpg", quality=86)
