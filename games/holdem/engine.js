/* Hold'em Night: rules engine. Contract: games/holdem/BRIEF.md. Pure functions, no DOM, no Math.random. Play chips only.
   No-limit Texas hold'em: blinds, four betting rounds, side pots, best five of seven. Hole cards and the undealt deck never leave the state;
   cards are shown only at a showdown. */
(function (root) {
"use strict";

const SUITS = ["hearts", "diamonds", "clubs", "spades"], RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const freshDeck = () => { const d = []; SUITS.forEach(suit => RANKS.forEach(rank => d.push({ rank, suit }))); return d; };
const rv = c => RANKS.indexOf(c.rank) + 2;
const HAND_NAMES = ["High card", "Pair", "Two pair", "Three of a kind", "Straight", "Flush", "Full house", "Four of a kind", "Straight flush"];

/* ---------- hand evaluation ---------- */
function eval5(cs) {                                                    // returns [category, tiebreaks...]; higher compares greater
  const r = cs.map(rv).sort((a, b) => b - a), flush = cs.every(c => c.suit === cs[0].suit);
  const cnt = {}; r.forEach(x => (cnt[x] = (cnt[x] || 0) + 1));
  const groups = Object.keys(cnt).map(Number).sort((a, b) => cnt[b] - cnt[a] || b - a);
  let straightHigh = 0; const u = Array.from(new Set(r));
  if (u.length === 5) { if (u[0] - u[4] === 4) straightHigh = u[0]; else if (u[0] === 14 && u[1] === 5 && u[4] === 2) straightHigh = 5; }
  if (straightHigh && flush) return [8, straightHigh];
  if (cnt[groups[0]] === 4) return [7, groups[0], groups[1]];
  if (cnt[groups[0]] === 3 && cnt[groups[1]] === 2) return [6, groups[0], groups[1]];
  if (flush) return [5].concat(r);
  if (straightHigh) return [4, straightHigh];
  if (cnt[groups[0]] === 3) return [3, groups[0]].concat(groups.slice(1));
  if (cnt[groups[0]] === 2 && cnt[groups[1]] === 2) return [2, groups[0], groups[1], groups[2]];
  if (cnt[groups[0]] === 2) return [1, groups[0]].concat(groups.slice(1));
  return [0].concat(r);
}
const cmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; };
function bestOf(cards) {                                                // best five of five, six or seven cards
  let best = null, bestCards = null; const n = cards.length;
  for (let a = 0; a < n - 4; a++) for (let b = a + 1; b < n - 3; b++) for (let c = b + 1; c < n - 2; c++) for (let d = c + 1; d < n - 1; d++) for (let e = d + 1; e < n; e++) {
    const five = [cards[a], cards[b], cards[c], cards[d], cards[e]], sc = eval5(five); if (!best || cmp(sc, best) > 0) { best = sc; bestCards = five; }
  }
  return { score: best, cards: bestCards, name: best[0] === 8 && best[1] === 14 ? "Royal flush" : HAND_NAMES[best[0]] };
}

/* ---------- game flow ---------- */
function newGame(config, rng) {
  const n = Math.max(2, Math.min(8, config.players | 0 || 2)), o = Object.assign({ startingChips: 1000, smallBlind: 10, blindsDoubleEvery: 8, maxHands: 0 }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const sb = [5, 10, 25, 50].includes(+o.smallBlind) ? +o.smallBlind : 10;
  const options = { startingChips: [500, 1000, 2000, 5000].includes(+o.startingChips) ? +o.startingChips : 1000, smallBlind: sb, blindsDoubleEvery: [0, 4, 8, 12].includes(+o.blindsDoubleEvery) ? +o.blindsDoubleEvery : 8, maxHands: [0, 10, 20, 30].includes(+o.maxHands) ? +o.maxHands : 0 };
  const s = { n, names, outOrder: [], options, chips: Array(n).fill(options.startingChips), hand: 0, button: -1, winner: null, phase: "handOver", handResult: null };
  return startHand(s, rng, []);
}

const alive = s => Array.from({ length: s.n }, (_, i) => i).filter(i => s.chips[i] > 0 || s.inHand[i]);
function blindsFor(s) { const k = s.options.blindsDoubleEvery ? Math.floor((s.hand - 1) / s.options.blindsDoubleEvery) : 0, small = s.options.smallBlind * Math.pow(2, k); return { small, big: small * 2 }; }
const seatAfter = (s, from, pred) => { for (let k = 1; k <= s.n; k++) { const i = (from + k) % s.n; if (pred(i)) return i; } return -1; };

function startHand(s0, rng, events) {
  const s = clone(s0); s.hand++; s.handResult = null;
  s.inHand = s.chips.map(c => c > 0);
  const seats = s.inHand.map((x, i) => (x ? i : -1)).filter(i => i >= 0);
  s.button = s.button < 0 ? seats[0] : seatAfter(s, s.button, i => s.inHand[i]);
  const b = blindsFor(s); s.blinds = b; s.deck = shuffle(freshDeck(), rng);
  s.hole = s.chips.map((_, i) => (s.inHand[i] ? [s.deck.pop(), s.deck.pop()] : []));
  s.board = []; s.round = "preflop"; s.phase = "hand";
  s.bets = Array(s.n).fill(0); s.committed = Array(s.n).fill(0); s.folded = s.inHand.map(x => !x); s.allIn = Array(s.n).fill(false); s.acted = Array(s.n).fill(false);
  const heads = seats.length === 2, sbSeat = heads ? s.button : seatAfter(s, s.button, i => s.inHand[i]), bbSeat = seatAfter(s, sbSeat, i => s.inHand[i]);
  const post = (p, amt) => { const a = Math.min(amt, s.chips[p]); s.chips[p] -= a; s.bets[p] += a; s.committed[p] += a; if (s.chips[p] === 0) s.allIn[p] = true; };
  post(sbSeat, b.small); post(bbSeat, b.big);
  s.currentBet = Math.max(...s.bets); s.lastRaise = b.big;
  events.push({ type: "handStarted", button: s.button }, { type: "blindsPosted", small: sbSeat, big: bbSeat, amounts: [b.small, b.big] }, { type: "dealt" });
  s.toAct = seatAfter(s, heads ? s.button - 1 + s.n : bbSeat, i => canAct(s, i));
  if (heads) s.toAct = canAct(s, s.button) ? s.button : seatAfter(s, s.button, i => canAct(s, i));
  settleRound(s, events, rng);
  return s;
}

const canAct = (s, i) => s.inHand[i] && !s.folded[i] && !s.allIn[i];
const contenders = s => Array.from({ length: s.n }, (_, i) => i).filter(i => s.inHand[i] && !s.folded[i]);
const potTotal = s => s.committed.reduce((a, b) => a + b, 0);

function pots(s) {                                                      // main pot and side pots from what each player has put in
  const live = contenders(s), levels = Array.from(new Set(live.map(i => s.committed[i]))).sort((a, b) => a - b), out = []; let prev = 0;
  levels.forEach((L, k) => {
    let amt = 0; s.committed.forEach(c => { amt += Math.max(0, Math.min(c, L) - Math.min(c, prev)); });
    if (k === levels.length - 1) s.committed.forEach(c => { if (c > L) amt += c - L; });                // a folded player's surplus joins the top pot
    out.push({ amount: amt, eligible: live.filter(i => s.committed[i] >= L) }); prev = L;
  });
  return out.filter(p => p.amount > 0);
}

function settleRound(s, events, rng) {                                 // after an action (or the deal): is betting finished? who is next? is the hand over?
  for (;;) {
    const live = contenders(s);
    if (live.length === 1) return awardByFold(s, live[0], events);
    const actors = live.filter(i => !s.allIn[i]);
    const matched = actors.every(i => s.acted[i] && s.bets[i] === s.currentBet);
    const nobodyToBetAgainst = actors.length === 0 || (actors.length === 1 && s.bets[actors[0]] >= s.currentBet);
    if (!matched && !nobodyToBetAgainst) { if (!canAct(s, s.toAct)) s.toAct = seatAfter(s, s.toAct < 0 ? s.button : s.toAct, i => canAct(s, i)); return; }
    if (s.round === "river") return showdown(s, events);
    const next = { preflop: "flop", flop: "turn", turn: "river" }[s.round], k = next === "flop" ? 3 : 1, cards = [];
    for (let i = 0; i < k; i++) cards.push(s.deck.pop());
    s.board = s.board.concat(cards); s.round = next; events.push({ type: "boardCards", cards: clone(cards), round: next });
    s.bets = Array(s.n).fill(0); s.acted = Array(s.n).fill(false); s.currentBet = 0; s.lastRaise = s.blinds.big;
    s.toAct = seatAfter(s, s.button, i => canAct(s, i));
  }
}

function awardByFold(s, winner, events) {
  const amt = potTotal(s); s.chips[winner] += amt; s.handResult = { kind: "fold", winners: [{ player: winner, amount: amt }], showdown: null };
  events.push({ type: "potAwarded", player: winner, amount: amt }); finishHand(s, events, "handOver");
}

function showdown(s, events) {
  const live = contenders(s), ev = {}; live.forEach(i => { ev[i] = bestOf(s.hole[i].concat(s.board)); });
  const won = {}; const order = i => (i - s.button - 1 + s.n * 2) % s.n;
  pots(s).forEach(pot => {
    const el = pot.eligible.length ? pot.eligible : live; let top = null; el.forEach(i => { if (!top || cmp(ev[i].score, top) > 0) top = ev[i].score; });
    const ws = el.filter(i => cmp(ev[i].score, top) === 0).sort((a, b) => order(a) - order(b)), share = Math.floor(pot.amount / ws.length); let rem = pot.amount - share * ws.length;
    ws.forEach(i => { const g = share + (rem-- > 0 ? 1 : 0); won[i] = (won[i] || 0) + g; });
  });
  const results = live.map(i => ({ player: i, cards: clone(s.hole[i]), handName: ev[i].name, best: clone(ev[i].cards), won: !!won[i], amount: won[i] || 0 }));
  Object.keys(won).forEach(i => { s.chips[i] += won[i]; events.push({ type: "potAwarded", player: +i, amount: won[i] }); });
  s.handResult = { kind: "showdown", winners: Object.keys(won).map(i => ({ player: +i, amount: won[i] })), showdown: results };
  events.push({ type: "showdown", results: clone(results) }); finishHand(s, events, "showdown");
}

function finishHand(s, events, phase) {
  s.phase = phase; s.toAct = -1; s.potShown = potTotal(s);
  const out = []; s.inHand.forEach((x, i) => { if (x && s.chips[i] === 0) { events.push({ type: "eliminated", player: i }); out.push(i); } });
  if (out.length) s.outOrder = (s.outOrder || []).concat([out]);
}

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n, hand = s.phase === "hand";
  const v = {
    id: "holdem", phase: s.phase, round: s.round, hand: s.hand, me: mine ? p : null, turn: hand ? s.toAct : null, button: s.button, names: s.names.slice(), options: clone(s.options),
    board: clone(s.board), pot: s.phase === "hand" ? potTotal(s) : (s.potShown != null ? s.potShown : 0), sidePots: s.phase === "hand" ? pots(s).map(x => ({ amount: x.amount, eligible: x.eligible.slice() })) : [],
    chips: s.chips.slice(), bets: s.bets.slice(), committed: s.committed.slice(), folded: s.folded.slice(), allIn: s.allIn.slice(), inHand: s.inHand.slice(), blinds: clone(s.blinds), handCounts: undefined
  };
  delete v.handCounts;
  if (mine && s.inHand[p] && !s.folded[p]) v.myCards = clone(s.hole[p]);
  else if (mine && s.inHand[p] && s.folded[p] && hand) v.myCards = clone(s.hole[p]);        // you may still look at your own folded cards
  if (hand && mine && s.toAct === p) {
    const toCall = Math.min(s.currentBet - s.bets[p], s.chips[p]), maxTo = s.bets[p] + s.chips[p], minTo = Math.min(maxTo, s.currentBet + s.lastRaise);
    v.toCall = toCall; v.minRaise = minTo; v.maxRaise = maxTo; v.legal = legalFor(s, p);
  } else if (mine) { v.toCall = 0; v.legal = []; }
  if (s.handResult) { v.winners = clone(s.handResult.winners); if (s.handResult.showdown) v.showdown = clone(s.handResult.showdown); }
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function legalFor(s, p) {
  const out = [], toCall = s.currentBet - s.bets[p], maxTo = s.bets[p] + s.chips[p];
  out.push("fold"); out.push(toCall <= 0 ? "check" : "call");
  if (maxTo >= s.currentBet + s.lastRaise && s.chips[p] > Math.max(0, toCall)) out.push("raise");
  if (s.chips[p] > 0 && s.chips[p] > toCall) out.push("allin");
  return out;
}

function actions(s, p) {
  if (s.phase === "showdown" || s.phase === "handOver") return p === waitingOn(s)[0] ? [{ type: "next" }] : [];
  if (s.phase !== "hand" || p !== s.toAct) return [];
  const toCall = s.currentBet - s.bets[p], maxTo = s.bets[p] + s.chips[p], minTo = Math.min(maxTo, s.currentBet + s.lastRaise), out = [{ type: "fold" }];
  out.push(toCall <= 0 ? { type: "check" } : { type: "call" });
  if (legalFor(s, p).includes("raise")) { out.push({ type: "raise", to: minTo }); const half = Math.min(maxTo, Math.max(minTo, s.currentBet + Math.round((potTotal(s) + toCall) / 2))); if (half > minTo && half < maxTo) out.push({ type: "raise", to: half }); }
  if (legalFor(s, p).includes("allin")) out.push({ type: "allin" });
  return out;
}

function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const events = [];
  if (state.phase === "showdown" || state.phase === "handOver") {
    if (a.type !== "next") throw new Error("Continue to the next hand.");
    const s = clone(state), left = s.chips.filter(c => c > 0).length;
    if (left < 2 || (s.options.maxHands && s.hand >= s.options.maxHands)) { const best = Math.max(...s.chips); s.winner = s.chips.indexOf(best); s.phase = "over"; events.push({ type: "gameOver", winner: s.winner }); return { state: s, events }; }
    return { state: startHand(s, rng, events), events };
  }
  if (p !== state.toAct) throw new Error(state.toAct >= 0 ? "It is " + state.names[state.toAct] + "'s turn." : "Wait for the next hand.");
  const s = clone(state), toCall = s.currentBet - s.bets[p], maxTo = s.bets[p] + s.chips[p];
  const put = amt => { const x = Math.min(amt, s.chips[p]); s.chips[p] -= x; s.bets[p] += x; s.committed[p] += x; if (s.chips[p] === 0) s.allIn[p] = true; return x; };
  if (a.type === "fold") { s.folded[p] = true; events.push({ type: "action", player: p, kind: "fold", amount: 0 }); }
  else if (a.type === "check") { if (toCall > 0) throw new Error("You cannot check: call " + toCall + ", raise or fold."); s.acted[p] = true; events.push({ type: "action", player: p, kind: "check", amount: 0 }); }
  else if (a.type === "call") { if (toCall <= 0) throw new Error("There is nothing to call: check instead."); const x = put(toCall); s.acted[p] = true; events.push({ type: "action", player: p, kind: s.allIn[p] ? "allin" : "call", amount: x }); }
  else if (a.type === "raise" || a.type === "allin") {
    let to = a.type === "allin" ? maxTo : a.to;
    if (!Number.isInteger(to)) throw new Error("Choose how much to raise to.");
    if (to > maxTo) throw new Error("You only have " + s.chips[p] + " chips behind.");
    const minTo = s.currentBet + s.lastRaise;
    if (a.type === "raise" && to < minTo && to < maxTo) throw new Error("The smallest raise is to " + minTo + ".");
    if (to <= s.currentBet) { if (a.type === "allin") { const x = put(s.chips[p]); s.acted[p] = true; events.push({ type: "action", player: p, kind: "allin", amount: x }); } else throw new Error("A raise must be more than the current bet of " + s.currentBet + "."); }
    else {
      const inc = to - s.currentBet, full = inc >= s.lastRaise, x = put(to - s.bets[p]);
      s.currentBet = s.bets[p]; if (full) { s.lastRaise = inc; s.acted = s.acted.map((v, i) => (i === p ? v : (canAct(s, i) ? false : v))); }
      s.acted[p] = true; events.push({ type: "action", player: p, kind: s.allIn[p] ? "allin" : "raise", amount: x, to: s.bets[p] });
    }
  } else throw new Error("Choose a move.");
  s.toAct = seatAfter(s, p, i => canAct(s, i)); if (s.toAct < 0) s.toAct = p;
  settleRound(s, events, rng);
  return { state: s, events };
}

const waitingOn = s => (s.phase === "over" ? [] : s.phase === "hand" ? [s.toAct] : [seatAfter(s, s.button - 1 + s.n, i => s.chips[i] > 0 || s.inHand[i]) >= 0 ? s.button : 0]);
function autoplay(s, p) {
  if (s.phase !== "hand") return { type: "next" };
  return s.currentBet - s.bets[p] <= 0 ? { type: "check" } : { type: "fold" };
}

/* ---------------- computer players ----------------
   A bot sees its own cards, the board, the pot, the chips and bets. It estimates its winning chance by dealing out the rest of the cards at random many times
   (more samples when harder) against a table of unknown hands, then compares that chance with the pot odds. easy: plays any decent starting hand, calls too much and
   hardly ever raises. medium: plays by the chance and the pot odds, raises its strong hands. hard: also sizes its bets by the pot, folds to big raises when beaten,
   bluffs a little when everyone checks, and pays attention to how many opponents are still in. */
function equity(my, board, opp, samples, rng) {
  const used = new Set(my.concat(board).map(c => c.rank + c.suit)), rest = freshDeck().filter(c => !used.has(c.rank + c.suit)); let win = 0;
  for (let k = 0; k < samples; k++) {
    const d = rest.slice(); const take = () => { const i = Math.floor(rnd(rng) * d.length); const c = d[i]; d[i] = d[d.length - 1]; d.pop(); return c; };
    const full = board.slice(); while (full.length < 5) full.push(take());
    const mine = bestOf(my.concat(full)).score; let best = true, tie = 0;
    for (let o = 0; o < opp; o++) { const sc = bestOf([take(), take()].concat(full)).score, c = cmp(sc, mine); if (c > 0) { best = false; break; } if (c === 0) tie++; }
    if (best) win += tie ? 1 / (tie + 1) : 1;
  }
  return win / samples;
}
function preflopScore(c) {                                              // 0..1 rough strength of two cards, before any board
  const a = rv(c[0]), b = rv(c[1]), hi = Math.max(a, b), lo = Math.min(a, b); let sc = hi / 14 * 0.5 + lo / 14 * 0.25;
  if (a === b) sc += 0.3 + a / 14 * 0.2; if (c[0].suit === c[1].suit) sc += 0.05; if (hi - lo <= 2 && a !== b) sc += 0.05; return Math.min(1, sc);
}
function botDecide(v, level, mem, rng) {
  if (v.phase !== "hand") return { type: "next" };
  const me = v.me, toCall = v.toCall, pot = v.pot, can = v.legal, opp = Math.max(1, v.folded.filter((f, i) => !f && v.inHand[i] && i !== me).length);
  const raiseTo = frac => Math.max(v.minRaise, Math.min(v.maxRaise, v.bets[me] + toCall + Math.round((pot + toCall) * frac)));
  const act = (t, to) => (t === "raise" && !can.includes("raise") ? (can.includes("allin") && to >= v.maxRaise ? { type: "allin" } : { type: toCall > 0 ? "call" : "check" }) : t === "raise" ? { type: "raise", to } : { type: t });
  if (level === "easy") {
    const sc = v.board.length ? equity(v.myCards, v.board, opp, 40, rng) : preflopScore(v.myCards);
    const want = v.board.length ? sc * 0.9 : sc;
    if (toCall === 0) return rnd(rng) < 0.12 && can.includes("raise") && want > 0.55 ? act("raise", raiseTo(0.5)) : { type: "check" };
    const price = toCall / (pot + toCall);
    if (want + 0.15 + (rnd(rng) - 0.5) * 0.2 >= price + 0.2 && toCall < v.chips[me] * 0.5 + 1) return { type: "call" };
    return { type: "fold" };
  }
  const samples = level === "hard" ? 260 : 90;
  let eq = v.board.length ? equity(v.myCards, v.board, opp, samples, rng) : equity(v.myCards, [], opp, samples, rng);
  const price = toCall / (pot + toCall || 1), strong = level === "hard" ? 0.62 : 0.68;
  if (level === "hard") { const bigBet = toCall > pot * 0.6; if (bigBet && eq < price + 0.12) eq *= 0.9; }
  if (toCall === 0) {
    if (eq >= strong && can.includes("raise")) return act("raise", raiseTo(level === "hard" ? 0.6 + eq * 0.3 : 0.5));
    if (level === "hard" && opp <= 2 && eq > 0.3 && eq < 0.5 && rnd(rng) < 0.12 && can.includes("raise")) return act("raise", raiseTo(0.5));   // a small bluff when checked to
    return { type: "check" };
  }
  if (eq >= strong + 0.1 && can.includes("raise") && rnd(rng) < 0.7) return act("raise", raiseTo(level === "hard" ? 0.75 : 0.5));
  if (eq > price + (level === "hard" ? 0.02 : 0.05)) return toCall >= v.chips[me] ? { type: "allin" } : { type: "call" };
  return { type: "fold" };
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
    if (e.type === "potAwarded") most(e.player, "pot", e.amount);
    if (e.type === "action" && e.kind === "fold") add(e.player, "folds");
    if (e.type === "action" && e.kind === "allin") add(e.player, "allins");
    if (e.type === "showdown") e.results.forEach(x => { if (x.won) add(x.player, "shown"); else add(x.player, "second"); });
  });
  if (s.handResult && s.handResult.kind === "fold" && s0.phase === "hand") add(s.handResult.winners[0].player, "quiet");
}
function awards(s) {
  const z = prizes(s);
  z.top("pot", 100, "Biggest pot", "Took {n} chips in one hand");
  z.top("quiet", 2, "Poker face", "Won {n} hands without showing a card");
  z.top("allins", 2, "All or nothing", "Went all-in {n} times");
  z.top("shown", 2, "Has the goods", "Won {n} showdowns");
  z.top("second", 3, "So close", "Lost {n} showdowns");
  z.top("folds", 5, "Patient one", "Folded {n} times and waited");
  return z.out;
}
const autoNext = s => (s.phase === "showdown" || s.phase === "handOver" ? { key: "hand" + s.hand, seat: waitingOn(s)[0], action: { type: "next" }, after: s.phase === "showdown" ? 3500 : 1200 } : null);

const GameEngine = {
  id: "holdem", minPlayers: 2, maxPlayers: 8,
  newGame, view, actions, act: counted, awards, autoNext, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.chips;                                         // higher is better
    const gone = new Set([].concat(...(s.outOrder || []))), out = [];
    val.map((_, i) => i).filter(i => !gone.has(i) || i === s.winner).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    (s.outOrder || []).slice().reverse().forEach(grp => { const g = grp.filter(i => i !== s.winner); if (g.length) out.push(g.slice().sort((a, b) => a - b)); });   // last one out ranks highest
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["startingChips", "smallBlind", "blindsDoubleEvery", "maxHands"],
  botLevels: ["easy", "medium", "hard"], botDecide, _eval: bestOf, _pots: pots
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
