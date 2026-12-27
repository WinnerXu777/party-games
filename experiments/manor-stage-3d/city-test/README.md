# The city in grey blocks

A test, 27 December 2026, on `round-eleven-city-test`. Not part of the game. It answers four questions before anything of the [city](../../../docs/manor-horror/town.md) is modelled:

1. Does a real phone survive leaving the manor and coming back, several times?
2. How long is the manor away, and does anybody stand before a shut gate?
3. How smoothly is a quarter drawn that is as heavy as the finished one is meant to be?
4. Is it fun to walk the ring of streets, or is it dull?

| File | |
| --- | --- |
| `map.js` | the plan in numbers: streets, houses, doors, bridges, gates. Canal Street follows `docs/manor-horror/pictures/canal-map.py`, the rows of houses use the two shut houses of the set of pieces |
| `city.js` | makes shapes from the plan (Canal Street about 300,000 triangles), and draws them in the light of the manor's lantern. The shade of the moon is worked out here on the phone, once for each part |
| `live.js` | a copy of `../live/live.js`. New: a part can leave the memory too and is read again from its files (`lean.keeps`), and the first part, the courtyard, can go like the others |
| `unpack.js`, `unpack.worker.js` | reading and unpacking of a part, done beside the drawing. The four buffers then go to the graphics chip one in a frame |
| `trial.js` | the walk, the gates, the list of results |
| `check.js` | `reach`: every place can be reached. `walk`: a simulated phone goes out and back twice |
| `build.sh` | makes `page.bundle.js` (run `npm i` in the folder above first) |

To look at it: a folder with `index.html`, `page.bundle.js`, `unpack.bundle.js` and `data/`, which holds from `../web/` the folders `stage tex garden hall house counting grotto-phone apothecary cellar basis`, and `../walk.json` and `../beyond.json`.

**Which gate waits for what.** Main Street, South Street and the alley are always there. The two gates at their canal end open when Canal Street is there. The two gates at their Main Street end open when the courtyard is back. The manor goes three seconds after somebody has left the alley or South Street, and begins to come back when somebody enters one of them again.

**Not tested here:** downloading a quarter (this one is made from numbers), pictures on its walls (their place in memory is kept free: 8 layers of colour and 8 of relief), a second quarter at the same time, and more than one player.

## Caleb's iPhone, 27 December (iOS 18.7, screen 393 × 739 at 3)

The page did not close itself. The manor went out (134 MB of shapes) and the courtyard was back after 1.0 second, everything after 1.9. Pictures a second, average and slowest second: manor 28 and 13, Main Street 30 and 29, the alley 27 and 10, Canal Street 29 and 27.

- **30 and 29 on Main Street look like a limit of the phone,** as when it saves power, not like a slow page. The page took it for slowness and drew less sharp. Now it first measures how often the screen asks for a picture. Not confirmed: whether the phone was saving power.
- **The dip in the alley** came while the courtyard was unpacked, half a second in which nothing was drawn. That is now done in a worker. **The dip in the manor** fell into the first eight seconds, in which all rooms arrive, or into the return. Both go through the worker now. Not walked on the phone again yet.
