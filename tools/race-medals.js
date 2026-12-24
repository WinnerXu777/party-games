/* Works out the medals of the five race games from computer runs and writes games/<id>/medals.js.
     node tools/race-medals.js glowpath            one game (run several at once to save time)
     node tools/race-medals.js glowpath --check    says whether the file still matches the simulation (nothing is written)
   Bronze is the middle Easy run, silver the middle Medium run, gold the middle Hard run, and the maker's medal the best Hard run of 200.
   Run it again after any change to a game's sim.js. Every number comes from fixed seeds, so the same code always gives the same medals. */
"use strict";
const fs = require("fs"), path = require("path"), id = process.argv[2], check = process.argv.includes("--check");
if (!["skidway", "glowpath", "brolly", "ridgeleap", "pennant"].includes(id)) { console.error("Name one of the five races."); process.exit(1); }
const dir = path.join(__dirname, "..", "games", id), Sim = require(path.join(dir, "sim.js"));
const rngOf = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const SOME = 61, MANY = 200, middle = a => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
/* Skidway is measured in time: 20000 minus the frames of a finished race, so that a bigger number is better there too. */
function cuts(one) {
  const many = lv => Array.from({ length: SOME }, (_, i) => one(lv, i)), hard = Array.from({ length: MANY }, (_, i) => one("hard", i));
  const c = [middle(many("easy")), middle(many("medium")), middle(hard.slice(0, SOME)), Math.max(...hard)];
  for (let i = 1; i < 4; i++) c[i] = Math.max(c[i], c[i - 1] + 1);
  return c;
}
const out = {}, seedAt = i => 424242 + i * 7919;
if (id === "skidway") {
  Sim.LOOPS.forEach((_, k) => Sim.MODES.forEach(mode => {
    out[k + ":" + mode] = cuts((lv, i) => { const c = Sim.makeCourse(seedAt(i), mode, undefined, k), r = Sim.botRun(c, lv, rngOf(i + 1), 200 * Sim.FPS, null).run; return r.fin ? 20000 - r.fin : 0; });
  }));
} else for (const len of [30, 45, 60]) out[len] = cuts((lv, i) => { const c = Sim.makeCourse(seedAt(i)), r = Sim.botRun(c, lv, rngOf(i + 1), len * Sim.FPS, null).run; return Sim.score(r, c); });
const stamp = require("crypto").createHash("sha1").update(fs.readFileSync(path.join(dir, "sim.js"))).digest("hex").slice(0, 12);          // which sim.js they were made from: the engine test compares it
const text = `/* Made by tools/race-medals.js from computer runs: bronze, silver, gold, maker's medal. Do not edit by hand. sim.js ${stamp} */
(function (root) {
"use strict";
const M = {
${Object.keys(out).map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(out[k])}`).join(",\n")}
};
if (typeof module !== "undefined" && module.exports) module.exports = M;
root.RaceMedals = M;
})(typeof window !== "undefined" ? window : globalThis);
`, file = path.join(dir, "medals.js");
if (check) { const same = fs.existsSync(file) && fs.readFileSync(file, "utf8") === text; console.log(id + (same ? ": medals are up to date" : ": medals are OUT OF DATE, run node tools/race-medals.js " + id)); process.exit(same ? 0 : 1); }
fs.writeFileSync(file, text); console.log(id, out);
