#!/usr/bin/env node
'use strict';

// Validates looks.json and missing.json against:
//   - experiments/world-data/occupations/occupations.json
//   - experiments/people/{shang..qing}.js & .py (local or origin/claude/project-thread-fedstr)
//   - experiments/moves/{walks,jobs,daily,work,times,ride,herds}.py & things*.js (local or origin/claude/project-thread-tjvwta)
//   - experiments/daily-life/{life,tools,times,moves}.js (local or origin/claude/project-thread-5lecbg)
// Run from anywhere: node experiments/world-data/looks/check.js

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const EXPECTED_ERAS = ['shang', 'chunqiu', 'qin', 'han', 'six', 'tang', 'song', 'ming', 'late'];
const ERA_TO_WARDROBE = {
  shang: 'shang',
  chunqiu: 'chunqiu',
  qin: 'qin',
  han: 'han',
  six: 'six',
  tang: 'tang',
  song: 'song',
  ming: 'ming',
  late: 'qing',
};
const VALID_SEX = new Set(['M', 'F']);
const VALID_SURE = new Set(['read', 'usual', 'guess']);
const VALID_MISSING_KINDS = new Set(['outfit', 'movement', 'tool', 'workplace']);
const HEX_RE = /^#[0-9a-f]{6}$/i;
const ID_RE = /^[a-z][a-z0-9_]*$/;
const URL_RE = /^https?:\/\/[^\s/$.?#].[^\s]*$/;

const LOOK_KEYS = [
  'job',
  'era',
  'sex',
  'age',
  'outfit',
  'colours',
  'movements',
  'tools_in_hand',
  'stands_at',
  'missing',
  'sure',
  'source',
];

const MISSING_KEYS = ['kind', 'name', 'zh', 'needed_by', 'describe', 'sure', 'source'];

const REPO_ROOT = path.resolve(__dirname, '../../..');

function readRepoFile(relPath, fallbackRef) {
  const localPath = path.join(REPO_ROOT, relPath);
  if (fs.existsSync(localPath)) {
    return fs.readFileSync(localPath, 'utf8');
  }
  try {
    return execFileSync('git', ['show', `${fallbackRef}:${relPath}`], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    throw new Error(`Cannot read ${relPath} locally or from ${fallbackRef}: ${err.message}`);
  }
}

function extractJsObjectKeys(src, varName) {
  const re = new RegExp(`(?:export\\s+)?(?:const|let|var)\\s+${varName}\\s*=\\s*\\{`);
  const match = re.exec(src);
  if (!match) return [];
  const start = match.index + match[0].length - 1;
  let depth = 0;
  let i = start;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) break;
    }
  }
  const body = src.slice(start + 1, i);
  const keys = new Set();
  let d = 0;
  let paren = 0;
  let brack = 0;
  let inStr = null;
  for (let j = 0; j < body.length; j++) {
    const c = body[j];
    if (inStr) {
      if (c === '\\') {
        j++;
      } else if (c === inStr) {
        inStr = null;
      }
      continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      inStr = c;
      continue;
    }
    if (c === '/' && body[j + 1] === '/') {
      while (j < body.length && body[j] !== '\n') j++;
      continue;
    }
    if (d === 0 && paren === 0 && brack === 0) {
      const prev = j === 0 ? ',' : body[j - 1];
      if (/[\s,{]/.test(prev)) {
        const rest = body.slice(j);
        const kv = rest.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*:/);
        if (kv) {
          keys.add(kv[1]);
        } else {
          const sh = rest.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*(?=,|\s*$)/);
          if (sh && sh[1] !== 'true' && sh[1] !== 'false' && sh[1] !== 'null') {
            keys.add(sh[1]);
          }
        }
      }
    }
    if (c === '{') d++;
    else if (c === '}') d--;
    else if (c === '(') paren++;
    else if (c === ')') paren--;
    else if (c === '[') brack++;
    else if (c === ']') brack--;
  }
  // Also catch post-declaration property assignments: VAR.foo = ...
  const assignRe = new RegExp(`\\b${varName}\\.([a-zA-Z_][a-zA-Z0-9_]*)\\s*=`, 'g');
  let am;
  while ((am = assignRe.exec(src)) !== null) {
    keys.add(am[1]);
  }
  return [...keys];
}

function loadWardrobes() {
  const ref = 'origin/claude/project-thread-fedstr';
  const outfitsByEra = {};
  const outfitSexByEra = {};

  for (const era of EXPECTED_ERAS) {
    const fileBase = ERA_TO_WARDROBE[era];
    const jsSrc = readRepoFile(`experiments/people/${fileBase}.js`, ref);
    const pySrc = readRepoFile(`experiments/people/${fileBase}.py`, ref);

    // Extract kinds: { ... } from JS file
    const kindsIdx = jsSrc.indexOf('kinds:');
    if (kindsIdx < 0) throw new Error(`No kinds block in people/${fileBase}.js`);
    const synthetic = 'const KINDS = ' + jsSrc.slice(jsSrc.indexOf('{', kindsIdx));
    const kinds = new Set(extractJsObjectKeys(synthetic, 'KINDS'));
    outfitsByEra[era] = kinds;

    // Extract WEAR = { "name": (fn, "M"|"F", ...), ... } from PY file
    const sexMap = {};
    const wearIdx = pySrc.lastIndexOf('WEAR =');
    if (wearIdx >= 0) {
      const wearBlock = pySrc.slice(wearIdx);
      const entryRe = /"([a-zA-Z0-9_]+)"\s*:\s*\([^,]+,\s*"([MF])"/g;
      let m;
      while ((m = entryRe.exec(wearBlock)) !== null) {
        sexMap[m[1]] = m[2];
      }
    }
    outfitSexByEra[era] = sexMap;
  }
  return { outfitsByEra, outfitSexByEra };
}

function loadMovesAndProps() {
  const movesRef = 'origin/claude/project-thread-tjvwta';
  const lifeRef = 'origin/claude/project-thread-5lecbg';

  const clips = new Set();

  // 1. walks.py: GAITS keys
  const walksPy = readRepoFile('experiments/moves/walks.py', movesRef);
  const gaitsBlock = walksPy.slice(walksPy.indexOf('GAITS ='), walksPy.indexOf('}', walksPy.indexOf('GAITS =')) + 1);
  for (const m of gaitsBlock.matchAll(/"([a-zA-Z0-9_]+)"\s*:\s*dict\(/g)) clips.add(m[1]);

  // 2. jobs.py, daily.py, work.py, times.py: dict(...) definitions
  const pyFiles = [
    ['experiments/moves/jobs.py', ['JOBS']],
    ['experiments/moves/daily.py', ['DAILY']],
    ['experiments/moves/work.py', ['DESK', 'FIELD', 'SHOP']],
    ['experiments/moves/times.py', ['FEAST', 'EARLY', 'MIDDLE', 'LATE']],
  ];
  for (const [file, dicts] of pyFiles) {
    const src = readRepoFile(file, movesRef);
    for (const d of dicts) {
      const re = new RegExp(`^${d}\\s*=\\s*dict\\(([^\\n]+)\\)`, 'm');
      const m = re.exec(src);
      if (m) {
        for (const kv of m[1].matchAll(/([a-zA-Z0-9_]+)\s*=/g)) clips.add(kv[1]);
      }
    }
  }

  // 3. ride.py & herds.py: horse & beast riding clips
  const ridePy = readRepoFile('experiments/moves/ride.py', movesRef);
  for (const m of ridePy.matchAll(/^RIDE\s*\|=\s*dict\(([^\n]+)\)/gm)) {
    for (const kv of m[1].matchAll(/([a-zA-Z0-9_]+)\s*=/g)) clips.add(kv[1]);
  }
  for (const base of ['stand', 'walk', 'trot', 'gallop', 'stand_walk', 'walk_stand', 'walk_trot', 'trot_walk', 'trot_gallop', 'gallop_trot']) {
    if (ridePy.includes(`"${base}"`) || ridePy.includes(`'${base}'`) || ['stand', 'walk', 'trot', 'gallop'].includes(base)) {
      clips.add(`ride_${base}`);
      clips.add(`ride_pad_${base}`);
    }
  }
  for (const beast of ['donkey', 'camel']) {
    for (const pace of ['stand', 'walk']) clips.add(`ride_${beast}_${pace}`);
  }
  clips.add('side_donkey_stand');
  clips.add('side_donkey_walk');

  // 4. moves.js aliases
  const movesJs = readRepoFile('experiments/moves/moves.js', movesRef);
  for (const m of movesJs.matchAll(/\['([a-z0-9_]+)',\s*'([a-z0-9_]+)'/g)) {
    clips.add(m[1]);
  }

  // 5. Tools and stages from moves/things*.js and daily-life/tools.js
  const thingsJs = readRepoFile('experiments/moves/things.js', movesRef);
  const thingsWorkJs = readRepoFile('experiments/moves/things_work.js', movesRef);
  const thingsTimesJs = readRepoFile('experiments/moves/things_times.js', movesRef);
  const dailyToolsJs = readRepoFile('experiments/daily-life/tools.js', lifeRef);

  const validTools = new Set([
    ...extractJsObjectKeys(thingsJs, 'TOOLS'),
    ...extractJsObjectKeys(thingsWorkJs, 'WORK_TOOLS'),
    ...extractJsObjectKeys(thingsTimesJs, 'TIME_TOOLS'),
    ...extractJsObjectKeys(dailyToolsJs, 'OWN'),
  ]);

  const validStages = new Set([
    ...extractJsObjectKeys(thingsJs, 'STAGE'),
    ...extractJsObjectKeys(thingsWorkJs, 'WORK_STAGE'),
    ...extractJsObjectKeys(thingsTimesJs, 'TIME_STAGE'),
  ]);

  return { validMoves: clips, validTools, validStages };
}

function main() {
  const dir = __dirname;
  const occDoc = JSON.parse(
    fs.readFileSync(path.resolve(dir, '../occupations/occupations.json'), 'utf8')
  );
  const looksDoc = JSON.parse(fs.readFileSync(path.join(dir, 'looks.json'), 'utf8'));
  const missingDoc = JSON.parse(fs.readFileSync(path.join(dir, 'missing.json'), 'utf8'));

  const { outfitsByEra, outfitSexByEra } = loadWardrobes();
  const { validMoves, validTools, validStages } = loadMovesAndProps();

  const faults = [];
  const fail = (msg) => faults.push(msg);

  const looks = Array.isArray(looksDoc.looks) ? looksDoc.looks : null;
  const missing = Array.isArray(missingDoc.missing) ? missingDoc.missing : null;
  if (!looks) fail('looks.json must have a "looks" array');
  if (!missing) fail('missing.json must have a "missing" array');
  if (faults.length) {
    report(faults);
    process.exit(1);
  }

  const eraIndex = new Map(EXPECTED_ERAS.map((e, i) => [e, i]));
  const occById = new Map(occDoc.occupations.map((o) => [o.id, o]));

  // All outfits across any era (for detecting cross-era leakage and missing-name collisions)
  const allOutfitsAnyEra = new Set();
  for (const s of Object.values(outfitsByEra)) for (const k of s) allOutfitsAnyEra.add(k);

  // 1. Validate missing.json
  if (missing.length === 0 || missing.length > 25) {
    fail(`missing.json must contain 1 to 25 entries, found ${missing.length}`);
  }
  const missingByName = new Map();
  for (let i = 0; i < missing.length; i++) {
    const m = missing[i];
    const tag = `missing[${i}] (${m && m.name})`;
    for (const k of MISSING_KEYS) {
      if (!(k in m)) fail(`${tag}: missing required field "${k}"`);
    }
    for (const k of Object.keys(m)) {
      if (!MISSING_KEYS.includes(k)) fail(`${tag}: unexpected extra field "${k}"`);
    }
    if (!VALID_MISSING_KINDS.has(m.kind)) {
      fail(`${tag}: invalid kind "${m.kind}" (expected outfit, movement, tool, or workplace)`);
    }
    if (typeof m.name !== 'string' || !ID_RE.test(m.name)) {
      fail(`${tag}: name must be lowercase snake_case`);
    } else {
      if (missingByName.has(m.name)) fail(`${tag}: duplicate missing name "${m.name}"`);
      missingByName.set(m.name, m);
      if (m.kind === 'outfit' && allOutfitsAnyEra.has(m.name)) {
        fail(`${tag}: outfit "${m.name}" already exists in experiments/people/`);
      }
      if (m.kind === 'movement' && validMoves.has(m.name)) {
        fail(`${tag}: movement "${m.name}" already exists in experiments/moves/`);
      }
      if (m.kind === 'tool' && validTools.has(m.name)) {
        fail(`${tag}: tool "${m.name}" already exists in experiments/moves/ or daily-life/tools.js`);
      }
      if (m.kind === 'workplace' && validStages.has(m.name)) {
        fail(`${tag}: workplace "${m.name}" already exists in experiments/moves/ STAGE`);
      }
    }
    if (typeof m.zh !== 'string' || !m.zh.trim()) fail(`${tag}: missing zh`);
    if (typeof m.describe !== 'string' || m.describe.trim().length < 40) {
      fail(`${tag}: describe must be detailed enough to build (>= 40 chars)`);
    }
    if (!Array.isArray(m.needed_by) || m.needed_by.length === 0) {
      fail(`${tag}: needed_by must be a non-empty array of occupation ids`);
    } else {
      const seenJ = new Set();
      for (const j of m.needed_by) {
        if (!occById.has(j)) fail(`${tag}: unknown occupation "${j}" in needed_by`);
        if (seenJ.has(j)) fail(`${tag}: duplicate occupation "${j}" in needed_by`);
        seenJ.add(j);
      }
    }
    if (!VALID_SURE.has(m.sure)) {
      fail(`${tag}: invalid sure "${m.sure}"`);
    } else if (m.sure === 'read') {
      if (typeof m.source !== 'string' || !URL_RE.test(m.source)) {
        fail(`${tag}: sure is "read" without a valid URL source`);
      }
    } else if (m.source !== null) {
      fail(`${tag}: sure is "${m.sure}" so source must be null`);
    }
  }

  // 2. Period constraints for movements and tools
  const MOVE_MIN_ERA = {
    sword_practice: 'chunqiu',
    polish_blade: 'chunqiu',
    wrestle: 'chunqiu',
    check_tally: 'chunqiu',
    ride_pad_walk: 'qin',
    ride_pad_trot: 'qin',
    grind_medicine: 'han',
    push_barrow: 'han',
    make_paper: 'han',
    spit_roast: 'han',
    ride_walk: 'six',
    ride_trot: 'six',
    beat_gong_parade: 'six',
    pick_tea: 'six',
    print_blocks: 'tang',
    write_stool: 'song',
    sit_stool: 'song',
    drink: 'song',
    eat: 'song',
    feel_pulse: 'song',
    tell_fortune: 'song',
    ink_painting: 'song',
    hawk_drum: 'song',
    light_firecracker: 'song',
    cricket_fight: 'song',
    play_chess: 'song',
    abacus: 'ming',
    plane: 'ming',
    shave_head: 'late',
    read_newspaper: 'late',
    pull_rickshaw: 'late',
  };
  const MOVE_MAX_ERA = {
    heat_oracle_bone: 'chunqiu',
    drive_chariot: 'qin',
    drill_halberd: 'han',
    pour_bronze: 'han',
    check_tally: 'han',
    ride_pad_walk: 'han',
    ride_pad_trot: 'han',
    adze: 'song',
    count_rods: 'song',
  };
  const TOOL_MIN_ERA = {
    steelyard: 'chunqiu',
    sword: 'chunqiu',
    roller: 'han',
    barrow: 'han',
    foldfan: 'song',
    rattledrum: 'song',
    glowstick: 'song',
    stalk: 'song',
    sticktube: 'song',
    plane: 'ming',
    pipe: 'ming',
    razor: 'late',
    newspaper: 'late',
    rickshaw: 'late',
  };
  const STAGE_MIN_ERA = {
    trough: 'han',
    desk: 'song',
    stool: 'song',
    pulsedesk: 'song',
    fortunedesk: 'song',
    painttable: 'song',
    crackers: 'song',
    cricketbowl: 'song',
    abacusdesk: 'ming',
    bench: 'ming',
  };

  // 3. Validate looks.json
  const seenPairs = new Set();
  const referencedMissingByJob = new Map(); // missingName -> Set(jobId)
  const sureCounts = { read: 0, usual: 0, guess: 0 };

  for (let i = 0; i < looks.length; i++) {
    const e = looks[i];
    const tag = `looks[${i}] (${e && e.job}@${e && e.era})`;

    for (const k of LOOK_KEYS) {
      if (!(k in e)) fail(`${tag}: missing required field "${k}"`);
    }
    for (const k of Object.keys(e)) {
      if (!LOOK_KEYS.includes(k)) fail(`${tag}: unexpected extra field "${k}"`);
    }

    const occ = occById.get(e.job);
    if (!occ) {
      fail(`${tag}: unknown job "${e.job}" not in occupations.json`);
      continue;
    }
    if (!eraIndex.has(e.era)) {
      fail(`${tag}: unknown era "${e.era}"`);
      continue;
    }
    if (!occ.eras.includes(e.era)) {
      fail(`${tag}: occupation "${e.job}" does not exist in era "${e.era}"`);
    }
    const pairKey = `${e.job}::${e.era}`;
    if (seenPairs.has(pairKey)) {
      fail(`${tag}: duplicate entry for (${e.job}, ${e.era})`);
    }
    seenPairs.add(pairKey);

    if (!VALID_SEX.has(e.sex)) {
      fail(`${tag}: sex must be "M" or "F", got "${e.sex}"`);
    }
    if (
      !Array.isArray(e.age) ||
      e.age.length !== 2 ||
      !Number.isInteger(e.age[0]) ||
      !Number.isInteger(e.age[1]) ||
      e.age[0] < 12 ||
      e.age[0] >= e.age[1] ||
      e.age[1] > 80
    ) {
      fail(`${tag}: age must be [min, max] integers with 12 <= min < max <= 80`);
    }

    // Outfit must exist in THAT era and match sex
    const eraOutfits = outfitsByEra[e.era];
    if (typeof e.outfit !== 'string' || !eraOutfits.has(e.outfit)) {
      const elsewhere = allOutfitsAnyEra.has(e.outfit) ? ' (exists only in another era!)' : '';
      fail(`${tag}: outfit "${e.outfit}" does not exist in era "${e.era}"${elsewhere}`);
    } else {
      const expectedSex = outfitSexByEra[e.era][e.outfit];
      if (expectedSex && e.sex !== expectedSex) {
        fail(`${tag}: outfit "${e.outfit}" in "${e.era}" is body "${expectedSex}", but sex is "${e.sex}"`);
      }
      if ((e.outfit === 'elder' || e.outfit === 'granny') && Array.isArray(e.age) && e.age[0] < 45) {
        fail(`${tag}: elder/granny outfit should have min age >= 45`);
      }
    }

    // Colours: 3 hex values [primary, secondary, trim]
    if (!Array.isArray(e.colours) || e.colours.length !== 3 || !e.colours.every((c) => typeof c === 'string' && HEX_RE.test(c))) {
      fail(`${tag}: colours must be an array of 3 "#rrggbb" hex strings`);
    }

    const eIdx = eraIndex.get(e.era);

    // Movements: non-empty, unique, all existing in moves, period-fitting
    if (!Array.isArray(e.movements) || e.movements.length === 0) {
      fail(`${tag}: movements must be a non-empty array`);
    } else {
      const seenM = new Set();
      for (const mv of e.movements) {
        if (typeof mv !== 'string' || !validMoves.has(mv)) {
          fail(`${tag}: movement "${mv}" does not exist in experiments/moves/`);
        }
        if (seenM.has(mv)) fail(`${tag}: duplicate movement "${mv}"`);
        seenM.add(mv);
        if (MOVE_MIN_ERA[mv] && eIdx < eraIndex.get(MOVE_MIN_ERA[mv])) {
          fail(`${tag}: movement "${mv}" is anachronistic in "${e.era}" (starts in ${MOVE_MIN_ERA[mv]})`);
        }
        if (MOVE_MAX_ERA[mv] && eIdx > eraIndex.get(MOVE_MAX_ERA[mv])) {
          fail(`${tag}: movement "${mv}" is anachronistic in "${e.era}" (ends in ${MOVE_MAX_ERA[mv]})`);
        }
      }
    }

    // Tools in hand: array, unique, all existing in tools, period-fitting
    if (!Array.isArray(e.tools_in_hand)) {
      fail(`${tag}: tools_in_hand must be an array`);
    } else {
      const seenT = new Set();
      for (const t of e.tools_in_hand) {
        if (typeof t !== 'string' || !validTools.has(t)) {
          fail(`${tag}: tool "${t}" does not exist in experiments/moves/ or daily-life/tools.js`);
        }
        if (seenT.has(t)) fail(`${tag}: duplicate tool "${t}"`);
        seenT.add(t);
        if (TOOL_MIN_ERA[t] && eIdx < eraIndex.get(TOOL_MIN_ERA[t])) {
          fail(`${tag}: tool "${t}" is anachronistic in "${e.era}" (starts in ${TOOL_MIN_ERA[t]})`);
        }
      }
    }

    // stands_at: null or existing stage prop, period-fitting
    if (e.stands_at !== null) {
      if (typeof e.stands_at !== 'string' || !validStages.has(e.stands_at)) {
        fail(`${tag}: stands_at "${e.stands_at}" does not exist in experiments/moves/ STAGE`);
      } else if (STAGE_MIN_ERA[e.stands_at] && eIdx < eraIndex.get(STAGE_MIN_ERA[e.stands_at])) {
        fail(`${tag}: stands_at "${e.stands_at}" is anachronistic in "${e.era}" (starts in ${STAGE_MIN_ERA[e.stands_at]})`);
      }
    }

    // missing: array of names from missing.json
    if (!Array.isArray(e.missing)) {
      fail(`${tag}: missing must be an array`);
    } else {
      const seenMiss = new Set();
      for (const mn of e.missing) {
        if (!missingByName.has(mn)) {
          fail(`${tag}: missing item "${mn}" is not listed in missing.json`);
        } else {
          if (!missingByName.get(mn).needed_by.includes(e.job)) {
            fail(`${tag}: missing item "${mn}" does not include "${e.job}" in missing.json needed_by`);
          }
          if (!referencedMissingByJob.has(mn)) referencedMissingByJob.set(mn, new Set());
          referencedMissingByJob.get(mn).add(e.job);
        }
        if (seenMiss.has(mn)) fail(`${tag}: duplicate missing item "${mn}"`);
        seenMiss.add(mn);
      }
    }

    // sure & source
    if (!VALID_SURE.has(e.sure)) {
      fail(`${tag}: invalid sure "${e.sure}"`);
    } else {
      sureCounts[e.sure]++;
      if (e.sure === 'read') {
        if (typeof e.source !== 'string' || !URL_RE.test(e.source)) {
          fail(`${tag}: sure is "read" without a valid URL source`);
        }
      } else if (e.source !== null) {
        fail(`${tag}: sure is "${e.sure}" so source must be null`);
      }
    }
  }

  // 4. Verify complete coverage of every (occupation, era) pair
  let expectedPairs = 0;
  for (const occ of occDoc.occupations) {
    for (const era of occ.eras) {
      expectedPairs++;
      if (!seenPairs.has(`${occ.id}::${era}`)) {
        fail(`looks.json: missing entry for (${occ.id}, ${era})`);
      }
    }
  }

  // 5. Verify every needed_by job in missing.json is actually referenced in looks.json
  for (const m of missing) {
    const refs = referencedMissingByJob.get(m.name) || new Set();
    for (const j of m.needed_by) {
      if (!refs.has(j)) {
        fail(`missing.json "${m.name}": lists "${j}" in needed_by, but no looks.json entry for "${j}" cites "${m.name}"`);
      }
    }
  }

  if (faults.length > 0) {
    report(faults);
    process.exit(1);
  }

  const missingByKind = { outfit: 0, movement: 0, tool: 0, workplace: 0 };
  for (const m of missing) missingByKind[m.kind]++;

  console.log(`OK: ${looks.length}/${expectedPairs} (occupation x era) entries across ${occDoc.occupations.length} occupations.`);
  console.log(`Missing list: ${missing.length}/25 entries (workplace=${missingByKind.workplace}, tool=${missingByKind.tool}, outfit=${missingByKind.outfit}, movement=${missingByKind.movement}).`);
  console.log(`Looks sure: read=${sureCounts.read}, usual=${sureCounts.usual}, guess=${sureCounts.guess}.`);
  console.log(`Verified against ${Object.keys(outfitsByEra).length} era wardrobes, ${validMoves.size} moves, ${validTools.size} tools, ${validStages.size} ground stages.`);
  console.log('No faults.');
}

function report(faults) {
  console.error(`FAILED with ${faults.length} fault(s):`);
  for (const f of faults.slice(0, 60)) console.error(`  - ${f}`);
  if (faults.length > 60) console.error(`  ... and ${faults.length - 60} more.`);
}

main();
