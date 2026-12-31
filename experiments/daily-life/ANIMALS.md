# Animals in a city: how to put them in

Real shapes and movements come from `experiments/moves`; `herds.js` lets them live, `teams.js` has the teams that several dynasties share, and every city says in its own `traffic.js` what it needs and where. Song and Tang are finished examples; Chunqiu has its own way because its districts name their animals. Which animal fits which dynasty: `experiments/world-data/animals/README.md` on branch `ag/world-animals`.

## Steps

1. **Take the city's own large animals out** (`EDIT` in its `build.mjs`), so that nothing is there twice.
2. **`cities/CITY/traffic.js`**: `traffic(o)` makes `new Herds({ ...o, near, seen })` and `teams(H, { hours, phone })`, lays roads with `road([[x, y, bend], ..], ground)` and puts teams on them: `cart`, `pack`, `ride`, `drove`, `parked`, `hay`, `dogs`, `hens`, `flock`; `H.stay` for one that waits, `H.mill` for a roller mill. `from` is metres along the road at the start. A road begins and ends where nobody looks, because teams appear and vanish there. In a town with a closed wall let the road go in, turn round and come out again.
3. **`H.narrow(x0, y0, x1, y1)`** for each bridge or gate where only one team fits: then one direction waits.
4. **`crowd.js`**: `herds = traffic({ plan, camera, post, phone, free, ground, cast, paint })` before `open({ lane: (x, y) => herds.lane(x, y), .. })`, `await herds.load()` before `ready`, `herds.step(min(dt, .1), town, me)` before `walk`, `herds.draw()` after it. `cast` gets every mesh once and makes its shadow (`twin(o, material)` for a scene of its own; `surface(depth)` for the scene of the shade in corners). Posts without `p.of` belong to the teams.
5. **`build.mjs`**: `traffic.js` into `mine`; `beastFiles(moves, site + '/beasts', [kinds])`; plugin `beasts(code)`; movements `lead_animal`, `herd_beasts` and, where somebody rides, `ride_stand`, `ride_walk`, `ride_donkey_stand`, `ride_donkey_walk`, before stirrups `ride_pad_stand`, `ride_pad_walk`. `main.js`: `herds` into `window.city`.
6. **Name the horse** on the page if there is one (CC BY 4.0, `CREDITS` in `cities/chunqiu/build.mjs`).

## Look at it

Serve the built sites on port 8124, one folder each (or set `SITE`).

- `node tools/roads.js CITY day 2`: do roads lead through anything, does anybody get stuck, does anything go through anything
- `node tools/snap.js CITY OUT '[["ox",0,4,5,1.8,5]]'`: a picture of team 0 from 4 m ahead and 5 m aside at 1.8 m, after 5 seconds; `["@name",x,y,z,yaw,pitch,seconds]` for a place
- `node tools/cost.js CITY x y z yaw pitch`: what the animals cost in that view

## What is right for each city (sources in SOURCES.md)

| city | yes | no |
|---|---|---|
| Shang | ox carts, cattle, sheep and black pigs driven to the sacrifices, dogs, hens, goats; horses only in pairs before chariots | riders, donkeys, camels, buffaloes, mills |
| Qin | ox carts, horse carts, four-horse chariot, riders on pads (`wear: ['bridle', 'pad']`, `who.pad`), sheep, goats, pigs | stirrups, saddles, mills, buffaloes; donkey and camel rare |
| Han | light carriages with an umbrella, riders on pads, ox carts, donkeys with baskets, pigs, hens, geese; a camel line once in a while, a mill is rare | stirrups, buffaloes, covered carts |
| Six Dynasties | ox carriages of people of rank, riders with saddles, buffaloes (`coat: 'buffalo'` with `horns`), geese, ducks, pigs | camels, chariots; donkey and sheep rare |
| Tang | camel lines, men and women on horses, ox carriages, donkeys, sheep, mill | buffaloes, chariots |
| Song | donkeys most of all, ox carts, pigs driven at dusk, few horses, one camel line at the gate | buffaloes, chariots |
| Ming | riders, buffaloes, big ox carts, ducks and geese, pigs; donkeys few | camels, ox carriages, chariots |
| 1910 | wheelbarrows, goats, ducks, geese, black pigs, hens, dogs, buffaloes outside | camels, covered carts; carts inside the lanes |

Never pink pigs.

## What I found in the towns while looking

- **Shang** (y points north, scene as in Song and Tang): the bridge is x 0, y -86 to -39, the causeway and gate x 0, y -30 to -11, both narrow. The town wall is closed (x ±106), so roads have to turn round inside: up the square at x -4.6, east along y 15.3 to x 76, back along y 12.8, down at x -2.3. The chariot at (2.4, 7.5) has two horses of the city's own (`city.js`, `chariot({ horses: 2 })`). The city's animals come from `beast()` in `kit.js`, the dogs from `folk.js` (`i % 14 === 13`). `light.js` has `paint`; living people cast real shadows (`castShadow`), so animals need no shadow scene, but push them to `noShade` and put a `twin` into `ghosts`.
- **Tang**: at x -60, y 39 to 43 a house stands in the way, so the goats go round it at x -62. The heaviest view is from the south shore: 3,285 calls and 9.7 million triangles, because small things of the whole town are drawn there. Song's savings (kept shadows in `hold.js`, brackets in `cut.js`) are not in Tang yet.
- **Ming**: bridge x ±3, gate x 0. `crowd.js` keeps the city's animals through `city.settle(.., stay)` with their leaders on `LEAD` routes. Shadows go through `shadow(q)` meshes in `flat`, outlines through `ghosts`.
- **Han, Qin, Six Dynasties**: z points up in the scene; plan is `L.scene`, camera `eye`, paint `painter(L.U, floor.done())`, shadows are copies in the `shade` group (`customDepthMaterial.colorWrite = false`). Han: gate x 0, the avenue, a crossing at y 15. Qin: bridge x ±3, its beasts are drawn by `herd(L, ..)` in `company()`. Six: bridge x ±2.5, animals in `W.folk` with `w.beast`.
