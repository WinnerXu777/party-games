# The larger Nanjing of 1430: streets, sources, guesses

The first city was the avenue, the temple, a garden and a school between the river and the wall. Since round eleven it is four times as large. The plan follows the real order of the southern half of the capital, pressed together: the Gate of Gathered Treasure and the Qinhuai in the south, Sanshan Street with its booksellers inside the gate, the mosque beside it, weavers in the west, the drill ground and open gardens towards the edges, the shipyard by the water in the west, the market of the travelling merchants outside the gate.

| street or place | part of the code | what belongs only to it |
| --- | --- | --- |
| Umbrella lane, lantern lane | `umbrella` in `wards/west.js` | two arms wide, upper floors lean out; open umbrellas overhead, then lanterns; a court with a well at the bend |
| Dyers' canal | `dyers` | water with washing steps, frames of blue cloth five metres high |
| Weavers' lanes | `weavers` | long brick halls with a small tower for the draw loom, a warp stretched in the lane, mulberries |
| Street of the mosque | `mosque` | one long wall with a gate of glazed brick, an eight-cornered tower, mutton kitchen, carpets and fur hats |
| Steps to the Drum Tower | `drumhill` | the street is a stair |
| Granary by the basin | `granary` | white stores without windows, round bins of matting, a basin for grain boats |
| Archery ground | `archery` | a green field along the wall with targets and the bow maker |
| The marquis' lane | `marquis` | walls without doors, one great gate with stone lions |
| Smiths' street | `smiths` | black ground, open sheds, bells and anchors |
| Book market on Sanshan Street | `sanshan` | one long arcade of shops, the three-storey wine house, a stage |
| Vegetable gardens | `gardens` | cottages, beds of cabbage and leek, rice, a duck pond; no houses in rows |
| Shipyard | `shipyard` in `wards/south.js` | a ship on the blocks in its dock, rope walk, timber |
| Plank lane | `riverside` | houses on posts over the river, nets, the ferry |
| South market | `southmarket` | an open field with pens, bamboo standing upright, the merchants' inn |
| Street under the wall, west and east | `wards/old.js` | west: inn, kitchens, porters, mat stalls at the foot of the wall. East: families of scholars, a round garden gate, old trees and ivy |
| South bank, upstream and downstream | `wards/old.js` | upstream: cooper, salt store, boatmen's wine shop. Downstream: tea with galleries, music, peach trees, one old thatched house |

## What was read

- The plan of the city, its trades by ward and the official shops built under Hongwu: [Delft paper on Ming Nanjing](https://journals.open.tudelft.nl/iphs/article/download/7649/6009), [the old names of the wards](https://m.sohu.com/a/1058803581_120271802/).
- The [sixteen wine houses](https://www.yzwb.net/news/wsj/202311/t20231116_193497.html) that Hongwu had built, among them the one in the southern market (南市樓) and the one for guests (來賓樓).
- The painting [Prosperity of the Southern Capital](https://www.yzwb.net/news/wy/202610/t20261002_399184.html) (南都繁會圖): signs on boards and flags, mat awnings, a stage in the street, people on horses and oxen with carts. It was painted later than 1430.
- [Drum Tower of 1382](https://en.wikipedia.org/wiki/Drum_Tower_of_Nanjing), [Jinjue Mosque](https://en.wikipedia.org/wiki/Jinjue_Mosque) (founded 1388, repaired by imperial order in 1430), [Longjiang shipyard](https://m.thepaper.cn/newsDetail_forward_30904393), [the draw loom of cloud brocade](https://www.ihchina.cn/project_details/14276.html).
- Animals: `experiments/world-data/animals/README.md` on branch `ag/world-animals`. Yes: riders, water buffaloes, heavy ox carts, ducks and geese, pigs, few donkeys. No: camels, ox carriages, chariots.

## What is a guess

How high the wine houses were (three storeys here); the hill under the Drum Tower is steeper and nearer than it was; whether houses already stood on posts over the Qinhuai in 1430 (certain only for the later Ming); which trade had which house; the painter's garden, the poet, the cooper and every other named person. Distances are about a fifth of the real ones.

## Checks

- `node tools/reach.mjs` (seconds): every room, upper floor, place of work and button can be reached on foot. What it still names are the upper floors of the pagoda, which the half-metre net of the townspeople does not climb; a visitor can (`tools/walk-test.mjs`).
- `../daily-life/cities/ming/streets.json` lists the 22 streets for the picture test of `daily-life/lab/streets.mjs`.
- `../daily-life/tools/roads.js ming`: the six roads of carts and riders are free.

- Drawing: the squares lie in one store for each material (`finish` in `look.js`): the street of the mosque costs 367 calls and 4.0 million triangles (before: 1,686 and 5.7), with the same picture. Water that nobody sees gets no mirror.

## Lights at night

`wards/lights.js`: every street has lights of its own. Yellow paper lanterns at the weavers', palace lanterns along the walls of the mosque and the marquis, white ones at the dyers' and the quiet houses, red on the pleasure side of the south bank, baskets of burning pine where people work, bamboo poles by the river, stone lanterns on the steps.

Squares and trees that the city wall hides from the visitor are not drawn (`walled` in `look.js`); the three arches of the town gate and the water gate count as open.

Two pairs looked too alike and were parted: the quiet lane below the wall is brick, with washing lines and vegetable beds, while the food street keeps its slabs; Lantern Lane is laid with river pebbles between rows of brick, while Umbrella Lane keeps its slabs. The pebble picture is our own (`tools/pebbles.py`).
