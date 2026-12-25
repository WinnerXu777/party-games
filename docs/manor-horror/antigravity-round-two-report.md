# Antigravity Round Two Report

25 December 2026 (B6, on `ag/round-eleven-apothecary-plan`).

## All Round Two commits

| Piece | Branch | Commit | Deliverable |
| --- | --- | --- | --- |
| Task 8 | `ag/round-eleven-family-house-review` | `6ae2c67` | `antigravity-family-house-review.md` (empty house audit; 4 findings already fixed in `e04c630`) |
| A1 | `ag/round-eleven-family-house-finds` | `bcf05de` | `antigravity-family-house-finds.md` (`lady.leave_slip` EN fix) |
| A2 | `ag/round-eleven-family-house-scares` | `fac9207` | `antigravity-family-house-scares.md` (stopped clock, visual-only quilt, 1 portrait, 6 bells, `Face it` suppression) |
| A3 | `ag/round-eleven-cellar-plan` | `722a54b` | `antigravity-cellar-plan.md` (gaps outside carpet, split `y=7` beam, upright `2.165 m` arch door, `family_house/` sync) |
| A4 | `ag/round-eleven-family-house-tasks` | `e33e1c6` | `antigravity-family-house-tasks.md` (all 6 tasks 6 steps, 3 hiding places, climax last, real walk times) |
| A5 | `ag/round-eleven-upstairs-plan` | `f0f0faa` | `antigravity-upstairs-plan.md` (`1.90 m` loft sheets, `哥哥`, `loft.pole_mark`, 6-step task) |
| A6 | `ag/round-eleven-word-check` | `b556ce0` | `antigravity-word-check.md` (`left`, `flinched`, `goal7`, `doLie` fixed; all 30 rows pass `test-words.js`) |
| A7 | `ag/round-eleven-family-house-sounds` | `11a2022` | `antigravity-family-house-sounds.md` (CC0 1.0 only, synced to A2) |
| B1 | `ag/round-eleven-room-sheets` | `4ea63a9` | `antigravity-room-sheets.md` (5 deduplicated downstairs room sheets, 68 rows, gap audits) |
| B2 | `ag/round-eleven-family-house-art` | `5e8177d` | `pictures/family-house-art/` (12 PNGs ≤1024 px & <1 MB, visually inspected, + `README.md`) |
| B3 | `ag/round-eleven-bar-script` | `d1af89b` | `antigravity-bar-script.md` (Hold the Bar second-by-second for 2/3/4p, 16 lines verified) |
| B4 | `round-eleven-cellar` | `75a89f8` | `blender/cellar/` (Step A sample: rough shell, finished NW corner w/ 7 Poly Haven CC0 scans, `check.py`, 3 Cycles views; stopped awaiting review) |
| B5 | `ag/round-eleven-apothecary-plan` | `d574bc7` | `antigravity-apothecary-plan.md` (Apothecary plan anchored to Grotto/Counting House/Hall numbers) |

## What I could not check

- **Phone live renderer (`live.js` / `shoot.js`) and real phones:** B4 was built in Blender 5.3.1 and rendered in Cycles rather than packed through `experiments/manor-stage-3d/live/` (`basis_universal`, `meshoptimizer`, Chromium `shoot.js`), so actual mobile GLB size, draw calls, and real-phone shading/FPS are untested.
- **Real players on couches:** B3's 2.0 s private lantern-hold choice, 20 s pacing, and couch screen-peeking risk have not been playtested with 2–4 people in a room.
- **Multi-room 3D assembly & UV look in-engine:** Neighbour clearances for B4 and B5 were verified mathematically from `rock.py`, `hall.py`, `architecture.py`, and `family_house/` scripts rather than loaded side by side in one `.blend`; B2's 12 PNGs have not yet been inspected mapped onto the 3D scroll and wall meshes in `living_room` and `child_room`.

## The three weakest things in this round

1. **B4 cellar sample rendered in Cycles instead of the phone viewer (`75a89f8`):** Cycles makes the 30 mm ceiling-slit light rays look sharp, but phone Three.js shadows in `live.js` are softer and dimmer; the flat organic puddle polygon also reads too sharp-edged at grazing angles and needs roughness-map blending plus `shoot.js` verification in Step B.
2. **B5 Apothecary's second door left as an Option A / Option B fork (`d574bc7`):** Checking `rock.py`, `hall.py`, and `counting_house/README.md` exposed that Counting House occupies the entire north wall of the side lane right up to `gateWest`, so B5 presents two clean measured tie-ins instead of one locked doorway until Winner picks.
3. **B2 child-drawing continuity and 256-color PNG compression (`5e8177d`):** While `living_portrait_3` and its eyes-turned twin match tightly (`lower_body_MAE = 1.52/255`), the five stick figures in `child_drawing_1..3` drift slightly in hair and shirt details between steps, and 8 of the 12 PNGs required 256-color `MEDIANCUT` quantization to stay under 1 MB (clean at normal distance, slightly softer under extreme close-up).
