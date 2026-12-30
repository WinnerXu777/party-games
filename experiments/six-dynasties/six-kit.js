// Modular architectural, prop & botanical primitives for Six Dynasties River Town (六朝古城 · ~450 CE).
// Period-authentic tectonics: battered rammed-earth walls (夯土), inverted-V brackets (人字拱),
// straight-arm brackets (一斗三升), deep straight-slope eaves (深挑檐), owl-tail finials (鸱尾),
// vertical-slat windows (直棂窗), crisscrossed timber balustrades (钩阑), twin watch-piers (双阙),
// black-capped ward gates (乌头门), reed-thatch roofs, silk banners (长幡), and floor-mat furnishings.
import {
  block, beam, tube, skin, tiled, within, solid, tuft, cloth,
  reseed, rnd, U, clamp, mix, add, unit, cross, dot, turn, by
} from '../canal-street/kit.js';
import {
  splineTube, contactAO, quad, eaveBell, lotusPad, lotusBloom,
  bambooClump, cypress, cauldron
} from '../temple-quarter/temple-kit.js';

export {
  block, beam, tube, skin, tiled, within, solid, tuft, cloth,
  reseed, rnd, U, clamp, mix, add, unit, cross, dot, turn, by,
  splineTube, contactAO, quad, eaveBell, lotusPad, lotusBloom,
  bambooClump, cypress, cauldron
};

export const WATER = -1.10;
export const VILLA_WATER = -0.56;

// Six Dynasties mineral & earth palette (authentic, weathered, zero neon)
export const RAMMED_WARM  = [0.88, 0.76, 0.59];
export const RAMMED_OCHRE = [0.82, 0.69, 0.52];
export const RAMMED_PALE  = [0.92, 0.83, 0.68];
export const ROAD_OCHRE   = [0.76, 0.67, 0.53];
export const CINNABAR     = [0.74, 0.27, 0.19];
export const CINNABAR_DK  = [0.54, 0.21, 0.15];
export const CEDAR_RAW    = [0.68, 0.58, 0.46];
export const CEDAR_DARK   = [0.42, 0.34, 0.26];
export const LACQUER_BLK  = [0.22, 0.19, 0.17];
export const THATCH_GOLD  = [0.78, 0.68, 0.48];
export const THATCH_OLD   = [0.64, 0.56, 0.42];
export const STONE_GREY   = [0.80, 0.78, 0.74];
export const STONE_WARM   = [0.88, 0.82, 0.73];
export const STONE_DARK   = [0.58, 0.57, 0.54];
export const CELADON      = [0.66, 0.78, 0.69];
export const BRONZE_OLD   = [0.36, 0.41, 0.33];
export const GOLD_AGED    = [0.88, 0.71, 0.35];
export const SILK_CREAM   = [0.90, 0.84, 0.72];
export const SILK_INDIGO  = [0.30, 0.39, 0.50];
export const SILK_OCHRE   = [0.84, 0.62, 0.30];

// ---- Battered trapezoidal rammed-earth wall (夯土墙) with horizontal timber tie-beam ends (纴木)
export function rammedWall(x0, x1, y, z0, h, baseThick = 0.72, topThick = 0.48, {
  coping = true, tieBeams = true, tint = RAMMED_WARM, segX = null
} = {}) {
  const len = Math.abs(x1 - x0);
  const nx = segX || Math.max(2, Math.round(len / 2.2));
  const hb = baseThick / 2, ht = topThick / 2;
  const xMin = Math.min(x0, x1), xMax = Math.max(x0, x1);

  // South-facing battered face (-y)
  skin('rammed', (u, v) => {
    const x = mix(xMin, xMax, u);
    const z = z0 + v * h;
    const hw = mix(hb, ht, v);
    return [x, y - hw, z];
  }, nx, 3, { uv: (u, v) => [u * len * 0.45, v * h * 0.45], tint, flip: false });

  // North-facing battered face (+y)
  skin('rammed', (u, v) => {
    const x = mix(xMin, xMax, u);
    const z = z0 + v * h;
    const hw = mix(hb, ht, v);
    return [x, y + hw, z];
  }, nx, 3, { uv: (u, v) => [u * len * 0.45, v * h * 0.45], tint, flip: true });

  // Top crest
  skin('rammed', (u, v) => [mix(xMin, xMax, u), mix(y - ht, y + ht, v), z0 + h], nx, 1, {
    uv: (u, v) => [u * len * 0.4, v * topThick * 0.4], tint: RAMMED_OCHRE
  });

  // End caps
  for (const [ex, flip] of [[xMin, true], [xMax, false]]) {
    skin('rammed', (u, v) => {
      const hw = mix(hb, ht, v);
      return [ex, y + mix(-hw, hw, u), z0 + v * h];
    }, 1, 2, { uv: (u, v) => [u * baseThick * 0.5, v * h * 0.45], tint, flip });
  }

  // Stone damp-proof footing plinth
  block('stone', [(xMin + xMax) / 2, y, z0 + 0.14], [len + 0.04, baseThick + 0.10, 0.28], { tint: STONE_GREY, r: 0.015 });

  // Protruding timber tie-ends (纴木) spaced along tall rammed walls
  if (tieBeams && h >= 2.8) {
    const step = Math.max(2.4, len / Math.max(2, Math.floor(len / 2.8)));
    for (let x = xMin + 1.2; x <= xMax - 1.0; x += step) {
      for (const frac of [0.38, 0.72]) {
        const tz = z0 + h * frac;
        const hw = mix(hb, ht, frac);
        block('timber', [x, y, tz], [0.13, hw * 2 + 0.14, 0.13], { tint: CEDAR_DARK, r: 0.01 });
      }
    }
  }

  // Optional dark terracotta coping roof over ward wall (墙帽)
  if (coping) {
    const cw = topThick * 0.78 + 0.24;
    const ch = 0.22;
    skin('tile', (u, v) => [mix(xMin - 0.06, xMax + 0.06, u), y - mix(0.02, cw, v), z0 + h + mix(ch, -0.02, v)],
      Math.max(2, Math.round(len / 2)), 2, { uv: (u, v) => [u * len * 1.4, v * 1.2], tint: [0.58, 0.58, 0.60], flip: false });
    skin('tile', (u, v) => [mix(xMin - 0.06, xMax + 0.06, u), y + mix(0.02, cw, v), z0 + h + mix(ch, -0.02, v)],
      Math.max(2, Math.round(len / 2)), 2, { uv: (u, v) => [u * len * 1.4, v * 1.2], tint: [0.58, 0.58, 0.60], flip: true });
    block('tile', [(xMin + xMax) / 2, y, z0 + h + ch + 0.04], [len + 0.16, 0.16, 0.12], { tint: [0.52, 0.52, 0.54], r: 0.02 });
  }
}

// ---- Six Dynasties Inverted-V Truss Bracket (人字拱 — renzigong)
// Sits between columns on top of the architrave beam, supporting the upper eave purlin.
export function renzigong(x, y, z, { span = 0.84, h = 0.44, axis = 'x', tint = CINNABAR, capTint = CINNABAR_DK } = {}) {
  const hs = span / 2;
  if (axis === 'x') {
    beam([x - hs, y, z], [x, y, z + h - 0.05], 0.11, 0.09, { mat: 'cinnabar', tint });
    beam([x + hs, y, z], [x, y, z + h - 0.05], 0.11, 0.09, { mat: 'cinnabar', tint });
    block('cinnabar', [x, y, z + h], [0.22, 0.18, 0.12], { tint: capTint, r: 0.01 });
  } else {
    beam([x, y - hs, z], [x, y, z + h - 0.05], 0.11, 0.09, { mat: 'cinnabar', tint });
    beam([x, y + hs, z], [x, y, z + h - 0.05], 0.11, 0.09, { mat: 'cinnabar', tint });
    block('cinnabar', [x, y, z + h], [0.18, 0.22, 0.12], { tint: capTint, r: 0.01 });
  }
}

// ---- Six Dynasties Straight-Arm Column-Head Bracket (一斗三升)
export function yidouSansheng(x, y, z, { axis = 'x', scale = 1, tint = CINNABAR, capTint = CINNABAR_DK } = {}) {
  const s = scale;
  // Base capital block (栌斗)
  block('cinnabar', [x, y, z + 0.08 * s], [0.28 * s, 0.28 * s, 0.16 * s], { tint: capTint, r: 0.01 });
  // Cross bracket arm (泥道拱)
  if (axis === 'x') {
    block('cinnabar', [x, y, z + 0.22 * s], [0.88 * s, 0.16 * s, 0.14 * s], { tint, r: 0.01 });
    block('cinnabar', [x, y, z + 0.26 * s], [0.16 * s, 0.68 * s, 0.14 * s], { tint, r: 0.01 });
    for (const dx of [-0.34 * s, 0, 0.34 * s]) {
      block('cinnabar', [x + dx, y, z + 0.34 * s], [0.15 * s, 0.15 * s, 0.11 * s], { tint: capTint, r: 0.008 });
    }
    for (const dy of [-0.26 * s, 0.26 * s]) {
      block('cinnabar', [x, y + dy, z + 0.38 * s], [0.15 * s, 0.15 * s, 0.11 * s], { tint: capTint, r: 0.008 });
    }
  } else {
    block('cinnabar', [x, y, z + 0.22 * s], [0.16 * s, 0.88 * s, 0.14 * s], { tint, r: 0.01 });
    block('cinnabar', [x, y, z + 0.26 * s], [0.68 * s, 0.16 * s, 0.14 * s], { tint, r: 0.01 });
    for (const dy of [-0.34 * s, 0, 0.34 * s]) {
      block('cinnabar', [x, y + dy, z + 0.34 * s], [0.15 * s, 0.15 * s, 0.11 * s], { tint: capTint, r: 0.008 });
    }
    for (const dx of [-0.26 * s, 0.26 * s]) {
      block('cinnabar', [x + dx, y, z + 0.38 * s], [0.15 * s, 0.15 * s, 0.11 * s], { tint: capTint, r: 0.008 });
    }
  }
}

// ---- Authentic Six Dynasties Owl-Tail Ridge Finial (鸱尾 — chiwei)
// Sweeps gracefully upward and curves back inward over the main roof ridge.
export function chiwei(x, y, z, { dir = 1, axis = 'x', scale = 1, tint = STONE_DARK } = {}) {
  const s = scale;
  const pts = [
    [0, 0, -0.02],
    [0.06 * dir, 0, 0.24],
    [0.14 * dir, 0, 0.56],
    [0.04 * dir, 0, 0.88],
    [-0.14 * dir, 0, 1.02],
    [-0.24 * dir, 0, 0.90]
  ].map(p => axis === 'x'
    ? [x + p[0] * s, y + p[1] * s, z + p[2] * s]
    : [x + p[1] * s, y + p[0] * s, z + p[2] * s]);
  splineTube('tile', pts, t => (0.14 - 0.055 * t) * s, { rows: 10, sides: 8, tint });
  // Base collar seated firmly into ridge beam
  block('tile', [x, y, z + 0.06 * s], [0.26 * s, 0.24 * s, 0.18 * s], { tint, r: 0.02 });
  // Characteristic stepped dorsal fin spur
  const fin = axis === 'x'
    ? [x + 0.20 * dir * s, y, z + 0.44 * s]
    : [x, y + 0.20 * dir * s, z + 0.44 * s];
  block('tile', fin, axis === 'x' ? [0.16 * s, 0.08 * s, 0.34 * s] : [0.08 * s, 0.16 * s, 0.34 * s], { tint, r: 0.015 });
}

// ---- Six Dynasties Deep-Overhang Straight-Slope Hip Roof (深挑檐庑殿顶)
// Much gentler, broader, straighter silhouette than late-imperial curling roofs.
// Note: kit.js tiled(P, u0, u1, len) passes u in [u0, u1] (meters along eave) and s in [0, len] (meters up slope from eave to ridge)!
export function straightHipRoof(w, d, z0, rise, {
  overX = 1.05, overY = 1.05, ridgeRatio = 0.42, chiweiScale = 0.9, bells = true, tint = 0.72
} = {}) {
  const ew = w / 2 + overX, ed = d / 2 + overY;
  const ridgeAlongX = w >= d;
  const rx = ridgeAlongX ? Math.max(0.08, ew * ridgeRatio) : 0.04;
  const ry = ridgeAlongX ? 0.04 : Math.max(0.08, ed * ridgeRatio);
  const sag = rise * 0.06;

  const lenY = Math.hypot(ed - ry, rise);
  const lenX = Math.hypot(ew - rx, rise);

  // South slope (-y): eave at y=-ed (s=0) up to ridge y=-ry (s=lenY)
  tiled((u, s) => {
    const t = s / lenY;
    return [u, mix(-ed, -ry, t), z0 + rise * t - sag * Math.sin(t * Math.PI)];
  }, -ew, ew, lenY, {
    keep: (u, s) => Math.abs(u) <= mix(ew, rx, s / lenY) + 0.08,
    tint, under: true, rafters: 0.52, ends: true
  });

  // North slope (+y): eave at y=+ed (s=0) up to ridge y=+ry (s=lenY)
  tiled((u, s) => {
    const t = s / lenY;
    return [-u, mix(ed, ry, t), z0 + rise * t - sag * Math.sin(t * Math.PI)];
  }, -ew, ew, lenY, {
    keep: (u, s) => Math.abs(u) <= mix(ew, rx, s / lenY) + 0.08,
    tint, under: true, rafters: 0.52, ends: true
  });

  // West slope (-x): eave at x=-ew (s=0) up to ridge x=-rx (s=lenX)
  tiled((u, s) => {
    const t = s / lenX;
    return [mix(-ew, -rx, t), -u, z0 + rise * t - sag * Math.sin(t * Math.PI)];
  }, -ed, ed, lenX, {
    keep: (u, s) => Math.abs(u) <= mix(ed, ry, s / lenX) + 0.08,
    tint, under: true, rafters: 0.52, ends: true
  });

  // East slope (+x): eave at x=+ew (s=0) up to ridge x=+rx (s=lenX)
  tiled((u, s) => {
    const t = s / lenX;
    return [mix(ew, rx, t), u, z0 + rise * t - sag * Math.sin(t * Math.PI)];
  }, -ed, ed, lenX, {
    keep: (u, s) => Math.abs(u) <= mix(ed, ry, s / lenX) + 0.08,
    tint, under: true, rafters: 0.52, ends: true
  });

  // Heavy main ridge beam (正脊)
  if (ridgeAlongX) {
    block('tile', [0, 0, z0 + rise + 0.08], [rx * 2 + 0.24, 0.24, 0.22], { tint: STONE_DARK, r: 0.02 });
    if (chiweiScale > 0) {
      chiwei(-rx - 0.04, 0, z0 + rise + 0.14, { dir: -1, axis: 'x', scale: chiweiScale });
      chiwei(rx + 0.04, 0, z0 + rise + 0.14, { dir: 1, axis: 'x', scale: chiweiScale });
    }
  } else {
    block('tile', [0, 0, z0 + rise + 0.08], [0.24, ry * 2 + 0.24, 0.22], { tint: STONE_DARK, r: 0.02 });
    if (chiweiScale > 0) {
      chiwei(0, -ry - 0.04, z0 + rise + 0.14, { dir: -1, axis: 'y', scale: chiweiScale });
      chiwei(0, ry + 0.04, z0 + rise + 0.14, { dir: 1, axis: 'y', scale: chiweiScale });
    }
  }

  // Four corner hip ridges (垂脊) + optional hanging bronze corner wind-bells
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const a = [sx * rx, sy * ry, z0 + rise + 0.05];
      const b = [sx * ew, sy * ed, z0 + 0.04];
      beam(a, b, 0.16, 0.16, { mat: 'tile', tint: STONE_DARK });
      if (bells) eaveBell(sx * (ew - 0.14), sy * (ed - 0.14), z0 - 0.06, 0.92);
    }
  }

  // Underside soffit ceiling seal so looking up under deep eaves is dark timber, never sky
  block('timber', [0, 0, z0 + 0.06], [ew * 1.90, ed * 1.90, 0.10], { tint: CEDAR_DARK });
}

// ---- Six Dynasties Hanging-Gable Roof (悬山顶) with protruding purlins (出际) — NO horse-head walls!
export function straightGableRoof(w, d, z0, rise, {
  overX = 0.68, overY = 0.82, chiweiScale = 0.55, tint = 0.72
} = {}) {
  const ew = w / 2 + overX, ed = d / 2 + overY;
  const sag = rise * 0.05;
  const len = Math.hypot(ed, rise);

  // South slope: u in [-ew, ew], s in [0, len] from eave y=-ed up to ridge y=0
  tiled((u, s) => {
    const t = s / len;
    return [u, -ed * (1 - t), z0 + rise * t - sag * Math.sin(t * Math.PI)];
  }, -ew, ew, len, { tint, under: true, rafters: 0.52, ends: true });
  // North slope: u in [-ew, ew], s in [0, len] from eave y=+ed up to ridge y=0
  tiled((u, s) => {
    const t = s / len;
    return [-u, ed * (1 - t), z0 + rise * t - sag * Math.sin(t * Math.PI)];
  }, -ew, ew, len, { tint, under: true, rafters: 0.52, ends: true });

  // Main ridge beam + optional chiwei
  block('tile', [0, 0, z0 + rise + 0.07], [ew * 2 + 0.16, 0.22, 0.20], { tint: STONE_DARK, r: 0.02 });
  if (chiweiScale > 0) {
    chiwei(-ew + 0.04, 0, z0 + rise + 0.12, { dir: -1, axis: 'x', scale: chiweiScale });
    chiwei(ew - 0.04, 0, z0 + rise + 0.12, { dir: 1, axis: 'x', scale: chiweiScale });
  }

  // Exposed gable verge boards & protruding round purlins (出际檩头)
  for (const sx of [-1, 1]) {
    beam([sx * ew, 0, z0 + rise + 0.02], [sx * ew, -ed, z0], 0.12, 0.15, { mat: 'timber', tint: CEDAR_DARK });
    beam([sx * ew, 0, z0 + rise + 0.02], [sx * ew, ed, z0], 0.12, 0.15, { mat: 'timber', tint: CEDAR_DARK });
    for (const frac of [0.0, 0.45, 0.88]) {
      const py = ed * frac, pz = z0 + rise * (1 - frac) - 0.14;
      tube('timber', [sx * (w / 2 - 0.1), py, pz], [sx * (ew + 0.08), py, pz], 0.075, { sides: 8, tint: CEDAR_RAW });
      if (frac > 0) {
        tube('timber', [sx * (w / 2 - 0.1), -py, pz], [sx * (ew + 0.08), -py, pz], 0.075, { sides: 8, tint: CEDAR_RAW });
      }
    }
    // Rammed-earth triangular gable infill
    skin('rammed', (u, v) => {
      const y = mix(-d / 2, d / 2, u);
      const zMax = z0 + rise * (1 - Math.abs(y) / ed);
      return [sx * (w / 2), y, mix(z0 - 0.05, zMax, v)];
    }, 4, 2, { uv: (u, v) => [u * d * 0.4, v * rise * 0.4], tint: RAMMED_WARM, flip: sx < 0 });
  }
}

// ---- Layered Woven Reed Thatch Roof (茅草顶) for riverside huts & ferryman pavilion
export function thatchGableRoof(w, d, z0, rise, { overX = 0.55, overY = 0.65, tint = THATCH_GOLD } = {}) {
  const ew = w / 2 + overX, ed = d / 2 + overY;
  const thick = 0.24;
  // Two thick bulging thatch slopes
  for (const sy of [-1, 1]) {
    skin('thatch', (u, v) => {
      const x = mix(-ew, ew, u);
      const y = sy * v * ed;
      const arch = 0.10 * Math.sin(v * Math.PI);
      const stepDroop = Math.sin(v * 14) * 0.015;
      const z = z0 + rise * (1 - v) + arch + stepDroop;
      return [x, y, z];
    }, 8, 6, { uv: (u, v) => [u * ew * 1.2, v * ed * 1.4], tint, flip: sy > 0, both: true });
    // Underside timber roof sheathing & thatch eaves lip
    skin('thatch', (u, v) => [mix(-ew, ew, u), sy * ed, z0 - v * thick], 8, 2, {
      uv: (u, v) => [u * ew * 1.2, v * 0.4], tint: THATCH_OLD, flip: sy < 0
    });
  }
  // Lashed bamboo ridge cap & cross-pins (压脊竹杠)
  tube('timber', [-ew - 0.08, 0, z0 + rise + 0.06], [ew + 0.08, 0, z0 + rise + 0.06], 0.09, { sides: 8, tint: CEDAR_DARK });
  for (let x = -ew + 0.4; x <= ew - 0.3; x += 0.95) {
    beam([x, -0.32, z0 + rise - 0.06], [x, 0.32, z0 + rise - 0.06], 0.05, 0.05, { mat: 'timber', tint: CEDAR_DARK });
  }
  // Gable thatch infill triangles
  for (const sx of [-1, 1]) {
    skin('rammed', (u, v) => {
      const y = mix(-d / 2, d / 2, u);
      const zMax = z0 + rise * (1 - Math.abs(y) / ed);
      return [sx * (w / 2), y, mix(z0 - 0.06, zMax, v)];
    }, 4, 2, { uv: (u, v) => [u * d * 0.4, v * rise * 0.4], tint: RAMMED_OCHRE, flip: sx < 0 });
  }
}

// ---- Recessed Vertical-Slatted Wooden Window (直棂窗 — zhilingchuang)
// Placed flush at wall face (x, y); dark shadow plane sits +0.025 outside wall, wooden vertical mullions at +0.065, frame proud to +0.13!
export function zhilingWindow(x, y, z, w = 1.25, h = 1.15, {
  axis = 'x', facing = -1, frameMat = 'cinnabar', tint = CINNABAR_DK
} = {}) {
  const f = facing; // -1 faces south/west, +1 faces north/east
  const bars = Math.max(5, Math.round(w / 0.14));
  if (axis === 'x') {
    // Dark interior backing proud of wall surface so it never z-fights or gets buried in rammed earth
    block('dark', [x, y + f * 0.03, z], [w - 0.06, 0.04, h - 0.06], { tint: 0.25 });
    // Deep projecting timber surround frame & sill
    block(frameMat, [x, y + f * 0.08, z + h / 2], [w + 0.14, 0.15, 0.11], { tint, r: 0.01 });
    block(frameMat, [x, y + f * 0.10, z - h / 2], [w + 0.20, 0.19, 0.12], { tint, r: 0.01 });
    block(frameMat, [x - w / 2, y + f * 0.08, z], [0.11, 0.15, h], { tint, r: 0.01 });
    block(frameMat, [x + w / 2, y + f * 0.08, z], [0.11, 0.15, h], { tint, r: 0.01 });
    // Crisp vertical rectangular wooden mullions (直棂)
    for (let i = 1; i < bars; i++) {
      const bx = x - w / 2 + (w * i) / bars;
      block('timber', [bx, y + f * 0.075, z], [0.046, 0.055, h - 0.08], { tint: CEDAR_RAW });
    }
    // Single mid cross-rail
    block('timber', [x, y + f * 0.065, z], [w - 0.08, 0.045, 0.05], { tint: CEDAR_DARK });
  } else {
    block('dark', [x + f * 0.03, y, z], [0.04, w - 0.06, h - 0.06], { tint: 0.25 });
    block(frameMat, [x + f * 0.08, y, z + h / 2], [0.15, w + 0.14, 0.11], { tint, r: 0.01 });
    block(frameMat, [x + f * 0.10, y, z - h / 2], [0.19, w + 0.20, 0.12], { tint, r: 0.01 });
    block(frameMat, [x + f * 0.08, y - w / 2, z], [0.15, 0.11, h], { tint, r: 0.01 });
    block(frameMat, [x + f * 0.08, y + w / 2, z], [0.15, 0.11, h], { tint, r: 0.01 });
    for (let i = 1; i < bars; i++) {
      const by = y - w / 2 + (w * i) / bars;
      block('timber', [x + f * 0.075, by, z], [0.055, 0.046, h - 0.08], { tint: CEDAR_RAW });
    }
    block('timber', [x + f * 0.065, y, z], [0.045, w - 0.08, 0.05], { tint: CEDAR_DARK });
  }
}

// ---- Six Dynasties Crisscrossed Timber Balustrade (钩阑 — goulan)
export function goulanRail(a, b, z, { h = 0.88, span = 1.6, mat = 'cinnabar', tint = CINNABAR, latticeTint = CEDAR_RAW } = {}) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  if (len < 0.25) return;
  const n = Math.max(1, Math.round(len / span));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const px = a[0] + dx * t, py = a[1] + dy * t;
    block(mat, [px, py, z + h / 2 + 0.04], [0.12, 0.12, h + 0.08], { tint, r: 0.015 });
    // Lotus-bud post finial (望柱头)
    tube(mat, [px, py, z + h + 0.08], [px, py, z + h + 0.22], 0.075, { r1: 0.02, sides: 8, tint });
  }
  // Top handrail (寻杖) & bottom sill (地栿)
  beam([a[0], a[1], z + h], [b[0], b[1], z + h], 0.10, 0.09, { mat, tint });
  beam([a[0], a[1], z + 0.14], [b[0], b[1], z + 0.14], 0.09, 0.09, { mat, tint });
  beam([a[0], a[1], z + h * 0.56], [b[0], b[1], z + h * 0.56], 0.07, 0.07, { mat, tint });
  // Diagonal X-brace lattice inside each bay (classic Han–Six Dynasties 钩阑)
  for (let i = 0; i < n; i++) {
    const t0 = (i + 0.06) / n, t1 = (i + 0.94) / n;
    const p0 = [a[0] + dx * t0, a[1] + dy * t0];
    const p1 = [a[0] + dx * t1, a[1] + dy * t1];
    beam([p0[0], p0[1], z + 0.16], [p1[0], p1[1], z + h - 0.04], 0.048, 0.048, { mat: 'timber', tint: latticeTint });
    beam([p1[0], p1[1], z + 0.16], [p0[0], p0[1], z + h - 0.04], 0.048, 0.048, { mat: 'timber', tint: latticeTint });
  }
}

// ---- Monumental Paired Mother-and-Child Gate-Pier (子母阙 — quePier)
// side = -1 (west pier, child pier to west) or +1 (east pier, child pier to east)
export function quePier(x, y, z = 0, { side = 1 } = {}) {
  within([x, y, z], {}, () => {
    const buildTower = (cx, bw, bd, hBase, hTimber, roofRise, chiScale) => {
      // Dressed-stone stepped plinth
      block('stone', [cx, 0, 0.28], [bw + 0.44, bd + 0.44, 0.56], { tint: STONE_GREY, r: 0.02 });
      block('stone', [cx, 0, 0.68], [bw + 0.20, bd + 0.20, 0.26], { tint: STONE_WARM, r: 0.02 });
      contactAO(cx, 0, 0.02, bw * 0.85, bd * 0.85, 0.48);

      // Battered rammed-earth & masonry pier shaft
      const tw = bw * 0.84, td = bd * 0.84;
      const z1 = 0.80, z2 = z1 + hBase;
      for (const sy of [-1, 1]) {
        skin('rammed', (u, v) => [
          cx + mix(-bw / 2, bw / 2, u) * mix(1, tw / bw, v),
          sy * mix(bd / 2, td / 2, v),
          mix(z1, z2, v)
        ], 3, 4, { uv: (u, v) => [u * bw * 0.5, v * hBase * 0.5], tint: RAMMED_WARM, flip: sy > 0 });
      }
      for (const sx of [-1, 1]) {
        skin('rammed', (u, v) => [
          cx + sx * mix(bw / 2, tw / 2, v),
          mix(-bd / 2, bd / 2, u) * mix(1, td / bd, v),
          mix(z1, z2, v)
        ], 3, 4, { uv: (u, v) => [u * bd * 0.5, v * hBase * 0.5], tint: RAMMED_WARM, flip: sx < 0 });
      }
      // Corner timber binding pilasters & horizontal bands
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        beam([cx + sx * bw * 0.48, sy * bd * 0.48, z1], [cx + sx * tw * 0.48, sy * td * 0.48, z2], 0.16, 0.16, { mat: 'cinnabar', tint: CINNABAR_DK });
      }
      // Stone cornice collar
      block('stone', [cx, 0, z2 + 0.12], [tw + 0.28, td + 0.28, 0.24], { tint: STONE_WARM, r: 0.02 });

      // Upper cinnabar-ochre timber watch-gallery (阙楼)
      const z3 = z2 + 0.24, z4 = z3 + hTimber;
      block('rammed', [cx, 0, (z3 + z4) / 2], [tw * 0.88, td * 0.88, hTimber], { tint: RAMMED_PALE });
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        tube('cinnabar', [cx + sx * tw * 0.46, sy * td * 0.46, z3], [cx + sx * tw * 0.46, sy * td * 0.46, z4], 0.11, { sides: 8, tint: CINNABAR });
        yidouSansheng(cx + sx * tw * 0.46, sy * td * 0.46, z4 - 0.18, { scale: 0.72 });
      }
      // Inverted-V renzigong brackets on all 4 sides
      renzigong(cx, -td * 0.47, z4 - 0.28, { span: tw * 0.55, h: 0.34, axis: 'x' });
      renzigong(cx, td * 0.47, z4 - 0.28, { span: tw * 0.55, h: 0.34, axis: 'x' });
      renzigong(cx - tw * 0.47, 0, z4 - 0.28, { span: td * 0.55, h: 0.34, axis: 'y' });
      renzigong(cx + tw * 0.47, 0, z4 - 0.28, { span: td * 0.55, h: 0.34, axis: 'y' });

      // Vertical-slat watch windows on south & north faces
      zhilingWindow(cx, -td * 0.45, (z3 + z4) / 2 - 0.08, tw * 0.48, hTimber * 0.48, { axis: 'x', facing: -1 });
      zhilingWindow(cx, td * 0.45, (z3 + z4) / 2 - 0.08, tw * 0.48, hTimber * 0.48, { axis: 'x', facing: 1 });

      // Eave architrave
      block('cinnabar', [cx, 0, z4 + 0.12], [tw + 0.24, td + 0.24, 0.18], { tint: CINNABAR_DK });

      // Deep straight-slope Six Dynasties hip roof + owl-tail finials
      within([cx, 0, z4 + 0.20], {}, () => {
        straightHipRoof(tw, td, 0, roofRise, { overX: 0.88, overY: 0.88, ridgeRatio: 0.46, chiweiScale: chiScale, bells: true });
      });
    };

    // Mother Pier (母阙 — taller inner pier)
    buildTower(0, 2.75, 2.35, 3.85, 1.55, 1.35, 0.92);
    // Child Pier (子阙 — lower outer pier joined at hip)
    buildTower(side * 2.15, 1.85, 1.75, 2.45, 1.10, 0.95, 0.62);
    // Connecting plinth apron between Mother & Child pier
    block('stone', [side * 1.1, 0, 0.26], [1.6, 2.2, 0.52], { tint: STONE_GREY, r: 0.02 });
  });
}

// ---- Classic Six Dynasties Black-Capped Ward Gate (乌头门 — wutouGate)
export function wutouGate(x, y, z = 0, {
  yaw = 0, width = 4.6, height = 4.6, plaqueMat = null, openAngle = 0.58
} = {}) {
  within([x, y, z], { angle: yaw }, () => {
    const hw = width / 2;
    // Dressed stone threshold & wheel-guard drum blocks
    block('stone', [0, 0, 0.07], [width + 1.2, 0.72, 0.14], { tint: STONE_GREY, r: 0.02 });
    for (const sx of [-1, 1]) {
      // Stone column socket (夹杆石)
      block('stone', [sx * hw, 0, 0.48], [0.58, 0.78, 0.96], { tint: STONE_WARM, r: 0.025 });
      contactAO(sx * hw, 0, 0.02, 0.65, 0.65, 0.45);
      // Tall soaring cinnabar pillar rising well above crossbeam
      tube('cinnabar', [sx * hw, 0, 0.40], [sx * hw, 0, height + 1.35], 0.18, { r1: 0.155, sides: 12, tint: CINNABAR });
      // Signature black-lacquered cap (乌头 — black head!)
      tube('lacquer', [sx * hw, 0, height + 1.20], [sx * hw, 0, height + 1.72], 0.17, { r1: 0.14, sides: 12, tint: LACQUER_BLK });
      tube('lacquer', [sx * hw, 0, height + 1.72], [sx * hw, 0, height + 1.94], 0.15, { r1: 0.03, sides: 10, tint: LACQUER_BLK });
      // Side buttress strut posts (戗柱)
      beam([sx * (hw + 0.85), -0.35, 0.10], [sx * hw, -0.08, height * 0.62], 0.12, 0.12, { mat: 'cinnabar', tint: CINNABAR_DK });
      beam([sx * (hw + 0.85), 0.35, 0.10], [sx * hw, 0.08, height * 0.62], 0.12, 0.12, { mat: 'cinnabar', tint: CINNABAR_DK });
    }
    // Lower & upper horizontal crossbeams (额枋)
    block('cinnabar', [0, 0, height - 0.55], [width + 0.65, 0.24, 0.28], { tint: CINNABAR, r: 0.015 });
    block('cinnabar', [0, 0, height + 0.18], [width + 0.85, 0.26, 0.26], { tint: CINNABAR_DK, r: 0.015 });
    // Three inverted-V renzigong brackets filling the frieze between the two crossbeams!
    for (const bx of [-hw * 0.56, 0, hw * 0.56]) {
      renzigong(bx, 0, height - 0.41, { span: 0.92, h: 0.48, axis: 'x' });
    }
    // Slim tiled weather-hood over top crossbeam
    const hoodLen = 0.74;
    tiled((u, s) => [u, -0.68 * (1 - s / hoodLen), height + 0.32 + (s / hoodLen) * 0.26], -hw - 0.65, hw + 0.65, hoodLen, { tint: 0.72, rafters: 0.42, ends: false });
    tiled((u, s) => [-u, 0.68 * (1 - s / hoodLen), height + 0.32 + (s / hoodLen) * 0.26], -hw - 0.65, hw + 0.65, hoodLen, { tint: 0.72, rafters: 0.42, ends: false });
    block('tile', [0, 0, height + 0.62], [width + 1.35, 0.16, 0.14], { tint: STONE_DARK, r: 0.02 });

    // Wooden signboard plaque (坊额) visible from BOTH sides (p0=BL, p1=BR, p2=TR, p3=TL for temple-kit quad!)
    if (plaqueMat) {
      const pw = 1.75, ph = 0.70, pz = height - 0.18;
      block('lacquer', [0, 0, pz], [pw + 0.16, 0.14, ph + 0.14], { tint: LACQUER_BLK, r: 0.015 });
      quad(plaqueMat,
        [-pw / 2, -0.095, pz - ph / 2], [pw / 2, -0.095, pz - ph / 2],
        [pw / 2, -0.095, pz + ph / 2], [-pw / 2, -0.095, pz + ph / 2],
        [0, -1, 0], { tint: 1.0 });
      quad(plaqueMat,
        [pw / 2, 0.095, pz - ph / 2], [-pw / 2, 0.095, pz - ph / 2],
        [-pw / 2, 0.095, pz + ph / 2], [pw / 2, 0.095, pz + ph / 2],
        [0, 1, 0], { tint: 1.0 });
    }

    // Half-ajar slatted timber curfew doors (乌头板门)
    const leafW = hw - 0.18, leafH = height - 0.92;
    for (const sx of [-1, 1]) {
      within([sx * (hw - 0.14), 0, 0.14], { angle: sx * openAngle }, () => {
        const cx = -sx * leafW / 2;
        // Solid lower wooden planks
        block('cinnabar', [cx, 0, leafH * 0.28], [leafW, 0.09, leafH * 0.56], { tint: CINNABAR_DK, r: 0.01 });
        // Upper vertical wooden pickets (直棂门扇)
        block('cinnabar', [cx, 0, leafH - 0.07], [leafW, 0.10, 0.14], { tint: CINNABAR, r: 0.01 });
        block('cinnabar', [cx, 0, leafH * 0.56], [leafW, 0.10, 0.12], { tint: CINNABAR, r: 0.01 });
        for (let i = 1; i < 6; i++) {
          const px = -sx * (leafW * i) / 6;
          block('timber', [px, 0, leafH * 0.78], [0.055, 0.06, leafH * 0.42], { tint: CEDAR_RAW });
        }
        // Iron gate bosses & ring
        block('iron', [cx - sx * 0.18, -0.06, leafH * 0.44], [0.10, 0.04, 0.10], { tint: 0.42 });
      });
    }
  });
}

// ---- Modular Six Dynasties Ward House (夯土构木民居 / 茅舍)
// Authentically single-storey (or raised loft), rammed earth + timber posts + 直棂窗 + straight tile or thatch roof!
export function wardHouse(w = 6.4, d = 4.6, {
  thatch = false, height = 3.15, seed = 1, porch = true, tint = RAMMED_WARM, postMat = 'timber', postTint = CEDAR_DARK
} = {}) {
  reseed(seed);
  const hw = w / 2, hd = d / 2;
  const plinthH = 0.26;

  // Packed stone & earth raised floor base (台明)
  block('stone', [0, 0, plinthH / 2], [w + 0.36, d + (porch ? 1.1 : 0.32), plinthH], { tint: STONE_GREY, r: 0.02 });
  contactAO(0, 0, 0.02, hw + 0.6, hd + 0.8, 0.36);

  // Rammed-earth walls (south facade has recessed doorway & vertical-slat windows)
  const wallH = height - plinthH;
  const wz = plinthH + wallH / 2;
  // Back & side solid rammed-earth walls
  block('rammed', [0, hd - 0.18, wz], [w, 0.36, wallH], { tint, r: 0.015 });
  block('rammed', [-hw + 0.18, 0, wz], [0.36, d, wallH], { tint, r: 0.015 });
  block('rammed', [hw - 0.18, 0, wz], [0.36, d, wallH], { tint, r: 0.015 });

  // Front wall split around recessed timber doorway
  const doorW = 1.24, doorH = 2.08;
  const sideW = (w - doorW) / 2;
  block('rammed', [-hw + sideW / 2, -hd + 0.20, wz], [sideW, 0.36, wallH], { tint, r: 0.015 });
  block('rammed', [hw - sideW / 2, -hd + 0.20, wz], [sideW, 0.36, wallH], { tint, r: 0.015 });
  block('rammed', [0, -hd + 0.20, plinthH + doorH + (wallH - doorH) / 2], [doorW + 0.1, 0.36, wallH - doorH], { tint, r: 0.015 });

  // Real recessed vestibule doorway (0.95 m deep dark interior + timber frame + plank doors)
  block('dark', [0, -hd + 0.92, plinthH + doorH / 2], [doorW + 0.24, 0.14, doorH + 0.1], { tint: 0.22 });
  block('timber', [-doorW / 2, -hd + 0.45, plinthH + doorH / 2], [0.14, 0.72, doorH], { tint: postTint });
  block('timber', [doorW / 2, -hd + 0.45, plinthH + doorH / 2], [0.14, 0.72, doorH], { tint: postTint });
  block('timber', [0, -hd + 0.36, plinthH + doorH + 0.06], [doorW + 0.30, 0.46, 0.14], { tint: postTint });
  // High wooden threshold bar (门槛)
  block('timber', [0, -hd + 0.24, plinthH + 0.08], [doorW, 0.18, 0.16], { tint: CEDAR_DARK });
  // Slightly ajar wooden plank door leaves
  block('board', [-doorW * 0.25, -hd + 0.36, plinthH + doorH / 2], [doorW * 0.46, 0.07, doorH - 0.12], { tint: CEDAR_RAW });
  within([doorW * 0.46, -hd + 0.36, plinthH], { angle: 0.48 }, () => {
    block('board', [-doorW * 0.24, 0, doorH / 2], [doorW * 0.46, 0.07, doorH - 0.12], { tint: CEDAR_RAW });
  });

  // Flanking vertical-slat windows (直棂窗)
  if (sideW >= 1.55) {
    zhilingWindow(-hw + sideW / 2, -hd + 0.04, plinthH + 1.48, Math.min(1.18, sideW * 0.62), 0.96, {
      axis: 'x', facing: -1, frameMat: postMat, tint: postTint
    });
    zhilingWindow(hw - sideW / 2, -hd + 0.04, plinthH + 1.48, Math.min(1.18, sideW * 0.62), 0.96, {
      axis: 'x', facing: -1, frameMat: postMat, tint: postTint
    });
  }

  // Exposed structural timber posts & porch colonnade
  const cols = w >= 7.0 ? [-hw + 0.16, -hw * 0.32, hw * 0.32, hw - 0.16] : [-hw + 0.16, -doorW * 0.56, doorW * 0.56, hw - 0.16];
  const frontY = porch ? -hd - 0.55 : -hd + 0.06;
  for (const cx of cols) {
    tube(postMat, [cx, frontY, plinthH], [cx, frontY, height], 0.10, { sides: 8, tint: postTint });
    if (porch) {
      beam([cx, frontY, height - 0.12], [cx, -hd + 0.18, height - 0.12], 0.11, 0.13, { mat: postMat, tint: postTint });
    }
  }
  block(postMat, [0, frontY, height - 0.08], [w + 0.30, 0.16, 0.18], { tint: postTint });
  // Inverted-V renzigong struts along front eave beam for tile-roofed homes
  if (!thatch) {
    for (let i = 0; i < cols.length - 1; i++) {
      const mx = (cols[i] + cols[i + 1]) / 2;
      renzigong(mx, frontY, height, { span: 0.62, h: 0.30, axis: 'x', tint: postTint, capTint: postTint });
    }
  }

  // Roof: either Six Dynasties straight-slope tile or woven reed thatch
  const roofZ = height + (thatch ? 0.06 : 0.28);
  const rise = d * (thatch ? 0.42 : 0.34);
  if (thatch) {
    thatchGableRoof(w, d + (porch ? 0.7 : 0), roofZ, rise, { overX: 0.52, overY: 0.62, tint: rnd() < 0.5 ? THATCH_GOLD : THATCH_OLD });
  } else {
    straightGableRoof(w, d + (porch ? 0.7 : 0), roofZ, rise, { overX: 0.62, overY: 0.76, chiweiScale: w >= 6.8 ? 0.45 : 0 });
  }
}

// ---- Iron/Bronze Gate Fire-Brazier Stand (庭燎 / 铁火盆)
export function brazierStand(x, y, z = 0, { lit = true } = {}) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.02, 0.65, 0.65, 0.40);
    // Stone base pad
    tube('stone', [0, 0, 0], [0, 0, 0.14], 0.46, { r1: 0.40, sides: 8, tint: STONE_DARK });
    // Tripod bronze legs
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      beam([Math.cos(a) * 0.34, Math.sin(a) * 0.34, 0.12], [Math.cos(a) * 0.16, Math.sin(a) * 0.16, 1.38], 0.06, 0.06, { mat: 'bronze', tint: BRONZE_OLD });
    }
    // Cross-brace ring
    tube('bronze', [0, 0, 0.72], [0, 0, 0.78], 0.24, { sides: 10, tint: BRONZE_OLD });
    // Flared iron fire-basket bowl
    tube('bronze', [0, 0, 1.28], [0, 0, 1.66], 0.22, { r1: 0.44, sides: 12, tint: BRONZE_OLD });
    // Glowing charcoal & flames
    if (lit) {
      tube('ember', [0, 0, 1.50], [0, 0, 1.68], 0.34, { r1: 0.22, sides: 10, tint: [1.0, 0.56, 0.18] });
      tube('flame', [0, 0, 1.64], [0, 0, 2.08], 0.16, { r1: 0.02, sides: 8, tint: [1.0, 0.72, 0.26] });
    }
  });
}

// ---- Tall Swaying Silk Monastery Banner Pole (长幡 — silkBanner)
export function silkBanner(x, y, z = 0, { height = 8.4, yaw = 0, mat = 'banner', tint = 1.0 } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 0.78, 0.78, 0.42);
    // Stone clamping base (夹杆石)
    block('stone', [0, 0, 0.52], [0.58, 0.64, 1.04], { tint: STONE_GREY, r: 0.02 });
    block('stone', [0, 0, 0.16], [0.92, 0.92, 0.32], { tint: STONE_WARM, r: 0.02 });
    // Tall cedar flagpole
    tube('cinnabar', [0, 0, 0.45], [0, 0, height], 0.11, { r1: 0.06, sides: 10, tint: CINNABAR });
    // Bronze dragon/lotus finial & cross-arm at top
    tube('bronze', [0, 0, height], [0, 0, height + 0.55], 0.05, { r1: 0.015, sides: 8, tint: GOLD_AGED });
    beam([-0.68, 0, height - 0.35], [0.68, 0, height - 0.35], 0.06, 0.06, { mat: 'cinnabar', tint: CINNABAR_DK });
    // Long flowing mineral-pigment silk banner (uses wind-sway material)
    const bw = 0.88, bh = 5.2, topZ = height - 0.40;
    skin(mat, (u, v) => {
      const wave = 0.16 * Math.sin(v * 5.2) * (0.2 + v);
      const taper = 1.0 - 0.16 * v;
      return [(u - 0.5) * bw * taper, 0.14 + wave, topZ - v * bh];
    }, 4, 12, { uv: (u, v) => [u, v], tint, both: true });
    // Twin bottom silk swallowtail streamers
    for (const sx of [-0.20, 0.20]) {
      skin(mat, (u, v) => [
        sx + (u - 0.5) * 0.22 * (1 - 0.5 * v),
        0.18 + 0.24 * Math.sin(v * 4.0 + sx * 4.0) * v,
        topZ - bh - v * 1.15
      ], 2, 5, { uv: (u, v) => [u, 0.85 + v * 0.15], tint, both: true });
    }
  });
}

// ---- Six Dynasties Tortoise-Base Stone Stele (龟趺碑 — tortoiseStele)
export function tortoiseStele(x, y, z = 0, { yaw = 0, tabletMat = 'stele' } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    contactAO(0, 0, 0.02, 1.45, 1.85, 0.48);
    // Broad stone footing slab
    block('stone', [0, 0, 0.12], [1.95, 2.55, 0.24], { tint: STONE_GREY, r: 0.02 });
    // Sculpted stone tortoise carapace (bixi 赑屃)
    skin('stone', (u, v) => {
      const a = u * Math.PI * 2;
      const r = Math.sin(v * Math.PI);
      return [Math.cos(a) * r * 0.72, Math.sin(a) * r * 1.02, 0.22 + Math.sin(v * Math.PI * 0.85) * 0.58];
    }, 12, 6, { tint: STONE_WARM });
    // Tortoise head & feet
    tube('stone', [0, -0.88, 0.42], [0, -1.36, 0.56], 0.20, { r1: 0.15, sides: 8, tint: STONE_WARM });
    for (const sx of [-0.56, 0.56]) for (const sy of [-0.66, 0.66]) {
      block('stone', [sx, sy, 0.30], [0.28, 0.34, 0.22], { tint: STONE_GREY, r: 0.04 });
    }
    // Tall carved stone tablet shaft
    const tw = 1.18, th = 2.55, z0 = 0.74;
    block('stone', [0, 0, z0 + th / 2], [tw, 0.28, th], { tint: STONE_GREY, r: 0.02 });
    // Arched dragon-entwined cap (螭首)
    skin('stone', (u, v) => {
      const a = u * Math.PI;
      const r = 0.62 * (1 - 0.15 * v);
      return [Math.cos(a) * r, (v - 0.5) * 0.34, z0 + th + Math.sin(a) * 0.54];
    }, 10, 3, { tint: STONE_WARM, both: true });
    // Front & back inscribed calligraphy faces (p0=BL, p1=BR, p2=TR, p3=TL)
    quad(tabletMat,
      [-tw * 0.44, -0.16, z0 + 0.16], [tw * 0.44, -0.16, z0 + 0.16],
      [tw * 0.44, -0.16, z0 + th - 0.14], [-tw * 0.44, -0.16, z0 + th - 0.14],
      [0, -1, 0], { tint: 1.0 });
    quad(tabletMat,
      [tw * 0.44, 0.16, z0 + 0.16], [-tw * 0.44, 0.16, z0 + 0.16],
      [-tw * 0.44, 0.16, z0 + th - 0.14], [tw * 0.44, 0.16, z0 + th - 0.14],
      [0, 1, 0], { tint: 1.0 });
  });
}

// ---- Yue-Ware Pale Celadon Wine Amphora / Jar (越窑青瓷罐)
export function celadonJar(x, y, z = 0, { scale = 1, tint = CELADON } = {}) {
  const s = scale;
  const pts = [
    [0, 0, 0],
    [0, 0, 0.14 * s],
    [0, 0, 0.36 * s],
    [0, 0, 0.52 * s],
    [0, 0, 0.62 * s]
  ];
  const radii = [0.12, 0.21, 0.24, 0.14, 0.16];
  for (let i = 0; i < pts.length - 1; i++) {
    tube('celadon', [x, y, z + pts[i][2]], [x, y, z + pts[i + 1][2]], radii[i] * s, {
      r1: radii[i + 1] * s, sides: 12, tint
    });
  }
}

// ---- Six Dynasties Floor-Mat Living: Low Lacquered Couch (漆木大榻)
export function lowCouch(x, y, z = 0, { w = 2.1, d = 1.15, yaw = 0 } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    const h = 0.34;
    // Platform deck & woven mat
    block('lacquer', [0, 0, h], [w, d, 0.10], { tint: CINNABAR_DK, r: 0.015 });
    block('thatch', [0, 0, h + 0.06], [w - 0.12, d - 0.12, 0.03], { tint: THATCH_GOLD });
    // Four short curved-apron legs
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      block('lacquer', [sx * (w / 2 - 0.12), sy * (d / 2 - 0.12), h / 2], [0.14, 0.14, h], { tint: LACQUER_BLK, r: 0.01 });
    }
    // Low three-sided back/arm rails (围子)
    block('lacquer', [0, d / 2 - 0.04, h + 0.26], [w, 0.07, 0.42], { tint: CINNABAR_DK, r: 0.01 });
    block('lacquer', [-w / 2 + 0.04, 0.08, h + 0.22], [0.07, d * 0.78, 0.34], { tint: CINNABAR_DK, r: 0.01 });
    block('lacquer', [w / 2 - 0.04, 0.08, h + 0.22], [0.07, d * 0.78, 0.34], { tint: CINNABAR_DK, r: 0.01 });
    // Silk armrest bolster (凭几 / 隐囊)
    tube('cloth', [-0.45, 0.18, h + 0.16], [0.22, 0.18, h + 0.16], 0.11, { sides: 10, tint: SILK_OCHRE });
  });
}

// ---- Low Lacquered Wine Table (漆案) with Celadon Ewer, Floating Wine Cups & Bamboo Slips (竹简)
export function lowWineTable(x, y, z = 0, { w = 1.25, d = 0.68, yaw = 0 } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    const h = 0.30;
    block('lacquer', [0, 0, h], [w, d, 0.055], { tint: LACQUER_BLK, r: 0.01 });
    // Red lacquer rim trim
    block('cinnabar', [0, 0, h + 0.01], [w + 0.02, d + 0.02, 0.025], { tint: CINNABAR, r: 0.008 });
    for (const sx of [-1, 1]) {
      block('lacquer', [sx * (w / 2 - 0.16), 0, h / 2], [0.06, d - 0.14, h], { tint: LACQUER_BLK, r: 0.01 });
    }
    // Yue-ware celadon ewer & winged ear-cups (羽觞)
    celadonJar(-0.24, 0.04, h + 0.025, { scale: 0.42 });
    for (const [cx, cy] of [[0.06, -0.10], [0.18, 0.08], [-0.04, 0.14]]) {
      tube('celadon', [cx, cy, h + 0.03], [cx, cy, h + 0.08], 0.055, { r1: 0.075, sides: 10, tint: CELADON });
    }
    // Unrolled bamboo-slip scroll (竹简)
    block('thatch', [0.34, -0.04, h + 0.042], [0.34, 0.24, 0.016], { tint: [0.84, 0.75, 0.54] });
    tube('timber', [0.51, -0.16, h + 0.055], [0.51, 0.08, h + 0.055], 0.025, { sides: 8, tint: CEDAR_DARK });
    // Bronze Boshan hill-censer (博山炉)
    tube('bronze', [-0.44, -0.12, h + 0.03], [-0.44, -0.12, h + 0.14], 0.055, { r1: 0.025, sides: 8, tint: BRONZE_OLD });
    tube('bronze', [-0.44, -0.12, h + 0.14], [-0.44, -0.12, h + 0.27], 0.08, { r1: 0.015, sides: 8, tint: GOLD_AGED });
  });
}

// ---- Painted 4-Panel Six Dynasties Folding Screen (山水人物屏风)
export function villaFoldingScreen(x, y, z = 0, { yaw = 0, mat = 'screen' } = {}) {
  within([x, y, z], { angle: yaw }, () => {
    const pw = 0.80, ph = 1.92;
    const angles = [0.22, -0.18, 0.18, -0.22];
    let cx = -pw * 1.88, cy = 0;
    for (let i = 0; i < 4; i++) {
      const a = angles[i];
      const dx = Math.cos(a) * pw, dy = Math.sin(a) * pw;
      const mx = cx + dx / 2, my = cy + dy / 2;
      within([mx, my, 0], { angle: a }, () => {
        // Dark lacquered frame
        block('lacquer', [0, 0, ph / 2 + 0.08], [pw, 0.05, ph], { tint: LACQUER_BLK, r: 0.008 });
        // Painted panel front & back with exact BL, BR, TR, TL order!
        const u0 = i / 4, u1 = (i + 1) / 4;
        quad(mat,
          [-pw * 0.45, -0.04, 0.14], [pw * 0.45, -0.04, 0.14],
          [pw * 0.45, -0.04, ph + 0.02], [-pw * 0.45, -0.04, ph + 0.02],
          [0, -1, 0], { tint: 1.0, u0, u1 });
        quad(mat,
          [pw * 0.45, 0.04, 0.14], [-pw * 0.45, 0.04, 0.14],
          [-pw * 0.45, 0.04, ph + 0.02], [pw * 0.45, 0.04, ph + 0.02],
          [0, 1, 0], { tint: 1.0, u0, u1 });
      });
      cx += dx; cy += dy;
    }
  });
}

// ---- Six Dynasties Flat-Bottomed Wooden Plank River Barge (六朝木舟)
// Distinct from 1910 black-awning wupeng boats: longer flat hull, upturned prow, golden woven-bamboo cabin hood!
export function ancientBarge(length = 7.4, width = 1.95, { covered = true, cargo = true } = {}) {
  const hl = length / 2, hw = width / 2;
  // Hull exterior shell
  skin('timber', (u, v) => {
    const s = u * 2 - 1; // -1 stern to +1 prow
    const taper = Math.pow(Math.max(0.06, 1 - Math.pow(Math.abs(s), 2.3)), 0.55);
    const sheer = Math.pow(Math.abs(s), 2.4) * 0.56;
    const ang = (v - 0.5) * Math.PI;
    const y = Math.sin(ang) * hw * taper;
    const z = -0.34 * Math.cos(ang) + sheer + 0.24;
    return [s * hl, y, z];
  }, 14, 7, { uv: (u, v) => [u * length * 0.6, v * 2.2], tint: CEDAR_DARK, both: true });

  // Flat inner timber deck planks
  block('board', [0, 0, 0.18], [length * 0.72, width * 0.72, 0.06], { tint: CEDAR_RAW });
  // Transverse hull thwarts
  for (const fx of [-0.55, -0.20, 0.20, 0.55]) {
    block('timber', [fx * hl, 0, 0.36], [0.16, width * 0.84, 0.06], { tint: CEDAR_DARK });
  }
  // Woven golden-reed arched deck cabin (竹篷)
  if (covered) {
    skin('thatch', (u, v) => {
      const x = mix(-hl * 0.38, hl * 0.22, u);
      const a = (v - 0.5) * Math.PI * 0.96;
      return [x, Math.sin(a) * hw * 0.84, 0.30 + Math.cos(a) * 0.98];
    }, 6, 8, { uv: (u, v) => [u * 2.5, v * 2.5], tint: THATCH_GOLD, both: true });
    // Bamboo ribs over canopy
    for (const bx of [-hl * 0.36, -hl * 0.16, hl * 0.04, hl * 0.20]) {
      const pts = [];
      for (let i = 0; i <= 8; i++) {
        const a = (i / 8 - 0.5) * Math.PI * 0.96;
        pts.push([bx, Math.sin(a) * hw * 0.86, 0.31 + Math.cos(a) * 1.00]);
      }
      splineTube('timber', pts, () => 0.032, { rows: 8, sides: 6, tint: CEDAR_DARK });
    }
  }
  // Cargo: pale celadon amphorae & rolled hemp sacks
  if (cargo) {
    celadonJar(hl * 0.42, -0.24, 0.21, { scale: 0.72 });
    celadonJar(hl * 0.46, 0.22, 0.21, { scale: 0.64 });
    block('cloth', [hl * 0.32, 0.06, 0.34], [0.64, 0.48, 0.32], { tint: SILK_CREAM, r: 0.08 });
  }
  // Long wooden stern steering oar (长橹)
  beam([-hl * 0.72, 0.18, 0.55], [-hl - 1.45, -0.10, -0.24], 0.06, 0.06, { mat: 'timber', tint: CEDAR_RAW });
  block('timber', [-hl - 1.38, -0.09, -0.20], [0.58, 0.16, 0.03], { tint: CEDAR_RAW });
}

// ---- Shoreline Marsh Reed Clump (芦苇丛)
export function reedClump(x, y, z = 0, { count = 14, height = 1.85, seed = 1 } = {}) {
  reseed(seed);
  for (let i = 0; i < count; i++) {
    const a = U(0, Math.PI * 2), r = Math.sqrt(rnd()) * 0.65;
    const rx = x + Math.cos(a) * r, ry = y + Math.sin(a) * r;
    const h = height * U(0.65, 1.18);
    const leanX = Math.cos(a) * U(0.12, 0.36), leanY = Math.sin(a) * U(0.12, 0.36);
    const pts = [
      [rx, ry, z - 0.15],
      [rx + leanX * 0.35, ry + leanY * 0.35, z + h * 0.48],
      [rx + leanX, ry + leanY, z + h]
    ];
    splineTube('bark', pts, t => 0.022 * (1 - 0.6 * t), { rows: 4, sides: 5, tint: [0.46, 0.50, 0.30] });
    // Silvery-gold reed plume at tip
    tube('thatch',
      [rx + leanX * 0.85, ry + leanY * 0.85, z + h * 0.84],
      [rx + leanX * 1.12, ry + leanY * 1.12, z + h + 0.24],
      0.038, { r1: 0.012, sides: 5, tint: [0.84, 0.78, 0.64] });
  }
}

// ---- Watertight Ancient River Willow / Pagoda Tree (古柳 / 古槐)
export function ancientWillow(high = 7.4, seed = 1) {
  reseed(seed);
  contactAO(0, 0, 0.03, 1.9, 1.9, 0.42);
  const leanX = U(-0.55, 0.55), leanY = U(-0.55, 0.55);
  const trunkH = high * 0.46;
  const trunkPts = [
    [0, 0, -0.18],
    [leanX * 0.25, leanY * 0.25, trunkH * 0.36],
    [leanX * 0.65, leanY * 0.65, trunkH * 0.72],
    [leanX, leanY, trunkH]
  ];
  splineTube('bark', trunkPts, t => mix(0.42, 0.20, t) * (1 + 0.25 * Math.pow(1 - t, 3)), {
    rows: 10, sides: 10, tint: [0.58, 0.54, 0.46]
  });
  // Primary limbs + soft drooping foliage fronds
  const limbs = 5;
  for (let i = 0; i < limbs; i++) {
    const a = (i / limbs) * Math.PI * 2 + U(-0.32, 0.32);
    const reach = high * U(0.32, 0.48);
    const topZ = trunkH + high * U(0.28, 0.46);
    const mid = [leanX + Math.cos(a) * reach * 0.55, leanY + Math.sin(a) * reach * 0.55, trunkH + (topZ - trunkH) * 0.65];
    const tip = [leanX + Math.cos(a) * reach, leanY + Math.sin(a) * reach, topZ];
    splineTube('bark', [[leanX, leanY, trunkH - 0.1], mid, tip], t => mix(0.18, 0.045, t), {
      rows: 7, sides: 7, tint: [0.56, 0.52, 0.44]
    });
    // Clustered translucent foliage cards (canopy-depth AO: darker inner core -> warmer sunlit tips)
    for (let j = 0; j < 7; j++) {
      const ca = a + U(-0.9, 0.9), cr = reach * U(0.42, 1.12);
      const fx = leanX + Math.cos(ca) * cr, fy = leanY + Math.sin(ca) * cr;
      const fz = mix(trunkH + 0.4, topZ + 0.7, rnd());
      const outer = clamp((cr / reach - 0.3) * 1.1, 0, 1);
      const cardTint = [mix(0.42, 0.84, outer), mix(0.54, 0.92, outer), mix(0.32, 0.56, outer)];
      const cw = U(1.5, 2.3), ch = U(1.9, 3.0);
      const yaw = U(0, Math.PI);
      const c = Math.cos(yaw), s = Math.sin(yaw);
      quad('leaf',
        [fx - c * cw / 2, fy - s * cw / 2, fz + ch * 0.35],
        [fx + c * cw / 2, fy + s * cw / 2, fz + ch * 0.35],
        [fx + c * cw / 2, fy + s * cw / 2, fz - ch * 0.65],
        [fx - c * cw / 2, fy - s * cw / 2, fz - ch * 0.65],
        [-s, c, 0.25], { tint: cardTint, open: 0.75 + 0.25 * outer });
    }
  }
}
