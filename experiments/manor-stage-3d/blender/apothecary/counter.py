"""抓药柜台, where medicine was weighed out, and what still lies on it: six cups, seven packets of which the last is empty, a book, a needle, a lamp."""
import math
import numpy as np
from family_house import furniture as F
from family_house.furniture import RING
from family_house.wear import hewn
from opera_stage.kit import Geo, T, Rx, Ry, Rz, ball, rbox, revolve, room_in, sheet, shards, tube, turn_about
from .cabinet import bundle
from .labels import page
from .plan import CEIL, COUNTER
from .stove import packet

PI = math.pi
(X0, X1), (Y0, Y1), H = COUNTER["x"], COUNTER["y"], COUNTER["h"]; W, D = Y1 - Y0, X1 - X0
M = T(X0, Y1, 0) @ Rz(-PI / 2)                                     # seen from the hall: local x runs south, local y to the wall
MID = 0.575                                                        # left of it a cupboard, right of it a place that is open to the floor
top = lambda x, y, a=0.0: M @ T(x, y, H) @ Rz(a)                   # a place on the counter
FLOOR = lambda y: T(2.12, y, 0.003)                                # where something lies that has fallen off it

def glaze(profile, seg=22, v=(0.0, 1.0), times=1.0):
    """A turned piece with the painted band of `bluewhite`; v is how much of its height is laid on the wall, times how often it goes round."""
    g = revolve(profile, seg); s = g.uv[:, 1] / g.uv[:, 1].max(); g.uv = np.stack([g.uv[:, 0] * times, v[0] + s * (v[1] - v[0])], 1); return g

def bits(b, K, mat, r, n, seed):
    """A small thing in pieces on the floor: bent chips of china."""
    q = np.random.default_rng(seed)
    for i in range(n):
        a = np.sort(q.uniform(0, 2 * PI, 5)); s = r * q.uniform(.45, .85); o = np.stack([s * np.cos(a), s * np.sin(a) * .8], 1); bend = lambda p, z: np.column_stack([p, z + 0.35 * s * (1 - (p[:, 0] / s) ** 2)]); m = len(o); v = np.vstack([bend(o, .004), bend(o, .0005)]); j = np.arange(m); e = q.uniform(0, 6.28); c = 0.03 + 0.10 * math.sqrt(q.random())
        b.add(Geo(v, np.stack([j, (j + 1) % m, (j + 1) % m + m, j + m], 1)[:, ::-1], g=[list(range(m)), list(range(2 * m - 1, m - 1, -1))]), mat, K, T(c * math.cos(e), c * math.sin(e), 0) @ Rz(q.uniform(0, 6)) @ Rx(q.normal(0, .15)), rnd=.1 * i)

def broken(b, id, name, K, draw):
    """The other shape of something that can break. draw: puts it there."""
    b.part(f"{id}.broken", of=id, name=name, state="whole", can=["search"], shown=["broken"], hidden=True, sound="china"); draw(K); b.part()

# ------------------------------------------------------------------ the counter
def drawer(b, k, x, w):
    """A shallow drawer under the top. K: its front's lower left corner, looking along -Y."""
    h, d = 0.115, 0.46; z = H - 0.052 - h; b.part(f"apothecary.counter.drawer{k}", of=f"apothecary.counter.drawer{k}", name=["drawer of the counter", "柜台抽屉"], state="leaf", can=["open", "search"], sound="wood", slide=[-0.34, 0.0, 0.0], values={"shut": "pushed in", "open": "pulled out"}, holds=[room_in(M, (x + w / 2, 0.19, z + 0.060), (w - 0.06, 0.30, 0.07))]); K = M @ T(x, 0, z)
    b.add(rbox(w, 0.022, h, 0.005, 1, "x"), "counter_wood", K, T(w / 2, 0.011, h / 2)); [b.add(rbox(0.012, d, h - 0.030, 0.002, 1, "y"), "poor_wood", K, T(q, 0.022 + d / 2, h / 2 - 0.006)) for q in (0.020, w - 0.020)]; b.add(rbox(w - 0.05, 0.012, h - 0.034, 0.002, 1, "x"), "poor_wood", K, T(w / 2, d + 0.012, h / 2 - 0.006)); b.add(rbox(w - 0.05, d, 0.008, 0.001, 1, "y"), "poor_wood", K, T(w / 2, 0.022 + d / 2, 0.016)); F.plate_and_ring(b, K @ T(w / 2, -0.0005, h * 0.60), 0.021, "brass_dull"); b.part()

def bench(b):
    b.part("apothecary.counter", name=["dispensing counter", "抓药柜台"], can=["search", "mark", "strike"], sound="wood", holds=[room_in(M, (0.850, 0.60, 0.42), (0.40, 0.10, 0.34))], places={f"counter.{k}": (M @ [x, y, H, 1])[:3].tolist() for k, x, y in (("front", 0.80, 0.10), ("middle", 0.49, 0.30), ("lamp", 1.02, 0.44), ("back", 0.62, 0.58))})
    n = 3; [b.add(hewn(W + 0.02, (D + 0.03) / n - 0.0025, 0.046, 0.008, 0.0012, 0.0016, cup=0.0012, step=0.2, chips=5, checks=1, grain="x"), "counter_wood", M, T(W / 2, -0.03 + (i + .5) * (D + 0.03) / n, H - 0.023)) for i in range(n)]
    p = 0.055; low = H - 0.046; [b.add(hewn(p, p, low, 0.008, 0.0010, 0.0014, step=0.3, chips=3, checks=1, grain="z"), "counter_wood", M, T(x, y, low / 2)) for x in (p / 2, MID, W - p / 2) for y in (p / 2, D - p / 2)]
    [b.add(rbox(MID - p, 0.030, 0.036, 0.004, 1, "x"), "counter_wood", M, T(x, 0.020, H - 0.052 - 0.115 - 0.021)) for x in (MID / 2 + p / 4, (MID + W) / 2 - p / 4)]; b.add(rbox(MID - p, 0.030, 0.060, 0.004, 1, "x"), "counter_wood", M, T(MID / 2 + p / 4, 0.022, 0.085))
    for x in (p / 2, W - p / 2): b.add(rbox(0.014, D - 2 * p + 0.01, low - 0.06, 0.002, 1, "z"), "poor_wood_dark", M, T(x, D / 2, low / 2 + 0.03))
    b.add(rbox(0.014, D - 2 * p + 0.01, low - 0.18, 0.002, 1, "z"), "poor_wood_dark", M, T(MID, D / 2, 0.055 + (low - 0.18) / 2)); [b.add(rbox((W - p) / 5 - 0.003, 0.012, low - 0.05, 0.002, 1, "z"), "poor_wood", M, T(p / 2 + (i + .5) * (W - p) / 5, D - 0.018, low / 2 + 0.03)) for i in range(5)]; b.add(rbox(MID - 0.02, D - 0.05, 0.014, 0.002, 1, "x"), "poor_wood", M, T(MID / 2 + 0.005, D / 2, 0.108)); b.part()
    # the cupboard under it
    x, w, z, h = p + 0.004, MID - 1.5 * p - 0.008, 0.119, H - 0.052 - 0.115 - 0.043 - 0.121; b.part("apothecary.counter.door", of="apothecary.counter.door", name=["cupboard in the counter", "柜台小柜"], state="leaf", can=["open", "search", "mark"], sound="wood", hinge=turn_about(M, (x + w - 0.001, -0.004, z), (0, 0, 1), 1.90), holds=[room_in(M, (x + w / 2, 0.32, z + 0.20), (w - 0.06, 0.40, 0.34))]); K = M @ T(x, -0.004, z); F.panelled(b, K, w, h, "counter_wood", "counter_panel", 0.024, False); F.plate_and_ring(b, K @ T(0.030, -0.0005, h * 0.62), 0.022, "brass_dull"); [b.add(rbox(0.018, 0.004, 0.050, 0.001), "iron", K, T(w - 0.011, -0.001, q * h)) for q in (0.15, 0.85)]; b.part()
    drawer(b, 1, p + 0.003, MID - 1.5 * p - 0.006); drawer(b, 2, MID + p / 2 + 0.003, W - MID - 1.5 * p - 0.006)

def mortar(b):
    """铁药碾: an iron trough like a small boat, and the wheel that one rolled in it with both feet."""
    K = M @ T(0.850, 0.325, 0.0); L = 0.235; id = "apothecary.mortar"; b.part(id, name=["iron boat mortar", "铁药碾"], can=["search", "strike"], sound="metal", loud=True, holds=[room_in(K, (0, 0.288, 0.075), (0.12, 0.045, 0.12))])
    def hull(inner):
        def f(U, V): t, s = 2 * U - 1, 2 * V - 1; w = (0.066 - inner) * np.sqrt(np.maximum(1 - np.abs(t) ** 2.4, 0)) + 0.004; lo, hi = 0.052 + inner * 1.2 + 0.075 * np.abs(t) ** 3.2, 0.138 + 0.050 * t ** 2; return w * s, t * (L - inner * .5), lo + (hi - lo) * np.abs(s) ** 1.25
        g = sheet(f, 20, 10); g.pc = g.v.copy(); g.uv = None; return Geo(g.v, g.q[:, ::-1] if inner else g.q, pc=g.pc)
    b.add(hull(0.0), "stove_iron", K, rnd=.5); b.add(hull(0.009), "iron_worn", K, rnd=.5); t = np.linspace(-1, 1, 23)[1:-1]; w = 0.064 * np.sqrt(1 - np.abs(t) ** 2.4) + 0.002; b.add(tube(np.vstack([np.column_stack([w, t * L * .99, 0.139 + 0.050 * t ** 2]), np.column_stack([-w, t * L * .99, 0.139 + 0.050 * t ** 2])[::-1]]), 0.0062, 5, closed=True), "stove_iron", K)
    for s in (-1, 1): b.add(tube([(-0.078, s * 0.125, 0.007), (-0.050, s * 0.118, 0.040), (0, s * 0.110, 0.062), (0.050, s * 0.118, 0.040), (0.078, s * 0.125, 0.007)], [0.012, 0.010, 0.013, 0.010, 0.012], 6), "stove_iron", K)
    r = 0.122; c = 0.066 + r; go = 0.055; X = K @ T(0, -go, c); b.part(f"{id}.wheel", of=f"{id}.wheel", name=["wheel of the mortar", "碾轮"], state="pose", can=["move"], sound="stone", on=id, poses={"0": F.pose(), "1": F.pose(X, (1, 0, 0), -2 * go / r, (0, 2 * go, 0))}, start="0", pivot=[round(float(q), 4) for q in X[:3, 3]], values={"0": "at the near end", "1": "rolled to the far end"}); R = Ry(PI / 2)
    b.add(revolve([(0.0, -.013), (.030, -.013), (.036, -.008), (r * .82, -.007), (r, -.0012), (r, .0012), (r * .82, .007), (.036, .008), (.030, .013), (0.0, .013)], 30), "iron_worn", X, R); b.add(tube([(-.185, 0, 0), (-.170, 0, 0), (-.03, 0, 0), (.03, 0, 0), (.170, 0, 0), (.185, 0, 0)], [.010, .0145, .0125, .0125, .0145, .010], 8), "poor_wood", X); b.part()

# ------------------------------------------------------------------ what lies on it
def cups(b):
    """Six that do not belong together, and something dark dried in each."""
    kinds = ((.034, .047, "bluewhite"), (.037, .042, "rough_china"), (.032, .052, "clay_pot"), (.036, .045, "cream"), (.033, .050, "vat"), (.038, .040, "bluewhite")); r = np.random.default_rng(4)
    for i, (R, h, mat) in enumerate(kinds):
        x, y = 0.415 + (i % 3) * 0.108 + r.normal(0, .006), 0.115 + (i // 3) * 0.105 + r.normal(0, .007); K = top(x, y, i * 1.3); id = f"apothecary.cups.cup{i + 1}"; out = [(0, .004), (R * .46, .004), (R * .48, 0), (R * .58, 0), (R * .60, .006), (R * .86, h * .38), (R * .98, h * .80), (R * 1.03, h)]; into = [(R * 1.03, h), (R * .98, h - .0006), (R * .92, h * .78), (R * .78, h * .36), (0, h * .20)]; name = ["medicine cup", "药盏"]
        b.part(id, name=name, state="whole", shown=["whole"], can=["lift", "search", "break"], sound="china"); b.add(glaze(out, 18, (.22, .76)) if mat == "bluewhite" else revolve(out, 18), mat, K); b.add(revolve(into, 18), "cream" if mat == "bluewhite" else mat, K); b.add(revolve([(0, h * .34), (R * .765, h * .34)][::-1], 14), "black_water", K); broken(b, id, name, FLOOR(2.13 - i * 0.05), lambda Q: bits(b, Q, mat, R, 6, 20 + i))

def silver(b):
    """银针: silver goes black where the medicine is bad. Bright when the night begins."""
    K = top(0.60, 0.045, 0.10); g = sheet(lambda U, V: ((U - .5) * .170, (V - .5) * .075, .0055 + .0010 * np.sin(U * 9) * np.sin(V * 7)), 9, 5); g.pc = g.v.copy(); g.uv = None; b.add(g, "curtain_linen", K, rnd=.5); id = "apothecary.silver_needle"; X = K @ T(0, 0, .0092)
    for v, tip in (("0", "silver_bright"), ("1", "silver_black")):
        b.part(id if v == "0" else f"{id}.black", of=id, name=["silver test needle", "试毒银针"], can=["lift"], state="pose", shown=[v], start="0", sound="metal", values={"0": "bright", "1": "black along its lower half"}, **(dict(hidden=True) if v == "1" else {})); b.add(tube([(.012, 0, 0), (.066, 0, 0), (.072, 0, 0)], [.0021, .0015, .0004], 6), tip, X); b.add(tube([(-.066, 0, 0), (-.060, 0, 0), (-.012, 0, 0), (.012, 0, 0)], [.0030, .0024, .0024, .0021], 6), "silver_bright", X); b.add(ball(.0048, seg=8, rings=5), "silver_bright", X, T(-.069, 0, 0))
    b.part()

def packets(b):
    """药包七帖: six are tied. The seventh has been opened, and there is nothing in it."""
    id = "apothecary.herb_packets.wrap"; at = [(.205, .520, 0, .06), (.210, .515, 1, -.12), (.200, .522, 2, .16), (.365, .545, 0, -.10), (.360, .540, 1, .14), (.368, .548, 2, -.03)]
    for i, (x, y, k, a) in enumerate(at): packet(b, f"{id}{i + 1}", top(x, y, a) @ T(0, 0, k * .0555), .128, .054, on=f"{id}{i}" if k else None)
    b.part(f"{id}7", name=["empty packet", "空药包"], can=["lift", "read"], sound="paper", note="Seven doses were ordered. This one has been opened, and it is empty."); K = top(.300, .345, .35); f = F.creases(9, 6, .16); g = sheet(lambda U, V: ((U - .5) * .205, (V - .5) * .200, .009 + .010 * np.abs(f(U * .3, V * .3)) + .026 * (np.abs(U - .5) * 2) ** 5 + .018 * (np.abs(V - .5) * 2) ** 5), 14, 14); g.pc = g.v.copy(); g.uv = None; b.add(g, "packet", K, rnd=.5); b.add(Geo(g.v - [0, 0, .0035], g.q[:, ::-1], pc=g.pc), "packet", K, rnd=.5); b.add(tube([(.09, -.10, .003), (.115, -.05, .003), (.100, .01, .003), (.125, .06, .003), (.105, .10, .003)], .0017, 4), "string", K); b.part()

def scale(b):
    """戥子: a small steelyard for medicine, a thin rod with one pan and a weight."""
    K = top(.62, .455, -.22); b.part("apothecary.scale", name=["medicine scale", "戥子"], can=["lift"], sound="metal"); b.add(tube([(-.150, 0, .011), (-.10, 0, .011), (.150, 0, .0085)], [.0036, .0034, .0020], 6), "cream", K); [b.add(RING(.0040, .0009, 8), "brass_dull", K, T(x, 0, .011 - (x + .10) * .01) @ Rz(PI / 2)) for x in (-.142, -.112, -.085, .146)]
    P = K @ T(-.180, -.075, 0); b.add(revolve([(0, .0015), (.026, .003), (.042, .010), (.046, .0135), (.043, .0140), (.025, .0055), (0, .0040)], 22), "brass_dull", P); [b.add(tube([(.0425 * math.cos(a), .0425 * math.sin(a), .0145), (.030 + .02 * math.cos(a), .035 + .02 * math.sin(a), .006), (.038, .070, .010)], .0008, 3), "string", P) for a in (.4, 2.5, 4.6)]; Q = K @ T(.035, .030, 0); b.add(revolve([(0, 0), (.0105, 0), (.0135, .006), (.0115, .018), (.0045, .023), (.0045, .027), (0, .028)], 12), "brass_dull", Q); b.add(tube([(0, 0, .027), (.012, -.012, .016), (.018, -.028, .013)], .0009, 3), "string", Q); b.part()

def oil_lamp(b):
    O = top(1.02, .44); b.part("apothecary.oil_lamp", name=["oil lamp", "油灯"], can=["light", "lift"], state="flame", start="out", sound="china", light=dict(at=[round(float(v), 3) for v in (O @ [.05, 0, .125, 1])[:3]], strength=.34, glow=.8)); b.add(revolve([(0, 0), (.044, 0), (.047, .007), (.020, .018), (.012, .044), (.0165, .070), (.048, .082), (.056, .096), (.053, .0975), (.043, .087), (0, .085)], 22), "clay_pot", O); b.add(revolve([(.047, .0905), (0, .0905)], 18), "oil", O); b.add(tube([(.010, 0, .091), (.040, .002, .097), (.056, .003, .104)], .0024, 5), "wick", O); b.add(revolve([(0, 0), (.0048, .007), (.0055, .014), (0, .042)], 8), "flame", O, T(.057, .003, .102)); b.part()

def jar(b):
    """青花药罐, the one good piece in the room."""
    id, name = "apothecary.herb_jar", ["porcelain herb jar", "青花药罐"]; K = top(.095, .43, .4); R, h = .083, .200; prof = [(0, .006), (R * .60, .006), (R * .62, 0), (R * .70, 0), (R * .74, .010), (R * .95, h * .38), (R, h * .62), (R * .90, h * .84), (R * .66, h * .94), (R * .62, h * .97), (R * .64, h)]
    b.part(id, name=name, state="whole", shown=["whole"], can=["lift", "break", "search"], sound="china", holds=[room_in(K, (0, 0, h * .52), (.055, .055, .08))]); b.add(glaze(prof, 28, (.04, .96), 2), "bluewhite", K); b.add(revolve([(R * .64, h), (R * .56, h), (R * .54, h * .93), (R * .84, h * .62), (R * .60, h * .10), (0, h * .08)], 24), "cream", K)
    b.part(f"{id}.lid", of=id, name=name, state="leaf", shown=["whole"], can=["open"], sound="china", by_hand=True, slide=[round(float(v), 3) for v in M[:3, :3] @ np.array([.030, -.215, 0])][:2] + [-round(h - .001, 3)], values={"shut": "covered", "open": "the lid lies beside it"}); b.add(glaze([(R * .60, h + .001), (R * .76, h + .001), (R * .77, h + .006), (R * .60, h + .026), (R * .24, h + .036), (.008, h + .038), (.007, h + .044), (.014, h + .054), (.009, h + .063), (0, h + .065)], 24, (.10, .60)), "bluewhite", K); b.add(revolve([(0, h + .020), (R * .60, h + .001)], 20), "cream", K)
    broken(b, id, name, FLOOR(2.36), lambda Q: [b.add(g, "bluewhite", Q, rnd=.05 * j) for j, g in enumerate(shards(prof[3:], 9, 6, .005, spread=.17))])

def book(b):
    """药方簿: whoever weighed out the medicine wrote down here what, how much, and for which house."""
    id, name = "apothecary.prescription_book", ["book of prescriptions", "药方簿"]; K = top(.845, .290, -.10); w, h = .150, .200; say = dict(can=["open", "read"], state="leaf", sound="paper", values={"shut": "closed", "open": "open at the last page that was written on"}, start="shut")
    b.part(id, name=name, shown=["shut"], note="Seven lines are the same: one dose for the house. After them comes a date, and nothing else.", **say); b.add(rbox(w - .004, h - .004, .017, .0015, 1, "y"), "page_edge", K, T(0, 0, .0095)); [b.add(rbox(w, h, .0022, .0008, 1, "y"), "book_cover", K, T(0, 0, z)) for z in (.0011, .0190)]; F.picture(b, K @ T(-w / 2 + .030, h / 2 - .062, .0206) @ Rx(-PI / 2), .034, .100, "apothecary_labels", page("title"), wave=.0002); [b.add(rbox(.013, .0013, .0232, .0003), "string", K, T(w / 2 - .0062, (j - 1.5) * .052, .0100)) for j in range(4)]
    b.part(f"{id}.open", of=id, name=name, shown=["open"], hidden=True, **say); O = K @ T(-.045, .012, 0); b.add(rbox(2 * w + .004, h, .0022, .0008, 1, "y"), "book_cover", O, T(0, 0, .0011))
    for s, k in ((-1, "left"), (1, "right")):
        n = 8; bow = lambda q: .0045 + .0110 * np.sin(np.clip(q, 0, 1) * PI * .92 + .16) ** .7; g = sheet(lambda U, V: (np.where(s > 0, U, U - 1) * w, (V - .5) * (h - .006), bow(U if s > 0 else 1 - U)), n, 2); u0, v0, u1, v1 = page(k); g.uv = np.stack([u0 + g.uv[:, 0] * (u1 - u0), v0 + g.uv[:, 1] * (v1 - v0)], 1); b.add(g, "apothecary_labels", O, rnd=.5)
        for q in (-1, 1): x = np.linspace(0, 1, n + 1); v = np.vstack([np.column_stack([s * x * w, 0 * x + q * (h / 2 - .003), bow(x)]), np.column_stack([s * x * w, 0 * x + q * (h / 2 - .003), 0 * x + .002])]); e = np.arange(n); f = np.stack([e, e + 1, e + n + 2, e + n + 1], 1); b.add(Geo(v, f if s * q > 0 else f[:, ::-1]), "page_edge", O, rnd=.5)
        b.add(rbox(.0012, h - .006, float(bow(1.0)) - .002, .0002), "page_edge", O, T(s * w, 0, .002 + (float(bow(1.0)) - .002) / 2))
    b.part()

def bell(b):
    """铜药臼: a bronze bowl and pestle for seeds and shells. It rings like a bell."""
    K = top(.215, .150); R, h = .056, .105; b.part("apothecary.bell_mortar", name=["bronze pestle and bowl", "铜药臼"], can=["strike", "lift"], sound="metal", loud=True); b.add(revolve([(0, 0), (R * .74, 0), (R * .78, .008), (R * .56, .020), (R * .62, .030), (R * .84, .052), (R * .90, .078), (R * 1.02, h - .004), (R * 1.04, h), (R * .94, h), (R * .78, .074), (R * .62, .040), (0, .030)], 26), "bronze_bowl", K); [b.add(RING(R * k, .0022, 26), "bronze_bowl", K, T(0, 0, z) @ Rx(PI / 2)) for k, z in ((.835, .050), (.885, .072))]
    P = K @ T(-.003, 0, .034) @ Ry(.30); b.add(revolve([(0, 0), (.014, .002), (.0175, .012), (.013, .026), (.0075, .044), (.0070, .120), (.0105, .140), (.0095, .152), (0, .156)], 14), "bronze_bowl", P); b.part()

def rack(b):
    """晒药架: a rack of split bamboo on four cords over the counter, short bundles tied under it. It never hangs quite still."""
    z, w, d = 2.000, .86, .30; O = T(2.900, 1.970, 0); b.part("apothecary.drying_rack", name=["drying rack", "晒药架"], state="pose", can=["move", "search"], sound="wood", ms=1600, hinge=turn_about(O, (0, 0, CEIL), (0, 1, 0), .13), values={"0": "hanging still", "1": "swung out"}); r = np.random.default_rng(11)
    [b.add(tube([(s * d / 2, -w / 2 - .03, z), (s * d / 2 + .003, 0, z + .003), (s * d / 2, w / 2 + .03, z)], .0105, 7), "bamboo_old", O) for s in (-1, 1)]; [b.add(tube([(-d / 2 - .025, y, z + .014), (d / 2 + .025, y + r.normal(0, .004), z + .014)], .0065, 5), "bamboo_old", O) for y in np.linspace(-w / 2 + .03, w / 2 - .03, 9)]
    [b.add(tube([(sx * d / 2, sy * (w / 2 - .06), z - .012), (sx * d * .40, sy * (w / 2 - .06), (z + CEIL) / 2), (sx * d * .28, sy * (w / 2 - .06), CEIL)], .0034, 4), "rope", O) for sx in (-1, 1) for sy in (-1, 1)]
    for i, (x, y) in enumerate(((-.10, -.34), (.09, -.25), (-.06, -.13), (.10, -.02), (-.11, .07), (.05, .18), (-.08, .31))): L = r.uniform(.15, .21); bundle(b, O @ T(x, y, z - .010 - L / 2) @ Ry(PI) @ Rz(i), L, r.uniform(.020, .027), r, ("herb_leaf", "herb_red", "herb_leaf")[i % 3], 11); b.add(tube([(x, y, z + .010), (x, y, z - .010 - L / 2)], .0016, 3), "string", O)
    b.part(); [b.add(RING(.011, .0028, 10), "iron", O, T(sx * d * .28, sy * (w / 2 - .06), CEIL - .004)) for sx in (-1, 1) for sy in (-1, 1)]

def build(b): bench(b); mortar(b); cups(b); silver(b); packets(b); scale(b); oil_lamp(b); jar(b); book(b); bell(b); rack(b)
