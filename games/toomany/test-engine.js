/* node games/toomany/test-engine.js */
"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry32 } = { mulberry32: a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } };
let n = 0; const test = (name, f) => { try { f(); n++; } catch (e) { console.error("FAILED: " + name); console.error(e); process.exitCode = 1; } };
const P = E.PLACE, far = { x: 0, y: -10 };
function night(players, seed) { const rng = mulberry32(seed || 1); let s = E.newGame({ players, names: ["Ana", "Bo", "Cy", "Di"].slice(0, players), options: {} }, rng); const g = { rng, events: [], get s() { return s; }, do(p, a) { const r = E.act(s, p, a, rng); s = r.state; g.events = r.events; return r.events.map(e => e.type); } }; return g; }
const seats = g => [...Array(g.s.n).keys()];
function toSeats(g) { seats(g).forEach(p => g.do(p, { type: "sign" })); assert.equal(g.s.phase, "gate"); g.do(null, { type: "doorOpens" }); assert.equal(g.s.phase, "seats"); }
const sit = (g, p, q) => { const at = []; at[p] = E.seatSpot(q); return g.do(p, { type: "sit", table: q.table, side: q.side, at }); };
function toDrum(g) { toSeats(g); seats(g).forEach(p => sit(g, p, g.s.right[p])); assert.equal(g.s.phase, "show"); g.do(null, { type: "time" }); assert.equal(g.s.phase, "drum"); }
function playTune(g, wrong) { const j = E.jobs(g.s), t = E.view(g.s, j.hear).tunes, d = j.watch.length ? E.view(g.s, j.watch[0]).door : 0, at = []; at[j.beat] = P.drum; let ev; t[d].forEach((b, i) => { ev = g.do(j.beat, { type: "beat", b: wrong && i === 0 ? 1 - b : b, at }); }); return ev; }
function toLast(g) { toDrum(g); for (let i = 0; i < 3; i++) playTune(g); assert.equal(g.s.phase, "dark"); g.do(null, { type: "time" }); assert.equal(g.s.phase, "last"); }

for (const k of [2, 3, 4]) {
  test(k + " players: a whole night, won", () => { for (let seed = 1; seed < 40; seed++) { const g = night(k, seed); toLast(g); seats(g).forEach(p => g.do(p, { type: "mark", who: "copy" })); assert(E.isOver(g.s) && g.s.result.won); assert.deepEqual(E.ranking(g.s)[0].length, k); E.awards(g.s); } });
  test(k + " players: every clue is true, is on somebody else's phone, and together they point at one seat", () => {
    for (let seed = 1; seed < 200; seed++) {
      const g = night(k, seed); toSeats(g); const s = g.s;
      seats(g).forEach(p => E.view(s, p).clues.forEach(c => assert.notEqual(c.about, p)));
      const all = seats(g).flatMap(p => E.view(s, p).clues);
      seats(g).forEach(x => {
        const mine = all.filter(c => c.about === x), fit = []; assert.equal(mine.length, 2);
        P.tables.forEach((_, table) => E.SIDES.forEach(side => { if (mine.every(c => c.kind === "side" ? c.side === side : c.kind === "tag" ? s.tags[table] === c.flower : table - s.tags.indexOf(c.flower) === c.step)) fit.push({ table, side }); }));
        assert.deepEqual(fit, [s.right[x]]);
      });
    }
  });
  test(k + " players: the copy always looks like somebody else, and not the same friend everywhere", () => { for (let seed = 1; seed < 200; seed++) { const g = night(k, seed), w = seats(g).map(p => E.view(g.s, p).copyAs); w.forEach((x, p) => assert(x !== p && x >= 0 && x < k)); if (k > 2) assert(new Set(w).size > 1); } });
}
test("nothing about the copy or somebody's own seat leaks", () => {
  const g = night(3, 5); toSeats(g);
  for (const p of [null, 0, 1, 2]) { const v = JSON.stringify(E.view(g.s, p)); assert(!v.includes("right\"") && !v.includes("wears")); }
  assert.deepEqual(E.view(g.s, null).clues, []); assert.equal(E.view(g.s, null).copyAs, null);
  const h = night(3, 5); toDrum(h); const j = E.jobs(h.s); assert.equal(E.view(h.s, j.beat).tunes, null); assert.equal(E.view(h.s, j.beat).door, null); assert.equal(E.view(h.s, j.hear).door, null); assert.equal(E.view(h.s, j.watch[0]).tunes, null);
  assert.equal(E.view(h.s, j.beat).copyAs, j.hear);
});
test("wrong seats: how many are right, everybody stands, one lantern goes out and a lit friend relights it from close by", () => {
  const g = night(3, 9); toSeats(g); const w = P.tables.findIndex((_, t) => !g.s.right.some(q => q.table === t)) ;
  sit(g, 0, g.s.right[0]); assert.throws(() => sit(g, 1, g.s.right[0]), /already/); sit(g, 1, g.s.right[1]); const ev = sit(g, 2, { table: w, side: "gate" });
  assert(ev.includes("wrongSeats") && ev.includes("lanternOut")); assert.equal(g.events.find(e => e.type === "wrongSeats").right, 2); assert(g.s.out[2] && g.s.taken.every(x => !x));
  assert.throws(() => g.do(0, { type: "relight", target: 2, at: [far, null, { x: 5, y: 0 }] }), /closer/); assert.throws(() => g.do(0, { type: "relight", target: 2 }), /closer/); assert.throws(() => g.do(2, { type: "relight", target: 0, at: [far, far, far] }), /burning/);
  g.do(0, { type: "relight", target: 2, at: [far, null, far] }); assert(!g.s.out[2]);
});
test("you must stand at the stool, the drum and the zither", () => { const g = night(2, 3); toSeats(g); assert.throws(() => g.do(0, { type: "sit", table: 0, side: "gate", at: [far] }), /stool/); const h = night(2, 3); toDrum(h); const j = E.jobs(h.s); assert.throws(() => h.do(j.beat, { type: "beat", b: 0, at: [far, far] }), /great drum/); assert.throws(() => h.do(j.hear, { type: "listen", at: [far, far] }), /zither/); assert.throws(() => h.do(j.hear, { type: "beat", b: 0, at: [P.drum, P.drum] }), /else/); });
test("a wrong tune costs the drummer the lantern; when all are out they come back", () => { const g = night(2, 4); toDrum(g); const b = E.jobs(g.s).beat; playTune(g, true); assert(g.s.out[b]); const ev = playTune(g, true); assert(ev.includes("allDark") && g.s.out.every(x => !x)); assert.equal(g.s.round, 0); assert.equal(g.s.dread, 1); });
test("the jobs change every round", () => { const g = night(3, 8); toDrum(g); const seen = new Set(); for (let i = 0; i < 3; i++) { seen.add(E.jobs(g.s).beat); if (i < 2) playTune(g); } assert.equal(seen.size, 3); });
test("the last choice: more than half must see it, two tries, then the bad ending", () => {
  const g = night(4, 6); toLast(g); g.do(0, { type: "mark", who: "copy" }); g.do(1, { type: "mark", who: "copy" }); g.do(2, { type: "mark", who: 3 }); const ev = g.do(3, { type: "mark", who: 2 }); assert(ev.includes("blewWrong")); assert.equal(g.s.phase, "last"); assert(g.s.marks.every(m => m === null));
  assert.throws(() => g.do(0, { type: "mark", who: 0 }), /figures/);
  [1, 0, 0, 0].forEach((who, p) => g.do(p, { type: "mark", who })); assert(E.isOver(g.s) && !g.s.result.won); assert.equal(g.s.result.gone, 0); assert.throws(() => g.do(0, { type: "mark", who: 1 }), /over/);
});
test("the closing gong: everybody else sits, and the show ends for good", () => {
  for (const k of [2, 3, 4]) { const g = night(k, 8); assert.throws(() => g.do(0, { type: "gong", at: [P.drum] }), /not time/); toLast(g); assert.throws(() => g.do(0, { type: "gong", at: [far] }), /drum wing/);
    g.do(0, { type: "gong", at: [P.drum] }); assert.equal(g.s.phase, "last"); assert.equal(g.events.find(e => e.type === "gong").standing, k - 1);
    for (let p = 1; p < k; p++) sit(g, p, { table: p - 1, side: "gate" }); assert.equal(g.s.phase, "last"); g.do(0, { type: "gong", at: [P.drum] }); assert(g.s.result.won && g.s.result.closed); }
  const h = night(2, 8); toLast(h); [0, 1].forEach(p => h.do(p, { type: "mark", who: "copy" })); assert(h.s.result.won && !h.s.result.closed);
});
test("once a night something else lights the lantern, and only while no friend is near", () => {
  const g = night(3, 4); toDrum(g); playTune(g); const j = E.jobs(g.s), b = j.beat; playTune(g, true); assert(g.s.out[b]);
  const w = { t: 0, pos: [far, far, far].slice(), trail: [], g: { x: P.drum.x + 1, y: P.drum.y }, mem: {} }; w.pos[b] = P.drum; const run = ms => { let a = null; for (let t = 0; t < ms && !a; t += 250) a = E.where.tick(g.s, w, 250); return a; };
  w.pos[j.hear] = { x: P.drum.x + 2, y: P.drum.y }; assert.equal(run(20000), null); w.pos[j.hear] = far; const a = run(8000); assert.deepEqual(a, { type: "falseLight", target: b });
  g.do(null, a); assert(!g.s.out[b]); const e = g.events.filter(x => x.type === "relit").pop(); assert.equal(e.by, E.view(g.s, b).copyAs); assert.deepEqual(Object.keys(e).sort(), ["by", "seat", "type"]); assert(!JSON.stringify(E.view(g.s, 0)).includes("falseLit"));
  playTune(g, true); assert.equal(run(20000), null); assert.throws(() => g.do(null, a), /Nothing/);
});
test("time runs out in the last room", () => { const g = night(2, 6); toLast(g); assert(E.deadline(g.s).ms > 0); g.do(null, { type: "time" }); assert(!g.s.result.won); });
test("somebody leaves: the night goes on in every phase", () => {
  for (let seed = 1; seed < 30; seed++) {
    const g = night(3, seed); g.do(0, { type: "sign" }); g.do(1, { type: "sign" }); g.do(2, E.autoplay(g.s, 2)); assert.equal(g.s.phase, "gate"); assert.equal(E.autoplay(g.s, 2), null); assert.deepEqual(E.waitingOn(g.s), [0, 1]);
    g.do(null, { type: "doorOpens" }); const all = [0, 1].flatMap(p => E.view(g.s, p).clues); assert.equal(all.length, 6); [0, 1].forEach(p => sit(g, p, g.s.right[p])); assert.equal(g.s.phase, "show"); g.do(null, { type: "time" });
    playTune(g); g.do(2, { type: "back" }); assert.equal(E.jobs(g.s).watch.length, 1); playTune(g); g.do(2, { type: "away" }); playTune(g); g.do(null, { type: "time" }); [0, 1].forEach(p => { assert.notEqual(E.view(g.s, p).copyAs, 2); g.do(p, { type: "mark", who: "copy" }); }); assert(g.s.result.won);
  }
});
test("who comes back gets the own slips back", () => { const g = night(3, 5); toSeats(g); const was = JSON.stringify([0, 1, 2].map(p => E.view(g.s, p).clues)); g.do(1, { type: "away" }); assert.notEqual(JSON.stringify([0, 1, 2].map(p => E.view(g.s, p).clues)), was); g.do(1, { type: "back" }); assert.equal(JSON.stringify([0, 1, 2].map(p => E.view(g.s, p).clues)), was); assert(!was.includes("home")); });
test("one person left alone can still finish", () => { const g = night(2, 2); toSeats(g); g.do(1, { type: "away" }); assert.equal(E.view(g.s, 0).clues.length, 4); sit(g, 0, g.s.right[0]); g.do(null, { type: "time" }); for (let i = 0; i < 3; i++) playTune(g); g.do(null, { type: "time" }); g.do(0, { type: "mark", who: "copy" }); assert(g.s.result.won); });

/* ---- the copy's walk ---- */
function world(k) { return { t: 0, pos: Array(k).fill(null), trail: Array.from({ length: k }, () => []), g: null, mem: {} }; }
function walk(w, p, x, y, r) { const o = w.pos[p]; w.pos[p] = { x, y, a: 0, r: !!r }; if (!o || Math.hypot(o.x - x, o.y - y) > 0.1) w.trail[p].push({ t: w.t, x, y }); }
test("the gate opens after everybody has held up a lantern on the doorstep", () => {
  const g = night(2, 1); seats(g).forEach(p => g.do(p, { type: "sign" })); const w = world(2); walk(w, 0, 0, -12.5, true); walk(w, 1, 1, -12.5, false); let a = null;
  for (let i = 0; i < 40; i++) a = a || E.where.tick(g.s, w, 250); assert.equal(a, null); w.pos[1].r = true; for (let i = 0; i < 11; i++) a = a || E.where.tick(g.s, w, 250); assert.deepEqual(a, { type: "doorOpens" }); g.do(null, a); assert.equal(E.where.tick(g.s, w, 250), null);
});
test("the copy only treads where somebody walked, keeps its distance, and has learned to be on time", () => {
  const g = night(3, 11); toLast(g); const w = world(3), rng = mulberry32(7); let seen = 0, nearest = 99;
  const path = (p, t) => { const a = t / 9000 + p * 2.1; return [Math.cos(a) * 7, -5 + Math.sin(a) * 4]; };
  for (w.t = 0; w.t < 120000; w.t += 250) {
    for (let p = 0; p < 3; p++) if (w.t < 100000 || p) walk(w, p, ...path(p, w.t), w.t > 60000 && w.t < 63000); else walk(w, p, w.pos[p].x, w.pos[p].y);
    const old = w.g; w.g = E.where.copy(g.s, w, 250, rng); if (!w.g) continue; seen++;
    const step = old && Math.hypot(old.x - w.g.x, old.y - w.g.y); if (step > 0.6) assert(Math.min(...w.pos.map(q => Math.hypot(q.x - w.g.x, q.y - w.g.y))) > 2.5, "jumped in sight");
    const off = Math.min(...w.trail.flat().map(q => Math.hypot(q.x - w.g.x, q.y - w.g.y))); assert(off < 1.2, "left the path: " + off); if (step > 0.01) nearest = Math.min(nearest, ...w.pos.map(q => Math.hypot(q.x - w.g.x, q.y - w.g.y)));                // people may walk up to it; it never walks up closer than this
    if (w.t === 60250 || w.t === 62500) assert(w.g.r.every(Boolean), "by now it is as quick as a friend"); if (w.t === 63250) assert(w.g.r.every(x => !x));
  }
  assert(seen > 400, "seen " + seen); assert(nearest > 0.9, "came as close as " + nearest);
});
test("in the last room it always turns up, even when nobody has walked anywhere", () => {
  for (let k = 2; k <= 4; k++) for (let seed = 1; seed < 20; seed++) {
    const g = night(k, seed); toLast(g); const w = world(k), rng = mulberry32(seed); w.mem.since = 0; let first = null, last = null;
    for (w.t = 0; w.t < 60000; w.t += 250) { for (let p = 0; p < k; p++) { if (!w.pos[p]) w.pos[p] = { x: 5 + p * 0.4, y: -8, a: 0, r: false }; w.pos[p].r = w.t > 30000; } w.g = E.where.copy(g.s, w, 250, rng); if (w.g && first === null) first = w.t; if (w.g && last) assert(Math.hypot(w.g.x - last.x, w.g.y - last.y) < 0.6); last = w.g; }
    assert(first !== null && first < 5000, "first seen " + first); assert(w.g.lit && w.g.r.every(Boolean)); assert(Math.hypot(w.g.x - 5, w.g.y + 8) > 2.6);
  }
  const g = night(3, 4); toLast(g); const w = world(3); w.pos = [6, 6.4, 6.8].map(x => ({ x, y: -8, a: 0, r: false })); for (let i = 0; i < 40; i++) w.trail[2].push({ t: i * 100, x: -4 + i * 0.25, y: -8 }); w.t = 4000;
  for (let i = 0; i < 20; i++) { const h = world(3); h.pos = w.pos; h.trail = w.trail; h.t = 26000; assert(E.where.copy(g.s, h, 250, mulberry32(i)), "one trail is enough, whoever it belongs to"); }
});
test("it learns: every tune makes it quicker with its lantern", () => {
  const lag = g => { const w = world(3), rng = mulberry32(5); let up = null; for (w.t = 0; w.t < 90000; w.t += 250) { for (let p = 0; p < 3; p++) { const a = w.t / 9000 + p * 2.1; walk(w, p, Math.cos(a) * 7, -5 + Math.sin(a) * 4, w.t >= 80000); } w.g = E.where.copy(g.s, w, 250, rng); if (w.t >= 80000 && w.g && w.g.r[0] && up === null) up = w.t - 80000; } return up; };
  const g = night(3, 11), seen = []; toDrum(g); playTune(g); seen.push(lag(g)); playTune(g); seen.push(lag(g)); playTune(g); g.do(null, { type: "time" }); seen.push(lag(g)); assert(seen[0] > seen[1] && seen[1] > seen[2] && seen[2] === 0, seen.join());
  g.do(0, { type: "mark", who: 1 }); g.do(1, { type: "mark", who: 0 }); g.do(2, { type: "mark", who: 0 }); assert(lag(g) > 0, "after a wrong choice it slips");
});
test("the copy stays away before the show and has no light then", () => { const g = night(2, 3); toSeats(g); const w = world(2), rng = mulberry32(3); let seen = 0; for (w.t = 0; w.t < 90000; w.t += 250) { const a = w.t / 7000; walk(w, 0, Math.cos(a) * 8, -5 + Math.sin(a) * 4.5); walk(w, 1, 0, -9); w.g = E.where.copy(g.s, w, 250, rng); if (w.g) { seen++; assert.equal(w.g.lit, false); } } assert(seen > 100); });
console.log(n + " tests passed");
