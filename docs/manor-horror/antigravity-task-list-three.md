# Round three for Antigravity: One Too Many

25 December 2026, from Winner's side. Four repairs, then four new pieces. The reasons are in [review-of-antigravity-round-two.md](review-of-antigravity-round-two.md), next to this page. Read it first.

The "Rules for all of them" in [antigravity-task-list.md](antigravity-task-list.md) still hold. Go in this order, push each piece and go on without waiting. If Winner pastes a review, do its changes first.

**What has changed since round two**

- Caleb has handed the game to Winner's side and keeps only the characters. A Claude thread of Winner's is putting the branches together now. **Stay out of `games/toomany/`, `opera_stage/`, `live/`, every finished room and every branch that is not yours.** `main` stays untouched.
- The living room (`round-eleven-living-room`) and the child's room (`round-eleven-child-room`) are finished. Their `README.md` and `phone/*/objects.json` say what is really there. They count more than any plan.
- **Period:** clothes, hats, hair, furniture and tools are Chinese, from the last years of the Qing or the first of the Republic. No trousers with shirts, no short skirts, no western hats. The man's hat is the flat bamboo hat of the shadow play.

## Part A: repairs

Each on the branch the document is on already. Change only what the review names.

### A1. Long tasks (`ag/round-eleven-family-house-tasks`)

- **First watch: only the stage and the courtyard.** The doors to the house open with the second watch. In all six tasks "find it" moves there, with three hiding places each from what the stage already has: `chestW`, `chestE`, `robesW`, `robesE`, `judge`, `zither`, `drum`, the tables `table1` to `table4`, `front1` to `front5` (list: `PLACES` in `games/toomany/tasks.js`, read only). Say in one line why the thing of the house lies there.
- **Bring it** happens in the house in the second watch, **face it** at midnight. Still six steps, the frightening one last. No step may need the house before the second watch.
- Sixth Bowl: both standing lanterns are out at the start. Master's Cap: use `living.armchair1`, the other chair cannot be seen through the hole. Stopped Clock: it is pinned and goes on ticking. Bell That Calls: the bell rings in the second watch.
- Check each place and each action against the finished rooms' `objects.json`, and work out the ways again.
- Give the long task in the upstairs plan the same change, on its own branch.

### A2. Hold the Bar (`ag/round-eleven-bar-script`)

- 45 seconds to reach the gate. It ends early when everybody is there. Whoever is still on the way then is taken to the gate and is not shut out. Only whoever has lost the connection is missing.
- `bar_disc_again`: `{name}暂时不见了。请重新选。` with the matching English.
- No iron bolts. Wood only.
- Say plainly that 4.5 and 9.5 seconds are guesses for the first test.
- **New, a table of all cases** as a second file on the same branch, `docs/manor-horror/sim/bar-cases.json`: every combination of choices for 2 and 3 players, each with nobody or one converted and with tasks finished or not, plus twenty chosen cases for 4 players. For each player: leaves, stays, short ghost or long ghost. Make it with a small script from the rules in `picks-from-winners-side.md` and push the script too. The thread that builds the ending tests its rules with it.

### A3. Apothecary plan (`ag/round-eleven-apothecary-plan`)

- Option A is decided. The stair and its door have to fit inside the Apothecary's own ground, without touching the grotto's forecourt. The sill of the door and the floor before it are at the same height. Show the height of the floor every 0.30 m along the stair, and the room above each step.
- Move the building east until its west wall is clear of x 48.00.
- Check the room against the grotto's rocks (`rock.py`, `phone` files or `objects.json` on `ag/round-eleven-rockery-grotto`), and say what the grotto would have to leave out.

### A4. Room sheets, only servants and lady (`ag/round-eleven-room-sheets`)

These two rooms are modelled next, by Winner's Claude threads, **not by you.** Bring both sheets up to the new A1. This time you may add what is missing: a dark corner for the ghost in both (x, y), and for the lady one thing that moves and hides something behind it. Leave out what `furniture.py` of the family house brings already.

## Part B: new work

### B1. Three small plots as pictures

**The most important new piece. Winner wants to try it with friends.** Everything is in the brief, follow that and nothing else:

`git show origin/claude/project-thread-3jqf7m:docs/manor-horror/brief-plot-pictures.md`

One page to tap through on a phone, three plots, 18 shadow play pictures with the game's own puppets, in English and Chinese. Branch `ag/round-eleven-plot-pictures`, started from `claude/project-thread-3jqf7m`. The other versions and plots 4 to 12 are **not** part of this round. Do not start them.

### B2. The cellar sample again

Branch `round-eleven-cellar`, same corner, same measures. Repair what the review says under 6.

- Merge `origin/round-eleven-family-house` into your branch, so that you have its tools. Follow "Set up" in `family_house/README.md`. Change nothing in that folder.
- **Pictures from the game's renderer,** with `family_house/live/phone.py` and `shoot.js`, not from Cycles. If it does not run on your machine, write down the exact error and stop with this piece. Do not go back to Cycles.
- Put three pictures into your folder: the corner from the ladder, straight up through the boards, and one from half a metre at the valve and the crate. Look at each one beside a picture of the family house (the links are in its README) and write one honest line on what is still worse.
- Then stop. The whole room comes only after the review.

### B3. The first five tasks on the stage, ready to build

The stage exists already, so these come into the game before all others. Branch `ag/round-eleven-stage-tasks`, document `antigravity-stage-tasks.md`. Under 3,000 words.

The five from "Twelve of the 126 task ideas" in `picks-from-winners-side.md`: **The judge's case, Tea for the dead, The actor's costume, The wrong lanterns, The ghost doors together.** No new ideas.

- The first four are long tasks: find it, bring it, face it, six steps, the frightening one last. The ghost doors are the one short task for two people.
- For each step: the place (an id from `PLACES`, or the exact spot in metres), what the player does with the buttons the game already has (`VERBS` in `tasks.js`), what they see and hear, when the step is done, how long it takes alone and with a friend, and the line in English and Chinese.
- For each task: three hiding places, what a converted player can spoil, what an honest clumsy friend does that looks the same, what happens when the thing is broken, and what it looks like when somebody comes back after losing the connection.
- At the end one table of everything the game cannot do today (for example carry and put down), so that it is built only once.
- Check: four players get four different tasks, no two need the same thing at the same time, and every one can be finished alone.

### B4. Report

`antigravity-round-three-report.md` on the branch of B3: all commits, what you could not check, and the three weakest things in this round. Then stop and tell Winner that round three is ready for the review.
