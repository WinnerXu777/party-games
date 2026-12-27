# The townspeople: how to make the next ones

A sample of four people, 27 December 2026. The plan, the list and what is still wrong: `docs/manor-horror/town-people.md`. **For a new batch read this page and the tables `PEOPLE` (person.py) and `WEAR` (finish.py). Nothing else is needed.**

| File | What it does |
| --- | --- |
| `person.py` | body, recorded walk, clothes cut flat and simulated. Table `PEOPLE`: avatar, clip, flat widths in metres |
| `finish.py` | shoes, hat, plait, buttons, shade, skin and the picture of the pattern; writes the files for the page. Table `WEAR` |
| `people.js` | draws a crowd of one kind from its texture of movements |
| `crowd.js` | who walks where, dyes. The same number gives the same crowd |
| `page.js` | a bare street to look at people |
| `with_houses.js` | the same people in the street of `../city-pieces/kit` (branch `round-eleven-city-pieces`), whose page is used unchanged |
| `look.py` | grey quick picture of a simulation, some moments and sides in one row |
| `heads.sh` | heads and collars from the front, the side and behind, in one picture |
| `shoot.js` | pictures and films without a graphics card |

## Steps

```bash
python3 -m venv V && V/bin/pip install bpy scipy pillow matplotlib; mkdir -p W/out W/quick W/site/ground; P=$PWD/experiments/city-people      # V, W: outside the repo
GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 --filter=blob:none --sparse https://github.com/microsoft/Microsoft-Rocketbox RB      # then git sparse-checkout add the avatars, both Sports_*_01 and Assets/Animations/all_animations_max_motextr_xy; the whole of it is very large
export RB=$PWD/RB
STEP=.018 ROUNDS=1 V/bin/python $P/person.py porter W/quick 4 && V/bin/python $P/look.py W/quick/porter.npz W/quick/porter.png 0,14 0.4,1.8,2.9      # a quick look, about a minute
V/bin/python $P/person.py porter W/out 8           # for good, 7 to 9 minutes with four at once on 4 cores
V/bin/python $P/finish.py porter W/out W/site      # 20 seconds
npm i --prefix W three@0.187.0 esbuild; $P/build.sh W/site; node $P/shoot.js W/site W/a 1400 700 'n=4&row=0.2&turn=0.4' '0:[0,-5.6,1.5]:[0,0,0.92]:27'
```

`W/site/ground` needs from Poly Haven at 1K (CC0): `rough_linen`, `cobblestone_floor_08`, `white_rough_plaster`, `stone_brick_wall_001` as `_diff`, `_nor`, `_rough`, and `wicker_basket_01_diff`; `W/site/sky.hdr` is `kloofendal_48d_partly_cloudy_puresky`.

The finished people, simulations and pictures are in Winner's project files, `town-people/`.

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

## Batch 1: what is to be made next

Winner's yes to the sample and to this batch: 27 December 2026. **For a computer, at full quality; the phone's copy comes later.** Time: 1890 to 1910.

1. **Correct the four.** Another head for the elder (`Adults/Male_Adult_05` does not look Chinese), or his face changed; the clerk's modern hair at the temples (men shaved the front of the head); the woman's modern fringe and earrings.
2. **Four new:** old woman, boy, shopkeeper with an apron, well-to-do woman. Faces: look through the avatars first in one small picture of heads. `Children/Male_Child_01` and `_02` have a skeleton of their own size: check whether the bare body `Sports_Male_01` can be scaled to it. An apron is one more garment, held at neck and waist.
3. **All eight stand, turn and start to walk.** `m_walk_start`, `m_walk_stop` and the `f_` ones exist; standing (`m_idle_neutral_01` to `09`, `m_idle_look_around_01` to `03`) and turning (`m_turn_left_60`, `90`, `120`, `180` and `right`) lie in the sister folders `all_animations_max_motextr_static` and `_xyz`: find them with `git ls-tree -r --name-only HEAD Assets/Animations`. `person.py` now takes one clip that is a round; a start or stop is not a round, so it must begin and end in the pose of the walk or of standing.
4. **Smaller files,** about half: fewer moments, packed like the houses.
5. At the end: `heads.sh SITE OUT.jpg` (front, side, behind), then the four or eight walking, then one film. Add here what cost time.

Winner looks at necks, hats and whether clothes fit the shoulders. Check these before showing anything.

## Licences

- **Microsoft Rocketbox**, MIT: *Copyright (c) 2020 Microsoft.* The notice has to lie beside every file made from it: `LICENSE-Rocketbox.md`. The project is archived since October 2026, so keep a copy of what we use.
- Poly Haven scans and skies: CC0.
