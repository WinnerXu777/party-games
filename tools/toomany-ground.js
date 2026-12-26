/* Writes the ground of One Too Many's regions from the models' walk.json into games/toomany/ground.js. node tools/toomany-ground.js [--check] */
"use strict";
const fs = require("fs"), path = require("path"), FILE = path.join(__dirname, "../games/toomany/ground.js"), FROM = { stage: "../experiments/manor-stage-3d/walk.json" };
const r = v => Math.round(v * 100) / 100, o = (a, b) => [Math.min(a, b), Math.max(a, b)], one = c => { if (c.t === "c") return [c.x, c.y, c.r].map(r); const [x0, x1] = o(c.x0, c.x1), [y0, y1] = o(c.y0, c.y1); return [x0, y0, x1, y1].map(r); };
const all = {}; for (const [k, f] of Object.entries(FROM)) { const w = JSON.parse(fs.readFileSync(path.join(__dirname, f))); all[k] = { walk: w.walkable, solid: w.colliders.map(one) }; }
const line = "  const GROUND = " + JSON.stringify(all) + ";", old = fs.readFileSync(FILE, "utf8"), now = old.replace(/^  const GROUND = .*$/m, () => line);
if (process.argv.includes("--check")) { if (now !== old) { console.log("ground.js is out of date: node tools/toomany-ground.js"); process.exitCode = 1; } } else fs.writeFileSync(FILE, now);
