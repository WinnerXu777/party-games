# Round five for Antigravity: One Too Many

26 December 2026, from Winner's side. Three repairs, then five new pieces and a report. Read [review-of-antigravity-round-four.md](review-of-antigravity-round-four.md) first.

The "Rules for all of them" in [antigravity-task-list.md](antigravity-task-list.md) still hold, and so does the rule for the period in [round three](antigravity-task-list-three.md). Go in this order, push each piece and go on without waiting.

The game lives on `claude/project-thread-hbl56k` (a68f864 or newer). **Read there, never push there.** `docs/manor-horror/one-long-night.md` on that branch is the page that counts. New since round four: evidence dries after 30 seconds, not 45, and from four players on a converted player who stands alone has a harder trial. Fetch again before each piece.

**The ending has one change** (Winner, 26 December): the trust of another converted player still gives the easy trial, but no longer protects from being seen through. Nothing else changes: the choice of a human who has not finished still counts for nobody. Your repairs R2, R3 and R4 stay out. Use this rule in B4, and if the branch does not have it yet, change it in your copy.

Nothing in `games/toomany/`, `opera_stage/`, `live/`, `web/` or a finished room is yours. Upstairs is not built yet. No other versions of the plots and no plots 4 to 12 until Winner has judged the three.

## Part A: repairs

**A1. The cellar, second pass** (`round-eleven-cellar`). **Taken over by Winner's Claude thread "Finish the cellar room" (26 December). Antigravity: skip this one and go on with A2.** It was: The seven remarks in part 5 of the review. Put your pictures beside the servants' room and the back yard (`experiments/manor-stage-3d/blender/servants_room/` on `round-eleven-servants-room`, `family_house/` on `round-eleven-family-house`): the cellar must look as if the same people built it.

- Use the house's own wood, iron, clay and plaster, and its tools for wear. The posts get flat worn faces, cracks and a darker foot.
- The backdrop gets a painted landscape: mountains, water, an empty pavilion, faded, with a tear. No people on it.
- At most 130,000 triangles and 1.9 MB. `check.py`: 0 to look at. The hiding places and names stay as they are.
- The same eleven pictures again, and `before-after.png` with three pairs. Then go on with the list. Winner looks at the pictures.

**A2. The rule pictures** (`ag/round-eleven-rule-pictures`). The winged hat after `player-look.md`: low, square, high at the back, two narrow wings, **no brim**. In picture 3 more space between the three groups, and the one who goes alone further away, small before the dark. Lines: A for picture 1, B for picture 2, B for picture 3; take the choice of versions out of the page. New `sheet.png`.

**A3. The test sheet** (`ag/round-eleven-playtest-sheet`). The lines `mine_right`, `mine_tasks` and `mine_stay` in the table for the watcher, as you proposed them in your word check. Nothing else.

## Part B: new work

### B1. What answers you

**The most important piece.** Branch `ag/round-eleven-answers`, document `antigravity-answers.md` and `antigravity-answers.json`.

Your eight stories say what you see and hear at each errand. The game has nothing of its own for most of it yet. Write it so that somebody can build it without asking.

- **First the eight last moments:** mirror `dressing`, mask `robes`, shoe `horse`, comb `vanity`, seal `sleeper`, flute `chimes`, letter `blank`, fan `coffin`. Then one answer for each of the other errands in the stories, shorter.
- For each: a list of cues by time, counted from the start of the hold or the last strike. When, which sound, from where, how loud, what moves and how far, what the lantern does, and what happens if the player lets go too early.
- **Sounds: only what `src/sound.js` can already make,** by its own names (`knock`, `creak`, `breath`, `rustle`, `whisper` and so on), with the numbers to pass. Read the file. If something cannot be done, say so and name the nearest one.
- **Movement: only parts that exist** in the `objects.json` of that room, by their ids, with the state or pose. Check by script that every id exists.
- An answer says something happened. It never shows a face, never names anybody and never explains. It is over within 6 seconds, and only the player whose errand it is gets it, but a loud one is heard by others.
- At most three of the eight last moments may be loud. The switch for loud shocks makes them quiet: say what comes instead.
- **Every answer must also work beside a friend.** Say what changes when a second lantern is there.
- The shoe belongs to a woman. No child is hurt in this house.

### B2. The Counting House for phones

Branch `round-eleven-counting-phone`, from `ag/round-eleven-counting-house` (ce8367b). New folder `experiments/manor-stage-3d/blender/counting_phone/`. **The model itself in `counting_house/` stays as it is,** it is Caleb's work.

The room is finished, with 836 things, but it weighs 21 MB and is not in the form the game loads. Bring it into the same form as the family rooms, with the tools in `family_house/live/` (copy what has to differ into your folder).

- At most 150,000 triangles and 2.5 MB, textures from the shared set wherever one fits. Say what you made simpler, and what it looks like now.
- Every id in its `objects.json` that somebody can open, move or search must survive. Compare by script and list each one that is lost, with the reason.
- `check.py`: 0 to look at. 0.9 m free on every way. A `walk.json`, and the doors to the lane and the yard in the manor's coordinates.
- Hide the `Hall stand-in` and the copied lane, as its README says.
- Eight pictures from the game's renderer, each beside the same view in the old live version.
- The build scripts still carry paths of an old machine. If something does not run, write down the exact error and go on with what does.

### B3. The Apothecary, a sample

Branch `round-eleven-apothecary`, folder `experiments/manor-stage-3d/blender/apothecary/`, after your plan (a1f6012). As with the cellar, first a sample: **the west half,** with the foot of the stair, the hundred-drawer cabinet, the passage behind it, the curtain and the stove with its pot.

- Start from the family house's materials and tools **from the first hour,** not at the end. The quality to reach is the servants' room, not the cellar sample.
- Ten drawers open for real, and one can look through an open drawer into the passage behind.
- Labels on the drawers: real old names of herbs, brushed, none of them readable as a message.
- Six pictures from the game's renderer and the numbers. Then go on with the list, but do not build the rest before the review.

### B4. Why help anybody?

Branch `ag/round-eleven-helping`, document `antigravity-helping.md` and your changes to the simulation in `docs/manor-horror/sim/helping.js`.

`one-long-night.md` ends with ideas for helping that are not built. Today a friend's light makes a quiet step twice as fast, and that is all. Find the **three smallest changes** that make "do I go to them?" a real question.

- Start from the ideas there. New ones are welcome if they need no new button, no small text and no new model.
- Try each in whole nights with `sim/long-night.js` from the game branch, 2, 3, 4, 6 and 8 players, at least 200 nights for each: who gets home, how often somebody comes, how often the one who comes is converted.
- Humans should stay between 70 and 85 of 100, converted clearly below them. Being converted stays worse.
- **Two and three players need their own look:** there sabotage brings a converted player nothing measurable today.
- Rank the three, one sentence each that a player would understand. No change to the ending, that lies with Winner.

### B5. One last sentence for every story

Branch `ag/round-eleven-last-lines`, document `antigravity-last-lines.md`.

The last page tells who was converted. It does not say what your task was about. Write one sentence for each of the eight stories that the player reads there after finishing it, and one for when they did not finish: 16 sentences, English and Chinese, at most 90 characters and 30 characters.

- The finished one closes the tale and leaves one thing open. The unfinished one says what is still waiting there.
- Never who killed anybody, never an explanation, nothing about the bolts or the closing gong.
- Three versions for each of the eight finished ones, and say which you would take.

### B6. Report

`antigravity-round-five-report.md` on the branch of B5: all commits, what you could not check, the three weakest things. Then stop and tell Winner that round five is ready for the review.
