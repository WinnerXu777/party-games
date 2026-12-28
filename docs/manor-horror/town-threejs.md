# The town made with three.js code

**Status, 28 December 2026.** Winner's decision: houses, streets and scenes are made by three.js code in the browser, people are still made in Blender. This changes how the pieces of [town.md](https://github.com/WinnerXu777/party-games/blob/round-eleven-manor-horror/docs/manor-horror/town.md) are made, not which quarters there are.

## Why

The same two houses and street were made both ways (`experiments/threejs-compare`, `claude/project-thread-y6frns`):

| | three.js code | Blender |
| --- | --- | --- |
| Download | 7 MB | 60 MB |
| Triangles | 1.6 million | 6.0 million |
| Weak | faces, hands, cloth | size, and a build step |

The piece-by-piece way stays: a wall, roof, door or window is a small piece of code with settings, and a house is a list of pieces. Only landmarks, curved ground and one special object a street have a shape of their own.

## What is made

| | Canal Street | Street trial |
| --- | --- | --- |
| What | the whole street with canal, bridge, watchtower, inn hall and dye yard, by day and in the evening | two houses, Blender people walking, doors, pots to throw, a porter to punch |
| Code | `experiments/canal-street`, `claude/project-thread-t1htwq`, da969b6 | `experiments/street-trial`, `claude/project-thread-y6frns`, bd905cb |
| Download | about 8 MB | about 35 MB |
| Drive, in `partgameassets/town` | [canal-street](https://drive.google.com/drive/folders/1b-DQZlRHc299v8L-_BOsMDyJF6GbQ88I) | [street-trial](https://drive.google.com/drive/folders/1NLDU12lyHtgxvTxGulyBlikS6vNg3R4y) |
| Not there yet | people, sounds, doors that open, rooms other than the inn hall | going inside, hitting anybody but the porter |

- **Falls:** recorded ones are the normal ones. Physics (Rapier) is for special moments, such as falling off a roof.
- **Speed:** Winner's phone showed 50 to 54 pictures a second on 28 December. Which of the two pages it was is still open.
- **Next:** a richer Canal Street for computers, with better light. The phone version stays.

## The test site

A free site at Render, apart from the one of the party games. It serves the folder `town-site/` of `claude/project-thread-cbwu7p`, which holds the finished pages; how to put up a new version is in its README. The address is not written here, because this repository is public.

All free sites of the account share 5 GB of downloads a month (December 2026). When that is used up they stop until the next month.
