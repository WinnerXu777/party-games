// The pieces of a house, and house(), which puts them together from a list. A piece is 2 m wide; a ground floor is 3.4 m high, an upper floor 2.2 m.
// Everything that makes two houses differ is a setting: see house() at the end and the lists in plan.js.
import { U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn, times, within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth, chance, fine, COLS } from './kit.js';
export const G = 3.4, UP = 2.2, BAY = 2;
const up = [0, 1, 0], by3 = (t, k) => (t.length ? t.map(v => v * k) : [t * k, t * k, t * k]);
const STONE = [0.95, 0.92, 0.87], DARK = [0.5, 0.5, 0.52];

// ---- small helpers
export const plank = (x, y, z, w, d, h, wood, o = {}) => block('board', [x, y, z], [w, d, h], { scale: 2, col: COLS[Math.floor(rnd() * 7)], tint: by3(wood, U(0.85, 1.15)), r: 0.004, ...o });
/** a row of upright boards from x0 to x1 */
export function boards(x0, x1, y, z0, z1, wood, { w = 0.21, thick = 0.03, loose = 0.004, keep = true } = {}) {
  const n = Math.max(1, Math.round((x1 - x0) / w)), b = (x1 - x0) / n; if (!fine) { rnd(); block('board', [(x0 + x1) / 2, y, (z0 + z1) / 2], [x1 - x0, thick, z1 - z0], { scale: 2, tint: by3(wood, 0.9), keep, even: true }); return; }
  for (let i = 0; i < n; i++) plank(x0 + (i + 0.5) * b, y + U(-1, 1) * loose, (z0 + z1) / 2, b - 0.006, thick, z1 - z0, wood);
}
/** cut stones side by side */
export function stones(x0, x1, z0, z1, y, deep, { long = 0.75, tint = STONE, rough = 0.004, grown = 0 } = {}) {
  const n = Math.max(1, Math.round((x1 - x0) / long)), e = [0]; for (let i = 0; i < n; i++) e.push(e[i] + U(0.7, 1.35)); for (let i = 0; i < n; i++) { const a = mix(x0, x1, e[i] / e[n]), b = mix(x0, x1, e[i + 1] / e[n]), k = U(0.78, 1.05); block('stone', [(a + b) / 2, y + deep / 2 + U(-0.006, 0.006), (z0 + z1) / 2], [b - a - 0.008, deep, z1 - z0 - 0.006], { grain: 0, r: 0.016, seg: 0.35, tint: by3(tint, k), rough, scale: 1.1, skip: 'y+', keep: true, even: true }); if (rnd() < grown) tuft(U(a, b), y - 0.01, z1, U(0.06, 0.18), 7); }
}
/** four walls of one box, with the picture going round by height */
export function prism(mat, x0, x1, y0, y1, z0, z1, { tint = 1, sides = 'fblr', shift = 0 } = {}) {
  const o = { tint, wave: 0 }; if (sides.includes('f')) wall(mat, x0, x1, z0, z1, y0, { ...o, shift }); if (sides.includes('b')) within([x1, y1], { quarter: 2 }, () => wall(mat, 0, x1 - x0, z0, z1, 0, { ...o, shift: shift + 3.1 }));
  if (sides.includes('l')) within([x0, y1], { quarter: -1 }, () => wall(mat, 0, y1 - y0, z0, z1, 0, { ...o, shift: shift + 5.3 })); if (sides.includes('r')) within([x1, y0], { quarter: 1 }, () => wall(mat, 0, y1 - y0, z0, z1, 0, { ...o, shift: shift + 7.7 }));
}
/** one leaf of lattice with paper behind it. kind: steps, grid, long */
export function lattice(x0, x1, z0, z1, y, { wood = 1, kind = 'steps', lit = false, foot = 0.24 } = {}) {
  const s = 0.045, sill = z0 + (z1 - z0) * foot, a = x0 + s, b = x1 - s, lo = foot ? sill + s / 2 : z0 + s, hi = z1 - s, t = { r: 0.004, tint: wood }, bar = { r: 0, tint: by3(wood, 0.9) }, paper = lit ? 'lamp' : 'paper';
  block(paper, [(a + b) / 2, y + 0.022, (lo + hi) / 2], [b - a, 0.004, hi - lo], { r: 0, tint: fine ? 1 : [0.62, 0.58, 0.52], keep: true, even: true, skip: 'x-x+z-z+' }); if (foot) block('board', [(x0 + x1) / 2, y + 0.008, (z0 + sill) / 2], [x1 - x0 - s, 0.016, sill - z0], { scale: 2, col: COLS[1], tint: by3(wood, 0.95), keep: true, skip: 'y+' });
  for (const x of [x0 + s / 2, x1 - s / 2]) beam([x, y, z0], [x, y, z1], s, 0.045, { ...t, up, keep: true }); for (const z of [z0 + s / 2, z1 - s / 2, ...(foot ? [sill] : [])]) beam([a, y, z], [b, y, z], 0.04, s, { ...t, keep: true }); if (!fine) return;
  const w = b - a, H = hi - lo, h = (p, q, z) => beam([p, y + 0.004, z], [q, y + 0.004, z], 0.014, 0.013, bar), v = (x, p, q) => beam([x, y + 0.004, p], [x, y + 0.004, q], 0.013, 0.014, { ...bar, up });
  if (kind === 'grid') { const n = Math.max(2, Math.round(w / 0.1)), m = Math.max(3, Math.round(H / 0.13)); for (let i = 1; i < n; i++) v(a + w * i / n, lo, hi); for (let i = 1; i < m; i++) h(a, b, lo + H * i / m); }
  else if (kind === 'long') { const n = Math.max(3, Math.round(w / 0.065)); for (let i = 1; i < n; i++) v(a + w * i / n, lo, hi); for (const k of [0.06, 0.12, 0.47, 0.53, 0.88, 0.94]) h(a, b, lo + H * k); }
  else { const d = Math.min(w, H) * 0.17; for (const i of [1, 2]) { const e = d * i; for (const x of [a + e, b - e]) v(x, lo + e, hi - e); for (const z of [lo + e, hi - e]) h(a + e, b - e, z); } for (const [p, q] of [[lo, lo + 2 * d], [hi - 2 * d, hi]]) v((a + b) / 2, p, q); for (const k of [0.3, 0.5, 0.7]) for (const [p, q] of [[a, a + 2 * d], [b - 2 * d, b]]) h(p, q, lo + H * k); }
}
const frame = (a, b, c, d, y, wood, { sill = true, w = 0.11 } = {}) => { for (const x of [a, b]) beam([x, y, c], [x, y, d], 0.14, w, { up, tint: wood, keep: true, rough: 0.003 }); beam([a - 0.12, y - 0.01, d + 0.03], [b + 0.12, y - 0.01, d + 0.03], 0.16, 0.12, { tint: wood, keep: true, rough: 0.004 }); if (sill) beam([a - 0.09, y - 0.03, c - 0.02], [b + 0.09, y - 0.03, c - 0.02], 0.2, 0.08, { tint: wood, keep: true, rough: 0.004 }); };
const step = (x0, x1, h = 0.13) => { stones(x0, x1, 0, h, -0.38, 0.42, { long: x1 - x0, rough: 0.006 }); };
export function lantern(x, y, z, r = 0.17, tint = [1, 1, 1], drop = 0.25) {
  tube('iron', [x, y, z + r * 1.1], [x, y, z + r + drop], 0.006, { sides: 4, cap: false }); tube('glow', [x, y, z - r * 0.95], [x, y, z + r * 0.95], r, { sides: 14, rows: 8, bulge: t => r * (0.45 + 0.55 * Math.sqrt(Math.max(0, 1 - (t * 2 - 1) ** 4))), tint, open: 1, keep: true }); for (const s of [-1, 1]) tube('iron', [x, y, z + s * r * 0.92], [x, y, z + s * r * 1.12], r * 0.5, { sides: 10 });
  if (fine) for (let i = 0; i < 5; i++) tube('cloth', [x + U(-0.01, 0.01), y + U(-0.01, 0.01), z - r * 1.1], [x + U(-0.02, 0.02), y, z - r * 1.1 - 0.16], 0.005, { sides: 3, cap: false, tint: [0.5, 0.08, 0.05] });
}

// ---- what can stand in a bay of the ground floor. h: the house (its material, wood, foot height)
const infill = (h, holes = [], foot = h.foot) => { const cutFoot = holes.find(q => q[2] < foot); wall(h.wall, 0, BAY, foot, G, 0.03, { holes, tint: h.tone, shift: h.shift }); for (const [a, b] of cutFoot ? [[0, cutFoot[0]], [cutFoot[1], BAY]] : [[0, BAY]]) if (foot && b - a > 0.05) { if (foot > 0.4) { stones(a, b, 0, 0.3, -0.03, 0.12, { grown: h.age * 0.5 }); stones(a, b, 0.3, foot, -0.02, 0.1); } else stones(a, b, 0, foot, -0.03, 0.12, { grown: h.age * 0.5 }); } };
export const GROUND = {
  blank: h => infill(h),
  door(h) { const q = [0.52, 1.48, 0, 2.2]; infill(h, [q]); frame(q[0], q[1], 0, q[3], 0.02, h.wood, { sill: false }); boards(q[0] + 0.05, q[1] - 0.05, 0.09, 0.1, q[3], by3(h.wood, 0.95), { w: 0.18 }); for (const z of [0.5, 1.7]) plank(1, 0.07, z, q[1] - q[0] - 0.14, 0.03, 0.1, h.wood, { grain: 0 }); tube('iron', [1.32, 0.07, 1.1], [1.32, 0.03, 1.1], 0.035, { sides: 8 }); step(0.45, 1.55); },
  gate(h) { // a double door in a stone frame, with studs and rings
    const q = [0.2, 1.8, 0, 2.55]; infill(h, [q]); for (const x of [0.11, 1.89]) block('stone', [x, 0.02, 1.25], [0.2, 0.2, 2.5], { tint: STONE, r: 0.012, rough: 0.003, seg: 0.5, keep: true }); block('stone', [1, 0.0, 2.66], [2, 0.26, 0.28], { grain: 0, tint: STONE, r: 0.015, rough: 0.003, seg: 0.5, keep: true }); for (const [z, o] of [[2.84, 0.1], [2.9, 0.16]]) block('stone', [1, -0.02, z], [2 + o, 0.3 + o, 0.06], { grain: 0, tint: STONE, keep: true }); step(0.05, 1.95, 0.16);
    for (const s of [0, 1]) within([s ? 1.8 : 0.2, 0, 0], { mirrored: !!s }, () => { boards(0.02, 0.795, 0.1, 0.14, 2.52, h.door, { w: 0.26, thick: 0.05, loose: 0 }); if (fine) for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) tube('iron', [0.1 + j * 0.15, 0.08, 0.3 + i * 0.4], [0.1 + j * 0.15, 0.05, 0.3 + i * 0.4], 0.02, { sides: 6, tint: 1.2 }); tube('iron', [0.66, 0.08, 1.15], [0.66, 0.045, 1.15], 0.06, { sides: 10 }); if (fine) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, b = (i + 1) / 12 * 6.283; tube('iron', [0.66 + 0.055 * Math.sin(a), 0.035, 1.08 + 0.055 * Math.cos(a)], [0.66 + 0.055 * Math.sin(b), 0.035, 1.08 + 0.055 * Math.cos(b)], 0.007, { sides: 5, cap: false, tint: 1.6 }); } });
  },
  window(h) { const q = [0.42, 1.58, 1.0, 2.4]; infill(h, [q]); if (h.wall === 'brick') { for (const [a, b, c, d, y] of [[0.3, 1.7, 0.88, 1.0, -0.05], [0.32, 1.68, 2.4, 2.56, -0.03]]) block('stone', [(a + b) / 2, y + 0.1, (c + d) / 2], [b - a, 0.2, d - c], { grain: 0, tint: STONE, keep: true, rough: 0.003 }); } else frame(q[0], q[1], q[2], q[3], 0.02, h.wood); lattice(q[0] + 0.05, 0.997, q[2] + 0.02, q[3], 0.07, { wood: h.leaf, kind: h.lattice, lit: h.lit }); lattice(1.003, q[1] - 0.05, q[2] + 0.02, q[3], 0.072, { wood: h.leaf, kind: h.lattice, lit: h.lit }); },
  bars(h) { const q = [0.6, 1.4, 1.35, 2.15]; infill(h, [q]); frame(q[0], q[1], q[2], q[3], 0.02, h.wood); for (let i = 1; i < 6; i++) tube('timber', [q[0] + 0.8 * i / 6, 0.05, q[2]], [q[0] + 0.8 * i / 6, 0.05, q[3]], 0.02, { sides: 7, tint: h.wood }); block(h.lit ? 'lamp' : 'dark', [1, 0.12, 1.75], [0.8, 0.02, 0.8], { keep: true }); },
  boards(h) { // a shop that is shut: a sill, boards that are put in one by one, a lattice band above
    stones(0, BAY, 0, 0.16, -0.1, 0.2, { long: 1 }); beam([0, 0.03, 0.21], [BAY, 0.03, 0.21], 0.16, 0.1, { tint: h.wood, keep: true }); boards(0.08, 1.92, 0.05, 0.26, 2.55, h.wood, { w: 0.2, loose: 0.008 }); beam([0, 0.02, 2.61], [BAY, 0.02, 2.61], 0.15, 0.13, { tint: h.wood, keep: true, rough: 0.003 }); for (const i of [0, 1, 2]) lattice(0.09 + i * 0.61, 0.69 + i * 0.61, 2.68, 3.3, 0.06, { wood: h.leaf, kind: 'grid', lit: h.lit, foot: 0 });
    plank(1, 0.015, 1.35, 1.9, 0.05, 0.09, h.wood, { grain: 0, keep: true });
  },
  leaves(h) { // four tall lattice doors side by side
    stones(0, BAY, 0, 0.16, -0.12, 0.22, { long: 1 }); beam([0, 0.03, 0.2], [BAY, 0.03, 0.2], 0.14, 0.09, { tint: h.wood, keep: true }); for (let i = 0; i < 4; i++) lattice(0.09 + i * 0.455, 0.54 + i * 0.455, 0.25, 2.62, 0.05, { wood: h.leaf, kind: h.lattice, lit: h.lit, foot: 0.36 }); beam([0, 0.02, 2.68], [BAY, 0.02, 2.68], 0.14, 0.11, { tint: h.wood, keep: true }); for (const i of [0, 1]) lattice(0.09 + i * 0.91, 1.0 + i * 0.91, 2.74, 3.3, 0.06, { wood: h.leaf, kind: 'grid', lit: h.lit, foot: 0 });
  },
  shop(h, i) { // open for business: a room of its own behind it, a counter and shelves with goods
    stones(0, BAY, 0, 0.16, -0.1, 0.2, { long: 1 }); beam([0, 0.02, 2.61], [BAY, 0.02, 2.61], 0.15, 0.13, { tint: h.wood, keep: true }); for (const k of [0, 1, 2]) lattice(0.09 + k * 0.61, 0.69 + k * 0.61, 2.68, 3.3, 0.06, { wood: h.leaf, kind: 'grid', lit: true, foot: 0 }); const D = 2.4, w = by3(h.wood, 0.8);
    block('dark', [1, D + 0.03, 1.5], [1.9, 0.02, 3], { keep: true }); for (const x of [0.045, 1.955]) block('dark', [x, D / 2 + 0.02, 1.5], [0.01, D, 3], { keep: true }); block('board', [1, D / 2, 0.13], [1.9, D, 0.06], { grain: 1, scale: 2, tint: w, keep: true, even: true }); within([0, 0], {}, () => { boards(0.05, 1.95, D, 0.16, 2.9, w, { w: 0.24 }); within([0, 0], { quarter: 1 }, () => boards(0, D, -0.08, 0.16, 2.9, w, { w: 0.24 })); within([BAY, D], { quarter: -1 }, () => boards(0, D, -0.08, 0.16, 2.9, w, { w: 0.24 })); block('board', [1, D / 2, 2.92], [1.9, D, 0.04], { grain: 1, scale: 2, tint: by3(w, 0.7), keep: true, even: true }); });
    block('board', [1.0, 0.55, 0.62], [1.5, 0.42, 0.9], { grain: 0, scale: 2, col: COLS[4], tint: h.wood, keep: true }); plank(1.0, 0.53, 1.1, 1.62, 0.54, 0.05, by3(h.wood, 1.2), { grain: 0, keep: true }); for (const z of [0.95, 1.5, 2.05]) plank(1, D - 0.18, z, 1.86, 0.3, 0.035, h.wood, { grain: 0, keep: true }); goods(h.trade, D);
    for (let k = 0; k < 3; k++) plank(0.13 + k * 0.035, 0.02 - k * 0.035, 1.38, 0.2, 0.03, 2.3, h.wood); lantern(1, 0.9, 2.45, 0.14, [1, 0.85, 0.6], 0.25);
  },
  hatch(h) { const q = [0.3, 1.7, 0.95, 2.1]; infill(h, [q]); frame(q[0], q[1], q[2], q[3], 0.02, h.wood); plank(1, -0.12, 0.96, 1.6, 0.42, 0.05, by3(h.wood, 1.1), { grain: 0, keep: true }); block('dark', [1, 0.16, 1.5], [1.5, 0.02, 1.3], { keep: true }); const R = turn(-1.05, 0, 0); block('board', [1, -0.42, 2.34], [1.38, 0.03, 1.0], { R, scale: 2, tint: h.wood, keep: true }); for (const x of [0.4, 1.6]) beam([x, -0.78, 2.08], [x, -0.02, 1.35], 0.025, 0.025, { tint: h.wood }); for (let i = 0; i < 4; i++) jar(0.5 + i * 0.33, -0.13, 0.985, U(0.35, 0.55), i); }
};
/** jars, bowls, cloth, paper: what lies on the shelves tells the trade */
const JAR = [[0.62, 0.42, 0.26], [0.34, 0.2, 0.13], [0.72, 0.74, 0.68], [0.3, 0.36, 0.34]];
export function jar(x, y, z, s, k = 0) { const c = JAR[k % 4].map(v => v * U(0.8, 1.1)), h = 0.5 * s; tube('pot', [x, y, z], [x, y, z + h], 0.2 * s, { sides: 12, rows: 9, bulge: t => s * (0.12 + 0.1 * Math.sin(Math.min(1, t * 1.15) * 2.7) - (t > 0.86 ? 0.02 : 0) + (t > 0.94 ? 0.02 : 0)), tint: c, keep: s > 0.8 }); tube('cloth', [x, y, z + h], [x, y, z + h + 0.03 * s], 0.13 * s, { sides: 10, tint: [0.5, 0.12, 0.09], keep: s > 0.8 }); }
function goods(trade, D) {
  for (const z of [0.97, 1.52, 2.07]) for (let i = 0; i < 6; i++) { const x = 0.28 + i * 0.29; if (trade === 'cloth') block('cloth', [x, D - 0.18, z + 0.14], [0.24, 0.22, 0.28], { r: 0.03, tint: [[0.12, 0.2, 0.42], [0.55, 0.12, 0.1], [0.8, 0.74, 0.6], [0.2, 0.35, 0.3], [0.55, 0.42, 0.16]][Math.floor(rnd() * 5)] }); else if (trade === 'lanterns') tube('glow', [x, D - 0.18, z + 0.02], [x, D - 0.18, z + 0.32], 0.12, { sides: 10, rows: 6, bulge: t => 0.13 * Math.sqrt(Math.max(0.1, 1 - (t * 2 - 1) ** 4)), tint: [[1, 0.4, 0.3], [1, 0.9, 0.7], [0.9, 0.75, 0.4]][i % 3].map(v => v * 0.5) }); else if (trade === 'baskets') tube('straw', [x, D - 0.18, z], [x, D - 0.18, z + U(0.14, 0.26)], 0.13, { r1: 0.15, sides: 10, tint: U(0.7, 1.1) }); else jar(x, D - 0.18, z, U(0.42, 0.62), Math.floor(rnd() * 4)); }
  for (let i = 0; i < 3; i++) { const x = 0.5 + i * 0.45; if (trade === 'cloth') block('cloth', [x, 0.55, 1.17], [0.36, 0.3, 0.09], { r: 0.03, tint: [[0.12, 0.2, 0.42], [0.75, 0.7, 0.58], [0.5, 0.12, 0.1]][i] }); else if (trade === 'baskets') tube('straw', [x, 0.55, 1.13], [x, 0.55, 1.2], 0.15, { r1: 0.19, sides: 12, tint: 1 }); else jar(x, 0.55, 1.13, 0.4, i); }
}

// ---- what can stand in a bay of the upper floor; z starts at its floor
const infillUp = (h, holes = []) => wall(h.wallUp, 0, BAY, 0, UP, 0.03, { holes, tint: h.tone, shift: h.shift });
export const UPPER = {
  blank: h => infillUp(h),
  window(h) { const q = [0.5, 1.5, 0.5, 1.7]; infillUp(h, [q]); if (h.wallUp === 'brick') for (const [a, b, c, d] of [[0.4, 1.6, 0.4, 0.5], [0.42, 1.58, 1.7, 1.82]]) block('stone', [1, 0.06, (c + d) / 2], [b - a, 0.2, d - c], { grain: 0, tint: STONE, keep: true }); else frame(q[0], q[1], q[2], q[3], 0.02, h.wood, { w: 0.08 }); lattice(q[0] + 0.03, 0.997, q[2] + 0.02, q[3], 0.07, { wood: h.leaf, kind: h.lattice, lit: h.lit, foot: 0 }); lattice(1.003, q[1] - 0.03, q[2] + 0.02, q[3], 0.07, { wood: h.leaf, kind: h.lattice, lit: h.lit, foot: 0 }); },
  shutters(h) { const q = [0.6, 1.4, 0.55, 1.65]; infillUp(h, [q]); frame(q[0], q[1], q[2], q[3], 0.02, h.wood, { w: 0.08 }); const a = rnd() < 0.5 ? 0.9 : 0; if (a) { block(h.lit ? 'lamp' : 'dark', [1, 0.12, 1.1], [0.8, 0.02, 1.1], { keep: true }); for (const s of [0, 1]) within([s ? 1.4 : 0.6, -0.02, 0], { mirrored: !!s, angle: 0 }, () => within([0, 0, 0], { angle: -2.2 }, () => boards(0, 0.4, 0, 0.57, 1.64, h.leaf, { w: 0.13 }))); } else boards(0.62, 1.38, 0.06, 0.57, 1.64, h.leaf, { w: 0.19 }); },
  planks(h) { boards(0.05, 1.95, 0.04, 0.05, UP - 0.1, h.wood, { w: 0.19, loose: 0.007 }); },
  band(h) { boards(0.05, 1.95, 0.05, 0.05, 0.75, h.wood, { w: 0.24 }); beam([0, 0.02, 0.8], [BAY, 0.02, 0.8], 0.14, 0.08, { tint: h.wood, keep: true }); for (let i = 0; i < 3; i++) lattice(0.09 + i * 0.61, 0.69 + i * 0.61, 0.85, 2.0, 0.05, { wood: h.leaf, kind: h.lattice, lit: h.lit, foot: 0 }); },
  balcony(h) { UPPER.band(h); const y = -0.62, w = h.wood; beam([0, y, 0.92], [BAY, y, 0.92], 0.09, 0.07, { tint: w, keep: true }); beam([0, y, 0.12], [BAY, y, 0.12], 0.06, 0.06, { tint: w, keep: true }); beam([0, y, 0.7], [BAY, y, 0.7], 0.04, 0.045, { tint: w }); for (let i = 1; i < 14; i++) { const x = i / 7; beam([x, y, 0.12], [x, y, 0.7], 0.022, 0.03, { up, tint: w }); } if (!fine) block('board', [1, y, 0.42], [2, 0.01, 0.56], { tint: by3(w, 0.55), keep: true, even: true }); beam([0.02, y, -0.12], [0.02, y, UP - 0.1], 0.1, 0.1, { up, tint: w, keep: true }); block('board', [1, y / 2, -0.03], [BAY, -y + 0.12, 0.06], { grain: 0, scale: 2, tint: w, keep: true }); for (const x of [0.05, 1.05]) beam([x, 0, -0.12], [x, y - 0.12, -0.12], 0.1, 0.13, { tint: w, keep: true }); }
};

// ---- roof parts
export function ridge(x0, x1, y, zAt, { kind = 'plain', tint = 0.62 } = {}) {
  const n = Math.max(2, Math.round((x1 - x0) / 0.8)), bend = x => zAt(x) + (kind === 'plain' ? 0.06 : 0.22) * Math.abs((x - (x0 + x1) / 2) / ((x1 - x0) / 2)) ** 5, run = (w, h, o, t, r = 0.01) => { for (let i = 0; i < n; i++) { const a = mix(x0, x1, i / n), b = mix(x0, x1, (i + 1) / n); beam([a, y, bend(a) + o], [b + 0.004, y, bend(b) + o], w, h, { mat: 'stone', r, tint: t, keep: true, even: true, skip: i && i < n - 1 ? 'z-z+' : '' }); } };
  run(0.3, 0.16, 0.04, by3([1, 1, 1.02], tint)); if (kind === 'plain') { run(0.15, 0.07, 0.15, by3([1, 1, 1.02], tint * 0.75)); return; }
  run(0.2, 0.05, 0.145, 0.42); run(0.1, 0.16, 0.24, 0.72); run(0.22, 0.05, 0.345, 0.42); run(0.13, 0.08, 0.41, 0.6, 0.03);
  for (const s of [0, 1]) { const e = s ? x1 : x0, d = s ? 1 : -1; for (let i = 0; i < 4; i++) block('stone', [e + d * (0.03 + 0.1 * i), y, bend(e) + 0.36 + 0.02 * i + 0.025 * i * i], [0.2, 0.12 - 0.016 * i, 0.15 - 0.02 * i], { R: turn(0, -d * 0.26 * i, 0), r: 0.025, tint: 0.5, keep: true }); }
}
/** a little roof that leans on a wall; y runs out to -out, from z at the wall down to z - drop */
export function pent(x0, x1, z, { out = 1.05, drop = 0.5, wood = 1, props = true, tint = 0.8 } = {}) {
  const L = Math.hypot(out, drop), P = (u, s) => [u, -out + s * out / L, z - drop + s * drop / L + 0.02 * Math.sin((u - x0) * 1.3) - 0.02]; tiled(P, x0, x1, L, { tint, rafters: L - 0.08 }); block('stone', [(x0 + x1) / 2, -0.03, z + 0.09], [x1 - x0, 0.16, 0.12], { grain: 0, tint: 0.6, keep: true });
  const f = -out + 0.24, h = z - drop + 0.24 * drop / out - 0.14; beam([x0, f, h], [x1, f, h], 0.09, 0.12, { tint: wood, keep: true }); if (props) for (let x = x0 + 0.05; x <= x1 + 0.01; x += BAY) { const q = Math.min(x, x1 - 0.05); beam([q, 0.02, h - 0.02], [q, f - 0.12, h - 0.02], 0.08, 0.1, { tint: wood, keep: true }); beam([q, 0, h - 0.62], [q, f + 0.06, h - 0.06], 0.07, 0.08, { tint: wood, keep: true }); } solid(x0, x1, -out, 0, z - drop, z - drop + 0.1);
}
/** the white gable that stands higher than the roof and goes down in steps, or in one round wave. In the frame of a side wall: x runs along the depth */
export function firewall(D, H, top, kind, { tone, front = 0.62, foot = 0.6, shift = 0, mat = 'lime' } = {}) {
  const T = 0.32, L = D + 2 * front, line = (x0, x1, z) => { // the little roof on one step
    for (const [o, h] of [[0.05, 0.02], [0.1, 0.08]]) block('stone', [(x0 + x1) / 2, T / 2, z + h], [x1 - x0 + 2 * o, T + 2 * o, 0.058], { grain: 0, tint: STONE, keep: true, even: true }); const c = T / 2, e = 0.38, a = x0 - 0.2, b = x1 + 0.2, s = Math.hypot(e, 0.24); for (const d of [-1, 1]) tiled((u, v) => [u, c + d * (e - v * e / s), z + 0.1 + v * 0.24 / s], a, b, s, { tint: 0.72, under: true, rafters: 0, slip: 0 }); ridge(a, b, c, () => z + 0.36, { kind: 'plain', tint: 0.5 });
    for (const [x, d] of [[a, -1], [b, 1]]) for (let i = 0; i < 3; i++) block('stone', [x + d * (0.02 + 0.09 * i), c, z + 0.5 + 0.03 * i * i], [0.14, 0.13 - 0.02 * i, 0.11 - 0.015 * i], { R: turn(0, -d * 0.25 * i, 0), r: 0.02, tint: 0.45, keep: true });
  };
  if (kind === 'round') {
    const f = x => H + 0.35 + (top + 0.25 - H) * smooth(0, 1, 1 - Math.abs(x - D / 2) / (D * 0.42)) ** 0.8, n = fine ? 26 : 12, at = i => -front * 0.5 + (D + front) * i / n; prism(mat, 0, D, 0, T, foot, H - 0.4, { tint: tone, shift });
    for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1), g = x => mix(f(a), f(b), (x - a) / (b - a)); wall(mat, a, b, H - 0.4, g, 0, { tint: tone, wave: 0, shift }); within([b, T], { quarter: 2 }, () => wall(mat, 0, b - a, H - 0.4, x => g(b - x), 0, { tint: tone, wave: 0, shift })); beam([a, T / 2, f(a) + 0.04], [b, T / 2, f(b) + 0.04], T + 0.22, 0.09, { mat: 'stone', tint: 0.62, keep: true, even: true, r: 0.02 }); beam([a, T / 2, f(a) + 0.13], [b, T / 2, f(b) + 0.13], 0.24, 0.1, { mat: 'stone', tint: 0.45, keep: true, even: true, r: 0.03 }); }
    for (const [x, q] of [[at(0), -1], [at(n), 1]]) within([x, q < 0 ? T : 0], { quarter: q }, () => wall(mat, 0, T, H - 0.4, f(x), 0, { tint: tone, wave: 0 }));
  } else {
    prism(mat, 0, D, 0, T, foot, H - 0.35, { tint: tone, shift }); const n = kind === 'step5' ? 2 : 1, wide = L / (2 * n + 1), hs = Array.from({ length: n + 1 }, (_, i) => mix(top + 0.42, H + 0.5, i / n));
    for (let i = -n; i <= n; i++) { const a = -front + (i + n) * wide, z = hs[Math.abs(i)]; prism(mat, a, a + wide, 0, T, H - 0.35, z, { tint: tone, shift: shift + a, sides: 'fblr' }); line(a, a + wide, z); if (Math.abs(i) === n) for (let k = 0; k < 4; k++) { const o = front * (k + 1) / 4; block('stone', [i < 0 ? -o / 2 : D + o / 2, T / 2, H - 0.7 + 0.09 * k], [o, T + 0.02, 0.088], { grain: 0, tint: STONE, keep: true, even: true }); } }
  }
  stones(0, D, 0, 0.3, -0.03, 0.12, { long: 0.9 }); if (foot > 0.4) stones(0, D, 0.3, foot, -0.02, 0.1); for (const x of [[0, -1], [D, 1]]) within([x[0], x[1] < 0 ? T : 0], { quarter: x[1] }, () => stones(0, T, 0, foot, -0.02, 0.1, { long: 0.4 }));
}

// ---- the house. x from 0 to its width, front at y = 0. Gives back its width
export const WOOD = { plain: [1.25, 1.2, 1.12], dark: [0.72, 0.62, 0.56], grey: [1.35, 1.36, 1.36], green: [0.62, 0.92, 0.74], blue: [0.62, 0.8, 0.95], red: [1.1, 0.58, 0.44] };
export const TONE = { white: [1, 0.985, 0.95], cream: [1, 0.93, 0.78], ochre: [0.98, 0.82, 0.55], blue: [0.8, 0.9, 0.98], rose: [1, 0.84, 0.74], grey: [0.86, 0.86, 0.84] };
export const width = h => (h.inn ? h.upper : h.ground).length * BAY + (h.gable && h.gable !== 'timber' ? 0.64 : 0);
export function house(spec, seed) {
  const h = { depth: 8, wall: 'lime', wallUp: spec.wall || 'lime', gable: 'timber', tone: 'white', wood: 'plain', leafs: null, door: [0.62, 0.5, 0.46], lattice: 'steps', slope: 0.56, sag: 0.05, ridge: 'plain', foot: 0.3, age: 0.4, eave: 0.75, jut: 0, lit: false, trade: 'jars', tile: 0.8, pent: false, upper: null, ...spec }; h.tone = TONE[h.tone] || h.tone; h.leaf = WOOD[h.leafs || h.wood]; h.wood = WOOD[h.wood] || h.wood;
  if (h.inn) h.ground = h.upper.map(() => null); const n = h.ground.length, side = h.gable !== 'timber', a = side ? 0.32 : 0, W = n * BAY, X = W + 2 * a, D = h.depth, H = h.upper ? G + UP : G, half = D / 2 + h.eave, rise = half * h.slope, t0 = h.eave / half, curve = t => rise * (0.76 * t + 0.24 * t * t), base = H + 0.16 - curve(t0), top = base + rise, lay = side ? 0 : 0.38, sag = (u, t) => -h.sag * Math.sin(Math.PI * t) - h.sag * 1.4 * t * Math.sin(Math.PI * clamp(u / X, 0, 1)), roofAt = y => base + curve(1 - Math.abs(y - D / 2) / half);
  // what holds back the light
  const room = i => h.ground[i] === 'shop'; h.ground.forEach((g, i) => g && solid(a + i * BAY, a + (i + 1) * BAY, room(i) ? 2.4 : 0.05, D, 0, G)); if (h.ground.some((g, i) => room(i))) solid(a, a + W, 0.1, D, 2.95, G); if (h.upper) solid(a, a + W, 0.05 - h.jut, D, G, H); if (side) for (const x of [0, X - a]) solid(x, x + a, -0.1, D + 0.1, 0, H + 0.6); for (let i = 0; i < 5; i++) for (const s of [0, 1]) { const y0 = -h.eave + half * i / 5, y1 = -h.eave + half * (i + 1) / 5, z = roofAt(y0); solid(-lay, X + lay, s ? D - y1 : y0, s ? D - y0 : y1, z - 0.06, z + 0.04); }
  // the front
  h.ground.forEach((g, i) => within([a + i * BAY, 0], {}, () => { chance(seed, i, 1); h.shift = seed * 1.7 + i * BAY; if (g) GROUND[g](h, i); })); if (h.upper) h.upper.forEach((g, i) => within([a + i * BAY, -h.jut, G], {}, () => { chance(seed, i, 2); h.shift = seed * 2.3 + i * BAY; UPPER[g](h, i); }));
  chance(seed, 3); const posts = h.wall !== 'brick'; if (posts) for (let i = 0; i <= n; i++) { const x = a + clamp(i * BAY, 0.08, W - 0.08); tube('stone', [x, -0.02, 0], [x, -0.02, 0.2], 0.15, { r1: 0.13, tint: STONE, sides: 12, keep: true }); beam([x, -0.02, 0.18], [x, -0.02, G], 0.17, 0.17, { up, tint: h.wood, rough: 0.005 + h.age * 0.006, keep: true, r: 0.02 }); if (h.upper) beam([x, -0.02 - h.jut, G - 0.1], [x, -0.02 - h.jut, H + 0.05], 0.15, 0.15, { up, tint: h.wood, rough: 0.005, keep: true, r: 0.02 }); }
  if (posts || h.upper) { beam([a, -0.03 - h.jut, G - 0.06], [a + W, -0.03 - h.jut, G - 0.06], 0.18, 0.2, { tint: h.wood, rough: 0.005, keep: true }); beam([a, -0.03 - h.jut, H + 0.02], [a + W, -0.03 - h.jut, H + 0.02], 0.17, 0.18, { tint: h.wood, rough: 0.005, keep: true }); }
  if (h.jut) { block('board', [a + W / 2, -h.jut / 2, G - 0.12], [W, h.jut, 0.05], { grain: 0, scale: 2, tint: h.wood, keep: true, even: true }); for (let i = 0; i <= n * 2; i++) { const x = a + clamp(i * BAY / 2, 0.06, W - 0.06); beam([x, 0.2, G - 0.2], [x, -h.jut - 0.12, G - 0.2], 0.1, 0.14, { tint: h.wood, keep: true }); } for (let i = 0; i <= n; i++) { const x = a + clamp(i * BAY, 0.08, W - 0.08); beam([x, 0, G - 0.85], [x, -h.jut + 0.05, G - 0.26], 0.08, 0.1, { tint: h.wood, keep: true }); } }
  if (h.pent) pent(a - (side ? 0 : 0.2), a + W + (side ? 0 : 0.2), G + 0.12, { wood: h.wood, tint: h.tile }); const deck = Math.max(0, h.jut);
  // the back and the sides
  chance(seed, 4); within([X - a, D], { quarter: 2 }, () => { wall(h.wall === 'brick' ? 'brick' : 'lime', 0, W, 0, H, 0, { tint: h.tone, shift: seed }); });
  for (const s of [0, 1]) within(s ? [X, 0] : [0, D], { quarter: s ? 1 : -1 }, () => {
    chance(seed, 5, s); if (side) return firewall(D, H, top, h.gable, { tone: h.tone, shift: seed * 3.1 + s * 11, foot: Math.max(0.3, h.foot) }); const m = h.side || (h.wall === 'brick' ? 'brick' : h.wall === 'clay' ? 'clay' : 'lime'), q = seed * 3.7 + s * 13;
    wall(m, 0, D, h.foot, H, 0.03, { tint: h.tone, shift: q }); stones(0, D, 0, h.foot, -0.03, 0.12, { long: 0.9, grown: h.age * 0.6 }); wall(h.plankGable ? 'board' : m, 0, D, H, x => roofAt(x) - 0.06, 0.05, { tint: h.plankGable ? by3(h.wood, 0.9) : h.tone, shift: q }); const w = h.wood, o = { tint: w, keep: true, rough: 0.005 }, N = Math.round(D / 2);
    for (let i = 0; i <= N; i++) { const x = clamp(i * D / N, 0.08, D - 0.08); beam([x, 0, 0.1], [x, 0, Math.max(H, i && i < N ? roofAt(x) - 0.12 : H)], 0.13, 0.15, { up, ...o }); } beam([0, -0.01, H], [D, -0.01, H], 0.14, 0.17, o); if (h.upper) beam([0, -0.01, G], [D, -0.01, G], 0.14, 0.17, o); beam([D * 0.25, -0.01, roofAt(D * 0.25) - 0.35], [D * 0.75, -0.01, roofAt(D * 0.25) - 0.35], 0.12, 0.14, o);
    if (h.jut) { const [p, q] = s ? [-h.jut, 0] : [D, D + h.jut]; wall('board', p, q, G - 0.12, x => roofAt(x) - 0.06, 0.03, { tint: by3(w, 0.9), shift: q }); beam([p, -0.01, G - 0.06], [q, -0.01, G - 0.06], 0.12, 0.16, o); beam([p, -0.01, H], [q, -0.01, H], 0.12, 0.16, o); }
    if (h.sideWindow && s === h.sideWindow - 1) within([D / 2 - 1.2, 0.02, h.upper ? G : 1], {}, () => { lattice(0.7, 1.7, 0.4, 1.6, -0.03, { wood: h.leaf, kind: 'grid', lit: h.lit, foot: 0 }); frame(0.7, 1.7, 0.4, 1.6, -0.02, w); });
    for (const d of [0, 1]) { const e = d ? D + h.eave : -h.eave, k = 5; for (let i = 0; i < k; i++) { const y0 = mix(e, D / 2, i / k), y1 = mix(e, D / 2, (i + 1) / k); beam([y0, -lay + 0.03, roofAt(y0) - 0.12], [y1, -lay + 0.03, roofAt(y1) - 0.12], 0.035, 0.2, { tint: w, keep: true, even: true }); } }
    if (fine) for (let i = 0; i < D * h.age * 5; i++) tuft(U(0, D), -0.06, 0, U(0.06, 0.24), 8);
  });
  // the roof
  chance(seed, 6); const L = Math.hypot(half, rise) * 1.004, slopeAt = f => (u, s) => { const t = clamp(s / L, 0, 1.02), y = -h.eave - deckOut(f) + t * (half + deckOut(f)); return [u, f ? D - y : y, base + curve(t) + sag(u, t) + 0.05 * Math.abs((u - X / 2) / (X / 2 + lay)) ** 6]; }, deckOut = f => (f ? 0 : deck);
  for (const f of [0, 1]) tiled(slopeAt(f), -lay + (side ? a : 0), X + lay - (side ? a : 0), L, { tint: h.tile, slip: 0.004 + h.age * 0.03, moss: h.age }); ridge(-lay + (side ? a : 0), X + lay - (side ? a : 0), D / 2, u => base + rise + sag(u, 1) + 0.1, { kind: h.ridge }); if (fine && h.age > 0.5) for (let i = 0; i < W * 4; i++) { const u = U(0, X), s = U(0.2, L - 0.3), p = slopeAt(0)(u, s); tuft(p[0], p[1], p[2] + 0.1, U(0.06, 0.2), 7); }
  return { X, D, H, top, jut: h.jut };
}
