/* What the rooms do by themselves: the pool of scares of One Too Many. Like tasks.js and scares.js this is a list to be changed. To add a scare, add one entry; src/haunting.js plays it, and test-haunts.js
   checks it. Nothing here decides who wins, no errand needs it, and nothing goes over the network: each phone has its own, so what you saw your friend may not have seen.
   The first fifteen are Antigravity's (docs/manor-horror, branch ag/round-eleven-family-house-scares), made to run on one phone.

     id     the room and a short name
     room   where you must be: an area of tasks.js
     kind   quiet: you may not even notice it        alone: it looks as if only you could see it        loud: one shock. It waits for S.LOUD_GAP, and with loud shocks off `soft` is played instead
     at     the part of the room it belongs to, and `near`, how close you must be (metres)
     turned: true   it waits until your back is to it        look: true   it waits until you look at it. One of the two
     ms     how long it takes        after: "home" it goes back at the end, "stay" when you are six metres away
     cues   what happens, at so many ms, as in src/answers.json: { set, to, ms } a thing goes to one of its states; { part, turn | slide | glow | show | pose | move, ms } one part; { sound, vel } from where the scare is, or `from`
            { lantern, ms } your own light sinks to so much and comes back. `fright` is the shock itself */
(function (root) {
  "use strict";
  /* how many scares of each room a night has. The rest of the pool waits for another night: those you have not had for the longest time come first */
  const NIGHTLY = 2;
  const GAP = 24000, FIRST = 25000, FIRST_LOUD = 60000;                            // ms: between two scares, before the first one, and before the first loud one, counted from when you wake up
  const swing = (set, poses, from, step, ms = step) => poses.map((to, i) => ({ at: from + i * step, set, to, ms }));
  const bells = (at, step) => [1, 2, 3, 4, 5, 6].flatMap(i => swing("servants.bell_board.bell" + i, ["3", "4", "3", "4", "3", "4", "3", "4", "3", "4", "3", i === 6 ? "4" : "0"], at + i * 24, step));
  const HAUNTS = [
    // the living room
    { id: "living.sixth_stool", room: "living", kind: "quiet", at: "living.stool6", near: 4, turned: true, ms: 1500, after: "stay", cues: [{ at: 0, set: "living.stool6", to: "2", ms: 1100 }, { at: 0, sound: "scrape", vel: 0.35 }] },
    { id: "living.portrait_gaze", room: "living", kind: "alone", at: "living.portrait3", near: 4.5, turned: true, ms: 1200, after: "stay", cues: [{ at: 0, set: "living.portrait3.canvas", to: "1" }, { at: 200, set: "living.portrait3", to: "1", ms: 500 }, { at: 200, sound: "scrape", vel: 0.2 }] },
    { id: "living.clock_strike", room: "living", kind: "loud", at: "living.clock", near: 3.4, turned: true, ms: 7600, after: "home",
      cues: [{ at: 0, sound: "silence", s: 0.4 }, { at: 700, set: "living.clock", to: "open", ms: 120 }, { at: 700, set: "living.clock.hands", to: "1", ms: 90 }, { at: 700, sound: "bell", vel: 2 }, { at: 700, sound: "gong", vel: 0.8 }, { at: 720, sound: "fright", vel: 0.6, kind: 1 }, { at: 800, lantern: 0.3, ms: 1200 }, ...swing("living.clock.pendulum", ["1", "2", "1", "2", "1", "2", "1", "2", "0"], 760, 430)],
      soft: [{ at: 0, set: "living.clock", to: "open", ms: 1400 }, { at: 0, sound: "creak", vel: 0.3 }, ...swing("living.clock.pendulum", ["1", "2", "1", "2", "1", "2", "0"], 1400, 600)] },
    // the old master's room
    { id: "master.medicine_drawer", room: "master", kind: "quiet", at: "master.medicine_chest.drawer1", near: 3.5, turned: true, ms: 1400, after: "stay", cues: [{ at: 0, set: "master.medicine_chest.drawer1", to: "open", ms: 1100 }, { at: 0, sound: "scrape", vel: 0.3 }] },
    { id: "master.bolster_breath", room: "master", kind: "alone", at: "master.bolster", near: 3, look: true, ms: 7600, after: "home", cues: [{ at: 0, set: "master.bed.curtainE", to: "open" }, { at: 0, set: "master.bed.curtainN", to: "open" }, { at: 0, sound: "rustle", vel: 0.5 }].concat([0, 2500, 5000].flatMap(t => [{ at: t, part: "master.bolster", turn: -0.05, ms: 1100 }, { at: t, sound: "breath", vel: 0.45 }, { at: t + 1200, part: "master.bolster", turn: 0, ms: 1200 }])) },
    // the child's room
    { id: "child.wall_hat", room: "child", kind: "quiet", at: "child.drawing_wall.sun", near: 5, turned: true, ms: 1200, after: "stay", cues: [{ at: 0, set: "child.drawing_wall", to: "2" }, { at: 0, sound: "scrape", vel: 0.2 }] },
    { id: "child.rocking_horse", room: "child", kind: "alone", at: "child.rocking_horse", near: 4, turned: true, ms: 5200, after: "home", cues: [...swing("child.rocking_horse", ["1", "2", "1", "2", "1", "2", "0"], 0, 700), ...[0, 1400, 2800].map((at, i) => ({ at, sound: "lid", vel: 0.6 - 0.15 * i }))] },
    { id: "child.rattle_lid", room: "child", kind: "loud", at: "child.toy_chest.lid", near: 3.6, turned: true, ms: 3000, after: "home",
      cues: [{ at: 0, sound: "silence", s: 0.3 }, { at: 600, sound: "clap", vel: 1.4 }, { at: 760, sound: "clap", vel: 1.4 }, { at: 1250, part: "child.toy_chest.lid", turn: -0.32, ms: 70 }, { at: 1250, sound: "knock", n: 1, vel: 2.2 }, { at: 1260, sound: "fright", vel: 0.6, kind: 1 }, { at: 1400, part: "child.toy_chest.lid", turn: 0, ms: 90 }, { at: 1490, sound: "clap", vel: 1.6 }],
      soft: [{ at: 0, part: "child.toy_chest.lid", turn: -0.16, ms: 900 }, { at: 0, sound: "creak", vel: 0.25 }, { at: 1900, part: "child.toy_chest.lid", turn: 0, ms: 700 }] },
    // the servants' room
    { id: "servants.seventh_quilt", room: "servants", kind: "quiet", at: "servants.bed.shoes", near: 4, turned: true, ms: 1200, after: "stay", cues: [{ at: 0, set: "servants.bed.quilt7", to: "back" }, { at: 0, sound: "rustle", vel: 0.45 }, { at: 100, set: "servants.bed.shoes", to: "1" }] },
    { id: "servants.curtain_shadow", room: "servants", kind: "alone", at: "servants.middle_curtain.shut", near: 4, look: true, ms: 5200, after: "home", cues: [{ at: 0, set: "servants.curtain_feet", to: "1" }, { at: 0, lantern: 0.35, ms: 700 }, { at: 2600, sound: "rustle", vel: 0.3 }] },
    { id: "servants.all_bells", room: "servants", kind: "loud", at: "servants.bell_board", near: 5.5, turned: true, ms: 8600, after: "home",
      cues: [{ at: 0, sound: "silence", s: 0.3 }, ...[500, 1050, 1600, 2150, 2700].map(at => ({ at, sound: "bell", vel: 1.6 })), { at: 520, sound: "fright", vel: 0.5, kind: 1 }, ...bells(500, 240), ...swing("servants.bell_board.bell6", ["1", "2", "1", "2", "1", "2", "0"], 3400, 700)],
      soft: swing("servants.bell_board.bell6", ["3", "4", "3", "4", "3", "4", "1", "2", "0"], 0, 420) },
    // the lady's room
    { id: "lady.key_swing", room: "lady", kind: "quiet", at: "lady.key_cupboard", near: 3.4, turned: true, ms: 7000, after: "stay", cues: [{ at: 0, set: "lady.key_cupboard", to: "open", ms: 800 }, { at: 0, sound: "creak", vel: 0.3 }, ...swing("lady.key_untagged", ["1", "2", "1", "2", "1", "2", "1", "2", "0"], 300, 700)] },
    { id: "lady.mirror_curtain", room: "lady", kind: "alone", at: "lady.dressing_table.mirror", near: 3, turned: true, ms: 1600, after: "stay", cues: [{ at: 0, set: "lady.dressing_table.mirror", to: "2" }, { at: 0, set: "lady.dressing_table.mirror_cloth", to: "open" }, { at: 0, sound: "rustle", vel: 0.6 }] },
    { id: "lady.shrine_flame", room: "lady", kind: "loud", at: "lady.shrine_shelf.candle", near: 4, look: true, ms: 4600, after: "home",
      cues: [{ at: 0, part: "lady.shrine_shelf.candle", glow: 4, ms: 200 }, { at: 0, sound: "flare", vel: 0.6 }, { at: 1500, sound: "silence", s: 0.3 }, { at: 2000, part: "lady.shrine_shelf.candle", glow: 0, ms: 60 }, { at: 2000, sound: "puff", from: { behind: 0.4 }, vel: 2.5 }, { at: 2020, sound: "fright", vel: 0.6, kind: 1 }, { at: 2020, lantern: 0.08, ms: 1500 }, { at: 2300, set: "lady.jewel_box.drawer3", to: "open", ms: 700 }, { at: 3200, sound: "breath", from: { behind: 0.4 }, vel: 0.8 }],
      soft: [{ at: 0, part: "lady.shrine_shelf.candle", glow: 4, ms: 700 }, { at: 2600, part: "lady.shrine_shelf.candle", glow: 0, ms: 500 }, { at: 2600, sound: "puff", vel: 0.4 }, { at: 3000, set: "lady.jewel_box.drawer3", to: "open", ms: 900 }] },
    // the back yard
    { id: "backyard.vat_lid", room: "backyard", kind: "quiet", at: "house.yard.vat.lid", near: 5, turned: true, ms: 4200, after: "stay", cues: [{ at: 0, part: "house.yard.vat.lid", slide: 0.6, ms: 1500 }, { at: 0, sound: "scrape", vel: 0.6 }, { at: 700, sound: "scrape", vel: 0.5 }] },
    { id: "backyard.winch", room: "backyard", kind: "alone", at: "house.yard.winch", near: 5, turned: true, ms: 5200, after: "stay", cues: [{ at: 0, part: "house.yard.winch", turn: 3.4, ms: 4200 }, { at: 0, sound: "creak", vel: 0.8 }, { at: 2300, sound: "creak", vel: 0.6 }] },
    // the Ancestral Hall
    { id: "altar.servants_look", room: "altar", kind: "quiet", at: "hall.paperBoy.body", near: 5, turned: true, ms: 1300, after: "stay", cues: [{ at: 0, sound: "rustle", vel: 0.45 }, { at: 0, set: "hall.paperBoy", to: "1", ms: 700 }, { at: 0, set: "hall.paperGirl", to: "1", ms: 700 }] },
    { id: "altar.candles", room: "altar", kind: "alone", at: "hall.candleW.flame", near: 6, look: true, ms: 5300, after: "home", cues: [{ at: 0, part: "hall.candleW.flame", glow: 4, ms: 250 }, { at: 0, sound: "flare", vel: 0.4 }, { at: 900, part: "hall.candleE.flame", glow: 4, ms: 250 }, { at: 900, sound: "flare", vel: 0.4 }, { at: 3300, sound: "breath", from: { behind: 0.6 }, vel: 0.8 }, { at: 3900, part: "hall.candleW.flame", glow: 0, ms: 80 }, { at: 3900, part: "hall.candleE.flame", glow: 0, ms: 80 }, { at: 3900, sound: "puff", vel: 0.9 }, { at: 3950, lantern: 0.2, ms: 1300 }] },
    { id: "altar.coffin_lid", room: "altar", kind: "loud", at: "hall.coffin.lid", near: 4.5, turned: true, ms: 2600, after: "stay",
      cues: [{ at: 0, sound: "silence", s: 0.4 }, { at: 700, set: "hall.coffin", to: "shut", ms: 260 }, { at: 700, sound: "scrape", vel: 1.4 }, { at: 950, sound: "knock", n: 1, vel: 2.6 }, { at: 960, sound: "fright", vel: 0.8, kind: 0 }],
      soft: [{ at: 0, set: "hall.coffin", to: "shut", ms: 2400 }, { at: 0, sound: "scrape", vel: 0.5 }, { at: 1000, sound: "scrape", vel: 0.4 }] },
    // the Counting House
    { id: "counter.cash_drawer", room: "counter", kind: "quiet", at: "counting.cash_drawer_5", near: 4, turned: true, ms: 1400, after: "stay", cues: [{ at: 0, set: "counting.cash_drawer_5", to: "open", ms: 900 }, { at: 0, sound: "scrape", vel: 0.4 }, { at: 900, sound: "clap", vel: 0.3 }] },
    { id: "clerks.lantern", room: "clerks", kind: "alone", at: "counting.lantern_table", near: 5, look: true, ms: 5200, after: "home", cues: [{ at: 0, set: "counting.lantern_table", to: "lit" }, { at: 0, part: "counting.lantern_table.flame", glow: 1, ms: 300 }, { at: 0, part: "counting.lantern_table.paper", glow: 0.5, ms: 500 }, { at: 0, sound: "flare", vel: 0.5 }, { at: 3600, part: "counting.lantern_table.paper", glow: 0, ms: 90 }, { at: 3600, part: "counting.lantern_table.flame", glow: 0, ms: 90 }, { at: 3600, sound: "puff", vel: 0.9 }, { at: 3650, lantern: 0.2, ms: 1400 }] },
    { id: "clerks.stool", room: "clerks", kind: "loud", at: "counting.stool_2", near: 5, turned: true, ms: 2200, after: "stay",
      cues: [{ at: 0, sound: "silence", s: 0.3 }, { at: 600, set: "counting.stool_2", to: "2", ms: 260 }, { at: 820, sound: "knock", n: 1, vel: 2.6 }, { at: 830, sound: "fright", vel: 0.6, kind: 1 }],
      soft: [{ at: 0, set: "counting.stool_2", to: "1", ms: 900 }, { at: 0, sound: "scrape", vel: 0.5 }] },
    // the grotto
    { id: "cave.chimes", room: "cave", kind: "quiet", at: "grotto.chimeFrame", near: 7, turned: true, ms: 5200, after: "home", cues: [1, 2, 3, 4, 5].flatMap(i => [{ at: i * 260, part: "grotto.chime" + i, turn: 0.5, ms: 350 }, { at: i * 260, sound: "pluck", i: 5 + i, vel: 0.5 }, { at: 700 + i * 260, part: "grotto.chime" + i, turn: -0.35, ms: 600 }, { at: 1500 + i * 300, part: "grotto.chime" + i, turn: 0, ms: 1200 }]) },
    { id: "cave.boat", room: "cave", kind: "alone", at: "grotto.boat", near: 9, turned: true, ms: 6000, after: "stay", cues: [{ at: 0, part: "grotto.boat", slide: 1, ms: 5200 }, { at: 0, set: "grotto.lanternBoat", to: "lit" }, { at: 0, part: "grotto.lanternBoat", glow: 0.6, ms: 900 }, { at: 0, sound: "creak", vel: 0.7 }] },
    // under the stage
    { id: "under.puppet", room: "under", kind: "quiet", at: "cellar.old_puppet.whole", near: 5, turned: true, ms: 1300, after: "stay", cues: [{ at: 0, part: "cellar.old_puppet.whole", turn: 0.9, ms: 500 }, { at: 0, sound: "rustle", vel: 0.4 }, { at: 400, sound: "clap", vel: 0.3 }] },
    { id: "under.crate", room: "under", kind: "alone", at: "cellar.crate_puppets.lid", near: 5, look: true, ms: 5400, after: "home", cues: [{ at: 0, part: "cellar.crate_puppets.lid", turn: -0.35, ms: 1900 }, { at: 0, sound: "creak", vel: 0.6 }, { at: 3300, part: "cellar.crate_puppets.lid", turn: 0, ms: 140 }, { at: 3420, sound: "clap", vel: 1 }] },
    { id: "under.trunk_knock", room: "under", kind: "loud", at: "cellar.trunk_tall", near: 4.5, turned: true, ms: 4600, after: "stay",
      cues: [{ at: 0, sound: "silence", s: 0.4 }, { at: 500, sound: "knock", n: 2, vel: 1 }, { at: 2500, sound: "knock", n: 1, vel: 2.8 }, { at: 2500, set: "cellar.trunk_tall", to: "open", ms: 260 }, { at: 2520, sound: "fright", vel: 0.8, kind: 0 }],
      soft: [{ at: 0, sound: "knock", n: 2, vel: 0.5 }, { at: 1900, sound: "creak", vel: 0.4 }, { at: 1900, set: "cellar.trunk_tall", to: "open", ms: 2400 }] },
    // the Apothecary
    { id: "medicine.drawer", room: "medicine", kind: "quiet", at: "apothecary.cabinet.drawer_12", near: 4, turned: true, ms: 1500, after: "stay", cues: [{ at: 0, set: "apothecary.cabinet.drawer_12", to: "open", ms: 1100 }, { at: 0, sound: "scrape", vel: 0.35 }] },
    { id: "medicine.figure", room: "medicine", kind: "alone", at: "apothecary.bronze_figure", near: 4, turned: true, ms: 2800, after: "stay", cues: [{ at: 0, set: "apothecary.bronze_figure", to: "1", ms: 2300 }, { at: 0, sound: "scrape", vel: 0.5 }, { at: 1000, sound: "scrape", vel: 0.4 }] }
  ];
  /* closets of the other rooms, to look into. What is in there is drawn like in the courtyard (scares.js INSIDE), but no thing of an errand is ever hidden here. r: how near; type: what moves aside, props.js closet; set: what stands open afterwards. type "hole": you look through it, and nothing opens */
  const LOOKS = [
    { id: "living.cupboard", room: "living", at: "living.cupboard.doorE", r: 1.7, type: "cupboard", set: "living.cupboard" }, { id: "master.wardrobe", room: "master", at: "master.wardrobe.doorE", r: 1.6, type: "robes", set: "master.wardrobe" }, { id: "child.wardrobe", room: "child", at: "child.wardrobe.doorE", r: 1.7, type: "robes", set: "child.wardrobe" },
    { id: "servants.vat", room: "servants", at: "servants.water_vat.lid", r: 1.7, type: "chest", set: "servants.water_vat" }, { id: "lady.chest", room: "lady", at: "lady.chest.lid", r: 1.6, type: "chest", set: "lady.chest" }, { id: "clerks.cupboard", room: "clerks", at: "counting.counter_cupboard_5.door", r: 1.5, type: "cupboard", set: "counting.counter_cupboard_5" },
    { id: "under.crate", room: "under", at: "cellar.crate_hats.lid", r: 1.8, type: "chest", set: "cellar.crate_hats" }, { id: "medicine.counter", room: "medicine", at: "apothecary.counter.door", r: 1.6, type: "cupboard", set: "apothecary.counter.door" },
    { id: "master.peephole", room: "master", at: "master.peephole.rim", r: 0.95, type: "hole" }      // behind the bed, into the living room. More often than not somebody looks back
  ];
  /* tonight's scares: NIGHTLY of each room, never two loud ones in one room. last: { id: the number of the night on which this phone played it }. r: a random number from 0 to 1 */
  function pool(last, r) {
    const out = []; for (const room of [...new Set(HAUNTS.map(h => h.room))]) {
      const a = HAUNTS.filter(h => h.room === room).map(h => [h, (last[h.id] || 0) + r() * 0.9]).sort((p, q) => p[1] - q[1]).map(e => e[0]); out.push(...a.slice(0, NIGHTLY));
    } return out;
  }
  const api = { HAUNTS, LOOKS, NIGHTLY, GAP, FIRST, FIRST_LOUD, pool };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyHaunts = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
