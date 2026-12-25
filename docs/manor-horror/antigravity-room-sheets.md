# Modeller room sheets: the five downstairs rooms 内宅五室清单

Compiled by Antigravity, 25 December 2026 (B1). One self-contained sheet per downstairs room uniting `living-quarters.md` ("Must have" + `furniture.py`), repaired finds (`bcf05de`), scares (`fac9207`), tasks (`e33e1c6`), and sounds (`11a2022`). **No new ideas added.**

## Three best points

1. **Zero cross-referencing:** Each room has one deduplicated table with unified IDs, cm sizes, exact parents, `objects.md` states/movement, hiding places, and `must/find/scare/task` tags.
2. **Honest audit vs `living-quarters.md` L171:** Each room ends with exact counts against hiding, lift, spots, break, flames, move-behind, writing surfaces, loud objects, and dark corners, flagging every gap.
3. **One name per object:** Resolves every ID drift across Finds, Scares, Tasks, and Sounds in one reconciliation table at the end.

*Shared from Part 1 (`family_house/` `e04c630`):* walls, doors, bolts, windows, `house.living.niche`, and `furniture.py` helpers (`canopy_bed`, `plain_bed`, `quilt`, `pillow`, `shoes`, `wardrobe`, `chest`, `stool`, `candle_stand`).

---

## 1. Living room 大堂 (`living.`)

Budget: ≤160k tris / 2.3 MB (`33.7k / 0.60 MB` shell used). Needs full `objects.md` minimums.

| Part ID | What it is | Where | Size (cm) | States & movement | Hiding | Tags |
| --- | --- | --- | --- | --- | --- | --- |
| `living.table` | Round dining table | Room center | 150×150×78 | Static; `mark`, `search` under cloth | Under cloth | must, task |
| `living.stool1..5` | Five round stools (shared) | Around `living.table` | 40×40×47 | `pose 0/1` slide (`scrape`) | — | must |
| `living.stool6` | Sixth stool (moving chair) | By sixth bowl | 40×40×47 | `pose 0..2` slide 18 cm (`scrape`) | — | must, scare, task |
| `living.bowl1..5` | Five rice bowls + chopsticks | On `living.table` | 13×13×7 | `lift`, `break` (china) | — | must |
| `living.bowl6` | Sixth bowl + upright chopsticks | On `living.table` | 13×13×7 | `.chopsticks` `pose 0` flat / `1` upright; takes lid | — | must, scare, task |
| `living.armchair1..2` | Two wooden armchairs | Flanking side table | 64×56×98 | Static; spot #1 (`armchair1` holds cap) | — | must, task |
| `living.side_table` | Long side table | By back screen | 220×48×86 | Static; spots #2–3 (`mark`) | Under table | must |
| `living.clock` | Mantle clock (`.door`, `.pendulum`, `.hands`) | On `living.side_table` | 32×18×48 | `.door` `leaf`; `.pendulum` `0` still / `1` ±0.25 rad / `2` stopped; `.hands` `0` 11:55 / `1` 12:00 (`lid`; silent if stopped) | Inside case | must, scare, task |
| `living.vase` | Porcelain vase | On `living.side_table` | 20×20×34 | `lift`, `break` (china) | Inside vase | must, find |
| `living.mirror_stand` | Empty mirror stand | On `living.side_table` | 30×14×38 | Spot #4 ("Bring the mirror home") | — | must |
| `living.pillar_cuts` | Inner pillar with 4 height rows | `(-2.5,5.0)` or `(2.5,5.0)` | 48×48×330 | Static carved surface (`read`/`mark`) | — | must |
| `living.portrait1..6` | Six ancestor portraits | Side walls (`portrait1` over `house.living.niche`) | 60×4×110 | `portrait1` `move` (`pose 0/1`); **`portrait3.canvas` ONLY** swap `0` straight / `1` side gaze | Behind `portrait1` | must, find, scare |
| `living.back_screen` | Wooden back screen | Between pillars `y=5.0` | 240×12×210 | `move` (`pose 0/1` slide, `scrape`), `mark` | Behind screen | must, find, task |
| `living.brazier` | Charcoal brazier with cold ash | Near `living.table` | 48×48×32 | `search`, `light` (`flame`) | In ash | must, find, task |
| `living.lantern1..2` | Two standing lanterns `立灯` | Flanking room (`lantern2` by `stool6`) | 36×36×135 | `light` (`flame: lit/out`, `flare`/`puff`), `move` | — | must, task |
| `living.stool_slip` | Torn charcoal slip (2 cols, no commas) | Behind `portrait1` (`house.living.niche`) | 14×6×0.1 | `read` (`外头六人争吵 堂里凳响`) | — | find |
| `living.melon_tag` | Red-ruled seed slip (2 cols) | Under `living.vase` | 10×7×0.1 | `lift`, `read` (`五香瓜子二斤 别给小少爷`) | — | find |
| `living.charred_key` | Bent blackened brass clock key | In `living.brazier` ash | 7×3×1 | `lift` | — | find |
| `living.height_knife` | Horn-handled paring knife | Behind `living.back_screen` | 16×2×1.5 | `pose 0` clean / `1` fresh wood dust (stays put) | — | find |

**Count vs `objects.md`:** Hiding 6/4 kinds (≥5/3 ✅); Lift 4+ (≥3 ✅); Spots 4 (≥4 ✅); Break 2+ (`vase`, `bowls` ≥2 ✅); Flames 3 (`lantern1..2`, `brazier` ≥2 ✅); Move-behind 2 (`portrait1`, `back_screen` ≥1 ✅); Writing 6 (modeller marks 6 faces ✅); Loud 1 (`clock` — **missing 1**, e.g., porcelain/brazier lid); Dark corners **missing 3** (mark in `objects.json`).

---

## 2. Old Master Shen's bedroom 老爷房 (`master.`)

Budget: ≤90k tris / 1.3 MB (`26.0k / 0.45 MB` shell). Bedroom minimums (`living-quarters.md` L171).

| Part ID | What it is | Where | Size (cm) | States & movement | Hiding | Tags |
| --- | --- | --- | --- | --- | --- | --- |
| `master.bed` | Canopy bed (shared, crawl space behind) | Against living-room wall (`y≥1.5 m`) | 210×136×224 | `.curtainW/E` `leaf` (`rustle`); `.quilt` `spread`/`back`/`rolled`; `.pillow` `full`/`hollow` | Under & behind (`fits_a_person`) | must, scare, task |
| `master.bolster` | Bolster in master's robe | On `master.bed` | 85×26×24 | `pose 0` still / `1` breathing 3 cm lift (1 phone) | — | must, scare |
| `master.cap` | Skullcap `瓜皮帽` | On `master.bolster` | 20×20×12 | `lift`, `place` | — | must, task |
| `master.bed_step` | Bed step + shoes (shared) | Front of `master.bed` | 120×34×18 | `.shoes` `pose 0` away / `1` turned 180° | — | must, task |
| `master.wardrobe` | Tall wardrobe (shared) | Against wall | 116×62×198 | `.doorW/E` `leaf` (`creak`) | Inside (**`fits_a_person`**) | must, find, task |
| `master.medicine_chest` | Medicine chest + 7 unopened packets | Against wall | 72×38×95 | `.drawer1..3` `leaf` slide (`lid`); `.drawer1` `1` ajar 8 cm; `.herb_packet1` `place` | Inside drawers | must, find, scare, task |
| `master.peephole` | Wall hole to living room (`y=3.30,z=0.84`) | Wall behind `master.bed` | 6×6×20 | `.view` flat swap `0` empty / `1` far figure / `2` close eye (1 phone) | — | must, scare, task |
| `master.night_lamp` | Brass oil night lamp on saucer | Beside `master.bed` | 16×16×22 | `light` (`flame: lit/out`), `lift` | — | must, find, scare |
| `master.almanac_strip` | Torn red almanac margin (3 cols) | Bottom drawer of `medicine_chest` | 15×4×0.1 | `read` (`鼓断 门外站着人 不敲`) | — | find |
| `master.spectacle_case` | Brocade spectacle case + red slip (2 cols) | In `master.wardrobe` cuff | 17×6×4 | `open`, `read` (`爹 戴上它再看戏`) | — | find |
| `master.wax_plug` | Two pinched beeswax lumps | In `night_lamp` saucer | 2×2×1 | `lift` | — | find |
| `master.actor_receipt` | Nameless hire contract (3 cols) | Behind `master.bed` below `peephole` | 18×10×0.1 | `pose 0` blank / `1` ink blot / `2` half-stroke (in place) | — | find |
| `master.clock_pin` | Brass clock pin (task prop) | 1 of 3 (`medicine_chest`/`wardrobe`/behind `bed`) | 8×1.5×1.5 | `lift`, `break` | — | task |

**Count vs bedroom minimums:** Hiding 3/3 kinds (≥3/2 ✅); Lift 4 (≥2 ✅); Spots 2 (`bed_step`, `medicine_chest` ≥2 ✅); Break 1 (`clock_pin` — suggest 1 ceramic teacup); Flames 1 (`night_lamp` ≥1 ✅); Move-behind **missing 1** (add 1 movable scroll/screen); Writing 3+ ✅; Loud 1 (peephole knock/bolts ≥1 ✅); Dark corner **missing 1**.

---

## 3. Youngest child's bedroom 小少爷房 (`child.`)

Budget: ≤90k tris / 1.3 MB (`20.3k / 0.35 MB` shell). **Rule: nothing shows a child hurt or dead.**

| Part ID | What it is | Where | Size (cm) | States & movement | Hiding | Tags |
| --- | --- | --- | --- | --- | --- | --- |
| `child.bed` | Small rail bed (shared `plain_bed`+shoes) | Against wall | 165×92×85 | `.quilt` `spread`/`back`/`rolled`; `.pillow` `full`/`hollow`; `.shoes` `0/1` | Under bed | must |
| `child.nanny_mat` | Straw mat + `.bundle` cloth bundle | Across front door | 180×75×8 | `.bundle` `open`, `search` (`rustle`) | Inside `.bundle` | must, find, task |
| `child.toy_chest` | Lacquered toy chest (fits head, not person) | Against wall | 68×44×46 | `.lid` `leaf` rear hinge (`lid`) + `pose 1` 6 cm jolt | Inside chest | must, find, scare, task |
| `child.rocking_horse` | Wooden rocking horse | Room floor | 92×34×68 | `pose 0` level / `1` +0.18 / `2` -0.18 rad (floor pivot, 1 phone creak) | Behind horse | must, scare, task |
| `child.rattle_drum` | Wooden pellet drum `拨浪鼓` | On `child.bed` or floor | 18×9×4 | `pose 0` still / `1` spun 0.5 rad, `lift`, strike (**loud**) | — | must, scare, task |
| `child.puppet_box` | Shadow-puppet box + cloth screen | Against wall | 52×36×32 | `.lid` `leaf` (`lid`), `search`; spot #1 behind screen | Inside box | must, find, task |
| `child.drawing_wall` | Plaster drawing panel at child height | Clear wall | 180×2×100 | `.panel` flat swap `pose 0..3` (4 drawings; see B2) | — | must, scare, task |
| `child.low_stool` | Low wooden corner stool (shared) | Corner facing wall | 32×32×30 | `pose 0/1` slide (`scrape`); spot #2 | — | must, find, task |
| `child.nanny_charm` | Folded yellow prayer slip (2 cols) | In `nanny_mat.bundle` | 9×9×0.1 | `read` (`门外老爷叫门 墙后也在喘`) | — | find |
| `child.wooden_top` | Painted wooden spinning top (2 cols) | On `child.low_stool` | 6×6×8 | `lift`, `read` (`赠小弟 莫哭`) | — | find |
| `child.hat_puppet` | Blank-faced wide-hat shadow puppet (**sole moving find**) | In `child.puppet_box` | 16×1×26 | `pose 0` box / `1` behind screen / `2` corner; `lift`, `break` (torn) | — | find, task |
| `child.chest_chalk` | White chalk marks (2 cols) | Under `toy_chest.lid` | 20×12×0.1 | `read` (`他躲在这里 不说话`) | — | find |

**Count vs bedroom minimums:** Hiding 4/3 kinds (≥3/2 ✅); Lift 3 (≥2 ✅); Spots 2 (`puppet_box`, `low_stool` ≥2 ✅); Break 1 (`hat_puppet` ≥1 ✅); Flames **missing 1** (add shared `candle_stand`); Move-behind 1 (`rocking_horse` ✅); Writing 3+ ✅; Loud 1 (`rattle_drum` ≥1 ✅); Dark corner **missing 1**.

---

## 4. The servants' room 下房 (`servants.`)

Budget: ≤90k tris / 1.3 MB (`27.1k / 0.47 MB` shell).

| Part ID | What it is | Where | Size (cm) | States & movement | Hiding | Tags |
| --- | --- | --- | --- | --- | --- | --- |
| `servants.bed` | Long brick bed + 7 shared quilts (`quilt1..7`) + pillows + shoes | Along back/side wall | 440×195×55 | `.quilt7` `rolled`/`spread`/`back` (visual scare only, never resets task); `.shoes` `0/1` | Under `.quilt7` | must, scare, task |
| `servants.middle_curtain` | Cloth divider curtain + `.curtain_feet` | Center rail of `servants.bed` | 195×4×210 | `leaf` slide (`rustle`); `.curtain_feet` floor toggle while `shut` (1 phone) | Behind curtain | must, scare, task |
| `servants.bell_board` | Board with **6 bells** (`bell1..6`, each with wooden tag on red cord) | Wall by alley door | 78×12×28 | `.bell1..6` top-loop hinge `0` still / `1` ±0.10 / `2` ±0.35 rad (**loud**) | — | must, find, scare, task |
| `servants.pegs` | 6 wall pegs (lamp, knife roll, pole, 2 aprons, wooden bat) | Wall | 140×16×25 | `lift` steward's lamp (`flame`) | — | must |
| `servants.stove_opening` | Cold brick stove opening under bed | Base of `servants.bed` | 48×55×42 | `search` | Inside stove | must, find, task |
| `servants.water_vat` | Large earthenware water vat | Corner | 66×66×78 | `search` (dark water fallback for Task 6 mirror) | Inside vat | must, find, task |
| `servants.loose_brick` | Movable brick hiding wall cavity | Wall | 24×12×8 | `move` (`pose 0/1` slide, `scrape`), `search` | Wall cavity | must, find, task |
| `servants.low_cupboard` | Low wooden cupboard (with mended teapot) | Against wall | 92×44×76 | `.door` `leaf` (`lid`), `search`; spot #1 top | Inside cupboard | must, find, task |
| `servants.alley_slat` | Split-bamboo tally slat (2 cols) | Behind `loose_brick` | 22×3×0.5 | `read` (`备弄有人挨门试闩 极轻`) | — | find |
| `servants.dice_note` | Grease-spotted bet paper (2 cols) | Top shelf of `low_cupboard` | 12×12×0.1 | `read` (`门房输三局 明早劈柴`) | — | find |
| `servants.stage_shoe` | Single muddy black opera boot | In `stove_opening` | 27×10×20 | `lift` | — | find |
| `servants.bell_tag` | Soaked cedar room tag on red cord (matches board tags) | In `servants.water_vat` | 9×4×1 | `pose 0` bottom / `1` floating (stays in vat), `lift`, `read` (`空房`), `break` | — | find, task |
| `servants.bowl_lid` | Clean porcelain bowl lid (task prop) | 1 of 3 (`low_cupboard`/`stove_opening`/`.quilt7`) | 14×14×4 | `lift`, `break` (china) | — | task |

**Count vs bedroom minimums:** Hiding 5/4 kinds (≥3/2 ✅); Lift 3+ (≥2 ✅); Spots 2 (`low_cupboard`, `bed` step ≥2 ✅); Break 2 (`bowl_lid`, mended teapot ≥1 ✅); Flames 1 (steward's lamp ≥1 ✅); Move-behind 1 (`loose_brick` ≥1 ✅); Writing 3+ ✅; Loud 1 (`bell_board` ≥1 ✅); Dark corner **missing 1**.

---

## 5. The lady's bedroom 太太房 (`lady.`)

Budget: ≤90k tris / 1.3 MB (`22.2k / 0.40 MB` shell).

| Part ID | What it is | Where | Size (cm) | States & movement | Hiding | Tags |
| --- | --- | --- | --- | --- | --- | --- |
| `lady.bed` | Canopy bed (shared + shoes) | Against wall | 210×136×224 | `.curtainW/E` `leaf`; `.quilt` `spread`/`back`/`rolled`; `.pillow` `full`/`hollow`; `.shoes` `0/1` | Under bed (`fits_a_person`) | must, scare, task |
| `lady.dressing_table` | Dressing table + `.mirror` + `.mirror_cloth` | Against wall | 110×48×78 | `.mirror_cloth` `leaf` (`rustle`); `.mirror` `break` + flat swap `0` shut / `1` open+hollow / `2` shut+shoulder; spot #1 | — | must, scare, task |
| `lady.jewel_box` | Three-drawer wooden jewel box | On `dressing_table` | 28×20×22 | `.drawer1..3` `leaf` slide 12 cm (`lid`) | Inside drawers | must, find, scare, task |
| `lady.key_cupboard` | Wall key cupboard + tagged keys + `.key_untagged` | On wall | 44×14×56 | `.door` `leaf` (hinge); `.key_untagged` `0` still / `1` ±0.12 rad sway / `2` hidden | Inside cupboard | must, find, scare, task |
| `lady.chest` | Camphor clothes chest (shared) | Foot of bed / wall | 92×52×50 | `.lid` `leaf` (`creak`) | Inside chest | must, find, task |
| `lady.shrine_shelf` | Small shrine shelf + `.candle` (shared) + 2-cup tray | Against wall | 88×32×115 | `.candle` `light` (`flame: lit/out`, exhale scare); spot #2 | Under candle | must, find, scare, task |
| `lady.shrine_slip` | Rice-paper prayer slip (2 cols) | Under `shrine_shelf.candle` | 11×8×0.1 | `read` (`窗外一声咳 台前又一声`) | — | find |
| `lady.camphor_list` | Pale blue winter coat list (2 cols) | Atop robes in `lady.chest` | 14×9×0.1 | `read` (`小姐绿袄加棉 小少爷袖短`) | — | find |
| `lady.hairpin` | Silver hairpin, tip bent & scratched | Bottom drawer of `jewel_box` | 14×1×0.5 | `lift` | — | find |
| `lady.leave_slip` | Hurried departure note (2 cols) | Over hooks in `key_cupboard` | 11×9×0.1 | `read` (`箱笼都别带 趁早走`) | — | find |
| `lady.clasp_key` | Brass bed-curtain clasp (task prop) | 1 of 3 (`key_cupboard`/`jewel_box`/`chest`) | 6×3×1 | `lift`, `break` | — | task |

**Count vs bedroom minimums:** Hiding 4/4 kinds (≥3/2 ✅); Lift 3 (≥2 ✅); Spots 2 (`dressing_table`, `shrine_shelf` ≥2 ✅); Break 2 (`mirror`, `clasp_key` ≥1 ✅); Flames 1 (`shrine_shelf.candle` ≥1 ✅); Move-behind **missing 1** (add movable scroll/screen); Writing 3+ ✅; Loud 1 (shrine shock / chest slam ≥1 ✅); Dark corner **missing 1**.

---

## Unified names changed from earlier documents

| Earlier name(s) | Unified name on this sheet |
| --- | --- |
| `living.standing_lantern` (Tasks) | `living.lantern1..2` |
| `living.portrait1..6.canvas` (Scares v1) | `living.portrait3.canvas` (1 portrait only, per A2) |
| `master.canopy_bed` (Tasks) | `master.bed` (matches `furniture.py`) |
| `child.nanny_bundle` (Tasks) | `child.nanny_mat.bundle` |
| `servants.long_bed`, `servants.seventh_quilt` | `servants.bed`, `servants.bed.quilt7` |
| `servants.bell_board.bell1..7` (Scares v1) | `servants.bell_board.bell1..6` (6 bells settled in A2) |
| `lady.clothes_chest` (Tasks) | `lady.chest` (matches `furniture.py`) |
| `lady.shrine_candle` (Scares) | `lady.shrine_shelf.candle` |
| `lady.mirror`, `lady.mirror.cloth` | `lady.dressing_table.mirror`, `.mirror_cloth` |

## What I checked and what I am unsure of

**Checked:** Every "Must have" from `living-quarters.md`, all 20 finds (`bcf05de`), 15 scares (`fac9207`), 6 tasks (`e33e1c6`), and sounds (`11a2022`) appear once under one unified ID across the 5 tables. Audited every room against `living-quarters.md` L171 minimums, added zero new ideas, and kept under 3,000 words.

**Unsure of:**
1. **`furniture.py` child suffixes:** `furniture.py` creates `.quilt`, `.pillow`, `.curtainW/E`, `.lid`, `.doorW/E`; Parts 2–6 modellers should preserve those exact names in `objects.json`.
2. **Dark corners & move-behind gaps:** Flagged missing dark corners (all 5 rooms), missing flame (Child), missing 2nd loud object (Living), and missing move-behind items (Master/Lady) without inventing new props ("No new ideas on this page").
