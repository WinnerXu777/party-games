# People in the manor: how they are made

Branch `ag/round-eleven-characters`, not for main. State, 25 December 2026: the Stand-In and one friend are rebuilt and shown to Caleb, who has not answered yet. The full set (more friends, seated guests, loose parts) waits for that. No real phone has been tried.

Pictures: `/mnt/project-files/manor-characters/` (`early/` is the version Caleb called fake, `better/` the new figures in the present game, `new-courtyard/` in the manor's live courtyard, `latest/` the same with softer hair and a better grip).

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

```js
import * as A from './actors.js';
const ghost = await A.standIn(), pal = await A.friend('#3b2824', '#44100e');      // .root, .body.pose({ raise, offer, reach }), .shade, .turn(a, nod) for the Stand-In
A.enter(room, { lampPars, fogPars, tonePars });                                   // only in a room drawn live (loadRoom); enter(null) goes back to the picture rooms
pal.shade.draw(renderer, scene, new THREE.Vector3(x, 0.9, z), 1.1);               // before each picture; a smaller reach gives sharper shadows close up
A.floorShadow(pal.shade);                                                         // picture rooms only: the shadow on the pictured floor
```

The present game does not use them yet: `figure()` in `people.js` still draws the earlier friends.

| | Friend | Stand-In |
|---|---|---|
| Triangles | 24,493 | 27,311 |
| Shape, packed | 299 KB | 298 KB |

Both with all textures: 3.2 MB. For comparison, Epic gives its MetaHumans on phones a head of 2,500 points and hair made of flat cards ([Epic's table](https://dev.epicgames.com/documentation/en-us/metahuman/platform-support-and-lod-specifications-for-metahumans)); ours are of the same order.

### What the full set has to offer

The opening and the endings (`opening.js`, `endings.js` on branch `claude/project-thread-l4ybcg`) already drive the earlier figures. The new ones must answer to the same calls:

- A friend: `move(x, y, a)`, `tup` 0 or 1 (lantern held up), `lit`, `walk` 0 to 1, `slot` (its lamp in `LIGHT.lamp`), `on`, `fresh`, `sc` (its scene), `hide()`.
- New: `unmask(k, bare)`. In two endings a friend's head falls and the body stays standing. `k` from 0 to 1 is the fall, `bare = true` shows the body without a head, `unmask(0)` puts it back. Head, eyes, lashes, hat and veil are separate parts already; the neck needs an end that can be seen from above. Until a figure has `unmask`, `endings.js` hides the old hat and veil itself.
- The front row in the yard: `turn(k, eye)`, the heads turn by `k` from 0 to 1 towards `eye = { x, y }`.
- The stranger: `put(x, y, z, a, style)`.
- The puppets on the cloth stay exactly as they are (Caleb).

## What light does for them

- A lantern at one side, low, at the height of the hand. Never from the front.
- Half the face in the dark. From behind, with the hair down, is as good as any face.
- Stillness. The Stand-In needs no movement but a slow turn of the head.

## Known faults

- The friend's painted hair looks painted when the hat is lifted.
- With the lantern raised, the white collar shows a ragged edge under the robe, and a bent arm pokes through the veil.
- The friend has no walking or sitting pose yet, and wears one hat and one length of veil.
- About 17 parts for a friend, each drawn twice. They must be joined before several stand together.

## Rebuilding

Python with `bpy numpy scipy pillow numba meshoptimizer embreex`; the simulated robes and the results are kept in `/mnt/project-files/manor-characters/build/` (`g2.npz` Stand-In, `r2.npz` friend).

```
cd games/toomany/art/people
export ICT=/path/to/ICT-FaceKit/FaceXModel  ICT_CACHE=/tmp/ict.npz
python robe.py OUT.npz stand_in 8        # or friend; 8 is the size of the mesh in millimetres
python fabric.py ../../people/v2 SCANS
python build.py stand_in OUT.npz DIR     # writes stand_in_raw.glb, .json and textures
node pack.mjs ghost DIR/stand_in_raw.glb ../../people/v2/stand_in.glb      # friend: node pack.mjs friend ...
```

## Sources and licences

- **ICT-FaceKit**, MIT. The notice has to stay with the files made from it: *Copyright (c) 2020 USC Institute for Creative Technologies.* The full text is in `games/toomany/people/LICENSES.md`.
- **MakeHuman** base body, targets and rig: CC0. **Poly Haven** crepe georgette and rough linen: CC0. **Ma Shan Zheng** (the 沈 on the lanterns): SIL Open Font License.
- Looked at and not used: MetaHuman (free below one million dollars a year, but needs Unreal on a strong computer), Ten24's free scans (not for commercial use), AI generators such as Rodin, Tripo and Meshy (paid by the month, and nothing shows how they do faces and hands). Nothing paid was used.
- Order of the opera make-up: [a Taipei school's pages on Bangzi opera](https://bangziopera.taes.tp.edu.tw/web/d-02.htm). Why near-human faces frighten: [Diel and MacDorman 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8024776). Skin in real time: [GPU Gems 3](https://developer.nvidia.com/gpugems/GPUGems3/gpugems3_ch14.html).
