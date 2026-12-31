// Quarter 3: Market Square & Tea House (集市 / 茶楼, 56 x 39 m — canon #26–#30).
// Reusable market, stall & teahouse primitives built on ../canal-street/kit.js & ../temple-quarter/temple-kit.js:
// - Signature palette: worn slate flagstones, weathered grey plaster, dark oiled shop timber, faded canvas & unbleached linen cloths,
//   warm copper tea kettles, pale ceramic bowls & plain white folk masks, warm lantern amber (ZERO red lacquer or gold!)
// - marketStall() (2.4 x 1.4 m, 2.1 m cloth roof: supports 'covered', 'threeCoins' #27, 'butcher' #28, 'masks' #28!)
// - poleKitchen() (2.2 m shoulder carrying-pole with two tall wooden cabinets, clay stove & iron pot #28)
// - puppetStage() (tiny raised timber street puppet stage with closed cloth curtain #26)
// - bareMarketTree() (gnarled leafless ancient deciduous tree standing alone in the center of the market square #26)
// - barredStreetGate() (tall timber barred night-curfew street gate spanning south & east square exits #26)
// - teahouseFurnishings() (9 square tables with benches & lidded tea bowls, storyteller's 2.4x1.6x0.3 m platform with desk & clapper,
//   big clay stove with rows of copper kettles; the stair is in landmarks.js)
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, plinth, column, dougong
} from '../temple-quarter/temple-kit.js';
import { load, around, KINDS } from '../town-1910/goods.js';
import { eight, longBench, wood } from '../town-1910/furnish.js';
import { rooms, floor, bar, lamp, spot, goal, daylight, noDaylight } from '../town-1910/notes.js';

export {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, plinth, column, dougong
};

export const DARK_WOOD = [0.28, 0.23, 0.19];
export const WARM_WOOD = [0.46, 0.37, 0.28];
export const PALE_WOOD = [0.64, 0.55, 0.42];
export const CANVAS_DRAB = [0.70, 0.65, 0.55];
export const CANVAS_COOL = [0.44, 0.48, 0.52];
export const CANVAS_TAN = [0.62, 0.52, 0.38];
export const COPPER = [0.76, 0.44, 0.24];
export const BRASS_COIN = [0.78, 0.64, 0.32];
export const BOWL_IVORY = [0.84, 0.82, 0.76];

/**
 * Canon #26–#28 Market Stall (2.4 m wide x 1.4 m deep, table 0.80 m, sagging cloth roof 2.15 m):
 * Kinds:
 *  - 'covered': goods for tomorrow draped neatly under canvas dust-cloths (#27)
 *  - 'threeCoins': ICONIC #27 stall — cloth folded back revealing a neat row of ceramic bowls with ONE empty gap & THREE OLD BRASS COINS!
 *  - 'butcher': #28 heavy round wooden chopping block, overhead iron meat hooks & cleavers, empty!
 *  - 'masks': #28 rows of plain white blank folk masks & wooden spinning tops for children!
 */
export function marketStall(x, y, { angle = 0, kind = 'covered', roofCol = CANVAS_DRAB, seed = 1, goods = null } = {}) {
  chance(seed, 53);
  const W = 2.4, D = 1.4, H = 2.15, th = 0.80;
  within([x, y, 0], { angle }, () => {
    contactAO(0, 0, 0.01, W * 0.54, D * 0.54, 0.38);
    // Four timber corner posts + sagging pitched canvas roof canopy (2.15 m)
    for (const sx of [-W * 0.48, W * 0.48]) {
      for (const sy of [-D * 0.46, D * 0.46]) {
        const ph = sy > 0 ? H + 0.18 : H - 0.06;
        beam([sx, sy, 0], [sx, sy, ph], 0.065, 0.065, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
      }
      beam([sx, -D * 0.50, H - 0.06], [sx, D * 0.50, H + 0.18], 0.05, 0.06, { mat: 'timber', tint: WARM_WOOD, keep: true });
    }
    beam([-W * 0.52, -D * 0.48, H - 0.06], [W * 0.52, -D * 0.48, H - 0.06], 0.05, 0.06, { mat: 'timber', tint: DARK_WOOD, keep: true });
    beam([-W * 0.52, D * 0.48, H + 0.18], [W * 0.52, D * 0.48, H + 0.18], 0.05, 0.06, { mat: 'timber', tint: DARK_WOOD, keep: true });
    // Sagging weathered cloth roof canopy
    skin('cloth', (a, b) => {
      const lx = mix(-W * 0.54, W * 0.54, a);
      const ly = mix(-D * 0.56, D * 0.56, b);
      const sag = -0.10 * Math.sin(a * Math.PI) * Math.sin(b * Math.PI);
      const lz = mix(H - 0.08, H + 0.20, b) + sag;
      return [lx, ly, lz];
    }, 8, 6, { uv: (a, b) => [a * 3, b * 2], tint: roofCol, both: true });

    // Wooden trestle table (0.80 m high) unless butcher's block replaces half
    plank(0, 0, th, W - 0.08, D - 0.12, 0.05, WARM_WOOD, { grain: 0, keep: true });
    beam([-W * 0.44, 0, 0.26], [W * 0.44, 0, 0.26], 0.05, 0.06, { mat: 'timber', tint: DARK_WOOD, keep: true });

    spot(0.1, D * 0.5 + 0.32, 0, Math.PI, 'keeper', 'sell');
    if (goods) { load(goods, W - 0.25, D - 0.3, th + 0.026); around(goods, W, D); } else if (kind === 'covered') {
      // Tomorrow's market wares stacked beneath heavy draped dust-cloths (#27!)
      for (const [bx, by, bw, bd, bh] of [[-0.55, 0.04, 0.85, 0.72, 0.26], [0.48, -0.02, 0.96, 0.76, 0.34]]) {
        block('cloth', [bx, by, th + 0.025 + bh * 0.5], [bw, bd, bh], { r: 0.08, tint: CANVAS_DRAB.map(v => v * U(0.86, 1.06)), keep: true });
      }
      // Cloth edge draping softly down the front of the trestle table (offset clear of table rim)
      cloth(-W * 0.46, -D * 0.46 - 0.04, th + 0.02, W * 0.92, 0.42, CANVAS_DRAB.map(v => v * 0.92), { folds: 2 });
    } else if (kind === 'threeCoins') {
      // ICONIC #27 market_night stall:
      // Left half still covered with folded-back cloth bundle; right & center reveal a neat row of 6 porcelain bowls,
      // WITH SLOT #3 EMPTY — AND THREE OLD BRASS COINS LYING IN THE EMPTY SPOT!
      block('cloth', [-0.78, 0.06, th + 0.16], [0.68, 0.82, 0.28], { r: 0.07, tint: CANVAS_DRAB, keep: true });
      cloth(-1.12, -D * 0.46 - 0.04, th + 0.02, 0.72, 0.36, CANVAS_DRAB.map(v => v * 0.90), { folds: 1 });
      // Neat row of ceramic bowls (skipping index 2 -> the empty gap!)
      for (let i = 0; i < 6; i++) {
        const bx = -0.22 + i * 0.25;
        if (i === 2) {
          // THREE OLD BRASS COINS with square center holes resting in the empty gap (#27!)
          for (const [cx, cy] of [[-0.04, -0.03], [0.03, -0.02], [-0.005, 0.04]]) {
            tube('brass', [bx + cx, -0.05 + cy, th + 0.025], [bx + cx, -0.05 + cy, th + 0.034], 0.028, { sides: 12, tint: BRASS_COIN, keep: true });
            block('dark', [bx + cx, -0.05 + cy, th + 0.035], [0.014, 0.014, 0.004], {});
          }
          continue;
        }
        tube('pot', [bx, -0.05, th + 0.025], [bx, -0.05, th + 0.115], 0.052, {
          r1: 0.092, sides: 12, rows: 3, tint: BOWL_IVORY, keep: true,
          bulge: t => 0.050 + 0.044 * Math.pow(t, 0.65)
        });
      }
      // Second back neat row of stacked bowls
      for (let i = 0; i < 5; i++) {
        const bx = -0.10 + i * 0.25;
        tube('pot', [bx, 0.28, th + 0.025], [bx, 0.28, th + 0.165], 0.055, { r1: 0.090, sides: 10, tint: BOWL_IVORY, keep: true });
      }
    } else if (kind === 'butcher') {
      // Canon #28 Butcher's Stall: massive round tree-trunk chopping block, hanging iron meat hooks & two steel cleavers!
      tube('timber', [-0.45, 0.0, 0.0], [-0.45, 0.0, 0.88], 0.34, { r1: 0.33, sides: 14, tint: WARM_WOOD, keep: true });
      tube('board', [-0.45, 0.0, 0.87], [-0.45, 0.0, 0.90], 0.32, { sides: 14, tint: PALE_WOOD, keep: true });
      // Cleaver blade embedded upright in the chopping block + second cleaver lying flat
      block('iron', [-0.36, -0.04, 0.96], [0.20, 0.014, 0.12], { R: turn(0, -0.18, 0.35), keep: true });
      tube('timber', [-0.22, -0.08, 1.00], [-0.10, -0.12, 1.03], 0.018, { sides: 6, tint: DARK_WOOD, keep: true });
      block('iron', [0.42, -0.12, th + 0.04], [0.22, 0.11, 0.012], { R: turn(0, 0, -0.4), keep: true });
      // Overhead timber crossbeam with 5 hanging iron meat hooks (empty!)
      beam([-W * 0.48, 0, 1.88], [W * 0.48, 0, 1.88], 0.07, 0.07, { mat: 'timber', tint: DARK_WOOD, keep: true });
      for (let i = 0; i < 5; i++) {
        const hx = -0.80 + i * 0.40;
        tube('iron', [hx, 0, 1.88], [hx, 0, 1.56], 0.012, { sides: 6, keep: true });
        tube('iron', [hx, 0, 1.56], [hx + 0.05, 0.03, 1.50], 0.011, { sides: 5, keep: true });
      }
    } else if (kind === 'masks') {
      // Canon #28 Stall of Plain White Masks & Wooden Spinning Tops for Children!
      // Angled wooden display board standing at the back of the table holding 8 plain blank white masks!
      block('board', [0, 0.34, th + 0.46], [2.05, 0.04, 0.84], { R: turn(0.24, 0, 0), tint: DARK_WOOD, keep: true });
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 5; col++) {
          const mx = -0.76 + col * 0.38;
          const mz = th + 0.24 + row * 0.38;
          const my = 0.24 + row * 0.09;
          quad('maskWhite',
            [mx - 0.10, my - 0.02, mz - 0.12], [mx + 0.10, my - 0.02, mz - 0.12],
            [mx + 0.10, my + 0.02, mz + 0.12], [mx - 0.10, my + 0.02, mz + 0.12],
            [0, -0.97, 0.24], { tint: 1 });
        }
      }
      // Wooden spinning tops (陀螺) scattered neatly along the front edge of the table!
      for (let i = 0; i < 8; i++) {
        const tx = -0.85 + i * 0.24, ty = -0.24 + (i % 2) * 0.12;
        tube('board', [tx, ty, th + 0.025], [tx, ty, th + 0.10], 0.012, { r1: 0.042, sides: 8, tint: PALE_WOOD, keep: true });
        tube('timber', [tx, ty, th + 0.10], [tx, ty, th + 0.14], 0.042, { r1: 0.008, sides: 8, tint: WARM_WOOD, keep: true });
      }
    }
  });
}

/**
 * Canon #28 Itinerant Noodle-Seller's Carrying-Pole Kitchen (2.2 m wide, two tall wooden cabinets + clay stove & pot)!
 */
export function poleKitchen(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 1.25, 0.45, 0.38);
    // Two tall wooden cabinets at left (-0.75) & right (+0.75) linked by a bowed 2.2 m shoulder pole
    for (const sx of [-0.75, 0.75]) {
      block('board', [sx, 0, 0.46], [0.58, 0.54, 0.92], { tint: WARM_WOOD, keep: true });
      for (const cx of [-0.27, 0.27]) for (const cy of [-0.25, 0.25]) {
        beam([sx + cx, cy, 0], [sx + cx, cy, 1.46], 0.04, 0.04, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
      }
      plank(sx, 0, 1.46, 0.62, 0.58, 0.04, DARK_WOOD, { keep: true });
    }
    // Curved shoulder carrying pole running 2.2 m across the top of both cabinets!
    beam([-1.12, 0, 1.50], [1.12, 0, 1.50], 0.075, 0.045, { mat: 'timber', tint: PALE_WOOD, keep: true });
    // Right cabinet: built-in clay stove with glowing embers & simmering iron soup pot!
    tube('lime', [0.75, 0, 0.92], [0.75, 0, 1.24], 0.22, { sides: 12, tint: [0.68, 0.64, 0.56], keep: true });
    tube('iron', [0.75, 0, 1.22], [0.75, 0, 1.36], 0.23, { r1: 0.25, sides: 12, keep: true });
    block('ember', [0.75, -0.22, 1.02], [0.14, 0.06, 0.10], { tint: [1.1, 0.34, 0.06], keep: true });
    // Left cabinet: small ceramic bowls & spice jars stacked on shelf
    for (const bx of [-0.88, -0.62]) tube('pot', [bx, 0, 0.94], [bx, 0, 1.06], 0.06, { r1: 0.08, sides: 10, tint: BOWL_IVORY, keep: true });
  });
}

/**
 * Canon #26 Tiny Raised Wooden Puppet Stage (木偶戏台) on the West Side of Market Square with Closed Cloth Curtain!
 */
export function puppetStage(x, y, { angle = 0 } = {}) {
  within([x, y, 0], { angle }, () => {
    const W = 4.4, D = 3.2, baseH = 1.15, H = 3.65;
    contactAO(0, 0, 0.01, W * 0.58, D * 0.58, 0.44);
    // Raised brick & stone stage podium (1.15 m high)
    block('stone', [0, 0, 0.12], [W + 0.3, D + 0.3, 0.24], { tint: STONE_DARK, keep: true });
    block('brick', [0, 0, baseH * 0.5 + 0.1], [W, D, baseH - 0.1], { tint: [0.76, 0.75, 0.72], keep: true });
    block('board', [0, 0, baseH + 0.04], [W + 0.16, D + 0.16, 0.08], { grain: 0, tint: WARM_WOOD, keep: true });
    // Four corner dark-timber posts & solid plank side/back enclosure
    for (const sx of [-W * 0.46, W * 0.46]) for (const sy of [-D * 0.46, D * 0.46]) {
      beam([sx, sy, baseH], [sx, sy, H], 0.14, 0.14, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
    }
    block('board', [0, D * 0.46, (baseH + H) * 0.5], [W, 0.12, H - baseH], { tint: DARK_WOOD, keep: true });
    block('board', [-W * 0.46, 0, (baseH + H) * 0.5], [0.12, D, H - baseH], { tint: DARK_WOOD, keep: true });
    // the players' door on the right side, with its steps
    for (const [a, b, c, d] of [[-D * 0.5, -0.45, baseH, H], [0.45, D * 0.5, baseH, H], [-0.45, 0.45, baseH + 2.05, H]]) block('board', [W * 0.46, (a + b) / 2, (c + d) / 2], [0.12, b - a, d - c], { tint: DARK_WOOD, keep: true });
    for (let i = 0; i < 4; i++) block('board', [W * 0.5 + 0.98 - i * 0.29, 0, 0.13 + i * 0.29], [0.34, 0.86, 0.06], { grain: 1, tint: WARM_WOOD, keep: true }); for (const y of [-0.42, 0.42]) beam([W * 0.5 + 1.1, y, 0], [W * 0.5, y, baseH - 0.05], 0.05, 0.2, { mat: 'timber', tint: DARK_WOOD, keep: true });
    rooms('puppet stage', [-W * 0.5, -D * 0.5, W * 0.5 + 0.05, D * 0.5], () => {
      daylight([[W * 0.46, 0, baseH + 1.1, 1.6], [0, -D * 0.4, H - 0.3, 0.6]], 0.12); const z = baseH + 0.08; floor(-W * 0.46 + 0.3, -D * 0.44 + 0.55, W * 0.46 - 0.2, D * 0.46 - 0.55, z); floor(W * 0.46 - 0.3, -0.2, W * 0.5 + 0.05, 0.2, z); floor(W * 0.5 + 0.03, -0.25, W * 0.5 + 1.12, 0.25, z, { to: 0.05, along: 'x' }); floor(W * 0.5 + 1.0, -0.6, W * 0.5 + 1.9, 0.6, 0, { street: true }); goal('behind the curtain', 0.6, 0, z);
      beam([-W * 0.44, D * 0.46 - 0.3, z + 1.7], [W * 0.44, D * 0.46 - 0.3, z + 1.7], 0.05, 0.05, { mat: 'timber', tint: DARK_WOOD }); beam([-W * 0.44, -D * 0.44 + 0.42, z + 0.95], [W * 0.3, -D * 0.44 + 0.42, z + 0.95], 0.24, 0.05, { tint: WARM_WOOD });
      const robes = [[0.62, 0.1, 0.07], [0.12, 0.25, 0.5], [0.75, 0.55, 0.12], [0.1, 0.36, 0.2], [0.8, 0.78, 0.7], [0.3, 0.1, 0.34], [0.08, 0.08, 0.09]];
      for (let i = 0; i < 9; i++) { const x = -W * 0.4 + i * 0.44, y = D * 0.46 - 0.3, t = robes[i % 7]; tube('timber', [x, y, z + 1.68], [x, y, z + 1.45], 0.007, { sides: 5 }); tube('pot', [x, y, z + 1.27], [x, y, z + 1.46], 0.07, { sides: 14, rows: 6, bulge: a => 0.075 * Math.sqrt(Math.max(0.05, 1 - (a * 2 - 1) ** 2)), tint: i % 3 === 1 ? [0.75, 0.2, 0.12] : [0.95, 0.82, 0.68] }); tube('timber', [x, y, z + 1.43], [x, y, z + 1.52], 0.06, { r1: 0.03, sides: 12, tint: [0.12, 0.1, 0.1] }); tube('linen', [x, y, z + 1.28], [x, y, z + 0.78], 0.05, { r1: 0.15, sides: 14, tint: t }); for (const q of [-1, 1]) tube('linen', [x + q * 0.04, y, z + 1.22], [x + q * 0.17, y - 0.03, z + 0.98], 0.035, { r1: 0.06, sides: 9, tint: t }); tube('brass', [x, y, z + 0.99], [x, y, z + 1.02], 0.11, { sides: 14 }); }
      within([-1.45, 0.5, z], {}, () => { tube('timber', [0, 0, 0.02], [0, 0, 0.42], 0.24, { sides: 18, tint: [0.7, 0.12, 0.06], bulge: t => 0.24 + 0.05 * Math.sin(t * Math.PI) }); tube('linen', [0, 0, 0.42], [0, 0, 0.44], 0.23, { sides: 18, tint: [0.9, 0.84, 0.7] }); }); within([-1.6, -0.35, z], {}, () => { block('board', [0, 0, 0.25], [0.6, 0.42, 0.5], { tint: [0.5, 0.16, 0.08], keep: true }); block('brass', [0, -0.215, 0.3], [0.1, 0.01, 0.12], {}); }); bar(-1.95, -0.6, -1.15, 0.8, z, 0.6); lamp(0, -0.2, H - 0.45, 0.9, 5); spot(0.7, -0.2, z, Math.PI, 'elder'); noDaylight();
    }, { seed: 26 });
    beam([-W * 0.52, -D * 0.46, H - 0.12], [W * 0.52, -D * 0.46, H - 0.12], 0.14, 0.18, { mat: 'timber', tint: DARK_WOOD, keep: true });
    // CLOSED Pleated Cloth Puppet Curtain stretching across the front stage mouth (#26!)
    cloth(-W * 0.44, -D * 0.44, H - 0.22, W * 0.88, H - baseH - 0.28, [0.34, 0.38, 0.44], { folds: 5 });
    // Upturned miniature black-tiled hip roof + two hanging stage lanterns
    const rRun = D * 0.5 + 0.65, rRise = 1.45, rL = Math.hypot(rRun, rRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => [u, s * rRun * (1 - v / rL), H - 0.12 + rRise * (v / rL)], -W * 0.5 - 0.55, W * 0.5 + 0.55, rL, { tint: 0.65, rafters: 0 });
    }
    ridge(-W * 0.5 - 0.55, W * 0.5 + 0.55, 0, () => H + rRise - 0.08, { kind: 'fine', tint: 0.48 });
    for (const sx of [-1.7, 1.7]) lantern(sx, -D * 0.52, H - 0.55, 0.16, [1.0, 0.78, 0.42], 0.30);
  });
}

/**
 * Canon #26 Old Bare Gnarled Leafless Tree standing alone in the center of the Market Square!
 */
export function bareMarketTree(x, y, { high = 7.8, seed = 26 } = {}) {
  chance(seed, 43);
  within([x, y, 0], {}, () => {
    contactAO(0, 0, 0.01, 2.2, 2.2, 0.44);
    // Low octagonal stone tree-ring curb around earth root bed
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) / 8 * Math.PI * 2;
      block('stone', [Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0.22], [0.22, 0.92, 0.44], { R: turn(0, 0, a), r: 0.03, tint: STONE_DARK, keep: true });
    }
    tube('mud', [0, 0, 0.02], [0, 0, 0.34], 1.05, { sides: 10, tint: 0.50, keep: true });
    // Gnarled twisted main trunk rising from root flare
    const trunk = [[0, 0, 0.2], [0.18, -0.10, 1.6], [0.35, 0.15, 3.2], [0.15, 0.28, 4.6]];
    splineTube('bark', trunk, t => mix(0.38, 0.17, t), { rows: 14, sides: 12, tint: [0.76, 0.72, 0.66] });
    // Spreading gnarled BARE winter branches & forks reaching across the market sky (#26!)
    const boughs = [
      [[0.22, 0.05, 2.9], [1.4, -0.6, 4.1], [2.8, -1.2, 5.2], [3.6, -1.5, 6.2]],
      [[0.28, 0.12, 3.3], [-1.3, 0.8, 4.4], [-2.7, 1.4, 5.6], [-3.4, 1.8, 6.6]],
      [[0.20, 0.20, 3.8], [0.9, 1.5, 5.1], [1.8, 2.6, 6.4], [2.2, 3.1, 7.2]],
      [[0.16, 0.25, 4.2], [-1.2, -1.2, 5.3], [-2.4, -2.1, 6.5], [-2.9, -2.5, 7.4]],
      [[0.15, 0.28, 4.5], [0.1, -0.2, 5.9], [0.4, -0.5, 7.2], [0.2, -0.7, high]]
    ];
    for (const pts of boughs) {
      splineTube('bark', pts, t => mix(0.14, 0.028, t), { rows: 12, sides: 8, tint: [0.74, 0.70, 0.64] });
      // Curving secondary winter limbs + fine irregular tertiary twigs
      for (let k = 1; k < pts.length; k++) {
        const p = pts[k];
        const forks = k === pts.length - 1 ? 3 : 2;
        for (let f = 0; f < forks; f++) {
          const ang = U(0, Math.PI * 2);
          const r1 = U(0.45, 0.95), r2 = r1 + U(0.45, 1.05);
          const mid = [p[0] + Math.cos(ang) * r1, p[1] + Math.sin(ang) * r1, p[2] + U(0.35, 0.80)];
          const tip = [p[0] + Math.cos(ang + U(-0.5, 0.5)) * r2, p[1] + Math.sin(ang + U(-0.5, 0.5)) * r2, mid[2] + U(0.25, 0.75)];
          splineTube('bark', [p, mid, tip], t => mix(0.044, 0.011, t), { rows: 6, sides: 6, tint: [0.72, 0.68, 0.62] });
          // Fine delicate crooked twig off the midpoint
          const tw = [mid[0] + U(-0.55, 0.55), mid[1] + U(-0.55, 0.55), mid[2] + U(0.25, 0.65)];
          tube('bark', mid, tw, 0.016, { r1: 0.006, sides: 5, tint: [0.70, 0.66, 0.60] });
        }
      }
    }
  });
}

/**
 * Canon #26 Barred Wooden Street Gate (栅栏门) closing a market exit street!
 */
export function barredStreetGate(x, y, { angle = 0, w = 5.4, open = true } = {}) {
  within([x, y, 0], { angle }, () => {
    const hw = w * 0.5, H = 3.6;
    for (const sx of [-hw, hw]) {
      block('stone', [sx, 0, 0.35], [0.44, 0.44, 0.70], { tint: STONE_DARK, keep: true });
      beam([sx, 0, 0.65], [sx, 0, H], 0.22, 0.22, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
    }
    beam([-hw - 0.35, 0, H - 0.14], [hw + 0.35, 0, H - 0.14], 0.22, 0.24, { mat: 'timber', tint: DARK_WOOD, keep: true });
    const rL = Math.hypot(0.68, 0.42);
    for (const s of [-1, 1]) tiled((u, v) => [u, s * 0.68 * (1 - v / rL), H - 0.02 + 0.42 * (v / rL)], -hw - 0.45, hw + 0.45, rL, { tint: 0.64, rafters: 0 });
    ridge(-hw - 0.45, hw + 0.45, 0, () => H + 0.42, { kind: 'plain', tint: 0.48 });
    // Two barred wooden curfew gate leaves (swung slightly ajar if open=true)
    const leafW = hw - 0.14;
    for (const s of [-1, 1]) {
      const ang = open ? s * (s < 0 ? 1.15 : -1.05) : 0;
      within([s * (hw - 0.12), 0, 0.04], { angle: ang }, () => {
        const dir = -s;
        for (const rz of [0.35, 1.45, 2.55]) beam([0, 0, rz], [dir * leafW, 0, rz], 0.07, 0.09, { mat: 'timber', tint: DARK_WOOD, keep: true });
        for (let i = 1; i <= 7; i++) {
          const bx = dir * (i / 8) * leafW;
          tube('timber', [bx, 0, 0.12], [bx, 0, 2.75], 0.036, { sides: 7, tint: WARM_WOOD, keep: true });
        }
      });
    }
    lantern(0, -0.22, H - 0.55, 0.18, [1.0, 0.78, 0.42], 0.34);
  });
}

/**
 * Canon #30 Tea House Interior Furnishings (12 x 9 m, ceiling 3.2 m):
 * - NINE square wooden tea tables (3x3 grid) with wooden benches & lidded porcelain tea bowls (盖碗) on every table!
 * - Storyteller's low platform (2.4 x 1.6 x 0.30 m) at back with small desk & wooden clapper (醒木)!
 * - Big clay tea stove (老虎灶) along East wall with rows of gleaming copper kettles!
 */
export function teahouseFurnishings(x, y, z = 0) {
  within([x, y, z], {}, () => {
    // 1. Nine Square Wooden Tea Tables (3x3 grid) with Benches & Lidded Tea Bowls (#30!)
    wood('brown'); const tXs = [-3.2, -0.2, 2.8], tYs = [-2.2, 0.0, 2.2];
    for (const tx of tXs) for (const ty of tYs) {
      within([tx, ty, 0], {}, () => { eight(0, 0, { set: rnd() < 0.8 ? 'tea' : 'meal', s: 0.84 }); for (const q of [-0.74, 0.74]) longBench(q, 0, 0.9, 1); });
    }

    // 2. Storyteller's Low Platform (2.4 x 1.6 x 0.30 m) at back-center with small desk, stool & wooden clapper (#30!)
    within([-0.2, 3.65, 0], {}, () => {
      contactAO(0, 0, 0.01, 1.35, 0.95, 0.38);
      block('board', [0, 0, 0.15], [2.42, 1.62, 0.30], { grain: 0, tint: WARM_WOOD, keep: true });
      // Small storyteller's desk + cloth front + wooden clapper (醒木) + chair
      plank(0, -0.25, 0.30 + 0.78, 1.05, 0.56, 0.045, DARK_WOOD, { keep: true });
      for (const sx of [-0.46, 0.46]) for (const sy of [-0.48, -0.02]) beam([sx, sy, 0.30], [sx, sy, 1.06], 0.045, 0.045, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
      block('cloth', [0, -0.52, 0.30 + 0.40], [0.96, 0.025, 0.72], { tint: CANVAS_COOL, keep: true });
      block('timber', [0.22, -0.34, 0.30 + 0.82], [0.14, 0.05, 0.032], { tint: DARK_WOOD, keep: true }); // wooden clapper (醒木)!
      tube('pot', [-0.24, -0.24, 0.30 + 0.80], [-0.24, -0.24, 0.30 + 0.88], 0.045, { r1: 0.06, sides: 10, tint: BOWL_IVORY });
      plank(0, 0.34, 0.30 + 0.48, 0.48, 0.44, 0.04, DARK_WOOD, { keep: true });
      for (const sx of [-0.20, 0.20]) beam([sx, 0.54, 0.30], [sx, 0.54, 0.30 + 1.02], 0.04, 0.04, { mat: 'timber', up: UP, tint: DARK_WOOD });
    });

    // 3. Big Clay Tea Stove (老虎灶) along East Wall with Rows of Gleaming Copper Kettles (#30!)
    within([5.15, 0.6, 0], {}, () => {
      contactAO(0, 0, 0.01, 0.85, 2.2, 0.42);
      block('brick', [0, 0, 0.48], [1.15, 3.85, 0.96], { tint: [0.72, 0.70, 0.66], keep: true });
      block('lime', [0.10, 0, 1.02], [0.95, 3.75, 0.14], { tint: [0.78, 0.76, 0.70], keep: true });
      block('dark', [-0.58, 0, 0.28], [0.06, 0.58, 0.44], { keep: true }); // firebox
      block('ember', [-0.52, 0, 0.18], [0.16, 0.42, 0.12], { tint: [1.1, 0.34, 0.06], keep: true });
      // Six gleaming copper kettles lined in rows atop the hot clay stove!
      for (let i = 0; i < 6; i++) {
        const ky = -1.40 + i * 0.56;
        const kx = (i % 2 === 0) ? -0.15 : 0.18;
        tube('copper', [kx, ky, 1.08], [kx, ky, 1.38], 0.14, {
          sides: 12, rows: 5, tint: COPPER, keep: true,
          bulge: t => 0.12 + 0.06 * Math.sin(t * Math.PI)
        });
        tube('copper', [kx, ky, 1.38], [kx, ky, 1.43], 0.08, { r1: 0.02, sides: 10, tint: COPPER }); // kettle lid
        tube('copper', [kx - 0.14, ky, 1.24], [kx - 0.28, ky, 1.36], 0.018, { sides: 6, tint: COPPER }); // spout
      }
      // Brick chimney stack rising from back of stove to ceiling
      block('brick', [0.28, 1.55, 2.05], [0.55, 0.55, 2.25], { tint: [0.66, 0.64, 0.60], keep: true });
    });
  });
}
