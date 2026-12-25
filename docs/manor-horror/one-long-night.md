# One long night

**Built on 25 December 2026** by Winner's side on `claude/project-thread-hbl56k`: one long night takes the place of the three short ones, and it ends with "Hold the Bar" 替人开门 ([the-gate.md](the-gate.md)). It is tried in tests, in simulations and in a simulated phone browser. Nobody has played it with real people or on a real phone yet. The first plan, with accusing at the gate, is in the history of this file.

## The whole game in three sentences

> 1. **Everybody has one task in three parts. Finish it before the last bell.**
> 2. **At the gate, lift the bar for the one you believe is still human, or trust nobody and face the ghost alone.**
> 3. **If you were wrong, it goes home in your place, and you stay.**

No points, no percentages, nothing to compare.

## The night as it is

| Watch | At most | Open | The ghost |
| --- | --- | --- | --- |
| First 一更 | 5 minutes | courtyard and Opera Stage, garden, Ancestral Hall | slow. It changes nobody |
| Second 二更 | 6 minutes | the family house too: the back yard, all five rooms and the alley | faster. It can take somebody over |
| Third 三更 | 5 minutes | the Rockery Grotto too, through the side door of the hall | fastest |
| The gate | about a minute | | |

- A watch ends when its time is over or, nine seconds later, when everybody has finished their part. In the simulation a night takes 9 to 10 minutes this way, plus the film.
- **The task** is one of eight stories, a different one for everybody. Three parts, one for each watch, three errands in each. The last part opens at midnight for everybody. You start with a thing of your own (mirror, mask, shoe, comb, seal, flute, letter, fan).
- **Your own light shows your own sign only when you stand right at the place.** A friend's light shows it from 3.6 metres, a raised lantern from 5.2. A quiet step takes 18 seconds alone and 9 with a friend's light. Carrying your thing, your light reaches 2.3 metres.
- **Nobody has a name during the night.** Everybody is an outfit, one of four colours and one of two opera headdresses, dealt at random each night. Up to four players all wear the same headdress; with five to eight there are at least two of each. So an outline in the dark never points at one person. Names come back on the last page. See [player-look.md](player-look.md).

- **The catch** (Caleb's side, `src/caught.js`): the one you took for a friend steps close, the cloth slides off, and there is no face. It is the same after a false alarm, so a scream proves nothing.
- Up to eight can play. The films show three friends at most.

## Somebody is no longer human

- The house settles at the start how many it may take tonight: none, one or more. Now and then none. It says nothing about it. With 3 players or more, two humans are always left.
- The ghost touches everybody the same way. Same scream, same dark, same picture. Most wake up as themselves. One reads: "You are no longer human."
- The converted player has a task too, wants to be chosen at the gate, and can blow out, break, wipe out, burn, call and lay false signs. None of that leaves a mark on them. Traces only say what happened and where.
- The house breaks things and blows out lanterns too. So a broken thing proves nothing.
- **A living flame trembles when the ghost is near. A dead one stands still.** That is the one honest sign. You have to look at a friend at the moment when you want to look only at the ghost.
- **The portrait that weeps blood** (Winner's idea): with more than two players, and only when somebody was converted, one of the portraits may weep in the third watch. It never says who.
- **When something of yours is broken,** the house gives you another errand and you go on from there.

## The gate: Hold the Bar

1. The bell rings and everybody goes to the gate.
2. Twenty seconds: choose an outfit, or trust nobody. Everybody chooses for themselves, in secret.
3. You go home if you are human, have finished, chose a human, and a human chose you.
4. If you chose somebody who is no longer human, they go home in your place, and you stay.
5. Whoever trusts nobody, or was chosen by no living hand, has to hold still while the ghost looks for them: long for the first, short for the second. Without a motion sensor you follow a drifting ring with a finger.

The exact rules with every case for 2 and 3 players: `sim/bar-cases.json`, and test-engine.js checks them all.

## Tried in the simulation

`sim/long-night.js`, on the real rules and the real ground of the manor. With 4 usual players about 99 of 100 humans finish and 81 of 100 get home, and a converted player gets home in 30 of 100 cases. With 8 it is 99, 85 and only 6 (few nights tried): among many, a converted player is rarely believed. **What it cannot show:** how often real people see through somebody. If they guess better or worse, the numbers move. The places to turn are `NIGHT`, `HUNT`, `TURN` and `BAR` in `engine.js`.

## Still open

- Real people, a real phone: heat, battery, memory, sound, the motion sensor.
- The Counting House is not joined.
- The film still tells the old rules. Three pictures after it could tell the new ones: bring your thing to the gate; the bar falls when you let go; the wrong one goes home in your place.

## Not built: ideas for helping

Helping does nothing for your own task. One reason to help is there from the start: **whoever stays behind sends the converted player home,** and beside a friend you see how they behave. What makes helping a real question is what it costs and what it might bring. The four in bold are the ones I would build first.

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

Everything here also happens to an honest, clumsy friend. That is the rule for this list: **no color, sound or mark that only the converted player has.**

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
