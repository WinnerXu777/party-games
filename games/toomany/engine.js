/* One Too Many 多一个人: the rules of the co-op horror game in the manor (docs/manor-horror/one-too-many.md).
   2 to 4 friends on their own phones, and one figure among them that is not a friend: the copy.

   Pure functions, no DOM, no Math.random, no clock. Works in the browser (window.GameEngine) and in Node.
   Contract: docs/game-contract.md. The page's words are in words.js; nothing here is shown to players except error sentences.

   Where people stand is not part of the state: phones send it several times a second. server/where.js keeps it, and
     - adds `at` (everybody's position, or null) to each action, so the rules can ask "are you close enough?";
     - calls where.copy() and where.tick() below a few times a second, which decide how the copy walks and when a thing that
       depends on standing somewhere has happened. Both are pure as well: all they remember is in the `world` they are given. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api; else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /* The Opera Stage in metres, x east, y north (towards the stage), as in experiments/manor-stage-3d/walk.json. */
  const PLACE = {
    gateY: -11.2, doorstep: { x0: -1.9, y0: -13.9, x1: 1.9, y1: -11.6 },
    tables: [{ x: -4.8, y: -3.6 }, { x: -1.6, y: -3.6 }, { x: 1.6, y: -3.6 }, { x: 4.8, y: -3.6 }],       // the back row, west to east
    sides: { stage: { x: 0, y: 1.36 }, gate: { x: 0, y: -1.36 }, drums: { x: -1.36, y: 0 }, strings: { x: 1.36, y: 0 } },
    front: [-6.4, -3.2, 0, 3.2, 6.4].map(x => ({ x, y: -0.2 })),                                          // the front row is for the dead
    waits: [-6, -3, 0, 3, 6].map(x => ({ x, y: -8 })),                                                   // open ground between the gate and the tables
    hides: [[-9, 7], [9.2, 7.6], [-3.1, 9.3], [3.1, 9.3], [-9.4, -8.5], [9.4, -8.5], [0, 6], [-9.3, 0], [9.3, 0]].map(([x, y]) => ({ x, y })),       // corners of the house where something may begin to walk
    drum: { x: -7.0, y: 6.75, r: 2.7 }, zither: { x: 7.35, y: 6.55, r: 2.4 }, deck: { x0: -3.95, y0: 5.0, x1: 3.95, y1: 10.3 }
  };
  const SIDES = ["stage", "gate", "drums", "strings"], FLOWERS = ["plum", "orchid", "bamboo", "mum"];
  const REACH = 2.0, SIT_REACH = 1.3, HOLD_MS = 2600, TUNES = [4, 5, 6], TRIES = 2;
  const SHOW_MS = 11000, DARK_MS = 9000, LAST_MS = 200000;
  /* The hunt (option `hunt`): the copy comes for whoever is most alone, and only moves while nobody looks at it. */
  const HUNT = { strokes: 3, incense: 330000, speed: [1.0, 1.25, 1.5, 1.75], reach: 1.25, touch: 300, grace: 1500, still: 4500, longer: 900, kept: 9000, stare: 1800, rest: 20000, snuffed: 45000, first: { seats: 40000, drum: 12000 }, sight: 15, half: 0.44, darkSight: 4, blow: 4.5 };

  /* Words for friends who are not in the same room. They travel as keys, so that everybody reads them in their own language (words.js: say_*). */
  const PHRASES = ["here", "come", "behind", "notme", "me", "raise", "watching", "wait", "left", "right", "yes", "no", "help", "run"], LIES = ["come", "here", "me", "wait"], NOTE = 60, SHOW_REACH = 2.6;
  const placeOf = p => (!p ? null : p.y > 4.2 && p.x < -4.2 ? "drums" : p.y > 4.2 && p.x > 4.2 ? "strings" : p.y > 4.6 ? "deck" : p.y > 0.6 ? "front" : p.y > -6.2 ? "tables" : p.y > -11.2 ? "court" : "gate");

  const fail = msg => { throw new Error(msg); };
  const near = (a, b, r) => !!a && Math.hypot(a.x - b.x, a.y - b.y) <= r;
  const inside = (p, r) => !!p && p.x >= r.x0 && p.x <= r.x1 && p.y >= r.y0 && p.y <= r.y1;
  function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const pick = (a, rng) => a[Math.floor(rng() * a.length)];
  const range = n => Array.from({ length: n }, (_, i) => i);
  const here = s => range(s.n).filter(i => !s.away[i] && !s.gone[i]);
  const seatSpot = q => { const t = PLACE.tables[q.table], o = PLACE.sides[q.side]; return { x: t.x + o.x, y: t.y + o.y }; };

  /* ---------------------------------------------------------------- a new night */
  function newGame(config, rng) {
    const n = Math.max(2, Math.min(4, (config && config.players) | 0 || 2)), given = (config && config.names) || [], o = (config && config.options) || {};
    const s = {
      n, names: range(n).map(i => (given[i] && String(given[i]).trim()) || "Player " + (i + 1)), options: { scares: o.scares === "soft" ? "soft" : "full", hunt: o.hunt !== "off" },
      phase: "book", signed: Array(n).fill(false), away: Array(n).fill(false), out: Array(n).fill(false),
      wears: range(n).map(i => pick(range(n).filter(j => j !== i), rng)),                                // whom the copy looks like, on each phone
      tags: shuffle(FLOWERS, rng), right: [], taken: Array(n).fill(null), clues: [],
      round: 0, order: shuffle(range(n), rng), door: 0, tunes: [[], []], got: [],
      sniff: null, held: Array(n).fill(0), strokes: Array(n).fill(HUNT.strokes), gone: Array(n).fill(false), visits: 0, passes: 0, snuffs: 0, incense: true,
      tries: 0, marks: Array(n).fill(null), result: null, mistakes: 0, dread: 0,
      count: { relit: Array(n).fill(0), lost: Array(n).fill(0), saw: Array(n).fill(false), beats: Array(n).fill(0) }
    };
    if (n > 2 && s.wears.every(w => w === s.wears[0] || w === s.wears[s.wears[0]])) s.wears[s.wears[0]] = pick(range(n).filter(j => j !== s.wears[0]), rng);
    const places = []; range(4).forEach(table => SIDES.forEach(side => places.push({ table, side })));
    const mixed = shuffle(places, rng), used = new Set();                                                // different tables, so that everybody has to look for their own
    for (const q of mixed) if (s.right.length < n && !used.has(q.table)) { used.add(q.table); s.right.push(q); }
    s.right.forEach((q, i) => {
      const at = f => s.tags.indexOf(f), other = pick(FLOWERS.filter(f => at(f) !== q.table), rng), plain = rng() < 0.3;
      const table = plain ? { kind: "tag", flower: s.tags[q.table] } : { kind: "from", flower: other, step: q.table - at(other) };
      s.clues.push(Object.assign({ about: i, holder: (i + 1) % n }, table), { about: i, holder: (i + 2) % n === i ? (i + 1) % n : (i + 2) % n, kind: "side", side: q.side });
    });
    return s;
  }
  function newTune(s, rng) {
    const len = TUNES[s.round], tune = () => { let t; do t = range(len).map(() => (rng() < 0.5 ? 0 : 1)); while (t.every(x => x === t[0])); return t; };
    s.tunes = [tune(), tune()]; while (s.tunes[0].join() === s.tunes[1].join()) s.tunes[1] = tune();
    s.door = rng() < 0.5 ? 0 : 1; s.got = [];
  }
  /* Each slip is on its own player's phone; while they are away somebody still here holds it, and gives it back when they return. */
  function dealClues(s) { const a = here(s); if (a.length) s.clues.forEach(c => { if (c.home === undefined) c.home = c.holder; c.holder = c.home; if (s.away[c.home] || s.gone[c.home]) { const o = a.filter(i => i !== c.about); c.holder = o.length ? o[(c.about + 1) % o.length] : a[0]; } }); }
  /* Who listens, who drums and who watches in this round. With two people nobody watches, so there is one tune only. */
  function jobs(s) {
    const a = s.order.filter(i => !s.away[i] && !s.gone[i]), k = a.length; if (!k) return { hear: null, beat: null, watch: [] };
    const hear = a[s.round % k], beat = a[(s.round + 1) % k]; return { hear, beat, watch: a.filter(i => i !== hear && i !== beat) };
  }
  const oneTune = s => jobs(s).watch.length === 0;
  const wanted = s => s.tunes[oneTune(s) ? 0 : s.door];

  /* ---------------------------------------------------------------- what can happen */
  function lanternOut(s, seat, events) {
    s.mistakes++;
    if (s.away[seat] || s.out[seat]) { const lit = here(s).filter(i => !s.out[i]); if (!lit.length) return; seat = lit[0]; }
    s.out[seat] = true; if (s.sniff && s.sniff.seat === seat) s.sniff = null; s.count.lost[seat]++; events.push({ type: "lanternOut", seat });
    if (here(s).every(i => s.out[i])) { s.out.fill(false); s.dread++; events.push({ type: "allDark" }); }        // nobody is left to relight anybody: they come back by themselves, after a while
  }
  function settle(s, events, rng) {
    if (s.sniff && (!here(s).includes(s.sniff.seat) || s.out[s.sniff.seat])) s.sniff = null;                                                                              // after anything that may have completed a step
    const a = here(s); if (!a.length || s.phase === "over") return;
    if (!hunting(s)) s.sniff = null; if (s.phase === "book" && a.every(i => s.signed[i])) { s.phase = "gate"; events.push({ type: "phase", phase: "gate" }); }
    if (s.phase === "seats" && a.every(i => s.taken[i])) {
      const ok = i => s.taken[i].table === s.right[i].table && s.taken[i].side === s.right[i].side, good = a.filter(ok), bad = a.filter(i => !ok(i));
      if (!bad.length) { s.phase = "show"; events.push({ type: "phase", phase: "show" }); }
      else { s.taken.fill(null); events.push({ type: "wrongSeats", right: good.length, of: a.length }); lanternOut(s, pick(bad, rng), events); }
    }
    if (s.phase === "last" && a.every(i => s.marks[i] !== null)) {
      const forCopy = a.filter(i => s.marks[i] === "copy"); forCopy.forEach(i => { if (!s.tries) s.count.saw[i] = true; });
      if (forCopy.length * 2 > a.length) return finish(s, true, events);
      const c = {}; a.forEach(i => { if (s.marks[i] !== "copy") c[s.marks[i]] = (c[s.marks[i]] || 0) + 1; });
      const gone = +Object.keys(c).sort((x, y) => c[y] - c[x])[0]; s.tries++; s.marks.fill(null); events.push({ type: "blewWrong", seat: gone, left: TRIES - s.tries });
      if (s.tries >= TRIES) return finish(s, false, events, gone);
      lanternOut(s, gone, events);
    }
  }
  /* One stroke of a name is wiped out of the guest book. Without a name there is nobody to come home, and with one friend left the night is lost. */
  function wipe(s, seat, events, rng) {
    s.strokes[seat]--; events.push({ type: "stroke", seat, left: s.strokes[seat] });
    if (s.strokes[seat] > 0) { if (!s.out[seat]) { s.out[seat] = true; s.count.lost[seat]++; events.push({ type: "lanternOut", seat }); } if (here(s).every(i => s.out[i])) { s.out.fill(false); s.dread++; events.push({ type: "allDark" }); } return; }
    s.gone[seat] = true; s.out[seat] = false; s.taken[seat] = null; s.marks[seat] = null; events.push({ type: "gone", seat }); const a = here(s);
    if (a.length < 2) return finish(s, false, events, seat);
    if (a.every(i => s.out[i])) { s.out.fill(false); events.push({ type: "allDark" }); }
    dealClues(s); if (s.phase === "drum") s.got = []; settle(s, events, rng);
  }
  function finish(s, won, events, gone, closed) { s.phase = "over"; s.out.fill(false); s.result = { won, gone: gone == null ? null : gone, closed: !!closed }; events.push({ type: "over", won }); }

  const hunting = s => !!s.options.hunt && (s.phase === "seats" || s.phase === "drum");

  function act(state, p, action, rng) {
    if (!action || typeof action.type !== "string") fail("Choose a valid action.");
    if (state.phase === "over") fail("The night is already over.");
    const s = JSON.parse(JSON.stringify(state)), events = [], t = action.type, at = Array.isArray(action.at) ? action.at : [];
    if (p === null) {                                                                                             // the house itself: the round clock, or something that happened because people stood somewhere
      if (t === "doorOpens" && s.phase === "gate") { s.phase = "seats"; events.push({ type: "doorOpens" }, { type: "phase", phase: "seats" }); }
      else if (t === "falseLight" && !s.falseLit && s.out[action.target]) { const q = action.target; s.falseLit = true; s.out[q] = false; events.push({ type: "relit", seat: q, by: copyAs(s, q) }); }      // it looks like any other help. Only the friend it names knows better
      /* It has come within arm's reach and listens. Whoever keeps still is passed by; whoever walks, turns, lifts a lantern or trembles is touched. */
      else if (t === "sniff" && hunting(s) && !s.sniff && here(s).includes(action.target) && !s.out[action.target]) { const q = action.target; s.sniff = { seat: q, ms: HUNT.still + HUNT.longer * Math.min(3, s.held[q]) }; events.push({ type: "hush" }); }
      else if (t === "passed" && s.sniff) { s.held[s.sniff.seat]++; s.sniff = null; s.passes++; events.push({ type: "hush" }); }
      else if (t === "taken" && hunting(s) && here(s).includes(action.target) && !s.out[action.target]) { s.visits++; s.sniff = null; events.push({ type: "taken", seat: action.target }); wipe(s, action.target, events, rng); }
      else if (t === "lie" && hunting(s) && here(s).includes(action.as) && LIES.includes(action.k)) events.push({ type: "say", seat: action.as, k: action.k, place: action.k === "here" ? action.place || null : null, to: null });      // exactly what a friend's words look like. Only that friend knows better
      else if (t === "time" && s.phase === "drum" && s.options.hunt) { s.phase = "dark"; s.got = []; s.sniff = null; s.incense = false; s.tries = Math.max(s.tries, TRIES - 1); events.push({ type: "burnt" }, { type: "phase", phase: "dark" }); }      // too slow: the house goes on without the tunes, and forgives nothing more
      else if (t === "time" && s.phase === "show") { s.phase = "drum"; s.round = 0; s.taken.fill(null); newTune(s, rng); events.push({ type: "phase", phase: "drum" }); }
      else if (t === "time" && s.phase === "dark") { s.phase = "last"; s.out.fill(false); events.push({ type: "phase", phase: "last" }); }
      else if (t === "time" && s.phase === "last") finish(s, false, events);
      else fail("Nothing happens.");
      return { state: s, events };
    }
    if (!Number.isInteger(p) || p < 0 || p >= s.n) fail("Unknown player.");
    if (t === "away") {
      if (!s.away[p]) {
        s.away[p] = true; s.taken[p] = null; s.marks[p] = null; events.push({ type: "away", seat: p });
        const a = here(s);
        dealClues(s);
        if (a.length && a.every(i => s.out[i])) { s.out.fill(false); events.push({ type: "allDark" }); }
        if (s.phase === "drum") s.got = [];
        settle(s, events, rng);
      }
      return { state: s, events };
    }
    if (t === "back") { if (s.away[p]) { s.away[p] = false; s.signed[p] = true; dealClues(s); if (s.phase === "drum") s.got = []; events.push({ type: "back", seat: p }); } return { state: s, events }; }
    if (s.away[p]) { s.away[p] = false; dealClues(s); }
    if (t === "say") {                                                                                            // a phrase, a rhythm for the drum, or a few written words. Whoever has lost their name may still speak
      if (s.phase === "book") fail("Not yet.");
      if (action.k !== undefined) { if (!PHRASES.includes(action.k)) fail("Choose one of the phrases."); const to = Number.isInteger(action.to) && action.to >= 0 && action.to < s.n && action.to !== p ? action.to : null; events.push({ type: "say", seat: p, k: action.k, place: action.k === "here" ? placeOf(at[p]) : null, to }); }
      else if (Array.isArray(action.beats)) { const b = action.beats.slice(0, 8).map(x => (x === 1 ? 1 : 0)); if (!b.length) fail("Choose the beats first."); events.push({ type: "say", seat: p, beats: b }); }
      else { const text = String(action.text == null ? "" : action.text).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim().slice(0, NOTE); if (!text) fail("Write something first."); events.push({ type: "say", seat: p, text }); }
      return { state: s, events };
    }
    if (s.gone[p]) fail("Your name is no longer in the book.");

    if (t === "sign") {
      if (s.phase !== "book") fail("The guest book is closed.");
      if (!s.signed[p]) { s.signed[p] = true; events.push({ type: "signed", seat: p }); settle(s, events, rng); }
    } else if (t === "relight") {
      const q = action.target;
      if (!Number.isInteger(q) || q < 0 || q >= s.n || q === p) fail("Choose a friend whose lantern is out.");
      if (!s.out[q]) fail("Their lantern is burning.");
      if (s.out[p]) fail("Your own lantern is out. A friend has to come to you.");
      if (!at[p] || !at[q] || !near(at[p], at[q], REACH)) fail("Walk closer to them first.");
      s.out[q] = false; s.count.relit[p]++; events.push({ type: "relit", seat: q, by: p });
    } else if (t === "show") {                                                                                     // hold your slips under a friend's lantern: from then on they can read them too
      const q = action.to; if (s.phase !== "seats") fail("There is nothing to show now."); if (!Number.isInteger(q) || q === p || !here(s).includes(q)) fail("Point at one of the figures.");
      if (!near(at[p], at[q], SHOW_REACH)) fail("Walk closer to them first."); const mine = s.clues.filter(c => c.holder === p); mine.forEach(c => { c.seen = (c.seen || []).filter(i => i !== q).concat(q); }); events.push({ type: "shown", seat: p, to: q });
    } else if (t === "sit") {
      if (s.phase !== "seats" && s.phase !== "last") fail("This is not the time to sit down.");
      const q = { table: action.table, side: action.side };
      if (!PLACE.tables[q.table] || !SIDES.includes(q.side)) fail("Choose a stool in the back row.");
      if (hunting(s) && s.out[p]) fail("Your own lantern is out. A friend has to come to you.");
      if (!near(at[p], seatSpot(q), SIT_REACH)) fail("Walk up to the stool first.");
      if (s.taken.some((x, i) => i !== p && x && x.table === q.table && x.side === q.side)) fail("Somebody sits there already.");
      s.taken[p] = q; events.push({ type: "sat", seat: p }); settle(s, events, rng);
    } else if (t === "stand") {
      if ((s.phase !== "seats" && s.phase !== "last") || !s.taken[p]) fail("You are not sitting.");
      s.taken[p] = null; events.push({ type: "stood", seat: p });
    } else if (t === "listen") {
      if (s.phase !== "drum") fail("The strings are silent.");
      if (s.options.hunt && s.out[p]) fail("Your own lantern is out. A friend has to come to you.");
      if (jobs(s).hear !== p) fail("The strings do not play for you this time.");
      if (!near(at[p], PLACE.zither, PLACE.zither.r)) fail("Go to the zither in the string wing.");
      events.push({ type: "listen", seat: p });
    } else if (t === "beat") {
      if (s.phase !== "drum") fail("Leave the drum alone.");
      if (s.options.hunt && s.out[p]) fail("Your own lantern is out. A friend has to come to you.");
      if (jobs(s).beat !== p) fail("Somebody else plays the drum this time.");
      if (!near(at[p], PLACE.drum, PLACE.drum.r)) fail("Go to the great drum in the drum wing.");
      const b = action.b === 1 ? 1 : 0; s.got.push(b); s.count.beats[p]++; events.push({ type: "beat", b, i: s.got.length - 1, seat: p });
      if (s.got.length >= TUNES[s.round]) {
        if (s.got.join() === wanted(s).join()) {
          s.round++; events.push({ type: "tuneRight", round: s.round });
          if (s.round >= TUNES.length) { s.phase = "dark"; s.got = []; s.sniff = null; events.push({ type: "phase", phase: "dark" }); } else newTune(s, rng);
        } else { s.got = []; events.push({ type: "tuneWrong" }); lanternOut(s, p, events); }
      }
    } else if (t === "mark") {
      if (s.phase !== "last") fail("Not yet.");
      const q = action.who; if (q !== "copy" && !(Number.isInteger(q) && q >= 0 && q < s.n && q !== p && !s.away[q])) fail("Point at one of the figures.");
      s.marks[p] = q; events.push({ type: "marked", seat: p }); settle(s, events, rng);
    } else if (t === "gong") {                                                                                     // nobody tells the players: a show ends when the audience sits and somebody strikes the closing gong
      if (s.phase !== "last") fail("The gong hangs still. It is not time yet.");
      if (!near(at[p], PLACE.drum, PLACE.drum.r)) fail("Go to the gong in the drum wing.");
      const up = here(s).filter(i => i !== p && !s.taken[i]).length; events.push({ type: "gong", seat: p, standing: up });
      if (!up) finish(s, true, events, null, true);
    } else if (t === "snuff") {                                                                                    // during the hunt anybody may blow out a lantern, at their own risk
      const q = action.who; if (!hunting(s)) fail("Not yet."); if (s.out[p]) fail("Your own lantern is out. A friend has to come to you.");
      if (q === "copy") { s.snuffs++; s.sniff = null; s.count.saw[p] = true; events.push({ type: "snuffed", by: p }); const w = here(s); s.wears = range(s.n).map(i => { const o = w.filter(j => j !== i); return o.length ? pick(o, rng) : s.wears[i]; }); }
      else { if (!Number.isInteger(q) || q === p || !here(s).includes(q) || s.out[q]) fail("Point at one of the figures."); if (!near(at[p], at[q], HUNT.blow)) fail("Walk closer to them first."); events.push({ type: "snuffWrong", by: p, seat: q }); wipe(s, q, events, rng); }
    } else if (t === "unmark") {
      if (s.phase !== "last") fail("Not yet.");
      s.marks[p] = null; events.push({ type: "unmarked", seat: p });
    } else fail("Unknown action: " + t);
    return { state: s, events };
  }

  /* ---------------------------------------------------------------- what each phone may know */
  /* Whom the copy looks like on phone p. While the drum plays, it looks to the drummer like the friend who is listening in the other wing. */
  function copyAs(s, p) { if (s.phase === "drum") { const j = jobs(s); if (p === j.beat && j.hear !== p) return j.hear; } const w = s.wears[p]; if (!s.away[w] && !s.gone[w]) return w; const o = here(s).filter(i => i !== p); return o.length ? o[0] : w; }
  function view(s, p) {
    const seat = Number.isInteger(p) && p >= 0 && p < s.n, j = s.phase === "drum" ? jobs(s) : null;
    return {
      n: s.n, names: s.names.slice(), options: Object.assign({}, s.options), phase: s.phase, me: seat ? p : null, guests: s.n + 1,
      signed: s.signed.slice(), away: s.away.slice(), out: s.out.slice(), strokes: s.options.hunt ? s.strokes.slice() : null, gone: s.gone.slice(), hunting: hunting(s), incense: s.incense, sniff: seat && s.sniff && s.sniff.seat === p ? s.sniff.ms : 0, mistakes: s.mistakes, dread: s.dread,
      copyAs: seat ? copyAs(s, p) : null,
      tags: s.tags.slice(), taken: s.taken.map(x => x && Object.assign({}, x)), clues: seat && s.phase === "seats" ? s.clues.filter(c => c.holder === p || (c.seen || []).includes(p)).map(c => { const o = Object.assign({}, c); if (o.holder !== p) o.from = o.holder; delete o.holder; delete o.home; delete o.seen; return o; }) : [],
      showed: seat && s.phase === "seats" ? range(s.n).filter(q => q !== p && s.clues.some(c => c.holder === p) && s.clues.filter(c => c.holder === p).every(c => (c.seen || []).includes(q))) : [],
      round: s.round, rounds: TUNES.length, jobs: j, need: j ? TUNES[s.round] : 0, got: j ? s.got.length : 0,
      tunes: j && seat && p === j.hear ? (oneTune(s) ? [s.tunes[0].slice()] : s.tunes.map(t => t.slice())) : null,
      door: j && seat && j.watch.includes(p) ? s.door : null,
      triesLeft: TRIES - s.tries, marked: s.marks.map(m => m !== null), mark: seat ? s.marks[p] : null,
      result: s.result ? Object.assign({ wears: s.wears.slice() }, s.result) : null
    };
  }
  function actions(s, p) {
    if (s.phase === "over" || !Number.isInteger(p) || p < 0 || p >= s.n) return [];
    if (s.phase === "book") return s.signed[p] ? [] : [{ type: "sign" }];
    if (s.phase === "last") return [{ type: "mark", who: "copy" }].concat(here(s).filter(i => i !== p).map(i => ({ type: "mark", who: i })));
    return [];
  }

  /* ---------------------------------------------------------------- where people stand (called by server/where.js, never by a page)
     world = { t: ms, pos: [{ x, y, a, r } | null], trail: [[{ t, x, y }]], g: the copy or null, mem: {} }. pos is null for a phone that is not connected.
     trail holds only steps: a point is added when somebody has moved, so every point is ground a person really walked on. */
  const MANNER = {                                                             // how close it dares to come, how long it waits before it follows, whether it carries a light
    seats: { wait: 8000, stop: 4.6, lit: false }, drum: { wait: 3500, stop: 1.7, lit: true }, last: { wait: 2300, stop: 1.5, lit: true }
  };
  /* It lifts its lantern this much after the friend it looks like. It learns: less with every tune, not at all in the end. After a wrong choice it is so pleased with itself that it slips. */
  const late = s => (s.phase === "last" ? (s.tries ? 700 : 0) : [1500, 1300, 800, 400][s.round] || 0), FALSE_MS = 7000;
  function copy(s, world, dt, rng) {
    if (hunting(s)) return hunt(s, world, dt, rng);
    const m = MANNER[s.phase], mem = world.mem; if (!m || (s.phase === "drum" && s.round === 0)) { mem.lead = null; mem.since = world.t; return null; }
    const alive = here(s).filter(i => world.pos[i]); if (!alive.length) return world.g;
    const gapTo = (x, y) => Math.min(...alive.map(i => Math.hypot(world.pos[i].x - x, world.pos[i].y - y)));
    const wait = m.wait / (1 + 0.35 * s.dread);
    // whose footsteps it walks in: the drummer, or else whoever stands in the dark, or else it changes its mind now and then
    let wish = mem.wish; const j = s.phase === "drum" ? jobs(s) : null, dark = alive.filter(i => s.out[i]);
    if (j && alive.includes(j.beat)) wish = j.beat; else if (dark.length) wish = dark[0]; else if (wish == null || !alive.includes(wish) || world.t > (mem.until || 0)) { wish = pick(alive, rng); mem.until = world.t + 22000; }
    mem.wish = wish;
    let g = world.g;
    if (mem.lead !== wish || mem.phase !== s.phase) {                           // it can only change over where the two paths meet, or while nobody can see it (far from everybody; it gets less careful the longer it has to wait)
      const tr = world.trail[wish] || []; let best = -1, bd = 2.2;
      if (g) tr.forEach((q, i) => { const d = Math.hypot(q.x - g.x, q.y - g.y); if (d < bd) { bd = d; best = i; } });
      const far = Math.max(2.6, 7 - (world.t - (mem.since || 0)) / 4000), unseen = (t, d = far) => { for (let i = t.length - 1; i >= 0; i--) if (gapTo(t[i].x, t[i].y) > d) return i; return -1; };
      let from = tr; if (best < 0 && (!g || gapTo(g.x, g.y) > 7 || (mem.lead !== -1 && !alive.includes(mem.lead)))) {
        best = unseen(tr); if (best < 0 && !g) for (const i of alive) if ((best = unseen(world.trail[i] || [])) >= 0) { wish = mem.wish = i; from = world.trail[i]; break; }
        if (best >= 0) g = { x: from[best].x, y: from[best].y, a: 0 };
      }
      if (best >= 0) { mem.lead = wish; mem.phase = s.phase; mem.next = from[best].t; }
      else if (!g && s.phase === "last" && world.t - (mem.since || 0) > 4000 && alive.every(i => unseen(world.trail[i] || [], 2.6) < 0)) {  // nobody has left a trail to stand on, and without it the last room could not be won: it waits in the courtyard, away from everybody, until a path comes by
        const q = PLACE.waits.slice().sort((a, b) => gapTo(b.x, b.y) - gapTo(a.x, a.y))[0]; g = { x: q.x, y: q.y, a: 0 }; mem.lead = -1; mem.phase = s.phase; mem.next = world.t;
      }
    }
    if (!g || mem.lead == null) return g || null;
    g = Object.assign({}, g); const tr = world.trail[mem.lead] || []; let go = 2.0 * dt / 1000, moved = false;
    while (go > 0) {
      const q = tr.find(z => z.t > mem.next); if (!q || q.t > world.t - wait || gapTo(q.x, q.y) < m.stop) break;
      const d = Math.hypot(q.x - g.x, q.y - g.y); if (d > 0.001) g.a = Math.atan2(q.x - g.x, q.y - g.y);
      if (d <= go) { g.x = q.x; g.y = q.y; go -= d; mem.next = q.t; } else { g.x += (q.x - g.x) * go / d; g.y += (q.y - g.y) * go / d; go = 0; }
      moved = true;
    }
    if (!moved) { const o = alive.slice().sort((a, b) => Math.hypot(world.pos[a].x - g.x, world.pos[a].y - g.y) - Math.hypot(world.pos[b].x - g.x, world.pos[b].y - g.y))[0]; g.a = Math.atan2(world.pos[o].x - g.x, world.pos[o].y - g.y); }   // standing still, it looks at whoever is nearest
    return lift(s, world, g, m.lit);
  }
  /* On every phone it lifts its lantern just after the friend it looks like there. */
  function lift(s, world, g, lit) {
    const mem = world.mem; mem.up = mem.up || {}; range(s.n).forEach(i => { const up = !!(world.pos[i] && world.pos[i].r), l = mem.up[i] || (mem.up[i] = []); if (!l.length || l[l.length - 1].r !== up) { l.push({ t: world.t, r: up }); if (l.length > 8) l.shift(); } });
    g.r = range(s.n).map(p => { const l = mem.up[copyAs(s, p)] || []; let r = false; for (const e of l) if (e.t <= world.t - late(s)) r = e.r; return lit && r; });
    g.lit = lit; return g;
  }

  /* ---- the hunt ---- */
  /* The wings are rooms of their own: from the yard you cannot see into them, from the stage you can, when you are near. */
  const room = p => (p.y > 4.2 && p.x < -4.2 ? "drums" : p.y > 4.2 && p.x > 4.2 ? "strings" : p.y > 4.6 ? "deck" : "yard");
  function sees(q, dark, x, y) {
    const d = Math.hypot(x - q.x, y - q.y); if (d > (dark ? HUNT.darkSight : HUNT.sight)) return false; const a = room(q), b = room({ x, y });
    if (a !== b && (a === "drums" || a === "strings" || b === "drums" || b === "strings") && d > (a === "deck" || b === "deck" ? 7 : 3)) return false;
    let t = Math.atan2(x - q.x, y - q.y) - q.a; t = Math.abs(Math.atan2(Math.sin(t), Math.cos(t))); return t < (q.h || HUNT.half) + 0.05 + (d < 1.5 ? 0.3 : 0);
  }
  function hunt(s, world, dt, rng) {
    const mem = world.mem, alive = here(s).filter(i => world.pos[i]), lit = alive.filter(i => !s.out[i]), h = mem.hunt || (mem.hunt = { rest: 0, visits: s.visits, passes: s.passes, snuffs: s.snuffs });
    if (h.phase !== s.phase) { h.phase = s.phase; h.rest = Math.max(h.rest, world.t + HUNT.first[s.phase]); h.on = false; }
    if (h.snuffs !== s.snuffs) { h.rest = world.t + HUNT.snuffed; h.snuffs = s.snuffs; h.visits = s.visits; h.on = false; } if (h.passes !== s.passes) { h.passes = s.passes; h.rest = world.t + HUNT.kept; h.on = false; } if (h.visits !== s.visits) { h.rest = world.t + HUNT.rest; h.visits = s.visits; h.on = false; }
    if (!s.sniff) h.sn = null; if (world.t < h.rest || !lit.length) { h.touch = 0; if (s.sniff) h.verdict = { type: "passed" }; return null; }
    const P = i => world.pos[i], dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), seen = (x, y) => alive.some(i => sees(P(i), s.out[i], x, y));
    // it wants whoever is furthest from the others; a raised lantern draws it
    if (h.prey == null || !lit.includes(h.prey) || world.t > h.until) { const lonely = i => Math.min(12, ...alive.filter(j => j !== i).map(j => dist(P(i), P(j)))) + (P(i).r ? 4 : 0) + rng(); h.prey = lit.slice().sort((a, b) => lonely(b) - lonely(a))[0]; h.until = world.t + 15000; }
    const to = P(h.prey); let g = h.on && world.g ? Object.assign({}, world.g) : null;
    if (!g) {                                                                 // it begins where nobody can see it: on ground somebody has walked on, or in the yard
      const spots = world.trail[h.prey].concat(PLACE.waits, PLACE.hides).filter(q => alive.every(i => dist(q, P(i)) > 6) && !seen(q.x, q.y)); if (!spots.length) return null;
      const q = spots.sort((a, b) => dist(a, to) - dist(b, to))[0]; g = { x: q.x, y: q.y, a: 0 }; h.on = true; h.touch = 0;
    }
    if (s.sniff) {                                                            // beside somebody: it waits for a movement, unless a friend stares it away
      const q = s.sniff.seat, me = P(q), n = h.sn || (h.sn = { t: world.t, stare: 0, at: null }), age = world.t - n.t; if (!me || !lit.includes(q)) { h.verdict = { type: "passed" }; return lift(s, world, g, true); }
      n.stare = alive.some(i => i !== q && sees(P(i), s.out[i], g.x, g.y)) ? n.stare + dt : 0; g.a = Math.atan2(me.x - g.x, me.y - g.y);
      if (age >= HUNT.grace && !n.at) n.at = { x: me.x, y: me.y, a: me.a }; const turn = n.at ? Math.abs(Math.atan2(Math.sin(me.a - n.at.a), Math.cos(me.a - n.at.a))) : 0;
      if (n.at && (dist(me, n.at) > 0.25 || turn > 0.3 || me.r || me.s)) h.verdict = { type: "taken", target: q }; else if (n.stare > HUNT.stare || age > HUNT.grace + s.sniff.ms) h.verdict = { type: "passed" };
      return lift(s, world, g, true);
    }
    h.watched = seen(g.x, g.y); if (!h.watched) {
      let go = HUNT.speed[s.phase === "seats" ? 0 : Math.min(3, s.round + 1)] * dt / 1000, tr = world.trail[h.prey], k = 0;
      while (go > 0 && dist(g, to) > HUNT.reach * 0.75 && k++ < 40) {         // the newest footstep within one stride is a short cut; far from every footstep it goes straight, which nobody sees
        let q = null; for (let i = tr.length - 1; i >= 0 && !q; i--) { const d = dist(tr[i], g); if (d < 1.1 && d > 0.02 && !(h.last >= tr[i].t)) q = tr[i]; } if (dist(g, to) < 1.4 || !q) q = to; else h.last = q.t;
        const d = dist(g, q); if (d < 1e-6) break; const step = Math.min(go, d), x = g.x + (q.x - g.x) * step / d, y = g.y + (q.y - g.y) * step / d; if (seen(x, y)) break; g.a = Math.atan2(q.x - g.x, q.y - g.y); g.x = x; g.y = y; go -= step;
      }
    }
    if (s.options.voices) { if (h.lieAt === undefined) h.lieAt = world.t + 35000 + 40000 * rng(); if (world.t > h.lieAt) { h.lieAt = world.t + 80000 + 60000 * rng(); const as = copyAs(s, h.prey); if (as !== h.prey && alive.includes(as)) h.lie = { type: "lie", as, k: pick(LIES, rng), place: placeOf(g) }; } }       // now and then it speaks with the voice of the friend it looks like
    const by = lit.find(i => dist(P(i), g) < HUNT.reach); h.touch = by !== undefined && !h.watched ? (h.touch || 0) + dt : 0; h.at = by; if (by !== undefined) g.a = Math.atan2(P(by).x - g.x, P(by).y - g.y);
    return lift(s, world, g, true);
  }
  /* Something that happens because people stand somewhere: the gate opens once everybody has stood on the doorstep for a while with their lantern held up. */
  function tick(s, world, dt) {
    if (hunting(s)) { const h = world.mem.hunt; if (h && h.verdict) { const a = h.verdict; h.verdict = null; if (s.sniff) return a; } if (h && !s.sniff && h.touch >= HUNT.touch) { h.touch = 0; return { type: "sniff", target: h.at }; } if (h && h.lie) { const a = h.lie; h.lie = null; return a; } return null; }
    if (s.phase === "drum" && !s.falseLit && world.g) {                         // once a night it is the first to reach somebody in the dark
      const q = here(s).find(i => s.out[i] && world.pos[i]), d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
      const alone = q !== undefined && d(world.g, world.pos[q]) < 2.4 && !here(s).some(i => i !== q && world.pos[i] && d(world.pos[i], world.pos[q]) < 4);
      world.mem.near = alone ? (world.mem.near || 0) + dt : 0; if (world.mem.near >= FALSE_MS) { world.mem.near = 0; return { type: "falseLight", target: q }; }
    }
    if (s.phase !== "gate") return null;
    const a = here(s), all = a.length > 0 && a.every(i => world.pos[i] && world.pos[i].r && inside(world.pos[i], PLACE.doorstep));
    world.mem.hold = all ? (world.mem.hold || 0) + dt : 0; return world.mem.hold >= HOLD_MS ? { type: "doorOpens" } : null;
  }

  /* The next step a night could take, for tests that play every game to its end (tools/test-engines.js, tools/test-table.js). */
  function rehearse(s, rng) {
    const a = here(s), stand = spot => range(s.n).map(() => spot), step = (seat, action) => ({ seat, action }), lit = a.filter(i => !s.out[i]), dark = a.filter(i => s.out[i]), j = jobs(s), p = pick(a, rng);
    if (s.phase === "book") { const w = a.filter(i => !s.signed[i]); return step(pick(w, rng), { type: "sign" }); }
    if (s.phase === "gate") return step(null, { type: "doorOpens" });
    if (s.phase === "show" || s.phase === "dark") return step(null, { type: "time" });
    if (hunting(s) && lit.length > 1 && (s.sniff || rng() < 0.08)) return step(null, s.sniff ? (rng() < 0.5 ? { type: "passed" } : { type: "taken", target: s.sniff.seat }) : { type: "sniff", target: pick(lit, rng) });
    if (dark.length && lit.length && (s.options.hunt || rng() < 0.5)) return step(lit[0], { type: "relight", target: dark[0], at: stand(PLACE.drum) });
    if (s.phase === "seats") { const w = pick(a.filter(i => !s.taken[i]), rng), free = q => !s.taken.some(x => x && x.table === q.table && x.side === q.side); let q = s.right[w]; if (rng() < 0.2 || !free(q)) do q = { table: Math.floor(rng() * 4), side: pick(SIDES, rng) }; while (!free(q)); return step(w, Object.assign({ type: "sit", at: stand(seatSpot(q)) }, q)); }
    if (s.phase === "drum") return rng() < 0.2 ? step(j.hear, { type: "listen", at: stand(PLACE.zither) }) : step(j.beat, { type: "beat", b: rng() < 0.05 ? 0 : wanted(s)[s.got.length], at: stand(PLACE.drum) });
    if (rng() < 0.1) return step(p, { type: "gong", at: stand(PLACE.drum) });
    return step(p, pick(actions(s, p), rng));
  }

  return {
    id: "toomany", minPlayers: 2, maxPlayers: 4, onlineOptions: ["scares"], series: false,
    newGame, view, actions, act, isOver: s => s.phase === "over",
    waitingOn: s => (s.phase === "over" ? [] : here(s)), hideWaiting: () => true, autoplay: (s, p) => (s.away[p] ? null : { type: "away" }),
    deadline: s => ({ drum: s.options.hunt ? { key: "incense", ms: HUNT.incense, action: { type: "time" } } : null, show: { key: "show", ms: SHOW_MS, action: { type: "time" } }, dark: { key: "dark", ms: DARK_MS, action: { type: "time" } }, last: { key: "last", ms: LAST_MS, action: { type: "time" } } })[s.phase] || null,
    ranking: s => [range(s.n)],
    awards(s) {
      const out = [], c = s.count, top = (a, least) => { const m = Math.max(...a); return m >= least ? a.map((x, i) => [i, x]).filter(x => x[1] === m) : []; };
      top(c.relit, 1).forEach(([seat, n]) => out.push({ seat, title: "Keeper of the flame", detail: "Relit {n} lanterns", vars: { n } }));
      c.saw.forEach((x, seat) => { if (x) out.push({ seat, title: "Never fooled", detail: "Knew the copy at the first try", vars: {} }); });
      top(c.lost, 2).forEach(([seat, n]) => out.push({ seat, title: "Followed by a draught", detail: "Stood in the dark {n} times", vars: { n } }));
      top(c.beats, 5).forEach(([seat, n]) => out.push({ seat, title: "Woke the house", detail: "Beat the drum {n} times", vars: { n } }));
      return out;
    },
    where: { ms: 250, copy, tick }, PLACE, SIDES, FLOWERS, HUNT, PHRASES, NOTE, SHOW_REACH, sees, placeOf, REACH, SIT_REACH, HOLD_MS, seatSpot, jobs, rehearse
  };
});
