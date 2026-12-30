// Bronze-Age Wu-Yue architectural & prop kit for Spring & Autumn River Town (春秋 · 吴越水城, ~500 BCE).
// Signature ~500 BCE elements (ZERO Buddhist pagodas, ZERO Ming/Qing firewalls, ZERO iron):
//  - Stepped High-Terrace Rammed-Earth Platforms (高台夯土台榭)
//  - Ganlan Wetland Stilt-Houses (干栏式茅屋) with crossed gable-horn rafters (叉手博风)
//  - Sharpened Timber Palisade Ramparts (木栅夯土城) & Water-Gate Sluice Portcullis (水关木闸)
//  - 12-Bell Bronze Chime-Bell Altar Rack (青铜编钟架) + Square Bronze Ritual Ding Cauldrons (青铜方鼎)
//  - Two-Wheeled Spoked Bronze-Age War Chariot (春秋双轮战车)
//  - Wu-Yue Bronze Sword Foundry (铸剑熔炉与青铜剑架) & Bird-Prow Dugout War Canoe (艅艎战舟)
import {
  block, beam, tube, skin, tiled, within, solid, tuft, cloth,
  reseed, rnd, U, clamp, mix, add, unit, cross, dot, turn, by
} from '../canal-street/kit.js';
import {
  splineTube, contactAO, quad, lotusPad, lotusBloom, bambooClump, cypress
} from '../temple-quarter/temple-kit.js';

export {
  block, beam, tube, skin, tiled, within, solid, tuft, cloth,
  reseed, rnd, U, clamp, mix, add, unit, cross, dot, turn, by,
  splineTube, contactAO, quad, lotusPad, lotusBloom, bambooClump, cypress
};

export const WATER = -1.10;

// Spring & Autumn Wu-Yue Bronze-Age Palette (earthy clay, golden thatch, dark lacquer, turquoise-patinated bronze!)
export const EARTH_WARM   = [0.85, 0.72, 0.54];
export const EARTH_OCHRE  = [0.78, 0.64, 0.46];
export const EARTH_ROAD   = [0.74, 0.64, 0.49];
export const LACQUER_RED  = [0.66, 0.20, 0.14];
export const LACQUER_BLK  = [0.18, 0.16, 0.14];
export const LOG_RAW      = [0.62, 0.52, 0.40];
export const LOG_DARK     = [0.38, 0.30, 0.22];
export const THATCH_GOLD  = [0.80, 0.69, 0.46];
export const THATCH_DARK  = [0.62, 0.54, 0.38];
export const BRONZE_GREEN = [0.34, 0.52, 0.44];
export const BRONZE_GOLD  = [0.86, 0.70, 0.36];
export const STONE_RAW    = [0.74, 0.72, 0.67];
export const SILK_OCHRE   = [0.88, 0.66, 0.28];
export const SILK_CRIMSON = [0.72, 0.22, 0.16];
export const SILK_WHITE   = [0.90, 0.85, 0.74];
export const POTTERY_RED  = [0.68, 0.44, 0.32];

// ---- Battered Rammed-Earth Rampart with Sharpened Log Palisade (木栅夯土墙)
export function palisadeWall(x0, x1, y, z0, h, baseT = 4.0, topT = 2.4, {
  stakes = true, tint = EARTH_WARM
} = {}) {
  const xMin = Math.min(x0, x1), xMax = Math.max(x0, x1), len = xMax - xMin;
  const hb = baseT / 2, ht = topT / 2, nx = Math.max(2, Math.round(len / 2.5));

  skin('rammed', (u, v) => [mix(xMin, xMax, u), y - mix(hb, ht, v), z0 + v * h], nx, 3, {
    uv: (u, v) => [u * len * 0.4, v * h * 0.4], tint, flip: false
  });
  skin('rammed', (u, v) => [mix(xMin, xMax, u), y + mix(hb, ht, v), z0 + v * h], nx, 3, {
    uv: (u, v) => [u * len * 0.4, v * h * 0.4], tint, flip: true
  });
  skin('rammed', (u, v) => [mix(xMin, xMax, u), mix(y - ht, y + ht, v), z0 + h], nx, 1, {
    uv: (u, v) => [u * len * 0.4, v * topT * 0.4], tint: EARTH_OCHRE
  });
  for (const [ex, flip] of [[xMin, true], [xMax, false]]) {
    skin('rammed', (u, v) => {
      const hw = mix(hb, ht, v);
      return [ex, y + mix(-hw, hw, u), z0 + v * h];
    }, 1, 2, { uv: (u, v) => [u * baseT * 0.4, v * h * 0.4], tint, flip });
  }
  // Sharpened log palisade stakes along south crest (春秋木栅女墙!)
  if (stakes) {
    const py = y - ht + 0.18;
    for (let x = xMin + 0.25; x <= xMax - 0.20; x += 0.42) {
      const sh = 1.45 + Math.sin(x * 3.1) * 0.16;
      tube('timber', [x, py, z0 + h - 0.15], [x, py, z0 + h + sh - 0.25], 0.095, { sides: 6, tint: LOG_DARK });
      tube('timber', [x, py, z0 + h + sh - 0.25], [x, py, z0 + h + sh], 0.095, { r1: 0.015, sides: 6, tint: LOG_RAW });
    }
    // Horizontal binding timber rails on stakes
    block('timber', [(xMin + xMax) / 2, py + 0.10, z0 + h + 0.45], [len, 0.12, 0.12], { tint: LOG_DARK });
    block('timber', [(xMin + xMax) / 2, py + 0.10, z0 + h + 0.98], [len, 0.12, 0.12], { tint: LOG_DARK });
  }
}

// ---- Steep Pre-Qin Woven Reed Thatch Roof with Crossed Gable Horns (叉手人字茅顶 — iconic Wu-Yue!)
export function hornThatchRoof(w, d, z0, rise, { overX = 0.65, overY = 0.72, tint = THATCH_GOLD } = {}) {
  const ew = w / 2 + overX, ed = d / 2 + overY;
  // Thick curved-bellied reed thatch slopes
  for (const sy of [-1, 1]) {
    skin('thatch', (u, v) => {
      const x = mix(-ew, ew, u);
      const y = sy * v * ed;
      const belly = 0.12 * Math.sin(v * Math.PI);
      return [x, y, z0 + rise * (1 - v) + belly];
    }, 8, 6, { uv: (u, v) => [u * ew * 1.2, v * ed * 1.5], tint, flip: sy > 0, both: true });
    // Thick cut-straw eave lip
    skin('thatch', (u, v) => [mix(-ew, ew, u), sy * ed, z0 - v * 0.28], 8, 2, {
      uv: (u, v) => [u * ew * 1.2, v * 0.4], tint: THATCH_DARK, flip: sy < 0
    });
  }
  // Lashed ridge pole + iconic Pre-Qin crossed gable-horn timbers (叉手屋角) projecting above ridge!
  tube('timber', [-ew - 0.18, 0, z0 + rise + 0.06], [ew + 0.18, 0, z0 + rise + 0.06], 0.10, { sides: 8, tint: LOG_DARK });
  for (const sx of [-1, 1]) {
    const gx = sx * (ew - 0.12);
    // Two diagonal bargeboards crossing past the ridge into proud V-horns!
    beam([gx, -ed - 0.06, z0 - 0.06], [gx, 0.52, z0 + rise + 0.62], 0.10, 0.12, { mat: 'timber', tint: LOG_DARK });
    beam([gx, ed + 0.06, z0 - 0.06], [gx, -0.52, z0 + rise + 0.62], 0.10, 0.12, { mat: 'timber', tint: LOG_DARK });
    // Reed-mat gable infill
    skin('rammed', (u, v) => {
      const y = mix(-d / 2, d / 2, u);
      const zMax = z0 + rise * (1 - Math.abs(y) / ed);
      return [sx * (w / 2), y, mix(z0 - 0.06, zMax, v)];
    }, 4, 2, { uv: (u, v) => [u * d * 0.4, v * rise * 0.4], tint: EARTH_OCHRE, flip: sx < 0 });
  }
}

// ---- Pre-Qin Royal Hall Straight Wide-Eave Tiled Roof (早期直坡庑殿瓦顶 — NO chiwei yet, clean archaic ridge!)
export function archaicHipRoof(w, d, z0, rise, { overX = 1.25, overY = 1.20, ridgeRatio = 0.46, tint = 0.70 } = {}) {
  const ew = w / 2 + overX, ed = d / 2 + overY;
  const rx = Math.max(0.10, ew * ridgeRatio), ry = 0.04;
  const lenY = Math.hypot(ed - ry, rise), lenX = Math.hypot(ew - rx, rise);
  const sag = rise * 0.04;

  tiled((u, s) => [u, mix(-ed, -ry, s / lenY), z0 + rise * (s / lenY) - sag * Math.sin((s / lenY) * Math.PI)],
    -ew, ew, lenY, { keep: (u, s) => Math.abs(u) <= mix(ew, rx, s / lenY) + 0.08, tint, under: true, rafters: 0.56, ends: true });
  tiled((u, s) => [-u, mix(ed, ry, s / lenY), z0 + rise * (s / lenY) - sag * Math.sin((s / lenY) * Math.PI)],
    -ew, ew, lenY, { keep: (u, s) => Math.abs(u) <= mix(ew, rx, s / lenY) + 0.08, tint, under: true, rafters: 0.56, ends: true });
  tiled((u, s) => [mix(-ew, -rx, s / lenX), -u, z0 + rise * (s / lenX) - sag * Math.sin((s / lenX) * Math.PI)],
    -ed, ed, lenX, { keep: (u, s) => Math.abs(u) <= mix(ed, ry, s / lenX) + 0.08, tint, under: true, rafters: 0.56, ends: true });
  tiled((u, s) => [mix(ew, rx, s / lenX), u, z0 + rise * (s / lenX) - sag * Math.sin((s / lenX) * Math.PI)],
    -ed, ed, lenX, { keep: (u, s) => Math.abs(u) <= mix(ed, ry, s / lenX) + 0.08, tint, under: true, rafters: 0.56, ends: true });

  // Heavy plain earthen-tile ridge & hip ribs (archaic Chunqiu — simple bronze end-caps, NO owl-tails yet!)
  block('tile', [0, 0, z0 + rise + 0.08], [rx * 2 + 0.30, 0.26, 0.24], { tint: STONE_RAW, r: 0.02 });
  for (const sx of [-1, 1]) {
    // Simple bronze bird-crest ridge-end cap (吴越玄鸟脊饰)
    tube('bronze', [sx * (rx + 0.12), 0, z0 + rise + 0.12], [sx * (rx + 0.26), 0, z0 + rise + 0.52], 0.08, { r1: 0.03, sides: 8, tint: BRONZE_GREEN });
    for (const sy of [-1, 1]) {
      beam([sx * rx, sy * ry, z0 + rise + 0.05], [sx * ew, sy * ed, z0 + 0.04], 0.16, 0.16, { mat: 'tile', tint: STONE_RAW });
    }
  }
  block('timber', [0, 0, z0 + 0.06], [ew * 1.90, ed * 1.90, 0.10], { tint: LOG_DARK });
}

// ---- Ganlan Wetland Stilt-House (干栏式竹木茅舍 — true hollow enterable Wu-Yue dwelling!)
// Exterior size, doorway, and open shuttered windows match the proximity-loaded interior 1:1!
export function ganlanStiltHouse(w = 5.8, d = 4.4, {
  deckH = 1.45, wallH = 2.45, seed = 1, ladderSide = -1, wallTint = EARTH_WARM
} = {}) {
  reseed(seed);
  const hw = w / 2, hd = d / 2, t = 0.24;
  // Driven raw-log stilt pilings down into mud/water (-1.8 .. deckH)
  for (const sx of [-hw + 0.2, 0, hw - 0.2]) {
    for (const sy of [-hd - 0.65, -hd + 0.2, hd - 0.2]) {
      tube('timber', [sx, sy, -1.75], [sx, sy, deckH + 0.06], 0.12, { sides: 7, tint: LOG_DARK });
    }
  }
  // Cross-bracing under stilts
  beam([-hw + 0.2, -hd - 0.55, 0.05], [hw - 0.2, -hd - 0.55, deckH - 0.15], 0.08, 0.08, { mat: 'timber', tint: LOG_DARK });
  beam([hw - 0.2, -hd - 0.55, 0.05], [-hw + 0.2, -hd - 0.55, deckH - 0.15], 0.08, 0.08, { mat: 'timber', tint: LOG_DARK });

  // Elevated plank veranda deck (with front porch extending -0.95 m)
  block('board', [0, -0.42, deckH - 0.06], [w + 0.45, d + 1.35, 0.12], { tint: LOG_RAW });
  // Low split-bamboo porch railing along front edge (open cleanly at center x in [-1.05, 1.05] for entry ramp!)
  for (const [x0, x1] of [[-hw, -1.05], [1.05, hw]]) {
    block('timber', [(x0 + x1) / 2, -hd - 0.96, deckH + 0.65], [x1 - x0, 0.08, 0.08], { tint: LOG_DARK });
  }
  for (const rx of [-hw, -1.05, 1.05, hw]) {
    tube('timber', [rx, -hd - 0.96, deckH], [rx, -hd - 0.96, deckH + wallH], 0.09, { sides: 7, tint: LOG_DARK });
  }
  // Walkable stepped plank entry ramp rising from boardwalk (z=0.92, y=-hd-2.6) up to stilt porch (z=deckH, y=-hd-0.96)!
  for (let s = 0; s < 5; s++) {
    const f = (s + 0.5) / 5;
    const ry = mix(-hd - 2.65, -hd - 0.95, f);
    const rz = mix(0.92, deckH, (s + 1) / 5);
    block('board', [0, ry, rz - 0.05], [1.95, 0.40, 0.09], { tint: LOG_RAW });
  }
  for (const sx of [-0.95, 0.95]) {
    beam([sx, -hd - 2.65, 0.88], [sx, -hd - 0.95, deckH - 0.04], 0.09, 0.11, { mat: 'timber', tint: LOG_DARK });
  }

  // Hollow wattle-and-daub cabin walls with REAL doorway & daylight window openings (ZERO fake dark door!)
  const wz = deckH + wallH / 2;
  const winW = 0.96, winH = 0.82, winZ0 = deckH + 0.96;
  // Back wall (y = +hd - t/2) with open daylight window at center!
  const bSw = (w - winW) / 2;
  block('rammed', [-hw + bSw / 2, hd - t / 2, wz], [bSw, t, wallH], { tint: wallTint });
  block('rammed', [hw - bSw / 2, hd - t / 2, wz], [bSw, t, wallH], { tint: wallTint });
  block('rammed', [0, hd - t / 2, deckH + (winZ0 - deckH) / 2], [winW + 0.04, t, winZ0 - deckH], { tint: wallTint });
  block('rammed', [0, hd - t / 2, winZ0 + winH + (deckH + wallH - (winZ0 + winH)) / 2], [winW + 0.04, t, deckH + wallH - (winZ0 + winH)], { tint: wallTint });
  for (const dx of [-winW * 0.25, 0, winW * 0.25]) {
    tube('timber', [dx, hd - t / 2, winZ0], [dx, hd - t / 2, winZ0 + winH], 0.022, { sides: 6, tint: LOG_RAW });
  }
  block('timber', [0, hd - t / 2, winZ0 - 0.04], [winW + 0.16, t + 0.06, 0.08], { tint: LOG_DARK });
  block('timber', [0, hd - t / 2, winZ0 + winH + 0.04], [winW + 0.16, t + 0.06, 0.08], { tint: LOG_DARK });

  // Side walls (x = ±(hw - t/2)) with open daylight window on one side!
  block('rammed', [-hw + t / 2, 0, wz], [t, d - t, wallH], { tint: wallTint });
  const sSw = (d - winW) / 2;
  block('rammed', [hw - t / 2, -hd + sSw / 2, wz], [t, sSw, wallH], { tint: wallTint });
  block('rammed', [hw - t / 2, hd - sSw / 2, wz], [t, sSw, wallH], { tint: wallTint });
  block('rammed', [hw - t / 2, 0, deckH + (winZ0 - deckH) / 2], [t, winW + 0.04, winZ0 - deckH], { tint: wallTint });
  block('rammed', [hw - t / 2, 0, winZ0 + winH + (deckH + wallH - (winZ0 + winH)) / 2], [t, winW + 0.04, deckH + wallH - (winZ0 + winH)], { tint: wallTint });
  for (const dy of [-winW * 0.25, 0, winW * 0.25]) {
    tube('timber', [hw - t / 2, dy, winZ0], [hw - t / 2, dy, winZ0 + winH], 0.022, { sides: 6, tint: LOG_RAW });
  }

  // Front wall (y = -hd + t/2) with REAL open-through doorway (w = 1.15, h = 1.88)!
  const dw = 1.15, dh = 1.88, sw = (w - dw) / 2;
  block('rammed', [-hw + sw / 2, -hd + t / 2, wz], [sw, t, wallH], { tint: wallTint });
  block('rammed', [hw - sw / 2, -hd + t / 2, wz], [sw, t, wallH], { tint: wallTint });
  block('rammed', [0, -hd + t / 2, deckH + dh + (wallH - dh) / 2], [dw + 0.06, t, wallH - dh], { tint: wallTint });
  // Door jambs, raised wooden threshold sill & lintel
  block('timber', [0, -hd + t / 2, deckH + 0.04], [dw + 0.24, t + 0.06, 0.08], { tint: LOG_DARK });
  block('timber', [-dw / 2 - 0.06, -hd + t / 2, deckH + dh / 2], [0.12, t + 0.06, dh], { tint: LOG_DARK });
  block('timber', [dw / 2 + 0.06, -hd + t / 2, deckH + dh / 2], [0.12, t + 0.06, dh], { tint: LOG_DARK });
  block('timber', [0, -hd + t / 2, deckH + dh + 0.06], [dw + 0.28, t + 0.08, 0.12], { tint: LOG_DARK });
  // Corner timber posts & weathered ceiling tie-beams visible from inside!
  for (const sx of [-hw + 0.14, hw - 0.14]) for (const sy of [-hd + 0.14, hd - 0.14]) {
    tube('timber', [sx, sy, deckH], [sx, sy, deckH + wallH], 0.10, { sides: 7, tint: LOG_DARK });
  }
  block('timber', [0, 0, deckH + wallH - 0.06], [w - 0.2, 0.14, 0.14], { tint: LOG_DARK });

  // Triangular wattle-and-daub gable end walls sealing the sloped roof attic from inside!
  const roofH = d * 0.52;
  for (const [gx, flip] of [[-hw + t / 2, true], [hw - t / 2, false]]) {
    skin('rammed', (u, v) => {
      const y = mix(-hd, hd, u);
      const peak = (1 - Math.abs(u * 2 - 1)) * roofH;
      return [gx, y, deckH + wallH + v * peak];
    }, 2, 2, { uv: (u, v) => [u * d * 0.4, v * roofH * 0.4], tint: wallTint, both: true, flip });
  }

  // Porch pottery jar & reed basket outside front entrance
  tube('pottery', [-hw * 0.65, -hd - 0.42, deckH + 0.01], [-hw * 0.65, -hd - 0.42, deckH + 0.48], 0.18, { r1: 0.12, sides: 10, tint: POTTERY_RED });
  // Steep overhanging horn-thatch roof (叉手人字茅顶) with subtle patched wear tint!
  hornThatchRoof(w, d + 1.1, deckH + wallH, roofH, { overX: 0.68, overY: 0.78, tint: rnd() < 0.5 ? THATCH_GOLD : THATCH_DARK });
}

// ---- Monumental 12-Bell Bronze Chime-Bell Altar Rack (春秋青铜编钟架!)
export function bronzeChimeRack(x, y, z = 0, { yaw = 0 } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 2.8, 1.1, 0.44);
    const span = 4.4, h = 2.65;
    // Twin sculpted crouching bronze-and-lacquer tiger base supports (虡)
    for (const sx of [-span / 2, span / 2]) {
      block('bronze', [sx, 0, 0.24], [0.58, 0.92, 0.48], { tint: BRONZE_GREEN, r: 0.04 });
      tube('lacquer', [sx, 0, 0.45], [sx, 0, h], 0.11, { sides: 10, tint: LACQUER_RED });
      // Gilded bronze dragon-head finial caps on rack ends
      tube('bronze', [sx, 0, h], [sx, 0, h + 0.26], 0.14, { r1: 0.06, sides: 8, tint: BRONZE_GOLD });
    }
    // Two horizontal lacquered suspension beams (簨)
    block('lacquer', [0, 0, h - 0.16], [span + 0.85, 0.18, 0.20], { tint: LACQUER_BLK, r: 0.015 });
    block('lacquer', [0, 0, h * 0.56], [span + 0.55, 0.16, 0.18], { tint: LACQUER_BLK, r: 0.015 });
    // Upper tier: 7 smaller high-pitched bronze chime-bells (钮钟)
    for (let i = 0; i < 7; i++) {
      const bx = mix(-span * 0.38, span * 0.38, i / 6);
      const sz = mix(0.28, 0.42, i / 6);
      tube('bronze', [bx, 0, h - 0.24], [bx, 0, h - 0.24 - sz], sz * 0.30, { r1: sz * 0.46, sides: 8, tint: i % 2 ? BRONZE_GOLD : BRONZE_GREEN });
    }
    // Lower tier: 5 massive low-pitched ritual yongzhong bells (甬钟) hanging tilted!
    for (let i = 0; i < 5; i++) {
      const bx = mix(-span * 0.36, span * 0.36, i / 4);
      const sz = mix(0.56, 0.82, i / 4);
      tube('bronze', [bx, 0, h * 0.52], [bx, -0.08, h * 0.52 - sz], sz * 0.24, { r1: sz * 0.42, sides: 8, tint: BRONZE_GREEN });
      tube('bronze', [bx, -0.06, h * 0.52 - sz * 0.82], [bx, -0.09, h * 0.52 - sz], sz * 0.41, { r1: sz * 0.43, sides: 8, tint: BRONZE_GOLD });
    }
  });
}

// ---- Massive Square Four-Legged Ritual Bronze Ding Cauldron (青铜方鼎!)
export function squareBronzeDing(x, y, z = 0, { scale = 1 } = {}) {
  const s = scale;
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.02, 0.9 * s, 0.75 * s, 0.45);
    block('stone', [0, 0, 0.10 * s], [1.45 * s, 1.15 * s, 0.20 * s], { tint: STONE_RAW, r: 0.02 });
    // Four sturdy cylindrical bronze legs
    for (const sx of [-0.42 * s, 0.42 * s]) for (const sy of [-0.30 * s, 0.30 * s]) {
      tube('bronze', [sx, sy, 0.18 * s], [sx, sy, 0.85 * s], 0.10 * s, { r1: 0.085 * s, sides: 10, tint: BRONZE_GREEN });
    }
    // Deep rectangular cauldron belly with raised taotie corner flanges
    block('bronze', [0, 0, 1.14 * s], [1.14 * s, 0.86 * s, 0.64 * s], { tint: BRONZE_GREEN, r: 0.03 });
    block('bronze', [0, 0, 1.46 * s], [1.26 * s, 0.96 * s, 0.09 * s], { tint: BRONZE_GOLD, r: 0.02 });
    // Twin upright loop handles (立耳) on rim
    for (const sx of [-0.48 * s, 0.48 * s]) {
      block('bronze', [sx, 0, 1.66 * s], [0.10 * s, 0.36 * s, 0.32 * s], { tint: BRONZE_GREEN, r: 0.02 });
    }
    // Glowing ritual embers inside cauldron
    block('ember', [0, 0, 1.46 * s], [0.88 * s, 0.62 * s, 0.08 * s], { tint: [1.0, 0.56, 0.16] });
  });
}

// ---- Two-Wheeled Spoked Bronze-Age War Chariot (春秋双轮战车!)
export function warChariot(x, y, z = 0, { yaw = 0 } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 1.6, 1.8, 0.42);
    const axleZ = 0.78, halfAxle = 1.18, wheelR = 0.76;
    // Heavy wooden axle & bronze hubcaps (青铜车軎)
    tube('timber', [-halfAxle - 0.18, 0, axleZ], [halfAxle + 0.18, 0, axleZ], 0.065, { sides: 8, tint: LOG_DARK });
    for (const sx of [-1, 1]) {
      const wx = sx * halfAxle;
      tube('bronze', [wx - sx * 0.12, 0, axleZ], [wx + sx * 0.24, 0, axleZ], 0.12, { r1: 0.08, sides: 10, tint: BRONZE_GOLD });
      // Multi-spoked chariot wheel (18 spokes + curved wooden felloe rim!)
      const rimPts = [];
      for (let i = 0; i <= 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        rimPts.push([wx, Math.cos(a) * wheelR, axleZ + Math.sin(a) * wheelR]);
      }
      splineTube('lacquer', rimPts, () => 0.055, { rows: 20, sides: 6, tint: LACQUER_BLK });
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        beam([wx, 0, axleZ], [wx, Math.cos(a) * wheelR, axleZ + Math.sin(a) * wheelR], 0.032, 0.032, { mat: 'lacquer', tint: LACQUER_RED });
      }
    }
    // Box cab (车舆) with black-and-red lacquered rail sides
    block('board', [0, 0, axleZ + 0.10], [1.42, 1.08, 0.08], { tint: LOG_RAW });
    block('lacquer', [0, -0.52, axleZ + 0.56], [1.44, 0.08, 0.88], { tint: LACQUER_BLK });
    block('lacquer', [-0.70, 0, axleZ + 0.52], [0.08, 1.08, 0.80], { tint: LACQUER_RED });
    block('lacquer', [0.70, 0, axleZ + 0.52], [0.08, 1.08, 0.80], { tint: LACQUER_RED });
    // Curved central draught pole (车辕) & yoke crossbar (车衡)
    const polePts = [[0, 0.3, axleZ + 0.04], [0, -1.2, axleZ - 0.10], [0, -2.6, axleZ + 0.24], [0, -3.4, axleZ + 0.58]];
    splineTube('lacquer', polePts, () => 0.058, { rows: 10, sides: 7, tint: LACQUER_RED });
    block('lacquer', [0, -3.35, axleZ + 0.58], [1.75, 0.09, 0.09], { tint: LACQUER_BLK });
    // Tall chariot battle banner pole with crimson & ochre silk streamer (旌旗)
    tube('lacquer', [-0.62, 0.42, axleZ + 0.10], [-0.62, 0.42, axleZ + 3.45], 0.045, { r1: 0.025, sides: 8, tint: LACQUER_BLK });
    cloth(-0.62, 0.44, axleZ + 3.35, 1.45, 0.72, SILK_CRIMSON, { dir: 1, folds: 3 });
  });
}

// ---- Wu-Yue Carved Bird-Prow War / Ferry Canoe (艅艎战舟)
export function wuyueCanoe(length = 8.4, width = 1.65, { warProw = true } = {}) {
  const hl = length / 2, hw = width / 2;
  // Sleek narrow dugout-and-plank canoe hull
  skin('timber', (u, v) => {
    const s = u * 2 - 1;
    const taper = Math.pow(Math.max(0.05, 1 - Math.pow(Math.abs(s), 2.1)), 0.60);
    const sheer = Math.pow(Math.abs(s), 2.2) * 0.72;
    const a = (v - 0.5) * Math.PI;
    return [s * hl, Math.sin(a) * hw * taper, -0.32 * Math.cos(a) + sheer + 0.24];
  }, 16, 7, { uv: (u, v) => [u * length * 0.6, v * 2.0], tint: LOG_DARK, both: true });
  // Rowers' benches
  for (const fx of [-0.55, -0.25, 0.05, 0.35]) {
    block('board', [fx * hl, 0, 0.30], [0.22, width * 0.78, 0.05], { tint: LOG_RAW });
  }
  // Sculpted proud Wu-Yue bird-head figurehead at prow (鸟首船头) + tall battle banner!
  if (warProw) {
    const prowPts = [[hl * 0.88, 0, 0.68], [hl + 0.35, 0, 1.25], [hl + 0.55, 0, 1.72], [hl + 0.92, 0, 1.62]];
    splineTube('lacquer', prowPts, t => mix(0.14, 0.04, t), { rows: 8, sides: 8, tint: LACQUER_RED });
    // Standing bronze halberd (青铜戈) & crimson pennant at stern
    tube('timber', [-hl * 0.62, 0.25, 0.25], [-hl * 0.62, 0.25, 2.85], 0.035, { sides: 6, tint: LOG_DARK });
    cloth(-hl * 0.62, 0.25, 2.80, 1.15, 0.52, SILK_OCHRE, { dir: 0, folds: 3 });
  }
  // Steering oar at stern
  beam([-hl * 0.74, 0.16, 0.52], [-hl - 1.35, -0.10, -0.24], 0.055, 0.055, { mat: 'timber', tint: LOG_RAW });
}

// ---- Pre-Qin Feathered Ritual Banner Standard (羽葆旌旗)
export function ritualBanner(x, y, z = 0, { height = 7.4, yaw = 0, mat = 'banner' } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 0.65, 0.65, 0.38);
    block('stone', [0, 0, 0.32], [0.58, 0.58, 0.64], { tint: STONE_RAW, r: 0.02 });
    tube('lacquer', [0, 0, 0.4], [0, 0, height], 0.095, { r1: 0.05, sides: 8, tint: LACQUER_BLK });
    // Bronze bird/spear finial & curved cross-bar
    tube('bronze', [0, 0, height], [0, 0, height + 0.52], 0.045, { r1: 0.015, sides: 8, tint: BRONZE_GOLD });
    beam([-0.62, 0, height - 0.32], [0.62, 0, height - 0.32], 0.055, 0.055, { mat: 'lacquer', tint: LACQUER_RED });
    // Swaying patterned silk banner
    const bw = 0.85, bh = 4.6, topZ = height - 0.36;
    skin(mat, (u, v) => {
      const wave = 0.16 * Math.sin(v * 5.0) * (0.2 + v);
      return [(u - 0.5) * bw * (1 - 0.15 * v), 0.12 + wave, topZ - v * bh];
    }, 4, 10, { uv: (u, v) => [u, v], tint: 1.0, both: true });
  });
}

// ---- Marsh Reeds & Ancient Wetland Willow
export function reedClump(x, y, z = 0, { count = 14, height = 1.95, seed = 1 } = {}) {
  reseed(seed);
  for (let i = 0; i < count; i++) {
    const a = U(0, Math.PI * 2), r = Math.sqrt(rnd()) * 0.72;
    const rx = x + Math.cos(a) * r, ry = y + Math.sin(a) * r;
    const h = height * U(0.65, 1.20);
    const lx = Math.cos(a) * U(0.14, 0.38), ly = Math.sin(a) * U(0.14, 0.38);
    splineTube('bark', [[rx, ry, z - 0.15], [rx + lx * 0.38, ry + ly * 0.38, z + h * 0.48], [rx + lx, ry + ly, z + h]],
      t => 0.022 * (1 - 0.6 * t), { rows: 4, sides: 5, tint: [0.42, 0.50, 0.28] });
    tube('thatch', [rx + lx * 0.85, ry + ly * 0.85, z + h * 0.84], [rx + lx * 1.12, ry + ly * 1.12, z + h + 0.24],
      0.038, { r1: 0.012, sides: 5, tint: [0.85, 0.79, 0.64] });
  }
}

export function wetlandWillow(high = 7.4, seed = 1) {
  reseed(seed);
  contactAO(0, 0, 0.03, 1.9, 1.9, 0.40);
  const lx = U(-0.6, 0.6), ly = U(-0.6, 0.6), th = high * 0.46;
  splineTube('bark', [[0, 0, -0.2], [lx * 0.25, ly * 0.25, th * 0.36], [lx * 0.65, ly * 0.65, th * 0.72], [lx, ly, th]],
    t => mix(0.42, 0.20, t) * (1 + 0.26 * Math.pow(1 - t, 3)), { rows: 10, sides: 10, tint: [0.56, 0.52, 0.44] });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + U(-0.32, 0.32);
    const reach = high * U(0.34, 0.48), topZ = th + high * U(0.28, 0.46);
    const mid = [lx + Math.cos(a) * reach * 0.55, ly + Math.sin(a) * reach * 0.55, th + (topZ - th) * 0.65];
    const tip = [lx + Math.cos(a) * reach, ly + Math.sin(a) * reach, topZ];
    splineTube('bark', [[lx, ly, th - 0.1], mid, tip], t => mix(0.18, 0.045, t), { rows: 7, sides: 7, tint: [0.54, 0.50, 0.42] });
    for (let j = 0; j < 7; j++) {
      const ca = a + U(-0.9, 0.9), cr = reach * U(0.40, 1.12);
      const fx = lx + Math.cos(ca) * cr, fy = ly + Math.sin(ca) * cr;
      const fz = mix(th + 0.4, topZ + 0.7, rnd());
      const outer = clamp((cr / reach - 0.3) * 1.1, 0, 1);
      const cardTint = [mix(0.40, 0.82, outer), mix(0.54, 0.90, outer), mix(0.30, 0.54, outer)];
      const cw = U(1.5, 2.3), ch = U(1.9, 3.0), yaw = U(0, Math.PI), c = Math.cos(yaw), s = Math.sin(yaw);
      quad('leaf',
        [fx - c * cw / 2, fy - s * cw / 2, fz - ch * 0.65],
        [fx + c * cw / 2, fy + s * cw / 2, fz - ch * 0.65],
        [fx + c * cw / 2, fy + s * cw / 2, fz + ch * 0.35],
        [fx - c * cw / 2, fy - s * cw / 2, fz + ch * 0.35],
        [-s, c, 0.25], { tint: cardTint, open: 0.75 + 0.25 * outer });
    }
  }
}

// ---- Iron/Bronze Fire-Beacon Basket on Tall Timber Tripod (春秋烽燧火盆)
export function fireBeacon(x, y, z = 0, { height = 2.0, lit = true } = {}) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.02, 0.68, 0.68, 0.40);
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      beam([Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0], [Math.cos(a) * 0.18, Math.sin(a) * 0.18, height], 0.07, 0.07, { mat: 'timber', tint: LOG_DARK });
    }
    tube('bronze', [0, 0, height - 0.12], [0, 0, height + 0.30], 0.24, { r1: 0.48, sides: 10, tint: BRONZE_GREEN });
    if (lit) {
      tube('ember', [0, 0, height + 0.14], [0, 0, height + 0.32], 0.36, { r1: 0.24, sides: 10, tint: [1.0, 0.56, 0.16] });
      tube('flame', [0, 0, height + 0.28], [0, 0, height + 0.85], 0.19, { r1: 0.02, sides: 8, tint: [1.0, 0.72, 0.26] });
    }
  });
}
