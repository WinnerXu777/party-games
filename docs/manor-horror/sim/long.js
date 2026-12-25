/* One long night instead of three (Caleb, 25 December 2026): a trial on top of the real rules, before anything is built. See ../one-long-night.md.
   node long.js [nights] [players] [first|usual|expert] [--plan={"goal":3,...}]
   - One board of tasks for everybody, with more on it than all of them need together. Everybody survives for themselves: whoever has `goal` marks may leave.
   - A task can be done alone, slowly: `alone` ms for each quiet step. A friend's light makes it `faster` times as fast. `help`: how readily friends lend it. `thanks`: what a helper gets for a finished task (part of a mark).
   - Three watches: short tasks; tasks of four steps; one big task for two or more. `worth`: how many marks each kind gives.
   - Nobody is pointed at before the end, and nobody knows how many are haunted: `many` is how the house draws the number, [chance of 0, 1, 2]. The second one is caught in the third watch.
   - `sham`: their light does not make anything faster. They can break `breaks` tasks in one night. `sure`: they break one this often, half of the time one that somebody is busy with. What is finished cannot be undone.
   - The gate (Caleb: a haunted player needs somebody who stays in their place, and a wrong accusation backfires). Everybody accuses one person or nobody. `rule`: "marks": right brings a mark, wrong costs one; "strict": wrong and you stay, right brings nothing.
     `catch`: how many right accusations it takes. A haunted player who walks out wins when at least as many friends stay as haunted players walk out.
     How sure friends are is a guess: between `sure2` [least, most], and they are right as often as they are sure. `only`: a right one brings its mark only when enough others said the same. `dare`: how sure somebody with nothing to spare must be. `spare`: marks people collect on top. `refill`: "none": the house adds a short task when somebody who needs marks finds nothing to do; true: when fewer are left than are still needed.
   - When all lanterns are out the night goes on: one glows again after `dark` ms.
   Left out: other rooms (their walk is added as time), and what people feel. Simulated people are quicker than real ones. */
"use strict";
const fs = require("fs"), path = require("path"), Module = require("module"), file = path.resolve(__dirname, "../../../games/toomany/engine.js"), X = { alone: 12000, faster: 2.5, sham: true, quota: 0 };
{ let src = fs.readFileSync(file, "utf8"); const swap = (a, b) => { if (src.split(a).length !== 2) throw new Error("engine.js has changed: " + a); src = src.replace(a, b); };
  swap("(q !== z.who || alone) && !s.out[q] && (!s.haunted[q] || z.lie)", "!s.out[q]");                                                  // your own light shows your own sign too, and the haunted's lantern works like any other
  swap("(on ? dt : -dt * 0.4)", "(on ? dt * (here(s).some(q => q !== z.who && !s.out[q] && !(s.haunted[q] && X.sham) && world.pos[q] && dist(world.pos[q], z) < reach(world.pos[q])) ? X.faster : 1) : -dt * 0.4)");
  swap("if (a.every(i => s.out[i])) { tell(s, \"dark\", null); finish(s, false, \"dark\", events); }", ""); swap("if (other && here(s).length === 2) {", "if (false) {"); swap("other = here(s).some(i => s.haunted[i]); darken", "other = s.haunted.filter(Boolean).length >= X.quota; darken"); swap("s.until = here(s).length === 2 ? s.clock + TURN.two : 0;", "s.until = 0;");
  const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); globalThis.X = X; m._compile(src, file); m.loaded = true; require.cache[file] = m; }
const { night, SKILL } = require("./real.js"), E = require(file), R = Math.random, pick = a => a[Math.floor(R() * a.length)], range = n => Array.from({ length: n }, (_, i) => i), LAST = E.TURN.last;
const PLAN = {
  ends: [300e3, 660e3, 960e3], board: { 2: [2, 3], 3: [3, 4], 4: [4, 5] }, steps: 4, big: { 2: [2, 1], 3: [2, 2], 4: [2, 2] },      // when each watch is over at the latest; short tasks, longer ones; the big one: steps side by side, then one after the other
  goal: 5, worth: [1, 2, 3], breaks: { 2: 1, 3: 2, 4: 3 }, ghost: [0.75, 0.9, 1.1], harm: [1.5, 1.2, 1], turn: 1, carry: 0.75, help: 0.5, thanks: 0, alone: 20000, faster: 2, sham: true, sure: 90e3, walk: 25e3, dark: 8e3,
  many: { 2: [0.4, 0.6, 0], 3: [0.2, 0.8, 0], 4: [0, 0.5, 0.5] }, rule: "marks", catch: { 2: 1, 3: 2, 4: 2 }, only: true, sure2: [0.25, 0.95], dare: 0.8, spare: 1, refill: false
};
const QUIET = ["screen", "curtain", "robes", "table", "front", "tree"], LOUD = ["drum", "gong", "zither", "door"], HID = ["mirror", "mask"];
function long(n, sk, o = {}) {
  const P = Object.assign({}, PLAN, o.plan), of = v => (typeof v === "object" && !Array.isArray(v) ? v[n] : v), goal = of(P.goal), ends = P.ends, LV = E.LEVELS[0], keep = Object.assign({}, LV), B0 = E.NIGHT.breaks[n], W0 = E.NIGHT.work; Object.assign(X, { alone: P.alone, faster: P.faster, sham: P.sham });
  const step = () => ({ task: pick(R() < 0.25 ? LOUD : QUIET) }), hid = () => ({ task: pick(HID) }), board = [];
  range(of(P.board)[0]).forEach(i => board.push({ part: 0, rounds: [[i % 2 ? step() : hid()]] })); range(of(P.board)[1]).forEach(() => board.push({ part: 1, rounds: range(of(P.steps)).map(k => [Object.assign(k ? step() : hid(), { carry: k === 1 })]) }));
  board.push({ part: 2, big: true, rounds: [range(of(P.big)[0]).map(step)].concat(range(of(P.big)[1]).map(() => [step()])) }); board.forEach(t => { t.by = new Set(); t.aid = new Set(); t.fresh = true; });
  /* own: everybody has one long task of their own (one-task.js). A broken one is replaced by another with `again` more steps than were left. `gap`: the way to the next step and the search for it. The task has three acts, one for each watch. */
  const own = [], deal = (i, k) => { const t = { part: 0, rounds: range(k).map(j => [Object.assign(j ? step() : hid(), { carry: j === 1 })]), by: new Set(), aid: new Set(), fresh: true }; own[i] = t; board.push(t); }; if (P.own) { board.length = 0; range(n).forEach(i => deal(i, of(P.steps))); }
  const marks = Array(n).fill(0), job = Array(n).fill(null), spent = Array(n).fill(0), out = { broken: 0, at: [], turned: null, aided: 0, steps: 0, took: [], ready: [], dark: 0 }; let part = 0, start = null, s = E.newGame({ players: n, names: [], options: { level: 0 } }, R), dark = 0, hurt = 0;
  s.signed.fill(true); s.phase = "gate"; s.need = 999; s.judged = Infinity; LV.ms = ends[2]; E.NIGHT.breaks[n] = of(P.breaks); E.NIGHT.work = P.alone;
  const live = t => !t.done && !t.lost && t.part <= part, now = t => t.rounds[0].filter(z => !z.did), lacks = i => marks[i] < goal, more = i => marks[i] < goal + P.spare, c0 = R(), quota = c0 < of(P.many)[0] ? 0 : c0 < of(P.many)[0] + of(P.many)[1] ? 1 : 2;
  const each = (s, W) => {
    if (start === null) { start = W.t; s.signs = []; } const T = W.t - start, D = (a, b) => Math.hypot(W.pos[a].x - b.x, W.pos[a].y - b.y), bad = s.haunted.indexOf(true); if (bad >= 0 && out.turned === null) out.turned = T / 60000;
    if (part < 2 && T > ends[part]) { part++; out.at.push(T / 60000); } LV.ghost = P.ghost[part]; LV.harm = P.harm[part]; E.TURN.last = part < P.turn ? 1e9 : LAST; X.quota = Math.min(quota, part);
    for (const t of board) if (live(t)) for (const z of t.rounds[0]) if (z.id && !s.signs.some(q => q.id === z.id)) {
      if (s.done.some(q => q.id === z.id)) { z.did = true; t.fresh = false; out.steps++; t.by.add(z.who); const l = range(n).filter(i => i !== z.who && !s.out[i] && !s.haunted[i] && D(i, z) < 5.4); if (l.length) out.aided++; l.forEach(i => { if (job[i] && job[i].with === z.who) t.aid.add(i); }); } else if (s.broken.length > out.broken) { out.broken = s.broken.length; if (t.big) z.id = 0; else t.lost = true; } else z.id = 0; }
    s.done = []; s.broken = s.broken.map(() => "-");
    for (const t of board) if (live(t) && t.rounds[0].every(z => z.did)) { t.rounds.shift(); if (!t.rounds.length) { t.done = true; if (t.at) out.took.push((T - t.at) / 60000); t.by.forEach(i => { marks[i] += P.worth[t.big ? 2 : t.part && !t.extra ? 1 : 0]; if (!lacks(i) && out.ready[i] === undefined) out.ready[i] = T / 60000; }); t.aid.forEach(i => { if (!t.by.has(i)) marks[i] += P.thanks; }); } }
    if (bad >= 0 && P.sure && out.broken < of(P.breaks) && T / 60000 > out.turned + (hurt + 1) * P.sure / 60000) { hurt++; const l = board.filter(t => live(t) && !t.big), busy = l.filter(t => job.some(j => j && j.t === t)), t = pick(busy.length && R() < 0.5 ? busy : l.length ? l : [null]); if (t) { t.lost = true; out.broken++; for (let k = 0; k < 1; k++) s.broken.push("-"); } }
    /* nobody can be left without a task: when there are fewer than are still needed, the house adds one */
    const good = range(n).filter(i => !s.haunted[i]), need = good.reduce((a, i) => a + Math.max(0, Math.ceil(goal - marks[i])), 0); const none = P.refill === "none" && part && good.some(i => marks[i] < goal && !job[i]) && !board.some(t => live(t) && !t.big && !good.some(j => job[j] && job[j].t === t)); if ((none || P.refill === true) && part && (none || board.filter(t => !t.done && !t.lost && !t.big).reduce((a, t) => a + P.worth[t.part && !t.extra ? 1 : 0], 0) < need)) { const t = { part, rounds: [[hid()], [step()]], by: new Set(), aid: new Set(), fresh: true, extra: true }; board.push(t); }
    for (let i = 0; i < n; i++) if (job[i] && (s.haunted[i] || (job[i].t ? !live(job[i].t) || job[i].z.did : !job[job[i].with] || !job[job[i].with].t || job[job[i].with].t !== job[i].of))) { if (job[i].t && job[i].z.did && live(job[i].t) && !job[i].t.big && !s.haunted[i]) { const z = now(job[i].t)[0]; if (z) { job[i] = { t: job[i].t, z, till: W.t + 150e3 }; continue; } } job[i] = null; }
    if (P.own) good.forEach(i => { const t = own[i], left = t.rounds.length, all = of(P.steps); if (t.lost) { deal(i, Math.min(all, left + P.again)); own[i].wait = T + P.gap; } else if (left !== t.left) { t.left = left; t.wait = T + P.gap * (0.5 + R()); if (left) job[i] = null; } own[i].part = Math.max(0, Math.floor((all - own[i].rounds.length) * 3 / all)); });
    for (const i of good) {
      if (!job[i]) {
        const open = board.filter(t => live(t) && (!P.own || own[i] === t && T >= (t.wait || 0)) && (!t.big || more(i) || R() < P.help * 0.02) && now(t).some(z => !good.some(j => job[j] && job[j].z === z)) && (t.big || !good.some(j => job[j] && job[j].t === t))), busy = good.filter(j => j !== i && job[j] && job[j].t && !good.some(k => job[k] && job[k].with === j)).sort((a, b) => D(i, W.pos[a]) - D(i, W.pos[b]))[0];
        if (more(i) && open.length && !(busy !== undefined && R() < P.help * 0.3)) { const t = pick(open), z = pick(now(t).filter(z => !good.some(j => job[j] && job[j].z === z))); t.at = t.at || W.t - start; job[i] = { t, z, till: W.t + 150e3 }; } else if (busy !== undefined && (more(i) && open.length || R() < P.help * 0.05)) job[i] = { with: busy, of: job[busy].t };
      } else if (job[i].t && W.t > job[i].till) { if (s.signs.some(q => q.id === job[i].z.id && (q.step || q.hits))) job[i].till += 30e3; else job[i] = null; }
    }
    s.signs = s.signs.filter(q => q.lie || good.some(i => job[i] && job[i].z && job[i].z.id === q.id && q.who === i));
    for (const i of good) if (job[i] && job[i].z && !s.signs.some(q => q.id === job[i].z.id)) { const z = job[i].z; if (!z.place || s.signs.some(q => q.place === z.place)) { const at = E.TASKS[z.task].on.filter(id => !s.signs.some(q => q.place === id) && !(E.TASKS[z.task].steps[0] === "open" && s.opened.includes(id))); if (!at.length) { s.opened = []; continue; } z.place = pick(at); } const [x, y, h] = E.PLACES[z.place].at; Object.assign(z, { id: s.next++, who: i, x, y }); s.signs.push({ id: z.id, who: i, task: z.task, place: z.place, x, y, z: h, step: 0, hits: 0 }); }
    if (W.t - start > ends[2] - 1500) s.count = s.need = 1;                                     // midnight is over: the gate bell
    if (s.phase === "search" && range(n).every(i => s.out[i])) { dark += 250; if (dark >= P.dark) { dark = 0; out.dark++; s.out[pick(good)] = false; } } else dark = 0;
  };
  const told = i => { const q = job[i]; return !q ? null : q.with !== undefined ? at0.pos && at0.pos[q.with] : q.t.fresh && !q.t.big ? null : q.z.place; };
  const r = night(n, sk, { state: s, part: true, trust: true, each, told, pace: i => (job[i] && job[i].z && job[i].z.carry ? P.carry : 1) }); s = r.state; Object.assign(LV, keep); E.NIGHT.breaks[n] = B0; E.TURN.last = LAST; E.NIGHT.work = W0;
  const bad = range(n).filter(i => s.haunted[i]), good = range(n).filter(i => !s.haunted[i]), caught = Array(n).fill(0), end = marks.slice(), wrong = [], named = {}; let right = 0;
  for (const i of good) {
    const sure = P.sure2[0] + (P.sure2[1] - P.sure2[0]) * R(), dares = P.rule === "marks" ? (marks[i] >= goal + 1 ? sure > 0.4 : marks[i] >= goal ? sure > P.dare : true) : marks[i] >= goal ? sure > P.dare : true; if (!dares) continue;
    if (bad.length && R() < sure) { const b = pick(bad); caught[b]++; right++; named[i] = b; } else { wrong.push(i); if (P.rule === "marks") end[i]--; else end[i] = -9; }
  }
  if (P.rule === "marks") for (const i in named) if (!P.only || caught[named[i]] >= of(P.catch)) end[i]++;
  const free = good.filter(i => end[i] >= goal), lost = good.length - free.length, walk = bad.filter(i => caught[i] < of(P.catch)), win = walk.length && lost >= walk.length;
  return Object.assign(out, { mins: r.mins + 2 * P.walk / 60000, why: s.phase === "home" ? "" : s.result ? s.result.why : "slow", enough: good.filter(i => !lacks(i)).length / good.length, live: free.length / good.length, bad: bad.length, walk: walk.length, win: win ? 1 : 0, lost, right, wrong: wrong.length, fin: marks.map(m => m >= goal), who: bad, left: own.map(t => t.rounds.length), tasks: board.filter(t => t.done).length, of: board.length, ev: r.ev });
}
const at0 = {}; { const copy = E.where.copy; E.where.copy = (s, W, dt, rng) => { at0.pos = W.pos; return copy(s, W, dt, rng); }; }
module.exports = { long, PLAN };
if (require.main === module) {
  const N = +process.argv[2] || 200, only = +process.argv[3] || 0, sks = Object.keys(SKILL).filter(k => process.argv.includes(k)), plan = JSON.parse((process.argv.find(a => a.startsWith("--plan=")) || "--plan={}").slice(7));
  for (const n of only ? [only] : [2, 3, 4]) for (const k of sks.length ? sks : ["usual"]) {
    const r = range(N).map(() => long(n, SKILL[k], { plan })), pc = f => Math.round(100 * r.filter(f).length / N) + "%", sum = f => r.reduce((a, x) => a + f(x), 0), av = f => (sum(f) / N).toFixed(1), hs = r.filter(x => x.bad), of1 = f => Math.round(100 * hs.filter(f).length / Math.max(1, hs.length)) + "%", took = r.flatMap(x => x.took), ready = r.flatMap(x => x.ready.filter(v => v !== undefined));
    console.log(`${n}p ${k} ${JSON.stringify(plan)}: of the friends, enough marks ${Math.round(100 * sum(x => x.enough) / N)}%, survive ${Math.round(100 * sum(x => x.live) / N)}% (all ${pc(x => x.live === 1)}, none ${pc(x => !x.live)}) · haunted ${[0, 1, 2].map(k => pc(x => x.bad === k)).join("/")} (first in minute ${(sum(x => x.turned || 0) / Math.max(1, r.filter(x => x.turned).length)).toFixed(1)}) · of nights with somebody haunted: one walks out ${of1(x => x.walk)}, they win ${of1(x => x.win)} · right ${av(x => x.right)}, wrong ${av(x => x.wrong)}, lost ${av(x => x.lost)} · ${av(x => x.mins)} min, ready at minute ${(ready.reduce((a, x) => a + x, 0) / Math.max(1, ready.length)).toFixed(1)} · a task takes ${(took.reduce((a, x) => a + x, 0) / Math.max(1, took.length)).toFixed(1)} min, done ${av(x => x.tasks)} of ${av(x => x.of)}, broken ${av(x => x.broken)} · steps with a friend's light ${Math.round(100 * sum(x => x.aided) / sum(x => x.steps))}% · lanterns out ${av(x => x.ev.lanternOut || 0)}, all dark ${av(x => x.dark)}`);
  }
}
