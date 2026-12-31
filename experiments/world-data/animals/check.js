#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const DIR = __dirname;
const ROOT = path.resolve(DIR, '..', '..', '..');

const ERAS = ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'];
const ANIMALS = [
  'ox', 'water buffalo', 'cow', 'camel', 'donkey', 'goat', 'sheep',
  'pig', 'dog', 'hen', 'rooster', 'duck', 'goose', 'horse'
];
const GEAR = [
  'bridle', 'halter', 'yoke', 'harness', 'cloth', 'pad',
  'saddle', 'stirrups', 'pack', 'baskets', 'sacks'
];

const FITS = new Set(['yes', 'rare', 'no']);
const NUMBERS = new Set(['none', 'few', 'some', 'many']);
const PLACES = new Set(['gate', 'market', 'road', 'field', 'river', 'yard', 'temple', 'palace']);
const SURE = new Set(['read', 'usual', 'guess']);

const ANIMAL_KEYS = [
  'era', 'animal', 'fits', 'number', 'where', 'does',
  'who_with', 'coats', 'wears', 'sure', 'source', 'note'
];
const VEHICLE_KEYS = [
  'era', 'thing', 'fits', 'pulled_by', 'who_uses', 'sure', 'source', 'note'
];

function readRepoFile(relPath, fallbackRef) {
  const full = path.join(ROOT, relPath);
  if (fs.existsSync(full)) return fs.readFileSync(full, 'utf8');
  if (fallbackRef) {
    try {
      return execSync(`git show ${fallbackRef}:${relPath}`, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (_) {
      // fall through
    }
  }
  throw new Error(`Could not read ${relPath} locally or from ${fallbackRef}`);
}

function loadValidCoats() {
  const beastsSrc = readRepoFile('experiments/moves/beasts.js');
  const horsesSrc = readRepoFile('experiments/moves/horses.js');
  const colourMatch = beastsSrc.match(/export const COLOURS = (\{[\s\S]*?\});/);
  const coatMatch = horsesSrc.match(/export const COATS = (\{[\s\S]*?\});/);
  if (!colourMatch || !coatMatch) throw new Error('Could not parse COLOURS or COATS');
  const COLOURS = Function(`return (${colourMatch[1]});`)();
  const COATS = Function(`return (${coatMatch[1]});`)();

  const map = {};
  for (const a of ANIMALS) {
    if (a === 'horse') {
      map[a] = new Set(Object.keys(COATS));
    } else if (a === 'water buffalo') {
      map[a] = new Set(['buffalo']);
    } else if (a === 'ox') {
      map[a] = new Set(Object.keys(COLOURS.ox).filter(c => c !== 'buffalo'));
    } else {
      map[a] = new Set(Object.keys(COLOURS[a] || {}));
    }
  }
  return map;
}

function loadValidVehicles() {
  const ridesSrc = readRepoFile('experiments/moves/rides.js');
  const m = ridesSrc.match(/export const VEHICLES = \{([\s\S]*?)\n\};/);
  if (!m) throw new Error('Could not parse VEHICLES from rides.js');
  const keys = [];
  for (const match of m[1].matchAll(/(?:^|[,{\n])\s*([a-z0-9_]+)\s*:\s*\(\)\s*=>/g)) {
    keys.push(match[1]);
  }
  if (!keys.length) throw new Error('Found 0 vehicle keys in rides.js');
  return keys;
}

function loadValidWearPerAnimal() {
  const horsePy = readRepoFile('experiments/moves/horse.py');
  const beastPy = readRepoFile('experiments/moves/beast_wear.py');

  const horseWearMatch = horsePy.match(/dict\(([^)]+)\)\.items\(\):\s*WEAR\[k\]/);
  const horseWears = new Set();
  if (horseWearMatch) {
    for (const m of horseWearMatch[1].matchAll(/([a-z_]+)\s*=/g)) horseWears.add(m[1]);
  }
  if (!horseWears.size) throw new Error('Could not parse horse.py WEAR keys');

  // Verify expected wear names exist in beast_wear.py
  for (const w of ['halter', 'yoke', 'horns', 'cloth', 'pad', 'baskets', 'sacks', 'pack']) {
    if (!beastPy.includes(`"${w}"`)) throw new Error(`Expected "${w}" in beast_wear.py`);
  }

  return {
    ox: new Set(['halter', 'yoke']),
    'water buffalo': new Set(['horns', 'halter', 'yoke']),
    cow: new Set(['halter']),
    camel: new Set(['halter', 'cloth', 'pad', 'pack']),
    donkey: new Set(['halter', 'cloth', 'pad', 'baskets', 'sacks']),
    goat: new Set(['halter']),
    sheep: new Set(),
    pig: new Set(),
    dog: new Set(),
    hen: new Set(),
    rooster: new Set(),
    duck: new Set(),
    goose: new Set(),
    horse: horseWears
  };
}

function loadValidJobs() {
  const lifeSrc = readRepoFile('experiments/daily-life/life.js', 'origin/claude/project-thread-5lecbg');
  const m = lifeSrc.match(/export const JOBS = \{([\s\S]*?)\n\};/);
  if (!m) throw new Error('Could not parse JOBS from life.js');
  const jobs = new Set();
  for (const match of m[1].matchAll(/(?:^|[\n,]\s*)([a-z_]+)\s*:\s*(?:\{\s*group:|keep\()/g)) {
    jobs.add(match[1]);
  }
  if (jobs.size < 50) throw new Error(`Expected 70+ jobs from life.js, got ${jobs.size}`);
  return jobs;
}

function checkKeys(obj, expected, label, errors) {
  const got = Object.keys(obj);
  for (const k of expected) {
    if (!(k in obj)) errors.push(`${label}: missing field "${k}"`);
  }
  for (const k of got) {
    if (!expected.includes(k)) errors.push(`${label}: unexpected field "${k}"`);
  }
}

function checkSureAndSource(obj, label, errors) {
  if (!SURE.has(obj.sure)) {
    errors.push(`${label}: invalid sure "${obj.sure}"`);
    return;
  }
  if (obj.sure === 'read') {
    if (typeof obj.source !== 'string' || !/^https:\/\/[^\s]+$/.test(obj.source)) {
      errors.push(`${label}: sure="read" requires a valid https:// source URL`);
    }
  } else if (obj.source !== null) {
    errors.push(`${label}: sure="${obj.sure}" should have source=null (got "${obj.source}")`);
  }
}

function checkJobList(list, field, validJobs, fits, label, errors) {
  if (!Array.isArray(list) || list.length === 0) {
    errors.push(`${label}: ${field} must be a non-empty array`);
    return;
  }
  const seen = new Set();
  for (const j of list) {
    if (typeof j !== 'string' || (j !== 'nobody' && !validJobs.has(j))) {
      errors.push(`${label}: invalid job "${j}" in ${field}`);
    }
    if (seen.has(j)) errors.push(`${label}: duplicate job "${j}" in ${field}`);
    seen.add(j);
  }
  if (fits === 'no' && (list.length !== 1 || list[0] !== 'nobody')) {
    errors.push(`${label}: fits="no" must have ${field}=["nobody"]`);
  }
}

function main() {
  const errors = [];
  const validCoats = loadValidCoats();
  const rideVehicles = loadValidVehicles();
  const validWears = loadValidWearPerAnimal();
  const validJobs = loadValidJobs();

  const ALL_THINGS = [...rideVehicles, ...GEAR];

  const animals = JSON.parse(fs.readFileSync(path.join(DIR, 'animals.json'), 'utf8'));
  const vehicles = JSON.parse(fs.readFileSync(path.join(DIR, 'vehicles.json'), 'utf8'));

  if (!Array.isArray(animals)) errors.push('animals.json must be an array');
  if (!Array.isArray(vehicles)) errors.push('vehicles.json must be an array');

  // 1. Validate animals.json
  const animalByEra = new Map();
  for (let i = 0; i < animals.length; i++) {
    const row = animals[i];
    const label = `animals[${i}] (${row.era}/${row.animal})`;
    checkKeys(row, ANIMAL_KEYS, label, errors);

    if (!ERAS.includes(row.era)) errors.push(`${label}: invalid era`);
    if (!ANIMALS.includes(row.animal)) errors.push(`${label}: invalid animal`);

    const key = `${row.era}::${row.animal}`;
    if (animalByEra.has(key)) errors.push(`${label}: duplicate era+animal entry`);
    animalByEra.set(key, row);

    if (!FITS.has(row.fits)) errors.push(`${label}: invalid fits "${row.fits}"`);
    if (!NUMBERS.has(row.number)) errors.push(`${label}: invalid number "${row.number}"`);
    if (row.fits === 'no' && row.number !== 'none') errors.push(`${label}: fits="no" must have number="none"`);
    if (row.fits !== 'no' && row.number === 'none') errors.push(`${label}: fits="${row.fits}" cannot have number="none"`);

    if (!Array.isArray(row.where)) {
      errors.push(`${label}: where must be an array`);
    } else {
      const seenP = new Set();
      for (const p of row.where) {
        if (!PLACES.has(p)) errors.push(`${label}: invalid place "${p}"`);
        if (seenP.has(p)) errors.push(`${label}: duplicate place "${p}"`);
        seenP.add(p);
      }
      if (row.fits === 'no' && row.where.length > 0) errors.push(`${label}: fits="no" must have empty where`);
      if (row.fits !== 'no' && row.where.length === 0) errors.push(`${label}: fits="${row.fits}" must have at least one place`);
    }

    if (typeof row.does !== 'string' || !row.does.trim()) errors.push(`${label}: does must be non-empty string`);
    if (typeof row.note !== 'string' || !row.note.trim()) errors.push(`${label}: note must be non-empty string`);

    checkJobList(row.who_with, 'who_with', validJobs, row.fits, label, errors);

    if (!Array.isArray(row.coats)) {
      errors.push(`${label}: coats must be an array`);
    } else {
      const allowed = validCoats[row.animal] || new Set();
      const seenC = new Set();
      for (const c of row.coats) {
        if (!allowed.has(c)) errors.push(`${label}: invalid coat "${c}" for ${row.animal}`);
        if (seenC.has(c)) errors.push(`${label}: duplicate coat "${c}"`);
        seenC.add(c);
      }
      if (row.fits === 'no' && row.coats.length > 0) errors.push(`${label}: fits="no" must have empty coats`);
      if (row.fits !== 'no' && row.coats.length === 0) errors.push(`${label}: fits="${row.fits}" must list coats`);
      if (row.animal === 'pig' && row.coats.includes('pink')) {
        errors.push(`${label}: traditional Chinese pigs should not use modern "pink" coat`);
      }
    }

    if (!Array.isArray(row.wears)) {
      errors.push(`${label}: wears must be an array`);
    } else {
      const allowedW = validWears[row.animal] || new Set();
      const seenW = new Set();
      for (const w of row.wears) {
        if (!allowedW.has(w)) errors.push(`${label}: invalid wear "${w}" for ${row.animal}`);
        if (seenW.has(w)) errors.push(`${label}: duplicate wear "${w}"`);
        seenW.add(w);
      }
      if (row.fits === 'no' && row.wears.length > 0) errors.push(`${label}: fits="no" must have empty wears`);
      if (row.animal === 'water buffalo' && row.fits !== 'no' && !row.wears.includes('horns')) {
        errors.push(`${label}: water buffalo must include "horns" in wears`);
      }
    }

    checkSureAndSource(row, label, errors);
  }

  for (const era of ERAS) {
    for (const animal of ANIMALS) {
      if (!animalByEra.has(`${era}::${animal}`)) {
        errors.push(`animals.json missing entry for ${era}/${animal}`);
      }
    }
  }

  // 2. Validate vehicles.json
  const vehicleByEra = new Map();
  const ANIMAL_SET = new Set(ANIMALS);
  const THING_SET = new Set(ALL_THINGS);

  for (let i = 0; i < vehicles.length; i++) {
    const row = vehicles[i];
    const label = `vehicles[${i}] (${row.era}/${row.thing})`;
    checkKeys(row, VEHICLE_KEYS, label, errors);

    if (!ERAS.includes(row.era)) errors.push(`${label}: invalid era`);
    if (!THING_SET.has(row.thing)) errors.push(`${label}: unknown thing "${row.thing}"`);

    const key = `${row.era}::${row.thing}`;
    if (vehicleByEra.has(key)) errors.push(`${label}: duplicate era+thing entry`);
    vehicleByEra.set(key, row);

    if (!FITS.has(row.fits)) errors.push(`${label}: invalid fits "${row.fits}"`);

    if (!Array.isArray(row.pulled_by)) {
      errors.push(`${label}: pulled_by must be an array`);
    } else {
      const seenA = new Set();
      for (const a of row.pulled_by) {
        if (!ANIMAL_SET.has(a)) errors.push(`${label}: invalid animal "${a}" in pulled_by`);
        if (seenA.has(a)) errors.push(`${label}: duplicate animal "${a}" in pulled_by`);
        seenA.add(a);
        const aRow = animalByEra.get(`${row.era}::${a}`);
        if (aRow && aRow.fits === 'no') {
          errors.push(`${label}: pulled_by includes "${a}" which has fits="no" in ${row.era}`);
        }
      }
      if (row.fits === 'no' && row.pulled_by.length > 0) {
        errors.push(`${label}: fits="no" must have empty pulled_by`);
      }
      if (row.fits !== 'no' && row.thing !== 'millstone' && row.pulled_by.length === 0) {
        errors.push(`${label}: fits="${row.fits}" must list animals in pulled_by`);
      }
    }

    checkJobList(row.who_uses, 'who_uses', validJobs, row.fits, label, errors);
    if (typeof row.note !== 'string' || !row.note.trim()) errors.push(`${label}: note must be non-empty string`);
    checkSureAndSource(row, label, errors);
  }

  for (const era of ERAS) {
    for (const thing of ALL_THINGS) {
      if (!vehicleByEra.has(`${era}::${thing}`)) {
        errors.push(`vehicles.json missing entry for ${era}/${thing}`);
      }
    }
  }

  // 3. Cross-file & historical sanity checks
  const WEAR_MESH_GEAR = new Set(GEAR.filter(g => g !== 'stirrups'));
  for (const row of animals) {
    for (const w of row.wears) {
      if (w === 'horns') continue; // anatomical mesh in beast_wear.py
      const vRow = vehicleByEra.get(`${row.era}::${w}`);
      if (!vRow) {
        errors.push(`cross-check: wear "${w}" on ${row.era}/${row.animal} missing from vehicles.json`);
      } else if (vRow.fits === 'no') {
        errors.push(`cross-check: ${row.era}/${row.animal} wears "${w}", but vehicles.json has fits="no"`);
      }
    }
  }
  for (const vRow of vehicles) {
    if (!WEAR_MESH_GEAR.has(vRow.thing) || vRow.fits === 'no') continue;
    for (const a of vRow.pulled_by) {
      const aRow = animalByEra.get(`${vRow.era}::${a}`);
      if (aRow && !aRow.wears.includes(vRow.thing)) {
        errors.push(`cross-check: vehicles.json ${vRow.era}/${vRow.thing} lists "${a}", but animals.json ${vRow.era}/${a} omits "${vRow.thing}" from wears`);
      }
    }
  }

  for (const era of ['shang', 'chunqiu', 'qin', 'han']) {
    const st = vehicleByEra.get(`${era}::stirrups`);
    const sa = vehicleByEra.get(`${era}::saddle`);
    if (st && st.fits !== 'no') errors.push(`history: stirrups should be "no" in ${era}`);
    if (sa && sa.fits !== 'no') errors.push(`history: wooden-tree stirruped saddle should be "no" in ${era}`);
  }
  for (const era of ['shang', 'chunqiu', 'qin', 'han', 'six']) {
    const pl = vehicleByEra.get(`${era}::plough`);
    if (pl && pl.fits !== 'no') errors.push(`history: curved-shaft plough should be "no" in ${era}`);
  }
  for (const era of ['shang', 'chunqiu']) {
    for (const a of ['camel', 'donkey']) {
      const ar = animalByEra.get(`${era}::${a}`);
      if (ar && ar.fits !== 'no') errors.push(`history: ${a} should be "no" in ${era}`);
    }
  }

  if (errors.length) {
    console.error(`FAILED with ${errors.length} error(s):`);
    for (const e of errors) console.error(' - ' + e);
    process.exit(1);
  }

  const readA = animals.filter(r => r.sure === 'read').length;
  const readV = vehicles.filter(r => r.sure === 'read').length;
  console.log(`OK: ${animals.length} animal entries (${ERAS.length} eras x ${ANIMALS.length} animals, ${readA} read)`);
  console.log(`OK: ${vehicles.length} vehicle/gear entries (${ERAS.length} eras x ${ALL_THINGS.length} things [${rideVehicles.length} vehicles + ${GEAR.length} gear], ${readV} read)`);
  console.log(`OK: validated against ${validJobs.size} life.js jobs, rides.js, beasts.js, horses.js, beast_wear.py, horse.py`);
}

main();
