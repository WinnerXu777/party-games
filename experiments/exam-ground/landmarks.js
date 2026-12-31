// Landmarks of Quarter 5: Exam Ground (贡院 / 考棚, 58 x 48 m — canon #36–#40):
// - South Dragon Gate (龙门) civic entrance with partially open oiled-wood doors & carved plaque
// - Grand Central Stone Lane (甬道) with rain-dappled flagstones & weeds growing in the joints
// - Centerpiece 11 m Three-Storey Mingyuan Lookout Tower (明远楼, #39) with open arched base, interior ladders & limp watch flag
// - 8 parallel rows x 14 brick examination cells on EACH side (224 cells total!) with 1.4 m narrow passages (#36–#38)
// - Iconic #37 cell with hanging white exam sheet & lone flickering oil lamp down Row 3 West
// - Walkable North Clerks' Hall & Paper Store (至公堂 / 卷房, #40) with 2.2 m pigeonhole scrolls, desk, pulled chair & burning paper brazier
// - High 3.8 m whitewashed & brick compound wall + 360° distant 1910 town roof closure
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  contactAO, quad, chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, cypress, bambooClump,
  CEDAR, CEDAR_DARK, INK_SLATE, PAPER_IVORY, BRICK_TINT, LIME_TINT,
  examLamp, examCellRow, pigeonholeWall, clerksFurnishings
} from './exam-kit.js';
import { chamber, hall, rooms, stair, floor, bar, goal, spot, lamp, noDaylight, sign } from '../town-1910/chamber.js';
import { small } from '../town-1910/furnish.js';
import { paving, hipped, lampPost, streetWall } from '../canal-street/landmarks.js';

// ---- 1. Compound Paving, Weeds in Joints, & High 3.8 m Compound Perimeter Wall
export function examGroundAndWalls() {
  // Continuous full-compound earth base inside perimeter walls so ZERO sky void can ever appear at margins
  const apron = (x0, x1, y0, y1, z = -0.04, tint = 0.62) =>
    skin('mud', (a, b) => [mix(x0, x1, a), mix(y0, y1, b), z], 6, 6, { uv: (a, b, p) => [p[0] / 3.0, p[1] / 3.0], tint });
  apron(-27.2, 27.2, -23.8, 24.8, -0.015, 0.56);

  // Central ceremonial stone axis (x in -4.2..+4.2, y in -26..+18) + full north hall forecourt (x in -26.8..+26.8, y in 13.8..24.4)
  paving(-4.2, 4.2, -26.0, 18.4, { long: 1.20, wide: 0.60, tint: 0.90 });
  paving(-26.8, 26.8, 13.8, 24.4, { long: 1.18, wide: 0.62, tint: 0.88 });
  // Narrow 1.4 m stone-flagged passages between all 8 rows of examination cells + outer perimeter walkways up to the wall!
  paving(-26.8, -4.0, -23.4, 14.0, { long: 1.14, wide: 0.60, tint: 0.84 });
  paving(4.0, 26.8, -23.4, 14.0, { long: 1.14, wide: 0.60, tint: 0.84 });

  // the lanes round the compound
  paving(-32.6, 32.6, 24.8, 30.2, { long: 1.16, wide: 0.6, tint: 0.8 }); paving(-32.6, 32.6, -36, -23.6, { long: 1.2, wide: 0.62, tint: 0.84 }); for (const x of [-32.6, 27.2]) paving(x, x + 5.4, -23.6, 24.8, { long: 1.16, wide: 0.6, tint: 0.8 });

  // Sparse weeds sprouting naturally between old flagstones across the abandoned exam ground (#36!)
  if (fine) {
    chance(360, 17);
    for (let i = 0; i < 110; i++) {
      const wx = U(-22.0, 22.0), wy = U(-21.0, 17.0);
      if (Math.abs(wx) < 2.5 && Math.abs(wy + 1.5) < 3.0) continue; // keep tower arch clear
      tuft(wx, wy, 0.0, U(0.08, 0.24), 7);
    }
  }

  // High 3.8 m whitewashed & grey-brick compound perimeter wall (54 x 48 m: x = -27..+27, y = -23.5..+24.5)
  // South wall (leaving 4.6 m opening at x = -2.3..+2.3 for the Dragon Gate)
  within([-27.0, -23.5], {}, () => streetWall(24.7, 3.8, { mat: 'lime', shift: 11 }));
  within([2.3, -23.5], {}, () => streetWall(24.7, 3.8, { mat: 'lime', shift: 17 }));
  // North, West, and East compound walls
  within([27.0, 24.5], { quarter: 2 }, () => streetWall(54.0, 3.8, { mat: 'lime', shift: 23 }));
  within([-27.0, 24.5], { quarter: -1 }, () => streetWall(48.0, 3.8, { mat: 'lime', shift: 31 }));
  within([27.0, -23.5], { quarter: 1 }, () => streetWall(48.0, 3.8, { mat: 'lime', shift: 37 }));
}

// ---- 2. South Entrance: Dragon Gate (龙门, y = -23.5)
export function dragonGate() {
  within([0, -23.5, 0], {}, () => {
    const W = 9.4, D = 3.8, H = 4.1;
    contactAO(0, 0, 0.01, 5.2, 2.4, 0.44);
    // Raised stone threshold terrace & flanking stone plinth piers
    block('stone', [0, 0, 0.10], [W + 0.6, D + 0.6, 0.20], { grain: 0, r: 0.02, tint: STONE_DARK, keep: true });
    for (const sx of [-1, 1]) {
      // Side brick gatehouse wings enclosing left & right bays
      block('brick', [sx * 3.35, 0, H * 0.5], [2.5, D - 0.4, H], { tint: BRICK_TINT, keep: true });
      stones(sx > 0 ? 2.1 : -4.6, sx > 0 ? 4.6 : -2.1, 0.18, 1.15, -D * 0.5 + 0.16, 0.26, { long: 0.9, tint: STONE_DARK });
      // Stone drum guardian bolsters (抱鼓石) flanking the central 3.8 m wide Dragon Gate passage
      block('stone', [sx * 2.15, -D * 0.5 - 0.22, 0.56], [0.36, 0.62, 0.96], { r: 0.04, tint: STONE_WARM, keep: true });
      // Front & rear dark-cedar portico columns
      for (const sy of [-D * 0.5, D * 0.5]) {
        column(sx * 2.05, sy, 0.20, H, 0.18, { tint: CEDAR, base: true });
        column(sx * 4.45, sy, 0.20, H, 0.16, { tint: CEDAR, base: true });
        dougong(sx * 2.05, sy, H - 0.10, { scale: 0.85, tint: CEDAR_DARK, beamTint: INK_SLATE });
      }
    }
    // Architrave & ink-slate civic frieze beams + carved dark-wood Dragon Gate Plaque (龙门) on both faces!
    for (const sy of [-D * 0.5, D * 0.5]) {
      const sgn = Math.sign(sy);
      beam([-W * 0.5, sy, H - 0.12], [W * 0.5, sy, H - 0.12], 0.20, 0.26, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      beam([-W * 0.48, sy, H - 0.44], [W * 0.48, sy, H - 0.44], 0.16, 0.18, { mat: 'timber', tint: INK_SLATE, keep: true });
      block('timber', [0, sy + sgn * 0.08, H - 0.58], [2.26, 0.14, 0.84], { grain: 0, tint: CEDAR_DARK, keep: true });
      if (sgn < 0) {
        quad('dragonPlaque', [-1.04, sy - 0.158, H - 0.95], [1.04, sy - 0.158, H - 0.95], [1.04, sy - 0.158, H - 0.21], [-1.04, sy - 0.158, H - 0.21], [0, -1, 0], { tint: 1 });
      } else {
        quad('dragonPlaque', [1.04, sy + 0.158, H - 0.95], [-1.04, sy + 0.158, H - 0.95], [-1.04, sy + 0.158, H - 0.21], [1.04, sy + 0.158, H - 0.21], [0, 1, 0], { tint: 1 });
      }
    }
    // Heavy oiled-wood double gate doors swung wide open inside the Dragon Gate passage!
    within([-1.92, -0.25, 0.18], { angle: 1.18 }, () => boards(0, 1.88, 0, 0, 3.25, CEDAR_DARK, { w: 0.24, thick: 0.10 }));
    within([1.92, -0.25, 0.18], { mirrored: true, angle: -1.12 }, () => boards(0, 1.88, 0, 0, 3.25, CEDAR_DARK, { w: 0.24, thick: 0.10 }));
    // Upturned hipped black-tiled roof + ridge finials + hanging lanterns
    hipped(5.6, 2.75, H - 0.15, 2.25, { lift: 0.48, flat: 2.85, tint: 0.66 });
    ridge(-2.85, 2.85, 0, () => H + 2.14, { kind: 'fine', tint: 0.48 });
    chiwen(-2.85, 0, H + 2.12, { dir: -1, scale: 0.85 });
    chiwen(2.85, 0, H + 2.12, { dir: 1, scale: 0.85 });
    for (const sx of [-1.45, 1.45]) for (const sy of [-D * 0.5 - 0.22, D * 0.5 + 0.22]) {
      lantern(sx, sy, H - 0.72, 0.19, [1.0, 0.78, 0.44], 0.34);
    }
  });
}

// ---- 3. Centerpiece: Slim Three-Storey Mingyuan Lookout Tower (明远楼, 4.6 x 4.6 m, 11.0 m high — canon #39!)
export function mingyuanTower() {
  within([0, -1.5, 0], {}, () => {
    const hw = 2.35; // 4.7 m outer base
    const z1 = 3.45; // first wooden watch floor (canon: 3.4 m!)
    const z2 = 6.15; // second wooden watch floor
    const z3 = 8.45; // upper roof eaves -> peak at 11.05 m exact canon height!

    contactAO(0, 0, 0.01, 3.4, 3.4, 0.50);
    // the two stairs, and the holes they go up through: x0, y0, x1, y1
    const H1 = [-1.12, -1.35, -0.3, 0.95], H2 = [0.3, -0.95, 1.12, 0.8], deck = (r, z, thick, h) => { for (const [a, b, c, d] of [[-r, -r, r, h[1]], [-r, h[3], r, r], [-r, h[1], h[0], h[3]], [h[2], h[1], r, h[3]]]) block('board', [(a + c) / 2, (b + d) / 2, z], [c - a, d - b, thick], { scale: 2, grain: 1, tint: CEDAR_DARK, keep: true, even: true }); };
    // Ground floor (z = 0..3.45 m): four massive cut-granite & grey-brick corner piers forming open walkable cross-arches!
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      block('stone', [sx * 1.82, sy * 1.82, 0.55], [1.18, 1.18, 1.10], { r: 0.022, rough: 0.006, tint: STONE_DARK, keep: true });
      block('brick', [sx * 1.82, sy * 1.82, 2.25], [1.06, 1.06, 2.35], { r: 0.016, tint: BRICK_TINT, keep: true });
    }
    // Timber floor deck & heavy lintel girders spanning all 4 faces at z1 = 3.45 m
    for (const s of [-1, 1]) {
      beam([-hw, s * 1.82, z1 - 0.16], [hw, s * 1.82, z1 - 0.16], 0.24, 0.28, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      beam([s * 1.82, -hw, z1 - 0.16], [s * 1.82, hw, z1 - 0.16], 0.24, 0.28, { mat: 'timber', tint: CEDAR_DARK, keep: true });
    }
    deck(2.225, z1, 0.14, H1);
    // First-storey sweeping skirt eave around the 3.45 m terrace
    hipped(3.35, 3.35, z1 - 0.22, 1.65, { lift: 0.36, cut: 0.42, tint: 0.68 });

    // Second Storey (z = 3.45..6.15 m): open four-sided timber watch gallery with railings & steep interior ladder!
    const g1 = 1.92;
    for (const sx of [-g1, 0, g1]) for (const sy of [-g1, g1]) {
      column(sx, sy, z1 + 0.06, z2, 0.14, { tint: CEDAR, base: false });
      dougong(sx, sy, z2 - 0.10, { scale: 0.78, tint: CEDAR_DARK, beamTint: INK_SLATE });
    }
    for (const sx of [-g1, g1]) column(sx, 0, z1 + 0.06, z2, 0.14, { tint: CEDAR, base: false });
    for (const s of [-1, 1]) {
      beam([-g1 - 0.2, s * g1, z2 - 0.12], [g1 + 0.2, s * g1, z2 - 0.12], 0.16, 0.22, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      beam([s * g1, -g1 - 0.2, z2 - 0.12], [s * g1, g1 + 0.2, z2 - 0.12], 0.16, 0.22, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      // Open carved timber railings on all 4 sides
      for (const rz of [0.22, 0.88]) {
        beam([-g1, s * g1, z1 + rz], [g1, s * g1, z1 + rz], 0.055, 0.065, { mat: 'timber', tint: CEDAR_DARK, keep: true });
        beam([s * g1, -g1, z1 + rz], [s * g1, g1, z1 + rz], 0.055, 0.065, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      }
      for (let i = 1; i < 12; i++) {
        const p = mix(-g1, g1, i / 12);
        beam([p, s * g1, z1 + 0.22], [p, s * g1, z1 + 0.88], 0.03, 0.03, { mat: 'timber', up: UP, tint: CEDAR });
        beam([s * g1, p, z1 + 0.22], [s * g1, p, z1 + 0.88], 0.03, 0.03, { mat: 'timber', up: UP, tint: CEDAR });
      }
    }
    // Second-storey skirt eave & floor deck at z2 = 6.15 m
    deck(1.925, z2, 0.12, H2);
    hipped(2.95, 2.95, z2 - 0.20, 1.45, { lift: 0.34, cut: 0.42, tint: 0.66 });

    // Third Storey (z = 6.15..8.45 m): slim top lookout gallery with 明远楼 plaque, steep ladder & big limp blank watch flag (#39!)
    const g2 = 1.60;
    for (const sx of [-g2, g2]) for (const sy of [-g2, g2]) {
      column(sx, sy, z2 + 0.06, z3, 0.13, { tint: CEDAR, base: false });
      dougong(sx, sy, z3 - 0.10, { scale: 0.72, tint: CEDAR_DARK, beamTint: INK_SLATE });
    }
    for (const s of [-1, 1]) {
      beam([-g2 - 0.18, s * g2, z3 - 0.10], [g2 + 0.18, s * g2, z3 - 0.10], 0.15, 0.20, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      beam([s * g2, -g2 - 0.18, z3 - 0.10], [s * g2, g2 + 0.18, z3 - 0.10], 0.15, 0.20, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      beam([-g2, s * g2, z3 - 0.34], [g2, s * g2, z3 - 0.34], 0.12, 0.14, { mat: 'timber', tint: INK_SLATE, keep: true });
      for (const rz of [0.20, 0.84]) {
        beam([-g2, s * g2, z2 + rz], [g2, s * g2, z2 + rz], 0.05, 0.06, { mat: 'timber', tint: CEDAR_DARK, keep: true });
        beam([s * g2, -g2, z2 + rz], [s * g2, g2, z2 + rz], 0.05, 0.06, { mat: 'timber', tint: CEDAR_DARK, keep: true });
      }
      for (let i = 1; i < 10; i++) {
        const p = mix(-g2, g2, i / 10);
        beam([p, s * g2, z2 + 0.20], [p, s * g2, z2 + 0.84], 0.028, 0.028, { mat: 'timber', up: UP, tint: CEDAR });
        beam([s * g2, p, z2 + 0.20], [s * g2, p, z2 + 0.84], 0.028, 0.028, { mat: 'timber', up: UP, tint: CEDAR });
      }
    }
    // the stairs, and the two galleries one can stand on
    const t1 = z1 + 0.07, t2 = z2 + 0.06; stair(-0.71, -2.1, 0.95, 0.02, t1, 0.74, CEDAR); stair(0.71, 1.15, -0.95, t1, t2, 0.74, CEDAR);
    const rail = (x0, y0, x1, y1, z) => { for (const q of [0.45, 0.88]) beam([x0, y0, z + q], [x1, y1, z + q], 0.045, 0.05, { mat: 'timber', tint: CEDAR_DARK, keep: true }); for (const [x, y] of [[x0, y0], [x1, y1]]) beam([x, y, z], [x, y, z + 0.94], 0.06, 0.06, { mat: 'timber', up: UP, tint: CEDAR_DARK, keep: true }); };
    rail(H1[2], H1[1], H1[2], H1[3], t1); rail(H1[0], H1[1], H1[2], H1[1], t1); rail(H2[0], H2[1], H2[0], H2[3], t2); rail(H2[0], H2[3], H2[2], H2[3], t2);
    rooms('lookout tower', [-1.95, -1.95, 1.95, 1.95], () => {
      floor(-0.88, -2.2, -0.54, 0.97, 0, { to: t1 }); bar(-0.36, -1.45, -0.3, 0.7, 0.5, 2); bar(-1.14, -1.45, -1.1, 0.7, 0.5, 2); for (const [a, b, c, d] of [[-1.62, -1.62, 1.62, H1[1]], [-1.62, H1[3] - 0.02, 1.62, 1.62], [-1.62, H1[1], H1[0], H1[3]], [H1[2], H1[1], 1.62, H1[3]]]) floor(a, b, c, d, t1); bar(H1[2] - 0.03, H1[1], H1[2] + 0.03, H1[3], t1, t1 + 1); bar(H1[0], H1[1] - 0.03, H1[2], H1[1] + 0.03, t1, t1 + 1);
      floor(0.54, 1.17, 0.88, -0.97, t1, { to: t2 }); bar(0.3, -0.7, 0.35, 0.6, t1 + 0.5, t1 + 2); bar(1.07, -0.7, 1.12, 0.6, t1 + 0.5, t1 + 2); for (const [a, b, c, d] of [[-1.32, -1.32, 1.32, H2[1] + 0.02], [-1.32, H2[3], 1.32, 1.32], [-1.32, H2[1], H2[0], H2[3]], [H2[2], H2[1], 1.32, H2[3]]]) floor(a, b, c, d, t2); bar(H2[0] - 0.03, H2[1], H2[0] + 0.03, H2[3], t2, t2 + 1); bar(H2[0], H2[3] - 0.03, H2[2], H2[3] + 0.03, t2, t2 + 1);
      goal('first gallery', -1.2, 1.35, t1); goal('second gallery', -0.9, 0, t2); spot(1.1, -1.4, t1, Math.PI, 'porter', 'watch'); within([-1.35, -1.3, t1], {}, () => { small.basket(0, 0, 0, 0.18, 0.2); }); within([-1.05, 0.9, t2], {}, () => { tube('timber', [0, 0, 0.3], [0, 0, 0.72], 0.2, { sides: 18, tint: [0.7, 0.12, 0.06], bulge: t => 0.2 + 0.05 * Math.sin(t * Math.PI) }); tube('linen', [0, 0, 0.72], [0, 0, 0.735], 0.195, { sides: 18, tint: [0.9, 0.84, 0.7] }); for (let i = 0; i < 3; i++) beam([0.2 * Math.cos(i * 2.1), 0.2 * Math.sin(i * 2.1), 0], [0.14 * Math.cos(i * 2.1), 0.14 * Math.sin(i * 2.1), 0.34], 0.04, 0.04, { tint: CEDAR_DARK }); bar(-0.22, -0.22, 0.22, 0.22, 0, 0.8); });
    }, { seed: 39, solid: false, low: 3, high: 9 });

    // Hero 明远楼 civic plaque on BOTH South & North faces of the upper watch gallery
    for (const sy of [-g2 - 0.12, g2 + 0.12]) {
      const sgn = Math.sign(sy);
      block('timber', [0, sy, z3 - 0.56], [2.14, 0.12, 0.78], { grain: 0, tint: CEDAR_DARK, keep: true });
      if (sgn < 0) {
        quad('mingyuanPlaque', [-0.98, sy - 0.068, z3 - 0.90], [0.98, sy - 0.068, z3 - 0.90], [0.98, sy - 0.068, z3 - 0.22], [-0.98, sy - 0.068, z3 - 0.22], [0, -1, 0], { tint: 1 });
      } else {
        quad('mingyuanPlaque', [0.98, sy + 0.068, z3 - 0.90], [-0.98, sy + 0.068, z3 - 0.90], [-0.98, sy + 0.068, z3 - 0.22], [0.98, sy + 0.068, z3 - 0.22], [0, 1, 0], { tint: 1 });
      }
    }
    // Big blank pale-canvas watch flag hanging limp from a leaning pole on the 2nd floor gallery (#39!)
    tube('timber', [g1, -g1, z1 + 0.4], [g1 + 0.95, -g1 - 0.95, z2 + 2.1], 0.036, { r1: 0.024, sides: 8, tint: CEDAR_DARK, keep: true });
    within([g1 + 0.85, -g1 - 0.85, z2 + 1.95], { angle: 0.72 }, () => {
      cloth(-0.02, 0, 0, 1.05, 2.35, [0.84, 0.80, 0.72], { folds: 2 });
    });

    // Four-slope upturned pyramid tiled roof peaking at z = 11.05 m + bronze corner bells & finial!
    block('dark', [0, 0, z3 + 0.05], [3.2, 3.2, 0.06], { keep: true });
    hipped(2.75, 2.75, z3 - 0.12, 2.15, { lift: 0.56, flat: 0.0, tint: 0.64 });
    tube('stone', [0, 0, z3 + 1.98], [0, 0, z3 + 2.72], 0.18, {
      sides: 12, rows: 10, tint: STONE_DARK, keep: true,
      bulge: t => 0.04 + 0.16 * Math.max(0, Math.sin(t * 7.5)) * (1 - 0.68 * t)
    });
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      eaveBell(sx * 2.84, sy * 2.84, z3 + 0.34, 0.88);
    }
    // Warm watch-lanterns hanging under the ground arch & upper watch galleries
    lantern(0, 0, z1 - 0.52, 0.21, [1.0, 0.76, 0.42], 0.36);
    for (const sy of [-g1 - 0.18, g1 + 0.18]) lantern(0, sy, z2 - 0.58, 0.19, [1.0, 0.76, 0.42], 0.34);
  });
}

// ---- 4. All 16 Parallel Rows of Imperial Examination Cells (8 West + 8 East, 14 Cells Each = 224 Cells!)
// Spacing: each cell row is 1.45 m deep + 1.45 m narrow passage = 2.90 m row-to-row pitch!
// Rows sit at y = -18.5, -15.6, -12.7, -9.8, -6.9, -4.0, +4.2, +7.1, +10.0 (leaving clean space around Mingyuan Tower!)
export const ROW_YS = [-18.5, -15.4, -12.3, -9.2, -6.1, 3.2, 6.3, 9.4];

export function examCellQuadrant(side, i0, i1) {
  for (let idx = i0; idx < i1; idx++) {
    const ry = ROW_YS[idx];
    if (side < 0) {
      examCellRow(-4.3, ry, { cells: 14, dir: -1, litCell: idx === 2 ? 4 : -1, seed: 100 + idx * 17, plaqueIndex: idx });
    } else {
      examCellRow(4.3, ry, { cells: 14, dir: 1, litCell: idx === 5 ? 6 : -1, seed: 200 + idx * 19, plaqueIndex: idx });
    }
  }
}

export function examLaneLamps() {
  for (const ly of [-17.0, -8.0, 5.0, 12.8]) {
    lampPost(-3.9, ly, 1);
    lampPost(3.9, ly, -1);
  }
}

// ---- 5. Walkable North Clerks' Hall & Paper Store (至公堂 / 卷房, 11.4 x 5.6 m — canon #40 exam_store!)
export function clerksHallAndStore() {
  within([0, 18.2, 0], {}, () => {
    const W = 11.4, D = 5.6, H = 3.45, halfW = W / 2;
    contactAO(0, D * 0.5, 0.01, 6.4, 3.4, 0.46);
    // Raised cut-granite hall platform (z = 0.24 m) + central front entry stone steps
    block('stone', [0, D * 0.5 - 0.45, 0.12], [W + 1.0, D + 1.5, 0.24], { grain: 0, r: 0.02, tint: STONE_DARK, keep: true });
    block('stone', [0, -1.45, 0.06], [3.6, 0.72, 0.12], { grain: 0, r: 0.018, tint: STONE, keep: true });

    // Front portico columns + wide open central doorway (2.4 m wide) & flanking recessed oiled-paper lattice windows!
    const pXs = [-5.4, -2.7, -1.25, 1.25, 2.7, 5.4];
    for (const cx of pXs) {
      column(cx, -0.92, 0.24, H, 0.16, { tint: CEDAR, base: true });
      dougong(cx, -0.92, H - 0.10, { scale: 0.80, tint: CEDAR_DARK, beamTint: INK_SLATE });
    }
    beam([-halfW - 0.2, -0.92, H - 0.12], [halfW + 0.2, -0.92, H - 0.12], 0.18, 0.24, { mat: 'timber', tint: CEDAR_DARK, keep: true });
    beam([-halfW, -0.92, H - 0.40], [halfW, -0.92, H - 0.40], 0.14, 0.16, { mat: 'timber', tint: INK_SLATE, keep: true });
    // Carved civic signboard (至 公 堂) centered above the portico!
    block('timber', [0, -1.04, H - 0.56], [2.64, 0.12, 0.86], { grain: 0, tint: CEDAR_DARK, keep: true });
    quad('hallPlaque', [-1.22, -1.11, H - 0.94], [1.22, -1.11, H - 0.94], [1.22, -1.11, H - 0.18], [-1.22, -1.11, H - 0.18], [0, -1, 0], { tint: 1 });

    // Hall exterior brick & lime walls (front wall at y=0 with wide open double door + 2 large lattice windows)
    wall('brick', -halfW, halfW, 0.24, 1.25, 0, { holes: [[-1.22, 1.22, 0.24, 2.65]], tint: BRICK_TINT, shift: 61 });
    wall('lime', -halfW, halfW, 1.25, H, 0, {
      holes: [[-1.22, 1.22, 0.24, 2.65], [-4.55, -2.05, 1.25, 2.60], [2.05, 4.55, 1.25, 2.60]], tint: LIME_TINT, shift: 67
    });
    // Back, West & East solid 0.28 m thick brick+plaster enclosure walls (watertight from BOTH inside & outside!)
    block('brick', [0, D, 0.74], [W + 0.28, 0.28, 1.02], { tint: BRICK_TINT, keep: true });
    block('lime', [0, D, 2.35], [W + 0.28, 0.28, 2.22], { tint: LIME_TINT, keep: true });
    for (const sx of [-halfW, halfW]) {
      block('brick', [sx, D * 0.5, 0.74], [0.28, D + 0.28, 1.02], { tint: BRICK_TINT, keep: true });
      block('lime', [sx, D * 0.5, 2.35], [0.28, D + 0.28, 2.22], { tint: LIME_TINT, keep: true });
    }
    // Interior timber ceiling & roof beams so walking inside looks rich & authentic!
    block('board', [0, D * 0.5, H - 0.04], [W - 0.1, D - 0.1, 0.08], { scale: 2, tint: CEDAR_DARK, keep: true });
    for (let bx = -4.0; bx <= 4.01; bx += 2.0) beam([bx, 0.1, H - 0.22], [bx, D - 0.1, H - 0.22], 0.14, 0.20, { mat: 'timber', tint: CEDAR_DARK, keep: true });
    // Open double timber doors swung wide inward into the Clerks' Hall
    within([-1.20, 0.10, 0.24], { angle: 1.28 }, () => boards(0, 1.18, 0, 0, 2.40, CEDAR_DARK, { w: 0.22, thick: 0.06 }));
    within([1.20, 0.10, 0.24], { mirrored: true, angle: -1.18 }, () => boards(0, 1.18, 0, 0, 2.40, CEDAR_DARK, { w: 0.22, thick: 0.06 }));
    // Flanking recessed warm oiled-paper lattice windows
    for (const [wx0, wx1] of [[-4.55, -2.05], [2.05, 4.55]]) {
      const wcx = (wx0 + wx1) * 0.5;
      block('timber', [wcx, -0.02, 1.22], [2.62, 0.22, 0.09], { grain: 0, tint: CEDAR_DARK, keep: true });
      block('timber', [wcx, -0.02, 2.64], [2.62, 0.22, 0.09], { grain: 0, tint: CEDAR_DARK, keep: true });
      block('oiledPaper', [wcx, 0.16, 1.93], [2.46, 0.05, 1.32], { keep: true });
      for (let gx = wx0 + 0.42; gx < wx1 - 0.1; gx += 0.42) beam([gx, 0.10, 1.25], [gx, 0.10, 2.60], 0.026, 0.03, { mat: 'timber', up: UP, tint: CEDAR_DARK });
      for (const gz of [1.62, 2.00, 2.34]) beam([wx0, 0.10, gz], [wx1, 0.10, gz], 0.026, 0.03, { mat: 'timber', tint: CEDAR_DARK });
    }

    // FULL WALKABLE CLERKS' PAPER STORE INTERIOR (#40 exam_store!):
    pigeonholeWall(0, D - 0.36, 0.24, { w: 9.2, h: 2.26 });
    clerksFurnishings(-0.4, 2.65, 0.24);
    hall('hall of the clerks', -halfW + 0.15, 0.1, halfW - 0.15, D - 0.15, 0.24, { high: 3.2, tiles: true, light: [[0, 0, 1.6, 5], [-3.3, 0, 2.1, 2], [3.3, 0, 2.1, 2]], goals: [['middle', 0, 1.2], ['west end', -4.7, 3], ['east end', 4.4, 3]], lamps: [[0, 2.6, H - 0.6, 1, 9]], spots: [[-0.4, 3.6, 0.24, Math.PI, 'elder', 'read']] });
    lantern(0, 2.6, H - 0.58, 0.20, [1.0, 0.78, 0.44], 0.34);
    for (const lx of [-2.2, 2.2]) lantern(lx, -1.08, H - 0.72, 0.19, [1.0, 0.78, 0.44], 0.34);

    // Grand upturned hipped black-tiled roof over the Clerks' Hall
    within([0, D * 0.5 - 0.45], {}, () => {
      hipped(6.8, 4.15, H - 0.12, 2.55, { lift: 0.52, flat: 3.65, tint: 0.65 });
      ridge(-3.65, 3.65, 0, () => H + 2.46, { kind: 'fine', tint: 0.48 });
      chiwen(-3.65, 0, H + 2.44, { dir: -1, scale: 0.92 });
      chiwen(3.65, 0, H + 2.44, { dir: 1, scale: 0.92 });
    });
  });

  // two side rooms of the hall: the keeper who still looks after the empty place, and the store of old desks
  for (const [name, x, use, door, label] of [['lodge of the keeper', -20.2, 'poor', 'r', '守門所'], ['copying office', 14.6, 'study', 'l', '謄錄所']]) { chamber(name, x, x + 5.6, 19.4, 23.8, 0.12, 2.7, { out: 'brick', tint: BRICK_TINT, tone: LIME_TINT, woodwork: CEDAR_DARK, doors: [['f', 2.3, 3.3]], windows: [['f', 0.6, 1.8, 1, 2.1], ['f', 3.8, 5.0, 1, 2.1]], room: use, floorMat: 'pavers', seed: 530 + (x > 0) }); block('stone', [x + 2.8, 21.4, 0.05], [6, 5, 0.1], { tint: STONE_DARK, keep: true }); sign(label, x + 2.8, 19.36, 2.52, 1.1);
    within([x + 2.8, 21.6, 0], {}, () => { const R = Math.hypot(2.75, 1.35); for (const s of [-1, 1]) tiled((u, v) => [u, s * 2.75 * (1 - v / R), 2.76 + 1.35 * (v / R)], -3.05, 3.05, R, { tint: 0.65, rafters: 0 }); for (const q of [0, 1]) within([q ? 2.8 : -2.8, q ? -2.2 : 2.2], { quarter: q ? 1 : -1 }, () => wall('brick', 0, 4.4, 2.75, u => 2.8 + 1.28 * (1 - Math.abs(u - 2.2) / 2.75), 0, { tint: BRICK_TINT })); ridge(-3.05, 3.05, 0, () => 4.07, { kind: 'plain', tint: 0.48 }); }); }

  // Two ancient courtyard cypresses & bamboo copses framing the northern forecourt outside the Clerks' Hall!
  within([-10.5, 16.5, 0], {}, () => cypress(7.8, 31, { ribbons: false }));
  within([10.5, 16.5, 0], {}, () => cypress(8.2, 47, { ribbons: false }));
  within([-24.5, 18.5, 0], {}, () => bambooClump(5.4, 15));
  within([24.5, 18.5, 0], {}, () => bambooClump(5.4, 29));
}
