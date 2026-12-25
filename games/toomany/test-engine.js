/* node games/toomany/test-engine.js */
"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry32 } = { mulberry32: a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } };
let n = 0; const test = (name, f) => { try { f(); n++; } catch (e) { console.error("FAILED: " + name); console.error(e); process.exitCode = 1; } };
const P = E.PLACE, far = { x: 0, y: -10 };
function night(players, seed) { const rng = mulberry32(seed || 1); let s = E.newGame({ players, names: ["Ana", "Bo", "Cy", "Di"].slice(0, players), options: { hunt: "off" } }, rng); const g = { rng, events: [], get s() { return s; }, do(p, a) { const r = E.act(s, p, a, rng); s = r.state; g.events = r.events; return r.events.map(e => e.type); } }; return g; }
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

/* ---- the hunt ---- */
function hunted(k, seed) { const g = night(k, seed); g.s.options.hunt = true; toDrum(g); return g; }
function stand(w, p, x, y, a, r) { w.pos[p] = { x, y, a, r: !!r }; const t = w.trail[p], l = t[t.length - 1]; if (!l || Math.hypot(l.x - x, l.y - y) > 0.1) t.push({ t: w.t, x, y }); }
function run(g, w, ms, each) { const rng = mulberry32(3); let a = null; for (const end = w.t + ms; w.t < end && !a; w.t += 250) { if (each) each(); w.g = E.where.copy(g.s, w, 250, rng); a = E.where.tick(g.s, w, 250); if (a && a.type === "sniff" && g.auto) { g.do(null, a); g.sniffs = (g.sniffs || 0) + 1; a = null; } if (a && a.type === "lie") { (g.lies = g.lies || []).push(a); g.do(null, a); a = null; } } return a; }
test("hunt: it comes for whoever looks away, and stands still while somebody looks at it", () => {
  for (const k of [2, 3, 4]) for (let seed = 1; seed < 12; seed++) {
    const g = hunted(k, seed), w = world(k); for (let i = 0; i < k; i++) stand(w, i, i * 0.8 - 1, 3, 0); const a = run(g, w, 60000); assert(a && a.type === "sniff", "it arrives"); assert(w.t < 45000, "in time: " + w.t);
    const h = world(k); for (let i = 0; i < k; i++) stand(h, i, i * 0.8 - 1, 3, 0); run(g, h, 14500); assert(h.g, "it is somewhere"); const was = { x: h.g.x, y: h.g.y };
    assert.equal(run(g, h, 60000, () => stand(h, 0, h.pos[0].x, h.pos[0].y, Math.atan2(h.g.x - h.pos[0].x, h.g.y - h.pos[0].y))), null); assert(Math.hypot(h.g.x - was.x, h.g.y - was.y) < 0.6, "it stood still");
  }
});
test("hunt: it never moves or appears in front of somebody", () => {
  const g = hunted(3, 5), w = world(3), rng = mulberry32(8); for (; w.t < 90000; w.t += 250) {
    for (let p = 0; p < 3; p++) { const a = w.t / 8000 + p * 2.1; stand(w, p, Math.cos(a) * 6, -4 + Math.sin(a) * 3.5, a * 1.7); } const old = w.g; w.g = E.where.copy(g.s, w, 250, rng); E.where.tick(g.s, w, 250);
    if (w.g && (!old || Math.hypot(old.x - w.g.x, old.y - w.g.y) > 1e-9)) assert(!w.pos.some(q => E.sees(q, false, w.g.x, w.g.y)), "moved in sight at " + w.t);
  }
});
test("hunt: three visits take a whole name, the rest go on, and the last friend alone has lost", () => {
  const g = hunted(3, 7), all = [P.drum, P.drum, P.drum]; let ev = g.do(null, { type: "taken", target: 1 }); assert(ev.includes("taken") && ev.includes("stroke") && g.s.out[1]); assert.throws(() => g.do(null, { type: "taken", target: 1 }), /Nothing/);
  for (let i = 0; i < 2; i++) { g.do(0, { type: "relight", target: 1, at: all }); ev = g.do(null, { type: "taken", target: 1 }); } assert(ev.includes("gone") && g.s.gone[1] && !E.isOver(g.s)); assert(!E.waitingOn(g.s).includes(1)); const j = E.jobs(g.s); assert(j.hear !== 1 && j.beat !== 1); assert.throws(() => g.do(1, { type: "listen" }), /name/);
  [0, 2].forEach(p => assert.notEqual(E.view(g.s, p).copyAs, 1)); for (let i = 0; i < 3; i++) { ev = g.do(null, { type: "taken", target: 0 }); if (i < 2) g.do(2, { type: "relight", target: 0, at: all }); } assert(E.isOver(g.s) && !g.s.result.won && g.s.result.gone === 0);
});
test("hunt: blowing out the right lantern sends it away, the wrong one costs a friend a stroke", () => {
  const g = hunted(3, 9), w = world(3); for (let i = 0; i < 3; i++) stand(w, i, i - 1, 3, 0); run(g, w, 16000); assert(w.g); assert(g.do(0, { type: "snuff", who: "copy" }).includes("snuffed")); const t = w.t; run(g, w, 44000); assert.equal(w.g, null); run(g, w, 6000); assert(w.g, "it is back after " + (w.t - t));
  assert.throws(() => g.do(0, { type: "snuff", who: 1, at: [P.drum, far, far] }), /closer/); g.do(0, { type: "snuff", who: 1, at: [far, far, far] }); assert.equal(g.s.strokes[1], 2); assert(g.s.out[1]);
});
test("hunt: when the incense has burnt down the night goes on with one chance fewer; without the hunt nothing changes", () => {
  const g = hunted(2, 4); assert.equal(E.deadline(g.s).key, "incense"); g.do(null, { type: "time" }); assert.equal(g.s.phase, "dark"); g.do(null, { type: "time" }); assert.equal(E.view(g.s, 0).triesLeft, 1);
  const h = night(2, 4); toDrum(h); assert.equal(E.deadline(h.s), null); assert.throws(() => h.do(0, { type: "snuff", who: "copy" }), /Not yet/); assert.throws(() => h.do(null, { type: "taken", target: 0 }), /Nothing/);
});

test("hunt: beside you it listens. Keep still and it goes past; walk, turn, lift the lantern or tremble and it has you; a friend can stare it away", () => {
  const meet = (k, move, look) => { const g = hunted(k, 4), w = world(k); g.auto = true; for (let i = 0; i < k; i++) stand(w, i, i * 0.8 - 1, 3, 0); let since = 0; const a = run(g, w, 60000, () => { const q = g.s.sniff; if (!q) return; since += 250; const o = w.pos[q.seat]; if (move && since > 2500) move(o); if (look) { const f = (q.seat + 1) % k, p = w.pos[f]; p.a = Math.atan2(w.g.x - p.x, w.g.y - p.y); } }); return { g, a, since, w }; };
  const calm = meet(2); assert.equal(calm.a.type, "passed"); assert(calm.since > 5500 && calm.since < 7000, "held " + calm.since); const q = calm.g.s.sniff.seat; assert(E.view(calm.g.s, q).sniff > 0 && !E.view(calm.g.s, 1 - q).sniff); calm.g.do(null, calm.a); assert.equal(calm.g.s.sniff, null); assert.deepEqual(calm.g.s.strokes, [3, 3]); assert.equal(run(calm.g, calm.w, 8000), null);
  for (const f of [o => { o.x += 0.2; }, o => { o.a += 0.2; }, o => { o.r = true; }, o => { o.s = true; }]) { const m = meet(3, f); assert.equal(m.a.type, "taken"); assert(m.since < 5000); m.g.do(null, m.a); assert.equal(m.g.s.strokes.reduce((x, y) => x + y), 8); assert.equal(m.g.s.sniff, null); }
  const saved = meet(3, null, true); assert.equal(saved.a.type, "passed"); assert(saved.since < 3500, "stared away after " + saved.since); assert(!JSON.stringify(saved.g.events).includes("sniff"));
});

/* ---- words without a voice ---- */
test("phrases, beats and notes reach everybody, carry no secret, and change nothing in the night", () => {
  const g = night(3, 5); assert.throws(() => g.do(0, { type: "say", k: "come" }), /Not yet/); toSeats(g); const was = JSON.stringify(g.s), last = () => g.events[g.events.length - 1];
  g.do(0, { type: "say", k: "here", at: [P.drum] }); assert.deepEqual(last(), { type: "say", seat: 0, k: "here", place: "drums", to: null }); g.do(1, { type: "say", k: "notme", to: 2 }); assert.equal(last().to, 2); g.do(1, { type: "say", beats: [1, 0, 7, 1] }); assert.deepEqual(last().beats, [1, 0, 0, 1]);
  g.do(2, { type: "say", text: "  hello\n\u202ethere " + "x".repeat(99) }); assert(last().text.startsWith("hello there x") && last().text.length === E.NOTE); assert.throws(() => g.do(2, { type: "say", text: " \n " }), /Write/); assert.throws(() => g.do(2, { type: "say", k: "secret" }), /phrases/); assert.equal(JSON.stringify(g.s), was);
});
test("slips can be shown to a friend close by, and only to that friend", () => {
  const g = night(3, 5); toSeats(g); const n0 = E.view(g.s, 1).clues.length; assert.throws(() => g.do(0, { type: "show", to: 1, at: [far, P.drum, far] }), /closer/); g.do(0, { type: "show", to: 1, at: [far, far, far] });
  assert.equal(E.view(g.s, 1).clues.length, n0 + 2); assert.equal(E.view(g.s, 1).clues.filter(c => c.from === 0).length, 2); assert.equal(E.view(g.s, 2).clues.length, 2); assert.deepEqual(E.view(g.s, 0).showed, [1]); assert(!JSON.stringify(E.view(g.s, 2)).includes("seen"));
});
test("hunt: now and then it speaks as the friend it looks like, in exactly a friend's words", () => {
  const g = hunted(3, 6), w = world(3); g.s.options.voices = true; for (let i = 0; i < 3; i++) stand(w, i, i - 1, 3, 0); run(g, w, 200000, () => { if (w.g) stand(w, 0, -1, 3, Math.atan2(w.g.x + 1, w.g.y - 3)); }); assert(g.lies && g.lies.length >= 1 && g.lies.length <= 3, "lies " + (g.lies || []).length);
  const e = g.events.filter(x => x.type === "say"); assert.equal(e.length, g.lies.length); e.forEach(x => assert.deepEqual(Object.keys(x).sort(), ["k", "place", "seat", "to", "type"]));
});
console.log(n + " tests passed");
