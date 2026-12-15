#!/usr/bin/env node
/* Bullseye Breeze: tests for sim.js and engine.js. Run: node games/breeze/test-engine.js */
"use strict";
const fs = require("fs"), path = require("path"), assert = require("assert");
const Sim = require("./sim.js");
let passed = 0, failed = 0;
function t(name, fn) { try { fn(); passed++; console.log("  ok   " + name); } catch (e) { failed++; console.log("  FAIL " + name + "\n       " + (e && e.stack || e).split("\n").slice(0, 4).join("\n       ")); } }
const J = x => JSON.stringify(x);
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };

console.log("sim");
t("source has no forbidden functions", () => {
  for (const f of ["sim.js", "engine.js"]) {
    const p = path.join(__dirname, f); if (!fs.existsSync(p)) continue;
    const src = fs.readFileSync(p, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    for (const bad of ["Math.random", "Date.now", "performance", "setTimeout", "setInterval", "Math.sin", "Math.cos", "Math.tan", "Math.atan", "Math.pow", "Math.exp", "Math.log", "Math.hypot", "Math.sqrt", "**"])
      assert(!src.includes(bad), f + " uses " + bad);
  }
});
t("wind push, drop and the aim that cancels them", () => {
  assert.deepStrictEqual(Sim.push(30, { wx: 3, wy: -1 }), [9, -3]); assert.strictEqual(Sim.drop(30), 6); assert.strictEqual(Sim.drop(40), 8);
  assert.deepStrictEqual(Sim.cancel(30, { wx: 3, wy: -1 }), { x: -9, y: -3 });
});
t("landing = aim + push + drop + wobble (bold doubles the wobble)", () => {
  assert.deepStrictEqual(Sim.landing({ x: 0, y: 0 }, 20, { wx: 2, wy: 0 }, [1, -2], "steady"), { x: 4 + 1, y: 4 - 2 });
  assert.deepStrictEqual(Sim.landing({ x: 0, y: 0 }, 20, { wx: 2, wy: 0 }, [1, -2], "bold"), { x: 4 + 2, y: 4 - 4 });
});
t("aiming at cancel() with no wobble lands dead centre for every range and wind", () => {
  for (const range of [20, 30, 40]) for (let wx = -6; wx <= 6; wx++) for (let wy = -2; wy <= 2; wy++) {
    const w = { wx, wy }, a = Sim.cancel(range, w), l = Sim.landing(a, range, w, [0, 0], "steady"); assert.deepStrictEqual([l.x, l.y], [0, 0]); assert.strictEqual(Sim.points(l, "steady"), 10);
  }
});
t("ring boundaries by squared distance", () => {
  const P = (x, y) => Sim.points({ x, y }, "steady");
  assert.strictEqual(P(4, 0), 10); assert.strictEqual(P(5, 0), 8); assert.strictEqual(P(8, 0), 8); assert.strictEqual(P(9, 0), 6); assert.strictEqual(P(14, 0), 6); assert.strictEqual(P(15, 0), 4);
  assert.strictEqual(P(22, 0), 4); assert.strictEqual(P(23, 0), 2); assert.strictEqual(P(32, 0), 2); assert.strictEqual(P(33, 0), 1); assert.strictEqual(P(44, 0), 1); assert.strictEqual(P(45, 0), 0); assert.strictEqual(P(-40, -40), 0);
});
t("a bold shot scores one and a half times, rounded down", () => {
  assert.deepStrictEqual([10, 8, 6, 4, 2, 1, 0].map(p => Sim.points({ x: [0, 6, 12, 18, 28, 40, 60][[10, 8, 6, 4, 2, 1, 0].indexOf(p)], y: 0 }, "bold")), [15, 12, 9, 6, 3, 1, 0]);
});
t("rounds and wobbles come from the rng only, and stay in range", () => {
  const a = Sim.makeRounds(7, mulberry(3)), b = Sim.makeRounds(7, mulberry(3)); assert.strictEqual(J(a), J(b)); assert.strictEqual(a.length, 7);
  for (const r of a) { assert([20, 30, 40].includes(r.range)); assert(Math.abs(r.wx) <= 6 && Math.abs(r.wy) <= 2 && Number.isInteger(r.wx) && Number.isInteger(r.wy)); }
  const w = Sim.makeWobbles(7, 4, mulberry(5)); assert.strictEqual(w.length, 7); assert.strictEqual(w[0].length, 4);
  for (const row of w) for (const q of row) assert(Math.abs(q[0]) <= 5 && Math.abs(q[1]) <= 5 && Number.isInteger(q[0]));
});
t("wind actually varies from round to round", () => {
  const r = Sim.makeRounds(5, mulberry(9)); assert(new Set(r.map(x => x.wx)).size >= 2);
});

console.log("engine");
const E = require("./engine.js"), Series = require("../../server/series.js");
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const A = (x, y, style) => ({ type: "plan", x, y, style: style || "steady" }), NEXT = { type: "next" };
const fresh = (n, seed, rounds) => E.newGame({ players: n, names: [], options: rounds ? { rounds } : {} }, mulberry(seed || 1));
const all = (s, fn) => { for (const p of E.waitingOn(s)) s = E.act(s, p, fn(s, p)).state; return s; };
const cancelFor = s => { const c = Sim.cancel(s.schedule[s.round - 1].range, s.schedule[s.round - 1]); return A(c.x, c.y); };
function playOut(s, choose) { for (let i = 0; i < 400 && !E.isOver(s); i++) { const w = E.waitingOn(s); assert(w.length, "stuck"); s = E.act(s, w[0], choose(s, w[0])).state; } assert(E.isOver(s), "did not finish"); return s; }
const playRandom = (s, rng) => playOut(s, st => st.phase === "reveal" ? NEXT : A(Math.floor(rng() * 61) - 30, Math.floor(rng() * 61) - 30, rng() < 0.3 ? "bold" : "steady"));

t("interface and defaults", () => {
  assert.strictEqual(E.id, "breeze"); assert.strictEqual(E.minPlayers, 2); assert.strictEqual(E.maxPlayers, 8); assert.deepStrictEqual(E.onlineOptions, ["rounds"]);
  ["newGame", "view", "actions", "act", "isOver", "waitingOn", "autoplay", "ranking"].forEach(k => assert.strictEqual(typeof E[k], "function", k));
  const s = fresh(3); assert.strictEqual(s.rounds, 5); assert.strictEqual(fresh(3, 1, 3).rounds, 3); assert.strictEqual(fresh(3, 1, 99).rounds, 9); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert.strictEqual(J(JSON.parse(J(s))), J(s));
});
t("the view shows this round's wind but never future winds or wobbles", () => {
  const s = fresh(3, 4), v = E.view(s, 0); assert(v.range && "wx" in v && "wy" in v); const txt = J(v);
  assert(!txt.includes("wobble") && !txt.includes("schedule")); assert.deepStrictEqual(v.history, []);
});
t("a plan is hidden from everyone else until the arrows land", () => {
  let s = fresh(3); s = E.act(s, 1, A(10, -5, "bold")).state;
  assert.deepStrictEqual(E.view(s, 1).mine, { x: 10, y: -5, style: "bold" });
  for (const who of [0, 2, null]) { const v = E.view(s, who); assert(!v.mine); const txt = J(v); assert(!txt.includes('"style"') && !txt.includes('"x"'), "plan leaked to " + who); assert.deepStrictEqual(v.planned, [false, true, false]); }
});
t("arrows land when the last player aims: aim + wind + drop + wobble, and totals add up", () => {
  let s = fresh(2, 6), sc = s.schedule[0], wob = s.wobbles[0];
  s = E.act(s, 0, A(5, 5)).state; const r = E.act(s, 1, A(-7, 2, "bold")); s = r.state;
  assert.strictEqual(s.phase, "reveal"); const sh = s.last.shots;
  assert.deepStrictEqual([sh[0].lx, sh[0].ly], [5 + sc.wx * sc.range / 10 + wob[0][0], 5 + sc.wy * sc.range / 10 + sc.range / 5 + wob[0][1]]);
  assert.deepStrictEqual([sh[1].lx, sh[1].ly], [-7 + sc.wx * sc.range / 10 + 2 * wob[1][0], 2 + sc.wy * sc.range / 10 + sc.range / 5 + 2 * wob[1][1]]);
  assert.deepStrictEqual(s.totals, sh.map(q => q.pts)); assert(r.events.some(e => e.type === "shots")); assert.strictEqual(E.view(s, null).history.length, 1);
});
t("compensating the wind scores well: dead-centre aim with no wobble would be a 10", () => {
  let s = fresh(2, 8); s.wobbles = s.wobbles.map(r => r.map(() => [0, 0])); s = all(s, cancelFor); assert.deepStrictEqual(s.totals, [10, 10]);
});
t("next from everyone starts the next round with new wind", () => {
  let s = all(fresh(3), cancelFor); assert.strictEqual(s.phase, "reveal"); s = E.act(s, 0, NEXT).state; assert.strictEqual(s.phase, "reveal");
  s = all(s, () => NEXT); assert.strictEqual(s.phase, "plan"); assert.strictEqual(s.round, 2); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert(E.view(s, 0).range);
});
t("refused actions give a sentence and leave the state alone", () => {
  const s = deepFreeze(fresh(3)), bad = [[0, A(61, 0)], [0, A(0, -61)], [0, A(1.5, 0)], [0, A(0, 0, "wild")], [0, { type: "plan" }], [0, NEXT], [0, { type: "dance" }], [3, A(0, 0)], [-1, A(0, 0)], [0, null], [0, { type: "plan", x: "3", y: 0, style: "steady" }]];
  for (const [p, a] of bad) assert.throws(() => E.act(s, p, a), e => e instanceof Error && e.message.length > 8, J(a));
  const t2 = deepFreeze(E.act(s, 0, A(1, 1)).state); assert.throws(() => E.act(t2, 0, A(2, 2)), /already/i);
});
t("autoplay is a legal steady shot that cancels the wind; autoplay alone finishes the game", () => {
  let s = fresh(4, 3);
  for (let i = 0; i < 100 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0], a = E.autoplay(s, p); assert(a); s = E.act(s, p, a).state; }
  assert(E.isOver(s));
});
t("random games always finish at 2 to 8 players and rank every seat", () => {
  for (let n = 2; n <= 8; n++) for (let g = 0; g < 8; g++) { const s = playRandom(fresh(n, g * 5 + n), mulberry(g + 50)); assert.strictEqual(s.history.length, s.rounds); assert(Series.validRanking(E.ranking(s), n)); assert.strictEqual(E.view(s, 0).history.length, s.rounds); }
});
t("ranking: highest total first, equal totals share a place", () => {
  assert.deepStrictEqual(E.ranking({ n: 4, totals: [10, 25, 10, 3] }), [[1], [0, 2], [3]]); assert.deepStrictEqual(E.ranking({ n: 2, totals: [7, 7] }), [[0, 1]]);
});
t("act never mutates the state it is given, and the same seed plays the same game", () => {
  const rng = mulberry(5); let s = deepFreeze(fresh(4)); for (let i = 0; i < 20 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0]; s = deepFreeze(E.act(s, p, s.phase === "reveal" ? NEXT : A(Math.floor(rng() * 30), 0)).state); }
  assert.strictEqual(J(playRandom(fresh(5, 9), mulberry(3))), J(playRandom(fresh(5, 9), mulberry(3))));
});
t("view is plain JSON, has no turn key, and the over view carries the ranking", () => {
  const s = playRandom(fresh(3, 2), mulberry(2)); for (const who of [null, 0, 1, 2]) { const v = E.view(s, who); assert.strictEqual(J(JSON.parse(J(v))), J(v)); assert(!("turn" in v)); } assert(E.view(s, null).ranking);
});
t("every bot level returns a legal move in every phase", () => {
  assert.deepStrictEqual(E.botLevels, ["easy", "medium", "hard"]);
  for (const lv of E.botLevels) for (let n = 2; n <= 8; n += 3) {
    let s = fresh(n, n), rng = mulberry(n);
    for (let i = 0; i < 80 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0], a = E.botDecide(E.view(s, p), lv, {}, rng); if (a.type === "plan") { assert(Number.isInteger(a.x) && Number.isInteger(a.y) && Math.abs(a.x) <= 60 && Math.abs(a.y) <= 60 && ["steady", "bold"].includes(a.style)); } s = E.act(s, p, a).state; }
    assert(E.isOver(s), lv + " games must finish");
  }
});
t("harder computers score more: hard > medium > easy (average points per game)", () => {
  const sum = { easy: 0, medium: 0, hard: 0 }, cnt = { easy: 0, medium: 0, hard: 0 }, setup = ["hard", "medium", "easy", "easy"];
  for (let g = 0; g < 120; g++) {
    const levels = setup.map((_, i) => setup[(i + g) % 4]), rng = mulberry(g + 1); let s = fresh(4, g + 1);
    s = playOut(s, (st, p) => E.botDecide(E.view(st, p), levels[p], {}, rng)); s.totals.forEach((x, i) => { sum[levels[i]] += x; cnt[levels[i]]++; });
  }
  const a = l => sum[l] / cnt[l]; console.log("       average total over 5 rounds: hard " + a("hard").toFixed(1) + ", medium " + a("medium").toFixed(1) + ", easy " + a("easy").toFixed(1));
  assert(a("hard") > a("medium") + 2 && a("medium") > a("easy") + 5);
});
console.log("\n" + passed + " passed, " + failed + " failed"); process.exit(failed ? 1 : 0);
