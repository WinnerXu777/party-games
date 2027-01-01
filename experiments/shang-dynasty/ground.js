// The lie of the land of the Shang city: one height function for the picture, the river and the walker, and what covers each spot.
import { clamp, mix, smooth, wob } from '../canal-street/kit.js';
import { CANAL, hole, street, toCanal, toPond } from './plan.js';
export const WATER = -2.0;
const box = (x, y, a, b, c, d, soft) => Math.min(smooth(a - soft, a + soft, x), 1 - smooth(b - soft, b + soft, x), smooth(c - soft, c + soft, y), 1 - smooth(d - soft, d + soft, y));
const hill = (x, y) => wob(x, y, 0, 210) * 0.5 + wob(x + 900, y, 0, 95) * 0.3 + wob(x, y + 500, 0, 38) * 0.12;
/** the middle of the river: straight at the bridge, winding farther off */
export const stream = x => -62 + 34 * Math.sin(x / 190) * smooth(70, 320, Math.abs(x)) + 60 * smooth(300, 1000, Math.abs(x)) * Math.sin(x / 400);
export function height(x, y) {
  const off = Math.abs(y - stream(x)) + 1.6 * wob(x, y, 0, 17) * smooth(6, 16, Math.abs(x)), r = Math.hypot(x, y - 20);
  let h = 0.35 * smooth(24, 60, off) * wob(x, y, 3, 30) * smooth(4, 14, Math.abs(x));
  h += smooth(225, 440, r) * (6 + 14 * hill(x, y)) + smooth(500, 1250, r) * (105 + 120 * hill(x * 0.6, y * 0.6) + 70 * (1 - Math.abs(wob(x, y, 7, 260))) + 26 * (1 - Math.abs(wob(x, y, 3, 90))) + 9 * wob(x, y, 1, 34)) * mix(0.35, 1, smooth(-500, 500, y - 0.4 * x));
  h = mix(-3.6, h, smooth(9.5, 21, off));                                                    // the bed of the river
  h -= 1.7 * box(x, y, -106, 106, -33.4, -31.6, 0.8) * smooth(3.4, 5.4, Math.abs(x)) * 0;      // (no moat: the river guards this side)
  h -= 0.30 * (box(x, y, -8.7, -7.9, -11, 38, 0.28) + box(x, y, 7.9, 8.7, -11, 38, 0.28));      // the ditches beside the avenue
  const near = smooth(18, 8, Math.hypot(Math.max(0, Math.abs(x + 37) - 150), Math.max(0, Math.abs(y - 10) - 188))); h = mix(h, h * 0.35, near * smooth(0.0, 0.1, h + 0.5)); // the city has been levelled
  if (x < -130 && x > -170 && y > CANAL.from) h = Math.min(h, mix(-3.1, 0.6, smooth(CANAL.half - 1.2, CANAL.half + 3.4, toCanal(x, y) + 0.5 * wob(x, y, 2, 5)))); if (x > 36 && x < 72 && y > 104 && y < 142) h = Math.min(h, mix(-3.0, 0.5, smooth(-3.2, 2.6, toPond(x, y))));
  const q = hole(x, y); return q === null ? h : q;
}
/** how much grass (0 to 1), how wet, and how worn by wheels */
export function cover(x, y) {
  const off = Math.abs(y - stream(x)), n = wob(x, y, 0, 9) * 0.6 + wob(x, y, 5, 2.6) * 0.3, inside = box(x, y, -112, 112, -20, 192, 1.5);
  const road = Math.max(box(x, y, -7.4, 7.4, -13, 44, 0.8), box(x, y, -86, 86, 10.8, 17.2, 0.9), box(x, y, -4.2, 4.2, -100, -10, 1.2), box(x, y, -70, 70, -40, -34.5, 1.6), box(x, y, -34, 34, 38, 92, 1), box(x, y, -66, -26, 18, 45, 2), box(x, y, 24, 62, 18, 46, 2), box(x, y, -74, -12, -8, -1.5, 1.4), box(x, y, 12, 74, -8, -1.5, 1.4), smooth(3.4, 1.8, Math.abs(x - 7 * Math.sin((y + 90) / 60))) * (y < -82 ? 1 : 0)), [lane] = street(x, y), bank = Math.min(toCanal(x, y) - CANAL.half + (y < CANAL.from ? 99 : 0), toPond(x, y) + 1);
  let g = clamp((inside ? 0.42 : 0.86) + n * 0.75 - Math.max(road, lane) * 1.15, 0, 1); g *= smooth(-0.6, 1.2, bank + n * 2) * (hole(x, y) === null ? 1 : 0); g *= smooth(16.5, 21.5, off + n * 3);
  const wet = (1 - smooth(15, 21, off)) + (1 - smooth(-0.8, 1.6, bank)) + 0.5 * Math.max(box(x, y, -8.7, -7.9, -11, 38, 0.3), box(x, y, 7.9, 8.7, -11, 38, 0.3));
  const wheels = Math.max(box(x, y, -3, 3, -100, 42, 0.6), box(x, y, -84, 84, 12.2, 15.8, 0.5) * (Math.abs(x) > 6 ? 1 : 0) * 0);
  return [g, clamp(wet, 0, 1), wheels];
}
