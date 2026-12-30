// Small reusable Spring & Autumn (~500 BCE, 春秋吴越) architectural pieces, furniture & goods.
// Strictly exclusive to Chunqiu — NEVER shared with Qin, Six Dynasties, or 1910.
// Historical fidelity: rammed earth, wattle-and-daub, raw timber, reed thatch & early tiles,
// bronze & stamped pottery, low lacquer tables (漆案/木俎) and woven floor mats (筵席) — ZERO chairs!
import {
  EARTH_WARM, EARTH_OCHRE, LACQUER_RED, LACQUER_BLK,
  LOG_RAW, LOG_DARK, THATCH_GOLD, THATCH_DARK, BRONZE_GREEN, BRONZE_GOLD,
  STONE_RAW, SILK_OCHRE, SILK_CRIMSON, SILK_WHITE, POTTERY_RED,
  block, beam, tube, skin, within, cloth,
  reseed, rnd, U, mix, contactAO, splineTube, hornThatchRoof
} from './chunqiu-kit.js';

// ---- 1. ARCHITECTURAL SHELL PIECES ----

// Open-through timber doorway frame with raised wooden threshold sill (no fake dark wall!)
export function cqDoorFrame(x, y, z, w = 1.15, h = 1.88, { axis = 'x', thick = 0.30 } = {}) {
  if (axis === 'x') {
    block('timber', [x, y, z + 0.05], [w + 0.24, thick + 0.06, 0.10], { tint: LOG_DARK });
    block('timber', [x - w / 2 - 0.06, y, z + h / 2], [0.12, thick + 0.06, h], { tint: LOG_DARK });
    block('timber', [x + w / 2 + 0.06, y, z + h / 2], [0.12, thick + 0.06, h], { tint: LOG_DARK });
    block('timber', [x, y, z + h + 0.07], [w + 0.30, thick + 0.08, 0.14], { tint: LOG_DARK });
  } else {
    block('timber', [x, y, z + 0.05], [thick + 0.06, w + 0.24, 0.10], { tint: LOG_DARK });
    block('timber', [x, y - w / 2 - 0.06, z + h / 2], [thick + 0.06, 0.12, h], { tint: LOG_DARK });
    block('timber', [x, y + w / 2 + 0.06, z + h / 2], [thick + 0.06, 0.12, h], { tint: LOG_DARK });
    block('timber', [x, y, z + h + 0.07], [thick + 0.08, w + 0.30, 0.14], { tint: LOG_DARK });
  }
}

// Open-through Chunqiu timber-framed shuttered window (daylight genuinely enters room!)
export function cqWindowFrame(x, y, z, w = 0.96, h = 0.82, { axis = 'x', thick = 0.30, propOpen = true } = {}) {
  if (axis === 'x') {
    block('timber', [x, y, z - h / 2 - 0.04], [w + 0.18, thick + 0.08, 0.09], { tint: LOG_DARK });
    block('timber', [x, y, z + h / 2 + 0.04], [w + 0.18, thick + 0.08, 0.09], { tint: LOG_DARK });
    block('timber', [x - w / 2 - 0.04, y, z], [0.09, thick + 0.06, h], { tint: LOG_DARK });
    block('timber', [x + w / 2 + 0.04, y, z], [0.09, thick + 0.06, h], { tint: LOG_DARK });
    // Slender vertical bamboo/wood slats letting sunlight stream through
    for (const dx of [-w * 0.25, 0, w * 0.25]) {
      tube('timber', [x + dx, y, z - h / 2], [x + dx, y, z + h / 2], 0.022, { sides: 6, tint: LOG_RAW });
    }
    // Propped-up woven reed sun-shutter outside window
    if (propOpen) {
      beam([x - w * 0.38, y - thick * 0.5, z - h * 0.42], [x - w * 0.38, y - thick * 0.5 - 0.48, z + h * 0.22], 0.03, 0.03, { mat: 'timber', tint: LOG_RAW });
      beam([x + w * 0.38, y - thick * 0.5, z - h * 0.42], [x + w * 0.38, y - thick * 0.5 - 0.48, z + h * 0.22], 0.03, 0.03, { mat: 'timber', tint: LOG_RAW });
      skin('thatch', (u, v) => [x + (u - 0.5) * w, y - thick * 0.5 - v * 0.55, z + h * 0.48 - v * 0.28], 2, 2, { tint: THATCH_GOLD, both: true });
    }
  } else {
    block('timber', [x, y, z - h / 2 - 0.04], [thick + 0.08, w + 0.18, 0.09], { tint: LOG_DARK });
    block('timber', [x, y, z + h / 2 + 0.04], [thick + 0.08, w + 0.18, 0.09], { tint: LOG_DARK });
    block('timber', [x, y - w / 2 - 0.04, z], [thick + 0.06, 0.09, h], { tint: LOG_DARK });
    block('timber', [x, y + w / 2 + 0.04, z], [thick + 0.06, 0.09, h], { tint: LOG_DARK });
    for (const dy of [-w * 0.25, 0, w * 0.25]) {
      tube('timber', [x, y + dy, z - h / 2], [x, y + dy, z + h / 2], 0.022, { sides: 6, tint: LOG_RAW });
    }
  }
}

// Wall segment with a real rectangular cutout (door or window) so interior & exterior match 1:1!
export function cqWallWithOpening(x0, x1, y, z0, h, thick, openCenter, openW, openZ0, openH, {
  tint = EARTH_WARM, mat = 'rammed'
} = {}) {
  const xMin = Math.min(x0, x1), xMax = Math.max(x0, x1);
  const oL = Math.max(xMin, openCenter - openW / 2);
  const oR = Math.min(xMax, openCenter + openW / 2);
  if (oL > xMin + 0.04) {
    block(mat, [(xMin + oL) / 2, y, z0 + h / 2], [oL - xMin, thick, h], { tint });
  }
  if (xMax > oR + 0.04) {
    block(mat, [(oR + xMax) / 2, y, z0 + h / 2], [xMax - oR, thick, h], { tint });
  }
  if (openZ0 > z0 + 0.04) {
    block(mat, [(oL + oR) / 2, y, z0 + (openZ0 - z0) / 2], [oR - oL + 0.02, thick, openZ0 - z0], { tint });
  }
  const topH = (z0 + h) - (openZ0 + openH);
  if (topH > 0.04) {
    block(mat, [(oL + oR) / 2, y, openZ0 + openH + topH / 2], [oR - oL + 0.02, thick, topH], { tint });
  }
}

// Walkable raw-timber stair/ramp run connecting decks & watchtowers
export function cqTimberStairs(x0, y0, z0, x1, y1, z1, width = 1.45, steps = 10, { rails = true } = {}) {
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
  const ang = Math.atan2(dy, dx);
  const nx = -dy / len, ny = dx / len;
  // Twin inclined side stringer logs
  for (const s of [-width / 2, width / 2]) {
    beam([x0 + nx * s, y0 + ny * s, z0 - 0.05], [x1 + nx * s, y1 + ny * s, z1 - 0.05], 0.11, 0.14, { mat: 'timber', tint: LOG_DARK });
    if (rails) {
      beam([x0 + nx * s, y0 + ny * s, z0 + 0.88], [x1 + nx * s, y1 + ny * s, z1 + 0.88], 0.06, 0.06, { mat: 'timber', tint: LOG_RAW });
      for (const f of [0, 0.35, 0.7, 1.0]) {
        const px = mix(x0, x1, f) + nx * s, py = mix(y0, y1, f) + ny * s, pz = mix(z0, z1, f);
        tube('timber', [px, py, pz - 0.08], [px, py, pz + 0.92], 0.045, { sides: 6, tint: LOG_DARK });
      }
    }
  }
  // Solid plank steps
  const treadD = len / steps;
  for (let i = 0; i < steps; i++) {
    const f = (i + 0.5) / steps;
    const sx = mix(x0, x1, f), sy = mix(y0, y1, f), sz = mix(z0, z1, (i + 1) / steps);
    within([sx, sy, sz - 0.04], { angle: ang - Math.PI / 2 }, () => {
      block('board', [0, 0, 0], [width + 0.06, treadD + 0.08, 0.08], { tint: LOG_RAW });
    });
  }
}

// ---- 2. PERIOD-TRUE CHUNQIU FURNITURE & GOODS (NO CHAIRS!) ----

// Woven rush/reed floor mat (筵席) with dark lacquered cloth border
export function cqFloorMat(x, y, z, w = 1.65, d = 1.05, yaw = 0, { tint = THATCH_GOLD, border = LACQUER_BLK } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.005, w * 0.55, d * 0.55, 0.22);
    block('lacquer', [0, 0, 0.018], [w + 0.08, d + 0.08, 0.032], { tint: border });
    block('thatch', [0, 0, 0.032], [w, d, 0.024], { tint });
  });
}

// Low Pre-Qin lacquered dining/offering table (漆案 / 木俎 — height 0.34 m for floor-mat seating!)
export function cqLowTable(x, y, z, w = 1.15, d = 0.62, yaw = 0, {
  topTint = LACQUER_RED, legTint = LACQUER_BLK, height = 0.34
} = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.005, w * 0.55, d * 0.55, 0.34);
    block('lacquer', [0, 0, height], [w, d, 0.055], { tint: topTint, r: 0.01 });
    // Raised lacquer edge lip
    block('lacquer', [0, -d / 2 + 0.02, height + 0.03], [w, 0.035, 0.03], { tint: legTint });
    block('lacquer', [0, d / 2 - 0.02, height + 0.03], [w, 0.035, 0.03], { tint: legTint });
    // Two wide plank slab legs (authentic Pre-Qin zu/an form!)
    for (const sx of [-w * 0.38, w * 0.38]) {
      block('lacquer', [sx, 0, height / 2], [0.06, d * 0.84, height], { tint: legTint });
    }
  });
}

// Authentic Wu-Yue pottery vessels: 'li' (tripod cooking pot 陶鬲), 'guan' (jar 印纹陶罐), 'weng' (tall wine vat 陶瓮), 'dou' (footed dish 陶豆)
export function cqPottery(x, y, z, kind = 'guan', scale = 1.0, { tint = POTTERY_RED } = {}) {
  const s = scale;
  within([x, y, z], {}, () => {
    if (kind === 'li') {
      // Three hollow-udder tripod legs (陶鬲)
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3;
        tube('pottery', [Math.cos(a) * 0.14 * s, Math.sin(a) * 0.14 * s, 0], [Math.cos(a) * 0.09 * s, Math.sin(a) * 0.09 * s, 0.22 * s], 0.065 * s, { r1: 0.09 * s, sides: 8, tint });
      }
      tube('pottery', [0, 0, 0.18 * s], [0, 0, 0.36 * s], 0.18 * s, { r1: 0.15 * s, sides: 10, tint });
      tube('pottery', [0, 0, 0.35 * s], [0, 0, 0.40 * s], 0.15 * s, { r1: 0.19 * s, sides: 10, tint });
    } else if (kind === 'weng') {
      contactAO(0, 0, 0.01, 0.34 * s, 0.34 * s, 0.32);
      tube('pottery', [0, 0, 0], [0, 0, 0.42 * s], 0.16 * s, { r1: 0.29 * s, sides: 12, tint });
      tube('pottery', [0, 0, 0.42 * s], [0, 0, 0.72 * s], 0.29 * s, { r1: 0.14 * s, sides: 12, tint });
      tube('pottery', [0, 0, 0.72 * s], [0, 0, 0.80 * s], 0.14 * s, { r1: 0.18 * s, sides: 12, tint });
    } else if (kind === 'dou') {
      tube('pottery', [0, 0, 0], [0, 0, 0.14 * s], 0.08 * s, { r1: 0.04 * s, sides: 8, tint });
      tube('pottery', [0, 0, 0.14 * s], [0, 0, 0.24 * s], 0.04 * s, { r1: 0.14 * s, sides: 10, tint });
    } else {
      tube('pottery', [0, 0, 0], [0, 0, 0.22 * s], 0.11 * s, { r1: 0.18 * s, sides: 10, tint });
      tube('pottery', [0, 0, 0.22 * s], [0, 0, 0.36 * s], 0.18 * s, { r1: 0.11 * s, sides: 10, tint });
      tube('pottery', [0, 0, 0.36 * s], [0, 0, 0.41 * s], 0.11 * s, { r1: 0.13 * s, sides: 10, tint });
    }
  });
}

// Bronze ritual vessels: 'zun' (tall wine vase), 'gui' (two-handled grain bowl), 'pan' (wide basin), 'cup' (lacquer ear-cup 耳杯)
export function cqBronzeVessel(x, y, z, kind = 'zun', scale = 1.0) {
  const s = scale;
  within([x, y, z], {}, () => {
    if (kind === 'gui') {
      tube('bronze', [0, 0, 0], [0, 0, 0.09 * s], 0.15 * s, { r1: 0.12 * s, sides: 10, tint: BRONZE_GREEN });
      tube('bronze', [0, 0, 0.09 * s], [0, 0, 0.28 * s], 0.18 * s, { r1: 0.20 * s, sides: 10, tint: BRONZE_GOLD });
      for (const sx of [-0.22 * s, 0.22 * s]) {
        block('bronze', [sx, 0, 0.19 * s], [0.05 * s, 0.04 * s, 0.14 * s], { tint: BRONZE_GREEN });
      }
    } else if (kind === 'pan') {
      tube('bronze', [0, 0, 0], [0, 0, 0.08 * s], 0.22 * s, { r1: 0.20 * s, sides: 12, tint: BRONZE_GREEN });
      tube('bronze', [0, 0, 0.08 * s], [0, 0, 0.20 * s], 0.24 * s, { r1: 0.34 * s, sides: 12, tint: BRONZE_GOLD });
    } else if (kind === 'cup') {
      block('lacquer', [0, 0, 0.04 * s], [0.16 * s, 0.10 * s, 0.06 * s], { tint: LACQUER_RED, r: 0.015 });
      block('lacquer', [0, -0.06 * s, 0.06 * s], [0.10 * s, 0.03 * s, 0.02 * s], { tint: LACQUER_BLK });
      block('lacquer', [0, 0.06 * s, 0.06 * s], [0.10 * s, 0.03 * s, 0.02 * s], { tint: LACQUER_BLK });
    } else {
      tube('bronze', [0, 0, 0], [0, 0, 0.16 * s], 0.11 * s, { r1: 0.15 * s, sides: 10, tint: BRONZE_GREEN });
      tube('bronze', [0, 0, 0.16 * s], [0, 0, 0.44 * s], 0.12 * s, { r1: 0.21 * s, sides: 10, tint: BRONZE_GOLD });
    }
  });
}

// Sunken indoor clay floor hearth (地灶) with stones, embers, flame & tripod cooking pot
export function cqClayHearth(x, y, z, { lit = true, pot = true } = {}) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.005, 0.68, 0.68, 0.36);
    block('rammed', [0, 0, 0.08], [1.12, 1.12, 0.16], { tint: EARTH_OCHRE, r: 0.03 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      block('stone', [Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.19], [0.22, 0.18, 0.14], { tint: STONE_RAW, r: 0.02 });
    }
    // Charred firewood logs
    beam([-0.26, -0.10, 0.17], [0.24, 0.12, 0.21], 0.06, 0.06, { mat: 'timber', tint: LOG_DARK });
    beam([-0.14, 0.22, 0.17], [0.20, -0.18, 0.22], 0.055, 0.055, { mat: 'timber', tint: LOG_DARK });
    if (lit) {
      tube('ember', [0, 0, 0.14], [0, 0, 0.24], 0.28, { r1: 0.18, sides: 8, tint: [1.0, 0.50, 0.14] });
      tube('flame', [0, 0, 0.22], [0, 0, 0.50], 0.12, { r1: 0.02, sides: 7, tint: [1.0, 0.72, 0.24] });
    }
    if (pot) {
      cqPottery(0, 0, 0.16, 'li', 1.05, { tint: [0.42, 0.28, 0.20] });
    }
  });
}

// Pre-Qin timber weaving frame (原始织机) with stretched ochre hemp cloth
export function cqLoom(x, y, z, yaw = 0) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.01, 0.85, 0.95, 0.32);
    for (const sx of [-0.62, 0.62]) {
      block('timber', [sx, 0, 0.07], [0.09, 1.55, 0.12], { tint: LOG_DARK });
      tube('timber', [sx, 0.58, 0.08], [sx, 0.58, 1.28], 0.05, { sides: 7, tint: LOG_DARK });
      beam([sx, -0.62, 0.12], [sx, 0.58, 1.12], 0.055, 0.055, { mat: 'timber', tint: LOG_RAW });
    }
    tube('timber', [-0.70, 0.58, 1.12], [0.70, 0.58, 1.12], 0.045, { sides: 7, tint: LOG_RAW });
    tube('timber', [-0.70, -0.58, 0.28], [0.70, -0.58, 0.28], 0.045, { sides: 7, tint: LOG_RAW });
    // Stretched woven ochre cloth sheet on the loom
    skin('cloth', (u, v) => [mix(-0.52, 0.52, u), mix(-0.56, 0.54, v), mix(0.30, 1.08, v)], 3, 4, {
      tint: SILK_OCHRE, both: true
    });
    // Low woven seat mat for the weaver (no chair!)
    cqFloorMat(0, -0.98, 0, 0.95, 0.65, 0);
  });
}

// Woven conical bamboo fish trap (竹鱼笼)
export function cqFishTrap(x, y, z, yaw = 0) {
  within([x, y, z], { angle: yaw }, () => {
    tube('thatch', [0, 0, 0.22], [0, 0.95, 0.22], 0.22, { r1: 0.08, sides: 9, tint: THATCH_GOLD });
    tube('timber', [0, 0.04, 0.22], [0, 0.08, 0.22], 0.23, { sides: 9, tint: LOG_DARK });
    tube('timber', [0, 0.48, 0.22], [0, 0.52, 0.22], 0.16, { sides: 9, tint: LOG_DARK });
  });
}

// Coiled woven-reed rice/millet storage bin (稻囤)
export function cqGrainBin(x, y, z, scale = 1.0) {
  const s = scale;
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 0.55 * s, 0.55 * s, 0.34);
    tube('thatch', [0, 0, 0], [0, 0, 0.92 * s], 0.48 * s, { r1: 0.44 * s, sides: 12, tint: THATCH_GOLD });
    tube('timber', [0, 0, 0.25 * s], [0, 0, 0.30 * s], 0.49 * s, { sides: 12, tint: LOG_DARK });
    tube('timber', [0, 0, 0.65 * s], [0, 0, 0.70 * s], 0.47 * s, { sides: 12, tint: LOG_DARK });
    // Conical reed lid
    tube('thatch', [0, 0, 0.90 * s], [0, 0, 1.15 * s], 0.50 * s, { r1: 0.06 * s, sides: 10, tint: THATCH_DARK });
  });
}

// Hanging rafters bundles: 'fish' (dried river fish), 'herbs' (dried wetland medicinal herbs), 'gourd' (calabash)
export function cqHangingBundle(x, y, zTop, kind = 'herbs', count = 3) {
  for (let i = 0; i < count; i++) {
    const dx = (i - (count - 1) / 2) * 0.28;
    tube('timber', [x + dx, y, zTop], [x + dx, y, zTop - 0.35], 0.012, { sides: 5, tint: LOG_DARK });
    if (kind === 'fish') {
      tube('pottery', [x + dx, y, zTop - 0.34], [x + dx, y, zTop - 0.78], 0.03, { r1: 0.08, sides: 6, tint: [0.58, 0.48, 0.36] });
    } else if (kind === 'gourd') {
      tube('thatch', [x + dx, y, zTop - 0.34], [x + dx, y, zTop - 0.56], 0.05, { r1: 0.11, sides: 8, tint: [0.82, 0.68, 0.34] });
    } else {
      tube('grass', [x + dx, y, zTop - 0.32], [x + dx, y, zTop - 0.78], 0.04, { r1: 0.11, sides: 7, tint: [0.34, 0.48, 0.24] });
    }
  }
}

// Pre-Qin potter's low turntable wheel (原始陶轮)
export function cqPotterWheel(x, y, z) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 0.55, 0.55, 0.30);
    tube('timber', [0, 0, 0], [0, 0, 0.26], 0.14, { r1: 0.10, sides: 8, tint: LOG_DARK });
    tube('board', [0, 0, 0.26], [0, 0, 0.34], 0.44, { r1: 0.44, sides: 14, tint: LOG_RAW });
    cqPottery(0, 0, 0.34, 'guan', 0.85, { tint: [0.52, 0.42, 0.34] });
    cqFloorMat(0, -0.78, 0, 0.90, 0.60, 0);
  });
}

// Oracle tortoise-shell divination mat (龟甲占卜席)
export function cqDivinationMat(x, y, z, yaw = 0) {
  within([x, y, z], { angle: yaw }, () => {
    cqFloorMat(0, 0, 0, 1.55, 1.15, 0, { tint: THATCH_GOLD, border: LACQUER_RED });
    cqLowTable(0, 0.20, 0.02, 0.92, 0.52, 0, { topTint: LACQUER_BLK, legTint: LACQUER_RED, height: 0.28 });
    // Oval tortoise plastron shell on the low divination table
    block('thatch', [0, 0.20, 0.33], [0.30, 0.22, 0.04], { tint: [0.76, 0.64, 0.40], r: 0.02 });
    // Bronze burning poker & bundle of yarrow stalks
    tube('bronze', [-0.28, 0.16, 0.32], [0.24, 0.26, 0.32], 0.015, { sides: 6, tint: BRONZE_GOLD });
    tube('thatch', [0.32, 0.08, 0.33], [0.32, 0.34, 0.33], 0.04, { sides: 6, tint: THATCH_GOLD });
  });
}

// Pegged split-log wall shelf stocked with Wu-Yue pottery & bronze vessels
export function cqTimberShelf(x, y, z, w = 1.85, yaw = 0, { stock = 'pottery' } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.01, w * 0.52, 0.32, 0.30);
    for (const sx of [-w / 2 + 0.08, w / 2 - 0.08]) {
      block('timber', [sx, 0, 0.78], [0.09, 0.42, 1.56], { tint: LOG_DARK });
    }
    for (const sz of [0.42, 0.94, 1.44]) {
      block('board', [0, 0, sz], [w, 0.42, 0.06], { tint: LOG_RAW });
    }
    if (stock === 'pottery') {
      cqPottery(-w * 0.30, 0, 0.45, 'guan', 0.85);
      cqPottery(0.05, 0, 0.45, 'li', 0.80);
      cqPottery(w * 0.32, 0, 0.45, 'dou', 0.95);
      cqPottery(-w * 0.22, 0, 0.97, 'guan', 0.75, { tint: [0.58, 0.48, 0.38] });
      cqPottery(w * 0.20, 0, 0.97, 'dou', 0.90);
    } else if (stock === 'bronze') {
      cqBronzeVessel(-w * 0.28, 0, 0.45, 'zun', 0.9);
      cqBronzeVessel(0.05, 0, 0.45, 'gui', 0.9);
      cqBronzeVessel(w * 0.32, 0, 0.45, 'pan', 0.8);
      cqBronzeVessel(-w * 0.20, 0, 0.97, 'cup', 1.1);
      cqBronzeVessel(w * 0.12, 0, 0.97, 'cup', 1.1);
    } else if (stock === 'cloth') {
      const tints = [SILK_OCHRE, SILK_CRIMSON, SILK_WHITE, THATCH_GOLD];
      for (let i = 0; i < 4; i++) {
        tube('cloth', [-w * 0.32 + i * (w * 0.21), -0.15, 0.54], [-w * 0.32 + i * (w * 0.21), 0.15, 0.54], 0.09, { sides: 8, tint: tints[i] });
      }
      for (let i = 0; i < 3; i++) {
        tube('cloth', [-w * 0.24 + i * (w * 0.24), -0.15, 1.06], [-w * 0.24 + i * (w * 0.24), 0.15, 1.06], 0.085, { sides: 8, tint: tints[(i + 1) % 4] });
      }
    }
  });
}

// Wu-Yue bronze sword & halberd weapon rack (剑戟架)
export function cqWeaponRack(x, y, z, yaw = 0, { kind = 'swords' } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.01, 0.95, 0.36, 0.30);
    block('lacquer', [-0.82, 0, 0.68], [0.09, 0.34, 1.36], { tint: LACQUER_BLK });
    block('lacquer', [0.82, 0, 0.68], [0.09, 0.34, 1.36], { tint: LACQUER_BLK });
    block('lacquer', [0, 0, 0.44], [1.78, 0.08, 0.08], { tint: LACQUER_RED });
    block('lacquer', [0, 0, 1.04], [1.78, 0.08, 0.08], { tint: LACQUER_RED });
    if (kind === 'halberds') {
      for (let i = 0; i < 5; i++) {
        const hx = mix(-0.62, 0.62, i / 4);
        tube('timber', [hx, 0, 0.04], [hx, 0, 2.25], 0.024, { sides: 6, tint: LOG_DARK });
        block('bronze', [hx + 0.12, 0, 2.15], [0.24, 0.025, 0.06], { tint: BRONZE_GOLD });
      }
    } else {
      for (const sz of [0.56, 0.78, 1.00, 1.20]) {
        block('bronze', [0, -0.04, sz], [1.15, 0.025, 0.065], { tint: BRONZE_GOLD });
        block('lacquer', [-0.60, -0.04, sz], [0.20, 0.045, 0.045], { tint: LACQUER_BLK });
        block('bronze', [-0.48, -0.04, sz], [0.05, 0.055, 0.14], { tint: BRONZE_GREEN });
      }
    }
  });
}

// Foundry bronze-casting workbench with clay bivalve sword molds & bronze ingots
export function cqCastingBench(x, y, z, yaw = 0) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.01, 1.1, 0.55, 0.34);
    block('board', [0, 0, 0.66], [2.10, 0.85, 0.10], { tint: LOG_RAW });
    for (const sx of [-0.88, 0.88]) {
      block('timber', [sx, 0, 0.32], [0.14, 0.72, 0.64], { tint: LOG_DARK });
    }
    // Clay bivalve sword molds (陶范)
    block('rammed', [-0.52, 0.04, 0.76], [0.82, 0.24, 0.10], { tint: EARTH_OCHRE });
    block('rammed', [-0.52, -0.22, 0.76], [0.82, 0.24, 0.10], { tint: EARTH_WARM });
    // Stacked gleaming bronze ingots (铜锭)
    for (let i = 0; i < 3; i++) {
      block('bronze', [0.42 + i * 0.18, 0.10, 0.76], [0.14, 0.28, 0.09], { tint: i % 2 ? BRONZE_GOLD : BRONZE_GREEN });
    }
    // Finished Wu-Yue jian blade laid out for inspection
    block('bronze', [0.35, -0.22, 0.74], [0.95, 0.06, 0.02], { tint: BRONZE_GOLD });
  });
}

// Heavy horizontal Water-Gate sluice winch capstan (水闸绞车) with coiled hemp ropes
export function cqWinchCapstan(x, y, z) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 1.4, 0.65, 0.36);
    for (const sx of [-1.25, 1.25]) {
      block('timber', [sx, 0, 0.56], [0.18, 0.55, 1.12], { tint: LOG_DARK });
    }
    tube('timber', [-1.35, 0, 0.88], [1.35, 0, 0.88], 0.22, { sides: 10, tint: LOG_RAW });
    // Wound hemp rope coils around drum
    for (const rx of [-0.75, -0.60, 0.60, 0.75]) {
      tube('thatch', [rx - 0.06, 0, 0.88], [rx + 0.06, 0, 0.88], 0.26, { sides: 10, tint: THATCH_GOLD });
    }
    // Radial handspike turning bars
    for (const sx of [-1.42, 1.42]) {
      beam([sx, -0.58, 0.88], [sx, 0.58, 0.88], 0.06, 0.06, { mat: 'timber', tint: LOG_DARK });
      beam([sx, 0, 0.30], [sx, 0, 1.46], 0.06, 0.06, { mat: 'timber', tint: LOG_DARK });
    }
  });
}

// Fluttering village hemp laundry & fishing net line (living wetland detail!)
export function cqLaundryLine(x0, y0, x1, y1, z = 2.45) {
  beam([x0, y0, z], [x1, y1, z], 0.018, 0.018, { mat: 'timber', tint: LOG_DARK });
  const tints = [SILK_WHITE, SILK_OCHRE, [0.46, 0.52, 0.44]];
  for (let i = 0; i < 3; i++) {
    const f = (i + 0.8) / 3.6;
    const lx = mix(x0, x1, f), ly = mix(y0, y1, f);
    cloth(lx, ly, z - 0.04, 0.72, 0.86, tints[i % tints.length], { dir: 0, folds: 3 });
  }
}

// Compact Boatwright's Thatch Timber Shed shell (hollow & enterable!)
export function cqBoatShedShell(w = 4.6, d = 3.6, h = 2.45) {
  const hw = w / 2, hd = d / 2, t = 0.24;
  contactAO(0, 0, 0.01, w * 0.62, d * 0.62, 0.36);
  block('board', [0, 0, 0.08], [w + 0.3, d + 0.3, 0.16], { tint: LOG_RAW });
  // Back wall (y = +hd) with open window
  cqWallWithOpening(-hw, hw, hd - t / 2, 0.16, h, t, 0, 0.92, 1.15, 0.78, { tint: EARTH_OCHRE });
  cqWindowFrame(0, hd - t / 2, 1.54, 0.92, 0.78, { axis: 'x', thick: t, propOpen: false });
  // East & West solid walls
  block('rammed', [-hw + t / 2, 0, 0.16 + h / 2], [t, d - t, h], { tint: EARTH_WARM });
  block('rammed', [hw - t / 2, 0, 0.16 + h / 2], [t, d - t, h], { tint: EARTH_WARM });
  // South front wall with open doorway (centered at x = 0, w = 1.15, h = 1.88)
  cqWallWithOpening(-hw, hw, -hd + t / 2, 0.16, h, t, 0, 1.15, 0.16, 1.88, { tint: EARTH_WARM });
  cqDoorFrame(0, -hd + t / 2, 0.16, 1.15, 1.88, { axis: 'x', thick: t });
  // Corner timber posts & crossed-horn thatch roof
  for (const sx of [-hw + 0.14, hw - 0.14]) for (const sy of [-hd + 0.14, hd - 0.14]) {
    tube('timber', [sx, sy, 0.16], [sx, sy, 0.16 + h], 0.11, { sides: 7, tint: LOG_DARK });
  }
  hornThatchRoof(w, d, 0.16 + h, 1.85, { overX: 0.65, overY: 0.68, tint: THATCH_DARK });
}
