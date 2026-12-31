// Who is in the streets and houses, where they stand and which way they go. Nothing in here knows what a person looks like: folk.js draws the people and beasts.js the animals.
// To put other people in, keep this file and change what folk.js does with { kind, walk } and { kind, spot }.
export const KINDS = ['porter', 'clerk', 'elder', 'woman', 'granny', 'boy', 'keeper', 'lady'];
/** words that the houses use for people, and who can be that */
const WHO = { guest: ['clerk', 'elder', 'porter', 'lady', 'woman'], guard: ['porter'], cook: ['keeper', 'woman'], scholar: ['clerk', 'elder'], monk: ['elder'], child: ['boy'] };
export const dice = seed => { let s = seed * 7919 | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const pick = (r, l) => l[Math.floor(r() * l.length)], kindOf = (r, who) => { const k = WHO[who] ? pick(r, WHO[who]) : who; return KINDS.includes(k) ? k : pick(r, KINDS); };
/** these acts need a seat or a bed; the people we have can stand, turn and walk, so nobody is sent there yet */
const SEATED = new Set(['sit', 'weave', 'write', 'read', 'sleep', 'eat', 'lie']);
export const canDo = act => !SEATED.has(act);

// ---- a map of the streets: squares of 40 cm, and how many squares it is to the next wall
export function streets(town, ways, C = 0.4) {
  const x0 = Math.min(...ways.map(w => w[0])), y0 = Math.min(...ways.map(w => w[1])), W = Math.ceil((Math.max(...ways.map(w => w[2])) - x0) / C) + 1, H = Math.ceil((Math.max(...ways.map(w => w[3])) - y0) / C) + 1, room = new Uint8Array(W * H), high = new Float32Array(W * H), at = i => [x0 + (i % W) * C, y0 + Math.floor(i / W) * C], cell = (x, y) => Math.round((y - y0) / C) * W + Math.round((x - x0) / C);
  for (let i = 0; i < W * H; i++) { const [x, y] = at(i); if (!town.free(x, y, 0)) continue; high[i] = town.ground(x, y, 0) ?? 0; room[i] = 255; }
  const next = [1, -1, W, -W]; for (let d = 0; d < 6; d++) { const l = []; for (let i = 0; i < W * H; i++) if (room[i] === 255) { const e = i % W === 0 || i % W === W - 1; if (e || next.some(n => { const v = room[i + n]; return v === undefined || (d === 0 ? v === 0 : v === d); })) l.push(i); } for (const i of l) room[i] = d + 1; } for (let i = 0; i < W * H; i++) if (room[i] === 255) room[i] = 7;
  const ok = (i, r = 2) => i >= 0 && i < W * H && room[i] >= r;
  /** the way from square a to square b, in the middle of the lane rather than along the wall. taste: every walker has a way of their own */
  function way(a, b, taste = 0) {
    const cost = new Map([[a, 0]]), from = new Map(), heap = [[0, a]], B = [b % W, Math.floor(b / W)], far = i => { const dx = Math.abs(i % W - B[0]), dy = Math.abs(Math.floor(i / W) - B[1]); return Math.max(dx, dy) + 0.41 * Math.min(dx, dy); }, push = e => { let i = heap.push(e) - 1; while (i && heap[(i - 1) >> 1][0] > heap[i][0]) { const p = (i - 1) >> 1; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let k = 2 * i + 1; if (k >= heap.length) break; if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++; if (heap[k][0] >= heap[i][0]) break; [heap[k], heap[i]] = [heap[i], heap[k]]; i = k; } } return t; };
    for (let n = 0; heap.length && n < 60000; n++) { const [, i] = pop(); if (i === b) { const l = [b]; while (l[0] !== a) l.unshift(from.get(l[0])); return l; } const c = cost.get(i); if (c < 0) continue; for (const [dx, dy, len] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.41], [1, -1, 1.41], [-1, 1, 1.41], [-1, -1, 1.41]]) { const j = i + dx + dy * W, x = i % W + dx; if (x < 0 || x >= W || !ok(j) || Math.abs(high[j] - high[i]) > 0.34) continue; const rough = 0.9 * (1 + Math.sin((j % W) * 0.13 + taste * 7) * Math.cos(Math.floor(j / W) * 0.11 + taste * 13)), q = c + len * (1 + 5 / (room[j] * room[j]) + rough); if (q < (cost.get(j) ?? 1e9)) { cost.set(j, q); from.set(j, i); push([q + far(j), j]); } } } return null;
  }
  // everything that can be walked to from the first place
  function whole(x, y) { let s = cell(x, y); if (!ok(s)) { let best = 1e9; for (let i = 0; i < W * H; i++) if (ok(i)) { const p = at(i), d = Math.hypot(p[0] - x, p[1] - y); if (d < best) { best = d; s = i; } } } const seen = new Set([s]), l = [s]; for (const i of l) for (const n of next) { const j = i + n; if (!seen.has(j) && ok(j) && Math.abs(high[j] - high[i]) < 0.34 && Math.abs(j % W - i % W) < 2) { seen.add(j); l.push(j); } } return l; }
  return { way, whole, at, cell, room, W };
}
/** a round through the streets as points every 25 cm, without corners */
function round(map, all, r, near = null, long = [14, 60]) {
  for (let tries = 0; tries < 12; tries++) {
    const a = near ?? pick(r, all), A = map.at(a), goals = [a]; for (let n = 0; goals.length < 3 && n < 60; n++) { const g = pick(r, all), p = map.at(g), d = Math.hypot(p[0] - A[0], p[1] - A[1]); if (d > long[0] && d < long[1] && map.room[g] > 2) goals.push(g); } if (goals.length < 3) { near = null; long = [long[0] * 0.7, long[1]]; continue; }
    const taste = r(), legs = goals.map((g, i) => map.way(g, goals[(i + 1) % goals.length], taste + i * 0.37)); if (legs.some(l => !l)) continue; let p = legs.flatMap(l => l.slice(1)).map(map.at); if (p.length < 24) continue;
    for (let k = 0; k < 14; k++) p = p.map((q, i) => { const u = p[(i + p.length - 1) % p.length], v = p[(i + 1) % p.length], n = [(u[0] + 2 * q[0] + v[0]) / 4, (u[1] + 2 * q[1] + v[1]) / 4]; return map.room[map.cell(...n)] > 1 ? n : q; });
    const out = []; let left = 0; p.forEach((q, i) => { const v = p[(i + 1) % p.length], d = Math.hypot(v[0] - q[0], v[1] - q[1]); for (; left < d; left += 0.25) out.push([q[0] + (v[0] - q[0]) * left / d, q[1] + (v[1] - q[1]) * left / d]); left -= d; }); return out;
  } return null;
}
/** everybody out of doors. cfg.cast: { crowd: how many walk, who: { porter: 3, ... } how likely, beasts: { dog: 2, ... } } */
export function castOf({ cfg, town, spots, seed = 1, less = 1 }) {
  const c = { crowd: 20, ...cfg.cast }, r = dice(seed + 31), map = streets(town, cfg.ways), p = cfg.places[0], all = map.whole(p[1], p[2]), people = [], bag = Object.entries({ porter: 5, clerk: 4, elder: 3, woman: 4, granny: 2, boy: 3, keeper: 2, lady: 2, ...c.who }).flatMap(([k, n]) => Array(n).fill(k)), near = all.filter(i => { const q = map.at(i); return Math.hypot(q[0] - p[1], q[1] - p[2]) < 16; });
  for (let i = 0; i < Math.round(c.crowd * less); i++) { const walk = round(map, all, r, i % 3 === 0 && near.length ? pick(r, near) : null); if (walk) people.push({ kind: bag[Math.floor((i * 0.618 + r() * 0.2) % 1 * bag.length)], walk, start: r(), pause: 3 + r() * 9, seed: r() * 1e6 | 0 }); }
  // some stop to talk: two or three who stand together, out of the way
  const calm = all.filter(i => map.room[i] === 3 || map.room[i] === 4), used = []; for (let i = 0; i < Math.round((c.talks ?? c.crowd / 7) * less); i++) for (let t = 0; t < 30; t++) { const [x, y] = map.at(pick(r, calm.length ? calm : all)); if (used.some(u => Math.hypot(u[0] - x, u[1] - y) < 6)) continue; used.push([x, y]); const n = r() < 0.3 ? 3 : 2, a0 = r() * 6.28; for (let k = 0; k < n; k++) { const a = a0 + k * 6.283 / n, d = n === 3 ? 0.62 : 0.5; people.push({ kind: pick(r, bag), spot: { p: [x + Math.sin(a) * d, y + Math.cos(a) * d, town.ground(x, y, 0) ?? 0], turn: a + Math.PI + (r() - 0.5) * 0.4, act: 'talk' }, seed: r() * 1e6 | 0 }); } break; }
  for (const s of spots) if (canDo(s.act)) people.push({ kind: kindOf(r, s.who), spot: s, seed: r() * 1e6 | 0 });
  // animals: where they live, and how far they stray
  const beasts = []; for (const [kind, n] of Object.entries({ dog: 2, cat: 2, hen: 6, cock: 1, sparrow: 10, ...c.beasts })) { let home = null; for (let i = 0; i < Math.round(n * less); i++) { const herd = { hen: 6, duck: 5, sparrow: 7, goose: 4 }[kind]; if (!home || !herd || i % herd === 0) home = map.at(pick(r, i % 2 && near.length ? near : kind === 'dog' ? all : calm.length ? calm : all)); beasts.push({ kind, home, range: { dog: 9, cat: 5, hen: 2.6, cock: 3, sparrow: 1.8 }[kind] || 3, seed: r() * 1e6 | 0, ok: (x, y) => map.room[map.cell(x, y)] > 1 }); } }
  for (const w of c.water || []) for (let i = 0; i < w.n; i++) beasts.push({ kind: w.kind || 'duck', home: [(w.box[0] + w.box[2]) / 2, (w.box[1] + w.box[3]) / 2], box: w.box, z: w.z, swim: true, range: 99, seed: r() * 1e6 | 0, ok: (x, y) => x > w.box[0] && x < w.box[2] && y > w.box[1] && y < w.box[3] });
  return { people, beasts };
}
/** the people of one room, from the places the room has written down */
export function roomCast(j) { const r = dice((j.seed || 1) * 31 + Math.round(j.at[0] * 7 + j.at[1] * 13)), out = []; for (const s of j.spots) if (canDo(s.act)) out.push({ kind: kindOf(r, s.who), spot: s, seed: r() * 1e6 | 0 }); return out; }
