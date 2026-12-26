# Task Pool Self-Check (B4)

26 December 2026, Antigravity (Round six, B4). Covers all six full stories (`warning_under_stage`, `twelve_tellers`, `unopened_packets`, `green_coat`, `thirty_taels`, `melon_seeds` — **60 long tasks** in total).

**Three best points**

1. **Zero faults across 60 tasks.** `node docs/manor-horror/sim/pool-check.js docs/manor-horror/task-pool /tmp/toomany-tasks.js` reports `6 stories, 60 tasks` and `No faults.`, with all 7 starting rooms covered in every story and 4 distinct hidden items per story (checked by hand as well as script).
2. **Zero new rooms, zero `newThings`, and zero new sounds.** Every single cue across 60 tasks uses existing `sound.js` primitives (`step`, `knock`, `breath`, `whisper`, `rustle`, `creak`, `lid`, `scrape`, `clap`, `puff`, `flare`, `bell`, `gong`, `drum`, `pluck`, `silence`). Only 20 lightweight visual/movement flourishes are marked `new:`, and every one degrades gracefully to existing lantern dips and part motions.
3. **Real structural fixes, not word-polishing.** Reviewing all 60 tasks exposed three thematic clusters—four yard-tree endings in `melon_seeds`, six dry-cough endings in `unopened_packets`, and four green-sleeve endings in `green_coat`—all of which were rewritten in the JSON and Markdown files before this check was pushed.

---

## 1. Automated check (`pool-check.js`)

Command run: `node docs/manor-horror/sim/pool-check.js docs/manor-horror/task-pool /tmp/toomany-tasks.js`

Result: `6 stories, 60 tasks` · **`No faults.`**

Only three `(last.place, last.do)` pairs repeat across all 60 tasks, and each pair plays completely differently:

| Place & action | Task A | Task B | Why they do not feel alike |
| --- | --- | --- | --- |
| `vanity`, `stare` | `melon_seeds/daughter`: wide-brimmed hat bows politely beside a small stool in the glass and leaves two black shells | `unopened_packets/lady_shen`: cloth drops, warm breath fogs the glass, then breaks into a choked cough behind your neck | Polite visual reflection vs. intimate breath and choked cough on glass. |
| `dinner`, `raise` | `melon_seeds/lady_shen`: full seed bowl empties silently handful by handful while the sixth stool scrapes back | `warning_under_stage/quiet_friend`: freezing winter mist clouds your breath while the stool across from you pulls close with zero mist above it | Quiet eating ritual vs. living-vs-dead breath temperature contrast. |
| `washing`, `back` | `melon_seeds/laundress`: cold wet fingers tuck neatly split empty shells back into your dry hip pocket | `twelve_tellers/cook`: eleven even water drops onto stone, followed by a twelfth drop behind your ear with a porcelain clink | Physical pocket intrusion vs. rhythmic counting tension (11 → 12). |

**Note on `pool-check.js`:** The script caught every length, consecutive-room, consecutive-verb, and watch-gating issue accurately. One rule from the brief it does *not* check is the limit of at most 4 hidden items per story (all distinct); we verified that separately—every story has exactly 4 distinct hidden items (`warning_under_stage`: letter/mirror/shoe/seal; `twelve_tellers`: mask/fan/comb/flute; `unopened_packets`: seal/comb/letter/flute; `green_coat`: shoe/mirror/comb/fan; `thirty_taels`: seal/letter/mask/fan; `melon_seeds`: flute/shoe/seal/comb).

---

## 2. Ten weakest tasks found, and what was changed

*(Six additional tasks were already rewritten after reading B2 aloud: `warning_under_stage`'s `ferryman`, `teahouse_boy`, and `neighbour_woman`, plus `twelve_tellers`'s `cook`, `laundress`, and `eleventh_teller`. The ten below are the ten weakest remaining tasks found across the full 60-task pass.)*

| # | Task | What was wrong | What was changed |
| --- | --- | --- | --- |
| 1 | `melon_seeds/daughter` | One of four tasks in the same story ending under a yard tree (`treeE`) with `stare` and falling shells; too repetitive inside one night. | Moved `last` to `vanity` (`stare`): a wide-brimmed hat bows politely beside an empty child's stool in the mirror and leaves two shells on the lacquer. |
| 2 | `melon_seeds/laundress` | Another yard-tree ending (`treeNW`) instead of returning to where her story belongs (`washing` pole and the boy's winter pockets). | Moved `last` back to `washing` (`back`): wet fingers slip neatly split empty shells back into your own dry hip pocket; adjusted Ch3 step 3 (`robesW` → `front1`) so `back` is not repeated. |
| 3 | `melon_seeds/lady_shen` | Third yard-tree ending (`treeSE`) in the same story; felt detached from her nightly habit of filling the doorway saucer. | Moved `last` to `dinner` (`raise`): the full seed bowl empties silently handful by handful while the sixth stool scrapes back. |
| 4 | `unopened_packets/medicine_maid` | Ended on a dry cough behind the collar, duplicating the cough beat already used in `doctor_qingzhu`, `old_master`, `lady_shen`, and `eldest_son`. | Rebuilt `last` at `figure` (`back`) around her own craft: cold ceramic pot hissing sweet rock-sugar steam while an unopened square wrapper slides beneath your heel. |
| 5 | `unopened_packets/nanny` | Also leaned on a muffled cough through the wall at `horse`. | Refocused `last` at `horse` (`back`) on the dreaded silence outside the bolts: heavy boots drag past, halt dead at the door crack, and a single fingernail scrapes the wood. |
| 6 | `thirty_taels/captain_lan` | Melting frost coin-rings on `front1` felt too gentle and passive for the scarred, blunt escort captain. | Replaced with a heavy physical drop at `front1` (`raise`): a soaked blue pouch lands hard on the bench, clinking with thirty river-cold ingots. |
| 7 | `thirty_taels/porter` | An ingot hanging on a tree limb (`treeW`) felt arbitrary and disconnected from his guilt over sweeping river mud away. | Rewrote `treeW` (`stare`) around his swept silt: fresh wet river-mud footprints rise from the roots where he dumped the dirt and walk straight back toward the Counting House. |
| 8 | `green_coat/lady_shen` | Used a green sleeve passing at the edge of the screen—too close to `laundress`, `nanny`, and `lady_hongxiu`. | Rebuilt `tablets` (`stare`) around her family roll book: an extra ink tick darkens beside her shadow while a quiet girl's voice outside calls *"Mother, I am still downstairs."* |
| 9 | `green_coat/lady_hongxiu` | Fourth green-cuff ending in `green_coat` (`front3`). | Refocused `front3` (`raise`) on her widow's courtesy: a cold porcelain teacup lifts cleanly into empty air, pauses for a sip, sets down dry, and turns toward you. |
| 10 | `warning_under_stage/watchman` | In Chapter 3, the village watchman wandered into the Apothecary and Rockery Grotto just "to slow his heart," which broke momentum after Chapter 2. | Rewrote all three Chapter 3 steps so he is actively checking the rear door and dark rock lane hoping the knocking came from outside—before realizing the hill is dead silent and the sound is strictly under the stage. |

---

## 3. Last moments that still feel alike (although their words and places differ)

Even with almost no `(place, action)` overlap, reading all 60 last moments side by side surfaces four thematic families that share a similar feel:

1. **Dry coughs behind you or through a wall (4 left in `unopened_packets`):** `doctor_qingzhu` (`needle`), `old_master` (`clock`), `lady_shen` (`vanity`), `eldest_son` (`robesE`). Each now has a distinct visual anchor (spotless silver needle, frozen clock pendulum, fogged mirror cloth, damp bunched silk sleeve), and since players only draw one story per night and 2–8 of its 10 tasks, at most 1–3 players ever experience them together—still worth knowing if Winner picks subsets for short playtests.
2. **Counting-to-N-plus-one audio beats (4 across 4 stories):** `warning_under_stage/caretaker` (4 bells stop, 5th keeps swinging), `twelve_tellers/head_clerk` (11 beads slide, 12th drops alone), `twelve_tellers/cook` (11 drops, 12th porcelain clink), `thirty_taels/shopkeeper_jin` (30 silver clinks, 31st dull thud). Each lives in a different story, so they never collide on the same night.
3. **Wet footprints appearing on stone or wall (3 across 3 stories):** `warning_under_stage/runner_friend` (sign on ladder rung), `twelve_tellers/laundress` (3 yellow clay prints walking straight into solid hall brick), `thirty_taels/porter` (4 river-silt prints walking back from the tree roots toward the clerks). Different stories, different mud/directions, and all work muted.
4. **Green coat fabric pressing/moving nearby (3 left in `green_coat`):** `daughter` (green hem brushing heel at `curtainW`), `laundress` (pond-soaked coat draping your shoulders at `servantBoy`), `nanny` (green silhouette smoothing its collar behind the pillar at `passageLamp`). Different heights and distances (ankle vs. shoulders vs. across the hall), so they now read cleanly apart.

---

## 4. Every new sound, part, and thing to build (counted, cheapest first)

- **New sounds (`sound.js`):** **0.** All 60 tasks use existing `sound.js` calls.
- **New room props (`newThings`):** **0.** Every task begins, steps, and ends on existing `PLACES`.
- **New visual/movement flourishes marked `new:` across 180 chapter signs + last moments:** **20 total**, ranked cheapest to heaviest:

| Tier & cost | Count | Items | Where used |
| --- | --- | --- | --- |
| **Tier 1: Flat 2D floor/page decals** (fade-in quad on existing surface; ~10 lines shared helper) | **9** | 1. Mud flake at screen base<br>2. Muddy print on cellar ladder rung<br>3. Widening wet ring on cellar floor<br>4. Pale thumbprint on ledger line 12<br>5. Yellow clay smear on exit sill<br>6. 3 yellow footprints leading into hall wall<br>7. Chalk birth-hour stroke on blank tablet<br>8. 7 dark "unopened" marks on counting slip<br>9. 4 wet river-silt prints from west tree | `warning_under_stage/leader` (ch1)<br>`warning_under_stage/runner_friend` (ch2)<br>`warning_under_stage/ferryman` (ch2)<br>`twelve_tellers/steward` (last)<br>`twelve_tellers/laundress` (ch1)<br>`twelve_tellers/laundress` (last)<br>`twelve_tellers/eleventh_teller` (last)<br>`unopened_packets/steward` (last)<br>`thirty_taels/porter` (last) |
| **Tier 2: Screen-edge HUD / particle overlays** (CSS/canvas overlay on player phone only) | **3** | 10. Dust trickle from cellar hatch<br>11. Wet dark sleeve borders at left/right edge<br>12. Green silhouette shifting behind pillar | `warning_under_stage/leader` (ch2)<br>`green_coat/laundress` (last)<br>`green_coat/nanny` (last) |
| **Tier 3: Tiny moving low-poly props** (1 simple primitive sliding or spinning) | **6** | 13. 2 black melon shells dropping on bench<br>14. Heap of shells sweeping out under bench<br>15. Damp receipt slip sliding out from under judge cloth<br>16. Spinning silver glint stopping flat at boot<br>17. Thin bamboo cane tip sliding under `doorIn` sill<br>18. 3 rusted nail-heads rising 1.5 cm at `doorOut` sill | `melon_seeds/little_boy` (last)<br>`melon_seeds/sweeping_maid` (last)<br>`thirty_taels/junior_clerk` (last)<br>`thirty_taels/nanny` (last)<br>`twelve_tellers/porter` (last)<br>`warning_under_stage/carpenter_son` (last) |
| **Tier 4: Multi-part / surface reflection animations** (highest effort; optional upgrade over lantern-dip fallback) | **2** | 19. 5-shadow puppet slide behind child's cloth screen<br>20. 4 pale face reflections rising on well water surface | `warning_under_stage/lantern_friend` (last)<br>`warning_under_stage/neighbour_woman` (last) |

Every single Tier 1–4 item can fall back on day one to its paired existing part movement + lantern dip + `sound.js` cue without losing clarity when muted.

---

## 5. Three stories to play first (and with how many people)

1. **`warning_under_stage` (台下字条) — Play first with 4 players** (can run 2–6).
   - *Why first:* Connects straight out of the opening film's "last winter, four friends came." Having 4 players mirror the 4 winter guests makes the midnight turn (*"Yet their leader walked out first, and never went below"*) hit immediately at the gate when players decide whose hand to take.
2. **`unopened_packets` (没拆开的七包药) — Play second with 3 or 4 players.**
   - *Why second:* Zero new assets needed for 9 of its 10 tasks, showcases the newly joined Apothecary (`needle`, `drawer`, `figure`), and delivers the purest human tragedy in the pool (pure rock sugar locked away out of paranoia). Works brilliantly even with 2–3 players because any two perspectives (e.g. Doctor Qingzhu + Old Master Shen, or Lady Shen + Nanny) instantly form a heartbreaking picture.
3. **`melon_seeds` (每天少一把的瓜子) — Play third with 5 to 8 players.**
   - *Why third:* Starts warm and almost comic at the first bell (*"Everyone blamed the boy"*), lulling a larger party into laughing before the midnight twist drops the temperature across the courtyard. With 5–8 players comparing notes at the gate—one seeing the boy sick in bed while seeds still vanished, one hearing the "echo" crack back unprompted, one shaking wet empty hulls from dry pockets—the room erupts in chills.

---

## Checked and unsure of

- **Checked:** Ran `pool-check.js` on all 6 `.json` files (`6 stories, 60 tasks`, `No faults.`); verified all 4 hidden items per story are unique; verified all 10 rewrites re-rendered cleanly into their `.md` companions; verified every `new:` move and sound count by script.
- **Unsure of:** Real playtesters have not walked the exact routes of these 60 tasks yet—some consecutive step pairs across the house and the grotto/cellar may feel slightly long for 2-player nights if the ghost spawns between them. If walking time runs tight, swapping a grotto step in Chapter 3 for a closer hall or living-room step is easy without changing any story text.
