// Quarter 6: County Courthouse & Jail (县衙 / 大堂 / 监牢, 74 x 48 m — canon #41–#45).
// Reusable architectural & storytelling primitives built on ../canal-street/kit.js & ../temple-quarter/temple-kit.js:
// - Signature palette: solemn dark grey brick, weathered whitewash, charcoal-black lacquered doors/columns,
//   worn pale granite flagstones, rough yellow jail straw & dark iron chains; muted dusty vermilion ONLY on the
//   rubbed grievance drum (#42) and faded sun-over-waves courtroom screen (#43)!
// - grievanceDrum() (1.2 m red-painted drum on 1.4 m wooden stand with rubbed pale center spot #42)
// - courtroomFurnishings() (4x3x0.4 m dais, magistrate desk, gavel block, tally-stick holder, high chair,
//   faded sun-over-waves screen, two racks of blank wooden warning boards on poles, kneeling hollows #43)
// - jailCell() (2.6 x 2.4 x 2.3 m cell, 9 cm round wooden bars, low 0.7 x 1.4 m barred door, iron chain or open door,
//   brick sleeping bench with straw, wooden bucket, hand-sized high window #45)
// - steamingRiceBowl() (porcelain bowl of white rice sitting in front of the open last jail cell #44)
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

export const BLACK_WOOD = [0.22, 0.20, 0.19];
export const DARK_WOOD = [0.32, 0.26, 0.21];
export const WARM_WOOD = [0.48, 0.38, 0.28];
export const INK_SLATE = [0.28, 0.33, 0.37];
export const BRICK_TINT = [0.78, 0.77, 0.74];
export const LIME_TINT = [0.86, 0.84, 0.78];
export const DRUM_RED = [0.58, 0.19, 0.15];
export const STRAW_TINT = [0.78, 0.68, 0.42];

/**
 * Canon #42 Large Red-Painted Grievance Drum (鸣冤鼓) on a 1.4 m Wooden Stand:
 * - Drum diameter 1.2 m, barrel depth 0.85 m, mounted in a heavy mortised timber stand (1.4 m tall)
 * - Pale rawhide drumhead with faded worn center spot where petitioners' hands/mallet have struck it!
 */
export function grievanceDrum(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 1.05, 0.85, 0.44);
    // Heavy H-frame timber stand (1.4 m high) on cut-stone feet
    for (const sx of [-0.74, 0.74]) {
      block('stone', [sx, 0, 0.12], [0.26, 1.12, 0.24], { r: 0.02, tint: STONE_DARK, keep: true });
      beam([sx, -0.44, 0.20], [sx, 0.44, 0.20], 0.14, 0.16, { mat: 'timber', tint: BLACK_WOOD, keep: true });
      beam([sx, 0, 0.20], [sx, 0, 1.56], 0.14, 0.14, { mat: 'timber', up: UP, tint: BLACK_WOOD, keep: true });
      beam([sx, -0.38, 0.24], [sx, -0.06, 0.88], 0.09, 0.10, { mat: 'timber', tint: DARK_WOOD });
      beam([sx, 0.38, 0.24], [sx, 0.06, 0.88], 0.09, 0.10, { mat: 'timber', tint: DARK_WOOD });
    }
    beam([-0.74, 0, 0.56], [0.74, 0, 0.56], 0.11, 0.13, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    // Red-painted barrel drum body (1.2 m diameter, facing south -y and north +y)
    tube('drumRed', [0, -0.42, 1.38], [0, 0.42, 1.38], 0.52, {
      r1: 0.52, sides: 20, rows: 6, tint: DRUM_RED, keep: true,
      bulge: t => 0.50 + 0.12 * Math.sin(t * Math.PI)
    });
    // Stretched pale oxhide drumheads front (-y) & back (+y) with weathered struck center!
    quad('drumHead',
      [-0.50, -0.435, 0.88], [0.50, -0.435, 0.88],
      [0.50, -0.435, 1.88], [-0.50, -0.435, 1.88],
      [0, -1, 0], { tint: 1 });
    quad('drumHead',
      [0.50, 0.435, 0.88], [-0.50, 0.435, 0.88],
      [-0.50, 0.435, 1.88], [0.50, 0.435, 1.88],
      [0, 1, 0], { tint: 1 });
    // Brass tack rings holding the hide + heavy wooden drum mallet resting on the crossbar
    for (const sy of [-0.38, 0.38]) {
      tube('iron', [0, sy, 1.38], [0, sy + Math.sign(sy) * 0.04, 1.38], 0.54, { sides: 20, keep: true });
    }
    tube('timber', [-0.42, -0.26, 0.65], [0.22, -0.20, 0.65], 0.022, { sides: 7, tint: WARM_WOOD, keep: true });
    tube('timber', [0.20, -0.20, 0.65], [0.30, -0.19, 0.65], 0.055, { sides: 8, tint: WARM_WOOD, keep: true });
    // Protective tiled canopy pavilion overhang above the grievance drum
    for (const sx of [-0.95, 0.95]) for (const sy of [-0.72, 0.72]) {
      beam([sx, sy, 0.16], [sx, sy, 2.55], 0.10, 0.10, { mat: 'timber', up: UP, tint: BLACK_WOOD, keep: true });
    }
    const rL = Math.hypot(1.15, 0.72);
    for (const s of [-1, 1]) {
      tiled((u, v) => [u, s * 1.15 * (1 - v / rL), 2.48 + 0.72 * (v / rL)], -1.25, 1.25, rL, { tint: 0.66, rafters: 0 });
    }
    ridge(-1.25, 1.25, 0, () => 3.22, { kind: 'plain', tint: 0.48 });
  });
}

/**
 * Canon #43 Ceremonial Courtroom Wooden Signboard Rack (仪仗回避/肃静牌架):
 * Holds 5 tall blank weathered wooden boards on vertical lacquered poles.
 */
export function boardRack(x, y, z = 0, { angle = 0, count = 5 } = {}) {
  within([x, y, z], { angle }, () => {
    const len = count * 0.54 + 0.36;
    contactAO(0, 0, 0.01, len * 0.54, 0.36, 0.34);
    // Heavy mortised black-wood base stand & rail
    block('timber', [0, 0, 0.09], [len, 0.36, 0.18], { grain: 0, tint: BLACK_WOOD, keep: true });
    for (const sx of [-len * 0.46, len * 0.46]) {
      beam([sx, 0, 0.14], [sx, 0, 1.18], 0.09, 0.09, { mat: 'timber', up: UP, tint: BLACK_WOOD, keep: true });
    }
    beam([-len * 0.48, 0, 1.08], [len * 0.48, 0, 1.08], 0.08, 0.09, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    // Five tall wooden poles topped with blank weathered official wooden boards!
    for (let i = 0; i < count; i++) {
      const px = (i - (count - 1) * 0.5) * 0.54;
      tube('timber', [px, 0, 0.16], [px, 0, 2.38], 0.022, { sides: 7, tint: DARK_WOOD, keep: true });
      block('board', [px, 0, 2.66], [0.40, 0.045, 0.64], { r: 0.01, tint: [0.74, 0.68, 0.56], keep: true });
      block('timber', [px, 0, 3.00], [0.44, 0.06, 0.05], { tint: BLACK_WOOD, keep: true });
    }
  });
}

/**
 * Canon #43 Grand Courtroom Interior Furnishings (县衙大堂):
 * - Raised 4.0 x 3.0 x 0.40 m wooden/stone magistrate platform (暖阁公案台)
 * - Heavy magistrate's desk with wooden gavel block (惊堂木), bamboo tally-stick holder (签筒) with sticks, inkstone & cloth drape
 * - High-backed carved dark-wood official chair
 * - Faded painting of a red sun rising over misty waves (海水朝日屏风) framed behind the chair!
 * - Two racks of blank wooden boards on poles flanking left & right
 * - Two worn dark kneeling hollows recessed in the flagstones in front of the dais!
 */
export function courtroomFurnishings(x, y, z = 0) {
  within([x, y, z], {}, () => {
    // 1. Raised 4.0 x 3.0 x 0.40 m Magistrate Platform + front & side steps
    contactAO(0, 1.6, 0.01, 2.5, 2.0, 0.44);
    block('stone', [0, 1.6, 0.20], [4.1, 3.05, 0.40], { grain: 0, r: 0.02, tint: STONE_DARK, keep: true });
    block('board', [0, 1.6, 0.41], [3.95, 2.90, 0.04], { grain: 0, tint: DARK_WOOD, keep: true });
    // Center front step leading up onto dais
    block('stone', [0, -0.10, 0.10], [1.8, 0.42, 0.20], { tint: STONE, keep: true });

    const dz = 0.42;
    // 2. Heavy Magistrate's Desk (公案, 2.5 x 0.95 x 0.90 m) draped with dark cloth runner
    contactAO(0, 0.72, dz + 0.01, 1.45, 0.65, 0.38);
    block('timber', [0, 0.72, dz + 0.44], [2.46, 0.90, 0.86], { grain: 0, tint: BLACK_WOOD, keep: true });
    plank(0, 0.72, dz + 0.90, 2.62, 1.02, 0.06, DARK_WOOD, { grain: 0, keep: true });
    // Front draped ink-slate cloth apron on magistrate desk (clean flush panel, zero timber clipping!)
    block('cloth', [0, 0.255, dz + 0.49], [2.18, 0.025, 0.78], { tint: [0.22, 0.26, 0.31], keep: true });
    // Wooden gavel block (惊堂木), black inkstone, brush rest, and cylindrical tally-stick holder (签筒) with thin bamboo sticks!
    block('timber', [-0.42, 0.56, dz + 0.955], [0.22, 0.075, 0.048], { r: 0.008, tint: BLACK_WOOD, keep: true }); // gavel block!
    block('dark', [0.05, 0.74, dz + 0.945], [0.16, 0.22, 0.032], { keep: true }); // inkstone
    block('timber', [-0.88, 0.78, dz + 0.98], [0.16, 0.16, 0.11], { tint: DRUM_RED, keep: true }); // official seal box
    // Tall wooden tally-stick cylinder (签筒) at right corner + 9 thin bamboo tally sticks sticking out!
    tube('timber', [0.76, 0.64, dz + 0.93], [0.76, 0.64, dz + 1.24], 0.068, { r1: 0.072, sides: 12, tint: DARK_WOOD, keep: true });
    for (let i = 0; i < 9; i++) {
      const a = i * 0.70, rad = (i % 3) * 0.018;
      const sx = 0.76 + Math.cos(a) * rad, sy = 0.64 + Math.sin(a) * rad;
      beam([sx, sy, dz + 1.18], [sx + Math.cos(a) * 0.045, sy + Math.sin(a) * 0.045, dz + 1.54 + (i % 2) * 0.05], 0.016, 0.008, {
        mat: 'board', tint: [0.82, 0.76, 0.58], keep: true
      });
    }

    // 3. High-Backed Carved Magistrate Chair (太师椅) behind the desk
    within([0, 1.72, dz], {}, () => {
      contactAO(0, 0, 0.01, 0.52, 0.50, 0.38);
      plank(0, 0, 0.54, 0.74, 0.64, 0.06, BLACK_WOOD, { keep: true });
      for (const sx of [-0.34, 0.34]) for (const sy of [-0.28, 0.28]) {
        beam([sx, sy, 0], [sx, sy, sy > 0 ? 1.56 : 0.88], 0.065, 0.065, { mat: 'timber', up: UP, tint: BLACK_WOOD, keep: true });
      }
      // Armrests & high carved headrest crest
      for (const sx of [-0.34, 0.34]) beam([sx, -0.30, 0.86], [sx, 0.28, 0.86], 0.065, 0.055, { mat: 'timber', tint: DARK_WOOD, keep: true });
      beam([-0.42, 0.28, 1.56], [0.42, 0.28, 1.56], 0.08, 0.09, { mat: 'timber', tint: BLACK_WOOD, keep: true });
      plank(0, 0.28, 1.06, 0.52, 0.04, 0.94, DARK_WOOD, { keep: true });
    });

    // 4. Grand Framed Screen Behind Chair: Faded Painting of a Red Sun Over Waves (海水朝日屏风, #43!)
    within([0, 2.75, dz], {}, () => {
      const sw = 3.55, sh = 2.72;
      block('timber', [0, 0.06, sh * 0.5 + 0.14], [sw + 0.28, 0.14, sh + 0.26], { grain: 0, tint: BLACK_WOOD, keep: true });
      // Wing side panels angled forward slightly
      for (const sx of [-1, 1]) {
        within([sx * (sw * 0.5 + 0.14), 0.02, 0], { angle: sx * -0.32 }, () => {
          block('timber', [sx * 0.52, 0, sh * 0.45 + 0.14], [1.04, 0.10, sh * 0.90 + 0.22], { tint: BLACK_WOOD, keep: true });
        });
      }
      // Procedural faded red-sun-over-waves painting quad sitting cleanly proud of backing frame!
      quad('sunWaveScreen',
        [-sw * 0.5, -0.022, 0.16], [sw * 0.5, -0.022, 0.16],
        [sw * 0.5, -0.022, 0.16 + sh], [-sw * 0.5, -0.022, 0.16 + sh],
        [0, -1, 0], { tint: 1 });
    });

    // 5. Two Racks of Blank Wooden Official Boards on Poles flanking the courtroom (#43!)
    boardRack(-4.6, 0.8, 0, { angle: 0.45, count: 5 });
    boardRack(4.6, 0.8, 0, { angle: -0.45, count: 5 });

    // 6. Two Worn Dark Kneeling Hollows in the stone courtroom floor where generations knelt (#43!)
    for (const kx of [-0.62, 0.62]) {
      contactAO(kx, -1.65, 0.008, 0.46, 0.38, 0.55);
      block('stone', [kx, -1.65, 0.004], [0.56, 0.44, 0.012], { r: 0.04, tint: [0.46, 0.45, 0.42], keep: true });
    }
  });
}

/**
 * Canon #44–#45 Old County Jail Cell (监牢号房):
 * - 2.6 m wide (along local Y) x 2.4 m deep (along local X, front bars at x = 0 facing EAST +x into the 1.6 m jail corridor!)
 * - Ceiling 2.32 m, front wall of thick 9 cm round wooden vertical bars, low 0.7 x 1.4 m barred timber door
 * - `openDoor = false`: chained shut with heavy draped dark iron chain; `openDoor = true`: door swung open!
 * - Inside: brick sleeping bench along back wall covered with scattered yellow straw, stave wooden slop bucket,
 *   and a tiny hand-sized high barred window (0.28 x 0.28 m) near the back ceiling!
 */
export function jailCell(x, y, z = 0, { openDoor = false, seed = 1 } = {}) {
  chance(seed, 67);
  const W = 2.6, D = 2.4, H = 2.34;
  within([x, y, z], {}, () => {
    // Solid thick grey-brick back wall (x = -D) with high hand-sized barred ventilation window (z = 1.82 m!)
    block('brick', [-D, 0, 0.85], [0.28, W + 0.16, 1.70], { tint: BRICK_TINT, keep: true });
    block('brick', [-D, -0.74, 1.98], [0.28, 1.18, 0.68], { tint: BRICK_TINT, keep: true });
    block('brick', [-D, 0.74, 1.98], [0.28, 1.18, 0.68], { tint: BRICK_TINT, keep: true });
    block('brick', [-D, 0, 2.22], [0.28, 0.34, 0.22], { tint: BRICK_TINT, keep: true });
    // Tiny hand-sized barred window iron bars
    for (const wy of [-0.08, 0.0, 0.08]) {
      tube('iron', [-D, wy, 1.70], [-D, wy, 2.12], 0.012, { sides: 6, keep: true });
    }
    // Brick partition wall separating cells on south end (y = -W/2)
    block('brick', [-D * 0.5, -W * 0.5, H * 0.5], [D, 0.20, H], { tint: BRICK_TINT, keep: true });

    // Front wall of thick 9 cm (radius 0.045 m!) round wooden bars facing +x into the dark passage!
    // Low barred doorway at y in [-0.35..+0.35], height 1.44 m (#45!)
    beam([0, -W * 0.5, H - 0.08], [0, W * 0.5, H - 0.08], 0.14, 0.16, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    beam([0, -W * 0.5, 0.08], [0, -0.36, 0.08], 0.14, 0.14, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    beam([0, 0.36, 0.08], [0, W * 0.5, 0.08], 0.14, 0.14, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    beam([0, -0.40, 1.46], [0, 0.40, 1.46], 0.14, 0.14, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    // Flanking heavy timber bars (9 cm thick = 0.045 m radius, spaced every 0.19 m!)
    for (const by of [-1.12, -0.92, -0.72, -0.52, -0.36, 0.36, 0.52, 0.72, 0.92, 1.12]) {
      tube('timber', [0, by, 0.06], [0, by, H - 0.06], 0.045, { sides: 8, tint: DARK_WOOD, keep: true });
    }
    // Bars above the low 1.44 m door lintel
    for (const by of [-0.18, 0.0, 0.18]) {
      tube('timber', [0, by, 1.46], [0, by, H - 0.06], 0.042, { sides: 8, tint: DARK_WOOD, keep: true });
    }
    // Mid-height iron crossbar tying the wooden prison bars
    beam([0.04, -W * 0.5 + 0.08, 1.12], [0.04, -0.36, 1.12], 0.035, 0.045, { mat: 'iron', keep: true });
    beam([0.04, 0.36, 1.12], [0.04, W * 0.5 - 0.08, 1.12], 0.035, 0.045, { mat: 'iron', keep: true });

    // Low 0.70 x 1.42 m Barred Timber Cell Door (chained shut OR standing open in the last cell #44!)
    const doorAng = openDoor ? -1.18 : 0.0; // swings outward into the corridor if open!
    within([0, -0.35, 0.02], { angle: doorAng }, () => {
      beam([0, 0, 0.06], [0, 0.70, 0.06], 0.08, 0.10, { mat: 'timber', tint: BLACK_WOOD, keep: true });
      beam([0, 0, 1.38], [0, 0.70, 1.38], 0.08, 0.10, { mat: 'timber', tint: BLACK_WOOD, keep: true });
      for (const dy of [0.06, 0.24, 0.44, 0.64]) {
        tube('timber', [0, dy, 0.06], [0, dy, 1.38], 0.038, { sides: 7, tint: DARK_WOOD, keep: true });
      }
      // Heavy iron chain & lock looped across door bar!
      if (!openDoor) {
        for (let k = 0; k < 7; k++) {
          const f = k / 6;
          const cy = mix(0.36, 0.78, f), cz = 0.86 - Math.sin(f * Math.PI) * 0.14;
          block('iron', [0.06, cy, cz], [0.04, 0.07, 0.035], { R: turn(0, 0, (k % 2) * 0.6), keep: true });
        }
        block('iron', [0.07, 0.72, 0.76], [0.05, 0.09, 0.11], { keep: true }); // heavy iron padlock
      } else {
        // Loose unfastened iron chain dangling down from the open door frame!
        for (let k = 0; k < 5; k++) {
          block('iron', [0.05, 0.66, 0.84 - k * 0.075], [0.035, 0.045, 0.065], { keep: true });
        }
      }
    });

    // Cell Interior (#45): brick sleeping bench against back wall + yellow straw bedding + wooden slop bucket!
    block('brick', [-D + 0.56, -0.15, 0.22], [0.84, W - 0.52, 0.44], { tint: BRICK_TINT, keep: true });
    // Scattered yellow straw bedding on brick bench & cell floor
    for (let i = 0; i < (fine ? 18 : 6); i++) {
      const onBench = i < 12;
      const sx = onBench ? -D + U(0.24, 0.90) : U(-1.35, -0.20);
      const sy = U(-W * 0.42, W * 0.42);
      const sz = onBench ? 0.455 : 0.018;
      block('straw', [sx, sy, sz], [U(0.26, 0.48), U(0.05, 0.10), 0.022], {
        R: turn(0, 0, U(0, 3.14)), tint: STRAW_TINT.map(v => v * U(0.84, 1.08))
      });
    }
    // Stave wooden slop bucket in front-left corner of cell
    tube('timber', [-0.75, 0.86, 0.0], [-0.75, 0.86, 0.34], 0.14, { r1: 0.18, sides: 10, tint: DARK_WOOD, keep: true });
    tube('iron', [-0.75, 0.86, 0.12], [-0.75, 0.86, 0.15], 0.165, { sides: 10 });
    tube('iron', [-0.75, 0.86, 0.28], [-0.75, 0.86, 0.31], 0.182, { sides: 10 });
  });
}

/**
 * Canon #44 Steaming Porcelain Bowl of White Rice & Wooden Chopsticks resting on the dark stone floor
 * directly in front of the open last jail cell door!
 */
export function steamingRiceBowl(x, y, z = 0) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.008, 0.16, 0.16, 0.36);
    // Coarse blue-grey ceramic bowl
    tube('pot', [0, 0, 0], [0, 0, 0.095], 0.055, {
      r1: 0.095, sides: 14, rows: 4, tint: [0.66, 0.68, 0.66], keep: true,
      bulge: t => 0.052 + 0.048 * Math.pow(t, 0.65)
    });
    // Mound of steamed white rice heaped above the rim!
    tube('rice', [0, 0, 0.078], [0, 0, 0.138], 0.088, {
      r1: 0.025, sides: 12, rows: 3, tint: [0.96, 0.95, 0.91], keep: true,
      bulge: t => 0.086 * Math.cos(t * Math.PI * 0.45)
    });
    // Pair of bamboo chopsticks resting across the bowl rim
    tube('board', [-0.11, -0.04, 0.102], [0.12, 0.06, 0.102], 0.005, { sides: 5, tint: WARM_WOOD, keep: true });
    tube('board', [-0.10, -0.06, 0.102], [0.13, 0.03, 0.102], 0.005, { sides: 5, tint: WARM_WOOD, keep: true });
  });
}
