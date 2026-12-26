/* The punishments of One Too Many: what happens to whoever loses, however they lost. Which scene comes, and every word in them. The pictures are in src/punish.js.
   A punishment has three parts without a cut: the bridge, which grows out of how they lost (WHY); the dark moment, the same for all; and one scene of the pool (SCENES).
   needs: a part of the manor that must be there (a phone may have only the courtyard).
   To add a scene: one entry here, its words, and a function of the same name in src/punish.js. len: s, 25 at the most, or the others wait too long (PUNISH in engine.js).
   words: [English, Chinese], like words.js. They must fit every way of losing, and never say who the one behind it was. */
(function (root) {
  "use strict";
  const WHY = ["late", "moved", "trust", "seen"], SCENES = [
    { id: "stage", len: 23.5 },                                                     // you take his place on the stage
    { id: "coffin", len: 23, needs: "hall.coffin.lid" },                            // you lie in the coffin of the Ancestral Hall, and not alone
    { id: "mirror", len: 23.5, needs: "lady.dressing_table.mirror" },               // you are behind the glass, and your body goes home
    { id: "doors", len: 24.5, needs: "house.master.frontDoor.leafE" },              // you knock, and nobody opens
    { id: "paper", len: 23.5, needs: "hall.paperGirl.body" },                       // you stand in the hall as a servant of paper, until you are burnt
    { id: "lantern", len: 24.5, needs: "house.lady.frontDoor.leafE" }               // you light your lantern again and again, and each time he is nearer
  ];
  const words = {
    pun_late: ["The last bell.\nYou were not finished.", "最后一声钟响。\n你的事，还没做完。"], pun_moved: ["You moved.", "你动了。"], pun_trust: ["This is not the hand\nyou wanted to hold.", "这不是你想牵的\n那只手。"], pun_seen: ["Now they all know\nwhat you are.", "现在他们都知道\n你是什么了。"],
    pun_stage_1: ["He never came back to his place.\nSomebody has to stand there.", "他的位子一直空着。\n总得有人站上去。"], pun_stage_2: ["Do not look away from them.", "别把眼睛移开。"], pun_stage_3: ["Once more.", "再来一次。"],
    pun_coffin_1: ["They made it to your measure.", "这是照着你的身量做的。"], pun_coffin_2: ["Knock. Perhaps somebody hears you.", "敲一敲吧，也许有人听见。"], pun_coffin_3: ["It was made for two.", "这里面，本来就是两个人的位子。"],
    pun_mirror_1: ["That is you.", "那是你。"], pun_mirror_2: ["It goes home with them.", "它跟他们回家了。"], pun_mirror_3: ["Nobody hears you behind the glass.", "隔着镜子，没人听得见你。"],
    pun_doors_1: ["Knock. They are inside.", "敲门吧，他们都在里面。"], pun_doors_2: ["“Do not open.\nIt only sounds like our friend.”", "“别开。\n它只是声音像。”"], pun_doors_3: ["“It knocks like a living person.”", "“它敲门，敲得真像活人。”"], pun_doors_4: ["One knock was not yours.", "有一下，不是你敲的。"],
    pun_paper_1: ["You can only move your eyes.", "你只有眼睛还能动。"], pun_paper_2: ["The one who makes\nthe paper servants\npaints your eyes.", "扎纸人的那位，\n正在给你画眼睛。"], pun_paper_3: ["Paper servants are burnt.", "纸人，是要烧的。"],
    pun_lantern_1: ["Your light is out. Hold to light it.", "灯灭了。按住，把它点亮。"], pun_lantern_2: ["Again.", "再点一次。"], pun_lantern_3: ["You need not light it any more.", "不用再点了。"]
  };
  /* The scene this phone has not had for longest. last: { id: the number of the time it came }. r: a random number, 0 to 1. has(id): whether that part of the manor is there */
  const pick = (last, r, has) => { const l = last || {}; return SCENES.filter(s => !s.needs || !has || has(s.needs)).map(s => [s.id, (l[s.id] || 0) + r() * 0.9]).sort((a, b) => a[1] - b[1])[0][0]; };
  const api = { WHY, SCENES, words, pick };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyPunish = api;
})(typeof self !== "undefined" ? self : this);
