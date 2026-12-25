"""Does everything really open, is there room in the hiding places, and can people walk? For the empty house, or for a furnished room of it.

    python live/check.py --raw WORK/raw --objects OUT/objects.json --walk live/walk.json [--own master] [ID ...]

It looks at the full shapes, before they are made simpler for the phone. Give --own for a furnished room: only that room's things are moved, but against everything that stands around them.

moving  a part cuts into something on its way. What it touches at rest is left out, and so is a brush against rough wood (fewer than 40 crossing faces). The place is where they meet
state   a shape that is only there in some states (a drawn curtain) cuts into its neighbours. What the thing itself touches at rest is left out, except for cloth
hiding  a hiding place that is not empty once its lids and doors are open, or one for a person that is too small
reach   nobody can stand near enough, or only one person can
way     less than 1 m to walk from one door to the next (0.9 m through a door)
solid   something stands where walk.json says people can walk        ground  the floor is not as high as walk.json says
Bolts are allowed to slide into the post: that is what holds the door. A thing with `by_hand` is lifted out, so only where it ends up counts.
"""
import argparse, collections, glob, json, multiprocessing as mp, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import bpy                                                                       # noqa: E402,F401  (mathutils comes with it)
import numpy as np                                                               # noqa: E402
from mathutils.bvhtree import BVHTree                                            # noqa: E402
from scipy import ndimage                                                        # noqa: E402
import plan as H                                                                 # noqa: E402

SOFT = ("house.shade", "house.stop", "tpl_", "bed_"); D = 0.05

def turn(at, axis, a):
    x, y, z = np.array(axis, float) / np.linalg.norm(axis); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); R = np.eye(4); R[:3, :3] = np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K; R[:3, 3] = np.array(at) - R[:3, :3] @ np.array(at); return R

def spin(p, at, k):
    """k (0 to 1) of the way from rest to one of `poses`: turned about the pivot, then moved. The way live.js goes."""
    x, y, z, w = p["quat"]; a = 2 * np.arctan2(np.linalg.norm((x, y, z)), w); M = turn(at, (x, y, z), (a - 2 * np.pi * (a > np.pi)) * k) if abs(np.sin(a / 2)) > 1e-6 else np.eye(4); M[:3, 3] += np.array(p["move"]) * k; return M

def way(t, k, pose=None):
    """Where a part is after k (0 to 1) of its way. pose: which one, for a part that has more than two."""
    if "poses" in t: return spin(t["poses"][pose or max(t["poses"])], t["pivot"], k)
    if "hinge" in t: return turn(t["hinge"].get("at", t["pivot"]), t["hinge"]["axis"], t["hinge"]["turn"] * k)
    M = np.eye(4); M[:3, 3] = np.array(t.get("slide", (0, 0, 0))) * k; return M

class Solid:
    def __init__(s, v, t): s.v, s.t = v, t; s.move(np.eye(4))
    def move(s, M): s.w = s.v @ M[:3, :3].T + M[:3, 3]; s.a, s.b = s.w.min(0), s.w.max(0); s.tree = None; return s
    def bvh(s): s.tree = s.tree or BVHTree.FromPolygons(s.w.tolist(), s.t.tolist()); return s.tree

def box(at, size, k=0.94):
    h = np.array(size) / 2 * k; v = np.array([np.array(at) + h * [a, b, c] for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]); return Solid(v, np.array([(0, 1, 3), (0, 3, 2), (4, 6, 7), (4, 7, 5), (0, 4, 5), (0, 5, 1), (2, 3, 7), (2, 7, 6), (0, 2, 6), (0, 6, 4), (1, 5, 7), (1, 7, 3)]))

def load(raw, near=None):
    """Every piece in its resting place. Large pieces are cut into 3 m tiles, so that a door is only held against what is near it."""
    known = json.load(open(os.path.join(raw, "things.json"))); out = {}
    for f in sorted(glob.glob(os.path.join(raw, "*.npz"))):
        n = os.path.basename(f)[:-4]
        if n.startswith(SOFT): continue
        d = np.load(f); v = np.concatenate([d["pos"] @ M[:3, :3].T + M[:3, 3] for M in d["M"]]); t = np.concatenate([d["tri"] + i * len(d["pos"]) for i in range(len(d["M"]))])
        if n in known: out[n] = Solid(v, t); continue
        c = np.floor(v[t].mean(1)[:, :2] / 3).astype(int); key = c[:, 0] * 1000 + c[:, 1]
        for k in np.unique(key): q = t[key == k]; u, inv = np.unique(q, return_inverse=True); out[f"{n}#{k}"] = Solid(v[u], inv.reshape(-1, 3))
    return out, known

def hits(m, skip=()):
    out = collections.Counter(); where = {}
    for n, s in S.items():
        if n in skip or not ((s.a < m.b).all() and (s.b > m.a).all()): continue
        q = m.bvh().overlap(s.bvh())
        if q: k = n.split("#")[0]; out[k] += len(q); where[k] = m.w[m.t[[i for i, _ in q]]].mean((0, 1)).round(2).tolist()
    return out, where

def riders(n): return [n] + [q for m, t in K.items() if t.get("on") == n and m != n and t.get("of") != n for q in riders(m)]

def moving(n):
    t = K[n]; mine = [m for m in dict.fromkeys(riders(n)) if m in S]; fam = {m for m in S if K.get(m, {}).get("of", m) == t.get("of", n)} | set(mine) | HID | {"#"}; fam |= {m for m in S if t.get("of") and K.get(m, {}).get("on") in fam}; out = []
    if "bolt" in n.rsplit(".", 1)[-1].lower(): fam |= {m for m in S if m.startswith(("walls#", "joinery"))}
    first = {}; here = {m: S[m].v for m in mine}; steps = max(4, int(abs(t["hinge"]["turn"]) / 0.13)) if "hinge" in t else 12 if "poses" in t else 4; worst = {}; ks = (0, 1) if t.get("by_hand") else np.linspace(0, 1, steps + 1)
    for i, at, pose in [(0, 0.0, None)] + [(i, at, v) for v in t.get("poses", (None,)) for i, at in enumerate(ks) if i]:
        M = way(t, at, pose)
        for m in mine:
            if m in HID: continue
            q = Solid(here[m], S[m].t).move(M); c, where = hits(q, fam)
            for k, v in c.items():
                if i == 0: first[m, k] = v
                elif v > 40 + 2 * first.get((m, k), 0) and v > worst.get(k, (0,))[0]: worst[k] = (v, f"{at:.2f}" + (f" of the way to pose {pose}" if pose else ""), where[k])
    return n, worst

def state(n):
    """A shape that is only there in some states, such as a drawn curtain or a rolled quilt: does it cut into something else?"""
    t = K[n]; own = t.get("of", n).rsplit(".", 1)[0]; fam = {m for m in S if m == n or m.startswith(own) or K.get(m, {}).get("on", "").startswith(own)} | HID; c, where = hits(S[n], fam)
    if t.get("sound") != "cloth" and t.get("of", n) != n and t["of"] in S: rest = hits(S[t["of"]], fam)[0]; c = {k: v for k, v in c.items() if k not in rest}      # what the thing itself touches at rest, such as the post a sign is cut into
    return n, {k: (v, "that state", where[k]) for k, v in c.items() if v > (400 if t.get("sound") == "cloth" else 60)}

def START(t):
    s = t.get("start"); s = s.get(t.get("state")) if isinstance(s, dict) else s
    return 1.0 if str(s) in ("open", "1") else 0.0

def hiding(o):
    bad = []; own = {p["node"] for p in o["parts"]}; leaves = {m for n in list(own) + [m for m, t in K.items() if t.get("on") in own | {o["id"]}] for m in riders(n) if n in S}; saved = {}
    for n in [n for n in K if n in S and (n in own or K[n].get("on") in own | {o["id"]}) and n not in HID]:
        t = K[n]
        if ("hinge" in t and t.get("state") == "leaf") or "slide" in t and "open" in t.get("can", []) or n.endswith(".lid"):
            for m in riders(n):
                if m in S and m not in saved: saved[m] = S[m]; S[m] = Solid(S[m].v, S[m].t).move(way(t, 1.0))
    loose = {m for m, t in K.items() if "lift" in t.get("can", [])} - {o["id"]}
    for h in o["holds"]:
        q = K.get(h.get("in"), {}); at = np.array(h["at"]) + np.array(q.get("slide", (0, 0, 0)))                # a drawer takes along what lies in it
        c, where = hits(box(at, h["size"]), HID | loose | (own if o.get("buried") else set())); c and bad.append((dict(c.most_common(4)), h["at"]))
        s = sorted(h["size"])
        if o.get("fits_a_person") and not (h["size"][2] >= 1.2 and min(h["size"][:2]) >= 0.4 or s[2] >= 1.55 and s[1] >= 0.5 and h["size"][2] >= 0.28): bad.append(("too small for a person", h["size"]))
    S.update(saved); return o["id"], bad

class Walk:
    """walk.json as a grid of 5 cm: `room` is how far each spot is from the nearest thing or edge."""
    def __init__(s, path):
        W = json.load(open(path)); q = np.array([r[:4] for r in W["walkable"]]); s.W = W; s.x0, s.y0 = q[:, 0].min() - 0.2, q[:, 1].min() - 0.2; nx, ny = int((q[:, 2].max() + 0.2 - s.x0) / D) + 1, int((q[:, 3].max() + 0.2 - s.y0) / D) + 1
        s.X, s.Y = np.meshgrid(s.x0 + np.arange(nx) * D, s.y0 + np.arange(ny) * D, indexing="ij"); m = np.zeros((nx, ny), bool)
        for a, b, c, d in q: m |= (s.X >= a - 1e-6) & (s.X <= c + 1e-6) & (s.Y >= b - 1e-6) & (s.Y <= d + 1e-6)
        for c in W["colliders"]: m &= ~(np.hypot(s.X - c["x"], s.Y - c["y"]) < c["r"] if c["t"] == "c" else (s.X > min(c["x0"], c["x1"])) & (s.X < max(c["x0"], c["x1"])) & (s.Y > min(c["y0"], c["y1"])) & (s.Y < max(c["y0"], c["y1"])))
        s.mask, s.room = m, ndimage.distance_transform_edt(m) * D
    def floor(s, x, y):
        for h in s.W["heights"]:
            a, b, c, e = h["rect"]
            if a <= x <= c and b <= y <= e: return h["z0"] + (h["z1"] - h["z0"]) * min(max((y - h["y0"]) / (h["y1"] - h["y0"]), 0), 1) if h.get("ramp") else h["z"]
        return 0.0
    def widest(s, p, q):
        """The widest way from p to q: the narrowest spot on it, in metres."""
        near = lambda p: (np.hypot(s.X - p[0], s.Y - p[1]) < 0.45); a, b = near(p), near(q); best = 0
        for w in np.arange(0.2, 0.86, 0.025):
            L, _ = ndimage.label(s.room >= w, np.ones((3, 3))); u = set(np.unique(L[a])) & set(np.unique(L[b])) - {0}
            if u: best = w
        return round(2 * best, 2)

def doors(own):
    """The middle of every door, and the spots 0.55 m before and behind it."""
    out = {}
    for k, q in H.ROOMS.items():
        f, b = sum(q["front"]) / 2, sum(q["back"]) / 2; out[f"{k} front"] = ((f, H.FRONT[0] - 0.55), (f, H.YF + 0.60), None, k); out[f"{k} back"] = ((b, H.BACK[1] + 0.50), (b, H.YB - 0.60), None, k)
    names = list(H.ROOMS)
    for i, (w, (xa, xb, into)) in enumerate(H.PARTITIONS.items()):
        if into: y = sum(H.SIDE) / 2; out[f"{w} side"] = ((xa - 0.6, y), (xb + 0.6, y), w, names[i + 1])
    return {n: v for n, v in out.items() if not own or own in v[2:]}

def ways(W, own):
    bad = []; ds = doors(own); inner = lambda v, k: v[1] if v[3] == k else v[0]
    if not own:
        for n, v in ds.items(): w = W.widest(v[0], v[1]); w < 0.9 and bad.append((f"through {n}", w))
        out = [v[0] for n, v in ds.items() if n.endswith("front")]; back = [v[0] for n, v in ds.items() if n.endswith("back")]; more = {"veranda": out, "alley": back, "yard": [(0.0, -1.6)] + [(m, H.STAGE_Y + 0.75) for m in H.STAGE_DOORS], "yard to the living room": [(0.0, -1.6), (0.0, -0.1)]}
        for n, L in more.items():
            for a, b in zip(L[:-1], L[1:]): w = W.widest(a, b); w < 1.0 and bad.append((n, w))
    for k in [own] if own else H.ROOMS:
        L = [(n, inner(v, k)) for n, v in ds.items() if k in v[2:]]
        for (n, a), (m, b) in zip(L[:-1], L[1:]): w = W.widest(a, b); print(f"   {k}: {n} to {m} {w} m"); w < 1.0 and bad.append((f"{n} to {m}", w))
    return bad

def solid(W, own):
    """Things that stand where people walk, and floors of another height. Doors, papers and what is carried do not count."""
    bad = {}; ok = W.mask & (W.room > 0.10); free = {n for n, t in K.items() if any(c in t.get("can", []) for c in ("open", "lift", "break")) or t.get("on")}; zone = [H.ROOMS[own]["x"][0], H.YF, H.ROOMS[own]["x"][1], H.YB] if own else [-99, -99, 99, 99]
    for n, s in S.items():
        if n in free or n in HID: continue
        c = s.w[s.t].mean(1); i, j = np.round((c[:, 0] - W.x0) / D).astype(int), np.round((c[:, 1] - W.y0) / D).astype(int); g = (i >= 0) & (j >= 0) & (i < ok.shape[0]) & (j < ok.shape[1]) & (c[:, 0] > zone[0]) & (c[:, 0] < zone[2]) & (c[:, 1] > zone[1]) & (c[:, 1] < zone[3]); g[g] = ok[i[g], j[g]]
        if not g.any(): continue
        z = np.array([W.floor(x, y) for x, y in c[g][:, :2]]); h = c[g][:, 2] - z; m = (h > 0.16) & (h < 1.75)
        if m.sum() > 3: k = n.split("#")[0]; bad.setdefault(k, []).append(c[g][m])
    out = []
    for k, L in bad.items():
        p = np.concatenate(L); near = ndimage.label(np.histogramdd(p[:, :2], [np.arange(-16, 16, 0.25), np.arange(-13, 11, 0.25)])[0] > 0, np.ones((3, 3)))[0]; g = near[np.digitize(p[:, 0], np.arange(-16, 16, 0.25)) - 1, np.digitize(p[:, 1], np.arange(-13, 11, 0.25)) - 1]
        out += [("solid", k, f"{(g == i).sum()} faces from {p[g == i].min(0).round(2).tolist()} to {p[g == i].max(0).round(2).tolist()}") for i in range(1, near.max() + 1)]
    flat = [s for n, s in S.items() if n not in HID and "Door" not in n]; off = collections.Counter(); ex = {}
    for x, y in [(x, y) for x, y in zip(W.X[::6, ::6][ok[::6, ::6]], W.Y[::6, ::6][ok[::6, ::6]]) if zone[0] < x < zone[2] and zone[1] < y < zone[3]]:
        z = W.floor(x, y); L = [r[3] for r in (s.bvh().ray_cast((x, y, z + 0.3), (0, 0, -1), 1.0) for s in flat if s.a[0] <= x <= s.b[0] and s.a[1] <= y <= s.b[1]) if r[3] is not None]; e = (0.3 - min(L)) if L else -9
        if abs(e) > 0.13: k = "nothing there" if e < -1 else f"{'higher' if e > 0 else 'lower'} than written"; off[k] += 1; ex.setdefault(k, (round(float(x), 2), round(float(y), 2), round(float(e), 2)))
    return out + [("ground", f"{v} spots", f"{k}, for example x, y, by {ex[k]}") for k, v in off.items() if v > 2]

def reach(W, o):
    p = np.array(o["at"]); near = (np.hypot(W.X - p[0], W.Y - p[1]) < o["reach"]) & (W.room > 0.24); xy = np.column_stack([W.X[near], W.Y[near]])
    if not len(xy): return "nobody can stand near it"
    far = np.ptp(xy, 0).max(); return "" if far >= 0.6 else f"only one person can stand near it ({far:.2f} m)"

def work(job): return globals()[job[0]](job[1])

def main():
    global S, K, HID
    ap = argparse.ArgumentParser(); a = ap.add_argument; [a(f, required=True) for f in ("--raw", "--objects", "--walk")]; a("--own", default=""); a("only", nargs="*"); o = ap.parse_args(); S, K = load(o.raw); K = {k: v for k, v in K.items() if not k.startswith(SOFT)}; HID = {n for n, t in K.items() if t.get("hidden")}; L = json.load(open(o.objects))["objects"]; mine = lambda n: (not o.own or n.split(".")[0] == o.own) and (not o.only or any(k in n for k in o.only)); bad = 0
    def say(kind, name, what): nonlocal bad; bad += 1; print(f"{kind:7s} {name:42s} {what}", flush=True)
    for n, t in K.items():
        q = str((t.get("start") or {}).get("pose") if isinstance(t.get("start"), dict) else t.get("start"))
        if (q in t["poses"]) if "poses" in t else START(t): [S[m].move(way(t, 1.0, q)) for m in riders(n) if m in S]                 # what is open when the night begins
    [s.bvh() for s in S.values()]; jobs = [("moving", n) for n, t in K.items() if n in S and any(k in t for k in ("hinge", "slide", "poses")) and mine(n)] + [("state", n) for n in sorted(HID) if n in S and mine(n) and not n.endswith("torn")] + [("hiding", q) for q in L if q.get("holds") and mine(q["id"])]
    with mp.get_context("fork").Pool(4) as pool:
        for (kind, _), (name, found) in zip(jobs, pool.imap(work, jobs, chunksize=2)):
            if kind != "hiding": [say(kind, name, f"{k}: {v[0]} faces at {v[1]}{" of the way" if kind == "moving" and "pose" not in str(v[1]) else ""}, near {v[2]}") for k, v in sorted(found.items(), key=lambda q: -q[1][0])[:4]]
            else: [say(kind, name, f"{b[0]} at {b[1]}") for b in found]
    W = Walk(o.walk); up = lambda q: q["at"][2] > 3.2
    for q in L: (r := "" if not mine(q["id"]) or up(q) or not q["can"] else reach(W, q)) and say("reach", q["id"], r)
    if not o.only: [say("way", n, f"{w} m") for n, w in ways(W, o.own)]; [say(*q) for q in solid(W, o.own)]
    print(f"{len(jobs)} movements and hiding places, {sum(mine(q['id']) for q in L)} things looked at: {bad} to look at"); return bad

if __name__ == "__main__": main()
