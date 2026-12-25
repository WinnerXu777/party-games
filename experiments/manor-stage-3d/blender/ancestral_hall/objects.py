"""What can be touched in the hall. One table says what each thing is called, what can be done with it and which Blender objects it is made of;
from it come the node names (hall.<thing>.<part>), the states used by build.py --state, and objects.json for the game (docs/manor-horror/objects.md).
Hinges, slides, sizes and free space are measured on the finished model, so list and model cannot disagree."""
import json
import math
import bpy
import numpy as np
from mathutils import Euler, Vector
from mathutils.bvhtree import BVHTree
from .hall import BRICK_N, CAVITIES, STRIP, TIERS, XF, XG, tile_at

PI = math.pi
KIND = dict(shut="leaf", open="leaf", whole="whole", broken="whole", out="flame", lit="flame")       # any other value is a pose
kind = lambda value: KIND.get(value, "pose")
N, S, W, E, UP, DOWN = (0, 1, 0), (0, -1, 0), (-1, 0, 0), (1, 0, 0), (0, 0, 1), (0, 0, -1)
THINGS = {}


def thing(id_, names, can, sound, parts, **more):
    """names: 'English|中文'. can: actions in one string. parts: {part: Blender object}. more: reach, holds, spots, marks, light, start, on, blocks, front ..."""
    assert id_ not in THINGS, id_; THINGS[id_] = dict(name=names.split("|"), can=can.split(), sound=sound, parts=parts if isinstance(parts, dict) else {"": parts}, **more)

def table():
    """Every touchable thing. holds: middle of a free space inside or behind (its size is measured), with the part it moves with; spots: where a carried thing can stand."""
    THINGS.clear(); side = {"left": ("W", "west", "左", -1), "right": ("E", "east", "右", 1)}
    # ---- the building
    for k in range(3, 5): thing(f"door{k}", f"front door|正门", "open break mark strike", "wood", {"leaf": f"door_centre_{k}", "paper": f"door_centre_{k}_paper", "torn": f"door_centre_{k}_paper_torn"}, loud=True, blocks=dict(shut=True, open=False), front=N, reach=1.6)
    for tag, n in (("centre", 6), ("left", 4), ("right", 4)):
        for k in range(1, n + 1):
            if (tag, k) not in (("centre", 3), ("centre", 4)): thing(f"door{dict(centre='', left='W', right='E')[tag]}{k}", "lattice door|槅扇", "open break mark strike", "wood", {"leaf": f"door_{tag}_{k}", "paper": f"door_{tag}_{k}_paper", "torn": f"door_{tag}_{k}_paper_torn"}, blocks=dict(shut=True, open=False), front=N, reach=1.6)
    for k in range(1, 5): thing(f"passageDoor{k}", "passage door|后廊门", "open break mark strike", "wood", {"leaf": f"passage_door_{k}", "paper": f"passage_door_{k}_paper", "torn": f"passage_door_{k}_paper_torn"}, blocks=dict(shut=True, open=False), front=S, reach=1.6)
    thing("sideDoor", "side door|侧门", "open mark strike", "wood", {"leaf": "side_door"}, loud=True, blocks=dict(shut=True, open=False), front=E, reach=1.7)
    thing("doorBar", "door bar|门闩", "move lift strike", "wood", "door_bar", loud=True, values={"0": "leans in the corner", "1": "lies across the front doors"}, needs={"1": {"hall.door3": "shut", "hall.door4": "shut"}}, reach=1.5)
    for tag in "ABCDEF": x, y = tile_at(tag); thing(f"tile{tag}", "loose floor tile|松动的方砖", "open search mark", "stone", f"loose_tile_{tag}", holds=[((x, y, -0.13), "")], marks=[((x, y, 0.0), UP, (0.40, 0.38))], reach=1.4, under="hall.cushion2" if tag == "C" else None)
    x, z = BRICK_N[0], BRICK_N[1]; ny, dw, de, by = (((STRIP(CAVITIES[k][1]) + STRIP(CAVITIES[k][1] + 1)) / 2) for k in ("niche", "dado_W", "dado_E", "brick_E")); nz = 1.96
    thing("brickN", "loose brick|松动的墙砖", "open search", "stone", "loose_brick_N", holds=[((x - 0.014, 9.93, z - 0.05), None)], reach=1.5, front=S); thing("brickE", "loose brick|松动的墙砖", "open search", "stone", "loose_brick_E", holds=[((5.75, by, 1.52), None)], reach=1.6, front=W)
    thing("panelW", "loose wall panel|活动护墙板", "open search mark strike", "wood", "panel_dado_W", holds=[((-5.70, dw, 0.55), "")], reach=1.5, front=E); thing("panelE", "loose wall panel|活动护墙板", "open search mark strike", "wood", "panel_dado_E", holds=[((5.70, de, 0.55), "")], reach=1.5, front=W)
    thing("wallW", "west wall|西墙", "mark strike", "stone", {}, marks=[((-5.60, y, 1.75), E, (1.0, 1.0)) for y in (2.60, 4.05)]); thing("wallE", "east wall|东墙", "mark strike", "stone", {}, marks=[((5.60, y, 1.75), W, (1.0, 1.0)) for y in (2.60, 7.0)])
    thing("wallN", "back wall of the passage|后廊北墙", "mark strike", "stone", {}, marks=[((-3.55, 9.77, 1.55), S, (1.5, 1.5)), ((0.95, 9.77, 1.60), S, (1.0, 1.5)), ((3.55, 9.77, 1.55), S, (1.5, 1.5))])
    thing("floor", "floor|地面", "mark", "stone", {}, marks=[((0.0, 2.35, 0.0), UP, (1.4, 0.8)), ((-3.60, 5.60, 0.0), UP, (1.2, 0.8)), ((2.55, 3.10, 0.0), UP, (1.0, 0.6)), ((4.3, 7.0, 0.0), UP, (1.2, 0.8)), ((2.6, 8.75, 0.0), UP, (1.2, 0.7))])
    # ---- shrine
    thing("shrineDrawer", "shrine drawer|神龛抽屉", "open search strike", "wood", "shrine_drawer", holds=[((0, 6.68, 0.33), "")], front=S, reach=1.6)
    for s, tag, c in ((-1, "W", "西"), (1, "E", "东")): thing(f"shrineCupboard{tag}", f"shrine cupboard|神龛{c}柜", "open search mark strike", "wood", f"shrine_flap_{tag}", holds=[((s * 1.29, 6.70, 0.32), None)], front=S, reach=1.6)
    thing("screenFlap", "flap in the board screen|板壁暗门", "open search mark strike", "wood", "screen_flap", holds=[((1.16, 7.60, 1.50), None), ((1.16, 7.60, 1.80), None)], front=N, reach=1.6)
    thing("screen", "board screen|板壁", "mark strike", "wood", {}, marks=[((-0.62, 7.823, 0.75), N, (1.0, 0.9)), ((-1.10, 7.823, 1.95), N, (0.9, 1.1))], front=N, loud=True, peephole=(0.29, 7.80, 2.19))
    for k in range(1, 8): thing(f"name{k}", "tablet with a hidden name|神主牌（内函）", "open lift read mark break", "wood", {"body": f"name_tablet_{k}", "front": f"name_tablet_{k}_front", "pieces": f"name_tablet_{k}_pieces"}, front=S, reach=1.9, writing="slip behind the front", needs={v: {"hall.redCloth": "open"} for v in ("open", "broken")} if k == 2 else None)
    for ob in sorted(o.name for o in bpy.data.collections["Tablets"].objects if o.name.startswith("tablet_") and o.name[7].isdigit()): t, i = ob[7:].split("_"); thing(f"tablet{t}_{i}", "ancestor tablet|神主牌", "lift read mark", "wood", ob, front=S, reach=2.2)
    thing("founder", "founder's tablet|始祖牌位", "read mark lift", "wood", "tablet_founder", front=S, reach=2.4)
    thing("redCloth", "red cloth over a tablet|盖牌位的红布", "open", "cloth", {"over": "tablet_red_cloth", "off": "tablet_red_cloth_off"}, reach=1.9, covers="hall.name2")
    # ---- altar table
    thing("altarTable", "altar table|供案", "mark strike", "wood", "altar_table", write_on=UP, spots={"west": (-1.36, 5.84, 1.02), "east": (1.36, 5.84, 1.02)}, front=S, reach=1.6, holds=[((0, 6.04, 0.35), None, (2.2, 0.60, 0.68))], person=True)
    for s, tag, c in ((-1, "W", "左"), (1, "E", "右")): thing(f"altarCloth{tag}", f"altar cloth|桌围（{c}）", "open search mark", "cloth", {"hung": f"altar_cloth_{tag}", "tied": f"altar_cloth_{tag}_open"}, front=S, reach=1.5, marks=[((s * 0.58, 5.68, 0.42), S, (0.95, 0.6))])
    ash = lambda k: (0.034 * (k - 2), 5.80, 1.315)
    thing("censer", "bronze censer|铜香炉", "lift search strike", "metal", {"body": "bronze_censer", "stubs": "incense_stubs"}, loud=True, spots={f"ash{k}": ash(k) for k in (1, 2, 3)}, reach=1.5, note="something small can be buried in the ash")
    for k in (1, 2, 3): thing(f"incense{k}", "incense stick|香", "light lift break", "wood", {"stick": f"incense_stick_{k}", "pieces": f"incense_stick_{k}_pieces", "ember": f"incense_stick_{k}_ember"}, reach=1.5, home=f"censer.ash{k}")
    for tag, (d, e, c, s) in side.items():
        thing(f"candlestick{d}", f"candlestick|锡烛台（{c}）", "lift strike", "metal", f"candlestick_{tag}", reach=1.5, spots={"top": (0.66 * s, 5.80, 1.342)}); thing(f"candle{d}", f"white candle|白烛（{c}）", "light lift break", "paper", {"wax": f"candle_{tag}", "pieces": f"candle_{tag}_pieces", "flame": f"candle_flame_{tag}"}, light=f"candle_flame_{tag}_light", reach=1.5, home=f"candlestick{d}.top")
        thing(f"vase{d}", f"vase with dead branches|花瓶（{c}）", "break lift search", "china", {"whole": f"vase_{tag}", "pieces": f"vase_{tag}_pieces", "branches": f"vase_{tag}_branches"}, loud=True, reach=1.6, holds=[((1.10 * s, 5.86, 1.02 + 0.14), None)])
    for k in range(1, 5): thing(f"oilLamp{k}", "oil lamp|油灯", "light lift", "metal", {"lamp": f"oil_lamp_{k}", "flame": f"oil_flame_{k}"}, light=f"oil_flame_{k}_light", reach=1.5)
    thing("bell", "bronze bowl bell|铜磬", "strike lift search", "metal", {"bell": "bell"}, loud=True, reach=1.5); thing("bellCushion", "bell cushion|磬垫", "lift", "cloth", "bell_cushion", reach=1.5); thing("bellStriker", "bell striker|磬槌", "lift", "wood", "bell_striker", reach=1.5)
    thing("woodenFish", "wooden fish|木鱼", "strike lift", "wood", "wooden_fish", loud=True, reach=1.5); thing("fishCushion", "wooden fish cushion|木鱼垫", "lift", "cloth", "fish_cushion", reach=1.5); thing("fishMallet", "wooden fish mallet|木鱼槌", "lift", "wood", "fish_mallet", reach=1.5)
    # ---- offering table
    thing("offeringTable", "offering table|供桌", "mark strike", "wood", "offering_table", write_on=UP, spots={"back": (-0.46, 5.37, 0.82), "middle": (0.21, 4.92, 0.82)}, reach=1.5, front=S)
    for tag, en, zh, fruit, n in (("Buns", "dish of buns", "馒头碟", ("bun", "steamed bun", "馒头"), 10), ("Oranges", "dish of oranges", "橘子碟", ("orange", "orange", "橘子"), 9)):
        thing(f"dish{tag}", f"{en}|{zh}", "lift", "china", f"dish_{tag.lower()}", reach=1.4)
        for k in range(1, n + 1): thing(f"{fruit[0]}{k}", f"{fruit[1]}|{fruit[2]}", "lift", "paper", f"{fruit[0]}_{k}", reach=1.4)
    thing("riceBowl", "bowl of rice for the dead|倒头饭", "break lift search", "china", {"whole": "rice_bowl", "pieces": "rice_bowl_pieces", "chopstick1": "chopstick_1", "chopstick2": "chopstick_2"}, loud=True, reach=1.4)
    for k in (1, 2, 3): thing(f"cup{k}", "wine cup|酒盅", "break lift", "china", {"whole": f"wine_cup_{k}", "pieces": f"wine_cup_{k}_pieces"}, reach=1.4)
    for k in (1, 2): thing(f"moonBlock{k}", "moon block|筊杯", "move lift strike", "wood", f"moon_block_{k}", values={"0": "flat side down", "1": "round side down"}, reach=1.4)
    thing("fortuneCup", "cup of fortune sticks|签筒", "lift strike", "wood", {"cup": "fortune_cup", "sticks": "fortune_sticks"}, loud=True, reach=1.4); thing("fortuneStick", "drawn fortune stick|灵签", "lift read", "wood", "fortune_stick_drawn", reach=1.4)
    thing("spiritMoney", "bundle of spirit money|一刀纸钱", "lift search", "paper", "spirit_money_stack", reach=1.4); [thing(f"note{k}", "sheet of spirit money|纸钱", "lift mark", "paper", f"table_note_{k}", reach=1.4) for k in (1, 2, 3)]
    # ---- on the floor
    for k in (1, 2, 3): thing(f"cushion{k}", "kneeling cushion|蒲团", "move search", "cloth", f"cushion_{k}", reach=1.4, covers="hall.tileC" if k == 2 else None)
    thing("brazier", "iron brazier|火盆", "light search strike", "metal", {"pan": "brazier", "embers": "brazier_embers"}, light="brazier_glow", loud=True, reach=1.4, spots={"fire": (-1.98, 5.02, 0.235)}); thing("fireTongs", "fire tongs|火钳", "lift strike", "metal", "fire_tongs", reach=1.4)
    for k in range(1, 14): thing(f"paperHeap{k}", "heap of paper money|一堆纸钱", "move search", "paper", {"lying": f"paper_heap_{k}", "swept": f"paper_heap_{k}_swept"}, reach=1.4)
    thing("coffin", "empty coffin|寿材", "open search mark strike", "wood", {"body": "coffin", "lid": "coffin_lid"}, loud=True, reach=1.9, holds=[((3.85, 4.75, 0.80), None)], person=True, lying=("hall.coffinPillow",), marks=[((3.85, 4.60, 1.078), DOWN, (0.55, 1.5))], marks_on="hall.coffin.lid", front=W); thing("coffinPillow", "coffin pillow|寿枕", "lift search", "cloth", "coffin_pillow", reach=1.7)
    thing("registerTable", "register table|族谱桌", "mark strike", "wood", "register_table", write_on=UP, reach=1.4, front=E)
    for tag, y in (("S", 3.75), ("N", 4.15)): thing(f"registerDrawer{tag}", "table drawer|抽屉", "open search", "wood", f"register_drawer_{tag}", holds=[((-3.02, y, 0.70), "")], reach=1.4, front=E)
    thing("register", "family register|族谱", "open read lift mark", "paper", {"open": "family_register", "shut": "family_register_shut"}, reach=1.4, writing="open pages"); thing("inkStone", "ink stone|砚台", "lift", "stone", "ink_stone", reach=1.4); thing("inkBrush", "writing brush|毛笔", "lift", "wood", "ink_brush", reach=1.4)
    thing("candleStub", "candle stub|残烛", "light lift", "paper", {"wax": "candle_stub", "flame": "stub_flame"}, light="stub_flame_light", reach=1.4)
    thing("chair", "armchair|太师椅", "move strike", "wood", "chair", values={"0": "fallen over", "1": "stands at the table"}, loud=True, reach=1.4)
    # ---- passage
    thing("stool", "stool|方凳", "move strike", "wood", "passage_stool", values={"0": "stands under the peephole", "1": "knocked over"}, loud=True, reach=1.4, spots={"top": (0.33, 8.06, 0.58)}); thing("passageShelf", "small wall shelf|壁架", "mark", "wood", "passage_shelf", write_on=UP, reach=1.5, front=S)
    thing("passageLamp", "passage lamp|后廊油灯", "light lift", "metal", {"lamp": "passage_lamp", "flame": "passage_flame"}, light="passage_flame_light", reach=1.5)
    for tag, (d, e, c, s) in side.items(): thing(f"curtain{d}", f"passage curtain|白幔（{c}）", "open search mark", "cloth", {"hung": f"passage_curtain_{tag}", "tied": f"passage_curtain_{tag}_open"}, reach=1.6, front=S, blocks=dict(shut=False, open=False), sight=dict(shut=False, open=True))
    # ---- paper children
    for tag, D, en, c, s in (("boy", "Boy", "paper boy", "童男", 1), ("girl", "Girl", "paper girl", "童女", 1)):
        thing(f"paper{D}", f"{en}|纸扎{c}", "move search mark", "paper", {"body": f"paper_{tag}", "head": f"paper_{tag}_head"}, values={"0": "looks ahead", "1": "looks to the side", "2": "has turned right round", "3": "the head lies on the floor"}, reach=1.4); thing(f"paper{D}Banner", f"spirit banner|引魂幡", "lift read", "paper", f"paper_{tag}_banner", on=f"hall.paper{D}.body", reach=1.4)
    thing("paperBoyHat", "paper cap|纸瓜皮帽", "lift search", "paper", "paper_boy_hat", on="hall.paperBoy.head", reach=1.4)
    # ---- hung things
    thing("motto", "great board 慎终追远|匾额 慎终追远", "move mark", "wood", "motto_board", values={"0": "straight", "1": "one hook has pulled out"}, loud=True, reach=2.6, front=S)
    for tag, D, s in (("l", "W", -1), ("r", "E", 1)): thing(f"couplet{D}", "couplet board|楹联", "move read mark", "wood", f"couplet_{tag}", values={"0": "straight", "1": "pushed aside"}, reach=1.8, front=S)
    for tag, x, y, f, extra in (("a", -5.43, 7.06, E, {}), ("b", -5.43, 5.56, E, {}), ("c", 5.43, 4.05, W, {})): thing(f"portrait{tag.upper()}", "ancestor portrait|祖宗影像", "open search read mark break", "paper", {"hung": f"portrait_{tag}", "slashed": f"portrait_{tag}_slashed", "rolled": f"portrait_{tag}_rolled"}, reach=1.7, front=f, marks=[((-5.60 if x < 0 else 5.60, y, 1.95), f, (0.9, 0.7))] if tag != "a" else [], holds=[((-5.70, ny, nz), None)] if tag == "a" else [], values={"shut": "hangs", "open": "rolled up"})
    for tag, (d, e, c, s) in side.items(): thing(f"lantern{d}", f"mourning lantern|白灯笼（{c}）", "light", "paper", {"frame": f"lantern_{tag}", "paper": f"lantern_{tag}_paper"}, light=f"lantern_{tag}_light", start=dict(flame="lit" if s < 0 else "out"), reach=2.2)
    for k in range(1, 5): thing(f"coil{k}", "incense coil|盘香", "light", "wood", f"incense_coil_{k}", reach=3.0, start=dict(flame="lit"))
    thing("sash", "white silk over the beam|白绫", "move lift", "cloth", {"hung": "white_silk_sash", "fallen": "white_silk_sash_fallen"}, values={"0": "over the beam", "1": "on the floor"}, reach=1.8)
    for ob in sorted(o.name for o in bpy.data.objects if o.name.startswith("cobweb_")): thing(f"web{ob[7:]}", "cobweb|蛛网", "break", "cloth", ob, reach=1.6)
    return THINGS


# ------------------------------------------------------------------ names and states
FIRST = dict(leaf="shut", whole="whole", flame="lit", pose="0")

def install():
    """Last build step: rename the Blender objects after the table, note on each what it belongs to, and put everything in its first state."""
    for id_, t in table().items():
        for part, name in list(t["parts"].items()): o = bpy.data.objects[name]; o["thing"], o["was"] = id_, name; o.name = "hall." + id_ + ("." + part if part else ""); t["parts"][part] = o.name
        if t.get("light"): o = bpy.data.objects[t["light"]]; f = t["parts"].get("flame"); o["thing"], o["shown"] = id_, bpy.data.objects[f].get("shown", "lit") if f else "lit"
    first = {id_: started(id_) for id_ in THINGS}; bpy.context.scene["things"] = json.dumps(first)
    for id_, st in first.items(): show(id_, *st.values())

def nodes(id_): return [o for o in bpy.data.objects if o.get("thing") == id_]

def values(o):
    """The states an object knows: fixed positions, and the states in which it is there."""
    return {k[5:] for k in o.keys() if k.startswith("pose_")} | set(o.get("shown", "").split())

def started(id_):
    """How a thing is when the night begins: as it was modelled, unless the table says otherwise."""
    out = {}
    for o in nodes(id_):
        for v in values(o):
            q = o.get("pose_" + v); here = q and max(abs(a - b) for a, b in zip(q, (*o.location, *o.rotation_euler))) < 1e-4
            if here or kind(v) not in out: out[kind(v)] = v if here else FIRST[kind(v)]
    return out | THINGS[id_].get("start", {})

def show(id_, *new):
    """Put a thing in the given states, e.g. show('portraitA', 'open')."""
    sc = bpy.context.scene; now = json.loads(sc["things"]); now[id_] = now.get(id_, {}) | {kind(v): v for v in new}; sc["things"] = json.dumps(now); st = set(now[id_].values())
    for o in nodes(id_):
        for v in new:
            q = o.get("pose_" + v)
            if q: o.location, o.rotation_euler = list(q)[:3], list(q)[3:]
        if o.get("shown"): o.hide_render = not set(o["shown"].split()) <= st


# ------------------------------------------------------------------ measuring
class Solid:
    """World-space triangles of a mesh object as it stands now, with a search tree."""
    def __init__(self, o):
        m = o.data; m.calc_loop_triangles(); v = np.empty(len(m.vertices) * 3, np.float32); m.vertices.foreach_get("co", v); f = np.empty(len(m.loop_triangles) * 3, np.int32); m.loop_triangles.foreach_get("vertices", f)
        M = np.array(o.matrix_world); self.name, self.v, self.f = o.name, v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3], f.reshape(-1, 3); self.lo, self.hi = self.v.min(0), self.v.max(0); self._t = None
    @property
    def tree(self):
        if self._t is None: self._t = BVHTree.FromPolygons(self.v.tolist(), self.f.tolist(), all_triangles=True)
        return self._t
    def near(self, lo, hi): return bool((self.lo <= hi).all() and (self.hi >= lo).all())

class Room:
    """All solid things as they stand now. Scattered leaves and coins, webs, haze and light bodies do not count."""
    def __init__(self): bpy.context.view_layer.update(); self.all = {o.name: Solid(o) for o in bpy.context.view_layer.objects if o.type == "MESH" and not o.hide_render and len(o.data.polygons) and not any(k in o.name for k in ("web", "haze", "flame", "ember", "bamboo", "paper_money", "paper_coins", "dry_leaves"))}
    def ray(self, p, d, far, skip=()):
        """Distance to the first surface from p along d, at most far."""
        p, d = np.asarray(p, float), np.asarray(d, float); q = p + d * far; lo, hi = np.minimum(p, q) - 1e-3, np.maximum(p, q) + 1e-3; best = far
        for s in self.all.values():
            if s.name not in skip and s.near(lo, hi):
                h = s.tree.ray_cast(Vector(p), Vector(d), best)
                if h[0] is not None: best = min(best, h[3])
        return best
    def free_box(self, c, far=1.3, skip=(), most=None):
        """Largest upright box round c that touches nothing: (middle, size)."""
        c = np.asarray(c, float); lo, hi = c - 0.012, c + 0.012
        for turn in range(3):
            for ax in (0, 2, 1) if turn == 0 else (1, 0, 2):
                o = [k for k in range(3) if k != ax]; u, v = (np.linspace(lo[k] + 0.004, hi[k] - 0.004, 5) for k in o)
                for sg in (-1, 1):
                    e = far
                    for a in u:
                        for b in v: p = c.copy(); p[o[0]], p[o[1]] = a, b; d = np.zeros(3); d[ax] = sg; e = min(e, self.ray(p, d, e, skip))
                    if sg < 0: lo[ax] = c[ax] - e + 0.006
                    else: hi[ax] = c[ax] + e - 0.006
                    if most: lo[ax], hi[ax] = max(lo[ax], c[ax] - most[ax] / 2), min(hi[ax], c[ax] + most[ax] / 2)
        return (lo + hi) / 2, hi - lo

def fit_face(own, lo, hi, normal, least=0.03):
    """The largest flat piece on the side of a thing that looks along `normal`: (middle, normal, (width, height)) or None."""
    n = np.array(normal, float); n /= np.linalg.norm(n); u = np.cross((0, 0, 1.0) if abs(n[2]) < 0.5 else (0, 1.0, 0), n); u /= np.linalg.norm(u); w = np.cross(n, u); c = (lo + hi) / 2; half = lambda d: float(np.abs(d) @ (hi - lo)) / 2; W, H, D = half(u), half(w), half(n) + 0.05; k = 25; g = np.linspace(-1 + 1 / k, 1 - 1 / k, k); Z = np.full((k, k), np.nan)
    for i, a in enumerate(g):
        for j, b in enumerate(g):
            p = c + u * a * W + w * b * H + n * D; h = [q[3] for s in own for q in [s.tree.ray_cast(Vector(p), Vector(-n), 2 * D)] if q[0] is not None]
            if h: Z[i, j] = min(h)
    if np.isnan(Z).all(): return None
    v = Z[~np.isnan(Z)]; best = (0, None)
    for z0 in np.unique(np.round(v, 2)):
        m = np.abs(Z - z0) < max(0.006, 0.05 * min(W, H)); high = np.zeros(k, int)
        for i in range(k):
            high = np.where(m[i], high + 1, 0)
            for j in range(k):
                t = high[j]; q = j
                while t > 0 and q >= 0:
                    t = min(t, high[q]); area = t * (j - q + 1)
                    if area > best[0]: best = (area, (i - t + 1, i, q, j, z0))
                    q -= 1
    if best[1] is None: return None
    i0, i1, j0, j1, z0 = best[1]; a, b, sa, sb = (g[i0] + g[i1]) / 2, (g[j0] + g[j1]) / 2, (i1 - i0 + 1) / k * 2 * W, (j1 - j0 + 1) / k * 2 * H; z = float(np.nanmedian(Z[i0:i1 + 1, j0:j1 + 1]))
    return (c + u * a * W + w * b * H + n * (D - z), n, (sa * 0.96, sb * 0.96)) if min(sa, sb) >= least else None

r3 = lambda v: [round(float(x), 3) + 0.0 for x in v]
heading = lambda d: round(math.atan2(d[0], d[1]) % (2 * PI), 3)

def motion(o, k):
    """How a node goes between the states of one kind, in hall axes when it has no parent, otherwise in its parent's."""
    P = {v: o["pose_" + v] for v in sorted(values(o)) if kind(v) == k and o.get("pose_" + v)}
    if len(P) < 2: return None
    a, b = (("shut", "open") if k == "leaf" else ("whole", "broken") if k == "whole" else tuple(P)[:2]); A, B = (np.array(P[q]) for q in (a, b)); Q = (Euler(B[3:]).to_quaternion() @ Euler(A[3:]).to_quaternion().inverted())
    if len(P) == 2 and np.abs(A[:3] - B[:3]).max() < 1e-4: ax, turn = Q.to_axis_angle(); return dict(state=k, hinge=r3(A[:3]), axis=r3(ax), turn=round(turn, 3))
    if len(P) == 2 and Q.angle < 1e-3: return dict(state=k, slide=r3(B[:3] - A[:3]))
    return dict(state=k, poses={v: dict(at=r3(q[:3]), quat=[round(x, 4) for x in (lambda e: (e.x, e.y, e.z, e.w))(Euler(q[3:]).to_quaternion())]) for v, q in P.items()})

MS = dict(coffin=1900, door3=1500, door4=1500, sideDoor=1500, doorBar=1200, motto=900, redCloth=900, sash=1400)

def export(path, place=None):
    """Write objects.json. The room is measured in the state in which the night begins, with each hiding place opened."""
    first = json.loads(bpy.context.scene["things"]); room = Room(); out = []
    for id_, t in THINGS.items():
        ns = {o.name: o for o in nodes(id_)}; seen = [room.all.get(n) or Solid(o) for n, o in ns.items() if o.type == "MESH" and not o.hide_render]; marks = list(t.get("marks", [])); lo, hi = (np.min([s.lo for s in seen], 0), np.max([s.hi for s in seen], 0)) if seen else (None, None); mid = (lo + hi) / 2 if seen else np.array(marks[0][0], float); size = hi - lo if seen else np.zeros(3); front = t.get("front")
        if id_.startswith("paper") and id_[5:] in ("Boy", "Girl"): a = ns["hall." + id_ + ".body"].rotation_euler.z; front = (math.sin(a), -math.cos(a), 0)
        if id_.startswith(("tablet", "name")): a = next(o for o in ns.values() if not o.hide_render).rotation_euler.z; front = (math.sin(a), -math.cos(a), 0)
        if id_.startswith(("door", "passageDoor")) and id_ != "doorBar": a = next(o for o in ns.values() if o.name.endswith(".leaf")).rotation_euler.z; front = (-math.sin(a), math.cos(a), 0)
        if "mark" in t["can"] and not marks: f = fit_face(seen, lo, hi, t.get("write_on") or front or UP); marks = [f or (np.array((*mid[:2], hi[2])), UP, size[:2] * 0.8)]
        e = dict(id="hall." + id_, name=t["name"], at=r3(mid), reach=t.get("reach", 1.8)); front and e.update(faces=heading(front)); e.update(size=r3(size), can=t["can"], start=first[id_]) if seen else e.update(can=t["can"]); e["parts"] = []
        for part, n in t["parts"].items():
            o = ns[n]; p = dict(node=n); o.parent and p.update(on=o.parent.name); o.get("shown") and p.update(shown=o["shown"].split())
            moves = [m for m in (motion(o, k) for k in ("leaf", "whole", "pose")) if m]; [p.update(m, ms=MS.get(id_, 800)) for m in moves]; e["parts"].append(p)
        for src, dst in (("values", "values"), ("needs", "needs"), ("covers", "covers"), ("under", "under"), ("blocks", "blocks"), ("sight", "lets_see_through"), ("home", "home"), ("on", "on"), ("writing", "writing"), ("peephole", "peephole"), ("note", "note"), ("person", "fits_a_person"), ("loud", "loud"), ("marks_on", "marks_on")):
            if t.get(src) is not None: e[dst] = ("hall." + t[src]) if src == "home" else t[src]
        if t.get("light"): L = bpy.data.objects[t["light"]]; e["light"] = dict(at=r3(L.matrix_world.translation), watts=round(L.data.energy, 2))
        if t.get("spots"): e["spots"] = {f"{id_}.{k}": r3(v) for k, v in t["spots"].items()}
        holds = list(t.get("holds", []))
        if holds:                                                  # measured with the thing shut
            "leaf" in first[id_] and show(id_, "shut"); inside = Room(); e["holds"] = []
            for c, moves, *most in holds:
                m, z = inside.free_box(c, skip=[*t.get("lying", ()), *(n for n in ns if "branches" in n)], most=most[0] if most else None); q = dict(at=r3(m), size=r3(z))
                if moves == "" and "drawer" in id_.lower(): q.update(moves_with="hall." + id_)
                e["holds"].append(q)
            show(id_, *first[id_].values())
        if marks: e["faces_for_marks"] = [dict(at=r3(a), normal=r3(n), size=r3(s)) for a, n, s in marks]
        e["sound"] = t["sound"]; out.append(e)
    doc = dict(room="hall", units="metres; x east, y north, z up, measured from the hall's own middle front: the front doors stand at y = 1.8 and look south", place=place, faces="compass direction the front looks, in radians clockwise from north", parts="hinge + axis + turn: from shut to open; slide: from shut to open; poses: every position; shown: the node is there only in these states", objects=out)
    s = json.dumps(doc, ensure_ascii=False, indent=1); import re
    s = re.sub(r"\[\s+([^\[\]{}]*?)\s+\]", lambda m: "[" + re.sub(r"\s*\n\s*", " ", m.group(1)) + "]", s); s = re.sub(r"\{\s+([^{}]{0,170}?)\s+\}", lambda m: "{" + re.sub(r"\s*\n\s*", " ", m.group(1)) + "}", s); open(path, "w", encoding="utf-8").write(s + "\n"); return doc
