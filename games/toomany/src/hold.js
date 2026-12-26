// How a friend holds the lantern when something is close: it hangs from a rod half a metre in front of the hand, and would go through every wall. So the shoulder turns back and the rod swings to the side, or across the body where there is no room beside it.
// Only numbers here, no three.js: tools/toomany-clipping.js measures with the same ones. Metres and radians, seen from above; angles count to the right.
const GRIP = [0.246, 0.380], ROD = 0.46, PAPER = 0.13;                             // the fist at rest (right, ahead), how far the lantern hangs from it, and how wide it is
export const WAYS = [{ turn: 0, rod: 0 }, { turn: 0.25, rod: 0.7 }, { turn: 0.55, rod: 1.35 }, { turn: 0.60, rod: 1.9 }, { turn: 0.25, rod: -0.7 }, { turn: 0.60, rod: -1.25 }];      // turn: the shoulders; rod: where it points in the end. The first that has room is taken, the last if none has
export function reach({ turn, rod }) { const c = Math.cos(turn), s = Math.sin(turn), hand = [GRIP[0] * c + GRIP[1] * s, GRIP[1] * c - GRIP[0] * s]; return { hand, lantern: [hand[0] + ROD * Math.sin(rod), hand[1] + ROD * Math.cos(rod)] }; }
/* solid(x, y): is there a wall or a piece of furniture? now: the way it is held already, which stays as long as it has a little more room than it needs */
export function choose(solid, x, y, a, now = 0) {
  const sa = Math.sin(a), ca = Math.cos(a), at = (r, f) => solid(x + ca * r + sa * f, y - sa * r + ca * f);
  const room = (way, r) => { const { hand: h, lantern: l } = reach(way); if (at((h[0] + l[0]) / 2, (h[1] + l[1]) / 2)) return false; for (let i = 0; i < 6; i++) if (at(l[0] + r * Math.sin(i * 1.047), l[1] + r * Math.cos(i * 1.047))) return false; return true; };
  for (let i = 0; i < WAYS.length; i++) if (room(WAYS[i], PAPER + (i < now ? 0.05 : 0))) return i; return WAYS.length - 1;
}
