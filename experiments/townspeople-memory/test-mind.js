// node test-mind.js    Checks the townspeople's memory, then measures it. About half a minute.
'use strict';
const assert = require('assert');
const { Town, DAY, PLACES, score, F, K, T } = require('./mind.js');
const run = (w, n) => { for (let i = 0; i < n; i++) w.step(); return w; };
const until = (w, min) => { do w.step(); while (w.min !== min); return w; };
const at = (w, id, dx = 0, dy = 4) => { const c = PLACES[w.get(id).work]; w.you = { x: c.x + dx, y: c.y + dy, hidden: false }; };
const pc = (a, b) => `${a} of ${b} (${Math.round(100 * a / b)}%)`;
const SEEDS = 60, results = {};
const test = (name, f) => { const r = f(); results[name] = r || 'ok'; console.log('ok   ' + name + (r ? '\n       ' + [].concat(r).join('\n       ') : '')); };

test('everybody sleeps, works, eats and talks every day, and nobody dithers', () => {
  let flips = 0, days = 0;
  for (let s = 1; s <= 20; s++) {
    const w = until(new Town(s), 360), d = {};
    for (const p of w.people) p.flips = 0;
    for (let i = 0; i < 3 * DAY; i++) { w.step(); for (const p of w.people) { const k = p.id + p.act; d[k] = (d[k] || 0) + 1; } }
    for (const p of w.people) { assert(d[p.id + 'sleep'] > 3 * 300); assert(d[p.id + 'work'] > 3 * 240); assert(d[p.id + 'eat'] > 0); assert(p.mem.some(m => m.did === 'talked')); flips += p.flips; days += 3; }
  }
  assert(flips / days < 40); return `${(flips / days).toFixed(1)} changes of mind per person per day`;
});

test('only people who could see a theft know who did it', () => {
  let thefts = 0, unseen = 0;
  for (let s = 1; s <= SEEDS; s++) {
    const w = run(new Town(s), 400 + s * 17 % 900), v = w.people[s % 6];
    const c = PLACES[v.work], r = w.isNight() ? 7 : 16, could = w.people.filter(p => !p.inside && Math.hypot(p.x - c.x, p.y - c.y) <= r).map(p => p.id).sort();
    const e = w.do('steal', v.id); if (!e) continue; thefts++; if (!could.length) unseen++;
    assert.deepStrictEqual(w.people.filter(p => p.mem.some(m => m.ev === e.id)).map(p => p.id).sort(), could);
  }
  assert(unseen > 3); return `${thefts} thefts, ${unseen} of them unseen`;
});

test('gossip always leads back to somebody who was there, and an unseen theft stays a riddle', () => {
  let heard = 0, unseen = 0;
  for (let s = 1; s <= SEEDS; s++) {
    const w = until(new Town(s), s % 2 ? 600 : 1380), v = w.people[s % 6], e = w.do('steal', v.id); w.you.hidden = true;
    const saw = w.people.filter(p => p.mem.some(m => m.ev === e.id)).map(p => p.id);
    run(w, 4 * DAY);
    for (const p of w.people) {
      let m = p.mem.find(m => m.ev === e.id); if (!m) continue;
      if (!saw.length) assert.fail('an unseen theft became known');
      for (let hops = 0; m.how === 'heard'; hops++) { assert(hops < 6); heard++; const f = w.people.find(q => q.face === m.from); const n = f.mem.find(n => n.ev === e.id); if (!n) { m = { how: 'gone' }; break; } m = n; if (m.how !== 'heard') assert(saw.includes(f.id)); }
    }
    if (!saw.length) { unseen++; assert(v.mem.some(m => m.did === 'lost'), 'the owner notices the loss'); }
  }
  return `${heard} tellings traced, ${unseen} unseen thefts never solved by anybody`;
});

// The main question. The same town, the same theft; only the four memory columns are switched on or off.
test('memories change what people do on the next day', () => {
  const out = {};
  for (const mem of [true, false]) for (const deed of ['steal', 'help', 'none']) {
    let avoid = 0, warm = 0, refuse = 0, n = 0;
    for (let s = 1; s <= SEEDS; s++) {
      const w = until(new Town(s, { useMemory: mem }), 600), v = w.people[s % 6]; at(w, v.id);
      if (deed === 'steal') w.do('steal', v.id);
      if (deed === 'help') { v.needUntil = w.t + 99; assert(w.do('help', v.id)); w.do('gift', v.id); }
      w.you.hidden = true; until(w, 0); until(w, 600);
      at(w, v.id); n++; let a = 0, h = 0;
      for (let i = 0; i < 120; i++) { w.step(); if (v.act === 'avoid' && v.target === 'you') a = 1; if (w.log.some(l => l.kind === 'present' && l.from === v.id)) h = 1; }
      avoid += a; warm += h; refuse += w.ask(v.id, 'news').text.startsWith('I have nothing to say') ? 1 : 0;
    }
    out[(mem ? 'memory on ' : 'memory off') + ' / ' + deed] = { avoid, warm, refuse, n };
  }
  const g = k => out[k];
  assert(g('memory on  / steal').avoid > .85 * SEEDS); assert(g('memory on  / steal').refuse > .85 * SEEDS); assert(g('memory on  / help').warm > .85 * SEEDS);
  assert.strictEqual(g('memory off / steal').avoid, 0); assert.strictEqual(g('memory on  / none').avoid, 0); assert(g('memory on  / none').warm < g('memory on  / help').warm / 3);
  return Object.entries(out).map(([k, v]) => `${k.padEnd(20)} next day keeps away ${pc(v.avoid, v.n)}, refuses to talk ${pc(v.refuse, v.n)}, brings you something ${pc(v.warm, v.n)}`);
});

test('news reaches people who saw nothing, and changes them too', () => {
  const know = [0, 0, 0, 0], cold = { on: 0, off: 0 }; let n = 0, others = 0;
  for (let s = 1; s <= SEEDS; s++) for (const gossip of [true, false]) {
    const w = until(new Town(s, { gossip }), 600), v = w.people[s % 6]; at(w, v.id); const e = w.do('steal', v.id); w.you.hidden = true;
    const absent = w.people.filter(p => !e.wit.includes(p.id)); if (gossip) { n += 6; others += absent.length; know[0] += e.wit.length; }
    for (let d = 1; d <= 3; d++) { until(w, 0); if (gossip) know[d] += w.people.filter(p => p.mem.some(m => m.ev === e.id)).length; }
    until(w, 600); cold[gossip ? 'on' : 'off'] += absent.filter(p => w.trust(p, 'you') < -.12).length;
    if (!gossip) for (const p of absent) assert(!p.mem.some(m => m.ev === e.id));
  }
  assert(know[3] > know[0]); assert.strictEqual(cold.off, 0); assert(cold.on > 0);
  return [`who knows: at once ${pc(know[0], n)}, that night ${pc(know[1], n)}, after 2 days ${pc(know[2], n)}, after 3 days ${pc(know[3], n)}`, `of those who saw nothing, ${pc(cold.on, others)} distrust you three days later; with gossip off, ${cold.off}`];
});

test('small things fade, great ones stay, and giving back helps', () => {
  const w = until(new Town(5), 600), v = w.get('shen'), q = w.get('mei'); at(w, 'shen'); w.do('steal', 'shen'); w.do('gift', 'mei'); w.you.hidden = true;
  const before = w.trust(v, 'you'), gift = w.trust(q, 'you'); let max = 0;
  for (let d = 0; d < 60; d++) { until(w, 0); max = Math.max(max, ...w.people.map(p => p.mem.length)); }
  assert(v.mem.some(m => m.did === 'stole')); assert(w.trust(v, 'you') < -.6);
  assert(!q.mem.some(m => m.did === 'gave' && m.who === 'you')); assert(max <= 120);
  until(w, 600); w.do('return', 'shen'); assert(w.trust(v, 'you') > .1);
  return `after 60 days: the theft is remembered, the present is forgotten, at most ${max} memories per head; trust ${before.toFixed(2)} before giving back, ${w.trust(v, 'you').toFixed(2)} after`;
});

// A player who asks both lookalikes the same question and calls out the one who names nobody.
test('the copy can be caught by asking about yesterday', () => {
  const res = {};
  for (const [label, q, days] of [['first day, "yesterday"', 'yesterday', 0], ['third day, "yesterday"', 'yesterday', 2], ['second day, "the day before"', 'before', 1], ['tenth day, "old times"', 'old', 9]]) {
    let right = 0, wrong = 0, open = 0;
    for (let s = 1; s <= SEEDS; s++) {
      const w = run(new Town(s), DAY); w.invite(); while (!w.copy) w.step(); run(w, days * DAY); until(w, 660);
      const pair = w.people.filter(p => p.face === w.copy.of); assert.strictEqual(pair.length, 2);
      const vague = pair.filter(p => w.ask(p.id, q).mem === null);
      if (vague.length === 1) vague[0].id === 'copy' ? right++ : wrong++; else open++;
    }
    res[label] = [right, wrong, open];
  }
  const [a] = Object.values(res); assert(a[0] > .9 * SEEDS); assert.strictEqual(a[1], 0);
  return Object.entries(res).map(([k, v]) => `${k}: caught ${pc(v[0], SEEDS)}, wrong person ${v[1]}, no difference ${v[2]}`);
});

test('a saved town goes on exactly as it would have', () => {
  for (let s = 1; s <= 8; s++) { const w = until(new Town(s), 600); w.do('steal', 'lu'); w.invite(); run(w, 900); const c = Town.load(w.save()); run(w, 2000); run(c, 2000); assert.strictEqual(c.save(), w.save()); }
  return `${Math.round(run(new Town(1), 30 * DAY).save().length / 1024)} KB after 30 days`;
});

test('speed', () => {
  const p95 = a => a.sort((x, y) => x - y)[Math.floor(a.length * .95)], out = [];
  for (const n of [6, 50, 200]) {
    const { CAST } = require('./mind.js'), cast = Array.from({ length: n }, (_, i) => ({ ...CAST[i % 6], id: 'p' + i, name: 'P' + i })), w = new Town(1, { cast }); until(w, 1000);
    const ts = []; for (let i = 0; i < 200; i++) { const a = process.hrtime.bigint(); w.step(); ts.push(Number(process.hrtime.bigint() - a) / 1e6); } out.push(`${n} people on one street: ${p95(ts).toFixed(2)} ms per town minute (95th percentile)`);
  }
  return out;
});
