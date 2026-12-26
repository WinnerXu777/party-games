/* Why help anybody? Whole nights of long-night.js with people who call for help and people who come, or do not.
     node helping.js <folder with the game: games/toomany and docs/manor-horror/sim> [nights] [players] [rule] [ask] [wait]
   rule   now      as the game is
          slow     a quiet step takes 27 s alone instead of 18 (9 with a friend's light, as today)
          answer   nobody has come after `wait` seconds (10): the ghost comes instead, as it does after a start of fright
          carry    whoever lit a friend's quiet step to its end does their own next quiet step at the fast speed, once, also alone
          gift     the same, but that step is done in 3 s
          cool     what you left for more than 60 s to help somebody has to be begun again
          several with "+": carry+answer
   ask    how often somebody alone at a quiet step calls, 0 to 1 (0.5)
   Two of the players are watched closely: seat 0 never comes when somebody calls, seat 1 nearly always does. All others come 45 times in 100 when they are nearer than 25 m and not busy.
   The converted call and come just as the living do, and do their harm besides. The files of the game are read, never written: the few places that need a change are changed in memory. */
"use strict";
const fs = require("fs"), path = require("path"), Module = require("module");
const root = path.resolve(process.argv[2] || "../../.."), N = +process.argv[3] || 100, n = +process.argv[4] || 4, rule = (process.argv[5] || "now").split("+"), ASK = process.argv[6] === undefined ? 0.5 : +process.argv[6], WAIT = 1000 * (process.argv[7] || 10), has = r => rule.includes(r);
const engine = path.join(root, "games/toomany/engine.js"), sim = path.join(root, "docs/manor-horror/sim/long-night.js");
const D = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), QUIET = ["still", "back", "stare", "raise"];
const swap = (text, a, b) => { if (text.split(a).length !== 2) throw new Error("The game has changed, not found once: " + a); return text.replace(a, () => b); };
function load(file, change) { const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); m._compile(change(fs.readFileSync(file, "utf8")), file); require.cache[file] = m; m.loaded = true; return m.exports; }

const E = load(engine, t => swap(t, "(on ? (help ? dt : dt / NIGHT.alone)", "(on ? (s.owed && s.owed[z.who] ? s.owed[z.who] * dt : help ? dt : dt / NIGHT.alone)"));
if (has("slow")) E.NIGHT.alone = 3;
const X = global.HELPING = {
  sum: { calls: 0, met: 0, came: 0, evil: 0, others: 0, evilOthers: 0, visits: 0, quiet: 0, lit: 0, onWay: 0, late: 0 }, arrive: [],
  will: i => (i === 0 ? 0 : i === 1 ? 0.95 : 0.45),
  /* once in every quarter of a second for every player: a call, or the way to somebody who called. Returns where to go, or null */
  think(s, W, b, z, R, busy, slow, act) {
    const p = W.pos[b.i], q = X.sum, calls = W.calls || (W.calls = []);
    if (z && busy && b.slow > slow && QUIET.includes(E.verb(z)) && b.asked !== z.id + "/" + z.step) {
      b.asked = z.id + "/" + z.step; const a = s.asks[b.i];
      if (R() < ASK && !(a && W.t < a.again) && !W.pos.some((o, j) => j !== b.i && !s.out[j] && D(o, z) < 3.4)) { act(b.i, { type: "ask" }); calls.push({ by: b.i, t: W.t, id: z.id, x: z.x, y: z.y, said: {}, met: false, evil: s.haunted[b.i] }); q.calls++; }
    }
    const c = b.go; if (c) { if (W.t > c.till || s.out[b.i] || !s.signs.some(k => k.id === c.id)) b.go = null; else return c; }
    if (!busy && !s.out[b.i] && !(b.free > W.t)) for (const c of calls) if (W.t - c.t < 20000 && c.by !== b.i && !c.said[b.i] && D(p, c) < 25) { c.said[b.i] = true; if (R() < X.will(b.i)) { b.go = { x: c.x, y: c.y, id: c.id, till: W.t + 32000, from: W.t }; return b.go; } }
    return null;
  },
  /* after the rules have moved on: who has helped whom, and what follows */
  before(s, W, a) { if (!a || a.type !== "mark") return null; const z = s.signs.find(k => k.id === a.id); return z && !z.lie && QUIET.includes(E.verb(z)) ? { who: z.who, by: W.pos.map((o, j) => j).filter(j => j !== z.who && !s.out[j] && D(W.pos[j], z) < 3.6) } : null; },
  after(s, W, m) { if (!m) return; const o = s.owed || (s.owed = {}); X.sum.quiet++; if (m.by.length) X.sum.lit++; const k = has("gift") ? 3 : has("carry") ? 1 : 0; if (k) { delete o[m.who]; m.by.forEach(j => { o[j] = k; }); } },
  step(s, W, B, act) {
    for (const c of W.calls || []) {
      if (!c.met && W.t - c.t < 32000) { const near = W.pos.map((o, j) => j).filter(j => j !== c.by && !s.out[j] && D(W.pos[j], c) < 3.6 && B[j].go && B[j].go.id === c.id); if (near.length) { c.met = true; X.arrive.push((W.t - c.t) / 1000); X.sum.met++; near.forEach(j => { X.sum.came++; if (s.haunted[j]) X.sum.evil++; }); W.pos.forEach((o, j) => { if (j !== c.by) { X.sum.others++; if (s.haunted[j]) X.sum.evilOthers++; } }); } }
      if (has("answer") && !c.over && W.t - c.t > WAIT) { c.over = true; if (B.some(b => b.go && b.go.id === c.id && D(W.pos[b.i], c) >= 5)) X.sum.onWay++; if (!s.signs.some(k => k.id === c.id)) X.sum.late++; if (!W.pos.some((o, j) => j !== c.by && !s.out[j] && D(o, c) < 5) && !s.haunted[c.by] && !s.out[c.by] && !s.sniff && s.phase === "search") { s.flinch = { seat: c.by, until: W.t + E.FLINCH.ms }; X.sum.visits++; } }
    }
    if (has("cool")) for (const b of B) { if (b.go) b.left = b.left || W.t; else if (b.left) { if (W.t - b.left > 60000) b.slow = 0; b.left = 0; } }
  }
};
const L = load(sim, t => {
  t = swap(t, "if (a) act(null, a); if (s.phase", "{ const m = HELPING.before(s, W, a); if (a) act(null, a); HELPING.after(s, W, m); HELPING.step(s, W, B, act); } if (s.phase");
  t = swap(t, "if (!goal && z && !s.out[b.i]) { ", "{ const g = HELPING.think(s, W, b, z, R, b.busy, sk.slow, act); if (g && !goal) { goal = g; if (D(p, g) < 2.4) { stay = true; face = to(p, g); } } } b.busy = false; if (!goal && z && !s.out[b.i]) { ");
  t = swap(t, "stay = true; b.slow += DT / 1000;", "stay = true; b.busy = true; b.slow += DT / 1000;");
  return swap(t, "if (near && !stay &&", "if (near && !stay && HELPING.will(b.i) &&");
});
const pc = (a, b) => (b ? Math.round(100 * a / b) : "-"), G = { h: 0, H: 0, c: 0, C: 0, min: 0, fin: 0 }, W = [0, 1].map(() => ({ home: 0, taken: 0, living: 0, lives: 0, fin: 0 }));
for (let k = 0; k < N; k++) {
  const x = L.night(n, L.SKILL.usual, false); G.min += x.mins;
  x.bad.forEach((bad, i) => { if (bad) { G.C++; G.c += x.home[i]; } else { G.H++; G.h += x.home[i]; G.fin += x.fin[i]; } if (i < 2) { const w = W[i]; w.home += x.home[i]; if (bad) w.taken++; else { w.lives++; w.living += x.home[i]; w.fin += x.fin[i]; } } });
}
const S = X.sum, who = w => `home ${pc(w.home, N)}, taken over ${pc(w.taken, N)}, as a human: finished ${pc(w.fin, w.lives)}, home ${pc(w.living, w.lives)}`;
console.log(`${n} players, ${rule.join("+")}, calls ${ASK}, ${N} nights: humans home ${pc(G.h, G.H)}, converted ${pc(G.c, G.C)}, humans finished ${pc(G.fin, G.H)}, ${(G.min / N).toFixed(1)} min | each night ${(S.calls / N).toFixed(1)} calls, somebody comes ${pc(S.met, S.calls)} of 100, of those who come ${pc(S.evil, S.came)} are converted (of all others at that moment ${pc(S.evilOthers, S.others)}), quiet steps with a friend's light ${pc(S.lit, S.quiet)}, the ghost answers ${(S.visits / N).toFixed(1)} times`);
{ const a = X.arrive.sort((p, q) => p - q), at = q => (a[Math.floor(q * a.length)] || 0).toFixed(0); console.log(`   a friend arrives after ${at(0.25)} / ${at(0.5)} / ${at(0.75)} / ${at(0.9)} s (a quarter, half, three quarters, nine tenths of them); after ${WAIT / 1000} s a friend was still on the way ${pc(S.onWay, S.calls)} of 100 times, the step was already done ${pc(S.late, S.calls)}`); }
console.log(`   never comes:  ${who(W[0])}\n   always comes: ${who(W[1])}`);
