# Jiankang in the autumn of 529 (建康 · 梁)

A walk through the capital of Liang under Emperor Wu: the Vermilion Bird Gate and its bridge, the palace street, the Tongtai Temple with its nine storeys, the iron mint, the grain canal, the quay of the envoys, the lanes of the scholars and the villages south of the river. The old middle stands where the first version by Antigravity put it; everything that is drawn there is new, and fifteen quarters have been built round it.

**The year is one number** in `year.js`. It was 450 before the quarters were added. Write 450 there and the title and the notes on the houses go back; the Tongtai Temple (founded 527), the National Gate (508) and the iron coins (523) would then be too early and have to be left out by hand.

A page of its own for computers. A phone gets smaller pictures by itself (`?quality=light` forces that). `?all` draws also what walls hide.

## What is in it

| | before | now |
|---|---|---|
| edge to edge | 120 x 124 m | 235 x 232 m |
| rooms, all furnished and open | 53 | 159 |
| buildings | 48 | 138 |
| people in the living city | 420 | 640 |
| heaviest view found, all passes | | 4.9 million triangles, 560 calls |
| usual view | | 2.2 to 3.0 million triangles |

Seen from 24 spots in four directions each, in the living city (`daily-life/cities/six`), counted without a graphics card. No real graphics card has shown it yet.

Every building can be entered; the gate, both gate towers, the pagoda, the market tower and the terraces of the temple can be climbed. Day, evening and night, with light that was worked out beforehand for every corner. Sound made in the page.

## The quarters, and the one sentence that is true of no other

| file in `districts/` | quarter | how you know where you are |
|---|---|---|
| `palace.js` | Palace street, Secretariat, music bureau | the court of grey stone with two carved towers and two boxes for letters to the emperor |
| `temple.js` | Tongtai Temple | red walls in water, nine storeys, a crowd round a high seat, four dragons without eyes |
| `mint.js` | Foundry town and iron mint | black slag, towers of fire, a wheel in the water that works the bellows |
| `paper.js` | Paper makers | hundreds of white sheets on slanting boards |
| `canal.js` | Grain canal (Yundu) | straight water, long granaries on posts, chaff on the ground |
| `clams.js` | Shell shore | one walk of boards over white heaps of shells |
| `brook.js` | The brook Qingxi | no street at all, a path of gravel along winding water |
| `envoys.js` | Quay of the envoys | raked sand, high masts, five houses in five ways of building |
| `dyers.js` | Dyers | ground in three colours, cloth ten feet overhead |
| `cattle.js` | Cattle landing | beasts are what one walks round |
| `wuyi.js` | Lane of the black coats | nothing but high white walls and a strip of sky |
| `changgan.js` | Changgan | the lane that climbs five terraces to a brick stupa |
| `southgate.js` | Imperial road and National Gate | so wide that nobody calls across it |
| `fields.js` | Rice outside | dikes one foot wide, ripe on one side and under water on the other |
| `tomb.js` | Spirit road | grass, silence, winged beasts of stone |
| `lanes.js` | the old lanes | scholars: moss and big writing hung across; school: ginkgo leaves and wet silk; north lane: straw-topped wall and grain mats; west of the market: brick under red creeper; palace road: ochre wall behind willows |

All 30 streets in `daily-life/cities/six/streets.json` were photographed and put in mixed order without names; five of the old lanes looked alike and were made again. How to do that: `../chunqiu/STREETS.md`.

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
| `districts/` | the fifteen quarters, one file each |
| `year.js` | the year |
| `far.js`, `sight.js` | plainer shapes far away, and leaving out what walls hide |
| `dragon.js` | the four painted dragons |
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
sh tools/bake.sh            # the light, after any change of geometry (RAYS=72: about a quarter of an hour on 4 cores), then build.sh again
```

Checks, each put into one file with `esbuild tools/NAME.js --bundle --platform=node --format=esm --outfile=/tmp/NAME.mjs`:

```sh
node /tmp/ways.mjs ways.js  # finds the ways of the walkers again after something was moved
node /tmp/walktest.mjs      # walks from the bridge through the whole city; names every room it cannot reach and everyone who walks into something
node /tmp/roads-test.mjs    # can a cart pass wherever a road for carts is drawn?
node /tmp/inside-test.mjs   # what of other pieces pokes into a room (a tree, a wall, a rock). A few single leaves are left
```

The other tools (`surfaces`, `paint`, `leaves`, `skies`, `unpack`, `move`, `dress`, `beasts`, `skins`, `face`) made the pictures and the people. Each says at its top how it is run.

## Sources

**What was read for the quarters**

- [Excavations of the imperial road and the National Gate](https://news.ifeng.com/c/8XUehic8JvU): road 26 m with ditches, gate 33 x 17 m with a moat; [the palace city](https://repository.nabunken.go.jp/dspace/bitstream/11177/1002/1/BB04047812_327_335.pdf): roads of 23.3 and 20 m, moat and bridge, eave tiles.
- [Tongtai Temple](https://www.aisixiang.com/data/103341.html): founded 527, nine-storey pagoda, halls, terraces, the assembly of 529, the fire of 546.
- [The plan of Jiankang](https://journals.open.tudelft.nl/iphs/article/download/7649/6009), [the same in Chinese](https://bp.ntu.edu.tw/001/Upload/1352/ckfile/c7901b9c-2e93-4606-99a3-490393acf067.pdf), [finds of 2025](https://www.yzwb.net/news/jiangsu/nanjing/202511/t20251117_290059.html), [an overview](https://m.thepaper.cn/newsDetail_forward_1796021), [Jiankang](https://en.wikipedia.org/wiki/Jiankang), [Zhang Sengyou](https://en.wikipedia.org/wiki/Zhang_Sengyou).
- **From memory, not checked**: the stone towers of 508, the letter boxes, the thirteen-bay Taiji hall, 24 floating bridges, 56 gates in the bamboo fence, the silver-white paper of Zhang Yong, Xiao Tong's library, the envoys painted by Xiao Yi, the convicts of the foundry, the stupa of Changgan, the water bellows of Du Shi, coin strings of 70 to 90 for a hundred, Zuo Si's pagoda trees along the palace road, the Thousand Characters written in one night, Zu Gengzhi and his father's calendar.
- **Guesses**: which craft stood in which house, the names of the small people, the row of trades along the lanes.

**What everything is made from**

- Surfaces, leaves and skies from Poly Haven scans (CC0); roof tile, brick, rammed earth, cloth, bamboo and lamellar are drawn by `tools/surfaces.py`.
- Bodies, faces, animals and recorded movements: Microsoft Rocketbox (MIT, `LICENSE-Rocketbox.md`). Clothes, hair, hats and what people hold are our own.
- Paintings and writing are drawn by `tools/paint.py`; the letters are Yuji Boku, LXGW WenKai TC and Long Cang (all SIL Open Font License).
