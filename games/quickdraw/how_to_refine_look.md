# Quick Draw Duel: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Neon Laser Table theme: `#0A0F1C` black, `#FF2E63` hot pink, Bungee.

## What I saw (2026-12-16)

- The four corner pads and the central signal circle work well for a shared phone. Text on the top pads is upside down so the players opposite can read it (good).
- The decoy ("FAKE! Decoy — don't tap") and true green are both glowing circles; the decoy is pink, the true signal green. The difference is clear, but there is no build-up before the signal.
- "Vex struck first! Reaction time: 218 ms" is a card. Who tapped too early is not shown on the pads.

## P0: playability

1. **Pad feedback.** When a player taps: their pad flashes and shows their reaction time on the pad itself (rotated for the top pads). A false start marks the pad red with "TOO EARLY" and locks it.

## P1: the table

- A dark table with a faint hex grid and scanlines. Laser lines run from the centre to each pad and light up on the signal.
- Pads with a neon tube border (double stroke with blur), a glass fill, and the player's name in the display font.

## P2: motion, sound, feedback

- Build-up: a low hum rises and the centre ring breathes faster before a signal; decoys flicker in with a glitch effect.
- True signal: lasers fire to every pad; the winner's laser stays and the pad explodes with sparks.
- Haptic on every tap (10 ms) and a strong pattern for the winner.

## Done when

- [ ] Every pad shows its own result and false starts.
- [ ] The signal has a build-up and lasers; the winner's moment is big.
- [ ] Reduced motion; 360 px; `node games/quickdraw/test-engine.js` passes.
