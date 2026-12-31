// Quarter: City Gate & Gate Tower (城门楼 — 1910 Jiangnan Walled City Gate, canon #10 city_gate).
// Reusable architectural & storytelling primitives built on ../canal-street/kit.js & ../temple-quarter/temple-kit.js:
// - Exact walkable elevation helpers: rampAt(x, y) (0 -> 7.0 m city wall staircase) & moatBridgeAt(y) (0 -> 1.45 m stone arch)
// - Barrel-vaulted granite & grey-brick city gate tunnel (4.0 m wide x 4.6 m high x 6.0 m deep)
// - Massive iron-plated studded city gate leaves with forged boss rivets, rings & heavy timber drop-bar
// - Rampart iron signal brazier (烽火盆), watchman's sentry box (哨亭), guardhouse halberd rack, civic notice pavilion (告示亭)
// - Watchman's bronze signal bell & hide war-drum for the upper Gate Tower gallery
// - Watertight ancient courtyard scholar-tree (古槐) via parallel-transport splineTube() + canopy-depth AO sprays
import { rooms, floor, bar, goal, spot } from '../town-1910/notes.js';
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, bambooClump
} from '../temple-quarter/temple-kit.js';

export {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, bambooClump
};

export const WALL_H = 7.0;
export const WALL_T = 6.0; // y in [-3.0, +3.0]
export const ARCH_W = 4.0; // x in [-2.0, +2.0]
export const ARCH_H = 4.6; // side piers 2.6 m + R=2.0 m semicircle -> apex 4.6 m
export const WATER = -1.05;
export const MOAT_Y0 = 8.0;
export const MOAT_Y1 = 22.0;

// Restrained civic/fortress palette (ZERO red lacquer or gold — signature accent: aged iron-slate & verdigris bronze)
export const GATE_WOOD = [0.46, 0.37, 0.30];
export const GATE_WOOD_DARK = [0.30, 0.25, 0.21];
export const SLATE_ACCENT = [0.34, 0.41, 0.44];
export const IRON_DARK = [0.22, 0.23, 0.25];
export const BRICK_WALL = [0.84, 0.83, 0.79];

// Walkable west inner rampart stone staircase: x from -24.0 (z=0) up to -8.0 (z=7.0), along y in [-5.8, -3.0]
export const RAMP = { x0: -24.0, x1: -8.0, y0: -5.8, y1: -3.0, topX: -6.2 };
export function rampAt(x, y) {
  if (y < RAMP.y0 - 0.1 || y > RAMP.y1 + 0.15) return 0;
  if (x <= RAMP.x0) return 0;
  if (x >= RAMP.x1) return WALL_H;
  return WALL_H * (x - RAMP.x0) / (RAMP.x1 - RAMP.x0);
}

// Walkable outer stone moat bridge: y from 6.4 to 23.6 (centered over moat y = 15.0), crown z = 1.45 m
export const BRIDGE = { cy: 15.0, half: 8.6, flat: 2.2, top: 1.45, side: 2.35 };
export function moatBridgeAt(y) {
  const d = Math.abs(y - BRIDGE.cy);
  if (d >= BRIDGE.half) return 0;
  if (d <= BRIDGE.flat) return BRIDGE.top;
  const t = (BRIDGE.half - d) / (BRIDGE.half - BRIDGE.flat);
  return BRIDGE.top * (t * t * (3 - 2 * t));
}

/**
 * Massive iron-armored city gate door leaf (城门扇), hinged at local x = 0, extending to +w (1.96 m), height 4.45 m.
 * Features heavy oiled timber planks, horizontal forged iron straps, 6 rows of domed iron boss studs, and a heavy ring pull.
 */
export function ironGateDoor(w = 1.96, h = 4.45) {
  // Heavy thick timber door body
  boards(0, w, 0, 0.04, h, GATE_WOOD_DARK, { w: 0.24, thick: 0.15, loose: 0.004 });
  // Vertical iron stile framing straps along outer & hinge edges
  for (const sx of [0.06, w - 0.06]) {
    block('iron', [sx, -0.04, h * 0.5], [0.12, 0.18, h - 0.04], { r: 0.008, tint: IRON_DARK, keep: true });
  }
  // Five massive riveted horizontal iron armor straps across both faces
  for (const rz of [0.35, 1.25, 2.20, 3.15, 4.02]) {
    block('iron', [w * 0.5, 0, rz], [w - 0.02, 0.19, 0.16], { grain: 0, r: 0.008, tint: IRON_DARK, keep: true });
  }
  // Six rows of forged domed iron gate studs (铁门钉) on both outer and inner faces
  if (fine) {
    const studRows = [0.75, 1.55, 2.05, 2.65, 3.55, 4.22];
    for (const sz of studRows) {
      for (let i = 0; i < 6; i++) {
        const sx = 0.24 + i * (w - 0.48) / 5;
        for (const side of [-0.085, 0.085]) {
          tube('iron', [sx, side, sz], [sx, side + Math.sign(side) * 0.042, sz], 0.040, {
            r1: 0.016, sides: 8, tint: [0.32, 0.34, 0.36], keep: true
          });
        }
      }
    }
  }
  // Forged iron ring knockers on both faces (near center meeting edge)
  const rx = w - 0.34, rz = 1.65;
  for (const side of [-0.09, 0.09]) {
    tube('bronze', [rx, side, rz], [rx, side + Math.sign(side) * 0.045, rz], 0.11, {
      r1: 0.085, sides: 12, tint: BRONZE_DARK, keep: true
    });
    // Hanging iron/bronze ring loop
    const segs = 10, ringR = 0.105;
    for (let i = 0; i < segs; i++) {
      const a0 = i / segs * 6.283, a1 = (i + 1) / segs * 6.283;
      const py = side + Math.sign(side) * 0.055;
      tube('iron',
        [rx + Math.cos(a0) * ringR, py, rz - 0.11 + Math.sin(a0) * ringR],
        [rx + Math.cos(a1) * ringR, py, rz - 0.11 + Math.sin(a1) * ringR],
        0.016, { sides: 6, cap: false, tint: [0.36, 0.38, 0.40], keep: true });
    }
  }
  // Heavy iron top/bottom pivot gudgeons
  tube('iron', [0.05, 0, -0.05], [0.05, 0, 0.22], 0.065, { sides: 8, tint: IRON_DARK, keep: true });
  tube('iron', [0.05, 0, h - 0.18], [0.05, 0, h + 0.08], 0.065, { sides: 8, tint: IRON_DARK, keep: true });
}

/** Cast-iron rampart watch fire-brazier (城头铁火盆) with glowing charcoal embers at dusk/night. */
export function signalBrazier(x, y, z = WALL_H) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 0.58, 0.58, 0.45);
    // Dressed granite fire-stand plinth
    block('stone', [0, 0, 0.14], [0.84, 0.84, 0.28], { r: 0.02, rough: 0.006, tint: STONE_DARK, keep: true });
    // Three riveted cast-iron tripod legs
    for (let i = 0; i < 3; i++) {
      const a = i * 2.0944 + 0.4;
      tube('iron', [Math.cos(a) * 0.30, Math.sin(a) * 0.30, 0.26], [Math.cos(a) * 0.20, Math.sin(a) * 0.20, 0.78], 0.036, {
        r1: 0.028, sides: 8, tint: IRON_DARK, keep: true
      });
    }
    // Wide flared cast-iron coal basket bowl
    tube('iron', [0, 0, 0.68], [0, 0, 1.04], 0.24, {
      sides: 16, rows: 5, tint: IRON_DARK, keep: true,
      bulge: t => 0.22 + 0.20 * Math.pow(t, 0.65)
    });
    // Flared iron rim collar
    tube('iron', [0, 0, 1.00], [0, 0, 1.06], 0.43, { r1: 0.44, sides: 16, tint: [0.28, 0.29, 0.31], keep: true });
    // Mound of pale grey ash + deep glowing charcoal bed topped with dark charred coal chunks
    tube('ash', [0, 0, 0.94], [0, 0, 1.03], 0.35, { r1: 0.28, sides: 12, tint: [0.46, 0.44, 0.42], keep: true });
    tube('ember', [0, 0, 1.00], [0, 0, 1.07], 0.24, { r1: 0.14, sides: 12, tint: [0.95, 0.26, 0.05], keep: true });
    if (fine) {
      for (let i = 0; i < 8; i++) {
        const a = i * 0.82, r = U(0.08, 0.26);
        const lit = i % 3 === 0;
        block(lit ? 'ember' : 'dark', [Math.cos(a) * r, Math.sin(a) * r, 1.04 + U(0, 0.045)], [0.09, 0.07, 0.055], {
          R: turn(U(-0.3, 0.3), U(-0.3, 0.3), a), r: 0.012, tint: lit ? [1.05, 0.30, 0.06] : [0.22, 0.20, 0.19]
        });
      }
    }
  });
}

/** Small timber watchman's sentry box (守城哨亭, 1.3 x 1.3 x 2.4 m) perched on the city wall rampart. */
export function sentryBox(x, y, z = WALL_H, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 0.95, 0.95, 0.42);
    const hw = 0.66, H = 2.15;
    block('stone', [0, 0, 0.07], [hw * 2 + 0.14, hw * 2 + 0.14, 0.14], { grain: 0, r: 0.016, tint: STONE_DARK, keep: true });
    for (const sx of [-hw, hw]) for (const sy of [-hw, hw]) {
      beam([sx, sy, 0.12], [sx, sy, H], 0.09, 0.09, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK, keep: true });
    }
    // Back & side plank shelter walls (front -y open for watchman)
    boards(-hw, hw, hw - 0.02, 0.14, H - 0.05, GATE_WOOD, { w: 0.22, thick: 0.04 });
    for (const s of [-1, 1]) {
      within([s * (hw - 0.02), -hw, 0], { quarter: s > 0 ? 1 : -1 }, () => {
        boards(0, hw * 2, 0, 0.14, H - 0.05, GATE_WOOD, { w: 0.22, thick: 0.04 });
      });
    }
    // Small inner resting bench
    plank(0, 0.28, 0.52, hw * 1.8, 0.36, 0.045, GATE_WOOD, { grain: 0, keep: true });
    // Steep tiled pyramid cap roof
    const L = Math.hypot(hw + 0.38, 0.72);
    for (let q = 0; q < 4; q++) {
      within([0, 0], { quarter: q }, () => {
        tiled((u, s) => {
          const t = clamp(s / L, 0, 1);
          const e = (hw + 0.38) * (1 - t);
          return [clamp(u, -e, e), -(hw + 0.38) * (1 - t), H - 0.04 + 0.72 * t];
        }, -(hw + 0.38), hw + 0.38, L, { tint: 0.66, slip: 0.02, rafters: 0, keep: (u, s) => Math.abs(u) <= (hw + 0.38) * (1 - s / L) + 0.02 });
      });
    }
    tube('stone', [0, 0, H + 0.66], [0, 0, H + 0.92], 0.09, { r1: 0.03, sides: 8, tint: STONE_DARK, keep: true });
    rooms('sentry box', [-hw, -hw - 0.6, hw, hw], () => { floor(-hw + 0.24, -hw - 0.55, hw - 0.24, 0.02, 0.14); bar(-hw - 0.03, -hw, -hw + 0.03, hw, 0, 2); bar(hw - 0.03, -hw, hw + 0.03, hw, 0, 2); goal('inside', 0, -0.2, 0.14); spot(0, -0.15, 0.14, Math.PI, 'porter', 'watch'); }, { solid: false, low: 90, high: 91 });
    lantern(0, -hw - 0.18, H - 0.24, 0.16, [1.0, 0.78, 0.44], 0.32);
  });
}

/** Wooden guardhouse weapon rack (兵器架) holding 5 iron-tipped 1910 watchman's halberds & night-watch poles. */
export function weaponRack(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 0.9, 0.35, 0.36);
    const w = 1.45;
    for (const sx of [-w / 2, w / 2]) {
      block('timber', [sx, 0, 0.06], [0.10, 0.44, 0.10], { tint: GATE_WOOD_DARK, keep: true });
      beam([sx, 0, 0.08], [sx, 0, 1.38], 0.07, 0.07, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK, keep: true });
    }
    beam([-w / 2 - 0.08, 0, 0.32], [w / 2 + 0.08, 0, 0.32], 0.06, 0.08, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    beam([-w / 2 - 0.12, 0, 1.24], [w / 2 + 0.12, 0, 1.24], 0.06, 0.09, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    for (let i = 0; i < 5; i++) {
      const px = mix(-w / 2 + 0.22, w / 2 - 0.22, i / 4);
      const tilt = (i % 2 ? 0.03 : -0.02);
      tube('timber', [px, -0.05, 0.06], [px + tilt, 0.04, 2.38], 0.020, { r1: 0.016, sides: 7, tint: [0.68, 0.54, 0.38], keep: true });
      // Forged iron spear/halberd blade tip
      block('iron', [px + tilt, 0.04, 2.52], [0.055, 0.018, 0.28], { r: 0.006, tint: [0.44, 0.46, 0.48], keep: true });
      if (i === 1 || i === 3) {
        block('iron', [px + tilt + 0.07, 0.04, 2.44], [0.12, 0.016, 0.08], { R: turn(0, 0.35, 0), r: 0.005, tint: [0.42, 0.44, 0.46], keep: true });
      }
    }
  });
}

/** Civic Notice Board Pavilion (官府告示亭) in the inner gate plaza posting curfew & gate-closing proclamations. */
export function noticePavilion(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 1.6, 0.8, 0.44);
    const W = 2.4, H = 2.55;
    block('stone', [0, 0, 0.14], [W + 0.5, 0.92, 0.28], { grain: 0, r: 0.022, rough: 0.006, tint: STONE_DARK, keep: true });
    for (const sx of [-W / 2, W / 2]) {
      block('stone', [sx, 0, 0.40], [0.30, 0.48, 0.32], { r: 0.02, tint: STONE, keep: true });
      beam([sx, 0, 0.48], [sx, 0, H], 0.13, 0.13, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK, keep: true });
      for (const sy of [-0.42, 0.42]) {
        beam([sx, 0, H - 0.38], [sx, sy, H + 0.04], 0.07, 0.09, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
      }
    }
    // Framed wooden announcement board backing + weathered paper notice quad
    block('timber', [0, 0, 1.56], [W - 0.14, 0.10, 1.28], { grain: 0, r: 0.012, tint: GATE_WOOD_DARK, keep: true });
    quad('noticeBoard',
      [-W / 2 + 0.14, -0.058, 0.98], [W / 2 - 0.14, -0.058, 0.98],
      [W / 2 - 0.14, -0.058, 2.14], [-W / 2 + 0.14, -0.058, 2.14],
      [0, -1, 0], { tint: 1 });
    // Protecting overhanging black-tiled gable canopy
    const L = Math.hypot(0.88, 0.62);
    for (const d of [-1, 1]) {
      tiled((u, s) => [u, d * 0.88 * (1 - s / L), H + 0.62 * (s / L)], -W / 2 - 0.55, W / 2 + 0.55, L, { tint: 0.68, slip: 0.02, rafters: 0.4 });
    }
    ridge(-W / 2 - 0.55, W / 2 + 0.55, 0, () => H + 0.66, { kind: 'plain', tint: 0.48 });
  });
}

/** Watchman's large hide signal drum (更鼓) & hanging cast-bronze alarm bell (警钟) inside the Gate Tower gallery. */
export function watchDrumAndBell(zFloor) {
  // Large weathered hide watch-drum on dark timber stand (west bay of upper gallery)
  within([-2.2, 0, zFloor], {}, () => {
    for (const sx of [-0.52, 0.52]) {
      beam([sx, -0.34, 0], [sx, -0.14, 1.05], 0.08, 0.08, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
      beam([sx, 0.34, 0], [sx, 0.14, 1.05], 0.08, 0.08, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    }
    beam([-0.54, 0, 0.52], [0.54, 0, 0.52], 0.08, 0.09, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    tube('timber', [0, -0.38, 1.12], [0, 0.38, 1.12], 0.48, {
      sides: 18, rows: 6, tint: [0.42, 0.24, 0.18], keep: true,
      bulge: t => 0.46 + 0.09 * Math.sin(Math.PI * t)
    });
    for (const sy of [-0.39, 0.39]) {
      tube('straw', [0, sy, 1.12], [0, sy + Math.sign(sy) * 0.03, 1.12], 0.45, { sides: 18, tint: [1.18, 1.08, 0.88], keep: true });
    }
  });
  // Cast-bronze watch alarm bell suspended in the east bay of upper gallery
  within([2.2, 0, zFloor], {}, () => {
    for (const sx of [-0.52, 0.52]) {
      beam([sx, 0, 0], [sx, 0, 1.92], 0.09, 0.09, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK, keep: true });
    }
    beam([-0.68, 0, 1.88], [0.68, 0, 1.88], 0.10, 0.12, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    tube('bronze', [0, 0, 1.84], [0, 0, 1.54], 0.05, { sides: 8, tint: BRONZE_DARK, keep: true });
    tube('bronze', [0, 0, 1.56], [0, 0, 0.72], 0.26, {
      sides: 18, rows: 8, tint: BRONZE_DARK, keep: true,
      bulge: t => 0.20 + 0.22 * Math.pow(t, 0.78) + 0.03 * Math.sin(t * Math.PI * 3)
    });
  });
}

/** Curved alpha-cutout broadleaf foliage spray card for the ancient scholar-tree (古槐). */
function leafSpray(origin, outDir, w, l, tint, { arch = 0.20, crossCards = 2 } = {}) {
  const m = mesh('foliage');
  const fwd = unit(outDir);
  const side0 = unit(cross(fwd, Math.abs(fwd[2]) < 0.92 ? [0, 0, 1] : [1, 0, 0]));
  const up0 = cross(side0, fwd);
  const c = tint.length ? tint : [tint, tint, tint];
  for (let p = 0; p < crossCards; p++) {
    const roll = p === 0 ? U(-0.35, 0.35) : 1.05 + U(-0.28, 0.28);
    const cs = Math.cos(roll), sn = Math.sin(roll);
    const sV = add(side0.map(v => v * cs), up0.map(v => v * sn));
    const uV = add(up0.map(v => v * cs), side0.map(v => -v * sn));
    const nrm = unit(add(uV, [0, 0, 0.65]));
    const first = m.k;
    const ny = fine ? 2 : 1, nx = fine ? 2 : 1;
    for (let i = 0; i <= ny; i++) {
      const v = i / ny;
      const droop = -arch * v * v * l + 0.06 * Math.sin(v * Math.PI) * l;
      const shade = 0.72 + 0.38 * v;
      for (let j = 0; j <= nx; j++) {
        const u = j / nx;
        const xu = (u - 0.5) * w * (0.78 + 0.42 * Math.sin(v * Math.PI * 0.85));
        const cup = -Math.abs(u - 0.5) * 0.14 * w;
        const pos = add(add(add(origin, fwd, v * l), sV, xu), uV, droop + cup);
        m.point(pos, nrm, u, 1 - v, c.map(q => q * shade));
      }
    }
    m.grid(first, ny + 1, nx + 1, false);
  }
}

/**
 * Ancient Jiangnan Scholar-Tree (古槐) with octagonal stone planter curb, watertight gnarled splineTube() trunk,
 * spreading crown boughs, and radial canopy-depth AO broadleaf sprays.
 */
export function scholarTree(x, y, z = 0, { high = 8.4, seed = 1, planter = true } = {}) {
  chance(seed, 47, high);
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 2.2, 2.2, 0.48);
    const barkTint = [0.76, 0.73, 0.68];
    if (planter) {
      // Octagonal cut-granite tree planter curb filled with dark earth
      const r = 1.45;
      for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) / 8 * 6.283;
        block('stone', [Math.cos(a) * r, Math.sin(a) * r, 0.22], [0.24, 1.18, 0.44], {
          R: turn(0, 0, a), r: 0.022, rough: 0.006, tint: STONE_DARK, keep: true
        });
        block('stone', [Math.cos(a) * r, Math.sin(a) * r, 0.46], [0.32, 1.24, 0.09], {
          R: turn(0, 0, a), r: 0.02, rough: 0.005, tint: STONE, keep: true
        });
      }
      skin('mud', (a, b) => {
        const ang = b * 6.2831853;
        return [Math.cos(ang) * (r - 0.08) * a, Math.sin(ang) * (r - 0.08) * a, 0.30 + 0.16 * (1 - a * a)];
      }, 4, 12, { uv: (a, b, p) => [p[0], p[1]], tint: [0.46, 0.42, 0.34] });
    }
    const zBase = planter ? 0.32 : 0.0;
    const leanX = U(-0.7, 0.7), leanY = U(-0.7, 0.7);
    const trunkPts = [
      [0, 0, zBase - 0.15],
      [leanX * 0.25, leanY * 0.25, zBase + high * 0.18],
      [leanX * 0.60, leanY * 0.60, zBase + high * 0.38],
      [leanX * 0.90, leanY * 0.85, zBase + high * 0.56],
      [leanX * 0.85, leanY * 0.75, zBase + high * 0.74]
    ];
    splineTube('bark', trunkPts, (t, a) => {
      const base = mix(0.38, 0.11, Math.pow(t, 0.78));
      const flare = 0.22 * Math.exp(-t * 9.0) * (0.5 + 0.5 * Math.cos(5 * a + 0.4));
      return base + flare + 0.08 * base * Math.sin(6 * a + t * 4);
    }, { rows: 18, sides: 12, scale: 0.9, tint: barkTint, twist: 0.4 });

    const evalS = (pts, u) => {
      const n = pts.length - 1, s = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(s)), t = s - i, t2 = t * t, t3 = t2 * t;
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[Math.min(n, i + 1)], p3 = pts[Math.min(n, i + 2)];
      return [0, 1, 2].map(k => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
    };

    const tips = [];
    for (let i = 0; i < 8; i++) {
      const frac = mix(0.46, 0.96, i / 7);
      const st = evalS(trunkPts, frac);
      const a = i * 2.39996 + U(-0.25, 0.25);
      const reach = high * mix(0.48, 0.26, (frac - 0.46) / 0.50) * U(0.88, 1.12);
      const rise = reach * U(0.32, 0.55);
      const dx = Math.cos(a), dy = Math.sin(a);
      const bPts = [
        st,
        [st[0] + dx * reach * 0.45, st[1] + dy * reach * 0.45, st[2] + rise * 0.45],
        [st[0] + dx * reach, st[1] + dy * reach, st[2] + rise]
      ];
      splineTube('bark', bPts, t => mix(0.11, 0.022, t), { rows: 9, sides: 8, scale: 0.65, tint: barkTint });
      tips.push({ p: bPts[2], dir: unit([dx, dy, 0.35]), size: 1.05, outer: 0.95 });
      tips.push({ p: bPts[1], dir: unit([dx, dy, 0.55]), size: 0.90, outer: 0.55 });
    }
    const center = evalS(trunkPts, 0.72);
    const spraysPerTip = fine ? 9 : 6;
    const farScale = fine ? 1.0 : 1.25;
    for (const tip of tips) {
      for (let k = 0; k < spraysPerTip; k++) {
        const ang = U(0, 6.283), rad = U(0.08, 0.68) * tip.size;
        const orig = add(tip.p, [Math.cos(ang) * rad, Math.sin(ang) * rad, U(-0.18, 0.32) * tip.size]);
        const out = unit([tip.dir[0] * 0.4 + Math.cos(ang) * 0.85, tip.dir[1] * 0.4 + Math.sin(ang) * 0.85, U(0.02, 0.45)]);
        const sunH = clamp((orig[2] - zBase - high * 0.35) / (high * 0.60), 0, 1);
        const distOut = clamp(Math.hypot(orig[0] - center[0], orig[1] - center[1]) / (high * 0.46), 0, 1);
        const ao = clamp(0.36 + 0.40 * sunH + 0.30 * distOut * tip.outer, 0.32, 1.08);
        const j = U(0.84, 1.14), warm = smooth(0.5, 1.0, sunH * 0.6 + distOut * 0.4);
        const col = [ao * j * mix(0.64, 0.96, warm), ao * j * mix(0.80, 1.04, warm), ao * j * mix(0.54, 0.60, warm)];
        leafSpray(orig, out, U(0.62, 0.98) * tip.size * farScale, U(0.68, 1.04) * tip.size * farScale, col, { arch: U(0.12, 0.24), crossCards: 2 });
      }
    }
  });
}
