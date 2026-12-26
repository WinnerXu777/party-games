"""objects.json for the game: the list of the full model, with the parts of the phone version. Also doors.json, and the comparison of the two lists.

    python things.py --room WORK/baked.npz --raw WORK/raw --full OUT/objects.json --walk live/walk.json --out DIR

The list of ../counting_house is complete and was measured from the model, so nothing is measured again: names, hiding places, faces for writing and spots are taken over. New are the names of the fields that all rooms share (docs/manor-horror/objects.md): `start` for each state, `needs` for
blocked_while, `covers` for hides, `shown`, `poses` as the hall and the family house write them, and the walls, spots and dark corners in the places where the game looks for them.
"""
import argparse, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, "..", "family_house", "live")]
import numpy as np
import plan                                                                       # noqa: E402
r3 = lambda v: [round(float(x), 3) + 0.0 for x in v]
SAY = {"south_wall_east": ["wall by the front door", "前墙"], "east_wall_public": ["east wall, public side", "东墙"], "west_wall_public": ["west wall, by the ladder", "西墙"], "partition_public": ["boards beside the counter gate", "柜台板壁"], "partition_clerks": ["back of the boards beside the gate", "板壁背面"], "east_wall_by_the_back_door": ["wall by the back door", "后门边的墙"], "counter_front": ["front of the counter", "柜台正面"], "floor_behind_the_clerks": ["floor behind the clerks", "账桌后的地面"]}
SPOT = {"table": "counting.clerks_table", "head_desk": "counting.head_desk", "bench": "counting.bench", "counter": "counting.counter", "strongbox_top": "counting.strongbox", "empty_shelf": "counting.ledger_shelves", "balance": "counting.balance", **{f"loft_trunk_{i}": f"counting.loft_trunk_{i}" for i in range(1, 6)}}
FLOOR = ["floor of the counting house", "账房地面"]

def node(p):
    q = dict(node=p["id"], state=p.get("state", "pose"))
    if "hinge" in p: h = p["hinge"]; q.update(hinge=r3(h["at"]), axis=r3(h["axis"]), turn=round(h["turn"], 3))
    if "slide" in p: q["slide"] = r3(p["slide"])
    if "poses" in p: q["poses"] = {k: dict(at=r3(np.add(p["pivot"], w["move"])), quat=[round(x, 4) for x in w["quat"]]) for k, w in p["poses"].items()}
    if any(k in q for k in ("hinge", "slide", "poses")): q["ms"] = p.get("ms", 900)
    if "shown" in p: q["shown"] = p["shown"]
    return q

def main():
    ap = argparse.ArgumentParser(); a = ap.add_argument; [a(f, required=True) for f in ("--room", "--raw", "--full", "--walk", "--out")]; o = ap.parse_args(); full = json.load(open(o.full)); known = json.load(open(os.path.join(o.raw, "things.json"))); of = {}
    for p in json.loads(str(np.load(o.room)["parts"])): of.setdefault(p["of"], []).append({**known[p["id"]], **p})
    out = {}
    for t in full["objects"]:
        L = sorted(of.get(t["id"], []), key=lambda p: (bool(p.get("hidden")), p["id"] != t["id"])); x = {k: t[k] for k in ("id", "name", "at", "size", "reach", "can")}; x["start"] = L[0]["start"] if L else {}; x["sound"] = t["sound"]; x["parts"] = [node(p) for p in L]
        x.update({k: t[k] for k in ("on", "holds", "faces_for_marks", "blocks", "buried", "beads", "at_wall") if t.get(k)})
        if "beads" in x: x["beads"] = dict(x["beads"], fixed=True)                                           # the phone's beads are one piece with the frame
        if t.get("hides"): x["covers"] = t["hides"]
        if t.get("blocked_while"): x["needs"] = {"open": {k: {"open": "shut", "shut": "open"}[v] for k, v in t["blocked_while"].items()}}
        if t["id"] in plan.NEEDS: x["needs"] = {**x.get("needs", {}), **plan.NEEDS[t["id"]]}
        if t["id"] in plan.HOLDS: x["holds"] = [{**x["holds"][0], **plan.HOLDS[t["id"]]}, *x["holds"][1:]]
        if t.get("poses"): x["values"] = {str(i): v for i, v in enumerate(t["poses"])}
        if t.get("hides_a_person"): x["fits_a_person"] = True
        if t.get("lamp_at"): x["light"] = dict(at=r3(t["lamp_at"]), strength=0.45 if "lantern" in t["id"] else 0.12, glow=0.5)
        out[t["id"]] = x
    for s in full["spots"]:
        host = out.get(SPOT.get(s["name"].split(".")[0])) or out.setdefault("counting.floor", dict(id="counting.floor", name=FLOOR, at=[0.3, 5.0, 0.0], size=[9.4, 7.4, 0], reach=2.0, can=[], start={}, sound="stone", parts=[])); host.setdefault("spots", {})[s["name"]] = r3(s["at"])
    for w in full["walls_for_marks"]:
        id = f"counting.wall.{w['name']}"; out[id] = dict(id=id, name=SAY[w["name"]], at=w["at"], size=[*w["size"], 0], reach=2.0, can=["mark"], start={}, sound="stone", parts=[], faces_for_marks=[{k: w[k] for k in ("at", "normal", "size")}])
    low = lambda c: c["at"][2] < 1; head = dict(room="counting", name=plan.NAME, units="metres, x east, y north, z up, from the middle of the Counting House's front wall, as in walk.json", place=plan.PLACE, dark_corners=[r3(c["at"][:2]) for c in full["corners"] if low(c)], dark_corners_upstairs=[r3(c["at"]) for c in full["corners"] if not low(c)]); L = list(out.values())
    open(os.path.join(o.out, "objects.json"), "w").write(json.dumps(head, ensure_ascii=False)[:-1] + ',\n"objects": [\n' + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in L) + "\n]}\n")
    move = lambda p: r3(np.add(p, plan.PLACE["location"])); D = []
    for id, leads, mid, to, w, h in plan.DOORS: d = np.array([w / 2, 0, 0] if to in ("north", "south") else [0, w / 2, 0]); D.append(dict(id=id, leads=leads, line=[move(mid - d), move(mid + d)], to=to, middle=move([*mid[:2], mid[2] + 1.0]), width=w, height=h, when_the_night_begins=out[id]["start"].get("leaf"), inside=dict(at=r3(mid))))
    json.dump(dict(axes="x east, y north, z up, metres, zero in the middle of the Opera Stage's courtyard; `inside` is in the room's own axes", place=plan.PLACE, doors=D), open(os.path.join(o.out, "doors.json"), "w"), indent=1, ensure_ascii=False)
    lost = [t["id"] for t in full["objects"] if t["id"] not in out]; bare = [t["id"] for t in full["objects"] if not out[t["id"]]["parts"]]; n = lambda c: sum(c in x["can"] for x in L)
    print(len(L), "things,", sum(len(x["parts"]) for x in L), "nodes;", {c: n(c) for c in ("open", "search", "lift", "move", "break", "light", "read", "mark", "strike")}); print("hiding places", sum("holds" in x for x in L), "| fits a person", [x["id"] for x in L if x.get("fits_a_person")], "| spots", sum(len(x.get("spots", {})) for x in L), "| ids lost:", lost or "none", "| without a shape of their own:", bare)

if __name__ == "__main__": main()
