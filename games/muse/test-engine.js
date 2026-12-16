/* Rules, privacy, scoring, clocks and computer-player tests for Muse. Run: node games/muse/test-engine.js */
"use strict";
const assert = require("assert");
const E = require("./engine.js");
const CARDS = require("./content/cards.js");
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const J = x => JSON.stringify(x);
const names = n => Array.from({ length: n }, (_, i) => "P" + (i + 1));
const fresh = (n, seed, options) => E.newGame({ players: n, names: names(n), options: options || {} }, mulberry(seed || 1));
const act = (s, p, a) => E.act(s, p, a).state;
const others = s => Array.from({ length: s.n }, (_, i) => i).filter(i => i !== s.teller);

/* the picture deck */
{
  assert(CARDS.length >= 84, "at least 84 pictures");
  assert.strictEqual(new Set(CARDS.map(c => c.id)).size, CARDS.length, "unique ids");
  CARDS.forEach(c => { assert(/^c\d{3}$/.test(c.id)); assert(c.title && c.scene, c.id + " needs a title and a scene"); assert.strictEqual(c.tags.length, 3, c.id + " has three tags"); });
}

/* setup */
for (const n of [3, 5, 8]) {
  const s = fresh(n, n);
  assert.strictEqual(s.hands.length, n);
  s.hands.forEach(h => assert.strictEqual(h.length, 6, "six pictures each"));
  const all = s.hands.flat().concat(s.deck);
  assert.strictEqual(new Set(all).size, all.length, "no picture is dealt twice");
  assert.strictEqual(all.length, CARDS.length);
  assert.strictEqual(s.totalRounds, n, "one turn as Storyteller each");
  assert.strictEqual(fresh(n, 3, { laps: 2 }).totalRounds, 2 * n, "laps: 2 doubles the game");
  assert.strictEqual(fresh(n, 3, { laps: 9 }).options.laps, 1, "an unknown option falls back");
}
assert.strictEqual(E.newGame({ players: 2 }, mulberry(1)).n, 3, "fewer than 3 players is raised to 3");

/* the Storyteller's move */
{
  const s = fresh(4, 2), t = s.teller, card = s.hands[t][0], other = others(s)[0];
  assert.throws(() => act(s, other, { type: "clue", card: s.hands[other][0], text: "x" }), /Waiting for/);
  assert.throws(() => act(s, t, { type: "clue", card, text: "   " }), /short clue/);
  assert.throws(() => act(s, t, { type: "clue", card: "c999", text: "hello" }), /not in your hand/);
  assert.throws(() => act(s, t, { type: "clue", card: s.hands[other][0], text: "hello" }), /not in your hand/);
  const long = act(s, t, { type: "clue", card, text: "  " + "w".repeat(100) + "  " });
  assert.strictEqual(long.clue.length, 60, "a clue is cut to 60 characters and trimmed");
  const ok = act(s, t, { type: "clue", card, text: "  a  quiet   sea " });
  assert.strictEqual(ok.clue, "a quiet sea", "spaces are tidied");
  assert.strictEqual(ok.phase, "play"); assert(!ok.hands[t].includes(card), "the picture leaves the hand");
  assert.throws(() => act(ok, t, { type: "clue", card: ok.hands[t][0], text: "again" }), /already given/);
}

/* what each phone may see */
{
  let s = fresh(4, 5); const t = s.teller, card = s.hands[t][0];
  const secretIn = (v, c) => J(v).includes(c);
  s = act(s, t, { type: "clue", card, text: "dawn" });
  others(s).forEach(i => { assert(!secretIn(E.view(s, i), card) || s.hands[i].includes(card), "nobody else sees the Storyteller's picture"); });
  assert(!secretIn(E.view(s, null), card), "a spectator does not see it either");
  assert.strictEqual(E.view(s, null).hand, null);
  const mine = E.view(s, others(s)[0]).hand;
  assert.deepStrictEqual(mine, s.hands[others(s)[0]], "a player sees their own hand");
  others(s).forEach(i => { s = act(s, i, { type: "play", card: s.hands[i][0] }); });
  assert.strictEqual(s.phase, "vote");
  const v = E.view(s, others(s)[0]);
  assert.strictEqual(v.table.length, 4, "every picture is on the table");
  assert.strictEqual(v.result, null, "owners are not shown while voting");
  ["played", "votes", "tellerCard"].forEach(k => assert(!(k in v), "the view has no " + k));
  assert.strictEqual(v.myCard, s.played[others(s)[0]], "you know which one is yours");
  assert.throws(() => act(s, others(s)[0], { type: "vote", card: v.myCard }), /own picture/);
  assert.throws(() => act(s, t, { type: "vote", card: v.table[0] }), /does not vote/);
  assert.throws(() => act(s, others(s)[0], { type: "vote", card: "c999" }), /on the table/);
}

/* scoring: drive a whole round with chosen votes */
function playRound(n, plan, seed) {
  let s = fresh(n, seed || 7); const t = s.teller, tc = s.hands[t][0];
  s = act(s, t, { type: "clue", card: tc, text: "sea" });
  others(s).forEach(i => { s = act(s, i, { type: "play", card: s.hands[i][0] }); });
  const owner = q => s.played[q];
  others(s).forEach((i, k) => { const target = plan(i, k, others(s), t); if (target !== null) s = act(s, i, { type: "vote", card: owner(target) }); });
  if (s.phase === "vote") s = E.act(s, null, { type: "timeUp" }).state;
  return { s, t };
}
{
  const r = playRound(4, (i, k, os, t) => t);                      // everyone finds it
  assert.strictEqual(r.s.lastResult.outcome, "all");
  assert.strictEqual(r.s.scores[r.t], 0, "all found: the Storyteller scores nothing");
  others(r.s).forEach(i => assert.strictEqual(r.s.scores[i], 2, "all found: the others get 2"));
}
{
  const r = playRound(5, (i, k, os, t) => os[(k + 1) % os.length]);   // nobody finds it; each votes for the next player's picture
  assert.strictEqual(r.s.lastResult.outcome, "none");
  assert.strictEqual(r.s.scores[r.t], 0);
  others(r.s).forEach(i => assert.strictEqual(r.s.scores[i], 2 + 1, "nobody found it: 2, plus 1 for the vote on their own picture"));
}
{
  const r = playRound(5, (i, k, os, t) => k === 0 ? t : os[0] === i ? os[1] : os[0]);   // one finds it, the rest all pile on one decoy
  const f = others(r.s);
  assert.strictEqual(r.s.lastResult.outcome, "mixed");
  assert.strictEqual(r.s.scores[r.t], 3, "found by some: the Storyteller gets 3");
  assert.strictEqual(r.s.scores[f[0]], 3 + 3, "the one who found it gets 3, plus 1 for each of the 3 votes on their own picture");
  f.slice(1).forEach(i => assert.strictEqual(r.s.scores[i], 0, "voted for a decoy and was not voted for: nothing"));
}
{
  /* the bonus for fooling people is capped at 3 */
  let s = fresh(6, 11); const t = s.teller, tc = s.hands[t][0], os = others(s), star = os[0];
  s = act(s, t, { type: "clue", card: tc, text: "x" });
  os.forEach(i => { s = act(s, i, { type: "play", card: s.hands[i][0] }); });
  os.slice(1).forEach(i => { s = act(s, i, { type: "vote", card: s.played[star] }); });    // 4 votes on one decoy
  s = act(s, star, { type: "vote", card: s.played[t] });
  assert.strictEqual(s.phase, "reveal");
  assert.strictEqual(s.lastResult.outcome, "mixed");
  assert.strictEqual(s.lastResult.delta[star], 3 + 3, "the finder gets 3 and the bonus stops at 3 even with 4 votes");
  assert.strictEqual(s.lastResult.delta[t], 3);
}
{
  const r = playRound(3, () => null);                               // nobody votes
  assert.strictEqual(r.s.lastResult.outcome, "nobody");
  assert(r.s.scores.every(x => x === 0), "no votes: no points");
}

/* the clock */
{
  let s = fresh(4, 9);
  const keys = new Set();
  assert.strictEqual(E.deadline(s).action.type, "timeUp"); keys.add(E.deadline(s).key);
  assert.throws(() => E.act(s, 1, { type: "timeUp" }), /round clock/);
  s = E.act(s, null, { type: "timeUp" }).state;                      // the Storyteller did not answer: a picture and a one-word clue are chosen
  assert.strictEqual(s.phase, "play"); assert(s.clue && s.clue.length > 0); keys.add(E.deadline(s).key);
  s = E.act(s, null, { type: "timeUp" }).state;                      // nobody chose: everyone gets a random picture
  assert.strictEqual(s.phase, "vote"); assert(s.played.every(c => c !== null)); keys.add(E.deadline(s).key);
  s = E.act(s, null, { type: "timeUp" }).state;
  assert.strictEqual(s.phase, "reveal"); assert.strictEqual(E.deadline(s), null);
  assert.strictEqual(keys.size, 3, "the clock key changes with every phase");
  const r = E.act(s, 0, { type: "next" }).state;
  assert.notStrictEqual(E.deadline(r).key, [...keys][0], "and with every round");
  assert.throws(() => E.act(s, 1, { type: "next" }), /Waiting for/);
}

/* a whole game: pictures are never lost or doubled, hands refill, the game ends, the ranking is valid */
for (const [n, laps] of [[3, 1], [4, 2], [8, 1]]) {
  const rng = mulberry(n * 10 + laps);
  let s = fresh(n, n + laps, { laps }), rounds = 0;
  while (!E.isOver(s)) {
    const w = E.waitingOn(s); assert(w.length, "someone is always waited on");
    const p = w[Math.floor(rng() * w.length)], a = E.botDecide(E.view(s, p), ["easy", "medium", "hard"][rounds % 3], {}, rng);
    const before = J(s); s = E.act(s, p, a).state; assert.notStrictEqual(J(s), before, "every move changes the state");
    if (s.phase === "clue" && s.round > rounds) {
      rounds = s.round;
      s.hands.forEach(h => assert.strictEqual(h.length, 6, "hands are topped up to six"));
      const everything = s.deck.concat(s.discard, s.hands.flat());
      assert.strictEqual(everything.length, CARDS.length, "no picture is lost or doubled");
      assert.strictEqual(new Set(everything).size, CARDS.length);
    }
  }
  assert.strictEqual(s.round, n * laps);
  const groups = E.ranking(s);
  assert.strictEqual(groups.flat().length, n); assert.strictEqual(new Set(groups.flat()).size, n);
  groups.slice(1).forEach((g, i) => assert(s.scores[g[0]] < s.scores[groups[i][0]], "groups are best first and ties are shared"));
  s.winners.forEach(w => assert(groups[0].includes(w)));
}

/* the deck survives running out: a long game reshuffles the discards */
{
  const rng = mulberry(77); let s = fresh(8, 3, { laps: 2 }), reshuffled = false;
  while (!E.isOver(s)) { const before = s.deck.length; const p = E.waitingOn(s)[0]; s = E.act(s, p, E.autoplay(s, p, rng)).state; if (s.deck.length > before + 10) reshuffled = true; }
  assert(reshuffled, "a 16-round game with 8 players runs through the deck and reshuffles it");
}

/* computer players: they match a clue to a picture's tags, and an easy one is worse than a hard one */
{
  let hardWins = 0, easyWins = 0;
  const rng = mulberry(5);
  for (let g = 0; g < 200; g++) {
    const s = fresh(4, 100 + g), t = s.teller, o = others(s)[0];
    const card = s.hands[o][0], tag = CARDS.find(c => c.id === card).tags[0];
    const v = { n: 4, phase: "vote", clue: tag, hand: s.hands[o], table: [card].concat(s.hands[t].slice(0, 3)), myCard: s.hands[o][1] || "c999", me: o };
    v.table = v.table.filter(c => c !== v.myCard);
    if (E.botDecide(v, "hard", {}, rng).card === card) hardWins++;
    if (E.botDecide(v, "easy", {}, rng).card === card) easyWins++;
  }
  assert(hardWins > easyWins + 20, "a hard computer finds the picture more often than an easy one (" + hardWins + " vs " + easyWins + ")");
  const v = E.view(fresh(4, 1), fresh(4, 1).teller);
  const a = E.botDecide(v, "medium", {}, rng);
  assert.strictEqual(a.type, "clue"); assert(v.hand.includes(a.card)); assert(a.text.length > 0);
}

console.log("muse tests ok");
