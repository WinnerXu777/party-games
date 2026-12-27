# One long night

**Built on 25 December 2026** by Winner's side on `claude/project-thread-hbl56k`: one long night takes the place of the three short ones, and it ends with "Trust or Mistrust" 信不信. Winner chose that ending on 25 December at 23:29. It replaces "Hold the Bar", which was built the same evening and is gone from the code (commit 663710b still has it). It is tried in tests, in simulations and in a simulated phone browser, and two people played one whole night on real phones on 26 December. What they found is built in; see "After the first real night" below. The first plan, with accusing at the gate, is in the history of this file.

## The whole game in three sentences

> 1. **Everybody wakes up alone. Find one of the ten tasks, lay your hand on it, and finish it before the last bell.**
> 2. **At the gate, trust one player, mistrust one player, or go alone. Everybody chooses at the same moment, in secret.**
> 3. **If you are right, you walk out. If you are wrong or go alone, you must hold still before the ghost. Whoever has not finished at the last bell has lost at once.**

No points, no percentages, nothing to compare.

## The night as it is

| Watch | At most | Open | The ghost |
| --- | --- | --- | --- |
| First 一更 | 5 minutes | courtyard and Opera Stage, garden, Ancestral Hall, and the family house: the back yard, all five rooms and the alley | stays away for 75 seconds, then slow. It changes nobody |
| Second 二更 | 4 to 12 minutes | the Counting House across the lane too, and the cellar under the stage, through a trapdoor | faster. It can take somebody over |
| Third 三更 | 4 to 12 minutes | the Rockery Grotto too, through the side door of the hall, and the Apothecary at the end of the lane | fastest |
| The gate | about a minute | | |

- A watch ends when its time is over or, nine seconds later, when everybody has finished their part. In the simulation the search takes 12 to 14 minutes this way (16 to 19 on a first night), plus the film and the gate. Until 26 December it was 9 to 10; Winner asked for longer nights, so that friends have time to come and there is more to explore.
- **The later watches are as long as this group needs:** a little more than what its slowest player took for the first one. So beginners have time, and among quick players something that is broken still matters. (`WATCH.pace` in `engine.js`)
- **The task** is found, not given: see the next part. It has three chapters, one for each watch, of three, five and four errands. The last chapter opens at midnight for everybody.
- **Your own light shows your own sign only when you stand right at the place.** A friend's light shows it from 3.6 metres, a raised lantern from 5.2. A step that is a hold (raise the lantern, look, stand still, turn your back) takes 18 seconds alone and 9 with a friend's light. Carrying your thing, your light reaches 2.3 metres.
- **Half of the steps are done by hand** (since 26 December, from Winner's second critique): wipe, turn, pull, or beat in time, on a round pad that opens over the picture. `hand` in `tasks.js` says which, `src/gesture.js` what counts, `src/pad.js` draws it. The quiet ones have four parts, and beside a friend's light every part counts twice. The loud ones have three, and each is heard. Too fast, let go too soon or off the beat: nothing is won and the ghost hears it. The pad is the same on a converted player's phone. With a keyboard, Enter does one part.
- **Nobody has a name during the night.** Everybody is an outfit, one of four colours and one of two opera headdresses, dealt at random each night. Up to four players all wear the same headdress; with five to eight there are at least two of each. So an outline in the dark never points at one person. Names come back on the last page. See [player-look.md](player-look.md).

- **The catch** (Caleb's side, `src/caught.js`): the one you took for a friend steps close, the cloth slides off, and there is no face. It is the same after a false alarm, so a scream proves nothing.
- Up to eight can play. The films show three friends at most.

- **Everything answers.** While you hold still at a place, or after the last stroke, something small moves or sounds there, on your phone only. The last errand of each story has its own moment. See `src/answers.js` and [antigravity-answers.md](antigravity-answers.md).
- **The last page** is described below. It ends each player's own story with one sentence (`src/last.js`).
- **The first night only:** after the film three pictures on the shadow cloth tell the rules, seven seconds each. A tap goes to the next one (`src/rules.js`).

## Waking up apart, and ten long tasks (Winner, 26 December)

Winner's idea: watch the opening together, wake up in different places, find the tasks by a small clue, more tasks than players, and all of it tied to the story. Then: **one task each, and make it long.**

- **The dark** (`phase: "dark"`, `WAKE` in `engine.js`). After the film every lamp goes out: "You sat down together. You wake up alone." It lasts 6 seconds when every phone has the other rooms, and up to 25 for a phone that is still loading. The page stays black until the pictures of its room are there.
- **Ten places to wake up** (`STARTS` in `tasks.js`), as far apart as the best of six draws. A phone without the other rooms wakes up in the courtyard, and only hears of tasks there. That also happens when somebody's phone is too slow: no error, and nobody else waits longer.
- **Rooms open for each phone by itself** (`s.far[seat]`), no longer for all at the same moment. The order of loading has not changed. A page that is loaded again in a far room waits in the dark until it has the rooms, 30 seconds at most, and then stands where it was.
- **The clue.** One sentence at the top, different for everybody. After 45 seconds the thing can be heard from 14 metres, after 90 the clue names its room. Any free task will do, not only the one of the clue: walk up with your light on and hold the button for two seconds (`take`). If somebody else was quicker, you hear of another one.
- **Always ten tasks,** for 2 to 8 players. Each belongs to one person who helped the actor look like the master (`STORIES`): eldest son, cook, porter, lady, nanny, maid, carpenter, clerk, stagehand, doctor. Eight of them have a thing to find and carry; the carpenter's and the doctor's have none. The last errand of each has a frightening moment of its own (`last` in `src/answers.json`).
- **One story for all.** The guest book asks why nobody opened, the second watch and midnight each add a sentence, and the last page answers (`plot_` in `words.js`). So it is complete even when a task is not. It never says who did it.
- **Whoever has found nothing by the drum** loses nothing: the whole task is still there to do. In the short night, without the other rooms, the drum gives them the task of their clue.
- **Pace.** Looking for the task makes the first watch longer, so the later ones are a smaller multiple of it (`WATCH.pace`).

## Letters and notes, and the choice at the end (Winner, 26 December)

Winner's idea: papers across the house tell the story, in other places and with other contents every night. Everybody can get the whole story alone, the ghost can come while one reads, and reading helps with the task. Nothing needs a paper: without it everything is only slower and louder.

- **Twelve papers a night** out of 30 spots (`papers.js`): eight in rooms that are open from the start, two more from the second watch, two from midnight. The night's seed draws them, so all phones have the same ones. None lies beside a task, a waking place or one of the bloody finds (`test-tasks.js` measures it).
- **Any six tell the whole story in order.** Whichever paper somebody opens shows their own next piece: letter, account, drawing or diary, in the words `paper_<story>_<number>`. Everybody has their own six. The help page (?) keeps what one has read, and the last page shows the pieces one did not find.
- **It covers the middle of the screen only.** A tap or two steps close it, and so does the ghost when it stands beside you.
- **The last line, in another hand, is about the reader's own task** (`tip` in `engine.js`, only on their phone). In this order, whatever is still of use: the room where the task of their clue lies; the closet with the hidden thing; the right choice at the end; a warning (`warn_1` to `warn_5`, all of them true rules).
- **The choice** (`CHOICE`). Before the last errand of the long task one question with three answers (`ask_`, `pick_`, `tip_<story>`). The right one is drawn anew for each player and night. Right at the first try: the last step takes 3 seconds instead of 18, or one stroke instead of three. Wrong: the ghost hears it, and one waits nine seconds. After two wrong ones only the right one is left.
- A phone without the other rooms has only the papers of the courtyard, often fewer than six. The last page tells the rest.

| 90 nights each, 4 players | nobody reads | everybody reads |
| --- | --- | --- |
| Minutes of searching | 12.5 | 13.9 |
| Humans who finish, of 100 | 78 | 95 |
| Humans who get home, of 100 | 80 | 81 |
| First night ever: minutes, finish, home | 17.2, 79, 73 | 17.4, 85, 71 |

With 24 to 40 nights for the other sizes, readers finish more often too: 99 to 95 with two, 91 to 83 with six, 90 to 80 with eight. In the simulation all readers find six papers, because they see every one within 12 metres. Real people will find fewer. `READ=1 node sim/long-night.js` repeats it.

## The second story: the melon seeds (Winner, 26 December)

Who took a handful of melon seeds every evening? Ten more tasks (`seeds_` in `STORIES`), six papers, ten choices and ten last moments, from [task-pool/melon_seeds.md](https://github.com/WinnerXu777/party-games/blob/claude/project-thread-8shasj/docs/manor-horror/task-pool/melon_seeds.md).

- **One tale a night** (`TALES` in `tasks.js`). The host's phone remembers which it has had (`platform/seen.js`): first the master's death, then the melon seeds, then from the beginning. A night that was not played to the end does not count.
- **Notes at the place.** In this story most errands have a sentence on what this person did there (`note_`), said once when one stands before it.
- The film at the beginning is the same for both.
- **To add a third:** ten stories and a line in `TALES`, the kinds of six papers in `papers.js`, ten entries under `last` in `answers.json`, the words, and ten sounds for the clues (`SOUNDS` in `main.js`).

In 45 simulated nights with four players: 13.2 minutes and 72 of 100 humans finish when nobody reads, 14.2 minutes and 87 when everybody does.

## The three rooms of 26 December

| Room | Opens | Errands | The way in |
| --- | --- | --- | --- |
| Counting House 账房 | second watch | abacus, account brush, ledgers | front door in the lane, across from the hall |
| Cellar 台下地窖 | second watch | wheel of the sluice, chipped shadow puppet, tall trunk | a trapdoor in the middle of the stage |
| Apothecary 药房 | third watch | silver needle, bronze figure, the drawer that is not shut | lane, beside the mouth of the grotto |

- **The cellar is a place by itself.** The ground of the game has only one floor, so the cellar's ground lies 60 metres further north (`HATCH` in `tasks.js`). Whoever presses the button at the trapdoor stands on the other side after a second in the dark. So nobody sees friends through the gaps of the boards yet.
- Their files are `web/counting/v1`, `web/apothecary/v1` and `web/cellar/v1`; how they are joined is in `live/beyond.js`; their ground is written to `rooms.json` by `tools/toomany-ground.js`.
- Everybody gets in at the same moment, when every phone has loaded the far rooms.

## Helping (Winner, 26 December)

- **Helping pays.** If your lantern stands beside a friend when their quiet step is done, your own next quiet step takes 3 seconds instead of 18 or 9. Once, also alone. It is the same for a converted player, so it proves nothing.
- **Peace (26 December, after Winner's first game on an iPhone).** With two players the ghost was nearly always close: a friend's look sent it off for only 3.5 seconds, and it began 6 metres away, where its music already plays. Now it stays away for 12, 8 and 5 seconds with 2, 3 and 4 players (3.5 from five on), and for 20, 14 and 11 seconds after it has listened and gone past (9 from five on). It begins at least 10 metres from whoever it wants if there is such a place. A noise of your own, such as the drum, does not cut that second peace short; a call of the converted does. In the simulation, with two players and the friend standing at the gate, it was near the drum 28% of the time in the first watch and is now near 7% of it. Humans still get home in about 8 of 10 nights.
- **An unanswered call.** If no friend with a light has come within 5 metres in 30 seconds, the ghost comes to the caller. Not while it already listens to somebody, and not to a converted player, who is told nothing.
- Not decided: a line at the gate that tells who came to you.

## Somebody is no longer human

- The house settles at the start how many it may take tonight: none, one or more. Now and then none. It says nothing about it. With 3 players or more, two humans are always left.
- The ghost touches everybody the same way. Same scream, same dark, same picture. Most wake up as themselves. One reads: "You are no longer human."
- The converted player has a task too, wants to get past the gate, and can blow out, break, wipe out, burn, call and lay false signs. What they leave behind is in the next part.
- The house breaks things and blows out lanterns too. So a broken thing proves nothing.
- **A living flame trembles when the ghost is near. A dead one stands still.** That is the one honest sign. You have to look at a friend at the moment when you want to look only at the ghost.
- **The portrait that weeps blood** (Winner's idea): with more than two players, and only when somebody was converted, one of the portraits may weep in the third watch. It never says who.
- **When something of yours is broken,** the house gives you another errand and you go on from there.

- A while after a second player is converted, both are told: "Tonight there is another like you." Never who. At the gate each converted player reads whether there is another one or not.

## Sabotage leaves evidence

Breaking or undoing something takes one press, so that they dare to do it. For 20 seconds the place then shows:

| What | Who notices |
| --- | --- |
| **A sound** at the place. Something broken inside a shut closet is heard within 8 metres only | whoever is near |
| **Wet footprints**, the first four seconds of the way they left | within 6 metres |
| **From 5 players, 4 times in 10: a torn thread or a bit of the headdress** | within 5 metres, in the light of a lantern |

- The thread shows the colour, the bit of headdress only which of the two it was. Never both, and always the same kind from the same person in one night, so it fits two or more people.
- With 2 to 4 players a colour would be a name, so there are only footprints and sound.
- What the house breaks by itself leaves nothing. But evidence dries up, so a clean floor proves nothing.
- A phone gets the footprints, the thread and the muffled sound only when it is near. They come without a name, and it is no longer told where people in far rooms stand. What a curious player could still do is keep a log of who was near them when, which is no more than what their own eyes saw.

## The gate: Trust or Mistrust

These are Winner's final rules of 26 December, 19:00 to 19:12. They replace the rules with two levels and with trust counted against mistrust. `outcome()`, `ENDS` and `GATE` in `engine.js`.

**The last bell.** A human who has not finished loses at once, wherever they stand, and never comes to the gate. Everybody at the gate is told who is missing.

**The choice.** The others stand in a circle and have thirty seconds. Everybody has the same buttons, chooses in secret and at the same time, and **each result follows only from one's own choice.** The one exception: a converted player whom anybody mistrusts has lost.

| A human who has finished | The other is human | The other is converted |
| --- | --- | --- |
| **Trust:** take their hand | you walk out; it does not help the other | light test, 8 seconds |
| **Mistrust:** pull off their veil | the worst test, 15 seconds | you walk out, and they lose |
| **Go alone** | hard test, 11 seconds | hard test, 11 seconds |

| A converted player, first line that fits | |
| --- | --- |
| somebody mistrusts them | loses at once |
| not one human has finished | walks out, whatever they chose |
| trusts another converted player, and at least as many humans have not finished as there are converted | easy test, 3.5 seconds |
| trusts another converted player, but too few are unfinished | hard test, 11 seconds |
| goes alone | hard test, 11 seconds |
| picks anybody else | loses at once |

- Mistrusting blindly is meant to be the worst idea, so that the converted stand a chance (Winner). In the simulation mistrust pays only from about 60% certainty on.
- **The test** is always the same: hold still while the ghost walks round you. Without a motion sensor you follow a drifting ring with a finger. The longer ones are also less forgiving.
- If nobody else comes to the gate, going alone is no choice, and the test lasts 5.5 seconds. If fewer than two come, there is nothing to choose and the end begins at once.
- **Secret until all are done.** Everybody sees only their own scene, at the same time as the others. No scream, no name and no result of anybody else reaches a phone before the last test and the last punishment are over. The server holds it back, not only the page.

test-engine.js compares every possible choice of 2 and 3 players, and 20,000 of 4 to 8, with these tables.

**Settled by the builder, open to change:** the mistrust of a converted player counts too. A converted player who mistrusts anybody has picked wrongly. "Enough" means at least as many as there are converted.

**Being converted is meant to be worse** (Winner, 25 December): nobody should wish to be caught. The places to turn: `GATE`, `TRACE`, `WATCH.pace` and `NIGHT.breaks` in `engine.js`.

## The punishments

Whoever loses, for whatever reason, sees a punishment from the same pool, because "lose is lose" (Winner). Made to be harder than the tests: about 40 seconds, on the loser's phone only.

- Three parts without a cut: a bridge that grows out of how they lost (`late`: not finished, `moved`: did not hold still, `trust`: a converted player's wrong pick, `seen`: a converted player seen through), a dark moment, and one of six scenes.
- The phone remembers which scenes it has had and shows the one it has not had for longest. Loud shocks can be switched off as everywhere.
- `punishments.js` has the pool and all its words, `src/punish.js` the pictures. The night waits `PUNISH.ms`, 42 seconds, for the longest one. No scene may tell anything about the other players.

## The last page

Winner chose the design on 26 December. `src/lastpage.js`.

- **The reveal** starts on all phones at the same moment, once nobody is in a test or a punishment any more. One after the other the cloth falls: the name, human or not, the choice, and whether they got out. Each phone can skip it for itself.
- **Then a page that stays,** with three parts. Everyone: who got out, who was converted and when, what each chose; a tap on a person shows their night. The night: one line for each player, black once converted, with who did what to whom. The story: the papers, also those one did not find.
- The film on the old stage gives away who was human, so it plays only from a button at the bottom.
- Each phone keeps the page for a day, also when the room is gone (`window.PGKeep` in `platform/room-shell.js`).

## After the first real night (Winner, 26 December)

Two people played 28 minutes on real phones. What changed:

- **Two buttons at the top left, always there:** the small map and the notebook. They grow dim, but no longer disappear.
- **The notebook.** Page one is the same for everybody: the step of the task, the clue and story so far, the papers read, and the last sentences said. Page two is what this phone saw the others do from close by. For a converted player it begins with what they need now.
- **A converted player keeps the old task as a cover,** with the same line at the top as before, so nobody who looks at the phone sees a difference.
- **Settings** at the top right: brightness, how fast the view turns, sound, tilting the phone, and the way back to the room. The view turns faster than before from the start.
- **Fewer scares.** The face comes at most once in four minutes for one person, and the wind and a friend's breath mostly only put out the lantern. Before, it came about ten times a night.
- **Five fires relight a lantern** (`FLAMES` in `tasks.js`): the incense burner in the courtyard, the coals in the living room, the brazier in the Ancestral Hall, and one each in the Counting House and the grotto. Walk up with a dark lantern and hold the button for five seconds. The map marks them while yours is out.
- From four players on the opening says that more than one may be converted.
- **The phone can be held sideways** (Winner's question, 26 December). The angle of the view changes when the phone is turned, also in the middle of the night, except while a scene has the camera: then right after it. On a low, wide screen the notebook, papers and settings use the whole height, the guest book has two columns, and everything keeps clear of the camera on both sides. `--left` and `--right` in `index.html` hold that room. Upright nothing has moved.
- **Clearer words,** after a first-time player tried it: the opening ends with "Which one?" in blood in place of the players' names, the help says that any of the ten tasks will do, and the line at the top says "First, find ..." while the story already speaks of a later thing.

## After the second real night (Winner, 26 December, in the evening)

Two people, about 27 minutes, finished 8 and 4 of their 12 steps; both were late at the last bell.

- **The last page came 51 seconds too late when everybody was late.** `fall()` waited for the punishments a second time, though they had run since the bell. Now it does not, and `waiting()` shows how long the night can last at most.
- **Hard black patches round a walking lantern.** The six sides of the lantern's shadow are drawn one after another, from where the lantern was at that moment. Near the edge between two sides a point was looked up on the wrong one (`lampShadow` in `experiments/manor-stage-3d/live/live.js`).
- **What can be opened carries a small pale sign** from 6.5 m on, on every phone and whether there is something in it or not: the chests, the robes, the judge's table and both ends of the trapdoor. The reach is longer, and a tap on the thing itself works. A gate that is still barred says that the next drum opens it.

## Tried in the simulation

**With the final rules at the gate** (26 December, 80 nights for 2 players, 60 for 3, 50 for 4, 40 for 5, 30 for 8). It assumes that 85, 60, 35, 15 and 6 of 100 pass the tests of 3.5, 5.5, 8, 11 and 15 seconds. That is a guess.

| Players | 2 | 3 | 4 | 5 | 8 |
| --- | --- | --- | --- | --- | --- |
| Humans who get home, of 100 | 85 | 85 | 84 | 74 | 68 |
| Converted who get home, of 100 | 19 | 16 | 13 | 28 | 33 |
| Humans not finished at the last bell | 2 | 9 | 14 | 23 | 32 |
| Converted who are seen through | 30 | 19 | 33 | 26 | 14 |

The real night was slower: two people finished 3 of their 24 steps. So real people will be late far more often than this table says.

Everything below was measured with the older rules of the gate.

**With scattered starts and one long task each** (26 December, `sim/long-night.js`, about 100 nights each for 2 to 4 players, 60 for 6, 40 for 8):

| Players | 2 | 3 | 4 | 6 | 8 | 4, first night ever |
| --- | --- | --- | --- | --- | --- | --- |
| Minutes of searching | 12.2 | 12.0 | 12.2 | 12.6 | 13.1 | 16.7 |
| Humans who finish, of 100 | 96 | 88 | 82 | 85 | 78 | 81 |
| Humans who get home, of 100 | 73 | 79 | 81 | 81 | 74 | 78 |
| Converted who get home, of 100 | 29 | 52 | 50 | 35 | 49 | 49 |

A task is found after 15 to 43 seconds in the middle, and one stays alone for about 80 seconds with two players, 60 with three, 20 with four, and hardly at all from six on. The simulated players walk through walls and understand every clue at once, so real people will take longer for both. Few are converted in one night (about half a player), so their row can be off by 10 to 15.

**Before that,** with a common start and eight given tasks:

`sim/long-night.js`, on the real rules and the real ground of the manor:

| Players | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Humans who get home, of 100 | 76 | 76 | 75 | 80 | 80 | 82 | 85 |
| Converted who get home, of 100 | 57 | 38 | 56 | 51 | 37 | 39 | 56 |
| Converted who do no harm at all | 29 | 50 | 43 | 42 | 51 | 48 | 49 |
| First night ever: humans | 74 | 72 | 68 | 74 | 78 | 79 | 79 |
| First night ever: converted | 50 | 44 | 59 | 51 | 57 | 57 | 51 |
| Minutes of searching | 13.5 | 13.6 | 12.3 | 12.4 | 12.4 | 12.5 | 12.5 |
| First night ever: minutes | 18.8 | 19.3 | 17.2 | 16.6 | 16.4 | 16.1 | 16.1 |

(26 December, the longer night with both rules for helping. 80 nights for each number, 60 for the first night ever. A number can be off by about 10 either way for the converted players.) Over all groups about 79 of 100 humans and 48 of 100 converted get home. Without sabotage the converted come to about 45, so it pays only a little. The simulated players call for help at every second quiet step and come 45 times in 100; that is a guess.

With the three rooms of 26 December (80 nights each, 3, 4, 6 and 8 players): humans 77, 75, 81, 79 and converted 53, 46, 37, 44 of 100, in 12.3 to 13.0 minutes.

**Tried and left out (Winner, 26 December):** the mistrust of a player who has not finished could expose somebody too. Then everybody who was sabotaged accuses for nothing, the converted fall to 21 to 36 of 100, and the best thing they can do is no harm at all.

The trials are a guess: 90, 85, 60, 35 (20 from 4 players on) and 15 of 100 are meant to pass the easiest, the easy, the lone, the converted player's and the hardest one. **What it cannot show:** how often real people see through somebody. If they guess better or worse, the numbers move. `sim/verdict.js` has the first, simpler trial of these rules.

## Still open

- Real people, a real phone: heat, battery, memory, sound, the motion sensor.
- The tunnel between the Apothecary and the grotto is barred: its last metre is not modelled.
- The film still tells some old rules. The three pictures after it tell the new ones.

## Not built: ideas for helping

The first two of these were built on 26 December in another form, see "Helping" above. One reason to help is there from the start: **whoever stays behind sends the converted player home,** and beside a friend you see how they behave. What makes helping a real question is what it costs and what it might bring. The four in bold are the ones I would build first.

**When you call**

1. **Something else answers.** If no friend comes within ten seconds, footsteps come. The ghost looks like a friend already. Now it is the one who came to help.
2. Two people come, and only two others are in the house.
3. Your call rings in another place than you stand, once a night.
4. Whoever is near hears you breathe. They cannot say later that they did not know.

**What helping costs**

5. **Your own task cools down.** Leave a task with steps and after a minute its last step has to be done again. A candle burns down, tea gets cold.
6. The helper stands with their back to the room, because the light has to stay on the friend's work.
7. If the task goes wrong while two are at it, both lanterns go out.

**What it can bring, rarely**

8. A clue: about one time in five the helper's light also shows where one of their own things is hidden.
9. Two lanterns side by side slow the ghost. It already prefers whoever is alone.
10. The last oil: a helper's lantern cannot be blown out for half a minute.

**What stays**

11. **The house remembers who came.** At the gate each person sees, only for themselves, who stood beside them. "Bo came to you. You did not finish."
12. **A favour is not a proof.** The converted player gets the same line for helping. Being kind and being harmless are two things.
13. Leaving somebody alone is written down too: "They called. You were nearest."

## Not built: pretending to help

Everything here also happens to an honest, clumsy friend. That is the rule for this list: **no color, sound or mark that only the converted player has.** The one exception is sabotage of a task: since 25 December it leaves the evidence above, which fits more than one person (Winner).

| Pretending | The honest version |
| --- | --- |
| hold the light a little beside the work, so it goes at the slow speed | a thumb that slips |
| lift the lantern high while beside you: it draws the ghost | meant to give more light |
| stand in the way, or on the wrong side | small rooms |
| answer the call, come slowly, and arrive when it is over | lost the way |
| search the right chest "for you", find the thing, and say nothing | did not know it was yours |
| carry your thing somewhere else | wanted to bring it to you |
| step away just before the end | heard something |
| call for help, and lead people away from their own tasks | really needed help |
| finish a task properly, so that somebody saw it | finished a task |
