// Quarter 8: Back Lanes (陋巷, 56 x 48 m — canon #51–#55).
// Reusable poor-quarter architectural & storytelling primitives built on ../canal-street/kit.js & ../temple-quarter/temple-kit.js:
// - Signature palette: damp charcoal cobbles, mismatched old bricks, crooked planks, patched plaster,
//   sagging bark-patched tiled roofs weighted with stones, wet white sheets, faded indigo cloth, warm corner lantern amber (ZERO red lacquer or gold!)
// - sharedWellSquare() (0.8 m rope-grooved stone well, 2.0 m timber pulley frame & bucket, heavy round wooden lid weighted with 3 big stones, 1.6 m stone washing trough #55)
// - poorHouse() (crooked 1- or 2-storey house of odd bricks, planks, patched plaster, sagging bark/stone-mended roof, lean-to, timber prop #53)
// - walkablePoorRoom() (3.4 x 4.8 x 2.4 m walkable interior: wide family bed with 5 rolled quilts, clay stove, low table & bowls, water jar, wooden loom with half-finished cloth #54)
// - laneLaundryPole() (bamboo pole spanning narrow 1.4 m lane overhead with wet white sheets & faded indigo cloths #52)
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  contactAO, quad, bambooClump
} from '../temple-quarter/temple-kit.js';

export {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  contactAO, quad, bambooClump
};

export const OLD_WOOD = [0.36, 0.30, 0.24];
export const PALE_WOOD = [0.64, 0.54, 0.40];
export const DARK_WOOD = [0.24, 0.20, 0.17];
export const BRICK_ODD = [0.72, 0.70, 0.66];
export const LIME_OLD = [0.80, 0.77, 0.70];
export const BARK_PATCH = [0.38, 0.31, 0.24];
export const SHEET_WHITE = [0.88, 0.87, 0.83];
export const INDIGO_FADED = [0.22, 0.30, 0.40];
export const CLAY_BROWN = [0.46, 0.30, 0.20];

/**
 * Canon #55 Shared Stone Well & Washing Trough in the central 6 x 6 m Well Square:
 * - Stone well mouth 0.84 m across, 0.64 m high, worn rim
 * - Heavy round wooden lid resting atop the well mouth HELD DOWN WITH THREE BIG STONES (#55!)
 * - 2.0 m tall timber frame with overhead windlass pulley, rope & hanging wooden bucket
 * - 1.6 m carved granite washing trough beside the well with damp dark water inside
 */
export function sharedWellSquare(x, y, z = 0) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 1.0, 1.0, 0.44);
    // Octagonal worn stone well curb (0.86 m diameter, 0.62 m high)
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) / 8 * Math.PI * 2;
      block('stone', [Math.cos(a) * 0.44, Math.sin(a) * 0.44, 0.31], [0.16, 0.36, 0.62], {
        R: turn(0, 0, a), r: 0.025, tint: STONE_DARK, keep: true
      });
    }
    // Heavy round wooden plank well lid resting over the mouth + THREE BIG STONES weighting it down (#55!)
    tube('board', [0, 0, 0.61], [0, 0, 0.67], 0.48, { sides: 14, tint: OLD_WOOD, keep: true });
    for (const [sx, sy, rx, ry, rz] of [
      [-0.16, 0.14, 0.22, 0.17, 0.15],
      [0.18, 0.06, 0.20, 0.19, 0.14],
      [-0.02, -0.18, 0.24, 0.16, 0.16]
    ]) {
      block('stone', [sx, sy, 0.67 + rz * 0.46], [rx, ry, rz], {
        R: turn(0.08, -0.06, sx * 3.1), r: 0.055, tint: STONE_WARM, keep: true
      });
    }
    // 2.05 m timber pulley A-frame straddling the well + hanging rope & stave wooden bucket!
    for (const sx of [-0.68, 0.68]) {
      beam([sx, -0.18, 0], [sx, 0, 2.08], 0.09, 0.09, { mat: 'timber', tint: DARK_WOOD, keep: true });
      beam([sx, 0.18, 0], [sx, 0, 2.08], 0.09, 0.09, { mat: 'timber', tint: DARK_WOOD, keep: true });
    }
    beam([-0.82, 0, 2.02], [0.82, 0, 2.02], 0.10, 0.12, { mat: 'timber', tint: OLD_WOOD, keep: true });
    // Tiny tiled rain-cap over well beam
    const cL = Math.hypot(0.36, 0.22);
    for (const s of [-1, 1]) tiled((u, v) => [u, s * 0.36 * (1 - v / cL), 2.10 + 0.22 * (v / cL)], -0.88, 0.88, cL, { tint: 0.66, rafters: 0 });
    // Pulley wheel, hemp rope & wooden bucket resting beside well curb
    tube('timber', [-0.04, 0, 1.88], [0.04, 0, 1.88], 0.11, { sides: 10, tint: DARK_WOOD, keep: true });
    tube('rope', [0, 0, 1.86], [0.32, -0.68, 0.32], 0.014, { sides: 5, tint: [0.76, 0.68, 0.46] });
    tube('timber', [0.36, -0.72, 0.0], [0.36, -0.72, 0.32], 0.13, { r1: 0.16, sides: 10, tint: OLD_WOOD, keep: true });
    tube('iron', [0.36, -0.72, 0.12], [0.36, -0.72, 0.15], 0.145, { sides: 10 });
    tube('iron', [0.36, -0.72, 0.26], [0.36, -0.72, 0.29], 0.162, { sides: 10 });

    // 1.6 m Carved Stone Washing Trough right next to the well (#55!)
    within([-1.45, -0.35, 0], { angle: 0.18 }, () => {
      contactAO(0, 0, 0.01, 0.92, 0.44, 0.38);
      block('stone', [0, 0, 0.10], [1.62, 0.68, 0.20], { tint: STONE_DARK, keep: true });
      for (const sy of [-0.28, 0.28]) block('stone', [0, sy, 0.34], [1.62, 0.12, 0.32], { r: 0.018, tint: STONE, keep: true });
      for (const sx of [-0.75, 0.75]) block('stone', [sx, 0, 0.34], [0.12, 0.48, 0.32], { r: 0.018, tint: STONE, keep: true });
      // Dark standing rainwater inside washing trough + wooden washboard leaning inside
      block('dark', [0, 0, 0.34], [1.36, 0.44, 0.04], { keep: true });
      block('board', [0.28, 0.02, 0.40], [0.46, 0.26, 0.03], { R: turn(0.35, 0.2, 0.1), tint: PALE_WOOD });
    });
  });
}

/**
 * Canon #52 Bamboo Pole Stretched High Across a Narrow Back Lane with Wet White Sheets & Patched Laundry!
 */
export function laneLaundryPole(a, b, { seed = 1, whiteSheet = true } = {}) {
  chance(seed, 53);
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  const ang = Math.atan2(dy, dx);
  tube('bambooCulm', a, b, 0.026, { sides: 7, tint: [0.58, 0.54, 0.36], keep: true });
  within([(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5], { angle: ang }, () => {
    const count = whiteSheet ? 2 : 3;
    for (let i = 0; i < count; i++) {
      const lx = mix(-len * 0.34, len * 0.34, count === 1 ? 0.5 : i / (count - 1));
      const w = U(0.46, 0.78), drop = U(0.88, 1.38);
      const col = (whiteSheet && i === 0) ? SHEET_WHITE : (rnd() < 0.55 ? SHEET_WHITE.map(v => v * 0.90) : INDIGO_FADED);
      cloth(lx - w * 0.5, 0, -0.02, w, drop, col, { folds: 2 });
    }
  });
}

/**
 * Canon #51 / #53 Small Crooked Poor-Quarter House (one-storey or two-storey):
 * - Lower half old mismatched grey bricks, upper half crooked weathered planks & patched lime plaster
 * - Sagging tiled roof mended with dark bark sheets & weighted holding stones
 * - Optional timber leaning prop, lean-to shed awning, crooked plank door & torn paper window!
 */
export function poorHouse(x, y, {
  w = 4.2, d = 5.2, storeys = 1, angle = 0, seed = 1,
  prop = false, leanTo = false, doorFace = 'south', lanternLit = false
} = {}) {
  chance(seed, 61, Math.round(w * 10 + d * 10));
  const eaveH = storeys === 2 ? U(4.3, 4.7) : U(2.55, 2.85);
  const ridgeH = eaveH + (storeys === 2 ? 1.55 : 1.25);
  const hx = w * 0.5, hy = d * 0.5;
  const lean = U(-0.028, 0.028); // subtle organic settling tilt!

  within([x, y, 0], { angle }, () => {
    contactAO(0, 0, 0.01, hx + 0.35, hy + 0.35, 0.42);
    // Low uneven stone/brick foundation curb
    block('stone', [0, 0, 0.09], [w + 0.14, d + 0.14, 0.18], { tint: STONE_DARK, keep: true });
    // Lower storey of old mismatched grey bricks (z = 0.18..1.65 m)
    block('brick', [0, 0, 0.92], [w, d, 1.50], { tint: BRICK_ODD.map(v => v * U(0.88, 1.06)), keep: true });
    // Upper half: alternating patched lime plaster OR crooked dark planks with one pale new replacement board (#53/#62!)
    const upperMat = storeys === 2 ? (rnd() < 0.5 ? 'board' : 'limeOld') : 'limeOld';
    const upperH = eaveH - 1.65;
    block(upperMat, [lean * 1.2, 0, 1.65 + upperH * 0.5], [w + 0.04, d + 0.04, upperH], {
      tint: upperMat === 'board' ? OLD_WOOD : LIME_OLD, keep: true
    });
    // One pale new repair plank nailed awkwardly across an older wall (#62)
    if (fine && rnd() < 0.65) {
      block('board', [U(-hx * 0.4, hx * 0.4), -hy - 0.04, U(1.4, eaveH - 0.4)], [0.22, 0.04, U(1.1, 1.8)], { tint: PALE_WOOD });
    }
    // Gable end triangles sealing under roof along X ends (-hx, +hx)
    for (const sx of [-hx + 0.12, hx - 0.12]) {
      for (let st = 0; st < 4; st++) {
        const f = st / 4, gd = d * (1 - f * 0.85);
        block('limeOld', [sx, 0, eaveH + (st + 0.5) * (ridgeH - eaveH) / 4], [0.22, gd, (ridgeH - eaveH) / 4 + 0.08], { tint: LIME_OLD, keep: true });
      }
    }

    // Crooked plank door (0.85 x 1.9 m) & small patched paper window on the lane-facing side!
    const df = doorFace === 'south' ? -hy : hy;
    const sgn = Math.sign(df);
    block('timber', [-hx * 0.25, df + sgn * 0.04, 1.05], [0.96, 0.08, 1.96], { tint: DARK_WOOD, keep: true });
    block('board', [-hx * 0.25, df + sgn * 0.06, 1.04], [0.84, 0.06, 1.86], { R: turn(0, 0, U(-0.04, 0.04)), tint: OLD_WOOD, keep: true });
    // Small paper window with wooden bars & a dark torn hole (#53!)
    block('timber', [hx * 0.34, df + sgn * 0.04, 1.56], [0.88, 0.08, 0.82], { tint: DARK_WOOD, keep: true });
    block('oiledPaper', [hx * 0.34, df + sgn * 0.05, 1.56], [0.74, 0.04, 0.68], { keep: true });
    block('dark', [hx * 0.34 + 0.14, df + sgn * 0.075, 1.48], [0.18, 0.02, 0.20], {}); // torn paper hole!
    for (const bx of [-0.18, 0, 0.18]) {
      beam([hx * 0.34 + bx, df + sgn * 0.08, 1.20], [hx * 0.34 + bx, df + sgn * 0.08, 1.92], 0.024, 0.024, { mat: 'timber', up: UP, tint: DARK_WOOD });
    }
    if (storeys === 2) {
      // Second-storey small shuttered window
      block('timber', [0, df + sgn * 0.05, eaveH - 0.92], [1.15, 0.08, 0.96], { tint: DARK_WOOD, keep: true });
      block('oiledPaper', [0, df + sgn * 0.06, eaveH - 0.92], [0.96, 0.04, 0.80], { keep: true });
    }
    if (lanternLit) {
      lantern(-hx * 0.25 + 0.56, df + sgn * 0.36, 2.25, 0.16, [1.0, 0.74, 0.36], 0.30);
    }

    // Sagging black-tiled roof mended with dark bark patch sheets & weighted holding stones (#53!)
    const rRun = hy + 0.42, rRise = ridgeH - eaveH, rL = Math.hypot(rRun, rRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => {
        const t = v / rL;
        const sag = -0.10 * Math.sin((u + hx) / w * Math.PI) * (1 - Math.abs(t - 0.5) * 1.4);
        return [u, s * rRun * (1 - t), eaveH - 0.08 + rRise * t + sag];
      }, -hx - 0.28, hx + 0.28, rL, { tint: U(0.60, 0.70), moss: 0.65, rafters: 0 });
    }
    ridge(-hx - 0.28, hx + 0.28, 0, () => ridgeH - 0.04, { kind: 'plain', tint: 0.46 });
    // Bark patch & holding stones on the sagging roof (#53!)
    if (fine) {
      const px = U(-hx * 0.4, hx * 0.4);
      block('bark', [px, -hy * 0.48, eaveH + rRise * 0.46], [1.05, 0.85, 0.04], { R: turn(-Math.atan2(rRise, rRun), 0, 0.06), tint: BARK_PATCH });
      block('stone', [px - 0.24, -hy * 0.52, eaveH + rRise * 0.48], [0.18, 0.15, 0.11], { r: 0.04, tint: STONE_DARK });
      block('stone', [px + 0.26, -hy * 0.44, eaveH + rRise * 0.54], [0.16, 0.14, 0.10], { r: 0.04, tint: STONE_DARK });
    }

    // Optional crooked timber leaning prop shoring up an old wall (#66!)
    if (prop) {
      tube('timber', [hx + 0.95, -hy * 0.35, 0], [hx - 0.02, -hy * 0.35, eaveH * 0.78], 0.075, { sides: 7, tint: OLD_WOOD, keep: true });
      tube('timber', [hx + 0.95, hy * 0.35, 0], [hx - 0.02, hy * 0.35, eaveH * 0.78], 0.075, { sides: 7, tint: OLD_WOOD, keep: true });
    }
    // Optional low makeshift plank lean-to roof tucked against the side (#51!)
    if (leanTo) {
      for (const py of [-hy * 0.72, hy * 0.72]) {
        beam([-hx - 1.15, py, 0], [-hx - 1.15, py, 1.82], 0.07, 0.07, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
      }
      block('board', [-hx - 0.62, 0, 2.02], [1.35, d * 0.85, 0.05], { R: turn(0, -0.32, 0), tint: OLD_WOOD, keep: true });
    }
  });
}

/**
 * Canon #54 Walkable Only Room of a Poor Family (3.4 x 4.8 m, ceiling 2.45 m):
 * - Opens WEST onto the Shared Well Square via a crooked open front plank door (0.85 x 1.9 m)
 *   AND opens EAST into the east back lane via a rear door!
 * - Solid watertight brick-lower / plank-upper walls + dark timber ceiling joists
 * - Interior furnishings (#54):
 *   1) Wide shared family plank bed (2.1 x 1.75 m) with FIVE neatly rolled faded quilts!
 *   2) Clay cooking stove (土灶) with cast-iron wok & glowing dying embers + firewood stack!
 *   3) Low wooden dining table with coarse ceramic bowls & stools!
 *   4) Tall brown glazed stoneware water jar (水缸)!
 *   5) Wooden hand-loom (织布机) in the corner with a half-finished length of faded-indigo cloth!
 */
export function walkablePoorRoom(x, y, z = 0) {
  within([x, y, z], {}, () => {
    const W = 3.6, L = 4.9, H = 2.48; // exact canon #54: 3.4 x 4.8 m clear inside, ceiling 2.45 m!
    const hx = W * 0.5, hy = L * 0.5;
    contactAO(0, 0, 0.01, hx + 0.4, hy + 0.4, 0.42);
    // Worn packed-earth & stone threshold floor
    block('mud', [0, 0, 0.03], [W + 0.1, L + 0.1, 0.06], { tint: [0.58, 0.54, 0.48], keep: true });

    // Solid watertight North & South end walls (y = -hy, +hy)
    for (const sy of [-hy, hy]) {
      block('brick', [0, sy, 0.65], [W + 0.24, 0.24, 1.30], { tint: BRICK_ODD, keep: true });
      block('limeOld', [0, sy, 1.88], [W + 0.24, 0.24, 1.24], { tint: LIME_OLD, keep: true });
      for (let st = 0; st < 4; st++) {
        const gw = (W + 0.2) * (1 - st * 0.22);
        block('limeOld', [0, sy, H + (st + 0.5) * 0.34], [gw, 0.24, 0.38], { tint: LIME_OLD, keep: true });
      }
    }
    // West front wall (facing Well Square, x = -hx) with OPEN 0.92 x 1.92 m front doorway at y in [-1.5..-0.58] + torn paper window!
    block('brick', [-hx, -2.0, 0.65], [0.24, 1.0, 1.30], { tint: BRICK_ODD, keep: true });
    block('limeOld', [-hx, -2.0, 1.88], [0.24, 1.0, 1.24], { tint: LIME_OLD, keep: true });
    block('brick', [-hx, 0.96, 0.65], [0.24, 3.06, 1.30], { tint: BRICK_ODD, keep: true });
    block('limeOld', [-hx, 0.96, 1.88], [0.24, 3.06, 1.24], { tint: LIME_OLD, keep: true });
    block('limeOld', [-hx, -1.04, 2.22], [0.24, 1.06, 0.56], { tint: LIME_OLD, keep: true });
    // Front crooked plank door swung open inward!
    within([-hx + 0.10, -1.50, 0.06], { angle: 0.92 }, () => boards(0, 0.90, 0, 0, 1.88, OLD_WOOD, { w: 0.18, thick: 0.05 }));
    // East rear wall (x = +hx) with rear doorway at y in [0.6..1.52] (closed or slightly ajar)
    block('brick', [hx, -0.95, 0.65], [0.24, 3.10, 1.30], { tint: BRICK_ODD, keep: true });
    block('limeOld', [hx, -0.95, 1.88], [0.24, 3.10, 1.24], { tint: LIME_OLD, keep: true });
    block('brick', [hx, 2.0, 0.65], [0.24, 0.96, 1.30], { tint: BRICK_ODD, keep: true });
    block('limeOld', [hx, 2.0, 1.88], [0.24, 0.96, 1.24], { tint: LIME_OLD, keep: true });
    block('limeOld', [hx, 1.06, 2.22], [0.24, 1.04, 0.56], { tint: LIME_OLD, keep: true });
    within([hx - 0.10, 0.60, 0.06], { angle: 1.45 }, () => boards(0, 0.88, 0, 0, 1.88, DARK_WOOD, { w: 0.18, thick: 0.05 }));

    // Dark plank ceiling at z = H = 2.48 m + rafters + sagging tiled roof overhead
    block('board', [0, 0, H + 0.03], [W + 0.12, L + 0.12, 0.07], { scale: 2, tint: DARK_WOOD, keep: true });
    for (let by = -2.0; by <= 2.01; by += 1.0) beam([-hx, by, H - 0.08], [hx, by, H - 0.08], 0.09, 0.11, { mat: 'timber', tint: DARK_WOOD, keep: true });
    const rRun = hx + 0.45, rRise = 1.38, rL = Math.hypot(rRun, rRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => [s * rRun * (1 - v / rL), u, H - 0.08 + rRise * (v / rL)], -hy - 0.32, hy + 0.32, rL, { tint: 0.64, moss: 0.62, rafters: 0 });
    }
    within([0, 0, 0], { quarter: 1 }, () => ridge(-hy - 0.32, hy + 0.32, 0, () => H + 1.32, { kind: 'plain', tint: 0.46 }));

    // ---- INTERIOR FURNISHINGS (#54 poor_room!) ----
    // 1. One Wide Shared Family Plank Bed (2.15 x 1.75 m) against North-West corner with FIVE rolled quilts!
    within([-0.55, 1.38, 0.06], {}, () => {
      plank(0, 0, 0.46, 2.08, 1.72, 0.05, OLD_WOOD, { grain: 0, keep: true });
      for (const sx of [-0.94, 0.94]) for (const sy of [-0.76, 0.76]) {
        beam([sx, sy, 0], [sx, sy, 0.45], 0.07, 0.07, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
      }
      // Woven straw bed mat with dark cloth trim
      block('straw', [0, 0, 0.495], [1.98, 1.62, 0.025], { tint: [0.64, 0.56, 0.39], keep: true });
      block('timber', [0, -0.82, 0.49], [2.04, 0.04, 0.04], { tint: DARK_WOOD });
      // FIVE neatly rolled faded patched family quilts lined up along the back edge of the bed (#54!)
      const qCols = [[0.42, 0.46, 0.52], [0.56, 0.50, 0.42], [0.34, 0.42, 0.48], [0.52, 0.44, 0.38], [0.46, 0.49, 0.42]];
      const qInner = [[0.34, 0.32, 0.28], [0.44, 0.38, 0.31], [0.28, 0.33, 0.37], [0.40, 0.33, 0.29], [0.36, 0.37, 0.31]];
      for (let i = 0; i < 5; i++) {
        const qx = -0.76 + i * 0.38 + (i % 2 === 0 ? -0.01 : 0.01);
        const qr = 0.132 + (i % 3) * 0.008;
        const y0 = 0.26 + (i % 2) * 0.03, y1 = 0.74 - ((i + 1) % 2) * 0.02;
        tube('cloth', [qx, y0, 0.505 + qr], [qx, y1, 0.505 + qr], qr, { sides: 16, tint: qCols[i], keep: true });
        // Layered spiral core at both rolled ends so they read as folded fabric quilts
        tube('cloth', [qx, y0 - 0.006, 0.505 + qr], [qx, y1 + 0.006, 0.505 + qr], qr * 0.64, { sides: 14, tint: qInner[i], keep: true });
        tube('cloth', [qx, y0 - 0.011, 0.505 + qr], [qx, y1 + 0.011, 0.505 + qr], qr * 0.30, { sides: 10, tint: qCols[i], keep: true });
      }
    });

    // 2. Clay Cooking Stove (土灶) against South-East wall with iron wok, chimney flue & glowing embers!
    within([1.15, -1.78, 0.06], {}, () => {
      block('limeOld', [0, 0, 0.38], [0.95, 0.88, 0.76], { r: 0.03, tint: [0.68, 0.64, 0.56], keep: true });
      block('dark', [-0.48, 0, 0.22], [0.06, 0.32, 0.34], { keep: true }); // firebox mouth
      block('ember', [-0.42, 0, 0.14], [0.16, 0.22, 0.10], { tint: [1.1, 0.32, 0.06], keep: true }); // dying coals!
      tube('iron', [0, 0, 0.72], [0, 0, 0.84], 0.28, { r1: 0.32, sides: 16, keep: true }); // iron wok
      tube('board', [0, 0, 0.84], [0, 0, 0.90], 0.30, { r1: 0.16, sides: 14, tint: OLD_WOOD, keep: true }); // wooden wok lid
      block('limeOld', [0.32, -0.32, 1.45], [0.24, 0.24, 1.90], { tint: [0.62, 0.58, 0.52], keep: true }); // mud chimney flue
    });

    // 3. Low Wooden Dining Table (0.95 x 0.72 x 0.66 m) with ceramic bowls, chopsticks & oil lamp + 2 low stools!
    within([0.45, -0.35, 0.06], {}, () => {
      plank(0, 0, 0.66, 0.96, 0.72, 0.04, OLD_WOOD, { keep: true });
      for (const sx of [-0.40, 0.40]) for (const sy of [-0.28, 0.28]) beam([sx, sy, 0], [sx, sy, 0.64], 0.045, 0.045, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
      for (const [bx, by] of [[-0.22, 0.10], [0.18, -0.08], [-0.04, -0.18]]) {
        tube('pot', [bx, by, 0.68], [bx, by, 0.75], 0.045, { r1: 0.075, sides: 16, tint: [0.62, 0.60, 0.54], keep: true });
        tube('pot', [bx, by, 0.742], [bx, by, 0.752], 0.064, { sides: 14, tint: [0.34, 0.32, 0.28], keep: true });
      }
      // Small ceramic oil lamp burning softly on the family table
      tube('pot', [0.24, 0.18, 0.68], [0.24, 0.18, 0.76], 0.05, { sides: 12, tint: CLAY_BROWN, keep: true });
      tube('glow', [0.24, 0.18, 0.76], [0.24, 0.18, 0.84], 0.022, { r1: 0.004, sides: 10, tint: [1.2, 0.86, 0.44], keep: true });
      // Two low stools tucked beside the table
      for (const [tx, ty] of [[-0.58, 0.04], [0.10, -0.58]]) {
        plank(tx, ty, 0.40, 0.34, 0.22, 0.035, OLD_WOOD, { keep: true });
        for (const lx of [-0.12, 0.12]) beam([tx + lx, ty, 0], [tx + lx, ty, 0.39], 0.032, 0.032, { mat: 'timber', up: UP, tint: DARK_WOOD });
      }
    });

    // 4. Tall Brown Glazed Stoneware Water Jar (水缸) beside the stove!
    tube('pot', [1.22, -0.82, 0.06], [1.22, -0.82, 0.78], 0.24, {
      sides: 12, rows: 6, tint: CLAY_BROWN, keep: true,
      bulge: t => 0.20 + 0.13 * Math.sin(t * Math.PI * 0.85)
    });
    tube('board', [1.22, -0.82, 0.78], [1.22, -0.82, 0.81], 0.26, { sides: 12, tint: PALE_WOOD }); // half wooden jar lid

    // 5. Wooden Hand-Loom (织布机) in the South-West corner with half-finished woven indigo cloth (#54!)
    within([-0.92, -1.92, 0.06], { angle: 0.06 }, () => {
      for (const sx of [-0.52, 0.52]) for (const sy of [-0.42, 0.42]) {
        beam([sx, sy, 0], [sx, sy, 1.48], 0.055, 0.055, { mat: 'timber', up: UP, tint: DARK_WOOD, keep: true });
      }
      beam([-0.56, -0.42, 1.42], [0.56, -0.42, 1.42], 0.06, 0.07, { mat: 'timber', tint: OLD_WOOD, keep: true });
      beam([-0.56, 0.42, 1.42], [0.56, 0.42, 1.42], 0.06, 0.07, { mat: 'timber', tint: OLD_WOOD, keep: true });
      beam([-0.54, 0, 0.82], [0.54, 0, 0.82], 0.05, 0.06, { mat: 'timber', tint: PALE_WOOD, keep: true });
      // Half-finished strip of faded-indigo woven cloth stretched across the loom warp!
      block('cloth', [0, 0.0, 0.84], [0.68, 0.84, 0.015], { R: turn(-0.14, 0, 0), tint: INDIGO_FADED, keep: true });
      // Bare warp threads extending toward back roller
      for (let i = -3; i <= 3; i++) {
        tube('rope', [i * 0.09, -0.38, 0.78], [i * 0.09, 0.38, 0.90], 0.005, { sides: 4, tint: SHEET_WHITE });
      }
    });
  });
}
