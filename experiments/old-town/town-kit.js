// Reusable modular architecture & street-variety kit for Old Town Streets (城中街巷).
// Extends canal-street/pieces.js with 5 new reusable urban pieces:
//   1. shopArcade()        — recessed ground-floor timber colonnade (廊棚)
//   2. bridgeHouse()       — over-street 2nd-storey bridge room (过街楼)
//   3. courtyardGatehouse()— tall gentry brick/lime wall + projecting tile-hood gate (门楼) + peeking bamboo
//   4. cornerShop()        — two-face corner building (转角楼) with corner balcony & lanterns
//   5. stoneArchway()      — 3-bay carved granite memorial archway (牌坊)
// Plus noticeWall(), earthGodShrine(), tradeDress() (6 new trades), and drawVariedHouse() anti-repetition composer.
import { U, rnd, mix, clamp, turn, within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth, chance, mesh, fine, COLS } from '../canal-street/kit.js';
import { house, width, stones, boards, plank, prism, lattice, lantern, jar, ridge, pent, firewall, WOOD, TONE, G, UP as FLOOR_UP, BAY } from '../canal-street/pieces.js';
import { streetWall, sign, basket, firewood, bench, table } from '../canal-street/landmarks.js';

export { house, width, G, BAY, WOOD, TONE };
export const WATER = -1.05;
const UP = [0, 1, 0];
const STONE = [0.92, 0.90, 0.85];
const STONE_DARK = [0.70, 0.69, 0.65];
const DARK_WOOD = [0.50, 0.42, 0.36];
const WARM_WOOD = [0.78, 0.62, 0.48];
const PALE_WOOD = [1.02, 0.92, 0.78];
const LIME_WARM = [0.94, 0.91, 0.84];
const LIME_OLD = [0.84, 0.81, 0.74];
const BRICK_GREY = [0.78, 0.77, 0.74];

// ---- Exact-UV quad helper (for carved archway plaque, notice wall proclamations, shop banners)
export function quad(mat, p0, p1, p2, p3, n, { tint = 1 } = {}) {
  const m = mesh(mat), f = m.k;
  const col = Array.isArray(tint) ? tint : [tint, tint, tint];
  m.point(p0, n, 0, 1, col);
  m.point(p1, n, 1, 1, col);
  m.point(p2, n, 1, 0, col);
  m.point(p3, n, 0, 0, col);
  m.face(f, f + 1, f + 2);
  m.face(f, f + 2, f + 3);
}

// ---- Grounding contact AO decal under plinths, walls, stalls, archways
export function contactAO(x, y, z, rx, ry, alpha = 0.42) {
  const m = mesh('ao'), f = m.k;
  const c = [0.05, 0.05, 0.04];
  m.point([x - rx, y - ry, z], [0, 0, 1], 0, 0, c, alpha);
  m.point([x + rx, y - ry, z], [0, 0, 1], 1, 0, c, alpha);
  m.point([x + rx, y + ry, z], [0, 0, 1], 1, 1, c, alpha);
  m.point([x - rx, y + ry, z], [0, 0, 1], 0, 1, c, alpha);
  m.face(f, f + 1, f + 2);
  m.face(f, f + 2, f + 3);
}

// ---- Lightweight bamboo clump peeking over gentry courtyard walls
export function wallBamboo(x, y, z, { stalks = 9, high = 5.4, seed = 11 } = {}) {
  chance(seed, 37);
  within([x, y, z], {}, () => {
    const m = mesh('bamboo');
    for (let i = 0; i < stalks; i++) {
      const ox = U(-0.9, 0.9), oy = U(-0.45, 0.45), h = high * U(0.75, 1.12);
      const leanX = U(-0.45, 0.45), leanY = U(-0.55, 0.25);
      const p0 = [ox, oy, 0], p1 = [ox + leanX * 0.4, oy + leanY * 0.4, h * 0.52], p2 = [ox + leanX, oy + leanY, h];
      tube('bambooCulm', p0, p1, 0.032, { r1: 0.026, sides: 6, tint: [0.46, 0.56, 0.30], keep: true });
      tube('bambooCulm', p1, p2, 0.026, { r1: 0.015, sides: 5, tint: [0.50, 0.62, 0.32], keep: true });
      // Leaf sprays near top half (peeking nicely above 3.6 m wall!)
      const sprays = fine ? 7 : 3;
      for (let k = 0; k < sprays; k++) {
        const t = U(0.55, 1.0), bx = mix(p1[0], p2[0], t) + U(-0.42, 0.42), by = mix(p1[1], p2[1], t) + U(-0.42, 0.42), bz = mix(p1[2], p2[2], t) + U(-0.18, 0.26);
        const ang = U(0, 6.283), s = U(0.42, 0.68), ca = Math.cos(ang), sa = Math.sin(ang);
        const c = [0.46 * U(0.85, 1.15), 0.58 * U(0.85, 1.15), 0.28 * U(0.85, 1.15)];
        const f = m.k;
        m.point([bx - ca * s * 0.5, by - sa * s * 0.5, bz + 0.06], [0, 0, 1], 0, 1, c);
        m.point([bx + ca * s * 0.5, by + sa * s * 0.5, bz + 0.06], [0, 0, 1], 1, 1, c);
        m.point([bx + ca * s * 0.5 - sa * s * 0.5, by + sa * s * 0.5 + ca * s * 0.5, bz - 0.16], [0, 0, 1], 1, 0, c);
        m.point([bx - ca * s * 0.5 - sa * s * 0.5, by - sa * s * 0.5 + ca * s * 0.5, bz - 0.16], [0, 0, 1], 0, 0, c);
        m.face(f, f + 1, f + 2); m.face(f, f + 2, f + 3);
      }
    }
  });
}

/**
 * 1. Ground-Floor Shop Arcade (廊棚): projects `out` meters in front of a shop row (-y direction),
 *    creating deep sheltered shadows, timber colonnade posts, stone bases, hanging lanterns & vertical banners!
 */
export function shopArcade(w, { out = 1.55, z = 3.28, drop = 0.62, wood = DARK_WOOD, seed = 101 } = {}) {
  chance(seed, 19);
  const bays = Math.max(2, Math.round(w / 2.6));
  const bw = w / bays;
  const eaveZ = z - drop;
  for (let i = 0; i <= bays; i++) {
    const px = i * bw;
    tube('stone', [px, -out, 0], [px, -out, 0.24], 0.16, { r1: 0.13, sides: 10, tint: STONE, keep: true });
    beam([px, -out, 0.22], [px, -out, eaveZ + 0.04], 0.15, 0.15, { mat: 'timber', up: UP, tint: wood, keep: true });
    // Horizontal tie beam back to facade & angled knee brace
    beam([px, -out, eaveZ - 0.08], [px, 0.05, eaveZ - 0.08], 0.11, 0.14, { mat: 'timber', tint: wood, keep: true });
    beam([px, -out, eaveZ - 0.62], [px, -out + 0.45, eaveZ - 0.10], 0.07, 0.09, { mat: 'timber', tint: wood });
  }
  // Longitudinal eave plate + decorative carved rail beam
  beam([-0.15, -out, eaveZ - 0.02], [w + 0.15, -out, eaveZ - 0.02], 0.14, 0.16, { mat: 'timber', tint: wood, keep: true });
  beam([-0.10, -out, eaveZ - 0.30], [w + 0.10, -out, eaveZ - 0.30], 0.08, 0.08, { mat: 'timber', tint: WARM_WOOD });
  // Pitched tiled arcade roof
  const L = Math.hypot(out + 0.32, drop + 0.12);
  tiled((u, s) => [u, -(out + 0.28) + s * (out + 0.32) / L, eaveZ - 0.06 + s * (drop + 0.12) / L], -0.18, w + 0.18, L, { tint: 0.72, rafters: L - 0.08 });
  solid(-0.1, w + 0.1, -out - 0.2, 0.05, eaveZ - 0.08, eaveZ + 0.06);
  // Hanging warm arcade lanterns & vertical shop banners on alternating bays
  for (let i = 0; i < bays; i++) {
    const cx = (i + 0.5) * bw;
    if (i % 2 === 0) lantern(cx, -out - 0.06, eaveZ - 0.46, 0.16, [1.0, 0.78, 0.44], 0.24);
    else {
      // Vertical cloth shop flag hanging cleanly out from colonnade beam
      beam([cx, -out, eaveZ - 0.12], [cx, -out - 0.52, eaveZ - 0.12], 0.04, 0.04, { mat: 'timber', tint: wood });
      quad('shopBanner',
        [cx - 0.16, -out - 0.46, eaveZ - 1.18], [cx + 0.16, -out - 0.46, eaveZ - 1.18],
        [cx + 0.16, -out - 0.46, eaveZ - 0.14], [cx - 0.16, -out - 0.46, eaveZ - 0.14],
        [0, -1, 0], { tint: i % 3 === 0 ? [0.92, 0.88, 0.78] : [0.76, 0.82, 0.86] });
    }
  }
}

/**
 * 2. Over-Street Bridge-House (过街楼): a 2nd-storey plastered/timber room spanning across a narrow alley!
 *    Local origin at center of alley floor; spans along X (`span`), extends along Y (`depth`), clear height `zClear`.
 */
export function bridgeHouse(x, y, { span = 2.6, depth = 3.8, zClear = 3.15, angle = 0, seed = 201 } = {}) {
  chance(seed, 23);
  within([x, y, 0], { angle }, () => {
    const hx = span * 0.5, hy = depth * 0.5, roomH = 2.35, zTop = zClear + roomH;
    solid(-hx - 0.3, hx + 0.3, -hy, hy, zClear, zTop + 0.6);
    // Heavy dark cross-beams & angled corbel brackets carrying the upper room over the alley
    for (let by = -hy + 0.25; by <= hy - 0.20; by += (depth - 0.5) / 3) {
      beam([-hx - 0.38, by, zClear - 0.12], [hx + 0.38, by, zClear - 0.12], 0.18, 0.22, { mat: 'timber', tint: DARK_WOOD, keep: true });
      for (const s of [-1, 1]) {
        beam([s * (hx + 0.18), by, zClear - 0.88], [s * (hx - 0.42), by, zClear - 0.16], 0.11, 0.13, { mat: 'timber', tint: DARK_WOOD, keep: true });
      }
    }
    // Dark plank underside soffit ceiling over the alley
    block('board', [0, 0, zClear + 0.02], [span + 0.52, depth + 0.06, 0.08], { scale: 2, tint: DARK_WOOD, keep: true });
    // Solid upper room walls (front -y and back +y) with framed paper lattice windows!
    const roomW = span + 0.44;
    for (const s of [-1, 1]) {
      const wy = s * hy;
      block('limeOld', [-roomW * 0.32, wy, zClear + roomH * 0.5], [roomW * 0.36, 0.22, roomH], { tint: LIME_OLD, keep: true });
      block('limeOld', [roomW * 0.32, wy, zClear + roomH * 0.5], [roomW * 0.36, 0.22, roomH], { tint: LIME_OLD, keep: true });
      block('limeOld', [0, wy, zClear + 0.32], [roomW * 0.34, 0.22, 0.64], { tint: LIME_OLD, keep: true });
      block('limeOld', [0, wy, zTop - 0.28], [roomW * 0.34, 0.22, 0.56], { tint: LIME_OLD, keep: true });
      // Recessed lattice window looking down the alley
      within([-0.55, wy + s * 0.09, zClear + 0.62], { quarter: s > 0 ? 2 : 0 }, () => {
        if (s > 0) within([-1.1, 0, 0], {}, () => lattice(0, 1.1, 0, 1.16, 0, { wood: DARK_WOOD, kind: 'grid', lit: true, foot: 0 }));
        else lattice(0, 1.1, 0, 1.16, 0, { wood: DARK_WOOD, kind: 'grid', lit: true, foot: 0 });
      });
      // Timber framing posts & fascia beam
      beam([-roomW * 0.5, wy + s * 0.12, zTop - 0.06], [roomW * 0.5, wy + s * 0.12, zTop - 0.06], 0.13, 0.15, { mat: 'timber', tint: DARK_WOOD, keep: true });
    }
    // Side walls closing into adjacent houses
    for (const sx of [-roomW * 0.5 + 0.1, roomW * 0.5 - 0.1]) {
      block('limeOld', [sx, 0, zClear + roomH * 0.5], [0.22, depth, roomH], { tint: LIME_OLD, keep: true });
    }
    // Pitched black-tiled roof bridging across the alley
    const rRun = hy + 0.48, rRise = 1.25, rL = Math.hypot(rRun, rRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => [u, s * rRun * (1 - v / rL), zTop - 0.06 + rRise * (v / rL)], -roomW * 0.52, roomW * 0.52, rL, { tint: 0.66, moss: 0.55, rafters: 0 });
    }
    ridge(-roomW * 0.52, roomW * 0.52, 0, () => zTop + rRise - 0.02, { kind: 'plain', tint: 0.48 });
    // Single warm lantern hanging beneath the bridge-house soffit
    lantern(0, -hy + 0.45, zClear - 0.48, 0.17, [1.0, 0.76, 0.38], 0.24);
  });
}

/**
 * 3. Gentry Courtyard Wall & Projecting Gatehouse (门楼):
 *    Runs along X from 0 to `w`, front at y = 0 (facing -y), wall height `wallH = 3.55 m`.
 *    Inserts a recessed stone-framed timber double gate with projecting tiled hood, stone drums & peeking courtyard bamboo!
 */
export function courtyardGatehouse(w, { wallH = 3.55, gateAt = 0.5, seed = 301 } = {}) {
  chance(seed, 31);
  const gw = 2.6, gx = clamp(w * gateAt, 1.8, w - 1.8);
  const g0 = gx - gw * 0.5, g1 = gx + gw * 0.5;
  contactAO(w * 0.5, 0.18, 0.01, w * 0.5 + 0.2, 0.55, 0.36);
  // Left & right high lime-over-granite courtyard compound walls with black-tiled coping
  if (g0 > 0.2) streetWall(g0, wallH, { mat: 'lime', tint: LIME_WARM, shift: seed * 1.3 });
  if (w - g1 > 0.2) within([g1, 0, 0], {}, () => streetWall(w - g1, wallH, { mat: 'lime', tint: LIME_WARM, shift: seed * 1.9 + 5 }));

  // Recessed Gatehouse (门楼) centered at gx
  within([gx, 0, 0], {}, () => {
    // Deep recessed granite/brick jambs (0.75 m deep)
    for (const sx of [-1.22, 1.22]) {
      block('brick', [sx, 0.36, 1.68], [0.34, 0.88, 3.36], { tint: BRICK_GREY, keep: true });
      block('stone', [sx, -0.02, 1.30], [0.22, 0.24, 2.60], { tint: STONE, r: 0.015, keep: true });
      // Carved stone drum stops (抱鼓石) flanking the gate threshold!
      block('stone', [sx - Math.sign(sx) * 0.16, -0.26, 0.22], [0.26, 0.44, 0.44], { r: 0.04, tint: STONE, keep: true });
      tube('stone', [sx - Math.sign(sx) * 0.16, -0.32, 0.56], [sx - Math.sign(sx) * 0.16 + 0.01, -0.32, 0.56], 0.20, { sides: 12, tint: STONE });
    }
    // Stone threshold step + deep lintel wall above doors
    stones(-1.15, 1.15, 0, 0.18, -0.36, 0.52, { long: 1.1 });
    block('stone', [0, 0.04, 2.74], [2.72, 0.34, 0.30], { tint: STONE, r: 0.015, keep: true });
    block('lime', [0, 0.36, 3.45], [2.85, 0.84, 1.18], { tint: LIME_WARM, keep: true });
    // Recessed dark double timber doors with iron studs & knockers (set back at y = +0.58)
    block('dark', [0, 0.66, 1.35], [2.16, 0.06, 2.52], { keep: true });
    for (const s of [-1, 1]) {
      within([s > 0 ? 0.03 : -1.04, 0.56, 0.18], {}, () => {
        boards(0, 1.01, 0, 0, 2.42, DARK_WOOD, { w: 0.24, thick: 0.055, loose: 0 });
        if (fine) for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
          tube('iron', [0.14 + c * 0.24, -0.02, 0.32 + r * 0.44], [0.14 + c * 0.24, -0.05, 0.32 + r * 0.44], 0.018, { sides: 6, tint: 1.2 });
        }
      });
      // Door knocker rings
      tube('brass', [s * 0.22, 0.53, 1.32], [s * 0.22, 0.49, 1.32], 0.055, { sides: 10, tint: [0.85, 0.68, 0.30] });
    }
    // Projecting upturned black-tiled gatehouse hood (门罩)
    for (const sx of [-1.25, 1.25]) {
      beam([sx, -0.02, 3.25], [sx, -0.78, 3.55], 0.12, 0.14, { mat: 'timber', tint: DARK_WOOD, keep: true });
    }
    beam([-1.65, -0.74, 3.58], [1.65, -0.74, 3.58], 0.12, 0.14, { mat: 'timber', tint: DARK_WOOD, keep: true });
    const hRun = 1.15, hRise = 0.78, hL = Math.hypot(hRun, hRise);
    for (const s of [-1, 1]) {
      tiled((u, v) => [u, 0.10 + s * hRun * (1 - v / hL), 3.60 + hRise * (v / hL) + 0.12 * Math.pow(Math.abs(u) / 1.85, 3)], -1.85, 1.85, hL, { tint: 0.66, rafters: 0 });
    }
    ridge(-1.85, 1.85, 0.10, () => 4.40, { kind: 'fine', tint: 0.50 });
    // Single quiet amber lantern tucked under the gate hood
    lantern(0, -0.35, 3.12, 0.16, [1.0, 0.76, 0.40], 0.22);
  });

  // Courtyard bamboo clumps peeking gracefully above the compound wall!
  if (g0 > 1.6) wallBamboo(g0 * 0.5, 1.25, 0, { stalks: 7, high: 5.4, seed: seed + 1 });
  if (w - g1 > 1.6) wallBamboo(g1 + (w - g1) * 0.5, 1.25, 0, { stalks: 7, high: 5.8, seed: seed + 2 });
}

/**
 * 4. Corner Two-Face Shop (转角楼): 2-storey corner landmark facing BOTH -Y (front) and +X (right side) or -X (left side),
 *    with upper lattice gallery, wrap-around corner balcony, dark timber eaves, and upturned tiled roof!
 */
export function cornerShop(x, y, { w = 7.6, d = 7.6, angle = 0, seed = 401, tone = 'cream', woodKey = 'dark', lit = true } = {}) {
  chance(seed, 41);
  within([x, y, 0], { angle }, () => {
    const H1 = 3.4, H2 = 5.8;
    const wCol = WOOD[woodKey] || DARK_WOOD;
    const tCol = TONE[tone] || LIME_WARM;
    contactAO(w * 0.5, d * 0.5, 0.01, w * 0.54, d * 0.54, 0.44);
    solid(0.1, w - 0.1, 0.1, d - 0.1, 0, H2);

    // Granite plinth + solid masonry core on back faces (+Y, -X)
    block('stone', [w * 0.5, d * 0.5, 0.16], [w + 0.18, d + 0.18, 0.32], { tint: STONE, keep: true });
    block('brick', [w * 0.5, d - 0.16, H1 * 0.5], [w, 0.32, H1], { tint: BRICK_GREY, keep: true });
    block('lime', [w * 0.5, d - 0.16, H1 + (H2 - H1) * 0.5], [w, 0.32, H2 - H1], { tint: tCol, keep: true });
    block('brick', [0.16, d * 0.5, H1 * 0.5], [0.32, d, H1], { tint: BRICK_GREY, keep: true });
    block('lime', [0.16, d * 0.5, H1 + (H2 - H1) * 0.5], [0.32, d, H2 - H1], { tint: tCol, keep: true });

    // Active Ground & Upper shop facades on BOTH Front (-Y) and Right (+X) street faces!
    const drawFace = (len) => {
      // Ground floor timber posts & folding lattice shop doors + counters
      const nb = Math.max(2, Math.round(len / 2.4));
      const bw = len / nb;
      for (let i = 0; i <= nb; i++) {
        const px = i * bw;
        tube('stone', [px, 0.02, 0], [px, 0.02, 0.24], 0.15, { sides: 10, tint: STONE, keep: true });
        beam([px, 0.02, 0.22], [px, 0.02, H2 + 0.05], 0.16, 0.16, { mat: 'timber', up: UP, tint: wCol, keep: true });
      }
      beam([0, 0.0, H1 - 0.08], [len, 0.0, H1 - 0.08], 0.18, 0.22, { mat: 'timber', tint: wCol, keep: true });
      beam([0, 0.0, H2 - 0.04], [len, 0.0, H2 - 0.04], 0.16, 0.18, { mat: 'timber', tint: wCol, keep: true });
      for (let i = 0; i < nb; i++) {
        const x0 = i * bw + 0.10, x1 = (i + 1) * bw - 0.10;
        if (i === 1) {
          // Recessed open shop counter alcove with plank interior, shelf jars & warm hanging lantern
          block('board', [(x0 + x1) * 0.5, 1.35, 1.55], [x1 - x0, 0.08, 2.9], { tint: WARM_WOOD, keep: true });
          for (const sx of [x0 + 0.04, x1 - 0.04]) block('board', [sx, 0.72, 1.55], [0.06, 1.35, 2.9], { tint: wCol, keep: true });
          plank((x0 + x1) * 0.5, 0.34, 0.88, x1 - x0 - 0.14, 0.44, 0.05, PALE_WOOD, { grain: 0, keep: true });
          block('board', [(x0 + x1) * 0.5, 0.38, 0.44], [x1 - x0 - 0.18, 0.36, 0.84], { tint: wCol, keep: true });
          for (const sz of [1.15, 1.72]) {
            plank((x0 + x1) * 0.5, 1.18, sz, x1 - x0 - 0.18, 0.24, 0.04, WARM_WOOD, { grain: 0, keep: true });
            for (let j = 0; j < 4; j++) jar(x0 + 0.32 + j * 0.46, 1.16, sz + 0.02, 0.46, j + i);
          }
          lantern((x0 + x1) * 0.5, 0.68, 2.38, 0.14, [1.0, 0.84, 0.54], 0.22);
        } else {
          lattice(x0, x1, 0.30, 2.75, 0.06, { wood: wCol, kind: 'long', lit, foot: 0.32 });
        }
        // Upper floor lattice band + projecting wrap-around balcony rail!
        lattice(x0, x1, H1 + 0.72, H2 - 0.16, 0.06, { wood: wCol, kind: 'grid', lit, foot: 0 });
        boards(x0, x1, 0.06, H1 + 0.05, H1 + 0.72, wCol, { w: 0.22 });
      }
      // Cantilevered upper wooden balcony & balustrade
      block('board', [len * 0.5, -0.34, H1 - 0.02], [len + 0.5, 0.72, 0.06], { grain: 0, tint: wCol, keep: true });
      beam([-0.25, -0.64, H1 + 0.88], [len + 0.25, -0.64, H1 + 0.88], 0.08, 0.07, { mat: 'timber', tint: wCol, keep: true });
      beam([-0.25, -0.64, H1 + 0.14], [len + 0.25, -0.64, H1 + 0.14], 0.06, 0.06, { mat: 'timber', tint: wCol, keep: true });
      for (let rx = 0.0; rx <= len + 0.01; rx += 0.24) {
        beam([rx, -0.64, H1 + 0.14], [rx, -0.64, H1 + 0.88], 0.024, 0.026, { mat: 'timber', up: UP, tint: wCol });
      }
      // Intermediate tiled pent overhang sheltering ground floor
      pent(-0.35, len + 0.35, H1 + 0.02, { out: 0.92, drop: 0.42, wood: wCol, props: false, tint: 0.72 });
      lantern(len * 0.5, -0.68, H1 - 0.52, 0.18, [1.0, 0.78, 0.42], 0.26);
    };

    // Front face (-Y)
    drawFace(w);
    // Right street face (+X)
    within([w, 0, 0], { quarter: 1 }, () => drawFace(d));

    // Classic upturned four-slope hipped black-tiled roof over the corner shop!
    const roofEave = 0.95, rRise = 2.45;
    const hw = w * 0.5 + roofEave, hd = d * 0.5 + roofEave;
    const curve = t => rRise * (0.65 * t + 0.35 * t * t);
    within([w * 0.5, d * 0.5, H2 - 0.04], {}, () => {
      for (let q = 0; q < 4; q++) {
        const spanW = q % 2 ? hd : hw, spanD = q % 2 ? hw : hd, flat = q % 2 ? 0 : 1.1;
        const go = q % 2 ? spanD : spanD - 0.2, L = Math.hypot(go, rRise);
        const edge = t => mix(spanW, flat, t);
        const P = (u, s) => {
          const t = clamp(s / L, 0, 1), e = Math.max(0.02, edge(t));
          const c = Math.pow(clamp(Math.abs(u) / e, 0, 1), 4) * Math.pow(1 - t, 2);
          return [u * (1 + 0.04 * c), -spanD + t * go - 0.24 * c, curve(t) + 0.44 * c];
        };
        within([0, 0, 0], { quarter: q }, () => {
          tiled(P, -spanW, spanW, L, { tint: 0.68, slip: 0.008, rafters: 0, keep: (u, s) => Math.abs(u) <= edge(clamp(s / L, 0, 1)) });
        });
      }
      ridge(-1.15, 1.15, 0, () => rRise + 0.06, { kind: 'fine', tint: 0.48 });
    });
  });
}

/**
 * 5. Carved 3-Bay Stone Memorial Archway (牌坊) anchoring the Central Crossroad!
 *    Spans 7.6 m wide across X (-3.8..+3.8), 4 granite pillars on drum plinths, carved lintels,
 *    upturned tiled hoods, and crisp procedural granite plaque (清风流芳).
 */
export function stoneArchway(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 4.4, 1.25, 0.42);
    const xs = [-3.6, -1.65, 1.65, 3.6];
    const hs = [4.45, 5.55, 5.55, 4.45];
    // 4 Granite columns with stepped square plinths & front/back stone drum buttresses (抱鼓石)
    xs.forEach((px, i) => {
      const h = hs[i];
      block('stone', [px, 0, 0.22], [0.58, 0.58, 0.44], { r: 0.02, tint: STONE_DARK, keep: true });
      block('stone', [px, 0, h * 0.5 + 0.2], [0.36, 0.36, h], { r: 0.018, tint: STONE, keep: true });
      for (const sy of [-0.46, 0.46]) {
        block('stone', [px, sy, 0.48], [0.24, 0.42, 0.96], { r: 0.04, tint: STONE_DARK, keep: true });
      }
    });
    // Center bay main beams (x in [-1.65..+1.65]) & plaque enclosure
    block('stone', [0, 0, 3.62], [3.55, 0.34, 0.34], { r: 0.018, tint: STONE, keep: true });
    block('stone', [0, 0, 4.72], [3.65, 0.38, 0.32], { r: 0.018, tint: STONE, keep: true });
    block('stone', [0, 0, 5.38], [3.85, 0.42, 0.28], { r: 0.018, tint: STONE_DARK, keep: true });
    // Center carved stone lintel panel + readable calligraphy plaque on BOTH faces (front -y and back +y)
    block('stone', [0, 0, 4.18], [3.12, 0.24, 0.80], { tint: STONE_DARK, keep: true });
    quad('archPlaque', [-1.22, -0.14, 3.88], [1.22, -0.14, 3.88], [1.22, -0.14, 4.48], [-1.22, -0.14, 4.48], [0, -1, 0]);
    quad('archPlaque', [1.22, 0.14, 3.88], [-1.22, 0.14, 3.88], [-1.22, 0.14, 4.48], [1.22, 0.14, 4.48], [0, 1, 0]);

    // Side bay lintels (left [-3.6..-1.65] and right [+1.65..+3.6])
    for (const cx of [-2.625, 2.625]) {
      block('stone', [cx, 0, 3.22], [1.96, 0.30, 0.26], { r: 0.015, tint: STONE, keep: true });
      block('stone', [cx, 0, 3.92], [1.96, 0.32, 0.26], { r: 0.015, tint: STONE, keep: true });
      block('stone', [cx, 0, 3.57], [1.62, 0.18, 0.46], { tint: STONE_DARK, keep: true });
    }

    // Stepped upturned black-tiled archway roofs (tall center crown + lower wing crowns)
    const hood = (x0, x1, zBase, run, rise) => {
      const L = Math.hypot(run, rise), mid = (x0 + x1) * 0.5, hw = (x1 - x0) * 0.5;
      for (const s of [-1, 1]) {
        tiled((u, v) => [u, s * run * (1 - v / L), zBase + rise * (v / L) + 0.14 * Math.pow(Math.abs(u - mid) / hw, 3)], x0, x1, L, { tint: 0.62, rafters: 0 });
      }
      ridge(x0, x1, 0, () => zBase + rise + 0.04, { kind: 'fine', tint: 0.48 });
    };
    hood(-2.15, 2.15, 5.48, 0.92, 0.68);
    hood(-4.05, -1.55, 4.28, 0.78, 0.54);
    hood(1.55, 4.05, 4.28, 0.78, 0.54);

    // Pair of warm lanterns hanging beneath the side bays
    for (const lx of [-2.62, 2.62]) lantern(lx, 0, 2.65, 0.18, [1.0, 0.78, 0.40], 0.34);
  });
}

/**
 * Public Brick Notice Wall (告示墙) with tiled coping & posted paper town proclamations.
 */
export function noticeWall(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 2.35, 0.55, 0.40);
    block('stone', [0, 0, 0.22], [4.3, 0.56, 0.44], { tint: STONE_DARK, keep: true });
    block('brick', [0, 0, 1.48], [4.1, 0.40, 2.15], { tint: BRICK_GREY, keep: true });
    // Recessed whitewashed plaster panel for notices
    block('lime', [0, -0.20, 1.56], [3.35, 0.04, 1.52], { tint: LIME_WARM, keep: true });
    // Three posted aged-paper proclamations on front face
    for (const [nx, nz, nw, nh] of [[-0.95, 1.62, 0.64, 0.92], [0.02, 1.54, 0.72, 0.98], [0.98, 1.64, 0.58, 0.84]]) {
      quad('noticePaper', [nx - nw * 0.5, -0.23, nz - nh * 0.5], [nx + nw * 0.5, -0.23, nz - nh * 0.5], [nx + nw * 0.5, -0.23, nz + nh * 0.5], [nx - nw * 0.5, -0.23, nz + nh * 0.5], [0, -1, 0]);
    }
    const rL = Math.hypot(0.58, 0.38);
    for (const s of [-1, 1]) tiled((u, v) => [u, s * 0.58 * (1 - v / rL), 2.52 + 0.38 * (v / rL)], -2.25, 2.25, rL, { tint: 0.64, rafters: 0 });
    ridge(-2.25, 2.25, 0, () => 2.94, { kind: 'plain', tint: 0.48 });
  });
}

/**
 * Small Street-Corner Earth God Shrine (土地龛) tucked into an alley wall with glowing incense stick.
 */
export function earthGodShrine(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0.01, 0.58, 0.48, 0.36);
    block('stone', [0, 0, 0.38], [0.92, 0.68, 0.76], { tint: STONE_DARK, keep: true });
    block('brick', [0, 0.06, 1.16], [0.84, 0.56, 0.84], { tint: BRICK_GREY, keep: true });
    block('dark', [0, -0.20, 1.12], [0.46, 0.08, 0.58], { keep: true });
    // Tiny stone tablet + incense cup with glowing ember tip
    block('stone', [0, -0.14, 1.08], [0.22, 0.06, 0.38], { tint: STONE, keep: true });
    tube('pot', [0, -0.26, 0.76], [0, -0.26, 0.88], 0.065, { r1: 0.08, sides: 10, tint: [0.48, 0.34, 0.24], keep: true });
    tube('ember', [0, -0.26, 0.88], [0, -0.26, 1.04], 0.008, { sides: 6, tint: [1.3, 0.38, 0.08], keep: true });
    const rL = Math.hypot(0.46, 0.32);
    for (const s of [-1, 1]) tiled((u, v) => [u, s * 0.46 * (1 - v / rL), 1.56 + 0.32 * (v / rL)], -0.56, 0.56, rL, { tint: 0.64, rafters: 0 });
    ridge(-0.56, 0.56, 0, () => 1.90, { kind: 'plain', tint: 0.48 });
  });
}

/**
 * Street-level trade props placed right in front of shops & workshops (y < 0 in house-local space).
 * Supports 6 new period trades: 'apothecary', 'bookshop', 'rice', 'pottery', 'hardware', 'tea'.
 */
export function tradeDress(trade, w, seed) {
  chance(seed, 53);
  if (trade === 'rice') {
    // Stacked plump woven burlap grain sacks + wooden scoop box
    for (let i = 0; i < 4; i++) {
      block('cloth', [0.85 + i * 0.46, -0.45, 0.24], [0.40, 0.56, 0.44], { r: 0.11, tint: [0.68, 0.60, 0.44], keep: true });
    }
    block('cloth', [1.30, -0.45, 0.62], [0.44, 0.54, 0.38], { r: 0.10, tint: [0.64, 0.56, 0.40], keep: true });
  } else if (trade === 'pottery') {
    // Cluster of tall & squat glazed stoneware jars outside the storefront
    for (let i = 0; i < 4; i++) {
      jar(0.75 + i * 0.54, -0.44 - (i % 2) * 0.18, 0, U(0.95, 1.38), i);
    }
  } else if (trade === 'tea') {
    // Outdoor wooden tasting table with benches & teapot
    if (w >= 4.2) table(w * 0.5, -0.95, 0);
  } else if (trade === 'hardware') {
    // Leaning bamboo/timber poles & heavy wooden workbench
    for (let i = 0; i < 5; i++) {
      tube('timber', [0.7 + i * 0.16, -0.58, 0], [0.75 + i * 0.15, -0.06, 2.35], 0.032, { sides: 6, tint: PALE_WOOD, keep: true });
    }
    bench(w - 1.2, -0.48, 0, 1.2);
  } else if (trade === 'apothecary') {
    // Flat woven bamboo herb-drying baskets on low trestles
    for (let i = 0; i < 2; i++) {
      const bx = 1.0 + i * 1.15;
      bench(bx, -0.52, 0, 0.85);
      tube('straw', [bx, -0.52, 0.46], [bx, -0.52, 0.54], 0.34, { r1: 0.38, sides: 14, tint: [0.74, 0.66, 0.46], keep: true });
      tube('mud', [bx, -0.52, 0.53], [bx, -0.52, 0.55], 0.32, { sides: 12, tint: [0.36, 0.42, 0.24] });
    }
  } else if (trade === 'bookshop') {
    // Low wooden display stall with neatly stacked thread-bound book bundles
    plank(w * 0.5, -0.52, 0.72, 1.65, 0.58, 0.04, WARM_WOOD, { keep: true });
    for (const lx of [-0.72, 0.72]) for (const ly of [-0.22, 0.22]) beam([w * 0.5 + lx, -0.52 + ly, 0], [w * 0.5 + lx, -0.52 + ly, 0.70], 0.045, 0.045, { mat: 'timber', up: UP, tint: DARK_WOOD });
    for (let i = 0; i < 5; i++) {
      block('cloth', [w * 0.5 - 0.56 + i * 0.28, -0.52, 0.82], [0.20, 0.28, 0.14], { r: 0.01, tint: i % 2 ? [0.16, 0.24, 0.38] : [0.76, 0.72, 0.62], keep: true });
    }
  }
}

/**
 * Anti-Repetition Procedural Street House Composer:
 * Generates coherent, varied 1910 Jiangnan house specs tuned to each district archetype
 * while preventing adjacent duplicate heights, walls, or gables.
 */
const pick = (r, a) => a[Math.floor(r() * a.length)];

export function drawVariedHouse(r, bays, district = 'avenue', prev = {}) {
  const recipes = {
    avenue: {
      ranks: ['middle', 'middle', 'rich', 'rich'],
      highProb: 0.88,
      trades: ['tea', 'apothecary', 'bookshop', 'cloth', 'rice', 'jars', 'lanterns'],
      signs: ['flag', 'gourd', 'coin', 'lanterns'],
      ageBias: 0.30,
      pentProb: 0.55
    },
    canal: {
      ranks: ['middle', 'rich', 'middle', 'poor'],
      highProb: 0.78,
      trades: ['tea', 'jars', 'cloth', 'baskets', 'rice', 'pottery'],
      signs: ['flag', 'gourd', 'lanterns'],
      ageBias: 0.42,
      pentProb: 0.45
    },
    craft: {
      ranks: ['poor', 'middle', 'poor', 'middle'],
      highProb: 0.46,
      trades: ['pottery', 'hardware', 'baskets', 'rice', 'jars'],
      signs: ['flag', 'gourd'],
      ageBias: 0.72,
      pentProb: 0.25
    },
    alley: {
      ranks: ['poor', 'poor', 'middle'],
      highProb: 0.42,
      trades: ['baskets', 'jars', 'pottery'],
      signs: [],
      ageBias: 0.80,
      pentProb: 0.15
    }
  };
  const cfg = recipes[district] || recipes.avenue;
  const rank = pick(r, cfg.ranks);

  // Prevent >1 consecutive identical height when district allows 1-storey mixes
  let high = r() < cfg.highProb;
  if (prev.sameHeightRun >= 2 && cfg.highProb < 0.85) high = !prev.high;

  // Choose wall material with anti-repeat check
  const wallPool = {
    poor: ['clay', 'limeOld', 'limeOld'],
    middle: ['lime', 'limeOld', 'brick'],
    rich: ['brick', 'lime', 'lime']
  }[rank];
  let wallMat = pick(r, wallPool);
  if (wallMat === prev.wall && r() < 0.65) wallMat = pick(r, wallPool);

  // Choose gable silhouette — force rhythmic horse-head firewalls every 2-3 lots!
  const gablePool = {
    poor: ['timber', 'timber', 'step3'],
    middle: ['timber', 'step3', 'round', 'step5'],
    rich: ['step5', 'round', 'step5', 'step3']
  }[rank];
  let gable = prev.noGableRun >= 2 ? pick(r, ['step3', 'step5', 'round']) : pick(r, gablePool);
  if (gable === prev.gable && gable !== 'timber') gable = 'timber';

  // Ground bays
  const openBay = pick(r, district === 'craft' ? ['boards', 'hatch', 'shop', 'door'] : ['shop', 'leaves', 'boards', 'hatch']);
  const restPool = {
    poor: ['door', 'bars', 'boards', 'hatch'],
    middle: ['shop', 'door', 'window', 'boards', 'leaves'],
    rich: ['window', 'gate', 'leaves', 'shop']
  }[rank];
  const ground = Array.from({ length: bays }, () => pick(r, restPool));
  if (district === 'avenue' || rank !== 'rich') ground[Math.floor(r() * bays)] = openBay;
  if (!ground.some(g => ['door', 'gate', 'shop', 'leaves', 'boards'].includes(g))) ground[0] = 'door';

  // Upper bays
  const upPool = {
    poor: ['planks', 'shutters', 'blank'],
    middle: ['window', 'shutters', 'band', 'balcony'],
    rich: ['window', 'balcony', 'band', 'window']
  }[rank];
  const unifiedUpper = rank !== 'poor' && r() < 0.42 && wallMat !== 'brick' ? pick(r, ['balcony', 'band']) : null;
  const upper = high ? ground.map(() => unifiedUpper || pick(r, upPool)) : null;

  const trade = pick(r, cfg.trades);
  // Map new trade names to canal-street's interior shelf renderer while keeping our extra trade name for street dressing!
  const shelfTrade = ['jars', 'cloth', 'baskets', 'lanterns'].includes(trade) ? trade : (trade === 'bookshop' ? 'cloth' : trade === 'hardware' ? 'baskets' : 'jars');

  const tone = pick(r, {
    poor: ['ochre', 'grey', 'cream'],
    middle: ['white', 'cream', 'rose', 'blue', 'ochre'],
    rich: ['white', 'cream', 'white']
  }[rank]);
  const wood = pick(r, {
    poor: ['grey', 'plain'],
    middle: ['plain', 'dark', 'red'],
    rich: ['dark', 'red', 'dark']
  }[rank]);
  const age = clamp(cfg.ageBias + (r() - 0.5) * 0.35, 0.08, 0.96);

  return {
    ground,
    upper,
    wall: wallMat,
    wallUp: wallMat === 'clay' ? 'limeOld' : wallMat,
    tone,
    wood,
    leafs: pick(r, [null, null, 'dark', 'green', 'blue']),
    lattice: pick(r, ['steps', 'grid', 'long']),
    gable,
    ridge: rank === 'rich' || (district === 'avenue' && r() < 0.5) ? 'fine' : 'plain',
    foot: rank === 'rich' ? 0.58 : 0.30,
    age,
    sag: rank === 'poor' ? 0.12 : 0.04,
    slope: 0.46 + 0.16 * r(),
    pent: high && !unifiedUpper && rank !== 'rich' && r() < cfg.pentProb,
    jut: high && !unifiedUpper && gable === 'timber' && r() < 0.35 ? 0.42 : 0,
    plankGable: rank === 'poor' && r() < 0.55,
    lit: r() < 0.62,
    trade: shelfTrade,
    extraTrade: trade,
    tile: 0.66 + 0.16 * r(),
    sign: cfg.signs.length && r() < 0.65 ? [pick(r, cfg.signs), 0.25 + r() * 1.4, high ? 3.05 : 2.8] : null
  };
}

/**
 * Helper to place a generated house cleanly with optional trade dressing & hanging sign.
 */
export function placeTownHouse(spec, seed, { dress = true, arcade = false } = {}) {
  const X = width(spec);
  house(spec, seed);
  if (arcade) {
    shopArcade(X, { out: 1.48, wood: WOOD[spec.wood] || DARK_WOOD, seed: seed + 17 });
  } else {
    if (spec.sign) {
      chance(seed, 9);
      const yOff = -(spec.jut || 0) - (spec.upper?.includes('balcony') ? 0.68 : 0);
      within([0, yOff, 0], {}, () => sign(spec.sign[1], spec.sign[2], spec.sign[0]));
    }
    if (dress && spec.extraTrade) {
      tradeDress(spec.extraTrade, X, seed + 31);
    }
  }
  return X;
}
