"""People with the other animals (beasts.py): riding a donkey or a camel. Leading, herding and ploughing are ways of walking and stand in walks.py.

As in ride.py every clip is made for one clip of the animal, has as many moments, and both play with the same u. The space is that of the animal: it stands at 0, 0 and looks along -y."""
import json, os
import numpy as np
from body import *
from daily import seated, SIT
from jobs import look_at, ride
from times import spun
from work import wave

_D = os.path.dirname(os.environ.get("HORSE", os.path.join(os.path.dirname(os.path.abspath(__file__)), "made_horse.npz"))); _B = dict(np.load(f"{_D}/made_beasts.npz")); PACE = {k: {c["id"]: c for c in j["clips"]} for k, j in json.load(open(f"{_D}/beasts.json")).items()}
def on_beast(kind, clip, p, w):
    """a point of the animal at rest, carried by the bones w, in all moments: places and turns"""
    Q, X, rest, names = (_B[f"{kind}_{k}"] for k in (clip + "_Q", clip + "_X", "rest", "names")); names = list(names); o = 0; q = np.zeros((len(Q), 4))
    for b, a in w.items(): i = names.index(b); g = R.from_quat(Q[:, i]); o = o + a * (g.apply(np.array(p) - rest[i]) + X[:, i]); z = g.as_quat(); q += a * z * np.sign(z[:, 3:4])
    return o, R.from_quat(unit(q))
# seat: where one sits; foot: how far out, how far forward, how much below the seat; hands: over the seat, before it
SADDLE = dict(donkey=dict(seat=(0, .10, 1.10), foot=(.315, -.07, .74), hands=(-.30, .20), bones={"Spine1": .5, "Spine2": .5}), camel=dict(seat=(0, -.04, 2.03), foot=(.43, -.10, .73), hands=(-.33, .30), bones={"Spine1": .6, "Spine2": .4}))
PACES = dict(donkey=("stand", "walk", "trot", "start", "stop", "walk_trot", "trot_walk"), camel=("stand", "walk", "start", "stop")); SIDE = ("stand", "walk", "start", "stop"); SOFT = dict(trot=.35, walk_trot=None, trot_walk=None)
def _ride(kind, pace, side=False):
    K = SADDLE[kind]; C = PACE[kind][pace]
    def f(sk):
        p, g = on_beast(kind, pace, K["seat"], K["bones"]); n = len(p); own = pace == "stand"; m0 = np.array(K["seat"]); c = seated(sk, m0[2], {}, n=n if own else 120, look="f_sit_chair_idle_neutral_01" if side else "m_sit_chair_idle_neutral_01"); t = np.linspace(0, 1, n)
        if not own: c = c.pick(np.zeros(n))
        c.loop = C["loop"]; soft = {"trot": np.full(n, .35), "walk_trot": .35 * smooth(t), "trot_walk": .35 * (1 - smooth(t))}.get(pace, np.zeros(n)); calm = p + (m0 - p) * soft[:, None]; tilt = g.as_rotvec(); own_ = c.P - [0, 0, m0[2] + SIT]; c.P = np.c_[own_[:, 0] * .4 + calm[:, 0], calm[:, 1] + .02, calm[:, 2] + SIT]
        if side: c = spun(c, 1.12, m0); c.P = c.P + [.03, 0, 0]
        c.L[:, 0] = (R.from_rotvec(tilt * [.45, .5, .5]) * R.from_quat(c.L[:, 0])).as_quat(); c.solve(); low = K["foot"][2] - (0 if sk.sex == "M" else .05)
        for s, m in (("L", 1), ("R", -1)):
            if side: at = m0 + [.40 + .02 * m, .04 + .10 * m, -low + .10 - .03 * m]; knee = [1., -.35, .15]; turn = yaw(np.full(n, 1.25 + .12 * m))
            else: at = m0 + [K["foot"][0] * m, K["foot"][1], -low]; knee = [.55 * m, -1., .25]; turn = yaw(np.full(n, .20 * m))
            f_, _ = on_beast(kind, pace, at, K["bones"]); sway = np.zeros(n) if not C["stride"] else .012 * wave(n, 2 if side else 1, .25 * m); c.limb(s, False, f_ + np.c_[0 * sway, sway, 0 * sway] + [0, 0, sk.ankle * .5], np.tile(knee, (n, 1)), turn * R.from_rotvec(np.tile([.34, 0, 0], (n, 1))) * R.from_quat(np.repeat(sk.flat[s].as_quat()[None], n, 0)))
        o, _ = on_beast(kind, pace, m0 + [0, K["hands"][0], K["hands"][1]], K["bones"]); o = o.mean(0) + (o - o.mean(0)) * .7
        if side:
            c.bend(.05, 0, -.62, keep=.75); c.grip("L", o + [.13, .06, -.04], [-.5, -.5, .6], pole=[.7, .5, -.8], curl=.95); c.hold("L Hold", yaw(np.zeros(n)), o + [.13, .06, -.04]); b, _ = on_beast(kind, pace, m0 + [-.17, .13, -.015], K["bones"]); c.lay("R", b, [-.4, .3, -.2], [0, 0, -1.], pole=[-.8, .5, .1], curl=.15)
        else:
            c.bend(.05, keep=.75)
            for s, m in (("L", 1), ("R", -1)): at = o + [.045 * m, .012 * m, 0]; c.grip(s, at, [-.35 * m, -.45, 1.], pole=[.55 * m, .8, -.7], curl=.95); c.hold(f"{s} Hold", yaw(np.zeros(n)), at)
        c = look_at(c, np.array([0, -9., m0[2] + .55]), .5)
        if C["stride"]: go = np.c_[np.zeros(n), -np.arange(n) / n * C["stride"], np.zeros(n)]; c.way = go.copy(); c.P = c.P + go; c.held = {s: (q, x + go) for s, (q, x) in c.held.items()}; c.stride = np.array([0, -C["stride"]]); c.loop = True; c.wide = .02; c.solve()      # the wind of the pace is in the clothes
        return c
    return f
HERDS = {f"ride_{k}_{p}": _ride(k, p) for k in PACES for p in PACES[k]} | {f"side_donkey_{p}": _ride("donkey", p, True) for p in SIDE}
for name in HERDS: _, k, p = name.split("_", 2); ride.HORSE[name] = f"{k}.{p}"; ride.MOUNTED[name] = SADDLE[k]["seat"][2]
ride.JOINS |= {f"{a}_{p}": tuple(f"{a}_{q}" for q in e) for a in ("ride_donkey", "ride_camel", "side_donkey") for p, e in (("start", ("stand", "walk")), ("stop", ("walk", "stand")), ("walk_trot", ("walk", "trot")), ("trot_walk", ("trot", "walk"))) if f"{a}_{p}" in HERDS}
