/* The crew: the people who play on this phone. A name, a colour and one of 12 animals each, saved once and shared by every game.

     <script src="../../platform/crew.js"></script>

   Choosing who plays (a setup screen; pass-the-phone games):
     const pick = PGCrew.picker($("#who"), { min: 2, max: 8, onChange: v => { $("#btnStart").disabled = !v.valid; } });
     pick.players                          // [{ id, name, animal, color }] in turn order, colours and names all different. Give .map(p => p.name) to createLocal
     PGCrew.picker(el, { min: 3, max: 8, seats: 4, onChange })     // with seats, a group that just wants to start gets "Player 1" to "Player 4" and a − / + to change how many
                                           // there are: valid is then always true. Tapping one of them gives that player a name and a face.
   In a room, everyone chose their animal on their own phone (in the lobby):
     const crew = game.crew                        // from RoomShell; the same as PGCrew.forRoom(snapshot.players). In seat order, and the same on every phone
   For a game saved before the crew existed, there are only names:
     const crew = PGCrew.forNames(game.names)
   The players of the game on this page, whichever way it was started. transport.js and room-shell.js fill it in, so a game only reads it:
     PGCrew.at(seat)                       // { name, animal, color }
     <pg-face i="2" mood="cheer"></pg-face>       // that player's face in the page's own markup, one line of text high (--pgf changes it); it follows PGCrew.at by itself. class="pg-gate": large and centred, for a pass-the-phone screen

   Drawing (who: anything with an animal and a color):
     PGCrew.svg(who, { size: 48, mood: "cheer" })               // markup for a page
     PGCrew.draw(ctx, who, x, y, r, { mood, angle, blink })     // a head on a canvas; r is the head's radius, so it can stand in for a blob or a driver
     PGCrew.ball(ctx, who, x, y, r, { angle })                  // a white ball with the face printed on it
     PGCrew.figure(ctx, who, x, feetY, height, { pose: "run", phase, mood })    // head, body and legs. pose: stand, run, jump. phase: 0-1 is one stride of two steps
     PGCrew.figureSvg(who, { size, pose, phase, mood })
     moods: calm, cheer, sweat, sulk, dizzy. behind: true shows the back of the head and body, for a runner going away from us

   Pictures are drawn in code from one list of shapes, so the page and the canvas always match. Checked in tools/test-crew.js (Node) and tools/crew-ui.js (browser). */
(function (root) {
  "use strict";
  const KEY = "party-games.crew.v1", LOBBY_NAME = "party-games.name", NAME_MAX = 12, CREW_MAX = 24;
  const ANIMALS = ["fox", "panda", "frog", "rabbit", "cat", "penguin", "dog", "owl", "pig", "lion", "duck", "elephant"];
  const MOODS = ["calm", "cheer", "sweat", "sulk", "dizzy"];
  const LABEL = { fox: "Fox", panda: "Panda", frog: "Frog", rabbit: "Rabbit", cat: "Cat", penguin: "Penguin", dog: "Dog", owl: "Owl", pig: "Pig", lion: "Lion", duck: "Duck", elephant: "Elephant" };
  const COLORS = [["#EE4F3C", "Red"], ["#3E9BF3", "Sky blue"], ["#F6C318", "Yellow"], ["#22A56C", "Green"], ["#8B57E8", "Violet"], ["#FF9430", "Orange"], ["#FF86A6", "Pink"], ["#16B4BA", "Teal"], ["#8CCB3F", "Lime"], ["#3C55CF", "Dark blue"], ["#DB4FBE", "Magenta"], ["#A56E48", "Brown"]].map(c => ({ hex: c[0], name: c[1] }));
  const HEX = COLORS.map(c => c.hex);
  /* what the dice in the editor can call someone: at most NAME_MAX letters, and none a computer player uses */
  const FUNNY = { en: ["Noodle", "Waffles", "Pickles", "Dumpling", "Turbo", "Bubbles", "Pudding", "Zigzag", "Nacho", "Sprout", "Wobble", "Crumpet", "Gizmo", "Tofu", "Jellybean", "Sir Beans", "Captain Jam", "Dr. Splash", "Miss Sparkle", "Big Cheese"],
    zh: ["小笼包", "泡芙", "麻薯", "汤圆", "果冻", "豆豆", "闪电侠", "大西瓜", "小火箭", "棉花糖", "毛毛球", "开心果", "爆米花", "小馄饨", "芝士王", "蹦蹦", "糖葫芦", "呼噜噜", "机灵鬼", "瞌睡虫"] };

  /* ================================================================ drawing ================================================================
     A head is a list of shapes in a box from -60 to 60, the face about 40 from the middle: { d: path, f: fill, s: stroke, w: stroke width }. */
  const mix = (hex, to, k) => { const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16), f = s => Math.round((a >> s & 255) + ((b >> s & 255) - (a >> s & 255)) * k); return "#" + ((1 << 24) + (f(16) << 16) + (f(8) << 8) + f(0)).toString(16).slice(1); };
  const n1 = x => Math.round(x * 10) / 10;
  const oval = (x, y, rx, ry, rot) => { ry = ry == null ? rx : ry; const a = (rot || 0) * Math.PI / 180, dx = n1(Math.cos(a) * rx), dy = n1(Math.sin(a) * rx); return `M${n1(x - dx)} ${n1(y - dy)}a${rx} ${ry} ${rot || 0} 1 0 ${n1(2 * dx)} ${n1(2 * dy)}a${rx} ${ry} ${rot || 0} 1 0 ${n1(-2 * dx)} ${n1(-2 * dy)}z`; };
  const CREAM = "#FFF7EA", INK = "#2B2033", BEAK = "#FFA62B", BEAK_D = "#D97A12", ROSE = "#F58C8C";
  const both = fn => [fn(-1), fn(1)];
  const HEADS = {
    /* back: what stands behind the head; skull: the head itself; on: markings; eye: [x, y, size]; mouth: [x, y, width] or a beak */
    fox: c => ({ back: both(s => ({ d: `M${s * 41} -8L${s * 43} -50Q${s * 42} -56 ${s * 36} -52L${s * 8} -28z`, f: c.main })).concat(both(s => ({ d: `M${s * 36} -20L${s * 38} -43L${s * 20} -28z`, f: c.deep }))),
      skull: "M-43 -4C-43 -26 -22 -35 0 -35C22 -35 43 -26 43 -4C43 16 16 45 0 45C-16 45 -43 16 -43 -4z", on: [{ d: "M-42.5 2C-26 0 -11 9 0 21C11 9 26 0 42.5 2C38 24 15 45 0 45C-15 45 -38 24 -42.5 2z", f: CREAM }, { d: oval(0, 24, 7, 5), f: INK }], eye: [18, -3, 5.2], mouth: [0, 33, 8] }),
    panda: c => ({ back: both(s => ({ d: oval(s * 31, -29, 14.5), f: c.dark })), skull: oval(0, 5, 43, 38), skin: CREAM, on: both(s => ({ d: oval(s * 18, 3, 11, 14.5, s * 28), f: c.dark })).concat([{ d: oval(0, 17, 6, 4.2), f: INK }]), eye: [16.5, 2, 5, "ring"], mouth: [0, 25, 9] }),
    frog: c => ({ back: [], skull: "M-10 -26C-12 -46 -38 -46 -39 -24C-47 -14 -48 0 -46 10C-42 34 -20 43 0 43C20 43 42 34 46 10C48 0 47 -14 39 -24C38 -46 12 -46 10 -26C4 -28 -4 -28 -10 -26z", on: [{ d: "M-41 23C-26 32 26 32 41 23C33 37 16 43 0 43C-16 43 -33 37 -41 23z", f: c.light }].concat(both(s => ({ d: oval(s * 24.5, -26, 10.5), f: "#FFFFFF" })), both(s => ({ d: oval(s * 5, -2, 1.8), f: c.deep })), both(s => ({ d: oval(s * 33, 9, 6, 4.2), f: ROSE, o: .75 }))), eye: [24.5, -26, 5.6], mouth: [0, 11, 21] }),
    rabbit: c => ({ back: both(s => ({ d: oval(s * 16, -33, 11.5, 26, s * 9), f: c.main })).concat(both(s => ({ d: oval(s * 16.5, -31, 5.4, 18, s * 9), f: c.pale }))), skull: oval(0, 13, 40, 33), on: [{ d: oval(0, 27, 17, 12), f: CREAM }, { d: "M-5 18.5Q0 15.5 5 18.5Q3 24 0 24Q-3 24 -5 18.5z", f: ROSE }], eye: [18, 9, 5.4], mouth: [0, 28, 7], teeth: true }),
    cat: c => ({ back: both(s => ({ d: `M${s * 42} 2L${s * 41} -41Q${s * 39} -47 ${s * 33} -43L${s * 9} -26z`, f: c.main })).concat(both(s => ({ d: `M${s * 36} -15L${s * 35} -34L${s * 20} -25z`, f: c.pale }))), skull: "M-45 6C-45 -20 -24 -31 0 -31C24 -31 45 -20 45 6C45 30 24 43 0 43C-24 43 -45 30 -45 6z",
      on: [{ d: "M-4 -30L0 -14L4 -30zM-17 -28L-10 -15L-8 -30zM17 -28L10 -15L8 -30z", f: c.dark }, { d: oval(0, 23, 16, 11), f: CREAM }, { d: "M-5 15.5H5L0 21z", f: INK }].concat(both(s => ({ d: `M${s * 26} 19L${s * 47} 14M${s * 26} 25L${s * 46} 28`, s: c.deep, w: 2.4 }))), eye: [19, 2, 5.6], mouth: [0, 24, 8] }),
    penguin: c => ({ back: [], skull: "M-42 8C-42 -20 -24 -39 0 -39C24 -39 42 -20 42 8C42 31 24 44 0 44C-24 44 -42 31 -42 8z", on: [{ d: "M-36 -11C-30 -29 -16 -39 0 -39C16 -39 30 -29 36 -11C22 -26 8 -25 0 -13C-8 -25 -22 -26 -36 -11z", f: c.dark }, { d: "M0 -12C-8 -26 -34 -20 -33 6C-32 28 -14 39 0 39C14 39 32 28 33 6C34 -20 8 -26 0 -12z", f: CREAM }].concat(both(s => ({ d: oval(s * 24, 17, 6, 4), f: ROSE, o: .7 }))), eye: [15, 2, 5.2], beak: [0, 13, 11, 8] }),
    dog: c => ({ back: [], skull: "M-39 0C-39 -24 -20 -34 0 -34C20 -34 39 -24 39 0C39 30 20 43 0 43C-20 43 -39 30 -39 0z", on: [{ d: oval(16, -1, 14, 16, 12), f: c.light }, { d: "M0 -10C-9 6 -23 10 -21 25C-19 38 -8 41 0 41C8 41 19 38 21 25C23 10 9 6 0 -10z", f: CREAM }, { d: oval(0, 16, 8, 5.8), f: INK }], front: both(s => ({ d: `M${s * 21} -31C${s * 37} -39 ${s * 53} -25 ${s * 54} -4C${s * 55} 13 ${s * 49} 26 ${s * 41} 25C${s * 32} 23 ${s * 35} 6 ${s * 33} -8C${s * 32} -19 ${s * 27} -25 ${s * 21} -31z`, f: c.dark })), eye: [16, -1, 5.4], mouth: [0, 27, 10], tongue: true }),
    owl: c => ({ back: both(s => ({ d: `M${s * 36} -4L${s * 41} -46Q${s * 26} -44 ${s * 10} -30z`, f: c.main })), skull: "M-42 4C-42 -22 -24 -33 0 -33C24 -33 42 -22 42 4C42 30 24 44 0 44C-24 44 -42 30 -42 4z", on: [{ d: "M-12 32q4 6 8 0q4 6 8 0q4 6 8 0M-4 38.5q4 5 8 0", s: c.dark, w: 2.6 }].concat(both(s => ({ d: oval(s * 18, 0, 18.5), f: c.pale })), both(s => ({ d: oval(s * 18, 0, 12.5), f: "#FFFFFF" }))), eye: [17, 0, 7], beak: [0, 14, 6, 10] }),
    pig: c => ({ back: [], skull: oval(0, 6, 44, 37), on: both(s => ({ d: oval(s * 32, 15, 6.5, 4.5), f: ROSE, o: .6 })).concat([{ d: oval(0, 14, 17, 12), f: c.pale }], both(s => ({ d: oval(s * 6, 14, 2.9, 4.6), f: c.deep }))), front: both(s => ({ d: `M${s * 14} -29C${s * 22} -44 ${s * 38} -50 ${s * 44} -44C${s * 48} -34 ${s * 45} -18 ${s * 35} -12C${s * 30} -20 ${s * 23} -26 ${s * 14} -29z`, f: c.dark })), eye: [19, -4, 5.2], mouth: [0, 30, 9] }),
    lion: c => ({ back: [{ d: Array.from({ length: 12 }, (_, i) => oval(Math.cos(i * Math.PI / 6) * 39, 3 + Math.sin(i * Math.PI / 6) * 37, 14)).join("") + oval(0, 3, 42), f: c.dark }], skull: oval(0, 6, 34, 31), skin: "light", on: both(s => ({ d: oval(s * 25, -21, 8), f: c.light })).concat([{ d: oval(0, 24, 15, 10), f: CREAM }, { d: "M-7 13.5H7Q5 21 0 21.5Q-5 21 -7 13.5z", f: INK }]), eye: [14.5, 2, 5.2], mouth: [0, 24, 8] }),
    duck: c => ({ back: [{ d: "M-2 -30C-16 -40 -12 -54 -2 -52C-4 -46 2 -46 4 -52C14 -50 14 -38 4 -30z", f: c.main }], skull: oval(0, 4, 40, 39), on: both(s => ({ d: oval(s * 28, 14, 6, 4.2), f: ROSE, o: .7 })), eye: [16.5, -5, 5.6], beak: [0, 14, 22, 11] }),
    elephant: c => ({ back: both(s => ({ d: `M${s * 24} -26C${s * 44} -42 ${s * 59} -22 ${s * 58} 4C${s * 57} 26 ${s * 40} 34 ${s * 26} 20z`, f: c.main })).concat(both(s => ({ d: `M${s * 30} -19C${s * 43} -30 ${s * 52} -15 ${s * 51} 4C${s * 50} 19 ${s * 40} 24 ${s * 30} 14z`, f: c.pale }))), skull: "M-34 -4C-34 -26 -18 -36 0 -36C18 -36 34 -26 34 -4C34 14 24 24 14 26H-14C-24 24 -34 14 -34 -4z",
      on: both(s => ({ d: `M${s * 11} 21Q${s * 13} 33 ${s * 21} 32Q${s * 22} 25 ${s * 19} 19z`, f: CREAM })), nose: { calm: "M-9 6C-11 20 -10 34 -6 42C-2 51 14 52 17 42C18 37 11 35 9 39C6 41 6 34 7 26C8 18 9 12 9 6z", cheer: "M-9 6C-12 26 -4 40 12 40C28 40 34 26 32 14C31 8 22 9 23 15C24 24 19 28 14 27C8 26 9 16 9 6z" }, eye: [17, -3, 5] })
  };
  const shapesMemo = new Map();
  function headShapes(who, o) {
    o = o || {}; const color = /^#[0-9a-f]{6}$/i.test(who.color) ? who.color : HEX[0], animal = HEADS[who.animal] ? who.animal : ANIMALS[0], mood = MOODS.includes(o.mood) ? o.mood : "calm", blink = !!o.blink && (mood === "calm" || mood === "sweat"), line = o.outline !== false, behind = !!o.behind, key = animal + color + mood + blink + line + behind;
    const memo = shapesMemo.get(key); if (memo) return memo;
    const c = { main: color, light: mix(color, "#FFFFFF", .3), pale: mix(color, "#FFFFFF", .62), dark: mix(color, "#1B1030", .3), deep: mix(color, "#1B1030", .62) }, H = HEADS[animal](c), out = [], edge = mix(color, "#1B1030", .72);
    const skull = { d: H.skull, f: H.skin === "light" ? c.light : H.skin || c.main }, fronts = H.front || [];
    if (behind) {                                                           // running away from us: ears and the back of the head, no face
      const ears = H.back.filter(s => s.f !== c.pale && s.f !== c.deep).concat(fronts.filter(s => s.f === c.main || s.f === c.dark)), nape = animal === "lion" ? [] : animal === "elephant" ? [skull, { d: oval(0, 12, 29, 32), f: c.main }] : [skull];
      if (line) ears.concat(nape).forEach(s => out.push({ d: s.d, f: edge, s: edge, w: 7 })); out.push(...ears, ...nape);
      if (shapesMemo.size > 400) shapesMemo.clear(); shapesMemo.set(key, out); return out;
    }
    if (line) [...H.back, skull, ...fronts].forEach(s => { if (s.f) out.push({ d: s.d, f: edge, s: edge, w: 7 }); });           // the dark edge first, so it only shows round the outside
    out.push(...H.back, skull, ...H.on, ...fronts);
    const [ex, ey, er, ring] = H.eye, eyes = [];
    if (ring && mood !== "cheer" && !blink) both(s => eyes.push({ d: oval(s * ex, ey, er + 2.4), f: "#FFFFFF" }));
    const pale = ring ? "#FFFFFF" : INK, arc = (s, up) => `M${n1(s * ex - er * 1.15)} ${ey + (up ? 2.5 : -1)}Q${s * ex} ${n1(ey + (up ? -er * 1.5 : er * .9))} ${n1(s * ex + er * 1.15)} ${ey + (up ? 2.5 : -1)}`;
    if (mood === "cheer") both(s => eyes.push({ d: arc(s, true), s: pale, w: 4 }));
    else if (blink) both(s => eyes.push({ d: arc(s, false), s: pale, w: 3.6 }));
    else if (mood === "dizzy") both(s => eyes.push({ d: `M${n1(s * ex - er)} ${n1(ey - er)}L${n1(s * ex + er)} ${n1(ey + er)}M${n1(s * ex + er)} ${n1(ey - er)}L${n1(s * ex - er)} ${n1(ey + er)}`, s: INK, w: 3.8 }));
    else {
      const k = mood === "sweat" ? .68 : 1; if (mood === "sweat" && !ring) both(s => eyes.push({ d: oval(s * ex, ey, er + 2.6), f: "#FFFFFF" }));
      both(s => eyes.push({ d: oval(s * ex, ey, n1(er * k), n1(er * k * (mood === "sulk" ? .8 : 1.12))), f: INK })); if (mood !== "sulk") both(s => eyes.push({ d: oval(n1(s * ex + er * .3), n1(ey - er * .38), n1(er * k * .34)), f: "#FFFFFF" }));
      const by = n1(ey - er - 5); if (mood === "sulk") both(s => eyes.push({ d: `M${s * (ex + 8)} ${n1(by - 2)}L${s * (ex - 7)} ${n1(by + 4)}`, s: INK, w: 4 })); if (mood === "sweat") both(s => eyes.push({ d: `M${s * (ex + 7)} ${n1(by + 1)}L${s * (ex - 6)} ${n1(by - 4)}`, s: INK, w: 3.2 }));
    }
    out.push(...eyes);
    if (H.nose) out.push({ d: H.nose[mood === "cheer" ? "cheer" : "calm"], f: c.main, s: c.dark, w: 2.4 });
    if (H.beak) {
      const [x, y, w, h] = H.beak, open = mood === "cheer" ? h * 1.1 : mood === "dizzy" || mood === "sweat" ? h * .45 : 0;
      if (open) out.push({ d: `M${x - w * .8} ${y}Q${x} ${n1(y + h + open * 1.9)} ${x + w * .8} ${y}z`, f: BEAK_D }, { d: `M${n1(x - w * .5)} ${n1(y + h * .5)}Q${x} ${n1(y + h + open * 1.1)} ${n1(x + w * .5)} ${n1(y + h * .5)}z`, f: "#8E2F3C" });
      const sad = mood === "sulk" ? 2.5 : 0; out.push({ d: `M${x - w} ${n1(y + sad)}Q${n1(x - w * .55)} ${n1(y - h)} ${x} ${n1(y - h)}Q${n1(x + w * .55)} ${n1(y - h)} ${x + w} ${n1(y + sad)}Q${x} ${n1(y + h * 1.25 - sad)} ${x - w} ${n1(y + sad)}z`, f: BEAK }, { d: `M${n1(x - w * .25)} ${n1(y - h * .42)}v.1M${n1(x + w * .25)} ${n1(y - h * .42)}v.1`, s: BEAK_D, w: 2.4 });
    }
    if (H.mouth) {
      const [x, y, w] = H.mouth;
      if (mood === "cheer") { const h = Math.min(w * 1.35, 42 - y + 3, 13); out.push({ d: `M${x - w} ${y}Q${x} ${n1(y + 2.5)} ${x + w} ${y}Q${n1(x + w * .8)} ${n1(y + h)} ${x} ${n1(y + h)}Q${n1(x - w * .8)} ${n1(y + h)} ${x - w} ${y}z`, f: "#7E2738", s: INK, w: 1.6 }, { d: oval(x, n1(y + h * .72), n1(w * .5), n1(h * .24)), f: ROSE }); }
      else if (mood === "dizzy") out.push({ d: oval(x, y + 3, 4, 4.6), f: "#7E2738" });
      else { const q = mood === "sulk" ? [y + 5, -7] : mood === "sweat" ? null : [y, w * .8]; out.push({ d: q ? `M${x - w} ${n1(q[0])}Q${x} ${n1(q[0] + q[1])} ${x + w} ${n1(q[0])}` : `M${x - w} ${y + 3}q${n1(w / 3)} -5 ${n1(w * 2 / 3)} 0t${n1(w * 2 / 3)} 0t${n1(w * 2 / 3)} 0`, s: INK, w: 3 }); }
      if (H.teeth && mood === "calm") out.push({ d: `M-3.5 ${y + 3}h7v5q-3.5 2 -7 0z`, f: "#FFFFFF", s: INK, w: 1.4 });
      if (H.tongue && mood === "calm") out.push({ d: `M-3 ${y + 4}h9v5a4.500 4.5 0 0 1 -9 0z`, f: ROSE });
    }
    if (mood === "sweat") out.push({ d: "M39 -34C45 -25 48 -21 48 -16A8 8 0 0 1 32 -16C32 -21 35 -26 39 -34z", f: "#7FD3FF", s: "#2E86C1", w: 2.2 });
    if (shapesMemo.size > 400) shapesMemo.clear(); shapesMemo.set(key, out); return out;
  }
  /* the body under the head, feet at y = 112 */
  function bodyShapes(who, o) {
    const c = /^#[0-9a-f]{6}$/i.test(who.color) ? who.color : HEX[0], edge = mix(c, "#1B1030", .72), limb = mix(c, "#1B1030", .3), pose = o.pose || "stand", p = (o.phase || 0) * Math.PI * 2, out = [], legs = [], arms = [];
    both(s => {
      let fx = s * 11, fy = 108, hx = s * 31, hy = 74;
      if (pose === "run") { const q = p + (s > 0 ? Math.PI : 0); fx = s * 5 + Math.sin(q) * 23; fy = 108 - Math.max(0, Math.cos(q)) * 19; hx = s * 19 - Math.sin(q) * 21; hy = 68 - Math.abs(Math.sin(q)) * 5; }
      if (pose === "jump") { fx = s * 19; fy = s > 0 ? 95 : 102; hx = s * 34; hy = 42; }
      legs.push(`M${s * 9} 84Q${n1((s * 9 + fx) / 2 + (pose === "run" ? 5 : 0))} ${n1((84 + fy) / 2)} ${n1(fx)} ${n1(fy)}h${pose === "run" ? 6 : s * 3}`); arms.push(`M${s * 17} 54Q${n1((s * 21 + hx) / 2 + s * 4)} 64 ${n1(hx)} ${n1(hy)}`);
    });
    const body = "M-20 44C-26 60 -24 88 -14 91H14C24 88 26 60 20 44z", all = legs.concat(arms).join("");
    out.push({ d: all, s: edge, w: 16 }, { d: body, f: edge, s: edge, w: 7 }, { d: legs.join(""), s: limb, w: 10 }, { d: body, f: c }, ...(o.behind ? [] : [{ d: oval(0, 73, 13, 15), f: mix(c, "#FFFFFF", .62) }]), { d: arms.join(""), s: limb, w: 10 }); return out;
  }
  const toSvg = list => list.map(s => `<path d="${s.d}" fill="${s.f || "none"}"${s.s ? ` stroke="${s.s}" stroke-width="${s.w}" stroke-linecap="round" stroke-linejoin="round"` : ""}${s.o ? ` opacity="${s.o}"` : ""}/>`).join("");
  const escA = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const wrap = (box, w, h, o, inner) => `<svg class="pgc-svg" width="${w}" height="${h}" viewBox="${box}" ${o.title ? `role="img" aria-label="${escA(o.title)}"` : 'aria-hidden="true"'}>${inner}</svg>`;
  function svg(who, o) { o = o || {}; const z = o.size || 48; return wrap("-62 -62 124 124", z, z, o, toSvg(headShapes(who, o))); }
  function figureSvg(who, o) { o = o || {}; const z = o.size || 96; return wrap("-62 -62 124 180", n1(z * 124 / 180), z, o, toSvg(bodyShapes(who, o)) + toSvg(headShapes(who, o))); }
  const paths = new Map();
  function paint(ctx, list) {
    list.forEach(s => { let p = paths.get(s.d); if (!p) { if (paths.size > 3000) paths.clear(); p = new root.Path2D(s.d); paths.set(s.d, p); } const a = ctx.globalAlpha; if (s.o) ctx.globalAlpha = a * s.o; if (s.f) { ctx.fillStyle = s.f; ctx.fill(p); } if (s.s) { ctx.strokeStyle = s.s; ctx.lineWidth = s.w; ctx.lineCap = ctx.lineJoin = "round"; ctx.stroke(p); } ctx.globalAlpha = a; });
  }
  function draw(ctx, who, x, y, r, o) { o = o || {}; const k = r / 42; ctx.save(); ctx.translate(x, y); if (o.angle) ctx.rotate(o.angle); ctx.scale(k * (o.stretch || 1), k / (o.stretch || 1)); ctx.setLineDash([]); paint(ctx, headShapes(who, o)); ctx.restore(); }
  function ball(ctx, who, x, y, r, o) {
    o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(r / 50, r / 50); ctx.setLineDash([]); ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = who.color; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, 45.5, 0, 7); ctx.fill(); ctx.stroke();
    if (o.angle) ctx.rotate(o.angle); ctx.scale(.62, .62); paint(ctx, headShapes(who, { mood: o.mood, outline: false })); ctx.restore();
  }
  function figure(ctx, who, x, y, h, o) { o = o || {}; const k = h / 172, bob = o.pose === "run" ? Math.abs(Math.cos((o.phase || 0) * Math.PI * 2)) * 4 : 0; ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -k : k, k); ctx.translate(0, -114 - bob); if (o.pose === "run") ctx.rotate(.05); ctx.setLineDash([]); paint(ctx, bodyShapes(who, o)); paint(ctx, headShapes(who, o)); ctx.restore(); }

  /* ================================================================ who is saved on this phone ================================================================ */
  const tidy = s => [...String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, "").replace(/\s+/g, " ").trim()].slice(0, NAME_MAX).join("").trim();
  const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
  const free = (all, used, start) => { for (let i = 0; i < all.length; i++) { const x = all[((start || 0) + i) % all.length]; if (!used.includes(x)) return x; } return all[(start || 0) % all.length]; };
  /* No two players share a colour or a name in one game: later ones move to a free colour, or get a number. Nothing saved changes. */
  function cast(list) {
    const cols = [], names = []; return list.map(m => {
      const color = cols.includes(m.color) ? free(HEX, cols.concat(list.map(x => x.color)), 0) : m.color, c2 = cols.includes(color) ? free(HEX, cols, 0) : color; cols.push(c2);
      let name = m.name, k = 2; while (names.includes(name.toLowerCase())) { const end = " " + k++; name = [...m.name].slice(0, NAME_MAX - end.length).join("").trim() + end; } names.push(name.toLowerCase()); return { id: m.id, name, animal: m.animal, color: c2 };
    });
  }
  /* Animals and colours from names and seats only, so every phone in a room works out the same ones. */
  function forNames(names) { const an = []; return names.map((n, i) => { const animal = free(ANIMALS, an.length % ANIMALS.length ? an.slice(an.length - an.length % ANIMALS.length) : [], hash(tidy(n).toLowerCase()) % ANIMALS.length); an.push(animal); return { id: null, name: n, animal, color: HEX[i % HEX.length] }; }); }

  const goodLook = l => !!l && ANIMALS.includes(l.animal) && HEX.includes(l.color);
  /* The people in a room: players is snapshot.players, where look is what each chose on their own phone, or null (a computer, or an older page).
     The first seat to have chosen a colour keeps it; the rest are filled in the same way on every phone. */
  function forRoom(players) {
    const cols = [], an = players.map(p => (goodLook(p.look) ? p.look.animal : null)), c = players.map(p => { const x = goodLook(p.look) && !cols.includes(p.look.color) ? p.look.color : null; if (x) cols.push(x); return x; });
    return players.map((p, i) => { if (!an[i]) an[i] = free(ANIMALS, an.filter(Boolean), hash(tidy(p.name).toLowerCase()) % ANIMALS.length); if (!c[i]) { c[i] = free(HEX, cols, i); cols.push(c[i]); } return { id: null, name: p.name, animal: an[i], color: c[i] }; });
  }

  function make(env) {
    env = env || {}; const st = env.storage || null, T = env.t || (s => s), subs = new Set(); let list = [], last = [], mine = null;
    const ok = m => m && typeof m === "object" && typeof m.id === "string" && /^[a-z0-9]{1,16}$/.test(m.id) && tidy(m.name) && ANIMALS.includes(m.animal) && HEX.includes(m.color);
    function read() {
      let j = null; try { j = JSON.parse(st.getItem(KEY) || "null"); } catch (e) {}
      if (!j || !Array.isArray(j.list)) { list = []; last = []; mine = null; let n = ""; try { n = tidy(st.getItem(LOBBY_NAME)); } catch (e) {} if (!j && n) list = [{ id: "me", name: n, animal: ANIMALS[hash(n.toLowerCase()) % ANIMALS.length], color: HEX[hash(n.toLowerCase() + "*") % HEX.length] }]; if (list.length) mine = "me"; return; }   // the name already typed in the lobby is the first of the crew
      const seen = new Set(); list = j.list.filter(m => ok(m) && !seen.has(m.id) && seen.add(m.id)).slice(0, CREW_MAX).map(m => ({ id: m.id, name: tidy(m.name), animal: m.animal, color: m.color })); last = (Array.isArray(j.last) ? j.last : []).filter((x, i, a) => seen.has(x) && a.indexOf(x) === i); mine = seen.has(j.mine) ? j.mine : seen.has("me") ? "me" : null;
    }
    const write = () => { try { st.setItem(KEY, JSON.stringify({ list, last, mine })); } catch (e) {} subs.forEach(f => { try { f(); } catch (e) { console.error(e); } }); };
    read();
    const api = {
      list: () => list.map(m => Object.assign({}, m)), get: id => { const m = list.find(x => x.id === id); return m ? Object.assign({}, m) : null; },
      get full() { return list.length >= CREW_MAX; },
      suggest() { return { animal: free(ANIMALS, list.map(m => m.animal), list.length), color: free(HEX, list.map(m => m.color), list.length) }; },
      add(m) {
        if (api.full) return null; m = Object.assign(api.suggest(), m || {}); if (!ANIMALS.includes(m.animal)) m.animal = api.suggest().animal; if (!HEX.includes(m.color)) m.color = api.suggest().color;
        let id; do { id = Math.floor(Math.random() * 2176782336).toString(36); } while (list.some(x => x.id === id));
        const it = { id, name: tidy(m.name) || api.spareName(m.animal), animal: m.animal, color: m.color }; list.push(it); write(); return Object.assign({}, it);
      },
      spareName(animal, not) { const base = T(LABEL[animal]), used = list.filter(m => m.id !== not).map(m => m.name.toLowerCase()); let n = base, k = 2; while (used.includes(n.toLowerCase())) n = base + " " + k++; return n; },
      update(id, p) { const m = list.find(x => x.id === id); if (!m) return; if (p.name != null) m.name = tidy(p.name) || api.spareName(p.animal || m.animal, id); if (ANIMALS.includes(p.animal)) m.animal = p.animal; if (HEX.includes(p.color)) m.color = p.color; write(); },
      remove(id) { list = list.filter(x => x.id !== id); last = last.filter(x => x !== id); if (mine === id) mine = null; write(); },
      mine: () => (mine ? api.get(mine) : null), setMine(id) { if (list.some(m => m.id === id) && mine !== id) { mine = id; write(); } },      // whose phone this is: the one who sits down in a room
      last: () => last.slice(), setLast(ids) { const n = ids.filter(i => list.some(m => m.id === i)); if (n.join() !== last.join()) { last = n; write(); } },
      onChange(f) { subs.add(f); return () => subs.delete(f); }, reload() { read(); subs.forEach(f => f()); }
    };
    return api;
  }
  const pure = { FUNNY, ANIMALS, COLORS, MOODS, LABEL, NAME_MAX, CREW_MAX, KEY, svg, figureSvg, draw, ball, figure, cast, forNames, forRoom, goodLook, tidy, make, _shapes: headShapes, _body: bodyShapes };
  const ZH = { "Fox": "狐狸", "Panda": "熊猫", "Frog": "青蛙", "Rabbit": "兔子", "Cat": "小猫", "Penguin": "企鹅", "Dog": "小狗", "Owl": "猫头鹰", "Pig": "小猪", "Lion": "狮子", "Duck": "小鸭", "Elephant": "大象",
    "Red": "红色", "Sky blue": "天蓝", "Yellow": "黄色", "Green": "绿色", "Violet": "紫色", "Orange": "橙色", "Pink": "粉色", "Teal": "青色", "Lime": "黄绿", "Dark blue": "深蓝", "Magenta": "洋红", "Brown": "棕色",
    "Who is playing?": "谁来玩？", "Random animal and name": "随机动物和名字", "Saved on this phone": "这部手机上存过的人", "Add": "添加", "Edit": "编辑", "Done": "完成", "Add each person who is playing.": "把每位玩家都加进来。", "Tap everyone who is playing, in turn order.": "按出场顺序点选玩家。", "Pick {n} more.": "还要再选 {n} 位。", "{n} playing. Turns go in the order shown.": "{n} 人参加，按编号顺序轮流。", "This game takes up to {n} players.": "这个游戏最多 {n} 位玩家。", "Tap someone to change them.": "点选要修改的玩家。",
    "Player {n}": "玩家 {n}", "Players": "玩家人数", "One player fewer": "减少一位玩家", "One more player": "增加一位玩家", "Name player {n}": "给第 {n} 位玩家起名", "Tap a face to name a player.": "点头像给玩家起名。", "Turns go in the order shown.": "按编号顺序轮流。",
    "New player": "新玩家", "Change {name}": "修改 {name}", "Name": "名字", "Animal": "动物", "Colour": "颜色", "Save": "保存", "Cancel": "取消", "Remove {name}": "移除 {name}", "{name}, player {n}": "{name}，第 {n} 位", "Choose your character": "选择你的角色", "Change": "更换" };
  pure.zh = ZH;
  if (typeof document === "undefined") { if (typeof module !== "undefined" && module.exports) module.exports = pure; return; }

  /* ================================================================ on a page ================================================================ */
  const T = (s, v) => root.PGLang ? root.PGLang.t(s, v) : String(s).replace(/\{([a-zA-Z]+)\}/g, (m, k) => (v && k in v ? v[k] : m));
  if (root.PGLang && root.PGLang.add) root.PGLang.add(ZH);
  let store = null; try { store = root.localStorage; } catch (e) {}
  const mem = {}; const me = make({ storage: store || { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } }, t: T }), esc = escA;
  root.addEventListener("storage", e => { if (e.key === KEY) me.reload(); });

  /* The picker takes the game's own font and text colour. A game can also set --pgc-accent, --pgc-on-accent and --pgc-tile on it. */
  const CSS = `.pgc{--a:var(--pgc-accent,currentColor);font:inherit;color:inherit}.pgc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px;padding-top:7px}
.pgc button{font:inherit;color:inherit;cursor:pointer;margin:0;box-shadow:none;text-shadow:none;transform:none;clip-path:none;letter-spacing:inherit;text-transform:inherit;-webkit-tap-highlight-color:transparent}.pgc-face{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;min-height:88px;padding:8px 4px 7px;border:2px solid transparent;border-radius:16px;background:var(--pgc-tile,transparent)}
.pgc-face .pgc-svg{width:54px;height:54px;opacity:.5;filter:saturate(.35);transition:transform .16s,opacity .16s,filter .16s}.pgc-face[aria-pressed=true]{border-color:var(--a)}.pgc-face[aria-pressed=true] .pgc-svg,.pgc-editing .pgc-face .pgc-svg{opacity:1;filter:none}.pgc-face[aria-pressed=true] .pgc-svg{transform:scale(1.08)}
.pgc-face span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:1.25}.pgc-face[aria-pressed=true] span{font-weight:700}.pgc-face b{position:absolute;top:-7px;right:-5px;min-width:24px;height:24px;padding:0 5px;border-radius:12px;display:grid;place-items:center;font-size:14px;line-height:1;background:var(--pc);color:var(--pi);box-shadow:0 0 0 2px #fff}
.pgc-add{border:2px dashed currentColor;opacity:.85}.pgc-add i{display:grid;place-items:center;width:54px;height:54px;font-style:normal;font-size:34px;line-height:1;font-weight:400}.pgc-foot{display:flex;align-items:center;gap:10px;min-height:44px;margin-top:4px}.pgc-foot p{flex:1;margin:0;font-size:14px;line-height:1.35}.pgc-foot button{min-height:44px;min-width:44px;padding:0 6px;border:0;background:none;text-decoration:underline;text-underline-offset:3px;font-size:14px}
.pgc-saved{margin-top:6px}.pgc-saved p{margin:0;font-size:13px;opacity:.8}.pgc-row{display:flex;gap:4px;overflow-x:auto;padding:4px 0 2px;scrollbar-width:thin}.pgc-row .pgc-face{flex:none;width:64px;min-height:72px;padding:4px 2px}.pgc-row .pgc-face .pgc-svg{width:40px;height:40px;opacity:.8;filter:none}
.pgc-guest{border-style:dashed}.pgc-step{display:flex;align-items:center;flex:none}.pgc-step output{min-width:26px;text-align:center;font-weight:700;font-size:18px}.pgc-foot .pgc-step button{width:44px;height:44px;padding:0;border:2px solid var(--a);border-radius:50%;text-decoration:none;font-size:22px;line-height:1}.pgc-foot .pgc-step button:disabled{opacity:.35;cursor:default}
pg-face{display:inline-block;width:var(--pgf,1.7em);height:var(--pgf,1.7em);vertical-align:-.5em;margin-right:.3em;flex:none;line-height:0}pg-face.pg-gate{display:block;width:76px;height:76px;margin:0 auto 8px}pg-face .pgc-svg{width:100%;height:100%;display:block}
.pgc button:focus-visible,.pgc-ed :focus-visible{outline:3px solid #2F7DF6;outline-offset:2px}
.pgc-ed{--tint:#fff;--side:18px;width:min(100%,420px);max-width:none;max-height:none;margin:auto auto 0;padding:74px 0 0;border:0;background:none;color:#2B2033;font:500 16px/1.35 inherit;font-family:inherit;overflow:visible}.pgc-ed::backdrop{background:rgba(24,14,38,.55)}
.pgc-ed form{position:relative;margin:0;padding:52px var(--side) calc(16px + env(safe-area-inset-bottom));background:var(--tint);border-radius:26px 26px 0 0;max-height:calc(100dvh - 84px);overflow:auto;display:grid;gap:14px}.pgc-peek{position:absolute;left:0;right:0;top:4px;z-index:1;height:120px;display:flex;justify-content:center;pointer-events:none}
.pgc-ed h2{margin:0;font:inherit;font-weight:700;font-size:20px;text-align:center}.pgc-ed label{display:grid;gap:5px;font-weight:600}.pgc-name{display:flex;align-items:flex-end;gap:8px}.pgc-name[hidden]{display:none}.pgc-name label{flex:1;min-width:0}.pgc-dice{flex:none;width:52px;height:48px;display:grid;place-items:center;border:2px solid rgba(43,32,51,.35);border-radius:14px;background:#fff}.pgc-ed input{font:inherit;font-size:18px;min-height:48px;padding:0 14px;border:2px solid rgba(43,32,51,.35);border-radius:14px;background:#fff;color:#2B2033;width:100%;box-sizing:border-box}
.pgc-ed fieldset{border:0;margin:0;padding:0;min-width:0}.pgc-ed legend{padding:0;margin-bottom:5px;font-weight:600}.pgc-opts{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.pgc-ed button{font:inherit;color:inherit;cursor:pointer}
.pgc-opts button{aspect-ratio:1;min-width:0;min-height:44px;width:100%;padding:2px;display:grid;place-items:center;border:3px solid transparent;border-radius:14px;background:rgba(255,255,255,.6)}.pgc-opts button .pgc-svg{width:100%;height:100%}.pgc-opts button[aria-pressed=true]{border-color:#2B2033;background:#fff}.pgc-sw i{display:block;width:100%;height:100%;border-radius:9px;background:var(--c)}
.pgc-act{display:flex;gap:10px;position:sticky;bottom:calc(-16px - env(safe-area-inset-bottom));margin:0 calc(-1*var(--side));padding:6px var(--side) 10px;background:var(--tint)}.pgc-act button{flex:1;min-height:52px;border-radius:16px;border:2px solid #2B2033;background:transparent;font-weight:700}.pgc-act .pgc-save{background:#2B2033;color:#fff}.pgc-ed .pgc-rm{border:0;background:none;min-height:44px;color:#A3182B;font-weight:600;text-decoration:underline;text-underline-offset:3px;justify-self:center;padding:0 12px}
@media (prefers-reduced-motion:no-preference){.pgc-ed[open]{animation:pgc-up .24s cubic-bezier(.2,.9,.3,1.1)}.pgc-hop{animation:pgc-hop .34s cubic-bezier(.3,1.6,.5,1)}}@keyframes pgc-up{from{transform:translateY(40%)}}@keyframes pgc-hop{0%{transform:translateY(16px) scale(.92,1.05)}60%{transform:translateY(-7px)}100%{transform:none}}
@media (max-width:359px){.pgc-opts{gap:4px}.pgc-ed{--side:14px}}
@media (max-height:640px){.pgc-ed form{gap:9px;padding-top:44px}.pgc-opts button{aspect-ratio:auto;height:44px}}`;
  function css() { if (document.getElementById("pgc-css")) return; const s = document.createElement("style"); s.id = "pgc-css"; s.textContent = CSS; document.head.appendChild(s); }
  const ink = hex => { const n = parseInt(hex.slice(1), 16); return (.299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255)) > 150 ? "#2B2033" : "#FFFFFF"; };

  /* The editor: a sheet with the animal looking over its top edge. id null: someone new. done(member) after Save, done(null) after Remove or Cancel.
     o.name: a name to begin with. o.lookOnly: no name box and no Remove (in a room, where the name is settled) */
  function edit(id, done, o) {
    o = o || {};
    css(); const was = id && me.get(id), d = Object.assign({ name: "" }, was || Object.assign(me.suggest(), { name: tidy(o.name) })), dl = document.createElement("dialog"); dl.className = "pgc-ed"; let result = null;
    const pickBtns = (kind, all, inner, name) => `<div class="pgc-opts pgc-${kind}">${all.map(x => `<button type="button" data-${kind}="${x}" aria-label="${esc(name(x))}">${inner(x)}</button>`).join("")}</div>`;
    dl.innerHTML = `<div class="pgc-peek"></div><form method="dialog" novalidate><h2>${esc(was ? T("Change {name}", { name: was.name }) : T("New player"))}</h2>
<div class="pgc-name"${o.lookOnly ? " hidden" : ""}><label>${esc(T("Name"))}<input name="n" maxlength="${NAME_MAX}" autocomplete="off" enterkeyhint="done" value="${esc(d.name)}"></label><button type="button" class="pgc-dice" aria-label="${esc(T("Random animal and name"))}" title="${esc(T("Random animal and name"))}"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor"><circle cx="8" cy="8" r="1.6"/><circle cx="16" cy="8" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="8" cy="16" r="1.6"/><circle cx="16" cy="16" r="1.6"/></g></svg></button></div>
<fieldset><legend>${esc(T("Animal"))}</legend>${pickBtns("an", ANIMALS, () => "", x => T(LABEL[x]))}</fieldset><fieldset><legend>${esc(T("Colour"))}</legend>${pickBtns("sw", HEX, x => `<i style="--c:${x}"></i>`, x => T(COLORS[HEX.indexOf(x)].name))}</fieldset>
<div class="pgc-act"><button type="button" class="pgc-no">${esc(T("Cancel"))}</button><button type="submit" class="pgc-save">${esc(T("Save"))}</button></div>${was && !o.lookOnly ? `<button type="button" class="pgc-rm">${esc(T("Remove {name}", { name: was.name }))}</button>` : ""}</form>`;
    const h2 = dl.querySelector("h2"); h2.id = "pgc-h"; dl.setAttribute("aria-labelledby", "pgc-h"); const inp = dl.querySelector("input"), peek = dl.querySelector(".pgc-peek");
    const paintEd = hop => { dl.style.setProperty("--tint", mix(d.color, "#FFFFFF", .8)); peek.innerHTML = svg(d, { size: 120, mood: hop ? "cheer" : "calm" }); if (hop) { peek.classList.remove("pgc-hop"); void peek.offsetWidth; peek.classList.add("pgc-hop"); clearTimeout(paintEd.t); paintEd.t = setTimeout(() => { peek.innerHTML = svg(d, { size: 120 }); }, 700); }
      inp.placeholder = me.spareName(d.animal, id); dl.querySelectorAll("[data-an]").forEach(b => { b.setAttribute("aria-pressed", b.dataset.an === d.animal); b.innerHTML = svg({ animal: b.dataset.an, color: d.color }); }); dl.querySelectorAll("[data-sw]").forEach(b => b.setAttribute("aria-pressed", b.dataset.sw === d.color)); };
    paintEd(); document.body.appendChild(dl);
    dl.addEventListener("click", e => {
      if (e.target === dl) return dl.close(); const b = e.target.closest("button"); if (!b) return;
      if (b.matches(".pgc-dice")) {                                       // never the animal or name already showing
        const pick = l => l[Math.floor(Math.random() * l.length)], words = FUNNY[root.PGLang && root.PGLang.get() === "zh" ? "zh" : "en"], taken = me.list().filter(m => m.id !== id).map(m => m.name.toLowerCase());
        const fresh = words.filter(w => w !== inp.value && !taken.includes(w.toLowerCase())); d.animal = pick(ANIMALS.filter(a => a !== d.animal)); inp.value = pick(fresh.length ? fresh : words); paintEd(true);
      } else if (b.dataset.an) { d.animal = b.dataset.an; paintEd(true); } else if (b.dataset.sw) { d.color = b.dataset.sw; paintEd(true); } else if (b.matches(".pgc-no")) dl.close(); else if (b.matches(".pgc-rm")) { me.remove(id); dl.close(); }
    });
    dl.querySelector("form").addEventListener("submit", e => { e.preventDefault(); const v = { name: inp.value, animal: d.animal, color: d.color }; if (was) { me.update(id, v); result = me.get(id); } else result = me.add(v); dl.close(); });
    const back = document.activeElement; dl.addEventListener("close", () => { clearTimeout(paintEd.t); dl.remove(); if (back && back.isConnected) back.focus(); if (done) done(result); });
    dl.showModal(); h2.tabIndex = -1; h2.style.outline = "none"; h2.focus();                     // not the name box: on a phone the keyboard would cover the animals
  }

  let seatsNow = 0;                                                        // how many are playing on this page; setup screens redraw themselves and make a new picker
  function picker(el, o) {
    o = Object.assign({ min: 1, max: 8 }, o || {}); css(); let sel = me.last().slice(0, o.max), editing = false, note = "";
    const open = o.seats > 0; if (open) seatsNow = Math.min(o.max, Math.max(o.min, sel.length, seatsNow || (sel.length ? 0 : o.seats)));
    const box = document.createElement("div"); box.className = "pgc"; box.setAttribute("role", "group"); el.replaceChildren(box);
    const guests = () => (open ? Math.max(0, seatsNow - sel.length) : 0);
    const seated = () => {
      const l = sel.map(id => me.get(id)).filter(Boolean), k = l.length; for (let i = 0, n = guests(); i < n; i++) l.push({ id: null, name: T("Player {n}", { n: k + i + 1 }), animal: null, color: null });
      const looks = pure.forRoom(l.map((m, i) => ({ name: m.name, look: i < k ? m : null }))); return cast(l.map((m, i) => (i < k ? m : Object.assign({}, looks[i], { id: null }))));
    };
    const api = {
      get players() { return seated(); }, get valid() { const n = sel.length + guests(); return n >= o.min && n <= o.max; },
      setRange(min, max) { o.min = min; o.max = max; if (sel.length > max) sel = sel.slice(0, max); if (open) seatsNow = Math.min(max, Math.max(min, seatsNow)); note = ""; paintP(); tell(); },
      destroy() { off(); offLang(); box.remove(); }
    };
    const say = () => { shownCast = api.players; if (o.onChange) o.onChange(api); }, tell = () => { me.setLast(sel); say(); };
    function paintP() {
      const had = box.contains(document.activeElement) ? document.activeElement.dataset.k : null, list = me.list(), n = sel.length, shown = api.players, all = shown.length, fixed = o.min === o.max;
      box.classList.toggle("pgc-editing", editing); box.setAttribute("aria-label", T("Who is playing?"));
      const hint = note || (editing ? T("Tap someone to change them.") : open ? T(all > n ? "Tap a face to name a player." : "Turns go in the order shown.") : !list.length ? T("Add each person who is playing.") : !n ? T("Tap everyone who is playing, in turn order.") : n < o.min ? T("Pick {n} more.", { n: o.min - n }) : T("{n} playing. Turns go in the order shown.", { n }));
      const step = open && !fixed ? `<div class="pgc-step"><button type="button" data-k="-" aria-label="${esc(T("One player fewer"))}"${all <= o.min ? " disabled" : ""}>−</button><output aria-label="${esc(T("Players"))}">${all}</output><button type="button" data-k="more" aria-label="${esc(T("One more player"))}"${all >= o.max ? " disabled" : ""}>+</button></div>` : "";
      const face = (k, who, name, i, cls, label) => `<button type="button" class="pgc-face${cls}" data-k="${k}" aria-pressed="${i >= 0}" aria-label="${esc(label)}" style="--pc:${who.color};--pi:${ink(who.color)}">${svg(who, { size: 54 })}<span>${esc(name)}</span>${i >= 0 && !editing ? `<b>${i + 1}</b>` : ""}</button>`;
      /* With − and +, the grid is who is playing, in turn order, and the other saved people sit in a row underneath: tap one and they take a place.
         Without them the grid is everyone saved, and "Add" makes someone new. */
      const saved = (m, row) => { const i = sel.indexOf(m.id); return face(m.id, i < 0 ? m : shown[i], m.name, i, "", editing ? T("Change {name}", { name: m.name }) : i < 0 ? m.name : T("{name}, player {n}", { name: m.name, n: i + 1 })); };
      const guestFaces = shown.slice(n).map((g, j) => face("g" + j, g, g.name, n + j, " pgc-guest", T("Name player {n}", { n: n + j + 1 }))).join("");
      const add = step || me.full ? "" : `<button type="button" class="pgc-face pgc-add" data-k="+"><i aria-hidden="true">+</i><span>${esc(T("Add"))}</span></button>`;
      const grid = step ? sel.map(id => me.get(id)).filter(Boolean).map(m => saved(m)).join("") + guestFaces : list.map(m => saved(m)).join("") + guestFaces + add;
      const rest = step ? list.filter(m => !sel.includes(m.id)) : [];
      box.innerHTML = `<div class="pgc-grid">${grid}</div>${rest.length ? `<div class="pgc-saved"><p>${esc(T("Saved on this phone"))}</p><div class="pgc-row">${rest.map(m => saved(m, true)).join("")}</div></div>` : ""}<div class="pgc-foot">${step}<p role="status">${esc(hint)}</p>${list.length ? `<button type="button" data-k="edit" aria-pressed="${editing}">${esc(T(editing ? "Done" : "Edit"))}</button>` : ""}</div>`;
      if (had) { const b = box.querySelector(`[data-k="${had}"]:not([disabled])`); if (b) b.focus({ preventScroll: true }); }
    }
    const join = (id, grow) => { if (sel.length >= o.max) { note = T("This game takes up to {n} players.", { n: o.max }); return false; } sel.push(id); if (open) seatsNow = Math.max(seatsNow, sel.length); return true; };
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-k]"); if (!b) return; const k = b.dataset.k; note = "";
      if (k === "edit") { editing = !editing; paintP(); return; }
      if (k === "+" || /^g\d+$/.test(k)) return edit(null, m => { if (m && join(m.id)) { paintP(); tell(); } });
      if (k === "more" || k === "-") { const was = guests(); seatsNow += k === "-" ? -1 : 1; if (k === "-" && !was) sel.pop(); paintP(); tell(); return; }
      if (editing) return edit(k, () => {});
      const i = sel.indexOf(k), ok = i < 0 ? join(k) : (sel.splice(i, 1), open && (seatsNow = Math.max(o.min, seatsNow - 1)), true);
      paintP(); if (ok) tell();
    });
    const gone = () => { if (box.isConnected) return false; off(); offLang(); return true; };       // the page drew over it: stop listening
    const off = me.onChange(() => { if (gone()) return; const was = sel.length; sel = sel.filter(id => me.get(id)); if (!me.list().length) editing = false; paintP(); if (sel.length !== was || editing) say(); });
    const offLang = (root.PGLang && root.PGLang.onChange && root.PGLang.onChange(() => { if (!gone()) { paintP(); say(); } })) || (() => {});
    paintP(); say(); return api;
  }

  /* ================================================================ the players of the game on this page ================================================================ */
  let shownCast = [], table = [];
  /* names in seat order, or the crew of a room. A name from the picker, or of someone in the crew, brings that person's animal and colour along. */
  function seat(list) {
    const same = n => m => m.name.toLowerCase() === tidy(n).toLowerCase(), has = Array.isArray(list) ? list : [];
    table = has.length && typeof has[0] === "object" ? has.slice() : pure.forRoom(has.map(n => ({ name: String(n), look: shownCast.find(same(n)) || me.list().find(same(n)) || null })));
    document.querySelectorAll("pg-face").forEach(f => f.paint && f.paint()); return table;
  }
  /* games where a seat can be a computer: [{ id, name, bot }] for the picked players. People picked by name play themselves; the others keep the level they had, medium at first, and seat 1 is a person. */
  const controls = (players, before) => players.map((p, i) => { const b = before || [], old = p.id ? b.find(x => x.id === p.id) : b[i] && !b[i].id ? b[i] : null; return { id: p.id, name: p.name, bot: old ? old.bot : p.id || !i ? "human" : "medium" }; });
  const at = i => table[i] || pure.forRoom([{ name: "Player " + (i + 1), look: null }])[0];
  if (root.customElements && !customElements.get("pg-face")) customElements.define("pg-face", class extends HTMLElement {
    static get observedAttributes() { return ["i", "mood"]; }
    connectedCallback() { this.paint(); }
    attributeChangedCallback() { if (this.isConnected) this.paint(); }
    paint() {
      css(); const w = table[+this.getAttribute("i")], sig = w ? w.animal + w.color + (this.getAttribute("mood") || "") : ""; if (sig === this._sig) return; this._sig = sig;
      this.setAttribute("aria-hidden", "true"); this.innerHTML = w ? svg(w, { mood: this.getAttribute("mood") || "calm" }) : "";
    }
  });
  root.PGCrew = Object.assign(pure, { crew: me, list: me.list, picker, edit, seat, at, controls });
})(typeof window !== "undefined" ? window : globalThis);
