# The town around the manor 县城

**Status, 27 December 2026: in the master docs since Caleb said so (04:08 UTC). It waits for Winner's answers to [five questions](#for-winner-to-decide). Nothing is modelled.** Caleb: *"The manor we already have should be part of the town, and the town can be much larger with more things, or even a city."* This replaces the first version of this page (one small street, loaded instead of the manor), and two lines of "New places" in `small-plots.md` (`claude/project-thread-3jqf7m`): that a night loads one place, and that the town comes last. Winner's side builds the game, so Caleb and Winner pick before anybody models.

![The whole town](pictures/city-map.png)

## In short

- **A small walled city, about 230 × 200 m, with nine quarters.** The manor is quarter 1 and stays exactly where it is.
- **A night opens the manor and two other quarters,** drawn anew each time. With eight others that makes 28 different towns.
- **The gates between the quarters are locked at night.** Old Chinese cities did lock their street gates after dark, and it is what makes this possible on a phone: a gate opens when the next quarter has loaded.
- **Every quarter has its own fear and its own colour,** so that nobody mistakes one for another in the dark.
- **Way out:** the south gate of the city, at the end of the long street.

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

What the game does today (`ROOMS.md` and `src/yard.js` on `claude/project-thread-hbl56k`): only the rooms near you are on the graphics chip, 217 MB with the whole manor loaded and you in the courtyard, against a target of 200. But the shapes of all rooms stay in ordinary memory, 154 MB, and that part would grow with every quarter. So the town needs one new thing:

| Where a quarter is | What the phone keeps |
| --- | --- |
| you stand in it | everything |
| next to you, behind a gate | its shapes, ready to come in |
| further away | **nothing.** It is thrown out, and read again from the phone's own store when somebody walks there |

- **The aim for one quarter on a phone:** 300,000 triangles and 12 MB to download, like the Rockery Grotto for phones, and as few new picture layers as possible, because the scans of the manor are used again.
- **Only the quarters of tonight are downloaded.**
- **This is not proven.** The manor alone is already a little over its target. So the first step below is a test and not a model.
- **For Winner's side:** the rules `NEAR` in `yard.js` have no limit to the south and west. For the garden, for example, x < 44 holds everywhere in Canal Street. They need one before anything is joined. The cellar is parked at y 65 to 71, north of the city wall, and can stay there.

A night takes 12 to 14 minutes of searching, and errands lie at most 25 seconds apart, about 50 m. So a task stays within one quarter in each watch, and moves on with the bell: that is how the town opens up without making the night longer.

## What keeps the work small

- **One set of pieces for the whole city:** two shut houses, one row of shops, a wall, a street gate, a bridge, quay, paving, tiles. Most of every quarter is made of these.
- **Used again from the manor:** trees, stools, square tables, hanging lanterns, jars, benches, candles, paper windows, and the scans for stone, tile, plaster, timber and linen.
- **It must not look like the manor.** The manor is rich: red lacquer, gold, silk. The city is grey timber, stained plaster, brick and black tile. Each quarter adds one colour: indigo in Canal Street, dull red in the temple, straw in the harbour, white paper in the graveyard.
- **Floors are level** except bridges, quays and a few steps.

## In which order

1. **Reference pictures** by Antigravity, 60 in six batches: [antigravity-task-list-seven.md](antigravity-task-list-seven.md). The first batch is the set of pieces.
2. **A test in grey blocks:** the manor's main gate opens onto Canal Street and Main Street, without any detail. Walk it on a real phone, measure the memory, throw the manor out and bring it back. If that fails, the plan changes before anything is modelled.
3. **The set of pieces,** then Canal Street in full. From then on the game has a town.
4. One quarter after the other, whichever Caleb and Winner like best. Each can go into the game by itself, the others stay behind locked gates.

## For Winner to decide

Winner's side has the game, so nothing is modelled or joined before these are answered. The answers go under "Asks" in the row of this plan in [under_implementation.md](under_implementation.md).

| | Question | Our suggestion |
| --- | --- | --- |
| 1 | Does a city around the manor fit the plans for the game? | yes, as the next big step after the manor |
| 2 | Does a night open the manor and two drawn quarters, or something else? | manor first, one quarter with each bell |
| 3 | Where does the night end: at the manor's main gate, as today, or at the south gate of the city? | the south gate, once a night leads out of the manor. The scene at the gate stays the same |
| 4 | Which quarters come first? | Canal Street, because it lies in front of the manor, then the temple and the exam ground, because they look least like it |
| 5 | Who makes the test in grey blocks, and when? It changes `yard.js` and the loader, which belong to Winner's side | Winner's game thread, when the version of now has been played on real phones. Caleb's side can make the grey blocks |

## For whoever models from the pictures

- **Open only the two to four pictures of the thing you build.** Ten similar ones cost more to read and contradict each other.
- **When picture and page disagree, the page wins:** sizes, number of doors, number of steps. Pictures decide shape, wear, material and mood.
- The pictures are references. They never become textures; the materials stay the scans.
