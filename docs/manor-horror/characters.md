# People in the manor: how they are made

Branch `ag/round-eleven-characters`, not for main. State, 25 December 2026, evening: every player looks the same at night, as [player-look.md](player-look.md) on `round-eleven-manor-horror` asks: dark robe, a cloth over the face and a sash in one of four colours, and one of two headdresses. The Stand-In is new: skin over a skull, no face, and a jaw that tears it open. The walk is new. The catch is ready to be called. Caleb has approved the mood of the catch and the colours; the headdresses and the film of the new walk are with Caleb. No real phone has been tried.

Pictures: `/mnt/project-files/manor-characters/` (`early/` is the version Caleb called fake, `better/` the new figures in the old picture rooms, `new-courtyard/` and `latest/` in the manor's live courtyard, `in-game/` from the game itself: `walk.mp4`, `catch-cloth.mp4`, `four-colours.jpg`, `headdresses.jpg`).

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
| Cloth over the face | `cover.py`: a hood sewn from two pieces, a square of linen gathered under a band, both simulated. How it slides off in the catch is simulated too, twelve moments of it |
| Headdresses | `headdress.py`: a general's helmet with two pheasant feathers of a metre and a half (翎子), and a scholar's hat with wings (纱帽). Built by hand, not simulated. Dark, nothing on them has the player's colour |
| The Stand-In's head | `skull.py` presses the skin of a scanned head onto the bone behind it, `build_blank.py` paints it. No eyes, nose or mouth |
| Walk | `src/gait.js`: feet are put down and stay there, small steps to turn and to stop. The robe was simulated over the same steps (`walk.py`) |
| Light | `src/actors.js`: each figure has its own shadow map from the brightest lantern, light that creeps through skin, fibres of cloth, shine of hair |

## In the game

`src/people.js` moves them, `src/actors.js` is what they are made of. `cast.js` passes on `figure(slot)` and `stranger()`, so the rest of the game calls them as before.

- **A friend, the ghost that copies one, and the friends in the endings** are all `figure()`. Everybody has the same robe, height and hands, and the walk starts at a random place, so only colour and headdress tell people apart.
- **The Stand-In** is `stranger()`: whoever stands where nobody should. `put(x, y, z, a, how)`, with `how` 0 for its back, 1 still and looking from under its brows, 2 right in front of you. `strain(jaw, tear)`, both 0 to 1: the jaw drops under the skin, then the skin tears.
- **The catch** is `createCatch()` in `src/caught.js`: the cloth slides off, nobody is under it, the lantern dies, and then the Stand-In opens its mouth.
- **Light:** the shader uses `LIGHT.glsl` and `LIGHT.uniforms` like everything in `cast.js`, so it follows the live rooms and, with `?look=pictures`, the picture rooms.
- **Shadows on themselves:** one map of 1024 per figure, drawn once in each picture and only within 6 m. `scene.onBeforeRender` does it, so nobody has to call anything.
- **Shadows on the room:** the rough copy throws them (layer 1). Its materials say `userData.glows`, so that `throws()` of the room does not add the fine one as well.
- **Far away:** beyond 8 m the rough copy is drawn.
- **Files:** the body arrives after the page has started. Until then only the friend's light walks about.

| | Friend | Headdress | Stand-In |
|---|---|---|---|
| Triangles, near | 19,397 | 5,319 feathers, 4,407 wings | 37,367 |
| Triangles, beyond 8 m | 4,656 | about 1,200 | 8,341 |
| Shape, packed | 498 KB | 49 KB, 43 KB | 395 KB |

What is under the cloth (`bare.glb`, 8,698 triangles, 179 KB) is fetched when a catch is prepared.

Everything in `people/v2/`: about 4.5 MB. The live rooms ask for about 25,000 triangles a person at most: a friend with a headdress keeps to it, the Stand-In is over it, mostly with its hair, and there is never more than one. For comparison, Epic gives its MetaHumans on phones a head of 2,500 points and hair made of flat cards ([Epic's table](https://dev.epicgames.com/documentation/en-us/metahuman/platform-support-and-lod-specifications-for-metahumans)); ours are of the same order.

### What a figure answers to

- A friend: `move(x, y, a)`, `tup` 0 or 1 (lantern held up), `lit`, `walk` 0 to 1, `slot` (its lamp in `LIGHT.lamp`), `on`, `fresh`, `sc` (its scene), `dress(name, color, hat)` (an empty name draws no label; `hat` is `'feathers'`, `'wings'` or nothing), `step(dt, t, floorZ, eye)`, `hide()`.
- `free(x, y)`: give it `H.standable`, and nobody cuts a corner through a table any more. Without it a figure walks as before.
- `solid(x, y)`: give it `H.solid`, and the lantern keeps out of walls (Winner's side, 26 December 2026, with Winner's yes). When something is close in front, the shoulders turn back and the rod swings to the right, or across the body where there is no room beside it. The face stays where it looks, and the figure is drawn with the same triangles as before. The five ways to hold it are `WAYS` in `src/hold.js`; the rest is a few lines in `step()` and `hold()` of `src/people.js`. Without it a figure holds the lantern as before.
- `slip(s)`: the cloth over the face, `s` seconds after it has come loose; 0 puts it back. Only for one who is no friend: there is no face under it.
- `unmask(k, bare)`: the head falls and the body stays standing. `k` from 0 to 1 is the fall, `bare = true` shows the body without a head, name or color (cloth and headdress go with the head), `unmask(0)` puts everything back.
- Still to come: `lift(k)`, the cloth lifted from a friend's real face for the reveal. It waits for faces, which are on hold (Caleb).
- Still to come with the full set: the front row, `turn(k, eye)`, and the sleeve. Both are still the old ones in `cast.js`.
- The puppets on the cloth stay exactly as they are (Caleb).

### What `main.js` has to do (Winner's side)

1. Outfits: `f.dress('', colour, hat)` for every friend, and the same for the ghost with the outfit of whoever it copies.
2. Furniture: `f.free = H.standable` for every `figure()`, the ghost too, right after it is made.
3. The catch, in place of the face in `frightened()`: make it once when the hunt begins, because it fetches what is under the cloth. It takes your place and direction at its first step, and can be used again after `stop()`: `const c = await createCatch({ H, ghost, spook, redraw: drawList, dark: on => { darkUntil = on ? now() + 60000 : 0; }, soft })`, then `play(t => { if (!c.step(t / 1000)) { c.stop(); ... } })`. While it runs, leave out `ghost.move()` from the network. The sound of all 9.2 seconds is one file, `c.SOUND`, started with it. With loud shocks off it ends after 6.5 seconds, in the dark, before anybody opens a mouth, and `c.SOUND` should then be faded out at 5.8.
4. Whether a false alarm (the wind, a friend's breath) looks the same as a real catch is a rule of the game. Today it does, so that a scream proves nothing.

## What light does for them

- A lantern at one side, low, at the height of the hand. Never from the front.
- Half the face in the dark. From behind, with the hair down, is as good as any face.
- Stillness. The Stand-In needs no movement but a slow turn of the head.

## Known faults

- The feathers are a metre and a half long and go through a low beam or a door frame.
- From the side in full darkness the winged hat is known only by its high square back.
- The robe takes the orange of a near lantern and looks brown there.
- The robe over the walk does not close to the millimetre: 20 mm between the end and the beginning of two steps, spread over all of them.
- No sitting pose for the new friend.
- A hand close to a lantern is too bright.
- Speed on a real phone is not known.

## Rebuilding

Python with `bpy numpy scipy pillow numba meshoptimizer embreex`; the simulated robes and the results are kept in `/mnt/project-files/manor-characters/build/` (`g2.npz` Stand-In, `r5.npz` friend with the new walk, `cover.pkl` hood and cloth, `film/` the scripts that made pictures and films).

```
cd games/toomany/art/people
export ICT=/path/to/ICT-FaceKit/FaceXModel  ICT_CACHE=/tmp/ict.npz
python robe.py OUT.npz stand_in 8        # or friend; 8 is the size of the mesh in millimetres
node gait.mjs                            # the steps, from src/gait.js
python walk.py OUT.npz                   # friend only: how the robe swings in a walk, added to the same file
python fabric.py ../../people/v2 SCANS
python build.py friend OUT.npz DIR       # friend_raw.glb, cover.pkl, textures
python build_blank.py bare OUT.npz DIR/cover.pkl DIR          # what is under the cloth
python build_blank.py stand_in OUT_STAND_IN DIR
python headdress.py feathers DIR/cover.pkl DIR                # or wings
node pack.mjs friend DIR/friend_raw.glb ../../people/v2/friend.glb        # also: bare, blank (the Stand-In), crown (a headdress)
```

## Sources and licences

- **ICT-FaceKit**, MIT. The notice has to stay with the files made from it: *Copyright (c) 2020 USC Institute for Creative Technologies.* The full text is in `games/toomany/people/LICENSES.md`.
- **MakeHuman** base body, targets and rig: CC0. **Poly Haven** crepe georgette and rough linen: CC0. **Ma Shan Zheng** (the 沈 on the lanterns): SIL Open Font License.
- Looked at and not used: MetaHuman (free below one million dollars a year, but needs Unreal on a strong computer), Ten24's free scans (not for commercial use), AI generators such as Rodin, Tripo and Meshy (paid by the month, and nothing shows how they do faces and hands). Nothing paid was used.
- Feathers and hat: [Lingzi](https://en.wikipedia.org/wiki/Lingzi), [China Today on Peking opera headwear](https://www.pressreader.com/australia/china-today-english/20200205/281621012337074). The feather is painted, not a photograph. Order of the opera make-up: [a Taipei school's pages on Bangzi opera](https://bangziopera.taes.tp.edu.tw/web/d-02.htm). Why near-human faces frighten: [Diel and MacDorman 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8024776). Skin in real time: [GPU Gems 3](https://developer.nvidia.com/gpugems/GPUGems3/gpugems3_ch14.html).
