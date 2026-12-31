#!/usr/bin/env node
// Validator for experiments/world-data/city-life/
// Run from repo root: node experiments/world-data/city-life/check.js [--strict-all]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const DAILY = path.join(REPO, 'experiments/daily-life');

const { ERAS } = await import(pathToFileURL(path.join(DAILY, 'eras.js')).href);
const { ACTS, JOBS } = await import(pathToFileURL(path.join(DAILY, 'life.js')).href);

const ALL_ERAS = ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'];
const DAY_TYPES = ['ordinary', 'market_or_rest', 'feast', 'rainy', 'trouble'];
const NIGHT_JOBS = new Set(['watchman', 'guard', 'policeman', 'night_seller', 'courier']);

// Verified 60 occupations from origin/ag/world-occupations:experiments/world-data/occupations/occupations.json
const NEW_OCCUPATIONS = {
  woodcutter: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  charcoal_burner: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  miner: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  smelter: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  stonecutter: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  salt_maker: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  herder: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  miller: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  oil_presser: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  brewer: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  tofu_maker: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  sugar_boiler: ['six', 'tang', 'song', 'ming', 'late'],
  tea_grower: ['six', 'tang', 'song', 'ming', 'late'],
  herb_gatherer: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  silk_reeler: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  tanner: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  tailor: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  lacquerer: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  basket_maker: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  rope_maker: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  brick_maker: ['chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  candle_maker: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  ink_maker: ['chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  brush_maker: ['chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  incense_maker: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  fan_maker: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  jade_carver: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  firework_maker: ['song', 'ming', 'late'],
  charioteer: ['shang', 'chunqiu', 'qin'],
  bronze_engraver: ['shang', 'chunqiu', 'qin', 'han'],
  hunter: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song'],
  scribe: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  seal_carver: ['chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  wheelwright: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  midwife: ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  matchmaker: ['chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  fengshui_master: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  acupuncturist: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  apothecary_clerk: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  scroll_mounter: ['six', 'tang', 'song', 'ming', 'late'],
  calligrapher: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  portrait_painter: ['six', 'tang', 'song', 'ming', 'late'],
  bookbinder: ['tang', 'song', 'ming', 'late'],
  goldsmith: ['chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  coppersmith: ['qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  tinker: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  nightsoil_collector: ['han', 'six', 'tang', 'song', 'ming', 'late'],
  pawnbroker: ['six', 'tang', 'song', 'ming', 'late'],
  moneychanger: ['song', 'ming', 'late'],
  accountant: ['song', 'ming', 'late'],
  broker: ['tang', 'song', 'ming', 'late'],
  armed_escort: ['ming', 'late'],
  courier: ['qin', 'han', 'six', 'tang', 'song', 'ming', 'late'],
  yamen_runner: ['tang', 'song', 'ming', 'late'],
  martial_instructor: ['song', 'ming', 'late'],
  lantern_maker: ['tang', 'song', 'ming', 'late'],
  tea_broker: ['tang', 'song', 'ming', 'late'],
  sedan_carrier: ['song', 'ming', 'late'],
  cricket_dealer: ['song', 'ming', 'late'],
  photographer: ['late']
};

// If experiments/world-data/occupations/occupations.json is on disk, load it dynamically as well
const localOccPath = path.join(REPO, 'experiments/world-data/occupations/occupations.json');
if (fs.existsSync(localOccPath)) {
  const raw = JSON.parse(fs.readFileSync(localOccPath, 'utf8'));
  const arr = Array.isArray(raw) ? raw : (raw.occupations || Object.values(raw));
  for (const o of arr) NEW_OCCUPATIONS[o.id] = o.eras || ALL_ERAS;
}

function tryGitShow(refPath) {
  try {
    return execFileSync('git', ['show', refPath], { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return null;
  }
}

// Extract existing places (with approximate kinds) directly from experiments/daily-life/cities/<era>/
// Prefers places.json (local or newest origin/round-eleven-cities*), falling back to places.js / town-places.js.
function loadCityPlaces(era) {
  const places = new Map(); // name -> Set(kinds)
  const add = (name, kind = 'other') => {
    if (!name || name.endsWith(' ')) return;
    if (!places.has(name)) places.set(name, new Set());
    places.get(name).add(kind);
  };

  const jsonRel = `experiments/daily-life/cities/${era}/places.json`;
  const jsonLocal = path.join(REPO, jsonRel);
  const jsonTxt = fs.existsSync(jsonLocal)
    ? fs.readFileSync(jsonLocal, 'utf8')
    : (tryGitShow(`origin/round-eleven-cities-bigger:${jsonRel}`) || tryGitShow(`origin/round-eleven-cities:${jsonRel}`));

  if (jsonTxt) {
    const raw = JSON.parse(jsonTxt);
    const list = Array.isArray(raw) ? raw : raw.places;
    for (const p of list) {
      add(p.name, p.kind);
      for (const a of (p.also || [])) add(p.name, a);
    }
    return places;
  }

  const jsRel = era === 'ming'
    ? 'experiments/daily-life/cities/ming/town-places.js'
    : `experiments/daily-life/cities/${era}/places.js`;
  const txt = tryGitShow(`origin/round-eleven-cities-bigger:${jsRel}`)
    || tryGitShow(`origin/round-eleven-cities:${jsRel}`)
    || fs.readFileSync(path.join(REPO, jsRel), 'utf8');

  // 1) add('kind', 'name', ...)
  for (const m of txt.matchAll(/add\(\s*'([^']+)'\s*,\s*'([^']+)'/g)) add(m[2], m[1]);
  // 2) ROOM / HOUSE / SHOP entries: ['kind', 'name', ...]
  for (const m of txt.matchAll(/:\s*\[\s*'([^']+)'\s*,\s*'([^']+)'/g)) add(m[2], m[1]);
  // 3) SHOP upstairs entries in ming: ..., 'home'|'wine'|'tea', 'name']
  for (const m of txt.matchAll(/,\s*'(home|wine|tea)'\s*,\s*'([^']+)'\s*\]/g)) add(m[2], m[1]);
  // 4) for-loops of ['name', x, y, ...] followed by add('kind', ...)
  for (const m of txt.matchAll(/for\s*\(const \[n[^\]]*\] of \[([\s\S]*?)\]\)\s*add\(\s*'([^']+)'/g)) {
    const kind = m[2];
    for (const s of m[1].matchAll(/\[\s*'([^']+)'/g)) add(s[1], kind);
  }
  // 5) explicit array literals like WARES / STALL / INN / REST
  for (const m of txt.matchAll(/\[\s*'([^']+)'\s*,\s*-?\d/g)) {
    if (!places.has(m[1])) add(m[1], /stall|mat with/i.test(m[1]) ? 'stall' : 'other');
  }
  for (const m of txt.matchAll(/INN\s*=\s*\{([\s\S]*?)\}/g)) {
    for (const s of m[1].matchAll(/:\s*'([^']+)'/g)) {
      add(s[1], 'wine'); add(s[1], 'lodge');
      add(s[1] + ', upstairs', 'wine');
    }
  }

  // Era-specific generated names from places.js logic
  if (era === 'chunqiu') {
    for (const n of ['the weaver’s house', 'the house of rice wine', 'the house of herbs and signs', 'the master’s casting house', 'the watch house over the gate', 'the winch room over the water gate', 'the hall on the terrace']) {
      add(n, n.includes('wine') ? 'wine' : n.includes('herbs') ? 'herbs' : n.includes('casting') ? 'smith' : n.includes('weaver') ? 'loom' : 'other');
    }
    add('a home', 'home');
    add('the well', 'well');
    add('a stall with fish', 'stall');
    add('a stall with pots', 'stall');
    add('a stall with cloth', 'stall');
    add('a stall with greens', 'stall');
  }
  if (era === 'six') {
    for (const w of ['greens', 'green pots', 'fish', 'cloth']) add('a mat with ' + w, 'stall');
  }
  if (era === 'tang') {
    for (const [n, k] of [
      ['a home', 'home'], ['a small wine house', 'wine'], ['a teacher’s house', 'school'],
      ['a potter’s house', 'pots'], ['a weaver’s home', 'home'], ['a musician’s home', 'home'],
      ['a home with a shrine', 'home'], ['a house that takes in travellers', 'lodge'],
      ['a silk stall', 'stall'], ['a fruit stall', 'stall'], ['a pottery stall', 'stall']
    ]) add(n, k);
  }
  if (era === 'ming') {
    for (const [n, k] of [
      ['a home', 'home'], ['a weaver’s home', 'home'], ['a scholar’s home', 'home'],
      ['the north study rooms', 'school'], ['the south study rooms', 'school'],
      ['the spice shop', 'stall'], ['the bedroom over the spice shop', 'home']
    ]) add(n, k);
  }
  if (era === 'late') {
    // TRADE shops from cities/late/places.js
    const trades = {
      tailor: 'cloth', incense: 'incense', noodles: 'food', shoes: 'workshop', pawn: 'store',
      rice: 'grain', medicine: 'herbs', books: 'books', iron: 'smith', cakes: 'food',
      tea: 'tea', china: 'pots', barber: 'workshop', wine: 'wine', lanterns: 'workshop',
      clocks: 'workshop', cloth: 'cloth', photo: 'workshop', foreign: 'stall',
      jars: 'pots', tobacco: 'stall', baskets: 'workshop', fish: 'stall'
    };
    for (const [t, k] of Object.entries(trades)) add(`the ${t} shop`, k);
    for (const [n, k] of [
      ['a house', 'home'], ['the tea house', 'tea'], ['the noodle kitchen', 'food'],
      ['the inn', 'lodge'], ['the dye house', 'home'], ['the school', 'school'],
      ['the temple', 'temple'], ['the puppet stage', 'theatre'], ['the court', 'office'],
      ['the warehouse', 'store'], ['the watchtower', 'camp'], ['the hall', 'hall'],
      ['the landing', 'quay'], ['the bank of the canal', 'water'], ['a stall in the street', 'stall'],
      ['the street to the west', 'edge'], ['the street to the east', 'edge'],
      ['the street to the south', 'edge'], ['the street to the north', 'edge'],
      ['the lane behind the houses', 'yard'], ['a street corner', 'square'],
      ['a quiet lane', 'yard'], ['the water jars', 'well'], ['the trees by the wall', 'garden'],
      ['the street', 'square'], ['the street gate', 'gate'], ['the lane with the washing', 'yard'],
      ['where a wall is being mended', 'site'], ['where the goods come in', 'quay'],
      ['the middle of the street', 'bridge'], ['a yard', 'yard']
    ]) add(n, k);
  }

  return places;
}

const CITY_PLACES = Object.fromEntries(ALL_ERAS.map(e => [e, loadCityPlaces(e)]));

const errors = [];
const warnings = [];
const err = msg => errors.push(msg);
const warn = msg => warnings.push(msg);

function readJSON(name) {
  const p = path.join(HERE, name);
  if (!fs.existsSync(p)) { err(`Missing file: ${name}`); return null; }
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); }
  catch (e) { err(`Invalid JSON in ${name}: ${e.message}`); return null; }
}

const people = readJSON('people.json') || [];
const days = readJSON('days.json') || [];
const moments = readJSON('moments.json') || [];
const missing = readJSON('missing.json') || [];

const strictAll = process.argv.includes('--strict-all');
const presentEras = [...new Set(people.map(p => p.era))];
if (strictAll) {
  for (const e of ALL_ERAS) if (!presentEras.includes(e)) err(`Missing era in people.json: ${e}`);
}

// ---- 1. Validate people.json
const peopleById = new Map();
const peopleByEra = Object.fromEntries(ALL_ERAS.map(e => [e, []]));

for (const p of people) {
  for (const f of ['id', 'era', 'name', 'zh', 'age', 'sex', 'job', 'family', 'home', 'wants', 'fears', 'secret', 'habit', 'likes', 'dislikes', 'knows', 'sure']) {
    if (p[f] === undefined || p[f] === null || p[f] === '') err(`people.json ${p.id || '?'}: missing field ${f}`);
  }
  if (!ALL_ERAS.includes(p.era)) { err(`people.json ${p.id}: invalid era ${p.era}`); continue; }
  if (peopleById.has(p.id)) err(`people.json: duplicate id ${p.id}`);
  peopleById.set(p.id, p);
  peopleByEra[p.era].push(p);

  if (!['M', 'F'].includes(p.sex)) err(`people.json ${p.id}: sex must be M or F`);
  if (typeof p.age !== 'number' || p.age < 5 || p.age > 95) err(`people.json ${p.id}: invalid age ${p.age}`);

  // Job check
  const inLife = Object.prototype.hasOwnProperty.call(JOBS, p.job);
  const inNew = Object.prototype.hasOwnProperty.call(NEW_OCCUPATIONS, p.job);
  if (!inLife && !inNew) {
    err(`people.json ${p.id}: unknown job "${p.job}"`);
  } else {
    if (inLife && ERAS[p.era].jobs[p.job] === 0) err(`people.json ${p.id}: job "${p.job}" is disabled (0) in eras.js for ${p.era}`);
    if (!inLife && inNew && !NEW_OCCUPATIONS[p.job].includes(p.era)) err(`people.json ${p.id}: occupation "${p.job}" is not valid in era ${p.era}`);
    if (p.job === 'tea_keeper' || p.job === 'tea_whisker') {
      if (!ERAS[p.era].tea) err(`people.json ${p.id}: tea job "${p.job}" in non-tea era ${p.era}`);
    }
    if (p.job === 'rickshaw' || p.job === 'policeman' || p.job === 'newsboy' || p.job === 'barber') {
      if (p.era !== 'late') err(`people.json ${p.id}: 1910 job "${p.job}" in era ${p.era}`);
    }
    if (p.job === 'diviner' && !['shang', 'chunqiu'].includes(p.era)) err(`people.json ${p.id}: diviner invalid in ${p.era}`);
    if (p.job === 'monk' && ['shang', 'chunqiu', 'qin', 'han'].includes(p.era)) err(`people.json ${p.id}: Buddhist monk job not in ${p.era} eras.js`);
  }

  // Home place check
  if (!CITY_PLACES[p.era].has(p.home)) {
    err(`people.json ${p.id}: home "${p.home}" does not exist in ${p.era} places`);
  }

  if (!['read', 'usual', 'guess'].includes(p.sure)) err(`people.json ${p.id}: invalid sure "${p.sure}"`);
  if (p.sure === 'read' && !(typeof p.source === 'string' && /^https?:\/\//.test(p.source))) {
    err(`people.json ${p.id}: sure="read" requires an http(s) URL in source`);
  }
}

for (const e of presentEras) {
  const list = peopleByEra[e];
  if (list.length !== 12) err(`people.json: era ${e} has ${list.length} people (expected 12)`);
  const fCount = list.filter(p => p.sex === 'F').length;
  const mCount = list.filter(p => p.sex === 'M').length;
  if (fCount < 3 || mCount < 3) err(`people.json: era ${e} sex balance poor (${mCount}M/${fCount}F)`);
  if (!list.some(p => p.age <= 22)) err(`people.json: era ${e} needs at least one young person (<=22)`);
  if (!list.some(p => p.age >= 55)) err(`people.json: era ${e} needs at least one elder (>=55)`);
  for (const p of list) {
    if (!Array.isArray(p.knows) || p.knows.length < 2) err(`people.json ${p.id}: knows must list at least 2 ids`);
    for (const k of (p.knows || [])) {
      if (k === p.id) err(`people.json ${p.id}: cannot list self in knows`);
      else if (!peopleById.has(k)) err(`people.json ${p.id}: unknown id "${k}" in knows`);
      else if (peopleById.get(k).era !== p.era) err(`people.json ${p.id}: knows "${k}" is from another era`);
    }
  }
}

// ---- Helper: curfew interval overlap check
function overlapsCurfew(from, to, curfew) {
  if (!curfew) return false;
  const [cStart, cEnd] = curfew;
  if (cStart > cEnd) {
    // e.g. [20, 5] -> [20, 24] and [0, 5]
    return (Math.max(from, cStart) < Math.min(to, 24)) || (Math.max(from, 0) < Math.min(to, cEnd));
  }
  return Math.max(from, cStart) < Math.min(to, cEnd);
}

function insideFestivalNight(from, to, feast) {
  if (!feast || !feast.night) return false;
  const [a, b] = feast.hours;
  if (b > 24) {
    return (from >= a && to <= 24) || (from >= 0 && to <= b - 24);
  }
  return from >= a && to <= b;
}

// ---- 2. Validate days.json
const daysByPerson = new Map();
for (const d of days) {
  if (!peopleById.has(d.person)) { err(`days.json: unknown person "${d.person}"`); continue; }
  if (daysByPerson.has(d.person)) err(`days.json: duplicate schedule for ${d.person}`);
  daysByPerson.set(d.person, d);

  const person = peopleById.get(d.person);
  if (d.era !== person.era) err(`days.json ${d.person}: era mismatch (${d.era} vs ${person.era})`);
  const eraObj = ERAS[person.era];
  const feastObj = eraObj.festivals.find(f => f.id === d.feast_id);
  if (!feastObj) err(`days.json ${d.person}: unknown feast_id "${d.feast_id}" for era ${person.era}`);

  for (const dt of DAY_TYPES) {
    const steps = d[dt];
    if (!Array.isArray(steps) || steps.length === 0) { err(`days.json ${d.person}.${dt}: missing steps`); continue; }
    if (steps[0].from !== 0) err(`days.json ${d.person}.${dt}: first step must start at 0 (got ${steps[0].from})`);
    if (steps[steps.length - 1].to !== 24) err(`days.json ${d.person}.${dt}: last step must end at 24 (got ${steps[steps.length - 1].to})`);

    let mealHits = 0;
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      if (typeof s.from !== 'number' || typeof s.to !== 'number' || s.from >= s.to) {
        err(`days.json ${d.person}.${dt}[${i}]: invalid interval [${s.from}, ${s.to}]`);
      }
      if (i > 0 && Math.abs(s.from - steps[i - 1].to) > 1e-6) {
        err(`days.json ${d.person}.${dt}[${i}]: gap or overlap between ${steps[i - 1].to} and ${s.from}`);
      }
      if (!CITY_PLACES[person.era].has(s.place)) {
        err(`days.json ${d.person}.${dt}[${i}]: unknown place "${s.place}" in ${person.era}`);
      }
      if (!Object.prototype.hasOwnProperty.call(ACTS, s.does)) {
        err(`days.json ${d.person}.${dt}[${i}]: unknown action "${s.does}" (not in life.js ACTS)`);
      }
      if (!Array.isArray(s.with)) {
        err(`days.json ${d.person}.${dt}[${i}]: with must be an array`);
      } else {
        for (const w of s.with) {
          if (w === d.person) err(`days.json ${d.person}.${dt}[${i}]: self in with`);
          else if (!peopleById.has(w)) err(`days.json ${d.person}.${dt}[${i}]: unknown id "${w}" in with`);
          else if (peopleById.get(w).era !== person.era) err(`days.json ${d.person}.${dt}[${i}]: cross-era id "${w}" in with`);
        }
      }
      if (s.does === 'sleep_side') {
        if (s.says !== null && s.says !== undefined) warn(`days.json ${d.person}.${dt}[${i}]: sleeping step has says`);
      } else {
        if (!s.says || typeof s.says.en !== 'string' || !s.says.en.trim() || typeof s.says.zh !== 'string' || !s.says.zh.trim()) {
          err(`days.json ${d.person}.${dt}[${i}]: non-sleeping step must have says { en, zh }`);
        }
      }

      // Curfew check
      if (eraObj.curfew && s.place !== person.home && overlapsCurfew(s.from, s.to, eraObj.curfew)) {
        const isNightFeast = dt === 'feast' && insideFestivalNight(s.from, s.to, feastObj);
        const isNightWorker = NIGHT_JOBS.has(person.job);
        const hasReason = typeof s.curfew_reason === 'string' && s.curfew_reason.trim().length > 0;
        if (!isNightFeast && !isNightWorker && !hasReason) {
          err(`days.json ${d.person}.${dt}[${i}]: outside home ("${s.place}") during curfew ${JSON.stringify(eraObj.curfew)} at [${s.from}, ${s.to}] without curfew_reason`);
        }
      }

      // Market hours check for market/stall selling
      const kinds = CITY_PLACES[person.era].get(s.place) || new Set();
      const isMarketOnly = (kinds.has('market') || kinds.has('stall')) && !kinds.has('wine') && !kinds.has('tea') && !kinds.has('food') && !kinds.has('lodge');
      if (isMarketOnly && ['sell', 'call_wares', 'haggle'].includes(s.does) && dt !== 'trouble') {
        const [mA, mB] = eraObj.market;
        const ok = (s.from >= mA - 0.5 && s.to <= Math.min(24, mB)) || (mB > 24 && s.from >= 0 && s.to <= mB - 24);
        if (!ok) {
          err(`days.json ${d.person}.${dt}[${i}]: market trading "${s.does}" at "${s.place}" [${s.from}, ${s.to}] outside market hours ${JSON.stringify(eraObj.market)}`);
        }
      }

      // Meal count near era meal windows
      if (['eat', 'toast'].includes(s.does)) {
        const nearMeal = eraObj.meals.some(([ma, mb]) => Math.max(s.from, ma - 1.5) < Math.min(s.to, mb + 1.5));
        if (nearMeal) mealHits++;
      }
    }
    if (dt !== 'trouble' && mealHits < 1) {
      err(`days.json ${d.person}.${dt}: no meal (eat/toast) near era meal hours ${JSON.stringify(eraObj.meals)}`);
    }
  }
}

for (const p of people) {
  if (!daysByPerson.has(p.id)) err(`days.json: missing schedules for ${p.id}`);
}

// ---- 2b. Verify mutual meetings in days.json
for (const d of days) {
  for (const dt of DAY_TYPES) {
    for (const s of (d[dt] || [])) {
      for (const otherId of (s.with || [])) {
        const otherDay = daysByPerson.get(otherId);
        if (!otherDay) continue;
        const match = (otherDay[dt] || []).some(os =>
          os.place === s.place &&
          (os.with || []).includes(d.person) &&
          Math.max(s.from, os.from) < Math.min(s.to, os.to)
        );
        if (!match) {
          err(`days.json meeting mismatch: ${d.person}.${dt} [${s.from}-${s.to}] at "${s.place}" with ${otherId} has no matching overlapping step in ${otherId}.${dt}`);
        }
      }
    }
  }
}

// ---- 3. Validate moments.json
const momentIds = new Set();
const momentsByEra = Object.fromEntries(ALL_ERAS.map(e => [e, []]));
for (const m of moments) {
  if (momentIds.has(m.id)) err(`moments.json: duplicate id ${m.id}`);
  momentIds.add(m.id);
  if (!ALL_ERAS.includes(m.era)) { err(`moments.json ${m.id}: invalid era ${m.era}`); continue; }
  momentsByEra[m.era].push(m);
  if (!CITY_PLACES[m.era].has(m.place)) err(`moments.json ${m.id}: unknown place "${m.place}" in ${m.era}`);
  if (!Array.isArray(m.hours) || m.hours.length !== 2 || m.hours[0] >= m.hours[1] || m.hours[0] < 0 || m.hours[1] > 24) {
    err(`moments.json ${m.id}: invalid hours ${JSON.stringify(m.hours)}`);
  } else {
    const eraObj = ERAS[m.era];
    if (eraObj.curfew && overlapsCurfew(m.hours[0], m.hours[1], eraObj.curfew)) {
      const allNight = (m.who || []).every(id => peopleById.get(id) && (NIGHT_JOBS.has(peopleById.get(id).job) || peopleById.get(id).home === m.place));
      if (!allNight && !m.curfew_reason) {
        err(`moments.json ${m.id}: hours ${JSON.stringify(m.hours)} overlap curfew ${JSON.stringify(eraObj.curfew)} without curfew_reason`);
      }
    }
  }
  if (!Array.isArray(m.who) || m.who.length < 2 || m.who.length > 5) {
    err(`moments.json ${m.id}: who must have 2 to 5 ids`);
  } else {
    if (new Set(m.who).size !== m.who.length) err(`moments.json ${m.id}: duplicate id in who`);
    for (const id of m.who) {
      if (!peopleById.has(id)) err(`moments.json ${m.id}: unknown id "${id}" in who`);
      else if (peopleById.get(id).era !== m.era) err(`moments.json ${m.id}: cross-era id "${id}" in who`);
    }
  }
  if (!Array.isArray(m.lines) || m.lines.length < 2) {
    err(`moments.json ${m.id}: must have at least 2 spoken lines`);
  } else {
    for (const l of m.lines) {
      if (!(m.who || []).includes(l.speaker)) err(`moments.json ${m.id}: speaker "${l.speaker}" not in who`);
      if (!l.en || !l.zh) err(`moments.json ${m.id}: line missing en or zh`);
    }
  }
  if (!m.what_happens || !m.if_player_steps_in) err(`moments.json ${m.id}: missing what_happens or if_player_steps_in`);
  if (!['read', 'usual', 'guess'].includes(m.sure)) err(`moments.json ${m.id}: invalid sure "${m.sure}"`);
  if (m.sure === 'read' && !(typeof m.source === 'string' && /^https?:\/\//.test(m.source))) {
    err(`moments.json ${m.id}: sure="read" requires http(s) URL`);
  }
}

for (const e of presentEras) {
  if (momentsByEra[e].length !== 10) err(`moments.json: era ${e} has ${momentsByEra[e].length} moments (expected 10)`);
}

// ---- 4. Validate missing.json
if (!Array.isArray(missing)) {
  err('missing.json: must be a JSON array');
} else {
  for (const [i, item] of missing.entries()) {
    if (!ALL_ERAS.includes(item.era)) err(`missing.json[${i}]: invalid era ${item.era}`);
    if (!['action', 'place'].includes(item.kind)) err(`missing.json[${i}]: kind must be action or place`);
    if (item.kind === 'action' && !Object.prototype.hasOwnProperty.call(ACTS, item.used_instead)) {
      err(`missing.json[${i}]: used_instead action "${item.used_instead}" not in ACTS`);
    }
    if (item.kind === 'place' && item.era && !CITY_PLACES[item.era]?.has(item.used_instead)) {
      err(`missing.json[${i}]: used_instead place "${item.used_instead}" not in ${item.era} places`);
    }
  }
}

// ---- 5. Validate society.md and side-stories.md
const societyPath = path.join(HERE, 'society.md');
if (fs.existsSync(societyPath)) {
  const soc = fs.readFileSync(societyPath, 'utf8');
  for (const e of presentEras) {
    if (!new RegExp(`^## .+\\(\`${e}\`,`, 'm').test(soc)) err(`society.md: missing heading for era \`${e}\``);
  }
} else {
  err('Missing file: society.md');
}

const storiesPath = path.join(HERE, 'side-stories.md');
if (fs.existsSync(storiesPath)) {
  const st = fs.readFileSync(storiesPath, 'utf8');
  for (const e of presentEras) {
    const matches = [...st.matchAll(new RegExp(`^### ${e}-0[1-5]:`, 'gm'))];
    if (matches.length !== 5) err(`side-stories.md: era ${e} has ${matches.length} side stories (expected 5)`);
  }
  // Midnight Manor limit: at most 1 story in late, 0 in other eras
  const storyBlocks = st.split(/^### /m).slice(1);
  let manorInLate = 0;
  for (const blk of storyBlocks) {
    const m = blk.match(/^([a-z]+)-0[1-5]:/);
    if (!m) continue;
    const era = m[1];
    // ignore the Thread line when checking whether Midnight Manor appears inside the story
    const body = blk.replace(/^- \*\*Thread[\s\S]*$/m, '');
    if (/Midnight Manor|子夜深宅/i.test(body)) {
      if (era !== 'late') err(`side-stories.md: Midnight Manor appears in non-1910 story (${m[0]})`);
      else manorInLate++;
    }
  }
  if (manorInLate > 1) err(`side-stories.md: Midnight Manor appears in ${manorInLate} 1910 stories (max 1)`);
} else {
  err('Missing file: side-stories.md');
}

// ---- 6. Anachronism check on JSON data per era
const FORBIDDEN_BY_ERA = {
  shang: [/\bcoins?\b/i, /\bcash\b/i, /銅錢|半兩|五銖/, /\btea\b/i, /茶/, /\bpaper\b/i, /紙/, /\biron\b/i, /鐵/, /\bchairs?\b/i, /椅子/, /chilli|chili|maize|tobacco|辣椒|玉米|菸草|煙草|番薯/i],
  chunqiu: [/\btea\b/i, /茶/, /\bpaper\b/i, /紙/, /\bchairs?\b/i, /椅子/, /chilli|chili|maize|tobacco|辣椒|玉米|菸草|煙草|番薯/i],
  qin: [/\btea\b/i, /茶/, /\bpaper\b/i, /紙/, /\bchairs?\b/i, /椅子/, /chilli|chili|maize|tobacco|辣椒|玉米|菸草|煙草|番薯/i],
  han: [/\btea\b/i, /茶/, /\bchairs?\b/i, /椅子/, /chilli|chili|maize|tobacco|辣椒|玉米|菸草|煙草|番薯/i],
  six: [/\bchairs?\b/i, /椅子/, /chilli|chili|maize|tobacco|辣椒|玉米|菸草|煙草|番薯/i],
  tang: [/\bchairs?\b/i, /椅子/, /chilli|chili|maize|tobacco|辣椒|玉米|菸草|煙草|番薯/i],
  song: [/\bteapot\b/i, /茶壺/, /chilli|chili|maize|tobacco|sweet potato|辣椒|玉米|菸草|煙草|番薯/i],
  ming: [/chilli|chili|maize|tobacco|sweet potato|辣椒|玉米|菸草|煙草|番薯/i],
  late: []
};

function scanAnachronisms(era, label, obj) {
  const txt = JSON.stringify(obj);
  for (const re of (FORBIDDEN_BY_ERA[era] || [])) {
    if (re.test(txt)) err(`Anachronism (${era}) in ${label}: matched ${re}`);
  }
}
for (const p of people) scanAnachronisms(p.era, `people.json:${p.id}`, p);
for (const d of days) scanAnachronisms(d.era, `days.json:${d.person}`, d);
for (const m of moments) scanAnachronisms(m.era, `moments.json:${m.id}`, m);

// ---- Summary
console.log(`Checked eras: ${presentEras.join(', ')} (${presentEras.length}/9)`);
console.log(`Counts: ${people.length} people, ${days.length} day sets (${days.length * 5} schedules), ${moments.length} moments, ${missing.length} missing entries`);
if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  for (const w of warnings) console.log('  WARN:', w);
}
if (errors.length) {
  console.error(`FAIL — ${errors.length} error(s):`);
  for (const e of errors) console.error('  ERR:', e);
  process.exit(1);
} else {
  console.log('OK — No faults.');
}
