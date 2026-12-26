/* node games/twohouses/test-engine.js
   The solvers below play from what the phones show and nothing else: they only ever get view(state, seat). That is the proof that every puzzle can be solved,
   and counting what is left with one night's views alone is the proof that it takes both. */
"use strict";
const assert = require("assert"), E = require("./engine.js"), { DARK, LIT, PLACE } = E;
const mulberry32 = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let n = 0; const test = (name, f) => { try { f(); n++; } catch (e) { console.error("FAILED: " + name); console.error(e); process.exitCode = 1; } };
const range = k => [...Array(k).keys()], SEEDS = 120;

function night(players, seed) {
  const rng = mulberry32(seed || 1); let s = E.newGame({ players, names: ["Ana", "Bo", "Cy", "Di"].slice(0, players) }, rng);
  const g = { rng, events: [], get s() { return s; }, set s(x) { s = x; }, team: side => range(players).filter(i => s.side[i] === side && !s.away[i]),
    do(p, a, q) { const r = E.act(s, p, q ? Object.assign({ at: range(players).map(() => q) }, a) : a, rng); s = r.state; g.events = r.events; return r.events.map(e => e.type); },
    notes: side => g.team(side).map(i => E.view(s, i)), rest() { if (s.lock) g.do(null, { type: "time" }); } };
  return g;
}
const first = (views, f) => { for (const v of views) { const x = f(v); if (x !== undefined && x !== null) return x; } return null; };
const merge = (views, f) => { const out = []; views.forEach(v => (f(v) || []).forEach((x, i) => { if (x !== null && x !== undefined) out[i] = x; })); return out; };
const perms = a => (a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r])));

/* Each solver returns every answer that fits the notes it is given. */
const ITEM = Object.fromEntries(E.ITEMS.map(i => [i.id, i]));
function seatsFit(D, L) {                                                                               // item -> tables that fit
  const rules = [...D, ...L].flatMap(v => v.seats.rules), t = r => { const a = merge(D, v => v.seats[r]), b = merge(L, v => v.seats[r]); return range(r === "back" ? 4 : 5).map(i => Object.assign({}, a[i], b[i])); }, T = { back: t("back"), front: t("front") };
  return Object.fromEntries(E.ITEMS.map(it => { const r = rules.find(x => x.item === it.id); return [it.id, range(T[it.row].length).filter(i => { const x = T[it.row][i]; if (!r) return true; if (x.mark && x.mark !== r.mark) return false; const w = r.want === "lit" || r.want === "out" ? x.candle : x.slip; return !w || w === r.want; })]; }));
}
function duetFit(D, L) {                                                                                // every pair of moves, in order, that fits
  const all = [...D, ...L], prop = first(all, v => v.duet.prop), door = first(all, v => v.duet.door), plain = first(all, v => v.duet.plain), list = all.flatMap(v => v.duet.list || []), out = new Set();
  for (const x of list.length ? list.filter(x => !prop || x.prop === prop) : range(6).map(i => ({ string: i % 3, hit: i > 2 ? 1 : 0 }))) for (const straight of door === null ? [true, false] : [door === plain]) out.add(straight ? `play${x.string} strike${x.hit}` : `strike${1 - x.hit} play${x.string}`);
  return [...out];
}
function stones(D, L) { const own = [first(D, v => v.bridge.own), first(L, v => v.bridge.own)], danger = [first(L, v => v.bridge.theirs), first(D, v => v.bridge.theirs)]; return [0, 1].map(k => [0, 1, 2].filter(x => x !== own[k] && x !== danger[k])); }
function offerFit(D, L) {
  const all = [...D, ...L], g = k => first(all, v => v.offer[k]), rooms = g("rooms"), stamp = g("stamp"), twin = g("twin"), like = g("like"), red = g("red"), bowls = g("bowls"), out = [];
  for (const a of E.OBJECTS) for (const b of E.OBJECTS) for (const c of E.OBJECTS) {
    const s = [a, b, c]; if (new Set(s).size < 3 || (red && s.some(x => !red[x]))) continue;
    if (rooms) { const r = s.map(x => rooms.find(q => q.of.includes(x)).room); if (new Set(r).size < 3 || (bowls && r.join() !== bowls.join())) continue; if (stamp && stamp[s[r.indexOf(twin)]] !== stamp[s[r.indexOf(like)]]) continue; }
    out.push(s);
  }
  return out;
}
function ledgerFit(D, L) {
  const sign = merge(D, v => v.ledger.sign), c = merge(L, v => v.ledger.candle), lower = first(L, v => v.ledger.lower), d = { sign, tall: c.map(x => x.tall), smoke: c.map(x => x.smoke), lower };
  return E.ledgerFits(d, D.length > 0, L.length > 0);
}

/* A group that talks: both nights' notes together. */
const solve = {
  seats(g) { const f = seatsFit(g.notes(DARK), g.notes(LIT)); E.ITEMS.forEach(it => { assert.equal(f[it.id].length, 1, it.id + " fits " + f[it.id]); const p = g.team(it.side).find(i => E.view(g.s, i).seats.holds.includes(it.id)); assert(p !== undefined, "nobody holds " + it.id); g.do(p, { type: "place", item: it.id, table: f[it.id][0] }, PLACE[it.row][f[it.id][0]]); }); g.do(g.team(DARK)[0], { type: "confirm" }); g.do(g.team(LIT)[0], { type: "confirm" }); },
  duet(g) { while (g.s.phase === "duet") { const f = duetFit(g.notes(DARK), g.notes(LIT)); assert.equal(f.length, 1, f.join(" | ")); for (const m of f[0].split(" ")) { const v = +m.slice(-1), play = m[0] === "p"; g.do(g.team(play ? LIT : DARK)[0], { type: play ? "play" : "strike", v }, play ? PLACE.strings : PLACE.drum); assert(!g.s.lock, "wrong move " + m); } } },
  bridge(g) { let k = 0; while (g.s.phase === "bridge") { const D = g.notes(DARK), L = g.notes(LIT), f = stones(D, L); assert.deepEqual(f.map(x => x.length), [1, 1]); if (first(L, v => v.bridge.gaze)) g.do(g.team(DARK)[0], { type: "lower" }); g.do(g.team(LIT)[0], { type: "stone", v: f[1][0] }); g.do(g.team(DARK)[0], { type: "stone", v: f[0][0] }); assert(!g.s.lock); k++; } assert.equal(k, E.BAYS); },
  offer(g) { const f = offerFit(g.notes(DARK), g.notes(LIT)); assert.equal(f.length, 1); f[0].slice().sort().forEach(o => g.do(g.team(DARK)[0], { type: "burn", object: o }, PLACE.censer)); f[0].forEach((o, i) => g.do(g.team(LIT)[0], { type: "bowl", object: o, bowl: i }, PLACE.censer)); g.do(g.team(LIT)[0], { type: "present" }); },
  twist(g) { g.do(null, { type: "time" }); },
  coffin(g) {
    const inside = g.team(DARK)[0]; g.do(inside, { type: "lieDown" }, PLACE.coffin);
    while (g.s.phase === "coffin") {
      const D = g.notes(DARK), L = g.notes(LIT), order = merge(D, v => v.coffin.order), at = merge(L, v => v.coffin.at), i = D[0].coffin.step, me = E.view(g.s, inside).coffin; assert.equal(order.length, 4); assert.equal(at.length, 4);
      const c = at.indexOf(order[i]), k = me.count[c] === null ? me.below : me.count[c]; assert(k >= 1, "no count for this corner"); g.do(g.team(LIT)[0], { type: "knock", corner: c, times: k }, PLACE.coffin); assert(!g.s.lock); g.do(inside, { type: "slide", corner: c }); assert(!g.s.lock);
    }
  },
  ledger(g) { const f = ledgerFit(g.notes(DARK), g.notes(LIT)); assert.equal(f.length, 1); [DARK, LIT].forEach(k => { f[0].forEach((q, w) => g.do(g.team(k)[0], { type: "seal", what: w, tablet: q }, k === DARK ? PLACE.behind : PLACE.shrine)); g.do(g.team(k)[0], { type: "confirm" }); }); }
};
function start(g) { range(g.s.n).forEach(p => g.do(p, { type: "sign" })); assert.equal(g.s.phase, "split"); g.do(null, { type: "time" }); }
function to(g, phase) { if (g.s.phase === "book") start(g); while (g.s.phase !== phase) solve[g.s.phase](g); return g; }
const everyDeal = (phase, f, seeds) => { for (const k of [2, 3, 4]) for (let i = 1; i <= (seeds || SEEDS); i++) f(to(night(k, i * 7 + k), phase), k); };

for (const k of [2, 3, 4]) test(k + " players: " + SEEDS + " nights solved from the phones alone, without one mistake", () => {
  for (let i = 1; i <= SEEDS; i++) { const g = to(night(k, i), "door"); assert.equal(g.s.steps, 0); assert.equal(E.view(g.s, 0).caller, null); range(k).forEach(p => g.do(p, { type: "leave" }, PLACE.door)); assert(E.isOver(g.s)); assert.deepEqual([g.s.result.how, g.s.result.won], ["won", true]); assert.deepEqual(E.ranking(g.s), [range(k)]); }
});
test("the split: two and two, one and one, and with three people one is alone in the bright house", () => { for (const [k, lit] of [[2, 1], [3, 1], [4, 2]]) { const who = new Set(); for (let i = 1; i < 60; i++) { const s = night(k, i).s; assert.equal(s.side.filter(x => x === LIT).length, lit); who.add(s.side.indexOf(LIT)); assert.equal(E.view(s, 0).side, null, "nobody knows before the gate shuts"); } assert(who.size > 1); } });

/* ---- it takes both nights ---- */
test("cold seats: with one night's notes at least two tables stay possible for every object", () => everyDeal("seats", g => { for (const [D, L] of [[g.notes(DARK), []], [[], g.notes(LIT)]]) Object.entries(seatsFit(D, L)).forEach(([id, t]) => assert(t.length >= 2, id + " " + t)); }));
test("cold seats: the stool moves for a wrong table as well, and the lit side never learns which object it was", () => { const g = to(night(2, 5), "seats"), d = g.team(DARK)[0], l = g.team(LIT)[0], bad = (g.s.seats.answer[0] + 1) % 4; g.do(d, { type: "place", item: "teacup", table: bad }, PLACE.back[bad]); const v = E.view(g.s, l).seats; assert.deepEqual(v.moved, [bad]); assert.equal(v.placed.teacup, undefined); });
test("duet: one night alone cannot tell the next move, and the second round changes places", () => everyDeal("duet", g => {
  assert(duetFit(g.notes(DARK), []).length >= 4); assert(duetFit([], g.notes(LIT)).length >= 4); assert(g.notes(LIT).every(v => v.duet.sees && !v.duet.list));
  while (g.s.round === 0) { const [a, b] = duetFit(g.notes(DARK), g.notes(LIT))[0].split(" "); for (const m of [a, b]) g.do(g.team(m[0] === "p" ? LIT : DARK)[0], { type: m[0] === "p" ? "play" : "strike", v: +m.slice(-1) }, m[0] === "p" ? PLACE.strings : PLACE.drum); }
  assert(g.notes(DARK).every(v => v.duet.sees)); assert(duetFit([], g.notes(LIT)).length >= 4);
}, 40));
test("bridge: alone each night is left with two stones for itself and for the others", () => everyDeal("bridge", g => { assert.deepEqual(stones(g.notes(DARK), []).map(x => x.length), [2, 2]); assert.deepEqual(stones([], g.notes(LIT)).map(x => x.length), [2, 2]); }));
test("bridge: guessing gets nobody across", () => { let over = 0; for (let i = 1; i <= 40; i++) { const g = to(night(2, i), "bridge"); for (let k = 0; k < 30 && g.s.phase === "bridge"; k++) { g.rest(); if (g.rng() < 0.5) g.do(g.team(DARK)[0], { type: "lower" }); const a = stones(g.notes(DARK), [])[0], b = stones([], g.notes(LIT))[1]; g.do(g.team(LIT)[0], { type: "stone", v: b[Math.floor(g.rng() * 2)] }); g.do(g.team(DARK)[0], { type: "stone", v: a[Math.floor(g.rng() * 2)] }); } if (g.s.phase !== "bridge") over++; } assert(over <= 8, over + " of 40 got across in 30 guesses"); });
test("offering: dark alone keeps at least four sets, lit alone twenty-four ways to fill the bowls", () => everyDeal("offer", g => { assert(new Set(offerFit(g.notes(DARK), []).map(x => x.slice().sort().join())).size >= 4); assert.equal(offerFit([], g.notes(LIT)).length, 24); }));
test("coffin: lit never sees an order or a count, dark never sees where a symbol sits, and only who lies inside sees the counts", () => everyDeal("coffin", (g, k) => {
  assert.equal(E.view(g.s, g.team(DARK)[0]).coffin.count, undefined); g.do(g.team(DARK)[0], { type: "lieDown" }, PLACE.coffin); g.notes(LIT).forEach(v => { assert.equal(v.coffin.order, undefined); assert.equal(v.coffin.count, undefined); assert.equal(v.coffin.below, undefined); }); g.notes(DARK).forEach(v => assert.equal(v.coffin.at, undefined));
  if (k > 2) { const o = g.notes(DARK).map(v => v.coffin.order.filter(Boolean).length); assert.deepEqual(o, [2, 2]); assert.equal(E.view(g.s, g.team(DARK)[1]).coffin.count, undefined); }
}, 40));
test("ledger: each night alone keeps six answers or more, and the hiding place is never the master's seat", () => everyDeal("ledger", g => { assert(ledgerFit(g.notes(DARK), []).length >= 6); assert(ledgerFit([], g.notes(LIT)).length >= 6); assert.notEqual(g.s.ledger.answer[0], 1); }));
test("nobody but the players of a night gets its notes: the table view is empty", () => { for (const ph of ["seats", "duet", "bridge", "offer", "coffin", "ledger", "door"]) { const g = to(night(4, 9), ph), v = E.view(g.s, null); ["seats", "duet", "bridge", "offer", "coffin", "ledger", "lamp", "named"].forEach(k => assert.equal(v[k], undefined, ph + " " + k)); assert.equal(v.side, null); assert.equal(v.caller, null); } });

/* ---- mistakes ---- */
test("a mistake brings the Caller nearer, and only the other night is told", () => {
  const g = to(night(4, 3), "duet"), w = E.view(g.s, g.team(LIT)[0]).duet; assert(w); let bad = null;
  for (const v of [0, 1, 2]) { const s0 = g.s; g.do(g.team(LIT)[0], { type: "play", v }, PLACE.strings); if (g.s.lock) { bad = v; break; } g.s = s0; } assert(bad !== null);
  assert.equal(g.s.steps, 1); g.notes(LIT).forEach(v => assert.equal(v.caller, null)); g.notes(DARK).forEach(v => assert.deepEqual(v.caller, { steps: 1 }));
  assert(!JSON.stringify(g.events).includes("side\":1,\"type\":\"wrong")); assert.throws(() => g.do(g.team(LIT)[0], { type: "play", v: 0 }, PLACE.strings), /Wait/); g.do(null, { type: "time" }); assert(!g.s.lock);
});
test("a wrong stone sends both back one bay and the stones change; moving under its eyes counts as wrong", () => {
  const g = to(night(2, 4), "bridge"), step = (sleepy) => { const f = stones(g.notes(DARK), g.notes(LIT)); if (!sleepy && first(g.notes(LIT), v => v.bridge.gaze)) g.do(g.team(DARK)[0], { type: "lower" }); g.do(g.team(LIT)[0], { type: "stone", v: f[1][0] }); return g.do(g.team(DARK)[0], { type: "stone", v: f[0][0] }); };
  while (g.s.bridge.bay < g.s.bridge.gazeAt) step(); const at = g.s.bridge.bay; assert(step(true).includes("misstep")); assert.equal(g.s.bridge.bay, at - 1); g.rest(); while (g.s.phase === "bridge") step(); assert.equal(g.s.phase, "offer");
});
test("looking back on the bridge: half a second, more than 120 degrees, and only out on the bridge", () => {
  const g = to(night(2, 6), "bridge"), look = (x, a, ms) => { const w = { t: 0, pos: [{ x, y: 1.8, a, r: 0 }, null], mem: {} }; let r = null; for (let t = 0; t < ms; t += 250) r = r || E.where.tick(g.s, w, 250); return r; }, east = Math.PI / 2;
  assert.equal(look(19, east, 5000), null); assert.equal(look(19, east + 1.9, 5000), null); assert.equal(look(19, -east, 250), null); assert.equal(look(5, -east, 5000), null); assert.deepEqual(look(19, -east, 500), { type: "lookedBack", seat: 0 }); assert.deepEqual(look(19, 3 * east + 4 * Math.PI, 500), { type: "lookedBack", seat: 0 });
  assert.deepEqual(g.do(null, { type: "lookedBack", seat: 0 }), ["lookedBack"]); assert.equal(g.events[0].seat, 0); assert.equal(g.s.steps, 1); assert.equal(look(19, -east, 500), null, "not twice in a row");
});
test("whoever lies in the coffin can always get out, and nothing is lost", () => {
  const g = to(night(3, 8), "coffin"), [a, b] = g.team(DARK), l = g.team(LIT)[0]; g.do(a, { type: "lieDown" }, PLACE.coffin); assert.throws(() => g.do(b, { type: "lieDown" }, PLACE.coffin));
  const c = E.view(g.s, l).coffin.at.indexOf(merge(g.notes(DARK), v => v.coffin.order)[0]), k = g.s.coffin.count[c]; g.do(l, { type: "knock", corner: c, times: k }, PLACE.coffin); g.do(a, { type: "slide", corner: c }); assert.equal(g.s.coffin.step, 1);
  g.do(l, { type: "knock", corner: c, times: k }, PLACE.coffin); assert(g.s.lock); g.do(a, { type: "getOut" }); assert.equal(g.s.coffin.inside, null); g.rest(); assert.throws(() => g.do(l, { type: "knock", corner: 0, times: 1 }, PLACE.coffin), /hollow/); g.do(b, { type: "lieDown" }, PLACE.coffin); assert.equal(g.s.coffin.step, 1); assert(E.view(g.s, b).coffin.count);
});
test("the last puzzle: two mistakes are forgiven, one if the Caller is close, and then the bright house keeps them", () => {
  const spoil = g => { const v = g.s.ledger.answer.slice(); [v[0], v[1]] = [v[1], v[0]]; [DARK, LIT].forEach(k => { v.forEach((q, w) => g.do(g.team(k)[0], { type: "seal", what: w, tablet: q }, k === DARK ? PLACE.behind : PLACE.shrine)); g.do(g.team(k)[0], { type: "confirm" }); }); };
  for (const [steps, tries] of [[0, 3], [E.FEARED, 2]]) { const g = to(night(2, 12), "coffin"); g.s.steps = steps; solve.coffin(g); let k = 0; while (!E.isOver(g.s)) { spoil(g); k++; g.rest(); } assert.equal(k, tries); assert.deepEqual([g.s.result.how, g.s.result.won], ["lost", false]); }
});
test("a disagreement between the two nights is a mistake too, and all candles have been read before they go out", () => { const g = to(night(2, 3), "ledger"), a = g.s.ledger.answer, [d] = g.team(DARK), [l] = g.team(LIT); a.forEach((q, w) => g.do(d, { type: "seal", what: w, tablet: q }, PLACE.behind)); assert(!g.s.snuffed); a.slice(0, 2).forEach((q, w) => g.do(l, { type: "seal", what: w, tablet: q }, PLACE.shrine)); assert(!g.s.snuffed); const free = range(7).find(i => !a.includes(i)); assert(g.do(l, { type: "seal", what: 2, tablet: free }, PLACE.shrine).includes("snuff")); g.do(d, { type: "confirm" }); g.do(l, { type: "confirm" }); assert.equal(g.s.wrong, 1); });

/* ---- hints, and being stuck ---- */
test("the house helps after a while, sooner after two mistakes, and in the end lets them on for a step", () => {
  for (const ph of ["seats", "duet", "bridge", "offer", "coffin"]) { const g = to(night(3, 2), ph), order = ["seats", "duet", "bridge", "offer", "twist", "coffin", "ledger"]; assert.throws(() => g.do(0, { type: "force" }), /Not yet/); let ms = 0; for (let i = 0; i < 4; i++) { const d = E.deadline(g.s); ms += d.ms; g.do(null, d.action); } assert.equal(ms, 360000); assert.equal(E.deadline(g.s), null); assert(E.view(g.s, 0).canForce); g.do(0, { type: "force" }); assert.equal(g.s.phase, order[order.indexOf(ph) + 1]); assert.equal(g.s.steps, 1); }
});
test("forcing the last door leaves the others behind: the dark side only, and only on purpose", () => { const g = to(night(2, 2), "ledger"); for (let i = 0; i < 4; i++) g.do(null, { type: "time" }); const [d] = g.team(DARK), [l] = g.team(LIT); assert(!E.view(g.s, l).canForce); assert.throws(() => g.do(l, { type: "force", sure: true })); assert.throws(() => g.do(d, { type: "force" }), /names/); g.do(d, { type: "force", sure: true }); assert.equal(g.s.result.how, "lost"); });
test("clocks have different names, so that each one starts anew", () => { const g = to(night(2, 1), "seats"), keys = new Set([E.deadline(g.s).key]); g.do(null, { type: "time" }); keys.add(E.deadline(g.s).key); g.do(null, { type: "time" }); keys.add(E.deadline(g.s).key); assert.equal(keys.size, 3); });

/* ---- the lamp ---- */
test("the lamp: too early it lights itself again and costs one step, once; at the end it takes both nights", () => {
  const g = to(night(2, 5), "coffin"), [d] = g.team(DARK), [l] = g.team(LIT); assert.deepEqual(g.do(d, { type: "blowLamp" }, PLACE.lamp), ["lampAgain"]); g.do(d, { type: "blowLamp" }, PLACE.lamp); assert.equal(g.s.steps, 1);
  to(g, "door"); g.do(d, { type: "blowLamp" }, PLACE.lamp); assert(!E.isOver(g.s)); assert.throws(() => g.do(d, { type: "touchLamp" }, PLACE.lamp)); assert.deepEqual(g.do(l, { type: "touchLamp" }, PLACE.lamp), [], "nobody is told"); assert.equal(E.view(g.s, d).lamp.holding, undefined);
  g.do(l, { type: "letGo" }); g.do(d, { type: "blowLamp" }, PLACE.lamp); assert(!E.isOver(g.s)); g.do(l, { type: "touchLamp" }, PLACE.lamp); g.do(d, { type: "blowLamp" }, PLACE.lamp); assert.deepEqual([g.s.result.how, g.s.result.won], ["ended", true]);
});
test("things have to be done where they are", () => { const g = to(night(2, 5), "seats"); assert.throws(() => g.do(g.team(DARK)[0], { type: "place", item: "teacup", table: 0 }), /Walk/); assert.throws(() => g.do(g.team(DARK)[0], { type: "place", item: "sash", table: 0 }, PLACE.front[0]), /answers/); });

/* ---- phones that drop out ---- */
test("when somebody drops out, their partner has the whole night's notes and the group can finish", () => {
  for (const ph of ["seats", "duet", "bridge", "offer", "coffin", "ledger"]) for (const k of [3, 4]) for (const side of k === 3 ? [DARK] : [DARK, LIT]) {
    const g = to(night(k, 21), ph), gone = g.team(side)[0]; if (ph === "coffin" && side === DARK) g.do(gone, { type: "lieDown" }, PLACE.coffin); g.do(gone, { type: "away" }); assert.equal(g.s.coffin.inside, null); solve[ph](g); to(g, "door"); g.team(DARK).concat(g.team(LIT)).forEach(p => g.do(p, { type: "leave" }, PLACE.door)); assert.equal(g.s.result.how, "won"); assert.equal(g.s.steps, 0);
  }
});
test("when a whole night is empty the others are told, and nothing breaks when it comes back", () => { const g = to(night(2, 21), "offer"), l = g.team(LIT)[0], d = g.team(DARK)[0]; g.do(l, { type: "away" }); assert.deepEqual(E.view(g.s, d).empty, [LIT]); g.do(l, { type: "back" }); assert.deepEqual(E.view(g.s, d).empty, []); to(g, "door"); });
test("rehearsals reach every ending, and the state stays plain JSON", () => { const seen = new Set(); for (let i = 1; i < 200; i++) { const g = night(2 + i % 3, i); let k = 0; while (!E.isOver(g.s) && k++ < 800) { const a = E.rehearse(g.s, g.rng); g.do(a.seat, a.action); } assert(E.isOver(g.s)); assert.deepEqual(JSON.parse(JSON.stringify(g.s)), g.s); seen.add(g.s.result.how); } assert(seen.has("won") && seen.has("ended")); });
console.log(n + " tests passed");
