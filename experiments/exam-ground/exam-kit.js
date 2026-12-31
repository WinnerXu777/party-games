// Quarter 5: Exam Ground (贡院 / 考棚 — canon #36–#40).
// Reusable architectural & storytelling primitives built on ../canal-street/kit.js & ../temple-quarter/temple-kit.js:
// - Signature palette: weathered grey brick, aged whitewash, oiled dark cedar, ink-slate trim, pale exam-paper ivory (ZERO red lacquer or gold!)
// - Examination cell rows (号舍): 14 cells per row, 1.0 m bays, 1.3 m deep, 2.0 m high, seat & writing boards, side lamp niche, hanging exam paper
// - Three-storey 11 m Mingyuan Lookout Tower (明远楼) with arched base, interior steep ladders, and limp pale-canvas watch flag
// - Clerks' Paper Store (卷房) interior furnishings: 2.2 m pigeonhole racks with rolled scrolls, long inkstone/paper table, pulled-back chair, paper-ash brazier
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, cypress, bambooClump
} from '../temple-quarter/temple-kit.js';

export {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, cypress, bambooClump
};

export const CEDAR = [0.44, 0.36, 0.29];
export const CEDAR_DARK = [0.28, 0.23, 0.19];
export const INK_SLATE = [0.30, 0.36, 0.40];
export const PAPER_IVORY = [0.93, 0.90, 0.82];
export const BRICK_TINT = [0.80, 0.79, 0.76];
export const LIME_TINT = [0.86, 0.84, 0.78];

/** Small flickering ceramic oil lamp tucked into an exam cell niche or atop the clerks' table. */
export function examLamp(x, y, z, { lit = true } = {}) {
  within([x, y, z], {}, () => {
    tube('pot', [0, 0, 0], [0, 0, 0.08], 0.075, { r1: 0.055, sides: 10, tint: [0.32, 0.26, 0.22], keep: true });
    tube('pot', [0, 0, 0.08], [0, 0, 0.12], 0.09, { r1: 0.08, sides: 10, tint: [0.36, 0.30, 0.24], keep: true });
    if (lit) {
      tube('glow', [0, 0, 0.12], [0, 0, 0.20], 0.024, { r1: 0.004, sides: 8, tint: [1.25, 0.88, 0.44], keep: true });
    }
  });
}

/**
 * Single row of N (= 14) identical imperial examination cells (号舍, canon #37–#38).
 * Runs along local x from 0 to N * pitch (pitch = 1.16 m -> 16.24 m long), depth D = 1.45 m (y in 0..D),
 * opening facing SOUTH (-y) onto the 1.4 m narrow stone passage!
 * - Front height 2.05 m, rear wall height 2.55 m under a narrow single-pitch black tiled roof.
 * - Every cell has two removable timber boards (seat at 0.45 m, writing desk at 0.75 m) & brick side lamp niche.
 * - Optional `litCell` index adds the iconic #37 hanging white exam sheet + lit oil lamp inside that lone cell!
 */
export function examCellRow(x0, y0, { cells = 14, dir = 1, litCell = -1, seed = 1, plaqueIndex = 0 } = {}) {
  chance(seed, 53, cells);
  const pitch = 1.16; // 1.00 m clear cell width + 0.16 m brick partition
  const len = cells * pitch;
  const D = 1.45, hFront = 2.04, hBack = 2.58;

  // dir = 1 extends +x from x0 (east side rows); dir = -1 extends -x from x0 (west side rows, mirrored so x0 is the lane end!)
  const startX = dir > 0 ? x0 : x0 - len;
  within([startX, y0, 0], {}, () => {
    // Raised stone/brick sill strip beneath the whole row
    block('stone', [len * 0.5, D * 0.5, 0.05], [len + 0.16, D + 0.12, 0.10], { grain: 0, r: 0.014, tint: STONE_DARK, keep: true, skip: 'z-' });
    // Continuous rear grey-brick wall (y = D, facing back into next passage as the blank wall of #37!)
    wall('brick', 0, len, 0.08, hBack, D, { tint: BRICK_TINT, shift: seed * 11 });
    within([len, D], { quarter: 2 }, () => wall('lime', 0, len, 0.08, hBack, 0, { tint: [0.80, 0.78, 0.72], shift: seed * 13 }));
    // Continuous front overhead timber lintel beam + eave fascia
    beam([-0.08, 0.06, hFront], [len + 0.08, 0.06, hFront], 0.12, 0.15, { mat: 'timber', tint: CEDAR_DARK, keep: true });
    // Sloping narrow single-pitch black tiled roof overhanging both front (-0.42 m) and rear (+0.18 m)
    const roofRun = D + 0.60, roofRise = hBack - hFront + 0.16;
    const roofL = Math.hypot(roofRun, roofRise);
    tiled((u, s) => [u, -0.42 + roofRun * (s / roofL), hFront - 0.10 + roofRise * (s / roofL)], -0.18, len + 0.18, roofL, {
      tint: 0.68, slip: 0.025, moss: 0.45, rafters: 0
    });
    // Row ridge coping along rear parapet top
    block('stone', [len * 0.5, D + 0.06, hBack + 0.12], [len + 0.36, 0.24, 0.10], { grain: 0, tint: STONE_DARK, keep: true });

    // Individual cell brick divider walls, plank seat (0.45 m) & writing desk boards (0.75 m), niches & story details!
    for (let i = 0; i <= cells; i++) {
      const cx = i * pitch;
      const isEnd = i === 0 || i === cells;
      const thick = isEnd ? 0.22 : 0.14;
      block('brick', [cx, D * 0.5, (hFront + hBack) * 0.25], [thick, D - 0.06, (hFront + hBack) * 0.5 - 0.04], {
        grain: 1, r: 0.012, tint: BRICK_TINT, keep: true
      });
      // Small front brick pier nib framing each 1 m open cell mouth
      if (!isEnd && fine) {
        block('stone', [cx, 0.04, 0.16], [0.16, 0.14, 0.22], { tint: STONE_DARK });
      }
      if (i < cells) {
        const midX = cx + pitch * 0.5;
        // Two removable timber boards resting on brick wall ledges (seat at 0.45 m, writing board at 0.75 m per #38!)
        plank(midX, 0.96, 0.45, 0.98, 0.34, 0.036, CEDAR, { grain: 0, keep: true });
        plank(midX, 0.44, 0.75, 0.98, 0.42, 0.036, CEDAR, { grain: 0, keep: true });
        // Brick lamp niche ledge recessed on the right divider wall inside each cell
        if (fine) {
          block('dark', [cx + pitch - 0.08, 0.52, 1.18], [0.05, 0.22, 0.26], {});
          if (rnd() < 0.26) tuft(midX + U(-0.35, 0.35), U(0.05, 0.35), 0.10, U(0.06, 0.14), 5);
        }
        // Iconic #37 exam_row occupied/abandoned cell: hanging white exam paper sheet + flickering lamp in niche!
        const cellIdxFromLane = dir > 0 ? i : (cells - 1 - i);
        if (cellIdxFromLane === litCell) {
          // Crisp white folded exam sheet hanging visibly over the front edge of the writing board (#37!)
          block('paper', [midX - 0.05, 0.42, 0.774], [0.46, 0.34, 0.012], { tint: PAPER_IVORY, keep: true });
          // Corner of white exam sheet draping down over the front desk edge into the passage!
          cloth(midX - 0.20, 0.20, 0.77, 0.38, 0.44, PAPER_IVORY, { folds: 1 });
          // Small inkstone & brush beside the paper
          block('dark', [midX + 0.28, 0.48, 0.785], [0.10, 0.15, 0.025], { keep: true });
          tube('timber', [midX + 0.20, 0.44, 0.785], [midX + 0.32, 0.34, 0.785], 0.008, { sides: 6, tint: CEDAR_DARK, keep: true });
          // Flickering oil lamp burning softly in the cell's desk corner / niche!
          examLamp(midX + 0.32, 0.56, 0.77, { lit: true });
        } else if (fine && rnd() < 0.12) {
          // the examinations ended in 1905: the neighbours keep firewood, straw, jars and hens in the empty cells
          const k = Math.floor(rnd() * 4); if (k === 0) for (let q = 0; q < 16; q++) tube('timber', [midX - 0.38 + (q % 5) * 0.17, 0.2, 0.16 + Math.floor(q / 5) * 0.13], [midX - 0.38 + (q % 5) * 0.17, 0.62, 0.16 + Math.floor(q / 5) * 0.13], 0.055, { sides: 7, tint: U(0.7, 1.1) }); else if (k === 1) for (let q = 0; q < 3; q++) tube('pot', [midX - 0.3 + q * 0.3, 0.3, 0.1], [midX - 0.3 + q * 0.3, 0.3, 0.52], 0.13, { sides: 14, rows: 6, bulge: t => 0.08 + 0.06 * Math.sin(t * 2.7), tint: [0.36, 0.25, 0.17] }); else if (k === 2) for (let q = 0; q < 40; q++) beam([midX + U(-0.4, 0.4), U(0.1, 0.8), 0.12 + q * 0.003], [midX + U(-0.4, 0.4), U(0.1, 0.8), 0.14 + q * 0.003], 0.02, 0.006, { mat: 'straw' }); else block('sackcloth', [midX, 0.35, 0.28], [0.6, 0.36, 0.34], { r: 0.1 });
        } else if (fine && rnd() < 0.08) {
          // Occasional abandoned blank paper sheet on a floor or desk
          block('paper', [midX + U(-0.2, 0.2), U(0.3, 0.6), 0.774], [0.28, 0.22, 0.008], { R: turn(0, 0, U(-0.4, 0.4)), tint: [0.85, 0.82, 0.74] });
        }
      }
    }

    // Lane-end Thousand-Character-Classic Row Number Plaque (天/地/玄/黄/宇/宙/洪/荒字号) facing the central lane!
    const endX = dir > 0 ? -0.14 : len + 0.14;
    const nx = dir > 0 ? -1 : 1;
    block('timber', [endX, D * 0.5, 2.02], [0.08, 0.54, 0.62], { tint: CEDAR_DARK, keep: true });
    const pMat = `rowSign${plaqueIndex % 8}`;
    if (nx < 0) {
      quad(pMat,
        [endX - 0.048, D * 0.5 + 0.22, 1.76], [endX - 0.048, D * 0.5 - 0.22, 1.76],
        [endX - 0.048, D * 0.5 - 0.22, 2.28], [endX - 0.048, D * 0.5 + 0.22, 2.28],
        [-1, 0, 0], { tint: 1 });
    } else {
      quad(pMat,
        [endX + 0.048, D * 0.5 - 0.22, 1.76], [endX + 0.048, D * 0.5 + 0.22, 1.76],
        [endX + 0.048, D * 0.5 + 0.22, 2.28], [endX + 0.048, D * 0.5 - 0.22, 2.28],
        [1, 0, 0], { tint: 1 });
    }
  });
}

/**
 * Tall wooden pigeonhole rack (卷柜, 2.2 m high, canon #40 exam_store) stuffed with rolled exam scrolls.
 */
export function pigeonholeWall(x, y, z, { w = 7.4, h = 2.24, angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    const cols = 12, rows = 6, cw = w / cols, ch = h / rows;
    block('board', [0, 0.18, h * 0.5], [w + 0.08, 0.04, h], { tint: CEDAR_DARK, keep: true });
    for (let i = 0; i <= cols; i++) {
      const px = -w / 2 + i * cw;
      block('timber', [px, 0, h * 0.5], [0.045, 0.36, h], { tint: CEDAR, keep: true });
    }
    for (let j = 0; j <= rows; j++) {
      const pz = j * ch;
      block('timber', [0, 0, pz], [w + 0.06, 0.38, 0.042], { grain: 0, tint: CEDAR, keep: true });
    }
    // Hundreds of rolled pale exam scrolls tucked into pigeonholes!
    if (fine) {
      chance(401, 29);
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        if (rnd() < 0.12) continue; // a few empty cubbies
        const bx = -w / 2 + (i + 0.5) * cw, bz = j * ch + 0.06;
        const count = 2 + Math.floor(rnd() * 3);
        for (let k = 0; k < count; k++) {
          const ox = (k - (count - 1) * 0.5) * 0.11 + U(-0.02, 0.02);
          const oz = Math.floor(k / 3) * 0.07;
          tube('paper', [bx + ox, 0.16, bz + oz], [bx + ox, -0.14 - U(0, 0.08), bz + oz], 0.028, {
            sides: 7, tint: PAPER_IVORY.map(v => v * U(0.86, 1.02))
          });
        }
      }
    }
  });
}

/** Clerks' long examination desk with inkstones, stacks of folded exam papers, pulled-back chair & paper-ash brazier (#40). */
export function clerksFurnishings(x, y, z = 0) {
  within([x, y, z], {}, () => {
    // Long wooden clerks' table (4.4 x 0.95 m)
    const tw = 4.4, td = 0.96, th = 0.80;
    contactAO(0, 0, 0.01, 2.5, 0.85, 0.40);
    plank(0, 0, th, tw, td, 0.06, CEDAR, { grain: 0, keep: true });
    for (const sx of [-tw / 2 + 0.14, 0, tw / 2 - 0.14]) for (const sy of [-td / 2 + 0.12, td / 2 - 0.12]) {
      beam([sx, sy, 0], [sx, sy, th - 0.03], 0.075, 0.075, { mat: 'timber', up: UP, tint: CEDAR_DARK, keep: true });
    }
    beam([-tw / 2 + 0.14, 0, 0.24], [tw / 2 - 0.14, 0, 0.24], 0.05, 0.07, { mat: 'timber', tint: CEDAR_DARK, keep: true });

    // Layered thin reams of folded exam booklets with subtle slip-jitter & ink ties (#40!)
    chance(404, 19);
    for (const [px, py, layers, ang] of [
      [-1.65, 0.10, 4, 0.08], [-1.18, -0.12, 5, -0.12], [-0.72, 0.08, 3, 0.04],
      [0.44, 0.14, 4, -0.06], [0.96, -0.10, 3, 0.15], [1.46, 0.06, 5, -0.08], [1.82, -0.16, 2, 0.22]
    ]) {
      let curZ = th + 0.03;
      for (let l = 0; l < layers; l++) {
        const lh = 0.026 + (l % 2) * 0.008;
        const jx = U(-0.014, 0.014), jy = U(-0.014, 0.014), ja = ang + U(-0.09, 0.09);
        block('paper', [px + jx, py + jy, curZ + lh * 0.5], [0.32, 0.23, lh], {
          R: turn(0, 0, ja), r: 0.003, tint: PAPER_IVORY.map(v => v * U(0.86, 1.02)), keep: true
        });
        curZ += lh + 0.003;
      }
      // Loose unfolded exam sheet resting atop the stack
      block('paper', [px + 0.02, py - 0.02, curZ + 0.004], [0.34, 0.24, 0.006], {
        R: turn(0, 0, ang + 0.18), tint: PAPER_IVORY, keep: true
      });
    }
    for (const [ix, iy] of [[-0.22, -0.08], [0.12, 0.14], [1.22, 0.18]]) {
      block('dark', [ix, iy, th + 0.048], [0.13, 0.20, 0.032], { r: 0.006, keep: true });
    }
    examLamp(-0.04, -0.18, th + 0.03, { lit: true });

    // One wooden scholar's chair pulled back awkwardly at an angle (#40!)
    within([-0.35, -0.98, 0], { angle: 0.42 }, () => {
      contactAO(0, 0, 0.01, 0.42, 0.42, 0.36);
      plank(0, 0, 0.48, 0.48, 0.46, 0.04, CEDAR, { grain: 0, keep: true });
      for (const sx of [-0.20, 0.20]) for (const sy of [-0.19, 0.19]) {
        beam([sx, sy, 0], [sx, sy, sy < 0 ? 1.04 : 0.48], 0.042, 0.042, { mat: 'timber', up: UP, tint: CEDAR_DARK, keep: true });
      }
      beam([-0.22, -0.19, 1.02], [0.22, -0.19, 1.02], 0.04, 0.06, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      plank(0, -0.19, 0.74, 0.16, 0.024, 0.46, CEDAR, { keep: true });
    });

    // Iron brazier full of burned exam paper ash & glowing dying embers beside the clerks' desk (#40!)
    within([2.75, -0.35, 0], {}, () => {
      contactAO(0, 0, 0.01, 0.46, 0.46, 0.40);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.0944;
        tube('iron', [Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0], [Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0.34], 0.024, { sides: 7, keep: true });
      }
      tube('iron', [0, 0, 0.26], [0, 0, 0.56], 0.20, { sides: 14, rows: 4, bulge: t => 0.18 + 0.15 * Math.pow(t, 0.65), keep: true });
      tube('ash', [0, 0, 0.48], [0, 0, 0.56], 0.26, { r1: 0.18, sides: 10, tint: [0.64, 0.62, 0.58], keep: true });
      tube('ember', [0, 0, 0.53], [0, 0, 0.58], 0.15, { r1: 0.08, sides: 10, tint: [1.1, 0.28, 0.05], keep: true });
      // Half-burned curled paper scraps resting in the ash
      block('paper', [0.08, -0.05, 0.57], [0.16, 0.11, 0.008], { R: turn(0.2, -0.15, 0.5), tint: [0.76, 0.72, 0.64] });
    });
  });
}
