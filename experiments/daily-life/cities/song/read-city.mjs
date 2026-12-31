// Reads the Song city (experiments/song-dynasty) and writes places.json: every room, seat, bed, loom, counter and stall that people can use,
// and the walls and floors for tests without a browser. Bundled and run by read-city.sh, because the city is made by code.
import { collect, rooms, CELLS } from 'CITY/kit.js';
import 'CITY/parts.js';
import { CHUNKS } from 'CITY/city.js';
import fs from 'node:fs';
Object.assign(CELLS, JSON.parse(fs.readFileSync(process.argv[2] + '/art/signs.json')));
const PI = Math.PI, r2 = v => Math.round(v * 100) / 100, walls = [], floors = [], places = [];
const KIND = { lodge: 'lodge', bedroom: 'home', grain: 'grain', wine: 'wine', feast: 'wine', tea: 'tea', pie: 'food', smith: 'smith', silk: 'cloth', store: 'store', fans: 'fans', herbs: 'herbs', books: 'books', study: 'study', pots: 'pots', incense: 'incense', home: 'home', hall: 'hall' };
const NAME = { lodge: 'the inn', bedroom: 'an upstairs room', grain: 'the grain shop', wine: 'the wine house', feast: 'the wine house, upstairs', tea: 'the tea house', pie: 'the pie shop', smith: 'the smithy', silk: 'the silk shop', store: 'the storehouse', fans: 'the fan shop', herbs: 'the medicine shop', books: 'the book printer', study: 'a study', pots: 'the porcelain shop', incense: 'the incense shop', home: 'a home', hall: 'the hall over the gate' };
let homes = 0;
for (const c of CHUNKS) {
  const r0 = rooms.length, g = collect(2, c.seed, c.make), mine = []; walls.push(...g.walls); floors.push(...g.floors);
  for (const [label, x, y, z] of rooms.slice(r0)) {
    const w = label.split(' ')[0], up = label.match(/floor (\d+)/), k = +(up?.[1] || 1); let p;
    if (label.startsWith('stall')) p = { kind: label.endsWith('tea') ? 'tea' : 'grain', name: label.endsWith('tea') ? 'the thatched tea stall' : 'the grain stall by the river' };
    else if (label.startsWith('pagoda')) p = { kind: k === 1 ? 'temple' : 'pagoda', name: k === 1 ? 'the pagoda' : 'high up in the pagoda' }; else if (label === 'theatre') p = { kind: 'theatre', name: 'the Lotus playhouse', wide: 5 }; else if (label === 'stage') p = { kind: 'stage', name: 'the stage of the Lotus playhouse', wide: 3 }; else if (label === 'pavilion') p = { kind: 'garden', name: 'the pavilion on the water', wide: 2 };
    else if (label === 'boat cabin') p = { kind: 'boat', name: 'the big boat' }; else if (KIND[w]) p = { kind: KIND[w], name: c.name === 'fan' ? 'Fan Lou' + (k > 1 ? ', floor ' + k : '') : c.name === 'sun' ? 'the Sun wine house' + (k > 1 ? ', floor ' + k : '') : c.name === 'garden' && w === 'study' ? 'the scholar’s study' : NAME[w] }; else continue;
    if (p.kind === 'home') homes++; mine.push({ ...p, x, y, z, slots: [], label });
  }
  const hold = (x, y, z, reach = 7) => mine.filter(p => Math.abs(p.z - z) < 1.6).map(p => [Math.hypot(p.x - x, p.y - y), p]).filter(q => q[0] < reach).sort((a, b) => a[0] - b[0])[0]?.[1], slot = (x, y, z, turn, act, more = {}) => { const p = hold(x, y, z); if (p && !p.slots.some(s => Math.hypot(s.x - x, s.y - y) < 0.3)) p.slots.push({ x: r2(x), y: r2(y), z: r2(z), turn: r2(turn), act, ...more }); return p; };
  // furniture. m: turning and place of the thing; (a, b): a spot beside it, in its own measure
  const things = g.placed.map(p => ({ name: p.name, t: Math.atan2(p.m[1], p.m[0]), x: p.m[9], y: p.m[10], z: p.m[11] })), by = (q, a, b) => [q.x + a * Math.cos(q.t) - b * Math.sin(q.t), q.y + a * Math.sin(q.t) + b * Math.cos(q.t), q.z], use = (q, a, b, turn, act, more) => slot(...by(q, a, b), q.t + turn, act, more);
  for (const f of g.people) { const [x, y, z] = f.at; if (['keeper', 'worker', 'wife', 'lady', 'sitScholar'].includes(f.kind)) { const p = hold(x, y, z); if (!p) continue; const act = p.kind === 'smith' ? 'hammer_forge' : p.kind === 'food' && f.kind === 'worker' ? 'cook' : p.kind === 'books' && f.kind === 'sitScholar' ? 'print' : p.kind === 'study' ? 'write' : f.kind === 'keeper' || (['grain', 'fans', 'tea'].includes(p.kind) && f.kind !== 'sitScholar') ? 'sell' : null; if (act) slot(x, y, z, f.turn, act, { host: true }); } }
  for (const q of things) {
    if (q.name === 'laid') for (const [a, b] of [[-0.38, -0.75], [0.38, -0.75], [-0.38, 0.75], [0.38, 0.75]]) use(q, a, b, b < 0 ? PI : 0, 'sit');
    if (q.name === 'bed') for (const b of [-0.3, 0.3]) use(q, 0.02, b, 0, 'sleep'); if (q.name === 'loom') use(q, 0, -1.2, PI, 'weave'); if (q.name === 'hearth') use(q, 0.3, -0.9, PI, 'cook'); if (q.name === 'altar') use(q, 0, -1.2, PI, 'pray'); if (q.name === 'buddha') for (const [a, b] of [[0, -1.7], [-0.9, -1.9], [0.9, -1.9]]) use(q, a, b, PI, 'pray'); if (q.name === 'lute') use(q, 0, 0.7, 0, 'music');
    if (q.name === 'bench' && c.name === 'market') for (const a of [-0.45, 0.45]) use(q, a, 0, PI, 'sit');
    if (q.name === 'stool') { const t = things.filter(o => ['table', 'press', 'lute'].includes(o.name) && Math.abs(o.z - q.z) < 0.5).map(o => [Math.hypot(o.x - q.x, o.y - q.y), o]).sort((a, b) => a[0] - b[0])[0]; if (t && t[0] < 1.4 && t[1].name === 'table') { const [, o] = t, u = Math.abs(q.x - o.x) > Math.abs(q.y - o.y) ? [Math.sign(o.x - q.x), 0] : [0, Math.sign(o.y - q.y)]; slot(q.x, q.y, q.z, Math.atan2(u[0], -u[1]), 'sit'); } }
  }
  for (const p of mine) { if (p.kind === 'stage') p.slots.push(...[[-1.4, 0.2], [0.2, -0.2], [1.7, 0.3]].map(([a, b]) => ({ x: r2(p.x + a), y: r2(p.y + b), z: r2(p.z), turn: 0, act: 'show', host: true }))); if (p.label.includes('bedroom')) p.upstairs = true; if (mine.some(q => q !== p && q.x === p.x && Math.abs(q.z - p.z) > 1 && q.label.includes('bedroom'))) p.rooms = true; places.push(p); } for (const p of mine) delete p.label;
  // stalls in the open
  for (const u of things.filter(q => q.name === 'umbrella')) { const f = g.people.find(f => Math.hypot(f.at[0] - u.x, f.at[1] - u.y) < 1.6 && Math.abs(f.at[2] - u.z) < 1.2); if (f && !hold(...f.at, 5)) { const write = f.kind === 'sitScholar'; places.push({ kind: 'stall', also: write ? [] : ['market'], name: write ? 'the fortune teller’s table' : 'a street stall', x: r2(f.at[0]), y: r2(f.at[1]), z: r2(f.at[2]), wide: 3, slots: [{ x: r2(f.at[0]), y: r2(f.at[1]), z: r2(f.at[2]), turn: r2(f.turn), act: write ? 'write' : 'sell', host: true }] }); } }
}
// studies in the lanes are the schools of the quarter; the storehouses upstairs are where the shop people sleep
for (const p of places) if (p.kind === 'study') { p.kind = 'school'; if (p.name !== 'the scholar’s study') p.name = 'the schoolroom'; }
const add = (kind, name, x, y, z = 0, o = {}) => places.push({ kind, name, x, y, z, slots: [], ...o });
// open places, written down by hand from the plan in city.js
for (const x of [-34, -19, 24, 45, 56]) add('quay', 'the quay', x, x === 24 || x === -34 ? -22 : -48.4, 0, { wide: 6 }); for (const [x, y, f] of [[-52, -23.6, 0], [-9, -23.6, 0], [35, -23.6, 0], [-6, -46.6, PI], [31, -46.6, PI], [62, -46.6, PI]]) add('water', 'the river bank', x, y, 0, { wide: 5, face: f, also: ['well'] });
add('bridge', 'the Rainbow Bridge', 0, -35, 3.7, { wide: 7 }); add('gate', 'the river gate', 0, -1.6, 0, { wide: 6 }); add('gate', 'inside the river gate', 0, 14.4, 0, { wide: 6 }); add('square', 'the gate square', 0, -13, 0, { wide: 9 }); add('square', 'the middle of the avenue', 0, 54, 0, { wide: 8 }); add('square', 'the square before Fan Lou', 0, 97, 0, { wide: 8 }); add('square', 'the south bank', 0, -50.6, 0, { wide: 7 });
add('market', 'the night market', 28, 56, 0, { wide: 11 }); add('market', 'the market by the playhouse', 52, 56, 0, { wide: 9 }); add('garden', 'the garden pond', -34, 58, 0, { wide: 6 }); add('garden', 'the garden rocks', -55.5, 60, 0, { wide: 6 }); add('garden', 'the garden walk', -29.6, 74, 0, { wide: 4 }); add('temple', 'the temple court', 50, 108.6, 0, { wide: 8, also: ['altar'] });
for (const [x, y] of [[-50, 35], [-35, 35], [30, 35.4], [44, 34.6], [58, 35.4], [-45, 115.4], [-58, 115.4], [-50, 99], [58.5, -50.5]]) add('yard', 'the lane between the homes', x, y, 0, { wide: 7 });
for (const [n, x, y] of [['the west road', -67, 98.6], ['the east road', 67, 98.6], ['the river road west', -66, -17.8], ['the river road east', 66, -17.8], ['the south road west', -64, -50], ['the south road east', 64, -50]]) add('edge', n, x, y, 0, { also: ['field'] });
const num = l => l.map(q => q.map(v => v === undefined || v === null || !Number.isFinite(v) ? null : Math.round(v * 1e4) / 1e4));
fs.writeFileSync(process.argv[3], JSON.stringify({ name: 'Song city', era: 'song', box: [-75, -72, 75, 135], start: [0, -20, 0], river: [-44.7, -25.3], places, walls: num(walls), floors: num(floors) }));
const c = {}; for (const p of places) { c[p.kind] = c[p.kind] || [0, 0]; c[p.kind][0]++; c[p.kind][1] += p.slots.length; } console.log(places.length, 'places', JSON.stringify(c));
