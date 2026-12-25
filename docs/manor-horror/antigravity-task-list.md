# Task list for Antigravity: One Too Many

25 December 2026, from Winner's side. Ten tasks, in this order (9 and 10 were added at 18:50 UTC). Finish one, push it, then start the next **without waiting for a review**. Winner's Claude reviews each one on its own, and Winner or Caleb decides what is used.

Tasks 1 to 9 are **one document** each. No game code, no models, no pictures. Only task 10 is a model.

| No. | Task | Branch | Document in `docs/manor-horror/` |
| --- | --- | --- | --- |
| 1 | What players find in the family house | `ag/round-eleven-family-house-finds` | `antigravity-family-house-finds.md` |
| 2 | Scares for the five rooms | `ag/round-eleven-family-house-scares` | `antigravity-family-house-scares.md` |
| 3 | Long tasks in the family house | `ag/round-eleven-family-house-tasks` | `antigravity-family-house-tasks.md` |
| 4 | Sounds of the family house | `ag/round-eleven-family-house-sounds` | `antigravity-family-house-sounds.md` |
| 5 | Check every line players read | `ag/round-eleven-word-check` | `antigravity-word-check.md` |
| 6 | A sheet for the first real test evening | `ag/round-eleven-playtest-sheet` | `antigravity-playtest-sheet.md` |
| 7 | Plan for the cellar and the well | `ag/round-eleven-cellar-plan` | `antigravity-cellar-plan.md` |
| 8 | Review of the empty family house | `ag/round-eleven-family-house-review` | `antigravity-family-house-review.md` |
| 9 | Plan for the rooms upstairs | `ag/round-eleven-upstairs-plan` | `antigravity-upstairs-plan.md` |
| 10 | Model the cellar and the well, **only after Winner writes "cellar: go"** | `round-eleven-cellar` | none, see the task |

**Task 8 can jump the queue.** Before each new task, fetch and look at `origin/round-eleven-family-house`. As soon as `experiments/manor-stage-3d/blender/family_house/` there holds a `README.md` and an `objects.json`, do task 8 next. If it is still missing when task 9 is done, say so and stop.

## Rules for all of them

- Read `rule.md` first. Then read what the task names, always the live copy on `origin/round-eleven-manor-horror`.
- Make each branch fresh from `origin/round-eleven-manor-horror`. Change only your one document there (task 10: only your one folder). Never push to `main`.
- Straight to `round-eleven-manor-horror` go only your row in `under_implementation.md` (which task you are on, which are waiting for review) and one line per finished task at the top of "Pushed lately" in `current-stage.md`. Fetch before each of these pushes and never force-push.
- If somebody else has claimed a task in the meantime, skip it and say so.
- What `brief-family-house-finds.md` says under "What is fixed" holds for every task, and so do these: never name a killer, never explain the bolts, nothing about the closing gong, no child hurt or dead, no paper bride or ghost wedding, nothing hanging that looks like a person.
- No small text to read in the dark, no sums, no codes, no new buttons. Players do not talk, and the screen is small and dark.
- Text for players is always in English and Chinese. Write the Chinese as Chinese, in simplified characters.
- Name only things that exist: in "Must have" of the room in `living-quarters.md`, in the shared furniture, or in an `objects.json`. Say where you looked.
- Fewer and better. Drop your own weak ideas instead of filling up the number.
- Every document begins with the three best points, and ends with what you checked and what you are unsure of. Under 3,000 words, unless the task says otherwise.
- The repo is public: nothing personal or secret.
- **If Winner pastes a review, do its changes first,** on the branch of that task, then go on with the list.

## 1. What players find in the family house

The brief is `brief-family-house-finds.md`, next to this page. It is unchanged, with one exception: after this task you do not stop, you go on with task 2. If you have started or finished it already, carry on from where you are.

## 2. Scares for the five rooms

What the house does by itself while players are in the living room, the old master's, lady's, child's and servants' rooms. The rooms are being modelled now, so the scares tell the modellers which parts must move.

- Read: `living-quarters.md`, `scenes.md`, `objects.md`, `games/toomany/scares.js`.
- **Three for each room, 15 in all.** In each room one is quiet (most players only notice it the second time), one is different on each phone, and one is stronger. At most five of the 15 may be loud, and none of those may matter for a task, because loud shocks can be switched off.
- `living-quarters.md` already has the moving chair, the breathing bolster, the rocking horse, the bells, the warm bed and the mirror. Making one of them better is allowed, up to five times. Say which.
- For each: room, what the player sees or hears, when it happens, whether all phones or only one show it, which parts and states the model needs, how often in a night, and what an honest player might wrongly believe afterwards.
- Never a scare that proves who is converted.

## 3. Long tasks in the family house

- Read: `one-long-night.md`, `the-gate.md`, `review-of-antigravity-tasks.md` and `tasks.md`. The night ends with your own "Hold the Bar", with the repairs in `picks-from-winners-side.md`: whoever has not finished cannot go home, but still lifts the bar for somebody.
- **Six tasks,** each in the three parts **find it, bring it, face it,** about three steps in each part. No points and no marks.
- Each uses at least two rooms of the family house, and the walk between two steps stays under 25 seconds. All six together use all five rooms.
- For each: the steps, one line for the page per step in English and Chinese, what a friend makes easier, how a converted player can spoil it, what that looks like when an honest clumsy friend does it, and what happens if the thing is broken.
- Do not repeat a task from the review. The ideas under "Errands" in `living-quarters.md` may become single steps.

## 4. Sounds of the family house

- Read: `living-quarters.md`, `one-too-many.md` ("the ghost coming near") and `games/toomany/src/sound.js` and `score.js`, to see what the game can already play.
- One table for each room, the alley, the veranda and the yard: what is heard all the time, what each thing sounds like when it is used, and one sound that is wrong there.
- For each sound: what makes it, length in seconds, how loud (quiet, normal, loud), from how far it is heard, whether one phone or all play it, and **what the player sees at the same moment**, because many phones are on silent.
- Say which sounds the game's own code can make and which would need a recording. Recordings must be free, with a licence that can be written down. Do not download or add any.
- At most 60 sounds in all. Mark the ten that matter most.

## 5. Check every line players read

- Read: `games/toomany/words.js`, `games/toomany/tale.js`, `games/toomany/test-words.js`.
- Go through every line, English and Chinese. Look for: Chinese that sounds translated, the two languages saying different things, the same thing called by two names, a line that is unclear to somebody who has never played, and lines too long to read in the dark.
- **Change nothing in the game.** Give one table: the key, the line now, your line, why. List only lines that really get better, the most important first.
- Your lines must pass the rules in `test-words.js`: the same `{holes}` on both sides, at most 130 characters in English, no long dashes or arrows.
- Caleb has approved the opening film. For `tale.js`, list only real mistakes.

## 6. A sheet for the first real test evening

`current-stage.md` says again and again: not tested on a real phone. This sheet is for Winner, Caleb and two to four friends who have never seen the game.

- Read: `one-too-many.md` and `current-stage.md`, for what can be played **today** and what is still to judge.
- Two pages at most, in English, then the same in Chinese:
  1. Before: what to prepare, in the order to do it. Phones, headphones, dark room, sound on, motion sensor allowed.
  2. During: what the one who watches writes down, without helping. Where people get stuck, when they jump, when they laugh or get bored, how warm the phones get, the pictures per second shown by the ? button.
  3. After: ten short questions, five for players and five for the group. None that can be answered with only yes or no.
  4. How to report it: a small table to fill in, with phone model, browser, what happened and when.
- Give away nothing that would spoil the first game. Put spoilers on a separate part for the one who watches.

## 7. Plan for the cellar and the well

The cellar is the first free room in `new-rooms.md`. It is kept for you: if the plan is good, you model it in task 10. Write the plan in the way `living-quarters.md` does it, so that somebody else could build it too.

- Read: `new-rooms.md`, `living-quarters.md` (as the example, and for the back yard), `connected-manor.md`, `objects.md`, and `experiments/manor-stage-3d/ROOMS.md` for the sizes phones can take.
- In the plan: what the place was used for and what it gives away without explaining, what is in it, two ways out, the list of things to touch that meets the numbers in `objects.md`, three scares, three task steps, and what a phone has to carry.
- A table of boxes in metres, in the courtyard's axes: walls, height, steps, trapdoor, well. Check the numbers against `new-rooms.md` and the back yard, and show how you worked them out. Somebody must be able to stand up straight wherever players walk.
- The best thing about the cellar is that you see your friends' lanterns through the boards above you. Build the plan around that.
- List what Winner has to decide.

## 8. Review of the empty family house

- Read: the README, `objects.json` and floor list in `experiments/manor-stage-3d/blender/family_house/` on `origin/round-eleven-family-house`, against `living-quarters.md` (part 1 and "The boxes") and `objects.md`.
- Check with numbers: position and width of every door, the pillars, the veranda, the alley, bolts on the right side, names of the parts, doors that swing into something, 1 m of free way, every piece of shared furniture present with its states, triangles and megabytes against the limits.
- Report each problem with: which part, what the plan says, what is there, how bad it is (blocks the rooms, should be fixed, small). Say plainly what you could not check.
- Do not touch the files on that branch and do not propose a different design.

## 9. Plan for the rooms upstairs

The daughter's room, the eldest son's room and the sheet loft. **A plan only.** Nobody models upstairs yet, because the game knows one floor.

- Read: `living-quarters.md` (rooms 6 to 8, "The boxes", "Part 7: ask first"), `objects.md`, `connected-manor.md`.
- Keep the boxes, doors and "Must have" lists as they are. Fill in what a modeller still has to guess: where each piece of furniture stands, in metres in the house axes, and the free way of 1 m from door to door.
- For each room: the things to touch with their states, hiding places, four finds in the form of task 1, two scares in the form of task 2, and one long task that leads through all three rooms.
- The loft: how the rows of sheets stand so that shadows work and nobody gets lost. Sheets hang on low washing lines, and none may look like a person hanging.
- What the player sees and hears on the stairs and at the door on top, since the upper floor will be a place of its own for the game.
- Triangles and megabytes for each room, within the limits for upstairs.

## 10. Model the cellar and the well

**Wait for the words "cellar: go" from Winner.** They come after the review of task 7. If everything else is done first, stop and wait.

- Read: `new-rooms.md`, your reviewed plan, `experiments/manor-stage-3d/ROOMS.md` and `MATERIALS.md`, and the Counting House on `ag/round-eleven-counting-house` as the measure of quality.
- First check that you can run Blender and the shared tools. If not, say what is missing and stop. Do not make a replacement in another way.
- Branch `round-eleven-cellar`, folder `experiments/manor-stage-3d/blender/cellar/`. Change nothing outside it. The back yard and the rim of the well belong to the family house.
- **Step A, a sample:** the whole cellar in rough shapes with the right measures, and one corner finished, with real materials and lantern light, seen through the gaps in the boards. Push it, save three pictures by lantern light in the folder, and **stop for a review.**
- Step B, the full room, only after that review. It is done when it meets the list at the end of `new-rooms.md`.
- Free materials with a written licence only. The large Blender file does not go into the repo: give it to Winner.

## Settled by Winner, and what stays closed

`picks-from-winners-side.md`, next to this page, holds the picks on the 126 task ideas and the decision on how a night ends ("Hold the Bar"). Use them as background, for example in task 3, which should not repeat one of the twelve.

Do not start these: building tasks or the ending in the game (that is game code, with Caleb's game thread), new texts for the opening and the endings, and modelling upstairs.
