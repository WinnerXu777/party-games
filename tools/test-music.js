/* The shared music file: node tools/test-music.js  (pure logic, no browser; the sound itself is checked in tools/music-ui.js) */
"use strict";
const assert = require("assert"), fs = require("fs"), path = require("path"), M = require("../platform/music.js");
let n = 0, bad = 0; const test = (name, fn) => { n++; try { fn(); console.log("ok  ", name); } catch (e) { bad++; console.log("FAIL", name, "\n     ", e.message); } };
const mem = () => { const d = {}; return { getItem: k => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, d }; };
const games = JSON.parse(fs.readFileSync(path.join(__dirname, "../games.json"), "utf8")), list = Array.isArray(games) ? games : games.games;

test("every playable game has an answer: a tune, or none on purpose", () => {
  list.filter(g => g.status === "playable").forEach(g => assert(g.id in M.GAMES, "no entry for " + g.id));
  Object.entries(M.GAMES).forEach(([id, t]) => { assert(list.some(g => g.id === id), "unknown game " + id); assert(t === null || M.TRACKS[t], id + " wants a tune that does not exist: " + t); });
  ["potato", "clock", "quickdraw", "beat", "echo"].forEach(id => assert.strictEqual(M.GAMES[id], null, id + " hides or gives its timing away with music"));
});
test("every tune reads cleanly, has a calm and a tense layer, and is long enough not to grate", () => {
  Object.entries(M.TRACKS).forEach(([k, t]) => {
    const c = M._compile(t), of = l => c.events.filter(e => (t.parts[e.p].layer || "calm") === l).length;
    assert(of("calm") > 40 && of("tense") > 20, k + ": calm " + of("calm") + ", tense " + of("tense")); assert(c.len * 60 / t.bpm >= 28, k + " is only " + c.len * 60 / t.bpm + " s");
    c.events.forEach((e, i) => { assert(e.b >= 0 && e.b < c.len && e.d > 0, k + " event off the tune"); assert(!i || e.b >= c.events[i - 1].b, k + " events out of order"); assert(e.m === null || e.m >= 33 && e.m <= 104, k + " pitch " + e.m); });
  });
});
test("chords, slides, accents and swing come out as written", () => {
  const T = p => ({ name: "t", bpm: 60, bars: 1, chords: "C", parts: [p] }), ev = (p, x) => M._compile(Object.assign(T(p), x)).events;
  assert.deepStrictEqual(ev({ v: "uke", step: 1, from: "C4", arp: "0 1 2 3" }).map(e => e.m), [60, 64, 67, 72]);
  assert.deepStrictEqual(ev({ v: "uke", step: 1, from: "E2", arp: "r t f o" }, { chords: "Am" }).map(e => e.m), [45, 48, 52, 57]);
  const s = ev({ v: "uke", step: 1, notes: "C4>D4 - . E4!" }); assert.deepStrictEqual([s[0].m, s[0].to, s[0].d, s[1].vol], [60, 62, 2, 1.25]);
  assert(Math.abs(ev({ v: "uke", step: .5, notes: "C4 C4 . . . . . ." }, { swing: .1 })[1].b - .6) < 1e-9, "an off beat is played late");
  assert.throws(() => ev({ v: "uke", step: 1, notes: "C4 C4 C4" }), /steps|fit/); assert.throws(() => ev({ v: "uke", step: 1, notes: "H4 . . ." }), /not a note/); assert.throws(() => ev({ v: "kazoo", step: 1, notes: "C4 . . ." }), /no voice/);
});
test("every instrument draws a clean recording at the right pitch, the same one every time", () => {
  Object.keys(M._voices).forEach(v => { const s = M._sample(v, 60); let pk = 0; for (const x of s.d) { assert(Number.isFinite(x), v + " has a hole in it"); pk = Math.max(pk, Math.abs(x)); } assert(pk > .8 && pk <= 1, v + " peak " + pk); assert(Math.abs(1200 * Math.log2(s.f / 261.6256)) < 12, v + " is out of tune by more than the player corrects"); assert(Math.abs(s.d[s.d.length - 1]) < .01, v + " ends with a click"); });
  Object.keys(M._drums).forEach(v => { const s = M._sample(v, null); for (const x of s.d) assert(Number.isFinite(x), v); });
});
test("the setting: on by default, remembered, shared, and bad stored values are ignored", () => {
  const st = mem(), a = M.make({ storage: st }), seen = []; assert.deepStrictEqual(a.get(), { music: true, effects: true, vibration: true });
  a.onChange(s => seen.push(s)); a.set({ music: false }); a.set({ music: false }); a.set({ music: "loud" }); assert.strictEqual(seen.length, 1);
  assert.deepStrictEqual(M.make({ storage: st }).get(), { music: false, effects: true, vibration: true });
  st.setItem("party-games.sound.v1", "{broken"); assert.deepStrictEqual(M.make({ storage: st }).get(), { music: true, effects: true, vibration: true });
});
test("adopt(): a game's own switches show and change the shared setting", () => {
  const st = mem(), a = M.make({ storage: st }), P = a.adopt({ sound: true, vibrate: true });
  P.sound = false; assert.strictEqual(a.get().effects, false); assert.strictEqual(a.get().music, true, "Effects off leaves the music alone"); a.set({ vibration: false }); assert.strictEqual(P.vibrate, false);
  P.music = P.music === false; assert.strictEqual(a.get().music, false); assert.deepStrictEqual(JSON.parse(JSON.stringify(P)), { sound: false, vibrate: false, music: false }, "the game can still save it");
});
test("adopt(): someone who had muted a game is not surprised by music, but only the first time", () => {
  const st = mem(), a = M.make({ storage: st }); a.adopt({ sound: false, vibrate: true }); assert.deepStrictEqual(a.get(), { music: false, effects: false, vibration: true });
  a.set({ music: true }); const b = M.make({ storage: st }); b.adopt({ sound: false, vibrate: false }); assert.deepStrictEqual(b.get(), { music: true, effects: false, vibration: true }, "a choice made in the shared setting wins over an old one");
});
test("in a room, only the host's phone may play music, and it follows the host", () => {
  const a = M.make({ storage: mem(), search: "?room=ABCD" }); assert.strictEqual(a.state().room, "wait");
  let look; const r = { snapshot: { host: 0, you: 1 }, subscribe: f => { look = f; } }; a.room({ room: r }); assert.strictEqual(a.state().room, "guest");
  r.snapshot = { host: 1, you: 1 }; look(); assert.strictEqual(a.state().room, "host"); assert.strictEqual(M.make({ storage: mem() }).state().room, "none");
});
test("with no sound at all (Node, or an old browser) every call is harmless", () => {
  const a = M.make({ storage: mem() }); a.use("pennant"); a.use("nonsense"); a.tense(true); a.duck(50); a.quiet(true); a.followBeats([0, 500, 1000]); a.stop(); a.buzz(10);
  Object.keys(a.sfx).forEach(k => { const h = a.sfx[k](.5); if (h) { h.set && h.set(.5); h.stop(); } });
});
test("followBeats: the band's beats are the race's beats, less the speaker's delay, and it stops at the last one", () => {
  let audio = 10, page = 5000; const c = M._onBeats({ get currentTime() { return audio; }, outputLatency: .05 }, [1200, 1700, 2300], 5000, () => page);
  assert(Math.abs(c.at(0) - (11.2 - .05)) < 1e-9); assert(Math.abs(c.at(1.5) - (12 - .05)) < 1e-9, "half way between two uneven beats"); assert.strictEqual(c.at(2), null);
  page += 20; c.look(); assert(Math.abs(c.at(0) - 11.15) < .002, "a jumpy clock barely moves it"); page += 3000; c.look(); assert(Math.abs(c.at(1) - 8.63) < .01, "after a real gap it catches up at once");
});
test("the notes in the file match what the page can ask for", () => {
  const src = fs.readFileSync(path.join(__dirname, "../platform/music.js"), "utf8"), doc = src.slice(src.indexOf("One-shots:"), src.indexOf("0 is silence"));
  Object.keys(M.sfx).forEach(k => assert(new RegExp("\\b" + k + "\\(").test(doc), "not in the list at EFFECTS: " + k));
});
test("the effects that can be made ready early exist, and so do their instruments", () => {
  Object.entries(M._needs).forEach(([k, l]) => { assert(M.sfx[k], k); l.forEach(x => assert(x.length > 1 ? M._voices[x[0]] : M._drums[x[0]], k + " " + x)); });
});
console.log((n - bad) + "/" + n + " music tests passed"); process.exit(bad ? 1 : 0);
