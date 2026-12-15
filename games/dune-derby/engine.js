/* Dune Derby: rules engine (and computer players). Pure and deterministic given the rng; no DOM.
   Works in the browser (window.GameEngine) and in Node (module.exports). Contract: docs/game-contract.md, bots: docs/bots.md.
   The low-level functions (roll, legBet, raceBet, placeTile) are what the pass-the-phone page calls;
   the platform interface (newGame(config), view, actions, act) is what rooms and bots use. */
(function (root) {
"use strict";
const GameEngine = (() => {
  const TRACK = 16, FINISH = TRACK + 1, RACERS = 5, GREY = 5;
  const CAMELS = [
    {id:"poppy",  name:"Poppy",  color:"#e63946"},
    {id:"indigo", name:"Indigo", color:"#2f6fed"},
    {id:"jade",   name:"Jade",   color:"#1fa971"},
    {id:"plum",   name:"Plum",   color:"#8e44ad"},
    {id:"sunny",  name:"Sunny",  color:"#f2b705"},
    // rogue camels: nobody bets on them, they run the OTHER way round the loop carrying whoever sits on their back
    {id:"dusk",   name:"Dusk",   color:"#1d1d25", rogue:true, glyph:"☾", fur:"#3d3d49", fur2:"#25252e", line:"#0f0f14", cream:"#5d5d6c", trim:"#ffffff", badgeBg:"#ffffff", badgeFg:"#1d1d25"},
    {id:"dawn",   name:"Dawn",   color:"#fbf8f1", rogue:true, glyph:"☀", fur:"#f6f2e8", fur2:"#d9d1bf", line:"#a39a85", cream:"#fffaf0", trim:"#2b1a12", badgeBg:"#2b1a12", badgeFg:"#ffffff"}
  ];
  const LEG_TILES = [5, 3, 2];
  const RACE_PAYOUT = [8, 5, 3, 2, 1];
  const isRacer = c => c < RACERS;
  const wrap = p => ((p - 1) % TRACK + TRACK) % TRACK + 1;          // the track is a loop of 16 spaces
  const rint = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
  const snap = g => g.cells.map(c => c.slice());
  const advance = g => { g.turn = (g.turn + 1) % g.n; };

  function newGame(n, rng = Math.random) {
    const g = {
      n, coins: Array(n).fill(3), turn: 0, leg: 1, over: false,
      cells: Array.from({length: FINISH + 1}, () => []),   // cells[1..16] = stacks bottom->top, cells[17] = finish zone
      pyramid: [0, 1, 2, 3, 4, GREY],                      // five racing dice + the grey rogue die
      legTiles: CAMELS.slice(0, RACERS).map(() => LEG_TILES.slice()),
      legBets: [], tiles: Array(n).fill(null),
      winnerBets: [], loserBets: []
    };
    const order = [0, 1, 2, 3, 4];
    for (let i = order.length - 1; i > 0; i--) { const j = rint(rng, 0, i); [order[i], order[j]] = [order[j], order[i]]; }
    for (const c of order) g.cells[rint(rng, 1, 3)].push(c);                 // racers start on spaces 1-3
    for (const r of rint(rng, 0, 1) ? [6, 5] : [5, 6]) g.cells[TRACK + 1 - rint(rng, 1, 3)].push(r);   // rogues start on 16, 15 or 14
    return g;
  }

  function findCell(g, camel) {
    for (let c = 1; c <= FINISH; c++) if (g.cells[c].includes(camel)) return c;
    throw new Error("camel missing");
  }
  function ranking(g) {                       // racers only, best first: furthest, then highest in its stack
    const r = [];
    for (let c = FINISH; c >= 1; c--) for (let i = g.cells[c].length - 1; i >= 0; i--) if (isRacer(g.cells[c][i])) r.push(g.cells[c][i]);
    return r;
  }
  function tileAt(g, cell) {
    for (let i = 0; i < g.n; i++) { const t = g.tiles[i]; if (t && t.cell === cell) return {owner: i, side: t.side}; }
    return null;
  }

  // dir = +1 clockwise (racers), -1 counter-clockwise (rogues). Only a racer running forward can cross the finish line.
  function moveStack(g, camel, steps, events, dir = 1) {
    const from = findCell(g, camel);
    const stack = g.cells[from].splice(g.cells[from].indexOf(camel));   // the camel and everyone on its back
    const canFinish = dir > 0 && isRacer(camel);
    if (canFinish && from + steps > TRACK) {
      const path = []; for (let p = from + 1; p <= TRACK; p++) path.push(p); path.push(FINISH);
      g.cells[FINISH].push(...stack);
      events.push({type: "move", stack, from, to: FINISH, path, dir, cells: snap(g), reason: "roll"});
      return;
    }
    const path = []; for (let k = 1; k <= steps; k++) path.push(wrap(from + dir * k));
    const to = path[path.length - 1];
    g.cells[to].push(...stack);
    events.push({type: "move", stack, from, to, path, dir, cells: snap(g), reason: "roll"});
    const t = tileAt(g, to);
    if (!t) return;
    g.coins[t.owner] += 1;
    events.push({type: "tile", owner: t.owner, cell: to, side: t.side});
    events.push({type: "coin", player: t.owner, delta: 1});
    g.cells[to].splice(g.cells[to].length - stack.length);
    const delta = dir * t.side;                                       // oasis: one more step the way it runs; quicksand: one back
    if (canFinish && to + delta > TRACK) {
      g.cells[FINISH].push(...stack);
      events.push({type: "move", stack, from: to, to: FINISH, path: [FINISH], dir: 1, cells: snap(g), reason: "oasis"});
      return;
    }
    const to2 = wrap(to + delta);
    if (t.side > 0) g.cells[to2].push(...stack);                      // oasis: land on top
    else g.cells[to2].unshift(...stack);                              // quicksand: slide underneath
    events.push({type: "move", stack, from: to, to: to2, path: [to2], dir: delta > 0 ? 1 : -1, cells: snap(g), reason: t.side > 0 ? "oasis" : "quicksand"});
  }

  function endLeg(g, events, final) {
    const rank = ranking(g);
    const results = g.legBets.map(b => ({
      player: b.p, camel: b.camel, value: b.value,
      delta: b.camel === rank[0] ? b.value : b.camel === rank[1] ? 1 : -1
    }));
    for (const r of results) g.coins[r.player] += r.delta;
    events.push({type: "legEnd", leg: g.leg, ranking: rank, results, final});
    if (!final) {
      g.legTiles = CAMELS.slice(0, RACERS).map(() => LEG_TILES.slice());
      g.legBets = []; g.tiles = Array(g.n).fill(null);
      g.pyramid = [0, 1, 2, 3, 4, GREY]; g.leg++;
    }
  }

  function endRace(g, events) {
    const rank = ranking(g), winner = rank[0], loser = rank[rank.length - 1], bets = [];
    const settle = (list, target, kind) => {
      let k = 0;
      for (const b of list) {
        if (b.camel === target) { const d = RACE_PAYOUT[Math.min(k++, RACE_PAYOUT.length - 1)]; g.coins[b.p] += d; bets.push({player: b.p, camel: b.camel, kind, delta: d}); }
        else { g.coins[b.p] -= 1; bets.push({player: b.p, camel: b.camel, kind, delta: -1}); }
      }
    };
    settle(g.winnerBets, winner, "winner");
    settle(g.loserBets, loser, "loser");
    g.over = true;
    events.push({type: "raceEnd", ranking: rank, winner, loser, bets, coins: g.coins.slice()});
  }

  function afterAction(g, events) {
    if (g.cells[FINISH].length) { endLeg(g, events, true); endRace(g, events); return; }
    if (!g.pyramid.some(d => d < RACERS)) endLeg(g, events, false);   // a leg ends when all five racing dice are out
    advance(g);
  }

  function roll(g0, rng = Math.random) {
    const g = structuredClone(g0), events = [];
    if (g.over) throw new Error("The race is over");
    const p = g.turn;
    const die = g.pyramid.splice(rint(rng, 0, g.pyramid.length - 1), 1)[0];
    const camel = die === GREY ? RACERS + rint(rng, 0, 1) : die;       // the grey die picks Dusk or Dawn
    const value = rint(rng, 1, 3);
    events.push({type: "roll", player: p, camel, value, grey: die === GREY});
    g.coins[p] += 1;
    events.push({type: "coin", player: p, delta: 1});
    moveStack(g, camel, value, events, die === GREY ? -1 : 1);
    afterAction(g, events);
    return {g, events};
  }

  function legBet(g0, camel) {
    const g = structuredClone(g0);
    if (g.over) throw new Error("The race is over");
    if (!isRacer(camel)) throw new Error("You can't bet on a rogue camel");
    if (!g.legTiles[camel].length) throw new Error("No bets left on that camel");
    const value = g.legTiles[camel].shift(), p = g.turn;
    g.legBets.push({p, camel, value});
    advance(g);
    return {g, events: [{type: "legBet", player: p, camel, value}]};
  }

  function raceBet(g0, camel, kind) {
    const g = structuredClone(g0);
    if (g.over) throw new Error("The race is over");
    if (!isRacer(camel)) throw new Error("You can't bet on a rogue camel");
    const list = kind === "winner" ? g.winnerBets : g.loserBets, p = g.turn;
    if (list.some(b => b.p === p && b.camel === camel)) throw new Error("You already used that camel");
    list.push({p, camel});
    advance(g);
    return {g, events: [{type: "raceBet", player: p, kind}]};
  }

  function canPlaceTile(g, cell, player = g.turn) {
    if (cell < 2 || cell > TRACK) return false;
    if (g.cells[cell].length) return false;
    for (let i = 0; i < g.n; i++) {
      if (i === player) continue;
      const t = g.tiles[i];
      if (t && Math.abs(t.cell - cell) <= 1) return false;
    }
    return true;
  }

  function placeTile(g0, cell, side) {
    const g = structuredClone(g0);
    if (g.over) throw new Error("The race is over");
    if (side !== 1 && side !== -1) throw new Error("Bad tile side");
    if (!canPlaceTile(g, cell)) throw new Error("You can't put a tile there");
    const p = g.turn;
    g.tiles[p] = {cell, side};
    advance(g);
    return {g, events: [{type: "tilePlace", player: p, cell, side}]};
  }


  /* =====================================================================
     Platform layer: the same rules behind the shared engine interface (docs/game-contract.md).
     The functions above (roll, legBet, raceBet, placeTile, ...) stay as they were; the page can still call them directly.
     ===================================================================== */
  const NAMES = n => Array.from({length: n}, (_, i) => "Player " + (i + 1));

  function newGameConfig(arg, rng) {
    const cfg = typeof arg === "number" ? {players: arg} : (arg || {});
    const n = cfg.players | 0;
    if (n < 1 || n > 6) throw new Error("Dune Derby is for 1 to 6 players (rooms need at least 2).");
    const g = newGame(n, rng || Math.random);
    g.id = "derby"; g.names = (cfg.names && cfg.names.length ? cfg.names : NAMES(n)).slice(0, n);
    while (g.names.length < n) g.names.push("Player " + (g.names.length + 1));
    g.options = cfg.options || {};
    return g;
  }

  /* what seat p may see: everything is public except the camels on other players' race bets until the race ends */
  function view(g, p) {
    const hide = list => list.map(b => ({p: b.p, camel: g.over || b.p === p ? b.camel : null}));
    return {
      id: "derby", me: p, n: g.n, names: g.names, turn: g.turn, leg: g.leg, over: g.over, phase: g.over ? "over" : "play",
      coins: g.coins.slice(), cells: snap(g), pyramid: g.pyramid.slice(), legTiles: g.legTiles.map(a => a.slice()),
      legBets: g.legBets.map(b => ({...b})), tiles: g.tiles.map(t => t && {...t}),
      winnerBets: hide(g.winnerBets), loserBets: hide(g.loserBets),
      ranking: ranking(g), canAct: p != null && !g.over && g.turn === p ? actions(g, p) : []
    };
  }

  function actions(g, p) {
    if (g.over || p !== g.turn) return [];
    const out = [{type: "roll"}];
    for (let c = 0; c < RACERS; c++) if (g.legTiles[c].length) out.push({type: "legBet", camel: c});
    for (const kind of ["winner", "loser"]) {
      const list = kind === "winner" ? g.winnerBets : g.loserBets;
      for (let c = 0; c < RACERS; c++) if (!list.some(b => b.p === p && b.camel === c)) out.push({type: "raceBet", camel: c, kind});
    }
    for (let cell = 2; cell <= TRACK; cell++) if (canPlaceTile(g, cell, p)) for (const side of [1, -1]) out.push({type: "placeTile", cell, side});
    return out;
  }

  function act(g, p, action, rng) {
    if (!action || typeof action.type !== "string") throw new Error("That is not a move.");
    if (g.over) throw new Error("The race is over.");
    if (p !== g.turn) throw new Error("It is not your turn.");
    let r;
    switch (action.type) {
      case "roll": r = roll(g, rng || Math.random); break;
      case "legBet": r = legBet(g, action.camel | 0); break;
      case "raceBet": r = raceBet(g, action.camel | 0, action.kind === "loser" ? "loser" : "winner"); break;
      case "placeTile": r = placeTile(g, action.cell | 0, action.side | 0); break;
      default: throw new Error("Unknown move: " + action.type);
    }
    return {state: r.g, events: r.events};
  }

  /* ---------------- bots ----------------
     Bots see only view(); everything they estimate comes from playing the public position forward with the real rules. */
  const rnd = rng => (rng || Math.random)();
  const pick = (arr, rng) => arr[Math.floor(rnd(rng) * arr.length)];

  function simState(v) {                         // a playable state rebuilt from a view (other players' hidden race bets are dropped)
    return {
      n: v.n, coins: v.coins.slice(), turn: v.turn, leg: v.leg, over: false,
      cells: v.cells.map(c => c.slice()), pyramid: v.pyramid.slice(), legTiles: v.legTiles.map(a => a.slice()),
      legBets: v.legBets.map(b => ({...b})), tiles: v.tiles.map(t => t && {...t}),
      winnerBets: v.winnerBets.filter(b => b.camel != null).map(b => ({p: b.p, camel: b.camel})),
      loserBets: v.loserBets.filter(b => b.camel != null).map(b => ({p: b.p, camel: b.camel}))
    };
  }

  /* roll the rest of the leg (and optionally the whole race) many times; count who finishes first and second and where stacks land */
  function estimate(v, sims, wholeRace, rng) {
    const first = Array(RACERS).fill(0), second = Array(RACERS).fill(0), win = Array(RACERS).fill(0), lose = Array(RACERS).fill(0);
    const land = Array(TRACK + 2).fill(0);
    let legDone = 0, raceDone = 0;
    for (let s = 0; s < sims; s++) {
      let g = simState(v), gotLeg = false, safety = 0;
      while (!g.over && safety++ < 400) {
        const r = roll(g, rng);
        for (const e of r.events) {
          if (e.type === "move" && e.reason === "roll" && !gotLeg) land[e.to]++;
          if (e.type === "legEnd" && !gotLeg) { gotLeg = true; legDone++; first[e.ranking[0]]++; second[e.ranking[1]]++; }
          if (e.type === "raceEnd") { raceDone++; win[e.winner]++; lose[e.loser]++; }
        }
        g = r.g;
        if (gotLeg && !wholeRace) break;
      }
    }
    const d = Math.max(1, legDone), w = Math.max(1, raceDone);
    return {
      p1: first.map(x => x / d), p2: second.map(x => x / d), land: land.map(x => x / Math.max(1, legDone)),
      pwin: win.map(x => x / w), plose: lose.map(x => x / w)
    };
  }

  const SIMS = {easy: 0, medium: 60, hard: 220};
  const MISTAKE = {easy: 0.25, medium: 0.1, hard: 0};

  function botDecide(v, level, mem, rng) {
    const legal = v.canAct;
    if (!legal.length) throw new Error("No legal move.");
    level = SIMS[level] === undefined ? "medium" : level;
    if (rnd(rng) < MISTAKE[level]) return pick(legal, rng);                       // deliberate slip
    const me = v.me;
    const has = t => legal.some(a => a.type === t);

    if (level === "easy") {
      const roll = rnd(rng);
      if (roll < 0.5 || (!has("legBet") && !has("placeTile"))) return {type: "roll"};
      if (roll < 0.85 && has("legBet")) {                                           // bet on one of the three front camels, no maths
        const front = v.ranking.slice(0, 3).filter(c => v.legTiles[c].length);
        if (front.length) return {type: "legBet", camel: pick(front, rng)};
      }
      const tiles = legal.filter(a => a.type === "placeTile");
      if (tiles.length && roll < 0.95) return pick(tiles, rng);
      return {type: "roll"};
    }

    const hard = level === "hard";
    const est = estimate(v, SIMS[level], hard, rng);
    let best = {a: {type: "roll"}, ev: 1.02};                                          // a roll is worth its coin plus the tempo
    // leg bets: first place pays the tile, second pays 1, otherwise lose 1
    for (const a of legal) {
      if (a.type !== "legBet") continue;
      const val = v.legTiles[a.camel][0];
      const ev = est.p1[a.camel] * val + est.p2[a.camel] - (1 - est.p1[a.camel] - est.p2[a.camel]);
      if (ev > best.ev) best = {a, ev};
    }
    // tiles: collect a coin each time a camel stops on it
    const tileMine = v.tiles[me];
    let bestTile = null;
    for (const a of legal) {
      if (a.type !== "placeTile" || a.side !== 1) continue;
      const ev = est.land[a.cell] * 1.0 + (tileMine && tileMine.cell === a.cell ? 0 : 0.02);
      if (!bestTile || ev > bestTile.ev) bestTile = {a, ev};
    }
    if (bestTile && bestTile.ev > best.ev) best = bestTile;
    // race bets only with hard look-ahead: the earlier the bet, the bigger the payout, wrong costs 1
    if (hard) {
      for (const a of legal) {
        if (a.type !== "raceBet") continue;
        const list = a.kind === "winner" ? v.winnerBets : v.loserBets;
        const pr = a.kind === "winner" ? est.pwin[a.camel] : est.plose[a.camel];
        const slot = Math.min(RACE_PAYOUT.length - 1, Math.floor(list.length * pr));
        const ev = pr * RACE_PAYOUT[slot] - (1 - pr);
        if (ev > best.ev + 0.15) best = {a, ev};
      }
    }
    return best.a;
  }

  const GameEngine = Object.assign({}, {
    TRACK, FINISH, RACERS, GREY, CAMELS, LEG_TILES, RACE_PAYOUT, isRacer, wrap, camelRanking: ranking, canPlaceTile, roll, legBet, raceBet, placeTile,
    _moveStack: moveStack, _endLeg: endLeg, _endRace: endRace, _findCell: findCell
  }, {
    id: "derby", minPlayers: 2, maxPlayers: 6,
    newGame: newGameConfig, view, actions, act,
    isOver: g => !!g.over,
    ranking: s => {
    const val = s.coins;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
    waitingOn: g => g.over ? [] : [g.turn],
    autoplay: (g, p) => g.over || g.turn !== p ? null : {type: "roll"},
    onlineOptions: [],
    botLevels: ["easy", "medium", "hard"], botDecide
  });
  return GameEngine;
})();

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
