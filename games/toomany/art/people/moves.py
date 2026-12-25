"""How people stand, walk, sit and hold a lantern. Every pose is a set of numbers that can be mixed; turns() makes it bone turns."""
import numpy as np

from human import arm, aim, rot

# directions of upper arm and forearm (left arm at +x), legs as hip and knee angles in degrees (forwards is positive), spine: bend forwards and chest turn
STAND = dict(Lu=(.20, .03, -1), Lf=(.10, -.22, -1), Ru=(-.20, -.10, -1), Rf=(-.02, -1, -.22), Lh=0., Lk=2., Rh=0., Rk=2., Ls=0., Rs=0., bend=0., turn=0., head=0.)
CUT = dict(STAND, Lu=(.80, 0, -.62), Lf=(.80, 0, -.62), Ru=(-.80, 0, -.62), Rf=(-.80, 0, -.62))
RAISE = dict(STAND, Ru=(-.30, -1, -.18), Rf=(-.04, -.80, .62))                         # the lantern held up beside the face
OFFER = dict(STAND, Ru=(-.12, -1, -.30), Rf=(.02, -1, .05))                          # the lantern held out to light another one
REACH = dict(STAND, Lu=(.14, -1, -.42), Lf=(.02, -1, .02))                           # the free hand held out, or pointing
SIT = dict(STAND, Lh=88., Lk=88., Rh=88., Rk=88., Ls=9., Rs=9., Lu=(.26, -.30, -1), Lf=(-.10, -1, -.30), Ru=(-.26, -.30, -1), Rf=(.0, -1, -.10))
SEATED = dict(SIT, Rf=(.10, -1, -.30))                                               # a guest of the front row: both hands on the knees
HANG = dict(STAND, Lu=(.17, .02, -1), Lf=(.08, -.10, -1), Ru=(-.17, .02, -1), Rf=(-.08, -.10, -1))      # the Stand-In: both arms straight down


def mix(a, b, k):
    k = float(np.clip(k, 0, 1)); k = k * k * (3 - 2 * k); out = {}
    for n in a: x, y = np.asarray(a[n], float), np.asarray(b[n], float); x, y = (x / np.linalg.norm(x), y / np.linalg.norm(y)) if x.ndim else (x, y); out[n] = x * (1 - k) + y * k
    return out


def walk(p, amount=1.0, base=STAND):
    """p: 0..1 through two steps; the left heel comes down at 0. Legs, hips and back come from the game's own steps (src/gait.js, written down by gait.mjs); here only the free arm swings, against the leg of its side."""
    sw = .22 * amount * np.cos(p * 2 * np.pi + np.pi); return dict(base, Lu=(.20, .03 - sw, -1), Lf=(.10, -.24 - sw * 1.2, -1), gait=(p % 1, amount))


def _steps():
    global _S
    if _S is None: import json, os; _S = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "gait.json")))
    return _S


_S = None; _C = np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0]], float)                 # Blender's axes -> the game's
OURS = dict(hips="root", spine="spine03", chest="spine01", neck="neck01", head="head", thighL="upperleg01.L", shinL="lowerleg01.L", footL="foot.L", thighR="upperleg01.R", shinR="lowerleg01.R", footR="foot.R")
def beat(): return _steps()["beat"]


def _matrix(q): x, y, z, w = q; return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


def matrices(H, p, size=.955):
    """bone -> 4x4 for any pose; one with a gait takes legs, hips and back from the steps"""
    if "gait" not in p: return H.pose(turns(H, p))
    f, k = p["gait"]; S = _steps()["at"]; i = f * len(S) - .5; a, b, e = S[int(np.floor(i)) % len(S)], S[int(np.floor(i) + 1) % len(S)], i - np.floor(i); plain = H.pose(turns(H, p)); own = {}; up = {}
    for n, bone in OURS.items(): q = np.array(a["turns"][n]) * (1 - e) + np.array(b["turns"][n]) * e; q = q * k + np.array([0, 0, 0, 1.]) * (1 - k); own[bone] = _C.T @ _matrix(q / np.linalg.norm(q)) @ _C @ plain[bone][:3, :3]      # where this bone points in the end
    t = turns(H, p); now = {}
    for b_ in H.order:                                                             # as turns on top of what the bone hangs from
        par = H.bones[b_]["parent"]; A = now[par] if par else np.eye(3)
        if b_ in own: up[b_] = A.T @ own[b_]; now[b_] = own[b_]
        else: r = t.get(b_); now[b_] = A if r is None else A @ r; up[b_] = r
    M = H.pose({b_: r for b_, r in up.items() if r is not None}); d = np.eye(4); d[:3, 3] = _C.T @ (np.array(a["hips"]) * (1 - e) + np.array(b["hips"]) * e) / size * k; return {b_: d @ m for b_, m in M.items()}


def turns(H, p):
    t = {**arm(H, "L", p["Lu"], p["Lf"]), **arm(H, "R", p["Ru"], p["Rf"])}
    for s, k in (("L", 1), ("R", -1)):
        out = rot("y", -k * float(p[s + "s"])); a, b, c = (H.head(x + s) for x in ("upperleg01.", "lowerleg01.", "foot.")); plumb = aim((c - a) * [1, 1, 1], (0.35 * (c - a)[0], 0, (c - a)[2]))      # the base mesh stands with its feet apart
        t["upperleg01." + s] = out @ rot("x", -float(p[s + "h"])) @ plumb; t["lowerleg01." + s] = plumb.T @ rot("x", float(p[s + "k"])) @ plumb; t["foot." + s] = plumb.T @ rot("x", -float(p[s + "k"]) + float(p[s + "h"]) * (0.75 if p[s + "h"] < 60 else 1.0)) @ plumb @ plumb.T
    b = float(p["bend"]); t["spine05"] = rot("x", b * .5); t["spine03"] = rot("x", b * .3); t["spine01"] = rot("x", b * .2) @ rot("z", float(p["turn"])); t["neck01"] = rot("x", float(p["head"]) * .4) @ rot("z", -float(p["turn"])); t["head"] = rot("x", float(p["head"]) * .6); return t
