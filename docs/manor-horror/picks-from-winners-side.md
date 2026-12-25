# Picks from Winner's side

25 December 2026. Winner decides on the same level as Caleb, and this side drives the work nobody has claimed. What Caleb's threads have claimed stays theirs. So this page **decides** what is free and only **recommends** where a claimed page is touched. Everything here can be changed again.

| Question | Result | Kind |
| --- | --- | --- |
| The best of Antigravity's 126 task ideas | the twelve below | recommendation, the task list belongs to the game thread |
| How a night ends | "Do not look back", with three changes | **decided.** Winner took this question over on 25 December, after Caleb's ideas and Antigravity's review were in. Building it stays with the game thread |
| A 3D room by Antigravity | yes, the cellar and well, plan first | decided, it was free to claim |
| The rooms upstairs | plan them now, build them later | decided |

## Twelve of the 126 task ideas

Picked from [review-of-antigravity-tasks.md](review-of-antigravity-tasks.md) by four questions: does it frighten by itself, is it clear from one picture, does it feel different from the other eleven, and is its room built already?

| | Task | Room | Ideas it uses | Why |
| --- | --- | --- | --- | --- |
| 1 | The judge's case | stage | T3-S1, T2-S2, T1-S2 | searching, carrying and one loud end. Shows everything a long task can be |
| 2 | Tea for the dead | stage | T1-S1, T2-S4, T3-X6 | slow walking with something that can spill, and somebody drinks |
| 3 | The actor's costume | stage | T3-S3 | you dress an empty robe and turn your back on it |
| 4 | The wrong lanterns | stage | T2-S8 | you make the dark yourself |
| 5 | The ghost doors together | stage | T2-S5 | the first big one: two people, three seconds, quick to build |
| 6 | Inside the blue vase | stage | T1-S7 | short. A good single step |
| 7 | The bronze bowl bell | hall | T1-H6 | short. Strike once, then seven seconds without moving |
| 8 | The paper child | hall | T3-H3, T2-H7 | the head that turns is the best picture in the hall |
| 9 | The four corners | hall | T4-2 | the big one for the hall |
| 10 | The message from the coffin | hall | T3-H2 | one lies inside and only knocks |
| 11 | Behind the counter | Counting House | T2-C1, T2-C2 | you lock yourself in to reach the drawer |
| 12 | The stone lantern | grotto | T2-G8 | you put out your only light to look inside |

Seven of them are long tasks for one person (1 to 4, 8, 11, 12), so even four players get different ones. **Build first:** 1, 2, 3 and 5, all on the stage. The cellar takes the idea of hearing and seeing your friends above you, and the family house gets its own tasks from Antigravity's list.

## How a night ends: "Do not look back"

Compared: "Do not look back" and "Borrowed fire" in [the-gate.md](the-gate.md), and "Hold the Bar" in `antigravity-gate-review.md` on `ag/round-eleven-gate-review`.

**Why this one**

- One rule, one movement: turn round or do not. Players already know it from tasks where they turn their back, and nobody needs a menu.
- The last moment is frightening by itself: your name, quietly, behind you.
- "Hold the Bar" is a strong scene, but it lets two converted players choose each other, which Caleb ruled out. With many silent players it also needs a second choice as a backup, and that is hard to explain at the end of a night.
- "Borrowed fire" is too safe with many players, or feels like musical chairs once repaired.

**Three changes**

1. **Nobody chases anybody.** There are as many marked stones round the burner as players. Whoever steps on one stays on it. After 20 seconds the drum puts everybody else on what is left. Antigravity saw this problem.
2. **Both times with the ghost get harder:** about 2 of 10 people should manage the long one, and 7 of 10 the short one.
3. **The flame's sign is the light on the ground,** not the small flame. Also from Antigravity's review.

**What was tried.** Antigravity found that looking back blindly can beat knowing half of the others, and proposed to make only the long time harder (20 of 100 instead of 35). I ran `sim/circle.js` again: that alone does not repair it. How often a friend gets home:

| Players, converted | Long time harder only: looks blindly / knows half | All three changes: looks blindly / knows half |
| --- | --- | --- |
| 4, 1 | 42 % / 79 % | 37 % / 71 % |
| 4, 2 | **80 %** / 70 % | 54 % / 61 % |
| 6, 2 | 52 % / 77 % | 40 % / 69 % |
| 6, 3 | **78 %** / 71 % | 50 % / 63 % |
| 8, 4 | **76 %** / 71 % | 48 % / 64 % |

6,000 rounds each, `SHORT` 0.70 and `LONG` 0.20. For the stones the simulation takes the worst case, an order left to pure chance. **What stays weak:** when only one friend is left (2 players with 1 converted, 3 with 2, 4 with 3), looking back is still the best choice, about 70 %. The game does not tell them that they are alone, so this may be fine. Whether real people manage 2 and 7 of 10 has to be tried on phones.

## The cellar and well

Antigravity models it as its first 3D room, after its plan has been reviewed. It starts with a rough version and one finished corner. Only if that holds up next to the Counting House does it go on.

## Upstairs

Antigravity plans the daughter's room, the eldest son's room and the sheet loft in detail. Nobody models them yet: the game knows one floor, and downstairs comes first.
