# Hot Take Meter: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Late-Night Studio theme: `#1B1035` studio purple, `#FF9F1C` orange, Bangers.

## What I saw (2026-12-16)

- The meter is drawn on the setup screen but not used in the reveal, which shows a three-colour bar (20% / 20% / 60%) and a list.
- Stance buttons use emoji (🔥 🤔 ❄️).
- Gates and voting are cards on a dark gradient.

## P0: playability

1. **Use the meter for the reveal.** Sweep the needle from left to the room's result position, with the three zones (Agree / Depends / Disagree) on the dial and the majority zone lighting up.

## P1: the studio

- A TV studio set: a backdrop with a city skyline at night through a window, an "ON AIR" sign that glows, desk lights.
- The take shown on a studio screen (a rounded rectangle with scanlines).
- Stance icons drawn in SVG (flame, thinking bubble, snowflake) in the theme colours.

## P2: motion, sound, feedback

- The needle sweep with a rising tone; the majority zone flashes; players who predicted right get "+N" pops next to their names.
- The ON AIR sign flickers on at the start of each take.

## Done when

- [ ] The reveal uses the meter with a needle sweep.
- [ ] The studio set gives the screens a place; icons are drawn.
- [ ] Reduced motion; 360 px; `node games/hottake/test-engine.js` passes.
