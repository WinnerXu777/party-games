/* Stone Rivers (mancala): rules engine. Contract: games/mancala/BRIEF.md. Pure functions, no DOM, no Math.random.
   Pits 0..5 are player 0's, 6 is player 0's store, 7..12 are player 1's, 13 is player 1's store. Sowing runs 0 -> 13 -> 0 and skips the
   opponent's store. Last stone in your store: go again. Last stone in an empty pit on your side with stones opposite: capture both. */
(function (root) {
"use strict";

const STORE = [6, 13], FIRST = [0, 7];
const mine = (p, i) => (p === 0 ? i >= 0 && i <= 5 : i >= 7 && i <= 12);

/* One move on a bare pit array. Returns {pits, turn, landed, path, captured, capturedFrom, swept, over}. Used by the engine and by the bots. */
function sow(pits0, p, pit) {
  const pits = pits0.slice(), path = []; let n = pits[pit]; pits[pit] = 0; let i = pit;
  const skip = STORE[1 - p];
  while (n > 0) { i = (i + 1) % 14; if (i === skip) continue; pits[i]++; n--; path.push(i); }
  const landed = i; let captured = 0, capturedFrom = null, extra = false;
  if (landed === STORE[p]) extra = true;
  else if (mine(p, landed) && pits[landed] === 1 && pits[12 - landed] > 0) {
    captured = pits[12 - landed] + 1; capturedFrom = 12 - landed;
    pits[STORE[p]] += captured; pits[landed] = 0; pits[12 - landed] = 0;
  }
  let swept = null, over = false;
  const side = q => { let s = 0; for (let k = FIRST[q]; k < FIRST[q] + 6; k++) s += pits[k]; return s; };
  if (side(0) === 0 || side(1) === 0) {
    over = true;
    for (const q of [0, 1]) { const s = side(q); if (s > 0) { swept = { player: q, count: s }; for (let k = FIRST[q]; k < FIRST[q] + 6; k++) pits[k] = 0; pits[STORE[q]] += s; } }
  }
  return { pits, turn: extra && !over ? p : 1 - p, extra: extra && !over, landed, path, captured, capturedFrom, swept, over };
}
const legal = (pits, p) => { const out = []; for (let k = FIRST[p]; k < FIRST[p] + 6; k++) if (pits[k] > 0) out.push(k); return out; };
const winnerOf = pits => pits[6] > pits[13] ? 0 : pits[13] > pits[6] ? 1 : "draw";

function newGame(config) {
  const o = Object.assign({ stonesPerPit: 4 }, config && config.options);
  const n = Math.max(1, Math.min(6, o.stonesPerPit | 0 || 4)), pits = Array(14).fill(n); pits[6] = pits[13] = 0;
  return { pits, turn: 0, over: false, winner: null, extra: false, last: null, options: { stonesPerPit: n }, names: (config && config.names) || ["Player 1", "Player 2"] };
}

function view(s, p) {
  const v = { id: "mancala", phase: s.over ? "over" : "playing", turn: s.turn, me: p, pits: s.pits.slice(), extraTurn: s.extra, scores: [s.pits[6], s.pits[13]], names: s.names.slice() };
  if (s.last) v.lastMove = Object.assign({}, s.last);
  if (s.over) v.winner = s.winner;
  return v;
}

function actions(s, p) { return s.over || p !== s.turn ? [] : legal(s.pits, p).map(pit => ({ type: "sow", pit })); }

function act(s, p, a) {
  if (s.over) throw new Error("The game is over.");
  if (p !== s.turn) throw new Error("It is not your turn.");
  if (!a || a.type !== "sow") throw new Error("Pick a pit to sow.");
  const pit = a.pit | 0;
  if (!mine(p, pit)) throw new Error("Pick one of the pits on your side.");
  if (s.pits[pit] === 0) throw new Error("That pit is empty. Pick a pit with stones in it.");
  const r = sow(s.pits, p, pit), events = [{ type: "sowed", player: p, pit, path: r.path, landed: r.landed }];
  if (r.captured) events.push({ type: "captured", player: p, fromPit: r.landed, oppositePit: r.capturedFrom, count: r.captured });
  if (r.extra) events.push({ type: "extraTurn", player: p });
  if (r.swept) events.push({ type: "swept", player: r.swept.player, count: r.swept.count });
  const ns = Object.assign({}, s, { pits: r.pits, turn: r.turn, extra: r.extra, over: r.over, last: { player: p, pit, landed: r.landed, captured: r.captured } });
  if (r.over) { ns.winner = winnerOf(r.pits); events.push({ type: "gameOver", winner: ns.winner, scores: [r.pits[6], r.pits[13]] }); }
  return { state: ns, events };
}

/* ---------------- computer players ----------------
   Perfect information, so a bot searches ahead with the real rules (sow). Easy looks one move ahead and often just plays something;
   medium searches 4 moves; hard searches 9 with alpha-beta and prefers faster wins. */
const rnd = rng => (rng || Math.random)();
function search(pits, turn, depth, alpha, beta, me) {
  const mv = legal(pits, turn);
  if (!mv.length || depth === 0) return pits[STORE[me]] - pits[STORE[1 - me]];
  const maxing = turn === me; let best = maxing ? -1e9 : 1e9;
  const ordered = mv.slice().sort((x, y) => y - x);            // moves close to the store first: more extra turns, better pruning
  for (const m of ordered) {
    const r = sow(pits, turn, m);
    const val = r.over ? (r.pits[STORE[me]] - r.pits[STORE[1 - me]]) * 2 : search(r.pits, r.turn, r.extra ? depth : depth - 1, alpha, beta, me);
    if (maxing) { if (val > best) best = val; if (best > alpha) alpha = best; } else { if (val < best) best = val; if (best < beta) beta = best; }
    if (beta <= alpha) break;
  }
  return best;
}
function botDecide(v, level, mem, rng) {
  const p = v.me, mv = legal(v.pits, p); if (!mv.length) return null;
  const slip = { easy: 0.35, medium: 0.08, hard: 0 }[level];
  if (rnd(rng) < slip) return { type: "sow", pit: mv[Math.floor(rnd(rng) * mv.length)] };
  const depth = { easy: 1, medium: 4, hard: 9 }[level];
  let best = null, bv = -1e9;
  for (const m of mv) {
    const r = sow(v.pits, p, m);
    let val = r.over ? (r.pits[STORE[p]] - r.pits[STORE[1 - p]]) * 2 : search(r.pits, r.turn, r.extra ? depth : depth - 1, -1e9, 1e9, p);
    val += rnd(rng) * 0.01;                                    // break ties differently each game
    if (val > bv) { bv = val; best = m; }
  }
  return { type: "sow", pit: best };
}

const GameEngine = {
  id: "mancala", minPlayers: 2, maxPlayers: 2,
  newGame, view, actions, act, isOver: s => s.over,
  ranking: s => (s.winner === 0 || s.winner === 1 ? [[s.winner], [1 - s.winner]] : [[0, 1]]),
  waitingOn: s => (s.over ? [] : [s.turn]),
  autoplay: (s, p) => (s.over || p !== s.turn ? null : { type: "sow", pit: legal(s.pits, p)[0] }),
  onlineOptions: ["stonesPerPit"],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
