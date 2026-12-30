// Monumental Qin Dynasty architectural & prop kit (大秦郡城 · 驰道水驿, ~215 BCE).
// Unmistakable First Emperor imperial aesthetic:
//  - Water-Element Obsidian Black (尚黑) + Oxblood Crimson (绛红) + Stratified Rammed Earth + Cold Granite
//  - Sheer Monumental Battered Rammed-Earth Fortress Walls & Crenellated Parapets
//  - Severe Straight-Slope Heavy-Tiled Imperial Roofs with Cloud-Scroll Eave Tiles & Bold Qin Brackets
//  - Towering Obsidian-Black "秦" Imperial Banners (玄黑秦字大旗) & Signal Beacon Tower (烽火台)
//  - Qin Imperial Highway (秦驰道 · 车同轨) with Standardized Wheel-Ruts, Pines & Small-Seal Steles (秦小篆刻石)
//  - Qin Bronze Canopied Imperial Chariot (秦铜车马式安车), Standardized Weights/Measures & Halberd Racks!
import {
  block, beam, tube, skin, tiled, within, solid, tuft, cloth,
  reseed, rnd, U, clamp, mix, add, unit, cross, dot, turn, by
} from '../canal-street/kit.js';
import {
  splineTube, contactAO, quad, cypress
} from '../temple-quarter/temple-kit.js';

export {
  block, beam, tube, skin, tiled, within, solid, tuft, cloth,
  reseed, rnd, U, clamp, mix, add, unit, cross, dot, turn, by,
  splineTube, contactAO, quad, cypress
};

export const WATER = -1.10;

// Qin Dynasty Imperial Palette (Water-Element Black 尚黑, Severe Oxblood, Cold Granite, Cold Bronze-Gold)
export const QIN_BLACK   = [0.16, 0.16, 0.18];
export const QIN_SLATE   = [0.26, 0.27, 0.30];
export const QIN_OXBLOOD = [0.56, 0.16, 0.14];
export const QIN_EARTH   = [0.80, 0.72, 0.60];
export const QIN_EARTH_D = [0.68, 0.60, 0.49];
export const QIN_ROAD    = [0.68, 0.63, 0.54];
export const QIN_STONE   = [0.72, 0.73, 0.74];
export const QIN_STONE_D = [0.50, 0.52, 0.54];
export const QIN_TIMBER  = [0.34, 0.28, 0.24];
export const QIN_CEDAR   = [0.54, 0.46, 0.38];
export const QIN_BRONZE  = [0.42, 0.44, 0.36];
export const QIN_GOLD    = [0.86, 0.72, 0.38];
export const QIN_SILK_W  = [0.86, 0.82, 0.74];
export const QIN_BURLAP  = [0.56, 0.45, 0.32];
export const QIN_BURLAP_D = [0.45, 0.36, 0.25];

// ---- Sheer Monumental Qin Rammed-Earth Fortress Wall with Geometric Battlements (大秦夯土城墙)
export function qinFortressWall(x0, x1, y, z0, h = 6.6, baseT = 5.2, topT = 3.2, {
  crenels = true, tint = QIN_EARTH
} = {}) {
  const xMin = Math.min(x0, x1), xMax = Math.max(x0, x1), len = xMax - xMin;
  const hb = baseT / 2, ht = topT / 2, nx = Math.max(2, Math.round(len / 2.5));

  skin('rammed', (u, v) => [mix(xMin, xMax, u), y - mix(hb, ht, v), z0 + v * h], nx, 4, {
    uv: (u, v) => [u * len * 0.38, v * h * 0.42], tint, flip: false
  });
  skin('rammed', (u, v) => [mix(xMin, xMax, u), y + mix(hb, ht, v), z0 + v * h], nx, 4, {
    uv: (u, v) => [u * len * 0.38, v * h * 0.42], tint, flip: true
  });
  skin('stone', (u, v) => [mix(xMin, xMax, u), mix(y - ht, y + ht, v), z0 + h], nx, 1, {
    uv: (u, v) => [u * len * 0.4, v * topT * 0.4], tint: QIN_STONE_D
  });
  for (const [ex, flip] of [[xMin, true], [xMax, false]]) {
    skin('rammed', (u, v) => [ex, y + mix(-mix(hb, ht, v), mix(hb, ht, v), u), z0 + v * h], 1, 3, {
      uv: (u, v) => [u * baseT * 0.4, v * h * 0.42], tint, flip
    });
  }
  // Massive dressed-granite wall footing
  block('stone', [(xMin + xMax) / 2, y, z0 + 0.36], [len + 0.06, baseT + 0.24, 0.72], { tint: QIN_STONE_D, r: 0.02 });

  // Severe angular Qin crenellated merlons (秦城垛口) along south crest
  if (crenels) {
    const py = y - ht + 0.30;
    block('rammed', [(xMin + xMax) / 2, py, z0 + h + 0.42], [len, 0.56, 0.84], { tint: QIN_EARTH_D });
    for (let x = xMin + 0.75; x <= xMax - 0.75; x += 2.2) {
      block('rammed', [x, py, z0 + h + 1.15], [1.28, 0.58, 0.72], { tint, r: 0.015 });
      block('stone', [x, py, z0 + h + 1.54], [1.38, 0.68, 0.10], { tint: QIN_STONE_D });
    }
    // Black-lacquered inner guard rail along north rampart edge
    block('obsidian', [(xMin + xMax) / 2, y + ht - 0.22, z0 + h + 0.46], [len, 0.28, 0.92], { tint: QIN_SLATE });
  }
}

// ---- Severe Straight-Slope Heavy-Tiled Qin Imperial Hip Roof (大秦重檐深挑直坡庑殿顶)
// Bold, imposing, razor-straight Qin geometry with heavy dark slate-black tiles and bronze-gold ridge bars!
export function qinImperialRoof(w, d, z0, rise, {
  overX = 1.45, overY = 1.35, ridgeRatio = 0.52, tint = 0.52
} = {}) {
  const ew = w / 2 + overX, ed = d / 2 + overY;
  const rx = Math.max(0.14, ew * ridgeRatio), ry = 0.05;
  const lenY = Math.hypot(ed - ry, rise), lenX = Math.hypot(ew - rx, rise);
  const sag = rise * 0.03;

  tiled((u, s) => [u, mix(-ed, -ry, s / lenY), z0 + rise * (s / lenY) - sag * Math.sin((s / lenY) * Math.PI)],
    -ew, ew, lenY, { keep: (u, s) => Math.abs(u) <= mix(ew, rx, s / lenY) + 0.08, tint, under: true, rafters: 0.56, ends: true });
  tiled((u, s) => [-u, mix(ed, ry, s / lenY), z0 + rise * (s / lenY) - sag * Math.sin((s / lenY) * Math.PI)],
    -ew, ew, lenY, { keep: (u, s) => Math.abs(u) <= mix(ew, rx, s / lenY) + 0.08, tint, under: true, rafters: 0.56, ends: true });
  tiled((u, s) => [mix(-ew, -rx, s / lenX), -u, z0 + rise * (s / lenX) - sag * Math.sin((s / lenX) * Math.PI)],
    -ed, ed, lenX, { keep: (u, s) => Math.abs(u) <= mix(ed, ry, s / lenX) + 0.08, tint, under: true, rafters: 0.56, ends: true });
  tiled((u, s) => [mix(ew, rx, s / lenX), u, z0 + rise * (s / lenX) - sag * Math.sin((s / lenX) * Math.PI)],
    -ed, ed, lenX, { keep: (u, s) => Math.abs(u) <= mix(ed, ry, s / lenX) + 0.08, tint, under: true, rafters: 0.56, ends: true });

  // Massive austere obsidian-slate main ridge beam + sharp upright bronze-gold Qin ridge end-caps
  block('tile', [0, 0, z0 + rise + 0.12], [rx * 2 + 0.36, 0.30, 0.30], { tint: QIN_SLATE, r: 0.02 });
  for (const sx of [-1, 1]) {
    block('bronze', [sx * (rx + 0.18), 0, z0 + rise + 0.34], [0.22, 0.26, 0.52], { tint: QIN_GOLD, r: 0.02 });
    for (const sy of [-1, 1]) {
      beam([sx * rx, sy * ry, z0 + rise + 0.08], [sx * ew, sy * ed, z0 + 0.06], 0.18, 0.18, { mat: 'tile', tint: QIN_SLATE });
    }
  }
  block('obsidian', [0, 0, z0 + 0.08], [ew * 1.90, ed * 1.90, 0.12], { tint: QIN_BLACK });
}

// ---- Bold Qin Stepped Block-Bracket (秦代一斗二升 / 柱头大斗拱)
export function qinBracket(x, y, z, { scale = 1, axis = 'x' } = {}) {
  const s = scale;
  block('obsidian', [x, y, z + 0.09 * s], [0.36 * s, 0.36 * s, 0.18 * s], { tint: QIN_BLACK, r: 0.01 });
  if (axis === 'x') {
    block('oxblood', [x, y, z + 0.26 * s], [1.08 * s, 0.20 * s, 0.16 * s], { tint: QIN_OXBLOOD, r: 0.01 });
    block('obsidian', [x, y, z + 0.30 * s], [0.20 * s, 0.84 * s, 0.16 * s], { tint: QIN_BLACK, r: 0.01 });
    for (const dx of [-0.42 * s, 0, 0.42 * s]) {
      block('bronze', [x + dx, y, z + 0.40 * s], [0.16 * s, 0.16 * s, 0.11 * s], { tint: QIN_GOLD, r: 0.008 });
    }
  } else {
    block('oxblood', [x, y, z + 0.26 * s], [0.20 * s, 1.08 * s, 0.16 * s], { tint: QIN_OXBLOOD, r: 0.01 });
    block('obsidian', [x, y, z + 0.30 * s], [0.84 * s, 0.20 * s, 0.16 * s], { tint: QIN_BLACK, r: 0.01 });
    for (const dy of [-0.42 * s, 0, 0.42 * s]) {
      block('bronze', [x, y + dy, z + 0.40 * s], [0.16 * s, 0.16 * s, 0.11 * s], { tint: QIN_GOLD, r: 0.008 });
    }
  }
}

// ---- Proud Recessed Qin Slatted Window (秦直棂方窗 — never buried!)
export function qinWindow(x, y, z, w = 1.35, h = 1.25, { axis = 'x', facing = -1 } = {}) {
  const f = facing, bars = Math.max(5, Math.round(w / 0.15));
  if (axis === 'x') {
    block('dark', [x, y + f * 0.03, z], [w - 0.06, 0.04, h - 0.06], { tint: 0.22 });
    block('obsidian', [x, y + f * 0.09, z + h / 2], [w + 0.18, 0.16, 0.12], { tint: QIN_BLACK });
    block('obsidian', [x, y + f * 0.11, z - h / 2], [w + 0.24, 0.20, 0.13], { tint: QIN_BLACK });
    block('obsidian', [x - w / 2, y + f * 0.09, z], [0.12, 0.16, h], { tint: QIN_BLACK });
    block('obsidian', [x + w / 2, y + f * 0.09, z], [0.12, 0.16, h], { tint: QIN_BLACK });
    for (let i = 1; i < bars; i++) {
      block('oxblood', [x - w / 2 + (w * i) / bars, y + f * 0.08, z], [0.05, 0.06, h - 0.08], { tint: QIN_OXBLOOD });
    }
    block('obsidian', [x, y + f * 0.07, z], [w - 0.08, 0.05, 0.06], { tint: QIN_BLACK });
  } else {
    block('dark', [x + f * 0.03, y, z], [0.04, w - 0.06, h - 0.06], { tint: 0.22 });
    block('obsidian', [x + f * 0.09, y, z + h / 2], [0.16, w + 0.18, 0.12], { tint: QIN_BLACK });
    block('obsidian', [x + f * 0.11, y, z - h / 2], [0.20, w + 0.24, 0.13], { tint: QIN_BLACK });
    block('obsidian', [x + f * 0.09, y - w / 2, z], [0.16, 0.12, h], { tint: QIN_BLACK });
    block('obsidian', [x + f * 0.09, y + w / 2, z], [0.16, 0.12, h], { tint: QIN_BLACK });
    for (let i = 1; i < bars; i++) {
      block('oxblood', [x + f * 0.08, y - w / 2 + (w * i) / bars, z], [0.06, 0.05, h - 0.08], { tint: QIN_OXBLOOD });
    }
    block('obsidian', [x + f * 0.07, y, z], [0.05, w - 0.08, 0.06], { tint: QIN_BLACK });
  }
}

// ---- Towering Obsidian-Black "秦" Imperial War Standard (玄黑秦字大旗!)
export function qinBanner(x, y, z = 0, { height = 9.2, yaw = 0, mat = 'bannerQin' } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 0.78, 0.78, 0.44);
    block('stone', [0, 0, 0.42], [0.78, 0.78, 0.84], { tint: QIN_STONE_D, r: 0.02 });
    tube('obsidian', [0, 0, 0.5], [0, 0, height], 0.11, { r1: 0.055, sides: 8, tint: QIN_BLACK });
    // Bronze Qin halberd spearhead finial (青铜戟尖)
    tube('bronze', [0, 0, height], [0, 0, height + 0.72], 0.05, { r1: 0.012, sides: 8, tint: QIN_GOLD });
    block('bronze', [0.18, 0, height + 0.25], [0.36, 0.04, 0.08], { tint: QIN_GOLD });
    beam([-0.82, 0, height - 0.36], [0.82, 0, height - 0.36], 0.065, 0.065, { mat: 'obsidian', tint: QIN_BLACK });
    // Tall obsidian-black gold-trimmed "秦" silk war banner!
    const bw = 1.25, bh = 5.4, topZ = height - 0.40;
    skin(mat, (u, v) => {
      const wave = 0.16 * Math.sin(v * 5.0) * (0.2 + v);
      return [(u - 0.5) * bw * (1 - 0.08 * v), 0.14 + wave, topZ - v * bh];
    }, 4, 12, { uv: (u, v) => [u, v], tint: 1.0, both: true });
  });
}

// ---- Qin Small-Seal Script Imperial Edict Milestone Stele (秦小篆刻石 — 书同文!)
export function qinStele(x, y, z = 0, { yaw = 0, mat = 'steleQin' } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 0.95, 0.85, 0.42);
    block('stone', [0, 0, 0.22], [1.45, 0.95, 0.44], { tint: QIN_STONE_D, r: 0.02 });
    // Severe tapered rectangular Qin stone stele (like Mount Tai / Langya Terrace stele — NO dragon cap yet!)
    const tw = 1.06, th = 2.65, z0 = 0.44;
    block('stone', [0, 0, z0 + th / 2], [tw, 0.36, th], { tint: QIN_STONE, r: 0.02 });
    block('stone', [0, 0, z0 + th + 0.18], [tw * 0.84, 0.32, 0.36], { tint: QIN_STONE_D, r: 0.02 });
    // Front & back Small-Seal calligraphy faces (p0=BL, p1=BR, p2=TR, p3=TL!)
    quad(mat,
      [-tw * 0.44, -0.195, z0 + 0.16], [tw * 0.44, -0.195, z0 + 0.16],
      [tw * 0.44, -0.195, z0 + th - 0.14], [-tw * 0.44, -0.195, z0 + th - 0.14],
      [0, -1, 0], { tint: 1.0 });
    quad(mat,
      [tw * 0.44, 0.195, z0 + 0.16], [-tw * 0.44, 0.195, z0 + 0.16],
      [-tw * 0.44, 0.195, z0 + th - 0.14], [tw * 0.44, 0.195, z0 + th - 0.14],
      [0, 1, 0], { tint: 1.0 });
  });
}

// ---- Qin Imperial Canopied Bronze Chariot (秦始皇铜车马式安车 · 华盖!)
export function qinImperialChariot(x, y, z = 0, { yaw = 0 } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 1.8, 2.0, 0.46);
    const axleZ = 0.82, halfAxle = 1.24, wheelR = 0.80;
    tube('obsidian', [-halfAxle - 0.2, 0, axleZ], [halfAxle + 0.2, 0, axleZ], 0.07, { sides: 8, tint: QIN_BLACK });
    for (const sx of [-1, 1]) {
      const wx = sx * halfAxle;
      tube('bronze', [wx - sx * 0.12, 0, axleZ], [wx + sx * 0.28, 0, axleZ], 0.13, { r1: 0.08, sides: 10, tint: QIN_GOLD });
      const rim = [];
      for (let i = 0; i <= 22; i++) {
        const a = (i / 22) * Math.PI * 2;
        rim.push([wx, Math.cos(a) * wheelR, axleZ + Math.sin(a) * wheelR]);
      }
      splineTube('obsidian', rim, () => 0.058, { rows: 22, sides: 6, tint: QIN_BLACK });
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        beam([wx, 0, axleZ], [wx, Math.cos(a) * wheelR, axleZ + Math.sin(a) * wheelR], 0.030, 0.030, { mat: 'bronze', tint: QIN_GOLD });
      }
    }
    // Black-lacquered imperial chariot carriage box with oxblood trim
    block('obsidian', [0, 0, axleZ + 0.10], [1.56, 1.22, 0.10], { tint: QIN_BLACK });
    block('obsidian', [0, -0.58, axleZ + 0.56], [1.58, 0.09, 0.88], { tint: QIN_BLACK });
    block('oxblood', [-0.76, 0, axleZ + 0.54], [0.09, 1.22, 0.82], { tint: QIN_OXBLOOD });
    block('oxblood', [0.76, 0, axleZ + 0.54], [0.09, 1.22, 0.82], { tint: QIN_OXBLOOD });
    // Signature Qin Round Imperial Canopy Umbrella (华盖) rising on bronze central shaft!
    tube('bronze', [0, 0.10, axleZ + 0.14], [0, 0.10, axleZ + 2.55], 0.055, { sides: 10, tint: QIN_GOLD });
    skin('obsidian', (u, v) => {
      const a = u * Math.PI * 2, r = v * 1.48;
      return [Math.cos(a) * r, 0.10 + Math.sin(a) * r, axleZ + 2.58 - 0.36 * v * v];
    }, 18, 4, { tint: QIN_BLACK, both: true });
    // Gold canopy rim fringe & finial
    tube('bronze', [0, 0.10, axleZ + 2.55], [0, 0.10, axleZ + 2.86], 0.09, { r1: 0.02, sides: 8, tint: QIN_GOLD });
    // Curved chariot draught pole & yoke
    splineTube('obsidian', [[0, 0.3, axleZ + 0.05], [0, -1.3, axleZ - 0.10], [0, -2.8, axleZ + 0.25], [0, -3.7, axleZ + 0.62]],
      () => 0.06, { rows: 10, sides: 7, tint: QIN_BLACK });
    block('bronze', [0, -3.65, axleZ + 0.62], [1.88, 0.10, 0.10], { tint: QIN_GOLD });
  });
}

// ---- Qin Standardized Garrison Halberd Rack (秦军长戟架)
export function qinHalberdRack(x, y, z = 0, { yaw = 0 } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 1.5, 0.6, 0.36);
    for (const sx of [-1.25, 1.25]) {
      block('obsidian', [sx, 0, 0.85], [0.14, 0.56, 1.70], { tint: QIN_BLACK });
    }
    block('oxblood', [0, 0, 0.42], [2.65, 0.12, 0.12], { tint: QIN_OXBLOOD });
    block('oxblood', [0, 0, 1.38], [2.65, 0.12, 0.12], { tint: QIN_OXBLOOD });
    // 7 tall standardized Qin bronze halberds (青铜戟) standing upright!
    for (let i = 0; i < 7; i++) {
      const hx = mix(-1.02, 1.02, i / 6);
      tube('obsidian', [hx, 0, 0.02], [hx, 0, 3.15], 0.028, { sides: 6, tint: QIN_BLACK });
      tube('bronze', [hx, 0, 3.10], [hx, 0, 3.55], 0.032, { r1: 0.008, sides: 6, tint: QIN_GOLD });
      block('bronze', [hx + 0.16, 0, 3.18], [0.32, 0.025, 0.07], { tint: QIN_GOLD });
    }
  });
}

// ---- Tall Qin Signal Beacon Tower (大秦烽火台 — square battered rammed-earth tower with roaring signal fire!)
export function qinBeaconTower(x, y, z = 0) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.02, 4.4, 4.4, 0.52);
    const bw = 6.2, tw = 4.2, h = 9.4;
    block('stone', [0, 0, 0.45], [bw + 0.5, bw + 0.5, 0.90], { tint: QIN_STONE_D, r: 0.02 });
    // Four battered sheer rammed-earth faces
    for (const sy of [-1, 1]) {
      skin('rammed', (u, v) => [mix(-bw / 2, bw / 2, u) * mix(1, tw / bw, v), sy * mix(bw / 2, tw / 2, v), 0.9 + v * h],
        4, 6, { uv: (u, v) => [u * 3.0, v * 4.5], tint: QIN_EARTH, flip: sy > 0 });
    }
    for (const sx of [-1, 1]) {
      skin('rammed', (u, v) => [sx * mix(bw / 2, tw / 2, v), mix(-bw / 2, bw / 2, u) * mix(1, tw / bw, v), 0.9 + v * h],
        4, 6, { uv: (u, v) => [u * 3.0, v * 4.5], tint: QIN_EARTH_D, flip: sx < 0 });
    }
    // Summit crenellated stone parapet & colossal iron-bronze wolf-dung beacon fire!
    const topZ = 0.9 + h;
    block('stone', [0, 0, topZ + 0.12], [tw + 0.4, tw + 0.4, 0.24], { tint: QIN_STONE_D });
    for (const sx of [-tw / 2, tw / 2]) for (const sy of [-tw / 2, tw / 2]) {
      block('rammed', [sx, sy, topZ + 0.72], [0.95, 0.95, 1.05], { tint: QIN_EARTH });
    }
    // Roaring beacon hearth
    tube('bronze', [0, 0, topZ + 0.24], [0, 0, topZ + 1.05], 0.95, { r1: 1.25, sides: 10, tint: QIN_BRONZE });
    tube('ember', [0, 0, topZ + 0.85], [0, 0, topZ + 1.15], 1.05, { r1: 0.75, sides: 10, tint: [1.0, 0.50, 0.14] });
    tube('flame', [0, 0, topZ + 1.08], [0, 0, topZ + 2.35], 0.55, { r1: 0.04, sides: 8, tint: [1.0, 0.68, 0.22] });
  });
}

// ---- Qin Imperial Grain Barge (秦漕运船 — dark hull, stacked grain sacks, black Qin pennant!)
export function qinGrainBarge(length = 8.4, width = 2.25) {
  const hl = length / 2, hw = width / 2;
  skin('obsidian', (u, v) => {
    const s = u * 2 - 1;
    const taper = Math.pow(Math.max(0.08, 1 - Math.pow(Math.abs(s), 2.5)), 0.50);
    const sheer = Math.pow(Math.abs(s), 2.4) * 0.46;
    const a = (v - 0.5) * Math.PI;
    return [s * hl, Math.sin(a) * hw * taper, -0.36 * Math.cos(a) + sheer + 0.24];
  }, 14, 7, { uv: (u, v) => [u * length * 0.6, v * 2.2], tint: QIN_BLACK, both: true });
  block('board', [0, 0, 0.18], [length * 0.74, width * 0.74, 0.06], { tint: QIN_CEDAR });
  // Stacked standardized military hemp-burlap grain sacks
  for (const gx of [-1.4, -0.4, 0.6, 1.5]) {
    block('burlap', [gx, -0.35, 0.46], [0.82, 0.56, 0.48], { tint: QIN_BURLAP, r: 0.08 });
    block('burlap', [gx, 0.35, 0.46], [0.82, 0.56, 0.48], { tint: QIN_BURLAP_D, r: 0.08 });
    block('burlap', [gx, 0, 0.88], [0.76, 0.52, 0.42], { tint: QIN_BURLAP, r: 0.08 });
  }
  // Black-and-gold "秦" imperial pennant mast at stern
  tube('obsidian', [-hl * 0.68, 0, 0.22], [-hl * 0.68, 0, 3.35], 0.045, { sides: 7, tint: QIN_BLACK });
  beam([-hl * 0.68, -0.36, 3.22], [-hl * 0.68, 0.36, 3.22], 0.04, 0.04, { mat: 'obsidian', tint: QIN_BLACK });
  skin('bannerQin', (u, v) => {
    const wave = 0.08 * Math.sin(v * 5.0) * (0.2 + v);
    return [-hl * 0.68 + wave, (u - 0.5) * 0.64, 3.18 - v * 1.85];
  }, 3, 8, { uv: (u, v) => [u, v], tint: 1.0, both: true });
  beam([-hl * 0.74, 0.18, 0.55], [-hl - 1.45, -0.10, -0.24], 0.06, 0.06, { mat: 'timber', tint: QIN_CEDAR });
}

// ---- Monumental Qin Bronze Tripod Fire Cauldron (秦铜庭燎鼎)
export function qinFireBrazier(x, y, z = 0, { lit = true } = {}) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.02, 0.75, 0.75, 0.44);
    block('stone', [0, 0, 0.14], [1.05, 1.05, 0.28], { tint: QIN_STONE_D, r: 0.02 });
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      beam([Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0.24], [Math.cos(a) * 0.18, Math.sin(a) * 0.18, 1.50], 0.075, 0.075, { mat: 'bronze', tint: QIN_BRONZE });
    }
    tube('bronze', [0, 0, 1.38], [0, 0, 1.82], 0.28, { r1: 0.52, sides: 12, tint: QIN_BRONZE });
    if (lit) {
      tube('ember', [0, 0, 1.66], [0, 0, 1.86], 0.40, { r1: 0.26, sides: 10, tint: [1.0, 0.54, 0.16] });
      tube('flame', [0, 0, 1.80], [0, 0, 2.35], 0.20, { r1: 0.025, sides: 8, tint: [1.0, 0.70, 0.24] });
    }
  });
}
