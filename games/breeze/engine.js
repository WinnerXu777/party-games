/* Bullseye Breeze: rules engine. Contract: games/breeze/BRIEF.md.
   Pure functions: no DOM, no Math.random, no Date.now. Everyone secretly looses one arrow at the same target in the same wind; when the last player has
   let go, every arrow lands at once and the points are public. A shot carries the tick of its release, so the breathing sight and the moving targets are
   worked out here with sim.js, exactly as the phone drew them.
   Same plumbing as Bump Island: several seats waited on at once, a Next tap after each reveal, no server clock, no endpoints. */
(function (root) {
"use strict";
const Sim = root.BreezeSim || (typeof require === "function" ? require("./sim.js") : null);
if (!Sim) throw new Error("Bullseye Breeze needs sim.js");

const MAX_SEATS = 8, STYLES = ["steady", "bold"];
const clone = o => JSON.parse(JSON.stringify(o));
const isInt = x => typeof x === "number" && Number.isInteger(x);
const okAim = x => typeof x === "number" && Math.abs(x) <= Sim.AIM_MAX;
const roundsOf = o => Math.max(1, Math.min(9, Math.floor(+(o && o.rounds) || 5)));

function newGame(config, rng) {
  const n = Math.max(2, Math.min(MAX_SEATS, (config && config.players | 0) || 2)), r = typeof rng === "function" ? rng : () => 0.5;
  const names = ((config && config.names) || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const rounds = roundsOf(config && config.options);
  return { n, names, options: { rounds }, phase: "plan", round: 1, rounds, schedule: Sim.makeRounds(rounds, r), wobbles: Sim.makeWobbles(rounds, n, r), breaths: Sim.makeBreaths(rounds, n, r),
    plans: Array(n).fill(null), acks: Array(n).fill(false), history: [], totals: Array(n).fill(0), last: null };
}

function resolveRound(s, events) {
  const i = s.round - 1, sc = s.schedule[i], shots = s.plans.map((p, seat) => {
    if (sc.kind === "rush") { const r = Sim.rush(sc, p.arrows); s.totals[seat] += r.pts; return { seat, style: "rush", pts: r.pts, hits: r.hits, arrows: p.arrows.length }; }
    const r = Sim.shoot(sc, p, s.wobbles[i][seat], s.breaths[i][seat]);
    s.totals[seat] += r.pts; return Object.assign({ seat, style: p.style }, r);
  });
  s.last = Object.assign({ round: s.round }, sc, { shots }); s.history.push(s.last);
  s.plans = Array(s.n).fill(null); s.acks = Array(s.n).fill(false);
  events.push({ type: "shots", round: s.round, shots: shots.map(q => ({ seat: q.seat, lx: q.lx, ly: q.ly, pts: q.pts })) });
  if (s.round >= s.rounds) { s.phase = "over"; events.push({ type: "over" }); } else s.phase = "reveal";
}

/* the arrows of a rush, checked: whole ticks in order, never faster than the bow can be nocked again */
function okArrows(list) {
  if (!Array.isArray(list) || list.length > Sim.RUSH_MAX) throw new Error("That is more arrows than anyone can shoot.");
  let last = -Sim.RELOAD;
  return list.map(a => { if (!Array.isArray(a) || !isInt(a[0]) || a[0] < 0 || a[0] >= Sim.RUSH || a[0] < last + Sim.RELOAD || !okAim(a[1]) || !okAim(a[2])) throw new Error("Shoot at the range."); last = a[0]; return [a[0], Sim.tenth(a[1]), Sim.tenth(a[2])]; });
}

function act(state, p, action) {
  const s = clone(state), events = [];
  if (p === null && action && action.type === "next" && s.phase === "reveal") { s.acks.fill(true); return nextRound(s, events); }        // the clock moves everybody on (autoNext)
  if (!isInt(p) || p < 0 || p >= s.n) throw new Error("That is not a seat in this game.");
  if (!action || typeof action !== "object") throw new Error("Aim first.");
  if (s.phase === "over") throw new Error("The game is over.");
  if (action.type === "plan") {
    if (s.phase !== "plan") throw new Error("Wait for the arrows to land before you aim the next shot.");
    if (s.plans[p]) throw new Error("You already loosed your arrow this round.");
    if (s.schedule[s.round - 1].kind === "rush") {
      s.plans[p] = { style: "rush", arrows: action.arrows === undefined ? autoplay(s, p).arrows : okArrows(action.arrows) };              // without a list: the same as somebody who is away
      events.push({ type: "locked", seat: p }); if (s.plans.every(Boolean)) resolveRound(s, events);
      return { state: s, events };
    }
    if (!okAim(action.x) || !okAim(action.y)) throw new Error("Aim somewhere on the range.");
    if (!STYLES.includes(action.style)) throw new Error("Choose a steady or a bold shot.");
    const held = action.held === undefined ? Sim.calmTick(s.breaths[s.round - 1][p], action.style) : action.held, at = action.at === undefined ? held : action.at;   // without a time the shot leaves in the first still moment
    if (!isInt(held) || held < 0 || held > Sim.HOLD_MAX || !isInt(at) || at < 0 || at >= Sim.CLOCK) throw new Error("Draw the bow, then let go.");
    s.plans[p] = { x: Sim.tenth(action.x), y: Sim.tenth(action.y), style: action.style, at, held };
    events.push({ type: "locked", seat: p });
    if (s.plans.every(Boolean)) resolveRound(s, events);
  } else if (action.type === "next") {
    if (s.phase !== "reveal") throw new Error("There is nothing to continue right now.");
    s.acks[p] = true;
    if (s.acks.every(Boolean)) return nextRound(s, events);
  } else throw new Error("Aim a shot, or tap Next.");
  return { state: s, events };
}

function nextRound(s, events) { s.round += 1; s.phase = "plan"; s.acks = Array(s.n).fill(false); events.push({ type: "round", round: s.round }); return { state: s, events }; }

function ranking(s) {                       // highest total first; equal totals share a place
  const order = Array.from({ length: s.n }, (_, i) => i).sort((a, b) => s.totals[b] - s.totals[a] || a - b), groups = [];
  order.forEach(i => { const g = groups[groups.length - 1]; if (g && s.totals[g[0]] === s.totals[i]) g.push(i); else groups.push([i]); });
  return groups;
}

function view(s, p) {
  const me = isInt(p) && p >= 0 && p < s.n ? p : null, cur = s.schedule[s.round - 1];
  const v = { phase: s.phase, round: s.round, rounds: s.rounds, me, names: s.names.slice(), totals: s.totals.slice(),
    planned: s.phase === "plan" ? s.plans.map(Boolean) : s.phase === "reveal" ? s.acks.slice() : Array(s.n).fill(true),
    mine: s.phase === "plan" && me !== null && s.plans[me] ? clone(s.plans[me]) : null, history: clone(s.history) };
  if (s.phase === "plan") { v.range = cur.range; v.wx = cur.wx; v.target = { kind: cur.kind, size: cur.size, ph: cur.ph, flip: cur.flip }; if (cur.things) v.target.things = clone(cur.things); if (me !== null) v.breath = s.breaths[s.round - 1][me]; }
  if (s.last) v.last = clone(s.last);
  if (s.phase === "over") v.ranking = ranking(s);
  return v;
}

function actions(s, p) {
  if (!isInt(p) || p < 0 || p >= s.n || s.phase === "over") return [];
  if (s.phase === "plan") { if (s.plans[p]) return []; if (s.schedule[s.round - 1].kind === "rush") return [autoplay(s, p), { type: "plan", arrows: [] }]; const out = []; for (const style of STYLES) for (let x = -Sim.AIM_MAX; x <= Sim.AIM_MAX; x += 5) for (let y = -Sim.AIM_MAX; y <= Sim.AIM_MAX; y += 5) out.push({ type: "plan", x, y, style }); return out; }
  return s.acks[p] ? [] : [{ type: "next" }];
}
function waitingOn(s) {
  if (s.phase === "over") return [];
  return s.plans.map((_, i) => i).filter(i => s.phase === "plan" ? !s.plans[i] : !s.acks[i]);
}
function autoplay(s, p) {
  if (s.phase === "plan") { if (s.plans[p]) return null; const i = s.round - 1; if (s.schedule[i].kind === "rush") return { type: "plan", arrows: Sim.rushPlan(s.schedule[i], 60, 5, () => 0.5) }; return aimed(s.schedule[i], s.breaths[i][p], "steady", 0, 0, 0, 0); }   // the default shot allows for the wind and leaves in the still moment
  return s.phase === "reveal" ? { type: "next" } : null;
}

/* a shot in the first still moment after `wait` ticks, meant for a spot (dx, dy) away from the middle, with the wind and the moving target allowed for */
function aimed(round, ph, style, wait, dx, dy, windShare) {
  const held = Sim.calmTick(ph, style, 0), at = (wait + held) % Sim.CLOCK, s = Sim.sway(held, ph, style), t = Sim.targetAt(round, at + Sim.flight(round.range)), lim = v => Sim.tenth(Math.max(-Sim.AIM_MAX, Math.min(Sim.AIM_MAX, v)));
  return { type: "plan", x: lim(t.x - Sim.push(round.range, round) * (1 - windShare) - s.x + dx), y: lim(t.y - s.y + dy), style, at, held };
}

/* ---------------- computer players ----------------
   Easy allows for half of the wind and shakes a lot. Medium reads the wind with a small error. Hard is close to perfect, goes for the far balloon, and is bold when it is behind late in the game. */
const BOT_LEVELS = ["easy", "medium", "hard"];
function botDecide(v, level, mem, rng) {
  if (v.phase !== "plan") return { type: "next" };
  const rnd = typeof rng === "function" ? rng : () => 0.5;
  if (v.target.kind === "rush") { const [gap, off] = level === "easy" ? [50, 14] : level === "medium" ? [42, 9.5] : [33, 8]; return { type: "plan", arrows: Sim.rushPlan(v.target, gap, off, rnd) }; }
  const noise = k => Math.floor(rnd() * (2 * k + 1)) - k;
  const round = Object.assign({ range: v.range, wx: v.wx }, v.target), wait = Math.floor(rnd() * 240), lead = Math.max.apply(null, v.totals), behind = lead - v.totals[v.me], left = v.rounds - v.round;
  const bold = level === "hard" && behind >= 6 && left <= 2, e = level === "easy" ? 13 : level === "medium" ? 7 : bold ? 5 : 4;
  let dx = noise(e), dy = noise(e);
  if (round.kind === "balloons") { const b = Sim.balloons(round)[level === "easy" ? 0 : level === "medium" ? 1 : 2]; dx += b.x - (Sim.push(b.range, round) - Sim.push(round.range, round)); dy += b.y; }
  return aimed(round, v.breath || 0, bold ? "bold" : "steady", wait, dx, dy, level === "easy" ? 0.5 : 0);
}

/* The reveal: one Next button for everybody, which presses itself once the arrows have landed (docs/game-contract.md, "Room extras"). */
function autoNext(s) { return s.phase === "reveal" ? { key: "arrows" + s.round, seat: null, action: { type: "next" }, after: s.last && s.last.kind === "rush" ? 4600 : 6400 } : null; }

/* Small prizes for the ending, best first, from the rounds that were played. */
function awards(s) {
  const out = [], seats = s.names.map((_, i) => i), add = (seat, title, detail, vars) => out.push({ seat, title, detail, vars: vars || {} }), shots = i => s.history.map(h => Object.assign({ kind: h.kind, range: h.range }, h.shots[i]));
  const top = (f, least) => { const v = seats.map(f), m = Math.max(...v); return m >= least ? seats.filter(i => v[i] === m).map(i => [i, m]) : []; };
  const aim = i => shots(i).filter(q => q.style !== "rush"), base = q => q.style === "bold" ? q.pts / 1.5 : q.pts, bulls = i => aim(i).filter(q => base(q) >= 10).length;
  top(i => bulls(i), 2).forEach(([i, m]) => add(i, "Eagle eye", "Hit the very middle {n} times", { n: m }));
  top(i => { const r = shots(i).find(q => q.style === "rush"); return r ? r.hits.length : 0; }, 5).forEach(([i, m]) => add(i, "Fastest bow", "{n} hits in the rush", { n: m }));
  seats.filter(i => shots(i).some(q => q.style === "rush" && q.hits.some(h => h[3] > 1))).forEach(i => add(i, "Golden duck", "Caught the golden duck on the high wire"));
  top(i => aim(i).filter(q => q.style === "bold" && q.pts).length, 2).forEach(([i, m]) => add(i, "Bold and right", "Scored with {n} bold shots", { n: m }));
  seats.filter(i => aim(i).some(q => q.popped === 40)).forEach(i => add(i, "Balloon hunter", "Popped the small balloon at 40 metres"));
  seats.filter(i => aim(i).length > 2 && aim(i).every(q => q.still)).forEach(i => add(i, "Calm as a lake", "Every arrow left in the still moment"));
  top(i => bulls(i), 1).filter(x => x[1] === 1).forEach(([i]) => add(i, "Bullseye", "Hit the very middle once"));
  seats.filter(i => aim(i).length > 2 && aim(i).every(q => q.pts > 0)).forEach(i => add(i, "Never missed", "Every arrow scored"));
  top(i => aim(i).filter(q => !q.pts).length, 2).forEach(([i, m]) => add(i, "Friend of the grass", "Sent {n} arrows into the meadow", { n: m }));
  top(i => aim(i).filter(q => !q.still).length, 2).forEach(([i, m]) => add(i, "Could not wait", "Let go {n} times in the middle of a breath", { n: m }));
  return out;
}

const E = { id: "breeze", minPlayers: 2, maxPlayers: MAX_SEATS, onlineOptions: ["rounds"], botLevels: BOT_LEVELS, botDecide, newGame, view, actions, act, isOver: s => s.phase === "over", waitingOn, autoplay, autoNext, awards, ranking };
if (typeof module !== "undefined" && module.exports) module.exports = E;
root.GameEngine = E;
})(typeof window !== "undefined" ? window : this);
