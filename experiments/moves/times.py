"""What belongs to one time: festivals, and the jobs, games and arts of single dynasties. Written as paths like work.py, whose helpers it uses. The person looks along -y, metres.

Two people do wrestle with the same clip, face to face 0.86 m apart; dragon and litter need several people one behind the other.
"""
import numpy as np
from scipy.ndimage import gaussian_filter1d
from body import *
from daily import held_still, on_heels, on_stool, seated, lap, nod, jaw, mouth, head, upright, bump, turn_to, STOOL, STEP, SIT
from jobs import look_at, squat, talkers
from work import path, stance, lean, stick, one, stretch, wave, RP, LP, UP

def spun(c, a, pivot=(0, 0, 0)):
    """the whole person with everything in the hands turns: a, turns (R) or angles round the vertical"""
    n = len(c); g = a if isinstance(a, R) else yaw(np.broadcast_to(a, (n,)).astype(float)); p = np.array(pivot, float); c.L[:, 0] = (g * R.from_quat(c.L[:, 0])).as_quat(); c.P = g.apply(c.P - p) + p; c.held = {k: ((g * R.from_quat(q)).as_quat(), g.apply(x - p) + p) for k, (q, x) in c.held.items()}; c.asked = {}; return c.solve()
def steps(c, left, right, hips=0., turn=0.):
    """feet that step: rows of x, y, how high, turn; hips: how they move, turn: how the hips turn"""
    n = len(c); c.L[:, 0] = (yaw(np.broadcast_to(turn, (n,)).astype(float)) * R.from_quat(c.L[:, 0])).as_quat(); c.P = c.P + hips; c.solve()
    for s, q, m in (("L", left, 1), ("R", right, -1)): g = yaw(q[:, 3]) * R.from_rotvec(np.c_[np.clip(q[:, 2] * 3.5, 0, .7), np.zeros((n, 2))]) * R.from_quat(np.repeat(c.sk.flat[s].as_quat()[None], n, 0)); c.limb(s, False, np.c_[q[:, :2], c.sk.ankle + q[:, 2]], np.c_[np.sin(q[:, 3] + .15 * m), -np.cos(q[:, 3]), np.full(n, .1)], g)
    return c
def tread(n, k=2, x=.12, y=0., high=.07, out=.2):                                  # steps on the spot, k with each foot in a round
    u = (np.arange(n) / n * k) % 1.; up = lambda q: high * np.maximum(0, np.sin(2 * np.pi * q)) ** 1.3; f = lambda m, q: np.c_[np.full(n, x * m), np.full(n, y * m), gaussian_filter1d(up(q), 1, mode="wrap"), np.full(n, out * m)]; return f(1, u), f(-1, u + .5)
def both(c, o, g, apart, down=0., curl=.8, along=None):                            # two hands at the sides of a thing with the turn g and the middle o
    for s, m in (("L", 1), ("R", -1)): c.grip(s, o + g.apply([apart * m, 0, down]), g.apply(along if along is not None else [0, -.2, 1.]), pole=[.8 * m, .3, -.6], curl=curl)
    return c
def sides(p, m): return p * [m, 1, 1]                                             # the same path for the other hand
def z_(c, k="Spine2"): return float(c.x(k)[:, 2].mean())
turnx = lambda a: R.from_rotvec(np.c_[a, np.zeros((len(a), 2))])
def mix_(a, b, k): return np.asarray(a) * (1 - k[:, None]) + np.asarray(b) * k[:, None]


# ---- festivals
def lion_dance(sk):
    """the man at the head: knees deep, the great mask shakes, dives and looks round"""
    n = 120; l, r = tread(n, 4, .24, .10, .10, .4); c = stance(sk, n, low=.05); dive = path(n, (0, 0.), (30, 0.), (45, 1.), (62, 1.), (78, 0.)); look = path(n, (0, 0.), (12, .5), (26, -.5), (40, 0.), (90, .6), (104, -.4)); steps(c, l, r, np.c_[.05 * wave(n, 4), np.zeros(n), -.16 - .05 * np.abs(wave(n, 4)) - .06 * dive]); c.bend(.10 + .35 * dive, 0, look * .4, keep=.5)
    g = yaw(look) * turnx(.10 + .75 * dive + .12 * wave(n, 10)) ; o = np.c_[-.30 * np.sin(look) * -1, -.36 + 0 * dive, 1.44 - .58 * dive + .05 * wave(n, 8)] * [1, 1, sk.hip / SK["M"].hip]; c.hold("L Hold", g, o); return both(c, o, g, .20, -.06)
def light_firecracker(sk):
    """bends forward with a glowing stick, then away from it with the hands on the ears; once"""
    n = 135; t = np.arange(n); b = bump(t, 12, 58, 16); ear = bump(t, 74, 108, 9); c = held_still(sk, n, loop=False); z = z_(c); a = c.palm("R").copy(), c.palm("L").copy(); lean(c, .35 * b, np.c_[np.zeros(n), .10 * b + .10 * ear, -.16 * b - .10 * ear]); c.bend(.45 * b + .32 * ear, 0, .25 * b, keep=.4)
    H = {s: head(c, [.085 * m, .0, .0]) for s, m in (("L", 1), ("R", -1))}; p = mix_(a[0], [-.10, -.62, .62], b); p = p * (1 - ear[:, None]) + H["R"] * ear[:, None]; q = mix_(a[1], [.24, -.18, .86], b); q = q * (1 - ear[:, None]) + H["L"] * ear[:, None]
    arc = 4 * (ear * (1 - ear))[:, None]; p = p + arc * [-.15, -.22, 0]; q = q + arc * [.15, -.22, 0]
    c.lay("R", p, mix_(mix_([0, -.4, -1.], [.1, -1., -.3], b), [.1, .25, 1.], ear) + 4 * (ear * (1 - ear))[:, None] * [0, -.8, 0], mix_([1., .1, 0], [1., 0, .0], ear), pole=mix_(RP, [-.9, -.6, -.25], ear), curl=.65 - .5 * ear); c.lay("L", q, mix_(mix_([0, -.4, -1.], [0, -.9, -.3], b), [-.1, .25, 1.], ear) + 4 * (ear * (1 - ear))[:, None] * [0, -.8, 0], [-1., 0, .0], pole=mix_(LP, [.9, -.6, -.25], ear), curl=.3 - .15 * ear); c.hold("R Hold", upright(np.tile([.05, -1., -.45], (n, 1))), c.palm("R")); nod(c, .15 * ear); return c
def dragon_boat_paddle(sk):
    """sits at the left side of a long boat and drives the paddle in with the whole back"""
    n = 38; k = path(n, (0, 0.), (12, 1.), (17, .95), (26, .3), (33, 0.)); lift = path(n, (0, 0.), (14, .0), (19, .5), (28, 1.), (34, .4)); c = seated(sk, .28, {"L": (.12, -.50, sk.ankle, [.2, -.6, 1.], R.identity()), "R": (-.12, -.34, sk.ankle, [-.2, -.6, 1.], R.identity())}, n=n, back=.25); c.bend(.42 - .50 * k, 0, .10 + .22 * k, keep=.3); low = np.c_[np.full(n, .42), -.62 + .52 * k, .46 + .24 * lift]; top = np.c_[.10 + .06 * lift, -.48 + .24 * k, 1.00 + .10 * lift]; d = unit(low - top)
    c.grip("L", low, -d, pole=LP, curl=.95); c.grip("R", top, [1., -.2, 0], pole=RP, curl=.9); c.hold("L Hold", upright(-d), low); return look_at(c, np.array([0, -4., .9]), .5)
def look_at_moon(sk):
    n = 200; c = held_still(sk, n, "m_idle_neutral_02"); p = path(n, (0, 0.), (50, 0.), (75, 1.), (125, 1.), (150, 0.)); c.bend(-.10 - .04 * p); nod(c, -.36 + .03 * wave(n, 2)); w = c.x("Spine") + [.02, .20, -.06]; c.lay("L", w, [-.7, .1, -.7], [.1, 1., 0], pole=[.7, .9, -.4], curl=.4); z = z_(c, "Head"); q0 = c.x("Spine") + [-.03, .23, -.04]; rest = c.x("R Thigh") + [-.13, -.06, -.02]; c.lay("R", mix_(rest, [-.26, -.50, z + .06], p), mix_([-.05, -.25, -1.], [-.15, -.85, .55], p), mix_([1., .1, 0], [.4, .3, -.8], p), pole=RP, curl=.45 - .1 * p); return c
def toast(sk):
    """the cup up with both hands, a bow over it, and empty"""
    n = 150; t = np.arange(n); up = bump(t, 8, 62, 18); b = bump(t, 28, 56, 14); sip = bump(t, 78, 112, 12); tip = bump(t, 90, 106, 9); c = held_still(sk, n); lean(c, .12 * b, 0); c.bend(.30 * b - .10 * tip, keep=.3); nod(c, .15 * b - .28 * tip); m = gaussian_filter1d(mouth(c), 2, axis=0, mode="wrap"); T = c.g("Spine2") * sk.restR[IX["Spine2"]].inv(); o = c.x("Spine2") + T.apply([0, -.33, -.10]); hi = c.x("Spine2") + T.apply([0, -.42, .20]); g = turnx(-.95 * tip); lip = g.apply([0, .034, .035]); p = o + (hi - o) * up[:, None]; p = p * (1 - sip[:, None]) + (m + [0, -.012, 0] - lip) * sip[:, None]; ax = g.apply([0, 0, 1.]); c.hold("R Hold", g, p)
    c.grip("R", p + g.apply([-.012, 0, 0]), ax, pole=RP, curl=.55, free=.2); c.lay("L", p - ax * .05 + [.03, 0, 0], [-.8, -.5, .1], ax, pole=LP, curl=.25); return c
def clap_cheer(sk):
    """claps, throws one arm up, claps again"""
    n = 132; c = held_still(sk, n, "m_idle_neutral_03"); z = z_(c); t = np.arange(n); up = bump(t, 78, 112, 8); k = .5 + .5 * np.cos(2 * np.pi * t / 11.); lift = .02 * np.abs(wave(n, 6)); c.P[:, 2] -= .02 - lift; c.solve(); l, r = tread(n, 1, .11, .0, 0, .15); steps(c, l, r); c.bend(.04 * wave(n, 3) - .10 * up, .04 * wave(n), .10 * wave(n), keep=.6); nod(c, -.12 * up); jaw(c, .05 + .2 * up); mid = np.array([0, -.36, z + .02])
    for s, m in (("L", 1), ("R", -1)): p = mid + np.c_[m * (.022 + .13 * k), np.zeros(n), (.03 if s == "L" else -.01) * np.ones(n)]; e = up if s == "R" else .6 * up; top = np.array([.36 * m, -.22, z + .62 if s == "R" else z + .10]); c.lay(s, mix_(p, top + np.c_[np.zeros((n, 2)), .05 * np.sin(t * .8)], e), mix_([-.25 * m, -.7, .7], [.1 * m, -.2, 1.], e), mix_([-1. * m, -.1, 0], [-.3 * m, -.9, 0], e), pole=[.8 * m, .2, -.7], curl=.12 + .6 * (e if s == "R" else 0 * e))
    return c
def tell_story(sk):
    """a storyteller at his table: a fan in the right hand, the left claps the wooden block down"""
    n = 200; c = held_still(sk, n); z = z_(c); top = .80; c.bend(.12 + .08 * wave(n, 2), .04 * wave(n), .22 * wave(n, 1, .1), keep=.5); r = path(n, (0, -.22, -.36, z - .10), (24, -.46, -.42, z + .26), (44, -.40, -.52, z + .18), (60, -.14, -.40, z + .0), (84, -.10, -.36, z + .06), (110, -.52, -.36, z + .06), (134, -.30, -.56, z + .34), (150, -.28, -.55, z + .24), (176, -.18, -.36, z - .06)); one(c, "R", r, path(n, (0, .2, -.7, .7), (30, -.3, -.6, .9), (84, .5, -.7, .4), (110, -.9, -.5, .3), (140, .0, -.6, 1.)), RP, side=[-.8, .5, .1]); kn = bump(np.arange(n), 150, 168, 5); l = path(n, (0, .24, -.46, top + .05), (60, .30, -.40, top + .30), (90, .34, -.44, top + .34), (120, .26, -.44, top + .20), (148, .22, -.46, top + .34), (156, .22, -.48, top + .05), (170, .22, -.48, top + .05)); c.lay("L", l, [-.35, -.9, -.1], [0, .1, -1.], pole=LP, curl=.45); return jaw(c, .05 + .16 * np.abs(wave(n, 13)) * (wave(n, 2.) > -.7))


# ---- dancing
def dance_(sk, n, left, right, hips, turn, L, Rr, fl, fr, pl, pr, bend, sock, curl=.5, look=None):
    c = held_still(sk, n); steps(c, left, right, hips, turn); c.bend(*bend, keep=.6)
    for s, p, f, q in (("L", L, fl, pl), ("R", Rr, fr, pr)): m = 1 if s == "L" else -1; c.lay(s, p, f, q, pole=[.8 * m, .2, -.6], curl=curl)
    for k, (s, d) in sock.items(): c.hold(k, upright(d), c.palm(s))
    return look_at(c, look, .5) if look is not None else c
def ritual_dance(sk):
    """slow steps, feathers in both hands, up to heaven and down to the earth"""
    n = 192; z = 1.25 * sk.hip / SK["M"].hip; l = path(n, (0, .12, 0, 0, .2), (16, .20, -.12, .14, .3), (30, .26, -.20, 0, .3), (96, .26, -.20, 0, .3), (112, .20, -.05, .12, .2), (126, .12, 0, 0, .2)); r = path(n, (0, -.12, 0, 0, -.2), (30, -.12, 0, 0, -.2), (96, -.12, 0, 0, -.2), (124, -.12, 0, 0, -.2), (140, -.2, -.14, .14, -.3), (156, -.26, -.18, 0, -.3), (176, -.2, -.05, .10, -.2)); s_ = wave(n, 1); up = .5 + .5 * wave(n, 1, .1)
    P = lambda m, u: np.c_[m * (.30 + .28 * np.sin(np.pi * u)), -.40 + .12 * np.sin(np.pi * u), z - .28 + .78 * u]; dn = np.clip(1.15 - up * 1.15, 0, 1); d = lambda m, u: np.c_[.45 * m * np.ones(n), -.55 + .2 * u, -.35 + 1.3 * u]
    return dance_(sk, n, l, r, np.c_[.09 * s_, -.06 + .05 * wave(n, 1, .25), -.06 - .04 * wave(n, 2)], .25 * s_, P(1, up), P(-1, dn), d(1, up), d(-1, dn), [-1., -.1, .2], [1., -.1, .2], (-.04 + .10 * wave(n, 2, .3), .10 * s_, .15 * s_), {"L Hold": ("L", d(1, up)), "R Hold": ("R", d(-1, dn))}, .85)
def long_sleeve_dance(sk):
    """the sleeves are thrown up and drawn after; the back bends to the side"""
    n = 144; z = 1.25 * sk.hip / SK["M"].hip; a = 2 * np.pi * np.arange(n) / n; l, r = tread(n, 2, .12, .06, .06, .3); s_ = np.sin(a)
    P = lambda m, o: np.c_[m * .18 + .46 * np.cos(a + o) * .9, -.26 - .16 * np.sin(2 * a + o), z + .14 + .44 * np.sin(a + o)]; V = lambda q: unit(np.gradient(np.concatenate([q[-3:], q, q[:3]]), axis=0)[3:-3]); A, B = P(1, .0), P(-1, np.pi * .85); out = lambda q, m: unit(q - [.18 * m, .1, z]) * 1. + V(q) * .5
    return dance_(sk, n, l, r, np.c_[.10 * np.cos(a), .03 * np.sin(2 * a), -.05 - .03 * np.cos(2 * a)], .45 * s_, A, B, out(A, 1), out(B, -1), np.c_[np.zeros(n), .2 * np.ones(n), -np.ones(n)], np.c_[np.zeros(n), .2 * np.ones(n), -np.ones(n)], (-.08 + .06 * np.sin(2 * a), -.24 * np.cos(a), .20 * s_), {}, .3)
def whirl_dance(sk):
    """the Sogdian whirl: round and round on a small carpet, one arm high"""
    n = 144; t = np.arange(n); z = 1.25 * sk.hip / SK["M"].hip; l, r = tread(n, 12, .07, .05, .05, .25); k = .5 + .5 * wave(n); A = mix_([.34, -.10, z + .55], [.62, -.12, z + .10], k); B = mix_([-.62, -.12, z + .10], [-.34, -.10, z + .55], k); c = dance_(sk, n, l, r, np.c_[np.zeros((n, 2)), -.03 + .02 * wave(n, 12)], 0., A, B, mix_([-.2, -.3, 1.], [1., -.2, .1], k), mix_([-1., -.2, .1], [.2, -.3, 1.], k), mix_([.3, -.2, .8], [0, -.2, -1.], k), mix_([0, -.2, -1.], [-.3, -.2, .8], k), (-.10, .12 * wave(n), 0), {}, .2); return spun(c, 2 * np.pi * 4 * t / n)
def opera_gesture(sk):
    """steps of the stage: the hand goes round, points, stops; the other holds the sleeve"""
    n = 216; z = 1.25 * sk.hip / SK["M"].hip; l = path(n, (0, .12, 0, 0, .4), (12, .18, -.16, .16, .5), (26, .16, -.30, 0, .5), (118, .16, -.30, 0, .5), (134, .15, -.1, .10, .4), (146, .12, 0, 0, .4)); r = path(n, (0, -.12, .06, 0, -.4), (108, -.12, .06, 0, -.4), (150, -.12, .06, 0, -.4), (164, -.2, -.14, .16, -.5), (178, -.16, -.24, 0, -.5), (200, -.14, -.05, .1, -.4)); w = path(n, (0, 0.), (30, .35), (100, .35), (150, -.1), (180, -.35), (205, -.2)); s_ = lambda f: path(n, *f)
    over = lambda q: np.roll(q, n // 2, 0) * [-1, 1, 1]; Rr = s_([(0, -.24, -.30, z - .22), (20, -.05, -.40, z + .0), (36, -.34, -.38, z + .25), (50, -.52, -.36, z + .16), (100, -.54, -.34, z + .17), (125, -.2, -.40, z - .02), (140, -.02, -.34, z - .06), (190, -.02, -.34, z - .05)]); fr = s_([(0, .6, -.7, .3), (30, .2, -.8, .6), (50, -.9, -.4, .2), (100, -.9, -.4, .2), (140, .8, -.55, .3), (190, .8, -.55, .3)]); pr = s_([(0, 0, .3, 1.), (50, .3, -.9, .2), (100, .3, -.9, .2), (140, 0, .2, 1.), (190, 0, .2, 1.)])
    c = dance_(sk, n, l, r, np.c_[.05 * wave(n), -.08 + .06 * wave(n, 1, .25), np.full(n, -.05)], w, over(Rr), Rr, over(fr), fr, over(pr), pr, (-.05, 0, w * .3), {}, .25); c.turn("Head", yaw(path(n, (0, 0.), (40, -.45), (100, -.45), (150, 0.), (180, .45), (200, .35)))); return jaw(c, .05 + .12 * np.abs(wave(n, 6)))
def tai_chi(sk):
    """slowly: parting the wild horse's mane to the left, then to the right"""
    n = 270; z = 1.25 * sk.hip / SK["M"].hip; k = .5 - .5 * np.cos(2 * np.pi * np.arange(n) / n); k = smooth(k); u = 1 - k; l = path(n, (0, .17, .02, 0, .2), (60, .17, .02, 0, .2), (90, .20, -.12, .05, .2), (118, .24, -.30, 0, .2), (190, .24, -.30, 0, .2), (222, .18, -.08, .04, .2), (240, .17, .02, 0, .2)); r = path(n, (0, -.24, -.30, 0, -.2), (55, -.24, -.30, 0, -.2), (75, -.18, -.08, .04, -.2), (90, -.17, .02, 0, -.2), (195, -.17, .02, 0, -.2), (225, -.20, -.12, .05, -.2), (253, -.24, -.30, 0, -.2))
    A = mix_([.08, -.34, z - .34], [.46, -.42, z + .06], k) + np.c_[np.zeros(n), -.10 * np.sin(np.pi * k), np.zeros(n)]; B = mix_([-.46, -.42, z + .06], [-.08, -.34, z - .34], k) + np.c_[np.zeros(n), -.10 * np.sin(np.pi * k), np.zeros(n)]
    return dance_(sk, n, l, r, np.c_[.08 * (2 * k - 1), -.12 + 0 * k, -.15 + .03 * np.cos(4 * np.pi * np.arange(n) / n)], .35 * (2 * k - 1), A, B, mix_([-.9, -.4, 0], [.35, -.7, .6], k), mix_([-.35, -.7, .6], [.9, -.4, 0], k), mix_([0, .1, 1.], [-.6, .3, .7], k), mix_([.6, .3, .7], [0, .1, 1.], k), (.02, 0, .25 * (2 * k - 1)), {}, .22)


# ---- Shang, Chunqiu, Qin
def heat_oracle_bone(sk):
    """on the knees: a glowing rod is pressed into the bone, one waits for the crack, and reads it"""
    n = 210; c = on_heels(sk, n, .26); o = np.array([.02, -.42, .34]); look = bump(np.arange(n), 105, 175, 18); c.bend(.10 * look, keep=.3); tip = path(n, (0, -.30, -.52, .20), (30, -.30, -.52, .16), (55, -.02, -.45, .40), (66, .0, -.44, .355), (98, .0, -.44, .355), (112, -.12, -.44, .46), (150, -.28, -.48, .34), (190, -.30, -.52, .20)); d = unit(np.array([.55, -.35, -.75])); one(c, "R", tip - d * .30, -d, RP); lift = np.c_[np.zeros((n, 2)), .16 * look]; c.lay("L", o + [.13, .02, -.02] + lift, [-.5, -.85, .1], [-.6, 0, .8], pole=LP, curl=.4); c.hold("L Hold", R.from_rotvec(np.c_[.7 * look, np.zeros((n, 2))]) * yaw(np.zeros(n)), o + lift); return look_at(c, o + lift, .65)
def pour_bronze(sk):
    """a crucible in long tongs: up from the fire, over the mould, poured, back"""
    n = 180; k = path(n, (0, 0.), (30, 0.), (75, 1.), (125, 1.), (160, 0.)); tilt = path(n, (0, 0.), (74, 0.), (92, 1.), (118, 1.2), (134, 0.)); c = stance(sk, n, (.20, -.16, .2), (-.20, .12, -.4), low=.09); c.bend(.38 - .06 * k, 0, -.45 + .75 * k, keep=.4); mid = path(n, (0, -.34, -.34, .80), (28, -.34, -.36, .78), (52, -.16, -.36, 1.02), (76, .10, -.36, 1.0), (126, .10, -.36, 1.0), (150, -.14, -.36, 1.02)); yw = -.55 + .85 * k; d = np.c_[np.sin(yw), -np.cos(yw), np.full(n, -.18)]; stick(c, "R Hold", "R", "L", mid - unit(d) * .12, d, .34, RP, LP); q = c.held["R Hold"]; c.held["R Hold"] = ((R.from_rotvec(unit(d) * (-1.25 * tilt)[:, None]) * R.from_quat(q[0])).as_quat(), q[1]); return look_at(c, mid + unit(d) * .8, .6)
def hold_offering_vessel(sk):
    """a bronze vessel is held up before the ancestors, down again, up again"""
    n = 180; k = path(n, (0, 0.), (40, 0.), (70, 1.), (120, 1.), (155, 0.)); c = held_still(sk, n); z = z_(c); lean(c, .10 * (1 - k), 0); c.bend(.16 - .22 * k, keep=.3); nod(c, .18 - .30 * k); o = np.c_[np.zeros(n), -.38 - .04 * k, z - .16 + .46 * k]; c.hold("L Hold", yaw(np.zeros(n)), o)
    for s, m in (("L", 1), ("R", -1)): c.lay(s, o + [.135 * m, 0, -.03], [-.25 * m, -.8, .4], [-1. * m, 0, .35], pole=[.8 * m, .3, -.6], curl=.4)
    return c
def drive_chariot(sk):
    """stands in the box of a chariot, reins in both hands, knees soft"""
    n = 60; b = .5 * wave(n, 3) + .5 * wave(n, 5, .2); c = stance(sk, n, (.17, -.10, .2), (-.17, .12, -.3), low=.08); lean(c, 0, np.c_[.02 * wave(n), .02 * wave(n, 2), .018 * b]); c.bend(.12 + .03 * b, .03 * wave(n), keep=.7); z = z_(c)
    for s, m in (("L", 1), ("R", -1)): c.grip(s, np.c_[np.full(n, .10 * m), -.42 + .04 * wave(n, 2, .25 * m), z - .10 + .02 * b], [0, -.25, 1.], pole=[.7 * m, .4, -.7], curl=.95)
    c.hold("L Hold", yaw(np.zeros(n)), np.c_[np.zeros(n), np.full(n, -.42), z - .10 + .02 * b]); return look_at(c, np.array([0, -9., 1.4]), .5)
def play_bells(sk):
    """before the rack: two mallets, one bell after the other"""
    n = 112; c = stance(sk, n, (.18, -.04, .2), (-.18, .04, -.2), low=.02); z = 1.18 * sk.hip / SK["M"].hip; X = [-.38, .10, -.15, .36, -.05, .22, -.30, .30]; ks = {"L": [], "R": []}
    for i, x in enumerate(X): s = "RL"[i % 2]; f = i * 14 + 6; ks[s] += [((f - 7) % n, x * .9, -.36, z + .02), (f, x, -.46, z + .10), ((f + 4) % n, x * .95, -.38, z + .05)]
    c.bend(.02, 0, -.22 * path(n, *[(i * 14 + 6, x) for i, x in enumerate(X)]), keep=.6)
    for s, m in (("L", 1), ("R", -1)): p = path(n, *ks[s]); one(c, s, p, np.c_[np.zeros(n), np.full(n, -1.), .55 + 3.5 * (-.41 - p[:, 1])], [.8 * m, .3, -.6])
    return look_at(c, np.c_[path(n, *[(i * 14 + 6, x) for i, x in enumerate(X)]), np.full(n, -.8), np.full(n, z + .25)], .5)
def archery(sk):
    """nocks the arrow, draws, aims, lets go; the target is straight ahead"""
    n = 150; a = -1.25; c = held_still(sk, n); c.feet({"L": (.12, .0, .2), "R": (-.17, .02, -.2)}); spun(c, a); z = c.x("L UpperArm")[:, 2].mean(); up = path(n, (0, 0.), (22, 0.), (44, 1.), (104, 1.), (126, 0.)); dr = path(n, (0, 0.), (40, .05), (70, 1.), (95, 1.), (99, 1.08), (112, .6), (126, 0.)); c.turn("Head", yaw(np.full(n, 1.0) * (.55 + .45 * up)))
    bow = mix_([.10, -.42, z - .42], [.02, -.60, z + .02], up); c.grip("L", bow, [0, 0, 1.], pole=[.5, .2, -.8], curl=.85); d = mix_([.25, .1, 1.], [0, 0, 1.], up); c.hold("L Hold", upright(d, (1., 0, 0)), bow); face = np.array([-.03, .015, z + .10]); p = mix_(bow + [-.02, .14, .02], face, dr); p = np.where((up < .99)[:, None], p, p); c.lay("R", p, mix_([.35, -.8, .1], [.12, -.95, .15], up), [.8, .1, .35], pole=[-.6, .9, .25], curl=.75); c.hold("R Hold", upright(bow + [0, 0, .02] - p, (1., 0, 0)), p); return c
def sword_practice(sk):
    """cut down, turn aside, thrust, back into the guard"""
    n = 130; c = held_still(sk, n); z = z_(c); th = path(n, (0, 0.), (60, 0.), (74, 1.), (86, 1.), (104, 0.)); l = np.c_[np.full(n, .14), -.16 - .30 * th, .5 * .10 * np.sin(np.pi * th), np.full(n, .1)]; r = np.c_[np.full(n, -.15), np.full(n, .18), np.zeros(n), np.full(n, -.6)]; steps(c, l, r, np.c_[np.zeros(n), -.02 - .22 * th, -.07 - .06 * th]); c.bend(.06 + .12 * th, 0, path(n, (0, -.3), (24, -.45), (36, .35), (56, .1), (76, .45), (100, -.2)), keep=.5)
    p = path(n, (0, -.18, -.36, z - .16), (20, -.24, -.08, z + .40), (28, -.22, -.22, z + .42), (38, .0, -.52, z - .10), (52, .24, -.38, z - .02), (62, -.10, -.26, z - .06), (76, -.02, -.70, z + .04), (86, -.02, -.70, z + .04), (104, -.16, -.38, z - .10)); d = path(n, (0, .05, -.8, .6), (20, .1, .75, .7), (28, .05, .1, 1.), (38, .1, -1., -.35), (52, .9, -.5, .3), (62, .1, -1., .0), (86, .0, -1., .02), (104, .05, -.85, .5)); one(c, "R", p, d, RP, side=[-.7, -.5, .6]); c.lay("L", path(n, (0, .24, -.30, z - .05), (38, .30, -.05, z - .12), (76, .52, -.02, z + .08), (100, .30, -.22, z + .0)), [.5, -.75, .45], [.2, -.4, -.9], pole=[.6, .5, -.7], curl=.2); return look_at(c, np.array([0, -3., 1.4]), .7)
def polish_blade(sk):
    """on the knees, the blade over a block, long strokes with the stone"""
    n = 80; c = on_heels(sk, n, .30); k = .5 + .5 * wave(n, 2); o = np.array([.02, -.44, .32]); c.bend(.06 * k, 0, .05 * wave(n, 2), keep=.5); c.hold("L Hold", upright(np.tile([-1., -.06, 0], (n, 1)), (0, 0, 1.)), o + [.30, .02, 0]); c.grip("L", o + [.30, .02, .0], [-1., -.06, 0], pole=LP, curl=.9); c.lay("R", o + np.c_[-.24 + .36 * k, np.zeros(n), np.full(n, .045)], [.25, -.95, 0], -UP, pole=RP, curl=.35); c.hold("R Hold", yaw(np.zeros(n)), o + np.c_[-.24 + .36 * k, np.zeros(n), np.full(n, .015)]); return look_at(c, o, .65)
def drill_halberd(sk):
    """guard, thrust, hook back, guard: the drill of the ranks"""
    n = 96; c = held_still(sk, n); th = path(n, (0, 0.), (22, 0.), (34, 1.), (46, 1.), (66, .1), (76, 0.)); l = np.c_[np.full(n, .13), -.20 - .30 * th, .07 * np.sin(np.pi * np.clip(th, 0, 1)), np.full(n, .1)]; r = np.c_[np.full(n, -.16), np.full(n, .20), np.zeros(n), np.full(n, -.7)]; steps(c, l, r, np.c_[np.zeros(n), -.02 - .22 * th, -.06 - .07 * th], -.35); c.bend(.10 + .16 * th, 0, -.15 + .30 * th, keep=.5); z = z_(c); p = mix_([-.22, .02, z - .30], [-.08, -.34, z - .10], th); d = mix_([.22, -1., .42], [.05, -1., .04], th); stick(c, "R Hold", "R", "L", p, d, .46, RP, LP); return look_at(c, np.array([0, -4., 1.4]), .7)
def check_tally(sk):
    """two halves of a tiger tally: brought together, turned, looked at"""
    n = 150; c = on_stool(sk, n, .10); o = c.x("Spine2") + [0, -.34, -.10]; o = gaussian_filter1d(o, 4, axis=0, mode="wrap"); k = path(n, (0, 1.), (30, 1.), (52, 0.), (112, 0.), (134, 1.)); tw = .5 * path(n, (0, 0.), (60, 0.), (78, 1.), (96, -.6), (112, 0.)); g = R.from_rotvec(np.c_[np.zeros((n, 2)), tw])
    for s, m in (("L", 1), ("R", -1)): p = o + g.apply(np.c_[m * (.035 + .13 * k), np.zeros(n), np.zeros(n)]); c.lay(s, p, g.apply([-.6 * m, -.7, .4]), g.apply([-.8 * m, .4, .3]), pole=[.8 * m, .3, -.6], curl=.6); c.hold(f"{s} Hold", g, o + g.apply(np.c_[m * (.004 + .12 * k), np.full(n, -.055), np.full(n, .03)]))
    return look_at(c, o, .7)


# ---- Han and the Six Dynasties
def play_liubo(sk):
    """throws the six sticks, then moves a piece"""
    n = 180; c = on_heels(sk, n, .20); top = .22; t = np.arange(n); shake = bump(t, 6, 44, 8); p = path(n, (0, -.06, -.34, .46), (44, -.10, -.30, .52), (54, -.16, -.46, .34), (62, -.16, -.48, .32), (90, -.26, -.36, .36), (112, .06, -.52, top + .05), (120, .06, -.52, top + .035), (134, -.04, -.44, top + .035), (142, -.05, -.42, top + .10), (160, -.20, -.34, .34)) + np.c_[.02 * np.sin(t * 1.5) * shake, np.zeros(n), .03 * np.cos(t * 1.5) * shake]; c.bend(.06 * bump(t, 104, 142, 12), 0, -.15 * bump(t, 44, 100, 12), keep=.5); c.lay("R", p, [.4, -.85, -.1], path(n, (0, .9, .1, .3), (44, .9, .1, .2), (56, .2, .1, -1.), (160, .4, .1, -.9)), pole=RP, curl=np.clip(.75 - .6 * bump(t, 50, 70, 5), 0, 1)); q = mix_([.20, -.34, .36], [.02, -.34, .44], shake); c.lay("L", q + np.c_[-.02 * np.sin(t * 1.5) * shake, np.zeros((n, 2))], [-.4, -.85, .1], [-.8, .1, .1], pole=LP, curl=.45); return look_at(c, np.array([0, -.52, top]), .65)
def juggle(sk):
    """three balls in the air; they sit in the sockets L Hold, R Hold and L Shoulder and fly by themselves"""
    n = 72; c = stance(sk, n, (.15, -.03, .2), (-.15, .03, -.2), low=.04); z = z_(c, "Spine1"); nod(c, -.20); H = {}
    for s, m, o in (("L", 1, 0.), ("R", -1, .5)): u = 2 * np.pi * (np.arange(n) / 24. + o); p = H[s] = np.c_[m * (.20 + .09 * np.cos(u)), np.full(n, -.38), z + .02 - .07 * np.sin(u)]; c.lay(s, p, [.05 * m, -1., .15], [-.1 * m, 0, 1.], pole=[.7 * m, .3, -.8], curl=.4)
    B = np.zeros((n, 3))                                                           # one ball: in the left hand to frame 12, over to the right by 34, thrown again at 48, back at 70
    for f in range(n):
        t = (f + 2) % 72 - 2
        if t <= 12 or 34 <= t <= 48: B[f] = H["L" if t <= 12 else "R"][t % n] + [0, 0, .045]
        else: a, b, A, E = (12, 34, H["L"], H["R"]) if t < 34 else (48, 70, H["R"], H["L"]); k = (t - a) / (b - a); B[f] = (A[a] * (1 - k) + E[b % n] * k) + [0, 0, .045 + .5 * 9.81 * ((b - a) / 30.) ** 2 * k * (1 - k)]
    for i, k in enumerate(("L Hold", "R Hold", "L Shoulder")): c.hold(k, yaw(np.zeros(n)), np.roll(B, 24 * i, 0))
    return c
def kick_ball(sk):
    """keeps the ball in the air: right foot, left foot, knee"""
    n = 96; t = np.arange(n); r = np.c_[-.11 + .06 * bump(t, 6, 14, 5), -.30 * bump(t, 6, 14, 6), .34 * bump(t, 6, 14, 6), -.15 + .9 * bump(t, 6, 14, 6)]; l = np.c_[.11 - .06 * bump(t, 54, 62, 5), -.30 * bump(t, 54, 62, 6), .34 * bump(t, 54, 62, 6), .15 - .9 * bump(t, 54, 62, 6)]; w = np.c_[.07 * (bump(t, 4, 18, 8) - bump(t, 52, 66, 8)), np.full(n, .03), -.05 + .02 * wave(n, 4)]; c = held_still(sk, n); steps(c, l, r, w); c.bend(.12, .12 * (bump(t, 6, 16, 8) - bump(t, 54, 64, 8)), 0, keep=.4); z = z_(c)
    for s, m, o in (("L", 1, 10), ("R", -1, 58)): k = bump(t, o - 4, o + 8, 10); c.lay(s, mix_([.34 * m, -.16, z - .22], [.52 * m, -.06, z + .0], k), [.5 * m, -.8, .1], [-.2 * m, 0, -1.], pole=[.8 * m, .5, -.4], curl=.3)
    y = [(10, -.05, -.42, .46), (34, 0, -.44, 1.35), (58, .05, -.42, .46), (82, 0, -.44, 1.35)]; b = np.stack([np.interp(t, [10 - 48, 10, 58, 106], [.05, -.05, .05, -.05]), np.full(n, -.42), .46 + .95 * (1 - (2 * (((t - 10) % 48) / 48.) - 1) ** 2)], 1); c.hold("R Hold", R.from_rotvec(np.c_[t * 2 * np.pi / 48, np.zeros((n, 2))]), b); return look_at(c, b, .5)
def make_paper(sk):
    """the screen goes into the vat, comes up level, is shaken, and the water runs off"""
    n = 150; k = path(n, (0, 0.), (18, 0.), (40, 1.), (58, 1.), (80, 0.), (120, 0.)); c = stance(sk, n, (.20, -.12, .2), (-.20, .12, -.3), low=.06); c.bend(.36 + .26 * k, keep=.35); tl = path(n, (0, 0.), (22, .6), (42, .15), (60, 0.), (100, 0.), (116, -.35), (136, -.3)); sh = .02 * np.sin(np.arange(n) * .9) * bump(np.arange(n), 82, 104, 6); o = np.c_[sh, -.50 - .03 * k, .92 - .27 * k]; g = turnx(tl); c.hold("L Hold", g, o)
    for s, m in (("L", 1), ("R", -1)): c.grip(s, o + g.apply([.33 * m, .02, 0]), g.apply([0, -1., 0]), pole=[.8 * m, .4, -.5], curl=.85)
    return look_at(c, o, .6)
def spit_roast(sk):
    """squats at the long pan, turns the skewers and fans the coals"""
    n = 120; c = squat(sk, n, .30); c.bend(.24, 0, .08 * wave(n), keep=.4); f = path(n, (0, 0.), (10, 1.), (60, 1.), (72, 0.)); fan = np.sin(np.arange(n) * 2 * np.pi / 12) * f; p = np.c_[np.full(n, -.24), -.46 + 0 * f, .44 + .05 * fan]; one(c, "R", p, np.c_[np.full(n, .7), -.55 + .3 * fan, .15 + .6 * fan], RP); q = path(n, (0, .16, -.42, .46), (66, .16, -.42, .46), (76, .22, -.44, .42), (86, .16, -.46, .46), (96, .08, -.44, .42), (108, .10, -.42, .47)); c.lay("L", q, [-.3, -.9, -.3], [0, .1, -1.], pole=LP, curl=.55); return look_at(c, np.array([0, -.62, .3]), .6)
def play_qin(sk):
    """the long zither lies on a low table; the left hand slides, the right plucks"""
    n = 180; c = on_heels(sk, n, .16); top = .36; c.bend(.03 * wave(n, 2), .04 * wave(n), .04 * wave(n), keep=.6); pl = np.abs(np.sin(np.arange(n) * np.pi / 15)); r = np.c_[-.24 + .03 * wave(n, 3), np.full(n, -.40) + .035 * pl, top + .045 + .02 * (1 - pl)]; l = path(n, (0, .10, -.42, top + .03), (30, .22, -.42, top + .03), (42, .20, -.42, top + .09), (54, .02, -.42, top + .03), (90, .14, -.42, top + .03), (120, .34, -.42, top + .03), (134, .28, -.42, top + .10), (150, .12, -.42, top + .03)); c.lay("R", r, [.15, -.9, -.35], [.1, .2, -1.], pole=RP, curl=.30 + .15 * pl); c.lay("L", l, [-.25, -.95, -.2], [-.15, .1, -1.], pole=LP, curl=.22); return look_at(c, np.array([.05, -.45, top]), .5)
def float_cups(sk):
    """squats at a winding stream, lets a cup go, waits, takes one out and drinks"""
    n = 210; c = squat(sk, n, .30); low = path(n, (0, 0.), (30, 1.), (48, 1.), (78, 0.), (112, 0.), (138, 1.), (146, 1.), (172, 0.)); c.bend(.12 + .40 * low, keep=.4); m = mouth(c); p = path(n, (0, -.14, -.34, .55), (30, -.12, -.66, .12), (48, -.12, -.70, .11), (78, -.28, -.30, .48), (112, -.28, -.30, .48), (138, -.06, -.66, .12), (146, -.06, -.66, .13)); k = bump(np.arange(n), 168, 194, 10); p = p * (1 - k[:, None]) + (m + [0, -.045, -.03]) * k[:, None]; c.grip("R", p, UP, pole=RP, curl=.5, free=.3); c.hold("R Hold", turnx(-.6 * bump(np.arange(n), 178, 192, 6)), p); lap(c, "L", .9); return look_at(c, np.array([-.1, -.9, .1]), .5)
def strike_wood_fish(sk):
    """a monk on the knees chants and taps the wooden fish"""
    n = 96; c = on_heels(sk, n, .10); u = (np.arange(n) % 16) / 16.; k = np.clip(np.sin(np.pi * u), 0, 1) ** .8; k = gaussian_filter1d(k, .8, mode="wrap"); o = np.array([-.20, -.46, .26]); one(c, "R", o + np.c_[np.full(n, -.04), np.full(n, .20), .10 + .05 * k], np.c_[np.full(n, .15), np.full(n, -1.), -.30 + .75 * k], RP, side=[-.9, 0, .4]); q = c.x("Spine2") + [.0, -.24, -.02]; c.lay("L", q, [-.05, -.35, 1.], [-1., 0, 0], pole=LP, curl=.08); nod(c, .16 + .05 * wave(n, 2)); return jaw(c, .04 + .10 * np.abs(wave(n, 7)))
def chant_sutra(sk):
    n = 160; c = on_heels(sk, n, .08); c.bend(.05 + .05 * wave(n, 2), keep=.8); o = gaussian_filter1d(c.x("Spine2"), 3, axis=0, mode="wrap") + [0, -.25, -.01]
    for s, m in (("L", 1), ("R", -1)): c.lay(s, o + [-.008 * m, 0, 0], [-.17 * m, -.35, 1.], [-1. * m, 0, 0], pole=[.8 * m, .2, -.6], curl=.16)
    nod(c, .20 + .04 * wave(n, 2)); return jaw(c, .04 + .10 * np.abs(wave(n, 12)))
def ink_painting(sk):
    """stands over a long sheet and paints from the shoulder"""
    n = 190; top = .74; c = stance(sk, n, (.16, -.10, .2), (-.18, .14, -.3), low=.03); c.bend(.36 + .06 * wave(n), 0, .10 * wave(n), keep=.35); r = path(n, (0, -.36, -.42, top + .20), (12, -.38, -.44, top + .165), (26, -.30, -.42, top + .26), (40, -.16, -.40, top + .160), (66, .14, -.56, top + .160), (76, .12, -.54, top + .24), (90, -.06, -.40, top + .162), (112, -.02, -.62, top + .162), (122, .06, -.60, top + .24), (134, .16, -.44, top + .162), (152, .06, -.48, top + .162), (166, -.10, -.42, top + .26)); one(c, "R", r, -np.array([-.05, -.08, -1.]), RP); c.held["R Hold"] = (upright(np.tile([-.05, -.08, -1.], (n, 1))).as_quat(), c.held["R Hold"][1]); c.lay("L", [.30, -.36, top + .028], [-.4, -.9, 0], -UP, pole=LP, curl=.12); return look_at(c, np.array([0, -.52, top]), .6)
def pick_tea(sk):
    """both hands go over the bush by turns, every few leaves into the basket at the hip"""
    n = 112; c = stance(sk, n, (.16, -.10, .2), (-.16, .10, -.3), low=.04); c.bend(.36, 0, .08 * wave(n), keep=.4); h = .86
    a = path(n, (0, .20, -.42, h), (6, .20, -.42, h + .07), (14, .12, -.50, h), (20, .12, -.48, h + .07), (28, .24, -.50, h), (36, .22, -.46, h + .07), (44, .16, -.44, h), (56, .20, -.34, h + .10), (74, .24, -.12, .80), (80, .24, -.12, .80), (98, .22, -.34, h + .08)); b = path(n, (0, -.20, -.50, h + .06), (10, -.16, -.46, h), (17, -.16, -.46, h + .07), (24, -.24, -.52, h), (31, -.22, -.50, h + .07), (52, -.12, -.52, h), (60, -.12, -.48, h + .07), (68, -.22, -.44, h), (76, -.22, -.44, h + .07), (84, -.12, -.46, h), (92, -.12, -.45, h + .07), (102, -.2, -.5, h))
    c.lay("L", a, [-.2, -.9, -.45], [0, .2, -1.], pole=LP, curl=.5); c.lay("R", b, [.2, -.9, -.45], [0, .2, -1.], pole=RP, curl=.5); return look_at(c, np.array([0, -.5, h]), .6)


# ---- Tang and Song
def play_pipa(sk):
    """the lute lies across the lap, played with a plectrum"""
    n = 96; c = on_stool(sk, n, .10); c.bend(.03 * wave(n, 2), .05 * wave(n), 0, keep=.6); o = gaussian_filter1d(c.x("Spine1"), 3, axis=0, mode="wrap") + [-.10, -.22, -.03]; d = unit(np.tile([.92, -.10, .32], (n, 1))); g = upright(d, (0, 1., 0)); c.hold("L Hold", g, o); st = np.abs(np.sin(np.arange(n) * np.pi / 8)); c.lay("R", o + g.apply(np.c_[.03 * st - .02, np.zeros(n), np.full(n, .05)]) + [0, -.085, .02], [.75, -.1, -.55 ], [.1, 1., -.1], pole=RP, curl=.6); x = path(n, (0, .44), (24, .38), (48, .50), (70, .42)); c.grip("L", o + d * x[:, None] + [0, -.01, 0], d, pole=[.8, .4, -.5], curl=.7); return look_at(c, o + d * .5, .5)
def polo_swing(sk):
    """in the saddle, the long mallet swings down at the right side"""
    n = 66; h = 1.35; c = seated(sk, h, {s: (.33 * m, -.14, h - .60, [.65 * m, -1., .1], R.from_rotvec([0, 0, .25 * m])) for s, m in (("L", 1), ("R", -1))}, n=n); b = wave(n, 3); k = path(n, (0, 0.), (18, 0.), (30, 1.), (38, 1.35), (56, .1)); c.P[:, 2] += .03 * b; c.solve(); low = np.sin(np.pi * np.clip(k, 0, 1)); c.bend(.12 + .25 * low, +.30 * low + .05, -.35 + .5 * k, keep=.4); o = c.P + [0, -.32, .18]; c.grip("L", o, [0, -.3, 1.], pole=LP, curl=.95); c.hold("L Hold", yaw(np.zeros(n)), o); an = -2.3 + 2.7 * k; q = np.array([-.44, -.02, h + .42]) + np.c_[np.zeros(n), -.34 * np.sin(an), -.36 * np.cos(an) * (.7 + .3 * low)]; one(c, "R", q, np.c_[np.full(n, -.12), -np.sin(an + .1), -np.cos(an + .1)], RP, side=[-1., 0, 0]); return look_at(c, np.array([-.8, -2.0, .2]), .6)
def pour_wine(sk):
    """a tall ewer: the right hand lifts and tips it, the left steadies the lid"""
    n = 140; k = path(n, (0, 0.), (30, 1.), (90, 1.), (116, 0.)); tl = path(n, (0, 0.), (34, 0.), (48, 1.), (78, 1.), (92, 0.)); c = held_still(sk, n); z = z_(c); lean(c, .10 * k, 0); c.bend(.18 * k + .06, 0, .10 * k, keep=.4); o = mix_([-.05, -.33, z - .22], [-.02, -.42, z - .10], k); g = R.from_rotvec(np.c_[.85 * tl, np.zeros((n, 2))]); c.hold("R Hold", g, o); c.grip("R", o + g.apply([-.03, .085, 0]), g.apply([0, 0, 1.]), pole=RP, curl=.8, free=.3); c.lay("L", o + g.apply([.04, 0, .15]), [-.6, -.75, .1], g.apply([-.3, 0, -1.]), pole=LP, curl=.4); return look_at(c, np.array([0, -.8, .8]), .55)
def wrestle(sk):
    """two men hold each other by belt and arm and turn about; both do the same, face to face"""
    n = 120; s_ = wave(n); l, r = tread(n, 3, .24, .10, .07, .4); c = held_still(sk, n); steps(c, l, r, np.c_[.09 * s_, -.02 + .02 * wave(n, 3), -.13 + .02 * wave(n, 6)], .12 * wave(n, 1, .2)); lean(c, .20, [0, .10, 0]); c.bend(.42 + .06 * wave(n, 2), .08 * s_, .15 * wave(n, 1, .25), keep=.5); z = z_(c); sway = np.c_[.05 * s_, .02 * wave(n, 2), .02 * wave(n, 3)]
    c.lay("L", np.array([.20, -.62, z + .02]) + sway * [1, 1, 1], [-.35, -.9, .15], [-.8, .2, -.3], pole=[.9, .2, -.3], curl=.65); c.lay("R", np.array([-.16, -.60, z - .30]) + sway, [.2, -.95, -.1], [.8, 0, .1], pole=[-.8, .5, -.4], curl=.75); return nod(c, -.15)
def swing_on_swing(sk):
    """stands on the board of a swing and drives it higher with the knees"""
    n = 100; a = .62 * wave(n); b = .5 + .5 * wave(n, 2, .1); c = stance(sk, n, (.09, -.03, .1), (-.09, .03, -.1), low=.06, look="m_idle_neutral_02"); lean(c, 0, np.c_[np.zeros(n), .02 * wave(n), -.10 * b]); c.bend(.10 * b - .12 * wave(n), keep=.5); z = z_(c)
    for s, m in (("L", 1), ("R", -1)): c.grip(s, [.27 * m, -.06, z + .10], UP, pole=[.8 * m, .2, -.6], curl=.95, side=[.8 * m, -.5, 0])
    c.hold("L Hold", yaw(np.zeros(n)), np.zeros((n, 3))); return spun(c, R.from_rotvec(np.c_[-a, np.zeros((n, 2))]), (0, 0, 3.3))
def whisk_tea(sk):
    """the bowl is held, the bamboo whisk goes round in it, then the foam is looked at"""
    n = 144; c = stance(sk, n, (.14, -.04, .2), (-.14, .04, -.2), low=.0); top = .80; o = np.array([.04, -.44, top + .045]); c.bend(.30 - .03 * wave(n), keep=.35); k = path(n, (0, 1.), (96, 1.), (108, 0.), (130, 0.)); a = np.arange(n) * 2 * np.pi / 8; tip = o + np.c_[.022 * np.cos(a) * k, .022 * np.sin(a) * k, .15 + .10 * (1 - k)] + np.c_[-.10 * (1 - k), np.zeros((n, 2))]; one(c, "R", tip, [-.12, .10, 1.], RP, curl=.72); c.lay("L", o + [.085, .02, .0], [-.6, -.8, 0], [-.9, .1, .15], pole=LP, curl=.5); c.hold("L Hold", yaw(np.zeros(n)), np.tile(o, (n, 1))); return look_at(c, o, .65)
def shadow_puppets(sk):
    """behind the lit screen: each hand works a figure on its rods"""
    n = 128; c = stance(sk, n, (.17, -.02, .2), (-.17, .02, -.2), low=.03); z = z_(c); c.bend(.04, .04 * wave(n), .08 * wave(n, 2), keep=.6)
    for s, m, o in (("L", 1, 0.), ("R", -1, .37)): p = np.c_[m * .20 + .08 * wave(n, 2, o), np.full(n, -.42), z + .10 + .07 * np.abs(wave(n, 4, o))]; g = R.from_rotvec(np.c_[np.zeros(n), .35 * wave(n, 3, o), np.zeros(n)]); c.grip(s, p, g.apply([0, -.12, 1.]), pole=[.8 * m, .3, -.6], curl=.8); c.hold(f"{s} Hold", g, p)
    nod(c, -.08); return jaw(c, .04 + .12 * np.abs(wave(n, 9)))
def tell_fortune(sk):
    """shakes the tube until one stick comes out, then explains"""
    n = 200; c = on_stool(sk, n, .10); t = np.arange(n); sh = bump(t, 4, 84, 10); talk_ = bump(t, 104, 188, 12); o = np.array([0, -.40, .92]) * [1, 1, 1] + np.c_[np.zeros(n), .02 * np.sin(t * 1.2) * sh, .03 * np.sin(t * 1.2 + 1) * sh] + np.c_[.10 * talk_, .05 * talk_, -.10 * talk_]; g = turnx(.55 * sh + .05); c.hold("L Hold", g, o); c.grip("L", o + g.apply([.02, 0, 0]), g.apply([0, 0, 1.]), pole=LP, curl=.75); q = o + g.apply([-.045, 0, -.03]); far = np.c_[-.24 - .10 * np.sin(t * .13), -.50 + .06 * np.sin(t * .21), 1.0 + .10 * np.sin(t * .17)]; c.lay("R", q * (1 - talk_[:, None]) + far * talk_[:, None], mix_([.2, -.5, .8], [.0, -.85, .5], talk_), mix_([.95, 0, 0], [.7, .1, .5], talk_), pole=RP, curl=.55 - .25 * talk_); c.bend(0, 0, .1 * talk_, keep=.6); return jaw(c, .03 + .13 * np.abs(wave(n, 11)) * talk_)


# ---- Ming and 1910, and two trades of every time
def print_blocks(sk):
    """ink on the block, a sheet over it, rubbed with the pad, and off"""
    n = 180; top = .74; c = on_stool(sk, n, .16); r = path(n, (0, -.30, -.42, top + .07), (12, -.10, -.46, top + .06), (22, .08, -.46, top + .06), (32, -.10, -.50, top + .06), (42, -.30, -.42, top + .08), (62, -.18, -.44, top + .13), (72, -.14, -.46, top + .05), (88, -.12, -.44, top + .05), (100, .10, -.44, top + .05), (112, -.12, -.52, top + .05), (124, .10, -.52, top + .05), (136, .12, -.48, top + .05), (156, -.10, -.42, top + .24), (168, -.28, -.42, top + .14)); l = path(n, (0, .30, -.42, top + .03), (40, .30, -.42, top + .03), (58, .16, -.46, top + .14), (70, .17, -.46, top + .03), (134, .17, -.46, top + .03), (156, .20, -.42, top + .24), (170, .32, -.42, top + .06)); c.bend(.05 * wave(n, 3), 0, 0, keep=.6); c.lay("R", r, [.2, -.95, -.1], -UP, pole=RP, curl=.5); c.lay("L", l, [-.3, -.95, -.05], -UP, pole=LP, curl=.3); c.hold("R Hold", yaw(np.zeros(n)), r + [0, -.03, -.03]); return look_at(c, np.array([0, -.5, top]), .6)
def play_chess(sk):
    """thinks with the chin in the hand, takes a piece and sets it down"""
    n = 220; top = .62; t = np.arange(n); k = bump(t, 104, 170, 16); c = on_stool(sk, n, .30); c.bend(.05 * k, 0, .10 * k, keep=.6); ch = head(c, [-.005, -.075, -.075]); ch = gaussian_filter1d(ch, 4, axis=0, mode="wrap"); p = path(n, (100, -.24, -.38, top + .16), (128, -.22, -.46, top + .05), (136, -.22, -.46, top + .05), (150, .04, -.56, top + .05), (160, .04, -.56, top + .045), (180, -.12, -.40, top + .18)); c.lay("R", ch * (1 - k[:, None]) + p * k[:, None], mix_([.45, .1, .85], [.2, -.9, -.4], k), mix_([.3, .9, .2], [0, .2, -1.], k), pole=mix_([-.5, -.35, -1.], RP, k), curl=.5); lap(c, "L", .5); return look_at(c, np.array([0, -.5, top]), .45)
def abacus(sk):
    n = 96; top = .74; c = on_stool(sk, n, .16); x = path(n, (0, .10), (40, -.12), (56, -.14), (72, .10)); tap = np.abs(np.sin(np.arange(n) * np.pi / 6)); c.lay("R", np.c_[x - .04, -.42 - .02 * tap, top + .055 + .015 * tap], [.15, -.9, -.4], [.1, .1, -1.], pole=RP, curl=.55 - .1 * tap); c.lay("L", [.24, -.42, top + .03], [-.45, -.85, 0], -UP, pole=LP, curl=.25); return look_at(c, np.c_[x, np.full(n, -.48), np.full(n, top)], .6)
def cricket_fight(sk):
    """squats over the bowl and tickles the cricket with a stalk"""
    n = 120; c = squat(sk, n, .28); c.bend(.40 + .05 * wave(n), 0, .06 * wave(n, 2), keep=.5); tip = np.c_[-.03 + .03 * wave(n, 5), -.56 + .02 * wave(n, 7), .12 + .015 * wave(n, 5, .2)]; d = unit(np.array([.35, -.55, -.75])); one(c, "R", tip - d * .24, -d, RP, curl=.7); c.held["R Hold"] = (upright(np.tile(d, (n, 1))).as_quat(), c.held["R Hold"][1]); lap(c, "L", .85); return look_at(c, np.array([0, -.58, .1]), .7)
def fire_kiln(sk):
    """takes a billet from the pile on the right and pushes it into the fire hole"""
    n = 135; low = path(n, (0, .3), (22, 1.), (34, 1.), (62, .35), (88, .35), (112, .2)); tw = path(n, (0, -.2), (26, -.55), (38, -.5), (66, .1), (92, .1), (116, 0.)); c = stance(sk, n, (.20, -.18, .2), (-.20, .16, -.4), low=.08); lean(c, .5 * low, np.c_[np.zeros(n), .10 * low, -.20 * low]); c.bend(.15 + .42 * low, 0, tw, keep=.35); o = path(n, (0, -.24, -.30, .80), (24, -.42, -.34, .30), (34, -.42, -.34, .30), (56, -.12, -.36, .72), (74, .0, -.52, .70), (84, .0, -.62, .70), (104, -.10, -.34, .84)); d = path(n, (0, .8, -.6, 0), (30, .9, -.4, 0), (52, .3, -1., 0), (74, 0, -1., 0), (90, 0, -1., 0), (110, .5, -.8, 0)); stick(c, "R Hold", "R", "L", o - unit(d) * .12, d, .30, RP, LP); return look_at(c, o + [0, -.3, 0], .55)
def smoke_pipe(sk):
    """a long pipe: a slow draw, the smoke let out, a tap on the bowl"""
    n = 230; c = on_stool(sk, n, .06); t = np.arange(n); k = bump(t, 14, 78, 20); m = gaussian_filter1d(mouth(c), 3, axis=0, mode="wrap"); nod(c, -.10 * bump(t, 90, 140, 16)); jaw(c, .10 * bump(t, 92, 118, 8)); far = c.x("Spine1") + [-.16, -.40, .02]; near = m + np.array([-.02, -.34, -.12]); p = far * (1 - k[:, None]) + near * k[:, None]; d = unit(m + [0, -.01, 0] - near) * k[:, None] + unit(np.array([.15, .75, .45])) * (1 - k[:, None]); one(c, "R", p, d, RP, curl=.7); lap(c, "L"); return c
def shave_head(sk):
    """the barber behind a man who sits: long strokes with the razor, wiped on the cloth"""
    n = 140; h = 1.24; c = stance(sk, n, (.17, -.06, .2), (-.17, .10, -.3), low=.03); c.bend(.26, 0, .06 * wave(n, 2), keep=.35); r = path(n, (0, -.04, -.32, h + .14), (18, -.04, -.50, h + .11), (28, -.10, -.36, h + .20), (40, -.10, -.36, h + .10), (56, -.12, -.52, h + .05), (68, -.14, -.34, h + .18), (78, .02, -.32, h + .14), (94, .02, -.52, h + .11), (108, -.10, -.34, h + .14), (118, .10, -.26, h + .0), (126, .14, -.26, h - .02)); one(c, "R", r, [.75, -.25, .25], RP, curl=.7); c.lay("L", np.array([.115, -.44, h + .05]) + np.c_[np.zeros((n, 2)), .01 * wave(n)], [-.35, -.85, .35], [-.9, 0, -.3], pole=LP, curl=.2); return look_at(c, np.array([0, -.46, h + .1]), .6)
def read_newspaper(sk):
    n = 210; c = on_stool(sk, n, .02); o = gaussian_filter1d(c.x("Spine2"), 4, axis=0, mode="wrap") + [0, -.40, -.02]; g = R.from_rotvec(np.tile([-.30, 0, 0], (n, 1))); fold = path(n, (0, 0.), (150, 0.), (166, 1.), (182, 0.)); c.hold("L Hold", g, o); c.turn("Head", yaw(.16 * wave(n, 3))); nod(c, .14 + .05 * wave(n))
    for s, m in (("L", 1), ("R", -1)): c.grip(s, o + g.apply(np.c_[np.full(n, .27 * m) - (.10 * fold * m if s == "R" else 0), np.zeros(n) + (.05 * fold if s == "R" else 0), np.full(n, -.04)]), g.apply([0, 0, 1.]), pole=[.8 * m, .3, -.6], curl=.65)
    return c
def play_mahjong(sk):
    """mixes the tiles with both hands, takes one, looks, puts it down with a clack"""
    n = 200; top = .74; t = np.arange(n); c = on_stool(sk, n, .14); mx = bump(t, 4, 76, 10); a = t * 2 * np.pi / 19; r = path(n, (0, -.14, -.44, top + .035), (80, -.14, -.44, top + .035), (98, -.04, -.66, top + .04), (106, -.04, -.66, top + .04), (124, -.10, -.36, top + .16), (142, -.10, -.36, top + .16), (152, .02, -.54, top + .10), (157, .02, -.55, top + .03), (170, .02, -.55, top + .035)); c.bend(.10 * bump(t, 90, 112, 10), 0, 0, keep=.5); c.lay("R", r + np.c_[.07 * np.cos(a), .05 * np.sin(a), 0 * a] * mx[:, None], [.2, -.95, -.1], path(n, (0, 0, .1, -1.), (106, 0, .1, -1.), (126, .3, .8, -.3), (142, .3, .8, -.3), (156, 0, .1, -1.)), pole=RP, curl=.35); c.lay("L", np.array([.16, -.44, top + .035]) + np.c_[-.07 * np.cos(a), .05 * np.sin(a), 0 * a] * mx[:, None], [-.2, -.95, -.1], -UP, pole=LP, curl=.3); return look_at(c, np.array([0, -.52, top]), .55)
def fly_kite(sk):
    """looks up, pulls the line in and lets it run, a step back now and then"""
    n = 150; l, r = tread(n, 1, .13, .08, .05, .2); c = held_still(sk, n); k = path(n, (0, 0.), (24, 1.), (40, .2), (60, .9), (80, 0.), (110, .5)); steps(c, l, r, np.c_[.03 * wave(n), .06 * wave(n), np.full(n, -.03)]); z = z_(c); c.bend(-.12 - .05 * k, 0, .10 * wave(n), keep=.6); nod(c, -.30); d = unit(np.array([.10, -1., .85])); p = mix_([-.10, -.52, z + .20], [-.16, -.24, z + .12], k); c.grip("R", p, d, pole=RP, curl=.85); c.hold("R Hold", upright(np.tile(d, (n, 1))), p); q = np.tile([.10, -.32, z - .14], (n, 1)) + np.c_[np.zeros((n, 2)), .02 * k]; c.grip("L", q, [1., 0, .1], pole=LP, curl=.85); c.hold("L Hold", yaw(np.zeros(n)), q); return c
def beg(sk):
    """on the knees, a bowl held out, a bow"""
    n = 160; t = np.arange(n); b = bump(t, 90, 126, 16); c = on_heels(sk, n, .24); c.bend(.30 * b, 0, .05 * wave(n), keep=.4); o = np.c_[.02 * wave(n, 2), -.46 - .02 * b, .56 - .12 * b]; c.hold("L Hold", yaw(np.zeros(n)), o); nod(c, -.10 * (1 - b))
    for s, m in (("L", 1), ("R", -1)): c.lay(s, o + [.055 * m, .01, -.035], [-.35 * m, -.9, .1], [-.5 * m, 0, .85], pole=[.7 * m, .3, -.8], curl=.4)
    return jaw(c, .03 + .08 * np.abs(wave(n, 6)))
def feel_pulse(sk):
    """a healer: three fingers on the wrist that lies on a cushion, eyes half away"""
    n = 200; top = .74; c = on_stool(sk, n, .12); c.lay("R", np.array([-.06, -.50, top + .10]) + np.c_[np.zeros((n, 2)), .004 * np.sin(np.arange(n) * .5)], [.45, -.75, -.45], [.1, .1, -1.], pole=RP, curl=.35); c.lay("L", [.22, -.40, top + .03], [-.5, -.85, 0], -UP, pole=LP, curl=.25); c.turn("Head", yaw(.35 * path(n, (0, 0.), (40, 1.), (130, 1.), (160, 0.)))); return nod(c, .12)
def carve(sk):
    """a small knife: cuts signs into bone, bamboo or a printing block on the low table"""
    n = 120; top = .30; c = on_heels(sk, n, .24); k = np.arange(n); u = (k % 24) / 24.; p = np.c_[-.02 + .012 * np.sin(k * 2 * np.pi / 120), -.44 + .035 * np.where(u < .6, u / .6, 1 - (u - .6) / .4), top + .07 + .012 * (u > .62)]; p = gaussian_filter1d(p, 1.2, axis=0, mode="wrap"); d = unit(np.array([.15, -.55, -.80])); one(c, "R", p - d * .02, -d, RP, curl=.7); c.held["R Hold"] = (upright(np.tile(d, (n, 1))).as_quat(), c.held["R Hold"][1]); c.lay("L", [.12, -.42, top + .03], [-.7, -.7, 0], -UP, pole=LP, curl=.35); return look_at(c, np.array([0, -.46, top]), .7)
def grind_medicine(sk):
    """rolls the iron wheel to and fro in its trough"""
    n = 56; k = .5 + .5 * wave(n); c = squat(sk, n, .32, seat=None); c.bend(.42 + .16 * k, keep=.4); o = np.c_[np.zeros(n), -.44 - .18 * k, np.full(n, .27)]; c.hold("R Hold", R.from_rotvec(np.c_[1.6 * k, np.zeros((n, 2))]), o)
    for s, m in (("L", 1), ("R", -1)): c.grip(s, o + [.13 * m, 0, 0], [-1. * m, 0, 0], pole=[.8 * m, .4, -.3], curl=.95)
    return look_at(c, np.array([0, -.55, .2]), .6)


FEAST = dict(lion_dance=lion_dance, light_firecracker=light_firecracker, dragon_boat_paddle=dragon_boat_paddle, look_at_moon=look_at_moon, toast=toast, clap_cheer=clap_cheer, storyteller=tell_story, ritual_dance=ritual_dance, long_sleeve_dance=long_sleeve_dance, whirl_dance=whirl_dance, opera_gesture=opera_gesture, tai_chi=tai_chi)
EARLY = dict(heat_oracle_bone=heat_oracle_bone, pour_bronze=pour_bronze, hold_offering_vessel=hold_offering_vessel, drive_chariot=drive_chariot, play_bells=play_bells, archery=archery, sword_practice=sword_practice, polish_blade=polish_blade, drill_halberd=drill_halberd, check_tally=check_tally, play_liubo=play_liubo, juggle=juggle, kick_ball=kick_ball, make_paper=make_paper, spit_roast=spit_roast)
MIDDLE = dict(play_qin=play_qin, float_cups=float_cups, strike_wood_fish=strike_wood_fish, chant_sutra=chant_sutra, ink_painting=ink_painting, pick_tea=pick_tea, play_pipa=play_pipa, polo_swing=polo_swing, pour_wine=pour_wine, wrestle=wrestle, swing_on_swing=swing_on_swing, whisk_tea=whisk_tea, shadow_puppets=shadow_puppets, tell_fortune=tell_fortune)
LATE = dict(print_blocks=print_blocks, play_chess=play_chess, abacus=abacus, cricket_fight=cricket_fight, fire_kiln=fire_kiln, smoke_pipe=smoke_pipe, shave_head=shave_head, read_newspaper=read_newspaper, play_mahjong=play_mahjong, fly_kite=fly_kite, beg=beg, feel_pulse=feel_pulse, carve=carve, grind_medicine=grind_medicine)
TIMES = FEAST | EARLY | MIDDLE | LATE
REACH = {"float_cups", "grind_medicine", "spit_roast", "cricket_fight", "pour_bronze", "make_paper", "ink_painting", "pick_tea", "whisk_tea", "shave_head", "storyteller", "fire_kiln", "play_bells"}       # these stand and may go nearer; the rest is done from where one is
SITS = {"polo_swing", "wrestle", "light_firecracker", "heat_oracle_bone", "polish_blade", "check_tally", "play_liubo", "play_qin", "strike_wood_fish", "play_pipa", "tell_fortune", "print_blocks", "play_chess", "abacus", "smoke_pipe", "play_mahjong", "beg", "feel_pulse", "carve", "dragon_boat_paddle"}
SEAT = dict(heat_oracle_bone=0., polish_blade=0., check_tally=STOOL, play_liubo=0., play_qin=0., strike_wood_fish=0., chant_sutra=0., play_pipa=STOOL, tell_fortune=STOOL, print_blocks=STOOL, play_chess=STOOL, abacus=STOOL, smoke_pipe=STOOL, read_newspaper=STOOL, play_mahjong=STOOL, beg=0., feel_pulse=STOOL, carve=0., dragon_boat_paddle=.28, polo_swing=1.35)
TOOLS = dict(lion_dance=["lionhead"], light_firecracker=["glowstick"], dragon_boat_paddle=["paddle"], toast=["cup"], storyteller=["foldfan"], ritual_dance=["feather", "feather_l"], heat_oracle_bone=["hotrod", "bone"], pour_bronze=["crucible"], hold_offering_vessel=["ding"], drive_chariot=["reins"], play_bells=["mallet", "mallet_l"], archery=["bow", "arrow", "string", "drawn"], sword_practice=["sword"], polish_blade=["blade", "whetstone"], drill_halberd=["halberd"], check_tally=["tally_l", "tally_r"], juggle=["ball_l", "ball_r", "ball_3"], kick_ball=["leatherball"], make_paper=["screen"], spit_roast=["handfan"], float_cups=["cup"], strike_wood_fish=["fishmallet"], ink_painting=["brush"], pick_tea=["hipbasket"], play_pipa=["pipa"], polo_swing=["polomallet", "reins"], pour_wine=["ewer"], swing_on_swing=["swing"], whisk_tea=["teabowl", "whisk"], shadow_puppets=["puppet", "puppet_l"], tell_fortune=["sticktube"], print_blocks=["pad"], cricket_fight=["stalk"], fire_kiln=["billet"], smoke_pipe=["pipe"], shave_head=["razor"], read_newspaper=["newspaper"], fly_kite=["kite", "reel"], beg=["bowl"], carve=["knife"], grind_medicine=["roller"])
STAGE = dict(light_firecracker="crackers", dragon_boat_paddle="thwart", storyteller="storydesk", heat_oracle_bone="brazier", pour_bronze="mould", play_bells="bellrack", polish_blade="polishblock", check_tally="stool", play_liubo="liubo", make_paper="papervat", spit_roast="grill", play_qin="qin", float_cups="stream", strike_wood_fish="woodfish", chant_sutra="mat", ink_painting="painttable", pick_tea="teabush", play_pipa="stool", swing_on_swing="swingframe", whisk_tea="teatable", shadow_puppets="lampscreen", tell_fortune="fortunedesk", print_blocks="printdesk", play_chess="chess", abacus="abacusdesk", cricket_fight="cricketbowl", fire_kiln="kiln", smoke_pipe="stool", shave_head="barberstool", read_newspaper="stool", play_mahjong="mahjong", beg="mat", feel_pulse="pulsedesk", carve="carvedesk", grind_medicine="trough")
SHOWN = dict(light_firecracker=[[0, .52]], archery=dict(arrow=[[.10, .635]], drawn=[[.10, .64]], string=[[0, .10], [.64, 1]]))
TOGETHER = dict(wrestle=.86)                                                       # two of them, face to face, metres apart
for _k in ("drill_halberd", "swing_on_swing", "wrestle", "lion_dance", "sword_practice"):                              # deep steps: the robe keeps farther from the knees
    TIMES[_k] = (lambda f: lambda sk: (lambda c: (setattr(c, "wide", .04), c)[1])(f(sk)))(TIMES[_k])



def held_by(f, after=lambda c: c):                                                 # where an arm was too short, or the body moved afterwards, the thing stays in the hand, not where the hand should have been
    def g(sk):
        c = f(sk); own = [s for s, (_f, at) in c.asked.items() if f"{s} Hold" in c.held and min(np.abs(c.held[f"{s} Hold"][1] - x).max() for x in (at, c.palm(s))) < 1e-6]; wide = getattr(c, "wide", None); c = after(c)
        for s in own: c.held[f"{s} Hold"] = (c.held[f"{s} Hold"][0], c.palm(s).copy())
        if wide: c.wide = wide
        return c
    return g
