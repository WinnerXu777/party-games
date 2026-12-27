# The people of the city

**Status, 27 December 2026: batch 1 is made and waits for Winner's look.** Eight people stand, turn, start, walk and stop. How to make more: `experiments/city-people/README.md`. **The time stays 1890 to 1910** (Winner). Winner: *"we can start with the humans part, follow the similar token saving strategy, think about how we generate realistic humans, and we want them walking and moving ... this is harder than architecture."* The sample: four people who walk in front of Caleb's first two houses, `experiments/city-people/`. The city itself: [town.md](town.md), its pieces: [town-pieces.md](town-pieces.md).

![The eight of batch 1](pictures/town-people-eight.jpg)

![The first four in the street, before batch 1](pictures/town-people-street.jpg)

## In short

- **A person is a list of parts, like a house:** a body, a face, a cut of clothes, a dye, a hat, a walk. Each part is made once by a script.
- **Nobody is sculpted and nobody is animated by hand.** Faces are photographs of real skin, walks are recordings of real people, and cloth is cut flat, sewn and simulated.
- **The movement is worked out before the game.** The simulated cloth is stored as a texture, so folds, skirts and plaits move in the game without any simulation there.
- **Ordinary people first.** They belong to no game. What frightens lies on top, as with the houses.

## Why people are harder than houses, and the answer to each

| Hard | Answer |
| --- | --- |
| Everybody knows how a face looks | Heads from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT licence): 115 rigged people with photographed skin |
| A walk looks wrong at once when it is made by formula | Rocketbox also holds 417 recorded movements: strolling, slow and fast walks, starting, stopping, turning, sitting, talking, waving. A foot that is down stays down: in the four clips used it moves at most 2 cm a second |
| Clothes that stick to the body look like paint | The flat cut of Chinese clothes, front and back in one piece with the sleeves, joined at the sides, then simulated for three rounds of two steps while the person really walks forward, so that the air pushes the skirt back |
| A street needs a crowd | All people of one kind are drawn together, 4 to 5 orders for the kind however many there are, and as many again for their shadows |
| A crowd of twins | See [variety](#how-two-people-differ) |

## What was tried and what was left out

| | Why |
| --- | --- |
| **Rocketbox: heads, hands, skeleton, walks** | taken. The licence allows a public repo if its notice stays. Its modern clothes are not used, a bare body of the same skeleton wears ours. It has 25 animals too (chickens, ducks, geese, pigs, goats, donkey, horses, dogs), good for the market; not looked at closely |
| MetaHuman | [may be used in any engine](https://www.metahuman.com/license), but must be made in Unreal on a strong computer, and whether the models may lie in a public repo is not clear |
| [100STYLE](https://www.ianxmason.com/100style/) recordings | CC BY 4.0, with old people, walking sticks, limping, rushing. **The next source of walks.** This machine cannot reach the download: a person has to allow `zenodo.org` in the network settings |
| Caleb's faces from ICT-FaceKit | good, and more work for each face. To be used where Rocketbox runs out of faces (below) |
| AI model generators, paid libraries | not needed |

## How two people differ

| | Way | Cost |
| --- | --- | --- |
| 1 | Dye of jacket and trousers, separately; height from 0.95 to 1.03; where in the step they are | a number, nothing to download |
| 2 | Hat, headcloth, plait, bun, stockings or bare legs | small shapes made by script |
| 3 | Face | a head from Rocketbox: a script, no modelling |
| 4 | Cut: chest, length, sleeve, hem, slits | one line in `PEOPLE`, then 7 to 9 minutes of simulation without anybody watching |
| 5 | Walk | another recording, the same simulation |
| 6 | What they carry: shoulder pole, basket, bird cage, umbrella, lantern | a model, and arms that hold it |

**Rule against twins:** of five people in sight at least four differ in kind, hat or dye. Two of the same kind never walk side by side.

## Who lives in the city

| Batch | People | Where |
| --- | --- | --- |
| **Sample, done** | porter with straw hat, clerk in a long gown with skullcap, stout older man, woman in a wide-sleeved jacket | everywhere |
| **1, made** | the four corrected, and four more kinds: old woman, boy, shopkeeper with apron, well-to-do woman. **Each stands, turns, starts, walks and stops** | Canal Street |
| **2** | things to carry, sitting and talking in pairs, sweeping, a stall keeper | Market, Main Street |
| **3** | monk, boatman, constable, scholar, beggar | temple, court, exam ground, harbour |
| Later | animals; the moods of One Too Many: a passer-by who stops and looks, one who casts no shadow, a crowd that turns its heads | on top, never in the person |

## How they move through the street

1. **Now:** three of five walk through in straight lanes. Two of five have something to do: stand, go a little way, stand, turn round and come back (`day` in `people.js`).
2. **Next:** each quarter gets a list of ways and places in its plan of numbers, like `city-test/map.js`. A person has a day in a few lines: come out of the door, walk to the well, stand, go back. All movements are recorded clips that meet in the same pose, so there is nothing to blend in the game.
3. **Two people never go through each other:** whoever comes second waits or steps to the side, worked out on the grid of 2 m.
4. **The same crowd for all players:** it is made from one number and the clock of the game, so nothing has to be sent. A person who reacts to a player (looks up, steps aside) is an event that the server sends.

## Limits

**For a computer first, then a lighter copy for phones** (Winner, 27 December), as with the [houses](town-pieces.md#made-for-a-computer-the-phone-gets-a-copy). People are made and judged at full quality on a computer. The phone's copy is made from the finished people by script: fewer triangles, smaller pictures, fewer people in sight. Nobody is left out or made simpler for the phone's sake.

Measured on the eight of batch 1. **Not tried on a real computer or phone:** the machine here has no graphics card.

| | Computer, near | Computer, from 8 m | Computer, from 25 m; the base for the phone's copy, later |
| --- | --- | --- | --- |
| Triangles for one person | 31,000 to 49,000 | 6,000 (about 1 cm off the full shape) | 1,500 (about 3 cm off) |
| State | done | the reduction was tried in numbers, not built or looked at | the same |

- Download for a kind: 4 to 6 MB with its pictures and all six movements (the sample: 5 to 8 MB for the walk alone).
- On the graphics chip: about 25 to 35 MB for the movements of a kind, worked out, and its pictures.
- An aim, not measured: 60 people in sight on a computer. For the phone, later: about 12.

## What is not good yet

- **Few faces.** About ten of the 115 look Chinese, judged by eye. Shape, skin and wrinkles can now be mixed between heads (`face.py`), which gives more; Caleb's method is still open.
- Clothes are one layer. No padded winter jackets, no waistcoats.
- Faces do not move. Blinking and a turn of the head are possible: the heads have the bones for it.
- Turns are 90 degrees to either side; to go back is two of them. Nobody sits, carries or talks yet.
- The boy has a grown-up's hands and shoulders, made smaller.
- Clothes are cut from general knowledge of the time around 1910, not checked against photographs.

## Saving tokens, as with the houses

The rules are in [rule.md](rule.md#save-tokens-build-in-a-fresh-session). For people:

1. A new batch starts in a **fresh session** and reads **one page**: `experiments/city-people/README.md`.
2. **One script for all people.** A new person is a line in `PEOPLE` and one in `WEAR`.
3. **Look at the grey quick version first** (about a minute, one small picture for four people). Only then the full simulation, four at a time in the background.
4. Films last. The houses are drawn once and the people walk in front of that picture.

## Decided

Winner, 27 December: the four are real enough to make the set at this quality, after the necks, hats and the fit were corrected. Then came old woman, boy, shopkeeper and well-to-do woman, and all eight stand, turn and start to walk (batch 1).
