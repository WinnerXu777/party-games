// Five-zone monumental layout for Qin Dynasty Imperial Prefecture Town (大秦郡城 · 驰道水驿, ~215 BCE).
// Zones (seamlessly walkable across 144 x 116 m):
//  1. South Qin Canal Grain Wharf, Stone-Pier Imperial Highway Bridge & Signal Beacon Tower (秦漕运码头与烽火台)
//  2. Sheer 6.6 m Rammed-Earth Fortress Wall, Bastion Gate (大秦郡门), Watchtowers & Towering Black "秦" Banners
//  3. Standardized Qin Imperial Highway (秦驰道 · 车同轨) with Pines, Small-Seal Steles & Weights/Measures Monument
//  4. Colossal Stepped Xianyang-Style High-Platform Prefecture Palace (大秦郡守高台署 · 重檐大殿)
//  5. West Qin Garrison Armory (秦军武库 · 铜车马安车 · 戟架) & East Imperial Courier Relay Station (大秦驿站)
import {
  WATER,
  QIN_BLACK, QIN_SLATE, QIN_OXBLOOD, QIN_EARTH, QIN_EARTH_D, QIN_ROAD,
  QIN_STONE, QIN_STONE_D, QIN_TIMBER, QIN_CEDAR, QIN_BRONZE, QIN_GOLD, QIN_BURLAP, QIN_BURLAP_D,
  block, beam, tube, skin, within, tuft, cloth,
  reseed, rnd, U, clamp, mix,
  splineTube, contactAO, quad, cypress,
  qinFortressWall, qinImperialRoof, qinBracket, qinWindow, qinBanner,
  qinStele, qinImperialChariot, qinHalberdRack, qinBeaconTower, qinFireBrazier
} from './qin-kit.js';

export { WATER };

// Smooth walkable elevation (Qin Stone-Pier Highway Bridge + Twin Symmetrical Palace Ceremonial Staircases)
export function deckZ(x, y) {
  // South Qin Highway Bridge (x in [-4.5, 4.5], y in [-42, -25])
  if (Math.abs(x) <= 4.6 && y >= -42.2 && y <= -24.8) {
    const t = clamp((y - -42.0) / 17.0, 0, 1);
    return Math.sin(t * Math.PI) * 0.78;
  }
  // Twin Symmetrical Palace Grand Staircases (x in [-9.2, -3.6] and [3.6, 9.2], y in [14.2, 23.5])
  if ((Math.abs(x) >= 3.4 && Math.abs(x) <= 9.5) && y >= 14.0 && y <= 23.8) {
    return clamp((y - 14.2) / 9.25, 0, 1) * 5.20;
  }
  // Palace High-Platform Upper Terrace (x in [-16, 16], y in [23.3, 37.5])
  if (Math.abs(x) <= 16.5 && y >= 23.3 && y <= 37.5) {
    return 5.20;
  }
  return 0;
}

export const WAYS = [
  [-24, -48, 24, -41.2],   // South highway approach
  [-4.4, -42.5, 4.4, -24], // Qin Stone-Pier Highway Bridge
  [-42, -25.8, 42, -18.5], // North grain wharf & fortress forecourt
  [-4.2, -19.5, 4.2, -11], // Fortress gate tunnel
  [-9.5, -13.0, 9.5, 14.8],// Qin Imperial Highway (秦驰道) & Central Square
  [-38, -10.5, 36, 14.8],  // West Garrison Armory & East Courier Station yards
  [-9.2, 14.0, -3.6, 24.0],// West Palace Staircase
  [3.6, 14.0, 9.2, 24.0],  // East Palace Staircase
  [-15.5, 23.2, 15.5, 36.5]// High-Platform Palace Terrace
];

export const THINGS = [
  [-58, -18.6, -4.4, -12.8],
  [4.4, -18.6, 58, -12.8],
  [-3.2, 3.2, 3.2, 9.2],     // Weights & Measures Banliang Coin Monument
  [-3.4, 14.2, 3.4, 23.6],   // Central Palace Danbi relief ramp
  [22.5, -26.5, 29.5, -19.5],// East River Signal Beacon Tower
  [-26.5, 1.5, -21.0, 8.0]   // Armory Imperial Chariot
];

export const PLACES = [
  { name: 'Qin Gate & Banners (大秦郡门)', at: [6.8, -37.8, 2.45], yaw: -0.20, pitch: 0.10, hint: 'Imperial Black (尚黑) Qin fortress gate, crenellated rammed-earth ramparts, towering 秦 war banners & Signal Beacon Tower' },
  { name: 'Imperial Highway (秦驰道 · 车同轨)', at: [-2.2, -9.2, 1.95], yaw: 0.08, pitch: 0.08, hint: 'Standardized-gauge Qin highway with twin chariot wheel-ruts, dark pines, Small-Seal steles & Banliang Coin monument' },
  { name: 'High-Platform Palace (大秦郡署高台)', at: [0.0, 9.8, 2.25], yaw: 0.0, pitch: 0.24, hint: 'Xianyang-style stepped 5.2 m rammed-earth palace platform, twin stone staircases, central relief ramp & double-eave hall' },
  { name: 'Garrison Armory (秦军武库 · 铜车马)', at: [-14.2, -1.5, 1.95], yaw: -1.18, pitch: 0.02, hint: 'Qin canopied imperial bronze chariot (华盖安车), standardized bronze halberd racks & garrison bastion' },
  { name: 'Courier Station (大秦驿站)', at: [13.5, -1.2, 1.95], yaw: 1.15, pitch: 0.04, hint: 'Standardized Qin imperial courier relay station (秦驿), bamboo-slip dispatch racks & highway supply cart' },
  { name: 'Beacon & Wharf (烽火台 · 漕运)', at: [11.2, -36.8, 2.55], yaw: 0.65, pitch: 0.27, hint: 'Tall rammed-earth wolf-dung Signal Beacon Tower (烽火台) with roaring summit fire overlooking Qin imperial grain barges' },
  { name: 'Bird’s-Eye (大秦郡城俯瞰)', at: [-44.0, -48.0, 34.0], yaw: 0.64, pitch: -0.46, hint: 'Strict imperial symmetry of the ~215 BCE Qin Dynasty prefecture city & Imperial Highway' }
];

export const LAMPS = [
  { at: [-6.4, -21.2, 2.45], color: 0xff822c, power: 16, dist: 16, flicker: 0.24 }, // West gate cauldron
  { at: [6.4, -21.2, 2.45], color: 0xff822c, power: 16, dist: 16, flicker: 0.24 },  // East gate cauldron
  { at: [0.0, -15.6, 4.4], color: 0xff9840, power: 12, dist: 14, flicker: 0.14 },   // Gate bastion tunnel
  { at: [26.0, -23.0, 11.8], color: 0xff6e1c, power: 24, dist: 26, flicker: 0.30 }, // Signal Beacon Tower roaring fire!
  { at: [-6.2, 13.2, 2.3], color: 0xff8c34, power: 14, dist: 15, flicker: 0.18 },   // Palace west stair cauldron
  { at: [6.2, 13.2, 2.3], color: 0xff8c34, power: 14, dist: 15, flicker: 0.18 },    // Palace east stair cauldron
  { at: [0.0, 29.0, 8.2], color: 0xffa84c, power: 20, dist: 22, flicker: 0.12 },    // High-Platform Palace grand hall
  { at: [-24.0, 4.5, 2.6], color: 0xff963c, power: 12, dist: 14, flicker: 0.16 },   // Armory chariot court
  { at: [24.0, 4.5, 2.6], color: 0xff963c, power: 12, dist: 14, flicker: 0.16 }     // Courier station court
];

// Animated Qin Imperial Grain Barges (秦漕船)
export const BOATS = [
  { x: -16.5, y: -30.5, yaw: 0.05, length: 8.6, width: 2.30, phase: 0.3 },
  { x: 16.0, y: -30.8, yaw: Math.PI - 0.05, length: 8.4, width: 2.25, phase: 2.0 },
  { x: -31.0, y: -35.8, yaw: -0.04, length: 8.2, width: 2.20, phase: 3.7 }
];

export const SMOKES = [
  [26.0, -23.0, 11.9, 1.85], // Roaring Signal Beacon Tower wolf-dung smoke column!
  [-6.4, -21.2, 2.45, 0.78],
  [6.4, -21.2, 2.45, 0.78]
];

// ============================================================================
// ZONE 1: Qin Canal Grain Wharf, Stone-Pier Highway Bridge & Signal Beacon Tower
// ============================================================================
export function wharfAndBridge() {
  // Silty canal river bed
  block('mud', [0, -33.5, -2.35], [230, 18.0, 0.4], { tint: [0.28, 0.28, 0.24] });
  // South Highway Approach Bank (y = -52 .. -41.5) — full-horizon width
  block('highway', [0, -47.0, -0.18], [220, 12.0, 0.36], { tint: QIN_ROAD });
  block('stone', [0, -41.6, -0.58], [220, 0.85, 1.35], { tint: QIN_STONE_D }); // Severe straight granite quay wall!
  // North Grain Wharf & Fortress Forecourt (y = -25.8 .. -15.5) — full-horizon width
  block('highway', [0, -20.6, -0.18], [220, 10.6, 0.36], { tint: QIN_ROAD });
  block('stone', [0, -25.8, -0.58], [220, 0.85, 1.35], { tint: QIN_STONE_D });
  // Standardized twin stone chariot wheel-ruts continuing along south approach road!
  for (const sx of [-1.20, 1.20]) {
    block('stone', [sx, -46.5, 0.015], [0.55, 10.0, 0.04], { tint: QIN_STONE });
  }

  // ---- Heavy Qin Stone-Pier Imperial Highway Bridge (秦石墩木梁桥, x = -4.5 .. 4.5, y = -42 .. -25.2)
  const bw = 8.4, bN = 16;
  for (let bi = 1; bi <= 4; bi++) {
    const by = mix(-40.8, -26.2, bi / 5);
    const bz = deckZ(0, by) - 0.16;
    // Massive dressed-granite cutwater bridge piers (秦石桥墩)
    for (const px of [-3.4, 0, 3.4]) {
      block('stone', [px, by, (-2.1 + bz) / 2], [1.25, 1.85, bz + 2.1], { tint: QIN_STONE_D, r: 0.03 });
    }
    block('obsidian', [0, by, bz - 0.06], [bw + 0.4, 0.42, 0.34], { tint: QIN_BLACK });
  }
  skin('board', (u, v) => {
    const x = mix(-bw / 2, bw / 2, u), y = mix(-42.0, -25.2, v);
    return [x, y, deckZ(0, y)];
  }, 6, bN, { uv: (u, v) => [u * 3.8, v * 12.0], tint: QIN_TIMBER, both: true });
  // Severe obsidian-black & oxblood-trimmed imperial bridge parapet rails
  for (const sx of [-bw / 2 + 0.16, bw / 2 - 0.16]) {
    for (let i = 0; i < 8; i++) {
      const y0 = mix(-41.8, -25.4, i / 8), y1 = mix(-41.8, -25.4, (i + 1) / 8);
      const z0 = deckZ(0, y0), z1 = deckZ(0, y1);
      block('obsidian', [sx, y0, z0 + 0.52], [0.22, 0.22, 1.05], { tint: QIN_BLACK });
      block('bronze', [sx, y0, z0 + 1.08], [0.24, 0.24, 0.12], { tint: QIN_GOLD });
      if (i === 7) {
        block('obsidian', [sx, y1, z1 + 0.52], [0.22, 0.22, 1.05], { tint: QIN_BLACK });
        block('bronze', [sx, y1, z1 + 1.08], [0.24, 0.24, 0.12], { tint: QIN_GOLD });
      }
      beam([sx, y0, z0 + 0.92], [sx, y1, z1 + 0.92], 0.14, 0.12, { mat: 'obsidian', tint: QIN_BLACK });
      beam([sx, y0, z0 + 0.48], [sx, y1, z1 + 0.48], 0.12, 0.10, { mat: 'oxblood', tint: QIN_OXBLOOD });
    }
  }

  // ---- Tall Qin Signal Beacon Tower (大秦烽火台) commanding the East Canal Bank!
  qinBeaconTower(26.0, -23.0, 0);

  // Stacked textured hemp-burlap military grain sacks along the wharf
  for (const [gx, gy] of [[-14.5, -24.0], [-16.2, -23.8], [-18.0, -24.0], [14.5, -24.0], [16.4, -23.8]]) {
    block('burlap', [gx, gy, 0.34], [1.15, 0.78, 0.68], { tint: QIN_BURLAP, r: 0.08 });
    block('burlap', [gx, gy, 0.92], [0.98, 0.66, 0.52], { tint: QIN_BURLAP_D, r: 0.08 });
  }
  // Severe symmetrical Qin pines flanking the south approach bank
  for (const [px, py, s] of [[-13.5, -44.2, 101], [13.5, -44.2, 102], [-25.5, -44.2, 103], [25.5, -44.2, 104]]) {
    within([px, py, 0], {}, () => cypress(8.4, s, { ribbons: false }));
  }
}

// ============================================================================
// ZONE 2: Sheer 6.6 m Qin Fortress Wall, Bastion Gate (大秦郡门) & Black "秦" Banners
// ============================================================================
export function fortressAndGate() {
  // Massive 6.6 m tall battered rammed-earth fortress walls with geometric crenellations!
  qinFortressWall(-58, -4.4, -15.6, 0, 6.6, 5.2, 3.2, { crenels: true });
  qinFortressWall(4.4, 58, -15.6, 0, 6.6, 5.2, 3.2, { crenels: true });

  // Flanking Square Fortified Bastion Watchtowers (角楼 / 敌楼) projecting forward at x = ±15.5!
  for (const sx of [-15.5, 15.5]) {
    within([sx, -16.8, 0], {}, () => {
      // Projecting battered rammed-earth bastion pier
      block('stone', [0, 0, 0.45], [7.6, 7.6, 0.90], { tint: QIN_STONE_D });
      block('rammed', [0, 0, 3.75], [7.0, 7.0, 5.75], { tint: QIN_EARTH });
      block('stone', [0, 0, 6.72], [7.3, 7.3, 0.24], { tint: QIN_STONE_D });
      // Obsidian-black & oxblood watchtower chamber
      const tw = 5.6, th = 3.2, z0 = 6.84;
      block('rammed', [0, 0, z0 + th / 2], [tw - 0.5, tw - 0.5, th], { tint: QIN_EARTH });
      for (const cx of [-2.6, 0, 2.6]) for (const cy of [-2.6, 2.6]) {
        tube('obsidian', [cx, cy, z0], [cx, cy, z0 + th], 0.17, { sides: 8, tint: QIN_BLACK });
        qinBracket(cx, cy, z0 + th - 0.22, { scale: 0.78 });
      }
      qinWindow(0, -tw / 2 + 0.25, z0 + th * 0.5, 1.45, 1.25, { axis: 'x', facing: -1 });
      qinImperialRoof(tw, tw, z0 + th + 0.22, 1.95, { overX: 1.15, overY: 1.15, ridgeRatio: 0.36 });
    });
  }

  // ---- CENTRAL IMPERIAL GATE BASTION (大秦郡门, centered at x = 0, y = -15.6)
  within([0, -15.6, 0], {}, () => {
    const gw = 8.8, gh = 5.0;
    block('stone', [0, 0, 0.02], [gw + 1.0, 6.8, 0.08], { tint: QIN_STONE });
    // Colossal obsidian-black timber gateway piers & heavy cross-lintels
    for (const gy of [-2.8, -1.0, 1.0, 2.8]) {
      for (const sx of [-4.2, 4.2]) {
        tube('obsidian', [sx, gy, 0], [sx, gy, gh + 0.4], 0.28, { sides: 10, tint: QIN_BLACK });
        block('stone', [sx, gy, 0.32], [0.85, 0.85, 0.64], { tint: QIN_STONE_D });
      }
      block('obsidian', [0, gy, gh + 0.25], [gw + 0.8, 0.46, 0.50], { tint: QIN_BLACK });
    }
    block('rammed', [0, 0, 5.95], [gw + 1.2, 4.2, 1.35], { tint: QIN_EARTH });
    // Massive black iron-studded Qin fortress double gates swung open
    for (const sx of [-1, 1]) {
      within([sx * 3.9, -1.8, 0.06], { angle: sx * 1.25 }, () => {
        block('obsidian', [-sx * 1.85, 0, 2.35], [3.70, 0.20, 4.65], { tint: QIN_BLACK, r: 0.015 });
        for (const rz of [0.95, 2.35, 3.75]) {
          block('bronze', [-sx * 1.85, -0.11, rz], [3.45, 0.04, 0.14], { tint: QIN_GOLD });
        }
      });
    }

    // Towering 2-Storey Obsidian-Black & Oxblood Gate Pavilion crowning the 6.6 m wall (z = 6.65 .. 15.8)!
    const hw = 14.8, hd = 6.4, hh = 3.85, z0 = 6.65;
    block('stone', [0, 0, z0 + 0.14], [hw + 1.8, hd + 1.2, 0.28], { tint: QIN_STONE_D });
    block('rammed', [0, 0, z0 + 0.28 + hh / 2], [hw - 1.2, hd - 1.0, hh], { tint: QIN_EARTH });
    const colXs = [-6.8, -4.1, -1.4, 1.4, 4.1, 6.8];
    for (const cx of colXs) for (const cy of [-hd / 2 + 0.28, hd / 2 - 0.28]) {
      tube('obsidian', [cx, cy, z0 + 0.28], [cx, cy, z0 + 0.28 + hh], 0.20, { sides: 10, tint: QIN_BLACK });
      qinBracket(cx, cy, z0 + 0.28 + hh - 0.22, { scale: 0.92 });
    }
    block('oxblood', [0, -hd / 2 + 0.28, z0 + 0.28 + hh + 0.16], [hw + 0.6, 0.30, 0.28], { tint: QIN_OXBLOOD });
    block('oxblood', [0, hd / 2 - 0.28, z0 + 0.28 + hh + 0.16], [hw + 0.6, 0.30, 0.28], { tint: QIN_OXBLOOD });
    // Proud Qin slatted windows on gate hall south face (wall face y = -(hd-1.0)/2 = -2.70)
    for (const wx of [-5.45, -2.75, 0, 2.75, 5.45]) {
      qinWindow(wx, -(hd - 1.0) / 2, z0 + 0.28 + hh * 0.46, 1.42, 1.32, { axis: 'x', facing: -1 });
    }
    // Monumental Obsidian-and-Gold "大秦郡门" Plaque (p0=BL, p1=BR, p2=TR, p3=TL!)
    const pw = 3.2, ph = 1.08, pz = z0 + 0.28 + hh - 0.85;
    block('obsidian', [0, -hd / 2 + 0.02, pz], [pw + 0.22, 0.18, ph + 0.20], { tint: QIN_BLACK, r: 0.02 });
    quad('plaqueGate',
      [-pw / 2, -hd / 2 - 0.08, pz - ph / 2], [pw / 2, -hd / 2 - 0.08, pz - ph / 2],
      [pw / 2, -hd / 2 - 0.08, pz + ph / 2], [-pw / 2, -hd / 2 - 0.08, pz + ph / 2],
      [0, -1, 0], { tint: 1.0 });
    // Severe straight-slope heavy-tiled Qin roof
    qinImperialRoof(hw, hd, z0 + 0.28 + hh + 0.28, 2.85, { overX: 1.55, overY: 1.40, ridgeRatio: 0.50 });
  });

  // ---- Towering Obsidian-Black "秦" Imperial War Standards & Tripod Fire Cauldrons flanking the Gate!
  qinBanner(-9.5, -21.2, 0, { height: 9.8, yaw: 0.08, mat: 'bannerQin' });
  qinBanner(9.5, -21.2, 0, { height: 9.8, yaw: -0.08, mat: 'bannerQin' });
  qinFireBrazier(-6.4, -21.2, 0, { lit: true });
  qinFireBrazier(6.4, -21.2, 0, { lit: true });
}

// ============================================================================
// ZONE 3: Qin Standardized Imperial Highway (秦驰道 · 车同轨) & Weights/Measures Square
// ============================================================================
export function imperialHighway() {
  // Laser-straight Qin Imperial Highway & Central Imperial Square (x = -40 .. 40, y = -13 .. 44)
  block('highway', [0, 15.5, -0.18], [84.0, 58.0, 0.36], { tint: QIN_ROAD });
  // Raised dressed-granite highway curbs framing the 13 m wide Imperial Highway (x = ±6.5, y = -12.8 .. 15.5)
  for (const sx of [-6.6, 6.6]) {
    block('stone', [sx, 1.5, 0.12], [0.55, 28.0, 0.28], { tint: QIN_STONE_D });
  }
  // Exact standardized Qin chariot axle-gauge stone wheel tracks (车同轨 — 2.4 m wide gauge!)
  for (const sx of [-1.20, 1.20]) {
    block('stone', [sx, -4.5, 0.015], [0.58, 16.0, 0.04], { tint: QIN_STONE });
  }
  // Symmetrical rows of dark Qin Imperial Highway Pines (驰道青松 every 9 m!)
  for (const py of [-9.5, -0.5, 8.5]) {
    within([-8.4, py, 0], {}, () => cypress(8.2, 210 + Math.round(py * 2), { ribbons: false }));
    within([8.4, py, 0], {}, () => cypress(8.2, 240 + Math.round(py * 2), { ribbons: false }));
  }
  // Paired Qin Small-Seal Script Imperial Edict Steles (秦小篆刻石 — 书同文!) flanking the highway!
  qinStele(-5.4, -3.5, 0, { yaw: 0.42, mat: 'steleQin' });
  qinStele(5.4, -3.5, 0, { yaw: -0.42, mat: 'steleQin' });

  // ---- Central Square Monument: Qin Standardized Weights, Measures & Banliang Coin (统一度量衡 · 半两钱台, at 0, 6.2)
  within([0, 6.2, 0], {}, () => {
    contactAO(0, 0, 0.02, 3.6, 3.6, 0.48);
    // Two-tier square obsidian-and-granite altar plinth
    block('stone', [0, 0, 0.30], [5.4, 5.4, 0.60], { tint: QIN_STONE_D, r: 0.02 });
    block('stone', [0, 0, 0.78], [4.2, 4.2, 0.36], { tint: QIN_STONE, r: 0.02 });
    // Iconic Giant Circular-with-Square-Hole Qin Banliang Bronze Coin Monument (大秦半两钱碑!)
    const coinZ = 2.45;
    for (let i = 0; i < 16; i++) {
      const a0 = (i / 16) * Math.PI * 2, a1 = ((i + 1) / 16) * Math.PI * 2;
      const am = (a0 + a1) / 2, rMid = 1.05;
      block('bronze', [Math.cos(am) * rMid, 0, coinZ + Math.sin(am) * rMid], [0.46, 0.24, 0.46], {
        R: [[Math.cos(am), 0, Math.sin(am)], [0, 1, 0], [-Math.sin(am), 0, Math.cos(am)]],
        tint: QIN_GOLD, r: 0.02
      });
    }
    // Inner bronze rim framing the signature square center hole (外圆内方!)
    block('bronze', [0, 0, coinZ + 0.56], [1.18, 0.28, 0.14], { tint: QIN_BRONZE });
    block('bronze', [0, 0, coinZ - 0.56], [1.18, 0.28, 0.14], { tint: QIN_BRONZE });
    block('bronze', [-0.56, 0, coinZ], [0.14, 0.28, 1.18], { tint: QIN_BRONZE });
    block('bronze', [0.56, 0, coinZ], [0.14, 0.28, 1.18], { tint: QIN_BRONZE });
    // Bronze support saddle holding coin upright
    block('obsidian', [0, 0, 1.15], [1.65, 0.55, 0.42], { tint: QIN_BLACK });
    // Flanking Imperial Bronze Standard Measuring Vessels (秦商鞅方升 / 权量器)
    block('bronze', [-1.65, -1.25, 1.18], [0.68, 0.48, 0.44], { tint: QIN_GOLD, r: 0.02 });
    tube('bronze', [1.65, -1.25, 0.96], [1.65, -1.25, 1.48], 0.34, { r1: 0.26, sides: 12, tint: QIN_GOLD });
  });
}

// ============================================================================
// ZONE 4: Colossal Stepped Xianyang-Style High-Platform Prefecture Palace (大秦郡守高台署)
// ============================================================================
export function highPlatformPalace() {
  within([0, 31.0, 0], {}, () => {
    contactAO(0, 0, 0.02, 22.0, 14.0, 0.52);
    // Helper for colossal battered Qin palace platform tiers (咸阳宫式高台!)
    const tier = (w, d, z0, h, batter = 0.85) => {
      const hw0 = w / 2, hd0 = d / 2, hw1 = hw0 - batter, hd1 = hd0 - batter;
      skin('rammed', (u, v) => [mix(-hw0, hw0, u) * mix(1, hw1 / hw0, v), -mix(hd0, hd1, v), z0 + v * h], 12, 4, {
        uv: (u, v) => [u * w * 0.35, v * h * 0.42], tint: QIN_EARTH, flip: false
      });
      skin('rammed', (u, v) => [mix(-hw0, hw0, u) * mix(1, hw1 / hw0, v), mix(hd0, hd1, v), z0 + v * h], 12, 4, {
        uv: (u, v) => [u * w * 0.35, v * h * 0.42], tint: QIN_EARTH, flip: true
      });
      skin('rammed', (u, v) => [-mix(hw0, hw1, v), mix(-hd0, hd0, u) * mix(1, hd1 / hd0, v), z0 + v * h], 8, 4, {
        uv: (u, v) => [u * d * 0.35, v * h * 0.42], tint: QIN_EARTH_D, flip: true
      });
      skin('rammed', (u, v) => [mix(hw0, hw1, v), mix(-hd0, hd0, u) * mix(1, hd1 / hd0, v), z0 + v * h], 8, 4, {
        uv: (u, v) => [u * d * 0.35, v * h * 0.42], tint: QIN_EARTH_D, flip: false
      });
      block('stone', [0, 0, z0 + h - 0.08], [hw1 * 2 + 0.3, hd1 * 2 + 0.3, 0.16], { tint: QIN_STONE_D });
    };

    tier(36.0, 21.0, 0.0, 2.8, 0.95);  // Lower colossal tier: z = 0 .. 2.8
    tier(31.2, 16.8, 2.8, 2.4, 0.75);  // Upper colossal tier: z = 2.8 .. 5.2

    // ---- Twin Symmetrical Flanking Ceremonial Stone Staircases (双御阶) + Central Sloped Relief Ramp (丹陛)!
    // Reach z = 5.20 flush with tier 2 south crest at y = -7.55 (no rammed-earth lip protruding across top!)
    const nSteps = 22;
    for (const sx of [-6.4, 6.4]) {
      for (let s = 0; s < nSteps; s++) {
        const f = (s + 1) / nSteps;
        const sy = mix(-16.8, -7.55, f), sz = f * 5.20;
        block('stone', [sx, sy, sz / 2], [5.4, 0.50, sz], { tint: QIN_STONE, r: 0.015 });
      }
      for (const cx of [-2.95, 2.95]) {
        beam([sx + cx, -17.0, 0.48], [sx + cx, -7.45, 5.68], 0.48, 0.92, { mat: 'stone', tint: QIN_STONE_D });
      }
    }
    // Central Sloped Stone Imperial Relief Ramp (御道丹陛 between the twin stairs, framed in bronze!)
    skin('stone', (u, v) => [mix(-2.8, 2.8, u), mix(-16.8, -7.55, v), mix(0.15, 5.22, v)], 4, 8, {
      uv: (u, v) => [u * 2.5, v * 5.0], tint: QIN_STONE_D
    });
    for (const bx of [-2.35, 2.35]) {
      beam([bx, -16.6, 0.24], [bx, -7.65, 5.28], 0.14, 0.10, { mat: 'bronze', tint: QIN_GOLD });
    }
    // Flanking Qin bronze fire braziers & soaring black "秦" banners at foot & summit!
    qinFireBrazier(-6.2, -17.8, 0, { lit: true });
    qinFireBrazier(6.2, -17.8, 0, { lit: true });
    qinBanner(-12.5, -7.2, 5.20, { height: 8.6, yaw: 0.08, mat: 'bannerQin' });
    qinBanner(12.5, -7.2, 5.20, { height: 8.6, yaw: -0.08, mat: 'bannerQin' });

    // ---- HERO MONUMENT: Double-Eave Obsidian-Black & Oxblood Qin Prefecture Palace Hall (大秦郡署大殿, z = 5.2 .. 19.2!)
    within([0, 1.2, 5.20], {}, () => {
      const w1 = 20.4, d1 = 9.2, h1 = 4.6;
      block('stone', [0, 0, 0.18], [w1 + 1.8, d1 + 1.6, 0.36], { tint: QIN_STONE });
      // Massive lower storey rammed-earth & oxblood-trimmed core
      block('rammed', [0, 0.4, 0.36 + h1 / 2], [w1 - 1.4, d1 - 1.6, h1], { tint: QIN_EARTH });
      // Grand obsidian-black outer colonnade (authentic 5 imperial bays / 6 columns — wide-open central portal!)
      const colXs = [-9.6, -5.8, -2.15, 2.15, 5.8, 9.6];
      for (const cx of colXs) {
        for (const cy of [-d1 / 2 + 0.32, d1 / 2 - 0.32]) {
          tube('obsidian', [cx, cy, 0.36], [cx, cy, 0.36 + h1], 0.25, { sides: 10, tint: QIN_BLACK });
          block('stone', [cx, cy, 0.50], [0.76, 0.76, 0.28], { tint: QIN_STONE_D });
          qinBracket(cx, cy, 0.36 + h1 - 0.26, { scale: 1.05 });
        }
      }
      // Severe oxblood-crimson imperial architrave band
      block('oxblood', [0, -d1 / 2 + 0.32, 0.36 + h1 + 0.22], [w1 + 0.8, 0.36, 0.34], { tint: QIN_OXBLOOD });
      block('oxblood', [0, d1 / 2 - 0.32, 0.36 + h1 + 0.22], [w1 + 0.8, 0.36, 0.34], { tint: QIN_OXBLOOD });
      // Central recessed colossal black palace portal + flanking Qin slatted windows centered in each bay
      block('dark', [0, -3.44, 0.36 + 1.85], [3.2, 0.08, 3.65], { tint: 0.16 });
      block('obsidian', [-1.72, -3.50, 0.36 + 1.88], [0.24, 0.28, 3.75], { tint: QIN_BLACK });
      block('obsidian', [1.72, -3.50, 0.36 + 1.88], [0.24, 0.28, 3.75], { tint: QIN_BLACK });
      block('oxblood', [0, -3.50, 0.36 + 3.82], [3.8, 0.32, 0.26], { tint: QIN_OXBLOOD });
      for (const wx of [-7.7, -3.95, 3.95, 7.7]) {
        qinWindow(wx, -3.40, 0.36 + 2.35, 1.75, 1.65, { axis: 'x', facing: -1 });
      }
      // Lower deep straight-slope heavy-tiled eave skirt
      qinImperialRoof(w1, d1, 0.36 + h1 + 0.36, 1.95, { overX: 1.75, overY: 1.55, ridgeRatio: 0.62 });

      // Upper Clerestory Imperial Storey (重檐上层, 5 bays / 6 columns, z = 7.25 .. 10.65) + Grand Crown Roof!
      const w2 = 14.4, d2 = 6.2, h2 = 3.25, z2 = 7.25;
      block('rammed', [0, 0, z2 + h2 / 2], [w2 - 0.8, d2 - 0.8, h2], { tint: QIN_EARTH });
      for (const cx of [-6.8, -4.1, -1.45, 1.45, 4.1, 6.8]) for (const cy of [-d2 / 2 + 0.24, d2 / 2 - 0.24]) {
        tube('obsidian', [cx, cy, z2], [cx, cy, z2 + h2], 0.19, { sides: 10, tint: QIN_BLACK });
        qinBracket(cx, cy, z2 + h2 - 0.22, { scale: 0.88 });
      }
      block('oxblood', [0, -d2 / 2 + 0.24, z2 + h2 + 0.16], [w2 + 0.5, 0.30, 0.28], { tint: QIN_OXBLOOD });
      for (const wx of [-5.45, -2.78, 0, 2.78, 5.45]) {
        qinWindow(wx, -(d2 - 0.8) / 2, z2 + h2 * 0.45, 1.38, 1.25, { axis: 'x', facing: -1 });
      }
      // Colossal Obsidian-and-Gold "大秦郡署" Palace Plaque centered cleanly under upper eave!
      const pw = 3.6, ph = 1.18, pz = z2 + h2 - 0.65;
      block('obsidian', [0, -d2 / 2 - 0.02, pz], [pw + 0.24, 0.18, ph + 0.22], { tint: QIN_BLACK, r: 0.02 });
      quad('plaquePalace',
        [-pw / 2, -d2 / 2 - 0.13, pz - ph / 2], [pw / 2, -d2 / 2 - 0.13, pz - ph / 2],
        [pw / 2, -d2 / 2 - 0.13, pz + ph / 2], [-pw / 2, -d2 / 2 - 0.13, pz + ph / 2],
        [0, -1, 0], { tint: 1.0 });
      // Soaring Upper Straight-Slope Qin Imperial Roof!
      qinImperialRoof(w2, d2, z2 + h2 + 0.28, 3.35, { overX: 1.65, overY: 1.50, ridgeRatio: 0.48 });
    });
  });
}

// ============================================================================
// ZONE 5: West Qin Garrison Armory (秦军武库) & East Imperial Courier Station (大秦驿站)
// ============================================================================
export function armoryAndCourier() {
  // ---- WEST QIN GARRISON ARMORY (秦军武库, x = -34 .. -12, y = -8 .. 16)
  // Armory Hall along West edge (x = -31.5, y = 4.0, facing East)
  within([-31.5, 4.0, 0], { angle: Math.PI / 2 }, () => {
    const w = 15.0, d = 5.6, h = 3.8;
    block('stone', [0, 0, 0.20], [w + 1.0, d + 1.0, 0.40], { tint: QIN_STONE_D });
    block('rammed', [0, 0.3, 0.40 + h / 2], [w - 0.6, d - 1.0, h], { tint: QIN_EARTH });
    for (const cx of [-7.0, -3.5, 0, 3.5, 7.0]) {
      tube('obsidian', [cx, -d / 2 + 0.25, 0.40], [cx, -d / 2 + 0.25, 0.40 + h], 0.17, { sides: 8, tint: QIN_BLACK });
      qinBracket(cx, -d / 2 + 0.25, 0.40 + h - 0.20, { scale: 0.80 });
    }
    block('oxblood', [0, -d / 2 + 0.25, 0.40 + h + 0.14], [w + 0.5, 0.24, 0.24], { tint: QIN_OXBLOOD });
    for (const wx of [-5.2, -1.8, 1.8, 5.2]) {
      qinWindow(wx, 0.3 - (d - 1.0) / 2, 0.40 + h * 0.50, 1.35, 1.20, { axis: 'x', facing: -1 });
    }
    // "秦军武库" plaque
    const pw = 2.4, ph = 0.82, pz = 0.40 + h - 0.62;
    block('obsidian', [0, -d / 2 + 0.02, pz], [pw + 0.16, 0.14, ph + 0.16], { tint: QIN_BLACK });
    quad('plaqueArmory',
      [-pw / 2, -d / 2 - 0.07, pz - ph / 2], [pw / 2, -d / 2 - 0.07, pz - ph / 2],
      [pw / 2, -d / 2 - 0.07, pz + ph / 2], [-pw / 2, -d / 2 - 0.07, pz + ph / 2],
      [0, -1, 0], { tint: 1.0 });
    qinImperialRoof(w, d, 0.40 + h + 0.26, 2.05, { overX: 1.15, overY: 1.10, ridgeRatio: 0.56 });
  });
  // Qin Bronze Canopied Imperial Chariot (华盖安车) + 3 Standardized Bronze Halberd Racks!
  qinImperialChariot(-23.5, 4.5, 0, { yaw: -Math.PI / 2 + 0.22 });
  qinHalberdRack(-26.2, -1.8, 0, { yaw: 0.12 });
  qinHalberdRack(-26.2, 10.6, 0, { yaw: -0.12 });
  qinHalberdRack(-20.2, 10.8, 0, { yaw: -0.25 });
  // West Drill-Yard Garrison Barracks & Supply Sacks filling the west flank behind the Armory
  within([-45.0, 2.0, 0], { angle: Math.PI / 2 }, () => {
    block('stone', [0, 0, 0.18], [13.2, 5.8, 0.36], { tint: QIN_STONE_D });
    block('rammed', [0, 0, 2.0], [12.4, 5.0, 3.3], { tint: QIN_EARTH_D });
    qinImperialRoof(12.4, 5.0, 3.70, 1.85, { overX: 0.9, overY: 0.85, ridgeRatio: 0.55 });
  });
  for (const [gx, gy] of [[-41.5, -7.2], [-43.2, -7.2], [-41.5, 11.2]]) {
    block('burlap', [gx, gy, 0.36], [1.2, 0.82, 0.72], { tint: QIN_BURLAP, r: 0.08 });
    block('burlap', [gx, gy, 0.96], [1.0, 0.68, 0.54], { tint: QIN_BURLAP_D, r: 0.08 });
  }

  // ---- EAST IMPERIAL COURIER RELAY STATION (大秦驿站, x = 12 .. 34, y = -8 .. 16)
  within([31.5, 4.0, 0], { angle: -Math.PI / 2 }, () => {
    const w = 15.0, d = 5.6, h = 3.8;
    block('stone', [0, 0, 0.20], [w + 1.0, d + 1.0, 0.40], { tint: QIN_STONE_D });
    block('rammed', [0, 0.3, 0.40 + h / 2], [w - 0.6, d - 1.0, h], { tint: QIN_EARTH });
    for (const cx of [-7.0, -3.5, 0, 3.5, 7.0]) {
      tube('obsidian', [cx, -d / 2 + 0.25, 0.40], [cx, -d / 2 + 0.25, 0.40 + h], 0.17, { sides: 8, tint: QIN_BLACK });
      qinBracket(cx, -d / 2 + 0.25, 0.40 + h - 0.20, { scale: 0.80 });
    }
    block('oxblood', [0, -d / 2 + 0.25, 0.40 + h + 0.14], [w + 0.5, 0.24, 0.24], { tint: QIN_OXBLOOD });
    for (const wx of [-5.2, -1.8, 1.8, 5.2]) {
      qinWindow(wx, 0.3 - (d - 1.0) / 2, 0.40 + h * 0.50, 1.35, 1.20, { axis: 'x', facing: -1 });
    }
    const pw = 2.4, ph = 0.82, pz = 0.40 + h - 0.62;
    block('obsidian', [0, -d / 2 + 0.02, pz], [pw + 0.16, 0.14, ph + 0.16], { tint: QIN_BLACK });
    quad('plaqueCourier',
      [-pw / 2, -d / 2 - 0.07, pz - ph / 2], [pw / 2, -d / 2 - 0.07, pz - ph / 2],
      [pw / 2, -d / 2 - 0.07, pz + ph / 2], [-pw / 2, -d / 2 - 0.07, pz + ph / 2],
      [0, -1, 0], { tint: 1.0 });
    qinImperialRoof(w, d, 0.40 + h + 0.26, 2.05, { overX: 1.15, overY: 1.10, ridgeRatio: 0.56 });
  });
  // Courier Station Dispatch Table with Bamboo-Slip Qin Law Scrolls (秦简), Hitching Rail & Supply Cart!
  within([24.5, 4.2, 0], {}, () => {
    block('obsidian', [0, 0, 0.55], [2.4, 1.1, 0.10], { tint: QIN_BLACK });
    block('obsidian', [-1.0, 0, 0.26], [0.14, 0.9, 0.52], { tint: QIN_BLACK });
    block('obsidian', [1.0, 0, 0.26], [0.14, 0.9, 0.52], { tint: QIN_BLACK });
    // Rolled imperial bamboo-slip dispatch bundles (竹简公文) & bronze seal box
    for (let i = 0; i < 4; i++) {
      tube('timber', [-0.7 + i * 0.34, -0.35, 0.68], [-0.7 + i * 0.34, 0.35, 0.68], 0.09, { sides: 8, tint: [0.82, 0.72, 0.50] });
    }
    block('bronze', [0.75, 0, 0.70], [0.34, 0.34, 0.22], { tint: QIN_GOLD });
  });
  // Courier timber horse-hitching rail & imperial banner
  block('obsidian', [21.5, -2.5, 0.95], [5.4, 0.14, 0.14], { tint: QIN_BLACK });
  for (const hx of [19.0, 21.5, 24.0]) tube('obsidian', [hx, -2.5, 0], [hx, -2.5, 1.12], 0.09, { sides: 8, tint: QIN_BLACK });
  qinBanner(24.5, 11.2, 0, { height: 8.4, yaw: -0.35, mat: 'bannerQin' });
}

// ============================================================================
// 360° HORIZON CLOSURE (back: true — exterior ground bands NEVER covering South River!)
// ============================================================================
export function perimeterClosure() {
  block('mud', [0, 76, -0.35], [240, 66, 0.4], { tint: [0.46, 0.45, 0.38] });   // Far North (y = 43..109)
  block('mud', [0, -76, -0.35], [240, 56, 0.4], { tint: [0.42, 0.43, 0.36] });  // Far South (y = -104..-48)
  block('mud', [84, 12, -0.35], [84, 76, 0.4], { tint: [0.46, 0.45, 0.38] });   // Far East (x = 42..126)
  block('mud', [-84, 12, -0.35], [84, 76, 0.4], { tint: [0.46, 0.45, 0.38] });  // Far West (x = -126..-42)
  block('mud', [0, -33.5, -2.4], [240, 18.0, 0.3], { tint: [0.24, 0.25, 0.22] });

  // Outer Qin fortress ramparts enclosing the imperial prefecture city
  qinFortressWall(-98, -58, -15.6, 0, 6.4, 5.0, 3.0, { crenels: false });
  qinFortressWall(58, 98, -15.6, 0, 6.4, 5.0, 3.0, { crenels: false });
  qinFortressWall(-64, 64, 54.0, 0, 6.2, 4.8, 3.0, { crenels: false });
  within([-56.0, 19.0, 0], { angle: Math.PI / 2 }, () => {
    qinFortressWall(-35, 35, 0, 0, 6.2, 4.8, 3.0, { crenels: false });
  });
  within([56.0, 19.0, 0], { angle: Math.PI / 2 }, () => {
    qinFortressWall(-35, 35, 0, 0, 6.2, 4.8, 3.0, { crenels: false });
  });

  // Standardized Qin garrison barracks & granaries in outer corners
  for (const [bx, by, bw, bd] of [[-42, 30, 11, 5.5], [-42, 40, 11, 5.5], [42, 30, 11, 5.5], [42, 40, 11, 5.5]]) {
    within([bx, by, 0], {}, () => {
      block('rammed', [0, 0, 1.8], [bw, bd, 3.6], { tint: QIN_EARTH_D });
      qinImperialRoof(bw, bd, 3.65, 1.75, { overX: 0.7, overY: 0.7, ridgeRatio: 0.55 });
    });
  }

  // Dramatic austere rolling Qin mountain ranges along the far horizon
  const ridgeStrip = (x0, x1, y0, y1, depth, amp, freq, phase, tint) => {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
    const nx = -dy / len, ny = dx / len;
    skin('mud', (u, v) => {
      const bx = mix(x0, x1, u), by = mix(y0, y1, u);
      const profile = Math.sin(v * Math.PI);
      const endFade = Math.sin(u * Math.PI);
      const wave = 0.54 + 0.28 * Math.sin(u * freq + phase) + 0.18 * Math.cos(u * freq * 1.9 - phase * 0.7);
      const h = amp * profile * profile * Math.pow(endFade, 0.35) * wave;
      return [bx + nx * (v - 0.5) * depth, by + ny * (v - 0.5) * depth, -0.5 + h];
    }, 28, 7, { tint, both: true });
  };
  ridgeStrip(-145, 145, 92, 92, 38, 17.5, 9.2, 0.8, [0.36, 0.40, 0.42]);
  ridgeStrip(-155, 155, 116, 116, 46, 25.0, 7.0, 2.2, [0.42, 0.47, 0.50]);
  ridgeStrip(114, 114, -90, 105, 36, 14.5, 7.8, 1.5, [0.38, 0.42, 0.43]);
  ridgeStrip(-114, -114, -90, 105, 36, 14.5, 8.4, 3.1, [0.38, 0.42, 0.43]);
  ridgeStrip(-130, 130, -98, -98, 34, 12.0, 8.0, 0.9, [0.38, 0.42, 0.42]);
}
