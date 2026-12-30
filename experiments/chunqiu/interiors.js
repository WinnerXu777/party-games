// All 11 walkable building interiors, interactive hinged doors, opening discovery chests,
// interior collision walls/furniture & room bounds for Spring & Autumn Wu-Yue Town (~500 BCE).
// Every interior is lazily built & drawn ONLY when the player approaches it (30+ fps on iPhone!).
import {
  EARTH_WARM, EARTH_OCHRE, LACQUER_RED, LACQUER_BLK,
  LOG_RAW, LOG_DARK, THATCH_GOLD, THATCH_DARK, BRONZE_GREEN, BRONZE_GOLD,
  STONE_RAW, SILK_OCHRE, SILK_CRIMSON, SILK_WHITE, POTTERY_RED,
  block, beam, tube, within, contactAO
} from './chunqiu-kit.js';
import {
  cqFloorMat, cqLowTable, cqPottery, cqBronzeVessel, cqClayHearth,
  cqLoom, cqFishTrap, cqGrainBin, cqHangingBundle, cqPotterWheel,
  cqDivinationMat, cqTimberShelf, cqWeaponRack, cqCastingBench, cqWinchCapstan
} from './chunqiu-pieces.js';

// ---- ROOM DEFINITIONS (walkable floor bounds + acoustic muffling + dynamic indoor hearth lamp!) ----
export const ROOMS = [
  { id: 'gate_watch',   name: 'Land-Gate Watch-Scaffold (陆门望楼)',    box: [-5.5, -18.3, 1.5, -14.1], z: 4.58, lamp: [-2.0, -16.2, 6.2, 0xff9238, 12] },
  { id: 'water_sluice', name: 'East Water-Gate Sluice House (水门木闸楼)', box: [8.2, -17.8, 15.8, -14.6], z: 4.76, lamp: [12.0, -16.2, 6.4, 0xff9840, 10] },
  { id: 'ritual_hall',  name: 'Gusu Terrace Ritual Hall (姑苏台榭大殿)', box: [-7.4, 16.9, 3.4, 22.6],  z: 5.88, lamp: [-2.0, 21.5, 7.6, 0xffa64c, 14] },
  { id: 'stilt_1',      name: 'Fisherman’s Stilt Home (干栏渔舍)',       box: [-23.8, 7.3, -18.6, 11.1], z: 1.45, lamp: [-21.2, 9.4, 2.5, 0xff8830, 11] },
  { id: 'stilt_2',      name: 'Hemp Weaver’s Workshop (干栏织布屋)',     box: [-34.6, 7.5, -29.0, 11.5], z: 1.45, lamp: [-31.8, 9.6, 2.5, 0xff943c, 11] },
  { id: 'stilt_3',      name: 'Stamped-Pottery Workshop (干栏陶坊)',     box: [-42.3, 4.7, -38.7, 9.7],  z: 1.45, lamp: [-40.5, 7.2, 2.5, 0xff8c34, 11] },
  { id: 'stilt_4',      name: 'Millet-Wine Tavern (干栏酒肆)',           box: [-23.6, -5.4, -18.4, -1.6], z: 1.45, lamp: [-21.0, -3.5, 2.5, 0xff963a, 12] },
  { id: 'stilt_5',      name: 'Herbalist & Diviner’s Hut (干栏巫医舍)',  box: [-34.3, -5.7, -28.9, -1.9], z: 1.45, lamp: [-31.6, -3.8, 2.5, 0xff8a36, 11] },
  { id: 'stilt_6',      name: 'Communal Stilt Granary (干栏粮仓)',       box: [-42.3, -3.9, -38.7, 0.9], z: 1.45, lamp: [-40.5, -1.5, 2.5, 0xff9a44, 10] },
  { id: 'foundry_room', name: 'Master Smith’s Casting Room (铸剑秘室)',  box: [26.0, 8.2, 34.0, 12.1],   z: 0.18, lamp: [30.0, 10.2, 1.8, 0xff7222, 14] },
  { id: 'boat_shed',    name: 'Boatyard Oar & Pitch Shed (造船工棚)',    box: [25.1, -10.4, 29.3, -7.2], z: 0.16, lamp: [27.2, -8.8, 1.5, 0xff8c34, 10] }
];

// Check whether the player is currently inside any building interior (for acoustic muffling & room banner)
export function inWhichRoom(x, y, z) {
  for (const r of ROOMS) {
    const [x0, y0, x1, y1] = r.box;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1 && Math.abs(z - (r.z + 1.72)) < 2.2) return r;
  }
  return null;
}

// ---- INTERACTIVE HINGED DOORS (every single building has a real opening door!) ----
// Hinge is at one edge of the doorway; door leaf extends +w along local +X when yaw = 0.
export const DOORS = [
  { id: 'd_gate_watch',   label: 'Watch-Scaffold Gate (望楼门)',       hinge: [-5.65, -15.65, 4.58], w: 1.05, h: 1.72, closedYaw: -Math.PI / 2, openYaw: -Math.PI / 2 + 1.65, style: 'timber' },
  { id: 'd_water_sluice', label: 'Sluice Winch Hatch (水闸门)',        hinge: [15.95, -16.75, 4.76], w: 1.05, h: 1.72, closedYaw: Math.PI / 2,  openYaw: Math.PI / 2 - 1.65, style: 'timber' },
  { id: 'd_treasury',     label: 'Royal Treasury Screen (密室漆门)',   hinge: [-2.62, 20.65, 5.88],  w: 1.24, h: 2.05, closedYaw: 0,            openYaw: 1.55, style: 'lacquer' },
  { id: 'd_stilt_1',      label: 'Fisherman’s Home Door (干栏渔舍)',   hinge: [-21.78, 7.14, 1.45],  w: 1.15, h: 1.86, closedYaw: 0,            openYaw: 1.62, style: 'bamboo' },
  { id: 'd_stilt_2',      label: 'Weaver’s Workshop Door (干栏织布屋)', hinge: [-32.38, 7.39, 1.45],  w: 1.15, h: 1.86, closedYaw: 0,            openYaw: 1.62, style: 'bamboo' },
  { id: 'd_stilt_3',      label: 'Pottery Workshop Door (干栏陶坊)',   hinge: [-38.54, 6.62, 1.45],  w: 1.15, h: 1.86, closedYaw: Math.PI / 2,  openYaw: Math.PI / 2 + 1.62, style: 'bamboo' },
  { id: 'd_stilt_4',      label: 'Wine Tavern Door (干栏酒肆)',        hinge: [-20.42, -1.44, 1.45], w: 1.15, h: 1.86, closedYaw: Math.PI,      openYaw: Math.PI + 1.62, style: 'lacquer' },
  { id: 'd_stilt_5',      label: 'Herbalist’s Hut Door (干栏巫医舍)',  hinge: [-31.02, -1.74, 1.45], w: 1.15, h: 1.86, closedYaw: Math.PI,      openYaw: Math.PI + 1.62, style: 'bamboo' },
  { id: 'd_stilt_6',      label: 'Stilt Granary Door (干栏粮仓)',      hinge: [-38.54, -2.08, 1.45], w: 1.15, h: 1.86, closedYaw: Math.PI / 2,  openYaw: Math.PI / 2 + 1.62, style: 'timber' },
  { id: 'd_foundry',      label: 'Casting Room Door (铸剑秘室门)',     hinge: [29.38, 8.05, 0.18],   w: 1.24, h: 1.98, closedYaw: 0,            openYaw: 1.65, style: 'lacquer' },
  { id: 'd_boat_shed',    label: 'Boatyard Shed Door (造船工棚门)',    hinge: [26.62, -10.48, 0.16], w: 1.15, h: 1.86, closedYaw: 0,            openYaw: 1.62, style: 'timber' }
];

// ---- DISCOVERABLE INTERACTIVE CHESTS (5 hidden treasures & lore across the town!) ----
export const CHESTS = [
  {
    id: 'c_tally', label: 'Bronze War-Tally Chest (符节箱)',
    pos: [0.65, -15.35, 4.58], yaw: -Math.PI / 2, w: 0.78, d: 0.46, h: 0.44, loot: 'tally',
    discovery: 'Found a bronze Wu-Yue Tiger Tally (青铜虎符) & bamboo signal orders!'
  },
  {
    id: 'c_royal', label: 'Royal Jade & Bronze Chest (青铜漆奁)',
    pos: [-2.0, 22.05, 5.88], yaw: 0, w: 0.96, d: 0.56, h: 0.52, loot: 'jade',
    discovery: 'Opened the Royal Treasury Chest: glowing Yue Jade Bi Disc (玉璧) & ritual bronze dagger!'
  },
  {
    id: 'c_hamper', label: 'Weaver’s Bamboo Hamper (竹编衣箱)',
    pos: [-33.8, 10.6, 1.45], yaw: 0.35, w: 0.80, d: 0.48, h: 0.44, loot: 'silk',
    discovery: 'Inside the hamper: dyed Wu-Yue crimson & ochre ceremonial hemp-silk bolts!'
  },
  {
    id: 'c_oracle', label: 'Diviner’s Oracle Box (占卜漆匣)',
    pos: [-33.4, -4.9, 1.45], yaw: Math.PI - 0.3, w: 0.74, d: 0.44, h: 0.42, loot: 'oracle',
    discovery: 'Inside the lacquer box: scorched oracle tortoise plastron (占卜龟甲) & cinnabar!'
  },
  {
    id: 'c_sword', label: 'Master Smith’s Sword Chest (吴越剑匣)',
    pos: [32.7, 11.1, 0.18], yaw: -0.4, w: 1.28, d: 0.44, h: 0.40, loot: 'sword',
    discovery: 'Discovered a master-forged inlaid Wu-Yue King’s Bronze Jian Sword (吴越王青铜剑)!'
  }
];

// ---- WALKABLE INTERIOR WAYS & SOLID WALL/FURNITURE COLLIDERS ----
export const INTERIOR_WAYS = [
  // Land-Gate inner rampart stairs & upper watch deck
  [-7.8, -17.0, -5.0, -10.8],
  [-5.8, -18.3, 1.5, -14.1],
  // East Water-Gate east-bank stairs & upper sluice deck
  [15.6, -17.0, 18.6, -10.8],
  [8.2, -17.8, 16.2, -14.6],
  // High Terrace Ritual Hall & back treasury chamber
  [-7.4, 16.5, 3.4, 22.7],
  // Stilt-village boardwalk spurs, ramps & all 6 stilt-house interiors
  [-22.4, 4.2, -20.0, 7.6],   [-23.8, 7.0, -18.6, 11.1],   // stilt_1
  [-33.0, 4.2, -30.6, 7.8],   [-34.6, 7.2, -29.0, 11.5],   // stilt_2
  [-39.2, 2.2, -36.4, 8.6],   [-42.3, 4.7, -38.3, 9.7],    // stilt_3 + north spur
  [-22.2, -1.8, -19.8, 1.8],  [-23.6, -5.4, -18.4, -1.2],  // stilt_4
  [-32.8, -2.1, -30.4, 1.8],  [-34.3, -5.7, -28.9, -1.5],  // stilt_5
  [-39.2, -2.8, -36.4, 3.2],  [-42.3, -3.9, -38.3, 0.9],   // stilt_6 + south spur
  // Foundry back casting room
  [25.8, 7.2, 34.0, 12.1],
  // Boatyard tool shed
  [25.0, -11.4, 29.3, -7.2]
];

// Solid interior walls (with doorway gaps left open!) & solid large furniture so you never clip through!
export const INTERIOR_THINGS = [
  // Ritual Hall rear treasury partition wall (leaves doorway x in [-2.62, -1.38] open!)
  [-7.6, 20.45, -2.68, 20.85],
  [-1.32, 20.45, 3.6, 20.85],
  // Ritual Hall altar dais & bronze vessels
  [-4.6, 19.6, 0.6, 20.5],
  // Stilt-House #1 walls (door x in [-21.78, -20.62]) + clay hearth
  [-24.1, 7.0, -21.85, 7.30], [-20.55, 7.0, -18.3, 7.30],
  [-24.1, 7.0, -23.85, 11.4], [-18.55, 7.0, -18.3, 11.4], [-24.1, 11.15, -18.3, 11.4],
  [-21.8, 9.0, -20.6, 10.1],
  // Stilt-House #2 walls (door x in [-32.38, -31.22]) + loom
  [-34.9, 7.25, -32.45, 7.55], [-31.15, 7.25, -28.7, 7.55],
  [-34.9, 7.25, -34.65, 11.75], [-28.95, 7.25, -28.7, 11.75], [-34.9, 11.50, -28.7, 11.75],
  [-31.2, 9.6, -29.6, 11.1],
  // Stilt-House #3 walls (door y in [6.62, 7.78]) + wheel
  [-38.65, 4.4, -38.35, 6.55], [-38.65, 7.85, -38.35, 10.0],
  [-42.6, 4.4, -42.35, 10.0], [-42.6, 4.4, -38.35, 4.65], [-42.6, 9.75, -38.35, 10.0],
  // Stilt-House #4 walls (door x in [-21.58, -20.42]) + wine vats
  [-23.9, -1.60, -21.65, -1.30], [-20.35, -1.60, -18.1, -1.30],
  [-23.9, -5.7, -23.65, -1.3], [-18.35, -5.7, -18.1, -1.3], [-23.9, -5.7, -18.1, -5.45],
  // Stilt-House #5 walls (door x in [-32.18, -31.02])
  [-34.6, -1.90, -32.25, -1.60], [-30.95, -1.90, -28.6, -1.60],
  [-34.6, -6.0, -34.35, -1.6], [-28.85, -6.0, -28.6, -1.6], [-34.6, -6.0, -28.6, -5.75],
  // Stilt-House #6 walls (door y in [-2.08, -0.92])
  [-38.65, -4.2, -38.35, -2.15], [-38.65, -0.85, -38.35, 1.2],
  [-42.6, -4.2, -42.35, 1.2], [-42.6, -4.2, -38.35, -3.95], [-42.6, 0.95, -38.35, 1.2],
  // Foundry Master Casting Room walls (door x in [29.38, 30.62]) + casting bench
  [25.8, 7.9, 29.32, 8.22], [30.68, 7.9, 34.2, 8.22],
  [25.8, 7.9, 26.08, 12.3], [33.92, 7.9, 34.2, 12.3], [25.8, 12.02, 34.2, 12.3],
  [26.5, 10.6, 28.9, 11.7],
  // Boatyard Shed walls (door x in [26.62, 27.78])
  [24.9, -10.65, 26.55, -10.35], [27.85, -10.65, 29.5, -10.35],
  [24.9, -10.65, 25.15, -7.0], [29.25, -10.65, 29.5, -7.0], [24.9, -7.25, 29.5, -7.0]
];

// ---- PROXIMITY-LOADED INTERIOR BUILDERS (11 distinct lived-in ~500 BCE interiors!) ----
export const INTERIORS = [
  {
    id: 'gate_watch', center: [-2.0, -16.2, 4.58], seed: 1101,
    make() {
      // 1. Land-Gate Watch-Scaffold interior (陆门望楼)
      within([-2.0, -16.2, 4.58], {}, () => {
        cqWeaponRack(-2.5, 1.35, 0, 0.12, { kind: 'halberds' });
        cqFloorMat(-2.3, -0.85, 0, 1.55, 0.95, 0.08, { tint: THATCH_DARK });
        cqPottery(-3.1, -1.55, 0, 'weng', 0.9);
        // Stacked signal-fire timber billets & drum mallets
        for (let i = 0; i < 4; i++) {
          tube('timber', [1.4, -1.5 + i * 0.20, 0.10], [2.8, -1.5 + i * 0.20, 0.10], 0.09, { sides: 7, tint: LOG_DARK });
        }
        cqLowTable(1.8, -0.2, 0, 1.10, 0.56, -0.15, { topTint: LACQUER_BLK, legTint: LACQUER_RED });
        cqBronzeVessel(1.6, -0.2, 0.36, 'cup', 1.2);
        cqPottery(2.05, -0.2, 0.36, 'guan', 0.72);
      });
    }
  },
  {
    id: 'water_sluice', center: [12.0, -16.2, 4.76], seed: 1102,
    make() {
      // 2. East Water-Gate Sluice Winch Chamber (水门木闸楼)
      within([12.0, -16.2, 4.76], {}, () => {
        cqWinchCapstan(0, -0.2, 0);
        cqWeaponRack(-2.7, 1.05, 0, 0.2, { kind: 'halberds' });
        cqFloorMat(2.5, 0.75, 0, 1.55, 0.92, -0.12);
        cqLowTable(2.4, -0.55, 0, 0.95, 0.52, 0.10);
        cqPottery(2.3, -0.55, 0.36, 'guan', 0.8);
        cqPottery(-3.1, -0.95, 0, 'weng', 0.95);
      });
    }
  },
  {
    id: 'ritual_hall', center: [-2.0, 19.8, 5.88], seed: 1103,
    make() {
      // 3. High Terrace Royal Ritual Hall + Hidden Back Ritual Treasury (姑苏台榭大殿与密室)
      within([-2.0, 19.8, 5.88], {}, () => {
        // Front Royal Audience & Ritual Hall (y in [-2.8, +0.8])
        cqFloorMat(-3.5, -1.2, 0, 1.85, 1.15, 0, { tint: THATCH_GOLD, border: LACQUER_RED });
        cqFloorMat(3.5, -1.2, 0, 1.85, 1.15, 0, { tint: THATCH_GOLD, border: LACQUER_RED });
        cqLowTable(-3.5, -0.25, 0, 1.25, 0.62, 0, { topTint: LACQUER_RED, legTint: LACQUER_BLK });
        cqLowTable(3.5, -0.25, 0, 1.25, 0.62, 0, { topTint: LACQUER_RED, legTint: LACQUER_BLK });
        cqBronzeVessel(-3.75, -0.25, 0.36, 'gui', 1.0);
        cqBronzeVessel(-3.20, -0.25, 0.36, 'cup', 1.1);
        cqBronzeVessel(3.25, -0.25, 0.36, 'zun', 1.0);
        cqBronzeVessel(3.75, -0.25, 0.36, 'pan', 0.9);
        // Back Ritual Treasury Partition Wall (y = +0.85, real doorway at x in [-0.62, +0.62]!)
        block('lacquer', [-3.1, 0.85, 1.65], [4.95, 0.22, 3.30], { tint: LACQUER_BLK });
        block('lacquer', [3.1, 0.85, 1.65], [4.95, 0.22, 3.30], { tint: LACQUER_BLK });
        block('lacquer', [0, 0.85, 2.68], [1.35, 0.22, 1.25], { tint: LACQUER_RED });
        // Inside Hidden Back Treasury Chamber (y in [+1.0, +2.7])
        cqFloorMat(0, 1.85, 0, 2.2, 1.2, 0, { tint: SILK_OCHRE, border: LACQUER_RED });
        cqTimberShelf(-3.2, 2.45, 0, 2.2, 0, { stock: 'bronze' });
        cqTimberShelf(3.2, 2.45, 0, 2.2, 0, { stock: 'bronze' });
        cqWeaponRack(-4.5, 1.8, 0, Math.PI / 2, { kind: 'swords' });
        // Warm indoor bronze oil-lamp stand in back treasury
        tube('bronze', [1.65, 2.15, 0], [1.65, 2.15, 1.18], 0.04, { r1: 0.03, sides: 8, tint: BRONZE_GREEN });
        tube('bronze', [1.65, 2.15, 1.14], [1.65, 2.15, 1.24], 0.14, { r1: 0.18, sides: 10, tint: BRONZE_GOLD });
        tube('flame', [1.65, 2.15, 1.24], [1.65, 2.15, 1.44], 0.05, { r1: 0.015, sides: 7, tint: [1.0, 0.76, 0.28] });
      });
    }
  },
  {
    id: 'stilt_1', center: [-21.2, 9.2, 1.45], seed: 1104,
    make() {
      // 4. Stilt-House #1: Wetland Fisherman's Home (干栏渔舍)
      within([-21.2, 9.2, 1.45], {}, () => {
        cqClayHearth(0, 0.25, 0, { lit: true, pot: true });
        cqFloorMat(-1.75, 0.85, 0, 1.65, 1.05, 0.05);
        cqLowTable(-1.65, -0.45, 0, 0.95, 0.54, 0.15);
        cqPottery(-1.85, -0.45, 0.36, 'dou', 0.95);
        cqPottery(-1.45, -0.45, 0.36, 'guan', 0.72);
        cqFishTrap(1.75, 0.95, 0, 2.6);
        cqFishTrap(1.95, 0.25, 0, 2.1);
        cqTimberShelf(1.55, 1.72, 0, 1.85, 0, { stock: 'pottery' });
        cqPottery(1.95, -1.25, 0, 'weng', 0.88);
        // Loft storage beam with hanging dried fish & gourds!
        block('timber', [0, 0.8, 2.15], [5.2, 0.14, 0.14], { tint: LOG_DARK });
        cqHangingBundle(-1.2, 0.8, 2.10, 'gourd', 3);
        cqHangingBundle(1.1, 0.8, 2.10, 'fish', 4);
      });
    }
  },
  {
    id: 'stilt_2', center: [-31.8, 9.5, 1.45], seed: 1105,
    make() {
      // 5. Stilt-House #2: Hemp & Silk Weaver's Workshop (干栏织布屋)
      within([-31.8, 9.5, 1.45], {}, () => {
        cqLoom(1.35, 0.65, 0, -0.18);
        cqTimberShelf(-1.55, 1.78, 0, 2.10, 0, { stock: 'cloth' });
        cqClayHearth(-0.4, -0.45, 0, { lit: true, pot: false });
        // Dye vats (染缸)
        cqPottery(2.25, -1.15, 0, 'weng', 0.92, { tint: [0.36, 0.30, 0.26] });
        cqPottery(1.55, -1.35, 0, 'weng', 0.82, { tint: POTTERY_RED });
        cqFloorMat(-2.05, -0.2, 0, 1.50, 0.98, Math.PI / 2);
        cqHangingBundle(0.6, 1.0, 2.18, 'herbs', 3);
      });
    }
  },
  {
    id: 'stilt_3', center: [-40.5, 7.2, 1.45], seed: 1106,
    make() {
      // 6. Stilt-House #3: Wu-Yue Stamped-Pottery Workshop (干栏陶坊, faces East: angle = +PI/2)
      within([-40.5, 7.2, 1.45], { angle: Math.PI / 2 }, () => {
        cqPotterWheel(0.85, 0.45, 0);
        cqTimberShelf(-1.35, 1.62, 0, 2.15, 0, { stock: 'pottery' });
        cqTimberShelf(1.35, 1.62, 0, 1.90, 0, { stock: 'pottery' });
        cqClayHearth(-1.25, -0.35, 0, { lit: true, pot: true });
        // Raw clay lumps & finished stamped stoneware jars on floor
        cqPottery(1.95, -0.95, 0, 'weng', 0.96);
        cqPottery(1.25, -1.25, 0, 'guan', 0.90, { tint: [0.46, 0.38, 0.32] });
        cqPottery(-2.05, 0.85, 0, 'weng', 0.88);
        cqFloorMat(-1.55, 0.72, 0, 1.35, 0.90, 0.1);
      });
    }
  },
  {
    id: 'stilt_4', center: [-21.0, -3.5, 1.45], seed: 1107,
    make() {
      // 7. Stilt-House #4: Village Millet-Wine Tavern (干栏酒肆, faces North: angle = PI)
      within([-21.0, -3.5, 1.45], { angle: Math.PI }, () => {
        // Two floor-mat dining booths (NO chairs — authentic Chunqiu 席地而坐!)
        cqFloorMat(-1.55, -0.15, 0, 1.50, 0.98, 0, { border: LACQUER_RED });
        cqLowTable(-1.55, 0.35, 0, 1.05, 0.56, 0, { topTint: LACQUER_RED, legTint: LACQUER_BLK });
        cqBronzeVessel(-1.75, 0.35, 0.36, 'cup', 1.1);
        cqBronzeVessel(-1.35, 0.35, 0.36, 'cup', 1.1);
        cqPottery(-1.55, 0.35, 0.36, 'guan', 0.74);

        cqFloorMat(1.55, -0.15, 0, 1.50, 0.98, 0, { border: LACQUER_RED });
        cqLowTable(1.55, 0.35, 0, 1.05, 0.56, 0, { topTint: LACQUER_RED, legTint: LACQUER_BLK });
        cqBronzeVessel(1.35, 0.35, 0.36, 'zun', 0.85);
        cqBronzeVessel(1.75, 0.35, 0.36, 'cup', 1.1);

        // Warming hearth & row of big millet-wine vats (陶瓮) in back store-alcove
        cqClayHearth(0, 1.15, 0, { lit: true, pot: true });
        cqPottery(-2.15, 1.55, 0, 'weng', 0.98);
        cqPottery(-1.35, 1.62, 0, 'weng', 0.92);
        cqPottery(1.45, 1.62, 0, 'weng', 0.96);
        cqPottery(2.20, 1.55, 0, 'weng', 0.88);
        cqHangingBundle(0, 1.3, 2.15, 'gourd', 4);
      });
    }
  },
  {
    id: 'stilt_5', center: [-31.6, -3.8, 1.45], seed: 1108,
    make() {
      // 8. Stilt-House #5: Wetland Herbalist & Diviner's Hut (干栏巫医舍, faces North: angle = PI)
      within([-31.6, -3.8, 1.45], { angle: Math.PI }, () => {
        cqDivinationMat(-0.95, 0.45, 0, 0.14);
        cqClayHearth(1.25, -0.15, 0, { lit: true, pot: true });
        cqTimberShelf(-1.55, 1.72, 0, 1.95, 0, { stock: 'pottery' });
        cqTimberShelf(1.55, 1.72, 0, 1.80, 0, { stock: 'bronze' });
        // Hanging bundles of dried wetland herbs & roots from rafters!
        block('timber', [0, 0.5, 2.15], [5.4, 0.14, 0.14], { tint: LOG_DARK });
        cqHangingBundle(-1.4, 0.5, 2.10, 'herbs', 4);
        cqHangingBundle(1.2, 0.5, 2.10, 'herbs', 4);
        cqPottery(2.25, 0.95, 0, 'weng', 0.85);
      });
    }
  },
  {
    id: 'stilt_6', center: [-40.5, -1.5, 1.45], seed: 1109,
    make() {
      // 9. Stilt-House #6: Communal Stilt Granary (干栏粮仓, faces East: angle = +PI/2)
      within([-40.5, -1.5, 1.45], { angle: Math.PI / 2 }, () => {
        cqGrainBin(-1.65, 1.15, 0, 1.05);
        cqGrainBin(-0.55, 1.20, 0, 0.96);
        cqGrainBin(0.65, 1.20, 0, 1.02);
        cqGrainBin(1.75, 1.10, 0, 0.92);
        cqPottery(-1.85, -0.85, 0, 'weng', 0.95);
        cqPottery(-1.05, -1.05, 0, 'guan', 0.88);
        cqLowTable(1.25, -0.75, 0, 1.05, 0.55, -0.18);
        cqPottery(1.25, -0.75, 0.36, 'dou', 1.0);
        // Overhead loft rack & hanging dried river fish
        block('board', [0, 1.15, 1.88], [4.8, 1.1, 0.10], { tint: LOG_RAW });
        cqHangingBundle(-0.8, 0.0, 2.15, 'fish', 4);
        cqHangingBundle(0.9, 0.0, 2.15, 'fish', 4);
      });
    }
  },
  {
    id: 'foundry_room', center: [30.0, 10.1, 0.18], seed: 1110,
    make() {
      // 10. Master Smith's Casting & Mold Back-Room (铸剑秘室)
      within([30.0, 10.1, 0.18], {}, () => {
        cqCastingBench(-2.1, 1.05, 0, 0.05);
        cqWeaponRack(0.55, 1.72, 0, 0, { kind: 'swords' });
        cqWeaponRack(-3.45, -0.35, 0, Math.PI / 2, { kind: 'halberds' });
        // Crucible warming hearth & leather bellows bag
        cqClayHearth(2.15, -0.45, 0, { lit: true, pot: false });
        block('lacquer', [1.15, -0.45, 0.24], [0.68, 0.44, 0.32], { tint: [0.36, 0.22, 0.14], r: 0.06 });
        cqGrainBin(3.25, -1.05, 0, 0.82); // Charcoal storage basket
        cqFloorMat(-1.3, -0.85, 0, 1.45, 0.90, 0);
        cqLowTable(-1.3, -0.15, 0, 0.95, 0.50, 0, { topTint: LACQUER_BLK, legTint: LACQUER_RED });
        cqBronzeVessel(-1.3, -0.15, 0.36, 'pan', 0.85);
      });
    }
  },
  {
    id: 'boat_shed', center: [27.2, -8.8, 0.16], seed: 1111,
    make() {
      // 11. Boatyard Oar & Pitch Shed (造船工棚)
      within([27.2, -8.8, 0.16], {}, () => {
        // Leaning cedar war-canoe oars & steering paddles
        for (let i = 0; i < 4; i++) {
          beam([-1.65 + i * 0.26, 1.15, 0.02], [-1.65 + i * 0.26, 1.48, 2.05], 0.045, 0.045, { mat: 'timber', tint: LOG_RAW });
          block('board', [-1.65 + i * 0.26, 1.25, 0.32], [0.16, 0.03, 0.56], { tint: LOG_DARK });
        }
        // Low carpenter workbench with half-carved red-lacquer Wu-Yue bird-prow blank!
        cqLowTable(0.85, 0.85, 0, 1.65, 0.72, -0.10, { topTint: LOG_RAW, legTint: LOG_DARK, height: 0.52 });
        tube('lacquer', [0.35, 0.85, 0.62], [1.35, 0.85, 0.78], 0.11, { r1: 0.05, sides: 8, tint: LACQUER_RED });
        // Pine-pitch caulking hearth & coiled hemp rope
        cqClayHearth(-1.25, -0.45, 0, { lit: true, pot: true });
        cqGrainBin(1.55, -0.65, 0, 0.72);
        cqPottery(1.75, 0.15, 0, 'weng', 0.85);
      });
    }
  }
];
