# Computer players

**A design for the next phase. Nothing is built** (Winner, 26 December 2026: "do not build the computer players just now, but write a design for that, and we will make it in next phase"). It describes the game as it is on `claude/project-thread-hbl56k` at 2b9ef65. If the rules of the night have changed since, [one-long-night.md](one-long-night.md) is right and this page is not.

## What it is for

> 1. **The host adds computer players in the lobby, each easy, medium or hard, to fill a small group or to play alone.**
> 2. **They play the same night by the same rules: walk, find a task, freeze when the ghost listens, choose at the gate.**
> 3. **They know only what a phone in their place would know. A harder one is cleverer, never faster than a person and never better informed.**

At night everybody is an outfit without a name, so with two or more people at the table nobody can tell at first sight which figure is a computer. That should stay true: no mark on them during the night. The last page says who was one.

## Questions for Winner

| Question | Recommended | Why |
| --- | --- | --- |
| **Can the ghost convert a computer player?** | Yes | Otherwise trusting one at the gate is always safe, and somebody who plays alone with them has nothing to doubt. It costs one more building step (step 3 below) |
| Does the level of the computer players also change the ghost? | No | The level says how well they play, as friends and as enemies. The ghost has its own `LEVELS` |
| Playing alone: how many computer players? | At least two, three suggested | With one, there is only a single person to doubt, and the gate becomes a guess about them. The rules allow one |

Only the first has to be answered before building starts, and only for step 3. Steps 1 and 2 are the same either way. If the answer is no, the engine has to be told which seats never count for `TURN`, and the opening should say so honestly.

## What there is already

| Piece | Where | Can be used | Missing |
| --- | --- | --- | --- |
| Adding easy, medium and hard players in the lobby | `lobby/index.html`, `server/server.js` (`/bot`, `BOT_LEVELS`) | as it is | the lobby refuses them for this game, because the engine has no `botDecide` |
| The server's loop for computer players | `pumpBots()` in `server/server.js` | not for this game | it is made for taking turns; see "Traps" |
| Simulated players for whole nights | `sim/long-night.js`, three skills | the order in which they decide things, and their numbers | they walk through tables, look into the hidden state, and get a hint about who is converted |
| The ground, and the way round furniture | `ground.js`: `free`, `clear`, `toward` | as it is, inside one region | a whole route kept in memory. `toward` searches again at every step |
| The way from region to region | `door()` and `HATCH` in `tasks.js` | as it is | |
| Played friends in the page test | `friend()` in `tools/toomany-ui.js` | shows that a friend without a page looks right on a phone | |

**Measured on 26 December:** all 61 places of errands, and every door and trapdoor, can be reached on foot on a 20 cm grid. Searching one whole region once took at most 3 ms. `toward`, asked again at every step, took 1 to 2 ms in the middle on the stage and in the family house, but up to 60 ms now and then, so it must not be called for each player four times a second. Both on a cloud computer, not on the free test server.

## Where they run

**On the server,** a few times a second, in the beat that already moves the ghost (`beat()` in `server/where.js`, every 250 ms).

- The server already knows where everybody is, and the night goes on when a phone sleeps. On a player's phone, a computer player would stop whenever that phone does, and its secrets would be on that phone.
- **For the iPhone** a computer player is one more friend to draw, no more and no less than a person.
- **For the free test server:** the thinking is light. Twelve simulated nights with four players took 11 seconds in all. That is without routes. Keep each route until the goal changes, and share one distance map for each goal among all of them. **Measure it on the test server before more than three are allowed.**

## How it is put together

1. **`games/toomany/mind.js`, new.** Pure like the engine: no clock, no `Math.random`. One function, `think(sight, level, memory, dt, rng)`, gives back where it now stands and looks, whether the lantern is raised or the hand trembles, and at most one action.
2. **`sight`** is made for each seat out of what its phone would get, and nothing else: `view(state, seat)`, `extra(state, world, seat)`, the others for whom `shows()` is true, and the events. `mind.js` never sees `state` or `world`.
3. **`server/where.js`** calls it for every computer seat before the ghost moves, writes the new place into `pos` and `trail` exactly as `handle()` does for a phone, and plays the action through `applyAct()`, so the rules check it like anybody's.
4. **The engine** says that it has computer players and that they run on the beat, so that `pumpBots()` leaves them alone, as it does for races (`Arcade.drivesBots`).
5. **`sim/long-night.js`** then uses `mind.js` too, instead of its own simulated players. So the balance is measured with the same players that people meet.

### Traps

- **The ghost must look like a friend.** A phone gets the ghost as a separate entry (`g`) and draws it as a friend (`copyAs`). `sight` has to put it among the friends, dressed as that friend, without saying which one it is. A computer player may suspect one of two figures in the same outfit, as a person would.
- **`pumpBots()` would throw them out.** It asks only the first waiting seat, and when a computer player has nothing to do it falls back to `autoplay`, which here means `away`: the player leaves the night.
- **`beat()` clears the place of every seat without an open connection.** Computer seats never have one, so they need an exception there.
- **They have to answer for themselves** at the start: `sign`, `far` at once, and `skip` for the film as soon as every person has skipped it, never before.
- **The seed is in the view.** It says where all papers and scares are. A computer player may use a paper only after coming near it, not walk straight to it.
- **`toward` in one corner:** take the standing place beside a thing out of the ground that is connected with the rest, never simply the nearest free point. The nearest one can be a pocket behind the furniture.

## Walking

- **Speed:** a phone player walks at 2.1 metres a second (`SPEED` in `src/house.js`). Computer players stay at 1.3 to 1.9, slower in the dark. They speed up and slow down, and turn before they walk.
- **Routes:** first the region (`door()`, `HATCH`), then the way inside it on the grid, smoothed with `clear()`. They stop half a metre from people and step aside in doorways, or two of them block each other for ever. Whoever has not moved for three seconds although they want to takes another way.
- **Life:** they stop to look round, now and then behind them, look at what they work on, and pause before a decision. A look also holds the ghost, as a person's does, so how often they look round changes how hard the night is.
- **What a phone does not check, they must keep to:** the server believes any place a phone sends. `test-mind.js` checks for every step that `free()` is true and that no step is longer than the speed allows.

## What they do, in this order

The first line that fits is what they do now. `sim/long-night.js` has most of it already.

1. **The ghost listens to them** (`view.sniff`): hold still, or fail to.
2. **Their own lantern is out:** to a lit friend or the nearest fire (`FLAMES`), whichever is nearer.
3. **A friend's lantern is out, or a friend calls for help:** go there, or not.
4. **Converted and it is a good moment:** harm somebody (see below).
5. **No task yet:** walk where the clue may mean, search, lay a hand on it. The room is known only once the page would name it.
6. **An errand:** search the places where it can be, then do it. They read a paper they come past, and use what it tells them about the choice at the end.
7. **Nothing to do:** stay near somebody and lend their light.
8. **The bell has rung:** to the gate.

They cannot talk. Asked something aloud at the table, they do not answer. What they can do is what the game has for everybody: call for help, come when called, and hold up the lantern. The game is meant to be played without talking ([rule.md](rule.md)), so nothing more is planned.

## The three levels

The numbers for holding still, looking round, searching and walking are those of the three skills in `sim/long-night.js`. The rest is a first guess. All of them are to be set by simulation and then by playing.

| | Easy | Medium | Hard |
| --- | --- | --- | --- |
| Walks, metres a second | 1.3 | 1.6 | 1.9 |
| Searches for a thing, seconds in the middle | 45 | 28 | 14 |
| Reads papers | when it stands on one | one in three it comes past | most, and uses each |
| Holds still when the ghost listens, of 100 times | 60 | 75 | 90 |
| Looks behind, times a minute | 6 | 10 | 16 |
| Comes when a friend calls, of 100 | 30 | 45 | 80, unless somebody nearer goes |
| Remembers who was where | the last few seconds | about a minute | the whole night, roughly |
| At the gate | mostly a feeling | the clearest clue it has | weighs everything it saw |
| Passes the tests at the gate (3.5, 8, 11, 15 s), of 100 | 75, 25, 10, 3 | 85, 35, 15, 6 | 92, 50, 25, 12 |

**Easy must not be a burden:** it finishes slowly but does not call the ghost to others on purpose. **Hard must not be a machine:** it pauses, errs, and is never certain without a reason.

## Doubt, and the choice at the gate

Each keeps one number for every other outfit: how likely is it that this one is converted? It starts at what is known before the night (`TURN.fate`), and only things seen change it.

| Seen | Change |
| --- | --- |
| The ghost was near, and their flame trembled (`v`) | much less likely, **at that moment**. It fades, because they may be converted later |
| The ghost was near, and their flame stood still | much more likely, but only when the computer player has reason to think the ghost was there |
| Wet footprints that end near them, a thread of their colour or headdress | more likely |
| Alone near a thing just before it broke, or near a friend whose light went out | a little more likely |
| Relit a lantern, came to a call | hardly less: the converted do it too |

- **Easy** adds a lot of chance to that number, medium some, hard very little.
- With the number, each compares trust, mistrust and going alone by how likely it is to get home, using the tests it can expect to pass. The rules of [the gate](one-long-night.md#the-gate-trust-or-mistrust) stay as they are.
- They choose after 6 to 20 seconds, not at once. Nobody is told that they have chosen, as with people.
- **A person playing alone would learn nothing** if computer players were always right. So the target below is part of the design, not a detail.

## Converted

Only if Winner says yes. They know what a converted phone knows: that they are converted, later perhaps that there is another one, what lies hidden near them.

| | Easy | Medium | Hard |
| --- | --- | --- | --- |
| Harms | as soon as it can, also when somebody looks | when nobody looks its way | when nobody looks, and there is somebody else to suspect |
| Afterwards | stands there | walks away | walks away and is soon seen working or helping |
| Its own task | forgets it | goes on with it | goes on with it as a cover |
| When the ghost is near | stays, with a flame that stands still | sometimes leaves | keeps out of sight or keeps moving |
| At the gate | goes alone | an ally only with a good reason, otherwise alone | weighs how many humans are missing as well |

All of `NIGHT.breaks`, the waiting times and the traces hold for them too.

## How we know that it is good

**By itself,** in a new `games/toomany/test-mind.js` and by simulation:

- No step through a wall or table in 100 nights, nobody stuck for more than 10 seconds, every night comes to its end.
- **No secrets:** change something hidden in the state that a phone would not be told, and with the same dice `think` does exactly the same.
- Each level is better than the one before, as a friend and as an enemy.
- Four medium players come close to the table in [one-long-night.md](one-long-night.md#tried-in-the-simulation): about 84 of 100 humans get home. That table was made with players who walk through walls and get a hint, so 65 to 85 is fine.
- At the gate, medium should be right more often than chance but clearly wrong sometimes. First aim: of 100 choices about a converted player, easy right 40, medium 55, hard 70.
- The time for one beat on the free test server, with three of them.

**By people:** one night alone with two or three of them, and one with two people and two of them, on real iPhones. Did they look like people? Did they stand in the way? Was it still frightening? Did you doubt them?

## The steps

| Step | What | Done when |
| --- | --- | --- |
| 1 | One medium player who stays human: walks, finds and does the task, holds still, relights, reads, goes to the gate and chooses. The lobby allows it | a whole night can be played alone with two or three of them |
| 2 | Easy and hard, and the simulation moved over to `mind.js` | the levels are apart in the simulation, and people feel it |
| 3 | Converted computer players, if Winner says yes | they win about as often as converted people do |
| 4 | The last page marks them, the words in English and Chinese, up to seven of them if the server can do it | |

**How hard:** medium. The hard parts are walking that looks alive, and a fair choice at the gate. A rough guess for Claude: about an hour for step 1, one to two hours for the others, not counting nights played by people.

**Files:** new `mind.js` and `test-mind.js`; changes in `engine.js`, `server/where.js`, `server/server.js`, `sim/long-night.js`, `src/lastpage.js` and `words.js`. `server/` is shared with all other games, so run their tests too. The game code belongs to the thread "Take over the game from Caleb"; claim it first ([rule.md](rule.md)).
