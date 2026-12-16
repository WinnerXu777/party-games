/* Gomoku (五子棋): rules engine. Contract: games/gomoku/BRIEF.md. Pure functions, no DOM, no Math.random (bots take an rng).
   Two players put stones on the crossings of a square board; the first to make an unbroken line of five or more (across, down or
   diagonally) wins. Stones in `board` are seat numbers, so a swap only changes who owns the stone and who is Black. */
(function (root) {
"use strict";

const DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]];
const inB = (n, r, c) => r >= 0 && c >= 0 && r < n && c < n;

function newGame(config) {
  const o = Object.assign({ size: 15, swap: false }, config && config.options);
  const sz = Number(o.size), size = Number.isFinite(sz) ? Math.max(9, Math.min(19, Math.round(sz))) : 15;
  return { size, swapOpt: o.swap === true, board: Array.from({ length: size }, () => Array(size).fill(null)), turn: 0, blackSeat: 0, moveCount: 0, swapped: false,
    over: false, winner: null, winLine: null, last: null, names: (config && config.names) || ["Player 1", "Player 2"] };
}

/* the run of p's stones through (r,c) in the best direction, if it is five or longer */
function lineThrough(board, n, r, c, p) {
  for (const [dr, dc] of DIRS) {
    const line = [[r, c]];
    for (let r2 = r + dr, c2 = c + dc; inB(n, r2, c2) && board[r2][c2] === p; r2 += dr, c2 += dc) line.push([r2, c2]);
    for (let r2 = r - dr, c2 = c - dc; inB(n, r2, c2) && board[r2][c2] === p; r2 -= dr, c2 -= dc) line.unshift([r2, c2]);
    if (line.length >= 5) return line;
  }
  return null;
}

const phaseOf = s => (s.over ? "over" : s.swapOpt && s.moveCount === 1 && !s.swapped ? "opening" : "playing");
function view(s, p) {
  const v = { id: "gomoku", phase: phaseOf(s), size: s.size, turn: s.over ? null : s.turn, me: p, board: s.board.map(r => r.slice()), blackSeat: s.blackSeat,
    canSwap: p === s.turn && phaseOf(s) === "opening", swapOption: s.swapOpt, swapped: s.swapped, lastMove: s.last ? { r: s.last.r, c: s.last.c } : null,
    moveCount: s.moveCount, names: s.names.slice() };
  if (s.over) { v.winner = s.winner; v.winLine = s.winLine ? s.winLine.map(x => x.slice()) : null; }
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
  if (!a) throw new Error("Pick a spot on the board.");
  const board = s.board.map(r => r.slice()), events = []; let ns;
  if (a.type === "swap") {
    if (phaseOf(s) !== "opening") throw new Error("You can only swap right after the first stone is placed.");
    const f = s.last; board[f.r][f.c] = p;
    events.push({ type: "swapped", player: p });
    ns = Object.assign({}, s, { board, swapped: true, blackSeat: p, turn: 1 - p, last: { r: f.r, c: f.c, player: p } });
  } else if (a.type === "place") {
    const r = a.r, c = a.c;
    if (!Number.isInteger(r) || !Number.isInteger(c) || !inB(s.size, r, c)) throw new Error("That is not on the board.");
    if (board[r][c] !== null) throw new Error("That spot is taken. Pick an empty one.");
    board[r][c] = p; events.push({ type: "placed", player: p, r, c });
    ns = Object.assign({}, s, { board, moveCount: s.moveCount + 1, turn: 1 - p, last: { r, c, player: p } });
    const line = lineThrough(board, s.size, r, c, p);
    if (line) { ns.over = true; ns.winner = p; ns.winLine = line; events.push({ type: "gameOver", winner: p, winLine: line }); }
    else if (ns.moveCount >= s.size * s.size) { ns.over = true; ns.winner = "draw"; events.push({ type: "gameOver", winner: "draw", winLine: null }); }
  } else throw new Error("Place a stone" + (phaseOf(s) === "opening" ? " or swap." : "."));
  return { state: ns, events };
}

/* ---------------- computer players ----------------
   Every empty spot is scored by what it would add to its own lines (fives, fours, threes) plus what it would take away from the
   opponent's. Easy always finishes a five or blocks one, then plays loosely; medium plays the best-scoring spot; hard also looks at
   the opponent's best reply to its few best spots. */
const rnd = rng => (rng || Math.random)();
const PATTERNS = [[/(?=(11111))/g, 100000], [/(?=(011110))/g, 10000], [/(?=(11110|01111|11101|10111|11011))/g, 1000], [/(?=(01110|010110|011010))/g, 500], [/(?=(11100|00111|10101|11010|01011))/g, 50], [/(?=(0110))/g, 20], [/(?=(01010|1100|0011))/g, 6]];
function lineValue(str) { let v = 0; for (const [re, w] of PATTERNS) { const m = str.match(re); if (m) v += w * m.length; } return v; }
function windowStr(board, n, r, c, dr, dc, p, put) {          // the 9 crossings centred on (r,c): 1 = p's stone, 0 = empty, 2 = the other colour or off the board
  let s = "";
  for (let k = -4; k <= 4; k++) { const r2 = r + dr * k, c2 = c + dc * k; s += k === 0 && put ? "1" : !inB(n, r2, c2) ? "2" : board[r2][c2] === null ? "0" : board[r2][c2] === p ? "1" : "2"; }
  return s;
}
function gain(board, n, r, c, p) { let g = 0; for (const [dr, dc] of DIRS) g += lineValue(windowStr(board, n, r, c, dr, dc, p, true)) - lineValue(windowStr(board, n, r, c, dr, dc, p, false)); return g; }
const moveScore = (board, n, r, c, p, def) => gain(board, n, r, c, p) + (def || 0.92) * gain(board, n, r, c, 1 - p);
function candidates(board, n) {                                // empty spots within two crossings of any stone
  const near = new Uint8Array(n * n); let any = false;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (board[r][c] !== null) { any = true; for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) if (inB(n, r + dr, c + dc)) near[(r + dr) * n + c + dc] = 1; }
  const out = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (board[r][c] === null && (near[r * n + c] || !any)) out.push([r, c]);
  return out;
}
/* "victory by continuous fours": can p, moving now, force a win using only moves that threaten five? Returns the first move of such a run, or null. */
function fiveSpots(board, n, p) { const out = []; for (const [r, c] of candidates(board, n)) if (gain(board, n, r, c, p) >= 100000) out.push([r, c]); return out; }
function vcf(board, n, p, depth) {
  if (depth <= 0) return null;
  if (fiveSpots(board, n, 1 - p).length && !fiveSpots(board, n, p).length) return null;       // the opponent is about to win and p has no five of their own: not a forcing line
  const now = fiveSpots(board, n, p); if (now.length) return now[0];
  const fours = candidates(board, n).filter(([r, c]) => gain(board, n, r, c, p) >= 300);
  for (const [r, c] of fours) {
    board[r][c] = p; const t = fiveSpots(board, n, p); let ok = false;
    if (t.length === 0) ok = false;
    else if (t.length >= 2) ok = true;
    else if (t.length === 1) { const [br, bc] = t[0]; board[br][bc] = 1 - p; if (!fiveSpots(board, n, 1 - p).length && !lineThrough(board, n, br, bc, 1 - p)) ok = vcf(board, n, p, depth - 1) !== null; board[br][bc] = null; }
    board[r][c] = null; if (ok) return [r, c];
  }
  return null;
}
function botDecide(v, level, mem, rng) {
  const n = v.size, p = v.me, board = v.board.map(r => r.slice()), pick = a => a[Math.floor(rnd(rng) * a.length)], mid = n >> 1;
  const place = m => ({ type: "place", r: m[0], c: m[1] });
  if (v.phase === "opening") {                                  // swap a first stone that is too strong (the middle of the board)
    const f = v.lastMove, d = Math.abs(f.r - mid) + Math.abs(f.c - mid);
    if (level !== "easy" && d <= (level === "hard" ? 3 : 1)) return { type: "swap" };
  }
  if (v.moveCount === 0) { const j = level === "hard" ? 0 : 1; return place([mid + Math.floor(rnd(rng) * (2 * j + 1)) - j, mid + Math.floor(rnd(rng) * (2 * j + 1)) - j]); }
  const cand = candidates(board, n), sc = cand.map(m => ({ m, s: moveScore(board, n, m[0], m[1], p, level === "hard" ? 0.75 : 0.92) + rnd(rng) * 0.5 })).sort((x, y) => y.s - x.s);
  if (!sc.length) return place(pick(cand.length ? cand : [[mid, mid]]));
  if (level === "easy") { if (sc[0].s >= 80000 || rnd(rng) < 0.45) return place(sc[0].m); return place(pick(sc.slice(0, Math.max(6, Math.ceil(sc.length / 2))).map(x => x.m))); }
  if (level === "medium") { if (sc[0].s >= 8000 || rnd(rng) < 0.5) return place(sc[0].m); return place(sc[Math.min(sc.length - 1, 1 + Math.floor(rnd(rng) * 3))].m); }
  if (sc[0].s >= 90000) return place(sc[0].m);                    // hard: a five now is always taken
  const win = vcf(board, n, p, 8); if (win) return place(win);    // then a run of fours that ends in an unstoppable five
  let best = sc[0].m, bv = -Infinity;
  for (const x of sc.slice(0, 8)) {                               // otherwise the best-scoring spot that does not hand the opponent such a run
    const [r, c] = x.m; board[r][c] = p;
    const lost = vcf(board, n, 1 - p, 6) !== null; board[r][c] = null;
    const val = x.s - (lost ? 1e7 : 0);
    if (val > bv) { bv = val; best = x.m; }
  }
  return place(best);
}

const GameEngine = {
  id: "gomoku", minPlayers: 2, maxPlayers: 2,
  newGame, view, actions, act, isOver: s => s.over,
  waitingOn: s => (s.over ? [] : [s.turn]),
  ranking: s => (!s.over ? null : s.winner === "draw" ? [[0, 1]] : [[s.winner], [1 - s.winner]]),
  autoplay: (s, p, rng) => { if (s.over || p !== s.turn) return null; const a = actions(s, p).filter(x => x.type === "place"); return a[Math.floor(rnd(rng) * a.length)]; },
  onlineOptions: ["size", "swap"],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
