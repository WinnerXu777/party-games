// The plan of the larger city: where its new streets, pits and waters lie, and the colour of the soil there. Numbers only, so that the ground, the water and the walker can all ask it.
/** new streets: [width, how soft the edge is, how deep the ruts are (0 to 1), the way] */
export const ROADS = [
  [3.0, 1.0, 0.4, [[-106, 14], [-84, 14]]], [3.0, 1.0, 0.4, [[84, 14], [103, 14]]], [3.3, 1.2, 0.5, [[-190, 15], [-157, 14], [-138, 14], [-106, 14]]],
  [2.7, 1.0, 0.5, [[-72, 14], [-71, 50], [-74, 96], [-72, 140], [-70, 153]]], [2.7, 1.0, 0.5, [[72, 14], [73, 48], [70, 96], [74, 140], [72, 153]]],
  [6.0, 1.2, 1.0, [[-103, 154], [-40, 155], [30, 153], [103, 154]]],
  [3.2, 1.4, 0, [[-71, 47.5], [-55, 48], [-52, 54], [-54, 74], [-51, 95]]], [2.0, 0.7, 0, [[-73, 118], [-65, 118], [-62, 123.5], [-50, 123.5], [-47, 119], [-38, 119], [-30, 114]]],
  [6.5, 2.2, 0, [[-76, 72], [-96, 72]]], [2.6, 0.9, 0, [[-74, 103], [-88, 105], [-93, 112], [-92, 126], [-97, 137], [-95, 150]]], [5, 3, 0, [[-90, 33], [-90, 14]]], [6, 2, 0, [[-90, 2], [-90, 12]]],
  [3.6, 1.2, 0.3, [[72, 80], [44, 80], [41, 72]]], [2.2, 0.9, 0, [[73, 112], [66, 112], [62, 106], [50, 104], [40, 110], [39, 124], [42, 138], [56, 142], [67, 136], [73, 134]]],
  [3.0, 1.0, 0, [[73, 53], [88, 54], [92, 60], [91, 92]]], [3.4, 1.2, 0.5, [[72, 102], [84, 108], [92, 124], [95, 150]]], [4.5, 2, 0.3, [[90, -9], [90, 42]]],
  [7, 3, 0.4, [[-30, 166], [36, 166]]], [5, 2, 0.3, [[-72, 156], [-72, 172]]], [3, 1.5, 0, [[74, 156], [74, 174]]],
  [3.0, 1.4, 0.3, [[-131, 12], [-131, -22]]], [2.2, 1.2, 0, [[-130, 16], [-129, 40], [-132, 60], [-130, 84]]], [5, 2.5, 0.4, [[-160, 15], [-166, 22], [-168, 44]]], [4, 2, 0.3, [[-166, 14], [-168, -14]]],
  [1.9, 1.1, 0, [[-3, -94], [-24, -92], [-50, -91.5], [-88, -93]]], [2.2, 1.2, 0.4, [[3, -97], [44, -97], [100, -98]]], [2.6, 1.2, 0.5, [[2, -112], [-20, -116], [-34, -128], [-36, -150], [-44, -176]]], [2.6, 1.4, 0.2, [[5, -118], [24, -132], [40, -142]]]
];
/** soil of another colour: [x, y, half width, half depth, colour (1 is the soil as it is)] */
export const SOIL = [
  [-52, 73, 13, 24, [1.28, 1.24, 1.16]], [-52, 95, 7, 5, [1.5, 1.45, 1.32]], [-91, 72, 14, 20, [0.72, 0.64, 0.56]], [-92, 122, 14, 24, [1.42, 1.44, 1.42]], [-90, 30, 14, 15, [1.30, 1.12, 0.74]],
  [53, 64, 14, 12, [1.16, 1.02, 0.82]], [91, 78, 9, 9, [0.72, 0.62, 0.84]], [88, 122, 15, 23, [1.36, 1.08, 0.72]], [90, 32, 13, 13, [0.62, 0.55, 0.48]], [90, -3, 13, 10, [0.66, 0.58, 0.5]],
  [-78, 173, 24, 10, [0.66, 0.68, 0.72]], [2, 172, 38, 13, [1.22, 1.08, 0.84]], [76, 174, 26, 10, [0.80, 0.74, 0.68]],
  [-131, 50, 12, 32, [0.84, 0.80, 0.78]], [-169, 30, 17, 26, [1.06, 0.66, 0.48]], [-131, -10, 11, 14, [0.90, 0.84, 0.74]], [-58, -142, 26, 30, [1.24, 1.04, 0.76]], [54, -146, 17, 17, [1.16, 0.96, 0.74]], [36, -91, 14, 7, [1.26, 1.14, 0.86]]
];
/** holes with upright sides: [x0, x1, y0, y1, floor] or, for a ramp, [.., floor at y0 (or x0), floor at y1 (or x1), 'x' or 'y'] */
export const PITS = [];
const pit = (...p) => PITS.push(p);
export const TOMB = { x: -58, y: -142, w: 13, d: 11, z: -5.6 };
{ const { x, y, w, d, z } = TOMB; pit(x - w / 2, x + w / 2, y - d / 2, y + d / 2, z); pit(x - 2.6, x + 2.6, y + d / 2, y + d / 2 + 15, z, 0, 'y'); pit(x - 2.2, x + 2.2, y - d / 2 - 15, y - d / 2, 0, z, 'y'); pit(x + w / 2, x + w / 2 + 13, y - 1.7, y + 1.7, z, 0, 'x'); pit(x - w / 2 - 13, x - w / 2, y - 1.7, y + 1.7, 0, z, 'x'); }
/** the pit in which a chariot is laid down with its horses */
export const CHARIOT_PIT = [-37.6, -33.2, -165.6, -159.4, -1.5]; pit(...CHARIOT_PIT);
/** the houses half in the ground, west of the wall: the middle of the room, its size, and where its ramp goes down from */
export const SUNKEN = [{ x: -124, y: 27, w: 4.4, d: 4, to: 'w' }, { x: -139, y: 33, w: 3.8, d: 3.6, to: 'e' }, { x: -122.6, y: 43, w: 5, d: 3.8, to: 's' }, { x: -139.6, y: 51, w: 4.6, d: 4.4, to: 's' }, { x: -125, y: 60, w: 3.6, d: 3.6, to: 'w' }, { x: -138.6, y: 70, w: 5.4, d: 4, to: 'e' }, { x: -123.4, y: 77, w: 4, d: 4.4, to: 's' }].map(h => ({ ...h, z: -0.95 }));
for (const { x, y, w, d, to, z } of SUNKEN) { pit(x - w / 2, x + w / 2, y - d / 2, y + d / 2, z); if (to === 's') pit(x - 0.65, x + 0.65, y - d / 2 - 2.6, y - d / 2, 0, z, 'y'); else if (to === 'w') pit(x - w / 2 - 2.6, x - w / 2, y - 0.65, y + 0.65, 0, z, 'x'); else pit(x + w / 2, x + w / 2 + 2.6, y - 0.65, y + 0.65, z, 0, 'x'); }
/** the same for the captives behind the north road */
export const DENS = [{ x: 61, y: 176, w: 4, d: 3.2, to: 's' }, { x: 70.4, y: 178.4, w: 3.6, d: 3, to: 's' }, { x: 88, y: 177, w: 4.2, d: 3.2, to: 's' }].map(h => ({ ...h, z: -0.8 })); for (const { x, y, w, d, z } of DENS) { pit(x - w / 2, x + w / 2, y - d / 2, y + d / 2, z); pit(x - 0.6, x + 0.6, y - d / 2 - 2.2, y - d / 2, 0, z, 'y'); }
/** holes where clay is dug, and the trench for the pipes of the north road */
for (const p of [[-180.4, -174.6, 36, 41, -1.2], [-174.6, -172.4, 37.4, 39.4, -1.2, 0, 'x'], [-64, -38, 157.6, 158.7, -0.5], [-102, -96.6, 24, 24, 0]]) if (p[2] !== p[3]) pit(...p);
/** the canal that leads from the river past the western suburb, and the pond of the palace garden */
export const CANAL = { from: -66, to: 104, x: y => -150 + 3.4 * Math.sin(y / 31), half: 3.1 }, POND = { x: 53, y: 123.5, a: 8.4, b: 11 };
/** how far from the middle of the canal; the distance from the edge of the pond (below 0: in it) */
export const toCanal = (x, y) => Math.hypot(x - CANAL.x(Math.min(y, CANAL.to)), Math.max(0, y - CANAL.to)), toPond = (x, y) => { const u = (x - POND.x) / POND.a, v = (y - POND.y) / POND.b, r = Math.hypot(u, v), a = Math.atan2(v, u); return (r - 1 - 0.10 * Math.sin(3 * a + 1) - 0.06 * Math.sin(5 * a)) * 9; };
/** the floor of a hole at this spot, or null */
export function hole(x, y) { let f = null; for (const [a, b, c, d, z, e, way] of PITS) { if (x < a || x > b || y < c || y > d) continue; const h = way ? z + (e - z) * (way === 'x' ? (x - a) / (b - a) : (y - c) / (d - c)) : z; if (f === null || h < f) f = h; } return f; }
/** the lines that the net of the ground must have so that the sides of the holes stand upright */
export const LINES = [[], []]; for (const [a, b, c, d] of PITS) { LINES[0].push(a - 0.02, a + 0.001, b - 0.001, b + 0.02); LINES[1].push(c - 0.02, c + 0.001, d - 0.001, d + 0.02); }
/** how much of a street is here, and of ruts */
const bounds = ROADS.map(([w, s, , p]) => [Math.min(...p.map(q => q[0])) - w - s, Math.max(...p.map(q => q[0])) + w + s, Math.min(...p.map(q => q[1])) - w - s, Math.max(...p.map(q => q[1])) + w + s]);
export function street(x, y) {
  let best = 0, rut = 0; for (const [i, [w, soft, deep, p]] of ROADS.entries()) { const b = bounds[i]; if (x < b[0] || x > b[1] || y < b[2] || y > b[3]) continue; let m = 1e9; for (let k = 0; k < p.length - 1; k++) { const [ax, ay] = p[k], dx = p[k + 1][0] - ax, dy = p[k + 1][1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); m = Math.min(m, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } let q = Math.max(0, Math.min(1, (w + soft - m) / (2 * soft))); q = q * q * (3 - 2 * q); if (q > best) best = q; if (deep * q > rut) rut = deep * q; } return [best, rut];
}
export function soil(x, y) { let c = [1, 1, 1]; for (const [a, b, w, d, k] of SOIL) { const r = Math.hypot((x - a) / w, (y - b) / d); if (r > 1.1) continue; let t = Math.max(0, Math.min(1, (1.1 - r) / 0.45)); t = t * t * (3 - 2 * t); c = c.map((v, i) => v + (k[i] - v) * t); } return c; }
/** the edge of the world one can walk in */
export const EDGE = { x0: -187, x1: 118, y0: -178, y1: 199 };
