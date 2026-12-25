"""Furniture that opens has an inside: drawers, small doors and trunks, made of boards the way a joiner would."""
import math
import numpy as np
from ancestral_hall.hall import poses
from opera_stage.kit import Builder, T, S, Rx, Ry, Rz, ball, rbox, revolve, tube
from .wear import hewn

PI = math.pi

def ring(R, r, seg=18, n=6): return tube([(R * math.sin(t), 0, R * math.cos(t)) for t in np.linspace(0, 2 * PI, seg + 1)[:-1]], r, n, closed=True)

def drawer(name, w, h, d, front, pull="ring", metal="iron", inner="plank", cross=(), long=()):
    """Origin in the middle of the front's outer face; the front looks along -Y and the box runs back along +Y. cross, long: partitions inside, as shares of width and depth."""
    b = Builder(name); t = 0.011; b.add(rbox(w, 0.021, h, 0.006), front, T(0, 0.0105, 0)); w > 0.2 and b.add(rbox(w - 0.07, 0.008, h - 0.055, 0.004), front, T(0, -0.0015, 0)); bh = h - 0.032; z = -h / 2 + 0.012; y0 = 0.020; box = lambda sx, sy, sz, x, y, zz: b.add(rbox(sx, sy, sz, 0.0015), inner, T(x, y, zz))
    [box(t, d - y0, bh, s * (w / 2 - 0.016), (d + y0) / 2, z + bh / 2) for s in (-1, 1)]; box(w - 0.045, t, bh, 0, d - t / 2, z + bh / 2); box(w - 0.034, d - y0, 0.007, 0, (d + y0) / 2, z + 0.004)
    [box(0.007, d - y0 - t, bh * 0.72, (q - 0.5) * (w - 0.05), (d + y0) / 2, z + bh * 0.36) for q in cross]; [box(w - 0.045, 0.007, bh * 0.72, 0, y0 + q * (d - y0), z + bh * 0.36) for q in long]
    if pull == "ring": b.add(revolve([(0, 0), (0.013, 0), (0.014, 0.003), (0, 0.006)], 12).at(Rx(PI / 2)), metal, T(0, -0.005, 0.012)); b.add(ring(min(0.030, h * 0.24), 0.0036), metal, T(0, -0.012, 0.012 - min(0.030, h * 0.24)))
    else: b.add(ball(0.0085, seg=10, rings=6), metal, T(0, -0.012, 0))
    return b

def inside(w, h, d): return (0.0, d / 2 + 0.005, -0.004), (w - 0.06, d - 0.045, h - 0.045)      # free space of such a drawer, from its origin

def slide(o, M, x, y, z, out):
    """Put a drawer at a point of the frame M (which turns about Z only) and store shut and open; it comes out along the frame's -Y."""
    p, q = M @ np.array([x, y, z, 1.0]), M @ np.array([x, y - out, z, 1.0]); a = (0, 0, math.atan2(M[1, 0], M[0, 0])); o.location, o.rotation_euler = p[:3], a; poses(o, shut=(p[:3], a), open=(q[:3], a)); return o

def leaf(name, w, h, sg, mat, metal="iron", th=0.024):
    """Panelled door leaf on its own hinge: runs to +X (sg = 1) or -X from the origin, front looks along -Y."""
    b = Builder(name); X = lambda q: sg * q; [b.add(rbox(0.055, th, h, 0.005, 1, "z"), mat, T(X(q), 0, h / 2)) for q in (0.0275, w - 0.0275)]; [b.add(rbox(w - 0.11, th, 0.055, 0.005), mat, T(X(w / 2), 0, z)) for z in (0.0275, h - 0.0275)]; b.add(rbox(w - 0.105, th * 0.5, h - 0.105, 0.003, 1, "z"), mat, T(X(w / 2), 0.002, h / 2)); b.add(ring(0.022, 0.0034), metal, T(X(w - 0.030), -th / 2 - 0.006, h / 2)); b.add(rbox(0.026, 0.005, 0.07, 0.0015), metal, T(X(w - 0.030), -th / 2 - 0.002, h / 2 + 0.02)); return b

def trunk(name, w=0.92, d=0.54, h=0.52, mat="lacquer_dark", metal="brass"):
    """Camphor trunk: (body, lid). Origin of the body in the middle of its foot; the lid's on the hinge line at the back, (0, d/2, 0.70 h) from the body."""
    t = 0.022; H = 0.70 * h; b = Builder(name); [b.add(hewn(w, t, H - 0.04, 0.005, 0.0006, 0.0006, step=0.25, chips=1), mat, T(0, s * (d - t) / 2, 0.04 + (H - 0.04) / 2)) for s in (-1, 1)]; [b.add(hewn(t, d - 2 * t, H - 0.04, 0.004, 0.0006, 0.0006, grain="y"), mat, T(s * (w - t) / 2, 0, 0.04 + (H - 0.04) / 2)) for s in (-1, 1)]; b.add(rbox(w + 0.03, d + 0.03, 0.05, 0.008), "rosewood", T(0, 0, 0.025)); b.add(rbox(w - 2 * t, d - 2 * t, 0.006, 0.001), "loose_paper", T(0, 0, 0.054))
    for sx in (-1, 1): [(b.add(rbox(0.075, 0.004, 0.035, 0.0015), metal, T(sx * (w / 2 - 0.036), s * (d / 2 + 0.002), z)), b.add(rbox(0.004, 0.075, 0.035, 0.0015), metal, T(sx * (w / 2 + 0.002), s * (d / 2 - 0.036), z))) for z in (0.09, H - 0.03) for s in (-1, 1)]; b.add(tube([(sx * (w / 2 + 0.020), 0.06 * math.cos(q), H * 0.62 - 0.055 * math.sin(q)) for q in np.linspace(0, PI, 9)], 0.006, 6), metal); b.add(rbox(0.010, 0.15, 0.04, 0.002), metal, T(sx * (w / 2 + 0.004), 0, H * 0.62))
    b.add(revolve([(0, 0.006), (0.070, 0.006), (0.075, 0.0)], 24).at(Rx(PI / 2)), metal, T(0, -d / 2 - 0.001, H - 0.055)); l = Builder(name + "_lid"); K = h - H; l.add(rbox(w + 0.016, d + 0.016, 0.024, 0.008, 2, "x"), mat, T(0, -d / 2, K - 0.012)); [l.add(rbox(w + 0.016, t, K - 0.02, 0.004), mat, T(0, -d / 2 + s * (d / 2 + 0.008 - t / 2), (K - 0.02) / 2)) for s in (-1, 1)]; [l.add(rbox(t, d - 0.03, K - 0.02, 0.004), mat, T(s * (w / 2 + 0.008 - t / 2), -d / 2, (K - 0.02) / 2)) for s in (-1, 1)]
    l.add(rbox(0.06, 0.012, 0.08, 0.003), metal, T(0, -d - 0.014, 0.0)); [l.add(rbox(0.075, 0.004, 0.035, 0.0015), metal, T(sx * (w / 2 - 0.030), -d - 0.010, z)) for sx in (-1, 1) for z in (0.02, K - 0.03)]; return b, l
