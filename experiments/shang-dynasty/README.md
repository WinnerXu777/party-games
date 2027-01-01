# The Great City Shang, about 1200 BCE

A walk through a Shang city: river and timber bridge, a wall of beaten earth with its gate, the avenue, bronze casters, the shrine of the oracle bones, the palace court with its great cauldrons, and the two-roofed hall; round these the streets of the bone carvers, brewers, jade carvers, weavers, carpenters and drovers, a western suburb with a canal, and fields, a royal tomb and the altar of the rain south of the river. 305 by 377 metres, 149 rooms. `STREETS.md` says what is found in which street and nowhere else, and what is known and what is guessed about it. Day, evening and night; on a phone and on a computer. **Every building can be entered** and is furnished; a stair leads up to the watch house on the wall.

    ./build.sh SITE NODE_MODULES      # NODE_MODULES holds three 0.187.0 and esbuild; then serve SITE

Walk with W A S D or the arrow keys, or with the left thumb; look around by dragging. `?fps` shows the load, `?phone` forces the light version. The look is made for computers; phones get lighter surfaces, shadows and distances of their own, which take nothing from the computer version. A computer that cannot keep up draws fewer pixels, not fewer things.

## From small to large

| File | What it holds |
|---|---|
| `kit.js` | the parts, small to large: posts, beams, beaten earth, thatch, vessels, tools, people, animals; then what stands inside; then whole houses. Used only here, not by the other dynasties |
| `props.js` | what belongs to one trade only: racks, vats, kilns, pens, boxing of a wall, tents, nets |
| `city.js` | how the parts stand together: yards, lanes, foundry, shrine, palace, and the places one can jump to |
| `districts/` | the streets that came later: `west`, `east` and `north` inside the wall, `suburb` beyond the western gate, `south` over the river |
| `plan.js` | where the roads run, the colour of the soil, pits, canal, pond, the edge of the world |
| `ground.js`, `plants.js` | the lie of the land; trees, reeds, millet, grass |
| `look.js` | light, haze, surfaces, river, fire, smoke, birds, the last grading of the picture |
| `maker.js` | shapes the houses beside the picture (a worker), so that walking stays smooth |
| `page.js`, `audio.js` | walking, touch, buttons, sound |
| `figures.js` | people and animals, each in three finenesses, every point marked with its limb and stuff |
| `folk.js` | who stands, works and walks where, and the motion of their bodies |
| `walk.js` | where one can go, for the visitor and the townspeople alike |
| `tools/reach.mjs` | the walking test: which rooms and working places can be reached |
| `tools/bake.py` | makes the pictures in `tex/`; run it again with `FINE=2` for the `_2k` ones that computers load |

`furnish(w, d, kind)` in `kit.js` fills a room: `home`, `weaver`, `store`, `bones`, `potter`, `jade`, `arms`, `rich`, `temple`. Each is dealt out a little differently in every house. `spot(kind, name, x, y)` writes down a place and `job(act, x, y, angle)` a working place in it; the living city (`../daily-life/cities/shang`) finds people for them. A house has a near and a far version from the same call; `within` starts the chance afresh, so both are laid out alike.

## What is known and what is guessed

It is a composite, not a plan of one site. The beaten-earth wall follows Zhengzhou and Yanshi, the walled palace courts Yanshi and Huanbei, bronze post shoes, oracle bones, chariots and casting moulds Yinxu near Anyang. No city wall has been found at Yinxu itself. Colours, wall paintings and the flags with the dark bird are guesses in the spirit of the finds.

The dress follows small jade and stone figures from the tomb of Fu Hao and other finds at Anyang: a robe crossed left over right with narrow sleeves, a broad sash, an apron, patterned borders, headbands and bone hairpins, and jade at the belt. The guards' cast helmets with a beast's face follow those found at Anyang; their hide armour and all colours are guesses, since cloth and hide have rotted away.

## Weather

Clear, mist or rain, at any time of day. A picture of all roofs from above, made once at the start, says what stays dry.

## Pictures

Made by `tools/bake.py` from its own drawing and from scans and skies of [Poly Haven](https://polyhaven.com) (CC0). The bronze masks, wall paintings, flags and leaves are drawn by the script.

## What one picture costs

Measured with people and animals, 1 January 2027, million triangles and drawing orders of all passes together. The measure: Caleb's RTX 4060 keeps a full street of the Song city just at 60 in its slowest moments with 5.4 million and 470 (`../daily-life/HANDOVER.md`). Shang itself has not been measured on that card.

| Where | Before | Now |
| --- | --- | --- |
| On the avenue | 11.1, 1860 | 5.0, 572 |
| Before the city gate | 14.2, 2582 | 5.0, 633 |
| Bone carvers | 9.0, 1561 | 3.6, 516 |
| South bank, view of the river | 8.5, 1521 | 3.6, 588 |

- The shade in corners reads the depth of the picture that is already there (`look.js`); the whole scene used to be drawn a second time for it. It is worked out for a quarter of the points.
- The shadow picture has two halves. Each piece throws its shadow with one shape of its own (`caster`), the fine one within 20 m, otherwise the simple one. The far half is drawn again when the eye turns by three degrees or moves by 0.9 m, or every eighth time (`renew`).
- Far pieces have all their little things in one mesh (`join`); near ones those without a picture on them.
- The river, the canal and the pond are mirrored only while they are in view, with simple shapes and without people far away.
- Trees have three finenesses, and only those in view are drawn (`treesSeen`); the far shadows have a list of their own. The ground is cut into pieces.
