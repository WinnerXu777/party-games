# Glowpath: notes from the look refresh

- **The doc says there is no swipe input. There was:** swipes (26 px across, 34 px up) and tap-to-jump were already on the canvas. Both thresholds are now 24 px, as the doc asks.
- **Save/restore** was missing for pass-the-phone. The page now saves after every finished run (`glowpath.v1.save`, holds `{ game, turn }`). A refresh comes back to the next runner's gate, or to the standings. A run cut short by a refresh starts again from that runner's gate.
- **Sound** used to be off at the start of every visit ("Sound off" chip). It now uses the remembered settings sheet (sound and vibration) behind the gear in the top-right corner.
