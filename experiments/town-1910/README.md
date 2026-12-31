# The 1910 town: what all ten quarters share

Ten pages, one town: `market`, `courthouse`, `back-lanes`, `exam-ground`, `harbour`, `old-town`, `gate-tower`, `graveyard`, `manor-approach`, `temple-quarter`. Every building can be entered, every room is furnished, and people and animals live in the streets. The drawing kit is `../canal-street/kit.js`, which this folder uses and does not change. Nothing here is meant for another dynasty.

## Build and look

```sh
sh market/build.sh SITE/market NODE_MODULES     # three 0.187.0 and esbuild
node town-1910/walk.mjs NODE_MODULES market old-town ...   # walks through every room, names the ones nobody can get to
```

`SITE` also needs `canal-street/` (surfaces and sky) and `people-1910/`, both beside the pages. Without `people-1910/` the town still works, with nobody in it.

`people-1910/` is made from the finished townspeople (project files, `town-people/batch-1/site`): copy `people/` and, from `ground/`, the two `rough_linen_*` pictures and `wicker_basket_01_diff.jpg`, then run `node town-1910/people-lod.mjs people-1910/people node_modules/meshoptimizer`. It makes the lighter figures for further away. `LICENSE-Rocketbox.md` has to stay with them.

## Files

| File | What it does |
| --- | --- |
| `town.js` | The engine: `run({ look, parts, ways, things, places, lamps, cast, ... })`. Near and far shapes, rooms, walking, light, moods |
| `notes.js` | What a room writes down while it is drawn: floors, things in the way, lamps, places for people. Also the walking test |
| `house.js`, `rows.js` | Houses of the street with shop, stair and upper floor; whole rows and rings of them |
| `chamber.js` | Rooms for landmarks: `chamber`, `dwelling` (two floors and a stair), `hall`, `shopRoom` |
| `furnish.js`, `goods.js`, `paint.js`, `materials.js` | Furniture, wares of 22 trades, signs and pictures, surfaces |
| `cast.js` | Who is in the town and where: walks, talks, places, animals. Knows nothing about how a person looks |
| `folk.js` | Draws and moves the people of `cast.js` |
| `beasts.js` | Dogs, cats, hens, cocks, ducks, geese, sparrows |
| `land.js` | The country round each quarter |

## Other people for this town

Keep `cast.js`. It gives `{ kind, walk: [[x, y], ...], pause, seed }` for walkers (points 25 cm apart, a closed round) and `{ kind, spot: { p, turn, act }, seed }` for people with a place. Change what `folk.js` does with them. `turn` 0 looks north (+y). The acts in `SEATED` (sit, write, read, weave, eat, sleep, lie) are left empty today because the present figures can only stand, turn and walk; take an act out of that set as soon as there is a movement for it.

Each quarter says how full it is in its `cast`: `{ crowd, talks, who: { porter: 9 }, beasts: { dog: 2 }, water: [{ kind: 'duck', n, box, z }] }`.

## Shadows

The shadows of the houses are drawn once and kept. For every picture the people are drawn into a copy of them (`movingShadows` in `folk.js`), so a crowd costs little.
