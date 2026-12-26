#!/usr/bin/env node
/* Check docs/manor-horror/scare-pool/scare-pool.json against every room's objects.json and sound.js.
   Usage:
     node docs/manor-horror/scare-pool/scare-check.js <scare-pool.json> <web-dir-or-objs-dir> [sound.js] [tasks.js]
   Examples:
     node docs/manor-horror/scare-pool/scare-check.js docs/manor-horror/scare-pool/scare-pool.json experiments/manor-stage-3d/web games/toomany/src/sound.js games/toomany/tasks.js
     node docs/manor-horror/scare-pool/scare-check.js docs/manor-horror/scare-pool/scare-pool.json /tmp/room-objs
   Pass --partial while building room by room so global total (61) is reported as progress rather than a fault. */
"use strict";
const fs = require("fs"), path = require("path");
const args = process.argv.slice(2).filter(a => !a.startsWith("--"));
const partial = process.argv.includes("--partial");
const [poolFile, objsRoot, soundFile, tasksFile] = args;
if (!poolFile || !objsRoot) {
  console.error("node scare-check.js <scare-pool.json> <web-dir-or-objs-dir> [sound.js] [tasks.js] [--partial]");
  process.exit(2);
}

const SOUNDS = new Set([
  "step", "knock", "breath", "whisper", "rustle", "creak", "lid", "scrape",
  "clap", "puff", "flare", "bell", "gong", "drum", "pluck", "shatter", "silence", "fright"
]);
const GROUPS = {
  hall:       { areas: ["altar", "behind", "court2", "lane"], want: { quiet: 3, alone: 3, loud: 2 } },
  counting:   { areas: ["counter", "clerks", "bamboo"], want: { quiet: 3, alone: 3, loud: 2 } },
  grotto:     { areas: ["forecourt", "cave", "passage", "cleft", "dressing"], want: { quiet: 3, alone: 3, loud: 2 } },
  cellar:     { areas: ["under"], want: { quiet: 3, alone: 3, loud: 2 } },
  apothecary: { areas: ["steps", "medicine"], want: { quiet: 3, alone: 3, loud: 2 } },
  living:     { areas: ["living"], want: { quiet: 1, alone: 1, loud: 1 } },
  master:     { areas: ["master"], want: { quiet: 1, alone: 1, loud: 1 } },
  child:      { areas: ["child"], want: { quiet: 1, alone: 1, loud: 1 } },
  servants:   { areas: ["servants"], want: { quiet: 1, alone: 1, loud: 1 } },
  lady:       { areas: ["lady"], want: { quiet: 1, alone: 1, loud: 1 } },
  stage:      { areas: ["left", "right", "deck", "front", "tables", "gate"], want: { quiet: 1, alone: 1, loud: 1 } },
  outside:    { areas: ["backyard", "veranda", "alley"], want: { quiet: 1, alone: 1, loud: 1 } }
};
const areaToGroup = {};
for (const [g, info] of Object.entries(GROUPS)) for (const a of info.areas) areaToGroup[a] = g;

function loadObjects(group) {
  const candidates = [
    path.join(objsRoot, `${group}.json`),
    path.join(objsRoot, group, "v1", "objects.json"),
    path.join(objsRoot, "house", "v1", group, "objects.json"),
    group === "stage" ? path.join(objsRoot, "..", "blender", "opera_stage", "objects.json") : null
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) {
      const raw = JSON.parse(fs.readFileSync(c, "utf8"));
      return raw.objects || raw;
    }
  }
  return null;
}

const OBJ = {}, PART = {};
for (const g of Object.keys(GROUPS)) {
  const list = loadObjects(g);
  if (!list) continue;
  OBJ[g] = new Map(); PART[g] = new Map();
  for (const o of list) {
    OBJ[g].set(o.id, o);
    for (const p of (o.parts || [])) PART[g].set(p.node || p.id, { part: p, obj: o });
  }
}

let soundSrc = "";
if (soundFile && fs.existsSync(soundFile)) soundSrc = fs.readFileSync(soundFile, "utf8");
if (tasksFile && fs.existsSync(tasksFile)) {
  const { REGIONS } = require(path.resolve(tasksFile));
  const validAreas = new Set(Object.values(REGIONS).flatMap(r => (r.areas || []).map(a => a[0])));
  for (const a of Object.keys(areaToGroup)) if (!validAreas.has(a)) console.warn(`Warning: area "${a}" not in tasks.js`);
}

const scares = JSON.parse(fs.readFileSync(poolFile, "utf8"));
const bad = [], seenIds = new Set(), counts = {};
for (const g of Object.keys(GROUPS)) counts[g] = { quiet: 0, alone: 0, loud: 0 };

function validState(obj, to) {
  const s = String(to);
  for (const p of (obj.parts || [])) {
    if (p.poses && Object.prototype.hasOwnProperty.call(p.poses, s)) return true;
    if (p.shown && p.shown.includes(s)) return true;
    if ((p.hinge || p.slide) && ["0", "1", "open", "shut"].includes(s)) return true;
  }
  if (obj.start) {
    if (obj.start.flame && ["lit", "out"].includes(s)) return true;
    if (obj.start.whole && ["whole", "broken"].includes(s)) return true;
    if (obj.start.leaf && ["open", "shut"].includes(s)) return true;
    if (obj.start.pose !== undefined && ["0", "1", "2"].includes(s)) return true;
  }
  return false;
}

function checkId(g, id, label) {
  if (!OBJ[g]) return;
  if (!OBJ[g].has(id) && !PART[g].has(id)) bad.push(`${label}: "${id}" not found in ${g} objects.json`);
}

function checkCues(g, s, list, mode) {
  if (!Array.isArray(list) || !list.length) return bad.push(`${s.id} (${mode}): cues missing or empty`);
  let frights = 0;
  for (const c of list) {
    const lbl = `${s.id} (${mode}) at ${c.at}`;
    if (typeof c.at !== "number" || c.at < 0 || c.at > s.ms) bad.push(`${lbl}: cue time outside 0..${s.ms}`);
    if (c.ms !== undefined && c.at + c.ms > s.ms) bad.push(`${lbl}: cue ends at ${c.at + c.ms} > ms ${s.ms}`);
    if (c.sound) {
      if (!SOUNDS.has(c.sound)) bad.push(`${lbl}: disallowed sound "${c.sound}"`);
      if (soundSrc && c.sound !== "fright" && !new RegExp(`\\b${c.sound}\\(`).test(soundSrc)) bad.push(`${lbl}: "${c.sound}" not in sound.js`);
      if (c.sound === "fright") frights++;
      if (c.sound !== "silence" && !(c.vel > 0)) bad.push(`${lbl}: sound "${c.sound}" needs vel > 0`);
    } else if (c.set) {
      checkId(g, c.set, lbl);
      const o = OBJ[g] && OBJ[g].get(c.set);
      if (o && !validState(o, c.to)) bad.push(`${lbl}: "${c.set}" has no state "${c.to}"`);
    } else if (c.part) {
      checkId(g, c.part, lbl);
      const hasOp = ["turn", "slide", "move", "glow", "show", "pose"].some(k => c[k] !== undefined);
      if (!hasOp) bad.push(`${lbl}: part cue needs turn/slide/move/glow/show/pose`);
    } else if (c.lantern !== undefined) {
      if (c.lantern < 0 || c.lantern > 1 || !(c.ms > 0)) bad.push(`${lbl}: invalid lantern cue`);
    } else {
      bad.push(`${lbl}: cue has no sound, set, part, or lantern`);
    }
  }
  if (mode === "cues" && s.kind === "loud" && frights !== 1) bad.push(`${s.id}: loud scare must have exactly 1 fright sound (found ${frights})`);
  if ((mode === "soft" || s.kind !== "loud") && frights > 0) bad.push(`${s.id} (${mode}): fright not allowed here`);
}

for (const s of scares) {
  if (!s.id || seenIds.has(s.id)) bad.push(`${s.id}: duplicate or missing id`);
  seenIds.add(s.id);
  const g = areaToGroup[s.room];
  if (!g) { bad.push(`${s.id}: unknown room area "${s.room}"`); continue; }
  if (!["quiet", "alone", "loud"].includes(s.kind)) bad.push(`${s.id}: invalid kind "${s.kind}"`);
  else counts[g][s.kind]++;
  const maxMs = s.kind === "loud" ? 9000 : 8000;
  if (!(s.ms > 0 && s.ms <= maxMs)) bad.push(`${s.id}: ms ${s.ms} must be 1..${maxMs}`);
  if (!["home", "stay"].includes(s.after)) bad.push(`${s.id}: after must be home or stay`);
  if (!(s.near > 0 && s.near <= 8)) bad.push(`${s.id}: near ${s.near} out of range`);
  if (!s.turned && !s.look) bad.push(`${s.id}: needs turned:true or look:true`);
  if (!s.en || !s.zh) bad.push(`${s.id}: missing en or zh description`);
  if (s.zh && /[A-Za-z]/.test(s.zh)) bad.push(`${s.id}: Latin letters in zh`);
  checkId(g, s.at, `${s.id} at`);
  checkCues(g, s, s.cues, "cues");
  if (s.kind === "loud") checkCues(g, s, s.soft, "soft");
  else if (s.soft) bad.push(`${s.id}: non-loud scare should not define soft`);
}

const summary = [];
for (const [g, info] of Object.entries(GROUPS)) {
  const c = counts[g], w = info.want, tot = c.quiet + c.alone + c.loud;
  if (tot > 0 || !partial) {
    summary.push(`${g}: ${tot} (quiet ${c.quiet}/${w.quiet}, alone ${c.alone}/${w.alone}, loud ${c.loud}/${w.loud})`);
    if (c.quiet !== w.quiet || c.alone !== w.alone || c.loud !== w.loud) {
      bad.push(`${g}: counts are ${c.quiet}/${c.alone}/${c.loud}, want ${w.quiet}/${w.alone}/${w.loud}`);
    }
  }
}
if (!partial && scares.length !== 61) bad.push(`total scares is ${scares.length}, want 61`);

console.log(`${scares.length} scares checked across ${Object.values(counts).filter(c => c.quiet + c.alone + c.loud > 0).length} rooms`);
summary.forEach(l => console.log("  " + l));
console.log(bad.length ? `\n${bad.length} faults:\n  ` + bad.join("\n  ") : "\nNo faults.");
process.exit(bad.length ? 1 : 0);
