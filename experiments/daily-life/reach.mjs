// node reach.mjs [CITY ...]: can the townspeople walk from the street to every room of a city, and to every seat, bed and counter in it? Reads cities/CITY/places.json.
import fs from 'node:fs'; import { makeNet, field } from './nav.js';
const here = new URL('./cities/', import.meta.url), names = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(here).filter(n => fs.existsSync(new URL(n + '/places.json', here))); let bad = 0;
for (const name of names) {
  const C = JSON.parse(fs.readFileSync(new URL(name + '/places.json', here))); if (!C.walls || !C.floors || !C.start) { console.log(`${name}: no walls in places.json, not looked at`); continue; }
  const free = (x, y, z, r = 0.24) => !C.walls.some(w => x > w[0] - r && x < w[2] + r && y > w[1] - r && y < w[3] + r && w[4] < z + 1.5 && w[5] > z + 0.5), ground = (x, y, z) => { let h = C.river && y > C.river[0] && y < C.river[1] ? -9 : 0; for (const f of C.floors) if (x >= f[0] && x <= f[2] && y >= f[1] && y <= f[3]) { const v = f[4] + f[5] * x + f[6] * y; if (v <= z + 0.62 && v > h) h = v; } return h; };
  const net = makeNet({ free, ground, seeds: [C.start], box: C.box, wide: 0.24 }), f = field(net, net.at(...C.start)), can = (p, r) => { const n = net.at(p.x, p.y, p.z, r); return n >= 0 && f[n] < 65535; }; let missed = 0;
  for (const p of C.places) { const off = p.slots.filter(s => !can(s, 1.6)).length; if (!can(p, 3) || off) { missed++; console.log(`  FAIL ${name}: ${p.name} at ${[p.x, p.y, p.z].map(v => v.toFixed(1))}, ${off} of ${p.slots.length} seats cannot be reached`); } }
  console.log(`${name}: ${C.places.length} places, ${missed ? missed + ' not reached' : 'all reached'}`); bad += missed;
}
process.exit(bad ? 1 : 0);
