
# Notes from the look refresh

## Where the doc and BRIEF differ from the code

- **Scoring.** The help sheet and `fixtures/reveal.json` said spotting the fib is worth +2. The engine gives +1 per player who spots it, and +1 to the storyteller for each player fooled. The help sheet now says +1. The fixture still shows +2 deltas (fixtures are left as they are).

## Page-only state

- Which tickets have been scratched is kept per round in `sessionStorage` (`partygames.fib.scratch.v1`), so a refresh keeps the revealed tickets. A half-scratched strip starts over after a refresh. Each phone in a room scratches its own tickets.
- A refresh during writing or voting now shows the pass-the-phone gate for the player whose turn it is, instead of opening their screen.
