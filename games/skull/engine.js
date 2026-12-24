/* Thorn & Bloom: rules engine. Contract: games/skull/BRIEF.md. Pure functions, no DOM, no Math.random.
   Everyone has 3 roses and 1 skull coaster. Put one down face up on your mat, then add more or start a bid for how many coasters you can
   flip without finding a skull. The highest bidder flips their own stack first, then other players' stacks. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const active = s => s.coasters.map((c, i) => (c > 0 ? i : -1)).filter(i => i >= 0);       // players still in the game
const onTable = s => s.stack.reduce((a, st) => a + st.length, 0);
function nextActive(s, from, pred) { for (let k = 1; k <= s.n; k++) { const i = (from + k) % s.n; if (s.coasters[i] > 0 && (!pred || pred(i))) return i; } return from; }

function startRound(s, starter) {
  const hand = s.own.map(o => Array(o.roses).fill("rose").concat(Array(o.skulls).fill("skull")));
  return Object.assign({}, s, { phase: "seed", hand, stack: s.own.map(() => []), flipped: s.own.map(() => 0), bid: 0, bidder: null, passed: s.own.map((o, i) => s.coasters[i] === 0),
    flipsDone: 0, outcome: null, starter, turn: starter, round: s.round + 1 });
}

function newGame(config) {
  const n = Math.max(3, Math.min(6, config.players | 0 || 3)), o = Object.assign({ targetWins: 2 }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const base = { n, names, options: { targetWins: [1, 2, 3].includes(+o.targetWins) ? +o.targetWins : 2 }, own: Array.from({ length: n }, () => ({ roses: 3, skulls: 1 })), coasters: Array(n).fill(4), points: Array(n).fill(0),
    round: 0, winner: null, hitSkullOwner: null };
  return startRound(base, 0);
}

function view(s, p) {
  const v = {
    id: "skull", phase: s.phase, round: s.round, me: p, turn: s.turn, names: s.names.slice(), options: clone(s.options),
    stacks: s.stack.map((st, i) => ({ count: st.length, revealed: st.slice(st.length - s.flipped[i]).reverse(), unflipped: st.length - s.flipped[i] })),
    totalCoasters: onTable(s), highestBid: s.bid, highestBidder: s.bidder, passed: s.passed.slice(), flipsNeeded: s.phase === "flip" || s.phase === "result" || s.phase === "over" ? s.bid : 0,
    flipsDone: s.flipsDone, points: s.points.slice(), coastersLeft: s.coasters.slice(), eliminated: s.coasters.map(c => c === 0)
  };
  if (p != null && s.coasters[p] > 0) {
    if (s.phase === "seed" || s.phase === "place") v.myHand = s.hand[p].slice();
    v.myStack = s.stack[p].slice();                                        // what I put down, bottom to top (mine to know)
  }
  if (s.outcome) { v.outcome = clone(s.outcome); if (p !== s.outcome.challenger) delete v.outcome.lost; }   // which coaster a challenger lost stays secret, as at the table
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

const canPlace = (s, p) => s.hand[p].length > 0;
function actions(s, p) {
  const out = [];
  if (s.phase === "result") return [{ type: "next" }];
  if (s.coasters[p] === 0) return out;
  if (s.phase === "seed") { if (s.stack[p].length === 0) [...new Set(s.hand[p])].forEach(card => out.push({ type: "placeCoaster", card })); }
  else if (s.phase === "place" && p === s.turn) {
    if (canPlace(s, p)) [...new Set(s.hand[p])].forEach(card => out.push({ type: "placeCoaster", card }));
    for (let a = 1; a <= onTable(s); a++) out.push({ type: "bid", amount: a });
  } else if (s.phase === "bid" && p === s.turn) { for (let a = s.bid + 1; a <= onTable(s); a++) out.push({ type: "bid", amount: a }); out.push({ type: "pass" }); }
  else if (s.phase === "flip" && p === s.bidder) {
    if (s.flipped[p] < s.stack[p].length) out.push({ type: "flip", targetPlayer: p });
    else s.stack.forEach((st, i) => { if (i !== p && st.length - s.flipped[i] > 0) out.push({ type: "flip", targetPlayer: i }); });
  } else if (s.phase === "result") out.push({ type: "next" });
  return out;
}

function enterFlip(s, bidder) { return Object.assign({}, s, { phase: "flip", bidder, turn: bidder, flipsDone: 0 }); }

function act(s, p, a, rng) {
  if (s.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  if (s.coasters[p] === 0 && a.type !== "next") throw new Error("You are out of coasters.");
  const events = [];
  if (a.type === "placeCoaster") {
    if (s.phase === "seed") { if (s.stack[p].length > 0) throw new Error("You already put down your first coaster."); }
    else if (s.phase === "place") { if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn."); }
    else throw new Error("You cannot place a coaster now.");
    if (a.card !== "rose" && a.card !== "skull") throw new Error("Choose a rose or the skull.");
    const i = s.hand[p].indexOf(a.card); if (i < 0) throw new Error("You do not have a " + a.card + " left in your hand.");
    const hand = s.hand.map(h => h.slice()), stack = s.stack.map(x => x.slice()); hand[p].splice(i, 1); stack[p].push(a.card);
    events.push({ type: "coasterPlaced", player: p });
    const ns = Object.assign({}, s, { hand, stack });
    if (s.phase === "seed") {
      const left = active(ns).filter(q => stack[q].length === 0);
      if (!left.length) { ns.phase = "place"; ns.turn = s.starter; } else { let t = s.starter; for (let k = 0; k < s.n && (ns.coasters[t] === 0 || stack[t].length > 0); k++) t = (t + 1) % s.n; ns.turn = t; }
    } else ns.turn = nextActive(ns, p);
    return { state: ns, events };
  }
  if (a.type === "bid") {
    if (s.phase !== "place" && s.phase !== "bid") throw new Error("You cannot bid now.");
    if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
    const amt = a.amount, total = onTable(s);
    if (!Number.isInteger(amt) || amt < 1) throw new Error("Bid at least 1.");
    if (amt > total) throw new Error("There are only " + total + " coasters on the table.");
    if (amt <= s.bid) throw new Error("Bid more than " + s.bid + ", or pass.");
    events.push({ type: "bidMade", player: p, amount: amt });
    let ns = Object.assign({}, s, { phase: "bid", bid: amt, bidder: p });
    const others = active(ns).filter(q => q !== p && !ns.passed[q]);
    if (amt === total || !others.length) ns = enterFlip(ns, p); else ns.turn = nextActive(ns, p, q => !ns.passed[q]);
    return { state: ns, events };
  }
  if (a.type === "pass") {
    if (s.phase !== "bid") throw new Error("You can only pass while a bid is on the table.");
    if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
    if (p === s.bidder) throw new Error("You hold the highest bid.");
    const passed = s.passed.slice(); passed[p] = true; events.push({ type: "playerPassed", player: p });
    let ns = Object.assign({}, s, { passed });
    const rest = active(ns).filter(q => !passed[q]);
    if (rest.length === 1) ns = enterFlip(ns, rest[0]); else ns.turn = nextActive(ns, p, q => !passed[q]);
    return { state: ns, events };
  }
  if (a.type === "flip") {
    if (s.phase !== "flip") throw new Error("Nothing to flip right now.");
    if (p !== s.bidder) throw new Error("Only " + s.names[s.bidder] + " flips the coasters.");
    const t = a.targetPlayer;
    if (!Number.isInteger(t) || t < 0 || t >= s.n) throw new Error("Choose a player's stack.");
    if (s.flipped[p] < s.stack[p].length && t !== p) throw new Error("Flip all of your own coasters first.");
    if (s.stack[t].length - s.flipped[t] <= 0) throw new Error("That stack has nothing left to flip.");
    const flipped = s.flipped.slice(); const card = s.stack[t][s.stack[t].length - 1 - flipped[t]]; flipped[t]++;
    events.push({ type: "coasterFlipped", challenger: p, target: t, card });
    let ns = Object.assign({}, s, { flipped, flipsDone: s.flipsDone + 1 });
    if (card === "skull") ns = resolve(ns, false, t, rng, events);
    else if (ns.flipsDone >= s.bid) ns = resolve(ns, true, null, rng, events);
    return { state: ns, events };
  }
  if (a.type === "next") {
    if (s.phase !== "result") throw new Error("The round is not over yet.");
    if (s.winner != null) { events.push({ type: "gameOver", winner: s.winner }); return { state: Object.assign({}, s, { phase: "over" }), events }; }
    const starter = s.coasters[s.bidder] > 0 ? s.bidder : nextActive(s, s.bidder);
    return { state: startRound(s, starter), events };
  }
  throw new Error("Choose a move.");
}

function resolve(s, ok, skullOwner, rng, events) {
  const ch = s.bidder, points = s.points.slice(), coasters = s.coasters.slice(), own = clone(s.own);
  let note = null;
  if (ok) points[ch]++;
  else {                                                                // lose one coaster, at random from all the challenger owns
    const bag = Array(own[ch].roses).fill("rose").concat(Array(own[ch].skulls).fill("skull")), lost = bag[Math.floor(rnd(rng) * bag.length)];
    if (lost === "rose") own[ch].roses--; else own[ch].skulls--; coasters[ch]--; note = lost;
  }
  const outcome = { challenger: ch, succeeded: ok }; if (!ok) { outcome.hitSkullOwner = skullOwner; outcome.lost = note; }
  events.push({ type: "challengeResolved", challenger: ch, succeeded: ok, hitSkullOwner: ok ? null : skullOwner });
  const ns = Object.assign({}, s, { phase: "result", turn: ch, points, coasters, own, outcome });
  const alive = active(ns);
  if (points[ch] >= s.options.targetWins) ns.winner = ch; else if (alive.length === 1) ns.winner = alive[0];
  return ns;
}

const waitingOn = s => (s.phase === "over" ? [] : s.phase === "seed" ? active(s).filter(i => s.stack[i].length === 0) : s.phase === "result" ? [s.turn] : [s.turn]);
function autoplay(s, p) {
  if (s.phase === "seed" || (s.phase === "place" && p === s.turn)) { if (s.hand[p].length) return { type: "placeCoaster", card: s.hand[p].includes("rose") ? "rose" : "skull" }; return { type: "bid", amount: 1 }; }
  if (s.phase === "bid" && p === s.turn) return { type: "pass" };
  if (s.phase === "flip" && p === s.bidder) return actions(s, p)[0] || null;
  if (s.phase === "result") return { type: "next" };
  return null;
}

/* ---------------- computer players ----------------
   A bot sees its own hand and stack, everyone's stack sizes and what has been flipped. To judge a bid it asks: my own stack is safe if it holds
   no skull; each other card I would have to flip is a skull with probability about 1 / (coasters that player still owns). Easy bids on a
   hunch, medium bids what its estimate backs at even odds, hard needs better odds but bluffs now and then with a skull on top. */
function successProb(v, bid) {
  const me = v.me, mine = v.myStack || [];
  if (mine.includes("skull")) return mine.length >= bid ? 0 : 0;
  let need = bid - mine.length; if (need <= 0) return 1;
  // candidate flips from other players: the k-th card down in a stack of c is a skull with probability about 1/owned; take the safest cards first
  const pool = []; v.stacks.forEach((st, i) => { if (i === me) return; const owned = Math.max(1, v.coastersLeft[i]); for (let k = 0; k < st.unflipped; k++) pool.push(1 / owned); });
  if (pool.length < need) return 0;
  pool.sort((a, b) => a - b); let pr = 1; for (let k = 0; k < need; k++) pr *= 1 - pool[k]; return pr;
}
const TUNE = {                                                            // thr: needed success chance; seedSkull: chance the first coaster is the skull; raise: chance to keep bidding; open: chance to bid instead of adding; bluff: skull on top later
  easy:   { thr: 0.1,  seedSkull: 0.5, raise: 0.6, open: 0.5,  bluff: 0 },
  medium: { thr: 0.5,  seedSkull: 0.2, raise: 0.9, open: 0.65, bluff: 0 },
  hard:   { thr: 0.5,  seedSkull: 0.2, raise: 0.9, open: 0.65, bluff: 0.1 }
};
function botDecide(v, level, mem, rng) {
  const me = v.me, pick = a => a[Math.floor(rnd(rng) * a.length)], hand = v.myHand || [], total = v.totalCoasters, T = TUNE[level] || TUNE.medium, thr = T.thr;
  if (v.phase === "result") return { type: "next" };
  if (v.phase === "seed") {
    const sk = hand.includes("skull") && rnd(rng) < T.seedSkull;
    return { type: "placeCoaster", card: sk ? "skull" : hand.includes("rose") ? "rose" : "skull" };
  }
  if (v.phase === "flip") {
    const mine = v.stacks[me]; if (mine.unflipped > 0) return { type: "flip", targetPlayer: me };
    const cand = v.stacks.map((st, i) => ({ i, st })).filter(x => x.i !== me && x.st.unflipped > 0);
    if (level === "easy") return { type: "flip", targetPlayer: pick(cand).i };
    cand.sort((a, b) => (1 / Math.max(1, v.coastersLeft[a.i]) - 1 / Math.max(1, v.coastersLeft[b.i])) || (a.st.count - b.st.count));     // safest first: the player who owns most coasters
    return { type: "flip", targetPlayer: cand[0].i };
  }
  const myStack = v.myStack || [], safeOwn = !myStack.includes("skull");
  if (v.phase === "bid") {
    const raise = v.highestBid + 1;
    if (raise <= total && successProb(v, raise) >= thr && safeOwn && rnd(rng) < T.raise) return { type: "bid", amount: raise };
    return { type: "pass" };
  }
  // phase "place": add a coaster or open the bid
  let best = 0; for (let b = 1; b <= total; b++) if (successProb(v, b) >= thr) best = b;
  const canAdd = hand.length > 0, bidNow = best >= 1 && safeOwn && (!canAdd || rnd(rng) < T.open || total >= 2 * v.stacks.length);
  if (bidNow && best >= 1) return { type: "bid", amount: level === "hard" ? best : Math.max(1, Math.min(best, (myStack.length || 1) + (level === "easy" ? 0 : 1))) };
  if (!canAdd) return { type: "bid", amount: 1 };
  const bluff = hand.includes("skull") && !myStack.includes("skull") && myStack.length >= 1 && rnd(rng) < T.bluff;
  return { type: "placeCoaster", card: bluff ? "skull" : hand.includes("rose") ? "rose" : "skull" };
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
    if (e.type === "bidMade") most(e.player, "bid", e.amount);
    if (e.type === "coasterFlipped" && e.card === "skull" && e.target !== e.challenger) add(e.target, "traps");
    if (e.type === "coasterFlipped" && e.card === "skull" && e.target === e.challenger) add(e.challenger, "own");
    if (e.type === "challengeResolved" && e.succeeded) { add(e.challenger, "made"); most(e.challenger, "flips", s0.bid); }
  });
}
function awards(s) {
  const z = prizes(s);
  z.top("flips", 4, "Nerves of steel", "Turned over {n} roses in a row");
  z.top("traps", 1, "Set the trap", "Caught others with the skull {n} times");
  z.top("bid", 4, "Big talker", "Bid as high as {n}");
  z.top("own", 1, "Own goal", "Flipped their own skull {n} times");
  return z.out;
}
const autoNext = s => (s.phase === "result" ? { key: "round" + s.round, seat: s.turn, action: { type: "next" }, after: 2200 } : null);

const GameEngine = {
  id: "skull", minPlayers: 3, maxPlayers: 6,
  newGame, view, actions, act: counted, awards, autoNext, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.points;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    const w = s.winner;
    if (w === 0 || w > 0) { out.forEach(g => { const k = g.indexOf(w); if (k >= 0) g.splice(k, 1); }); out.unshift([w]); }
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["targetWins"],
  botLevels: ["easy", "medium", "hard"], botDecide, TUNE
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
