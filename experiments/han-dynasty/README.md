# Han Luoyang

A walk through Luoyang, capital of the Eastern Han, about the year 130. Every building can be entered (178 rooms); most towers can be climbed. The city measures 337 by 263 metres and has 26 streets, squares and lanes; `STREETS.md` says in one sentence each what is found in that street and nowhere else, and what is known and what is guessed about it.

Open `index.html` over any plain web server (for example `python3 -m http.server` in this folder). WASD or arrows walk, the mouse looks (double-click: look without holding), Shift runs, 1 to 9 jump to the first places, the buttons to all of them, H hides the buttons. On a touch screen the left thumb walks and the right one looks.
Address options: `?at=palace`, `?time=day|evening|night`, `?quality=light|full` (a phone gets `light` by itself), `?still` (no clock, for pictures).

## How it is made: small things first

| File | What it holds |
| --- | --- |
| `kit.js` | the smallest tools: box, beam, rod, pot, sheet, plate, painted cloth, leaf; stuffs and colours; floors, walls that stop you, rooms, lamps |
| `parts.js` | parts of a house: walls, columns, block-and-arm brackets, lattices, doors, tiled and straw roofs, stairs, rails, name boards, flags |
| `sculpt.js`, `trees.js` | bronze and stone beasts, and the way a skin is drawn over a few limbs; locust, mulberry, pine, willow, reeds |
| `people.js` | the bodies of the people: faces, hair, hands, robes and work clothes of the Eastern Han, tools |
| `beasts.js` | the living animals: ox, horse, camel, pig, goat, dog, hen, duck, crane |
| `act.js` | how people and animals move: for each task where the hands are at a moment in time; thirteen bones a body, worked out on the processor, bent on the graphics card |
| `folk.js` | who does what and where, and who is on the way (carts, the camel caravan, dogs, ducks) |
| `furnish.js` | about 60 things that stand in rooms: lamps, couches, looms, bells, forge, paper vats, the quake vessel |
| `house.js` | how parts become a house or a tower of several floors |
| `buildings.js` | the buildings, each with its rooms and trades |
| `frame.js` | the size of the city, the walls, what covers the soil |
| `districts/` | the new quarters: east (gate street, wards, garden, silos), west (canal, caravans, White Horse temple), south (academy, altar, horse market, potters, boatyard) |
| `city.js` | the plan: where everything stands, the river, the land, the places to jump to |
| `look.js` | stuffs, sun, moon, shadows, water, sky, haze, beams of light, bloom, colour |
| `walk.js`, `audio.js`, `page.js`, `index.html` | walking, sounds, the page |

Nothing here is shared with another dynasty. Inside the city parts are used again and again, with other measures, colours, windows and goods.

## Making it again

- `./build.sh` after any change to a `.js` file (needs `three@0.187.0` and `esbuild`).
- `tools/bake.sh` after any change to the shape of the city. It works out the light at every corner: open sky, sunlight that comes back from walls and floors by day and at evening, and about 500 lamps. Some minutes on four cores; the result is `light/`. `tools/reach.mjs` walks through the whole city and lists rooms that cannot be reached on foot. If the light does not fit the shapes, the page says so in the console and falls back to plain light.
- `tools/surfaces.py`, `paint.py`, `leaves.py`, `skies.py` made `tex/`, `sky/` and `paint.js`. `surfaces.py` also writes large normal sheets to `tex/fine`; the page does not use them, so they are not kept.

## Sources

Scans of surfaces and leaves and the three skies: Poly Haven (CC0). Lettering: Yuji Mai and LXGW WenKai TC (both SIL Open Font License), drawn into the painted sheet. Everything else is made by the code in this folder.

## What is true and what is not

The plan follows what is known of Eastern Han Luoyang (Pingcheng gate, que towers, the Golden Market, the Lingtai of Zhang Heng, the academy, Deyang hall), but the city is shortened to a walk of about 340 by 260 metres and the houses are free rebuildings after tomb models and reliefs. The academy, the Lingtai, the round Mingtang and the altar of Heaven stand outside the southern wall, as they did; the horse market stands there too, and the White Horse temple west of the city. The hills can be seen but not reached.

## Putting other people in

`folk.js` only says who stands, works or walks where, and at what. How a figure looks and moves is behind three calls, so other models can take their place without touching the plan:

- `person({ act, o, woman, dress, hat, hold, beard, old, robe, trim, … })` in `people.js` (and `stand`, `guard`, `official`, which only choose clothes) and `beast(kind, x, y, z, angle, { act })` in `beasts.js` draw one figure at the current place, feet at 0, looking to -y.
- `act` is the name of the task (`hammer`, `weave`, `pour`, `walk`, …) and `o.h` the height of the work above the floor; the list is in `act.js`.
- `WALKERS` in `folk.js` gives the ways, the speed and what follows what; `page.js` moves a figure along them.
