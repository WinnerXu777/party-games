/* Unit, no-leak, scoring, ranking, deadline, autoplay and bot tests for Streetpin */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const spots = require("./content/spots.json");

function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 1. Spot bank integrity
assert(Array.isArray(spots) && spots.length >= 30, "Spot bank must contain at least 30 spots");
for (const sp of spots) {
  assert.strictEqual(typeof sp.id, "string");
  assert.strictEqual(typeof sp.lat, "number");
  assert.strictEqual(typeof sp.lng, "number");
  assert(Array.isArray(sp.photos) && sp.photos.length >= 2, `Spot ${sp.id} must have 2 photos`);
  for (const ph of sp.photos) {
    assert(ph.url && ph.author && ph.license && ph.source, `Spot ${sp.id} photo missing attribution fields`);
  }
}

// 2. Scoring formula: Haversine, 5000 within 1 km, exponential decay
{
  const km0 = E._haversineKm(35.0, 135.7, 35.0, 135.7);
  assert.strictEqual(km0, 0);
  assert.strictEqual(E._scoreForKm(0), 5000);
  assert.strictEqual(E._scoreForKm(0.8), 5000);
  assert.strictEqual(E._scoreForKm(1.0), 5000);
  assert.strictEqual(E._scoreForKm(2000), Math.round(5000 * Math.exp(-1)));
  assert(E._scoreForKm(500) > E._scoreForKm(2500));
  const nyToLon = E._haversineKm(40.7128, -74.006, 51.5074, -0.1278);
  assert(nyToLon > 5500 && nyToLon < 5650, `Expected NYC-London ~5570 km, got ${nyToLon}`);
}

// 3. No-leak test: serialised "guess" view must NEVER contain lat, lng, label, or other seats' pins
{
  const rng = mulberry(42);
  let s = E.newGame({ players: 3, options: { rounds: 3 } }, rng);
  const spot = s.deck[0];

  // Seat 0 pins first; seat 1 & 2 views must not see seat 0's pin or target coords
  s = E.act(s, 0, { type: "pin", lat: 12.3456, lng: -45.6789 }, rng).state;

  for (let p = 0; p < s.n; p++) {
    const v = E.view(s, p);
    assert.strictEqual("turn" in v, false, "Simultaneous game must omit view.turn");
    assert.strictEqual(v.lastReveal, null);
    const serial = JSON.stringify(v);
    assert.strictEqual(serial.includes(String(spot.lat)), false, `Guess view leaked lat ${spot.lat}`);
    assert.strictEqual(serial.includes(String(spot.lng)), false, `Guess view leaked lng ${spot.lng}`);
    if (p !== 0) {
      assert.strictEqual(v.myPin, null);
      assert.strictEqual(serial.includes("12.3456"), false, "Guess view leaked seat 0 pin lat");
      assert.strictEqual(serial.includes("-45.6789"), false, "Guess view leaked seat 0 pin lng");
    } else {
      assert.deepStrictEqual(v.myPin, { lat: 12.3456, lng: -45.6789 });
    }
  }
}

// 4. Deadline & timeUp: only clock (seat null) can call timeUp; unpinned players score 0
{
  const rng = mulberry(99);
  let s = E.newGame({ players: 3, options: { rounds: 3 } }, rng);
  const dl = E.deadline(s);
  assert(dl && dl.ms === 60000 && dl.action.type === "timeUp");
  assert.throws(() => E.act(s, 0, { type: "timeUp" }, rng), /clock/i);

  const spot = s.deck[0];
  s = E.act(s, 0, { type: "pin", lat: spot.lat, lng: spot.lng }, rng).state;
  s = E.act(s, null, { type: "timeUp" }, rng).state;
  assert.strictEqual(s.phase, "reveal");
  assert.strictEqual(E.deadline(s), null);
  assert.strictEqual(s.scores[0], 5000);
  assert.strictEqual(s.scores[1], 0);
  assert.strictEqual(s.scores[2], 0);
}

// 5. Ranking with ties & immutability
{
  const rng = mulberry(7);
  let s = E.newGame({ players: 3, options: { rounds: 3 } }, rng);
  // Make seats 0 and 1 tie identically on every round, seat 2 worse
  for (let r = 0; r < 3; r++) {
    const spot = s.deck[r];
    s = E.act(s, 0, { type: "pin", lat: spot.lat, lng: spot.lng }, rng).state;
    s = E.act(s, 1, { type: "pin", lat: spot.lat, lng: spot.lng }, rng).state;
    s = E.act(s, 2, { type: "pin", lat: -spot.lat, lng: (spot.lng + 180) % 360 - 180 }, rng).state;
    s = E.act(s, 0, { type: "next" }, rng).state;
  }
  assert.strictEqual(E.isOver(s), true);
  const snap = JSON.stringify(s);
  const rk = E.ranking(s);
  assert.strictEqual(JSON.stringify(s), snap, "ranking() must not mutate state");
  assert.deepStrictEqual(rk, [[0, 1], [2]]);
}

// 6. Autoplay is legal and finishes a full game
{
  const rng = mulberry(123);
  let s = E.newGame({ players: 4, options: { rounds: 3 } }, rng);
  let steps = 0;
  while (!E.isOver(s) && steps < 100) {
    const waiting = E.waitingOn(s);
    assert(waiting.length > 0);
    for (const seat of waiting) {
      const a = E.autoplay(s, seat, rng);
      assert(a, `autoplay returned null for waiting seat ${seat}`);
      s = E.act(s, seat, a, rng).state;
      steps++;
    }
  }
  assert.strictEqual(E.isOver(s), true, "autoplay must finish the game");
}

// 7. All 3 bot levels finish games cleanly
for (const level of E.botLevels) {
  const rng = mulberry(500 + level.length);
  let s = E.newGame({ players: 3, options: { rounds: 5 } }, rng);
  const mems = [{}, {}, {}];
  let steps = 0;
  while (!E.isOver(s) && steps < 200) {
    const waiting = E.waitingOn(s);
    for (const seat of waiting) {
      const a = E.botDecide(E.view(s, seat), level, mems[seat], rng);
      s = E.act(s, seat, a, rng).state;
      steps++;
    }
  }
  assert.strictEqual(E.isOver(s), true, `Bot level ${level} did not finish game`);
  const rk = E.ranking(s);
  assert.strictEqual(rk.flat().length, 3);
}

console.log("streetpin tests ok");
