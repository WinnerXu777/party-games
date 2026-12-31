#!/usr/bin/env node
// Validator for experiments/world-data/lines/lines.json
// Checks schema, unique ids, no empty text, no duplicates, en <= 90 chars,
// valid jobs and eras, allowed blanks with en/zh parity, coverage counts,
// and era/style guardrails.

const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const DIR = __dirname;
const DAILY_DIR = path.resolve(DIR, '../../daily-life');

const EXPECTED_ERAS = ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'];
const ERA_INDEX = new Map(EXPECTED_ERAS.map((e, i) => [e, i]));
const ALLOWED_BLANKS = new Set(['name', 'good', 'price', 'place']);
const JOB_SITUATIONS = ['greeting', 'selling', 'busy', 'tired', 'happy', 'annoyed'];
const TOWN_SITUATIONS = new Set(['weather', 'festival', 'price', 'rumour']);
const REQUIRED_FIELDS = ['id', 'situation', 'job', 'eras', 'mood', 'en', 'zh'];

const errors = [];
const fail = (msg) => errors.push(msg);

function extractBlanks(text, label) {
  const found = [];
  const scrubbed = text.replace(/\{([^{}]*)\}/g, (_, key) => {
    if (!ALLOWED_BLANKS.has(key)) {
      fail(`${label}: disallowed blank "{${key}}"`);
    }
    found.push(key);
    return '';
  });
  if (scrubbed.includes('{') || scrubbed.includes('}')) {
    fail(`${label}: unmatched brace in "${text}"`);
  }
  return found.sort();
}

async function main() {
  const [{ JOBS }, { ERAS }, { DEED }] = await Promise.all([
    import(pathToFileURL(path.join(DAILY_DIR, 'life.js')).href),
    import(pathToFileURL(path.join(DAILY_DIR, 'eras.js')).href),
    import(pathToFileURL(path.join(DAILY_DIR, 'memory.js')).href),
  ]);

  const eraKeys = Object.keys(ERAS);
  if (eraKeys.length !== EXPECTED_ERAS.length || !EXPECTED_ERAS.every((e, i) => eraKeys[i] === e)) {
    fail(`eras.js keys (${eraKeys.join(', ')}) do not match expected eras (${EXPECTED_ERAS.join(', ')})`);
  }

  const linesPath = path.join(DIR, 'lines.json');
  const lines = JSON.parse(fs.readFileSync(linesPath, 'utf8'));
  if (!Array.isArray(lines)) {
    fail('lines.json must be a JSON array');
    reportAndExit(0);
  }

  const seenIds = new Set();
  const seenEn = new Map();
  const seenZh = new Map();

  // Track coverage
  const jobSituations = new Map(); // job -> Set(situation)
  const deedCounts = new Map(); // deed -> { self, heard }
  for (const d of Object.keys(DEED)) deedCounts.set(d, { self: 0, heard: 0 });
  let townCount = 0;
  const townByType = { weather: 0, festival: 0, price: 0, rumour: 0 };

  const idRe = /^[a-z][a-z0-9_]*$/;
  const kanaRe = /[\u3040-\u30ff]/;
  const shangForbiddenEn = /\b(tea|teahouse|coin|coins|cash|iron|paper|lantern|lanterns|firecracker|firecrackers|mooncake|mooncakes|dice|dime|tab|boots|brick|bricks|tile|tiles|wok|newspaper|rickshaw|steam)\b/i;
  const shangForbiddenZh = /(茶|錢|荷包|鐵|紙|燈籠|爆竹|月餅|骰子|下棋|磚|瓦|鍋|油鍋|報紙|黃包車|洋車)/;
  const modernForbiddenEn = /\b(ok|okay|bucks|dime|dollars|phone|email|boss|taxicab|coffee|plastic|internet|video|taxi|car)\b/i;
  const modernForbiddenZh = /(手機|電話|電腦|老闆娘|咖啡|塑料|計程車|汽車|美元|人民幣|倒騰|稅費)/;
  const preTeaForbiddenEn = /\b(tea|teahouse)\b/i;
  const preTeaForbiddenZh = /(茶)/;

  lines.forEach((line, idx) => {
    const tag = `line[${idx}] (${line && line.id ? line.id : 'no-id'})`;
    if (!line || typeof line !== 'object' || Array.isArray(line)) {
      fail(`${tag}: entry must be an object`);
      return;
    }

    for (const k of REQUIRED_FIELDS) {
      if (!(k in line)) fail(`${tag}: missing field "${k}"`);
    }
    for (const k of Object.keys(line)) {
      if (!REQUIRED_FIELDS.includes(k)) fail(`${tag}: unexpected field "${k}"`);
    }

    // id
    if (typeof line.id !== 'string' || !idRe.test(line.id)) {
      fail(`${tag}: id must be snake_case ASCII`);
    } else if (seenIds.has(line.id)) {
      fail(`${tag}: duplicate id "${line.id}"`);
    } else {
      seenIds.add(line.id);
    }

    // situation & mood
    for (const field of ['situation', 'mood', 'en', 'zh']) {
      if (typeof line[field] !== 'string' || line[field].trim().length === 0) {
        fail(`${tag}: "${field}" must be a non-empty string`);
      }
    }

    // job
    if (line.job !== null) {
      if (typeof line.job !== 'string' || !(line.job in JOBS)) {
        fail(`${tag}: invalid job "${line.job}" (not in JOBS)`);
      }
    }

    // eras
    if (!Array.isArray(line.eras) || line.eras.length === 0) {
      fail(`${tag}: "eras" must be a non-empty array`);
    } else {
      const seenEra = new Set();
      let prevIdx = -1;
      for (const e of line.eras) {
        if (!ERA_INDEX.has(e)) {
          fail(`${tag}: invalid era "${e}"`);
        } else {
          if (seenEra.has(e)) fail(`${tag}: duplicate era "${e}"`);
          seenEra.add(e);
          const curIdx = ERA_INDEX.get(e);
          if (curIdx < prevIdx) fail(`${tag}: eras not in chronological order (${line.eras.join(', ')})`);
          prevIdx = curIdx;
        }
      }

      // Check job availability against eras.js overrides where a job is explicitly set to 0
      if (line.job && line.job in JOBS) {
        for (const e of line.eras) {
          const eraObj = ERAS[e];
          if (eraObj && eraObj.jobs && eraObj.jobs[line.job] === 0) {
            fail(`${tag}: job "${line.job}" has weight 0 in era "${e}" per eras.js`);
          }
        }
        if (line.job === 'tea_keeper') {
          for (const e of line.eras) {
            if (!ERAS[e].tea) fail(`${tag}: tea_keeper listed in non-tea era "${e}"`);
          }
        }
      }
    }

    // English length <= 90 chars
    if (typeof line.en === 'string') {
      if (line.en.length > 90) {
        fail(`${tag}: en exceeds 90 chars (${line.en.length}): "${line.en}"`);
      }
      const normEn = line.en.trim().toLowerCase();
      if (seenEn.has(normEn)) {
        fail(`${tag}: duplicate en text with ${seenEn.get(normEn)}`);
      } else {
        seenEn.set(normEn, line.id);
      }
    }

    // Chinese duplicates and script hygiene
    if (typeof line.zh === 'string') {
      const normZh = line.zh.trim();
      if (seenZh.has(normZh)) {
        fail(`${tag}: duplicate zh text with ${seenZh.get(normZh)}`);
      } else {
        seenZh.set(normZh, line.id);
      }
      if (kanaRe.test(line.zh)) {
        fail(`${tag}: Japanese kana found in zh: "${line.zh}"`);
      }
    }

    // Blanks parity
    if (typeof line.en === 'string' && typeof line.zh === 'string') {
      const enBlanks = extractBlanks(line.en, `${tag} en`);
      const zhBlanks = extractBlanks(line.zh, `${tag} zh`);
      if (enBlanks.join(',') !== zhBlanks.join(',')) {
        fail(`${tag}: blank mismatch — en has [${enBlanks.join(', ')}], zh has [${zhBlanks.join(', ')}]`);
      }

      // Era & style guardrails
      if (modernForbiddenEn.test(line.en) || modernForbiddenZh.test(line.zh)) {
        fail(`${tag}: modern wording detected in "${line.en}" / "${line.zh}"`);
      }
      if (Array.isArray(line.eras) && line.eras.includes('shang')) {
        if (shangForbiddenEn.test(line.en) || shangForbiddenZh.test(line.zh)) {
          fail(`${tag}: Shang anachronism detected in "${line.en}" / "${line.zh}"`);
        }
      }
      if (Array.isArray(line.eras) && line.eras.some((e) => !ERAS[e]?.tea)) {
        if (preTeaForbiddenEn.test(line.en) || preTeaForbiddenZh.test(line.zh)) {
          fail(`${tag}: tea reference in non-tea era (${line.eras.join(', ')}): "${line.en}" / "${line.zh}"`);
        }
      }
    }

    // Classify for coverage counts
    if (line.job !== null && JOB_SITUATIONS.includes(line.situation)) {
      if (!jobSituations.has(line.job)) jobSituations.set(line.job, new Set());
      if (jobSituations.get(line.job).has(line.situation)) {
        fail(`${tag}: duplicate situation "${line.situation}" for job "${line.job}"`);
      }
      jobSituations.get(line.job).add(line.situation);
    } else if (typeof line.situation === 'string' && line.situation.startsWith('deed:')) {
      const parts = line.situation.split(':');
      if (parts.length !== 3 || !(parts[1] in DEED) || !['self', 'heard'].includes(parts[2])) {
        fail(`${tag}: invalid deed situation "${line.situation}"`);
      } else {
        deedCounts.get(parts[1])[parts[2]] += 1;
      }
    } else if (TOWN_SITUATIONS.has(line.situation)) {
      townCount += 1;
      townByType[line.situation] += 1;
    } else {
      fail(`${tag}: unrecognised situation "${line.situation}" (job=${line.job})`);
    }
  });

  // Check coverage requirements
  if (jobSituations.size < 30) {
    fail(`Expected at least 30 common jobs, found ${jobSituations.size}`);
  }
  for (const [job, sits] of jobSituations.entries()) {
    for (const s of JOB_SITUATIONS) {
      if (!sits.has(s)) fail(`Job "${job}" is missing situation "${s}"`);
    }
  }

  for (const [deed, counts] of deedCounts.entries()) {
    if (counts.self !== 4 || counts.heard !== 4) {
      fail(`Deed "${deed}" must have 4 self and 4 heard lines (got self=${counts.self}, heard=${counts.heard})`);
    }
  }

  if (townCount !== 40) {
    fail(`Expected 40 weather/festival/price/rumour lines, found ${townCount}`);
  }
  for (const [k, v] of Object.entries(townByType)) {
    if (v === 0) fail(`Town situation "${k}" has 0 lines`);
  }

  reportAndExit(lines.length, jobSituations.size, deedCounts.size, townByType);
}

function reportAndExit(total, jobCount = 0, deedCount = 0, townByType = {}) {
  if (errors.length > 0) {
    console.error(`Found ${errors.length} fault(s):`);
    for (const err of errors) console.error(' - ' + err);
    process.exit(1);
  }
  console.log(
    `Checked ${total} lines (${jobCount} jobs x 6 = ${jobCount * 6}, ${deedCount} deeds x 8 = ${deedCount * 8}, town: weather=${townByType.weather}, festival=${townByType.festival}, price=${townByType.price}, rumour=${townByType.rumour}). No faults.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
