# Ming city (大明 · 南都, about 1430)

A walkable city in three.js: stone bridge, brick city gate, shopping avenue, the Porcelain Pagoda (nine floors, you can climb it), the Great Hall, a scholar's garden and the school of Confucius. Every building inside the walls and on the south bank can be entered; each room is furnished, and stairs lead to the upper floors. About 320 townspeople in Ming dress and 110 animals live in it. The rows of roofs beyond the city are scenery.

Built the atomic way, with parts that belong only to this city:

| file | what it holds |
| --- | --- |
| `kit.js` | the few shapes everything is made of, and notes on lamps, floors and walls |
| `parts.js` | roofs, brackets, lattice, railings, horse-head walls, signs, lanterns, tables, jars |
| `plants.js`, `furniture.js`, `art.js` | trees and rocks; furniture and room kinds; drawn pictures (lattice, painted beams, signs, scrolls) |
| `houses.js` | parts put together: houses, shops, halls, pavilions, boats. A building is one short description |
| `places.js` | buildings put together: the city, its streets and the places with a button |
| `wards/` | the larger city of round eleven, ward by ward (`west.js`, `east.js`, `south.js`, `old.js`); `tools.js` has lots, roads, water and the lists of who works where. See `STREETS.md` |
| `kinds.js` | the kinds of houses that the new wards need: sheds, arcade, loom hall, cottage, wine house, river house, stores, and goods of fourteen trades |
| `people.js` | the crowd: who is where, what they do and how they walk (top half), and how they are drawn (from `dress` on) |
| `figures.js`, `creatures.js` | the shapes of the people and of the animals |
| `routes.js` | the ways of those who walk about, written by `tools/routes.mjs` |
| `look.js` | surfaces with weather, sun, moon and lantern light, sky, haze, water mirror, life |
| `walk.js`, `page.js`, `audio.js` | feet, the visit, and sounds made on the spot |

`./build.sh SITE NODE_MODULES` bundles it (three 0.187.0, esbuild). `node tools/walk-test.mjs` walks from the city gate and lists rooms nobody can reach (it should say `not reached 0`). `node tools/folk-test.mjs` finds people and animals who stand in a wall, in the air or in each other (it should say `wrong 0`). After moving walls or furniture, run `node tools/routes.mjs` again. `tools/bake.py` made the pictures in `tex/` and `sky/`.

## Putting other people in

Where somebody stands, works or walks does not depend on how they are drawn. The city writes that down with `person(who, x, y, z, turn, pose)` in `furniture.js`, `houses.js` and `places.js`, and `routes.js` holds the walks. `people.live()` moves everybody and keeps, for each entry in `people.crowd`: `who` (scholar, elder, merchant, official, worker, porter, lady, maid, monk, guard, child), `at` (feet, in metres), `turn`, `pose` (its names are in `POSES`; while someone waits on a walk it is `how`, while walking `go`), `walk` (0 to 1), `dist` (the phase of the step), `look` (turn of the head), `s` (size), `inside` and `gone`. New figures replace `figures.js` and the drawing half of `people.js` (`dress`, `gather`, `shadows`, `outline`); the rest stays.

`tools/one-file.py SITE OUT.html` packs a built site into a single page.

It is made for computers. A phone gets a lighter picture (`?phone` and `?desk` force one or the other; `?still` draws single frames for tests).

Credits: surfaces and skies from [Poly Haven](https://polyhaven.com) (CC0). Letters: LXGW WenKai TC, © 2024 The LXGW WenKai Project Authors, SIL Open Font License 1.1 (`tex/OFL.txt`), a subset under the name "Ming Kai".
