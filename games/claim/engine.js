/* Claimstake — turn-based territory claiming & enclosing engine */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const VALID_SIZES = ["auto", "small", "large"];

  const STRINGS = {
    title: "Claimstake",
    firstMove: "Claim any empty tile to stake your start.",
    normalMove: "Claim an empty tile next to your territory.",
    overTitle: "Final Survey"
  };

  function resolveBoardSize(n, sizeOpt) {
    if (sizeOpt === "small") return 5;
    if (sizeOpt === "large") return 7;
    if (n <= 2) return 5;
    if (n <= 4) return 6;
    return 7;
  }

  function newGame(config, rng) {
    const n = Math.max(2, Math.min(6, (config && config.players) | 0 || 2));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqSize = config && config.options ? String(config.options.size || "auto") : "auto";
    const sizeOpt = VALID_SIZES.includes(reqSize) ? reqSize : "auto";
    const size = resolveBoardSize(n, sizeOpt);
    const board = new Array(size * size).fill(-1);
    const enclosed = new Array(size * size).fill(false);

    return {
      n,
      names,
      options: { size: sizeOpt },
      size,
      board,       // -1 empty, 0..n-1 owner seat
      enclosed,    // true if claimed via enclosure
      counts: new Array(n).fill(0),
      turn: 0,
      moveCount: 0,
      lastMove: null,      // { player, r, c, enclosedCells: [[r,c],...] }
      phase: "play",       // "play" | "over"
      winners: []
    };
  }

  function legalMovesFor(board, size, p) {
    let hasAny = false;
    for (let i = 0; i < board.length; i++) {
      if (board[i] === p) { hasAny = true; break; }
    }
    const moves = [];
    if (!hasAny) {
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (board[r * size + c] === -1) moves.push({ type: "claim", r, c });
        }
      }
      return moves;
    }
    const seen = new Uint8Array(size * size);
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (board[r * size + c] !== p) continue;
        for (let d = 0; d < 4; d++) {
          const nr = r + DIRS[d][0];
          const nc = c + DIRS[d][1];
          if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
          const idx = nr * size + nc;
          if (board[idx] === -1 && !seen[idx]) {
            seen[idx] = 1;
            moves.push({ type: "claim", r: nr, c: nc });
          }
        }
      }
    }
    return moves;
  }

  function findEnclosures(board, size, p) {
    const total = size * size;
    const maxPocket = Math.floor(total / 2);
    const visited = new Uint8Array(total);
    const captured = [];

    for (let start = 0; start < total; start++) {
      if (board[start] !== -1 || visited[start]) continue;
      const queue = [start];
      visited[start] = 1;
      let touchesSelf = false;
      let touchesOpp = false;
      for (let q = 0; q < queue.length; q++) {
        const idx = queue[q];
        const r = Math.floor(idx / size);
        const c = idx % size;
        for (let d = 0; d < 4; d++) {
          const nr = r + DIRS[d][0];
          const nc = c + DIRS[d][1];
          if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
          const nidx = nr * size + nc;
          const v = board[nidx];
          if (v === -1) {
            if (!visited[nidx]) {
              visited[nidx] = 1;
              queue.push(nidx);
            }
          } else if (v === p) {
            touchesSelf = true;
          } else {
            touchesOpp = true;
          }
        }
      }
      if (touchesSelf && !touchesOpp && queue.length < maxPocket) {
        for (let i = 0; i < queue.length; i++) captured.push(queue[i]);
      }
    }
    return captured;
  }

  function simulateMove(board, size, p, r, c) {
    const next = board.slice();
    next[r * size + c] = p;
    const enc = findEnclosures(next, size, p);
    for (let i = 0; i < enc.length; i++) next[enc[i]] = p;
    return { board: next, enclosedIndices: enc };
  }

  function waitingOn(state) {
    return state.phase === "over" ? [] : [state.turn];
  }

  function actions(state, p) {
    if (state.phase === "over" || p !== state.turn) return [];
    return legalMovesFor(state.board, state.size, p);
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The game is already over.");
    if (p !== state.turn) throw new Error("It is not your turn.");
    if (!action || action.type !== "claim") throw new Error("Choose a tile to claim.");
    const r = Number(action.r);
    const c = Number(action.c);
    if (!Number.isInteger(r) || !Number.isInteger(c) || r < 0 || r >= state.size || c < 0 || c >= state.size) {
      throw new Error("Tile is out of bounds.");
    }
    const idx = r * state.size + c;
    if (state.board[idx] !== -1) throw new Error("That tile is already claimed.");

    // Check adjacency if player already owns a tile
    if (state.counts[p] > 0) {
      let adj = false;
      for (let d = 0; d < 4; d++) {
        const nr = r + DIRS[d][0];
        const nc = c + DIRS[d][1];
        if (nr >= 0 && nr < state.size && nc >= 0 && nc < state.size && state.board[nr * state.size + nc] === p) {
          adj = true;
          break;
        }
      }
      if (!adj) throw new Error("Claim a tile next to your territory.");
    }

    const sim = simulateMove(state.board, state.size, p, r, c);
    const enclosed = state.enclosed.slice();
    const enclosedCells = [];
    for (let i = 0; i < sim.enclosedIndices.length; i++) {
      const eidx = sim.enclosedIndices[i];
      enclosed[eidx] = true;
      enclosedCells.push([Math.floor(eidx / state.size), eidx % state.size]);
    }

    const counts = state.counts.slice();
    counts[p] += 1 + sim.enclosedIndices.length;

    const events = [{ type: "claimed", player: p, r, c, enclosed: enclosedCells.length }];

    // Find next player with a legal move
    let nextTurn = -1;
    for (let step = 1; step <= state.n; step++) {
      const cand = (p + step) % state.n;
      if (legalMovesFor(sim.board, state.size, cand).length > 0) {
        nextTurn = cand;
        break;
      }
    }

    let phase = "play";
    let winners = [];
    if (nextTurn === -1) {
      phase = "over";
      let best = -1;
      for (let i = 0; i < state.n; i++) if (counts[i] > best) best = counts[i];
      for (let i = 0; i < state.n; i++) if (counts[i] === best) winners.push(i);
      events.push({ type: "over", winners: winners.slice() });
      nextTurn = state.turn;
    }

    const s = {
      ...state,
      board: sim.board,
      enclosed,
      counts,
      turn: nextTurn,
      moveCount: state.moveCount + 1,
      lastMove: { player: p, r, c, enclosedCells },
      phase,
      winners
    };

    return { state: s, events };
  }

  function view(state, p) {
    const isSeat = Number.isInteger(p) && p >= 0 && p < state.n;
    const winner = state.phase === "over"
      ? (state.winners.length === 1 ? state.winners[0] : "draw")
      : null;
    const legal = (state.phase === "play" && (!isSeat || p === state.turn))
      ? legalMovesFor(state.board, state.size, state.turn).map(m => [m.r, m.c])
      : [];

    return {
      n: state.n,
      names: state.names.slice(),
      options: { ...state.options },
      size: state.size,
      board: state.board.slice(),
      enclosed: state.enclosed.slice(),
      counts: state.counts.slice(),
      turn: state.turn,
      moveCount: state.moveCount,
      lastMove: state.lastMove
        ? {
            player: state.lastMove.player,
            r: state.lastMove.r,
            c: state.lastMove.c,
            enclosedCells: state.lastMove.enclosedCells.map(x => x.slice())
          }
        : null,
      legal,
      seat: isSeat ? p : null,
      phase: state.phase,
      winners: state.winners.slice(),
      winner,
      strings: STRINGS
    };
  }

  function isOver(state) {
    return state.phase === "over";
  }

  function ranking(state) {
    const seats = [];
    for (let i = 0; i < state.n; i++) seats.push(i);
    seats.sort((a, b) => state.counts[b] - state.counts[a]);
    const groups = [];
    for (let i = 0; i < seats.length; i++) {
      const s = seats[i];
      if (groups.length && state.counts[s] === state.counts[groups[groups.length - 1][0]]) {
        groups[groups.length - 1].push(s);
      } else {
        groups.push([s]);
      }
    }
    return groups;
  }

  function botDecide(v, level, mem, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const me = v.seat !== null ? v.seat : v.turn;
    const moves = legalMovesFor(v.board, v.size, me);
    if (!moves.length) return { type: "claim", r: 0, c: 0 };

    const lv = level === "easy" || level === "hard" ? level : "medium";
    if (lv === "easy") {
      return moves[Math.floor(rand() * moves.length)];
    }

    if (lv === "medium") {
      let best = -1;
      let cands = [];
      for (let i = 0; i < moves.length; i++) {
        const m = moves[i];
        const sim = simulateMove(v.board, v.size, me, m.r, m.c);
        const gain = 1 + sim.enclosedIndices.length;
        if (gain > best) { best = gain; cands = [m]; }
        else if (gain === best) cands.push(m);
      }
      return cands[Math.floor(rand() * cands.length)];
    }

    // Hard: 1-move lookahead for own enclosures + blocking leader + mobility/center
    const size = v.size;
    // Identify leader among opponents
    let leader = -1;
    let leaderCnt = -1;
    for (let i = 0; i < v.n; i++) {
      if (i !== me && v.counts[i] > leaderCnt) {
        leaderCnt = v.counts[i];
        leader = i;
      }
    }

    // Precompute leader's legal moves and their enclosure value so blocking is O(1) lookup
    const leaderThreat = new Float64Array(size * size);
    if (leader >= 0) {
      const lMoves = legalMovesFor(v.board, size, leader);
      // Skip expensive full scan if leader hasn't placed yet
      if (v.counts[leader] > 0) {
        for (let i = 0; i < lMoves.length; i++) {
          const lm = lMoves[i];
          const lsim = simulateMove(v.board, size, leader, lm.r, lm.c);
          leaderThreat[lm.r * size + lm.c] = 1 + lsim.enclosedIndices.length * 1.4;
        }
      }
    }

    // If first move, prefer slightly off-center / strong anchor tiles (not corners)
    const center = (size - 1) / 2;
    let bestScore = -1e9;
    let bestMove = moves[0];

    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      const sim = simulateMove(v.board, size, me, m.r, m.c);
      const immGain = 1 + sim.enclosedIndices.length;

      // 1-move lookahead for our own next enclosure (sample up to 14 own frontier moves to keep < 200ms)
      let nextEncBest = 0;
      const myNext = legalMovesFor(sim.board, size, me);
      const step = myNext.length > 14 ? Math.ceil(myNext.length / 14) : 1;
      for (let j = 0; j < myNext.length; j += step) {
        const nm = myNext[j];
        const nsim = simulateMove(sim.board, size, me, nm.r, nm.c);
        if (nsim.enclosedIndices.length > nextEncBest) {
          nextEncBest = nsim.enclosedIndices.length;
        }
      }

      const blockVal = leaderThreat[m.r * size + m.c];
      const mobility = myNext.length;
      const distCenter = Math.abs(m.r - center) + Math.abs(m.c - center);

      const score = immGain * 10
        + nextEncBest * 3.5
        + blockVal * 4.5
        + mobility * 0.45
        - distCenter * 0.25
        + rand() * 0.05;

      if (score > bestScore) {
        bestScore = score;
        bestMove = m;
      }
    }
    return bestMove;
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "claim",
    minPlayers: 2,
    maxPlayers: 6,
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    ranking,
    onlineOptions: ["size"],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
