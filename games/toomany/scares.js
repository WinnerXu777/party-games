/* What frightens people in One Too Many, and how often. Like tasks.js this is a list to be changed: props.js draws what is named here, and nothing here decides who wins.

   DECOR    things that lie about the house. A handful is drawn each night from the night's seed, so all phones see the same.
     kind   writing | hand | drag | skull | bones | shoes | hanging | hair | head | charm        at [x, y, z] in metres        face: the way it faces (radians, 0 north) or "up" for the floor
     size   [width, height] of flat things        turn: which way the top of a floor picture points
   INSIDE   what you may find in a closet where nothing was hidden for you. w: how often        loud: it comes with a shock */
(function (root) {
  "use strict";
  const S = Math.PI, W = -Math.PI / 2, E = Math.PI / 2;
  const DECOR = [
    { id: "screen", kind: "writing", at: [0, 10.26, 2.9], face: S, size: [3.6, 1.7], big: true }, { id: "judge", kind: "writing", at: [0, 8.05, 1.42], face: S, size: [1.5, 0.55] },
    { id: "path", kind: "writing", at: [0, -8.9, 0], face: "up", turn: 0, size: [3.0, 1.5] }, { id: "aisle", kind: "writing", at: [0, -1.95, 0], face: "up", turn: 0, size: [2.8, 1.1] }, { id: "deck", kind: "writing", at: [0, 6.35, 1.02], face: "up", turn: 0, size: [2.8, 1.3] },
    { id: "wingW", kind: "writing", at: [-6.3, 8.4, 0.5], face: "up", turn: 0, size: [2.2, 1.1] }, { id: "wingE", kind: "writing", at: [6.3, 8.4, 0.5], face: "up", turn: 0, size: [2.2, 1.1] }, { id: "yardW", kind: "writing", at: [-7.6, -6.2, 0], face: "up", turn: 0, size: [2.6, 1.2] }, { id: "yardE", kind: "writing", at: [7.6, -6.2, 0], face: "up", turn: 0, size: [2.6, 1.2] },
    { id: "handsW", kind: "hand", at: [-9.96, 7.3, 1.75], face: E, size: [0.7, 0.9] }, { id: "handsE", kind: "hand", at: [9.96, 8.7, 1.75], face: W, size: [0.7, 0.9] }, { id: "handsScreen", kind: "hand", at: [-1.5, 10.26, 2.3], face: S, size: [0.9, 1.1] },
    { id: "dragStage", kind: "drag", at: [-1.9, 7.2, 1.02], face: "up", turn: 0.5, size: [0.8, 3.0] }, { id: "dragYard", kind: "drag", at: [3.2, 2.1, 0], face: "up", turn: -0.9, size: [0.9, 4.2] }, { id: "dragGate", kind: "drag", at: [-3.0, -7.2, 0], face: "up", turn: 1.2, size: [0.8, 3.6] },
    { id: "skullTable", kind: "skull", at: [3.42, -0.42, 0.78], face: S }, { id: "skullTree", kind: "skull", at: [-1.95, 3.25, 0], face: S + 0.5 }, { id: "skullTree2", kind: "skull", at: [8.35, -8.95, 0], face: -0.8 }, { id: "skullDrum", kind: "skull", at: [-6.0, 7.3, 0.5], face: S - 0.6 },
    { id: "bonesW", kind: "bones", at: [-8.6, -8.4, 0], face: 0.7 }, { id: "bonesE", kind: "bones", at: [8.7, 9.0, 0.5], face: 2.2 }, { id: "bonesSteps", kind: "bones", at: [2.3, 3.0, 0], face: 1.1 },
    { id: "shoesTable", kind: "shoes", at: [-3.2, -1.25, 0], face: 0 }, { id: "shoesGate", kind: "shoes", at: [1.1, -9.9, 0], face: S }, { id: "shoesDoor", kind: "shoes", at: [2.62, 9.7, 1.02], face: S }, { id: "shoesRobes", kind: "shoes", at: [-6.9, 9.75, 0.5], face: S },
    { id: "hangYard", kind: "hanging", at: [-3.55, -6.5, 2.15], face: S }, { id: "hangYard2", kind: "hanging", at: [3.55, -6.5, 2.15], face: 0 }, { id: "hangWing", kind: "hanging", at: [6.1, 5.35, 2.35], face: S }, { id: "hangStage", kind: "hanging", at: [1.3, 6.4, 3.0], face: S },
    { id: "hairWing", kind: "hair", at: [-6.0, 5.35, 3.45], face: S }, { id: "hairStage", kind: "hair", at: [-1.4, 5.35, 4.0], face: S }, { id: "hairGate", kind: "hair", at: [1.35, -11.15, 2.95], face: 0 },
    { id: "headTable", kind: "head", at: [-6.62, -0.42, 0.78], face: S }, { id: "headJudge", kind: "head", at: [-0.55, 8.55, 1.92], face: S }, { id: "headTable2", kind: "head", at: [1.36, -3.8, 0.78], face: S },
    { id: "charmL", kind: "charm", at: [-2.85, 10.2, 2.9], face: S, size: [0.36, 0.9] }, { id: "charmR", kind: "charm", at: [2.85, 10.2, 2.9], face: S, size: [0.36, 0.9] }
  ];
  /* how many of each kind there are in one night */
  const NIGHTLY = { writing: 3, hand: 1, drag: 1, skull: 1, bones: 1, shoes: 1, hanging: 1, hair: 1, head: 1, charm: 1 }, KEEP = 9;
  const LINES = ["b_one", "b_count", "b_behind", "b_look", "b_stay", "b_seat", "b_not", "b_come", "b_name"], AFTER = { b_count: "b_one", b_not: "b_behind", b_look: "b_behind", b_come: "b_seat" };      // AFTER: what stands there once you have looked away
  const INSIDE = { nothing: { w: 34 }, moth: { w: 12 }, shoes: { w: 9 }, hair: { w: 9 }, writing: { w: 9 }, eyes: { w: 6 }, head: { w: 8, loud: true }, hand: { w: 7, loud: true }, face: { w: 6, loud: true } };
  const LOUD_GAP = 45000;                                                          // never two shocks within this time on one phone

  const mix = (...a) => { let h = 2166136261; for (const c of a.join("|")) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const rand = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* tonight's decoration: [{ ...DECOR, line?, after?, who? }]. n: how many players, for the names in the writing */
  function tonight(seed, n) {
    const r = rand(mix(seed, "decor")), left = Object.assign({}, NIGHTLY), lines = shuffle(LINES, r), out = [];
    const list = shuffle(DECOR, r).filter(d => left[d.kind]-- > 0), words = list.filter(d => d.kind === "writing"), rest = list.filter(d => d.kind !== "writing").slice(0, KEEP - words.length);
    for (const d of words.concat(rest)) { const x = Object.assign({}, d); if (d.kind === "writing") { x.line = lines.pop(); if (AFTER[x.line]) x.after = AFTER[x.line]; x.who = Math.floor(r() * n); } x.k = Math.floor(r() * 1e6); if (!out.some(o => Math.hypot(o.at[0] - x.at[0], o.at[1] - x.at[1]) < 0.9)) out.push(x); }
    return out;
  }
  /* what is in a closet that holds nothing for you. o: { quiet: ms since the last shock on this phone, dull: how many closets in a row were harmless, soft } */
  function inside(seed, place, k, o = {}) {
    const r = rand(mix(seed, place, k)), calm = o.quiet < LOUD_GAP, a = Object.entries(INSIDE).filter(([, v]) => !(v.loud && calm)).map(([id, v]) => [id, v.loud ? v.w * (1 + (o.dull || 0)) : v.w]); let x = r() * a.reduce((s, e) => s + e[1], 0);
    for (const [id, w] of a) if ((x -= w) < 0) return id; return "nothing";
  }
  const api = { DECOR, NIGHTLY, KEEP, LINES, AFTER, INSIDE, LOUD_GAP, tonight, inside, rand, mix };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyScares = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
