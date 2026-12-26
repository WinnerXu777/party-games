"""objects.json for the game, and doors.json beside it. phone.py runs it.

    python things.py --room WORK/baked.npz --raw WORK/raw --walk live/walk.json --about live/about.json --out DIR/objects.json

Everything is found the way ../family_house/live/things.py finds it. What is different: one room, whose walls and floors are called apothecary.wall1 and so on, and drawers that tip, so that what lies in them goes with a pose instead of a slide.
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import plan                                                                       # noqa: E402
import phone_tools                                                                # noqa: E402

def main():
    F = phone_tools.family("things", plan=plan, phone=sys.modules["family_phone"]); sys.argv += ["--zone", "apothecary"]; F.main(); out = sys.argv[sys.argv.index("--out") + 1]
    text = open(out).read().replace('"house.apothecary.', '"apothecary.'); J = json.loads(text)
    for x in J["objects"]:
        for p in x["parts"]:
            if "poses" in p and p["state"] == "leaf": [h.update({"in": p["node"]}) for h in x.get("holds", [])]
    [h.pop("in", None) for x in J["objects"] if x["id"] == "apothecary.floor_tile" for h in x["holds"]]      # what lies under the tile stays there
    J["objects"] = [x for x in J["objects"] if x["id"] != "apothecary.stop.backing"]; head = {k: v for k, v in J.items() if k != "objects"}; head["units"] = "metres, x east, y north, z up, from the south-west corner of the hall, as in walk.json"
    open(out, "w").write(json.dumps(head, ensure_ascii=False)[:-1] + ',\n"objects": [\n' + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in J["objects"]) + "\n]}\n")
    at = plan.PLACE["location"]; move = lambda p: [round(a + b, 3) for a, b in zip(p, at)]; D = []
    for id, leads, (x, y, z), to, w, h in plan.DOORS: dx, dy = (w / 2, 0) if to in ("north", "south") else (0, w / 2); D.append(dict(id=id, leads=leads, line=[move((x - dx, y - dy, z)), move((x + dx, y + dy, z))], to=to, width=w, height=h, built=True, inside=dict(at=[x, y, z])))
    json.dump(dict(axes="x east, y north, z up, metres, zero in the middle of the Opera Stage's courtyard; `inside` is in the room's own axes", place=plan.PLACE, doors=D), open(os.path.join(os.path.dirname(out), "doors.json"), "w"), indent=1, ensure_ascii=False)

if __name__ == "__main__": main()
