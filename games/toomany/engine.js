/* One Too Many 多一个人: the rules of the horror game in the manor (docs/manor-horror/one-too-many.md).
   2 to 4 friends on their own phones, without a word. A ghost that looks like one of them walks while nobody looks; whoever it catches secretly works for it.

   Pure functions, no DOM, no Math.random, no clock. Works in the browser (window.GameEngine) and in Node.
   Contract: docs/game-contract.md. The page's words are in words.js; nothing here is shown to players except error sentences.

   Where people stand is not part of the state: phones send it several times a second. server/where.js keeps it, and
     - adds `at` (everybody's place and the way they look, or null) and `clock` (the server's time in ms) to each action;
     - calls where.copy(), where.tick() and where.extra() below a few times a second: how the ghost walks, what happens because people stand somewhere
       or because time has passed, and what each phone may see just now. All they remember is in the `world` they are given. */
(function (root, factory) {
  const node = typeof module === "object" && module.exports, api = factory(node ? require("./tasks.js") : root.TooManyTasks, node ? require("./tale.js") : root.TooManyTale, node ? require("./ground.js") : root.TooManyGround, node ? require("./outfits.js") : root.TooManyOutfits);
  if (node) module.exports = api; else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (T, FILM, LAND, WEAR) {
  "use strict";

  /* Metres, x east, y north (towards the stage). The places and the errands are in tasks.js. */
  const { REGIONS, PLACES, TASKS } = T, OPEN = Object.keys(REGIONS).filter(k => REGIONS[k].open), KINDS = Object.keys(TASKS), distant = k => !!REGIONS[k].far, xy = ([x, y]) => ({ x, y });
  const PLACE = {
    gateY: -11.2, doorstep: { x0: -1.9, y0: -13.9, x1: 1.9, y1: -11.6 }, burner: { x: 0, y: -7.4, r: 1.5 },
    tables: [-4.8, -1.6, 1.6, 4.8].map(x => ({ x, y: -3.6 })), front: [-6.4, -3.2, 0, 3.2, 6.4].map(x => ({ x, y: -0.2 }))      // tea tables: the back row, and the front row that is kept for the dead
  };
  const at3 = id => { const [x, y, z] = PLACES[id].at; return { x, y, z }; }, spots = (k, wide) => TASKS[k].on.filter(id => OPEN.includes(PLACES[id].region) && (wide || !distant(PLACES[id].region))), regionOf = p => OPEN.find(k => { const b = REGIONS[k].box; return p.x >= b[0] && p.x <= b[2] && p.y >= b[1] && p.y <= b[3]; }) || OPEN[0];
  /* How hard a night is: 0 for a group that is new to it. need: how many errands the friends must finish */
  const LEVELS = [{ ms: 330000, need: { 2: 2, 3: 4, 4: 6 }, ghost: 0.75, harm: 1.5 }, { ms: 300000, need: { 2: 3, 3: 5, 4: 8 }, ghost: 1, harm: 1 }, { ms: 290000, need: { 2: 4, 3: 6, 4: 10 }, ghost: 1.2, harm: 0.9 }];
  /* tale: how long the opening film may last (tale.js), on the first night and on the later ones. It shows the way in through the gate, so the search begins right after it. 0: there is no film, and everybody meets at the gate first. */
  const NIGHT = { tale: [FILM.long, FILM.short, FILM.short], work: 5000, pool: 9, breaks: { 2: 1, 3: 2, 4: 2 }, light: 3.6, raised: 5.2, sight: 14, gather: 30000, count: 10000, relight: 45000, wind: [60000, 95000] };
  /* The ghost: it comes for whoever is most alone, and walks only while nobody looks at it. A look holds it for a few seconds; then it is gone, and comes from somewhere else. */
  const HUNT = { first: 20000, speed: { 2: 0.9, 3: 1.4, 4: 2.2 }, reach: 1.25, touch: 300, grace: 1500, still: 4500, longer: 900, kept: 9000, stare: 1800, held: 5000, back: 3500, door: 6000, caught: 16000, sent: 25000, sight: 15, half: 0.44, darkSight: 4 };
  /* Changing sides. after: nobody changes sides in the last seconds. two: with two players it wears off. safe: whoever was won back is left alone for a while. */
  const TURN = { last: 30000, two: 45000, safe: 40000, point: 4000, aim: 0.24, far: 7, farTwo: 2.4, again: 12000, wrong: 15000, saved: 20000 };
  /* What the haunted can do, how long they wait before the next one, and what it costs the others. */
  const HARM = { blow: 35000, blowReach: 2.6, wipe: 60000, call: 65000, calls: 8000, lies: 3, lie: 15000, noise: 3500, burn: 40000, ash: 60000, prints: 15000, green: 2200, cut: 45000, scent: 5 }, STOKE = 15000;
  /* Asking for help: how long the place stays on everybody's map, and how long before the same person can ask again. */
  const HELP = { ms: 20000, again: 25000 };
  /* A start of fright: whoever jumps or shakes the phone is heard, and the ghost comes to them at once. It is a trial, not a sentence: it still listens first, and whoever holds still is passed by. ms: how long it keeps looking for them; again: before the same person is heard again; near, speed: it begins closer than usual and runs */
  const FLINCH = { ms: 14000, again: 40000, near: 4, speed: 3.4 };
  /* The rooms beyond the courtyard. A phone says "far" once it has loaded them, and when all have, the way there opens for everybody at the same moment (s.wide). kinds: how many of their errands join tonight's; ms: more time for the longer ways; home: and to get back to the gate; late: with less than this left nobody is sent there any more */
  const WIDE = { kinds: 4, ms: 60000, home: 25000, late: 110000 };
  const REACH = 2.0, HOLD_MS = 2600;

  const fail = msg => { throw new Error(msg); };
  const range = n => Array.from({ length: n }, (_, i) => i), pick = (a, rng) => a[Math.floor(rng() * a.length)], dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const near = (a, b, r) => !!a && !!b && dist(a, b) <= r, inside = (p, r) => !!p && p.x >= r.x0 && p.x <= r.x1 && p.y >= r.y0 && p.y <= r.y1;
  const turnTo = (p, q) => { const t = Math.atan2(q.x - p.x, q.y - p.y) - p.a; return Math.abs(Math.atan2(Math.sin(t), Math.cos(t))); };            // how far p would have to turn to look at q
  const here = s => range(s.n).filter(i => !s.away[i]), lit = s => here(s).filter(i => !s.out[i]);

  /* ---------------------------------------------------------------- a new night */
  function newGame(config, rng) {
    const n = Math.max(2, Math.min(4, (config && config.players) | 0 || 2)), given = (config && config.names) || [], o = (config && config.options) || {}, zero = () => Array(n).fill(0), no = () => Array(n).fill(false);
    const s = {                                                                       // outfits: what each of them wears tonight (outfits.js). It is all the others know of them before the end
      n, names: range(n).map(i => (given[i] && String(given[i]).trim()) || "Player " + (i + 1)), options: { scares: o.scares === "soft" ? "soft" : "full", level: [0, 1, 2].includes(+o.level) ? +o.level : 0 }, phase: "book", outfits: WEAR.deal(n, rng), clock: 0, seed: Math.floor(rng() * 1e9),                       // seed: what lies about the house tonight, the same on every phone (scares.js)
      signed: no(), skipped: no(), away: no(), out: no(), wears: range(n).map(i => pick(range(n).filter(j => j !== i), rng)),                                // wears: whom the ghost looks like, on each phone
      pool: draw(rng), far: no(), wide: false, broken: [], opened: [], signs: [], done: [], count: 0, next: 1, need: 0, began: 0, ends: 0, stoked: no(), asks: Array(n).fill(null), flinch: null, calm: zero(),
      haunted: no(), until: 0, safe: zero(), ever: no(), ready: { blow: 0, wipe: 0, call: 0, lie: 0 }, lies: 0, burnt: false, ash: zero(), cut: zero(), angry: null, prints: null, judged: 0,
      sniff: null, held: zero(), fright: zero(), visits: 0, passes: 0, sent: 0, left: no(), story: [], result: null,
      tally: { relit: zero(), signs: zero(), saved: zero(), harm: zero() }
    };
    s.need = LEVELS[s.options.level].need[n]; if (n > 2 && s.wears.every(w => w === s.wears[0] || w === s.wears[s.wears[0]])) s.wears[s.wears[0]] = pick(range(n).filter(j => j !== s.wears[0]), rng);
    return s;
  }
  /* Which errands there are tonight. Always more than can be shattered and more than there are players, so that everybody can always be given another one. */
  function shuffle(a, rng) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const draw = rng => shuffle(KINDS.filter(k => spots(k).length), rng).slice(0, NIGHT.pool), drawFar = rng => shuffle(KINDS.filter(k => !spots(k).length && spots(k, true).length), rng).slice(0, WIDE.kinds);
  /* Every phone has the far rooms: their errands join tonight's, and the night gets longer. */
  function widen(s, events, rng) { const a = here(s); if (s.wide || !a.length || !["book", "tale", "gate", "search"].includes(s.phase) || !a.every(i => s.far[i])) return; s.wide = true; s.pool = s.pool.concat(drawFar(rng)); if (s.phase === "search") s.ends += WIDE.ms; events.push({ type: "wide" }); }
  /* The next errand of a player: another thing, a good way off, where nothing else is painted. */
  const sign = (s, who, task, place, more) => { const z = Object.assign({ id: s.next++, who, task, place }, at3(place), { step: 0, hits: 0 }, more); s.signs.push(z); return z; };
  function newSign(s, who, rng, from) {
    const wide = s.wide && s.ends - s.clock > WIDE.late, list = strict => s.pool.filter(k => !s.broken.includes(k) && !s.signs.some(z => z.task === k && !z.lie) && !(strict && from && from.task === k)).map(k => [k, spots(k, wide).filter(id => !s.signs.some(z => z.place === id) && !(TASKS[k].steps[0] === "open" && s.opened.includes(id)) && !(strict && s.done.some(z => z.place === id)))]).filter(x => x[1].length);
    let l = list(true); if (!l.length) { s.opened = []; l = list(false); } const far = !from ? l : l.map(([k, a]) => [k, a.filter(id => dist(at3(id), from) > 6)]).filter(x => x[1].length), [k, a] = pick(far.length ? far : l, rng), place = pick(a, rng); s.done = s.done.filter(z => z.place !== place); sign(s, who, k, place);
  }
  /* A sign has been done. Nothing is counted for the haunted, and careful friends may notice. */
  function mark(s, z, events, rng) {
    s.signs = s.signs.filter(q => q !== z); if (z.lie) { s.angry = { x: z.x, y: z.y, until: s.clock + 6000 }; events.push({ type: "lured", seat: z.who, x: z.x, y: z.y }); return; }
    newSign(s, z.who, rng, z); if (!s.haunted[z.who]) { s.count++; tell(s, "did", z.who, null, z.task); s.tally.signs[z.who]++; s.done.push({ id: z.id, task: z.task, place: z.place, x: z.x, y: z.y, z: z.z, who: z.who }); } events.push({ type: "mark", seat: z.who, x: z.x, y: z.y }); settle(s, events, rng);
  }
  /* Something that somebody needed is gone for good. The house wants one more sign in its place, and whoever had the errand gets another one. It hurts, and cannot decide a night by itself: NIGHT.breaks is the most in one night. */
  function lost(s, z, rng) { s.signs = s.signs.filter(q => q !== z); if (!s.haunted[z.who]) s.need++; newSign(s, z.who, rng, z); }
  const verb = z => TASKS[z.task].steps[z.step], fragile = z => TASKS[z.task].breaks && z.step > 0 && !z.lie, secret = (s, z) => TASKS[z.task].breaks && z.step === 0 && !z.lie && !z.bust && !s.opened.includes(z.place), slow = (s, ms) => Math.round(ms * LEVELS[s.options.level].harm);
  /* What really happened, for the end of the night: k, whose, when, by whom, which errand, and where they stood */
  const tell = (s, k, seat, by, task) => { s.story.push(Object.assign({ k, seat, t: Math.max(0, s.clock - s.began) }, by === undefined || by === null ? {} : { by }, task ? { task } : {})); if (s.story.length > 120) s.story.shift(); };

  /* ---------------------------------------------------------------- what can happen */
  function darken(s, q, events, dir) { if (s.out[q]) return; s.out[q] = true; if (s.sniff && s.sniff.seat === q) s.sniff = null; events.push({ type: "lanternOut", seat: q, dir: dir === undefined ? null : Math.round(dir * 100) / 100 }); }
  function free(s, q) { s.haunted[q] = false; s.until = 0; s.angry = null; }
  function finish(s, won, why, events) { s.phase = "over"; s.sniff = null; s.result = { won, why, haunted: range(s.n).filter(i => s.haunted[i]), left: range(s.n).filter(i => s.left[i]) }; events.push({ type: "over" }); }
  function search(s, events, rng) { s.phase = "search"; s.began = s.clock; s.ends = s.clock + LEVELS[s.options.level].ms + (s.wide ? WIDE.ms : 0); here(s).forEach(i => newSign(s, i, rng)); events.push({ type: "phase", phase: "search" }); }
  function settle(s, events, rng) {                                               // after anything that may have completed a step
    const a = here(s); if (!a.length || s.phase === "over") return; if (s.sniff && (s.phase !== "search" || !a.includes(s.sniff.seat) || s.out[s.sniff.seat])) s.sniff = null;
    if (s.phase === "book" && a.every(i => s.signed[i])) { const film = NIGHT.tale ? NIGHT.tale[s.options.level] : 0; s.phase = film ? "tale" : "gate"; s.began = s.clock; s.ends = s.clock + film; events.push({ type: "phase", phase: s.phase }); }
    if (s.phase === "tale" && a.every(i => s.skipped[i])) search(s, events, rng);
    if (s.phase !== "search") return;
    if (s.count >= s.need) { s.phase = "home"; s.ends = s.clock + NIGHT.gather + (s.wide ? WIDE.home : 0); s.out.fill(false); s.signs = []; s.asks.fill(null); s.sniff = s.angry = null; if (a.length === 2) s.haunted.fill(false); events.push({ type: "phase", phase: "home" }); return; }
    if (a.every(i => s.out[i])) { tell(s, "dark", null); finish(s, false, "dark", events); }
  }
  /* The ghost has touched somebody. Their lantern dies, and unless somebody is haunted already, so do their good intentions. Only their own phone says so. */
  function taken(s, q, events, rng) {
    s.visits++; s.sniff = null; s.fright[q]++; s.ever[q] = true; const other = here(s).some(i => s.haunted[i]); darken(s, q, events);
    if (other && here(s).length === 2) { tell(s, "caught", q); return finish(s, false, "both", events); }
    if (other || s.clock > s.ends - TURN.last || here(s).length < 2) { tell(s, "touched", q); return settle(s, events, rng); }
    s.haunted[q] = true; s.until = here(s).length === 2 ? s.clock + TURN.two : 0; s.lies = HARM.lies; const w = () => s.clock + 12000 + Math.floor(rng() * 10000); s.ready = { blow: w(), wipe: w(), call: w(), lie: w() }; tell(s, "caught", q); settle(s, events, rng);
  }

  function act(state, p, action, rng) {
    if (!action || typeof action.type !== "string") fail("Choose a valid action.");
    if (state.phase === "over") fail("The night is already over.");
    const s = JSON.parse(JSON.stringify(state)), events = [], t = action.type, at = Array.isArray(action.at) ? action.at : [], done = () => { for (const x of s.story) if (x.x === undefined) { const q = at[x.by === undefined ? x.seat : x.by]; x.x = q ? Math.round(q.x * 10) / 10 : null; x.y = q ? Math.round(q.y * 10) / 10 : null; } return { state: s, events }; }; if (action.clock > s.clock) s.clock = action.clock;
    if (p === null) {                                                             // the house itself: time, or something that happened because people stood somewhere
      const q = action.target, who = here(s).includes(q);
      if (t === "told" && s.phase === "tale") search(s, events, rng);
      else if (t === "doorOpens" && s.phase === "gate") { events.push({ type: "doorOpens" }); search(s, events, rng); }
      else if (t === "time" && s.phase === "search") { tell(s, "burnt", null); finish(s, false, "time", events); }
      else if (t === "gather" && s.phase === "home") {                            // whoever did not come to the gate stays in the house
        here(s).forEach(i => { s.left[i] = !!action.late && !inside(at[i], PLACE.doorstep); }); const a = here(s).filter(i => !s.left[i]); if (a.length > 2) { s.phase = "count"; s.ends = s.clock + NIGHT.count; events.push({ type: "phase", phase: "count" }); } else finish(s, a.length > 0 && !a.some(i => s.haunted[i]), a.length ? "home" : "time", events);
      } else if (t === "out" && s.phase === "count") {                            // the most lanterns on somebody: they stay behind. As many on two people: both stay
        const c = Array(s.n).fill(0); (action.aims || []).forEach((q, i) => { if (Number.isInteger(q) && q !== i && here(s).includes(q) && !s.left[q]) { c[q]++; tell(s, "points", q, i); } }); const m = Math.max(...c); if (m) c.forEach((k, i) => { if (k === m) { s.left[i] = true; tell(s, "stays", i); } });
        const out = here(s).filter(i => !s.left[i]), bad = out.some(i => s.haunted[i]); finish(s, out.length > 0 && !bad, bad ? "many" : out.length ? "home" : "time", events);
      } else if (s.phase !== "search") fail("Nothing happens.");
      /* It has come within arm's reach and listens. Whoever keeps still is passed by; whoever walks, turns, lifts a lantern or trembles is touched. */
      else if (t === "sniff" && !s.sniff && who && !s.out[q] && !s.haunted[q]) { s.flinch = null; s.sniff = { seat: q, ms: HUNT.still + HUNT.longer * Math.min(3, s.held[q]) }; events.push({ type: "hush" }); }
      else if (t === "passed" && s.sniff) { s.held[s.sniff.seat]++; s.sniff = null; s.passes++; events.push({ type: "hush" }); }
      else if (t === "taken" && who && !s.out[q] && !s.haunted[q]) taken(s, q, events, rng);
      else if (t === "mark") { const z = s.signs.find(z => z.id === action.id); if (!z) fail("Nothing happens."); mark(s, z, events, rng);
      } else if (t === "point" && who) {                                          // held out at one of us for long enough: it leaves them, or an innocent friend stands in the dark
        s.judged = s.clock; const by = (action.by || []).filter(i => here(s).includes(i) && i !== q);
        if (s.haunted[q]) { free(s, q); s.safe[q] = s.clock + TURN.safe; s.ends += TURN.saved; by.forEach(i => { s.tally.saved[i]++; }); tell(s, "saved", q, by[0]); events.push({ type: "saved", seat: q }); } else { s.ends -= TURN.wrong; tell(s, "wrong", q, by[0]); events.push({ type: "wrong", seat: q }); darken(s, q, events); settle(s, events, rng); }
      } else if (t === "send") { s.sent++; s.sniff = s.flinch = null; const w = here(s); s.wears = range(s.n).map(i => { const o = w.filter(j => j !== i); return o.length ? pick(o, rng) : s.wears[i]; }); events.push({ type: "sent" }); }      // held out at the ghost: it goes, and comes back with another face
      else if (t === "wind") { const a = lit(s); if (a.length > 1 && !(a.length === 2 && here(s).length === 2 && s.haunted.some(Boolean))) { const i = pick(a, rng); if (rng() < 0.6) s.fright[i]++; tell(s, "wind", i); darken(s, i, events, rng() * 6.28); } }      // now and then it is only the wind, with the same fright, so that a scream proves nothing
      else if (t === "glow" && who && s.out[q]) { s.out[q] = false; events.push({ type: "relit", seat: q, by: null }); }
      else if (t === "wears off" && s.until) { const i = s.haunted.indexOf(true); if (i >= 0) { free(s, i); s.safe[i] = s.clock + TURN.safe; tell(s, "free", i); } s.until = 0; events.push({ type: "hush" }); }
      else fail("Nothing happens.");
      return done();
    }
    if (!Number.isInteger(p) || p < 0 || p >= s.n) fail("Unknown player.");
    if (t === "away") {
      if (!s.away[p]) { s.away[p] = true; if (s.haunted[p]) free(s, p); s.signs = s.signs.filter(z => z.who !== p); s.asks[p] = null; events.push({ type: "away", seat: p }); if (here(s).length && here(s).every(i => s.out[i])) s.out.fill(false); widen(s, events, rng); settle(s, events, rng); }
      return done();
    }
    if (s.away[p]) { s.away[p] = false; s.signed[p] = s.skipped[p] = true; s.out[p] = false; if (s.phase === "search") newSign(s, p, rng); events.push({ type: "back", seat: p }); } if (t === "back") return done();
    if (t === "far") { if (!s.far[p]) { s.far[p] = true; widen(s, events, rng); } return done(); }
    if (t === "sign") { if (s.phase !== "book") fail("The guest book is closed."); if (!s.signed[p]) { s.signed[p] = true; events.push({ type: "signed", seat: p }); settle(s, events, rng); } return done(); }
    if (t === "skip") { if (s.phase === "tale" && !s.skipped[p]) { s.skipped[p] = true; events.push({ type: "skipped", seat: p }); settle(s, events, rng); } return done(); }      // when everybody has skipped the film, it is over

    if (s.phase !== "search") fail("Not now."); const q = action.target, me = at[p], ghostly = () => { if (!s.haunted[p]) fail("You would never do that."); }, wait = k => { if (s.clock < s.ready[k]) fail("Not yet."); };
    if (t === "relight") {
      if (!Number.isInteger(q) || q < 0 || q >= s.n || q === p) fail("Choose a friend whose lantern is out.");
      if (!s.out[q]) fail("Their lantern is burning."); if (s.out[p]) fail("Your own lantern is out. A friend has to come to you."); if (!near(me, at[q], REACH)) fail("Walk closer to them first.");
      s.out[q] = false; tell(s, "relit", q, p); s.tally.relit[p]++; events.push({ type: "relit", seat: q, by: p });
    } else if (t === "touch") {                                                   // strike the drum, knock at a door, open a closet
      const id = action.place, P = PLACES[id]; if (!P || !near(me, at3(id), P.r)) fail("Walk up to it first."); if (s.out[p]) fail("Your own lantern is out. A friend has to come to you.");
      const z = s.signs.find(z => z.place === id && (z.who === p || verb(z) === "open")), noise = () => { if (!(s.angry && s.angry.until > s.clock + HARM.noise)) s.angry = { x: P.at[0], y: P.at[1], until: s.clock + HARM.noise }; };
      if (P.closet && !s.opened.includes(id)) { s.opened.push(id); const found = z && verb(z) === "open", bust = !!found && !!z.bust; if (bust) lost(s, z, rng); else if (found) z.step++; else noise(); events.push({ type: "opened", place: id, found: !!found && !bust, bust, seat: p }); if (bust) events.push({ type: "lost", seat: z.who, task: z.task }); }      // an empty closet creaks, and the ghost hears it
      else { if (!z || z.who !== p || verb(z) !== "strike" || !shown(s, at, z)) fail("Nothing here needs you."); z.hits++; if (TASKS[z.task].loud) noise(); events.push({ type: "strike", seat: p, task: z.task, x: z.x, y: z.y }); if (z.hits >= TASKS[z.task].n) mark(s, z, events, rng); }
    } else if (t === "flinch") {                                                  // not an error when it does not count: a phone cannot know, and must not learn it from the answer
      if (s.haunted[p] || s.out[p] || s.sniff || s.clock < s.calm[p] || s.flinch && s.flinch.until > s.clock) return done(); s.calm[p] = s.clock + FLINCH.again; s.flinch = { seat: p, until: s.clock + FLINCH.ms }; events.push({ type: "hush" });
    } else if (t === "ask") {                                                     // ask for help: everybody sees the spot on the map, the haunted too, and the haunted may ask as well. Also without a light. It is the place where the button was pressed, never where somebody walks: a friend who is on no map would be the ghost
      if (!me) fail("Walk somewhere first."); if (s.asks[p] && s.clock < s.asks[p].again) fail("Not yet."); s.asks[p] = { x: Math.round(me.x * 10) / 10, y: Math.round(me.y * 10) / 10, until: s.clock + HELP.ms, again: s.clock + HELP.again }; events.push({ type: "asked", seat: p, x: s.asks[p].x, y: s.asks[p].y });
    } else if (t === "stoke") {                                                   // once a night everybody may give the others a little more time. It also means that anybody may kneel here
      if (!near(me, PLACE.burner, PLACE.burner.r)) fail("Walk up to the incense first."); if (s.stoked[p]) fail("You have already lit your stick."); s.stoked[p] = true; s.ends += STOKE; events.push({ type: "stoke", seat: p });
    } else if (t === "blow") {
      ghostly(); wait("blow"); if (!here(s).includes(q) || q === p || s.out[q]) fail("Choose a friend whose lantern burns."); if (!near(me, at[q], HARM.blowReach)) fail("Walk closer to them first."); if (turnTo(at[q], me) < 1.2) fail("They would see you.");
      s.ready.blow = s.clock + slow(s, HARM.blow); s.tally.harm[p]++; s.fright[q]++; tell(s, "blow", q, p); darken(s, q, events, Math.atan2(at[q].x - me.x, at[q].y - me.y)); settle(s, events, rng);                          // the smoke drifts away from whoever breathed
    } else if (t === "wipe") {
      /* Three things, whichever is at hand: shatter what a friend has just found (everybody hears it), wipe out a finished sign, or get to a hidden thing first and break it where it lies.
         That last one is quiet: nobody knows until somebody opens the closet and finds the splinters. But wet feet lead away from it, and the lantern of whoever did it is smeared with blood for a while. */
      ghostly(); wait("wipe"); const left = s.broken.length < NIGHT.breaks[s.n], close = z => near(me, z, PLACES[z.place].r), z = left ? s.signs.find(z => fragile(z) && close(z)) : null, i = s.done.findIndex(close), first = left && !z ? s.signs.find(z => secret(s, z) && z.who !== p && close(z)) : null, leave = () => { s.ready.wipe = s.clock + slow(s, HARM.wipe); s.tally.harm[p]++; s.prints = { seat: p, t: s.clock, until: s.clock + HARM.prints }; };
      if (z || first) { const b = z || first; s.broken.push(b.task); s.cut[p] = s.clock + HARM.cut; leave(); tell(s, "break", b.who, p, b.task); if (z) { lost(s, z, rng); events.push({ type: "shattered", seat: z.who, x: z.x, y: z.y, task: z.task }); } else { first.bust = true; events.push({ type: "crack", x: first.x, y: first.y }); } }
      else { if (i < 0) fail("Walk up to a finished sign first."); const z = s.done.splice(i, 1)[0]; s.count = Math.max(0, s.count - 1); leave(); tell(s, "wipe", p); events.push({ type: "wiped", x: z.x, y: z.y }); }
    } else if (t === "call") {
      ghostly(); wait("call"); if (!me) fail("Walk somewhere first."); s.ready.call = s.clock + slow(s, HARM.call); s.tally.harm[p]++; s.angry = { x: me.x, y: me.y, until: s.clock + HARM.calls }; tell(s, "call", p); events.push({ type: "green", seat: p });
    } else if (t === "lie") {
      ghostly(); wait("lie"); if (!s.lies) fail("There is no paint left."); const o = here(s).filter(i => i !== p), wants = i => (s.signs.find(z => z.who === i && !z.lie) || {}).task;
      let put = null; for (const k of KINDS) for (const id of spots(k, s.wide)) if (TASKS[k].steps[0] !== "open" && near(me, at3(id), PLACES[id].r) && !s.signs.concat(s.done).some(z => z.place === id)) { const w = o.find(i => wants(i) === k), c = { k, id, w, d: dist(me, at3(id)) - (w === undefined ? 0 : 9) }; if (!put || c.d < put.d) put = c; } if (!put) fail("Not here.");      // best on a thing that a friend is looking for
      const who = put.w === undefined ? pick(o, rng) : put.w; s.lies--; s.ready.lie = s.clock + slow(s, HARM.lie); s.tally.harm[p]++; sign(s, who, put.k, put.id, { lie: true }); tell(s, "lie", who, p, put.k); events.push({ type: "hush" });
    } else if (t === "burn") {
      ghostly(); if (s.burnt) fail("Only once a night."); if (!near(me, PLACE.burner, PLACE.burner.r)) fail("Walk up to the incense first.");
      s.burnt = true; s.ends -= HARM.burn; s.ash[p] = s.clock + HARM.ash; s.tally.harm[p]++; tell(s, "burn", p); events.push({ type: "burn" });
    } else fail("Unknown action: " + t);
    return done();
  }

  /* ---------------------------------------------------------------- what each phone may know */
  function copyAs(s, p) { const w = s.wears[p]; if (!s.away[w]) return w; const o = here(s).filter(i => i !== p); return o.length ? o[0] : w; }                      // whom the ghost looks like on phone p
  function view(s, p) {
    const seat = Number.isInteger(p) && p >= 0 && p < s.n, evil = seat && s.haunted[p] && s.phase !== "over";
    return {
      n: s.n, names: s.names.slice(), options: Object.assign({}, s.options), phase: s.phase, me: seat ? p : null, guests: s.n + 1, signed: s.signed.slice(), skipped: s.skipped.slice(), away: s.away.slice(), out: s.out.slice(),
      outfits: s.outfits.slice(), hunting: s.phase === "search", seed: s.seed, pool: s.pool.slice(), wide: s.wide, began: s.began, ends: s.ends, count: s.count, need: s.need, done: s.done.map(z => Object.assign({}, z)), errand: seat && s.phase === "search" ? s.signs.filter(z => z.who === p && !z.lie).map(z => ({ task: z.task, step: z.step }))[0] || null : null, opened: s.opened.slice(), props: s.signs.filter(z => z.step > 0 && TASKS[z.task].prop).map(z => ({ id: z.id, prop: TASKS[z.task].prop, x: z.x, y: z.y, place: z.place })), level: s.options.level, ash: s.ash.slice(), cut: s.cut.slice(), asks: s.asks.map(a => a && Object.assign({}, a)), breaks: evil ? NIGHT.breaks[s.n] - s.broken.length : 0, left: s.left.slice(),
      copyAs: seat ? copyAs(s, p) : null, sniff: seat && s.sniff && s.sniff.seat === p ? s.sniff.ms : 0, fright: seat ? s.fright[p] : 0, flinch: seat && s.flinch && s.flinch.seat === p ? s.flinch.until : 0, stoked: seat ? s.stoked[p] : true,
      haunted: evil, until: evil ? s.until : 0, ready: evil ? Object.assign({}, s.ready) : null, lies: evil ? s.lies : 0, burnt: evil ? s.burnt : false,
      result: s.result ? Object.assign({ wears: s.wears.slice(), ever: s.ever.slice(), story: s.story.map(x => Object.assign({}, x)) }, JSON.parse(JSON.stringify(s.result))) : null
    };
  }
  function actions(s, p) { return s.phase === "book" && Number.isInteger(p) && p >= 0 && p < s.n && !s.signed[p] ? [{ type: "sign" }] : []; }

  /* ---------------------------------------------------------------- where people stand (called by server/where.js, never by a page)
     world = { t: ms, pos: [{ x, y, a, r, h?, s? } | null], trail: [[{ t, x, y }]], g: the ghost or null, mem: {} }. pos is null for a phone that is not connected.
     trail holds only steps: a point is added when somebody has moved, so every point is ground a person really walked on. */

  /* ---- signs: a lantern shows every hidden sign near it, except those of whoever carries it. The lantern of the haunted shows nothing but lies. */
  const reach = p => (p.r ? NIGHT.raised : NIGHT.light);
  function shown(s, pos, z) { const alone = here(s).length < 2; return here(s).some(q => (q !== z.who || alone) && !s.out[q] && (!s.haunted[q] || z.lie) && pos[q] && dist(pos[q], z) < reach(pos[q])); }
  function doing(s, world, z) {
    const p = world.pos[z.who], tr = world.trail[z.who], v = verb(z); if (!p || v === "strike" || v === "open" || dist(p, z) > PLACES[z.place].r || s.out[z.who] || s.sniff && s.sniff.seat === z.who) return false; const a = turnTo(p, z);
    return v === "still" ? world.t - (tr.length ? tr[tr.length - 1].t : 0) > 450 : v === "raise" ? !!p.r && a < 0.6 : v === "back" ? a > 2.3 : !p.r && a < 0.35;
  }
  function works(s, world, dt) {
    const mem = world.mem, w = mem.work || (mem.work = {}), ids = new Set(s.signs.map(z => z.id)); Object.keys(w).forEach(k => { if (!ids.has(+k)) delete w[k]; }); mem.seen = s.signs.filter(z => shown(s, world.pos, z)); let full = null;
    for (const z of s.signs) { const on = mem.seen.includes(z) && doing(s, world, z); w[z.id] = Math.max(0, (w[z.id] || 0) + (on ? dt : -dt * 0.4)); if (w[z.id] >= NIGHT.work && !full) full = z; }
    return full;
  }
  /* ---- lanterns held out at somebody. Whoever stands nearest to the middle of the light is meant. */
  function aims(s, world, far, ghost) {
    return range(s.n).map(i => { const p = world.pos[i]; if (s.away[i] || s.out[i] || !p || !p.r) return null; let best = null, b = 1; const look = (q, k) => { const d = dist(p, q), a = turnTo(p, q) / (TURN.aim + 0.3 / Math.max(d, 0.6)); if (d < far && a < b) { b = a; best = k; } };      // nearer people are wider
      here(s).forEach(j => { if (j !== i && !s.left[j] && world.pos[j]) look(world.pos[j], j); }); if (ghost && world.g) look(world.g, "ghost"); return best; });
  }
  function judge(s, world, dt) {
    const mem = world.mem, two = here(s).length === 2, a = aims(s, world, two ? TURN.farTwo : TURN.far, true), need = two ? 1 : 2, h = mem.point || (mem.point = {}); mem.aims = a; let full = null;
    for (const k of here(s).concat("ghost")) { const by = range(s.n).filter(i => a[i] === k), on = by.length >= need && (k === "ghost" || world.t - s.judged > TURN.again); h[k] = Math.max(0, (h[k] || 0) + (on ? dt : -1.5 * dt)); if (h[k] >= TURN.point && !full) { full = k === "ghost" ? { type: "send" } : { type: "point", target: k, by }; h[k] = 0; } }
    return full;
  }
  /* ---- the ghost */
  /* The wings are rooms of their own: from the yard you cannot see into them, from the stage you can, when you are near. */
  const NOOK = ["drums", "strings", "behind"], room = p => (p.x > 30.2 ? (p.x > 44.2 ? "behind" : p.x > 38.2 ? "altar" : "court2") : p.y > 4.2 && p.x < -4.2 ? "drums" : p.y > 4.2 && p.x > 4.2 ? "strings" : p.y > 4.6 ? "deck" : "yard");
  function sees(q, dark, x, y) {
    const d = Math.hypot(x - q.x, y - q.y); if (d > (dark ? HUNT.darkSight : HUNT.sight) || regionOf(q) !== regionOf({ x, y })) return false; const a = room(q), b = room({ x, y });
    if (a !== b && (NOOK.includes(a) || NOOK.includes(b)) && d > (a === "deck" || b === "deck" ? 7 : 3)) return false; if (a !== b && a !== "behind" && b !== "behind" && (a === "altar" || b === "altar")) { const k = (38.2 - q.x) / (x - q.x), at = q.y + (y - q.y) * k; if (at < 1.15 || at > 2.45) return false; }      // from the forecourt one sees into the Ancestral Hall through its open door only
    return turnTo(q, { x, y }) < (q.h || HUNT.half) + 0.05 + (d < 1.5 ? 0.3 : 0);
  }
  function copy(s, world, dt, rng) {
    if (s.phase !== "search") return null; const mem = world.mem, alive = here(s).filter(i => world.pos[i]), prey = alive.filter(i => !s.out[i] && !s.haunted[i] && s.safe[i] < world.t);
    if (mem.windAt === undefined || mem.blew) { mem.blew = false; mem.windAt = world.t + NIGHT.wind[0] + (NIGHT.wind[1] - NIGHT.wind[0]) * rng(); }
    const h = mem.hunt || (mem.hunt = { rest: world.t + HUNT.first, visits: s.visits, passes: s.passes, sent: s.sent, calm: 0, on: false }), leave = ms => { h.rest = world.t + ms; h.on = false; h.held = h.touch = 0; };
    if (h.sent !== s.sent) { h.sent = s.sent; leave(HUNT.sent); } if (h.passes !== s.passes) { h.passes = s.passes; leave(HUNT.kept); } if (h.visits !== s.visits) { h.visits = s.visits; h.calm = 0; leave(HUNT.caught); }
    const angry = s.angry && s.angry.until > world.t ? s.angry : null; if (angry && h.anger !== angry.until) { h.anger = angry.until; h.rest = Math.min(h.rest, world.t); }
    const fl = s.flinch && s.flinch.until > world.t && prey.includes(s.flinch.seat) && !s.sniff ? s.flinch : null; if (fl) h.rest = Math.min(h.rest, world.t);
    if (!s.sniff) h.sn = null; if (world.t < h.rest || !prey.length) { h.touch = 0; if (s.sniff) h.verdict = { type: "passed" }; return null; }
    const P = i => world.pos[i], eyes = alive.filter(i => !s.haunted[i]), seen = (x, y) => eyes.some(i => sees(P(i), s.out[i], x, y));      // the eyes of the haunted do not hold it
    // it wants whoever is furthest from the others; a raised lantern draws it, and so does a call
    if (h.prey == null || !prey.includes(h.prey) || world.t > h.until || angry) { const lonely = i => (angry ? -dist(P(i), angry) : Math.min(12, ...alive.filter(j => j !== i).map(j => dist(P(i), P(j)))) + (P(i).r ? 4 : 0) + rng()); h.prey = prey.slice().sort((a, b) => lonely(b) - lonely(a))[0]; h.until = world.t + 15000; }
    if (fl) { h.prey = fl.seat; h.until = world.t + 15000; }
    const to = P(h.prey); let g = h.on && world.g ? Object.assign({}, world.g) : null; if (fl && h.fl !== fl.until) { h.fl = fl.until; if (g && (regionOf(g) !== regionOf(to) || dist(g, to) > 8) && !seen(g.x, g.y)) g = null; }      // too far off: it begins again nearby, once
    if (!g) {                                                                     // it begins where nobody can see it: on ground somebody has walked on, or in a corner
      const spots = world.trail[h.prey].concat(REGIONS[regionOf(to)].hides.map(xy)).filter(q => q.y > PLACE.gateY && regionOf(q) === regionOf(to) && LAND.free(regionOf(q), q.x, q.y) && alive.every(i => dist(q, P(i)) > (fl ? FLINCH.near : 6)) && !seen(q.x, q.y)); if (!spots.length) return null;
      const q = spots.sort((a, b) => dist(a, to) - dist(b, to))[0]; g = { x: q.x, y: q.y, a: 0 }; h.on = true; h.touch = h.held = 0;
    }
    if (regionOf(g) !== regionOf(to) && !s.sniff) { leave(HUNT.door); return null; }                // it goes through the house to where its prey is
    if (s.sniff) {                                                                // beside somebody: it waits for a movement, unless a friend stares it away
      const q = s.sniff.seat, me = P(q), n = h.sn || (h.sn = { t: world.t, stare: 0, at: null }), age = world.t - n.t; if (!me || !prey.includes(q)) { h.verdict = { type: "passed" }; return lift(s, world, g); }
      n.stare = eyes.some(i => i !== q && sees(P(i), s.out[i], g.x, g.y)) ? n.stare + dt : 0; g.a = Math.atan2(me.x - g.x, me.y - g.y);
      if (age >= HUNT.grace && !n.at) n.at = { x: me.x, y: me.y, a: me.a }; const turn = n.at ? Math.abs(Math.atan2(Math.sin(me.a - n.at.a), Math.cos(me.a - n.at.a))) : 0;
      if (n.at && (dist(me, n.at) > 0.25 || turn > 0.3 || me.r || me.s)) h.verdict = { type: "taken", target: q }; else if (n.stare > HUNT.stare || age > HUNT.grace + s.sniff.ms) h.verdict = { type: "passed" };
      return lift(s, world, g);
    }
    h.calm += dt; const watched = seen(g.x, g.y); if (watched) { h.held = (h.held || 0) + dt; if (h.held > HUNT.held) { leave(HUNT.back); return null; } }
    else {                                                                        // the longer it has caught nobody, the bolder it gets; while somebody works for it, it takes its time
      const v = fl ? FLINCH.speed : HUNT.speed[s.n] * LEVELS[s.options.level].ghost * (s.haunted.some(Boolean) ? 0.7 : 1) * Math.min(1.8, 0.8 + 0.3 * h.calm / 15000) * (angry ? 1.7 : 1); let go = Math.min(3.4, v) * dt / 1000, tr = world.trail[h.prey], k = 0;
      while (go > 0 && dist(g, to) > HUNT.reach * 0.75 && k++ < 40) {             // the newest footstep within one stride is a short cut; far from every footstep it takes the shortest way. It never walks through a table or a pillar
        let q = null; for (let i = tr.length - 1; i >= 0 && !q; i--) { const d = dist(tr[i], g); if (d < 1.1 && d > 0.02 && !(h.last >= tr[i].t)) q = tr[i]; } if (dist(g, to) < 1.4 || !q) q = to; else h.last = q.t;
        const own = q === to; q = LAND.toward(regionOf(g), g, q); const d = q ? dist(g, q) : 0; if (d < 1e-6) { if (own) break; continue; } const step = Math.min(go, d), x = g.x + (q.x - g.x) * step / d, y = g.y + (q.y - g.y) * step / d; if (seen(x, y)) break; g.a = Math.atan2(q.x - g.x, q.y - g.y); g.x = x; g.y = y; go -= step;
      }
    }
    const by = prey.find(i => dist(P(i), g) < HUNT.reach && (!fl || i === fl.seat)); h.touch = by !== undefined && !watched ? (h.touch || 0) + dt : 0; h.at = by; if (by !== undefined) g.a = Math.atan2(P(by).x - g.x, P(by).y - g.y);
    return lift(s, world, g);
  }
  /* On every phone it lifts its lantern just after the friend it looks like there. */
  const LATE = 900;
  function lift(s, world, g) {
    const mem = world.mem; mem.up = mem.up || {}; range(s.n).forEach(i => { const up = !!(world.pos[i] && world.pos[i].r), l = mem.up[i] || (mem.up[i] = []); if (!l.length || l[l.length - 1].r !== up) { l.push({ t: world.t, r: up }); if (l.length > 8) l.shift(); } });
    g.r = range(s.n).map(p => { let r = false; for (const e of mem.up[copyAs(s, p)] || []) if (e.t <= world.t - LATE) r = e.r; return r; }); g.lit = true; return g;
  }

  /* One thing at a time that happens because people stand somewhere, or because time has passed. */
  function tick(s, world, dt) {
    const mem = world.mem, a = here(s);
    if (s.phase === "tale") return world.t >= s.ends ? { type: "told" } : null;
    if (s.phase === "gate") {                                                     // the gate opens once everybody has stood on the doorstep for a while with their lantern held up
      const all = a.length > 0 && a.every(i => world.pos[i] && world.pos[i].r && inside(world.pos[i], PLACE.doorstep)); mem.hold = all ? (mem.hold || 0) + dt : 0; return mem.hold >= HOLD_MS ? { type: "doorOpens" } : null;
    }
    if (s.phase === "home") { const all = a.length > 0 && a.every(i => inside(world.pos[i], PLACE.doorstep)); mem.home = all ? (mem.home || 0) + dt : 0; return mem.home > 1200 ? { type: "gather" } : world.t >= s.ends ? { type: "gather", late: true } : null; }
    if (s.phase === "count") { mem.aims = aims(s, world, 9, false); return world.t >= s.ends ? { type: "out", aims: mem.aims } : null; }
    if (s.phase !== "search") return null; if (world.t >= s.ends) return { type: "time" };
    const h = mem.hunt, full = works(s, world, dt), told = judge(s, world, dt); if (h && h.verdict) { const v = h.verdict; h.verdict = null; if (s.sniff) return v; }
    if (told) return told; if (full) return { type: "mark", id: full.id }; if (h && !s.sniff && h.touch >= HUNT.touch) { h.touch = 0; return { type: "sniff", target: h.at }; }
    if (s.until && world.t > s.until) return { type: "wears off" };
    mem.dark = mem.dark || {}; for (const i of a) { mem.dark[i] = s.out[i] ? (mem.dark[i] || 0) + dt : 0; if (mem.dark[i] > NIGHT.relight) { mem.dark[i] = 0; return { type: "glow", target: i }; } }
    if (mem.windAt && world.t > mem.windAt) { mem.blew = true; mem.windAt = Infinity; if (!s.sniff && s.ends - world.t > 20000) return { type: "wind" }; }
    return null;
  }
  /* What phone p sees besides people. m: signs in somebody's light [id, whose, which errand, x, y, z, how far 0..1, 1 if the paint is wet, which step]; p: a light held out at somebody [at whom, how far 0..1]; k: wet footprints [x, y]; s: hidden things that could be broken, for the haunted only [x, y, z]. */
  function extra(s, world, p) {
    const mem = world.mem, r2 = v => Math.round(v * 100) / 100, o = {}, me = world.pos[p] || null;
    if (s.phase === "search") {
      const m = (mem.seen || []).filter(z => s.signs.some(q => q.id === z.id) && (!me || dist(me, z) < NIGHT.sight)); if (m.length) o.m = m.map(z => [z.id, z.who, KINDS.indexOf(z.task), z.x, z.y, z.z, r2(verb(z) === "strike" ? z.hits / TASKS[z.task].n : Math.min(1, ((mem.work || {})[z.id] || 0) / NIGHT.work)), z.lie ? 1 : 0, z.step]);
      const on = (mem.aims || [])[p], k = k => r2(Math.min(1, ((mem.point || {})[k] || 0) / TURN.point)); if (on != null) o.p = [on, k(on)]; else if (k(p) > 0) o.p = [p, k(p)];
      if (s.prints && s.prints.until > world.t) { const l = []; for (const q of world.trail[s.prints.seat] || []) if (q.t >= s.prints.t && q.t < s.prints.t + 7000 && (!l.length || Math.hypot(q.x - l[l.length - 1][0], q.y - l[l.length - 1][1]) > 0.55)) l.push([r2(q.x), r2(q.y)]); if (l.length) o.k = l; }
      if (me && s.haunted[p] && s.broken.length < NIGHT.breaks[s.n]) { const l = s.signs.filter(z => z.who !== p && secret(s, z) && dist(me, z) < HARM.scent).map(z => [z.x, z.y, z.z]); if (l.length) o.s = l; }      // the haunted feel what lies hidden near them
    }
    if (s.phase === "count" && (mem.aims || [])[p] != null) o.p = [mem.aims[p], 1];
    return Object.keys(o).length ? o : null;
  }

  /* The next step a night could take, for tests that play every game to its end (tools/test-engines.js, tools/test-table.js). */
  function rehearse(s, rng) {
    const a = here(s), clock = s.clock + 1500 + Math.floor(rng() * 4000), step = (seat, action) => ({ seat, action: Object.assign({ clock }, action) }), on = lit(s), bad = s.haunted.indexOf(true), spot = q => range(s.n).map(i => ({ x: q.x + 0.3 * i, y: q.y, a: 0 }));
    if (s.phase === "book") return step(pick(a.filter(i => !s.signed[i]), rng), { type: "sign" }); if (s.phase === "tale") return step(null, { type: "told" }); if (s.phase === "gate") return step(null, { type: "doorOpens" });
    if (s.phase === "home") return step(null, { type: "gather" }); if (s.phase === "count") return step(null, { type: "out", aims: range(s.n).map(i => (rng() < 0.4 ? null : pick(range(s.n).filter(j => j !== i), rng))) });
    if (clock >= s.ends) return step(null, { type: "time" }); if (s.sniff) return step(null, rng() < 0.5 ? { type: "passed" } : { type: "taken", target: s.sniff.seat }); const dark = a.find(i => s.out[i]), k = rng(), slow = a.find(i => !s.far[i]); if (slow !== undefined && rng() < 0.2) return step(slow, { type: "far" });
    if (dark !== undefined && on.length && k < 0.4) return step(on[0], { type: "relight", target: dark, at: spot({ x: 0, y: 0 }) });
    if (k < 0.5) { const q = on.filter(i => !s.haunted[i]); if (q.length) return step(null, { type: "sniff", target: pick(q, rng) }); } if (k < 0.56) return step(null, { type: "wind" }); if (k < 0.6) return step(null, { type: "point", target: pick(a, rng), by: a });
    if (bad >= 0 && k < 0.7) { if (clock >= s.ready.call) return step(bad, { type: "call", at: spot({ x: 3, y: 0 }) }); if (s.done.length && clock >= s.ready.wipe) return step(bad, { type: "wipe", at: spot(s.done[0]).map(q => ({ x: s.done[0].x, y: q.y, a: 0 })) }); }
    return step(null, s.signs.length ? { type: "mark", id: pick(s.signs, rng).id } : { type: "wind" });
  }

  return {
    id: "toomany", minPlayers: 2, maxPlayers: 4, onlineOptions: ["scares"], series: false,
    newGame, view, actions, act, isOver: s => s.phase === "over",
    waitingOn: s => (s.phase === "over" ? [] : here(s)), hideWaiting: () => true, autoplay: (s, p) => (s.away[p] ? null : { type: "away" }), deadline: () => null,
    ranking(s) { const bad = s.result ? s.result.haunted : [], good = range(s.n).filter(i => !bad.includes(i)); return !bad.length ? [good] : s.result.won ? [good, bad] : [bad, good]; },
    awards(s) {
      const out = [], c = s.tally, top = (a, least) => { const m = Math.max(...a); return m >= least ? a.map((x, i) => [i, x]).filter(x => x[1] === m) : []; }, add = (a, least, title, detail) => top(a, least).forEach(([seat, n]) => out.push({ seat, title, detail, vars: { n } }));
      add(c.relit, 1, "Keeper of the flame", "Relit {n} lanterns"); add(c.saved, 1, "Won a friend back", "Drove the ghost out {n} times"); add(c.signs, 2, "Knows the house", "Finished {n} signs"); add(c.harm, 2, "A straight face", "Did {n} things nobody should have seen");
      return out;
    },
    where: { ms: 250, copy, tick, extra }, PLACE, PLACES, TASKS, KINDS, REGIONS, NIGHT, LEVELS, HUNT, TURN, HARM, HELP, FLINCH, WIDE, STOKE, REACH, HOLD_MS, sees, turnTo, shown, verb, regionOf, draw, rehearse
  };
});
