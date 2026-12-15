/* Midnight Manor: rules engine.
   A whodunit deduction game for 2 to 6 detectives. One suspect, one weapon and one room are sealed in the case file;
   everything else is dealt out as cards. Walk a freshly generated mansion, make suggestions in rooms, and make others
   reveal cards that rule things out. First correct accusation wins; a wrong one puts you out of the running.

   Pure functions, no DOM, no Math.random (all chance comes from the rng argument and the stored seed).
   Works in the browser (window.GameEngine) and in Node (module.exports). Contract: docs/game-contract.md, brief: BRIEF.md.
   Rules ported from the author's original prototype (see reference/); names and art are original to this game. */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------------ data */
  const BOARD_SIZE = 25;

  /* A midnight murder in a lantern-lit garden mansion. name = Chinese, py = pinyin, en = English gloss, glyph = one character for the pawn. */
  const SUSPECTS = [
    { id: "hongxiu", name: "红袖夫人", py: "Hóngxiù Fūrén", en: "Lady Hongxiu",     glyph: "红", color: "#C63B3B", accent: "#FFCABF", startKey: "hongxiu", blurb: "Red Sleeves, a widow who never raises her voice" },
    { id: "jin",     name: "金掌柜",   py: "Jīn Zhǎngguì", en: "Shopkeeper Jin",   glyph: "金", color: "#D99A2B", accent: "#FFE7B0", startKey: "jin",     blurb: "Golden shopkeeper who counts everything twice" },
    { id: "bai",     name: "白师爷",   py: "Bái Shīye",    en: "Secretary Bai",    glyph: "白", color: "#EDE7D6", accent: "#FFFFFF", startKey: "bai",     blurb: "Pale clerk who knows every family secret" },
    { id: "qingzhu", name: "青竹郎中", py: "Qīngzhú Lángzhōng", en: "Doctor Qingzhu", glyph: "青", color: "#4F925C", accent: "#D5F3D9", startKey: "qingzhu", blurb: "Green-bamboo physician with a satchel of herbs" },
    { id: "lan",     name: "蓝镖头",   py: "Lán Biāotóu",  en: "Captain Lan",      glyph: "蓝", color: "#396DBF", accent: "#CEE3FF", startKey: "lan",     blurb: "Blue-coated escort captain, scarred and blunt" },
    { id: "zishan",  name: "紫衫书生", py: "Zǐshān Shūshēng", en: "Scholar Zishan", glyph: "紫", color: "#7A4C8F", accent: "#EFD8FF", startKey: "zishan",  blurb: "Purple-robed scholar who quotes poems at the wrong moments" }
  ];

  const WEAPONS = [
    { id: "tea",      name: "毒茶盏",   py: "Dú Chá Zhǎn",    en: "Poisoned Teacup" },
    { id: "ruyi",     name: "玉如意",   py: "Yù Rúyì",        en: "Jade Ruyi Scepter" },
    { id: "scissors", name: "鸳鸯剪",   py: "Yuānyāng Jiǎn",  en: "Embroidery Scissors" },
    { id: "silk",     name: "白绫",     py: "Bái Líng",       en: "White Silk Sash" },
    { id: "abacus",   name: "铁算盘",   py: "Tiě Suànpán",    en: "Iron Abacus" },
    { id: "censer",   name: "铜香炉",   py: "Tóng Xiānglú",   en: "Bronze Incense Burner" }
  ];

  /* nine rooms on a 3x3 grid of zones; each room is a random rectangle inside its zone.
     doors: how many doors to cut. The four corner rooms are joined by secret tunnels, diagonally
     (Apothecary to Rockery Grotto, Star Tower to Opera Stage). */
  const ROOMS = [
    { id: "yaofang",  name: "药房",   py: "Yàofáng",  en: "Apothecary",       zone: { x1: 0,  y1: 0,  x2: 6,  y2: 6  }, minW: 5, maxW: 6, minH: 5, maxH: 6, row: 0, col: 0, doors: 1, flavor: "Drawers of herbs and a bubbling clay pot" },
    { id: "datang",   name: "大堂",   py: "Dàtáng",   en: "Grand Hall",       zone: { x1: 8,  y1: 0,  x2: 16, y2: 6  }, minW: 6, maxW: 8, minH: 5, maxH: 6, row: 0, col: 1, doors: 4, flavor: "Red pillars, carved screens and a great lantern" },
    { id: "guanxing", name: "观星楼", py: "Guānxīng Lóu", en: "Star Tower",   zone: { x1: 18, y1: 0,  x2: 24, y2: 6  }, minW: 5, maxW: 6, minH: 5, maxH: 6, row: 0, col: 2, doors: 1, flavor: "A bronze star chart under a round roof" },
    { id: "chashi",   name: "茶室",   py: "Cháshì",   en: "Tea Room",         zone: { x1: 0,  y1: 8,  x2: 6,  y2: 16 }, minW: 5, maxW: 6, minH: 6, maxH: 8, row: 1, col: 0, doors: 2, flavor: "Low tables, steaming kettles and bamboo mats" },
    { id: "zhangfang",name: "账房",   py: "Zhàngfáng",en: "Counting House",   zone: { x1: 8,  y1: 8,  x2: 16, y2: 12 }, minW: 5, maxW: 7, minH: 4, maxH: 5, row: 1, col: 1, doors: 2, flavor: "Ledgers stacked high, a brush in every hand" },
    { id: "zangjing", name: "藏经阁", py: "Zàngjīng Gé", en: "Sutra Pavilion", zone: { x1: 18, y1: 8,  x2: 24, y2: 16 }, minW: 5, maxW: 6, minH: 6, maxH: 8, row: 1, col: 2, doors: 2, flavor: "Scrolls to the ceiling and one locked chest" },
    { id: "xitai",    name: "戏台",   py: "Xìtái",    en: "Opera Stage",      zone: { x1: 0,  y1: 18, x2: 6,  y2: 24 }, minW: 5, maxW: 6, minH: 5, maxH: 6, row: 2, col: 0, doors: 1, flavor: "Painted curtains and costumes left mid-scene" },
    { id: "citang",   name: "祠堂",   py: "Cítáng",   en: "Ancestral Hall",   zone: { x1: 8,  y1: 18, x2: 16, y2: 24 }, minW: 6, maxW: 8, minH: 5, maxH: 6, row: 2, col: 1, doors: 2, flavor: "Rows of tablets and a single flickering candle" },
    { id: "jiashan",  name: "假山",   py: "Jiǎshān",  en: "Rockery Grotto",   zone: { x1: 18, y1: 18, x2: 24, y2: 24 }, minW: 5, maxW: 6, minH: 5, maxH: 6, row: 2, col: 2, doors: 1, flavor: "A winding cave of garden rock beside the pond" }
  ];

  /* where each detective starts (a nearby free hallway tile is used) */
  const STARTS = {
    hongxiu: { x: 11, y: 24 }, jin: { x: 18, y: 17 }, bai: { x: 8, y: 0 },
    qingzhu: { x: 24, y: 11 }, lan: { x: 18, y: 0 }, zishan: { x: 0, y: 18 }
  };

  const byId = (list, id) => list.find(x => x.id === id);
  /* log text: Chinese name with the English gloss, so every table can follow the story */
  const nameOf = (list, id) => { const x = byId(list, id); return x ? x.name + " (" + x.en + ")" : String(id); };
  const walkable = t => t === "hallway" || t === "door" || t === "start";

  /* ------------------------------------------------------------- seeded rng for the board */
  function lcg(seed) { let v = seed >>> 0; return () => { v = (Math.imul(v, 1664525) + 1013904223) >>> 0; return v / 4294967296; }; }
  const randInt = (r, a, b) => Math.floor(r() * (b - a + 1)) + a;
  function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  const inBounds = (x, y) => x >= 0 && x < BOARD_SIZE && y >= 0 && y < BOARD_SIZE;
  const tileKey = (x, y) => x + "," + y;
  const nbrs = (x, y) => [{ x: x + 1, y }, { x: x - 1, y }, { x, y: y + 1 }, { x, y: y - 1 }];
  const nodeKey = n => n.kind === "room" ? "room:" + n.roomId : "tile:" + n.x + "," + n.y;

  /* ------------------------------------------------------------------ board */
  function createBoard(seed) {
    const rng = lcg(seed);
    for (let attempt = 0; attempt < 60; attempt++) {
      const board = {
        size: BOARD_SIZE,
        tiles: Array.from({ length: BOARD_SIZE }, () => Array.from({ length: BOARD_SIZE }, () => ({ type: "hallway", roomId: null }))),
        rooms: {}, starts: {}, tunnelPairs: []
      };
      const grid = {};
      for (const bp of ROOMS) {
        const zw = bp.zone.x2 - bp.zone.x1 + 1, zh = bp.zone.y2 - bp.zone.y1 + 1;
        const w = randInt(rng, bp.minW, Math.min(bp.maxW, zw)), h = randInt(rng, bp.minH, Math.min(bp.maxH, zh));
        const x = randInt(rng, bp.zone.x1, bp.zone.x2 - w + 1), y = randInt(rng, bp.zone.y1, bp.zone.y2 - h + 1);
        const room = { id: bp.id, name: bp.name, py: bp.py, en: bp.en, x, y, w, h, anchor: { x: x + Math.floor(w / 2), y: y + Math.floor(h / 2) }, doors: [], tunnelTo: null, row: bp.row, col: bp.col, flavor: bp.flavor };
        grid[bp.row + "," + bp.col] = room.id;
        board.rooms[room.id] = room;
        for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) board.tiles[yy][xx] = { type: "room", roomId: room.id };
      }
      addDoors(board, rng);
      addStarts(board, rng);
      const pairs = [[grid["0,0"], grid["2,2"]], [grid["0,2"], grid["2,0"]]];
      board.tunnelPairs = pairs;
      pairs.forEach(([a, b]) => { board.rooms[a].tunnelTo = b; board.rooms[b].tunnelTo = a; });
      if (validate(board)) return board;
    }
    throw new Error("The mansion could not be built. Please start a new case.");
  }

  function addDoors(board, rng) {
    Object.values(board.rooms).forEach(room => {
      const want = byId(ROOMS, room.id).doors;
      const c = [];
      for (let x = room.x + 1; x < room.x + room.w - 1; x++) { c.push({ x, y: room.y, hx: x, hy: room.y - 1 }); c.push({ x, y: room.y + room.h - 1, hx: x, hy: room.y + room.h }); }
      for (let y = room.y + 1; y < room.y + room.h - 1; y++) { c.push({ x: room.x, y, hx: room.x - 1, hy: y }); c.push({ x: room.x + room.w - 1, y, hx: room.x + room.w, hy: y }); }
      shuffle(c, rng);
      for (const k of c) {
        if (room.doors.length >= want) break;
        if (!inBounds(k.hx, k.hy) || board.tiles[k.hy][k.hx].type !== "hallway") continue;
        if (room.doors.some(d => Math.abs(d.x - k.hx) + Math.abs(d.y - k.hy) < 3)) continue;
        room.doors.push({ x: k.hx, y: k.hy, entryX: k.x, entryY: k.y });
        board.tiles[k.hy][k.hx] = { type: "door", roomId: room.id };
      }
    });
  }

  function addStarts(board, rng) {
    Object.keys(STARTS).forEach(key => {
      const c = STARTS[key];
      const offs = shuffle([{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }], rng);
      for (const o of offs) {
        const x = Math.max(0, Math.min(BOARD_SIZE - 1, c.x + o.x)), y = Math.max(0, Math.min(BOARD_SIZE - 1, c.y + o.y));
        if (board.tiles[y][x].type === "hallway") { board.tiles[y][x] = { type: "start", roomId: null, startKey: key }; board.starts[key] = { x, y }; return; }
      }
      board.tiles[c.y][c.x] = { type: "start", roomId: null, startKey: key };
      board.starts[key] = { x: c.x, y: c.y };
    });
  }

  function validate(board) {
    if (Object.keys(board.rooms).length !== ROOMS.length) return false;
    for (const s of SUSPECTS) if (!board.starts[s.startKey]) return false;
    for (const r of Object.values(board.rooms)) if (!r.doors.length) return false;
    const seen = new Set([tileKey(board.starts.hongxiu.x, board.starts.hongxiu.y)]);
    const q = [board.starts.hongxiu];
    while (q.length) {
      const cur = q.shift();
      for (const n of nbrs(cur.x, cur.y)) {
        if (!inBounds(n.x, n.y) || !walkable(board.tiles[n.y][n.x].type)) continue;
        const k = tileKey(n.x, n.y);
        if (seen.has(k)) continue;
        seen.add(k); q.push(n);
      }
    }
    for (const s of Object.values(board.starts)) if (!seen.has(tileKey(s.x, s.y))) return false;
    for (const r of Object.values(board.rooms)) if (!r.doors.some(d => seen.has(tileKey(d.x, d.y)))) return false;
    return true;
  }

  /* every square a detective can reach with `steps` moves. Other detectives block hallway squares (not rooms). */
  function reachable(state, pi, steps) {
    const me = state.players[pi], board = state.board;
    const blocked = new Set();
    state.players.forEach((o, i) => { if (i !== pi && o.position.type === "tile") blocked.add(tileKey(o.position.x, o.position.y)); });
    const queue = [], seen = new Map(), tiles = new Map(), rooms = new Map();
    if (me.position.type === "room") {
      if (steps >= 1) for (const d of board.rooms[me.position.roomId].doors) {
        const k = tileKey(d.x, d.y);
        if (blocked.has(k)) continue;
        seen.set(k, 1); queue.push({ x: d.x, y: d.y, steps: 1 });
        tiles.set("tile:" + k, { kind: "tile", x: d.x, y: d.y, steps: 1 });
      }
    } else {
      seen.set(tileKey(me.position.x, me.position.y), 0);
      queue.push({ x: me.position.x, y: me.position.y, steps: 0 });
    }
    while (queue.length) {
      const cur = queue.shift();
      const ct = board.tiles[cur.y][cur.x];
      if (ct.type === "door" && ct.roomId) {
        const rk = "room:" + ct.roomId, ex = rooms.get(rk);
        if (!ex || cur.steps < ex.steps) rooms.set(rk, { kind: "room", roomId: ct.roomId, steps: cur.steps });
      }
      for (const n of nbrs(cur.x, cur.y)) {
        if (!inBounds(n.x, n.y) || !walkable(board.tiles[n.y][n.x].type)) continue;
        const ns = cur.steps + 1;
        if (ns > steps) continue;
        const k = tileKey(n.x, n.y);
        if (blocked.has(k) || (seen.has(k) && seen.get(k) <= ns)) continue;
        seen.set(k, ns); queue.push({ x: n.x, y: n.y, steps: ns });
        tiles.set("tile:" + k, { kind: "tile", x: n.x, y: n.y, steps: ns });
      }
    }
    const here = me.position.type === "room" ? me.position.roomId : null;
    return Array.from(tiles.values()).concat(Array.from(rooms.values())).filter(d => d.kind === "tile" || d.roomId !== here)
      .map(d => Object.assign({ key: nodeKey(d) }, d));
  }

  /* ----------------------------------------------------------------- game */
  const clone = o => JSON.parse(JSON.stringify(o));
  const fail = msg => { throw new Error(msg); };

  function newGame(config, rng) {
    config = config || {};
    const n = config.players | 0;
    if (n < 2 || n > 6) fail("Midnight Manor is for 2 to 6 detectives.");
    rng = rng || Math.random;
    const opts = Object.assign({ dice: 1, seed: null }, config.options || {});
    const seed = opts.seed != null ? (opts.seed >>> 0) : Math.floor(rng() * 4294967296) >>> 0;
    const board = createBoard(seed);
    const srng = lcg(seed + 71);
    const solution = {
      suspect: SUSPECTS[randInt(srng, 0, SUSPECTS.length - 1)].id,
      weapon: WEAPONS[randInt(srng, 0, WEAPONS.length - 1)].id,
      room: ROOMS[randInt(srng, 0, ROOMS.length - 1)].id
    };
    const deck = [];
    SUSPECTS.forEach(s => { if (s.id !== solution.suspect) deck.push({ id: s.id, name: s.name, en: s.en, type: "suspect" }); });
    WEAPONS.forEach(s => { if (s.id !== solution.weapon) deck.push({ id: s.id, name: s.name, en: s.en, type: "weapon" }); });
    ROOMS.forEach(s => { if (s.id !== solution.room) deck.push({ id: s.id, name: s.name, en: s.en, type: "room" }); });
    shuffle(deck, lcg(seed + 913));
    const names = config.names || [];
    const players = [];
    for (let i = 0; i < n; i++) {
      const s = SUSPECTS[i], st = board.starts[s.startKey];
      players.push({ name: names[i] || "Player " + (i + 1), suspectId: s.id, hand: [], eliminated: false, position: { type: "tile", x: st.x, y: st.y } });
    }
    deck.forEach((c, i) => players[i % n].hand.push(c));
    const state = {
      id: "manor", seed, options: opts, board, solution, players,
      turn: 0, rolled: false, moved: false, suggested: false, roll: null, dice: [], reach: [],
      pending: null, reveal: null, winner: null, over: false, log: [], message: ""
    };
    state.log.push("The case is opened. Somebody in the manor is guilty.");
    state.message = players[0].name + ", roll to begin.";
    return state;
  }

  function roomOf(state, pi) { const p = state.players[pi].position; return p.type === "room" ? p.roomId : null; }
  function nextTurn(s) {
    const n = s.players.length;
    let i = s.turn;
    for (let t = 0; t < n; t++) { i = (i + 1) % n; if (!s.players[i].eliminated) break; }
    s.turn = i; s.rolled = false; s.moved = false; s.suggested = false; s.roll = null; s.dice = []; s.reach = [];
    s.pending = null; s.reveal = null;
    s.message = s.players[i].name + ", roll to begin your turn.";
  }
  const log = (s, t) => s.log.push(t);

  function actions(state, p) {
    if (state.over || p == null || p !== state.turn && !(state.pending && state.pending.disprover === p)) return [];
    const out = [];
    if (state.pending) {
      if (state.pending.disprover === p) state.pending.options.forEach(c => out.push({ type: "disprove", card: c.id }));
      return out;
    }
    const inRoom = roomOf(state, p);
    if (!state.rolled && !state.moved && !state.suggested) {
      out.push({ type: "roll" });
      if (inRoom && state.board.rooms[inRoom].tunnelTo) out.push({ type: "tunnel" });
    }
    if (state.rolled && !state.moved) state.reach.forEach(d => out.push({ type: "move", to: d.key }));
    if (inRoom && !state.suggested) out.push({ type: "suggest" });
    out.push({ type: "accuse" });
    out.push({ type: "endTurn" });
    return out;
  }

  function act(state, p, action, rng) {
    rng = rng || Math.random;
    if (!action || typeof action.type !== "string") fail("That is not a move.");
    const s = clone(state), ev = [];
    if (s.over) fail("The case is closed.");
    const me = s.players[p];
    if (!me) fail("Unknown player.");

    if (action.type === "disprove") {
      if (!s.pending || s.pending.disprover !== p) fail("Nobody is waiting for a card from you.");
      const card = s.pending.options.find(c => c.id === action.card);
      if (!card) fail("Pick one of the matching cards in your hand.");
      const sug = s.pending.suggester;
      s.reveal = { to: sug, by: p, card };
      log(s, me.name + " disproved the suggestion.");
      ev.push({ type: "disproved", by: p, to: sug });
      s.pending = null;
      s.message = s.players[sug].name + " was shown a card by " + me.name + ".";
      return { state: s, events: ev };
    }

    if (p !== s.turn) fail("It is not your turn.");
    if (me.eliminated) fail("You are out of the running.");
    if (s.pending) fail("Waiting for " + s.players[s.pending.disprover].name + " to show a card.");

    switch (action.type) {
      case "roll": {
        if (s.rolled) fail("You already rolled this turn.");
        if (s.suggested) fail("You cannot roll after making a suggestion.");
        const dice = [];
        for (let i = 0; i < (Number(s.options.dice) === 2 ? 2 : 1); i++) dice.push(1 + Math.floor(rng() * 6));
        const total = dice.reduce((a, b) => a + b, 0);
        s.rolled = true; s.dice = dice; s.roll = total;
        s.reach = reachable(s, p, total);
        log(s, me.name + " rolled " + total + ".");
        ev.push({ type: "rolled", player: p, dice, total });
        s.message = s.reach.length ? "Choose where to go." : "No legal square from here. You can still suggest, accuse or end your turn.";
        break;
      }
      case "move": {
        if (!s.rolled) fail("Roll the die first.");
        if (s.moved) fail("You already moved this turn.");
        const d = s.reach.find(x => x.key === action.to);
        if (!d) fail("You cannot reach that square this turn.");
        const from = me.position;
        me.position = d.kind === "room" ? { type: "room", roomId: d.roomId } : { type: "tile", x: d.x, y: d.y };
        s.moved = true; s.reach = [];
        log(s, d.kind === "room" ? me.name + " entered the " + nameOf(ROOMS, d.roomId) + "." : me.name + " moved " + d.steps + (d.steps === 1 ? " step." : " steps."));
        ev.push({ type: "moved", player: p, from, to: me.position, steps: d.steps });
        s.message = d.kind === "room" ? "You are in the " + nameOf(ROOMS, d.roomId) + ". Make a suggestion or end your turn." : "End your turn when ready.";
        break;
      }
      case "tunnel": {
        const rid = roomOf(s, p);
        if (!rid) fail("You can only use a secret tunnel from a room.");
        const room = s.board.rooms[rid];
        if (!room.tunnelTo) fail("This room has no secret tunnel.");
        if (s.rolled || s.moved || s.suggested) fail("A secret tunnel can only be used at the very start of your turn.");
        me.position = { type: "room", roomId: room.tunnelTo };
        s.moved = true; s.rolled = true; s.roll = 0; s.reach = [];
        log(s, me.name + " slipped through a secret tunnel to the " + nameOf(ROOMS, room.tunnelTo) + ".");
        ev.push({ type: "tunnel", player: p, from: rid, to: room.tunnelTo });
        s.message = "You are in the " + nameOf(ROOMS, room.tunnelTo) + ". Make a suggestion or end your turn.";
        break;
      }
      case "suggest": {
        const rid = roomOf(s, p);
        if (!rid) fail("You must be inside a room to make a suggestion.");
        if (s.suggested) fail("You already made a suggestion this turn.");
        if (!byId(SUSPECTS, action.suspect)) fail("Pick a suspect.");
        if (!byId(WEAPONS, action.weapon)) fail("Pick a weapon.");
        s.suggested = true; s.reach = [];
        const room = s.board.rooms[rid];
        log(s, me.name + " suggests " + nameOf(SUSPECTS, action.suspect) + " with the " + nameOf(WEAPONS, action.weapon) + " in the " + nameOf(ROOMS, rid) + ".");
        ev.push({ type: "suggested", player: p, suspect: action.suspect, weapon: action.weapon, room: rid });
        const want = new Set([action.suspect, action.weapon, rid]);
        let found = null;
        for (let step = 1; step < s.players.length && !found; step++) {
          const di = (p + step) % s.players.length;
          const options = s.players[di].hand.filter(c => want.has(c.id));
          if (options.length) found = { suggester: p, disprover: di, options, suspect: action.suspect, weapon: action.weapon, room: rid };
        }
        if (found) {
          s.pending = found;
          log(s, s.players[found.disprover].name + " holds a matching card.");
          ev.push({ type: "disproverAsked", disprover: found.disprover });
          s.message = s.players[found.disprover].name + " must show " + me.name + " a card.";
        } else {
          log(s, "Nobody could disprove it.");
          ev.push({ type: "undisproved" });
          s.message = "Nobody could disprove that. Interesting.";
        }
        break;
      }
      case "accuse": {
        if (!byId(SUSPECTS, action.suspect) || !byId(WEAPONS, action.weapon) || !byId(ROOMS, action.room)) fail("Name a suspect, a weapon and a room.");
        log(s, me.name + " accuses " + nameOf(SUSPECTS, action.suspect) + " with the " + nameOf(WEAPONS, action.weapon) + " in the " + nameOf(ROOMS, action.room) + ".");
        const ok = action.suspect === s.solution.suspect && action.weapon === s.solution.weapon && action.room === s.solution.room;
        ev.push({ type: "accused", player: p, suspect: action.suspect, weapon: action.weapon, room: action.room, correct: ok });
        if (ok) {
          s.winner = p; s.over = true; s.reach = [];
          log(s, me.name + " solved the mystery!");
          s.message = me.name + " solved the mystery.";
          ev.push({ type: "gameOver", winner: p });
        } else {
          me.eliminated = true; s.reach = [];
          log(s, me.name + " was wrong and is out of the running (their cards still count).");
          ev.push({ type: "eliminated", player: p });
          const left = s.players.map((x, i) => i).filter(i => !s.players[i].eliminated);
          if (left.length === 1) {
            s.winner = left[0]; s.over = true;
            log(s, s.players[left[0]].name + " wins as the last detective standing.");
            s.message = s.players[left[0]].name + " wins as the last detective standing.";
            ev.push({ type: "gameOver", winner: left[0] });
          } else if (left.length === 0) {
            s.winner = null; s.over = true; s.message = "Every detective is out. The culprit walks free.";
            ev.push({ type: "gameOver", winner: null });
          } else { nextTurn(s); ev.push({ type: "turn", player: s.turn }); }
        }
        break;
      }
      case "endTurn": {
        nextTurn(s);
        ev.push({ type: "turn", player: s.turn });
        break;
      }
      default: fail("Unknown move: " + action.type);
    }
    return { state: s, events: ev };
  }

  function view(state, p) {
    const s = state, me = p == null ? null : s.players[p];
    const myTurn = p != null && p === s.turn && !s.over;
    const v = {
      phase: s.over ? "over" : s.pending ? "disprove" : s.rolled ? (s.moved ? "act" : "move") : "start",
      turn: s.turn, me: p,
      board: s.board,
      players: s.players.map((x, i) => ({ index: i, name: x.name, suspectId: x.suspectId, eliminated: x.eliminated, position: x.position, handSize: x.hand.length, isTurn: i === s.turn && !s.over })),
      roll: s.roll, dice: s.dice, moved: s.moved, suggested: s.suggested,
      reachable: myTurn && s.rolled && !s.moved && !s.pending ? s.reach : [],
      hand: me ? me.hand : [],
      canAct: p == null ? [] : actions(s, p),
      pending: s.pending ? {
        suggester: s.pending.suggester, disprover: s.pending.disprover,
        suspect: s.pending.suspect, weapon: s.pending.weapon, room: s.pending.room,
        options: p === s.pending.disprover ? s.pending.options : []
      } : null,
      reveal: s.reveal && s.reveal.to === p ? { by: s.reveal.by, card: s.reveal.card } : null,
      revealedTo: s.reveal ? s.reveal.to : null,
      winner: s.winner, over: s.over,
      solution: s.over ? s.solution : null,
      message: s.message, log: s.log.slice(-60),
      cards: { suspects: SUSPECTS, weapons: WEAPONS, rooms: ROOMS.map(r => ({ id: r.id, name: r.name, py: r.py, en: r.en, flavor: r.flavor })) }
    };
    return v;
  }

  /* Room play: who the game is waiting on right now, and the default move for a player who has gone offline. */
  function waitingOn(s) {
    if (s.over) return [];
    return s.pending ? [s.pending.disprover] : [s.turn];
  }
  function autoplay(s, p) {
    if (s.over) return null;
    if (s.pending && s.pending.disprover === p) return { type: "disprove", card: s.pending.options[0].id };
    if (!s.pending && s.turn === p) return { type: "endTurn" };
    return null;
  }

  const GameEngine = {
    id: "manor", minPlayers: 2, maxPlayers: 6,
    newGame, view, actions, act,
    waitingOn, autoplay, onlineOptions: ["dice"],
    isOver: s => !!s.over,
    /* exposed for tests and for the frontend's static data (names, colours) */
    data: { SUSPECTS, WEAPONS, ROOMS, STARTS, BOARD_SIZE }, createBoard, reachable
  };
  root.GameEngine = GameEngine;
  if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
