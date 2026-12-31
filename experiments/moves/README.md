# Movements

Walking, jobs and daily life for the shared skeleton of `../people/skeleton.json` (58 bones, lengths M and F). A person in the page is three numbers per frame: moment a, moment b, how far between.

## What there is
- 15 ways to walk: `walk walk_f walk_robe walk_old walk_old_f walk_stout walk_hurry stroll carry_pole carry_back carry_arms carry_bucket push_cart patrol lead_animal`. Each also has `.stand .start .stop .left .right .back .back_r` (quarter turns, and half turns to either side).
- 11 jobs and doings: `sweep chop_wood hoe hammer_forge cook wash_clothes draw_water talk talk_f listen haggle`.
- 16 of daily life (`daily.py`): `stand stand_wait greet* pay* sell call_wares sit_floor sit_stool sit_ground eat eat_floor drink drink_floor sleep_side child_run child_squat_play`. * once, from standing to standing. `eat` and `drink` are on a stool, `_floor` on the heels on a mat. `clips.json` gives the height of the `seat` in metres for which each was made (stool 0.45, step 0.12, mat 0).
- Getting there: `sit_stool sit_floor sit_ground sleep_side`, each with `.in` and `.out` (once). `from` in `clips.json` is where the person stands before, in the space of the seat (metres, the person looks along -y): put the person at the seat and play `.in`; the walk has to end at `from`. Body and clothes join exactly at the first moment of the seated clip, so `.out` has to start when a round of it is over (5 s). A long plait still turns over fast on a woman while she sits or lies down.
- 39 common jobs (`work.py`): `write write_stool read_aloud count_rods weigh spin weave sew mould_clay nurse_child teach feed_hens winnow sow plant_rice reap thresh pound_grain ram_earth turn_mill fish_rod cast_net haul_net scull_boat pole_boat load_unload bellows saw plane adze lay_brick dye_stir guard_stand beat_drum strike_gong kneel_pray offer_incense bow_deep`. `plane_or_adze` is `adze`; the plane is for Ming and later. `write`, `count_rods` and `kneel_pray` are on the heels at a low table or mat, which fits the periods before chairs.
- 55 jobs and festivals of single dynasties (`times.py`). For many periods: `lion_dance light_firecracker* dragon_boat_paddle look_at_moon toast clap_cheer storyteller ritual_dance long_sleeve_dance whirl_dance opera_gesture tai_chi juggle kick_ball wrestle fly_kite beg feel_pulse grind_medicine carve`. Shang to Han: `heat_oracle_bone pour_bronze hold_offering_vessel drive_chariot play_bells archery sword_practice polish_blade drill_halberd check_tally play_liubo make_paper spit_roast`. Six Dynasties to Song: `play_qin float_cups strike_wood_fish chant_sutra ink_painting pick_tea play_pipa polo_swing pour_wine swing_on_swing whisk_tea shadow_puppets tell_fortune print_blocks`. Song to 1910: `play_chess abacus cricket_fight fire_kiln smoke_pipe shave_head read_newspaper play_mahjong`.
- 10 more ways to walk: `hold_lantern procession_carry beat_gong_parade dragon_dance march haul_stone push_barrow porter_food pull_rickshaw hawk_drum`. In a dragon dance the first plays `dragon_dance_head` and the others `dragon_dance`, 1.42 m apart, each a sixth of a round later. The rear bearers of a litter play `procession_carry_back`, which has no beam.
- For two or more: `wrestle` is the same clip for both, face to face, `together` metres apart (0.86). `play_liubo` 1.12 m, `play_chess` and `cricket_fight` 1.20 m apart, `play_mahjong` four round a table, 0.70 m from its middle; the workplace is needed once, others start at another moment of the round. `shave_head` needs somebody on `sit_stool` 0.49 m in front of the barber, looking the same way. A rickshaw passenger is `sit_stool`, 1.66 m behind the puller and 0.44 m higher.
- Not there yet: the litter itself (one is drawn in `show.js`), oxen, camels and donkeys.
- `shown` in `clips.json`: the parts of a clip (0 to 1) in which the thing is in the hand (a net that has been thrown, a sack that has been put down); `moves.shown(w, tool)` answers it; for a clip with several things it can be given for each (the arrow leaves, the bow stays). `eyes: closed` stands with `sleep_side`; the skeleton has no eyelids, so the face has to do it.

Names follow `daily-life/activities-first-list.md` in the project files. Names there that come from here under another name: `carry_head_or_arms` is `carry_arms`. `moves.js` also knows the names of `daily-life/life.js` (`dance`, `board_game`, `heat_bone`, `clap` and so on).

## Horses
`horses.js` loads `horse.json`, `horse.bin.gz`, `horse_col.png`, `horse_nor.png` (made by `horse.py`). **The horse is "Bay Horse" by vinish.dev, CC BY 4.0: the game must name it in its credits.**

    const H = await new Horses().load('moves/'), at = H.trip([['stand', 3], ['start'], ['walk', 8], ['stop'], ['stand', 60]], road);   // road: metres -> [x, y, turn]; straight() and circle() are in rides.js
    const herd = H.herd([{ at, coat: 'bay', wear: ['bridle', 'saddle'], cloth: '#7c1f17' }], { near: 14, far: 40 }); town.add(herd); herd.place(t, camera);      // every frame

- Coats: `bay darkbay chestnut sorrel black grey white dun pied`. Clips: `h_stand h_graze h_walk h_trot h_gallop h_rear`, and `h_start h_stop h_walk_trot h_trot_walk h_trot_gallop h_gallop_trot h_head_down h_head_up` between them; `trip` puts them together without a jump when the paces are given as whole rounds. In town they walk (1.0 m/s) or trot (2.6 m/s).
- `wear`: `bridle`; `cloth`; `pad` (Qin and Han: no stirrups yet); `saddle` with stirrups (450 and later); `yoke` (chariots, Han carriage); `harness` (between shafts). Towns before Qin have no riders, only chariots.
- Size .86 (back 1.40 m) is what riders, carts and saddles are made for. Three shapes: 103,000, 22,000 and 4,500 triangles; `near` and `far` say from how many metres the simpler ones are drawn. A herd is 1 to 3 orders to draw, and one more for each kind of thing worn.
- Riders (`ride.py`) are clips of people in the space of the horse: `ride_stand ride_walk ride_trot ride_gallop` and all changes, `ride_pad_...` for the way without stirrups, `mount`, `dismount` (once, at the left side), `polo_swing` (5 rounds of the gallop), `groom_horse`. They play with the same `u` as the horse: `rider(moves, horse.at(t), sex, pad)` in `rides.js` gives the clip. `clips.json` names the `horse` clip, its `rounds`, and `mounted`: the height of the seat. For a person of size S put them `mounted * (1 - S)` higher, as `dressed.js` does, so that the seat and not the ground stays in place. `ride_horse` is `ride_walk`.
- `rides.js`: `new Rides(H, moves, mats, town)`; `team(kind, road, { pace, coats })` gives the horses, the axle and places on the cart; `put(kind, [{ at: team.axle }])` draws it with turning wheels; `reins(herd, numbers, person, hands)` ties bits to hands; `line()` is any other rope; `place(t)` every frame after people and horses have been placed. Kinds: `chariot` (Shang, Chunqiu: two horses), `chariot4` (Qin: four, umbrella), `carriage` (Han), `cart` (goods, any period), `coveredcart` (Ming, 1910). Drivers: `drive_chariot`, `drive_kneel`, `drive_cart`. All of it together: `show_horse.js`.

## Oxen, camels, donkeys and the small animals

`beasts.py` takes twelve animals of Microsoft Rocketbox (MIT, no credit on screen needed) and gives them movements: `ox cow camel donkey goat sheep pig dog hen rooster duck goose`. The models have none of their own; all are made here.

- Clips: `stand eat walk start stop head_down head_up`; `trot walk_trot trot_walk` for donkey, goat, sheep, pig, dog and birds; `lie lie_down get_up` for all but the birds.
- `beasts.js`: `const B = await new Beasts('ox').load()`, then the calls of `horses.js` (`trip herd at point`), but clip names have no `h_`. `COLOURS` lists the coats; `buffalo` with `wear: ['horns']` is a water buffalo.
- Worn (`beast_wear.py`): `halter`; ox `yoke horns`; donkey `cloth pad baskets sacks`; camel `cloth pad pack`.
- Riders (`herds.py`): `ride_donkey_*`, `ride_camel_*`, and `side_donkey_*` for a woman with both legs on one side; `mounted()` in `rides.js` picks the clip that belongs to what the animal does.
- Walking with animals: `lead_animal`, `herd_beasts` (a long switch), `plough`. Play their steps by the way covered, not by time, so that the feet keep up with the animal (`walk` and `lead` in `show_beasts.js`). A person with `bare: true` gets no ready-made rope in the hand; draw one with `Rides.line`.
- Vehicles in `rides.js`: `oxcart oxcarriage plough millstone millbeam`. `Rides.team(kind, road, { animal: B })` for anything that is not a horse. The donkey of the mill walks 1.95 m from the post.
- When (from general knowledge, not checked against sources): ox cart, goats, sheep, pigs, dogs and hens in every town; pack donkeys and camels from Han on; `oxcarriage` in 450 and Tang; `plough` with the bent beam from Tang on, so not in the earlier towns; camel trains also in 1910.
- `show_beasts.js?scene=0..9` is the film. Still open: a straight-beam plough with two oxen for Han, mounting a donkey or a kneeling camel, a dog running.

## Files
| | |
|---|---|
| `take_rocketbox.py`, `bvh.py` | read the recordings |
| `body.py` | the skeleton, clips, arms and legs that go where they are told, planted feet, hands round handles; `reach()` brings the body along when an arm is too short |
| `walks.py`, `jobs.py` | what each movement is |
| `daily.py` | daily life: standing, buying, sitting, eating, sleeping, children |
| `work.py` | sitting down and getting up, the common jobs, with their `TOOLS`, `STAGE`, `SEAT`, `SHOWN`, `FROM` |
| `horse.py`, `horses.js`, `ride.py`, `rides.js` | horses, riders, chariots and carts; `look_horse.js` and `show_horse.js` show them |
| `times.py`, `things_times.js` | jobs and festivals of single dynasties, and their tools, instruments and workplaces |
| `things_work.js` | the tools and workplaces of the common jobs |
| `dressed.js` | the finished people of `../people` in the test pages: `?who=tang:scholar:M:38:3` (dynasty, outfit or group, sex, age, seed) |
| `cloth.py` | skirt strips, sleeves and plait swing with each movement (one set for short and long clothes) |
| `bake.py` | writes `clips.json`, `clips_M.bin.gz`, `clips_F.bin.gz` |
| `moves.js` | loads them; `at(id, u, sex)`, `day(gait, steps, from)` |
| `things.js` | tools, loads, and what stands beside a worker |
| `borrow.py`, `try_person.js` | the townspeople of `../city-people` on this skeleton, only for trying movements on; small flaws in their clothes come from here |
| `look.js`, `show.js`, `sheet.py` | pages and pictures to check movements |

## The baked file
One row per moment, 58 bones in the order of `skeleton.json`, each 4 x int16 turn (/ 32767, x y z w, in the person's space) and 3 x int16 place (/ 8000, metres). Rows are stored as the difference to the row before, then gzip. `clips.json` gives for each clip `first`, `count`, `loop`, `seconds`, `stride` (metres per round, M and F), `way` (the ground passed, x y turn), `phase` (where a start joins the walk and a stop leaves it), `tools`, `stage`.

## Steps
    RBF=folder_of_npz CMU=folder_of_bvh python bake.py SITE/moves [names]
    python horse.py bay-horse.glb SITE/moves       # before bake.py; HORSE and HORSE_JSON name made_horse.npz and horse.json for it
    python borrow.py PEOPLE SITE/people porter clerk keeper elder woman granny
    PEOPLE=../people ./build.sh SITE NODE_MODULES [show.js]     # the finished people go to SITE/kit

Python needs numpy, scipy, numba (and bpy for `take_rocketbox.py`).

## Checked
Hands are within 1.2 cm of what they hold in the seven jobs with tools; soles are at most 1.6 cm in the ground; standing feet slide under 0.1 m/s, except in `sweep`, `chop_wood` and `hoe`, where they shift up to 12 cm in a round. 450 people doing 24 things (before daily life was added): 0.2 ms of processor time per frame to place them, 63 draw calls, 18.6 million triangles with shadows because the test people have no simpler shapes for the distance. Never tried on a real graphics card.

In daily life hands are within 1.7 cm of where they belong. 

Who kneels has the skirt over the knees and down to the floor; what is too long goes into the ground there, so a kneeling place needs a floor that cannot be seen through.

In the common jobs hands are within 3 cm of what they hold, except the woman planting rice and the woman at the spinning wheel (5 cm). `sleep_side.in` starts sitting on the bed with the knees up, not standing.

In the jobs and festivals of single dynasties things held in one hand stay in it; the woman's paddle is up to 5 cm off. `polo_swing` turns the upper arm at most 13 degrees in a frame. Riding: body and clothes join within 5 cm between any two clips, hooves keep to the ground within a few cm/s. A long robe on somebody who kneels in the Han carriage hangs through its floor: seat people in short coats there, or cut the robe off below the floor. A skirt on a rider falls to both sides and frays a little at the hem. Wide steps in a slit robe show a dark edge of the trousers at the slit.

## Where the recordings come from
- "Bay Horse" by vinish.dev, https://github.com/canadageese22/gallop-3d-horse, CC BY 4.0 (recoloured, simplified, new changes between the paces).
- Microsoft Rocketbox avatars, MIT licence.
- The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
- Textures: Poly Haven, CC0.
