# Brief for Antigravity: what players find in the family house

25 December 2026, from Winner's side. Winner's Claude reviews the result, and Caleb decides what is used. This is writing: one document, no game code, no models, no pictures.

**The job:** 20 small things to find in the five downstairs rooms of the family house, four in each. Letters, diary pages, notes, drawings and small objects that show who lived here and what they heard that night, in English and Chinese. The rooms are being modelled now, so each find must be clear enough to build without asking you.

## Read first

Fetch, then read the live copies on `origin/round-eleven-manor-horror`, in `docs/manor-horror/`:

1. `rule.md`: how we work.
2. `living-quarters.md`: the family, the rooms and what stands in them. **This is the main source.**
3. `setting.md` and `review-of-gemini-plot.md`: the story, and what was turned down.
4. `objects.md`: the eight actions and the states.
5. `review-of-antigravity-tasks.md` and `one-long-night.md`: how the game uses things.

For the voice, read `games/toomany/tale.js` and `games/toomany/words.js`: short, plain, spoken lines.

## What is fixed

Do not contradict or change these.

- Long ago Old Master Shen 沈老爷 was told he would die at midnight. He hired an actor nobody knew to wear his face for one night. Something came and took the wrong one. Nobody knew the actor's name.
- That night he told the family to stay in their rooms with the lamps out. Their doors were bolted from the outside. His own has three bolts inside. All of the family lived, and left the same week.
- Everybody in the house **heard** the night. Nobody **saw** all of it.
- The people of the house have roles and no first names: old master, lady of the house, eldest son, daughter, youngest child, nanny, steward, cook, porter, two maids, laundress. The six suspects were guests and did not live here.
- The Counting House already has these: accounts that end with 客七位 (seven guests) and one entry 雇替角一名 (one stand-in hired). You may echo them, not repeat them.
- `living-quarters.md` already has the sixth bowl, the seventh quilt, the extra tick in the lady's book, the drawings with the hat, the bolster in the bed and the extra bell. Build on them if you like. They do not count as new finds.

## What each room needs

Four finds for each room: living room, old master, lady, youngest child, servants. Among the four:

1. **One piece of that night.** What somebody in this room heard. The five pieces fit together when friends compare them, in any order, and a player who finds only one still gets a chill from it.
2. **One piece of ordinary life.** Something warm or funny, so that the house feels lived in. No horror in it.
3. **One find with no writing at all.** An object, a drawing or the way things lie tells it.
4. **One of your choice.**

At most one find in each room may change during the night. Give its states, five at most, and each must look right by itself.

## Rules

- **Read at a glance.** At most 12 Chinese characters on the thing itself and at most 12 English words in the line below it. A long letter shows one line that can be read, and the rest is torn, stained or folded away. Reading small writing in the dark did not work in round one.
- **The writing on the thing is Chinese, in simplified characters,** as in the rooms that exist. The page shows one line in the player's language.
- **Write the Chinese as Chinese.** It should sound like a person in an old Jiangnan house, not like a translation. The English may differ in wording as long as it says the same thing.
- **Never explain.** No find says who the killer was, where it happened, what came, or whether the bolts kept something out or somebody in. If two readings are possible, good. Say in the notes which two.
- **Not needed to win.** No codes, no sums, no clue about which friend is converted tonight. A player who misses all 20 loses nothing.
- **Nothing about the closing gong.** It is a secret ending, and one hint is all it gets.
- No child hurt or dead. No paper bride, no ghost wedding, nothing hanging that looks like a person. Blood and bones are allowed, but use them at most twice in all 20.
- **Easy to build.** Something small, up to about 30 cm, with a simple shape. It lies on, in or behind a thing from the "Must have" list of its room or the shared furniture. No new furniture, no new kinds of material. All writing and drawings of one room fit on one square picture.
- Only the eight actions in `objects.md`. No new buttons.
- Original words only.
- No find may need an upstairs room. The daughter and the eldest son may be mentioned by role.

## How to write each find

Use exactly these lines, so that the modeller can work from them and the review can check them. Part names begin with `living.`, `master.`, `lady.`, `child.` or `servants.`.

```
### master.letter: The unsent letter 没寄出的信
- Kind: that night / ordinary life / no writing / free choice
- Where: on, in or behind which thing of the room, and how a player comes across it
- Looks like: material, rough size in cm, age and damage
- On the thing (Chinese): 至多十二个字
- Line, English: at most 12 words
- Line, Chinese: the same for a Chinese player
- Action: one or more of the eight
- States: only if it changes or breaks
- What it tells: one or two sentences for us, never shown to players
```

`On the thing` is "none" for finds without writing. They still have the two lines if the player needs one, or "none".

## Before you hand it in

Check all of this yourself, and write at the end of the document what you checked and what you are unsure of.

1. 20 finds, four in each room, with every kind present in every room.
2. The limits of 12 characters and 12 words, **counted**, not guessed.
3. Every `Where` names a thing that is really in `living-quarters.md` for that room.
4. Nothing contradicts "What is fixed", and no find gives away an answer.
5. The five pieces of that night fit together. Show this in one table: room, who heard it, what they heard, roughly when.
6. No two finds use the same trick. "One too many" is used for at most two new finds.

## Where to put it

1. Your row is already in `under_implementation.md`. Set its state to "working" when you start, commit only that file to `round-eleven-manor-horror`, and push.
2. Write `docs/manor-horror/antigravity-family-house-finds.md` on a new branch `ag/round-eleven-family-house-finds`, made from `origin/round-eleven-manor-horror`. Push only there. Never push to `main`.
3. Begin the document with your three strongest finds, then the table of that night, then the rooms in this order: living, master, child, servants, lady. Under 3,000 words.
4. Add an entry at the top of "Pushed lately" in `current-stage.md` and set your row to "waiting for review".
5. Do not edit `living-quarters.md`, `objects.md`, `rule.md`, anything in `experiments/` or anything in `games/`. If something there is wrong, write it at the end of your document.
6. The repo is public: nothing personal or secret.

Then stop. Do not start on another task. The review comes back through Winner.

## How it will be reviewed

Each find gets one of three marks: **use**, **change** (with what to change) or **no** (with why). What decides it, in this order: does it break a fixed fact or a rule, can it be built from the text alone, can it be read at a glance on a phone, does the Chinese sound right, and does it stay with you afterwards.
