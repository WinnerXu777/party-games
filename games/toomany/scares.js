/* What frightens people in One Too Many, and how often. Like tasks.js this is a list to be changed: props.js draws what is named here, and nothing here decides who wins.

   DECOR    things that lie about the house. A handful is drawn each night from the night's seed, so all phones see the same.
     kind   writing | hand | drag | skull | bones | shoes | hanging | hair | head | charm        at [x, y, z] in metres        face: the way it faces (radians, 0 north) or "up" for the floor
     size   [width, height] of flat things        turn: which way the top of a floor picture points
   FAR      the same for the other parts of the manor, by region of tasks.js. n: how many of them there are in one night. at[2] null: on the floor. A region's things are only made when you are near it (props.js decor)
            Nothing that lies about may be mistaken for the thing of a clue: main.js leaves out what lies too close to one. No bones, skull or head in the child's room
   INSIDE   what you may find in a closet where nothing was hidden for you. w: how often        loud: it comes with a shock */
(function (root) {
  "use strict";
  const S = Math.PI, W = -Math.PI / 2, E = Math.PI / 2;
  const DECOR = [
    { id: "screen", kind: "writing", at: [0, 10.26, 2.9], face: S, size: [3.6, 1.7], big: true }, { id: "judge", kind: "writing", at: [0, 8.05, 1.42], face: S, size: [1.5, 0.55] },
    { id: "path", kind: "writing", at: [0, -8.9, 0], face: "up", turn: 0, size: [3.0, 1.5] }, { id: "aisle", kind: "writing", at: [0, -1.95, 0], face: "up", turn: 0, size: [2.8, 1.1] }, { id: "deck", kind: "writing", at: [0, 6.35, 1.02], face: "up", turn: 0, size: [2.8, 1.3] },
    { id: "wingW", kind: "writing", at: [-6.3, 8.4, 0.5], face: "up", turn: 0, size: [2.2, 1.1] }, { id: "wingE", kind: "writing", at: [6.3, 8.4, 0.5], face: "up", turn: 0, size: [2.2, 1.1] }, { id: "yardW", kind: "writing", at: [-7.6, -6.2, 0], face: "up", turn: 0, size: [2.6, 1.2] }, { id: "yardE", kind: "writing", at: [7.6, -6.2, 0], face: "up", turn: 0, size: [2.6, 1.2] },
    { id: "handsW", kind: "hand", at: [-9.8, 7.3, 1.75], face: E, size: [0.7, 0.9] }, { id: "handsE", kind: "hand", at: [9.8, 8.7, 1.75], face: W, size: [0.7, 0.9] }, { id: "handsScreen", kind: "hand", at: [-1.5, 10.26, 2.3], face: S, size: [0.9, 1.1] },
    { id: "dragStage", kind: "drag", at: [5.7, 7.3, 0.5], face: "up", turn: 0.3, size: [0.8, 3.0] }, { id: "dragYard", kind: "drag", at: [3.2, 2.1, 0], face: "up", turn: -0.9, size: [0.9, 4.2] }, { id: "dragGate", kind: "drag", at: [-3.0, -7.2, 0], face: "up", turn: 1.2, size: [0.8, 3.6] },
    { id: "skullTable", kind: "skull", at: [3.42, -0.42, 0.78], face: S }, { id: "skullTree", kind: "skull", at: [-1.95, 3.25, 0], face: S + 0.5 }, { id: "skullTree2", kind: "skull", at: [8.35, -8.95, 0], face: -0.8 }, { id: "skullDrum", kind: "skull", at: [-6.0, 7.3, 0.5], face: S - 0.6 },
    { id: "bonesW", kind: "bones", at: [-8.6, -8.4, 0], face: 0.7 }, { id: "bonesE", kind: "bones", at: [8.7, 9.0, 0.5], face: 2.2 }, { id: "bonesSteps", kind: "bones", at: [2.3, 3.0, 0], face: 1.1 },
    { id: "shoesTable", kind: "shoes", at: [-3.2, -1.25, 0], face: 0 }, { id: "shoesGate", kind: "shoes", at: [1.1, -9.9, 0], face: S }, { id: "shoesDoor", kind: "shoes", at: [2.62, 9.7, 1.02], face: S }, { id: "shoesRobes", kind: "shoes", at: [-6.9, 9.75, 0.5], face: S },
    { id: "hangYard", kind: "hanging", at: [-3.55, -6.5, 2.15], face: S }, { id: "hangYard2", kind: "hanging", at: [3.55, -6.5, 2.15], face: 0 }, { id: "hangWing", kind: "hanging", at: [6.1, 5.35, 2.35], face: S }, { id: "hangStage", kind: "hanging", at: [1.3, 6.4, 3.0], face: S },
    { id: "hairWing", kind: "hair", at: [-6.0, 5.35, 3.45], face: S }, { id: "hairStage", kind: "hair", at: [-1.4, 5.35, 4.0], face: S }, { id: "hairGate", kind: "hair", at: [1.35, -11.15, 2.95], face: 0 },
    { id: "headTable", kind: "head", at: [-6.62, -0.42, 0.78], face: S }, { id: "headJudge", kind: "head", at: [-0.55, 8.55, 1.92], face: S }, { id: "headTable2", kind: "head", at: [1.36, -3.8, 0.78], face: S },
    { id: "charmL", kind: "charm", at: [-1.95, 10.52, 2.9], face: S, size: [0.36, 0.9] }, { id: "charmR", kind: "charm", at: [1.95, 10.52, 2.9], face: S, size: [0.36, 0.9] }
  ];
  const up = (id, kind, x, y, turn, size) => ({ id, kind, at: [x, y, null], face: "up", turn, size }), low = (id, kind, x, y, face) => ({ id, kind, at: [x, y, null], face }), wall = (id, kind, x, y, z, face, size) => ({ id, kind, at: [x, y, z], face, size });
  const FAR = {
    garden: { n: 3, list: [up("pathWords", "writing", 26.4, 1.7, E, [1.7, 0.85]), up("pathDrag", "drag", 28.2, 1.8, E, [0.8, 2.6]), low("pathSkull", "skull", 28.9, 3.1, W), low("pathShoes", "shoes", 27.4, 2.8, S), low("pathBones", "bones", 25.3, 2.7, 0.6)] },
    house: { n: 8, list: [
      up("livingWords", "writing", 0.3, 23.9, 0, [1.5, 0.75]), wall("yardWords", "writing", 3.95, 14.6, 1.75, W, [2.0, 0.95]), wall("stageBack", "writing", 0, 11.04, 1.95, 0, [1.9, 0.85]), wall("masterWords", "writing", 9.15, 24.3, 1.8, W, [1.2, 0.6]), wall("servantsWords", "writing", -9.45, 27.4, 1.75, W, [1.4, 0.65]), wall("ladyWords", "writing", -9.14, 24.2, 1.75, E, [1.2, 0.6]), wall("childWords", "writing", 9.45, 25.6, 1.75, E, [1.3, 0.6]),
      wall("yardHands", "hand", -3.96, 13.2, 1.6, E, [0.7, 0.9]), wall("wellHands", "hand", -3.96, 18.9, 1.5, E, [0.7, 0.9]), wall("masterHands", "hand", 4.15, 27.6, 1.5, E, [0.6, 0.75]), wall("childHands", "hand", 9.45, 27.0, 1.1, E, [0.5, 0.62]),
      up("yardDrag", "drag", 0.5, 14.3, 0.35, [0.8, 3.2]), up("verandaDrag", "drag", 6.3, 22.3, E, [0.7, 2.8]), up("alleyDrag", "drag", -2.8, 30.6, E, [0.7, 2.8]),
      low("livingSkull", "skull", 3.3, 27.9, S + 0.6), low("verandaSkull", "skull", 13.2, 22.7, S), low("alleySkull", "skull", 1.2, 31.3, S), low("yardBones", "bones", -3.4, 20.4, 0.7), low("alleyBones", "bones", 11.6, 31.0, 2.2),
      low("ladyShoes", "shoes", -6.2, 25.6, 0), low("verandaShoes", "shoes", -5.3, 22.85, S), low("yardShoes", "shoes", 1.7, 20.9, S), low("masterShoes", "shoes", 8.3, 27.6, S), low("alleyHead", "head", -11.6, 31.2, S), low("yardHead", "head", -3.2, 14.9, S), low("livingHead", "head", -3.4, 28.4, S),
      { id: "verandaHang", kind: "hanging", at: [8.6, 22.3, 2.35], face: S }, { id: "alleyHang", kind: "hanging", at: [5.6, 30.6, 2.4], face: S }] },
    hall: { n: 6, list: [
      wall("courtWords", "writing", 30.46, 5.2, 1.85, E, [2.2, 1.0]), up("altarWords", "writing", 40.0, 0.7, E, [1.5, 0.75]), wall("behindWords", "writing", 46.14, 3.4, 1.95, W, [1.6, 0.75]), wall("altarHands", "hand", 40.2, 7.36, 1.95, S, [0.7, 0.9]), wall("behindHands", "hand", 44.26, 3.0, 1.95, E, [0.7, 0.9]), wall("courtHands", "hand", 30.46, -2.0, 1.6, E, [0.7, 0.9]),
      up("courtDrag", "drag", 34.2, 1.8, E, [0.9, 3.8]), up("altarDrag", "drag", 40.0, 5.6, 0.2, [0.8, 2.6]), low("altarSkull", "skull", 38.7, 6.7, S), low("behindSkull", "skull", 45.9, -3.3, 0), low("courtBones", "bones", 31.0, -3.9, 0.8), low("courtBones2", "bones", 36.9, 6.6, 2.2), low("altarShoes", "shoes", 40.0, -0.9, S), low("behindShoes", "shoes", 45.0, 0.2, 0),
      low("altarHead", "head", 41.9, 6.9, S), low("courtHead", "head", 31.2, 7.4, S), { id: "altarHang", kind: "hanging", at: [43.3, -3.0, 2.75], face: S }, { id: "altarHair", kind: "hair", at: [38.9, -2.4, 3.5], face: S }] },
    counting: { n: 4, list: [
      wall("bambooWords", "writing", 43.0, 17.13, 2.0, S, [1.8, 0.85]), wall("laneWords", "writing", 42.8, 9.67, 2.0, 0, [1.7, 0.8]), wall("clerksHands", "hand", 47.68, 13.2, 1.85, W, [0.6, 0.78]), up("clerksDrag", "drag", 43.6, 16.4, E, [0.7, 2.6]), low("clerksSkull", "skull", 47.2, 16.8, W), low("clerksShoes", "shoes", 45.3, 16.7, S), low("counterShoes", "shoes", 40.3, 11.6, 0), low("counterHead", "head", 39.0, 10.2, S), low("clerksBones", "bones", 39.3, 16.6, 1.0)] },
    grotto: { n: 4, list: [      // no paint here: the stones of the floor would hide it
      low("caveSkull", "skull", 54.6, 11.6, S), low("caveSkull2", "skull", 60.6, 6.0, S), low("caveBones", "bones", 53.5, 6.4, 0.7), low("passageShoes", "shoes", 59.6, 11.5, W), low("caveHead", "head", 58.7, 5.8, S), low("forecourtShoes", "shoes", 50.0, 9.3, S)] },
    cellar: { n: 4, list: [
      up("underWords", "writing", -0.2, 69.0, 0, [1.8, 0.9]), up("underWords2", "writing", 1.3, 67.2, 0, [1.4, 0.7]), up("underDrag", "drag", -1.9, 67.6, 0.5, [0.7, 2.6]), low("underSkull", "skull", -3.2, 65.8, 0.4), low("underBones", "bones", 0.6, 70.3, 2.0), low("underShoes", "shoes", 1.9, 69.3, S), low("underHead", "head", -1.4, 65.6, S), { id: "underHang", kind: "hanging", at: [0.9, 66.0, 0.65], face: S }] },
    apothecary: { n: 2, list: [low("medicineSkull", "skull", 48.6, 14.2, S), low("medicineShoes", "shoes", 49.9, 14.0, 0), up("medicineDrag", "drag", 49.9, 14.6, 0, [0.6, 1.7])] }
  };
  const ALIKE = { writing: 2, drag: 1, hand: 1, head: 1 };                          // at most so many of a kind in one region. Everything else: 2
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
  /* tonight's things of another region */
  function tonightIn(region, seed, n, away = []) {
    if (!FAR[region]) return []; const r = rand(mix(seed, "decor", region)), lines = shuffle(LINES, r), had = {}, out = [];
    for (const d of shuffle(FAR[region].list, r)) {
      if (out.length >= FAR[region].n) break; if ((had[d.kind] || 0) >= (ALIKE[d.kind] || 2) || out.some(o => Math.hypot(o.at[0] - d.at[0], o.at[1] - d.at[1]) < 1.2) || away.some(([x, y]) => Math.hypot(x - d.at[0], y - d.at[1]) < 1.2)) continue; had[d.kind] = (had[d.kind] || 0) + 1;
      const x = Object.assign({}, d, { at: d.at.slice(), k: Math.floor(r() * 1e6) }); if (d.kind === "writing") { x.line = lines.pop(); if (AFTER[x.line]) x.after = AFTER[x.line]; x.who = Math.floor(r() * n); } out.push(x);
    } return out;
  }
  /* what is in a closet that holds nothing for you. o: { quiet: ms since the last shock on this phone, dull: how many closets in a row were harmless, soft } */
  function inside(seed, place, k, o = {}) {
    const r = rand(mix(seed, place, k)), calm = o.quiet < LOUD_GAP, a = Object.entries(INSIDE).filter(([, v]) => !(v.loud && calm)).map(([id, v]) => [id, v.loud ? v.w * (1 + (o.dull || 0)) : v.w]); let x = r() * a.reduce((s, e) => s + e[1], 0);
    for (const [id, w] of a) if ((x -= w) < 0) return id; return "nothing";
  }
  const api = { DECOR, NIGHTLY, KEEP, LINES, AFTER, INSIDE, LOUD_GAP, FAR, tonight, tonightIn, inside, rand, mix };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyScares = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
