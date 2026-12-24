/* Fence Line — pure deterministic Dots-and-Fields engine with chain-counting AI */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SIZES = [4, 5, 6];

  function makeGrid(rows, cols, fill) {
    const g = [];
    for (let r = 0; r < rows; r++) g.push(new Array(cols).fill(fill));
    return g;
  }

  function newGame(config) {
    const n = Math.max(2, Math.min(4, (config && config.players) | 0 || 2));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqSize = config && config.options ? Number(config.options.size) : 5;
    const size = SIZES.includes(reqSize) ? reqSize : 5;

    return {
      n,
      names,
      options: { size },
      size,
      h: makeGrid(size + 1, size, null), // horizontal fences
      v: makeGrid(size, size + 1, null), // vertical fences
      boxes: makeGrid(size, size, null), // claimed box owners
      scores: new Array(n).fill(0),
      remainingBoxes: size * size,
      turn: 0,
      phase: "playing",
      lastMove: null,
      winner: null,
      winners: []
    };
  }

  function boxSides(h, v, r, c) {
    let cnt = 0;
    if (h[r][c] !== null) cnt++;
    if (h[r + 1][c] !== null) cnt++;
    if (v[r][c] !== null) cnt++;
    if (v[r][c + 1] !== null) cnt++;
    return cnt;
  }

  function adjacentBoxes(size, o, r, c) {
    const out = [];
    if (o === "h") {
      if (r > 0) out.push([r - 1, c]);
      if (r < size) out.push([r, c]);
    } else {
      if (c > 0) out.push([r, c - 1]);
      if (c < size) out.push([r, c]);
    }
    return out;
  }

  function actions(state, p) {
    if (state.phase === "over" || p !== state.turn) return [];
    const size = state.size;
    const out = [];
    for (let r = 0; r <= size; r++) {
      for (let c = 0; c < size; c++) {
        if (state.h[r][c] === null) out.push({ type: "draw", o: "h", r, c });
      }
    }
    for (let r = 0; r < size; r++) {
      for (let c = 0; c <= size; c++) {
        if (state.v[r][c] === null) out.push({ type: "draw", o: "v", r, c });
      }
    }
    return out;
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The game is already over.");
    if (p !== state.turn) throw new Error("It is " + state.names[state.turn] + "'s turn.");
    if (!action || action.type !== "draw") throw new Error("Draw a fence between two adjacent posts.");

    const { o, r, c } = action;
    const size = state.size;
    if (o !== "h" && o !== "v") throw new Error("Fence orientation must be 'h' or 'v'.");
    if (!Number.isInteger(r) || !Number.isInteger(c)) throw new Error("Invalid fence coordinates.");
    if (o === "h") {
      if (r < 0 || r > size || c < 0 || c >= size) throw new Error("That fence is outside the meadow.");
      if (state.h[r][c] !== null) throw new Error("There is already a fence there.");
    } else {
      if (r < 0 || r >= size || c < 0 || c > size) throw new Error("That fence is outside the meadow.");
      if (state.v[r][c] !== null) throw new Error("There is already a fence there.");
    }

    const s = {
      ...state,
      h: state.h.map(row => row.slice()),
      v: state.v.map(row => row.slice()),
      boxes: state.boxes.map(row => row.slice()),
      scores: state.scores.slice(),
      winners: state.winners.slice()
    };

    if (o === "h") s.h[r][c] = p;
    else s.v[r][c] = p;

    const claimed = [];
    const adj = adjacentBoxes(size, o, r, c);
    for (let i = 0; i < adj.length; i++) {
      const [br, bc] = adj[i];
      if (s.boxes[br][bc] === null && boxSides(s.h, s.v, br, bc) === 4) {
        s.boxes[br][bc] = p;
        s.scores[p]++;
        s.remainingBoxes--;
        claimed.push([br, bc]);
      }
    }

    s.lastMove = { player: p, o, r, c, claimed };
    const events = [{ type: "fenced", player: p, o, r, c, claimed }];

    if (s.remainingBoxes <= 0) {
      s.phase = "over";
      let best = -1;
      for (let i = 0; i < s.n; i++) if (s.scores[i] > best) best = s.scores[i];
      const winners = [];
      for (let i = 0; i < s.n; i++) if (s.scores[i] === best) winners.push(i);
      s.winners = winners;
      s.winner = winners[0];
      events.push({ type: "gameOver", winner: s.winner, winners: winners.slice(), scores: s.scores.slice() });
    } else if (claimed.length === 0) {
      s.turn = (s.turn + 1) % s.n;
    }
    // If claimed.length > 0, same player goes again!

    return { state: s, events };
  }

  function view(state, p) {
    return {
      id: "fence",
      phase: state.phase,
      me: typeof p === "number" ? p : state.turn,
      turn: state.turn,
      names: state.names.slice(),
      size: state.size,
      h: state.h.map(r => r.slice()),
      v: state.v.map(r => r.slice()),
      boxes: state.boxes.map(r => r.slice()),
      scores: state.scores.slice(),
      remainingBoxes: state.remainingBoxes,
      lastMove: state.lastMove ? { ...state.lastMove, claimed: state.lastMove.claimed.map(x => x.slice()) } : null,
      winner: state.winner,
      winners: state.winners.slice()
    };
  }

  function isOver(state) {
    return state.phase === "over";
  }

  function waitingOn(state) {
    return state.phase === "over" ? [] : [state.turn];
  }

  /* Simulate greedy capture of all 3-sided boxes on cloned h/v after placing move `m`.
     Returns how many boxes the opponent would capture in the resulting chain. */
  function chainLengthAfter(state, m) {
    const size = state.size;
    const h = state.h.map(row => row.slice());
    const v = state.v.map(row => row.slice());
    if (m.o === "h") h[m.r][m.c] = 0;
    else v[m.r][m.c] = 0;

    let captured = 0;
    let progress = true;
    while (progress) {
      progress = false;
      for (let br = 0; br < size; br++) {
        for (let bc = 0; bc < size; bc++) {
          if (boxSides(h, v, br, bc) === 3) {
            if (h[br][bc] === null) h[br][bc] = 1;
            else if (h[br + 1][bc] === null) h[br + 1][bc] = 1;
            else if (v[br][bc] === null) v[br][bc] = 1;
            else if (v[br][bc + 1] === null) v[br][bc + 1] = 1;
            captured++;
            progress = true;
          }
        }
      }
    }
    return captured;
  }

  function pickRandom(list, rng) {
    return list[Math.floor(rng() * list.length)];
  }

  function botDecide(v, level, mem, rng) {
    const lv = level || "medium";
    const rand = typeof rng === "function" ? rng : (() => 0.5);
    const p = typeof v.me === "number" ? v.me : v.turn;
    const nPlayers = v.names ? v.names.length : (v.n || 2);
    const moves = actions(v, p);
    if (moves.length === 0) return null;

    const size = v.size;
    const scoring = [];
    const safe = [];
    const unsafe = [];

    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      const adj = adjacentBoxes(size, m.o, m.r, m.c);
      let completes = 0;
      let givesAway = false;
      for (let j = 0; j < adj.length; j++) {
        const [br, bc] = adj[j];
        const sides = boxSides(v.h, v.v, br, bc);
        if (sides === 3) completes++;
        else if (sides === 2) givesAway = true;
      }
      if (completes > 0) scoring.push({ m, completes });
      else if (!givesAway) safe.push(m);
      else unsafe.push(m);
    }

    if (lv === "easy") {
      if (scoring.length && rand() < 0.4) return pickRandom(scoring, rand).m;
      return pickRandom(moves, rand);
    }

    if (lv === "medium") {
      if (scoring.length) {
        scoring.sort((a, b) => b.completes - a.completes);
        return scoring[0].m;
      }
      if (safe.length) return pickRandom(safe, rand);
      return pickRandom(unsafe, rand);
    }

    // Hard: chain counting + exact double-cross endgame
    if (scoring.length) {
      // Double-cross: when no safe moves remain, taking the current chain leaves us forced to open
      // the next chain. If the current open chain has exactly 2 boxes left (1 scoring move m0
      // completing 1 box, leading to 1 last scoring move farEdge completing the 2nd box, and
      // playing farEdge now does NOT complete a box), sacrificing those 2 boxes forces the opponent
      // to open the next chain for us — winning whenever the next chain has >= 3 boxes!
      if (nPlayers === 2 && safe.length === 0 && scoring.length === 1 && scoring[0].completes === 1 && v.remainingBoxes >= 5) {
        const m0 = scoring[0].m;
        const simH = v.h.map(row => row.slice());
        const simV = v.v.map(row => row.slice());
        if (m0.o === "h") simH[m0.r][m0.c] = p; else simV[m0.r][m0.c] = p;
        const nextScoring = [];
        let nextHasSafe = false;
        for (let i = 0; i < moves.length; i++) {
          const nm = moves[i];
          if (nm.o === m0.o && nm.r === m0.r && nm.c === m0.c) continue;
          const adj = adjacentBoxes(size, nm.o, nm.r, nm.c);
          let comp = 0, give = false;
          for (let j = 0; j < adj.length; j++) {
            const sides = boxSides(simH, simV, adj[j][0], adj[j][1]);
            if (sides === 3) comp++;
            else if (sides === 2) give = true;
          }
          if (comp > 0) nextScoring.push(nm);
          else if (!give) nextHasSafe = true;
        }
        if (!nextHasSafe && nextScoring.length === 1) {
          const farEdge = nextScoring[0];
          // Verify farEdge doesn't already complete a box, and after opponent takes both boxes,
          // the shortest chain they must open is >= 3 boxes
          const dcLen = chainLengthAfter(v, farEdge);
          if (dcLen === 2) {
            return farEdge;
          }
        }
      }
      scoring.sort((a, b) => b.completes - a.completes);
      return scoring[0].m;
    }

    if (safe.length) {
      return pickRandom(safe, rand);
    }

    let minChain = Infinity;
    let bestSacrifices = [];
    for (let i = 0; i < unsafe.length; i++) {
      const m = unsafe[i];
      const len = chainLengthAfter(v, m);
      if (len < minChain) {
        minChain = len;
        bestSacrifices = [m];
      } else if (len === minChain) {
        bestSacrifices.push(m);
      }
    }
    return pickRandom(bestSacrifices, rand);
  }

  function ranking(state) {
    const seats = [];
    for (let i = 0; i < state.n; i++) seats.push(i);
    seats.sort((a, b) => state.scores[b] - state.scores[a]);
    const groups = [];
    for (let i = 0; i < seats.length; i++) {
      const s = seats[i];
      if (groups.length && state.scores[s] === state.scores[groups[groups.length - 1][0]]) {
        groups[groups.length - 1].push(s);
      } else {
        groups.push([s]);
      }
    }
    return groups;
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }


  /* ---------- the ending's small prizes and the pause that moves on by itself (docs/game-contract.md, "Room extras") ----------
     The counters live beside the game in state.stats and never go into a view. A game saved before they existed starts them at nothing. */
  function counted(s0, p, a, rng) {
    const r = act(s0, p, a, rng), stats = Array.from({ length: s0.n }, (_, i) => Object.assign({}, (s0.stats || [])[i]));
    const add = (i, k, x) => { if (stats[i]) stats[i][k] = (stats[i][k] || 0) + (x == null ? 1 : x); };
    const most = (i, k, x) => { if (stats[i] && x > (stats[i][k] || 0)) stats[i][k] = x; };
    tally(s0, r.state, p, a, r.events || [], stats, add, most);
    return { state: Object.assign({}, r.state, { stats }), events: r.events };
  }
  function prizes(s) {
    const st = s.stats || [], out = [];
    return { out, top(key, least, title, detail) { const m = Math.max(0, ...st.map(x => x[key] || 0)); if (m >= least) st.forEach((x, i) => { if ((x[key] || 0) === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); } };
  }
  function tally(s0, s, p, a, ev, st, add, most) {
    ev.forEach(e => { if (e.type === "fenced" && e.claimed.length) { add(p, "run", e.claimed.length); most(p, "chain", st[p].run); if (e.claimed.length > 1) add(p, "twins"); } });
    if (s.turn !== p && st[p]) st[p].run = 0;
  }
  function awards(s) {
    const z = prizes(s);
    z.top("chain", 3, "Chain reaction", "Closed {n} fields in one turn");
    z.top("twins", 1, "Two birds", "Closed two fields with one fence {n} times");
    return z.out;
  }

  return {
    id: "fence",
    minPlayers: 2,
    maxPlayers: 4,
    newGame,
    actions,
    act: counted,
    awards,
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
