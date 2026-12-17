# Bank or Bust: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Copper Foundry Vault theme: `#18161B` iron, `#E07A47` copper, Archivo Black.

## What I saw (2026-12-16)

- Dark panels, copper accent, brass dice drawn by `dieSvg` on a teal tray. It is clean but flat, and it does not feel like a vault or a foundry.
- **Dice never roll.** Tapping Roll swaps in new faces instantly. Selected dice get a white outline only.
- "Lock +150", "Bank +150" and the unbanked haul change silently. A bust shows a message; the tray does not react.
- The setup screen leaves a large empty space above the Open the Vault button.

## P0: playability

1. **Scoring clarity.** When dice are selected, group them visually into the scoring set (they slide together and a small label "Three 2s · 200" appears under them). Unselectable dice dim to 50%.
2. **Bust.** On a bust, the tray flashes red, the dice crack (a jagged line overlay), the haul counter drains to 0 and a "BUST" stamp drops in. Players must see the loss, not read it.

## P1: the vault

- The tray as a riveted copper box: a metal gradient, rivets in the corners, an inner shadow, and felt at the bottom.
- Brass dice: a metallic gradient (highlight top-left, darker edges), engraved pips (dark with a 1 px light lower edge), and a contact shadow.
- The banked score as a vault counter (mechanical digits with a slot frame) for each player; the target shown as a progress bar across the top of the vault door.
- A subtle background of riveted plates (repeating radial gradients for rivets).

## P2: motion, sound, feedback

- **Roll:** dice tumble across the tray (each with its own path, rotation and two small bounces, 500–700 ms) and settle. Sound: a rattle and clacks. Haptic `[10,30,10]`.
- Locking: selected dice slide to a "locked" shelf above the tray and stamp in place.
- Banking: coins pour into the player's vault counter (R8 count-up with digit roll); a heavy "clunk" sound.
- Winner: the vault door swings open with a glow.

## Done when

- [ ] Dice tumble and settle; locked dice move to their shelf.
- [ ] Busts and banks are big, unmistakable moments.
- [ ] The tray and dice look like copper and brass objects.
- [ ] Reduced motion; 360 px; `node games/bank/test-engine.js` passes.
