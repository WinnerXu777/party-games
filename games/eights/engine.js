/* Crazy Eights Plus: rules engine. Contract: games/eights/BRIEF.md. Pure functions, no DOM.
   Match the top card by suit or rank, play an Eight to name any suit. House cards: 2 makes the next player draw 2 (2s stack), Queen skips, Ace reverses.
   Rounds are won by emptying your hand and score the points left in the others' hands; first to the target wins the game. */
(function (root) {
"use strict";

const SUITS = ["hearts", "diamonds", "clubs", "spades"], RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const value = c => (c.rank === "8" ? 50 : "JQK".includes(c.rank) ? 10 : c.rank === "A" ? 1 : +c.rank);
const effSuit = s => (s.chosenSuit ? s.chosenSuit : s.discard[s.discard.length - 1].suit);
const topCard = s => s.discard[s.discard.length - 1];

function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const freshDeck = () => { const d = []; SUITS.forEach(suit => RANKS.forEach(rank => d.push({ rank, suit }))); return d; };
const step = (s, from, k) => ((from + s.direction * k) % s.n + s.n * 4) % s.n;

function isLegal(s, card) {
  if (s.penalty > 0) return s.options.houseCards && card.rank === "2";
  if (card.rank === "8") return true;
  const t = topCard(s);
  return card.suit === effSuit(s) || (!s.chosenSuit && card.rank === t.rank);
}
const legalIdx = (s, p) => s.hands[p].map((c, i) => (isLegal(s, c) ? i : -1)).filter(i => i >= 0);

function deal(s, rng, dealer) {
  const n = s.n, per = n >= 5 ? 5 : 7;
  let deck = shuffle(freshDeck(), rng); const hands = Array.from({ length: n }, () => []);
  for (let k = 0; k < per; k++) for (let p = 0; p < n; p++) hands[p].push(deck.pop());
  const plain = c => c.rank !== "8" && !(s.options.houseCards && "2QA".includes(c.rank));
  let start = deck.pop(); while (!plain(start)) { deck.unshift(start); start = deck.pop(); }
  return Object.assign({}, s, { deck, hands, discard: [start], chosenSuit: null, penalty: 0, drawn: false, direction: 1, dealer, turn: (dealer + 1) % n, phase: "playing", roundWinner: null, pending: null });
}

function newGame(config, rng) {
  const n = Math.max(2, Math.min(6, config.players | 0 || 2)), o = Object.assign({ houseCards: true, drawUntilPlayable: true, targetScore: 100 }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const base = { n, names, options: { houseCards: o.houseCards !== false && o.houseCards !== "false", drawUntilPlayable: o.drawUntilPlayable !== false && o.drawUntilPlayable !== "false", targetScore: [1, 50, 100, 150, 200].includes(+o.targetScore) ? +o.targetScore : 100 },     // 1 is a single round: any round winner scores at least 1
    scores: Array(n).fill(0), winner: null, round: 1 };
  return deal(base, rng, 0);
}

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const playing = s.phase === "playing";
  const v = {
    id: "eights", phase: s.phase, me: p, turn: s.turn, names: s.names.slice(), options: clone(s.options),
    handCounts: s.hands.map(h => h.length), top: clone(topCard(s)), chosenSuit: s.chosenSuit, drawPile: s.deck.length, direction: s.direction, penaltyPending: s.penalty,
    legal: playing && mine && p === s.turn ? legalIdx(s, p) : [], scores: s.scores.slice(), round: s.round,
    canDraw: playing && mine && p === s.turn && canDraw(s, p), canPass: playing && mine && p === s.turn && canPass(s, p)
  };
  if (mine) v.hand = clone(s.hands[p]);
  if (s.phase === "roundOver" || s.phase === "over") v.roundWinner = s.roundWinner;
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

const pileEmpty = s => s.deck.length + s.discard.length - 1 <= 0;
const stuck = (s, p) => legalIdx(s, p).length === 0 && pileEmpty(s);
function canDraw(s, p) { return s.phase === "playing" && p === s.turn && (s.penalty > 0 || (legalIdx(s, p).length === 0 && !pileEmpty(s) && (s.options.drawUntilPlayable || !s.drawn))); }
function canPass(s, p) { return s.phase === "playing" && p === s.turn && s.penalty === 0 && (stuck(s, p) || (!s.options.drawUntilPlayable && s.drawn)); }

function actions(s, p) {
  const out = [];
  if (s.phase === "roundOver") return [{ type: "next" }];
  if (p !== s.turn) return out;
  if (s.phase === "suitPick") { SUITS.forEach(suit => out.push({ type: "play", cardIndex: 0, suit })); return out; }
  if (s.phase !== "playing") return out;
  legalIdx(s, p).forEach(i => { if (s.hands[p][i].rank === "8") SUITS.forEach(suit => out.push({ type: "play", cardIndex: i, suit })); else out.push({ type: "play", cardIndex: i }); });
  if (canDraw(s, p)) out.push({ type: "draw" });
  if (canPass(s, p)) out.push({ type: "pass" });
  if (!out.length) out.push({ type: "pass" });                                                            // stuck (no cards anywhere): the turn must be able to move on
  return out;
}

function takeCards(s, p, k, rng, events) {
  let got = 0;
  while (got < k) {
    if (!s.deck.length) {
      if (s.discard.length <= 1) break;
      const keep = s.discard.pop(); s.deck = shuffle(s.discard, rng); s.discard = [keep];
    }
    s.hands[p].push(s.deck.pop()); got++;
  }
  return got;
}

function endRound(s, w, events) {
  const pts = s.hands.reduce((a, h, i) => a + (i === w ? 0 : h.reduce((x, c) => x + value(c), 0)), 0);
  s.scores[w] += pts; s.roundWinner = w; s.turn = w; events.push({ type: "roundOver", winner: w, points: pts });
  if (s.scores[w] >= s.options.targetScore) { const best = Math.max(...s.scores); s.winner = s.scores.indexOf(best); s.phase = "over"; events.push({ type: "gameOver", winner: s.winner }); }
  else s.phase = "roundOver";
}

function afterPlay(s, p, card, events) {                      // the card is on the pile: apply its effect and pass the turn
  if (s.hands[p].length === 0) { endRound(s, p, events); return; }
  s.phase = "playing"; s.drawn = false;
  const house = s.options.houseCards;
  if (house && card.rank === "2") { s.penalty += 2; s.turn = step(s, p, 1); }
  else if (house && card.rank === "Q") { const sk = step(s, p, 1); events.push({ type: "skipped", player: sk }); s.turn = step(s, p, 2); }
  else if (house && card.rank === "A") {
    s.direction *= -1; events.push({ type: "reversed" });
    if (s.n === 2) { events.push({ type: "skipped", player: step(s, p, 1) }); s.turn = p; } else s.turn = step(s, p, 1);
  } else s.turn = step(s, p, 1);
}

function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "roundOver") {
    if (a.type !== "next") throw new Error("Deal the next round.");
    const d = deal(s, rng, (s.dealer + 1) % s.n); d.round = s.round + 1; events.push({ type: "dealt" }); return { state: d, events };
  }
  if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
  if (s.phase === "suitPick") {
    if (a.type !== "play" || !SUITS.includes(a.suit)) throw new Error("Choose a suit for the Eight.");
    s.chosenSuit = a.suit; events.push({ type: "suitChosen", suit: a.suit }); afterPlay(s, p, topCard(s), events); return { state: s, events };
  }
  if (a.type === "play") {
    const i = a.cardIndex, hand = s.hands[p];
    if (!Number.isInteger(i) || i < 0 || i >= hand.length) throw new Error("Pick a card from your hand.");
    const card = hand[i];
    if (!isLegal(s, card)) throw new Error(s.penalty > 0 ? "Play a 2 to pass the penalty on, or draw " + s.penalty + "." : "That card does not match " + (s.chosenSuit || topCard(s).suit) + " or " + topCard(s).rank + ".");
    if (card.rank === "8" && a.suit != null && !SUITS.includes(a.suit)) throw new Error("Choose a suit for the Eight.");
    hand.splice(i, 1); s.discard.push(card); s.chosenSuit = null; events.push({ type: "played", player: p, card });
    if (card.rank === "8") {
      if (hand.length === 0) { endRound(s, p, events); return { state: s, events }; }
      if (a.suit == null) { s.phase = "suitPick"; return { state: s, events }; }
      s.chosenSuit = a.suit; events.push({ type: "suitChosen", suit: a.suit });
    }
    afterPlay(s, p, card, events); return { state: s, events };
  }
  if (a.type === "draw") {
    if (s.penalty > 0) {
      const k = takeCards(s, p, s.penalty, rng, events); events.push({ type: "drew", player: p, n: k }); s.penalty = 0; s.drawn = false; s.turn = step(s, p, 1); return { state: s, events };
    }
    if (legalIdx(s, p).length) throw new Error("You have a card you can play.");
    if (!s.options.drawUntilPlayable && s.drawn) throw new Error("You already drew. Play the card or pass.");
    let k = 0;
    if (s.options.drawUntilPlayable) { do { if (!takeCards(s, p, 1, rng, events)) break; k++; } while (!legalIdx(s, p).length); }
    else k = takeCards(s, p, 1, rng, events);
    if (!k) throw new Error("There are no cards left to draw. Pass your turn.");
    events.push({ type: "drew", player: p, n: k }); s.drawn = true;
    if (s.options.drawUntilPlayable && !legalIdx(s, p).length) { s.drawn = false; s.turn = step(s, p, 1); }          // drew the whole pile and still cannot play
    return { state: s, events };
  }
  if (a.type === "pass") {
    if (s.penalty > 0) throw new Error("Draw the penalty cards or play a 2.");
    if (!canPass(s, p)) throw new Error(legalIdx(s, p).length ? "You have a card you can play." : "Draw a card first.");
    s.drawn = false; s.turn = step(s, p, 1); return { state: s, events };
  }
  throw new Error("Choose a move.");
}

const waitingOn = s => (s.phase === "over" ? [] : [s.turn]);
function autoplay(s, p) { const a = actions(s, p)[0]; return a || null; }

/* ---------------- computer players ----------------
   easy: any legal card, a random suit. medium: dump the heaviest card first, hold Eights back, name the suit it holds most of.
   hard: also hits the next player with a 2, skip or reverse when they are close to going out, and keeps cards of matching suits to stay flexible. */
function botDecide(v, level, mem, rng) {
  const pick = a => a[Math.floor(rnd(rng) * a.length)], hand = v.hand || [], legal = v.legal || [];
  if (v.phase === "roundOver") return { type: "next" };
  const bestSuit = exclude => {
    const cnt = {}; SUITS.forEach(x => (cnt[x] = 0)); hand.forEach((c, i) => { if (i !== exclude && c.rank !== "8") cnt[c.suit]++; });
    const top = Math.max(...Object.values(cnt)); return top === 0 ? pick(SUITS) : pick(SUITS.filter(x => cnt[x] === top));
  };
  if (v.phase === "suitPick") return { type: "play", cardIndex: 0, suit: bestSuit(-1) };
  if (!legal.length) return v.canDraw ? { type: "draw" } : { type: "pass" };
  const make = i => (hand[i].rank === "8" ? { type: "play", cardIndex: i, suit: level === "easy" ? pick(SUITS) : bestSuit(i) } : { type: "play", cardIndex: i });
  if (level === "easy") return make(pick(legal));
  const nextP = (((v.me + v.direction) % v.handCounts.length) + v.handCounts.length) % v.handCounts.length, threat = v.handCounts[nextP] <= 2;
  const house = v.options && v.options.houseCards;
  const suitCount = {}; hand.forEach(c => (suitCount[c.suit] = (suitCount[c.suit] || 0) + 1));
  const score = i => {
    const c = hand[i]; let sc = c.rank === "8" ? -100 : value(c);
    if (level === "hard") {
      if (house && "2QA".includes(c.rank) && threat) sc += 200;
      if (house && c.rank === "2" && v.penaltyPending > 0) sc += 80;
      if (c.rank !== "8") sc += (suitCount[c.suit] || 0) * 0.5;
      if (c.rank === "8" && hand.length <= 2) sc += 300;
    } else if (c.rank === "8" && hand.length <= 2) sc += 300;
    return sc;
  };
  return make(legal.slice().sort((x, y) => score(y) - score(x))[0]);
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
  ev.forEach(e => {
    if (e.type === "played" && e.card.rank === "8") add(e.player, "eights");
    if (e.type === "drew") add(e.player, "drew", e.n);
    if (e.type === "roundOver") { add(e.winner, "rounds"); most(e.winner, "haul", e.points); }
  });
}
function awards(s) {
  const z = prizes(s);
  z.top("haul", 20, "Big haul", "Scored {n} points in one round");
  z.top("eights", 2, "Crazy for eights", "Played {n} eights");
  z.top("rounds", 2, "Empty hands", "Went out first {n} times");
  z.top("drew", 6, "Card collector", "Drew {n} cards from the deck");
  return z.out;
}
const autoNext = s => (s.phase === "roundOver" ? { key: "deal" + (s.round || 0) + ":" + s.scores.join(), seat: s.turn, action: { type: "next" }, after: 1800 } : null);

const GameEngine = {
  id: "eights", minPlayers: 2, maxPlayers: 6,
  newGame, view, actions, act: counted, awards, autoNext, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scores;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["houseCards", "drawUntilPlayable", "targetScore"],
  botLevels: ["easy", "medium", "hard"], botDecide,
  botMove(state, p) { return botDecide(view(state, p), "medium", {}, null); }
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
