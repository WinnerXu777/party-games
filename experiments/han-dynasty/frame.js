// The frame of the Han city: how far it reaches, where its waters lie, how high the land is and what covers it.
import { clamp, mix, unit, floor, solid, sheet, box, U, at } from './kit.js';

/** the part of the land that is flat and finely made */
export const FLAT = { x0: -186, y0: -166, x1: 180, y1: 124 };
/** how far one can walk on the ground; on the walls (high) one may go to their outer edge */
export const EDGE = { x0: -176, x1: 161, y0: -152, y1: 111, high: { x0: -176, x1: 174, y0: -152, y1: 122 } };
export const RIVER = { y0: -51, y1: -30, z: -1.55 };
/** the Yang canal along the west wall, the ring of water round the Biyong, the pond in the garden of the rich */
export const CANAL = { x: -89, half: 4, y1: 400 }, MOAT = { x: -46, y: -112, r0: 17.5, r1: 21.5 }, POND = { x: 142, y: 45, rx: 10.5, ry: 7.5 };
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }, near = (x, l) => l.some(v => Math.abs(x - v) < .02);
const wob = (x, y) => Math.sin(x * .013 + 1.3) * Math.cos(y * .011) + .5 * Math.sin(x * .031 - y * .027 + 2) + .25 * Math.sin(x * .07 + y * .06);
/** how far x lies outside the straight part of the river */
const off = x => Math.max(0, x - 168, -174 - x), wideOf = x => 10.5 + smooth(0, 330, off(x)) * 14;
/** the middle of the river bends when it has left the city */
export const bend = x => -40.5 - smooth(8, 630, off(x)) * (x > 0 ? 150 : 90) - smooth(0, 130, off(x)) * 6 * Math.sin(x * .02);
const quayAt = x => x > -95 && x < 170;
/** how far one is from the made waters: canal, moat, pond (below 0: in it) */
export const pondAt = (x, y, more = 0) => (Math.hypot((x - POND.x) / (POND.rx + more), (y - POND.y) / (POND.ry + more)) - 1) * POND.ry;
export const made = (x, y) => Math.min(y > -33 && y < CANAL.y1 ? Math.abs(x - CANAL.x) - CANAL.half : 99, Math.abs(Math.hypot(x - MOAT.x, y - MOAT.y) - (MOAT.r0 + MOAT.r1) / 2) - (MOAT.r1 - MOAT.r0) / 2, pondAt(x, y));
/** the height of the land */
export function land(x, y) {
  const c = bend(x), wide = wideOf(x), d = Math.abs(y - c), city = Math.max(FLAT.x0 - x, x - FLAT.x1, y - FLAT.y1, FLAT.y0 - y); let h = 0;
  if (city > 0) { const f = smooth(0, 120, city); h = f * (1.2 + 1.6 * wob(x, y)); const q = Math.sign(x) * Math.max(0, Math.abs(x) - 100), n = smooth(260, 900, y + Math.abs(q) * .12), s = smooth(480, 1300, -y); const rg = 1 - Math.abs(Math.sin(x * .0063 + .8 * Math.sin(y * .004)) * Math.cos(y * .0052 + x * .0021)), r2 = 1 - Math.abs(Math.sin(x * .019 + y * .013 + 1.5 * Math.sin(y * .011))), r3 = 1 - Math.abs(Math.sin(x * .043 - y * .037)); h += n * (24 + 62 * rg * rg + 20 * r2 * rg + 7 * r3 * r2) + s * (120 + 60 * wob(x * .8, y * .9)) + smooth(560, 1500, Math.abs(x)) * (35 + 30 * wob(x * .7 + 50, y)); }
  if (d < wide + 9) h = mix(h, -2.9, y > c && quayAt(x) ? smooth(wide + .02, wide - .4, d) : smooth(wide + 5, wide - 3, d));
  if (Math.abs(x - CANAL.x) < 12 && y > -33 && y < CANAL.y1) { const e = Math.abs(x - CANAL.x) - CANAL.half; h = mix(h, -2.9, (y < 112 ? smooth(.36, .02, e) : smooth(5, -1.5, e)) * smooth(CANAL.y1, CANAL.y1 - 60, y)); }
  const w = Math.min(Math.abs(Math.hypot(x - MOAT.x, y - MOAT.y) - 19.5) - 2, pondAt(x, y)); if (w < 1.6) h = mix(h, -2.9, smooth(1.55, 1.2, w)); // its rim is paved: see ring()
  return h;
}
export const slopeOf = (x, y) => { const e = .6; return unit([(land(x - e, y) - land(x + e, y)) / (2 * e), (land(x, y - e) - land(x, y + e)) / (2 * e), 1]); };
/** where the net of the land needs a line exactly */
export const LINES = { x: [-93.36, -93, -85, -84.64], y: [-30, -30.4, -51] };

// ---- what covers the ground: [x0, y0, x1, y1, kind], the last one that fits counts. Around them grass outside the walls, earth inside
/** gardens and grass between the houses of the potters */
export const GREENS = [[-111, -78, -99, -72], [-141, -84.4, -120, -79.4], [-167, -91, -157, -72], [-107, -107, -93, -101], [-167, -139, -157, -118.6], [-125, -139, -112, -127], [-139, -118, -123.4, -112.6], [-110, -118.6, -102, -113], [-97, -139, -93, -72], [-153, -99, -146, -93]];
const OVER = [
  // inside the wall, east of the palace
  [79, 24, 121, 65, 'dirt'], [124, 25, 160, 61, 'grass'], [66.5, 44, 80, 110, 'dirt'], [148, 90, 162, 112, 'grass'], [122, 96, 127, 112, 'grass'],
  // the quay before the south wall, the towpath, the west suburb
  [-84.6, -29, -77, 112, 'dirt'], [-104, -28, -93.4, 100, 'dirt'], [-178, 38.4, -93.4, 45.8, 'dirt'], [-152, 2, -104, 38.6, 'dirt'], [-141, 45, -127, 60, 'dirt'], [-176, 45, -158, 66, 'dirt'], [-110, 45, -104, 100, 'dirt'],
  // south of the river: the road along it, the roads to the schools, the horse market, the potters
  [-172, -71, 160, -65.4, 'dirt'], [-26, -58, 26, -51, 'dirt'], [-5, -150, 5, -51, 'dirt'], [12, -140, 82, -78, 'dirt'], [-50, -92, -42, -70, 'dirt'], [-12, -115, 0, -109, 'dirt'], [88, -116, 156, -70, 'dirt'], [-168, -140, -92, -70, 'dirt'], [113, -66, 123, -51, 'dirt'], [-9, -152, 9, -136, 'dirt'], ...GREENS.map(g => [...g, 'grass']),
  [20.5, -78, 79.6, -70, 'dirt'] // the students' market
];
export function kindAt(x, y, h, up) {
  if (h < -.35) return 'gravel'; if (up < .93) return 'grass';
  if (x > -67 && x < 163 && y > -31 && y < 112) { if (Math.abs(x) < 66.5 && Math.abs(x) > 44 && y > 45) return Math.sin(x * .9) + Math.sin(y * .7 + x * .3) > .4 ? 'grass' : 'dirt'; let k = 'dirt'; for (const o of OVER) if (x > o[0] && x < o[2] && y > o[1] && y < o[3]) k = o[4]; return k; }
  if (x > FLAT.x0 && x < FLAT.x1 && y > FLAT.y0 && y < FLAT.y1) { let k = 'grass'; for (const o of OVER) if (x > o[0] && x < o[2] && y > o[1] && y < o[3]) k = o[4]; return k; }
  const cx = Math.floor(x / 34 + .3 * Math.sin(y * .02)), cy = Math.floor(y / 26), v = Math.abs(Math.sin(cx * 12.9 + cy * 78.2) * 437.5) % 1; return Math.hypot(x, y) > 1100 ? 'grass' : v < .5 ? 'field' : v < .85 ? 'grass' : 'dirt';
}

/** all water as one net for look.js: points, triangles, distance to the shore */
export function waterNet() {
  const p = [], t = [], s = [], strip = (n, m, P, S) => { const o = p.length; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { p.push(P(i / n, j / m)); s.push(S(i / n, j / m)); if (i && j) { const a = o + i * (m + 1) + j, b = a - m - 1; t.push(b - 1, a - 1, a, b - 1, a, b); } } };
  const xs = []; for (let x = -1500; x <= 1500; x += x > -200 && x < 200 ? 4 : 25) xs.push(x);
  strip(xs.length - 1, 12, (u, v) => { const x = xs[Math.round(u * (xs.length - 1))], q = quayAt(x), w = v * 2 - 1; return [x, bend(x) + w * (w > 0 && q ? 10.55 : wideOf(x) + (q ? 3 : 7))]; }, (u, v) => { const q = quayAt(xs[Math.round(u * (xs.length - 1))]); return (1 - Math.abs(v * 2 - 1)) * (v > .5 && q ? 4 : 1.5); });
  strip(100, 4, (u, v) => { const y = mix(-29.95, CANAL.y1, u); return [CANAL.x + (v * 2 - 1) * (y < 112 ? 4.05 : 7), y]; }, (u, v) => (1 - Math.abs(v * 2 - 1)) * 4);
  strip(72, 3, (u, v) => { const a = u * 6.28319, r = mix(MOAT.r0 - .1, MOAT.r1 + .1, v); return [MOAT.x + Math.cos(a) * r, MOAT.y + Math.sin(a) * r]; }, (u, v) => (1 - Math.abs(v * 2 - 1)) * 4);
  strip(48, 4, (u, v) => { const a = u * 6.28319; return [POND.x + Math.cos(a) * (POND.rx + .15) * v, POND.y + Math.sin(a) * (POND.ry + .15) * v]; }, (u, v) => (1 - v) * 4);
  for (let i = 0; i < t.length; i += 3) { const [a, b, c] = [p[t[i]], p[t[i + 1]], p[t[i + 2]]]; if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) [t[i + 1], t[i + 2]] = [t[i + 2], t[i + 1]]; } // all look up
  return [p, t, s];
}
/** is water near enough to need a mirror? */
export const wet = (x, y, z) => { const d = Math.min(Math.max(0, Math.abs(y + 40.5) - 10.5), made(x, y)); return d < (x > -77 && x < 163 && y > -10 && z < 7 ? 14 : 58); };

/** a paved rim round a pond or a ring of water: P(a, r) a point of it, from r0 (at the water) to r1; the wall goes down into the water */
export function ring(P, r0, r1, n, { m = 'slab', wall = 'ashlar', tint = '#8f897b', z = .03, skip = () => false } = {}) {
  const Q = (a, r) => { const p = P(a, r); return [...p, z]; }, out = r1 > r0;
  sheet(m, (u, v) => Q(v * 6.28319, mix(r0, r1, u)), Math.max(1, Math.round(Math.abs(r1 - r0) / 1.2)), n, { tint, normal: () => [0, 0, 1], uv: (u, v, p) => [p[0], p[1]] });
  sheet(wall, (u, v) => { const p = P(v * 6.28319, r0); return [p[0], p[1], mix(-3.1, z, u)]; }, 2, n, { tint: '#857f70', both: true, uv: (u, v, p) => [v * n * .8, p[2]] });
  // floors are upright boxes: small ones, side by side along the rim
  for (let i = 0; i < n * 3; i++) for (let r = Math.min(r0, r1) + .3; r < Math.max(r0, r1) + .1; r += .5) { const p = P((i + .5) / (n * 3) * 6.28319, r); if (!skip(p[0], p[1])) floor(p[0] - .42, p[1] - .42, p[0] + .42, p[1] + .42, z); }
  void out;
}
export { smooth };
