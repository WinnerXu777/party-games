#!/usr/bin/env node
'use strict';

// Validates existing-jobs.json (Part A) and occupations.json (Part B)
// against experiments/daily-life/ and experiments/world-data/goods/.
// Run from anywhere: node experiments/world-data/occupations/check.js

const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const EXPECTED_ERAS = ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'];
const VALID_PAID_BY = new Set(['own_sales', 'day_wage', 'salary', 'household', 'alms']);
const VALID_SURE = new Set(['read', 'usual', 'guess']);
const VALID_STATUS = new Set(['humble', 'common', 'respected', 'high']);
const PART_A_KEYS = ['needs', 'makes', 'tools', 'paid_by', 'pay_per_day', 'train_days', 'share', 'sure', 'source'];
const ID_RE = /^[a-z][a-z0-9_]*$/;
const URL_RE = /^https?:\/\/[^\s/$.?#].[^\s]*$/;

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

async function main() {
  const dir = __dirname;
  const dailyLifeDir = path.resolve(dir, '../../daily-life');
  const goodsDir = path.resolve(dir, '../goods');

  const { JOBS, ACTS } = await import(pathToFileURL(path.join(dailyLifeDir, 'life.js')).href);
  const { ERAS } = await import(pathToFileURL(path.join(dailyLifeDir, 'eras.js')).href);
  const { plain } = await import(pathToFileURL(path.join(dailyLifeDir, 'cities/plain.js')).href);

  const goodsDoc = readJson(path.join(goodsDir, 'goods.json'));
  const newJobsDoc = readJson(path.join(goodsDir, 'new-jobs.json'));

  const faults = [];
  const fail = (msg) => faults.push(msg);

  // Reference sets
  const eraKeys = Object.keys(ERAS);
  if (JSON.stringify(eraKeys) !== JSON.stringify(EXPECTED_ERAS)) {
    fail(`Expected eras ${EXPECTED_ERAS.join(',')} differ from daily-life/eras.js (${eraKeys.join(',')})`);
  }
  const validEras = new Set(EXPECTED_ERAS);
  const eraIndex = new Map(EXPECTED_ERAS.map((e, i) => [e, i]));
  const validPlaces = new Set(plain().places.map((p) => p.kind));
  const validActs = new Set(Object.keys(ACTS));
  const validGroups = new Set(Object.values(JOBS).map((j) => j.group));
  const existingJobIds = new Set(Object.keys(JOBS));
  const goodsById = new Map(goodsDoc.goods.map((g) => [g.id, g]));
  const requiredNewJobs = new Set(newJobsDoc.jobs.map((j) => j.id));

  // Load Part A & Part B
  const existingJobs = readJson(path.join(dir, 'existing-jobs.json'));
  const occDoc = readJson(path.join(dir, 'occupations.json'));
  const occupations = Array.isArray(occDoc.occupations) ? occDoc.occupations : null;

  if (!existingJobs || typeof existingJobs !== 'object' || Array.isArray(existingJobs)) {
    fail('existing-jobs.json must be a JSON object keyed by job id');
  }
  if (!occupations) {
    fail('occupations.json must contain an "occupations" array');
  }
  if (faults.length) {
    report(faults);
    process.exit(1);
  }

  function validateEconomyFields(tag, obj, strictKeys) {
    if (strictKeys) {
      const keys = Object.keys(obj);
      for (const k of PART_A_KEYS) {
        if (!(k in obj)) fail(`${tag}: missing required field "${k}"`);
      }
      for (const k of keys) {
        if (!PART_A_KEYS.includes(k)) fail(`${tag}: unexpected extra field "${k}"`);
      }
    }

    for (const field of ['needs', 'makes']) {
      if (!Array.isArray(obj[field])) {
        fail(`${tag}: ${field} must be an array`);
      } else {
        const seen = new Set();
        for (const item of obj[field]) {
          if (!item || typeof item.id !== 'string' || typeof item.qty !== 'number' || !Number.isFinite(item.qty) || item.qty <= 0) {
            fail(`${tag}: malformed ${field} entry ${JSON.stringify(item)}`);
            continue;
          }
          if (seen.has(item.id)) fail(`${tag}: duplicate good "${item.id}" in ${field}`);
          seen.add(item.id);
          if (!goodsById.has(item.id)) fail(`${tag}: unknown good "${item.id}" in ${field}`);
        }
      }
    }

    if (Array.isArray(obj.needs) && Array.isArray(obj.makes) && obj.needs.length > 0 && obj.makes.length > 0) {
      const allExist = [...obj.needs, ...obj.makes].every((x) => goodsById.has(x.id));
      if (allExist) {
        const inVal = obj.needs.reduce((s, i) => s + goodsById.get(i.id).base_value * i.qty, 0);
        const outVal = obj.makes.reduce((s, i) => s + goodsById.get(i.id).base_value * i.qty, 0);
        if (outVal <= inVal) {
          fail(`${tag}: daily makes value (${outVal.toFixed(2)}) <= needs value (${inVal.toFixed(2)})`);
        }
      }
    }

    if (!Array.isArray(obj.tools)) {
      fail(`${tag}: tools must be an array`);
    } else {
      const seenT = new Set();
      for (const t of obj.tools) {
        if (typeof t !== 'string' || !goodsById.has(t)) fail(`${tag}: unknown tool good "${t}"`);
        if (seenT.has(t)) fail(`${tag}: duplicate tool "${t}"`);
        seenT.add(t);
      }
    }

    if (!VALID_PAID_BY.has(obj.paid_by)) {
      fail(`${tag}: invalid paid_by "${obj.paid_by}"`);
    }
    if (typeof obj.pay_per_day !== 'number' || !Number.isFinite(obj.pay_per_day) || obj.pay_per_day < 0) {
      fail(`${tag}: pay_per_day must be a number >= 0`);
    }
    if (typeof obj.train_days !== 'number' || !Number.isInteger(obj.train_days) || obj.train_days < 0) {
      fail(`${tag}: train_days must be an integer >= 0`);
    }
    if (typeof obj.share !== 'number' || !Number.isFinite(obj.share) || obj.share < 0) {
      fail(`${tag}: share must be a number >= 0`);
    }
    if (!VALID_SURE.has(obj.sure)) {
      fail(`${tag}: invalid sure "${obj.sure}"`);
    }
    if (obj.sure === 'read' && (typeof obj.source !== 'string' || !URL_RE.test(obj.source))) {
      fail(`${tag}: marked "read" without a valid URL source`);
    }
    if (obj.source !== null && (typeof obj.source !== 'string' || !URL_RE.test(obj.source))) {
      fail(`${tag}: malformed source "${obj.source}"`);
    }
  }

  // 1. Validate Part A: existing-jobs.json covers every job in JOBS
  for (const id of existingJobIds) {
    if (!(id in existingJobs)) {
      fail(`existing-jobs.json: missing job "${id}" from daily-life/life.js JOBS`);
    }
  }
  for (const [id, entry] of Object.entries(existingJobs)) {
    if (!existingJobIds.has(id)) {
      fail(`existing-jobs.json: unknown job "${id}" not in daily-life/life.js JOBS`);
      continue;
    }
    validateEconomyFields(`existing-jobs.${id}`, entry, true);
  }

  // 2. Validate Part B: occupations.json
  if (occupations.length !== 60) {
    fail(`occupations.json: expected 60 new occupations, found ${occupations.length}`);
  }

  const newOccIds = new Set();
  for (let i = 0; i < occupations.length; i++) {
    const o = occupations[i];
    const tag = `occupations[${i}] (${o && o.id})`;
    if (typeof o.id !== 'string' || !ID_RE.test(o.id)) {
      fail(`${tag}: id must be lowercase snake_case starting with a letter`);
      continue;
    }
    if (existingJobIds.has(o.id)) {
      fail(`${tag}: id "${o.id}" already exists in daily-life/life.js JOBS`);
    }
    if (newOccIds.has(o.id)) {
      fail(`${tag}: duplicate occupation id "${o.id}"`);
    }
    newOccIds.add(o.id);
  }

  const allJobIds = new Set([...existingJobIds, ...newOccIds]);
  const perEra = Object.fromEntries(EXPECTED_ERAS.map((e) => [e, 0]));
  const newPlaces = new Set();

  for (let i = 0; i < occupations.length; i++) {
    const o = occupations[i];
    const tag = `occupations[${i}] (${o && o.id})`;
    validateEconomyFields(tag, o, false);

    if (typeof o.name !== 'string' || !o.name.trim()) fail(`${tag}: missing name`);
    if (typeof o.zh !== 'string' || !o.zh.trim()) fail(`${tag}: missing zh`);
    if (!validGroups.has(o.group)) fail(`${tag}: invalid group "${o.group}"`);
    if (!VALID_STATUS.has(o.status)) fail(`${tag}: invalid status "${o.status}"`);

    if (!Array.isArray(o.hours) || o.hours.length !== 2 || typeof o.hours[0] !== 'number' || typeof o.hours[1] !== 'number' || o.hours[0] < 0 || o.hours[0] >= o.hours[1] || o.hours[1] > 30) {
      fail(`${tag}: hours must be [start, end] with 0 <= start < end <= 30`);
    }

    if (o.learns_from !== null && (typeof o.learns_from !== 'string' || !allJobIds.has(o.learns_from))) {
      fail(`${tag}: learns_from "${o.learns_from}" must be null or a valid job id`);
    }

    // workplace & new_place
    if (typeof o.workplace !== 'string' || !ID_RE.test(o.workplace)) {
      fail(`${tag}: workplace must be a snake_case string`);
    } else if (o.new_place === true) {
      if (validPlaces.has(o.workplace)) {
        fail(`${tag}: new_place is true, but "${o.workplace}" already exists in cities/plain.js`);
      }
      newPlaces.add(o.workplace);
    } else if (o.new_place === false || o.new_place === undefined) {
      if (!validPlaces.has(o.workplace)) {
        fail(`${tag}: workplace "${o.workplace}" not in cities/plain.js (mark new_place: true if new)`);
      }
    } else {
      fail(`${tag}: new_place must be boolean`);
    }

    // eras
    if (!Array.isArray(o.eras) || o.eras.length === 0) {
      fail(`${tag}: eras must be a non-empty array`);
    } else {
      let prev = -1;
      const seenE = new Set();
      for (const e of o.eras) {
        if (!validEras.has(e)) {
          fail(`${tag}: unknown era "${e}"`);
        } else {
          if (seenE.has(e)) fail(`${tag}: duplicate era "${e}"`);
          seenE.add(e);
          const idx = eraIndex.get(e);
          if (idx <= prev) fail(`${tag}: eras must be in chronological order`);
          prev = idx;
          perEra[e]++;
        }
      }

      // Check era compatibility with needs & makes
      for (const field of ['needs', 'makes']) {
        if (!Array.isArray(o[field])) continue;
        for (const item of o[field]) {
          const gd = goodsById.get(item.id);
          if (!gd) continue;
          const gdEras = new Set(gd.eras);
          for (const e of o.eras) {
            if (!gdEras.has(e)) {
              fail(`${tag}: active in era "${e}", but ${field} good "${item.id}" is not available in "${e}"`);
            }
          }
        }
      }
    }

    // tasks (3 to 5, acts strictly from ACTS)
    if (!Array.isArray(o.tasks) || o.tasks.length < 3 || o.tasks.length > 5) {
      fail(`${tag}: tasks must have 3 to 5 items`);
    } else {
      for (let ti = 0; ti < o.tasks.length; ti++) {
        const tk = o.tasks[ti];
        if (!tk || typeof tk.act !== 'string' || !validActs.has(tk.act)) {
          fail(`${tag}: task[${ti}] has invalid movement act "${tk && tk.act}" (not in daily-life ACTS)`);
        }
        if (typeof tk.at !== 'string' || (tk.at !== 'work' && !validPlaces.has(tk.at) && tk.at !== o.workplace)) {
          fail(`${tag}: task[${ti}] has invalid place "${tk && tk.at}"`);
        }
        if (!Array.isArray(tk.min) || tk.min.length !== 2 || tk.min[0] <= 0 || tk.min[0] > tk.min[1]) {
          fail(`${tag}: task[${ti}] min must be [lo, hi] with 0 < lo <= hi`);
        }
      }
    }
  }

  // Ensure every job from goods/new-jobs.json is included
  for (const id of requiredNewJobs) {
    if (!newOccIds.has(id)) {
      fail(`occupations.json: missing job "${id}" from experiments/world-data/goods/new-jobs.json`);
    }
  }

  // Ensure at least 8 new jobs per era
  for (const e of EXPECTED_ERAS) {
    if (perEra[e] < 8) {
      fail(`occupations.json: era "${e}" has only ${perEra[e]} new occupations (minimum 8 required)`);
    }
  }

  if (faults.length > 0) {
    report(faults);
    process.exit(1);
  }

  const sureA = { read: 0, usual: 0, guess: 0 };
  for (const e of Object.values(existingJobs)) sureA[e.sure]++;
  const sureB = { read: 0, usual: 0, guess: 0 };
  for (const o of occupations) sureB[o.sure]++;

  console.log(`OK: ${Object.keys(existingJobs).length} existing jobs (Part A) + ${occupations.length} new occupations (Part B).`);
  console.log(`All ${requiredNewJobs.size} jobs from goods/new-jobs.json are included.`);
  console.log(`New occupations per era: ${EXPECTED_ERAS.map((e) => `${e}=${perEra[e]}`).join(', ')}`);
  console.log(`New workplaces (${newPlaces.size}): ${[...newPlaces].join(', ')}`);
  console.log(`Part A sure: read=${sureA.read}, usual=${sureA.usual}, guess=${sureA.guess}`);
  console.log(`Part B sure: read=${sureB.read}, usual=${sureB.usual}, guess=${sureB.guess}`);
  console.log('No faults.');
}

function report(faults) {
  console.error(`FAILED with ${faults.length} fault(s):`);
  for (const f of faults) console.error(`  - ${f}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
