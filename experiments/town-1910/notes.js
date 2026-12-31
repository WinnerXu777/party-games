// What the pieces write down while they are made: rooms that are built when a visitor comes near, floors, things in the way, places for people and lamps.
// The kit draws, this file remembers. All of it is in the frame of the piece (within), and is turned into the frame of the town when it is asked for.
import { place, aim, mesh, collect, within, chance } from '../canal-street/kit.js';

export const RADIUS = 0.2, STEP = 0.52;
const book = new Map(); let now = null, job = null, sunlit = null;

/** all rooms() that are met until the next open() belong to this part of the town */
export const open = name => { now = name; book.set(name, []); };
export const jobs = name => book.get(name) || [];
export const everyJob = () => [...book.values()].flat();
export const shut = name => { book.delete(name); streetSpots.delete(name); };

/** a piece says: here is something to go into. make() draws it, and calls floor, bar, lamp and spot. low, high: which heights (of the eyes) are in this room, where one lies over another. box: x0, y0, x1, y1 of the piece in its own frame */
export function rooms(name, box, make, { seed = 1, solid = true, low = -1, high = 12 } = {}) {
  const list = book.get(now); if (!list) return; const at = place([0, 0, 0]), X = aim([1, 0, 0]), Y = aim([0, 1, 0]), angle = Math.atan2(-Y[0], Y[1]), mirrored = X[0] * Math.cos(angle) + X[1] * Math.sin(angle) < 0;
  if (list.some(j => j.name === name && Math.hypot(j.at[0] - at[0], j.at[1] - at[1], j.at[2] - at[2]) < 0.01)) return;      // the far and the near version of a piece say it twice
  const c = Math.cos(angle), s = Math.sin(angle), m = mirrored ? -1 : 1, out = (x, y, z = 0) => [at[0] + m * c * x - s * y, at[1] + m * s * x + c * y, at[2] + z], corners = [[box[0], box[1]], [box[2], box[1]], [box[0], box[3]], [box[2], box[3]]].map(p => out(...p));
  list.push({ name, seed, box, solid, low, high, at, angle, mirrored, make, out, back: (x, y) => { const dx = x - at[0], dy = y - at[1]; return [m * (c * dx + s * dy), -s * dx + c * dy]; }, reach: [Math.min(...corners.map(p => p[0])), Math.min(...corners.map(p => p[1])), Math.max(...corners.map(p => p[0])), Math.max(...corners.map(p => p[1]))], floors: null, bars: [], lamps: [], spots: [], goals: [] });
}
const local = (...p) => { const q = place(p); const [x, y] = job.back(q[0], q[1]); return [x, y, q[2] - job.at[2]]; };
const flat = (x0, y0, x1, y1, z) => { const a = local(x0, y0, z), b = local(x1, y1, z); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), a[2], a, b]; };
/** a floor to stand on, z high. to: the height at its far end, along y ('y') or x ('x'): a stair */
export function floor(x0, y0, x1, y1, z, { to = null, along = 'y', street = false } = {}) { if (!job) return; const [a, b, c, d, h, p, q] = flat(x0, y0, x1, y1, z), f = { a, b, c, d, z: h, street }; if (to !== null) { const turned = Math.abs(p[0] - local(x0 + 1, y0, z)[0]) < 0.5, ax = (along === 'x') !== turned ? 0 : 1; Object.assign(f, { ax, from: p[ax], till: q[ax], to: to - z + h }); } job.floors.push(f); }
/** something in the way: x0, y0, x1, y1, from z0 to z1. A z1 that is not over z0 is a height */
export function bar(x0, y0, x1, y1, z0 = 0, z1 = 1.2) { if (!job) return; if (z1 <= z0) z1 += z0; const [a, b, c, d, h] = flat(x0, y0, x1, y1, z0); job.bars.push([a, b, c, d, h, h + z1 - z0]); }
export function lamp(x, y, z, strength = 1, far = 7) { if (job) job.lamps.push({ p: place([x, y, z]), strength, far }); }
/** a place where somebody stands, and which way they look (0: along +y). who: kinds that fit */
export function spot(x, y, z, turn, who, act = 'stand') { const d = aim([Math.sin(turn), Math.cos(turn), 0]), s = { p: place([x, y, z]), turn: Math.atan2(d[0], d[1]), who, act }; if (job) job.spots.push(s); else if (now) { const l = streetSpots.get(now) || streetSpots.set(now, []).get(now); if (!l.some(q => Math.hypot(q.p[0] - s.p[0], q.p[1] - s.p[1]) < 0.05)) l.push(s); } }
const streetSpots = new Map();
/** the places for people out of doors */
export const outside = () => [...streetSpots.values()].flat();
/** a room that the walking test has to reach */
export function goal(name, x, y, z) { if (job) job.goals.push({ name, p: place([x, y, z]) }); }

/** light from doors and windows: [x, y, z, square metres]. Everything drawn from here on gets darker with the way to them */
export function daylight(list, least = 0.05, when = null) { const L = list.map(([x, y, z, a]) => [...place([x, y, z]), a]); sunlit = (p, n) => { if (when && !when(p, n)) return 1; let s = least; for (const [x, y, z, a] of L) { const d2 = (p[0] - x) ** 2 + (p[1] - y) ** 2 + ((p[2] - z) * 1.15) ** 2; s += 0.62 * a / (a + 0.5 + 1.05 * d2); } return Math.min(0.82, s); }; }
export const noDaylight = () => { sunlit = null; };
let patched = false;
export function patch() { if (patched) return; patched = true; collect(true, 1, () => { const P = mesh('stone').constructor.prototype, was = P.point; P.point = function (p, n, u, v, c, open = 1) { return was.call(this, p, n, u, v, c, sunlit ? open * sunlit(place(p), aim(n)) : open); }; }); }

/** draws the inside of a piece and fills in its notes */
export function build(j, near = true) {
  patch(); job = j; Object.assign(j, { floors: [], bars: [], lamps: [], spots: [], goals: [] }); sunlit = null;
  try { return collect(near, j.seed, () => within(j.at, { angle: j.angle, mirrored: j.mirrored }, () => { chance(j.seed, 77); j.make(); })); } finally { job = null; sunlit = null; }
}

// ---- walking. town: { free(x, y), ground(x, y) } is the street, everything else comes from the notes
const over = (j, x, y, m = 0) => x > j.reach[0] - m && x < j.reach[2] + m && y > j.reach[1] - m && y < j.reach[3] + m;
/** the height on which somebody who comes from height z can stand at x, y; null when there is no way */
export function stand(town, x, y, z, list = everyJob()) {
  let best = null, inside = false; const take = h => { if (Math.abs(h - z) <= STEP && (best === null || h > best)) best = h; }, near = [];
  for (const j of list) { if (!j.floors || !over(j, x, y, 2)) continue; const [u, v] = j.back(x, y), h = j.at[2]; near.push([j, u, v]); if (j.solid && u > j.box[0] && u < j.box[2] && v > j.box[1] && v < j.box[3] && z < h + 9) inside = true;
    for (const f of j.floors) { if (u < f.a || u > f.c || v < f.b || v > f.d) continue; if (f.street) { take(town.ground(x, y)); continue; } take(h + ('to' in f ? f.z + (f.to - f.z) * Math.min(1, Math.max(0, ((f.ax ? v : u) - f.from) / (f.till - f.from))) : f.z)); } }
  if (!inside && town.free(x, y, z)) take(town.ground(x, y, z)); if (best === null) return null;
  for (const [j, u, v] of near) for (const b of j.bars) if (u > b[0] - RADIUS && u < b[2] + RADIUS && v > b[1] - RADIUS && v < b[3] + RADIUS && j.at[2] + b[4] < best + 1.6 && j.at[2] + b[5] > best + 0.4) return null;
  return best;
}
/** walks over the whole town on a grid and tells which rooms nobody can get to */
export function reachAll(town, from, cell = 0.17) {
  const list = everyJob(); for (const j of list) if (!j.floors) build(j, false); const byCell = new Map(), B = 6; for (const j of list) for (let a = Math.floor((j.reach[0] - 2) / B); a <= Math.floor((j.reach[2] + 2) / B); a++) for (let b = Math.floor((j.reach[1] - 2) / B); b <= Math.floor((j.reach[3] + 2) / B); b++) { const k = a + ',' + b; if (!byCell.has(k)) byCell.set(k, []); byCell.get(k).push(j); }
  const seen = new Map(), key = (i, k, z) => `${i},${k},${Math.round(z / 0.6)}`, todo = [[Math.round(from[0] / cell), Math.round(from[1] / cell), from[2]]]; seen.set(key(...todo[0]), todo[0]);
  while (todo.length) { const [i, k, z] = todo.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = (i + a) * cell, y = (k + b) * cell, h = stand(town, x, y, z, byCell.get(Math.floor(x / B) + ',' + Math.floor(y / B)) || []); if (h === null) continue; const q = [i + a, k + b, h], s = key(...q); if (!seen.has(s)) { seen.set(s, q); todo.push(q); } } }
  const lost = [], all = list.flatMap(j => j.goals.map(g => ({ ...g, house: j.name, j }))); for (const g of all) { let ok = false; const i = Math.round(g.p[0] / cell), k = Math.round(g.p[1] / cell); for (let a = -4; a <= 4 && !ok; a++) for (let b = -4; b <= 4 && !ok; b++) for (const d of [-0.6, 0, 0.6]) if (seen.has(key(i + a, k + b, g.p[2] + d)) && Math.abs(seen.get(key(i + a, k + b, g.p[2] + d))[2] - g.p[2]) < 0.4) ok = true; if (!ok) lost.push(`${g.house}: ${g.name} (${g.p.map(v => v.toFixed(1))})`); }
  return { houses: list.length, rooms: all.length, lost, cells: seen.size };
}
