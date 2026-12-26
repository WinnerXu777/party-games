# Antigravity Round Six Report (B5)

26 December 2026 · Branch: `ag/round-eleven-task-pool` · Folders: `docs/manor-horror/task-pool/`, `docs/manor-horror/scare-pool/` · Zero game code or 3D rooms changed.

**Three best points**

1. **Full 6-story, 60-task hidden task pool + 24-story map (B1–B4).** All six stories (`warning_under_stage`, `twelve_tellers`, `unopened_packets`, `green_coat`, `thirty_taels`, `melon_seeds`) were written Chinese-first, read aloud, rewritten across 16 tasks in total (6 in B2, 10 in B4), and pass `pool-check.js` with **`No faults.`** Zero new sounds and zero `newThings` required.
2. **Full 61-scare room scare pool across all 12 room groups (B4b).** Every single scare uses only real part IDs and states verified against each room's `objects.json` on `claude/project-thread-hbl56k` and the 18 allowed `sound.js` primitives, with zero overlap against taken scares, full `soft` fallbacks for all 17 loud scares, and `scare-check.js` reporting **`No faults.`**
3. **Every piece pushed incrementally and clean for review.** No push to `main` or `claude/project-thread-hbl56k`; only the round-six row in `under_implementation.md` and the latest entry in `current-stage.md` were touched on `round-eleven-manor-horror`.

---

## What is done

| Piece | Files on `ag/round-eleven-task-pool` | Verification |
| --- | --- | --- |
| **B1** | `docs/manor-horror/task-pool/task-pool-map.md` | 24 ranked bilingual stories (Chinese first), 10 fear categories (max 3 each), 4 actor stories total (3 kept), Plots 4–12 of `small-plots.md` upgraded, 4 weakest crossed out, continuity table confirming zero canon fights. |
| **B2** | `warning_under_stage.{json,md}`, `twelve_tellers.{json,md}` | 20 long tasks (10 each); 3 weakest tasks rewritten per story after reading aloud. `pool-check.js`: `No faults.` |
| **B3** | `unopened_packets.{json,md}`, `green_coat.{json,md}`, `thirty_taels.{json,md}`, `melon_seeds.{json,md}` | 40 more long tasks (60 total across 6 stories), pushed one story per commit. `pool-check.js`: `No faults.` |
| **B4** | `docs/manor-horror/task-pool/task-pool-self-check.md` + 10 task upgrades | Audited all 60 tasks, fixed 3 thematic clusters (yard trees, dry coughs, green sleeves) across 10 tasks, ranked all 20 optional `new:` visual flourishes cheapest-first, picked top 3 stories to play first. `pool-check.js`: `6 stories, 60 tasks · No faults.` |
| **B4b** | `docs/manor-horror/scare-pool/scare-pool.{json,md}`, `scare-check.js` | 61 new single-phone room scares (8 each for Hall, Counting House, Grotto, Cellar, Apothecary; 3 each for Living, Master, Child, Servants, Lady, Stage/Yard, Backyard/Alley), pushed room-by-room. Includes room sightline surveys, best/weakest marks per room, muted + `soft` specs, and top-10 build list. `scare-check.js`: `61 scares checked across 12 rooms · No faults.` |
| **B5** | `docs/manor-horror/task-pool/antigravity-round-six-report.md` | This report; status updated on `round-eleven-manor-horror`. |

**Note on `pool-check.js`:** Works cleanly with zero workarounds needed. One rule from the brief it does not enforce is "at most 4 hidden items per story, each different"—we verified manually that every story uses exactly 4 distinct hidden items.

---

## What is not done

- Stories 7–20 from `task-pool-map.md` were not expanded into full 10-task JSONs (six strong stories / 60 tasks was the target; stopping here keeps quality high rather than thinning later stories).
- No integration into `games/toomany/` (`haunts.js`, `tasks.js`, `words.js`)—strictly writing, data, and check scripts only.

## What was not checked

- **No live browser or real-phone playtest.** Walking times between consecutive steps across far rooms (e.g. family house to grotto/cellar) and real-time audio/visual pacing of the 61 scares have not been walked or timed in the 3D engine on an iPhone.
- **Blender preview PNGs.** Room layouts, entry doors, sightlines, and movable parts were verified directly from every room's `objects.json` and `games/toomany/tasks.js` coordinates rather than viewing rendered PNGs; if any `set` flame toggle (`lit`/`out`) on a prop without a dedicated light mesh needs a `part` `glow` call instead (or vice versa), it is a one-line swap in `scare-pool.json`.
- **No external reader yet.** Chinese spoken rhythm and English horror punch were read aloud and self-audited, awaiting Winner's and Claude's review.
