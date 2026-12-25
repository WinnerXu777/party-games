# How a room of the manor is made to look real

The standard for every room, first worked out on the Opera Stage courtyard. The tools are in `live/`, the materials in [MATERIALS.md](MATERIALS.md), and the agreement on things you can touch is `docs/manor-horror/objects.md` (on `round-eleven-manor-horror`).

Status, 25 December 2026: the before and after pictures are with Caleb, who has not decided yet. Nothing here is live. No real phone has been tried yet; the numbers for phones are calculated.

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
5. **Everything is a part.** One thing is one object and one moving piece is one node with its origin on the hinge, as in objects.md. Furniture that opens has an inside. Hidden things stay in the model: `"hidden": true` starts a part out of sight.
6. **Hollows get dark with depth.** Caves, drawers and the space under a roof must be darker than contact shading alone makes them. The light baked by `bake.py` does this; a room that brings its own shading has to do it too.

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
```

The courtyard takes about five minutes for all of it, on four processor cores and without a graphics card. Only the picture of the far surroundings (`backdrop.py`, `skypic.py`) needs longer, about ten minutes for each look.

- **A room of its own materials:** `--materials room_materials.json` in `mesh.py`, `bake.py` and `pack.py` is laid over the shared table. Example: the Counting House.
- **Things you can touch:** either rules that find them in the exported pieces (`opera_parts.json`), or a finished list by object name made from `objects.json` (Counting House, `blender/counting_house/live/export.py`). The second way is the better one for a new room.
- **Indoors:** `--about about.json` says where reflections are taken from, the box of the walls and the ground the moon reaches. `"through": 0.55` in a material is paper that lets light through. A fifth number in `walkable` is the height of the floor.
- **Looking at it:** `sh build.sh`, then open `live/trial.html` from a local server. `?look=tour` is the evening.
- **Finished files:** the courtyard's are in `/mnt/project-files/manor-look/`: `web/`, `textures/`, `model/`.

## Using a room in the game or the film

```js
import { loadRoom } from './live.js';
const room = await loadRoom({ renderer, base, tex, basis, light: 'moon', sky: 'sky_moon.webp', shadow: phone ? 512 : 1024 });
scene.add(room.group); room.moonShadow(); room.mirror();                   // once, after the look is set in room.uniforms (see trial.js)

room.uniforms.uLamp.value.set(x, y, z, 0.72);                              // your own lantern
room.others([{ x, y, z, w }, ...]);                                        // up to four others
room.pane({ at: [0, 2.77, -4.6], w: 4.4, h: 3.7, color: [.12, .058, .02] });   // a glowing sheet that lights the yard; pane(null) puts it out
room.casters.push(people);                                                 // scenes that also throw shadows from your lantern

room.part('stage.table3.stool1').turn(0.4, 600);                           // also .slide(m, ms) .move(x, y, z, ms) .show(bool) .home(ms), and .at for where it is now
room.step(ms); room.update(camera, { sides: phone ? 2 : 6 });              // before drawing each picture
```

x is east, y is up, z is south (`walk.json` and `objects.json`: x east, y north, z up).

A moved thing takes its light and its shadow with it. Moving parts cost no extra draw calls, so a room may have as many as it likes: the Counting House has 1,472.

**People in the room.** They must share its light or they look pasted in. `live.js` exports the pieces of shader for that: `lampPars` (`lampShadow(w, n)`, your lantern with the room's own shadows), `morePars` (the others' lanterns and the glowing sheet). At night the light from the sky on a figure is about `uAmbient`, tinted blue, and the exposure and film curve must be the room's. 15,000 to 30,000 triangles for each figure is a guess that fits beside the room; it has not been measured on a phone.

## What it costs

Courtyard, night look, measured on the files and counted in the picture from its middle:

| | Pictures (old) | Live 3D |
| --- | --- | --- |
| Download | about 14 MB | 27 MB, about 23 MB when the server compresses it |
| Graphics memory, calculated | about 200 MB | about 160 MB |
| Triangles, draw calls | | about 680,000 and 29, without the shadows |

To be measured on real phones: pictures per second (`live/trial.html` shows it). Under 30, first lower the sharpness, then the lantern's shadows to 256 pixels, then the triangles.
