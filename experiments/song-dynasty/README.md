# Song city: Bianjing, about 1100

A city to walk through in the browser (three.js, WebGL 2): Rainbow Bridge, river gate, shop avenue, the Fan Lou wine house, a scholar's garden, a playhouse with its night market, and a glazed pagoda. Every building in the streets can be entered, and every stair climbed. About 450 people live here, with oxen, cats, ducks and cranes, and the three big boats at the quay can be boarded over a plank. The rows of roofs beyond the city's inner walls are a backdrop.

Left thumb walks and right thumb looks. On a computer: W A S D or arrows, drag to look, Shift to hurry, 1 to 8 for the places.

## How it is made

Small parts make buildings, buildings make streets. Everything here belongs to the Song city alone.

| File | What it holds |
| --- | --- |
| `kit.js` | The tools: skins, blocks, tubes, `atom` and `put`, walls and floors for walking |
| `parts.js` | About 130 small parts: columns, brackets, tiles, doors, lanterns, trees, goods, furniture |
| `arch.js` | Roofs, walls, floors and stairs |
| `buildings.js` | Houses with 18 kinds of rooms, bridge, gate, boats, pagoda, playhouse |
| `people.js` | 16 kinds of townspeople in Song dress, from heads, hats, robes, sleeves and legs |
| `animals.js` | Oxen, cats, ducks, geese, cranes |
| `crowd.js` | Who stands, sits or walks where, in which colours, and how they step |
| `city.js` | Where everything stands, and the eight places |
| `light.js` | Soft light measured once for the whole city: open sky, and lamps with one bounce |
| `look.js` | Surfaces, sky, sun, water, haze and the finish of the picture |
| `stage.js` | What is drawn from where one stands, and where one can stand |
| `page.js`, `sound.js` | Controls and sound |

## Build and check

`./build.sh SITE NODE_MODULES`, with `three@0.187.0` and `esbuild` in NODE_MODULES, then serve SITE.

`make/reach.js` is pasted into the console of the open page. It floods the city by the rules of walking and lists the rooms nobody can reach. The list should be empty.

The city is made for computers: 1536 pixel surfaces (`art/surfaces-fine`), fine parts out to 45 m, 4096 pixel shadows. If a computer is slow, the page first draws fewer pixels, then shortens those distances. Phones get a lighter version by themselves.

Add `?phone` or `?full` to force the light or the full version, `?fps` to see the speed, and `?still` to draw only on request.

## Pictures

`make/surfaces.py` and `make/pictures.py` made `art/` (run surfaces again with `SIZE=1536` and 2k scans for `surfaces-fine`). Surfaces and skies come from [Poly Haven](https://polyhaven.com) (CC0). Signs are written in Yuji Boku (SIL Open Font License). Leaves, scrolls and patterns are drawn by the script.

## History, and where it is free

The bridge without piers, the festoon gates of the wine houses, the flying galleries of Fan Lou and the shop signs follow the scroll "Along the River at Qingming" and the book "Dreams of Splendor of the Eastern Capital". The pagoda follows the Iron Pagoda of Kaifeng (1049), with fewer floors and wider rooms. The dress follows Song paintings: robes close left over right, scholars wear the tall Dongpo hat, townsmen the soft black futou, women a long open beizi over a pleated skirt, workers a short tunic with a headcloth. The cranes over the gate follow the emperor Huizong's painting "Auspicious Cranes" (1112). The street plan is shortened: in the real city these places lay far apart.
