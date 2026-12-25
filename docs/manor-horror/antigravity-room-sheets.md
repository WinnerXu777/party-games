# Modeller room sheets: Servants' room and Lady's room 下房与太太房清单

Compiled by Antigravity, 25 December 2026 (Round Three A4 repair). Covers **only the two remaining downstairs rooms** (`servants.` and `lady.`); the living room (`89b0c10`/`e6b5493`), youngest child's room (`9b9d6ff`), and old master's room (`f5b9079`) are already built. Synced to Round Three A1 long tasks (`8a374ce`), accepted finds (`bcf05de`), scares (`fac9207`), sounds (`11a2022`), and `family_house/README.md` (`e04c630`). Period: **late Qing / early Republic Chinese furniture and tools only.**

## Three best points

1. **Zero overlap with `family_house/` or `furniture.py`:** Leaves out walls, doors, bolts, the already-built loose brick `(-10.31, 3.45)` / loose board `(-6.20, 4.44)`, and every piece imported from `family_house/furniture.py` (`canopy_bed`, `quilt`, `pillow`, `shoes`, `chest`, `stool`, `candle_stick`), listing only the custom parts each room thread must build.
2. **Every bedroom gap filled cleanly:** Adds exact house-axis dark corners for the ghost in both rooms (`(-13.85, 6.10)` in Servants, `(-8.65, 6.05)` in Lady) and adds `lady.folding_screen` (`四扇素绢折屏`) as the lady's movable object hiding a space behind it.
3. **Synced to Round Three A1 tasks:** Reflects that First-watch task items now begin on the stage/courtyard (removing `servants.bowl_lid` and `lady.clasp_key` from house hiding spots, keeping `servants.bell_tag` spare in `servants.water_vat`, second-watch bell ringing on `servants.bell_board`, and `lady.silver_comb` placement spot on `lady.dressing_table`).

---

## 1. The servants' room 下房 (`servants.`)

- **House-axis bounds (`family_house/README.md` L172):** `x = -14.5 to -9.4`, `y = 0.7 to 6.7` (brick floor, poor plaster, loose brick **already built** at `(-10.31, 3.45)`). Keep `>= 1.0 m` clear walkway between front door (`y = 0.7`) and alley door (`y = 6.7`).
- **Budget:** `<= 90,000` tris / `1.3 MB` (`27.3k / 0.47 MB` used by empty shell).
- **Imported from `furniture.py` (do not remodel):** seven `quilt` (`servants.bed.quilt1..7`, `.quilt7` starts `rolled` — scare is visual only, never resets tasks), seven `pillow`, pairs of cloth/straw `shoes` (`servants.bed.shoes`, `pose 0/1` turned outward for Task 4), one wooden `stool`, one brass `candle_stick` + `candle` (or wall oil lamp).
- **Dark corner for the ghost (`objects.json` `corners`):** **`(-13.85, 6.10)`** — northwest corner beside the west wall behind the cloth divider curtain, clear of the alley door path.

### Custom parts to model (`servants.`)

| Part ID | What it is | Where (house axes) | Size (cm) | States & movement | Hiding | Tags |
| --- | --- | --- | --- | --- | --- | --- |
| `servants.bed` | Long brick sleeping platform `通铺` (holds 7 shared quilts/pillows) | Along west/north wall (`x = -14.4..-12.4, y = 1.4..5.8`) | 440×195×55 | Static masonry platform; `.quilt7` from `furniture.py` hides spot under quilt | Under `.quilt7` | must, scare, task |
| `servants.middle_curtain` | Coarse linen divider curtain + floor `.curtain_feet` toggle | Ceiling rail across middle of `servants.bed` (`y = 3.6`) | 195×4×210 | `leaf` slide (`rustle`); `.curtain_feet` local floor toggle while `shut` (1 phone) | Behind curtain (`fits_a_person`) | must, scare |
| `servants.bell_board` | Wooden bell board with **6 brass bells** (`bell1..6`, each with cedar room tag on red cord + alley pull cords through back wall) | North wall beside alley door (`y = 6.65`) | 78×12×28 | `.bell1..6` top-loop hinge `pose 0` still / `1` ±0.10 / `2` ±0.35 rad (**loud**); rings in **2nd watch** for Task 4 and bell 6 alone at midnight | — | must, find, scare, task |
| `servants.pegs` | 6 hardwood wall pegs (steward's tin oil lamp, cloth knife roll, bamboo lantern pole, 2 blue cotton aprons, wooden laundry bat) | East wall (`x = -9.45`) | 140×16×25 | `lift` steward's oil lamp (`flame: lit/out`) | — | must |
| `servants.stove_opening` | Cold arched brick firebox beneath `servants.bed` | South base of `servants.bed` | 48×55×42 | `search` (Task 4 Step 5 + holds muddy boot) | Inside firebox | must, find, task |
| `servants.water_vat` | Large dark-glazed earthenware water vat | NE corner (`x = -10.1, y = 6.0`) | 66×66×78 | `search`; dark water surface acts as fallback mirror for Task 6 | Inside vat | must, find, task |
| `servants.low_cupboard` | Low worn elm cupboard + mended clay teapot on top | East wall (`x = -9.85, y = 2.0`) | 92×44×76 | `.door` `leaf` (`lid`), `search`; spot #1 on top; teapot `lift`/`break` | Inside cupboard | must, find |
| `servants.alley_slat` | Split-bamboo tally slat (2 cols, no commas) | Behind already-built loose brick `(-10.31, 3.45)` | 22×3×0.5 | `read` (`备弄有人挨门试闩 极轻`) | — | find |
| `servants.dice_note` | Grease-spotted bet slip (2 cols) | Top shelf of `servants.low_cupboard` | 12×12×0.1 | `read` (`门房输三局 明早劈柴`) | — | find |
| `servants.stage_shoe` | Single muddy black cloth opera boot | Inside `servants.stove_opening` | 27×10×20 | `lift` | — | find |
| `servants.bell_tag` | Soaked cedar room tag on red cord (matches board tags; also Task 4 broken spare) | Inside `servants.water_vat` | 9×4×1 | `pose 0` bottom / `1` floating (stays in vat), `lift`, `read` (`空房`), `break` | — | find, task |

**Servants audit vs `living-quarters.md` L171:** Hiding **6 of 5 kinds** (under `.quilt7`, behind `middle_curtain` `fits_a_person`, `stove_opening`, `water_vat`, `low_cupboard`, behind built loose brick ≥3/2 ✅); Lift **4** (`stage_shoe`, `bell_tag`, steward's lamp, mended teapot ≥2 ✅); Spots **2** (`low_cupboard` top, `servants.bed` step ≥2 ✅); Break **2** (mended teapot, `bell_tag` ≥1 ✅); Flames **1** (steward's lamp on `servants.pegs` ≥1 ✅); Move-behind **1** (built loose brick `(-10.31, 3.45)` ≥1 ✅); Writing surfaces **3+** (walls, brick bed face ✅); Loud **1** (`bell_board` ≥1 ✅); Dark corner **1** (`(-13.85, 6.10)` ✅). **Zero gaps remaining.**

---

## 2. The lady's bedroom 太太房 (`lady.`)

- **House-axis bounds (`family_house/README.md` L173):** `x = -9.2 to -4.1`, `y = 0.7 to 6.7` (plank floor, wood wainscoting, loose board **already built** at `(-6.20, 4.44)`). Keep `>= 1.0 m` clear walkway between veranda door (`y = 0.7`), side door to living room (`x = -4.1`), and alley door (`y = 6.7`).
- **Budget:** `<= 90,000` tris / `1.3 MB` (`22.3k / 0.40 MB` used by empty shell).
- **Imported from `furniture.py` (do not remodel):** `canopy_bed` (`lady.bed` with `.curtainW/E`, `.quilt`, `.pillow`, `.step`, `.shoes` — under-bed `fits_a_person`), `chest` (`lady.chest` camphor clothes chest at foot of bed/wall), `candle_stick` + `candle` (`lady.shrine_shelf.candle`, `flame` exhale scare), and one round `stool` before `lady.dressing_table`.
- **Dark corner for the ghost (`objects.json` `corners`):** **`(-8.65, 6.05)`** — northwest back corner tucked behind `lady.folding_screen`, clear of the alley door (`y = 6.7`).

### Custom parts to model (`lady.`)

| Part ID | What it is | Where (house axes) | Size (cm) | States & movement | Hiding | Tags |
| --- | --- | --- | --- | --- | --- | --- |
| `lady.folding_screen` | **Four-panel silk folding screen `四扇素绢折屏`** (dark rosewood frame, pale ink-plum silk, late Qing) | Angled across NW corner (`-8.10, 5.65`), screening dark corner `(-8.65, 6.05)` | 160×8×178 | **`move`** (`pose 0` angled across corner / `pose 1` pushed flat against west wall, `scrape`), `mark`; hides small corner cavity / floor hiding spot behind it | Behind screen (**`fits_a_person`**) | must |
| `lady.dressing_table` | Carved hardwood dressing table + bronze/glass `.mirror` + silk `.mirror_cloth` | West wall (`x = -8.90, y = 2.60`) | 110×48×78 | `.mirror_cloth` `open` (`rustle`, Task 6 Step 5); `.mirror` `break` (glass) + flat swap `pose 0` shut / `1` open+hollow / `2` shut+shoulder; **spot #1** on tabletop for `lady.silver_comb` (Task 6 Step 4) | — | must, scare, task |
| `lady.jewel_box` | Lacquered 3-drawer wooden jewel box with brass pulls | On `lady.dressing_table` | 28×20×22 | `.drawer1..3` `open` slide 12 cm (`lid`) | Inside drawers | must, find, scare |
| `lady.key_cupboard` | Wall-mounted hardwood key cabinet + tagged brass keys + `.key_untagged` | East/south wall (`x = -4.20, y = 1.60`) | 44×14×56 | `.door` `open` (hinge); `.key_untagged` `pose 0` still / `1` ±0.12 rad sway / `2` hidden | Inside cupboard | must, find, scare |
| `lady.shrine_shelf` | Wall shrine altar shelf + 2-cup porcelain tray (holds shared `candle_stick` as `.candle`) | North wall (`x = -6.60, y = 6.50`) | 88×32×115 | `.candle` `light` (`flame: lit/out`, exhale scare); **spot #2** on tray; teacups `lift`/`break` | Under candle | must, find, scare |
| `lady.shrine_slip` | Rice-paper prayer slip (2 cols, no commas) | Under `lady.shrine_shelf.candle` | 11×8×0.1 | `read` (`窗外一声咳 台前又一声`) | — | find |
| `lady.camphor_list` | Pale blue winter-coat list (2 cols) | Atop folded robes inside shared `lady.chest` | 14×9×0.1 | `read` (`小姐绿袄加棉 小少爷袖短`) | — | find |
| `lady.hairpin` | Silver hairpin, tip bent & scratched | Bottom drawer of `lady.jewel_box` | 14×1×0.5 | `lift` | — | find |
| `lady.leave_slip` | Hurried departure note (2 cols) | Over hooks inside `lady.key_cupboard` | 11×9×0.1 | `read` (`箱笼都别带 趁早走`) | — | find |
| `lady.silver_comb` | Cloud-carved silver comb `银梳` (Task 6 prop; begins in courtyard `front2/4/table4` during Watch 1, placed on `lady.dressing_table` in Watch 2) | Spot #1 on `lady.dressing_table` once brought in | 11×4×0.5 | `lift`, `place` | — | task |

**Lady audit vs `living-quarters.md` L171:** Hiding **6 of 5 kinds** (under shared `lady.bed` `fits_a_person`, behind `lady.folding_screen` `fits_a_person`, `jewel_box` drawers, `key_cupboard`, shared `lady.chest`, built loose board `(-6.20, 4.44)` ≥3/2 ✅); Lift **3+** (`hairpin`, `silver_comb`, shrine teacups, shared `.candle` ≥2 ✅); Spots **2** (`dressing_table`, `shrine_shelf` ≥2 ✅); Break **2** (`dressing_table.mirror`, shrine teacups ≥1 ✅); Flames **1** (shared `shrine_shelf.candle` ≥1 ✅); Move-behind **1** (`lady.folding_screen` ≥1 ✅); Writing surfaces **3+** (walls, `folding_screen` back, shared `lady.chest` lid ✅); Loud **1** (shrine exhale shock / chest slam ≥1 ✅); Dark corner **1** (`(-8.65, 6.05)` ✅). **Zero gaps remaining.**

---

## What I checked and what I am unsure of

**Checked (Round Three A4):** Narrowed strictly to Servants (`x = -14.5..-9.4, y = 0.7..6.7`) and Lady (`x = -9.2..-4.1, y = 0.7..6.7`); omitted every part already built by `family_house/` (`e04c630`) or imported from `furniture.py`; synced both rooms to Round Three A1 tasks (`8a374ce`); filled every remaining gap (`(-13.85, 6.10)` and `(-8.65, 6.05)` ghost corners + `lady.folding_screen` movable hiding object); verified zero duplicate IDs and word count under 3,000.

**Unsure of:**
1. **Exact placement of `servants.bed` vs front/alley doors:** Placed the `4.40 × 1.95 m` brick bed along the west wall (`x = -14.4..-12.4, y = 1.4..5.8`) so the entire east half (`x = -12.4..-9.4`, `3.0 m` wide) stays wide open between front and alley doors and never covers the built loose brick at `(-10.31, 3.45)`; confirm that exact door `x` alignment against `family_house/build.py` when Part 5 runs `check.py`.
2. **`lady.silver_comb` initial hide:** Because Task 6 now hides `lady.silver_comb` in the courtyard (`front2/4/table4`) during Watch 1, `lady_room` only needs `lady.dressing_table` spot #1 (and optionally the comb mesh hidden at start until brought in, matching `child.lost_puppet`).
