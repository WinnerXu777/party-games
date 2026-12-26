"""Does everything really open, is there room in the hiding places, and can people walk?

    python check.py --raw WORK/raw --objects PHONE/counting/objects.json --walk live/walk.json [ID ...]

The checks of ../family_house/live/check.py, where the kinds of findings are explained, with what is different in this house: one room with ways of its own (plan.WAY, 0.9 m wide), parts that turn and move at once, and lids of hiding places that do so too.
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FAMILY = os.path.join(HERE, "..", "family_house", "live")
import importlib.util                                                            # noqa: E402
sys.path[:0] = [HERE, FAMILY]; import plan                                        # noqa: E402  (ours, before the family's)
s = importlib.util.spec_from_file_location("family_check", os.path.join(FAMILY, "check.py")); C = sys.modules["family_check"] = importlib.util.module_from_spec(s); s.loader.exec_module(C)
import numpy as np                                                               # noqa: E402
C.SOFT = ("counting.stop", "counting.loose_sheet", "tpl_", "bamboo_"); family_way = C.way; NEED = 0.9

def way(t, k, pose=None):
    """A leaf with `poses` goes to "open" when no pose is named."""
    if "poses" in t and pose is None: pose = "open" if "open" in t["poses"] else max(t["poses"])
    return family_way(t, k, pose)

def ready(needs, n):
    """Put what a movement needs first (`needs` in objects.json) in its place: the counter gate must be shut before the drawers behind it open."""
    for to in needs.values():
        for id, state in to.items():
            for k in [k for k, t in C.K.items() if t.get("of") == id and t.get("state") in ("leaf", "pose") and k in C.S and any(q in t for q in ("hinge", "slide", "poses"))]:
                t = C.K[k]; M = family_way(t, 1.0, state) if "poses" in t else way(t, float(state in ("open", "1"))); [C.S.__setitem__(m, C.Solid(C.S[m].v, C.S[m].t).move(M)) for m in C.riders(k) if m in C.S]

family_moving = C.moving
def moving(n):
    t = C.K[n]; needs = C.K.get(t.get("of"), t).get("needs") or t.get("needs") or {}; was = dict(C.S); ready(needs, n)
    try: return family_moving(n)
    finally: C.S.clear(); C.S.update(was)

def by_hand():
    """What is lifted out, carried or hung elsewhere does not go in a straight line: only where it ends up counts. As in ../counting_house/check.py."""
    for t in C.K.values():
        if "poses" in t and (t.get("state") == "pose" or any(np.linalg.norm(w["move"]) > 1e-4 and abs(w["quat"][3]) < 0.99999 for w in t["poses"].values())): t["by_hand"] = True

def hiding(o):
    """As in the family house. Lids that turn and move at once are opened too, and the thing that holds something in itself, such as a drawer or a shoe, is not in its own way."""
    K, S, HID = C.K, C.S, C.HID; bad = []; own = {p["node"] for p in o["parts"]}; saved = dict(S); ready(o.get("needs", {}), o["id"]); done = set()
    for n in [n for n in K if n in S and (n in own or K[n].get("on") in own | {o["id"]}) and n not in HID and K[n].get("state") == "leaf"]:
        M = np.eye(4) if str(K[n].get("start")) == "open" and "poses" in K[n] else way(K[n], 1.0)
        for m in C.riders(n):
            if m in S and m not in done: done.add(m); S[m] = C.Solid(S[m].v, S[m].t).move(M)
    loose = {m for m, t in K.items() if "lift" in t.get("can", [])}
    for h in o["holds"]:
        at = np.array(h["at"], float); q = h.get("in")
        if q in K: at = (way(K[q], 1.0) @ [*at, 1])[:3]                           # a drawer takes along what lies in it
        c, _ = C.hits(C.box(at, h["size"]), HID | loose | {q} | (own if o.get("buried") else set())); c and bad.append((dict(c.most_common(4)), h["at"])); s = sorted(h["size"])
        if o.get("fits_a_person") and not (h["size"][2] >= 1.2 and min(h["size"][:2]) >= 0.4 or s[2] >= 1.55 and s[1] >= 0.5): bad.append(("too small for a person", h["size"]))
    S.update(saved); return o["id"], bad

def solid(W, own):
    """Things that stand where people walk, and floors of another height, spot by spot over the whole house and the yard. Two looks at each spot, because the first may fall into the joint between two boards."""
    K, S, HID = C.K, C.S, C.HID; ok = W.mask & (W.room > 0.10); free = {n for n, t in K.items() if any(c in t.get("can", []) for c in ("open", "lift", "break")) or t.get("on")}; out = []
    for n, s in S.items():
        if n in free or n in HID: continue
        c = s.w[s.t].mean(1); i, j = np.round((c[:, 0] - W.x0) / C.D).astype(int), np.round((c[:, 1] - W.y0) / C.D).astype(int); g = (i >= 0) & (j >= 0) & (i < ok.shape[0]) & (j < ok.shape[1]); g[g] = ok[i[g], j[g]]
        if not g.any(): continue
        h = c[g][:, 2] - [W.floor(x, y) for x, y in c[g][:, :2]]; q = c[g][(h > 0.16) & (h < 1.75)]
        if len(q) > 3: out.append(("solid", n, f"{len(q)} faces from {q.min(0).round(2).tolist()} to {q.max(0).round(2).tolist()}"))
    flat = [s for n, s in S.items() if n not in HID and "door" not in n and "stool" not in n]; off = {}
    for x, y in zip(W.X[::6, ::6][ok[::6, ::6]], W.Y[::6, ::6][ok[::6, ::6]]):
        z = W.floor(x, y); L = [r[3] for r in (s.bvh().ray_cast((x + a, y + b, z + 0.3), (0, 0, -1), 1.0) for a, b in ((0, 0), (0.021, 0.034)) for s in flat if s.a[0] <= x + a <= s.b[0] and s.a[1] <= y + b <= s.b[1]) if r[3] is not None]; e = 0.3 - min(L) if L else -9
        if abs(e) > 0.13: off.setdefault("nothing there" if e < -1 else "another height than written", []).append((round(float(x), 2), round(float(y), 2), round(float(e), 2)))
    return out + [("ground", f"{len(v)} spots", f"{k}, for example x, y, by {v[:3]}") for k, v in off.items() if len(v) > 2]

def ways(W, own):
    bad = []
    for (n, a), (m, b) in zip(plan.WAY[:-1], plan.WAY[1:]): w = W.widest(a, b); print(f"   {n} to {m}: {w} m"); w < NEED and bad.append((f"{n} to {m}", w))
    return bad

load = C.load

def load_and_mark(raw, near=None):
    out = load(raw, near); C.K = out[1]; by_hand(); return out

C.moving, C.way, C.hiding, C.ways, C.solid, C.load = moving, way, hiding, ways, solid, load_and_mark
if __name__ == "__main__": C.main()
