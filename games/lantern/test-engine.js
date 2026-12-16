/* Unit, view-leak, balance (500 seeded games) and bot tests for Lantern Hunt */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const { mulberry } = require("../../tools/lib/strength.js");

// 1b. The room bar reads view.turn as "the seat to move" (docs/game-contract.md): it must be that seat, not the turn counter
{
  const rng = mulberry(5);
  let s = E.newGame({ players: 4 }, rng);
  for (let step = 0; step < 40 && !E.isOver(s); step++) {
    const w = E.waitingOn(s)[0];
    for (let p = 0; p < s.n; p++) assert.strictEqual(E.view(s, p).turn, w, "view.turn is the seat that has to move (step " + step + ")");
    assert.strictEqual(typeof E.view(s, 0).turnNo, "number", "the turn counter is view.turnNo");
    const a = E.botDecide(E.view(s, w), "easy", {}, rng);
    E.act(s, w, a, rng);
  }
}

// 1. View leak test: Hunter view NEVER contains Thief's node id during play
{
  const rng = mulberry(11);
  let s = E.newGame({ players: 4 }, rng);
  for (let step = 0; step < 30 && !E.isOver(s); step++) {
    if (s.phase === "play") {
      for (let p = 0; p < s.n; p++) {
        if (p === s.thief) {
          assert.strictEqual(E.view(s, p).thiefPos, s.thiefPos);
        } else {
          const hv = E.view(s, p);
          assert.strictEqual(hv.thiefPos, null);
          const serial = JSON.stringify(hv);
          assert.strictEqual(
            serial.includes(s.thiefPos),
            false,
            `Hunter ${p} view leaked thiefPos ${s.thiefPos}: ${serial}`
          );
        }
      }
    }
    const p = E.waitingOn(s)[0];
    const a = E.botDecide(E.view(s, p), "hard", {}, rng);
    s = E.act(s, p, a, rng).state;
  }
}

// 2. Full game rotates Thief through every seat & ranking is valid/immutable
{
  const rng = mulberry(77);
  let s = E.newGame({ players: 4 }, rng);
  const seenThieves = new Set();
  while (!E.isOver(s)) {
    seenThieves.add(s.thief);
    const p = E.waitingOn(s)[0];
    const a = E.botDecide(E.view(s, p), "medium", {}, rng);
    s = E.act(s, p, a, rng).state;
  }
  assert.strictEqual(seenThieves.size, 4, "Every seat must be Thief once");
  assert.strictEqual(s.history.length, 4);
  const snap = JSON.stringify(s);
  const rk = E.ranking(s);
  assert.strictEqual(JSON.stringify(s), snap);
  assert.strictEqual(rk.flat().length, 4);
}

// 3. 500 seeded games with hard bots: Thief and Hunter average round scores within 25%
{
  const GAMES = 500;
  let thiefTotal = 0;
  let thiefRounds = 0;
  let hunterTotal = 0;
  let hunterRounds = 0;
  let catches = 0;

  for (let g = 0; g < GAMES; g++) {
    const rng = mulberry(5000 + g);
    const n = 3 + (g % 4); // test across 3, 4, 5, 6 players
    let s = E.newGame({ players: n }, rng);
    while (!E.isOver(s)) {
      const p = E.waitingOn(s)[0];
      const a = E.botDecide(E.view(s, p), "hard", {}, rng);
      s = E.act(s, p, a, rng).state;
    }
    for (const h of s.history) {
      thiefTotal += h.gained[h.thief];
      thiefRounds += 1;
      if (h.caught) catches += 1;
      for (let i = 0; i < n; i++) {
        if (i !== h.thief) {
          hunterTotal += h.gained[i];
          hunterRounds += 1;
        }
      }
    }
  }
  const avgThief = thiefTotal / thiefRounds;
  const avgHunter = hunterTotal / hunterRounds;
  const diffRatio = Math.abs(avgThief - avgHunter) / Math.max(avgThief, avgHunter);
  console.log(
    `lantern balance (500 games, 3-6p hard bots): avgThief=${avgThief.toFixed(2)}, avgHunter=${avgHunter.toFixed(2)}, diff=${(diffRatio * 100).toFixed(1)}%, catchRate=${((catches / thiefRounds) * 100).toFixed(1)}%`
  );
  assert(diffRatio <= 0.25, `Thief (${avgThief.toFixed(2)}) and Hunter (${avgHunter.toFixed(2)}) scores differ by ${(diffRatio * 100).toFixed(1)}% (> 25%)`);
}

console.log("lantern tests ok");
