#!/usr/bin/env node
/* The plain functions behind the shared ending, the room pill and the "already seen" lists: node tools/test-finish.js */
"use strict";
const assert = require("assert"), Finish = require("../platform/finish.js"), Seen = require("../platform/seen.js"), Shell = require("../platform/room-shell.js");
let n = 0; const ok = (name, fn) => { try { fn(); n++; console.log("ok   " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const aw = (seat, title) => ({ seat, title, detail: "x" }), who = l => l.map(a => a.seat + a.title);

ok("awards: at most one each, each title once, the best first", () => assert.deepStrictEqual(who(Finish.pickAwards([aw(0, "A"), aw(0, "B"), aw(1, "C"), aw(2, "C")], 3)), ["0A", "1C"]));
ok("awards: a player with two gives one up when somebody else can only have that one", () => assert.deepStrictEqual(who(Finish.pickAwards([aw(0, "A"), aw(0, "B"), aw(1, "A")], 2)), ["0B", "1A"]));
ok("awards: rubbish from an engine is left out, and nobody gets one that was not earned", () => { assert.deepStrictEqual(Finish.pickAwards([null, aw(9, "A"), aw(-1, "A"), { seat: 0 }, { seat: 1, title: 5 }], 2), []); assert.deepStrictEqual(Finish.pickAwards(null, 4), []); });
ok("awards: numbers for the text come along, nothing else does", () => assert.deepStrictEqual(Finish.pickAwards([{ seat: 0, title: "A", detail: "{n}", vars: { n: 3, evil: {} } }], 1)[0].vars, { n: 3 }));
ok("podium: ties share a block, the places after them move on, the rest stand on the floor", () => {
  const p = Finish.podium([[2], [0, 3], [1], [4], [5]]); assert.deepStrictEqual(p.blocks.map(b => [b.place, b.seats]), [[1, [2]], [2, [0, 3]], [4, [1]]]); assert.deepStrictEqual(p.rest, [{ place: 5, seat: 4 }, { place: 6, seat: 5 }]); assert.deepStrictEqual(p.last, [5]); });
ok("podium: nobody sulks when everybody ties", () => assert.deepStrictEqual(Finish.podium([[0, 1, 2]]).last, []));

ok("seen: only different whole numbers, a thousand at most, the newest kept", () => { assert.deepStrictEqual(Seen.clean([1, 1, "2", 2.5, -1, null, 3]), [1, 3]); const l = Seen.clean(Array.from({ length: 1500 }, (_, i) => i)); assert.strictEqual(l.length, 1000); assert.strictEqual(l[999], 1499); assert.deepStrictEqual(Seen.clean("x"), []); });
ok("seen: used questions are added; when the engine had to start over, so does the list", () => { assert.deepStrictEqual(Seen.merge([1, 2], [3]), [1, 2, 3]); assert.deepStrictEqual(Seen.merge([1, 2, 3], [3, 5]), [3, 5]); });
ok("seen: kept per game on the phone, and a broken store is no problem", () => { const m = {}, s = Seen.make({ getItem: k => m[k] || null, setItem: (k, v) => { m[k] = v; } }); s.add("quiz", [4]); s.add("quiz", [7]); assert.deepStrictEqual(s.avoid("quiz"), [4, 7]); assert.deepStrictEqual(s.avoid("wager"), []); s.forget("quiz"); assert.deepStrictEqual(s.avoid("quiz"), []); assert.deepStrictEqual(Seen.make({ getItem() { throw new Error("no"); }, setItem() { throw new Error("no"); } }).avoid("quiz"), []); });

const P = names => names.map(name => ({ name })), snap = o => Object.assign({ status: "playing", you: 0, host: 0, view: {}, players: P(["Ann", "Comet", "Pixel"]), waiting: [] }, o);
ok("pill: names one or two people, counts more, and says when it is you", () => {
  assert.strictEqual(Shell.pillModel(snap({ waiting: [1] })).text, "Waiting for Comet"); assert.strictEqual(Shell.pillModel(snap({ waiting: [1, 2] })).text, "Waiting for Comet and Pixel");
  assert.strictEqual(Shell.pillModel(snap({ players: P(["A", "B", "C", "D"]), waiting: [1, 2, 3] })).text, "Waiting for 3"); const m = Shell.pillModel(snap({ waiting: [0, 1] })); assert(m.mine); assert.strictEqual(m.text, "Your turn"); });
ok("pill: everybody's face with a tick or a pencil while all choose; one face when it is one person's turn", () => {
  assert.deepStrictEqual(Shell.pillModel(snap({ waiting: [1] })).faces, [{ seat: 0, wait: false }, { seat: 1, wait: true }, { seat: 2, wait: false }]); assert.deepStrictEqual(Shell.pillModel(snap({ waiting: [1], view: { turn: 1 } })).faces, [{ seat: 1, wait: true }]); });
ok("pill: says nothing about who is busy when the server hides it", () => { const m = Shell.pillModel(snap({ waiting: null })); assert.strictEqual(m.text, ""); assert.deepStrictEqual(m.faces, []); });
const over = o => snap(Object.assign({ status: "over", ready: [] }, o));
ok("after the game: the host plays again, a guest says I'm in, a series goes to the next game, a watcher only reads", () => {
  assert(/data-rs="rematch"[^>]*>Play again/.test(Shell.endRow(over())) && /data-rs="lobby"[^>]*>Another game/.test(Shell.endRow(over()))); const g = Shell.endRow(over({ you: 1 })); assert(/I&#39;m in|I'm in/.test(g) && !/rematch|lobby/.test(g)); assert(/Waiting for Ann to start/.test(Shell.endRow(over({ you: 1, ready: [1] }))));
  assert(/In for another: Comet/.test(Shell.endRow(over({ ready: [1] })))); const s = Shell.endRow(over({ series: { done: false } })); assert(/Next game/.test(s) && !/rematch/.test(s)); assert(!/<button/.test(Shell.endRow(over({ watching: true, you: null })))); });
console.log(n + " passed");
