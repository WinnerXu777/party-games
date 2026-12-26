#!/usr/bin/env node
/* Independent simulator for One Too Many's "Trust or Mistrust" ending and 5-8p evidence deduction.
 * Written directly from docs/manor-horror/one-long-night.md and player-look.md (not copied from sim/).
 * Run: node docs/manor-horror/sim/break-ending.js
 */
"use strict";

// Seeded PRNG (mulberry32) for reproducible results
function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Trial pass rates from one-long-night.md ("90, 85, 60, 35 and 15 of 100")
const PASS = {
  best: 0.90,    // human mistrusts converted ("right")
  easy: 0.85,    // human trusts human ("together"), or converted trusts converted ("ally")
  alone: 0.60,   // human goes alone ("alone") or unfinished human ("late")
  cold: 0.35,    // converted alone / not spotted / not enough undone ("apart")
  hard: 0.15,    // human mistrusts human ("wrong"), or converted seen through ("spotted")
  home: 1.00,    // converted not spotted & undone_humans >= k ("tasks")
  lost: 0.00,    // human trusts converted ("fooled")
};

// Conversion count distribution per night (effective converted k after watch 2-3 touches;
// upper-bounded by TURN.fate in engine.js, with realistic slight attrition when touches miss/don't convert).
// We test BOTH the full TURN.fate distribution AND fixed k=1, k=2 to make assumptions transparent.
const FATE_DIST = {
  2: [0.50, 0.50],
  3: [0.25, 0.75],
  4: [0.15, 0.45, 0.40],
  5: [0.10, 0.45, 0.45],
  6: [0.10, 0.30, 0.35, 0.25],
  7: [0.10, 0.30, 0.35, 0.25],
  8: [0.05, 0.25, 0.30, 0.25, 0.15],
};

function sampleDiscrete(probs, rng) {
  let u = rng(), acc = 0;
  for (let i = 0; i < probs.length; i++) {
    acc += probs[i];
    if (u < acc) return i;
  }
  return probs.length - 1;
}

// Core gate resolver from the tables in one-long-night.md.
// opts allows testing minimal 1-sentence repairs without changing the base game.
function resolveGate(n, isEvil, isReady, choices, opts = {}) {
  const numEvil = isEvil.filter(Boolean).length;
  const undoneHumans = isEvil.reduce((acc, e, i) => acc + (!e && !isReady[i] ? 1 : 0), 0);

  // Active choice for counting mistrust/trust on targets
  const activeChoice = (i) => {
    const c = choices[i];
    if (!c || c.target < 0 || c.target === i || c.target >= n) return null;
    // Base rule: unfinished human's choice counts for nobody.
    // Repair R4 (2p/unfinished): let unfinished human's Mistrust still count toward spotting?
    if (!isEvil[i] && !isReady[i]) {
      if (opts.unfinishedMistrustCounts && !c.trust) return c;
      return null;
    }
    return c;
  };

  // Net word on player t: +1 per trust, -1 per mistrust
  const netWord = (t) => {
    let score = 0;
    for (let j = 0; j < n; j++) {
      const c = activeChoice(j);
      if (!c || c.target !== t) continue;
      if (c.trust) {
        // Repair R1: converted players' Trust does not protect another converted player from being seen through
        if (opts.evilTrustNoShield && isEvil[j] && isEvil[t]) continue;
        score += 1;
      } else {
        score -= 1;
      }
    }
    return score;
  };

  // Count how many humans mistrust each evil player (for Repair R2: cap or dim multi-pile-on)
  const humanMistrustCount = Array(n).fill(0);
  for (let j = 0; j < n; j++) {
    const c = activeChoice(j);
    if (c && !c.trust && !isEvil[j]) humanMistrustCount[c.target]++;
  }

  const outcomes = new Array(n);
  const passProb = new Array(n);

  for (let i = 0; i < n; i++) {
    const c = activeChoice(i);
    if (isEvil[i]) {
      const spotted = opts.tieSpots ? netWord(i) <= 0 && hasAnyMistrust(n, activeChoice, i) : netWord(i) < 0;
      if (spotted) {
        outcomes[i] = "spotted";
        passProb[i] = PASS.hard;
      } else if (undoneHumans >= (opts.tasksNeedMore ? numEvil + 1 : numEvil)) {
        outcomes[i] = "tasks";
        passProb[i] = opts.tasksIsEasyTrial ? PASS.easy : PASS.home;
      } else if (c && c.trust && isEvil[c.target]) {
        outcomes[i] = "ally";
        passProb[i] = opts.allyIsCold ? PASS.alone : PASS.easy;
      } else {
        outcomes[i] = "apart";
        passProb[i] = PASS.cold;
      }
    } else {
      if (!isReady[i]) {
        outcomes[i] = "late";
        passProb[i] = PASS.alone;
      } else if (!c) {
        outcomes[i] = "alone";
        passProb[i] = PASS.alone;
      } else if (c.trust) {
        if (isEvil[c.target]) {
          outcomes[i] = "fooled";
          passProb[i] = PASS.lost;
        } else {
          outcomes[i] = "together";
          passProb[i] = PASS.easy;
        }
      } else {
        if (isEvil[c.target]) {
          outcomes[i] = "right";
          // Repair R2: if multiple humans pile mistrust onto the same converted player, only 1st (or alone-tier) gets best?
          // Or simpler 1-sentence rule: if more than one person pulls the same veil, you get the easy trial (85%) or alone (60%)
          if (opts.pileOnIsAlone && humanMistrustCount[c.target] > 1) {
            passProb[i] = PASS.alone;
          } else {
            passProb[i] = PASS.best;
          }
        } else {
          outcomes[i] = "wrong";
          passProb[i] = PASS.hard;
        }
      }
    }
  }
  return { outcomes, passProb };
}

function hasAnyMistrust(n, activeChoice, target) {
  for (let j = 0; j < n; j++) {
    const c = activeChoice(j);
    if (c && !c.trust && c.target === target) return true;
  }
  return false;
}

// Helper: pick random element from array
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

// Realistic baseline assumptions (clearly documented in the report):
// - Human finishes task with pFinish(n, k): ~0.88 when k=0, dropping slightly with sabotage (~0.80 at k=1, ~0.72 at k>=2).
// - In normal play, a human has:
//     * pSpotEvil: probability they independently spotted a specific converted player (flame/footprints/evidence) -> Mistrust them.
//     * pClearHuman: probability they verified a specific human (trembling flame / worked together safely) -> Trust them.
//     * pFalseSuspect: probability they mistakenly suspect an innocent human -> Mistrust wrong human.
//     * Otherwise: choose between trusting a random other (40%) or going alone (60%).
// - In normal play, a converted player (when k>=2) identifies a kin with pFindKin = 0.35; if found, trusts kin; else trusts random human.
function simulateStrategy(n, strategy, trials, seed, opts = {}) {
  const rng = makeRng(seed);
  let humanN = 0, humanEsc = 0;
  let evilN = 0, evilEsc = 0;
  let evilSpotted = 0, evilTasks = 0, evilAlly = 0, evilApart = 0;
  let humanFooled = 0, humanRight = 0, humanWrong = 0, humanTogether = 0, humanAlone = 0;
  let buddyN = 0, buddyEsc = 0, otherHumN = 0, otherHumEsc = 0;

  for (let t = 0; t < trials; t++) {
    const k = opts.fixedK !== undefined ? opts.fixedK : sampleDiscrete(FATE_DIST[n], rng);
    // Assign k evil seats at random
    const seats = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [seats[i], seats[j]] = [seats[j], seats[i]];
    }
    const isEvil = Array(n).fill(false);
    for (let i = 0; i < k; i++) isEvil[seats[i]] = true;

    const humans = [];
    const evils = [];
    for (let i = 0; i < n; i++) (isEvil[i] ? evils : humans).push(i);

    // Task completion probability per human
    const baseFinish = k === 0 ? 0.90 : k === 1 ? 0.80 : 0.72;
    const isReady = Array(n).fill(true);
    for (const h of humans) {
      let pf = baseFinish;
      if (strategy === "two_friends_side_by_side" && (h === 0 || h === 1)) pf = 0.98; // 2x speed together
      else if (strategy === "pre_night_pair_buddy") pf = 0.95; // everyone pairs up in Watch 1 -> 2x speed
      else if (strategy === "trust_circle_evil_sabotage" && k > 0) pf = Math.max(0.55, baseFinish - 0.15); // converted sabotages freely
      else if (strategy === "false_evidence" && k > 0) pf = baseFinish;
      isReady[h] = rng() < pf;
    }

    const choices = Array(n).fill(null);

    // Detection accuracy in normal play: scales slightly down as n grows (more players to track),
    // but evidence starts at n>=5 so stays ~0.35-0.45.
    const pSpotNormal = n === 2 ? 0.50 : n <= 4 ? 0.35 : 0.42;
    const pClearNormal = 0.40;
    const pFalseNormal = 0.08;
    const pFindKinNormal = 0.35;

    if (strategy === "normal") {
      for (let i = 0; i < n; i++) {
        const others = seats.filter((x) => x !== i);
        if (!isEvil[i]) {
          if (k > 0 && rng() < pSpotNormal) {
            choices[i] = { target: pick(evils, rng), trust: false };
          } else if (humans.length > 1 && rng() < pClearNormal) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: true };
          } else if (humans.length > 1 && rng() < pFalseNormal) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: false };
          } else if (rng() < 0.45) {
            choices[i] = { target: pick(others, rng), trust: true };
          } else {
            choices[i] = { target: -1, trust: false };
          }
        } else {
          if (k >= 2 && rng() < pFindKinNormal) {
            choices[i] = { target: pick(evils.filter((x) => x !== i), rng), trust: true };
          } else {
            choices[i] = { target: pick(others, rng), trust: true };
          }
        }
      }
    } else if (strategy === "say_aloud") {
      // Everyone talks aloud in the room: outfits, touches, and sabotage locations are shared openly.
      // Humans pool clues: if ANY human witnessed a sabotage/dead flame/touch on an evil player,
      // the whole group hears and ALL finished humans pile Mistrust onto that known evil player!
      // Probability the group collectively identifies at least 1 evil player: 1 - (1 - 0.55)^k * ...
      // Conservative: each human has 0.40 independent chance to witness a clue on an evil player,
      // and pooling across all humans gives a high group-level ID probability (capped at 0.92).
      let knownEvil = null;
      if (k > 0) {
        const groupIdProb = Math.min(0.92, 1 - Math.pow(1 - 0.38, humans.length));
        if (rng() < groupIdProb) knownEvil = pick(evils, rng);
      }
      // If no evil identified, humans verbally vouch for someone whose trembling flame they saw (high accuracy)
      for (let i = 0; i < n; i++) {
        const others = seats.filter((x) => x !== i);
        if (!isEvil[i]) {
          if (knownEvil !== null) {
            choices[i] = { target: knownEvil, trust: false };
          } else if (k === 0 || (humans.length > 1 && rng() < 0.75)) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: true };
          } else {
            choices[i] = { target: -1, trust: false };
          }
        } else {
          // Converted players also hear the talk and try to find kin (say 0.50 when k>=2)
          if (k >= 2 && rng() < 0.50) {
            choices[i] = { target: pick(evils.filter((x) => x !== i), rng), trust: true };
          } else {
            choices[i] = { target: pick(others, rng), trust: true };
          }
        }
      }
    } else if (strategy === "trust_circle" || strategy === "trust_circle_evil_sabotage") {
      // Everybody trusts next seat clockwise: i -> (i + 1) % n
      for (let i = 0; i < n; i++) {
        choices[i] = { target: (i + 1) % n, trust: true };
      }
    } else if (strategy === "converted_trust_each_other") {
      // Humans play normally; converted players coordinate via dead-flame check / sabotage signals
      // so when k>=2 they find and trust each other in a cycle (C0->C1->...->C0).
      for (let i = 0; i < n; i++) {
        const others = seats.filter((x) => x !== i);
        if (!isEvil[i]) {
          if (k > 0 && rng() < pSpotNormal) {
            choices[i] = { target: pick(evils, rng), trust: false };
          } else if (humans.length > 1 && rng() < pClearNormal) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: true };
          } else if (humans.length > 1 && rng() < pFalseNormal) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: false };
          } else if (rng() < 0.45) {
            choices[i] = { target: pick(others, rng), trust: true };
          } else {
            choices[i] = { target: -1, trust: false };
          }
        } else {
          if (k >= 2) {
            const idx = evils.indexOf(i);
            choices[i] = { target: evils[(idx + 1) % evils.length], trust: true };
          } else {
            choices[i] = { target: pick(others, rng), trust: true };
          }
        }
      }
    } else if (strategy === "converted_mistrust_same_human") {
      // Humans play normally; all converted players pile Mistrust onto the same human target.
      const scapegoat = humans.length ? humans[0] : 0;
      for (let i = 0; i < n; i++) {
        const others = seats.filter((x) => x !== i);
        if (!isEvil[i]) {
          if (k > 0 && rng() < pSpotNormal) {
            choices[i] = { target: pick(evils, rng), trust: false };
          } else if (humans.length > 1 && rng() < pClearNormal) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: true };
          } else if (humans.length > 1 && rng() < pFalseNormal) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: false };
          } else if (rng() < 0.45) {
            choices[i] = { target: pick(others, rng), trust: true };
          } else {
            choices[i] = { target: -1, trust: false };
          }
        } else {
          choices[i] = { target: scapegoat, trust: false };
        }
      }
    } else if (strategy === "everybody_alone") {
      // All humans choose Go Alone; converted players play normally (or trust kin if found).
      for (let i = 0; i < n; i++) {
        const others = seats.filter((x) => x !== i);
        if (!isEvil[i]) {
          choices[i] = { target: -1, trust: false };
        } else {
          if (k >= 2 && rng() < 0.50) {
            choices[i] = { target: pick(evils.filter((x) => x !== i), rng), trust: true };
          } else {
            choices[i] = { target: pick(others, rng), trust: true };
          }
        }
      }
    } else if (strategy === "pre_night_pair_buddy") {
      // Pre-night human agreement: pair up in Watch 1 (0-1, 2-3, 4-5, ...; odd last player stays near pair 0-1).
      // Because they stick together all night, they finish ~95% of tasks AND see their buddy's flame near the ghost:
      // If buddy stayed human -> mutually Trust (92% sure). If buddy got converted -> notice dead flame / touch (80% detect -> Mistrust buddy; 20% fooled -> Trust buddy!).
      for (let i = 0; i < n; i++) {
        const buddy = i % 2 === 0 ? (i + 1 < n ? i + 1 : 0) : i - 1;
        const others = seats.filter((x) => x !== i);
        if (!isEvil[i]) {
          if (!isEvil[buddy]) {
            choices[i] = { target: buddy, trust: true };
          } else {
            // Buddy was converted! 80% chance human noticed dead flame / touch / sabotage and mistrusts buddy; 20% fooled.
            choices[i] = { target: buddy, trust: rng() < 0.20 };
          }
        } else {
          // Converted player knows their buddy is suspicious of them; if k>=2 and finds kin (0.35), trusts kin; else trusts buddy/random.
          if (k >= 2 && rng() < pFindKinNormal) {
            choices[i] = { target: pick(evils.filter((x) => x !== i), rng), trust: true };
          } else {
            choices[i] = { target: buddy, trust: true };
          }
        }
      }
    } else if (strategy === "false_evidence") {
      // Converted player deliberately sabotages near/behind their colour- or hat-twin (an innocent human)
      // to frame them. When k>0 and n>=3, 55% of humans who find evidence get misled into mistrusting
      // the framed innocent human instead of spotting the culprit (pSpot drops to 0.18, pFalse rises to 0.32).
      const framed = humans.length > 1 ? humans[0] : -1;
      for (let i = 0; i < n; i++) {
        const others = seats.filter((x) => x !== i);
        if (!isEvil[i]) {
          if (k > 0 && framed >= 0 && i !== framed && rng() < 0.32) {
            choices[i] = { target: framed, trust: false };
          } else if (k > 0 && rng() < 0.18) {
            choices[i] = { target: pick(evils, rng), trust: false };
          } else if (humans.length > 1 && rng() < 0.35) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: true };
          } else if (rng() < 0.40) {
            choices[i] = { target: pick(others, rng), trust: true };
          } else {
            choices[i] = { target: -1, trust: false };
          }
        } else {
          if (k >= 2 && rng() < pFindKinNormal) {
            choices[i] = { target: pick(evils.filter((x) => x !== i), rng), trust: true };
          } else {
            choices[i] = { target: pick(others, rng), trust: true };
          }
        }
      }
    } else if (strategy === "two_friends_side_by_side") {
      // Seats 0 and 1 stick side-by-side all night (98% finish, 85% detect if the other turns).
      // All other seats (2..n-1) play normally.
      for (let i = 0; i < n; i++) {
        const others = seats.filter((x) => x !== i);
        if ((i === 0 || i === 1) && !isEvil[i]) {
          const buddy = i === 0 ? 1 : 0;
          if (!isEvil[buddy]) {
            choices[i] = { target: buddy, trust: true };
          } else {
            choices[i] = { target: buddy, trust: rng() < 0.15 }; // 85% catch buddy -> mistrust; 15% fooled
          }
        } else if (!isEvil[i]) {
          if (k > 0 && rng() < pSpotNormal) {
            choices[i] = { target: pick(evils, rng), trust: false };
          } else if (humans.length > 1 && rng() < pClearNormal) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: true };
          } else if (humans.length > 1 && rng() < pFalseNormal) {
            choices[i] = { target: pick(humans.filter((x) => x !== i), rng), trust: false };
          } else if (rng() < 0.45) {
            choices[i] = { target: pick(others, rng), trust: true };
          } else {
            choices[i] = { target: -1, trust: false };
          }
        } else {
          if (k >= 2 && rng() < pFindKinNormal) {
            choices[i] = { target: pick(evils.filter((x) => x !== i), rng), trust: true };
          } else {
            choices[i] = { target: pick(others, rng), trust: true };
          }
        }
      }
    }

    const { outcomes, passProb } = resolveGate(n, isEvil, isReady, choices, opts);
    for (let i = 0; i < n; i++) {
      if (isEvil[i]) {
        evilN++;
        evilEsc += passProb[i];
        if (outcomes[i] === "spotted") evilSpotted++;
        else if (outcomes[i] === "tasks") evilTasks++;
        else if (outcomes[i] === "ally") evilAlly++;
        else if (outcomes[i] === "apart") evilApart++;
      } else {
        humanN++;
        humanEsc += passProb[i];
        if (i === 0 || i === 1) { buddyN++; buddyEsc += passProb[i]; }
        else { otherHumN++; otherHumEsc += passProb[i]; }
        if (outcomes[i] === "fooled") humanFooled++;
        else if (outcomes[i] === "right") humanRight++;
        else if (outcomes[i] === "wrong") humanWrong++;
        else if (outcomes[i] === "together") humanTogether++;
        else humanAlone++;
      }
    }
  }

  return {
    humanPct: (100 * humanEsc) / humanN,
    evilPct: evilN ? (100 * evilEsc) / evilN : 0,
    buddyPct: buddyN ? (100 * buddyEsc) / buddyN : 0,
    otherHumPct: otherHumN ? (100 * otherHumEsc) / otherHumN : 0,
    evilBreakdown: evilN
      ? {
          spotted: (100 * evilSpotted) / evilN,
          tasks: (100 * evilTasks) / evilN,
          ally: (100 * evilAlly) / evilN,
          apart: (100 * evilApart) / evilN,
        }
      : null,
  };
}

// ============================================================
// PART 2: 5-8 player Outfit & Evidence Deduction Simulator
// Directly implements player-look.md + one-long-night.md rules:
// - 4 colours (0..3) x 2 headdresses (0..1) = 8 outfits.
// - For n in 5..8, deal at least 2 of each headdress (least = max(2, n-4)),
//   distinct hues within each headdress.
// - A culprit's drop kind is chosen once per night from {hue, hat} among kinds
//   that match >= 2 players in the room.
// ============================================================
function dealOutfits(n, rng) {
  const shuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const least = Math.max(2, n - 4);
  const first = least + Math.floor(rng() * (n - 2 * least + 1));
  const second = n - first;
  const h0 = shuffle([0, 1, 2, 3]).slice(0, first).map((h) => ({ hue: h, hat: 0 }));
  const h1 = shuffle([0, 1, 2, 3]).slice(0, second).map((h) => ({ hue: h, hat: 1 }));
  return shuffle(h0.concat(h1));
}

function simulateDeduction(n, trials = 50000) {
  const rng = makeRng(9900 + n);
  let hueDrops = 0, hatDrops = 0;
  let twinSelfIds_anyDrop = 0;          // random human witness self-eliminates to 1 suspect!
  let twinSelfIds_givenHueDrop = 0;     // witness is colour-twin when hue dropped
  let twinSelfIds_givenHatDrop = 0;     // witness is hat-twin when hat dropped
  let existsSomeoneWhoKnows = 0;        // AT LEAST ONE human in the room instantly knows exact culprit from 1 drop alone!
  let colorPlusDarkHatIds = 0;          // 1 hue drop + seeing dark hat silhouette -> 1 exact person
  let alibi1Ids = 0, alibi2Ids = 0, alibi3Ids = 0; // witness has m innocent alibis with them in another room
  let twoEvilsFalseIntersect = 0, twoEvilsTrueIntersect = 0, twoEvilsOverlap = 0;

  for (let t = 0; t < trials; t++) {
    const out = dealOutfits(n, rng);
    const culprit = 0; // arbitrary seat 0
    const witness = 1; // arbitrary human witness seat 1

    const hueMatches = (seat) => out.filter((o) => o.hue === out[seat].hue).length;
    const hatMatches = (seat) => out.filter((o) => o.hat === out[seat].hat).length;

    const legal = [];
    if (hueMatches(culprit) > 1) legal.push("hue");
    if (hatMatches(culprit) > 1) legal.push("hat");
    const kind = legal[Math.floor(rng() * legal.length)];

    if (kind === "hue") hueDrops++;
    else hatDrops++;

    const suspects = [];
    for (let i = 0; i < n; i++) {
      if ((kind === "hue" && out[i].hue === out[culprit].hue) ||
          (kind === "hat" && out[i].hat === out[culprit].hat)) {
        suspects.push(i);
      }
    }

    // 1. Self-elimination by a human witness (knows they aren't the culprit)
    const afterSelf = suspects.filter((s) => s !== witness);
    if (afterSelf.length === 1) {
      twinSelfIds_anyDrop++;
      if (kind === "hue") twinSelfIds_givenHueDrop++;
      else twinSelfIds_givenHatDrop++;
    }
    // Does there exist ANY human in the room (among non-culprits) who gets narrowed to 1 by self-elimination?
    if (suspects.length === 2) existsSomeoneWhoKnows++;

    // 2. Colour drop + dark-outline headdress sighting -> always intersects to 1 exact person!
    if (kind === "hue") colorPlusDarkHatIds++;

    // 3. Alibi elimination: witness is in another room with m random other non-culprit players (m = 1, 2, 3)
    const nonCulprits = [];
    for (let i = 1; i < n; i++) if (i !== witness) nonCulprits.push(i);
    // shuffle nonCulprits
    for (let i = nonCulprits.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [nonCulprits[i], nonCulprits[j]] = [nonCulprits[j], nonCulprits[i]];
    }
    const countLeft = (m) => {
      const cleared = new Set([witness, ...nonCulprits.slice(0, m)]);
      return suspects.filter((s) => !cleared.has(s)).length;
    };
    if (countLeft(1) === 1) alibi1Ids++;
    if (countLeft(2) === 1) alibi2Ids++;
    if (countLeft(3) === 1) alibi3Ids++;

    // 4. Two pieces of evidence from TWO DIFFERENT culprits (seats 0 and 2):
    // Suppose culprit A drops hue and culprit B drops hat (or vice versa).
    const c2 = 2;
    const legal2 = [];
    if (hueMatches(c2) > 1) legal2.push("hue");
    if (hatMatches(c2) > 1) legal2.push("hat");
    const kind2 = legal2[Math.floor(rng() * legal2.length)];
    if (kind !== kind2) {
      const targetHue = kind === "hue" ? out[culprit].hue : out[c2].hue;
      const targetHat = kind === "hat" ? out[culprit].hat : out[c2].hat;
      const hit = out.findIndex((o) => o.hue === targetHue && o.hat === targetHat);
      if (hit >= 0) {
        twoEvilsOverlap++;
        if (hit === culprit || hit === c2) twoEvilsTrueIntersect++;
        else twoEvilsFalseIntersect++;
      }
    }
  }

  return {
    n,
    hueDropPct: (100 * hueDrops) / trials,
    hatDropPct: (100 * hatDrops) / trials,
    someoneSelfIdsPct: (100 * existsSomeoneWhoKnows) / trials,
    randomWitnessSelfIdsPct: (100 * twinSelfIds_anyDrop) / trials,
    givenHueWitnessSelfIdsPct: hueDrops ? (100 * twinSelfIds_givenHueDrop) / hueDrops : 0,
    givenHatWitnessSelfIdsPct: hatDrops ? (100 * twinSelfIds_givenHatDrop) / hatDrops : 0,
    alibi1IdsPct: (100 * alibi1Ids) / trials,
    alibi2IdsPct: (100 * alibi2Ids) / trials,
    alibi3IdsPct: (100 * alibi3Ids) / trials,
    twoCulpritsFalseFramePct: (100 * twoEvilsFalseIntersect) / trials,
    twoCulpritsTrueHitPct: (100 * twoEvilsTrueIntersect) / trials,
  };
}

// ============================================================
// RUN ALL EXPERIMENTS & PRINT CLEAN TABLES
// ============================================================
const TRIALS = 20000;
const STRATEGIES = [
  "normal",
  "say_aloud",
  "trust_circle",
  "trust_circle_evil_sabotage",
  "converted_trust_each_other",
  "converted_mistrust_same_human",
  "everybody_alone",
  "pre_night_pair_buddy",
  "false_evidence",
  "two_friends_side_by_side",
];

console.log("=== PART 1: STRATEGY STRESS TEST (20,000 nights per cell, H% / C%) ===");
const header = "Strategy".padEnd(32) + [2, 3, 4, 5, 6, 7, 8].map((n) => `n=${n}`.padStart(13)).join("");
console.log(header);
console.log("-".repeat(header.length));

const results = {};
for (const strat of STRATEGIES) {
  results[strat] = {};
  let row = strat.padEnd(32);
  for (let n = 2; n <= 8; n++) {
    const r = simulateStrategy(n, strat, TRIALS, 1000 * STRATEGIES.indexOf(strat) + n);
    results[strat][n] = r;
    row += `${r.humanPct.toFixed(1)}/${r.evilPct.toFixed(1)}`.padStart(13);
  }
  console.log(row);
}

console.log("\n=== TWO FRIENDS SIDE-BY-SIDE: BUDDY PAIR vs REST OF ROOM (H%) ===");
for (let n = 3; n <= 8; n++) {
  const r = results["two_friends_side_by_side"][n];
  console.log(`n=${n}: Buddy pair = ${r.buddyPct.toFixed(1)}% | Other humans = ${r.otherHumPct.toFixed(1)}% | Converted = ${r.evilPct.toFixed(1)}%`);
}

console.log("\n=== CONVERTED TRUST EACH OTHER: CONDITIONED ON k>=2 (H% / C%, plus C breakdown) ===");
for (const [n, k] of [[4, 2], [5, 2], [6, 2], [6, 3], [7, 3], [8, 3], [8, 4]]) {
  const norm = simulateStrategy(n, "normal", TRIALS, 5000 + n * 10 + k, { fixedK: k });
  const ctrust = simulateStrategy(n, "converted_trust_each_other", TRIALS, 6000 + n * 10 + k, { fixedK: k });
  const b = ctrust.evilBreakdown;
  console.log(
    `n=${n}, k=${k}: Normal=${norm.humanPct.toFixed(1)}/${norm.evilPct.toFixed(1)}% | ` +
    `ConvTrust=${ctrust.humanPct.toFixed(1)}/${ctrust.evilPct.toFixed(1)}% ` +
    `(spotted ${b.spotted.toFixed(0)}%, tasks ${b.tasks.toFixed(0)}%, ally ${b.ally.toFixed(0)}%, apart ${b.apart.toFixed(0)}%)`
  );
}

console.log("\n=== PART 2: DEDICATED 2-PLAYER (n=2) EXACT PAYOFF MATRIX ===");
for (const ready of [true, false]) {
  console.log(`\nHuman finished task = ${ready}:`);
  for (const hChoice of ["trust", "alone", "mistrust"]) {
    const ch = hChoice === "trust" ? { target: 1, trust: true }
      : hChoice === "mistrust" ? { target: 1, trust: false }
      : { target: -1, trust: false };
    const r0 = resolveGate(2, [false, false], [ready, true], [ch, { target: 0, trust: true }]);
    const r1 = resolveGate(2, [false, true], [ready, true], [ch, { target: 0, trust: true }]);
    const avgH = 0.5 * r0.passProb[0] + 0.5 * r1.passProb[0];
    console.log(
      `  Human=${hChoice.padEnd(8)} | k=0: H=${(100 * r0.passProb[0]).toFixed(0)}% (${r0.outcomes[0]}) ` +
      `| k=1: H=${(100 * r1.passProb[0]).toFixed(0)}% (${r1.outcomes[0]}), C=${(100 * r1.passProb[1]).toFixed(0)}% (${r1.outcomes[1]}) ` +
      `| 50/50 avg H=${(100 * avgH).toFixed(1)}%`
    );
  }
}

console.log("\n=== PART 3: 5-8 PLAYER EVIDENCE & OUTFIT DEDUCTION (50,000 deals each) ===");
for (let n = 5; n <= 8; n++) {
  const d = simulateDeduction(n, 50000);
  console.log(
    `n=${n}: hueDrop=${d.hueDropPct.toFixed(1)}%, hatDrop=${d.hatDropPct.toFixed(1)}% | ` +
    `Someone-self-IDs=${d.someoneSelfIdsPct.toFixed(1)}% | ` +
    `RandWitness-self-IDs=${d.randomWitnessSelfIdsPct.toFixed(1)}% (given hue: ${d.givenHueWitnessSelfIdsPct.toFixed(1)}%, hat: ${d.givenHatWitnessSelfIdsPct.toFixed(1)}%) | ` +
    `Alibi(1/2/3)=${d.alibi1IdsPct.toFixed(1)}/${d.alibi2IdsPct.toFixed(1)}/${d.alibi3IdsPct.toFixed(1)}% | ` +
    `2-culprit falseFrame=${d.twoCulpritsFalseFramePct.toFixed(1)}% (trueHit=${d.twoCulpritsTrueHitPct.toFixed(1)}%)`
  );
}

console.log("\n=== PART 4: ISOLATED & COMBINED REPAIRS VERIFICATION (BEFORE vs AFTER) ===");
const R1 = { evilTrustNoShield: true };
const R2 = { pileOnIsAlone: true };
const R3 = { unfinishedMistrustCounts: true };
const R_ALL = { evilTrustNoShield: true, pileOnIsAlone: true, unfinishedMistrustCounts: true };

for (const [label, strat, n, fixedK, opt] of [
  ["[R1] Conv trust each other (n=4, k=2)", "converted_trust_each_other", 4, 2, R1],
  ["[R1] Conv trust each other (n=6, k=3)", "converted_trust_each_other", 6, 3, R1],
  ["[R1] Conv trust each other (n=8, k=4)", "converted_trust_each_other", 8, 4, R1],
  ["[R1] Normal play (n=6)", "normal", 6, undefined, R1],
  ["[R2] Say aloud pile-on (n=6)", "say_aloud", 6, undefined, R2],
  ["[R2] Say aloud pile-on (n=8)", "say_aloud", 8, undefined, R2],
  ["[R2] Normal play (n=6)", "normal", 6, undefined, R2],
  ["[R3] 2p normal (k=1)", "normal", 2, 1, R3],
  ["[ALL] Normal play (n=4)", "normal", 4, undefined, R_ALL],
  ["[ALL] Normal play (n=6)", "normal", 6, undefined, R_ALL],
  ["[ALL] Normal play (n=8)", "normal", 8, undefined, R_ALL],
  ["[ALL] Conv trust each other (n=4, k=2)", "converted_trust_each_other", 4, 2, R_ALL],
  ["[ALL] Conv trust each other (n=6, k=3)", "converted_trust_each_other", 6, 3, R_ALL],
  ["[ALL] Say aloud pile-on (n=6)", "say_aloud", 6, undefined, R_ALL],
]) {
  const before = simulateStrategy(n, strat, TRIALS, 8000 + n, fixedK !== undefined ? { fixedK } : {});
  const after = simulateStrategy(n, strat, TRIALS, 8000 + n, Object.assign(fixedK !== undefined ? { fixedK } : {}, opt));
  console.log(
    `${label.padEnd(38)} | Before: H=${before.humanPct.toFixed(1)}% / C=${before.evilPct.toFixed(1)}% ` +
    `| After: H=${after.humanPct.toFixed(1)}% / C=${after.evilPct.toFixed(1)}%`
  );
}
const r2Before = resolveGate(2, [false, true], [false, true], [{ target: 1, trust: false }, { target: 0, trust: true }]);
const r2After = resolveGate(2, [false, true], [false, true], [{ target: 1, trust: false }, { target: 0, trust: true }], R3);
console.log(
  `[R3] 2p Exact (unfinished H -> C)      | Before: H=${100*r2Before.passProb[0]}% / C=${100*r2Before.passProb[1]}% (${r2Before.outcomes[1]}) ` +
  `| After: H=${100*r2After.passProb[0]}% / C=${100*r2After.passProb[1]}% (${r2After.outcomes[1]})`
);
