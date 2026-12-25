"""Writes walk.json: where people can walk in the empty house, how high the ground is, and what stands in the way. House axes, metres.

    python live/walk.py

The format is that of the courtyard's walk.json. A furnished room makes its own file: its rectangle and its doors from here (`rooms`), its posts (`posts`), and a collider for each piece of furniture. `save` writes it."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import plan as P

rnd = lambda q: [round(float(v), 3) for v in q]

def rooms(names=None):
    """Rectangles of the rooms, and of their doors."""
    out = {}
    for k, q in P.ROOMS.items():
        if names and k not in names: continue
        x0, x1 = q["x"]; out[k] = [rnd((x0 + 0.05, P.YF + 0.03, x1 - 0.05, P.YB - 0.03))]; a, c = q["front"]; out[k].append(rnd((a, P.FRONT[0] - 0.15, c, P.YF + 0.35))); a, c = q["back"]; out[k].append(rnd((a, P.YB - 0.35, c, P.BACK[1] + 0.15)))
        for w, (xa, xb, into) in P.PARTITIONS.items():
            if into and k in (w, list(P.ROOMS)[list(P.ROOMS).index(w) + 1]): out[k].append(rnd((xa - 0.35, P.SIDE[0], xb + 0.35, P.SIDE[1])))
    return out

def posts(k):
    """The round posts in a room's walls, which stick out a hand's breadth; the two free pillars of the living room."""
    m = sum(P.ROOMS[k]["x"]) / 2; return [dict(t="c", x=x, y=y, r=0.24) for x, y in P.INNER] if k == "living" else [dict(t="c", x=round(m, 3), y=round(y, 3), r=0.135) for y in (P.YF + 0.02, P.YB - 0.02)]

def around(M, w, d, m=0.02):
    """The collider of a thing w wide and d deep that stands at M (the frame it was built with)."""
    c = [[(M @ [x, y, 0, 1])[i] for x in (-w / 2, w / 2) for y in (-d / 2, d / 2)] for i in (0, 1)]; return dict(t="r", x0=round(min(c[0]) - m, 3), y0=round(min(c[1]) - m, 3), x1=round(max(c[0]) + m, 3), y1=round(max(c[1]) + m, 3))

def house():
    G = P.YARD_Z; walk = [q for r in rooms().values() for q in r]; walk = [q for i, q in enumerate(walk) if q not in walk[:i]]; xs, (y0, y1) = P.STAIRS["x"], P.STAIRS["y"]
    walk += [[-14.45, -0.95, 14.45, 0.43], [-14.45, 6.93, 14.45, 7.97], rnd((-xs[0] + 0.12, 7.6, xs[0] - 0.12, 8.87)), [-14.45, 7.6, -9.42, 8.87], [9.42, 7.6, 14.45, 8.87], [-3.97, -11.45, 3.97, -0.9]]      # veranda; alley; beside the stairs; yard
    top = P.STAGE_Y + 1.16 - 0.145; foot = top + 6 * 0.29; half = 0.75; D = P.STAGE_DOORS; walk += [rnd((m - 0.5, P.STAGE_Y - 0.05, m + 0.5, P.STAGE_Y + 0.4)) for m in D]
    height = [dict(rect=rnd((-4.0, foot, 4.0, -1.0)), z=G), *[dict(rect=rnd((a, -11.6, b, foot)), z=G) for a, b in ((-4.0, D[0] - half - 0.01), (D[0] + half + 0.01, D[1] - half - 0.01), (D[1] + half + 0.01, 4.0))]] + [h for m in D for h in (dict(rect=rnd((m - half, top, m + half, foot)), ramp="y", y0=round(foot, 3), y1=round(top, 3), z0=G, z1=P.STAGE_Z), dict(rect=rnd((m - half, P.STAGE_Y - 0.3, m + half, top)), z=P.STAGE_Z))]
    c = lambda x, y, r: dict(t="c", x=round(x, 3), y=round(y, 3), r=r); r = lambda a, b, d, e: dict(t="r", x0=round(a, 3), y0=round(b, 3), x1=round(d, 3), y1=round(e, 3)); col = [c(x, P.PILLAR_Y, 0.17) for x in P.PILLARS] + [q for k in P.ROOMS for q in posts(k)]
    for s in (-1, 1): a, b = sorted((s * (xs[0] - 0.12), s * (xs[1] + 0.06))); col += [r(a, y0 - 0.05, b, y1)]                                                                                  # the stairs: their door is shut, so nobody goes up yet
    for m in D: col += [r(m + s * (half + 0.085) - 0.09, P.STAGE_Y, m + s * (half + 0.085) + 0.09, foot) for s in (-1, 1)]                                                                  # cheeks of the steps
    col += [c(-2.45, -5.35, 0.70), r(-3.45, -5.75, -3.17, -4.95), r(-1.73, -5.75, -1.28, -4.95), r(-3.97, -3.70, -3.45, -1.50), c(-2.95, -2.35, 0.24), c(3.38, -1.72, 0.50), c(3.05, -5.55, 0.40), c(2.75, -7.0, 0.30), c(2.75, -4.2, 0.30), r(2.68, -7.45, 2.82, -3.75), r(-4.35, -1.0, -3.95, -0.78), r(3.95, -1.0, 4.35, -0.78)]      # well and its winch, wood pile, block, vat, tub, stands with the pole across, ends of the yard walls
    return dict(walkable=walk, heights=height, colliders=col)

def save(d, path):
    one = lambda L: "[\n  " + ",\n  ".join(json.dumps(q) for q in L) + "]"; open(path, "w").write("{\n " + ",\n ".join(f'"{k}": {one(v)}' for k, v in d.items()) + "\n}\n"); print({k: len(v) for k, v in d.items()})

if __name__ == "__main__": save(house(), os.path.join(HERE, "walk.json"))
