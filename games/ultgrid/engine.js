/* Grid of Grids (ultimate noughts and crosses): rules engine. Contract: games/ultgrid/BRIEF.md. Pure functions, no DOM, no Math.random.
   Nine small boards make one big board. Your cell in a small board decides which small board your opponent must play in next. Win three
   small boards in a line to win. Player 0 is X, player 1 is O. */
(function (root) {
"use strict";

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const lineOf = (b, v) => { for (const l of LINES) if (b[l[0]] === v && b[l[1]] === v && b[l[2]] === v) return l; return null; };

function newGame(config) {
  return { boards: Array.from({ length: 9 }, () => Array(9).fill(null)), macro: Array(9).fill(null), active: null, turn: 0, moveCount: 0, last: null,
    over: false, winner: null, winLine: null, names: (config && config.names) || ["Player 1", "Player 2"] };
}
const open = (s, b) => s.macro[b] === null && s.boards[b].some(x => x === null);
function legal(s) {
  const out = [];
  const boards = s.active !== null && open(s, s.active) ? [s.active] : [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(b => open(s, b));
  for (const b of boards) for (let c = 0; c < 9; c++) if (s.boards[b][c] === null) out.push({ type: "play", board: b, cell: c });
  return out;
}

/* apply a move to a (cloned) state in place and report what happened; used by act() and by the bots' rollouts */
function apply(s, p, b, c) {
  const events = [{ type: "move", player: p, board: b, cell: c }];
  s.boards[b][c] = p; s.moveCount++; s.last = { board: b, cell: c };
  if (s.macro[b] === null) {
    if (lineOf(s.boards[b], p)) { s.macro[b] = p; events.push({ type: "subBoardWon", player: p, board: b }); }
    else if (s.boards[b].every(x => x !== null)) { s.macro[b] = "draw"; events.push({ type: "subBoardDraw", board: b }); }
  }
  const line = lineOf(s.macro, p);
  if (line) { s.over = true; s.winner = p; s.winLine = line; events.push({ type: "gameOver", winner: p, winLine: line }); }
  else if (![0, 1, 2, 3, 4, 5, 6, 7, 8].some(x => open(s, x))) { s.over = true; s.winner = "draw"; events.push({ type: "gameOver", winner: "draw", winLine: null }); }
  s.active = open(s, c) ? c : null;
  s.turn = 1 - p;
  return events;
}
const clone = s => ({ boards: s.boards.map(b => b.slice()), macro: s.macro.slice(), active: s.active, turn: s.turn, moveCount: s.moveCount, last: s.last && { board: s.last.board, cell: s.last.cell },
  over: s.over, winner: s.winner, winLine: s.winLine, names: s.names });

function view(s, p) {
  const v = { id: "ultgrid", phase: s.over ? "over" : "playing", turn: s.turn, me: p, boards: s.boards.map(b => b.slice()), macroBoard: s.macro.slice(),
    activeBoard: s.over ? null : s.active !== null && open(s, s.active) ? s.active : null, lastMove: s.last ? { board: s.last.board, cell: s.last.cell } : null, moveCount: s.moveCount, names: s.names.slice() };
  if (s.over) { v.winner = s.winner; if (s.winLine) v.winLine = s.winLine.slice(); }
  return v;
}
function actions(s, p) { return s.over || p !== s.turn ? [] : legal(s); }
function act(s, p, a) {
  if (s.over) throw new Error("The game is over.");
  if (p !== s.turn) throw new Error("It is not your turn.");
  if (!a || a.type !== "play" || !Number.isInteger(a.board) || !Number.isInteger(a.cell) || a.board < 0 || a.board > 8 || a.cell < 0 || a.cell > 8) throw new Error("Pick a cell in one of the small boards.");
  if (s.macro[a.board] !== null) throw new Error("That small board is already decided. Pick another one.");
  if (s.active !== null && open(s, s.active) && a.board !== s.active) throw new Error("You have to play in the highlighted small board.");
  if (s.boards[a.board][a.cell] !== null) throw new Error("That cell is taken. Pick an empty one.");
  const ns = clone(s), events = apply(ns, p, a.board, a.cell);
  return { state: ns, events };
}

/* ---------------- computer players ----------------
   Easy takes a small board when it can, blocks the obvious, otherwise plays at random. Medium and hard run Monte Carlo tree search: they play
   thousands of quick random games from the current position (using the real rules) and favour the moves that win most often. */
const rnd = rng => (rng || Math.random)();
const pickOf = (a, rng) => a[Math.floor(rnd(rng) * a.length)];

function winsBoard(cells, p, c) { const t = cells.slice(); t[c] = p; return !!lineOf(t, p); }
function easyMove(v, rng) {
  const s = { boards: v.boards, macro: v.macroBoard, active: v.activeBoard }, p = v.me, mv = legal(s);
  const win = mv.filter(m => winsBoard(v.boards[m.board], p, m.cell)), block = mv.filter(m => winsBoard(v.boards[m.board], 1 - p, m.cell));
  if (win.length && rnd(rng) < 0.8) return pickOf(win, rng);
  if (block.length && rnd(rng) < 0.6) return pickOf(block, rng);
  return pickOf(mv, rng);
}
function playout(s, rng) {                                          // random game to the end; returns the winner
  while (!s.over) { const mv = legal(s); const m = mv[Math.floor(rnd(rng) * mv.length)]; apply(s, s.turn, m.board, m.cell); }
  return s.winner;
}
function mcts(v, iters, rng) {
  const root = clone({ boards: v.boards, macro: v.macroBoard, active: v.activeBoard, turn: v.me, moveCount: v.moveCount, last: v.lastMove, over: false, winner: null, winLine: null, names: v.names });
  const p = v.me, mk = (state, move, parent) => ({ state, move, parent, kids: [], untried: state.over ? [] : legal(state), n: 0, w: 0 });   // w counts wins for the player who just moved
  const top = mk(root, null, null);
  for (let it = 0; it < iters; it++) {
    let node = top;
    while (!node.untried.length && node.kids.length) {              // select by UCB
      let best = null, bv = -1;
      for (const k of node.kids) { const u = k.w / k.n + 1.2 * Math.sqrt(Math.log(node.n + 1) / k.n); if (u > bv) { bv = u; best = k; } }
      node = best;
    }
    if (node.untried.length) {                                      // expand
      const i = Math.floor(rnd(rng) * node.untried.length), m = node.untried.splice(i, 1)[0], st = clone(node.state);
      apply(st, st.turn, m.board, m.cell); const k = mk(st, m, node); node.kids.push(k); node = k;
    }
    const sim = clone(node.state), w = sim.over ? sim.winner : playout(sim, rng);
    for (let q = node; q; q = q.parent) { q.n++; const mover = q.parent ? q.parent.state.turn : 1 - top.state.turn; q.w += w === mover ? 1 : w === "draw" ? 0.5 : 0; }
  }
  let best = null, bn = -1; for (const k of top.kids) if (k.n > bn) { bn = k.n; best = k; }
  return best ? { type: "play", board: best.move.board, cell: best.move.cell } : null;
}
function botDecide(v, level, mem, rng) {
  if (level === "easy") return easyMove(v, rng);
  const mv = legal({ boards: v.boards, macro: v.macroBoard, active: v.activeBoard });
  if (level === "medium" && rnd(rng) < 0.1) return pickOf(mv, rng);
  return mcts(v, level === "hard" ? 4000 : 350, rng) || pickOf(mv, rng);
}

const GameEngine = {
  id: "ultgrid", minPlayers: 2, maxPlayers: 2,
  newGame, view, actions, act, isOver: s => s.over,
  ranking: s => (s.winner === 0 || s.winner === 1 ? [[s.winner], [1 - s.winner]] : [[0, 1]]),
  waitingOn: s => (s.over ? [] : [s.turn]),
  autoplay: (s, p) => (s.over || p !== s.turn ? null : legal(s)[0]),
  onlineOptions: [],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
