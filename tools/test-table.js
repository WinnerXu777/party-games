#!/usr/bin/env node
/* The room extras of every engine (docs/game-contract.md, "Room extras"): node tools/test-table.js [dir ...]
   1. Watching: view(state, null) is what a late guest sees, so at every step of a game it must not hold anything that some player is not allowed to see.
   2. autoNext(state): its action is a legal one for the seat it names. awards(state): one line of text per award, for real seats. used(state): whole numbers. */
"use strict";
const fs = require("fs"), path = require("path"), assert = require("assert"), Finish = require("../platform/finish.js");
const ROOT = path.join(__dirname, "..", "games"), only = process.argv.slice(2), J = x => JSON.stringify(x);
const rngOf = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* Values that say who is looking and nothing else: a watcher may well have the same one as somebody at the table. */
const WHO = /^(me|you|seat|my[A-Z]\w*|is[A-Z]\w*|can[A-Z]\w*)$/, empty = v => v == null || v === false || v === "" || (typeof v === "object" && !Object.keys(v).length);

/* Looked at by hand and fine: the path starts with one of these. */
const FINE = {
  blind: ["log"],                      // the same lines for everyone; a player's own say "You"
  claim: ["legal"],                    // follows from the board, which everybody sees
  lantern: ["footprints"],             // what the hunters see; only the thief's list is longer
  spies: ["team", "role"]              // the team to move, and always "operative"
};
/* Two ways to leak: (a) the watcher sees a value where a player sees a gap; (b) a part of the watcher's view is word for word one player's own, and differs between players. */
function leaks(pub, seats, at, out) {
  if (empty(pub)) return;
  if (typeof pub === "object") {
    if (seats.every(v => v && typeof v === "object")) { for (const k of Object.keys(pub)) leaks(pub[k], seats.map(v => v[k]), at ? at + "." + (Array.isArray(pub) ? "#" : k) : k, out); return; }
  }
  const key = at.split(".").filter(k => k !== "#").pop(), same = seats.filter(v => J(v) === J(pub)).length;
  if (seats.some(v => v == null)) out.add(at + " is hidden from a player but not from a watcher");
  else if (same && same < seats.length && !WHO.test(key) && typeof pub !== "boolean") out.add(at + " is one player's own");
}
let failed = 0, passed = 0;
for (const dir of fs.readdirSync(ROOT)) {
  const f = path.join(ROOT, dir, "engine.js"); if (!fs.existsSync(f) || (only.length && !only.includes(dir))) continue;
  const E = require(f); if (E.maxPlayers < 2) continue;
  const bad = new Set(), n = Math.min(E.maxPlayers, Math.max(3, E.minPlayers)), rng = rngOf(77), pick = a => a[Math.floor(rng() * a.length)]; let autos = 0, aw = 0;
  try {
    for (let g = 0; g < 4; g++) {
      let st = E.newGame({ players: n, names: Array.from({ length: n }, (_, i) => "P" + (i + 1)), options: {} }, rng); const mem = Array.from({ length: n }, () => ({}));
      for (let step = 0; step < 1500; step++) {
        const over = E.isOver(st); if (!over) leaks(E.view(st, null), Array.from({ length: n }, (_, p) => E.view(st, p)), "", bad); (FINE[dir] || []).forEach(k => bad.forEach(b => { if (b.startsWith(k + ".") || b.startsWith(k + " ")) bad.delete(b); }));
        const x = E.autoNext && E.autoNext(st); if (x) { autos++; assert(!over, "autoNext after the end"); assert(x.key != null && x.action && x.action.type, "autoNext needs key and action"); E.act(st, x.seat == null ? null : x.seat, x.action, rngOf(1)); }
        if (E.used) assert(E.used(st).every(Number.isInteger), "used() gives whole numbers");
        if (over) { if (E.awards) { const before = J(st), list = E.awards(st); assert.strictEqual(J(st), before, "awards() changed the state"); list.forEach(a => assert(a.seat >= 0 && a.seat < n && typeof a.title === "string" && a.title && a.title.length <= 28 && typeof a.detail === "string" && a.detail, "award: " + J(a))); const got = Finish.pickAwards(list, n); assert.strictEqual(new Set(got.map(a => a.seat)).size, got.length); aw += got.length; } break; }
        const next = E.rehearse && E.rehearse(st, rng), p = next ? next.seat : pick(E.waitingOn(st)); let a = next ? next.action : null;
        if (!a && E.botDecide && E.botLevels) a = E.botDecide(E.view(st, p), pick(E.botLevels), mem[p], rng); if (!a) a = E.autoplay(st, p, rng); if (!a) a = pick(E.actions(st, p));
        const r = E.act(st, p, a, rng); if (E.botObserve) for (let q = 0; q < n; q++) E.botObserve(E.view(r.state, q), r.events, "medium", mem[q]); st = r.state;
      }
    }
    assert(!bad.size, "a watcher sees too much:\n       " + [...bad].join("\n       "));
    passed++; console.log(`ok   ${dir.padEnd(14)}${E.autoNext ? " moves on by itself (" + autos + ")" : ""}${E.awards ? " awards (" + aw + ")" : ""}`);
  } catch (e) { failed++; console.log(`FAIL ${dir.padEnd(14)} ${e.message}`); if (process.env.TRACE) console.log(e.stack); }
}
console.log(`\n${passed} engines passed, ${failed} failed`); process.exit(failed ? 1 : 0);
