// Graveyard (Quarter 9: 坟地) procedural primitives built on ../canal-street/kit.js & ../temple-quarter/temple-kit.js.
// Includes:
// - Continuous hillside elevation function hillZ(x, y) so every mound, wall, path slab, hut, pine & walker sits flush
// - Three canon poor grave variants (#59 grave_mounds): standard earth mound, sunken leaning grave, wooden-stake pauper grave
// - White mourning paper strips (白纸条 / 压坟白纸) weighted with pebbles — the graveyard's signature accent color
// - Ancient wind-bent Chinese mountain pines (古松) via watertight parallel-transport splineTube()
// - Keeper's hut props: digging spades, coiled hemp rope, firewood stack, ceramic oil lamp, bamboo broom, burned joss-paper ash rings
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, relief, contactAO, quad, balustrade
} from '../temple-quarter/temple-kit.js';

export {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, relief, contactAO, quad, balustrade
};

export const GRAVE_STONE = [0.78, 0.77, 0.72];
export const GRAVE_STONE_MOSS = [0.64, 0.67, 0.56];
export const WHITE_PAPER = [0.95, 0.93, 0.87];
export const EARTH_MOUND = [0.46, 0.42, 0.34];
export const EARTH_FRESH = [0.36, 0.32, 0.25];
export const RAMMED_EARTH = [0.68, 0.60, 0.47];
export const THATCH_TINT = [0.66, 0.58, 0.42];

/**
 * Continuous gentle hillside terrain height (m) for the 32 x 36 m Graveyard (x in -16..16, y in -18..18).
 * Rises smoothly ~2.15 m from the south stone gateway (y = -18, z ≈ 0) toward the north ridge (y = +18),
 * with flattened terraces carved cleanly under the Rich Tomb (NE), Keeper's Hut (NW), and Swept Grave (center).
 */
export function hillZ(x, y) {
  const yn = clamp((y + 18) / 36, 0, 1);
  // Smooth hillside climb from 0 at south gate to ~2.15 m at north broken wall
  let z = 2.15 * (0.28 * yn + 0.72 * yn * yn * (3 - 2 * yn));
  // Gentle natural hillock undulation (kept mild inside the compound, steeper on far outer hills)
  z += 0.22 * Math.sin(x * 0.14 + 0.4) * Math.cos(y * 0.11 - 0.3) * smooth(-15, -6, y);
  z += 0.14 * Math.cos(x * 0.22 - y * 0.15) * smooth(-14, -4, y);
  // Gentle rolling outer foothills north & east outside the broken wall (bounded ~6-9 m high, never burying the city wall)
  const northOut = Math.max(0, y - 19.5);
  const eastOut = Math.max(0, x - 18.0);
  const westClear = smooth(-24.5, -15.5, x);
  const northHill = 5.4 * Math.tanh(northOut / 28.0) * (1 - smooth(38, 64, northOut)) * (0.76 + 0.24 * Math.sin(x * 0.085 + 0.8));
  const eastHill = 4.6 * Math.tanh(eastOut / 26.0) * (1 - smooth(26, 52, eastOut)) * (0.76 + 0.24 * Math.cos(y * 0.075 - 0.5));
  z += (northHill + eastHill) * westClear;
  // Keep south approach road & west flank toward the East City Wall level near z = 0..0.3
  if (y < -16.5) z *= smooth(-21.5, -16.5, y);
  if (x < -17.0) {
    const westBlend = smooth(-24.0, -17.0, x);
    z *= westBlend;
  }
  // Gently level pad under the Rich Horseshoe Tomb (x ~ 8.5, y ~ 10.5, z = 1.72)
  const dRich = Math.hypot((x - 8.6) / 4.4, (y - 10.6) / 4.2);
  z = mix(1.72, z, smooth(0.68, 1.25, dRich));
  // Gently level pad under the Keeper's Hut (x ~ -8.8, y ~ 10.2, z = 1.65)
  const dHut = Math.hypot((x + 8.8) / 3.8, (y - 10.2) / 3.6);
  z = mix(1.65, z, smooth(0.68, 1.25, dHut));
  // Gently level ceremonial apron around the Swept Nameless Grave (x ~ 0, y ~ -1.2, z = 0.86)
  const dSwept = Math.hypot(x / 3.0, (y + 1.2) / 3.0);
  z = mix(0.86, z, smooth(0.65, 1.28, dSwept));
  return z;
}

/** Small fluttering white mourning paper square pinned on a grave crown with a river pebble (压坟白纸). */
export function gravePaper(x, y, z, seed = 1) {
  chance(seed, 17);
  const w = U(0.18, 0.28), l = U(0.20, 0.30);
  const ang = U(0, 6.283);
  within([x, y, z], { angle: ang }, () => {
    // Slightly ruffled paper sheet resting over the top of the mound
    const m = mesh('whitePaper');
    const c = WHITE_PAPER.map(v => v * U(0.92, 1.02));
    const lift = U(0.014, 0.035);
    const k0 = m.point([-w / 2, -l / 2, 0.012], [0, 0, 1], 0, 1, c);
    const k1 = m.point([w / 2, -l / 2, 0.010 + lift], [0, 0, 1], 1, 1, c);
    const k2 = m.point([w / 2, l / 2, 0.015 + lift * 0.6], [0, 0, 1], 1, 0, c);
    const k3 = m.point([-w / 2, l / 2, 0.008], [0, 0, 1], 0, 0, c);
    m.face(k0, k1, k2); m.face(k0, k2, k3);
    // Small dark river pebble holding the paper down against hillside wind
    tube('stone', [0, 0, 0.008], [0.02, 0.01, 0.055], 0.048, {
      r1: 0.032, sides: 7, tint: STONE_DARK, keep: true
    });
  });
}

/**
 * Three canon poor grave variants (#59 grave_mounds):
 * - kind 'standard': round earth mound (1.8 m across, 0.7 m high) + weathered small stone + white paper
 * - kind 'sunken': old sunken mound with leaning cracked headstone & dense weeds
 * - kind 'stake': pauper's mound with a split wooden stake (0.9 m), fieldstones, and tied white paper strip
 */
export function graveMound(x, y, { kind = 'standard', angle = 0, seed = 1, paper = true } = {}) {
  chance(seed, 59, x * 7 + y * 13);
  const z0 = hillZ(x, y);
  const rx = U(0.78, 1.02), ry = U(0.84, 1.08);
  const h = kind === 'sunken' ? U(0.42, 0.56) : U(0.62, 0.80);

  within([x, y, z0], { angle }, () => {
    contactAO(0, 0, 0.01, rx * 1.18, ry * 1.18, 0.38);

    // Sculpted organic earth mound skin (sinks slightly in middle when kind === 'sunken')
    const nr = fine ? 6 : 3, na = fine ? 14 : 8;
    const mTint = EARTH_MOUND.map(v => v * U(0.84, 1.08));
    skin('earthGround', (a, b) => {
      const ang = b * 6.2831853;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const lump = 1 + 0.08 * Math.sin(ang * 3 + seed) + 0.05 * Math.cos(ang * 5 - seed);
      const px = ca * rx * a * lump, py = sa * ry * a * lump;
      // Match local hillside slope seamlessly at outer skirt so mound never floats!
      const localSlope = hillZ(x + px * Math.cos(angle) - py * Math.sin(angle), y + px * Math.sin(angle) + py * Math.cos(angle)) - z0;
      const dome = h * Math.pow(Math.max(0, 1 - a * a), 0.78);
      const dip = kind === 'sunken' ? -0.18 * h * Math.exp(-a * a * 7.0) : 0;
      const micro = 0.03 * wob(px * 2.2 + seed, py * 2.2, 0, 0.5) * (1 - a * 0.5);
      return [px, py, localSlope - 0.06 * a + Math.max(0, dome + dip) + micro];
    }, nr, na, { uv: (a, b, p) => [p[0] / 1.4, p[1] / 1.4], tint: mTint });

    // Ring of weathered rough fieldstones around the front base of the mound
    if (fine) {
      const nStones = kind === 'stake' ? 7 : 5;
      for (let i = 0; i < nStones; i++) {
        const sa = mix(-2.2, -0.9, i / Math.max(1, nStones - 1)) + U(-0.15, 0.15);
        const sx = Math.cos(sa) * (rx * 0.94), sy = Math.sin(sa) * (ry * 0.94);
        block('stone', [sx, sy, 0.05], [U(0.18, 0.30), U(0.14, 0.22), U(0.12, 0.20)], {
          R: turn(U(-0.15, 0.15), U(-0.15, 0.15), sa), r: 0.03, rough: 0.012, tint: GRAVE_STONE_MOSS
        });
      }
    }

    if (kind === 'stake') {
      // Pauper's weathered wooden marker stake (0.9 m) + tied fluttering white paper strip
      const leanX = U(-0.14, 0.14), leanY = U(-0.12, 0.08);
      const top = [leanX, -ry * 0.82 + leanY, U(0.76, 0.94)];
      beam([0, -ry * 0.82, -0.08], top, 0.075, 0.045, { mat: 'timber', up: UP, tint: WOOD.plain, keep: true });
      if (paper) {
        within([top[0], top[1] - 0.025, top[2] - 0.10], { angle: U(-0.4, 0.4) }, () => {
          cloth(-0.035, 0, 0, 0.07, U(0.30, 0.44), WHITE_PAPER, { folds: 2 });
        });
      }
    } else {
      // Weathered small granite headstone (0.72 m tall; leaning & mossy on 'sunken' variant)
      const sh = U(0.64, 0.80), sw = U(0.36, 0.46);
      const leanRoll = kind === 'sunken' ? U(0.14, 0.26) * (rnd() < 0.5 ? 1 : -1) : U(-0.04, 0.04);
      const leanPitch = kind === 'sunken' ? U(-0.14, 0.18) : U(-0.03, 0.04);
      const stTint = kind === 'sunken' ? GRAVE_STONE_MOSS : GRAVE_STONE;
      within([0, -ry * 0.88, -0.04], { angle: U(-0.08, 0.08) }, () => {
        block('stone', [0, 0, 0.07], [sw + 0.16, 0.26, 0.14], { r: 0.02, rough: 0.006, tint: STONE_DARK, keep: true });
        block('stone', [0, 0, sh * 0.52], [sw, 0.11, sh], {
          R: turn(leanPitch, leanRoll, 0), r: 0.024, rough: 0.008, tint: stTint, keep: true
        });
        if (fine && kind === 'standard' && rnd() < 0.55) {
          // Subtle weathered engraved face on some standard graves
          const cP = Math.cos(leanPitch), sP = Math.sin(leanPitch);
          quad('poorTombFace',
            [-sw * 0.40, -0.062, sh * 0.16], [sw * 0.40, -0.062, sh * 0.16],
            [sw * 0.40, -0.062 - sh * 0.68 * sP, sh * 0.84], [-sw * 0.40, -0.062 - sh * 0.68 * sP, sh * 0.84],
            [0, -cP, sP], { tint: stTint });
        }
      });
      if (paper) gravePaper(U(-0.12, 0.12), U(-0.12, 0.12), h * 0.96, seed * 3);
    }

    // Dead hillside grass tufts growing over the mound edges (denser on sunken/old mounds)
    if (fine) {
      const nTuft = kind === 'sunken' ? 11 : 6;
      for (let i = 0; i < nTuft; i++) {
        const a = U(0, 6.283), rr = U(0.35, 1.05);
        const tx = Math.cos(a) * rx * rr, ty = Math.sin(a) * ry * rr;
        const tz = h * Math.pow(Math.max(0, 1 - Math.min(0.95, rr) ** 2), 0.8);
        tuft(tx, ty, tz - 0.02, U(0.14, 0.34), 7);
      }
    }
  });
}

/** Curved multi-plane alpha-cutout botanical pine spray card (matches temple-kit foliageSpray). */
function pineSpray(origin, outDir, w, l, tint, { arch = 0.16, crossCards = 2 } = {}) {
  const m = mesh('pine');
  const fwd = unit(outDir);
  const side0 = unit(cross(fwd, Math.abs(fwd[2]) < 0.92 ? [0, 0, 1] : [1, 0, 0]));
  const up0 = cross(side0, fwd);
  const c = tint.length ? tint : [tint, tint, tint];

  for (let p = 0; p < crossCards; p++) {
    const roll = p === 0 ? U(-0.32, 0.32) : 1.12 + U(-0.25, 0.25);
    const cs = Math.cos(roll), sn = Math.sin(roll);
    const sV = add(side0.map(v => v * cs), up0.map(v => v * sn));
    const uV = add(up0.map(v => v * cs), side0.map(v => -v * sn));
    const nrm = unit(add(uV, [0, 0, 0.68]));
    const first = m.k;
    const ny = fine ? 2 : 1, nx = fine ? 2 : 1;
    for (let i = 0; i <= ny; i++) {
      const v = i / ny;
      const droop = -arch * v * v * l + 0.05 * Math.sin(v * Math.PI) * l;
      const shade = 0.70 + 0.40 * v;
      for (let j = 0; j <= nx; j++) {
        const u = j / nx;
        const xu = (u - 0.5) * w * (0.76 + 0.44 * Math.sin(v * Math.PI * 0.85));
        const cup = -Math.abs(u - 0.5) * 0.14 * w;
        const pos = add(add(add(origin, fwd, v * l), sV, xu), uV, droop + cup);
        m.point(pos, nrm, u, 1 - v, c.map(q => q * shade));
      }
    }
    m.grid(first, ny + 1, nx + 1, false);
  }
}

/**
 * Ancient Wind-Bent Chinese Mountain Pine (古松):
 * Dramatic leaning gnarled trunk via splineTube(), exposed sprawling roots anchored on hillside soil,
 * flat windswept pine needle cloud-tiers with radial canopy-depth AO, and fluttering white mourning paper strips!
 */
export function bentPine(x, y, { high = 8.4, leanAngle = 0.5, leanDist = 2.6, seed = 1, ribbons = true } = {}) {
  chance(seed, 67, high);
  const z0 = hillZ(x, y);
  const barkTint = [0.76, 0.72, 0.66];
  const lx = Math.cos(leanAngle) * leanDist, ly = Math.sin(leanAngle) * leanDist;

  within([x, y, z0], {}, () => {
    contactAO(0, 0, 0.02, 1.85, 1.85, 0.52);

    // 1. Sinuous wind-bent main trunk
    const trunkPts = [
      [0, 0, -0.25],
      [lx * 0.16, ly * 0.16, high * 0.18],
      [lx * 0.44 + U(-0.2, 0.2), ly * 0.44 + U(-0.2, 0.2), high * 0.38],
      [lx * 0.76 + U(-0.25, 0.25), ly * 0.76 + U(-0.25, 0.25), high * 0.60],
      [lx * 0.96 + U(-0.3, 0.3), ly * 0.96 + U(-0.3, 0.3), high * 0.80],
      [lx * 0.84 + U(-0.3, 0.3), ly * 0.84 + U(-0.3, 0.3), high * 0.96]
    ];
    const trunkRad = (t, a) => {
      const base = mix(0.36, 0.055, Math.pow(t, 0.82));
      const flare = 0.26 * Math.exp(-t * 9.5) * (0.48 + 0.52 * Math.cos(5 * a + 0.3));
      const flute = 0.11 * base * Math.sin(6 * a + t * 5.0) + 0.05 * base * Math.cos(10 * a - t * 2.8);
      return base + flare + flute;
    };
    splineTube('bark', trunkPts, trunkRad, { rows: 22, sides: 14, scale: 0.95, tint: barkTint, twist: 0.6 });

    // 2. Exposed gnarled mountain roots gripping the sloped hillside soil
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 6.283 + 0.2 + U(-0.2, 0.2);
      const len = U(1.15, 1.75), ca = Math.cos(a), sa = Math.sin(a);
      const endZ = hillZ(x + ca * len, y + sa * len) - z0;
      const midZ = hillZ(x + ca * len * 0.55, y + sa * len * 0.55) - z0;
      const rPts = [
        [ca * 0.08, sa * 0.08, 0.34],
        [ca * 0.42, sa * 0.42, midZ + 0.22],
        [ca * len * 0.72, sa * len * 0.72, mix(midZ, endZ, 0.6) + 0.08],
        [ca * len, sa * len, endZ - 0.12]
      ];
      splineTube('bark', rPts, (t, th) => mix(0.14, 0.03, t) * (1 + 0.12 * Math.sin(4 * th)), {
        rows: 9, sides: 8, scale: 0.7, tint: barkTint.map(v => v * 0.80)
      });
    }

    // 3. Sweeping flat-tiered pine boughs reaching outward in the wind direction
    const evalS = (pts, u) => {
      const n = pts.length - 1, s = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(s)), t = s - i, t2 = t * t, t3 = t2 * t;
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[Math.min(n, i + 1)], p3 = pts[Math.min(n, i + 2)];
      return [0, 1, 2].map(k => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
    };

    const twigTips = [], ribbonSpots = [];
    twigTips.push({ p: evalS(trunkPts, 0.96), dir: [Math.cos(leanAngle) * 0.4, Math.sin(leanAngle) * 0.4, 0.9], size: 1.05, outer: 1.0 });

    const boughCount = 11;
    for (let i = 0; i < boughCount; i++) {
      const frac = mix(0.38, 0.92, i / (boughCount - 1)) + U(-0.025, 0.025);
      const start = evalS(trunkPts, clamp(frac, 0.36, 0.94));
      // Bias lower boughs slightly along the prevailing wind lean for dramatic windswept silhouette
      const a = i * 2.39996 + leanAngle + U(-0.28, 0.28);
      const windBias = 1 + 0.28 * Math.max(0, Math.cos(a - leanAngle));
      const reach = high * mix(0.46, 0.22, (frac - 0.36) / 0.58) * windBias * U(0.86, 1.14);
      const rise = reach * mix(0.10, 0.36, (frac - 0.36) / 0.58);
      const dx = Math.cos(a), dy = Math.sin(a), sx = -dy, sy = dx;
      const bend = U(-0.28, 0.28) * reach;

      const bPts = [
        [start[0], start[1], start[2] - 0.04],
        [start[0] + dx * reach * 0.35 + sx * bend * 0.25, start[1] + dy * reach * 0.35 + sy * bend * 0.25, start[2] - 0.08 + rise * 0.15],
        [start[0] + dx * reach * 0.72 + sx * bend * 0.65, start[1] + dy * reach * 0.72 + sy * bend * 0.65, start[2] + rise * 0.52],
        [start[0] + dx * reach + sx * bend * 0.35, start[1] + dy * reach + sy * bend * 0.35, start[2] + rise + U(0.08, 0.30)]
      ];
      const r0 = mix(0.115, 0.052, (frac - 0.36) / 0.58);
      splineTube('bark', bPts, (t, th) => mix(r0, 0.015, Math.pow(t, 0.8)) * (1 + 0.22 * Math.exp(-t * 10)) * (1 + 0.06 * Math.sin(5 * th)), {
        rows: 11, sides: 9, scale: 0.72, tint: barkTint
      });
      if (i < 4) ribbonSpots.push(evalS(bPts, 0.56), evalS(bPts, 0.78));
      twigTips.push({ p: bPts[3], dir: unit([dx, dy, 0.22]), size: 0.98, outer: 0.94 });

      const subCount = fine ? 4 : 3;
      for (let s = 0; s < subCount; s++) {
        const sf = mix(0.30, 0.85, s / Math.max(1, subCount - 1));
        const sp = evalS(bPts, sf);
        const sa = a + ((s % 2 === 0 ? 1 : -1) * (i % 2 === 0 ? 1 : -1)) * U(0.46, 0.88);
        const sLen = reach * U(0.30, 0.48);
        const sdx = Math.cos(sa), sdy = Math.sin(sa);
        const subPts = [
          sp,
          [sp[0] + sdx * sLen * 0.52, sp[1] + sdy * sLen * 0.52, sp[2] + sLen * U(0.06, 0.22)],
          [sp[0] + sdx * sLen, sp[1] + sdy * sLen, sp[2] + sLen * U(0.16, 0.42)]
        ];
        splineTube('bark', subPts, t => mix(r0 * 0.44, 0.011, t), { rows: 6, sides: 7, scale: 0.55, tint: barkTint });
        twigTips.push({ p: subPts[2], dir: unit([sdx, sdy, 0.28]), size: 0.84, outer: 0.65 + 0.35 * sf });
        twigTips.push({ p: subPts[1], dir: unit([sdx, sdy, 0.52]), size: 0.72, outer: 0.30 + 0.35 * sf });
      }
    }

    // 4. Layered horizontal mountain pine needle tiers with strong deep-pine canopy AO
    const crownCenter = evalS(trunkPts, 0.68);
    const spraysPerTip = fine ? 18 : 7;
    const farScale = fine ? 1.0 : 1.24;
    for (const tip of twigTips) {
      for (let k = 0; k < spraysPerTip; k++) {
        const ang = U(0, 6.283), rad = U(0.04, 0.56) * tip.size;
        const off = [Math.cos(ang) * rad, Math.sin(ang) * rad, U(-0.10, 0.26) * tip.size];
        const orig = add(tip.p, off);
        const out = unit([tip.dir[0] * 0.46 + Math.cos(ang) * 0.82, tip.dir[1] * 0.46 + Math.sin(ang) * 0.82, U(0.04, 0.42)]);
        const sunH = clamp((orig[2] - high * 0.32) / (high * 0.64), 0, 1);
        const distOut = clamp(Math.hypot(orig[0] - crownCenter[0], orig[1] - crownCenter[1]) / (high * 0.46), 0, 1);
        const canopyAO = clamp(0.32 + 0.42 * sunH + 0.32 * distOut * tip.outer, 0.28, 1.08);
        const jitter = U(0.82, 1.14);
        const warm = smooth(0.55, 1.0, sunH * 0.6 + distOut * 0.4);
        // Darker, cooler autumn-mountain pine green (distinct from the bright courtyard cypresses!)
        const col = [canopyAO * jitter * mix(0.58, 0.84, warm), canopyAO * jitter * mix(0.74, 0.94, warm), canopyAO * jitter * mix(0.68, 0.66, warm)];
        pineSpray(orig, out, U(0.38, 0.58) * tip.size * farScale, U(0.42, 0.68) * tip.size * farScale, col, {
          arch: U(0.08, 0.20), crossCards: 2
        });
      }
    }

    // 5. Fluttering white mourning paper strips (白纸招魂条) tied to lower pine boughs
    if (fine && ribbons && ribbonSpots.length) {
      for (let i = 0; i < Math.min(6, ribbonSpots.length); i++) {
        const p = ribbonSpots[i];
        const len = U(0.48, 0.82), w = U(0.042, 0.068);
        const tone = WHITE_PAPER.map(v => v * U(0.88, 1.0));
        within([p[0], p[1], p[2] - 0.02], { angle: U(0, 6.283) }, () => {
          cloth(-w / 2, 0, 0, w, len, tone, { folds: 2 });
        });
      }
    }

    // Fallen pine needles & weeds around exposed roots
    if (fine) {
      for (let i = 0; i < 16; i++) {
        const a = U(0, 6.283), rr = U(0.45, 1.85);
        const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
        const tz = hillZ(x + px, y + py) - z0;
        tuft(px, py, tz, U(0.14, 0.30), 7);
      }
    }
  });
}

/** Small glowing clay oil lamp (油灯) placed in front of the swept nameless grave. */
export function oilLamp(x, y, z) {
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0, 0.22, 0.22, 0.45);
    // Low stone base dish + dark glazed clay saucer lamp + glowing flame wick
    tube('stone', [0, 0, 0], [0, 0, 0.06], 0.14, { r1: 0.12, sides: 10, tint: STONE_DARK, keep: true });
    tube('pot', [0, 0, 0.06], [0, 0, 0.16], 0.075, {
      sides: 12, rows: 4, tint: [0.32, 0.24, 0.18], keep: true,
      bulge: t => 0.05 + 0.055 * Math.sin(Math.PI * t) + (t > 0.8 ? 0.02 : 0)
    });
    tube('glow', [0, 0, 0.16], [0, 0, 0.25], 0.024, { r1: 0.004, sides: 8, tint: [1.2, 0.86, 0.42], keep: true });
    tube('ember', [0, 0, 0.155], [0, 0, 0.18], 0.026, { sides: 8, tint: [1.3, 0.55, 0.14], keep: true });
  });
}

/** Pale white paper mourning lantern (白纸灯笼) hung at the graveyard stone gateway. */
export function mourningLantern(x, y, z, r = 0.22) {
  within([x, y, z], {}, () => {
    tube('timber', [0, 0, r * 1.1], [0, 0, r * 1.85], 0.012, { sides: 6, tint: WOOD.dark, keep: true });
    tube('timber', [0, 0, r * 0.92], [0, 0, r * 1.12], r * 0.52, { sides: 10, tint: WOOD.dark, keep: true });
    tube('whiteLamp', [0, 0, -r * 0.92], [0, 0, r * 0.92], r, {
      sides: fine ? 14 : 8, rows: 6, tint: WHITE_PAPER, keep: true,
      bulge: t => r * (0.48 + 0.58 * Math.sin(Math.PI * t))
    });
    tube('timber', [0, 0, -r * 1.10], [0, 0, -r * 0.90], r * 0.48, { sides: 10, tint: WOOD.dark, keep: true });
    // White paper mourning tassel hanging underneath
    if (fine) {
      cloth(-0.028, 0, -r * 1.10, 0.056, 0.34, WHITE_PAPER, { folds: 1 });
    }
  });
}

/** Leaning iron-bladed wooden digging spade (铁锹) for the keeper's hut lean-to. */
export function spade(x, y, z, { angle = 0, lean = 0.18 } = {}) {
  within([x, y, z], { angle }, () => {
    const h = 1.48;
    const topY = Math.sin(lean) * h, topZ = Math.cos(lean) * h;
    tube('timber', [0, 0.06, 0.22], [0, topY, topZ], 0.020, { sides: 7, tint: WOOD.plain, keep: true });
    // Cross T-handle
    tube('timber', [-0.08, topY, topZ], [0.08, topY, topZ], 0.018, { sides: 6, tint: WOOD.dark, keep: true });
    // Iron spade blade
    block('iron', [0, 0.02, 0.14], [0.22, 0.024, 0.28], { R: turn(-lean, 0, 0), r: 0.008, tint: [0.46, 0.44, 0.42], keep: true });
  });
}

/** Coiled hemp rope (麻绳) resting on the ground or bench under the keeper's lean-to. */
export function ropeCoil(x, y, z) {
  within([x, y, z], {}, () => {
    const turns = fine ? 4 : 2;
    for (let k = 0; k < turns; k++) {
      const r = 0.22 - k * 0.026, zc = 0.025 + k * 0.036;
      const segs = fine ? 14 : 8;
      for (let i = 0; i < segs; i++) {
        const a0 = i / segs * 6.283, a1 = (i + 1) / segs * 6.283;
        tube('straw', [Math.cos(a0) * r, Math.sin(a0) * r, zc], [Math.cos(a1) * r, Math.sin(a1) * r, zc], 0.019, {
          sides: 6, cap: false, tint: [0.82, 0.72, 0.52], keep: true
        });
      }
    }
  });
}

/** Stacked split firewood pile (柴火堆) nestled along the keeper's hut wall. */
export function firewoodStack(x, y, z, { angle = 0, len = 1.65 } = {}) {
  within([x, y, z], { angle }, () => {
    contactAO(0, 0, 0, len * 0.58, 0.42, 0.42);
    const cols = fine ? 9 : 5;
    for (let row = 0; row < 4; row++) {
      const n = cols - row;
      for (let i = 0; i < n; i++) {
        const lx = mix(-len * 0.44 + row * 0.08, len * 0.44 - row * 0.08, i / Math.max(1, n - 1));
        const r = U(0.055, 0.075);
        const lz = 0.06 + row * 0.115;
        tube('bark', [lx, -0.26, lz], [lx + U(-0.02, 0.02), 0.26, lz], r, {
          sides: 7, tint: [0.68, 0.58, 0.46], keep: true
        });
      }
    }
  });
}

/** Bamboo yard broom (竹扫帚) leaning near the swept nameless grave. */
export function bambooBroom(x, y, z, { angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    tube('bambooCulm', [0, 0, 0.34], [0, 0.32, 1.56], 0.016, { sides: 6, tint: [0.58, 0.52, 0.32], keep: true });
    // Tied fan of dry bamboo twigs at the sweeping end
    const n = fine ? 9 : 4;
    for (let i = 0; i < n; i++) {
      const f = (i / Math.max(1, n - 1) - 0.5) * 0.32;
      tube('straw', [f * 0.3, 0.02, 0.38], [f, -0.08, 0.02], 0.012, { r1: 0.005, sides: 5, tint: [0.68, 0.56, 0.34], keep: true });
    }
  });
}

/** Charred roadside joss-paper burning ash ring (烧纸灰圈) with faint blackened paper scraps & dying embers. */
export function ashRing(x, y, { lit = false, seed = 1 } = {}) {
  chance(seed, 43);
  const z = hillZ(x, y);
  within([x, y, z], {}, () => {
    contactAO(0, 0, 0.01, 0.62, 0.62, 0.52);
    tube('ash', [0, 0, -0.02], [0, 0, 0.045], 0.44, {
      r1: 0.24, sides: 14, tint: [0.52, 0.50, 0.48], keep: true
    });
    if (lit) {
      tube('ember', [0, 0, 0.04], [0, 0, 0.06], 0.14, { sides: 10, tint: [1.1, 0.28, 0.06], keep: true });
    }
    if (fine) {
      for (let i = 0; i < 6; i++) {
        const a = U(0, 6.283), rr = U(0.22, 0.50);
        block('whitePaper', [Math.cos(a) * rr, Math.sin(a) * rr, 0.02], [U(0.08, 0.14), U(0.07, 0.11), 0.006], {
          R: turn(U(-0.1, 0.1), U(-0.1, 0.1), U(0, 6.28)), tint: [0.85, 0.82, 0.74]
        });
      }
    }
  });
}
