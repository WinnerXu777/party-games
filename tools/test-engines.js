#!/usr/bin/env node
/* Conformance test for every games/<dir>/engine.js (the platform contract in docs/game-contract.md).
   Usage: node tools/test-engines.js [dir ...] [--games=N]
   For each engine: interface, random full games at several table sizes (computers play when the engine has bots), views are plain JSON,
   act() never mutates the state it is given, same seed => same game, and every fixture's top-level keys appear in real views. */
"use strict";
const fs = require("fs"), path = require("path"), assert = require("assert");
const Series = require("../server/series.js");
const ROOT = path.join(__dirname, "..", "games");
const args = process.argv.slice(2), N = +(args.find(a => a.startsWith("--games=")) || "--games=6").split("=")[1];
const only = args.filter(a => !a.startsWith("--"));
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const J = x => JSON.stringify(x);
let failed = 0, passed = 0;

function play(E, n, seed, options, useBots) {
  const rng = mulberry(seed), pick = a => a[Math.floor(rng() * a.length)];
  const names = Array.from({ length: n }, (_, i) => "P" + (i + 1));
  let st = E.newGame({ players: n, names, options: options || {} }, rng);
  JSON.parse(J(st));                                               // state must survive JSON (saves, structuredClone)
  const keys = new Set(), mem = Array.from({ length: n }, () => ({})), lv = Array.from({ length: n }, () => pick(["easy", "medium", "hard"]));
  const log = [];
  for (let step = 0; step < 20000; step++) {
    for (let p = -1; p < n; p++) { const v = E.view(st, p < 0 ? null : p); const s = J(v); assert(s !== undefined, "view must be JSON"); Object.keys(v || {}).forEach(k => keys.add(k)); }
    if (E.isOver(st)) {
      if (typeof E.ranking === "function") {                       // series mode: a finished game must rank every seat exactly once, without touching the state
        const before = J(st), groups = E.ranking(st);
        assert(Series.validRanking(groups, n), "ranking() must return seats best-first as number[][] covering every seat once, got " + J(groups));
        assert.strictEqual(J(st), before, "ranking() mutated the state");
        if (Number.isInteger(st.winner)) assert(groups[0].includes(st.winner), "the declared winner (seat " + st.winner + ") must be in first place, got " + J(groups));
      }
      return { st, keys, steps: step, log };
    }
    const waiting = E.waitingOn ? E.waitingOn(st) : [];
    assert(waiting.length, "waitingOn is empty while the game is not over (step " + step + ")");
    const next = E.rehearse && E.rehearse(st, rng);                // a game where things happen because people stand somewhere, or because time passes, names the next step itself
    const p = next ? next.seat : pick(waiting);
    const legal = next ? [next.action] : E.actions(st, p);
    assert(legal.length, "seat " + p + " is waited on but has no legal action (step " + step + ")");
    let a;
    if (useBots && E.botDecide && rng() < 0.7) { a = E.botDecide(E.view(st, p), lv[p], mem[p], rng); assert(a, "bot returned nothing"); }
    else a = pick(legal);
    const before = J(st);
    let r; try { r = E.act(st, p, a, rng); } catch (e) { throw new Error("legal/bot action rejected: " + J(a) + " -> " + e.message + (useBots ? "" : " (from actions())")); }
    assert.strictEqual(J(st), before, "act() mutated the state it was given");
    assert(r && r.state && Array.isArray(r.events), "act must return {state, events}");
    if (E.botObserve) for (let q = 0; q < n; q++) if (q !== p || true) E.botObserve(E.view(r.state, q), r.events, lv[q], mem[q]);
    if (E.autoplay) { const w = E.waitingOn(r.state); if (w.length && !E.isOver(r.state)) { const ap = E.autoplay(r.state, w[0]); assert(ap, "autoplay gave nothing for a waited seat"); E.act(r.state, w[0], ap, rng); } }
    st = r.state; log.push(J(a));
  }
  throw new Error("game did not finish in 20000 steps");
}

function check(dir) {
  const f = path.join(ROOT, dir, "engine.js"); if (!fs.existsSync(f)) return;
  const E = require(f), name = dir.padEnd(14);
  try {
    ["newGame", "view", "actions", "act", "isOver", "waitingOn", "autoplay"].forEach(k => assert.strictEqual(typeof E[k], "function", "missing " + k));
    assert(E.id && E.minPlayers >= 1 && E.maxPlayers >= E.minPlayers, "id / minPlayers / maxPlayers");
    assert(E.maxPlayers < 2 || E.series === false || typeof E.ranking === "function", "a game that takes 2+ players needs ranking(state) for series mode, or series:false for co-op/solo games (docs/game-contract.md)");
    if (E.botDecide) assert(Array.isArray(E.botLevels) && E.botLevels.length === 3, "botLevels must be easy/medium/hard");
    const sizes = [...new Set([E.minPlayers, Math.ceil((E.minPlayers + E.maxPlayers) / 2), E.maxPlayers])];
    const allKeys = new Set(); let steps = 0, games = 0;
    for (const n of sizes) for (let s = 1; s <= N; s++) {
      const bots = !!E.botDecide && s % 2 === 0;
      const r = play(E, n, 1000 * n + s, {}, bots); steps += r.steps; games++; r.keys.forEach(k => allKeys.add(k));
      if (s === 1) { const r2 = play(E, n, 1000 * n + s, {}, bots); assert.strictEqual(J(r.st), J(r2.st), "same seed must give the same game"); }
    }
    const fx = path.join(ROOT, dir, "fixtures"); let fxNote = "";
    if (fs.existsSync(fx)) for (const file of fs.readdirSync(fx).filter(x => x.endsWith(".json"))) {
      const v = JSON.parse(fs.readFileSync(path.join(fx, file), "utf8"));
      const missing = Object.keys(v).filter(k => !allKeys.has(k));
      if (missing.length) fxNote += `\n      fixture ${file}: keys the engine never produced: ${missing.join(", ")}`;
    }
    if (fxNote) throw new Error("fixture mismatch:" + fxNote);
    passed++; console.log(`ok   ${name} ${games} games, ${Math.round(steps / games)} steps each${E.botDecide ? ", bots" : ""}`);
  } catch (e) { failed++; console.log(`FAIL ${name} ${e.message}`); if (process.env.TRACE) console.log(e.stack); }
}

const SKIP = new Set(["manor"]);                     // its actions() lists move templates (suggest/accuse need choices); it has its own test files
const dirs = fs.readdirSync(ROOT).filter(d => !SKIP.has(d) && fs.existsSync(path.join(ROOT, d, "engine.js")) && (!only.length || only.includes(d)));
dirs.forEach(check);
console.log(`\n${passed} engines passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
