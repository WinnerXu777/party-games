# Errands: what the friends have to do

One table for the whole manor. `games/toomany/tasks.js` holds the ones that can be played. Every night nine are drawn at random from the regions that are open, so two nights are never the same. A task is one line, so it is easy to change or throw out. **Caleb wants to go through each of them in detail later.**

**Coming (Caleb, 25 December): [one long night](one-long-night.md)** with a pool of short tasks, tasks of several steps and one big one, most of which can be done alone. The proposed ones, sorted from Antigravity's 126 ideas, are in [review-of-antigravity-tasks.md](review-of-antigravity-tasks.md). Not picked by Caleb yet. This page keeps what is played today and the older ideas.

An errand has two parts: **find the thing, then do something with it.** Nobody can finish one alone, because only a friend's light shows the sign.

"Breaks" means that a haunted player can get there first and destroy it, so that nobody can do that errand again tonight.

**On `claude/project-thread-hbl56k` (25 December):** 40 errands in eight stories, in the courtyard, the stage, the garden, the Ancestral Hall, the family house and the grotto. The list that counts is `TASKS` and `STORIES` in `games/toomany/tasks.js`. Alone each takes longer, but it can be done.

**On `claude/project-thread-yro2cf` (27 December), after Winner found the tables twice in one night:** the story still says where a player goes and in which order, but how a step is done there is dealt anew each night.

- **Rules of the deal** (`deal` in `engine.js`, tested in `test-engine.js`): never the same action twice in a row, one table at most per player, three quiet steps at most out of twelve (stand still, hold up the light, turn your back), and players get different places as far as there are enough.
- **Eight little games on the round pad** (`src/games.js`, drawn by `src/gameart.js`): find what has changed, knock a rhythm back, repeat an order, find the right one, whose shadow is it, go on only while it looks away, cover the mirror in time, hold it shut until it has passed. A slip shows at once; the third or second slip in a row makes a noise that the ghost hears.
- **Three steps that lead on:** carry a full cup or a flame slowly to another place (hurry, and it is spilt), knock at both stage doors within nine seconds (at once with a friend at the other door), and follow the child's ball, which rolls away twice.
- The list is `WAYS` in `tasks.js`: a new way is one line there and its words in `words.js`.
- Looked at with `tools/toomany-tasks.js`, which plays each of them on a simulated phone in both languages.

## Opera Stage and courtyard: can be played now

| Errand | Find | Then | Breaks |
| --- | --- | --- | --- |
| The bronze mirror | in one of two chests, behind one of two costume racks, or under the judge's table | hold your lantern up to it | yes |
| The white mask | the same hiding places | look it in the eyes and do not look away | yes |
| The great drum | left wing | beat it three times. The ghost hears it | |
| The gong | left wing | strike it once. Loud | |
| The zither | right wing | pluck it three times. Loud | |
| A stage door | the two blue doors | knock three times | |
| The painted screen | back of the stage | stare at it | |
| A stage curtain | left or right | turn your back on it and do not look round | |
| The hanging robes | left or right wing | turn your back on them | |
| A guest's tea table | one of four | stand beside it and do not move | |
| The front row | one of five tables, kept for the dead | hold your lantern up to it | |
| A small tree | one of six | stare at it | |

## Ancestral Hall: ideas

| Errand | Find | Then | Breaks | From |
| --- | --- | --- | --- | --- |
| The true name | the front of one of seven tablets slides up | read the name behind it, with your lantern up | yes, the slip burns | Two Houses, made easy |
| Light for the family | the candle that will not stay lit | light it, and stand so that it stays lit for five seconds | yes, snapped | |
| The bow | the middle cushion | kneel with your back to the door | | |
| The paper child | the one whose head faces the wrong way | turn your back until you hear it turn again | yes, torn | |
| The portrait | one with a space behind it | move it and look into the niche | yes, slashed | |
| The coffin | in the middle of the hall | open it. It is empty. It should not be | | |

## Rockery Grotto: ideas

| Errand | Find | Then | Breaks | From |
| --- | --- | --- | --- | --- |
| Five chimes | on the rock wall | strike the ones that are lit, from low to high | | Two Houses, made easy |
| The make-up box | behind a loose stone | open it and look into its mirror | yes | |
| The boat's lamp | under the seat of the boat | hang it on its hook | yes | |
| The jar | rain jar by the path | listen at it without moving | yes, loud | |

## Counting House: ideas

| Errand | Find | Then | Breaks | From |
| --- | --- | --- | --- | --- |
| Seven beads | one of six abacuses. All show 7 | move one bead. All the others must follow | yes | |
| The torn page | one half in a drawer, the other half at a friend | hold both halves next to each other | yes, burnt | Two Houses, made easy |
| The ledger | on the desk or in its hidden place | find the line with one guest too many | yes | |
| The ladder | laid along the wall | put it up at the hatch, and look in | | |

## Errands that lead from one region to another

These make the manor one house. At most one of them for each player in a night.

| Errand | Way |
| --- | --- |
| Bring the mirror home | find it in any region, carry it to the empty hook in the hall. While you carry it you cannot hold your lantern up |
| One flame | light a candle in the hall and carry the flame to the stage. It goes out if you run |
| Answer the drum | one friend beats the drum on the stage, another strikes a chime in the grotto within three seconds. You hear each other through the wall |

## What every errand must fulfil

1. It can be understood from one picture and one line. The question mark names the real button.
2. It takes 5 to 40 seconds once the thing is found.
3. It is a little frightening by itself: standing still, looking away, opening something, making a noise.
4. The same thing gives the haunted something to do.
5. If it is destroyed, its owner gets another one at once.
6. `node games/toomany/test-tasks.js` still says that every night can be won.
