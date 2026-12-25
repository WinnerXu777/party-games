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
/* a word with another meaning on one button: its data-zh line wins, and only for that word */
assert.strictEqual(t("Draw", "Draw=拉弓"), "拉弓");
assert.strictEqual(t("Let go", "Draw=拉弓"), t("Let go"));
assert.strictEqual(t("Draw!", "Draw=平局"), "平局!");
assert.strictEqual(t("Round", "Round=圆形"), "圆形");
for (const [page, line] of [["bumpisland", "round: \"圆形\", long: \"长形\""], ["breeze", "Draw=拉弓"], ["drop", "Draw=平局"], ["dial", "Pass=传手机"], ["blackjack", "Play=行动"], ["lantern", "Hold=原地"], ["eights", "Person=真人"], ["scramble", "Print=提交"]])
  assert(fs.readFileSync(path.join(__dirname, "../games", page, "index.html"), "utf8").includes(line), page + " says " + line);
for (const [en, zh] of Z.PATTERNS) assert.strictEqual((en.match(/\{\}/g) || []).length, (zh.match(/\{\}/g) || []).length, "holes match: " + en);
for (const [en, zh] of Z.DICT) assert(/[一-鿿]/.test(zh), "Chinese line for " + en);
/* every playable game page loads it, after the language setting */
const root = path.join(__dirname, "..");
for (const g of require("../games.json").games.filter(g => g.status !== "soon" && /^games\//.test(g.path))) {
  const s = fs.readFileSync(path.join(root, g.path, "index.html"), "utf8"), a = s.indexOf("platform/lang.js"), b = s.indexOf("platform/zh-ui.js");
  assert(a >= 0 && b > a, g.id + " loads lang.js then zh-ui.js");
}
console.log("zh-ui ok");
