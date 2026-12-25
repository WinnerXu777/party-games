"""From the exported pieces to the files a phone loads, with the shared tools (mesh.py, bake.py, pack.py) and two things a cave needs.

    python live/make.py --tools T --raw RAW --tex TEX --node NODE --work WORK --out DATA [--from mesh|bake|pack]

Which stones can be seen is found by looking round from every spot, because here most of the room is hidden from most places and the shared search would leave holes. And the hiding places in the rock are made dark
with depth: a lantern would light them as brightly as the wall in front, and they would not be seen as holes. (ROOMS.md, rule 8)
"""
import argparse, json, multiprocessing as mp, os, subprocess, sys, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.dirname(os.path.dirname(HERE))]


def eyes(walk, n, seed):
    """n places for somebody's eyes, 0.7 to 2.0 m above the ground they stand on."""
    r = np.random.default_rng(seed); w = json.load(open(walk)); R = np.array([[*q, 0][:5] for q in w["walkable"]], float); a = np.maximum((R[:, 2] - R[:, 0] - 0.2) * (R[:, 3] - R[:, 1] - 0.2), 0.02); q = R[r.choice(len(R), n, p=a / a.sum())]; p = np.column_stack([q[:, 0] + 0.1 + r.random(n) * (q[:, 2] - q[:, 0] - 0.2), q[:, 1] + 0.1 + r.random(n) * (q[:, 3] - q[:, 1] - 0.2), 0.7 + 1.3 * r.random(n) + q[:, 4]])
    for h in w["heights"]: b = h["rect"]; p[(p[:, 0] >= b[0]) & (p[:, 0] <= b[2]) & (p[:, 1] >= b[1]) & (p[:, 1] <= b[3]), 2] += h["z"]
    return p.astype(np.float32)

def look(job):
    from embreex.rtcore_scene import EmbreeScene; from embreex.mesh_construction import TriangleMesh
    walk, seed, spots, rounds = job; r = np.random.default_rng(seed); sc = EmbreeScene(); TriangleMesh(sc, SOUP); vis = np.zeros(len(SOUP), bool)
    for p in eyes(walk, spots, seed): d = r.normal(size=(40000, 3)).astype(np.float32); h = sc.run(np.tile(p, (len(d), 1)), d); vis[h[h >= 0]] = True
    for k in range(rounds):                                         # then straight at what has not been seen yet
        i = np.flatnonzero(~vis); b = r.dirichlet((1, 1, 1), len(i))[:, :, None]; p = (SOUP[i] * b).sum(1); e = eyes(walk, len(i), seed * 977 + k); d = p - e; l = np.linalg.norm(d, axis=1); h = sc.run(e, (d / l[:, None]).astype(np.float32), (l * 1.001 + 0.002).astype(np.float32)); vis[i[h == i]] = True
    return vis

def seen(V, T, walk, rounds=0, facing=None):
    global SOUP
    if facing is not None: return SHARED(V, T, walk, rounds, facing)
    t = time.time(); SOUP = V[T].astype(np.float32); n = os.cpu_count() or 4
    with mp.get_context("fork").Pool(n) as pool: vis = np.any(pool.map(look, [(walk, 11 + i, 2400 // n, 110) for i in range(n)]), 0)
    touched = np.zeros(len(V), bool); touched[T[vis].ravel()] = True; out = vis | (touched[T].sum(1) >= 2); print(f"looked round in {time.time() - t:.0f}s: {vis.sum():,} triangles seen, {out.sum():,} with their neighbours", flush=True); return out

def pocket(v):
    """How deep inside a hiding place in the rock a point lies, 0 to 1."""
    from rockery_grotto import rock
    best = np.zeros(len(v), np.float32)
    for k in rock.HOLLOWS: p, u = rock.hollow(k); q = v - p; out = q @ u; side = np.abs(q[:, 0] * u[1] - q[:, 1] * u[0]); h = q[:, 2]; t = np.clip((0.02 - out) / 0.30, 0, 1); best = np.maximum(best, t * t * (3 - 2 * t) * (side < 0.40) * (h > -0.12) * (h < 0.60) * (out > -0.75))
    return best

def deepen(room):
    d = dict(np.load(room)); k = pocket(d["pos"]) * (d["part"] == 0); d["ao"] = (d["ao"] * (1 - 0.9 * k)).astype(np.float32); np.savez(room, **d); print(f"{(k > 0.2).sum():,} points lie inside hiding places")


def main():
    global SHARED
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--tools", "--raw", "--tex", "--node", "--work", "--out")]; ap.add_argument("--from", dest="start", default="mesh"); o = ap.parse_args(); steps = ["mesh", "bake", "pack"]; do = steps[steps.index(o.start):]; os.makedirs(o.work, exist_ok=True); room = os.path.join(o.work, "room.npz"); shaped = os.path.join(o.work, "shape.npz"); mats = os.path.join(o.tex, "materials.json"); at = lambda n: os.path.join(HERE, n); tool = lambda n, *a: subprocess.run([sys.executable, os.path.join(o.tools, n), *a], check=True)
    if "mesh" in do:
        sys.path.insert(0, os.path.abspath(o.tools)); import mesh
        SHARED = mesh.seen; mesh.seen = seen; sys.argv = ["mesh.py", "--raw", o.raw, "--tex", o.tex, "--rules", os.path.join(o.raw, "rules.json"), "--node", os.path.abspath(o.node), "--walk", os.path.join(o.raw, "eyes.json"), "--parts", os.path.join(o.raw, "parts.json"), "--materials", mats, "--out", shaped]; mesh.main()
    if "bake" in do:
        os.path.exists(room) and os.remove(room); d = dict(np.load(shaped)); np.savez(room, **d); tool("bake.py", "ao", "--room", room, "--far", "0.8"); deepen(room); json.dump([], open(os.path.join(o.work, "lights.json"), "w")); tool("bake.py", "light", "--room", room, "--set", "moon", "--look", at("moon.json"), "--lights", os.path.join(o.work, "lights.json"), "--tex", o.tex, "--materials", mats)
    tool("pack.py", "--room", room, "--tex", o.tex, "--node", os.path.abspath(o.node), "--out", o.out, "--sets", "moon", "--materials", mats, "--about", at("about.json"))


if __name__ == "__main__": main()
