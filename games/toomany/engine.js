/* One Too Many 多一个人: the rules of the horror game in the manor (docs/manor-horror/one-long-night.md).
   Friends on their own phones, one long night of three watches. Everybody has one task, a small story in three parts. A ghost that looks like one of them walks while nobody looks; whoever it touches may no longer be human, and only their own phone knows.
   At the gate everybody says at the same moment, on their own phone, whom they trust or do not trust, or that they go alone. That decides how hard the last meeting with the ghost will be, and whether there is one.

   Pure functions, no DOM, no Math.random, no clock. Works in the browser (window.GameEngine) and in Node.
   Contract: docs/game-contract.md. The page's words are in words.js; nothing here is shown to players except error sentences.

   Where people stand is not part of the state: phones send it several times a second. server/where.js keeps it, and
     - adds `at` (everybody's place and the way they look, or null) and `clock` (the server's time in ms) to each action;
     - calls where.copy(), where.tick() and where.extra() below a few times a second: how the ghost walks, what happens because people stand somewhere
       or because time has passed, and what each phone may see just now. All they remember is in the `world` they are given. */
(function (root, factory) {
  const node = typeof module === "object" && module.exports, api = factory(node ? require("./tasks.js") : root.TooManyTasks, node ? require("./tale.js") : root.TooManyTale, node ? require("./ground.js") : root.TooManyGround, node ? require("./outfits.js") : root.TooManyOutfits, node ? require("./papers.js") : root.TooManyPapers);
  if (node) module.exports = api; else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (T, FILM, LAND, WEAR, PAPERS) {
  "use strict";

  /* Metres, x east, y north (towards the stage). The places and the errands are in tasks.js. */
  const { REGIONS, FLAMES, PLACES, TASKS, STORIES, STARTS } = T, OPEN = Object.keys(REGIONS).filter(k => REGIONS[k].open), KINDS = Object.keys(TASKS), SPARE = KINDS.filter(k => TASKS[k].steps[0] !== "open" && !TASKS[k].own && !TASKS[k].like), tales = s => T.TALES[s.tale].stories, distant = k => !!REGIONS[k].far, xy = ([x, y]) => ({ x, y });
  const PLACE = {
    gateY: -11.2, houseY: 10.9, doorstep: { x0: -1.9, y0: -13.9, x1: 1.9, y1: -11.6 }, threshold: { x0: -3.2, y0: -11.2, x1: 3.2, y1: -8.2 }, burner: { x: 0, y: -7.4, r: 1.5 },
    tables: [-4.8, -1.6, 1.6, 4.8].map(x => ({ x, y: -3.6 })), front: [-6.4, -3.2, 0, 3.2, 6.4].map(x => ({ x, y: -0.2 }))      // tea tables: the back row, and the front row that is kept for the dead
  };
  const at3 = id => { const [x, y, z] = PLACES[id].at; return { x, y, z }; }, spots = (k, wide = -1) => TASKS[k].on.filter(id => { const r = REGIONS[PLACES[id].region]; return r.open && (!r.far || wide >= (r.from || 0)); }), regionOf = p => OPEN.find(k => { const b = REGIONS[k].box; return p.x >= b[0] && p.x <= b[2] && p.y >= b[1] && p.y <= b[3]; }) || OPEN[0];
  /* How hard a night is: 0 for a group that is new to it. */
  /* Before the last step of a task one of three things has to be chosen; which is right changes every night, and a paper tells it. wrong: how long one waits after a wrong choice, while the ghost comes to the noise */
  const CHOICE = { of: 3, wrong: 9000 };
  const LEVELS = [{ ghost: 1, harm: 1 }, { ghost: 1.15, harm: 0.9 }, { ghost: 1.3, harm: 0.8 }];
  /* The three watches: how long each may last, how fast the ghost is, how long the converted must wait between two harms. When everybody has finished what a watch asks for, it ends `early` ms later. quiet: the ghost rests while the watchman beats his drum.
     pace: the second and the third watch are as long as these people need: so many times what the slowest of them took for the first one, between least and most. Too short, and nobody finishes; too long, and nothing that is broken matters.
     Without the rooms beyond the courtyard (WIDE) the second watch falls away: that is the short night. */
  const WATCH = { ms: [300000, 600000, 600000], ghost: [0.75, 0.9, 1.1], harm: [1.5, 1.2, 1], pace: { times: { 2: 2, 3: 1.55, 4: 1.4, 5: 1.32, 6: 1.27, 7: 1.25, 8: 1.22 }, least: 220000, most: 720000 }, early: 9000, quiet: 10000, last: 2 };
  /* tale: how long the opening film may last (tale.js), on the first night and on the later ones. It shows the way in through the gate, so the search begins right after it. 0: there is no film, and everybody meets at the gate first.
     work: a quiet step beside a friend's light, and `alone` times as long without. breaks: how many things may be broken or undone in one night. dark: when every lantern is out, one glows again */
  const NIGHT = { tale: [FILM.long, FILM.short, FILM.short], work: 9000, alone: 2, breaks: { 2: 1, 3: 2, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9 }, light: 3.6, raised: 5.2, laden: 2.3, sight: 14, gather: 45000, relight: 45000, dark: 8000, wind: { 2: [180000, 280000], 3: [150000, 230000], 4: [120000, 190000], 5: [90000, 150000], 6: [80000, 130000], 7: [75000, 120000], 8: [70000, 110000] } };
  /* The scene with the face (src/caught.js). It is for the ghost itself; the wind and a friend's breath mostly only put out the lantern, and nobody has it twice within `gap`. Whoever stops being human always has it. In the first full night with two real players it came about ten times, and after the third nobody was frightened any more (Winner, 26 December).
     wind, blow: how often these two still bring it, so that a scream goes on proving nothing */
  const FACE = { gap: 240000, wind: 0.15, blow: 0.25 };
  /* The gate, "trust or mistrust" (docs/manor-horror/one-long-night.md). lesson: on the first night each phone shows first what trust and mistrust do (createLesson in src/rules.js); settle: everybody takes their place; choose: how long they have; locked: what is left once all have chosen; fall: what each phone shows of its own choice.
     Then the ghost stands beside whoever has to face it: easy, alone, cold, hard, worst: for how long (meant for about 85, 60, 35, 15 and 6 of 100; the page makes the longer ones harder too), grace: before it listens */
  const GATE = { lesson: 16000, settle: 3000, choose: 30000, locked: 3000, fall: 9000, easy: 3500, alone: 5500, cold: 8000, hard: 11000, worst: 15000, grace: 1500, after: 1200 };
  /* how it ends for somebody, see outcome(). home: out at once; lost: a punishment at once; anything else: which test (GATE). Mistrusting a human is far worse than going alone, so that nobody mistrusts blindly; trusting the wrong one is lighter (Winner, 26 December, 19:11) */
  const ENDS = { together: "home", right: "home", tasks: "home", ally: "easy", fooled: "cold", wrong: "worst", alone: "hard", weak: "hard", apart: "hard", misled: "lost", spotted: "lost", late: "lost" };
  const PUNISH = { ms: 42000 };                                                   // whoever loses, for whatever reason, sees one of the punishments (src/punish.js, chosen by the phone). ms: how long the longest of them lasts; the night waits for it
  /* first: after waking up alone nobody is hunted for a while. The ghost: it comes for whoever is most alone, and walks only while nobody looks at it. A look holds it for a few seconds; then it is gone, and comes from somewhere else.
     close: in a small room it may begin nearer than the usual 6 metres, or it could never come there; then it stands still for `wait` ms, so that its drums are heard first.
     kept: how long it stays away from everybody after it has listened and gone past, back: after a look has sent it off. The fewer play, the longer, or the same person never has any peace (Winner, 26 December). begin: it starts at least this far from whoever it wants, if there is such a place, so that its music does not begin at once */
  const HUNT = { close: { apothecary: 4 }, wait: 1800, first: 75000, speed: { 2: 0.9, 3: 1.4, 4: 2.2, 5: 2.3, 6: 2.4, 7: 2.5, 8: 2.6 }, reach: 1.25, touch: 300, grace: 1500, still: 4500, longer: 900, kept: { 2: 60000, 3: 42000, 4: 30000, 5: 22000, 6: 18000, 7: 16000, 8: 15000 }, stare: 1800, held: 5000, back: { 2: 30000, 3: 20000, 4: 14000, 5: 10000, 6: 8000, 7: 7000, 8: 7000 }, begin: 10, door: 6000, caught: 40000, sent: 25000, sight: 15, half: 0.44, darkSight: 4, shiver: 6.5 };      // shiver: this near to it a living flame trembles. A dead one stands still
  /* No longer human. fate: how many the house may take tonight, [chance of none, one, two, ...]; with three or more at least two are always left. from: in the first watch it only takes the light; chance: whoever is touched after that wakes up as themselves or not; last: nobody is taken in the last seconds. point: how long two lanterns must be held out at the ghost to send it away */
  const TURN = { fate: { 2: [0.5, 0.5], 3: [0.25, 0.75], 4: [0.15, 0.45, 0.4], 5: [0.1, 0.45, 0.45], 6: [0.1, 0.3, 0.35, 0.25], 7: [0.1, 0.3, 0.35, 0.25], 8: [0.05, 0.25, 0.3, 0.25, 0.15] }, from: 1, chance: [0, 0.7, 0.85], last: 30000, point: 4000, aim: 0.24, far: 7, farTwo: 2.4 };
  /* What the converted can do, how long they wait before the next one, and what it costs the others. house: how likely the wind breaks something on a night when nobody is converted, so that a broken thing proves nothing */
  const HARM = { blow: 35000, blowReach: 2.6, wipe: 60000, call: 65000, calls: 8000, lies: 3, lie: 15000, noise: 3500, burn: 40000, scent: 5, house: 0.3 }, STOKE = 15000;
  /* What sabotage leaves behind. ms: how long; walk: wet footprints of the first moments after it, seen from `far`; hear: how near one must be to hear something break in a closet;
     from: with so many players a thread in their color, or a bit of their headdress, lies there as well: never both, never one that fits a single person. It shows in the light of a lantern, from `close`. loses: how often something is torn off at all. The night is long, and with a thread every time the converted were seen through too often */
  const TRACE = { ms: 20000, walk: 4000, far: 6, hear: 8, heard: 2500, from: 5, close: 5, loses: 0.4 };
  /* When somebody else is no longer human either, the converted are told so, but not at once and never who */
  const KIN = [40000, 50000];
  /* Asking for help: how long the place stays on everybody's map, and how long before the same person can ask again. If no friend with a light has come within `near` metres by then, the ghost comes to whoever called (Winner, 26 December).
     quick: whoever lit a friend's quiet step (still, back, stare, raise) to its end does their own next one in this time, once. The converted too: it gives nobody away. */
  const HELP = { ms: 30000, again: 35000, quick: 3000, near: 5 };
  /* A start of fright: whoever jumps or shakes the phone is heard, and the ghost comes to them at once. It is a trial, not a sentence: it still listens first, and whoever holds still is passed by. ms: how long it keeps looking for them; again: before the same person is heard again; near, speed: it begins closer than usual and runs */
  const FLINCH = { ms: 14000, again: 40000, near: 4, speed: 3.4 };
  /* After the film every lamp goes out, and each player wakes up somewhere else (tasks.js STARTS). least: how long the dark lasts; most: how long it waits for a phone that is still loading the rooms. Whoever is not ready by then wakes up in the courtyard.
     again: how long a page that was loaded again waits for the room it was in. hand: how long the page asks for a hand on a task before it is taken on. hear, tell: after so long without having found one, the thing can be heard, and the room is named */
  const WAKE = { least: 6000, most: 25000, again: 30000, hand: 2000, near: 3.6, hear: 45000, heard: 14, tell: 90000, yard: [[-0.45, -9.2], [0.45, -9.2], [-1.3, -9.7], [1.3, -9.7], [-0.45, -10.2], [0.45, -10.2], [-2.1, -9.4], [2.1, -9.4]] };
  /* The rooms beyond the courtyard. A phone says "far" once it has loaded them, and when all have, the way there opens for everybody at the same moment (s.wide). late: with less than this left before the bell nobody is sent there any more */
  const WIDE = { late: 110000 };
  /* Your own lantern, lit again at a fire of the house (FLAMES in tasks.js): held for this long. A friend does it at once */
  const FLAME = { hand: 5000 };
  const REACH = 2.0, HOLD_MS = 2600;

  const fail = msg => { throw new Error(msg); };
  const range = n => Array.from({ length: n }, (_, i) => i), pick = (a, rng) => a[Math.floor(rng() * a.length)], dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const near = (a, b, r) => !!a && !!b && dist(a, b) <= r, inside = (p, r) => !!p && p.x >= r.x0 && p.x <= r.x1 && p.y >= r.y0 && p.y <= r.y1;
  const turnTo = (p, q) => { const t = Math.atan2(q.x - p.x, q.y - p.y) - p.a; return Math.abs(Math.atan2(Math.sin(t), Math.cos(t))); };            // how far p would have to turn to look at q
  const here = s => range(s.n).filter(i => !s.away[i]), lit = s => here(s).filter(i => !s.out[i]);

  /* ---------------------------------------------------------------- a new night */
  function newGame(config, rng) {
    const n = Math.max(2, Math.min(8, (config && config.players) | 0 || 2)), given = (config && config.names) || [], o = (config && config.options) || {}, zero = () => Array(n).fill(0), no = () => Array(n).fill(false);
    const fate = TURN.fate[n], draw = rng(), quota = fate.findIndex((_, i) => draw < fate.slice(0, i + 1).reduce((a, b) => a + b, 0));
    const had = Array.isArray(o.avoid) ? o.avoid : [], fresh = range(T.TALES.length).filter(i => !had.includes(i));      // the tales in their order, then from the beginning again
    const s = {                                                                       // outfits: what each of them wears tonight (outfits.js). It is all the others know of them before the end
      n, names: range(n).map(i => (given[i] && String(given[i]).trim()) || "Player " + (i + 1)), options: { scares: o.scares === "soft" ? "soft" : "full", level: [0, 1, 2].includes(+o.level) ? +o.level : 0 }, phase: "book", tale: fresh.length ? fresh[0] : 0, outfits: WEAR.deal(n, rng), clock: 0, seed: Math.floor(rng() * 1e9),                       // seed: what lies about the house tonight, the same on every phone (scares.js)
      signed: no(), skipped: no(), away: no(), out: no(), wears: range(n).map(i => pick(range(n).filter(j => j !== i), rng)),                                // wears: whom the ghost looks like, on each phone
      tasks: range(n).map(() => ({ story: null, clue: null, since: 0, at: 0, list: [] })), starts: Array(n).fill(null),      // everybody's own task: nothing until they have found one (take). clue: the one they have heard of, and since when; then which errand comes next (at), and to which watch each belongs. starts: where they wake up
      watch: 0, began: 0, ends: 0,      // everybody's own task: which errand comes next (at), and to which watch each belongs
      far: no(), wide: false, broken: 0, opened: [], signs: [], done: [], next: 1, stoked: no(), asks: Array(n).fill(null), owed: no(), flinch: null, calm: zero(),
      quota: Math.max(0, quota), haunted: no(), ever: no(), weeps: false, ready: range(n).map(() => ({ blow: 0, wipe: 0, call: 0, lie: 0 })), lies: zero(), burnt: false, angry: null, took: zero(), traces: [], drops: Array(n).fill(null), kin: false, kinAt: 0,      // quota: how many may be taken tonight; ever: whom it has touched; weeps: the portrait (docs/manor-horror/one-long-night.md); traces: what sabotage has left lying about; drops: whether it is their color or their headdress that gives somebody away tonight
      sniff: null, held: zero(), fright: zero(), faced: Array(n).fill(-1e9), doomed: no(), bell: 0, visits: 0, passes: 0, sent: 0, choice: Array(n).fill(null), how: null, fates: null, trial: null, test: null, still: null, left: no(), story: [], result: null,
      tally: { relit: zero(), signs: zero(), harm: zero() },
      read: range(n).map(() => []), right: zero()      // read: the papers each has read, in order, and what each told them (tip); right: which of the three choices at the end of their task is the right one tonight
    };
    if (n > 2 && s.wears.every(w => w === s.wears[0] || w === s.wears[s.wears[0]])) s.wears[s.wears[0]] = pick(range(n).filter(j => j !== s.wears[0]), rng);
    return s;
  }
  function shuffle(a, rng) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  /* Every phone has the far rooms: the way there opens. */
  function widen(s, events) { const a = here(s); if (s.wide || !a.length || !["book", "tale", "gate", "dark", "search"].includes(s.phase) || !a.every(i => s.far[i])) return; s.wide = true; if (s.phase === "dark") s.ends = Math.max(s.clock + 500, s.began + WAKE.least); events.push({ type: "wide" }); }
  /* A task: is it finished, and is there something to do in this watch? carrying: in the second part the thing is in both hands, and the lantern hangs low */
  const finished = t => !!t.story && t.at >= t.list.length, open = (s, t) => !!t.story && !finished(t) && t.list[t.at][1] <= s.watch, carrying = (s, p) => { const t = s.tasks[p]; return s.phase === "search" && open(s, t) && t.list[t.at][1] === 1 && !!STORIES[t.story].thing; };
  /* ---- which steps somebody gets. The story says where one has to go and in which order; how it is done there is dealt anew for every player, so that a night is varied:
     no two steps in a row ask for the same, at most VARY.quiet of the twelve are only waiting, nobody has two tables, and two players have the same step only when there is nothing else left.
     swaps: so many places of a story may give way to others where nobody else has to go. The first step of a part and the very last one always stay as the story tells them */
  const VARY = { quiet: 3, swaps: 3, tries: 5 }, stem = k => T.like(k), still = k => T.QUIET.includes(T.kind(k)), table = k => T.TABLES.includes(stem(k)), rest = (s, who) => here(s).filter(i => i !== who).flatMap(i => s.tasks[i].list.map(([k]) => k));
  function dull(l, others) {                                                      // how dull a list of steps is. Under 100: none of the rules is broken
    let v = 0; const n = {}, quiet = l.filter(still).length; if (quiet > VARY.quiet) v += 400 * (quiet - VARY.quiet); l.forEach((k, i) => { const q = T.kind(k); if (i && T.kind(l[i - 1]) === q) v += 1000; n[q] = (n[q] || 0) + 1; if (others.includes(k)) v += 12; }); for (const q in n) v += 4 * (n[q] - 1) ** 2; return v;
  }
  function deal(s, who, list, rng) {
    const others = rest(s, who), theirs = new Set(others.map(stem)), l = list.map(q => q.slice()), last = l.length - 1; let left = VARY.swaps;
    for (const i of shuffle(range(l.length), rng)) {                              // the same place as a friend: somewhere else
      const [k, w] = l[i]; if (!left || i === last || !i || l[i - 1][1] !== w || TASKS[k].prop || !theirs.has(stem(k))) continue; const mine = l.map(q => stem(q[0])), a = SPARE.filter(q => !mine.includes(q) && !theirs.has(q) && !(T.TABLES.includes(q) && mine.some(m => T.TABLES.includes(m))) && spots(q, s.far[who] ? w : -1).length); if (a.length) { l[i][0] = pick(a, rng); left--; }
    }
    let best = null; for (let n = 0; n < VARY.tries && !(best && best.v < 1); n++) {
      const a = l.map(([k], i) => (i === last ? k : pick(T.ways(stem(k)), rng)));
      for (let turn = 0; turn < 3; turn++) for (let i = 0; i < last; i++) { let b = null; for (const k of T.ways(stem(l[i][0]))) { a[i] = k; const v = dull(a, others) + rng(); if (!b || v < b.v) b = { k, v }; } a[i] = b.k; }      // each step in its turn gets the way that suits the others best
      const v = dull(a, others); if (!best || v < best.v) best = { v, a };
    }
    return l.map(([, w], i) => [best.a[i], w]);
  }
  /* one step that comes in between, instead of something broken or undone. k: at the same place again if that can be done another way */
  function extraStep(s, who, at, w, k, rng) {
    const t = s.tasks[who], l = t.list.map(q => q[0]), others = rest(s, who), some = SPARE.filter(q => !l.some(m => stem(m) === q) && !(T.TABLES.includes(q) && l.some(table))).flatMap(T.ways), a = (k ? T.ways(stem(k)).filter(q => q !== k) : []).concat(some).filter(q => spots(q, s.far[who] ? w : -1).length);
    const v = q => (k && stem(q) !== stem(k) ? 90 : 0) + (at && T.kind(l[at - 1]) === T.kind(q) ? 1000 : 0) + (at < l.length && T.kind(l[at]) === T.kind(q) ? 1000 : 0) + (still(q) ? 60 : 0) + (others.includes(q) ? 12 : 0) + 8 * l.filter(m => T.kind(m) === T.kind(q)).length + 6 * rng(); return a.map(q => ({ q, v: v(q) })).sort((x, y) => x.v - y.v)[0].q;
  }
  /* The next errand of a player's task: a good way off, where nothing else is painted. When there is no room for it just now, it is done another way or somewhere else. */
  const sign = (s, who, task, place, more) => { const z = Object.assign({ id: s.next++, who, task, place }, at3(place), { step: 0, hits: 0 }, more); s.signs.push(z); return z; };
  function newSign(s, who, rng, from) {
    const t = s.tasks[who]; if (!open(s, t) || s.signs.some(z => z.who === who && !z.lie)) return; const wide = s.far[who] && (s.watch < WATCH.last || s.ends - s.clock > WIDE.late) ? s.watch : -1, end = t.at === t.list.length - 1;
    const free = (k, strict) => (goes(k, wide) ? spots(k, wide) : []).filter(id => !s.signs.some(z => z.place === id) && !(TASKS[k].steps[0] === "open" && s.opened.includes(id)) && !(strict && from && from.place === id)); let k = t.list[t.at][0], a = free(k, true);
    if (!a.length) a = free(k); if (!a.length && TASKS[k].steps[0] === "open") { s.opened = s.opened.filter(id => s.signs.some(z => z.place === id && z.step)); a = free(k); }
    if (!a.length) {                                                              // what is behind a shut door, or taken: as near as possible to what the story wants
      const l = t.list.map(q => q[0]), others = rest(s, who), before = t.at ? T.kind(l[t.at - 1]) : "", after = end ? "" : T.kind(l[t.at + 1]), v = q => (stem(q) === stem(k) ? 0 : 20) + (T.kind(q) === before ? 100 : 0) + (T.kind(q) === after ? 80 : 0) + (stem(q) !== stem(k) && l.some(m => stem(m) === stem(q)) ? 60 : 0) + (stem(q) !== stem(k) && table(q) && l.some((m, i) => i !== t.at && table(m)) ? 60 : 0) + (still(q) ? 30 : 0) + (others.includes(q) ? 10 : 0) + rng();
      k = (end ? SPARE : SPARE.flatMap(T.ways)).concat(TASKS[k].prop ? [] : T.ways(stem(k))).filter(q => free(q).length).map(q => ({ q, v: v(q) })).sort((x, y) => x.v - y.v)[0].q; a = free(k); if (!end) t.list[t.at][0] = k;
    }
    const far = from ? a.filter(id => dist(at3(id), from) > 6) : [], place = pick(far.length ? far : a, rng); s.done = s.done.filter(z => z.place !== place); const z = sign(s, who, k, place); if (!t.asked && end) { z.ask = range(CHOICE.of); z.wait = 0; }
  }
  /* A task that moves on: this step of it is done, and the next one is somewhere else. False when it was the last one, or only painted there by somebody. */
  const goes = (k, wide) => !(TASKS[k].go || []).some(l => !l.some(id => { const r = REGIONS[PLACES[id].region]; return !r.far || wide >= (r.from || 0); }));
  function onward(s, z, events, rng) {
    const t = TASKS[z.task], l = (t.go || [])[z.step]; if (z.lie || !l) return false; const o = l.filter(id => id !== z.place), a = o.filter(id => !s.signs.some(q => q !== z && q.place === id)), old = z.place; z.home = z.home || z.place; z.place = pick(a.length ? a : o, rng); Object.assign(z, at3(z.place)); z.step++; z.hits = 0; if (t.within) z.until = s.clock + t.within;
    s.done = s.done.filter(q => q.place !== z.place); events.push({ type: "onward", seat: z.who, task: z.task, from: old, to: z.place, step: z.step }); return true;
  }
  /* spilt on the way, or too slow for the second door: from the beginning */
  function again(s, z, events) { const x = z.x, y = z.y; z.place = z.home; Object.assign(z, at3(z.place)); z.step = z.hits = 0; delete z.until; events.push({ type: "again", seat: z.who, task: z.task, x, y }); }
  /* A sign has been done, and the task goes on. */
  function mark(s, z, events, rng) {
    s.signs = s.signs.filter(q => q !== z); if (z.lie) { s.angry = { x: z.x, y: z.y, until: s.clock + 6000 }; events.push({ type: "lured", seat: z.who, x: z.x, y: z.y }); return; }
    const t = s.tasks[z.who], part = t.list[t.at][1]; t.at++; if (!s.watch && !s.took[z.who] && !open(s, t)) s.took[z.who] = s.clock - s.began; tell(s, "did", z.who, null, z.task); s.tally.signs[z.who]++; s.done.push({ id: z.id, task: z.task, place: z.place, x: z.x, y: z.y, z: z.z, who: z.who, part }); events.push({ type: "mark", seat: z.who, x: z.x, y: z.y }); if (finished(t)) tell(s, "ready", z.who); newSign(s, z.who, rng, z); settle(s, events, rng);
  }
  /* Something that somebody needed is gone. The house has another one, but it takes one step more. It hurts, and cannot decide a night by itself: NIGHT.breaks is the most in one night. */
  function lost(s, z, rng) { s.signs = s.signs.filter(q => q !== z); const t = s.tasks[z.who], w = t.list[t.at][1]; t.list.splice(t.at, 0, [extraStep(s, z.who, t.at, w, null, rng), w]); newSign(s, z.who, rng, z); }
  function undone(s, z, rng) { const t = s.tasks[z.who], busy = s.signs.some(q => q.who === z.who && !q.lie) ? 1 : 0; t.list.splice(t.at + busy, 0, [extraStep(s, z.who, t.at + busy, z.part, z.task, rng), z.part]); newSign(s, z.who, rng); }
  /* a quiet step is done: what its owner had to their credit is used up, and whoever lit it has something to their credit now */
  const helped = (s, at, z) => { s.owed[z.who] = false; here(s).forEach(q => { if (q !== z.who && lights(s, at, z, q)) s.owed[q] = true; }); }, byHand = t => !!t.hand && !t.loud;
  const verb = z => TASKS[z.task].steps[z.step], fragile = z => TASKS[z.task].breaks && z.step > 0 && !z.lie, secret = (s, z) => TASKS[z.task].breaks && z.step === 0 && !z.lie && !z.bust && !s.opened.includes(z.place), slow = (s, ms) => Math.round(ms * LEVELS[s.options.level].harm * WATCH.harm[s.watch]);
  /* What really happened, for the end of the night: k, whose, when, by whom, which errand, and where they stood */
  const tell = (s, k, seat, by, task) => { s.story.push(Object.assign({ k, seat, t: Math.max(0, s.clock - s.began) }, by === undefined || by === null ? {} : { by }, task ? { task } : {})); if (s.story.length > 160) { const i = s.story.findIndex(x => !["caught", "ready", "begin", "drum"].includes(x.k)); s.story.splice(Math.max(0, i), 1); } };      // who was taken when, and who finished when, is never dropped: the last page needs it

  /* ---------------------------------------------------------------- what can happen */
  function darken(s, q, events, dir) { if (s.out[q]) return; s.out[q] = true; if (s.sniff && s.sniff.seat === q) s.sniff = null; events.push({ type: "lanternOut", seat: q, dir: dir === undefined ? null : Math.round(dir * 100) / 100 }); }
  /* Something breaks by itself, or by somebody's hand: first a thing that lies there found, then one that is still hidden. Who did it is told only at the end. */
  function shatter(s, z, by, events, rng) { s.broken++; tell(s, "break", z.who, by, z.task); if (z.step > 0) { lost(s, z, rng); events.push({ type: "shattered", seat: z.who, x: z.x, y: z.y, task: z.task }); } else { z.bust = true; s.crack = { x: z.x, y: z.y, t: s.clock }; events.push({ type: "hush" }); } }      // where it broke only those near it learn (extra)
  /* What somebody loses at the place. The same kind all night, so that two finds never add up to one person */
  function trace(s, p, me, rng) {
    if (!s.drops[p]) { const fits = f => here(s).filter(i => f(s.outfits[i]) === f(s.outfits[p])).length > 1, l = s.n < TRACE.from ? [] : [["hue", o => o % 4], ["hat", o => o >> 2]].filter(([, f]) => fits(f)).map(([k]) => k); s.drops[p] = l.length ? l[(s.seed + p) % l.length] : "none"; }
    const o = s.outfits[p], k = rng() < TRACE.loses ? s.drops[p] : null; s.traces = s.traces.filter(q => q.until > s.clock).concat({ id: s.next++, seat: p, t: s.clock, until: s.clock + TRACE.ms, x: Math.round(me.x * 10) / 10, y: Math.round(me.y * 10) / 10, what: k === "hue" ? "hue_" + (o % 4) : k === "hat" ? "hat_" + (o >> 2) : null });
  }
  /* The lamps go out, and everybody is brought somewhere else, as far apart as it goes. */
  function dark(s, events, rng) {
    const a = here(s); let best = null; for (let k = 0; k < 6; k++) { const l = shuffle(STARTS.slice(), rng).slice(0, s.n), w = Math.min(...l.flatMap((p, i) => l.slice(i + 1).map(q => Math.hypot(p[0] - q[0], p[1] - q[1])))); if (!best || w > best.w) best = { l, w }; }
    s.starts = range(s.n).map(i => ({ x: best.l[i][0], y: best.l[i][1], a: best.l[i][2] })); s.phase = "dark"; s.began = s.clock; s.ends = s.clock + (a.every(i => s.far[i]) ? WAKE.least : WAKE.most); events.push({ type: "phase", phase: "dark" });
  }
  function search(s, events, rng) {
    s.phase = "search"; s.watch = 0; s.began = s.clock; s.ends = s.clock + WATCH.ms[0]; range(s.n).forEach(i => { if (!s.far[i]) s.starts[i] = { x: WAKE.yard[i][0], y: WAKE.yard[i][1], a: 0 }; }); here(s).forEach(i => hint(s, i, s.starts[i], rng)); events.push({ type: "phase", phase: "search" });
  }
  /* What somebody hears of a task: the nearest one that is free, that nobody else has heard of, and that does not lie where somebody wakes up. A phone without the far rooms hears only of the yard. */
  function hint(s, who, from, rng) {
    const t = s.tasks[who]; if (t.story) return; const place = k => PLACES[STORIES[k].begin], spot = p => (p ? T.area(regionOf(p), p.x, p.y) : ""), taken = here(s).map(i => s.tasks[i].story), said = here(s).filter(i => i !== who).map(i => s.tasks[i].clue), woke = here(s).filter(i => s.starts[i]).map(i => spot(s.starts[i]));
    const p = from || { x: 0, y: 0 }, l = tales(s).filter(k => !taken.includes(k)).map(k => { const at = at3(STORIES[k].begin); return { k, v: (s.far[who] || !distant(place(k).region) ? 0 : 1000) + (said.includes(k) ? 300 : 0) + (spot(at) === spot(p) ? 150 : !s.clock || s.clock - s.began > 1000 ? 0 : woke.includes(spot(at)) ? 100 : 0) + (regionOf(at) === regionOf(p) ? 0 : 25) + dist(at, p) + 6 * rng() }; }).sort((a, b) => a.v - b.v); t.clue = l.length ? l[0].k : null; t.since = s.clock;
  }
  /* What a paper tells its reader about their own task, besides the story: where it lies, in which closet, the right choice at its end, and otherwise a warning. Everything can be done without it, only slower and with more noise. */
  function tip(s, p) {
    const t = s.tasks[p], l = s.read[p], z = s.signs.find(z => z.who === p && !z.lie);
    if (!t.story && t.clue && s.clock - t.since < WAKE.tell) { const q = at3(STORIES[t.clue].begin); t.since = Math.min(t.since, s.clock - WAKE.tell - 1); return { k: "begin", story: t.clue, area: T.area(regionOf(q), q.x, q.y) }; }
    if (z && secret(s, z) && !l.some(q => q.k === "closet" && q.place === z.place)) return { k: "closet", task: z.task, place: z.place };
    if (t.story && !finished(t) && !t.asked && !l.some(q => q.k === "choice")) return { k: "choice", story: t.story, pick: s.right[p] };
    const w = l.filter(q => q.k === "warn").length; return w < PAPERS.WARN ? { k: "warn", n: (s.seed + p + w) % PAPERS.WARN + 1 } : { k: "" };
  }
  /* Somebody has held their hand on it: from now on it is theirs, and nobody else finds it. */
  function take(s, p, k, rng) {
    const t = s.tasks[p]; t.story = k; t.at = 0; t.clue = null; t.asked = false; s.right[p] = Math.floor(rng() * CHOICE.of); t.list = deal(s, p, STORIES[k].parts.flatMap((l, w) => l.map(q => [q, w])).filter(([, w]) => w !== 1 || !s.short), rng); newSign(s, p, rng, at3(STORIES[k].begin)); tell(s, "begin", p);
    here(s).forEach(i => { if (s.tasks[i].clue === k) hint(s, i, at3(STORIES[k].begin), rng); });
  }
  const long = s => Math.round(Math.max(WATCH.pace.least, Math.min(WATCH.pace.most, (s.pace || WATCH.ms[0]) * WATCH.pace.times[s.n])));
  /* The watchman beats his drum. After the last watch the gate bell rings, and the ghost is gone. */
  function drum(s, events, rng) {
    s.sniff = s.angry = s.flinch = null; if (s.watch >= WATCH.last) { s.phase = "home"; s.ends = s.clock + NIGHT.gather; s.out.fill(false); s.signs = []; s.asks.fill(null); s.traces = []; s.kin = here(s).filter(i => s.haunted[i]).length > 1; punish(s); events.push({ type: "phase", phase: "home" }); return; }
    if (!here(s).some(i => s.far[i]) && s.watch === 0) { s.short = true; s.pace = Math.max(...here(s).map(i => s.took[i] || WATCH.ms[0])); s.watch = 1; s.tasks.forEach(t => { t.list = t.list.filter(([, part], i) => part !== 1 || i < t.at); }); } if (!s.watch) s.pace = Math.max(...here(s).map(i => s.took[i] || WATCH.ms[0])); s.watch++; tell(s, "drum", null); s.ends = s.clock + long(s); s.opened = s.opened.filter(id => s.signs.some(z => z.place === id && z.step)); if (s.watch === WATCH.last) s.weeps = s.n > 2 && here(s).some(i => s.haunted[i]) && s.ever.filter(Boolean).length > 1;
    here(s).forEach(i => { if (!s.tasks[i].story && !s.far[i]) take(s, i, s.tasks[i].clue, rng); else newSign(s, i, rng); }); events.push({ type: "watch", watch: s.watch });
  }
  function settle(s, events, rng) {                                               // after anything that may have completed a step
    const a = here(s); if (!a.length || s.phase === "over") return; if (s.sniff && (s.phase !== "search" || !a.includes(s.sniff.seat) || s.out[s.sniff.seat])) s.sniff = null;
    if (s.phase === "book" && a.every(i => s.signed[i])) { const film = NIGHT.tale ? NIGHT.tale[s.options.level] : 0; s.phase = film ? "tale" : "gate"; s.began = s.clock; s.ends = s.clock + film; events.push({ type: "phase", phase: s.phase }); }
    if (s.phase === "tale" && a.every(i => s.skipped[i])) dark(s, events, rng);
    if (s.phase === "search" && a.every(i => s.tasks[i].story && !open(s, s.tasks[i]))) s.ends = Math.min(s.ends, s.clock + WATCH.early);
    if (s.phase === "choice" && waits(s).every(i => s.choice[i])) s.ends = Math.min(s.ends, s.clock + GATE.locked);
  }
  /* the scene with the face, if it is time for it again. must: for whoever stops being human */
  function face(s, q, wanted, must) { if (must || wanted && s.clock - s.faced[q] > FACE.gap) { s.fright[q]++; s.faced[q] = s.clock; } }
  /* The ghost has touched somebody. Their lantern dies, and everybody sees and hears the same. Whether they are still human only their own phone says. */
  function taken(s, q, events, rng) {
    s.visits++; s.sniff = null; s.ever[q] = true; const bad = here(s).filter(i => s.haunted[i]).length, humans = here(s).length - bad; darken(s, q, events);
    const may = s.watch >= TURN.from && bad < Math.min(s.quota, s.watch) && humans > (here(s).length > 2 ? 2 : 1) && !(s.watch === WATCH.last && s.clock > s.ends - TURN.last);
    if (!may || rng() >= TURN.chance[s.watch]) { face(s, q, true); tell(s, "touched", q); return settle(s, events, rng); }
    const w = () => s.clock + 12000 + Math.floor(rng() * 10000); face(s, q, true, true); s.haunted[q] = true; s.lies[q] = HARM.lies; s.ready[q] = { blow: w(), wipe: w(), call: w(), lie: w() }; if (bad > 0) s.kinAt = s.clock + KIN[0] + Math.floor(rng() * KIN[1]); tell(s, "caught", q); settle(s, events, rng);
  }

  /* ---------------------------------------------------------------- the gate: trust or mistrust
     choice[i]: { seat, trust }, seat -1: alone; null: has not chosen, which means the same.
     Winner's rules of 26 December, 19:06 to 19:12. Everybody chooses in secret and at the same time, and each result follows only from one's own choice, with one exception: a converted player whom anybody mistrusts has lost. Nobody learns anything of the others before all are done.
     A human whose task is not finished at the last bell never gets here (punish). A human who trusts a human, or finds a converted player, is out. Trusting a converted player, going alone and mistrusting a human mean a test, each harder than the one before.
     A converted player who was not found is out when no human at all has finished. If some have, they may trust another converted player: the easy test when at least as many humans as there are converted have not finished, the hard one when not. Alone: the hard one. Every other choice loses. */
  function outcome(present, haunted, ready, choice) {
    const bad = present.filter(i => haunted[i]), good = present.filter(i => !haunted[i]), undone = good.filter(i => !ready[i]).length, at = i => { const c = choice[i]; return !c || c.seat === i || !present.includes(c.seat) ? null : c; };
    const seen = i => present.some(j => { const c = at(j); return c && c.seat === i && !c.trust; });
    return haunted.map((evil, i) => {
      if (!present.includes(i)) return null; const c = at(i); if (evil) return seen(i) ? "spotted" : undone === good.length ? "tasks" : !c ? "apart" : !c.trust || !haunted[c.seat] ? "misled" : undone >= bad.length ? "ally" : "weak";
      if (!ready[i]) return "late"; return !c ? "alone" : c.trust ? (haunted[c.seat] ? "fooled" : "together") : haunted[c.seat] ? "right" : "wrong";
    });
  }
  /* The last bell: a human who has not finished loses at once, wherever they stand, and nobody meets them at the gate */
  const waits = s => here(s).filter(i => !s.doomed[i]);
  function punish(s) {
    s.bell = s.clock; const l = here(s).filter(i => !s.haunted[i] && !finished(s.tasks[i])); l.forEach(i => { s.doomed[i] = true; }); if (l.length && !waits(s).length) s.ends = s.clock + PUNISH.ms;
  }
  function fall(s, events) {
    const a = here(s); s.how = outcome(a, s.haunted, s.tasks.map(finished), s.choice); const single = waits(s).length < 2 /* nobody else came: going alone is not a choice then, and the test is the middle one */; s.trial = s.how.map(h => (h && GATE[h === "alone" && single ? "alone" : ENDS[h]]) || 0); s.fates = s.how.map(h => (!h ? null : ENDS[h] === "home" ? "leaves" : ENDS[h] === "lost" ? "stays" : "ghost"));
    a.forEach(i => { const c = s.choice[i]; if (s.how[i] === "late") tell(s, "late", i); else if (!c || c.seat < 0) tell(s, "run", i); else tell(s, c.trust ? "trust" : "mistrust", c.seat, i); }); a.forEach(i => { if (["spotted", "tasks"].includes(s.how[i])) tell(s, s.how[i], i); });
    s.test = s.trial.slice(); s.still = s.trial.map(t => (t ? true : null));      // for the last page: how long the test of each was, and who held still
    const most = Math.max(...s.trial); s.phase = "fall"; s.fell = s.clock; s.ends = s.clock + GATE.fall + Math.max(most ? GATE.grace + most + GATE.after : 0, s.how.some((h, i) => ENDS[h] === "lost" && !s.doomed[i]) ? PUNISH.ms : 0); if (s.doomed.some(Boolean)) s.ends = Math.max(waits(s).length ? s.ends : s.clock, s.bell + PUNISH.ms);      /* the punishment of a late one has run since the bell. Only late ones: nothing is left to wait for */ events.push({ type: "phase", phase: "fall" });
  }
  function dawn(s, events) {
    const a = here(s); s.fates = s.fates.map((f, i) => (!a.includes(i) ? null : f === "ghost" ? "leaves" : f)); s.left = s.fates.map((f, i) => a.includes(i) && f !== "leaves"); a.forEach(i => { if (s.left[i] && s.how[i] === "fooled") tell(s, "took", i, s.choice[i].seat); else if (s.left[i]) tell(s, "stays", i); });
    const out = a.filter(i => !s.left[i]), bad = out.some(i => s.haunted[i]); s.phase = "over"; s.sniff = null; s.result = { won: out.length > 0 && !bad, why: bad ? "many" : out.length ? "home" : a.length === 2 ? "both" : "time", haunted: range(s.n).filter(i => s.haunted[i]), left: range(s.n).filter(i => s.left[i]), ready: range(s.n).filter(i => finished(s.tasks[i])), how: s.how.slice(), choice: a.reduce((l, i) => { const c = s.choice[i]; if (c && !s.doomed[i]) l[i] = { seat: c.seat, trust: c.trust }; return l; }, Array(s.n).fill(null)), trial: s.test.map(t => t || null), held: s.still.slice(), out: range(s.n).map(i => a.includes(i) ? !s.left[i] : null), at: s.clock }; events.push({ type: "over" });
  }

  const me0 = (at, p) => at[p] || null;
  function act(state, p, action, rng) {
    if (!action || typeof action.type !== "string") fail("Choose a valid action.");
    if (state.phase === "over") fail("The night is already over.");
    const s = JSON.parse(JSON.stringify(state)), events = [], t = action.type, at = Array.isArray(action.at) ? action.at : [], done = () => { for (const x of s.story) if (x.x === undefined) { const q = at[x.by === undefined ? x.seat : x.by]; x.x = q ? Math.round(q.x * 10) / 10 : null; x.y = q ? Math.round(q.y * 10) / 10 : null; } return { state: s, events }; }; if (action.clock > s.clock) s.clock = action.clock;
    if (p === null) {                                                             // the house itself: time, or something that happened because people stood somewhere
      const q = action.target, who = here(s).includes(q);
      if (t === "told" && s.phase === "tale") dark(s, events, rng);
      else if (t === "woke" && s.phase === "dark") search(s, events, rng);
      else if (t === "doorOpens" && s.phase === "gate") { events.push({ type: "doorOpens" }); dark(s, events, rng); }
      else if (t === "watch" && s.phase === "search") drum(s, events, rng);
      else if (t === "gather" && s.phase === "home" && waits(s).length < 2) { s.choice.fill(null); fall(s, events); }      // one or none: nothing to choose
      else if (t === "gather" && s.phase === "home") { s.phase = "choice"; s.choice.fill(null); s.ends = s.clock + (s.options.level ? 0 : GATE.lesson) + GATE.settle + GATE.choose; events.push({ type: "phase", phase: "choice" }); }      // whoever is still on the way is brought to the gate: nobody is shut out for being slow
      else if (t === "fall" && s.phase === "choice") fall(s, events);
      else if (t === "heard" && s.phase === "fall" && who && s.fates[q] === "ghost") { s.fates[q] = "stays"; s.still[q] = false; s.trial[q] = 0; s.ends = Math.max(s.ends, s.clock + PUNISH.ms); events.push({ type: "hush" }); }      // the others learn nothing of it. alone with the ghost, and it has heard something
      else if (t === "dawn" && s.phase === "fall") dawn(s, events);
      else if (s.phase !== "search") fail("Nothing happens.");
      /* It has come within arm's reach and listens. Whoever keeps still is passed by; whoever walks, turns, lifts a lantern or trembles is touched. */
      else if (t === "sniff" && !s.sniff && who && !s.out[q] && !s.haunted[q]) { s.flinch = null; s.sniff = { seat: q, ms: HUNT.still + HUNT.longer * Math.min(3, s.held[q]) }; events.push({ type: "hush" }); }
      /* a call for help has run out and no friend stands there: something else comes, as after a start of fright. Never to the converted, and their phone says nothing either */
      else if (t === "unanswered" && who && s.asks[q] && !s.asks[q].over) { s.asks[q].over = true; if (!action.came && !s.haunted[q] && !s.out[q] && !s.sniff && !(s.flinch && s.flinch.until > s.clock)) { s.flinch = { seat: q, until: s.clock + FLINCH.ms, call: true }; events.push({ type: "hush" }); } }
      else if (t === "passed" && s.sniff) { s.held[s.sniff.seat]++; s.sniff = null; s.passes++; events.push({ type: "hush" }); }
      else if (t === "taken" && who && !s.out[q] && !s.haunted[q]) taken(s, q, events, rng);
      else if (t === "mark") { const z = s.signs.find(z => z.id === action.id); if (!z) fail("Nothing happens."); if (!z.lie && !["open", "strike", "reach"].includes(verb(z))) helped(s, at, z); if (!onward(s, z, events, rng)) mark(s, z, events, rng);
      } else if (t === "late") { const z = s.signs.find(z => z.id === action.id && z.until); if (!z) fail("Nothing happens."); again(s, z, events); s.angry = { x: z.x, y: z.y, until: s.clock + HARM.noise, noise: true };
      } else if (t === "send") { s.sent++; s.sniff = s.flinch = null; const w = here(s); s.wears = range(s.n).map(i => { const o = w.filter(j => j !== i); return o.length ? pick(o, rng) : s.wears[i]; }); events.push({ type: "sent" }); }      // held out at the ghost: it goes, and comes back with another face
      else if (t === "wind") { const a = lit(s), things = s.signs.filter(z => fragile(z) || secret(s, z)); if (!s.haunted.some(Boolean) && s.watch && things.length && s.broken < NIGHT.breaks[s.n] && rng() < HARM.house) shatter(s, pick(things, rng), null, events, rng); else if (a.length > 1) { const i = pick(a, rng); face(s, i, rng() < FACE.wind); tell(s, "wind", i); darken(s, i, events, rng() * 6.28); } }      // now and then it is only the wind, with the same fright, so that a scream proves nothing
      else if (t === "kin") { s.kin = here(s).filter(i => s.haunted[i]).length > 1; s.kinAt = 0; events.push({ type: "hush" }); }
      else if (t === "glow" && who && s.out[q]) { s.out[q] = false; events.push({ type: "relit", seat: q, by: null }); }
      else fail("Nothing happens.");
      return done();
    }
    if (!Number.isInteger(p) || p < 0 || p >= s.n) fail("Unknown player.");
    if (t === "away") {
      if (!s.away[p]) { s.away[p] = true; s.signs = s.signs.filter(z => z.who !== p); s.asks[p] = null; events.push({ type: "away", seat: p }); if (here(s).length && here(s).every(i => s.out[i])) s.out.fill(false); s.choice.forEach((c, i) => { if (c && c.seat === p) s.choice[i] = null; }); if (s.phase === "choice") s.ends = Math.max(s.ends, s.clock + 6000); widen(s, events); settle(s, events, rng); }
      return done();
    }
    if (s.away[p]) { s.away[p] = false; s.signed[p] = s.skipped[p] = true; s.out[p] = false; if (s.phase === "search") { if (!s.tasks[p].story) hint(s, p, me0(at, p), rng); newSign(s, p, rng); } events.push({ type: "back", seat: p }); } if (t === "back") return done();
    if (t === "far") { if (!s.far[p]) { s.far[p] = true; widen(s, events); if (s.phase === "search" && !s.tasks[p].story) hint(s, p, me0(at, p), rng); } return done(); }
    if (t === "sign") { if (s.phase !== "book") fail("The guest book is closed."); if (!s.signed[p]) { s.signed[p] = true; events.push({ type: "signed", seat: p }); settle(s, events, rng); } return done(); }
    if (t === "skip") { if (s.phase === "tale" && !s.skipped[p]) { s.skipped[p] = true; events.push({ type: "skipped", seat: p }); settle(s, events, rng); } return done(); }      // when everybody has skipped the film, it is over

    if (t === "choose") {                                                         // { target, trust }, target -1: alone. It can be changed until the time is up, and nobody else learns that you have chosen
      const q = action.target; if (s.phase !== "choice" || s.doomed[p]) fail("Not now."); if (q !== -1 && (!Number.isInteger(q) || q === p || !waits(s).includes(q))) fail("Choose somebody who is here."); s.choice[p] = { seat: q, trust: q >= 0 && !!action.trust }; settle(s, events, rng); events.push({ type: "hush" }); return done();
    }
    if (s.phase !== "search") fail("Not now."); const q = action.target, me = at[p], ghostly = () => { if (!s.haunted[p]) fail("You would never do that."); }, wait = k => { if (s.clock < s.ready[p][k]) fail("Not yet."); };
    if (t === "relight") {
      if (!Number.isInteger(q) || q < 0 || q >= s.n || q === p) fail("Choose a friend whose lantern is out.");
      if (!s.out[q]) fail("Their lantern is burning."); if (s.out[p]) fail("Your own lantern is out. A friend has to come to you."); if (!near(me, at[q], REACH)) fail("Walk closer to them first.");
      s.out[q] = false; tell(s, "relit", q, p); s.tally.relit[p]++; events.push({ type: "relit", seat: q, by: p });
    } else if (t === "kindle") {                                                  // your own lantern at a fire of the house. The phone holds the button for FLAME.hand; nobody is thanked for it
      const F = FLAMES[action.id]; if (!F || !near(me, { x: F.at[0], y: F.at[1] }, F.r)) fail("Walk up to it first."); if (!s.out[p]) fail("Your lantern is burning.");
      s.out[p] = false; events.push({ type: "relit", seat: p, by: p });
    } else if (t === "take") {                                                    // a hand on something that somebody of the house left undone
      const k = action.story; if (!tales(s).includes(k) || !near(me, at3(STORIES[k].begin), PLACES[STORIES[k].begin].r)) fail("Walk up to it first."); if (s.out[p]) fail("Your own lantern is out. A friend has to come to you."); if (s.tasks[p].story) fail("You have a task already."); if (s.tasks.some((q, i) => !s.away[i] && q.story === k)) fail("Somebody has it already.");
      take(s, p, k, rng); events.push({ type: "hush" }); settle(s, events, rng);
    } else if (t === "read") {                                                    // a paper that lies about the house (papers.js). It shows the next piece of the story, and only its reader knows that they have it
      const q = PAPERS.tonight(s.seed).find(q => q.id === action.id); if (!q || q.from > s.watch || !near(me, q, PAPERS.NEAR + 0.4)) fail("Walk up to it first."); if (s.out[p]) fail("Your own lantern is out. A friend has to come to you.");
      if (s.read[p].length < PAPERS.PIECES && !s.read[p].some(k => k.id === q.id)) s.read[p].push(Object.assign(tip(s, p), { id: q.id })); events.push({ type: "hush" });
    } else if (t === "answer") {                                                  // the choice before the last step of a task. A wrong one is heard by the ghost and costs time; the right one at the first try makes the step short
      const z = s.signs.find(z => z.who === p && z.ask), k = action.pick; if (!z || !near(me, z, PLACES[z.place].r)) fail("Walk up to it first."); if (s.out[p]) fail("Your own lantern is out. A friend has to come to you."); if (!z.ask.includes(k)) fail("Choose something else."); if (s.clock < z.wait) fail("Not yet.");
      const ok = k === s.right[p]; if (ok) { if (z.ask.length === CHOICE.of) { if (verb(z) === "strike") z.hits = Math.max(z.hits, TASKS[z.task].n - 1); else s.owed[p] = true; } s.tasks[p].asked = true; delete z.ask; delete z.wait; } else { z.ask = z.ask.filter(i => i !== k); z.wait = s.clock + CHOICE.wrong; s.angry = { x: z.x, y: z.y, until: s.clock + HARM.noise, noise: true }; } events.push({ type: "hush" });      // the phone sees in its own errand what came of it
    } else if (t === "touch") {                                                   // strike the drum, knock at a door, open a closet
      const id = action.place, P = PLACES[id]; if (!P || !near(me, at3(id), P.r)) fail("Walk up to it first."); if (s.out[p]) fail("Your own lantern is out. A friend has to come to you.");
      const z = s.signs.find(z => z.place === id && (z.who === p || verb(z) === "open")), noise = () => { if (!(s.angry && s.angry.until > s.clock + HARM.noise)) s.angry = { x: P.at[0], y: P.at[1], until: s.clock + HARM.noise, noise: true }; };
      if (P.closet && !s.opened.includes(id)) { s.opened.push(id); const found = z && verb(z) === "open", bust = !!found && !!z.bust; if (bust) lost(s, z, rng); else if (found) z.step++; else noise(); events.push({ type: "opened", place: id, found: !!found && !bust, bust, seat: p }); if (bust) events.push({ type: "lost", seat: z.who, task: z.task }); }      // an empty closet creaks, and the ghost hears it
      else { if (!z || z.who !== p || verb(z) !== "strike" || !shown(s, at, z)) fail("Nothing here needs you."); if (z.ask) fail("Choose first."); const T1 = TASKS[z.task], soft = byHand(T1);
        if (action.rough) { noise(); events.push({ type: "hush" }); }                // too fast, or off the beat: nothing is won, and the ghost hears it
        else { z.hits += !soft ? 1 : s.owed[p] ? T1.n : here(s).some(q => q !== p && lights(s, at, z, q)) ? 2 : 1; if (T1.loud) noise(); events.push({ type: "strike", seat: p, task: z.task, x: z.x, y: z.y, p: Math.min(1, z.hits / T1.n) }); if (z.hits >= T1.n) { if (soft && !z.lie) helped(s, at, z); const two = T1.within && !z.step && !z.lie && at3(T1.on.find(o => o !== id)); if (two && here(s).some(q => q !== p && !s.out[q] && near(at[q], two, P.r)) || !onward(s, z, events, rng)) mark(s, z, events, rng); } } }
    } else if (t === "spill") {                                                   // whoever hurries with a full cup or a naked flame has nothing left in their hands. The phone sees how fast they walk
      const z = s.signs.find(z => z.who === p && !z.lie && z.step && TASKS[z.task].carry); if (!z) fail("Your hands are empty."); again(s, z, events); if (me) s.angry = { x: me.x, y: me.y, until: s.clock + HARM.noise, noise: true };
    } else if (t === "flinch") {                                                  // not an error when it does not count: a phone cannot know, and must not learn it from the answer
      if (s.haunted[p] || s.out[p] || s.sniff || s.clock < s.calm[p] || s.flinch && s.flinch.until > s.clock) return done(); s.calm[p] = s.clock + FLINCH.again; s.flinch = { seat: p, until: s.clock + FLINCH.ms }; events.push({ type: "hush" });
    } else if (t === "ask") {                                                     // ask for help: everybody sees the spot on the map, the haunted too, and the haunted may ask as well. Also without a light. It is the place where the button was pressed, never where somebody walks: a friend who is on no map would be the ghost
      if (!me) fail("Walk somewhere first."); if (s.asks[p] && s.clock < s.asks[p].again) fail("Not yet."); s.asks[p] = { x: Math.round(me.x * 10) / 10, y: Math.round(me.y * 10) / 10, until: s.clock + HELP.ms, again: s.clock + HELP.again }; tell(s, "asks", p); events.push({ type: "asked", seat: p, x: s.asks[p].x, y: s.asks[p].y });
    } else if (t === "stoke") {                                                   // once a night everybody may give the others a little more time. It also means that anybody may kneel here
      if (!near(me, PLACE.burner, PLACE.burner.r)) fail("Walk up to the incense first."); if (s.stoked[p]) fail("You have already lit your stick."); s.stoked[p] = true; s.ends += STOKE; events.push({ type: "stoke", seat: p });
    } else if (t === "blow") {
      ghostly(); wait("blow"); if (!here(s).includes(q) || q === p || s.out[q]) fail("Choose a friend whose lantern burns."); if (!near(me, at[q], HARM.blowReach)) fail("Walk closer to them first."); if (turnTo(at[q], me) < 1.2) fail("They would see you.");
      s.ready[p].blow = s.clock + slow(s, HARM.blow); s.tally.harm[p]++; face(s, q, rng() < FACE.blow); tell(s, "blow", q, p); darken(s, q, events, Math.atan2(at[q].x - me.x, at[q].y - me.y)); settle(s, events, rng);                          // the smoke drifts away from whoever breathed
    } else if (t === "wipe") {
      /* Three things, whichever is at hand: shatter what a friend has just found (everybody hears it), undo what a friend has finished, or get to a hidden thing first and break it where it lies.
         That last one is quiet: nobody knows until somebody opens the closet and finds the splinters. But it leaves its traces (TRACE). NIGHT.breaks counts all of them. */
      ghostly(); wait("wipe"); if (s.broken >= NIGHT.breaks[s.n]) fail("Nothing more will break tonight."); const close = z => z.who !== p && near(me, z, PLACES[z.place].r), z = s.signs.find(z => fragile(z) && close(z)), i = s.done.findIndex(close), first = z ? null : s.signs.find(z => secret(s, z) && close(z)); if (!z && !first && i < 0) fail("Walk up to a finished sign first.");
      s.ready[p].wipe = s.clock + slow(s, HARM.wipe); s.tally.harm[p]++; trace(s, p, me, rng); if (z || first) shatter(s, z || first, p, events, rng); else { const d = s.done.splice(i, 1)[0]; s.broken++; undone(s, d, rng); tell(s, "wipe", d.who, p, d.task); events.push({ type: "wiped", seat: d.who, task: d.task, x: d.x, y: d.y }); }
    } else if (t === "call") {
      ghostly(); wait("call"); if (!me) fail("Walk somewhere first."); s.ready[p].call = s.clock + slow(s, HARM.call); s.tally.harm[p]++; s.angry = { x: me.x, y: me.y, until: s.clock + HARM.calls }; tell(s, "call", p); events.push({ type: "called", x: me.x, y: me.y });
    } else if (t === "lie") {
      ghostly(); wait("lie"); if (!s.lies[p]) fail("There is no paint left."); const o = here(s).filter(i => i !== p), wants = i => (s.signs.find(z => z.who === i && !z.lie) || {}).task;
      let put = null; for (const k of SPARE) for (const id of spots(k, s.far[p] ? s.watch : -1)) if ( near(me, at3(id), PLACES[id].r) && !s.signs.concat(s.done).some(z => z.place === id)) { const w = o.find(i => wants(i) && stem(wants(i)) === k), c = { k, id, w, d: dist(me, at3(id)) - (w === undefined ? 0 : 9) }; if (!put || c.d < put.d) put = c; } if (!put) fail("Not here.");      // best on a thing that a friend is looking for
      const who = put.w === undefined ? pick(o, rng) : put.w; s.lies[p]--; s.ready[p].lie = s.clock + slow(s, HARM.lie); s.tally.harm[p]++; const want = put.w === undefined ? null : wants(put.w), k = want && TASKS[want].on.includes(put.id) ? want : pick(T.ways(put.k).filter(k => TASKS[k].on.includes(put.id)), rng); sign(s, who, k, put.id, { lie: true }); tell(s, "lie", who, p, k);      /* it looks like the one the friend has to find */ events.push({ type: "hush" });
    } else if (t === "burn") {
      ghostly(); if (s.burnt) fail("Only once a night."); if (!near(me, PLACE.burner, PLACE.burner.r)) fail("Walk up to the incense first.");
      s.burnt = true; s.ends -= HARM.burn; s.tally.harm[p]++; tell(s, "burn", p); events.push({ type: "burn" });
    } else fail("Unknown action: " + t);
    return done();
  }

  /* ---------------------------------------------------------------- what each phone may know */
  function copyAs(s, p) { const w = s.wears[p]; if (!s.away[w]) return w; const o = here(s).filter(i => i !== p); return o.length ? o[0] : w; }                      // whom the ghost looks like on phone p
  function view(s, p) {
    const seat = Number.isInteger(p) && p >= 0 && p < s.n, evil = seat && s.haunted[p] && s.phase !== "over", t = seat ? s.tasks[p] : null, gate = ["choice", "fall"].includes(s.phase);
    return {
      n: s.n, names: s.names.slice(), options: Object.assign({}, s.options), phase: s.phase, me: seat ? p : null, guests: s.n + 1, signed: s.signed.slice(), skipped: s.skipped.slice(), away: s.away.slice(), out: s.out.slice(),
      outfits: s.outfits.slice(), hunting: s.phase === "search", long: s.phase === "search" && s.watch ? long(s) : WATCH.ms[0], seed: s.seed, tale: T.TALES[s.tale].id, wide: seat ? s.far[p] : s.wide, start: seat ? s.starts[p] : null, watch: s.watch, began: s.began, ends: s.ends, weeps: s.weeps, done: s.done.map(({ id, task, place, x, y, z }) => ({ id, task, place, x, y, z })), errand: seat && s.phase === "search" ? s.signs.filter(z => z.who === p && !z.lie).map(z => Object.assign({ task: z.task, step: z.step }, TASKS[z.task].go && z.step ? { at: [z.x, z.y, z.z], until: z.until || 0 } : {}, z.ask ? { ask: z.ask.slice(), wait: z.wait } : {}))[0] || null : null, opened: s.opened.slice(), props: s.signs.filter(z => z.step > 0 && TASKS[z.task].prop).map(z => ({ id: z.id, prop: TASKS[z.task].prop, x: z.x, y: z.y, place: z.place })), asks: s.asks.map(a => a && { x: a.x, y: a.y, until: a.until, again: a.again }), breaks: evil ? NIGHT.breaks[s.n] - s.broken : seat ? 0 : null,
      task: !t ? null : !t.story ? { story: null, clue: t.clue, since: t.since, part: 0, left: 0, waits: false, done: false, carries: false } : { story: t.story, thing: STORIES[t.story].thing, clue: null, part: finished(t) ? 2 : t.list[t.at][1], left: t.list.length - t.at, waits: !finished(t) && !open(s, t), done: finished(t), carries: carrying(s, p) },      // only one's own: how far the others are, one has to ask
      copyAs: seat ? copyAs(s, p) : null, sniff: seat && s.sniff && s.sniff.seat === p ? s.sniff.ms : seat ? 0 : null, fright: seat ? s.fright[p] : null, flinch: seat && s.flinch && s.flinch.seat === p ? s.flinch.until : 0, called: !!(seat && s.flinch && s.flinch.seat === p && s.flinch.call), owed: !!(seat && s.owed[p]), papers: seat ? s.read[p].map(q => Object.assign({}, q)) : [], stoked: seat ? s.stoked[p] : true,
      haunted: evil, ready: evil ? Object.assign({}, s.ready[p]) : null, kin: evil && s.kin, lies: evil ? s.lies[p] : seat ? 0 : null, burnt: evil ? s.burnt : false,
      doomed: seat && s.doomed[p], missing: s.doomed.slice(),      // everybody sees who does not come to the gate
      choice: seat && gate ? s.choice[p] : null, bar: seat && s.phase === "fall" && s.how[p] ? { fate: s.fates[p], trial: s.trial[p], fell: s.fell, how: s.how[p], mate: ["late", "spotted", "tasks"].includes(s.how[p]) || !s.choice[p] || s.choice[p].seat < 0 ? null : s.choice[p].seat, trust: !!(s.choice[p] && s.choice[p].trust) } : null,      // only one's own
      result: s.result ? Object.assign({ wears: s.wears.slice(), ever: s.ever.slice(), fates: s.fates.slice(), story: s.story.map(x => Object.assign({}, x)) }, JSON.parse(JSON.stringify(s.result))) : null
    };
  }
  function actions(s, p) { return s.phase === "book" && Number.isInteger(p) && p >= 0 && p < s.n && !s.signed[p] ? [{ type: "sign" }] : []; }

  /* ---------------------------------------------------------------- where people stand (called by server/where.js, never by a page)
     world = { t: ms, pos: [{ x, y, a, r, h?, s? } | null], trail: [[{ t, x, y }]], g: the ghost or null, mem: {} }. pos is null for a phone that is not connected.
     trail holds only steps: a point is added when somebody has moved, so every point is ground a person really walked on. */

  /* ---- signs: a lantern shows every hidden sign near it. One's own light shows one's own sign only from where the thing can be used, and the work takes longer alone. The light of the converted works like any other. */
  const reach = (s, i, p) => (carrying(s, i) ? NIGHT.laden : p.r ? NIGHT.raised : NIGHT.light), lights = (s, pos, z, q) => !s.out[q] && !!pos[q] && dist(pos[q], z) < (q === z.who ? PLACES[z.place].r + 0.2 : reach(s, q, pos[q]));
  function shown(s, pos, z) { return here(s).some(q => lights(s, pos, z, q)); }
  function doing(s, world, z) {
    const p = world.pos[z.who], tr = world.trail[z.who], v = verb(z); if (!p || z.ask || v === "strike" || v === "open" || dist(p, z) > PLACES[z.place].r || s.out[z.who] || s.sniff && s.sniff.seat === z.who) return false; const a = turnTo(p, z);
    return v === "reach" ? true : v === "still" ? world.t - (tr.length ? tr[tr.length - 1].t : 0) > 450 : v === "raise" ? !!p.r && a < 0.6 : v === "back" ? a > 2.3 : !p.r && a < 0.35;
  }
  function works(s, world, dt) {
    const mem = world.mem, w = mem.work || (mem.work = {}), ids = new Set(s.signs.map(z => z.id)); Object.keys(w).forEach(k => { if (!ids.has(+k)) delete w[k]; }); mem.seen = s.signs.filter(z => shown(s, world.pos, z)); let full = null;
    for (const z of s.signs) { const on = mem.seen.includes(z) && doing(s, world, z), help = here(s).some(q => q !== z.who && lights(s, world.pos, z, q)); w[z.id] = Math.max(0, (w[z.id] || 0) + (on ? (verb(z) === "reach" ? dt * NIGHT.work / 700 : s.owed[z.who] ? dt * NIGHT.work / HELP.quick : help ? dt : dt / NIGHT.alone) : -dt * 0.4)); if (w[z.id] >= NIGHT.work && !full) full = z; }
    return full;
  }
  /* ---- lanterns held out at somebody. Whoever stands nearest to the middle of the light is meant. */
  function aims(s, world, far, ghost) {
    return range(s.n).map(i => { const p = world.pos[i]; if (s.away[i] || s.out[i] || !p || !p.r) return null; let best = null, b = 1; const look = (q, k) => { const d = dist(p, q), a = turnTo(p, q) / (TURN.aim + 0.3 / Math.max(d, 0.6)); if (d < far && a < b) { b = a; best = k; } };      // nearer people are wider
      here(s).forEach(j => { if (j !== i && world.pos[j]) look(world.pos[j], j); }); if (ghost && world.g) look(world.g, "ghost"); return best; });
  }
  /* Two lanterns on it send the ghost away, one is enough when only two people play. On a person nothing happens. */
  function judge(s, world, dt) {
    const mem = world.mem, two = here(s).length === 2, a = aims(s, world, two ? TURN.farTwo : TURN.far, true); mem.aims = a; mem.point = Math.max(0, (mem.point || 0) + (a.filter(k => k === "ghost").length >= (two ? 1 : 2) ? dt : -1.5 * dt)); if (mem.point < TURN.point) return null; mem.point = 0; return { type: "send" };
  }
  /* ---- the ghost */
  /* The wings are rooms of their own: from the yard you cannot see into them, from the stage you can, when you are near. */
  const NOOK = ["drums", "strings", "behind", "living", "child", "alley", "lane", "dressing", "cleft", "passage", "forecourt", "cave", "counter", "clerks", "bamboo", "steps", "medicine", "under"], room = p => (["counting", "apothecary", "cellar"].includes(regionOf(p)) ? T.area(regionOf(p), p.x, p.y) : p.x > 48 ? T.area("grotto", p.x, p.y) : p.x > 42 && p.y > 7.35 && p.y < 10 ? "lane" : p.y > PLACE.houseY ? T.area("house", p.x, p.y) : p.x > 30.2 ? (p.x > 44.2 ? "behind" : p.x > 38.2 ? "altar" : "court2") : p.y > 4.2 && p.x < -4.2 ? "drums" : p.y > 4.2 && p.x > 4.2 ? "strings" : p.y > 4.6 ? "deck" : "yard");
  function sees(q, dark, x, y) {
    const d = Math.hypot(x - q.x, y - q.y); if (d > (dark ? HUNT.darkSight : HUNT.sight) || regionOf(q) !== regionOf({ x, y })) return false; const a = room(q), b = room({ x, y });
    if (a !== b && (NOOK.includes(a) || NOOK.includes(b)) && d > (a === "deck" || b === "deck" ? 7 : 3)) return false; if (a !== b && a !== "behind" && b !== "behind" && (a === "altar" || b === "altar")) { const k = (38.2 - q.x) / (x - q.x), at = q.y + (y - q.y) * k; if (at < 1.15 || at > 2.45) return false; }      // from the forecourt one sees into the Ancestral Hall through its open door only
    return turnTo(q, { x, y }) < (q.h || HUNT.half) + 0.05 + (d < 1.5 ? 0.3 : 0);
  }
  function copy(s, world, dt, rng) {
    if (s.phase !== "search") return null; const mem = world.mem, alive = here(s).filter(i => world.pos[i]), prey = alive.filter(i => !s.out[i] && !s.haunted[i]);
    if (mem.windAt === undefined || mem.blew) { mem.blew = false; mem.windAt = world.t + NIGHT.wind[s.n][0] + (NIGHT.wind[s.n][1] - NIGHT.wind[s.n][0]) * rng(); }
    const h = mem.hunt || (mem.hunt = { rest: world.t + HUNT.first, visits: s.visits, passes: s.passes, sent: s.sent, calm: 0, on: false }), leave = ms => { h.rest = world.t + ms; h.on = false; h.held = h.touch = 0; };
    if (h.watch !== s.watch) { h.watch = s.watch; h.calm = 0; leave(s.watch ? WATCH.quiet : HUNT.first); } if (h.sent !== s.sent) { h.sent = s.sent; leave(HUNT.sent); } if (h.passes !== s.passes) { h.passes = s.passes; leave(HUNT.kept[s.n]); h.peace = h.rest; } if (h.visits !== s.visits) { h.visits = s.visits; h.calm = 0; leave(HUNT.caught); }
    const angry = s.angry && s.angry.until > world.t ? s.angry : null; if (angry && h.anger !== angry.until && !(angry.noise && world.t < h.peace)) { h.anger = angry.until; h.rest = Math.min(h.rest, world.t); }
    const fl = s.flinch && s.flinch.until > world.t && prey.includes(s.flinch.seat) && !s.sniff ? s.flinch : null; if (fl) h.rest = Math.min(h.rest, world.t);
    if (!s.sniff) h.sn = null; if (world.t < h.rest || !prey.length) { h.touch = 0; if (s.sniff) h.verdict = { type: "passed" }; return null; }
    const P = i => world.pos[i], eyes = alive.filter(i => !s.haunted[i]), seen = (x, y) => eyes.some(i => sees(P(i), s.out[i], x, y));      // the eyes of the haunted do not hold it
    // it wants whoever is furthest from the others; a raised lantern draws it, and so does a call
    if (h.prey == null || !prey.includes(h.prey) || world.t > h.until || angry) { const lonely = i => (angry ? -dist(P(i), angry) : Math.min(12, ...alive.filter(j => j !== i).map(j => dist(P(i), P(j)))) + (P(i).r ? 4 : 0) + rng()); h.prey = prey.slice().sort((a, b) => lonely(b) - lonely(a))[0]; h.until = world.t + 15000; }
    if (fl) { h.prey = fl.seat; h.until = world.t + 15000; }
    const to = P(h.prey); let g = h.on && world.g ? Object.assign({}, world.g) : null; if (fl && h.fl !== fl.until) { h.fl = fl.until; if (g && (regionOf(g) !== regionOf(to) || dist(g, to) > 8) && !seen(g.x, g.y)) g = null; }      // too far off: it begins again nearby, once
    if (!g) {                                                                     // it begins where nobody can see it: on ground somebody has walked on, or in a corner
      const spots = world.trail[h.prey].concat(REGIONS[regionOf(to)].hides.map(xy)).filter(q => q.y > PLACE.gateY && regionOf(q) === regionOf(to) && LAND.free(regionOf(q), q.x, q.y) && alive.every(i => dist(q, P(i)) > (fl ? FLINCH.near : HUNT.close[regionOf(to)] || 6)) && !seen(q.x, q.y)); if (!spots.length) return null;
      const off = spots.filter(q => dist(q, to) > HUNT.begin), q = (fl || !off.length ? spots : off).sort((a, b) => dist(a, to) - dist(b, to))[0]; g = { x: q.x, y: q.y, a: 0 }; h.on = true; h.touch = h.held = 0; h.wait = !fl && HUNT.close[regionOf(to)] ? world.t + HUNT.wait : 0;
    }
    if (regionOf(g) !== regionOf(to) && !s.sniff) { leave(HUNT.door); return null; }                // it goes through the house to where its prey is
    if (s.sniff) {                                                                // beside somebody: it waits for a movement, unless a friend stares it away
      const q = s.sniff.seat, me = P(q), n = h.sn || (h.sn = { t: world.t, stare: 0, at: null }), age = world.t - n.t; if (!me || !prey.includes(q)) { h.verdict = { type: "passed" }; return lift(s, world, g); }
      n.stare = eyes.some(i => i !== q && sees(P(i), s.out[i], g.x, g.y)) ? n.stare + dt : 0; g.a = Math.atan2(me.x - g.x, me.y - g.y);
      if (age >= HUNT.grace && !n.at) n.at = { x: me.x, y: me.y, a: me.a }; const turn = n.at ? Math.abs(Math.atan2(Math.sin(me.a - n.at.a), Math.cos(me.a - n.at.a))) : 0;
      if (n.at && (dist(me, n.at) > 0.25 || turn > 0.3 || me.r || me.s)) h.verdict = { type: "taken", target: q }; else if (n.stare > HUNT.stare || age > HUNT.grace + s.sniff.ms) h.verdict = { type: "passed" };
      return lift(s, world, g);
    }
    h.calm += dt; const watched = seen(g.x, g.y); if (watched) { h.held = (h.held || 0) + dt; if (h.held > HUNT.held) { leave(HUNT.back[s.n]); return null; } }
    else if (world.t >= (h.wait || 0)) {                                          // the longer it has caught nobody, the bolder it gets; while somebody works for it, it takes its time
      const v = fl ? FLINCH.speed : HUNT.speed[s.n] * LEVELS[s.options.level].ghost * WATCH.ghost[s.watch] * Math.min(1.8, 0.8 + 0.3 * h.calm / 15000) * (angry ? 1.7 : 1); let go = Math.min(3.4, v) * dt / 1000, tr = world.trail[h.prey], k = 0;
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
    if (s.phase === "dark") return world.t >= s.ends ? { type: "woke" } : null;
    if (s.phase === "gate") {                                                     // the gate opens once everybody has stood on the doorstep for a while with their lantern held up
      const all = a.length > 0 && a.every(i => world.pos[i] && world.pos[i].r && inside(world.pos[i], PLACE.doorstep)); mem.hold = all ? (mem.hold || 0) + dt : 0; return mem.hold >= HOLD_MS ? { type: "doorOpens" } : null;
    }
    if (s.phase === "home") { const g = waits(s), all = g.length > 0 && g.every(i => inside(world.pos[i], PLACE.threshold)); mem.home = all ? (mem.home || 0) + dt : 0; return mem.home > 3000 || world.t >= s.ends ? { type: "gather" } : null; }
    if (s.phase === "choice") return world.t >= s.ends ? { type: "fall" } : null;
    if (s.phase === "fall") {                                                     // whoever is alone with the ghost: any step, turn or tremble, and it has them
      const age = world.t - s.fell - GATE.fall - GATE.grace, t = mem.trial || (mem.trial = {}); if (age >= 0) for (const i of a) if (s.trial[i] && age <= s.trial[i]) { const p = world.pos[i]; if (!p) return { type: "heard", target: i }; if (!t[i]) t[i] = { x: p.x, y: p.y, a: p.a }; else if (p.s || dist(p, t[i]) > 0.25 || Math.abs(Math.atan2(Math.sin(p.a - t[i].a), Math.cos(p.a - t[i].a))) > 0.3) return { type: "heard", target: i }; } return world.t >= s.ends ? { type: "dawn" } : null;
    }
    if (s.phase !== "search") return null; if (world.t >= s.ends) return { type: "watch" }; if (s.kinAt && world.t > s.kinAt) return { type: "kin" }; wet(s, world);
    const h = mem.hunt, full = works(s, world, dt), told = judge(s, world, dt); if (h && h.verdict) { const v = h.verdict; h.verdict = null; if (s.sniff) return v; }
    if (told) return told; for (const q of a) { const c = s.asks[q], met = mem.met || (mem.met = {}); if (!c || c.over) continue; if (a.some(j => j !== q && !s.out[j] && world.pos[j] && dist(world.pos[j], c) < HELP.near)) met[q] = c.until; if (world.t >= c.until) return { type: "unanswered", target: q, came: met[q] === c.until }; } if (full) return { type: "mark", id: full.id }; { const z = s.signs.find(z => z.until && world.t > z.until); if (z) return { type: "late", id: z.id }; } if (h && !s.sniff && h.touch >= HUNT.touch) { h.touch = 0; return { type: "sniff", target: h.at }; }
    if (a.length && a.every(i => s.out[i])) { mem.black = (mem.black || 0) + dt; if (mem.black > NIGHT.dark) { mem.black = 0; return { type: "glow", target: a[Math.floor(world.t / dt) % a.length] }; } } else mem.black = 0;      // the last lantern is out: one glows again after a while
    mem.dark = mem.dark || {}; for (const i of a) { mem.dark[i] = s.out[i] ? (mem.dark[i] || 0) + dt : 0; if (mem.dark[i] > NIGHT.relight) { mem.dark[i] = 0; return { type: "glow", target: i }; } }
    if (mem.windAt && world.t > mem.windAt) { mem.blew = true; mem.windAt = Infinity; if (!s.sniff && s.ends - world.t > 20000) return { type: "wind" }; }
    return null;
  }
  /* the first steps after a sabotage, kept for as long as they are wet */
  function wet(s, world) {
    const m = world.mem.wet || (world.mem.wet = {}); Object.keys(m).forEach(k => { if (!s.traces.some(q => q.id === +k)) delete m[k]; });
    for (const c of s.traces) if (world.t < c.t + TRACE.walk + 1000) { const l = m[c.id] || (m[c.id] = []); for (const q of world.trail[c.seat] || []) if (q.t >= c.t && q.t < c.t + TRACE.walk && !l.some(z => z[2] >= q.t) && (!l.length || Math.hypot(q.x - l[l.length - 1][0], q.y - l[l.length - 1][1]) > 0.55)) l.push([q.x, q.y, q.t]); }
  }
  /* Whether phone p is told where somebody else stands. Not when they are far off in another part of the manor: it could be kept, and compared with footprints that are found later */
  const shows = (s, world, p, q) => { const a = world.pos[p], b = world.pos[q]; if (s.doomed[q]) return false; return s.phase !== "search" || !a || !b || s.out[q] || dist(a, b) < 18 || regionOf(a) === regionOf(b); };
  /* What phone p sees besides people. m: signs in somebody's light [id, whose, which errand, x, y, z, how far 0..1, 1 if the paint is wet, which step]; p: a light held out at somebody [at whom, how far 0..1: only ever at the ghost]; v: whose flame trembles because the ghost is near, among those one can see. A dead one's does not; k: wet footprints, one row [x, y] for each time; t: a thread or a bit of a headdress on the floor [id, x, y, what]; c: something has broken near by [x, y, when]. None of them says whose, and a phone gets them only near the place; s: hidden things that could be broken, for the haunted only [x, y, z]. */
  const free = s => tales(s).filter(k => !here(s).some(i => s.tasks[i].story === k));
  function extra(s, world, p) {
    const mem = world.mem, r2 = v => Math.round(v * 100) / 100, o = {}, me = world.pos[p] || null;
    if (s.phase === "search") {
      const m = (mem.seen || []).filter(z => s.signs.some(q => q.id === z.id) && (!me || dist(me, z) < NIGHT.sight)); if (m.length) o.m = m.map(z => [z.id, z.who, KINDS.indexOf(z.task), z.x, z.y, z.z, r2(verb(z) === "strike" ? Math.min(1, z.hits / TASKS[z.task].n) : Math.min(1, ((mem.work || {})[z.id] || 0) / NIGHT.work)), z.lie ? 1 : 0, z.step]);
      const f = me && !s.tasks[p].story ? free(s) : []; if (f.length && !s.out[p]) { const q = f.filter(k => dist(me, at3(STORIES[k].begin)) < WAKE.near); if (q.length) o.b = q; }      // b: tasks that lie near enough to be seen in one's own light and that nobody has yet
      if (me && s.tasks[p].clue && !s.tasks[p].story) { const k = s.tasks[p].clue, q = at3(STORIES[k].begin), w = world.t - s.tasks[p].since; if (w > WAKE.hear && dist(me, q) < WAKE.heard && regionOf(me) === regionOf(q)) o.h = [q.x, q.y]; if (w > WAKE.tell) o.w = T.area(regionOf(q), q.x, q.y); }      // h: after a while the thing one has heard of can be heard, w: and its room gets a name
      const on = (mem.aims || [])[p]; if (on != null) o.p = [on, on === "ghost" ? r2(Math.min(1, (mem.point || 0) / TURN.point)) : 0];
      if (world.g && me) { const v = here(s).filter(i => !s.haunted[i] && !s.out[i] && world.pos[i] && dist(world.pos[i], world.g) < HUNT.shiver && dist(world.pos[i], me) < NIGHT.sight); if (v.length) o.v = v; }
      if (me) for (const c of s.traces) if (c.until > world.t) {
        const l = ((mem.wet || {})[c.id] || []).filter(q => dist({ x: q[0], y: q[1] }, me) < TRACE.far && regionOf({ x: q[0], y: q[1] }) === regionOf(me)).map(q => [r2(q[0]), r2(q[1])]); if (l.length) (o.k = o.k || []).push(l);
        if (c.what && dist(c, me) < TRACE.close && here(s).some(i => !s.out[i] && world.pos[i] && dist(world.pos[i], c) < NIGHT.light)) (o.t = o.t || []).push([c.id, c.x, c.y, c.what]);
      }
      if (me && s.crack && world.t - s.crack.t < TRACE.heard && dist(s.crack, me) < TRACE.hear) o.c = [s.crack.x, s.crack.y, s.crack.t];
      if (me && s.haunted[p] && s.broken < NIGHT.breaks[s.n]) { const l = s.signs.filter(z => z.who !== p && secret(s, z) && dist(me, z) < HARM.scent).map(z => [z.x, z.y, z.z]); if (l.length) o.s = l; }      // the haunted feel what lies hidden near them
    }
    return Object.keys(o).length ? o : null;
  }

  /* The next step a night could take, for tests that play every game to its end (tools/test-engines.js, tools/test-table.js). */
  function rehearse(s, rng) {
    const a = here(s), clock = s.clock + 1500 + Math.floor(rng() * 4000), step = (seat, action) => ({ seat, action: Object.assign({ clock }, action) }), on = lit(s), bad = s.haunted.indexOf(true), spot = q => range(s.n).map(i => ({ x: q.x + 0.2 * i, y: q.y, a: 0 }));
    if (s.phase === "book") return step(pick(a.filter(i => !s.signed[i]), rng), { type: "sign" }); if (s.phase === "tale") return step(null, { type: "told" }); if (s.phase === "dark") return step(null, { type: "woke" }); if (s.phase === "gate") return step(null, { type: "doorOpens" }); if (s.phase === "home") return step(null, { type: "gather" });
    if (s.phase === "choice") { const g = waits(s), i = g.find(i => !s.choice[i]); return i === undefined || clock >= s.ends ? step(null, { type: "fall" }) : step(i, { type: "choose", target: rng() < 0.2 ? -1 : pick(g.filter(j => j !== i).concat(a.length < 2 ? -1 : []), rng), trust: rng() < 0.6 }); }
    if (s.phase === "fall") { const i = a.find(i => s.fates[i] === "ghost"); return i !== undefined && rng() < 0.4 ? step(null, { type: "heard", target: i }) : step(null, { type: "dawn" }); }
    if (clock >= s.ends) return step(null, { type: "watch" }); { const q = a.find(i => !s.tasks[i].story && !s.out[i] && s.tasks[i].clue); if (q !== undefined && rng() < 0.5) return step(q, { type: "take", story: s.tasks[q].clue, at: spot(at3(STORIES[s.tasks[q].clue].begin)) }); } if (s.sniff) return step(null, rng() < 0.5 ? { type: "passed" } : { type: "taken", target: s.sniff.seat }); const dark = a.find(i => s.out[i]), k = rng(), slow = a.find(i => !s.far[i]); if (slow !== undefined && rng() < 0.2) return step(slow, { type: "far" });
    if (dark !== undefined && on.length && k < 0.4) return step(on[0], { type: "relight", target: dark, at: spot({ x: 0, y: 0 }) }); if (!on.length) return step(null, { type: "glow", target: dark });
    if (k < 0.5) { const q = on.filter(i => !s.haunted[i]); if (q.length) return step(null, { type: "sniff", target: pick(q, rng) }); } if (k < 0.56) return step(null, { type: "wind" });
    if (bad >= 0 && k < 0.7) { const d = s.done.find(z => z.who !== bad); if (clock >= s.ready[bad].call) return step(bad, { type: "call", at: spot({ x: 3, y: 0 }) }); if (d && s.broken < NIGHT.breaks[s.n] && clock >= s.ready[bad].wipe) return step(bad, { type: "wipe", at: range(s.n).map(() => ({ x: d.x, y: d.y, a: 0 })) }); }
    return step(null, s.signs.length ? { type: "mark", id: pick(s.signs, rng).id } : { type: "watch" });
  }

  return {
    id: "toomany", minPlayers: 2, maxPlayers: WEAR.most(), onlineOptions: ["scares"], series: false,
    newGame, view, actions, act, isOver: s => s.phase === "over",
    deal, dull, VARY, waitingOn: s => (s.phase === "over" ? [] : here(s)), hideWaiting: () => true, autoplay: (s, p) => (s.away[p] ? null : { type: "away" }), deadline: () => null,
    used: s => [s.tale],
    ranking(s) { const home = range(s.n).filter(i => s.fates && s.fates[i] === "leaves"), rest = range(s.n).filter(i => !home.includes(i)); return [home, rest].filter(g => g.length); },      // everybody survives for themselves
    awards(s) {
      const out = [], c = s.tally, top = (a, least) => { const m = Math.max(...a); return m >= least ? a.map((x, i) => [i, x]).filter(x => x[1] === m) : []; }, add = (a, least, title, detail) => top(a, least).forEach(([seat, n]) => out.push({ seat, title, detail, vars: { n } }));
      add(c.relit, 1, "Keeper of the flame", "Relit {n} lanterns"); add(c.signs, 2, "Knows the house", "Finished {n} signs"); add(c.harm, 2, "A straight face", "Did {n} things nobody should have seen");
      return out;
    },
    where: { ms: 250, copy, tick, extra, shows }, PLACE, FLAMES, FLAME, PLACES, TASKS, KINDS, REGIONS, NIGHT, WATCH, GATE, ENDS, TRACE, KIN, LEVELS, HUNT, TURN, HARM, HELP, FLINCH, FACE, PUNISH, WIDE, WAKE, CHOICE, STOKE, REACH, HOLD_MS, sees, turnTo, shown, verb, regionOf, outcome, finished, rehearse
  };
});
