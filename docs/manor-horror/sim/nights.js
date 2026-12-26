/* A rough model of one night of the replanned One Too Many: node nights.js [nights per line]
   It walks simulated players, a ghost and hidden signs over a yard the size of the real one, half a second at a time. It cannot say whether the game is fun.
   It can say whether one side wins nearly always, and what a rule does to that. All guesses about people are in SKILL. */
"use strict";
const SKILL = {                      // hold: keeps the phone still · back: chance each second to look round · notice: chance each second near a haunted friend to see through it · wrong: the same for an innocent one · count: picks the right one at the gate · wait: stays when a friend's sign lights up
  first:  { hold: 0.55, back: 0.10, notice: 0.006, wrong: 0.0012, count: 0.40, wait: 0.5, walk: 1.2 },
  usual:  { hold: 0.72, back: 0.17, notice: 0.012, wrong: 0.0010, count: 0.55, wait: 0.8, walk: 1.5 },
  expert: { hold: 0.88, back: 0.26, notice: 0.022, wrong: 0.0008, count: 0.70, wait: 0.95, walk: 1.7 }
};
const RULES = { time: 300, need: { 2: 6, 3: 8, 4: 10 }, ghost: { 2: 1.1, 3: 1.5, 4: 1.7 }, stare: 5, bold: 0.10, first: 25, restCaught: 16, restKept: 9, listen: 5, busy: 0.7, turns: true, max: 1, save: true, immune: 60, haunt2: 60, noTurnLast: 30, gate: 25, accuse: 20 };
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), TICK = 0.5;
function night(n, sk, R, rnd = Math.random) {
  const place = () => ({ x: rnd() * 19 - 9.5, y: rnd() * 19 - 9.5 }), P = Array.from({ length: n }, (_, i) => ({ i, x: i - 1.5, y: -9, a: 0, lit: true, haunted: false, everCaught: false, immune: 0, work: 0, to: place(), dark: 0, trick: 25 })), S = [];
  const W = { n, sk, R, rnd, P, dist, place, lit: q => q.lit && !q.haunted, friends: () => P.filter(p => !p.haunted), call: k => { g.angry = k; }, left: () => left, spend: k => { left -= k; } }, task = R.task ? R.task(W) : null;       // another night has another task: tasks.js
  const sign = (who, from) => { let q = place(); for (let k = 0; k < 20 && from && dist(q, from) < 9; k++) q = place(); return { who, ...q, done: false }; };
  if (!task) for (let i = 0; i < n; i++) S.push(sign(i, P[i]));                             // one hidden sign each at a time; the next one is somewhere else
  const g = { ...place(), rest: R.first, sniff: null }; let t = 0, done = 0, calm = 0, stare = 0, log = { caught: 0, turned: 0, saved: 0, wrong: 0, blown: 0, burnt: 0, wiped: 0, firstTurn: null }, accuse = 0, left = R.time;
  const friends = () => P.filter(p => !p.haunted), end = (won, why) => ({ won, why, t, ...log, haunted: P.filter(p => p.haunted).length, clean: P.filter(p => !p.everCaught).length });
  while (left > 0) {
    t += TICK; left -= TICK; if (task) task.tick(TICK); if (g.angry > 0) g.angry -= TICK;
    for (const p of P) {
      p.immune -= TICK; const sees = q => dist(p, q) < (R.sight || 15) && Math.abs(Math.atan2(Math.sin(Math.atan2(q.x - p.x, q.y - p.y) - p.a), Math.cos(Math.atan2(q.x - p.x, q.y - p.y) - p.a))) < 0.54; p.sees = sees;
      if (g.sniff && g.sniff.p === p) continue;
      if (!p.lit) { p.dark += TICK; if (p.dark > 45) { p.lit = true; p.dark = 0; } }
      let goal = p.to, stay = false;
      if (p.haunted) {                                                          // follows somebody, blows a light out when it can
        const v = friends().filter(q => q.lit).sort((a, b) => dist(p, a) - dist(p, b))[0]; p.trick -= TICK; if (task && task.spoil) task.spoil(p, TICK, !P.some(q => q !== p && !q.haunted && q.sees && q.sees(p))); if (v) { goal = v; if (dist(p, v) < 2.5) stay = true; }
        if (R.tools !== false) { p.suspect = Math.max(0, (p.suspect || 0) - TICK / 12); const unseen = !P.some(q => q !== p && !q.haunted && q.sees && q.sees(p)), ready = (k, wait) => { p.w = p.w || {}; if ((p.w[k] = (p.w[k] === undefined ? 12 + rnd() * 10 : p.w[k]) - TICK) > 0) return false; p.w[k] = wait; return true; }, clue = c => { p.suspect = Math.min(1, p.suspect + c * (unseen ? 0.5 : 1)); };      // every trick leaves something behind: smoke, wet footprints, a green flame, a bell
          if (v && dist(p, v) < 2.5 && unseen && ready("blow", 25)) { v.lit = false; v.dark = 0; clue(0.25); log.blown++; }
          if (ready("call", 50)) { g.angry = 8; clue(0.35); }
          if (left < R.time - 60 && left > 40 && !p.burnt && unseen && rnd() < 0.02) { p.burnt = true; left -= R.burn || 40; clue(0.6); log.burnt++; }          // once a night: a hand on the incense. Everybody hears the bell
          if (!task) { if (done > 0 && ready("wipe", 40) && rnd() < 0.6) { done--; clue(0.45); log.wiped++; } if ((p.lies || 0) < 3 && ready("lie", 30)) { p.lies = (p.lies || 0) + 1; const f = friends()[Math.floor(rnd() * friends().length)]; if (f) { f.to = { x: p.x, y: p.y }; g.angry = 5; clue(0.1); } } } }
        if (n === 2 && (p.until -= TICK) <= 0) { p.haunted = false; p.immune = R.immune; }
      } else {
        const dark = friends().find(q => !q.lit && q !== p) || P.find(q => q.haunted && !q.lit);
        if (p.lit && dark && friends().filter(q => q.lit).sort((a, b) => dist(a, dark) - dist(b, dark))[0] === p) { goal = dark; if (dist(p, dark) < 2) { dark.lit = true; dark.dark = 0; } }
        else if (task) ({ goal, stay } = task.play(p, TICK));
        else {
          const shown = s => P.some(q => q.i !== s.who && q.lit && !q.haunted && dist(q, s) < 3.6), mine = S.filter(s => s.who === p.i && !s.done && shown(s) && dist(p, s) < 11).sort((a, b) => dist(p, a) - dist(p, b))[0];
          if (mine) { goal = mine; if (dist(p, mine) < 1.2) { stay = true; p.work += TICK; if (p.work >= 5) { mine.done = true; done++; p.work = 0; S[S.indexOf(mine)] = sign(p.i, mine); } } } else {
            p.work = 0; const other = p.lit && S.find(s => s.who !== p.i && !s.done && !P[s.who].haunted && dist(p, s) < 3.6); if (other && rnd() < sk.wait && (p.held = (p.held || 0) + TICK) < 16) stay = true; else { if (!other) p.held = 0; if (dist(p, p.to) < 1.5) { p.to = place(); p.held = 0; } }
            const near = P.filter(q => q !== p).sort((a, b) => dist(p, a) - dist(p, b))[0]; if (!stay && dist(p, near) > 8) goal = near;
          }
        }
      }
      if (!stay) { const d = dist(p, goal); if (d > 0.3) { p.x += (goal.x - p.x) / d * Math.min(d, sk.walk * TICK * (p.lit ? 1 : 0.7)); p.y += (goal.y - p.y) / d * Math.min(d, sk.walk * TICK * (p.lit ? 1 : 0.7)); p.a = Math.atan2(goal.x - p.x, goal.y - p.y); } }
      if (rnd() < sk.back * TICK) p.a = rnd() * 6.283; if (!p.haunted && dist(p, g) < 9 && g.rest <= 0 && rnd() < 0.10 * TICK * (sk.back / 0.17)) p.a = Math.atan2(g.x - p.x, g.y - p.y);      // the music fades: they look for it
    }
    if (task ? task.finished() : done >= R.need[n]) {                                                    // the gate opens: gather and count heads
      if (left < R.gate * 0.6) return end(false, "time"); const h = P.filter(p => p.haunted); t += R.gate; if (!h.length || n === 2) return end(true, "out"); const f = friends(), right = f.filter(() => rnd() < sk.count).length; return right * 2 > f.length || (right * 2 === f.length && rnd() < 0.5) ? end(true, "left it behind") : end(false, "one too many walked out");
    }
    /* seeing through a haunted friend, or an innocent one */
    if (accuse > 0) accuse -= TICK; else if (R.save) for (const f of friends()) for (const q of P) if (q !== f && dist(f, q) < 8 && rnd() < (q.haunted ? sk.notice * (R.tools === false ? 1 : 0.6 + 9 * (q.suspect || 0)) : sk.wrong) * TICK) {
      const need = n === 2 ? 1 : 2, by = friends().filter(z => z !== q && z.lit && dist(z, q) < 9); if (by.length < need) continue; accuse = 12;
      if (q.haunted) { q.haunted = false; q.immune = R.immune; log.saved++; } else { q.lit = false; q.dark = 0; left -= R.accuse; log.wrong++; } break;
    }
    /* the ghost: a look holds it for a few seconds, then it is gone and comes from elsewhere; the longer it has caught nobody, the bolder it gets */
    if (g.rest > 0) { g.rest -= TICK; if (g.rest <= 0) { let b = null; for (let i = 0; i < 12; i++) { const q = place(); if (P.every(p => dist(p, q) > 6)) { b = q; break; } } if (b) { g.x = b.x; g.y = b.y; } else g.rest = 2; } continue; }
    const prey = P.filter(p => !p.haunted && p.lit && p.immune <= 0); if (!prey.length) continue;
    if (g.sniff) { const q = g.sniff.p; if (P.some(p => p !== q && !p.haunted && p.sees(g))) g.sniff.look = (g.sniff.look || 0) + TICK; if (g.sniff.look > 1.8) { g.sniff = null; g.rest = R.restKept; continue; }
      if ((g.sniff.t -= TICK) > 0) continue; g.sniff = null; if (rnd() < Math.pow(sk.hold, 1 + (R.harder || 0) * calm / 30)) { g.rest = R.restKept; continue; }
      log.caught++; calm = 0; q.everCaught = true; q.lit = false; q.dark = 0; g.rest = R.restCaught; const now = P.filter(p => p.haunted).length; if (R.turns && now < R.max && left > R.noTurnLast) { q.haunted = true; q.until = R.haunt2; log.turned++; if (log.firstTurn === null) log.firstTurn = t; }
      else if (n === 2 && now) return end(false, "both caught"); if (P.every(p => !p.lit)) return end(false, "all dark"); continue; }
    const lone = p => Math.min(12, ...P.filter(q => q !== p).map(q => dist(p, q))) - dist(p, g) * 0.6; const q = prey.sort((a, b) => lone(b) - lone(a))[0];
    calm += TICK; if (P.some(p => !p.haunted && p.sees(g))) { stare += TICK; if (R.stare && stare > R.stare) { stare = 0; g.rest = R.back || 3; } } else { const d = dist(g, q), v = R.ghost[n] * (P.some(p => p.haunted) ? R.busy : 1) * Math.min(1.8, 0.8 + R.bold * calm / 15) * (g.angry > 0 ? 1.7 : 1) * TICK; g.x += (q.x - g.x) / d * Math.min(d, v); g.y += (q.y - g.y) / d * Math.min(d, v); if (dist(g, q) < 1.3) g.sniff = { p: q, t: R.listen }; }
  }
  return end(false, "time");
}
module.exports = { night, SKILL, RULES };
if (require.main === module) {
  const N = +process.argv[2] || 2000, line = (label, n, s, R) => { const r = Array.from({ length: N }, () => night(n, SKILL[s], R)), pc = f => Math.round(100 * r.filter(f).length / N) + "%", avg = f => (r.reduce((a, x) => a + f(x), 0) / N).toFixed(1), why = {}; r.forEach(x => { why[x.why] = (why[x.why] || 0) + 1; });
    console.log(`${label.padEnd(26)} ${n}p ${s.padEnd(6)} friends win ${pc(x => x.won).padStart(4)} · ${avg(x => x.t / 60)} min · caught ${avg(x => x.caught)} · turned in ${pc(x => x.turned > 0)}, first at ${(r.filter(x => x.turned).reduce((a, x) => a + x.firstTurn, 0) / Math.max(1, r.filter(x => x.turned).length) / 60).toFixed(1)} min · saved ${avg(x => x.saved)} · wrong ${avg(x => x.wrong)} · ${Object.entries(why).sort((a, b) => b[1] - a[1]).map(([k, c]) => k + " " + Math.round(100 * c / N) + "%").join(", ")}`); };
  for (const n of [2, 3, 4]) for (const s of Object.keys(SKILL)) line("plan", n, s, RULES);
}
