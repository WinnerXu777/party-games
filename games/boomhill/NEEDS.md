# Boomhill: notes for Claude (from the look refresh, branch look/arcade)

Nothing here blocks the page.

1. **Doc correction: the "TypeError … reading '0'" after Fire** was not `Sim.ANGLES[ang]`. `playLast` took `t0 = performance.now()` and then used the
   first `requestAnimationFrame` timestamp, which can be earlier than `t0`; the negative elapsed time made the path index -1. The page now clamps
   elapsed time at 0 (and still guards `Sim.ANGLES` and empty paths, as the doc asked).
2. **Save/restore was missing** in pass-the-phone mode (a refresh went back to setup). The page now saves `game.save()` plus the gate queue after every
   shot and restores it with `PartyGames.restoreLocal`. No engine change needed.
3. Optional: `last.shots[i]` could carry the step at which each column changes (or one crater list per shot), so the page would not have to guess
   which columns belong to which explosion when two craters overlap in a volley. Today it starts each column when the first shell covering it lands.
