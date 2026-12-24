/* Unit, map, view-leak, balance (500 seeded games on each map) and bot tests for Lantern Hunt */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const { mulberry } = require("../../tools/lib/strength.js");
const KEYS = Object.keys(E.MAPS);

// 0. Every map: 16 posts on the board, no dead ends, and every post can be reached from every other (stairs only go down)
{
  assert.deepStrictEqual(KEYS, ["village", "harbour", "hill", "market"]);
  for (const key of KEYS) {
    const m = E.MAPS[key], ids = m.nodes.map(n => n.id);
    assert.strictEqual(new Set(ids).size, 16, key + " has 16 posts");
    assert.strictEqual(new Set(m.nodes.map(n => n.name)).size, 16, key + " post names are unique");
    for (const n of m.nodes) assert(n.x >= 8 && n.x <= 92 && n.y >= 8 && n.y <= 93, key + " " + n.name + " is on the board");
    for (const a of m.nodes) for (const b of m.nodes) if (a.id < b.id) assert(Math.hypot(a.x - b.x, a.y - b.y) >= 17, `${key}: ${a.name} and ${b.name} are too close to tap`);
    for (const a of ids) {
      for (const turn of [1, 2]) assert(E.movesFrom(key, a, turn).length >= 2, `${key} ${a} is a dead end on turn ${turn}`);
      for (const b of ids) assert(m.step[a][b] !== undefined, `${key}: no way from ${a} to ${b}`);
    }
  }
}

// 0b. Map option: a named map is used, "surprise" and unknown values pick one, all four turn up, and the map lasts the whole game
{
  for (const key of KEYS) assert.strictEqual(E.newGame({ players: 4, options: { map: key } }, mulberry(1)).map, key);
  const seen = new Set();
  for (let i = 0; i < 60; i++) seen.add(E.newGame({ players: 4, options: { map: i % 2 ? "surprise" : "nowhere" } }, mulberry(i)).map);
  assert.strictEqual(seen.size, 4, "surprise reaches every map");
  const rng = mulberry(8);
  let s = E.newGame({ players: 4 }, rng);
  const first = s.map;
  while (!E.isOver(s)) { assert.strictEqual(s.map, first); const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), "easy", {}, rng), rng).state; }
}

// 0c. Harbour: the ferry crosses on even turns only, and sound does not carry over the water
{
  const [west, east] = E.MAPS.harbour.ferry;
  const base = E.newGame({ players: 3, options: { map: "harbour" } }, mulberry(3));
  const s = { ...base, thiefPos: west, hunterPos: { 1: "n00", 2: "n03" }, turn: 1 };
  assert.throws(() => E.act(s, 0, { type: "move", to: east }), /even turns/);
  assert.strictEqual(E.view(s, 0).ferrySails, false);
  assert.strictEqual(E.act({ ...s, turn: 2 }, 0, { type: "move", to: east }).state.thiefPos, east);
  assert.strictEqual(E.view({ ...s, turn: 2 }, 0).ferrySails, true);
  assert.strictEqual(E.view({ ...s, hunterPos: { 1: east, 2: "n03" } }, 1).noise[1], false, "no noise across the water");
}

// 0d. Hill Town: stairs go down, never up, but sound travels both ways
{
  for (const [top, foot] of E.MAPS.hill.stairs) {
    const base = E.newGame({ players: 3, options: { map: "hill" } }, mulberry(3));
    const far = E.MAPS.hill.nodes.map(n => n.id).filter(id => id !== top && id !== foot);
    const s = { ...base, thiefPos: foot, hunterPos: { 1: top, 2: far[0] } };
    assert.throws(() => E.act(s, 0, { type: "move", to: top }), /only go down/);
    assert.strictEqual(E.view(s, 1).noise[1], true);
    const down = { ...s, thiefPos: top, hunterPos: { 1: far[1], 2: far[0] } };
    assert.strictEqual(E.act(down, 0, { type: "move", to: foot }).state.thiefPos, foot);
  }
}

// 0e. Night Market: leaving a crowd leaves no footprints; the crowds are public and change between rounds
{
  const base = E.newGame({ players: 3, options: { map: "market" } }, mulberry(4));
  assert.strictEqual(new Set(base.crowd).size, E.MAPS.market.crowds);
  const s = { ...base, crowd: ["n06"], thiefPos: "n06", hunterPos: { 1: "n10", 2: "n11" } };
  const to = E.movesFrom("market", "n06", 1)[0];
  assert.strictEqual(E.act(s, 0, { type: "move", to }).state.trail.length, 0, "a crowd hides the footprint");
  assert.strictEqual(E.act({ ...s, crowd: ["n12"] }, 0, { type: "move", to }).state.trail.length, 1, "an empty post does not");
  assert.deepStrictEqual(E.view(s, 1).crowd, ["n06"]);
  const rounds = new Set();
  for (let i = 0; i < 20; i++) rounds.add(E.newGame({ players: 3, options: { map: "market" } }, mulberry(i)).crowd.join());
  assert(rounds.size > 5, "crowds vary");
  assert.deepStrictEqual(E.newGame({ players: 3, options: { map: "village" } }, mulberry(4)).crowd, []);
}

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
for (const map of KEYS) {
  const rng = mulberry(11);
  let s = E.newGame({ players: 4, options: { map } }, rng);
  for (let step = 0; step < 30 && !E.isOver(s); step++) {
    if (s.phase === "play") {
      for (let p = 0; p < s.n; p++) {
        if (p === s.thief) {
          assert.strictEqual(E.view(s, p).thiefPos, s.thiefPos);
        } else {
          const hv = E.view(s, p);
          assert.strictEqual(hv.thiefPos, null);
          const { crowd, ...rest } = hv;   // where the crowds stand is public, whoever is in them
          const serial = JSON.stringify(rest);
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

// 3. 500 seeded games on each map with hard bots: Thief and Hunter average round scores within 25%
for (const map of KEYS) {
  const GAMES = 500;
  let thiefTotal = 0;
  let thiefRounds = 0;
  let hunterTotal = 0;
  let hunterRounds = 0;
  let catches = 0;

  for (let g = 0; g < GAMES; g++) {
    const rng = mulberry(5000 + g);
    const n = 3 + (g % 4); // test across 3, 4, 5, 6 players
    let s = E.newGame({ players: n, options: { map } }, rng);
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
    `lantern balance on ${map} (500 games, 3-6p hard bots): avgThief=${avgThief.toFixed(2)}, avgHunter=${avgHunter.toFixed(2)}, diff=${(diffRatio * 100).toFixed(1)}%, catchRate=${((catches / thiefRounds) * 100).toFixed(1)}%`
  );
  assert(diffRatio <= 0.25, `${map}: Thief (${avgThief.toFixed(2)}) and Hunter (${avgHunter.toFixed(2)}) scores differ by ${(diffRatio * 100).toFixed(1)}% (> 25%)`);
}

console.log("lantern tests ok");
