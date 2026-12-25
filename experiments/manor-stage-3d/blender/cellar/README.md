# Cellar under the Opera Stage (台下地窖) — Step A sample (repaired)

Step A sample for the cellar under the Opera Stage, built with `opera_stage.kit`, `family_house.wear`, and `family_house.surfaces`, exported through `family_house/live/phone.py`, and rendered in the game's own Three.js renderer via `family_house/live/shoot.js` (no Cycles, zero new texture files beyond `web/tex/v1`). Nothing in `family_house/` was changed, and nothing is built in the back yard (`max_y = 10.940 m`).

## What changed since Round Two

- **Walls:** replaced flat coarse-stone planes and the smooth green skirting slab with individual laid running-bond stone blocks (`wear.slab`) over recessed dark mortar joints (`11 mm`), with dampness and moss graduated organically across the lower stone courses and around the sluice valve.
- **Floor & puddle:** replaced the sharp-edged grey puddle polygon with individual worn flagstones (`wear.slab`) and a dark mirror-gloss water layer (`cellar_water`, roughness `0.035`) sitting inside the `18 mm` recessed flagstone joints beneath the damp drip zone.
- **Late-Qing / early-Republic props:** replaced primitive shapes with a forged dark-iron & bronze pond sluice valve with 6-spoke wheel and hardwood grip (`cellar.valve`), a mortised recessed-panel opera prop trunk with iron straps, bails, and bronze lock plate (`cellar.crate`), a 32-segment lathed glazed stoneware greasepaint jar with unglazed foot and separate domed finial lid (`cellar.jar`), a continuous 6-turn 3D helical hemp rope coil (`cellar.rope`), and a traditional timber-and-paper wall lantern (`cellar.lantern`) plus stage lantern above the NW ceiling hole (`cellar.stage_lamp`).
- **Game renderer:** exported via `family_house/live/phone.py --zones whole --lights live/lights.json` (`0.40 MB`, `29,021` triangles after packing) and rendered via `family_house/live/shoot.js` (`1280×720`).

## Pictures (from `shoot.js`) and honest comparison with `family_house`

Compared directly against `family_house/phone/outside` rendered with the same `shoot.js` (`yard_well`, `steps`) and the `family_house` Drive reference notes:

- **`view_ladder.png` (corner from the ladder):** The laid masonry blocks are still slightly more regular in course height and tone than the family house's weathered plaster-and-brick walls, and the right foreground timber post reads cleaner and less worn than the yard's winch posts.
- **`view_gaps.png` (straight up through the boards):** The broken-board opening still has straight sawn plank ends rather than splintered jagged breaks, and above the slits sits only the preview stage lantern rather than the full `opera_stage` scenery.
- **`view_closeup.png` (half a metre at the valve and crate):** The loose tail of the hemp rope bends in three slightly stiff segments rather than a soft curve, and the round bronze lock plate on the trunk front lacks a carved hasp and keyhole pin.

## Build & verify

```bash
# Run from experiments/manor-stage-3d/blender/cellar (P = venv python with bpy 5.3.1, NPM = node dir with meshoptimizer + playwright)
P build.py --tex /tmp/fh_tex --out /tmp/cellar_v2
P check.py --blend /tmp/cellar_v2/cellar.blend
P ../family_house/live/phone.py --blend /tmp/cellar_v2/cellar.blend --tex /tmp/fh_tex --node NPM --out /tmp/cellar_v2/phone --here live --zones whole --lights live/lights.json
NODE_PATH=NPM/node_modules node ../family_house/live/shoot.js /tmp/cellar_v2/phone/whole . live/pictures.json all 1280 720 1
P check.py --blend /tmp/cellar_v2/cellar.blend --objects /tmp/cellar_v2/phone/whole/objects.json
```

## Checked / not checked

- **Checked:** `check.py` passes (`max_y = 10.940 m <= 10.94 m`, clear headroom `2.165 m >= 2.10 m`, all 4 broken holes outside the stage carpet, split mid joist leaves trapdoor clear, zero skirting slab); `phone.py` packs cleanly (`0.40 MB`, `29,021` tris, `27` objects); all three `shoot.js` views visually inspected beside `family_house`.
- **Not checked:** not tested on a physical phone, not joined to `opera_stage` or `family_house` in one scene, and full-room furnishing waits for review of this Step A sample.
