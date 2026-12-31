# Movements

Walking, jobs and daily life for the shared skeleton of `../people/skeleton.json` (58 bones, lengths M and F). A person in the page is three numbers per frame: moment a, moment b, how far between.

## What there is
- 13 ways to walk: `walk walk_f walk_robe walk_old walk_old_f walk_stout walk_hurry stroll carry_pole carry_back carry_arms carry_bucket push_cart`. Each also has `.stand .start .stop .left .right .back .back_r` (quarter turns, and half turns to either side).
- 11 jobs and doings: `sweep chop_wood hoe hammer_forge cook wash_clothes draw_water talk talk_f listen haggle`.
- 16 of daily life (`daily.py`): `stand stand_wait greet* pay* sell call_wares sit_floor sit_stool sit_ground eat eat_floor drink drink_floor sleep_side child_run child_squat_play`. * once, from standing to standing. `eat` and `drink` are on a stool, `_floor` on the heels on a mat. `clips.json` gives the height of the `seat` in metres for which each was made (stool 0.45, step 0.12, mat 0).

Names follow `daily-life/activities-first-list.md` in the project files. Names there that come from here under another name: `carry_head_or_arms` is `carry_arms`.

## Files
| | |
|---|---|
| `take_rocketbox.py`, `bvh.py` | read the recordings |
| `body.py` | the skeleton, clips, arms and legs that go where they are told, planted feet, hands round handles; `reach()` brings the body along when an arm is too short |
| `walks.py`, `jobs.py` | what each movement is |
| `daily.py` | daily life: standing, buying, sitting, eating, sleeping, children |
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
    python borrow.py PEOPLE SITE/people porter clerk keeper elder woman granny
    ./build.sh SITE NODE_MODULES [show.js]

Python needs numpy, scipy, numba (and bpy for `take_rocketbox.py`).

## Checked
Hands are within 1.2 cm of what they hold in the seven jobs with tools; soles are at most 1.6 cm in the ground; standing feet slide under 0.1 m/s. 450 people doing 24 things (before daily life was added): 0.2 ms of processor time per frame to place them, 63 draw calls, 18.6 million triangles with shadows because the test people have no simpler shapes for the distance. Never tried on a real graphics card.

In daily life hands are within 1.7 cm of where they belong. A long robe on somebody kneeling spreads out in front on the floor, because the skirt has only two joints.

## Where the recordings come from
- Microsoft Rocketbox avatars, MIT licence.
- The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
- Textures: Poly Haven, CC0.
