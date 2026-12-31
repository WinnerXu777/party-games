// Quarter 7: Harbour Basin (河港码头, 58 x 49 m — canon #46–#50).
// Reusable waterfront, cargo-fleet & grain-warehouse primitives built on ../canal-street/kit.js & ../temple-quarter/temple-kit.js:
// - WATER = -1.20 (stone quay sits 1.20 m above dark reflective basin water per #46)
// - Signature palette: weathered dark boat timber, pale deck planks, woven bamboo matting, coarse jute sacks,
//   brown stoneware clay jars bound with straw rope, mossy wet granite quay, warm dockside lantern amber (ZERO red lacquer or gold!)
// - cargoBoat() (11 x 2.8 m, deck 0.8 m above water, 1.6 m curved bamboo cabin, folded brown sail on short mast, steering oar, open 1x1 m hatch; supports `sink` for #47!)
// - gangplank() (0.5 m wide cleated walkable plank linking quay -> boat -> boat)
// - harbourCrane() (4.5 m timber quay crane with 1.9 m treadle wheel, jib & hanging rope #50)
// - jarStack() (0.8 m brown clay jars tied with straw rope #50), netRack() (2.4 m wooden rack with draped fishing nets #50)
// - grainBin() (2.0 m x 2.4 m woven bamboo matting bin #49), sackStack(), balanceScale() (hanging beam scale #49)
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, plinth, column, dougong, bambooClump
} from '../temple-quarter/temple-kit.js';

export {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, plinth, column, dougong, bambooClump
};

import { rooms, floor, bar, goal, spot, daylight, noDaylight, hangLantern } from '../town-1910/chamber.js';
import { small } from '../town-1910/furnish.js';
export const WATER = -1.20;
export const DECK_Z = WATER + 0.80; // -0.40 m (exact canon #47/#48: deck 0.8 m above water!)

export const HULL_WOOD = [0.34, 0.27, 0.21];
export const DECK_WOOD = [0.56, 0.47, 0.36];
export const TIMBER_DARK = [0.30, 0.24, 0.19];
export const BAMBOO_MAT = [0.76, 0.66, 0.46];
export const SACK_JUTE = [0.72, 0.62, 0.46];
export const SAIL_BROWN = [0.46, 0.32, 0.22];
export const CLAY_JAR = [0.44, 0.26, 0.17];
export const STRAW_ROPE = [0.80, 0.70, 0.46];
export const GRAIN_GOLD = [0.84, 0.74, 0.48];

/** Heavy carved granite mooring bollard along the stone quay edge. */
export function mooringBollard(x, y, z = 0) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 0.42, 0.42, 0.36);
    tube('stone', [0, 0, 0], [0, 0, 0.56], 0.17, { r1: 0.14, sides: 10, tint: STONE_DARK, keep: true });
    tube('stone', [0, 0, 0.52], [0, 0, 0.66], 0.18, { r1: 0.13, sides: 10, tint: STONE, keep: true });
    // Coiled hemp mooring turns wrapped around bollard waist
    for (let k = 0; k < 3; k++) {
      tube('rope', [0, 0, 0.22 + k * 0.05], [0, 0, 0.26 + k * 0.05], 0.175, { sides: 10, tint: STRAW_ROPE });
    }
  });
}

/**
 * Walkable 0.52 m wide weathered timber gangplank with nailed anti-slip cleats (#47).
 * Connects 3D endpoints a = [x0, y0, z0] to b = [x1, y1, z1].
 */
export function gangplank(a, b, { width = 0.52, thick = 0.055, cleats = true } = {}) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  const len = Math.hypot(dx, dy);
  const ang = Math.atan2(dy, dx);
  const slope = Math.atan2(dz, len);
  const mid = [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5];
  within(mid, { angle: ang }, () => {
    // Two side-by-side weathered planks with slight gap
    for (const sy of [-width * 0.25, width * 0.25]) {
      block('board', [0, sy, -thick * 0.5], [Math.hypot(len, dz) + 0.14, width * 0.48, thick], {
        R: turn(0, -slope, 0), grain: 0, tint: DECK_WOOD, keep: true
      });
    }
    if (cleats && fine) {
      const n = Math.max(3, Math.floor(len / 0.46));
      for (let i = 1; i < n; i++) {
        const f = i / n - 0.5;
        const px = f * len, pz = f * dz + 0.014;
        block('timber', [px, 0, pz], [0.045, width - 0.04, 0.024], {
          R: turn(0, -slope, 0), tint: TIMBER_DARK
        });
      }
    }
  });
}

/**
 * Canon #48 Old Flat-Bottomed Wooden Cargo Boat (货船 / 乌篷货船):
 * - 11.0 m long (local x in -5.5..+5.5), 2.8 m wide (local y in -1.4..+1.4)
 * - Deck sits 0.80 m above water (z = WATER + 0.80 - sink)
 * - Curved woven-bamboo barrel cabin (1.6 m high above deck, 4.2 m long) in the middle
 * - Folded brown canvas sail lashed to a short foremast, long steering oar (橹) at stern,
 *   coiled hemp rope on foredeck, and a 1.0 x 1.0 m open cargo hatch forward of the cabin!
 * - `sink` (> 0) drops the boat deeper in the water & `list` tilts it subtly for canon #47!
 */
export function cargoBoat(x, y, { angle = 0, sink = 0, list = 0, seed = 1, lanternLit = false, openHatch = true } = {}) {
  chance(seed, 43, Math.round(x * 7 + y * 13));
  const L = 11.0, W = 2.8, halfL = L * 0.5, halfW = W * 0.5;
  const dz = DECK_Z - sink; // normal deck = -0.40 m (0.80 m above WATER = -1.20)
  const hullBot = WATER - 0.32 - sink;

  within([x, y, dz], { angle }, () => {
    const tilt = list ? turn(list, 0, 0) : undefined;
    const widthAt = u => {
      // u in [-1, 1]: full flat cargo beam midship, graceful tapered flat-transom bow & stern
      const a = Math.abs(u);
      return halfW * (a < 0.52 ? 1.0 : mix(1.0, 0.52, smooth(0.52, 1.0, a)));
    };
    const sheerAt = u => 0.22 * Math.pow(Math.abs(u), 2.4); // slight upturned bow & stern sheer!

    // 1. Curved flared timber hull sides (starboard +y and port -y)
    for (const s of [-1, 1]) {
      skin('timber', (a, b) => {
        const u = mix(-1, 1, a);
        const w = widthAt(u) * mix(0.84, 1.0, b);
        const z = mix(hullBot - dz, 0.24 + sheerAt(u), b);
        const ly = s * w;
        return [u * halfL, ly, z + ly * list];
      }, 14, 5, {
        flip: s > 0,
        uv: (a, b) => [a * 5.0, b * 1.4],
        tint: HULL_WOOD
      });
      // Heavy gunwale rubbing timber rail along upper sheer edge
      for (let i = 0; i < 8; i++) {
        const u0 = mix(-1, 1, i / 8), u1 = mix(-1, 1, (i + 1) / 8);
        const y0 = s * widthAt(u0), y1 = s * widthAt(u1);
        const z0 = 0.24 + sheerAt(u0) + y0 * list, z1 = 0.24 + sheerAt(u1) + y1 * list;
        beam([u0 * halfL, y0, z0], [u1 * halfL, y1, z1], 0.11, 0.10, { mat: 'timber', tint: TIMBER_DARK, keep: true });
      }
    }
    // Flat-transom bow (+x) & stern (-x) end bulkheads
    for (const end of [-1, 1]) {
      const ex = end * halfL, ew = widthAt(end);
      const ez = 0.24 + sheerAt(end);
      block('timber', [ex, 0, (hullBot - dz + ez) * 0.5], [0.14, ew * 1.88, ez - (hullBot - dz)], {
        R: tilt, tint: HULL_WOOD, keep: true
      });
    }

    // 2. Walkable wooden cargo deck planks (with optional 1.0 x 1.0 m open cargo hatch at x = +2.6 m!)
    if (openHatch) {
      // Aft & midship deck (-5.35..+2.05)
      block('board', [-1.65, 0, -0.04], [7.4, W - 0.28, 0.08], { R: tilt, grain: 0, tint: DECK_WOOD, keep: true });
      for (const s of [-1, 1]) block('board', [-0.5, s * 1.3, -0.045], [4.7, 0.2, 0.08], { R: tilt, grain: 0, tint: DECK_WOOD, keep: true });
      // Foredeck ahead of hatch (+3.15..+5.35)
      block('board', [4.25, 0, 0.02], [2.2, W * 0.78, 0.08], { R: tilt, grain: 0, tint: DECK_WOOD, keep: true });
      // Side deck strips flanking the 1.0 x 1.0 m open hatch (x in +2.05..+3.15, |y| > 0.52)
      for (const s of [-1, 1]) {
        block('board', [2.60, s * 0.90, -0.02], [1.14, 0.72, 0.08], { R: tilt, grain: 0, tint: DECK_WOOD, keep: true });
      }
      // Raised wooden hatch coaming framing the 1.0 x 1.0 m dark open hold!
      block('timber', [2.05, 0, 0.10], [0.10, 1.12, 0.22], { R: tilt, tint: TIMBER_DARK, keep: true });
      block('timber', [3.15, 0, 0.10], [0.10, 1.12, 0.22], { R: tilt, tint: TIMBER_DARK, keep: true });
      for (const s of [-1, 1]) block('timber', [2.60, s * 0.54, 0.10], [1.14, 0.10, 0.22], { R: tilt, tint: TIMBER_DARK, keep: true });
      // Dark interior hold recess + a couple of grain sacks visible down inside the open hatch
      block('dark', [2.60, 0, -0.58], [1.02, 1.02, 0.06], { R: tilt, keep: true });
      block('sack', [2.52, -0.18, -0.44], [0.64, 0.38, 0.22], { R: turn(list, 0, 0.25), r: 0.06, tint: SACK_JUTE });
      block('sack', [2.68, 0.20, -0.42], [0.62, 0.36, 0.22], { R: turn(list, 0, -0.18), r: 0.06, tint: SACK_JUTE.map(v => v * 0.9) });
    } else {
      block('board', [0, 0, -0.04], [L - 0.3, W - 0.3, 0.08], { R: tilt, grain: 0, tint: DECK_WOOD, keep: true });
    }

    // 3. Curved woven-bamboo barrel cabin (乌篷, 4.3 m long x 2.38 m wide x 1.60 m high above deck per #48!)
    const mastX = 3.75, cabX0 = -2.6, cabX1 = 1.3, cabW = 1.3, cabH = 2.08;
    skin('matting', (a, b) => {
      const lx = mix(cabX0, cabX1, a);
      const th = mix(-Math.PI * 0.46, Math.PI * 0.46, b);
      const ly = Math.sin(th) * cabW;
      const lz = 0.18 + Math.cos(th) * (cabH - 0.18);
      return [lx, ly, lz + ly * list];
    }, 10, 12, { uv: (a, b) => [a * 3.5, b * 2.5], tint: BAMBOO_MAT });
    // Dark bent bamboo structural ribs banding the curved roof every 0.85 m
    for (let i = 0; i <= 5; i++) {
      const lx = mix(cabX0, cabX1, i / 5);
      for (let j = 0; j < 8; j++) {
        const th0 = mix(-Math.PI * 0.46, Math.PI * 0.46, j / 8);
        const th1 = mix(-Math.PI * 0.46, Math.PI * 0.46, (j + 1) / 8);
        const p0 = [lx, Math.sin(th0) * (cabW + 0.005), 0.18 + Math.cos(th0) * (cabH - 0.175) + Math.sin(th0) * cabW * list];
        const p1 = [lx, Math.sin(th1) * (cabW + 0.005), 0.18 + Math.cos(th1) * (cabH - 0.175) + Math.sin(th1) * cabW * list];
        beam(p0, p1, 0.07, 0.07, { mat: 'timber', tint: TIMBER_DARK, keep: true });
      }
    }
    // Fore & aft dark timber cabin end bulkheads (with small doorway/window opening)
    for (const ex of [cabX0 + 0.06, cabX1 - 0.06]) {
      block('board', [ex, -0.79, 0.8], [0.07, 0.72, 1.5], { R: tilt, tint: TIMBER_DARK, keep: true });
      block('board', [ex, 0.79, 0.8], [0.07, 0.72, 1.5], { R: tilt, tint: TIMBER_DARK, keep: true });
      block('board', [ex, 0, 1.92], [0.07, 0.9, 0.2], { R: tilt, tint: TIMBER_DARK, keep: true });
    }
    // the family of the boat lives in the cabin
    if (!sink) rooms('cargo boat', [-5.45, -1.38, 5.45, 1.38], () => {
      floor(-3.0, -1.38, 2.0, 1.38, 0.0); floor(-5.46, -0.8, -4.4, 0.8, 0.0); floor(-4.5, -1.38, -2.9, 1.38, 0.0); for (const s of [-1, 1]) floor(1.9, Math.min(s * 0.62, s * 1.36), 3.3, Math.max(s * 0.62, s * 1.36), 0.0); floor(3.2, -1.38, 4.5, 1.38, 0.05); floor(4.4, -0.8, 5.46, 0.8, 0.05);
      for (const s of [-1, 1]) { bar(cabX0 - 0.03, Math.min(s * 1.1, s * 1.34), cabX1 + 0.03, Math.max(s * 1.1, s * 1.34), 0, 1.6); for (const ex of [cabX0 + 0.06, cabX1 - 0.06]) bar(ex - 0.05, Math.min(s * 0.44, s * 1.3), ex + 0.05, Math.max(s * 0.44, s * 1.3), 0, 1.8); } bar(2.0, -0.56, 3.2, 0.56, 0, 0.8); bar(mastX - 0.06, -0.06, mastX + 0.06, 0.08, 0, 2);
      daylight([[cabX0, 0, 1, 1.2], [cabX1, 0, 1, 1.2]], 0.1); const y0 = seed % 2 ? 1 : -1; within([-0.35, y0 * 0.78, 0], {}, () => { block('board', [0, 0, 0.16], [1.95, 0.62, 0.05], { tint: DECK_WOOD, scale: 2 }); block('straw', [0, 0, 0.2], [1.9, 0.6, 0.03], { tint: 0.95 }); block('quilt', [-0.35, 0, 0.27], [0.85, 0.56, 0.12], { r: 0.05, tint: [[0.1, 0.17, 0.42], [0.5, 0.1, 0.08], [0.16, 0.34, 0.27]][seed % 3] }); tube('linen', [0.8, -0.2, 0.28], [0.8, 0.2, 0.28], 0.07, { sides: 10, tint: [0.75, 0.68, 0.55] }); bar(-1, -0.32, 1, 0.32, 0, 0.5); }); within([0.75, -y0 * 0.88, 0], {}, () => { tube('pot', [0, 0, 0], [0, 0, 0.3], 0.16, { r1: 0.19, sides: 16, tint: [0.45, 0.3, 0.22] }); tube('ember', [0, 0, 0.27], [0, 0, 0.285], 0.13, { sides: 14 }); tube('iron', [0, 0, 0.32], [0, 0, 0.42], 0.13, { r1: 0.18, sides: 16 }); }); within([-1.7, -y0 * 0.85, 0], {}, () => { small.basket(0, 0, 0, 0.19, 0.24, [0.9, 0.85, 0.7]); for (let i = 0; i < 4; i++) small.bowl(0.42, 0.05, i * 0.035, 0.07); small.teapot(0.7, 0, 0); }); beam([cabX0 + 0.2, y0 * 0.62, 1.62], [cabX1 - 0.2, y0 * 0.62, 1.62], 0.03, 0.03, { mat: 'timber', tint: BAMBOO_MAT }); for (let i = 0; i < 4; i++) skin('cloth', (a, b) => [-0.9 + i * 0.5 + 0.38 * a, y0 * 0.62 + 0.015 * Math.sin(a * 9), 1.6 - b * 0.55], 6, 5, { tint: [[0.05, 0.08, 0.2], [0.35, 0.3, 0.22], [0.22, 0.05, 0.04], [0.08, 0.1, 0.12]][(i + seed) % 4], both: true });
      hangLantern(-0.3, 0, 2.02, 0.12, 0.09, 0.55); goal('cabin', -0.3, 0, 0); goal('stern', -4, 0, 0); spot(-3.6, 0.3, 0, Math.PI / 2, seed % 2 ? 'porter' : 'woman', 'stand'); noDaylight();
    }, { seed, low: 0.4, high: 3 });
    // Optional warm cabin lantern hanging under the front eave of the bamboo arch!
    if (lanternLit) {
      lantern(cabX1 + 0.24, 0.62, 1.55, 0.14, [1.0, 0.74, 0.38], 0.28);
    }

    // 4. Short timber foremast (4.3 m) + folded brown canvas sail lashed to bamboo yardarm (#48!)
    const mx = 3.75;
    tube('timber', [mx, 0, 0.02], [mx - 0.08, list * 4.2, 4.35], 0.085, { r1: 0.052, sides: 10, tint: HULL_WOOD, keep: true });
    // Bamboo yardarm slightly angled across the mast + rolled/folded brown lugsail bundle!
    beam([mx - 0.06, -1.05, 1.55], [mx - 0.06, 1.05, 1.72], 0.045, 0.045, { mat: 'timber', tint: BAMBOO_MAT, keep: true });
    tube('sail', [mx - 0.06, -0.95, 1.48], [mx - 0.06, 0.95, 1.65], 0.14, {
      r1: 0.12, sides: 10, rows: 5, tint: SAIL_BROWN, keep: true,
      bulge: t => 0.11 + 0.045 * Math.sin(t * Math.PI * 5)
    });
    // Mast shroud stay ropes down to gunwales
    for (const s of [-1, 1]) {
      tube('rope', [mx - 0.06, list * 3.8, 3.85], [mx - 0.45, s * (halfW * 0.84), 0.28], 0.012, { sides: 5, tint: STRAW_ROPE });
    }

    // 5. Long wooden steering oar (橹, 4.2 m) resting on stern pivot pin + coiled hemp mooring rope (#48!)
    tube('timber', [-3.35, 0.18, 0.78], [-6.65, -0.26, -0.28], 0.042, { r1: 0.032, sides: 8, tint: DECK_WOOD, keep: true });
    block('board', [-6.45, -0.24, -0.22], [1.15, 0.04, 0.22], { R: turn(0, 0.30, 0.12), tint: DECK_WOOD, keep: true });
    // Coiled mooring rope on the foredeck
    for (let r = 0; r < 3; r++) {
      tube('rope', [4.45, -0.32, 0.08 + r * 0.038], [4.45, -0.32, 0.115 + r * 0.038], 0.24 - r * 0.03, { sides: 12, tint: STRAW_ROPE });
    }
    // Bow & stern mooring bitts
    for (const bx of [-4.65, 4.75]) {
      block('timber', [bx, 0, 0.24], [0.16, 0.44, 0.34], { R: tilt, tint: TIMBER_DARK, keep: true });
    }
  });
}

/**
 * Canon #50 Wooden Harbour Crane (4.5 m high) with spoked wooden treadle wheel, angled jib & hanging hoist rope!
 */
export function harbourCrane(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 2.2, 1.8, 0.45);
    // Heavy timber ground sill base bolted to stone quay
    block('timber', [0, 0, 0.11], [2.5, 1.8, 0.22], { grain: 0, tint: TIMBER_DARK, keep: true });
    block('stone', [-0.95, 0, 0.46], [0.68, 1.35, 0.56], { r: 0.02, tint: STONE_DARK, keep: true }); // stone counterweight!
    // Massive vertical king-post (4.5 m high!) + heavy A-frame rear & side diagonal braces
    beam([0.15, 0, 0.18], [0.15, 0, 4.55], 0.26, 0.26, { mat: 'timber', up: UP, tint: HULL_WOOD, keep: true });
    beam([-1.05, -0.68, 0.20], [0.15, -0.08, 3.65], 0.16, 0.16, { mat: 'timber', tint: TIMBER_DARK, keep: true });
    beam([-1.05, 0.68, 0.20], [0.15, 0.08, 3.65], 0.16, 0.16, { mat: 'timber', tint: TIMBER_DARK, keep: true });
    // Angled overhanging cargo jib boom extending 3.4 m out over the basin water (+x)!
    beam([0.15, 0, 2.35], [3.45, 0, 4.68], 0.18, 0.20, { mat: 'timber', tint: HULL_WOOD, keep: true });
    beam([0.15, 0, 4.45], [3.35, 0, 4.65], 0.13, 0.15, { mat: 'timber', tint: TIMBER_DARK, keep: true });
    // Spoked wooden treadle wheel (1.9 m diameter) mounted alongside the king-post windlass!
    const wy = 0.62, wz = 1.45, wr = 0.94;
    tube('timber', [0.15, -0.45, wz], [0.15, 0.92, wz], 0.13, { sides: 10, tint: TIMBER_DARK, keep: true }); // windlass axle
    for (let i = 0; i < 16; i++) {
      const a0 = i / 16 * Math.PI * 2, a1 = (i + 1) / 16 * Math.PI * 2;
      const p0 = [0.15 + Math.cos(a0) * wr, wy, wz + Math.sin(a0) * wr];
      const p1 = [0.15 + Math.cos(a1) * wr, wy, wz + Math.sin(a1) * wr];
      beam(p0, p1, 0.08, 0.24, { mat: 'timber', tint: DECK_WOOD, keep: true });
      if (i % 2 === 0) {
        beam([0.15, wy, wz], p0, 0.06, 0.06, { mat: 'timber', tint: HULL_WOOD, keep: true });
      }
    }
    // Hemp hoist rope running from windlass drum up along jib to top pulley and hanging down over water!
    tube('rope', [0.15, 0.12, wz + 0.12], [0.15, 0.12, 4.50], 0.022, { sides: 6, tint: STRAW_ROPE, keep: true });
    tube('rope', [0.15, 0.12, 4.50], [3.38, 0, 4.62], 0.022, { sides: 6, tint: STRAW_ROPE, keep: true });
    tube('rope', [3.38, 0, 4.62], [3.38, 0, 1.35], 0.022, { sides: 6, tint: STRAW_ROPE, keep: true });
    // Cast-iron cargo hook & bound grain-sack sling dangling from the rope
    tube('iron', [3.38, 0, 1.35], [3.38, 0, 1.05], 0.035, { sides: 8, keep: true });
    block('sack', [3.38, 0, 0.82], [0.76, 0.44, 0.34], { r: 0.08, tint: SACK_JUTE, keep: true });
  });
}

/**
 * Canon #50 Stack of Large Brown Glazed Clay Jars (0.8 m high) bound with straw rope!
 */
export function jarStack(x, y, z = 0, { seed = 1, count = 6 } = {}) {
  chance(seed, 59, count);
  within([x, y, z], {}, () => {
    const spots = [
      [0, 0, 0], [0.68, 0.14, 0], [-0.62, 0.22, 0], [0.30, -0.58, 0], [-0.36, -0.54, 0],
      [0.12, -0.06, 0.78] // second-tier jar stacked carefully atop lower trio!
    ];
    for (let i = 0; i < Math.min(count, spots.length); i++) {
      const [jx, jy, jz] = spots[i];
      const h = U(0.74, 0.84), rad = U(0.24, 0.29);
      if (jz === 0) contactAO(jx, jy, 0.01, rad * 1.4, rad * 1.4, 0.32);
      tube('pot', [jx, jy, jz], [jx, jy, jz + h], rad, {
        sides: 12, rows: 7, tint: CLAY_JAR.map(v => v * U(0.86, 1.10)), keep: true,
        bulge: t => rad * (0.62 + 0.50 * Math.sin(t * Math.PI * 0.82) - 0.18 * Math.pow(t, 4))
      });
      // Straw-rope harness bands tied around belly & neck
      for (const rz of [h * 0.44, h * 0.58]) {
        tube('rope', [jx, jy, jz + rz], [jx, jy, jz + rz + 0.036], rad * 1.12, { sides: 12, tint: STRAW_ROPE });
      }
      // Woven bamboo & mud-sealed jar cap
      tube('matting', [jx, jy, jz + h - 0.02], [jx, jy, jz + h + 0.05], rad * 0.56, { r1: rad * 0.44, sides: 10, tint: BAMBOO_MAT });
    }
  });
}

/**
 * Canon #50 Tall Wooden Fishing-Net Drying Rack (2.4 m high) draped with sagging dark nets!
 */
export function netRack(x, y, z = 0, { angle = 0, len = 4.0, h = 2.42 } = {}) {
  within([x, y, z], { angle }, () => {
    for (const sx of [-len * 0.5, len * 0.5]) {
      contactAO(sx, 0, 0.01, 0.55, 0.75, 0.28);
      // Braced A-frame timber poles
      tube('timber', [sx, -0.58, 0], [sx, 0, h], 0.055, { r1: 0.042, sides: 8, tint: HULL_WOOD, keep: true });
      tube('timber', [sx, 0.58, 0], [sx, 0, h], 0.055, { r1: 0.042, sides: 8, tint: HULL_WOOD, keep: true });
      beam([sx, -0.36, 0.92], [sx, 0.36, 0.92], 0.05, 0.06, { mat: 'timber', tint: TIMBER_DARK, keep: true });
    }
    // Top horizontal pole supporting draped fishing nets
    tube('timber', [-len * 0.5 - 0.35, 0, h - 0.06], [len * 0.5 + 0.35, 0, h - 0.06], 0.048, { sides: 8, tint: DECK_WOOD, keep: true });
    // Two sagging translucent woven fishing net curtains draped over the top bar!
    for (const [nx0, nx1, drop, offY] of [[-len * 0.44, -0.05, 1.92, 0.06], [0.12, len * 0.44, 1.78, -0.06]]) {
      skin('net', (a, b) => {
        const lx = mix(nx0, nx1, a);
        const sag = 0.24 * Math.sin(a * Math.PI) * b;
        const ly = offY + Math.sin(b * Math.PI) * (offY > 0 ? 0.22 : -0.22) + 0.06 * Math.sin(a * 9.0 + b * 4.0);
        const lz = mix(h - 0.06, h - 0.06 - drop, b) - sag * 0.35;
        return [lx, ly, Math.max(0.08, lz)];
      }, 10, 10, { uv: (a, b) => [a * 4.5, b * 4.0], tint: [0.34, 0.32, 0.28] });
    }
  });
}

/**
 * Canon #49 Tall Round Woven-Bamboo Matting Grain Bin (粮囤, 2.0 m diameter x 2.4 m high) filled with pale grain!
 */
export function grainBin(x, y, z = 0, { r = 0.98, h = 2.42 } = {}) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, r * 1.35, r * 1.35, 0.42);
    // Cylindrical woven bamboo matting wall
    tube('matting', [0, 0, 0], [0, 0, h], r, {
      r1: r * 1.02, sides: 18, rows: 4, tint: BAMBOO_MAT, keep: true
    });
    // Four external dark split-bamboo binding hoops keeping the grain load contained
    for (const hz of [0.32, 0.94, 1.56, 2.18]) {
      tube('timber', [0, 0, hz], [0, 0, hz + 0.055], r * 1.035, { sides: 18, tint: TIMBER_DARK, keep: true });
    }
    // Conical mound of pale golden unhusked rice/grain heaped inside the rim!
    tube('grain', [0, 0, h - 0.14], [0, 0, h + 0.26], r * 0.96, {
      r1: 0.04, sides: 16, rows: 3, tint: GRAIN_GOLD, keep: true
    });
  });
}

/**
 * Canon #49 Wall-like Stack of Plump Coarse-Jute Grain Sacks!
 */
export function sackStack(x, y, z = 0, { cols = 3, rows = 2, layers = 4, angle = 0, seed = 1 } = {}) {
  chance(seed, 71, cols * rows * layers);
  const sw = 0.80, sd = 0.46, sh = 0.27;
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, cols * sw * 0.56, rows * sd * 0.60, 0.38);
    for (let l = 0; l < layers; l++) {
      const shrink = l === layers - 1 ? 0.10 : 0;
      const cCount = Math.max(1, cols - (l > 2 ? 1 : 0));
      for (let i = 0; i < cCount; i++) for (let j = 0; j < rows; j++) {
        const px = (i - (cCount - 1) * 0.5) * (sw + 0.04) + U(-0.03, 0.03);
        const py = (j - (rows - 1) * 0.5) * (sd + 0.03) + U(-0.02, 0.02);
        const pz = l * sh + sh * 0.5;
        block('sack', [px, py, pz], [sw - shrink, sd, sh], {
          R: turn(0, 0, U(-0.09, 0.09)), r: 0.075,
          tint: SACK_JUTE.map(v => v * U(0.84, 1.08)), keep: true
        });
      }
    }
  });
}

/**
 * Canon #49 Large Hanging Warehouse Wooden Balance Scale (大秤) suspended from an overhead roof beam!
 */
export function balanceScale(x, y, zTop = 4.75) {
  within([x, y, zTop], {}, () => {
    // Central iron suspension rod & yoke from roof tie-beam
    tube('iron', [0, 0, 0], [0, 0, -1.95], 0.022, { sides: 8, keep: true });
    // Long 2.3 m heavy wooden balance beam slightly tilted under a weighed grain sack
    beam([-1.15, 0, -2.02], [1.15, 0, -1.88], 0.09, 0.12, { mat: 'timber', tint: TIMBER_DARK, keep: true });
    // Left side: 4 hemp sling ropes holding wooden weighing platform + grain sack
    const lx = -1.04, lz = -2.02, panZ = -3.45;
    for (const [dx, dy] of [[-0.36, -0.32], [0.36, -0.32], [0.36, 0.32], [-0.36, 0.32]]) {
      tube('rope', [lx, 0, lz], [lx + dx, dy, panZ], 0.014, { sides: 5, tint: STRAW_ROPE, keep: true });
    }
    plank(lx, 0, panZ, 0.82, 0.74, 0.05, DECK_WOOD, { keep: true });
    block('sack', [lx, 0, panZ + 0.16], [0.74, 0.44, 0.27], { R: turn(0, 0, 0.12), r: 0.075, tint: SACK_JUTE, keep: true });
    // Right side: iron suspension chain & heavy cast-iron steelyard counterweight blocks
    const rx = 1.04, rz = -1.88, wtZ = -3.30;
    tube('iron', [rx, 0, rz], [rx, 0, wtZ], 0.018, { sides: 6, keep: true });
    block('iron', [rx, 0, wtZ - 0.12], [0.34, 0.34, 0.24], { r: 0.02, keep: true });
    block('iron', [rx, 0, wtZ + 0.08], [0.24, 0.24, 0.16], { r: 0.02, keep: true });
  });
}

/** Timber dockside watch-lantern post casting warm amber pools across the stone quay & boats. */
export function dockLanternPost(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 0.38, 0.38, 0.34);
    block('stone', [0, 0, 0.18], [0.34, 0.34, 0.36], { r: 0.02, tint: STONE_DARK, keep: true });
    beam([0, 0, 0.34], [0, 0, 3.25], 0.12, 0.12, { mat: 'timber', up: UP, tint: TIMBER_DARK, keep: true });
    beam([0, 0, 3.12], [0.64, 0, 3.12], 0.08, 0.10, { mat: 'timber', tint: TIMBER_DARK, keep: true });
    beam([0, 0, 2.74], [0.38, 0, 3.12], 0.06, 0.07, { mat: 'timber', tint: TIMBER_DARK });
    lantern(0.54, 0, 2.74, 0.18, [1.0, 0.76, 0.40], 0.34);
  });
}
