# Design doc: the manor horror game

The short version, and where the full design lives. Each fact is written in one place only, so change it there, not here.

**One Too Many 多一个人** is a co-op horror escape game for 2 to 4 friends, each on their own phone, in the manor of 子夜深宅 (Midnight Manor). Friends find things and finish errands without talking: you only see your sign in a friend's light. A ghost walks only while nobody looks at it, and whoever is caught secretly works for it.

## What it must be (Caleb)

- Really, really scary, and scariness is never traded for more tasks or replay.
- Several players working together, escape room style, played without talking.
- A different night each time, drawn from one connected manor. Since 25 December: **one long night** instead of three, with one long task for each player and one answer at the gate: who is no longer human, or nobody? Right, you go home. Wrong, you stay and it goes home in your place. No points ([one-long-night.md](one-long-night.md), not built yet).
- Phone first. Ideas too big for a phone are kept for a computer version.

## The pages

| For | Read |
| --- | --- |
| Rules of a night as played today, opening, endings | [one-too-many.md](one-too-many.md) |
| The plan for one long night, with ideas for helping and pretending to help | [one-long-night.md](one-long-night.md) |
| Setting, suspects, tone | [setting.md](setting.md) |
| Errands, room by room | [tasks.md](tasks.md). Antigravity's larger pool (branch `ag/round-eleven-tasks-brainstorm`) is sorted in [review-of-antigravity-tasks.md](review-of-antigravity-tasks.md), proposals until Caleb picks |
| How the regions join | [connected-manor.md](connected-manor.md) |
| Living room, bedrooms and servants' room: who lived here, map, rooms, how the work is split | [living-quarters.md](living-quarters.md), ready to model |
| What can be touched, and the data a room must give | [objects.md](objects.md) |
| What the 3D scenes can and cannot do | [scenes.md](scenes.md) |
| Ideas kept for a computer version | [computer-version.md](computer-version.md) |
| The next game, Two Houses 阴阳宅 | [two-houses.md](two-houses.md), [review-of-gemini-two-houses.md](review-of-gemini-two-houses.md) |
| The city around the manor: nine quarters behind gates that are locked at night, and the manor is one of them (Caleb, 27 December). City nights come beside the manor nights, which stay as they are. Put together from pieces that are modelled once, in rich and poor, older and newer versions (Caleb). The pieces are neutral and the fear is a layer on top: other modes shall play in the same city later (Caleb). **Made for a computer first, very realistic, and the phone gets a lighter copy of the same pieces** (Caleb, 27 December). Decided; one sample house is modelled | [town.md](town.md), with two maps, and [town-pieces.md](town-pieces.md) |
| The nine dynasty cities, Shang to 1910, with living people, every building open. Taken over from Winner on 31 December | [handover-cities.md](handover-cities.md) |
| Work, money and saved worlds for the people of the cities, each with an owner who invites friends. **Decided on 31 December, parts 1 to 3 are built, with 51 goods, 31 new occupations, a stall of one's own and townspeople who speak** | [living-world.md](living-world.md) |

How rooms are made to look real: `experiments/manor-stage-3d/ROOMS.md` and `MATERIALS.md` on branch `ag/round-eleven-manor-look`. How the people are made: `docs/manor-horror/characters.md` on `ag/round-eleven-characters`.

## Where the code is

| Part | Files |
| --- | --- |
| Rules, errands, scares, words | `games/toomany/engine.js`, `tasks.js`, `scares.js`, `words.js` |
| The page | `games/toomany/index.html`, `src/` |
| Server side of positions | `server/where.js` |
| Two Houses rules (started) | `games/twohouses/` |

A new rule goes into the rules files, never into the page alone, so that a computer version can share it.
