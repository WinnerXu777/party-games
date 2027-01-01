# How to add a street

The town grew from 76 rooms to 236 in this way. Everything a street needs is in one file of `districts/`; nothing else has to be changed. The same order of work fits every other city.

## Before you build

1. **Look for a real source** for the street: what was made there, who lived there, which animals. Write it at the head of the file, with what is only a guess. The sources of this town are below.
2. **Use only pieces of this dynasty.** `rooms.js` has the furnished rooms (`home`, `weave`, `bronze`, `tavern` ...), `works.js` and `things.js` the kilns, stalls, pens, boats and tools. A new piece belongs to this city only.
3. **Every building opens.** `row` and `H` make the door, the rooms and the furniture together, so there is no closed box to put down by mistake.

## A street

```js
district('The farmers’ lane', [-116, -14, -67, 30], () => {            // name, and the rectangle it lies in
  road([-89.6, -14, -84.4, 32]);                                        // beaten earth: x0, y0, x1, y1
  row({ id: 'farmW', x: -93.8, from: -12.6, look: 'east', list: [       // a row of houses along x, looking east
    ['The ox driver’s house', 'home grain'],                            // name, rooms from left to right
    ['The rake maker’s house', 'boat home', { skin: 'bamboo' }] ] });
  piece('pigyard', -103, 6, 7, () => { K.pen(-102.8, 6.2, 0, 6.6, 5.4, 'pig', 6); });
  trees('mulberry', [[-99, 20.6]]);
  herd(['hen', -98.6, 17.6, 6, 1.8]);                                   // kind, x, y, how many, how far they stray
  open(['square', 'the farmers’ lane', -87, 0, { wide: 3 }]);           // where living people meet, trade, sit
  PLACES.push({ name: 'Farmers’ lane', at: [-87, -11, 0], yaw: 0, pitch: .02, hint: '...' });
});
```

Also there: `water`, `bridge`, `bank`, `boatgate`, `gateway`, `rampartLine`, `ricefields`, `orchard`, `H` for a single house, `STANDS` for somebody who keeps a post. Living people find their homes and work from the rooms by themselves (`daily-life/cities/chunqiu/places.js`). A new kind of room needs one line there, too. Ways for ox carts are in `CARTS` in `plan.js`.

**Import a new file last in `city.js`.** Chance numbers count on from the piece before; so the streets that stand already stay as they are, and so does their light.

## No two streets alike

Caleb asked for this in every city. The first version of this town failed: seen without names, the farmers' and the weavers' lane were the same street, and so were the bronze casters' and the potters'. Each had good houses, but every row was one straight unbroken line of long roofs of the same height, with the same jars and torches before it.

**Look.** Write the middle line of every street into `streets.json` of the city, and photograph all of them from eye height, from the beginning, the middle and back from the end:

```sh
node lab/streets.mjs SITE cities/chunqiu/streets.json OUT          # in daily-life; about 15 s a street without a graphics card. A name behind it: only that street
```

`blind-N.jpg` shows one street in a row, without names and in mixed order. Say which is which before you open `names.txt`. A street fails if

1. you take it for another one, or can only tell by a small thing;
2. the same house, or the same row of props, stands twice in one picture;
3. the line of the eaves runs on unbroken over more than three houses;
4. nothing stands at the end of the view.

**Before building, write one sentence for each street that is true of no other**, as you would tell a friend the way: "the crooked one with the pig pens, where you see the drum tower". If you cannot, two streets have the same plan. What makes the difference, the strongest first:

| | what can differ |
|---|---|
| the sides | houses on both sides; houses and water; houses and a wall; fences with yards behind; open sheds; one side empty |
| the line | straight, bent, a crossing, a small square in the middle, wide and narrow |
| the houses | gable or long side to the street, one long house or many small ones, on the ground or on piles, one or two floors, gaps and yards between |
| the work | what the street makes stands in it: vats and wet cloth, slag and charcoal, pots drying on boards. Not jars everywhere |
| the end | a gate, a tower, a big tree, a hall, a bridge. Each only once in the city |
| the ground | beaten earth, mud with ruts, planks, gravel, grass, all as the period had it |
| light and people | torches only where there is a reason; another trade, other animals |

**How this town was put right**, with the same number of triangles as before (it lost 15 rooms and gained open yards):

- `row()` no longer makes houses of one height. Each takes its own length, height, straw (`STRAW`: fresh, dry, grey, smoked, mossy) and wall (`WALL`: clay, white, red, grey, dark), steps back or forward, and may turn its gable to the street (`end: true`: the door is in the gable. The first room then needs a free west wall, and a depth of 4.2 m if a second room follows; `home`, `weave`, `ore`, `polish`, `jade` work, `healer`, `chamber`, `arms`, `mould` do not).
- `lane(width, [x, y], …)` draws a bent way and `mud(…)` makes the ground wet and rutted. The farmers' lane bends, so its end is hidden and the drum tower stands in the first view.
- Every lane has one large thing that belongs to its work and stands nowhere else: ricks and pens; dye vats under hanging cloth and the king's weaving hall; the casting shed open to the street with the bell pit; bamboo gardens and fences; kilns on one side only; the moat wall with drying clothes.
- Single houses with open ground between them do more than any new detail. A bank with seven different houses, a smoke shed and overturned boats is not mistaken for the shop street across the water.

The test is quick and it is honest: after the change all 17 streets could be named from the mixed sheets by the one who built them.

**Then it failed again, next to the other eight cities.** Somebody who had not built them took five of them for one street: a pale road, thatch on one side, a canal on the other. Houses of different height do not help when the ground, the edge and the far end are the same. So `districts/faces.js` gives ten streets a ground, an edge and a landmark of their own, without moving a house:

| street | ground | edge | seen from far |
|---|---|---|---|
| the great street by the market | straw and chaff | carts at the rail for oxen, mats of grain | the black pillar with a bird, 11 m |
| the great street by the shops | river pebbles | a gallery of red posts at the water, awnings | the banner of the wine house, 11 m |
| the north bank | split logs over wet earth | nets on poles | three lift nets over the canal |
| the lord's street | white shells | a washed wall with tiles, a red wall with straw, a red rail | the gate with red pillars, the great drum on its post |
| the potters' quay | broken pots trodden into clay | walls of finished jars | the hill of spoilt pots |
| the potters' lane | red clay | stakes with pots turned over on them | the kilns |
| the lane of lacquer and jade | moss and flat stones | frames with red and black boards | mats on bamboo over the lane |
| the smiths' quay | black cinders | heaps of green ore and charcoal | the hoist, 7 m |
| the bronze lane | grey ash and broken moulds | a wall of whole logs | the bell over its pit |
| the lane by the moat | grass with two ruts | the moat | the gate of the small city |

`own('pebble', [x0, y0, x1, y1])` lays such a ground. The kinds are `GROUNDS` in `plan.js`; how each looks is `ownGround` in `look.js`. Stones and stalks are worked out in the shader, so a ground costs no triangle and no picture to download. Between two kinds a strip of plain earth stays free.

Colour alone, or other goods before the same row of houses, is not enough. And it has to be right for the period: a difference that has no source is marked as a guess.

## Then

| step | command | time on 4 cores |
|---|---|---|
| walk everywhere: rooms, doors, chests, cart ways | `node tools/reach.mjs` | 10 s |
| light of the new street only | `node tools/dump.mjs t.bin l.txt && g++ -O3 -march=native -fopenmp tools/light.cpp -o bake && mkdir -p raw && ./bake t.bin l.txt raw x0 y0 x1 y1` | 30 s (whole town 5 min) |
| put its tiles in place | `python3 tools/pack.py raw/light.bin raw/light.json light` | 5 s |
| the living city | `daily-life/cities/chunqiu/build.mjs` | 5 s |
| look at it by day, in the evening and at night | | |

Take the light rectangle about 8 m wider than the street, because new roofs also shade what stands next to them. Only the light inside the rectangle is changed.

## What one street costs

| street | houses' doors | rooms | lines | triangles, big + small | light |
|---|---|---|---|---|---|
| The farmers' lane | 8 | 15 | 18 | 106,000 + 205,000 | 1.8 MB |
| The weavers' lane | 12 | 24 | 20 | 142,000 + 304,000 | 2.3 MB |
| The bronze lane | 10 | 15 | 22 | 115,000 + 245,000 | 2.3 MB |
| The potters' quarter | 8 | 16 | 30 | 110,000 + 257,000 | 1.6 MB |
| The avenue and the shops | 12 | 22 | 20 | 142,000 + 325,000 | 2.1 MB |
| The ship palace | 5 | 10 | 16 | 126,000 + 169,000 | 1.8 MB |

Light is the share of the 42 MB by ground area. Small things (pots, tools, baskets) are drawn only within 24 m, so a street that is far away costs only its big shapes, and only while it is in view.

**How a far street stays cheap.** The big shapes of all houses are joined into tiles of 32 m, and all tiles of one stuff lie in one `BatchedMesh` (`lot()` in `page.js`), so the graphics card gets one call for each stuff, whatever is in view. From 36 m on a tile is drawn with fewer points, from 80 m on with still fewer (`far.js`). Doors are batched too (`hung()`). The water mirrors only what is within 80 m, and none beyond 55 m. A coarse light of the whole town comes first (0.7 MB), then the fine light in 25 tiles, the nearest first (`look.js`, `loadLight`).

| the whole city with people, at 1.6 m above the ground, measured without a graphics card | before | after |
|---|---|---|
| ground to walk on, rooms included | 6,600 m² | 27,800 m² |
| rooms / doors | 76 / 43 | 236 / 134 |
| people | 380 | 860 |
| triangles in one picture, all passes: middle / most | not counted this way | 3.5 / 5.4 million |
| drawing calls, all passes: middle / most | not counted this way | 250 / 368 |
| work for the people in one picture | 0.9 ms | 3.2 ms |
| start | 5 s | 14 s |
| memory of the page | 0.6 GB | 1.0 GB |
| download, all of it | 77 MB | 124 MB |

The triangles and calls were counted again on 1 January at the door of the graphics card, as `daily-life/speed-city.js` does, from 24 places in four directions. Before tiles and doors were batched it was up to 6.5 million triangles and 2,100 calls.

For comparison: Song drew 9.24 million triangles with 964 calls in a full street by day, and Caleb's RTX 4060 made 76 pictures a second of it. **No real graphics card has shown this town yet**, so the speed here is an estimate.

## The other cities, for what comes next

| city | started by | edge to edge | open ground | rooms | people |
|---|---|---|---|---|---|
| Chunqiu, before | Antigravity | 107 x 115 m | 7,000 m² | 76 | 380 |
| Qin | Antigravity | 114 x 117 m | 9,200 m² | 58 | 440 |
| Six Dynasties | Antigravity | 120 x 124 m | 10,400 m² | 53 | 420 |
| Han | Claude | 132 x 185 m | 16,800 m² | 69 | 460 |
| Song | Claude | 150 x 207 m | 23,900 m², rooms included | 103 | 560 |
| Tang | Claude | 216 x 197 m | 32,600 m² | 92 | 480 |
| Shang | Claude | 236 x 262 m | 43,400 m² | 122 | 460 |
| Ming | Claude | 150 x 230 m of town in fields | not measured | 111 | 500 |
| 1910, ten quarters | Claude | not measured | not measured | 1,648 | up to 360 in each |
| **Chunqiu, now** | | **232 x 198 m** | **27,800 m², rooms included** | **236** | **860** |
| **Qin, now** | | **238 x 224 m** | not measured | **149** | **680** |
| **Six Dynasties, now** | | **235 x 232 m** | not measured | **159** | **640** |

Claude built the three of Antigravity again on 31 December, on the old plan, and made all three bigger on 31 December and 1 January. The ways of adding a street differ a little: in Qin and the Six Dynasties a street is a file in `districts/` made of `piece` and `site`, see the README of each.

## Sources of this town

- **The plan.** Yuejue shu, scroll 2 ([text](https://m.gushiwen.cn/guwen/bookv_236d6791b343.aspx)), on the capital of Wu: a small city inside a great one, land gates and water gates, a great road with a waterway beside it, and named places: the king's hen yard (雞陂墟), the ox yard with sheep, pigs and hens (牛宮), the ice house (冰室), the ship palace (船宮). The outer wall is open in the north-west, as told of Fan Li's city for Yue in Wuyue Chunqiu ([quoted here](https://www.aisixiang.com/data/171652.html)). This town is no copy of one place: it puts both together, much smaller.
- **Walls and moats.** [Yancheng near Changzhou](https://www.chinanews.com.cn/cul/news/2010/04-18/2233006.shtml): three walls with moats, dugout boats up to 11 m. [Shaoxing](https://www.news.cn/politics/20260513/4575ab797ef6464b9745640e530f89f9/c.html): houses on foundations of logs, a wall of stacked logs and beaten earth. [Mudu near Suzhou](https://epaper.gmw.cn/gmrb/html/2011-01/12/nw.D110000gmrb_20110112_5-09.htm?div=-1): water gates, channels and workshops within the walls.
- **Animals.** `experiments/world-data/animals` on branch `ag/world-animals`: oxen and water buffaloes, black pigs, hens, dogs, goats, ducks and geese; horses only before war chariots; no donkeys, no camels, nobody rides.
- **The ten streets with their own ground.** Logs laid crosswise under houses on black silt: [Shaoxing](https://www.news.cn/ci/20240725/3bf993868d884ea2a80d66b839d7181d/c.html) and [Baicaoyuan](https://hznews.hangzhou.com.cn/wenti/content/2025-03/17/content_8895271.htm). The pillar with a bird is on the bronze house from a Yue grave in Shaoxing. **From memory, not looked up again:** the path of shells at the palace of Chu at Longwan, the drum on a post of Marquis Yi of Zeng (433 BCE), the waste heaps at the kilns of Fusheng, the high wine banner in Han Feizi, lift nets in Zhuangzi. **Guesses:** that these grounds lay in these streets, the log road, the gallery, the hoist, the mats over the lacquer lane.
- **Guesses:** which craft stood in which street, how the market was laid out, the drum tower at its gate, the names of the houses. The market told of in Yuejue shu was made later, by Lord Chunshen.
