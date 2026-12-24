/* Claimstake — turn-based territory claiming & enclosing engine, on several land shapes with gold, forest and mountains */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const VALID_SIZES = ["auto", "small", "large"];
  const VALID_LANDS = ["surprise", "open", "island", "river", "crescent", "twins"];
  const VALID_GROUNDS = ["mixed", "plain"];

  // what a tile is
  const PLAIN = 0, GOLD = 1, FOREST = 2, MOUNTAIN = 3, WATER = 4, BRIDGE = 5;
  // board values: -2 can never be claimed (water, mountain), -1 empty, 0..n-1 owner seat
  const BLOCKED = -2, EMPTY = -1;

  /* Land shapes for a small, a middle and a large table.  . land   ~ water   = bridge
     Open country is a plain square; its rows are made in landRows(). */
  const LANDS = {
    open: { name: "Open country" },
    island: {
      name: "Island",
      small: ["~~..~~", "~....~", "~.....", "......", ".....~", "~...~~", "~..~~~"],
      medium: ["~~..~~", "~....~", "......", "......", "......", ".....~", "~....~", "~~..~~"],
      large: ["~~...~~", "~.....~", ".......", ".......", ".......", ".......", "~......", "~.....~", "~~...~~"]
    },
    river: {
      name: "River valley",
      small: ["..~..", "..=..", "..~~.", ".~~..", "..~..", "..=..", "..~.."],
      medium: ["...~..", "...=..", "...~..", "..~~..", "..~~..", "..~...", "..=...", "..~..."],
      large: ["....~..", "....=..", "....~..", "...~~..", "...=...", "..~~...", "..~....", "..=....", "..~...."]
    },
    crescent: {
      name: "Crescent",
      small: ["~~...~", "~.....", "....~~", "....~~", "....~~", "~.....", "~~...~"],
      medium: ["~~....~", "~......", ".....~~", "....~~~", "....~~~", ".....~~", "~......", "~~....~"],
      large: ["~~.....", "~......", "......~", ".....~~", "....~~~", ".....~~", "......~", "~......", "~~....."]
    },
    twins: {
      name: "Two islands",
      small: ["~...~", ".....", ".....", "~=~=~", ".....", ".....", "~...~"],
      medium: ["~....~", "......", "......", "~=~~=~", "......", "......", "~....~"],
      large: ["~~...~~", "~.....~", ".......", ".......", "~=~~~=~", ".......", ".......", "~.....~", "~~...~~"]
    }
  };
  // how many special tiles each table size gets
  const MIX = {
    small: { gold: 2, forest: 3, mountain: 2 },
    medium: { gold: 3, forest: 4, mountain: 3 },
    large: { gold: 4, forest: 6, mountain: 4 }
  };

  const STRINGS = {
    title: "Claimstake",
    firstMove: "Stake your start on open ground.",
    normalMove: "Claim an empty tile next to your territory.",
    overTitle: "Final Survey"
  };

  function resolveBoardSize(n, sizeOpt) {
    if (sizeOpt === "small") return "small";
    if (sizeOpt === "large") return "large";
    return n <= 2 ? "small" : n <= 4 ? "medium" : "large";
  }

  function landRows(land, size) {
    if (land !== "open") return LANDS[land][size];
    const w = { small: 5, medium: 6, large: 7 }[size];
    return new Array(w).fill(".".repeat(w));
  }

  // sizes of the separate pieces of claimable land, biggest first, if tile `without` were taken away
  function pieces(terrain, cols, without) {
    const seen = new Uint8Array(terrain.length), out = [];
    const land = i => terrain[i] !== WATER && terrain[i] !== MOUNTAIN && i !== without;
    for (let s = 0; s < terrain.length; s++) {
      if (seen[s] || !land(s)) continue;
      const q = [s]; seen[s] = 1;
      for (let k = 0; k < q.length; k++) neighbours(q[k], cols, terrain.length).forEach(j => { if (!seen[j] && land(j)) { seen[j] = 1; q.push(j); } });
      out.push(q.length);
    }
    return out.sort((a, b) => b - a);
  }

  function neighbours(i, cols, total) {
    const c = i % cols, out = [];
    if (i >= cols) out.push(i - cols);
    if (i + cols < total) out.push(i + cols);
    if (c > 0) out.push(i - 1);
    if (c < cols - 1) out.push(i + 1);
    return out;
  }

  /* Scatter gold, forest and mountains. A mountain may not cut the land in two, and it may not leave a single ordinary tile
     holding the only way to more than three others, or whoever stakes that tile first wins the land behind it. */
  function scatter(base, cols, mix, rand) {
    const total = base.length;
    const pinch = t => { let worst = 0; for (let i = 0; i < total; i++) if (t[i] !== WATER && t[i] !== MOUNTAIN && t[i] !== BRIDGE) worst = Math.max(worst, pieces(t, cols, i)[1] || 0); return worst; };
    const allowed = Math.max(3, pinch(base));
    const t = base.slice();
    const place = (kind, count, ok) => {
      const pool = [];
      for (let i = 0; i < total; i++) if (t[i] === PLAIN) pool.push(i);
      while (count > 0 && pool.length) {
        const i = pool.splice(Math.floor(rand() * pool.length), 1)[0];
        if (!ok(i)) continue;
        t[i] = kind;
        if (kind === MOUNTAIN && (pieces(t, cols, -1).length > 1 || pinch(t) > allowed)) { t[i] = PLAIN; continue; }
        count--;
      }
    };
    const near = (i, kinds) => neighbours(i, cols, total).some(j => kinds.includes(t[j]));
    const apart = (i, kind, d) => { for (let j = 0; j < total; j++) if (t[j] === kind && Math.abs(Math.floor(i / cols) - Math.floor(j / cols)) + Math.abs(i % cols - j % cols) < d) return false; return true; };
    place(MOUNTAIN, mix.mountain, i => !near(i, [BRIDGE]));
    place(GOLD, mix.gold, i => !near(i, [BRIDGE]) && apart(i, GOLD, 3));
    place(FOREST, mix.forest, i => !near(i, [BRIDGE]));
    return t;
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
    const rand = typeof rng === "function" ? rng : Math.random;
    const pick = (key, valid) => { const v = config && config.options ? String(config.options[key] || valid[0]) : valid[0]; return valid.includes(v) ? v : valid[0]; };
    const landOpt = pick("land", VALID_LANDS), ground = pick("ground", VALID_GROUNDS);
    const keys = Object.keys(LANDS);
    const land = landOpt === "surprise" ? keys[Math.floor(rand() * keys.length)] : landOpt;
    const lines = landRows(land, size), rows = lines.length, cols = lines[0].length;
    let terrain = lines.join("").split("").map(ch => ch === "~" ? WATER : ch === "=" ? BRIDGE : PLAIN);
    if (ground === "mixed") terrain = scatter(terrain, cols, MIX[size], rand);
    const board = terrain.map(t => t === WATER || t === MOUNTAIN ? BLOCKED : EMPTY);

    return {
      n,
      names,
      options: { size: sizeOpt, land: landOpt, ground },
      land,
      rows,
      cols,
      terrain,     // what each tile is (see TERRAIN); a cleared forest turns into plain ground
      board,       // -2 water or mountain, -1 empty, 0..n-1 owner seat
      enclosed: new Array(board.length).fill(false),    // true if claimed via enclosure
      counts: new Array(n).fill(0),     // tiles owned
      scores: new Array(n).fill(0),     // points: 1 a tile, 2 for gold
      turn: 0,
      moveCount: 0,
      lastMove: null,      // { player, r, c, cleared, enclosedCells: [[r,c],...] }
      phase: "play",       // "play" | "over"
      winners: []
    };
  }

  const worth = (terrain, i) => terrain[i] === GOLD ? 2 : 1;

  // the tiles seat p may pick now, as board positions
  function legalFor(b, p) {
    const { board, terrain, cols } = b, out = [];
    if (!board.includes(p)) {
      // the first stake goes on open ground: no gold, forest or bridge, unless nothing else is left
      for (let i = 0; i < board.length; i++) if (board[i] === EMPTY && terrain[i] === PLAIN) out.push(i);
      if (!out.length) for (let i = 0; i < board.length; i++) if (board[i] === EMPTY) out.push(i);
      return out;
    }
    for (let i = 0; i < board.length; i++) {
      if (board[i] === EMPTY && neighbours(i, cols, board.length).some(j => board[j] === p)) out.push(i);
    }
    return out;
  }

  // empty pockets that touch only p's tiles; water, mountains and the board edge are walls
  function findEnclosures(b, p) {
    const { board, cols } = b, total = board.length;
    let land = 0;
    for (let i = 0; i < total; i++) if (board[i] !== BLOCKED) land++;
    const maxPocket = Math.floor(land / 2);
    const visited = new Uint8Array(total);
    const captured = [];
    for (let start = 0; start < total; start++) {
      if (board[start] !== EMPTY || visited[start]) continue;
      const queue = [start];
      visited[start] = 1;
      let touchesSelf = false, touchesOpp = false;
      for (let q = 0; q < queue.length; q++) {
        neighbours(queue[q], cols, total).forEach(j => {
          const v = board[j];
          if (v === EMPTY) { if (!visited[j]) { visited[j] = 1; queue.push(j); } }
          else if (v === p) touchesSelf = true;
          else if (v !== BLOCKED) touchesOpp = true;
        });
      }
      if (touchesSelf && !touchesOpp && queue.length < maxPocket) captured.push(...queue);
    }
    return captured;
  }

  // play tile i for p: a forest is only cleared, anything else is claimed and may fence in a pocket
  function simulateMove(b, p, i) {
    if (b.terrain[i] === FOREST) {
      const terrain = b.terrain.slice();
      terrain[i] = PLAIN;
      return { board: b.board, terrain, cols: b.cols, enclosed: [], cleared: true, tiles: 0, points: 0 };
    }
    const board = b.board.slice();
    board[i] = p;
    const next = { board, terrain: b.terrain, cols: b.cols };
    const enclosed = findEnclosures(next, p);
    let points = worth(b.terrain, i);
    enclosed.forEach(j => { board[j] = p; points += worth(b.terrain, j); });
    return { ...next, enclosed, cleared: false, tiles: 1 + enclosed.length, points };
  }

  function waitingOn(state) {
    return state.phase === "over" ? [] : [state.turn];
  }

  function actions(state, p) {
    if (state.phase === "over" || p !== state.turn) return [];
    return legalFor(state, p).map(i => ({ type: "claim", r: Math.floor(i / state.cols), c: i % state.cols }));
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The game is already over.");
    if (p !== state.turn) throw new Error("It is not your turn.");
    if (!action || action.type !== "claim") throw new Error("Choose a tile to claim.");
    const r = Number(action.r);
    const c = Number(action.c);
    if (!Number.isInteger(r) || !Number.isInteger(c) || r < 0 || r >= state.rows || c < 0 || c >= state.cols) {
      throw new Error("Tile is out of bounds.");
    }
    const idx = r * state.cols + c;
    if (state.board[idx] === BLOCKED) throw new Error(state.terrain[idx] === MOUNTAIN ? "Nobody can claim a mountain." : "Nobody can claim the water.");
    if (state.board[idx] !== EMPTY) throw new Error("That tile is already claimed.");
    if (!legalFor(state, p).includes(idx)) {
      throw new Error(state.counts[p] > 0 ? "Claim a tile next to your territory." : "Start on open ground, not on gold, forest or a bridge.");
    }

    const sim = simulateMove(state, p, idx);
    const enclosed = state.enclosed.slice();
    sim.enclosed.forEach(i => { enclosed[i] = true; });
    const enclosedCells = sim.enclosed.map(i => [Math.floor(i / state.cols), i % state.cols]);

    const counts = state.counts.slice(), scores = state.scores.slice();
    counts[p] += sim.tiles;
    scores[p] += sim.points;

    const events = [sim.cleared
      ? { type: "cleared", player: p, r, c }
      : { type: "claimed", player: p, r, c, enclosed: enclosedCells.length, points: sim.points }];

    // Find next player with a legal move
    let nextTurn = -1;
    for (let step = 1; step <= state.n; step++) {
      const cand = (p + step) % state.n;
      if (legalFor(sim, cand).length > 0) {
        nextTurn = cand;
        break;
      }
    }

    let phase = "play";
    let winners = [];
    if (nextTurn === -1) {
      phase = "over";
      const best = Math.max(...scores);
      for (let i = 0; i < state.n; i++) if (scores[i] === best) winners.push(i);
      events.push({ type: "over", winners: winners.slice() });
      nextTurn = state.turn;
    }

    const s = {
      ...state,
      board: sim.board,
      terrain: sim.terrain,
      enclosed,
      counts,
      scores,
      turn: nextTurn,
      moveCount: state.moveCount + 1,
      lastMove: { player: p, r, c, cleared: sim.cleared, points: sim.points, enclosedCells },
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
      ? legalFor(state, state.turn).map(i => [Math.floor(i / state.cols), i % state.cols])
      : [];

    return {
      n: state.n,
      names: state.names.slice(),
      options: { ...state.options },
      land: state.land,
      rows: state.rows,
      cols: state.cols,
      terrain: state.terrain.slice(),
      board: state.board.slice(),
      enclosed: state.enclosed.slice(),
      counts: state.counts.slice(),
      scores: state.scores.slice(),
      turn: state.turn,
      moveCount: state.moveCount,
      lastMove: state.lastMove
        ? {
            player: state.lastMove.player,
            r: state.lastMove.r,
            c: state.lastMove.c,
            cleared: state.lastMove.cleared,
            points: state.lastMove.points,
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

  function botDecide(v, level, mem, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const me = v.seat !== null ? v.seat : v.turn;
    const cols = v.cols, total = v.board.length;
    const moves = legalFor(v, me);
    const claim = i => ({ type: "claim", r: Math.floor(i / cols), c: i % cols });
    if (!moves.length) return claim(0);

    const lv = level === "easy" || level === "hard" ? level : "medium";
    if (lv === "easy") return claim(moves[Math.floor(rand() * moves.length)]);

    if (lv === "medium") {
      let best = -1;
      let cands = [];
      moves.forEach(i => {
        const gain = simulateMove(v, me, i).points;
        if (gain > best) { best = gain; cands = [i]; }
        else if (gain === best) cands.push(i);
      });
      return claim(cands[Math.floor(rand() * cands.length)]);
    }

    // Hard: 1-move lookahead for own enclosures + blocking the leader + land it can reach first
    let leader = -1;
    for (let i = 0; i < v.n; i++) if (i !== me && (leader < 0 || v.scores[i] > v.scores[leader])) leader = i;
    const threat = new Float64Array(total);
    if (leader >= 0 && v.counts[leader] > 0) {
      legalFor(v, leader).forEach(i => {
        const sim = simulateMove(v, leader, i);
        threat[i] = sim.cleared ? 0 : 1 + (sim.points - 1) * 1.4;
      });
    }

    const midR = (v.rows - 1) / 2, midC = (cols - 1) / 2;
    let bestScore = -1e9;
    let bestMove = moves[0];
    moves.forEach(i => {
      const sim = simulateMove(v, me, i);
      // our own best follow-up (sample up to 14 frontier moves to keep each move quick)
      const next = legalFor(sim, me);
      const step = next.length > 14 ? Math.ceil(next.length / 14) : 1;
      let follow = 0;
      for (let j = 0; j < next.length; j += step) follow = Math.max(follow, simulateMove(sim, me, next[j]).points - 1);
      // clearing trees beside a rival hands them the tile
      const gift = sim.cleared && neighbours(i, cols, total).some(j => v.board[j] >= 0 && v.board[j] !== me);
      const dist = Math.abs(Math.floor(i / cols) - midR) + Math.abs(i % cols - midC);
      const score = sim.points * 10
        + follow * 3.5
        + threat[i] * 4.5
        + next.length * 0.45
        + reach(sim, me) * 1.2
        - (gift ? 8 : 0)
        - dist * 0.25
        + rand() * 0.05;
      if (score > bestScore) { bestScore = score; bestMove = i; }
    });
    return claim(bestMove);
  }

  // points on empty land that p gets to before anyone else (ties count half)
  function reach(b, p) {
    const { board, terrain, cols } = b, total = board.length;
    const flood = mine => {
      const d = new Int16Array(total).fill(99), q = [];
      for (let i = 0; i < total; i++) if (board[i] >= 0 && (board[i] === p) === mine) { d[i] = 0; q.push(i); }
      for (let k = 0; k < q.length; k++) neighbours(q[k], cols, total).forEach(j => { if (board[j] === EMPTY && d[j] === 99) { d[j] = d[q[k]] + 1; q.push(j); } });
      return d;
    };
    const mine = flood(true), theirs = flood(false);
    let sum = 0;
    for (let i = 0; i < total; i++) if (board[i] === EMPTY && mine[i] < 99) sum += worth(terrain, i) * (mine[i] < theirs[i] ? 1 : mine[i] === theirs[i] ? 0.5 : 0);
    return sum;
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
    ev.forEach(e => {
      if (e.type === "claimed") { most(e.player, "swoop", e.points); add(e.player, "fenced", e.enclosed); }
      if (e.type === "cleared") add(e.player, "cleared");
    });
  }
  function awards(s) {
    const z = prizes(s);
    z.top("swoop", 4, "Land grab", "Took {n} points with one stake");
    z.top("fenced", 2, "Walled garden", "Closed off {n} parcels");
    z.top("cleared", 2, "Pioneer", "Cleared {n} patches of forest");
    return z.out;
  }

  return {
    id: "claim",
    minPlayers: 2,
    maxPlayers: 6,
    newGame,
    actions,
    act: counted,
    awards,
    view,
    isOver,
    waitingOn,
    ranking,
    LANDS,
    TERRAIN: { PLAIN, GOLD, FOREST, MOUNTAIN, WATER, BRIDGE },
    onlineOptions: ["size", "land", "ground"],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
