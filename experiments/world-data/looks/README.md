# World Looks

Visual appearance, outfits, colours, movements, held tools, and ground props for all 60 new occupations from `experiments/world-data/occupations/occupations.json` across every era in which they appear (`shang`, `chunqiu`, `qin`, `han`, `six`, `tang`, `song`, `ming`, `late`), reusing existing assets from `experiments/people/`, `experiments/moves/`, and `experiments/daily-life/` wherever possible.

## Files

| File | What it holds |
| --- | --- |
| `looks.json` | 379 entries — one per `(occupation, era)` pair across all 60 new occupations — with `job`, `era`, `sex`, `age`, `outfit`, `colours`, `movements`, `tools_in_hand`, `stands_at`, `missing`, `sure`, and `source`. |
| `missing.json` | 25 highest-impact missing 3D assets (`workplace`, `tool`, `outfit`, `movement`), ordered most useful first, with build-ready measurements, materials, sockets, and `needed_by` occupation lists. |
| `check.js` | Validator confirming all 60 occupations and 379 `(job, era)` pairs are covered, every outfit exists in that exact era's wardrobe (`late` -> `qing.js`) and matches body sex, every movement/tool/stage exists in our repo files, period rules hold, and `missing.json` stays consistent. |

## Conventions and Period Rules

- **Strict era isolation:** Every `outfit` comes only from that era's wardrobe in `experiments/people/{shang..qing}.js` (`late` uses `qing.js`). `sex` (`M` or `F`) matches `WEAR[outfit]` in the corresponding `.py` file; `elder` and `granny` outfits use age ranges starting at 45+.
- **Colours (`[dyeA, dyeB, dyeC]`):** Three `#rrggbb` hex values matching the three shader dye channels (`vDyeA` main robe/jacket, `vDyeB` under-garment/trousers/skirt, `vDyeC` border/sash/trim), chosen strictly from each dynasty's historical dye palette.
- **Period-accurate moves and props:**
  - **No chairs before Song:** `shang`–`tang` use floor/low-desk actions (`write` + `lowdesk`, `count_rods` + `counting`, `drink_floor` + `mat`); `song`–`late` introduce `write_stool` + `desk`, `feel_pulse` + `pulsedesk`, `tell_fortune` + `fortunedesk`, `ink_painting` + `painttable`, `stool`, and `foldfan`.
  - **Stirrups & riding:** No mounted riders before `qin` (`charioteer` drives chariots in `shang`–`qin`); `courier` rides pad-only (`ride_pad_walk`, `ride_pad_trot`) in `qin`/`han` and with stirrups (`ride_walk`, `ride_trot`) from `six` onward.
  - **Tools by era:** `adze` (`shang`–`song`) transitions to `plane` (`ming`/`late`); `count_rods` transitions to `abacus` (`ming`/`late`); no `steelyard` or `polish_blade` in `shang`; no `grind_medicine` or `push_barrow` before `han`.
- **Sex representation:** Four occupations (`silk_reeler`, `midwife`, `matchmaker`, `tea_grower`) are assigned female outfits (`workwoman`, `granny`, `woman` / Tang `housewife`). Family crafts such as `tailor`, `basket_maker`, `lantern_maker`, and `tofu_maker` also involved women historically, though each entry specifies one primary outfit matching the current wardrobe layout.
- **Civil vs military dress:** `yamen_runner` (`tang`–`late`), `armed_escort` (`ming`–`late`), `martial_instructor` (`song`–`late`), and `courier` (`qin`–`late`) use civilian tunics/robes in appropriate colours rather than battlefield plate/scale armour or the 1908 khaki police uniform (`qing` `guard`), with dedicated outfits logged in `missing.json`.
- **Sources (`sure`):** `"read"` cites only URLs directly opened and verified (Wikipedia / Wikisource pages on Hanfu, Song dynasty, Yamen, Litter/sedan chairs, Luopan, Suanpan, Silk reeling, Photography in China, and *A Wayfarer in China* ch. 3). `"usual"` marks standard historical consensus; `"guess"` marks reconstructed details (mostly early-dynasty specialist artisans).

## Check

```bash
node experiments/world-data/looks/check.js
```

`check.js` reads `experiments/people/` and `experiments/moves/` from disk if present, or directly from `origin/claude/project-thread-fedstr` and `origin/claude/project-thread-tjvwta` via `git show`, so it runs cleanly on this branch before merge and after merge.
