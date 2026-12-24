/* Boomhill: rules engine. Contract: games/boomhill/BRIEF.md and docs/superpowers/specs/2026-12-15-boomhill-design.md.
   Pure functions: no DOM, no Math.random, no Date.now. Two modes: "turns" (tanks fire one after another) and "volley" (everyone aims in secret,
   then all shells fly together). All the flying, cratering and damage is sim.js; this file keeps the score of the game. There is no
   acknowledgement phase: a phone finishes animating view.last before it shows its controls. */
(function (root) {
"use strict";
const Sim = root.BoomSim || (typeof require === "function" ? require("./sim.js") : null);
if (!Sim) throw new Error("Boomhill needs sim.js");

const MAX_SEATS = 8, SHOTS_EACH = 12, MODES = ["turns", "volley"], MAX_CRATES = 3, SEVERAL = 4;          // SEVERAL: from this many players on, volley unless they choose turns
const LOOT = ["boulder", "split", "digger", "bounce", "dirt", "magnet", "repair"], REPAIR = 40;
const clone = o => JSON.parse(JSON.stringify(o));
const ammoAtStart = () => { const a = {}; Sim.LIMITED.forEach(w => { a[w] = Sim.WEAPONS[w].ammo; }); return a; };
const isInt = x => typeof x === "number" && Number.isInteger(x);

function newGame(config, rng) {
  const r = typeof rng === "function" ? rng : () => 0.5, n = Math.max(2, Math.min(MAX_SEATS, (config && config.players | 0) || 2));
  const names = ((config && config.names) || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const mode = MODES.includes(config && config.options && config.options.mode) ? config.options.mode : n >= SEVERAL ? "volley" : "turns";
  const land = Sim.makeLand(r, config && config.land), wet = Sim.flood(land.g, land.water, land.lake), xs = Sim.slots(n, r).map(x => { for (let d = 0; d < Sim.W; d++) for (const q of [x - d, x + d]) if (q >= 5 && q < Sim.W - 5 && !wet[q]) return q; return x; }), cap = mode === "turns" ? SHOTS_EACH * n : SHOTS_EACH, winds = [], drops = [], gifts = [];
  for (let i = 0; i <= cap; i++) winds.push(Math.floor(r() * 11) - 5);
  for (let i = 0; i < SHOTS_EACH; i++) drops.push({ x: 8 + Math.floor(r() * (Sim.W - 16)), loot: LOOT[Math.floor(r() * LOOT.length)] });
  for (let i = 0; i < 2 * SHOTS_EACH; i++) gifts.push(LOOT[Math.floor(r() * LOOT.length)]);
  return { n, names, options: { mode }, mode, kind: land.kind, terrain: land.g, hi: land.hi, lo: land.lo, ends: land.ends, water: land.water, lake: land.lake, crates: [], drops, dropped: 0, gifts, given: 0, dropRound: Array(n).fill(null),
    tanks: xs.map(x => ({ x, y: Sim.topAt(land, x), hp: Sim.HP, alive: true, ammo: ammoAtStart() })), winds, cap, step: 0, round: 0, fired: 0,
    turn: 0, stats: names.map(() => ({ dealt: 0, best: 0, own: 0, taken: 0, wrecks: 0, far: 0, crates: 0, gifts: 0, wet: 0, driven: 0 })), plans: Array(n).fill(null), outAt: Array(n).fill(null), phase: "aim", last: null, winner: null };
}

const alive = s => s.tanks.map((t, i) => i).filter(i => s.tanks[i].alive);
const windNow = s => s.winds[Math.min(s.step, s.winds.length - 1)];

const crateView = c => c.by === undefined ? { x: c.x, y: c.y } : { x: c.x, y: c.y, by: c.by };
const landOf = s => ({ g: s.terrain, hi: s.hi, lo: s.lo, ends: s.ends });
const underWater = (s, t, wet) => (wet || Sim.flood(s.terrain, s.water, s.lake))[t.x] && t.y + 2 < s.water;
/* in Turns nobody goes out before everyone has fired once: until then a tank keeps at least 1 health */
const shielded = s => s.mode === "turns" && s.round === 0;
/* every shot is: drive (all tanks that fire, in seat order), open the crates you reached, then the shells fly, then the water and the next crate */
function resolve(s, shots, events) {
  const land = landOf(s), before = s.terrain, beforeHi = s.hi, beforeLo = s.lo, wind = windNow(s), drives = [], opened = [], crates0 = s.crates.map(crateView), hp0 = s.tanks.map(t => t.hp), least = shielded(s) ? 1 : 0, saved = [];
  const hurt = (i, dmg) => { const t = s.tanks[i]; if (least && t.hp - dmg < least && !saved.includes(i)) saved.push(i); t.hp = Math.max(Math.min(least, t.hp), t.hp - dmg); };
  const open = (i, seat, how) => { const c = s.crates[i], t = s.tanks[seat]; s.crates.splice(i, 1); if (c.loot === "repair") t.hp = Math.min(Sim.HP, t.hp + REPAIR); else t.ammo[c.loot] += 1; opened.push({ seat, x: c.x, y: c.y, loot: c.loot, how }); };
  shots.forEach(sh => {
    if (!sh.drive) return; const t = s.tanks[sh.seat], path = Sim.drive(land, t.x, t.y, sh.drive, s.tanks.filter((q, j) => j !== sh.seat && q.alive).map(q => [q.x, q.y]));
    if (path.length < 2) return; const e = path[path.length - 1]; t.x = e[0]; t.y = e[1]; drives.push({ seat: sh.seat, path });
    for (let i = s.crates.length - 1; i >= 0; i--) if (path.some(q => Math.abs(q[0] - s.crates[i].x) <= Sim.CRATE_R && Math.abs(q[1] - s.crates[i].y) <= 8)) open(i, sh.seat, "drive");
  });
  const from = s.tanks.map(t => [t.x, t.y]), res = Sim.volley(s.terrain, s.tanks, shots, wind, land);
  s.terrain = res.terrain; s.hi = res.hi; s.lo = res.lo; s.fired += 1; s.tanks.forEach((t, i) => { t.x = res.xs[i]; t.y = res.ys[i]; });
  shots.forEach(sh => { if (sh.weapon !== "shell") s.tanks[sh.seat].ammo[sh.weapon] -= 1; });
  res.shots.forEach(q => { if (!q.impact) return; for (let i = s.crates.length - 1; i >= 0; i--) { const dx = s.crates[i].x - q.impact[0], dy = s.crates[i].y + 2 - q.impact[1]; if (dx * dx + dy * dy <= (q.radius + 2) * (q.radius + 2)) open(i, q.seat, "shot"); } });
  s.crates.forEach(c => { c.y = beforeHi[c.x] > beforeLo[c.x] && c.y >= beforeHi[c.x] && s.hi[c.x] > s.lo[c.x] ? s.hi[c.x] : Sim.restAt(s.terrain, s.hi, s.lo, c.x, c.y); });
  s.tanks.forEach((t, i) => { if (t.alive && res.damage[i]) hurt(i, res.damage[i]); });
  const wet = Sim.flood(s.terrain, s.water, s.lake), soaked = []; if (s.water) shots.forEach(sh => { const t = s.tanks[sh.seat]; if (t.alive && t.hp > 0 && underWater(s, t, wet)) { hurt(sh.seat, Sim.FLOOD_DMG); soaked.push({ seat: sh.seat, dmg: Sim.FLOOD_DMG }); } });
  s.last = { n: s.fired, wind, before, beforeHi, beforeLo, crates: crates0, drives, from, hp: hp0, saved, opened, soaked, shots: res.shots };
  tally(s, crates0);
  s.tanks.forEach((t, i) => { if (t.alive && t.hp === 0) { t.alive = false; s.outAt[i] = s.step + 1; } });
  s.step += 1;
  events.push({ type: "shots", n: s.fired, wind, shots: res.shots.map(q => ({ seat: q.seat, weapon: q.weapon, impact: q.impact, hits: q.hits })) });
  opened.forEach(o => events.push({ type: "crate", seat: o.seat, loot: o.loot }));
  const left = alive(s);
  if (left.length <= 1 || s.step >= s.cap) {
    s.phase = "over"; const g = ranking(s)[0]; s.winner = g.length === 1 ? g[0] : null; events.push({ type: "over", winner: s.winner });
  } else {
    if (s.mode === "turns") { let t = s.turn; do { t = (t + 1) % s.n; if (t === 0) s.round += 1; } while (!s.tanks[t].alive); s.turn = t; } else s.round += 1;
    if (s.step % (2 * (s.mode === "turns" ? s.n : 1)) === 0 && s.crates.length < MAX_CRATES && s.dropped < s.drops.length) dropCrate(s);        // every other round
  }
  s.plans = Array(s.n).fill(null);
}
/* what the awards are made from, counted shot by shot (called before the wrecks are taken off the hill) */
function tally(s, crates) {
  const st = s.stats, L = s.last; if (!st) return; const boom = {}, worst = {};
  L.shots.forEach(q => q.hits.forEach(h => {
    st[h.seat].taken += h.dmg; if (h.seat === q.seat) { st[q.seat].own += h.dmg; return; }
    st[q.seat].dealt += h.dmg; boom[q.seat] = (boom[q.seat] || 0) + h.dmg; if (!worst[h.seat] || h.dmg > worst[h.seat].dmg) worst[h.seat] = { dmg: h.dmg, by: q.seat };
    const dx = q.impact[0] - L.from[q.seat][0]; st[q.seat].far = Math.max(st[q.seat].far, Math.floor(Math.abs(dx)));
  }));
  Object.keys(boom).forEach(i => { st[i].best = Math.max(st[i].best, boom[i]); });
  s.tanks.forEach((t, i) => { if (t.alive && t.hp === 0 && worst[i]) st[worst[i].by].wrecks += 1; });
  L.opened.forEach(o => { st[o.seat].crates += 1; const c = crates.find(q => q.x === o.x); if (c && c.by !== undefined && c.by !== o.seat) st[c.by].gifts += 1; });
  L.soaked.forEach(q => { st[q.seat].wet += 1; }); L.drives.forEach(d => { st[d.seat].driven += d.path.length - 1; });
}
/* Small prizes for the shared ending, best first (docs/game-contract.md, "Room extras") */
function awards(s) {
  const st = s.stats, out = []; if (!st || !s.fired) return out;
  const add = (seat, title, detail, vars) => out.push({ seat, title, detail, vars: vars || {} });
  const top = (key, least, title, detail, one) => { const m = Math.max(...st.map(x => x[key])); if (m >= least) st.forEach((x, i) => { if (x[key] === m) add(i, title, m === 1 && one ? one : detail, { n: m }); }); };
  top("wrecks", 1, "Tank buster", "Destroyed {n} tanks", "Destroyed a tank");
  top("best", 1, "Biggest boom", "Took {n} health with one shot");
  top("far", 80, "Long shot", "Hit a tank from {n} steps away");
  top("own", 10, "Wrong way round", "Lost {n} health to their own shells");
  top("gifts", 1, "Special delivery", "{n} of their balloon crates were opened", "Somebody opened their balloon crate");
  top("crates", 2, "Treasure hunter", "Opened {n} crates");
  top("wet", 1, "Submarine", "Fired from under water {n} times", "Fired from under water");
  st.forEach((x, i) => { if (!x.taken && s.tanks[i].alive && s.step >= s.n) add(i, "Not a scratch", "Nobody ever hit them"); });
  top("driven", 40, "Sunday driver", "Drove {n} steps");
  top("taken", 60, "Favourite target", "Took {n} damage");
  const gone = s.outAt.filter(x => x !== null), first = gone.length ? Math.min(...gone) : null; if (first !== null && s.n > 2 && s.outAt.filter(x => x === first).length === 1) add(s.outAt.indexOf(first), "First in the air", "Had the longest balloon ride");
  return out;
}
function spotFor(s, x0) {                   // the nearest dry, free column to x0
  const wet = Sim.flood(s.terrain, s.water, s.lake), taken = x => wet[x] || s.tanks.some(t => t.alive && Math.abs(t.x - x) <= Sim.CRATE_R + 1) || s.crates.some(c => Math.abs(c.x - x) < 8);
  for (let q = 0; q < Sim.W; q++) for (const x of [x0 + q, x0 - q]) if (x >= 5 && x < Sim.W - 5 && !taken(x)) return x;
  return -1;
}
function dropCrate(s) {
  const d = s.drops[s.dropped++], x = spotFor(s, d.x); if (x < 0) return;
  s.crates.push({ x, y: Sim.topAt(landOf(s), x), loot: d.loot }); s.last.drop = { x, y: s.crates[s.crates.length - 1].y };
}
/* whoever is out flies a balloon: once a round, one crate where they like. A crate of theirs that nobody opened is swapped for the new one. */
const canDrop = (s, p) => s.phase === "aim" && !s.tanks[p].alive && s.dropRound[p] !== s.round && s.given < s.gifts.length;
function balloon(s, p, x, events) {
  if (s.tanks[p].alive) throw new Error("Only a player who is out flies the balloon.");
  if (!isInt(x) || x < 5 || x >= Sim.W - 5) throw new Error("Choose a place above the hill for the balloon.");
  if (!canDrop(s, p)) throw new Error("One crate a round. Wait for the next round.");
  s.crates = s.crates.filter(c => c.by !== p); const at = spotFor(s, x); if (at < 0) throw new Error("There is no room on the hill for a crate now.");
  s.crates.push({ x: at, y: Sim.topAt(landOf(s), at), loot: s.gifts[s.given++], by: p }); s.dropRound[p] = s.round; events.push({ type: "drop", seat: p, x: at });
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
  if (!action || typeof action !== "object" || (action.type !== "fire" && action.type !== "drop")) throw new Error("Pick an angle and power, then fire.");
  if (s.phase === "over") throw new Error("The game is over.");
  if (action.type === "drop") { balloon(s, p, action.x, events); return { state: s, events }; }
  if (!s.tanks[p].alive) throw new Error("Your tank is destroyed. Watch the rest from the hill.");
  if (!isInt(action.angle) || action.angle < 0 || action.angle > 180) throw new Error("The angle is 0 to 180 degrees.");
  if (!isInt(action.power) || action.power < 10 || action.power > 100) throw new Error("The power is 10 to 100.");
  if (!Sim.WEAPONS[action.weapon]) throw new Error("Choose one of your weapons.");
  if (action.weapon !== "shell" && s.tanks[p].ammo[action.weapon] < 1) throw new Error(action.weapon === "boulder" ? "You are out of boulders. Use the shell." : "You have none of those left. Use the shell.");
  if (action.drive !== undefined && (!isInt(action.drive) || Math.abs(action.drive) > Sim.DRIVE)) throw new Error("A tank can drive at most " + Sim.DRIVE + " steps before it fires.");
  const shot = { seat: p, angle: action.angle, power: action.power, weapon: action.weapon, drive: action.drive || 0 };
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

const tankView = (s, i) => ({ seat: i, x: s.tanks[i].x, y: s.tanks[i].y, hp: s.tanks[i].hp, alive: s.tanks[i].alive, ammo: Object.assign({}, s.tanks[i].ammo), wet: !!(s.water && underWater(s, s.tanks[i])) });
function view(s, p) {
  const me = isInt(p) && p >= 0 && p < s.n ? p : null, over = s.phase === "over";
  const v = { phase: s.phase, mode: s.mode, step: s.step, round: s.round, cap: s.cap, me, names: s.names.slice(), w: Sim.W, kind: s.kind, terrain: s.terrain.slice(), hi: s.hi.slice(), lo: s.lo.slice(), ends: s.ends, water: s.water, lake: s.lake.slice(), crates: s.crates.map(crateView), canDrop: me !== null && canDrop(s, me), tanks: s.tanks.map((_, i) => tankView(s, i)), wind: windNow(s),
    planned: s.mode === "volley" ? s.plans.map(Boolean) : Array(s.n).fill(false), mine: s.mode === "volley" && me !== null && s.plans[me] ? { angle: s.plans[me].angle, power: s.plans[me].power, weapon: s.plans[me].weapon, drive: s.plans[me].drive } : null };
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
  if (!isInt(p) || p < 0 || p >= s.n || s.phase === "over") return [];
  if (!s.tanks[p].alive) { const at = []; if (canDrop(s, p)) for (let x = 10; x < Sim.W - 5; x += 10) at.push({ type: "drop", x }); return at; }
  if (s.mode === "turns" ? p !== s.turn : s.plans[p]) return [];
  const out = []; for (const weapon of Object.keys(Sim.WEAPONS)) { if (weapon !== "shell" && s.tanks[p].ammo[weapon] < 1) continue; for (let a = 0; a <= 180; a += 10) for (let pw = 20; pw <= 100; pw += 20) out.push({ type: "fire", angle: a, power: pw, weapon }); }
  return out;
}
function waitingOn(s) {
  if (s.phase === "over") return [];
  return s.mode === "turns" ? [s.turn] : alive(s).filter(i => !s.plans[i]);
}
const autoplay = (s, p) => s.phase === "over" || !s.tanks[p].alive ? null : guess(s.tanks, p);

/* ---------------- computer players ----------------
   Every level can see the ground, the tanks and the wind in its view. Easy aims roughly at the nearest rival. Medium simulates 25 random shots and fires
   the best. Hard simulates every angle (steps of 3) and power (steps of 5) with the shell and the boulder, and a coarser set for the special weapons.
   In its first two shots every computer's aim wobbles, so nobody is hit hard before they have played. The weapons that hurt nobody are fired when no shot can hit.
   Medium and hard drive to a crate that is close enough, and out of the water. */
const WOBBLE = [7, 9];                     // up to this many degrees and this much power off in the first shot, 0.6 of it in the second
const BOT_LEVELS = ["easy", "medium", "hard"];
function botDrive(v, tanks, me) {
  const t = v.tanks[me], land = { g: v.terrain, hi: v.hi, lo: v.lo }, others = tanks.filter((q, j) => j !== me && q.alive).map(q => [q.x, q.y]), end = dx => { const p = Sim.drive(land, t.x, t.y, dx, others); return p[p.length - 1]; };
  const c = v.crates.filter(q => Math.abs(q.x - t.x) <= Sim.DRIVE + Sim.CRATE_R).sort((a, b) => Math.abs(a.x - t.x) - Math.abs(b.x - t.x))[0];
  if (c && Math.abs(c.x - t.x) > 0) { const dx = Math.max(-Sim.DRIVE, Math.min(Sim.DRIVE, c.x - t.x)), e = end(dx); if (Math.abs(e[0] - c.x) <= Sim.CRATE_R && Math.abs(e[1] - c.y) <= 8) return dx; }
  if (t.wet) { const wet = Sim.flood(v.terrain, v.water, v.lake); let best = 0, by = t.y; for (let dx = -Sim.DRIVE; dx <= Sim.DRIVE; dx++) { const e = end(dx); if (e[1] > by || (!wet[e[0]] && by < v.water)) { by = e[1]; best = dx; } } return best; }
  return 0;
}
function botDecide(v, level, mem, rng) {
  const rnd = typeof rng === "function" ? rng : () => 0.5, me = v.me, tanks = v.tanks.map(t => ({ x: t.x, y: t.y, hp: t.hp, alive: t.alive })), up = { hi: v.hi, lo: v.lo, ends: v.ends };
  const go = level === "easy" ? 0 : botDrive(v, tanks, me); if (go) { const p = Sim.drive({ g: v.terrain, hi: v.hi, lo: v.lo }, tanks[me].x, tanks[me].y, go, tanks.filter((q, j) => j !== me && q.alive).map(q => [q.x, q.y])), e = p[p.length - 1]; tanks[me].x = e[0]; tanks[me].y = e[1]; }
  const fire = (angle, power, weapon) => ({ type: "fire", angle, power, weapon, drive: go }), have = Sim.LIMITED.filter(w => v.tanks[me].ammo[w] > 0);
  const near = nearestRival(tanks, me), dir = near < 0 || tanks[near].x > tanks[me].x ? 1 : -1;
  if (level === "easy") return fire(Math.max(0, Math.min(180, (dir > 0 ? 45 : 135) + Math.floor(rnd() * 41) - 20)), 40 + Math.floor(rnd() * 61), have.length && rnd() < 0.25 ? have[Math.floor(rnd() * have.length)] : "shell");
  const evalShot = (angle, power, weapon) => {
    const r = Sim.volley(v.terrain, tanks, [{ seat: me, angle, power, weapon }], v.wind, up); let sc = 0; const got = tanks.map(() => 0);
    for (const q of r.shots) for (const h of q.hits) got[h.seat] += h.dmg;
    got.forEach((d, j) => { if (!d) return; const t = tanks[j]; if (j === me) sc -= 1.5 * Math.min(d, t.hp) + (d >= t.hp ? 200 : 0); else sc += Math.min(d, t.hp) + (d >= t.hp ? 40 : 0); });
    return sc + rnd() * 0.01;
  };
  const weapons = ["shell"].concat(have.filter(w => Sim.WEAPONS[w].dmg && w !== "magnet")); let best = null, bs = -Infinity;
  const consider = (a, p, w) => { const sc = evalShot(a, p, w) - (w === "shell" ? 0 : 4); if (sc > bs) { bs = sc; best = fire(a, p, w); } };
  if (level === "medium") { for (let i = 0; i < 25; i++) consider(Math.floor(rnd() * 181), 30 + Math.floor(rnd() * 71), weapons[Math.floor(rnd() * weapons.length)]); }
  else for (const w of weapons) { const fine = w === "shell" || w === "boulder"; for (let a = 0; a <= 180; a += fine ? 3 : 6) for (let p = 20; p <= 100; p += fine ? 5 : 10) consider(a, p, w); }
  if (bs <= 0.02) for (const w of ["magnet", "dirt"]) if (v.tanks[me].ammo[w] > 0) { const g = guess(tanks, me); best = fire(g.angle, w === "dirt" ? 20 : g.power, w); break; }       // nothing can be hit from here: pull them closer, or build a wall
  const k = v.round === 0 ? 1 : v.round === 1 ? 0.6 : 0, off = m => Math.round((rnd() * 2 - 1) * m * k), keep = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  return k ? fire(keep(best.angle + off(WOBBLE[0]), 0, 180), keep(best.power + off(WOBBLE[1]), 10, 100), best.weapon) : best;
}

const E = { id: "boomhill", minPlayers: 2, maxPlayers: MAX_SEATS, onlineOptions: ["mode"], awards, botLevels: BOT_LEVELS, botDecide, newGame, view, actions, act, isOver: s => s.phase === "over", waitingOn, autoplay, ranking };
if (typeof module !== "undefined" && module.exports) module.exports = E;
root.GameEngine = E;
})(typeof window !== "undefined" ? window : this);
