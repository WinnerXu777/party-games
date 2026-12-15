# Genre ideas — Wave 2 (clock-powered & zero-art)

Follow-up to `docs/genre-ideas.md`, written after `d741f48` added server-enforced `deadline(state)` round clocks. Every idea below works with **zero images** (CSS/SVG only), fits 360 px portrait phones, and finishes with a clean `ranking(state)` for series mode.

## Matrix

| # | Idea | Genre | Shape | Clock (`deadline`) | Players | Length | Effort |
|---|---|---|---|---|---|---|---|
| 1 | **Ballpark** | Estimation trivia | B | 20s per question | 2–8 | 5 min | S |
| 2 | **Scramble Sprint** | Word building (unique words) | B | 45s per round | 2–8 | 3 min | S |
| 3 | **Echo Chamber** | Memory & pattern streak | B | 20s per sequence | 2–8 | 4 min | S |
| 4 | **Cipher Crack** | Simultaneous code-breaking race | B | 30s per guess | 2–8 | 6 min | S |
| 5 | **Blink Count** | Visual flash counting | B | 12s answer window | 2–8 | 3 min | S |
| 6 | **Category Blitz** | Scattergories-style letter sprint | B | 45s per letter | 3–8 | 6 min | M |
| 7 | **Split the Pot** | Prisoner's dilemma / negotiation | B | 20s per choice | 3–8 | 5 min | S |
| 8 | **Draft Table** | Micro-drafting & set collection | B | 20s per pick | 3–6 | 7 min | M |
| 9 | **Price Drop** | Dutch-auction clock | A/B | Tick-down clock | 3–8 | 5 min | M |
| 10 | **Falsehoods** | Two truths & a lie (structured) | B | 35s write / 20s vote | 3–8 | 7 min | S |
| 11 | **Pathfinder** | Simultaneous maze-step programming | B | 20s per 3-step plan | 2–6 | 6 min | M |
| 12 | **Rhyme Rush** | Timed rhyming chain | A | 10s per turn | 2–8 | 4 min | S |

## Building first on `ag/round-seven`

1. **`ballpark` — Ballpark** (Estimation Trivia, Shape B + `deadline`): Closest numeric guess wins 3 pts, runner-up 1 pt, exact bullseye +2 bonus; visual number-line reveal.
2. **`scramble` — Scramble Sprint** (Word Building, Shape B + `deadline`): Same 7 letters for 45 seconds; only words nobody else found score.
3. **`echo` — Echo Chamber** (Memory & Pattern, Shape B + `deadline`): 4 glowing pads play a growing sequence; match before the clock runs out to stay alive and build the longest streak.

## Cards for the remaining 9 ideas

- **4. Cipher Crack (B + clock, S):** Everyone races to crack the same 4-colour/digit secret code (Mastermind feedback: exact & misplaced pegs). Fewest guesses wins; 30s clock per guess round keeps everyone moving together.
- **5. Blink Count (B + clock, S):** A 2-second deterministic animation flashes coloured shapes on screen; players enter how many stars appeared within 12 seconds. Closest wins.
- **6. Category Blitz (B + clock, M):** One random letter + 4 categories (Animal, Food, City, Thing). 45 seconds to fill all four; unique answers score 2, duplicate answers score 1.
- **7. Split the Pot (B + clock, S):** Each round a pot of 12–24 play coins sits on the table. Secretly choose **Share** (split evenly with other sharers), **Grab** (take half the pot if you're the only grabber, 0 if 2+ grab), or **Bank** (safe 2 coins).
- **8. Draft Table (B + clock, M):** Simultaneous pass-the-hand micro-draft of 7 symbol cards over 3 rounds; score sets (pairs, runs, majorities).
- **9. Price Drop (B + clock, M):** An item's value is hidden in a range; the asking price ticks down every step — first player to tap **Buy** gets it, profit = value − price paid.
- **10. Falsehoods (B + clock, S):** One player writes 2 truths and 1 lie (or picks from prompt templates); everyone else votes on the lie. Fooling players scores points for the author; spotting the lie scores for guessers.
- **11. Pathfinder (B + clock, M):** Small 6×6 grid with gems and bumpers. Everyone secretly queues 3 directional moves (`U/D/L/R`) simultaneously; all robots execute step-by-step, colliding and grabbing gems.
- **12. Rhyme Rush (A + clock, S):** Hot-seat rhyming chain with a 10-second `deadline` per turn; type a word ending in the target sound without repeating, last player standing scores.
