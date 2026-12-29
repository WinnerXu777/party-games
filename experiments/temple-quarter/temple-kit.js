// Temple & civic architectural primitives built on top of ../canal-street/kit.js.
// Adds carved stone plinths, tapered temple columns, multi-tier dougong eave brackets,
// Sumeru terrace mouldings, lotus-post stone balustrades, true 3D carved relief panels,
// ancient gnarled Chinese cypresses, merit steles, and stone lanterns.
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
// Weathered dull temple red (distinct from the manor's bright vermilion lacquer + gold)
export const TEMPLE_RED = [0.76, 0.30, 0.23];
export const TEMPLE_RED_DARK = [0.58, 0.24, 0.19];
export const TEMPLE_WALL = [0.78, 0.44, 0.34];
export const TEMPLE_OCHRE = [0.88, 0.72, 0.50];
export const BRONZE_DARK = [0.34, 0.38, 0.33];
export const BRONZE_WARM = [0.48, 0.42, 0.31];

/** True 3D carved low-relief slab facing -y (or tilted along slope when slopeAt is given). */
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
        // Sloped spirit ramp: y runs from y0 to y1 as z rises from z0 to z1
        const py = slopeY(v), dy = slopeY(1) - slopeY(0), dzTot = z1 - z0;
        const len = Math.hypot(dy, dzTot);
        const ny = -dzTot / len, nz = dy / len; // upward-front normal
        const px = x, qy = py + ny * h, qz = z + nz * h;
        const n = unit([-dx, ny - dz * nz, nz + dz * ny]);
        m.point([px, qy, qz], n, x / 1.1, v * len / 1.1, c.map(q => q * shade));
      } else {
        const n = unit([-dx, -1, -dz]);
        m.point([x, y - h, z], n, x / 1.1, z / 1.1, c.map(q => q * shade));
      }
    }
  }
  m.grid(first, a, b, true);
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
    r1: r * 0.91, sides: fine ? 14 : 8, rows: fine ? 4 : 1, tint, keep: true, scale: 1.5
  });
  // Top neck collar ring
  if (fine) tube('timber', [x, y, z1 - 0.14], [x, y, z1 - 0.04], r * 1.04, { sides: 12, tint: WOOD.dark });
}

/** Multi-tiered traditional Chinese dougong bracket cluster (斗拱), projecting toward -y. */
export function dougong(x, y, z, { scale = 1, tint = TEMPLE_RED_DARK, beamTint = WOOD.dark } = {}) {
  const s = scale;
  // Cap block (坐斗)
  block('redwood', [x, y, z + 0.05 * s], [0.24 * s, 0.24 * s, 0.10 * s], { r: 0.008, tint, keep: true });
  // Lower cross-arm (泥道拱) & projecting arm (华拱)
  block('timber', [x, y, z + 0.14 * s], [0.58 * s, 0.12 * s, 0.10 * s], { grain: 0, r: 0.006, tint: beamTint, keep: true });
  block('redwood', [x, y - 0.12 * s, z + 0.16 * s], [0.13 * s, 0.48 * s, 0.10 * s], { grain: 1, r: 0.006, tint, keep: true });
  if (!fine) return;
  // Upper stepped arms + small bearing blocks (升)
  for (const dx of [-0.23 * s, 0.23 * s]) {
    block('timber', [x + dx, y, z + 0.22 * s], [0.11 * s, 0.11 * s, 0.07 * s], { r: 0.005, tint: beamTint });
  }
  block('timber', [x, y - 0.22 * s, z + 0.27 * s], [0.84 * s, 0.12 * s, 0.09 * s], { grain: 0, r: 0.005, tint: beamTint });
  // Ang cantilever tip projecting under the eave
  beam([x, y + 0.18 * s, z + 0.33 * s], [x, y - 0.56 * s, z + 0.21 * s], 0.10 * s, 0.11 * s, { mat: 'redwood', tint });
  for (const dx of [-0.34 * s, 0, 0.34 * s]) {
    block('redwood', [x + dx, y - 0.22 * s, z + 0.34 * s], [0.11 * s, 0.11 * s, 0.07 * s], { r: 0.005, tint });
  }
}

/** Stepped Sumeru stone terrace (须弥座) with recessed waist panels and projecting lotus lip. */
export function sumeruBase(x0, x1, y0, y1, z0, z1) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, W = x1 - x0, D = y1 - y0, H = z1 - z0;
  solid(x0, x1, y0, y1, z0, z1);
  // Lower projecting plinth
  block('stone', [cx, cy, z0 + H * 0.13], [W + 0.28, D + 0.28, H * 0.26], { grain: 0, r: 0.022, seg: 0.6, rough: 0.006, tint: STONE_DARK, keep: true });
  // Lower bevelled moulding
  block('stone', [cx, cy, z0 + H * 0.29], [W + 0.14, D + 0.14, H * 0.09], { grain: 0, r: 0.02, seg: 0.6, tint: STONE, keep: true });
  // Recessed waist core
  block('stone', [cx, cy, z0 + H * 0.56], [W - 0.06, D - 0.06, H * 0.46], { grain: 0, r: 0.015, seg: 0.6, rough: 0.005, tint: STONE_DARK, keep: true });
  // Upper projecting lotus lip & terrace paving cap
  block('stone', [cx, cy, z0 + H * 0.84], [W + 0.16, D + 0.16, H * 0.11], { grain: 0, r: 0.02, seg: 0.6, tint: STONE, keep: true });
  block('stone', [cx, cy, z1 - H * 0.065], [W + 0.26, D + 0.26, H * 0.13], { grain: 0, r: 0.024, seg: 0.6, rough: 0.004, tint: STONE_WARM, keep: true });
  // Recessed panel pilasters along front & sides
  if (fine) {
    const nX = Math.max(4, Math.round(W / 1.9));
    for (let i = 0; i <= nX; i++) {
      const x = mix(x0 + 0.1, x1 - 0.1, i / nX);
      for (const y of [y0 - 0.01, y1 + 0.01]) {
        block('stone', [x, y, z0 + H * 0.56], [0.22, 0.10, H * 0.45], { r: 0.012, tint: STONE });
      }
    }
    const nY = Math.max(3, Math.round(D / 1.9));
    for (let i = 1; i < nY; i++) {
      const y = mix(y0 + 0.1, y1 - 0.1, i / nY);
      for (const x of [x0 - 0.01, x1 + 0.01]) {
        block('stone', [x, y, z0 + H * 0.56], [0.10, 0.22, H * 0.45], { r: 0.012, tint: STONE });
      }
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
      // Square pillar + carved lotus bud cap
      block('stone', [x, 0, h * 0.52], [0.19, 0.19, h * 1.04], { r: 0.018, seg: 0.3, rough: 0.004, tint, keep: true });
      block('stone', [x, 0, h * 1.06], [0.23, 0.23, 0.06], { r: 0.015, tint: STONE_WARM, keep: true });
      tube('stone', [x, 0, h * 1.09], [x, 0, h * 1.29], 0.085, {
        sides: fine ? 10 : 6, rows: fine ? 6 : 3, tint: STONE_WARM, keep: true,
        bulge: t => 0.085 * (0.45 + 0.65 * Math.sin(Math.PI * Math.pow(t, 0.72))) * (1 - 0.7 * t * t * t)
      });
    }
    for (let i = 0; i < n; i++) {
      const x0 = L * i / n + 0.09, x1 = L * (i + 1) / n - 0.09, w = x1 - x0, xm = (x0 + x1) / 2;
      if (w < 0.1) continue;
      // Bottom curb + recessed panel + carved frame + top rail
      block('stone', [xm, 0, 0.08], [w + 0.02, 0.16, 0.16], { grain: 0, r: 0.015, tint: STONE_DARK, keep: true });
      block('stone', [xm, 0, h * 0.51], [w, 0.09, h * 0.62], { grain: 0, r: 0.01, rough: 0.003, tint: STONE_DARK, keep: true });
      if (fine) {
        // Raised relief frame border on both faces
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

/** Ancient gnarled Chinese cypress (古柏): twisted fluted trunk, crooked boughs, dense layered evergreen foliage. */
export function cypress(high = 8.2, seed = 1) {
  chance(seed, 41, high);
  const barkTint = [0.64, 0.60, 0.55];
  const branchEnds = [];

  const grow = (p, dir, r0, segs, len, taper, twist, depth) => {
    let q = p, d = unit(dir);
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const e = add(q, d, len / segs);
      tube('timber', q, e, r0 * (1 - t0 * taper), {
        r1: r0 * (1 - t1 * taper), sides: fine ? (depth ? 7 : 10) : 6,
        cap: i === segs - 1, tint: barkTint.map(v => v * U(0.88, 1.08)), keep: depth < 2
      });
      if (depth === 1 && i >= 1) branchEnds.push({ p: e, r: 0.8 + 0.55 * (1 - t1) });
      if (depth === 2 && i >= 1) branchEnds.push({ p: e, r: 0.65 + 0.35 * (1 - t1) });
      q = e;
      d = unit([
        d[0] + U(-twist, twist),
        d[1] + U(-twist, twist),
        d[2] + (depth === 0 ? U(0.02, 0.14) : U(-0.14, 0.18))
      ]);
    }
    return [q, d];
  };

  // Exposed gnarled root buttresses at base
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.283 + U(-0.25, 0.25);
    tube('timber', [Math.cos(a) * 0.62, Math.sin(a) * 0.62, -0.05], [Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0.72], 0.14, {
      r1: 0.085, sides: 7, tint: barkTint, keep: true
    });
  }

  // Main gnarled crooked trunk (fluted, sinuous ancient profile)
  const lean = [U(-0.26, 0.26), U(-0.24, 0.24), 1];
  const [mid, dMid] = grow([0, 0, -0.08], lean, 0.37, 6, high * 0.38, 0.28, 0.32, 0);
  const [crown, dCrown] = grow(mid, [-dMid[0] * 0.6 + U(-0.3, 0.3), -dMid[1] * 0.5 + U(-0.3, 0.3), 0.90], 0.25, 5, high * 0.36, 0.56, 0.34, 0);
  branchEnds.push({ p: add(crown, [0, 0, 0.42]), r: 1.25 });

  // Lower & upper major spreading limbs (starting lower for sculptural temple silhouette)
  const limbCount = 11;
  for (let i = 0; i < limbCount; i++) {
    const a = i / limbCount * 6.283 + U(-0.28, 0.28);
    const low = i < 5;
    const up = low ? U(0.18, 0.48) : U(0.48, 0.92);
    const origin = low ? mix3([0, 0, high * 0.28], mid, U(0.15, 0.95)) : mix3(mid, crown, U(0.2, 1.0));
    const [tip] = grow(origin, [Math.cos(a) * 0.96, Math.sin(a) * 0.96, up], low ? 0.14 : 0.095, 4, high * U(0.24, 0.38), 0.70, 0.36, 1);
    branchEnds.push({ p: tip, r: 0.95 });
    for (const s of [-1, 1]) {
      const a2 = a + s * U(0.45, 0.95);
      const [sub] = grow(mix3(origin, tip, U(0.4, 0.82)), [Math.cos(a2) * 0.88, Math.sin(a2) * 0.88, U(0.10, 0.52)], 0.06, 3, high * U(0.13, 0.21), 0.78, 0.38, 2);
      branchEnds.push({ p: sub, r: 0.76 });
    }
  }

  // Dense fine-scale layered evergreen cypress needle sprigs (smaller, layered organic clusters)
  const m = mesh('cypress');
  const frondsPerCluster = fine ? 48 : 16;
  for (const cl of branchEnds) {
    for (let i = 0; i < frondsPerCluster; i++) {
      const th = U(0, 6.283), ph = U(-0.35, 0.85), rr = cl.r * Math.pow(U(0.10, 1.0), 0.70);
      const cx = cl.p[0] + Math.cos(th) * Math.cos(ph) * rr;
      const cy = cl.p[1] + Math.sin(th) * Math.cos(ph) * rr;
      const cz = cl.p[2] + Math.sin(ph) * rr * 0.52;
      const out = unit([cx - cl.p[0], cy - cl.p[1], (cz - cl.p[2]) * 1.4 + 0.45]);
      const side = unit(cross(out, Math.abs(out[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
      const upv = cross(side, out);
      const w = (fine ? U(0.085, 0.165) : U(0.22, 0.36)) * (0.78 + 0.32 * cl.r);
      const l = w * U(1.25, 1.75);
      const sunLift = clamp((cz - high * 0.30) / (high * 0.70), 0, 1);
      const k = U(0.68, 1.16) * (0.68 + 0.38 * sunLift);
      const cBase = [0.085 * k, 0.165 * k, 0.082 * k];
      const cTip = [0.135 * k, 0.245 * k, 0.115 * k];
      for (const tilt of [0, 1.15]) {
        const cs = Math.cos(tilt), sn = Math.sin(tilt);
        const sVec = add(side.map(v => v * cs), upv.map(v => v * sn));
        const nVec = unit(add(upv.map(v => v * cs), side.map(v => -v * sn)));
        const f = m.k;
        const p0 = add([cx, cy, cz], out, -l * 0.35);
        const p1 = add(add([cx, cy, cz], out, l * 0.12), sVec, -w * 0.55);
        const p2 = add(add([cx, cy, cz], out, l * 0.12), sVec, w * 0.55);
        const p3 = add(add([cx, cy, cz], out, l * 0.65), upv, -l * 0.14);
        m.point(p0, nVec, 0.5, 0.0, cBase);
        m.point(p1, nVec, 0.0, 0.45, cBase.map(v => v * 1.06));
        m.point(p2, nVec, 1.0, 0.45, cBase.map(v => v * 1.06));
        m.point(p3, nVec, 0.5, 1.0, cTip);
        m.face(f, f + 1, f + 2);
        m.face(f + 1, f + 3, f + 2);
      }
    }
  }
}

function mix3(a, b, t) { return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; }

/** Tall carved stone merit stele (碑) on a stepped plinth with rounded carved crown. */
export function stele(x, y, z = 0, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    block('stone', [0, 0, 0.16], [1.22, 0.72, 0.32], { r: 0.025, rough: 0.006, tint: STONE_DARK, keep: true });
    block('stone', [0, 0, 0.38], [0.98, 0.50, 0.14], { r: 0.02, tint: STONE, keep: true });
    block('stone', [0, 0, 1.38], [0.78, 0.22, 1.88], { r: 0.018, rough: 0.004, tint: STONE_WARM, keep: true });
    // Rounded carved dragon-cap crown
    tube('stone', [0, -0.13, 2.34], [0, 0.13, 2.34], 0.42, {
      sides: fine ? 16 : 8, rows: 1, tint: STONE, keep: true
    });
    if (fine) {
      // Subtle engraved vertical inscription groove lines on front face
      for (let i = -3; i <= 3; i++) {
        block('stone', [i * 0.085, -0.112, 1.38], [0.016, 0.012, 1.48], { r: 0.003, tint: STONE_DARK });
      }
    }
  });
}

/** Traditional hexagonal carved stone temple lantern (石灯笼). */
export function stoneLantern(x, y, z = 0, { lit = true } = {}) {
  within([x, y, z], {}, () => {
    tube('stone', [0, 0, 0], [0, 0, 0.22], 0.36, { r1: 0.28, sides: 6, tint: STONE_DARK, keep: true });
    tube('stone', [0, 0, 0.20], [0, 0, 1.12], 0.13, { r1: 0.11, sides: 6, rows: 3, tint: STONE, keep: true, bulge: t => 0.11 + 0.03 * Math.sin(t * Math.PI) });
    tube('stone', [0, 0, 1.10], [0, 0, 1.24], 0.14, { r1: 0.30, sides: 6, tint: STONE_WARM, keep: true });
    // Firebox pillars + glowing core
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 6.283;
      beam([Math.cos(a) * 0.20, Math.sin(a) * 0.20, 1.22], [Math.cos(a) * 0.20, Math.sin(a) * 0.20, 1.62], 0.045, 0.045, { mat: 'stone', up: UP, tint: STONE, keep: true });
    }
    tube(lit ? 'glow' : 'paper', [0, 0, 1.26], [0, 0, 1.58], 0.12, { sides: 8, tint: [1, 0.78, 0.48], keep: true });
    // Curved hexagonal stone umbrella roof + jewel finial
    tube('stone', [0, 0, 1.60], [0, 0, 1.94], 0.44, {
      sides: 6, rows: 4, tint: STONE_DARK, keep: true,
      bulge: t => 0.44 * (1 - t) * (1 - 0.25 * Math.sin(Math.PI * t)) + 0.05
    });
    tube('stone', [0, 0, 1.92], [0, 0, 2.08], 0.07, { r1: 0.015, sides: 6, tint: STONE_WARM, keep: true });
  });
}
