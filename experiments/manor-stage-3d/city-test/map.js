// The grey city: Main Street in front of the manor, South Street, and Canal Street (quarter 2), after docs/manor-horror/pictures/canal-map.py.
// Metres. The axes are those of the manor: x east, y north, zero in the middle of the courtyard. Canal Street is written in axes of its own (the map's), HERE moves it.
// make(b) puts the shapes into a builder (city.js); what is solid, where one may walk and how high the ground is come out of the same calls, so that they cannot disagree.
export const HERE = [-11, -45], WATER = -1.2;
const [CX, CY] = HERE, STONE = 0.30, PLASTER = 0.42, WOOD = 0.17, TILE = 0.12, DOOR = 0.10, CLOTH = 0.36, PAPER = 0.62;

/* the gates. side: what has to be there before it opens ('manor', 'canal' or null); x or y: where its line runs */
export const GATES = [
  { id: 'main', side: null, y: -16.7, x0: -1.9, x1: 1.9, high: 3.1, near: 6 },
  { id: 'alleyNorth', side: 'manor', y: -24.8, x0: -1, x1: 1, high: 2.7, near: 4.5 }, { id: 'alleySouth', side: 'canal', y: -37.6, x0: -1, x1: 1, high: 2.7, near: 4.5 },
  { id: 'southNorth', side: 'manor', y: -26, x0: -42.5, x1: -39.5, high: 3.1, near: 5 }, { id: 'quarter', side: 'canal', x: -34.5, y0: -41.2, y1: -38.8, high: 2.9, near: 5 }
];

/* A house one can walk into: four walls with gaps for the doors, a ceiling, a roof. doors: [x0, y0, x1, y1], lying on one of its sides. */
function shell(b, [x0, y0, x1, y1], doors, { eaves = 5.6, ridge = 7.8, ceil = 3.4, tone = PLASTER, roof = true, thick = 0.2, along = x1 - x0 >= y1 - y0 ? 'x' : 'y' } = {}) {
  b.walk(x0, y0, x1, y1);
  for (const [k, at, inn] of [['x', y0, thick], ['x', y1, -thick], ['y', x0, thick], ['y', x1, -thick]]) wall(b, k, at, inn, k === 'x' ? x0 : y0, k === 'x' ? x1 : y1, eaves, doors.filter(d => (k === 'x' ? d[1] === d[3] && d[1] === at : d[0] === d[2] && d[0] === at)).map(d => (k === 'x' ? [d[0], d[2]] : [d[1], d[3]])), tone);
  if (ceil) b.box(x0 + 0.1, y0 + 0.1, ceil, x1 - 0.1, y1 - 0.1, ceil + 0.12, WOOD, { solid: false }); if (roof) b.roof(x0, y0, x1, y1, eaves, ridge, along, TILE);
}
/* a wall along x or y, from a to c, with gaps [[from, to], ...] 2.1 m high */
function wall(b, k, at, thick, a, c, high, gaps = [], tone = PLASTER, z = 0, door = 2.1) {
  const p = (s, e, z0, z1, solid = true) => { if (e - s < 0.02) return; const l = Math.min(at, at + thick), h = Math.max(at, at + thick); if (k === 'x') b.box(s, l, z0, e, h, z1, tone, { solid }); else b.box(l, s, z0, h, e, z1, tone, { solid }); };
  let s = a; for (const [g0, g1] of gaps.sort((p, q) => p[0] - q[0])) { p(s, g0, z, high); p(g0, g1, z + door, high, false); s = g1; } p(s, c, z, high);
}
/* a house that stays shut: a block with a door and two windows drawn on each long side */
function shut(b, [x0, y0, x1, y1], { eaves = 5.6, ridge = 7.8, face = 'xx', tone = PLASTER } = {}) {
  b.box(x0, y0, 0, x1, y1, eaves, tone); b.roof(x0, y0, x1, y1, eaves, ridge, x1 - x0 >= y1 - y0 ? 'x' : 'y', TILE); const m = (x0 + x1) / 2, n = (y0 + y1) / 2;
  if (face.includes('x')) for (const [y, s] of [[y0, -1], [y1, 1]]) { const f = (a, c, z0, z1, t) => b.box(a, Math.min(y, y + s * 0.06), z0, c, Math.max(y, y + s * 0.06), z1, t, { solid: false }); f(m - 0.7, m + 0.7, 0, 2.2, DOOR); if (x1 - x0 > 4) for (const w of [m - 2, m + 2]) f(w - 0.5, w + 0.5, 1.1, 2.1, WOOD); f(x0, x1, 2.9, 3.1, WOOD); }
  if (face.includes('y')) for (const [x, s] of [[x0, -1], [x1, 1]]) { const f = (a, c, z0, z1, t) => b.box(Math.min(x, x + s * 0.06), a, z0, Math.max(x, x + s * 0.06), c, z1, t, { solid: false }); f(n - 0.7, n + 0.7, 0, 2.2, DOOR); f(y0, y1, 2.9, 3.1, WOOD); }
}
/* a row of shops from the two shut houses of the set of pieces, A 6 m and B 4.6 m wide (Caleb, 27 December: the city is put together from pieces that are made once). What is left over is a piece of wall */
const A = { wide: 6, eaves: 5.6, ridge: 7.2 }, B = { wide: 4.6, eaves: 4.6, ridge: 6.2 }, row = (b, k, from, to, at, deep, order = 'AB') => { const l = Math.min(at, at + deep), g = Math.max(at, at + deep), put = (s, e) => (k === 'x' ? [s, l, e, g] : [l, s, g, e]); let s = from, i = 0; for (;;) { const h = order[i++ % order.length] === 'A' ? A : B; if (s + h.wide > to + 0.01) break; shut(b, put(s, s + h.wide), { ...h, face: k }); s += h.wide; } if (to - s > 0.05) { const [x0, y0, x1, y1] = put(s, to); b.box(x0, y0, 0, x1, y1, 4, PLASTER); } };

/* The streets that are always there: they are light, and one stands in them while the one side goes and the other comes */
export function streets(b) {
  // the manor from outside: a street wall, and a gatehouse in front of its red gate. The red gate itself stands inside, 6 m behind
  b.ground(-46, -26, 26, -15.6, STONE); wall(b, 'x', -18, 0.5, -44, -3, 4, [], PLASTER); wall(b, 'x', -18, 0.5, 3, 24, 4, [], PLASTER); b.box(-44, -18.2, 4, -3, -17.3, 4.35, TILE, { solid: false }); b.box(3, -18.2, 4, 24, -17.3, 4.35, TILE, { solid: false });
  b.box(-3, -18.2, 0, -2, -15.2, 4.6, PLASTER); b.box(2, -18.2, 0, 3, -15.2, 4.6, PLASTER); b.box(-2, -18.2, 3.2, 2, -15.2, 4.6, WOOD, { solid: false }); b.roof(-3, -18.2, 3, -15.2, 4.6, 6.2, 'x', TILE); b.walk(-2, -18.6, 2, -15.2);
  for (const x of [-3.6, 3.6]) { b.box(x - 0.5, -19.3, 0, x + 0.5, -18.4, 0.6, STONE); b.box(x - 0.3, -19.15, 0.6, x + 0.3, -18.55, 1.5, STONE, { solid: false }); }      // the two stone lions
  b.walk(-44, -24, 24, -18); row(b, 'x', -38, -1, -24, -2, 'ABA'); row(b, 'x', 1, 24, -24, -2, 'BAA');
  for (const x of [-45, 24]) { b.box(x, -24.4, 0, x + 1, -17.6, 5.4, PLASTER); b.box(x - 0.05, -22.5, 0, x + 1.05, -19.5, 3.2, DOOR); b.roof(x, -24.4, x + 1, -17.6, 5.4, 6.6, 'y', TILE); }      // the street gates to the next quarters, locked tonight
  // the alley from Main Street to Canal Street
  b.ground(-1, -38, 1, -24, STONE); b.walk(-1, -38.4, 1, -23.6); b.box(-1.25, -38, 0, -1, -26, 5.2, PLASTER); b.box(1, -38, 0, 1.25, -26, 5.2, PLASTER); for (const y of [-24.8, -37.6]) b.box(-1, y - 0.25, 2.7, 1, y + 0.25, 4.4, WOOD, { solid: false });
  // South Street, down to the canal. The bridge over it is locked
  b.ground(-46, -42, -36, -24, STONE); b.walk(-44, -42, -38, -23.5); row(b, 'y', -42, -18, -44, -2, 'AAB'); row(b, 'y', -37.6, -26, -38, 2, 'BA'); b.box(-44, -42.4, 0, -38, -42, 5.2, PLASTER); b.box(-42.6, -42, 0, -39.4, -41.93, 3.1, DOOR, { solid: false }); b.roof(-44, -42.6, -38, -41.9, 5.2, 6.4, 'x', TILE);
  for (const [a, c] of [[-44, -42.5], [-39.5, -38]]) b.box(a, -26.3, 0, c, -25.7, 5, PLASTER); b.box(-42.5, -26.3, 3.1, -39.5, -25.7, 5, WOOD, { solid: false }); b.roof(-44, -26.5, -38, -25.5, 5, 6.2, 'x', TILE);
  b.ground(-38, -42, -33, -38, STONE); b.walk(-38.2, -42, -32.8, -38); b.box(-36, -42.6, 0, -33, -41.2, 4.6, PLASTER); b.box(-36, -38.8, 0, -33, -37.6, 4.6, PLASTER); b.box(-36, -41.2, 2.9, -33, -38.8, 4.6, WOOD, { solid: false }); b.roof(-36, -42.6, -33, -37.6, 4.6, 6.2, 'y', TILE); b.box(-38, -42.4, 0, -36, -42, 3, PLASTER);
}

/* Canal Street */
export function canal(b) {
  b.at(CX, CY);
  b.ground(-22, 3, 22, 7, STONE); b.ground(-22, -7, 22, -3, STONE); b.ground(-22, 7, 12, 19, STONE * 0.8); b.ground(12, 7, 22, 15, STONE * 0.8); b.ground(-22, -21, 22, -7, STONE * 0.8); b.walk(-22.4, 3, 22, 7); b.walk(-22, -7, 22, -3); b.walk(10, 6.8, 12, 7.2);
  for (const s of [-1, 1]) { b.box(-24.5, Math.min(s * 3, s * 3.25), -2.4, 24.5, Math.max(s * 3, s * 3.25), 0.02, STONE, { solid: false }); for (let x = -23; x < 24; x += 2.3) if (!(x > -19 && x < -15) && !(x > 14.6 && x < 17.4) && !(s < 0 && x > 4.4 && x < 8.6)) b.box(x - 0.1, s * 3.12 - 0.1, 0, x + 0.1, s * 3.12 + 0.1, 0.75, STONE); }
  for (const [x0, x1] of [[-24.5, -18.5], [-15.5, 15.2], [16.8, 24.5]]) b.solid(x0, -3.05, x1, 3.05);
  // the stone bridge, seven steps up and seven down. Its crown is 2.4 m above the water
  const N = 7, UP = 1.2, HALF = 3.4, TOP = 0.7, run = (HALF - TOP) / N; b.walk(-18.5, -3.6, -15.5, 3.6); for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const far = s * (HALF - i * run), near = s * (HALF - (i + 1) * run); b.box(-18.5, Math.min(far, near), i ? (i - 1) * UP / N - 0.1 : -0.1, -15.5, Math.max(far, near), (i + 1) * UP / N, STONE * 1.15, { solid: false }); }
  b.box(-18.5, -TOP, 0.75, -15.5, TOP, UP, STONE * 1.15, { solid: false }); b.height([-18.5, -HALF, -15.5, HALF], (x, y) => UP * Math.min(1, (HALF - Math.abs(y)) / (HALF - TOP)));
  for (const x of [-18.6, -15.6]) { b.solid(x, -3.4, x + 0.2, 3.4); for (let i = 0; i < 8; i++) { const y0 = -3.4 + i * 0.85, z = UP * Math.min(1, (HALF - Math.abs(y0 + 0.42)) / (HALF - TOP)); b.box(x, y0, z - 0.3, x + 0.2, y0 + 0.85, z + 0.8, STONE * 1.15, { solid: false }); } }
  b.box(15.2, -3.4, -0.12, 16.8, 3.4, 0.03, WOOD, { solid: false }); b.walk(15.2, -3.5, 16.8, 3.5); for (const x of [15.2, 16.7]) { b.solid(x, -3.2, x + 0.1, 3.2); b.box(x, -3.2, 0.8, x + 0.1, 3.2, 0.88, WOOD, { solid: false }); for (const y of [-3.1, 0, 3]) b.box(x, y, 0, x + 0.1, y + 0.1, 0.85, WOOD, { solid: false }); } for (const y of [-1.5, 1.4]) b.box(15.3, y, -2.4, 16.7, y + 0.15, -0.1, WOOD, { solid: false });
  for (let i = 0; i < 6; i++) b.box(5, -3.02, -1.5 + i * 0.05, 8, -1.6 - i * 0.24, -1.15 + i * 0.19, STONE, { solid: false });      // the landing
  for (const [x, y, w] of [[-9, 1.7, 4.6], [1.5, -1.6, 4], [10.5, 1.9, 5]]) { b.box(x - w / 2, y - 0.6, -1.4, x + w / 2, y + 0.6, -0.75, WOOD, { solid: false }); b.box(x - 0.9, y - 0.55, -0.75, x + 0.9, y + 0.55, 0.15, CLOTH * 0.7, { solid: false }); }      // boats
  // north side: pawnshop, a shut house, the inn, the alley, the watchtower, a shut house
  shell(b, [-20, 7, -12, 16], [[-17, 7, -15.4, 7], [-19.4, 16, -18.4, 16]]); wall(b, 'x', 11, 0.15, -19.8, -12.2, 3.4, [[-19.3, -18.3]], WOOD); b.box(-18.2, 9.2, 0, -12.8, 9.7, 1.6, WOOD); for (const x of [-15, -13.4]) b.box(x - 0.4, 12.6, 0, x + 0.4, 15.4, 2.2, WOOD);
  b.box(-12, 7.2, 0, -11, 16.5, 5, PLASTER); shut(b, [-11, 7, -5, 15], { face: 'x' }); b.box(-11, 15, 0, -4.2, 17.3, 3, PLASTER); b.box(-5, 7.2, 0, -4, 15, 5, PLASTER);
  shell(b, [-4, 7, 10, 19], [[1.8, 7, 4.2, 7], [-4, 17.6, -4, 18.7], [10, 17.6, 10, 18.7]], { ridge: 8.4 }); wall(b, 'x', 12, 0.12, -3.8, 9.8, 3.4, [[2.4, 3.6]], WOOD); wall(b, 'x', 17.35, 0.12, -3.8, 9.8, 3.4, [[2.4, 3.6]], WOOD); for (const x of [2, 3.88]) wall(b, 'y', x, 0.12, 12, 17.35, 3.4, [[13, 14], [15.6, 16.6]], WOOD); for (const [p, q] of [[-3.8, 2], [4, 9.8]]) wall(b, 'x', 14.6, 0.12, p, q, 3.4, [], WOOD);
  for (const [x, y] of [[-2.3, 8.6], [-2.3, 10.6], [6.4, 8.8], [8.4, 10.5], [0, 9.6]]) { b.box(x - 0.5, y - 0.5, 0.72, x + 0.5, y + 0.5, 0.8, WOOD, { solid: false }); b.box(x - 0.42, y - 0.42, 0, x + 0.42, y + 0.42, 0.72, WOOD * 0.7); for (const [p, q] of [[-0.8, 0], [0.8, 0]]) b.box(x + p - 0.17, y + q - 0.17, 0, x + p + 0.17, y + q + 0.17, 0.45, WOOD); }
  for (const [x, y] of [[-3.6, 12.3], [7.6, 12.3], [-3.6, 14.9], [7.6, 14.9]]) { b.box(x, y, 0, x + 2, y + 1.1, 0.5, WOOD); b.box(x, y, 0.5, x + 2, y + 1.1, 0.62, CLOTH, { solid: false }); for (const p of [0, 1.92]) b.box(x + p, y, 0.5, x + p + 0.08, y + 0.08, 2.1, WOOD, { solid: false }); b.box(x, y, 2.05, x + 2, y + 1.1, 2.12, WOOD, { solid: false }); }
  b.box(12, 12, 0, 12.25, 19, 4, PLASTER); b.box(9.75, 19, 0, 10, 19.2, 4, PLASTER);
  shell(b, [12, 7, 17, 12], [[14, 7, 15, 7], [12, 9, 12, 10]], { eaves: 9, ridge: 11.2, ceil: 3.4 }); b.box(15.4, 10.6, 0, 16.7, 11.7, 3.4, WOOD); b.box(12.8, 10.6, 0, 13.6, 11.4, 0.9, WOOD); b.box(17, 7.2, 0, 17.4, 15, 5, PLASTER); shut(b, [17.4, 7, 22, 15], { face: 'x' });
  b.walk(-20, 17.3, -4, 19); b.walk(-20, 16, -12, 17.35); b.box(-20.3, 16, 0, -20, 19, 4, PLASTER); b.box(-20, 19, 0, -4, 19.2, 4, PLASTER, { solid: true });
  // south side: paper shop, two shut houses, the dye house
  shell(b, [-20, -15, -13, -7], [[-17.3, -7, -15.7, -7], [-19.4, -15, -18.4, -15]]); b.box(-17.6, -11.4, 0, -13.4, -10.9, 0.9, WOOD); for (let i = 0; i < 5; i++) { const x = -17.4 + i * 0.95; b.box(x - 0.2, -14.4, 0, x + 0.2, -14.1, 1.3, PAPER); b.box(x - 0.13, -14.36, 1.3, x + 0.13, -14.12, 1.62, PAPER, { solid: false }); } b.box(-15, -9.2, 0, -13.4, -8.4, 1.7, PAPER);
  b.box(-13, -15, 0, -12.6, -7.2, 5, PLASTER); shut(b, [-12.6, -15, -8, -7], { face: 'x' }); b.box(-8, -15, 0, -7.6, -7.2, 5, PLASTER); shut(b, [-7.6, -15, -1.6, -7], { face: 'x' }); b.box(-1.6, -15, 0, 0, -7.2, 4, PLASTER);
  b.walk(-20, -16.6, 0, -15); b.box(-20.3, -16.8, 0, -20, -15, 4, PLASTER); b.box(-20, -16.85, 0, 0, -16.6, 3.6, PLASTER);
  shell(b, [0, -21, 16, -7], [[6.8, -7, 9.2, -7], [0, -16.4, 0, -15.2]], { eaves: 3.2, roof: false, ceil: 0 }); b.box(0.2, -20.8, 3.0, 15.8, -17, 3.2, TILE, { solid: false }); b.roof(0, -21, 16, -16.6, 3.2, 5, 'x', TILE); for (const x of [2.4, 6, 9.6, 13.2]) { b.box(x - 0.1, -17.2, 0, x + 0.1, -17, 3.1, WOOD); b.box(x - 0.7, -20, 0, x + 0.7, -18.6, 0.95, WOOD * 1.3); }
  for (const y of [-9.8, -11.2, -12.6, -14, -15.4]) for (const x of [2.2, 9.4]) { b.solid(x, y - 0.04, x + 4.4, y + 0.04); for (let i = 0; i < 4; i++) b.box(x + i * 1.1 + 0.04, y - 0.015, 0.25 + ((i * 7 + x) % 3) * 0.08, x + i * 1.1 + 1.06, y + 0.015, 2.5, CLOTH, { solid: false }); b.box(x - 0.1, y - 0.04, 2.5, x + 4.5, y + 0.04, 2.58, WOOD, { solid: false }); for (const p of [-0.1, 4.4]) b.box(x + p, y - 0.05, 0, x + p + 0.1, y + 0.05, 2.6, WOOD); }
  b.box(16, -15, 0, 17, -7.2, 4, PLASTER); b.walk(17, -15, 19, -6.8); b.box(19, -15, 0, 19.3, -7, 4, PLASTER); b.box(17, -15.4, 0, 19, -15, 4, PLASTER); b.box(17.3, -15, 0, 18.7, -14.94, 2.6, DOOR, { solid: false }); shut(b, [19.3, -14, 22, -7], { eaves: 4.6, ridge: 6.2, face: 'x' });
  b.box(22, 3, 0, 22.4, 7, 4.4, PLASTER); b.box(22, -7, 0, 22.4, -3, 4.4, PLASTER); b.box(-22.4, -7, 0, -22, -3, 4.4, PLASTER); shut(b, [-25, 7.4, -20.3, 13], { face: 'x' }); shut(b, [-26, -14, -20.3, -7], { face: 'x' });
  for (const x of [-10, 4.8, 9.4]) { b.box(x - 0.06, 6.3, 0, x + 0.06, 6.42, 2.8, WOOD); b.box(x - 0.18, 6.18, 2.4, x + 0.18, 6.54, 2.8, PAPER * 0.7, { solid: false }); } for (const [x, y] of [[-11.5, 6.4], [-11.1, 5.9], [0.4, -6.4], [12.6, -6.3], [13.2, -6.5]]) b.box(x - 0.28, y - 0.28, 0, x + 0.28, y + 0.28, 0.85, WOOD);
  b.at(0, 0);
}
/* where somebody is, for the readout */
export const place = (x, y) => { const u = x - CX, v = y - CY; if (y > -15) return 'the manor'; if (y > -24 && y <= -15) return 'Main Street'; if (Math.abs(x) < 1.1 && y > -38) return 'the alley'; if (x < -33) return 'South Street'; if (v > 16 && u < -4) return 'the back lane'; if (u > -20 && u < -12 && v > 7) return 'the pawnshop'; if (u > -4 && u < 10 && v > 7) return 'the inn'; if (u > 12 && u < 17 && v > 7) return 'the watchtower'; if (u > -20 && u < -13 && v < -7 && v > -15) return 'the paper shop'; if (u > 0 && u < 16 && v < -7) return 'the dye house'; if (v < -15) return 'the back lane'; return 'Canal Street'; };
