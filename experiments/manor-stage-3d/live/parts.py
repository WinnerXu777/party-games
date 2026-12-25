"""Which pieces of a room can move, open or be picked up.

Every piece of a room keeps its own random number (`rnd`), so the pieces of one object can still be told apart after export. The rules in <room>_parts.json collect
pieces that touch each other into things: a stool, a teapot, a lantern with its silk. Every thing gets a number that all its vertices carry; live.js moves it by that number.

A rule: id       name of the thing, room.object or room.object.part. {o} counts the objects, {k} the things found, {s} is the word chosen by height from `sizes`
        objects  pattern for the names of the Blender objects to look in         mats / z   only pieces of these materials / within these heights (metres)
        box      only pieces whose middle lies in this box                       join       pieces closer than this belong together (metres); null = everything found is one thing
        pivot    "top", "bottom", "middle", or a point [x, y, z]                 hinge, slide   axis and largest turn, or the way it slides, as in docs/manor-horror/objects.md

A room with its own list of things (docs/manor-horror/objects.md) can pass finished parts instead of rules: entries with `lo` and `hi`, whose id is the name of the Blender object.
"""
import json, os, re
import numpy as np


def materials(extra=None):
    """The table of all rooms, with a room's own entries laid over it."""
    m = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "materials.json"))); m.update(json.load(open(extra)) if extra else {}); return m


def given(pieces, parts):
    n = {p["id"]: i + 1 for i, p in enumerate(parts)}; return np.array([n.get(p[0], 0) for p in pieces]), parts


def collect(pieces, rules, names):
    """pieces: list of (object name, lo, hi, material index). Returns the number of each piece's part (0 = never moves) and the list of parts."""
    if rules and "lo" in rules[0]: return given(pieces, rules)
    of = np.zeros(len(pieces), int); out = []; lo = np.array([p[1] for p in pieces]); hi = np.array([p[2] for p in pieces]); mid = (lo + hi) / 2; obj = [p[0] for p in pieces]; mat = [names[p[3]] for p in pieces]
    for r in rules:
        ok = np.array([of[i] == 0 and re.fullmatch(r["objects"], obj[i]) is not None and ("mats" not in r or re.fullmatch(r["mats"], mat[i]) is not None) for i in range(len(pieces))])
        if "z" in r: ok &= (lo[:, 2] >= r["z"][0]) & (hi[:, 2] <= r["z"][1])
        if "box" in r: b = np.array(r["box"]); ok &= ((mid >= b[:3]) & (mid <= b[3:])).all(1)
        ids = np.flatnonzero(ok); per = {}
        for i in ids: per.setdefault(obj[i] if "{o}" in r["id"] else "", []).append(i)
        for o, key in enumerate(sorted(per), 1):
            I = np.array(per[key]); up = np.arange(len(I)); root = lambda a: a if up[a] == a else root(up[a]); m = r.get("join", 0.0)
            for a in range(len(I)):
                near = np.arange(a + 1, len(I)) if m is None else a + 1 + np.flatnonzero(((lo[I[a]] - m <= hi[I[a + 1:]]) & (hi[I[a]] + m >= lo[I[a + 1:]])).all(1))
                for b in near: up[root(b)] = root(a)
            g = np.array([root(a) for a in range(len(I))]); count = {}
            for c in sorted(set(g), key=lambda c: tuple(np.round(mid[I[g == c]].mean(0), 1))):
                J = I[g == c]; a, b = lo[J].min(0), hi[J].max(0); s = next((w for w, h in r.get("sizes", [["", 0]]) if b[2] - a[2] >= h), "")
                if (b - a).max() < r.get("least", 0.03): continue
                name = r["id"].replace("{o}", str(o)).replace("{s}", s); count[name] = count.get(name, 0) + 1; name = name.replace("{k}", str(count[name])); c3 = (a + b) / 2; pv = r.get("pivot", "bottom"); pv = [c3[0], c3[1], {"top": b[2], "bottom": a[2], "middle": c3[2]}[pv]] if isinstance(pv, str) else pv
                out.append(dict(id=name, pivot=[round(float(x), 3) for x in pv], lo=a.round(3).tolist(), hi=b.round(3).tolist(), can=r.get("can", []), **{k: r[k] for k in ("hinge", "slide", "sound") if k in r})); of[J] = len(out)
    return of, out
