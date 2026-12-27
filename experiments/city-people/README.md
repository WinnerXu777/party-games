# The townspeople: how to make the next ones

Eight people who stand, turn, start, walk and stop, 27 December 2026. The plan, the list and what is still wrong: `docs/manor-horror/town-people.md`. **For a new batch read this page and the tables `PEOPLE` (person.py), `WEAR` (finish.py) and `FACES` (face.py). Nothing else is needed.**

| File | What it does |
| --- | --- |
| `person.py` | body, all recorded movements one after the other (`night`), clothes cut flat and simulated. Table `PEOPLE`: avatar, clips, flat widths in metres; `skirt`, `stoop`, `size` |
| `face.py` | faces: shape, skin, wrinkles and hair each from another head; the shaved front of the head. Table `FACES`. `python face.py OUT.jpg names` shows the pictures |
| `finish.py` | shoes, hat, headband, plait, bun, flowers, beard, apron, buttons, shade and the picture of the pattern; writes the files for the page. Table `WEAR` |
| `people.js` | unpacks a kind, draws a crowd of it. `kind.day(steps, from)` makes a routine: stand, left, right, start, walk, stop |
| `crowd.js` | who walks where, dyes. The same number gives the same crowd |
| `page.js` | a bare street to look at people |
| `with_houses.js` | the same people in the street of `../city-pieces/kit` (branch `round-eleven-city-pieces`), whose page is used unchanged |
| `look.py` | grey quick picture of a simulation, some moments and sides in one row |
| `check.js` | in numbers: does one movement go over into the next without a jump, do standing feet stay where they are |
| `keep.py` | packs a simulation to a tenth (16 to 21 MB) and unpacks it again, so that `finish.py` can be run without a new simulation |
| `heads.sh` | heads and collars from the front, the side and behind, in one picture |
| `shoot.js` | pictures and films without a graphics card |

## Steps

```bash
python3 -m venv V && V/bin/pip install bpy scipy pillow matplotlib; mkdir -p W/out W/quick W/site/ground; P=$PWD/experiments/city-people      # V, W: outside the repo
GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 --filter=blob:none --sparse https://github.com/microsoft/Microsoft-Rocketbox RB      # then git sparse-checkout add the avatars, both Sports_*_01 and Assets/Animations/all_animations_max_motextr_xy; the whole of it is very large
export RB=$PWD/RB
ONLY=40 STEP=.020 V/bin/python $P/person.py porter W/quick 6      # does it go on, are the arms in the sleeves: under a minute
STEP=.024 V/bin/python $P/person.py porter W/quick 4 && V/bin/python $P/look.py W/quick/porter.npz W/quick/porter.png 0,14,40 0.4,3      # a rough look at the cut, 3 to 4 minutes. Numbers: 0 to N the walk, then standing, left, right, start, stop
STEP=.0146 V/bin/python $P/person.py porter W/out 7      # for good, 30 to 40 minutes with four at once on 4 cores
V/bin/python $P/finish.py porter W/out W/site      # 30 seconds
node $P/check.js W/site porter                     # with NODE_PATH or playwright at hand
npm i --prefix W three@0.187.0 esbuild; $P/build.sh W/site; node $P/shoot.js W/site W/a 1400 700 'n=4&row=0.2&turn=0.4' '0:[0,-5.6,1.5]:[0,0,0.92]:27'
```

`W/site/ground` needs from Poly Haven at 1K (CC0): `rough_linen`, `cobblestone_floor_08`, `white_rough_plaster`, `stone_brick_wall_001` as `_diff`, `_nor`, `_rough`, and `wicker_basket_01_diff`; `W/site/sky.hdr` is `kloofendal_48d_partly_cloudy_puresky`.

The finished people, simulations and pictures are in Winner's project files, `town-people/batch-1/`. `V/bin/python $P/keep.py unpack IN.npz W/out/porter.npz` makes a simulation ready for `finish.py`.

## What cost time, so that it does not again

- **Seams must be one point from the start.** Sewing two pieces together during the simulation made them slip off. Now front and back begin as one bag round the body.
- **The clothes lie on a bare body** (`Sports_Male_01`, `Sports_Female_01`), not on the avatar with its modern clothes: pockets and belts came through.
- **A swinging shin goes through trousers** unless they are worked out in many small steps (three times those of the jacket) and follow the leg bones a little (3 parts in 100).
- **The skeletons of clips and avatars rest in different poses.** Take turns from bone to bone, never from the rest pose.
- **The collar is held by the neck,** everything else hangs. It follows the measured neck (`foot` in `person.py`): in the pit of the throat in front, under the nape behind. At one height all round it hides the whole neck.
- **Blender 5.3 does not use a "rest shape key"** and says nothing about it: the shape at the start is taken as the size of the cloth, 8 cm too wide at each seam. `fit` therefore brings every garment to the size of its pattern before the simulation.
- **A hat is made on the bare skull** (`skull_r` in `finish.py`), and the hair below it is pressed flat. Made on the hair it stands on top of the head.
- **Look from behind and from the side as well,** at head and collar, before the full simulation.
- **The last round does not close exactly** (1 to 5 cm): the difference is spread over the round.
- The clips go forward by themselves. The way per round is `stride`, so a person's speed is never set by hand, or feet slide.
- Hair cards poke through caps: leave them out when there is a cap.

## What cost time in batch 1

- **All recorded clips begin and end in one standing pose** (0.0 degrees apart), so every act can follow every other. `walk_start` ends in `m_walk_neutral_03`, 6 to 13 degrees from the other walks; `night` mixes over 12 frames.
- **One simulation with everything in it,** cut up afterwards. The ends of each act are drawn to the same cloth, over 14 frames.
- **Blender's cloth stops at frame 250** if `point_cache.frame_end` is not set, and says nothing.
- **Do not judge sleeves in a test with fewer frames:** a clip played faster tears the arm out of the sleeve. Use `ONLY=40`. A full run stops by itself when a cuff is more than 15 cm from its wrist.
- **The women's bare body has a swimsuit** with folded edges and strings, in which the cloth gets caught (knots at back and chest). Smoothing it, cutting it out and patching it made new edges. What works: `skin_round`, a second, closed, smooth body only for the cloth.
- **The women's recorded arms lie at the hips.** Hand, sleeve and jacket squeezed one another until the arm came out. They are now 5 degrees further out.
- **Photographs of all heads lie in the same way;** faces of one sex have the same points, and the boy the same as the men. A face can therefore be moved to another head point by point.
- **The child's skeleton is a grown-up's at 0.79,** with bones called `Bip02`. He is made at full size and drawn smaller.
- **A knee came through jacket and skirt** in some moments. `finish.py` now draws what lies under the jacket 6 mm below it, moment by moment. Look at the knees in three or four moments of the walk.
- **A modern ponytail pressed flat stays visible** under a bun as a patch with hard edges. It is cut off, and smooth hair closes the place.
- **An apron needs no simulation:** it is a smoothed copy of the front of the gown, a little further out. The gown is drawn in at the waist where the string goes.
- **Files:** not every point in every moment, but a middle shape and 70 to 90 ways of changing (principal components), packed with gzip. Six movements take less room than one walk did.

## Licences

- **Microsoft Rocketbox**, MIT: *Copyright (c) 2020 Microsoft.* The notice has to lie beside every file made from it: `LICENSE-Rocketbox.md`. The project is archived since October 2026, so keep a copy of what we use.
- Poly Haven scans and skies: CC0.
