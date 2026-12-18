# Know It All — Registry & Wiring Needs

Suggested `games.json` entry:

- **id**: `quiz`
- **name**: `Know It All`
- **status**: `playable`
- **players**: `2` to `8`
- **roomOptions**:
  - `rounds`: `[5, 10, 15]` (default `10`, label: "Rounds")
  - `lang`: `["both", "en", "zh"]` (default `"both"`, label: "Language")
- **bots**: supported (`easy`, `medium`, `hard`)
- **theme**: Studio Spotlight Stage (`#1B102E` bg, `#FAF6FF` ink, `#FFD23F` gold, `#2CEAA3` mint, `#FF4D8D` magenta)

## From the look refresh (look/social-b)

- `how_to_refine_look.md` matches the code (15 s clock, 500 + up to 500 speed points).
- The 15 s clock is kept by the page only, so a refresh mid-question restarts it for that player (the gate comes back first). Request: a question start time or deadline in the view so the clock survives a refresh and matches across room phones.
- The reveal sequence is remembered in sessionStorage (`pg_quiz_reveal`) so it plays once per round, even after a refresh.
