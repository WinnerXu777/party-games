# Calculate 24: notes from the look refresh (2026-12-17)

## Doc vs code

- The doc says the cards are "about 160 px tall". At 390 px they were 2 × 2 cards about 205 px tall. They are now 4 in one row, about 96 × 128 px. The cards, the operators, Undo/Reset/Hint/Skip, the step being written and the last steps all fit at 390 × 844. The steps end about 700 px down.
- There is no `engine.js` and no test file for this game (it is a solo puzzle, and the solver is inside the page), so there was no test to run. I checked it by playing it in Playwright: a wrong finish, Reset, one step, a refresh, then a solve.
- The page only saved stats (`calc24`), so a refresh dealt a new puzzle. The current puzzle, steps, clock and message now save to `calc24.game` and come back after a refresh.
- Before, Reset after a solve let you solve the same cards again and count it twice. Now it doesn't count.
- The sound and vibration settings live behind the gear (`calc24.prefs`).
