# Jiankang, about 450 (建康 · 南朝)

A walk through the river town of the Southern Dynasties: bridge, Vermilion Bird Gate with its twin towers, the Grand Avenue between two walled wards, the temple with its wooden pagoda, the bamboo villa on its pond, the walled market, the north lanes and the south bank. The places stand where the first version by Antigravity put them; everything that is drawn there is new.

A page of its own for computers. A phone gets smaller pictures by itself (`?quality=light` forces that).

## What is in it

- 48 buildings with 53 furnished rooms. Every building can be entered; the gate, both gate towers, the pagoda and the market tower can be climbed.
- People of the time at their work, and animals, out of doors and in the rooms.
- Day, evening and night, with light that was worked out beforehand for every corner of the geometry, two shadow maps and a mirror for the water.
- Sound made in the page: water, bamboo, market, temple bells, a zither.

## The period

Kept in: rammed earth walls faced with brick at the gate, posts that swell in the middle on lotus stones, forked brackets (人字栱) and one-block-three-cup brackets, straight eaves, owl-tail ridges (鴟尾), black-capped ward gates (烏頭門), green Yue ware, ink slabs on many feet, hand scrolls and paper, low couches and mats (nobody sits on a chair), the painted lacquer screen, the hand scroll of the nymph, the Seven Sages, slender Buddhas in wide robes, a south-pointing cart, a water clock, the alchemist's furnace.
Left out because they came later: chairs and high tables, horse-head gables, printed books, porcelain in blue and white, curved-up eaves.
The robes, hats and hair follow the Seven Sages bricks of Xishanqiao, the brick pictures of Dengxian, the Nymph of the Luo scroll and the screen of Sima Jinlong.

## How it is put together

| File | What it does |
| --- | --- |
| `kit.js` | the smallest tools (box, rod, sheet, leaf ...), and lists of rooms, floors and walls for the walker |
| `parts.js` | parts of a house: posts, brackets, doors, windows, blinds, rails, roofs |
| `house.js` | a house or tower from those parts, by a short plan |
| `furnish.js`, `sculpt.js`, `trees.js` | furniture, vessels, statues, plants |
| `buildings.js` | each building, with its furniture and the people in it |
| `city.js` | the land, the river, and where everything stands |
| `folk.js` | the sorts of people, who stands and works where, who walks which way |
| `ways.js` | the ways of the walkers, found by `tools/ways.js` round everything that stands |
| `people.js` | how people and animals are drawn |
| `look.js`, `walk.js`, `audio.js`, `page.js` | picture, walking, sound, page |

The parts belong to this city only and are not shared with the other dynasties. The way of drawing (baked light, texture layers, shadows) was learnt from the Han city.

### Putting in other people

`folk.js` and the `someone(who, x, y, z, a, { act })` lines in `buildings.js` only say who is where and does what. `people.js` turns that list into figures: `crowd(look, world, walks, walker, light)` returns `{ tick(t, dt, me) }`. Replace that one file to draw them another way.

## Building it

```sh
npm install --no-save three@0.187.0 esbuild
sh build.sh                 # page.bundle.js
sh tools/bake.sh            # the light, after any change of geometry (RAYS=110: about four minutes on 4 cores), then build.sh again
```

Checks, each put into one file with `esbuild tools/NAME.js --bundle --platform=node --format=esm --outfile=/tmp/NAME.mjs`:

```sh
node /tmp/ways.mjs ways.js  # finds the ways of the walkers again after something was moved
node /tmp/walktest.mjs      # walks from the bridge through the whole city; names every room it cannot reach and everyone who walks into something
```

The other tools (`surfaces`, `paint`, `leaves`, `skies`, `unpack`, `move`, `dress`, `beasts`, `skins`, `face`) made the pictures and the people. Each says at its top how it is run.

## Sources

- Surfaces, leaves and skies from Poly Haven scans (CC0); roof tile, brick, rammed earth, cloth, bamboo and lamellar are drawn by `tools/surfaces.py`.
- Bodies, faces, animals and recorded movements: Microsoft Rocketbox (MIT, `LICENSE-Rocketbox.md`). Clothes, hair, hats and what people hold are our own.
- Paintings and writing are drawn by `tools/paint.py`; the letters are Yuji Boku, LXGW WenKai TC and Long Cang (all SIL Open Font License).
