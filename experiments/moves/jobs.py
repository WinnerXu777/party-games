"""Jobs and daily life. Each function gives one clip for one set of lengths. The body comes from a recording, the hands are then put on the tool, and the tool on what it works on.

Tools stand in the sockets of the skeleton (Hold, Shoulder, Back): z along the handle towards the head of the tool. STAGE says what stands on the ground beside the person, in the person's space.
"""
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.signal import argrelmin
from body import *
from walks import gait, GAITS, TOOLS as CARRY

wrap = lambda c: "wrap" if c.loop else "nearest"
soft = lambda c, x, s: gaussian_filter1d(x, s, axis=0, mode=wrap(c))
FRONT = np.array([0, -1., 0]); UP = np.array([0, 0, 1.])


def recorded(name, sk, a, z, lo=None, hi=None, over=10, fast=.3, feet=True):
    """a stretch of a CMU recording that goes round, standing over the middle"""
    c = cmu(name, sk, a, z).floor()
    if lo: c, best = c.seam(lo, hi, over)
    v = gaussian_filter1d(c.facing(), 8, axis=0, mode=wrap(c)).mean(0); r = R.from_rotvec([0, 0, -np.arctan2(v[0], -v[1])]); c.L[:, 0] = (r * R.from_quat(c.L[:, 0])).as_quat(); m = (c.x("L Foot").mean(0) + c.x("R Foot").mean(0)) / 2; c.P = r.apply(c.P - m * [1, 1, 0]); c.solve(); m = (c.x("L Foot").mean(0) + c.x("R Foot").mean(0)) / 2; c.P -= m * [1, 1, 0]; c.solve()
    return c.plant(stay=True) if feet else c


def handle(c, rear, front, sock, apart, smooth_=1.2, d=None, mid=None, rear_pole=None, front_pole=None):
    """both hands on one handle: the line through the recorded palms, kept straight. front: the hand nearer to the head of the tool. The socket stands in the front hand"""
    a, b = c.palm(rear).copy(), c.palm(front).copy(); d = unit(soft(c, b - a, smooth_)) if d is None else unit(d); m = soft(c, (a + b) / 2, .7) if mid is None else mid; A, B = m - d * apart / 2, m + d * apart / 2; return grips(c, rear, front, sock, A, B, d, rear_pole, front_pole)
def grips(c, rear, front, sock, A, B, d, rear_pole=None, front_pole=None, side=None):
    for _ in range(2): c.grip(rear, A, d, rear_pole); c.grip(front, B, d, front_pole)
    s = np.broadcast_to([1., 0, 0] if side is None else side, (len(c), 3)); x = unit(s - d * dot(s, d)); return c.hold(sock, frame(x, np.cross(d, x), d), B)


def look_at(c, p, much=.7):                                                        # the head turns towards a place
    h = c.x("Head"); v = unit(np.broadcast_to(p, h.shape) - h); f = (c.g("Head") * c.sk.restR[IX["Head"]].inv()).apply([0, -1, .0]); by = spin(f, v).as_rotvec() * much; return c.turn("Head", R.from_rotvec(gaussian_filter1d(by, 3, axis=0, mode=wrap(c)) * 1.))


# ---- the jobs
def sweep(sk):
    c = recorded("13_23", sk, 40, 420, 110, 230); a, b = c.palm("R"), c.palm("L"); hi = ("R", "L") if a[:, 2].mean() > b[:, 2].mean() else ("L", "R"); u, l = c.palm(hi[0]).copy(), c.palm(hi[1]).copy(); d = unit(soft(c, l - u, 2.)); d = d * [1, 1, 0] * .8 + [0, 0, -.9]; d[:, 1] = np.minimum(d[:, 1], -.30); d = unit(soft(c, d, 1.5)); long = 1.42; t = u + d * ((u[:, 2] - .03) / -d[:, 2])[:, None]; t = soft(c, t, 1.2); lift = np.maximum(0, np.gradient(soft(c, t[:, 1], 2)) * FPS) * .03; t[:, 2] = .02 + lift; u2 = t + unit(u - t) * (long - .12); d = unit(t - u2)
    grips(c, *hi, "R Hold", u2, u2 + d * .46, d); look_at(c, t, .6); c.hold("R Hold", R.from_quat(c.held["R Hold"][0]), u2 + d * .46); return c


def swing(c, rear, front, long, goal, apart, down, lean=.35, low=.05, wide=5, order=12, up=None, pull=0.):
    """axe, hoe, pick: the recorded swing, led so that the head of the tool lands on `goal`, with the handle along `down` when it lands"""
    a, b = c.palm(rear).copy(), c.palm(front).copy(); d = unit(soft(c, b - a, 2.)); n = len(c); t = np.arange(n); z = soft(c, ((a + b) / 2)[:, 2], 1.2); lows = [i for i in argrelmin(z, order=order, mode="wrap")[0] if z[i] < z.min() + .4 * np.ptp(z)]; near = np.stack([((t - i + n / 2) % n - n / 2) for i in lows]); w = np.exp(-(near / wide) ** 2 / 2).max(0); w = w[:, None]
    down = unit(np.array(down, float)); up = unit(np.array([.05, .55, .85] if up is None else up, float)); high = smooth((z - z.min()) / np.ptp(z))[:, None]; d = unit(d * .35 + (up * high + down * (1 - high)) * .65); d = unit(d * (1 - w) + down * w); d = unit(soft(c, d, 1.0))
    m = (a + b) / 2; land = goal - down * (long + apart / 2); D = np.stack([land - m[i] for i in lows]); ww = np.exp(-(near / (wide * 1.6)) ** 2 / 2); D = (ww.T @ D) / np.maximum(ww.sum(0), 1)[:, None]
    c.bend(soft(c, lean * w[:, 0], 1.5), keep=.4); c.drop(np.c_[np.zeros((n, 2)), -soft(c, low * w[:, 0], 2.)]); m = m + D; return c, m, d, lows, w


def chop(sk):
    goal = np.array([-.02, -.82, .62]); c = recorded("80_71", sk, 84, 236, 60, 125); c, m, d, lows, w = swing(c, "L", "R", .52, goal, .24, [0, -.93, -.36], .30, .06); grips(c, "L", "R", "R Hold", m - d * .12, m + d * .12, d); return look_at(c, goal + [0, 0, .1], .7)


def hoe(sk):
    goal = np.array([0, -.95, .0]); c = recorded("80_05", sk, 84, 215, 50, 110); c, m, d, lows, w = swing(c, "L", "R", .74, goal, .36, [0, -.80, -.62], .32, .07, up=[.05, .15, .95]); grips(c, "L", "R", "R Hold", m - d * .18, m + d * .18, d); return look_at(c, goal + [0, 0, .1], .7)


def beat_curve(t, up=.62, hit=.86):                                                # 0 down, 1 up: slowly up, quickly down, a small bounce
    t = t % 1.; return np.where(t < up, smooth(t / up), np.where(t < hit, 1 - smooth((t - up) / (hit - up)) ** 1.4, .10 * np.sin(np.pi * (t - hit) / (1 - hit))))


def hammer_forge(sk):
    c = recorded("79_13", sk, 40, 125, 60, 84); n = 120; c = c.pick(np.linspace(0, len(c) - 1.001, n)); c.loop = True
    k = beat_curve(np.arange(n) / 40.); heavy = np.where(np.arange(n) >= 80, .35, 1.); k = k * heavy; k = soft(c, k, .8); goal = np.array([-.08, -.62, .80]); c.feet({"L": (.17, -.16, .1), "R": (-.17, .16, -.35)}); c.bend(.38 - .22 * k, 0, -.18 * k, keep=.3); c.drop(np.c_[np.zeros(n), -.04 * (1 - k), -.045 - .03 * (1 - k)])
    long = .30; p0 = goal + [-.05, long * .93, .115]; p1 = np.array([-.27, -.23, 1.50]); a = np.sin(np.pi * k) * .10; p = p0 * (1 - k[:, None]) + p1 * k[:, None] + np.c_[-a, a * .3, np.zeros(n)]; d = unit(np.stack([np.full(n, .05), -np.cos(k * 1.95), np.sin(k * 1.95) - .1], 1)); c.grip("R", p, d, pole=[-.7, .5, -.6]); c.hold("R Hold", frame(unit(np.cross(np.cross(d, [1., 0, 0]), d)), unit(np.cross(d, [1., 0, 0])), d), p)
    turnover = smooth((np.arange(n) - 84) / 12) - smooth((np.arange(n) - 108) / 10); tong = goal + [.05, .34, .0]; q = np.broadcast_to(tong, (n, 3)) + np.c_[.02 * turnover, .05 * turnover, .02 * turnover]; dt = unit(goal + [0, .04, .015] - q); c.grip("L", q, dt, pole=[.8, .5, -.5]); x = R.from_rotvec(dt * (turnover * np.pi / 2)[:, None]).apply([1., 0, 0]); x = unit(x - dt * dot(x, dt)); c.hold("L Hold", frame(x, np.cross(dt, x), dt), q); return look_at(c, goal, .8)


def cook(sk):
    c = recorded("80_16", sk, 55, 270, 110, 190); n = len(c); wok = np.array([.0, -.56, .80]); r = c.palm("R").copy(); r = soft(c, r - r.mean(0), 1.5); r = r / max(abs(r[:, :2]).max(), .02) * .105; r[:, 2] = np.clip(r[:, 2], -.02, .05); t = np.arange(n) / n * 2 * np.pi; tip = wok + [0, 0, .03] + np.c_[r[:, 0] + .03 * np.sin(3 * t), r[:, 1], np.maximum(0, r[:, 2]) + .03 * np.maximum(0, np.sin(4 * t)) ** 2]
    c.bend(.16, keep=.4); hand = tip + unit(np.c_[-.35 + r[:, 0], .62 + r[:, 1] * .8, np.full(n, .62)]) * .36; d = unit(tip - hand); c.grip("R", hand, d, pole=[-.7, .5, -.7]); s = np.broadcast_to([1., 0, 0], (n, 3)); x = unit(s - d * dot(s, d)); c.hold("R Hold", frame(x, np.cross(d, x), d), hand)
    c.grip("L", wok + [.27, .02, .115], [.1, -1, 0.], pole=[.8, .4, -.6]); return look_at(c, wok, .75)


def squat(sk, n, low=.30, heels=.04, wide=.17, seat=None):                         # down on both feet, knees apart, as one squats at the water
    c = rocketbox("m_crouch_idle", sk); c = c.pick(np.arange(n) % 206); c.loop = True; c.P = np.c_[c.P[:, 0] - c.P[:, 0].mean() * 1., c.P[:, 1] - c.P[:, 1].mean() + .20, np.full(n, low)]; f = c.facing(); c.L[:, 0] = (yaw(-np.arctan2(f[:, 0], -f[:, 1])) * R.from_quat(c.L[:, 0])).as_quat(); c.solve()
    for s, m in (("L", 1), ("R", -1)): g = yaw(.35 * m * np.ones(n)) * R.from_rotvec([heels * 5, 0, 0]) * R.from_quat(np.repeat(c.sk.flat[s].as_quat()[None], n, 0)); c.limb(s, False, np.tile([wide * m, .02, sk.ankle + heels], (n, 1)), np.tile([.55 * m, -1, .5], (n, 1)), g)
    return c


def wash_clothes(sk):
    n = 168; c = squat(sk, n); t = np.arange(n); k = np.where(t < 120, beat_curve(t / 30.), 0) * np.where(t < 120, 1 - .25 * (np.arange(n) // 30 % 2), 0); k = soft(c, k, .7); fold = smooth((t - 122) / 10) - smooth((t - 156) / 10); stone = np.array([0, -.58, .16]); c.bend((.30 if sk.sex == "F" else .20) + .16 * (1 - k), 0, -.12 * k, keep=.4)
    rub = fold * np.sin((t - 122) / 34 * 2 * np.pi * 2); goal = stone + [-.02, 0, .07]; p0 = goal + [-.05, .30, .06]; p1 = np.array([-.30, -.32, .98]); p = p0 * (1 - k[:, None]) + p1 * k[:, None] + np.c_[-.06 * fold, .10 * fold + .0 * rub, .05 * fold]; d = unit(np.stack([np.full(n, .10), -np.cos(k * 1.8), np.sin(k * 1.8) - .12], 1)); c.grip("R", p, d, pole=[-.8, .3, -.4]); s = np.tile([1., 0, 0], (n, 1)); x = unit(s - d * dot(s, d)); c.hold("R Hold", frame(x, np.cross(d, x), d), p)
    q = stone + [.12, .07, .072] + np.c_[-.10 * fold + .0 * rub, -.07 * fold + .07 * rub, .03 * fold * (1 + rub)]; c.lay("L", q, [-.45, -.8, -.25], [-.25, -.1, -1.], pole=[.8, .3, -.2], curl=.45); return look_at(c, stone, .6)


def draw_water(sk):
    """hand over hand on the rope of a well: each hand pulls down and close, lets go, reaches up again"""
    n = 96; c = rocketbox("m_idle_neutral_04", sk); c = c.pick(np.interp(np.arange(n), [0, n / 2, n], [0, 40, 0])); c.loop = True; c.feet({"L": (.16, -.17, .05), "R": (-.16, .17, -.35)}); u = np.arange(n) / 48.; rope = np.array([0, -.50, 0]); c.P[:, 1] -= .02; c.drop(np.c_[np.zeros(n), .02 * np.sin(2 * np.pi * u * 2), -.05 + .015 * np.cos(2 * np.pi * u * 2)]); c.bend(.17 + .07 * np.cos(2 * np.pi * u * 2), .05 * np.sin(2 * np.pi * u), .16 * np.sin(2 * np.pi * u), keep=.6)
    for s, o, m in (("R", 0., -1), ("L", .5, 1)):
        q = (u + o) % 1.; pull = q < .56; e = np.where(pull, q / .56, (q - .56) / .44); z = np.where(pull, 1.46 - .52 * (e * .5 + .5 * smooth(e)), .94 + .52 * smooth(e)); away_ = np.where(pull, 0, np.sin(np.pi * e)); p = np.c_[rope[0] + .055 * m * away_ + .004 * m, rope[1] + .10 * away_, z]; p = soft(c, p, 1.0); c.grip(s, p, [0, .05, 1.], pole=[.55 * m, .45, -.8], curl=np.clip(soft(c, np.where(pull, .95, .45), 1.5), 0, 1))
    c.hold("R Hold", R.from_quat(np.tile([0, 0, 0, 1.], (n, 1))), np.tile(rope + [0, 0, 1.0], (n, 1))); return look_at(c, rope + [0, -.05, .7], .5)


def talkers(name, sk, lo=150, hi=290):
    c = rocketbox(name, sk); lo = min(lo, len(c) - 50); c, _ = c.seam(lo, hi, 12, (0, min(len(c), 900))); c.P[:, :2] -= c.P[:, :2].mean(0); return c.solve().plant(stay=True)
def talk(sk): return talkers("m_gestic_talk_neutral_02", sk)
def talk_f(sk): return talkers("f_gestic_talk_neutral_02", sk)
def listen(sk): return talkers("m_gestic_listen_accept_01", sk)
def haggle(sk): return talkers("m_gestic_talk_excited_01", sk)


JOBS = dict(sweep=sweep, chop_wood=chop, hoe=hoe, hammer_forge=hammer_forge, cook=cook, wash_clothes=wash_clothes, draw_water=draw_water, talk=talk, talk_f=talk_f, listen=listen, haggle=haggle)
JOBS = {k: (lambda f: lambda sk: f(sk).reach())(f) for k, f in JOBS.items()}          # nobody holds what the arm cannot reach
import daily; JOBS |= {k: (lambda f: lambda sk: f(sk).reach())(f) if k in daily.WORK_STANDING else f for k, f in daily.DAILY.items()}
TOOLS = dict(sweep=[("broom", "R Hold")], chop_wood=[("axe", "R Hold")], hoe=[("hoe", "R Hold")], hammer_forge=[("hammer", "R Hold"), ("tongs", "L Hold")], cook=[("ladle", "R Hold")], wash_clothes=[("beater", "R Hold")], draw_water=[])
STAGE = dict(chop_wood="block", hammer_forge="anvil", cook="stove", wash_clothes="stone", draw_water="well", hoe="soil")
TOOLS |= daily.TOOLS; STAGE |= daily.STAGE
import work; JOBS |= {k: (lambda f: lambda sk: work.stretch(f(sk)))(f) if k in work.FIXED_REACH else f if k in work.FIXED else (lambda f: lambda sk: f(sk).reach())(f) for k, f in work.WORK.items()}
TOOLS |= {k: [(t, "") for t in v] for k, v in work.TOOLS.items()}; STAGE |= work.STAGE; SEAT = daily.SEAT | work.SEAT
import times; JOBS |= {k: times.held_by(f, (lambda c: c.reach()) if k in times.REACH else work.stretch if k in times.SITS else lambda c: c) for k, f in times.TIMES.items()}; SEAT |= times.SEAT
TOOLS |= {k: [(t, "") for t in v] for k, v in times.TOOLS.items()}; STAGE |= times.STAGE; SHOWN = work.SHOWN | times.SHOWN
import ride; JOBS |= ride.RIDE; TOOLS |= {k: [(t, "") for t in v] for k, v in ride.TOOLS.items()}
import herds; JOBS |= herds.HERDS
