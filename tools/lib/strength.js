/* Shared by the engine tests of two-player games: play bot level A against level B (seats alternate) and return A's score share. */
"use strict";
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function match(E, A, B, games, options) {
  let score = 0;
  for (let g = 0; g < games; g++) {
    const rng = mulberry(7000 + g), levels = g % 2 === 0 ? [A, B] : [B, A], mem = [{}, {}];
    let st = E.newGame({ players: 2, options: options || {} }, rng);
    for (let i = 0; i < 5000 && !E.isOver(st); i++) {
      const p = E.waitingOn(st)[0], a = E.botDecide(E.view(st, p), levels[p], mem[p], rng), r = E.act(st, p, a, rng);
      if (E.botObserve) for (const q of [0, 1]) E.botObserve(E.view(r.state, q), r.events, levels[q], mem[q]);
      st = r.state;
    }
    const w = E.view(st, null).winner, mine = g % 2 === 0 ? 0 : 1;
    score += w === "draw" || w == null ? 0.5 : w === mine ? 1 : 0;
  }
  return score / games;
}
module.exports = { match, mulberry };
