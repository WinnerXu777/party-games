// Landmarks of Quarter 6: County Courthouse & Jail (县衙 / 大堂 / 监牢, 74 x 48 m — canon #41–#45):
// - 74 x 48 m walled civic compound (x in -37..+37, y in -24..+24) with bare paved forecourt & central ceremonial stone path
// - South Three-Door Courthouse Gate (县衙大门, 12 x 6 m, ridge 7 m, plain black doors) with the iconic 1.2 m red grievance drum (#42)
// - Grand Walkable Open-Front Courtroom (县衙大堂, 16 x 10 m, ceiling 5 m) with raised 4x3x0.4 m dais, magistrate desk, gavel,
//   tally-stick holder, faded sun-over-waves screen, two racks of blank wooden warning boards, and worn kneeling hollows (#43)
// - East Row of Clerks' Offices (六房, 22 x 5.5 m) with covered timber veranda facing the forecourt
// - West Walled Jail Yard (16 x 20 m) & Walkable Dark Jailhouse (监牢, 1.6 m passage, 2.34 m ceiling) with 5 timber-barred cells:
//   first 4 chained shut, last cell standing OPEN with a steaming bowl of white rice on the stone floor before it (#44–#45)!
// - 360° distant 1910 town roof closure & south spirit screen wall (照壁)
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  contactAO, quad, chiwen, eaveBell, plinth, column, queti, dougong, cypress, bambooClump,
  BLACK_WOOD, DARK_WOOD, WARM_WOOD, INK_SLATE, BRICK_TINT, LIME_TINT, STRAW_TINT,
  grievanceDrum, courtroomFurnishings, jailCell, steamingRiceBowl
} from './courthouse-kit.js';
import { chamber, hall, sign, hangLantern, bar, spot, floor, furnish } from '../town-1910/chamber.js';
import { paving, hipped, lampPost, streetWall } from '../canal-street/landmarks.js';

// Exact world position of the steaming bowl of white rice in front of the open last jail cell (#44!)
export const RICE_BOWL_POS = [-27.62, 4.25, 0.04];

// ---- 1. Compound Paving, Ceremonial Stone Path, High Perimeter Walls & South Spirit Screen (照壁)
export function compoundGroundAndWalls() {
  // Continuous full-compound earth underlayment inside the 74 x 48 m perimeter so ZERO sky void ever appears!
  const apron = (x0, x1, y0, y1, z = -0.04, tint = 0.62) =>
    skin('mud', (a, b) => [mix(x0, x1, a), mix(y0, y1, b), z], 6, 6, { uv: (a, b, p) => [p[0] / 3.0, p[1] / 3.0], tint });
  apron(-37.4, 37.4, -24.4, 24.4, -0.015, 0.56);

  // Bare stone-flagged Courthouse Forecourt (x in -17..+26, y in -24..+23) + elevated central stone processional path!
  paving(-17.0, 26.5, -24.0, 23.5, { long: 1.24, wide: 0.64, tint: 0.86 });
  // Raised central ceremonial stone path (甬道) running straight from Courthouse Gate to Grand Courtroom!
  block('stone', [0, -3.5, 0.045], [3.6, 30.0, 0.09], { grain: 0, r: 0.018, tint: STONE, keep: true });
  // Outer south plaza before the Courthouse Gate & grievance drum (y in -32..-24)
  paving(-16.0, 16.0, -32.0, -23.8, { long: 1.20, wide: 0.62, tint: 0.84 });
  // West Walled Jail Yard paving (x in -36.5..-17.0, y in -16.0..+12.0) + rear/side margins
  paving(-36.5, -17.0, -23.5, 23.5, { long: 1.16, wide: 0.60, tint: 0.78 });
  paving(26.5, 36.5, -23.5, 23.5, { long: 1.16, wide: 0.60, tint: 0.82 });

  // the lanes round the compound
  paving(-42.6, 42.6, 24.2, 29.8, { long: 1.16, wide: 0.60, tint: 0.8 }); paving(-42.6, 42.6, -44.2, -32.0, { long: 1.2, wide: 0.62, tint: 0.82 });
  for (const s of [-1, 1]) { paving(s < 0 ? -42.6 : 37.2, s < 0 ? -37.2 : 42.6, -32.0, 24.2, { long: 1.16, wide: 0.60, tint: 0.8 }); paving(s < 0 ? -37.2 : 16.0, s < 0 ? -16.0 : 37.2, -32.0, -23.7, { long: 1.2, wide: 0.6, tint: 0.8 }); }

  // Sparse tufts of weathered grass in far corners & jail yard cracks
  if (fine) {
    chance(410, 19);
    for (let i = 0; i < 65; i++) {
      const wx = U(-35.0, 35.0), wy = U(-22.0, 21.0);
      if (Math.abs(wx) < 10 && wy > -18 && wy < 19) continue; // keep bare central forecourt & courtroom clean!
      if (wx > -32 && wx < -26 && wy > -11 && wy < 7) continue; // keep jail interior clean
      tuft(wx, wy, 0.0, U(0.08, 0.22), 6);
    }
  }

  // High 3.8 m grey-brick & whitewash Courthouse Compound Perimeter Wall (74 x 48 m: x = -37..+37, y = -23.5..+24.0)
  within([-37.0, -23.5], {}, () => streetWall(30.8, 3.8, { mat: 'lime', shift: 11 })); // South-west wall up to Gate
  within([6.2, -23.5], {}, () => streetWall(30.8, 3.8, { mat: 'lime', shift: 17 }));   // South-east wall
  within([37.0, 24.0], { quarter: 2 }, () => streetWall(74.0, 3.8, { mat: 'lime', shift: 23 })); // North wall
  within([-37.0, 24.0], { quarter: -1 }, () => streetWall(47.5, 3.8, { mat: 'lime', shift: 31 })); // West wall
  within([37.0, -23.5], { quarter: 1 }, () => streetWall(47.5, 3.8, { mat: 'lime', shift: 37 }));  // East wall

  // Solemn stone & brick Spirit Screen Wall (照壁) standing across the south street facing the Courthouse Gate (y = -32.2)
  within([0, -32.2, 0], {}, () => {
    contactAO(0, 0, 0.01, 6.2, 0.85, 0.42);
    block('stone', [0, 0, 0.24], [11.6, 0.92, 0.48], { tint: STONE_DARK, keep: true });
    block('brick', [0, 0, 2.05], [11.0, 0.64, 3.20], { tint: BRICK_TINT, keep: true });
    block('lime', [0, 0, 2.15], [9.4, 0.68, 2.40], { tint: LIME_TINT, keep: true });
    const rL = Math.hypot(0.68, 0.45);
    for (const s of [-1, 1]) tiled((u, v) => [u, s * 0.68 * (1 - v / rL), 3.60 + 0.45 * (v / rL)], -5.9, 5.9, rL, { tint: 0.64, rafters: 0 });
    ridge(-5.9, 5.9, 0, () => 4.08, { kind: 'fine', tint: 0.48 });
  });
}

// ---- 2. South Three-Door Courthouse Gate (县衙大门, 12 x 6 m, ridge 7 m) + Red Grievance Drum (#42!)
export function courthouseGate() {
  within([0, -21.5, 0], {}, () => {
    const W = 12.2, D = 6.0, H = 4.25; // exact canon #42: 12 x 6 m, middle door 3 x 3.2 m, ridge 7 m!
    const hx = W * 0.5, hy = D * 0.5;
    contactAO(0, 0, 0.01, hx + 0.8, hy + 0.8, 0.48);

    // Raised cut-granite gatehouse platform & approach steps
    block('stone', [0, 0, 0.10], [W + 0.8, D + 0.8, 0.20], { grain: 0, r: 0.02, tint: STONE_DARK, keep: true });
    // Solid brick side wings framing the THREE doorways: center 3.0 m (-1.5..+1.5), left (-4.4..-2.5), right (+2.5..+4.4)!
    for (const [px, pw] of [[-5.35, 1.5], [-2.0, 1.0], [2.0, 1.0], [5.35, 1.5]]) {
      block('brick', [px, 0, H * 0.5], [pw, D - 0.8, H], { tint: BRICK_TINT, keep: true });
    }
    // Front & rear dark charcoal-black timber portico columns + heavy overhead architraves
    for (const sy of [-hy, hy]) {
      for (const cx of [-5.8, -2.0, 2.0, 5.8]) {
        column(cx, sy, 0.20, H, 0.19, { tint: BLACK_WOOD, base: true });
        dougong(cx, sy, H - 0.10, { scale: 0.86, tint: BLACK_WOOD, beamTint: INK_SLATE });
      }
      beam([-hx - 0.2, sy, H - 0.12], [hx + 0.2, sy, H - 0.12], 0.20, 0.26, { mat: 'timber', tint: BLACK_WOOD, keep: true });
      beam([-hx, sy, H - 0.46], [hx, sy, H - 0.46], 0.16, 0.18, { mat: 'timber', tint: INK_SLATE, keep: true });
    }
    // Lintels over all three doorways (center 3.2 m high, side doors 2.85 m high)
    block('brick', [0, 0, 3.75], [3.2, 0.42, 0.95], { tint: BRICK_TINT, keep: true });
    for (const sx of [-3.45, 3.45]) block('brick', [sx, 0, 3.55], [2.0, 0.42, 1.35], { tint: BRICK_TINT, keep: true });

    // Plain charcoal-black plank doors (#42): central 3.0 x 3.2 m double doors swung wide open, side doors ajar!
    within([-1.48, -0.18, 0.18], { angle: 1.24 }, () => boards(0, 1.48, 0, 0, 3.16, BLACK_WOOD, { w: 0.24, thick: 0.10 }));
    within([1.48, -0.18, 0.18], { mirrored: true, angle: -1.16 }, () => boards(0, 1.48, 0, 0, 3.16, BLACK_WOOD, { w: 0.24, thick: 0.10 }));
    within([-4.35, -0.18, 0.18], { angle: 0.32 }, () => boards(0, 0.92, 0, 0, 2.78, BLACK_WOOD, { w: 0.22, thick: 0.08 }));
    within([4.35, -0.18, 0.18], { mirrored: true, angle: -0.25 }, () => boards(0, 0.92, 0, 0, 2.78, BLACK_WOOD, { w: 0.22, thick: 0.08 }));

    // Carved civic signboard (县 衙) mounted prominently over both South & North facades!
    for (const sy of [-hy, hy]) {
      const sgn = Math.sign(sy);
      block('timber', [0, sy + sgn * 0.10, H - 0.62], [2.46, 0.14, 0.90], { tint: BLACK_WOOD, keep: true });
      if (sgn < 0) {
        quad('gatePlaque', [-1.14, sy - 0.18, H - 1.02], [1.14, sy - 0.18, H - 1.02], [1.14, sy - 0.18, H - 0.22], [-1.14, sy - 0.18, H - 0.22], [0, -1, 0], { tint: 1 });
      } else {
        quad('gatePlaque', [1.14, sy + 0.18, H - 1.02], [-1.14, sy + 0.18, H - 1.02], [-1.14, sy + 0.18, H - 0.22], [1.14, sy + 0.18, H - 0.22], [0, 1, 0], { tint: 1 });
      }
    }

    // Grand dark-tiled hipped roof peaking right at 7.0 m (#42) + chiwen finials & hanging gate lanterns
    hipped(7.35, 3.95, H - 0.14, 2.85, { lift: 0.52, flat: 3.85, tint: 0.64 });
    ridge(-3.85, 3.85, 0, () => H + 2.76, { kind: 'fine', tint: 0.48 });
    chiwen(-3.85, 0, H + 2.74, { dir: -1, scale: 0.95 });
    chiwen(3.85, 0, H + 2.74, { dir: 1, scale: 0.95 });
    for (const sx of [-1.8, 1.8]) for (const sy of [-hy - 0.25, hy + 0.25]) {
      lantern(sx, sy, H - 0.78, 0.20, [1.0, 0.78, 0.42], 0.36);
    }
  });

  // Canon #42 Iconic Large Red-Painted Grievance Drum (鸣冤鼓, 1.2 m across on 1.4 m stand) on the LEFT outside the gate!
  grievanceDrum(-5.6, -25.8, 0, { angle: 0.16 });
}

// ---- 3. Grand Open-Front Courtroom (县衙大堂, 16 x 10 m, ceiling 5.0 m — canon #43!)
export function grandCourtroom() {
  within([0, 11.5, 0], {}, () => {
    const W = 16.0, D = 10.0, H = 5.0; // exact canon #43: 16 x 10 m, ceiling 5 m!
    const hx = W * 0.5, hy = D;
    contactAO(0, D * 0.5, 0.01, hx + 1.0, D * 0.5 + 1.0, 0.50);

    // Raised cut-granite hall platform (z = 0.36 m) with wide 5.2 m central granite steps down to forecourt!
    block('stone', [0, D * 0.5 - 0.5, 0.18], [W + 1.4, D + 1.8, 0.36], { grain: 0, r: 0.022, tint: STONE_DARK, keep: true });
    block('stone', [0, -1.65, 0.12], [5.4, 0.65, 0.24], { grain: 0, tint: STONE, keep: true });
    block('stone', [0, -2.25, 0.06], [5.4, 0.65, 0.12], { grain: 0, tint: STONE, keep: true });

    // COMPLETELY OPEN SOUTH COLONNADE FRONT (y = 0) with 6 monumental charcoal-black timber columns & dougong brackets!
    const colXs = [-7.6, -4.6, -1.8, 1.8, 4.6, 7.6];
    for (const cx of colXs) {
      column(cx, 0, 0.36, H, 0.21, { tint: BLACK_WOOD, base: true });
      dougong(cx, 0, H - 0.12, { scale: 0.92, tint: BLACK_WOOD, beamTint: INK_SLATE });
    }
    beam([-hx - 0.3, 0, H - 0.14], [hx + 0.3, 0, H - 0.14], 0.22, 0.30, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    beam([-hx, 0, H - 0.52], [hx, 0, H - 0.52], 0.18, 0.20, { mat: 'timber', tint: INK_SLATE, keep: true });

    // Carved civic courtroom plaque (明 镜 高 悬) hanging proudly under the open front eaves!
    block('timber', [0, -0.18, H - 0.72], [3.34, 0.14, 0.96], { tint: BLACK_WOOD, keep: true });
    quad('courtPlaque', [-1.58, -0.26, H - 1.15], [1.58, -0.26, H - 1.15], [1.58, -0.26, H - 0.29], [-1.58, -0.26, H - 0.29], [0, -1, 0], { tint: 1 });

    // Solid watertight 0.32 m thick East, West & North enclosure walls (brick dado + weathered lime plaster)
    block('brick', [0, D, 1.05], [W + 0.32, 0.32, 1.50], { tint: BRICK_TINT, keep: true });
    block('lime', [0, D, 3.45], [W + 0.32, 0.32, 3.35], { tint: LIME_TINT, keep: true });
    for (const sx of [-hx, hx]) {
      block('brick', [sx, D * 0.5, 1.05], [0.32, D + 0.32, 1.50], { tint: BRICK_TINT, keep: true });
      block('lime', [sx, D * 0.5, 3.45], [0.32, D + 0.32, 3.35], { tint: LIME_TINT, keep: true });
    }
    // Interior structural colonnade & exposed 5 m dark timber ceiling trusses (zero sky leaks!)
    for (const bx of [-4.6, -1.8, 1.8, 4.6]) {
      column(bx, D - 0.35, 0.36, H, 0.18, { tint: BLACK_WOOD, base: false });
      beam([bx, 0, H - 0.24], [bx, D, H - 0.24], 0.20, 0.28, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    }
    for (const py of [3.2, 6.6]) {
      beam([-hx, py, H - 0.28], [hx, py, H - 0.28], 0.18, 0.24, { mat: 'timber', tint: DARK_WOOD, keep: true });
    }
    // Solid dark-wood ceiling deck sealing the interior courtroom overhead cleanly at z = H = 5.0 m!
    block('board', [0, D * 0.5, H + 0.04], [W + 0.2, D + 0.2, 0.10], { scale: 2, tint: BLACK_WOOD, keep: true });

    // FULL WALKABLE COURTROOM FURNISHINGS (#43): Dais, Magistrate Desk, Gavel, Tally Sticks, High Chair,
    // Faded Red Sun Over Waves Screen, 2 Racks of Blank Wooden Boards & Worn Kneeling Hollows!
    courtroomFurnishings(0, 5.2, 0.36);
    hall('great hall of justice', -hx + 0.2, 0, hx - 0.2, D - 0.2, 0.36, { tiles: true, light: [[-4, 0, 2.2, 9], [0, 0, 2.2, 9], [4, 0, 2.2, 9]], goals: [['court', 0, 2], ['west side', -6.6, 8.6], ['east side', 6.6, 8.6]], spots: [[0, 6.9, 0.8, Math.PI, 'clerk', 'sit'], [-2.6, 4.6, 0.36, 1.57, 'porter', 'guard'], [2.6, 4.6, 0.36, -1.57, 'porter', 'guard']], lamps: [[0, 3, H - 0.95, 1, 11], [-3.2, 3, H - 0.95, 0.8, 10], [3.2, 3, H - 0.95, 0.8, 10]] });

    // Warm courtroom hanging lanterns illuminating the magistrate dais, wave screen & kneeling stones
    for (const lx of [-3.2, 0.0, 3.2]) lantern(lx, 3.0, H - 0.92, 0.22, [1.0, 0.78, 0.44], 0.36);
    for (const lx of [-2.4, 2.4]) lantern(lx, -0.35, H - 0.86, 0.20, [1.0, 0.78, 0.44], 0.34);

    // Grand upturned double-eave hipped black-tiled roof towering over the Grand Courtroom!
    within([0, D * 0.5 - 0.2], {}, () => {
      hipped(9.4, 6.3, H - 0.15, 3.45, { lift: 0.62, flat: 5.2, tint: 0.62 });
      ridge(-5.2, 5.2, 0, () => H + 3.35, { kind: 'fine', tint: 0.48 });
      chiwen(-5.2, 0, H + 3.32, { dir: -1, scale: 1.05 });
      chiwen(5.2, 0, H + 3.32, { dir: 1, scale: 1.05 });
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        eaveBell(sx * 9.5, sy * 6.35, H + 0.35, 0.95);
      }
    });
  });

  // Two ancient forecourt cypresses flanking the ceremonial path & forecourt lamp posts
  within([-11.8, 3.5, 0], {}, () => cypress(8.2, 41, { ribbons: false }));
  within([11.8, 3.5, 0], {}, () => cypress(8.5, 53, { ribbons: false }));
  for (const ly of [-13.0, -4.0, 5.0]) {
    lampPost(-4.2, ly, 1);
    lampPost(4.2, ly, -1);
  }
}

// ---- 4. East Row of Clerks' Offices (六房, 22 x 5.5 m) lining the East Forecourt
export function clerksOffices() {
  within([21.8, -2.5, 0], {}, () => {
    const W = 5.4, L = 21.6, H = 3.25;
    const hx = W * 0.5, hy = L * 0.5;
    contactAO(0, 0, 0.01, hx + 0.8, hy + 0.6, 0.42);
    block('stone', [-0.6, 0, 0.10], [W + 1.8, L + 0.6, 0.20], { tint: STONE_DARK, keep: true });
    // six offices side by side, each with its door and window to the veranda
    const D6 = L / 6, OFFICES = ['吏房', '戶房', '禮房', '兵房', '刑房', '工房'];
    OFFICES.forEach((name, i) => { const y1 = hy - i * D6; chamber(name, -hx, hx, y1 - D6, y1, 0.2, H - 0.05, { mat: 'lime', out: 'brick', tint: BRICK_TINT, tone: LIME_TINT, woodwork: BLACK_WOOD, sides: i === 5 ? 'lrbf' : 'lrb', doors: [['l', 0.35, 1.35, 2.2]], windows: [['l', 1.75, 3.25, 0.95, 2.2]], room: ['office', 'store', 'office', 'office', 'study', 'office'][i], floorMat: 'pavers', seed: 640 + i, extra: () => spot(0.6, y1 - D6 / 2, 0.2, Math.PI / 2, 'clerk', 'write') }); within([-hx - 0.02, y1 - 0.85, 0], { quarter: -1 }, () => sign(name, 0, -0.06, 2.72, 0.92)); });
    // Covered west veranda facing the forecourt with timber columns, lattice windows & 3 clerk doors
    for (let y = -hy + 0.6; y <= hy - 0.5; y += 3.4) {
      column(-hx - 1.25, y, 0.20, H - 0.15, 0.13, { tint: DARK_WOOD, base: true });
    }
    beam([-hx - 1.25, -hy, H - 0.20], [-hx - 1.25, hy, H - 0.20], 0.14, 0.18, { mat: 'timber', tint: BLACK_WOOD, keep: true });
    for (const dy of [-7.2, 0.0, 7.2]) lantern(-hx - 1.35, dy, H - 0.65, 0.16, [1.0, 0.76, 0.40], 0.28);
    // Pitched black-tiled roof running full 22 m north-south
    const rRun = hx + 1.55, rRise = 1.65, rL = Math.hypot(rRun, rRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => [-0.45 + s * rRun * (1 - v / rL), u, H - 0.22 + rRise * (v / rL)], -hy - 0.4, hy + 0.4, rL, { tint: 0.66, rafters: 0 });
    }
    within([-0.45, 0, 0], { quarter: 1 }, () => ridge(-hy - 0.4, hy + 0.4, 0, () => H + 1.48, { kind: 'plain', tint: 0.48 }));
  });
}

// ---- 5. West Walled Jail Yard (16 x 20 m) & Walkable Dark Timber-Barred Jailhouse (#44–#45!)
export function walledJailAndCells() {
  // High 3.6 m grey-brick Jail Yard divider wall at x = -17.0 (y in -15..+9) with an OPEN arched doorway at y = -5.5 (-6.8..-4.2)!
  block('brick', [-17.0, -10.9, 1.8], [0.42, 8.2, 3.6], { tint: BRICK_TINT, keep: true });
  block('brick', [-17.0, 2.4, 1.8], [0.42, 13.2, 3.6], { tint: BRICK_TINT, keep: true });
  block('brick', [-17.0, -5.5, 3.05], [0.48, 2.9, 1.1], { tint: BRICK_TINT, keep: true });
  // South & North jail yard cross-walls closing the 16 x 20 m walled jail yard (x = -36.8..-17.0)
  block('brick', [-26.9, -15.0, 1.8], [19.8, 0.42, 3.6], { tint: BRICK_TINT, keep: true });
  block('brick', [-26.9, 9.0, 1.8], [19.8, 0.42, 3.6], { tint: BRICK_TINT, keep: true });
  // Carved Jail Gate signboard (监 牢) above the jail yard entrance facing east toward the forecourt!
  block('timber', [-16.72, -5.5, 3.05], [0.12, 1.86, 0.72], { tint: BLACK_WOOD, keep: true });
  quad('jailPlaque',
    [-16.65, -6.35, 2.74], [-16.65, -4.65, 2.74],
    [-16.65, -4.65, 3.36], [-16.65, -6.35, 3.36],
    [1, 0, 0], { tint: 1 });
  // Heavy iron-studded jail yard door swung wide open inward
  within([-17.2, -4.25, 0.04], { angle: 2.35 }, () => boards(0, 1.35, 0, 0, 2.42, BLACK_WOOD, { w: 0.22, thick: 0.09 }));

  // WALKABLE LOW DARK JAILHOUSE (#44–#45!):
  // 5 barred timber cells lined along the WEST side (front bars at x = -28.6, cells deep to x = -31.0, each 2.6 m wide along y!)
  // Cell centers: y = -6.5, -3.9, -1.3, +1.3, +3.9 (total cell block y = -7.8..+5.2 = 13.0 m long!)
  // Low dark walkable 1.6 m passage runs along EAST side of bars: x in -28.6..-26.8, y in -8.6..+5.4, ceiling 2.34 m!
  const CELL_YS = [-6.5, -3.9, -1.3, 1.3, 3.9];
  CELL_YS.forEach((cy, idx) => {
    jailCell(-28.6, cy, 0.04, { openDoor: idx === 4, seed: 440 + idx * 13 });
  });
  // Solid brick end walls closing South (y = -7.9) & North (y = +5.3) ends of the jailhouse (with entry door at South end!)
  block('brick', [-29.8, 5.30, 1.25], [2.6, 0.26, 2.50], { tint: BRICK_TINT, keep: true }); // north end of last cell
  block('brick', [-27.6, 5.30, 1.25], [2.0, 0.26, 2.50], { tint: BRICK_TINT, keep: true }); // dark blank north end of corridor!
  // Solid thick EAST corridor wall (x = -26.8, y in -7.8..+5.3, H = 2.42 m) with an open entry doorway at y = -6.4 (-7.3..-5.5)!
  block('brick', [-26.8, -0.1, 1.22], [0.28, 10.9, 2.44], { tint: BRICK_TINT, keep: true });
  block('brick', [-26.8, -7.6, 1.22], [0.28, 0.65, 2.44], { tint: BRICK_TINT, keep: true });
  block('brick', [-26.8, -6.4, 2.15], [0.28, 1.95, 0.56], { tint: BRICK_TINT, keep: true });
  // South end wall closing cell 0 & corridor end (y = -7.9)
  block('brick', [-28.9, -7.9, 1.22], [4.5, 0.26, 2.44], { tint: BRICK_TINT, keep: true });
  // Low heavy dark timber corridor ceiling at z = 2.34 m (#44: ceiling 2.3 m!) + black tiled pitched roof overhead!
  block('board', [-28.9, -1.3, 2.36], [4.6, 13.5, 0.08], { scale: 2, tint: BLACK_WOOD, keep: true });
  for (let by = -7.2; by <= 4.8; by += 1.6) {
    beam([-31.0, by, 2.26], [-26.8, by, 2.26], 0.12, 0.14, { mat: 'timber', tint: BLACK_WOOD, keep: true });
  }
  const jRun = 2.75, jRise = 1.25, jL = Math.hypot(jRun, jRise);
  for (const s of [-1, 1]) {
    tiled((u, v) => [-28.9 + s * jRun * (1 - v / jL), u, 2.32 + jRise * (v / jL)], -8.3, 5.7, jL, { tint: 0.64, moss: 0.55, rafters: 0 });
  }
  within([-28.9, -1.3, 0], { quarter: 1 }, () => ridge(-7.0, 7.0, 0, () => 3.58, { kind: 'plain', tint: 0.48 }));

  // Scattered yellow straw along the damp dark jail corridor floor (#44!)
  if (fine) {
    chance(445, 31);
    for (let i = 0; i < 42; i++) {
      block('straw', [U(-28.45, -27.0), U(-7.4, 4.8), 0.048], [U(0.24, 0.50), U(0.04, 0.09), 0.018], {
        R: turn(0, 0, U(0, 3.14)), tint: STRAW_TINT.map(v => v * U(0.75, 1.0))
      });
    }
  }

  // ICONIC CANON #44 STORY PROP: Steaming bowl of white rice sitting on the stone floor in front of the open last cell!
  steamingRiceBowl(RICE_BOWL_POS[0], RICE_BOWL_POS[1], RICE_BOWL_POS[2]);

  // Dim flickering wall oil-lamps hanging along the dark jail corridor (one near entry, one near the open last cell!)
  lantern(-27.05, -4.8, 1.88, 0.13, [1.0, 0.72, 0.36], 0.24);
  lantern(-27.05, 3.2, 1.88, 0.13, [1.0, 0.72, 0.36], 0.24);
  hall('jailhouse', -31, -7.8, -26.9, 5.2, 0.04, { high: 2.4, goals: [['corridor', -27.7, -1.5], ['open cell', -29.3, 3.6]], lamps: [[-27.25, -4.6, 1.8, 0.7, 7], [-27.25, 3.3, 1.8, 0.8, 7]] });
  // the room of the warders in the north-east corner of the yard
  chamber('warders', -21.6, -17.3, 4.4, 8.7, 0.06, 2.7, { out: 'brick', tint: BRICK_TINT, tone: LIME_TINT, woodwork: BLACK_WOOD, doors: [['f', 0.6, 1.6]], windows: [['f', 2.2, 3.5, 1.0, 2.0], ['l', 1.4, 2.6, 1.1, 2.0]], room: 'poor', floorMat: 'pavers', seed: 651 }); sign('牢頭房', -20.5, 4.34, 2.52, 1.2);
  within([-19.45, 6.55, 0], {}, () => { const R = Math.hypot(2.7, 1.3); for (const s of [-1, 1]) tiled((u, v) => [u, s * 2.7 * (1 - v / R), 2.62 + 1.3 * (v / R)], -2.45, 2.3, R, { tint: 0.64, rafters: 0 }); for (const x of [-2.15, 2.0]) prism('brick', x, x + 0.15, -2.15, 2.15, 2.7, (_, y) => 2.72 + 1.2 * (1 - Math.abs(y ?? 0) / 2.7), { tint: BRICK_TINT, sides: 'fblr' }); ridge(-2.45, 2.3, 0, () => 3.88, { kind: 'plain', tint: 0.48 }); });
  // Jail yard watch-lantern outside the jailhouse doorway
  lampPost(-24.8, -6.4, 1);
}
