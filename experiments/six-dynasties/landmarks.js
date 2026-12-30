// Five-zone layout & landmarks for Six Dynasties River Town (六朝古城 · 建康水驿, ~450 CE).
// Zones (seamlessly walkable across 144 x 116 m):
//  1. South River Channel, Timber-Piled Wharf & Wooden Beam Bridge (木构渡口与平桥)
//  2. Rammed-Earth City Wall, Post-and-Lintel River Gate & Twin Gate-Piers (夯土城门与双阙)
//  3. Central Grand Packed-Earth Avenue & Black-Capped Ward Gates (朱雀土道与乌头门)
//  4. East Ward: Southern Dynasties Monastery & 3-Storey Square Timber Pagoda (南朝古寺 · 景明木塔)
//  5. North: Walled River Market & Drum Tower (古市 · 市楼)
//  6. West Ward: Earthen Ward Alley & Aristocratic Bamboo-Grove Villa (白虎坊巷与竹林别院 — 1500-yr ancestor of Midnight Manor)
import {
  WATER, VILLA_WATER,
  RAMMED_WARM, RAMMED_OCHRE, RAMMED_PALE, ROAD_OCHRE,
  CINNABAR, CINNABAR_DK, CEDAR_RAW, CEDAR_DARK, LACQUER_BLK,
  THATCH_GOLD, THATCH_OLD, STONE_GREY, STONE_WARM, STONE_DARK,
  CELADON, BRONZE_OLD, GOLD_AGED, SILK_CREAM, SILK_INDIGO, SILK_OCHRE,
  block, beam, tube, skin, tiled, within, solid, tuft, cloth,
  reseed, rnd, U, clamp, mix,
  splineTube, contactAO, quad, eaveBell, lotusPad, lotusBloom,
  bambooClump, cypress, cauldron,
  rammedWall, renzigong, yidouSansheng, chiwei, straightHipRoof, straightGableRoof,
  thatchGableRoof, zhilingWindow, goulanRail, quePier, wutouGate, wardHouse,
  brazierStand, silkBanner, tortoiseStele, celadonJar, lowCouch, lowWineTable,
  villaFoldingScreen, reedClump, ancientWillow
} from './six-kit.js';

export { WATER, VILLA_WATER };

// Smooth walkable deck height interpolation (Timber Bridge + Villa Zigzag Bridge + Pagoda Stairs)
export function deckZ(x, y) {
  // South Timber Beam Bridge (x in [-3.4, 3.4], y in [-42, -25])
  if (Math.abs(x) <= 3.5 && y >= -42.2 && y <= -24.8) {
    const t = clamp((y - -42.0) / 17.0, 0, 1);
    return Math.sin(t * Math.PI) * 0.92;
  }
  // West Villa Zigzag Bridge & Raised Pavilion Terrace
  if (x <= -25.8 && x >= -32.2 && y >= 0.8 && y <= 6.2) {
    const t = clamp((-25.8 - x) / 6.0, 0, 1);
    return t * 0.88;
  }
  if (x <= -32.2 && x >= -42.5 && y >= 3.2 && y <= 11.2) {
    return 0.88;
  }
  // Pagoda West Entrance Steps (x in [20.2, 22.8], y in [2.6, 6.4])
  if (x >= 20.2 && x <= 23.0 && y >= 2.5 && y <= 6.5) {
    return clamp((x - 20.2) / 2.2, 0, 1) * 1.35;
  }
  // Pagoda Platform perimeter walk (x in [22.2, 33.8], y in [-1.3, 10.3])
  if (x >= 22.2 && x <= 33.8 && y >= -1.3 && y <= 10.3) {
    return 1.35;
  }
  return 0;
}

// Walkable rectangles [x0, y0, x1, y1]
export const WAYS = [
  [-20, -48, 20, -41.2],   // South river bank & approach
  [-3.2, -42.5, 3.2, -24], // Timber Beam Bridge
  [-38, -26.2, 38, -17.8], // North timber wharf & gate forecourt
  [-3.3, -18.5, 3.3, -11], // River Gate passageway
  [-5.2, -13, 5.2, 25.5],  // Grand Packed-Earth Avenue
  [4.5, -0.4, 21.5, 4.4],  // East Ward Gate entry path
  [9.5, -9.5, 41.2, 17.5], // Monastery Forecourt & Pagoda walk
  [21.8, -1.0, 33.6, 10.0],// Pagoda platform walk
  [-21, 25.0, 21, 43.5],   // Walled Official Market Square
  [-26.5, -0.2, -4.5, 4.2],// West Ward Lane (白虎坊巷)
  [-32.5, 1.0, -25.5, 6.2],// Villa Zigzag Bridge
  [-41.5, 3.6, -32.0, 10.6]// Villa Pavilion Deck
];

// Solid obstacles [x0, y0, x1, y1]
export const THINGS = [
  // Twin Gate-Piers (双阙)
  [-11.2, -22.6, -6.2, -19.6],
  [6.2, -22.6, 11.2, -19.6],
  // City Wall left/right of gate
  [-56, -17.8, -3.5, -13.2],
  [3.5, -17.8, 56, -13.2],
  // Pagoda core tower (leave outer platform walkable)
  [24.2, 0.7, 31.8, 8.3],
  // Bronze tripod censer & tortoise stele
  [17.3, 3.6, 19.1, 5.4],
  [13.0, 8.4, 15.4, 10.8],
  // Market Drum Tower podium
  [-4.8, 37.6, 4.8, 44.4],
  // Market West & East stall rows
  [-17.2, 27.0, -12.0, 42.5],
  [12.0, 27.0, 17.2, 42.5],
  // Villa inner screen & couch area
  [-40.5, 8.2, -34.5, 10.4]
];

// Curated camera viewpoints (7 signature postcards across the 450 CE town)
export const PLACES = [
  { name: 'River Gate & Piers (双阙)', at: [5.4, -38.4, 2.40], yaw: -0.17, pitch: 0.08, hint: 'Timber beam bridge crossing the misty river to the rammed-earth River Gate and twin watch-piers (双阙)' },
  { name: 'Wooden Pagoda (南朝木塔)', at: [9.4, 2.4, 1.95], yaw: 1.46, pitch: 0.28, hint: '3-storey square timber Buddhist pagoda with inverted-V 人字拱 brackets, 9-ring bronze spire & silk banners' },
  { name: 'Grand Avenue (朱雀土道)', at: [-1.8, -9.8, 1.85], yaw: 0.08, pitch: 0.04, hint: 'Packed-earth avenue with drainage ditches, avenue willows, and black-capped Ward Gates (乌头门)' },
  { name: 'Bamboo Villa (竹林别院)', at: [-27.2, 1.5, 2.15], yaw: -1.04, pitch: -0.05, hint: 'Aristocratic Six Dynasties winding-stream villa — the 1,500-year-old ancestor of Midnight Manor' },
  { name: 'Walled Market (古市 · 市楼)', at: [-7.0, 26.8, 2.10], yaw: 0.30, pitch: 0.06, hint: 'Walled official river market overseen by the 2-storey Market Drum Tower (市楼)' },
  { name: 'Ward Alley (白虎坊巷)', at: [-10.2, 2.0, 1.72], yaw: -1.56, pitch: 0.02, hint: 'Inside the West Ward: rammed-earth courtyard homes with vertical-slat windows (直棂窗) and reed thatch' },
  { name: 'Bird’s-Eye (古城俯瞰)', at: [-42.0, -48.0, 32.0], yaw: 0.64, pitch: -0.44, hint: 'Aerial view of the ~450 CE Six Dynasties Jiangnan river town' }
];

// Warm light anchors (braziers, pagoda sanctum, ward lamps, villa oil lamps, market drum tower)
export const LAMPS = [
  { at: [-4.6, -21.2, 2.05], color: 0xff8c36, power: 14, dist: 14, flicker: 0.22 }, // West gate brazier
  { at: [4.6, -21.2, 2.05], color: 0xff8c36, power: 14, dist: 14, flicker: 0.22 },  // East gate brazier
  { at: [0.0, -15.2, 3.65], color: 0xffa44c, power: 10, dist: 12, flicker: 0.12 },  // Gate tunnel torch
  { at: [25.6, 4.5, 3.35], color: 0xffb250, power: 16, dist: 16, flicker: 0.14 },   // Pagoda sanctum golden votive glow
  { at: [18.2, 4.5, 1.95], color: 0xff822e, power: 8, dist: 10, flicker: 0.20 },    // Monastery bronze censer embers
  { at: [7.2, 2.0, 4.05], color: 0xffaa4d, power: 9, dist: 12, flicker: 0.10 },     // East Ward Gate lamp
  { at: [-7.2, 2.0, 4.05], color: 0xffaa4d, power: 9, dist: 12, flicker: 0.10 },    // West Ward Gate lamp
  { at: [0.0, 38.6, 6.45], color: 0xffa042, power: 15, dist: 18, flicker: 0.12 },   // Market Drum Tower upper beacon
  { at: [-37.2, 6.8, 2.35], color: 0xffb662, power: 11, dist: 13, flicker: 0.10 },  // Villa Pavilion warm oil lamps
  { at: [-14.2, 33.0, 2.6], color: 0xff9e44, power: 8, dist: 11, flicker: 0.14 },   // West Market stalls
  { at: [14.2, 33.0, 2.6], color: 0xff9e44, power: 8, dist: 11, flicker: 0.14 }     // East Market stalls
];

// Animated boats (built in look.js so they gently bob on the river!)
export const BOATS = [
  { x: -16.0, y: -30.6, yaw: 0.08, length: 7.4, width: 1.95, covered: true, phase: 0.2 },
  { x: 15.8, y: -31.2, yaw: Math.PI - 0.10, length: 7.8, width: 2.05, covered: true, phase: 1.9 },
  { x: -30.5, y: -36.0, yaw: -0.06, length: 6.2, width: 1.65, covered: false, phase: 3.4 },
  { x: 29.0, y: -35.4, yaw: Math.PI + 0.07, length: 6.8, width: 1.80, covered: true, phase: 4.8 }
];

// Incense & brazier smoke emitters [x, y, z, scale]
export const SMOKES = [
  [18.2, 4.5, 1.85, 1.15], // Monastery bronze tripod censer
  [-4.6, -21.2, 2.05, 0.72], // West gate brazier
  [4.6, -21.2, 2.05, 0.72]   // East gate brazier
];

// ============================================================================
// ZONE 1: South River Channel, Timber-Piled Wharf & Wooden Beam Bridge
// ============================================================================
export function riverAndWharf() {
  // Silty riverbed & sloped earthen embankments
  block('mud', [0, -34.0, -2.35], [140, 18.0, 0.4], { tint: [0.34, 0.31, 0.24] });
  // South river levee ground (y = -58 .. -41)
  block('earthRoad', [0, -49.5, -0.18], [130, 17.0, 0.36], { tint: ROAD_OCHRE });
  // Sloped south bank down into river
  skin('mud', (u, v) => [mix(-65, 65, u), mix(-41.0, -39.2, v), mix(0.0, -1.65, v)], 20, 3, {
    uv: (u, v) => [u * 26, v * 2], tint: [0.54, 0.47, 0.36]
  });
  // North wharf compacted earth terrace (y = -27 .. -16)
  block('earthRoad', [0, -21.5, -0.18], [130, 11.4, 0.36], { tint: ROAD_OCHRE });
  // Sloped north embankment behind timber pilings
  skin('mud', (u, v) => [mix(-65, 65, u), mix(-26.8, -28.4, v), mix(-0.08, -1.70, v)], 20, 3, {
    uv: (u, v) => [u * 26, v * 2], tint: [0.50, 0.44, 0.34]
  });

  // Timber-Piled Wharf Revetment (木桩护岸 along y = -26.8)
  for (let x = -44; x <= 44; x += 0.58) {
    if (Math.abs(x) < 3.4) continue;
    const wobZ = Math.sin(x * 1.9) * 0.08;
    tube('timber', [x, -26.85, -1.85], [x, -26.85, 0.10 + wobZ], 0.11, { sides: 7, tint: CEDAR_DARK });
  }
  // Horizontal timber wharf wale & coping planks
  for (const [x0, x1] of [[-44, -3.5], [3.5, 44]]) {
    const cx = (x0 + x1) / 2, len = x1 - x0;
    block('timber', [cx, -26.72, -0.04], [len, 0.24, 0.22], { tint: CEDAR_DARK });
    block('board', [cx, -25.85, -0.01], [len, 1.85, 0.12], { tint: CEDAR_RAW });
  }

  // Two Timber Water-Landing Jetties (木埠头) protruding out into river for moored barges
  for (const jx of [-15.5, 15.5]) {
    block('board', [jx, -28.1, -0.32], [5.8, 2.5, 0.12], { tint: CEDAR_RAW });
    for (const px of [-2.6, 0, 2.6]) {
      for (const py of [-27.2, -29.2]) {
        tube('timber', [jx + px, py, -1.95], [jx + px, py, 0.45], 0.13, { sides: 8, tint: CEDAR_DARK });
      }
    }
    // Timber steps descending from wharf to jetty
    for (let s = 0; s < 3; s++) {
      block('timber', [jx, -26.6 - s * 0.34, -0.08 - s * 0.10], [2.4, 0.34, 0.10], { tint: CEDAR_RAW });
    }
    // Wharf cargo: celadon wine amphorae, stacked cedar logs, hemp bales
    celadonJar(jx - 1.7, -27.8, -0.26, { scale: 0.95 });
    celadonJar(jx - 1.1, -28.1, -0.26, { scale: 0.85 });
    celadonJar(jx - 1.5, -28.5, -0.26, { scale: 0.78 });
    block('cloth', [jx + 1.5, -27.9, -0.02], [1.1, 0.78, 0.48], { tint: SILK_CREAM, r: 0.08 });
    block('cloth', [jx + 1.4, -27.9, 0.42], [0.95, 0.65, 0.40], { tint: THATCH_GOLD, r: 0.08 });
  }

  // Stacked felled timber logs along west wharf
  for (let i = 0; i < 4; i++) {
    tube('timber', [-23.5, -24.5 + i * 0.28, 0.14], [-19.5, -24.5 + i * 0.28, 0.14], 0.14, { sides: 8, tint: CEDAR_RAW });
  }
  for (let i = 0; i < 3; i++) {
    tube('timber', [-23.4, -24.36 + i * 0.28, 0.38], [-19.6, -24.36 + i * 0.28, 0.38], 0.13, { sides: 8, tint: CEDAR_RAW });
  }

  // ---- Multi-Span Six Dynasties Timber Beam Bridge (木构平桥, y = -42 .. -25)
  const bN = 18, bw = 6.2;
  // Five driven timber piling bents supporting longitudinal stringer beams
  for (let bi = 1; bi <= 5; bi++) {
    const by = mix(-41.2, -25.8, bi / 6);
    const bz = deckZ(0, by) - 0.18;
    for (const bx of [-2.85, -1.0, 1.0, 2.85]) {
      tube('timber', [bx, by, -2.1], [bx, by, bz], 0.16, { sides: 8, tint: CEDAR_DARK });
    }
    // Cross cap beam & diagonal X-braces between pilings
    block('timber', [0, by, bz - 0.04], [bw + 0.3, 0.28, 0.26], { tint: CEDAR_DARK });
    beam([-2.8, by, -1.05], [2.8, by, bz - 0.22], 0.10, 0.10, { mat: 'timber', tint: CEDAR_DARK });
    beam([2.8, by, -1.05], [-2.8, by, bz - 0.22], 0.10, 0.10, { mat: 'timber', tint: CEDAR_DARK });
  }
  // Arched plank deck surface & side curbs
  skin('board', (u, v) => {
    const x = mix(-bw / 2, bw / 2, u);
    const y = mix(-42.0, -25.0, v);
    return [x, y, deckZ(0, y)];
  }, 6, bN, { uv: (u, v) => [u * 3.0, v * 12.0], tint: CEDAR_RAW });
  // Underside longitudinal stringer beams & bridge soffit
  for (const sx of [-2.85, -1.0, 1.0, 2.85]) {
    for (let i = 0; i < bN; i++) {
      const y0 = mix(-42.0, -25.0, i / bN), y1 = mix(-42.0, -25.0, (i + 1) / bN);
      beam([sx, y0, deckZ(0, y0) - 0.14], [sx, y1, deckZ(0, y1) - 0.14], 0.20, 0.22, { mat: 'timber', tint: CEDAR_DARK });
    }
  }
  // Six Dynasties crisscrossed cinnabar timber bridge railings (钩阑) following bridge curve
  const rSegs = 8;
  for (const sx of [-bw / 2 + 0.12, bw / 2 - 0.12]) {
    for (let i = 0; i < rSegs; i++) {
      const y0 = mix(-41.8, -25.2, i / rSegs), y1 = mix(-41.8, -25.2, (i + 1) / rSegs);
      const z0 = deckZ(0, y0), z1 = deckZ(0, y1);
      const zm = (z0 + z1) / 2;
      // Posts at segment endpoints
      block('cinnabar', [sx, y0, z0 + 0.48], [0.14, 0.14, 0.96], { tint: CINNABAR, r: 0.015 });
      tube('cinnabar', [sx, y0, z0 + 0.96], [sx, y0, z0 + 1.12], 0.08, { r1: 0.02, sides: 8, tint: CINNABAR });
      if (i === rSegs - 1) {
        block('cinnabar', [sx, y1, z1 + 0.48], [0.14, 0.14, 0.96], { tint: CINNABAR, r: 0.015 });
        tube('cinnabar', [sx, y1, z1 + 0.96], [sx, y1, z1 + 1.12], 0.08, { r1: 0.02, sides: 8, tint: CINNABAR });
      }
      // Top & mid rails + crisscross X-braces
      beam([sx, y0, z0 + 0.90], [sx, y1, z1 + 0.90], 0.11, 0.09, { mat: 'cinnabar', tint: CINNABAR });
      beam([sx, y0, z0 + 0.16], [sx, y1, z1 + 0.16], 0.09, 0.09, { mat: 'cinnabar', tint: CINNABAR_DK });
      beam([sx, y0 + 0.1, z0 + 0.18], [sx, y1 - 0.1, z1 + 0.86], 0.048, 0.048, { mat: 'timber', tint: CEDAR_RAW });
      beam([sx, y1 - 0.1, z1 + 0.18], [sx, y0 + 0.1, z0 + 0.86], 0.048, 0.048, { mat: 'timber', tint: CEDAR_RAW });
    }
  }

  // ---- Riverside Thatched Boatmen's Sheds & South-Bank Ferry Pavilion (茅棚 / 渡口草亭)
  within([-27.5, -23.0, 0], { angle: 0.04 }, () => {
    wardHouse(6.6, 4.4, { thatch: true, height: 2.85, seed: 11, porch: true, tint: RAMMED_OCHRE });
  });
  within([27.5, -23.0, 0], { angle: -0.05 }, () => {
    wardHouse(6.8, 4.4, { thatch: true, height: 2.90, seed: 12, porch: true, tint: RAMMED_WARM });
  });
  // Open thatched ferryman waiting pavilion on South Bank (west of bridge approach)
  within([-11.2, -44.2, 0], { angle: 0.16 }, () => {
    block('stone', [0, 0, 0.14], [4.4, 4.4, 0.28], { tint: STONE_GREY, r: 0.02 });
    contactAO(0, 0, 0.02, 2.8, 2.8, 0.36);
    for (const sx of [-1.75, 1.75]) for (const sy of [-1.75, 1.75]) {
      tube('timber', [sx, sy, 0.26], [sx, sy, 2.95], 0.11, { sides: 8, tint: CEDAR_DARK });
    }
    block('timber', [0, -1.75, 2.88], [3.8, 0.15, 0.16], { tint: CEDAR_DARK });
    block('timber', [0, 1.75, 2.88], [3.8, 0.15, 0.16], { tint: CEDAR_DARK });
    block('timber', [-1.75, 0, 2.88], [0.15, 3.8, 0.16], { tint: CEDAR_DARK });
    block('timber', [1.75, 0, 2.88], [0.15, 3.8, 0.16], { tint: CEDAR_DARK });
    thatchGableRoof(3.8, 3.8, 2.96, 1.75, { overX: 0.65, overY: 0.65, tint: THATCH_GOLD });
    // Simple timber bench inside
    block('board', [0, 0.9, 0.66], [2.4, 0.45, 0.08], { tint: CEDAR_RAW });
    block('timber', [-0.9, 0.9, 0.46], [0.12, 0.38, 0.38], { tint: CEDAR_DARK });
    block('timber', [0.9, 0.9, 0.46], [0.12, 0.38, 0.38], { tint: CEDAR_DARK });
  });

  // ---- Shoreline Marsh Reeds (芦苇丛) & Riverbank Ancient Willows
  const reedSpots = [
    [-7.5, -40.2], [-14.2, -39.8], [-22.5, -40.1], [7.8, -40.0], [16.5, -39.9], [25.0, -40.2],
    [-8.5, -27.4], [-21.5, -27.5], [-34.0, -27.6], [8.5, -27.5], [22.0, -27.5], [34.5, -27.6]
  ];
  reedSpots.forEach(([rx, ry], i) => reedClump(rx, ry, -1.15, { count: 13, height: 1.95, seed: 200 + i * 7 }));

  for (const [wx, wy, h, s] of [
    [-19.2, -43.5, 7.6, 31], [11.8, -43.2, 7.2, 32], [24.0, -43.8, 7.8, 33],
    [-35.0, -24.5, 7.4, 34], [35.5, -24.2, 7.5, 35]
  ]) {
    within([wx, wy, 0], {}, () => ancientWillow(h, s));
  }
}

// ============================================================================
// ZONE 2: Rammed-Earth City Wall, Post-and-Lintel River Gate & Twin Piers (双阙)
// ============================================================================
export function gateAndWall() {
  // Battered Rammed-Earth City Wall (夯土城墙, y = -15.5, height 5.6 m)
  rammedWall(-58, -3.7, -15.5, 0, 5.6, 4.6, 2.8, { coping: false, tieBeams: true, tint: RAMMED_WARM });
  rammedWall(3.7, 58, -15.5, 0, 5.6, 4.6, 2.8, { coping: false, tieBeams: true, tint: RAMMED_WARM });

  // Timber parapet breastwork & tile cap along top of rammed-earth city wall (木构女墙 — pre-brick crenellations!)
  for (const [x0, x1] of [[-56, -4.0], [4.0, 56]]) {
    const cx = (x0 + x1) / 2, len = x1 - x0;
    // Low earthen parapet wall on south crest
    rammedWall(x0, x1, -16.65, 5.55, 1.05, 0.56, 0.44, { coping: true, tieBeams: false, tint: RAMMED_OCHRE });
    // Plank rampart walkway on crest
    block('board', [cx, -15.2, 5.62], [len, 2.1, 0.10], { tint: CEDAR_DARK });
    // Wooden guard posts & railing along north inner crest
    goulanRail([x0 + 1, -14.2], [x1 - 1, -14.2], 5.62, { h: 0.85, span: 2.2, mat: 'timber', tint: CEDAR_DARK, latticeTint: CEDAR_RAW });
  }

  // ---- Post-and-Lintel River Gate Tunnel (朱雀门 — timber beam lintels, NO brick arch!)
  const gw = 7.4, gd = 5.4, gh = 4.45;
  // Stone gateway threshold paving
  block('stone', [0, -15.5, 0.02], [gw + 0.6, gd + 2.4, 0.08], { tint: STONE_GREY });
  // Massive timber gateway side posts & cross lintel beams forming the recessed tunnel
  for (const gy of [-18.0, -16.4, -14.6, -13.0]) {
    for (const sx of [-3.55, 3.55]) {
      tube('cinnabar', [sx, gy, 0], [sx, gy, gh], 0.24, { sides: 10, tint: CINNABAR_DK });
      block('stone', [sx, gy, 0.20], [0.64, 0.64, 0.40], { tint: STONE_WARM, r: 0.02 });
    }
    block('cinnabar', [0, gy, gh + 0.12], [gw + 0.4, 0.36, 0.42], { tint: CINNABAR_DK, r: 0.015 });
  }
  // Heavy rammed-earth & timber wall spandrel spanning over the gate tunnel (z = 4.55 .. 5.65)
  block('rammed', [0, -15.5, 5.10], [gw + 0.6, 3.6, 1.15], { tint: RAMMED_WARM });
  block('timber', [0, -15.5, gh + 0.32], [gw + 0.4, gd + 0.2, 0.18], { tint: CEDAR_DARK });

  // Massive open iron-bound cinnabar double plank gates folded neatly inside tunnel
  for (const sx of [-1, 1]) {
    within([sx * 3.32, -16.3, 0.05], { angle: sx * 1.25 }, () => {
      const lw = 3.15, lh = 4.15;
      block('cinnabar', [-sx * lw / 2, 0, lh / 2], [lw, 0.16, lh], { tint: CINNABAR_DK, r: 0.015 });
      for (const rz of [0.85, 2.05, 3.25]) {
        block('iron', [-sx * lw / 2, -0.09, rz], [lw - 0.18, 0.04, 0.12], { tint: 0.36 });
        block('iron', [-sx * lw / 2, 0.09, rz], [lw - 0.18, 0.04, 0.12], { tint: 0.36 });
      }
      // Bronze animal-mask ring knocker (铺首衔环)
      tube('bronze', [-sx * lw * 0.72, -0.11, 1.85], [-sx * lw * 0.72, -0.16, 1.85], 0.16, { sides: 10, tint: GOLD_AGED });
    });
  }

  // ---- Gate Hall crowning the Rammed-Earth Wall (朱雀门楼, z = 5.65 .. 11.4)
  within([0, -15.5, 5.65], {}, () => {
    const hw = 12.6, hd = 5.6, hh = 3.45;
    // Platform deck & cinnabar goulan parapet
    block('stone', [0, 0, 0.12], [hw + 1.8, hd + 1.2, 0.24], { tint: STONE_GREY });
    goulanRail([-hw / 2 - 0.7, -hd / 2 - 0.45], [hw / 2 + 0.7, -hd / 2 - 0.45], 0.24, { h: 0.88, span: 1.75 });
    goulanRail([-hw / 2 - 0.7, hd / 2 + 0.45], [hw / 2 + 0.7, hd / 2 + 0.45], 0.24, { h: 0.88, span: 1.75 });

    // Core rammed-earth hall body
    block('rammed', [0, 0, 0.24 + hh / 2], [hw - 1.2, hd - 1.0, hh], { tint: RAMMED_PALE });
    // Cinnabar colonnade (6 bays across, 2 deep) + yidouSansheng + renzigong frieze
    const colXs = [-5.8, -3.5, -1.15, 1.15, 3.5, 5.8];
    for (const cx of colXs) {
      for (const cy of [-hd / 2 + 0.22, hd / 2 - 0.22]) {
        tube('cinnabar', [cx, cy, 0.24], [cx, cy, 0.24 + hh], 0.17, { sides: 10, tint: CINNABAR });
        yidouSansheng(cx, cy, 0.24 + hh - 0.20, { scale: 0.88 });
      }
    }
    for (let i = 0; i < colXs.length - 1; i++) {
      const mx = (colXs[i] + colXs[i + 1]) / 2;
      renzigong(mx, -hd / 2 + 0.22, 0.24 + hh - 0.28, { span: 0.96, h: 0.44, axis: 'x' });
      renzigong(mx, hd / 2 - 0.22, 0.24 + hh - 0.28, { span: 0.96, h: 0.44, axis: 'x' });
    }
    // Architrave beams
    block('cinnabar', [0, -hd / 2 + 0.22, 0.24 + hh + 0.14], [hw + 0.5, 0.24, 0.24], { tint: CINNABAR_DK });
    block('cinnabar', [0, hd / 2 - 0.22, 0.24 + hh + 0.14], [hw + 0.5, 0.24, 0.24], { tint: CINNABAR_DK });

    // Vertical-slat watch windows (直棂窗) flush on south & north facade (wall faces at y = ±(hd-1.0)/2 = ±2.30)
    for (const wx of [-4.65, -2.32, 0, 2.32, 4.65]) {
      zhilingWindow(wx, -(hd - 1.0) / 2, 0.24 + hh * 0.48, 1.32, 1.24, { axis: 'x', facing: -1 });
      zhilingWindow(wx, (hd - 1.0) / 2, 0.24 + hh * 0.48, 1.32, 1.24, { axis: 'x', facing: 1 });
    }

    // Gilded wooden Gate Plaque (朱雀门) centered cleanly below south eave (p0=BL, p1=BR, p2=TR, p3=TL!)
    const pw = 2.85, ph = 0.96, pz = 0.24 + hh - 0.88;
    block('lacquer', [0, -hd / 2 + 0.04, pz], [pw + 0.20, 0.16, ph + 0.18], { tint: LACQUER_BLK, r: 0.02 });
    quad('plaqueGate',
      [-pw / 2, -hd / 2 - 0.06, pz - ph / 2], [pw / 2, -hd / 2 - 0.06, pz - ph / 2],
      [pw / 2, -hd / 2 - 0.06, pz + ph / 2], [-pw / 2, -hd / 2 - 0.06, pz + ph / 2],
      [0, -1, 0], { tint: 1.0 });

    // Deep straight-slope Six Dynasties hip roof + proud owl-tail chiwei finials
    straightHipRoof(hw, hd, 0.24 + hh + 0.22, 2.35, { overX: 1.35, overY: 1.25, ridgeRatio: 0.48, chiweiScale: 1.15, bells: true });
  });

  // ---- Twin Monumental Mother-and-Child Gate-Piers (双阙 — signature of Han–Six Dynasties!)
  quePier(-8.0, -21.2, 0, { side: -1 });
  quePier(8.0, -21.2, 0, { side: 1 });

  // Flanking tripod bronze fire-braziers (庭燎) lighting the South Gate road
  brazierStand(-4.6, -21.2, 0, { lit: true });
  brazierStand(4.6, -21.2, 0, { lit: true });
}

// ============================================================================
// ZONE 3: Grand Packed-Earth Avenue (朱雀土道) & Black-Capped Ward Gates (乌头门)
// ============================================================================
export function avenueAndWards() {
  // Compacted ochre avenue roadbed (x = -7.2 .. 7.2, y = -13 .. 25)
  block('earthRoad', [0, 6.0, -0.18], [15.0, 39.0, 0.36], { tint: ROAD_OCHRE });
  // Central stone wheel-track strips (御道石轨) down middle of Grand Avenue
  for (const sx of [-1.25, 1.25]) {
    block('stone', [sx, 6.0, 0.01], [0.72, 37.5, 0.04], { tint: STONE_GREY });
  }

  // Twin stone-curbed rainwater ditches along both edges of the Grand Avenue (x = ±5.4)
  for (const sx of [-5.45, 5.45]) {
    block('stone', [sx - 0.32, 6.0, 0.02], [0.22, 36.5, 0.14], { tint: STONE_GREY });
    block('stone', [sx + 0.32, 6.0, 0.02], [0.22, 36.5, 0.14], { tint: STONE_GREY });
    block('mud', [sx, 6.0, -0.12], [0.46, 36.5, 0.10], { tint: [0.36, 0.34, 0.28] });
    // Small stone crossing slabs over the ditch in front of both Ward Gates (y = 2.0)
    block('stone', [sx, 2.0, 0.04], [1.15, 4.4, 0.14], { tint: STONE_WARM, r: 0.02 });
  }

  // Tall Rammed-Earth Ward Walls (坊墙, height 3.35 m) framing the Grand Avenue (x = ±7.2)
  // East ward wall (south & north of East Ward Gate at y = 2.0)
  within([7.2, -6.8, 0], { angle: Math.PI / 2 }, () => {
    rammedWall(-5.8, 6.0, 0, 0, 3.35, 0.72, 0.50, { coping: true, tieBeams: true, tint: RAMMED_WARM });
  });
  within([7.2, 14.8, 0], { angle: Math.PI / 2 }, () => {
    rammedWall(-9.8, 9.6, 0, 0, 3.35, 0.72, 0.50, { coping: true, tieBeams: true, tint: RAMMED_WARM });
  });
  // West ward wall (south & north of West Ward Gate at y = 2.0)
  within([-7.2, -6.8, 0], { angle: Math.PI / 2 }, () => {
    rammedWall(-5.8, 6.0, 0, 0, 3.35, 0.72, 0.50, { coping: true, tieBeams: true, tint: RAMMED_OCHRE });
  });
  within([-7.2, 14.8, 0], { angle: Math.PI / 2 }, () => {
    rammedWall(-9.8, 9.6, 0, 0, 3.35, 0.72, 0.50, { coping: true, tieBeams: true, tint: RAMMED_OCHRE });
  });

  // ---- Iconic Black-Capped Ward Gates (乌头门 — Qinglong Ward East & Baihu Ward West)
  wutouGate(7.2, 2.0, 0, { yaw: -Math.PI / 2, width: 4.5, height: 4.55, plaqueMat: 'plaqueEast', openAngle: 0.65 });
  wutouGate(-7.2, 2.0, 0, { yaw: Math.PI / 2, width: 4.5, height: 4.55, plaqueMat: 'plaqueWest', openAngle: 0.62 });

  // Rows of ancient avenue willows & timber oil-lamp standards lining the ditches
  for (const wy of [-8.2, 9.2, 18.2]) {
    within([-4.45, wy, 0], {}, () => ancientWillow(6.8, 50 + Math.round(wy * 3)));
    within([4.45, wy, 0], {}, () => ancientWillow(6.8, 80 + Math.round(wy * 3)));
  }
  for (const ly of [-5.0, 5.5, 14.0, 21.5]) {
    for (const sx of [-4.6, 4.6]) {
      within([sx, ly, 0], {}, () => {
        block('stone', [0, 0, 0.16], [0.44, 0.44, 0.32], { tint: STONE_GREY });
        tube('timber', [0, 0, 0.28], [0, 0, 3.15], 0.08, { sides: 8, tint: CEDAR_DARK });
        block('cinnabar', [0, 0, 3.12], [0.48, 0.48, 0.08], { tint: CINNABAR_DK });
        block('paperLit', [0, 0, 3.38], [0.30, 0.30, 0.42], { tint: [1.0, 0.84, 0.56] });
        straightHipRoof(0.42, 0.42, 3.60, 0.24, { overX: 0.16, overY: 0.16, chiweiScale: 0, bells: false });
      });
    }
  }

  // Sparse roadside moss tufts along ditch curbs & wall bases
  reseed(99);
  for (let i = 0; i < 24; i++) {
    const sy = U(-11, 22), sx = (rnd() < 0.5 ? -1 : 1) * U(5.8, 6.9);
    if (Math.abs(sy - 2.0) < 3.0) continue;
    tuft(sx, sy, 0.02, U(0.28, 0.48), 5);
  }
}

// ============================================================================
// ZONE 4: Southern Dynasties Buddhist Monastery & 3-Storey Timber Pagoda (南朝木塔)
// ============================================================================
export function pagodaMonastery() {
  // Monastery compacted gravel & pale stone forecourt (x = 7.4 .. 48, y = -12.8 .. 23.5)
  block('earthRoad', [27.5, 5.2, -0.18], [41.0, 37.0, 0.36], { tint: [0.80, 0.75, 0.65] });
  // Processional stone axis walkway from East Ward Gate (x=7.2, y=2.0) turning to Pagoda stairs (x=21, y=4.5)
  block('stone', [15.5, 4.5, 0.01], [14.5, 3.2, 0.05], { tint: STONE_GREY });
  block('stone', [10.0, 3.2, 0.01], [5.4, 4.8, 0.05], { tint: STONE_GREY });

  // ---- HERO CENTERPIECE: 3-Storey Square Timber Buddhist Pagoda (景明木塔, centered at 28.0, 4.5)
  within([28.0, 4.5, 0], {}, () => {
    // 1. Double-stepped Sumeru Stone & Rammed-Earth Platform (高台基, 11.8 x 11.8 m, z = 0 .. 1.35)
    contactAO(0, 0, 0.02, 7.6, 7.6, 0.50);
    block('stone', [0, 0, 0.38], [12.0, 12.0, 0.76], { tint: STONE_GREY, r: 0.02 });
    block('rammed', [0, 0, 0.96], [11.2, 11.2, 0.52], { tint: RAMMED_PALE, r: 0.015 });
    block('stone', [0, 0, 1.28], [11.6, 11.6, 0.16], { tint: STONE_WARM, r: 0.02 });

    // West front staircase (6 wide cut-stone steps + stepped cheek balustrades)
    for (let s = 0; s < 6; s++) {
      const sx = -6.0 - (5 - s) * 0.36;
      const sz = (s + 1) * (1.35 / 6);
      block('stone', [sx, 0, sz / 2], [0.42, 3.4, sz], { tint: STONE_GREY, r: 0.015 });
    }
    for (const cy of [-1.82, 1.82]) {
      beam([-8.0, cy, 0.45], [-5.8, cy, 1.85], 0.24, 0.34, { mat: 'stone', tint: STONE_WARM });
    }

    // Wrap-around cinnabar goulan terrace railing (with gap at West front stairs)
    const pR = 5.55;
    goulanRail([-pR, -pR], [pR, -pR], 1.35, { h: 0.86, span: 1.8 });
    goulanRail([-pR, pR], [pR, pR], 1.35, { h: 0.86, span: 1.8 });
    goulanRail([pR, -pR], [pR, pR], 1.35, { h: 0.86, span: 1.8 });
    goulanRail([-pR, -pR], [-pR, -1.9], 1.35, { h: 0.86, span: 1.7 });
    goulanRail([-pR, 1.9], [-pR, pR], 1.35, { h: 0.86, span: 1.7 });

    // Helper for each storey of the square Six Dynasties timber pagoda
    const buildStorey = (w, z0, h, over, rise, { isGround = false, isTop = false } = {}) => {
      const hw = w / 2;
      // Core walls (recessed slightly inside perimeter cinnabar columns)
      if (!isGround) {
        block('rammed', [0, 0, z0 + h / 2], [w - 0.35, w - 0.35, h], { tint: RAMMED_PALE });
        // Wrap-around balcony goulan balustrade on upper storeys
        const bw = hw + 0.56;
        block('board', [0, 0, z0 + 0.06], [bw * 2 + 0.16, bw * 2 + 0.16, 0.14], { tint: CEDAR_DARK });
        goulanRail([-bw, -bw], [bw, -bw], z0 + 0.12, { h: 0.78, span: 1.55 });
        goulanRail([-bw, bw], [bw, bw], z0 + 0.12, { h: 0.78, span: 1.55 });
        goulanRail([-bw, -bw], [-bw, bw], z0 + 0.12, { h: 0.78, span: 1.55 });
        goulanRail([bw, -bw], [bw, bw], z0 + 0.12, { h: 0.78, span: 1.55 });
      } else {
        // Ground storey: open recessed West Sanctuary Chamber revealing golden-lit Buddha statue!
        block('rammed', [hw - 0.35, 0, z0 + h / 2], [0.55, w - 0.3, h], { tint: RAMMED_PALE }); // East back
        block('rammed', [0, -hw + 0.35, z0 + h / 2], [w - 0.3, 0.55, h], { tint: RAMMED_PALE }); // South
        block('rammed', [0, hw - 0.35, z0 + h / 2], [w - 0.3, 0.55, h], { tint: RAMMED_PALE }); // North
        // West front flanking walls leaving a 2.35 m wide central sanctuary doorway
        const sideW = (w - 2.35) / 2;
        block('rammed', [-hw + 0.35, -hw + sideW / 2, z0 + h / 2], [0.55, sideW, h], { tint: RAMMED_PALE });
        block('rammed', [-hw + 0.35, hw - sideW / 2, z0 + h / 2], [0.55, sideW, h], { tint: RAMMED_PALE });
        block('rammed', [-hw + 0.35, 0, z0 + 3.25 + (h - 3.25) / 2], [0.55, 2.5, h - 3.25], { tint: RAMMED_PALE });
        // Dark sanctuary back-wall & floor (recessed behind Buddha so golden statue shines right out!)
        block('dark', [hw - 0.85, 0, z0 + h / 2], [0.16, w - 1.4, h - 0.4], { tint: 0.18 });
        block('stone', [0.2, 0, z0 + 0.04], [w - 1.2, w - 1.2, 0.08], { tint: STONE_DARK });
        // Lotus altar dais & seated gilt-bronze Buddha inside sanctum (visible from forecourt!)
        block('stone', [0.15, 0, z0 + 0.45], [2.1, 2.3, 0.90], { tint: STONE_WARM });
        tube('bronze', [0.15, 0, z0 + 0.90], [0.15, 0, z0 + 1.28], 0.85, { r1: 0.66, sides: 12, tint: GOLD_AGED }); // Lotus pedestal
        tube('bronze', [0.15, 0, z0 + 1.28], [0.15, 0, z0 + 2.42], 0.60, { r1: 0.34, sides: 12, tint: GOLD_AGED }); // Seated torso
        tube('bronze', [0.15, 0, z0 + 2.42], [0.15, 0, z0 + 2.94], 0.26, { r1: 0.21, sides: 12, tint: GOLD_AGED }); // Head + ushnisha
        // Glowing golden mandorla halo behind Buddha (vertical thin disc facing West)
        block('paperLit', [0.95, 0, z0 + 2.15], [0.08, 1.85, 2.15], { tint: [1.0, 0.78, 0.36], r: 0.04 });
        // Open cinnabar sanctuary doorway jambs & tall plaque (景明塔)
        block('cinnabar', [-hw + 0.32, -1.20, z0 + 1.62], [0.22, 0.18, 3.24], { tint: CINNABAR_DK });
        block('cinnabar', [-hw + 0.32, 1.20, z0 + 1.62], [0.22, 0.18, 3.24], { tint: CINNABAR_DK });
        block('cinnabar', [-hw + 0.32, 0, z0 + 3.28], [0.28, 2.65, 0.22], { tint: CINNABAR_DK });
        // Pagoda plaque facing West over sanctuary door (p0=BL, p1=BR, p2=TR, p3=TL!)
        const pw = 2.05, ph = 0.76, pz = z0 + 3.78;
        block('lacquer', [-hw - 0.04, 0, pz], [0.14, pw + 0.18, ph + 0.16], { tint: LACQUER_BLK, r: 0.015 });
        quad('plaquePagoda',
          [-hw - 0.135, pw / 2, pz - ph / 2], [-hw - 0.135, -pw / 2, pz - ph / 2],
          [-hw - 0.135, -pw / 2, pz + ph / 2], [-hw - 0.135, pw / 2, pz + ph / 2],
          [-1, 0, 0], { tint: 1.0 });
      }

      // Perimeter cinnabar columns (4 per side = 3 bays) + yidouSansheng + inverted-V renzigong!
      const bays = 3;
      const pts = [];
      for (let i = 0; i <= bays; i++) pts.push(mix(-hw, hw, i / bays));
      for (let i = 0; i <= bays; i++) {
        const p = pts[i];
        // South & North edges
        for (const sy of [-hw, hw]) {
          tube('cinnabar', [p, sy, z0], [p, sy, z0 + h], isGround ? 0.19 : 0.15, { sides: 10, tint: CINNABAR });
          yidouSansheng(p, sy, z0 + h - 0.22, { axis: 'x', scale: isGround ? 0.92 : 0.74 });
        }
        // West & East edges (skip corners already placed)
        if (i > 0 && i < bays) {
          for (const sx of [-hw, hw]) {
            tube('cinnabar', [sx, p, z0], [sx, p, z0 + h], isGround ? 0.19 : 0.15, { sides: 10, tint: CINNABAR });
            yidouSansheng(sx, p, z0 + h - 0.22, { axis: 'y', scale: isGround ? 0.92 : 0.74 });
          }
        }
      }
      // Signature inverted-V renzigong struts centered in every bay on all 4 facades!
      for (let i = 0; i < bays; i++) {
        const m = (pts[i] + pts[i + 1]) / 2;
        const rz = z0 + h - 0.30, span = (w / bays) * 0.46;
        renzigong(m, -hw, rz, { span, h: 0.40, axis: 'x' });
        renzigong(m, hw, rz, { span, h: 0.40, axis: 'x' });
        renzigong(-hw, m, rz, { span, h: 0.40, axis: 'y' });
        renzigong(hw, m, rz, { span, h: 0.40, axis: 'y' });
      }
      // Vertical-slat windows (直棂窗) cleanly seated on outer wall face
      const winZ = z0 + h * 0.50;
      const winW = w * 0.24, winH = h * 0.36;
      const wallFace = isGround ? hw - 0.08 : hw - 0.175;
      if (isGround) {
        zhilingWindow(-wallFace, -hw * 0.64, winZ, winW, winH, { axis: 'y', facing: -1 });
        zhilingWindow(-wallFace, hw * 0.64, winZ, winW, winH, { axis: 'y', facing: -1 });
        zhilingWindow(0, -wallFace, winZ, winW * 1.15, winH, { axis: 'x', facing: -1 });
        zhilingWindow(0, wallFace, winZ, winW * 1.15, winH, { axis: 'x', facing: 1 });
        zhilingWindow(wallFace, 0, winZ, winW * 1.15, winH, { axis: 'y', facing: 1 });
      } else {
        zhilingWindow(-wallFace, 0, winZ, winW * 1.25, winH, { axis: 'y', facing: -1 });
        zhilingWindow(wallFace, 0, winZ, winW * 1.25, winH, { axis: 'y', facing: 1 });
        zhilingWindow(0, -wallFace, winZ, winW * 1.25, winH, { axis: 'x', facing: -1 });
        zhilingWindow(0, wallFace, winZ, winW * 1.25, winH, { axis: 'x', facing: 1 });
      }

      // Eave architrave ring
      block('cinnabar', [0, -hw, z0 + h + 0.12], [w + 0.4, 0.24, 0.22], { tint: CINNABAR_DK });
      block('cinnabar', [0, hw, z0 + h + 0.12], [w + 0.4, 0.24, 0.22], { tint: CINNABAR_DK });
      block('cinnabar', [-hw, 0, z0 + h + 0.12], [0.24, w + 0.4, 0.22], { tint: CINNABAR_DK });
      block('cinnabar', [hw, 0, z0 + h + 0.12], [0.24, w + 0.4, 0.22], { tint: CINNABAR_DK });

      // Deep straight-slope cantilevered tiled roof skirt (or full pyramidal cap on top storey)
      straightHipRoof(w, w, z0 + h + 0.20, rise, {
        overX: over, overY: over,
        ridgeRatio: isTop ? 0.04 : 0.44,
        chiweiScale: 0,
        bells: true
      });
    };

    // Build all 3 storeys stepping gracefully upward
    buildStorey(7.8, 1.35, 4.55, 2.05, 1.55, { isGround: true });
    buildStorey(6.0, 6.20, 3.85, 1.85, 1.40, {});
    buildStorey(4.3, 10.35, 3.35, 1.65, 2.55, { isTop: true });

    // 2. Towering Multi-Ring Bronze Pagoda Spire (塔刹: 覆盆 + 九重相轮 + 宝珠, z = 16.25 .. 22.4)
    const sz = 16.25;
    // Square bronze dew-basin base (露盘) & upturned lotus dome (覆盆)
    block('bronze', [0, 0, sz + 0.18], [1.28, 1.28, 0.36], { tint: BRONZE_OLD, r: 0.02 });
    tube('bronze', [0, 0, sz + 0.34], [0, 0, sz + 0.88], 0.56, { r1: 0.34, sides: 12, tint: BRONZE_OLD });
    // Central spire mast (刹柱)
    tube('bronze', [0, 0, sz + 0.80], [0, 0, sz + 6.05], 0.10, { r1: 0.04, sides: 10, tint: GOLD_AGED });
    // Nine sacred concentric bronze rings (九重相轮)
    for (let r = 0; r < 9; r++) {
      const rz = sz + 1.15 + r * 0.42;
      const rad = mix(0.46, 0.22, r / 8);
      tube('bronze', [0, 0, rz], [0, 0, rz + 0.09], rad, { r1: rad * 0.96, sides: 12, tint: GOLD_AGED });
    }
    // Flame jewel finial (宝珠)
    tube('bronze', [0, 0, sz + 5.15], [0, 0, sz + 5.75], 0.22, { r1: 0.24, sides: 10, tint: GOLD_AGED });
    tube('bronze', [0, 0, sz + 5.75], [0, 0, sz + 6.25], 0.22, { r1: 0.02, sides: 10, tint: GOLD_AGED });
  });

  // ---- Monastery Forecourt Monuments (Bronze Censer, Twin Silk Banners, Tortoise Stele)
  // Bronze tripod incense cauldron on axis
  cauldron(18.2, 4.5, 0);
  // Twin 8.8 m tall fluttering painted silk temple banners (长幡)
  silkBanner(17.2, -1.2, 0, { height: 8.6, yaw: -0.25, mat: 'banner' });
  silkBanner(17.2, 10.2, 0, { height: 8.6, yaw: 0.25, mat: 'banner' });
  // Carved Tortoise-Base Stone Stele (龟趺碑)
  tortoiseStele(14.2, 10.2, 0, { yaw: -0.45, tabletMat: 'stele' });

  // ---- East & North Monastery Cloister Galleries (南朝回廊) framing the yard
  // East cloister gallery (x = 43.2, y = -9 .. 18)
  within([43.2, 4.5, 0], { angle: Math.PI / 2 }, () => {
    const len = 26.0, dep = 3.8, h = 3.35;
    block('stone', [0, 0, 0.22], [len + 0.6, dep + 0.6, 0.44], { tint: STONE_GREY });
    block('rammed', [0, dep / 2 - 0.22, 0.44 + h / 2], [len, 0.44, h], { tint: RAMMED_WARM });
    for (let cx = -12; cx <= 12; cx += 3.0) {
      tube('cinnabar', [cx, -dep / 2 + 0.22, 0.44], [cx, -dep / 2 + 0.22, 0.44 + h], 0.14, { sides: 8, tint: CINNABAR });
      yidouSansheng(cx, -dep / 2 + 0.22, 0.44 + h - 0.16, { scale: 0.68 });
      if (cx < 12) renzigong(cx + 1.5, -dep / 2 + 0.22, 0.44 + h - 0.22, { span: 0.72, h: 0.34 });
    }
    block('cinnabar', [0, -dep / 2 + 0.22, 0.44 + h + 0.08], [len + 0.4, 0.20, 0.20], { tint: CINNABAR_DK });
    straightGableRoof(len, dep, 0.44 + h + 0.18, 1.35, { overX: 0.65, overY: 0.85, chiweiScale: 0.65 });
  });
  // North cloister gallery (y = 19.8, x = 11 .. 41)
  within([26.0, 19.8, 0], {}, () => {
    const len = 28.0, dep = 3.8, h = 3.35;
    block('stone', [0, 0, 0.22], [len + 0.6, dep + 0.6, 0.44], { tint: STONE_GREY });
    block('rammed', [0, dep / 2 - 0.22, 0.44 + h / 2], [len, 0.44, h], { tint: RAMMED_WARM });
    for (let cx = -12; cx <= 12; cx += 3.0) {
      tube('cinnabar', [cx, -dep / 2 + 0.22, 0.44], [cx, -dep / 2 + 0.22, 0.44 + h], 0.14, { sides: 8, tint: CINNABAR });
      yidouSansheng(cx, -dep / 2 + 0.22, 0.44 + h - 0.16, { scale: 0.68 });
      if (cx < 12) renzigong(cx + 1.5, -dep / 2 + 0.22, 0.44 + h - 0.22, { span: 0.72, h: 0.34 });
    }
    block('cinnabar', [0, -dep / 2 + 0.22, 0.44 + h + 0.08], [len + 0.4, 0.20, 0.20], { tint: CINNABAR_DK });
    straightGableRoof(len, dep, 0.44 + h + 0.18, 1.35, { overX: 0.65, overY: 0.85, chiweiScale: 0.65 });
  });

  // Gnarled ancient monastery cypresses framing the pagoda courtyard
  for (const [cx, cy, h, s] of [
    [36.5, -5.8, 8.8, 401], [36.5, 14.5, 8.4, 402], [12.8, -6.8, 7.6, 403]
  ]) {
    within([cx, cy, 0], {}, () => cypress(h, s, { ribbons: false }));
  }
}

// ============================================================================
// ZONE 5: Walled Official River Market & Market Drum Tower (古市 · 市楼)
// ============================================================================
export function walledMarket() {
  // Market square compacted earth plaza (x = -24 .. 24, y = 24 .. 50)
  block('earthRoad', [0, 37.0, -0.18], [50.0, 27.0, 0.36], { tint: ROAD_OCHRE });
  // Market perimeter rammed-earth enclosure walls (里坊制 — markets were strictly walled!)
  rammedWall(-24, -3.4, 24.6, 0, 3.4, 0.72, 0.50, { coping: true, tint: RAMMED_WARM });
  rammedWall(3.4, 24, 24.6, 0, 3.4, 0.72, 0.50, { coping: true, tint: RAMMED_WARM });
  rammedWall(-24, 24, 48.0, 0, 3.6, 0.76, 0.52, { coping: true, tint: RAMMED_OCHRE });
  within([-24.0, 36.3, 0], { angle: Math.PI / 2 }, () => {
    rammedWall(-11.7, 11.7, 0, 0, 3.5, 0.72, 0.50, { coping: true, tint: RAMMED_WARM });
  });
  within([24.0, 36.3, 0], { angle: Math.PI / 2 }, () => {
    rammedWall(-11.7, 11.7, 0, 0, 3.5, 0.72, 0.50, { coping: true, tint: RAMMED_WARM });
  });

  // Market South Gate (古市门 — wide timber-post curfew gate)
  wutouGate(0, 24.6, 0, { yaw: 0, width: 6.2, height: 4.9, plaqueMat: 'plaqueMarket', openAngle: 0.92 });

  // ---- HERO LANDMARK: Two-Storey Market Drum Tower (市楼, centered at 0, 41.2)
  within([0, 41.2, 0], {}, () => {
    contactAO(0, 0, 0.02, 6.2, 4.8, 0.48);
    // Battered rammed-earth & stone podium (z = 0 .. 2.2)
    block('stone', [0, 0, 0.35], [10.0, 7.2, 0.70], { tint: STONE_GREY, r: 0.02 });
    block('rammed', [0, 0, 1.42], [9.4, 6.6, 1.48], { tint: RAMMED_WARM, r: 0.02 });
    block('stone', [0, 0, 2.22], [9.7, 6.9, 0.16], { tint: STONE_WARM, r: 0.02 });
    // Front stone stairs up podium
    for (let s = 0; s < 6; s++) {
      const sz = (s + 1) * (2.25 / 6);
      block('stone', [0, -3.5 - (5 - s) * 0.36, sz / 2], [3.2, 0.40, sz], { tint: STONE_GREY });
    }
    // Lower storey hall (z = 2.3 .. 5.4) with recessed front double doorway at top of stairs!
    const w1 = 8.4, d1 = 5.4, h1 = 3.1;
    block('rammed', [0, 0, 2.3 + h1 / 2], [w1 - 0.6, d1 - 0.6, h1], { tint: RAMMED_PALE });
    for (const cx of [-4.0, -1.4, 1.4, 4.0]) for (const cy of [-2.5, 2.5]) {
      tube('cinnabar', [cx, cy, 2.3], [cx, cy, 2.3 + h1], 0.16, { sides: 8, tint: CINNABAR });
      yidouSansheng(cx, cy, 2.3 + h1 - 0.18, { scale: 0.78 });
    }
    // Recessed double cinnabar doorway centered at top of front stone stairs (wall face y = -2.40)
    block('dark', [0, -2.42, 2.3 + 1.22], [1.92, 0.06, 2.40], { tint: 0.22 });
    block('cinnabar', [-1.02, -2.46, 2.3 + 1.25], [0.16, 0.20, 2.50], { tint: CINNABAR_DK });
    block('cinnabar', [1.02, -2.46, 2.3 + 1.25], [0.16, 0.20, 2.50], { tint: CINNABAR_DK });
    block('cinnabar', [0, -2.46, 2.3 + 2.52], [2.25, 0.24, 0.18], { tint: CINNABAR_DK });
    block('cinnabar', [-0.48, -2.43, 2.3 + 1.20], [0.88, 0.06, 2.36], { tint: CINNABAR });
    block('cinnabar', [0.48, -2.43, 2.3 + 1.20], [0.88, 0.06, 2.36], { tint: CINNABAR });
    zhilingWindow(-2.7, -2.40, 3.85, 1.25, 1.15, { axis: 'x', facing: -1 });
    zhilingWindow(2.7, -2.40, 3.85, 1.25, 1.15, { axis: 'x', facing: -1 });
    // Lower eave skirt
    straightHipRoof(w1, d1, 2.3 + h1 + 0.16, 1.25, { overX: 1.2, overY: 1.1, ridgeRatio: 0.55, chiweiScale: 0, bells: true });

    // Upper open-colonnade Drum Pavilion (z = 5.75 .. 8.75) housing the huge Market Curfew Drum (市鼓)!
    const w2 = 6.4, d2 = 4.2, h2 = 3.0, z2 = 5.75;
    block('board', [0, 0, z2], [w2 + 1.0, d2 + 1.0, 0.16], { tint: CEDAR_DARK });
    goulanRail([-3.6, -2.5], [3.6, -2.5], z2 + 0.08, { h: 0.80, span: 1.44 });
    goulanRail([-3.6, 2.5], [3.6, 2.5], z2 + 0.08, { h: 0.80, span: 1.44 });
    goulanRail([-3.6, -2.5], [-3.6, 2.5], z2 + 0.08, { h: 0.80, span: 1.44 });
    goulanRail([3.6, -2.5], [3.6, 2.5], z2 + 0.08, { h: 0.80, span: 1.44 });

    for (const cx of [-3.0, -1.0, 1.0, 3.0]) for (const cy of [-1.95, 1.95]) {
      tube('cinnabar', [cx, cy, z2], [cx, cy, z2 + h2], 0.14, { sides: 8, tint: CINNABAR });
      yidouSansheng(cx, cy, z2 + h2 - 0.16, { scale: 0.72 });
    }
    for (const mx of [-2.0, 0, 2.0]) {
      renzigong(mx, -1.95, z2 + h2 - 0.24, { span: 0.78, h: 0.36 });
      renzigong(mx, 1.95, z2 + h2 - 0.24, { span: 0.78, h: 0.36 });
    }
    // Huge crimson Market Curfew Drum (市鼓) mounted in upper pavilion center!
    block('timber', [-0.95, 0, z2 + 0.85], [0.16, 0.95, 1.65], { tint: CEDAR_DARK });
    block('timber', [0.95, 0, z2 + 0.85], [0.16, 0.95, 1.65], { tint: CEDAR_DARK });
    tube('cinnabar', [0, -0.78, z2 + 1.35], [0, 0.78, z2 + 1.35], 0.82, { sides: 14, tint: CINNABAR });
    tube('cloth', [0, -0.80, z2 + 1.35], [0, -0.83, z2 + 1.35], 0.72, { sides: 14, tint: SILK_CREAM });
    tube('cloth', [0, 0.80, z2 + 1.35], [0, 0.83, z2 + 1.35], 0.72, { sides: 14, tint: SILK_CREAM });

    // Wooden "市楼" plaque hung cleanly below upper south eave (p0=BL, p1=BR, p2=TR, p3=TL!)
    const pw = 2.05, ph = 0.78, pz = z2 + h2 - 0.65;
    block('lacquer', [0, -2.02, pz], [pw + 0.18, 0.14, ph + 0.16], { tint: LACQUER_BLK, r: 0.015 });
    quad('plaqueTower',
      [-pw / 2, -2.11, pz - ph / 2], [pw / 2, -2.11, pz - ph / 2],
      [pw / 2, -2.11, pz + ph / 2], [-pw / 2, -2.11, pz + ph / 2],
      [0, -1, 0], { tint: 1.0 });

    // Upper deep straight hip roof + owl-tail chiwei finials
    straightHipRoof(w2, d2, z2 + h2 + 0.16, 1.85, { overX: 1.25, overY: 1.15, ridgeRatio: 0.44, chiweiScale: 0.95, bells: true });
  });

  // ---- East & West Market Stall Rows (市肆) with Yue-ware Celadon, Silk Bolts & Bamboo Slips
  const buildStall = (x, y, side, kind) => {
    within([x, y, 0], { angle: side < 0 ? -Math.PI / 2 : Math.PI / 2 }, () => {
      const w = 3.4, d = 2.4, h = 2.75;
      contactAO(0, 0, 0.02, 2.2, 1.6, 0.32);
      // Timber posts & reed/cloth canopy roof
      for (const px of [-w / 2, w / 2]) for (const py of [-d / 2, d / 2]) {
        tube('timber', [px, py, 0], [px, py, py < 0 ? h : h - 0.45], 0.09, { sides: 7, tint: CEDAR_DARK });
      }
      // Slanted awning roof (alternating reed thatch and indigo/ochre linen)
      if (kind % 2 === 0) {
        skin('thatch', (u, v) => [mix(-w / 2 - 0.35, w / 2 + 0.35, u), mix(-d / 2 - 0.45, d / 2 + 0.25, v), mix(h + 0.15, h - 0.55, v)], 5, 4, {
          uv: (u, v) => [u * 2.5, v * 2.0], tint: THATCH_GOLD, both: true
        });
      } else {
        const clothTint = kind === 1 ? SILK_INDIGO : SILK_OCHRE;
        skin('cloth', (u, v) => [mix(-w / 2 - 0.3, w / 2 + 0.3, u), mix(-d / 2 - 0.45, d / 2 + 0.2, v), mix(h + 0.12, h - 0.52, v) - 0.05 * Math.sin(u * Math.PI)], 5, 4, {
          uv: (u, v) => [u * 2.0, v * 1.5], tint: clothTint, both: true
        });
      }
      // Wooden counter trestle table
      block('board', [0, -0.45, 0.82], [w - 0.25, 0.92, 0.08], { tint: CEDAR_RAW });
      block('timber', [-w / 2 + 0.25, -0.45, 0.40], [0.12, 0.78, 0.80], { tint: CEDAR_DARK });
      block('timber', [w / 2 - 0.25, -0.45, 0.40], [0.12, 0.78, 0.80], { tint: CEDAR_DARK });

      // Authentic Six Dynasties merchandise!
      if (kind === 0) {
        // Yue-ware celadon pottery stall (青瓷肆)
        for (const [jx, jy, s] of [[-1.0, -0.45, 0.78], [-0.35, -0.40, 0.90], [0.35, -0.50, 0.72], [0.95, -0.42, 0.84]]) {
          celadonJar(jx, jy, 0.86, { scale: s });
        }
        celadonJar(-1.2, 0.45, 0, { scale: 1.15 });
        celadonJar(1.1, 0.45, 0, { scale: 1.05 });
      } else if (kind === 1) {
        // Dyed silk bolt merchant (锦帛肆)
        const colors = [SILK_INDIGO, SILK_OCHRE, CINNABAR, SILK_CREAM, CELADON];
        for (let i = 0; i < 5; i++) {
          tube('cloth', [-1.15 + i * 0.56, -0.78, 0.98], [-1.15 + i * 0.56, -0.10, 0.98], 0.14, { sides: 10, tint: colors[i] });
        }
        cloth(-0.85, 0.55, 2.35, 1.7, 1.45, SILK_OCHRE, { folds: 4 });
      } else if (kind === 2) {
        // Lacquerware & bamboo-slip scroll stall (漆器简牍肆)
        for (let i = 0; i < 3; i++) {
          block('lacquer', [-0.95 + i * 0.62, -0.45, 0.98], [0.46, 0.36, 0.24], { tint: i % 2 ? CINNABAR_DK : LACQUER_BLK, r: 0.015 });
        }
        for (let i = 0; i < 4; i++) {
          tube('thatch', [0.45 + i * 0.22, -0.72, 0.94], [0.45 + i * 0.22, -0.18, 0.94], 0.08, { sides: 8, tint: [0.84, 0.74, 0.52] });
        }
      } else {
        // Grain & dried-fruit wicker baskets (米粮肆)
        for (const bx of [-0.95, 0, 0.95]) {
          tube('thatch', [bx, -0.45, 0.86], [bx, -0.45, 1.24], 0.32, { r1: 0.38, sides: 10, tint: THATCH_GOLD });
          block('cloth', [bx, 0.45, 0.34], [0.76, 0.62, 0.68], { tint: SILK_CREAM, r: 0.10 });
        }
      }
    });
  };

  [29.0, 33.2, 37.4, 41.6].forEach((sy, i) => {
    buildStall(-14.6, sy, -1, i);
    buildStall(14.6, sy, 1, (i + 2) % 4);
  });
}

// ============================================================================
// ZONE 6: West Ward Alley & Aristocratic Bamboo-Grove River Villa (白虎坊巷与竹林别院)
// ============================================================================
export function bambooVilla() {
  // West Ward earthen ground (x = -52 .. -7.4, y = -12.8 .. 23.5)
  block('earthRoad', [-17.0, 5.2, -0.18], [20.0, 37.0, 0.36], { tint: ROAD_OCHRE });
  // Outer villa garden earthen ground surrounding the winding lotus pond
  block('earthRoad', [-38.0, -9.8, -0.18], [28.0, 8.2, 0.36], { tint: [0.64, 0.58, 0.46] });
  block('earthRoad', [-38.0, 19.6, -0.18], [28.0, 8.2, 0.36], { tint: [0.64, 0.58, 0.46] });
  block('earthRoad', [-49.5, 5.2, -0.18], [9.5, 37.0, 0.36], { tint: [0.62, 0.56, 0.44] });

  // ---- Four Authentic Six Dynasties Ward Houses lining White Tiger Ward Alley (x = -24 .. -9)
  // South row (facing North toward alley y = 2.0)
  within([-12.5, -4.6, 0], { angle: Math.PI }, () => {
    wardHouse(6.6, 4.6, { thatch: false, height: 3.15, seed: 601, porch: true, tint: RAMMED_WARM, postMat: 'cinnabar', postTint: CINNABAR_DK });
  });
  within([-20.2, -4.6, 0], { angle: Math.PI }, () => {
    wardHouse(6.4, 4.4, { thatch: true, height: 2.90, seed: 602, porch: true, tint: RAMMED_OCHRE });
  });
  // North row (facing South toward alley y = 2.0)
  within([-12.8, 8.8, 0], {}, () => {
    wardHouse(6.8, 4.8, { thatch: false, height: 3.25, seed: 603, porch: true, tint: RAMMED_PALE, postMat: 'cinnabar', postTint: CINNABAR_DK });
  });
  within([-20.4, 8.6, 0], {}, () => {
    wardHouse(6.2, 4.4, { thatch: false, height: 3.05, seed: 604, porch: true, tint: RAMMED_WARM });
  });
  // Low rammed-earth yard dividing walls & everyday ancient props (water jars, timber bench)
  rammedWall(-25.0, -8.5, -1.6, 0, 1.55, 0.42, 0.34, { coping: true, tieBeams: false, tint: RAMMED_OCHRE });
  rammedWall(-25.0, -8.5, 5.4, 0, 1.55, 0.42, 0.34, { coping: true, tieBeams: false, tint: RAMMED_WARM });
  celadonJar(-11.2, -0.9, 0, { scale: 0.92 });
  celadonJar(-18.5, 4.6, 0, { scale: 0.85 });

  // Bamboo-and-Cedar Garden Wicket Gate (竹门) separating Ward Alley from Aristocrat Villa (x = -25.8, y = 2.0)
  within([-25.8, 2.0, 0], { angle: Math.PI / 2 }, () => {
    // Low garden wall wings
    rammedWall(-8.5, -1.8, 0, 0, 2.55, 0.56, 0.42, { coping: true, tieBeams: false, tint: RAMMED_PALE });
    rammedWall(1.8, 12.0, 0, 0, 2.55, 0.56, 0.42, { coping: true, tieBeams: false, tint: RAMMED_PALE });
    // Elegant thatched garden gateway hood (柴门 / 竹门)
    for (const sx of [-1.65, 1.65]) {
      tube('timber', [sx, 0, 0], [sx, 0, 3.15], 0.12, { sides: 8, tint: CEDAR_DARK });
    }
    block('timber', [0, 0, 3.05], [3.8, 0.22, 0.20], { tint: CEDAR_DARK });
    thatchGableRoof(3.5, 1.65, 3.18, 0.92, { overX: 0.45, overY: 0.48, tint: THATCH_GOLD });
  });

  // ---- Winding Lotus Stream Pond (曲水, x = -45.5 .. -26.5, y = -6.2 .. 15.8, water at VILLA_WATER = -0.56)
  block('mud', [-36.0, 4.8, -1.42], [20.0, 23.0, 0.35], { tint: [0.20, 0.25, 0.18] });
  // Natural mossy garden stone clusters lining the winding pond bank (organic multi-rock clusters, never cubes!)
  reseed(707);
  const bankPts = [
    [-27.0, -5.2], [-31.0, -5.6], [-36.0, -5.5], [-41.5, -5.2], [-44.8, -3.0],
    [-45.0, 2.5], [-44.8, 9.0], [-44.0, 14.8], [-39.0, 15.5], [-33.0, 15.2],
    [-28.0, 14.2], [-27.0, 9.5], [-27.0, -1.2]
  ];
  for (const [bx, by] of bankPts) {
    for (let k = 0; k < 2; k++) {
      const ox = bx + (k ? U(-0.7, 0.7) : 0), oy = by + (k ? U(-0.7, 0.7) : 0);
      const r0 = U(0.45, 0.85), h = U(0.42, 0.92);
      tube('stone', [ox, oy, -0.78], [ox + U(-0.18, 0.18), oy + U(-0.18, 0.18), -0.78 + h], r0, {
        r1: r0 * U(0.35, 0.65), sides: 7, tint: [0.46, 0.49, 0.42]
      });
    }
    tuft(bx + U(-0.5, 0.5), by + U(-0.5, 0.5), -0.15, U(0.32, 0.55), 6);
  }
  // Shoreline marsh reeds inside the villa lotus pond corners
  for (const [rx, ry] of [[-28.5, -4.2], [-43.2, -3.2], [-43.5, 13.5], [-29.0, 13.2]]) {
    reedClump(rx, ry, VILLA_WATER - 0.1, { count: 9, height: 1.55, seed: Math.round(Math.abs(rx * 13 + ry * 7)) });
  }
  // Floating lotus pads, pale pink blooms & drifting celadon wine ear-cups (曲水流觞!)
  const lotusPts = [
    [-29.5, -1.8], [-32.2, -2.5], [-35.8, -1.5], [-39.5, -0.8], [-41.2, 2.0],
    [-31.0, 11.8], [-34.5, 13.2], [-40.2, 12.6], [-29.2, 7.6], [-32.0, 1.2],
    [-30.2, 3.8], [-33.5, -0.6], [-37.8, -2.2]
  ];
  lotusPts.forEach(([lx, ly], i) => {
    lotusPad(lx, ly, VILLA_WATER + 0.02, U(0.32, 0.46), 750 + i * 3);
    lotusPad(lx + 0.52, ly - 0.36, VILLA_WATER + 0.02, U(0.24, 0.38), 780 + i * 3);
    if (i % 2 === 0) lotusBloom(lx + 0.18, ly + 0.18, VILLA_WATER + 0.03, 790 + i);
  });
  // Drifting lacquered/celadon winged wine cups (羽觞) on lotus trays!
  for (const [wx, wy] of [[-30.6, 0.4], [-33.2, 1.5], [-35.8, 0.6]]) {
    tube('lacquer', [wx, wy, VILLA_WATER + 0.01], [wx, wy, VILLA_WATER + 0.06], 0.16, { r1: 0.18, sides: 10, tint: CINNABAR });
    tube('celadon', [wx, wy, VILLA_WATER + 0.04], [wx, wy, VILLA_WATER + 0.12], 0.07, { r1: 0.09, sides: 8, tint: CELADON });
  }

  // ---- Zigzag Timber Garden Bridge (曲桥, solid double-sided plank deck + stringers!)
  const bridgeSegs = [
    [-25.8, 2.0, 0.04], [-28.8, 2.2, 0.46], [-32.4, 5.2, 0.88]
  ];
  for (let i = 0; i < bridgeSegs.length - 1; i++) {
    const a = bridgeSegs[i], b = bridgeSegs[i + 1];
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
    const nx = -dy / len, ny = dx / len, hw = 0.96;
    // Solid double-sided plank deck surface + dark side stringer beams
    skin('board', (u, v) => {
      const s = (u - 0.5) * 2 * hw;
      return [mix(a[0], b[0], v) + nx * s, mix(a[1], b[1], v) + ny * s, mix(a[2], b[2], v)];
    }, 3, 6, { uv: (u, v) => [u * 1.4, v * len * 0.8], tint: CEDAR_RAW, both: true });
    for (const s of [-hw, hw]) {
      beam([a[0] + nx * s, a[1] + ny * s, a[2] - 0.07], [b[0] + nx * s, b[1] + ny * s, b[2] - 0.07], 0.12, 0.14, { mat: 'timber', tint: CEDAR_DARK });
    }
    // Support pilings down into pond
    for (const f of [0.25, 0.75]) {
      const px = mix(a[0], b[0], f), py = mix(a[1], b[1], f), pz = mix(a[2], b[2], f);
      tube('timber', [px + nx * 0.74, py + ny * 0.74, -1.4], [px + nx * 0.74, py + ny * 0.74, pz - 0.05], 0.09, { sides: 7, tint: CEDAR_DARK });
      tube('timber', [px - nx * 0.74, py - ny * 0.74, -1.4], [px - nx * 0.74, py - ny * 0.74, pz - 0.05], 0.09, { sides: 7, tint: CEDAR_DARK });
    }
    // Low cinnabar timber handrail along both edges of zigzag bridge
    for (const s of [-0.88, 0.88]) {
      beam([a[0] + nx * s, a[1] + ny * s, a[2] + 0.72], [b[0] + nx * s, b[1] + ny * s, b[2] + 0.72], 0.08, 0.07, { mat: 'cinnabar', tint: CINNABAR });
      for (const f of [0, 0.5, 1]) {
        const px = mix(a[0], b[0], f) + nx * s, py = mix(a[1], b[1], f) + ny * s, pz = mix(a[2], b[2], f);
        block('cinnabar', [px, py, pz + 0.38], [0.09, 0.09, 0.78], { tint: CINNABAR_DK });
      }
    }
  }

  // ---- HERO LANDMARK: Raised Open-Colonnade Bamboo-Grove Villa Pavilion (水榭别院 — ancestor of Midnight Manor!)
  within([-37.2, 7.2, 0.88], {}, () => {
    const vw = 8.6, vd = 6.6, vh = 3.55;
    // Driven timber piling stilt substructure standing in the lotus pond
    for (const sx of [-4.0, -1.35, 1.35, 4.0]) for (const sy of [-3.0, 0, 3.0]) {
      tube('timber', [sx, sy, -2.25], [sx, sy, 0.02], 0.14, { sides: 8, tint: CEDAR_DARK });
    }
    // Raised timber veranda platform deck
    block('timber', [0, 0, -0.14], [vw + 1.0, vd + 1.0, 0.22], { tint: CEDAR_DARK });
    block('board', [0, 0, 0.02], [vw + 0.8, vd + 0.8, 0.10], { tint: CEDAR_RAW });

    // Wrap-around cinnabar goulan railings (open on East side where zigzag bridge arrives)
    const rx = vw / 2 + 0.28, ry = vd / 2 + 0.28;
    goulanRail([-rx, -ry], [rx, -ry], 0.06, { h: 0.78, span: 1.75 });
    goulanRail([-rx, ry], [rx, ry], 0.06, { h: 0.78, span: 1.75 });
    goulanRail([-rx, -ry], [-rx, ry], 0.06, { h: 0.78, span: 1.75 });
    goulanRail([rx, 0.5], [rx, ry], 0.06, { h: 0.78, span: 1.6 });

    // Open-colonnade cinnabar columns + yidouSansheng + renzigong (airy Six Dynasties scholar pavilion!)
    const colXs = [-3.9, -1.3, 1.3, 3.9];
    const colYs = [-2.9, 2.9];
    for (const cx of colXs) for (const cy of colYs) {
      tube('cinnabar', [cx, cy, 0.06], [cx, cy, vh], 0.16, { sides: 10, tint: CINNABAR });
      yidouSansheng(cx, cy, vh - 0.18, { scale: 0.82 });
    }
    for (let i = 0; i < colXs.length - 1; i++) {
      const mx = (colXs[i] + colXs[i + 1]) / 2;
      renzigong(mx, -2.9, vh - 0.26, { span: 0.88, h: 0.40, axis: 'x' });
      renzigong(mx, 2.9, vh - 0.26, { span: 0.88, h: 0.40, axis: 'x' });
    }
    // Side renzigong
    renzigong(-3.9, 0, vh - 0.26, { span: 1.15, h: 0.42, axis: 'y' });
    renzigong(3.9, 0, vh - 0.26, { span: 1.15, h: 0.42, axis: 'y' });
    // Architrave ring
    block('cinnabar', [0, -2.9, vh + 0.12], [vw + 0.2, 0.20, 0.22], { tint: CINNABAR_DK });
    block('cinnabar', [0, 2.9, vh + 0.12], [vw + 0.2, 0.20, 0.22], { tint: CINNABAR_DK });
    block('cinnabar', [-3.9, 0, vh + 0.12], [0.20, vd - 0.2, 0.22], { tint: CINNABAR_DK });
    block('cinnabar', [3.9, 0, vh + 0.12], [0.20, vd - 0.2, 0.22], { tint: CINNABAR_DK });

    // Deep overhanging Six Dynasties straight hip roof + proud owl-tail finials + wind-bells
    straightHipRoof(vw, vd, vh + 0.22, 2.05, { overX: 1.35, overY: 1.25, ridgeRatio: 0.42, chiweiScale: 0.92, bells: true });

    // ---- Six Dynasties Floor-Mat Living Interior (席地而坐 — zero tall Qing chairs!)
    // 4-Panel Painted Mineral-Pigment Folding Screen (竹林清叙屏风) angled gently toward bridge approach
    villaFoldingScreen(-0.3, 1.55, 0.06, { yaw: -0.32, mat: 'screen' });
    // Low lacquered scholar couch (漆木大榻) in front of the screen
    lowCouch(-0.35, 0.52, 0.06, { w: 2.35, d: 1.20, yaw: -0.18 });
    // Low lacquered wine table (漆案) with celadon ewer, winged cups, bamboo slips & hill-censer
    lowWineTable(-0.15, -0.88, 0.06, { w: 1.45, d: 0.74, yaw: -0.10 });
    // Second woven floor reed mat & low reading desk (凭几) to east
    block('thatch', [2.15, -0.55, 0.08], [1.45, 1.25, 0.03], { tint: THATCH_GOLD });
    // Tall bronze branched oil-lamp stand (连枝灯) beside the couch
    tube('bronze', [-2.05, 0.45, 0.06], [-2.05, 0.45, 1.48], 0.045, { r1: 0.03, sides: 8, tint: BRONZE_OLD });
    tube('bronze', [-2.05, 0.45, 0.06], [-2.05, 0.45, 0.16], 0.26, { r1: 0.12, sides: 10, tint: BRONZE_OLD });
    tube('bronze', [-2.05, 0.45, 1.46], [-2.05, 0.45, 1.56], 0.16, { r1: 0.20, sides: 10, tint: GOLD_AGED });
    tube('flame', [-2.05, 0.45, 1.56], [-2.05, 0.45, 1.78], 0.06, { r1: 0.015, sides: 8, tint: [1.0, 0.74, 0.30] });
  });

  // ---- Dense Wild Bamboo Groves (竹林) & Garden Pines framing the Aristocrat Villa
  const bambooSpots = [
    [-46.2, 12.5, 6.8], [-46.8, 5.2, 7.2], [-46.0, -2.5, 6.4], [-41.8, -7.8, 6.2],
    [-35.0, -8.2, 5.8], [-29.0, -7.8, 6.0], [-42.2, 17.5, 7.0], [-34.0, 17.8, 6.8],
    [-28.5, 16.5, 6.4], [-48.2, 9.0, 7.4]
  ];
  bambooSpots.forEach(([bx, by, h], i) => {
    within([bx, by, 0], {}, () => bambooClump(h, 801 + i * 11));
  });
  within([-46.5, 16.5, 0], {}, () => cypress(8.6, 851, { ribbons: false }));
  within([-29.8, -7.0, 0], {}, () => ancientWillow(7.2, 852));
}

// ============================================================================
// 360° HORIZON CLOSURE (back: true — exterior ground bands NEVER covering river or villa pond!)
// ============================================================================
export function perimeterClosure() {
  // Split exterior earth aprons so BOTH South River (y=-41.5..-26.5) AND Villa Lotus Pond (x=-46..-26, y=-7..16) stay 100% open water!
  block('mud', [0, 78, -0.35], [240, 62, 0.4], { tint: [0.54, 0.50, 0.38] });     // Far North (y = 47..109)
  block('mud', [0, -74, -0.35], [240, 56, 0.4], { tint: [0.48, 0.46, 0.36] });    // Far South (y = -102..-46)
  block('mud', [86, 12, -0.35], [78, 76, 0.4], { tint: [0.54, 0.50, 0.38] });     // Far East (x = 47..125, y = -26..50)
  block('mud', [-88, 12, -0.35], [76, 76, 0.4], { tint: [0.54, 0.50, 0.38] });    // Far West (x = -126..-50, y = -26..50)
  // Fill inside NW/NE outer city corners around Market (y = 23..48, x outside [-24, 24])
  block('mud', [-37, 36, -0.35], [27, 26, 0.4], { tint: [0.58, 0.53, 0.41] });
  block('mud', [37, 36, -0.35], [27, 26, 0.4], { tint: [0.58, 0.53, 0.41] });
  // Distant river channel bed continuing far East and West
  block('mud', [0, -34, -2.4], [240, 18.0, 0.3], { tint: [0.28, 0.27, 0.21] });

  // Outer rammed-earth city walls continuing East/West/North to enclose the ancient town
  rammedWall(-96, -56, -15.5, 0, 5.4, 4.4, 2.7, { coping: false, tieBeams: false, tint: RAMMED_OCHRE });
  rammedWall(56, 96, -15.5, 0, 5.4, 4.4, 2.7, { coping: false, tieBeams: false, tint: RAMMED_OCHRE });
  rammedWall(-68, 68, 62.0, 0, 5.2, 4.2, 2.6, { coping: false, tieBeams: false, tint: RAMMED_WARM });
  within([-62.0, 23.0, 0], { angle: Math.PI / 2 }, () => {
    rammedWall(-39, 39, 0, 0, 5.2, 4.2, 2.6, { coping: false, tieBeams: false, tint: RAMMED_OCHRE });
  });
  within([62.0, 23.0, 0], { angle: Math.PI / 2 }, () => {
    rammedWall(-39, 39, 0, 0, 5.2, 4.2, 2.6, { coping: false, tieBeams: false, tint: RAMMED_OCHRE });
  });

  // Distant simplified ward roof silhouettes (north-east, north-west, south-bank hamlets)
  const distantHouses = [
    [-46, 36, 9, 5, false], [-34, 40, 8, 5, false], [-44, 48, 10, 5.5, false],
    [34, 34, 9, 5, false], [46, 38, 8.5, 5, false], [38, 48, 10, 5.5, false],
    [-34, -48, 7.5, 4.5, true], [-22, -52, 8.0, 4.5, true], [24, -50, 7.5, 4.5, true], [38, -48, 8.0, 4.5, true],
    [-54, -24, 7.0, 4.4, true], [52, -24, 7.0, 4.4, true]
  ];
  distantHouses.forEach(([hx, hy, hw, hd, thatch], i) => {
    within([hx, hy, 0], { angle: (i % 3 - 1) * 0.08 }, () => {
      block('rammed', [0, 0, 1.45], [hw, hd, 2.9], { tint: RAMMED_OCHRE });
      if (thatch) {
        thatchGableRoof(hw, hd, 2.92, 1.75, { overX: 0.45, overY: 0.5, tint: THATCH_OLD });
      } else {
        straightGableRoof(hw, hd, 2.92, 1.55, { overX: 0.45, overY: 0.5, chiweiScale: 0 });
      }
    });
  });

  // Smooth rolling misty Jiangnan distant mountain ridges (zero sharp pyramid cones!)
  const ridgeStrip = (x0, x1, y0, y1, depth, amp, freq, phase, tint) => {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
    const nx = -dy / len, ny = dx / len;
    skin('mud', (u, v) => {
      const bx = mix(x0, x1, u), by = mix(y0, y1, u);
      const profile = Math.sin(v * Math.PI); // 0 at front/back edges, 1 along crest
      const endFade = Math.sin(u * Math.PI);
      const wave = 0.55 + 0.28 * Math.sin(u * freq + phase) + 0.17 * Math.cos(u * freq * 1.9 - phase * 0.7);
      const h = amp * profile * profile * Math.pow(endFade, 0.35) * wave;
      return [bx + nx * (v - 0.5) * depth, by + ny * (v - 0.5) * depth, -0.5 + h];
    }, 28, 7, { tint, both: true });
  };
  // Layered North Jiangnan mountain range (mid + far misty peaks)
  ridgeStrip(-135, 135, 92, 92, 34, 14.5, 9.5, 0.6, [0.42, 0.49, 0.43]);
  ridgeStrip(-145, 145, 114, 114, 42, 21.0, 7.2, 2.1, [0.48, 0.55, 0.52]);
  // Subtle East, West & South distant hills
  ridgeStrip(112, 112, -90, 105, 34, 13.0, 8.0, 1.4, [0.44, 0.50, 0.45]);
  ridgeStrip(-112, -112, -90, 105, 34, 13.0, 8.5, 3.0, [0.44, 0.50, 0.45]);
  ridgeStrip(-130, 130, -96, -96, 32, 10.5, 8.2, 0.9, [0.44, 0.50, 0.44]);
}
