/* Checks the pool of hidden tasks (round six). Reads places and errands from the game, so run it with the game's branch beside it:
     git fetch origin; git show origin/claude/project-thread-hbl56k:games/toomany/tasks.js > /tmp/tasks.js
     node docs/manor-horror/sim/pool-check.js docs/manor-horror/task-pool /tmp/tasks.js
   The folder holds one .json for each story, in the form of antigravity-task-list-six.md. A script can count; whether a task is frightening it cannot tell. */
const fs = require("fs"), path = require("path");
const [dir, game] = process.argv.slice(2);
if (!dir || !game) { console.error("node pool-check.js <folder of stories> <tasks.js of the game>"); process.exit(2); }
const { PLACES, TASKS } = require(path.resolve(game));

const ROOMS = {
  backstage: ["chestW", "chestE", "robesW", "robesE", "judge", "screen", "doorOut", "doorIn"],
  stage: ["drum", "gong", "zither", "curtainW", "curtainE"],
  yard: ["table1", "table2", "table3", "table4", "front1", "front2", "front3", "front4", "front5", "treeW", "treeE", "treeSW", "treeSE", "treeNW", "treeNE"],
  hall: ["tablets", "bowlBell", "rice", "coffin", "servantBoy", "servantGirl", "passageLamp"],
  living: ["dinner", "clock", "portraitW", "portraitE"], servants: ["bells", "alleyLamp"], lady: ["vanity"], master: ["sleeper"],
  child: ["horse", "puppets", "drawing"], backyard: ["well", "washing"],
  cellar: ["sluice", "puppet", "trunk"], counting: ["abacus", "brush", "ledgers"], apothecary: ["drawer", "needle", "figure"], grotto: ["chimes", "gogame", "blank", "dressing"]
};
/* START: where players wake up. OPENS: 1 first bell, 2 midnight, all others from the start */
const START = ["backstage", "living", "servants", "lady", "child", "backyard", "hall"], OPENS = { cellar: 1, counting: 1, apothecary: 2, grotto: 2 };
const VERBS = ["raise", "still", "back", "stare", "strike"];
const roomOf = {}; for (const [room, list] of Object.entries(ROOMS)) for (const p of list) roomOf[p] = room;
const bad = [], look = [], lasts = {}, clues = {}, ids = {};
for (const p of Object.keys(PLACES)) if (!roomOf[p]) look.push(`the game has a new place "${p}", which this script does not know`);

const words = s => s.trim().split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length, signs = s => (s.match(/[\u3400-\u9fff]/g) || []).length;
function text(where, t, en, zh) {
  if (!t || !t.en || !t.zh) return bad.push(`${where}: English or Chinese is missing`);
  if (en && words(t.en) > en) bad.push(`${where}: ${words(t.en)} English words, at most ${en}`);
  if (zh && signs(t.zh) > zh) bad.push(`${where}: ${signs(t.zh)} Chinese characters, at most ${zh}`);
  if (/[A-Za-z]/.test(t.zh)) look.push(`${where}: Latin letters in the Chinese`);
}

const files = fs.readdirSync(dir).filter(f => f.endsWith(".json") && !f.endsWith(".answers.json")).sort();
let tasks = 0;
for (const f of files) {
  let s; try { s = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")); } catch (e) { bad.push(`${f}: ${e.message}`); continue; }
  const here = s.id || f, things = s.newThings || {}, list = s.tasks || [];
  if (ids[here]) bad.push(`${here}: this id is used twice`); ids[here] = 1;
  text(`${here} question`, s.question, 14, 24); text(`${here} firstBell`, s.firstBell, 14, 24); text(`${here} midnight`, s.midnight, 14, 24);
  if (!Array.isArray(s.answer) || !s.answer.length || s.answer.length > 3) bad.push(`${here}: the answer has one to three lines`);
  else s.answer.forEach((a, i) => text(`${here} answer ${i + 1}`, a, 14, 24));
  if (Object.keys(things).length > 2) bad.push(`${here}: ${Object.keys(things).length} new things, at most 2`);
  for (const [k, v] of Object.entries(things)) if (PLACES[k]) bad.push(`${here}: the new thing "${k}" has the name of a place in the game`); else if (!v || !ROOMS[v.room] || !v.what) bad.push(`${here}: the new thing "${k}" needs a room and what it is`);
  if (list.length !== 10) bad.push(`${here}: ${list.length} tasks, it must be 10`);
  const room = p => roomOf[p] || (things[p] && things[p].room), begins = {}, used = {}, early = new Set();
  for (const [i, t] of list.entries()) {
    const w = `${here}/${t.id || i + 1}`, seen = new Set(), errands = new Set(); tasks++;
    if (!t.id || ids[w]) bad.push(`${w}: every task needs an id of its own`); ids[w] = 1;
    text(`${w} whose`, t.whose); text(`${w} did`, t.did, 14, 24); text(`${w} clue`, t.clue, 12, 20);
    if (t.clue && t.clue.en) { const k = t.clue.en.toLowerCase(); if (clues[k]) bad.push(`${w}: the same clue as ${clues[k]}`); clues[k] = w; }
    if (!t.clueSound) bad.push(`${w}: clueSound is missing (what the thing sounds like, or "none")`);
    if (!room(t.begin)) { bad.push(`${w}: begin "${t.begin}" is no place`); continue; }
    if (begins[t.begin]) bad.push(`${w}: begins where ${begins[t.begin]} begins`); begins[t.begin] = w; seen.add(room(t.begin));
    if (OPENS[room(t.begin)]) bad.push(`${w}: begins in the ${room(t.begin)}, which is shut at the start`);
    early.add(room(t.begin)); text(`${w} finished`, t.finished, 16, 30); text(`${w} unfinished`, t.unfinished, 16, 30);
    if (!Array.isArray(t.chapters) || t.chapters.length !== 3) { bad.push(`${w}: a task has three chapters`); continue; }
    const act = (what, a, chapter) => {
      if (a && a.hidden) {
        if (chapter !== 1) bad.push(`${w} ${what}: a hidden thing is found in chapter 1`);
        if (!TASKS[a.hidden] || !TASKS[a.hidden].prop) bad.push(`${w} ${what}: "${a.hidden}" is not one of the eight hidden things`);
        seen.add("backstage"); return;
      }
      if (!a || !room(a.place)) return bad.push(`${w} ${what}: "${a && a.place}" is no place`);
      seen.add(room(a.place)); if ((OPENS[room(a.place)] || 0) >= chapter) bad.push(`${w} ${what}: the ${room(a.place)} is shut in chapter ${chapter}`);
      if (!VERBS.includes(a.do)) bad.push(`${w} ${what}: "${a.do}" is no action`);
      if (a.do === "strike" && !(a.n >= 1 && a.n <= 5)) bad.push(`${w} ${what}: strike needs n from 1 to 5`);
      const own = Object.values(TASKS).find(x => !x.prop && x.on.includes(a.place));
      if (own) { if (errands.has(own)) bad.push(`${w} ${what}: the same errand twice in one task (${a.place})`); errands.add(own); }
      if (own && !own.steps.includes(a.do) && !a.new) bad.push(`${w} ${what}: the game does "${own.steps[0]}" at ${a.place}. Use it, or mark the step "new": true`);
    };
    t.chapters.forEach((c, k) => {
      const n = `chapter ${k + 1}`, want = [3, 5, 3][k];
      if (!Array.isArray(c.steps) || c.steps.length !== want) return bad.push(`${w} ${n}: ${want} steps`);
      c.steps.forEach((a, j) => { act(`${n} step ${j + 1}`, a, k + 1); text(`${w} ${n} step ${j + 1}`, a.text, 14, 24); if (a.place) used[a.place] = (used[a.place] || 0) + 1; });
      text(`${w} ${n} line`, c.line, 0, 30); if (c.line && c.line.en && c.line.en.length > 90) bad.push(`${w} ${n} line: ${c.line.en.length} letters, at most 90`);
      if (k < 2 && c.sign && (!c.sign.seen || !c.sign.needs)) bad.push(`${w} ${n}: the small sign needs "seen" and "needs"`);
    });
    act("last", t.last, 3); if (!t.last) continue;
    text(`${w} last`, t.last.text, 24, 40);
    if (!t.last.seen) bad.push(`${w}: last.seen is missing (what a player sees with the sound off)`);
    if (!t.last.needs) bad.push(`${w}: last.needs is missing (the sound and the movement)`);
    if (seen.size < 5) bad.push(`${w}: goes through ${seen.size} rooms, at least 5`);
    let before = null;
    for (const a of [...t.chapters.flatMap(c => c.steps || []), t.last]) {
      const now = a.hidden ? { room: "backstage", do: "hidden" } : { room: room(a.place), do: a.do };
      if (before && before.room === now.room) bad.push(`${w}: two errands in a row in the ${now.room}`);
      if (before && before.do === now.do) bad.push(`${w}: "${now.do}" twice in a row, at ${a.place}`);
      before = now;
    }
    const key = `${t.last.place}, ${t.last.do}`; (lasts[key] = lasts[key] || []).push(w);
  }
  for (const r of START) if (!early.has(r)) bad.push(`${here}: nothing begins in the ${r} at the start`);
  for (const [p, n] of Object.entries(used)) if (n > 5) bad.push(`${here}: ${p} is a step ${n} times, at most 5`);
}
console.log(`${files.length} stories, ${tasks} tasks`);
console.log("\nLast moments at the same thing with the same action. Read them side by side, no two may feel alike:");
for (const [k, v] of Object.entries(lasts).sort((a, b) => b[1].length - a[1].length)) if (v.length > 1) console.log(`  ${k}: ${v.join(", ")}`);
if (look.length) console.log("\nTo look at:\n  " + look.join("\n  "));
console.log(bad.length ? `\n${bad.length} faults:\n  ` + bad.join("\n  ") : "\nNo faults.");
process.exit(bad.length ? 1 : 0);
