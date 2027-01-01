#!/usr/bin/env node
// Validator for docs/time-story/script/script.json
// Checks: unknown places, unknown people, dead ends, and missing Chinese.
// Run from repo root: node docs/time-story/script/check.js [optional-path-to-script.json]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const SCRIPT_PATH = process.argv[2] ? path.resolve(process.argv[2]) : path.join(HERE, 'script.json');

const CJK_RE = /[\u3400-\u9FFF\uF900-\uFAFF]/;
const BUILTIN_ACTORS = new Set(['player', 'friend']);

function tryGitShow(refPath) {
  try {
    return execFileSync('git', ['show', refPath], {
      cwd: REPO,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    });
  } catch {
    return null;
  }
}

function loadPlacesForEra(era) {
  const names = new Set();
  const add = (n) => {
    if (n && typeof n === 'string' && !n.endsWith(' ')) names.add(n);
  };

  // Prefer newest Song places.json (and any other era with places.json) on round-eleven-cities*
  const jsonRel = `experiments/daily-life/cities/${era}/places.json`;
  const localJson = path.join(REPO, jsonRel);
  const jsonTxt = fs.existsSync(localJson)
    ? fs.readFileSync(localJson, 'utf8')
    : (tryGitShow(`origin/round-eleven-cities-bigger:${jsonRel}`)
      || tryGitShow(`origin/round-eleven-cities:${jsonRel}`));

  if (jsonTxt) {
    const raw = JSON.parse(jsonTxt);
    const list = Array.isArray(raw) ? raw : (raw.places || []);
    for (const p of list) add(p.name);
    return { source: jsonRel, names };
  }

  // Fallback for eras using places.js (late, tang, etc.) — matches ag/city-life/check.js
  const jsRel = era === 'ming'
    ? 'experiments/daily-life/cities/ming/town-places.js'
    : `experiments/daily-life/cities/${era}/places.js`;
  const localJs = path.join(REPO, jsRel);
  const jsTxt = fs.existsSync(localJs)
    ? fs.readFileSync(localJs, 'utf8')
    : (tryGitShow(`origin/round-eleven-cities-bigger:${jsRel}`)
      || tryGitShow(`origin/round-eleven-cities:${jsRel}`));

  if (jsTxt) {
    for (const m of jsTxt.matchAll(/add\(\s*'([^']+)'\s*,\s*'([^']+)'/g)) add(m[2]);
    for (const m of jsTxt.matchAll(/:\s*\[\s*'([^']+)'\s*,\s*'([^']+)'/g)) add(m[2]);
    for (const m of jsTxt.matchAll(/,\s*'(home|wine|tea)'\s*,\s*'([^']+)'\s*\]/g)) add(m[2]);
    for (const m of jsTxt.matchAll(/for\s*\(const \[n[^\]]*\] of \[([\s\S]*?)\]\)\s*add\(\s*'([^']+)'/g)) {
      for (const s of m[1].matchAll(/\[\s*'([^']+)'/g)) add(s[1]);
    }
    for (const m of jsTxt.matchAll(/\[\s*'([^']+)'\s*,\s*-?\d/g)) add(m[1]);
  }

  if (era === 'tang') {
    for (const n of [
      'a home', 'a small wine house', 'a teacher’s house', 'a potter’s house',
      'a weaver’s home', 'a musician’s home', 'a home with a shrine',
      'a house that takes in travellers', 'a silk stall', 'a fruit stall', 'a pottery stall'
    ]) add(n);
  }

  if (era === 'late') {
    const trades = [
      'tailor', 'incense', 'noodles', 'shoes', 'pawn', 'rice', 'medicine', 'books',
      'iron', 'cakes', 'tea', 'china', 'barber', 'wine', 'lanterns', 'clocks',
      'cloth', 'photo', 'foreign', 'jars', 'tobacco', 'baskets', 'fish'
    ];
    for (const t of trades) add(`the ${t} shop`);
    for (const n of [
      'a house', 'the tea house', 'the noodle kitchen', 'the inn', 'the dye house',
      'the school', 'the temple', 'the puppet stage', 'the court', 'the warehouse',
      'the watchtower', 'the hall', 'the landing', 'the bank of the canal',
      'a stall in the street', 'the street to the west', 'the street to the east',
      'the street to the south', 'the street to the north', 'the lane behind the houses',
      'a street corner', 'a quiet lane', 'the water jars', 'the trees by the wall',
      'the street', 'the street gate', 'the lane with the washing',
      'where a wall is being mended', 'where the goods come in',
      'the middle of the street', 'a yard'
    ]) add(n);
  }

  return { source: jsRel, names };
}

function loadCityLifePeople() {
  const rel = 'experiments/world-data/city-life/people.json';
  const local = path.join(REPO, rel);
  const txt = fs.existsSync(local)
    ? fs.readFileSync(local, 'utf8')
    : tryGitShow(`origin/ag/city-life:${rel}`);
  if (!txt) {
    throw new Error(`Could not load ${rel} locally or from origin/ag/city-life`);
  }
  const arr = JSON.parse(txt);
  const map = new Map();
  for (const p of arr) map.set(p.id, p);
  return map;
}

const errors = [];
const warnings = [];
const err = (cat, msg) => errors.push(`[${cat}] ${msg}`);
const warn = (cat, msg) => warnings.push(`[${cat}] ${msg}`);

if (!fs.existsSync(SCRIPT_PATH)) {
  console.error(`Missing script file: ${SCRIPT_PATH}`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(SCRIPT_PATH, 'utf8'));
const scenes = Array.isArray(data.scenes) ? data.scenes : [];
const newPeopleList = Array.isArray(data.new_people) ? data.new_people : [];

if (scenes.length === 0) err('STRUCTURE', 'No scenes found in script.json');

// Load real repo places for every era referenced
const erasUsed = new Set([
  ...scenes.map((s) => s.era).filter(Boolean),
  ...newPeopleList.map((p) => p.era).filter(Boolean)
]);
const placesByEra = new Map();
for (const era of erasUsed) {
  const loaded = loadPlacesForEra(era);
  if (loaded.names.size === 0) {
    err('PLACE', `Could not load any valid places for era "${era}"`);
  }
  placesByEra.set(era, loaded);
}

// Load real ag/city-life people + validate declared new_people
const cityLifePeople = loadCityLifePeople();
const knownPeople = new Map(cityLifePeople);

for (const np of newPeopleList) {
  if (!np.id) {
    err('PEOPLE', 'Entry in new_people missing id');
    continue;
  }
  if (cityLifePeople.has(np.id)) {
    err('PEOPLE', `new_people duplicates existing ag/city-life id "${np.id}"`);
  }
  if (!np.zh || !CJK_RE.test(np.zh)) {
    err('CHINESE', `new_people "${np.id}" missing Chinese name (zh)`);
  }
  const eraPlaces = placesByEra.get(np.era);
  if (np.home && eraPlaces && !eraPlaces.names.has(np.home)) {
    err('PLACE', `new_people "${np.id}" has unknown home "${np.home}" for era "${np.era}"`);
  }
  knownPeople.set(np.id, { ...np, _isNew: true });
}

// Index scenes and check duplicate IDs
const sceneById = new Map();
for (const s of scenes) {
  if (!s.id) {
    err('STRUCTURE', 'Scene missing id');
    continue;
  }
  if (sceneById.has(s.id)) err('STRUCTURE', `Duplicate scene id "${s.id}"`);
  sceneById.set(s.id, s);
}

// Validate root title Chinese
if (!data.title_zh || !CJK_RE.test(data.title_zh)) {
  err('CHINESE', 'Root title_zh missing Chinese characters');
}

// Per-scene validation
for (const s of scenes) {
  const sid = s.id || '<unnamed>';
  const eraPlaces = placesByEra.get(s.era);

  // 1. Unknown places
  if (!s.era || !eraPlaces) {
    err('PLACE', `Scene "${sid}" has unknown era "${s.era}"`);
  } else {
    if (!s.place || !eraPlaces.names.has(s.place)) {
      err('PLACE', `Scene "${sid}" uses unknown ${s.era} place "${s.place}" (checked against ${eraPlaces.source})`);
    }
    for (const ep of (s.extra_places || [])) {
      if (!eraPlaces.names.has(ep)) {
        err('PLACE', `Scene "${sid}" extra_places has unknown ${s.era} place "${ep}" (checked against ${eraPlaces.source})`);
      }
    }
  }

  // 2. Unknown people
  const checkPerson = (pid, where) => {
    if (BUILTIN_ACTORS.has(pid)) return;
    const rec = knownPeople.get(pid);
    if (!rec) {
      err('PEOPLE', `Scene "${sid}" (${where}) references unknown person "${pid}"`);
      return;
    }
    if (rec.era && s.era && rec.era !== s.era) {
      err('PEOPLE', `Scene "${sid}" (${where}) places ${rec.era} person "${pid}" in era "${s.era}"`);
    }
  };

  for (const pid of (s.who || [])) checkPerson(pid, 'who');
  for (const pid of (s.optional_who || [])) checkPerson(pid, 'optional_who');

  // 3. Missing Chinese (scene title, spoken lines, choices, notebook)
  if (!s.title_zh || !CJK_RE.test(s.title_zh)) {
    err('CHINESE', `Scene "${sid}" missing Chinese title (title_zh)`);
  }

  if (!Array.isArray(s.lines) || s.lines.length === 0) {
    warn('LINES', `Scene "${sid}" has no spoken lines`);
  } else {
    s.lines.forEach((line, idx) => {
      checkPerson(line.who, `lines[${idx}]`);
      if (!line.en || !line.en.trim()) {
        err('LINES', `Scene "${sid}" lines[${idx}] missing English text`);
      } else {
        const wordCount = line.en.trim().split(/\s+/).length;
        if (wordCount > 24) {
          warn('LENGTH', `Scene "${sid}" lines[${idx}] is ${wordCount} words (keep spoken lines short, no speeches)`);
        }
      }
      if (!line.zh || !CJK_RE.test(line.zh)) {
        err('CHINESE', `Scene "${sid}" lines[${idx}] (${line.who}) missing Chinese text`);
      }
    });
  }

  if (!s.notebook || !s.notebook.en || !s.notebook.en.trim()) {
    err('NOTEBOOK', `Scene "${sid}" missing 1910 notebook English entry`);
  }
  if (!s.notebook || !s.notebook.zh || !CJK_RE.test(s.notebook.zh)) {
    err('CHINESE', `Scene "${sid}" missing 1910 notebook Chinese entry`);
  }

  // 4. Dead ends (local checks: broken targets, empty choices, missing walk-away)
  const choices = Array.isArray(s.choices) ? s.choices : [];
  if (choices.length === 0 && !s.terminal) {
    err('DEAD_END', `Scene "${sid}" is non-terminal but has zero choices/outgoing links`);
  }
  choices.forEach((c, idx) => {
    if (!c.en || !c.en.trim()) err('CHOICE', `Scene "${sid}" choices[${idx}] missing English label`);
    if (!c.zh || !CJK_RE.test(c.zh)) err('CHINESE', `Scene "${sid}" choices[${idx}] ("${c.id || idx}") missing Chinese label`);
    if (!c.next || !sceneById.has(c.next)) {
      err('DEAD_END', `Scene "${sid}" choices[${idx}] points to unknown scene "${c.next}"`);
    }
  });

  if (!s.walk_away || !s.walk_away.behavior) {
    err('DEAD_END', `Scene "${sid}" missing walk_away behavior`);
  }
  if (!s.walk_away || !s.walk_away.return_scene || !sceneById.has(s.walk_away.return_scene)) {
    err('DEAD_END', `Scene "${sid}" walk_away.return_scene points to unknown scene "${s.walk_away?.return_scene}"`);
  }
}

// Graph reachability checks (orphan scenes & dead-end traps)
const entries = Array.isArray(data.entry_scenes) ? data.entry_scenes : [];
for (const eid of entries) {
  if (!sceneById.has(eid)) err('DEAD_END', `entry_scenes references unknown scene "${eid}"`);
}

// Forward BFS from entry_scenes
const reachable = new Set();
const queue = entries.filter((id) => sceneById.has(id));
for (const id of queue) reachable.add(id);

while (queue.length > 0) {
  const cur = sceneById.get(queue.shift());
  const nextIds = [
    ...(cur.choices || []).map((c) => c.next),
    cur.walk_away?.return_scene
  ].filter(Boolean);
  for (const nid of nextIds) {
    if (sceneById.has(nid) && !reachable.has(nid)) {
      reachable.add(nid);
      queue.push(nid);
    }
  }
}

for (const s of scenes) {
  if (!reachable.has(s.id)) {
    err('DEAD_END', `Scene "${s.id}" is unreachable from entry_scenes [${entries.join(', ')}]`);
  }
}

// Reverse BFS from terminal scenes (can every scene reach a completion / 1910 hub?)
const terminals = scenes.filter((s) => s.terminal).map((s) => s.id);
if (terminals.length === 0) {
  err('DEAD_END', 'No terminal completion scene defined (mark at least one scene with "terminal": true)');
} else {
  const revAdj = new Map([...sceneById.keys()].map((id) => [id, []]));
  for (const s of scenes) {
    for (const c of (s.choices || [])) {
      if (revAdj.has(c.next)) revAdj.get(c.next).push(s.id);
    }
  }
  const canFinish = new Set(terminals);
  const rQueue = [...terminals];
  while (rQueue.length > 0) {
    const cur = rQueue.shift();
    for (const prev of (revAdj.get(cur) || [])) {
      if (!canFinish.has(prev)) {
        canFinish.add(prev);
        rQueue.push(prev);
      }
    }
  }
  for (const s of scenes) {
    if (!canFinish.has(s.id)) {
      err('DEAD_END', `Scene "${s.id}" cannot reach any terminal completion scene (dead-end trap)`);
    }
  }
}

// Summary output
const totalLines = scenes.reduce((acc, s) => acc + (s.lines?.length || 0), 0);
const totalChoices = scenes.reduce((acc, s) => acc + (s.choices?.length || 0), 0);
const songPlaceCount = placesByEra.get('song')?.names.size || 0;

if (warnings.length > 0) {
  console.log(`Warnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  WARN ${w}`);
}

if (errors.length > 0) {
  console.error(`FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ERR  ${e}`);
  process.exit(1);
}

console.log(
  `OK: ${scenes.length} scenes, ${totalLines} bilingual lines, ${totalChoices} choices validated ` +
  `(Song places.json: ${songPlaceCount} places; ag/city-life people: ${cityLifePeople.size} + ${newPeopleList.length} declared new_people; 0 errors, ${warnings.length} warnings).`
);
