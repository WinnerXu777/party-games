#!/usr/bin/env node
/* Generate docs/manor-horror/sim/bar-cases.json from the settled Hold the Bar rules
   in docs/manor-horror/picks-from-winners-side.md (with all four repairs).
   Usage: node docs/manor-horror/sim/make-bar-cases.js
*/
"use strict";
const fs = require("fs");
const path = require("path");

/**
 * Deterministic resolver for Hold the Bar (picks-from-winners-side.md).
 * @param {boolean[]} converted - true if seat i is converted
 * @param {boolean[]} taskDone  - true if seat i finished their task
 * @param {(number|null)[]} choice - seat index j (!== i) lifted for, or null (trust nobody and run)
 * @returns {("leaves"|"stays"|"short_ghost"|"long_ghost")[]}
 */
function resolveBar(converted, taskDone, choice) {
  const n = converted.length;
  const liftedByLiving = Array(n).fill(false);
  const barFallsOn = Array(n).fill(false);

  for (let i = 0; i < n; i++) {
    const j = choice[i];
    if (j === null) continue;
    if (!Number.isInteger(j) || j < 0 || j >= n || j === i) {
      throw new Error(`Invalid choice[${i}] = ${j} for n=${n}`);
    }
    // Dead hands lift nothing (Repair 2: converted cannot open for each other or anyone else).
    if (converted[i]) continue;
    // Living hand lifts (even if seat i's own task is unfinished).
    liftedByLiving[j] = true;
    if (converted[j]) {
      // Bar falls on whoever trusted a converted player (even if the converted player's task is unfinished).
      barFallsOn[i] = true;
    }
  }

  const humans = converted.filter(c => !c).length;
  return Array.from({ length: n }, (_, i) => {
    if (converted[i]) {
      // Converted leaves ONLY if a living hand lifted for them AND their own task is finished.
      return liftedByLiving[i] && taskDone[i] ? "leaves" : "stays";
    }
    // Human with unfinished task cannot go home (still lifted for their target above).
    if (!taskDone[i]) return "stays";
    // Trusted a converted player -> bar fell on them.
    if (barFallsOn[i]) return "stays";
    // Trusted nobody and ran -> long ghost, unless no other human is left in the house -> short ghost.
    if (choice[i] === null) return humans === 1 ? "short_ghost" : "long_ghost";
    // Lifted for a human -> leaves if a living hand lifted for them; else left over -> short ghost (Repair 1).
    return liftedByLiving[i] ? "leaves" : "short_ghost";
  });
}

function allChoices(n) {
  const out = [];
  const cur = Array(n).fill(null);
  function rec(i) {
    if (i === n) { out.push(cur.slice()); return; }
    const opts = [null];
    for (let j = 0; j < n; j++) if (j !== i) opts.push(j);
    for (const v of opts) { cur[i] = v; rec(i + 1); }
  }
  rec(0);
  return out;
}

function allBools(n) {
  const out = [];
  for (let m = 0; m < (1 << n); m++) {
    out.push(Array.from({ length: n }, (_, i) => Boolean((m >> i) & 1)));
  }
  return out;
}

const cases2 = [];
for (const converted of [[false, false], [false, true]]) {
  for (const taskDone of allBools(2)) {
    for (const choice of allChoices(2)) {
      cases2.push({
        n: 2,
        converted,
        taskDone,
        choice,
        outcome: resolveBar(converted, taskDone, choice),
      });
    }
  }
}

const cases3 = [];
for (const converted of [[false, false, false], [false, false, true]]) {
  for (const taskDone of allBools(3)) {
    for (const choice of allChoices(3)) {
      cases3.push({
        n: 3,
        converted,
        taskDone,
        choice,
        outcome: resolveBar(converted, taskDone, choice),
      });
    }
  }
}

// Twenty chosen 4-player cases covering 0, 1, and 2 converted, cycles, chains, Repair 2, unfinished tasks, and runners.
const specs4 = [
  ["4p 0conv: two mutual pairs",                       [0,0,0,0], [1,1,1,1], [1,0,3,2]],
  ["4p 0conv: 4-cycle all lifted",                     [0,0,0,0], [1,1,1,1], [1,2,3,0]],
  ["4p 0conv: three aim at seat 0 (2 left over)",      [0,0,0,0], [1,1,1,1], [1,0,0,0]],
  ["4p 0conv: everybody runs (all long ghost)",        [0,0,0,0], [1,1,1,1], [null,null,null,null]],
  ["4p 0conv: pair + two runners",                     [0,0,0,0], [1,1,1,1], [1,0,null,null]],
  ["4p 0conv: unfinished human lifts safely for pair", [0,0,0,0], [0,1,1,1], [1,0,3,2]],
  ["4p 0conv: unfinished human lifted by 1-way human", [0,0,0,0], [0,1,1,1], [2,0,3,2]],
  ["4p 1conv(3): humans 3-cycle, conv ignored",        [0,0,0,1], [1,1,1,1], [1,2,0,0]],
  ["4p 1conv(3): seat 2 trusts conv, seat 0 left over",[0,0,0,1], [1,1,1,1], [1,2,3,0]],
  ["4p 1conv(3): two humans trust conv",               [0,0,0,1], [1,1,1,1], [3,3,1,0]],
  ["4p 1conv(3): unfinished conv still drops bar",     [0,0,0,1], [1,1,1,0], [1,0,3,0]],
  ["4p 1conv(3): unfinished human trusts conv",        [0,0,0,1], [1,1,0,1], [1,0,3,0]],
  ["4p 1conv(3): human pair + runner + conv",          [0,0,0,1], [1,1,1,1], [1,0,null,2]],
  ["4p 2conv(2,3): human pair, conv mutual blocked",   [0,0,1,1], [1,1,1,1], [1,0,3,2]],
  ["4p 2conv(2,3): both humans tricked by convs",      [0,0,1,1], [1,1,1,1], [2,3,0,1]],
  ["4p 2conv(2,3): 1 human pair broken by 1 betrayal", [0,0,1,1], [1,1,1,1], [1,3,0,1]],
  ["4p 2conv(2,3): both humans run (2 humans -> long)",[0,0,1,1], [1,1,1,1], [null,null,0,1]],
  ["4p 2conv(2,3): 1 human runs, 1 lifts for runner",  [0,0,1,1], [1,1,1,1], [null,0,0,1]],
  ["4p 2conv(2,3): unfinished convs both lifted",      [0,0,1,1], [1,1,0,0], [2,3,3,2]],
  ["4p 2conv(2,3): unfinished human lifts for human",  [0,0,1,1], [0,1,1,1], [1,0,3,2]],
];

const cases4 = specs4.map(([label, conv, done, choice]) => {
  const converted = conv.map(Boolean);
  const taskDone = done.map(Boolean);
  return { label, n: 4, converted, taskDone, choice, outcome: resolveBar(converted, taskDone, choice) };
});

// Self-tests on key invariants before writing JSON
for (const c of [...cases2, ...cases3, ...cases4]) {
  c.outcome.forEach((res, i) => {
    if (!c.taskDone[i] && res !== "stays") {
      throw new Error(`Unfinished player ${i} did not stay: ${JSON.stringify(c)}`);
    }
    if (c.converted[i] && (res === "short_ghost" || res === "long_ghost")) {
      throw new Error(`Converted player ${i} got ghost trial: ${JSON.stringify(c)}`);
    }
  });
}

const outPath = path.join(__dirname, "bar-cases.json");
const payload = {
  rules: "Hold the Bar (picks-from-winners-side.md, all 4 repairs)",
  outcomes: ["leaves", "stays", "short_ghost", "long_ghost"],
  counts: { twoPlayer: cases2.length, threePlayer: cases3.length, fourPlayerChosen: cases4.length },
  twoPlayer: cases2,
  threePlayer: cases3,
  fourPlayer: cases4,
};
fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n");
console.log(`WROTE ${outPath}: 2p=${cases2.length}, 3p=${cases3.length}, 4p=${cases4.length} (total ${cases2.length + cases3.length + cases4.length})`);
