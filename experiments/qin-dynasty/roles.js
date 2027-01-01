// How everybody in folk.js looks: a role (soldier, clerk, farmer, ...) becomes a dress, a head and colours. This file, people.js, poses.js and figures.js
// draw the people; WHO stands, works and walks WHERE is only in folk.js. Another way to draw people needs to know nothing but the roles and the acts.
const ROBES = ['#5d6a4a', '#6d4a34', '#4a5866', '#7a6748', '#5a3a30', '#8a7a58', '#46503c', '#6a5a6a', '#94805a', '#3f4a50'], SOLDIER = ['#4d6a48', '#8a3a28', '#5a7288', '#5f4657', '#7a5a3a'], TRIMS = ['#7d2219', '#2a2320', '#a8854a', '#3d5a6a', '#6a3a5a', '#c0b08a'], LADY = ['#7d2a22', '#4a5a7a', '#8a5a6a', '#5a6a4a', '#94683a', '#5a3a5a', '#b09a72'], LEGS = ['#5d5142', '#4a5a4e', '#6e6048', '#7a4a3a'];
export const ACT_TOOL = { sweep: 'broom', stir: 'ladle', hammer: 'hammer', chop: 'cleaver', pound: 'pestle', hoe: 'hoe', row: 'oar', drum: 'drumstick', write: 'brush', craft: 'knife', watch: 'crossbow', count: 'slip', read: 'bundle' };
/** role, act, what it holds, a number that is different for everybody -> { body, head, robe, trim, size, held } */
export function dress({ role = 'man', act = 'stand', hold = null, robe = null, hat }, n) {
  const pick = (l, k = 0) => l[Math.floor(((n * 0.6180339 + k * 0.37) % 1) * l.length)], sit = SITS.has(act), skin = Math.floor(n * 1.7) % 4, manFace = pick(['a', 'b', 'c', 'd'], 1), F = pick(['f', 'g'], 2), look = { size: .97 + .07 * ((n * .377) % 1), robe: robe || pick(ROBES), trim: pick(TRIMS, 1), tool: hold };
  const man = (body, head) => ({ ...look, body: { cut: 'short', sit, skin, legs: pick(LEGS, 2), ...body }, head: { face: manFace, hair: 'man', skin, beard: [1, 2, 1, 0, 2, 3][n % 6], ...head } }), lady = (body, head) => ({ ...look, robe: robe || pick(LADY), size: look.size * .945, body: { cut: 'robe', sleeve: 'wide', sit, skin, slim: .92, hands: 'open', belt: true, ...body }, head: { face: F, hair: 'woman', skin: skin % 3, beard: 0, ...head } });
  switch (role) {
    case 'soldier': return { ...man({ armour: n % 3 ? 'vest' : null, wraps: n % 2 ? 'guard' : '#8a7a5a', scarf: pick(['#6a2a4a', '#8a3a28', '#c9b48a', '#3d6a5a'], 3), legs: pick(['#3d5a6a', '#553647', '#5a6a44'], 2) }, { hat: hat ?? (n % 4 === 1 ? 'soft' : null), beard: 1 + n % 2 }), robe: robe || pick(SOLDIER) };
    case 'archer': return { ...man({ armour: null, wraps: '#7d5a3a', scarf: '#6a2a4a', gear: 'quiver' }, { hat: hat ?? null, beard: 1 }), robe: robe || pick(SOLDIER) };
    case 'officer': return { ...man({ cut: 'short', armour: 'long', wraps: 'guard', scarf: '#c9b48a', gear: 'sword', legs: '#4a2a3a' }, { hat: 'pheasant', beard: 2 }), robe: robe || '#5a3a5e', trim: '#7d2219', size: 1.05 };
    case 'clerk': return { ...man({ cut: 'long', sleeve: 'wide', gear: 'clerk' }, { hat: hat === undefined ? 'long' : hat, beard: n % 3 }), robe: robe || pick(['#23201f', '#2c2a2e', '#3a3230']), trim: pick(['#7d2219', '#a8854a'], 1) };
    case 'governor': return { ...man({ cut: 'long', sleeve: 'wide', gear: 'sword', under: '#b0342a' }, { hat: 'long', beard: 3, face: 'c' }), robe: '#181516', trim: '#8a2a1c', size: 1.04 };
    case 'worker': return man({ sleeve: 'bare', apron: n % 2 ? '#5a4028' : null, wraps: '#8a7a5a' }, { hat: hat ?? pick(['cloth', null, 'band'], 3) }); case 'farmer': return man({ sleeve: n % 2 ? 'bare' : 'narrow', wraps: '#9a8a66' }, { hat: hat ?? (n % 2 ? 'straw' : 'cloth') });
    case 'old man': return man({ cut: 'long' }, { hat: hat ?? 'cloth', grey: 2, beard: 3, face: 'd' }); case 'old woman': return lady({}, { grey: 2 }); case 'lady': return lady({}, { hair: 'lady' }); case 'woman': return lady({ sleeve: n % 3 ? 'narrow' : 'wide' }, {});
    case 'child': return { ...man({ sleeve: 'narrow', cut: 'short', slim: .95 }, { face: 'k', hair: 'child', beard: 0, hat: null }), size: .62 + .1 * ((n * .377) % 1), child: true }; case 'student': return man({ cut: 'long', sleeve: 'wide' }, { hat: null, beard: 0, hair: 'man', face: 'b' });
    default: return man({ wraps: n % 2 ? '#8a7a5a' : null }, { hat: hat ?? (n % 3 ? 'cloth' : null) });
  }
}
export const SITS = new Set(['kneel', 'write', 'read', 'tell', 'eat', 'weave', 'grind', 'pot', 'craft', 'play', 'bowl']);
