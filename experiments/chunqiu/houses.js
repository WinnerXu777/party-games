// A house of Wu or Yue: rooms side by side, walls, doors, windows, floor and roof. Every house can be walked into.
import { C, PI, U, abs, at, beam, box, ground, hypot, max, min, mix, pole, room, round, small, spot, stop, trunk, turned } from './kit.js';
import { boards, column, door, earth, hip, outward, post, railing, saddle, steps, tiled, wall } from './parts.js';
import { ROOMS } from './rooms.js';
/** name: what the page says inside. rooms: [[kind, width, name], ...] from west to east, or kind: a function(w, d).
 *  lift: floor height above the ground; piles: how deep they go (stands on piles when given). skin: what the walls are of. enter: which rooms have a front door. */
export function house(o) {
  const { name, rooms, d = 5, h = 2.5, lift = .16, piles = null, skin = 'daub', roof = 'saddle', rise = 2.3, porch = 1.1, enter = [0], doorKind = 'plank', back = null, tint = [1, 1, 1], straw = [1, 1, 1], stair = true, windows = true, frame = C.dark, eave = .62, court = false, rail = true, bird = false, t = .2 } = o;
  const w = rooms.reduce((s, r) => s + r[1], 0), z = lift, X = -w / 2, D = d / 2, top = z + h, xs = []; let x = X; for (const r of rooms) { xs.push([x, x + r[1]]); x += r[1]; }
  // floor
  if (piles !== null) { const nx = max(2, round(w / 2.3)), ys = [-D - (porch ? porch - .12 : 0), -D + .12, 0, D - .12]; for (let i = 0; i <= nx; i++) for (const y of ys) post(mix(X + .12, -X - .12, i / nx), y, -piles, z - .14, .12, C.log); for (const y of ys) trunk('log', [X - .25, y, z - .24], [-X + .25, y, z - .24], .1, { tint: C.dark }); boards(X, -D - porch, -X, D, z); }
  else { box('earthTop', X - .25, -D - porch, -.3, -X + .25, D + .25, z, { r: .05 }); beam('log', [X - .25, -D - porch, z - .07], [-X + .25, -D - porch, z - .07], .16, .16, { tint: C.dark }); ground(X - .25, -D - porch - .05, -X + .25, D + .25, z); }
  // walls: front, back, sides, between
  const DW = doorKind === 'lacquer' ? 1.4 : 1.15, DH = 2.05, front = [], rear = [];
  rooms.forEach((r, i) => { const [a, b] = xs[i], c = (a + b) / 2, W = b - a; if (enter.includes(i)) { front.push([c - DW / 2, c + DW / 2, z, z + DH, 'door']); door(c - DW / 2, c + DW / 2, -D, z, z + DH, doorKind); if (windows && W > 3.6) for (const s of [-1, 1]) front.push([c + s * (W / 2 - .62) - .33, c + s * (W / 2 - .62) + .33, z + 1.05, z + 1.75, 'window']); } else if (windows) front.push([c - .5, c + .5, z + 1.0, z + 1.8, 'window']); if (back === i) { rear.push([c - .5, c + .5, z, z + DH, 'door']); door(c - .5, c + .5, D, z, z + DH, doorKind); } });
  const W = { t, mat: skin, tint, frame }; wall(X, -X, -D, z, top, { ...W, holes: front }); outward(1, () => wall(X, -X, D, z, top, { ...W, holes: rear }));
  at(X, 0, 0, PI / 2, () => outward(1, () => wall(-D, D, 0, z, top, { ...W, holes: windows ? [[D * .30, D * .30 + .8, z + 1.1, z + 1.8, 'window']] : [] }))); at(-X, 0, 0, PI / 2, () => wall(-D, D, 0, z, top, { ...W, holes: windows ? [[D * .30, D * .30 + .8, z + 1.1, z + 1.8, 'window']] : [] }));
  for (let i = 1; i < rooms.length; i++) at(xs[i][0], 0, 0, PI / 2, () => wall(-D, D, 0, z, top, { ...W, t: .2, mat: skin === 'daub' ? 'daub' : 'wattle', holes: [[-d / 4 - .5, -d / 4 + .5, z, z + 2.0, 'open']] }));
  // porch, steps, roof
  if (porch > .6) { const n = max(1, round(w / 3)); for (let i = 0; i <= n; i++) { const px = mix(X + .14, -X - .14, i / n); (doorKind === 'lacquer' ? (a, b, c, e) => column(a, b, c, e, .13) : (a, b, c, e) => { post(a, b, c, e, .09); stop(a - .08, b - .08, a + .08, b + .08, c, e); })(px, -D - porch + .16, z, top - (porch - .16) * (roof === 'saddle' ? 0 : 0)); } beam('log', [X - .15, -D - porch + .16, top], [-X + .15, -D - porch + .16, top], .13, .16, { tint: C.dark }); for (const px of [X + .14, -X - .14]) beam('log', [px, -D - porch + .16, top], [px, -D, top], .11, .14, { tint: C.dark }); }
  const y0 = -D - (porch > .6 ? porch - .16 : 0); if (roof === 'saddle') saddle(w, y0, D, top, rise, { tint: straw, eave, gable: skin === 'daub' ? 'wattle' : skin }); else if (roof === 'hip') hip(w, y0, D, top, rise, { tint: straw, eave, bird }); else if (roof === 'tiled') at(0, (y0 + D) / 2, 0, 0, () => tiled(w, D - y0, top + .12, rise, { eave: 1 }));
  if (roof !== 'saddle') for (let i = 0; i <= max(1, round(w / 3)); i++) { const px = mix(X + .1, -X - .1, i / max(1, round(w / 3))); beam('log', [px, y0, top + .06], [px, D, top + .06], .14, .18, { tint: C.dark }); }
  if (stair) for (const i of enter) { const c = (xs[i][0] + xs[i][1]) / 2; if (lift > .3 && stair !== true) { steps(c, -D - porch - stair[1], -D - porch, stair[0], z, 1.5); } }
  if (piles !== null && porch > .6 && rail) { const e = -D - porch + .08, gaps = enter.map(i => (xs[i][0] + xs[i][1]) / 2); let a = X + .1; for (const g of [...gaps, null]) { const b = g === null ? -X - .1 : g - .85; if (b - a > .5) railing([a, e, z], [b, e, z], { block: true }); a = g + .85; } for (const s of [-1, 1]) railing([s * (w / 2 - .06), e, z], [s * (w / 2 - .06), -D, z], { block: true }); }
  // what is in the rooms
  rooms.forEach(([kind, W, label], i) => at((xs[i][0] + xs[i][1]) / 2, 0, z, 0, () => { room(label ? `${name}: ${label}` : name, -W / 2 + .1, -D + .1, W / 2 - .1, D - .1, 0, h); typeof kind === 'function' ? kind(W - .3, d - .3) : ROOMS[kind](W - .3, d - .3); }));
}
