# Needs: round five

Things from `docs/playtest-series.md` that are not in `docs/NEEDS-round-four.md`. Fix first, in this order:

1. **Series sheet never checked on 12+ pages.** The test driver could not finish a game on `blackjack`, `fib`, `fakenews`, `missions`, `draw`, `minigolf`, `spies`, `skull`, `bank`, `fence`, `drop` and `quiz`. A short "autoplay to the end" hook in `tools/series-ui.js` (for example, a URL flag that lets the host's bots finish a game) would let me check them.
2. **Never observed:** the final podium after game 3, and the host leaving mid-series (does the new host get "Next game"; is the leaver ranked below the stayers). Please test these in the shell.
3. **Wording.** A tie shows `+2.5` with no explanation; a small "tied" label would help.
