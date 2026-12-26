#!/usr/bin/env node
/* What a hand does at a place (src/gesture.js): node games/toomany/test-gesture.js */
const assert = require("assert"), path = require("path"), fs = require("fs");
(async () => {
  const { createGesture, GESTURES } = await import("data:text/javascript;base64," + fs.readFileSync(path.join(__dirname, "src/gesture.js")).toString("base64"));
  let bad = 0, n = 0; const test = (name, f) => { n++; try { f(); console.log("ok   " + name); } catch (e) { bad++; console.log("FAIL " + name + "\n     " + e.message.split("\n")[0]); } };
  const circle = (g, ms, turns, dir = 1, t0 = 0) => { const out = []; g.down(80, 0, t0); for (let t = 16; t <= ms * turns + 16; t += 16) { const a = dir * t / ms * Math.PI * 2; out.push(g.move(80 * Math.cos(a), 80 * Math.sin(a), t0 + t)); } return out.filter(Boolean); };
  const rub = (g, step) => { const out = []; let t = 0; for (let y = -80; y <= 80; y += 32) { out.push(g.down(-88, y, t)); for (let x = -88; x <= 88; x += 11) out.push(g.move(x, y, t += step)); out.push(g.up(t += 60)); } return out.filter(Boolean); };
  test("slow circles count, either way round", () => { for (const d of [1, -1]) assert.deepEqual(circle(createGesture("turn", { parts: 2 }), 1200, 2, d), ["part", "all"]); });
  test("a circle that is too fast jams and does not count", () => { const g = createGesture("turn"), l = circle(g, 200, 3); assert(l.includes("rough") && g.done === 0, JSON.stringify(l)); });
  test("half a circle stays when the finger is lifted", () => { const g = createGesture("turn"); circle(g, 1200, 0.5); g.up(700); assert(g.part > 0.45); assert.deepEqual(circle(g, 1200, 0.6, 1, 2000), ["all"]); });
  test("to and fro is not a circle", () => { const g = createGesture("turn"); g.down(80, 0, 0); for (let i = 1; i < 60; i++) { const a = 0.6 * Math.sin(i / 5); g.move(80 * Math.cos(a), 80 * Math.sin(a), i * 30); } assert.equal(g.done, 0); });
  test("wiping quietly is enough, one stripe is not", () => { const g = createGesture("wipe"); assert.deepEqual(rub(g, 16), ["all"]); const h = createGesture("wipe"); h.down(-80, 0, 0); for (let x = -80; x < 80; x += 8) h.move(x, 0, (x + 80) * 2); assert(h.done === 0 && h.part < 0.4); });
  test("wiping in a hurry squeaks", () => assert(rub(createGesture("wipe"), 3).includes("rough")));
  test("a rope has to be held down", () => { const g = createGesture("pull"); g.down(0, 0, 0); g.move(0, 125, 300); assert.equal(g.tick(600), ""); assert.equal(g.tick(300 + GESTURES.pull.hold), "all"); });
  test("a rope that is let go early snaps back", () => { const g = createGesture("pull"); g.down(0, 0, 0); g.move(0, 90, 300); assert.equal(g.up(320), "rough"); assert(g.done === 0 && g.part === 0); });
  test("strokes on the beat count, beside it they are loud, and one beat counts once", () => { const g = createGesture("beat", { parts: 3, t0: 1000 }), e = GESTURES.beat.every; assert.equal(g.down(0, 0, 1060), "part"); assert.equal(g.down(0, 0, 1120), "rough"); assert.equal(g.down(0, 0, 1000 + e * 0.5), ""); assert.equal(g.down(0, 0, 1000 + e * 2.5), "rough"); assert.equal(g.down(0, 0, 1000 + e * 3 - 80), "part"); assert.equal(g.down(0, 0, 1000 + e * 4), "all"); assert.equal(g.down(0, 0, 1000 + e * 5), ""); });
  console.log(bad ? `${bad} of ${n} failed` : `${n} passed`); process.exit(bad ? 1 : 0);
})();
