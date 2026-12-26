/* Letters, notes and pages that lie about the house and tell its story. A list to be changed, like scares.js: props.js draws them, engine.js keeps who has read what.

   SPOTS    where a paper may lie, on free ground beside a wall: [x, y]. FIRST: in rooms that are open from the beginning, LATER: from the second watch and from midnight on
   A night has NIGHTLY of them, drawn from the night's seed, so that all phones see the same papers in the same places.
   What a paper says does not depend on where it lies. Whichever a player opens shows the next piece that this player has not read, so PIECES papers, any of them, tell the whole story in order, and nobody needs a friend for it.
   Its last line, in another hand, helps the reader with their own task (engine.js tip): where it lies, in which closet, which is the right choice at its end, or a warning.
   WARN     how many different warnings there are: warn_1 and on in words.js
   KINDS    what each piece of a story looks like; the words are paper_<story>_<number> in words.js */
(function (root) {
  "use strict";
  const FIRST = [[-9.6, -7.2], [-9.8, 2.6], [7.6, -1.2], [-5.4, 10.4], [3.6, 8.6], [9.8, 7.2], [-1.4, 21.2], [3.8, 15.8], [-10.8, 23], [7.6, 21.8], [-8.8, 29.2], [-13.8, 29.2], [-2.2, 28.8], [8.6, 29.2], [13.6, 29], [19.4, 2.4], [27.6, 0.6], [37.8, 5.6], [37.6, -3.4], [44, 7], [44.8, 7]];
  const LATER = [[[2, 65.4], [-2.4, 70.2], [40.2, 9.8], [46.6, 15.6], [43, 20.6]], [[52.8, 7.4], [61.2, 10.8], [57, 17.8], [48.6, 16.4]]];
  const NIGHTLY = [8, 2, 2], KINDS = { master: ["letter", "account", "diary", "drawing", "letter", "diary"], seeds: ["account", "diary", "drawing", "letter", "diary", "letter"] }, PIECES = 6, NEAR = 1.3, WARN = 5;
  const dice = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  /* tonight's papers: [{ id, x, y, turn, from }]. Not two close together; from: the watch in which its room opens */
  function tonight(seed) {
    const r = dice(seed ^ 0x5eed), out = []; [FIRST, ...LATER].forEach((l, from) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } let k = 0; for (const [x, y] of a) if (k < NIGHTLY[from] && out.every(q => Math.hypot(q.x - x, q.y - y) > 5)) { out.push({ id: out.length, x, y, turn: r() * 6.28, from }); k++; } }); return out;
  }
  const api = { FIRST, LATER, NIGHTLY, KINDS, PIECES, NEAR, WARN, tonight };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyPapers = api;
})(typeof window === "undefined" ? globalThis : window);
