# Know It All

**Players:** 2 to 8   **Modes:** pass the phone, own phones (room code), computer players
**Owner:** Antigravity (end-to-end)

A fast bilingual (English & Chinese) trivia show. Every player answers the same four-choice question before the studio clock runs out — faster correct answers earn bigger speed bonuses.

## Rules (what the engine implements)

- A match lasts **10 rounds** by default (options: `5`, `10`, or `15` rounds), drawing non-repeating questions from a bank of **200 original verified questions** across 8 categories (`science`, `geography`, `history`, `arts`, `math`, `sports`, `food`, `tech`), each rated difficulty `1` to `3` in both English and Chinese.
- During the `question` phase, every player selects one of four choices (`0..3`) before the 15-second clock expires (`{ type: "answer", choice, ms }`). Each player may answer only once per round.
- The correct answer stays hidden in engine state and out of every `view(state, p)` until the round moves to `reveal` (either when everyone has answered or when the timer sends `{ type: "timeUp" }`).
- **Scoring**: A correct answer earns `500` base points plus up to `500` speed bonus (`500 + Math.round(500 * (1 - ms / 15000))`). Wrong or unanswered rounds score `0`.
- After `reveal`, advancing (`{ type: "next" }`) starts the next question until all rounds finish (`over`). Highest total score wins.

## Theme: Studio Spotlight Stage

Deep studio plum backdrop, spotlight gold headers, electric mint & magenta choice tiles, and crisp bilingual typography supporting English, Chinese (中文), or Both simultaneously.

| | |
|---|---|
| Background | `#1B102E` |
| Surface | `#2A1A45` |
| Text | `#FAF6FF` |
| Spotlight Gold | `#FFD23F` |
| Mint Accent | `#2CEAA3` |
| Magenta Accent | `#FF4D8D` |
| Display font | Syne (Google Fonts) |
| Body font | Inter & Noto Sans SC (Google Fonts) |

This theme belongs to this game alone. Includes a small **Games** link (`href="../../"`) in the corner styled as a studio badge.

## Screens

- Setup (2–8 players, rounds 5 / 10 / 15, language toggle: English / 中文 / Both)
- Pass-the-phone gate (local mode only, so players don't see each other's picks before reveal)
- Live question stage: category & difficulty badge, 15-second countdown bar, bilingual prompt, 4 large answer tiles (≥ 44 px), answered status chips
- Round reveal: correct answer highlighted, per-player picks, speed points earned, live leaderboard
- Final podium & Game Over
- How to Play sheet and Settings sheet (language switcher, sound, reduced motion, restart)

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { rounds: 10, lang: "both" } }
```

Phases: `question` → `reveal` → … → `over`

`view(state, p)` returns (right answer omitted during `question`!):

```
{
  id: "quiz", phase, me, names, round, totalRounds, lang,
  scores: [int],
  question: { id, category, difficulty, en, zh, choicesEn, choicesZh },
  answered: [boolean],
  myChoice: int|null,
  reveal?: { answer, picks: [int|null], gained: [int], times: [int|null] },
  winner: int|null, winners: [int]
}
```

Actions accepted by `act(state, p, action)`:
- `{ type: "answer", choice: 0..3, ms: 0..15000 }` (in `question`)
- `{ type: "timeUp" }` (in `question`)
- `{ type: "next" }` (in `reveal`, by seat 0)

Events returned from `act`:
- `answered { player }`
- `revealed { round, answer, gained }`
- `gameOver { winner, winners, scores }`

Hidden information: The correct answer index and other players' choices during `question` phase.

## Content

`games/quiz/content/questions.json` (+ built `questions.js`): 200 verified original questions across 8 categories (25 each), difficulty 1–3, in both English and Chinese.

## Art

Image prompts in `assets/games/quiz/manifest.json`. The game renders a vivid studio stage with pure CSS/SVG and zero art dependencies.

## Definition of done

1. Works at 360 px wide, no sideways scroll, tap targets ≥ 44 px, visible keyboard focus, respects `prefers-reduced-motion`.
2. Engine passes `node tools/test-engines.js quiz` and `node games/quiz/test-engine.js` (200-question bank validation, answer privacy before reveal, rejecting duplicate answers, speed scoring, `timeUp`, bot accuracy ~45% / ~70% / ~88%).
3. Room mode works via `RoomShell.boot("quiz", ...)`.
4. Fixtures exist for `question`, `reveal`, and `over`.
