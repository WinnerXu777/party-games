/* The punishments of One Too Many: what happens to whoever loses, however they lost. Which scene comes, and every word in them. The pictures are in src/punish.js.
   A punishment has three parts without a cut: the bridge, which grows out of how they lost (WHY); the dark moment, the same for all; and one scene of the pool (SCENES).
   To add a scene: one entry here, its words, and a function of the same name in src/punish.js. len: s, 25 at the most, or the others wait too long (PUNISH in engine.js).
   words: [English, Chinese], like words.js. They must fit every way of losing, and never say who the one behind it was. */
(function (root) {
  "use strict";
  const WHY = ["late", "moved", "trust", "seen"], SCENES = [{ id: "stage", len: 23.5 }];
  const words = {
    pun_late: ["The last bell.\nYou were not finished.", "最后一声钟响。\n你的事，还没做完。"], pun_moved: ["You moved.", "你动了。"], pun_trust: ["This is not the hand\nyou wanted to hold.", "这不是你想牵的\n那只手。"], pun_seen: ["Now they all know\nwhat you are.", "现在他们都知道\n你是什么了。"],
    pun_stage_1: ["He never came back to his place.\nSomebody has to stand there.", "他的位子一直空着。\n总得有人站上去。"], pun_stage_2: ["Do not look away from them.", "别把眼睛移开。"], pun_stage_3: ["Once more.", "再来一次。"]
  };
  /* The scene this phone has not had for longest. last: { id: the number of the time it came }. r: a random number, 0 to 1 */
  const pick = (last, r) => { const l = last || {}; return SCENES.map(s => [s.id, (l[s.id] || 0) + r() * 0.9]).sort((a, b) => a[1] - b[1])[0][0]; };
  const api = { WHY, SCENES, words, pick };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyPunish = api;
})(typeof self !== "undefined" ? self : this);
