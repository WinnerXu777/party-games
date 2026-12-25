# Counting House (账房)

The room north of the Ancestral Hall on the Midnight Manor map, across the lane from the hall's side door. Modelled for Blender 5.2 with the mesh kit of
`../opera_stage` and the materials and lane of `../ancestral_hall`; neither folder is changed. First version: the model is complete, the materials will be
replaced by the project's shared set of scanned ones.

```
python3 -m venv venv && venv/bin/pip install "bpy==5.2.*" numpy scipy scikit-image pillow
venv/bin/python build.py --out /tmp/ch                                                       # half a minute: counting_house.blend, textures packed
venv/bin/python build.py --open /tmp/ch/counting_house.blend --out /tmp/ch --render enter,clerks
venv/bin/python build.py --open ... --out ... --render gowns --lamps off                     # hand lantern and faint moon only
venv/bin/python build.py --open ... --out ... --render enter --lamps even                    # flat neutral light, no flames: for a game that lights the picture itself
venv/bin/python build.py --open ... --out ... --render strongbox --state box=open,cupboard=ajar,abacus=1307
venv/bin/python build.py --open ... --out ... --pano all --lamps even --width 3072 --samples 10 --resume     # 360-degree pictures for a game
venv/bin/python build.py --open ... --out ... --depth all --width 3072 --resume              # matching distances; pack with ../pack_depth.py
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

## Things a game can use

Every object has its own name and turns or slides about its own hinge or base. Positions are stored as `pose_<name>` custom properties.

| Object | States or use |
|---|---|
| `front_door_1`, `front_door_2` | `front=open/shut`; shut, no light shows in the lane |
| `back_door`, `yard_gate`, `counter_gate` | `back=`, `yard=`, `gate=open/shut` |
| `window_centre_2` | `window=open/shut` |
| `strongbox_lid`, `strongbox_lock` | `box=open/shut`; inside are `strongbox_silver` and `strongbox_note` (blank) |
| `desk_drawer` | `drawer=open/shut`; `tally_half_1` lies in it and fits `tally_half_2` on the fifth hook of the key board |
| `cupboard_door_left`, `cupboard_door_right` | `cupboard=open/shut/ajar`; a hiding place, seen out of through slats |
| `loft_hatch`, `loft_ladder` | `hatch=open/shut` |
| `loose_floorboard`, `floor_packet` | `floor=open/shut`; something wrapped in cloth lies under it |
| `balance_beam`, `balance_pan_left`, `balance_pan_right`, `silver_weights` | `balance=level/left/right` |
| `iron_abacus`, `abacus_bead_RR_N` | `abacus=<number>` slides the beads; one of the six weapons |
| `gown_1` to `_7`, `cap_*`, `gown_tag_*`, `shoes_*` | `gown=off` takes the seventh gown away: somebody is wearing it |
| `clerk_ledger_1` to `_7`, `head_ledger`, `visitor_book`, `tally_board_1` to `_7` | Pages and boards to write on; `clerk_ledger_7`, the visitor book and the boards are blank |
| `key_1` to `_4`, `key_6`, `key_7`, `house_seal`, `coin_board`, `coin_strings`, `door_bell`, `umbrella`, `burnt_pages` | Loose props |
| `lantern_*`, `candle_*`, `desk_lamp` | Flames and their lamps are apart, in the collections `Candles` and `Lamps` |

The spots for 360-degree pictures are `PANO` in `build.py`. `cupboard_in` looks out of the cupboard and `loft` puts a head through the hatch.

## Files

`artwork.py` paints the writing, `surfaces.py` makes every material by name in one function, `wear.py` models age (broken plaster over brick, waney and cracked
timber, chipped paving, dust), `house.py` builds the building, `furnishings.py` the props, `tailor.py` hangs the gowns with Blender's cloth solver and caches them,
`light.py` holds the light and cameras, `build.py` the command line.
