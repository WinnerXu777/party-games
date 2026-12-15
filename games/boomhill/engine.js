/* Boomhill: rules engine. Contract: games/boomhill/BRIEF.md and docs/superpowers/specs/2026-12-15-boomhill-design.md.
   Pure functions: no DOM, no Math.random, no Date.now. Two modes: "turns" (tanks fire one after another) and "volley" (everyone aims in secret,
   then all shells fly together). All the flying, cratering and damage is sim.js; this file keeps the score of the game. There is no
   acknowledgement phase: a phone finishes animating view.last before it shows its controls. */
(function (root) {
"use strict";
const Sim = root.BoomSim || (typeof require === "function" ? require("./sim.js") : null);
if (!Sim) throw new Error("Boomhill needs sim.js");

const MAX_SEATS = 8, SHOTS_EACH = 12, MODES = ["turns", "volley"];
const clone = o => JSON.parse(JSON.stringify(o));
const isInt = x => typeof x === "number" && Number.isInteger(x);

function newGame(config, rng) {
  const r = typeof rng === "function" ? rng : () => 0.5, n = Math.max(2, Math.min(MAX_SEATS, (config && config.players | 0) || 2));
  const names = ((config && config.names) || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const mode = MODES.includes(config && config.options && config.options.mode) ? config.options.mode : "turns";
  const terrain = Sim.makeTerrain(r), xs = Sim.slots(n, r), cap = mode === "turns" ? SHOTS_EACH * n : SHOTS_EACH, winds = [];
  for (let i = 0; i <= cap; i++) winds.push(Math.floor(r() * 11) - 5);
  return { n, names, options: { mode }, mode, terrain, tanks: xs.map(x => ({ x, hp: Sim.HP, alive: true, boulders: Sim.WEAPONS.boulder.ammo })), winds, cap, step: 0, fired: 0,
    turn: 0, plans: Array(n).fill(null), outAt: Array(n).fill(null), phase: "aim", last: null, winner: null };
}

const alive = s => s.tanks.map((t, i) => i).filter(i => s.tanks[i].alive);
const windNow = s => s.winds[Math.min(s.step, s.winds.length - 1)];

function resolve(s, shots, events) {
  const before = s.terrain, wind = windNow(s), res = Sim.volley(s.terrain, s.tanks, shots, wind);
  s.terrain = res.terrain; s.fired += 1;
  shots.forEach(sh => { if (sh.weapon === "boulder") s.tanks[sh.seat].boulders -= 1; });
  s.last = { n: s.fired, wind, before, shots: res.shots };
  s.tanks.forEach((t, i) => { if (!t.alive) return; t.hp = Math.max(0, t.hp - res.damage[i]); if (t.hp === 0) { t.alive = false; s.outAt[i] = s.step + 1; } });
  s.step += 1;
  events.push({ type: "shots", n: s.fired, wind, shots: res.shots.map(q => ({ seat: q.seat, weapon: q.weapon, impact: q.impact, hits: q.hits })) });
  const left = alive(s);
  if (left.length <= 1 || s.step >= s.cap) {
    s.phase = "over"; const g = ranking(s)[0]; s.winner = g.length === 1 ? g[0] : null; events.push({ type: "over", winner: s.winner });
  } else if (s.mode === "turns") { let t = s.turn; do { t = (t + 1) % s.n; } while (!s.tanks[t].alive); s.turn = t; }
  s.plans = Array(s.n).fill(null);
}

function ranking(s) {                       // survivors by hit points, then the dead, the later the better; equal values share a place
  const key = i => s.tanks[i].alive ? 1000000 + s.tanks[i].hp : s.outAt[i] === null ? 0 : s.outAt[i];
  const order = Array.from({ length: s.n }, (_, i) => i).sort((a, b) => key(b) - key(a) || a - b), groups = [];
  order.forEach(i => { const g = groups[groups.length - 1]; if (g && key(g[0]) === key(i)) g.push(i); else groups.push([i]); });
  return groups;
}

function act(state, p, action) {
  const s = clone(state), events = [];
  if (!isInt(p) || p < 0 || p >= s.n) throw new Error("That is not a seat in this game.");
  if (!action || typeof action !== "object" || action.type !== "fire") throw new Error("Pick an angle and power, then fire.");
  if (s.phase === "over") throw new Error("The game is over.");
  if (!s.tanks[p].alive) throw new Error("Your tank is destroyed. Watch the rest from the hill.");
  if (!isInt(action.angle) || action.angle < 0 || action.angle > 180) throw new Error("The angle is 0 to 180 degrees.");
  if (!isInt(action.power) || action.power < 10 || action.power > 100) throw new Error("The power is 10 to 100.");
  if (!Sim.WEAPONS[action.weapon]) throw new Error("Choose the shell or the boulder.");
  if (action.weapon === "boulder" && s.tanks[p].boulders < 1) throw new Error("You are out of boulders. Use the shell.");
  const shot = { seat: p, angle: action.angle, power: action.power, weapon: action.weapon };
  if (s.mode === "turns") {
    if (p !== s.turn) throw new Error("It is not your turn. Wait for " + s.names[s.turn] + ".");
    resolve(s, [shot], events);
  } else {
    if (s.plans[p]) throw new Error("You already fired this volley.");
    s.plans[p] = shot; events.push({ type: "locked", seat: p });
    if (alive(s).every(i => s.plans[i])) resolve(s, alive(s).map(i => s.plans[i]), events);
  }
  return { state: s, events };
}

const tankView = (s, i) => ({ seat: i, x: s.tanks[i].x, y: s.terrain[s.tanks[i].x], hp: s.tanks[i].hp, alive: s.tanks[i].alive, boulders: s.tanks[i].boulders });
function view(s, p) {
  const me = isInt(p) && p >= 0 && p < s.n ? p : null, over = s.phase === "over";
  const v = { phase: s.phase, mode: s.mode, step: s.step, cap: s.cap, me, names: s.names.slice(), w: Sim.W, terrain: s.terrain.slice(), tanks: s.tanks.map((_, i) => tankView(s, i)), wind: windNow(s),
    planned: s.mode === "volley" ? s.plans.map(Boolean) : Array(s.n).fill(false), mine: s.mode === "volley" && me !== null && s.plans[me] ? { angle: s.plans[me].angle, power: s.plans[me].power, weapon: s.plans[me].weapon } : null };
  if (s.mode === "turns" && !over) v.turn = s.turn;
  if (s.last) v.last = clone(s.last);
  if (over) { v.winner = s.winner; v.ranking = ranking(s); }
  return v;
}

const nearestRival = (tanks, me) => { let best = -1, bd = Infinity; tanks.forEach((t, j) => { if (j !== me && t.alive && Math.abs(t.x - tanks[me].x) < bd) { bd = Math.abs(t.x - tanks[me].x); best = j; } }); return best; };
function guess(tanks, me) {                 // a plausible default shot toward the nearest rival
  const j = nearestRival(tanks, me); if (j < 0) return { type: "fire", angle: 90, power: 50, weapon: "shell" };
  const d = Math.abs(tanks[j].x - tanks[me].x);
  return { type: "fire", angle: tanks[j].x > tanks[me].x ? 45 : 135, power: Math.max(20, Math.min(100, Math.floor(25 + 0.55 * d))), weapon: "shell" };
}
function actions(s, p) {
  if (!isInt(p) || p < 0 || p >= s.n || s.phase === "over" || !s.tanks[p].alive) return [];
  if (s.mode === "turns" ? p !== s.turn : s.plans[p]) return [];
  const out = []; for (const weapon of ["shell", "boulder"]) { if (weapon === "boulder" && s.tanks[p].boulders < 1) continue; for (let a = 0; a <= 180; a += 10) for (let pw = 20; pw <= 100; pw += 20) out.push({ type: "fire", angle: a, power: pw, weapon }); }
  return out;
}
function waitingOn(s) {
  if (s.phase === "over") return [];
  return s.mode === "turns" ? [s.turn] : alive(s).filter(i => !s.plans[i]);
}
const autoplay = (s, p) => s.phase === "over" || !s.tanks[p].alive ? null : guess(s.tanks, p);

/* ---------------- computer players ----------------
   Every level can see the terrain, the tanks and the wind in its view. Easy aims roughly at the nearest rival. Medium simulates 25 random
   shots and fires the best. Hard simulates every angle (steps of 3) and power (steps of 5) with both weapons and fires the best. */
const BOT_LEVELS = ["easy", "medium", "hard"];
function botDecide(v, level, mem, rng) {
  const rnd = typeof rng === "function" ? rng : () => 0.5, me = v.me, tanks = v.tanks.map(t => ({ x: t.x, hp: t.hp, alive: t.alive }));
  const fire = (angle, power, weapon) => ({ type: "fire", angle, power, weapon });
  const near = nearestRival(tanks, me), dir = near < 0 || tanks[near].x > tanks[me].x ? 1 : -1;
  if (level === "easy") return fire(Math.max(0, Math.min(180, (dir > 0 ? 45 : 135) + Math.floor(rnd() * 41) - 20)), 40 + Math.floor(rnd() * 61), v.tanks[me].boulders > 0 && rnd() < 0.2 ? "boulder" : "shell");
  const evalShot = (angle, power, weapon) => {
    const r = Sim.volley(v.terrain, tanks, [{ seat: me, angle, power, weapon }], v.wind); let sc = 0;
    for (const h of r.shots[0].hits) { const t = tanks[h.seat]; if (h.seat === me) sc -= 1.5 * Math.min(h.dmg, t.hp) + (h.dmg >= t.hp ? 200 : 0); else sc += Math.min(h.dmg, t.hp) + (h.dmg >= t.hp ? 40 : 0); }
    return sc + rnd() * 0.01;
  };
  const weapons = v.tanks[me].boulders > 0 ? ["shell", "boulder"] : ["shell"]; let best = null, bs = -Infinity;
  const consider = (a, p, w) => { const sc = evalShot(a, p, w); if (sc > bs) { bs = sc; best = fire(a, p, w); } };
  if (level === "medium") { for (let i = 0; i < 25; i++) consider(Math.floor(rnd() * 181), 30 + Math.floor(rnd() * 71), weapons[Math.floor(rnd() * weapons.length)]); }
  else for (const w of weapons) for (let a = 0; a <= 180; a += 3) for (let p = 20; p <= 100; p += 5) consider(a, p, w);
  return best;
}

const E = { id: "boomhill", minPlayers: 2, maxPlayers: MAX_SEATS, onlineOptions: ["mode"], botLevels: BOT_LEVELS, botDecide, newGame, view, actions, act, isOver: s => s.phase === "over", waitingOn, autoplay, ranking };
if (typeof module !== "undefined" && module.exports) module.exports = E;
root.GameEngine = E;
})(typeof window !== "undefined" ? window : this);
