/* Liar's Dice: rules engine. Contract: games/dice/BRIEF.md. Pure functions, no DOM, no Math.random.
   Everyone rolls under a cup. Bid how many dice of a face are on the whole table, or call the last bid a lie. Whoever is wrong loses a die. */
(function (root) {
"use strict";

const MAXQ = 200;
const rollDice = (n, rng) => Array.from({ length: n }, () => 1 + Math.floor(rng() * 6));
const alive = s => s.counts.map((c, i) => (c > 0 ? i : -1)).filter(i => i >= 0);
const total = s => s.counts.reduce((a, b) => a + b, 0);
function nextAlive(s, from) { for (let k = 1; k <= s.n; k++) { const i = (from + k) % s.n; if (s.counts[i] > 0) return i; } return from; }
function higher(bid, qty, face) { return !bid || qty > bid.qty || (qty === bid.qty && face > bid.face); }

function startRound(s, starter, rng, events) {
  const dice = s.counts.map(c => rollDice(c, rng));
  events.push({ type: "rolled" });
  const first = s.counts[starter] > 0 ? starter : nextAlive(s, starter);
  return Object.assign({}, s, { dice, phase: "rolling", seen: s.counts.map(c => c === 0), starter: first, turn: first, bid: null, history: [], reveal: null, round: s.round + 1 });
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(2, Math.min(8, config.players | 0 || 2)), o = Object.assign({ startDice: 5, onesWild: true }, config.options);
  const sd = Math.max(1, Math.min(8, o.startDice | 0 || 5));
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const s = { n, names, outOrder: [], options: { startDice: sd, onesWild: o.onesWild !== false && o.onesWild !== "false" }, counts: Array(n).fill(sd), round: 0, winner: null };
  return startRound(s, 0, rng, []);
}

function view(s, p) {
  const v = { id: "dice", phase: s.phase, me: p, turn: s.turn, names: s.names.slice(), options: Object.assign({}, s.options), diceCounts: s.counts.slice(),
    bid: s.bid ? Object.assign({}, s.bid) : null, history: s.history.map(b => Object.assign({}, b)), round: s.round };
  if (p != null && (s.phase === "rolling" || s.phase === "bidding") && s.counts[p] > 0) v.myDice = s.dice[p].slice();
  if (s.phase === "rolling") v.seen = s.seen.slice();
  if (s.reveal) v.reveal = JSON.parse(JSON.stringify(s.reveal));
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function legalBids(s) {
  const out = [], T = total(s), minFace = s.options.onesWild ? 2 : 1;
  for (let q = 1; q <= T; q++) for (let f = minFace; f <= 6; f++) if (higher(s.bid, q, f)) out.push({ type: "bid", qty: q, face: f });
  return out;
}
function actions(s, p) {
  if (s.phase === "rolling") return s.counts[p] > 0 && !s.seen[p] ? [{ type: "seen" }] : [];
  if (s.phase === "bidding") return p === s.turn ? legalBids(s).concat(s.bid ? [{ type: "call" }] : []) : [];
  if (s.phase === "reveal") return [{ type: "next" }];
  return [];
}

function act(s, p, a, rng) {
  if (s.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const events = [];
  if (a.type === "seen") {
    if (s.phase !== "rolling") throw new Error("Everyone has already looked at their dice.");
    if (s.counts[p] === 0) throw new Error("You are out of dice.");
    if (s.seen[p]) throw new Error("You already looked at your dice.");
    const seen = s.seen.slice(); seen[p] = true; const all = seen.every(x => x);
    const ns = Object.assign({}, s, { seen });
    if (all) { ns.phase = "bidding"; ns.turn = s.starter; }
    else { let t = s.starter; for (let k = 0; k < s.n && seen[t]; k++) t = (t + 1) % s.n; ns.turn = t; }
    return { state: ns, events };
  }
  if (a.type === "bid") {
    if (s.phase !== "bidding") throw new Error("You cannot bid right now.");
    if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
    const q = a.qty, f = a.face;
    if (!Number.isInteger(q) || !Number.isInteger(f) || q < 1 || f < 1 || f > 6) throw new Error("Choose a quantity and a face from 1 to 6.");
    if (q > total(s)) throw new Error("There are only " + total(s) + " dice on the table.");
    if (f === 1 && s.options.onesWild) throw new Error("1s are wild, so you cannot bid on them. Bid on 2 to 6.");
    if (!higher(s.bid, q, f)) throw new Error("Raise the quantity, or keep it and raise the face. The bid is " + s.bid.qty + " × " + s.bid.face + ".");
    events.push({ type: "bid", player: p, qty: q, face: f });
    return { state: Object.assign({}, s, { bid: { by: p, qty: q, face: f }, history: s.history.concat([{ by: p, qty: q, face: f }]), turn: nextAlive(s, p) }), events };
  }
  if (a.type === "call") {
    if (s.phase !== "bidding") throw new Error("You cannot call right now.");
    if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
    if (!s.bid) throw new Error("There is no bid to call yet. Make the first bid.");
    const f = s.bid.face; let counted = 0;
    s.dice.forEach(d => d.forEach(x => { if (x === f || (s.options.onesWild && x === 1)) counted++; }));
    const bidTrue = counted >= s.bid.qty, loser = bidTrue ? p : s.bid.by;
    const counts = s.counts.slice(); counts[loser]--;
    events.push({ type: "called", player: p });
    const reveal = { dice: s.dice.map(d => d.slice()), counted, bidTrue, loser };
    events.push({ type: "revealed", dice: reveal.dice, counted, bidTrue, loser }, { type: "lostDie", player: loser });
    if (counts[loser] === 0) events.push({ type: "eliminated", player: loser });
    const outOrder = counts[loser] === 0 ? (s.outOrder || []).concat([[loser]]) : (s.outOrder || []);
    return { state: Object.assign({}, s, { counts, outOrder, phase: "reveal", reveal, turn: loser }), events };
  }
  if (a.type === "next") {
    if (s.phase !== "reveal") throw new Error("Nothing to move on from yet.");
    const live = alive(s);
    if (live.length <= 1) { events.push({ type: "gameOver", winner: live[0] }); return { state: Object.assign({}, s, { phase: "over", winner: live[0] }), events }; }
    return { state: startRound(s, s.reveal.loser, rng || Math.random, events), events };
  }
  throw new Error("Choose a move.");
}

const waitingOn = s => (s.phase === "over" ? [] : s.phase === "rolling" ? s.seen.map((x, i) => (x ? -1 : i)).filter(i => i >= 0) : [s.turn]);
function autoplay(s, p) {
  if (s.phase === "rolling") return !s.seen[p] && s.counts[p] > 0 ? { type: "seen" } : null;
  if (s.phase === "reveal") return { type: "next" };
  if (s.phase !== "bidding" || p !== s.turn) return null;
  const b = legalBids(s); return b.length ? b[0] : { type: "call" };
}

/* ---------------- computer players ----------------
   A bot knows its own dice and the public bids. It works out how likely a bid is to be true: each hidden die matches a face with
   probability 1/6 (1/3 when 1s are wild). People bid on what they hold, so a bid is more likely true than chance says: medium and hard
   give the faces others have bid a small boost, and wait for stronger evidence before calling. Easy mostly takes the bid that matches
   its own dice; medium plays the odds; hard also reads the table closely and bluffs a little. */
const rnd = rng => (rng || Math.random)();
function binomTail(n, p, k) {                                      // P(X >= k), X ~ Binomial(n, p)
  if (k <= 0) return 1; if (k > n) return 0;
  let sum = 0, c = 1;                                              // c = C(n, i)
  for (let i = 0; i <= n; i++) { if (i >= k) sum += c * Math.pow(p, i) * Math.pow(1 - p, n - i); c = c * (n - i) / (i + 1); }
  return sum;
}
function pTrue(v, qty, face, hint) {
  const wild = v.options.onesWild, mine = (v.myDice || []).filter(x => x === face || (wild && x === 1)).length;
  const hidden = v.diceCounts.reduce((a, b) => a + b, 0) - (v.myDice || []).length;
  let p = wild && face !== 1 ? 1 / 3 : 1 / 6;
  if (hint) { const said = v.history.filter(b => b.by !== v.me && b.face === face).length; p = Math.min(0.6, p + hint * said); }
  return binomTail(hidden, p, qty - mine);
}
function botDecide(v, level, mem, rng) {
  if (v.phase === "rolling") return { type: "seen" };
  if (v.phase === "reveal") return { type: "next" };
  const hint = { easy: 0, medium: 0.03, hard: 0.06 }[level], T = v.diceCounts.reduce((a, b) => a + b, 0), minFace = v.options.onesWild ? 2 : 1;
  const bids = []; for (let q = 1; q <= T; q++) for (let f = minFace; f <= 6; f++) if (higher(v.bid, q, f)) bids.push({ type: "bid", qty: q, face: f, p: pTrue(v, q, f, hint) });
  const callP = v.bid ? 1 - pTrue(v, v.bid.qty, v.bid.face, hint) : 0;                  // chance the last bid is a lie
  const callAt = { easy: 0.75, medium: 0.6, hard: 0.7 }[level] + (level === "easy" ? (rnd(rng) - 0.5) * 0.4 : 0);
  if (v.bid && (callP >= callAt || !bids.length)) return { type: "call" };
  if (!bids.length) return { type: "call" };
  bids.sort((a, b) => a.qty - b.qty || a.face - b.face);
  const mineCount = f => (v.myDice || []).filter(x => x === f || (v.options.onesWild && x === 1)).length;
  if (level === "easy") {                                            // raise by one in the face it holds most of
    const best = [2, 3, 4, 5, 6].sort((a, b) => mineCount(b) - mineCount(a))[0];
    const own = bids.filter(b => b.face === best).slice(0, 2); const pool = own.length ? own : bids.slice(0, 3);
    return { type: "bid", qty: pool[Math.floor(rnd(rng) * pool.length)].qty, face: pool[0].face === best ? best : pool[Math.floor(rnd(rng) * pool.length)].face };
  }
  const safe = bids.filter(b => b.p >= (level === "hard" ? 0.55 : 0.5)).sort((a, b) => a.qty - b.qty || a.face - b.face);
  const pickFrom = safe.length ? safe : bids.slice().sort((a, b) => b.p - a.p).slice(0, 2);
  if (level === "hard" && rnd(rng) < 0.12) { const risky = bids.filter(b => b.p >= 0.3 && b.p < 0.55); if (risky.length) { const b = risky[Math.floor(rnd(rng) * risky.length)]; return { type: "bid", qty: b.qty, face: b.face }; } }
  // among the plausible bids prefer a modest raise, and break ties toward faces we hold
  const top = pickFrom.slice(0, 4).sort((a, b) => (b.p + 0.03 * mineCount(b.face)) - (a.p + 0.03 * mineCount(a.face)));
  const b = top[0]; return { type: "bid", qty: b.qty, face: b.face };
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
  if (a && a.type === "bid") most(p, "bid", a.qty);
  ev.forEach(e => {
    if (e.type !== "revealed") return;
    if (e.loser !== p) add(p, "calls"); else add(p, "miscalls");
    if (e.loser === s0.bid.by) add(e.loser, "caught"); else add(s0.bid.by, "stood");
    if (e.counted === s0.bid.qty) add(s0.bid.by, "exact");
  });
}
function awards(s) {
  const z = prizes(s);
  z.top("exact", 1, "Dead on", "Bid the exact count {n} times");
  z.top("calls", 2, "Lie detector", "Called {n} bluffs correctly");
  z.top("stood", 2, "Solid as a rock", "Had {n} bids challenged and they held");
  z.top("bid", 6, "Big talker", "Bid as high as {n} dice");
  z.top("caught", 2, "Caught out", "Had {n} bids called and lost");
  z.top("miscalls", 2, "Quick to doubt", "Called a true bid {n} times");
  return z.out;
}
const autoNext = s => (s.phase === "reveal" ? { key: "cups" + s.round, seat: s.turn, action: { type: "next" }, after: 2200 + 170 * ((s.reveal && s.reveal.counted) || 0) + 140 * s.n } : null);

const GameEngine = {
  id: "dice", minPlayers: 2, maxPlayers: 8,
  newGame, view, actions, act: counted, awards, autoNext, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.counts;                                         // higher is better
    const gone = new Set([].concat(...(s.outOrder || []))), out = [];
    val.map((_, i) => i).filter(i => !gone.has(i) || i === s.winner).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    const w = s.winner;
    if (w === 0 || w > 0) { out.forEach(g => { const k = g.indexOf(w); if (k >= 0) g.splice(k, 1); }); out.unshift([w]); }
    (s.outOrder || []).slice().reverse().forEach(grp => { const g = grp.filter(i => i !== s.winner); if (g.length) out.push(g.slice().sort((a, b) => a - b)); });   // last one out ranks highest
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["startDice", "onesWild"],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
