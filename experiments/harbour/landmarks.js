// Landmarks of Quarter 7: Harbour Basin (河港码头, 58 x 49 m — canon #46–#50):
// - Rectangular stone harbour basin (28 x 38 m: x in -14..+14, y in -19..+19), stone quays 1.20 m above dark water (#46)
// - Single-arch cut-granite canal bridge closing the north entrance (y = +21.5) + water-landing stone steps & bollards
// - Moored fleet of 7 flat-bottomed wooden cargo boats (11 x 2.8 m, curved bamboo cabins, folded brown sails, steering oars, open hatches #48)
//   arranged side-by-side with walkable 0.5 m gangplanks (#47); ONE distant boat lies noticeably deeper & listed in the water!
// - Walkable East Grain Warehouse (官仓, 18 x 8 m, 5 m ceiling, wide water-side double doors + rear door, two rows timber posts,
//   tall 2.0 x 2.4 m woven bamboo grain bins, narrow 1.2 m aisles between sack walls & hanging beam balance scale #49!)
// - West Quay low dockside sheds, 4.5 m wooden harbour crane with treadle wheel & rope (#50), brown clay jar stacks tied with straw rope (#50),
//   tall 2.4 m fishing-net drying racks (#50), dockside watch-lantern posts & 360° distant 1910 town roof closure
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  contactAO, quad, chiwen, plinth, column, dougong, bambooClump,
  WATER, DECK_Z, HULL_WOOD, DECK_WOOD, TIMBER_DARK, BAMBOO_MAT, SACK_JUTE, STRAW_ROPE,
  mooringBollard, gangplank, cargoBoat, harbourCrane, jarStack, netRack, grainBin, sackStack, balanceScale, dockLanternPost
} from './harbour-kit.js';
import { chamber, hall, sign, bar } from '../town-1910/chamber.js';
import { load, around } from '../town-1910/goods.js';
import { paving, hipped, streetWall, bridge, willow } from '../canal-street/landmarks.js';

export const BASIN = { x0: -14.0, x1: 14.0, y0: -19.0, y1: 19.0 };

// Exact moored cargo fleet layout (shared with page.js so player can walk onto boats & gangplanks!)
// Boats lie mostly parallel along y (oriented North-South, angle = Math.PI/2) or angled gently across the 28 x 38 m basin.
// Note: cargoBoat() runs local x = -5.5..+5.5 (11 m) and local y = -1.4..+1.4 (2.8 m).
// With angle = Math.PI/2, boat runs along world y = cy - 5.5 .. cy + 5.5, width world x = cx - 1.4 .. cx + 1.4!
export const FLEET = [
  // East walkable cluster right beside the Grain Warehouse quay (x = +14) — walkable via gangplanks from quay -> B0 -> B1 -> B2!
  { id: 'B0', x: 11.4, y: -2.0, angle: Math.PI * 0.5, sink: 0.0, list: 0.0, seed: 701, lanternLit: true },
  { id: 'B1', x: 7.4,  y: -1.4, angle: Math.PI * 0.5, sink: 0.0, list: 0.0, seed: 702, lanternLit: false },
  { id: 'B2', x: 3.4,  y: -2.2, angle: Math.PI * 0.5, sink: 0.0, list: 0.0, seed: 703, lanternLit: true },
  // South-central cluster linked from B1/B2
  { id: 'B3', x: 9.2,  y: -13.2, angle: Math.PI * 0.5 + 0.06, sink: 0.0, list: 0.0, seed: 704, lanternLit: false },
  { id: 'B4', x: -3.2, y: -12.6, angle: Math.PI * 0.5 - 0.04, sink: 0.0, list: 0.0, seed: 705, lanternLit: false },
  // West quay cluster near the wooden crane (x = -14)
  { id: 'B5', x: -10.8, y: 1.5, angle: Math.PI * 0.5, sink: 0.0, list: 0.0, seed: 706, lanternLit: true },
  { id: 'B6', x: -6.8,  y: 2.4, angle: Math.PI * 0.5 + 0.04, sink: 0.0, list: 0.0, seed: 707, lanternLit: false },
  // Canon #47 uncanny deeper-floating boat further off across the misted basin (north-west center)!
  { id: 'B7_SINK', x: -2.2, y: 10.6, angle: Math.PI * 0.5 - 0.14, sink: 0.36, list: 0.09, seed: 708, lanternLit: false }
];

// Walkable 0.52 m cleated gangplanks connecting quays <-> boats <-> boats!
export const PLANKS = [
  // East quay (x=14, z=0) down onto Boat B0 deck (x=12.65, z=DECK_Z)
  { a: [14.1, 1.4, 0.02], b: [12.5, 1.4, DECK_Z + 0.04] },
  { a: [14.1, -6.2, 0.02], b: [12.5, -6.2, DECK_Z + 0.04] },
  // Boat B0 <-> Boat B1 <-> Boat B2 (the iconic #47 walkable plank chain over black misted water!)
  { a: [10.1, 1.6, DECK_Z + 0.04], b: [8.7, 1.6, DECK_Z + 0.04] },
  { a: [10.1, -5.8, DECK_Z + 0.04], b: [8.7, -5.8, DECK_Z + 0.04] },
  { a: [6.1, 1.8, DECK_Z + 0.04], b: [4.7, 1.8, DECK_Z + 0.04] },
  { a: [6.1, -5.6, DECK_Z + 0.04], b: [4.7, -5.6, DECK_Z + 0.04] },
  // Boat B0/B1 south to Boat B3
  { a: [9.6, -7.2, DECK_Z + 0.04], b: [9.4, -8.1, DECK_Z + 0.04] },
  // West quay (x=-14, z=0) down onto Boat B5 <-> Boat B6
  { a: [-14.1, 5.2, 0.02], b: [-12.0, 5.2, DECK_Z + 0.04] },
  { a: [-9.5, 5.4, DECK_Z + 0.04], b: [-8.1, 5.4, DECK_Z + 0.04] },
  // South quay (y=-19) onto Boats B3 and B4
  { a: [9.5, -19.1, 0.02], b: [9.5, -17.6, DECK_Z + 0.04] },
  { a: [-3.2, -19.1, 0.02], b: [-3.2, -17.6, DECK_Z + 0.04] }
];

// Bridge deck elevation curve for the North Harbour Bridge spanning the canal entrance (x in -5.6..+5.6, y = 21.6)
export function northBridgeAt(x) {
  const f = clamp(1 - Math.abs(x) / 5.8, 0, 1);
  return 1.38 * smooth(0, 1, f);
}

// ---- 1. Rectangular Stone Basin (28 x 38 m), 1.2 m Granite Quays, North Canal Bridge & Outer Aprons
export function harbourBasinAndQuays() {
  const { x0, x1, y0, y1 } = BASIN;

  // Stone-flagged harbour quays surrounding all 4 sides of the rectangular 28 x 38 m basin!
  paving(x1, 30.0, -28.0, 28.0, { long: 1.20, wide: 0.62, tint: 0.88 }); // East Warehouse Quay
  paving(-30.0, x0, -28.0, 28.0, { long: 1.20, wide: 0.62, tint: 0.86 }); // West Crane & Sheds Quay
  paving(x0, x1, -28.0, y0, { long: 1.20, wide: 0.62, tint: 0.86 });      // South Quay Promenade
  // North Quay shoulders flanking the 10 m wide north canal entrance channel (x in -5.2..+5.2 extends north under bridge!)
  paving(x0, -5.0, y1, 28.0, { long: 1.20, wide: 0.62, tint: 0.88 });
  paving(5.0, x1, y1, 28.0, { long: 1.20, wide: 0.62, tint: 0.88 });

  // Solid cut-granite quay coping & mossy basin retaining walls dropping 1.8 m into the dark water (z = 0 -> -1.8 m)!
  const wallFace = (cx, cy, sx, sy) => {
    block('stone', [cx, cy, -0.88], [sx, sy, 1.80], { grain: 0, r: 0.025, tint: STONE_DARK, keep: true });
    // Overhanging cut-granite quay coping ledge at z = 0
    block('stone', [cx, cy, -0.06], [sx + 0.14, sy + 0.14, 0.18], { grain: 0, r: 0.02, tint: STONE, keep: true });
  };
  wallFace(x1 + 0.35, 0, 0.70, 38.6);                 // East basin wall
  wallFace(x0 - 0.35, 0, 0.70, 38.6);                 // West basin wall
  wallFace(0, y0 - 0.35, 28.6, 0.70);                 // South basin wall
  wallFace(-9.6, y1 + 0.35, 9.2, 0.70);               // North-west basin shoulder
  wallFace(9.6, y1 + 0.35, 9.2, 0.70);                // North-east basin shoulder
  // North canal channel retaining walls continuing north past the stone bridge
  wallFace(-5.35, 36.0, 0.70, 34.0);
  wallFace(5.35, 36.0, 0.70, 34.0);

  // Dark silt basin bed safely beneath WATER = -1.20 (no sky bleed under water edge!)
  skin('mud', (a, b) => [mix(-16, 16, a), mix(-21, 56, b), WATER - 1.15], 4, 4, { tint: 0.18 });

  // the ground under the houses, and the banks of the canal behind them
  const apron = (ax0, ax1, ay0, ay1, tint = 0.60) => skin('mud', (a, b) => [mix(ax0, ax1, a), mix(ay0, ay1, b), -0.04], 6, 6, { uv: (a, b, p) => [p[0] / 3.0, p[1] / 3.0], tint });
  apron(-38, -5.2, 27.8, 53); apron(5.2, 38, 27.8, 53); for (const x of [-7.4, 7.4]) for (const y of [42, 48]) within([x, y, 0], {}, () => willow(6.4, y + x));

  // Stone water-landing steps carved into East & South quay corners down to water level
  for (let i = 0; i < 6; i++) {
    block('stone', [13.65 - i * 0.28, 15.8, -0.10 - i * 0.20], [0.34, 2.4, 0.22], { tint: STONE_DARK, keep: true });
    block('stone', [-9.5, -18.65 + i * 0.28, -0.10 - i * 0.20], [2.4, 0.34, 0.22], { tint: STONE_DARK, keep: true });
  }

  // Carved granite mooring bollards along East, West & South quays
  for (const by of [-15.0, -8.5, -1.5, 5.5, 12.5]) {
    mooringBollard(14.65, by, 0);
    mooringBollard(-14.65, by, 0);
  }
  for (const bx of [-10.0, -3.0, 4.0, 10.0]) mooringBollard(bx, -19.65, 0);

  // Single-arch cut-granite Harbour Entrance Stone Bridge at the North end (y = 21.6, spanning x = -5.6..+5.6 per #46!)
  within([0, 21.6, 0], { quarter: 0 }, () => {
    const span = 11.4, W = 4.2, rise = 1.38;
    // Arched stone bridge deck & cut-granite voussoir barrel vault over the north canal entrance
    skin('stone', (a, b) => {
      const lx = mix(-span * 0.5, span * 0.5, a);
      const ly = mix(-W * 0.5, W * 0.5, b);
      return [lx, ly, northBridgeAt(lx)];
    }, 18, 4, { uv: (a, b) => [a * 8, b * 3], tint: STONE });
    // Solid granite bridge spandrel flanks & semicircular arch ring (clear arch height 2.3 m above WATER!)
    for (const sy of [-W * 0.5, W * 0.5]) {
      for (let i = 0; i < 16; i++) {
        const t0 = i / 16, t1 = (i + 1) / 16;
        const xA = mix(-span * 0.5, span * 0.5, t0), xB = mix(-span * 0.5, span * 0.5, t1);
        const mx = (xA + xB) * 0.5, seg = xB - xA + 0.04;
        const topA = northBridgeAt(xA), topB = northBridgeAt(xB);
        const topZ = (topA + topB) * 0.5;
        const slope = Math.atan2(topB - topA, xB - xA);
        const archZ = Math.abs(mx) < 4.4 ? WATER + 0.15 + Math.sqrt(Math.max(0, 4.4 * 4.4 - mx * mx)) * 0.54 : WATER - 0.8;
        const h = Math.max(0.24, topZ - archZ);
        block('stone', [mx, sy - Math.sign(sy) * 0.24, archZ + h * 0.5], [seg, 0.48, h], { tint: STONE_DARK, keep: true });
        // Smooth sloped stone parapet railing following the arch curve
        block('stone', [mx, sy - Math.sign(sy) * 0.14, topZ + 0.44], [seg + 0.04, 0.24, 0.86], { R: turn(0, -slope, 0), r: 0.02, tint: STONE, keep: true });
      }
      // End bridgehead stone newel posts
      for (const sx of [-span * 0.5, span * 0.5]) {
        block('stone', [sx, sy - Math.sign(sy) * 0.16, 0.62], [0.42, 0.42, 1.24], { r: 0.03, tint: STONE_WARM, keep: true });
      }
    }
    // Bridge lantern posts on north parapet
    dockLanternPost(-5.6, -2.1, 0, { angle: 0 });
    dockLanternPost(5.6, -2.1, 0, { angle: Math.PI });
  });

  // Two weeping harbour willows leaning gracefully over the north bridgehead water
  within([-9.2, 20.5, 0], {}, () => willow(7.2, 11));
  within([9.2, 20.5, 0], {}, () => willow(7.6, 23));
}

// ---- 2. Moored Cargo Fleet (8 flat-bottomed wooden cargo boats + walkable 0.5 m gangplanks, #46–#48)
export function mooredFleetPart(indices) {
  for (const i of indices) {
    const b = FLEET[i];
    cargoBoat(b.x, b.y, b);
  }
}

export function gangplanksAndMoorings() {
  for (const p of PLANKS) gangplank(p.a, p.b);
  // Hemp mooring lines tying boats to quay bollards!
  const lines = [
    [[14.65, -1.5, 0.35], [12.5, -1.5, DECK_Z + 0.3]],
    [[14.65, -8.5, 0.35], [11.6, -6.7, DECK_Z + 0.3]],
    [[-14.65, 5.5, 0.35], [-11.8, 6.2, DECK_Z + 0.3]],
    [[-14.65, -1.5, 0.35], [-11.8, -3.2, DECK_Z + 0.3]],
    [[-3.0, -19.65, 0.35], [-3.2, -17.3, DECK_Z + 0.3]]
  ];
  for (const [a, b] of lines) {
    const mid = [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, Math.min(a[2], b[2]) - 0.16];
    tube('rope', a, mid, 0.018, { sides: 5, tint: STRAW_ROPE });
    tube('rope', mid, b, 0.018, { sides: 5, tint: STRAW_ROPE });
  }
}

// ---- 3. Walkable East Grain Warehouse (官仓, 18 x 8 m, ceiling 5 m — canon #49!)
export function grainWarehouse() {
  // Runs along East quay at x = +16.8..+24.8 (8.0 m deep), y = -9.0..+9.0 (18.0 m long)!
  // Water-side WEST facade at local x = -4.0 (world x = +16.8) has TWO wide 3.2 m open double cargo doors!
  // Rear EAST wall at local x = +4.0 (world x = +24.8) has a smaller 1.4 m rear alley doorway!
  within([20.8, 0.0, 0], {}, () => {
    const W = 8.0, L = 18.0, H = 5.0; // exact canon #49: 18 x 8 m, ceiling 5 m!
    const hx = W * 0.5, hy = L * 0.5;
    contactAO(0, 0, 0.01, hx + 0.8, hy + 0.8, 0.45);

    // Raised cut-stone warehouse floor plinth (z = 0.18 m) + stone loading ramps at both water-side doors
    block('stone', [0, 0, 0.09], [W + 0.4, L + 0.4, 0.18], { grain: 0, r: 0.02, tint: STONE_DARK, keep: true });
    for (const dy of [-4.2, 4.2]) {
      block('stone', [-hx - 0.55, dy, 0.06], [1.1, 3.6, 0.12], { tint: STONE, keep: true });
    }

    // Solid 0.30 m thick brick-dado & weathered-plaster enclosure walls (watertight from BOTH inside & outside!)
    // North & South gable end walls (y = -9, +9)
    for (const sy of [-hy, hy]) {
      block('brick', [0, sy, 0.90], [W + 0.3, 0.32, 1.60], { tint: [0.78, 0.77, 0.74], keep: true });
      block('lime', [0, sy, 3.35], [W + 0.3, 0.32, 3.35], { tint: [0.85, 0.83, 0.76], keep: true });
      // Solid watertight stepped brick gable peak filling 100% of the triangular attic up to ridge z = 7.35!
      for (let step = 0; step < 6; step++) {
        const f = step / 6, f1 = (step + 1) / 6;
        const gw = (W + 0.2) * (1 - f * 0.90);
        const gz = H + (f + f1) * 0.5 * 2.35;
        block('lime', [0, sy, gz], [gw, 0.32, 0.46], { tint: [0.83, 0.81, 0.75], keep: true });
      }
    }

    // West water-side wall (x = -4.0) with TWO wide 3.0 m open cargo doorways at y = -4.2 (-5.7..-2.7) and y = +4.2 (+2.7..+5.7)!
    const westSegs = [[-9.0, -5.7], [-2.7, 2.7], [5.7, 9.0]];
    for (const [yA, yB] of westSegs) {
      const cy = (yA + yB) * 0.5, len = yB - yA;
      block('brick', [-hx, cy, 0.90], [0.32, len, 1.60], { tint: [0.78, 0.77, 0.74], keep: true });
      block('lime', [-hx, cy, 3.35], [0.32, len, 3.35], { tint: [0.85, 0.83, 0.76], keep: true });
    }
    // Wall lintels above both wide water-side cargo doors (z = 3.35..5.0) + swung-open heavy barn doors!
    for (const dy of [-4.2, 4.2]) {
      block('lime', [-hx, dy, 4.18], [0.32, 3.10, 1.66], { tint: [0.85, 0.83, 0.76], keep: true });
      beam([-hx, dy - 1.56, 3.36], [-hx, dy + 1.56, 3.36], 0.24, 0.24, { mat: 'timber', tint: TIMBER_DARK, keep: true });
      // Heavy plank cargo doors swung wide open onto the quay
      within([-hx - 0.16, dy - 1.50, 0.18], { angle: 2.75 }, () => boards(0, 1.48, 0, 0, 3.12, HULL_WOOD, { w: 0.24, thick: 0.08 }));
      within([-hx - 0.16, dy + 1.50, 0.18], { mirrored: true, angle: -2.75 }, () => boards(0, 1.48, 0, 0, 3.12, HULL_WOOD, { w: 0.24, thick: 0.08 }));
    }

    // East rear wall (x = +4.0) with a smaller 1.4 m rear doorway at y = 0 (-0.7..+0.7) per #49!
    for (const [yA, yB] of [[-9.0, -0.7], [0.7, 9.0]]) {
      const cy = (yA + yB) * 0.5, len = yB - yA;
      block('brick', [hx, cy, 0.90], [0.32, len, 1.60], { tint: [0.78, 0.77, 0.74], keep: true });
      block('lime', [hx, cy, 3.35], [0.32, len, 3.35], { tint: [0.85, 0.83, 0.76], keep: true });
    }
    block('lime', [hx, 0, 3.85], [0.32, 1.50, 2.30], { tint: [0.85, 0.83, 0.76], keep: true });
    // High clerestory ventilation windows on the East wall letting shafts of daylight into the dusty grain store!
    for (const wy of [-5.2, 5.2]) {
      block('dark', [hx - 0.12, wy, 3.85], [0.10, 1.4, 0.72], { keep: true });
    }

    // Carved civic Granary signboard (官 仓) mounted proudly on the water-side facade between the two wide doors!
    block('timber', [-hx - 0.20, 0, 4.15], [0.14, 2.50, 0.90], { tint: TIMBER_DARK, keep: true });
    quad('warehousePlaque',
      [-hx - 0.28, 1.15, 3.74], [-hx - 0.28, -1.15, 3.74],
      [-hx - 0.28, -1.15, 4.56], [-hx - 0.28, 1.15, 4.56],
      [-1, 0, 0], { tint: 1 });

    // TWO ROWS OF THICK TIMBER POSTS (canon #49!) supporting heavy cross tie-beams & pitched rafters (ceiling 5 m!)
    for (const py of [-6.0, -2.0, 2.0, 6.0]) {
      for (const px of [-1.85, 1.85]) {
        block('stone', [px, py, 0.30], [0.42, 0.42, 0.26], { tint: STONE_DARK, keep: true });
        tube('timber', [px, py, 0.42], [px, py, H + 0.15], 0.16, { sides: 10, tint: HULL_WOOD, keep: true });
      }
      // Heavy overhead timber tie-beam & king-post truss spanning the 8 m warehouse width!
      beam([-hx, py, H - 0.18], [hx, py, H - 0.18], 0.20, 0.28, { mat: 'timber', tint: TIMBER_DARK, keep: true });
      beam([0, py, H - 0.12], [0, py, H + 2.10], 0.16, 0.16, { mat: 'timber', up: UP, tint: TIMBER_DARK, keep: true });
      beam([-2.2, py, H + 0.85], [2.2, py, H + 0.85], 0.14, 0.18, { mat: 'timber', tint: TIMBER_DARK, keep: true });
    }
    // Longitudinal purlins running the full 18 m length
    for (const px of [-2.4, 0, 2.4]) {
      const pz = px === 0 ? H + 2.15 : H + 0.90;
      beam([px, -hy, pz], [px, hy, pz], 0.14, 0.18, { mat: 'timber', tint: TIMBER_DARK, keep: true });
    }
    // Underside timber roof planking + exterior black-tiled pitched roof (overhanging 0.9 m to shelter loading doors!)
    const rRun = hx + 0.95, rRise = 2.40, rL = Math.hypot(rRun, rRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => [s * rRun * (1 - v / rL), u, H - 0.22 + rRise * (v / rL)], -hy - 0.55, hy + 0.55, rL, {
        tint: 0.65, moss: 0.42, rafters: 0
      });
      // Solid interior wooden roof sheathing underside so looking up inside shows warm dark planks, not sky!
      skin('board', (a, b) => [s * (hx + 0.1) * (1 - b), mix(-hy, hy, a), H - 0.2 + (rRise - 0.2) * b], 4, 4, {
        flip: s < 0, uv: (a, b) => [a * 8, b * 3], tint: TIMBER_DARK
      });
    }
    // Rotate 90° so warehouse ridge & chiwen run along local Y (full 18 m length)
    within([0, 0, 0], { quarter: 1 }, () => {
      ridge(-hy - 0.55, hy + 0.55, 0, () => H + 2.26, { kind: 'fine', tint: 0.48 });
      chiwen(-hy - 0.50, 0, H + 2.24, { dir: -1, scale: 0.95 });
      chiwen(hy + 0.50, 0, H + 2.24, { dir: 1, scale: 0.95 });
    });

    hall('grain warehouse', -hx + 0.15, -hy + 0.15, hx - 0.15, hy - 0.15, 0.18, { high: 5, tiles: true, light: [[-4, -4.2, 1.8, 8], [-4, 4.2, 1.8, 8], [4, 0, 1.3, 2]], goals: [['aisle', 0, 0], ['south end', 0, -7.4], ['north end', 0, 7.4]], lamps: [[0, -5.2, 4, 0.8, 10], [0, 0, 4, 0.8, 10], [0, 5.2, 4, 0.8, 10]], spots: [[0.4, -2.8, 0.18, 0, 'clerk', 'write'], [-0.4, 4, 0.18, Math.PI / 2, 'porter', 'stand']] });
    // FULL WALKABLE INTERIOR OF THE GRAIN WAREHOUSE (#49!):
    // Leaving a clear central longitudinal 1.4 m walkable aisle (local x in -0.9..+0.9, y in -7.8..+7.8) + cross aisles to both doors!
    // 1) Tall round woven-bamboo matting grain bins (2.0 m diameter x 2.4 m high) along East & North-West bays!
    grainBin(2.55, -6.8, 0.18, { r: 0.98, h: 2.42 });
    grainBin(2.55, -4.1, 0.18, { r: 0.98, h: 2.42 });
    grainBin(2.55, 4.1, 0.18, { r: 0.98, h: 2.42 });
    grainBin(2.55, 6.8, 0.18, { r: 0.98, h: 2.42 });
    grainBin(-2.45, 7.1, 0.18, { r: 0.94, h: 2.38 });
    // 2) Tall walls of stacked coarse-jute grain sacks forming 1.2 m narrow aisles!
    sackStack(-2.55, -7.2, 0.18, { cols: 2, rows: 3, layers: 5, seed: 801 });
    sackStack(-2.55, 0.0, 0.18, { cols: 2, rows: 4, layers: 5, seed: 802 });
    sackStack(2.45, -1.6, 0.18, { cols: 2, rows: 2, layers: 4, seed: 803 });
    sackStack(2.45, 1.8, 0.18, { cols: 2, rows: 2, layers: 4, seed: 804 });
    // 3) Iconic hanging wooden balance scale (大秤) suspended right in the middle bay from the tie-beam at y = -2.0!
    balanceScale(0.0, -2.0, H - 0.18);
    // Warm hanging warehouse lanterns illuminating the grain bins, sack aisles & balance scale
    for (const ly of [-5.2, 0.0, 5.2]) lantern(0, ly, H - 0.95, 0.20, [1.0, 0.78, 0.42], 0.34);
    for (const ly of [-4.2, 4.2]) lantern(-hx - 0.45, ly, 3.15, 0.18, [1.0, 0.76, 0.40], 0.32);
  });
}

// ---- 4. West Quay Low Sheds, 4.5 m Harbour Crane, Clay Jar Stacks & Fishing-Net Drying Racks (#46 & #50!)
export function westShedsAndQuayProps() {
  // Row of 3 low wooden & plaster dockside storage sheds along the West Quay (x = -23.5..-18.5, y = -14..+14)
  const lowShed = (cx, cy, w, l, h, sd) => {
    chance(sd, 37);
    within([cx, cy, 0], {}, () => {
      contactAO(0, 0, 0.01, w * 0.56, l * 0.56, 0.40);
      block('stone', [0, 0, 0.08], [w + 0.3, l + 0.3, 0.16], { tint: STONE_DARK, keep: true });
      const o = { mat: 'lime', out: 'lime', tint: [0.83, 0.80, 0.73], woodwork: HULL_WOOD, floorMat: 'pavers', seed: sd, windows: [['r', 0.7, 1.9, 1.0, 1.9], ['r', l - 1.9, l - 0.7, 1.0, 1.9], ['l', l / 2 - 0.6, l / 2 + 0.6, 1.3, 1.9]], lamps: 2 }; chamber(['fish dealer', 'shipping office', 'net loft'][sd - 901], -w / 2, w / 2, -l / 2, l / 2, 0.16, 2.35, { ...o, doors: [['r', l / 2 - 0.85, l / 2 + 0.85, 2.05]], leaves: false, room: ['kitchen', 'office', 'store'][sd - 901], lamps: 2, extra: () => { if (sd === 901) within([0, 0.2, 0.17], {}, () => { block('board', [0, 0, 0.76], [2.2, 1.1, 0.05], { tint: HULL_WOOD, scale: 2 }); for (const x of [-1, 1]) for (const y of [-0.45, 0.45]) beam([x, y, 0], [x, y, 0.75], 0.07, 0.07, { up: UP, tint: TIMBER_DARK }); load('fish', 2.1, 1.0, 0.785); bar(-1.1, -0.55, 1.1, 0.55, 0, 0.8); }); } });
      // the wall goes up to the roof, higher at the back
      const topAt = x => h - 0.6 + 1.35 * (1 - (x + w * 0.5 + 0.25) / (w + 1.95)); within([-w / 2, -l / 2], {}, () => wall('board', 0, w, 2.45, u => topAt(u - w / 2), 0, { tint: HULL_WOOD })); within([w / 2, l / 2], { quarter: 2 }, () => wall('board', 0, w, 2.45, u => topAt(w / 2 - u), 0, { tint: HULL_WOOD })); within([-w / 2, l / 2], { quarter: -1 }, () => wall('board', 0, l, 2.45, topAt(-w / 2), 0, { tint: HULL_WOOD })); within([w / 2, -l / 2], { quarter: 1 }, () => { wall('board', 0, l, 2.45, topAt(w / 2), 0, { tint: HULL_WOOD }); sign(['魚行', '船行', '竹行'][sd - 901], l / 2, -0.06, 2.6, 0.95); });
      // Open planked lean-to porch facing the water (+x)
      for (const py of [-l * 0.44, 0, l * 0.44]) {
        beam([w * 0.5 + 1.35, py, 0.12], [w * 0.5 + 1.35, py, h - 0.42], 0.14, 0.14, { mat: 'timber', up: UP, tint: HULL_WOOD, keep: true });
      }
      beam([w * 0.5 + 1.35, -l * 0.48, h - 0.42], [w * 0.5 + 1.35, l * 0.48, h - 0.42], 0.14, 0.16, { mat: 'timber', tint: TIMBER_DARK, keep: true });
      // Single-slope tiled roof shedding water toward the basin
      const rRun = w + 1.95, rRise = 1.35, rL = Math.hypot(rRun, rRise);
      tiled((u, v) => [-w * 0.5 - 0.25 + rRun * (1 - v / rL), u, h - 0.52 + rRise * (v / rL)], -l * 0.5 - 0.3, l * 0.5 + 0.3, rL, {
        tint: 0.66, moss: 0.48, rafters: 0
      });
    });
  };
  lowShed(-22.2, -10.5, 4.8, 8.8, 3.0, 901);
  lowShed(-22.2, 0.5, 4.8, 9.2, 3.1, 902);
  lowShed(-22.2, 11.2, 4.8, 8.2, 3.0, 903);

  // Canon #50 Hero 4.5 m Wooden Harbour Crane with treadle wheel & hanging sack at the West Quay edge (facing water +x)!
  harbourCrane(-15.5, 1.6, 0, { angle: 0 });

  // Canon #50 Stacks of large brown clay jars tied with straw rope (along West Quay & South-West corner!)
  jarStack(-16.8, -4.8, 0, { seed: 911, count: 6 });
  jarStack(-17.4, -7.2, 0, { seed: 912, count: 5 });
  jarStack(-16.6, 8.2, 0, { seed: 913, count: 6 });
  jarStack(15.6, -12.8, 0, { seed: 914, count: 5 });

  // Canon #50 Tall 2.4 m Wooden Fishing-Net Drying Racks on the West & South Quays!
  netRack(-17.2, 13.8, 0, { angle: 1.48, len: 4.2, h: 2.42 });
  netRack(-8.5, -22.2, 0, { angle: 0.08, len: 4.4, h: 2.42 });

  // Outdoor quay grain sack stacks waiting for loading under the sheds & crane
  sackStack(-18.2, -1.8, 0, { cols: 3, rows: 2, layers: 3, angle: 0.08, seed: 921 });
  sackStack(-18.0, 5.8, 0, { cols: 2, rows: 2, layers: 3, angle: -0.10, seed: 922 });
  sackStack(15.5, 11.6, 0, { cols: 3, rows: 2, layers: 3, angle: 1.54, seed: 923 });

  // Warm dockside watch-lantern posts framing the quay edges!
  dockLanternPost(14.5, -9.8, 0, { angle: Math.PI });
  dockLanternPost(14.5, 9.8, 0, { angle: Math.PI });
  dockLanternPost(-14.5, -5.8, 0, { angle: 0 });
  dockLanternPost(-14.5, 7.6, 0, { angle: 0 });
  dockLanternPost(0.0, -19.8, 0, { angle: Math.PI * 0.5 });
}
