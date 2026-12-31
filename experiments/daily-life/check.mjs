// node check.mjs [era ...]: lives one ordinary day and one feast day in the plain town for each dynasty, then asks: is everybody doing something of their own?
// node check.mjs memory: does what people remember change what they do?
import { makeNet } from './nav.js'; import { standing } from './cities/ground.js'; import { plain } from './cities/plain.js'; import { Town } from './town.js'; import { ERAS } from './eras.js'; import { GRUDGE } from './memory.js';
const make = (era, o = {}) => { const c = plain(), net = makeNet({ ...standing(c), seeds: [c.start], box: c.box, wide: 0.24 }); return new Town({ ...c, net }, era, { people: 300, day: 100, ...o }); };
let bad = 0; const ok = (v, text) => { if (!v) bad++; console.log(`  ${v ? 'ok  ' : 'BAD '} ${text}`); };
const until = (T, h) => { const d = Math.floor(T.t / 1440) * 1440, end = d + h * 60 + (d + h * 60 <= T.t ? 1440 : 0); while (T.t < end) T.step(1.5); };
const look = T => { const out = T.people.filter(p => !p.inside), n = {}; for (const p of out) { const k = p.way || p.trail ? 'on the way' : p.with >= 0 ? 'talk' : p.act; n[k] = (n[k] || 0) + 1; } const l = Object.entries(n).sort((a, b) => b[1] - a[1]), doing = l.filter(([k]) => k !== 'on the way'); return { out: out.length, kinds: l.length, top: doing[0] || ['', 0], list: l }; };
const args = process.argv.slice(2);
if (args[0] === 'memory') { const runs = [];
  for (const on of [true, false]) { const T = make('song', { seed: 5 }); T.memory.on = on; const shop = T.places.filter(p => p.host.length && p.kind === 'grain')[0], k = shop.host[0], us = T.people.filter(p => p !== k && p.group !== 'child' && p.family !== k.family); let n = 0;
    us.forEach((p, i) => { if (i % 2) T.memory.deed('cheated', k.id, p.id, shop.id, T.t, []); }); const came = [0, 0], go = T.go; T.go = function (p, pl, act, ...r) { if (p.opt === 'shop' && pl === shop && act === 'haggle') came[us.indexOf(p) % 2]++; return go.call(this, p, pl, act, ...r); };
    for (let d = 0; d < 3; d++) until(T, 20); console.log(`memory ${on ? 'on ' : 'off'}: customers of ${k.name} in three days: ${came[0]} who were served well before, ${came[1]} who were cheated. Told by others: ${T.stats.gossip || 0}, presents of thanks: ${T.stats.presents || 0}, helped: ${T.stats.helped || 0}`); came.on = on; runs.push(came); }
  ok(runs[0][1] * 4 <= runs[1][1], 'the cheated ones stay away'); ok(runs[0][0] < runs[1][0], 'word gets round: others buy there less too');
} else for (const id of args.length ? args : Object.keys(ERAS)) {
  const T = make(id), E = ERAS[id], jobs = new Set(T.people.map(p => p.job)); console.log(`${id}: ${T.people.length} people, ${jobs.size} jobs`); const at = {}; for (const h of [7, 10, 12.5, 16, 19, 23.5]) { until(T, h); at[h] = look(T); console.log(`    ${String(h).padStart(4)}  out ${at[h].out}, ${at[h].kinds} things at once: ${at[h].list.slice(0, 7).map(x => x.join(' ')).join(', ')}`); }
  ok(at[10].kinds >= 25, `${at[10].kinds} different activities at ten`); ok(at[10].top[1] < at[10].out * 0.25, `the most common one, ${at[10].top[0]}, is done by ${Math.round(at[10].top[1] / at[10].out * 100)} in 100`); ok(at[23.5].out < at[10].out * 0.6, 'quiet at night'); ok(T.people.every(p => Number.isFinite(p.x + p.y + p.z)), 'nobody is lost');
  const f = E.festivals.filter(f => !f.women).sort((a, b) => b.pull - a.pull)[0]; T.date = f.day; until(T, f.hours[0] + 3); const e = T.today.find(q => q.id === f.id || q.name === f.name), n = T.people.filter(p => !p.inside && p.where === e.at && p.opt === 'event'), there = n.filter(p => !p.way).length; ok(n.length >= 40 && there >= 25, `${f.name}: ${there} people at ${e.at.name}, ${n.length - there} on the way`);
}
console.log(bad ? `${bad} checks failed` : 'all well'); process.exitCode = bad ? 1 : 0;
