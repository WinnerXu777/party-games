# The larger Chang'an of about 750: streets, sources, guesses

The first city was the avenue with the great hall, the pagoda garden, one market and the gate on the canal. Since round eleven it is about four times as large: 330 by 295 metres, 307 places for the townspeople, 16 roads. The plan follows the order of the real city, pressed together: the avenue in the middle, the East Market's streets in the east, the Sogdians near the West Market in the west, inns and singers near the palace side, mansions and temples in the quiet wards, polo and kilns at the edge, and outside the southern gate the willow road, fields, the timber pool and the Winding River lake.

| street or place | part of the code | what belongs only to it |
| --- | --- | --- |
| Iron and scales street of the East Market | `rowsS`, `rowsN` in `wards-east.js` | covered gutters on both sides, blades and saddles, a tree of lamps in the middle |
| Market office | `office` | the flag tower with the drum that opens the market, a notice board, the cookshops under one striped awning |
| Live animals | `livestock` | pens, felt tents, kneeling camels, sheep |
| The Persian inn | `persian` | a gallery of two storeys around a yard full of bales |
| Dyers' canal | `dyers*`, `weavers*` in `wards-west.js` | vats and blue, red and purple cloth on one bank, looms on the other, stones where cloth is beaten |
| Sogdian street | `sogd*`, `fireTemple`, `sabao` | green posts, bread ovens, the wine house with a gallery, the fire temple, the vine arbour, the office of the Sogdian headman |
| Inn street | `inns*` in `wards-north.js` | paved, lanterns on lines across it, the great hall at its end |
| Lanes of the singers | `alleys*` | narrow and bent, white walls with blossom over them, courts with peonies |
| Street of the mansions | `mansion*` | long white walls, old trees, a gate of two black-capped posts, racks of halberds |
| Canal behind the walls | `canalN`, `canalNN` | water between two garden walls |
| Daoist temple | `dao*` | old pines, cranes, the great bell, the alchemist's furnace |
| Academy | `academy*` | the pillar with the Classic of Filial Piety, rooms for students in rows |
| Polo ground | `polo` | one field along the wall, goal boards, a stand, two sides in red and blue |
| Lane of the poor | `poor*` | rammed earth and thatch, a well, the shrine of the earth god |
| Theatre ground | `theatre` | a stage with a striped cloth, mats, the mast of the pole climbers, booths under sails |
| The kilns | `kilns*` | round kilns that smoke, rows of clay camels drying |
| The road south | `road` in `wards-south.js` | four rows of willows, milestones, a pavilion for farewells |
| The camel inn | `inn*` | a wall without windows, a yard with troughs, tents |
| Village and fields | `farm`, `fields*` | thatch, straw stacks, wheat to the waist, a chain pump |
| Timber pool | `timber*`, `charcoal` | rafts, stacks of logs, saw pits, black heaps that smoke |
| Winding River lake | `lake*` | a crooked red bridge to a pavilion in the water, the tower of the purple clouds, tents made of skirts, the apricot garden |

## What was read

- Wards, walls, markets and streets: Su Bai, 隋唐长安城和洛阳城 (1978). Digs in the [West Market](https://c.m.163.com/news/a/IOQUL8RP0538JUFG.html) and in the [Buzheng ward](https://m.huanqiu.com/article/4QrTQ3yttR3).
- 長安志, chapter 8: the singers' ward 平康坊, the inns of 崇仁坊, the 220 trades of the East Market, the temples. 唐會要, chapter 87: water led to a pool at the West Market for timber.
- [The drum at noon and the gong before sunset](https://www.thepaper.cn/newsDetail_forward_3676585) for the markets. So the stalls are busy from noon on and the streets are empty after the evening drums.
- Polo: goal boards with a hole, two colours, tied tails (articles on cssn.cn). Buildings in the paintings of Dunhuang: Liang Sicheng's essay.
- Animals: `experiments/world-data/animals/README.md` on branch `ag/world-animals`. Yes: camels, riders, women on horses too, donkeys, ox carriages, sheep.

## What is from memory and not looked up again

The stone pillar of the Classic of Filial Piety (745), the bell of the Jinglong temple (711), yellow robes of Daoists, black-capped gate posts, felt tents in the town, tea shops since Kaiyuan, tents made of skirts at the lake, the apricot feast, the tower of the purple clouds, the willows at the Ba bridge, the old charcoal seller (the poem is of about 800).

## What is a guess

All shop names that are not in the sources, which trade had which house, every named person, the stage with a roof, kilns inside the wall (they stood in and near the city, not at this corner), the place of each temple inside its ward. The Daoist temple is shown as a convent of women. Distances are about a tenth of the real ones, and the lake stood in the corner of the city, not before its gate.

## Checks

- Reach and roads: every one of the 307 places can be reached on foot, and the 16 roads are free for carts and droves.
- `../daily-life/cities/tang/streets.json` lists the streets for the picture test of `daily-life/lab/streets.mjs`. All were compared by eye without their names, both ends and the middle.
- Drawing: the plain forms of all pieces lie in one store for each material (`together` in `quarter.js`), so a view costs 300 to 600 calls instead of up to 3,200. Heaviest view (before the south gate): 5.2 million triangles.

Shadows are renewed one light in a picture (`renew` in `look.js`), and the lanterns only ask walls, posts and things of stone and wood for shadows (`LIT` in `quarter.js`). Before, 30 m along the avenue had 11 pictures of up to 28.6 million triangles; now the heaviest has 7.4, by day and by night.
