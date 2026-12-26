"""The list of things for the game, in the format of docs/manor-horror/objects.md, for the outside of the house or for one room.

    python live/things.py --room WORK/baked.npz --raw WORK/raw --walk WORK/walk.json --zone lady --about WORK/about_lady.json --out objects.json

phone.py runs it. Everything comes from the model: what `Builder.part` was told about a thing, and faces for writing, places to put something down and clear pieces of wall and floor, found by looking at them from where somebody can stand. Parts with the
same `of` make one thing. The measuring itself is the courtyard's (../../../live/objects.py). A room's list has its doors and windows (house.lady.*) and its furniture (lady.*).
"""
import argparse, json, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(HERE, "..", "..", "..", "live"), os.path.dirname(HERE), HERE]
import plan as H                                                                # noqa: E402
from objects import STATE, Place, faces, r3, spots                       # noqa: E402
from phone import starts, zone_of                                                       # noqa: E402

ROOM = {k: [q["x"][0], H.YF, q["x"][1], H.YB] for k, q in H.ROOMS.items()}
OUT = dict(veranda=[-14.6, -1.0, 14.6, H.YF], alley=[-14.5, H.YB, 14.5, 8.9], yard=[-4.0, -11.6, 4.0, -1.0])
SAME = ("needs", "covers", "values", "on", "locks", "lets_see_through", "marks_on", "note", "home", "shards", "light", "blocks", "loud", "buried")
SAY = dict(veranda="veranda", alley="alley", yard="yard", **{k: q["name"][0] for k, q in H.ROOMS.items()}); ZH = dict(veranda="檐廊", alley="备弄", yard="后院", **{k: q["name"][1] for k, q in H.ROOMS.items()})

def walls(P, box):
    """Clear pieces of wall of at least 1 x 0.6 m, 0.9 to 1.9 m above the floor, that somebody can stand in front of."""
    found, keep = [], []
    for x in np.arange(box[0] + 0.3, box[2] - 0.2, 0.25):
        for y in np.arange(box[1] + 0.3, box[3] - 0.2, 0.2):
            if not P.free(x, y, 0.22): continue
            z = P.floor(x, y) + 1.3
            for n in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                n = np.array([*n, 0.0]); t, k = P.ray([(x, y, z)], -n)
                if not 0.3 < t[0] < 2.2 or k[0] != 0: continue
                at = np.array([x, y, z]) - n * t[0]
                for dz in (0, -0.2, 0.2, -0.4, 0.4, 0.6):
                    size = next((s for s in ((2.0, 1.2), (1.6, 1.0), (1.4, 0.8), (1.0, 0.9), (1.0, 0.6)) if P.clear(at + [0, 0, dz], n, s, min(0.5, t[0] - 0.02), only=0)), None)
                    if size: found.append((size[0] * size[1], at + [0, 0, dz], n, size))
    for area, at, n, size in sorted(found, key=lambda f: -f[0]):
        if all(m @ n < 0.5 or abs((q - at) @ n) > 0.3 or np.linalg.norm(np.cross(n, q - at)[:2]) > (s[1] + size[1]) / 2 or abs(np.cross(n, q - at)[2]) > (s[0] + size[0]) / 2 for _, q, m, s in keep): keep.append((area, at, n, size))
    return [dict(at=r3(at), normal=r3(n), size=list(size)) for _, at, n, size in sorted(keep, key=lambda f: (round(f[1][1]), f[1][0]))]

def floors(P, box, gap=2.0):
    out = []
    for y in np.arange(box[1] + 0.55, box[3] - 0.5, 0.5):
        for x in np.arange(box[0] + 0.7, box[2] - 0.6, 0.6):
            z = P.floor(x, y); q = np.array([x, y, z])
            if P.free(x, y, 0.35) and P.clear(q, (0, 0, 1), (1.0, 0.7), only=0) and all(np.abs(q - o["at"])[:2].max() > gap or abs(z - o["at"][2]) > 0.2 for o in out): out.append(dict(at=r3(q), normal=[0, 0, 1], size=[1.0, 0.7]))
    return out

def node(p):
    states = [STATE[c] for c in p.get("can", []) if c in STATE]; q = dict(node=p["id"], state=p.get("state") or (states or ["pose"])[0])
    if "hinge" in p: h = p["hinge"]; q.update(hinge=r3(h.get("at") or p["pivot"]), axis=r3(h["axis"]), turn=round(h["turn"], 3), ms=p.get("ms", 900))
    elif "slide" in p: q.update(slide=r3(p["slide"]), ms=p.get("ms", 900))
    elif "poses" in p: q.update(poses={v: dict(at=r3([a + b for a, b in zip(p["pivot"], w["move"])]), quat=[round(x, 4) for x in w["quat"]]) for v, w in p["poses"].items()}, ms=p.get("ms", 900))      # as in the Ancestral Hall: where its node stands and how it is turned
    q.update({k: p[k] for k in ("shown", "on", "gaze", "runs") if k in p and (k != "on" or p.get("of", p["id"]) != p["id"])}); return q

def main():
    ap = argparse.ArgumentParser(); a = ap.add_argument; [a(f, required=True) for f in ("--room", "--raw", "--walk", "--out")]; a("--zone", default="outside"); a("--about"); o = ap.parse_args(); d = np.load(o.room); P = Place(d, o.walk); zone = o.zone; known = json.load(open(os.path.join(o.raw, "things.json"))); about = json.load(open(o.about)) if o.about and os.path.exists(o.about) else {}
    parts = [dict(p, k=i + 1, **{a: b for a, b in known.get(p["id"], {}).items() if a not in p}) for i, p in enumerate(json.loads(str(d["parts"])))]; parts = [p for p in parts if zone in ("whole", zone_of(p["id"])) and not p["id"].startswith(("house.shade", "house.stop."))]; groups, objects = {}, {}
    for p in parts: groups.setdefault(p.get("of", p["id"]), []).append(dict(known[p["id"]], **{k: v for k, v in p.items() if k != "start"}))
    for id, L in groups.items():
        L.sort(key=lambda p: (bool(p.get("hidden")), p["id"] != id)); seen = [p for p in L if not p.get("hidden")] or L; lo, hi = np.min([p["lo"] for p in seen], 0), np.max([p["hi"] for p in seen], 0); mid = (lo + hi) / 2; can, start, look, holds = [], starts([known[p["id"]] for p in L]), [], []; tall = hi[2] - lo[2] > 1.0
        for p in L:
            c = list(p.get("can", [])); f = (faces(P, p["k"], p) or faces(P, p["k"], p, 0.09, 0.7)) if "mark" in c and not p.get("hidden") else []
            if "mark" in c and not f and not p.get("hidden"): c.remove("mark")                                             # a frame or a leg has no room for writing
            look += [dict(q, part=p["id"]) if len(L) > 1 else q for q in f]; can += [q for q in c if q not in can]
            for h in p.get("holds", []): h = dict(h, **({"in": p["id"]} if p.get("state") == "leaf" and "slide" in p else {})); h in holds or holds.append(h)      # what lies in a drawer comes out with it
        x = dict(id=id, name=next((p["name"] for p in L if "name" in p), ["thing", "物件"]), at=r3([*mid[:2], min(hi[2], lo[2] + 1.25) if tall else hi[2]]), size=r3(hi - lo), reach=next((p["reach"] for p in L if "reach" in p), 1.8), can=can, start=start, sound=next((p["sound"] for p in L if "sound" in p), "wood"), parts=[node(p) for p in L])
        for k in SAME: v = next((p[k] for p in L if k in p), None); v is not None and x.update({k: v})
        if "light" in can and "light" not in x: x["light"] = dict(at=r3([*mid[:2], hi[2] - 0.02]), strength=0.12, glow=0.5)
        if holds: x["holds"] = holds
        if any(p.get("fits_a_person") for p in L): x["fits_a_person"] = True
        if "leaf" in start and tall and "fits_a_person" not in x and any(P.free((p["lo"][0] + p["hi"][0]) / 2 + e, (p["lo"][1] + p["hi"][1]) / 2 + g, 0) for p in L for e, g in ((0, 0), (0.45, 0), (-0.45, 0), (0, 0.45), (0, -0.45))) and any("hinge" in p for p in L): x["blocks"] = dict(shut=True, open=False)
        if look: x["faces_for_marks"] = look
        put = [q for p in L if not p.get("hidden") and p["hi"][2] - p["lo"][2] > 0.3 and min(p["hi"][0] - p["lo"][0], p["hi"][1] - p["lo"][1]) > 0.26 and "leaf" != p.get("state") for q in spots(P, p["k"], p)] + [q for p in L if p["id"].endswith(".lid") and p.get("state") == "leaf" for q in spots(P, p["k"], dict(p, lo=[*p["lo"][:2], p["lo"][2] - 1]))]
        if put: short = id.split(".", 1)[1]; x["spots"] = {f"{short}.{i + 1}": q for i, q in enumerate(put[:4])}
        for p in L: "places" in p and x.setdefault("spots", {}).update({k: r3(q) for k, q in p["places"].items()})         # too small to be found, or meant for one thing only
        objects[id] = x
    for x in list(objects.values()):                                          # a bolted door does not open
        if x.get("locks") in objects: door = objects[x["locks"]]; door["needs"] = {**door.get("needs", {}), "open": {**door.get("needs", {}).get("open", {}), x["id"]: "0"}}
    zones = {**ROOM, **OUT} if zone == "whole" else OUT if zone == "outside" else {zone: ROOM[zone]} if zone in ROOM else {}; count = {}
    for z, box in zones.items():
        for kind, zh, L in (("wall", "墙", walls(P, box)), ("floor", "地面", floors(P, box, 2.9 if z in OUT else 2.0))):
            count[z, kind] = len(L)
            for i, f in enumerate(L): id = f"house.{z}.{kind}{i + 1}"; objects[id] = dict(id=id, name=[f"{kind} of the {SAY[z]}", ZH[z] + zh], at=f["at"], size=f["size"] + [0], reach=2.0, can=["mark"], start={}, sound="stone", parts=[], faces_for_marks=[f])
    L = list(objects.values()); head = dict(room=zone, name=H.ROOMS[zone]["name"] if zone in H.ROOMS else ["family house", "内宅"], units="metres, x east, y north, z up, from the middle of the family house's front, as in walk.json", place=H.PLACE)
    if "dark_corners" in about: head["dark_corners"] = about["dark_corners"]
    open(o.out, "w").write(json.dumps(head, ensure_ascii=False)[:-1] + ',\n"objects": [\n' + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in L) + "\n]}\n")
    print(len(L), "things,", sum(len(x["parts"]) for x in L), "moving parts;", {c: sum(c in x["can"] for x in L) for c in ("open", "search", "lift", "move", "break", "light", "read", "mark", "strike")}); print("walls and floors to write on:", {f"{z} {k}": n for (z, k), n in count.items()})
    print("hiding places", sum("holds" in x for x in L), "| fits a person", [x["id"] for x in L if x.get("fits_a_person")], "| spots", sum(len(x.get("spots", {})) for x in L), "| dark corners", len(head.get("dark_corners", [])), "| faces on things", sum(len(x.get("faces_for_marks", [])) for x in L if x["parts"]))

if __name__ == "__main__": main()
