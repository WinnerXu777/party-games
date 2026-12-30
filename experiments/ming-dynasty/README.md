# Ming city (大明 · 南都, about 1430)

A walkable city in three.js: stone bridge, brick city gate, shopping avenue, the Porcelain Pagoda (nine floors, you can climb it), the Great Hall, a scholar's garden and the school of Confucius. Every building inside the walls and on the south bank can be entered; each room is furnished, and stairs lead to the upper floors. The rows of roofs beyond the city are scenery.

Built the atomic way, with parts that belong only to this city:

| file | what it holds |
| --- | --- |
| `kit.js` | the few shapes everything is made of, and notes on lamps, floors and walls |
| `parts.js` | roofs, brackets, lattice, railings, horse-head walls, signs, lanterns, tables, jars |
| `plants.js`, `furniture.js`, `art.js` | trees and rocks; furniture and room kinds; drawn pictures (lattice, painted beams, signs, scrolls) |
| `houses.js` | parts put together: houses, shops, halls, pavilions, boats. A building is one short description |
| `places.js` | buildings put together: the city, its streets and the nine places |
| `look.js` | surfaces with weather, sun, moon and lantern light, sky, haze, water mirror, life |
| `walk.js`, `page.js`, `audio.js` | feet, the visit, and sounds made on the spot |

`./build.sh SITE NODE_MODULES` bundles it (three 0.187.0, esbuild). `node tools/walk-test.mjs` walks from the city gate and lists rooms nobody can reach (it should say `not reached 0`). `tools/bake.py` made the pictures in `tex/` and `sky/`.

`tools/one-file.py SITE OUT.html` packs a built site into a single page.

It is made for computers. A phone gets a lighter picture (`?phone` and `?desk` force one or the other; `?still` draws single frames for tests).

Credits: surfaces and skies from [Poly Haven](https://polyhaven.com) (CC0). Letters: LXGW WenKai TC, © 2024 The LXGW WenKai Project Authors, SIL Open Font License 1.1 (`tex/OFL.txt`), a subset under the name "Ming Kai".
