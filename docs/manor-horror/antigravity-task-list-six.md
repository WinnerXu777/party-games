# Round six for Antigravity: a pool of hidden tasks

26 December 2026, from Winner's side. This is a round of ideas and writing: **many stories for One Too Many, each with ten long hidden tasks, for the nights to come.** No models and no game code.

The first story with its ten tasks is being built now by Winner's thread "Scatter starts and hide tasks". You write what comes after it. The shape below is the one it builds. If it changes, this page says so, so fetch before each piece.

The "Rules for all of them" in [antigravity-task-list.md](antigravity-task-list.md) still hold, and so does the rule for the period in [round three](antigravity-task-list-three.md). Go in this order, push each piece and go on without waiting.

**Read first:** `docs/manor-horror/one-long-night.md`, `games/toomany/tasks.js` and `games/toomany/src/sound.js` on `claude/project-thread-hbl56k` (read there, never push there), [setting.md](setting.md), `small-plots.md` on `claude/project-thread-3jqf7m`, `antigravity-answers.md` on `ag/round-eleven-answers`, and [last-lines.md](last-lines.md).

## 1. How such a night goes

1. The friends sit in the yard and watch the opening together. Then every lamp goes out: *You sat down together. You wake up alone.* 你们一起坐下。醒来时，只剩你一个。
2. Each wakes in another room: backstage, living room, servants' room, lady's room, child's room, back yard or Ancestral Hall.
3. Ten tasks lie hidden in the house, for 2 to 8 players. Nobody is given one. Your screen shows **one small clue**. You find the thing, hold your hand on it for two seconds, and the task is yours.
4. **Everybody finishes one long task in the night.** It has three chapters and gets worse with each.
5. All ten tasks belong to one story. Everybody reads its question in the guest book, one line at the first bell, one at midnight, and the answer after the gate. So the story is whole even if two people play and eight tasks stay lying.

## 2. A story

- **A question** for the guest book. One wants to know the answer at once, and is a little afraid of it.
- **A line at the first bell,** and **a line at midnight that turns its meaning.** After the second one, the first frightens more than before.
- **An answer** of one to three short lines. It explains what people did. It never explains the ghost.
- **Ten tasks,** one for each of ten people who had a hand in it. Every one adds something that the others do not know. Any two tasks alone must already make sense.

**What makes a story frightening here:** something people did, or did not do, and could have done otherwise. Not a monster, not a curse, not a list of dead people. The test: could somebody tell it in two sentences on the way home, and would the other one stop walking?

## 3. A long task

| Part | What it holds |
| --- | --- |
| **Whose** | a person of the house, and the one small thing they did that night |
| **Clue** | one sentence, at most 12 English words and 16 Chinese characters. Something heard or seen at the place where it begins. It may hint at the kind of room. It never names the room, the action or a player |
| **Begin** | a place that is open from the start. Ten tasks begin at ten different places, and every one of the seven rooms above has at least one |
| **Chapter 1** | a line, then 3 errands |
| **Chapter 2,** from the first bell | a line, then 5 errands. Counting House and cellar are open now |
| **Chapter 3,** from midnight | a line, then 3 errands **and the last moment**, back where it began or where it belongs. Grotto and Apothecary are open too |
| **Two closing lines** | for the last page: one if it was finished, one if not |

- **The line at the start of a chapter** says why you go on. At most 90 letters in English and 30 characters in Chinese. The three lines read one after the other are one small story that gets worse.
- **An errand** is one place and one action: `raise` your light, stand `still`, turn your `back`, `stare`, or `strike` a number of times. Use the action that the game has there. Its text is at most 14 English words and 24 Chinese characters, and says what this person did here. *"Look at the well"* is not enough. *"She drew the water here. Look down."* is.
- **No errand twice in one task,** at least five rooms, and two errands in a row differ in action and in room.
- **A hidden thing** may be one errand of chapter 1: mirror, mask, shoe, comb, seal, flute, letter or fan. It is found in a closet backstage and carried through chapter 2. In the file: `{ "hidden": "comb", "text": … }`. At most four of the ten tasks in a story use one, each a different one.
- **A small sign** at the end of chapters 1 and 2: something has changed. It is quiet, over in two seconds, and uses sounds and parts that exist, or says "new".
- **The last moment** is one frightening thing on the player's own phone. Say what is seen with the sound off, which sound `sound.js` plays and what moves. The player has done something harmless, and the house answers.

**A whole task as an example:** [task-pool-example/one-task.json](task-pool-example/one-task.json), the maid who washed the robe. Use exactly its fields.

### Last moments that set the bar

From the first story. Match their size, do not repeat them.

| Whose | Last moment |
| --- | --- |
| Eldest son, taught him the master's cough | Lift your lantern to the mirror. The reflection lifts its own first. |
| Cook, did not ask why he shook | Hold your light over the bowl. When the flame settles, the bowl is empty. |
| Porter, lent him his name | Ring three times. A voice in the room answers to your outfit's name. |
| Lady, tied his belt the way her husband liked it | Look into her mirror and do not turn. Something ties a knot behind you. |
| Nanny, told the boy to be quiet | Turn your back on the rocking horse. It stops, and small feet climb down. |
| Carpenter, measured him that morning | Knock three times on the lid. It knocks a fourth time. |
| Clerk, wrote down his pay without a name | Strike the beads. They stop at your number, plus one. |

That story asks: *He knocked on every door that night. Why did nobody open?* First bell: *Ten people in this house helped him look like the master.* Midnight: *The coffin was measured that morning. It was not measured for the master.* Answer: *They all knew. Each thought another would tell him. In the morning they counted the lamps and said nothing.*

## 4. What must stay out

- Who the killer was, what came at midnight, who tonight is no longer human, and why there is always one too many: the sixth bowl, the seventh quilt, the sixth bell, the extra tick, the seventh guest. A story may touch these things, never explain them.
- **All stories are true at the same time.** They may not contradict each other, the opening, the first story, the finds in the rooms or the twelve plots in `small-plots.md`.
- No paper bride and no ghost wedding. No child is hurt or dead. Nothing hanging that looks like a person. No western hats, no modern things. Nothing about the closing gong.
- The game cannot do these: carry other things from room to room, two players on one step, typing or speaking, climbing or crawling, moving heavy furniture, new rooms, upstairs. No task needs a loud shock, a friend, small print, a sum or a code. Nothing may depend on sound alone, because some play muted.
- At most two new things in a story, small, each in a room that exists, listed under `newThings` with room and size.
- Chinese is written first and freely, not translated. Simplified characters, plain spoken words, as somebody would whisper it. 少爷 is the eldest son, 小少爷 the little boy.
- Your own ideas. Nothing taken from a film, a book or another game.

## 5. The pieces

Everything on **one branch**, `ag/round-eleven-task-pool`, in `docs/manor-horror/task-pool/`.

### B1. The map: 24 stories

`task-pool-map.md`. For each: the question, both lines, the answer, whose story it is, and one last moment. Five lines each, English and Chinese.

- They differ in **what one is afraid of**: being the one who said nothing, being taken for somebody else, being expected, being counted, finding your own mark on a thing, having been polite to the wrong person, and so on. At most three stories for each fear.
- At most four are about the actor. The others belong to the cook, the guests, the family, the neighbours, the people who built the house, those who came last winter.
- Plots 4 to 12 of `small-plots.md` may be among them, if you make them better. The three written plots stay as they are.
- A table at the end: which facts each story adds to that night, and that no two fight each other.
- Sort them by how frightening they are, and say why the first eight are the first eight. Cross out the weakest four yourself, and leave them on the page crossed out.

### B2. The two strongest stories in full

`<id>.json` for each story, with ten long tasks, and `<id>.md` for people to read. Then read each task aloud from clue to last moment, and rewrite the three weakest of each story before you push.

### B3. Four more stories in full

One push for each story. **Six very good stories are the goal, sixty tasks in all.** If your strength runs out, stop after a whole story. Three good ones are worth more than six thin ones. If you have plenty left, go on with the seventh.

### B4. The check

[sim/pool-check.js](sim/pool-check.js) is written for this. Its first lines say how to run it. It counts lengths, places, actions, rooms, chapters and repeats, and lists the last moments that use the same thing with the same action. Run it before every push and put its last line in the commit. If it is wrong about something, say so in the report, do not work around it.

It cannot tell whether something is frightening. So `task-pool-self-check.md` has:

- the ten weakest tasks, what is wrong with them, and what you changed
- the last moments that feel alike, although their words differ
- every new sound, part and thing that would have to be built, counted, the cheapest first
- the three stories you would play first, and with how many people

### B4b. More scares for the rooms

**New, 26 December, from Winner.** Do it when the stories you are on are finished and pushed, before the report. If B5 is pushed already, do it now and add it to the report. Same branch, folder `docs/manor-horror/scare-pool/`.

These are not last moments of tasks. They are small things the house does **by itself** while you walk through it. Each night picks about two for each room and takes the ones you have not had for longest. So a big pool keeps every night new. Winner's thread "Make the game more scary" builds the pool and the first 25.

**First look at each room.** The pictures lie beside the models in `experiments/manor-stage-3d/blender/<room>/`, and everything that can move is in `experiments/manor-stage-3d/web/<room>/v1/objects.json` on `claude/project-thread-hbl56k` (for the family house one file for each room under `web/house/v1/`). For each room write down first: where one comes in, what one looks at, what one has at one's back, and which things could move and have not been used.

**How many**

| Rooms | New scares |
| --- | --- |
| Ancestral Hall, Counting House, Rockery Grotto, cellar, Apothecary. They have only two each today | **8 each:** 3 quiet, 3 that look as if only you can see them, 2 loud |
| Living room, old master, child, servants, lady. They have three each | 3 each: one of each kind |
| Backstage with stage and courtyard, and the back yard with the servants' alley | 3 each: one of each kind |

That is 61. Start with the first row. In each room mark the best and the weakest.

**These are taken.** Do not write them again, also not in other words:

- Living room: a stool moves closer, a portrait turns its face to your friend, the stopped clock strikes. Old master: a drawer stands open behind you, the bolster breathes, an eye at the peephole and a knock. Child: the hat in the drawing comes closer, the horse rocks, drumming inside the shut toy chest. Servants: the seventh quilt is spread again, two boots under the curtain, all six bells. Lady: a key still swings, the mirror shows the bed curtain open, the candle flares and a breath at the ear.
- Hall: a paper servant turns its head, the coffin lid moves. Counting House: a cash drawer slides open, the lantern dies and comes back. Grotto: wind chimes without wind, the little boat has moved. Cellar: the puppet has turned towards you, knocking inside the trunk. Apothecary: a drawer eases open, the bronze figure has turned.
- What answers an errand (`antigravity-answers.md`), what lies in the closets and about the yard (`games/toomany/scares.js`), and the last moments of your own tasks.

"Something has turned" and "a drawer has opened" are used up. Look for other fears: something is missing that was there before, something is warm or wet, somebody has just been here, the room was tidied, a thing does what you did a moment ago, there is one more than you counted, something waits politely.

**What a scare must keep**

- **Only what the room already has.** Use parts by their ids in `objects.json`, sounds by their names in `sound.js`, and light. No new models, pictures, sounds or text, because of the memory of an iPhone.
- **Every scare runs on one phone only.** Nothing goes over the network. Quiet ones and those that look as if only you can see them last at most 8 seconds, loud ones at most 9, with one fright. What has changed may stay until you are 6 metres away.
- It comes when you are in the room, near the thing, and either have your back to it or look at it. It never comes while the ghost is near, a task spot is in reach or your lantern is out.
- It never touches a thing while a player holds a hand on it, never blocks a way, never undoes a task and never looks like a clue or a step of one. Nobody has to notice it.
- **Loud ones:** at least 45 seconds apart, never while you hold still, never in the first 75 seconds. Say what comes instead when loud shocks are switched off. Say what is seen when the phone is muted.
- **Those that only you seem to see** happen to everybody by chance, converted or not. They may start an argument, never prove anything.
- It never looks or sounds like the real ghost: no steps that come closer, no heartbeat, no trembling lantern.
- Everything under "What must stay out" in part 4 holds here too.

**The files.** `scare-pool.md` for people, sorted by room: name, kind, two sentences on what you see and hear, what sets it off, and why it frightens. `scare-pool.json` for the game, one entry for each:

The form is the one the game's thread builds (`games/toomany/haunts.js`, on `claude/project-thread-7sva6r` later today). An example:

```js
{ id: "living.clock_strike", room: "living", kind: "loud", at: "living.clock", near: 3, turned: true, ms: 7000, after: "home",
  cues: [{ at: 0, sound: "silence", s: 0.4 }, { at: 700, set: "living.clock", to: "open", ms: 120 }, { at: 700, sound: "bell", vel: 1.4 }, { at: 720, sound: "fright", vel: 0.7 }],
  soft: [ /* the quiet version, in the same form */ ] }
```

- `room`: the names of the areas in `tasks.js` (`living`, `master`, `child`, `servants`, `lady`, `altar`, `clerks`, `cave`, `under`, `medicine` and so on).
- `kind`: `quiet`, `alone` (looks as if only you can see it) or `loud`. A loud one needs `soft`.
- `at`: a part of the room. `near`: metres. `turned: true`: you have your back to it, or `look: true`: you look at it. `friend: true`: only with a friend in the room.
- `after`: `home` (goes back at the end) or `stay` (until you are 6 metres away).
- **Movements:** `set` a thing to one of its states or poses, `turn`, `slide`, `move`, `glow` (a flame or paper), `show` or hide a part, dim your own `lantern`.
- **Sounds:** step, knock, breath, whisper, rustle, creak, lid, scrape, clap, puff, flare, bell, gong, drum, pluck, shatter, silence, fright. No others.
- Add `en` and `zh`, one sentence each on what happens. They are for us, the player never reads them.

Your ideas count more than the fields. If a good one does not fit, write it down in `scare-pool.md` and say what is missing.

Write a small script `scare-check.js` that finds every part in the room's `objects.json` and every sound in `sound.js`, and counts the kinds. `fright` and other sounds the game's thread adds may not be in the file yet; the list above counts. `docs/manor-horror/sim/answers-check.js` on `ag/round-eleven-answers` shows how.

At the end of `scare-pool.md`: the ten you would build first, and why.

### B5. The report

`antigravity-round-six-report.md`, one page: what is done, what is not, what was not checked. Then stop and say **"Round six is ready for review."**
