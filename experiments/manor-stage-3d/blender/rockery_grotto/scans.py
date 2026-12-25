"""Scanned rocks, ground and plants from Poly Haven (polyhaven.com). Everything there is CC0: free to use, change and publish without credit.

    python -m rockery_grotto.scans FOLDER          # fetch every scan this room uses

The files are not kept in the repository. They are fetched once into a folder and packed into the saved .blend.
"""
import json
import os
import sys
import urllib.request

API, AGENT = "https://api.polyhaven.com/files/", {"User-Agent": "scene-build/1.0"}
ROCKS = ("rock_moss_set_01", "rock_moss_set_02")                    # thirteen garden rocks, closed all round, on two texture sheets
MODELS = {k: "2k" for k in ROCKS}
TEXTURES = dict(brown_mud_rocks_01="1k",                            # soil with broken stone in it: the core behind the stones
                rock_08="2k", rock_boulder_dry="2k", rock_01="1k",  # dressed stone: paving; steles, slab and name stone; table and stools
                mud_forest="2k", concrete_moss="1k",                # black soil with leaves, for the joints and beds; moss
                worn_mossy_plasterwall="2k")                        # the garden walls
PLANTS = dict(fern_02="1k", weed_plant_02="1k", grass_medium_02="1k")   # what grows in the cracks
MODELS.update(PLANTS)
FOLDER = os.environ.get("GROTTO_SCANS", "/tmp/grotto_scans")


def fetch(url, path):
    if os.path.exists(path) and os.path.getsize(path): return path
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with urllib.request.urlopen(urllib.request.Request(url, headers=AGENT), timeout=120) as r, open(path + ".part", "wb") as f: f.write(r.read())
    os.replace(path + ".part", path); return path

def listing(name): return json.load(open(fetch(API + name, os.path.join(FOLDER, "files", name + ".json"))))

def model(name):
    """Path of a model's .gltf, with the files it needs beside it."""
    d = listing(name)["gltf"][MODELS[name]]["gltf"]; root = os.path.join(FOLDER, name); out = fetch(d["url"], os.path.join(root, name + ".gltf"))
    for f, v in d["include"].items():
        p = os.path.normpath(os.path.join(root, f)); assert p.startswith(root + os.sep), f; fetch(v["url"], p)
    return out

def texture(name, which, kind="jpg"):
    """Path of one picture of a surface; which: Diffuse, nor_gl, Rough, Displacement, AO."""
    return fetch(listing(name)[which][TEXTURES[name]][kind]["url"], os.path.join(FOLDER, name, f"{which}.{kind}"))


if __name__ == "__main__":
    if len(sys.argv) > 1: FOLDER = sys.argv[1]
    for k in MODELS: print(model(k))
    for k in TEXTURES: [print(texture(k, w)) for w in ("Diffuse", "nor_gl", "Rough")]
