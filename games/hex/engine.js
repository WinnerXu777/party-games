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
   Easy plays near the action with a lot of noise; medium plays the move that helps it most right now; hard looks three plies ahead over
   the best candidates. */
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
function lookahead(board, n, p, toMove, depth, alpha, beta) {      // negamax-ish: value for p
  const wp = dist(board, n, p), wo = dist(board, n, 1 - p);
  if (wp === 0) return 1000 + depth; if (wo === 0) return -1000 - depth;
  if (depth === 0) return wo - wp;
  const cand = candidates(board, n, toMove, 6); let best = toMove === p ? -INF : INF;
  for (const m of cand) {
    board[m.r][m.c] = toMove; const v = lookahead(board, n, p, 1 - toMove, depth - 1, alpha, beta); board[m.r][m.c] = null;
    if (toMove === p) { if (v > best) best = v; if (best > alpha) alpha = best; } else { if (v < best) best = v; if (best < beta) beta = best; }
    if (beta <= alpha) break;
  }
  return best;
}
function botDecide(v, level, mem, rng) {
  const n = v.size, p = v.me, board = v.board.map(r => r.slice());
  const mid = (n - 1) / 2, pick = a => a[Math.floor(rnd(rng) * a.length)];
  if (v.phase === "opening") {                                    // pie rule: swap a first tile that is too strong
    const f = v.lastMove, strong = Math.abs(f.r - mid) + Math.abs(f.c - mid) <= (level === "hard" ? 3 : level === "medium" ? 2 : 0);
    if (strong && level !== "easy") return { type: "swap" };
  }
  if (v.moveCount === 0) {                                        // first tile: the pie rule punishes a strong opening, so open modestly
    if (level === "easy") { const e = empties(board, n); const m = pick(e); return { type: "place", r: m[0], c: m[1] }; }
    const spots = [[1, 2], [2, 1], [n - 2, n - 3], [n - 3, n - 2], [1, 1], [n - 2, n - 2]]; const m = pick(spots); return { type: "place", r: m[0], c: m[1] };
  }
  if (level === "easy") {
    const near = empties(board, n).filter(([r, c]) => NB.some(([dr, dc]) => board[r + dr] && board[r + dr][c + dc] != null));
    if (rnd(rng) < 0.5 && near.length) { const sc = candidates(board, n, p, 0); const top = sc.slice(0, Math.max(6, near.length)); const m = pick(top); return { type: "place", r: m.r, c: m.c }; }
    const m = pick(near.length && rnd(rng) < 0.6 ? near : empties(board, n)); return { type: "place", r: m[0], c: m[1] };
  }
  const cand = candidates(board, n, p, level === "hard" ? 8 : 0);
  if (level === "medium") { if (rnd(rng) < 0.12) { const m = pick(cand.slice(0, 8)); return { type: "place", r: m.r, c: m.c }; } const top = cand[0].e; const best = cand.filter(x => x.e >= top - 0.001); const m = pick(best); return { type: "place", r: m.r, c: m.c }; }
  let best = null, bv = -INF;
  for (const m of cand) {
    board[m.r][m.c] = p; const val = lookahead(board, n, p, 1 - p, 2, -INF, INF) + rnd(rng) * 0.01; board[m.r][m.c] = null;
    if (val > bv) { bv = val; best = m; }
  }
  return { type: "place", r: best.r, c: best.c };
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
