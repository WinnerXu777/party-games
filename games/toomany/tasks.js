/* The places and the errands of One Too Many. This is the file to change when a task should work differently, or when a new one is added: the rules (engine.js) and
   the page only follow what is written here. docs/manor-horror/tasks.md says the same in plain words. Checked in test-tasks.js: every night that can be drawn can be won.

   REGIONS  parts of the manor. box: which ground belongs to it [x0, y0, x1, y1]; open: whether the game goes there yet; doors: [where it leads, x, y]; hides: corners where the ghost may begin to walk
            map: the ground to draw on the small map, when it is more than the box; areas: [its word, box], the first one that fits is said when somebody asks for help
   PLACES   things that stand in the models. at: x, y, and how high a mark hangs (metres, x east, y north); r: how near you must be; closet: it can be opened, and something can be hidden in it
   TASKS    one errand each:
     on       the places where it can be. One of them is drawn
     steps    what has to be done, in order:
                open   open the closet it is hidden in (anybody may try any closet; a friend's light shows the right one)
                raise  hold your lantern up to it       still  stand beside it and do not move       back  turn your back on it
                stare  look at it and nowhere else      strike touch it n times
     n        how many times to strike        loud  the ghost hears every stroke
     prop     what comes to light once the closet is open        breaks  the haunted can shatter it then. Its owner gets another errand */
(function (root) {
  "use strict";
  const REGIONS = {
    stage: { open: true, box: [-10.3, -11.1, 10.3, 10.6], doors: [["hall", 9.9, 1.8]], map: [-10.6, -14.8, 10.6, 10.9], areas: [["left", [-11, 4.2, -4.2, 11]], ["right", [4.2, 4.2, 11, 11]], ["deck", [-4.2, 4.4, 4.2, 11]], ["front", [-11, -2, 11, 4.4]], ["tables", [-11, -8, 11, -2]], ["gate", [-11, -16, 11, -8]]], hides: [[-9.4, 7.7], [9.2, 7.6], [-2.8, 8.9], [2.8, 8.9], [-9.4, -8.5], [9.4, -8.5], [0, 6], [-9.3, 0], [9.3, 0], [-6, -8], [6, -8]] },
    hall: { open: false }, grotto: { open: false }, counting: { open: false }      // their rooms are still being built
  };
  const PLACES = {
    drum: { region: "stage", at: [-7.2, 6.6, 1.9], r: 2.2 }, gong: { region: "stage", at: [-8.9, 6.2, 2.2], r: 2.1 }, zither: { region: "stage", at: [7.3, 6.6, 1.5], r: 2.2 },
    chestW: { region: "stage", at: [-9.3, 9.6, 1.35], r: 1.8, closet: true }, chestE: { region: "stage", at: [9.3, 9.6, 1.35], r: 1.8, closet: true },
    robesW: { region: "stage", at: [-7.2, 10.2, 2.0], r: 1.6, closet: true }, robesE: { region: "stage", at: [7.2, 10.2, 2.0], r: 1.6, closet: true },      // costumes on their racks: something can hang behind them
    judge: { region: "stage", at: [0, 8.35, 1.95], r: 2.1, closet: true },                                                                               // the judge's table, with its red cloth down to the floor
    screen: { region: "stage", at: [0, 10.2, 3.1], r: 3.5 }, curtainW: { region: "stage", at: [-2.85, 5.4, 2.6], r: 1.9 }, curtainE: { region: "stage", at: [2.85, 5.4, 2.6], r: 1.9 },
    doorOut: { region: "stage", at: [-2.62, 10.2, 2.6], r: 1.7 }, doorIn: { region: "stage", at: [2.62, 10.2, 2.6], r: 1.7 },
    table1: { region: "stage", at: [-4.8, -3.6, 1.4], r: 2.1 }, table2: { region: "stage", at: [-1.6, -3.6, 1.4], r: 2.1 }, table3: { region: "stage", at: [1.6, -3.6, 1.4], r: 2.1 }, table4: { region: "stage", at: [4.8, -3.6, 1.4], r: 2.1 },
    front1: { region: "stage", at: [-6.4, -0.2, 1.4], r: 2.1 }, front2: { region: "stage", at: [-3.2, -0.2, 1.4], r: 2.1 }, front3: { region: "stage", at: [0, -0.2, 1.4], r: 2.1 }, front4: { region: "stage", at: [3.2, -0.2, 1.4], r: 2.1 }, front5: { region: "stage", at: [6.4, -0.2, 1.4], r: 2.1 },
    treeW: { region: "stage", at: [-2.6, 3.9, 1.8], r: 1.9 }, treeE: { region: "stage", at: [2.6, 3.9, 1.8], r: 1.9 }, treeSW: { region: "stage", at: [-9, -9.6, 2.0], r: 1.9 }, treeSE: { region: "stage", at: [9, -9.6, 2.0], r: 1.9 }, treeNW: { region: "stage", at: [-9, 4, 1.7], r: 1.9 }, treeNE: { region: "stage", at: [9, 4, 1.7], r: 1.9 }
  };
  const CLOSETS = ["chestW", "chestE", "robesW", "robesE", "judge"];
  const TASKS = {
    mirror:  { on: CLOSETS, steps: ["open", "raise"], prop: "mirror", breaks: true },           // a bronze mirror, hidden. Find it, then hold your lantern up to it
    mask:    { on: CLOSETS, steps: ["open", "stare"], prop: "mask", breaks: true },             // the mask of the nameless actor, hidden. Find it, then look it in the eyes
    drum:    { on: ["drum"], steps: ["strike"], n: 3, loud: true },
    gong:    { on: ["gong"], steps: ["strike"], n: 1, loud: true },
    zither:  { on: ["zither"], steps: ["strike"], n: 3, loud: true },
    door:    { on: ["doorOut", "doorIn"], steps: ["strike"], n: 3, loud: true },                // knock three times at a stage door
    screen:  { on: ["screen"], steps: ["stare"] },
    curtain: { on: ["curtainW", "curtainE"], steps: ["back"] },
    robes:   { on: ["robesW", "robesE"], steps: ["back"] },                                     // turn your back on the empty costumes
    table:   { on: ["table1", "table2", "table3", "table4"], steps: ["still"] },
    front:   { on: ["front1", "front2", "front3", "front4", "front5"], steps: ["raise"] },      // light for the front row, which is kept for the dead
    tree:    { on: ["treeW", "treeE", "treeSW", "treeSE", "treeNW", "treeNE"], steps: ["stare"] }
  };
  /* The door to take in one region on the way to another, through as few rooms as possible: { x, y }, or null when there is no way. */
  function door(from, to) {
    const first = {}, line = [from]; while (line.length) { const k = line.shift(); for (const [next, x, y] of (REGIONS[k] || {}).doors || []) if (next !== from && !first[next]) { first[next] = first[k] || { x, y }; line.push(next); } } return first[to] || null;
  }
  const area = (region, x, y) => ((REGIONS[region].areas || []).find(([, b]) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]) || [region])[0];
  const VERBS = ["open", "raise", "still", "back", "stare", "strike"], api = { REGIONS, PLACES, TASKS, VERBS, door, area };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyTasks = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
