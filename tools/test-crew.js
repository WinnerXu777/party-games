/* The shared crew: node tools/test-crew.js  (pure logic, no browser; the picker is checked in tools/crew-ui.js) */
"use strict";
const assert = require("assert"), C = require("../platform/crew.js");
let n = 0, bad = 0; const test = (name, fn) => { n++; try { fn(); console.log("ok  ", name); } catch (e) { bad++; console.log("FAIL", name, "\n     ", e.message); } };
const mem = d => { d = d || {}; return { getItem: k => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, d }; };

test("12 animals and 12 colours, and every animal draws in every mood and pose", () => {
  assert.strictEqual(new Set(C.ANIMALS).size, 12); assert.strictEqual(new Set(C.COLORS.map(c => c.hex)).size, 12);
  C.ANIMALS.forEach(animal => { const seen = new Set(); C.MOODS.forEach(mood => { const s = C.svg({ animal, color: "#3E9BF3" }, { mood }); assert(!/NaN|undefined|null/.test(s), animal + " " + mood); seen.add(s); }); assert.strictEqual(seen.size, C.MOODS.length, animal + " has a mood that looks like another"); });
  ["stand", "run", "jump"].forEach(pose => [0, .3, .77].forEach(phase => assert(!/NaN|undefined/.test(C.figureSvg({ animal: "cat", color: "#EE4F3C" }, { pose, phase })))));
});
test("a picture never breaks a page: unknown animals, colours and titles are safe", () => {
  const s = C.svg({ animal: "dragon", color: '"><script>' }, { title: '"><img src=x>' }); assert(!/<script|<img/.test(s)); assert(/<path/.test(s));
});
test("the crew is saved and read back, and names are tidied", () => {
  const st = mem(), a = C.make({ storage: st }), m = a.add({ name: "  Mei \n Lin   the Great ", animal: "owl", color: "#22A56C" }); assert.strictEqual(m.name, "Mei Lin the"); assert.deepStrictEqual(C.make({ storage: st }).list(), [m]);
  a.update(m.id, { name: "小明", animal: "dragon", color: "red" }); assert.deepStrictEqual(a.get(m.id), { id: m.id, name: "小明", animal: "owl", color: "#22A56C" }, "bad values change nothing");
  a.setLast([m.id, "gone"]); assert.deepStrictEqual(C.make({ storage: st }).last(), [m.id]); a.remove(m.id); assert.deepStrictEqual([a.list(), a.last()], [[], []]);
});
test("adding with no name uses the animal's, and the suggestions do not repeat until they run out", () => {
  const a = C.make({ storage: mem() }), all = Array.from({ length: 12 }, () => a.add()); assert.strictEqual(new Set(all.map(m => m.animal)).size, 12); assert.strictEqual(new Set(all.map(m => m.color)).size, 12); assert.strictEqual(all[0].name, "Fox");
  assert.strictEqual(a.add({ animal: "fox" }).name, "Fox 2"); while (!a.full) a.add(); assert.strictEqual(a.add(), null, "a full crew refuses politely");
});
test("broken or tampered storage gives a usable crew", () => {
  assert.deepStrictEqual(C.make({ storage: mem({ [C.KEY]: "{nope" }) }).list(), []);
  const good = { id: "a1", name: "Bo", animal: "cat", color: "#EE4F3C" }, l = C.make({ storage: mem({ [C.KEY]: JSON.stringify({ list: [good, good, { id: "<b>", name: "x", animal: "cat", color: "#EE4F3C" }, { id: "b", name: "", animal: "cat", color: "#EE4F3C" }, null, { id: "c", name: "Q", animal: "cat", color: "javascript:1" }], last: ["a1", "a1", "zz"] }) }) });
  assert.deepStrictEqual(l.list(), [good]); assert.deepStrictEqual(l.last(), ["a1"]);
  const throws = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } }; const b = C.make({ storage: throws }); assert(b.add({ name: "Bo" })); assert.strictEqual(b.list().length, 1, "works for this visit even when saving is blocked");
});
test("the name already typed in the lobby is the first of the crew, but only until there is a crew", () => {
  const st = mem({ "party-games.name": "Caleb" }), a = C.make({ storage: st }); assert.deepStrictEqual(a.list().map(m => m.name), ["Caleb"]); a.remove("me"); assert.deepStrictEqual(C.make({ storage: st }).list(), [], "removed means removed");
});
test("cast(): in one game nobody shares a colour or a name, and the saved crew is untouched", () => {
  const red = "#EE4F3C", l = [{ id: "a", name: "Sam", animal: "fox", color: red }, { id: "b", name: "sam", animal: "fox", color: red }, { id: "c", name: "Di", animal: "cat", color: "#3E9BF3" }], v = C.cast(l);
  assert.deepStrictEqual(v.map(x => x.name), ["Sam", "sam 2", "Di"]); assert.strictEqual(v[0].color, red); assert.strictEqual(v[2].color, "#3E9BF3", "a later player keeps a colour of their own"); assert.strictEqual(new Set(v.map(x => x.color)).size, 3); assert.strictEqual(l[1].color, red);
  const many = C.cast(Array.from({ length: 12 }, (_, i) => ({ id: "x" + i, name: "Longest name", animal: "pig", color: red }))); assert.strictEqual(new Set(many.map(x => x.color)).size, 12); assert.strictEqual(new Set(many.map(x => x.name)).size, 12); assert(many.every(x => [...x.name].length <= C.NAME_MAX));
});
test("forNames(): every phone works out the same crew, with no two animals or colours alike up to 12", () => {
  const names = ["Ann", "Bo", "Ann", "小明", "Di", "Ed", "Flo", "Gus", "Hal", "Ivy", "Jo", "Kim"], a = C.forNames(names); assert.deepStrictEqual(a, C.forNames(names.slice())); assert.strictEqual(new Set(a.map(x => x.animal)).size, 12); assert.strictEqual(new Set(a.map(x => x.color)).size, 12); assert.deepStrictEqual(a.map(x => x.name), names);
  assert.strictEqual(C.forNames(Array(20).fill("x")).length, 20); assert.strictEqual(C.forNames(["Mei"])[0].animal, C.forNames([" mei "])[0].animal);
});
test("forRoom(): what people chose is kept, a clash goes to the first seat, and the rest are filled in alike everywhere", () => {
  const red = "#EE4F3C", ps = [{ name: "Ann", look: { animal: "fox", color: red } }, { name: "Pixel", look: null }, { name: "Bo", look: { animal: "fox", color: red } }, { name: "Cy", look: { animal: "dragon", color: red } }, { name: "Di" }], a = C.forRoom(ps);
  assert.deepStrictEqual(a, C.forRoom(JSON.parse(JSON.stringify(ps)))); assert.deepStrictEqual([a[0].animal, a[0].color, a[2].animal], ["fox", red, "fox"], "two foxes are fine, in two colours"); assert.strictEqual(new Set(a.map(x => x.color)).size, 5); assert(![a[1], a[3], a[4]].some(x => x.animal === "fox")); assert.strictEqual(C.forRoom(Array(16).fill({ name: "x" })).length, 16);
});
test("whose phone this is: remembered, seeded from the lobby name, forgotten when removed", () => {
  const st = mem({ "party-games.name": "Caleb" }), a = C.make({ storage: st }); assert.strictEqual(a.mine().name, "Caleb"); const b = a.add({ name: "Bo" }); a.setMine(b.id); a.setMine("nobody"); assert.strictEqual(C.make({ storage: st }).mine().name, "Bo"); a.remove(b.id); assert.strictEqual(C.make({ storage: st }).mine().name, "Caleb"); a.remove("me"); assert.strictEqual(C.make({ storage: st }).mine(), null);
});
test("every Chinese line keeps the {placeholders} of its English key", () => { const ph = s => (s.match(/\{[a-z]+\}/g) || []).sort().join(); Object.entries(C.zh).forEach(([e, z]) => assert.strictEqual(ph(z), ph(e), e)); });
console.log((n - bad) + "/" + n + " crew tests passed"); process.exit(bad ? 1 : 0);
