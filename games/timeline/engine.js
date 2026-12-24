/* Chronicle Line: rules engine. Contract: games/timeline/BRIEF.md. Pure functions, no DOM, no Math.random.
   Curators take turns placing an event card into a shared timeline. A right slot scores a point, a wrong slot costs a life. */
(function (root) {
"use strict";

const EVENTS = typeof require === "function" ? require("./content/events.json") : (root.GameContent || {})["timeline/events"] || [];
const CATEGORIES = ["inventions", "movies", "history", "science", "culture"];

function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const card = c => ({ title: c.title, year: c.year, category: c.category });

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(2, Math.min(8, config.players | 0 || 2)), o = Object.assign({ lives: 3, targetScore: 8, category: "all" }, config.options);
  const lives = [2, 3, 4].includes(+o.lives) ? +o.lives : 3, target = [6, 8, 12].includes(+o.targetScore) ? +o.targetScore : 8;
  const category = CATEGORIES.includes(o.category) ? o.category : "all";
  const pool = EVENTS.filter(e => category === "all" || e.category === category);
  const deck = shuffle(pool.length >= n + 10 ? pool : EVENTS, rng).map(card);
  const anchor = deck.pop(), active = deck.pop();
  return {
    n, names: (config.names || []).slice(0, n).concat(Array.from({ length: Math.max(0, n - (config.names || []).length) }, (_, i) => "Curator " + (config.names ? config.names.length + i + 1 : i + 1))),
    options: { lives, targetScore: target, category }, timeline: [anchor], deck, active, turn: 0, round: 1, phase: "place",
    lives: Array(n).fill(lives), scores: Array(n).fill(0), eliminated: Array(n).fill(false), last: null, winner: null
  };
}

function view(s, p) {
  const reveal = s.phase !== "place";
  const v = {
    id: "timeline", phase: s.phase, round: s.round, turn: s.turn, me: p, names: s.names.slice(), options: Object.assign({}, s.options),
    timeline: s.timeline.map(c => ({ title: c.title, year: c.year, category: c.category })),
    activeCard: reveal ? card(s.active) : { title: s.active.title, category: s.active.category },
    lives: s.lives.slice(), scores: s.scores.slice(), eliminated: s.eliminated.slice()
  };
  if (reveal && s.last) v.lastPlacement = JSON.parse(JSON.stringify(s.last));
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

/* the slots where the year fits (ties with neighbours count as right) */
function validSlots(timeline, year) { const out = []; for (let i = 0; i <= timeline.length; i++) if ((i === 0 || timeline[i - 1].year <= year) && (i === timeline.length || year <= timeline[i].year)) out.push(i); return out; }

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "result") return [{ type: "next" }];
  return p === s.turn ? Array.from({ length: s.timeline.length + 1 }, (_, slot) => ({ type: "place", slot })) : [];
}

function best(s) {                                                          // the winner when the game ends: score, then lives, then earlier seat
  let w = -1; for (let i = 0; i < s.n; i++) if (w < 0 || s.scores[i] > s.scores[w] || (s.scores[i] === s.scores[w] && s.lives[i] > s.lives[w])) w = i; return w;
}

function act(s, p, a) {
  if (s.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a slot on the timeline.");
  if (a.type === "place") {
    if (s.phase !== "place") throw new Error("Tap Next to move on.");
    if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
    if (!Number.isInteger(a.slot) || a.slot < 0 || a.slot > s.timeline.length) throw new Error("Pick one of the gaps in the timeline.");
    const c = s.active, ok = validSlots(s.timeline, c.year), correct = ok.includes(a.slot), correctSlot = correct ? a.slot : ok[0];
    const ns = Object.assign({}, s, { timeline: s.timeline.slice(), lives: s.lives.slice(), scores: s.scores.slice(), eliminated: s.eliminated.slice(), phase: "result" });
    ns.timeline.splice(correct ? a.slot : correctSlot, 0, card(c));
    const events = [{ type: "cardPlaced", player: p, chosenSlot: a.slot, correctSlot, correct, year: c.year }];
    if (correct) ns.scores[p]++; else { ns.lives[p]--; events.push({ type: "lifeLost", player: p, livesLeft: ns.lives[p] }); if (ns.lives[p] <= 0) ns.eliminated[p] = true; }
    ns.last = { player: p, chosenSlot: a.slot, correctSlot, correct, card: card(c) };
    return { state: ns, events };
  }
  if (a.type === "next") {
    if (s.phase !== "result") throw new Error("Place the card first.");
    const alive = s.eliminated.map((e, i) => (e ? -1 : i)).filter(i => i >= 0);
    const reached = s.scores.some(x => x >= s.options.targetScore), done = reached || alive.length <= 1 || s.deck.length === 0;
    if (done) {
      const w = alive.length === 1 && !reached ? alive[0] : best(s);
      return { state: Object.assign({}, s, { phase: "over", winner: w, round: s.round }), events: [{ type: "gameOver", winner: w }] };
    }
    let t = s.turn; do { t = (t + 1) % s.n; } while (s.eliminated[t]);
    const deck = s.deck.slice(), next = deck.pop();
    return { state: Object.assign({}, s, { deck, active: next, turn: t, phase: "place", round: s.round + 1 }), events: [{ type: "cardDrawn", player: t, title: next.title, category: next.category }] };
  }
  throw new Error("Place the card or tap Next.");
}

/* ---------------- computer players ----------------
   A computer curator "remembers" each year with an error: easy is off by decades, medium by a few years, hard is nearly exact. It then
   picks the slot that fits what it remembers. (It knows nothing the card on screen does not show: only the title and the category.) */
const SPREAD = { easy: 45, medium: 12, hard: 3 };
function gauss(rng) { let u = 0, v = 0; while (!u) u = rng(); while (!v) v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "result") return { type: "next" };
  const known = EVENTS.find(e => e.title === v.activeCard.title), tl = v.timeline;
  if (!known) return { type: "place", slot: Math.floor(rng() * (tl.length + 1)) };
  const guess = known.year + gauss(rng) * SPREAD[level];
  let slot = 0; while (slot < tl.length && tl[slot].year <= guess) slot++;
  return { type: "place", slot };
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
    if (e.type !== "cardPlaced") return;
    if (e.correct) { add(p, "run"); most(p, "best", st[p].run); if (s0.timeline.length >= 6) add(p, "hard"); }
    else { st[p].run = 0; most(p, "off", Math.abs(e.chosenSlot - e.correctSlot)); }
  });
}
function awards(s) {
  const z = prizes(s);
  z.top("best", 3, "On a roll", "Placed {n} in a row");
  z.top("hard", 2, "Sharp historian", "Fitted {n} into a crowded timeline");
  z.top("off", 4, "Time traveller", "Missed by {n} places");
  return z.out;
}
const autoNext = s => (s.phase === "result" ? { key: "card" + s.round, seat: s.turn, action: { type: "next" }, after: 3200 } : null);

const GameEngine = {
  id: "timeline", minPlayers: 2, maxPlayers: 8,
  newGame, view, actions, act: counted, awards, autoNext, isOver: s => s.phase === "over",
  ranking: s => {                                          // score, then lives (the engine's own tie-break); only a full tie shares a place
    const val = s.scores.map((x, i) => x * 1000 + s.lives[i]), out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out;
  },
  waitingOn: s => (s.phase === "over" ? [] : s.phase === "result" ? [s.turn] : [s.turn]),
  autoplay: (s, p) => (s.phase === "over" ? null : s.phase === "result" ? { type: "next" } : p === s.turn ? { type: "place", slot: s.timeline.length >> 1 } : null),
  onlineOptions: ["lives", "targetScore", "category"],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
