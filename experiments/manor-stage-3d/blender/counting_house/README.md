# Counting House (账房)

The room north of the Ancestral Hall on the Midnight Manor map, across the lane from the hall's side door. Modelled for Blender 5.2 with the mesh kit of
`../opera_stage` and the materials and lane of `../ancestral_hall`; neither folder is changed. The model is complete and every thing in it can be touched; the
materials will be replaced by the project's shared set of scanned ones.

```
python3 -m venv venv && venv/bin/pip install "bpy==5.2.*" numpy scipy scikit-image pillow
venv/bin/python build.py --out /tmp/ch                                                       # half a minute: counting_house.blend, textures packed, and objects.json
venv/bin/python build.py --open /tmp/ch/counting_house.blend --out /tmp/ch --render enter,clerks
venv/bin/python build.py --open ... --out ... --render gowns --lamps off                     # hand lantern and faint moon only
venv/bin/python build.py --open ... --out ... --render enter --lamps even                    # flat neutral light, no flames: for a game that lights the picture itself
venv/bin/python build.py --open ... --out ... --render strongbox --state strongbox=open,cupboard=ajar,abacus=1307
venv/bin/python build.py --open ... --out ... --pano all --lamps even --width 3072 --samples 10 --resume     # 360-degree pictures for a game
venv/bin/python build.py --open ... --out ... --depth all --width 3072 --resume              # matching distances; pack with ../pack_depth.py
venv/bin/python check.py /tmp/ch/counting_house.blend                                        # what does not open, fit or stand free
venv/bin/python build.py --out /tmp/ch_night --age 0.25                                      # the same room on the night of the murder: whole plaster, cleaner wood
```

For the night of the murder also pass `--hide Litter,Brazier`.

## Layout

Metres, floor at 0, X = 0 through the middle, -Y is south. The local axes are the Opera Stage's own, moved to (43.0, 9.4, 0.45).

| Where | What |
|---|---|
| y -1.7 to -0.2 | The lane (边巷) shared with the Ancestral Hall. Its paving is laid stone for stone as in the hall's `side_lane` |
| x 4.10, y 0 | Front door, from the lane |
| y 0.2 to 2.4 | The public side: bench, seven blank boards, grain steelyard; at the west end the ladder to the loft |
| y 2.4 to 3.0 | The counter with bars to the lintel and one teller's opening (x -0.58 to 0.58) |
| x -2.76, y 2.7 | Counter gate, the only way through on this floor |
| y 3.0 to 7.7 | The clerks' side: long table, head clerk's desk and the wall of accounts (west), gowns (north-west), strongbox, keys and cupboard (east) |
| x 3.92, y 7.8 | Back door, to the yard: the way out |
| y 7.9 to 11.6 | Yard with bamboo and a water vat; gate at x 5.0, y 10.1 towards the Sutra Pavilion |
| z 3.1 and up | The loft, reached by the ladder through a hatch at x -3.9, y 1.2 |

In stage axes the walls stay within x 38 to 48, y 9.2 to 17.3 and the yard ends at y 21. The Rockery Grotto starts at x 48; its door belongs in the
lane's east end wall (stage x 48.0, y 8.5), which is a plain wall here (`lane_ends` in the collection `Hall stand-in`). When the hall is loaded beside this
room, hide that collection and the hall's `side_lane`.

## The room counts to seven

Six clerks have a name on their gown, an abacus and an account. There are seven gowns, seven stools, seven boards and seven hooks. Small things that say so,
none of which names a culprit or a victim:

- The seventh gown's tag is blank, and it fastens on the wearer's left, as only the dead are dressed (左衽). Its shoes are not under it: they stand at the edge of the hatch.
- All six abacuses show 7. Every account ends with `客七位` (seven guests) and a stroke where the brush was dragged away. The head clerk's ends with `雇替角一名` (one stand-in hired).
- The couplet: 进一笔记一笔笔笔有主，来一人算一人人人留名 (every sum that comes in is written down and has an owner; everyone who comes is counted and leaves a name).
- One account is missing from the wall. Pages have been burnt in the brazier. Somebody has been sleeping in the loft, and somebody stood in the cupboard long enough to cut tallies (正) into its boards.
- The fourth blank board, the middle one of seven, hides a hole in the wall.

## Things a game can use

The build writes `objects.json` beside the blend, in the format of `docs/manor-horror/objects.md` (branch `round-eleven-manor-horror`): 836 things, 108 moving
parts, 83 hiding places. Every thing is its own object called `counting.<object>`, and every moving part `counting.<object>.<part>` with its origin on the hinge.
Positions are stored on the object as `pose_shut` and `pose_open`, or `pose_0`, `pose_1` and so on. Nothing in the JSON is typed twice: it is measured from the scene.

`--state` takes the same names, and a star matches many: `--state "cash_drawer_*=open,tally_board_4=1,tea_cup=broken,gown_7=gone,abacus=1307,balance=2"`.

| Kind | Which |
|---|---|
| Opens, with a real inside | 9 `cash_drawer_*`, 8 `counter_cupboard_*`, 7 `desk_drawer_*`, 3 `balance_drawer_*`, `strongbox`, `cupboard` (a person fits), 5 `loft_trunk_*`, `pillow_box`, `seal_paste_box`, `water_vat` |
| Hides something | `strongbox_floor` (false bottom), `cupboard_floor`, 4 `loose_floorboard_*`, 3 `loose_floor_brick_*`, 3 `loose_wall_brick_*`, `wall_niche` behind `tally_board_4`, `motto_board`, `couplet_l`, `couplet_r`, under `bench`, `sleeping_mat`, `folded_robe` and `bamboo_hat`, in the ash of the `brazier`, in every gown and shoe |
| Moves | stools, `bench`, `head_chair`, `counter_stool`, `loft_ladder` (up, or laid along the wall: then nobody gets up or down), 2 `loose_bar_*`, the boards on the wall, `balance`, the weight of the `steelyard` |
| Breaks | `tea_cup`, `rice_bowl`, `scroll_jar`, `house_seal`, 6 `clerk_abacus_*` (pieces, already lying where they fall); the paper of 7 windows and 3 lanterns (a torn sheet takes its place); 8 cobwebs |
| Burns | 3 lanterns, the lamps and candles |
| Taken in the hand | 253 account books on the wall and 92 in the loft, 78 rolled deeds, 46 loose pages, 54 coins, 8 strings and 5 rows of coins, 6 keys, 5 weights, ingots, brushes, ink stones, caps, name tags, 14 shoes, hangers |
| Doors | `front_door` and `back_door`, each with a bolt (`front_door.bolt=1` bars it), `counter_gate`, `yard_gate`, `loft_hatch`. Shut, no light shows in the lane |

Four fields go beyond the shared format. `on`: what a loose thing stands on, so that the thing underneath is not opened or taken away from under it. `blocked_while`: two
drawers and two cupboards at the west end of the counter lie behind the open counter gate. `hides`: the thing behind. `start`: the position in which the scene is saved.

The spots for 360-degree pictures are `PANO` in `build.py`. `cupboard_in` looks out of the cupboard and `loft` puts a head through the hatch.

## Files

`artwork.py` paints the writing, `surfaces.py` makes every material by name in one function, `wear.py` models age (broken plaster over brick, waney and cracked
timber, chipped paving, dust), `house.py` builds the building, `furnishings.py` the props, `joinery.py` drawers, doors and trunks
with an inside, `things.py` keeps the list of things and breaks them, `check.py` looks for collisions, `tailor.py` hangs the gowns with Blender's cloth solver and caches them,
`light.py` holds the light and cameras, `build.py` the command line.
