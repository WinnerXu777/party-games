# Two Truths & a Fib: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Gold-Foil Scratch Ticket theme: `#1D352D` green, `#F4C430` gold foil, Righteous.

## What I saw (2026-12-16)

- The ticket theme is set (A/B/C tickets, gold buttons), but **"Tap to scratch foil" is a button**. The game's whole idea, scratching a ticket, is not something you can do.
- Tickets are dark green cards with a yellow border.

## P0: playability

1. **Real scratching.** Cover each ticket's verdict with a gold foil layer drawn on a canvas; scratching with a finger erases it (`globalCompositeOperation = "destination-out"`, a round brush). When about 55% is cleared, reveal the rest automatically. Keep "Scratch all" as a button and for reduced motion and keyboard users.

## P1: the tickets

- Tickets with a printed look: perforated edges (a dotted mask), a serial number, a guilloche pattern (fine sine-wave lines) in the background, and a big letter A/B/C.
- Foil with a metallic gradient and a fine diagonal sheen that moves slightly.

## P2: motion, sound, feedback

- Scratching makes a scratchy noise and leaves foil flakes falling.
- The fib revealed: "FIB!" in red with a ticket shake; truths: a green tick. Points count up.
- Final: a golden ticket winner card with shimmer.

## Done when

- [ ] Players scratch the foil with a finger to reveal.
- [ ] Tickets look printed and foil looks metallic.
- [ ] Reduced motion uses the button; 360 px; `node games/fib/test-engine.js` passes.
