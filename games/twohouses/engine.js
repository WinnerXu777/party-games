/* Two Houses 阴阳宅: the rules of the second co-op horror game in the manor.
   Story and puzzles: docs/manor-horror/gemini-two-houses.md on ag/round-eleven-two-houses, with the repairs in docs/manor-horror/review-of-gemini-two-houses.md.
   2 to 4 friends, split over two nights in the same house: DARK is tonight, LIT is the night that never ended.

   Pure functions, no DOM, no Math.random, no clock. Works in the browser (window.GameEngine) and in Node. Contract: docs/game-contract.md.
   Where people stand comes from server/where.js: it adds `at` (everybody's position) to every action and calls where.tick().

   view() is where the game lives: each phone gets only what its own night shows, and two people in one night share that between them.
   Events go to every phone, so they never carry a secret. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api; else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const DARK = 0, LIT = 1;

  /* Metres on the Opera Stage's axes: x east, y north. The Ancestral Hall has its own axes, turned by a quarter (its README). */
  const hall = (x, y, r) => ({ x: 36.4 + y, y: 1.8 - x, r });
  const PLACE = {
    back: [-4.8, -1.6, 1.6, 4.8].map(x => ({ x, y: -3.6, r: 2.6 })), front: [-6.4, -3.2, 0, 3.2, 6.4].map(x => ({ x, y: -0.2, r: 2.6 })),      // counted from the drum wing to the string wing
    drum: { x: -7.0, y: 6.75, r: 2.7 }, strings: { x: 7.35, y: 6.55, r: 2.4 },
    censer: hall(0, 5.4, 2.2), coffin: hall(3.3, 3.8, 2.4), shrine: hall(0, 5.4, 4.2), behind: hall(0, 8.7, 5.4), lamp: hall(0, 8.7, 5.4), door: hall(-5.2, 8.65, 2.0)
  };
  const MARKS = ["moon", "pine", "crane", "bell", "fan"], ITEMS = [{ id: "teacup", row: "back", side: DARK }, { id: "abacus", row: "back", side: DARK }, { id: "scissors", row: "front", side: LIT }, { id: "sash", row: "front", side: LIT }];
  const PROPS = ["hat", "fan", "lantern"], ROOMS = ["courtyard", "stage", "hall"], OBJECTS = ["teacup", "ruyi", "scissors", "sash", "abacus", "censer"], STAMPS = ["moon", "pine", "bell"], SYMBOLS = ["moon", "bell", "crane", "pine"], SIGNS = ["flame", "wave", "tree"];
  const PHASES = ["book", "split", "seats", "duet", "bridge", "offer", "twist", "coffin", "ledger", "door", "over"], PUZZLES = ["seats", "duet", "bridge", "offer", "coffin", "ledger"];
  const BAYS = 4, STEPS = 3, ROUNDS = 2, TABLETS = 7, FEARED = 5;                                       // from this many steps on, the Caller leaves the group one mistake in the last puzzle instead of two
  const SPLIT_MS = 12000, TWIST_MS = 16000, LOCK_MS = { seats: 15000, duet: 6000, bridge: 6000, offer: 15000, coffin: 20000, ledger: 15000 }, HINT_MS = [90000, 90000, 120000, 60000], STUCK = 4;

  const fail = msg => { throw new Error(msg); };
  const range = n => Array.from({ length: n }, (_, i) => i), pick = (a, rng) => a[Math.floor(rng() * a.length)];
  function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const here = s => range(s.n).filter(i => !s.away[i]), team = (s, side) => here(s).filter(i => s.side[i] === side);
  /* Share k of what one night knows. Alone, you have all of it; with two, the shares take turns. Somebody who drops out leaves their share to the other. */
  const mine = (s, p, k) => { const t = team(s, s.side[p]), i = t.indexOf(p); return i >= 0 && k % t.length === i; };

  /* ---------------------------------------------------------------- dealing the puzzles: again and again until the deal is fair */
  function deal(make, fair) { for (let i = 0; i < 20000; i++) { const d = make(); if (fair(d)) return d; } throw new Error("no fair deal"); }
  const shows = (t, want) => (want === "lit" || want === "out" ? t.candle === want : t.slip === want);
  /* 1. Dark sees a carved mark on each table, lit sees its candle and its silk slip. Each night has the rules for the other night's objects. */
  function dealSeats(rng) {
    const row = (len, marks) => range(len).map(() => ({ mark: pick(marks, rng), candle: rng() < 0.5 ? "lit" : "out", slip: rng() < 0.5 ? "red" : "white" }));
    return deal(() => {
      const d = { back: row(4, MARKS.slice(0, 2)), front: row(5, MARKS.slice(1, 4)), rules: [] };
      ["back", "front"].forEach(r => { const m = shuffle(Array.from(new Set(d[r].map(t => t.mark))), rng), w = shuffle([["lit", "out"], ["red", "white"]], rng); ITEMS.filter(i => i.row === r).forEach((i, k) => d.rules.push({ item: i.id, row: r, mark: m[k], want: pick(w[k], rng) })); });
      d.answer = d.rules.map(r => { const ok = range(d[r.row].length).filter(i => d[r.row][i].mark === r.mark && shows(d[r.row][i], r.want)); return ok.length === 1 ? ok[0] : -1; }); return d;
    }, d => d.answer.every(a => a >= 0) && d.answer[0] !== d.answer[1] && d.answer[2] !== d.answer[3]
      && d.rules.every(r => d[r.row].filter(t => t.mark === r.mark).length >= 2 && d[r.row].filter(t => shows(t, r.want)).length >= 2));
  }
  /* 2. One night sees a shadow behind one of the stage's two doors, the other has the list. In the second round they change places. Strings are lit's, drum (0) and clapper (1) are dark's. */
  function dealDuet(rng) {
    return deal(() => {
      const st = shuffle([0, 1, 2], rng);
      return { list: PROPS.map((prop, i) => ({ prop, string: st[i], hit: rng() < 0.5 ? 0 : 1 })), plain: rng() < 0.5 ? 0 : 1, steps: range(STEPS).map(() => ({ prop: Math.floor(rng() * 3), door: rng() < 0.5 ? 0 : 1 })) };
    }, d => new Set(d.list.map(x => x.hit)).size === 2 && new Set(d.steps.map(x => x.door)).size === 2 && new Set(d.steps.map(x => x.prop)).size >= 2);
  }
  const seer = s => (s.round === 0 ? LIT : DARK);
  function duetWants(d, i) { const st = d.steps[i], l = d.list[st.prop], plain = st.door === d.plain; return plain ? [{ side: LIT, v: l.string }, { side: DARK, v: l.hit }] : [{ side: DARK, v: 1 - l.hit }, { side: LIT, v: l.string }]; }
  /* 3. Three stones (0 stage side, 1 middle, 2 gate side). Each night sees its own ruin and the other night's danger. */
  function dealBay(s, rng) {
    const own = [pick([0, 1, 2], rng), pick([0, 1, 2], rng)], danger = own.map(o => pick([0, 1, 2].filter(x => x !== o), rng));
    s.bridge = { bay: s.bridge ? s.bridge.bay : 0, gazeAt: s.bridge ? s.bridge.gazeAt : 1 + Math.floor(rng() * (BAYS - 1)), own, danger, chosen: [null, null], lowered: false };
  }
  const safe = b => [DARK, LIT].map(n => [0, 1, 2].find(x => x !== b.own[n] && x !== b.danger[n]));
  /* 4. Six slips, two from each room. Dark knows rooms and stamps and can burn; lit knows the seals and the bowls. One room has two red slips, and there the stamp decides. */
  function dealOffer(rng) {
    const o = shuffle(OBJECTS, rng), rooms = ROOMS.map((room, i) => ({ room, of: o.slice(i * 2, i * 2 + 2) })), [twin, like, plain] = shuffle([0, 1, 2], rng), st = shuffle(STAMPS, rng), stamp = {}, red = {};
    shuffle(rooms[twin].of, rng).forEach((x, i) => { stamp[x] = st[i]; red[x] = true; }); shuffle(rooms[like].of, rng).forEach((x, i) => { stamp[x] = st[i]; red[x] = i === 0; }); shuffle(rooms[plain].of, rng).forEach((x, i) => { stamp[x] = pick(STAMPS, rng); red[x] = i === 0; });
    const good = rooms.map(r => r.of.find(x => red[x])); good[twin] = rooms[twin].of.find(x => stamp[x] === stamp[good[like]]);
    const bowls = shuffle([0, 1, 2], rng);                                                             // bowl -> room; bowls are counted from the curtain to the white sash
    return { rooms, stamp, red, twin: ROOMS[twin], like: ROOMS[like], bowls, answer: bowls.map(r => good[r]), sent: [], put: [null, null, null] };
  }
  /* 5. Corners: 0 head-curtain, 1 head-sash, 2 foot-curtain, 3 foot-sash. Lit sees the symbols, dark the order and, from inside, the counts. One count is smudged, and something under the coffin knocks it. */
  function dealCoffin(rng) { return { at: shuffle(SYMBOLS, rng), order: shuffle(SYMBOLS, rng), count: range(4).map(() => 1 + Math.floor(rng() * 4)), below: 1 + Math.floor(rng() * 2), step: 0, knocked: false, inside: null }; }
  const corner = (c, i) => c.at.indexOf(c.order[i]);
  /* 6. Seven tablets, 0 at the curtain to 6 at the sash. */
  function ledgerFits(d, dark, lit) {
    const out = [];
    for (let m = 0; m < TABLETS; m++) for (let l = 0; l < TABLETS; l++) for (let c = 0; c < TABLETS; c++) {
      if (m === l || l === c || m === c) continue;
      if (dark && !(d.sign[m] === "flame" && d.sign[l] === "wave" && Math.abs(l - m) === 1 && d.sign[c] === "tree")) continue;
      if (lit && !(d.tall[m] && d.smoke[m] && !d.tall[l] && !d.smoke[c] && (d.lower ? c < m : c > m))) continue;
      out.push([m, l, c]);
    }
    return out;
  }
  function dealLedger(rng) {
    const d = deal(() => ({ sign: range(TABLETS).map(() => pick(SIGNS, rng)), tall: range(TABLETS).map(() => rng() < 0.5), smoke: range(TABLETS).map(() => rng() < 0.5), lower: rng() < 0.5 }),
      x => { const a = ledgerFits(x, true, true); return a.length === 1 && a[0][0] !== 1 && ledgerFits(x, true, false).length >= 6 && ledgerFits(x, false, true).length >= 6; });      // the cloth lay on the second tablet: Shen hid there, it is not his seat
    d.answer = ledgerFits(d, true, true)[0]; d.set = [[null, null, null], [null, null, null]]; return d;
  }

  /* ---------------------------------------------------------------- a new night */
  function newGame(config, rng) {
    const n = Math.max(2, Math.min(4, (config && config.players) | 0 || 2)), given = (config && config.names) || [], o = (config && config.options) || {}, mixed = shuffle(range(n), rng), side = Array(n).fill(DARK);
    mixed.slice(0, Math.floor(n / 2)).forEach(i => { side[i] = LIT; });                                // three people: two in the dark, one alone in the bright house
    return {
      n, names: range(n).map(i => (given[i] && String(given[i]).trim()) || "Player " + (i + 1)), options: { scares: o.scares === "soft" ? "soft" : "full" },
      phase: "book", side, signed: Array(n).fill(false), away: Array(n).fill(false),
      steps: 0, stalks: null, hint: 0, slips: 0, lock: false, ready: [false, false], wrong: 0, forced: [],
      seats: dealSeats(rng), placed: {}, round: 0, duet: dealDuet(rng), step: 0, part: 0, bridge: null, offer: dealOffer(rng), coffin: dealCoffin(rng), ledger: dealLedger(rng),
      hold: null, left: Array(n).fill(false), result: null, count: { slips: 0, looked: Array(n).fill(0), lay: Array(n).fill(0), knocks: Array(n).fill(0) }
    };
  }
  function go(s, phase, events, rng) { s.phase = phase; s.hint = 0; s.slips = 0; s.lock = false; s.ready = [false, false]; if (phase === "bridge") dealBay(s, rng); events.push({ type: "phase", phase }); }
  const next = (s, events, rng) => go(s, PHASES[PHASES.indexOf(s.phase) + 1], events, rng);
  /* A mistake: the Caller comes one step nearer to the night that made it, everything rests for a moment, and from the second mistake on the house helps sooner. */
  function slip(s, side, events, type) { s.steps++; s.count.slips++; s.slips++; s.stalks = side; s.lock = true; s.ready = [false, false]; if (s.slips > 1 && s.hint < STUCK - 1) s.hint++; events.push({ type: type || "wrong", phase: s.phase }); }
  function finish(s, how, events) { s.phase = "over"; s.lock = false; s.result = { how, won: how !== "lost" }; events.push({ type: "over", how }); }
  const allowed = s => (s.feared ? 1 : 2);

  function settle(s, events) {
    const a = here(s); if (!a.length) return;
    if (s.phase === "book" && a.every(i => s.signed[i])) go(s, "split", events);
    if (s.phase === "door" && a.every(i => s.left[i])) finish(s, "won", events);
  }
  function act(state, p, action, rng) {
    if (!action || typeof action.type !== "string") fail("Choose a valid action.");
    if (state.phase === "over") fail("The night is already over.");
    const s = JSON.parse(JSON.stringify(state)), events = [], t = action.type, at = Array.isArray(action.at) ? action.at : [];
    if (p === null) {                                                                                  // the house: a clock, or somebody who turned round
      if (t === "time" && s.phase === "split") next(s, events, rng);
      else if (t === "time" && s.phase === "twist") next(s, events, rng);
      else if (t === "time" && s.lock) s.lock = false;
      else if (t === "time" && PUZZLES.includes(s.phase) && s.hint < STUCK) { s.hint++; events.push({ type: "hint", level: s.hint }); }
      else if (t === "lookedBack" && s.phase === "bridge" && !s.lock && Number.isInteger(action.seat) && !s.away[action.seat]) { s.count.looked[action.seat]++; back(s, s.side[action.seat], events, rng, "lookedBack"); events[events.length - 1].seat = action.seat; }
      else fail("Nothing happens.");
      return { state: s, events };
    }
    if (!Number.isInteger(p) || p < 0 || p >= s.n) fail("Unknown player.");
    if (t === "away") { if (!s.away[p]) { s.away[p] = true; if (s.coffin.inside === p) s.coffin.inside = null; if (s.hold === p) s.hold = null; events.push({ type: "away", seat: p }); settle(s, events); } return { state: s, events }; }
    if (s.away[p]) { s.away[p] = false; s.signed[p] = true; if (t === "back") events.push({ type: "back", seat: p }); }
    if (t === "back") return { state: s, events };

    const me = s.side[p], puzzle = ph => { if (s.phase !== ph) fail("This is not the time for that."); if (s.lock) fail("Wait. The house is listening."); };
    const only = side => { if (me !== side) fail("Nothing here answers to you."); };
    const near = (q, msg) => { const a = at[p]; if (!a || Math.hypot(a.x - q.x, a.y - q.y) > q.r) fail(msg); };
    const both = f => { s.ready[me] = true; events.push({ type: "ready", side: me }); if (s.ready[0] && s.ready[1]) f(); };

    if (t === "sign") { if (s.phase !== "book") fail("The guest book is closed."); if (!s.signed[p]) { s.signed[p] = true; events.push({ type: "signed", seat: p }); settle(s, events); } }
    else if (t === "force") {                                                                          // stuck for good: the house lets them on, for a price. In the last puzzle the price is the others
      if (!PUZZLES.includes(s.phase) || s.hint < STUCK) fail("It does not move. Not yet.");
      if (s.phase === "ledger") { only(DARK); if (action.sure !== true) fail("Your friends' names are still on the shrine."); finish(s, "lost", events); }
      else { s.steps++; s.stalks = me; s.forced.push(s.phase); s.coffin.inside = null; events.push({ type: "forced", phase: s.phase }); advance(s, events, rng); }
    }
    else if (t === "place") {
      puzzle("seats"); const it = ITEMS.find(x => x.id === action.item); if (!it) fail("Choose one of your two objects."); only(it.side);
      const q = PLACE[it.row][action.table]; if (!q) fail("Choose a table in your row."); near(q, "Walk up to the table first.");
      Object.keys(s.placed).forEach(k => { if (ITEMS.find(x => x.id === k).row === it.row && s.placed[k] === action.table) delete s.placed[k]; });
      s.placed[it.id] = action.table; s.ready[me] = false; events.push({ type: "placed", row: it.row, table: action.table });
    }
    else if (t === "confirm") {
      if (s.phase === "seats") {
        puzzle("seats"); if (ITEMS.some(i => i.side === me && s.placed[i.id] === undefined)) fail("Put both of your objects down first.");
        both(() => { const bad = ITEMS.filter((it, i) => s.placed[it.id] !== s.seats.answer[i]); if (!bad.length) next(s, events, rng); else slip(s, bad[0].side, events); });
      } else if (s.phase === "ledger") {
        puzzle("ledger"); if (s.ledger.set[me].some(x => x === null)) fail("All three seals need a tablet.");
        both(() => {
          const bad = [DARK, LIT].filter(n => s.ledger.set[n].join() !== s.ledger.answer.join()); if (!bad.length) return next(s, events, rng);
          s.wrong++; if (s.wrong > allowed(s)) return finish(s, "lost", events); slip(s, bad[0], events);
        });
      } else fail("This is not the time for that.");
    }
    else if (t === "play" || t === "strike") {
      puzzle("duet"); only(t === "play" ? LIT : DARK); near(t === "play" ? PLACE.strings : PLACE.drum, t === "play" ? "Go to the instruments in the string wing." : "Go to the great drum in the drum wing.");
      const v = action.v; if (!(Number.isInteger(v) && v >= 0 && v < (t === "play" ? 3 : 2))) fail("Choose an instrument.");
      events.push({ type: "sound", side: me, v }); const w = duetWants(s.duet, s.step)[s.part];
      if (w.side !== me || w.v !== v) { s.step = 0; s.part = 0; slip(s, me, events); }
      else if (++s.part === 2) { s.part = 0; s.step++; events.push({ type: "chime", step: s.step }); if (s.step === STEPS) { s.step = 0; s.round++; if (s.round === ROUNDS) next(s, events, rng); else { s.duet = dealDuet(rng); s.hint = 0; events.push({ type: "round", round: s.round }); } } }
    }
    else if (t === "lower") { puzzle("bridge"); only(DARK); s.bridge.lowered = true; events.push({ type: "lowered" }); }
    else if (t === "stone") {                                                                          // both nights choose, then they step together
      puzzle("bridge"); const v = action.v; if (![0, 1, 2].includes(v)) fail("Choose a stone.");
      const b = s.bridge; b.chosen[me] = v; events.push({ type: "chosen", side: me });
      if (b.chosen.every(x => x !== null)) {
        const ok = safe(b), bad = [DARK, LIT].filter(n => b.chosen[n] !== ok[n]); if (b.bay === b.gazeAt && !b.lowered && !bad.includes(DARK)) bad.unshift(DARK);
        if (bad.length) back(s, bad[0], events, rng, "misstep");
        else { b.bay++; events.push({ type: "stepped", bay: b.bay }); if (b.bay === BAYS) next(s, events, rng); else dealBay(s, rng); }
      }
    }
    else if (t === "burn") {
      puzzle("offer"); only(DARK); near(PLACE.censer, "Go to the bronze censer."); const o = s.offer;
      if (!OBJECTS.includes(action.object) || o.sent.includes(action.object)) fail("Choose a slip that is still here."); if (o.sent.length >= 3) fail("Three slips are burned. Now it is up to the others.");
      o.sent.push(action.object); events.push({ type: "burned" });
    }
    else if (t === "bowl") {
      puzzle("offer"); only(LIT); near(PLACE.censer, "Go to the bowls in front of the shrine."); const o = s.offer;
      if (!o.sent.includes(action.object)) fail("That slip has not arrived."); if (![0, 1, 2].includes(action.bowl)) fail("Choose a bowl.");
      o.put = o.put.map(x => (x === action.object ? null : x)); o.put[action.bowl] = action.object; events.push({ type: "bowl" });
    }
    else if (t === "present") {
      puzzle("offer"); only(LIT); const o = s.offer; if (o.put.some(x => x === null)) fail("All three bowls have to be filled.");
      if (o.put.join() === o.answer.join()) next(s, events, rng); else { const set = o.put.slice().sort().join() === o.answer.slice().sort().join(); o.sent = []; o.put = [null, null, null]; slip(s, set ? LIT : DARK, events); }
    }
    else if (t === "lieDown") { puzzle("coffin"); only(DARK); if (s.coffin.inside !== null) fail("Somebody lies there already."); near(PLACE.coffin, "Go to the coffin."); s.coffin.inside = p; s.count.lay[p]++; events.push({ type: "lidShut" }); }
    else if (t === "getOut") { if (s.phase !== "coffin" || s.coffin.inside !== p) fail("You are not in the coffin."); s.coffin.inside = null; events.push({ type: "lidOpen" }); }       // always works, also while everything rests
    else if (t === "knock") {
      puzzle("coffin"); only(LIT); near(PLACE.coffin, "Go to the coffin."); const c = s.coffin; if (c.inside === null) fail("It sounds hollow. Nobody is inside.");
      if (![0, 1, 2, 3].includes(action.corner) || !(action.times >= 1 && action.times <= 4)) fail("Knock one to four times on a corner.");
      if (c.knocked) fail("This corner is waiting for the bolt inside."); s.count.knocks[p] += action.times; events.push({ type: "knock", corner: action.corner, times: action.times });
      const w = corner(c, c.step); if (action.corner === w && action.times === c.count[w]) c.knocked = true; else slip(s, LIT, events);
    }
    else if (t === "slide") {
      puzzle("coffin"); const c = s.coffin; if (c.inside !== p) fail("The bolts are inside the coffin.");
      if (c.knocked && action.corner === corner(c, c.step)) { c.knocked = false; c.step++; events.push({ type: "bolt", step: c.step }); if (c.step === 4) { c.inside = null; advance(s, events, rng); } } else slip(s, DARK, events);
    }
    else if (t === "seal") {
      puzzle("ledger"); near(me === DARK ? PLACE.behind : PLACE.shrine, me === DARK ? "Go behind the shrine." : "Go to the shrine.");
      const w = action.what, q = action.tablet, set = s.ledger.set[me]; if (![0, 1, 2].includes(w) || !(Number.isInteger(q) && q >= 0 && q < TABLETS)) fail("Choose a seal and a tablet.");
      const o = set.indexOf(q); if (o >= 0) set[o] = null; set[w] = q; s.ready[me] = false; events.push({ type: "seal", side: me });
      if (me === LIT && !s.snuffed && set.every(x => x !== null)) { s.snuffed = true; events.push({ type: "snuff" }); }       // everything has been read by now: the candles may go out
    }
    else if (t === "touchLamp") { inHall(s); only(LIT); near(PLACE.lamp, "Walk up to the lamp."); s.hold = p; }                 // no event and no hint: only the two who do it may know
    else if (t === "letGo") { if (s.hold === p) s.hold = null; }
    else if (t === "blowLamp") {
      inHall(s); only(DARK); near(PLACE.lamp, "Walk up to the lamp.");
      if (s.phase === "door" && s.hold !== null) finish(s, "ended", events); else { if (s.phase !== "door" && !s.blew) { s.blew = true; s.steps++; s.stalks = DARK; } events.push({ type: "lampAgain" }); }
    }
    else if (t === "leave") { if (s.phase !== "door") fail("The door does not open."); near(PLACE.door, "Go to the side door."); if (!s.left[p]) { s.left[p] = true; if (s.hold === p) s.hold = null; events.push({ type: "left", seat: p }); settle(s, events); } }
    else fail("Unknown action: " + t);
    return { state: s, events };
  }
  const inHall = s => { if (!["offer", "coffin", "ledger", "door"].includes(s.phase)) fail("There is no lamp here."); };
  function back(s, side, events, rng, type) { s.bridge.bay = Math.max(0, s.bridge.bay - 1); dealBay(s, rng); slip(s, side, events, type); }
  function advance(s, events, rng) { next(s, events, rng); if (s.phase === "ledger") s.feared = s.steps >= FEARED; }

  /* ---------------------------------------------------------------- what each phone may know */
  function view(s, p) {
    const seat = Number.isInteger(p) && p >= 0 && p < s.n, me = seat ? s.side[p] : null, dark = me === DARK, lit = me === LIT, started = s.phase !== "book", v = {
      n: s.n, names: s.names.slice(), options: Object.assign({}, s.options), phase: s.phase, me: seat ? p : null, side: started ? me : null, sides: started ? s.side.slice() : null,
      signed: s.signed.slice(), away: s.away.slice(), hint: s.hint, lock: s.lock, ready: s.ready.slice(), canForce: PUZZLES.includes(s.phase) && s.hint >= STUCK && (s.phase !== "ledger" || dark),
      empty: started && s.phase !== "over" ? [DARK, LIT].filter(n => !team(s, n).length) : [],
      caller: seat && s.stalks !== null && s.stalks !== me ? { steps: s.steps } : null,                // you never learn that it stands behind you, only that it stands behind them
      result: s.result ? Object.assign({ side: s.side.slice(), left: s.left.slice() }, s.result) : null
    };
    if (!seat || s.away[p]) return v;
    const share = (a, off) => a.map((x, i) => (mine(s, p, i + (off || 0)) ? x : null));
    if (s.phase === "seats") {
      const d = s.seats, rules = d.rules.filter(r => ITEMS.find(i => i.id === r.item).side !== me);
      v.seats = { holds: share(ITEMS.filter(i => i.side === me).map(i => i.id)).filter(Boolean), rules: share(rules).filter(Boolean).map(r => Object.assign({}, r)), placed: Object.assign({}, s.placed) };
      ["back", "front"].forEach((r, k) => { v.seats[r] = d[r].map(x => (!mine(s, p, k) ? null : dark ? { mark: x.mark } : { candle: x.candle, slip: x.slip })); });
      ITEMS.forEach(i => { if (i.side !== me) delete v.seats.placed[i.id]; });
      if (lit) v.seats.moved = ITEMS.filter(i => i.side === DARK && s.placed[i.id] !== undefined).map(i => s.placed[i.id]);        // a stool pulled out by nobody, right or wrong
    }
    if (s.phase === "duet") {
      const d = s.duet, st = d.steps[s.step], sees = me === seer(s); v.duet = { round: s.round, rounds: ROUNDS, step: s.step, steps: STEPS, part: s.part, sees };
      if (sees) { if (mine(s, p, 0)) v.duet.prop = PROPS[st.prop]; if (mine(s, p, 1)) { v.duet.door = st.door; v.duet.plain = d.plain; } } else v.duet.list = share(d.list.map(x => Object.assign({}, x))).filter(Boolean);
    }
    if (s.phase === "bridge") {
      const b = s.bridge, gaze = b.bay === b.gazeAt; v.bridge = { bay: b.bay, bays: BAYS, chosen: b.chosen.map((x, n) => (n === me ? x : x !== null)), lowered: b.lowered };
      if (mine(s, p, 0)) v.bridge.own = b.own[me]; if (mine(s, p, 1)) { v.bridge.theirs = b.danger[1 - me]; if (lit) v.bridge.gaze = gaze && !b.lowered; }
    }
    if (s.phase === "offer") {
      const o = s.offer; v.offer = { sent: o.sent.slice(), put: o.put.slice() };
      if (dark) { if (mine(s, p, 0)) v.offer.rooms = o.rooms.map(r => ({ room: r.room, of: r.of.slice() })); if (mine(s, p, 1)) { v.offer.stamp = Object.assign({}, o.stamp); v.offer.twin = o.twin; v.offer.like = o.like; } delete v.offer.put; }
      else { if (mine(s, p, 0)) v.offer.red = Object.assign({}, o.red); if (mine(s, p, 1)) v.offer.bowls = o.bowls.map(r => ROOMS[r]); }
    }
    if (s.phase === "coffin") {
      const c = s.coffin; v.coffin = { step: c.step, inside: dark ? c.inside : c.inside !== null, knocked: c.knocked };
      if (dark) {
        const t = team(s, DARK), other = t.find(i => i !== c.inside); v.coffin.order = c.order.map((x, i) => (t.length < 2 || (c.inside === null ? mine(s, p, i) : (i % 2 === 0) === (p === c.inside)) ? x : null));
        if (other === undefined && c.inside === null) v.coffin.order = c.order.slice();
        if (c.inside === p) { const b = corner(c, c.below); v.coffin.count = c.count.map((x, i) => (i === b ? null : x)); v.coffin.below = c.step === c.below ? c.count[b] : null; }
      } else v.coffin.at = c.at.map((x, i) => (mine(s, p, i < 2 ? 0 : 1) ? x : null));
    }
    if (s.phase === "ledger") {
      const d = s.ledger, half = i => mine(s, p, i < 4 ? 0 : 1); v.ledger = { set: d.set[me].slice(), wrong: s.wrong, allowed: allowed(s), snuffed: !!s.snuffed };
      if (dark) { v.ledger.sign = d.sign.map((x, i) => (half(i) ? x : null)); v.ledger.rules = mine(s, p, 0); } else { v.ledger.candle = d.sign.map((_, i) => (half(i) ? { tall: d.tall[i], smoke: d.smoke[i] } : null)); if (mine(s, p, 0)) v.ledger.lower = d.lower; v.ledger.rules = mine(s, p, 0); }
    }
    if (["offer", "twist", "coffin", "ledger", "door"].includes(s.phase)) v.lamp = lit ? { holding: s.hold === p } : { burns: true };
    if (["twist", "coffin", "ledger"].includes(s.phase) && lit) v.named = range(s.n).filter(i => s.side[i] === LIT);                 // their names stand on the tablets. The dark side sees bare wood
    if (s.phase === "door") v.left = s.left.slice();
    return v;
  }
  function actions(s, p) { return s.phase === "book" && Number.isInteger(p) && p >= 0 && p < s.n && !s.signed[p] ? [{ type: "sign" }] : []; }

  /* Who turned round on the bridge. Eastwards is a quarter turn; more than 120 degrees away from it for a moment is looking back. */
  function tick(s, world, dt) {
    if (s.phase !== "bridge" || s.lock) { world.mem.back = {}; return null; }
    const m = world.mem.back = world.mem.back || {};
    for (const i of here(s)) { const q = world.pos[i]; if (!q || q.x < 11) { m[i] = 0; continue; } const d = Math.abs(((q.a - Math.PI / 2) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); m[i] = d > Math.PI * 2 / 3 ? (m[i] || 0) + dt : 0; if (m[i] >= 500) { m[i] = 0; return { type: "lookedBack", seat: i }; } }
    return null;
  }
  function deadline(s) {
    const c = (key, ms) => ({ key, ms, action: { type: "time" } });
    if (s.phase === "split") return c("split", SPLIT_MS); if (s.phase === "twist") return c("twist", TWIST_MS);
    if (!PUZZLES.includes(s.phase)) return null; if (s.lock) return c("lock" + s.count.slips, LOCK_MS[s.phase]);
    return s.hint < STUCK ? c(s.phase + s.round + "-" + s.hint, HINT_MS[s.hint]) : null;
  }

  /* The next step a night could take, for tests that play every game to its end. Now and then it makes a mistake. */
  function rehearse(s, rng) {
    const a = here(s), d = pick(team(s, DARK), rng), l = pick(team(s, LIT), rng), step = (seat, action, q) => ({ seat, action: q ? Object.assign({ at: range(s.n).map(() => q) }, action) : action }), oops = rng() < 0.08;
    if (s.phase === "book") return step(pick(a.filter(i => !s.signed[i]), rng), { type: "sign" });
    if (s.phase === "split" || s.phase === "twist" || s.lock) return step(null, { type: "time" });
    if (s.phase === "seats") { const i = ITEMS.findIndex((x, k) => s.placed[x.id] !== s.seats.answer[k]), it = ITEMS[i]; if (i >= 0 && !(oops && ITEMS.every(x => s.placed[x.id] !== undefined))) { const table = oops ? Math.floor(rng() * 4) : s.seats.answer[i]; return step(it.side === DARK ? d : l, { type: "place", item: it.id, table }, PLACE[it.row][table]); } return step(s.ready[DARK] ? l : d, { type: "confirm" }); }
    if (s.phase === "duet") { const w = duetWants(s.duet, s.step)[s.part]; return w.side === LIT ? step(l, { type: "play", v: oops ? (w.v + 1) % 3 : w.v }, PLACE.strings) : step(d, { type: "strike", v: oops ? 1 - w.v : w.v }, PLACE.drum); }
    if (s.phase === "bridge") { const b = s.bridge, ok = safe(b); if (b.bay === b.gazeAt && !b.lowered) return step(d, { type: "lower" }); const n = b.chosen[DARK] === null ? DARK : LIT; return step(n === DARK ? d : l, { type: "stone", v: oops ? (ok[n] + 1) % 3 : ok[n] }); }
    if (s.phase === "offer") { const o = s.offer, m = o.answer.find(x => !o.sent.includes(x)); if (m) return step(d, { type: "burn", object: m }, PLACE.censer); const b = o.put.findIndex((x, i) => x !== o.answer[i]); return b >= 0 ? step(l, { type: "bowl", object: o.answer[b], bowl: b }, PLACE.censer) : step(l, { type: "present" }); }
    if (s.phase === "coffin") { const c = s.coffin, w = corner(c, c.step); if (c.inside === null) return step(d, { type: "lieDown" }, PLACE.coffin); if (oops && !c.knocked) return step(c.inside, { type: "getOut" }); return c.knocked ? step(c.inside, { type: "slide", corner: w }) : step(l, { type: "knock", corner: w, times: oops ? 5 - c.count[w] : c.count[w] }, PLACE.coffin); }
    if (s.phase === "ledger") { for (const n of [DARK, LIT]) { const i = s.ledger.set[n].findIndex((x, k) => x !== s.ledger.answer[k]); if (i >= 0) return step(n === DARK ? d : l, { type: "seal", what: i, tablet: s.ledger.answer[i] }, n === DARK ? PLACE.behind : PLACE.shrine); } return step(s.ready[DARK] ? l : d, { type: "confirm" }); }
    if (s.hold === null && rng() < 0.3) return step(l, { type: "touchLamp" }, PLACE.lamp); if (s.hold !== null && rng() < 0.5) return step(d, { type: "blowLamp" }, PLACE.lamp);
    return step(pick(a.filter(i => !s.left[i]), rng), { type: "leave" }, PLACE.door);
  }

  return {
    id: "twohouses", players: { min: 2, max: 4 }, newGame, view, actions, act, isOver: s => s.phase === "over", deadline,
    ranking: s => [range(s.n)],
    awards(s) {
      const out = [], c = s.count;
      c.lay.forEach((n, seat) => { if (n) out.push({ seat, title: "Lay down first", detail: "Let the lid shut over them", vars: {} }); });
      c.looked.forEach((n, seat) => { if (n) out.push({ seat, title: "Looked back", detail: "Turned round {n} times on the bridge", vars: { n } }); });
      c.knocks.forEach((n, seat) => { if (n >= 6) out.push({ seat, title: "Heavy hand", detail: "Knocked {n} times on a coffin", vars: { n } }); });
      return out;
    },
    where: { ms: 250, tick }, rehearse, PLACE, ITEMS, OBJECTS, ROOMS, DARK, LIT, BAYS, STUCK, FEARED, ledgerFits
  };
});
