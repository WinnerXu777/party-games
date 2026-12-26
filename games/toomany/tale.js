/* The opening and the endings of One Too Many: how long they are and every word in them. The pictures are in src/opening.js and src/endings.js, the sounds in src/score.js.
   long, short: ms the server gives everybody for the opening of the first night, and of a later one (engine.js). It begins with the last signature and is over when all have skipped, when all have seen the end, or when the time is up.
     The long film lasts 72 s. Three times it waits for the player's own hand, WAIT ms at most each time, and a phone may start a little late: that is the rest.
     After it come the two rule pictures, seven seconds each (src/rules.js), on the first night only.
   words: [English, Chinese], like words.js. A line break is a real one on the screen. */
(function (root) {
  "use strict";
  const WAIT = 3500, FILM = 72000, SHORT = 12400, LATE = 3500, RULES = 14000;
  const words = {
    skip: ["Skip", "跳过"], skipped: ["Waiting for the others", "等其他人"], you: ["You", "你"],
    tale_hear: ["They say the old stage\nlights itself at midnight.", "听说那座老戏台，\n一到子时，自己会亮。"], tale_came: ["{n} of you came to see.", "你们来了{n}个人。"], tale_lamps: ["{n} lamps are lit.", "灯，亮了{n}盏。"],
    n2: ["Two", "两"], n3: ["Three", "三"], n4: ["Four", "四"], n5: ["Five", "五"], n6: ["Six", "六"], n7: ["Seven", "七"], n8: ["Eight", "八"], n9: ["Nine", "九"],
    tale_1: ["Long ago, the master of this house\nwas told he would die at midnight.", "从前，这宅子的老爷听人说，\n他会死在子时。"], tale_2: ["So he hired an actor nobody knew,\nto wear his face for one night.", "他就雇了个没人认识的戏子，\n替他戴一夜他的脸。"],
    tale_3: ["At midnight, something took\nthe wrong one.", "到了子时，有东西来了，\n抓错了人。"], tale_4: ["Nobody knew the actor’s name.\nIt got up again without a face.", "没人知道戏子叫什么。\n它没有脸，又站了起来。"],
    tale_5: ["Last winter, four friends came\nto see the stage.", "去年冬天，四个朋友\n来看这座戏台。"], tale_6: ["They had to find the mirror\nthe house had hidden.", "他们得找到\n宅子藏起来的铜镜。"], tale_7: ["Your light shows it only up close.\nA friend’s light helps.", "自己的灯，走近了才照得出。\n有朋友的灯，就容易多了。"],
    tale_8: ["It walks only while\nnobody looks.", "没人看着的时候，\n它才走。"], tale_9: ["It took one and wore the face.\nNobody noticed.", "它抓走一个，戴上他的脸。\n谁也没发现。"], tale_10: ["Four came in. Four walked out.\nOne of them was not a friend.", "进来四个，出去四个。\n有一个不是朋友。"], tale_11: ["It is tired of that face.\nTonight it will choose another.", "这张脸，它戴腻了。\n今晚，它要换一张。"],
    rule_1a: ["Something in this house was left undone. Finish it before the last bell, or you lose.", "这宅子里，有件事没做完。最后一声钟响前把它做完，不然你就输了。"], rule_1b: ["Walk up close. When a button appears, hold it.", "走到跟前。出现按钮，就按住它。"], rule_2a: ["Tonight you are only a color. Tell nobody which.", "今晚，你只是一种颜色。别告诉任何人。"], rule_2b_more: ["Some of you may be taken over, and look the same as before.", "你们当中，也许有人会被顶替，也许不止一个。模样，跟从前一样。"], rule_2b: ["One of you may be taken over, and look the same as before.", "你们当中，会有人被顶替。模样，跟从前一样。"],
    do_walk: ["Your turn: push to walk", "该你了：推圆盘，往前走"], do_raise: ["Your turn: hold to raise your lantern", "该你了：按住，举起灯笼"], do_look: ["Your turn: drag to look behind you", "该你了：拖动画面，回头看"],
    night1: ["The first night", "第一夜"], night2: ["The second night", "第二夜"], night3: ["The third night", "第三夜"],

    /* the way out */
    out: ["You are out.", "你们出来了。"], count: ["Count them.", "数一数。"], allOut: ["Everybody is here.\nCount again.", "人都在。\n再数一遍。"], oneLess: ["One of you is missing.", "少了一个人。"], lampMore: ["That lamp was lit for you.", "那盏灯，是为你亮的。"], stay: ["The gate is shutting.\nYou are on the wrong side.", "大门正在关上。\n你在里面。"],
    seat: ["The incense has burnt out.\nYour seat was ready.", "香烧完了。\n你的位子早就留好了。"], dark: ["Every lantern is out.\nSomebody knocks.", "灯全灭了。\n有人在敲门。"],
    unseen: ["This is what nobody saw.", "这一幕，没有人看见。"], ghostWins: ["The ghost has a new face.", "鬼有了一张新脸。"], houseFull: ["The house keeps all of you.", "宅子把你们都留下了。"], youWin: ["It goes back without a face.", "它又没有脸了。"], quietNight: ["Tonight it caught nobody.", "今晚，它谁也没抓到。"],
    stillFace: ["It still has {name}’s face.", "它还戴着{name}的脸。"], stillHere: ["It still has no face.", "它还没有脸。"], newGuests: ["New guests have come.\nThey signed with your names.", "又有客人来了。\n签的是你们的名字。"]
  };
  const api = { long: FILM + 3 * WAIT + LATE + RULES, short: SHORT + LATE, wait: WAIT, words };
  if (typeof module === "object" && module.exports) module.exports = api; else {
    root.TooManyTale = api;
    api.join = (W, L) => { Object.assign(W, words); if (L && L.add) { const p = {}; Object.keys(words).forEach(k => { p[words[k][0]] = words[k][1]; }); L.add(p); } };       // the page adds these lines to words.js
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
