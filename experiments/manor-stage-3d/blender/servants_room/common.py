"""What the files of this room share: the places of the big things, a builder that lays the room's two patterned cloths on by the metre, and small shapes. House axes, metres."""
import math
import numpy as np
from family_house import furniture as F
from family_house.wear import hewn
from opera_stage.kit import Geo, S, T, Rx, Ry, Rz, ball, join, rbox, revolve, sheet, tube
from servants_room.papers import cut

PI = math.pi; R = np.random.default_rng(11)
W, E, SO, NO = -14.5, -9.4, 0.70, 6.70                              # inner faces of the four walls
# the long brick bed along the west wall, seven places of 60 cm; the curtain hangs between the third and the fourth
FRONT, TOP, BED_N = -12.60, 0.512, 5.14                             # its front, the height of the reed mat, its northern end
PLACES = {1: 1.08, 2: 1.68, 3: 2.28, 7: 2.98, 4: 3.58, 5: 4.18, 6: 4.78}; CURTAIN = 2.63
STOVE = (4.30, 4.76, 0.055, 0.400)                                  # opening under the bed: from y to y, from z to z
FLUE = (-14.5, -14.06, 5.14, 5.58)                                  # the brick chimney at its end: x, y
CUPBOARD, CUP_W, CUP_D, CUP_H = T(-9.64, 2.03, 0) @ Rz(-PI / 2), 0.92, 0.44, 0.76
PEGS = T(E, 3.75, 0) @ Rz(-PI / 2); BENCH = T(-9.61, 3.75, 0) @ Rz(-PI / 2)
BASKET, VAT = T(-9.87, 5.20, 0), T(-9.84, 6.24, 0) @ S(1, 1, 0.84)
BELLS = T(-11.10, NO, 1.945); STOOL = T(-11.10, 6.22, 0); TABLE = T(-10.98, 4.72, 0) @ Rz(0.12)

METRES = {"servants_calico": 0.52, "servants_reed": 0.44, "servants_wicker": 0.24}
class Cloth:
    """A builder that gives calico and reed their pattern in its true size, wherever a piece does not bring its own place on the sheet."""
    def __init__(s, b): s.b = b
    def __getattr__(s, k): return getattr(s.b, k)
    def add(s, geo, mat, *mats, rnd=None):
        if mat in METRES and geo.uv is None: p = geo.pc; a, c = sorted(np.argsort(np.ptp(p, axis=0))[1:]); geo = Geo(geo.v, geo.q, geo.t, geo.g, pc=geo.pc, uv=p[:, [a, c]] / METRES[mat], edge=geo.edge)
        return s.b.add(geo, mat, *mats, rnd=rnd)

def paper(b, M, w, h, name, mat="servants_papers", **k): F.picture(b, M, w, h, mat, at=cut(name), **k)

def loft(secs, seg=14, close=False):
    """A skin over oval sections (x, y, z, half width, half height, lean): at lean 0 the oval stands across Y, at PI / 2 it lies flat."""
    a = np.arange(seg) * 2 * PI / seg; rows = [np.stack([x + w * np.cos(a), y - h * np.sin(a) * math.sin(q), z + h * np.sin(a) * math.cos(q)], 1) for x, y, z, w, h, q in secs]; v = np.vstack(rows); n = len(rows); i, j = [q.ravel() for q in np.meshgrid(np.arange(n - 1), np.arange(seg), indexing="ij")]; f = lambda p, q: p * seg + q % seg
    return Geo(v, np.stack([f(i, j), f(i, j + 1), f(i + 1, j + 1), f(i + 1, j)], 1), g=[list(range(seg))] if close else [])

def rope(b, pts, r=0.004, mat="rope", seg=5, **k): b.add(tube(pts, r, seg, **k), mat)

def nail(b, M, L=0.045):
    """An iron nail in a wall that looks along -Y."""
    b.add(tube([(0, 0.01, 0), (0, -L, 0.006)], 0.0028, 5), "iron", M); b.add(ball(0.006, 0.004, 0.006, 7, 4), "iron", M, T(0, -L, 0.006))

def bag(b, M, w, d, h, cloth, seed=0, ears=True):
    """包袱: things tied up in a square of cloth, its corners knotted on top."""
    f = F.creases(seed, 6, 0.22); g = ball(w / 2, d / 2, h / 2, 26, 16); v = g.v.copy(); z = v[:, 2] / (h / 2); t = np.arctan2(v[:, 1], v[:, 0]); r = 1 + 0.10 * f(v[:, 0] * 2, v[:, 1] * 2 + v[:, 2]) + 0.05 * np.clip(z, 0, 1) * np.sin(t * 9 + seed); v[:, :2] *= r[:, None]; v[:, 2] = np.where(z < 0, np.maximum(v[:, 2], -h * 0.32), v[:, 2] * (1 + 0.10 * np.clip(z, 0, 1) ** 4)) + h * 0.32; g.v = v; g.uv = None; g.pc = np.stack([v[:, 0], v[:, 1], v[:, 2]], 1); g.uv = (v[:, :2] + v[:, 2:3] * 0.6 * np.sign(v[:, :2])) / METRES[cloth] if cloth in METRES else None; b.add(g, cloth, M, rnd=0.5)
    if ears:
        top = h * 0.84
        for k in range(4): a = k * PI / 2 + 0.5 + seed; n = 6; s = sheet(lambda U, V: (0.012 + V * w * 0.30, (U - .5) * (0.020 + 0.085 * np.sin(V * PI * 0.62)), top + 0.050 * np.sin(V * 2.4) - 0.045 * V ** 2 + 0.014 * np.cos(U * 9 + k)), 5, n); s.pc = s.v.copy(); s.uv = None; b.add(s, cloth, M, Rz(a), rnd=0.5)
        b.add(ball(0.030, 0.026, 0.024, 10, 7), cloth, M, T(0, 0, top + 0.008))
