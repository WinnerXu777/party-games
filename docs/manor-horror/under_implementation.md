# Under implementation

Claim work here **before** you start ([rule.md](rule.md)). State is one of: working, ready to merge, waiting for review, waiting for Caleb.

| Who | What | Branch | Files it owns for now | State | Since | Asks |
| --- | --- | --- | --- | --- | --- | --- |
| Claude thread "Design how the manor horror game plays" | The plan for one long night without points (one task each, one answer at the gate) is written and waits for Caleb. The live courtyard and the new characters are merged and on the test site | `round-eleven-manor-horror` | `games/toomany/` except the files of the 3D thread below, `tools/toomany-ui.js`, `one-too-many.md`, `tasks.md`, `one-long-night.md`, `review-of-antigravity-tasks.md`, `connected-manor.md`, `computer-version.md`, `objects.md` | working | 2026-12-25 | Pull before you push. From Winner's side: the ending is decided, see the top of `the-gate.md`. Twelve task ideas are recommended in `picks-from-winners-side.md` on `claude/project-thread-8shasj` |
| Claude thread "Rebuild 3D model in realistic quality" | The 3D Manor tour in live 3D, with garden, bridges, ponds and trees | `ag/round-eleven-manor-tour` (96895f0) | `experiments/manor-stage-3d/` except `blender/<other rooms>/` and `live/`, `web/` below | ready to merge | 2026-12-25 | Put it on the test site |
| Claude thread "Rebuild 3D model in realistic quality" | A second room next to the first: the Ancestral Hall behind the moon gate, first in the tour, then as files and calls the game can use. The Rockery Grotto after it | `ag/round-eleven-second-room` (not pushed yet) | `experiments/manor-stage-3d/live/`, `manor.js`, `web/hall/`, and `yard.js` in the game when it gets there | working | 2026-12-25 | |
| Claude thread "Model the Rockery Grotto" | The model and its live version are finished. Joining it to the game is with the 3D thread | `ag/round-eleven-rockery-grotto` | `experiments/manor-stage-3d/blender/rockery_grotto/` | waiting for Caleb | 2026-12-25 | Caleb's look |
| Claude thread "Make realistic horror characters" | The new friend and the Stand-In are merged and on the test site. The full set waits until Caleb has seen them on a phone | `ag/round-eleven-characters` | `games/toomany/people/`, `art/`, `src/actors.js`, `src/people.js`, and in `src/cast.js` only the line that passes on `figure()` and `stranger()` | waiting for Caleb | 2026-12-25 | |
| Claude thread "Model the Ancestral Hall" | The finished files of the Ancestral Hall for the game, in the courtyard's coordinates, with walking area, list of things and the places of its doors. How to use them: "For the game" in `ancestral_hall/live/README.md` on the branch. The 3D thread puts them into the loader | `ag/round-eleven-ancestral-hall` | `experiments/manor-stage-3d/blender/ancestral_hall/` | ready to merge | 2026-12-25 | 3D thread: leave out the courtyard's garden wall where the hall brings its own (x 30.2, y -5.97 to 9.57). Caleb's look |
| Claude thread "Plan bedrooms and family living quarters" | Answers questions about the plan of the family house. It models nothing. Caleb's friend corrects the doors, pillars and veranda in the plan (Caleb, 25 December), so the plan and its maps belong to whoever builds the empty house | `round-eleven-manor-horror` | none | waiting for review | 2026-12-25 | |
| Winner's Claude thread "Model the family house in Blender" | Part 1 of the family house: the empty house and shared furniture 内宅. Finished, with files for the phone. Winner has looked at the pictures and said yes (25 December). **How to start a room:** `family_house/README.md` on the branch. Two more threads of Winner's take the old master's and the youngest child's room | `round-eleven-family-house` (e04c630) | `experiments/manor-stage-3d/blender/family_house/`, `living-quarters.md`, `pictures/living-quarters*` | ready to merge | 2026-12-25 | Whoever joins it to the game: "For the game" in that README. Cellar: the ground between the stage steps is free, measures of the well and its winch are under "Layout" there |
| Winner's Claude thread "Model the old master's room" | Part 3 of the family house: Old Master Shen's bedroom 老爷房, furnished, from the empty house and its shared furniture | `round-eleven-master-room` | `experiments/manor-stage-3d/blender/master_room/` | working | 2026-12-25 | |
| Winner's Claude thread "Model the family house in Blender" | Part 2 of the family house: the living room 大堂 | `round-eleven-living-room` | `experiments/manor-stage-3d/blender/living_room/` | working | 2026-12-25 | |
| Winner's Claude thread "Model the youngest child's room" | Part 4 of the family house: the youngest child's room 小少爷房, on top of the empty house | `round-eleven-child-room` | `experiments/manor-stage-3d/blender/child_room/` | working | 2026-12-25 | |
| Antigravity | Critique of `the-gate.md` and new ending/clue ideas (comments by Antigravity, under review) | `ag/round-eleven-gate-review` | `docs/manor-horror/antigravity-gate-review.md` | waiting for review | 2026-12-25 | |
| Antigravity | Letters, diary pages and small things to find in the five downstairs rooms of the family house. A document only. Brief: `docs/manor-horror/brief-family-house-finds.md` on `claude/project-thread-8shasj`. Winner's Claude reviews it, Caleb picks | `ag/round-eleven-family-house-finds` (bcf05de) | `docs/manor-horror/antigravity-family-house-finds.md` | waiting for review | 2026-12-25 | A1 repair done |
| Antigravity | Task 2: Scares for the five rooms of the family house (`antigravity-family-house-scares.md`). List: `docs/manor-horror/antigravity-task-list.md` on `claude/project-thread-8shasj`. Winner's Claude reviews each, Winner or Caleb picks | `ag/round-eleven-family-house-scares` (fac9207) | `docs/manor-horror/antigravity-family-house-scares.md` | waiting for review | 2026-12-25 | A2 repair done |
| Antigravity | Task 3: Long tasks in the family house (`antigravity-family-house-tasks.md`). List: `docs/manor-horror/antigravity-task-list.md` on `claude/project-thread-8shasj` | `ag/round-eleven-family-house-tasks` (e33e1c6) | `docs/manor-horror/antigravity-family-house-tasks.md` | waiting for review | 2026-12-25 | A4 rework done |
| Antigravity | Task 4: Sounds of the family house (`antigravity-family-house-sounds.md`). List: `docs/manor-horror/antigravity-task-list.md` on `claude/project-thread-8shasj` | `ag/round-eleven-family-house-sounds` (11a2022) | `docs/manor-horror/antigravity-family-house-sounds.md` | waiting for review | 2026-12-25 | A7 repair done |
| Antigravity | Task 5: Check every line players read (`antigravity-word-check.md`). List: `docs/manor-horror/antigravity-task-list.md` on `claude/project-thread-8shasj` | `ag/round-eleven-word-check` (b556ce0) | `docs/manor-horror/antigravity-word-check.md` | waiting for review | 2026-12-25 | A6 repair done |
| Antigravity | Task 6: A sheet for the first real test evening (`antigravity-playtest-sheet.md`). List: `docs/manor-horror/antigravity-task-list.md` on `claude/project-thread-8shasj` | `ag/round-eleven-playtest-sheet` (75c6922) | `docs/manor-horror/antigravity-playtest-sheet.md` | done | 2026-12-25 | |
| Antigravity | Task 7: Plan for the cellar and the well (`antigravity-cellar-plan.md`). List: `docs/manor-horror/antigravity-task-list.md` on `claude/project-thread-8shasj` | `ag/round-eleven-cellar-plan` (722a54b) | `docs/manor-horror/antigravity-cellar-plan.md` | waiting for review | 2026-12-25 | A3 repair done |
| Antigravity | Task 9: Plan for the rooms upstairs (`antigravity-upstairs-plan.md`). List: `docs/manor-horror/antigravity-task-list.md` on `claude/project-thread-8shasj` | `ag/round-eleven-upstairs-plan` (f0f0faa) | `docs/manor-horror/antigravity-upstairs-plan.md` | waiting for review | 2026-12-25 | A5 repair done |
| Antigravity | Task 8: Review of the empty family house (`antigravity-family-house-review.md`). Reviewed `experiments/manor-stage-3d/blender/family_house/` on `origin/round-eleven-family-house` (d9fae8d/2021f88) | `ag/round-eleven-family-house-review` (6ae2c67) | `docs/manor-horror/antigravity-family-house-review.md` | waiting for review | 2026-12-25 | |
| Antigravity | The cellar and well 台下地窖、古井 as a model. Step A, a sample, after the repairs to its plan | `round-eleven-cellar` | `experiments/manor-stage-3d/blender/cellar/` | working | 2026-12-25 | |
| Antigravity | Round two B1: One sheet for each room, for the modellers (`antigravity-room-sheets.md`). List: `antigravity-task-list-two.md` on `claude/project-thread-8shasj` | `ag/round-eleven-room-sheets` (4ea63a9) | `docs/manor-horror/antigravity-room-sheets.md` | waiting for review | 2026-12-25 | |
| Antigravity | Round two B2: Pictures for the finds and scares (`pictures/family-house-art/`: 4 child drawings, 1 shadow puppet, 6 portraits + 1 eyes-turned twin, README). List: `antigravity-task-list-two.md` | `ag/round-eleven-family-house-art` (5e8177d) | `docs/manor-horror/pictures/family-house-art/` | waiting for review | 2026-12-25 | |
| Antigravity | Round two B3: Hold the Bar, second by second (`antigravity-bar-script.md`). List: `antigravity-task-list-two.md` on `claude/project-thread-8shasj` | `ag/round-eleven-bar-script` (d1af89b) | `docs/manor-horror/antigravity-bar-script.md` | waiting for review | 2026-12-25 | |
| Winner's Claude thread "Assign and review Antigravity's work" | Gives Antigravity its tasks and reviews them. Has decided how a night ends | `claude/project-thread-8shasj` | `the-gate.md`, `docs/manor-horror/brief-family-house-finds.md`, `antigravity-task-list.md`, `picks-from-winners-side.md` | working | 2026-12-25 | |

## Coming next, already spoken for

The game thread: test site, merging the live courtyard, the Ancestral Hall as the second region, one long night if Caleb says yes, more tasks. The 3D thread: the Ancestral Hall in live 3D for the game.

## Free to claim

**The family house,** for Caleb's friend, in this order: [living-quarters.md](living-quarters.md). Take one part, move its row up into the table with your name, push, then start.

| Part | Branch | Folder | Note |
| --- | --- | --- | --- |
| 5. Servants 下房 | `round-eleven-servants-room` | `.../blender/servants_room/` | |
| 6. Lady of the house 太太房 | `round-eleven-lady-room` | `.../blender/lady_room/` | |
| 7. Upstairs: daughter, eldest son, sheet loft | `round-eleven-upstairs` | `.../blender/upstairs/` | ask first, the game knows only one floor today |

**Single rooms,** for a friend with their own Claude (Caleb, 25 December). What each one is, what must be in it, where it joins and where to get the materials: [new-rooms.md](new-rooms.md). Take one, move its row up into the table with your name, push, then start. Joining a room to the game stays with Caleb's threads.

| Room | Branch | Folder | Note |
| --- | --- | --- | --- |
| Apothecary 药房 | `round-eleven-apothecary` | `.../blender/apothecary/` | behind the grotto's slab |
| Sutra Pavilion 藏经阁 | `round-eleven-sutra-pavilion` | `.../blender/sutra_pavilion/` | beside the passage from the grotto to the family house |
| Tea Room 茶室 | `round-eleven-tea-room` | `.../blender/tea_room/` | at the pond |
| Star Tower 观星楼 | `round-eleven-star-tower` | `.../blender/star_tower/` | ask first, it may be too much for phones |

For anything else from [roadmap.md](roadmap.md), ask Caleb before you start.
