/* Does the ghost walk through furniture, and how often does it catch somebody? Plays simulated nights and looks at every step of the ghost.
   node docs/manor-horror/sim/ghost-ways.js 60 234      60 nights each with 2, 3 and 4 players */
const E = require('../../../games/toomany/engine.js'), L = require('../../../games/toomany/ground.js'), { night, SKILL } = require('./real.js');
let moves = 0, bad = 0; const copy = E.where.copy;
E.where.copy = (s, w, dt, rng) => { const o = w.g ? { ...w.g } : null, g = copy(s, w, dt, rng); if (g && o && (g.x !== o.x || g.y !== o.y)) { moves++; if (!L.free('stage', g.x, g.y)) bad++; } return g; };
for (const p of (process.argv[3] || '234').split('').map(Number)) {
  let lost = 0, minutes = 0; for (let i = 0; i < (+process.argv[2] || 20); i++) { const r = night(p, SKILL.usual, {}); lost += (r.ev.lanternOut || 0) + (r.ev.taken || 0); minutes += r.mins; }
  console.log(`${p} players: ${(lost / minutes).toFixed(2)} lanterns lost a minute`);
}
console.log(`${moves} steps of the ghost, ${bad} of them inside furniture`);
