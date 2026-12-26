# How a room of the manor is made to look real

The standard for every room, first worked out on the Opera Stage courtyard. The tools are in `live/`, the materials in [MATERIALS.md](MATERIALS.md), and the agreement on things you can touch is `docs/manor-horror/objects.md` (on `round-eleven-manor-horror`).

Status, 25 December 2026: the tour also holds the Ancestral Hall now ("A second room behind a gate"). Caleb chose this look for every room, the 3D Manor tour and One Too Many. The courtyard is in the game (see "A room in One Too Many" below), and the tour shows it with its garden ("A garden, trees and water"). Nothing is on the real site until Caleb says so. No real phone has been measured yet; the numbers for phones are calculated.

## What made the old version look fake

1. The rooms were 360 degree pictures wrapped over a rough depth map. A step away from where a picture was taken, edges tore and cups turned to rags.
2. Those pictures had soft light from everywhere, so the hand lantern had nothing to work with: no real shadows, no shine on wet stone.
3. Surfaces were drawn by formula. Every piece of wood had the same wood.

So the rooms are now real geometry, covered with scanned materials, and drawn live with one moving lantern.

## What the research says

- Light worked out beforehand and stored in the model is the main road to realism in a browser: [three.js forum](https://discourse.threejs.org/t/how-to-get-photorrealism-light-shadows-in-three-js/28874), [a kitchen that runs on phones](https://discourse.threejs.org/t/kitchen-configurator-with-baked-lighting-you-can-still-recolour-runs-on-phones/97564), [Android's own advice](https://developer.android.com/games/optimize/lighting-for-mobile-games-with-unity?hl=en).
- A phone copes with about 100 draw calls; KTX2 textures take a quarter to an eighth of the graphics memory; sharpness above 2 is wasted: [Utsubo's list](https://www.utsubo.com/blog/threejs-best-practices-100-tips).
- Horror on phones lives from fixed exposure, bounced light and mist: [Into the Dead](https://unity.com/resources/pikpok-into-the-dead-our-darkest-days).
- Things look real when they are uneven: crooked spacing, materials that blend into each other, dirt where water stands, blue in the shadows: [80.lv](https://80.lv/articles/breakdown-creating-a-realistic-3d-environment-of-an-ankara-street).
- Scanned point clouds (Gaussian splats) were looked at and dropped: [hundreds of megabytes](https://worldlabs.ai/blog/spark-2.0), and [a moving lantern does not light them without tricks](https://discourse.threejs.org/t/two-gunpla-scanned-as-3d-gaussian-splats-relit-inside-a-three-js-city/94407.md).

## Rules for the model

1. **Keep the full model.** The Blender file keeps every part and all its detail, for a computer version later. The phone version is a lighter copy that a script makes. Never thin out the source.
2. **Real sizes.** Metres, and the repeat of each scan as listed in MATERIALS.md.
3. **No sharp edges.** Every edge that light can catch gets a bevel of 2 to 6 mm. Without it wood looks like plastic.
4. **Nothing is straight or the same twice.** Turn stools a few degrees, let tiles sit unevenly. Every separate piece also gets its own shade by itself (`rnd`).
5. **Everything is a part.** One thing is one object and one moving piece is one node with its origin on the hinge, as in objects.md. Furniture that opens has an inside. Hidden things stay in the model: `"hidden": true` starts a part out of sight. In the Blender script `Builder.part()` begins a new thing and says what it can do (see below).
6. **Look at each scan by lantern, from close by.** Indoors `peeling_painted_wall` and `wood_table_worn` look like leather on bars, counters and desks; `fine_grained_wood` reads as old wood there (found in the Counting House).
7. **No piece inside out.** Blender's pictures hide it, but the baked light goes to the wrong side and the piece turns dark. `mesh.py` turns such pieces: a closed shape is judged by its volume, an open one by the side that visitors see. A shape whose parts disagree cannot be saved that way, so fix the function that makes it (`kit.extrude` had its sides turned inward until 25 December 2026).
8. **Hollows get dark with depth.** Caves, drawers and the space under a roof must be darker than contact shading alone makes them. The light baked by `bake.py` does this; a room that brings its own shading has to do it too.

## Settings that are final

| | |
| --- | --- |
| Shape | about 400,000 triangles in view is the aim, 700,000 the limit. Allowed error 4 mm for things in reach, 7 to 16 mm for floors and walls, 20 to 36 mm for roofs. `pack.py` makes a rougher version (12 mm) for everything beyond 9 m and for shadows |
| Colour | 1024 pixels for each scan, KTX2 ETC1S |
| Relief, roughness, metal | 512 pixels, KTX2 UASTC, for phones; 1024 for a computer (`materials.py --relief`) |
| Artwork | 512 to 1024 pixels, its own texture. A long painted beam is stored as four rows (`STRIP`) |
| Baked light | for each corner of the model, colour and direction, in one file for each look (`looks/`) |
| Lantern | one light with real shadows, 1024 pixels a side, 512 on a phone, where 2 of its 6 sides are drawn anew for each picture |
| Moon | one shadow map of 2048 pixels, drawn once and again when something has moved |
| Other people's lanterns | up to 4, without shadows |
| Finish | edges smoothed 4 times, AgX film curve, a little glow, darker corners and grain; sharpness 2, stepping down to 1.5 and 1 by itself when the phone is slow |
| Download | about 15 MB for a room and one look, and the shared textures (10 MB) once for the whole manor |

The two looks, in the units of `live/trial.js` (`LOOK`):

| | Night with a lantern (One Too Many) | Evening with lamps (tour) |
| --- | --- | --- |
| exposure | 6.5 | 2.2 |
| moon | .030 .043 .068 | .14 .178 .255 |
| lantern | .72, colour 1 .56 .27 | none |
| mist | .022, colour .0013 .0020 .0034 | .004 |
| sky, gain | .29, .13 | .35, 1 |
| baked light | × 4 | × 1 |
| lamps glow | 0 | 1.6 |

Rooms must use the same exposure, moon and lantern, or the light jumps when you walk through a door. If a room is too dark or too bright, change its materials or its baked light (`uBaked`), not these.

## The steps

`P` is Python with `bpy numpy scipy pillow embreex OpenEXR`, `N` a folder with the npm packages `meshoptimizer` and `basis_universal`.

```
P export.py     SCENE.blend RAW                       Blender scene to plain triangles (each room has its own export)
P lights.py     SCENE.blend lights.json               the lamps in it
P materials.py  --scans SCANS --art ART --basisu BASISU --out TEX --relief 512
P mesh.py       --raw RAW --tex TEX --rules room.json --node N --walk walk.json --parts parts.json --out room.npz
P bake.py ao    --room room.npz
P bake.py light --room room.npz --set moon --look looks/moon.json --lights lights.json --tex TEX
P pack.py       --room room.npz --tex TEX --node N --out WEB --sets moon
P objects.py    --room room.npz --raw RAW --walk walk.json --out objects.json      the list for the game (courtyard)
```

The courtyard takes about six minutes for all of it, on four processor cores and without a graphics card. Only the picture of the far surroundings (`backdrop.py`, `skypic.py`) needs longer, about ten minutes for each look.

- **A room of its own materials:** `--materials room_materials.json` in `mesh.py`, `bake.py` and `pack.py` is laid over the shared table. Example: the Counting House.
- **Things you can touch:** see the next section.
- **Indoors:** `--about about.json` says where reflections are taken from, the box of the walls and the ground the moon reaches. `"through": 0.55` in a material is paper that lets light through. A fifth number in `walkable` is the height of the floor.
- **From the Ancestral Hall:** `"cut": true` in a material makes holes where the picture has nothing, such as cobwebs; they throw no shadow. `"loose": 2.5` lets carvings with a depth picture be simplified more. `"moonDir"` in `about.json` is for a room that stands turned against the courtyard. `"gain"` in a look makes its lamps stronger. `"turn": "groups"` in the mesh rules judges every connected piece of surface by itself when looking for faces that are inside out. In the page, `room.set('hall.door3', 'open', 1500)` puts a whole thing into a state of its list, and `.pose('1')` moves a part to one of its `poses`.
- **Looking at it:** `sh build.sh`, then open `live/trial.html` from a local server. `?look=tour` is the evening.
- **Finished files:** the courtyard's are in `/mnt/project-files/manor-look/`: `web/` and `textures/` for the page, and in `model/` the full Blender file with every part (`opera_stage_parts.blend`).

## Making things you can touch

Say it where the thing is modelled. Everything added after `part()` belongs to it, until the next `part()`:

```python
b.part("stage.chestW", name=["costume chest", "戏箱"], can=["open", "search", "mark"], sound="wood", holds=[kit.room_in(M, (0, 0, .23), (.86, .48, .32))])
b.add(...)                                                                 # the box, hollow, with a finished inside
b.part("stage.chestW.lid", can=["open"], hinge=kit.turn_about(M, (0, .3, .42), (1, 0, 0), 1.75))
b.add(...)                                                                 # the lid; its origin is put on the hinge
b.part()                                                                   # back to the building
```

- Each one becomes a Blender object with that name. `export.py` writes them to `things.json`, `mesh.py` keeps them apart in the light copy, and `objects.py` makes the list for the game: hinges, hiding places, clear pieces of wall, floor and furniture for writing, and free spots to put something down. The last two are found by looking at the finished room with rays, so they stay right when the model changes.
- `slide=[x, y, z]` for things that slide, `on="stage.judge"` for what lies on something and moves with it. A box on a chest lid swings up with the lid, so the game takes it off first (`needs` in the list, `.on(null)` in the page).
- `hidden=True, shown=["broken"]` for the broken version. `kit.shards()` breaks any turned pot into curved pieces. Cups, plates and pots share spare sets (`stage.broken.cup1` and so on) that are moved to the spot.
- A loose floor slab needs a real hole under it: leave the slab out of the floor and give it a `.hollow`.
- Flames need nothing special in the model: name the thing `…candle…` or `…lantern…` with `can=["light"]`. `objects.json` then says where the flame is and how strong (`light`), and `.glow()` lights it.
- Two other ways lead to the same result: rules that find things in the exported pieces (`opera_parts.json`: tea sets, stools, lanterns; the options are explained at the top of `parts.py`, for example how to keep a cup apart from the plate it stands on), and a finished list by object name (Counting House, `blender/counting_house/live/export.py`).

The courtyard has 327 things in `blender/opera_stage/objects.json`, with 268 moving pieces: 12 open, 42 can be searched, 134 taken, 76 moved, 64 broken, 34 lit, 4 read, 11 struck, and 123 take writing. It has 31 hiding places (5 big enough for a person), 77 spots to put something down, and 170 clear pieces of wall, floor and furniture. The model it comes from keeps every part at full detail.

`live/touch.js` turns such a list into something to try: tap a thing in `live/trial.html`, see its name and use it. The game needs its own version, because there the server decides what may happen.

## Using a room in the game or the film

```js
import { loadRoom } from './live.js';
const room = await loadRoom({ renderer, base, tex, basis, light: 'moon', sky: 'sky_moon.webp', shadow: phone ? 512 : 1024 });
scene.add(room.group); wear(room, NIGHT); room.moonShadow(); room.mirror();                   // once. NIGHT, EVENING and wear() are in look.js

room.uniforms.uLamp.value.set(x, y, z, 0.72);                              // your own lantern
room.others([{ x, y, z, w }, ...]);                                        // up to four others
room.pane({ at: [0, 2.77, -4.6], w: 4.4, h: 3.7, color: [.12, .058, .02] });   // a glowing sheet that lights the yard; pane(null) puts it out
room.casters.push(throws(people));                                         // scenes that also throw shadows from your lantern. throws(), from live.js, marks what in them does: no glow, no veil, no name tag

room.part('stage.front3.stool1').turn(0.4, 600);                           // also .slide(m, ms) .move(east, up, south, ms) .show(bool) .home(ms), and .at for where it is now, in the same axes. What stands on a thing moves and hides with it, until .on(null)
room.part('stage.judge.candleE').glow(0.5, 400);                           // lights a candle or a lantern: 0.5 at night, 0 puts it out. A flame that is out is not drawn. For the light it throws, add it to others(): w .12 for a candle, .45 for a lantern
const { part, far } = room.pick(camera, x, y);                             // what was tapped (x, y from -1 to 1; part is null for the building) and how many metres away it is
room.step(ms); room.update(camera, { sides: phone ? 2 : 6 });              // before drawing each picture
```

x is east, y is up, z is south (`walk.json` and `objects.json`: x east, y north, z up).

A moved thing takes its light and its shadow with it. Moving parts cost no extra draw calls, so a room may have as many as it likes: the Counting House has 1,472.

**People in the room.** They must share its light or they look pasted in. `live.js` exports the pieces of shader for that: `lampPars` (`lampShadow(w, n)`, your lantern with the room's own shadows), `morePars` (the others' lanterns and the glowing sheet), `fogPars` (the mist) and `tonePars` (exposure and film curve). At night the light from the sky on a figure is about `uAmbient`, tinted blue. The characters' thread has done this in `games/toomany/src/actors.js` on `ag/round-eleven-characters` (`enter(room, { lampPars, fogPars, tonePars })`), and its figures sit in the courtyard without looking pasted in. A friend has 23,492 triangles and the Stand-In 26,791, about 300 KB each, and 3.2 MB for both with their textures. Each figure takes about 17 draw calls and as many again for its shadow, so its parts should be joined before several people stand in one room.

## A room in One Too Many

`games/toomany/src/yard.js` draws the room for the game; `house.js` keeps the walking, the gates, the camera and the finishing pass, so the film, the endings and the errands did not have to change. `scene.room` in `opera-stage.js` says where the files are. `?look=pictures` and `?look=live` switch between the old and the new house, and the phone remembers it. If the 3D cannot be loaded, the page starts again with the pictures.

- **Light:** the game keeps its lanterns in `LIGHT.lamp` (5.2 in your hand, 4.6 for a friend); `yard.js` turns them into the room's numbers (0.72 and 0.45). Your lantern throws shadows; when it is out, the strongest other one does. With many lanterns around you the exposure goes down a little.
- **People and props** take `...LIGHT.uniforms` as uniforms and `${LIGHT.glsl}` in their shader: `lampLight(place, facing, wrap)` is how much light falls there, with the shadows of the room, and `seen(color, light, place)` is how that looks through the mist and the film. A scene with `userData.casts = true` throws shadows, one with `userData.seats = [[x, y], ...]` puts away the stools that stand there. A material with `userData.glows` throws none.
- **Files:** finished sets are in `web/<room>/v1/`, the scans in `web/tex/v1/`. The page keeps them on the phone (`keep: true`) and a second visit downloads nothing, so never change a file in place: put a new set into `v2/` and change the address in `opera-stage.js`. The `.bin` files are packed with gzip, which the page undoes.
- **A slow phone** first loses sharpness (2, 1.5), then shadow updates and detail nearby, then more sharpness (1.2, 1, 0.8). `H.speed()` tells the pictures per second.

## A garden, trees and water (the tour)

The tour shows the same courtyard with its garden, ponds, bridges and trees. The garden is a second part, drawn together with the room: same textures, same light, its own files in `web/garden/v1/`.

```
P export.py   SCENE.blend RAW_GARDEN garden.json                                                   only what "export" in the rules names
P mesh.py     --raw RAW_GARDEN --tex TEX --rules garden.json --materials garden_materials.json --node N --walk walk.json --beside opera.npz --out garden.npz
P bake.py, pack.py                                                                                 as for a room, with --materials garden_materials.json
P trees.py    SCENE.blend TREES --walk walk.json          then  P treepic.py TREES --basisu BASISU --out WEB --scale 0.8
P backdrop.py SCENE.blend far_c.exr --only "far_hall.*|moon|ground" --inside -45 -45 45 45 --set lamps --at 0 -3 1.65 --halo 0.1 3.5 0.45 --hills     then  P skypic.py far_c.exr far_c.webp
```

- **`--beside room.npz`:** the room next door keeps light away and hides things, but is not drawn a second time. Both must begin with the same materials, so a new part only adds materials at the end of the list.
- **Rules for open ground** (`garden.json`): `crops` keeps what lies in a box (or, with `"out"`, outside it), `always` names large simple surfaces that must never be left out, `small` treats small carved things on a big object (petals on a bridge post) as an object of their own that stays whole.
- **Trees** are flat pictures that turn towards the visitor, each rendered in its own place and light. That works because nobody can get closer than about three metres to one. They throw moon shadows and stand in the mist.
- **The far background** is taken from three places, and the two nearest are mixed, so that the hall behind the stage stays where it belongs when you walk from bridge to bridge.
- **Water** is a real mirror while you stand near a pond (the scene drawn once more from below, in its rougher version), and shows only the sky from further away.
- **One version of everything:** when a part brings a better version of something the room already has, name the place in `"instead"` in its rules and give the same boxes to the page: `loadRoom({ ..., without: [[x0, y0, x1, y1]] })`. The room then draws nothing there. The bridges are done that way.
- **What it costs** at phone size: 0.54 to 0.71 million triangles and about 100 to 150 draw calls in the courtyard, 1.13 million and 362 on a bridge with the mirror, 0.54 million and 183 there without it. All files of the garden together are 5.5 MB.

```js
const room = await loadRoom({ ..., sky: null, keep: true, without: BRIDGES });
await room.join({ base: 'web/garden/v1/', light: 'lamps', keep: true });                           // a second part in the same coordinates, with the same textures
await room.surroundings([{ url, at: [x, up, z], top }, ...], 36);                                    // far pictures; top: the "scale" that skypic.py prints; 36: how far away the hall is
const garden = await planted(room, { url, list, basis, keep }), pond = watered(room, { height: -0.62, areas });      // live/garden.js; set .time of both before each picture
room.moonShadow([[0, 0, 1], 31, 20]);                                                               // the ground the moon's shadows cover: middle, half width, half height
```

`manor.js` does all this for the tour.

## A second room behind a gate (the Ancestral Hall)

Built on 25 December 2026, in the tour and in the game. The hall is its own set in `web/hall/v1/` (a copy of `blender/ancestral_hall/live/set/`), in the courtyard's axes, and `room.join()` takes it in while the visitor is already walking about:

```js
await room.join({ base: 'web/garden/v1/', ..., cut: [[29.45, -5.4, 31.2, 9.0, [71]]] });              // x0, y0, x1, y1, and materials that stay (71 is the ground)
await room.join({ base: 'web/hall/v1/', light: 'lamps', keep: true, add: 'web/hall/v1/add/', opens: true,
  gate: { x: 30.2, y0: 0.58, y1: 3.02, top: 2.45, wall: 3.4 }, sky: { url, at: [32.4, 1.65, -1.8], top } });
```

- **`add`**: the room's own texture layers go behind the ones that are there, in one new sheet, and its materials learn the new numbers. All rooms use the same shader.
- **Things** of a joined room answer to `room.part()`, `room.set()` and `room.pick()` like all others. No two things in the manor may have the same name.
- **Moon and reflections**: a room with a `probe` in its head gets a moon map (1024 pixels) and reflections of its own. `room.here(x)` gives the numbers for people who stand there. The game's `yard.js` still has to use it.
- **`cut`** takes a stretch out of a long wall exactly at the edges. It stays there as a plug until a part joins with `opens: true`. So the wall is shut until the room behind it has arrived, and stays shut if it cannot be loaded.
- **`gate`**: what the wall hides is not drawn, on either side. The far picture changes within half a metre of the gate.
- **Measured** in the simulated browser: 0.55 million triangles on the bridge and in front of the altar, 0.99 million from the altar back through the gate to the pond. The hall adds about 12 MB, loaded after the start.

Known flaws: the path from the bridge to the gate is much darker than the bridge, because the hall's baked light does not know the garden's stone lanterns. The side door and the lane to the grotto are shut in the tour.

**The Rockery Grotto** comes next and needs the same, plus turning: its place is (48.0, 8.5, 0.31), turned by -90 degrees. Its `walk.json` has no colliders yet.

**For the game** the garden and its bridge are missing by night: `web/garden/v1/` has only the lamps, so it needs `light_moon.bin`, trees and far pictures in the night look.

## Rooms in axes of their own: the family house and the grotto

Joined on 25 December 2026, in the game only. The calls are in [live/beyond.js](live/beyond.js): `joinGarden`, `joinHall`, `joinHouse`, `joinGrotto`.

- **`place`** moves a part that counts from a corner of its own, **`turn: true`** gives it a quarter turn first (what looked north looks east). Shapes, light, things, hinges and poses all go along. `objects.json` and `walk.json` are not touched: `tools/toomany-ground.js` moves the ground, and `joinHouse` moves the places of the portraits' eyes.
- **`area`** is the ground on which people stand in that room's light. `room.here(x, y)` finds the smallest area round a place. A room behind a `gate` does without.
- **`room.sights`** is a list of functions that switch blocks off, called with the eye before every picture. `room.behind(gate, eye)` tells what can be seen through an opening; `gate` is `{ x, y0, y1, top }` or, for a wall that runs east and west, `{ y, x0, x1, top }`. In the house: from the stage the yard is there only while a curtain is open, and in a room there is only the room and the yard before it.
- **`cut`** can take `{ only: [materials], top }` instead of the list of what stays, and a name. `CUT` uses both: the boards behind the two stage doors go, up to the lintel, when a part joins with `opens: 'house'`.
- **`add/layers.json`**: `shared` may be one number for each sheet, and a sheet without new layers needs no file. The grotto was built with sheets of its own, so its `shared` is 0 everywhere.
- **Two sizes of the grotto.** `web/grotto/v1` is the full one, for computers. `web/grotto-phone/v1` is made from it by [live/lighter.mjs](live/lighter.mjs), for everything with a touch screen: 313,000 triangles instead of 563,000, 26 picture layers of its own instead of 52, 12 MB instead of 21. Both have the same things at the same places, and there is only one `grotto.json` with the ground, so people on different devices walk the same ways and use the same hiding places. After a change to the full one, make the light one again:

```
NODE_MODULES_AT=N node live/lighter.mjs web/grotto/v1 web/grotto-phone/v1 --col=0:0,2:2,3:3,4:4,7:7,9:9,10:6,11:11,12:12,13:13,14:14,15:15,16:16 --nrm=0:0,2:2,3:3,4:4,7:7,9:9,10:5,11:11,12:12,13:13,14:14,15:15,16:16
```
- **26 December: the Counting House, the Apothecary and the cellar** (`joinCounting`, `joinApothecary`, `joinCellar`), each in `web/<room>/v1`. Their ground is written to `rooms.json` by `tools/toomany-ground.js`, in the axes of the stage. New in `room.join()`: **`drop`** leaves out materials that belong to a room's old surroundings (the Apothecary's box of soil), **`cut`** also takes `from`, the height at which it starts, and a sheet with a single picture layer is read as one (before, it turned every sheet black).
- **The cellar has no opening to the stage.** It lies 60 metres further north; `joinCellar` shows either the cellar or everything else, never both.
- **Memory and big redraws, 26 December.** What happened on an iPhone 15 and an iPhone 18 Pro: 28fd4e0 (0.74 GB on the graphics chip) was closed by Safari while it loaded, and 07711e8 (0.6 GB) brought down the whole phone, right after the garden's files. The likely cause of the second one is the amount drawn in one go. After each join the shadows and reflections of every room were drawn anew at once: 13.6 million triangles after the garden, 100.9 million at the end. Nearly all of them went through shaders with `flat` values, for which Safari's WebGL writes new index buffers on every draw (WebKit bug 246335). This fits the log, but nobody has proven it. The rules since then, for every touch screen:
  - **No `flat` in a shader.**
  - **Spread redraws out.** One moon map or one side of a reflection in a picture (`jobs` in `live.js`), at most two sides of the lantern's shadow. Target: 1.5 million triangles in one go. Measured: up to 2.0.
  - **Only the rooms near you are on the chip.** `wants` in the game's `yard.js` says from where a room is needed. It comes in within a picture and goes three seconds after nobody needs it; its shapes stay in ordinary memory. A new room needs a line there, and its picture layers added to `SHEETS` (`test-tasks.js` counts them).
  - **Until the book is signed there is only the courtyard,** and the other rooms follow one after the other, each after the last one's redraws are done.
  - **One page per phone, and no 3D by itself after a crash** (`trail.js`).
  - Measure with `tools/toomany-memory.js` after each change: it gives the memory and the most drawn in one go. Now: 138 MB with the courtyard, 217 MB with all rooms loaded and the player in the courtyard, 154 MB in arrays. Target: 200 MB.
  - **Before friends play a new version, open `/games/toomany/?check` on one real phone** (`check.js`): one room per tap, a stop at any point, and a line in the server's log for each room (`toomany-check/…`).
- **After a crash** the page starts lighter for a day (`games/toomany/src/trail.js`): no edge smoothing, coarser picture, half-size pictures, about 0.4 GB. It also posts the step at which it was closed to `/api/toomany-closed/<step>`.

## What it costs

Courtyard, night look, measured on the files and counted in the picture from its middle:

| | Pictures (old) | Live 3D |
| --- | --- | --- |
| Download | about 14 MB | 26 MB, about 21 MB when the server compresses it |
| Graphics memory, calculated | about 200 MB | about 155 MB |
| Triangles, draw calls | | about 680,000 and 31, without the shadows |

Known flaw: fine dotted lines on the stage carpet, above the gaps between the floorboards. They go away with edge smoothing off, so they come from the smoothing in the test computer's software drawing. Look for them on a real phone.

To be measured on real phones: pictures per second (`live/trial.html` shows it). Under 30, first lower the sharpness, then the lantern's shadows to 256 pixels, then the triangles.
