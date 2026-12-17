# Liar's Dice: notes from the look refresh

- The doc matched the code. No engine changes needed.
- The reveal animation runs once per reveal: a refresh or re-render during the reveal shows the final state (matching dice lit, verdict, the lost die faded) without replaying it.
- The die that "rolls off the table" is picked by the page (the loser's last die that did not match the bid). The engine only says which player loses a die, not which die.
- Settings gained a Vibration toggle next to Sound and Reduce Motion. "Reduce Motion" now also stops the cup shake and reveal sequence (the page sets `body.reduced-motion`).
- `clearSave()` now writes an empty string instead of removing the key; restore already treats an empty value as "no save".
