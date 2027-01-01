# A Qin city

A walk through a seat of the Qin empire about 215 BCE, six years after the First Emperor joined the seven kingdoms. 149 rooms and halls in 112 buildings; every building can be entered and is furnished. In the living city (`daily-life/cities/qin`) 680 people live here, with ox carts, horse carts, a four-horse chariot, riders and droves.

| | before | now |
|---|---|---|
| edge to edge | 114 x 117 m | 238 x 224 m |
| rooms, all furnished and open | 58 | 149 |
| people in the living city | 440 | 680 |
| heaviest view found, all passes | | 4.5 million triangles, 456 calls |
| usual view | | 1.0 to 1.4 million triangles |

Seen from 24 spots in four directions each, counted without a graphics card. No real graphics card has shown it yet.

Open `index.html` over any plain web server (for example `python3 -m http.server` in this folder). WASD or arrows walk, the mouse looks (double-click: look without holding), Shift runs, 1 to 9 jump to places, H hides the buttons. On a touch screen the left thumb walks and the right one looks.
Address options: `?at=palace`, `?time=day|evening|night`, `?quality=light|full` (a phone gets `light` by itself), `?still` (no clock, for pictures), `?empty` (no people).

## The quarters, and what is true of no other

| file in `districts/` | quarter | how you know where you are |
|---|---|---|
| `west.js` | the ward of commoners | blank earth walls, only gates and mulberries, an altar under the old elm at the end |
| `west.js` | the state foundry | one long hall with fire in it, black heaps, great bells |
| `north.js` | lane of the clay soldiers | a bending lane between smoking mounds, clay men drying in rows |
| `north.js` | the garden palace | a raised walkway over the street, a pond with an island |
| `north.js` | the crossbow field | a wide field of sand with butts of straw |
| `north.js` | the noble street | every gate built as in another of the six kingdoms |
| `east.js` | the market | walls with four gates, rows of open stalls, the drum tower in the middle |
| `east.js` | the wheelwrights | wheels lean on every wall, chips on the ground |
| `river.js` | garden village, boatyard, fishers, wall builders | grass and hemp; ribs of a barge; nets; red coats on the wall |
| `lanes.js` | the old lanes and yards | smoky lane: cinders and charcoal; dyers: cloth overhead and run-over vats; granaries: chaff; round barns: loose straw; hedge lane: grass and fences; mulberry lane: shade and silkworm trays; craftsmen: red clay; couriers: grey gravel and flags; their yard: hay and dung; the armoury: gravel |

All 30 streets in `daily-life/cities/qin/streets.json` were photographed and put in mixed order without names. Nine lanes and yards had the same bare yellow earth and were given their own ground. How to do that: `../chunqiu/STREETS.md`.

## How it is made: small things first

| File | What it holds |
| --- | --- |
| `kit.js` | the smallest tools: box, beam, rod, pot, sheet, plate, painted cloth, leaf; stuffs and colours; floors, walls that stop you, rooms, lamps |
| `parts.js` | parts of a house: pounded earth, plaster, posts, lattices, doors, tiled and straw roofs with cloud, deer and whirl discs, stairs, rails, boards in seal script |
| `furnish.js`, `plants.js` | about 60 things that stand in rooms and yards: mats, couches, lamps, looms, slips, bells, moulds for coins, crossbows, the chariot; pine, elm, mulberry, willow, reeds, millet |
| `house.js`, `rooms.js` | how parts become a house, and what stands in the room of a potter, a clerk, a smith, a family |
| `districts/`, `street.js`, `work.js` | the quarters, one file for each side of the city; walls, gates, ways and grounds; carts, boats, kilns, barns, racks |
| `far.js`, `sight.js` | plainer shapes far away, and leaving out what walls hide (`?all` draws everything) |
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
- `tools/bake.sh` after any change to the shape of the city or to `folk.js`. It works out the light at every corner and at the place of everybody: open sky, sunlight that comes back from walls and floors by day and at evening, and the lamps. About three minutes on four cores; the result is `light/`. If the light does not fit the shapes, the page says so in the console and falls back to plain light.
- `tools/walk-test.js` walks from the bridge through the whole city in steps of 20 cm and fails if a room or a place cannot be reached, or if somebody walks through a wall.
- `tools/roads-test.js`: can a cart pass wherever a road is drawn? `tools/inside-test.js`: what of other pieces pokes into a room? A few single leaves are left.
- `tools/surfaces.py`, `paint.py`, `leaves.py`, `skies.py` made `tex/`, `sky/` and `paint.js`.

## Sources

Scans of surfaces and leaves and the three skies: Poly Haven (CC0). The seal characters are outlines from the Kaiyuan Small Seal Font (SIL Open Font License 1.1, see `tools/SEAL-LICENSE.txt`), after the Shuowen glyphs of the 全字庫 of Taiwan (中華民國數位發展部, Open Government Data License, version 1.0), kept in `tools/seal.json`. Everything else is made by the code in this folder.

**Read for the quarters** (Xianyang, its palaces, wards, markets and workshops, and the clay soldiers): [1](https://www.thepaper.cn/newsDetail_forward_10833937), [2](https://www.aisixiang.com/data/104725.html), [3](https://www.aisixiang.com/data/124798.html), [4](https://search.napstic.cn/literature/periodical/010zyww202401004), [5](https://www.kankanews.com/detail/qMyE379bjw8).

From memory, not checked against the text: the numbers of the Shiji (120,000 rich families moved to the capital, copies of the palaces of the six kingdoms, raised walkways, the robbery at the pond of orchids in 216 BCE, weapons melted into bells), the jar for coins in a shop, the iron master who came from Zhao.

## What is true and what is not

The city is no real place. It keeps the plan of the first version of this scene and fills it after finds and texts: the terraced hall with rooms round its foot after palace no. 1 at Xianyang; people, horses and armour after the pits of the First Emperor; the chariot after the bronze ones of his tomb; the law, the tallies, the courier meals and the granary rules after the bamboo slips of Shuihudi; measures and weights with the order of 221 BCE; the stones after those that the emperor set up from 219 BCE on. Black was the colour of the state. There is no paper, no chair, no stirrup and no tea, for there was none yet.
Guessed: the upper storeys, the hall over the gate, most colours, the wall paintings beyond a few fragments, and how rich or poor each room was.

Changed from the first version because it was not of the time: the giant coin became a pavilion with the real measures, the flags lost their written 秦, the carved ramp became plain stamped brick.
