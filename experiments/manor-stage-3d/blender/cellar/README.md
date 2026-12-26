# Cellar under the Opera Stage (台下地窖) — Whole room (Round Four B5)

Complete live-3D cellar built to `antigravity-cellar-plan.md` (`722a54b`), incorporating all four Round Three review repairs, exported with `family_house/live/phone.py`, verified with `family_house/live/check.py` (`0 to look at`), and rendered with the game's own Three.js renderer (`family_house/live/shoot.js`). Nothing outside `experiments/manor-stage-3d/blender/cellar/` was touched.

## Numbers & checks

| Check | Measured | Limit / Target | Status |
| --- | --- | --- | --- |
| Raw triangles (`cellar.blend`) | `72,001` | — | OK |
| Phone triangles (`phone/room.bin`) | **`43,584`** (`17,159` rough) | `<= 130,000` | **PASS** |
| Phone download (`phone/`, excl. shared `sky_moon.webp`) | **`0.67 MB`** (`664 KB`) | `<= 1.90 MB` | **PASS** |
| Shared textures | `web/tex/v1/` only (`0 MB` custom sheets) | `<= 0.2 MB` | **PASS** |
| Clear headroom (floor `-1.40` to joist underside `0.765`) | `2.165 m` | `>= 2.10 m` | **PASS** |
| Max Y boundary (no back-yard geometry) | `10.940 m` | `<= 10.94 m` | **PASS** |
| All 4 broken ceiling holes outside stage carpet (`±2.35, 5.60..8.70`) | 4 / 4 clear | Strictly outside | **PASS** |
| Split mid joist (`y = 7.00`) clear of trapdoor shaft | Clear (`x = ±0.55`) | Clear | **PASS** |
| `family_house/live/check.py` (21 movements, states, hiding places, reach, solid, ground) | **`0 to look at`** | `0 to look at` | **PASS** |
| Free way width (`Walk.widest`) | **`1.70 m`** aisles (`1.25 m` through north arch) | `>= 1.00 m` (`>= 0.90 m` door) | **PASS** |
| Plan objects present in `phone/objects.json` | All **18** `cellar.*` IDs, **6** hiding places, `fits_a_person: ['cellar.trunk_tall']` | 18 IDs, 6 hiding, 1 person-sized | **PASS** |

## Round Three review repairs applied

1. **Darker, uneven stone & less green:** Lowered stone albedos (`#2b2f2e` / `#222726` / `#191f1d`) and cut `moss` down to `0.03–0.15`; varied course heights across 11 uneven courses (`0.17–0.28 m`); widened mortar joints with recessed crumbling blocks and wall-base rubble; toned lights down so walls fall nearly to black 2 m beyond the lantern.
2. **Dark weathered timber matching the house:** Replaced smooth reddish wood with dark rough timber (`rafter`, `ceiling_board`, and matte-weathered `cellar_wood_dark` / `cellar_wood_plank` derived from `family_house/live/materials.json`) across all joists, corner posts (anchored solidly on stone plinths), ladder, doors, crates, trunk, and work table.
3. **Traditional wooden pond sluice gate (`cellar.pond_valve`):** Replaced the factory iron valve with an iron-banded vertical timber sluice board sliding in carved stone guide grooves on the west wall, lifted by dual hemp ropes on a centered wooden windlass drum with a forged crank handle.
4. **Splintered breaks along the grain:** All four broken-board holes (`nw_hole`, `ne_hole`, `w_hole`, `e_hole`) have irregular split-wood grain splinters anchored into the plank ends instead of sawn rectangular cutouts.

## Rendered views (`shoot.js`, 11 pictures)

All 11 pictures were rendered directly from `phone/` with `family_house/live/shoot.js` and visually inspected:

- `view_trapdoor_entry.png` — from **way in #1** (foot of trapdoor ladder looking across west sluice, wet flagstones, NW puppet crate, and sump grate).
- `view_arch_entry.png` — from **way in #2** (inside the open north arch doorway looking south across the ladder, work table, leaning backdrop, brazier, and south wall).
- `view_sluice.png` — close-up of the wooden pond sluice board in its stone groove, centered wooden windlass drum, crank handle, and iron wrench (`cellar.valve_key`).
- `view_gaps_up.png` — looking up through the jagged splintered broken boards (`nw_hole`) and 30 mm stage slits toward the glowing stage lantern above.
- `view_crate_puppets_open.png` — hiding place #1 (`cellar.crate_puppets` lid open).
- `view_crate_hats_open.png` — hiding place #2 (`cellar.crate_hats` lid open).
- `view_trunk_tall_open.png` — hiding place #3 (`cellar.trunk_tall` twin doors open, `fits_a_person: true`).
- `view_backdrop_moved.png` — hiding place #4 (`cellar.backdrop_roll` slid east exposing wall space).
- `view_loose_brick_open.png` — hiding place #5 (`cellar.loose_brick` pulled loose exposing south-wall recess, beside lit `cellar.floor_brazier`).
- `view_sump_grate_open.png` — hiding place #6 (`cellar.sump_grate` swung open east at `x = -2.45`).
- `view_east_props.png` — east backstage prop table (`cellar.work_table`) with `cellar.old_puppet`, `cellar.paint_jar`, and lit `cellar.sconce_e`.

## Changes needed outside `cellar/` when joining the rooms

Because nothing outside `experiments/manor-stage-3d/blender/cellar/` may be edited from this branch, whoever joins the cellar to the Opera Stage and Family House needs these small handoff edits:

1. **Opera Stage (`opera_stage/`):**
   - Cut the trapdoor opening at `x = -0.50..0.50, y = 6.30..8.10` (`z = 0.965..1.020`) and separate the matching piece of stage carpet directly over it so that lifting `cellar.trapdoor` lifts that carpet flap with it.
   - Open the 30 mm N–S plank slits and the four broken-board holes (`nw_hole` `(-2.70, 9.20)`, `ne_hole` `(2.75, 9.15)`, `w_hole` `(-3.10, 7.10)`, `e_hole` `(3.10, 7.35)`) in the stage deck strictly outside the carpet (`x = -2.35..2.35, y = 5.60..8.70`), matching the jagged grain breaks below.
   - Remove the temporary dark overhead hood (`soot` box above `z = 1.02` in `cellar_structure`) and `cellar.stage_lamp` once joined beneath the live Opera Stage.
2. **Back yard (`family_house/`):**
   - Cut the paving opening in the back yard at `x = -0.85..0.85, y = 11.10..13.62` and add the 7 open-sky stone steps rising from `z = -1.40` (at `y = 11.10`, meeting `cellar.arch_door` outside `y = 10.94`) to `z = 0.00` (at `y = 13.62`), with `0.20 m` risers, `0.36 m` treads, and low stone curbs at `x = ±0.85`.
   - Join the stage-foot stone plinth across `y = 10.94..11.10` and remove the temporary dark sheet at `y = 10.935` behind `cellar.arch_door`.
   - Relocate the `(0, 11.5)` back-yard ghost corner in `family_house/` (for example to `(3.55, 11.60)` or `(-3.50, 19.80)`) so it clears the open cellar steps.
   - Filter out the auto-generated `house.*` wall/floor entries in `phone/objects.json` emitted by `family_house/live/things.py` when merging into the combined manor manifest.

## Rebuild commands

```bash
P=/tmp/cellar_venv/bin/python
$P experiments/manor-stage-3d/blender/cellar/build.py --tex /tmp/fh_tex --out /tmp/cellar_b5
$P experiments/manor-stage-3d/blender/family_house/live/phone.py \
  --blend /tmp/cellar_b5/cellar.blend --tex /tmp/fh_tex --node /tmp/pw_tools \
  --here experiments/manor-stage-3d/blender/cellar/live \
  --lights experiments/manor-stage-3d/blender/cellar/live/lights.json \
  --zones whole --out /tmp/cellar_b5_phone
$P experiments/manor-stage-3d/blender/cellar/check.py \
  --blend /tmp/cellar_b5/cellar.blend --raw /tmp/cellar_b5/work/raw \
  --objects /tmp/cellar_b5_phone/whole/objects.json \
  --walk experiments/manor-stage-3d/blender/cellar/live/walk.json \
  --phone /tmp/cellar_b5_phone/whole
cp experiments/manor-stage-3d/blender/cellar/live/walk.json /tmp/cellar_b5_phone/whole/walk.json
NODE_PATH=/tmp/pw_tools/node_modules node experiments/manor-stage-3d/blender/family_house/live/shoot.js \
  /tmp/cellar_b5_phone/whole /tmp/cellar_b5_shots \
  experiments/manor-stage-3d/blender/cellar/live/pictures.json all 1280 720 1
```
