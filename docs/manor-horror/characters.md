# People in the manor: how they are made

Branch `ag/round-eleven-characters`, not for main. State, 25 December 2026: the friend and the Stand-In are in One Too Many, on top of the live courtyard. Caleb has seen pictures of them but has not yet seen them move, and has not said whether this is the look for everyone. The full set (more friends, seated guests, loose parts) waits for that. No real phone has been tried.

Pictures: `/mnt/project-files/manor-characters/` (`early/` is the version Caleb called fake, `better/` the new figures in the old picture rooms, `new-courtyard/` and `latest/` in the manor's live courtyard, `in-game/` from the game itself).

## What made the first ones look fake

1. Faces were sculpted from a general body model. Every surface was smooth and the shape was nobody's.
2. Robes were a skin pushed outwards. Real cloth is cut flat, sewn and hangs, so its folds start at seams and at the belt.
3. Hair was painted on, with a few solid tufts.
4. Nothing cast a shadow on itself. A lantern without shadows makes everything look like clay.
5. The light came from the front.

## The method now

| Part | How |
|---|---|
| Face | [ICT-FaceKit](https://github.com/ICT-VGL/ICT-FaceKit), shapes measured from scans of real people. `fit.py` finds the mix nearest to our two faces, so neither is a likeness of a scanned person |
| Skin | Painted in layers: blood, pigment, pores, creases, single hairs. The opera make-up lies on top as grease paint and is wiped off on one half |
| Robe | Cut from flat pieces (`robe.py`), sewn and draped by our own cloth simulation (`tailor.py`). The Stand-In's robe closes the wrong way round, as only the dead wear it |
| Making it light | The heavy cloth is turned into a light shape and a texture of its folds, seams, wear and dirt (`dress.py`). The flat pattern is the layout of the texture |
| Hair | Locks that fall under their own weight (`hair.py`), drawn as bands with single hairs cut out |
| Veil | Real gauze, gathered under the hat and simulated. Only its nearest layer is drawn |
| Light | `src/actors.js`: each figure has its own shadow map from the brightest lantern, light that creeps through skin, fibres of cloth, shine of hair |

## In the game

`src/people.js` moves them, `src/actors.js` is what they are made of. `cast.js` passes on `figure(slot)` and `stranger()`, so the rest of the game calls them as before.

- **A friend, the ghost that copies one, and the friends in the endings** are all `figure()`. The copy is the same figure with the same colors, so nothing gives it away that the rules do not intend. The robe and the sash take the player's color.
- **The Stand-In** is `stranger()`: whoever stands where nobody should. `put(x, y, z, a, how)`, with `how` 0 for its back, 1 still and looking from under its brows, 2 right in front of you.
- **Light:** the shader uses `LIGHT.glsl` and `LIGHT.uniforms` like everything in `cast.js`, so it follows the live rooms and, with `?look=pictures`, the picture rooms.
- **Shadows on themselves:** one map of 1024 per figure, drawn once in each picture and only within 6 m. `scene.onBeforeRender` does it, so nobody has to call anything.
- **Shadows on the room:** the rough copy throws them (layer 1). Its materials say `userData.glows`, so that `throws()` of the room does not add the fine one as well.
- **Far away:** beyond 8 m the rough copy is drawn.
- **Files:** the body arrives after the page has started. Until then only the friend's light walks about.

| | Friend | Stand-In |
|---|---|---|
| Triangles, near | 24,494 | 24,872 |
| Triangles, beyond 8 m | about 6,100 | about 7,500 |
| Orders to draw, near, with its own shadow | about 16 | about 11 |
| Shape, packed | 525 KB (320 KB before it could walk) | 299 KB |

Both with all textures: about 4 MB. The live rooms ask for about 25,000 triangles a person at most. For comparison, Epic gives its MetaHumans on phones a head of 2,500 points and hair made of flat cards ([Epic's table](https://dev.epicgames.com/documentation/en-us/metahuman/platform-support-and-lod-specifications-for-metahumans)); ours are of the same order.

### What a figure answers to

- A friend: `move(x, y, a)`, `tup` 0 or 1 (lantern held up), `lit`, `walk` 0 to 1, `slot` (its lamp in `LIGHT.lamp`), `on`, `fresh`, `sc` (its scene), `dress(name, color)`, `step(dt, t, floorZ, eye)`, `hide()`.
- `solid(x, y)`: give it `H.solid`, and the lantern keeps out of walls (Winner's side, 26 December 2026, with Winner's yes). When something is close in front, the shoulders turn back and the rod swings to the right, or across the body where there is no room beside it. The face stays where it looks, and the figure is drawn with the same triangles as before. The five ways to hold it are `WAYS` in `src/hold.js`; the rest is a few lines in `step()` and `hold()` of `src/people.js`. Without it a figure holds the lantern as before.
- `unmask(k, bare)`: the head falls and the body stays standing. `k` from 0 to 1 is the fall, `bare = true` shows the body without a head, name or color, `unmask(0)` puts everything back.
- Still to come with the full set: the front row, `turn(k, eye)`, and the sleeve. Both are still the old ones in `cast.js`.
- The puppets on the cloth stay exactly as they are (Caleb).

## What light does for them

- A lantern at one side, low, at the height of the hand. Never from the front.
- Half the face in the dark. From behind, with the hair down, is as good as any face.
- Stillness. The Stand-In needs no movement but a slow turn of the head.

## Known faults

- The friend's painted hair looks painted when the hat is lifted.
- With the lantern raised, a bent arm pokes through the veil.
- Every friend wears the same hat and the same length of veil. Only color and name tell them apart.
- No sitting pose for the new friend.
- A hand close to a lantern is too bright.
- Speed on a real phone is not known.

## Rebuilding

Python with `bpy numpy scipy pillow numba meshoptimizer embreex`; the simulated robes and the results are kept in `/mnt/project-files/manor-characters/build/` (`g2.npz` Stand-In, `r3.npz` friend with the walk).

```
cd games/toomany/art/people
export ICT=/path/to/ICT-FaceKit/FaceXModel  ICT_CACHE=/tmp/ict.npz
python robe.py OUT.npz stand_in 8        # or friend; 8 is the size of the mesh in millimetres
python walk.py OUT.npz                   # friend only: how the robe swings in a walk, added to the same file
python fabric.py ../../people/v2 SCANS
python build.py stand_in OUT.npz DIR     # writes stand_in_raw.glb, .json and textures
node pack.mjs ghost DIR/stand_in_raw.glb ../../people/v2/stand_in.glb      # friend: node pack.mjs friend ...
```

## Sources and licences

- **ICT-FaceKit**, MIT. The notice has to stay with the files made from it: *Copyright (c) 2020 USC Institute for Creative Technologies.* The full text is in `games/toomany/people/LICENSES.md`.
- **MakeHuman** base body, targets and rig: CC0. **Poly Haven** crepe georgette and rough linen: CC0. **Ma Shan Zheng** (the 沈 on the lanterns): SIL Open Font License.
- Looked at and not used: MetaHuman (free below one million dollars a year, but needs Unreal on a strong computer), Ten24's free scans (not for commercial use), AI generators such as Rodin, Tripo and Meshy (paid by the month, and nothing shows how they do faces and hands). Nothing paid was used.
- Order of the opera make-up: [a Taipei school's pages on Bangzi opera](https://bangziopera.taes.tp.edu.tw/web/d-02.htm). Why near-human faces frighten: [Diel and MacDorman 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8024776). Skin in real time: [GPU Gems 3](https://developer.nvidia.com/gpugems/GPUGems3/gpugems3_ch14.html).
