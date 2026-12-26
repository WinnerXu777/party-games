# Round four for Antigravity: One Too Many

26 December 2026, from Winner's side. Two short repairs, then six new pieces and a report. Read [review-of-antigravity-round-three.md](review-of-antigravity-round-three.md) first.

The "Rules for all of them" in [antigravity-task-list.md](antigravity-task-list.md) still hold, and so does the rule for the period in [round three](antigravity-task-list-three.md). Go in this order, push each piece and go on without waiting.

## The game as it is now

It lives on `claude/project-thread-hbl56k` (a0cf7c7 or newer). **Read there, never push there.** Nothing in `games/toomany/`, `opera_stage/`, `live/`, `web/` or a finished room is yours. Read first, all on that branch:

- `docs/manor-horror/one-long-night.md`: **the page that counts.** The night, the evidence and the ending with all its cases
- `docs/manor-horror/player-look.md`
- `games/toomany/tasks.js`, `words.js`, and in `engine.js` `outcome()`, `GATE` and `TRACE`

In short:

- One night in three watches. First: courtyard, stage, garden, Ancestral Hall. Second: the family house too. Third: the Rockery Grotto too.
- Up to eight players. **Nobody has a name,** only an outfit: one of four colours, and one of two headdresses, for example "red feathers" 红翎 or "red wings" 红翅. Names come back on the last page.
- **"Hold the Bar" is gone.** At the gate everybody secretly trusts one player, mistrusts one player, or goes alone, and then holds still before the ghost for a longer or shorter time.
- **Sabotage leaves evidence** for 45 seconds: a sound, wet footprints, and from five players on a thread or a bit of a headdress that always fits two or more people.
- Being converted is meant to be worse than staying human.

Test runs are still going, so lines and numbers can still move a little. Fetch again before each piece.

## Part A: repairs

**A1. Apothecary plan** (`ag/round-eleven-apothecary-plan`). Move the bronze figure away from the tunnel door and the cabinet away from the foot of the stair. Both keep their full 1.20 m free. Nothing else.

**A2. The three plots** (`ag/round-eleven-plot-pictures`). Accepted, and friends are trying it. Winner's plot thread has repaired two pictures already, so first merge `origin/claude/project-thread-3jqf7m` (ab37fe3 or newer) into your branch and take **its** version of `docs/manor-horror/plot-test/` wherever they differ.

1. Robes without dye: brown, grey and ink for everybody in the plots. Red, green and gold are players now.
2. The master wears a skullcap 瓜皮帽 and a beard, not the winged hat, because "wings" are a player's headdress now. In all three plots, also the shadow on the door and the hat the son puts on the actor.
3. Plot 3, midnight: draw both hands again. The porter's looks like a claw.
4. Plot 3, first bell: the two servants behind the table are half hidden. Raise them or lower the table.
5. Then make sheets 1 to 3 again. Sheet 2 still shows old pictures.

The lines stay as they are. No other versions, no plots 4 to 12: Winner judges these three first.

## Part B: new work

### B1. Eight stories, told better

**The most important piece.** Branch `ag/round-eleven-stories`, document `antigravity-stories.md`, and next to it `antigravity-stories.json` in the shape of `STORIES` in `tasks.js`.

The game has eight stories: mirror, mask, shoe, comb, seal, flute, letter, fan. Each has three parts, one for each watch, with three errands in each. Today the errands are mostly put together from what was there. Make each story one small tale that somebody could tell afterwards.

- **Use what works today:** the places in `PLACES`, the errands in `TASKS`, the six verbs. First watch only stage and hall, second also the house, third also the grotto. The first errand of a story finds its thing in a hiding place. In `a|b` the second is the spare and has to be on the opera stage. `test-tasks.js` checks all of this, so run it with your list in a copy.
- **Every story ends with its most frightening moment,** alone in the third watch.
- Bring in the best moments of your stage and house tasks: the empty seat that drinks, the robe that goes quiet, the lanterns you put out yourself, the clock that ticks although it is pinned, the cap that is gone. Where the game cannot do something yet, write the version that works today, and the better one under it as "later", with what it needs. **At most one "later" in each story.**
- For each errand: place, verb, what you see and hear, and why this story brings you here, in one line. For each part the line for the page, English and Chinese, in the style of `story_mirror_1` in `words.js`, no longer than the longest there.
- **Check by script:** all places and errands exist, no part uses a place that is still shut, eight players with eight stories never need the same place in the same watch more than the present list does, and no way between two errands is longer than 60 m.

### B2. The new rules in three pictures

The film still teaches the old rules and stays as it is. After it come three pictures with one line each. Branch `ag/round-eleven-rule-pictures`, folder `docs/manor-horror/rule-pictures/`: one page to tap through, built like your `plot-test/`, with the same puppets.

1. Everybody has one task in three parts, and must finish it before the last bell.
2. The ghost may take one of you over. They look the same, and what they spoil leaves a trace.
3. At the gate you trust one player, mistrust one player, or go alone.

At most 14 words in English and 18 characters in Chinese for each line, and write three versions of each line to choose from. Players wear cloth, sash and headdress as in `player-look.md`, no faces and no names. Somebody who has never heard of the game should be able to say afterwards what they have to do.

### B3. Every line once more

Branch `ag/round-eleven-word-check`, new document `antigravity-word-check-two.md`. The page has far more lines now. Go through all of `words.js` on the game branch (407 lines) as you did the first time: wrong or stiff Chinese, two languages that say different things, lines that still speak of names, friends' names, the bar or three nights, and lines that give away who is converted. Only the lines that need a change, as a list by key with the reason, **not an edited `words.js`.** At most 130 characters, and the same holes such as `{name}` in both languages. Run `test-words.js` with your changes in a copy.

### B4. Try to break the ending

Branch `ag/round-eleven-break-the-ending`, document `antigravity-break-the-ending.md`, and your own script in `docs/manor-horror/sim/`. The game thread has two: `sim/verdict.js`, a simple model, and `sim/long-night.js`, whole nights. Do not copy them. Write your own from the tables in `one-long-night.md`, so that the rules are checked twice.

- For 2 to 8 players: look for a plan that wins too often. Everybody says their side aloud. Everybody trusts in a circle. The converted trust each other. The converted all mistrust the same human. Everybody goes alone. The humans agree on something before the night. Somebody leaves false evidence on purpose. Two friends stay side by side all night. **Two players** need a look of their own.
- **Can somebody work out one person?** With 5 to 8 players, from two pieces of evidence, from a colour and a headdress together, or from who is missing in a room.
- For each: how often each side gets home, against normal play, and if it breaks the game the **smallest** change that repairs it, in one sentence a player can understand.
- Say plainly what the numbers assume. No new ending and no new rules beyond that.

### B5. The whole cellar

Branch `round-eleven-cellar`. Your sample is accepted. Now the whole room after your plan (`722a54b`), with the four remarks of the review.

- Everything from the plan's list of things, with all states, and `objects.json` and the files for the phone made with the same tools as the family house. At most 130,000 triangles and 1.9 MB.
- `check.py` of the family house over every movement: 0 to look at. 1 m free on every way.
- Nothing outside your folder. What the stage has to change for you (slits, holes, the piece of carpet on the trapdoor), and the steps into the yard, go into your README as a list for whoever joins the rooms.
- Eight to twelve pictures from the game's renderer: from both ways in, every hiding place open, up through the boards. Then stop and wait for Winner's look.

### B6. A sheet for the new test evening

Branch `ag/round-eleven-playtest-sheet`, same document, brought up to date: one long night, 2 to 8 players, outfits, map, asking for help, the new ending. One page for each language is better than two. Keep the box for the watcher apart, nothing before it may give away the story, the flinch or the catch. Three questions must be in it: when did you begin to doubt somebody, and why? What did you choose at the gate, and what decided it? Did you ever not know what to do next?

And one small table for the watcher: how many people met each of the five trials at the gate (easiest, easy, alone, converted, hardest) and how many of them passed. The game's numbers for that (90, 85, 60, 35 and 15 of 100) are guesses, and only real people can replace them. Say how the watcher can tell which trial it was, from what the last page shows. Leave the address of the game open, Winner fills it in.

### B7. Report

`antigravity-round-four-report.md` on the branch of B4: all commits, what you could not check, the three weakest things. Then stop and tell Winner that round four is ready for the review.
