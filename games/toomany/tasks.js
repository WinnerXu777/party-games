/* The places and the errands of One Too Many. This is the file to change when a task should work differently, or when a new one is added: the rules (engine.js) and
   the page only follow what is written here. docs/manor-horror/tasks.md says the same in plain words. Checked in test-tasks.js: every night that can be drawn can be won.

   REGIONS  parts of the manor. box: which ground belongs to it [x0, y0, x1, y1]; open: whether the game goes there yet; far: it is shut until every phone has loaded it (engine.js WIDE); from: and not before this watch (0 is the first); doors: [where it leads, x, y]; hides: corners where the ghost may begin to walk
            map: the ground to draw on the small map, when it is more than the box; areas: [its word, box], the first one that fits is said when somebody asks for help
   PLACES   things that stand in the models. at: x, y, and how high a mark hangs (metres, x east, y north); r: how near you must be; closet: it can be opened, and something can be hidden in it
   TASKS    one errand each:
     on       the places where it can be. One of them is drawn
     steps    what has to be done, in order:
                open   open the closet it is hidden in (anybody may try any closet; a friend's light shows the right one)
                raise  hold your lantern up to it       still  stand beside it and do not move       back  turn your back on it
                stare  look at it and nowhere else      strike touch it n times
                reach  come up to it with your light
     go       a task that moves on: where it goes after its first step, after its second, and so on. One place of each list is drawn
     carry    what is in your hands on the way (cup, flame): whoever hurries spills it, and begins again. within: so many ms from the first step to the second
     n        how many times to strike        loud  the ghost hears every stroke
     prop     what comes to light once the closet is open        breaks  the converted can shatter it. The house has another one, but its owner loses a step
   WAYS     other ways to do the same errand, `like` says which. They make a night varied: when somebody takes a task on, engine.js (deal) picks one way for each step, so that no two steps in a row
            ask for the same, at most three of the twelve are only waiting (QUIET), nobody has two tables (TABLES), and players do not get each other's steps. The last step always is the one in the story
   STORIES  the long tasks, ten for each tale. Nobody is given one: each lies where its person left it, and whoever finds it and holds a hand on it takes it on. Each player finishes one (Winner, 26 December); there are always more than players.
              begin   the place where it lies. All ten of a night are open from the start, each somewhere else
              thing   what is found backstage in the first chapter and carried through the second, if there is one
              parts   three chapters of errands, one for each watch: three, five and four. The last errand is the last moment (answers.json). Never the same errand twice, and nothing in a room that is still shut in that watch
            The words: clue_<name> is all a player knows at first, story_<name>_1 to _3 say why one goes on, last_<name> and last_<name>_no close it on the last page. Together they tell one story: everybody in this house helped the actor to look like the master, and nobody warned him (plot_ in words.js)
   TALES    which ten belong together: one tale a night. The phone of the host remembers which it has had (platform/seen.js), and a new one is added at the end. A tale also has its six papers (papers.js), its plot_ lines and its last moments (answers.json)
            note_<name>_<chapter>_<step>, if there is one, is what this person did at the place. It is said when one stands before it
   STARTS   where the players wake up after the film, each somewhere else: [x, y, which way they look] */
(function (root) {
  "use strict";
  const REGIONS = {
    stage: { open: true, box: [-10.3, -11.1, 10.3, 10.9], doors: [["garden", 9.9, 1.8], ["house", 2.85, 10.75], ["cellar", 0, 7.2]], map: [-10.6, -14.8, 10.6, 10.9], areas: [["left", [-11, 4.2, -4.2, 11]], ["right", [4.2, 4.2, 11, 11]], ["deck", [-4.2, 4.4, 4.2, 11]], ["front", [-11, -2, 11, 4.4]], ["tables", [-11, -8, 11, -2]], ["gate", [-11, -16, 11, -8]]], hides: [[-9.4, 7.7], [9.2, 7.6], [-2.8, 8.9], [2.8, 8.9], [-9.4, -8.5], [9.4, -8.5], [0, 6], [-9.3, 0], [9.3, 0], [-6, -8], [6, -8]] },
    garden: { open: true, far: true, box: [10.3, -4, 30.2, 8], doors: [["stage", 10.5, 1.8], ["hall", 30.1, 1.8]], map: [9.6, -3, 31, 6.6], areas: [["bridge", [10, -5, 24.4, 9]], ["path", [24.4, -5, 31, 9]]], hides: [[11.2, 1.8], [15, 1.8], [20, 1.8], [24, 1.8], [28.5, 1.8]] },
    hall: { open: true, far: true, box: [30.2, -6, 48, 9.4], doors: [["garden", 30.4, 1.8], ["grotto", 47.7, 8.5], ["counting", 47.1, 9.3]], map: [30, -4, 46.4, 7.7], areas: [["lane", [42.5, 7.35, 48, 10]], ["court2", [30, -6, 38.2, 10]], ["behind", [44.2, -6, 48, 10]], ["altar", [38, -6, 44.2, 10]]], hides: [[31.6, 6.6], [31.6, -3], [36.6, 6.4], [36.6, -2.8], [43.4, 6.4], [43.4, -2.9], [39.2, 6.4], [39.2, -3], [45.3, 1.8], [45.3, 6.3], [45.3, -2.8]] },
    house: { open: true, far: true, box: [-14.7, 10.9, 14.7, 31.7], doors: [["stage", 2.85, 11.05]], map: [-14.7, 11.2, 14.7, 31.7], areas: [["living", [-4, 23.05, 4, 29.4]], ["child", [9.2, 23.05, 14.7, 29.4]], ["servants", [-14.7, 23.05, -9.3, 29.4]], ["lady", [-9.3, 23.05, -4, 29.4]], ["master", [4, 23.05, 9.2, 29.4]], ["alley", [-14.7, 29.4, 14.7, 31.8]], ["veranda", [-14.7, 21.55, 14.7, 23.05]], ["backyard", [-4.3, 10.8, 4.3, 21.55]]], hides: [[-14, 30.9], [13.6, 30.1], [-9.6, 31], [9.6, 31], [-13.9, 22.4], [13.9, 22.1], [0, 11.6], [0, 20.6], [-3.4, 28], [3.2, 27.2], [14, 28.7]] },      // the family house, through the two stage doors
    cellar: { open: true, far: true, from: 1, box: [-4.2, 65, 4.2, 71], doors: [["stage", 0, 67.2]], map: [-4.2, 65, 4.2, 71], areas: [["under", [-4.3, 64.9, 4.3, 71.1]]], hides: [[-3.1, 66.3], [2.9, 66.8], [-2.2, 69.6], [2.7, 69.1]] },      // under the stage, from the second watch
    counting: { open: true, far: true, from: 1, box: [38.1, 9.4, 48, 21], doors: [["hall", 47.1, 9.6]], map: [38.1, 9.2, 48.3, 21], areas: [["counter", [38, 9.3, 48.4, 12.3]], ["clerks", [38, 12.3, 48.4, 17.3]], ["bamboo", [38, 17.3, 48.4, 21.1]]], hides: [[42.6, 16.7], [38.8, 10.4], [46.6, 16.4], [47, 19.5], [43.3, 18.3]] },      // the Counting House, off the side lane, from the second watch
    apothecary: { open: true, far: true, from: 2, box: [48.1, 10.65, 51.7, 17.7], doors: [["grotto", 49.7, 10.8]], map: [48.1, 10.3, 52, 17.7], areas: [["steps", [48, 10.6, 52, 13.4]], ["medicine", [48, 13.4, 52, 17.8]]], hides: [[48.8, 16.4], [50.3, 16.5], [48.8, 14.5], [49.8, 11.2], [49.8, 12.8]] },      // the Apothecary, down a stair from the forecourt of the grotto. It stands before the grotto here, because its ground lies within the other's box
    grotto: { open: true, far: true, from: 2, box: [48, -9, 73, 25], doors: [["hall", 48.3, 8.5], ["apothecary", 49.7, 10.5]], map: [48, 4, 64.4, 18.6], areas: [["dressing", [61.4, 9.5, 64, 11.9]], ["cleft", [56, 12.95, 58, 18.6]], ["passage", [53.4, 10.6, 61.6, 13]], ["forecourt", [48, 4, 52.9, 11]], ["cave", [48, 4, 64, 13]]], hides: [[58.9, 12.1], [62.9, 10.8], [51, 7.3], [60.4, 7.2], [57, 17]] },      // the Rockery Grotto at the end of the lane, in the last watch
  };
  /* The trapdoor: from the stage into the cellar and back. The cellar lies under the stage, but its ground is kept 60 metres further north, because the ground here has only one floor. at: where the hatch is on either side; to: where one arrives */
  const HATCH = { down: { region: "stage", at: [0, 7.2], to: [0, 67.75], face: 0 }, up: { region: "cellar", at: [0, 67.2], to: [0, 6.1], face: Math.PI }, r: 2.4 };
  /* Fire that burns all night. Whoever stands in the dark can light their own lantern at it, slower than a friend does it (FLAME in engine.js). at: where the flame stands, z over the floor of the model; r: how near one has to be.
     One in every larger part of the manor and none in the cellar, the Apothecary and the garden, so that a friend is still often nearer. */
  const FLAMES = {
    burner: { region: "stage", at: [0, -7.4, 0.76], r: 1.6 },                     // the incense burner before the gate
    coals: { region: "house", at: [-2.04, 26.02, 0.50], r: 1.7 },                 // the charcoal brazier in the living room
    brazier: { region: "hall", at: [41.42, 3.78, 0.72], r: 1.7 },                 // the brazier beside the altar, for paper money
    ledgerfire: { region: "counting", at: [47.3, 14.2, 0.76], r: 1.7 },           // the brazier the ledgers were burnt in
    chimelamp: { region: "grotto", at: [60.86, 11.79, 0.52], r: 1.7 },            // the lamp on the ground by the stone chimes
  };
  const PLACES = {
    ball1: { region: "house", at: [11.0, 25.0, 0.5], r: 1.5 }, ball2: { region: "house", at: [6.5, 22.3, 0.5], r: 1.5 }, ball3: { region: "house", at: [1.5, 14, 0.5], r: 1.5 },      // where the child's ball comes to rest
    drum: { region: "stage", at: [-7.2, 6.6, 1.9], r: 2.2 }, gong: { region: "stage", at: [-8.9, 6.2, 2.2], r: 2.1 }, zither: { region: "stage", at: [7.3, 6.6, 1.5], r: 2.2 },
    chestW: { region: "stage", at: [-9.3, 9.6, 1.35], r: 2.1, closet: true }, chestE: { region: "stage", at: [9.3, 9.6, 1.35], r: 2.1, closet: true },
    robesW: { region: "stage", at: [-7.2, 10.2, 2.0], r: 2.1, closet: true }, robesE: { region: "stage", at: [7.2, 10.2, 2.0], r: 2.1, closet: true },      // costumes on their racks: something can hang behind them
    judge: { region: "stage", at: [0, 8.35, 1.95], r: 2.1, closet: true },                                                                               // the judge's table, with its red cloth down to the floor
    screen: { region: "stage", at: [0, 10.2, 3.1], r: 3.5 }, curtainW: { region: "stage", at: [-2.85, 5.4, 2.6], r: 1.9 }, curtainE: { region: "stage", at: [2.85, 5.4, 2.6], r: 1.9 },
    doorOut: { region: "stage", at: [-2.62, 10.2, 2.6], r: 1.7 }, doorIn: { region: "stage", at: [2.62, 10.2, 2.6], r: 1.7 },
    table1: { region: "stage", at: [-4.8, -3.6, 1.4], r: 2.1 }, table2: { region: "stage", at: [-1.6, -3.6, 1.4], r: 2.1 }, table3: { region: "stage", at: [1.6, -3.6, 1.4], r: 2.1 }, table4: { region: "stage", at: [4.8, -3.6, 1.4], r: 2.1 },
    front1: { region: "stage", at: [-6.4, -0.2, 1.4], r: 2.1 }, front2: { region: "stage", at: [-3.2, -0.2, 1.4], r: 2.1 }, front3: { region: "stage", at: [0, -0.2, 1.4], r: 2.1 }, front4: { region: "stage", at: [3.2, -0.2, 1.4], r: 2.1 }, front5: { region: "stage", at: [6.4, -0.2, 1.4], r: 2.1 },
    treeW: { region: "stage", at: [-2.6, 3.9, 1.8], r: 1.9 }, treeE: { region: "stage", at: [2.6, 3.9, 1.8], r: 1.9 }, treeSW: { region: "stage", at: [-9, -9.6, 2.0], r: 1.9 }, treeSE: { region: "stage", at: [9, -9.6, 2.0], r: 1.9 }, treeNW: { region: "stage", at: [-9, 4, 1.7], r: 1.9 }, treeNE: { region: "stage", at: [9, 4, 1.7], r: 1.9 },
    tablets: { region: "hall", at: [43.35, 1.8, 2.35], r: 3.3 }, bowlBell: { region: "hall", at: [42.2, 2.68, 1.95], r: 1.9 }, rice: { region: "hall", at: [41.35, 1.8, 1.95], r: 1.9 }, coffin: { region: "hall", at: [41.4, -2.05, 1.95], r: 1.9 },
    servantBoy: { region: "hall", at: [42.2, 4.45, 2.0], r: 1.9 }, servantGirl: { region: "hall", at: [42.0, -0.45, 2.0], r: 1.7 }, passageLamp: { region: "hall", at: [46.0, 1.8, 2.15], r: 1.8 },
    well: { region: "house", at: [-2.45, 17.25, 1.45], r: 2.0 }, washing: { region: "house", at: [2.75, 17.0, 1.9], r: 1.8 }, dinner: { region: "house", at: [0, 25.55, 1.75], r: 1.9 }, clock: { region: "house", at: [0, 27.2, 2.05], r: 1.6 },
    portraitW: { region: "house", at: [-3.75, 24.05, 2.95], r: 2.2 }, portraitE: { region: "house", at: [3.75, 25.2, 2.95], r: 2.2 }, alleyLamp: { region: "house", at: [2.65, 31.4, 2.05], r: 1.8 },
    bells: { region: "house", at: [-11.1, 29.05, 2.3], r: 2.5 }, vanity: { region: "house", at: [-4.35, 26.15, 1.6], r: 1.7 }, sleeper: { region: "house", at: [5.9, 25.9, 1.0], r: 1.9 },
    horse: { region: "house", at: [12.95, 26.12, 1.5], r: 1.8 }, puppets: { region: "house", at: [11.38, 28.9, 1.75], r: 1.9 }, drawing: { region: "house", at: [14.4, 25.0, 2.0], r: 1.8 },
    abacus: { region: "counting", at: [39.84, 13.78, 1.8], r: 1.9 }, brush: { region: "counting", at: [45.07, 14.79, 1.75], r: 1.8 }, ledgers: { region: "counting", at: [38.6, 12.8, 1.95], r: 2.2 },
    drawer: { region: "apothecary", at: [49.74, 15.74, 0.6], r: 1.6 }, needle: { region: "apothecary", at: [50.94, 15.5, 0.5], r: 1.6 }, figure: { region: "apothecary", at: [50.41, 17.06, 0.95], r: 1.95 },
    sluice: { region: "cellar", at: [-3.7, 67.9, 0.3], r: 1.8 }, puppet: { region: "cellar", at: [3.5, 67.0, -0.1], r: 1.7 }, trunk: { region: "cellar", at: [3.4, 68.5, 0.2], r: 1.8 },
    chimes: { region: "grotto", at: [60.8, 12.3, 1.95], r: 1.7 }, gogame: { region: "grotto", at: [58.25, 7.78, 1.45], r: 1.9 }, blank: { region: "grotto", at: [54.95, 8.5, 1.9], r: 1.8 }, dressing: { region: "grotto", at: [63.8, 10.45, 1.75], r: 1.7 }
  };
  const CLOSETS = ["chestW", "chestE", "robesW", "robesE", "judge"];
  /* A step of the kind "strike" is done by hand, in n parts. hand: which gesture does it (src/gesture.js: wipe, turn, pull, beat); without one a press is enough. loud: every part of it is heard by the ghost. The others are only heard when they are done too roughly, and beside a friend's light every part counts twice */
  const TASKS = {
    mirror:  { on: CLOSETS, steps: ["open", "strike"], hand: "wipe", n: 4, prop: "mirror", breaks: true },           // a bronze mirror, hidden. Find it, then wipe it clean
    mask:    { on: CLOSETS, steps: ["open", "strike"], hand: "wipe", n: 4, prop: "mask", breaks: true },             // the mask of the nameless actor, hidden. Find it, then wipe its face
    shoe:    { on: CLOSETS, steps: ["open", "back"], prop: "shoe", breaks: true }, comb: { on: CLOSETS, steps: ["open", "strike"], hand: "pull", n: 4, prop: "comb", breaks: true }, seal: { on: CLOSETS, steps: ["open", "strike"], hand: "wipe", n: 4, prop: "seal", breaks: true },
    flute:   { on: CLOSETS, steps: ["open", "still"], prop: "flute", breaks: true }, letter: { on: CLOSETS, steps: ["open", "raise"], prop: "letter", breaks: true }, fan: { on: CLOSETS, steps: ["open", "strike"], hand: "pull", n: 4, prop: "fan", breaks: true },
    drum:    { on: ["drum"], steps: ["strike"], hand: "beat", n: 3, loud: true },
    gong:    { on: ["gong"], steps: ["strike"], n: 1, loud: true },
    zither:  { on: ["zither"], steps: ["strike"], hand: "beat", n: 3, loud: true },
    door:    { on: ["doorOut", "doorIn"], steps: ["strike"], hand: "beat", n: 3, loud: true },                // knock three times at a stage door
    screen:  { on: ["screen"], steps: ["stare"] }, shadow: { on: ["screen"], steps: ["raise"], own: true },      // your own shadow on the painted screen. own: only at the end of its story, never drawn as a spare errand
    curtain: { on: ["curtainW", "curtainE"], steps: ["back"] },
    robes:   { on: ["robesW", "robesE"], steps: ["back"] },                                     // turn your back on the empty costumes
    table:   { on: ["table1", "table2", "table3", "table4"], steps: ["still"] },
    front:   { on: ["front1", "front2", "front3", "front4", "front5"], steps: ["raise"] },      // light for the front row, which is kept for the dead
    tree:    { on: ["treeW", "treeE", "treeSW", "treeSE", "treeNW", "treeNE"], steps: ["stare"] },
    // in the Ancestral Hall
    tablets: { on: ["tablets"], steps: ["strike"], hand: "wipe", n: 4 },                                             // wipe the name tablets of the family
    bell:    { on: ["bowlBell"], steps: ["strike"], hand: "beat", n: 3, loud: true },                         // the bronze bowl on the altar
    coffin:  { on: ["coffin"], steps: ["strike"], hand: "beat", n: 3, loud: true },                           // knock on the lid
    servant: { on: ["servantBoy", "servantGirl"], steps: ["back"] },                            // turn your back on a paper servant
    rice:    { on: ["rice"], steps: ["raise"] },                                                // light for the bowl of rice that was put there for the dead
    lamp:    { on: ["passageLamp"], steps: ["still"] },                                         // the little lamp in the passage behind the altar
    // in the family house
    well:     { on: ["well"], steps: ["strike"], hand: "pull", n: 4 },                                               // haul the bucket up from the well in the back yard
    washing:  { on: ["washing"], steps: ["back"] },                                             // turn your back on the washing pole
    dinner:   { on: ["dinner"], steps: ["raise"] },                                             // light for the sixth bowl on the family's table
    clock:    { on: ["clock"], steps: ["strike"], hand: "turn", n: 3, loud: true },                           // wind the clock that has stopped
    portrait: { on: ["portraitW", "portraitE"], steps: ["strike"], hand: "wipe", n: 4 },                             // wipe the dust off one of the dead, whose eyes follow you
    alley:    { on: ["alleyLamp"], steps: ["still"] },                                          // stand by the little lamp in the servants' alley
    horse:    { on: ["horse"], steps: ["back"] },                                               // turn your back on the rocking horse
    puppets:  { on: ["puppets"], steps: ["strike"], hand: "wipe", n: 4 },                                            // wipe the child's own shadow screen
    drawing:  { on: ["drawing"], steps: ["raise"] },                                            // light for what the child drew on the wall
    bells:    { on: ["bells"], steps: ["strike"], hand: "pull", n: 3, loud: true },                           // ring for the dead on the servants' bell board
    vanity:   { on: ["vanity"], steps: ["strike"], hand: "wipe", n: 4 },                                             // wipe the lady's mirror clean
    sleeper:  { on: ["sleeper"], steps: ["back"] },                                             // turn your back on the one in the old master's bed
    // in the Rockery Grotto, in the last watch
    sluice:   { on: ["sluice"], steps: ["strike"], hand: "turn", n: 3, loud: true },                          // in the cellar under the stage, from the second watch on: the wheel of the pond's sluice
    puppet:   { on: ["puppet"], steps: ["strike"], hand: "turn", n: 4 },                                             // a shadow puppet without a face, left on the prop table: turn it round
    trunk:    { on: ["trunk"], steps: ["back"] },                                               // turn your back on the trunk that is as tall as a person
    abacus:   { on: ["abacus"], steps: ["strike"], hand: "beat", n: 3, loud: true },                          // in the Counting House, from the second watch on: the head clerk's iron abacus
    brush:    { on: ["brush"], steps: ["strike"], hand: "turn", n: 4 },                                              // the seventh place at the clerks' table, with a brush that was never used: grind the ink for it
    ledgers:  { on: ["ledgers"], steps: ["strike"], hand: "wipe", n: 4 },                                            // wipe the dust off the wall of accounts
    needle:   { on: ["needle"], steps: ["raise"] },                                             // in the Apothecary, in the last watch: the silver needle turns black where there is poison
    figure:   { on: ["figure"], steps: ["back"] },                                              // turn your back on the bronze figure
    drawer:   { on: ["drawer"], steps: ["strike"], hand: "pull", n: 4 },                                             // pull open the one drawer whose name was scraped off
    chimes:   { on: ["chimes"], steps: ["strike"], hand: "beat", n: 3, loud: true },                          // the stone chimes in the back passage
    gogame:   { on: ["gogame"], steps: ["still"] },                                             // wait beside the unfinished game
    blank:    { on: ["blank"], steps: ["strike"], hand: "wipe", n: 4 },                                              // wipe the tablet without a name
    dressing: { on: ["dressing"], steps: ["back"] }                                             // turn your back on the mirror in the hidden dressing place
  };
  /* recall: one thing on the table has changed. echo: knock the same rhythm back. order: the same ones in the same order. choose: try one after the other. match: whose shadow is it. watch: go on only while nobody looks.
     cover: pull the cloth down before somebody has turned round. hide: hold the door shut until it has passed. set: what it is played with (src/games.js draws it) */
  const way = (like, hand, set, n, more) => Object.assign({ like, on: TASKS[like].on, steps: TASKS[like].prop ? ["open", "strike"] : ["strike"], hand, set, n }, TASKS[like].prop ? { prop: TASKS[like].prop, breaks: true } : {}, more), loud = { loud: true };
  const WAYS = {
    drum_echo: way("drum", "echo", "drum", 3, loud), bell_echo: way("bell", "echo", "bell", 3, loud), coffin_echo: way("coffin", "echo", "wood", 3, loud), door_echo: way("door", "echo", "wood", 3, loud),
    zither_order: way("zither", "order", "string", 3, loud), bells_order: way("bells", "order", "bell", 3, loud), chimes_order: way("chimes", "order", "stone", 3, loud), abacus_order: way("abacus", "order", "bead", 3, loud), tablets_order: way("tablets", "order", "tablet", 3), flute_order: way("flute", "order", "hole", 3),
    dinner_recall: way("dinner", "recall", "bowl", 2), table_recall: way("table", "recall", "cup", 2), rice_recall: way("rice", "recall", "bowl", 2), portrait_recall: way("portrait", "recall", "face", 2), drawing_recall: way("drawing", "recall", "man", 2), gogame_recall: way("gogame", "recall", "go", 2), brush_recall: way("brush", "recall", "book", 2), screen_recall: way("screen", "recall", "panel", 2),
    robes_choose: way("robes", "choose", "sleeve", 2), front_choose: way("front", "choose", "cup", 1), ledgers_choose: way("ledgers", "choose", "book", 1), needle_choose: way("needle", "choose", "cup", 1), drawer_choose: way("drawer", "choose", "drawer", 1), figure_choose: way("figure", "choose", "point", 1),
    washing_match: way("washing", "match", "man", 2), puppets_match: way("puppets", "match", "man", 2), puppet_match: way("puppet", "match", "man", 2),
    servant_watch: way("servant", "watch", "paper", 3), sleeper_watch: way("sleeper", "watch", "quilt", 3), horse_watch: way("horse", "watch", "horse", 3), rice_watch: way("rice", "watch", "paper", 3),
    vanity_cover: way("vanity", "cover", "mirror", 2), dressing_cover: way("dressing", "cover", "mirror", 2),
    curtain_hide: way("curtain", "hide", "curtain", 1), trunk_hide: way("trunk", "hide", "trunk", 1),
    tree_wipe: way("tree", "wipe", "", 4), well_turn: way("well", "turn", "", 3, loud),
    // these move on through the house
    table_carry: { like: "table", ends: "front", on: TASKS.table.on, steps: ["strike", "strike"], go: [TASKS.front.on], carry: "cup", n: 1 },                 // tea for the dead: from a guest's table to the front row
    lamp_carry: { like: "lamp", ends: "rice", on: ["passageLamp"], steps: ["strike", "strike"], go: [["rice"]], carry: "flame", n: 1 },                       // the flame from behind the altar to the bowl of rice
    alley_carry: { like: "alley", ends: "sleeper", on: ["alleyLamp"], steps: ["strike", "strike"], go: [["sleeper"]], carry: "flame", n: 1 },                 // a light for the old master
    door_both: { like: "door", on: ["doorOut", "doorIn"], steps: ["strike", "strike"], go: [["doorIn", "doorOut"]], within: 9000, n: 1, loud: true },          // both stage doors, one right after the other. With a friend at the other one it is done at once
    horse_ball: { like: "horse", on: ["ball1"], steps: ["reach", "reach", "reach"], go: [["ball2"], ["ball3"]] }                                               // the child's ball rolls away from the light
  };
  Object.assign(TASKS, WAYS);
  const QUIET = ["raise", "still", "back", "stare"], TABLES = ["table", "front", "dinner"], like = k => TASKS[k].like || k;
  /* what one does there, in one word: the kind of its last step */
  const kind = k => { const t = TASKS[k], v = t.steps[t.steps.length - 1]; return v !== "strike" ? v : t.carry ? "carry" : t.within ? "both" : t.hand || "once"; };
  const ways = k => [k].concat(Object.keys(WAYS).filter(q => WAYS[q].like === k));
  /* every place an errand can be at, wherever it has got to */
  const spotsOf = k => TASKS[k].on.concat(...(TASKS[k].go || []));
  const STORIES = {
    son:       { begin: "doorOut", thing: "mirror", parts: [["portrait", "mirror", "drum"], ["sleeper", "puppets", "lamp", "puppet", "gong"], ["clock", "blank", "curtain", "shadow"]] },
    cook:      { begin: "dinner", thing: "fan", parts: [["well", "rice", "fan"], ["trunk", "bells", "bell", "washing", "ledgers"], ["gogame", "needle", "clock", "dinner"]] },
    porter:    { begin: "bells", thing: "letter", parts: [["alley", "letter", "door"], ["front", "brush", "servant", "lamp", "gong"], ["dressing", "drawing", "curtain", "bells"]] },
    lady:      { begin: "vanity", thing: "comb", parts: [["portrait", "comb", "robes"], ["tablets", "zither", "well", "ledgers", "servant"], ["blank", "curtain", "clock", "vanity"]] },
    nanny:     { begin: "horse", thing: "flute", parts: [["drawing", "flute", "screen"], ["alley", "puppet", "bell", "puppets", "gong"], ["chimes", "sleeper", "door", "horse"]] },
    maid:      { begin: "washing", thing: "shoe", parts: [["well", "shoe", "horse"], ["sluice", "robes", "lamp", "vanity", "front"], ["dressing", "tree", "rice", "washing"]] },
    carpenter: { begin: "coffin", thing: "", parts: [["servant", "gong", "tree"], ["sleeper", "sluice", "brush", "bell", "trunk"], ["gogame", "figure", "tablets", "coffin"]] },
    clerk:     { begin: "passageLamp", thing: "seal", parts: [["front", "tablets", "seal"], ["brush", "ledgers", "clock", "coffin", "drum"], ["portrait", "chimes", "drawer", "abacus"]] },
    stagehand: { begin: "drum", thing: "mask", parts: [["zither", "mask", "door"], ["sluice", "puppet", "robes", "tree", "lamp"], ["chimes", "figure", "screen", "trunk"]] },
    doctor:    { begin: "sleeper", thing: "", parts: [["bell", "drawing", "rice"], ["washing", "ledgers", "gong", "puppet", "alley"], ["figure", "drawer", "gogame", "needle"]] },
    // the second story: the melon seeds (docs/manor-horror/task-pool/melon_seeds.md)
    seeds_boy:        { begin: "drawing", thing: "flute", parts: [["clock", "washing", "flute"], ["tree", "rice", "puppets", "curtain", "bells"], ["well", "gogame", "portrait", "front"]] },
    seeds_nanny:      { begin: "horse", thing: "shoe", parts: [["drawing", "shoe", "alley"], ["washing", "ledgers", "zither", "servant", "puppet"], ["tree", "drawer", "sleeper", "table"]] },
    seeds_cook:       { begin: "dinner", thing: "fan", parts: [["well", "rice", "fan"], ["horse", "abacus", "alley", "trunk", "portrait"], ["screen", "drawer", "chimes", "dinner"]] },
    seeds_steward:    { begin: "tablets", thing: "seal", parts: [["clock", "seal", "portrait"], ["brush", "horse", "bells", "puppet", "servant"], ["front", "dressing", "drawer", "ledgers"]] },
    seeds_sweeper:    { begin: "alleyLamp", thing: "", parts: [["front", "portrait", "washing"], ["tree", "abacus", "horse", "trunk", "tablets"], ["gong", "drawing", "gogame", "curtain"]] },
    seeds_daughter:   { begin: "vanity", thing: "comb", parts: [["comb", "tree", "zither"], ["alley", "portrait", "robes", "ledgers", "puppets"], ["bells", "gogame", "door", "vanity"]] },
    seeds_gatekeeper: { begin: "well", thing: "", parts: [["drum", "alley", "coffin"], ["horse", "abacus", "servant", "drawing", "puppet"], ["door", "sleeper", "lamp", "tree"]] },
    seeds_brother:    { begin: "screen", thing: "mask", parts: [["drum", "alley", "mask"], ["tablets", "ledgers", "sluice", "vanity", "servant"], ["needle", "gogame", "curtain", "screen"]] },
    seeds_mother:     { begin: "portraitE", thing: "letter", parts: [["dinner", "letter", "vanity"], ["alley", "bells", "brush", "washing", "lamp"], ["sleeper", "blank", "gong", "portrait"]] },
    seeds_laundress:  { begin: "washing", thing: "", parts: [["well", "tree", "horse"], ["rice", "abacus", "robes", "sluice", "tablets"], ["gogame", "needle", "clock", "washing"]] }
  };
  const TALES = [["master", 0], ["seeds", 10]].map(([id, from]) => ({ id, stories: Object.keys(STORIES).slice(from, from + 10) }));
  const STARTS = [[1.2, 6.6, 3.14], [5.6, 8, 0], [0, 20, 3.14], [2.6, 24.4, 0], [11, 24.4, 0.6], [-7.4, 28, 2.4], [-11.9, 24.6, 0], [7.1, 24.4, 0], [33, 4.5, 1.57], [45.5, 5.6, 3.14]];
  /* The door to take in one region on the way to another, through as few rooms as possible: { x, y }, or null when there is no way. */
  function door(from, to) {
    const first = {}, line = [from]; while (line.length) { const k = line.shift(); for (const [next, x, y] of (REGIONS[k] || {}).doors || []) if (next !== from && !first[next]) { first[next] = first[k] || { x, y }; line.push(next); } } return first[to] || null;
  }
  const area = (region, x, y) => ((REGIONS[region].areas || []).find(([, b]) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]) || [region])[0];
  const VERBS = ["open", "raise", "still", "back", "stare", "strike", "reach"], api = { REGIONS, HATCH, FLAMES, PLACES, TASKS, WAYS, QUIET, TABLES, like, kind, ways, spotsOf, STORIES, TALES, STARTS, VERBS, door, area };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyTasks = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
