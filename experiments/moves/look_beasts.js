// the other animals alone: ?do=stand&kinds=ox,camel&turn=-1.2&gap=2.6&coat=&or kind:wear.wear:coat:clip
globalThis.LOOK = false;
const { world } = await import('./look.js'); const { Beasts } = await import('./beasts.js');
const ask = new URLSearchParams(location.search), w = await world({ still: true }), turn = +(ask.get('turn') || -1.2), gap = +(ask.get('gap') || 2.6), herds = [], kinds = (ask.get('kinds') || 'ox,cow,camel,donkey,goat,sheep,pig,dog,hen,rooster,duck,goose').split(','), all = {};
let i = 0; for (const e of kinds) { const [k, wear, coat, act] = e.split(':'), B = all[k] ||= await new Beasts(k).load(), x = (i++ - (kinds.length - 1) / 2) * gap, id = act || ask.get('do') || 'stand', c = B.clips[id]; const g = B.herd([{ at: t => ({ id, u: t / c.seconds + i * .13, x, y: 0, turn }), coat, wear: wear ? wear.split('.') : [] }]); w.town.add(g); herds.push(g); }
w.area(gap * kinds.length * .55); await new Promise(r => setTimeout(r, 2500));
window.street = { draw: t => { for (const g of herds) g.place(t, w.camera); w.draw([], t); }, look: w.look, camera: w.camera, three: w.three, info: () => ({ calls: w.three.info.render.calls, triangles: w.three.info.render.triangles }), ready: true };
