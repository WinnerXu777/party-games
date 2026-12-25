# Review of Gemini's Two Houses (2026-12-25)

Reviewed: `gemini-two-houses.md` on `ag/round-eleven-two-houses`. I solved every example using only what each side sees, dealt thousands of random games by script, and compared every prop with the finished rooms.

**Result: use the story and all six puzzles, with the changes below.** All six examples have exactly one answer, and no side can finish any of them alone. Three puzzles need real repairs. Nothing is built yet, and Caleb has not chosen yet.

## Keep

- **The turn.** Everybody thinks the dark house is the haunted one and the warm house is the safe past. It is the other way round. Paper burned on the dark side arrives on the lit side, and burned paper only reaches the dead. The players prove it themselves, by using the rule to solve a puzzle. It is far better than our draft ("they were dead all along"), because the second half becomes a rescue.
- **Old Master Shen cheated.** He hid behind the shrine, covered his own tablet, left his coffin empty and lit one lamp so that midnight would never end. It works after all three endings of One Too Many, and for people who never played it.
- **What follows you is seen only by the other side.**
- **Knocks from under the coffin.** The best scare in the plan.
- **Lost:** the dark side escapes, and only then sees that their friends' phones are still in the warm hall.
- **Secret ending:** one lamp burns in the dark house, and the same lamp is the only cold one in the bright house. Blow it out together, and for the first time all phones show the same room.

## Six puzzles, solved from both sides

| Puzzle | Example works | Problem found | Change |
|---|---|---|---|
| 1. Cold Seats | Yes: B3, B1, F4, F2 | The proof lists table F5 as Moon, the puzzle as Bell. With Moon the dark side already knows the Sash table. If the stool only moved for a right answer, it would give the answer away | F5 is Bell. A dealt game must leave each side two tables for each object. The stool moves wherever the object is put |
| 2. Ghost-Door Duet | Yes | Nine times the same step, in the same room and with the same instruments as One Too Many. After the first round the lit side knows the whole list and can simply give orders | **Two rounds, and the roles swap.** In the second round the shadows fall on the dark side and the lit side holds the list |
| 3. Do Not Look Back | Yes, all five bays | **Guessing is as fast as talking** (about 64 seconds against 75). The step back costs almost nothing | **Four bays. Both sides choose, then step together. One wrong stone sends both back one bay, and the stones change.** Guessing then needs about 160 steps, talking about 4 |
| 4. Burn It to Send It | Yes: Teacup, Scissors, Censer | The dark side holds five kinds of information, the lit side one. The lit side only reads out colours | **The lit side gets the order of the bowls.** It then has to ask which room each slip belongs to |
| 5. Knocking From Underneath | Yes: 2, 4, 3, 1 | The person in the coffin cannot get out for six minutes. Nobody says who knocks from below | **"Let me out" always works**, and somebody else can lie down. The answer to who knocks is below |
| 6. The Unpaid Ledger | Yes: 4, 5, 1 | On the screen, one rule is shortened to "Cold Ash, Curtain-side", and then 1 and 7 cannot be told apart. The third hint always says tablet 4. The dark side looks through a lattice that does not exist: the shrine is closed at the back by boards | "Closing: cold ash, a **lower number than Master**" (or higher, as dealt). The hint uses the real number. A peephole between the boards |

A dealt game for puzzle 6 is used only if it has one answer **and** leaves each side at least six possibilities alone. Otherwise one side can guess it with the two free mistakes. About one in eight of the one-answer deals passes, so the game simply deals again.

## Rules between the nights, tightened

1. The dark side is tonight. The lit side is the night that never ended.
2. **You cannot see what threatens you. Only the other night sees it.** Gemini had this for the figure only. As a general rule it also explains the hollow stones on the bridge.
3. Paper burned in the dark house arrives in the bright one. Never the other way.
4. Sound crosses both ways.
5. Big locks need both nights.
6. **Looking back is the one exception.** You see it then, and your friends see it standing at your shoulder. In Gemini's version the friends see nothing, which breaks rule 2 in the very scene that teaches it.

**Mistakes.** Gemini lets every mistake bring the figure "one step closer" but never says what that does. Proposal: one count for the whole game. The figure really stands that much nearer. In the last puzzle the group may make two mistakes, and only one if the count is high. Nobody is ever out.

## Story, tightened

- **What the figure wants.** It came for Old Master Shen and was cheated. It does not hate the players. It takes **whoever's name is on the tablet.** That one sentence explains why it follows the lit side, why giving Shen his name back saves them, and why it bows at the end.
- **Who knocks from under the coffin.** The figure does. It wants the right man in that box, so it helps, and nobody knows that until the end. People who play again will hear those knocks differently.
- **Its name in English.** "Debt-Bearer" means the person who owes. Use **the Caller**. 笠客 stays.
- **How it looks.** In One Too Many every player wears a wide hat with a veil. The Caller needs a black robe, no veil and a lantern that is out, or people will take it for a friend.

## The turn, said by the players

Gemini prints the whole rule on one phone: "Paper burned in the censer only reaches the dead." Split it. The dark side reads around its censer: **"What is burned here arrives."** After the fourth slip, the ash falls from the lit side's censer and uncovers the rest: **"but only with the dead."** Then somebody in the room has to say it aloud.

## The secret ending, really hidden

Gemini shows a button "Blow out the passage lamp" as soon as somebody looks at it, and two lines of text point at it. That is printed in every game, so it is no secret.

- Every flame in the hall can be blown out and every lamp can be touched, from the start. Most of them light themselves again.
- No text about the lamp. The dark side sees it burning, the lit side sees it cold.
- Blown out too early, it lights itself again and the Caller comes one step nearer.
- The note in the drawer stays the one fair hint.

## The strongest scare, repaired

Gemini lets the dark side see the Caller "behind your friend", but nobody can see a friend in the other night. Instead: through the peephole the dark side sees the Caller stop in front of tablet 1, then 2, then 3. On the lit side the candles go out at 1, then 2, then 3. The lit player knows where they are standing. It starts only after all the candles have been read, because the candles are clues.

## Length

About 33 minutes for four people with two rounds in puzzle 2 and four bays on the bridge, by estimate. Gemini planned 40.

## What it needs from the rooms

Gemini counts two new pictures. The real cost is the things that open: each one is a second picture from every spot that sees it, in both nights.

**Opera Stage**
- Even-light pictures of the east bridge: the two spots of the tour and about two more towards the moon gate.

**Ancestral Hall**, starting state: doors open, coffin shut, cloth on, drawer shut, passage doors shut, side door shut
- Second states: coffin open, cloth off, drawer open, passage doors open, side door open. Only the changed part of the picture, only from the spots that see it. They do not overlap, so no combinations are needed.
- `coffin_in` with the lid shut, with a plain underside to draw on.
- Two spots in the passage, each in front of half of the board screen, with room for the numbers 1 to 7 and a sign on the back.
- One new view: the peephole, from behind the shrine between two tablets into the hall.
- Both nights: even light, and lamp-lit with `passage_lamp` **out**.
- Behind the side door: the walled lane, dark and quiet.

**Counting House, Rockery Grotto, Sutra Pavilion**
- Nothing. The story ends at the hall's side door, and these rooms lie behind it. From that door they should only look shut and dark. They fit a third part that starts in the lane.

**Answer from the hall's modelling thread (2026-12-25, 23:47 Toronto time):** all of it is possible. The peephole sits at about 2.2 m, between the founder's tablet and its right-hand neighbour, with a stool under it. The back of the board screen is seven boards, one for each number. New spots: `peephole`, `passage_w`, `passage_e`, `drawer`. The first set has the passage doors open, and "shut" comes as the second state. With `passage_lamp` out the passage is pitch black in the lamp-lit night, so the even-light pictures and a live light have to carry it there.
