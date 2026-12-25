"""Step 2: his robe and his quilt. The robe is cut from flat pieces and sewn round him while he stands with his arms out, then he lies down in it and the cloth falls. The quilt is laid over that.

    python drape.py robe --out DIR [--mm 9]      # then head.py, then
    python drape.py quilt --out DIR             # and once more with "thrown": drawn down to his feet

The cutting and the cloth itself are the characters' tools (robe.py, tailor.py in games/toomany/art/people on branch ag/round-eleven-characters); PEOPLE is where that folder lies. Needs numba. About 6 minutes on 4 cores."""
import argparse, os, sys, time
import numpy as np
from scipy.spatial import cKDTree
sys.path.insert(0, os.environ["PEOPLE"]); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import body as B                                                                 # noqa: E402
from robe import cut, lay                                                        # noqa: E402
from tailor import Cloth, finer                                                  # noqa: E402

ROBE = dict(chest=.300, hem=.440, arm=.250, reach=.90, cuff=.165, belly=.225, long=1.40, over=.235, neck=.078, waist=.42, weight=.24, bend=2.6e-5)


class Lying:
    """The body inside the cloth at any moment: he stands with his arms out (0 to 0.8 s), lowers them and draws up his knees (2.2) and waits until the cloth hangs, tips over (3.0 to 4.8) in the air, so that nothing drags, and is let down on the mattress (6.2)."""
    def __init__(s, m, still=False):                                            # no hands: his sleeves are empty
        s.m, s.still, s.memo = m, still, {}; bv = m.verts("body"); fing = [i for i, b in enumerate(m.order) if b.startswith(("finger", "metacarpal", "wrist"))]; s.k = bv[m.W[bv][:, fing].sum(1) < .5]; idx = np.full(len(m.v), -1); idx[s.k] = np.arange(len(s.k)); t = idx[m.tris("body")]; s.t = t[(t >= 0).all(1)]
        s.e = np.unique(np.sort(np.concatenate([s.t[:, [0, 1]], s.t[:, [1, 2]], s.t[:, [2, 0]]]), 1), axis=0)
    def bones(s, t):
        if s.still: t = 9
        p = B.mix(B.SEWN, B.SLEEP, (t - .8) / 1.4); k = np.clip((t - 3.0) / 1.8, 0, 1); k = k * k * (3 - 2 * k); u = np.clip((t - 5.0) / 1.2, 0, 1); return s.m.pose(B.turns(s.m, p), B.lie(s.m, k=k, up=.80 * np.sin(k * np.pi / 2) * (1 - u * u * (3 - 2 * u))))
    def at(s, i):
        i = 10 ** 6 if s.still or i > 380 else i
        if i not in s.memo:
            if len(s.memo) > 3: s.memo.pop(next(iter(s.memo)))
            x = s.m.skin(s.bones(i / 60))[s.k]; n = B.normals(x, s.t); q = (x[s.e[:, 0]] + x[s.e[:, 1]]) / 2; nq = n[s.e[:, 0]] + n[s.e[:, 1]]; s.memo[i] = np.concatenate([x, q]), np.concatenate([n, nq / np.maximum(np.linalg.norm(nq, axis=1, keepdims=True), 1e-9)])
        return s.memo[i]
    def __call__(s, t):
        i = int(np.floor(t * 60 + 1e-6)); a, b = s.at(i), s.at(i + 1); f = t * 60 - i; return a if a is b else (a[0] * (1 - f) + b[0] * f, a[1])


def bed(c, dt, mu=.6, z=.004, on=True):
    """The mattress: nothing falls through it, and it holds cloth by friction."""
    d = z - c.x[:, 2]; m = d > 0
    if on and m.any(): c.x[m, 2] = z; s = c.x[m, :2] - c.p[m, :2]; l = np.linalg.norm(s, axis=1) + 1e-12; c.x[m, :2] -= s * np.minimum(1, mu * d[m] / l)[:, None]


def robe(out, mm):
    h = mm / 1000; H2 = max(1.7 * h, .016); m = B.Man(); L = Lying(m); t0 = time.time(); k = ROBE; half = B.TURN; c = cut(k, H2); start = m.pose(B.turns(m, B.SEWN)); standing = type("H", (), dict(head=lambda s, b: (start[b] @ np.r_[m.head(b), 1])[:3]))(); x = lay(c, k, standing) @ half.T
    waist = m.head("spine04")[2] - .01; b = m.v[m.verts("body")]; b = b[(np.abs(b[:, 2] - waist) < .03) & (np.abs(b[:, 0]) < .2)]; ra, rb, ym = np.abs(b[:, 0]).max() + .010, np.ptp(b[:, 1]) / 2 + .010, (b[:, 1].max() + b[:, 1].min()) / 2
    def held(c, uv, part, first=None):
        """The sash, and the knots that hold the upper front to the lower one (part 0 lies on top, from the neck to its right side)."""
        belt = (np.abs(uv[:, 0]) < k["chest"] + .01) & (np.abs(uv[:, 1]) > .16); q0 = np.flatnonzero((part == 0) & (uv[:, 0] < -k["over"] + .012) & (uv[:, 1] < -.10) & (uv[:, 1] > -.86)); under = np.flatnonzero((part == 1) & (uv[:, 1] < -.02)); d, j = cKDTree(uv[under]).query(uv[q0]); q0, q1 = q0[d < .02], under[j[d < .02]]; memo = {}
        def go(c, t, dt):
            i = int(t * 240)
            if memo.get("i") != i: A = L.bones(t)["spine04"]; memo.update(i=i, A=A, I=np.linalg.inv(A))
            A, I = memo["A"], memo["I"]; w = np.clip((t - .5) / 1.0, 0, 1)
            if w > 0:
                p = c.x[belt] @ I[:3, :3].T + I[:3, 3]; near = np.abs(p[:, 2] - waist) < .022 if t < 1.6 else memo.setdefault("near", first if first is not None and len(first) == len(p) else np.abs(p[:, 2] - waist) < .022); a, b_ = ra + (.34 - ra) * (1 - w), rb + (.26 - rb) * (1 - w); r = np.sqrt((p[:, 0] / a) ** 2 + ((p[:, 1] - ym) / b_) ** 2); g = np.where(near, np.maximum(r, 1), 1); p[:, 2] = np.where(near & (t >= 1.6), np.clip(p[:, 2], waist - .024, waist + .024), p[:, 2]); p[:, 0] /= g; p[:, 1] = ym + (p[:, 1] - ym) / g; c.x[belt] = p @ A[:3, :3].T + A[:3, 3]
            v = c.x[q1] - c.x[q0]; l = np.linalg.norm(v, axis=1) + 1e-9; far = np.maximum(l - (.010 + .3 * max(0, 1 - t / .7)), 0) / l * .4; c.x[q0] += v * far[:, None]; c.x[q1] -= v * far[:, None]; bed(c, dt, on=t > 4.8)
        return go
    stiff = lambda c: 1 + 10 * (c["collar"] < .05) + 3 * (c["hem"] < .022); make = lambda c, x: Cloth(x, c["uv"], c["tris"], c["part"], k["weight"], k["bend"], stiff(c), c["seams"], size=c["size"], layer=c["layer"], mid=.0)
    C = make(c, x); print("cut", len(C.x), flush=True); go = dict(dt=1 / 1800, own=.60 * H2, drag=1.6, thick=.006, mu=.15)
    hold = held(C, c["uv"], c["part"])
    for a, b_ in ((0, 1.6), (1.6, 3.0), (3.0, 5.0), (5.0, 7.0)): C.run(b_ - a, L, stitch=lambda t: .45 * max(0, 1 - t / .7), t0=a, extra=hold, **go); print(f"coarse {b_} s, {time.time() - t0:.0f} s, fastest {np.linalg.norm(C.v, axis=1).max():.2f}", flush=True); np.savez(f"{out}/robe_coarse.npz", x=C.x, t=c["tris"])
    f = cut(k, h); F = make(f, finer(c["uv"], c["part"], c["tris"], C.x, f["uv"], f["part"])); still = Lying(m, True); L.still = True; F.run(1.0, still, dt=1 / 2600, own=.60 * h, drag=1.2, thick=.0055, mu=.25, t0=8.0, extra=held(F, f["uv"], f["part"])); print(f"fine {len(F.x)}, {time.time() - t0:.0f} s, fastest {np.linalg.norm(F.v, axis=1).max():.2f}", flush=True)
    np.savez(f"{out}/robe.npz", x=F.x, uv=f["uv"], tris=f["tris"], part=f["part"], collar=f["collar"], hem=f["hem"], seam=f["seam"], edge=f["edge"], pairs=np.concatenate(f["seams"]), body=still(8.0)[0][:len(still.k)], body_t=still.t)


QUILT = dict(x=(-0.91, 0.54), y=(-0.655, 0.60), ridge=0.02, askew=0.06, weight=1.2, bend=1.2e-3, thick=.014, grip=.85)     # y: how far it reaches down from the ridge of his body, to the room and to the wall; its head end comes up to his shoulder

THROW = ((0, .55, .50, 1), (.25, .45, .62, .9), (1.0, -.20, .60, .85), (1.6, -.62, .30, .9))       # the hand: when, how far towards the head, how high, how wide it holds the edge

def quilt(out, h=.018, dt=1 / 1800, mu=1.0, name="quilt", seconds=2.0, thrown=False):
    """The quilt is let fall over him, a little askew, as it lies when somebody has turned in his sleep. thrown: a hand takes its upper edge, draws it down to his feet and lets go."""
    from scipy.spatial import Delaunay
    q = dict(QUILT, grip=0) if thrown else QUILT; R = np.load(f"{out}/robe.npz"); S = np.load(f"{out}/head.npz"); g = .01; x0, y0 = -1.30, -1.00; H = np.full((260, 200), -9.0); P = np.concatenate([(X[T] * w[:, None, :, None]).sum(2).reshape(-1, 3) for X, T in ((R["x"], R["tris"]), (R["body"], R["body_t"]), (S["socks.v"], S["socks.q"][:, :3])) for w in [np.random.default_rng(1).dirichlet((1, 1, 1), 6)]])
    i, j = ((P[:, k] - o) / g for k, o in ((0, x0), (1, y0))); np.maximum.at(H, (i.astype(int), j.astype(int)), P[:, 2]); H = np.maximum(H, 0); steep = 2.2 * g                                     # what he looks like from above, as a landscape without cliffs
    for _ in range(70): D = np.pad(H, 1, mode="edge"); H = np.maximum(H, np.max([D[:-2, 1:-1], D[2:, 1:-1], D[1:-1, :-2], D[1:-1, 2:]], 0) - steep)
    from scipy.ndimage import gaussian_filter, map_coordinates
    H = np.maximum(gaussian_filter(H, 1.2), gaussian_filter(H, 0.6)); Hx, Hy = np.gradient(H, g); away = np.array([[0, 0, -50.0]]), np.array([[0, 0, 1.0]])
    nx, ny = int((q["x"][1] - q["x"][0]) / h), int((q["y"][1] - q["y"][0]) / h); u, v = np.meshgrid(np.linspace(*q["x"], nx + 1), np.linspace(*q["y"], ny + 1), indexing="ij"); uv = np.stack([u, v], -1).reshape(-1, 2); i, j = np.meshgrid(np.arange(nx), np.arange(ny), indexing="ij"); a = i * (ny + 1) + j; odd = ((i + j) % 2).astype(bool); t = np.concatenate([np.where(odd[..., None], np.stack([a, a + ny + 1, a + 1], -1), np.stack([a, a + ny + 1, a + ny + 2], -1)).reshape(-1, 3), np.where(odd[..., None], np.stack([a + 1, a + ny + 1, a + ny + 2], -1), np.stack([a, a + ny + 2, a + 1], -1)).reshape(-1, 3)])
    L = np.maximum(gaussian_filter(H, 5), H) + .025; ys = y0 + (np.arange(200) + .5) * g; x = np.zeros((len(uv), 3)); mid = int((q["ridge"] - y0) / g)                                       # it begins spread over him, every row as long as it is
    for k, a in enumerate(uv[:: ny + 1, 0]):
        row = L[int((a - x0) / g)]; arc = np.r_[0, np.cumsum(np.hypot(g, np.diff(row)))]; w = arc[mid] + uv[: ny + 1, 1] + q["askew"] * (a + .2); yy = np.interp(w, arc, ys); at = slice(k * (ny + 1), (k + 1) * (ny + 1)); x[at] = np.stack([np.full(ny + 1, a), yy, np.interp(yy, ys, row)], 1)
    C = Cloth(x, uv, t, None, q["weight"], q["bend"], size=1 + .02 * np.sin(uv[:, 0] * 23 + 2 * np.sin(uv[:, 1] * 9)) * np.cos(uv[:, 1] * 17)); t0 = time.time()
    hand = np.flatnonzero((uv[:, 0] > q["x"][1] - 1.2 * h) & (np.abs(uv[:, 1] + .02) < .42)); grab = C.x[hand, 1].copy()
    def rim(c, t, dt):
        at = [(c.x[:, 0] - x0) / g - .5, (c.x[:, 1] - y0) / g - .5]; z, zx, zy = (map_coordinates(A, at, order=1, mode="nearest") for A in (H, Hx, Hy)); n = np.stack([-zx, -zy, 0 * z + 1], 1); n /= np.linalg.norm(n, axis=1, keepdims=True); d = (z - c.x[:, 2]) * n[:, 2] + q["thick"]; m = d > 0; c.x[m] += n[m] * d[m][:, None]
        s = c.x[m] - c.p[m]; s -= n[m] * (s * n[m]).sum(1, keepdims=True); c.x[m] -= s * np.maximum(np.minimum(1, mu * d[m] / (np.linalg.norm(s, axis=1) + 1e-12)), q["grip"] * np.clip((n[m, 2] - .45) / .25, 0, 1))[:, None]                    # cotton on cotton: what lies on top of him does not slide
        if thrown and t < THROW[-1][0]: a = [np.interp(t, [r[0] for r in THROW], [r[i] for r in THROW]) for i in (1, 2, 3)]; c.x[hand, 0] = a[0]; c.x[hand, 1] = grab * a[2]; c.x[hand, 2] = np.maximum(a[1], z[hand] + q["thick"])
        for k, s, e in ((1, -1, .540), (1, 1, .535), (0, -1, .915)): far = s * c.x[:, k] - e; w = (far > 0) & (c.x[:, 2] < .5); c.x[w, k] -= s * far[w] * .05                                       # the rails and the curtains hold it back
    C.run(seconds, lambda t: away, dt=dt, own=(.85 if thrown else .60) * h, thick=q["thick"], mu=mu, drag=2.2, extra=rim); print(f"quilt {len(C.x)}, {time.time() - t0:.0f} s, fastest {np.linalg.norm(C.v, axis=1).max():.2f}"); np.savez(f"{out}/{name}.npz", x=C.x.reshape(nx + 1, ny + 1, 3), uv=uv.reshape(nx + 1, ny + 1, 2), t=t)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("what"); ap.add_argument("--out", required=True); ap.add_argument("--mm", type=float, default=10); o = ap.parse_args(); os.makedirs(o.out, exist_ok=True)
    if o.what == "robe": robe(o.out, o.mm)
    if o.what == "quilt": quilt(o.out)
    if o.what == "thrown": quilt(o.out, h=.024, dt=1 / 1600, mu=.45, name="thrown", seconds=3.0, thrown=True)
