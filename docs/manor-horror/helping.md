# Why help anybody?

26 December 2026, from Winner's side (round five, B4). Three small changes that make "do I go to them?" a real question, and what was tried and left out. About 11,000 whole nights with the game's own rules (da68072), `sim/helping.js`. **Winner has decided (26 December): 1 and 2 are built, 3 is still open.**

## Checked again in the longer night

Changes 1 and 2 are built (71541bc). `sim/helping.js` now runs the game as it is, with and without the quick step, 180 nights for each number:

| Players | 2 | 3 | 4 | 6 | 8 |
| --- | --- | --- | --- | --- | --- |
| Nearly always comes: finished without / with the quick step | 85 / 87 | 78 / 79 | 63 / 69 | 58 / 80 | 44 / 63 |
| Never comes: finished, with it | 83 | 88 | 82 | 87 | 86 |
| Humans home, with it | 76 | 80 | 79 | 79 | 80 |
| Converted home, with it | 41 | 45 | 52 | 47 | 43 |
| Minutes without / with | 14.5 / 13.3 | 14.2 / 13.3 | 13.4 / 12.5 | 13.7 / 12.6 | 13.6 / 12.8 |

**The longer night made helping more expensive, and the quick step matters more than before.** With six players it wins back most of what helping costs. With eight, somebody who runs to nearly every call still finishes only 63 of 100 tasks. That is one person answering almost everybody, so it is a real choice and not a fault. If a test evening shows that nobody comes any more, the next thing to turn is how many calls one person hears, not the reward.

Two players are fine: the converted are not pushed down as feared (41 of 100, 81 cases). One watched player can be off by about 7, the converted by about 7 to 11.

Everything below belongs to the shorter night before that, da68072.

## The answer first

**Today helping is a gift that costs the helper.** In the simulation somebody who nearly always comes when a friend calls finishes their own task less often than somebody who never comes:

| Players | 2 | 3 | 4 | 6 | 8 |
| --- | --- | --- | --- | --- | --- |
| Finished, of 100: never comes | 90 | 84 | 88 | 89 | 87 |
| Finished, of 100: nearly always comes | 92 | 84 | 81 | 72 | 72 |
| Nights last longer when people call and come, against nobody calling (minutes) | 0 | 0.3 | 0.7 | 1.2 | 1.7 |

And the group wins nothing by it: as many humans get home when nobody ever calls. With many players the best thing one can do is to look away. **With two to four players helping costs next to nothing,** because fewer friends call.

One thing is right as it is: **coming to help proves nothing.** Of those who come, as many are converted as of all the others (5 to 10 of 100, both).

## The three changes, best first

### 1. "Light somebody's task to the end, and your own next quiet task is quick."

One rule, one number. Whoever's lantern stood beside a friend when a quiet step was finished does their own next quiet step in 3 seconds instead of 18, once, also alone.

| Players | 2 | 3 | 4 | 6 | 8 |
| --- | --- | --- | --- | --- | --- |
| Humans home, today / with it | 73 / 75 | 75 / 77 | 80 / 80 | 80 / 81 | 81 / 81 |
| Converted home, today / with it | 50 / 36 | 45 / 44 | 49 / 49 | 44 / 48 | 45 / 40 |
| Who nearly always comes finishes, today / with it | 92 / 92 | 84 / 83 | 81 / 83 | 72 / 81 | 72 / 77 |
| Minutes, today / with it | 9.9 / 9.1 | 10.4 / 9.6 | 9.9 / 8.9 | 10.2 / 8.9 | 10.4 / 9.2 |

Helping still costs time with six and eight players, but about half as much with six and a third less with eight. The night is about a minute shorter, and the balance stays. **It also makes the lie more tempting:** "I helped you" now has a selfish reason, so nobody has to be kind to come.

For the converted it changes nothing, because their own tasks do not count. It must look the same for them, so that nobody is given away: the same warm flicker of the lantern for whoever helped.

### 2. "If nobody comes within thirty seconds, something else does."

After a call that no friend answers, the ghost comes to whoever called, just as it comes after a start of fright. It listens first, and whoever holds still is passed by. The game can already do this, it is the same rule as the flinch.

**Why thirty seconds** (Winner asked for more than ten): half of the friends who come are there after 6 to 8 seconds, nine of ten after 14 to 21. That is in a straight line and from at most 25 m away. Around walls and through doors it is longer: 45 m on foot take 28 seconds at 1.6 m a second. When the ghost answers after 10 seconds, a friend is still on the way 13 to 27 of 100 times with four to eight players; after 20 seconds 5 to 13 times; after 30 seconds 1 to 3 times. The mark on the map has to stay for the same 30 seconds, today it goes out after 20.

- It happens three to four times in a night, mostly to people far away from everybody.
- It moves no number of the balance beyond chance (humans 79 to 83 of 100, with 3 to 8 players, tried with 10 seconds; with 30 seconds only 70 nights for each size so far).
- By then the quiet step is often done, and whoever called has walked on. The ghost comes to them, not to the place.
- Now calling has a price, and hearing a call that nobody answers is a scene of its own for everybody near.
- **One leak:** a converted player who calls is not visited. Somebody who stands near enough to see that no ghost comes learns something. I would keep it: they had to stand there and not help. If it is too much, let footsteps be heard for the converted too.

### 3. "At the gate you see who came to you."

One line, only for you, before you choose: "Red feathers came to you twice." The converted get the same line for coming, and it says nothing about what else they did. Nothing to balance, it changes only what people know, and the simulation cannot say what they make of it. In the numbers above it is worth nothing as proof, and that is the point: people will take it for one.

The fitting lines, if it is built: "{name} came to you." / "{name}来帮过你。" and "You called. Nobody came." / "你求助过。没有人来。"

**The night is being made longer** (Winner, 26 December). These numbers belong to the shorter night of da68072 and will be made again.

**In which order:** 1 alone first, then 2, then 3. 1 and 2 were also tried together: humans 74 to 81, converted 40 to 49 of 100.

## Two and three players

The list for this round said that sabotage brings a converted player nothing with two or three. **That has changed since:** in the page's newest numbers it pays with two (51 against 38 without). With three it still makes no difference (38 against 39). None of the changes here repairs that, and none is meant to.

With two players change 1 may press the converted down (36 of 100, from few cases, about 80 of them, so it can be off by 10). Look at it again after building.

## Tried and left out

- **A quiet step alone takes 27 seconds instead of 18.** Helping becomes needed, but the night gets 1 to 2 minutes longer and fewer people finish. It punishes whoever is alone, and that is mostly the one nobody likes to help.
- **What you leave to help somebody has to be begun again.** It makes no difference that can be seen: people rarely stay away for a whole minute. A rule nobody notices is only one more rule.
- **The helper's next quiet step at a friend's speed (9 s) instead of 3 s.** The same idea as 1 but too weak to notice.

## What the numbers assume

Somebody alone at a quiet step calls every second time. Two of the players are fixed: one never comes, one comes 95 times in 100. The others come 45 times in 100 if they are nearer than 25 m and not busy. The converted call and come just as often. People do not learn from it in the simulation and nobody comes out of friendship or stays away out of mistrust, but real people will. That is what the test evening is for.

400 nights for each number in the tables (150 for what was left out). Humans can be off by 3, converted by 6 to 10, one watched player by 5.

```
node docs/manor-horror/sim/helping.js <folder with the game branch> 180 6 with
```

The script that made the tables of the shorter night is the version in ef40238.
