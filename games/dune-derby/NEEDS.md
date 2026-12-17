# Dune Derby: notes from the look refresh (2026-12-17)

## Doc vs code

- The doc says camels are "about 30 px". At 390 px the board cell was 62 px and the camel 57 × 32 px. The camels are now drawn 1.12 × the cell (about 70 × 40 px), so they overlap the tile edges slightly. The 6 × 4 loop still fits the width. A 4 × 6 portrait loop would make cells larger but would mean moving every track position, so I did not do that.
- The doc says the pass-the-phone toast "sits on top of the board's top row". It now has its own row between the player cards and the turn line, so it never covers the board.
- The rolled dice values are not in the game state. The page records them from `roll` events to show on the sand dice in the oasis tray, and resets them when a leg ends.
- There was no local save, so a refresh lost the race. A pass-the-phone race now saves to `dd-save-v1` and comes back after a refresh. The demo and room games are not saved.
- The ? / ✕ buttons were 36 px. They and the new settings gear are now 44 px. Below 430 px wide the "Dune Derby" title in the top bar is hidden to make room.

## Requests (not blocking)

- A `rolled` map (die → value for this leg) in the state/view would let the dice tray show real values after a refresh and in rooms that were joined mid-leg.
