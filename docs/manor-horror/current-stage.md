# Current stage

Last updated: 25 December 2026.

## What works

- The first night of One Too Many on the Opera Stage, for 2 to 4 players, in English and Chinese. Opening film, seven endings, a small map, asking for help, music and picture that follow the ghost, and a flinch that calls it. Details: [one-too-many.md](one-too-many.md).
- Tested by the engine, task, word and position tests and in a simulated phone browser. Caleb has played a night. Sound has not been judged by ear, and the motion sensor and the speed, including the newer 3D, have not been checked on a real phone.

## On the test site

- Build: `124af68`, since 25 December 2026, 12:31 Toronto time. The test site is deployed by hand, so it can lag behind the branch. Ask Caleb for the link.
- New to try: **the new friends and the Stand-In.** About 4 MB more on the first visit.
- New to try: **the courtyard in live 3D.** The first visit loads about 22 MB. The ? button shows how many pictures a second the phone draws. `?look=pictures` goes back to the old version and `?look=live` to the new one.
- Still to judge from the build before: the map, "Ask for help", the music and picture when the ghost comes near, and flinching or shaking the phone.

## Which branch holds what

| Branch | Holds | In the game? |
| --- | --- | --- |
| `round-eleven-manor-horror` | The game, the design pages, these five files | It is the game |
| `ag/round-eleven-manor-live` | The game with the courtyard in live 3D instead of pictures, and the finished room files in `experiments/manor-stage-3d/web/` | Yes |
| `ag/round-eleven-manor-tour` | The 3D Manor tour in live 3D with garden, ponds and trees (`manor.js`, `web/garden/`), and the newest room tools | Ready to merge. It does not change the game |
| `ag/round-eleven-manor-look` | Courtyard in live 3D, the shared room tools, `ROOMS.md`, `MATERIALS.md` | No |
| `ag/round-eleven-ancestral-hall` | Ancestral Hall 祠堂, live 3D, with a set of files for the game | Ready to join, not yet in the game |
| `ag/round-eleven-counting-house` | Counting House 账房 | No |
| `ag/round-eleven-rockery-grotto` | Rockery Grotto 假山 | No |
| `ag/round-eleven-characters` | The game with the new people (friends, the copy, the Stand-In) and how they are made | Yes |
| `ag/round-eleven-tasks-brainstorm` | Antigravity's pool of task ideas, reviewed | Ideas only |
| `ag/round-eleven-manor-plot`, `ag/round-eleven-two-houses` | Gemini's story drafts. Their reviews are on the game branch | Story used or kept for Two Houses |

The rooms are in `experiments/manor-stage-3d/blender/<room>/` on their branches. The hall, grotto and Counting House branches each carry a copy of the `ancestral_hall` tools.

None of this is on `main`.

## Waiting for Caleb

- **For Caleb to know, nothing to answer:** Winner's side has taken over how a night ends and decided it: Antigravity's "Hold the Bar" 替人开门, with four repairs ([the-gate.md](the-gate.md), at the top). Winner's side also drives everything nobody has claimed. What your threads have claimed stays yours, and so does all game code. Next for the game thread: the clues of the night, then the rules on the stage.
- On a real phone: does a flinch call the ghost, and does walking about not call it? Is the ghost's music scary enough?
- Play a night with a friend and say what is dull, unfair or not scary. Go through the errands in [tasks.md](tasks.md).
- The look of the Ancestral Hall, and the speed of the live courtyard on a real phone.
- Do the new characters set the look for everyone? To be judged on a phone, once they are on the test site.
- How the opening film and endings look and sound on real phones.

## Pushed lately

Newest first. One entry for each push: date, who, branch and commit, what changed, what was and was not tested.

- 2026-12-25, Antigravity, `ag/round-eleven-family-house-scares` fac9207: A2 repair — `living.clock_strike` silent once stopped, `servants.seventh_quilt` visual only, `living.portrait_gaze` uses one portrait (`portrait3`), all 5 loud scares suppressed during `Face it`, `bell_board` settled at 6 bells. Document only.
- 2026-12-25, Antigravity, `ag/round-eleven-family-house-finds` bcf05de: A1 repair — updated `lady.leave_slip` English line to `"Leave the trunks. Go before it is too late."` Document only.
- 2026-12-25, Winner's Antigravity review thread, `claude/project-thread-8shasj` e7b2edc: review of Antigravity's tasks 1 to 7 and 9 (`review-of-antigravity-round-one.md`) and its list for round two (`antigravity-task-list-two.md`). For the game thread: 26 of the 30 text changes in `antigravity-word-check.md` are good, the review has better versions of the other four, and sounds in the game go through walls today. Documents only.
- 2026-12-25, Antigravity, `ag/round-eleven-upstairs-plan` e719a94: `docs/manor-horror/antigravity-upstairs-plan.md`, plan for the daughter's room, eldest son's room, and sheet loft (house-axis coordinates with >= 1.3 m lanes, 8 low 1.45 m sheet rails, stair portal transition, 12 finds, 6 scares, 1 3-room Hold the Bar long task, <= 230k tris / 3.3 MB). Checked by script; document only.
- 2026-12-25, Antigravity, `ag/round-eleven-cellar-plan` 8973160: `docs/manor-horror/antigravity-cellar-plan.md`, architectural and gameplay plan for the cellar and well under the Opera Stage (boxes verified against `architecture.py`, `>= 2.165 m` clearance everywhere, 20 `objects.md` items, ceiling-slit lantern design, 3 scares, 3 task steps, mobile budget). Checked by script; document only.
- 2026-12-25, Antigravity, `ag/round-eleven-playtest-sheet` 75c6922: `docs/manor-horror/antigravity-playtest-sheet.md`, spoiler-free bilingual playtest sheet (under 2 pages per language) for the first real-phone evening, with ordered prep, silent observer guide, 10 open questions, report table, and separate observer-only spoiler box. Checked by script; document only.
- 2026-12-25, Antigravity, `ag/round-eleven-word-check` 707cf45: `docs/manor-horror/antigravity-word-check.md`, full audit of `words.js` (154 keys) and `tale.js` (43 keys) with 30 proposed improvements verified programmatically against `test-words.js` (0 real mistakes in `tale.js`). Document only, no game files changed.
- 2026-12-25, Antigravity, `ag/round-eleven-family-house-sounds` 9acf0f3: `docs/manor-horror/antigravity-family-house-sounds.md`, 52 sounds across all 8 family-house areas (47 `sound.js`/synth, 5 optional CC0 recordings, 10 marked most important, every sound paired with a visual cue). Checked by script; document only.
- 2026-12-25, Antigravity, `ag/round-eleven-family-house-tasks` bf2f336: `docs/manor-horror/antigravity-family-house-tasks.md`, six 3-part multi-room long tasks (54 bilingual step lines) across all five family-house rooms built for Hold the Bar, max walk ~12 s. Checked counts and rules by script; document only.
- 2026-12-25, Antigravity, `ag/round-eleven-family-house-finds` d423f57: revised `docs/manor-horror/antigravity-family-house-finds.md` per `review-of-family-house-finds.md` (all 9 changes + replacement `lady.leave_slip`, punctuation-free vertical columns on old paper, show-don't-explain lines, only `child.hat_puppet` moves). Verified counts and limits by script; document only.
- 2026-12-25, Antigravity, `ag/round-eleven-family-house-scares` 618fb16: `docs/manor-horror/antigravity-family-house-scares.md`, 15 scares across the five downstairs rooms (3 per room, 5 loud max, 5 upgrades max) with discrete `objects.md` nodes and states. Checked counts and limits by script; document only, no game code changed.
- 2026-12-25, Winner's Antigravity review thread, `claude/project-thread-8shasj` 98d0fc1: review of the 20 finds for the family house (`review-of-family-house-finds.md`): 10 to use, 9 to change, 1 to replace. A document only.
- 2026-12-25, Winner's Antigravity review thread, `claude/project-thread-8shasj` c577780: Winner chose "Hold the Bar" for the end of a night instead of "Do not look back" in the entry below. Rules and repairs in `picks-from-winners-side.md`, simulated with the new `sim/bar.js`. Documents and a simulation only, nothing tried with real people.
- 2026-12-25, Antigravity, `ag/round-eleven-family-house-finds` 6f67f04: `docs/manor-horror/antigravity-family-house-finds.md`, 20 small finds (4 per downstairs room) in English and Chinese with a five-room timeline of that night. Checked counts, limits, and room inventory by script; document only, no game code changed.
- 2026-12-25, Winner's Antigravity review thread, `claude/project-thread-8shasj` 1feb4a0: how a night ends is decided ("Do not look back", see the top of `the-gate.md`), twelve of the 126 task ideas recommended, and two more tasks for Antigravity: a plan for upstairs, and the cellar and well as a model (`picks-from-winners-side.md`, `antigravity-task-list.md`). `sim/circle.js` was run with other numbers. Documents only, nothing tried with real people.
- 2026-12-25, Winner's Antigravity review thread, `claude/project-thread-8shasj` cff7c2e: `antigravity-task-list.md`, eight writing and review tasks for Antigravity, the finds in the family house first. A document only.
- 2026-12-25, Winner's Antigravity review thread, `claude/project-thread-8shasj` e61b82c: `brief-family-house-finds.md`, the brief for 20 things to find in the family house, in English and Chinese. A document only.
- 2026-12-25, Antigravity, `ag/round-eleven-gate-review` b7cbca1: comments by Antigravity reviewing `the-gate.md` (`docs/manor-horror/antigravity-gate-review.md`, under review): `sim/circle.js` findings (*always looks* beating *knows half* at `4p/2` & `6p/3`), fixes for *Do Not Look Back*, and a full deep polish + 2–8p simulation of *Hold the Bar (`替人开门`)* (physical door conservation, converted-guessing-converted secret allies with 1-for-1 debt, fallen-body slip, *First + Backup* and *Relay Chain* staging, 15 s phone reveal) plus real-life tells (*No Warm Breath / `无白气`*). Document only, no game code changed.
- 2026-12-25, 3D thread, `ag/round-eleven-manor-tour` 96895f0: the 3D Manor tour draws the courtyard, the stage and the wings live, and round them the garden with both bridges, ponds that mirror, 53 trees and distant hills. The 360 degree pictures stay as the fallback and behind `?look=pictures`. First visit about 27 MB, later visits 0.1 MB. Moonlight no longer makes grass and earth shine, which leaves the game's courtyard as it was (compared from three places). Up to date with `round-eleven-manor-horror`. Tested with `experiments/manor-stage-3d/check.js` in a simulated phone browser: every button, walking, railings, the map, a second visit, both looks and the fallback; and the game's rule tests. Not tested: a real phone. Close to a pond it draws up to 1.1 million triangles, so that is the place to watch the speed.
- 2026-12-25, game thread, `round-eleven-manor-horror` 124af68: the ghost walks round tables, pillars and walls instead of through them (`ground.js`, written from walk.json). Tested: rules, errands, positions, 180 simulated nights with as many lanterns lost as before, and one whole night with 2 players in the simulated phone just before a last fix to how a start of fright calls it. Not tested: a real phone.
- 2026-12-25, Winner's family house thread, `round-eleven-manor-horror`: the plan of the family house corrected with Caleb. Bedroom front doors, up- and downstairs, now lie between two pillars, the pillars stand 0.75 m further forward and the veranda is 0.1 m deeper ([living-quarters.md](living-quarters.md), map of the rooms). Part 1 is claimed. Documents only.
- 2026-12-25, game thread, `round-eleven-manor-horror`: the plan without points, `sim/one-task.js`. The version with five marks below no longer counts.
- 2026-12-25, characters thread and game thread, `round-eleven-manor-horror` 01b963b: the new friend and the Stand-In are in One Too Many. Tested in a simulated phone: a whole night with 4 players in Chinese, rules, words, positions. The characters thread also ran 3 players and two endings. Not tested: a real phone.
- 2026-12-25, characters thread, `ag/round-eleven-characters` 1ffb19d: the friends, the ghost that copies them and the stranger in white are the new people: scanned heads, sewn robes that swing in a walk, veil, own shadows. In the ending a friend's head really comes off. Under 25,000 triangles each, a rougher copy beyond 8 m, about 4 MB more on the first visit. It holds round-eleven-manor-horror up to c8efeda and merges cleanly; the bundle is not in it. Tested in a simulated phone browser: a whole night with three players including the ghost, being caught and every kind of sabotage (before the last merge), a short night with four, two endings, `?look=pictures`; the rule, task, word and position tests. Not tested: a real phone (speed above all). The seated guests, the sleeve and the face in the closet are still the old ones. How it works: `characters.md` on that branch.
- 2026-12-25, game thread, `round-eleven-manor-horror`: plan for one long night rewritten: five marks, who wins when a converted player walks out, the accusation at the gate, two players, more of the opening. About 5,000 more simulated nights (`sim/long.js`). No game code changed.
- 2026-12-25, living quarters thread, `round-eleven-manor-horror`: plan and maps for the family house with living room and bedrooms ([living-quarters.md](living-quarters.md)). It is split into seven parts that are free to claim. Documents only, nothing is modelled.
- 2026-12-25, Ancestral Hall thread, `ag/round-eleven-ancestral-hall` 4148d91: the hall for the game. It stands in the courtyard's coordinates and brings the path from the east bridge, its moon gate and its wall. One set of files, 12 MB (the room, moonlight, lamp light, only the textures the courtyard does not have, walking area, 222 things, the places of four doors); the files are in the project folder, the scripts and notes on the branch. Tested in a simulated phone browser on its own: every thing opens, moves and breaks, every place can be reached, the pictures match the hall's own page. Not tested: together with the courtyard in one page, a real phone.
- 2026-12-25, Antigravity, `ag/round-eleven-brainstorm-two` cb62a98: `docs/manor-horror/antigravity-round-two.md` answering `brief-round-two.md` (three voting schemes, 2/3/4p conversion arithmetic, plausible-deniability sabotage, helping dilemma, eight new Stage/Hall multi-step tasks, 20-minute watch escalation, 18-second opening coda). Document only, no code changed or tested.
- 2026-12-25, 3D thread and game thread, `round-eleven-manor-horror` 3a30f37: the courtyard in live 3D is in the game, and the ? panel shows its speed. Tested in a simulated phone browser: whole nights with 4 players in Chinese and with 2 sideways, rules, words, positions. Not tested: a real phone.
- 2026-12-25, game thread: list of new rooms that a friend can model ([new-rooms.md](new-rooms.md)).
- 2026-12-25, grotto thread, `ag/round-eleven-rockery-grotto` c00b494: the Rockery Grotto is now drawn live with the manor's shared tools (new `rockery_grotto/live/`, the old `live.py` is gone). Not merged to `main`, not tried on a real phone.
- 2026-12-25, brief thread, `round-eleven-antigravity-brief`: `brief-round-two.md`, the brief for Antigravity's round two brainstorm. A document only.
- 2026-12-25, game thread, `round-eleven-manor-horror`: plan for one long night, review of Antigravity's 126 task ideas, a simulation of the plan (`sim/long.js`). Documents only, the game is unchanged.
- 2026-12-25, 3D thread, `ag/round-eleven-manor-live` 37fcd0b: the courtyard of One Too Many is real 3D drawn live. Every lantern lights it and throws shadows, friends, the ghost, the gate and the audience stand in the same light, and the picture follows each step. The film's shadow play is unchanged. `?look=pictures` shows the old pictures, and a phone that cannot load the 3D falls back to them by itself. First visit: about 22 MB, later visits under 1 MB. `H.speed()` tells pictures a second. Tested in a simulated phone browser: a whole night with two players, the ghost coming near and all errands with three, the film, every ending; the rule, task, word and position tests. Not tested: a real phone (speed and heat above all), four players, Chinese. Whoever merges builds the bundle.
- 2026-12-25, game thread, `round-eleven-manor-horror` 1439ff8: the ghost coming near has its own music and drains the picture; a flinch or a shaken phone calls it. Tested: rules, words, whole nights in a simulated phone browser. Not tested: a real phone's motion sensor, the music by ear.
- 2026-12-25, collaboration docs thread, `round-eleven-manor-horror` cbb5550: these five files.
- 2026-12-25, Antigravity, `ag/round-eleven-tasks-brainstorm` 71ccac0: task building blocks and 126 task ideas. A document only.
- 2026-12-25, game thread, `round-eleven-manor-horror` dd2f7a4: small map at the top left, asking for help.
