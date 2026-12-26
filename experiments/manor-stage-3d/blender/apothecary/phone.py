"""From the Blender file of the Apothecary to the files a phone loads.

    python phone.py --blend OUT/apothecary.blend --tex OUT/tex --node NPM --out OUT/phone [--from mesh|pack]

The tools of ../../live, in the way of ../family_house/live/phone.py, for one room that stands in axes of its own. --out gets two folders:
apothecary   what the game loads: room.bin, light_moon.bin, objects.json, walk.json, doors.json and add/ with the room's own picture
whole        the same with a sky, which trial.html asks for, for ../family_house/live/shoot.js and live/trial.html; it does not go into the repo
"""
import argparse, json, os, shutil, sys, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); FAMILY = os.path.join(HERE, "..", "family_house", "live"); LIVE = os.path.abspath(os.path.join(HERE, "..", "..", "live")); sys.path.insert(0, HERE)
from phone_tools import run, starts                                               # noqa: E402
KEEP = ("id", "thing", "lo", "hi", "pivot", "hinge", "slide", "poses", "state", "shown", "start", "hidden", "on")      # what live.js reads; the rest is in objects.json only

def main():
    ap = argparse.ArgumentParser(); a = ap.add_argument; [a(f, required=True) for f in ("--blend", "--tex", "--node", "--out")]; a("--from", dest="start", default="export", choices=["export", "mesh", "pack"]); o = ap.parse_args(); t = time.time(); here = lambda n: os.path.join(HERE, "live", n)
    W = os.path.join(os.path.dirname(os.path.abspath(o.blend)), "work"); f = lambda n: os.path.join(W, n); os.makedirs(W, exist_ok=True); say = lambda s: print(f"--- {time.time() - t:3.0f}s {s}", flush=True); room = f("baked.npz")
    if o.start == "export": shutil.rmtree(f("raw"), ignore_errors=True); say(run("export.py", o.blend, f("raw"), tail=1))
    json.dump({**json.load(open(os.path.join(FAMILY, "materials.json"))), **json.load(open(here("materials.json")))}, open(f("materials.json"), "w")); [json.dump([], open(f(n), "w")) for n in ("parts.json", "lights.json")]; M = ("--materials", f("materials.json"))
    if o.start != "pack":
        say("shapes\n" + run("mesh.py", "--raw", f("raw"), "--tex", o.tex, "--rules", here("rules.json"), "--node", o.node, "--walk", here("walk.json"), "--parts", f("parts.json"), *M, "--out", room, tail=12)); say(run("bake.py", "ao", "--room", room, "--far", 0.8, tail=1)); say(run("bake.py", "light", "--room", room, "--set", "moon", "--look", os.path.join(LIVE, "looks", "moon.json"), "--lights", f("lights.json"), "--tex", o.tex, *M, tail=1))
        d = dict(np.load(room)); parts = json.loads(str(d["parts"])); groups = {}; [groups.setdefault(p.get("of", p["id"]), []).append(p) for p in parts]
        for k, L in groups.items(): s = starts(L); [p.update(thing=k, start=s) for p in L]
        d["parts"] = np.array(json.dumps(parts)); np.savez(room, **d)
    d = dict(np.load(room)); d["parts"] = np.array(json.dumps([{k: p[k] for k in KEEP if k in p} for p in json.loads(str(d["parts"]))])); np.savez(f("light.npz"), **d); to = os.path.join(o.out, "apothecary"); shutil.rmtree(to, ignore_errors=True); os.makedirs(to)
    say(run("pack.py", "--room", f("light.npz"), "--tex", o.tex, "--node", o.node, "--out", to, "--sets", "moon", "--far", 0.012, *M, "--about", here("about.json"), tail=3)); shutil.copytree(os.path.join(o.tex, "add"), os.path.join(to, "add")); shutil.copy(here("walk.json"), to)
    say(run(os.path.join(HERE, "things.py"), "--room", room, "--raw", f("raw"), "--walk", here("walk.json"), "--about", here("about.json"), "--out", os.path.join(to, "objects.json"), tail=6))
    size = {n: os.path.getsize(os.path.join(p, n)) / 1e6 for p, _, L in os.walk(to) for n in L}; whole = os.path.join(o.out, "whole"); shutil.rmtree(whole, ignore_errors=True); shutil.copytree(to, whole); shutil.copy(os.path.join(LIVE, "..", "web", "stage", "v1", "sky_moon.webp"), whole)
    say(f"{len(d['tri']):,} triangles; " + ", ".join(f"{k} {v:.2f}" for k, v in sorted(size.items(), key=lambda q: -q[1])) + f"; together {sum(size.values()):.2f} MB")

if __name__ == "__main__": main()
