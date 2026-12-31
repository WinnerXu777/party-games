// Temple & civic architectural + botanical primitives built on top of ../canal-street/kit.js.
// Includes:
// - Continuous parallel-transport Catmull-Rom splineTube() for zero-gap organic tree trunks, flared roots & branches
// - Photorealistic ancient Chinese cypresses (古柏) with carved stone planters (树池) and curved alpha-cutout needle sprays
// - Jointed Chinese bamboo clumps (竹丛)
// - Carved drum column plinths (柱础), tapered temple columns, multi-tier dougong brackets (斗拱), spandrel brackets (雀替)
// - Sumeru stone terraces (须弥座), lotus-post balustrades (望柱), 3D carved relief panels (丹陛 / 螭首碑额)
// - Temple fire-water bronze cauldrons (太平缸), organic cupped lotus pads & reeds, carved steles, stone lanterns, and contact AO pads
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS
} from '../canal-street/kit.js';
import { stones, boards, plank, prism, lattice, lantern, ridge, WOOD } from '../canal-street/pieces.js';

export {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD
};

export const UP = [0, 1, 0];
export const STONE = [0.92, 0.89, 0.84];
export const STONE_WARM = [0.95, 0.90, 0.82];
export const STONE_DARK = [0.68, 0.67, 0.64];
export const MOSSY = [0.60, 0.65, 0.50];
export const TEMPLE_RED = [0.76, 0.30, 0.23];
export const TEMPLE_RED_DARK = [0.58, 0.24, 0.19];
export const TEMPLE_WALL = [0.78, 0.44, 0.34];
export const TEMPLE_OCHRE = [0.88, 0.72, 0.50];
export const BRONZE_DARK = [0.32, 0.36, 0.31];
export const BRONZE_WARM = [0.46, 0.40, 0.30];

function mix3(a, b, t) { return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; }

/** Evaluate a Catmull-Rom 3D spline at parameter u in [0, 1]. */
function evalSpline(pts, u) {
  const n = pts.length - 1;
  const s = clamp(u, 0, 1) * n;
  const i = Math.min(n - 1, Math.floor(s));
  const t = s - i, t2 = t * t, t3 = t2 * t;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[Math.min(n, i + 1)], p3 = pts[Math.min(n, i + 2)];
  return [0, 1, 2].map(k =>
    0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)
  );
}

/**
 * Watertight continuous 3D swept mesh along a Catmull-Rom spline using a parallel-transport Bishop frame.
 * Zero wedge cracks or twist flips even on heavily gnarled ancient tree trunks and roots!
 * rad(t, angle) returns local radius at lengthwise t in [0,1] and radial angle in [0, 2π].
 */
export function splineTube(mat, pts, rad, { rows = 18, sides = 12, scale = 1.0, tint = 1, capEnd = true, capStart = false, twist = 0 } = {}) {
  const R = fine ? rows : Math.max(4, Math.round(rows * 0.42));
  const S = fine ? sides : Math.max(6, Math.round(sides * 0.55));
  const m = mesh(mat), first = m.k;
  const c = tint.length ? tint : [tint, tint, tint];
  const oU = U(0, 1), oV = U(0, 1);

  // Sample spline positions, arc lengths, tangents, and parallel-transport (N, B) frames
  const P = [], arc = [0], T = [], N = [], B = [];
  for (let i = 0; i <= R; i++) {
    const p = evalSpline(pts, i / R);
    P.push(p);
    if (i > 0) arc.push(arc[i - 1] + Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1], p[2] - P[i - 1][2]));
  }
  for (let i = 0; i <= R; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(R, i + 1)];
    const t = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
    T.push(t);
    if (i === 0) {
      const ref = Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
      const n = unit(cross(ref, t));
      N.push(n);
      B.push(cross(t, n));
    } else {
      const prevN = N[i - 1];
      const d = prevN[0] * t[0] + prevN[1] * t[1] + prevN[2] * t[2];
      const proj = [prevN[0] - t[0] * d, prevN[1] - t[1] * d, prevN[2] - t[2] * d];
      const n = unit(Math.hypot(...proj) > 1e-5 ? proj : cross([1, 0, 0], t));
      N.push(n);
      B.push(cross(t, n));
    }
  }

  const rAvg = Math.max(0.03, rad(0.3, 0));
  const posAt = (i, a) => {
    const t = i / R;
    const r = Math.max(0.004, rad(t, a));
    const ca = Math.cos(a + t * twist), sa = Math.sin(a + t * twist);
    const dir = [N[i][0] * ca + B[i][0] * sa, N[i][1] * ca + B[i][1] * sa, N[i][2] * ca + B[i][2] * sa];
    return [P[i][0] + dir[0] * r, P[i][1] + dir[1] * r, P[i][2] + dir[2] * r];
  };

  for (let i = 0; i <= R; i++) {
    const t = i / R;
    const vCoord = arc[i] / scale + oV;
    const shade = 0.88 + 0.16 * smooth(0.0, 0.45, t);
    for (let j = 0; j <= S; j++) {
      const a = j / S * 6.2831853;
      const p = posAt(i, a);
      // Finite-difference surface normal respecting fluted bark ridges and taper
      const pa = posAt(i, a + 0.08), pb = posAt(i, a - 0.08);
      const pu = posAt(Math.min(R, i + 1), a), pd = posAt(Math.max(0, i - 1), a);
      const dA = [pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]];
      const dT = [pu[0] - pd[0], pu[1] - pd[1], pu[2] - pd[2]];
      const nrm = unit(cross(dA, dT));
      const uCoord = (j / S) * (6.2831853 * rAvg) / scale + oU;
      m.point(p, nrm, uCoord, vCoord, c.map(v => v * shade));
    }
  }
  m.grid(first, R + 1, S + 1, true);

  if (capEnd) {
    const mid = m.point(P[R], T[R], oU, oV, c.map(v => v * 0.85));
    const ring = [];
    for (let j = 0; j <= S; j++) ring.push(m.point(posAt(R, j / S * 6.2831853), T[R], oU, oV, c.map(v => v * 0.85)));
    for (let j = 0; j < S; j++) m.face(mid, ring[j], ring[j + 1]);
  }
  if (capStart) {
    const N0 = T[0].map(v => -v);
    const mid = m.point(P[0], N0, oU, oV, c.map(v => v * 0.75));
    const ring = [];
    for (let j = 0; j <= S; j++) ring.push(m.point(posAt(0, j / S * 6.2831853), N0, oU, oV, c.map(v => v * 0.75)));
    for (let j = 0; j < S; j++) m.face(mid, ring[j + 1], ring[j]);
  }
  return { P, T, N, B, arc };
}

/** True 3D carved low-relief slab facing -y (or tilted along slope when slopeY is given). */
export function relief(mat, x0, x1, z0, z1, y, high, { cell = 0.032, tint = STONE, slopeY = null } = {}) {
  const step = fine ? cell : cell * 2.8;
  const a = Math.max(4, Math.ceil((z1 - z0) / step) + 1);
  const b = Math.max(4, Math.ceil((x1 - x0) / step) + 1);
  const m = mesh(mat), first = m.k, H = new Float32Array(a * b);
  let top = 1e-4;
  for (let i = 0; i < a; i++) {
    for (let j = 0; j < b; j++) {
      const u = j / (b - 1), v = i / (a - 1);
      const h = high(x0 + (x1 - x0) * u, z0 + (z1 - z0) * v, u, v);
      H[i * b + j] = h;
      if (h > top) top = h;
    }
  }
  const g = (i, j) => H[clamp(i, 0, a - 1) * b + clamp(j, 0, b - 1)];
  const c = tint.length ? tint : [tint, tint, tint];
  for (let i = 0; i < a; i++) {
    for (let j = 0; j < b; j++) {
      const u = j / (b - 1), v = i / (a - 1);
      const x = mix(x0, x1, u), z = mix(z0, z1, v), h = g(i, j);
      const dx = (g(i, j + 1) - g(i, j - 1)) / (2 * (x1 - x0) / (b - 1));
      const dz = (g(i + 1, j) - g(i - 1, j)) / (2 * (z1 - z0) / (a - 1));
      const shade = 0.72 + 0.32 * clamp(h / top, 0, 1);
      if (slopeY) {
        const py = slopeY(v), dy = slopeY(1) - slopeY(0), dzTot = z1 - z0;
        const len = Math.hypot(dy, dzTot);
        const ny = -dzTot / len, nz = dy / len;
        const n = unit([-dx, ny - dz * nz, nz + dz * ny]);
        m.point([x, py + ny * h, z + nz * h], n, x / 1.1, v * len / 1.1, c.map(q => q * shade));
      } else {
        const n = unit([-dx, -1, -dz]);
        m.point([x, y - h, z], n, x / 1.1, z / 1.1, c.map(q => q * shade));
      }
    }
  }
  m.grid(first, a, b, true);
}

/** Subtle dark contact-shadow AO decal plane tucked 0.008 m above floor/ground under furniture & plinths (Pass 3 grounding). */
export function contactAO(x, y, z, rx, ry = rx, strength = 0.45) {
  const m = mesh('ao'), first = m.k;
  const n = 10;
  const c = [strength, strength, strength];
  const mid = m.point([x, y, z + 0.009], [0, 0, 1], 0.5, 0.5, c, 1);
  for (let i = 0; i <= n; i++) {
    const a = i / n * 6.2831853;
    m.point([x + Math.cos(a) * rx, y + Math.sin(a) * ry, z + 0.009], [0, 0, 1], 0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a), c, 1);
  }
  for (let i = 0; i < n; i++) m.face(mid, first + 1 + i, first + 2 + i);
}

/** Exact-UV quad helper for crisp procedural plaques, couplets, painted friezes, and carved stele faces. */
export function quad(mat, p0, p1, p2, p3, n, { tint = 1, u0 = 0, v0 = 0, u1 = 1, v1 = 1, open = 1 } = {}) {
  const m = mesh(mat), c = tint.length ? tint : [tint, tint, tint];
  const k0 = m.point(p0, n, u0, v1, c, open);
  const k1 = m.point(p1, n, u1, v1, c, open);
  const k2 = m.point(p2, n, u1, v0, c, open);
  const k3 = m.point(p3, n, u0, v0, c, open);
  m.face(k0, k1, k2);
  m.face(k0, k2, k3);
}

/** Sculpted Chiwen (鸱吻) dragon-tail ridge-end finial sitting at roof ridge ends. */
export function chiwen(x, y, z, { dir = 1, scale = 1 } = {}) {
  const s = scale;
  within([x, y, z], { angle: dir > 0 ? 0 : Math.PI }, () => {
    // Open-jaw dragon head clamping the ridge + swept curled tail crest
    block('stone', [0, 0, 0.14 * s], [0.34 * s, 0.24 * s, 0.28 * s], { r: 0.03 * s, tint: [0.46, 0.44, 0.40], keep: true });
    const pts = [
      [-0.04 * s, 0, 0.22 * s],
      [-0.14 * s, 0, 0.48 * s],
      [-0.06 * s, 0, 0.74 * s],
      [0.14 * s, 0, 0.84 * s],
      [0.24 * s, 0, 0.68 * s]
    ];
    splineTube('stone', pts, t => s * (0.14 * (1 - 0.55 * t) + 0.03 * Math.sin(t * 9)), {
      rows: 10, sides: 8, scale: 0.4, tint: [0.48, 0.45, 0.40]
    });
    if (fine) {
      // Back fin crest
      block('stone', [-0.20 * s, 0, 0.50 * s], [0.10 * s, 0.09 * s, 0.40 * s], { r: 0.02 * s, tint: [0.42, 0.40, 0.36] });
    }
  });
}

/** Miniature walking roof ridge beasts (脊兽 / 蹲兽) stepping up a concave hip roof corner ridge. */
export function ridgeBeasts(a, b, { count = 5, scale = 1, sag = 0.24 } = {}) {
  if (!fine) return;
  const s = scale, n = count;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  for (let i = 0; i < n; i++) {
    const t = mix(0.05, 0.36, i / Math.max(1, n - 1));
    const px = mix(a[0], b[0], t), py = mix(a[1], b[1], t);
    const pz = mix(a[2], b[2], t) - sag * Math.sin(t * Math.PI) - 0.04 * s;
    const h = (i === 0 ? 0.24 : 0.19 - i * 0.012) * s;
    within([px, py, pz], { angle: ang }, () => {
      block('stone', [0, 0, h * 0.40], [0.12 * s, 0.09 * s, h * 1.0], { r: 0.02 * s, tint: [0.46, 0.44, 0.40] });
      tube('stone', [-0.02 * s, 0, h * 0.68], [0.05 * s, 0, h * 1.12], 0.045 * s, { r1: 0.022 * s, sides: 6, tint: [0.50, 0.47, 0.42] });
    });
  }
}

/** Hanging cast-bronze eave wind-bell (檐铃) suspended beneath upturned pavilion roof corners. */
export function eaveBell(x, y, z, scale = 1) {
  if (!fine) return;
  const s = scale;
  tube('iron', [x, y, z], [x, y, z - 0.18 * s], 0.008 * s, { sides: 5 });
  tube('bronze', [x, y, z - 0.17 * s], [x, y, z - 0.36 * s], 0.045 * s, {
    r1: 0.075 * s, sides: 10, rows: 3, tint: BRONZE_WARM,
    bulge: t => s * (0.042 + 0.036 * t * t)
  });
  // Thin wind-catcher vane hanging below bell clapper
  cloth(x - 0.025 * s, y, z - 0.36 * s, 0.05 * s, 0.16 * s, BRONZE_WARM, { folds: 1 });
}

/** Sculpted pink-and-ivory Nelumbo lotus flower & bud rising slightly above pond lotus pads. */
export function lotusBloom(x, y, waterZ, seed = 1) {
  if (!fine) return;
  chance(seed, 97);
  const h = U(0.14, 0.30);
  const leanX = U(-0.04, 0.04), leanY = U(-0.04, 0.04);
  const bx = x + leanX, by = y + leanY, bz = waterZ + h;
  tube('bambooCulm', [x, y, waterZ - 0.25], [bx, by, bz], 0.009, { sides: 5, tint: [0.18, 0.30, 0.14] });
  const isBud = rnd() < 0.38;
  const petals = isBud ? 6 : 10;
  const m = mesh('lotusFlower');
  for (let tier = 0; tier < (isBud ? 1 : 2); tier++) {
    const n = tier === 0 ? petals : 7;
    const tilt = isBud ? 0.28 : (tier === 0 ? 0.92 : 0.48);
    const len = (isBud ? 0.085 : (tier === 0 ? 0.105 : 0.082)) * U(0.9, 1.15);
    const wid = len * 0.48;
    for (let i = 0; i < n; i++) {
      const a = (i + tier * 0.5) / n * 6.2831853 + U(-0.1, 0.1);
      const ca = Math.cos(a), sa = Math.sin(a);
      const rx = -sa, ry = ca;
      const tip = [bx + ca * Math.sin(tilt) * len, by + sa * Math.sin(tilt) * len, bz + Math.cos(tilt) * len];
      const mid = [bx + ca * Math.sin(tilt * 0.72) * len * 0.54, by + sa * Math.sin(tilt * 0.72) * len * 0.54, bz + Math.cos(tilt * 0.72) * len * 0.54];
      const nrm = unit([ca * Math.cos(tilt), sa * Math.cos(tilt), Math.sin(tilt) + 0.35]);
      const tint = isBud ? [1.0, 0.74, 0.80] : [1.0, 0.82 + tier * 0.08, 0.86 + tier * 0.06];
      const k0 = m.point([bx, by, bz], nrm, 0.5, 1, tint);
      const k1 = m.point([mid[0] - rx * wid, mid[1] - ry * wid, mid[2]], nrm, 0.05, 0.45, tint);
      const k2 = m.point(tip, nrm, 0.5, 0, tint);
      const k3 = m.point([mid[0] + rx * wid, mid[1] + ry * wid, mid[2]], nrm, 0.95, 0.45, tint);
      m.face(k0, k1, k2);
      m.face(k0, k2, k3);
    }
  }
  if (!isBud) {
    tube('lotusFlower', [bx, by, bz], [bx, by, bz + 0.032], 0.024, { r1: 0.018, sides: 8, tint: [1.05, 0.86, 0.28] });
  }
}

/** Carved wooden kneeling stool with woven straw prayer cushion (拜垫) for courtyard incense offering. */
export function kneelingPad(x, y, z = 0) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0, 0.62, 0.48, 0.45);
    block('timber', [0, 0, 0.06], [0.96, 0.64, 0.12], { grain: 0, r: 0.016, tint: WOOD.dark, keep: true });
    block('redwood', [0, 0, 0.135], [0.88, 0.56, 0.04], { grain: 0, r: 0.01, tint: TEMPLE_RED_DARK, keep: true });
    tube('straw', [0, 0, 0.155], [0, 0, 0.27], 0.28, {
      r1: 0.25, sides: fine ? 16 : 8, rows: 3, tint: [0.88, 0.74, 0.48], keep: true,
      bulge: t => 0.26 + 0.03 * Math.sin(Math.PI * t)
    });
  });
}

/** Carved drum-shaped stone column base (柱础). */
export function plinth(x, y, z, r = 0.22) {
  const s = r * 2.55;
  block('stone', [x, y, z + 0.06], [s, s, 0.12], { r: 0.018, seg: 0.3, rough: 0.004, tint: STONE, keep: true });
  tube('stone', [x, y, z + 0.11], [x, y, z + 0.31], r * 1.24, {
    sides: fine ? 14 : 8, rows: fine ? 6 : 3, tint: STONE_WARM, keep: true,
    bulge: t => r * (1.22 + 0.14 * Math.sin(Math.PI * clamp(t * 1.15, 0, 1)) - 0.18 * smooth(0.65, 1.0, t))
  });
}

/** Weathered dull-red temple column with slight upward taper resting on a carved drum plinth. */
export function column(x, y, z0, z1, r = 0.19, { tint = TEMPLE_RED, base = true } = {}) {
  if (base) plinth(x, y, z0, r);
  const start = base ? z0 + 0.29 : z0;
  tube('redwood', [x, y, start], [x, y, z1], r, {
    r1: r * 0.91, sides: fine ? 16 : 8, rows: fine ? 4 : 1, tint, keep: true, scale: 1.5
  });
  if (fine) tube('timber', [x, y, z1 - 0.14], [x, y, z1 - 0.04], r * 1.04, { sides: 12, tint: WOOD.dark });
}

/** Carved wooden spandrel bracket (雀替) tucked gracefully beneath an architrave beam beside a column. */
export function queti(x, y, z, { dir = 1, w = 0.52, h = 0.36, tint = TEMPLE_RED_DARK } = {}) {
  if (!fine) return;
  const s = dir;
  block('redwood', [x + s * w * 0.45, y, z - h * 0.18], [w * 0.9, 0.09, h * 0.36], { grain: 0, r: 0.014, tint });
  block('timber', [x + s * w * 0.24, y, z - h * 0.52], [w * 0.48, 0.08, h * 0.38], { grain: 0, r: 0.016, tint: WOOD.dark });
  block('redwood', [x + s * w * 0.11, y, z - h * 0.82], [w * 0.22, 0.075, h * 0.26], { grain: 0, r: 0.015, tint });
}

/** Multi-tiered traditional Chinese dougong bracket cluster (斗拱), projecting toward -y. */
export function dougong(x, y, z, { scale = 1, tint = TEMPLE_RED_DARK, beamTint = WOOD.dark } = {}) {
  const s = scale;
  block('redwood', [x, y, z + 0.05 * s], [0.24 * s, 0.24 * s, 0.10 * s], { r: 0.008, tint, keep: true });
  block('timber', [x, y, z + 0.14 * s], [0.58 * s, 0.12 * s, 0.10 * s], { grain: 0, r: 0.006, tint: beamTint, keep: true });
  block('redwood', [x, y - 0.12 * s, z + 0.16 * s], [0.13 * s, 0.48 * s, 0.10 * s], { grain: 1, r: 0.006, tint, keep: true });
  if (!fine) return;
  for (const dx of [-0.23 * s, 0.23 * s]) block('timber', [x + dx, y, z + 0.22 * s], [0.11 * s, 0.11 * s, 0.07 * s], { r: 0.005, tint: beamTint });
  block('timber', [x, y - 0.22 * s, z + 0.27 * s], [0.84 * s, 0.12 * s, 0.09 * s], { grain: 0, r: 0.005, tint: beamTint });
  beam([x, y + 0.18 * s, z + 0.33 * s], [x, y - 0.56 * s, z + 0.21 * s], 0.10 * s, 0.11 * s, { mat: 'redwood', tint });
  for (const dx of [-0.34 * s, 0, 0.34 * s]) block('redwood', [x + dx, y - 0.22 * s, z + 0.34 * s], [0.11 * s, 0.11 * s, 0.07 * s], { r: 0.005, tint });
}

/** Stepped Sumeru stone terrace (须弥座) with recessed waist panels and projecting lotus lip. */
export function sumeruBase(x0, x1, y0, y1, z0, z1) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, W = x1 - x0, D = y1 - y0, H = z1 - z0;
  solid(x0, x1, y0, y1, z0, z1);
  block('stone', [cx, cy, z0 + H * 0.13], [W + 0.28, D + 0.28, H * 0.26], { grain: 0, r: 0.022, seg: 0.6, rough: 0.006, tint: STONE_DARK, keep: true });
  block('stone', [cx, cy, z0 + H * 0.29], [W + 0.14, D + 0.14, H * 0.09], { grain: 0, r: 0.02, seg: 0.6, tint: STONE, keep: true });
  block('stone', [cx, cy, z0 + H * 0.56], [W - 0.06, D - 0.06, H * 0.46], { grain: 0, r: 0.015, seg: 0.6, rough: 0.005, tint: STONE_DARK, keep: true });
  block('stone', [cx, cy, z0 + H * 0.84], [W + 0.16, D + 0.16, H * 0.11], { grain: 0, r: 0.02, seg: 0.6, tint: STONE, keep: true });
  block('stone', [cx, cy, z1 - H * 0.065], [W + 0.26, D + 0.26, H * 0.13], { grain: 0, r: 0.024, seg: 0.6, rough: 0.004, tint: STONE_WARM, keep: true });
  if (fine) {
    const nX = Math.max(4, Math.round(W / 1.9));
    for (let i = 0; i <= nX; i++) {
      const x = mix(x0 + 0.1, x1 - 0.1, i / nX);
      for (const y of [y0 - 0.01, y1 + 0.01]) block('stone', [x, y, z0 + H * 0.56], [0.22, 0.10, H * 0.45], { r: 0.012, tint: STONE });
    }
    const nY = Math.max(3, Math.round(D / 1.9));
    for (let i = 1; i < nY; i++) {
      const y = mix(y0 + 0.1, y1 - 0.1, i / nY);
      for (const x of [x0 - 0.01, x1 + 0.01]) block('stone', [x, y, z0 + H * 0.56], [0.10, 0.22, H * 0.45], { r: 0.012, tint: STONE });
    }
  }
}

/** Carved stone balustrade with lotus-capped posts (望柱) from a=[x,y] to b=[x,y] at height z. */
export function balustrade(a, b, z, { span = 1.65, h = 0.92, tint = STONE } = {}) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  if (L < 0.2) return;
  const ang = Math.atan2(dy, dx), n = Math.max(1, Math.round(L / span));
  within([a[0], a[1], z], { angle: ang }, () => {
    for (let i = 0; i <= n; i++) {
      const x = L * i / n;
      block('stone', [x, 0, h * 0.52], [0.19, 0.19, h * 1.04], { r: 0.018, seg: 0.3, rough: 0.004, tint, keep: true });
      block('stone', [x, 0, h * 1.05], [0.24, 0.24, 0.055], { r: 0.015, tint: STONE_WARM, keep: true });
      // Sculpted lotus-petal collar + fluted lotus-bud finial (望柱莲花头)
      if (fine) {
        tube('stone', [x, 0, h * 1.075], [x, 0, h * 1.145], 0.105, {
          sides: 16, rows: 3, tint: STONE_DARK,
          bulge: t => 0.095 + 0.022 * Math.sin(Math.PI * t)
        });
      }
      tube('stone', [x, 0, h * 1.12], [x, 0, h * 1.34], 0.088, {
        sides: fine ? 14 : 6, rows: fine ? 8 : 3, tint: STONE_WARM, keep: true,
        bulge: t => {
          const neck = 0.055 * (1 - smooth(0, 0.18, t));
          const bud = 0.092 * Math.sin(Math.PI * Math.pow(clamp((t - 0.08) / 0.92, 0, 1), 0.70));
          const tip = 0.022 * (1 - t);
          return Math.max(0.008, neck + bud + tip);
        }
      });
    }
    for (let i = 0; i < n; i++) {
      const x0 = L * i / n + 0.09, x1 = L * (i + 1) / n - 0.09, w = x1 - x0, xm = (x0 + x1) / 2;
      if (w < 0.1) continue;
      block('stone', [xm, 0, 0.08], [w + 0.02, 0.16, 0.16], { grain: 0, r: 0.015, tint: STONE_DARK, keep: true });
      block('stone', [xm, 0, h * 0.51], [w, 0.09, h * 0.62], { grain: 0, r: 0.01, rough: 0.003, tint: STONE_DARK, keep: true });
      if (fine) {
        for (const sy of [-0.048, 0.048]) {
          block('stone', [xm, sy, h * 0.72], [w * 0.82, 0.028, 0.055], { grain: 0, r: 0.008, tint });
          block('stone', [xm, sy, h * 0.28], [w * 0.82, 0.028, 0.055], { grain: 0, r: 0.008, tint });
          block('stone', [xm, sy, h * 0.50], [w * 0.26, 0.032, h * 0.26], { r: 0.015, tint: STONE_WARM });
        }
      }
      block('stone', [xm, 0, h * 0.88], [w + 0.02, 0.17, 0.11], { grain: 0, r: 0.02, rough: 0.004, tint: STONE_WARM, keep: true });
    }
  });
}

/**
 * Curved multi-plane alpha-cutout botanical foliage spray card (never flat paper triangles!).
 * Maps [0..1, 0..1] UV to a 512x512 procedural branchlet texture (cypress needles or bamboo leaves).
 */
function foliageSpray(mat, origin, outDir, w, l, tint, { arch = 0.18, crossCards = 2 } = {}) {
  const m = mesh(mat);
  const fwd = unit(outDir);
  const side0 = unit(cross(fwd, Math.abs(fwd[2]) < 0.92 ? [0, 0, 1] : [1, 0, 0]));
  const up0 = cross(side0, fwd);
  const c = tint.length ? tint : [tint, tint, tint];

  for (let p = 0; p < crossCards; p++) {
    const roll = p === 0 ? U(-0.35, 0.35) : (p === 1 ? 1.15 + U(-0.25, 0.25) : -1.05 + U(-0.25, 0.25));
    const cs = Math.cos(roll), sn = Math.sin(roll);
    const sV = add(side0.map(v => v * cs), up0.map(v => v * sn));
    const uV = add(up0.map(v => v * cs), side0.map(v => -v * sn));
    // Soft upward-biased spherical canopy normal for natural foliage lighting & subsurface scattering
    const nrm = unit(add(uV, [0, 0, 0.65]));
    const first = m.k;
    const ny = fine ? 2 : 1, nx = fine ? 2 : 1;
    for (let i = 0; i <= ny; i++) {
      const v = i / ny; // 0 at stem base -> 1 at spray tip
      const droop = -arch * v * v * l + 0.06 * Math.sin(v * Math.PI) * l;
      const shade = 0.72 + 0.38 * v;
      for (let j = 0; j <= nx; j++) {
        const u = j / nx;
        const xu = (u - 0.5) * w * (0.75 + 0.45 * Math.sin(v * Math.PI * 0.85));
        const cup = -Math.abs(u - 0.5) * 0.14 * w;
        const pos = add(add(add(origin, fwd, v * l), sV, xu), uV, droop + cup);
        m.point(pos, nrm, u, 1 - v, c.map(q => q * shade));
      }
    }
    m.grid(first, ny + 1, nx + 1, false);
  }
}

/** Raised carved octagonal stone tree planter (树池) with dark mossy soil mound, contact AO, fallen needles, and grass/fern tufts. */
export function treePlanter(r = 1.48, h = 0.34) {
  contactAO(0, 0, 0, r * 1.24, r * 1.24, 0.48);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = (i + 0.5) / n * 6.2831853;
    const segLen = 2 * r * Math.tan(Math.PI / n) + 0.06;
    // Curb wall + bevelled coping cap
    block('stone', [Math.cos(a) * r, Math.sin(a) * r, h * 0.42], [0.22, segLen, h * 0.84], {
      R: turn(0, 0, a), grain: 1, r: 0.02, rough: 0.006, tint: STONE_DARK, keep: true
    });
    block('stone', [Math.cos(a) * r, Math.sin(a) * r, h * 0.92], [0.30, segLen + 0.04, h * 0.22], {
      R: turn(0, 0, a), grain: 1, r: 0.024, rough: 0.005, tint: STONE_WARM, keep: true
    });
  }
  // Mounded dark loamy mossy earth inside the stone pit (darkened toward trunk core for grounded root-flare AO)
  skin('mud', (a, b) => {
    const rad = a * (r - 0.06), ang = b * 6.2831853;
    const dome = h * 0.56 + 0.24 * (1 - a * a) + 0.03 * wob(Math.cos(ang) * rad, Math.sin(ang) * rad, 0, 0.4);
    return [Math.cos(ang) * rad, Math.sin(ang) * rad, dome];
  }, fine ? 6 : 2, fine ? 16 : 8, { uv: (a, b, p) => [p[0] / 1.1, p[1] / 1.1], tint: [0.36, 0.39, 0.30] });
  contactAO(0, 0, h * 0.72, 0.78, 0.78, 0.55);
  // Natural tufts of courtyard grass, moss pads & scattered fallen dry cypress twigs/needles inside & outside the rim
  if (fine) {
    for (let i = 0; i < 24; i++) {
      const a = U(0, 6.283), rr = U(0.46, r - 0.18);
      tuft(Math.cos(a) * rr, Math.sin(a) * rr, h * 0.62 + 0.15 * (1 - (rr / r) ** 2), U(0.11, 0.26), 8);
    }
    // Fallen dry leaf/needle litter patches resting around the outer stone planter curb
    for (let i = 0; i < 14; i++) {
      const a = U(0, 6.283), rr = r + U(0.18, 0.72);
      const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
      block('leaf', [px, py, 0.008], [U(0.08, 0.16), U(0.06, 0.12), 0.006], {
        R: turn(0, 0, U(0, 6.28)), r: 0.002, tint: [U(0.28, 0.44), U(0.26, 0.36), U(0.14, 0.22)], even: true
      });
    }
  }
}

/**
 * Photorealistic Ancient Chinese Cypress (古柏):
 * - Raised carved octagonal granite planter filled with mossy soil & root-flare grounding
 * - Continuous parallel-transport spline-swept fluted bark trunk with seamless flaring buttress roots
 * - Organic smoothly embedded primary, secondary, and fine tertiary limbs
 * - Layered curved alpha-cutout cypress needle branchlet sprays with radial canopy-depth AO
 * - Fluttering crimson temple prayer ribbons (祈福红绸) tied to lower boughs
 */
export function cypress(high = 8.2, seed = 1, { ribbons = true } = {}) {
  chance(seed, 41, high);
  treePlanter(1.48, 0.34);

  const barkTint = [0.84, 0.81, 0.76];
  const baseZ = 0.22;

  // 1. Continuous sinuous trunk spline (6 control points from below soil to upper crown)
  const leanX = U(-0.55, 0.55), leanY = U(-0.45, 0.45);
  const trunkPts = [
    [0, 0, baseZ - 0.15],
    [leanX * 0.18, leanY * 0.18, baseZ + high * 0.16],
    [leanX * 0.55 + U(-0.22, 0.22), leanY * 0.55 + U(-0.22, 0.22), baseZ + high * 0.36],
    [leanX * 0.85 + U(-0.28, 0.28), leanY * 0.85 + U(-0.28, 0.28), baseZ + high * 0.56],
    [leanX * 0.65 + U(-0.35, 0.35), leanY * 0.75 + U(-0.35, 0.35), baseZ + high * 0.76],
    [leanX * 0.45 + U(-0.35, 0.35), leanY * 0.55 + U(-0.35, 0.35), baseZ + high * 0.92]
  ];

  const trunkRad = (t, a) => {
    const base = mix(0.35, 0.055, Math.pow(t, 0.82));
    const flare = 0.25 * Math.exp(-t * 10.5) * (0.48 + 0.52 * Math.cos(5 * a + 0.4));
    const flute = 0.10 * base * Math.sin(6 * a + t * 5.5) + 0.048 * base * Math.cos(11 * a - t * 3.0);
    return base + flare + flute;
  };
  splineTube('bark', trunkPts, trunkRad, { rows: 24, sides: 16, scale: 0.95, tint: barkTint, twist: 0.55 });

  // 2. Exposed gnarled surface root knees crawling organically from the trunk flare into the mossy soil
  const rootCount = 5;
  for (let i = 0; i < rootCount; i++) {
    const a = i / rootCount * 6.283 + 0.32 + U(-0.18, 0.18);
    const len = U(0.86, 1.24);
    const ca = Math.cos(a), sa = Math.sin(a);
    const rPts = [
      [ca * 0.06, sa * 0.06, baseZ + 0.36],
      [ca * 0.34, sa * 0.34, baseZ + 0.22],
      [ca * (len * 0.68), sa * (len * 0.68), baseZ + 0.11],
      [ca * len, sa * len, baseZ - 0.08]
    ];
    splineTube('bark', rPts, (t, th) => mix(0.138, 0.032, t) * (1 + 0.12 * Math.sin(4 * th)), {
      rows: 9, sides: 8, scale: 0.7, tint: barkTint.map(v => v * 0.80)
    });
  }

  // 3. Sweeping gnarled ancient cypress boughs (embedded inside trunk core, graceful taper, zero blunt stubs!)
  const twigTips = [];
  const ribbonSpots = [];
  const crownPt = evalSpline(trunkPts, 0.96);
  twigTips.push({ p: crownPt, dir: [0, 0, 1], size: 1.05, outer: 1.0 });

  const boughCount = 12;
  for (let i = 0; i < boughCount; i++) {
    const frac = mix(0.35, 0.91, i / (boughCount - 1)) + U(-0.025, 0.025);
    const start = evalSpline(trunkPts, clamp(frac, 0.33, 0.93));
    const a = i * 2.39996 + U(-0.26, 0.26);
    const reach = high * mix(0.42, 0.20, (frac - 0.33) / 0.60) * U(0.86, 1.15);
    const rise = reach * mix(0.24, 0.58, (frac - 0.33) / 0.60);
    const dx = Math.cos(a), dy = Math.sin(a);
    const sx = -dy, sy = dx;
    const bend = U(-0.34, 0.34) * reach;

    const bPts = [
      [start[0], start[1], start[2] - 0.04],
      [start[0] + dx * reach * 0.34 + sx * bend * 0.30, start[1] + dy * reach * 0.34 + sy * bend * 0.30, start[2] + rise * 0.16],
      [start[0] + dx * reach * 0.70 + sx * bend * 0.72, start[1] + dy * reach * 0.70 + sy * bend * 0.72, start[2] + rise * 0.64],
      [start[0] + dx * reach + sx * bend * 0.38, start[1] + dy * reach + sy * bend * 0.38, start[2] + rise + U(0.10, 0.38)]
    ];
    const r0 = mix(0.108, 0.052, (frac - 0.33) / 0.60);
    splineTube('bark', bPts, (t, th) => {
      const collar = 1 + 0.24 * Math.exp(-t * 10.0);
      return mix(r0, 0.015, Math.pow(t, 0.80)) * collar * (1 + 0.06 * Math.sin(5 * th + t * 4));
    }, { rows: 12, sides: 10, scale: 0.72, tint: barkTint });

    if (i < 4) ribbonSpots.push(evalSpline(bPts, 0.52), evalSpline(bPts, 0.74));

    const tipDir = unit([bPts[3][0] - bPts[2][0], bPts[3][1] - bPts[2][1], bPts[3][2] - bPts[2][2] + 0.28]);
    twigTips.push({ p: bPts[3], dir: tipDir, size: 0.96, outer: 0.92 });

    // Forked secondary branches growing out along each major bough
    const subCount = fine ? 4 : 2;
    for (let s = 0; s < subCount; s++) {
      const sf = mix(0.28, 0.84, s / Math.max(1, subCount - 1));
      const sp = evalSpline(bPts, sf);
      const sideSign = (s % 2 === 0 ? 1 : -1) * (i % 2 === 0 ? 1 : -1);
      const sa = a + sideSign * U(0.48, 0.92);
      const sLen = reach * U(0.32, 0.50);
      const sdx = Math.cos(sa), sdy = Math.sin(sa);
      const subPts = [
        sp,
        [sp[0] + sdx * sLen * 0.52, sp[1] + sdy * sLen * 0.52, sp[2] + sLen * U(0.12, 0.32)],
        [sp[0] + sdx * sLen, sp[1] + sdy * sLen, sp[2] + sLen * U(0.28, 0.58)]
      ];
      splineTube('bark', subPts, t => mix(r0 * 0.46, 0.011, t), { rows: 6, sides: 7, scale: 0.55, tint: barkTint });
      const sDir = unit([sdx, sdy, 0.42]);
      twigTips.push({ p: subPts[2], dir: sDir, size: 0.84, outer: 0.65 + 0.35 * sf });
      twigTips.push({ p: subPts[1], dir: unit([sdx, sdy, 0.68]), size: 0.72, outer: 0.28 + 0.35 * sf });
    }
  }

  // 4. Layered photorealistic alpha-cutout cypress foliage cloud-pads (云片) with strong radial & vertical canopy AO!
  const crownCenter = evalSpline(trunkPts, 0.66);
  const spraysPerTip = fine ? 24 : 6;
  for (const tip of twigTips) {
    for (let k = 0; k < spraysPerTip; k++) {
      const ang = U(0, 6.283), rad = Math.sqrt(U(0.01, 1)) * 0.66 * tip.size;
      const off = [Math.cos(ang) * rad, Math.sin(ang) * rad, U(-0.12, 0.30) * tip.size * (1.15 - rad / tip.size)];
      const orig = add(tip.p, off);
      const out = unit([tip.dir[0] * 0.42 + Math.cos(ang) * 0.82, tip.dir[1] * 0.42 + Math.sin(ang) * 0.82, U(0.08, 0.62)]);
      // Deep cool shadowed pine core inside the crown -> warm sunlit olive-emerald outer upper tips
      const sunH = clamp((orig[2] - high * 0.30) / (high * 0.66), 0, 1);
      const distOut = clamp(Math.hypot(orig[0] - crownCenter[0], orig[1] - crownCenter[1]) / (high * 0.42), 0, 1);
      const canopyAO = clamp(0.38 + 0.44 * sunH + 0.32 * distOut * tip.outer, 0.34, 1.16);
      const jitter = U(0.82, 1.14);
      const warm = smooth(0.55, 1.0, sunH * 0.65 + distOut * 0.35);
      const rCol = canopyAO * jitter * mix(0.70, 0.96, warm);
      const gCol = canopyAO * jitter * mix(0.84, 1.04, warm);
      const bCol = canopyAO * jitter * mix(0.74, 0.72, warm);
      const w = U(0.24, 0.40) * tip.size * (fine ? 1 : 1.5);
      const l = U(0.40, 0.70) * tip.size * (fine ? 1 : 1.3);
      foliageSpray('cypress', orig, out, w, l, [rCol, gCol, bCol], {
        arch: U(0.10, 0.24), crossCards: fine ? 2 : 1
      });
    }
  }

  // 5. Fluttering crimson temple prayer ribbons (祈福红绸) tied gently to lower cypress boughs
  if (fine && ribbons && ribbonSpots.length) {
    for (let i = 0; i < Math.min(5, ribbonSpots.length); i++) {
      const p = ribbonSpots[i];
      const len = U(0.42, 0.68), w = U(0.045, 0.068);
      const tone = [U(0.68, 0.84), U(0.11, 0.17), U(0.09, 0.13)];
      within([p[0], p[1], p[2] - 0.02], { angle: U(0, 6.283) }, () => {
        cloth(-w / 2, 0, 0, w, len, tone, { folds: 2 });
        // Second twin tail slightly angled
        within([0.015, 0.01, -0.02], { angle: U(0.4, 1.1) }, () => {
          cloth(-w * 0.4, 0, 0, w * 0.8, len * 0.78, tone.map(v => v * 0.9), { folds: 1 });
        });
      });
    }
  }
}

/** Graceful Chinese Bamboo Clump (竹丛) with jointed culms & alpha-cutout bamboo leaf clusters. */
export function bambooClump(high = 5.6, seed = 1) {
  chance(seed, 71, high);
  const culms = fine ? 10 : 5;
  for (let i = 0; i < culms; i++) {
    const a = U(0, 6.283), rr = U(0.06, 0.58);
    const x0 = Math.cos(a) * rr, y0 = Math.sin(a) * rr;
    const h = high * U(0.72, 1.12);
    const leanA = a + U(-0.5, 0.5), lean = h * U(0.10, 0.24);
    const pts = [
      [x0, y0, -0.05],
      [x0 + Math.cos(leanA) * lean * 0.22, y0 + Math.sin(leanA) * lean * 0.22, h * 0.35],
      [x0 + Math.cos(leanA) * lean * 0.62, y0 + Math.sin(leanA) * lean * 0.62, h * 0.70],
      [x0 + Math.cos(leanA) * lean * 1.12, y0 + Math.sin(leanA) * lean * 1.12, h]
    ];
    const r0 = U(0.032, 0.048);
    const culmTint = [0.26 * U(0.85, 1.15), 0.42 * U(0.85, 1.15), 0.16 * U(0.85, 1.15)];
    splineTube('bambooCulm', pts, t => {
      const node = Math.exp(-Math.pow((t * 11 - Math.round(t * 11)) / 0.09, 2)) * 0.008;
      return mix(r0, r0 * 0.38, t) + node;
    }, { rows: 14, sides: 7, scale: 0.4, tint: culmTint });

    // Graceful drooping bamboo leaf sprays along upper half of each culm
    const nSprays = fine ? 5 : 2;
    for (let k = 0; k < nSprays; k++) {
      const f = mix(0.46, 0.98, k / Math.max(1, nSprays - 1));
      const p = evalSpline(pts, f);
      const la = leanA + U(-1.6, 1.6);
      const bright = U(0.80, 1.15);
      foliageSpray('bamboo', p, [Math.cos(la), Math.sin(la), U(0.08, 0.45)], U(0.58, 0.88), U(0.76, 1.12), [bright, bright, bright], {
        arch: U(0.22, 0.38), crossCards: fine ? 2 : 1
      });
    }
  }
  if (fine) {
    for (let i = 0; i < 10; i++) {
      const a = U(0, 6.283), rr = U(0.1, 0.72);
      tuft(Math.cos(a) * rr, Math.sin(a) * rr, 0, U(0.12, 0.28), 6);
    }
  }
}

/** Organic cupped Lotus Leaf Pad (荷叶) with natural V-notch, ruffled rim, and submerged stem. */
export function lotusPad(x, y, waterZ, r = 0.28, seed = 1) {
  chance(seed, 83);
  const rot = U(0, 6.283);
  const k = U(0.78, 1.12);
  const cInner = [0.14 * k, 0.27 * k, 0.12 * k];
  const cEdge = [0.22 * k, 0.32 * k, 0.14 * k];
  const m = mesh('lotus');
  const nr = fine ? 4 : 2, na = fine ? 16 : 8;
  const first = m.k;
  for (let i = 0; i <= nr; i++) {
    const f = i / nr;
    for (let j = 0; j <= na; j++) {
      // Leave a natural small V-notch gap (0.32 rad) on one side like a real Nelumbo lotus pad!
      const ang = rot + mix(0.16, 6.2831853 - 0.16, j / na);
      const ruffle = Math.sin(ang * 7 + seed) * 0.014 * f * f + Math.cos(ang * 13 - seed) * 0.008 * f;
      const rr = r * f * (1 + 0.06 * Math.sin(ang * 5 + seed));
      const cup = 0.012 + 0.024 * f * f + ruffle;
      const px = x + Math.cos(ang) * rr, py = y + Math.sin(ang) * rr, pz = waterZ + cup;
      const col = mix3(cInner, cEdge, f);
      m.point([px, py, pz], unit([-Math.cos(ang) * 0.15 * f, -Math.sin(ang) * 0.15 * f, 1]), 0.5 + 0.5 * f * Math.cos(ang), 0.5 + 0.5 * f * Math.sin(ang), col);
    }
  }
  m.grid(first, nr + 1, na + 1, false);
  // Submerged dark green stem descending into water
  if (fine) tube('bambooCulm', [x, y, waterZ - 0.38], [x, y, waterZ + 0.012], 0.010, { sides: 5, tint: [0.14, 0.24, 0.12] });
}

/** Massive Cast-Bronze/Iron Temple Fire-Water Cauldron (太平缸) on a carved granite tripod base. */
export function cauldron(x, y, z = 0) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0, 0.92, 0.92, 0.55);
    // Carved square granite base pad + chamfered tier
    block('stone', [0, 0, 0.09], [1.28, 1.28, 0.18], { r: 0.024, rough: 0.006, tint: STONE_DARK, keep: true });
    block('stone', [0, 0, 0.22], [1.06, 1.06, 0.10], { r: 0.02, tint: STONE_WARM, keep: true });
    // Heavy cast-bronze flared vat with rolled lip & embossed horizontal belly bands
    tube('bronze', [0, 0, 0.26], [0, 0, 1.12], 0.44, {
      sides: fine ? 24 : 10, rows: fine ? 12 : 5, tint: BRONZE_DARK, keep: true, cap: false,
      bulge: t => {
        const body = 0.42 + 0.24 * Math.sin(Math.PI * Math.pow(t, 0.68) * 0.88);
        const rim = t > 0.92 ? 0.055 * smooth(0.92, 1.0, t) : 0;
        const rib = (Math.abs(t - 0.42) < 0.03 || Math.abs(t - 0.72) < 0.03) ? 0.022 : 0;
        return body + rim + rib;
      }
    });
    // Thick rolled rim top & dark water surface inside
    tube('bronze', [0, 0, 1.06], [0, 0, 1.13], 0.62, { sides: fine ? 24 : 10, tint: BRONZE_WARM, keep: true, cap: false });
    skin('dye', (a, b) => [0.56 * a * Math.cos(b * 6.2832), 0.56 * a * Math.sin(b * 6.2832), 1.01], 1, 16, { flip: true, tint: [0.04, 0.07, 0.06] });
    // Twin cast-bronze beast-mask ring bosses on left/right sides
    if (fine) {
      for (const sx of [-1, 1]) {
        tube('bronze', [sx * 0.62, 0, 0.76], [sx * 0.68, 0, 0.76], 0.075, { sides: 10, tint: BRONZE_WARM });
        for (let i = 0; i < 10; i++) {
          const a0 = i / 10 * 6.283, a1 = (i + 1) / 10 * 6.283;
          tube('bronze', [sx * 0.69, Math.sin(a0) * 0.085, 0.65 + Math.cos(a0) * 0.085], [sx * 0.69, Math.sin(a1) * 0.085, 0.65 + Math.cos(a1) * 0.085], 0.014, { sides: 5, cap: false, tint: BRONZE_WARM });
        }
      }
    }
  });
}

/**
 * Authentic Carved Chinese Temple Merit Stele (功德碑):
 * Stepped lotus plinth, moulded stone border frame with recessed weathered face,
 * and a true 3D sculpted arched Dragon-Cloud Crown (螭首) — zero primitive cylinders!
 */
export function stele(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0, 0.92, 0.62, 0.45);
    // Two-tier carved granite lotus plinth
    block('stone', [0, 0, 0.14], [1.32, 0.78, 0.28], { r: 0.025, rough: 0.006, tint: STONE_DARK, keep: true });
    block('stone', [0, 0, 0.35], [1.06, 0.56, 0.16], { r: 0.022, rough: 0.005, tint: STONE, keep: true });
    // Main recessed tablet body + raised carved border frame
    block('stone', [0, 0, 1.32], [0.84, 0.22, 1.82], { r: 0.018, rough: 0.004, tint: STONE_WARM, keep: true });
    if (fine) {
      for (const sx of [-0.39, 0.39]) block('stone', [sx, -0.105, 1.32], [0.065, 0.036, 1.76], { r: 0.008, tint: STONE });
      for (const sz of [0.44, 2.18]) block('stone', [0, -0.105, sz], [0.82, 0.036, 0.065], { grain: 0, r: 0.008, tint: STONE });
      // Weathered engraved calligraphy stone face (replaces crude vertical stone bars)
      quad('steleFace',
        [-0.355, -0.114, 0.475], [0.355, -0.114, 0.475],
        [0.355, -0.114, 2.145], [-0.355, -0.114, 2.145],
        [0, -1, 0], { tint: STONE_WARM });
    }
    // Moulded stone necking ledge below crown
    block('stone', [0, 0, 2.26], [0.94, 0.30, 0.10], { grain: 0, r: 0.018, tint: STONE, keep: true });
    // Sculpted arched Dragon-Cloud Stele Crown (螭首): stepped arched stone profile + 3D relief carving on front!
    const segs = fine ? 12 : 5;
    for (let i = 0; i < segs; i++) {
      const f = i / segs, f1 = (i + 1) / segs;
      const w0 = 0.88 * Math.sqrt(Math.max(0.05, 1 - f * f));
      const zMid = 2.31 + (f + f1) * 0.28;
      block('stone', [0, 0, zMid], [w0, 0.26, 0.075], { grain: 0, r: 0.018, rough: 0.005, tint: STONE_WARM, keep: true });
    }
    if (fine) {
      // Low-relief intertwined twin dragons & pearl on front of the arched crown
      relief('stone', -0.38, 0.38, 2.32, 2.82, -0.125, (rx, rz, u, v) => {
        const arch = Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.5) * 2, 2)));
        if (v > arch * 0.96) return 0;
        const border = smooth(0, 0.12, arch - v) * (1 - smooth(0.12, 0.24, arch - v)) * 0.044;
        const pearl = Math.exp(-((u - 0.5) ** 2 + (v - 0.44) ** 2) / 0.018) * 0.054;
        const dragonArc = Math.exp(-Math.pow((v - (0.38 + 0.24 * Math.sin(u * Math.PI))) / 0.16, 2)) * (0.5 + 0.5 * Math.sin(rx * 28 + rz * 16)) * 0.036 * smooth(0.08, 0.22, arch - v);
        return border + pearl + dragonArc;
      }, { cell: 0.022, tint: STONE_WARM });
    }
  });
}

/** Traditional hexagonal carved stone temple lantern (石灯笼). */
export function stoneLantern(x, y, z = 0, { lit = true } = {}) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0, 0.48, 0.48, 0.42);
    tube('stone', [0, 0, 0], [0, 0, 0.22], 0.36, { r1: 0.28, sides: 6, tint: STONE_DARK, keep: true });
    tube('stone', [0, 0, 0.20], [0, 0, 1.12], 0.13, { r1: 0.11, sides: 6, rows: 3, tint: STONE, keep: true, bulge: t => 0.11 + 0.03 * Math.sin(t * Math.PI) });
    tube('stone', [0, 0, 1.10], [0, 0, 1.24], 0.14, { r1: 0.30, sides: 6, tint: STONE_WARM, keep: true });
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 6.283;
      beam([Math.cos(a) * 0.20, Math.sin(a) * 0.20, 1.22], [Math.cos(a) * 0.20, Math.sin(a) * 0.20, 1.62], 0.045, 0.045, { mat: 'stone', up: UP, tint: STONE, keep: true });
    }
    tube(lit ? 'glow' : 'paper', [0, 0, 1.26], [0, 0, 1.58], 0.12, { sides: 8, tint: [1, 0.78, 0.48], keep: true });
    tube('stone', [0, 0, 1.60], [0, 0, 1.94], 0.44, {
      sides: 6, rows: 4, tint: STONE_DARK, keep: true,
      bulge: t => 0.44 * (1 - t) * (1 - 0.25 * Math.sin(Math.PI * t)) + 0.05
    });
    tube('stone', [0, 0, 1.92], [0, 0, 2.08], 0.07, { r1: 0.015, sides: 6, tint: STONE_WARM, keep: true });
  });
}
