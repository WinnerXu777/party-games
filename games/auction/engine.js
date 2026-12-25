/* Blind Auction: rules engine. Contract: games/auction/BRIEF.md. Pure functions, no DOM, no Math.random.
   Everyone bids in secret for each lot. luxury and mystery lots go to the strictly highest bidder (a tie is a no-sale). A cursed lot falls on the strictly
   lowest bidder, who pays nothing; everyone else pays their bid (a tie for lowest: the curse fizzles and everyone still pays). At the end the poorest are out. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function allLots() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/lots.json").lots; } catch (e) {} }
  return (root.GameContent && root.GameContent["auction/lots"] && root.GameContent["auction/lots"].lots) || [];
}
const sum = a => a.reduce((x, y) => x + y, 0);
const estate = s => s.collections.map(c => sum(c.map(l => l.value)));

function newGame(config, rng) {
  const n = Math.max(3, Math.min(8, config.players | 0 || 3)), o = Object.assign({ startingCoins: 100, rounds: 8 }, config.options), pool = allLots();
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Bidder " + (names.length + 1));
  const coins = Math.max(20, Math.min(500, +o.startingCoins | 0 || 100)), rounds = Math.max(3, Math.min(12, Math.min(+o.rounds | 0 || 8, pool.length)));
  // a balanced mix: roughly half luxury, a quarter cursed, a quarter mystery, in random order
  const skip = new Set((config.options && config.options.avoid) || []), share = { luxury: rounds - 2 * Math.round(rounds / 4), cursed: Math.round(rounds / 4), mystery: Math.round(rounds / 4) };
  const by = k => { const all = pool.filter(l => l.kind === k), fresh = all.filter(l => !skip.has(pool.indexOf(l))); return shuffle(fresh.length >= share[k] ? fresh : all, rng); }, lux = by("luxury"), cur = by("cursed"), mys = by("mystery");
  const nc = Math.round(rounds / 4), nm = Math.round(rounds / 4), nl = rounds - nc - nm;
  const lots = shuffle([].concat(lux.slice(0, nl), cur.slice(0, nc), mys.slice(0, nm)), rng).map(l => ({ name: l.name, kind: l.kind, value: l.value, blurb: l.blurb }));
  // the Midnight Lot breaks up the run: in a full-length sale one mystery crate counts double and comes up halfway
  if (rounds >= 6) {
    const i = lots.findIndex(l => l.kind === "mystery");
    if (i >= 0) { const g = lots.splice(i, 1)[0]; g.value *= 2; g.grand = true; lots.splice(Math.floor(rounds / 2), 0, g); }
  }
  return { n, names, options: { startingCoins: coins, rounds }, history: [], lots, coins: Array(n).fill(coins), collections: Array.from({ length: n }, () => []), round: 1, phase: "reveal", bids: Array(n).fill(null), outcome: null, eliminated: [], winner: null };
}

const auctioneer = s => (s.round - 1) % s.n;
function lotView(s, hide) { const l = s.lots[s.round - 1]; return { name: l.name, kind: l.kind, grand: !!l.grand, blurb: l.blurb, value: l.kind === "mystery" && hide ? null : l.value }; }

function view(s, p) {
  const seat = p != null && p >= 0 && p < s.n ? p : null, hide = s.phase === "reveal" || s.phase === "bid";
  const v = {
    id: "auction", phase: s.phase, round: s.round, totalRounds: s.options.rounds, me: seat, names: s.names.slice(), options: clone(s.options), auctioneer: auctioneer(s),
    lot: lotView(s, hide), coins: s.coins.slice(), estate: estate(s), collections: clone(s.collections), hasBid: s.bids.map(b => b != null),
    myBid: s.phase === "bid" && seat != null && s.bids[seat] != null ? s.bids[seat] : null
  };
  if (s.phase === "gavel" || s.phase === "over") { v.bids = s.bids.slice(); v.outcome = clone(s.outcome); }
  if (s.phase === "over") { v.eliminated = s.eliminated.slice(); v.winner = s.winner; }
  return v;
}

function actions(s, p) {
  if (s.phase === "reveal") return [{ type: "openBidding" }];
  if (s.phase === "gavel") return [{ type: "next" }];
  if (s.phase !== "bid" || s.bids[p] != null) return [];
  return [...new Set([0, Math.floor(s.coins[p] / 2), s.coins[p]])].map(amount => ({ type: "bid", amount }));
}

function resolve(s, events) {
  const lot = s.lots[s.round - 1], bids = s.bids.map(Number), n = s.n, paid = Array(n).fill(0); let status, winner = null;
  if (lot.kind === "cursed") {
    const low = Math.min(...bids), lows = bids.map((b, i) => (b === low ? i : -1)).filter(i => i >= 0);
    if (lows.length === 1) { status = "cursed"; winner = lows[0]; bids.forEach((b, i) => { if (i !== winner) paid[i] = b; }); s.collections[winner].push({ name: lot.name, kind: lot.kind, value: lot.value }); }
    else { status = "fizzled"; bids.forEach((b, i) => { paid[i] = b; }); }
  } else {
    const hi = Math.max(...bids), his = bids.map((b, i) => (b === hi ? i : -1)).filter(i => i >= 0);
    if (his.length === 1) { status = "sold"; winner = his[0]; paid[winner] = hi; s.collections[winner].push({ name: lot.name, kind: lot.kind, value: lot.value }); }
    else status = "no_sale";
  }
  paid.forEach((c, i) => { s.coins[i] -= c; });
  s.outcome = { status, winner, paid, revealedValue: lot.value }; s.phase = "gavel";
  s.history = (s.history || []).concat([{ status, winner, paid: paid.slice(), value: lot.value, kind: lot.kind }]);
  events.push({ type: "gavelFall", status, winner, revealedValue: lot.value });
}

function finish(s, events) {
  const lo = Math.min(...s.coins), tied = s.coins.filter(c => c === lo).length;
  s.eliminated = tied === s.n ? [] : s.coins.map((c, i) => (c === lo ? i : -1)).filter(i => i >= 0);
  const est = estate(s); let best = null;
  for (let i = 0; i < s.n; i++) { if (s.eliminated.includes(i)) continue;
    if (best == null || est[i] > est[best] || (est[i] === est[best] && s.coins[i] > s.coins[best])) best = i; }
  s.winner = best; s.phase = "over"; events.push({ type: "auctionOver", eliminated: s.eliminated.slice(), winner: s.winner });
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The auction is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "reveal") {
    if (a.type !== "openBidding") throw new Error("Open the bidding first.");
    s.phase = "bid"; return { state: s, events: [{ type: "lotRevealed", round: s.round, kind: s.lots[s.round - 1].kind }] };
  }
  if (s.phase === "gavel") {
    if (a.type !== "next") throw new Error("Continue to the next lot.");
    if (s.round >= s.options.rounds) { finish(s, events); return { state: s, events }; }
    s.round++; s.phase = "reveal"; s.bids = Array(s.n).fill(null); s.outcome = null; events.push({ type: "lotRevealed", round: s.round, kind: s.lots[s.round - 1].kind }); return { state: s, events };
  }
  if (a.type !== "bid") throw new Error("Place a bid.");
  if (p == null || p < 0 || p >= s.n) throw new Error("Only bidders can bid.");
  if (s.bids[p] != null) throw new Error("You have already locked in your bid.");
  const amount = Number(a.amount);
  if (a.amount === "" || a.amount == null || !Number.isInteger(amount)) throw new Error("Enter a whole number of coins.");
  if (amount < 0) throw new Error("A bid cannot be less than 0.");
  if (amount > s.coins[p]) throw new Error("You only have " + s.coins[p] + " coins.");
  s.bids[p] = amount; events.push({ type: "bidLocked", player: p });
  if (s.bids.every(b => b != null)) resolve(s, events);
  return { state: s, events };
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "bid") return s.bids.map((b, i) => (b == null ? i : -1)).filter(i => i >= 0);
  return [auctioneer(s)];
}
function autoplay(s, p) { return s.phase === "reveal" ? { type: "openBidding" } : s.phase === "gavel" ? { type: "next" } : { type: "bid", amount: 0 }; }

/* ---------------- computer players ----------------
   easy bids at random. medium bids a fixed share of a lot's value, keeps a little in reserve, and bids 0 on cursed lots almost always. hard also learns from the
   revealed bids (what a winning bid has cost as a share of the lot's value; what the lowest bid on a cursed lot has been), watches the coin standings so it
   is never the poorest at the end, and counts a mystery lot at the average mystery value. */
const MYSTERY_EV = 16;
const TUNE = { medium: { share: 0.75, noise: 0.18 }, hard: { share: 0.7, noise: 0.08 } };
function botObserve(v, events, level, mem) {
  if (level !== "hard" || v.phase !== "gavel" || !v.bids || !v.outcome) return;
  if (!(events || []).some(e => e.type === "gavelFall")) return;
  const me = v.me, others = v.bids.filter((b, i) => i !== me), val = v.lot.value;
  mem.ratios = mem.ratios || []; mem.lows = mem.lows || [];
  if (v.lot.kind === "cursed") { mem.lows.push(Math.min(...others)); if (mem.lows.length > 8) mem.lows.shift(); }
  else if (val > 0) { mem.ratios.push(Math.max(...others) / val); if (mem.ratios.length > 10) mem.ratios.shift(); }
}
function botDecide(v, level, mem, rng) {
  if (v.phase === "reveal") return { type: "openBidding" };
  if (v.phase === "gavel") return { type: "next" };
  const r = rng || Math.random, me = v.me, c = v.coins[me], R = v.totalRounds - v.round + 1, others = v.coins.filter((x, i) => i !== me), minO = Math.min(...others), lot = v.lot;
  const ret = amount => ({ type: "bid", amount: Math.max(0, Math.min(c, Math.round(amount))) });
  if (level === "easy") {
    if (lot.kind === "cursed") return ret(r() < 0.45 ? 0 : r() * 4);
    return ret(r() * Math.min(c, (lot.value == null ? MYSTERY_EV * (lot.grand ? 2 : 1) : lot.value) * 1.1));
  }
  const T = TUNE[level] || TUNE.medium;
  if (lot.kind === "cursed") {
    if (level === "hard") {
      const lows = (mem && mem.lows) || [], pred = lows.length ? lows.slice().sort((a, b) => a - b)[Math.floor(lows.length / 2)] : 0, curse = -lot.value;
      if (pred >= 1 && R > 1) { const b = pred + 1; if (b * 0.6 < curse * 0.7 && b <= c * 0.25) return ret(b); }
      return ret(0);
    }
    return ret(r() < 0.85 ? 0 : 1 + r() * 2);
  }
  const value = lot.value == null ? MYSTERY_EV * (lot.grand ? 2 : 1) : lot.value;
  if (value <= 0) return ret(0);
  let share = T.share;
  if (level === "hard" && mem && mem.ratios && mem.ratios.length >= 2) { const avg = mem.ratios.reduce((a, b) => a + b, 0) / mem.ratios.length; share = Math.max(0.35, Math.min(0.9, avg * 1.12 + 0.04)); }
  let bid = value * share * (1 + (r() - 0.5) * 2 * T.noise);
  if (lot.kind === "mystery") bid *= level === "hard" ? 0.9 : 1;
  const reserve = Math.min(c, (R - 1) * (level === "hard" ? 2 : 3));            // keep something for the lots still to come
  let cap = c - reserve;
  if (level === "hard") {                                                        // the poorest player at the end is out: stay clear of the poorest rival once the end is near
    const margin = R <= 1 ? 1 : R === 2 ? 2 : R === 3 ? 0 : -99;
    if (margin > -99) cap = Math.min(cap, Math.max(0, c - minO - margin));
    if (R > 1 && c <= minO) cap = Math.min(cap, Math.max(0, c * 0.5));
  } else if (R <= 2) { const floor = minO * 0.75; if (c - bid < floor && c > floor) cap = Math.max(0, c - floor); }
  return ret(Math.min(bid, cap, value * 0.97));
}

/* The pauses that only need pressing on: the lot on the block, and the fall of the gavel. */
function autoNext(s) {
  if (s.phase === "reveal") return { key: "l" + s.round, seat: auctioneer(s), action: { type: "openBidding" }, after: 2500 };
  if (s.phase === "gavel") return { key: "g" + s.round, seat: auctioneer(s), action: { type: "next" }, after: 3000 + s.n * 700 };
  return null;
}
const used = s => { const seen = new Set(s.lots.slice(0, s.round).map(l => l.name)); return allLots().map((l, i) => (seen.has(l.name) ? i : -1)).filter(i => i >= 0); };
function awards(s) {
  const h = s.history || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const spent = seats.map(i => sum(h.map(r => r.paid[i]))), curses = seats.map(i => h.filter(r => r.status === "cursed" && r.winner === i).length);
  const give = (vals, pick, least, title, detail) => { const list = vals.filter(x => x != null); if (!list.length) return; const m = pick(...list); if (pick === Math.max && m < least) return; vals.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  give(seats.map(i => Math.max(0, ...h.filter(r => r.status === "sold" && r.winner === i).map(r => r.paid[i]))), Math.max, 1, "Highest hammer", "Paid {n} coins for one lot");
  give(spent, Math.max, 1, "Big spender", "Spent {n} coins in all");
  give(curses, Math.max, 1, "Curse magnet", "Cursed relics taken home: {n}");
  give(seats.map(i => h.filter(r => r.status === "sold" && r.winner === i && r.kind === "mystery").length), Math.max, 1, "Crate digger", "Mystery crates won: {n}");
  give(s.coins.slice(), Math.max, 1, "Deep pockets", "Left with {n} coins");
  give(seats.map(i => (curses[i] ? null : spent[i])), Math.min, 0, "Careful hand", "Never cursed, spent only {n}");
  return out;
}
const GameEngine = {
  id: "auction", minPlayers: 3, maxPlayers: 8,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.collections.map((c, i) => (s.eliminated.includes(i) ? -1e9 : 0) + c.reduce((a, l) => a + l.value, 0));                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    const w = s.winner;
    if (w === 0 || w > 0) { out.forEach(g => { const k = g.indexOf(w); if (k >= 0) g.splice(k, 1); }); out.unshift([w]); }
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, autoNext, used, awards, onlineOptions: ["rounds", "startingCoins"],
  botLevels: ["easy", "medium", "hard"], botDecide, botObserve
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
