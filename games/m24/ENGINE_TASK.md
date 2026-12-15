# Engine task: m24

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/m24/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Parse the expression string yourself (no `eval`, no `Function`): digits, + - * / and parentheses; each of the four numbers used exactly once; the value must be 24 (use exact fractions, not floating point).
- Deal hands that are solvable (check with a solver at deal time, so every round has an answer).
- All seats answer at once: `waitingOn` is all seats until someone solves. Pass-the-phone `buzz` is optional. Bots solve with the solver after a delay that depends on level (easy slow). The delay is an action the server performs, so make `botDecide` return a solution only when the view says enough time has passed (`elapsed` in the view, sent via `tick`).
