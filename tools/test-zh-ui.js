/* Chinese button and label lines: node tools/test-zh-ui.js  (pure logic, no browser) */
const assert = require("assert"), Z = require("../platform/zh-ui.js"), fs = require("fs"), path = require("path");
const t = Z.translate;
assert.strictEqual(t("Start game"), "开始游戏");
assert.strictEqual(t("START CLOCK"), "开始计时");
assert.strictEqual(t("Next round →"), "下一轮 →");
assert.strictEqual(t("✓ Approve"), "✓ 同意");
assert.strictEqual(t("Fire!"), "开火！");
assert.strictEqual(t("I'm Ana — Ready"), "我是 Ana，准备好了");
assert.strictEqual(t("I’m ready"), "我准备好了");
assert.strictEqual(t("Who did it?"), "谁干的？");
assert.strictEqual(t("Which animal says moo?"), null, "game contents stay English");
assert.strictEqual(t("开始游戏 Start Game"), null, "text already in two languages is left alone");
assert.strictEqual(t("123"), null);
assert.strictEqual(t("I am 玩家 1 — Continue"), "我是 玩家 1，继续");
for (const [en, zh] of Z.PATTERNS) assert.strictEqual((en.match(/\{\}/g) || []).length, (zh.match(/\{\}/g) || []).length, "holes match: " + en);
for (const [en, zh] of Z.DICT) assert(/[一-鿿]/.test(zh), "Chinese line for " + en);
/* every playable game page loads it, after the language setting */
const root = path.join(__dirname, "..");
for (const g of require("../games.json").games.filter(g => g.status !== "soon" && /^games\//.test(g.path))) {
  const s = fs.readFileSync(path.join(root, g.path, "index.html"), "utf8"), a = s.indexOf("platform/lang.js"), b = s.indexOf("platform/zh-ui.js");
  assert(a >= 0 && b > a, g.id + " loads lang.js then zh-ui.js");
}
console.log("zh-ui ok");
