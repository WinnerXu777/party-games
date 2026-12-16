/* Hidden Fleet: rules engine. Contract: games/fleet/BRIEF.md. Pure functions, no DOM, no Math.random.
   Two players hide a fleet on a 10x10 grid and take turns firing at a coordinate. Hit, miss or sunk. Sink every enemy ship to win. */
(function (root) {
"use strict";

const N = 10, DEFAULT_FLEET = [5, 4, 3, 3, 2];
const SHIP_KINDS = ["carrier", "battleship", "cruiser", "submarine", "destroyer"]; // art only; rules use len
const cellsOf = sh => Array.from({ length: sh.len }, (_, i) => [sh.dir === "h" ? sh.x + i : sh.x, sh.dir === "v" ? sh.y + i : sh.y]);
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
const rnd = rng => (rng || Math.random)();

function validateFleet(ships, fleet) {
  if (!Array.isArray(ships) || ships.length !== fleet.length) throw new Error("Place all " + fleet.length + " ships.");
  const want = fleet.slice().sort((a, b) => b - a), got = ships.map(s => s && s.len).sort((a, b) => b - a);
  if (want.some((l, i) => l !== got[i])) throw new Error("The fleet must be ships of length " + fleet.join(", ") + ".");
  const taken = new Set();
  for (const s of ships) {
    if (!Number.isInteger(s.x) || !Number.isInteger(s.y) || (s.dir !== "h" && s.dir !== "v")) throw new Error("A ship has an invalid position.");
    for (const [x, y] of cellsOf(s)) {
      if (x < 0 || y < 0 || x >= N || y >= N) throw new Error("Every ship must fit on the grid.");
      const k = x * N + y; if (taken.has(k)) throw new Error("Ships cannot overlap."); taken.add(k);
    }
  }
}
function randomFleet(fleet, rng) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const ships = [], taken = new Set(); let ok = true;
    for (const len of fleet.slice().sort((a, b) => b - a)) {
      let placed = false;
      for (let t = 0; t < 200 && !placed; t++) {
        const dir = rnd(rng) < 0.5 ? "h" : "v", x = Math.floor(rnd(rng) * (dir === "h" ? N - len + 1 : N)), y = Math.floor(rnd(rng) * (dir === "v" ? N - len + 1 : N));
        const sh = { x, y, len, dir }, cs = cellsOf(sh);
        if (cs.some(([cx, cy]) => taken.has(cx * N + cy))) continue;
        cs.forEach(([cx, cy]) => taken.add(cx * N + cy)); ships.push(sh); placed = true;
      }
      if (!placed) { ok = false; break; }
    }
    if (ok) return ships;
  }
  return fleet.map((len, i) => ({ x: 0, y: i * 2, len, dir: "h" }));
}

function newGame(config) {
  const o = Object.assign({ fleet: DEFAULT_FLEET, salvo: false }, config && config.options);
  const fleet = Array.isArray(o.fleet) && o.fleet.length >= 1 && o.fleet.length <= 8 && o.fleet.every(l => Number.isInteger(l) && l >= 1 && l <= 6) ? o.fleet.slice() : DEFAULT_FLEET.slice();
  const salvo = o.salvo === true || o.salvo === "true";
  return { names: (config && config.names) || ["Player 1", "Player 2"], options: { fleet, salvo }, phase: "placing", turn: 0, fleets: [null, null], shots: [[], []],      // shots[p] = what p has fired
    shotsLeft: 0, last: null, winner: null };
}

/* which of p's ships are sunk, given the shots the opponent fired */
function shipStatus(s, p) {
  const fired = s.shots[1 - p];
  return (s.fleets[p] || []).map(sh => { const cs = cellsOf(sh), hits = cs.filter(c => fired.some(f => same(f, c))); return { x: sh.x, y: sh.y, len: sh.len, dir: sh.dir, kind: sh.kind, sunk: hits.length === sh.len, hits }; });
}
const resultOf = (s, shooter, x, y) => {
  const tgt = 1 - shooter, sh = (s.fleets[tgt] || []).find(sh => cellsOf(sh).some(c => same(c, [x, y])));
  if (!sh) return { result: "miss" };
  const fired = s.shots[shooter].concat([[x, y]]), sunk = cellsOf(sh).every(c => fired.some(f => same(f, c)));
  return { result: sunk ? "sunk" : "hit", ship: sh };
};
const alive = (s, p) => shipStatus(s, p).filter(x => !x.sunk).length;

function view(s, p) {
  const v = { id: "fleet", phase: s.phase, me: p, turn: s.turn, names: s.names.slice(), winner: s.winner, lastShot: s.last ? Object.assign({}, s.last) : null, placementLegal: p != null && !!s.fleets[p], options: JSON.parse(JSON.stringify(s.options)) };
  if (p == null) { v.myBoard = { ships: [], shotsAgainstMe: [] }; v.enemyBoard = { shots: [], sunkShips: [] }; return v; }
  const mine = shipStatus(s, p), foe = shipStatus(s, 1 - p);
  v.myBoard = { ships: mine.map(x => ({ x: x.x, y: x.y, len: x.len, dir: x.dir, kind: x.kind, sunk: x.sunk, hits: x.hits })), shotsAgainstMe: s.shots[1 - p].map(([x, y]) => ({ x, y, hit: mine.some(m => cellsOf(m).some(c => same(c, [x, y]))) })) };
  const sunkCells = foe.filter(f => f.sunk).flatMap(f => cellsOf(f));
  v.enemyBoard = { shots: s.shots[p].map(([x, y]) => {
    if (sunkCells.some(c => same(c, [x, y]))) return { x, y, result: "sunk" };
    return { x, y, result: foe.some(f => cellsOf(f).some(c => same(c, [x, y]))) ? "hit" : "miss" };
  }), sunkShips: foe.filter(f => f.sunk).map(f => f.len) };
  if (s.phase === "over") v.enemyBoard.ships = foe.map(f => ({ x: f.x, y: f.y, len: f.len, dir: f.dir, kind: f.kind, sunk: f.sunk }));
  if (s.phase === "battle") v.shotsLeft = s.turn === p ? s.shotsLeft : 0;
  return v;
}

function actions(s, p) {
  if (s.phase === "placing") return s.fleets[p] ? [] : [{ type: "place", ships: randomFleet(s.options.fleet, () => 0.37) }];
  if (s.phase !== "battle" || p !== s.turn) return [];
  const out = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (!s.shots[p].some(f => same(f, [x, y]))) out.push({ type: "fire", x, y }); return out;
}

function act(s, p, a) {
  if (s.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const events = [];
  if (s.phase === "placing") {
    if (a.type === "ready") { if (!s.fleets[p]) throw new Error("Place your fleet first."); return { state: s, events }; }
    if (a.type !== "place") throw new Error("Place your fleet first.");
    if (s.fleets[p]) throw new Error("Your fleet is already in place.");
    validateFleet(a.ships, s.options.fleet);
    const fleets = s.fleets.slice(); fleets[p] = a.ships.map(sh => ({ x: sh.x, y: sh.y, len: sh.len, dir: sh.dir, kind: SHIP_KINDS.indexOf(sh.kind) >= 0 ? sh.kind : undefined }));
    events.push({ type: "placed", player: p });
    const ns = Object.assign({}, s, { fleets });
    if (fleets[0] && fleets[1]) { ns.phase = "battle"; ns.turn = 0; ns.shotsLeft = s.options.salvo ? alive(ns, 0) : 1; events.push({ type: "turnChanged" }); }
    else ns.turn = fleets[0] ? 1 : 0;
    return { state: ns, events };
  }
  if (a.type !== "fire") throw new Error("Fire at a coordinate.");
  if (p !== s.turn) throw new Error("It is not your turn.");
  if (!Number.isInteger(a.x) || !Number.isInteger(a.y) || a.x < 0 || a.y < 0 || a.x >= N || a.y >= N) throw new Error("Fire at a square on the grid.");
  if (s.shots[p].some(f => same(f, [a.x, a.y]))) throw new Error("You already fired there. Pick another square.");
  const r = resultOf(s, p, a.x, a.y), shots = s.shots.slice(); shots[p] = shots[p].concat([[a.x, a.y]]);
  const ns = Object.assign({}, s, { shots, last: { by: p, x: a.x, y: a.y, result: r.result }, shotsLeft: s.shotsLeft - 1 });
  events.push({ type: "shot", by: p, x: a.x, y: a.y, result: r.result });
  if (r.result === "sunk") events.push({ type: "sunk", by: p, len: r.ship.len });
  if (alive(ns, 1 - p) === 0) { ns.phase = "over"; ns.winner = p; events.push({ type: "gameOver", winner: p }); }
  else if (ns.shotsLeft <= 0) { ns.turn = 1 - p; ns.shotsLeft = s.options.salvo ? alive(ns, 1 - p) : 1; events.push({ type: "turnChanged" }); }
  return { state: ns, events };
}

/* ---------------- computer players ----------------
   The bot places its fleet at random. Easy fires at random squares, and finishes a ship when it stumbles on one. Medium hunts on a
   checkerboard (every ship is at least two long) and works along a line once it has two hits. Hard counts, for every square, how many ways
   the ships still afloat could fit given every shot so far, and fires at the likeliest square. */
function remainingLens(v) { const left = (v.options && v.options.fleet ? v.options.fleet : DEFAULT_FLEET).slice(); v.enemyBoard.sunkShips.forEach(l => { const i = left.indexOf(l); if (i >= 0) left.splice(i, 1); }); return left; }
function botDecide(v, level, mem, rng) {
  if (v.phase === "placing") return { type: "place", ships: randomFleet(v.options.fleet, rng) };
  const grid = Array.from({ length: N }, () => Array(N).fill(null));
  v.enemyBoard.shots.forEach(s => { grid[s.x][s.y] = s.result; });
  const free = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (!grid[x][y]) free.push([x, y]);
  const pick = a => a[Math.floor(rnd(rng) * a.length)];
  const hits = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (grid[x][y] === "hit") hits.push([x, y]);
  const nb = ([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !grid[a][b]);
  const fire = c => ({ type: "fire", x: c[0], y: c[1] });
  if (level === "easy") {
    if (hits.length && rnd(rng) < 0.7) { const c = nb(pick(hits)); if (c.length) return fire(pick(c)); }
    return fire(pick(free));
  }
  if (level === "medium") {
    if (hits.length >= 2) {                                          // two hits in a line: follow the line
      for (const h of hits) for (const g of hits) if (h !== g && (h[0] === g[0] || h[1] === g[1])) {
        const dx = Math.sign(g[0] - h[0]), dy = Math.sign(g[1] - h[1]), ahead = [[g[0] + dx, g[1] + dy], [h[0] - dx, h[1] - dy]].filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !grid[a][b]);
        if (ahead.length) return fire(pick(ahead));
      }
    }
    if (hits.length) { const c = hits.flatMap(nb); if (c.length) return fire(pick(c)); }
    const par = free.filter(([x, y]) => (x + y) % 2 === 0); return fire(pick(par.length ? par : free));
  }
  // hard: probability density over every legal placement of the ships still afloat
  const score = Array.from({ length: N }, () => Array(N).fill(0)), lens = remainingLens(v);
  for (const len of lens) for (const dir of ["h", "v"]) for (let x = 0; x < (dir === "h" ? N - len + 1 : N); x++) for (let y = 0; y < (dir === "v" ? N - len + 1 : N); y++) {
    const cs = cellsOf({ x, y, len, dir }); let ok = true, cover = 0;
    for (const [cx, cy] of cs) { const g = grid[cx][cy]; if (g === "miss" || g === "sunk") { ok = false; break; } if (g === "hit") cover++; }
    if (!ok) continue; const w = 1 + cover * 30;
    for (const [cx, cy] of cs) if (!grid[cx][cy]) score[cx][cy] += w;
  }
  let best = [], bv = -1; for (const [x, y] of free) { const sc = score[x][y] + rnd(rng) * 0.01; if (sc > bv) { bv = sc; best = [[x, y]]; } }
  return fire(best[0]);
}

const GameEngine = {
  id: "fleet", minPlayers: 2, maxPlayers: 2,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => (s.winner === 0 || s.winner === 1 ? [[s.winner], [1 - s.winner]] : [[0, 1]]),
  waitingOn: s => (s.phase === "over" ? [] : s.phase === "placing" ? [0, 1].filter(i => !s.fleets[i]) : [s.turn]),
  autoplay: (s, p) => {
    if (s.phase === "placing") return s.fleets[p] ? null : { type: "place", ships: DEFAULT_FLEET.map((len, i) => ({ x: 0, y: i * 2, len, dir: "h" })).filter((_, i) => i < s.options.fleet.length).map((sh, i) => ({ x: 0, y: i * 2, len: s.options.fleet.slice().sort((a, b) => b - a)[i], dir: "h" })) };
    if (s.phase !== "battle" || p !== s.turn) return null;
    for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (!s.shots[p].some(f => same(f, [x, y]))) return { type: "fire", x, y }; return null;
  },
  onlineOptions: ["salvo"],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
