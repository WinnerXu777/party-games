/* Bluff Cards: rules engine. Contract: games/bluff/BRIEF.md. Pure functions, no DOM, no Math.random.
   Play 1 to maxPlay cards face down and claim their rank. The next player plays cards of the same rank (or one rank up with rankClimb),
   or calls Bluff. A wrong claim takes the pile; a wrong call takes the pile. Play your last card and the next player either calls you
   (and finds you honest, or not) or plays on: if they play on, you win. The page shows this as "last card: call it or they win". */
(function (root) {
"use strict";

const SUITS = ["hearts", "diamonds", "clubs", "spades"], RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const sortHand = h => h.sort((a, b) => RANKS.indexOf(a.rank) - RANKS.indexOf(b.rank) || SUITS.indexOf(a.suit) - SUITS.indexOf(b.suit));
const nextRank = r => RANKS[(RANKS.indexOf(r) + 1) % RANKS.length];

function newGame(config, rng) {
  const n = Math.max(3, Math.min(8, config.players | 0 || 3)), o = Object.assign({ rankClimb: false, maxPlay: 4 }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const deck = []; SUITS.forEach(suit => RANKS.forEach(rank => deck.push({ rank, suit })));
  const hands = Array.from({ length: n }, () => []); shuffle(deck, rng).forEach((c, i) => hands[i % n].push(c)); hands.forEach(sortHand);
  return { n, names, options: { rankClimb: o.rankClimb === true || o.rankClimb === "true", maxPlay: [1, 2, 3, 4].includes(+o.maxPlay) ? +o.maxPlay : 4 },
    hands, pile: [], claim: null, last: null, turn: 0, phase: "playing", lastReveal: null, winner: null };
}

function view(s, p) {
  const v = {
    id: "bluff", phase: s.phase, me: p, turn: s.turn, names: s.names.slice(), options: clone(s.options),
    handCounts: s.hands.map(h => h.length), pileSize: s.pile.length, claim: null
  };
  if (s.claim) { v.claim = { by: s.claim.by, rank: s.claim.rank, count: s.claim.count }; if (s.phase === "playing" && s.hands[s.claim.by].length === 0) v.claim.lastCard = true; }
  if (p != null && p >= 0 && p < s.n) v.hand = clone(s.hands[p]);
  if (s.lastReveal && (s.phase === "reveal" || s.phase === "over")) v.lastReveal = clone(s.lastReveal);
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function allowedRanks(s) { if (!s.claim) return RANKS.slice(); return s.options.rankClimb ? [s.claim.rank, nextRank(s.claim.rank)] : [s.claim.rank]; }

function actions(s, p) {                       // samples: every single card under every allowed rank, plus the call (multi-card plays are legal too)
  if (s.phase === "reveal") return [{ type: "next" }];
  if (s.phase !== "playing" || p !== s.turn) return [];
  const out = []; if (s.claim) out.push({ type: "bluff" });
  s.hands[p].forEach((c, i) => allowedRanks(s).forEach(rank => out.push({ type: "play", cards: [i], rank })));
  return out;
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "reveal") {
    if (a.type !== "next") throw new Error("Continue to the next hand.");
    if (s.winner != null) { s.phase = "over"; events.push({ type: "gameOver", winner: s.winner }); return { state: s, events }; }
    s.phase = "playing"; s.claim = null; s.last = null; s.pile = []; s.lastReveal = null; return { state: s, events };
  }
  if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
  const finishedBy = s.claim && s.hands[s.claim.by].length === 0 ? s.claim.by : null;
  if (a.type === "bluff") {
    if (!s.claim) throw new Error("There is nothing to call yet. Play some cards first.");
    const acc = s.claim.by, truthful = s.last.cards.every(c => c.rank === s.claim.rank), taker = truthful ? p : acc;
    events.push({ type: "bluffCalled", by: p }, { type: "revealed", cards: clone(s.last.cards), truthful }, { type: "tookPile", player: taker, size: s.pile.length });
    s.hands[taker] = sortHand(s.hands[taker].concat(s.pile)); s.pile = [];
    s.lastReveal = { cards: clone(s.last.cards), truthful, taker };
    if (truthful && finishedBy === acc) s.winner = acc;                 // honest last card
    s.turn = taker; s.phase = "reveal"; return { state: s, events };
  }
  if (a.type !== "play") throw new Error("Choose a move.");
  const cards = a.cards;
  if (!Array.isArray(cards) || !cards.length) throw new Error("Pick at least one card to play.");
  if (cards.length > s.options.maxPlay) throw new Error("You can play at most " + s.options.maxPlay + " cards at a time.");
  if (new Set(cards).size !== cards.length || cards.some(i => !Number.isInteger(i) || i < 0 || i >= s.hands[p].length)) throw new Error("Pick cards from your own hand.");
  if (!RANKS.includes(a.rank)) throw new Error("Claim a rank, from 2 to Ace.");
  if (s.claim && !allowedRanks(s).includes(a.rank)) throw new Error(s.options.rankClimb ? "Claim " + s.claim.rank + " or " + nextRank(s.claim.rank) + ", or call Bluff." : "You must claim " + s.claim.rank + "s, or call Bluff.");
  if (finishedBy != null) { s.winner = finishedBy; s.phase = "over"; events.push({ type: "gameOver", winner: finishedBy }); return { state: s, events }; }     // they let the last card stand
  const played = cards.slice().sort((x, y) => y - x).map(i => s.hands[p].splice(i, 1)[0]).reverse();
  s.pile = s.pile.concat(played); s.last = { by: p, cards: played, rank: a.rank }; s.claim = { by: p, rank: a.rank, count: played.length };
  events.push({ type: "played", player: p, count: played.length, rank: a.rank });
  s.turn = (p + 1) % s.n; return { state: s, events };
}

const waitingOn = s => (s.phase === "over" ? [] : [s.turn]);
function autoplay(s, p) {
  if (s.phase === "reveal") return { type: "next" };
  if (s.claim && s.hands[s.claim.by].length === 0) return { type: "bluff" };
  const rank = s.claim ? s.claim.rank : s.hands[p][0].rank, idx = s.hands[p].findIndex(c => c.rank === rank);
  return { type: "play", cards: [idx >= 0 ? idx : 0], rank };
}

/* ---------------- computer players ----------------
   A bot knows its own hand, how many cards everyone holds, the claim and the pile size. It reasons with the four copies of every rank:
   a claim that needs more copies than the bot cannot see is a certain lie; otherwise it estimates how likely the claimant really held that many.
   medium calls when the claim looks less than 35% likely; hard also weighs the size of the pile and remembers who has been caught lying. */
const HONEST = [0.1, 0.05, 0.05, 0.05];                 // how often a claim of 1, 2, 3, 4 cards is honest even when luck would not explain it: players hold what they claim
function chanceTrue(v, hand, mem, level) {
  const c = v.claim, mine = hand.filter(x => x.rank === c.rank).length, need = c.count;
  const earlier = v.options.rankClimb ? 0 : Math.max(0, v.pileSize - need);          // cards already claimed as this rank earlier in the round: they use up copies
  const free = Math.max(0, Math.round((4 - mine - earlier * 0.7) * 100) / 100);
  if (need > free) return 0.02;
  const unseen = 52 - hand.length, h = v.handCounts[c.by] + c.count;           // they held their remaining cards plus what they just played
  let hyper = 0; const choose = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
  const fr = Math.floor(free); for (let k = need; k <= fr; k++) hyper += choose(fr, k) * choose(unseen - fr, h - k) / choose(unseen, h);
  let honest = v.pileSize === need ? 0.8 : HONEST[Math.min(3, need - 1)];       // whoever opens a round usually plays what they hold
  if (level === "hard" && mem && mem.seen && mem.seen[c.by] >= 2) honest = Math.max(0.05, Math.min(0.9, honest * 2 * (mem.seen[c.by] - mem.lies[c.by] + 1) / (mem.seen[c.by] + 2)));
  return hyper + (1 - hyper) * honest;
}
const TUNE = { easy: { rate: 0.3, slip: 0.2 }, medium: { rate: 0.6, slip: 0.1 }, hard: { rate: 0.6, slip: 0.05, pileW: 0.004, pileMax: 0.2, bluffK: 1 } };
function botObserve(v, events, level, mem) {
  mem.lies = mem.lies || {}; mem.seen = mem.seen || {};
  (events || []).forEach(e => { if (e.type === "revealed" && v.claim) { const by = v.claim.by; mem.seen[by] = (mem.seen[by] || 0) + 1; if (!e.truthful) mem.lies[by] = (mem.lies[by] || 0) + 1; } });
}
function botDecide(v, level, mem, rng) {
  const hand = v.hand || [], pick = a => a[Math.floor(rnd(rng) * a.length)], maxPlay = v.options.maxPlay;
  if (v.phase === "reveal") return { type: "next" };
  mem = mem || {}; const c = v.claim;
  if (rnd(rng) < TUNE[level].slip) {                                                     // a slip: a random sensible move; it also breaks endless cycles of the same cards
    if (c && !c.lastCard && rnd(rng) < 0.5) return { type: "bluff" };
    const mine = c ? hand.filter(x => x.rank === c.rank) : [];
    return c && mine.length && rnd(rng) < 0.5 ? { type: "play", cards: [hand.indexOf(mine[0])], rank: c.rank } : makePlay(v, hand, "easy", rng);
  }
  if (c) {
    if (c.lastCard) return level === "easy" && rnd(rng) < 0.2 ? makePlay(v, hand, level, rng) : { type: "bluff" };
    const pt = chanceTrue(v, hand, mem, level);
    if (pt <= 0.02) return { type: "bluff" };
    let rate = TUNE[level].rate;                                                                   // call with probability (1 - chance it is true) x rate, so bluffs sometimes survive and cards drain
    if (level === "hard") rate += Math.min(TUNE.hard.pileMax, v.pileSize * TUNE.hard.pileW);        // a big pile is worth more to whoever wins the call
    if (rnd(rng) < (1 - pt) * rate) return { type: "bluff" };
  }
  return makePlay(v, hand, level, rng);
}
function makePlay(v, hand, level, rng) {
  const pick = a => a[Math.floor(rnd(rng) * a.length)], maxPlay = v.options.maxPlay, c = v.claim;
  const byRank = {}; hand.forEach((x, i) => (byRank[x.rank] = byRank[x.rank] || []).push(i));
  const allowed = c ? (v.options.rankClimb ? [c.rank, nextRank(c.rank)] : [c.rank]) : RANKS.slice();
  const holds = allowed.filter(r => byRank[r]);
  if (level === "easy") {
    if (holds.length && rnd(rng) < 0.7) { const r = pick(holds); return { type: "play", cards: byRank[r].slice(0, maxPlay), rank: r }; }
    return { type: "play", cards: [Math.floor(rnd(rng) * hand.length)], rank: pick(allowed) };
  }
  if (holds.length) { const r = holds.sort((x, y) => byRank[y].length - byRank[x].length)[0]; return { type: "play", cards: byRank[r].slice(0, maxPlay), rank: r }; }
  // bluff: dump the cards we hold the most of elsewhere (they are the least useful), one or two at a time; hard bluffs small to look believable
  const rank = c ? c.rank : allowed[0], order = hand.map((x, i) => i).sort((a, b) => byRank[hand[b].rank].length - byRank[hand[a].rank].length || RANKS.indexOf(hand[a].rank) - RANKS.indexOf(hand[b].rank));
  const k = level === "hard" ? Math.min(TUNE.hard.bluffK, hand.length) : Math.min(maxPlay, 1 + (rnd(rng) < 0.4 ? 1 : 0), hand.length);
  const r = c && v.options.rankClimb ? pick(allowed) : rank;
  return { type: "play", cards: order.slice(0, k), rank: r };
}

/* ---------- the ending's small prizes and the pause that moves on by itself (docs/game-contract.md, "Room extras") ----------
   The counters live beside the game in state.stats and never go into a view. A game saved before they existed starts them at nothing. */
function counted(s0, p, a, rng) {
  const r = act(s0, p, a, rng), stats = Array.from({ length: s0.n }, (_, i) => Object.assign({}, (s0.stats || [])[i]));
  const add = (i, k, x) => { if (stats[i]) stats[i][k] = (stats[i][k] || 0) + (x == null ? 1 : x); };
  const most = (i, k, x) => { if (stats[i] && x > (stats[i][k] || 0)) stats[i][k] = x; };
  tally(s0, r.state, p, a, r.events || [], stats, add, most);
  return { state: Object.assign({}, r.state, { stats }), events: r.events };
}
function prizes(s) {
  const st = s.stats || [], out = [];
  return { out, top(key, least, title, detail) { const m = Math.max(0, ...st.map(x => x[key] || 0)); if (m >= least) st.forEach((x, i) => { if ((x[key] || 0) === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); } };
}
function tally(s0, s, p, a, ev, st, add, most) {
  if (a && a.type === "play" && s0.last && !s0.last.cards.every(c => c.rank === s0.last.rank)) add(s0.last.by, "away");     // the lie before this play was let through
  ev.forEach(e => {
    if (e.type === "revealed") { add(p, e.truthful ? "wrong" : "caught"); if (!e.truthful && s0.claim) add(s0.claim.by, "busted"); }
    if (e.type === "tookPile") most(e.player, "pile", e.size);
  });
}
function awards(s) {
  const z = prizes(s);
  z.top("away", 2, "Straight face", "Slipped {n} bluffs past the table");
  z.top("caught", 2, "Lie detector", "Caught {n} bluffs");
  z.top("pile", 6, "Heavy hands", "Picked up {n} cards in one go");
  z.top("busted", 2, "Caught red-handed", "Was caught bluffing {n} times");
  z.top("wrong", 2, "Trust issues", "Called an honest play {n} times");
  return z.out;
}
const autoNext = s => (s.phase === "reveal" ? { key: "call" + ((s.stats || []).reduce((t, x) => t + (x.wrong || 0) + (x.caught || 0), 0)), seat: s.turn, action: { type: "next" }, after: 2800 } : null);

const GameEngine = {
  id: "bluff", minPlayers: 3, maxPlayers: 8,
  newGame, view, actions, act: counted, awards, autoNext, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.hands.map(h => -h.length);                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    const w = s.winner;
    if (w === 0 || w > 0) { out.forEach(g => { const k = g.indexOf(w); if (k >= 0) g.splice(k, 1); }); out.unshift([w]); }
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["rankClimb", "maxPlay"],
  botLevels: ["easy", "medium", "hard"], botDecide, botObserve, TUNE
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
