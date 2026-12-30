# Han Luoyang

A walk through Luoyang, capital of the Eastern Han, about the year 130. Every building can be entered; most towers can be climbed.

Open `index.html` over any plain web server (for example `python3 -m http.server` in this folder). WASD or arrows walk, the mouse looks (double-click: look without holding), Shift runs, 1 to 8 jump to places, H hides the buttons. On a touch screen the left thumb walks and the right one looks.
Address options: `?at=palace`, `?time=day|evening|night`, `?quality=light|full` (a phone gets `light` by itself), `?still` (no clock, for pictures).

## How it is made: small things first

| File | What it holds |
| --- | --- |
| `kit.js` | the smallest tools: box, beam, rod, pot, sheet, plate, painted cloth, leaf; stuffs and colours; floors, walls that stop you, rooms, lamps |
| `parts.js` | parts of a house: walls, columns, block-and-arm brackets, lattices, doors, tiled and straw roofs, stairs, rails, name boards, flags |
| `sculpt.js`, `people.js`, `trees.js` | camels, horses, beasts and birds; townspeople in robes; locust, mulberry, pine, willow, reeds |
| `furnish.js` | about 60 things that stand in rooms: lamps, couches, looms, bells, forge, paper vats, the quake vessel |
| `house.js` | how parts become a house or a tower of several floors |
| `buildings.js` | the buildings, each with its rooms and trades |
| `city.js` | the plan: where everything stands, the river, the land, the people, the places to jump to |
| `look.js` | stuffs, sun, moon, shadows, water, sky, haze, beams of light, bloom, colour |
| `walk.js`, `audio.js`, `page.js`, `index.html` | walking, sounds, the page |

Nothing here is shared with another dynasty. Inside the city parts are used again and again, with other measures, colours, windows and goods.

## Making it again

- `./build.sh` after any change to a `.js` file (needs `three@0.187.0` and `esbuild`).
- `tools/bake.sh` after any change to the shape of the city. It works out the light at every corner: open sky, sunlight that comes back from walls and floors by day and at evening, and about 500 lamps. Some minutes on four cores; the result is `light/`. If the light does not fit the shapes, the page says so in the console and falls back to plain light.
- `tools/surfaces.py`, `paint.py`, `leaves.py`, `skies.py` made `tex/`, `sky/` and `paint.js`. `surfaces.py` also writes large normal sheets to `tex/fine`; the page does not use them, so they are not kept.

## Sources

Scans of surfaces and leaves and the three skies: Poly Haven (CC0). Lettering: Yuji Mai and LXGW WenKai TC (both SIL Open Font License), drawn into the painted sheet. Everything else is made by the code in this folder.

## What is true and what is not

The plan follows what is known of Eastern Han Luoyang (Pingcheng gate, que towers, the Golden Market, the Lingtai of Zhang Heng, the academy, Deyang hall), but the city is shortened to a walk of about 190 metres and the houses are free rebuildings after tomb models and reliefs. The academy and the Lingtai stood outside the southern wall. The farms and hills outside the walls can be seen but not reached.
