// What draws, carries and is driven in Yin about 1200 BCE: ox carts with plank wheels, pairs of horses before chariots and nowhere else, cattle, sheep and black pigs on their way to the altars, dogs, hens, a few goats.
// Nobody rides, and there are no donkeys, camels, mules or ducks (ANIMALS.md says what this rests on). The shapes and movements are those of experiments/moves, their will is ../../herds.js.
import { teams, man, VEHICLES, Herds, road, reins, onCart, COLOUR } from '../../teams.js';
const { sin, cos, PI, hypot } = Math, odd = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, OX = ['yellow', 'red', 'brown', 'yellow', 'black'];
// ---- the roads. Everyone keeps to the right; what comes in by the bridge goes round the chariot that waits on the avenue
const IN = [[1.3, -84], [1.3, -38], [1.3, -9], [-.5, 0]], OUT = [[-2.8, -2], [-1.2, -7, 3], [-1.2, -38], [-1.3, -84]], FROM_WEST = [[-185, 13.2], [-150, 13.05], [-112, 13], [-102, 12.6]], TO_WEST = [[-102, 15.4], [-112, 15], [-142, 15.3], [-159, 15.2], [-185, 15.4]];
const westUp = [[-70.7, 15], [-69.7, 50], [-72.6, 96], [-70.7, 140], [-69, 152.4, 3]], westDown = [[-71.6, 155.6, 3], [-73.4, 140], [-75.4, 96], [-72.4, 50], [-73.4, 15.4, 3]], eastUp = [[73.4, 12.6, 3], [74.4, 48], [71.4, 96], [75.4, 140], [73.4, 155.6, 3]], eastDown = [[70.8, 152.4, 3], [72.6, 140], [69.6, 98], [71.6, 48], [70.7, 15.4, 3]];
export const WAYS = {
  westward: [[1.5, -176], ...IN, [-.6, 15.4, 3], ...TO_WEST], southward: [...FROM_WEST, [-3, 12.6, 3], ...OUT, [-1.6, -176]],
  sunwise: [...FROM_WEST, [-70.7, 12.6, 3], ...westUp, [-36, 153.2], [36, 151.6], ...eastDown, [-3, 15.4, 3], ...OUT, [-1.6, -176]], against: [[1.5, -176], ...IN, [-.5, 12.7, 3], ...eastUp, [36, 154.6], [-36, 156.2], ...westDown, ...TO_WEST],
  tomb: [...FROM_WEST, [-3, 12.6, 3], ...OUT, [-1.6, -104], [-4, -111.4], [-20, -116.4], [-34, -128.4], [-36.4, -150], [-45, -176]], harvest: [[116, -98.4], [70, -97.6], [30, -97], [1.5, -97, 4], ...IN, [-.6, 15.4, 3], ...TO_WEST]
};
/** the ring of the chariots: round and round between two ovals of rails */
const RING = (rounds, at = 0) => Array.from({ length: rounds * 20 + 1 }, (_, i) => { const a = i / 20 * 2 * PI + at; return [53 + 9.6 * cos(a), 62 + 7.3 * sin(a), 1.2]; });
export function traffic({ notes, phone, ...o }) {
  const H = new Herds({ ...o, near: phone ? 20 : 45, seen: phone ? 90 : 170 }), T = teams(H, { phone }), way = Object.fromEntries(Object.entries(WAYS).map(([k, p]) => [k, road(p, o.ground)]));
  // whoever would begin inside a wall or a basket begins beside it
  { const wander = H.wander.bind(H), ok = (x, y) => { const z = o.ground(x, y, 1); return z > -1 && o.free(x, y, z) && o.free(x + .3, y, z) && o.free(x - .3, y, z) && o.free(x, y + .3, z) && o.free(x, y - .3, z); }; H.wander = (kind, x, y, r, more) => { for (let i = 0; i < 90; i++) { const a = i * 2.4, q = .28 * Math.sqrt(i) * (i ? 1 : 0), u = x + q * cos(a), v = y + q * sin(a); if (ok(u, v)) return wander(kind, u, v, r, more); } return wander(kind, x, y, r, more); }; }
  H.narrow(-121, 9, -103, 19);
  // ---- animals that stand where the city had put them
  const carts = notes.filter(n => n.kind === 'cart'), wagons = notes.filter(n => n.kind === 'chariot'); let i = 0;
  for (const n of notes) { if (n.kind !== 'beast') continue; const [x, y] = n.p, k = i++, close = (l, d) => l.some(c => hypot(c.p[0] - x, c.p[1] - y) < d); if (phone && k % 3 === 2) continue;
    if (n.of === 'ox') H.stay('ox', x, y, n.a, { coat: n.red ? 'red' : OX[k % 5], wear: close(carts, 3.4) ? ['halter', 'yoke'] : ['halter'], lie: !close(carts, 3.4) && !n.red, size: .94 + .1 * odd(k) });
    else if (n.of === 'horse') H.stay('horse', x, y, n.a, { coat: ['bay', 'darkbay', 'chestnut'][k % 3], wear: close(wagons, 3) ? ['bridle', 'yoke'] : ['bridle'], size: .82 });
    else if (n.of === 'pig') H.wander('pig', x, y, 1.6, { coat: 'black', size: .74 + .2 * odd(k), lie: true }); else H.wander('dog', x, y, 6, { coat: ['yellow', 'black', 'pied'][k % 3], quick: 1 }); }
  // ---- ox carts, each with somebody who leads the ox
  const load = (w, from, coat, more) => T.cart(way[w], from, 'oxcart', coat, more);
  load('westward', 96, 'yellow', { stops: [[128, 20]] }); load('southward', 120, 'brown', { stops: [[226, 16]] }); load('sunwise', 180, 'red', { stops: [[300, 24]] }); load('against', 320, 'yellow', { stops: [[468, 22]] }); load('harvest', 30, 'black', { stops: [[88, 18]] });
  if (!phone) { load('westward', 300, 'red'); load('southward', 330, 'yellow'); load('sunwise', 470, 'yellow', { stops: [[560, 18]] }); load('against', 560, 'brown'); load('harvest', 250, 'yellow'); load('southward', 24, 'black'); }
  // ---- what the altars eat: cattle, sheep and pigs are driven in, a few oxen at a time led by a rope
  T.drove(way.against, 190, 'ox', 5, { coat: ['brown', 'yellow', 'black'], row: 1, wide: 1.5, pace: .8 }); T.drove(way.tomb, 262, 'sheep', phone ? 5 : 9, { coat: ['white'], row: 2, wide: 1.9, dogs: 1 }); T.drove(way.sunwise, 330, 'pig', phone ? 4 : 7, { row: 2, wide: 1.9 }); if (!phone) { T.drove(way.westward, 216, 'sheep', 7, { coat: ['white'], row: 2, wide: 1.9, dogs: 1 }); T.drove(way.tomb, 60, 'ox', 3, { coat: ['red', 'yellow', 'brown'], row: 1, wide: 1.5, pace: .8 }); }
  // ---- chariots: two or three stand in the box, the one in the middle has the reins
  const chariot = (w, from, coat, o = {}) => H.team(w, { from, hours: [6, 18.4], wide: 2.3, cart: { name: 'chariot', make: () => ({ half: 1.0, ...VEHICLES.chariot() }), paint: { ...COLOUR, lacquer: '#4a140d' } }, animals: [-.5, .5].map(out => ({ kind: 'horse', ahead: 1.95, out, coat, wear: ['bridle', 'yoke'], size: .84 })), folk: [{ group: 'guard', age: 26, seat: [-.24, -.14, .80], walks: ['drive_chariot', ['reins']], stands: ['drive_chariot', ['reins']] }, { group: 'guard', age: 31, seat: [.32, .08, .80], walks: ['stand', []], stands: ['stand', []], ...o.guest }], tied: [...reins(0, 0), ...reins(0, 1)], ...o });
  const ring = road(RING(30), o.ground), one = ring.long / 30; chariot(ring, one * 2, 'bay'); if (!phone) chariot(ring, one * 2.5, 'darkbay'); chariot(way.against, 400, 'chestnut', { guest: { group: 'rank', age: 48 } }); if (!phone) chariot(way.sunwise, 90, 'bay', { guest: { group: 'rank', age: 39 } });
  // ---- small animals by the houses, each place with its own
  T.dogs([[-131, 54, 6], [-91, 74, 5, 'black'], [-52, 110, 5], [88, 60, 5, 'pied'], [90, 8, 7], [-30, -89, 5], [-131, -6, 6, 'black'], [72, 166, 5], [-164, 22, 6, 'pied'], [34, -92, 6], [20, 60, 0.1]].filter(d => d[2] > 1));
  T.hens([[-131.6, 67], [-128, 38, 4], [-44, 112, 5], [100, 96, 4], [-20, -97, 5], [-70, -94, 4], [24, -95, 6], [-88, 142.6, 4], [-58, 139, 5]]);
  T.flock('pig', -133.6, 58, 3, 2, ['black'], { lie: true }); T.flock('goat', -124, -18.6, 4, 3, ['white', 'black'], { lie: true }); T.flock('sheep', 99, 34, 6, 3, ['white'], { lie: true }); T.flock('pig', -62, -88, 3, 2, ['black'], { lie: true }); T.flock('goat', 66, -88.6, 3, 3, ['white'], { lie: true });
  /** those who stand in a chariot go up and down with it */
  H.seated = () => { for (const t of H.teams) if (t.cart && !t.away) for (const p of t.folk) if (p.seat) { const q = onCart(t, ...p.seat); p.x = q.x; p.y = q.y; p.z = q.z; p.turn = t.cart.turn; p.go = 0; } };
  return H;
}
void man;
