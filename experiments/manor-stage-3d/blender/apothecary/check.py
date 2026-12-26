"""Does everything really open, is there room in the hiding places, and can people walk?

    python check.py --raw WORK/raw --objects PHONE/apothecary/objects.json --walk live/walk.json [ID ...]

The checks of ../family_house/live/check.py, where the kinds of findings are explained, with what is different here: one room with ways of its own (plan.WAY, each with the width it needs), and drawers that come out and tip at once.
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import plan                                                                       # noqa: E402
import phone_tools                                                                # noqa: E402
import numpy as np                                                                # noqa: E402
C = phone_tools.family("check", plan=plan); C.SOFT = ("apothecary.stop",); family_way, family_load, family_hiding = C.way, C.load, C.hiding

def way(t, k, pose=None): return family_way(t, k, pose or ("open" if "poses" in t else None))

def load(raw, near=None):
    S, K = family_load(raw, near)
    for t in K.values():
        if "poses" in t: t["poses"].pop("shut", None); t["by_hand"] = True          # a hand lifts the drawer over the bar while it comes out: only where it ends up counts
    return S, K

def hiding(o):
    """What lies in a drawer goes with it, and the drawer is not in its own way: the space is measured in the room, with the other nine shut."""
    bad = family_hiding(o)[1]; own = {p["node"] for p in o["parts"]}; inside = {h.get("in") for h in o["holds"]} & own
    return o["id"], [b for b in bad if not (inside and isinstance(b[0], dict) and set(b[0]) <= inside)]

def ways(W, own):
    bad = []
    for (n, a, _), (m, c, need) in zip(plan.WAY[:-1], plan.WAY[1:]): w = W.widest(a, c); print(f"   {n} to {m}: {w} m"); w < need and bad.append((f"{n} to {m}", w))
    return bad

def solid(W, own):
    """Things that stand where people walk, and floors of another height, spot by spot. A step is up to 9 cm off the slope that walk.json writes."""
    K, S, HID = C.K, C.S, C.HID; ok = W.mask & (W.room > 0.10); free = {n for n, t in K.items() if any(c in t.get("can", []) for c in ("open", "lift", "break")) or t.get("on")}; out = []
    for n, s in S.items():
        if n in free or n in HID: continue
        c = s.w[s.t].mean(1); i, j = np.round((c[:, 0] - W.x0) / C.D).astype(int), np.round((c[:, 1] - W.y0) / C.D).astype(int); g = (i >= 0) & (j >= 0) & (i < ok.shape[0]) & (j < ok.shape[1]); g[g] = ok[i[g], j[g]]
        if not g.any(): continue
        h = c[g][:, 2] - [W.floor(x, y) for x, y in c[g][:, :2]]; q = c[g][(h > 0.16) & (h < 1.75)]
        if len(q) > 3: out.append(("solid", n, f"{len(q)} faces from {q.min(0).round(2).tolist()} to {q.max(0).round(2).tolist()}"))
    flat = [s for n, s in S.items() if n not in HID and "stool" not in n]; off = {}
    for x, y in zip(W.X[::4, ::4][ok[::4, ::4]], W.Y[::4, ::4][ok[::4, ::4]]):
        z = W.floor(x, y); L = [r[3] for r in (s.bvh().ray_cast((x + a, y + b, z + 0.3), (0, 0, -1), 1.0) for a, b in ((0, 0), (0.021, 0.034)) for s in flat if s.a[0] <= x + a <= s.b[0] and s.a[1] <= y + b <= s.b[1]) if r[3] is not None]; e = 0.3 - min(L) if L else -9
        if abs(e) > 0.13: off.setdefault("nothing there" if e < -1 else "another height than written", []).append((round(float(x), 2), round(float(y), 2), round(float(e), 2)))
    return out + [("ground", f"{len(v)} spots", f"{k}, for example x, y, by {v[:3]}") for k, v in off.items() if len(v) > 2]

C.way, C.load, C.hiding, C.ways, C.solid = way, load, hiding, ways, solid
if __name__ == "__main__": C.main()
