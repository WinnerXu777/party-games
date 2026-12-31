# A Qin city

A walk through a seat of the Qin empire about 215 BCE, six years after the First Emperor joined the seven kingdoms. 58 rooms and halls; every building can be entered and is furnished, and about 250 people and animals live here.

Open `index.html` over any plain web server (for example `python3 -m http.server` in this folder). WASD or arrows walk, the mouse looks (double-click: look without holding), Shift runs, 1 to 9 jump to places, H hides the buttons. On a touch screen the left thumb walks and the right one looks.
Address options: `?at=palace`, `?time=day|evening|night`, `?quality=light|full` (a phone gets `light` by itself), `?still` (no clock, for pictures), `?empty` (no people).

## How it is made: small things first

| File | What it holds |
| --- | --- |
| `kit.js` | the smallest tools: box, beam, rod, pot, sheet, plate, painted cloth, leaf; stuffs and colours; floors, walls that stop you, rooms, lamps |
| `parts.js` | parts of a house: pounded earth, plaster, posts, lattices, doors, tiled and straw roofs with cloud, deer and whirl discs, stairs, rails, boards in seal script |
| `furnish.js`, `plants.js` | about 60 things that stand in rooms and yards: mats, couches, lamps, looms, slips, bells, moulds for coins, crossbows, the chariot; pine, elm, mulberry, willow, reeds, millet |
| `house.js`, `rooms.js` | how parts become a house, and what stands in the room of a potter, a clerk, a smith, a family |
| `city.js` | the plan: where everything stands, gate, wall, bridge, highway, the hall on its terraces, the places to jump to |
| `folk.js` | **who stands, works and walks where**, and nothing about how they are drawn |
| `roles.js`, `people.js`, `poses.js`, `beasts.js`, `sculpt.js`, `figures.js` | how people and animals are dressed, shaped and moved |
| `look.js` | stuffs, sun, moon, shadows, water, sky, haze, beams of light, bloom, colour; how far the eye opens in a dark room |
| `walk.js`, `audio.js`, `page.js`, `index.html` | walking, sounds, the page |

The parts, surfaces and people are Qin's own and are shared with no other dynasty. Within the city they are used again and again with other measures, colours, windows and goods. The way of drawing (light, water, walking) follows the one worked out for the Han city.

### Other people for this city

The figures here are simple ones in the right dress. To put better ones in their place, keep `folk.js` and give `page.js` another `company(L, list, probes, ground, roomAt)` than that of `figures.js`. Each entry says role, act, what is held, x, y, z (metres, z up), where it looks, and the way it walks; `probes` is the worked out light at its place.

## Making it again

- `./build.sh` after any change to a `.js` file (needs `three@0.187.0` and `esbuild`).
- `tools/bake.sh` after any change to the shape of the city or to `folk.js`. It works out the light at every corner and at the place of everybody: open sky, sunlight that comes back from walls and floors by day and at evening, and the lamps. About two minutes on four cores; the result is `light/`. If the light does not fit the shapes, the page says so in the console and falls back to plain light.
- `tools/walk-test.js` walks from the bridge through the whole city in steps of 20 cm and fails if a room or a place cannot be reached, or if somebody walks through a wall.
- `tools/surfaces.py`, `paint.py`, `leaves.py`, `skies.py` made `tex/`, `sky/` and `paint.js`.

## Sources

Scans of surfaces and leaves and the three skies: Poly Haven (CC0). The seal characters are outlines from the Kaiyuan Small Seal Font (SIL Open Font License 1.1, see `tools/SEAL-LICENSE.txt`), after the Shuowen glyphs of the 全字庫 of Taiwan (中華民國數位發展部, Open Government Data License, version 1.0), kept in `tools/seal.json`. Everything else is made by the code in this folder.

## What is true and what is not

The city is no real place. It keeps the plan of the first version of this scene and fills it after finds and texts: the terraced hall with rooms round its foot after palace no. 1 at Xianyang; people, horses and armour after the pits of the First Emperor; the chariot after the bronze ones of his tomb; the law, the tallies, the courier meals and the granary rules after the bamboo slips of Shuihudi; measures and weights with the order of 221 BCE; the stones after those that the emperor set up from 219 BCE on. Black was the colour of the state. There is no paper, no chair, no stirrup and no tea, for there was none yet.
Guessed: the upper storeys, the hall over the gate, most colours, the wall paintings beyond a few fragments, and how rich or poor each room was.

Changed from the first version because it was not of the time: the giant coin became a pavilion with the real measures, the flags lost their written 秦, the carved ramp became plain stamped brick.
