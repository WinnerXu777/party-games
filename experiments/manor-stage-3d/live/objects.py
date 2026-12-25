"""The list of things in the courtyard for the game, in the format of docs/manor-horror/objects.md.

    python objects.py --room room.npz --raw RAW --walk ../walk.json --out objects.json

Everything comes from the model itself: the things that move from mesh.py, and clear pieces of wall, floor and furniture, and places to put something down, found by
looking at them from where a visitor can stand. `light` says where a flame burns, how strong it is for room.others() and how bright the thing itself gets, for part.glow(). A name with one more word than its owner (stage.chestW.lid) is a part of it. What can be carried off by itself
(stage.judge.seal) is a thing of its own. stage.broken.* are spare sets of shards: move one to the spot where a cup, a plate or a pot breaks.
"""
import argparse, json, os
import numpy as np
from embreex.rtcore_scene import EmbreeScene
from embreex.mesh_construction import TriangleMesh
PART = ("lid", "hollow", "broken", "strings", "cloth")
STATE = {"open": "leaf", "move": "pose", "light": "flame", "break": "whole", "lift": "place"}; START = {"leaf": "shut", "pose": "0", "flame": "out", "whole": "whole", "place": "home"}
SHARDS = {"cup": "cup", "plate": "plate", "teapot": "pot", "brushes": "pot"}
WORDS = {"teapot": ["teapot", "茶壶"], "cup": ["tea cup", "茶杯"], "plate": ["plate", "碟子"]}
r3 = lambda v: [round(float(x), 3) for x in v]
last = lambda i: i.split(".")[-1].rstrip("0123456789")


class Place:
    """The finished room as rays see it, and where a visitor can walk."""
    def __init__(self, d, walk):
        self.sc = EmbreeScene(); TriangleMesh(self.sc, d["solidV"][d["solidT"]].astype(np.float32)); self.part = d["solidP"].astype(int); self.W = json.load(open(walk))

    def ray(self, o, n, far=1e9):
        """How far it is from each point along n, and which thing (0 = the building) is there."""
        o = np.atleast_2d(np.asarray(o, np.float32)); h = self.sc.run(o, np.tile(np.asarray(n, np.float32), (len(o), 1)), output=1); ok = h["primID"] >= 0
        return np.where(ok, h["tfar"], 1e9), np.where(ok, self.part[np.maximum(h["primID"], 0)], -1)

    def floor(self, x, y):
        for h in self.W["heights"]:
            a, b, c, e = h["rect"]
            if a <= x <= c and b <= y <= e: return h["z0"] + (h["z1"] - h["z0"]) * min(max((y - h["y0"]) / (h["y1"] - h["y0"]), 0), 1) if h.get("ramp") else h["z"]
        return 0.0

    def free(self, x, y, m=0.3):
        """Somebody m wide can stand here."""
        def hit(c):
            if c["t"] == "c": return np.hypot(x - c["x"], y - c["y"]) < c["r"] + m
            return min(c["x0"], c["x1"]) - m < x < max(c["x0"], c["x1"]) + m and min(c["y0"], c["y1"]) - m < y < max(c["y0"], c["y1"]) + m
        return any(a + m <= x <= c - m and b + m <= y <= e - m for a, b, c, e in self.W["walkable"]) and not any(hit(c) for c in self.W["colliders"])

    def clear(self, at, n, size, away=0.5, tol=0.05, only=None, share=1.0):
        """The piece of size (across, up) round `at` is flat, and nothing stands within `away` in front of it. only: it all belongs to this thing. share: how much of it has to be so."""
        n = np.asarray(n, float); u, v = (np.array([1.0, 0, 0]), np.array([0, 1.0, 0])) if abs(n[2]) > 0.9 else (np.array([-n[1], n[0], 0]), np.array([0, 0, 1.0]))
        a, b = np.meshgrid(np.linspace(-.5, .5, 9), np.linspace(-.5, .5, 7)); p = np.asarray(at) + a.reshape(-1, 1) * size[0] * u + b.reshape(-1, 1) * size[1] * v; t, k = self.ray(p + n * away, -n)
        return ((np.abs(t - away) < tol) & (True if only is None else k == only)).mean() >= share


def walls(P):
    """Clear pieces of wall of at least 1 x 0.6 m, 0.9 to 1.9 m above the floor, that somebody can stand in front of. The bigger ones win where two overlap."""
    found = []
    for x in np.arange(-10, 10.1, 0.25):
        for y in np.arange(-11, 11, 0.25):
            if not P.free(x, y, 0.25): continue
            z = P.floor(x, y) + 1.3
            for n in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                n = np.array([*n, 0.0]); t, k = P.ray([(x, y, z)], -n)
                if not 0.4 < t[0] < 2.6 or k[0] != 0: continue
                at = np.array([x, y, z]) - n * t[0]
                for dz in (0, -0.2, 0.2, -0.4, 0.4, 0.6):
                    size = next((s for s in ((2.0, 1.2), (1.6, 1.0), (1.4, 0.8), (1.0, 0.9), (1.0, 0.6)) if P.clear(at + [0, 0, dz], n, s, only=0)), None)
                    if size: found.append((size[0] * size[1], at + [0, 0, dz], n, size))
    keep = []
    for area, at, n, size in sorted(found, key=lambda f: -f[0]):
        if all(m @ n < 0.5 or abs((q - at) @ n) > 0.3 or np.linalg.norm(np.cross(n, q - at)[:2]) > (s[1] + size[1]) / 2 or abs(np.cross(n, q - at)[2]) > (s[0] + size[0]) / 2 for _, q, m, s in keep): keep.append((area, at, n, size))
    return [dict(at=r3(at), normal=r3(n), size=list(size)) for _, at, n, size in sorted(keep, key=lambda f: (round(f[1][1]), f[1][0]))]


def floors(P):
    out = []
    for y in np.arange(-10.0, 10.2, 1.0):
        for x in np.arange(-9.6, 9.7, 1.2):
            z = P.floor(x, y); q = np.array([x, y, z])
            if P.free(x, y, 0.35) and P.clear(q, (0, 0, 1), (1.0, 0.7), only=0) and all(np.abs(q - o["at"])[:2].max() > 1.5 or abs(z - o["at"][2]) > 0.2 for o in out): out.append(dict(at=r3(q), normal=[0, 0, 1], size=[1.0, 0.7]))
    return out


def faces(P, k, p, tol=0.025, share=1.0):
    """Where writing can appear on a thing: its flat sides, as large as they are clear. A second look with a lower share finds folded cloth, and table tops with cups on them."""
    lo, hi = np.array(p["lo"]), np.array(p["hi"]); mid = (lo + hi) / 2; size = hi - lo; out = []
    for ax, sg in ((2, 1), (0, 1), (0, -1), (1, 1), (1, -1)):
        n = np.zeros(3); n[ax] = sg; s = (size[0], size[1]) if ax == 2 else (size[1 - ax], size[2]); best = None
        for fx, fy in ((0, 0), (0, -.25), (0, .25), (-.25, 0), (.25, 0), (-.3, -.3), (.3, -.3), (-.3, .3), (.3, .3)):
            for w in (0.94, 0.75, 0.5, 0.3):
                for h in (0.94, 0.75, 0.5, 0.3):
                    q = mid.copy(); q[0 if ax == 2 else 1 - ax] += fx * s[0]; q[1 if ax == 2 else 2] += fy * s[1]
                    if s[0] * w < 0.18 or s[1] * h < 0.18 or abs(fy) + h / 2 > 0.5 or abs(fx) + w / 2 > 0.5 or best and best[0] >= w * h: continue
                    t, who = P.ray([q + n * (size[ax] / 2 + 0.5)], -n)
                    if who[0] != k: continue
                    at = q + n * (size[ax] / 2 + 0.5 - t[0])
                    if P.clear(at, n, (s[0] * w, s[1] * h), 0.03 if share == 1 else 0.3, tol, k, share): best = (w * h, at, (s[0] * w, s[1] * h))
        if best: out.append(dict(at=r3(best[1]), normal=r3(n), size=r3(best[2])))
    return out


def spots(P, k, p, most=4):
    """Free places on top of a thing for something carried, 0.2 m across and 0.35 m high."""
    lo, hi = np.array(p["lo"]), np.array(p["hi"]); out = []
    for x in np.arange(lo[0] + 0.12, hi[0] - 0.11, 0.04):
        for y in np.arange(lo[1] + 0.12, hi[1] - 0.11, 0.04):
            q = np.array([x, y, 0]); t, who = P.ray([(x, y, hi[2] + 0.35)], (0, 0, -1)); q[2] = hi[2] + 0.35 - t[0]
            if who[0] == k and q[2] > lo[2] + 0.3 and P.clear(q, (0, 0, 1), (0.2, 0.2), 0.35, 0.015, only=k) and all(np.linalg.norm(q - o) > 0.34 for o in out): out.append(q)
    return [r3(o) for o in out[:: max(1, len(out) // most)][:most]]


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--room", "--raw", "--walk", "--out")]; o = ap.parse_args(); d = np.load(o.room); P = Place(d, o.walk); known = json.load(open(os.path.join(o.raw, "things.json")))
    parts = [dict(p, k=i + 1, **{a: b for a, b in known.get(p["id"], {}).items() if a not in p}) for i, p in enumerate(json.loads(str(d["parts"])))]; objects = {}

    def node(p):
        states = [STATE[c] for c in p.get("can", []) if c in STATE]; q = dict(node=p["id"], state=p.get("state") or (states or ["pose"])[0])
        if "hinge" in p: h = p["hinge"]; q.update(hinge=r3(h.get("at") or p["pivot"]), axis=r3(h["axis"]), turn=round(h["turn"], 3), ms=900)
        elif "slide" in p: q.update(slide=p["slide"], ms=900)
        if "shown" in p: q["shown"] = p["shown"]
        return q

    spare = [p for p in parts if p["id"].startswith("stage.broken.")]; parts = [p for p in parts if p not in spare]
    for p in sorted(parts, key=lambda p: last(p["id"]) in PART):
        lo, hi = np.array(p["lo"]), np.array(p["hi"]); own = p["id"].rsplit(".", 1)[0]; can = [STATE[c] for c in p.get("can", []) if c in STATE]
        look = [] if "mark" not in p.get("can", []) or p.get("hidden") else faces(P, p["k"], p) or faces(P, p["k"], p, 0.09, 0.7)
        if not look: p["can"] = [c for c in p.get("can", []) if c != "mark"]                  # a frame or a leg has no room for writing
        if last(p["id"]) in PART and own in objects:
            x = objects[own]; x.update(dict(faces_for_marks=x.get("faces_for_marks", []) + look) if look else {}); x["parts"].append(node(p)); x["can"] += [c for c in p.get("can", []) if c not in x["can"]]; x["start"].update({s: START[s] for s in can if s not in x["start"]}); continue
        mid = (lo + hi) / 2; x = dict(id=p["id"], name=p.get("name") or WORDS.get(last(p["id"]), ["thing", "物件"]), at=r3([*mid[:2], hi[2]]), size=r3(hi - lo), reach=1.8, can=list(p.get("can", [])), start={s: START[s] for s in can}, sound=p.get("sound", "wood"), parts=[node(p)])
        if "light" in x["can"]: candle = "candle" in p["id"]; x["light"] = dict(at=r3([*mid[:2], hi[2] - 0.02 if candle else mid[2]]), strength=0.12 if candle else 0.45, glow=0.5)
        if "on" in p: x["on"] = p["on"]
        if "holds" in p: x["holds"] = p["holds"]; x.update(dict(fits_a_person=True) if any(h["size"][2] >= 0.65 and max(h["size"][:2]) >= 0.85 or min(h["size"][:2]) >= 0.24 and h["size"][2] >= 1.2 for h in p["holds"]) else {})
        if "break" in x["can"] and last(p["id"]) in SHARDS: kind = SHARDS[last(p["id"])]; x["parts"][0]["shown"] = ["whole"]; x["shards"] = [q["id"] for q in spare if last(q["id"]) == kind and q["mat"] == p["mat"]]
        if look: x["faces_for_marks"] = look
        if x["size"][2] > 0.3 and min(x["size"][:2]) > 0.26 and last(p["id"]) not in ("lantern", "palaceLantern", "stoneLantern") and (s := spots(P, p["k"], p)): short = p["id"].split(".", 1)[1]; x["spots"] = {f"{short}.{i + 1}": q for i, q in enumerate(s)}
        objects[p["id"]] = x
    for x in objects.values():                                      # what lies on a lid has to come off before it opens
        for q in objects.values():
            if q.get("on", "").rsplit(".", 1)[0] == x["id"] and last(q["on"]) in PART: x["needs"] = {"open": {q["id"]: "moved"}}; q["can"] += [c for c in ["move"] if c not in q["can"]]; q["start"]["place"] = "home"
    for kind, zh, L in (("wall", "墙", walls(P)), ("floor", "地面", floors(P))):
        for i, f in enumerate(L): objects[f"stage.{kind}{i + 1}"] = dict(id=f"stage.{kind}{i + 1}", name=[kind, zh], at=f["at"], size=f["size"] + [0], reach=2.0, can=["mark"], start={}, sound="stone", parts=[], faces_for_marks=[f])
    L = list(objects.values()); head = dict(room="stage", name=["Opera Stage", "戏台"], units="metres, x east, y north, z up, as in walk.json", place=dict(location=[0, 0, 0], rotation_z_degrees=0), shards="spare broken pieces, hidden until the game moves a set to where the thing broke", spare=[dict(node=p["id"], at=r3(p["pivot"])) for p in spare])
    open(o.out, "w").write(json.dumps(head, ensure_ascii=False)[:-1] + ',\n"objects": [\n' + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in L) + "\n]}\n")
    print(len(L), "things,", sum(len(x["parts"]) for x in L), "moving parts;", {c: sum(c in x["can"] for x in L) for c in ("open", "search", "lift", "move", "break", "light", "read", "mark", "strike")}, "| hiding places", sum("holds" in x for x in L), "| fits a person", [x["id"] for x in L if x.get("fits_a_person")], "| spots", sum(len(x.get("spots", {})) for x in L), "| walls", sum(x["id"].startswith("stage.wall") for x in L), "floors", sum(x["id"].startswith("stage.floor") for x in L), "| faces on things", sum(len(x.get("faces_for_marks", [])) for x in L if x["parts"]))


if __name__ == "__main__": main()
