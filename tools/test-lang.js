/* The language setting: node tools/test-lang.js  (pure logic, no browser) */
"use strict";
const assert = require("assert"), L = require("../platform/lang.js");
let n = 0, bad = 0; const test = (name, fn) => { n++; try { fn(); console.log("ok  ", name); } catch (e) { bad++; console.log("FAIL", name, "\n     ", e.message); } };
const mem = () => { const d = {}; return { getItem: k => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, d }; };

test("English is the default, and a Chinese browser starts in Chinese", () => {
  assert.strictEqual(L.make({ storage: mem(), navLang: "en-CA" }).get(), "en");
  assert.strictEqual(L.make({ storage: mem(), navLang: "zh-CN" }).get(), "zh");
  assert.strictEqual(L.make({ storage: mem(), navLang: "zh-Hant-HK" }).get(), "zh");
  assert.strictEqual(L.make({ storage: mem() }).get(), "en");
});
test("the choice is remembered, beats the browser, and bad values are ignored", () => {
  const st = mem(), a = L.make({ storage: st, navLang: "en-CA" }); a.set("zh");
  assert.strictEqual(L.make({ storage: st, navLang: "en-CA" }).get(), "zh", "a new page load reads the saved choice");
  const b = L.make({ storage: st, navLang: "zh-CN" }); b.set("en"); assert.strictEqual(L.make({ storage: st, navLang: "zh-CN" }).get(), "en");
  b.set("fr"); assert.strictEqual(b.get(), "en", "an unknown language changes nothing");
});
test("t() translates known text, fills {names}, and falls back to the English itself", () => {
  const l = L.make({ storage: mem(), navLang: "zh-CN" });
  assert.strictEqual(l.t("Make a room"), "创建房间");
  assert.strictEqual(l.t("Waiting for {name} to pick a game.", { name: "Mei" }), "等待 Mei 选游戏。");
  assert.strictEqual(l.t("A sentence nobody translated yet."), "A sentence nobody translated yet.");
  assert.strictEqual(l.t("Not translated, {x} stays", { x: 7 }), "Not translated, 7 stays");
  const e = L.make({ storage: mem(), navLang: "en-CA" }); assert.strictEqual(e.t("Make a room"), "Make a room"); assert.strictEqual(e.t("Waiting for {name} to pick a game.", { name: "Mei" }), "Waiting for Mei to pick a game.");
});
test("changing the language tells listeners once and marks the page language", () => {
  const l = L.make({ storage: mem(), navLang: "en-CA" }), seen = []; l.onChange(x => seen.push(x)); l.set("zh"); l.set("zh"); l.set("en");
  assert.deepStrictEqual(seen, ["zh", "en"]); assert.strictEqual(L.htmlLang("zh"), "zh-Hans"); assert.strictEqual(L.htmlLang("en"), "en");
});
test("every Chinese line keeps exactly the {placeholders} of its English key", () => {
  const ph = s => (s.match(/\{[a-zA-Z]+\}/g) || []).sort().join(",");
  Object.entries(L.zh).forEach(([en, zh]) => { assert(typeof zh === "string" && zh.trim(), "empty entry for: " + en); assert.strictEqual(ph(zh), ph(en), "placeholders differ for: " + en); });
});
test("game names and pitches follow the language; a game without Chinese text keeps its English", () => {
  const l = L.make({ storage: mem(), navLang: "zh-CN" }), g = { id: "x", name: "Odd One Out", nameZh: "谁是卧底", pitch: "En pitch", pitchZh: "中文简介" };
  assert.strictEqual(l.gameName(g), "谁是卧底"); assert.strictEqual(l.gamePitch(g), "中文简介");
  assert.strictEqual(l.gameName({ name: "Hex Chain" }), "Hex Chain"); assert.strictEqual(L.make({ storage: mem() }).gameName(g), "Odd One Out");
});
test("a game whose words only exist in English is hidden in Chinese only when the registry says so, and is flagged otherwise", () => {
  const zh = L.make({ storage: mem(), navLang: "zh-CN" }), en = L.make({ storage: mem() });
  const ladder = { id: "ladder", content: "en", hideInZh: true }, clue = { id: "clue", content: "en" }, odd = { id: "odd", content: "both" }, hex = { id: "hex" };
  assert.strictEqual(zh.visible(ladder), false); assert.strictEqual(en.visible(ladder), true);
  assert.strictEqual(zh.visible(clue), true); assert.strictEqual(zh.englishOnly(clue), true); assert.strictEqual(en.englishOnly(clue), false);
  assert.strictEqual(zh.englishOnly(odd), false); assert.strictEqual(zh.englishOnly(hex), false); assert.strictEqual(zh.visible(hex), true);
});
test("the registry gives every game a Chinese name and pitch; the games that need English words (Word Ladder, Scramble Sprint, Once Upon a Chain) are hidden in Chinese", () => {
  const games = require("../games.json").games;
  games.forEach(g => { assert(g.nameZh && g.pitchZh, g.id + " has no Chinese name or pitch"); assert(["any", "both", "en", "zh"].includes(g.content), g.id + " has no content flag"); });
  assert.deepStrictEqual(games.filter(g => g.hideInZh).map(g => g.id).sort(), ["chain", "ladder", "scramble"]);
  assert(games.find(g => g.id === "odd").roomOptions.some(o => o.key === "lang"), "Odd One Out offers its Words option in a room");
});
console.log(bad ? bad + " of " + n + " FAILED" : n + " passed"); process.exit(bad ? 1 : 0);
