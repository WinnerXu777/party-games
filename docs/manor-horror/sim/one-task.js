/* One task, one answer (Caleb, 25 December 2026): everybody finishes one long task, and at the gate answers one question: is one of us no longer human, and who? See ../one-long-night.md.
   node one-task.js [nights] [players] [first|usual|expert] [--plan={...}]
   The night comes from long.js. The gate is worked out here for several ways in which people may behave, because nobody knows yet how often they find out the truth:
     `know`: how often a friend has really seen who it is. `fooled`: how often a friend believes the wrong thing instead. Everybody else has no idea, and either keeps the lantern down, points at anybody, or tosses a coin between the two.
   Right and finished: you go home. The haunted one goes home when somebody stays behind (`must`: only with their own task finished as well, which is taken to happen as often as for friends), unless `hold` lanterns point at them, also those of friends who have not finished.
   `many` is chosen so that somebody without any idea gains nothing by always pointing or never pointing. Who is still human must count in that: with 2 players a night without a haunted one has two such people, another night only one. */
"use strict";
const { long } = require("./long.js"), { SKILL } = require("./real.js"), R = Math.random, pick = a => a[Math.floor(R() * a.length)], range = n => Array.from({ length: n }, (_, i) => i);
const ONE = { own: true, goal: 1, worth: [1, 1, 1], spare: 0, breaks: { 2: 1, 3: 1, 4: 2 }, steps: 9, again: 1, gap: 45e3, many: { 2: [0.33, 0.67, 0], 3: [0.25, 0.75, 0], 4: [0.2, 0.8, 0] }, refill: false }, hold = +(process.argv.find(a => a.startsWith("--hold=")) || "--hold=2").slice(7), must = !process.argv.includes("--free");
const PEOPLE = { "nobody knows, all keep it down": [0, 0, 0], "nobody knows, all point": [0, 0, 1], "nobody knows, a coin": [0, 0, 0.5], "some know": [0.4, 0.15, 0.5], "most know": [0.65, 0.1, 0.5] };
const N = +process.argv[2] || 200, only = +process.argv[3] || 0, sk = Object.keys(SKILL).find(k => process.argv.includes(k)) || "usual", plan = Object.assign({}, ONE, JSON.parse((process.argv.find(a => a.startsWith("--plan=")) || "--plan={}").slice(7)));
for (const n of only ? [only] : [2, 3, 4]) {
  const r = range(N).map(() => long(n, SKILL[sk], { plan })), pc = (a, b) => Math.round(100 * a / Math.max(1, b)) + "%", good = x => range(n).filter(i => !x.who.includes(i)), all = r.reduce((a, x) => a + good(x).length, 0), took = r.flatMap(x => x.ready.filter(v => v !== undefined)).sort((a, b) => a - b);
  console.log(`${n} players, ${sk}: finished their task ${pc(r.reduce((a, x) => a + good(x).filter(i => x.fin[i]).length, 0), all)}, in minute ${[0.1, 0.5, 0.9].map(q => (took[Math.floor(q * took.length)] || 0).toFixed(1)).join(" / ")} · somebody haunted in ${pc(r.filter(x => x.who.length).length, N)} of the nights, from minute ${(r.reduce((a, x) => a + (x.turned || 0), 0) / Math.max(1, r.filter(x => x.turned).length)).toFixed(1)} · broken ${(r.reduce((a, x) => a + x.broken, 0) / N).toFixed(1)}`);
  const rate = r.reduce((a, x) => a + good(x).filter(i => x.fin[i]).length, 0) / all;
  for (const [name, [know, fooled, point]] of Object.entries(PEOPLE)) {
    let home = 0, whole = 0, win = 0, bad = 0, clean = 0, cleanHome = 0; const K = 20;
    for (const x of r) for (let k = 0; k < K; k++) {
      let seen = 0; const g = good(x), b = x.who[0], ok = g.map(i => { const u = R(), says = u < know ? b : u < know + fooled ? (b === undefined ? pick(range(n).filter(j => j !== i)) : pick([undefined].concat(g.filter(j => j !== i)))) : R() < point ? pick(range(n).filter(j => j !== i)) : undefined; if (says === b) seen++; return says === b && x.fin[i]; });
      const h = ok.filter(Boolean).length; home += h; if (h === g.length) whole++; if (b === undefined) { clean += g.length; cleanHome += h; } else { bad++; if (h < g.length && seen < Math.min(hold, n - 1) && (!must || R() < rate)) win++; }
    }
    console.log(`   ${name}: a friend gets home ${pc(home, all * K)} (nobody haunted: ${pc(cleanHome, clean)}), all of them ${pc(whole, N * K)}, the haunted one ${pc(win, bad)}`);
  }
}
