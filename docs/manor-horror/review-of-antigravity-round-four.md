# Review of Antigravity's round four

26 December 2026, from Winner's side. Everything on the list was pushed. What to do next: [antigravity-task-list-five.md](antigravity-task-list-five.md).

Checked against the game as it is now, `claude/project-thread-hbl56k` at a68f864.

| Piece | Commit | Verdict |
| --- | --- | --- |
| A1 Apothecary plan | a1f6012 | **accepted.** Stair foot and tunnel door are free by the numbers of the plan. The room can be modelled |
| A2 Three plots | 570fa81 | **accepted.** All five picture fixes are there. The plots wait for Winner |
| B1 Eight stories | bcdb7a1 | **accepted, ready for the game,** see 1. The best piece of the round |
| B2 Three rule pictures | ff8fd49 | **nearly there.** The page works. The winged hat is wrong, see 2 |
| B3 Every line once more | 281312f | **accepted: 40 of 42 lines.** Two are already changed in the game, see 3 |
| B4 Break the ending | ccba72f | **accepted, very useful.** One real weakness. Winner takes repair R1 only, see 4 |
| B5 Whole cellar | e5f1202 | **sound, but it looks poorer than the rooms beside it,** see 5 |
| B6 Test sheet | 764284c | **accepted.** Two small changes when the lines are taken over, see 6 |
| B7 Report | ed98b29 | **accepted,** honest again |

## 1. The stories

The list and the 24 lines were put into a copy of the game. `test-words.js` passes, and so do `test-engine.js` and 11 of the 12 tests in `test-tasks.js`. The twelfth compares the ground with the model's files, which were not in the copy; it failed there before the change too, and has nothing to do with the stories.

Then whole nights were played with `sim/long-night.js`, 150 for each size, old stories and new:

| Players | 2 | 4 | 6 | 8 |
| --- | --- | --- | --- | --- |
| Humans home, old / new, of 100 | 75 / 74 | 78 / 75 | 80 / 82 | 83 / 81 |
| Converted home, old / new | 51 / 50 | 56 / 64 | 54 / 51 | 48 / 53 |
| Minutes, old / new | 9.8 / 10.0 | 9.3 / 9.3 | 8.8 / 9.0 | 8.6 / 8.7 |

Nothing moves by more than chance at this number of nights. The balance holds.

**What the document does not say clearly enough:** the places and the six verbs work today, but the moments written beside them mostly do not. The knock that answers from the coffin, the horse that stops behind you, the fourth note of the zither: the game's scripts have nothing of their own for these places yet. That is the first new piece of round five.

One caution. The shoe is a **woman's** embroidered shoe. "Small bare steps" and "a small gasp" beside the nursery sound like a dead child, and no child is hurt in this house.

## 2. The rule pictures

Clear, and readable on a small phone. But the winged hat is drawn with a wide flat brim, like a western hat. `player-look.md` says: a low, square, black hat with a high back and two narrow flat wings straight out to the sides, no brim. New players learn the outfits here, so it has to be right.

In picture 3 the five figures stand so close that the headdresses run into each other, and going alone is the hardest of the three to see.

Lines to keep: **A for picture 1, B for picture 2, B for picture 3.** Picture 3 B says what the hands really do.

## 3. The lines

`youAre3` and `endManyLine` were rewritten in the game meanwhile, and what stands there now is right. **The other 40 fit letter for letter.** Best catches: 红巾 inside 颜色是…的, the modern doorbell 门铃, and `evilTask`, which can give a player away to somebody looking over their shoulder.

`gate_fooled` needs a small change in `src/gate.js` too, as the document says.

## 4. The ending

**Decided by Winner, 26 December: only R1 goes in.** An ally's trust no longer protects. R3 stays out: the choice of a human who has not finished still counts for nobody. With both repairs sabotage would no longer be worth it.

The claims were tried in the real rules, not in Antigravity's own model: `sim/long-night.js`, once as it is, once with converted players who always recognise each other.

**Nights with two or more converted players,** 70 for each size, home of 100:

| Players | 4 | 6 | 8 |
| --- | --- | --- | --- |
| Humans / converted, as the game plays them | 74 / 70 | 77 / 67 | 78 / 68 |
| ... when the converted always know each other | 70 / **85** | 76 / **87** | 78 / **78** |
| ... with repairs R1 and R3 | 74 / 65 | 75 / 52 | 75 / 55 |

**All nights,** with converted players who always know each other:

| Players | 2 | 4 | 6 | 8 |
| --- | --- | --- | --- | --- |
| Humans / converted today | 74 / 47 | 78 / 61 | 79 / 71 | 79 / 64 |
| ... with R1 and R3 | 78 / 38 | 74 / 43 | 79 / 46 | 80 / 46 |

- **The weakness is real.** Converted players who find each other do better than humans. They can find each other: near the ghost a living flame trembles and theirs stands still. It needs players who know that, so it will not show on a first evening.
- **R1, an ally's trust gives the easy trial but no protection: yes** (Winner). It replaces the earlier decision that an ally's trust counts.
- **R3, somebody who did not finish can still expose a converted player: no** (Winner). It was recommended here at first. The game thread then found that both repairs together make sabotage pointless. So this stays as it is: with two players, whoever keeps the other from finishing walks out even when seen doing it.
- **R2, several who mistrust the same player all get a harder trial: no.** It punishes people for being right, and the page asks players not to talk anyway.
- **R4, a thread that is only "warm" or "cool": not now.** That a player can rule themselves out is good detective work. First see what real people do.

70 to 200 nights can be off by several points. The direction is clear, the exact numbers are not.

## 5. The cellar

Right as a room: 43,584 triangles, 0.67 MB, six hiding places, and by its README 0 things to look at and ways 1.70 m wide. The wooden sluice with its windlass is good, and so are the splintered boards. All eleven pictures were looked at. Beside the servants' room and the back yard it still looks like a model:

1. **The corner posts and beams** are smooth, round and orange-brown, like painted pipes. The house has dark, dry wood with cracks and grain.
2. **The lids, the tall trunk's doors and the table top** are flat boards of one colour, no planks, no edges, no wear.
3. **The brazier and the bucket** are pink clay with corners one can count. A brazier is dark iron or sooty clay, with ash in it.
4. **The painted backdrop is an empty cloth.** It is the one big picture in the room. Paint a faded stage landscape on it.
5. **The walls** repeat the same long brick everywhere. The shine makes them look like wet plastic.
6. **The wet flagstones** seen from the north arch are black squares beside dry ones, with a sharp edge between.
7. **It is too tidy.** Nobody has been down here for years: cobwebs, rubble, silt, fallen plaster, rope ends, old props.

There is room for it: 86,000 triangles and 1.2 MB are left.

## 6. The test sheet

`mine_right`, `mine_tasks` and `mine_stay` change with the new lines, so the table for the watcher has to follow. Everything else can stay.

## Not tried by anybody

A real phone, real players, and listening to a sound.
