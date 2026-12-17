# Brolly Dash: notes from the look refresh

- **Save/restore** was missing for pass-the-phone. The page now saves after every finished run (`brolly.v1.save`, holds `{ game, turn }`). A refresh comes back to the next runner's gate, or to the standings if everyone has run. A run cut short by a refresh starts again from that runner's gate: a run is real-time, so it can't continue mid-air.
- **Sound** used to be off at the start of every visit, toggled by a "Sound off" chip. It now uses the settings sheet (sound and vibration), which is remembered like the other games. The sheet is behind the gear in the top-right corner.
- The draw loop is handed `ArcadeClient.clock` time, not `performance.now()`. The look's own effects (particles, vignette, umbrella opening) use `performance.now()` so they don't depend on the synced clock.
