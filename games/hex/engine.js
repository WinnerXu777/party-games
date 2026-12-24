/* Tile Courtyard (hex): rules engine. Contract: games/hex/BRIEF.md. Pure functions, no DOM, no Math.random.
   9x9 board of hexagons. Player 0 joins the top and bottom edges, player 1 the left and right edges. Pie rule: after the first tile
   player 1 may swap, which takes that tile over (mirrored across the long diagonal) and hands the move back to player 0. */
(function (root) {
"use strict";

const NB = [[-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0]];
const key = (r, c, n) => r * n + c;

function newGame(config) {
  const o = Object.assign({ size: 9, pieRule: true }, config && config.options);
  const size = Math.max(5, Math.min(13, o.size | 0 || 9));
  return { size, pieRule: o.pieRule !== false, board: Array.from({ length: size }, () => Array(size).fill(null)), turn: 0, moveCount: 0, swapped: false,
    over: false, winner: null, winPath: null, last: null, names: (config && config.names) || ["Player 1", "Player 2"] };
}

/* the path of p's tiles joining its two edges, or null (breadth-first, so the path is a shortest one) */
function findPath(board, size, p) {
  const prev = new Map(), q = [];
  for (let i = 0; i < size; i++) { const r = p === 0 ? 0 : i, c = p === 0 ? i : 0; if (board[r][c] === p) { prev.set(key(r, c, size), -1); q.push([r, c]); } }
  for (let h = 0; h < q.length; h++) {
    const [r, c] = q[h];
    if ((p === 0 && r === size - 1) || (p === 1 && c === size - 1)) { const path = []; let k = key(r, c, size); while (k !== -1) { path.push([Math.floor(k / size), k % size]); k = prev.get(k); } return path.reverse(); }
    for (const [dr, dc] of NB) { const nr = r + dr, nc = c + dc; if (nr < 0 || nc < 0 || nr >= size || nc >= size || board[nr][nc] !== p) continue; const k = key(nr, nc, size); if (!prev.has(k)) { prev.set(k, key(r, c, size)); q.push([nr, nc]); } }
  }
  return null;
}

const phaseOf = s => (s.over ? "over" : s.pieRule && s.moveCount === 1 && !s.swapped ? "opening" : "playing");
function view(s, p) {
  const v = { id: "hex", phase: phaseOf(s), size: s.size, turn: s.turn, me: p, board: s.board.map(r => r.slice()), canSwap: phaseOf(s) === "opening", swapped: s.swapped,
    lastMove: s.last ? { r: s.last.r, c: s.last.c } : null, moveCount: s.moveCount, names: s.names.slice() };
  if (s.over) { v.winner = s.winner; v.winPath = s.winPath.map(x => x.slice()); }
  return v;
}

function actions(s, p) {
  if (s.over || p !== s.turn) return [];
  const out = [];
  for (let r = 0; r < s.size; r++) for (let c = 0; c < s.size; c++) if (s.board[r][c] === null) out.push({ type: "place", r, c });
  if (phaseOf(s) === "opening") out.push({ type: "swap" });
  return out;
}

function act(s, p, a) {
  if (s.over) throw new Error("The game is over.");
  if (p !== s.turn) throw new Error("It is not your turn.");
  if (!a) throw new Error("Pick a hexagon.");
  const board = s.board.map(r => r.slice()), events = []; let ns;
  if (a.type === "swap") {
    if (phaseOf(s) !== "opening") throw new Error("You can only swap right after the first tile is placed.");
    const f = s.last, r = f.c, c = f.r;                         // the first tile moves to the mirrored hexagon and changes owner
    board[f.r][f.c] = null; board[r][c] = 1;
    events.push({ type: "swapped", player: p });
    ns = Object.assign({}, s, { board, swapped: true, turn: 0, last: { r, c, player: 1 } });
  } else if (a.type === "place") {
    const r = a.r, c = a.c;
    if (!Number.isInteger(r) || !Number.isInteger(c) || r < 0 || c < 0 || r >= s.size || c >= s.size) throw new Error("That is not on the board.");
    if (board[r][c] !== null) throw new Error("That hexagon is taken. Pick an empty one.");
    board[r][c] = p; events.push({ type: "placed", player: p, r, c });
    ns = Object.assign({}, s, { board, moveCount: s.moveCount + 1, turn: 1 - p, last: { r, c, player: p } });
    const path = findPath(board, s.size, p);
    if (path) { ns.over = true; ns.winner = p; ns.winPath = path; events.push({ type: "gameOver", winner: p, winPath: path }); }
  } else throw new Error("Place a tile" + (phaseOf(s) === "opening" ? " or swap." : "."));
  return { state: ns, events };
}

/* ---------------- computer players ----------------
   Evaluation = how many more tiles each side still needs to finish a chain (cheapest route, enemy tiles block, own tiles are free).
   Easy plays near the action with a lot of noise; medium plays the move that helps it most right now; hard measures distance as twoDist does and looks
   three plies ahead over the best candidates. All of them know the swap: see OPENINGS. */
const INF = 1e6, rnd = rng => (rng || Math.random)();
function dist(board, n, p) {                                      // fewest empty hexagons p still needs, by Dijkstra over a 0/1 cost grid
  const d = new Int16Array(n * n).fill(INF), done = new Uint8Array(n * n), heap = [];
  const cost = (r, c) => (board[r][c] === p ? 0 : board[r][c] === null ? 1 : INF);
  for (let i = 0; i < n; i++) { const r = p === 0 ? 0 : i, c = p === 0 ? i : 0, w = cost(r, c); if (w < INF) { d[key(r, c, n)] = w; heap.push(key(r, c, n)); } }
  while (heap.length) {
    let bi = 0; for (let i = 1; i < heap.length; i++) if (d[heap[i]] < d[heap[bi]]) bi = i;
    const k = heap.splice(bi, 1)[0]; if (done[k]) continue; done[k] = 1;
    const r = Math.floor(k / n), c = k % n;
    if ((p === 0 && r === n - 1) || (p === 1 && c === n - 1)) return d[k];
    for (const [dr, dc] of NB) { const nr = r + dr, nc = c + dc; if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue; const w = cost(nr, nc); if (w >= INF) continue; const nk = key(nr, nc, n); if (d[k] + w < d[nk]) { d[nk] = d[k] + w; heap.push(nk); } }
  }
  return INF;
}
const evalFor = (board, n, p) => { const a = dist(board, n, 1 - p), b = dist(board, n, p); return a - b; };   // positive: p is ahead
function empties(board, n) { const out = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (board[r][c] === null) out.push([r, c]); return out; }
function candidates(board, n, p, limit) {                         // the moves worth a look: scored by one-ply evaluation
  const sc = empties(board, n).map(([r, c]) => { board[r][c] = p; const e = evalFor(board, n, p); board[r][c] = null; const mid = Math.abs(r - (n - 1) / 2) + Math.abs(c - (n - 1) / 2); return { r, c, e: e - mid * 0.02 }; });
  sc.sort((x, y) => y.e - x.e); return limit ? sc.slice(0, limit) : sc;
}
/* ---- how the hard computer sees the board: Queenbee's "two-distance" ----
   An opponent always blocks the best way, so a cell is only as near to an edge as its SECOND nearest neighbour is. That makes two tiles a bridge apart as good as joined.
   Tiles of one's own that touch count as one place. pot[k] = how far cell k is from both edges together: low means it lies on the shortest safe route. */
function twoDist(cells, n, p) {
  const N = n * n, group = new Int16Array(N).fill(-1), gEdge = [], gCells = [], edge = k => { const x = p === 0 ? Math.floor(k / n) : k % n; return (x === 0 ? 1 : 0) | (x === n - 1 ? 2 : 0); }, near = NEAR(n);
  for (let k = 0; k < N; k++) {                                    // groups of own tiles, the edges they touch and the empty cells round them
    if (cells[k] !== p || group[k] >= 0) continue; const g = gEdge.length, st = [k], empty = new Set(); let e = 0; group[k] = g;
    while (st.length) { const x = st.pop(); e |= edge(x); for (const y of near[x]) { if (cells[y] === p) { if (group[y] < 0) { group[y] = g; st.push(y); } } else if (cells[y] === -1) empty.add(y); } }
    if (e === 3) return null; gEdge.push(e); gCells.push([...empty]);  // joined: this player has won
  }
  const side = bit => {
    const d = new Int16Array(N).fill(FAR), seen = new Uint8Array(N), used = new Uint8Array(gEdge.length), q = [], dg = new Uint8Array(gEdge.length);
    const reach = (k, v) => { if (cells[k] !== -1 || d[k] < FAR) return; d[k] = v; q.push(k); };
    for (let k = 0; k < N; k++) if (cells[k] === -1 && edge(k) & bit) reach(k, 1);
    gEdge.forEach((e, g) => { if (e & bit) { used[g] = 1; gCells[g].forEach(k => reach(k, 1)); } });
    for (let h = 0; h < q.length; h++) {
      const x = q[h], v = d[x] + 1, touch = y => { if (cells[y] !== -1 || d[y] < FAR) return; if (++seen[y] >= 2) reach(y, v); };
      const done = new Set();                                          // the empty cells next to x, straight or through a group
      for (const y of near[x]) { if (cells[y] === -1) done.add(y); else if (cells[y] === p && !used[group[y]]) { for (const z of gCells[group[y]]) if (z !== x) done.add(z); } }
      done.forEach(touch);
    }
    return d;
  };
  const a = side(1), b = side(2), pot = new Int16Array(N).fill(2 * FAR); let best = 2 * FAR, ways = 0;
  for (let k = 0; k < N; k++) if (cells[k] === -1) { const v = a[k] + b[k]; pot[k] = v; if (v < best) { best = v; ways = 1; } else if (v === best) ways++; }
  return { pot, best: Math.min(best, 60), ways };
}
/* How often the first player wins after opening on each cell, in tenths, from games of the hard computer against itself without the swap (7x7: 40 games a cell, 9x9: 48,
   11x11: 12). Rows from the top; only the first half is stored because the board looks the same after half a turn. Strong: the middle and the short diagonal. Other sizes
   use the nearest table: the three cells next to an edge stay next to it. */
const OPENINGS = { 7: "0110539410509004999941659",
  9: "12212216844332036035477083034487511136498",
  11: "1001012135922011402082103422297000335516955411545599260345519" };
function OPEN(n, r, c) {
  const t = n <= 7 ? 7 : n <= 9 ? 9 : 11, to = i => (i < 3 ? i : n - 1 - i < 3 ? t - n + i : 3 + Math.round((i - 3) / Math.max(1, n - 7) * (t - 7))), k = to(r) * t + to(c);
  return +OPENINGS[t][Math.min(k, t * t - 1 - k)];
}
const FAR = 500, nearMemo = {};
function NEAR(n) { return nearMemo[n] || (nearMemo[n] = Array.from({ length: n * n }, (_, k) => NB.map(([dr, dc]) => [Math.floor(k / n) + dr, k % n + dc]).filter(([r, c]) => r >= 0 && c >= 0 && r < n && c < n).map(([r, c]) => r * n + c))); }
/* value for the side to move, and the cells worth a try: those that lie on both sides' routes */
function look(cells, n, p) {
  const me = twoDist(cells, n, p), him = twoDist(cells, n, 1 - p); if (!him) return { v: -900 }; if (!me) return { v: 900 };
  const mid = (n - 1) / 2, v = (him.best - me.best) * 10 + Math.min(20, me.ways) * 0.2 - Math.min(20, him.ways) * 0.2 + 5;
  return { v, order: limit => { const l = []; for (let k = 0; k < n * n; k++) if (cells[k] === -1) l.push([me.pot[k] + him.pot[k] + (Math.abs(Math.floor(k / n) - mid) + Math.abs(k % n - mid)) * 0.03, k]); return l.sort((x, y) => x[0] - y[0]).slice(0, limit).map(x => x[1]); } };
}
function search(cells, n, p, depth, alpha, beta, width) {
  const l = look(cells, n, p); if (!l.order) return l.v > 0 ? l.v + depth : l.v - depth; if (!depth) return l.v;
  let best = -INF; for (const k of l.order(width)) { cells[k] = p; const v = -search(cells, n, 1 - p, depth - 1, -beta, -alpha, width); cells[k] = -1; if (v > best) best = v; if (best > alpha) alpha = best; if (alpha >= beta) break; }
  return best;
}
function think(board, n, p, rng) {
  const cells = Int8Array.from(board.flat().map(x => (x === null ? -1 : x))), l = look(cells, n, p); let best = null, bv = -INF;
  for (const k of l.order ? l.order(12) : []) { cells[k] = p; const v = -search(cells, n, 1 - p, 2, -INF, -bv + 0.5, 7) + rnd(rng) * 0.4; cells[k] = -1; if (v > bv) { bv = v; best = k; } }
  return best == null ? null : { r: Math.floor(best / n), c: best % n, v: bv };
}
function botDecide(v, level, mem, rng) {
  const n = v.size, p = v.me, board = v.board.map(r => r.slice());
  const pick = a => a[Math.floor(rnd(rng) * a.length)];
  if (v.phase === "opening") {                                    // the swap: take a first tile that wins more often than not
    const w = OPEN(n, v.lastMove.r, v.lastMove.c); if (level === "hard" ? w >= 5 : level === "medium" ? w + pick([-1, 0, 0, 1]) >= 5 : w >= 7 && rnd(rng) < 0.6) return { type: "swap" };
  }
  if (v.moveCount === 0) {                                        // the first tile: as even as possible, because a strong one gets swapped away
    const all = empties(board, n), even = all.filter(([r, c]) => { const w = OPEN(n, r, c); return w === 4 || w === 5; }), m = pick(level === "easy" || !even.length ? all : even);
    return { type: "place", r: m[0], c: m[1] };
  }
  if (level === "easy") {
    const near = empties(board, n).filter(([r, c]) => NB.some(([dr, dc]) => board[r + dr] && board[r + dr][c + dc] != null));
    if (rnd(rng) < 0.5 && near.length) { const sc = candidates(board, n, p, 0); const top = sc.slice(0, Math.max(6, near.length)); const m = pick(top); return { type: "place", r: m.r, c: m.c }; }
    const m = pick(near.length && rnd(rng) < 0.6 ? near : empties(board, n)); return { type: "place", r: m[0], c: m[1] };
  }
  if (level === "hard") { const m = think(board, n, p, rng) || candidates(board, n, p, 1)[0]; return { type: "place", r: m.r, c: m.c }; }
  const cand = candidates(board, n, p, 0);
  if (rnd(rng) < 0.12) { const m = pick(cand.slice(0, 8)); return { type: "place", r: m.r, c: m.c }; }
  const best = pick(cand.filter(x => x.e >= cand[0].e - 0.001)); return { type: "place", r: best.r, c: best.c };
}

const GameEngine = {
  id: "hex", minPlayers: 2, maxPlayers: 2,
  newGame, view, actions, act, isOver: s => s.over,
  waitingOn: s => (s.over ? [] : [s.turn]),
  ranking: s => (s.over && s.winner != null ? [[s.winner], [1 - s.winner]] : null),
  autoplay: (s, p) => { if (s.over || p !== s.turn) return null; const m = actions(s, p).find(a => a.type === "place" && a.r === (s.size >> 1)) || actions(s, p)[0]; return m; },
  onlineOptions: ["size"],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
