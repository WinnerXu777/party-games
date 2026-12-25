"""From a Blender file to the files a phone loads: two folders for the outside of the family house and one for each room.

    python live/phone.py --blend OUT/family_house.blend --tex TEX --node NPM --out OUT/phone                                                # the empty house: all seven
    python live/phone.py --blend OUT/master_room.blend --tex TEX --node NPM --out OUT/phone --here ../master_room/live --zones master,whole     # one furnished room

TEX is made by ../../live/materials.py; NPM is a folder where `npm install meshoptimizer@1.1.1` was run. The tools of ../../live do the work unchanged: export, mesh, bake, pack. The steps in between stay in `work` beside the Blender file, and
--from mesh or --from pack starts there again.

A folder holds room.bin (shapes), light_moon.bin (light) and objects.json (what can be done with the things). `outside` is yard, veranda and alley, `upper` the front of the upper floor and the roofs. A room's folder holds its floor, walls, windows and doors with their frames together with its furniture, so
that shadows under a bed lie on the floor. The folder of a furnished room takes the place of the empty one with the same name. `whole` is everything in one piece, to look at it (live/trial.html) and to take pictures; the game does not need it.

--here  the folder with the room's own rules.json, materials.json, walk.json and about.json (default: this one). They are laid over those of the house: a room writes down only what the house does not have.
"""
import argparse, json, multiprocessing as mp, os, re, shutil, subprocess, sys, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); LIVE = os.path.abspath(os.path.join(HERE, "..", "..", "..", "live")); sys.path.insert(0, os.path.dirname(HERE))
import plan as H                                                                 # noqa: E402

ZONES = ["outside", "upper", *H.ROOMS]
read = lambda p, other=None: json.load(open(p)) if os.path.exists(p) else other or {}

def zone_of(name):
    """house.lady.window and lady.bed belong to the lady's room, house.yard.well to the outside."""
    a = name.split("."); k = a[1] if a[0] == "house" and len(a) > 1 else a[0]; return k if k in ZONES else "outside"

def starts(L):
    """The states of one thing when the night begins. L: what Builder.part was told about each of its parts."""
    kinds = dict(open=("leaf", "shut"), move=("pose", "0"), light=("flame", "out"), lift=("place", "home")); out = {}; kinds["break"] = ("whole", "whole")
    for p in L:
        [out.setdefault(*kinds[c]) for c in p.get("can", []) if c in kinds]
        if "start" in p: out[p.get("state", "leaf")] = str(p["start"])
    return out

def run(name, *a, tail=2):
    r = subprocess.run([sys.executable, os.path.join(LIVE, name) if not os.path.isabs(name) else name, *map(str, a)], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    if r.returncode: raise RuntimeError(f"{name} failed:\n{r.stdout[-3000:]}")
    return "\n".join(r.stdout.strip().splitlines()[-tail:])

def sort_out(d):
    """The zone of every triangle. A thing goes by its name; everything else piece by piece (what hangs together), by where most of it is."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    T = d["tri"].astype(np.int64); P = d["pos"]; _, w = np.unique(np.round(P * 5000).astype(np.int64), axis=0, return_inverse=True); q = w.ravel()[T]; n = q.max() + 1; piece = connected_components(coo_matrix((np.ones(len(q) * 2), (np.r_[q[:, 0], q[:, 1]], np.r_[q[:, 1], q[:, 2]])), (n, n)), False)[1][q[:, 0]]
    c = P[T].mean(1); area = np.linalg.norm(np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]), axis=1) + 1e-9; z = (c[:, 2] > H.CEIL + 0.15).astype(int)
    for i, r in enumerate(H.ROOMS.values(), 2): z[(c[:, 0] > r["x"][0] - 0.1) & (c[:, 0] < r["x"][1] + 0.1) & (c[:, 1] > H.FRONT[0] + 0.01) & (c[:, 1] < H.YB + 0.13) & (c[:, 2] < H.CEIL + 0.15)] = i
    z = np.argmax([np.bincount(piece, area * (z == i), piece.max() + 1) for i in range(len(ZONES))], 0)[piece]; own = np.array([0] + [ZONES.index(zone_of(p["id"])) for p in json.loads(str(d["parts"]))]); part = d["part"][T[:, 0]].astype(int); return np.where(part > 0, own[part], z)

def take(d, zone, where, path):
    """Only the triangles and the things of one zone."""
    T = d["tri"]; n = len(d["pos"]); keep = where == ZONES.index(zone); parts = json.loads(str(d["parts"])); good = [i for i, p in enumerate(parts) if zone_of(p["id"]) == zone]; to = np.zeros(len(parts) + 1, int); to[[i + 1 for i in good]] = np.arange(1, len(good) + 1); used = np.zeros(n, bool); used[T[keep].ravel()] = True; ren = np.cumsum(used) - 1
    mats = np.unique(d["mat"][used]); mat = np.zeros(len(d["names"]), int); mat[mats] = np.arange(len(mats)); out = {k: v[used] if v.ndim and len(v) == n and k not in ("names", "parts") and not k.startswith("solid") else v for k, v in d.items() if not k.startswith("solid")}
    out.update(tri=ren[T[keep]].astype(np.uint32), part=to[out["part"]].astype(np.uint16), mat=mat[out["mat"]].astype(np.int32), names=d["names"][mats], parts=json.dumps([parts[i] for i in good])); np.savez(path, **out)

def about(zone, mine):
    """Where reflections are taken from, the walls that mirror them, and the ground the moon reaches; y is up here. A room's about.json can say something else, and names its dark corners."""
    r = H.ROOMS.get(zone)
    if r: x0, x1 = r["x"]; m = (x0 + x1) / 2; a = dict(probe=[m, 1.6, -3.4], box=[[x0, 0.0, -H.YB], [x1, H.CEIL, -H.YF]], moon=[[m, 1.0, -2.0], 4.5, 4.5])
    else: a = dict(probe=[0.0, 1.6, -3.4], box=[[-14.5, 0.0, -8.9], [14.5, H.CEIL, 1.0]], moon=[[0, 1.5, 0], 17, 17])      # from inside the house: seen from the yard, every floor would mirror the night sky
    if zone == "whole": corners = [c for q in mine.values() for c in q.get("dark_corners", [])]; a.update(dict(dark_corners=corners) if corners else {})
    return {**a, **mine.get(zone, {})}

def one(job):
    zone, W, out, o, M, walk, mine = job; f = lambda n: os.path.join(W, n); to = os.path.join(out, zone); os.makedirs(to, exist_ok=True); json.dump(about(zone, mine), open(f(f"about_{zone}.json"), "w")); room = f("baked.npz") if zone == "whole" else f(f"zone_{zone}.npz")
    said = run("pack.py", "--room", room, "--tex", o.tex, "--node", o.node, "--out", to, "--sets", "moon", *M, "--about", f(f"about_{zone}.json"), tail=1)
    own = os.path.join(o.tex, "add"); os.path.exists(own) and any(n.startswith(zone + "_") for n in read(os.path.join(own, "layers.json"))["col"]) and shutil.copytree(own, os.path.join(to, "add"), dirs_exist_ok=True)      # the room's own pictures (sheets.py)
    if zone == "whole": shutil.copy(walk, to); shutil.copy(os.path.join(LIVE, "..", "web", "stage", "v1", "sky_moon.webp"), to)
    said += "\n" + run(os.path.join(HERE, "things.py"), "--room", f("baked.npz"), "--raw", f("raw"), "--walk", walk, "--about", f(f"about_{zone}.json"), "--out", os.path.join(to, "objects.json"), "--zone", zone, tail=3)
    size = sum(os.path.getsize(os.path.join(d, n)) for d, _, L in os.walk(to) for n in L if n != "sky_moon.webp"); json.dump(dict(size=size), open(f(f"size_{zone}.json"), "w")); return f"== {zone}: {size / 1e6:.2f} MB\n{said}"

def main():
    ap = argparse.ArgumentParser(); a = ap.add_argument; [a(f, required=True) for f in ("--blend", "--tex", "--node", "--out")]; a("--here", default=HERE); a("--zones", default=",".join(ZONES + ["whole"])); a("--lights", default=""); a("--from", dest="start", default="export", choices=["export", "mesh", "pack"]); o = ap.parse_args(); t = time.time()
    W = os.path.join(os.path.dirname(os.path.abspath(o.blend)), "work"); f = lambda n: os.path.join(W, n); os.makedirs(W, exist_ok=True); say = lambda s: print(f"--- {time.time() - t:3.0f}s {s}", flush=True); mine = lambda n, other=None: read(os.path.join(o.here, n), other)
    if o.start == "export": shutil.rmtree(f("raw"), ignore_errors=True); say(run("export.py", o.blend, f("raw"), tail=1))
    house = read(os.path.join(HERE, "rules.json")); own = mine("rules.json", house); json.dump({**house, **own, "pieces": own["pieces"] + (house["pieces"] if own is not house and own != house else [])}, open(f("rules.json"), "w")); json.dump({**read(os.path.join(HERE, "materials.json")), **mine("materials.json")}, open(f("materials.json"), "w")); [json.dump([], open(f(n), "w")) for n in ("parts.json", "lights.json")]; M = ("--materials", f("materials.json"))
    w = read(os.path.join(HERE, "walk.json")); [w[k].extend(q for q in v if q not in w[k]) for k, v in mine("walk.json", w).items() if k in w and v is not w[k]]; walk = f("walk.json"); json.dump(w, open(walk, "w"))
    if o.start != "pack":
        room = f("baked.npz"); say("shapes\n" + run("mesh.py", "--raw", f("raw"), "--tex", o.tex, "--rules", f("rules.json"), "--node", o.node, "--walk", walk, "--parts", f("parts.json"), *M, "--out", room, tail=1)); say(run("bake.py", "ao", "--room", room, tail=1)); say(run("bake.py", "light", "--room", room, "--set", "moon", "--look", os.path.join(LIVE, "looks", "moon.json"), "--lights", o.lights or f("lights.json"), "--tex", o.tex, *M, tail=1))
    d = dict(np.load(f("baked.npz"))); parts = json.loads(str(d["parts"])); groups = {}; [groups.setdefault(p.get("of", p["id"]), []).append(p) for p in parts if not isinstance(p.get("start"), dict)]
    for k, L in groups.items(): s = starts(L); [p.update(thing=k, start=s) for p in L]                                   # live.js knows a thing by these two
    d["parts"] = np.array(json.dumps(parts)); np.savez(f("baked.npz"), **d); where = sort_out(d); zones = o.zones.split(","); [take(d, z, where, f(f"zone_{z}.npz")) for z in zones if z != "whole"]
    with mp.Pool(4) as pool: [print(s, flush=True) for s in pool.imap(one, [(z, W, o.out, o, M, walk, mine("about.json")) for z in zones])]
    say(", ".join(f"{z} {(where == i).sum():,}" for i, z in enumerate(ZONES)) + f" triangles, together {len(where):,}")

if __name__ == "__main__": main()
