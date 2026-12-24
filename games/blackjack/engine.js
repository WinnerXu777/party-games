/* Twenty-One (blackjack): rules engine. Contract: games/blackjack/BRIEF.md. Pure functions, no DOM, no Math.random. Play chips only.
   4-deck shoe, dealer stands on every 17, blackjack pays 3 to 2, double on any two cards, split a pair of the same rank once (split aces get one card each).
   Everyone bets at once, then plays in seat order against the dealer. The dealer's hole card is never in an event or view until it is turned over. */
(function (root) {
"use strict";

const SUITS = ["hearts", "diamonds", "clubs", "spades"], RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const newShoe = rng => { const d = []; for (let k = 0; k < 4; k++) SUITS.forEach(suit => RANKS.forEach(rank => d.push({ rank, suit }))); return shuffle(d, rng); };
const val = c => (c.rank === "A" ? 11 : "JQK".includes(c.rank) || c.rank === "10" ? 10 : +c.rank);
function score(cards) { let t = 0, aces = 0; cards.forEach(c => { t += val(c); if (c.rank === "A") aces++; }); while (t > 21 && aces) { t -= 10; aces--; } return { total: t, soft: aces > 0 }; }
const isNatural = h => h.cards.length === 2 && !h.fromSplit && score(h.cards).total === 21;

function draw(s, rng, events) {
  if (!s.shoe.length) { s.shoe = newShoe(rng); events.push({ type: "shuffled" }); }
  return s.shoe.pop();
}

function newGame(config, rng) {
  const n = Math.max(1, Math.min(6, config.players | 0 || 1)), o = Object.assign({ rounds: 10, startingChips: 500, minBet: 10, maxBet: 100 }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const minBet = [5, 10, 20, 25].includes(+o.minBet) ? +o.minBet : 10;
  const opts = { rounds: [5, 10, 15, 20].includes(+o.rounds) ? +o.rounds : 10, startingChips: Math.max(minBet * 10, Math.min(5000, +o.startingChips || 500)), minBet, maxBet: Math.max(minBet, Math.min(1000, +o.maxBet || 100)) };
  const s = { n, names, options: opts, shoe: newShoe(rng), chips: Array(n).fill(opts.startingChips), round: 0, winner: null };
  return startRound(s, rng);
}

function startRound(s, rng) {
  const t = Object.assign({}, s, { round: s.round + 1, phase: "betting", bets: Array(s.n).fill(null), hands: Array.from({ length: s.n }, () => []), dealer: [], results: null, turn: null, activeHand: 0 });
  t.out = t.chips.map(c => c < t.options.minBet);
  if (t.shoe.length < 52) { t.shoe = newShoe(rng); t.reshuffled = true; } else t.reshuffled = false;
  return t;
}

const maxBetFor = (s, p) => Math.min(s.options.maxBet, Math.floor(s.chips[p] / s.options.minBet) * s.options.minBet);
const live = s => Array.from({ length: s.n }, (_, i) => i).filter(i => !s.out[i]);
const activeHandOf = (s, p) => (s.hands[p] || []).findIndex(h => h.state === "active");

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n, dealing = s.phase === "betting";
  const hidden = s.phase === "playing";                                // hole card stays down until the dealer plays
  const v = {
    id: "blackjack", phase: s.phase, round: s.round, rounds: s.options.rounds, me: mine ? p : null, turn: s.phase === "playing" ? s.turn : null, names: s.names.slice(), options: clone(s.options),
    chips: s.chips.slice(), out: s.out.slice(), shoeLeft: s.shoe.length,
    bets: s.bets.map((b, i) => (b == null ? null : dealing && i !== p ? true : b)), ready: s.bets.map(b => b != null),
    hands: s.hands.map(hs => hs.map(h => { const sc = score(h.cards); return { cards: clone(h.cards), bet: h.bet, state: h.state, total: sc.total, soft: sc.soft }; })),
    dealer: s.dealer.length ? (hidden ? { cards: [clone(s.dealer[0]), null], hidden: true } : (() => { const sc = score(s.dealer); return { cards: clone(s.dealer), hidden: false, total: sc.total, soft: sc.soft }; })()) : { cards: [], hidden: false }
  };
  if (mine && s.phase === "playing" && s.turn === p) v.myActions = actions(s, p).map(a => a.type).filter((t, i, a) => a.indexOf(t) === i);
  else v.myActions = [];
  if (mine && s.phase === "betting" && !s.out[p]) { v.minBet = s.options.minBet; v.maxBetNow = maxBetFor(s, p); }
  if (s.results) v.outcome = clone(s.results);
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function actions(s, p) {
  if (s.phase === "betting") { if (s.out[p] || s.bets[p] != null) return []; const o = []; for (let b = s.options.minBet; b <= maxBetFor(s, p); b += s.options.minBet) o.push({ type: "bet", amount: b }); return o; }
  if (s.phase === "payout") return p === waitingOn(s)[0] ? [{ type: "next" }] : [];
  if (s.phase !== "playing" || p !== s.turn) return [];
  const hi = activeHandOf(s, p), h = s.hands[p][hi]; if (!h) return [];
  const o = [{ type: "hit" }, { type: "stand" }];
  if (h.cards.length === 2 && s.chips[p] >= h.bet) { o.push({ type: "double" }); if (s.hands[p].length === 1 && h.cards[0].rank === h.cards[1].rank) o.push({ type: "split" }); }
  return o;
}

function advance(s, rng, events) {                                       // move to the next hand that needs a decision, or let the dealer play
  for (let p = 0; p < s.n; p++) { const hi = activeHandOf(s, p); if (hi >= 0) { s.turn = p; s.activeHand = hi; return; } }
  s.turn = null; dealerPlay(s, rng, events);
}

function dealerPlay(s, rng, events) {
  s.phase = "dealer";
  events.push({ type: "dealerCard", card: clone(s.dealer[1]), hole: true });
  const needs = s.hands.some(hs => hs.some(h => h.state !== "bust" && h.state !== "blackjack"));
  if (needs) while (score(s.dealer).total < 17) { const c = draw(s, rng, events); s.dealer.push(c); events.push({ type: "dealerCard", card: clone(c) }); }
  if (score(s.dealer).total > 21) events.push({ type: "dealerBust" });
  settle(s, events);
}

function settle(s, events) {
  const d = score(s.dealer).total, dBJ = s.dealer.length === 2 && d === 21, res = [];
  s.hands.forEach((hs, p) => {
    const mine = [];
    hs.forEach((h, hi) => {
      const t = score(h.cards).total; let result, pay;
      if (h.state === "bust") { result = "bust"; pay = 0; }
      else if (isNatural(h)) { if (dBJ) { result = "push"; pay = h.bet; } else { result = "blackjack"; pay = h.bet + Math.floor(h.bet * 1.5); } }
      else if (dBJ) { result = "lose"; pay = 0; }
      else if (d > 21 || t > d) { result = "win"; pay = h.bet * 2; }
      else if (t === d) { result = "push"; pay = h.bet; }
      else { result = "lose"; pay = 0; }
      s.chips[p] += pay; const net = pay - h.bet; mine.push({ result, net });
      events.push({ type: "payout", player: p, hand: hi, result, net });
    });
    res.push(mine);
  });
  s.results = res; s.phase = "payout"; s.turn = null;
}

function deal(s, rng, events) {
  const order = live(s);
  order.forEach(p => { s.hands[p] = [{ cards: [], bet: s.bets[p], state: "active", fromSplit: false }]; });
  const give = (p) => { const c = draw(s, rng, events); s.hands[p][0].cards.push(c); events.push({ type: "cardDrawn", player: p, hand: 0, card: clone(c) }); };
  order.forEach(give);
  { const c = draw(s, rng, events); s.dealer.push(c); events.push({ type: "cardDrawn", player: -1, hand: 0, card: clone(c) }); }
  order.forEach(give);
  { const c = draw(s, rng, events); s.dealer.push(c); events.push({ type: "cardDrawn", player: -1, hand: 0, card: null, hidden: true }); }
  events.push({ type: "dealt" });
  s.phase = "playing";
  order.forEach(p => { const h = s.hands[p][0]; if (isNatural(h)) h.state = "blackjack"; });
  if (val(s.dealer[0]) >= 10 && score(s.dealer).total === 21) { s.hands.forEach(hs => hs.forEach(h => { if (h.state === "active") h.state = "stood"; })); dealerPlay(s, rng, events); return; }     // dealer natural: the round is over at once
  advance(s, rng, events);
}

function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "payout") {
    if (a.type !== "next") throw new Error("Continue to the next round.");
    s.chips.forEach((c, i) => { if (c < s.options.minBet) s.out[i] = true; });
    if (s.round >= s.options.rounds || live(s).length === 0) {
      const best = Math.max(...s.chips); s.winner = s.chips.indexOf(best); s.phase = "over"; events.push({ type: "gameOver", winner: s.winner }); return { state: s, events };
    }
    const nx = startRound(s, rng); if (nx.reshuffled) events.push({ type: "shuffled" }); return { state: nx, events };
  }
  if (s.phase === "betting") {
    if (a.type !== "bet") throw new Error("Place your bet first.");
    if (p == null || p < 0 || p >= s.n) throw new Error("You are not at this table.");
    if (s.out[p]) throw new Error("You are out of chips.");
    if (s.bets[p] != null) throw new Error("Your bet is in.");
    const amt = a.amount, lo = s.options.minBet, hi = maxBetFor(s, p);
    if (!Number.isInteger(amt) || amt < lo) throw new Error("The minimum bet is " + lo + ".");
    if (amt % lo !== 0) throw new Error("Bets go up in steps of " + lo + ".");
    if (amt > hi) throw new Error(amt > s.chips[p] ? "You only have " + s.chips[p] + " chips." : "The maximum bet is " + s.options.maxBet + ".");
    s.bets[p] = amt; s.chips[p] -= amt; events.push({ type: "betPlaced", player: p });
    if (live(s).every(i => s.bets[i] != null)) deal(s, rng, events);
    return { state: s, events };
  }
  if (s.phase !== "playing") throw new Error("Wait for the next round.");
  if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
  const hi = activeHandOf(s, p), hs = s.hands[p], h = hs[hi];
  const finish = () => { advance(s, rng, events); return { state: s, events }; };
  const hit = hand => { const c = draw(s, rng, events), idx = hs.indexOf(hand); hand.cards.push(c); events.push({ type: "cardDrawn", player: p, hand: idx, card: clone(c) }); const t = score(hand.cards).total; if (t > 21) { hand.state = "bust"; events.push({ type: "busted", player: p, hand: idx }); } else if (t === 21) hand.state = "stood"; return t; };
  if (a.type === "hit") { hit(h); return finish(); }
  if (a.type === "stand") { h.state = "stood"; events.push({ type: "stood", player: p, hand: hi }); return finish(); }
  if (a.type === "double") {
    if (h.cards.length !== 2) throw new Error("You can only double on your first two cards.");
    if (s.chips[p] < h.bet) throw new Error("You need " + h.bet + " more chips to double.");
    s.chips[p] -= h.bet; h.bet *= 2; const t = hit(h); if (t <= 21) h.state = "doubled"; return finish();
  }
  if (a.type === "split") {
    if (h.cards.length !== 2 || hs.length !== 1) throw new Error("You can only split one pair, on your first two cards.");
    if (h.cards[0].rank !== h.cards[1].rank) throw new Error("You can only split two cards of the same rank.");
    if (s.chips[p] < h.bet) throw new Error("You need " + h.bet + " more chips to split.");
    s.chips[p] -= h.bet; const second = { cards: [h.cards.pop()], bet: h.bet, state: "active", fromSplit: true }; h.fromSplit = true; hs.push(second);
    const aces = h.cards[0].rank === "A";
    [h, second].forEach(x => { const c = draw(s, rng, events); x.cards.push(c); events.push({ type: "cardDrawn", player: p, hand: hs.indexOf(x), card: clone(c) }); if (aces || score(x.cards).total === 21) x.state = "stood"; });
    return finish();
  }
  throw new Error("Choose a move.");
}

const waitingOn = s => (s.phase === "over" ? [] : s.phase === "betting" ? live(s).filter(i => s.bets[i] == null) : s.phase === "playing" ? [s.turn] : s.phase === "payout" ? [live(s)[0] != null ? live(s)[0] : 0] : []);
function autoplay(s, p) {
  if (s.phase === "betting") return { type: "bet", amount: s.options.minBet };
  if (s.phase === "payout") return { type: "next" };
  return { type: "stand" };
}

/* ---------------- computer players ----------------
   easy: stands on 15 or more, never doubles or splits, bets at random. medium: a simple rule of thumb (hit under 12, stand on 13 to 16 against a weak
   dealer card, double 10 and 11, split aces and eights) and a flat bet. hard: the full basic-strategy chart (hard totals, soft totals, pairs) and it counts cards
   (Hi-Lo) from what it has seen, raising its bet when the count says the shoe is rich in tens and aces. */
function botObserve(v, events, level, mem) {
  mem.run = mem.run || 0;
  (events || []).forEach(e => {
    if (e.type === "shuffled") mem.run = 0;
    if ((e.type === "cardDrawn" || e.type === "dealerCard") && e.card && !e._counted) { const r = e.card.rank, c = ("23456".includes(r) && r.length === 1) ? 1 : ("10JQKA".includes(r) || r === "10") ? -1 : 0; mem.run += c; }
  });
}
function chartAction(hand, up, can) {
  const t = hand.total, soft = hand.soft, cards = hand.cards, u = up;
  const dbl = (cond) => cond && can.double, stdHit = "hit";
  if (cards.length === 2 && cards[0].rank === cards[1].rank && can.split) {
    const r = cards[0].rank;
    if (r === "A" || r === "8") return "split";
    if (r === "9" && ![7, 10, 11].includes(u)) return "split";
    if (r === "7" && u <= 7) return "split";
    if (r === "6" && u <= 6) return "split";
    if (r === "4" && (u === 5 || u === 6)) return "split";
    if ((r === "3" || r === "2") && u <= 7) return "split";
  }
  if (soft) {
    if (t >= 19) return "stand";
    if (t === 18) return u >= 9 ? "hit" : (u >= 3 && u <= 6 && can.double) ? "double" : "stand";
    if (t === 17) return dbl(u >= 3 && u <= 6) ? "double" : "hit";
    if (t >= 15) return dbl(u >= 4 && u <= 6) ? "double" : "hit";
    return dbl(u === 5 || u === 6) ? "double" : "hit";
  }
  if (t >= 17) return "stand";
  if (t >= 13) return u <= 6 ? "stand" : "hit";
  if (t === 12) return u >= 4 && u <= 6 ? "stand" : "hit";
  if (t === 11) return dbl(u <= 10) ? "double" : "hit";
  if (t === 10) return dbl(u <= 9) ? "double" : "hit";
  if (t === 9) return dbl(u >= 3 && u <= 6) ? "double" : "hit";
  return stdHit;
}
function botDecide(v, level, mem, rng) {
  const me = v.me, pick = a => a[Math.floor(rnd(rng) * a.length)];
  if (v.phase === "payout") return { type: "next" };
  if (v.phase === "betting") {
    const lo = v.minBet, hi = v.maxBetNow; if (hi < lo) return { type: "bet", amount: lo };
    let amt = lo;
    if (level === "easy") amt = lo * (1 + Math.floor(rnd(rng) * Math.floor(hi / lo)));
    else if (level === "medium") amt = Math.min(hi, lo * 2);
    else { const decks = Math.max(0.5, v.shoeLeft / 52), tc = (mem.run || 0) / decks; amt = tc >= 5 ? hi : tc >= 3 ? Math.min(hi, lo * 6) : tc >= 2 ? Math.min(hi, lo * 3) : tc >= 1 ? Math.min(hi, lo * 2) : lo; }
    amt = Math.max(lo, Math.min(hi, Math.round(amt / lo) * lo)); return { type: "bet", amount: amt };
  }
  const hand = v.hands[me][v.hands[me].findIndex(h => h.state === "active")], can = { double: v.myActions.includes("double"), split: v.myActions.includes("split") };
  const up = (() => { const c = v.dealer.cards[0]; return c.rank === "A" ? 11 : "10JQK".includes(c.rank) ? 10 : +c.rank; })();
  if (level === "easy") { const lim = 14 + Math.floor(rnd(rng) * 3); return { type: hand.total >= lim ? "stand" : "hit" }; }
  if (level === "medium") {
    const r = hand.cards.length === 2 && hand.cards[0].rank === hand.cards[1].rank ? hand.cards[0].rank : null;
    if (r && can.split && (r === "A" || r === "8")) return { type: "split" };
    if (!hand.soft && (hand.total === 10 || hand.total === 11) && can.double && up <= 9) return { type: "double" };
    if (hand.total < 12) return { type: "hit" };
    if (hand.total >= 17 && !(hand.soft && hand.total === 17)) return { type: "stand" };
    return { type: hand.total <= 16 && up >= 7 ? "hit" : "stand" };
  }
  return { type: chartAction(hand, up, can) };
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
  if (a && a.type === "double") add(p, "doubles");
  ev.forEach(e => {
    if (e.type === "busted") add(e.player, "busts");
    if (e.type === "payout") { if (e.result === "blackjack") add(e.player, "naturals"); if (e.result === "win" || e.result === "blackjack") add(e.player, "wins"); }
  });
  if (s.phase === "payout" && s0.phase !== "payout") (s.results || []).forEach((hs, i) => most(i, "round", hs.reduce((t, h) => t + h.net, 0)));
}
function awards(s) {
  const z = prizes(s);
  z.top("round", 30, "Big night", "Won {n} chips in one round");
  z.top("naturals", 1, "Natural talent", "Dealt {n} blackjacks");
  z.top("doubles", 2, "Double or nothing", "Doubled down {n} times");
  z.top("wins", 3, "Beat the house", "Won {n} hands against the dealer");
  z.top("busts", 3, "One card too many", "Went bust {n} times");
  return z.out;
}
const autoNext = s => (s.phase === "payout" ? { key: "round" + s.round, seat: waitingOn(s)[0], action: { type: "next" }, after: 2800 } : null);

const GameEngine = {
  id: "blackjack", minPlayers: 1, maxPlayers: 6,
  newGame, view, actions, act: counted, awards, autoNext, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.chips;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["rounds", "startingChips", "minBet", "maxBet"],
  botLevels: ["easy", "medium", "hard"], botDecide, botObserve
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
