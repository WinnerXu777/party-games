// Landmarks of Quarter 8: Back Lanes (陋巷, 56 x 48 m — canon #51–#55):
// - Dense labyrinth of 26 crooked one- and two-storey poor houses of odd bricks, crooked planks & patched plaster,
//   with sagging bark-and-stone-mended tiled roofs, timber leaning props & plank lean-tos (#51, #53)
// - Narrow 1.4–1.6 m wet winding stone-flagged & cobbled looping lanes spanned overhead by bamboo laundry poles (#52)
// - Hero Night Mood Lane (#52): narrow 1.5 m wet alley bending sharply RIGHT toward the Well Square with wet white sheets
//   overhead and warm amber lantern light falling around the corner onto the damp brick end-wall!
// - Tiny central 6 x 6 m Shared Well Square (#55): rope-grooved stone well, heavy wooden lid weighted with 3 big stones,
//   2.0 m timber pulley frame & bucket, and 1.6 m stone washing trough
// - Walkable Poor Family Room (#54, 3.4 x 4.8 m, ceiling 2.48 m) opening onto the Well Square & back lane:
//   wide family bed with 5 rolled quilts, clay stove, low table with bowls & oil lamp, water jar, wooden hand-loom
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY,
  contactAO, bambooClump,
  OLD_WOOD, PALE_WOOD, DARK_WOOD, BRICK_ODD, LIME_OLD, CLAY_BROWN,
  sharedWellSquare, laneLaundryPole, poorHouse, walkablePoorRoom
} from './lanes-kit.js';
import { paving, firewood, lampPost, streetWall } from '../canal-street/landmarks.js';

// ---- 1. Wet Flagstone & Earth Quarter Paving, Perimeter Aprons & Shared Well Square (#51, #55)
export function lanesGroundAndWell() {
  // Continuous full-quarter earth underlayment so ZERO sky void can ever appear!
  const apron = (x0, x1, y0, y1, z = -0.04, tint = 0.56) =>
    skin('mud', (a, b) => [mix(x0, x1, a), mix(y0, y1, b), z], 6, 6, { uv: (a, b, p) => [p[0] / 3.0, p[1] / 3.0], tint });
  apron(-28.0, 28.0, -24.0, 24.0, -0.015, 0.48);

  // Worn uneven flagstones paving the central Shared Well Square & all narrow looping lanes!
  paving(-24.0, 24.0, -22.0, 22.0, { long: 1.05, wide: 0.56, tint: 0.78 });

  // Wide 360° outer earth aprons closing all horizons (a->x, b->y -> +Z upward normals!)
  apron(-92, 92, -80, -23.8, -0.04, 0.58);
  apron(-92, 92, 23.8, 80, -0.04, 0.58);
  apron(-92, -27.8, -24, 24, -0.04, 0.58);
  apron(27.8, 92, -24, 24, -0.04, 0.58);

  // Weeds & damp moss sprouting in alley cracks & outer corners
  if (fine) {
    chance(510, 23);
    for (let i = 0; i < 85; i++) {
      const wx = U(-22.0, 22.0), wy = U(-20.0, 20.0);
      if (wx > 3.2 && wx < 7.6 && Math.abs(wy) < 2.8) continue; // keep poor room floor clean
      tuft(wx, wy, 0.0, U(0.06, 0.18), 6);
    }
  }

  // Canon #55 Shared Stone Well (heavy lid + 3 stones, 2 m pulley frame, bucket) & 1.6 m Stone Washing Trough at (0, 0)!
  sharedWellSquare(0.1, 0.2, 0);
  // Warm low watch-lantern lighting the Well Square & casting light around the #52 alley corner!
  lampPost(-3.2, -2.5, 1);
  lampPost(2.8, 3.0, -1);
}

// ---- 2. Inner Core Poor Houses Framing the Shared Well Square, Hero #52 Night Lane & Walkable #54 Poor Room
export function innerCoreHouses() {
  // Canon #54 Walkable Poor Family Room right on the East edge of the Well Square (x=3.6..7.2, y=-2.45..+2.45)!
  walkablePoorRoom(5.4, 0.0, 0);

  // Hero #52 West Alley Left Wall (x = -13.4..-8.6)
  poorHouse(-11.0, -11.5, { w: 4.8, d: 4.4, storeys: 1, seed: 511, doorFace: 'south' });
  poorHouse(-11.0, -6.5,  { w: 4.8, d: 4.6, storeys: 2, seed: 512, doorFace: 'south' });

  // Hero #52 Corner End-Wall directly facing the narrow lane bend (x = -8.5..-4.1, y = -1.7..+3.1)!
  poorHouse(-6.3, 0.7,  { w: 4.4, d: 4.8, storeys: 1, seed: 513, doorFace: 'south' });
  poorHouse(-11.2, 0.8, { w: 4.4, d: 5.0, storeys: 2, seed: 514, leanTo: true, doorFace: 'south' });

  // Hero #52 West Alley Right Wall (stopping cleanly at y = -4.1 so the narrow lane bends RIGHT into the Well Square!)
  poorHouse(-4.4, -6.5,  { w: 4.4, d: 4.8, storeys: 1, seed: 515, doorFace: 'north', lanternLit: true });
  poorHouse(-4.4, -11.6, { w: 4.4, d: 4.4, storeys: 2, seed: 516, doorFace: 'south' });

  // South-East Inner Block (framing South Approach Lane x = -1.1..+0.8)
  poorHouse(3.9, -6.6,  { w: 5.4, d: 4.8, storeys: 2, seed: 517, prop: true, doorFace: 'north' });
  poorHouse(3.9, -11.6, { w: 5.2, d: 4.4, storeys: 1, seed: 518, doorFace: 'south' });

  // North Inner Block (north of Well Square across North Cross Lane y = +3.6..+5.2)
  poorHouse(-10.8, 8.6, { w: 4.8, d: 5.6, storeys: 1, seed: 519, doorFace: 'south' });
  poorHouse(-4.8, 8.6,  { w: 5.2, d: 5.4, storeys: 2, seed: 520, doorFace: 'south', lanternLit: true });
  poorHouse(1.4, 8.6,   { w: 5.0, d: 5.6, storeys: 1, seed: 521, doorFace: 'south' });
  poorHouse(5.8, 8.6,   { w: 3.4, d: 5.2, storeys: 2, seed: 522, doorFace: 'south' });

  // Canon #52 Bamboo Laundry Poles stretched high overhead across the narrow wet lanes with wet white sheets!
  // 1) Directly overhead down the Hero #52 Night Lane (x = -8.6..-6.5, z = 2.65 m)!
  laneLaundryPole([-8.6, -10.4, 2.68], [-6.5, -10.2, 2.62], { seed: 551, whiteSheet: true });
  laneLaundryPole([-8.6, -7.8,  2.74], [-6.5, -7.6,  2.70], { seed: 552, whiteSheet: true });
  laneLaundryPole([-8.6, -5.2,  2.66], [-6.5, -5.4,  2.60], { seed: 553, whiteSheet: true });
  // 2) Across the South Approach Lane, North Cross Lane & East Loop Alley
  laneLaundryPole([-2.2, -9.8,  2.70], [1.2, -9.6,  2.66], { seed: 554, whiteSheet: true });
  laneLaundryPole([-2.2, -5.6,  2.64], [1.2, -5.8,  2.68], { seed: 555, whiteSheet: false });
  laneLaundryPole([-4.2, 3.6,   2.72], [-4.2, 5.8,  2.68], { seed: 556, whiteSheet: true });
  laneLaundryPole([7.2, -4.6,   2.66], [9.6, -4.4,  2.62], { seed: 557, whiteSheet: false });
  laneLaundryPole([7.2,  2.4,   2.72], [9.6,  2.6,  2.68], { seed: 558, whiteSheet: true });

  // Humble alley clutter: firewood stacks, brown clay pickle jars & bamboo baskets tucked tightly along walls
  firewood(-8.3, -12.6, 1.4);
  firewood(3.4, -3.9, 1.5);
  firewood(-1.8, 5.4, 1.4);
  for (const [jx, jy] of [[-6.9, -4.3], [3.3, 2.6], [-3.8, 2.6], [7.5, -1.8]]) {
    tube('pot', [jx, jy, 0], [jx, jy, 0.58], 0.19, { sides: 10, rows: 5, tint: CLAY_BROWN, bulge: t => 0.16 + 0.08 * Math.sin(t * Math.PI * 0.85), keep: true });
  }
}

// ---- 3. Outer Ring of Crooked Poor Houses Closing the Labyrinthine Loops (#51)
export function outerRingHouses() {
  // East Outer Row (east of East Loop Lane x = 7.4..9.0)
  poorHouse(12.2, -11.2, { w: 4.8, d: 5.2, storeys: 1, seed: 531, doorFace: 'south' });
  poorHouse(12.2, -5.2,  { w: 4.6, d: 5.4, storeys: 2, seed: 532, prop: true, doorFace: 'south' });
  poorHouse(12.2, 0.8,   { w: 4.8, d: 5.2, storeys: 1, seed: 533, lanternLit: true, doorFace: 'south' });
  poorHouse(12.2, 7.6,   { w: 4.8, d: 5.6, storeys: 2, seed: 534, doorFace: 'south' });

  // West Outer Row (west of West Outer Loop Lane x = -15.5..-14.0)
  poorHouse(-18.4, -10.5, { w: 4.8, d: 5.6, storeys: 2, seed: 535, doorFace: 'south' });
  poorHouse(-18.4, -3.6,  { w: 4.6, d: 5.4, storeys: 1, seed: 536, leanTo: true, doorFace: 'south' });
  poorHouse(-18.4, 3.2,   { w: 4.8, d: 5.6, storeys: 2, seed: 537, doorFace: 'south' });
  poorHouse(-18.4, 9.6,   { w: 4.6, d: 5.2, storeys: 1, seed: 538, doorFace: 'south' });

  // South Rim Row (south of South Cross Lane y = -15.5..-13.9, leaving south lane entrances open!)
  poorHouse(-13.8, -18.8, { w: 5.0, d: 4.8, storeys: 1, seed: 539, doorFace: 'north' });
  poorHouse(-3.8, -18.8,  { w: 4.8, d: 4.8, storeys: 2, seed: 540, doorFace: 'north' });
  poorHouse(4.2, -18.8,   { w: 5.0, d: 4.8, storeys: 1, seed: 541, doorFace: 'north' });
  poorHouse(12.2, -18.8,  { w: 4.8, d: 4.8, storeys: 2, seed: 542, doorFace: 'north' });

  // North Rim Row (north of North Outer Loop Lane y = +12.2..+13.8)
  poorHouse(-12.2, 16.8, { w: 5.0, d: 5.0, storeys: 2, seed: 543, doorFace: 'south' });
  poorHouse(-5.4,  16.8, { w: 5.0, d: 4.8, storeys: 1, seed: 544, doorFace: 'south' });
  poorHouse(1.6,   16.8, { w: 5.2, d: 5.0, storeys: 2, seed: 545, doorFace: 'south' });
  poorHouse(8.8,   16.8, { w: 4.8, d: 4.8, storeys: 1, seed: 546, doorFace: 'south' });

  // Small clump of wild alley bamboo growing in a damp corner behind the well square
  within([-15.2, 12.6, 0], {}, () => bambooClump(4.8, 19));
  within([15.2, -14.2, 0], {}, () => bambooClump(4.6, 27));
}

// ---- 4. Distant 1910 Town Roofs Ringing the Back Lanes (360° horizon closure, back: true)
export function perimeterTownBackdrop() {
  const boxHouse = (x, y, w, d, h, sd) => {
    chance(sd, 37);
    within([x, y, 0], {}, () => {
      prism('lime', 0, w, 0, d, 0, h, { tint: [0.78, 0.76, 0.69], sides: 'fblr' });
      const rL = Math.hypot(d * 0.5 + 0.4, 1.8);
      for (const s of [-1, 1]) tiled((u, v) => [u, d * 0.5 + s * (d * 0.5 + 0.4) * (1 - v / rL), h - 0.1 + 1.8 * (v / rL)], -0.2, w + 0.2, rL, { tint: 0.66, rafters: 0 });
      ridge(-0.2, w + 0.2, d * 0.5, () => h + 1.74, { kind: 'plain', tint: 0.46 });
    });
  };
  const rings = [
    [-32, 26, 11, 7.5, 5.4, 1], [-18, 27, 11, 7.5, 5.8, 2], [-4, 27, 11, 7.5, 5.6, 3], [10, 27, 11, 7.5, 6.0, 4], [24, 26, 11, 7.5, 5.4, 5],
    [-35, -18, 8.5, 11, 5.4, 6], [-36, -3, 8.5, 11, 5.8, 7], [-35, 12, 8.5, 11, 5.4, 8],
    [23, -18, 8.5, 11, 5.4, 9], [24, -3, 8.5, 11, 5.8, 10], [23, 12, 8.5, 11, 5.6, 11],
    [-28, -32, 11, 7.5, 5.6, 12], [-14, -33, 11, 7.5, 5.8, 13], [2, -33, 11, 7.5, 5.4, 14], [16, -32, 11, 7.5, 5.8, 15]
  ];
  for (const r of rings) boxHouse(...r);
  // Broken low rammed-earth/brick boundary walls along outer lane edges
  within([-25, -23.5], {}, () => streetWall(16, 2.4, { mat: 'limeOld', shift: 13 }));
  within([15, -23.5], {}, () => streetWall(10, 2.4, { mat: 'limeOld', shift: 19 }));
}
