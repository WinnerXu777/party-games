/* node games/toomany/test-engine.js : the rules of the night, the ghost's walk, and what each phone may know. The errands have their own test, test-tasks.js. */
"use strict";
const assert = require("assert"), E = require("./engine.js"), S = require("./scares.js"), W = require("./words.js"), { NIGHT, HARM, TURN, LEVELS, HUNT } = E, FILM = require("./tale.js"); assert.deepEqual(NIGHT.tale, [FILM.long, FILM.short, FILM.short]); NIGHT.tale = 0;      // most tests begin at the gate
const dice = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let n = 0; const test = (name, f) => { try { f(); n++; } catch (e) { console.error("FAILED: " + name); console.error(e); process.exitCode = 1; } };
const far = { x: 0, y: -10, a: 0, r: false };

/* a night in the hand: do(player, action), everybody stands at `at`, the clock is moved with wait */
function night(k, seed, o) {
  const rng = dice(seed || 1), g = { rng, s: E.newGame({ players: k, names: ["Ana", "Bo", "Cy", "Di"].slice(0, k), options: o || {} }, rng), at: Array(k).fill(far), clock: 1000, events: [], seats: [...Array(k).keys()] };
  g.do = (p, a) => { const r = E.act(g.s, p, Object.assign({ clock: g.clock, at: g.at }, a), rng); g.s = r.state; g.events = r.events; return r.events.map(e => e.type); }; g.wait = ms => { g.clock += ms; }; g.stand = (p, q, a) => { g.at = g.at.slice(); g.at[p] = { x: q.x, y: q.y, a: a || 0, r: false }; };
  g.search = () => { g.seats.forEach(p => g.do(p, { type: "sign" })); g.do(null, { type: "doorOpens" }); assert.equal(g.s.phase, "search"); return g; }; g.sign = p => g.s.signs.find(z => z.who === p && !z.lie); g.mark = p => g.do(null, { type: "mark", id: g.sign(p).id });
  g.haunt = p => { g.do(null, { type: "taken", target: p }); g.do(g.seats.find(i => i !== p && !g.s.out[i]), { type: "relight", target: p }); g.wait(30000); return g; };
  /* an errand of our choice */
  g.give = (p, task, place, step) => { const s = JSON.parse(JSON.stringify(g.s)), q = E.PLACES[place].at; s.signs = s.signs.filter(z => z.who !== p && z.place !== place); s.signs.push({ id: s.next++, who: p, task, place, x: q[0], y: q[1], z: q[2], step: step || 0, hits: 0 }); s.opened = step ? s.opened.concat(place) : s.opened.filter(x => x !== place); if (!s.pool.includes(task)) s.pool.push(task); g.s = s; return g.sign(p); };
  return g;
}
const inHouse = (k, seed, o) => night(k, seed, o).search();

test("outfits instead of names: all different, dealt anew each night, and an outline in the dark never points at one person", () => {
  const O = require("./outfits.js"), rng = dice(4), all = new Set(), split = new Set(); for (let i = 0; i < 400; i++) for (const k of [2, 3, 4]) { const o = O.deal(k, rng); assert.equal(new Set(o).size, k); assert(o.every(x => x < 4), "no headdress before the figures have one"); all.add(o[0]); } assert.equal(all.size, 4); assert.equal(O.most(), 4); assert.deepEqual(night(3, 5).s.outfits.length, 3);
  O.READY.hats = true; try { for (let i = 0; i < 400; i++) for (let k = 2; k <= 8; k++) { const o = O.deal(k, rng), f = o.filter(x => x < 4).length; assert.equal(new Set(o).size, k); assert(k <= 4 ? f === 0 || f === k : f >= 2 && k - f >= 2, k + ": " + o); split.add(k + "/" + f); o.forEach(x => assert(W[O.outfit(x).word])); } } finally { O.READY.hats = false; } assert(split.has("6/2") && split.has("6/4") && split.has("8/4"));
});

for (const k of [2, 3, 4]) test(k + " players: enough signs, then the gate, and home", () => {
  for (let seed = 1; seed < 30; seed++) {
    const g = inHouse(k, seed); let i = 0; while (g.s.phase === "search") { assert.equal(g.s.signs.filter(z => !z.lie).length, k); g.mark(i++ % k); } assert.equal(g.s.phase, "home"); assert.equal(g.s.count, LEVELS[0].need[k]); g.do(null, { type: "gather" });
    if (k > 2) { assert.equal(g.s.phase, "count"); g.do(null, { type: "out", aims: Array(k).fill(null) }); } assert(g.s.result.won && g.s.result.why === "home"); assert.equal(E.ranking(g.s)[0].length, k); E.awards(g.s); assert.throws(() => g.do(0, { type: "back" }), /over/);
  }
});
test("the opening film: skipped by all, or over in its time, and none at all while its length is 0", () => {
  NIGHT.tale = [5000, 900, 900]; try {
    const g = night(3, 2); g.seats.forEach(p => g.do(p, { type: "sign" })); assert.equal(g.s.phase, "tale"); const w = world(3); w.t = g.s.ends - 1; assert.equal(E.where.tick(g.s, w, 250), null); w.t++; assert.deepEqual(E.where.tick(g.s, w, 250), { type: "told" });
    g.do(0, { type: "skip" }); g.do(1, { type: "skip" }); assert.deepEqual(E.view(g.s, 2).skipped, [true, true, false]); assert.equal(g.s.phase, "tale"); const h = night(3, 2); h.s = g.s; g.do(2, { type: "skip" }); assert.equal(g.s.phase, "search"); assert.equal(g.s.signs.length, 3); h.do(2, { type: "away" }); assert.equal(h.s.phase, "search"); const l = night(3, 2); l.seats.forEach(p => l.do(p, { type: "sign" })); l.do(null, { type: "told" }); assert.equal(l.s.phase, "search");
  } finally { NIGHT.tale = 0; }
});
test("changing sides: the ghost's touch, and only the phone of whoever it was knows", () => {
  const g = inHouse(3, 4); g.do(null, { type: "taken", target: 1 }); assert(g.s.out[1] && g.s.haunted[1]); assert.deepEqual(g.events, [{ type: "lanternOut", seat: 1, dir: null }]);
  g.do(null, { type: "wind" }); const plain = g.events.find(e => e.type === "lanternOut"); assert.deepEqual(Object.keys(plain).sort(), ["dir", "seat", "type"]);
  for (const p of [0, 2, null]) { const v = E.view(g.s, p), t = JSON.stringify(v); assert(!v.haunted && !v.ready && v.breaks === 0); for (const word of ["wears", "story", "broken", "ever", "bust", "prints", "signs\""]) assert(!t.includes('"' + word), word + " leaks"); assert(!t.includes('"lie"')); } assert(E.view(g.s, 1).haunted && E.view(g.s, 1).ready);
  g.do(null, { type: "taken", target: g.s.out[0] ? 2 : 0 }); assert.equal(g.s.haunted.filter(Boolean).length, 1, "one at a time");
});
test("a sign made by the haunted counts for nothing", () => { const g = inHouse(3, 4).haunt(1), c = g.s.count; g.mark(1); assert.equal(g.s.count, c); g.mark(0); assert.equal(g.s.count, c + 1); });
test("lanterns held out: the haunted come back, a wrong guess costs time and a light", () => {
  const g = inHouse(3, 6).haunt(2), ends = g.s.ends; g.do(null, { type: "point", target: 0, by: [1, 2] }); assert(g.s.out[0] && g.s.ends === ends - TURN.wrong); g.do(null, { type: "point", target: 2, by: [0, 1] }); assert(!g.s.haunted[2] && g.s.ends === ends - TURN.wrong + TURN.saved); assert(g.s.tally.saved[0] && g.s.tally.saved[1]);
  const two = inHouse(2, 6).haunt(1); assert(two.s.until > 0); two.do(null, { type: "wears off" }); assert(!two.s.haunted[1]); two.haunt(0); two.do(null, { type: "taken", target: 1 }); assert.equal(two.s.result.why, "both");
});
test("shattering what a friend has found: loud, for good, one more sign, and another errand at once", () => {
  const g = inHouse(3, 10).haunt(2), z = g.give(0, "mirror", "chestE", 1), need = g.s.need; g.stand(2, z); assert(g.do(2, { type: "wipe" }).includes("shattered")); assert.equal(g.s.need, need + 1); assert(g.sign(0) && g.sign(0).task !== "mirror"); assert(g.s.cut[2] > g.clock && E.view(g.s, 0).cut[2] > g.clock, "blood on the lantern is for everybody to see"); assert.throws(() => g.do(2, { type: "wipe" }), /Not yet/);
  for (let i = 0; i < 40; i++) { if (g.s.phase !== "search") break; g.s.need = 99; g.mark(i % 2); assert(!g.s.signs.some(q => q.task === "mirror" && !q.lie), "never again tonight"); }
});
test("breaking it in secret: only the breaker and the one who opens the closet ever learn of it", () => {
  const g = inHouse(3, 8).haunt(2), z = g.give(0, "mirror", "chestE"), need = g.s.need, w = world(3); w.pos = [far, far, { x: z.x + 1, y: z.y, a: 0, r: false }];
  assert.deepEqual(E.where.extra(g.s, w, 2).s, [[z.x, z.y, z.z]]); w.pos[0] = w.pos[2]; assert(!(E.where.extra(g.s, w, 0) || {}).s, "nobody else feels it"); w.pos[2] = far; assert(!(E.where.extra(g.s, w, 2) || {}).s, "not from far away");
  g.stand(2, z); assert.deepEqual(g.do(2, { type: "wipe" }), ["crack"]); assert.deepEqual(Object.keys(g.events[0]).sort(), ["type", "x", "y"]); assert.equal(g.s.need, need); assert.deepEqual(E.view(g.s, 0).errand, { task: "mirror", step: 0 }, "the owner still looks for it"); w.pos[2] = { x: z.x, y: z.y, a: 0, r: false }; assert(!(E.where.extra(g.s, w, 2) || {}).s);
  g.stand(1, z); assert.deepEqual(g.do(1, { type: "touch", place: "chestE" }), ["opened", "lost"]); assert(g.events[0].bust && !g.events[0].found); assert.equal(g.s.need, need + 1); assert.notEqual(g.sign(0).task, "mirror");
});
test("no more things break than the night allows, and then a finished sign can still be wiped", () => {
  for (const k of [2, 3, 4]) { const g = inHouse(k, 5); g.s.need = 99; g.haunt(1); for (let i = 0; i < NIGHT.breaks[k]; i++) { if (k === 2) { g.s.haunted[1] = true; g.s.until = g.clock + 1e6; } const z = g.give(0, i ? "mask" : "mirror", "chestE"); g.stand(1, z); g.do(1, { type: "wipe" }); g.wait(200000); }
    assert.equal(E.view(g.s, 1).breaks, 0); const z = g.give(0, "mirror", "chestW"); g.stand(1, z); assert.throws(() => g.do(1, { type: "wipe" }), /finished sign/); g.s.done.push({ id: 900, task: "drum", place: "chestW", x: z.x, y: z.y, z: z.z, who: 0 }); g.s.count = 3; assert.deepEqual(g.do(1, { type: "wipe" }), ["wiped"]); assert.equal(g.s.count, 2); }
});
test("the other harm: blowing out from behind, calling, ash in the incense, a false sign, and nobody else may", () => {
  const g = inHouse(4, 3).haunt(3); for (const t of ["blow", "wipe", "call", "lie", "burn"]) assert.throws(() => g.do(0, { type: t, target: 1 }), /never do that/);
  g.stand(0, { x: 0, y: 0 }, 0); g.stand(3, { x: 0, y: 1.5 }); assert.throws(() => g.do(3, { type: "blow", target: 0 }), /see you/); g.stand(3, { x: 0, y: -1.5 }); assert(g.do(3, { type: "blow", target: 0 }).includes("lanternOut")); assert.throws(() => g.do(3, { type: "blow", target: 1 }), /Not yet/);
  assert.deepEqual(g.do(3, { type: "call" }), ["green"]); g.stand(3, E.PLACE.burner); const e = g.s.ends; g.do(3, { type: "burn" }); assert.equal(g.s.ends, e - HARM.burn); assert(E.view(g.s, 0).ash[3] > g.clock); assert.throws(() => g.do(3, { type: "burn" }), /Only once/);
  g.s.signs = g.s.signs.filter(z => z.place !== "drum"); g.s.done = []; g.stand(3, { x: E.PLACES.drum.at[0], y: E.PLACES.drum.at[1] }); g.do(3, { type: "lie" }); const l = g.s.signs.find(z => z.lie); assert(l && l.who !== 3); const c = g.s.count; g.do(null, { type: "mark", id: l.id }); assert.equal(g.s.count, c); assert.equal(g.events[0].type, "lured");
});
test("asking for help: everybody sees the same spot, it does not follow anybody, and the haunted ask in the same words", () => {
  const g = inHouse(4, 3).haunt(3), z = { x: -7.23, y: 5.1 }; g.stand(0, z); assert.deepEqual(g.do(0, { type: "ask" }), ["asked"]); assert.deepEqual(g.events[0], { type: "asked", seat: 0, x: -7.2, y: 5.1 }); g.stand(0, { x: 5, y: 5 }); g.seats.concat(null).forEach(p => assert.deepEqual(E.view(g.s, p).asks, [{ x: -7.2, y: 5.1, until: g.clock + E.HELP.ms, again: g.clock + E.HELP.again }, null, null, null]));
  assert.throws(() => g.do(0, { type: "ask" }), /Not yet/); g.wait(E.HELP.again); g.do(0, { type: "ask" }); assert.equal(E.view(g.s, 1).asks[0].x, 5); g.stand(3, z); g.do(3, { type: "ask" }); assert.deepEqual(Object.keys(g.events[0]).sort(), ["seat", "type", "x", "y"]); assert.deepEqual(Object.keys(E.view(g.s, 0).asks[3]), Object.keys(E.view(g.s, 0).asks[0])); assert(!g.s.angry, "the ghost does not hear it");
  g.s.out[1] = true; g.do(1, { type: "ask" }); g.do(1, { type: "away" }); assert.equal(E.view(g.s, 0).asks[1], null); g.at = [null, null, null, null]; assert.throws(() => g.do(2, { type: "ask" }), /Walk/); while (g.s.phase === "search") g.mark(0); assert.deepEqual(g.s.asks, [null, null, null, null]); assert.throws(() => g.do(2, { type: "ask" }), /Not now/);
});
test("the count: the most lanterns stay behind, a haunted friend outside loses it for all", () => {
  const end = (aims, late) => { const g = inHouse(4, 7).haunt(3); while (g.s.phase === "search") g.mark(0); g.do(null, { type: "gather", late: !!late }); if (g.s.phase === "count") g.do(null, { type: "out", aims }); return g.s.result; }, r = end([3, 3, null, 0]); assert(r.won && r.left.join() === "3"); assert.deepEqual([end([null, null, null, null]).why, end([1, null, null, 1]).why], ["many", "many"]); assert(end([3, 0, null, null]).won, "a tie: both stay"); assert.equal(end([], true).why, "time", "nobody was at the gate");
});
test("the night ends badly: no time left, every lantern out", () => { const g = inHouse(3, 2); g.do(null, { type: "time" }); assert.equal(g.s.result.why, "time"); const h = inHouse(3, 2); h.seats.forEach(p => h.do(null, { type: "taken", target: p })); assert.equal(h.s.result.why, "dark"); assert(E.view(h.s, 0).result.story.length >= 3); });
test("somebody leaves and comes back, in every phase", () => {
  for (let seed = 1; seed < 20; seed++) { const g = night(3, seed); g.do(0, { type: "sign" }); g.do(1, { type: "sign" }); g.do(2, { type: "away" }); assert.equal(g.s.phase, "gate"); g.do(null, { type: "doorOpens" }); assert.equal(g.s.signs.length, 2); g.do(2, { type: "back" }); assert(g.sign(2)); g.haunt(2); g.do(2, { type: "away" }); assert(!g.s.haunted[2], "it does not leave with them"); g.do(0, { type: "away" }); while (g.s.phase === "search") g.mark(1); g.do(null, { type: "gather" }); assert(g.s.result.won); }
});

/* ---- people who stand and walk */
function world(k) { return { t: 1000, pos: Array(k).fill(null), trail: Array.from({ length: k }, () => []), g: null, mem: {} }; }
function put(w, p, x, y, a, r) { w.pos[p] = { x, y, a: a || 0, r: !!r }; const t = w.trail[p], l = t[t.length - 1]; if (!l || Math.hypot(l.x - x, l.y - y) > 0.1) t.push({ t: w.t, x, y }); }
/* lets time pass until the house wants something that is not in `pass` */
function run(g, w, ms, each, pass = ["wind", "glow"]) { const rng = dice(3); for (const end = w.t + ms; w.t < end;) { w.t += 250; g.clock = w.t; if (each) each(); w.g = E.where.copy(g.s, w, 250, rng); const a = E.where.tick(g.s, w, 250); if (a && !pass.includes(a.type)) return a; } return null; }
const facing = (p, q) => Math.atan2(q.x - p.x, q.y - p.y), started = (k, seed) => { const g = inHouse(k, seed), w = world(k); w.t = g.clock; g.s.ends += 9e6; return [g, w]; };
test("the gate opens after everybody has held up a lantern on the doorstep", () => { const g = night(2, 1); g.seats.forEach(p => g.do(p, { type: "sign" })); const w = world(2); put(w, 0, 0, -12.5, 0, true); put(w, 1, 1, -12.5); assert.equal(run(g, w, 10000), null); w.pos[1].r = true; assert.deepEqual(run(g, w, 3000), { type: "doorOpens" }); });
test("a sign needs a friend's light and the right way of standing", () => {
  const [g, w] = started(2, 9), z = g.give(0, "mirror", "chestE", 1), p = { x: z.x, y: z.y - 1.2 }; const calm = () => { w.mem.hunt = null; }; put(w, 0, p.x, p.y, 0, true); put(w, 1, -8, -10); assert.equal(run(g, w, 9000, calm, ["wind", "glow", "sniff"]), null, "nobody's light"); put(w, 1, z.x + 1, z.y - 1.5);
  put(w, 0, p.x, p.y, 0, false); assert.equal(run(g, w, 9000, calm, ["wind", "glow", "sniff"]), null, "the lantern is down"); w.pos[0].r = true; assert.deepEqual(run(g, w, 9000, calm, ["wind", "glow", "sniff"]), { type: "mark", id: z.id }); g.s.haunted[1] = true; assert(!E.shown(g.s, w.pos, z), "the light of the haunted shows nothing");
});
test("the ghost comes for whoever looks away, never moves or appears where somebody looks, and is held by a look for a few seconds", () => {
  for (const k of [2, 3, 4]) for (let seed = 1; seed < 8; seed++) { const [g, w] = started(k, seed); let old = null; for (let i = 0; i < k; i++) put(w, i, i * 0.8 - 1, 1.5, 0); const a = run(g, w, 90000, () => { old = w.g; }); assert(a && a.type === "sniff", k + " players: it arrives"); }
  const [g, w] = started(3, 5), rng = dice(8); let steps = 0; for (; w.t < 200000; w.t += 250) { for (let p = 0; p < 3; p++) { const a = w.t / 8000 + p * 2.1; put(w, p, Math.cos(a) * 6, -4 + Math.sin(a) * 3.5, a * 1.7); } const old = w.g; w.g = E.where.copy(g.s, w, 250, rng); E.where.tick(g.s, w, 250); if (w.g && (!old || Math.hypot(old.x - w.g.x, old.y - w.g.y) > 1e-9)) { steps++; assert(!w.pos.some(q => E.sees(q, false, w.g.x, w.g.y)), "moved in sight at " + w.t); } } assert(steps > 50, "steps " + steps);
});
test("beside you it listens: keep still and it goes by; walk, turn, lift the lantern or tremble and it has you; a friend can stare it away", () => {
  const meet = (k, move, look) => { const [g, w] = started(k, 4); for (let i = 0; i < k; i++) put(w, i, i * 0.8 - 1, 1.5, 0); const a = run(g, w, 90000); assert.equal(a.type, "sniff"); g.do(null, a); const q = g.s.sniff.seat, t0 = w.t; let moved = false; const v = run(g, w, 20000, () => { if (move && !moved && w.t - t0 > 2500) { moved = true; move(w.pos[q]); } if (look) { const f = (q + 1) % k; w.pos[f].a = facing(w.pos[f], w.g || { x: 0, y: 0 }); } }); return { g, w, q, v, ms: w.t - t0 }; };
  const calm = meet(2); assert.equal(calm.v.type, "passed"); assert(calm.ms >= HUNT.still - 500, "held " + calm.ms); assert(E.view(calm.g.s, calm.q).sniff > 0 && !E.view(calm.g.s, 1 - calm.q).sniff); for (const f of [o => { o.x += 0.3; }, o => { o.a += 0.4; }, o => { o.r = true; }, o => { o.s = true; }]) assert.equal(meet(3, f).v.type, "taken"); const saved = meet(3, null, true); assert.equal(saved.v.type, "passed"); assert(saved.ms < calm.ms);
});
test("a start of fright brings the ghost at once, tells nobody else, and whoever then holds still is passed by", () => {
  const { FLINCH } = E, ms = []; for (const k of [2, 3, 4]) for (let seed = 1; seed < 9; seed++) {
    const [g, w] = started(k, seed); w.t += 1000; g.clock = w.t; for (let i = 0; i < k; i++) { put(w, i, i * 1.5 - 6, -8 + i, 0); put(w, i, i * 1.5 - 2, 1.9, 0); } const q = seed % k; g.do(q, { type: "flinch" }); assert.deepEqual(g.events, [{ type: "hush" }]); assert(E.view(g.s, q).flinch > g.clock); g.seats.filter(i => i !== q).concat(null).forEach(i => assert.equal(E.view(g.s, i).flinch, 0));
    const t0 = w.t, a = run(g, w, FLINCH.ms); assert(a && a.type === "sniff" && a.target === q, k + " players, seed " + seed); ms.push(w.t - t0); g.do(null, a); assert.equal(g.s.flinch, null); assert.equal(run(g, w, 20000).type, "passed"); g.do(null, { type: "passed" }); g.do(q, { type: "flinch" }); assert.equal(g.s.flinch, null, "not twice in a row"); g.wait(FLINCH.again); g.do(q, { type: "flinch" }); assert(g.s.flinch); }
  assert(Math.max(...ms) < 8000, "it takes " + Math.max(...ms)); const h = inHouse(3, 2).haunt(1); h.do(1, { type: "flinch" }); assert.deepEqual([h.s.flinch, h.events], [null, []], "it does not hunt its own"); h.s.out[0] = true; h.do(0, { type: "flinch" }); assert.equal(h.s.flinch, null); h.s.sniff = { seat: 2, ms: 4500 }; h.do(2, { type: "flinch" }); assert.equal(h.s.flinch, null);
});
test("two lanterns on one person for four seconds, one is enough with two players", () => {
  const [g, w] = started(3, 6), only = ["wind", "glow", "sniff", "mark"]; put(w, 0, 0, -8, 0); put(w, 1, -2, -6, facing({ x: -2, y: -6 }, { x: 0, y: -8 }), true); put(w, 2, 2, -6, 0); w.t += 20000; assert.equal(run(g, w, 8000, null, only), null, "one light is not enough"); w.pos[2].a = facing({ x: 2, y: -6 }, { x: 0, y: -8 }); w.pos[2].r = true; const a = run(g, w, 5500, null, only); assert.equal(a.type, "point"); assert.equal(a.target, 0); assert.deepEqual(a.by, [1, 2]);
});
test("scares: the same house for every phone, another one every night, nothing loud too often, and soft leaves the shocks out", () => {
  assert.deepEqual(S.tonight(5, 3), S.tonight(5, 3)); const sets = new Set([...Array(40).keys()].map(i => S.tonight(i, 3).map(d => d.id || d).join())); assert(sets.size > 35, "nights that look alike: " + sets.size); const loud = ["head", "hand", "face"], seen = {};
  for (let i = 0; i < 4000; i++) { const k = S.inside(i, "chestE", 0, {}); seen[k] = (seen[k] || 0) + 1; assert(!loud.includes(S.inside(i, "chestE", 0, { quiet: true }))); } const sum = loud.reduce((a, k) => a + (seen[k] || 0), 0) / 4000; assert(sum > 0.12 && sum < 0.3, "loud " + sum); assert.equal(Object.keys(seen).length, Object.keys(S.INSIDE).length); assert(seen.nothing > 1000);
});
console.log(n + " tests passed");
