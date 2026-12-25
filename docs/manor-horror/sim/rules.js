/* What each brake on the snowball does, for ordinary players at the usual level: node rules.js [nights] */
"use strict";
const { night, SKILL } = require("./nights.js"), { LEVEL } = require("./match.js"), N = +process.argv[2] || 1200, pc = (a, f) => (a.length ? Math.round(100 * a.filter(f).length / a.length) : 0) + "%";
for (const n of [3, 4]) for (const [label, o] of [["the plan", {}], ["friends cannot save", { save: false }], ["ghost keeps its speed", { busy: 1 }], ["everybody caught joins", { max: 9 }], ["no brakes at all", { save: false, busy: 1, max: 9, immune: 0 }], ["nobody ever joins", { turns: false }]]) {
  const r = Array.from({ length: N }, () => night(n, SKILL.usual, { ...LEVEL(0), ...o })), t = r.filter(x => x.turned), h = r.filter(x => x.haunted);
  console.log(`${n}p ${label.padEnd(24)} friends win ${pc(r, x => x.won)} · after somebody has joined the ghost ${pc(t, x => x.won)} · of nights that end with a haunted player the ghost wins ${pc(h, x => !x.won)}`);
}
