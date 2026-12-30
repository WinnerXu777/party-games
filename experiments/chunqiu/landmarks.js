// Five-zone Bronze-Age Wu-Yue layout for Spring & Autumn River Town (春秋 · 吴越水城, ~500 BCE).
// Zones (seamlessly walkable across 140 x 110 m):
//  1. South Marsh River, Timber Causeway Bridge, Bird-Prow War Canoes & Reeds
//  2. Rammed-Earth Palisade Rampart, Land-Gate Watch-Scaffold & East Water-Gate Sluice (水陆双门)
//  3. Grand Ceremonial Forecourt, Two-Wheeled Spoked War Chariot & 3-Tier High Terrace (姑苏高台)
//  4. High Terrace Ritual Hall & 12-Bell Bronze Chime-Bell Altar (青铜编钟台)
//  5. West Ganlan Wetland Stilt-House Village (干栏水村) & East Wu-Yue Bronze Sword Foundry (铸剑坊)
import {
  WATER,
  EARTH_WARM, EARTH_OCHRE, EARTH_ROAD, LACQUER_RED, LACQUER_BLK,
  LOG_RAW, LOG_DARK, THATCH_GOLD, THATCH_DARK, BRONZE_GREEN, BRONZE_GOLD,
  STONE_RAW, SILK_OCHRE, SILK_CRIMSON, SILK_WHITE, POTTERY_RED,
  block, beam, tube, skin, within, tuft, cloth,
  reseed, rnd, U, clamp, mix,
  splineTube, contactAO, quad, lotusPad, lotusBloom, bambooClump, cypress,
  palisadeWall, hornThatchRoof, archaicHipRoof, ganlanStiltHouse,
  bronzeChimeRack, squareBronzeDing, warChariot, ritualBanner,
  reedClump, wetlandWillow, fireBeacon
} from './chunqiu-kit.js';
import {
  cqTimberStairs, cqWallWithOpening, cqDoorFrame, cqWindowFrame,
  cqLaundryLine, cqBoatShedShell
} from './chunqiu-pieces.js';
import { INTERIOR_WAYS, INTERIOR_THINGS } from './interiors.js';

export { WATER };

// Smooth walkable elevation (Bridge + Terrace Stairs + Watchtower Stairs + Sluice Stairs + Stilt Boardwalk & House Ramps!)
export function deckZ(x, y, curZ = 0) {
  // South Timber Causeway Bridge (x in [-5.4, 1.4], y in [-42, -23.5])
  if (x >= -5.5 && x <= 1.5 && y >= -42.2 && y <= -23.2) {
    const t = clamp((y - -42.0) / 18.5, 0, 1);
    return Math.sin(t * Math.PI) * 0.82;
  }
  // Land-Gate Inner Rampart Staircase rising to Watch-Scaffold (x in [-7.8, -5.0], y in [-17.0, -11.0])
  if (x >= -7.8 && x <= -5.0 && y >= -17.0 && y <= -11.0) {
    return clamp((-11.2 - y) / 4.4, 0, 1) * 4.58;
  }
  // Land-Gate Watch-Scaffold Deck (above ground gate tunnel — active when already above z=2.6!)
  if (curZ > 2.6 && x >= -5.8 && x <= 1.7 && y >= -18.5 && y <= -13.9) {
    return 4.58;
  }
  // East Water-Gate Staircase rising from East Bank to Sluice House (x in [15.8, 18.6], y in [-17.0, -11.0])
  if (x >= 15.8 && x <= 18.6 && y >= -17.0 && y <= -11.0) {
    return clamp((-11.2 - y) / 4.4, 0, 1) * 4.76;
  }
  // East Water-Gate Sluice House Deck (x in [8.0, 16.2], y in [-18.0, -14.4])
  if (x >= 8.0 && x <= 16.2 && y >= -18.0 && y <= -14.4) {
    return 4.76;
  }
  // Grand High Terrace Ceremonial Ramp/Stairs (x in [-5.5, 1.5], y in [2.5, 12.8])
  if (x >= -5.5 && x <= 1.5 && y >= 2.2 && y <= 13.0) {
    return clamp((y - 2.5) / 10.0, 0, 1) * 5.60;
  }
  // High Terrace Top Platform & Royal Ritual Hall (x in [-10.5, 6.5], y in [12.5, 24.5])
  if (x >= -10.5 && x <= 6.5 && y >= 12.5 && y <= 24.5) {
    return y >= 16.6 ? 5.88 : 5.60;
  }
  // Stilt-Village 6 Houses & Entry Ramps (rising smoothly from boardwalk z=0.92 up to stilt floor z=1.45!)
  if (x <= -14.5 && x >= -43.0 && y >= -6.5 && y <= 12.5) {
    // North stilt houses (stilt_1 & stilt_2)
    if (y >= 4.4 && y <= 12.0 && ((x >= -24.1 && x <= -18.3) || (x >= -34.9 && x <= -28.7))) {
      return mix(0.92, 1.45, clamp((y - 4.4) / 1.8, 0, 1));
    }
    // South stilt houses (stilt_4 & stilt_5)
    if (y <= 1.6 && y >= -6.2 && ((x >= -23.9 && x <= -18.1) || (x >= -34.6 && x <= -28.6))) {
      return mix(0.92, 1.45, clamp((1.6 - y) / 1.9, 0, 1));
    }
    // West stilt houses (stilt_3 & stilt_6 facing East onto x = -37.2 spur!)
    if (x <= -36.6 && x >= -42.8 && ((y >= 4.4 && y <= 10.0) || (y >= -4.2 && y <= 1.2))) {
      return mix(0.92, 1.45, clamp((-36.6 - x) / 1.8, 0, 1));
    }
    // Main boardwalk & spurs
    return clamp((-14.5 - x) / 3.0, 0, 1) * 0.92;
  }
  // Foundry floor & Master Casting Room (z = 0.18)
  if (x >= 25.4 && x <= 34.6 && y >= 1.6 && y <= 12.4) return 0.18;
  // Boatyard Shed floor (z = 0.16)
  if (x >= 24.9 && x <= 29.5 && y >= -10.6 && y <= -7.0) return 0.16;
  return 0;
}

export const WAYS = [
  [-22, -48, 22, -41.5],   // South marsh riverbank
  [-5.2, -42.5, 1.2, -23], // South Timber Causeway Bridge
  [-36, -24.5, 36, -18.5], // Outside palisade rampart bank
  [-4.6, -19.5, 0.6, -12], // Land-Gate passageway
  [-15, -13.5, 38, 4.5],   // Inner ceremonial forecourt & east foundry walk
  [-5.2, 2.0, 1.2, 13.2],  // High Terrace grand central staircase
  [-9.8, 12.2, 5.8, 23.5], // High Terrace top ritual deck
  [-38.5, 1.2, -14, 4.8],  // West Ganlan Stilt-Village main boardwalk
  [-28, -4.5, -24, 12.0],  // West Stilt-Village cross-boardwalk
  [17.5, -12.5, 39, 14.0], // East Sword Foundry & Boatyard yard
  ...INTERIOR_WAYS
];

export const THINGS = [
  // Rampart wall segments
  [-56, -18.2, -4.8, -14.2],
  [0.8, -18.2, 7.6, -14.2],
  [16.4, -18.2, 56, -14.2],
  // War chariot footprint
  [-11.8, -5.5, -7.2, 0.8],
  // High Terrace chime-bell rack
  [-4.8, 14.2, 0.8, 16.0],
  // Bronze foundry furnace
  [28.6, 3.8, 31.4, 6.4],
  ...INTERIOR_THINGS
];

export const PLACES = [
  { name: 'Water & Land Gates (水陆双门)', at: [5.5, -36.5, 2.35], yaw: -0.22, pitch: 0.08, hint: 'Palisade rampart, timber watch-scaffold, fire beacon & East Water-Gate sluice with bird-prow war canoes' },
  { name: 'High Terrace & Bells (姑苏高台)', at: [-2.0, -5.8, 2.25], yaw: 0.0, pitch: 0.24, hint: '3-tier rammed-earth High Terrace crowned with the Ritual Hall, square bronze Ding cauldrons & 12-bell chime rack' },
  { name: 'Bronze Chime Altar (青铜编钟)', at: [-2.0, 10.6, 6.95], yaw: 0.0, pitch: 0.06, hint: 'Atop the High Terrace: 12 graduated bronze chime-bells (编钟), Ritual Hall & hidden back treasury chest' },
  { name: 'Ganlan Stilt Village (干栏水村)', at: [-16.2, 3.0, 2.25], yaw: -1.48, pitch: -0.04, hint: 'Six enterable wetland pile-dwellings (干栏) over marsh water — walk up any ramp & open doors to explore inside!' },
  { name: 'Bronze Sword Foundry (吴越铸剑坊)', at: [20.5, -4.5, 2.05], yaw: 0.62, pitch: 0.03, hint: 'Glowing smelting furnace, Master Smith’s Casting Back-Room with opening sword chest, and Boatyard Shed' },
  { name: 'War Chariot Court (春秋战车)', at: [-13.5, -7.8, 1.85], yaw: 0.65, pitch: 0.06, hint: 'Two-wheeled spoked Bronze-Age war chariot parked before the High Terrace ceremonial stairs' },
  { name: 'Bird’s-Eye (吴越俯瞰)', at: [-44.0, -48.0, 33.0], yaw: 0.66, pitch: -0.45, hint: 'Aerial overview of the ~500 BCE Spring & Autumn Wu-Yue wetland fortified river town' }
];

export const LAMPS = [
  { at: [-6.4, -20.5, 2.35], color: 0xff8830, power: 15, dist: 15, flicker: 0.24 },  // West land-gate beacon
  { at: [2.4, -20.5, 2.35], color: 0xff8830, power: 15, dist: 15, flicker: 0.24 },   // East land-gate beacon
  { at: [-2.0, -16.2, 10.6], color: 0xff862c, power: 18, dist: 20, flicker: 0.28 },  // Watchtower summit signal fire!
  { at: [-7.1, 2.8, 1.75], color: 0xff9238, power: 11, dist: 13, flicker: 0.18 },    // West ritual Ding embers
  { at: [3.1, 2.8, 1.75], color: 0xff9238, power: 11, dist: 13, flicker: 0.18 },     // East ritual Ding embers
  { at: [-2.0, 16.5, 7.6], color: 0xffaa4c, power: 18, dist: 18, flicker: 0.14 },    // High Terrace Ritual Hall bronze braziers
  { at: [30.0, 4.8, 1.85], color: 0xff6e20, power: 18, dist: 16, flicker: 0.30 },    // Bronze Sword Foundry smelting hearth!
  { at: [-25.5, 3.0, 2.8], color: 0xff9c42, power: 10, dist: 13, flicker: 0.16 }     // Ganlan stilt village boardwalk torch
];

// Animated Wu-Yue Bird-Prow War & Ferry Canoes (艅艎战舟)
export const BOATS = [
  { x: 12.0, y: -27.5, yaw: Math.PI / 2 - 0.08, length: 8.8, width: 1.70, warProw: true, phase: 0.4 },  // Approaching East Water-Gate!
  { x: 12.0, y: -8.5, yaw: Math.PI / 2 + 0.05, length: 8.2, width: 1.62, warProw: true, phase: 1.8 },   // Moored inside Water-Gate harbor!
  { x: -17.5, y: -32.2, yaw: 0.10, length: 7.4, width: 1.52, warProw: false, phase: 3.1 },              // Marsh fishing canoe
  { x: 26.5, y: -33.5, yaw: Math.PI - 0.08, length: 8.6, width: 1.68, warProw: true, phase: 4.5 }       // Patrol war canoe
];

export const SMOKES = [
  [-2.0, -16.2, 10.6, 1.35], // Watch-scaffold signal beacon smoke!
  [30.0, 4.8, 2.4, 1.25],    // Bronze sword foundry furnace smoke!
  [-7.1, 2.8, 1.85, 0.72],   // Ritual bronze Ding west
  [3.1, 2.8, 1.85, 0.72]     // Ritual bronze Ding east
];

// ============================================================================
// ZONE 1: South Marsh River, Timber Causeway Bridge & Reeds
// ============================================================================
export function riverAndCauseway() {
  // Silty river & marsh bed
  block('mud', [0, -33.0, -2.35], [140, 22.0, 0.4], { tint: [0.30, 0.29, 0.22] });
  // South marsh bank (y = -52 .. -41.5) + worn chariot wheel-ruts & damp mud wear!
  block('earthRoad', [0, -47.0, -0.18], [130, 11.5, 0.36], { tint: EARTH_ROAD });
  for (const rx of [-3.15, -0.85]) {
    block('mud', [rx, -46.8, 0.008], [0.42, 10.2, 0.025], { tint: [0.38, 0.34, 0.25] });
  }
  skin('mud', (u, v) => [mix(-65, 65, u), mix(-41.5, -39.5, v), mix(0.0, -1.65, v)], 20, 3, {
    uv: (u, v) => [u * 24, v * 2], tint: [0.46, 0.43, 0.32]
  });
  // North bank outside palisade (split around East Water-Gate canal inlet x = 7.6 .. 16.4!)
  block('earthRoad', [-24.0, -20.5, -0.18], [63.5, 8.2, 0.36], { tint: EARTH_ROAD }); // x = -55.7 .. 7.7
  block('earthRoad', [36.0, -20.5, -0.18], [39.5, 8.2, 0.36], { tint: EARTH_ROAD });  // x = 16.2 .. 55.7
  // Timber-log bank revetments on both sides of inlet
  for (const [x0, x1] of [[-46, -5.2], [1.4, 7.6], [16.4, 46]]) {
    for (let x = x0; x <= x1; x += 0.56) {
      tube('timber', [x, -24.4, -1.8], [x, -24.4, 0.14 + Math.sin(x * 2.1) * 0.08], 0.11, { sides: 7, tint: LOG_DARK });
    }
  }

  // ---- Raw-Log Timber Causeway Bridge (春秋木构栈桥, x = -5.0 .. 1.0, y = -42 .. -23.8)
  const bxC = -2.0, bw = 5.6, bN = 16;
  for (let bi = 1; bi <= 5; bi++) {
    const by = mix(-41.0, -24.8, bi / 6);
    const bz = deckZ(bxC, by) - 0.18;
    for (const dx of [-2.4, -0.8, 0.8, 2.4]) {
      tube('timber', [bxC + dx, by, -2.1], [bxC + dx, by, bz], 0.16, { sides: 7, tint: LOG_DARK });
    }
    block('timber', [bxC, by, bz - 0.05], [bw + 0.3, 0.28, 0.24], { tint: LOG_DARK });
  }
  skin('board', (u, v) => {
    const x = bxC + mix(-bw / 2, bw / 2, u);
    const y = mix(-42.0, -23.8, v);
    return [x, y, deckZ(bxC, y)];
  }, 6, bN, { uv: (u, v) => [u * 2.8, v * 12.0], tint: LOG_RAW, both: true });
  // Rustic raw-log bridge guard rails with angled braces
  for (const sx of [-bw / 2 + 0.14, bw / 2 - 0.14]) {
    for (let i = 0; i < 8; i++) {
      const y0 = mix(-41.8, -24.0, i / 8), y1 = mix(-41.8, -24.0, (i + 1) / 8);
      const z0 = deckZ(bxC, y0), z1 = deckZ(bxC, y1);
      tube('timber', [bxC + sx, y0, z0], [bxC + sx, y0, z0 + 1.02], 0.085, { sides: 7, tint: LOG_DARK });
      if (i === 7) tube('timber', [bxC + sx, y1, z1], [bxC + sx, y1, z1 + 1.02], 0.085, { sides: 7, tint: LOG_DARK });
      beam([bxC + sx, y0, z0 + 0.88], [bxC + sx, y1, z1 + 0.88], 0.09, 0.09, { mat: 'timber', tint: LOG_RAW });
      beam([bxC + sx, y0, z0 + 0.44], [bxC + sx, y1, z1 + 0.44], 0.07, 0.07, { mat: 'timber', tint: LOG_DARK });
    }
  }

  // Lush Wu-Yue shoreline reeds, lotus clusters & gnarled marsh willows
  const reedSpots = [
    [-9.5, -40.2], [-18.0, -39.8], [-28.0, -40.2], [5.5, -40.0], [16.5, -39.8], [26.5, -40.1],
    [-11.0, -25.2], [-22.5, -25.4], [-34.0, -25.2], [5.5, -25.2], [19.2, -25.4], [31.5, -25.2]
  ];
  reedSpots.forEach(([rx, ry], i) => reedClump(rx, ry, WATER - 0.05, { count: 15, height: 2.05, seed: 100 + i * 7 }));
  for (const [wx, wy, h, s] of [
    [-15.5, -43.5, 7.6, 21], [14.5, -43.2, 7.4, 22], [28.0, -43.8, 7.8, 23],
    [-31.0, -21.2, 7.2, 24], [32.0, -21.4, 7.5, 25]
  ]) {
    within([wx, wy, 0], {}, () => wetlandWillow(h, s));
  }
}

// ============================================================================
// ZONE 2: Palisade Rampart, Land-Gate Watch-Scaffold & East Water-Gate Sluice (水陆双门)
// ============================================================================
export function palisadeAndGates() {
  // Battered Rammed-Earth Ramparts topped with sharpened log palisades!
  palisadeWall(-56, -4.8, -16.2, 0, 4.4, 4.2, 2.5, { stakes: true, tint: EARTH_WARM });
  palisadeWall(0.8, 7.6, -16.2, 0, 4.4, 4.2, 2.5, { stakes: true, tint: EARTH_WARM });
  palisadeWall(16.4, 56, -16.2, 0, 4.4, 4.2, 2.5, { stakes: true, tint: EARTH_WARM });

  // Walkable inner-rampart timber staircase climbing up to Land-Gate Watch-Scaffold (z = 0 -> 4.58)!
  cqTimberStairs(-6.4, -11.2, 0.04, -6.4, -15.6, 4.58, 1.55, 13, { rails: true });
  block('board', [-6.1, -16.2, 4.50], [1.45, 2.0, 0.14], { tint: LOG_RAW });
  // Walkable east-bank timber staircase climbing up to East Water-Gate Sluice House (z = 0 -> 4.76)!
  cqTimberStairs(17.2, -11.2, 0.04, 17.2, -15.6, 4.76, 1.55, 13, { rails: true });
  block('board', [16.7, -16.2, 4.68], [1.65, 2.0, 0.14], { tint: LOG_RAW });

  // ---- LAND-GATE & ELEVATED TIMBER WATCH-SCAFFOLD (陆门 · 木望楼, centered at x = -2.0, y = -16.2)
  within([-2.0, -16.2, 0], {}, () => {
    const gw = 5.6, gh = 3.85;
    block('stone', [0, 0, 0.02], [gw + 0.8, 5.4, 0.08], { tint: STONE_RAW });
    // Massive raw-timber gateway posts & heavy lintels
    for (const gy of [-2.2, -0.7, 0.7, 2.2]) {
      for (const sx of [-2.75, 2.75]) {
        tube('timber', [sx, gy, 0], [sx, gy, gh + 0.4], 0.24, { sides: 8, tint: LOG_DARK });
      }
      block('timber', [0, gy, gh + 0.25], [gw + 0.6, 0.34, 0.38], { tint: LOG_DARK });
    }
    block('rammed', [0, 0, 4.20], [gw + 0.8, 3.2, 0.65], { tint: EARTH_WARM });
    // Heavy swung-open bronze-bossed timber gate doors
    for (const sx of [-1, 1]) {
      within([sx * 2.52, -1.2, 0.06], { angle: sx * 1.18 }, () => {
        block('lacquer', [-sx * 1.15, 0, 1.80], [2.30, 0.16, 3.55], { tint: LACQUER_BLK, r: 0.015 });
        for (const bz of [0.8, 1.8, 2.8]) {
          block('bronze', [-sx * 1.15, -0.09, bz], [2.10, 0.04, 0.12], { tint: BRONZE_GREEN });
        }
      });
    }

    // Elevated Open-Scaffold Pre-Qin Timber Watchtower (木望楼, z = 4.5 .. 10.6) with crossed-horn thatch roof & signal beacon!
    const tw = 7.4, td = 4.6, z0 = 4.50, th = 3.40;
    block('board', [0, 0, z0], [tw + 0.8, td + 0.8, 0.16], { tint: LOG_RAW });
    // Timber defensive parapet around watch platform (open on West side for stair gate!)
    for (const sy of [-td / 2 - 0.25, td / 2 + 0.25]) {
      block('timber', [0, sy, z0 + 0.58], [tw + 0.6, 0.14, 1.05], { tint: LOG_DARK });
    }
    block('timber', [tw / 2 + 0.25, 0, z0 + 0.58], [0.14, td + 0.4, 1.05], { tint: LOG_DARK });
    cqDoorFrame(-tw / 2 + 0.05, 0, z0 + 0.08, 1.05, 1.72, { axis: 'y', thick: 0.18 });
    // Four massive corner stilts + architrave
    for (const sx of [-tw / 2 + 0.3, tw / 2 - 0.3]) for (const sy of [-td / 2 + 0.3, td / 2 - 0.3]) {
      tube('lacquer', [sx, sy, z0], [sx, sy, z0 + th], 0.18, { sides: 8, tint: LACQUER_RED });
    }
    block('lacquer', [0, -td / 2 + 0.3, z0 + th - 0.10], [tw + 0.2, 0.22, 0.24], { tint: LACQUER_BLK });
    block('lacquer', [0, td / 2 - 0.3, z0 + th - 0.10], [tw + 0.2, 0.22, 0.24], { tint: LACQUER_BLK });
    // Large hanging war-signal bronze-bossed drum inside watchtower
    tube('lacquer', [0, -0.52, z0 + 1.85], [0, 0.52, z0 + 1.85], 0.72, { sides: 12, tint: LACQUER_RED });
    tube('cloth', [0, -0.54, z0 + 1.85], [0, -0.57, z0 + 1.85], 0.64, { sides: 12, tint: SILK_WHITE });
    // Archaic Bronze-Script gate plaque ("姑苏水邑") cleanly hung below watch deck (p0=BL, p1=BR, p2=TR, p3=TL!)
    const pw = 2.6, ph = 0.88, pz = z0 + 0.58;
    block('lacquer', [0, -td / 2 - 0.30, pz], [pw + 0.18, 0.14, ph + 0.16], { tint: LACQUER_BLK, r: 0.015 });
    quad('plaqueGate',
      [-pw / 2, -td / 2 - 0.39, pz - ph / 2], [pw / 2, -td / 2 - 0.39, pz - ph / 2],
      [pw / 2, -td / 2 - 0.39, pz + ph / 2], [-pw / 2, -td / 2 - 0.39, pz + ph / 2],
      [0, -1, 0], { tint: 1.0 });
    // Steep crossed-horn reed thatch watchtower roof + summit fire-beacon basket (烽燧)!
    hornThatchRoof(tw, td, z0 + th + 0.06, 2.25, { overX: 0.85, overY: 0.88, tint: THATCH_GOLD });
    // Elevated signal fire-basket rising right beside roof ridge!
    tube('timber', [0, 0, z0 + th], [0, 0, 10.45], 0.14, { sides: 8, tint: LOG_DARK });
    tube('bronze', [0, 0, 10.30], [0, 0, 10.75], 0.30, { r1: 0.56, sides: 10, tint: BRONZE_GREEN });
    tube('ember', [0, 0, 10.60], [0, 0, 10.80], 0.42, { r1: 0.28, sides: 10, tint: [1.0, 0.56, 0.16] });
    tube('flame', [0, 0, 10.72], [0, 0, 11.45], 0.24, { r1: 0.03, sides: 8, tint: [1.0, 0.72, 0.26] });
  });

  // Flanking tripod fire-beacons outside Land-Gate
  fireBeacon(-6.4, -20.5, 0, { height: 2.0, lit: true });
  fireBeacon(2.4, -20.5, 0, { height: 2.0, lit: true });

  // ---- EAST WATER-GATE SLUICE (水门木闸, spanning x = 7.6 .. 16.4, y = -16.2 over inner harbor canal!)
  within([12.0, -16.2, 0], {}, () => {
    const ww = 8.8;
    // Driven canal-side log piers standing directly in water
    for (const sx of [-4.2, 4.2]) {
      for (const gy of [-2.0, 0, 2.0]) {
        tube('timber', [sx, gy, -2.0], [sx, gy, 4.65], 0.22, { sides: 8, tint: LOG_DARK });
      }
    }
    // Heavy overhead timber bridge-beam spanning the Water-Gate
    block('timber', [0, -1.8, 4.45], [ww + 0.6, 0.36, 0.42], { tint: LOG_DARK });
    block('timber', [0, 1.8, 4.45], [ww + 0.6, 0.36, 0.42], { tint: LOG_DARK });
    block('board', [0, 0, 4.68], [ww + 0.4, 4.0, 0.16], { tint: LOG_RAW });
    // Raised Heavy Timber Portcullis Sluice Grid (水关木闸 — half-raised so war canoes pass underneath!)
    for (let px = -3.4; px <= 3.4; px += 0.68) {
      tube('timber', [px, -1.6, 1.65], [px, -1.6, 4.45], 0.085, { sides: 7, tint: LOG_DARK });
    }
    block('timber', [0, -1.6, 2.15], [7.8, 0.16, 0.16], { tint: LOG_RAW });
    block('timber', [0, -1.6, 3.35], [7.8, 0.16, 0.16], { tint: LOG_RAW });
    // Protective thatched gate-house hood & timber parapet around Water-Gate winch chamber!
    for (const sx of [-3.8, 0, 3.8]) for (const sy of [-1.7, 1.7]) {
      tube('timber', [sx, sy, 4.68], [sx, sy, 6.85], 0.13, { sides: 7, tint: LOG_DARK });
    }
    block('timber', [0, -1.75, 5.18], [7.6, 0.12, 0.92], { tint: LOG_DARK });
    block('timber', [0, 1.75, 5.18], [7.6, 0.12, 0.92], { tint: LOG_DARK });
    block('timber', [-3.85, 0, 5.18], [0.12, 3.6, 0.92], { tint: LOG_DARK });
    cqDoorFrame(3.95, 0, 4.76, 1.05, 1.72, { axis: 'y', thick: 0.18 });
    hornThatchRoof(8.0, 3.6, 6.88, 1.85, { overX: 0.7, overY: 0.7, tint: THATCH_DARK });
  });
}

// ============================================================================
// ZONE 3: High Terrace, Ritual Hall, 12-Bell Bronze Chime Rack & War Chariot (姑苏高台)
// ============================================================================
export function highTerraceAndCourt() {
  // Inner ceremonial compacted-earth plaza (x = -15 .. 7.8, y = -14.5 .. 34) — stops cleanly West of East Canal Inlet (x=7.8) & East of West Stilt Lagoon (x=-15)!
  block('earthRoad', [-3.6, 9.5, -0.18], [23.2, 48.5, 0.36], { tint: EARTH_ROAD });
  // Worn chariot wheel-tracks & damp earth paths leading from Land-Gate to High Terrace stairs!
  for (const rx of [-3.15, -0.85]) {
    block('mud', [rx, -5.8, 0.008], [0.42, 16.5, 0.025], { tint: [0.39, 0.35, 0.26] });
  }
  // North terrace back apron behind East Canal Inlet & Stilt Lagoon (y = 18 .. 38)
  block('earthRoad', [0, 28.0, -0.18], [96.0, 22.0, 0.36], { tint: EARTH_ROAD });

  // ---- Two-Wheeled Spoked Bronze-Age War Chariot (春秋战车) parked in Ceremonial Forecourt!
  warChariot(-9.5, -2.5, 0, { yaw: 0.36 });

  // ---- Four Monumental Square Bronze Ritual Ding Cauldrons (青铜方鼎) flanking the High Terrace approach!
  squareBronzeDing(-7.1, 2.8, 0, { scale: 1.15 });
  squareBronzeDing(3.1, 2.8, 0, { scale: 1.15 });
  squareBronzeDing(-6.8, 13.8, 5.60, { scale: 0.92 });
  squareBronzeDing(2.8, 13.8, 5.60, { scale: 0.92 });

  // ---- HERO MONUMENT: 3-Tier Stepped Rammed-Earth High Terrace (姑苏高台, centered at x = -2.0, y = 18.0)
  within([-2.0, 18.0, 0], {}, () => {
    contactAO(0, 0, 0.02, 17.5, 13.5, 0.45);
    // Helper for battered rectangular rammed-earth terrace tier
    const tier = (w, d, z0, h, batter = 0.65) => {
      const hw0 = w / 2, hd0 = d / 2, hw1 = hw0 - batter, hd1 = hd0 - batter;
      skin('rammed', (u, v) => [mix(-hw0, hw0, u) * mix(1, hw1 / hw0, v), -mix(hd0, hd1, v), z0 + v * h], 10, 3, {
        uv: (u, v) => [u * w * 0.38, v * h * 0.45], tint: EARTH_WARM, flip: false
      });
      skin('rammed', (u, v) => [mix(-hw0, hw0, u) * mix(1, hw1 / hw0, v), mix(hd0, hd1, v), z0 + v * h], 10, 3, {
        uv: (u, v) => [u * w * 0.38, v * h * 0.45], tint: EARTH_WARM, flip: true
      });
      skin('rammed', (u, v) => [-mix(hw0, hw1, v), mix(-hd0, hd0, u) * mix(1, hd1 / hd0, v), z0 + v * h], 8, 3, {
        uv: (u, v) => [u * d * 0.38, v * h * 0.45], tint: EARTH_OCHRE, flip: true
      });
      skin('rammed', (u, v) => [mix(hw0, hw1, v), mix(-hd0, hd0, u) * mix(1, hd1 / hd0, v), z0 + v * h], 8, 3, {
        uv: (u, v) => [u * d * 0.38, v * h * 0.45], tint: EARTH_OCHRE, flip: false
      });
      block('earthRoad', [0, 0, z0 + h - 0.04], [hw1 * 2, hd1 * 2, 0.08], { tint: EARTH_ROAD });
      // Stone curb coping around terrace lip
      block('stone', [0, -hd1, z0 + h + 0.03], [hw1 * 2 + 0.2, 0.30, 0.14], { tint: STONE_RAW });
    };

    tier(28.0, 20.0, 0.0, 2.0, 0.75);  // Tier 1: z = 0 .. 2.0
    tier(22.4, 15.6, 2.0, 2.0, 0.65);  // Tier 2: z = 2.0 .. 4.0
    tier(17.2, 12.0, 4.0, 1.6, 0.50);  // Tier 3: z = 4.0 .. 5.6

    // Sweeping Grand Central Ceremonial Staircase rising from y = -15.5 (world y = 2.5) to y = -5.5 (world y = 12.5, z = 5.6)!
    const nSteps = 22;
    for (let s = 0; s < nSteps; s++) {
      const f = (s + 1) / nSteps;
      const sy = mix(-15.5, -5.5, f);
      const sz = f * 5.60;
      block('stone', [0, sy, sz / 2], [6.4, 0.52, sz], { tint: STONE_RAW, r: 0.015 });
    }
    // Flanking battered rammed-earth stair cheek walls (阶陛)
    for (const sx of [-3.55, 3.55]) {
      beam([sx, -15.8, 0.45], [sx, -5.4, 6.05], 0.62, 0.85, { mat: 'rammed', tint: EARTH_WARM });
    }

    // ---- Top of High Terrace (z = 5.60): 12-Bell Bronze Chime-Bell Altar + Open Ritual Hall (台榭)
    // Monumental 12-Bell Bronze Chime-Bell Rack (青铜编钟架) front-and-center on the open terrace deck!
    bronzeChimeRack(0, -2.8, 5.60, { yaw: 0 });
    // Twin Wu-Yue Feathered Ritual Silk Standards (羽葆旌旗) flanking the terrace!
    ritualBanner(-6.6, -4.4, 5.60, { height: 7.4, yaw: 0.12, mat: 'banner' });
    ritualBanner(6.6, -4.4, 5.60, { height: 7.4, yaw: -0.12, mat: 'banner' });

    // Open-Colonnade Pre-Qin Royal Timber Ritual Hall + Enclosed Back Treasury (姑苏台榭, z = 5.60 .. 12.8)
    within([0, 1.8, 5.60], {}, () => {
      const hw = 11.4, hd = 6.2, hh = 4.20;
      block('stone', [0, 0, 0.14], [hw + 1.2, hd + 1.2, 0.28], { tint: STONE_RAW });
      // Back & rear-side rammed-earth sanctuary walls with open daylight side windows!
      block('rammed', [0, hd / 2 - 0.25, 0.28 + hh / 2], [hw - 0.4, 0.46, hh], { tint: EARTH_WARM });
      for (const sx of [-hw / 2 + 0.24, hw / 2 - 0.24]) {
        block('rammed', [sx, 1.75, 0.28 + hh / 2], [0.42, 2.5, hh], { tint: EARTH_OCHRE });
      }
      // Heavy vermilion & obsidian-black lacquered colonnade posts + archaic block-capitals (皿斗)
      const colXs = [-5.2, -2.6, 0, 2.6, 5.2];
      for (const cx of colXs) {
        for (const cy of [-hd / 2 + 0.28, hd / 2 - 0.28]) {
          tube('lacquer', [cx, cy, 0.28], [cx, cy, 0.28 + hh], 0.21, { sides: 10, tint: LACQUER_RED });
          block('lacquer', [cx, cy, 0.28 + hh - 0.12], [0.58, 0.58, 0.24], { tint: LACQUER_BLK, r: 0.015 });
          block('lacquer', [cx, cy, 0.28 + hh + 0.10], [1.12, 0.26, 0.18], { tint: LACQUER_RED, r: 0.01 });
        }
      }
      // Heavy main cross-architrave
      block('lacquer', [0, -hd / 2 + 0.28, 0.28 + hh + 0.24], [hw + 0.6, 0.30, 0.28], { tint: LACQUER_BLK });
      block('lacquer', [0, hd / 2 - 0.28, 0.28 + hh + 0.24], [hw + 0.6, 0.30, 0.28], { tint: LACQUER_BLK });

      // Archaic Bronze-Script Hall Plaque ("姑苏高台") centered cleanly below front beam!
      const pw = 2.8, ph = 0.96, pz = 0.28 + hh - 0.72;
      block('lacquer', [0, -hd / 2 + 0.02, pz], [pw + 0.18, 0.16, ph + 0.16], { tint: LACQUER_BLK, r: 0.015 });
      quad('plaqueTerrace',
        [-pw / 2, -hd / 2 - 0.07, pz - ph / 2], [pw / 2, -hd / 2 - 0.07, pz - ph / 2],
        [pw / 2, -hd / 2 - 0.07, pz + ph / 2], [-pw / 2, -hd / 2 - 0.07, pz + ph / 2],
        [0, -1, 0], { tint: 1.0 });

      // Bronze-Age ceremonial dais & woven ritual mats inside open hall (leaves rear doorway open!)
      block('lacquer', [0, -0.25, 0.44], [4.8, 1.35, 0.32], { tint: LACQUER_BLK });
      block('thatch', [0, -0.25, 0.62], [4.4, 1.12, 0.04], { tint: THATCH_GOLD });
      // Bronze ritual wine vessel (青铜尊) on low altar table
      block('lacquer', [0, -1.45, 0.46], [1.5, 0.76, 0.34], { tint: LACQUER_RED });
      tube('bronze', [0, -1.45, 0.63], [0, -1.45, 1.12], 0.14, { r1: 0.22, sides: 10, tint: BRONZE_GOLD });

      // Broad straight-slope Archaic Royal Tiled Roof (早期庑殿瓦顶 with Wu-Yue bronze bird ridge-caps!)
      archaicHipRoof(hw, hd, 0.28 + hh + 0.32, 2.55, { overX: 1.45, overY: 1.35, ridgeRatio: 0.48 });
    });
  });

  // Gnarled ancient Wu-Yue cypresses framing the High Terrace
  within([-18.5, 22.0, 0], {}, () => cypress(9.2, 301, { ribbons: false }));
  within([15.5, 22.0, 0], {}, () => cypress(8.8, 302, { ribbons: false }));
}

// ============================================================================
// ZONE 4: West Ganlan Wetland Stilt-House Village (干栏水村, x = -46 .. -15, y = -12 .. 18)
// ============================================================================
export function ganlanStiltVillage() {
  // Muddy marsh lagoon bottom under the stilt-houses (water plane at WATER = -1.10!)
  block('mud', [-30.5, 3.0, -2.35], [32.0, 32.0, 0.35], { tint: [0.22, 0.26, 0.18] });

  // Elevated Raw-Log Timber Boardwalk Network (木栈道, z = 0.92 above marsh water!)
  // Main East-West boardwalk from forecourt (-14.5, 3.0) into heart of stilt village (-38.5, 3.0)
  for (let i = 0; i < 12; i++) {
    const x0 = mix(-14.5, -38.5, i / 12), x1 = mix(-14.5, -38.5, (i + 1) / 12);
    const z0 = deckZ(x0, 3.0), z1 = deckZ(x1, 3.0);
    skin('board', (u, v) => [mix(x0, x1, u), 3.0 + (v - 0.5) * 2.4, mix(z0, z1, u)], 2, 3, {
      uv: (u, v) => [u * 1.8, v * 1.4], tint: LOG_RAW, both: true
    });
    for (const sy of [1.85, 4.15]) {
      tube('timber', [x1, sy, -2.0], [x1, sy, z1 + 0.05], 0.10, { sides: 7, tint: LOG_DARK });
    }
  }
  // North-South cross-boardwalk at x = -26.0 (y = -4.5 .. 12.0, z = 0.92)
  block('board', [-26.0, 3.8, 0.88], [2.2, 16.5, 0.12], { tint: LOG_RAW });
  for (let py = -4.0; py <= 11.5; py += 2.6) {
    for (const sx of [-27.0, -25.0]) {
      tube('timber', [sx, py, -2.0], [sx, py, 0.92], 0.10, { sides: 7, tint: LOG_DARK });
    }
  }
  // Western North-South boardwalk spur at x = -37.2 connecting Stilt-Houses #3 & #6 (y = -2.8 .. 8.8)!
  block('board', [-37.2, 3.0, 0.88], [2.2, 11.8, 0.12], { tint: LOG_RAW });
  for (let py = -2.5; py <= 8.5; py += 2.75) {
    for (const sx of [-38.2, -36.2]) {
      tube('timber', [sx, py, -2.0], [sx, py, 0.92], 0.10, { sides: 7, tint: LOG_DARK });
    }
  }

  // Six authentic enterable Wu-Yue Ganlan Stilt-Houses (干栏式茅屋) standing right over the marsh water!
  // All 6 face directly onto the boardwalk with walkable entry ramps, varied wall hues & open doors!
  const houses = [
    [-21.2, 9.2, 0, 5.8, 4.4, 401, EARTH_WARM],
    [-31.8, 9.5, 0, 6.2, 4.5, 402, EARTH_OCHRE],
    [-40.5, 7.2, Math.PI / 2, 5.6, 4.2, 403, [0.80, 0.70, 0.56]],
    [-21.0, -3.5, Math.PI, 5.8, 4.4, 404, [0.84, 0.72, 0.54]],
    [-31.6, -3.8, Math.PI, 6.0, 4.4, 405, EARTH_WARM],
    [-40.5, -1.5, Math.PI / 2, 5.4, 4.2, 406, EARTH_OCHRE]
  ];
  for (const [hx, hy, ang, hw, hd, seed, wallTint] of houses) {
    within([hx, hy, 0], { angle: ang }, () => {
      ganlanStiltHouse(hw, hd, { deckH: 1.45, wallH: 2.45, seed, wallTint });
    });
  }

  // Living village details: fluttering hemp laundry & drying nets strung between stilt porches!
  cqLaundryLine(-24.2, 6.1, -28.6, 6.2, 3.15);
  cqLaundryLine(-24.0, -0.4, -28.4, -0.6, 3.10);

  // Marsh reeds, lotus pads & wild bamboo groves framing the wetland stilt village
  for (const [rx, ry] of [[-17.5, -1.0], [-24.0, 6.2], [-29.0, 0.2], [-35.5, 5.5], [-35.0, -0.5], [-18.5, 6.2]]) {
    reedClump(rx, ry, WATER - 0.05, { count: 12, height: 1.85, seed: Math.round(Math.abs(rx * 11 + ry * 9)) });
  }
  for (const [lx, ly] of [[-23.5, 0.8], [-28.5, 5.8], [-34.0, 1.2], [-20.5, 4.8]]) {
    lotusPad(lx, ly, WATER + 0.02, 0.36, Math.round(Math.abs(lx * 7)));
    lotusBloom(lx + 0.2, ly - 0.15, WATER + 0.03, Math.round(Math.abs(lx * 9)));
  }
  for (const [bx, by, h] of [[-46.5, 11.0, 6.8], [-46.5, 1.5, 7.0], [-45.0, -8.5, 6.4], [-34.0, 17.5, 6.6]]) {
    within([bx, by, 0], {}, () => bambooClump(h, Math.round(Math.abs(bx * 13 + by * 5))));
  }
  // Torch post at boardwalk crossroads
  fireBeacon(-24.6, 1.6, 0.92, { height: 1.75, lit: true });
}

// ============================================================================
// ZONE 5: East Wu-Yue Bronze Sword Foundry & Boatyard (铸剑坊 · 造船坞)
// ============================================================================
export function bronzeFoundryAndBoatyard() {
  // Inner East Water-Gate harbor canal bed (x = 7.6 .. 16.4, y = -26 .. 16) — open water all the way inside!
  block('mud', [12.0, -5.0, -2.35], [10.0, 42.0, 0.35], { tint: [0.24, 0.27, 0.20] });
  // East Foundry compacted earthen terrace (x = 16.5 .. 48, y = -14.5 .. 22)
  block('earthRoad', [32.0, 3.5, -0.18], [32.0, 37.5, 0.36], { tint: EARTH_ROAD });
  // Timber-log quay lining the east side of the inner harbor canal (x = 16.4)
  for (let y = -13.5; y <= 14.5; y += 0.62) {
    tube('timber', [16.5, y, -1.85], [16.5, y, 0.14], 0.11, { sides: 7, tint: LOG_DARK });
  }
  // Narrow wooden footbridge crossing the north end of the harbor canal (y = 14.5, x = 7.4 .. 16.8)
  block('board', [12.1, 14.5, 0.18], [9.8, 2.2, 0.12], { tint: LOG_RAW });

  // ---- Wu-Yue Bronze Sword Foundry Shed (吴越铸剑坊, centered at x = 30.0, y = 4.8)
  within([30.0, 4.8, 0], {}, () => {
    const fw = 9.2, fd = 6.2, fh = 3.55;
    block('stone', [0, 0, 0.10], [fw + 1.0, fd + 1.0, 0.20], { tint: STONE_RAW });
    contactAO(0, 0, 0.02, 5.5, 3.8, 0.42);
    // Open-sided raw-timber foundry shed posts
    for (const sx of [-4.2, -1.4, 1.4, 4.2]) for (const sy of [-2.8, 2.8]) {
      tube('timber', [sx, sy, 0.18], [sx, sy, fh], 0.15, { sides: 8, tint: LOG_DARK });
    }
    block('timber', [0, -2.8, fh - 0.08], [fw, 0.20, 0.20], { tint: LOG_DARK });
    block('timber', [0, 2.8, fh - 0.08], [fw, 0.20, 0.20], { tint: LOG_DARK });
    // Steep crossed-horn reed thatch foundry roof!
    hornThatchRoof(fw, fd, fh + 0.04, 2.65, { overX: 0.95, overY: 0.95, tint: THATCH_DARK });

    // Glowing Clay & Stone Bronze-Smelting Furnace (熔铜炉) at center!
    tube('rammed', [0, 0.5, 0.18], [0, 0.5, 2.15], 1.15, { r1: 0.68, sides: 10, tint: EARTH_OCHRE });
    // Glowing molten-bronze furnace mouth & chimney flame!
    block('ember', [0, -0.52, 0.82], [0.76, 0.26, 0.68], { tint: [1.0, 0.48, 0.12] });
    tube('flame', [0, -0.52, 0.95], [0, -0.52, 1.55], 0.22, { r1: 0.03, sides: 8, tint: [1.0, 0.72, 0.22] });
    tube('ember', [0, 0.5, 2.08], [0, 0.5, 2.24], 0.52, { r1: 0.36, sides: 10, tint: [1.0, 0.54, 0.14] });
    // Stone quenching trough (淬火石槽) & clay sword molds beside anvil
    block('stone', [-2.4, -1.2, 0.45], [1.65, 0.75, 0.62], { tint: STONE_RAW, r: 0.03 });
    block('stone', [2.2, -1.1, 0.38], [0.85, 0.75, 0.58], { tint: STONE_RAW, r: 0.04 });

    // Lacquered Wu-Yue Bronze Sword & Halberd Rack (青铜剑戟架!)
    within([-3.2, -2.2, 0.18], { angle: 0.25 }, () => {
      block('lacquer', [-0.95, 0, 0.75], [0.10, 0.36, 1.50], { tint: LACQUER_BLK });
      block('lacquer', [0.95, 0, 0.75], [0.10, 0.36, 1.50], { tint: LACQUER_BLK });
      block('lacquer', [0, 0, 0.52], [2.05, 0.09, 0.09], { tint: LACQUER_RED });
      block('lacquer', [0, 0, 1.15], [2.05, 0.09, 0.09], { tint: LACQUER_RED });
      for (const sz of [0.64, 0.86, 1.08, 1.28]) {
        block('bronze', [0, -0.05, sz], [1.28, 0.025, 0.07], { tint: BRONZE_GOLD });
        block('lacquer', [-0.66, -0.05, sz], [0.22, 0.05, 0.05], { tint: LACQUER_BLK });
        block('bronze', [-0.54, -0.05, sz], [0.06, 0.06, 0.16], { tint: BRONZE_GREEN });
      }
    });

    // Foundry wooden plaque ("铸剑坊") cleanly hung on front beam (p0=BL, p1=BR, p2=TR, p3=TL!)
    const pw = 1.95, ph = 0.74, pz = fh - 0.58;
    block('lacquer', [0, -2.85, pz], [pw + 0.16, 0.14, ph + 0.16], { tint: LACQUER_BLK });
    quad('plaqueFoundry',
      [-pw / 2, -2.94, pz - ph / 2], [pw / 2, -2.94, pz - ph / 2],
      [pw / 2, -2.94, pz + ph / 2], [-pw / 2, -2.94, pz + ph / 2],
      [0, -1, 0], { tint: 1.0 });
  });

  // ---- Enclosed Master Smith's Casting Back-Room (铸剑秘室, seamlessly attached at x = 30.0, y = 10.1!)
  within([30.0, 10.1, 0], {}, () => {
    const rw = 8.4, rd = 4.4, rh = 3.05, t = 0.28;
    block('stone', [0, 0, 0.09], [rw + 0.5, rd + 0.5, 0.18], { tint: STONE_RAW });
    block('rammed', [-rw / 2 + t / 2, 0, 0.18 + rh / 2], [t, rd - t, rh], { tint: EARTH_OCHRE });
    block('rammed', [rw / 2 - t / 2, 0, 0.18 + rh / 2], [t, rd - t, rh], { tint: EARTH_OCHRE });
    // North back wall with open daylight shuttered window!
    cqWallWithOpening(-rw / 2, rw / 2, rd / 2 - t / 2, 0.18, rh, t, 0, 1.35, 1.25, 0.92, { tint: EARTH_WARM });
    cqWindowFrame(0, rd / 2 - t / 2, 1.71, 1.35, 0.92, { axis: 'x', thick: t, propOpen: false });
    // South front wall opening right into the Foundry shed (doorway x in [-0.62, +0.62])!
    cqWallWithOpening(-rw / 2, rw / 2, -rd / 2 + t / 2, 0.18, rh, t, 0, 1.24, 0.18, 1.98, { tint: EARTH_WARM });
    cqDoorFrame(0, -rd / 2 + t / 2, 0.18, 1.24, 1.98, { axis: 'x', thick: t });
    hornThatchRoof(rw, rd, 0.18 + rh, 2.05, { overX: 0.72, overY: 0.72, tint: THATCH_GOLD });
  });

  // ---- Canal-Side Timber War-Galley Boatyard (造船坞, at x = 22.5, y = -7.8) + Enterable Boatyard Shed (27.2, -8.8)!
  within([22.5, -7.8, 0], { angle: 0.22 }, () => {
    for (const kx of [-2.4, 0, 2.4]) {
      block('timber', [kx, 0, 0.28], [0.32, 1.65, 0.56], { tint: LOG_DARK });
    }
    beam([-4.2, 0, 0.60], [4.2, 0, 0.60], 0.22, 0.24, { mat: 'timber', tint: LOG_DARK });
    for (let rx = -3.0; rx <= 3.0; rx += 0.75) {
      const w = 1.05 * Math.sqrt(Math.max(0.15, 1 - (rx / 3.8) ** 2));
      const pts = [[-w, 0.75], [-w * 0.6, 0.12], [0, 0], [w * 0.6, 0.12], [w, 0.75]].map(([y, z]) => [rx, y, 0.60 + z]);
      splineTube('timber', pts, () => 0.055, { rows: 8, sides: 6, tint: LOG_RAW });
    }
    for (let i = 0; i < 4; i++) {
      tube('timber', [-3.5, 2.3 + i * 0.30, 0.15], [1.8, 2.3 + i * 0.30, 0.15], 0.15, { sides: 8, tint: LOG_RAW });
    }
  });
  within([27.2, -8.8, 0], {}, () => cqBoatShedShell(4.6, 3.6, 2.45));
}

// ============================================================================
// 360° HORIZON CLOSURE (back: true — NEVER overlaps South River, East Canal Inlet, or West Lagoon!)
// ============================================================================
export function perimeterClosure() {
  // Split exterior ground bands cleanly outside all 3 water zones!
  block('mud', [0, 74, -0.35], [240, 74, 0.4], { tint: [0.46, 0.47, 0.34] });   // Far North (y = 37..111)
  block('mud', [0, -76, -0.35], [240, 56, 0.4], { tint: [0.42, 0.45, 0.33] });  // Far South (y = -104..-48)
  block('mud', [86, 6, -0.35], [76, 66, 0.4], { tint: [0.46, 0.47, 0.34] });    // Far East (x = 48..124, y = -27..39)
  block('mud', [-86, 6, -0.35], [78, 66, 0.4], { tint: [0.44, 0.46, 0.34] });   // Far West (x = -125..-47, y = -27..39)
  block('mud', [0, -33, -2.4], [240, 22, 0.3], { tint: [0.24, 0.26, 0.20] });   // Distant river bed

  // Outer rammed-earth palisade ramparts enclosing the Bronze-Age Wu-Yue city
  palisadeWall(-96, -56, -16.2, 0, 4.2, 4.0, 2.4, { stakes: false, tint: EARTH_OCHRE });
  palisadeWall(56, 96, -16.2, 0, 4.2, 4.0, 2.4, { stakes: false, tint: EARTH_OCHRE });
  palisadeWall(-62, 62, 44.0, 0, 4.2, 4.0, 2.4, { stakes: false, tint: EARTH_WARM });
  within([-58.0, 14.0, 0], { angle: Math.PI / 2 }, () => {
    palisadeWall(-30, 30, 0, 0, 4.2, 4.0, 2.4, { stakes: false, tint: EARTH_OCHRE });
  });
  within([56.0, 14.0, 0], { angle: Math.PI / 2 }, () => {
    palisadeWall(-30, 30, 0, 0, 4.2, 4.0, 2.4, { stakes: false, tint: EARTH_OCHRE });
  });

  // Distant thatched huts strictly OUTSIDE the walkable city perimeter (south marsh & north beyond wall y=44!)
  for (const [hx, hy, ang] of [[-32, -52, 0.1], [30, -53, -0.1], [-44, 54, 0.05], [38, 55, -0.08], [26, 58, 0.04]]) {
    within([hx, hy, 0], { angle: ang }, () => {
      block('rammed', [0, 0, 1.3], [6.8, 4.4, 2.6], { tint: EARTH_OCHRE });
      hornThatchRoof(6.8, 4.4, 2.65, 2.05, { overX: 0.5, overY: 0.55, tint: THATCH_DARK });
    });
  }

  // Smooth rolling misty Wu-Yue Taihu distant mountain ridges (太湖远山)
  const ridgeStrip = (x0, x1, y0, y1, depth, amp, freq, phase, tint) => {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
    const nx = -dy / len, ny = dx / len;
    skin('mud', (u, v) => {
      const bx = mix(x0, x1, u), by = mix(y0, y1, u);
      const profile = Math.sin(v * Math.PI);
      const endFade = Math.sin(u * Math.PI);
      const wave = 0.54 + 0.28 * Math.sin(u * freq + phase) + 0.18 * Math.cos(u * freq * 1.8 - phase * 0.6);
      const h = amp * profile * profile * Math.pow(endFade, 0.35) * wave;
      return [bx + nx * (v - 0.5) * depth, by + ny * (v - 0.5) * depth, -0.5 + h];
    }, 28, 7, { tint, both: true });
  };
  ridgeStrip(-140, 140, 86, 86, 36, 15.0, 8.8, 0.4, [0.38, 0.48, 0.42]);
  ridgeStrip(-150, 150, 110, 110, 44, 22.0, 6.8, 2.0, [0.44, 0.54, 0.51]);
  ridgeStrip(112, 112, -90, 100, 34, 13.5, 7.6, 1.2, [0.40, 0.49, 0.44]);
  ridgeStrip(-112, -112, -90, 100, 34, 13.5, 8.2, 2.8, [0.40, 0.49, 0.44]);
  ridgeStrip(-130, 130, -96, -96, 32, 11.0, 8.0, 0.8, [0.40, 0.48, 0.43]);
}
