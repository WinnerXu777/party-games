#!/usr/bin/env node
'use strict';

// Validates goods.json, money.json, and new-jobs.json against experiments/daily-life/.
// Run from anywhere: node experiments/world-data/goods/check.js

const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const EXPECTED_ERAS = ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'];
const VALID_KINDS = new Set([
  'raw', 'grain', 'food', 'drink', 'fuel', 'material', 'cloth',
  'vessel', 'tool', 'medicine', 'ritual', 'household', 'culture', 'transport',
]);
const VALID_SURE = new Set(['read', 'usual', 'guess']);
const ID_RE = /^[a-z][a-z0-9_]*$/;
const URL_RE = /^https?:\/\/[^\s/$.?#].[^\s]*$/;

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

async function main() {
  const dir = __dirname;
  const dailyLifeDir = path.resolve(dir, '../../daily-life');

  const { JOBS } = await import(pathToFileURL(path.join(dailyLifeDir, 'life.js')).href);
  const { ERAS } = await import(pathToFileURL(path.join(dailyLifeDir, 'eras.js')).href);
  const { plain } = await import(pathToFileURL(path.join(dailyLifeDir, 'cities/plain.js')).href);

  const faults = [];
  const fail = (msg) => faults.push(msg);

  // 1. Verify expected eras against daily-life/eras.js
  const eraKeys = Object.keys(ERAS);
  if (JSON.stringify(eraKeys) !== JSON.stringify(EXPECTED_ERAS)) {
    fail(`Expected eras ${EXPECTED_ERAS.join(',')} differ from daily-life/eras.js (${eraKeys.join(',')})`);
  }
  const validEras = new Set(EXPECTED_ERAS);
  const eraIndex = new Map(EXPECTED_ERAS.map((e, i) => [e, i]));

  // 2. Collect all valid place kinds from daily-life/cities/plain.js
  const town = plain();
  const validPlaces = new Set(town.places.map((p) => p.kind));

  // 3. Load data files
  const goodsDoc = readJson(path.join(dir, 'goods.json'));
  const moneyDoc = readJson(path.join(dir, 'money.json'));
  const newJobsDoc = readJson(path.join(dir, 'new-jobs.json'));

  const goods = Array.isArray(goodsDoc.goods) ? goodsDoc.goods : null;
  const moneyEras = Array.isArray(moneyDoc.eras) ? moneyDoc.eras : null;
  const newJobs = Array.isArray(newJobsDoc.jobs) ? newJobsDoc.jobs : null;

  if (!goods) fail('goods.json must contain a "goods" array');
  if (!moneyEras) fail('money.json must contain an "eras" array');
  if (!newJobs) fail('new-jobs.json must contain a "jobs" array');

  if (faults.length) {
    report(faults);
    process.exit(1);
  }

  // 4. Validate new-jobs.json
  const existingJobs = new Set(Object.keys(JOBS));
  const newJobIds = new Set();
  for (const job of newJobs) {
    if (typeof job.id !== 'string' || !ID_RE.test(job.id)) {
      fail(`new-jobs.json: invalid job id "${job.id}"`);
      continue;
    }
    if (newJobIds.has(job.id)) fail(`new-jobs.json: duplicate job id "${job.id}"`);
    if (existingJobs.has(job.id)) fail(`new-jobs.json: "${job.id}" already exists in daily-life/life.js JOBS`);
    newJobIds.add(job.id);

    if (typeof job.name !== 'string' || !job.name.trim()) fail(`new-jobs.json: "${job.id}" missing name`);
    if (typeof job.zh !== 'string' || !job.zh.trim()) fail(`new-jobs.json: "${job.id}" missing zh`);
    if (typeof job.does !== 'string' || !job.does.trim() || job.does.includes('\n')) {
      fail(`new-jobs.json: "${job.id}" must have a single-line "does" description`);
    }
  }
  const allJobs = new Set([...existingJobs, ...newJobIds]);

  // 5. Validate money.json
  const seenMoneyEras = new Set();
  for (const entry of moneyEras) {
    if (!validEras.has(entry.era)) {
      fail(`money.json: invalid era "${entry.era}"`);
      continue;
    }
    if (seenMoneyEras.has(entry.era)) fail(`money.json: duplicate era "${entry.era}"`);
    seenMoneyEras.add(entry.era);

    if (entry.era === 'shang' && entry.uses_coins !== false) {
      fail('money.json: shang must have uses_coins: false (Shang does not use coins)');
    }
    if (entry.era !== 'shang' && typeof entry.uses_coins !== 'boolean') {
      fail(`money.json: "${entry.era}" must have boolean uses_coins`);
    }
    if (!entry.primary || typeof entry.primary.name !== 'string' || !entry.primary.name.trim()) {
      fail(`money.json: "${entry.era}" missing primary payment medium`);
    } else {
      if (typeof entry.primary.units_per_grain_day !== 'number' || entry.primary.units_per_grain_day <= 0) {
        fail(`money.json: "${entry.era}" primary.units_per_grain_day must be > 0`);
      }
      if (!['read', 'guess'].includes(entry.primary.rate_sure)) {
        fail(`money.json: "${entry.era}" primary.rate_sure must be "read" or "guess"`);
      }
    }
    if (!Array.isArray(entry.denominations) || entry.denominations.length === 0) {
      fail(`money.json: "${entry.era}" must list at least one denomination`);
    }
    if (typeof entry.how_paid !== 'string' || !entry.how_paid.trim()) {
      fail(`money.json: "${entry.era}" missing how_paid summary`);
    }
    if (!VALID_SURE.has(entry.sure)) {
      fail(`money.json: "${entry.era}" invalid sure "${entry.sure}"`);
    }
    if (entry.sure === 'read' && (typeof entry.source !== 'string' || !URL_RE.test(entry.source))) {
      fail(`money.json: "${entry.era}" is marked "read" but lacks a valid URL source`);
    }
    if (entry.source !== null && (typeof entry.source !== 'string' || !URL_RE.test(entry.source))) {
      fail(`money.json: "${entry.era}" has malformed source "${entry.source}"`);
    }
  }
  for (const e of EXPECTED_ERAS) {
    if (!seenMoneyEras.has(e)) fail(`money.json: missing era "${e}"`);
  }

  // 6. Validate goods.json structure, IDs, eras, places, makers
  const byId = new Map();
  const usedNewJobs = new Set();

  for (let idx = 0; idx < goods.length; idx++) {
    const g = goods[idx];
    const tag = `goods[${idx}] (${g && g.id})`;

    if (typeof g.id !== 'string' || !ID_RE.test(g.id)) {
      fail(`${tag}: id must be lowercase snake_case starting with a letter`);
      continue;
    }
    if (byId.has(g.id)) {
      fail(`${tag}: duplicate good id "${g.id}"`);
      continue;
    }
    byId.set(g.id, g);

    if (typeof g.name !== 'string' || !g.name.trim()) fail(`${tag}: missing name`);
    if (typeof g.zh !== 'string' || !g.zh.trim()) fail(`${tag}: missing zh`);
    if (!VALID_KINDS.has(g.kind)) fail(`${tag}: invalid kind "${g.kind}"`);
    if (typeof g.unit !== 'string' || !g.unit.trim()) fail(`${tag}: missing unit`);

    // eras
    if (!Array.isArray(g.eras) || g.eras.length === 0) {
      fail(`${tag}: eras must be a non-empty array`);
    } else {
      let prevIdx = -1;
      const seenE = new Set();
      for (const e of g.eras) {
        if (!validEras.has(e)) {
          fail(`${tag}: unknown era "${e}"`);
        } else {
          if (seenE.has(e)) fail(`${tag}: duplicate era "${e}"`);
          seenE.add(e);
          const curIdx = eraIndex.get(e);
          if (curIdx <= prevIdx) fail(`${tag}: eras must be in chronological order`);
          prevIdx = curIdx;
        }
      }
    }

    // made_by
    if (!Array.isArray(g.made_by) || g.made_by.length === 0) {
      fail(`${tag}: made_by must be a non-empty array`);
    } else {
      const seenM = new Set();
      for (const m of g.made_by) {
        if (typeof m !== 'string' || !allJobs.has(m)) {
          fail(`${tag}: unknown maker job "${m}" (not in daily-life JOBS or new-jobs.json)`);
        }
        if (seenM.has(m)) fail(`${tag}: duplicate maker "${m}"`);
        seenM.add(m);
        if (newJobIds.has(m)) usedNewJobs.add(m);
      }
    }

    // made_at, sold_at
    for (const field of ['made_at', 'sold_at']) {
      if (!Array.isArray(g[field]) || g[field].length === 0) {
        fail(`${tag}: ${field} must be a non-empty array`);
      } else {
        const seenP = new Set();
        for (const p of g[field]) {
          if (typeof p !== 'string' || !validPlaces.has(p)) {
            fail(`${tag}: unknown place "${p}" in ${field} (not in cities/plain.js)`);
          }
          if (seenP.has(p)) fail(`${tag}: duplicate place "${p}" in ${field}`);
          seenP.add(p);
        }
      }
    }

    if (typeof g.from_outside !== 'boolean') fail(`${tag}: from_outside must be boolean`);
    if (typeof g.batch !== 'number' || !Number.isFinite(g.batch) || g.batch <= 0) fail(`${tag}: batch must be > 0`);
    if (typeof g.work_hours !== 'number' || !Number.isFinite(g.work_hours) || g.work_hours <= 0) fail(`${tag}: work_hours must be > 0`);
    if (typeof g.food_days !== 'number' || !Number.isFinite(g.food_days) || g.food_days < 0) fail(`${tag}: food_days must be >= 0`);
    if (g.spoils_days !== null && (typeof g.spoils_days !== 'number' || !Number.isFinite(g.spoils_days) || g.spoils_days <= 0)) {
      fail(`${tag}: spoils_days must be null or > 0`);
    }
    if (typeof g.carry !== 'number' || !Number.isFinite(g.carry) || g.carry <= 0) fail(`${tag}: carry must be > 0`);

    // uses
    if (g.kind === 'tool') {
      if (typeof g.uses !== 'number' || !Number.isInteger(g.uses) || g.uses <= 0) {
        fail(`${tag}: tool must have positive integer uses`);
      }
    } else if (g.uses !== null) {
      fail(`${tag}: non-tool must have uses: null`);
    }

    // months
    if (g.months !== null) {
      if (!Array.isArray(g.months) || g.months.length === 0) {
        fail(`${tag}: months must be null or a non-empty array of integers 1..12`);
      } else {
        let prevM = 0;
        for (const m of g.months) {
          if (!Number.isInteger(m) || m < 1 || m > 12) fail(`${tag}: invalid month ${m}`);
          if (m <= prevM) fail(`${tag}: months must be strictly ascending without duplicates`);
          prevM = m;
        }
      }
    }

    // base_value, value_sure, sure, source
    if (typeof g.base_value !== 'number' || !Number.isFinite(g.base_value) || g.base_value <= 0) {
      fail(`${tag}: base_value must be > 0`);
    }
    if (!['read', 'guess'].includes(g.value_sure)) {
      fail(`${tag}: value_sure must be "read" or "guess"`);
    }
    if (!VALID_SURE.has(g.sure)) {
      fail(`${tag}: sure must be "read", "usual", or "guess"`);
    }
    if ((g.sure === 'read' || g.value_sure === 'read') && (typeof g.source !== 'string' || !URL_RE.test(g.source))) {
      fail(`${tag}: marked "read" without a valid URL source`);
    }
    if (g.source !== null && (typeof g.source !== 'string' || !URL_RE.test(g.source))) {
      fail(`${tag}: malformed source "${g.source}"`);
    }

    if (!Array.isArray(g.ingredients)) {
      fail(`${tag}: ingredients must be an array`);
    }
  }

  // Check every new job is actually referenced
  for (const j of newJobIds) {
    if (!usedNewJobs.has(j)) {
      fail(`new-jobs.json: job "${j}" is not used in goods.json`);
    }
  }

  // 7. Validate ingredients exist, era compatibility, positive crafting margin, and raw usage
  const usedAsIngredient = new Set();
  for (const g of byId.values()) {
    if (!Array.isArray(g.ingredients)) continue;
    const seenIng = new Set();
    let inputValue = 0;
    let allIngExist = true;

    for (const item of g.ingredients) {
      if (!item || typeof item.id !== 'string' || typeof item.qty !== 'number' || !Number.isFinite(item.qty) || item.qty <= 0) {
        fail(`${g.id}: malformed ingredient ${JSON.stringify(item)}`);
        allIngExist = false;
        continue;
      }
      if (seenIng.has(item.id)) fail(`${g.id}: duplicate ingredient "${item.id}"`);
      seenIng.add(item.id);

      const dep = byId.get(item.id);
      if (!dep) {
        fail(`${g.id}: ingredient "${item.id}" does not exist in goods.json`);
        allIngExist = false;
        continue;
      }
      usedAsIngredient.add(item.id);
      inputValue += dep.base_value * item.qty;

      // Every era of g must be supported by every ingredient
      const depEras = new Set(dep.eras);
      for (const e of g.eras) {
        if (!depEras.has(e)) {
          fail(`${g.id}: available in era "${e}", but ingredient "${dep.id}" is not`);
        }
      }
    }

    if (g.ingredients.length > 0 && allIngExist) {
      const outputValue = g.base_value * g.batch;
      if (outputValue <= inputValue) {
        fail(`${g.id}: batch output value (${outputValue.toFixed(2)}) <= ingredient cost (${inputValue.toFixed(2)})`);
      }
    }
  }

  // 8. Detect dependency cycles (direct or indirect: no good can require itself)
  // 0 = unvisited, 1 = visiting (on stack), 2 = done
  const color = new Map();
  const stack = [];
  function dfs(id) {
    color.set(id, 1);
    stack.push(id);
    const g = byId.get(id);
    if (g && Array.isArray(g.ingredients)) {
      for (const item of g.ingredients) {
        if (!byId.has(item.id)) continue;
        const c = color.get(item.id) || 0;
        if (c === 1) {
          const cycleStart = stack.indexOf(item.id);
          const cycle = [...stack.slice(cycleStart), item.id].join(' -> ');
          fail(`Cycle detected in ingredients: ${cycle}`);
        } else if (c === 0) {
          dfs(item.id);
        }
      }
    }
    stack.pop();
    color.set(id, 2);
  }
  for (const id of byId.keys()) {
    if ((color.get(id) || 0) === 0) dfs(id);
  }

  // 9. Print summary and exit
  if (faults.length > 0) {
    report(faults);
    process.exit(1);
  }

  const byEra = Object.fromEntries(EXPECTED_ERAS.map((e) => [e, 0]));
  const bySure = { read: 0, usual: 0, guess: 0 };
  const byValSure = { read: 0, guess: 0 };
  let rawCount = 0;
  let craftedCount = 0;

  for (const g of byId.values()) {
    for (const e of g.eras) byEra[e]++;
    bySure[g.sure]++;
    byValSure[g.value_sure]++;
    if (g.ingredients.length === 0) rawCount++;
    else craftedCount++;
  }

  console.log(`OK: ${goods.length} goods (${rawCount} raw, ${craftedCount} crafted), ${newJobs.length} new jobs, ${moneyEras.length} money eras.`);
  console.log(`Valid reference sets: ${EXPECTED_ERAS.length} eras, ${validPlaces.size} place kinds, ${existingJobs.size} existing jobs.`);
  console.log(`Goods per era: ${EXPECTED_ERAS.map((e) => `${e}=${byEra[e]}`).join(', ')}`);
  console.log(`Certainty (sure): read=${bySure.read}, usual=${bySure.usual}, guess=${bySure.guess}`);
  console.log(`Value certainty (value_sure): read=${byValSure.read}, guess=${byValSure.guess}`);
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
