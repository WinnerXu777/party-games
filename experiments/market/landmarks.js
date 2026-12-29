// Landmarks of Quarter 3: Market Square & Tea House (集市 / 茶楼, 56 x 39 m — canon #26–#30):
// - Paved 56 x 39 m market square with an old gnarled bare leafless tree in the center (#26)
// - Four rows of deserted market stalls with sagging cloth roofs (2.4 x 1.4 m, 1.6 m aisles):
//   goods draped under dust-cloths, EXCEPT the #27 stall with cloth folded back, neat row of bowls, one empty spot & three old brass coins!
//   Plus #28 butcher's chopping block & hooks, plain white masks & tops stall, and 2.2 m carrying-pole kitchen!
// - Walkable Two-Storey Tea House (茶楼, 12 x 9 m, eaves 6 m, ridge 8.6 m, wide 1.2 m upper balcony, long blank cloth banner #29):
//   inside (#30): 9 square tables with benches & lidded tea bowls, storyteller's 2.4x1.6x0.3 m platform with desk & clapper,
//   big clay stove with rows of copper kettles, steep stair with closed wooden gate!
// - Tiny raised wooden Puppet Stage with closed curtain on the left, row of small shops on the right, stone well,
//   and two barred wooden street gates (front & right exits #26) + 360° town roof closure
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY,
  contactAO, quad, chiwen, plinth, column, dougong,
  DARK_WOOD, WARM_WOOD, PALE_WOOD, CANVAS_DRAB, CANVAS_COOL, CANVAS_TAN,
  marketStall, poleKitchen, puppetStage, bareMarketTree, barredStreetGate, teahouseFurnishings
} from './market-kit.js';
import { paving, hipped, lampPost, streetWall, well } from '../canal-street/landmarks.js';

export const KETTLE_STEAM_POS = [5.05, 15.8, 1.64];

// ---- 1. Market Square Paving, Central Bare Tree, Stone Well, Barred Street Gates & Outer Aprons (#26)
export function squareGroundAndGates() {
  const apron = (x0, x1, y0, y1, z = -0.04, tint = 0.58) =>
    skin('mud', (a, b) => [mix(x0, x1, a), mix(y0, y1, b), z], 6, 6, { uv: (a, b, p) => [p[0] / 3.0, p[1] / 3.0], tint });
  apron(-28.4, 28.4, -20.4, 22.4, -0.015, 0.52);

  // Full paved Market Square (56 x 40 m) + south & east approach streets
  paving(-26.5, 26.5, -20.0, 21.5, { long: 1.20, wide: 0.62, tint: 0.85 });
  paving(-6.0, 6.0, -28.0, -19.8, { long: 1.18, wide: 0.60, tint: 0.82 });

  // Wide 360° outer earth aprons closing all horizons (a->x, b->y -> +Z upward normals!)
  apron(-92, 92, -80, -20.0, -0.04, 0.58);
  apron(-92, 92, 21.5, 80, -0.04, 0.58);
  apron(-92, -26.5, -20, 22, -0.04, 0.58);
  apron(26.5, 92, -20, 22, -0.04, 0.58);

  // Sparse weeds sprouting in far edges & around the old well
  if (fine) {
    chance(260, 17);
    for (let i = 0; i < 60; i++) {
      const wx = U(-24, 24), wy = U(-18, 19);
      if (Math.abs(wx) < 6.5 && wy > 10 && wy < 20) continue; // keep teahouse floor clean
      tuft(wx, wy, 0.0, U(0.07, 0.18), 6);
    }
  }

  // Canon #26 Old Bare Gnarled Tree standing alone right in the center of the Market Square!
  bareMarketTree(0.0, -1.2, { high: 8.2, seed: 26 });

  // Carved Stone Market Well in the north-west corner of the square (#26!)
  well(-15.5, 9.2);

  // Canon #26 Two Barred Wooden Curfew Street Gates (front south entrance & right east street exit!)
  barredStreetGate(0.0, -18.6, { angle: 0, w: 5.4, open: true });
  barredStreetGate(16.6, -15.4, { angle: Math.PI * 0.5, w: 4.8, open: false });

  // Low perimeter courtyard walls linking south front gate to side shops
  within([-25.0, -18.6], {}, () => streetWall(22.2, 3.0, { mat: 'lime', shift: 11 }));
  within([2.8, -18.6], {}, () => streetWall(13.8, 3.0, { mat: 'lime', shift: 17 }));

  // Warm square watch-lantern posts illuminating the market aisles & tree
  for (const [lx, ly, s] of [[-3.2, -14.2, 1], [3.2, -14.2, -1], [-3.2, 9.0, 1], [3.2, 9.0, -1], [-14.2, -1.5, 1], [14.2, -1.5, -1]]) {
    lampPost(lx, ly, s);
  }
}

// ---- 2. Four Rows of Market Stalls (#26–#28) + Carrying-Pole Kitchen + Tiny Puppet Stage (#26)
export function stallsAndStage() {
  const roofs = [CANVAS_DRAB, CANVAS_COOL, CANVAS_TAN, CANVAS_DRAB];
  // Four rows of 6 stalls (3 west of center axis + 3 east of center axis = 24 stalls, 1.6 m paths between rows!)
  const westXs = [-11.4, -8.4, -5.4];
  const eastXs = [5.4, 8.4, 11.4];

  // South Two Rows (y = -11.5 and y = -8.5 -> exact 1.6 m dark path along y = -10.0!)
  westXs.forEach((sx, i) => {
    marketStall(sx, -11.5, { kind: i === 2 ? 'butcher' : 'covered', roofCol: roofs[i % 4], seed: 261 + i });
    marketStall(sx, -8.5,  { kind: i === 2 ? 'masks'   : 'covered', roofCol: roofs[(i + 1) % 4], seed: 271 + i });
  });
  eastXs.forEach((sx, i) => {
    marketStall(sx, -11.5, { kind: 'covered', roofCol: roofs[(i + 2) % 4], seed: 281 + i });
    // ICONIC #27 stall at (5.4, -8.5): cloth folded back, neat row of bowls, ONE empty place & THREE OLD BRASS COINS!
    marketStall(sx, -8.5,  { kind: i === 0 ? 'threeCoins' : 'covered', roofCol: roofs[(i + 3) % 4], seed: 291 + i });
  });

  // North Two Rows (y = +2.8 and y = +5.8 -> exact 1.6 m dark path along y = +4.3!)
  westXs.forEach((sx, i) => {
    marketStall(sx, 2.8, { kind: 'covered', roofCol: roofs[(i + 1) % 4], seed: 301 + i });
    marketStall(sx, 5.8, { kind: 'covered', roofCol: roofs[(i + 2) % 4], seed: 311 + i });
  });
  eastXs.forEach((sx, i) => {
    marketStall(sx, 2.8, { kind: 'covered', roofCol: roofs[(i + 3) % 4], seed: 321 + i });
    marketStall(sx, 5.8, { kind: 'covered', roofCol: roofs[i % 4], seed: 331 + i });
  });

  // Canon #28 Itinerant Carrying-Pole Kitchen parked near the bare central tree!
  poleKitchen(2.6, -4.6, 0, { angle: 0.24 });

  // Canon #26 Tiny Raised Wooden Puppet Stage with closed pleated curtain on the West side of the square!
  puppetStage(-19.2, -1.5, { angle: Math.PI * 0.5 });
}

// ---- 3. Walkable Two-Storey Tea House (茶楼, 12 x 9 m, eaves 6 m, ridge 8.6 m — canon #29–#30!)
export function grandTeaHouse() {
  within([0, 15.2, 0], {}, () => {
    const W = 12.2, D = 9.0, H1 = 3.25, H2 = 6.0; // exact canon #29/#30: 12 x 9 m, ceiling 3.2 m, eaves 6 m, ridge 8.6 m!
    const hx = W * 0.5, hy = D * 0.5;
    contactAO(0, 0, 0.01, hx + 0.8, hy + 0.8, 0.48);

    // Raised cut-stone plinth floor (z = 0.20 m) + front entry steps
    block('stone', [0, -0.2, 0.10], [W + 0.8, D + 1.2, 0.20], { grain: 0, r: 0.02, tint: STONE_DARK, keep: true });
    block('stone', [0, -hy - 0.95, 0.06], [4.2, 0.65, 0.12], { tint: STONE, keep: true });

    // GROUND FLOOR (z = 0.20..3.25 m):
    // Solid thick East, West & North walls (with rear alley doorway on North wall at x in -0.7..+0.7 per #30!)
    for (const sx of [-hx, hx]) {
      block('brick', [sx, 0, 0.78], [0.30, D + 0.28, 1.20], { tint: [0.76, 0.75, 0.72], keep: true });
      block('lime', [sx, 0, 2.30], [0.30, D + 0.28, 1.95], { tint: [0.85, 0.83, 0.76], keep: true });
    }
    // North back wall with small back door (x in -0.65..+0.65, height 2.15 m)
    for (const [xA, xB] of [[-hx, -0.65], [0.65, hx]]) {
      const cx = (xA + xB) * 0.5, len = xB - xA;
      block('brick', [cx, hy, 0.78], [len, 0.30, 1.20], { tint: [0.76, 0.75, 0.72], keep: true });
      block('lime', [cx, hy, 2.30], [len, 0.30, 1.95], { tint: [0.85, 0.83, 0.76], keep: true });
    }
    block('lime', [0, hy, 2.75], [1.4, 0.30, 1.0], { tint: [0.85, 0.83, 0.76], keep: true });
    block('board', [0, hy - 0.04, 1.25], [1.26, 0.07, 2.10], { tint: DARK_WOOD, keep: true }); // closed back door

    // South Open Shopfront (y = -hy) with Half-Shut Folding Wooden Lattice Doors (#29!)
    for (const cx of [-5.8, -2.0, 2.0, 5.8]) {
      column(cx, -hy, 0.20, H1, 0.17, { tint: DARK_WOOD, base: true });
    }
    beam([-hx - 0.2, -hy, H1 - 0.12], [hx + 0.2, -hy, H1 - 0.12], 0.20, 0.24, { mat: 'timber', tint: DARK_WOOD, keep: true });
    // Left & right bays closed by folded dark lattice doors; center 3.6 m wide open into the Tea House hall!
    for (const [dx0, dx1] of [[-5.6, -2.2], [2.2, 5.6]]) {
      const dcx = (dx0 + dx1) * 0.5, dw = dx1 - dx0;
      block('board', [dcx, -hy, 0.78], [dw, 0.08, 1.15], { tint: DARK_WOOD, keep: true });
      block('oiledPaper', [dcx, -hy + 0.04, 2.15], [dw - 0.12, 0.04, 1.55], { keep: true });
      for (let gx = dx0 + 0.42; gx < dx1 - 0.1; gx += 0.42) beam([gx, -hy, 1.35], [gx, -hy, 2.95], 0.032, 0.034, { mat: 'timber', up: UP, tint: DARK_WOOD });
      for (const gz of [1.85, 2.38, 2.88]) beam([dx0, -hy, gz], [dx1, -hy, gz], 0.03, 0.03, { mat: 'timber', tint: DARK_WOOD });
    }
    // Folded-back center lattice leaves standing ajar at x = -1.95 and +1.95
    within([-1.95, -hy + 0.05, 0.20], { angle: 1.35 }, () => boards(0, 1.15, 0, 0, 2.75, DARK_WOOD, { w: 0.22, thick: 0.06 }));
    within([1.95, -hy + 0.05, 0.20], { mirrored: true, angle: -1.35 }, () => boards(0, 1.15, 0, 0, 2.75, DARK_WOOD, { w: 0.22, thick: 0.06 }));

    // Interior solid dark plank ceiling at z = H1 = 3.25 m + heavy cross joists!
    block('board', [0, 0, H1 + 0.04], [W + 0.1, D + 0.1, 0.10], { scale: 2, tint: DARK_WOOD, keep: true });
    for (let bx = -4.0; bx <= 4.01; bx += 2.0) beam([bx, -hy, H1 - 0.14], [bx, hy, H1 - 0.14], 0.15, 0.22, { mat: 'timber', tint: DARK_WOOD, keep: true });

    // FULL WALKABLE TEA HOUSE INTERIOR (#30!): 9 square tables, benches, lidded tea bowls, storyteller platform, clay stove + copper kettles, stair + closed gate!
    teahouseFurnishings(0, 0, 0.20);
    // Warm interior hanging tea-house lanterns
    for (const [lx, ly] of [[-2.6, -1.6], [2.6, -1.6], [-2.6, 1.8], [2.6, 1.8]]) {
      lantern(lx, ly, H1 - 0.65, 0.19, [1.0, 0.78, 0.42], 0.32);
    }

    // SECOND STOREY (z = 3.25..6.0 m): Wide 1.2 m Overhanging Wooden Balcony with Carved Railing (#29!)
    const balY = -hy - 1.20;
    // Balcony cantilevered floor deck & corbel brackets
    block('board', [0, -hy - 0.60, H1 + 0.04], [W + 0.2, 1.30, 0.10], { grain: 0, tint: WARM_WOOD, keep: true });
    for (const cx of [-5.8, -3.4, -1.2, 1.2, 3.4, 5.8]) {
      beam([cx, -hy, H1 - 0.45], [cx, balY, H1 + 0.02], 0.12, 0.14, { mat: 'timber', tint: DARK_WOOD, keep: true });
      column(cx, balY, H1 + 0.08, H2, 0.14, { tint: DARK_WOOD, base: false });
      dougong(cx, balY, H2 - 0.10, { scale: 0.80, tint: DARK_WOOD, beamTint: [0.30, 0.34, 0.36] });
    }
    beam([-hx - 0.2, balY, H2 - 0.12], [hx + 0.2, balY, H2 - 0.12], 0.18, 0.22, { mat: 'timber', tint: DARK_WOOD, keep: true });
    // Balcony carved railing (height 0.92 m above 2nd floor)
    for (const rz of [0.22, 0.90]) {
      beam([-hx, balY, H1 + rz], [hx, balY, H1 + rz], 0.06, 0.07, { mat: 'timber', tint: DARK_WOOD, keep: true });
      for (const sx of [-hx, hx]) beam([sx, -hy, H1 + rz], [sx, balY, H1 + rz], 0.06, 0.07, { mat: 'timber', tint: DARK_WOOD, keep: true });
    }
    for (let rx = -5.4; rx <= 5.41; rx += 0.36) {
      beam([rx, balY, H1 + 0.22], [rx, balY, H1 + 0.90], 0.032, 0.032, { mat: 'timber', up: UP, tint: WARM_WOOD });
    }
    // Second-storey recessed plaster walls & warm glowing oiled-paper lattice windows
    block('lime', [0, 0.2, (H1 + H2) * 0.5], [W, D - 0.4, H2 - H1], { tint: [0.85, 0.83, 0.76], keep: true });
    for (const wx of [-4.0, -1.35, 1.35, 4.0]) {
      block('oiledPaper', [wx, -hy + 0.02, H1 + 1.48], [2.05, 0.06, 1.55], { keep: true });
      for (const gx of [-0.68, 0, 0.68]) beam([wx + gx, -hy - 0.02, H1 + 0.70], [wx + gx, -hy - 0.02, H1 + 2.25], 0.03, 0.03, { mat: 'timber', up: UP, tint: DARK_WOOD });
    }
    // Carved Tea House Signboard (茶 楼) hanging under upper balcony beam + balcony lanterns!
    block('timber', [0, balY - 0.14, H2 - 0.56], [2.56, 0.12, 0.88], { tint: DARK_WOOD, keep: true });
    quad('teaPlaque', [-1.18, balY - 0.21, H2 - 0.95], [1.18, balY - 0.21, H2 - 0.95], [1.18, balY - 0.21, H2 - 0.17], [-1.18, balY - 0.21, H2 - 0.17], [0, -1, 0], { tint: 1 });
    for (const lx of [-3.4, 3.4]) lantern(lx, balY - 0.22, H2 - 0.68, 0.20, [1.0, 0.78, 0.42], 0.34);

    // Canon #29 LONG BLANK CLOTH BANNER hanging from a tall timber post at the West corner of the Tea House!
    beam([-hx - 0.55, balY + 0.2, 0], [-hx - 0.55, balY + 0.2, H2 + 1.1], 0.11, 0.11, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
    beam([-hx - 0.55, balY + 0.2, H2 + 0.95], [-hx - 1.55, balY + 0.2, H2 + 0.95], 0.06, 0.06, { mat: 'timber', tint: WARM_WOOD, keep: true });
    cloth(-hx - 1.48, balY + 0.2, H2 + 0.92, 0.82, 3.65, [0.80, 0.76, 0.66], { folds: 2 });

    // Grand Upturned Black-Tiled Hipped Roof peaking at z = 8.6 m (#29!)
    within([0, -0.55], {}, () => {
      hipped(7.4, 6.2, H2 - 0.12, 2.75, { lift: 0.48, flat: 3.65, tint: 0.64 });
      ridge(-3.65, 3.65, 0, () => H2 + 2.66, { kind: 'fine', tint: 0.48 });
      chiwen(-3.65, 0, H2 + 2.64, { dir: -1, scale: 0.92 });
      chiwen(3.65, 0, H2 + 2.64, { dir: 1, scale: 0.92 });
    });
  });
}

// ---- 4. Row of Small Shuttered Shops along East Edge (#26) & Distant 1910 Town Roofs (360° Closure)
export function eastShopsAndBackdrop() {
  // Four small two-storey shuttered town shops lining the East side of Market Square (x = 20.6, y = -10..+12)
  const shopYs = [-10.0, -3.2, 3.6, 10.4];
  shopYs.forEach((sy, idx) => {
    chance(350 + idx * 11, 29);
    within([20.6, sy, 0], {}, () => {
      const W = 6.2, L = 6.4, H = 5.4;
      contactAO(0, 0, 0.01, 3.4, 3.4, 0.42);
      block('stone', [0, 0, 0.09], [W + 0.3, L + 0.2, 0.18], { tint: STONE_DARK, keep: true });
      block('brick', [0, 0, 0.75], [W, L, 1.2], { tint: [0.76, 0.75, 0.72], keep: true });
      block('lime', [0, 0, 3.35], [W, L, 4.1], { tint: [0.84, 0.82, 0.75], keep: true });
      // Closed wooden board shopfront facing west (-x) onto the market square
      block('board', [-W * 0.5 - 0.04, 0, 1.35], [0.08, 4.6, 2.45], { tint: DARK_WOOD, keep: true });
      // Upper shuttered paper window with dark timber frame & lattice muntins
      block('timber', [-W * 0.5 - 0.04, 0, 4.15], [0.09, 2.74, 1.28], { tint: DARK_WOOD, keep: true });
      block('oiledPaper', [-W * 0.5 - 0.06, 0, 4.15], [0.05, 2.54, 1.08], { keep: true });
      for (let wy = -0.84; wy <= 0.85; wy += 0.42) {
        beam([-W * 0.5 - 0.09, wy, 3.60], [-W * 0.5 - 0.09, wy, 4.70], 0.024, 0.024, { mat: 'timber', up: UP, tint: DARK_WOOD });
      }
      for (const wz of [3.88, 4.15, 4.42]) {
        beam([-W * 0.5 - 0.09, -1.27, wz], [-W * 0.5 - 0.09, 1.27, wz], 0.024, 0.024, { mat: 'timber', tint: DARK_WOOD });
      }
      // Sloping black-tiled roof
      const rRun = W * 0.5 + 0.55, rRise = 1.95, rL = Math.hypot(rRun, rRise);
      for (const s of [-1, 1]) tiled((u, v) => [s * rRun * (1 - v / rL), u, H - 0.12 + rRise * (v / rL)], -L * 0.5 - 0.2, L * 0.5 + 0.2, rL, { tint: 0.66, rafters: 0 });
      within([0, 0, 0], { quarter: 1 }, () => ridge(-L * 0.5 - 0.2, L * 0.5 + 0.2, 0, () => H + 1.86, { kind: 'plain', tint: 0.48 }));
    });
  });

  // Low perimeter shopfronts & walls along West side behind the Puppet Stage
  within([-24.2, 10.0, 0], {}, () => {
    block('lime', [0, 0, 2.4], [5.8, 12.0, 4.8], { tint: [0.82, 0.80, 0.73], keep: true });
    const rL = Math.hypot(3.4, 1.8);
    for (const s of [-1, 1]) tiled((u, v) => [s * 3.4 * (1 - v / rL), u, 4.7 + 1.8 * (v / rL)], -6.2, 6.2, rL, { tint: 0.66, rafters: 0 });
  });
  within([-24.2, -10.5, 0], {}, () => {
    block('lime', [0, 0, 2.4], [5.8, 11.0, 4.8], { tint: [0.82, 0.80, 0.73], keep: true });
    const rL = Math.hypot(3.4, 1.8);
    for (const s of [-1, 1]) tiled((u, v) => [s * 3.4 * (1 - v / rL), u, 4.7 + 1.8 * (v / rL)], -5.7, 5.7, rL, { tint: 0.66, rafters: 0 });
  });
}

export function perimeterTownBackdrop() {
  const boxHouse = (x, y, w, d, h, sd) => {
    chance(sd, 41);
    within([x, y, 0], {}, () => {
      prism('lime', 0, w, 0, d, 0, h, { tint: [0.80, 0.78, 0.71], sides: 'fblr' });
      const rL = Math.hypot(d * 0.5 + 0.4, 1.9);
      for (const s of [-1, 1]) tiled((u, v) => [u, d * 0.5 + s * (d * 0.5 + 0.4) * (1 - v / rL), h - 0.1 + 1.9 * (v / rL)], -0.2, w + 0.2, rL, { tint: 0.68, rafters: 0 });
      ridge(-0.2, w + 0.2, d * 0.5, () => h + 1.84, { kind: 'plain', tint: 0.48 });
    });
  };
  const rings = [
    [-34, 25, 11, 7.5, 5.8, 1], [-20, 26, 11, 7.5, 6.2, 2], [-6, 27, 12, 7.5, 6.0, 3], [8, 26, 11, 7.5, 6.2, 4], [22, 25, 11, 7.5, 5.8, 5],
    [-38, -16, 8.5, 11, 5.6, 6], [-39, -1, 8.5, 11, 6.0, 7], [-38, 14, 8.5, 11, 5.8, 8],
    [30, -16, 8.5, 11, 5.8, 9], [31, -1, 8.5, 11, 6.2, 10], [30, 14, 8.5, 11, 5.6, 11],
    [-28, -32, 11, 7.5, 5.8, 12], [-14, -33, 10, 7.5, 6.0, 13], [6, -33, 10, 7.5, 6.0, 14], [19, -32, 11, 7.5, 5.8, 15]
  ];
  for (const r of rings) boxHouse(...r);
}
