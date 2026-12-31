// The animals of a quarter of 1910 on the lower Yangtze: dogs, hens and cocks in the lanes, ducks and geese on the canals, black and pied pigs that run about by themselves (Isabella Bird saw them so in Hangchow), a goat or two in a yard,
// water buffaloes where the fields begin. No carts with animals: goods went by boat, on shoulders and on wheelbarrows, and those are with the people of the town. SOURCES.md says what was read where. Cats and sparrows stay as they were (beasts.js of town-1910).
import { Herds } from '../../herds.js';
const KIND = { dog: 'dog', hen: 'hen', cock: 'rooster', duck: 'duck', goose: 'goose' }, odd = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, of = (a, i) => a[Math.floor(odd(i) * a.length)];
/** which of the town's own animals are drawn here */
export const REAL = b => b.kind in KIND;
/** herd: the list of cast.js; places: the open places of the quarter (places.js) */
export function traffic({ herd, places, title, phone, ground, free, ...o }) {
  const H = new Herds({ ...o, ground, free, name: 'animals', near: phone ? 16 : 32, seen: phone ? 45 : 95 }), wet = []; let z0 = 0;
  const swim = new Herds({ ...o, name: 'water birds', seen: phone ? 45 : 95, ground: (x, y) => { const w = wet.find(w => x > w[0] && x < w[2] && y > w[1] && y < w[3]); return w ? w[4] : -9; }, free: (x, y) => wet.some(w => x > w[0] + .3 && x < w[2] - .3 && y > w[1] + .3 && y < w[3] - .3) }); swim.room = () => {};
  for (const [i, b] of herd.filter(REAL).entries()) { const kind = KIND[b.kind], [x, y] = b.home;
    if (b.swim) { const w = [...b.box, b.z - .06]; if (!wet.some(q => q.every((v, k) => v === w[k]))) wet.push(w); const px = w[0] + .6 + odd(i) * (w[2] - w[0] - 1.2), py = w[1] + .6 + odd(i + .5) * (w[3] - w[1] - 1.2); swim.wander(kind, px, py, 5, {}); continue; }
    const put = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, c]) => [x + a * (.3 + odd(i)), y + c * (.3 + odd(i))]).find(([a, c]) => free(a, c, ground(a, c, z0), .2)); if (!put) continue;
    if (kind === 'dog') H.wander('dog', ...put, 8, { coat: of(['yellow', 'black', 'pied', 'yellow'], i), quick: 1 }); else if (kind === 'hen' || kind === 'rooster') H.wander(kind, ...put, 3.2, { coat: of(['brown', 'yellow', 'black'], i), night: true }); else H.wander(kind, ...put, 3.5, {}); }
  // pigs, goats and buffaloes keep to yards and quiet corners that are wide enough for them
  const wide = (p, r) => { for (let i = 0; i < 12; i++) { const x = p.x + Math.cos(i * .5236) * r, y = p.y + Math.sin(i * .5236) * r; if (!free(x, y, ground(x, y, p.z), .2)) return false; } return true; }, calm = places.filter(p => ['yard', 'garden', 'site', 'well'].includes(p.kind) && !p.rooms && Math.abs(p.z) < 1.5);
  calm.forEach((p, i) => { const k = i % 4; if (k === 0 && wide(p, 1.6)) for (let n = 0; n < (phone ? 1 : 2 + i % 2); n++) H.wander('pig', p.x + n * .9 - .9, p.y + .4 * n, 4, { coat: n % 3 === 1 ? 'pied' : 'black', size: .7 + .25 * odd(i + n), lie: true, home: [p.x, p.y, 4] }); else if (k === 2 && wide(p, 1.4)) H.wander('goat', p.x, p.y, 2.2, { coat: i % 8 === 2 ? 'white' : 'black', lie: true }); });
  if (/Graveyard|Gate|Manor/.test(title)) places.filter(p => !p.rooms && ['edge', 'garden', 'yard'].includes(p.kind) && wide(p, 2.6)).slice(0, 3).forEach((p, i) => H.stay('ox', p.x + 1.6, p.y + 1.2, i * 2.1, { coat: 'buffalo', wear: ['halter', 'horns'], size: 1.05, lie: i === 1 }));
  return { H, swim, load: () => Promise.all([H.load(), swim.load()]), step: (dt, town, me) => { swim.step(dt, town, null); H.step(dt, town, me); }, draw: () => { H.draw(); swim.draw(); }, lane: (x, y) => H.lane(x, y) };
}
