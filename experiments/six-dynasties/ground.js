// The ground of Jiankang: river, canal, moats, brook and pond, the hill of Changgan, and what the ground is made of in each quarter.
// Everything that wants to know how high the land is asks land(x, y). The quarters are in districts/, their ground colours in SOIL below.
import { clamp, mix, unit, net } from './kit.js';
export const RIVER = { y0: -42, y1: -26, z: -1.1 }, EDGE = { x: 119, s: -113, n: 121 }, POND = { x: -36.6, y: 4.2, z: -.56 };
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const wob = (x, y) => Math.sin(x * .013 + 1.3) * Math.cos(y * .011) + .5 * Math.sin(x * .031 - y * .027 + 2) + .25 * Math.sin(x * .07 + y * .06);
/** the river bends when it has left the city */
export const bend = x => -34 - smooth(140, 800, Math.abs(x)) * (x > 0 ? 170 : 60) - smooth(130, 260, Math.abs(x)) * 7 * Math.sin(x * .02);
/** how deep in the pond: below 0 is water. An uneven oval, with a narrow arm to the south for the winding stream */
export const pondAt = (x, y) => { const a = Math.atan2(y - POND.y, x - POND.x), r = Math.hypot((x - POND.x) / 8.4, (y - POND.y) / 9.4); return (r - 1 - .07 * Math.sin(a * 3 + .6) - .05 * Math.sin(a * 5 + 2)) * 9; };
/** the brook Qingxi, from the moat in the north down to the river, and the channels that were dug: the canal (Yundu) in the west, the moat before the palace and the temple */
export const BROOK = [[112, 75], [109, 62], [99, 51], [105, 39], [93, 26], [101, 11], [91, -3], [94, -28]], CANAL = { x0: -92, x1: -85.4, y0: -26, y1: 75 }, MOAT = { y0: 72, y1: 77.4, x0: -92, x1: 113 };
/** how far from the middle of the brook */
export function fromBrook(x, y) { let best = 1e9; for (let i = 0; i < BROOK.length - 1; i++) { const [a, b] = BROOK[i], [c, d] = BROOK[i + 1], l = (c - a) ** 2 + (d - b) ** 2, t = clamp(((x - a) * (c - a) + (y - b) * (d - b)) / l); best = Math.min(best, Math.hypot(x - a - (c - a) * t, y - b - (d - b) * t)); } return best + .35 * Math.sin(x * .9 + y * .6) + .25 * Math.sin(y * 1.3); }
/** the bottom of what was dug at x, y, or high above */
function dug(x, y) {
  if (x < -94 || x > 121 || y < -40 || y > 80) return 99; let h = 99; const into = (d, e, deep) => { if (d > -e) h = Math.min(h, mix(e > .1 ? .02 : 0, deep, smooth(-e, e > .1 ? 1.4 : .05, d))); };
  if (y > -34) into(Math.min(x - CANAL.x0, CANAL.x1 - x, CANAL.y1 - y), .02, -2.4); into(Math.min(y - MOAT.y0, MOAT.y1 - y, x - MOAT.x0, MOAT.x1 - x), .02, -2.2); if (x > 80) into(3.1 - fromBrook(x, y), 1.1, -1.75); return h; }
/** the hill of Changgan: four terraces, each with a wall of stone in front; the slope at its sides is grass */
export const STEPS = [-67, -78, -89, -100], RISE = 1.3, HILL = { x0: -57, x1: -13 };
export const level = y => { let n = 0; for (const s of STEPS) n += y < s ? 1 : 0; return n * RISE; };
const hill = (x, y) => y > STEPS[0] || x < HILL.x0 - 7 || x > HILL.x1 + 5 ? 0 : level(y) * smooth(HILL.x0 - 6, HILL.x0, x) * smooth(HILL.x1 + 4, HILL.x1, x) * (1 - smooth(0, 70, -y - 119));
/** rice fields under water: [x0, y0, x1, y1]. They are dug in districts/fields.js by what stands round them, the land stays flat here */
export const WET = [[70, -79, 91, -69.4], [95, -79, 117, -69.4], [70, -92, 91, -82], [95, -92, 117, -82], [70, -104, 84, -95]];
const inside = (x, y, a, b, c, d) => x > a && x < c && y > b && y < d, lump = (x, y) => .8 * Math.sin(x * .7 + y * .4) + .6 * Math.sin(y * .9 - x * .5);
/** what the ground is in the new quarters; the first that fits counts */
const SOIL = [
  ['moss', (x, y) => inside(x, y, -58, 41.6, -28.7, 46 + .5 * lump(x, y))], ['brickway', (x, y) => inside(x, y, 28.7, 41.6, 54.6, 46.1)], ['chaff', (x, y) => inside(x, y, -24.2, 48.2, 24.2, 53 + lump(x, y) * .7)],
  ['paved', (x, y) => inside(x, y, -38, 77.3, 31, 112) && !(y > 92 && Math.abs(x) > 20)], ['road', (x, y) => inside(x, y, -84, 64, 117, 71)],
  ['court', (x, y) => inside(x, y, 46, 79.4, 104, 97)], ['moss', (x, y) => inside(x, y, 34, 77.4, 119, 122)],
  ['slag', (x, y) => inside(x, y, -119, 64 + lump(x, y), -92, 122)], ['pulp', (x, y) => inside(x, y, -84, 77.4, -42, 100 + lump(x, y))],
  ['chaff', (x, y) => inside(x, y, -101 + lump(x, y) * .6, -9, -92, 62)], ['brickway', (x, y) => inside(x, y, -85.4, -9, -79.6, 63)],
  ['shell', (x, y) => inside(x, y, -119, -24, -94 + lump(x, y), -3 + lump(x, y)) || inside(x, y, -84, -24, -64 + lump(x, y), -4 + lump(x, y))],
  ['sand', (x, y) => inside(x, y, 63, -25.9, 119, -11.4 + lump(x, y) * .5) && fromBrook(x, y) > 3.4], ['gravelwalk', (x, y) => { const d = fromBrook(x, y); return x > 64 && y > -11 && y < 63 && d > 4.1 + .3 * lump(x, y) && d < 6.6 + .3 * lump(x, y); }], ['moss', (x, y) => inside(x, y, 64, -11, 119, 64)],
  ['dung', (x, y) => inside(x, y, -119, -63 + lump(x, y), -62 + lump(x, y), -46)], ['blue', (x, y) => inside(x, y, 76, -58 + lump(x, y) * .6, 110, -49 + lump(x, y) * .6)], ['road', (x, y) => inside(x, y, 62, -62, 119, -46)],
  ['brickway', (x, y) => inside(x, y, 13, -90.9, 62, -87.1)], ['moss', (x, y) => inside(x, y, 11, -112, 63, -64)],
  ['road', (x, y) => Math.abs(x) < 7.4 && y < -58], ['steps', (x, y) => inside(x, y, HILL.x0, -113, HILL.x1, -62) && Math.abs(x + 35) < 5.2 + .5 * lump(x, y)],
  ['turf', (x, y) => inside(x, y, -119, -114, -61, -64)], ['mire', (x, y) => inside(x, y, 64, -113, 119, -64)]
];
/** the height of the land */
export function land(x, y) {
  const c = bend(x), wide = 8 + smooth(125, 460, Math.abs(x)) * 22, d = Math.abs(y - c), city = Math.max(Math.abs(x) - 125, y - 127, -y - 119); let h = 0;
  if (city > 0) { const f = smooth(0, 110, city), far = Math.hypot(x, y); h = f * (1.1 + 1.5 * wob(x, y)); const n = smooth(170, 700, y + Math.abs(x) * .3), e = smooth(260, 900, x - y * .3), s = smooth(380, 1200, -y), g = 1 - Math.abs(Math.sin(x * .0071 + .9 * Math.sin(y * .0046)) * Math.cos(y * .0057 + x * .0018)), g2 = 1 - Math.abs(Math.sin(x * .021 + y * .015 + 1.4 * Math.sin(y * .012))), g3 = 1 - Math.abs(Math.sin(x * .047 - y * .041)); h += (n * 1.1 + e) * (12 + 56 * g * g + 24 * g2 * g + 7 * g3 * g2) + s * (70 + 60 * wob(x * .8, y * .9)); void far; }
  if (d < wide + 10) { const wharf = y > c && x > -62 && x < 121; h = mix(h, -2.7, wharf ? smooth(wide + .02, wide - .4, d) : smooth(wide + 1, wide - 4.5, d)); }
  if (x < -24 && x > -50 && y > -10 && y < 20) { const p = pondAt(x, y); if (p < 1.2) h = mix(h, -1.5, smooth(1, -1.6, p)); }
  h = Math.max(h, 0) + hill(x, y) + Math.min(h, 0); return Math.min(h, dug(x, y));
}
export const slopeOf = (x, y) => { const e = .6; return unit([(land(x - e, y) - land(x + e, y)) / (2 * e), (land(x, y - e) - land(x, y + e)) / (2 * e), 1]); };
/** what the ground is at x, y */
export function kindAt(x, y, h, up) {
  const inn = Math.abs(x) < 64 && y > -62 && y < 66; if (h < -.45) return 'gravel'; for (const [kind, test] of SOIL) if (test(x, y)) return kind; if (inn) {
    if (y > -26 && y < -17.6) return 'dirt'; if (y > -13.4 && y < -9.3) return 'dirt'; if (Math.abs(x) < 8 && y > -14 && y < 25) return 'dirt'; if (x > 8 && x < 48.5 && y > -9.4 && y < 24) return x > 11 && x < 46 && y > -3 && y < 16.8 && ((x + y) % 40 !== 99) ? 'brick' : 'grass'; if (Math.abs(x) < 24 && y > 24 && y < 48.5) return 'dirt'; if (y > 48.5 && y < 53 && Math.abs(x) < 58) return 'dirt'; if (Math.abs(x) > 24.6 && Math.abs(x) < 28.2 && y > 24 && y < 60) return 'dirt'; if (x < -8 && x > -26 && y > .3 && y < 5) return 'dirt'; if (y < -43 && y > -47.6) return 'dirt'; if (Math.abs(x) < 3 && y < -42) return 'dirt'; if (Math.abs(x) > 28 && Math.abs(x) < 58 && y > 42.2 && y < 45.4) return 'dirt'; return 'grass'; }
  if (up < .93) return 'grass'; const v = Math.abs(Math.sin(Math.floor(x / 26 + .3 * Math.sin(y * .02)) * 12.9 + Math.floor(y / 20) * 78.2) * 437.5) % 1; return Math.hypot(x, y) > 700 || h > 6 || Math.abs(x) < 127 && y > -121 && y < 129 ? 'grass' : v < .62 ? 'paddy' : v < .8 ? 'field' : 'grass';
}
export const TINT = { paddy: ['#7d8a3e', '#8f9a48', '#6f8440', '#a09a4c'], field: ['#7f7a4c', '#93804e'], grass: ['#757232', '#7d7a38', '#696a30'], dirt: ['#a08460'], earth: ['#ab8a62'], gravel: ['#6e6450'], brick: ['#83857f'],
  paved: ['#8e8d84'], court: ['#8a857a'], moss: ['#66703a'], slag: ['#35312e'], pulp: ['#a79c84'], chaff: ['#a88d4c'], brickway: ['#7f7a72'], shell: ['#bdb5a2'], sand: ['#b9a078'], gravelwalk: ['#8f8672'], dung: ['#66503a'], blue: ['#5a5f6a'], road: ['#96785a'], steps: ['#8a6a50'], turf: ['#7a7a3c'], mire: ['#6a6a34'] };
/** the stuff of each ground; the rest are called like their stuff */
export const STUFF = { paved: 'slab', court: 'brick', moss: 'grass', slag: 'gravel', pulp: 'dirt', chaff: 'dirt', brickway: 'brick', shell: 'gravel', sand: 'dirt', gravelwalk: 'gravel', dung: 'dirt', blue: 'dirt', road: 'dirt', steps: 'dirt', turf: 'grass', mire: 'grass' };
export function riverNet() { const p = [], t = [], s = [], n = 110, m = 8; let k = 0; const X = i => { const u = i / n * 2 - 1; return Math.sign(u) * (Math.abs(u) * 190 + Math.pow(Math.abs(u), 5) * 1500); }; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const x = X(i), w = 9.5 + smooth(125, 460, Math.abs(x)) * 24; p.push(x, bend(x) + (j / m * 2 - 1) * (w + 5), 0); s.push(1); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; t.push(a, b, b + 1, a, b + 1, a + 1); } k = p.length / 3; void k; return [p, t, s]; }
export function pondNet() { const p = [POND.x, POND.y, 0], t = [], s = [.12]; const n = 60, m = 6; for (let j = 1; j <= m; j++) for (let i = 0; i < n; i++) { const a = i / n * 6.283; p.push(POND.x + Math.cos(a) * 11 * j / m, POND.y + Math.sin(a) * 12.6 * j / m, 0); s.push(.12); } for (let i = 0; i < n; i++) t.push(0, 1 + i, 1 + (i + 1) % n); for (let j = 1; j < m; j++) for (let i = 0; i < n; i++) { const a = 1 + (j - 1) * n + i, b = 1 + (j - 1) * n + (i + 1) % n; t.push(a, a + n, b + n, a, b + n, b); } return [p, t, s]; }

/** the water of the canal, the moat and the brook: one net at the height of the river */
/** the other waters: 0 the grain canal, 1 the moat of the palace, 2 the brook */
export function channelNet(which) { const p = [], t = [], s = [], strip = (pts, w) => { const o = p.length / 3; pts.forEach(([x, y], i) => { const [a, b] = pts[Math.max(0, i - 1)], [c, d] = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(c - a, d - b), nx = -(d - b) / l, ny = (c - a) / l; for (let j = 0; j <= 4; j++) { const q = (j / 2 - 1) * w; p.push(x + nx * q, y + ny * q, 0); s.push(1); } }); for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 4; j++) { const a = o + i * 5 + j, b = a + 5; t.push(a, b, b + 1, a, b + 1, a + 1); } }, fine = (pts, d) => pts.flatMap((q, i) => { if (!i) return [q]; const a = pts[i - 1], n = Math.ceil(Math.hypot(q[0] - a[0], q[1] - a[1]) / d); return Array.from({ length: n }, (_, k) => [mix(a[0], q[0], (k + 1) / n), mix(a[1], q[1], (k + 1) / n)]); });
  if (which === 0) strip(fine([[(CANAL.x0 + CANAL.x1) / 2, -25.9], [(CANAL.x0 + CANAL.x1) / 2, MOAT.y1]], 3), (CANAL.x1 - CANAL.x0) / 2 + .05); if (which === 1) strip(fine([[CANAL.x1, (MOAT.y0 + MOAT.y1) / 2], [MOAT.x1, (MOAT.y0 + MOAT.y1) / 2]], 3), (MOAT.y1 - MOAT.y0) / 2 + .05); if (which === 2) strip(fine(BROOK.map(([x, y], i) => i ? [x, y] : [x, 71.9]), 1.5), 4.4); return [p, t, s]; }
/** how far one is from each of them */
export const channelOff = [(x, y) => Math.hypot(Math.max(0, CANAL.x0 - x, x - CANAL.x1), Math.max(0, -26 - y, y - CANAL.y1)), (x, y) => Math.hypot(Math.max(0, CANAL.x1 - x, x - MOAT.x1), Math.max(0, MOAT.y0 - y, y - MOAT.y1)), (x, y) => Math.max(0, fromBrook(x, y) - 3)];
