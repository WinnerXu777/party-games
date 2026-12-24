/* Drop Line — 7x6 four-in-a-row with Anvil & Row Shifter special discs + alpha-beta AI */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const ROWS = 6;
  const COLS = 7;
  const COL_ORDER = [3, 2, 4, 1, 5, 0, 6];

  function emptyBoard() {
    const b = [];
    for (let r = 0; r < ROWS; r++) b.push(new Array(COLS).fill(null));
    return b;
  }

  function cloneBoard(b) {
    const out = new Array(ROWS);
    for (let r = 0; r < ROWS; r++) out[r] = b[r].slice();
    return out;
  }

  function newGame(config) {
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [
      (rawNames[0] && String(rawNames[0]).trim()) || "Player 1",
      (rawNames[1] && String(rawNames[1]).trim()) || "Player 2"
    ];
    const specialsOn = !(config && config.options && config.options.specials === false);
    const sp = specialsOn ? { anvil: 1, shift: 1 } : { anvil: 0, shift: 0 };

    return {
      n: 2,
      names,
      options: { specials: specialsOn },
      rows: ROWS,
      cols: COLS,
      board: emptyBoard(),
      specials: [{ ...sp }, { ...sp }],
      turn: 0,
      phase: "playing",
      lastMove: null,
      winLine: null,
      winner: null,
      draw: false
    };
  }

  function lowestEmptyRow(board, col) {
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][col] === null) return r;
    }
    return -1;
  }

  function applyGravity(board) {
    for (let c = 0; c < COLS; c++) {
      let write = ROWS - 1;
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r][c] !== null) {
          const val = board[r][c];
          board[r][c] = null;
          board[write][c] = val;
          write--;
        }
      }
    }
  }

  function findWinLine(board, player) {
    const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (board[r][c] !== player) continue;
        for (let d = 0; d < 4; d++) {
          const dr = dirs[d][0], dc = dirs[d][1];
          const r3 = r + 3 * dr, c3 = c + 3 * dc;
          if (r3 < 0 || r3 >= ROWS || c3 < 0 || c3 >= COLS) continue;
          if (board[r + dr][c + dc] === player &&
              board[r + 2 * dr][c + 2 * dc] === player &&
              board[r3][c3] === player) {
            return [
              [r, c],
              [r + dr, c + dc],
              [r + 2 * dr, c + 2 * dc],
              [r3, c3]
            ];
          }
        }
      }
    }
    return null;
  }

  function isBoardFull(board) {
    for (let c = 0; c < COLS; c++) {
      if (board[0][c] === null) return false;
    }
    return true;
  }

  function applyDrop(board, specials, player, col, kind) {
    const b = cloneBoard(board);
    const sp = [{ ...specials[0] }, { ...specials[1] }];
    let row = lowestEmptyRow(b, col);
    if (row === -1) return null;

    let crushed = false;
    if (kind === "anvil") {
      if (sp[player].anvil <= 0) return null;
      sp[player].anvil--;
      if (row + 1 < ROWS && b[row + 1][col] !== null) {
        // Crush the single disc directly beneath and drop into its slot
        row = row + 1;
        crushed = true;
      }
      b[row][col] = player;
    } else if (kind === "shiftL" || kind === "shiftR") {
      if (sp[player].shift <= 0) return null;
      sp[player].shift--;
      b[row][col] = player;
      const orig = b[row].slice();
      if (kind === "shiftL") {
        for (let c = 0; c < COLS; c++) b[row][c] = orig[(c + 1) % COLS];
      } else {
        for (let c = 0; c < COLS; c++) b[row][c] = orig[(c + COLS - 1) % COLS];
      }
      applyGravity(b);
    } else {
      b[row][col] = player;
    }

    return { board: b, specials: sp, row, crushed };
  }

  function actions(state, p) {
    if (state.phase === "over" || p !== state.turn) return [];
    const out = [];
    const sp = state.specials[p];
    for (let c = 0; c < COLS; c++) {
      if (state.board[0][c] !== null) continue;
      out.push({ type: "drop", col: c, kind: "normal" });
      if (sp.anvil > 0) out.push({ type: "drop", col: c, kind: "anvil" });
      if (sp.shift > 0) {
        out.push({ type: "drop", col: c, kind: "shiftL" });
        out.push({ type: "drop", col: c, kind: "shiftR" });
      }
    }
    return out;
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The match is already over.");
    if (p !== state.turn) throw new Error("It is " + state.names[state.turn] + "'s turn.");
    if (!action || action.type !== "drop") throw new Error("Choose a column to drop a disc.");

    const col = action.col;
    const kind = action.kind || "normal";
    if (!Number.isInteger(col) || col < 0 || col >= COLS) throw new Error("Pick a column between 1 and 7.");
    if (state.board[0][col] !== null) throw new Error("That column is already full.");
    if (kind !== "normal" && kind !== "anvil" && kind !== "shiftL" && kind !== "shiftR") {
      throw new Error("Unknown disc type.");
    }
    if (kind === "anvil" && state.specials[p].anvil <= 0) throw new Error("You have already used your Anvil disc.");
    if ((kind === "shiftL" || kind === "shiftR") && state.specials[p].shift <= 0) {
      throw new Error("You have already used your Row Shifter disc.");
    }

    const res = applyDrop(state.board, state.specials, p, col, kind);
    const s = {
      ...state,
      board: res.board,
      specials: res.specials,
      lastMove: { player: p, col, row: res.row, kind }
    };

    const events = [{ type: "dropped", player: p, col, row: res.row, kind, crushed: res.crushed }];

    // Active player wins priority if both connect 4 simultaneously after a shift
    const myWin = findWinLine(s.board, p);
    const opp = 1 - p;
    const oppWin = myWin ? null : findWinLine(s.board, opp);

    if (myWin) {
      s.phase = "over";
      s.winner = p;
      s.winLine = myWin;
      events.push({ type: "gameOver", winner: p, draw: false, winLine: myWin });
    } else if (oppWin) {
      s.phase = "over";
      s.winner = opp;
      s.winLine = oppWin;
      events.push({ type: "gameOver", winner: opp, draw: false, winLine: oppWin });
    } else if (isBoardFull(s.board)) {
      s.phase = "over";
      s.winner = null;
      s.draw = true;
      events.push({ type: "gameOver", winner: null, draw: true, winLine: null });
    } else {
      s.turn = opp;
    }

    return { state: s, events };
  }

  function view(state, p) {
    return {
      id: "drop",
      phase: state.phase,
      me: typeof p === "number" ? p : state.turn,
      turn: state.turn,
      names: state.names.slice(),
      rows: ROWS,
      cols: COLS,
      board: cloneBoard(state.board),
      specials: state.specials.map(x => ({ ...x })),
      lastMove: state.lastMove ? { ...state.lastMove } : null,
      winLine: state.winLine ? state.winLine.map(x => x.slice()) : null,
      winner: state.winner,
      draw: state.draw
    };
  }

  function isOver(state) {
    return state.phase === "over";
  }

  function waitingOn(state) {
    return state.phase === "over" ? [] : [state.turn];
  }

  /* Heuristic board evaluation from perspective of `me` */
  function scoreWindow(c0, c1, c2, c3, me, opp) {
    let myCnt = 0, oppCnt = 0;
    if (c0 === me) myCnt++; else if (c0 === opp) oppCnt++;
    if (c1 === me) myCnt++; else if (c1 === opp) oppCnt++;
    if (c2 === me) myCnt++; else if (c2 === opp) oppCnt++;
    if (c3 === me) myCnt++; else if (c3 === opp) oppCnt++;
    if (myCnt > 0 && oppCnt > 0) return 0;
    if (myCnt === 4) return 10000;
    if (oppCnt === 4) return -10000;
    if (myCnt === 3) return 16;
    if (myCnt === 2) return 4;
    if (oppCnt === 3) return -18;
    if (oppCnt === 2) return -4;
    return 0;
  }

  function evaluate(board, specials, me) {
    const opp = 1 - me;
    let score = 0;

    // Center control bonus
    for (let r = 0; r < ROWS; r++) {
      if (board[r][3] === me) score += 5;
      else if (board[r][3] === opp) score -= 5;
      if (board[r][2] === me || board[r][4] === me) score += 2;
      if (board[r][2] === opp || board[r][4] === opp) score -= 2;
    }

    // Horizontal windows
    for (let r = 0; r < ROWS; r++) {
      const row = board[r];
      for (let c = 0; c <= COLS - 4; c++) {
        score += scoreWindow(row[c], row[c + 1], row[c + 2], row[c + 3], me, opp);
      }
    }
    // Vertical windows
    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r <= ROWS - 4; r++) {
        score += scoreWindow(board[r][c], board[r + 1][c], board[r + 2][c], board[r + 3][c], me, opp);
      }
    }
    // Diagonal down-right
    for (let r = 0; r <= ROWS - 4; r++) {
      for (let c = 0; c <= COLS - 4; c++) {
        score += scoreWindow(board[r][c], board[r + 1][c + 1], board[r + 2][c + 2], board[r + 3][c + 3], me, opp);
      }
    }
    // Diagonal up-right
    for (let r = 3; r < ROWS; r++) {
      for (let c = 0; c <= COLS - 4; c++) {
        score += scoreWindow(board[r][c], board[r - 1][c + 1], board[r - 2][c + 2], board[r - 3][c + 3], me, opp);
      }
    }

    // Slight value for holding onto unused specials so the AI doesn't waste them trivially
    score += (specials[me].anvil * 10 + specials[me].shift * 10);
    score -= (specials[opp].anvil * 10 + specials[opp].shift * 10);
    return score;
  }

  function orderedMoves(board, specials, player, includeSpecials) {
    const out = [];
    for (let i = 0; i < COLS; i++) {
      const c = COL_ORDER[i];
      if (board[0][c] === null) out.push({ col: c, kind: "normal" });
    }
    if (includeSpecials) {
      const sp = specials[player];
      if (sp.anvil > 0) {
        for (let i = 0; i < COLS; i++) {
          const c = COL_ORDER[i];
          const r = lowestEmptyRow(board, c);
          // Only consider anvil where it actually crushes an opponent disc
          if (r >= 0 && r + 1 < ROWS && board[r + 1][c] === 1 - player) {
            out.push({ col: c, kind: "anvil" });
          }
        }
      }
      if (sp.shift > 0) {
        for (let i = 0; i < COLS; i++) {
          const c = COL_ORDER[i];
          if (board[0][c] === null) {
            out.push({ col: c, kind: "shiftL" });
            out.push({ col: c, kind: "shiftR" });
          }
        }
      }
    }
    return out;
  }

  function alphabeta(board, specials, depth, alpha, beta, curPlayer, me, allowSpecialsDepth) {
    const opp = 1 - me;
    if (findWinLine(board, me)) return 50000 + depth * 100;
    if (findWinLine(board, opp)) return -50000 - depth * 100;
    if (isBoardFull(board)) return 0;
    if (depth === 0) return evaluate(board, specials, me);

    const moves = orderedMoves(board, specials, curPlayer, depth >= allowSpecialsDepth);
    if (curPlayer === me) {
      let best = -Infinity;
      for (let i = 0; i < moves.length; i++) {
        const m = moves[i];
        const res = applyDrop(board, specials, curPlayer, m.col, m.kind);
        if (!res) continue;
        // Immediate win check (active player priority)
        const val = findWinLine(res.board, curPlayer)
          ? (50000 + depth * 100)
          : alphabeta(res.board, res.specials, depth - 1, alpha, beta, 1 - curPlayer, me, allowSpecialsDepth);
        if (val > best) best = val;
        if (best > alpha) alpha = best;
        if (alpha >= beta) break;
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < moves.length; i++) {
        const m = moves[i];
        const res = applyDrop(board, specials, curPlayer, m.col, m.kind);
        if (!res) continue;
        const val = findWinLine(res.board, curPlayer)
          ? (-50000 - depth * 100)
          : alphabeta(res.board, res.specials, depth - 1, alpha, beta, 1 - curPlayer, me, allowSpecialsDepth);
        if (val < best) best = val;
        if (best < beta) beta = best;
        if (alpha >= beta) break;
      }
      return best;
    }
  }

  function botDecide(v, level, mem, rng) {
    const lv = level || "medium";
    const rand = typeof rng === "function" ? rng : (() => 0.5);
    const p = typeof v.me === "number" ? v.me : v.turn;
    const opp = 1 - p;

    const normalCols = [];
    for (let i = 0; i < COLS; i++) {
      const c = COL_ORDER[i];
      if (v.board[0][c] === null) normalCols.push(c);
    }
    if (normalCols.length === 0) return null;

    // 1. Check immediate 1-move win (normal first, then specials)
    for (let i = 0; i < normalCols.length; i++) {
      const c = normalCols[i];
      const res = applyDrop(v.board, v.specials, p, c, "normal");
      if (res && findWinLine(res.board, p)) return { type: "drop", col: c, kind: "normal" };
    }
    if (lv !== "easy") {
      const spMoves = orderedMoves(v.board, v.specials, p, true).filter(m => m.kind !== "normal");
      for (let i = 0; i < spMoves.length; i++) {
        const m = spMoves[i];
        const res = applyDrop(v.board, v.specials, p, m.col, m.kind);
        if (res && findWinLine(res.board, p)) return { type: "drop", col: m.col, kind: m.kind };
      }
    }

    if (lv === "easy") {
      // Easy blocks obvious 1-move opponent wins ~70% of the time, otherwise random column
      if (rand() < 0.7) {
        for (let i = 0; i < normalCols.length; i++) {
          const c = normalCols[i];
          const res = applyDrop(v.board, v.specials, opp, c, "normal");
          if (res && findWinLine(res.board, opp)) return { type: "drop", col: c, kind: "normal" };
        }
      }
      const c = normalCols[Math.floor(rand() * normalCols.length)];
      return { type: "drop", col: c, kind: "normal" };
    }

    if (lv === "medium") {
      // 2-ply search on normal + specials at root
      const moves = orderedMoves(v.board, v.specials, p, true);
      let equals = [moves[0]];                    // equally good moves: pick one of them, or two computers play the same game every time
      let bestVal = -Infinity;
      for (let i = 0; i < moves.length; i++) {
        const m = moves[i];
        const res = applyDrop(v.board, v.specials, p, m.col, m.kind);
        if (!res) continue;
        const val = alphabeta(res.board, res.specials, 2, -Infinity, Infinity, opp, p, 99);
        if (val > bestVal) { bestVal = val; equals = [m]; } else if (val === bestVal) equals.push(m);
      }
      const bestMove = equals[Math.floor(rand() * equals.length)];
      return { type: "drop", col: bestMove.col, kind: bestMove.kind };
    }

    // Hard: 5-ply alpha-beta (6 total plies including root) with specials at root, well under 200ms
    const moves = orderedMoves(v.board, v.specials, p, true);
    let bestMove = moves[0];
    let bestVal = -Infinity;
    let alpha = -Infinity;
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      const res = applyDrop(v.board, v.specials, p, m.col, m.kind);
      if (!res) continue;
      const val = alphabeta(res.board, res.specials, 5, alpha, Infinity, opp, p, 99);
      if (val > bestVal) {
        bestVal = val;
        bestMove = m;
      }
      if (bestVal > alpha) alpha = bestVal;
    }
    return { type: "drop", col: bestMove.col, kind: bestMove.kind };
  }

  function ranking(state) {
    if (state.draw || state.winner == null) return [[0, 1]];
    return [[state.winner], [1 - state.winner]];
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "drop",
    minPlayers: 2,
    maxPlayers: 2,
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    ranking,
    onlineOptions: ["specials"],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
