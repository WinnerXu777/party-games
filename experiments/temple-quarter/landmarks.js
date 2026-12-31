// Landmarks of Quarter 4: Temple of the City God (城隍庙), built from temple-kit.js and ../canal-street/pieces.js.
// Local axes: x east, y north, z up. Centered at (0, 0) (maps to (52.5, -56) in city-map.py).
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, TEMPLE_RED, TEMPLE_RED_DARK,
  TEMPLE_WALL, TEMPLE_OCHRE, BRONZE_DARK, BRONZE_WARM,
  relief, plinth, column, queti, dougong, sumeruBase, balustrade,
  cypress, bambooClump, lotusPad, lotusBloom, cauldron, stele, stoneLantern,
  contactAO, quad, chiwen, ridgeBeasts, eaveBell, kneelingPad
} from './temple-kit.js';
import { chamber, dwelling, hall, shopRoom, rooms, floor, bar, goal, spot, lamp, stair as steps, hangLantern, furnish, layout, wood as woodOf, sign } from '../town-1910/chamber.js';
import { cityWallAndArch, gateTowerBuilding, rampartStair, wallWalk } from '../gate-tower/landmarks.js';
import { hipped, streetWall, paving, earth, lampPost, jarOn, bench } from '../canal-street/landmarks.js';

export const WATER = -0.32;
export const BASIN = { x0: -5.8, x1: 5.8, y0: -17.2, y1: -12.8 };
export const TERRACE_Z = 1.15;

// ---- height helpers for walking
export function courtyardBridgeAt(y) {
  const cy = (BASIN.y0 + BASIN.y1) / 2; // -15.0
  const dy = Math.abs(y - cy), half = 3.0, flat = 0.65;
  if (dy > half) return 0;
  return 0.76 * clamp((half - dy) / (half - flat), 0, 1);
}

export function hallStairAt(x, y) {
  if (y < 3.15 || y > 21.6) return 0;
  if (y >= 6.15 && Math.abs(x) <= 11.8) return TERRACE_Z;
  const onStair = (Math.abs(x) <= 2.45 && Math.abs(x) >= 0.58) || (Math.abs(x) >= 6.5 && Math.abs(x) <= 8.9);
  if (onStair && y >= 3.15 && y <= 6.15) return TERRACE_Z * clamp((y - 3.15) / 3.0, 0, 1);
  return 0;
}

// ---- grand courtyard stone paving with raised central Ceremonial Spirit Path (御道)
export function templePaving(x0, x1, y0, y1, { holes = [] } = {}) {
  paving(x0, x1, y0, y1, { long: 1.15, wide: 0.62, tint: 0.94, holes });
  for (let y = y0; y < y1 - 0.1; y += 1.05) {
    const a = y, b = Math.min(y1, y + 1.05), ym = (a + b) / 2;
    if (holes.some(h => 0 > h[0] && 0 < h[1] && b > h[2] && a < h[3])) continue;
    for (const sx of [-1.25, 0, 1.25]) {
      const k = U(0.84, 1.02);
      block('stone', [sx, ym, -0.042 + U(-0.003, 0.003)], [1.22, b - a - 0.016, 0.14], {
        grain: 1, r: 0.016, seg: 0.45, rough: 0.004, tint: STONE_WARM.map(v => v * k), skip: 'z-', keep: true, even: true
      });
    }
    for (const sx of [-2.02, 2.02]) {
      block('stone', [sx, ym, -0.025], [0.24, b - a - 0.014, 0.16], {
        grain: 1, r: 0.018, rough: 0.005, tint: STONE_DARK, skip: 'z-', keep: true, even: true
      });
    }
  }
}

// ---- reflective ritual lotus/rain basin (放生池) + low-arch granite bridge
export function courtyardBasin() {
  const { x0, x1, y0, y1 } = BASIN, cy = (y0 + y1) / 2, W = x1 - x0, D = y1 - y0;
  skin('mud', (a, b) => [mix(x0, x1, b), mix(y0, y1, a), WATER - 0.55], 3, 5, { uv: (a, b, p) => [p[0] / 1.6, p[1] / 1.6], flip: true, tint: 0.45 });
  const sideWall = (len) => {
    for (let r = 0; r < 3; r++) {
      const z = -0.06 - (r + 1) * 0.34, wet = smooth(0, 1.4, r);
      const t = [0, 1, 2].map(i => mix(STONE[i], MOSSY[i], wet) * (1 - 0.25 * wet));
      stones(0, len, z, z + 0.34, -0.02, 0.32, { long: 0.85, tint: t, rough: 0.008, grown: r === 0 ? 0.35 : 0.1 });
    }
    for (let x = 0; x < len - 0.05; x += 1.45) {
      const l = Math.min(1.45, len - x);
      block('stone', [x + l / 2, 0.14, 0.04], [l - 0.012, 0.38, 0.16], { grain: 0, r: 0.022, rough: 0.005, tint: STONE_WARM, keep: true });
    }
  };
  within([x0, y1], {}, () => sideWall(W));
  within([x1, y0], { quarter: 2 }, () => sideWall(W));
  within([x0, y0], { quarter: 1 }, () => sideWall(D));
  within([x1, y1], { quarter: -1 }, () => sideWall(D));

  for (const y of [y0 - 0.18, y1 + 0.18]) {
    balustrade([x0 - 0.15, y], [-1.75, y], 0.08, { span: 1.4, h: 0.68 });
    balustrade([1.75, y], [x1 + 0.15, y], 0.08, { span: 1.4, h: 0.68 });
  }
  balustrade([x0 - 0.18, y0 - 0.15], [x0 - 0.18, y1 + 0.15], 0.08, { span: 1.5, h: 0.68 });
  balustrade([x1 + 0.18, y0 - 0.15], [x1 + 0.18, y1 + 0.15], 0.08, { span: 1.5, h: 0.68 });

  // Natural cupped organic lotus leaves + sculpted pink/ivory lotus flowers & buds + shoreline reeds
  const pads = [
    [-4.35, cy - 0.85, 0.29], [-3.85, cy - 0.45, 0.22], [-3.45, cy + 0.95, 0.26], [-2.85, cy + 1.25, 0.20],
    [-4.75, cy + 0.55, 0.24], [-3.10, cy - 1.15, 0.25], [-4.15, cy + 0.15, 0.21],
    [2.85, cy + 0.72, 0.27], [3.45, cy + 1.15, 0.21], [3.95, cy - 0.82, 0.30],
    [4.55, cy - 0.42, 0.23], [4.65, cy + 0.88, 0.25], [2.65, cy - 1.18, 0.22], [3.30, cy - 0.35, 0.24]
  ];
  pads.forEach(([px, py, r], i) => lotusPad(px, py, WATER, r, 10 + i));
  const blooms = [
    [-4.05, cy - 0.62], [-3.22, cy + 1.05], [-4.55, cy + 0.38],
    [3.12, cy + 0.92], [4.18, cy - 0.62], [3.55, cy - 0.45]
  ];
  blooms.forEach(([bx, by], i) => lotusBloom(bx, by, WATER, 30 + i));
  if (fine) {
    for (const [rx, ry] of [[-5.35, y0 + 0.4], [-5.35, y1 - 0.4], [-5.15, cy], [5.35, y0 + 0.4], [5.35, y1 - 0.4], [5.15, cy]]) {
      tuft(rx, ry, WATER - 0.06, U(0.45, 0.76), 16);
    }
  }

  // Graceful low-arch granite bridge spanning the center of the basin (x = -1.55 to +1.55)
  within([0, cy], {}, () => {
    const HALF = 3.1, SIDE = 1.55, TOP = 0.78, FLAT = 0.65, R = 1.75, cz = WATER - 0.95;
    const n = 7, run = (HALF - FLAT) / n;
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
      const y = s * (HALF - (i + 0.5) * run), z = TOP * (i + 1) / n;
      for (const x of [-0.76, 0.76]) {
        block('stone', [x, y, z - 0.09], [1.48, run + 0.04, 0.18], { grain: 0, r: 0.018, seg: 0.35, rough: 0.005, tint: STONE_WARM.map(v => v * U(0.86, 1.02)), keep: true });
      }
    }
    for (const x of [-0.95, 0, 0.95]) {
      block('stone', [x, 0, TOP - 0.08], [0.94, FLAT * 2, 0.2], { grain: 1, r: 0.018, rough: 0.004, tint: STONE_WARM, keep: true });
    }
    // Arch voussoirs & spandrel walls on east/west bridge faces
    for (const s of [0, 1]) within([0, 0], { quarter: s ? 1 : -1 }, () => {
      const y = -SIDE, N = fine ? 17 : 11;
      for (let i = 0; i < N; i++) {
        const a = mix(0.45, Math.PI - 0.45, (i + 0.5) / N);
        block('stone', [Math.cos(a) * (R + 0.14), y + 0.14, cz + Math.sin(a) * (R + 0.14)], [0.24, 0.34, 0.32], {
          R: turn(0, -a, 0), grain: 2, r: 0.016, rough: 0.005, tint: STONE.map(v => v * (i % 2 ? 0.93 : 1.04)), keep: true
        });
      }
      // Side spandrel stones
      for (const sx of [-1, 1]) {
        block('stone', [sx * 2.1, y + 0.16, 0.02], [1.7, 0.28, 0.72], { grain: 0, r: 0.02, rough: 0.008, tint: STONE_DARK, keep: true });
      }
      // Sloped stone balustrades + sculpted lotus-petal posts
      const pts = [-HALF, -1.8, -FLAT, FLAT, 1.8, HALF];
      for (const x of pts) {
        const z = courtyardBridgeAt(cy + x);
        block('stone', [x, y + 0.1, z + 0.42], [0.20, 0.20, 0.86], { r: 0.02, rough: 0.004, tint: STONE, keep: true });
        block('stone', [x, y + 0.1, z + 0.855], [0.24, 0.24, 0.05], { r: 0.014, tint: STONE_WARM, keep: true });
        if (fine) {
          tube('stone', [x, y + 0.1, z + 0.88], [x, y + 0.1, z + 0.935], 0.10, {
            sides: 14, rows: 3, tint: STONE_DARK, bulge: t => 0.092 + 0.020 * Math.sin(Math.PI * t)
          });
        }
        tube('stone', [x, y + 0.1, z + 0.915], [x, y + 0.1, z + 1.12], 0.085, {
          sides: fine ? 14 : 6, rows: fine ? 7 : 3, tint: STONE_WARM, keep: true,
          bulge: t => {
            const neck = 0.052 * (1 - smooth(0, 0.18, t));
            const bud = 0.088 * Math.sin(Math.PI * Math.pow(clamp((t - 0.08) / 0.92, 0, 1), 0.70));
            return Math.max(0.008, neck + bud + 0.02 * (1 - t));
          }
        });
      }
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], za = courtyardBridgeAt(cy + a), zb = courtyardBridgeAt(cy + b);
        const m = (a + b) / 2, L = Math.hypot(b - a, zb - za), e = Math.atan2(zb - za, b - a);
        block('stone', [m, y + 0.1, (za + zb) / 2 + 0.40], [L - 0.16, 0.12, 0.56], { R: turn(0, -e, 0), grain: 0, r: 0.018, rough: 0.005, tint: STONE_DARK, keep: true });
        block('stone', [m, y + 0.1, (za + zb) / 2 + 0.72], [L - 0.14, 0.17, 0.10], { R: turn(0, -e, 0), grain: 0, r: 0.02, rough: 0.004, tint: STONE_WARM, keep: true });
      }
    });
    // Smooth underside arch barrel vault with warm water-bounced stone tone
    skin('stone', (a, b) => {
      const t = mix(0.45, Math.PI - 0.45, a);
      return [mix(-SIDE + 0.08, SIDE - 0.08, b), Math.cos(t) * R, cz + Math.sin(t) * R];
    }, fine ? 28 : 14, 5, { uv: (a, b) => [a * 5, b * 2.5], tint: [0.70, 0.69, 0.64], flip: true });
  });
}

// the horse of the City God, life size, of painted wood, with a saddle
function templeHorse(x, y, z) {
  within([x, y, z], {}, () => { const c = [0.62, 0.2, 0.13], m = 'redwood'; block('timber', [0, 0, 0.06], [2.4, 0.8, 0.12], { tint: WOOD.dark, keep: true });
    tube(m, [-0.72, 0, 1.28], [0.66, 0, 1.3], 0.3, { sides: 16, rows: 10, keep: true, tint: c, bulge: t => 0.2 + 0.14 * Math.sin(0.35 + t * 2.5) }); tube(m, [0.56, 0, 1.4], [0.98, 0, 2.0], 0.24, { r1: 0.13, sides: 14, rows: 5, keep: true, tint: c }); tube(m, [0.92, 0, 2.06], [1.38, 0, 1.78], 0.14, { r1: 0.085, sides: 12, rows: 5, keep: true, tint: c });
    for (const s of [-1, 1]) { beam([0.92, s * 0.07, 2.12], [0.9, s * 0.09, 2.28], 0.03, 0.05, { mat: m, tint: c }); tube('dark', [1.08, s * 0.115, 2.02], [1.08, s * 0.125, 2.02], 0.022, { sides: 8 }); for (const [p, q] of [[0.52, 0.03], [-0.6, -0.1]]) { tube(m, [p, s * 0.15, 1.2], [p + q, s * 0.16, 0.66], 0.12, { r1: 0.06, sides: 10, rows: 3, keep: true, tint: c }); tube(m, [p + q, s * 0.16, 0.68], [p + q * 0.5, s * 0.16, 0.2], 0.058, { r1: 0.045, sides: 10, keep: true, tint: c }); tube('dark', [p + q * 0.5, s * 0.16, 0.12], [p + q * 0.5, s * 0.16, 0.22], 0.075, { r1: 0.055, sides: 10, keep: true, tint: 3 }); } }
    for (let i = 0; i < 9; i++) beam([mix(0.55, 0.98, i / 8), 0, mix(1.62, 2.2, i / 8)], [mix(0.44, 0.86, i / 8), 0, mix(1.5, 2.12, i / 8)], 0.05, 0.12, { mat: 'timber', tint: [0.15, 0.1, 0.08] }); tube('timber', [-0.74, 0, 1.4], [-1.0, 0, 0.7], 0.07, { r1: 0.03, sides: 8, tint: [0.15, 0.1, 0.08] });
    skin('linen', (a, b) => { const t = mix(-1.25, 1.25, b); return [mix(-0.32, 0.3, a), Math.sin(t) * 0.36, 1.3 + Math.cos(t) * 0.36]; }, 4, 12, { uv: (a, b) => [a, b * 2], tint: [0.12, 0.2, 0.4] }); block('timber', [0, 0, 1.7], [0.5, 0.34, 0.09], { r: 0.04, tint: [0.4, 0.22, 0.12], keep: true }); });
}

// ---- Mountain Gate (山门) + Inner Overhanging Opera/Offering Stage (门楼戏台), at y = -24
export function mountainGate() {
  const W = 15.6, D = 5.4, H = 4.6, halfW = W / 2;
  solid(-halfW, halfW, -D / 2, D / 2, 3.8, H + 0.6);

  // Raised threshold stone plinth + steps
  for (const s of [-1, 1]) {
    stones(-halfW, halfW, 0, 0.22, s * (D / 2 + 0.35), 0.45, { long: 1.1, tint: STONE });
  }
  block('stone', [0, 0, 0.08], [W + 0.4, D + 0.4, 0.16], { grain: 0, r: 0.02, tint: STONE_DARK, keep: true });

  // the two rooms beside the passage: the keeper with his incense and candles, and the red horse of the City God with its groom
  for (const s of [-1, 1]) {
    const a = s < 0 ? -halfW : 2.1, b = s < 0 ? -2.1 : halfW, w = b - a, door = s < 0 ? [w - 5.5 + 1.75, w - 5.5 + 2.85] : [0.95, 2.05];
    for (const sy of [0, 1]) within([sy ? b : a, sy ? D / 2 : -D / 2], { quarter: sy * 2 }, () => { const holes = sy ? [[0, door[0] - 0.06], [door[1] + 0.06, w]] : [[0, w]]; for (const [p, q] of holes) stones(p, q, 0.16, 0.56, -0.05, 0.1, { long: 0.9, tint: STONE }); });
    within(s > 0 ? [a + b, 0] : [0, 0], { quarter: s > 0 ? 2 : 0 }, () => chamber(s < 0 ? 'stable of the red horse' : 'incense and candles', a, b, -D / 2, D / 2, 0.16, 3.6, { mat: 'limeOld', out: 'templeWall', tint: TEMPLE_WALL, tone: [0.82, 0.75, 0.66], woodwork: TEMPLE_RED_DARK, floorMat: 'pavers', doors: [[s > 0 ? 'f' : 'b', ...door, 2.25]], windows: [[s > 0 ? 'b' : 'f', w / 2 - 0.75, w / 2 + 0.75, 1.15, 2.45]], kind: 'steps', seed: 230 + s, room: s > 0 ? shopRoom('incense', { w: 3 }) : (r, keep, blind) => { templeHorse(-4.7, -0.6, 0.17); bar(-6.1, -1, -3.3, -0.2, 0.17, 2); woodOf('old'); layout(r, ['trunk', 'tools', 'sacks', 'vat'], { no: [...keep, [-6.3, -1.4, -3.1, 0.2]], blind }); spot(-3.2, 0.5, 0.17, -1.8, 'porter', 'stand'); } }));
    prism('templeWall', a, b, -D / 2, D / 2, 3.72, H, { tint: TEMPLE_WALL, shift: a }); for (const sy of [-1, 1]) block('templeWall', [(a + b) / 2, sy * (D / 2 - 0.1), 0.36], [w, 0.1, 0.4], { tint: TEMPLE_WALL, keep: false });
  }
  // Over-lintel wall above central passage (z = 3.35 to H)
  for (const sy of [-D / 2, D / 2]) {
    block('templeWall', [0, sy, (3.35 + H) / 2], [4.4, 0.28, H - 3.35], { tint: TEMPLE_WALL, keep: true });
  }
  // Passage ceiling beams
  block('board', [0, 0, 3.36], [4.4, D, 0.08], { grain: 1, tint: WOOD.dark, keep: true });
  for (let y = -2.2; y <= 2.2; y += 1.1) beam([-2.2, y, 3.24], [2.2, y, 3.24], 0.16, 0.22, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });

  // Front & back colonnade columns + architrave + dougong eave brackets
  const colXs = [-halfW + 0.25, -4.6, -2.05, 2.05, 4.6, halfW - 0.25];
  for (const sy of [-D / 2 - 0.05, D / 2 + 0.05]) {
    for (const x of colXs) {
      column(x, sy, 0.15, H - 0.1, 0.19);
    }
    beam([-halfW - 0.2, sy, H - 0.15], [halfW + 0.2, sy, H - 0.15], 0.22, 0.26, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
    for (let x = -halfW + 0.6; x <= halfW - 0.5; x += 1.45) {
      within([x, sy, H - 0.02], { quarter: sy > 0 ? 2 : 0 }, () => dougong(0, 0, 0, { scale: 0.92 }));
    }
  }

  // Heavy double studded temple doors standing half open inside central doorway
  for (const s of [0, 1]) {
    within([s ? 1.92 : -1.92, -0.45, 0.16], { mirrored: !!s, angle: s ? 0.65 : -0.78 }, () => {
      boards(0, 1.88, 0, 0, 3.12, TEMPLE_RED, { w: 0.26, thick: 0.08, loose: 0 });
      // Horizontal rails + rows of bronze studs + heavy ring knockers
      for (const z of [0.22, 1.55, 2.95]) beam([0, -0.05, z], [1.88, -0.05, z], 0.05, 0.11, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
      if (fine) {
        for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
          tube('bronze', [0.22 + c * 0.28, -0.04, 0.55 + r * 0.48], [0.22 + c * 0.28, -0.085, 0.55 + r * 0.48], 0.028, { sides: 8, tint: BRONZE_WARM });
        }
      }
      tube('bronze', [1.55, -0.04, 1.48], [1.55, -0.09, 1.48], 0.09, { sides: 12, tint: BRONZE_WARM, keep: true });
    });
  }

  // Pair of sculpted Stone Guardian Drums (抱鼓石) flanking front entrance
  for (const sx of [-2.45, 2.45]) {
    within([sx, -D / 2 - 0.65, 0], {}, () => {
      block('stone', [0, 0, 0.24], [0.56, 1.15, 0.48], { r: 0.03, rough: 0.008, tint: STONE_DARK, keep: true });
      tube('stone', [-0.18, -0.08, 0.86], [0.18, -0.08, 0.86], 0.44, { sides: fine ? 18 : 10, tint: STONE_WARM, keep: true });
      block('stone', [0, 0.36, 0.72], [0.34, 0.42, 0.54], { r: 0.04, tint: STONE, keep: true });
    });
  }

  // Carved gilded Mountain Gate plaque (城隍庙) above the front entrance
  block('timber', [0, -D / 2 - 0.16, 3.92], [2.56, 0.11, 0.96], { grain: 0, r: 0.016, tint: WOOD.dark, keep: true });
  quad('plaqueGate',
    [-1.18, -D / 2 - 0.222, 3.51], [1.18, -D / 2 - 0.222, 3.51],
    [1.18, -D / 2 - 0.222, 4.33], [-1.18, -D / 2 - 0.222, 4.33],
    [0, -1, 0], { tint: 1 });

  // Grand sweeping hipped-gable gate roof + ridge finials & Chiwen
  within([0, 0], {}, () => {
    hipped(halfW + 1.15, D / 2 + 1.25, H + 0.15, 2.95, { lift: 0.62, flat: halfW - 1.9, tint: 0.72 });
    ridge(-(halfW - 1.9), halfW - 1.9, 0, () => H + 3.18, { kind: 'fine', tint: 0.56 });
    chiwen(-(halfW - 1.9), 0, H + 3.14, { dir: -1, scale: 0.9 });
    chiwen(halfW - 1.9, 0, H + 3.14, { dir: 1, scale: 0.9 });
  });

  // Inner overhanging Offering/Opera Stage (门楼戏台) projecting north into the forecourt (y = D/2 to D/2 + 3.2)
  within([0, D / 2], {}, () => {
    const sw = 6.2, sd = 3.1, sz = 2.5, H = 5.5;
    // the stage stands on two walls, and one walks through under it into the court
    for (const x of [-1, 1]) { block('stone', [x * 2.6, sd / 2, (sz - 0.12) / 2], [0.9, sd - 0.1, sz - 0.12], { grain: 1, r: 0.025, rough: 0.006, tint: STONE_DARK, keep: true }); }
    for (let i = 0; i < 6; i++) beam([-3.05, 0.25 + i * 0.52, sz - 0.12], [3.05, 0.25 + i * 0.52, sz - 0.12], 0.13, 0.2, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
    for (let i = 0; i < 14; i++) block('board', [-3.18 + (i + 0.5) * 6.36 / 14, sd / 2, sz + 0.04], [6.36 / 14 - 0.006, sd + 0.16, 0.08], { grain: 1, scale: 2, tint: WOOD.dark.map(v => v * 1.5), keep: true, col: COLS[i * 3 % 7] });
    // the stair from the court
    within([0, 0, 0], { quarter: -1 }, () => { steps(-2.35, -6.7, -3.12, 0, sz + 0.08, 0.84, [0.6, 0.36, 0.28]); for (const e of [-0.42, 0.42]) { beam([-2.35 + e, -6.7, 0.9], [-2.35 + e, -3.12, sz + 0.98], 0.05, 0.07, { mat: 'redwood', tint: TEMPLE_RED, keep: true }); for (let i = 0; i <= 5; i++) beam([-2.35 + e, mix(-6.7, -3.12, i / 5), sz * i / 5], [-2.35 + e, mix(-6.7, -3.12, i / 5), sz * i / 5 + 0.92], 0.05, 0.05, { mat: 'redwood', up: UP, tint: TEMPLE_RED }); } });
    rooms('stage over the gate', [-3.1, 0, 3.1, sd], () => { const z = sz + 0.08; floor(-2.95, 0.25, 2.95, sd - 0.42, z); for (const x of [-2.85, 2.85]) bar(x - 0.15, sd - 0.4, x + 0.15, sd, z, 3); goal('stage', 0.6, 1.4, z); spot(-0.9, 1.6, z, 0, 'lady', 'tell'); spot(1, 1.5, z, 0, 'clerk', 'tell'); }, { solid: false, low: sz, high: sz + 3 });
    rooms('stair of the stage', [-7.6, 1.9, -2.7, 2.8], () => { floor(-7.4, 2.12, -6.68, 2.58, 0, { street: true }); floor(-6.72, 2.12, -3.1, 2.58, 0, { to: sz + 0.08, along: 'x' }); floor(-3.15, 2.12, -2.8, 2.58, sz + 0.08); }, { solid: false, low: 90, high: 91 });
    // Front red columns + carved wooden stage balustrade
    for (const x of [-sw / 2 + 0.25, sw / 2 - 0.25]) {
      column(x, sd - 0.22, sz + 0.06, H + 0.2, 0.15);
    }
    beam([-sw / 2, sd - 0.22, H + 0.12], [sw / 2, sd - 0.22, H + 0.12], 0.18, 0.22, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
    for (const x of [-2.2, -1.1, 0, 1.1, 2.2]) {
      within([x, sd - 0.22, H + 0.22], { quarter: 2 }, () => dougong(0, 0, 0, { scale: 0.78 }));
    }
    // Red carved low stage railing along north & sides
    quad('caihua', [2.6, 0.02, sz + 0.5], [-2.6, 0.02, sz + 0.5], [-2.6, 0.02, sz + 2.1], [2.6, 0.02, sz + 2.1], [0, 1, 0], { u1: 1.5 });
    for (const z of [sz + 0.16, sz + 0.78]) beam([-sw / 2 + 0.25, sd - 0.12, z], [sw / 2 - 0.25, sd - 0.12, z], 0.07, 0.07, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
    if (fine) {
      for (let i = 1; i < 18; i++) {
        const x = mix(-sw / 2 + 0.3, sw / 2 - 0.3, i / 18);
        beam([x, sd - 0.12, sz + 0.16], [x, sd - 0.12, sz + 0.78], 0.028, 0.028, { mat: 'redwood', up: UP, tint: TEMPLE_RED });
      }
    }
    // Stage projecting tiled pavilion roof
    within([0, sd / 2], {}, () => {
      hipped(sw / 2 + 0.85, sd / 2 + 0.75, H + 0.32, 1.75, { lift: 0.45, flat: sw / 2 - 1.2, tint: 0.74 });
      ridge(-(sw / 2 - 1.2), sw / 2 - 1.2, 0, () => H + 2.15, { kind: 'fine', tint: 0.56 });
    });
    // Hanging temple lanterns on the stage corners
    for (const x of [-sw / 2 + 0.55, sw / 2 - 0.55]) {
      lantern(x, sd - 0.2, H - 0.55, 0.24, [1, 0.38, 0.22], 0.45);
    }
  });
  // Front gate lanterns
  for (const x of [-3.1, 3.1]) lantern(x, -D / 2 - 0.55, 3.35, 0.24, [1, 0.38, 0.22], 0.45);
}

// ---- Monumental Three-Tiered Cast-Iron/Bronze Incense Burner (香炉, 2.4 m tall)
export function incenseBurner(x, y) {
  within([x, y, 0], {}, () => {
    solid(-1.1, 1.1, -1.1, 1.1, 0, 2.4);
    contactAO(0, 0, 0, 1.65, 1.65, 0.46);
    // Stepped octagonal granite altar base
    tube('stone', [0, 0, 0], [0, 0, 0.18], 1.38, { r1: 1.32, sides: 8, tint: STONE_DARK, keep: true });
    tube('stone', [0, 0, 0.18], [0, 0, 0.34], 1.12, { r1: 1.06, sides: 8, tint: STONE_WARM, keep: true });
    // Three bowed bronze tripod feet
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * 6.283 + 0.52;
      tube('bronze', [Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0.34], [Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.92], 0.12, {
        r1: 0.09, sides: 10, tint: BRONZE_DARK, keep: true
      });
    }
    // Heavy cauldron belly + decorative ribs + twin ear handles
    tube('bronze', [0, 0, 0.78], [0, 0, 1.48], 0.58, {
      sides: fine ? 20 : 10, rows: fine ? 10 : 4, tint: BRONZE_DARK, keep: true,
      bulge: t => 0.48 + 0.22 * Math.sin(Math.PI * clamp(t * 1.1, 0, 1)) + (Math.abs(t - 0.85) < 0.06 ? 0.06 : 0)
    });
    for (const s of [-1, 1]) {
      beam([s * 0.66, 0, 1.25], [s * 0.78, 0, 1.56], 0.08, 0.08, { mat: 'bronze', tint: BRONZE_WARM, keep: true });
      beam([s * 0.78, 0, 1.56], [s * 0.58, 0, 1.62], 0.07, 0.07, { mat: 'bronze', tint: BRONZE_WARM, keep: true });
    }
    // Conical pale grey incense ash mound + glowing orange-red charcoal ember bed inside the cauldron
    tube('ash', [0, 0, 1.38], [0, 0, 1.54], 0.52, {
      r1: 0.16, sides: 16, rows: 3, tint: [0.84, 0.82, 0.77], keep: true,
      bulge: t => 0.52 * (1 - 0.68 * t * t)
    });
    tube('ember', [0, 0, 1.49], [0, 0, 1.55], 0.25, { r1: 0.12, sides: 12, tint: [1.15, 0.34, 0.08], keep: true });
    // Upright burning incense sticks clustered in the ash mound
    if (fine) {
      for (let i = 0; i < 15; i++) {
        const a = i * 2.1, rr = U(0.02, 0.30), dx = U(-0.045, 0.045), dy = U(-0.045, 0.045);
        const h = U(0.24, 0.40);
        tube('timber', [Math.cos(a) * rr, Math.sin(a) * rr, 1.48], [Math.cos(a) * rr + dx, Math.sin(a) * rr + dy, 1.48 + h], 0.005, { sides: 4, tint: [0.52, 0.35, 0.2] });
        tube('ember', [Math.cos(a) * rr + dx, Math.sin(a) * rr + dy, 1.48 + h], [Math.cos(a) * rr + dx, Math.sin(a) * rr + dy, 1.50 + h], 0.009, { sides: 5, tint: [1.2, 0.28, 0.05] });
      }
    }
    // Pierced octagonal upper smoke tier + miniature upturned bronze pagoda roof
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.283;
      beam([Math.cos(a) * 0.48, Math.sin(a) * 0.48, 1.46], [Math.cos(a) * 0.46, Math.sin(a) * 0.46, 2.02], 0.055, 0.055, { mat: 'bronze', up: UP, tint: BRONZE_DARK, keep: true });
    }
    tube('bronze', [0, 0, 1.98], [0, 0, 2.48], 0.82, {
      sides: 8, rows: 6, tint: BRONZE_DARK, keep: true,
      bulge: t => 0.82 * Math.pow(1 - t, 1.25) + 0.08 * Math.pow(1 - t, 4) + 0.06
    });
    tube('bronze', [0, 0, 2.45], [0, 0, 2.74], 0.09, {
      sides: 10, rows: 5, tint: BRONZE_WARM, keep: true,
      bulge: t => 0.08 * Math.sin(Math.PI * t) + 0.025
    });
    // Wooden kneeling pad & straw prayer cushion (拜垫) south of the burner
    kneelingPad(0, -2.15, 0);
  });
}

// ---- Bell Pavilion (West) & Drum Pavilion (East), 5.2 x 5.2 m
function pavilionShell(kind) {
  const half = 2.6, H1 = 2.45, H2 = 5.65;
  solid(-half - 0.9, half + 0.9, -half - 0.9, half + 0.9, H2, H2 + 0.4);
  const openSide = kind === 'bell' ? 1 : 3, bell = kind === 'bell';
  // Base brick podium with stone plinths and recessed timber doorways on four sides
  for (let q = 0; q < 4; q++) within([0, 0], { quarter: q }, () => {
    const y = -half;
    const hole = [[-0.75, 0.75, 0, 1.85]];
    wall('brick', -half, half, 0.55, H1, y, { holes: hole, tint: 0.92, shift: q * 5 });
    for (const [a, b] of [[-half - 0.04, -0.78], [0.78, half + 0.04]]) {
      stones(a, b, 0, 0.56, y - 0.06, 0.24, { long: 0.8, tint: STONE_DARK, grown: 0.35 });
    }
    // Stone doorway jambs, lintel, stepped threshold & deep recessed brick/timber vestibule (ZERO flat grey rectangle!)
    for (const x of [-0.82, 0.82]) block('stone', [x, y, 0.94], [0.18, 0.30, 1.88], { tint: STONE, r: 0.015, keep: true });
    block('stone', [0, y, 1.94], [1.9, 0.32, 0.22], { grain: 0, tint: STONE_WARM, r: 0.018, keep: true });
    block('stone', [0, y + 0.12, 0.06], [1.56, 0.44, 0.12], { grain: 0, tint: STONE_DARK, r: 0.015, keep: true });
    // Deep recessed side brick reveals, soffit & inner timber doorframe
    for (const sx of [-0.74, 0.74]) block('brick', [sx, y + 0.24, 0.96], [0.12, 0.40, 1.82], { tint: 0.62, keep: true });
    block('timber', [0, y + 0.24, 1.86], [1.46, 0.42, 0.06], { grain: 0, tint: WOOD.dark, keep: true });
    // Weathered dark-red wooden double doors (ajar on courtyard & south faces, closed on outer faces)
    const ajar = (q === openSide || q === 0);
    for (const s of [0, 1]) {
      const ang = ajar ? (s ? 1.5 : -1.5) : 0;
      within([s ? 0.68 : -0.68, y + (ajar ? -0.02 : 0.22), 0.12], { mirrored: !!s, angle: ang }, () => {
        boards(0, 0.67, 0, 0, 1.66, TEMPLE_RED_DARK, { w: 0.22, thick: 0.055, loose: 0 });
        for (const rz of [0.18, 0.85, 1.52]) beam([0, -0.035, rz], [0.67, -0.035, rz], 0.035, 0.075, { mat: 'timber', tint: WOOD.dark, keep: true });
        tube('bronze', [0.54, -0.03, 0.84], [0.54, -0.065, 0.84], 0.055, { sides: 10, tint: BRONZE_WARM, keep: true });
      });
    }
    // Upper stone cornice & red timber gallery + painted Qing beam frieze (彩画)
    block('stone', [0, y - 0.06, H1 + 0.06], [half * 2 + 0.24, 0.32, 0.16], { grain: 0, tint: STONE_WARM, r: 0.02, keep: true });
    for (const x of [-2.05, -0.72, 0.72, 2.05]) column(x, -2.05, H1 + 0.12, H2 + 0.15, 0.14);
    beam([-2.2, -2.05, H2 + 0.08], [2.2, -2.05, H2 + 0.08], 0.18, 0.22, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
    quad('caihua', [-2.05, -2.145, H2 - 0.22], [2.05, -2.145, H2 - 0.22], [2.05, -2.145, H2 - 0.02], [-2.05, -2.145, H2 - 0.02], [0, -1, 0], { u1: 2.0 });
    for (const x of [-1.4, 0, 1.4]) within([x, -2.05, H2 + 0.18], {}, () => dougong(0, 0, 0, { scale: 0.8 }));
    // Wooden upper balustrade
    for (const z of [H1 + 0.28, H1 + 0.98]) beam([-2.05, -2.05, z], [2.05, -2.05, z], 0.08, 0.08, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
    if (fine) {
      for (let i = 1; i < 16; i++) {
        const x = mix(-2.0, 2.0, i / 16);
        beam([x, -2.05, H1 + 0.28], [x, -2.05, H1 + 0.98], 0.028, 0.028, { mat: 'redwood', up: UP, tint: TEMPLE_RED });
      }
    }
  });
  // Upper deck floor + ceiling
  { const e = 2.15, up = H1 + 0.19, w = [['f', e - 0.62, e + 0.62, 1.78], [bell ? 'r' : 'l', e - 0.62, e + 0.62, 1.78]];
    dwelling(bell ? 'bell tower' : 'drum tower', -e, e, -e, e, 0.1, up - 0.1, H2 - up + 0.2, { door: w[0], side: bell ? -1 : 1, foot: 'back', seed: bell ? 241 : 242, mat: 'limeOld', tint: [0.8, 0.73, 0.64], tone: [0.8, 0.73, 0.64], wood: WOOD.dark.map(v => v * 1.3), shell: false, leaves: false, floorMat: 'pavers', rooms: ['store', 'x'], reachOut: 1.15,
      more1: { doors: w, lamps: 1, extra: () => spot(0, 0.9, 0.11, Math.PI, bell ? 'elder' : 'porter', 'sit') }, more2: { floorMat: null, sides: '', ceiling: false, lamps: 0, windows: [], room: () => { for (const [a, b, c, d] of [[-2.1, -2.1, 2.1, -2], [-2.1, 2, 2.1, 2.1], [-2.1, -2.1, -2, 2.1], [2, -2.1, 2.1, 2.1]]) bar(a, b, c, d, up, 0.9); if (bell) for (const x of [-0.95, 0.95]) bar(x - 0.1, -0.1, x + 0.1, 0.1, up, 2); if (bell) bar(-0.55, -0.55, 0.55, 0.55, up + 0.8, 1.5); else bar(-0.62, -0.6, 0.62, 0.6, up, 2.2); spot(bell ? 0.3 : -0.3, -1.2, up, 0, 'elder', 'stand'); hangLantern(bell ? 1.4 : -1.4, 1.2, H2 + 0.1, 0.7, 0.16, 0.8); } } });
    for (const q of [0, 1, 2, 3]) within([0, 0], { quarter: q }, () => block('board', [0, -2.17, up - 0.04], [4.4, 0.12, 0.1], { grain: 0, scale: 2, tint: WOOD.dark, keep: true })); }
  block('dark', [0, 0, H2 + 0.25], [4.0, 4.0, 0.06], { keep: true });

  // Double-tier upturned hipped tiled roofs + bronze finial + walking corner ridge beasts + hanging bronze eave bells
  hipped(3.55, 3.55, H1 + 0.02, 2.2, { lift: 0.46, cut: 0.44, tint: 0.72 });
  hipped(3.35, 3.35, H2 + 0.15, 2.55, { lift: 0.64, tint: 0.70 });
  tube('bronze', [0, 0, H2 + 2.65], [0, 0, H2 + 3.62], 0.18, {
    sides: 12, rows: 12, tint: BRONZE_WARM, keep: true,
    bulge: t => 0.05 + 0.16 * Math.max(0, Math.sin(t * 9.5)) * (1 - t * 0.68)
  });
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    ridgeBeasts([sx * 3.12, sy * 3.12, H2 + 0.62], [0, 0, H2 + 2.58], { count: 4, scale: 0.76, sag: 0.36 });
    eaveBell(sx * 3.18, sy * 3.18, H2 + 0.60, 0.85);
    eaveBell(sx * 3.38, sy * 3.38, H1 + 0.38, 0.78);
  }

  if (kind === 'bell') {
    // Heavy timber bell suspension frame
    for (const x of [-0.95, 0.95]) beam([x, 0, H1 + 0.18], [x, 0, H2 - 0.1], 0.18, 0.18, { mat: 'timber', up: UP, tint: WOOD.dark, keep: true });
    beam([-1.2, 0, H2 - 0.35], [1.2, 0, H2 - 0.35], 0.22, 0.24, { mat: 'timber', tint: WOOD.dark, keep: true });
    // Sculpted 1.15 m cast-bronze Temple Bell with flared skirt & horizontal ribs
    tube('bronze', [0, 0, H1 + 1.18], [0, 0, H1 + 2.38], 0.56, {
      sides: fine ? 24 : 12, rows: fine ? 14 : 6, tint: BRONZE_DARK, keep: true,
      bulge: t => {
        const bell = 0.56 * (1 - 0.34 * Math.pow(t, 0.72)) + (t < 0.1 ? 0.045 * (1 - t / 0.1) : 0);
        const rib = (Math.abs(t - 0.28) < 0.025 || Math.abs(t - 0.62) < 0.025) ? 0.025 : 0;
        return t > 0.92 ? 0.22 * (1 - (t - 0.92) / 0.08) + 0.04 : bell + rib;
      }
    });
    // Suspension loop
    tube('bronze', [0, 0, H1 + 2.36], [0, 0, H2 - 0.35], 0.075, { sides: 8, tint: BRONZE_WARM, keep: true });
    // Suspended horizontal striking log (撞木) hanging on two braided ropes
    tube('timber', [0, -1.75, H1 + 1.52], [0, -0.62, H1 + 1.52], 0.095, { sides: 10, tint: WOOD.plain, keep: true });
    for (const y of [-1.52, -0.85]) {
      tube('straw', [0, y, H1 + 1.55], [0, y, H2 - 0.35], 0.018, { sides: 6, tint: 0.9, keep: true });
    }
  } else {
    // Massive 1.25 m ceremonial Temple Drum on carved red timber stand
    for (const sx of [-0.58, 0.58]) {
      beam([sx, -0.58, H1 + 0.18], [sx, 0.58, H1 + 0.18], 0.12, 0.12, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
      beam([sx, -0.45, H1 + 0.22], [sx, -0.15, H1 + 1.55], 0.10, 0.10, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
      beam([sx, 0.45, H1 + 0.22], [sx, 0.15, H1 + 1.55], 0.10, 0.10, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
    }
    beam([-0.62, 0, H1 + 0.78], [0.62, 0, H1 + 0.78], 0.10, 0.10, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
    // Barrel body
    tube('redwood', [-0.52, 0, H1 + 1.72], [0.52, 0, H1 + 1.72], 0.62, {
      sides: fine ? 24 : 12, rows: 8, tint: TEMPLE_RED, keep: true,
      bulge: t => 0.58 + 0.12 * Math.sin(Math.PI * t)
    });
    // Stretched hide drumheads on both ends
    for (const sx of [-0.53, 0.53]) {
      tube('straw', [sx, 0, H1 + 1.72], [sx + Math.sign(sx) * 0.04, 0, H1 + 1.72], 0.57, { sides: fine ? 22 : 10, tint: [1.18, 1.06, 0.88], keep: true });
    }
  }
  // Hanging pavilion lantern
  lantern(0, -2.28, H2 - 0.55, 0.22, [1, 0.4, 0.22], 0.45);
}

export const bellPavilion = (x, y) => within([x, y], {}, () => pavilionShell('bell'));
export const drumPavilion = (x, y) => within([x, y], {}, () => pavilionShell('drum'));

// ---- Side Galleries (东西廊庑), 26.5 m long, opening toward courtyard (-y in local coords)
export function sideGallery(len = 26, bays = 10) {
  const D = 3.6, H = 3.55, z0 = 0.22;
  solid(0, len, D - 0.35, D, 0, H + 0.6);
  solid(0, len, -0.8, D + 0.5, H, H + 0.4);
  // Raised granite gallery floor & curb steps
  stones(0, len, 0, z0, -0.15, 0.36, { long: 1.05, tint: STONE_WARM });
  within([0, 0, z0], {}, () => paving(0.05, len - 0.05, 0.05, D - 0.25, { long: 0.9, wide: 0.55, tint: 0.88 }));
  // Back weathered ochre-red gallery wall + stone dado
  wall('templeWall', 0, len, 0.65, H, D - 0.18, { tint: TEMPLE_WALL, shift: len });
  stones(0, len, z0, 0.68, D - 0.26, 0.14, { long: 0.95, tint: STONE_DARK });
  // Front colonnade of tapered red columns + spandrel brackets (雀替) + lean-back bench rail (美人靠)
  for (let i = 0; i <= bays; i++) {
    const x = len * i / bays;
    column(x, 0.12, z0, H - 0.08, 0.15);
    if (i > 0) queti(x - 0.13, 0.12, H - 0.22, { dir: -1, w: 0.46, h: 0.34 });
    if (i < bays) queti(x + 0.13, 0.12, H - 0.22, { dir: 1, w: 0.46, h: 0.34 });
    beam([x, 0.12, H - 0.12], [x, D - 0.2, H - 0.12], 0.15, 0.18, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
    if (i < bays && i !== 4 && i !== 5) {
      const x0 = x + 0.18, x1 = len * (i + 1) / bays - 0.18;
      // Solid wooden seat plank & angled lean-back rest facing into the gallery walkway
      plank((x0 + x1) / 2, 0.24, z0 + 0.46, x1 - x0, 0.40, 0.055, TEMPLE_RED_DARK, { grain: 0, keep: true });
      for (const lx of [x0 + 0.12, x1 - 0.12]) {
        beam([lx, 0.22, z0], [lx, 0.22, z0 + 0.44], 0.07, 0.07, { mat: 'redwood', up: UP, tint: TEMPLE_RED_DARK, keep: true });
      }
      beam([x0, 0.02, z0 + 0.88], [x1, 0.02, z0 + 0.88], 0.07, 0.065, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
      if (fine) {
        for (let k = 1; k < 8; k++) {
          const bx = mix(x0, x1, k / 8);
          beam([bx, 0.08, z0 + 0.46], [bx, 0.02, z0 + 0.88], 0.026, 0.026, { mat: 'redwood', up: UP, tint: TEMPLE_RED });
        }
      }
    }
    if (i % 2 === 1 && i < bays) {
      lantern(x, -0.25, H - 0.68, 0.19, [1, 0.42, 0.22], 0.38);
    }
  }
  beam([-0.2, 0.12, H - 0.12], [len + 0.2, 0.12, H - 0.12], 0.18, 0.22, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
  for (let x = 0.8; x < len - 0.5; x += 1.65) dougong(x, 0.12, H - 0.02, { scale: 0.75 });

  hall('gallery of the shrines', 0.2, 0.2, len - 0.2, D - 0.3, z0, { high: 3, goals: [['one end', 1, 1.2], ['middle', len / 2, 1.2], ['other end', len - 1, 1.2]], lamps: [[len * 0.2, 1.6, 2.9, 0.7, 8], [len * 0.5, 1.6, 2.9, 0.7, 8], [len * 0.8, 1.6, 2.9, 0.7, 8]], spots: [[len * 0.2, 1.5, z0, 0, 'granny', 'stand'], [len * 0.5 + 0.5, 1.4, z0, 0, 'woman', 'stand']] });
  // Three Ornate Carved Temple Shrines (神龛) tucked cleanly inside against the back wall!
  for (const sx of [len * 0.20, len * 0.50, len * 0.80]) {
    within([sx, D - 0.74, z0], {}, () => {
      contactAO(0, 0.14, 0, 0.95, 0.45, 0.48);
      // Carved wooden altar base table with recessed legs & crimson apron panel
      plank(0, 0.14, 0.96, 1.56, 0.64, 0.065, TEMPLE_RED_DARK, { grain: 0, keep: true });
      for (const lx of [-0.66, 0.66]) for (const ly of [-0.12, 0.40]) {
        beam([lx, ly, 0], [lx, ly, 0.94], 0.085, 0.085, { mat: 'timber', up: UP, tint: WOOD.dark, keep: true });
      }
      block('timber', [0, 0.18, 0.48], [1.26, 0.46, 0.82], { grain: 0, r: 0.012, tint: [0.36, 0.26, 0.20], keep: true });
      cloth(-0.56, -0.07, 0.92, 1.12, 0.72, [0.30, 0.08, 0.06], { folds: 4 });
      // Carved Shrine Niche Cabinet (warm wood interior, miniature tablet, brass censer & candles)
      block('timber', [0, 0.42, 1.62], [1.28, 0.06, 1.24], { grain: 0, tint: [0.24, 0.18, 0.15], keep: true });
      for (const s of [-0.62, 0.62]) block('redwood', [s, 0.18, 1.62], [0.08, 0.52, 1.26], { tint: TEMPLE_RED_DARK, keep: true });
      // Carved top cornice + miniature overhanging shrine eaves
      block('redwood', [0, 0.14, 2.26], [1.52, 0.68, 0.10], { grain: 0, r: 0.014, tint: TEMPLE_RED, keep: true });
      block('stone', [0, 0.10, 2.38], [1.66, 0.78, 0.12], { grain: 0, r: 0.02, tint: 0.48, keep: true });
      block('stone', [0, 0.14, 2.50], [1.42, 0.32, 0.12], { grain: 0, r: 0.025, tint: 0.44, keep: true });
      // Pair of carved lattice shrine doors standing half ajar!
      for (const s of [0, 1]) {
        within([s ? 0.58 : -0.58, -0.06, 1.00], { mirrored: !!s, angle: s ? 0.95 : -1.08 }, () => {
          lattice(0, 0.56, 0, 1.18, 0, { wood: TEMPLE_RED, kind: 'grid', lit: false, foot: 0.34 });
        });
      }
      // Interior wooden spirit tablet on stepped plinth + small bronze censer + wax candles
      block('timber', [0, 0.28, 1.04], [0.32, 0.16, 0.10], { r: 0.01, tint: WOOD.dark, keep: true });
      block('redwood', [0, 0.30, 1.38], [0.18, 0.045, 0.58], { r: 0.01, tint: [0.52, 0.16, 0.12], keep: true });
      tube('bronze', [0, 0.04, 0.99], [0, 0.04, 1.18], 0.11, { r1: 0.13, sides: 10, tint: BRONZE_DARK, keep: true });
      for (const cx of [-0.34, 0.34]) {
        tube('bronze', [cx, 0.06, 0.99], [cx, 0.06, 1.15], 0.04, { r1: 0.025, sides: 8, tint: BRONZE_WARM });
        tube('cloth', [cx, 0.06, 1.15], [cx, 0.06, 1.32], 0.018, { sides: 6, tint: [0.62, 0.14, 0.10] });
      }
    });
  }

  // Curved gallery tiled roof (double-pitched over walkway)
  const half = D / 2 + 0.9, rise = 1.65, L = Math.hypot(half, rise);
  const roofAt = f => (u, s) => {
    const t = clamp(s / L, 0, 1);
    const y = -0.9 + t * half;
    return [u, f ? D - y : y, H + 0.18 + rise * (0.72 * t + 0.28 * t * t)];
  };
  for (const f of [0, 1]) tiled(roofAt(f), -0.35, len + 0.35, L, { tint: 0.74, slip: 0.015, moss: 0.5, rafters: 0.65 });
  ridge(-0.35, len + 0.35, D / 2, () => H + 0.18 + rise + 0.12, { kind: 'plain', tint: 0.54 });
}

// ---- Sculpted Seated Ceremonial Statue (City God or Temple Judge)
// Multi-part carved timber throne with armrests, pleated draped lower robe folds, sculpted shoulders,
// layered wide sleeves, jade belt & chest badge, bearded head, and official winged gauze cap (乌纱帽).
function statue(x, y, z, { scale = 1.0, role = 'judge', robeTint = [0.46, 0.24, 0.20], trimTint = [0.58, 0.46, 0.30], angle = 0 } = {}) {
  within([x, y, z], { angle }, () => {
    const s = scale;
    // Carved stepped wooden throne pedestal + carved armrests
    block('timber', [0, 0, 0.24 * s], [0.96 * s, 0.86 * s, 0.48 * s], { r: 0.022, tint: WOOD.dark, keep: true });
    block('redwood', [0, 0, 0.52 * s], [1.04 * s, 0.92 * s, 0.09 * s], { r: 0.016, tint: TEMPLE_RED_DARK, keep: true });
    for (const sx of [-0.44 * s, 0.44 * s]) {
      beam([sx, -0.32 * s, 0.55 * s], [sx, -0.32 * s, 1.08 * s], 0.07 * s, 0.07 * s, { mat: 'redwood', up: UP, tint: TEMPLE_RED_DARK, keep: true });
      beam([sx, 0.34 * s, 0.55 * s], [sx, 0.34 * s, 1.16 * s], 0.07 * s, 0.07 * s, { mat: 'redwood', up: UP, tint: TEMPLE_RED_DARK, keep: true });
      beam([sx, -0.36 * s, 1.08 * s], [sx, 0.36 * s, 1.12 * s], 0.09 * s, 0.07 * s, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
    }
    if (role === 'god') {
      block('redwood', [0, 0.37 * s, 1.44 * s], [1.10 * s, 0.11 * s, 1.72 * s], { r: 0.022, tint: TEMPLE_RED_DARK, keep: true });
      block('timber', [0, 0.35 * s, 2.34 * s], [1.32 * s, 0.18 * s, 0.18 * s], { grain: 0, r: 0.035, tint: trimTint, keep: true });
    }
    // Pleated draped lower robe & seated knees (sculpted organic drapery folds via skin!)
    skin('redwood', (a, b) => {
      const th = (b * 2 - 1) * Math.PI;
      const zH = mix(0.56 * s, 1.24 * s, a);
      const flare = mix(0.45 * s, 0.30 * s, a);
      const knees = Math.exp(-Math.pow((a - 0.52) / 0.28, 2)) * 0.12 * s * Math.max(0, -Math.cos(th));
      const pleats = 0.024 * s * Math.sin(th * 9) * (1 - a * 0.55);
      const rx = (flare + pleats) * Math.sin(th);
      const ry = -(flare * 0.88 + knees + pleats) * Math.cos(th) - 0.04 * s;
      return [rx, ry, zH];
    }, fine ? 8 : 4, fine ? 20 : 10, { uv: (a, b) => [b * 2.2, a * 1.4], tint: robeTint });
    // Sculpted upper torso + draped ceremonial shoulders + jade belt + embroidered rank badge (补子)
    tube('redwood', [0, 0.02 * s, 1.18 * s], [0, 0.04 * s, 1.70 * s], 0.31 * s, {
      r1: 0.23 * s, sides: fine ? 14 : 8, rows: 5, tint: robeTint, keep: true,
      bulge: t => s * (0.31 - 0.08 * t + 0.05 * Math.sin(Math.PI * t))
    });
    // Wide draped ceremonial sleeves curving naturally from shoulders forward to hands
    for (const sx of [-1, 1]) {
      tube('redwood', [sx * 0.25 * s, 0.04 * s, 1.62 * s], [sx * 0.31 * s, -0.22 * s, 1.18 * s], 0.12 * s, {
        r1: 0.19 * s, sides: fine ? 12 : 6, rows: 4, tint: robeTint, keep: true
      });
      // Draped inner cuff trim (uncapped hollow sleeve opening)
      tube('cloth', [sx * 0.31 * s, -0.22 * s, 1.18 * s], [sx * 0.29 * s, -0.29 * s, 1.14 * s], 0.15 * s, {
        r1: 0.12 * s, sides: 10, cap: false, tint: trimTint.map(v => v * 0.62), keep: true
      });
    }
    // Embroidered rank badge (补子), jade hoop belt (玉带), and ceremonial collar
    block('cloth', [0, -0.26 * s, 1.47 * s], [0.24 * s, 0.04 * s, 0.22 * s], { r: 0.012, tint: trimTint, keep: true });
    tube('bronze', [0, -0.02 * s, 1.20 * s], [0, -0.02 * s, 1.28 * s], 0.33 * s, { sides: 14, tint: trimTint, keep: true });
    tube('cloth', [0, 0.02 * s, 1.66 * s], [0, 0.02 * s, 1.74 * s], 0.20 * s, { r1: 0.16 * s, sides: 12, tint: [0.82, 0.78, 0.70], keep: true });

    // Sculpted wooden head (weathered pale aged wood/peeling pigment) + flowing layered beard
    const faceTint = [0.76, 0.69, 0.60];
    tube('timber', [0, 0.02 * s, 1.72 * s], [0, 0.01 * s, 2.04 * s], 0.135 * s, {
      sides: fine ? 14 : 8, rows: 6, tint: faceTint, keep: true,
      bulge: t => 0.135 * s * (0.64 + 0.40 * Math.sin(Math.PI * t))
    });
    if (role === 'god' || rnd() < 0.7) {
      tube('timber', [0, -0.11 * s, 1.76 * s], [0, -0.15 * s, 1.44 * s], 0.068 * s, {
        r1: 0.025 * s, sides: 8, tint: [0.16, 0.15, 0.14], keep: true
      });
    }
    // Ornate winged black official gauze cap (乌纱帽) + curved cap wings + bronze cap pin
    tube('dark', [0, 0.02 * s, 1.99 * s], [0, 0.04 * s, 2.26 * s], 0.155 * s, {
      r1: 0.125 * s, sides: 14, rows: 4, tint: [0.20, 0.18, 0.18], keep: true,
      bulge: t => 0.155 * s * (1 - 0.18 * t + (t > 0.55 ? 0.03 * Math.sin((t - 0.55) * 7) : 0))
    });
    for (const sx of [-1, 1]) {
      block('dark', [sx * 0.29 * s, 0.05 * s, 2.06 * s], [0.36 * s, 0.032 * s, 0.072 * s], {
        R: turn(0, 0, sx * -0.08), r: 0.014, tint: [0.22, 0.20, 0.20], keep: true
      });
    }
    if (role === 'god') {
      tube('bronze', [-0.18 * s, 0.02 * s, 2.05 * s], [0.18 * s, 0.02 * s, 2.05 * s], 0.014 * s, { sides: 6, tint: trimTint, keep: true });
      block('stone', [0, -0.35 * s, 1.45 * s], [0.105 * s, 0.026 * s, 0.48 * s], { r: 0.008, tint: [0.86, 0.89, 0.82], keep: true });
    } else {
      within([0.28 * s, -0.34 * s, 1.24 * s], { angle: 0.18 }, () => {
        block('paper', [-0.09 * s, 0, 0], [0.18 * s, 0.24 * s, 0.025 * s], { R: turn(0.25, 0.22, 0), tint: [0.88, 0.82, 0.70], keep: true });
        block('paper', [0.09 * s, 0, 0], [0.18 * s, 0.24 * s, 0.025 * s], { R: turn(0.25, -0.22, 0), tint: [0.88, 0.82, 0.70], keep: true });
      });
      tube('timber', [-0.30 * s, -0.30 * s, 1.18 * s], [-0.34 * s, -0.36 * s, 1.62 * s], 0.015 * s, { sides: 6, tint: WOOD.plain, keep: true });
      tube('dark', [-0.34 * s, -0.36 * s, 1.62 * s], [-0.35 * s, -0.37 * s, 1.70 * s], 0.02 * s, { r1: 0.004 * s, sides: 6, keep: true });
    }
  });
}

// ---- Giant Hanging Wooden Abacus (大算盘) over the Main Hall doorway
function giantAbacus(x, y, z) {
  within([x, y, z], {}, () => {
    const W = 3.1, H = 1.05, bars = 13;
    // Heavy dark lacquered frame + horizontal divider beam (梁)
    beam([-W / 2, 0, 0], [W / 2, 0, 0], 0.11, 0.11, { mat: 'timber', tint: WOOD.dark, keep: true });
    beam([-W / 2, 0, H], [W / 2, 0, H], 0.11, 0.11, { mat: 'timber', tint: WOOD.dark, keep: true });
    beam([-W / 2, 0, H * 0.67], [W / 2, 0, H * 0.67], 0.09, 0.08, { mat: 'timber', tint: WOOD.dark, keep: true });
    for (const sx of [-W / 2, W / 2]) beam([sx, 0, 0], [sx, 0, H], 0.11, 0.11, { mat: 'timber', up: UP, tint: WOOD.dark, keep: true });
    // Suspension iron chains
    for (const sx of [-W * 0.38, W * 0.38]) tube('iron', [sx, 0, H], [sx, 0, H + 0.55], 0.016, { sides: 6, keep: true });
    // Vertical rods + turned wooden counting beads (2 upper, 5 lower per rod)
    for (let i = 0; i < bars; i++) {
      const rx = mix(-W / 2 + 0.22, W / 2 - 0.22, i / (bars - 1));
      tube('timber', [rx, 0, 0.05], [rx, 0, H - 0.05], 0.015, { sides: 6, tint: WOOD.plain, keep: true });
      if (!fine) continue;
      const hiUp = (i % 3 === 0) ? 1 : 0;
      const loUp = (i * 2 + 1) % 4;
      // 2 upper heaven beads
      for (let b = 0; b < 2; b++) {
        const bz = (b < hiUp) ? H * 0.67 + 0.075 + b * 0.085 : H - 0.10 - (1 - b) * 0.085;
        tube('timber', [rx, 0, bz - 0.036], [rx, 0, bz + 0.036], 0.068, {
          sides: 10, rows: 3, tint: [0.85, 0.64, 0.42], bulge: t => 0.03 + 0.048 * Math.sin(Math.PI * t)
        });
      }
      // 5 lower earth beads
      for (let b = 0; b < 5; b++) {
        const bz = (b < loUp) ? H * 0.67 - 0.08 - b * 0.085 : 0.10 + (4 - b) * 0.085;
        tube('timber', [rx, 0, bz - 0.036], [rx, 0, bz + 0.036], 0.068, {
          sides: 10, rows: 3, tint: [0.85, 0.64, 0.42], bulge: t => 0.03 + 0.048 * Math.sin(Math.PI * t)
        });
      }
    }
  });
}

// ---- Wide Main Hall — Hall of the City God (城隍大殿, 20 x 12 m, ceiling 6 m) on Raised Sumeru Terrace
export function mainHall() {
  const W = 20, D = 12, H = 5.4, z0 = TERRACE_Z;
  const yFront = 8.4, yBack = yFront + D; // 8.4 to 20.4
  const tx0 = -11.8, tx1 = 11.8, ty0 = 6.2, ty1 = 21.6;

  // 1. Raised Sumeru Stone Terrace (须弥座) + perimeter carved stone balustrades
  sumeruBase(tx0, tx1, ty0, ty1, 0, z0);
  paving(tx0 + 0.15, tx1 - 0.15, ty0 + 0.15, ty1 - 0.15, { long: 1.0, wide: 0.6, tint: 0.9 });
  // Balustrade along terrace front (leaving openings for the 3 stairs: center -2.45..2.45, sides ±6.5..±8.9)
  balustrade([tx0 + 0.1, ty0 + 0.12], [-8.95, ty0 + 0.12], z0, { span: 1.45 });
  balustrade([-6.45, ty0 + 0.12], [-2.5, ty0 + 0.12], z0, { span: 1.4 });
  balustrade([2.5, ty0 + 0.12], [6.45, ty0 + 0.12], z0, { span: 1.4 });
  balustrade([8.95, ty0 + 0.12], [tx1 - 0.1, ty0 + 0.12], z0, { span: 1.45 });
  balustrade([tx0 + 0.12, ty0 + 0.12], [tx0 + 0.12, ty1 - 0.12], z0, { span: 1.65 });
  balustrade([tx1 - 0.12, ty0 + 0.12], [tx1 - 0.12, ty1 - 0.12], z0, { span: 1.65 });

  // 2. Three front stone staircases (y = 3.2 to 6.2) + Central Carved Dragon/Cloud Spirit Ramp (丹陛)
  const stair = (x0, x1) => {
    const steps = 8, run = 3.0 / steps, rise = z0 / steps;
    for (let i = 0; i < steps; i++) {
      const y = 3.2 + (i + 0.5) * run, z = (i + 1) * rise;
      block('stone', [(x0 + x1) / 2, y, z / 2], [x1 - x0, run + 0.04, z], { grain: 0, r: 0.018, seg: 0.4, rough: 0.005, tint: STONE_WARM.map(v => v * U(0.9, 1.02)), keep: true, skip: 'z-' });
    }
    // Sloped side cheek-walls (垂带)
    for (const sx of [x0 - 0.14, x1 + 0.14]) {
      const e = Math.atan2(z0, 3.0);
      block('stone', [sx, 4.7, z0 * 0.52], [0.28, Math.hypot(3.0, z0), 0.38], { R: turn(e, 0, 0), grain: 1, r: 0.02, tint: STONE, keep: true });
      block('stone', [sx, 3.16, 0.34], [0.30, 0.30, 0.68], { r: 0.022, tint: STONE_WARM, keep: true });
    }
  };
  stair(-8.8, -6.6);
  stair(6.6, 8.8);
  // Central monumental stair: left/right steps flanking the carved Dragon Spirit Ramp (-0.65..0.65)
  stair(-2.45, -0.68);
  stair(0.68, 2.45);
  // Backing stone ramp under the relief slab (recessed slightly so 3D carved relief stands proudly in grazing light)
  {
    const e = Math.atan2(z0, 3.0);
    block('stone', [0, 4.7, z0 * 0.44 - 0.09], [1.34, Math.hypot(3.0, z0), 0.40], { R: turn(e, 0, 0), grain: 1, r: 0.02, tint: STONE_DARK, keep: true });
    // True 3D carved low-relief Dragon & Swirling Clouds Spirit Ramp (丹陛)
    relief('stone', -0.62, 0.62, 0.14, z0 + 0.08, 0, (x, z, u, v) => {
      const edge = Math.min(u, 1 - u, v, 1 - v);
      const border = smooth(0.0, 0.06, edge) * (1 - smooth(0.06, 0.11, edge)) * 0.052;
      const spine = Math.exp(-Math.pow((x - 0.19 * Math.sin(v * 11.0)) / 0.14, 2)) * 0.068 * smooth(0.1, 0.25, v) * smooth(0.95, 0.78, v);
      const pearl = Math.exp(-(x * x + Math.pow((v - 0.84) * 2.4, 2)) / 0.028) * 0.072;
      const clouds = (0.5 + 0.5 * Math.sin(x * 16 + Math.cos(v * 18) * 2.2) * Math.cos(v * 15 - Math.abs(x) * 9)) * 0.036 * smooth(0.08, 0.18, edge);
      const waves = (0.5 + 0.5 * Math.sin(x * 24) * Math.sin(v * 40)) * 0.032 * (1 - smooth(0.08, 0.24, v));
      return 0.012 + border + spine + pearl + clouds + waves;
    }, { cell: 0.032, tint: STONE_WARM, slopeY: v => mix(3.22, 6.18, v) });
  }

  // 3. Light-blocking solids for Main Hall walls & roof (leaving central front doorway open!)
  solid(-W / 2, -2.1, yFront - 0.1, yFront + 0.25, z0, z0 + H);
  solid(2.1, W / 2, yFront - 0.1, yFront + 0.25, z0, z0 + H);
  solid(-W / 2, W / 2, yBack - 0.25, yBack + 0.1, z0, z0 + H);
  solid(-W / 2 - 0.1, -W / 2 + 0.25, yFront, yBack, z0, z0 + H);
  solid(W / 2 - 0.25, W / 2 + 0.1, yFront, yBack, z0, z0 + H);
  solid(-W / 2 - 1.5, W / 2 + 1.5, yFront - 1.5, yBack + 1.5, z0 + H + 0.1, z0 + H + 0.6);

  // 4. Exterior & Interior Columns (6 front portico columns, 6 back, 4 side, plus 4 soaring interior columns!)
  const frontCols = [-W / 2 + 0.2, -6.2, -2.35, 2.35, 6.2, W / 2 - 0.2];
  for (const x of frontCols) {
    column(x, yFront - 1.15, z0, z0 + H - 0.15, 0.22); // Outer portico colonnade
    column(x, yFront, z0, z0 + H - 0.05, 0.21);         // Front wall frame columns
    column(x, yBack, z0, z0 + H - 0.05, 0.21);          // Back wall frame columns
  }
  for (const y of [yFront + 4, yFront + 8]) {
    for (const x of [-W / 2 + 0.2, W / 2 - 0.2]) column(x, y, z0, z0 + H - 0.05, 0.21);
  }
  // Four soaring interior golden-ratio temple pillars (金柱) supporting the upper roof truss!
  for (const x of [-6.2, -2.35, 2.35, 6.2]) {
    for (const y of [yFront + 4.2, yFront + 8.6]) {
      column(x, y, z0, z0 + H + 1.35, 0.24, { tint: TEMPLE_RED_DARK });
    }
  }

  // Front portico architrave + painted Qing beam frieze (彩画) + continuous multi-tier dougong bracket frieze
  beam([-W / 2 - 0.3, yFront - 1.15, z0 + H - 0.18], [W / 2 + 0.3, yFront - 1.15, z0 + H - 0.18], 0.26, 0.30, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
  quad('caihua',
    [-W / 2 + 0.2, yFront - 1.29, z0 + H - 0.56], [W / 2 - 0.2, yFront - 1.29, z0 + H - 0.56],
    [W / 2 - 0.2, yFront - 1.29, z0 + H - 0.24], [-W / 2 + 0.2, yFront - 1.29, z0 + H - 0.24],
    [0, -1, 0], { u1: 7.5 });
  beam([-W / 2 + 0.1, yFront - 1.15, z0 + H - 0.58], [W / 2 - 0.1, yFront - 1.15, z0 + H - 0.58], 0.16, 0.12, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
  for (let x = -W / 2 + 0.4; x <= W / 2 - 0.3; x += 1.48) {
    dougong(x, yFront - 1.15, z0 + H - 0.02, { scale: 1.0 });
  }
  // Portico tie-beams linking outer columns back to front wall
  for (const x of frontCols) {
    beam([x, yFront - 1.15, z0 + H - 0.22], [x, yFront, z0 + H - 0.22], 0.20, 0.24, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
  }

  // 5. Front Wall: Tall 3.3 m Open Central Doors + Flanking Carved Lattice Window Bays!
  // Central doorway (-2.1 to +2.1, z0 to z0+3.35) is WIDE OPEN into the Main Hall!
  wall('templeWall', -2.35, 2.35, z0 + 3.35, z0 + H, yFront, { tint: TEMPLE_WALL, shift: 11 });
  // Tall heavy double temple doors swung wide open inside the doorway
  for (const s of [0, 1]) {
    within([s ? 2.05 : -2.05, yFront + 0.12, z0], { mirrored: !!s, angle: s ? 1.25 : -1.32 }, () => {
      boards(0, 2.02, 0, 0.04, 3.28, TEMPLE_RED, { w: 0.28, thick: 0.08, loose: 0 });
      for (const z of [0.25, 1.65, 3.1]) beam([0, -0.05, z], [2.02, -0.05, z], 0.05, 0.11, { mat: 'redwood', tint: TEMPLE_RED_DARK, keep: true });
      if (fine) {
        for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
          tube('bronze', [0.24 + c * 0.30, -0.04, 0.55 + r * 0.52], [0.24 + c * 0.30, -0.085, 0.55 + r * 0.52], 0.028, { sides: 8, tint: BRONZE_WARM });
        }
      }
      tube('bronze', [1.68, -0.04, 1.56], [1.68, -0.09, 1.56], 0.09, { sides: 12, tint: BRONZE_WARM, keep: true });
    });
  }
  // Flanking front bays: carved lattice partition doors/windows (letting shafts of light inside!)
  for (const [a, b] of [[-6.0, -2.55], [2.55, 6.0]]) {
    stones(a, b, z0, z0 + 0.92, yFront - 0.04, 0.24, { long: 0.9, tint: STONE_DARK });
    wall('templeWall', a, b, z0 + 3.6, z0 + H, yFront, { tint: TEMPLE_WALL, shift: a });
    for (let k = 0; k < 4; k++) {
      const lx0 = mix(a + 0.04, b - 0.04, k / 4), lx1 = mix(a + 0.04, b - 0.04, (k + 1) / 4);
      lattice(lx0, lx1 - 0.02, z0 + 0.94, z0 + 3.55, yFront + 0.04, { wood: TEMPLE_RED_DARK, kind: 'steps', lit: false, foot: 0.18 });
    }
  }
  // Outer front bays: solid weathered temple walls with stone dado & deeply recessed framed lattice windows
  for (const [a, b] of [[-W / 2 + 0.2, -6.4], [6.4, W / 2 - 0.2]]) {
    const wx = (a + b) / 2;
    stones(a, b, z0, z0 + 0.92, yFront - 0.04, 0.24, { long: 0.9, tint: STONE_DARK });
    wall('templeWall', a, b, z0 + 0.92, z0 + H, yFront, { holes: [[wx - 0.9, wx + 0.9, z0 + 2.0, z0 + 3.5]], tint: TEMPLE_WALL, shift: a * 2 });
    // Projecting carved granite sill, wooden jambs & lintel, deep shadow reveal, and inset lattice screen
    block('stone', [wx, yFront - 0.06, z0 + 1.94], [2.04, 0.28, 0.13], { grain: 0, r: 0.014, tint: STONE_WARM, keep: true });
    block('redwood', [wx, yFront + 0.04, z0 + 3.54], [1.96, 0.24, 0.12], { grain: 0, r: 0.012, tint: TEMPLE_RED_DARK, keep: true });
    for (const sx of [wx - 0.93, wx + 0.93]) {
      block('redwood', [sx, yFront + 0.04, z0 + 2.75], [0.11, 0.24, 1.56], { r: 0.01, tint: TEMPLE_RED_DARK, keep: true });
    }
    lattice(wx - 0.88, wx + 0.88, z0 + 2.01, z0 + 3.49, yFront + 0.14, { wood: TEMPLE_RED_DARK, kind: 'grid', lit: false, foot: 0 });
  }

  // Side walls (both exterior & interior faces!) & back wall (with dark back doorway behind the altar)
  for (const s of [0, 1]) {
    const sx = s ? W / 2 - 0.15 : -W / 2 + 0.15;
    // Exterior face
    within([sx, s ? yFront : yBack], { quarter: s ? 1 : -1 }, () => {
      wall('templeWall', 0, D, z0 + 0.7, z0 + H, 0, { tint: TEMPLE_WALL, shift: 31 + s * 17 });
      stones(0, D, z0, z0 + 0.72, -0.05, 0.18, { long: 1.0, tint: STONE_DARK });
    });
    // Interior face
    within([sx + (s ? -0.24 : 0.24), s ? yBack : yFront], { quarter: s ? -1 : 1 }, () => {
      wall('limeOld', 0, D, z0, z0 + H, 0, { tint: [0.82, 0.75, 0.66], shift: 51 + s * 13, wave: 0 });
    });
  }
  // Back wall (interior face looking -y, exterior face looking +y, dark back door behind altar at x = -0.9..0.9)
  wall('limeOld', -W / 2 + 0.2, W / 2 - 0.2, z0, z0 + H, yBack - 0.24, { holes: [[-0.85, 0.85, z0, z0 + 2.55]], tint: [0.80, 0.73, 0.64], shift: 77, wave: 0 });
  within([W / 2, yBack], { quarter: 2 }, () => {
    wall('templeWall', 0, W, z0 + 0.7, z0 + H, 0, { holes: [[W / 2 - 0.85, W / 2 + 0.85, z0, z0 + 2.55]], tint: TEMPLE_WALL, shift: 83 });
    stones(0, W, z0, z0 + 0.72, -0.05, 0.18, { long: 1.0, tint: STONE_DARK });
  });
  // the inner face of the front wall, the frame and the two leaves of the back door, and the steps behind it
  within([W / 2 - 0.2, yFront + 0.24], { quarter: 2 }, () => wall('limeOld', 0, W - 0.4, z0, z0 + H, 0, { holes: [[1.45 - 0.05, 2.2 + 1.05, z0 + 2, z0 + 3.5], [3.85, 7.3, z0 + 0.92, z0 + 3.58], [7.75, 11.85, z0, z0 + 3.35], [12.3, 15.75, z0 + 0.92, z0 + 3.58], [16.35, 18.2, z0 + 2, z0 + 3.5]], tint: [0.80, 0.73, 0.64], shift: 91, wave: 0 }));
  for (const s of [-1, 1]) { block('redwood', [s * 0.86, yBack - 0.12, z0 + 1.28], [0.12, 0.34, 2.56], { tint: TEMPLE_RED_DARK, keep: true }); within([s * 0.8, yBack + 0.1, z0], { mirrored: s > 0, angle: 1.45 * s }, () => within([0, 0], {}, () => boards(0, 0.78, 0, 0.03, 2.45, TEMPLE_RED, { w: 0.2, thick: 0.05, loose: 0 }))); } block('redwood', [0, yBack - 0.12, z0 + 2.6], [1.9, 0.34, 0.14], { grain: 0, tint: TEMPLE_RED_DARK, keep: true });
  for (let i = 0; i < 6; i++) block('stone', [0, ty1 + 0.17 + i * 0.3, z0 * (6 - i) / 14], [2.2, 0.34, z0 * (6 - i) / 7], { grain: 0, r: 0.018, tint: STONE_WARM, keep: true });
  hall('hall of the City God', -W / 2 + 0.3, yFront + 0.25, W / 2 - 0.3, yBack - 0.25, z0, { high: 6, goals: [['before the altar', 0, 11.5], ['west judges', -7, 14], ['east judges', 7, 14], ['behind the altar', 0, 19.85]], lamps: [[0, 14.6, z0 + 2.4, 1.1, 11], [-4.2, 11.2, z0 + 4, 1, 11], [4.2, 11.2, z0 + 4, 1, 11]], spots: [[-1.25, 13.9, z0, 0, 'woman', 'stand'], [1.25, 13.7, z0, 0, 'clerk', 'stand'], [4.6, 13.2, z0, -1.2, 'elder', 'stand'], [-5, 10, z0, 1, 'granny', 'stand']] });

  // 6. Exposed Interior Tailiang Timber Roof Truss (抬梁式) overhead!
  for (const x of [-6.2, -2.35, 2.35, 6.2]) {
    // Primary massive tie-beam (大梁) spanning front to back
    beam([x, yFront, z0 + H - 0.12], [x, yBack, z0 + H - 0.12], 0.28, 0.34, { mat: 'timber', tint: WOOD.dark, keep: true });
    // Second stepped beam (二梁) + king posts (瓜柱)
    beam([x, yFront + 2.2, z0 + H + 0.95], [x, yBack - 2.2, z0 + H + 0.95], 0.24, 0.28, { mat: 'timber', tint: WOOD.dark, keep: true });
    for (const y of [yFront + 2.4, yBack - 2.4]) beam([x, y, z0 + H - 0.02], [x, y, z0 + H + 0.98], 0.18, 0.18, { mat: 'redwood', up: UP, tint: TEMPLE_RED_DARK, keep: true });
    // Third top collar beam (三梁) + central king post
    beam([x, yFront + 4.4, z0 + H + 1.85], [x, yBack - 4.4, z0 + H + 1.85], 0.20, 0.22, { mat: 'timber', tint: WOOD.dark, keep: true });
    beam([x, (yFront + yBack) / 2, z0 + H + 1.85], [x, (yFront + yBack) / 2, z0 + H + 2.7], 0.16, 0.16, { mat: 'redwood', up: UP, tint: TEMPLE_RED_DARK, keep: true });
  }
  // Longitudinal purlins running east-west under the roof slope
  for (const [py, pz] of [[yFront + 0.5, z0 + H + 0.2], [yFront + 2.6, z0 + H + 1.2], [yFront + 4.8, z0 + H + 2.1], [(yFront + yBack) / 2, z0 + H + 2.75], [yBack - 4.8, z0 + H + 2.1], [yBack - 2.6, z0 + H + 1.2], [yBack - 0.5, z0 + H + 0.2]]) {
    beam([-W / 2, py, pz], [W / 2, py, pz], 0.18, 0.18, { mat: 'timber', tint: WOOD.dark, keep: true });
  }

  // 7. Grand Double-Eave Hipped Roof (重檐歇山顶): lower skirt eave + sealed clerestory + monumental upper roof
  const cy = (yFront + yBack) / 2;
  // Interior dark-timber ceiling boards sealing the ring between outer walls and upper clerestory + upper roof (ZERO sky leaks!)
  block('board', [0, yFront + 0.75, z0 + H + 0.08], [W + 0.4, 2.2, 0.10], { grain: 0, scale: 2, tint: [0.42, 0.35, 0.30], keep: true, even: true });
  block('board', [0, yBack - 0.75, z0 + H + 0.08], [W + 0.4, 2.2, 0.10], { grain: 0, scale: 2, tint: [0.42, 0.35, 0.30], keep: true, even: true });
  block('board', [-W / 2 + 0.85, cy, z0 + H + 0.08], [2.4, D + 0.4, 0.10], { grain: 1, scale: 2, tint: [0.42, 0.35, 0.30], keep: true, even: true });
  block('board', [W / 2 - 0.85, cy, z0 + H + 0.08], [2.4, D + 0.4, 0.10], { grain: 1, scale: 2, tint: [0.42, 0.35, 0.30], keep: true, even: true });
  // Full dark-timber vertical clerestory inner wall box + pitched upper ceiling closing ALL sky gaps cleanly!
  {
    const uw = W - 2.1, ud = D - 1.5, uz = z0 + H + 1.15;
    // Four vertical wooden clerestory walls from z0+H down to upper roof base (seals the 1m gap!)
    block('board', [0, cy - ud / 2, z0 + H + 1.35], [uw + 0.4, 0.16, 2.95], { grain: 0, scale: 2, tint: [0.34, 0.27, 0.23], keep: true, even: true });
    block('board', [0, cy + ud / 2, z0 + H + 1.35], [uw + 0.4, 0.16, 2.95], { grain: 0, scale: 2, tint: [0.34, 0.27, 0.23], keep: true, even: true });
    block('board', [-uw / 2, cy, z0 + H + 1.55], [0.16, ud + 0.4, 3.45], { grain: 1, scale: 2, tint: [0.34, 0.27, 0.23], keep: true, even: true });
    block('board', [uw / 2, cy, z0 + H + 1.55], [0.16, ud + 0.4, 3.45], { grain: 1, scale: 2, tint: [0.34, 0.27, 0.23], keep: true, even: true });
    // Pitched dark-timber ceiling boarding inside the upper vault above the tailiang beams
    block('board', [0, cy - ud * 0.25, uz + 2.05], [uw + 0.6, ud * 0.62, 0.10], { R: turn(0.42, 0, 0), grain: 0, scale: 2, tint: [0.36, 0.29, 0.24], keep: true, even: true });
    block('board', [0, cy + ud * 0.25, uz + 2.05], [uw + 0.6, ud * 0.62, 0.10], { R: turn(-0.42, 0, 0), grain: 0, scale: 2, tint: [0.36, 0.29, 0.24], keep: true, even: true });
  }
  within([0, cy], {}, () => {
    // Lower skirt eave projecting around all four sides (cut open at 0.36 for upper clerestory)
    hipped(W / 2 + 1.85, D / 2 + 2.35, z0 + H - 0.05, 3.6, { lift: 0.65, flat: W / 2 - 2.4, cut: 0.36, tint: 0.72 });
    // Upper recessed clerestory frieze box + painted Qing beam band (彩画) + upper dougong brackets
    const uw = W - 2.2, ud = D - 1.6, uz = z0 + H + 1.15;
    prism('templeWall', -uw / 2, uw / 2, -ud / 2, ud / 2, z0 + H - 0.05, uz + 1.48, { tint: TEMPLE_RED_DARK, shift: 19 });
    quad('caihua',
      [-uw / 2 + 0.1, -ud / 2 - 0.025, uz + 0.56], [uw / 2 - 0.1, -ud / 2 - 0.025, uz + 0.56],
      [uw / 2 - 0.1, -ud / 2 - 0.025, uz + 1.14], [-uw / 2 + 0.1, -ud / 2 - 0.025, uz + 1.14],
      [0, -1, 0], { u1: 7.0 });
    for (let x = -uw / 2 + 0.8; x <= uw / 2 - 0.7; x += 1.6) {
      dougong(x, -ud / 2 - 0.02, uz + 1.2, { scale: 0.82 });
    }
    // Towering main upper sweeping roof + ornamented ridge + Chiwen dragon-tail finials + walking ridge beasts + bronze eave bells
    hipped(uw / 2 + 1.75, ud / 2 + 1.75, uz + 1.38, 3.75, { lift: 0.78, flat: uw / 2 - 2.2, tint: 0.68 });
    const rHalf = uw / 2 - 2.2;
    ridge(-rHalf, rHalf, 0, () => uz + 5.22, { kind: 'fine', tint: 0.52 });
    chiwen(-rHalf, 0, uz + 5.18, { dir: -1, scale: 1.15 });
    chiwen(rHalf, 0, uz + 5.18, { dir: 1, scale: 1.15 });
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      ridgeBeasts([sx * (uw / 2 + 1.50), sy * (ud / 2 + 1.50), uz + 1.94], [sx * rHalf, 0, uz + 5.02], { count: 5, scale: 0.90, sag: 0.42 });
      eaveBell(sx * (uw / 2 + 1.58), sy * (ud / 2 + 1.58), uz + 1.94, 1.0);
      eaveBell(sx * (W / 2 + 1.65), sy * (D / 2 + 2.15), z0 + H + 0.44, 0.92);
    }
  });

  // 8. Interior Furnishings: Stone Tile Grid, Giant Abacus, High Altar, City God Statue, Ten Seated Judges, Offering Table!
  // Crisp interior dressed stone flagstones inside the Main Hall (dry, darkened slightly by age & incense smoke)
  for (let gx = -9.2; gx < 9.2; gx += 1.15) {
    for (let gy = yFront + 0.3; gy < yBack - 0.3; gy += 1.15) {
      const k = U(0.68, 0.84);
      block('stone', [gx + 0.57, gy + 0.57, z0 + 0.004], [1.13, 1.13, 0.025], {
        grain: 1, r: 0.008, seg: 0.6, tint: STONE_DARK.map(v => v * k), skip: 'z-', keep: true, even: true
      });
    }
  }
  // Giant Hanging Wooden Abacus mounted right above the inside of the main entrance!
  giantAbacus(0, yFront + 0.36, z0 + 3.55);

  // High Central Altar Dais (1.2 m high) & carved canopy backdrop screen
  const ay = yBack - 2.15;
  block('timber', [0, ay, z0 + 0.55], [4.6, 2.4, 1.10], { grain: 0, r: 0.02, tint: WOOD.dark, keep: true });
  block('redwood', [0, ay, z0 + 1.14], [4.85, 2.6, 0.12], { grain: 0, r: 0.02, tint: TEMPLE_RED, keep: true });
  // Altar canopy frame (4 posts + carved header + valances)
  for (const sx of [-2.15, 2.15]) for (const sy of [ay - 1.05, ay + 1.05]) {
    beam([sx, sy, z0 + 1.18], [sx, sy, z0 + 4.95], 0.14, 0.14, { mat: 'redwood', up: UP, tint: TEMPLE_RED_DARK, keep: true });
  }
  beam([-2.3, ay - 1.05, z0 + 4.88], [2.3, ay - 1.05, z0 + 4.88], 0.18, 0.24, { mat: 'redwood', tint: TEMPLE_RED, keep: true });
  // Carved backdrop screen panel behind the City God
  block('timber', [0, ay + 1.08, z0 + 2.95], [4.1, 0.08, 3.5], { grain: 0, tint: [0.20, 0.15, 0.12], keep: true });
  // Deep burgundy ceremonial silk banners with wooden rollers & clean non-overlapping gold trim bars
  for (const bx of [-1.78, 1.18]) {
    cloth(bx, ay - 0.98, z0 + 4.72, 0.60, 2.85, [0.30, 0.075, 0.06], { folds: 3 });
    tube('timber', [bx - 0.04, ay - 0.98, z0 + 4.73], [bx + 0.64, ay - 0.98, z0 + 4.73], 0.030, { sides: 8, tint: WOOD.dark, keep: true });
    tube('timber', [bx - 0.04, ay - 0.98, z0 + 1.86], [bx + 0.64, ay - 0.98, z0 + 1.86], 0.028, { sides: 8, tint: [0.58, 0.44, 0.20], keep: true });
  }
  // Draped upper valance across altar canopy (cleanly in front of vertical banners)
  cloth(-1.95, ay - 1.08, z0 + 4.76, 3.9, 0.44, [0.32, 0.08, 0.065], { folds: 7 });

  // Seated City God Statue (2.6 m tall!) atop the high central altar
  statue(0, ay + 0.1, z0 + 1.18, { scale: 1.16, role: 'god', robeTint: [0.52, 0.16, 0.12], trimTint: [0.68, 0.52, 0.26] });

  // Ten Seated Temple Judges (5 on West platform, 5 on East platform, facing inward!)
  const judgeRobes = [[0.20, 0.26, 0.32], [0.40, 0.18, 0.15], [0.22, 0.30, 0.22], [0.34, 0.26, 0.20], [0.26, 0.22, 0.30]];
  for (const side of [-1, 1]) {
    const px = side * (W / 2 - 1.15);
    block('timber', [px, yFront + 6.0, z0 + 0.24], [1.65, 9.4, 0.48], { grain: 1, r: 0.015, tint: WOOD.dark, keep: true });
    for (let i = 0; i < 5; i++) {
      const jy = yFront + 2.15 + i * 1.92;
      chance(side * 100 + i, 91);
      statue(px + side * 0.15, jy, z0 + 0.48, {
        scale: 0.78, role: 'judge', robeTint: judgeRobes[i],
        angle: side < 0 ? -Math.PI / 2 : Math.PI / 2
      });
    }
  }

  // Long Carved Offering Table in front of the High Altar
  const oy = ay - 2.45;
  block('timber', [0, oy, z0 + 0.52], [3.6, 0.88, 1.04], { grain: 0, r: 0.018, tint: WOOD.dark, keep: true });
  plank(0, oy, z0 + 1.06, 3.85, 1.02, 0.07, TEMPLE_RED_DARK, { grain: 0, keep: true });
  // Deep pleated embroidered altar skirt (桌围) with clean carved wooden gold-ochre top/bottom valance rails (zero z-clipping!)
  cloth(-1.68, oy - 0.51, z0 + 1.00, 3.36, 0.86, [0.28, 0.07, 0.055], { folds: 7 });
  block('timber', [0, oy - 0.55, z0 + 0.99], [3.42, 0.04, 0.07], { grain: 0, r: 0.008, tint: [0.58, 0.44, 0.20], keep: true });
  block('timber', [0, oy - 0.55, z0 + 0.14], [3.38, 0.035, 0.055], { grain: 0, r: 0.008, tint: [0.52, 0.39, 0.18], keep: true });
  // Central bronze ash censer + ONE SINGLE BURNING INCENSE STICK with glowing red tip (32_temple_night!)
  tube('bronze', [0, oy, z0 + 1.09], [0, oy, z0 + 1.38], 0.22, {
    sides: 16, rows: 5, tint: BRONZE_WARM, keep: true,
    bulge: t => 0.18 + 0.07 * Math.sin(Math.PI * t)
  });
  tube('timber', [0, oy, z0 + 1.34], [0.02, oy - 0.01, z0 + 1.72], 0.006, { sides: 5, tint: [0.55, 0.36, 0.22], keep: true });
  tube('ember', [0.02, oy - 0.01, z0 + 1.71], [0.02, oy - 0.01, z0 + 1.755], 0.018, { sides: 8, tint: [1.0, 0.18, 0.04], keep: true });
  // Tall bronze candlesticks + wax candles with glowing tips
  for (const sx of [-1.28, 1.28]) {
    tube('bronze', [sx, oy, z0 + 1.09], [sx, oy, z0 + 1.56], 0.09, {
      sides: 10, rows: 6, tint: BRONZE_WARM, keep: true,
      bulge: t => t < 0.15 ? 0.12 : t > 0.85 ? 0.10 : 0.032 + 0.02 * Math.sin(t * 14)
    });
    tube('cloth', [sx, oy, z0 + 1.56], [sx, oy, z0 + 1.88], 0.032, { sides: 8, tint: [0.58, 0.12, 0.09], keep: true });
    tube('glow', [sx, oy, z0 + 1.88], [sx, oy, z0 + 1.98], 0.022, { r1: 0.004, sides: 8, tint: [1, 0.82, 0.45], keep: true });
  }

  // Three kneeling cushions (蒲团) in front of the offering table + soft Pass 3 contact-shadow grounding pads
  contactAO(0, oy, z0, 2.15, 0.75, 0.45);
  for (const sx of [-1.25, 0, 1.25]) {
    contactAO(sx, oy - 1.35, z0, 0.52, 0.42, 0.42);
    block('timber', [sx, oy - 1.35, z0 + 0.05], [0.76, 0.56, 0.10], { r: 0.015, tint: WOOD.dark, keep: true });
    tube('straw', [sx, oy - 1.35, z0 + 0.10], [sx, oy - 1.35, z0 + 0.22], 0.27, { r1: 0.25, sides: 14, tint: [0.85, 0.72, 0.48], keep: true });
  }
  // Carved wooden spandrel brackets (雀替), hero gilded Main Hall Plaque (城隍大殿), and gilded vertical couplets (楹联)
  for (const sx of [-2.35, 2.35]) {
    queti(sx - 0.18, yFront - 1.15, z0 + H - 0.30, { dir: -1, w: 0.62, h: 0.42 });
    queti(sx + 0.18, yFront - 1.15, z0 + H - 0.30, { dir: 1, w: 0.62, h: 0.42 });
    block('timber', [sx, yFront - 1.38, z0 + 2.65], [0.30, 0.06, 2.62], { grain: 2, r: 0.014, tint: WOOD.dark, keep: true });
    // Authentic traditional right-to-left couplet reading order: east (+2.35) = 上联, west (-2.35) = 下联
    quad(sx > 0 ? 'coupletR' : 'coupletL',
      [sx - 0.125, yFront - 1.416, z0 + 1.40], [sx + 0.125, yFront - 1.416, z0 + 1.40],
      [sx + 0.125, yFront - 1.416, z0 + 3.90], [sx - 0.125, yFront - 1.416, z0 + 3.90],
      [0, -1, 0], { tint: 1 });
  }
  // Monumental carved dark-lacquer & gold horizontal temple plaque (匾额: 城隍大殿), tilted slightly downward toward courtyard
  {
    const pz = z0 + H - 1.16, py = yFront - 1.34, pw = 2.96, ph = 1.04, tilt = 0.18;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const pt = (dx, dz, dy = 0) => [dx, py + dy * ct + dz * st, pz - dy * st + dz * ct];
    // Carved dark wood backing & raised antique-gold border molding
    block('timber', [0, py + 0.055, pz], [pw + 0.18, 0.11, ph + 0.18], { R: turn(-tilt, 0, 0), grain: 0, r: 0.022, tint: WOOD.dark, keep: true });
    for (const sz of [-ph / 2 - 0.04, ph / 2 + 0.04]) {
      block('bronze', pt(0, sz, -0.01), [pw + 0.12, 0.045, 0.06], { R: turn(-tilt, 0, 0), grain: 0, r: 0.012, tint: [0.85, 0.68, 0.34], keep: true });
    }
    for (const sx of [-pw / 2 - 0.04, pw / 2 + 0.04]) {
      block('bronze', pt(sx, 0, -0.01), [0.06, 0.045, ph + 0.12], { R: turn(-tilt, 0, 0), r: 0.012, tint: [0.85, 0.68, 0.34], keep: true });
    }
    // Iron suspension brackets linking plaque back to portico architrave
    for (const sx of [-pw * 0.34, pw * 0.34]) {
      tube('iron', [sx, py + 0.08, pz + ph * 0.45], [sx, yFront - 1.15, z0 + H - 0.25], 0.016, { sides: 6, keep: true });
    }
    // Crisp gilded calligraphy plaque face
    const nrm = [0, -ct, -st];
    quad('plaqueHall',
      pt(-pw / 2, -ph / 2, -0.008), pt(pw / 2, -ph / 2, -0.008),
      pt(pw / 2, ph / 2, -0.008), pt(-pw / 2, ph / 2, -0.008),
      nrm, { tint: 1 });
  }

  // Hanging interior & portico temple lanterns (symmetrically framing the gilded plaque)
  for (const x of [-4.0, 4.0]) lantern(x, yFront - 1.55, z0 + H - 1.18, 0.26, [1, 0.36, 0.2], 0.55);
  for (const x of [-4.2, 4.2]) lantern(x, yFront + 2.8, z0 + H - 1.25, 0.24, [1, 0.55, 0.28], 0.75);
}

// ---- Perimeter Temple Compound Walls (weathered ochre-red plaster with architectural pilasters & black tile coping)
export function templeWallSegment(len, high = 3.5, { shift = 0, both = true } = {}) {
  prism('templeWall', 0, len, 0, 0.34, 0.45, high, { tint: TEMPLE_WALL, shift, sides: both ? 'fblr' : 'f' });
  stones(0, len, 0, 0.48, -0.05, 0.22, { long: 1.0, tint: STONE_DARK, grown: 0.55 });
  if (both) within([len, 0.34], { quarter: 2 }, () => stones(0, len, 0, 0.48, -0.05, 0.14, { long: 1.0, tint: STONE_DARK, grown: 0.55 }));
  // Architectural masonry pilasters (壁柱) every 6.5 m breaking up long blank wall expanses!
  for (let x = 3.2; x < len - 2.0; x += 6.5) {
    block('templeWall', [x, 0.17, high * 0.52], [0.46, 0.48, high - 0.1], { r: 0.015, tint: TEMPLE_WALL.map(v => v * 0.94), keep: true });
    block('stone', [x, 0.17, 0.25], [0.54, 0.54, 0.50], { r: 0.02, tint: STONE_DARK, keep: true });
  }
  const s = Math.hypot(0.46, 0.30);
  for (const d of [-1, 1]) tiled((u, v) => [u, 0.17 + d * 0.46 * (1 - v / s), high + 0.28 * v / s], -0.06, len + 0.06, s, { tint: 0.72, rafters: 0, slip: 0.04 });
  block('stone', [len / 2, 0.17, high + 0.37], [len + 0.12, 0.20, 0.14], { grain: 0, r: 0.03, tint: 0.5, keep: true });
}

// ---- the city wall in the east, with the East Gate and its tower: here one sees it from inside the town
const wallFrame = make => within([39, 0, 0], { quarter: -1 }, make);
export const eastWall = () => wallFrame(() => cityWallAndArch({ plaque: false }));
export const eastTower = () => wallFrame(() => gateTowerBuilding({ plaque: false }));
export const eastStair = () => wallFrame(() => rampartStair());
export const eastWalk = () => wallFrame(() => wallWalk(-34, 40));

export { cypress, bambooClump, cauldron, stele, stoneLantern, streetWall, paving, earth, lampPost, jarOn, bench };
