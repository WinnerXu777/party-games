// Architectural & narrative primitives for Midnight Manor Exterior & Approach (子夜深宅 · 宅门外).
// Combines the civic/organic craft of temple-kit.js with Midnight Manor's unmistakable palette:
// deep lacquer black, aged vermilion pillars, antique lantern gold, wet granite, and dark reflective pond.
import {
  U, rnd, mix, smooth, clamp, turn, within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, splineTube, contactAO, quad,
  chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, sumeruBase, balustrade,
  cypress, bambooClump, lotusPad, lotusBloom, stoneLantern
} from '../temple-quarter/temple-kit.js';

export {
  U, rnd, mix, smooth, clamp, turn, within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, splineTube, contactAO, quad,
  chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, sumeruBase, balustrade,
  cypress, bambooClump, lotusPad, lotusBloom, stoneLantern
};

export const WATER = -1.05;
export const LACQUER = [0.20, 0.17, 0.16];
export const VERMILION = [0.76, 0.21, 0.16];
export const VERMILION_DARK = [0.54, 0.15, 0.12];
export const GOLD_TRIM = [0.92, 0.74, 0.34];
export const LIME_MANOR = [0.90, 0.88, 0.82];

/**
 * Carved Granite Guardian Lion (石狮) on a Sumeru pedestal, facing +X (toward arriving visitors).
 */
export function stoneLion(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 0.95, 0.75, 0.44);
    sumeruBase(-0.62, 0.62, -0.44, 0.44, 0, 0.88);
    // Seated stylized Jiangnan granite lion body, chest, haunches, mane, head & tail
    block('stone', [-0.14, 0, 1.10], [0.56, 0.46, 0.44], { r: 0.12, tint: STONE, keep: true });
    block('stone', [0.16, 0, 1.38], [0.46, 0.44, 0.56], { r: 0.14, tint: STONE, keep: true });
    // Front seated forelegs & paws resting on brocade ball
    for (const sy of [-0.16, 0.16]) {
      tube('stone', [0.28, sy, 0.90], [0.24, sy, 1.32], 0.095, { r1: 0.085, sides: 10, tint: STONE, keep: true });
      block('stone', [0.34, sy, 0.95], [0.18, 0.15, 0.12], { r: 0.04, tint: STONE_DARK, keep: true });
    }
    tube('stone', [0.38, 0, 0.94], [0.38, 0, 1.14], 0.11, { sides: 12, rows: 5, bulge: t => 0.11 * Math.sin(t * Math.PI), tint: STONE_WARM });
    // Head + curly stone mane collar + snout
    tube('stone', [0.18, 0, 1.62], [0.24, 0, 1.98], 0.23, { r1: 0.19, sides: 12, rows: 4, bulge: t => 0.24 - 0.05 * Math.abs(t - 0.45), tint: STONE, keep: true });
    block('stone', [0.38, 0, 1.76], [0.18, 0.24, 0.18], { r: 0.06, tint: STONE_DARK, keep: true });
    // Curled tail rising along back
    splineTube('stone', [[-0.36, 0, 1.02], [-0.46, 0, 1.24], [-0.36, 0, 1.44]], t => mix(0.085, 0.045, t), { rows: 6, sides: 8, tint: STONE_DARK });
  });
}

/**
 * Tall Lacquer-Black & Vermilion Gate Lantern Stand (灯笼架) casting lantern gold onto wet stone.
 */
export function lanternStand(x, y, z = 0) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 0.55, 0.55, 0.40);
    block('stone', [0, 0, 0.22], [0.56, 0.56, 0.44], { r: 0.03, tint: STONE_DARK, keep: true });
    block('stone', [0, 0, 0.50], [0.40, 0.40, 0.16], { r: 0.02, tint: STONE, keep: true });
    beam([0, 0, 0.56], [0, 0, 3.85], 0.16, 0.16, { mat: 'vermilion', up: UP, tint: VERMILION, keep: true });
    beam([0, 0, 3.68], [0.85, 0, 3.74], 0.09, 0.11, { mat: 'lacquer', tint: LACQUER, keep: true });
    beam([0, 0, 3.16], [0.52, 0, 3.68], 0.07, 0.08, { mat: 'lacquer', tint: LACQUER });
    // Miniature upturned tiled cap over post
    const rL = Math.hypot(0.42, 0.28);
    for (const q of [0, 1, 2, 3]) within([0, 0, 3.84], { quarter: q }, () => {
      tiled((u, v) => [u, -0.42 + v * 0.42 / rL, v * 0.28 / rL], -0.42, 0.42, rL, { tint: 0.52, rafters: 0, keep: (u, v) => Math.abs(u) <= 0.42 * (1 - v / rL) + 0.04 });
    });
    // Large hexagonal palace silk lantern (宫灯) glowing warm amber-gold
    lantern(0.72, 0, 3.10, 0.26, [1.0, 0.72, 0.30], 0.36);
  });
}

/**
 * The Guest Book Lectern (名册台) standing right beside the ajar Manor Gate threshold!
 * Open rice-paper pages showing the guests' names + one smudged unreadable extra line, lit by a brass candle-lamp.
 */
export function guestBookStand(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 0.55, 0.42, 0.38);
    // Carved black-lacquer high lectern stand (0.98 m high, 0.76 x 0.52 m top)
    for (const sx of [-0.30, 0.30]) for (const sy of [-0.20, 0.20]) {
      beam([sx, sy, 0], [sx, sy, 0.94], 0.055, 0.055, { mat: 'lacquer', up: UP, tint: LACQUER, keep: true });
    }
    block('lacquer', [0, 0, 0.18], [0.64, 0.44, 0.04], { tint: LACQUER, keep: true });
    block('lacquer', [0, 0, 0.88], [0.74, 0.50, 0.12], { tint: LACQUER, keep: true });
    block('lacquer', [0, 0, 0.96], [0.80, 0.56, 0.04], { r: 0.01, tint: LACQUER, keep: true });
    // Red silk table runner draped softly beneath the book
    block('vermilion', [0, 0, 0.985], [0.58, 0.48, 0.012], { tint: VERMILION_DARK, keep: true });
    // Slanted open thread-bound Guest Book (名册) with readable brushed names & blurred 7th line!
    block('board', [-0.04, 0, 1.005], [0.44, 0.32, 0.025], { R: turn(0, 0.12, 0), tint: [0.16, 0.18, 0.24], keep: true });
    quad('guestBook',
      [-0.24, -0.145, 1.045], [0.16, -0.145, 1.00],
      [0.16, 0.145, 1.00], [-0.24, 0.145, 1.045],
      [0.12, 0, 0.99], { tint: 1 });
    // Brush & inkstone beside the book + small brass candle holder with glowing flame
    block('stone', [0.26, -0.12, 1.00], [0.12, 0.18, 0.026], { tint: [0.22, 0.22, 0.24], keep: true });
    tube('lacquer', [0.20, -0.10, 1.015], [0.34, 0.04, 1.015], 0.008, { sides: 6, tint: LACQUER });
    tube('brass', [0.26, 0.15, 0.98], [0.26, 0.15, 1.12], 0.055, { r1: 0.024, sides: 12, tint: GOLD_TRIM, keep: true });
    tube('paper', [0.26, 0.15, 1.12], [0.26, 0.15, 1.24], 0.016, { sides: 10, tint: [0.95, 0.88, 0.72], keep: true });
    tube('glow', [0.26, 0.15, 1.24], [0.26, 0.15, 1.31], 0.015, { r1: 0.003, sides: 8, tint: [0.78, 0.52, 0.20], keep: true });
  });
}

/**
 * Estate Boundary Wall with upturned black-tiled coping & optional vermilion-trimmed octagonal lattice leak-window (花窗).
 * Runs along X from 0 to `len`, centered at y = 0, wall height `h = 3.25 m`.
 */
export function manorWall(len, { h = 3.25, windowAt = null, seed = 11 } = {}) {
  chance(seed, 17);
  const T = 0.42;
  contactAO(len * 0.5, 0, 0.01, len * 0.5 + 0.2, 0.68, 0.38);
  // Granite base plinth
  stones(0, len, 0, 0.52, -T * 0.5 - 0.04, T + 0.08, { long: 1.0, tint: STONE_DARK });
  if (windowAt !== null) {
    const wx = len * windowAt, hw = 0.78;
    // Left, right, bottom & top wall segments leaving clean octagonal leak-window opening
    block('lime', [wx * 0.5 - hw * 0.5, 0, 0.52 + (h - 0.52) * 0.5], [wx - hw, T, h - 0.52], { tint: LIME_MANOR, keep: true });
    block('lime', [(wx + hw + len) * 0.5, 0, 0.52 + (h - 0.52) * 0.5], [len - (wx + hw), T, h - 0.52], { tint: LIME_MANOR, keep: true });
    block('lime', [wx, 0, 0.52 + 0.54], [hw * 2 + 0.04, T, 1.08], { tint: LIME_MANOR, keep: true });
    block('lime', [wx, 0, h - 0.32], [hw * 2 + 0.04, T, 0.64], { tint: LIME_MANOR, keep: true });
    // Vermilion-framed lattice leak-window (花窗)
    const wz = 2.12;
    for (const sx of [-hw, hw]) beam([wx + sx, 0, wz - 0.54], [wx + sx, 0, wz + 0.54], 0.12, 0.12, { mat: 'vermilion', up: UP, tint: VERMILION_DARK, keep: true });
    for (const sz of [wz - 0.54, wz + 0.54]) beam([wx - hw, 0, sz], [wx + hw, 0, sz], 0.12, 0.12, { mat: 'vermilion', tint: VERMILION_DARK, keep: true });
    for (let i = -2; i <= 2; i++) {
      beam([wx + i * 0.28, 0, wz - 0.52], [wx + i * 0.28, 0, wz + 0.52], 0.032, 0.04, { mat: 'lacquer', up: UP, tint: LACQUER });
    }
    for (const sz of [wz - 0.24, wz, wz + 0.24]) {
      beam([wx - hw + 0.06, 0, sz], [wx + hw - 0.06, 0, sz], 0.032, 0.04, { mat: 'lacquer', tint: LACQUER });
    }
  } else {
    block('lime', [len * 0.5, 0, 0.52 + (h - 0.52) * 0.5], [len, T, h - 0.52], { tint: LIME_MANOR, keep: true });
  }
  // Black-tiled pitched wall coping
  const rRun = 0.52, rRise = 0.34, rL = Math.hypot(rRun, rRise);
  for (const s of [-1, 1]) {
    tiled((u, v) => [u, s * rRun * (1 - v / rL), h - 0.02 + rRise * (v / rL)], -0.1, len + 0.1, rL, { tint: 0.56, moss: 0.45, rafters: 0 });
  }
  ridge(-0.1, len + 0.1, 0, () => h + rRise + 0.02, { kind: 'plain', tint: 0.42 });
}

/**
 * Circular Carved Stone & Vermilion Moon Gate (月亮门) in a wall running along X from 0 to `len`.
 * Leaves a clean walkable 2.4 m diameter circular archway centered at `gx = len * gateAt`!
 */
export function moonGateWall(len, { h = 3.35, gateAt = 0.5, seed = 21 } = {}) {
  chance(seed, 29);
  const T = 0.44, R = 1.28, gx = len * gateAt, cz = 1.38;
  contactAO(len * 0.5, 0, 0.01, len * 0.5 + 0.2, 0.65, 0.38);
  // Left & right solid wall flanks clear of the circular opening
  const xL = gx - R - 0.16, xR = gx + R + 0.16;
  if (xL > 0.2) {
    stones(0, xL, 0, 0.50, -T * 0.5 - 0.04, T + 0.08, { long: 1.0, tint: STONE_DARK });
    block('lime', [xL * 0.5, 0, 0.50 + (h - 0.50) * 0.5], [xL, T, h - 0.50], { tint: LIME_MANOR, keep: true });
  }
  if (len - xR > 0.2) {
    stones(xR, len, 0, 0.50, -T * 0.5 - 0.04, T + 0.08, { long: 1.0, tint: STONE_DARK });
    block('lime', [(xR + len) * 0.5, 0, 0.50 + (h - 0.50) * 0.5], [len - xR, T, h - 0.50], { tint: LIME_MANOR, keep: true });
  }
  // Spandrel infill & circular stone arch ring around Moon Gate (20 stone voussoir segments!)
  block('lime', [gx, 0, cz + R + (h - (cz + R)) * 0.5], [R * 2 + 0.36, T, Math.max(0.45, h - (cz + R)) + 0.12], { tint: LIME_MANOR, keep: true });
  const N = 22;
  for (let i = 0; i < N; i++) {
    const a = -0.18 * Math.PI + (i + 0.5) / N * (1.36 * Math.PI);
    const rx = gx + Math.cos(a) * (R + 0.10), rz = cz + Math.sin(a) * (R + 0.10);
    if (rz < 0.06) continue;
    block('stone', [rx, 0, rz], [0.24, T + 0.10, 0.28], { R: turn(0, -a, 0), r: 0.02, tint: STONE_DARK, keep: true });
    // Triangular corner spandrels filling wall above outer circle quadrants
    if (Math.sin(a) > 0.15) {
      const topFill = Math.max(0.1, h - rz - 0.06);
      block('lime', [gx + Math.cos(a) * (R + 0.24), 0, rz + topFill * 0.5], [0.28, T - 0.02, topFill], { tint: LIME_MANOR });
    }
  }
  // Low stone threshold slab across bottom of Moon Gate
  block('stone', [gx, 0, 0.08], [1.9, T + 0.18, 0.16], { r: 0.02, tint: STONE, keep: true });
  // Pitched black-tiled coping overhead
  const rRun = 0.54, rRise = 0.36, rL = Math.hypot(rRun, rRise);
  for (const s of [-1, 1]) {
    tiled((u, v) => [u, s * rRun * (1 - v / rL), h - 0.02 + rRise * (v / rL)], -0.1, len + 0.1, rL, { tint: 0.56, moss: 0.45, rafters: 0 });
  }
  ridge(-0.1, len + 0.1, 0, () => h + rRise + 0.02, { kind: 'plain', tint: 0.42 });
}

/**
 * Three-Storey Octagonal Star Tower (观星楼) rising 14.8 m above Midnight Manor's inner garden trees!
 * Vermilion columns, dark lacquer galleries, triple upturned octagonal black-tiled eaves, & eerie top lantern.
 */
export function starTower(x, y, z = 0) {
  within([x, y, z], {}, () => {
    const tiers = [
      { z0: 0.0, z1: 4.8, r: 3.8, eaveR: 5.1, rise: 1.55 },
      { z0: 4.8, z1: 8.8, r: 3.1, eaveR: 4.3, rise: 1.45 },
      { z0: 8.8, z1: 12.2, r: 2.35, eaveR: 3.55, rise: 2.55, spire: true }
    ];
    for (const tr of tiers) {
      const N = 8, H = tr.z1 - tr.z0;
      // Solid octagonal masonry/timber core + vermilion corner columns + upper lattice gallery
      tube('lime', [0, 0, tr.z0], [0, 0, tr.z1], tr.r * 0.84, { sides: N, tint: [0.80, 0.78, 0.72], keep: true });
      for (let i = 0; i < N; i++) {
        const a0 = (i / N) * Math.PI * 2, a1 = ((i + 1) / N) * Math.PI * 2, am = (a0 + a1) * 0.5;
        const c0 = [Math.cos(a0) * tr.r, Math.sin(a0) * tr.r];
        const c1 = [Math.cos(a1) * tr.r, Math.sin(a1) * tr.r];
        beam([c0[0], c0[1], tr.z0], [c0[0], c0[1], tr.z1], 0.16, 0.16, { mat: 'vermilion', up: UP, tint: VERMILION, keep: true });
        // Gallery balustrade & fascia beam
        beam([c0[0], c0[1], tr.z0 + 0.92], [c1[0], c1[1], tr.z0 + 0.92], 0.08, 0.08, { mat: 'lacquer', tint: LACQUER, keep: true });
        beam([c0[0], c0[1], tr.z1 - 0.12], [c1[0], c1[1], tr.z1 - 0.12], 0.14, 0.18, { mat: 'lacquer', tint: LACQUER, keep: true });
        // Faintly glowing upper observatory paper lattice windows
        if (tr.z0 > 4.0) {
          const mx = Math.cos(am) * (tr.r * 0.86), my = Math.sin(am) * (tr.r * 0.86);
          block('lamp', [mx, my, tr.z0 + H * 0.56], [0.06, tr.r * 0.44, H * 0.42], { R: turn(0, 0, am), tint: [1.0, 0.82, 0.52], keep: true });
        }
        // Upturned octagonal black-tiled eave face
        const faceW = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]) * (tr.eaveR / tr.r);
        const topW = tr.spire ? 0.10 : faceW * 0.62;
        const run = tr.spire ? tr.eaveR : tr.eaveR - tr.r * 0.72;
        const L = Math.hypot(run, tr.rise);
        within([0, 0, tr.z1 - 0.08], { angle: am + Math.PI * 0.5 }, () => {
          tiled((u, s) => {
            const t = clamp(s / L, 0, 1);
            const hw = mix(faceW * 0.5, topW * 0.5, t);
            const c = Math.pow(clamp(Math.abs(u) / Math.max(0.05, hw), 0, 1), 3) * (1 - t);
            return [u, -tr.eaveR + t * run - 0.16 * c, tr.rise * (0.64 * t + 0.36 * t * t) + 0.34 * c];
          }, -faceW * 0.52, faceW * 0.52, L, { tint: 0.54, rafters: 0, keep: (u, s) => Math.abs(u) <= mix(faceW * 0.5, topW * 0.5, clamp(s / L, 0, 1)) + 0.04 });
        });
      }
    }
    // Bronze finial spire crowning the Star Tower (z = 14.7..16.1 m!)
    tube('bronze', [0, 0, 14.65], [0, 0, 16.05], 0.24, {
      r1: 0.03, sides: 12, rows: 10, tint: [0.46, 0.42, 0.32], keep: true,
      bulge: t => 0.04 + 0.20 * Math.max(0, Math.sin(t * 9.5)) * (1 - t * 0.6)
    });
    // Faint eerie amber lantern suspended under top eave
    lantern(2.85, -1.2, 11.4, 0.22, [1.0, 0.74, 0.34], 0.35);
  });
}

/**
 * Craggy Taihu Limestone Rockery Grotto Silhouette (假山) rising beside the inner garden pond.
 */
export function rockeryGrotto(x, y, z = 0, { seed = 77 } = {}) {
  chance(seed, 59);
  within([x, y, z], {}, () => {
    const peaks = [
      [0, 0, 2.2, 2.8, 2.4, 4.6], [-2.2, -0.8, 1.6, 2.4, 2.0, 3.4], [2.1, 0.6, 1.8, 2.2, 2.2, 3.8],
      [-0.8, 1.6, 2.6, 2.0, 1.8, 5.4], [1.4, -1.4, 1.2, 1.8, 1.8, 2.5], [0.4, -0.4, 3.4, 1.4, 1.3, 2.6]
    ];
    for (const [px, py, pz, w, d, h] of peaks) {
      block('stone', [px, py, pz], [w, d, h], {
        R: turn(U(-0.18, 0.18), U(-0.18, 0.18), U(0, 1.5)),
        r: 0.36, seg: 0.45, rough: 0.045, tint: STONE_DARK.map(v => v * U(0.76, 0.96)), keep: true
      });
    }
  });
}
