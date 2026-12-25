"use strict";
/* The places and errands: node games/toomany/test-tasks.js. A new line in tasks.js has to pass this before it is played. */
const assert = require("assert"), fs = require("fs"), path = require("path"), T = require("./tasks.js"), E = require("./engine.js"), W = require("./words.js");
E.NIGHT.tale = 0;                                                                // no opening film: straight to the gate
let passed = 0; const test = (name, fn) => { try { fn(); passed++; } catch (e) { console.error("FAILED  " + name + "\n", e); process.exitCode = 1; } };
const rnd = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* the ground of the Opera Stage and of what lies beyond it, the way house.js reads it */
const walk = JSON.parse(fs.readFileSync(path.join(__dirname, "../../experiments/manor-stage-3d/walk.json"))), more = ["beyond", "house"].map(f => JSON.parse(fs.readFileSync(path.join(__dirname, `../../experiments/manor-stage-3d/${f}.json`)))), R = 0.28; for (const k of ["walkable", "colliders"]) for (const m of more) walk[k].push(...m[k]);
const inWalk = (x, y) => walk.walkable.some(r => x >= r[0] + 0.1 && x <= r[2] - 0.1 && y >= r[1] + 0.1 && y <= r[3] - 0.1) && x > -9.95;
const blocked = (x, y) => walk.colliders.some(c => { if (c.t === "c") return Math.hypot(x - c.x, y - c.y) < c.r + R; const [x0, x1] = [c.x0, c.x1].sort((a, b) => a - b), [y0, y1] = [c.y0, c.y1].sort((a, b) => a - b); return x > x0 - R && x < x1 + R && y > y0 - R && y < y1 + R; });
const G = 0.2, key = (i, j) => i + "," + j, reached = new Set(); { const q = [[0, Math.round(-9 / G)]]; reached.add(key(...q[0])); while (q.length) { const [i, j] = q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = key(i + a, j + b); if (!reached.has(k) && inWalk((i + a) * G, (j + b) * G) && !blocked((i + a) * G, (j + b) * G)) { reached.add(k); q.push([i + a, j + b]); } } } }

test("the ghost knows the same ground as the model", () => assert.strictEqual(require("child_process").spawnSync(process.execPath, [path.join(__dirname, "../../tools/toomany-ground.js"), "--check"]).status, 0, "node tools/toomany-ground.js"));
test("the ghost finds a way round everything, and never through it", () => {
  const L = require("./ground.js"), all = [...reached].map(k => k.split(",").map(v => v * G)).map(([x, y]) => ({ x, y })); let bad = 0, moves = 0;
  for (const place of ["stage", "garden", "hall", "house"]) { const spots = all.filter(p => E.regionOf(p) === place).filter((_, i) => i % 71 === 0); for (const a of spots) for (const b of spots.filter((_, i) => i % 5 === 0)) { let g = { x: a.x + 0.07, y: a.y + 0.05 }, n = 0; if (!L.free(place, g.x, g.y)) g = a; while (Math.hypot(g.x - b.x, g.y - b.y) > 0.01) { const q = L.toward(place, g, b); assert(q && n++ < 90, "no way from " + JSON.stringify([a, b])); moves++; if (!L.clear(place, g, q)) bad++; g = q; } } }
  assert(bad <= moves * 0.02, bad + " of " + moves + " ways touch something");
});
test("every errand names real places and known steps", () => { for (const [k, t] of Object.entries(T.TASKS)) { assert(t.on.length && t.steps.length, k); t.on.forEach(id => assert(T.PLACES[id], k + ": " + id)); t.steps.forEach((v, i) => { assert(T.VERBS.includes(v), k + ": " + v); assert(v !== "open" || i === 0 && t.on.every(id => T.PLACES[id].closet) && t.prop, k + ": only a closet can be opened, and first of all"); }); assert(!t.steps.includes("strike") || t.n > 0, k); assert(!t.breaks || t.steps[0] === "open", k + ": only what was hidden can be shattered"); } });
test("every place can be walked up to, with room for two", () => { for (const [id, p] of Object.entries(T.PLACES)) { let n = 0; for (const k of reached) { const [i, j] = k.split(",").map(Number); if (Math.hypot(i * G - p.at[0], j * G - p.at[1]) < p.r - 0.15) n++; } assert(n >= 20, id + " has only " + n * G * G + " square metres"); } });
test("no two places are so close that one button could mean both", () => { const a = Object.entries(T.PLACES); a.forEach(([i, p]) => a.forEach(([j, q]) => assert(i >= j || Math.hypot(p.at[0] - q.at[0], p.at[1] - q.at[1]) > 1.2, i + " and " + j))); });
test("every errand, step and place has its words", () => { for (const [k, t] of Object.entries(T.TASKS)) { assert(W["thing_" + k], "thing_" + k); t.steps.forEach(v => { assert(W["verb_" + v + "_" + k] || W["verb_" + v], v); assert(W["help_" + v], "no help for " + v); }); assert(t.prop ? W.seek : W["where_" + k], "where to look for " + k); } });
test("eight tasks in three parts, each begins with its own hidden thing, each can be done without the far rooms, and all have their words", () => {
  const l = Object.entries(T.STORIES), first = new Set(); assert.equal(l.length, 8); for (const [k, parts] of l) { assert.equal(parts.length, 3); const all = parts.flat(); assert(W["thing_" + k]); [1, 2, 3].forEach(i => assert(W["story_" + k + "_" + i], k + i)); assert.equal(all[0], k); assert(T.TASKS[k].breaks); first.add(all[0]); parts.forEach(p => assert.equal(p.length, 3)); const names = all.flatMap(t => t.split("|")); names.forEach(t => assert(T.TASKS[t], t)); all.forEach((t, i) => { assert(T.TASKS[t.split("|").pop()].on.some(id => !T.REGIONS[T.PLACES[id].region].far), k + ": " + t + " has no way without the far rooms"); if (i) assert(!T.TASKS[t.split("|")[0]].prop, "one hidden thing is enough"); }); assert.equal(new Set(all.map(t => t.split("|")[0])).size, 9, k + " asks for the same thing twice"); }
  assert.equal(first.size, 8);
});
test("every night can be won, whatever the converted break, undo or lie about, with 2 to 8 players", () => {
  let broken = 0, early = 0, undone = 0; for (let seed = 1; seed <= 700; seed++) {
    const r = rnd(seed), n = 2 + seed % 7, lim = E.NIGHT.breaks[n]; let s = E.newGame({ players: n, names: [], options: { level: seed % 3 } }, r), clock = 1000; const at = q => Array.from({ length: n }, () => ({ x: q.x, y: q.y, a: 0, r: 1 })), act = (p, a, q) => { s = E.act(s, p, Object.assign({ clock, at: at(q || { x: 0, y: 0 }) }, a), r).state; };
    for (let i = 0; i < n; i++) act(i, { type: "sign" }); act(null, { type: "doorOpens" }); if (seed % 2) for (let i = 0; i < n; i++) act(i, { type: "far" }); s.haunted[0] = true; s.lies[0] = 3; let k = 0;
    for (; k < 400 && s.phase === "search"; k++) {
      clock += 100; s.ready[0] = { blow: 0, wipe: 0, call: 0, lie: 0 }; const mine = s.signs.filter(z => !z.lie).map(z => z.who); assert.equal(new Set(mine).size, mine.length); s.tasks.forEach((t, i) => assert.equal(mine.includes(i), !E.finished(t) && t.list[t.at][1] <= s.watch, "whoever has something to do has exactly one errand")); const l = s.signs.filter(q => !q.lie); if (!l.length) { clock = s.ends; act(null, { type: "watch" }); continue; }
      const z = l[k % l.length], v = E.verb(z), left = () => E.view(s, z.who).task.left, was = left(), can = z.who && s.broken < lim;
      if (v === "open" && can && r() < 0.4) { act(0, { type: "wipe" }, z); early++; assert.equal(left(), was, "nobody knows yet"); act(z.who, { type: "touch", place: z.place }, z); assert.equal(left(), was + 1); }
      else if (v === "open") { act(z.who, { type: "touch", place: z.place }, z); if (can && r() < 0.6) { act(0, { type: "wipe" }, z); broken++; assert.equal(left(), was + 1); } }
      else if (v === "strike") act(z.who, { type: "touch", place: z.place }, z); else act(null, { type: "mark", id: z.id });
      const d = s.done.find(q => q.who); if (s.phase === "search" && d && s.broken < lim && r() < 0.1) { s.ready[0].wipe = 0; act(0, { type: "wipe" }, d); undone++; }
      if (s.phase === "search" && s.lies[0] && r() < 0.1) try { act(0, { type: "lie" }, { x: 0, y: -0.2 }); } catch (e) { assert(/Not here/.test(e.message)); }
    }
    assert.equal(s.phase, "home", "seed " + seed + " with " + n); assert(s.tasks.every(E.finished), "somebody could not finish"); assert(s.broken <= lim);
  } assert(broken > 100 && early > 100 && undone > 100, [broken, early, undone].join());
});
test("the ghost has corners to come from in every room, on free ground", () => { const L = require("./ground.js"); for (const [k, r] of Object.entries(T.REGIONS)) if (r.open) for (const [x, y] of r.hides) { assert(L.free(k, x, y), k + " " + [x, y]); assert.equal(E.regionOf({ x, y }), k); } });
test("the rooms beyond the courtyard open when every phone has them, and only then", () => {
  const r = rnd(3), far = z => T.REGIONS[T.PLACES[z.place].region].far; let sent = 0;
  for (let seed = 1; seed < 200; seed++) {
    let s = E.newGame({ players: 3, names: [], options: { level: 0 } }, r), wide = 0; const act = (p, a) => { const q = E.act(s, p, Object.assign({ clock: s.clock + 100, at: [] }, a), r); s = q.state; wide += q.events.filter(e => e.type === "wide").length; }, all = () => { while (s.signs.length) { assert(s.wide || !s.signs.some(far)); act(null, { type: "mark", id: s.signs[0].id }); } };
    for (const p of [0, 1, 2]) act(p, { type: "sign" }); act(null, { type: "doorOpens" }); act(0, { type: "far" }); act(1, { type: "far" }); act(1, { type: "far" }); all(); assert.equal(s.wide, false); if (seed % 2) act(2, { type: "far" }); else act(2, { type: "away" }); assert.equal(wide, 1); assert.equal(E.view(s, 0).wide, true);
    act(null, { type: "watch" }); assert.equal(s.watch, 1); while (s.signs.length) { if (s.signs.some(far)) sent++; act(null, { type: "mark", id: s.signs[0].id }); } act(null, { type: "watch" }); act(null, { type: "wind", clock: s.ends - E.WIDE.late + 1000 }); const old = s.signs[0]; act(null, { type: "mark", id: old.id }); assert(!far(s.signs[s.signs.length - 1]), "too late to send anybody that far");
  } assert(sent > 300, sent + " errands beyond the bridge");
});
test("from the forecourt one sees into the hall through its door only, and nobody sees round the altar", () => { const E1 = Math.PI / 2, q = (x, y, a = E1) => ({ x, y, a }); assert(E.sees(q(34, 1.8), false, 40.5, 1.8)); assert(!E.sees(q(34, 5), false, 40.5, 5)); assert(!E.sees(q(40.5, 4.3), false, 45.3, 3)); assert(E.sees(q(39, 5), false, 43, 5)); assert(!E.sees(q(28, 1.8), false, 32, 1.8)); });
test("every open region has names for all its ground, and a door leads towards every other room", () => {
  for (const k of reached) { const [i, j] = k.split(",").map(Number), at = E.regionOf({ x: i * G, y: j * G }), a = T.area(at, i * G, j * G); assert(a !== at && W["area_" + a], "no name for " + i * G + ", " + j * G); } assert.equal(T.area("stage", ...T.PLACES.drum.at), "left"); assert.equal(T.area("stage", ...T.PLACES.zither.at), "right"); assert.equal(T.area("stage", 0, -13), "gate");
  for (const k of ["garden", "hall", "house"]) assert(W["area_" + k]); assert.deepEqual(T.door("stage", "hall"), { x: 9.9, y: 1.8 }); assert.deepEqual(T.door("garden", "hall"), { x: 30.1, y: 1.8 }); assert.equal(T.door("stage", "stage"), null); const R = T.REGIONS, old = [R.hall, R.grotto]; R.hall = { doors: [["garden", 0, 0], ["grotto", 5, 5]] }; R.grotto = { doors: [["hall", 1, 1]] }; assert.deepEqual(T.door("stage", "grotto"), { x: 9.9, y: 1.8 }); assert.deepEqual(T.door("grotto", "stage"), { x: 1, y: 1 }); assert.deepEqual(T.door("hall", "stage"), { x: 0, y: 0 }); assert.deepEqual(T.door("hall", "grotto"), { x: 5, y: 5 }); [R.hall, R.grotto] = old;
});
console.log(passed + " passed");
