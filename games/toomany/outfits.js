/* What everybody wears tonight, in one place. During the night nobody has a name: all wear the same dark robe, with a cloth over the face and a sash in one of four colours, and with more than four players one of two opera headdresses. Why these, and what the figures need: docs/manor-horror/player-look.md.
   An outfit is a number: its colour (0 to 3), and 4 more with the second headdress. The rules (engine.js) deal them anew each night, the page only shows them.
     cloth  the dye of the figure, seen by an orange lantern        ui  the same colour on the page        sign  for whoever cannot tell the colours apart
   Their words are hue_<colour> and hat_<headdress>_<colour> in words.js. */
(function (root) {
  "use strict";
  const HUES = [{ id: "red", cloth: "#C4161C", ui: "#E8483A", sign: "●" }, { id: "yellow", cloth: "#E8B416", ui: "#E8B416", sign: "▲" }, { id: "green", cloth: "#2FB8D8", ui: "#3FC2A4", sign: "■" }, { id: "purple", cloth: "#6A2FC0", ui: "#B07CF0", sign: "✚" }], HATS = ["feathers", "wings"];
  const READY = { hats: true };                                                   // hats: the figures have their headdresses. Without them nobody wears one, and four can play
  /* n outfits, all different. Up to four players: one headdress for all, so that an outline in the dark says nothing. More: at least two of each, so that it never points at one person alone */
  function deal(n, rng) {
    const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, hues = () => mix(HUES.map((_, i) => i)); if (n <= 4) { const h = READY.hats && rng() < 0.5 ? 4 : 0; return hues().slice(0, n).map(i => i + h); }
    const least = Math.max(2, n - 4), first = least + Math.floor(rng() * (n - 2 * least + 1)); return mix(hues().slice(0, first).concat(hues().slice(0, n - first).map(i => i + 4)));
  }
  /* few: up to four play, and all wear the same headdress, so the colour is name enough */
  const outfit = (i, few) => { const h = HUES[i % 4], hat = READY.hats ? HATS[i >> 2] : null; return Object.assign({ hat, word: hat && !few ? "hat_" + hat + "_" + h.id : "hue_" + h.id }, h); };
  const api = { HUES, HATS, READY, deal, outfit, most: () => (READY.hats ? 8 : 4) };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyOutfits = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
