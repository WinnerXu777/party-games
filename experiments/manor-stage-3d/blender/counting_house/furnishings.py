"""Everything that stands, hangs or lies in the Counting House. Each thing a player might open, move, take or look at is its own named object,
modelled round its own base point or hinge, so a game can move it, swap it or leave it out.

The room counts to seven: six clerks have a name tag, an abacus and an account; there are seven gowns, seven stools, seven boards and seven hooks."""
import math
import bpy
import numpy as np
from ancestral_hall.furnishings import bent
from ancestral_hall.hall import poses
from opera_stage import kit, props as OP
from opera_stage.kit import Builder, Geo, T, S, Rx, Ry, Rz, ball, beam, extrude, join, rbox, revolve, scatter, sheet, tube
from . import tailor
from .house import BACK, FALLEN, FRONT, HATCH, LOFT, TOP, XW, YN, YS, put, roof_z
from .wear import blotch, chunk, drift, hewn

PI = math.pi
rng = np.random.default_rng(91)
LIGHTS = []                                                        # name, x, y, z, watts, radius, collection
C = kit.collection
EAST, WEST, SOUTH = Rz(-PI / 2), Rz(PI / 2), Rz(PI)                # frames of things whose back is to that wall: local -Y looks into the room


def lay(b, coll, M, x=0.0, y=0.0, z=0.0, a=0.0, tilt=(0.0, 0.0), angle=48.0):
    """Put an object at a point of the frame M (M turns about Z only)."""
    p = M @ np.array([x, y, z, 1.0]); return put(b, coll, tuple(p[:3]), (tilt[0], tilt[1], math.atan2(M[1, 0], M[0, 0]) + a), angle)

def flame(name, x, y, z, watts, s=1.0, coll="Candles"):
    """A flame is a small bright body plus the lamp that does the lighting; both sit in the same switchable group."""
    b = Builder(name); b.add(revolve([(0, 0.0), (0.0048, 0.006), (0.0062, 0.015), (0.0046, 0.030), (0.0018, 0.045), (0, 0.054)], 12), "flame", S(s)); ob = put(b, coll, (x, y, z)); ob.visible_shadow = False; LIGHTS.append((name + "_light", x, y, z + 0.022 * s, watts, 0.012 * s, coll))

def cell(g, k, cols, rows):
    """Map the UVs of a 0..1 sheet to cell k of an atlas."""
    g.uv = np.stack([(k % cols + g.uv[:, 0]) / cols, 1 - (k // cols + 1 - g.uv[:, 1]) / rows], 1); return g

def face(w, h, y=0.0, nx=1, nz=1): return sheet(lambda U, V: ((U - 0.5) * w, 0 * U + y, (V - 0.5) * h), nx, nz)

def ring(R, r, seg=22, n=8, squash=1.0): return tube([(R * math.sin(t), 0, R * squash * math.cos(t)) for t in np.linspace(0, 2 * PI, seg + 1)[:-1]], r, n, closed=True)


# ------------------------------------------------------------------ account books, brushes, ink
def closed_book(b, M, w, d, t, cover="book_cover", rnd=None):
    """Thread-bound book lying flat, spine to the left: soft covers that have curled round a block of thumbed leaves. About 120 triangles."""
    r = rng; curl, wave, ph, slip = r.uniform(0.0, 0.010) ** 1.0, r.uniform(0.0006, 0.0020), r.uniform(0, 6, 2), r.normal(0, 0.002, 2); top = lambda x, y: curl * np.clip(x / w + 0.5, 0, 1) ** 3 * np.clip(0.5 + y / d * np.sign(ph[0] - 3), 0, 1) ** 2 + wave * np.sin(x * 21 + ph[0]) * np.sin(y * 17 + ph[1]); W, D = w - 0.006, d - 0.006
    b.add(sheet(lambda U, V: ((U - 0.5) * W, (V - 0.5) * D, t - 0.0016 + top((U - 0.5) * W, (V - 0.5) * D)), 4, 3), "page_edge", M)
    for n, f in ((4, lambda U: ((U - 0.5) * W, -D / 2 + 0 * U)), (3, lambda U: (W / 2 + 0 * U, (U - 0.5) * D)), (4, lambda U: ((0.5 - U) * W, D / 2 + 0 * U)), (3, lambda U: (-W / 2 + 0 * U, (0.5 - U) * D))):
        def side(U, V): x, y = f(U); k = 0.0016 * np.sin(V * PI); return x * (1 - k / W) + slip[0] * V * 0.4, y * (1 - k / D), 0.001 + V * (t - 0.0026 + top(x, y))
        g = sheet(side, n, 1); g.pc = g.v.copy(); b.add(g, "page_edge", M)
    b.add(sheet(lambda U, V: ((U - 0.5) * w, (V - 0.5) * d, 0 * U + 0.0008), 1, 1), cover, M, rnd=rnd); c = sheet(lambda U, V: ((U - 0.5) * w + slip[0], (V - 0.5) * d + slip[1], t + top((U - 0.5) * w, (V - 0.5) * d) * 1.05), 4, 3); c.uv = None; b.add(c, cover, M, rnd=rnd)
    for y in (*np.linspace(-d * 0.42, d * 0.42, 4), None):         # the binding thread
        q = [(-w / 2 - 0.0006, 0.001), (-w / 2 - 0.0006, t + 0.0008), (-w / 2 + 0.012, t + 0.0010)] if y is not None else None; v = [(x + slip[0] * (z > 0.002), y + k * 0.0009, z + (float(top(np.array(x), np.array(y))) if z > 0.002 else 0)) for x, z in q for k in (-1, 1)] if q else [(-w / 2 + 0.0112 + 0.0016 * k + slip[0], e * d * 0.42, t + 0.0010 + float(top(np.array(-w / 2 + 0.012), np.array(e * d * 0.42)))) for e in (-1, 1) for k in (0, 1)]; b.add(Geo(v, [(0, 1, 3, 2), (2, 3, 5, 4)] if q else [(0, 1, 3, 2)]), "loose_paper", M)

def open_book(page, w=0.40, d=0.265, thick=0.022, cover="book_cover"):
    """Two open pages that arch up from the spine; the reader sits on the -Y side."""
    b = Builder("book"); b.add(rbox(w + 0.016, d + 0.012, 0.004, 0.0015), cover, T(0, 0, 0.002)); arch = lambda u: 0.004 + thick * np.sin(np.clip(u * 1.12, 0, 1) * PI) ** 0.65 * (1 - 0.42 * u) + 0.004 * u
    for s in (-1, 1):
        g = sheet(lambda U, V: (s * w / 2 * U, (V - 0.5) * d, arch(U) + 0.0008 * np.sin(V * 9 + U * 5)), 22, 3); g.q = g.q if s > 0 else g.q[:, ::-1]; g.uv = np.stack([0.5 + g.v[:, 0] / w, g.v[:, 1] / d + 0.5], 1); b.add(g, page)
        u = np.linspace(0, 1, 23); [b.add(Geo([(s * w / 2 * a, f * d / 2, q) for q in (0,) for a in u] + [(s * w / 2 * a, f * d / 2, float(arch(a))) for a in u], [(i, i + 1, i + 24, i + 23) for i in range(22)]), "page_edge") for f in (-1, 1)]; b.add(rbox(0.002, d, 0.008, 0.0005), "page_edge", T(s * w / 2, 0, 0.007))
    return b

def brush(b, M, L=0.23, r=0.0052, wet=True):
    """Writing brush along +X, tip at the origin."""
    b.add(revolve([(0, 0.046), (r, 0.046), (r, L), (r * 0.7, L + 0.004), (0, L + 0.005)], 12).at(Ry(PI / 2)), "bamboo_split", M); b.add(revolve([(r * 1.12, 0.040), (r * 1.18, 0.052)], 12).at(Ry(PI / 2)), "bead_wood", M); b.add(revolve([(0, 0.0), (r * 0.35, 0.010), (r * 1.05, 0.028), (r * 1.0, 0.044)], 12).at(Ry(PI / 2)), "ink" if wet else "hair", M)

def ink_slab(b, M, wet=True):
    b.add(rbox(0.095, 0.140, 0.020, 0.005, 2), "ink_stone", M, T(0, 0, 0.010)); b.add(rbox(0.070, 0.076, 0.002, 0.0005), "ink_stone", M, T(0, -0.022, 0.0208)); b.add(rbox(0.068, 0.034, 0.0022, 0.0006), "ink" if wet else "ink_stone", M, T(0, 0.042, 0.0204)); b.add(rbox(0.018, 0.070, 0.010, 0.002), "ink_stone", M, T(0.072, 0.01, 0.005), Rz(0.2))


# ------------------------------------------------------------------ abacuses
class Abacus:
    """算盘 with two beads above the bar and five below. x runs along the frame, the user sits on the -Y side."""
    def __init__(self, W, D, rods, r, p): self.W, self.D, self.n, self.r, self.p = W, D, rods, r, p; f = self.f = r * 0.95; self.bot, self.top = -D / 2 + f, D / 2 - f; self.bar = self.top - 2 * p - (self.top - self.bot - 7 * p) * 0.5; self.x = np.linspace(-W / 2 + f + r * 1.3, W / 2 - f - r * 1.3, rods); self.z = r + 0.004
    def beads(self, digits):
        """Bead centres (rod, index, y); index 0, 1 above the bar, 2 to 6 below it. digits are read from the left."""
        out = []; g = self.f * 0.35
        for k, d in enumerate(digits): five, one = d >= 5, d % 5; out += [(k, i, self.bar + g + self.p / 2 if five and i == 0 else self.top - self.p / 2 - (1 - i) * self.p) for i in range(2)] + [(k, 2 + i, self.bar - g - self.p / 2 - i * self.p if i < one else self.bot + self.p / 2 + (4 - i) * self.p) for i in range(5)]
        return out
    def frame(self, b, mat, rod, corner="brass"):
        W, D, f, h = self.W, self.D, self.f, self.r * 2 + 0.008; [b.add(rbox(W, f, h, f * 0.22, 2, "x"), mat, T(0, s * (D - f) / 2, h / 2)) for s in (-1, 1)]; [b.add(rbox(f, D - 2 * f, h, f * 0.22, 2, "y"), mat, T(s * (W - f) / 2, 0, h / 2)) for s in (-1, 1)]; b.add(rbox(W - 2 * f, f * 0.55, h * 0.8, f * 0.15, 1, "x"), mat, T(0, self.bar, h / 2)); [b.add(tube([(x, self.bot - 0.002, self.z), (x, self.top + 0.002, self.z)], self.r * 0.16, 6), rod) for x in self.x]
        [b.add(rbox(f * 1.9, f * 1.9, h * 1.06, f * 0.2), corner, T(sx * (W / 2 - f * 0.80), sy * (D / 2 - f * 0.80), h / 2)) for sx in (-1, 1) for sy in (-1, 1)]
    def bead(self, seg=9): r, q = self.r, self.p * 0.485; return revolve([(r * 0.22, -q), (r * 0.62, -q * 0.92), (r * 0.98, -q * 0.12), (r * 0.98, q * 0.12), (r * 0.62, q * 0.92), (r * 0.22, q)] if seg > 12 else [(r * 0.5, -q), (r, -q * 0.10), (r, q * 0.10), (r * 0.5, q)], seg).at(Rx(PI / 2))

CLERK = Abacus(0.34, 0.155, 9, 0.0145, 0.0150)
IRON = Abacus(0.60, 0.27, 11, 0.0230, 0.0255)

def digits(number, n): s = str(int(number))[-n:]; return [0] * (n - len(s)) + [int(c) for c in s]

def set_abacus(number):
    """Slide the beads of the iron abacus to a number (its last rod is the ones)."""
    for k, i, y in IRON.beads(digits(number, IRON.n)): bpy.data.objects[f"abacus_bead_{k + 1:02d}_{i + 1}"].location[1] = y


# ------------------------------------------------------------------ the clerks' table
TABLE = T(0.45, 5.10, 0); TH = 0.80; SEATS = [(-1.42, -1), (-0.22, -1), (0.98, -1), (0.98, 1), (-0.22, 1), (-1.42, 1)]

def clerks_table():
    """One long table with six places, each left in the middle of a line, and a seventh at the end that nobody has used."""
    b = Builder("clerks_table"); W, D = 4.0, 0.92; M = "table_wood"; [b.add(hewn(W, D / 3 - 0.004, 0.050, 0.007, 0.0007, 0.0012, 0.0014 * (k - 1), checks=1, chips=3), M, T(0, (k - 1) * D / 3, TH - 0.025)) for k in range(3)]; [b.add(hewn(0.07, D, 0.055, 0.008, 0.0008, 0.0006, chips=2), M, T(s * (W / 2 + 0.01), 0, TH - 0.0275)) for s in (-1, 1)]
    for x in (-1.80, -0.62, 0.62, 1.80):
        [b.add(beam((x, s * 0.30, TH - 0.05), (x, s * 0.36, 0.0), 0.070), M) for s in (-1, 1)]; b.add(rbox(0.05, 0.62, 0.065, 0.006), M, T(x, 0, 0.17)); b.add(rbox(0.05, 0.66, 0.08, 0.006), M, T(x, 0, TH - 0.09))
    [b.add(rbox(W - 0.35, 0.028, 0.085, 0.006), M, T(0, s * 0.33, TH - 0.095)) for s in (-1, 1)]; b.add(rbox(3.6, 0.05, 0.045, 0.006), M, T(0, 0, 0.17)); lay(b, "Clerks", TABLE)
    r = np.random.default_rng(2)
    for k, (x, s) in enumerate(SEATS):
        F = TABLE @ T(x, 0, TH) @ (np.eye(4) if s < 0 else SOUTH); j = r.normal(0, 1, 8); n = k + 1; lay(open_book(f"page_{k % 3}"), "Clerks", F, -0.06 + 0.012 * j[0], -0.255 + 0.008 * j[1], 0, 0.05 * j[2]).name = f"clerk_ledger_{n}"
        b = Builder(f"clerk_abacus_{n}"); CLERK.frame(b, "elm", "bamboo_split"); g = CLERK.bead(); [b.add(g, "bead_wood", T(CLERK.x[q], y, CLERK.z)) for q, _, y in CLERK.beads(digits(7, 9))]; lay(b, "Clerks", F, 0.345, -0.24 + 0.010 * j[3], 0, 0.06 * j[4])     # every one of the six shows the same figure: 7
        b = Builder(f"clerk_brush_{n}"); brush(b, np.eye(4)); lay(b, "Clerks", F, -0.13, -0.385 + 0.006 * j[5], 0.012, -0.35 + 0.35 * j[6], (0, 0.02)); b = Builder(f"clerk_ink_{n}"); ink_slab(b, np.eye(4)); lay(b, "Clerks", F, -0.375, -0.17, 0, 0.1 * j[7])
    E = TABLE @ T(1.68, 0, TH) @ Rz(PI / 2); lay(open_book("page_blank"), "Clerks", E).name = "clerk_ledger_7"; b = Builder("clerk_brush_7"); brush(b, np.eye(4), wet=False); lay(b, "Clerks", E, 0.29, -0.06, 0.0165, PI / 2); b = Builder("clerk_ink_7"); ink_slab(b, np.eye(4), False); b.add(rbox(0.05, 0.022, 0.014, 0.005, 2), "celadon", T(0.565, 0.10, 0.007)); lay(b, "Clerks", E, -0.275, 0.02)
    for k, (x, y, a) in enumerate([(q[0], q[1] * 0.80, 0.0) for q in SEATS] + [(2.24, 0.0, PI / 2)]):
        b = Builder(f"stool_{k + 1}"); w, h = 0.37, 0.47; b.add(hewn(w, w * 0.86, 0.034, 0.010, 0.0010, 0.0008, 0.0022, step=0.09, chips=2, checks=1).warp(lambda v: v - np.stack([0 * v[:, 0], 0 * v[:, 0], (v[:, 2] > 0) * 0.005 * np.exp(-(v[:, 0] / 0.11) ** 2)], 1)), "elm", T(0, 0, h - 0.017)); [b.add(beam((sx * 0.135, sy * 0.110, h - 0.03), (sx * 0.172, sy * 0.145, 0.0), 0.034), "elm") for sx in (-1, 1) for sy in (-1, 1)]; [b.add(rbox(0.31, 0.020, 0.034, 0.004), "elm", T(0, sy * 0.137, 0.135)) for sy in (-1, 1)]; [b.add(rbox(0.020, 0.25, 0.034, 0.004), "elm", T(sx * 0.160, 0, 0.21)) for sx in (-1, 1)]; lay(b, "Clerks", TABLE, x + 0.02 * r.normal(), y, 0, a + (0.10 * r.normal() if k < 6 else 0.0))
    for k, (x, h) in enumerate(((-0.82, 0.085), (0.38, 0.150))): candlestick(f"candle_table_{k + 1}", TABLE @ np.array([x, 0.0, TH, 1.0]), h, 15, 6 + k)

def candlestick(name, p, h, watts, seed, stick="brass"):
    """Low brass pricket stick with a tallow candle; h is what is left of it."""
    x, y, z = p[:3]; b = Builder(name + "_stick"); b.add(revolve([(0, 0), (0.062, 0), (0.064, 0.008), (0.040, 0.020), (0.018, 0.034), (0.014, 0.060), (0.024, 0.078), (0.014, 0.094), (0.016, 0.116), (0.046, 0.126), (0.050, 0.134), (0.050, 0.139), (0.030, 0.134), (0, 0.130)], 36), stick); put(b, "Candlesticks", (x, y, z)); r = np.random.default_rng(seed); q = 0.0185; c = Builder(name)
    c.add(revolve([(q * 1.1, 0), (q, 0.02), (q, h * 0.6), (q * 0.97, h - 0.008), (q * 0.70, h - 0.004), (q * 0.4, h - 0.012), (0, h - 0.013)], 24, wob=lambda t: 1 + 0.04 * np.sin(3 * t + seed)), "wax"); c.add(revolve([(0, 0), (0.040, 0), (0.037, 0.006), (0.022, 0.014), (0, 0.018)], 26, wob=lambda t: 1 + 0.10 * np.sin(4 * t) + 0.07 * np.sin(9 * t + 1)), "wax")
    for _ in range(8): a = r.uniform(0, 6.28); L = r.uniform(0.3, 1.0) * h; t = np.linspace(0, 1, 7); c.add(tube(np.stack([q * 1.02 * np.cos(a + 0.1 * np.sin(3 * t)), q * 1.02 * np.sin(a + 0.1 * np.sin(3 * t)), h - 0.005 - L * t], 1), 0.0036 * (0.7 + 0.5 * t ** 2), 7), "wax")
    c.add(tube([(0, 0, h - 0.014), (0.001, 0, h + 0.002), (0.003, 0.001, h + 0.010)], 0.0015, 6), "wick"); put(c, "Candlesticks", (x, y, z + 0.132)); flame(name + "_flame", x + 0.002, y, z + 0.132 + h + 0.006, watts, 1.2)

def oil_lamp(name, x, y, z, watts, a=0.0, coll="Lamps", stem=0.10):
    b = Builder(name); s = stem; b.add(revolve([(0, 0), (0.046, 0), (0.048, 0.007), (0.018, 0.022), (0.011, 0.030), (0.010, s * 0.6), (0.016, s * 0.68), (0.010, s * 0.76), (0.012, s), (0.038, s + 0.014), (0.052, s + 0.032), (0.053, s + 0.040), (0.047, s + 0.035), (0, s + 0.022)], 30), "bronze"); b.add(revolve([(0, s + 0.031), (0.046, s + 0.031)], 30), "oil"); b.add(tube([(0, -0.006, s + 0.030), (0, -0.030, s + 0.036), (0, -0.045, s + 0.046)], 0.0021, 6), "wick"); put(b, "Candlesticks", (x, y, z), (0, 0, a)); flame(name + "_flame", x + 0.045 * math.sin(a), y - 0.045 * math.cos(a), z + s + 0.052, watts, 0.8, coll)


# ------------------------------------------------------------------ the head clerk's desk and the wall of accounts
DESK = T(-3.06, 4.80, 0) @ WEST                                    # local -Y looks into the room; the head clerk sits on the +Y side, back to the shelves

def head_desk():
    b = Builder("head_desk"); W, D, H = 1.70, 0.72, 0.82; M = "desk_wood"; b.add(hewn(W, D, 0.050, 0.012, 0.0005, 0.0006, step=0.25, chips=3), M, T(0, 0, H - 0.025)); b.add(rbox(W - 0.10, 0.028, H - 0.13, 0.006), M, T(0, -D / 2 + 0.055, (H - 0.05) / 2 + 0.04))
    [b.add(rbox(0.42, 0.018, 0.44, 0.012, 2), M, T((k - 1) * 0.52, -D / 2 + 0.036, 0.42)) for k in range(3)]; [b.add(rbox(0.055, 0.030, H - 0.05, 0.008, 2), M, T(q, -D / 2 + 0.046, (H - 0.05) / 2)) for q in (-0.80, -0.26, 0.26, 0.80)]
    for s in (-1, 1):
        b.add(rbox(0.42, D - 0.10, H - 0.11, 0.006), M, T(s * 0.59, 0.01, (H - 0.05) / 2 + 0.03)); [b.add(rbox(0.37, 0.020, 0.165, 0.007, 2), M, T(s * 0.59, D / 2 - 0.036, z)) for z in (0.18, 0.385, 0.59)]; [b.add(ring(0.020, 0.003), "brass", T(s * 0.59, D / 2 - 0.020, z - 0.01)) for z in (0.18, 0.385, 0.59)]; [b.add(rbox(0.06, 0.06, 0.06, 0.010), M, T(s * 0.59 + q, y, 0.03)) for q in (-0.17, 0.17) for y in (-0.28, 0.28)]
    lay(b, "Head desk", DESK); d = Builder("desk_drawer"); w, dd, h = 0.72, 0.46, 0.115; d.add(rbox(w, 0.022, h, 0.006, 2), M, T(0, 0, 0)); d.add(ring(0.024, 0.0035), "brass", T(0, 0.016, -0.01)); [d.add(rbox(0.012, dd, h - 0.03, 0.002), "plank", T(s * (w / 2 - 0.02), -dd / 2, -0.002)) for s in (-1, 1)]; d.add(rbox(w - 0.04, 0.012, h - 0.03, 0.002), "plank", T(0, -dd, -0.002)); d.add(rbox(w - 0.04, dd, 0.008, 0.002), "plank", T(0, -dd / 2, -0.044))
    o = lay(d, "Head desk", DESK, 0, D / 2 - 0.030, 0.705); a = tuple(o.location); poses(o, shut=(a, o.rotation_euler), open=((a[0] - 0.33, a[1], a[2]), o.rotation_euler)); t = tally_half("tally_half_1", 1); t.parent = o; t.location = (0.10, -0.16, -0.026); t.rotation_euler = (-PI / 2, 0, 0.4)      # half of a wooden tally in the drawer; the other half hangs on the key board
    c = Builder("head_chair"); OP.armchair(c, np.eye(4), None); put(c, "Head desk", (-3.92, 5.40, 0), (0, 0, 0.78))
    b = Builder("iron_abacus"); IRON.frame(b, "black_iron", "worn_iron", "black_iron"); F = DESK @ T(0, 0, H) @ SOUTH; ab = lay(b, "Head desk", F, 0.42, -0.10, 0, 0.10); g = Builder("abacus_bead"); g.add(IRON.bead(14), "worn_iron", rnd=0.3); me = g.mesh(); r = np.random.default_rng(1)
    for k, i, y in IRON.beads(digits(0, IRON.n)): q = bpy.data.objects.new(f"abacus_bead_{k + 1:02d}_{i + 1}", me); C("Iron abacus beads").objects.link(q); q.parent = ab; q.location = (IRON.x[k], y, IRON.z); q.rotation_euler = (0, r.uniform(0, 6), 0)      # 铁算盘, one of the six weapons of 子夜深宅
    lay(open_book("page_head", 0.46, 0.305, 0.026, "book_red"), "Head desk", F, -0.17, -0.13, 0, -0.04).name = "head_ledger"; b = Builder("head_ink"); ink_slab(b, S(1.15)); lay(b, "Head desk", F, -0.50, -0.02); b = Builder("head_brush"); brush(b, np.eye(4), 0.25, 0.006); lay(b, "Head desk", F, -0.27, -0.315, 0.007, -0.30)
    b = Builder("brush_rack"); w, h = 0.26, 0.27; b.add(rbox(w + 0.06, 0.075, 0.020, 0.006, 2), "rosewood", T(0, 0, 0.010)); [b.add(tube([(s * w / 2, 0, 0.015), (s * w / 2, 0, h)], 0.008, 10), "rosewood") for s in (-1, 1)]; b.add(tube([(-w / 2 - 0.035, 0, h + 0.012), (-w / 2, 0, h), (w / 2, 0, h), (w / 2 + 0.035, 0, h + 0.012)], 0.0085, 10), "rosewood")
    [(b.add(tube([(x, 0, h), (x, 0, h - 0.022)], 0.0010, 4), "rope"), brush(b, T(x, 0, h - 0.022 - L - 0.004) @ Ry(-PI / 2), L, q, False)) for x, L, q in zip(np.linspace(-0.095, 0.095, 5), (0.20, 0.17, 0.21, 0.155, 0.185), (0.008, 0.006, 0.009, 0.0055, 0.007))]; lay(b, "Head desk", F, -0.55, 0.22, 0, 0.08)
    b = Builder("house_seal"); b.add(rbox(0.046, 0.046, 0.060, 0.004, 2), "seal_stone", T(0, 0, 0.030)); b.add(ball(0.022, 0.018, 0.020, 14, 8), "seal_stone", T(0, 0, 0.070)); b.add(rbox(0.044, 0.044, 0.002, 0.0005), "seal_paste", T(0, 0, 0.0008)); lay(b, "Head desk", F, 0.02, 0.18); b = Builder("seal_paste_box"); b.add(revolve([(0, 0), (0.040, 0), (0.046, 0.010), (0.046, 0.022), (0.041, 0.024), (0.040, 0.016), (0, 0.016)], 32), "bluewhite"); b.add(revolve([(0, 0.021), (0.030, 0.0205), (0.040, 0.017)], 28), "seal_paste"); lay(b, "Head desk", F, -0.10, 0.20)
    b = Builder("tea_cup"); OP.cup(b, np.eye(4)); lay(b, "Head desk", F, -0.74, -0.16); p = DESK @ np.array([-0.72, -0.20, H, 1.0]); oil_lamp("desk_lamp", p[0], p[1], p[2], 16, 1.0, stem=0.16)

def tally_half(name, side):
    """对牌: a wooden tally cut in two along a jagged line. Money was only paid out when both halves met."""
    b = Builder(name); w, h = 0.105, 0.17; z = np.linspace(-h / 2, h / 2, 9); x = np.array([0, 0.012, -0.010, 0.016, -0.004, 0.014, -0.014, 0.010, 0]); cut = list(zip(x, z)); a = np.linspace(0, PI / 2, 7); R = 0.026
    corner = [(w / 2 - R + R * math.cos(t), h / 2 - R + R * math.sin(t)) for t in a]; out = [(w / 2, -h / 2 + 0.004)] + corner; pts = [p for p in out] + cut[::-1]; pts = [(q[0], q[1]) for q in pts]; g = extrude(pts, 0.012, 0.0015, "z"); b.add(g if side > 0 else g.at(T(0, 0, 0)), "boxwood")
    b.add(tube([(0.018, -0.0075, -0.055), (0.018, -0.0075, 0.050)], 0.0022, 5), "ink"); b.add(tube([(0.034, -0.0075, -0.055), (0.034, -0.0075, 0.050)], 0.0022, 5), "ink"); [b.add(tube([(0.020, -0.0075, q), (0.040, -0.0075, q)], 0.0022, 5), "ink") for q in (-0.03, 0.0, 0.03)]; o = put(b, "Tallies"); o.scale = (side, 1, 1); return o

SHELF = T(-XW + 0.02, 4.92, 0) @ WEST; SW, SH, SD = 3.60, 2.13, 0.38; COLS, ROWS = 6, 5; EMPTY = (3, 2)                    # the hole from which one account is missing

def shelves():
    """账架: the wall of account books. Six numbered columns of five holes."""
    b = Builder("ledger_shelves"); M = "shelf_wood"; w = SW / COLS; [b.add(hewn(0.032 if 0 < k < COLS else 0.055, SD, SH, 0.005, 0.0008, 0.0016, chips=2, grain="z"), M, T(-SW / 2 + k * w, -SD / 2, SH / 2)) for k in range(COLS + 1)]; zs = [0.10 + k * 0.40 for k in range(ROWS)] + [SH - 0.02]
    [b.add(hewn(SW, SD - 0.01, 0.026, 0.005, 0.0008, 0.0020, step=0.3, chips=3).warp(lambda v: v - np.stack([0 * v[:, 0], 0 * v[:, 0], 0.005 * np.abs(np.sin((v[:, 0] / SW + 0.5) * COLS * PI))], 1)), M, T(0, -SD / 2, z)) for z in zs]; b.add(rbox(SW, 0.016, SH, 0.003, 1, "z"), M, T(0, -0.010, SH / 2)); b.add(rbox(SW + 0.05, 0.030, 0.10, 0.006), M, T(0, -SD + 0.030, 0.05)); b.add(hewn(SW + 0.14, SD + 0.07, 0.055, 0.013, 0.0010, 0.0015, chips=3, checks=1), M, T(0, -SD / 2 - 0.02, SH + 0.022)); lay(b, "Accounts", SHELF)
    tc = C("Templates"); r = np.random.default_rng(14); stacks = []
    for k in range(16):
        t = Builder(f"tpl_account_stack_{k}"); z = 0.0; n = int(r.integers(4, 9)); red = r.random() < 0.08
        for i in range(n):
            h = r.uniform(0.028, 0.052)
            if z + h > 0.33: break
            closed_book(t, T(r.normal(0, 0.004), r.normal(0, 0.006), z) @ Rz(r.normal(0, 0.025) + PI * (r.random() < 0.5)), 0.20, 0.27, h, "book_red" if red and i == n - 1 else "book_cover"); z += h
        g = cell(face(0.052, 0.180, 0, 1, 6), k, 8, 2); g.v[:, 1] -= 0.0015 + 0.010 * (0.5 - g.v[:, 2] / 0.180) ** 1.5; t.add(g, "labels", T(r.uniform(-0.05, 0.05), -0.140, max(z - 0.082, 0.092))); t.add(rbox(0.052, 0.05, 0.001, 0.0004), "loose_paper", T(0, -0.115, z + 0.001)) ; stacks.append(t.build(tc))
    at = [[] for _ in stacks]; b = Builder("scroll_bundles"); count = 0
    for c in range(COLS):
        for q in range(ROWS):
            X = -SW / 2 + (c + 0.5) * w; z = 0.10 + q * 0.40 + 0.013
            if (c, q) == EMPTY: continue
            if (c, q) in ((1, 4), (5, 3), (0, 1)):                   # rolled deeds, ends outwards
                [b.add(revolve([(0, 0), (0.026, 0), (0.026, 0.28), (0.012, 0.28), (0.010, 0.27), (0, 0.27)], 14).at(Rx(PI / 2)), "loose_paper", SHELF, T(X - 0.18 + 0.056 * i + 0.028 * (j % 2), -0.08 + r.normal(0, 0.01), z + 0.027 + 0.049 * j)) for j in range(4) for i in range(7 - j % 2)]; continue
            for s in (-1, 1):
                if r.random() < 0.10: continue
                k = count % 16; count += 1 + int(r.integers(0, 3)); at[k].append(SHELF @ T(X + s * 0.137 + r.normal(0, 0.008), -0.215 + r.normal(0, 0.012), z) @ Rz(r.normal(0, 0.05)))
    [scatter(f"account_books_{k + 1:02d}", s, m, C("Accounts")) for k, (s, m) in enumerate(zip(stacks, at)) if m]; b.build(C("Accounts"))
    for k in range(COLS):
        b = Builder(f"shelf_number_{k + 1}"); R = 0.082; d = sheet(lambda U, V: (R * U * np.cos(V * 2 * PI), 0 * U - 0.0105, R * U * np.sin(V * 2 * PI)), 2, 36); d.uv = np.stack([(k % 5 + 0.5 + 0.47 * d.v[:, 0] / R) / 5, 1 - (k // 5 + 0.5 - 0.47 * d.v[:, 2] / R) / 2], 1); b.add(d, "numbers"); b.add(revolve([(0, 0.010), (R + 0.004, 0.010), (R + 0.006, 0.004), (R + 0.006, -0.008), (R, -0.0105)], 40).at(Rx(PI / 2)), "boxwood"); lay(b, "Accounts", SHELF, -SW / 2 + (k + 0.5) * w, -SD - 0.062, SH + 0.010, 0, (0.10, 0))
    b = Builder("motto_board"); w, h = 1.98, 0.533; b.add(face(w, h, -0.028), "motto"); b.add(rbox(w + 0.02, 0.05, h + 0.02, 0.008), "lacquer_black"); [b.add(rbox(w + 0.15, 0.08, 0.070, 0.018, 3), "gilt", T(0, -0.006, s * (h / 2 + 0.030)), rnd=0.2) for s in (-1, 1)]; [b.add(rbox(0.070, 0.08, h + 0.03, 0.018, 3), "gilt", T(s * (w / 2 + 0.030), -0.006, 0), rnd=0.2) for s in (-1, 1)]; lay(b, "Boards", SHELF, 0, -0.30, 2.545, 0, (0.20, 0))


# ------------------------------------------------------------------ seven gowns
RACK = (-4.28, -1.98, 7.14)                                        # from x, to x, y

def gown(b, parts, dead=False):
    """Clerk's long gown on its hanger, draped by tailor.py. Origin at the neck; returns how far the chest stands out. It fastens on the wearer's right,
    as the living wear it; dead=True fastens it on the left, which is how a corpse is dressed (左衽)."""
    body, left, right = parts; nu, nv, su, sv = tailor.NU, tailor.NV, tailor.SU, tailor.SV; uv = lambda n, m, w, h: np.stack([np.repeat(np.arange(n) / n * w, m + 1), np.tile(np.arange(m + 1) / m * h, n)], 1); flat = lambda q: np.stack([q[:, 0], 0 * q[:, 0], q[:, 1]], 1)
    q = uv(nu, nv, 1.2, 1.3); b.add(Geo(body, tailor.faces(nu, nv, int(nv * tailor.SLIT)), pc=flat(q), uv=q), "gown", rnd=0.4); q = uv(su, sv, 0.36, 0.56)
    for v in (left, right): f = tailor.faces(su, sv); cuff = np.tile(np.arange(sv) >= sv - 1, su); [b.add(Geo(v, f[k], pc=flat(q), uv=q), m, rnd=0.45) for m, k in (("gown", ~cuff), ("gown_lining", cuff))]
    G = body.reshape(nu, nv + 1, 3); m = 1 if dead else -1
    def on(a, v): i = (a / (2 * PI) * nu - 0.5) % nu; j = np.clip(v, 0, 1) * nv; i0, j0 = int(i), min(int(j), nv - 1); fi, fj = i - i0, j - j0; return sum(w * G[p % nu, k] for p, k, w in ((i0, j0, (1 - fi) * (1 - fj)), (i0 + 1, j0, fi * (1 - fj)), (i0, j0 + 1, (1 - fi) * fj), (i0 + 1, j0 + 1, fi * fj)))
    side = 1.5 * PI + m * 1.33; way = bent((1.5 * PI, 0.004, 0), (1.5 * PI + m * 0.30, 0.030, 0), (1.5 * PI + m * 0.85, 0.075, 0), (side, 0.150, 0), (side, 0.40, 0), (side + m * 0.05, 0.68, 0), n=34); P = np.array([on(p[0], p[1]) + [0.002 * m, -0.0035, 0] for p in way]); b.add(tube(P, 0.0042, 6, squash=0.6), "cap")
    [b.add(ball(0.0085, seg=9, rings=6), "brass", T(*(P[k] + [0, -0.004, 0]))) for k in (1, 9, 16, 21, 26)]; b.add(revolve([(0.055, -0.016), (0.057, 0.004), (0.052, 0.030), (0.048, 0.030), (0.049, -0.01)], 22).at(S(1, 0.80, 1)), "gown", rnd=0.3); return -float(on(1.5 * PI, 0.17)[1])

def gowns(out):
    """衣架: a rail before the window with seven gowns, a cap over each and shoes under six of them. Against the moonlit paper they are people."""
    x0, x1, y = RACK; b = Builder("gown_rack"); m = "rosewood"
    for x in (x0, x1): b.add(rbox(0.05, 0.05, 1.86, 0.008, 2, "z"), m, T(x, y, 0.95)); b.add(rbox(0.065, 0.46, 0.06, 0.016, 2), m, T(x, y, 0.03)); [b.add(beam((x, y + q * 0.18, 0.05), (x, y + q * 0.02, 0.36), 0.026), m) for q in (-1, 1)]
    b.add(rbox(x1 - x0, 0.030, 0.040, 0.006), m, T((x0 + x1) / 2, y, 1.545)); b.add(rbox(x1 - x0 + 0.20, 0.044, 0.044, 0.010, 2), m, T((x0 + x1) / 2, y, 1.87)); b.add(rbox(x1 - x0, 0.028, 0.045, 0.006), m, T((x0 + x1) / 2, y, 0.20)); X = np.linspace(x0 + 0.17, x1 - 0.17, 7); r = np.random.default_rng(8)
    for k, x in enumerate(X): b.add(tube([(x, y, 1.85), (x, y - 0.01, 1.80)], 0.004, 6), "iron"); b.add(revolve([(0, 1.70), (0.030, 1.71), (0.034, 1.74), (0.010, 1.80), (0, 1.80)], 14), m, T(x, y - 0.01, 0))
    b.build(C("Gowns")); D = tailor.drape(out)
    for k, x in enumerate(X):
        n = k + 1; a = (0.62 if k < 6 else 0.50) + r.normal(0, 0.05); b = Builder(f"gown_{n}"); chest = gown(b, D[k % len(D)], dead=k == 6); b.add(tube([(-0.17, 0, -0.050), (0, 0, -0.012), (0.17, 0, -0.050)], 0.010, 8), "elm"); b.add(tube([(0, 0, -0.012), (0, 0, 0.055), (0.0, 0.016, 0.075), (0, 0.032, 0.060)], 0.004, 6), "iron"); put(b, "Gowns", (x, y - 0.024, 1.495), (0, 0, a), 60)
        b = Builder(f"cap_{n}"); wob = lambda t: 1 - 0.018 * (1 - np.abs(np.sin(3 * t))) ** 3; b.add(revolve([(0.100, 0.0), (0.103, 0.012), (0.101, 0.040), (0.088, 0.078), (0.058, 0.106), (0.022, 0.119), (0, 0.121)], 30, wob=wob), "cap"); b.add(revolve([(0.096, 0.002), (0.090, 0.05), (0.05, 0.095), (0, 0.108)], 16), "cap"); b.add(revolve([(0.1025, 0.0), (0.1055, 0.004), (0.1055, 0.024), (0.1030, 0.028)], 28), "cap"); b.add(ball(0.0135), "cap_red", T(0, 0, 0.130)); put(b, "Gowns", (x, y - 0.01, 1.672), (0.07 + r.normal(0, 0.02), r.normal(0, 0.03), a))
        b = Builder(f"gown_tag_{n}"); w, h = 0.066, 0.152; b.add(cell(face(w, h, -0.0045), k, 7, 1), "name_tags"); b.add(rbox(w + 0.004, 0.008, h + 0.004, 0.0025, 2), "boxwood"); b.add(tube([(0, 0, h / 2 - 0.012), (-0.010, 0.01, h / 2 + 0.05), (0, 0.02, h / 2 + 0.085)], 0.0011, 4), "rope"); d = np.array([math.sin(a), -math.cos(a)]); e = chest + 0.030; put(b, "Gowns", (x + e * d[0], y - 0.024 + e * d[1], 1.300), (-0.10, 0, a * 0.9))
        if k < 6: put(shoes(f"shoes_{n}"), "Gowns", (x + 0.01 * r.normal(), y - 0.10, 0.0), (0, 0, 0.30 + 0.06 * r.normal()))
    o = put(shoes("shoes_7"), "Loft", (HATCH[0] - 0.045, 1.24, LOFT), (0, 0, PI / 2 + 0.05)); o["note"] = "the seventh pair stands at the edge of the hatch in the ceiling"

def shoes(name):
    """A pair of black cloth shoes, heels at +Y, toes at -Y."""
    b = Builder(name)
    for s in (-1, 1):
        def last(v, k=1.0): t = np.clip((v[:, 1] + 1) / 2, 0, 1); w = 0.70 + 0.30 * np.sin(np.clip(1.15 - t, 0, 1) * PI * 0.9) ** 0.6; return np.stack([v[:, 0] * w * 0.047 * k, v[:, 1] * 0.128, v[:, 2]], 1)
        M = T(s * 0.056, 0, 0) @ Rz(s * 0.09); sole = revolve([(0, 0), (0.98, 0), (1.03, 0.004), (1.03, 0.016), (0.98, 0.020), (0, 0.020)], 24); sole.v = last(sole.v, 1.04); b.add(sole, "shoe_sole", M); up = ball(1, seg=24, rings=10); v = up.v.copy(); t = np.clip((v[:, 1] + 1) / 2, 0, 1); z = 0.018 + np.clip(v[:, 2], 0, 1) * (0.040 + 0.030 * t); up.v = np.stack([last(v)[:, 0], v[:, 1] * 0.124, z], 1); b.add(up, "shoe", M)
        op = revolve([(0, 0.0), (0.6, 0.0), (1.0, 0.004)], 24); op.v = np.stack([op.v[:, 0] * 0.027, 0.040 + op.v[:, 1] * 0.062, 0.0655 + op.v[:, 2] + 0.16 * (op.v[:, 1] * 0.062 + 0.02) * 0.6], 1); b.add(op, "ink", M); b.add(tube(np.stack([0.029 * np.cos(np.linspace(0, 2 * PI, 17)[:-1]), 0.040 + 0.066 * np.sin(np.linspace(0, 2 * PI, 17)[:-1]), 0.066 + 0.096 * (0.066 * np.sin(np.linspace(0, 2 * PI, 17)[:-1]) + 0.02)], 1), 0.0028, 6, closed=True), "shoe_sole", M)
    return b


# ------------------------------------------------------------------ on and by the counter
def sycee(b, M, s=1.0):
    """元宝: boat-shaped silver ingot."""
    def f(U, V): a = U * 2 * PI; k = np.interp(V, [0, 0.55, 0.80, 0.90, 1.0], [0.0, 0.62, 1.0, 0.93, 0.0]); e = np.abs(np.cos(a)) ** 2.4; rim = 0.026 + 0.030 * e; z = np.interp(V, [0, 0.55, 0.80, 0.90, 1.0], [0, 0.0, 1.0, 1.0, 0.45]); return 0.062 * np.cos(a) * k * (1 + 0.10 * e * (V > 0.6)), 0.034 * np.sin(a) * k, np.where(V < 0.93, z * rim, z * 0.030)
    b.add(sheet(f, 44, 26), "silver", M, S(s)); b.add(ball(0.026, 0.019, 0.014, 18, 10), "silver", M, S(s), T(0, 0, 0.018))

SCALE = T(0, 2.72, TOP)

def balance():
    """天平: the silver balance stands in the teller's opening, so one side can load it and the other can read it."""
    b = Builder("balance_stand"); w, d, h = 0.60, 0.22, 0.13; M = "rosewood"; b.add(rbox(w, d, h, 0.008, 2, "x"), M, T(0, 0, h / 2 + 0.012)); b.add(rbox(w + 0.03, d + 0.03, 0.020, 0.007, 2), M, T(0, 0, 0.010)); b.add(rbox(w + 0.03, d + 0.03, 0.018, 0.007, 2), M, T(0, 0, h + 0.018)); [(b.add(rbox(w / 3 - 0.02, 0.012, h - 0.035, 0.005, 2), M, T((k - 1) * w / 3, f * (d / 2 + 0.002), h / 2 + 0.010)), b.add(ball(0.0085), "brass", T((k - 1) * w / 3, f * (d / 2 + 0.014), h / 2 + 0.01))) for k in range(3) for f in (-1, 1)]
    z0 = h + 0.025; H = 0.60; [b.add(rbox(0.028, 0.032, H, 0.008, 2, "z"), M, T(s * (w / 2 - 0.035), 0, z0 + H / 2)) for s in (-1, 1)]; b.add(tube([(-w / 2 - 0.045, 0, z0 + H + 0.030), (-w / 2, 0, z0 + H + 0.008), (0, 0, z0 + H + 0.012), (w / 2, 0, z0 + H + 0.008), (w / 2 + 0.045, 0, z0 + H + 0.030)], [0.012, 0.016, 0.019, 0.016, 0.012], 12), M); b.add(ring(0.018, 0.0032), "brass", T(0, 0, z0 + H - 0.020)); b.add(rbox(0.012, 0.012, 0.060, 0.003), "brass", T(0, 0, z0 + H - 0.062)); lay(b, "Counter things", SCALE)
    zb = z0 + H - 0.092; L = 0.205; e = Builder("balance_beam"); t = np.linspace(-1, 1, 21); e.add(tube(np.stack([L * t, 0 * t, 0.012 * (1 - t ** 2)], 1), 0.0095 - 0.0045 * np.abs(t), 10), "brass"); e.add(tube([(0, 0, 0.0), (0, 0, -0.085)], [0.0048, 0.0012], 8), "brass"); e.add(ball(0.014, 0.012, 0.014), "brass", T(0, 0, 0.008)); [e.add(ring(0.0085, 0.0018), "brass", T(s * L, 0, -0.008)) for s in (-1, 1)]; eo = lay(e, "Counter things", SCALE, 0, 0, zb)
    for s, tag in ((-1, "left"), (1, "right")):
        p = Builder(f"balance_pan_{tag}"); dz = -0.255; R = 0.078; p.add(revolve([(0, dz - 0.018), (R * 0.55, dz - 0.014), (R * 0.92, dz - 0.002), (R, dz + 0.004), (R * 0.97, dz + 0.004), (R * 0.55, dz - 0.010), (0, dz - 0.014)], 40), "brass"); [p.add(tube([(0, 0, -0.014), (R * 0.96 * math.cos(a), R * 0.96 * math.sin(a), dz + 0.003)], 0.0013, 5), "rope") for a in (0.5, 0.5 + 2 * PI / 3, 0.5 + 4 * PI / 3)]
        if s < 0: sycee(p, T(0.004, 0, dz - 0.012) @ Rz(0.5), 0.80)
        o = lay(p, "Counter things", SCALE, s * L, 0, zb); base = np.array(o.location)
        for how, q in (("level", 0.0), ("left", 0.17), ("right", -0.17)): poses(o, **{how: ((base[0] - s * L * (1 - math.cos(q)), base[1], base[2] - s * L * math.sin(q)) if s > 0 else (base[0] + L * (1 - math.cos(q)), base[1], base[2] - L * math.sin(q)), (0, 0, 0))}); poses(eo, **{how: (eo.location, (0, -q, 0))})
    for n in ("balance_beam", "balance_pan_left", "balance_pan_right"): o = bpy.data.objects[n]; q = list(o["pose_left"]); o.location, o.rotation_euler = q[:3], q[3:]
    b = Builder("silver_weights")                                    # drum-shaped brass weights, five sizes
    for k in range(5): q = 0.030 - 0.0042 * k; b.add(revolve([(0, 0), (q * 0.78, 0), (q, q * 0.35), (q, q * 0.95), (q * 0.78, q * 1.3), (0, q * 1.3)], 28), "brass", T(0.075 * k + 0.004 * k * k * 0, 0, 0))
    lay(b, "Counter things", SCALE, 0.70, 0.17, 0, 0.04)

def counter_things():
    P = T(0, 0, TOP); lay(open_book("page_blank", 0.44, 0.27), "Counter things", P, 2.62, 2.535, 0, 0.03).name = "visitor_book"; b = Builder("visitor_brush"); brush(b, np.eye(4)); lay(b, "Counter things", P, 2.98, 2.46, 0.006, 0.55); b = Builder("visitor_ink"); ink_slab(b, np.eye(4)); lay(b, "Counter things", P, 3.06, 2.57, 0, 0.12)
    b = Builder("coin_board"); w, d = 0.46, 0.20; b.add(rbox(w, d, 0.018, 0.005, 2), "elm", T(0, 0, 0.009)); [b.add(rbox(w, 0.014, 0.020, 0.003), "elm", T(0, q, 0.024)) for q in (-d / 2 + 0.007, d / 2 - 0.007)]; r = np.random.default_rng(5); [b.add(rbox(w - 0.04, 0.006, 0.010, 0.002), "elm", T(0, (k - 2) * 0.034 - 0.017, 0.022)) for k in range(1, 5)]      # 数钱板: a grooved board that counts coins by the row
    for k in range(5): coin_roll(b, 0.372 if k != 2 else 0.142, r, T(-w / 2 + 0.022, (k - 2) * 0.034, 0.0305) @ Ry(PI / 2))
    lay(b, "Counter things", P, 1.02, 2.885, 0, -0.03); b = Builder("coin_strings")                # strings of a hundred coins, hung from the rail inside the bars
    for k, x in enumerate(np.linspace(3.18, 4.34, 9)):
        if k == 4: continue
        for s in (-1, 1): coin_roll(b, 0.285 - 0.012 * (k * 7 % 3), r, T(x + s * 0.0145, 2.785 + r.normal(0, 0.004), 1.575 - 0.006 * (k % 3)) @ Rx(r.normal(0, 0.02)) @ Ry(s * 0.015)); b.add(tube([(x + s * 0.0145, 2.785, 1.55), (x + s * 0.016, 2.785, 1.88), (x, 2.772, 1.925)], 0.0022, 5), "rope")
    b.build(C("Counter things")); b = Builder("warning_board"); w, h = 0.27, 1.23; b.add(face(w, h, -0.014), "warning"); b.add(rbox(w + 0.016, 0.026, h + 0.016, 0.006, 2, "z"), "frame"); put(b, "Boards", (-3.40, 2.672, 1.58))
    b = Builder("counter_stool"); put_stool(b); put(b, "Counter things", (0.95, 3.38, 0), (0, 0, 0.5))

def coin_roll(b, L, r, M, n=9):
    """Coins threaded on a string: short runs of them, each a little out of line. The rims are drawn by the material."""
    e = np.linspace(0, L, n + 1); [b.add(revolve([(0.004, 0), (0.0131, 0), (0.0131, z1 - z0), (0.004, z1 - z0)], 12), "coin_stack", M, T(r.normal(0, 0.0007), r.normal(0, 0.0007), z0) @ Rx(r.normal(0, 0.018)) @ Ry(r.normal(0, 0.018)), rnd=0.5) for z0, z1 in zip(e[:-1], e[1:])]

def put_stool(b, h=0.66):
    b.add(revolve([(0, h - 0.035), (0.150, h - 0.035), (0.162, h - 0.022), (0.160, h - 0.004), (0.14, h), (0, h)], 36).grain("x"), "elm"); [b.add(beam((0.10 * math.cos(a), 0.10 * math.sin(a), h - 0.03), (0.17 * math.cos(a), 0.17 * math.sin(a), 0), 0.032), "elm") for a in np.arange(4) * PI / 2 + PI / 4]; b.add(ring(0.145, 0.010, 32, 8).at(Rx(PI / 2)), "elm", T(0, 0, 0.22))

def coin():
    """One cash coin: raised rim, square hole."""
    global _COIN
    if "_COIN" not in globals():
        n = 12; a = np.linspace(0, 2 * PI, n + 1); R = 0.0128; h = 0.0026; sq = lambda t: 0.0034 / max(abs(math.cos(t)), abs(math.sin(t))); L = [(R, -h / 2), (R, h / 2), (R * 0.84, h / 2), (R * 0.82, h * 0.28), (None, h * 0.28), (None, -h * 0.28), (R * 0.82, -h * 0.28), (R * 0.84, -h / 2), (R, -h / 2)]
        v = [((r or sq(t)) * math.cos(t + PI / 4 * (r is None)), (r or sq(t)) * math.sin(t + PI / 4 * (r is None)), z) for r, z in L for t in a]; m = n + 1; _COIN = Geo(v, [(k * m + i, k * m + i + 1, (k + 1) * m + i + 1, (k + 1) * m + i) for k in range(len(L) - 1) for i in range(n)])
    return _COIN

def public_side():
    """Where people wait: a bench, seven blank boards on the wall, a grain steelyard, somebody's umbrella."""
    F = T(0, YS + 0.012, 0) @ SOUTH; w, h = 0.345, 0.632
    for k in range(7):                                             # 水牌, numbered from left to right as you look at them
        b = Builder(f"tally_board_{k + 1}"); b.add(cell(face(w, h, -0.0115), k, 7, 1), "tally_face"); b.add(rbox(w + 0.002, 0.020, h + 0.002, 0.006, 2, "z"), "red_old"); [b.add(rbox(w + 0.030, 0.026, 0.026, 0.006, 2), "frame", T(0, 0, s * (h / 2 + 0.008))) for s in (-1, 1)]; [b.add(rbox(0.022, 0.026, h, 0.006, 2, "z"), "frame", T(s * (w / 2 + 0.006), 0, 0)) for s in (-1, 1)]; b.add(tube([(-0.09, 0, h / 2 + 0.01), (0, -0.004, h / 2 + 0.095), (0.09, 0, h / 2 + 0.01)], 0.0025, 5), "rope"); b.add(ball(0.010, 0.016, 0.010), "iron", T(0, 0.004, h / 2 + 0.097)); lay(b, "Boards", F, -1.215 + k * 0.405, -0.020, 1.60, 0, (0.025, 0))
    b = Builder("bench"); L = 2.1; b.add(hewn(L, 0.31, 0.048, 0.012, 0.0010, 0.0020, 0.0022, step=0.2, chips=4, checks=2), "elm", T(0, 0, 0.436)); [b.add(beam((sx * 0.80, sy * 0.09, 0.42), (sx * 0.90, sy * 0.155, 0), 0.050), "elm") for sx in (-1, 1) for sy in (-1, 1)]; [b.add(rbox(0.035, 0.20, 0.045, 0.006), "elm", T(sx * 0.845, 0, 0.20)) for sx in (-1, 1)]; put(b, "Public side", (0.0, 0.42, 0), (0, 0, 0.0))
    b = Builder("steelyard"); L = 1.30; b.add(tube([(-L / 2, 0, 0), (L / 2, 0, 0)], [0.020, 0.012], 12), "bead_wood"); [b.add(ball(0.0035, seg=6, rings=4), "brass", T(-0.45 + 0.05 * k, -0.017, 0.004)) for k in range(20)]; b.add(revolve([(0.021, 0), (0.0225, 0.004), (0.0225, 0.06), (0.021, 0.064)], 16).at(Ry(PI / 2)), "iron", T(-L / 2, 0, 0)); b.add(tube([(-0.60, -0.01, 0), (-0.60, -0.02, -0.16)], 0.004, 6), "iron"); q = np.linspace(0, 1.45 * PI, 20); b.add(tube(np.stack([-0.60 + 0.055 * np.sin(q) , 0 * q - 0.02, -0.215 + 0.055 * np.cos(q)], 1), np.linspace(0.0085, 0.004, 20), 8), "iron")
    b.add(tube([(-0.47, -0.01, 0.0), (-0.47, 0.0, 0.13)], 0.005, 6), "rope"); b.add(tube([(0.18, -0.018, 0), (0.18, -0.022, -0.13)], 0.003, 5), "rope"); b.add(revolve([(0, 0), (0.044, 0), (0.054, 0.02), (0.048, 0.07), (0.022, 0.095), (0.014, 0.110), (0, 0.115)], 28), "iron", T(0.18, -0.03, -0.245)); b.add(ball(0.012, 0.030, 0.012), "iron", T(-0.47, 0.01, 0.135)); lay(b, "Public side", F, 2.42, -0.050, 1.72, 0, (0, -0.05))
    b = Builder("umbrella"); n = 16; b.add(revolve([(0.012, 0.0), (0.020, 0.02), (0.046, 0.30), (0.044, 0.55), (0.020, 0.60), (0.016, 0.62)], n * 6, wob=lambda t: 1 - 0.20 * (1 - np.abs(np.sin(t * n / 2))) ** 1.3), "seal_stone"); b.add(tube([(0, 0, -0.05), (0, 0, 0.86)], 0.0095, 10), "bamboo_split"); b.add(revolve([(0.018, 0.60), (0.024, 0.61), (0.024, 0.65), (0.012, 0.665)], 20), "bead_wood"); b.add(tube([(0, 0, 0.855), (0.0, 0.03, 0.89), (0, 0.065, 0.875), (0, 0.07, 0.84)], 0.0085, 8), "bamboo_split"); put(b, "Public side", (2.62, 0.46, 0.05), (0.30, 0.0, 0.10))
    b = Builder("door_bell"); b.add(tube(np.stack([0.0 * np.linspace(0, 1, 12), 0.16 * np.linspace(0, 1, 12), 0.05 * np.sin(np.linspace(0, 1, 12) * PI)], 1), 0.0045, 6, squash=0.4), "iron"); b.add(revolve([(0.010, 0.0), (0.030, -0.012), (0.036, -0.050), (0.050, -0.082), (0.047, -0.082), (0.032, -0.050), (0.0, -0.014)], 30), "bronze", T(0, 0.16, -0.012)); b.add(ball(0.010), "iron", T(0, 0.16, -0.085)); b.add(tube([(0, 0.16, 0), (0, 0.16, -0.085)], 0.0022, 5), "iron"); put(b, "Public side", (4.10, YS + 0.02, 2.40))

def ladder():
    """The ladder to the loft and the hatch it leads through."""
    b = Builder("loft_ladder"); x = -3.90; p0, p1 = np.array([x, 1.98, 0.0]), np.array([x, 0.90, LOFT + 0.34]); [b.add(beam(p0 + [s * 0.265, 0, 0], p1 + [s * 0.265, 0, 0], 0.046, 0.085), "plank") for s in (-1, 1)]; [b.add(hewn(0.50, 0.125, 0.030, 0.007, 0.0010, 0.0008, step=0.12, chips=1).warp(lambda v: v - np.stack([0 * v[:, 0], 0 * v[:, 0], (v[:, 2] > 0) * 0.007 * np.exp(-(v[:, 0] / 0.12) ** 2)], 1)), "plank", T(*(p0 + (p1 - p0) * k / 11.4))) for k in range(1, 11)]; b.build(C("Loft"))
    x0, y0, x1, y1 = HATCH; h = Builder("loft_hatch"); n = 5; w = (x1 - x0 - 0.012) / n; L = y1 - y0 - 0.012; [h.add(rbox(w - 0.003, L, 0.028, 0.004, 1, "y"), "ceiling_board", T(-w * (k + 0.5), 0, -0.016)) for k in range(n)]; [h.add(rbox(x1 - x0 - 0.10, 0.09, 0.024, 0.005), "plank", T(-(x1 - x0) / 2, s * 0.40, -0.042)) for s in (-1, 1)]; h.add(ring(0.040, 0.006), "iron", T(-(x1 - x0) + 0.12, 0, -0.095)); h.add(rbox(0.05, 0.05, 0.008, 0.002), "iron", T(-(x1 - x0) + 0.12, 0, -0.056))
    o = put(h, "Loft", (x1 - 0.006, (y0 + y1) / 2, LOFT)); poses(o, shut=(o.location, (0, 0, 0)), open=((x1 + 0.03, (y0 + y1) / 2, LOFT + 0.018), (0, PI - 0.02, 0))); o.location = o["pose_open"][:3]; o.rotation_euler = o["pose_open"][3:]

def loft():
    """What a head put through the hatch sees: old accounts under the roof and, at the far end, a place where somebody has been sleeping."""
    b = Builder("loft_trunks"); [OP.chest(b, T(x, y, LOFT) @ Rz(a) @ S(s)) for x, y, a, s in ((-2.05, 1.15, 0.05, 1.0), (-0.75, 1.10, -0.08, 0.9), (-4.2, 4.3, PI / 2, 1.0), (0.9, 6.2, PI + 0.06, 1.0), (-1.4, 6.3, PI - 0.04, 0.95))]; b.build(C("Loft")); tc = [o for o in bpy.data.objects if o.name.startswith("tpl_account_stack")]; r = np.random.default_rng(21); at = [[] for _ in tc]
    for _ in range(64): x = r.uniform(-4.4, 4.4); y = r.choice([r.uniform(0.45, 1.0), r.uniform(6.5, 7.1), r.uniform(2.3, 5.6)], p=[0.36, 0.40, 0.24]); abs(x + 3.9) < 0.95 and y < 2.6 or abs(x + 1.4) < 0.7 and y > 5.9 or abs(x - 0.9) < 0.7 and y > 5.8 or -1.4 < x < 1.6 and 2.0 < y < 5.4 or abs(x + 1.4) < 1.3 and y < 1.6 or abs(x + 4.2) < 0.5 and 3.6 < y < 5.0 or at[int(r.integers(len(tc)))].append(T(x, y, LOFT) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.9, 1.2)))
    [scatter(f"loft_accounts_{k + 1:02d}", s, m, C("Loft")) for k, (s, m) in enumerate(zip(tc, at)) if m]
    X, Y = 0.35, 3.45; b = Builder("sleeping_mat"); b.add(sheet(lambda U, V: ((U - 0.5) * 1.75, (V - 0.5) * 0.72, 0.010 + 0.004 * np.sin(U * 21) * np.sin(V * 7) + 0.03 * np.clip(U - 0.93, 0, 1) * 6), 60, 12), "bamboo_split"); [b.add(tube([(-0.87 + 0.029 * k, -0.36, 0.014), (-0.87 + 0.029 * k, 0.36, 0.014)], 0.0055, 4, squash=0.6), "bamboo_split") for k in range(58)]; b.add(rbox(0.34, 0.17, 0.11, 0.030, 3), "boxwood", T(0.62, 0.0, 0.07)); put(b, "Loft", (X, Y, LOFT), (0, 0, 0.12))
    b = Builder("folded_robe"); [b.add(rbox(0.36 - 0.010 * k, 0.27 - 0.008 * k, 0.026, 0.012, 3), m, T(0.004 * k, 0, 0.014 + 0.024 * k)) for k, m in enumerate(("gown_lining", "book_red", "book_red", "gown_lining", "book_red"))]; put(b, "Loft", (X - 1.10, Y - 0.30, LOFT), (0, 0, 0.3))
    b = Builder("bamboo_hat"); b.add(revolve([(0.23, 0.0), (0.232, 0.004), (0.16, 0.062), (0.075, 0.115), (0.030, 0.135), (0, 0.140)], 60), "bamboo_split"); [b.add(tube([(0.231 * math.cos(a), 0.231 * math.sin(a), 0.004), (0.16 * math.cos(a + 0.12), 0.16 * math.sin(a + 0.12), 0.066), (0.075 * math.cos(a + 0.3), 0.075 * math.sin(a + 0.3), 0.119), (0.02 * math.cos(a + 0.5), 0.02 * math.sin(a + 0.5), 0.140)], 0.0022, 4), "straw_line") for q in (1, -1) for a in np.linspace(0, 2 * PI, 17)[:-1] * q]; put(b, "Loft", (X - 1.05, Y + 0.36, LOFT + 0.002), (0, 0, 0))
    b = Builder("rice_bowl"); b.add(revolve([(0, 0), (0.030, 0), (0.030, 0.010), (0.050, 0.028), (0.070, 0.060), (0.074, 0.070), (0.071, 0.070), (0.046, 0.032), (0, 0.02)], 36), "bluewhite"); [b.add(tube([(-0.12, 0.03 + s * 0.006, 0.074), (0.13, -0.01 + s * 0.010, 0.074)], 0.0028, 7), "bead_wood") for s in (-1, 1)]; put(b, "Loft", (X - 0.55, Y - 0.58, LOFT)); candlestick("candle_loft", (X - 0.80, Y + 0.02, LOFT), 0.045, 7, 9)


# ------------------------------------------------------------------ along the east wall
BOX = T(XW - 0.47, 3.86, 0) @ EAST; BW, BD, BH = 1.14, 0.62, 0.60

def strongbox():
    """银柜: iron-bound strongbox, hollow. Open, it shows three ingots and one sheet of paper where there should be a fortune."""
    b = Builder("strongbox"); w, d, h, t, z0 = BW, BD, BH, 0.045, 0.08; m = "shelf_wood"; b.add(rbox(w, d, t, 0.006), m, T(0, 0, z0 + t / 2)); [b.add(hewn(w, t, h, 0.008, 0.0010, 0.0008, step=0.2, chips=3, checks=1), m, T(0, s * (d - t) / 2, z0 + h / 2)) for s in (-1, 1)]; [b.add(rbox(t, d - 2 * t, h, 0.007, 1, "y"), m, T(s * (w - t) / 2, 0, z0 + h / 2)) for s in (-1, 1)]; [b.add(rbox(0.09, d + 0.02, z0, 0.012, 2), m, T(s * (w / 2 - 0.14), 0, z0 / 2)) for s in (-1, 1)]; b.add(rbox(w - 2 * t, d - 2 * t, 0.006, 0.002), "book_red", T(0, 0, z0 + t + 0.004))
    for x in (-w / 2 + 0.05, -0.27, 0.27, w / 2 - 0.05):
        b.add(rbox(0.066, d + 0.014, 0.007, 0.002), "black_iron", T(x, 0, z0 - 0.002)); [b.add(rbox(0.066, 0.007, h, 0.002), "black_iron", T(x, s * (d / 2 + 0.003), z0 + h / 2)) for s in (-1, 1)]; [b.add(ball(0.0125, 0.0125, 0.009, 7, 4), "black_iron", T(x + q * 0.016, -d / 2 - 0.006, z0 + 0.05 + i * (h - 0.10) / 7), Rx(PI / 2)) for i in range(8) for q in (-1, 1)]
    for z in (z0 + 0.034, z0 + h - 0.034): [b.add(rbox(w + 0.014, 0.006, 0.055, 0.002), "black_iron", T(0, s * (d / 2 + 0.002), z)) for s in (-1, 1)]; [b.add(rbox(0.006, d + 0.01, 0.055, 0.002), "black_iron", T(s * (w / 2 + 0.002), 0, z)) for s in (-1, 1)]
    [b.add(tube([(s * (w / 2 + 0.018), 0.09 * math.cos(q), z0 + h * 0.62 - 0.075 * math.sin(q)) for q in np.linspace(0, PI, 14)], 0.010, 8), "black_iron") for s in (-1, 1)]; b.add(rbox(0.10, 0.016, 0.13, 0.006, 2), "black_iron", T(0, -d / 2 - 0.008, z0 + h - 0.10)); b.add(tube([(0, -d / 2 - 0.012, z0 + h - 0.075), (0, -d / 2 - 0.040, z0 + h - 0.085), (0, -d / 2 - 0.040, z0 + h - 0.115), (0, -d / 2 - 0.012, z0 + h - 0.125)], 0.008, 8), "black_iron"); lay(b, "Strongbox", BOX)
    l = Builder("strongbox_lid"); l.add(rbox(w + 0.03, d + 0.03, 0.050, 0.010, 2, "x"), m, T(0, -d / 2, 0.026)); l.add(rbox(w - 0.02, d - 0.04, 0.030, 0.010, 2, "x"), m, T(0, -d / 2, 0.062)); [l.add(rbox(0.066, d + 0.044, 0.058, 0.004), "black_iron", T(x, -d / 2, 0.027)) for x in (-w / 2 + 0.05, -0.27, 0.27, w / 2 - 0.05)]; [l.add(rbox(0.066, d - 0.03, 0.034, 0.004), "black_iron", T(x, -d / 2, 0.063)) for x in (-w / 2 + 0.05, -0.27, 0.27, w / 2 - 0.05)]; [l.add(ball(0.0125, 0.0125, 0.009, 7, 4), "black_iron", T(x + q * 0.016, -d * (i + 0.7) / 6.6, 0.080)) for x in (-w / 2 + 0.05, -0.27, 0.27, w / 2 - 0.05) for i in range(6) for q in (-1, 1)]; l.add(rbox(0.075, 0.012, 0.11, 0.005, 2), "black_iron", T(0, -d - 0.022, -0.030))
    o = lay(l, "Strongbox", BOX, 0, d / 2, z0 + h + 0.003); a, e = tuple(o.location), tuple(o.rotation_euler); poses(o, shut=(a, e), open=(a, (-1.42, 0, e[2])))
    k = Builder("strongbox_lock"); k.add(revolve([(0, -0.085), (0.021, -0.085), (0.024, -0.080), (0.024, 0.080), (0.021, 0.085), (0, 0.085)], 20).at(Ry(PI / 2)), "brass"); [k.add(revolve([(0.024, -0.006), (0.027, -0.004), (0.027, 0.004), (0.024, 0.006)], 20).at(Ry(PI / 2)), "brass", T(q, 0, 0)) for q in (-0.06, 0.06)]; k.add(tube([(-0.070, 0, 0.018), (-0.070, 0, 0.050), (-0.055, 0, 0.060), (0.055, 0, 0.060), (0.070, 0, 0.050), (0.070, 0, 0.018)], 0.0075, 8), "brass"); q = lay(k, "Strongbox", BOX, 0, -d / 2 - 0.040, z0 + h - 0.165); a, e = tuple(q.location), tuple(q.rotation_euler); f = BOX @ np.array([0.30, -d / 2 - 0.22, 0.026, 1]); poses(q, shut=(a, e), open=(tuple(f[:3]), (PI / 2, 0, e[2] + 0.5)))
    b = Builder("strongbox_silver"); r = np.random.default_rng(4); [sycee(b, T(x, y, 0) @ Rz(a), 1.15) for x, y, a in ((-0.33, 0.06, 0.4), (-0.24, -0.10, 1.4), (-0.38, -0.09, 2.5))]; lay(b, "Strongbox", BOX, 0, 0, z0 + t + 0.008); b = Builder("strongbox_note"); g = sheet(lambda U, V: ((U - 0.5) * 0.19, (V - 0.5) * 0.26, 0.004 + 0.010 * (np.abs(V - 0.5) * 2) ** 3 + 0.003 * np.sin(U * 7)), 8, 12); b.add(g, "loose_paper"); lay(b, "Strongbox", BOX, 0.20, -0.02, z0 + t + 0.008, 0.25)

def key_board():
    """Seven hooks: six keys and, on the fifth, half of a tally."""
    F = BOX @ T(0.13, 0.455, 0); w, h = 0.98, 0.36; z = 1.66; b = Builder("key_board"); b.add(rbox(w, 0.024, h, 0.008, 2, "x"), "shelf_wood"); [b.add(rbox(w + 0.05, 0.036, 0.034, 0.008, 2), "frame", T(0, -0.004, s * h / 2)) for s in (-1, 1)]; X = np.linspace(-0.405, 0.405, 7)
    for k, x in enumerate(X): b.add(tube([(x, -0.010, 0.095), (x, -0.040, 0.090), (x, -0.046, 0.105)], 0.0038, 6), "iron"); d = sheet(lambda U, V: (0.026 * U * np.cos(V * 2 * PI), 0 * U - 0.0135, 0.026 * U * np.sin(V * 2 * PI)), 2, 26); d.uv = np.stack([(k % 5 + 0.5 + 0.47 * d.v[:, 0] / 0.026) / 5, 1 - (k // 5 + 0.5 - 0.47 * d.v[:, 2] / 0.026) / 2], 1); b.add(d, "numbers", T(x, 0, 0.138))
    lay(b, "Keys", F, 0, 0, z); r = np.random.default_rng(3)
    for k, x in enumerate(X):
        if k == 4: t = tally_half("tally_half_2", -1); p = F @ np.array([x + 0.018, -0.048, z + 0.010, 1]); t.location = p[:3]; t.rotation_euler = (0, 0.05, -PI / 2); continue
        b = Builder(f"key_{k + 1}"); L = r.uniform(0.17, 0.22); b.add(ring(0.017, 0.0035), "iron", T(0, 0, -0.017)); b.add(rbox(0.013, 0.0055, L - 0.05, 0.002, 1, "z"), "iron", T(0, 0, -0.032 - (L - 0.05) / 2)); zz = -0.030 - (L - 0.05); b.add(rbox(0.030, 0.0055, 0.009, 0.002), "iron", T(0.010, 0, zz)); [b.add(rbox(0.006, 0.0055, 0.018 + 0.004 * ((k + q) % 3), 0.0015), "iron", T(0.004 + 0.009 * q, 0, zz + 0.012)) for q in range(1 + k % 3)]; lay(b, "Keys", F, x, -0.045, z + 0.098, 0, (0.03, r.normal(0, 0.05)))

CUP = T(XW - 0.41, 5.80, 0) @ EAST; CW, CD, CH = 1.20, 0.80, 2.12

def cupboard():
    """A clothes cupboard with slatted doors, tall enough to stand in. From inside, a player sees the room in strips, and the tally marks cut into the boards."""
    b = Builder("cupboard"); w, d, h, t = CW, CD, CH, 0.035; m = "shelf_wood"; [b.add(hewn(t, d, h, 0.006, 0.0009, 0.0010, chips=3, checks=1, grain="z"), m, T(s * (w - t) / 2, 0, h / 2)) for s in (-1, 1)]; b.add(rbox(w - 2 * t, 0.020, h - 0.02, 0.004, 1, "z"), m, T(0, d / 2 - 0.012, h / 2)); b.add(rbox(w - 2 * t, d - 0.02, 0.030, 0.004), m, T(0, 0, 0.085)); b.add(rbox(w - 2 * t, d - 0.02, 0.030, 0.004), m, T(0, 0, h - 0.035)); b.add(hewn(w + 0.09, d + 0.06, 0.055, 0.013, 0.0010, 0.0010, step=0.3, chips=2), m, T(0, -0.01, h + 0.022)); b.add(rbox(w - 2 * t, 0.030, 0.07, 0.006), m, T(0, -d / 2 + 0.030, 0.035)); b.add(rbox(w - 2 * t, 0.035, 0.05, 0.006), m, T(0, -d / 2 + 0.030, h - 0.030))
    i = 0.0020; g = face(w - 2 * t, h - 0.17, d / 2 - 0.022 - i); b.add(g, "scratched_boards", T(0, 0, h / 2 + 0.025))
    for s in (-1, 1): g = face(d - 0.05, h - 0.17); g.uv = g.uv * np.array([0.62, 1.0]) + (0.0 if s < 0 else 0.0); b.add(g, "scratched_boards", T(s * (w / 2 - t - i), 0.0, h / 2 + 0.025) @ Rz(-s * PI / 2))
    b.add(tube([(0, d / 2 - 0.02, h - 0.30), (0, d / 2 - 0.09, h - 0.30), (0, d / 2 - 0.105, h - 0.27)], 0.009, 8), "iron"); lay(b, "Cupboard", CUP); lw = (w - 2 * t) / 2 - 0.004; lh = h - 0.135
    for s, tag in ((-1, "left"), (1, "right")):
        c = Builder(f"cupboard_door_{tag}"); X = lambda q: -s * q; [c.add(rbox(0.062, 0.034, lh, 0.007, 2, "z"), m, T(X(q), 0, lh / 2)) for q in (0.031, lw - 0.031)]; [c.add(rbox(lw - 0.12, 0.032, 0.075, 0.006, 2), m, T(X(lw / 2), 0, z)) for z in (0.038, 0.66, lh - 0.038)]; c.add(rbox(lw - 0.12, 0.014, 0.56, 0.004, 1, "z"), m, T(X(lw / 2), 0, 0.35)); [c.add(rbox(lw - 0.115, 0.050, 0.011, 0.003, 1, "x"), m, T(X(lw / 2), 0, z) @ Rx(0.62)) for z in np.arange(0.745, lh - 0.09, 0.078)]; c.add(ring(0.030, 0.0045), "brass", T(X(lw - 0.031), -0.024, 0.93)); c.add(rbox(0.030, 0.006, 0.10, 0.002), "brass", T(X(lw - 0.031), -0.0185, 0.96))
        o = lay(c, "Cupboard", CUP, s * (w / 2 - t - 0.002), -d / 2 + 0.018, 0.075); a, e = tuple(o.location), o.rotation_euler[2]; poses(o, shut=(a, (0, 0, e)), open=(a, (0, 0, e - s * -1.75 if s > 0 else e - 1.75)), ajar=(a, (0, 0, e + (0.0 if s < 0 else 0.22))))
    b = Builder("cupboard_hanger"); b.add(tube([(-0.17, 0, -0.050), (0, 0, -0.012), (0.17, 0, -0.050)], 0.010, 8), "elm"); b.add(tube([(0, 0, -0.012), (0, 0, 0.055), (0.0, 0.016, 0.075), (0, 0.032, 0.060)], 0.004, 6), "iron"); lay(b, "Cupboard", CUP, 0, d / 2 - 0.095, h - 0.345, 0.3)


# ------------------------------------------------------------------ boards, lanterns, neglect
def boards():
    for s, tag in ((-1, "couplet_l"), (1, "couplet_r")): b = Builder(tag); w, h = 0.158, 1.88; b.add(face(w, h, -0.016), tag); b.add(rbox(w + 0.022, 0.028, h + 0.022, 0.006, 2, "z"), "lacquer_black"); b.add(ball(0.010, 0.014, 0.010), "iron", T(0, 0, h / 2 + 0.03)); put(b, "Boards", (s * 1.60, 7.425, 1.56))      # on the two posts beside the middle window

def lantern(name, x, y, z, hang, watts, s=1.0, a=0.0):
    """Tall oiled-paper lantern of the house, lit from inside."""
    t = np.linspace(-1.38, 1.38, 31); prof = [(0.165 * math.cos(q) ** 0.42, 0.245 * math.sin(q) / math.sin(1.38)) for q in t]; b = Builder(name + "_paper"); g = revolve(prof, 72, wob=None); g.v[:, :2] *= (1 - 0.018 * np.abs(np.sin(g.v[:, 2] / 0.49 * 15 * PI)))[:, None]; g.uv[:, 1] /= g.uv[:, 1].max(); b.add(g, "house_lantern", S(s), rnd=0.0); o = put(b, "Lanterns", (x, y, z), (0, 0, a), 60); o.visible_shadow = False; r0 = prof[-1][0]; b = Builder(name)
    for q in (-1, 1): b.add(revolve([(r0 + 0.004, 0.0), (r0 + 0.012, 0.004), (r0 + 0.012, 0.034), (r0 + 0.004, 0.040), (r0 - 0.008, 0.040), (r0 - 0.008, 0.0)], 32).at(S(s), T(0, 0, q * 0.245), S(1, 1, q)), "lacquer_black")
    b.add(tube([(-r0 * s, 0, 0.28 * s), (0, 0, 0.36 * s), (r0 * s, 0, 0.28 * s)], 0.003, 5), "iron"); b.add(tube([(0, 0, 0.36 * s), (0, 0, hang - z)], 0.005, 6), "rope"); b.add(rbox(2 * r0 * s, 0.018, 0.010, 0.003), "bamboo_split", T(0, 0, -0.26 * s)); b.add(revolve([(0.017, -0.25 * s), (0.017, -0.16 * s), (0, -0.16 * s)], 14), "wax")
    for _ in range(36): q = rng.uniform(0, 6.28); e = 0.020 * math.sqrt(rng.random()); L = rng.uniform(0.17, 0.21); b.add(tube([(e * math.cos(q), e * math.sin(q), -0.285 * s), (1.3 * e * math.cos(q) + rng.normal(0, 0.004), 1.3 * e * math.sin(q), -0.285 * s - L)], 0.0018, 3, caps=False), "cap_red")
    b.add(ball(0.021, 0.021, 0.019, 14, 8), "cap_red", T(0, 0, -0.282 * s)); put(b, "Lanterns", (x, y, z), (0, 0, a)); LIGHTS.append((name + "_light", x, y, z - 0.03, watts, 0.05, "Lamps"))

def lanterns():
    lantern("lantern_counter", 2.62, 1.98, 2.24, 2.95, 24, 0.86, 0.4); lantern("lantern_table", 0.45, 5.10, 2.10, 2.95, 34, 1.0, 0.9); lantern("lantern_lane", 3.34, -0.46, 2.28, 2.66, 16, 0.80, 0.2)
    b = Builder("lantern_bracket"); b.add(tube([(3.34, -0.16, 2.66), (3.34, -0.46, 2.68), (3.34, -0.56, 2.72)], 0.010, 8), "iron"); b.add(tube([(3.34, -0.17, 2.44), (3.34, -0.40, 2.67)], 0.007, 6), "iron"); b.build(C("Lanterns"))

def brazier():
    """火盆 between the strongbox and the cupboard: somebody burnt account pages in it, in a hurry."""
    b = Builder("brazier"); b.add(revolve([(0.02, 0.150), (0.12, 0.155), (0.19, 0.190), (0.225, 0.260), (0.262, 0.268), (0.264, 0.276), (0.222, 0.276), (0.180, 0.205), (0, 0.185)], 30, wob=lambda t: 1 + 0.008 * np.sin(4 * t)), "black_iron"); [b.add(tube([(0.15 * math.cos(a), 0.15 * math.sin(a), 0.175), (0.215 * math.cos(a), 0.215 * math.sin(a), 0.10), (0.200 * math.cos(a), 0.200 * math.sin(a), 0.0)], [0.013, 0.012, 0.010], 7), "black_iron") for a in (0.4, 0.4 + 2 * PI / 3, 0.4 + 4 * PI / 3)]
    b.add(revolve([(0.205, 0.226), (0.13, 0.243), (0.06, 0.250), (0, 0.253)], 22, wob=lambda t: 1 + 0.03 * np.sin(5 * t)), "ash"); put(b, "Brazier", (4.30, 4.80, 0)); r = np.random.default_rng(77); p = Builder("burnt_pages")
    for k in range(13):                                            # curled black leaves, and a few corners the fire did not reach
        o = blotch(0, 0, 0.075, 0.095, 18, 0.30, r); n = len(o); c = 0.030 * r.uniform(0.4, 1.4); V = np.vstack([np.c_[o, c * (np.sin(o[:, 0] * 38 + k) + 0.8 * np.sin(o[:, 1] * 31 + 2 * k)) * 0.5 + 0.010], np.c_[o * 0.5, 0.004 * np.sin(k + np.arange(n))], [[0, 0, 0.0]]]); f = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]; p.add(Geo(V, f, [(n + i, n + (i + 1) % n, 2 * n) for i in range(n)], uv=np.vstack([o / 0.2 + 0.5, o / 0.4 + 0.5, [[0.5, 0.5]]])), "char" if k % 4 else "page_1", T(r.normal(0, 0.075), r.normal(0, 0.075), 0.252 + 0.007 * k) @ Rz(r.uniform(0, 6)) @ Rx(r.normal(0, 0.35)) @ Ry(r.normal(0, 0.35)))
    put(p, "Brazier", (4.30, 4.80, 0))

def neglect():
    """Dust in the angles, plaster under the places it fell from, and a shelf's worth of accounts that nobody picked up."""
    c = C("Litter"); b = Builder("dust_drifts"); runs = [((-4.60, YS + 0.052), (3.50, YS + 0.052), 0.09), ((XW - 0.052, 2.38), (XW - 0.052, 0.22), 0.10), ((-XW + 0.052, 0.22), (-XW + 0.052, 2.68), 0.13), ((3.28, YN - 0.052), (-4.60, YN - 0.052), 0.10), ((XW - 0.052, 7.60), (XW - 0.052, 6.45), 0.09), ((XW - 0.06, 5.15), (XW - 0.06, 4.45), 0.10), ((4.70, 2.405), (-2.28, 2.405), 0.045), ((-2.28, 3.045), (4.70, 3.045), 0.050), ((-3.24, 2.70), (-4.70, 2.70), 0.07), ((-XW + 0.40, 3.14), (-XW + 0.40, 6.70), 0.035)]
    for k, (p, q, w) in enumerate(runs): p, q = np.array(p), np.array(q); d = q - p; L = float(np.hypot(*d)); a = math.atan2(d[1], d[0]); mid = (p + q) / 2; room = np.array([0.0, 1.4 if mid[1] < 2.45 else 5.0]) - mid; F = T(p[0], p[1], 0) @ Rz(a); left = np.array([-math.sin(a), math.cos(a)]); g = drift(L, w, 0.10 * w, 40 + k); g = g if left @ room < 0 else g.at(S(1, -1, 1)); b.add(g, "dust", F)
    b.build(c); tc = C("Templates"); r = np.random.default_rng(64); T3 = []
    for k in range(4): t = Builder(f"tpl_crumb_{k}"); t.add(chunk(1.0, 6, 3), "crumbs" if k < 3 else "mud_plaster", rnd=0.2 * k); T3.append(t.build(tc, 30))
    at = [[] for _ in T3]
    for x, y, nx, ny, size, h in FALLEN:                           # crumbs lie thickest at the foot of the wall
        for _ in range(int(26 + 260 * size)): d = min(0.02 + abs(r.exponential(0.09 + 0.05 * h)), 0.75); e = r.normal(0, 0.10 + size * 0.9); s = 0.0035 + 0.022 * r.random() ** 4 * (1 + size); X, Y = x + nx * d - ny * e, y + ny * d + nx * e; abs(X) < XW - 0.06 and at[int(r.choice(4, p=[0.3, 0.3, 0.2, 0.2]))].append(T(X, Y, s * 0.30 + (0 if Y > 0 else -0.14)) @ Rz(r.uniform(0, 6)) @ S(s * r.uniform(0.8, 1.3), s, s))
    [scatter(f"fallen_plaster_{k + 1}", t, m, c) for k, (t, m) in enumerate(zip(T3, at)) if m]
    b = Builder("fallen_books"); z = 0.0
    for x, y, a, tx, ty, zz, h in ((-3.72, 6.42, 0.4, 0, 0, 0.0, 0.040), (-3.60, 6.34, 1.1, 0.02, 0.05, 0.042, 0.032), (-3.42, 6.50, 2.2, 0.16, -0.10, 0.012, 0.036), (-3.78, 6.16, 0.1, -0.12, 0.06, 0.010, 0.030), (-3.30, 6.22, 2.8, 0, 0, 0.0, 0.034)): closed_book(b, T(x, y, zz) @ Rz(a) @ Rx(tx) @ Ry(ty), 0.20, 0.27, h, "book_cover")
    b.build(c); o = lay(open_book("page_2"), "Litter", np.eye(4), -2.98, 6.34, 0.002, 2.1); o.name = "fallen_open_book"

def litter():
    """What the empty years left: sheets from the accounts, a trail of coins, webs, leaves blown in. Hide this collection for the night of the murder."""
    r = np.random.default_rng(35); tc = C("Templates"); sheets = []
    for k in range(3):
        b = Builder(f"tpl_loose_sheet_{k}"); p = r.uniform(0, 6, 3); g = sheet(lambda U, V: ((U - 0.5) * 0.20, (V - 0.5) * 0.265, 0.004 + 0.012 * np.abs(np.sin(U * 2.2 + p[0]) * np.sin(V * 2.8 + p[1])) + 0.020 * np.clip(np.hypot(U - (k % 2), V - (k // 2)) * -1 + 0.45, 0, 1)), 8, 9); g.uv = np.stack([0.5 * g.uv[:, 0] + 0.5, g.uv[:, 1]], 1); b.add(g, f"page_{k}", rnd=0); sheets.append(b.build(tc))
    at = [[], [], []]; clear = lambda x, y: not (-1.7 < x < 2.6 and 4.55 < y < 5.65) and not (2.38 < y < 3.06 and x > -2.35) and not (x > 3.85 and 3.2 < y < 6.45) and not (x < -2.65 and 3.95 < y < 5.7) and not (abs(x + 3.9) < 0.4 and y < 2.05) and not (abs(x) < 1.1 and y < 0.6)
    while sum(map(len, at)) < 46: x, y = (r.normal(-1.9, 1.1), r.normal(4.0, 1.0)) if r.random() < 0.65 else (r.uniform(-4.2, 4.3), r.uniform(0.5, 7.3)); clear(x, y) and abs(x) < 4.4 and 0.4 < y < 6.75 and at[int(r.integers(3))].append(T(x, y, 0.001 + 0.003 * r.random()) @ Rz(r.uniform(0, 6.28)) @ S(r.uniform(0.92, 1.05)))
    [scatter(f"loose_sheets_{k + 1}", s, m, C("Litter")) for k, (s, m) in enumerate(zip(sheets, at))]; b = Builder("tpl_cash_coin"); b.add(coin(), "copper", rnd=0); cn = b.build(tc); M = []
    P = bent((3.75, 3.95, 0), (3.45, 4.45, 0), (3.50, 5.05, 0), (3.80, 5.62, 0), n=60); M += [T(*(P[int(q)] + [r.normal(0, 0.05), r.normal(0, 0.05), 0.0020])) @ Rz(r.uniform(0, 6)) @ S(1.25) for q in np.linspace(0, 59, 34)]; M += [T(r.normal(0.9, 0.35), r.uniform(3.2, 3.9), 0.0020) @ Rz(r.uniform(0, 6)) @ S(1.25) for _ in range(14)]; M += [T(r.normal(1.0, 0.25), r.normal(1.6, 0.25), 0.0020) @ Rz(r.uniform(0, 6)) @ S(1.25) for _ in range(6)]; scatter("coin_trail", cn, M, C("Litter"))       # from the strongbox to the cupboard door
    from opera_stage.garden import leaf_blade
    b = Builder("tpl_dry_leaf"); b.add(leaf_blade(0.075, 0.018, -0.35, 5, 0.5), "dry_leaf", rnd=0); lf = b.build(tc); M = []
    for _ in range(70): x, y = r.normal(4.0, 0.55), 0.35 + abs(r.exponential(0.5)); x < 4.6 and y < 2.2 and M.append(T(x, y, 0.004) @ Rz(r.uniform(0, 6)) @ Rx(r.normal(0, 0.15)) @ S(r.uniform(0.6, 1.2)))
    M += [T(r.normal(0.0, 0.7), YN - 0.15 - abs(r.exponential(0.3)), 0.004) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.6, 1.2)) for _ in range(28)] + [T(r.uniform(-5, 4.6), r.uniform(8.1, 11.3), -0.135) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.6, 1.3)) for _ in range(170)] + [T(r.uniform(0.2, 4.7), r.uniform(-1.6, -0.4), -0.135) @ Rz(r.uniform(0, 6)) @ S(r.uniform(0.6, 1.3)) for _ in range(60)]; scatter("dry_leaves", lf, M, C("Litter"))
    b = Builder("cobwebs")
    def web(p, q, s, sag=0.16): p, q, s = (np.array(k, float) for k in (p, q, s)); b.add(sheet(lambda U, V: tuple((p[i] + (q[i] * (1 - V) + s[i] * V) * U * (1 - sag * np.sin(V * PI)) - (0.08 * np.sin(U * PI) * (i == 2))) for i in range(3)), 10, 10), "cobweb")
    for p, q, s in (((-4.70, 7.62, 2.60), (0.9, 0, 0), (0, 0, -0.7)), ((-4.70, 0.24, 2.60), (0.8, 0, 0), (0, 0, -0.8)), ((4.70, 7.62, 2.58), (0, -0.8, 0), (-0.2, 0, -0.5)), ((-1.62, 2.76, 2.62), (0, 0.8, 0.02), (0.9, 0, 0)), ((1.62, 2.66, 2.62), (0, -0.9, 0.02), (-0.7, 0, 0)), ((4.70, 0.24, 2.60), (-0.6, 0, 0), (0, 0.7, 0)), ((-4.32, 3.16, 2.12), (0, 0.0, 0.5), (0.5, -0.1, 0.5)), ((-1.62, 7.45, 2.62), (0, -0.7, 0), (-0.7, 0, 0))): web(p, q, s)
    put(b, "Litter", angle=180)


def build(out):
    for n in ("Lamps", "Candles"): C(n)
    clerks_table(); head_desk(); shelves(); gowns(out); balance(); counter_things(); public_side(); ladder(); strongbox(); key_board(); cupboard(); boards(); lanterns(); loft(); brazier(); neglect(); litter()
