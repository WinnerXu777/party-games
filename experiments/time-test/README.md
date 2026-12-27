# One temple, two times: a test in grey boxes

A test for phase two, 27 December 2026. **Not part of the game, nothing here is decided.** It asks one question before anybody models anything: is it fun to travel between the town of 1910 and the same place in 490? The plan: [Time travel to the ancient city](https://claude.ai/artifact/3VFddRDBmuBcz2Vbq7KtUa) (Winner's).

One player, about four minutes. A chest lies on a roof in 1910, too high and locked. Strike the bell, and it is a day in 490: plant a seed where a tree will help, hide the key where it will last, strike the bell again.

| File | |
| --- | --- |
| `places.js` | both times in numbers: boxes, people and their ways, places of the seed. **What stood here in 490 is only in `THEN`.** That it was a monastery is open until Caleb has seen the plan |
| `story.js` | what can be done, what it changes, every line of text. Knows nothing of the picture |
| `page.js` | shapes, light, walking, the crossing. `sound.js`: bell, chanting, birds, wind, all made in the page |
| `check.js` | `node check.js`: every place can be reached, nobody walks through a wall, wrong choices can be repaired, 10,000 random players all finish |
| `shoot.cjs`, `live.cjs` | play it in a simulated phone and computer: all steps with pictures, and a real walk with keys and mouse there and back |
| `build.sh` | `./build.sh SITE` puts the page together (run `npm i` in `../manor-stage-3d` first) |

Rules it tries out: what you carry does not cross. Stone and bronze last, wood does not. Trees grow.

**Not tried:** a real computer or phone, the sound by ear, more than one player.
