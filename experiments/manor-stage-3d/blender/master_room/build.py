"""The old master's room (老爷房) of the family house: python build.py --tex TEX --out OUT

House axes: x 4.1 to 9.2, y 0.7 to 6.7. The front door is at x 4.7 to 5.9, the window at 7.23 to 8.73, the back door at 7.9 to 8.9, a side door in each side wall at y 5.3 to 6.3. The empty house comes along by itself; how a room is built: ../family_house/README.md."""
import os, sys
from math import pi
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from family_house import build, furniture as F, plan as P
from opera_stage.kit import Builder, Geo, T, Rx, Ry, Rz
from master_room import papers, things as H
import numpy as np

BED = T(5.50, 3.30, 0) @ Rz(pi / 2)                                # its back to the living room's wall, 0.66 m from it; the head to the north, so the feet point at the front door, as only the dead are laid
L, D = 2.10, 1.36                                                  # of the bed
WARDROBE = T(5.84, 6.285, 0)
CHEST = T(8.905, 3.35, 0) @ Rz(-pi / 2)                            # medicine chest, against the child's wall
DESK = T(8.02, 1.02, 0) @ Rz(pi)
CHAIR = T(8.06, 1.84, 0) @ Rz(-1.15)                               # turned away from the desk: whoever sat here looked at the door
STAND = T(6.02, 4.63, 0) @ Rz(pi / 2)
SCREEN = T(4.70, 1.98, 0)
MAT = T(4.485, 3.27, 0) @ Rz(pi / 2)                               # behind the bed, below the peephole
SPITTOON = T(7.22, 1.02, 0) @ Rz(pi)

def peephole(b):
    """What somebody sees who puts an eye to the hole: three round pictures in it, of which the game shows one. Hide all three to look through the real hole into a living room that is there."""
    y, z = P.PEEPHOLE; a = np.linspace(0, 2 * pi, 25)[:-1]; r = 0.0172; M = T(4.1085, y, z) @ Rz(pi / 2)
    for i, ((u, v), what) in enumerate((((0.0, 0.5), "the empty living room"), ((0.5, 0.5), "somebody at the far end"), ((0.0, 0.0), "an eye"))):
        b.part(f"master.peephole.view{i}", of="master.peephole", name=["hole in the wall", "墙洞"], state="pose", can=["search"], sound="wood", shown=[str(i)], start="0", reach=1.2, values={"0": "the living room, empty", "1": "somebody at its far end", "2": "an eye"}, **(dict(hidden=True) if i else {}))
        b.add(Geo(np.stack([r * np.cos(a), 0 * a, r * np.sin(a)], 1), g=[list(range(24))], uv=np.stack([u + 0.25 + 0.245 * np.cos(a), v + 0.25 + 0.245 * np.sin(a)], 1)), "master_views" if i == 2 else "master_hole", M, rnd=0.5)
    b.part("master.peephole.rim", of="master.peephole", name=["hole in the wall", "墙洞"], can=["search"], sound="wood"); b.add(H.revolve([(0.0172, 0.0), (0.0166, 0.010), (0.0185, 0.0125), (0.0290, 0.0115), (0.0345, 0.006), (0.0360, 0.0)], 26, wob=lambda t: 1 + 0.03 * np.sin(3 * t + 1) + 0.015 * np.sin(8 * t)), "frame", T(4.1, y, z) @ Ry(pi / 2))      # rubbed smooth by his cheek
    b.part()

def furnish(coll):
    b = Builder("master_furniture"); hx, hy = L / 2 - 0.033, D / 2 - 0.033; rail = 1.870

    # the bed with curtains all round, and the one who lies in it
    top = F.canopy_bed(b, "master.bed", BED, L, D, wood="bed_wood", cloth="master_curtain", quilt=None, start="open", hollow="full", seed=3); H.begin(b, "master.bed.curtainE", "shut")
    for s, k in ((-1, "S"), (1, "N")): b.add(H.tube([(s * (hx - 0.050), -hy + 0.03, rail), (s * (hx - 0.050), hy - 0.03, rail)], 0.010, 7), "bed_wood", BED); H.drape(b, f"master.bed.curtain{k}", BED @ T(s * (hx - 0.050), 0, 0) @ Rz(s * pi / 2), s * (hy - 0.035), -s * (hy - 0.085), rail, top + 0.030, "master_curtain", 1.18, seed=20 + s)
    b.add(H.tube([(-hx + 0.02, hy - 0.048, rail), (hx - 0.02, hy - 0.048, rail)], 0.010, 7), "bed_wood", BED); F.curtains(b, "master.bed.back", BED @ T(0, hy - 0.048, 0) @ Rz(pi), 2 * hx - 0.066, rail, top + 0.030, "master_curtain", 1.18, "shut", 31)
    H.ease(b, ["master.bed.curtainE.open", "master.bed.curtainW.open"], BED, 0.034, rail); H.ease(b, ["master.bed.back.curtainE.open", "master.bed.back.curtainW.open"], BED, -0.034, rail); [H.ease(b, [f"master.bed.curtain{k}.open"], BED @ Rz(s * pi / 2), 0.034, rail) for s, k in ((-1, "S"), (1, "N"))]
    him = H.figure(); LIES = BED @ T(-0.04, 0.03, top - 0.006); H.sleeper(b, "master.bolster", LIES, him); H.dented(b, "master.bed.pillow.full", LIES, him); H.quilt_over(b, "master.bed.quilt", LIES, him, "master_quilt", "linen")
    F.shoes(b, "master.shoes", BED @ T(0.16, -D / 2 - 0.245, 0.150), cloth="shoe_cloth", seed=6); b.things["master.shoes"]["on"] = "master.bed.step"

    # beside its head: the night lamp, and what he stopped his ears with
    F.stool(b, "master.lamp_stand", STAND, h=0.66, size=0.35, round_=False, wood="master_wood", push=(0.0, -0.30), name=("lamp stand", "灯几")); at = STAND @ T(-0.02, 0.02, 0.660); H.night_lamp(b, "master.night_lamp", at @ Rz(-0.7), "master.lamp_stand"); H.wax_plugs(b, "master.wax_plug", at @ T(0.012, -0.036, 0.0095), "master.night_lamp")

    # behind it: where he really slept
    b.part("master.mat", name=["mat behind the bed", "床后的草席"], can=["search", "mark"], sound="cloth", fits_a_person=True, holds=[H.room_in(MAT, (0, -0.015, 0.345), (1.62, 0.555, 0.34))]); m = H.sheet(lambda U, V: ((U - .5) * 1.72, (V - .5) * 0.54, 0.0075 + 0.0025 * np.sin(U * 21 + 2 * V) * np.sin(V * 5) + 0.012 * np.clip((np.abs(U - .5) - 0.44) / 0.06, 0, 1) ** 2 * (0.4 + V)), 26, 6); m.pc = m.v[:, [1, 2, 0]].copy(); m.uv = None; b.add(m, "master_mat", MAT, rnd=0.5); b.add(H.box(1.68, 0.52, 0.004), "master_mat", MAT, T(0, 0, 0.0025))
    for s in (-1, 1): e = H.sheet(lambda U, V: ((U - .5) * 1.722, s * (0.272 - 0.030 * (V if s < 0 else 1 - V)), 0.0088 + 0.0025 * np.sin(U * 21 + 2 * (0.5 + s * 0.5)) * np.sin((0.5 + s * 0.5) * 5) + 0.012 * np.clip((np.abs(U - .5) - 0.44) / 0.06, 0, 1) ** 2 * (0.4 + 0.5 + s * 0.5)), 26, 1); e.pc = e.v[:, [1, 2, 0]].copy(); e.uv = None; b.add(e, "quilt_plain", MAT, rnd=0.5)       # bound with cloth
    b.part()
    F.quilt(b, "master.blanket", MAT @ T(-0.24, -0.01, 0.010), w=1.14, d=0.50, cloth="quilt_plain", lining="linen_grey", start="back", hang=0.0, shapes=("spread", "back"), seed=9, name=("thin blanket", "薄被"), thick=0.030)
    F.pillow(b, "master.mat_pillow", MAT @ T(0.72, -0.01, 0.010) @ Rz(pi / 2 + 0.12), w=0.34, d=0.15, h=0.085, cloth="linen_grey", ends="quilt_plain", start="hollow", seed=8, name=("small pillow", "小枕"))
    slip = MAT @ T(0.20, 0.06, 0); base = slip @ H.lying(0, 0, 0.0145, 0.22)
    for i, patch in enumerate((None, "blot", "stroke")):
        b.part(f"master.actor_receipt.{i}", of="master.actor_receipt", name=["hire slip", "雇角契尾"], state="pose", can=["lift", "read"], sound="paper", shown=[str(i)], start="0", values={"0": "no name", "1": "a wet blot where the name belongs", "2": "a stroke that somebody began"}, **(dict(hidden=True) if i else {})); H.paper(b, base, 0.180, 0.100, "receipt", wave=0.0008)
        if patch: x, y, w, h = 80, 86, 60, 150; k = 0.180 / 432; H.paper(b, base @ T((x + w / 2 - 216) * k, -0.0012, (120 - y - h / 2) * k), w * k, h * k, patch, wave=0.0)
    b.part(); H.bottle(b, "master.bottle", T(4.285, 2.36, 0)); peephole(b)
    H.trip_bells(b, "master.trip_bells", (4.154, 4.42, 0.175), (4.835, 4.300, 0.160)); H.folding_screen(b, "master.screen", SCREEN)

    # the wardrobe; on its shelf the winter robe with the spectacle case in the sleeve
    F.wardrobe(b, "master.wardrobe", WARDROBE, wood="bed_wood", clothes=("robe_black", "linen_grey", "quilt_blue"), seed=4); robe(b, WARDROBE @ T(-0.35, 0, 0))

    # the medicine chest: the first drawer holds one packet, the large one on the left three on top of the torn margin, three stand on the chest
    ztop, front = H.medicine_chest(b, "master.medicine_chest", CHEST); d1, d17, d18 = front[1], front[17], front[18]
    H.packet(b, "master.herb_packet1", d1 @ T(0.0, 0.150, -H.SMALL[1] / 2 + 0.020) @ Rz(0.10), 1, "master.medicine_chest.drawer1")
    z17 = -H.LARGE[1] / 2 + 0.0205; [H.packet(b, f"master.herb_packet{n}", d17 @ T(x, y, z17 + 0.0025) @ Rz(t), n, "master.medicine_chest.drawer17") for n, x, y, t in ((2, -0.135, 0.150, 0.2), (3, 0.015, 0.175, -0.15), (4, 0.150, 0.145, 0.35))]
    b.part("master.almanac_strip", name=["torn margin of the almanac", "撕下的历页边"], can=["read", "lift"], sound="paper", on="master.medicine_chest.drawer17"); H.paper(b, d17 @ H.lying(0.055, 0.150, z17, 1.25), 0.040, 0.150, "strip", wave=0.0003); b.part()
    [H.packet(b, f"master.herb_packet{n}", CHEST @ T(x, y, ztop + z) @ Rz(t), n, on) for n, x, y, z, t, on in ((5, -0.30, 0.02, 0.0, 0.15, "master.medicine_chest"), (6, -0.165, 0.045, 0.0, -0.25, "master.medicine_chest"), (7, -0.235, 0.030, 0.0635, 0.5, "master.herb_packet5"))]
    H.jar(b, "master.jar", CHEST @ T(0.33, 0.03, ztop), "master.medicine_chest"); tinder(b, d18 @ T(0.05, 0.13, -H.LARGE[1] / 2 + 0.0205) @ Rz(0.5), "master.medicine_chest.drawer18")
    H.scroll(b, "master.scroll", T(9.180, 3.35, 2.66) @ Rz(-pi / 2)); H.cane(b, "master.cane", (8.93, 4.06, 0.0), (9.125, 4.02, 0.96))
    H.clock_pin(b, "master.clock_pin", dict(chest=(d18 @ T(-0.12, 0.10, -H.LARGE[1] / 2 + 0.0205) @ Rz(0.8), "master.medicine_chest.drawer18", "in the lower right drawer of the medicine chest"), wardrobe=(WARDROBE @ T(0.22, 0.06, 0.1635) @ Rz(-0.5), None, "on the floor of the wardrobe"), mat=(MAT @ T(0.47, 0.13, 0.013) @ Rz(0.3), None, "on the mat behind the bed")))

    # the desk under the window
    z = H.desk(b, "master.desk", DESK); book = DESK @ T(-0.06, -0.035, z) @ Rz(0.06); H.almanac(b, "master.almanac", book, "master.desk"); H.spectacles(b, "master.spectacles", book @ T(-0.070, 0.045, 0.0065) @ Rz(0.35), "master.almanac"); H.water_pipe(b, "master.water_pipe", DESK @ T(0.42, 0.05, z) @ Rz(0.5), "master.desk"); H.ink_and_brush(b, "master.ink", DESK @ T(0.205, -0.090, z), "master.desk")
    H.medicine_bowl(b, "master.medicine_bowl", DESK @ T(-0.355, -0.070, z), "master.desk"); F.candle_stick(b, "master.candlestick", DESK @ T(-0.42, 0.115, z), left=0.055); b.things["master.candlestick"]["on"] = "master.desk"; H.armchair(b, "master.chair", CHAIR); H.spittoon(b, "master.spittoon", SPITTOON)

    # talismans over the doors, one more in the opening of the bed
    for i, (M, k) in enumerate(((T(4.114, 5.78, 2.415) @ Rz(pi / 2) @ Ry(0.03), 1), (T(9.186, 5.83, 2.42) @ Rz(-pi / 2) @ Ry(-0.05), 2), (T(8.36, 6.686, 2.41) @ Ry(0.04), 1), (BED @ T(0.035, -hy - 0.024, 1.800) @ Ry(-0.03), 2))): b.part(f"master.talisman{i + 1}", name=["talisman", "符"], can=["read"], sound="paper"); H.paper(b, M, 0.090, 0.240, f"talisman{k}", curl=0.018, wave=0.0015, seed=i); b.part()
    b.build(coll)

def robe(b, M):
    """His winter robe, folded, in the place of the left pile on the wardrobe's shelf. The spectacle case has slipped out of its sleeve."""
    pile = [i for i, (g, _, _) in enumerate(b.items) if np.linalg.norm(g.v.mean(0)[:2] - M[:2, 3]) < 0.10 and 1.645 < g.v[:, 2].min() and g.v[:, 2].max() < 1.90]
    for i in reversed(pile): del b.items[i], b.whose[i]
    z = 1.650; q = F.creases(12, 6, 0.2); soft = lambda g, s: b.add(g.warp(lambda v: v + np.stack([0 * v[:, 0], 0 * v[:, 0], 0.004 * q(v[:, 0] + s, v[:, 1])], 1)), "master_robe_plain", M, T(-0.01 + 0.006 * s, 0.05, z + 0.021 + 0.040 * s), rnd=0.4)
    soft(H.rbox(0.31, 0.33, 0.042, 0.017, 2, "x"), 0); z += 0.0425; case = M @ T(0.050, -0.060, z + 0.0015) @ Rz(0.05); H.spectacle_case(b, "master.spectacle_case", case, None); b.things["master.spectacle_case"].pop("on")
    p = [(-0.135, 0.05, z + 0.012), (-0.10, -0.035, z + 0.020), (-0.070, -0.058, z + 0.0225), (-0.048, -0.059, z + 0.0225)]; b.add(H.tube(p, [0.050, 0.053, 0.056, 0.058], 14, caps=False, squash=0.36), "master_robe_plain", M, rnd=0.4); b.add(H.tube([np.array(p[-1]) + (0.001, 0.058 * np.cos(a), 0.0209 * np.sin(a)) for a in np.linspace(0, 2 * pi, 17)[:-1]], 0.0030, 5, closed=True), "linen", M)

def tinder(b, M, on):
    b.part("master.tinder", name=["tinder tube", "火折子"], can=["lift"], sound="wood", on=on); R = M @ T(0, 0, 0.0125) @ Ry(pi / 2); b.add(H.revolve([(0.0, -0.060), (0.0115, -0.060), (0.0120, -0.056), (0.0118, 0.022), (0.0125, 0.024), (0.0125, 0.030), (0.0, 0.030)], 12), "bamboo", R); b.add(H.revolve([(0.0098, 0.030), (0.0130, 0.032), (0.0132, 0.066), (0.0115, 0.070), (0.0, 0.071)], 12), "bamboo", R); b.part()

if __name__ == "__main__": build.main(sys.argv[1:], furnish, "master_room", dict(master_bed=((7.6, 2.2, 1.6), (5.6, 3.5, 0.8), 20), master_behind=((4.5, 5.2, 1.2), (4.45, 3.0, 0.2), 20)), os.path.dirname(os.path.abspath(__file__)))
