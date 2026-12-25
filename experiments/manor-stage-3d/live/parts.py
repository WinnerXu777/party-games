"""Which pieces of a room can move, open or be picked up.

Every piece of a room keeps its own random number (`rnd`), so the pieces of one object can still be told apart after export. The rules in <room>_parts.json collect
pieces that touch each other into things: a stool, a teapot, a lantern with its silk. Every thing gets a number that all its vertices carry; live.js moves it by that number.

A rule: id       name of the thing, room.object or room.object.part. {o} counts the objects, {k} the things found, {s} is the word chosen by height from `sizes`
        objects  pattern for the names of the Blender objects to look in         mats / z   only pieces of these materials / within these heights (metres)
        box      only pieces whose middle lies in this box                       join       pieces closer than this belong together (metres); null = everything found is one thing;
                 below 0: they must reach into each other sideways by that much (or by half the smaller one), which keeps a cup apart from the plate it touches
        pivot    "top", "bottom", "middle", or a point [x, y, z]                 hinge, slide   axis and largest turn, or the way it slides, as in docs/manor-horror/objects.md

        on       the thing it stands on and moves along with ({o} as in the id); "under" = whatever is found beneath it, such as the plate under a cake
        has      only things in which a piece of this material was found

Things that are objects of their own in the Blender file (Builder.part, listed in RAW/things.json) come first; the rules sort what is left.
A room with its own list of things (docs/manor-horror/objects.md) can pass finished parts instead of rules: entries with `lo` and `hi`, whose id is the name of the Blender object.
"""
import json, os, re
import numpy as np


def materials(extra=None):
    """The table of all rooms, with a room's own entries laid over it."""
    m = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "materials.json"))); m.update(json.load(open(extra)) if extra else {}); return m


def given(pieces, parts):
    n = {p["id"]: i + 1 for i, p in enumerate(parts)}; return np.array([n.get(p[0], 0) for p in pieces]), parts


def collect(pieces, rules, names, things=None):
    """pieces: list of (object name, lo, hi, material index). Returns the number of each piece's part (0 = never moves) and the list of parts."""
    if rules and "lo" in rules[0]: return given(pieces, rules)
    of = np.zeros(len(pieces), int); out = []; lo = np.array([p[1] for p in pieces]); hi = np.array([p[2] for p in pieces]); mid = (lo + hi) / 2; obj = [p[0] for p in pieces]; mat = [names[p[3]] for p in pieces]; made = lambda J: mat[max(J, key=lambda j: np.prod(hi[j] - lo[j] + 1e-3))]      # what the biggest piece of a thing is made of
    for k, t in (things or {}).items():
        J = np.array([i for i in range(len(pieces)) if obj[i] == k], int)
        if len(J): out.append(dict(t, lo=lo[J].min(0).round(3).tolist(), hi=hi[J].max(0).round(3).tolist(), can=t.get("can", []), mat=made(J))); of[J] = len(out)
    for r in rules:
        ok = np.array([of[i] == 0 and re.fullmatch(r["objects"], obj[i]) is not None and ("mats" not in r or re.fullmatch(r["mats"], mat[i]) is not None) for i in range(len(pieces))])
        if "z" in r: ok &= (lo[:, 2] >= r["z"][0]) & (hi[:, 2] <= r["z"][1])
        if "box" in r: b = np.array(r["box"]); ok &= ((mid >= b[:3]) & (mid <= b[3:])).all(1)
        ids = np.flatnonzero(ok); per = {}
        for i in ids: per.setdefault(obj[i] if "{o}" in r["id"] else "", []).append(i)
        every = sorted({b for b in obj if re.fullmatch(r["objects"], b)})
        for key in sorted(per):
            o = every.index(key) + 1 if key else 1; I = np.array(per[key]); up = np.arange(len(I)); root = lambda a: a if up[a] == a else root(up[a]); m = r.get("join", 0.0)
            for a in range(len(I)):
                B = I[a + 1:]; into = np.minimum(hi[I[a]], hi[B]) - np.maximum(lo[I[a]], lo[B]); need = np.minimum(-(m or 0), 0.5 * np.minimum(hi[I[a]] - lo[I[a]], hi[B] - lo[B])) * [1, 1, 0] if m is not None and m < 0 else -(m or 0)
                near = np.arange(a + 1, len(I)) if m is None else a + 1 + np.flatnonzero((into >= need).all(1))
                for b in near: up[root(b)] = root(a)
            g = np.array([root(a) for a in range(len(I))]); count = {}
            for c in sorted(set(g), key=lambda c: tuple(np.round(mid[I[g == c]].mean(0), 1))):
                J = I[g == c]; a, b = lo[J].min(0), hi[J].max(0); s = next((w for w, h in r.get("sizes", [["", 0]]) if b[2] - a[2] >= h), "")
                if (b - a).max() < r.get("least", 0.03) or "has" in r and not any(re.fullmatch(r["has"], mat[j]) for j in J): continue
                name = r["id"].replace("{o}", str(o)).replace("{s}", s); count[name] = count.get(name, 0) + 1; name = name.replace("{k}", str(count[name])); c3 = (a + b) / 2; pv = r.get("pivot", "bottom"); pv = [c3[0], c3[1], {"top": b[2], "bottom": a[2], "middle": c3[2]}[pv]] if isinstance(pv, str) else pv
                out.append(dict(id=name, pivot=[round(float(x), 3) for x in pv], lo=a.round(3).tolist(), hi=b.round(3).tolist(), can=r.get("can", []), mat=made(J), **{k: r[k] for k in ("hinge", "slide", "sound", "name") if k in r}, **({"on": r["on"].replace("{o}", str(o))} if "on" in r else {}))); of[J] = len(out)
    firm = [p for p in out if p.get("on") != "under"]
    for p in out:
        if p.get("on") == "under":
            m = (np.array(p["lo"]) + p["hi"]) / 2; below = [q for q in firm if all(q["lo"][i] <= m[i] <= q["hi"][i] for i in (0, 1)) and q["lo"][2] < p["lo"][2] + 0.001]; p["on"] = min(below, key=lambda q: (q["hi"][0] - q["lo"][0]) * (q["hi"][1] - q["lo"][1]))["id"] if below else None
            if not p["on"]: del p["on"]
    return of, out
