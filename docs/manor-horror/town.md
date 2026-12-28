# The town around the manor 县城

**Since 28 December 2026:** houses and streets are made by three.js code instead of Blender (Winner). A first Canal Street stands: [town-threejs.md](town-threejs.md).

**Status, 27 December 2026: decided, nothing is modelled yet.** Caleb: *"The manor we already have should be part of the town, and the town can be much larger with more things, or even a city."* Caleb then left the open questions to this thread, without asking Winner first. The answers are under [Decided](#decided). This replaces the first version of this page (one small street, loaded instead of the manor), and two lines of "New places" in `small-plots.md` (`claude/project-thread-3jqf7m`): that a night loads one place, and that the town comes last.

![The whole town](pictures/city-map.png)

## In short

- **A small walled city, about 230 × 200 m, with nine quarters.** The manor is quarter 1 and stays exactly where it is.
- **A city night opens the manor and two other quarters,** drawn anew each time. With eight others that makes 28 different towns. Nights in the manor alone stay as they are.
- **The gates between the quarters are locked at night.** Old Chinese cities did lock their street gates after dark, and it is what makes this possible on a phone: a gate opens when the next quarter has loaded.
- **Every quarter has its own fear and its own colour,** so that nobody mistakes one for another in the dark.
- **Way out:** the nearest of three city gates, a little over a minute away at most.

## The nine quarters

| | Quarter | Size | What is there | Its own fear |
| --- | --- | --- | --- | --- |
| 1 | **The manor** 子夜深宅 | 90 × 45 m | everything modelled so far | |
| 2 | **Canal Street** 河街 | 47 × 40 m | inn, pawnshop, watchtower, dye house, paper shop. [Map](pictures/canal-map.png) | your friend's lantern is across the water, and you cannot get there quickly |
| 3 | **Market** 集市 | 56 × 39 m | rows of empty stalls, tea house, a small puppet stage | it is laid out for tomorrow, and somebody has already bought something |
| 4 | **Temple of the City God** 城隍庙 | 57 × 56 m | forecourt with incense burner, hall of ten judges, bell | the judges look at whoever comes in. City Gods keep the book of the dead |
| 5 | **Court** 县衙 | 74 × 48 m | the drum of complaint, courtroom, jail | your name is called, and somebody answers |
| 6 | **Exam ground** 考棚 | 58 × 48 m | rows of tiny open cells, a lookout, the paper store | all cells are alike, and one is not empty. No exams since 1905 |
| 7 | **Harbour** 码头 | 58 × 49 m | basin, grain warehouse, boats side by side | you walk from boat to boat, and one is lower in the water |
| 8 | **Back lanes** 陋巷 | 56 × 48 m | a maze of poor houses, a shared well, a noodle kitchen | the lane was longer the first time |
| 9 | **Graveyard** 坟地 | 32 × 36 m | outside the east gate: mounds, one rich tomb, the keeper's hut | one grave has no name, and somebody sweeps it |

The fears are ideas. A quarter needs about three rooms to walk into and one outdoor part; the first of them, Canal Street, has five rooms because it lies in front of the manor's gate.

## How the manor and the town join

- **The manor's axes are the town's axes.** x east, y north, zero in the middle of the courtyard. Nothing in the manor moves. The main gate at (0, -11.2) opens onto Main Street, and an alley leads straight on to the canal.
- **The gate still has to be built from outside:** its front, the manor's street wall and the roofs above it. From the street one sees only these.
- **What is far away is a picture.** Behind roofs and walls the phone draws a flat skyline, not the next quarter.
- **You see friends in other quarters** as the glow of a lantern over the roofs, as planned in [connected-manor.md](connected-manor.md).

## Why a phone can carry this

**Changed on 27 December: the city is made for a computer first** (Caleb), very realistic, and the phone gets a lighter copy of the same pieces. The numbers here are therefore the limits of the copy, not of the city: [town-pieces.md](town-pieces.md#made-for-a-computer-the-phone-gets-a-copy).

Checked on 27 December against the newest game (`claude/project-thread-hbl56k`, 7889674), on a simulated phone with `tools/toomany-memory.js` and a private copy of the loader. **Not on a real phone.**

| All rooms of the manor loaded | Today | With far rooms thrown out |
| --- | --- | --- |
| Shapes and light kept in ordinary memory | 177 MB | **100 MB** |
| On the graphics chip, seen from the courtyard | 211 MB (target 200) | the same |

- **Rooms can go and come back.** Twelve rooms were thrown out and read again from the phone's own store: all twelve came back byte for byte the same. Unpacking took at most half a second for the largest one, the grotto. How long the whole way takes on a real phone is not known; on the test computer it was 3 to 5 seconds, because it draws without a graphics chip.
- **What a quarter costs:** the grotto for phones takes 17 MB in ordinary memory. Two quarters of that size are 34 MB, less than half of what throwing out the far rooms saves. So a city night can need **less** than the manor does today.

What the loader (`live/live.js`, `src/yard.js`) needs for it:

| | Today | For the city |
| --- | --- | --- |
| 1 | a far room leaves the graphics chip, but its shapes stay in memory for ever | they go too when it is two gates away, and come back while the gate before it opens |
| 2 | **the courtyard never goes.** 43 MB in memory, and about as much on the chip | it can go like every other room when nobody stands in the manor |
| 3 | `NEAR` has no limit to the south and west. For the garden, x < 44 holds everywhere in Canal Street | every rule gets four sides |
| 4 | the number of picture layers is fixed at the start, and a layer never leaves the chip (148 MB of textures) | places are kept free for the two quarters of the night, at most 8 new layers for each. A quarter uses the scans of the manor first |

- **The aim for one quarter on a phone:** 300,000 triangles and 12 MB to download, like the Rockery Grotto for phones.
- **Only the quarters of tonight are downloaded.**
- The cellar is parked at y 65 to 71, north of the city wall, and can stay there.

A night takes 12 to 14 minutes of searching, and errands lie at most 25 seconds apart, about 50 m. So a task stays within one quarter in each watch, and moves on with the bell: that is how the town opens up without making the night longer.

**The test in grey blocks is built** (`round-eleven-city-test`, 7b2e0b6, `experiments/manor-stage-3d/city-test/`). On a simulated phone, 27 December, with all 14 parts of the manor loaded:

| | Everything there, in the courtyard | In Canal Street, the manor thrown out |
| --- | --- | --- |
| Ordinary memory (all arrays) | 140 MB | **13 MB** |
| Graphics chip | 165 to 171 MB | **112 MB** |

- Out and back twice: every part of the manor came back byte for byte the same. The courtyard and the garden were back in 2.4 seconds, before the gate they lie behind, and the other rooms one after the other.
- Canal Street is as heavy as the finished one may be, 294,000 triangles and 7 MB, and is made from numbers in a tenth of a second. The shade of the moon is worked out on the phone.
- **A finding for the gate:** the manor's red gate has a garden in front of it and no wall. The street wall and the gatehouse therefore stand 6 m in front of it, at y -18.
- **Walked by Caleb on an iPhone** (iOS 18.7), 27 December: the page was not closed, and the manor went and came back. The courtyard was back in 1.0 second and everything in 1.9.
- Pictures a second there, usual and worst: Main Street 30 and 29, Canal Street 29 and 27, manor 28 and 13, north alley 27 and 10. The two dips came from unpacking a room in the middle of a picture. Unpacking now runs beside the drawing (fixed, not yet walked again). Why it stays at 30 is not known; the phone's Low Power Mode would do that.
- Not tested: the download of a quarter.

## What keeps the work small

- **One set of pieces for the whole city, each modelled once** (Caleb's decision): walls, roofs, doors, paving, street walls, gates, quay. A house is a list of pieces. There are rich and poor, older and newer versions of them, so that the city does not look monotonous. The pieces are neutral, and what is frightening lies on top in layers of its own, because Caleb wants other games in this city later. Sizes, list and rules: [town-pieces.md](town-pieces.md).
- **Used again from the manor:** trees, stools, square tables, hanging lanterns, jars, benches, candles, paper windows, and the scans for stone, tile, plaster, timber and linen.
- **It must not look like the manor.** The manor is rich: red lacquer, gold, silk. The city is timber, plaster, brick and black tile, from well kept near the manor to falling apart in the back lanes. Red lacquer and gold stay with the manor. Each quarter adds one colour: indigo in Canal Street, dull red in the temple, straw in the harbour, white paper in the graveyard.
- **Floors are level** except bridges, quays and a few steps.

## In which order

1. **Reference pictures** by Antigravity, 78 in eight batches: [antigravity-task-list-seven.md](antigravity-task-list-seven.md). The first ten are there and accepted: [review-of-antigravity-round-seven.md](review-of-antigravity-round-seven.md). The first batch is the set of pieces.
2. **A test in grey blocks,** on a branch of its own with a copy of the loader: the manor's main gate opens onto Main Street and Canal Street, without any detail. The four changes above are built there. Walk it on a real phone, measure, throw the manor out and bring it back. **Done, it holds.**
3. **One sample at full quality for a computer:** a house front with its piece of street, by day, evening and night. Caleb judges whether it is real enough before the set is made.
4. **The set of pieces** in its versions ([town-pieces.md](town-pieces.md)), then Canal Street in full. From then on the game has a town.
5. The temple, then the exam ground. With three quarters there are three different city nights.
6. Graveyard, market, harbour, court, back lanes. Each goes into the game by itself, the others stay behind locked gates.

## Decided

By this thread on 27 December, at Caleb's request. Caleb can change any of it.

| | Question | Decision | Why |
| --- | --- | --- | --- |
| 1 | Does the city come at all? | Yes, as the next big step after the manor | the manor is modelled, and more rooms in it bring less new than a new place |
| 2 | What does a night open? | **Two kinds of night.** Manor nights stay exactly as they are. A city night begins in the manor, the first bell opens one drawn quarter, midnight the second | nothing that works today breaks, and the stories written for the manor stay whole. City nights get stories of their own |
| 3 | Where does it end? | A manor night at the main gate, as today. A city night at the city gate nearest to the last quarter: west, south or east. The scene at the gate is the same | with only the south gate, the way from the graveyard would be more than two and a half minutes. Now it is a little over a minute at most |
| 4 | Which quarters first? | Canal Street, temple, exam ground. Then graveyard, market, harbour, court, back lanes | Canal Street lies in front of the manor. The other two look least like it |
| 5 | Who makes the test in grey blocks? | Caleb's side, on `round-eleven-city-test`, with a copy of the loader | it touches no file that somebody else is working on. Bringing it into the game is a step of its own, agreed with whoever has the game then |

## For whoever models from the pictures

- **Open only the two to four pictures of the thing you build.** Ten similar ones cost more to read and contradict each other.
- **When picture and page disagree, the page wins:** sizes, number of doors, number of steps. Pictures decide shape, wear, material and mood.
- The pictures are references. They never become textures; the materials stay the scans.
