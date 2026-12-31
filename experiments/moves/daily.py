"""Daily life: standing about, greeting, buying and selling, sitting, eating, sleeping, children. Made like the jobs: a recorded body, hands and feet sent where they belong.

SEAT gives how high the seat is for which a sitting movement was made. What stands beside the person is in STAGE.
"""
import numpy as np
from scipy.ndimage import gaussian_filter1d
from body import *

FLOOR, STOOL, STEP = 0., .45, .12                                                  # seats: a mat, a stool, a low step or the bare ground
SIT = .10                                                                          # the hips lie so far above the seat


def idle(sk, name="m_idle_neutral_04", lo=150, hi=220):
    c = rocketbox(name, sk); c, _ = c.seam(lo, hi, 12, (0, min(len(c), 700))); c.P[:, :2] -= c.P[:, :2].mean(0); return c.solve().plant(stay=True)
def held_still(sk, n, name="m_idle_neutral_04", loop=True):                        # n frames of quiet standing, forth and back again
    c = rocketbox(name, sk); c = c.pick(20 + 20 * (1 - np.cos(np.arange(n) / (n if loop else n - 1) * 2 * np.pi))); c.loop = loop; c.P[:, :2] -= c.P[:1, :2]; return c.solve().plant(stay=True)
def bump(t, a, b, soft): return smooth((t - a) / soft) - smooth((t - b) / soft)     # 0, then 1 between a and b, then 0
def head(c, v): return c.x("Head") + (c.g("Head") * c.sk.restR[IX["Head"]].inv()).apply(v)
def mouth(c): return head(c, [0, -.115, .024])
def nod(c, a): f = c.facing(); side = np.c_[-f[:, 1], f[:, 0], np.zeros(len(c))]; return c.turn("Head", R.from_rotvec(side * np.broadcast_to(a, (len(c),))[:, None]))      # forward is more than 0
def jaw(c, a): i = [k for k in IX if "Jaw" in k]; return c.turn(i[0], R.from_rotvec(np.cross([0, 0, 1], c.facing()) * np.broadcast_to(a, (len(c),))[:, None])) if i else c
def turn_to(a, g, k):                                                              # from turn a to turn g by one and the same way round in every frame
    v = (g * a.inv()).as_rotvec(); l = np.linalg.norm(v, axis=1, keepdims=True)
    for i in range(1, len(v)):
        if v[i] @ v[i - 1] < 0: v[i] *= 1 - 2 * np.pi / l[i]
    return R.from_rotvec(v * k[:, None]) * a
def upright(d, side=(1., 0, 0)): d = unit(np.atleast_2d(np.asarray(d, float))); s = np.broadcast_to(side, d.shape); x = unit(s - d * dot(s, d)); return frame(x, np.cross(d, x), d)


# ---- standing
def stand(sk): return idle(sk, "m_idle_neutral_01", 200, 330)
def stand_wait(sk):
    c = rocketbox("m_idle_look_around_01", sk); c = c.cut(0, len(c)); c = c.round(8); c.P[:, :2] -= c.P[:, :2].mean(0); return c.solve().plant(stay=True)


def greet(sk):
    """hands together before the chest and a bow, once"""
    n = 96; c = held_still(sk, n, loop=False); t = np.arange(n); up = bump(t, 6, 68, 20); bow = bump(t, 26, 56, 18); a = {s: (c.palm(s).copy(), c.g(f"{s} Hand")) for s in "LR"}; c.bend(.50 * bow, keep=.15); mid = c.x("Spine2") * [1, 1, 0] + c.facing() * .33 + [0, 0, 1] * (c.x("Spine2")[:, 2:3] - .01)
    for s, m in (("L", 1), ("R", -1)):
        to = mid + [.012 * m, -.030 if s == "L" else .012, 0]; way = np.sin(np.pi * up)[:, None] * [.05 * m, -.06, 0]; p = a[s][0] * (1 - up[:, None]) + to * up[:, None] + way; f, q = unit([-.80 * m, -.25, .55]), unit([-.15 * m, 1., .15]); y = unit(-q + f * (q @ f)); g = frame(*(np.repeat(v[None], n, 0) for v in (f, y, np.cross(f, y)))); g = turn_to(a[s][1], g, up); c.limb(s, True, p - g.apply(PALM), np.tile([.6 * m, .35, -.8], (n, 1)), g); c.fingers(s, (.55 if s == "L" else .95) * up + .25 * (1 - up))
    return c


def pay(sk):
    """takes money out of the purse in the left hand and gives it across, once. The other person is 0.9 m away"""
    n = 105; c = held_still(sk, n, loop=False); t = np.arange(n); u = bump(t, 0, 84, 18)[:, None]; k = smooth((t - 38) / 16)[:, None] - smooth((t - 74) / 16)[:, None]; a = {s: (c.palm(s).copy(), c.g(f"{s} Hand")) for s in "LR"}; purse = np.array([.10, -.27, 1.02]) * [1, 1, sk.hip / SK["M"].hip]; give = np.array([-.03, -.50, 1.10]) * [1, 1, sk.hip / SK["M"].hip]; c.bend(.10 * k[:, 0], keep=.4)
    pick_ = np.array([.03, -.29, 1.10]) * [1, 1, sk.hip / SK["M"].hip] + np.c_[np.zeros((n, 2)), -.035 * np.sin(np.clip((t - 16) / 20, 0, 1) * np.pi * 2) ** 2]
    for s, to, f, q, curl in (("L", np.tile(purse, (n, 1)), [-.55, -.8, .1], [0, .1, 1.], .55), ("R", pick_ * (1 - k) + give * k, [.35, -.9, .0], [.55, .1, -.6], .5)):
        m = 1 if s == "L" else -1; f, q = unit(np.array(f)), unit(np.array(q)); y = unit(-q + f * (q @ f)); g = turn_to(a[s][1], frame(*(np.repeat(v[None], n, 0) for v in (f, y, np.cross(f, y)))), u[:, 0]); p = a[s][0] * (1 - u) + to * u; c.limb(s, True, p - g.apply(PALM), np.tile([.5 * m, .5, -.8], (n, 1)), g); c.fingers(s, curl * u[:, 0] + .2 * (1 - u[:, 0]))
        if s == "L": c.hold("L Hold", R.from_quat(np.tile([0, 0, 0, 1.], (n, 1))), c.palm("L") + c.g("L Hand").apply([0, .0, 0]) + [0, 0, .035])
    return nod(c, .30 * u[:, 0] * (1 - k[:, 0]) + .05 * k[:, 0])


def sell(sk):
    """behind a stall: takes something up, shows it, lays it down"""
    n = 150; c = held_still(sk, n); t = np.arange(n); lift = bump(t, 18, 112, 24)[:, None]; top = .82; down = np.array([-.16, -.42, top + .06]); show = np.array([-.10, -.44, 1.20 * sk.hip / SK["M"].hip]); turnit = np.sin(np.clip((t - 46) / 62, 0, 1) * 2 * np.pi)[:, None]; p = down * (1 - lift) + show * lift + np.array([.05, .0, .02]) * turnit; c.bend(.38 - .30 * lift[:, 0], 0, .10 * turnit[:, 0], keep=.55)
    c.lay("R", p, [.30, -.90, .25], [.35, .25, 1.], pole=[-.5, .45, -.8], curl=.45); c.hold("R Hold", R.from_rotvec([0, 0, 1.] * (.5 * turnit)), c.palm("R") + [0, 0, .045]); c.lay("L", np.tile([.25, -.25, top + .03], (n, 1)), [-.2, -1., 0], [0, 0, -1.], pole=[.7, .4, -.5], curl=.15); return nod(c, .22 * (1 - lift[:, 0]) - .03 * lift[:, 0])


def call_wares(sk):
    """a hand beside the mouth, two long calls"""
    n = 130; c = held_still(sk, n); t = np.arange(n); a = np.clip(bump(t, 10, 44, 8) + bump(t, 64, 108, 8), 0, 1); a = gaussian_filter1d(a, 2, mode="wrap"); c.bend(-.06 + .14 * a, 0, .16 * np.sin(2 * np.pi * t / n), keep=.35); nod(c, -.10 * a); jaw(c, .06 + a * (.24 + .05 * np.sin(t * .9))); m = head(c, [-.080, -.140, -.030]); f = c.facing(); c.lay("R", m, f * .55 + [0.05, 0, .85], np.cross([0, 0, 1.], f) * 1. - f * .1, pole=[-.8, .1, -.7], curl=.22)
    c.lay("L", c.x("L Thigh") + [.115, -.03, .07], [-.35, -.55, -.6], [-1., .1, -.1], pole=[1., .5, -.1], curl=.35); return c


# ---- sitting
def seated(sk, seat, feet, y=0., n=None, back=0., look="m_sit_chair_idle_neutral_01"):
    """the quiet upper body of somebody on a chair, set on any seat. feet: side -> (x, y, height of the ankle, way of the knee, turn of the foot)"""
    c = rocketbox(look, sk); c, _ = c.seam(150, 230, 12, (0, 600))
    if n: c = c.pick(np.arange(n) * len(c) / n); c.loop = True
    n = len(c); c.P = np.c_[c.P[:, 0] - c.P[:, 0].mean(), c.P[:, 1] - c.P[:, 1].mean() + y, np.full(n, seat + SIT)]; c.solve(); c.bend(back, keep=.6)
    for s, (x, fy, z, knee, g) in feet.items(): c.limb(s, False, np.tile([x, fy, z], (n, 1)), np.tile(knee, (n, 1)), R.from_quat(np.repeat((g * sk.flat[s]).as_quat()[None], n, 0)))
    return c
def on_heels(sk, n=None, back=.0):                                                # knees, shins and the backs of the feet on the mat, the seat on the heels
    l1, l2 = (np.linalg.norm(sk.off[IX[k]]) for k in ("L Calf", "L Foot")); knee = .062; drop = .13 + SIT - knee; x = .13 - .09; y = .02 - np.sqrt(l1 ** 2 - drop ** 2 - x ** 2) + np.sqrt(l2 ** 2 - .055 ** 2); return seated(sk, FLOOR + .13, {s: (.075 * m, y, .058, [.22 * m, -1., .0], R.from_rotvec([0, 0, -.12 * m]) * R.from_rotvec([np.pi - .16, 0, 0])) for s, m in (("L", 1), ("R", -1))}, n=n, back=back)
def on_stool(sk, n=None, back=.0): return seated(sk, STOOL, {s: (.13 * m, -.40 if s == "L" else -.36, sk.ankle, [.22 * m, -1., .5], R.from_rotvec([0, 0, .22 * m])) for s, m in (("L", 1), ("R", -1))}, n=n, back=back)
def lap(c, s, far=.62, inward=.35):                                                # a hand rests on the thigh
    m = 1 if s == "L" else -1; a, b = c.x(f"{s} Thigh"), c.x(f"{s} Calf"); d = unit(b - a); up = unit(np.array([0, 0, 1.]) - d * d[:, 2:3]); return c.lay(s, a + (b - a) * far + up * .094, d + np.array([-inward * m, 0, 0]), -up, pole=[.7 * m, .5, -.3], curl=.34)


def sit_floor(sk): c = on_heels(sk); lap(c, "L", .36); return lap(c, "R", .36)
def sit_stool(sk): c = on_stool(sk, back=.06); lap(c, "L"); return lap(c, "R")
def sit_ground(sk):
    """on a low step or the ground, knees up, the arms round them"""
    c = seated(sk, STEP, {s: (.12 * m, -.42, sk.ankle, [.25 * m, -.6, 1.], R.from_rotvec([0, 0, .15 * m])) for s, m in (("L", 1), ("R", -1))}, back=.42 if sk.sex == 'M' else .52); k = (c.x("L Calf") + c.x("R Calf")) / 2; c.lay("L", k + [-.05, -.075, -.075], [-1., -.15, -.15], [.1, 1., -.1], pole=[.8, .3, -.5], curl=.45); return c.lay("R", k + [.03, -.10, -.045], [1., -.1, -.15], [-.1, 1., -.1], pole=[-.8, .3, -.5], curl=.45)


def eat(sk, seat=on_stool):
    """the bowl in the left hand near the mouth, sticks in the right: three mouthfuls"""
    n = 144; c = seat(sk, n, .10); t = np.arange(n); k = np.where(t < 120, .5 - .5 * np.cos(2 * np.pi * np.clip(t, 0, 120) / 40), 0); k = gaussian_filter1d(k, 1.5, mode="wrap"); nod(c, .20 + .05 * k); m = mouth(c); m = gaussian_filter1d(m, 3, axis=0, mode="wrap"); bowl = m + [.02, -.135, -.175] + np.c_[np.zeros((n, 2)), .05 * k]; jaw(c, .16 * np.clip(k * 1.6 - .5, 0, 1) + .03 * np.maximum(0, np.sin(t * .75)) * (1 - k))
    c.lay("L", bowl + [.035, .0, -.022], [-.62, -.75, .15], [-.15, .0, 1.], pole=[.6, .35, -.8], curl=.40); c.hold("L Hold", R.from_rotvec([1., 0, 0] * (-.12 * k)[:, None]), bowl)
    tip = bowl + [0, 0, .035] + np.c_[.02 * np.sin(t * .7) * (1 - k), .01 * np.cos(t * .7) * (1 - k), np.zeros(n)]; tip = tip * (1 - k[:, None]) + (m + [-.004, -.012, -.004]) * k[:, None]; d = unit(np.array([.52, .20 , -.42]) * (1 - k[:, None]) + np.array([.62, .62, .05]) * k[:, None]); hand = tip - d * .175; c.grip("R", hand, -d, pole=[-.75, .25, -.65], curl=.62, free=.5); c.hold("R Hold", upright(d), hand); return c


def drink(sk, seat=on_stool):
    """a cup goes to the mouth twice, the left hand below it"""
    n = 168; c = seat(sk, n, .03); t = np.arange(n); k = gaussian_filter1d(bump(t, 12, 52, 18) + .0 * t, 1.5, mode="wrap"); k = k + gaussian_filter1d(bump(t, 88, 128, 18), 1.5, mode="wrap"); sip = gaussian_filter1d(bump(t, 32, 46, 8) + bump(t, 108, 122, 8), 2, mode="wrap"); nod(c, .06 * (1 - k) - .16 * sip); m = gaussian_filter1d(mouth(c), 2, axis=0, mode="wrap"); rest_ = c.x("Spine1") + c.facing() * .30 + [0, 0, .03]
    tilt = R.from_rotvec([1., 0, 0] * (-.75 * sip - .12 * k)[:, None]); lip = tilt.apply([0, .034, .035]); p = rest_ * (1 - k[:, None]) + (m + [0, -.012, 0] - lip) * k[:, None]; up = tilt.apply([0, 0, 1.]); c.grip("R", p + tilt.apply([-.012, 0, 0]), up, pole=[-.75, .3, -.7], curl=.55, free=.2); c.hold("R Hold", tilt, p); c.lay("L", p - up * .050 + [.02, 0, 0], [-.75, -.5, .15], up, pole=[.75, .3, -.7], curl=.25); return c


def sleep_side(sk):
    """lies on the left side, the head at the left hand of the place, looking the way the place looks; knees drawn up, breathing"""
    n = 150; c = seated(sk, .8, {}, n=n); t = np.arange(n); br = np.sin(2 * np.pi * t / 75); c.L[:] = c.L[:1]; H = 1.0; c.P = np.tile([0., 0, H], (n, 1)); f = c.facing(); c.L[:, 0] = (yaw(-np.arctan2(f[:, 0], -f[:, 1])) * R.from_quat(c.L[:, 0])).as_quat(); c.solve(); c.bend(.30 + .014 * br, -.05, 0, keep=.35)
    for s, x, y, z in (("L", .115, .12, .47), ("R", -.02, -.02, .43)): c.limb(s, False, np.tile([x, y, H - z], (n, 1)), np.tile([.05, -1., .15], (n, 1)), R.from_quat(np.repeat((R.from_rotvec([.75, 0, 0]) * sk.flat[s]).as_quat()[None], n, 0)))
    hd = head(c, [.080, -.055, .03]); c.lay("L", hd, [-.05, -.35, .9], [-1., 0, 0], pole=[-.45, -1., -.5], curl=.15); c.lay("R", c.x("Spine2") + [.09, -.30, -.10], [.45, -.75, .1], [.9, .3, 0], pole=[-.4, -.8, -.8], curl=.35); c.asked = {}
    lie = R.from_rotvec([0, np.pi / 2, 0]); p0 = np.array([0, 0, H]); c.L[:, 0] = (lie * R.from_quat(c.L[:, 0])).as_quat(); c.P = lie.apply(c.P - p0); c.solve()
    a, b = c.x("L UpperArm")[0], c.x("L Thigh")[0]; by = R.from_rotvec([0, np.arcsin((a[2] - .055 - b[2] + .11) / (a[0] - b[0])), 0]); c.L[:, 0] = (by * R.from_quat(c.L[:, 0])).as_quat(); c.P = by.apply(c.P); c.solve(); c.P += [-.30, .10, .055 - c.x("L UpperArm")[0, 2]]; return c.solve()      # shoulder and hip both on the bed


# ---- children (the same bones, drawn smaller)
def child_run(sk):
    W = rocketbox("f_run_funny_01", sk); N = len(W) - 1; st = (W.P[-1] - W.P[0])[:2]; c = W.cut(0, N); c.loop = True; c.way = np.c_[np.outer(np.arange(N) / N, st), np.zeros(N)]; c.stride = np.array([0., st[1]]); c.floor(); return c
def child_squat_play(sk):
    """squats and moves pebbles about on the ground"""
    from jobs import squat
    n = 150; c = squat(sk, n, low=.27, heels=.02, wide=.16); t = np.arange(n) / 30.; c.bend(.24 + .04 * np.sin(2 * np.pi * t / 5), 0, .08 * np.sin(2 * np.pi * t / 5), keep=.45); u = (t % 1.25) / 1.25; i = np.floor(t / 1.25).astype(int) % 4; S = np.array([[-.16, -.44], [.03, -.50], [-.04, -.38], [.10, -.42]]); a, b = S[i], S[(i + 1) % 4]; go = smooth(np.clip((u - .25) / .6, 0, 1))[:, None]; p = np.c_[a * (1 - go) + b * go, .055 + .09 * np.sin(np.pi * go[:, 0])]
    c.lay("R", p, [.2, -.75, -.65], [.2, .55, -.8], pole=[-.8, .3, .0], curl=.40 + .25 * np.sin(np.pi * go[:, 0])); k = c.x("L Calf"); c.lay("L", k + [-.03, -.02, .075], [-.8, -.6, -.15], [0, -.1, -1.], pole=[.9, .2, -.3], curl=.3); q = np.mean(S, 0); from jobs import look_at; return look_at(c, np.array([*q, .03]), .6)


DAILY = dict(stand=stand, stand_wait=stand_wait, greet=greet, pay=pay, sell=sell, call_wares=call_wares, sit_floor=sit_floor, sit_stool=sit_stool, sit_ground=sit_ground, eat=eat, eat_floor=lambda sk: eat(sk, on_heels), drink=drink, drink_floor=lambda sk: drink(sk, on_heels), sleep_side=sleep_side, child_run=child_run, child_squat_play=child_squat_play)
WORK_STANDING = ("sell", "call_wares", "child_squat_play")                          # these may bring the whole body along when an arm is too short
QUIET = ("stand", "stand_wait", "sit_floor", "sit_stool", "sit_ground", "sleep_side")
SEAT = dict(sit_floor=FLOOR, sit_stool=STOOL, sit_ground=STEP, eat=STOOL, eat_floor=FLOOR, drink=STOOL, drink_floor=FLOOR, sleep_side=0.)
TOOLS = dict(pay=[("purse", "L Hold")], sell=[("goods", "R Hold")], eat=[("bowl", "L Hold"), ("sticks", "R Hold")], drink=[("cup", "R Hold")]); TOOLS |= dict(eat_floor=TOOLS["eat"], drink_floor=TOOLS["drink"])
STAGE = dict(sell="stall", sit_floor="mat", eat_floor="mat", drink_floor="mat", sit_stool="stool", eat="stool", drink="stool", sit_ground="step", sleep_side="bed", child_squat_play="pebbles")
