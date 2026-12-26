# Cellar under the Opera Stage (台下地窖): second pass (round five A1)

The room was built by Antigravity in round four (B5, e5f1202) to `antigravity-cellar-plan.md`. This second pass carries out the seven remarks in part 5 of `review-of-antigravity-round-four.md`, so that the cellar looks as if the people who built the servants' room and the back yard had built it too. Places, names, hiding places and ways through are the same. Nothing outside this folder was changed.

![Before and after](before-after.png)

## What changed

| Remark | Now |
| --- | --- |
| Posts and beams like painted pipes | Squared by hand, with flat worn faces, long cracks and a dark damp foot on a stone (`age.timber`) |
| Lids, trunk doors and table flat boards of one colour | Single planks with gaps, battens, nails and worn edges (`age.planks`). Old red labels on the crates and the trunk |
| Brazier and bucket pink, with corners one can count | A round sooty iron basin on three feet with ash and dead charcoal, and a bucket of staves with two hoops |
| Backdrop empty | A faded landscape: mountains, water, an empty pavilion, a tear with a hanging flap. Nobody is in it |
| The same long brick everywhere, shining like wet plastic | Uneven stones in five kinds of dry stone, plaster left in patches, a few stones fallen out. Only the foot of the wall is damp |
| Wet flagstones black squares | Puddles and damp patches with torn edges that run over several flagstones |
| Too tidy | Cobwebs, silt along the walls, rubble, crumbs under the bare patches, splinters under the holes, rope ends, soot over the lamps, a burst drum, two stage halberds, rolled mats, a stack of straw hats |

There are no footprints on the floor on purpose: wet footprints are evidence of sabotage in the game.

## Numbers

| Check | Measured | Limit |
| --- | --- | --- |
| Triangles on the phone | 80,267 (33,543 in the rough version) | 130,000 |
| Download (`phone/`, without the shared sky) | 1.88 MB, of which 0.61 MB are this room's own painted sheets | 1.9 MB |
| `family_house/live/check.py` | 21 movements, 49 things, **0 to look at** | 0 |
| Narrowest way | 1.70 m in the aisles, 1.25 m through the arch | 1.00 m, 0.90 m |
| Headroom under the joists | 2.165 m | 2.10 m |
| Furthest north | 10.940 m | 10.94 m |
| Hiding places | the same 6, one of them fits a person (`cellar.trunk_tall`) | 6 |

Seen only through the phone's renderer on a computer. Not tried on a real phone, and not yet inside the game.

## The files

- `build.py` the room, `age.py` stone, timber, planks and rubble as they age, `props.py` old props, webs and rubble.
- `papers.py` paints the two sheets in `sheets/`: `cellar_flat` (backdrop and labels) and `cellar_traces` (webs, damp, puddles, soot, shadow puppet).
- `live/` this room's materials, limits for simplifying, lights, walking area and pictures. `phone/` the finished files.
- `view_*.png` the same eleven pictures as in round four.

## For whoever joins it to the game

- **New: `phone/add/` belongs to the room.** It holds the painted sheets. Without it the backdrop, labels, webs and puddles have no picture.
- Two new parts, `cellar.traces` and `cellar.webs`. They can do nothing and only have to be drawn.
- Four new things to walk around in `walk.json`: the drum with the rubble, the mats, the halberds with the fallen stone, and the hats.
- The brazier's light sits 10 cm higher (0.54 m over the floor). The brazier now sounds like `china`, because `ceramic` is not a sound that `check.py` knows.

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

TEX, NODE and P are the shared scans, a folder with `meshoptimizer@1.1.1`, and a Python with `bpy`, as in `family_house/README.md`. Phone.py looks for painted sheets by the name of the zone, and this room is exported as `whole`, so `add/` is copied by hand.

```bash
B=experiments/manor-stage-3d/blender; C=$B/cellar; OUT=/tmp/cellar
$P $C/papers.py $C/sheets                                       # only if a painting changes
$P $B/family_house/live/sheets.py --own $C/sheets --tex $TEX --node $NODE --out $OUT/tex
$P $C/build.py --tex $OUT/tex --out $OUT
$P $B/family_house/live/phone.py --blend $OUT/cellar.blend --tex $OUT/tex --node $NODE \
  --here $C/live --lights $C/live/lights.json --zones whole --out $OUT/phone
cp $C/live/walk.json $OUT/phone/whole/; cp -r $OUT/tex/add $OUT/phone/whole/
$P $C/check.py --blend $OUT/cellar.blend --raw $OUT/work/raw --objects $OUT/phone/whole/objects.json \
  --walk $C/live/walk.json --phone $OUT/phone/whole
node $B/family_house/live/shoot.js $OUT/phone/whole $OUT/shots $C/live/pictures.json all 1280 720 1 $OUT/tex
```
