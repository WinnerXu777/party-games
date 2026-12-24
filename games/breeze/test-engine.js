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
const R = (kind, o) => Object.assign({ kind, range: 30, wx: 0, size: kind === "ring" ? 10 : 8, ph: 0, flip: false }, o);
const calm = (x, y, style, ph, at) => ({ x, y, style: style || "steady", held: Sim.calmTick(ph || 0, style || "steady"), at: at || 0 });
const fix = (shot, ph) => { const s = Sim.sway(shot.held, ph || 0, shot.style); return Object.assign({}, shot, { x: shot.x - s.x, y: shot.y - s.y }); };      // hold the bow so that the sight is exactly on the spot
t("the wind pushes an arrow sideways, more over a longer range, and cancel() undoes it", () => {
  assert.strictEqual(Sim.push(30, { wx: 3 }), 9); assert.strictEqual(Sim.push(40, { wx: -6 }), -24); assert.deepStrictEqual(Sim.cancel(30, { wx: 3 }), { x: -9, y: 0 });
  for (const range of Sim.RANGES) for (let wx = -6; wx <= 6; wx++) { const r = R("ring", { range, wx, size: 8 }), c = Sim.cancel(range, r), q = Sim.shoot(r, fix(calm(c.x, c.y)), [0, 0], 0); assert(Math.abs(q.lx) < 0.11 && Math.abs(q.ly) < 0.11); assert.strictEqual(q.pts, 10); }
});
t("the breath lifts the sight, then leaves it still for a moment", () => {
  for (const style of ["steady", "bold"]) for (let ph = 0; ph < 96; ph += 7) {
    let hi = 0, still = 0, seen = {}; const P = style === "bold" ? 48 : 96;
    for (let h = 0; h < P; h++) { const b = Sim.breath(h, ph, style), s = Sim.sway(h, ph, style); seen[b.part] = 1; hi = Math.min(hi, s.y); if (b.part === "still") { still++; assert(Math.abs(s.x) <= 1 && Math.abs(s.y) <= 1, "still means still"); } }
    assert(hi < -11, "the breath lifts the sight by more than 11 units"); assert(seen.in && seen.out && seen.still); assert(Math.abs(still - P * 0.3) <= 1.5, style + " still for " + still);
    const c = Sim.calmTick(ph, style); assert.strictEqual(Sim.breath(c, ph, style).part, "still");
  }
});
t("bold moves the sight exactly twice as fast, and tired arms double the sway", () => {
  for (let h = 0; h < 70; h++) assert.deepStrictEqual(Sim.breath(h, 10, "bold"), Sim.breath(2 * h, 10, "steady")); for (let h = 0; h < 75; h++) assert.deepStrictEqual(Sim.sway(h, 10, "bold"), Sim.sway(2 * h, 10, "steady"));
  assert.strictEqual(Sim.tired(150), 1); assert.strictEqual(Sim.tired(300), 2); assert.strictEqual(Sim.tired(900), 2);
});
t("the moment of the release decides: the best and the worst moment of one breath are far apart", () => {
  const r = R("ring"), pts = []; for (let h = 0; h < 96; h++) pts.push(Sim.shoot(r, { x: 0, y: 0, style: "steady", held: h, at: 0 }, [0, 0], 0).pts); assert.strictEqual(Math.max(...pts), 10); assert(Math.min(...pts) <= 6);
});
t("the sight is smooth: it never jumps from one tick to the next", () => {
  for (const style of ["steady", "bold"]) for (let ph = 0; ph < 96; ph += 5) for (let h = 1; h <= 300; h++) { const a = Sim.sway(h - 1, ph, style), b = Sim.sway(h, ph, style); assert(Math.abs(a.x - b.x) < 3.4 && Math.abs(a.y - b.y) < 4.2, style + " " + h + " " + J([a, b])); }
});
t("moving targets repeat after CLOCK ticks, stay in view, and must be led", () => {
  for (const kind of Sim.KINDS) { const r = R(kind, { ph: 17 }); let lo = 0, hi = 0; for (let k = 0; k < 400; k++) { const a = Sim.targetAt(r, k), b = Sim.targetAt(r, k + Sim.CLOCK); assert(Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.y - b.y) < 1e-6); lo = Math.min(lo, a.x); hi = Math.max(hi, a.x); } assert(lo >= -35 && hi <= 35); assert.strictEqual(kind === "swing" || kind === "cart", hi - lo > 40, kind); }
  const r = R("cart"), at = 40, now = Sim.targetAt(r, at), then = Sim.targetAt(r, at + Sim.flight(30));
  const late = Sim.shoot(r, fix(calm(now.x, 0, "steady", 0, at)), [0, 0], 0), led = Sim.shoot(r, fix(calm(then.x, 0, "steady", 0, at)), [0, 0], 0); assert.strictEqual(led.pts, 10); assert(late.pts < 10, "aiming where the cart is now lands behind it");
});
t("three balloons at three depths: the further, the smaller, the more points and the more wind", () => {
  for (const flip of [false, true]) for (const wx of [-5, 0, 4]) { const r = R("balloons", { wx, flip }), b = Sim.balloons(r); assert.deepStrictEqual(b.map(q => q.pts), [4, 7, 10]); assert(b[0].r > b[1].r && b[1].r > b[2].r);
    b.forEach(q => { const T = Sim.targetAt(r, 50 + Sim.flight(q.range)), z = Sim.shoot(r, fix(calm(T.x + q.x - Sim.push(q.range, r), T.y + q.y, "steady", 0, 50)), [0, 0], 0); assert(z.hit === "balloon", J([wx, q, z])); if (!wx) assert.strictEqual(z.pts, q.pts); }); }
  assert.strictEqual(Sim.shoot(R("balloons"), calm(0, 55), [0, 0], 0).pts, 0);
});
t("the apple: 10 in the middle, 7 at the edge, 3 for the barrel, nothing beside it", () => {
  const r = R("apple"), P = (x, y) => { const q = Sim.shoot(r, fix(calm(x, y)), [0, 0], 0); return [q.pts, q.hit]; };
  assert.deepStrictEqual(P(0, 0), [10, "apple"]); assert.deepStrictEqual(P(6.5, 0), [7, "apple"]); assert.deepStrictEqual(P(0, 25), [3, "barrel"]); assert.deepStrictEqual(P(30, 0), [0, null]);
});
t("ring boundaries, and a smaller target has smaller rings", () => {
  const P = (x, y, s) => Sim.ringPoints(x, y, s || 10); assert.deepStrictEqual([4, 5, 8, 9, 14, 15, 22, 23, 32, 33, 44, 45].map(x => P(x, 0)), [10, 8, 8, 6, 6, 4, 4, 2, 2, 1, 1, 0]); assert.strictEqual(P(4, 0, 8), 8); assert.strictEqual(P(4, 0, 12), 10);
});
t("a bold shot scores one and a half times, rounded down", () => { assert.deepStrictEqual([10, 8, 7, 6, 4, 3, 2, 1, 0].map(p => Sim.styled(p, "bold")), [15, 12, 10, 9, 6, 4, 3, 1, 0]); });
t("the hidden shake is small: a perfect shot is always a 10 on a full-size target", () => { for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) assert.strictEqual(Sim.shoot(R("ring"), fix(calm(0, 0)), [a, b], 0).pts, 10); });
t("five rounds bring five different targets, the plain one first, and never the same one twice in a row", () => {
  for (let g = 0; g < 200; g++) { const a = Sim.makeRounds(9, mulberry(g)); assert.strictEqual(J(a), J(Sim.makeRounds(9, mulberry(g)))); assert.strictEqual(a[0].kind, "ring"); assert.strictEqual(new Set(a.slice(0, 5).map(r => r.kind)).size, 5);
    a.forEach((r, i) => { assert(i === 0 || r.kind !== a[i - 1].kind, "two " + r.kind + " in a row"); assert(Sim.RANGES.includes(r.range) && Number.isInteger(r.wx) && Math.abs(r.wx) <= 6); }); }
  const w = Sim.makeWobbles(7, 4, mulberry(5)); assert.strictEqual(w.length, 7); for (const row of w) for (const q of row) assert(Math.abs(q[0]) <= 2 && Math.abs(q[1]) <= 2 && Number.isInteger(q[0]));
});

console.log("engine");
const E = require("./engine.js"), Series = require("../../server/series.js");
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const A = (x, y, style, held) => Object.assign({ type: "plan", x, y, style: style || "steady" }, held === undefined ? {} : { held, at: held }), NEXT = { type: "next" };
const fresh = (n, seed, rounds) => E.newGame({ players: n, names: [], options: rounds ? { rounds } : {} }, mulberry(seed || 1));
const all = (s, fn) => { for (const p of E.waitingOn(s)) s = E.act(s, p, fn(s, p)).state; return s; };
const cancelFor = (s, p) => E.autoplay(s, p);
function playOut(s, choose) { for (let i = 0; i < 400 && !E.isOver(s); i++) { const w = E.waitingOn(s); assert(w.length, "stuck"); s = E.act(s, w[0], choose(s, w[0])).state; } assert(E.isOver(s), "did not finish"); return s; }
const playRandom = (s, rng) => playOut(s, st => st.phase === "reveal" ? NEXT : A(Math.floor(rng() * 61) - 30, Math.floor(rng() * 61) - 30, rng() < 0.3 ? "bold" : "steady", Math.floor(rng() * 300)));

t("interface and defaults", () => {
  assert.strictEqual(E.id, "breeze"); assert.strictEqual(E.minPlayers, 2); assert.strictEqual(E.maxPlayers, 8); assert.deepStrictEqual(E.onlineOptions, ["rounds"]);
  ["newGame", "view", "actions", "act", "isOver", "waitingOn", "autoplay", "ranking"].forEach(k => assert.strictEqual(typeof E[k], "function", k));
  const s = fresh(3); assert.strictEqual(s.rounds, 5); assert.strictEqual(fresh(3, 1, 3).rounds, 3); assert.strictEqual(fresh(3, 1, 99).rounds, 9); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert.strictEqual(J(JSON.parse(J(s))), J(s));
});
t("the view shows this round's wind but never future winds or wobbles", () => {
  const s = fresh(3, 4), v = E.view(s, 0); assert(v.range && "wx" in v && v.target.kind === "ring" && Number.isInteger(v.breath)); const txt = J(v); assert(!("breath" in E.view(s, null)));
  assert(!txt.includes("wobble") && !txt.includes("schedule") && !txt.includes("breaths")); assert.deepStrictEqual(v.history, []);
});
t("a plan is hidden from everyone else until the arrows land", () => {
  let s = fresh(3); s = E.act(s, 1, A(10, -5, "bold")).state;
  const c = Sim.calmTick(s.breaths[0][1], "bold"); assert.deepStrictEqual(E.view(s, 1).mine, { x: 10, y: -5, style: "bold", at: c, held: c });
  for (const who of [0, 2, null]) { const v = E.view(s, who); assert(!v.mine); const txt = J(v); assert(!txt.includes('"style"') && !txt.includes('"x"'), "plan leaked to " + who); assert.deepStrictEqual(v.planned, [false, true, false]); }
});
t("arrows land when the last player lets go, exactly as sim.shoot says, and totals add up", () => {
  let s = fresh(2, 6); const sc = s.schedule[0], wob = s.wobbles[0], br = s.breaths[0], a = { x: 5, y: 5.5, style: "steady", at: 130, held: 77 }, b = { x: -7, y: 2, style: "bold", at: 9, held: 9 };
  s = E.act(s, 0, Object.assign({ type: "plan" }, a)).state; const r = E.act(s, 1, Object.assign({ type: "plan" }, b)); s = r.state;
  assert.strictEqual(s.phase, "reveal"); const sh = s.last.shots, want = [Sim.shoot(sc, a, wob[0], br[0]), Sim.shoot(sc, b, wob[1], br[1])];
  want.forEach((w, i) => ["ax", "ay", "lx", "ly", "pts", "hit", "still"].forEach(k => assert.strictEqual(sh[i][k], w[k], k)));
  assert.deepStrictEqual(s.totals, sh.map(q => q.pts)); assert(r.events.some(e => e.type === "shots")); assert.strictEqual(E.view(s, null).history.length, 1); assert.strictEqual(s.last.kind, "ring");
});
t("reading the wind and waiting for the still moment scores 10 on the straw target", () => {
  let s = fresh(2, 8); s.wobbles = s.wobbles.map(r => r.map(() => [0, 0])); s = all(s, cancelFor); assert.deepStrictEqual(s.totals, [10, 10]);
});
t("next from everyone starts the next round with new wind", () => {
  let s = all(fresh(3), cancelFor); assert.strictEqual(s.phase, "reveal"); s = E.act(s, 0, NEXT).state; assert.strictEqual(s.phase, "reveal");
  s = all(s, () => NEXT); assert.strictEqual(s.phase, "plan"); assert.strictEqual(s.round, 2); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert(E.view(s, 0).range);
});
t("refused actions give a sentence and leave the state alone", () => {
  const s = deepFreeze(fresh(3)), bad = [[0, A(61, 0)], [0, A(0, -61)], [0, A(NaN, 0)], [0, A(0, 0, "steady", 301)], [0, A(0, 0, "steady", -1)], [0, A(0, 0, "steady", 1.5)], [0, Object.assign(A(0, 0, "steady", 5), { at: Sim.CLOCK })], [0, A(0, 0, "wild")], [0, { type: "plan" }], [0, NEXT], [0, { type: "dance" }], [3, A(0, 0)], [-1, A(0, 0)], [0, null], [0, { type: "plan", x: "3", y: 0, style: "steady" }]];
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
    for (let i = 0; i < 80 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0], a = E.botDecide(E.view(s, p), lv, {}, rng); if (a.arrows) assert(a.arrows.length > 3 && a.arrows.length <= Sim.RUSH_MAX); else if (a.type === "plan") { assert(Number.isInteger(a.at) && Number.isInteger(a.held) && Math.abs(a.x) <= 60 && Math.abs(a.y) <= 60 && ["steady", "bold"].includes(a.style)); } s = E.act(s, p, a).state; }
    assert(E.isOver(s), lv + " games must finish");
  }
});
t("the rush is round four, or the last round of a three-round game, and there is only one", () => {
  for (const n of [3, 5, 7]) for (let g = 1; g < 20; g++) { const k = Sim.makeRounds(n, mulberry(g)).map(r => r.kind === "rush"); assert.strictEqual(k.indexOf(true), Math.min(4, n) - 1); assert.strictEqual(k.filter(Boolean).length, 1); }
  for (let g = 1; g < 200; g++) { const r = Sim.makeRush(mulberry(g)); assert.strictEqual(r.wx, 0); assert.strictEqual(r.things.filter(o => o.k === "gold").length, 1); assert(r.things.length >= 16 && r.things.length <= 26); r.things.forEach(o => { let seen = 0; for (let at = 0; at < Sim.RUSH; at++) { const p = Sim.thingAt(o, at); if (p && Math.abs(p.x) < 56 && p.y < 45 && p.y > -56) seen++; } assert(seen > 15, "everything can be hit: " + J(o)); }); }
});
t("the rush: an arrow gets there a moment later, takes one thing, and nothing can be hit twice", () => {
  const r = { kind: "rush", things: [{ k: "duck", a: 0, d: 1, v: 1 }, { k: "gold", a: 0, d: 1, v: 1 }] }, at = 60, p = Sim.thingAt(r.things[0], at + Sim.RUSH_FLIGHT);
  assert.deepStrictEqual(Sim.rush(r, [[at, p.x, p.y]]), { pts: 1, hits: [[0, 0, at + Sim.RUSH_FLIGHT, 1]] }); assert.strictEqual(Sim.rush(r, [[at, p.x, p.y], [at + 9, p.x + 9, p.y]]).pts, 1);
  assert.strictEqual(Sim.rush(r, [[at, p.x + 12, p.y]]).pts, 0); assert.strictEqual(Sim.rush(r, [[at, p.x, Sim.THINGS.gold.y]]).pts, 3);
});
t("the rush in the engine: arrows are checked, scored like the phone did, hidden until all are in, and the clock can move on", () => {
  let s = fresh(2, 7); while (s.round < 4) s = E.act(s, E.waitingOn(s)[0], E.autoplay(s, E.waitingOn(s)[0])).state;
  const plan = arrows => ({ type: "plan", arrows }); assert.strictEqual(E.view(s, 0).target.kind, "rush"); assert(E.view(s, 0).target.things.length > 10);
  for (const bad of ["x", [[0, 0, 0], [5, 0, 0]], [[-1, 0, 0]], [[450, 0, 0]], [[10, 70, 0]], [[1.5, 0, 0]], [[3, 0]], Array.from({ length: 51 }, (_, i) => [i * 9, 0, 0])]) assert.throws(() => E.act(s, 0, plan(bad)), /arrows|range/);
  const mine = Sim.rushPlan(s.schedule[3], 20, 3, mulberry(3)), was = s.totals.slice(); s = E.act(s, 0, plan(mine)).state; assert(!J(E.view(s, 1)).includes("arrows")); s = E.act(s, 1, plan([])).state;
  assert.strictEqual(s.phase, "reveal"); assert.strictEqual(s.totals[0] - was[0], Sim.rush(s.schedule[3], mine).pts); assert.strictEqual(s.totals[1], was[1]); assert(s.last.shots[0].pts > 8);
  assert.throws(() => E.act(s, null, plan([]))); const n = E.autoNext(s); assert.strictEqual(E.act(s, n.seat, n.action).state.round, 5); assert.strictEqual(E.autoNext(E.act(s, n.seat, n.action).state), null);
});
t("awards: real, for legal seats, short titles", () => {
  for (let g = 0; g < 30; g++) { const s = playRandom(fresh(4, g + 1), mulberry(g)); E.awards(s).forEach(a => { assert(a.seat >= 0 && a.seat < 4 && a.title.length <= 28); (a.detail.match(/\{(\w+)\}/g) || []).forEach(k => assert(k.slice(1, -1) in a.vars)); }); }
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
