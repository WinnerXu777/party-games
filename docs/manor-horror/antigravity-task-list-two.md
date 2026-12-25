# Round two for Antigravity: One Too Many

25 December 2026, from Winner's side. First the repairs, then six new tasks. The reasons are in `review-of-antigravity-round-one.md`, next to this page. Read it first.

The "Rules for all of them" in `antigravity-task-list.md` still hold. Work in this order, push each piece, and go on without waiting. If Winner pastes a review, do its changes first. Caleb's claimed work, the game code and `main` stay untouched.

**One thing can jump the queue:** the review of the empty family house (task 8 of the first list). Before each new piece, fetch and look for `README.md` and `objects.json` in `experiments/manor-stage-3d/blender/family_house/` on `origin/round-eleven-family-house`. As soon as both are there, do it next. **They are there now (2021f88), so do it next.**

## Part A: repairs

Each on the branch the document is on already. Change only what the review names.

| | Document | What |
| --- | --- | --- |
| A1 | finds | the English line of `lady.leave_slip` |
| A2 | scares | the three scares, the rule for loud ones, six bells |
| A3 | cellar plan | the four faults. Show the new numbers for the gaps, the beam and the door, and work out from where in the cellar a lantern on the stage can be seen. Fit it to the yard as built, see below |
| A4 | long tasks | all four faults, in all six tasks. Tasks 4 and 5 get a new middle or are replaced by better ones. Six or seven steps, three hiding places each, the frightening step last |
| A5 | upstairs plan | the four points, and its long task by the same rules as A4 |
| A6 | line check | the four lines |
| A7 | sounds | CC0 only. Match the changed scares |

**The yard as built, for A3** (courtyard axes, from "Layout" in the README of the empty house):

- The middle of the well is at (-2.45, 17.25), not at (2.00, 13.20). Rim 1.26 m across and 0.50 m high, shaft 0.86 m wide.
- **The winch is part of the family house already** (posts, roller, rope; x -3.45 to -1.28). The cellar does not build one. It only names the winch and the bucket as things its tasks may use, and moves its grate to the side where the well really is.
- The stage's back wall and its foot reach to about y 11.1. The open steps begin there, not at 11.0. The ground is free on x -2.05 to 2.05, y 11.1 to 16.
- The house has a dark corner for the ghost at (0, 11.5), where your steps come up. Say in the plan where it should go instead. The family house moves it, not you.

The test evening sheet is finished.

## Part B: new work

### B1. One sheet for each room, for the modellers

**The most urgent one: three rooms are about to be modelled.** Branch `ag/round-eleven-room-sheets`, document `antigravity-room-sheets.md`.

- For each of the five downstairs rooms one table that a modeller can work through without opening any other page. Bring together "Must have" from `living-quarters.md`, your finds, scares, tasks and sounds.
- One row for each part: name of the part, what it is, where it stands (on, in or behind what), size in cm, its states and how it moves, which hiding places it offers, and whether it is **must**, **find**, **scare** or **task**.
- The same thing appears once, with one name, even if a find, a scare and a task all use it. Where your own documents name it differently, choose one name and list the changes at the end.
- After each table: the count against the numbers for bedrooms in `living-quarters.md` ("Parts 2 to 6"), and what is still missing.
- No new ideas on this page.

### B2. Pictures for the finds and scares

Branch `ag/round-eleven-family-house-art`, folder `docs/manor-horror/pictures/family-house-art/`. The rooms need these as flat pictures:

1. The child's drawings on the wall, four steps: the family of five, then the figure with the big hat closer each time. In the last one the family is gone, and there is an empty space where the game draws as many figures as players and one more. Charcoal and red chalk, drawn as a six-year-old draws, on a plain light ground.
2. The shadow puppet with the wide hat and the face scraped blank, from the side, as cut leather, on a plain ground.
3. Six portraits for the living room, old Chinese ancestor paintings on silk, darkened with age. **One of them twice:** looking ahead, and with head and eyes turned to the side, otherwise exactly the same.

- PNG, longest side 1024, under 1 MB each. No writing in the pictures, no signature, no frame. Not the face of any real person, no copy of an existing painting.
- Look at each picture yourself before you push: hands, eyes, and whether the pair really matches. A small `README.md` in the folder says how each was made and with which tool.
- If you cannot make pictures here, say so and go on.

### B3. Hold the Bar, second by second

Winner has decided the ending: `picks-from-winners-side.md`. Now somebody has to be able to build it. Branch `ag/round-eleven-bar-script`, document `antigravity-bar-script.md`.

- From the bell until each phone shows its own ending: what the player sees, hears and can do, with seconds. For 2, 3 and 4 players.
- How the choice is made on a phone: one movement that players know already, no list of names, nobody can see what the others choose, and it cannot happen by accident.
- What happens when somebody does nothing, loses the connection, arrives late or has not finished their task.
- The moment the bar falls on the one who trusted the wrong friend. This has to be the best scare of the night, without a loud sound.
- Every line in English and Chinese, short. The names of the endings and the film after them stay as they are.
- Change none of the rules. If one does not work on a phone, say so at the end.

### B4. The cellar: step A, a sample

Winner has said **"cellar: go"** if the prompt you were given says so. Do A3 first. Then task 10 of the first list, **step A only:** the whole cellar in rough shapes with the right measures, and one finished corner with real materials, by lantern light, with a lantern on the stage above seen through the gaps.

- Check Blender and the shared tools first. If something is missing, say what and go on with B5.
- Nothing in the back yard yet, and nothing outside `blender/cellar/`.
- Three pictures by lantern light in the folder: from the trapdoor, from the arch, and looking up at the gaps.
- Then **stop with the cellar** until the review, and go on with B5.

### B5. Plan for the Apothecary 药房

The next free room in `new-rooms.md`. Branch `ag/round-eleven-apothecary-plan`, document `antigravity-apothecary-plan.md`. A plan only, in the way of your repaired cellar plan.

- Look up the place where it joins in the files of the Rockery Grotto on `ag/round-eleven-rockery-grotto`, and check every number there: slab, tunnel, side lane.
- One idea carries the room, as the gaps carry the cellar. The hundred small drawers are the obvious one: what makes opening the next drawer frightening each time?
- Try your own plan for the faults of the cellar plan: does something stand where the main idea needs to be seen, does a beam cross an opening, can you stand up when every door is shut?

### B6. One page about yourself

At the end of the list. In at most one page, `antigravity-round-two-report.md` on the branch of B5: all commits, what you could not check, and the three weakest things in this round in your own opinion.
