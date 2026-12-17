# Refine-the-look playbook

Shared rules and recipes for the `games/<id>/how_to_refine_look.md` files. Read this page once, then work through one game's file at a time. Each game file says what is wrong with that game and what "done" looks like; this page says how to do the parts that repeat.

The audit behind these files was done on 2026-12-16 by playing every game in a 390 × 844 phone viewport (setup, pass-the-phone gate, play, results, and every fixture phase). 3D Manor (`experiments/manor-stage-3d/`) is out of scope.

## What "sketchy" meant in the audit

The same problems came up in almost every game:

1. **Flat scenes.** Play surfaces are one flat colour with thin outlines. Nothing has depth: no shading, no texture, no shadow under pieces. This is the biggest single reason the games look unfinished.
2. **Things teleport.** Dice change faces instantly, cards appear in hand, scores jump, stones jump pits, a golf ball zips along its path in a few frames and then sits in the cup with no drop. Of the 65 game pages audited, 47 have no `@keyframes` at all and 49 never call `requestAnimationFrame`.
3. **No arrival moments.** Winning a hole, a round or the match shows the same flat card as any other state. No celebration, no count-up, no emphasis.
4. **Half-empty screens.** Pass-the-phone gates and many play screens are a small card at the top of the page and a big empty area below. The play area should be the hero and fill the screen.
5. **Input that stops at a border.** Drag-to-aim works only inside the canvas, so you run out of room near an edge (Putt Garden, Boomhill).
6. **No touch feedback.** No haptics anywhere (`navigator.vibrate` is used 0 times). Eighteen games have no sound at all (Ballpark, Boomhill, Bullseye Breeze, Bump Island, Calculate 24, Once Upon a Chain, Claimstake, Dune Derby, Gomoku, Lantern Hunt, Lonely Number, Midnight Manor, Muse, Scramble Sprint and the network prototypes).
7. **Blurry canvases.** Some canvases ignore `devicePixelRatio` (Putt Garden, Ghost Gallery, Laser Tag Maze, Paintball Peek, Torchkeep).

## Ground rules (do not break these)

- **Stay in one game's folder.** Change `games/<id>/index.html`, plus new files next to it if the page gets too big (for example `games/<id>/look.js`, `games/<id>/look.css`). Do not change `engine.js` rules or `view()` fields, `BRIEF.md`, `platform/`, `docs/`, `tools/`, or another game. If you need something new from the engine, write it in `games/<id>/NEEDS.md`.
- **Keep the game's own theme.** Use the colours and fonts in the game's `BRIEF.md` (or the `:root` variables already in the page). Do not copy another game's look and do not use the home page's white theme.
- **Vanilla only.** HTML, CSS and JS with no build step and no frameworks. The only outside host allowed is Google Fonts. Everything new is drawn with CSS, inline SVG or canvas. If `assets/games/<id>/generated/` has art, you may use it, but no game should depend on art that is not there.
- **Keep what works.** Keep room mode (`?room=`, `RoomShell`, `PartyGames.loadSession`), save/restore, the fixture-preview bar, the **Games** link, `#btnStart` (shared CSS pins it to the bottom), and every element id the page's own code or `platform/ui.css` looks up.
- **Phone first.** 360 px wide with no sideways scroll, touch targets of at least 44 px, visible keyboard focus. Every animation must collapse to an instant state change under `prefers-reduced-motion: reduce` and under the game's own "Reduced motion" setting when it has one.
- **Engine tests still pass.** Run `node games/<id>/test-engine.js` (Dune Derby also has `test-platform.js`). A look change should never touch them.

## The polish baseline

Every game file assumes these. Its own "Done when" list adds the game-specific items.

1. **Three layers of depth on the play surface.** (a) The backdrop: a gradient plus a faint texture (recipe R7). (b) The surface (felt, board, lawn, paper, ice): an inner shadow at the edges, a slight highlight on top, and a material (grain, weave, speckle). (c) The pieces: each has a soft drop shadow, a highlight on its lit side and a darker rim. Choose one light direction (top-left) and use it everywhere.
2. **Every state change moves.** Screens enter with a 180–250 ms fade and slide (R5). Pieces travel from A to B instead of appearing (R2 for DOM, R3 for canvas). Numbers count up (R8). New items pop in with a small overshoot. Removed items fade out.
3. **Every input answers.** A pressed state on every button, a light haptic on taps (R4), a short sound when the game has sound, and a shake plus inline message for invalid moves (R9), not only a red banner at the top.
4. **Big moments are big.** Round or hole won, bust, bluff called, game over: a full-width banner in the game's display font, a themed particle burst (R6), a sound sting, and a vibration pattern. The results screen shows ranks with the winner on top and animates into place.
5. **The play area is the hero.** On play screens, size the board, table or canvas from the viewport (`min(…, 62dvh)`, and so on) so the main action fits on a 390 × 844 screen without scrolling. The main action button sits at the bottom in thumb reach.
6. **Pass-the-phone gates fill the screen.** A full-height themed "curtain": a large name in the display font, a small illustration in the game's style (cup, sealed envelope, curtain, phone-in-hand), and the button at the bottom. Today most gates are a small card at the top with half a screen of nothing under it.
7. **Icons are drawn, not emoji, where they matter.** Emoji look different on every phone. Replace emoji used as game pieces or key icons with inline SVG in the game's palette. Emoji in passing text can stay.
8. **Type.** Display font for titles, big numbers and banners; `font-variant-numeric: tabular-nums` on scores and timers; body text at least 14 px on phones.
9. **Canvas is sharp.** Size every canvas backing store by `devicePixelRatio` (R1).

## Recipes

Copy these into the game page (or a `look.js` next to it). Rename freely.

### R1. Sharp canvas

```js
function fitCanvas(cv, ctx) {
  const r = cv.getBoundingClientRect(), dpr = Math.min(3, window.devicePixelRatio || 1);
  cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);          // draw in CSS pixels from here on
  return { w: r.width, h: r.height };
}
new ResizeObserver(() => { fitCanvas(cv, ctx); draw(); }).observe(cv);
```

Keep the canvas element alive between renders. Do not rebuild it with `innerHTML` on every state change, or animations restart and the screen flickers.

### R2. DOM pieces that travel (FLIP)

```js
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.body.classList.contains("reduced-motion");
function flip(el, fromRect, ms = 320) {
  if (reduced() || !fromRect) return;
  const to = el.getBoundingClientRect();
  el.animate([{ transform: `translate(${fromRect.left - to.left}px,${fromRect.top - to.top}px)` }, { transform: "none" }],
             { duration: ms, easing: "cubic-bezier(.2,.8,.2,1)" });
}
// before re-render: const before = el.getBoundingClientRect();   after: flip(newEl, before)
```

Use it for cards going from hand to pile, chips to pot, stones between pits, tiles into a timeline, and votes onto a tally.

Most pages re-render with `$app.innerHTML = …`, so the old element is gone when the new one appears. Give every moving thing a stable `data-key` (a card id, `pit-3-stone-2`, a player seat) and wrap the render:

```js
function renderKeyed(root, renderFn) {
  const before = new Map([...root.querySelectorAll("[data-key]")].map(e => [e.dataset.key, e.getBoundingClientRect()]));
  renderFn();
  root.querySelectorAll("[data-key]").forEach(e => flip(e, before.get(e.dataset.key)));
  // a key that is new: pop it in; a key that vanished: clone the old node into a fixed overlay and fade it out at its old rect
}
```

The same wrapper also keeps focus: note `document.activeElement.dataset.key` before the render and focus the same key after.

### R3. Tweens on canvas

```js
const ease = { out: t => 1 - Math.pow(1 - t, 3), inOut: t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2,
               back: t => 1 + 2.7*Math.pow(t - 1, 3) + 1.7*Math.pow(t - 1, 2) };
function tween(ms, fn, done) {
  if (reduced()) { fn(1); done && done(); return; }
  const t0 = performance.now();
  (function step(now) { const k = Math.min(1, (now - t0) / ms); fn(k); k < 1 ? requestAnimationFrame(step) : done && done(); })(t0);
}
```

Play a path the engine returns (golf ball, shell, puck) **by time, not by frame count**: pick a speed in game units per second, so short putts are short and long ones are long. Slow down over the last 15% of the path.

### R4. Haptics

```js
const buzz = p => { try { if (prefs.vibrate !== false && navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
// tap: buzz(8)   good: buzz([12, 40, 12])   bad: buzz([40, 30, 40])   big win: buzz([20, 60, 20, 60, 60])
```

Add a "Vibration" on/off row next to the sound toggle in the settings sheet. iOS Safari ignores `vibrate`; that is fine.

### R5. Screen entrance

```css
@keyframes enter { from { opacity: 0; transform: translateY(10px) scale(.985); } to { opacity: 1; transform: none; } }
.screen-enter { animation: enter .22s cubic-bezier(.2,.8,.2,1) both; }
@media (prefers-reduced-motion: reduce) { .screen-enter { animation: none; } }
```

Add the class to the screen's root after each render that **changes the phase**, not on every re-render, or the screen jitters on each tap.

### R6. Themed particle burst

A small fixed canvas overlay, about 120 particles, 1.4–1.8 s, gravity plus drag, removed when done. Particles take the game's own shapes and colours: petals and grass for Putt Garden, sparks for Fireworks Sky, chips for the card tables, paper scraps for newsprint games, embers for Glowpath. Skip it entirely under reduced motion and show a static banner instead.

### R7. Texture without images

```css
--noise: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .08 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
.surface { background: var(--noise), radial-gradient(120% 80% at 30% 0%, var(--surface-hi), var(--surface)); }
```

Felt: noise plus a radial vignette. Wood: `repeating-linear-gradient` grain under noise. Paper: noise plus a warm edge vignette. On canvas, make a 128 px pattern once with random dots (`ctx.createPattern`) and fill with it.

### R8. Count-up

```js
function countUp(el, from, to, ms = 600) { tween(ms, k => { el.textContent = Math.round(from + (to - from) * ease.out(k)); }); }
```

### R9. Invalid move

```css
@keyframes nope { 20%,60% { transform: translateX(-6px); } 40%,80% { transform: translateX(6px); } }
.nope { animation: nope .32s; }
```

Shake the thing that was tapped, show the reason next to it for about 2 s, and `buzz([40,30,40])`.

### R10. Drag-to-aim that never hits a wall

```js
surface.addEventListener("pointerdown", e => {
  if (!canAim) return; e.preventDefault(); surface.setPointerCapture(e.pointerId);
  const start = toGame(e); aiming = { start, cur: start };
  const move = ev => { aiming.cur = toGame(ev); draw(); };
  const up = ev => { surface.removeEventListener("pointermove", move); surface.removeEventListener("pointerup", up); surface.removeEventListener("pointercancel", up);
                     const pull = vecFrom(aiming); aiming = null; if (ev.type === "pointerup" && pull.len > DEADZONE) shoot(pull); else draw(); };
  surface.addEventListener("pointermove", move); surface.addEventListener("pointerup", up); surface.addEventListener("pointercancel", up);
});
```

- `toGame(e)` converts client coordinates to game units **without clamping** to the canvas rectangle. Pointer capture keeps delivering moves when the finger leaves the canvas.
- Measure the pull from where the finger went down, not from the ball, so a drag can start anywhere on the surface. Cap the length (`Math.min(len, MAX_PULL)`) and show it: a rubber band from the ball, a power ring that goes green → amber → red, and the aim line in front.
- Dragging back inside a small dead zone cancels. Releasing shoots. Keep the sliders or buttons as an accessible alternative, folded into a "Fine tune" row.
- Set `touch-action: none` on the surface so the page does not scroll while aiming.

### R11. Sound

Most pages already have a small Web Audio `tone()` helper. Pages without sound copy one from another game's script. Sound is a mechanism, not a look, so sharing the helper is fine. Every page needs a sound toggle that is remembered, and audio must only start after a user gesture.

## How to work and how I will check

1. Pick a game. Read its `how_to_refine_look.md`, its `BRIEF.md` and its page.
2. Take "before" shots: `python3 -m http.server 8000`, then `node tools/look-check.js <id> /tmp/look-before`. Add `FIXTURES=1` to shoot every fixture phase, and `REDUCED=1` to check reduced motion.
3. Do the P0 items first (playability), then P1 (the look), then P2 (motion and feedback).
4. Take "after" shots the same way. The report must show `overflow360: 0` and no errors.
5. Run the engine test for that game.
6. Commit per game on the branch you were given, with a message like `Putt Garden: time-based shot playback, cup drop, drag anywhere, 3D rails`. Do not merge to `main`.

When I review, I take before/after shots, play one full round by hand at 390 × 844 and at 360 × 740, toggle reduced motion, and go through the game's "Done when" list plus the baseline above.

## Suggested order

The biggest gains are in the games people touch and watch most:

| Tier | Games | Why |
|---|---|---|
| 1: action and physics | minigolf, boomhill, breeze, bumpisland, brolly, glowpath, pennant, ridgeleap, skidway | Canvas scenes where motion and feedback make the game. Putt Garden first. |
| 2: boards and tables | dice, bank, bluff, eights, holdem, blackjack, blind, mancala, drop, hex, gomoku, claim, fence, ultgrid, circuit, deepsea, fleet, lantern, auction, skull | Pieces that should move, deal, roll and flip. |
| 3: timing and reflex | clock, quickdraw, potato, beat, echo, m24, calculate-24, dune-derby | Mostly built; they need arrival moments and juice. |
| 4: word and social | caption, chain, char, clue, dial, doodle, draw, fakenews, fib, hottake, likely, odd, quiz, spies, timeline, wager, wolf, missions, muse, ballpark, lonely, scramble, ladder, manor | Panel UIs: gates, reveals, results and empty space. |
| 5: network prototypes (hidden) | ghostgallery, lasermaze, paintball, torchkeep | Not on the shelf yet. Lighter notes. |
