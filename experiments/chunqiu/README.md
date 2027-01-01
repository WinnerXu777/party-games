# Wu and Yue, about 500 BCE

A walled river town in the south at the end of the Spring and Autumn period (Chunqiu), when Wu and Yue fought each other and made the best swords of their time. Built in three.js, made for a computer; a phone gets smaller pictures and softer light.

It keeps the plan of Antigravity's first version (branch `ag-canel-example`): the log bridge, the land gate and the water gate, the court with the war chariot, the high terrace with the bells, the village on piles, the sword works and the boatyard. Everything in it is made again, and the empty ground between has been built up. Since then the town has grown to more than four times its ground: the old town is now the king’s small city, and around it lie a moat, a market, streets of shops, farmers, weavers, bronze casters and potters, a lord’s house, barracks, a ship palace, a village on the lake and an outer wall. **How to add a street, what it costs, and the sources: `STREETS.md`.**

- **Every house can be walked into**: 134 doors, 236 furnished rooms, doors that open when you come near, five chests.
- **People and animals** are at work indoors and out, dressed as in Wu and Yue: cropped hair or a knot, tattoos, short jackets closed to the left; lords and ladies in long robes in the manner of Zhou; soldiers in hide armour with bronze halberds.
- **Day, evening, night**, with sunlight, firelight and thrown-back light worked out beforehand for every room.

## Right for the time

New bronze shines like gold (it only turns green after centuries in the earth). Cauldrons are round with three legs, and food cooks in them; nobody lights a fire inside. Bells are almond-shaped and hang in two rows. No chairs, no paper, no oil lamps, no name boards, no glazed roofs: people sit on mats, write on bamboo slips, and light comes from hearths, torches and trays of charcoal. Looms are worked from a belt. Iron was rare, so tools and weapons are bronze. The house of the lady Xi Shi follows a legend, not a dig.

## Files

| file | what it holds |
|---|---|
| `kit.js` | boxes, bars, turned pots, sheets; notes for floors, walls, fires, people |
| `parts.js` | posts, straw and tile roofs, walls, doors, stairs, flags, torches |
| `things.js`, `rooms.js`, `houses.js` | pots, bronzes, tools, furniture; 28 kinds of rooms; a house |
| `works.js`, `plants.js` | boats, chariot, furnace, kiln, stalls; trees, bamboo, rice, lotus |
| `plan.js` | the ground, and the tools a street is laid out with |
| `districts/` | **where everything stands, and where people stand, work and walk**: one entry for each street |
| `city.js` | puts the districts together, with grass, hills and woods |
| `folk.js`, `figures.js` | sets people and animals on their feet; **how they look and move** |
| `look.js`, `page.js`, `walk.js`, `audio.js` | light, water, sky; the page; feet; sounds |
| `tools/` | makes the surfaces, works out the light, and tests every way |

To bring in other people, replace `figures.js` with a file that has the same five things (`cast`, `figure`, `pose`, `beastPose`, and the shapes behind them). the districts say only who and what: `folk(x, y, z, angle, 'potter', 'pot')`.

## Build and test

```sh
./build.sh SITE NODE_MODULES          # needs three and esbuild
node tools/reach.mjs                  # walks everywhere; fails if a room, door, chest or way cannot be reached
```

After walls, roofs or fires change, work out the light again (about five minutes on four cores, half a minute for one street, see `STREETS.md`; the last step also makes the smaller one for phones):

```sh
node tools/dump.mjs t.bin l.txt
g++ -O3 -march=native -fopenmp tools/light.cpp -o bake && mkdir -p raw && ./bake t.bin l.txt raw && python3 tools/pack.py raw/light.bin raw/light.json light
```

## Where the pictures come from

Surfaces and skies start from [Poly Haven](https://polyhaven.com) scans (CC0): thatch_roof_angled, bamboo_wall, bamboo_wall_02, weathered_planks, chinese_cedar_bark, clay_plaster, clay_block_wall, excavated_soil_wall, forrest_ground_03, brown_mud_02, sparse_grass, aerial_grass_rock, mossy_rock, rock_wall_10, hessian_230, bark_brown_02, dirt; kloofendal_38d_partly_cloudy_puresky, wasteland_clouds_puresky, qwantani_moonrise_puresky. `tools/surfaces.py` turns them into beaten earth, clay with straw and so on, and draws the bronze, pottery, lacquer, silk, mats, flags and leaves. Nothing here is shared with the city of another dynasty.
