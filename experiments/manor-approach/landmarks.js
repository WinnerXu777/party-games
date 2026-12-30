// Midnight Manor Exterior & Approach (子夜深宅 · 宅门外):
// East-to-West progression transitioning straight out of West Gentry Courtyard Lane across a dark moat stone bridge,
// into the damp granite Manor Forecourt flanked by carved stone lions & tall vermilion lantern stands,
// up the steps past the open Guest Book (名册) and ajar lacquer-black Manor Gate (子夜深宅),
// into the walkable Spirit Screen Entry Courtyard (影壁院) & Moon Gate (月亮门),
// beneath the towering silhouette of the Star Tower (观星楼), Opera Stage (戏台), Ancestral Hall (祠堂), & Rockery Grotto (假山)!
import { U, rnd, mix, clamp, turn, within, solid, block, beam, tube, tiled, chance, fine } from '../canal-street/kit.js';
import { house, width } from '../canal-street/pieces.js';
import * as L from '../canal-street/landmarks.js';
import { drawVariedHouse } from '../old-town/town-kit.js';
import {
  WATER, LACQUER, VERMILION, VERMILION_DARK, GOLD_TRIM, LIME_MANOR,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, contactAO, quad,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, sumeruBase, balustrade,
  cypress, bambooClump, lotusPad, lotusBloom, stoneLantern,
  stoneLion, lanternStand, guestBookStand, manorWall, moonGateWall, starTower, rockeryGrotto
} from './manor-kit.js';

export { WATER };
export const MOAT_X = 13.6;

// Smooth walkable elevation helper across the Outer Moat Bridge & Manor Gate Terrace steps!
export function manorGround(x, y) {
  // 1. Outer Moat Stone Arch Bridge centered at x = 13.6, y in [-1.65..+1.65]
  if (Math.abs(y) < 1.65 && Math.abs(x - MOAT_X) < 4.7) {
    return L.bridgeAt(x - MOAT_X);
  }
  // 2. Manor Gate 3-Step Granite Terrace (z = 0.54 for x in [-10.6..-5.8], ramps on east [-5.8..-4.5] and west [-11.8..-10.6])
  if (Math.abs(y) < 6.8) {
    if (x <= -5.8 && x >= -10.6) return 0.54;
    if (x > -5.8 && x < -4.5 && Math.abs(y) < 3.4) return 0.54 * clamp((-4.5 - x) / 1.3, 0, 1);
    if (x < -10.6 && x > -11.8 && Math.abs(y) < 3.4) return 0.54 * clamp((x - (-11.8)) / 1.2, 0, 1);
  }
  return 0;
}

/**
 * 1. Hero Grand Manor Gatehouse (子夜深宅 · 宅门) at x = -8.2, spanning y in [-6.8..+6.8]:
 *    - 3-step granite Sumeru terrace (z = 0.54 m)
 *    - Aged vermilion columns, carved lacquer beams, multi-tier dougong brackets & spandrels
 *    - Gilded lacquer plaque `子夜深宅` + vertical couplets (`深院灯残人未散` / `子夜门开客自来`)
 *    - Huge lacquer-black & vermilion iron-studded double doors — NORTH LEAF AJAR (+38°) to walk inside!
 *    - Double-eave upturned black-tiled roof with chiwen finials, concave-seated ridge beasts & bronze eave bells!
 *    - The Open Guest Book (名册) on its black-lacquer lectern right beside the ajar threshold!
 */
export function grandManorGatehouse() {
  within([-8.2, 0, 0], {}, () => {
    const W = 13.6, D = 4.8, zBase = 0.54, H1 = 4.55, H2 = 5.65;
    const hw = W * 0.5, hd = D * 0.5;
    contactAO(0, 0, 0.01, hd + 1.1, hw + 0.8, 0.50);
    solid(-hd, hd, -hw, hw, H1, H2 + 1.8);

    // Raised granite terrace (x in [-hd..+hd], y in [-hw..+hw], z = 0..0.54) + East & West entry stair flights!
    sumeruBase(-hd, hd, -hw, hw, 0, zBase);
    for (let st = 0; st < 3; st++) {
      const f = (st + 1) / 3, sz = zBase * (1 - f * 0.92), stepH = zBase / 3;
      // East approach steps (x = +2.4..+3.7)
      block('stone', [hd + 0.22 + st * 0.42, 0, zBase - (st + 0.5) * stepH], [0.46, 5.2, stepH + 0.02], { r: 0.015, tint: STONE, keep: true });
      // West courtyard steps (x = -2.4..-3.6)
      block('stone', [-hd - 0.20 - st * 0.38, 0, zBase - (st + 0.5) * stepH], [0.42, 5.2, stepH + 0.02], { r: 0.015, tint: STONE, keep: true });
    }
    // Carved granite cheek curbs flanking the East approach stairs
    for (const sy of [-2.75, 2.75]) {
      block('stone', [hd + 0.68, sy, 0.34], [1.45, 0.34, 0.68], { R: turn(0, 0.34, 0), r: 0.02, tint: STONE_DARK, keep: true });
    }

    // Solid side gatehouse guard rooms (south y in [-6.5..-2.1], north y in [+2.1..+6.5]) leaving wide 4.2 m central gate passage!
    for (const s of [-1, 1]) {
      const yMid = s * 4.35;
      block('brick', [0, yMid, zBase + 0.72], [D - 0.36, 4.35, 1.44], { tint: [0.68, 0.67, 0.64], keep: true });
      block('lime', [0, yMid, zBase + 2.72], [D - 0.36, 4.35, 2.56], { tint: LIME_MANOR, keep: true });
      // Recessed lacquer-framed lattice windows facing East onto forecourt
      within([hd - 0.14, yMid - 0.75, zBase + 1.45], { quarter: 1 }, () => {
        lattice(0, 1.50, 0, 1.38, 0, { wood: LACQUER, kind: 'steps', lit: true, foot: 0 });
      });
    }

    // Heavy Aged Vermilion Columns (front east row x = +2.15, center door row x = 0, rear west row x = -2.15)
    const ys = [-6.35, -2.15, 2.15, 6.35];
    for (const cx of [-2.15, 0, 2.15]) {
      for (const cy of ys) {
        column(cx, cy, zBase, H1, 0.21, { tint: VERMILION });
      }
      // Longitudinal lacquer architrave & fascia beams
      beam([cx, -hw + 0.1, H1 - 0.12], [cx, hw - 0.1, H1 - 0.12], 0.26, 0.30, { mat: 'lacquer', tint: LACQUER, keep: true });
      beam([cx, -hw + 0.1, H1 - 0.56], [cx, hw - 0.1, H1 - 0.56], 0.20, 0.22, { mat: 'vermilion', tint: VERMILION_DARK, keep: true });
    }
    // Cross tie beams & plank coffered gatehouse passage ceiling
    for (const cy of ys) {
      beam([-2.2, cy, H1 - 0.22], [2.2, cy, H1 - 0.22], 0.22, 0.26, { mat: 'lacquer', tint: LACQUER, keep: true });
    }
    block('lacquer', [0, 0, H1 - 0.06], [D + 0.2, 4.4, 0.10], { tint: LACQUER, keep: true });
    // Spandrel brackets (雀替) & multi-tier dougong under the grand eaves!
    for (const sy of [-1, 1]) {
      within([2.15, sy * 2.15, H1 - 0.45], { quarter: 1 }, () => queti(0, 0, 0, { dir: -sy, w: 0.62, h: 0.40, tint: VERMILION_DARK }));
    }
    for (let dy = -5.6; dy <= 5.61; dy += 1.4) {
      within([2.25, dy, H1 - 0.04], { quarter: 1 }, () => dougong(0, 0, 0, { scale: 0.92, tint: VERMILION_DARK, beamTint: LACQUER }));
      within([-2.25, dy, H1 - 0.04], { quarter: -1 }, () => dougong(0, 0, 0, { scale: 0.92, tint: VERMILION_DARK, beamTint: LACQUER }));
    }

    // ---- HUGE LACQUER-BLACK & VERMILION DOUBLE GATE DOORS (North leaf AJAR +38°!) ----
    // Raised lacquer wooden gate threshold sill (门槛) + stone door pivots
    block('lacquer', [0, 0, zBase + 0.10], [0.22, 4.15, 0.20], { tint: LACQUER, keep: true });
    // Door frame lintel & side jambs at x = 0
    beam([0, -2.02, zBase + 3.42], [0, 2.02, zBase + 3.42], 0.24, 0.28, { mat: 'lacquer', tint: LACQUER, keep: true });
    // South Door Leaf (y in [-1.95..0], CLOSED)
    within([0, -1.94, zBase + 0.14], {}, () => {
      block('lacquer', [0, 0.96, 1.62], [0.12, 1.92, 3.24], { tint: LACQUER, keep: true });
      block('vermilion', [0.065, 0.96, 1.62], [0.02, 1.72, 3.00], { tint: VERMILION_DARK, keep: true });
      if (fine) for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) {
        tube('brass', [0.075, 0.26 + c * 0.35, 0.42 + r * 0.48], [0.115, 0.26 + c * 0.35, 0.42 + r * 0.48], 0.028, { sides: 8, tint: GOLD_TRIM });
      }
      tube('brass', [0.08, 1.62, 1.48], [0.14, 1.62, 1.48], 0.11, { sides: 12, tint: GOLD_TRIM, keep: true });
    });
    // North Door Leaf (hinged at y = +1.94, SWUNG INWARD AJAR by 42° so players walk right into the Entry Courtyard!)
    within([0, 1.94, zBase + 0.14], { angle: 0.74 }, () => {
      block('lacquer', [0, -0.96, 1.62], [0.12, 1.92, 3.24], { tint: LACQUER, keep: true });
      block('vermilion', [0.065, -0.96, 1.62], [0.02, 1.72, 3.00], { tint: VERMILION_DARK, keep: true });
      if (fine) for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) {
        tube('brass', [0.075, -0.26 - c * 0.35, 0.42 + r * 0.48], [0.115, -0.26 - c * 0.35, 0.42 + r * 0.48], 0.028, { sides: 8, tint: GOLD_TRIM });
      }
      tube('brass', [0.08, -1.62, 1.48], [0.14, -1.62, 1.48], 0.11, { sides: 12, tint: GOLD_TRIM, keep: true });
    });

    // ---- GILDED HORIZONTAL PLAQUE (`子夜深宅`) & VERTICAL COUPLETS facing East (+X) ----
    block('lacquer', [2.36, 0, H1 - 0.56], [0.12, 2.76, 0.84], { tint: LACQUER, keep: true });
    quad('manorPlaque',
      [2.44, -1.30, H1 - 0.94], [2.44, 1.30, H1 - 0.94],
      [2.44, 1.30, H1 - 0.18], [2.44, -1.30, H1 - 0.18],
      [1, 0, 0]);
    // Flanking gilded lacquer couplets on the two inner vermilion columns (y = -2.15, +2.15)
    for (const [cy, matName] of [[-2.15, 'coupletR'], [2.15, 'coupletL']]) {
      block('lacquer', [2.34, cy, zBase + 1.95], [0.06, 0.38, 2.48], { tint: LACQUER, keep: true });
      quad(matName,
        [2.38, cy - 0.16, zBase + 0.76], [2.38, cy + 0.16, zBase + 0.76],
        [2.38, cy + 0.16, zBase + 3.14], [2.38, cy - 0.16, zBase + 3.14],
        [1, 0, 0]);
    }

    // ---- DOUBLE-EAVE UPTURNED BLACK-TILED MANOR GATE ROOF + CHIWEN & RIDGE BEASTS ----
    // Lower sweeping hipped eave skirt
    const eRun = 1.65, eRise = 0.92, eL = Math.hypot(eRun, eRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => {
        const t = v / eL, lift = 0.24 * Math.pow(Math.abs(u) / (hw + 1.15), 3) * (1 - t);
        return [s * (hd + 1.35 - t * eRun), u, H1 - 0.08 + eRise * t + lift];
      }, -hw - 1.15, hw + 1.15, eL, { tint: 0.54, rafters: 0.6 });
    }
    // Upper clerestory frieze + main upturned roof
    block('lacquer', [0, 0, H1 + 0.78], [D - 0.6, W - 0.8, 1.05], { tint: LACQUER, keep: true });
    const mRun = hd + 1.15, mRise = 2.45, mL = Math.hypot(mRun, mRise);
    const zTop = H2 + mRise;
    for (const s of [-1, 1]) {
      tiled((u, v) => {
        const t = v / mL, c = 0.38 * Math.pow(Math.abs(u) / (hw + 0.95), 3) * (1 - t);
        return [s * (mRun * (1 - t)), u, H2 - 0.04 + mRise * (0.68 * t + 0.32 * t * t) + c];
      }, -hw - 0.95, hw + 0.95, mL, { tint: 0.50, rafters: 0 });
    }
    within([0, 0, 0], { quarter: 1 }, () => {
      ridge(-hw - 0.95, hw + 0.95, 0, () => zTop - 0.02, { kind: 'fine', tint: 0.42 });
    });
    // Sculpted Chiwen finials crowning both ends of the main ridge + corner eave bells!
    within([0, -hw - 0.75, zTop + 0.22], { quarter: 1 }, () => chiwen(0, 0, 0, { dir: -1, scale: 0.92 }));
    within([0, hw + 0.75, zTop + 0.22], { quarter: 1 }, () => chiwen(0, 0, 0, { dir: 1, scale: 0.92 }));
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      eaveBell(sx * (hd + 1.18), sy * (hw + 1.02), H1 + 0.05, 0.95);
    }

    // Twin Grand Palace Lanterns hanging inside the outer gate porch!
    for (const ly of [-1.42, 1.42]) {
      lantern(1.48, ly, H1 - 1.15, 0.24, [1.0, 0.74, 0.32], 0.52);
    }
    // Single dim warm lantern hanging inside the inner porch looking onto the Spirit Screen
    lantern(-1.35, 0, H1 - 1.18, 0.22, [1.0, 0.70, 0.28], 0.54);

    // ---- THE GUEST BOOK LECTERN (名册) standing right beside the ajar threshold! ----
    guestBookStand(1.85, -1.55, zBase, { angle: 0.22 });
  });
}

/**
 * 2. Walkable Inner Entry Courtyard (影壁院), Carved Spirit Screen (照壁), Moon Gate (月亮门), & Covered Veranda (游廊)
 */
export function innerEntryCourtyard() {
  // Damp granite flagstones across inner entry courtyard (x in [-24.5..-10.6], y in [-11.8..+11.8])
  L.paving(-24.6, -10.5, -11.8, 11.8, { long: 1.35, wide: 0.72, tint: 0.88 });

  // Grand Carved Brick & Tile Spirit Screen Wall (照壁 / 影壁) directly facing the ajar gate at x = -15.4, y = 0!
  within([-15.4, 0, 0], { quarter: 1 }, () => {
    contactAO(0, 0, 0.01, 3.8, 0.72, 0.46);
    sumeruBase(-3.4, 3.4, -0.44, 0.44, 0, 0.62);
    block('brick', [0, 0, 2.02], [6.4, 0.54, 2.85], { tint: [0.68, 0.67, 0.64], keep: true });
    // Recessed whitewashed border frame + carved pine-and-cloud stone relief on BOTH faces!
    block('lime', [0, 0, 2.04], [5.4, 0.58, 2.15], { tint: LIME_MANOR, keep: true });
    quad('spiritScreen', [-2.35, -0.31, 1.12], [2.35, -0.31, 1.12], [2.35, -0.31, 2.96], [-2.35, -0.31, 2.96], [0, -1, 0]);
    quad('spiritScreen', [2.35, 0.31, 1.12], [-2.35, 0.31, 1.12], [-2.35, 0.31, 2.96], [2.35, 0.31, 2.96], [0, 1, 0]);
    // Sweeping upturned black-tiled cap with fine ridge & chiwen!
    const rRun = 0.78, rRise = 0.56, rL = Math.hypot(rRun, rRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => [u, s * rRun * (1 - v / rL), 3.44 + rRise * (v / rL) + 0.14 * Math.pow(Math.abs(u) / 3.7, 3)], -3.7, 3.7, rL, { tint: 0.54, rafters: 0 });
    }
    ridge(-3.7, 3.7, 0, () => 4.04, { kind: 'fine', tint: 0.42 });
    // Twin stone garden lanterns flanking the Spirit Screen
    stoneLantern(-3.95, -0.95, 0, { lit: true });
    stoneLantern(3.95, -0.95, 0, { lit: true });
  });

  // North Inner Garden Wall with Walkable 2.5 m Circular Moon Gate (月亮门) opening onto the Dark Garden Pond!
  within([-24.6, 11.8, 0], {}, () => moonGateWall(16.4, { h: 3.35, gateAt: 0.38, seed: 201 }));
  // West Rear Courtyard Wall separating the Entry Courtyard from the inner Opera Stage garden (with vermilion leak-windows!)
  within([-24.6, -11.8, 0], { quarter: 1 }, () => manorWall(23.6, { h: 3.45, windowAt: 0.32, seed: 202 }));

  // South Covered Garden Veranda (游廊) along y = -11.8 with vermilion pillars, bench rail & gold silk lanterns!
  within([-24.6, -11.8, 0], {}, () => {
    manorWall(16.4, { h: 3.35, windowAt: 0.5, seed: 203 });
    for (let x = 1.2; x <= 15.2; x += 2.8) {
      column(x, 2.2, 0.12, 3.10, 0.13, { tint: VERMILION });
      beam([x, 0.2, 2.98], [x, 2.2, 2.98], 0.12, 0.14, { mat: 'lacquer', tint: LACQUER, keep: true });
      if (x < 14.0) {
        // Low veranda sitting bench rail (美人靠)
        plank(x + 1.4, 2.2, 0.54, 2.6, 0.36, 0.045, LACQUER, { grain: 0, keep: true });
        beam([x, 2.38, 0.94], [x + 2.8, 2.38, 0.94], 0.06, 0.06, { mat: 'vermilion', tint: VERMILION_DARK });
      }
    }
    beam([0.6, 2.2, 3.04], [15.8, 2.2, 3.04], 0.15, 0.18, { mat: 'lacquer', tint: LACQUER, keep: true });
    const vRun = 2.65, vRise = 1.05, vL = Math.hypot(vRun, vRise);
    tiled((u, v) => [u, 2.55 - v * vRun / vL, 2.96 + v * vRise / vL], 0.2, 16.2, vL, { tint: 0.54, rafters: 0.6 });
    for (const lx of [4.0, 9.6, 13.8]) lantern(lx, 1.45, 2.48, 0.17, [1.0, 0.74, 0.32], 0.32);
  });

  // Inner Courtyard Ancient Cypresses & Bamboo Groves
  within([-21.2, -6.4, 0], {}, () => cypress(7.8, 41, { ribbons: false }));
  within([-21.8, 6.2, 0], {}, () => bambooClump(5.8, 42));
  within([-12.5, 9.6, 0], {}, () => bambooClump(5.2, 43));

  // Inner Dark Garden Pond Quay & Zigzag Stone Bridge (九曲桥) glimpsed cleanly through the Moon Gate (y > +12)!
  within([0, 0, 0], {}, () => {
    L.paving(-23.0, -14.2, 12.0, 14.4, { long: 1.1, wide: 0.62, tint: 0.85 });
    within([-24.6, 14.4, 0], { quarter: 2 }, () => L.quay(10.0, 24.6));
    // Zigzag stone slab bridge stepping across the dark inner pond toward the Rockery Grotto!
    const segs = [[-18.4, 14.4, -18.4, 17.8], [-18.4, 17.8, -21.2, 19.6], [-21.2, 19.6, -21.2, 22.8]];
    for (const [x0, y0, x1, y1] of segs) {
      const len = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0);
      within([(x0 + x1) * 0.5, (y0 + y1) * 0.5, -0.45], { angle: ang }, () => {
        block('stone', [0, 0, 0], [len + 0.35, 1.32, 0.22], { r: 0.02, tint: STONE, keep: true });
        for (const sx of [-len * 0.4, len * 0.4]) block('stone', [sx, 0, -0.55], [0.32, 0.95, 1.05], { tint: STONE_DARK });
      });
    }
    // Cupped lotus pads & pale night lotus blooms floating on the dark inner garden pond
    for (let i = 0; i < 16; i++) {
      chance(510 + i, 13);
      const lx = U(-28.5, -14.8), ly = U(15.2, 23.2);
      lotusPad(lx, ly, WATER + 0.02, U(0.22, 0.36), 510 + i);
      if (i % 5 === 0) lotusBloom(lx + 0.14, ly + 0.10, WATER + 0.03, 520 + i);
    }
  });
}

/**
 * 3. Outer Manor Forecourt, Stone Lions, Lantern Stands, Moat Bridge & Gentry Approach Lane!
 */
export function forecourtAndApproach() {
  // Forecourt blue-stone flagstones (x in [-8.2..+10.8], y in [-12.5..+12.5])
  L.paving(-8.2, 10.8, -12.5, 12.5, { long: 1.35, wide: 0.72, tint: 0.90 });

  // Outer Forecourt Boundary Walls along North (y=+12.5) and South (y=-12.5) with vermilion-framed leak-windows!
  within([-8.2, 12.5, 0], {}, () => manorWall(19.0, { h: 3.30, windowAt: 0.46, seed: 301 }));
  within([-8.2, -12.5, 0], {}, () => manorWall(19.0, { h: 3.30, windowAt: 0.46, seed: 302 }));
  // Outer Forecourt East Quay along the Dark Manor Moat (x = +10.8) + Carved Lotus Balustrades!
  within([10.8, -28.0, 0], { quarter: 1 }, () => L.quay(0, 56.0, { gaps: [[26.3, 29.7]] }));
  balustrade([10.55, -12.2], [10.55, -1.75], 0, { span: 1.68, h: 0.92, tint: STONE });
  balustrade([10.55, 1.75], [10.55, 12.2], 0, { span: 1.68, h: 0.92, tint: STONE });

  // Stone Guardian Lions (石狮) & Tall Vermilion Lantern Stands flanking the Grand Manor Gate!
  stoneLion(-3.8, -3.55, 0, { angle: 0 });
  stoneLion(-3.8, 3.55, 0, { angle: 0 });
  lanternStand(-3.8, -5.85, 0);
  lanternStand(-3.8, 5.85, 0);

  // Ancient Cypresses flanking the forecourt corners (austere, no temple red ribbons!)
  within([5.4, -9.4, 0], {}, () => cypress(8.4, 61, { ribbons: false }));
  within([5.4, 9.4, 0], {}, () => cypress(8.8, 62, { ribbons: false }));
  within([-2.2, 10.6, 0], {}, () => bambooClump(5.6, 63));
  within([-2.2, -10.6, 0], {}, () => bambooClump(5.6, 64));

  // Outer Moat Stone Arch Bridge spanning East–West across the dark Estate Moat at x = 13.6!
  within([MOAT_X, 0, 0], { quarter: 1 }, L.bridge);
  // East Bank Quay & Approach from West Gentry Courtyard Lane (x in [+16.4..+36.0])!
  within([16.4, 28.0, 0], { quarter: -1 }, () => L.quay(0, 56.0, { gaps: [[26.3, 29.7]] }));
  L.paving(16.4, 38.0, -3.4, 3.4, { long: 1.3, wide: 0.68, tint: 0.92 });
  // Tall whitewashed Gentry Courtyard Lane walls lining the East Approach!
  within([16.6, 3.5, 0], {}, () => L.streetWall(21.0, 3.4, { mat: 'lime', tint: LIME_MANOR, shift: 11 }));
  within([16.6, -3.8, 0], {}, () => L.streetWall(21.0, 3.4, { mat: 'lime', tint: LIME_MANOR, shift: 29 }));
  // Weeping willows & floating lotus pads along the dark Manor Moat!
  for (const [wx, wy, wh] of [[17.6, -8.5, 6.6], [17.6, 9.2, 6.2], [9.8, -16.5, 6.4], [9.8, 16.5, 6.0]]) {
    within([wx, wy, 0], {}, () => L.willow(wh));
  }
  for (let i = 0; i < 20; i++) {
    chance(610 + i, 19);
    const lx = U(11.6, 15.6), ly = (i % 2 === 0 ? 1 : -1) * U(3.2, 22.0);
    lotusPad(lx, ly, WATER + 0.02, U(0.24, 0.38), 610 + i);
  }
  // Quiet approach lanterns along Gentry Lane East side
  L.lampPost(21.5, 3.0, -1);
  L.lampPost(30.5, -3.0, 1);
}

/**
 * 4. Towering Midnight Manor Inner Skyline (Star Tower 观星楼, Opera Stage 戏台, Ancestral Hall 祠堂, Rockery Grotto 假山)
 *    Rising dramatically above the inner walls & cypresses!
 */
export function innerManorSkyline() {
  // 1. Star Tower (观星楼) — 14.8 m three-storey octagonal observatory pavilion rising above the NW roofline!
  starTower(-31.5, 11.2, 0);

  // 2. Rockery Grotto (假山) — craggy Taihu limestone peaks beside the inner pond!
  rockeryGrotto(-24.8, 20.5, 0, { seed: 77 });
  within([-27.5, 17.0, 0], {}, () => cypress(9.0, 71, { ribbons: false }));
  within([-20.5, 24.5, 0], {}, () => L.willow(6.8));

  // 3. Opera Stage Double-Eave Pavilion (戏台) rising directly behind the Spirit Screen!
  within([-33.5, -1.0, 0], {}, () => {
    const W = 11.6, D = 8.4, H1 = 5.4, H2 = 7.4;
    block('lime', [0, 0, H1 * 0.5], [D, W, H1], { tint: [0.76, 0.74, 0.68], keep: true });
    for (const cy of [-5.2, -1.8, 1.8, 5.2]) column(D * 0.5 + 0.1, cy, 0.2, H1, 0.20, { tint: VERMILION });
    // Lower sweeping hipped eave
    const eL = Math.hypot(1.8, 1.0);
    for (const s of [-1, 1]) tiled((u, v) => [s * (D * 0.5 + 1.6 - v * 1.8 / eL), u, H1 - 0.1 + 1.0 * (v / eL) + 0.26 * Math.pow(Math.abs(u) / (W * 0.5 + 1.2), 3) * (1 - v / eL)], -W * 0.5 - 1.2, W * 0.5 + 1.2, eL, { tint: 0.50, rafters: 0 });
    // Upper stage clerestory & grand double-eave roof
    block('lacquer', [0, 0, H1 + 1.0], [D - 1.0, W - 1.0, 2.0], { tint: LACQUER, keep: true });
    // Warm amber glow peeking through upper stage clerestory lattice
    block('lamp', [D * 0.5 - 0.45, 0, H1 + 1.15], [0.08, 6.2, 1.05], { tint: [1.0, 0.72, 0.34], keep: true });
    const mRun = D * 0.5 + 1.2, mRise = 2.95, mL = Math.hypot(mRun, mRise);
    for (const s of [-1, 1]) tiled((u, v) => [s * mRun * (1 - v / mL), u, H2 + mRise * (0.66 * (v / mL) + 0.34 * (v / mL) ** 2) + 0.42 * Math.pow(Math.abs(u) / (W * 0.5 + 1.1), 3) * (1 - v / mL)], -W * 0.5 - 1.1, W * 0.5 + 1.1, mL, { tint: 0.48, rafters: 0 });
    within([0, 0, 0], { quarter: 1 }, () => ridge(-W * 0.5 - 1.1, W * 0.5 + 1.1, 0, () => H2 + mRise, { kind: 'fine', tint: 0.40 }));
    within([0, -W * 0.5 - 0.85, H2 + mRise + 0.24], { quarter: 1 }, () => chiwen(0, 0, 0, { dir: -1, scale: 1.0 }));
    within([0, W * 0.5 + 0.85, H2 + mRise + 0.24], { quarter: 1 }, () => chiwen(0, 0, 0, { dir: 1, scale: 1.0 }));
  });

  // 4. Ancestral Hall (祠堂) — solemn stepped horse-head gables & dark tile ridge on the SW flank!
  within([-32.5, -16.5, 0], {}, () => {
    const W = 10.4, D = 7.6, H = 5.8;
    block('brick', [0, 0, 1.4], [D, W, 2.8], { tint: [0.64, 0.63, 0.60], keep: true });
    block('lime', [0, 0, 4.3], [D, W, 3.0], { tint: [0.80, 0.78, 0.73], keep: true });
    // Stepped horse-head end gables along North/South ends
    for (const sy of [-W * 0.5, W * 0.5]) {
      for (let st = 0; st < 3; st++) {
        const sd = D * (1 - st * 0.28);
        block('lime', [0, sy, H + 0.55 + st * 0.82], [sd, 0.36, 0.95], { tint: [0.82, 0.80, 0.74], keep: true });
        block('tile', [0, sy, H + 1.05 + st * 0.82], [sd + 0.24, 0.56, 0.14], { tint: 0.48, keep: true });
      }
    }
    const rRun = D * 0.5 + 0.8, rRise = 2.4, rL = Math.hypot(rRun, rRise);
    for (const s of [-1, 1]) tiled((u, v) => [s * rRun * (1 - v / rL), u, H - 0.1 + rRise * (v / rL)], -W * 0.5 + 0.15, W * 0.5 - 0.15, rL, { tint: 0.50, rafters: 0 });
    within([0, 0, 0], { quarter: 1 }, () => ridge(-W * 0.5 + 0.15, W * 0.5 - 0.15, 0, () => H + rRise - 0.04, { kind: 'fine', tint: 0.42 }));
  });

  // Framing estate cypresses & garden walls closing the inner compound silhouette
  for (const [cx, cy, ch, sd] of [[-28.5, 6.2, 8.8, 81], [-29.0, -9.8, 8.6, 82], [-38.5, -8.5, 9.6, 83], [-39.0, 5.5, 9.4, 84]]) {
    within([cx, cy, 0], {}, () => cypress(ch, sd, { ribbons: false }));
  }
}

/**
 * 5. 360-Degree Perimeter Town & Estate Closure (`back: true`, far-only for crisp performance)
 */
export function perimeterClosure() {
  let k = 919;
  const r = () => { k = (Math.imul(k ^ (k >>> 15), 0x2c1b3c6d) + 0x297a2d39) | 0; return ((k ^ (k >>> 13)) >>> 0) / 4294967296; };
  // East Town Skyline (connecting seamlessly back into West Gentry Courtyard Lane & Old Town Streets!)
  const eastTown = [
    [22, 5.5, 0, 4, 801], [32, 5.5, 0, 4, 802], [22, -5.5, 2, 4, 803], [32, -5.5, 2, 4, 804],
    [42, -5.5, -1, 5, 805], [22, 18.0, 0, 4, 806], [22, -18.0, 2, 4, 807],
    [34, 18.0, 0, 4, 808], [34, -18.0, 2, 4, 809]
  ];
  for (const [x, y, q, bays, sd] of eastTown) {
    const h = drawVariedHouse(r, bays, 'canal');
    const X = width(h);
    within(q === 2 ? [x + X, y] : [x, y], { quarter: q }, () => house(h, sd));
  }
  // High dark estate outer walls continuing North, South & West + far misty hills/earth apron
  within([-46, 28, 0], {}, () => manorWall(57, { h: 3.4, seed: 820 }));
  within([-46, -26, 0], {}, () => manorWall(57, { h: 3.4, seed: 821 }));
  within([-46, -26, 0], { quarter: 1 }, () => manorWall(54, { h: 3.4, seed: 822 }));

  L.earth(-85, 10.8, -68, 14.4, -0.06, 0.56);
  L.earth(-85, 10.8, 24.5, 68, -0.06, 0.56);
  L.earth(-85, -32.0, 14.4, 24.5, -0.06, 0.56);
  L.earth(-14.2, 10.8, 12.2, 26.0, -0.06, 0.56); // Seals NE garden strip between inner pond & moat!
  L.earth(16.4, 80, -68, 68, -0.06, 0.62);
  // Dark water beds beneath Outer Moat & Inner Garden Pond
  block('mud', [MOAT_X, 0, WATER - 0.85], [7.2, 84, 0.2], { tint: [0.10, 0.12, 0.10], keep: true });
  block('mud', [-23.0, 19.5, WATER - 0.85], [18.5, 14.0, 0.2], { tint: [0.10, 0.12, 0.10], keep: true });
}
