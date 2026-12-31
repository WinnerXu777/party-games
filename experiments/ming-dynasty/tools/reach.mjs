// node tools/reach.mjs : can everything be reached on foot? Walks the whole city from the avenue and names rooms, upper floors, open places and places of work that nobody gets to. A few seconds.
import { collect, forget, rooms, units } from '../kit.js'; import { PARTS, PLACES, USE, OPEN } from '../places.js'; import * as walk from '../walk.js'; import { makeNet } from '../../daily-life/nav.js';
forget(); let i = 100; for (const f of Object.values(PARTS)) collect(i++, f); walk.lay(); const t = performance.now(), r = v => Math.round(v * 10) / 10;
const net = makeNet({ free: (x, y, z, w) => !walk.blocked(x, y, z, w), ground: (x, y, z) => walk.ground(x, y, z + 0.1) ?? -9, seeds: [[0, 2, 0]], box: [-151.5, -137.5, 151.5, 151.5] }), ok = n => n >= 0;
let bad = 0, n = 0; const say = (...a) => { bad++; console.log(...a); };
for (const R of rooms) { n++; let hit = 0, all = 0; const xs = R.c.map(p => p[0]), ys = R.c.map(p => p[1]); for (let x = Math.min(...xs) + 0.5; x < Math.max(...xs); x += 0.5) for (let y = Math.min(...ys) + 0.5; y < Math.max(...ys); y += 0.5) { all++; const m = net.at(x, y, R.z0 + 0.1, 0.4); if (ok(m) && Math.abs(net.Z[m] - R.z0) < 0.6) hit++; } if (hit < Math.max(2, all * 0.12)) say('room', R.unit || '', r((xs[0] + xs[2]) / 2), r((ys[0] + ys[2]) / 2), 'floor', r(R.z0), 'only', hit, 'of', all); }
for (const o of OPEN) { n++; if (!ok(net.at(o.x, o.y, o.z, 1.0))) say('place', o.name, o.x, o.y, o.z); for (const [x, y, , act, , z] of o.slots) { n++; if (!ok(net.at(x, y, z ?? o.z, 1.3))) say('  slot of', o.name, act, x, y); } }
for (const p of PLACES) if (!p.fly) { n++; const [x, y, z] = p.at; if (!ok(net.at(x, y, z - 1.65, 1.2))) say('button', p.name); }
for (const u of Object.keys(USE)) if (!units[u]) say('use without a house:', u);
console.log(`${n} looked at, not reached ${bad}; ${net.size} footholds, ${Math.round(performance.now() - t)} ms`);
