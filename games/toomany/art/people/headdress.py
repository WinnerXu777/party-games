"""What a player wears on top of the hood, so that eight can be told apart by four colours and two outlines. Dark, for the colour belongs to the cloth and the sash: a general's helmet with two long pheasant feathers, and a scholar's hat with wings.

    python headdress.py feathers|wings COVER.pkl OUTDIR      (COVER: written by build.py)

Parts: cap (dark), gold, silk (dark balls), plume (the feathers), wing. Everything hangs on the head; the green of a corner says how far it bends when the head moves."""
import json
import pickle
import sys

import numpy as np

import moves as M
from build import Head, one
from build_player import NAMES, PARENT, SIZE, Rig, game
from cover import BROW, MID, brow
from dress import openness
from glb import Glb
from human import Human
from paint import save
from scan import EAST, Scan
from tailor import normals
from who import PLAYER


def grid(P, wrap=False):                                                           # rows x columns of points -> a mesh
    n, m = P.shape[:2]; c = m if wrap else m - 1; q = [(j * m + i, j * m + (i + 1) % m, (j + 1) * m + (i + 1) % m, (j + 1) * m + i) for j in range(n - 1) for i in range(c)]; return P.reshape(-1, 3), np.array([t for a in q for t in ((a[0], a[1], a[2]), (a[0], a[2], a[3]))])


def outward(x, t, mid): n = normals(x, t); s = np.sign((n * (x - mid)).sum()) or 1; return n * s, t if s > 0 else t[:, ::-1]


def ball(at, r, n=9): a, b = np.meshgrid(np.linspace(0, 2 * np.pi, n * 2, endpoint=False), np.linspace(.001, np.pi - .001, n)); x, t = grid(np.stack([np.sin(b) * np.cos(a), np.sin(b) * np.sin(a), np.cos(b)], -1) * r + at, True); return x, *outward(x, t, at)


def pipe(path, r, n=8):                                                            # a round bar along a path
    path = np.asarray(path, float); d = np.gradient(path, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); u = np.cross(d, [0.02, .3, 1]); u /= np.linalg.norm(u, axis=1, keepdims=True); v = np.cross(d, u); a = np.linspace(0, 2 * np.pi, n, endpoint=False); r = np.broadcast_to(r, len(path)); P = path[:, None] + (u[:, None] * np.cos(a)[None, :, None] + v[:, None] * np.sin(a)[None, :, None]) * r[:, None, None]; x, t = grid(P, True); n_ = (P - path[:, None]).reshape(-1, 3); n_ /= np.maximum(np.linalg.norm(n_, axis=1, keepdims=True), 1e-9); s = np.sign((normals(x, t) * n_).sum()); return x, n_, t if s > 0 else t[:, ::-1]


class Hat:
    """collects pieces by what they are made of. at: between the eyes; A, L: the outline of the hood under the band"""
    def __init__(s, at, A, L): s.at, s.A, s.L, s.parts = at, A, L, {}; s.mid = at + [0, MID, BROW]
    def ring(s, a, k=1.0, z=0.0, out=0.0): r = np.interp((a + np.pi) % (2 * np.pi) - np.pi, s.A, s.L) * k + out; y = -r * np.cos(a); return np.stack([r * np.sin(a), y, z - .10 * (y + MID) * (z < .04)], -1) + s.mid      # a place round the head, z above the band
    def add(s, what, x, n, t, uv=None, flex=0.0): s.parts.setdefault(what, []).append((x, n, t, np.zeros((len(x), 2)) if uv is None else uv, np.broadcast_to(np.asarray(flex, float), len(x))))
    def loft(s, rows, k=64):                                                       # rows: (how wide against the head, height above the band, moved back)
        a = np.linspace(-np.pi, np.pi, k, endpoint=False); P = np.stack([s.ring(a, w, z) * [1, 1, 1] + [0, b, 0] for w, z, b in rows]); x, t = grid(P, True); long = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[:, 0], axis=0), axis=1))]; return x, *outward(x, t, s.mid + [0, 0, .03]), np.stack([np.tile(a * .1, len(rows)), np.repeat(long, k)], 1)


def feathers(h):
    """盔头 and 翎子: a small helmet with a fan-shaped front, balls of silk, and two tail feathers of a pheasant, a metre and a half long"""
    x, n, t, uv = h.loft([(1.05, .004, 0), (1.07, .022, 0), (1.05, .046, 0), (.97, .076, 0), (.80, .104, 0), (.52, .126, 0), (.22, .137, 0), (.02, .140, 0)]); h.add("cap", x, n, t, uv)
    for w, z in ((1.075, .008), (1.09, .024)): a = np.linspace(-np.pi, np.pi, 65); h.add("gold", *pipe(h.ring(a, w, z), .0035))
    for b in np.radians((-60, -30, 0, 30, 60, 90, 120, 150, 180, 210, 240, 270)): r = np.array([h.ring(np.array([b]), w, z)[0] for w, z in ((1.07, .03), (1.03, .055), (.955, .082), (.80, .108), (.53, .130), (.23, .141))]); h.add("gold", *pipe(r, .0022, 6))
    k = np.linspace(-1.25, 1.25, 61); high = .050 + .062 * np.cos(k * 1.05) ** 1.3 + .010 * np.abs(np.sin(k * 5)); P = np.stack([h.ring(k, 1.12 + .10 * v, .010 + v * high) for v in np.linspace(0, 1, 6)]); y, tt = grid(P); ny, tt = outward(y, tt, h.mid); h.add("cap", y, ny, tt, np.stack([np.tile(k * .1, 6), np.repeat(np.linspace(0, .1, 6), 61)], 1)); h.add("gold", *pipe(P[-1], .0034, 6))      # the front
    on = lambda b, v: h.ring(np.array([b]), 1.12 + .10 * v + .02, .010 + v * float(np.interp(b, k, high)))[0]
    for b in np.linspace(-1.12, 1.12, 9): h.add("gold", *pipe(np.array([on(b, v) for v in np.linspace(0, 1, 5)]), .0017, 5))
    for i, b in enumerate(np.linspace(-.98, .98, 8)):                              # a scroll of gold wire in every field, a grain of gold in its eye
        side = 1 if b > 0 else -1; q = np.linspace(0, 1, 26); w = q * 3.3 * np.pi; R = 1 - .80 * q; h.add("gold", *pipe(np.array([on(b + side * .105 * a * np.cos(o), .47 + .33 * a * np.sin(o)) for a, o in zip(R, w)]), .0019, 5)); h.add("gold", *ball(on(b, .47), .0052, 5))
    for i, b in enumerate(np.linspace(-1.0, 1.0, 5)): q = h.ring(np.array([b]), 1.25, .058 + .052 * np.cos(b * 1.05))[0]; h.add("silk", *ball(q, .0150))
    for b in np.linspace(-1.05, 1.05, 8): h.add("silk", *ball(h.ring(np.array([b]), 1.19, .026)[0], .0085, 7))
    h.add("silk", *ball(h.mid + [0, 0, .155], .020)); h.add("gold", *pipe(h.mid + np.array([[0, 0, .134], [0, 0, .142]]), .012))
    L = 1.50; m = 46; s = np.linspace(0, L, m)
    for side in (1, -1):
        root = h.mid + [side * .040, .022, .100]; th = np.radians(6 + 128 * (s / L) ** .92); az = np.radians(28); d = np.stack([side * np.sin(th) * np.sin(az) + side * .10 * np.cos(th), np.sin(th) * np.cos(az), np.cos(th)], 1); d /= np.linalg.norm(d, axis=1, keepdims=True); c = root + np.concatenate([[[0, 0, 0]], np.cumsum((d[1:] + d[:-1]) / 2 * (L / (m - 1)), 0)]); h.add("gold", *pipe(np.stack([root - d[0] * .012, root + d[0] * .02, root + d[0] * .055]), [.0085, .0075, .0060]))
        ac = np.tile(np.cross([0, 0, 1.], [side * np.sin(az), np.cos(az), 0]), (m, 1)); up = np.cross(d, ac); up /= np.linalg.norm(up, axis=1, keepdims=True); w = .029 * np.clip(s / .10, .35, 1) * (1 - .62 * (s / L) ** 1.5); w[-3:] *= [.8, .5, .1]; P = np.stack([c - ac * w[:, None] + up * w[:, None] * .45, c - ac * w[:, None] * .5 + up * w[:, None] * .16, c, c + ac * w[:, None] * .5 + up * w[:, None] * .16, c + ac * w[:, None] + up * w[:, None] * .45], 1); y, tt = grid(P); ny = normals(y, tt); h.add("plume", y, ny, tt, np.stack([np.tile([0, .25, .5, .75, 1], m), np.repeat(s / L, 5)], 1), np.repeat((s / L) ** 1.7, 5))


def wings(h):
    """纱帽: black gauze in two steps, the back one higher, and a wing on each side that nods with every step"""
    x, n, t, uv = h.loft([(1.05, .004, 0), (1.065, .030, 0), (1.055, .062, 0), (1.02, .082, 0), (.93, .092, 0), (.60, .096, 0), (.02, .097, 0)]); h.add("cap", x, n, t, uv); a = np.linspace(-np.pi, np.pi, 65)
    for w, z in ((1.075, .006), (1.045, .080)): h.add("gold", *pipe(h.ring(a, w, z), .0026))
    a = np.linspace(-np.pi, np.pi, 56, endpoint=False); sq = lambda e: np.sign(e) * np.abs(e) ** .72; rows = []; R = [(.072, .050, .080), (.074, .052, .110), (.076, .054, .145), (.074, .052, .168), (.062, .042, .178), (.030, .020, .182), (.001, .001, .183)]
    for rx, ry, z in R: rows.append(np.stack([rx * sq(np.sin(a)), .036 - ry * sq(np.cos(a)), z + .20 * -ry * sq(np.cos(a)) * (z > .1)], 1) + h.mid)
    P = np.stack(rows); y, tt = grid(P, True); ny, tt = outward(y, tt, h.mid + [0, .036, .12]); h.add("cap", y, ny, tt, np.stack([np.tile(a * .08, len(R)), np.repeat([r[2] for r in R], 56)], 1)); h.add("gold", *pipe(np.concatenate([P[3], P[3][:1]]) + [0, 0, .001], .0024)); q = h.ring(np.array([0.]), 1.09, .042)[0]; h.add("silk", *ball(q, .0125)); h.add("gold", *pipe(q + np.array([[0, .008, 0], [0, .002, 0]]), .016))
    L = .37; u = np.linspace(0, 1, 26); w = np.where(u < .16, .0055, .0055 + .036 * np.sin(np.clip((u - .16) / .84, 0, 1) ** .62 * np.pi) ** .55); w[-1] = .002
    for side in (1, -1):
        root = h.mid + [side * .078, .066, .052]; c = root + np.stack([side * u * L, .050 * u ** 1.5, .055 * u ** 1.4], 1); P = np.stack([c + np.array([0, .10, 1.0]) * (w * v)[:, None] for v in np.linspace(-1, 1, 7)], 1); y, tt = grid(P); ny = normals(y, tt); fl = np.repeat(u ** 1.6, 7) * .45; f = np.sign((ny @ [0, -1, 0]).sum()); h.add("wing", y, ny * f, tt if f > 0 else tt[:, ::-1], np.stack([np.repeat(u * L, 7), np.tile(np.linspace(-.04, .04, 7), 26)], 1), fl)
        edge = np.concatenate([P[:, 0], P[::-1, -1]]); eu = np.concatenate([u, u[::-1]]); ex, en, et = pipe(edge, .0030, 6); h.add("gold", ex, en, et, None, np.repeat(eu ** 1.6, 6) * .45); sx, sn, st = pipe(c[:22], .0022, 6); h.add("gold", sx, sn, st, None, np.repeat(u[:22] ** 1.6, 6) * .45)


def feather(out, w=128, h=2048, seed=3):                                            # the tail feather of a Reeves's pheasant: pale, with dark and chestnut bars bent towards the root, barbs that part at the edge
    rng = np.random.default_rng(seed); u = (np.arange(w) + .5) / w * 2 - 1; v = (np.arange(h) + .5) / h; U, V = np.meshgrid(u, v); a = np.abs(U); barb = V * 1.50 / .040 - a * .32; k = barb % 1; rough = np.interp(V.ravel() * 400 - (a * 9).ravel(), np.arange(-20, 420), rng.normal(0, 1, 440)).reshape(h, w); k = k + .05 * rough; dark = np.clip((.36 - np.abs(k - .5) * 1.0) / .06, 0, 1) * np.clip(1.4 - a * .5, 0, 1); inner = np.clip((.20 - np.abs(k - .5)) / .06, 0, 1); c = np.array([.86, .80, .66]) * (1 - .10 * a[..., None]) * np.ones((h, w, 3)); c = c * (1 - dark[..., None]) + np.array([.10, .06, .04]) * dark[..., None]; c = c * (1 - inner[..., None] * .8) + np.array([.42, .20, .09]) * inner[..., None] * .8; fine = .5 + .5 * np.sin((V * 1.5 / .0016 - a * 14) * 2 * np.pi); c *= (.86 + .14 * fine)[..., None]; shaft = np.exp(-(U / .055) ** 2)[..., None]; c = c * (1 - shaft) + np.array([.78, .66, .44]) * shaft
    gap = np.interp((V * 260 - a * 5).ravel(), np.arange(-10, 280), rng.uniform(0, 1, 290)).reshape(h, w); alpha = np.clip((.93 - .34 * (gap > .80) * gap - a) / .05 + .5, 0, 1); save(f"{out}/feather.webp", np.concatenate([np.clip(c, 0, 1), alpha[..., None]], -1), quality=86, method=4)


def main(kind, cover, out):
    H = Human(PLAYER); rig = Rig(H, M.STAND); g = Glb(); g.skeleton(NAMES, PARENT, game(rig.places) * SIZE); scan = Scan(None, {}, EAST); at = Head(scan, rig).at; K = pickle.load(open(cover, "rb")); hx, hn, ht = K["hood"]; h = Hat(at, *brow(hx, at)); {"feathers": feathers, "wings": wings}[kind](h); soup = [(hx, ht)] + [(p[0], p[2]) for k, l in h.parts.items() if k != "plume" for p in l]
    for name, l in h.parts.items():
        x, n, uv, fl = (np.concatenate([p[i] for p in l]) for i in (0, 1, 3, 4)); o = np.cumsum([0] + [len(p[0]) for p in l]); t = np.concatenate([p[2] + b for p, b in zip(l, o)]); ao = np.full(len(x), .95) if name == "plume" else openness(x, n, soup, 90, 700, .002); g.mesh(name, game(x) * SIZE, game(n), t, one(len(x), "head"), uv, np.stack([ao, fl, 0 * ao + 1], 1)); print(name, len(t), "triangles")
    if kind == "feathers": feather(out)
    json.dump(dict(size=SIZE, bones=NAMES, poses={}), open(f"{out}/crown_{kind}.json", "w")); g.save(f"{out}/crown_{kind}_raw.glb")


if __name__ == "__main__": main(*sys.argv[1:])
