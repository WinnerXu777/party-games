# Under implementation

Claim work here **before** you start ([rule.md](rule.md)). State is one of: working, ready to merge, waiting for review, waiting for Caleb.

| Who | What | Branch | Files it owns for now | State | Since | Asks |
| --- | --- | --- | --- | --- | --- | --- |
| Claude thread "Design how the manor horror game plays" | Merging the live courtyard and putting it on the test site. The plan for one long night waits for Caleb | `round-eleven-manor-horror` | `games/toomany/` except the files of the 3D thread below, `tools/toomany-ui.js`, `one-too-many.md`, `tasks.md`, `one-long-night.md`, `review-of-antigravity-tasks.md`, `connected-manor.md`, `computer-version.md`, `objects.md` | working | 2026-12-25 | Pull before you push |
| Claude thread "Rebuild 3D model in realistic quality" | The live 3D courtyard inside One Too Many | `ag/round-eleven-manor-live` 37fcd0b | `games/toomany/src/house.js`, `yard.js`, `opera-stage.js`, `cast.js`, two lines of `main.js`, one line of `endings.js`, `games/toomany/package.json`, `sw.js` | ready to merge | 2026-12-25 | Build the bundle after merging. Please show `H.speed()` in the ? panel, so that Caleb can read the number on a phone |
| Claude thread "Rebuild 3D model in realistic quality" | The same courtyard in the 3D Manor tour, on a test page, with the ponds and bridges added. Then a second room can be loaded next to the first | `ag/round-eleven-manor-tour` (not pushed yet) | `experiments/manor-stage-3d/` except `blender/<other rooms>/` | working | 2026-12-25 | |
| Claude thread "Model the Rockery Grotto" | The Rockery Grotto model | `ag/round-eleven-rockery-grotto` | `experiments/manor-stage-3d/blender/rockery_grotto/` | working | 2026-12-25 | |
| Claude thread "Make realistic horror characters" | The new friend and the Stand-In inside One Too Many, on top of the live courtyard, so that Caleb sees them move on a phone. The full set still waits for Caleb's answer on the look | `ag/round-eleven-characters` | `games/toomany/people/`, `art/`, `src/actors.js`, `src/people.js`, and in `src/cast.js` only `figure()` and `stranger()` (it starts from 3528cb3 of the 3D thread) | working | 2026-12-25 | |
| Claude thread "Model the Ancestral Hall" | The finished files of the Ancestral Hall for the game: turned into the courtyard's coordinates, with walking area, list of things and the places of its doors. The 3D thread puts them into the loader | `ag/round-eleven-ancestral-hall` | `experiments/manor-stage-3d/blender/ancestral_hall/` | working | 2026-12-25 | |
| Antigravity | Pool of task ideas. Reviewed in `review-of-antigravity-tasks.md` | `ag/round-eleven-tasks-brainstorm` | `antigravity-tasks-brainstorm.md` | reviewed, waiting for Caleb | 2026-12-25 | |
| Claude thread "Brief Antigravity for second brainstorm" | Brief for Antigravity's round two brainstorm under the one-night rules. A document only | `round-eleven-antigravity-brief` | `docs/manor-horror/brief-round-two.md` | working | 2026-12-25 | |

## Coming next, already spoken for

The game thread: test site, merging the live courtyard, the Ancestral Hall as the second region, one long night if Caleb says yes, more tasks. The 3D thread: the Ancestral Hall in live 3D for the game.

## Free to claim

Nothing is listed as free yet. Ask Caleb before starting something from [roadmap.md](roadmap.md).
