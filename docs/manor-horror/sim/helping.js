/* What does helping cost whoever helps? Whole nights of long-night.js, in which two players are watched: seat 0 never comes when somebody calls, seat 1 nearly always does.
     node helping.js <folder with the game: games/toomany and docs/manor-horror/sim> [nights] [players] [with|without]
   without: whoever helped has no quick step of their own afterwards. For the game from 71541bc on, where both rules for helping are built in; what was tried before that is in the version of ef40238.
   The files of the game are read, never written: what differs is changed in memory. */
"use strict";
const fs = require("fs"), path = require("path"), Module = require("module");
const root = path.resolve(process.argv[2] || "../../.."), N = +process.argv[3] || 100, n = +process.argv[4] || 4, plain = process.argv[5] === "without";
const swap = (text, a, b) => { if (text.split(a).length !== 2) throw new Error("The game has changed, not found once: " + a); return text.replace(a, () => b); };
function load(file, change) { const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); m._compile(change(fs.readFileSync(file, "utf8")), file); require.cache[file] = m; m.loaded = true; return m.exports; }
load(path.join(root, "games/toomany/engine.js"), t => (plain ? swap(t, "(s.owed[z.who] ? dt", "(false ? dt") : t));
const L = load(path.join(root, "docs/manor-horror/sim/long-night.js"), t => swap(t, "if (R() < CALL.come)", "if (R() < (b.i === 0 ? 0 : b.i === 1 ? 0.95 : CALL.come))"));
const G = { h: 0, H: 0, c: 0, C: 0, min: 0, fin: 0, un: 0 }, W = [0, 1].map(() => ({ home: 0, taken: 0, living: 0, lives: 0, fin: 0 }));
for (let k = 0; k < N; k++) {
  const x = L.night(n, L.SKILL.usual, false); G.min += x.mins; G.un += x.ev.unanswered || 0;
  x.bad.forEach((bad, i) => { if (bad) { G.C++; G.c += x.home[i]; } else { G.H++; G.h += x.home[i]; G.fin += x.fin[i]; } if (i < 2) { const w = W[i]; w.home += x.home[i]; if (bad) w.taken++; else { w.lives++; w.living += x.home[i]; w.fin += x.fin[i]; } } });
}
const pc = (a, b) => (b ? Math.round(100 * a / b) : "-"), who = w => `finished ${pc(w.fin, w.lives)}, home ${pc(w.home, N)}, taken over ${pc(w.taken, N)}`;
console.log(`${n} players, ${plain ? "without" : "with"} the quick step, ${N} nights: humans home ${pc(G.h, G.H)}, converted ${pc(G.c, G.C)} (${G.C} cases), humans finished ${pc(G.fin, G.H)}, ${(G.min / N).toFixed(1)} min | never comes: ${who(W[0])} | nearly always comes: ${who(W[1])}`);
