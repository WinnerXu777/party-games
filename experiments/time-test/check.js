// node check.js : every place can be reached in both times, and the story can be finished, also after wrong choices
import assert from 'node:assert';
import { NOW, THEN, SAME, PLOTS, PEOPLE, free } from './places.js';
import { fresh, things, act, goal } from './story.js';
const near = (t, seen, x, y, r) => [...seen].some(k => { const [a, b] = k.split(',').map(Number); return Math.hypot(a / 2 - x, b / 2 - y) < r; });
function flood(t, sx, sy) {
  const seen = new Set([[Math.round(sx * 2), Math.round(sy * 2)].join()]), q = [...seen];
  while (q.length) { const [a, b] = q.pop().split(',').map(Number); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (a + i) + ',' + (b + j); if (!seen.has(k) && free(t, (a + i) / 2, (b + j) / 2)) { seen.add(k); q.push(k); } } }
  return seen;
}
const lands = { now: { x: -11.5, y: 3.5 }, then: THEN.start };
for (const [name, t] of [['now', NOW], ['then', THEN]]) {
  assert(free(t, t.start.x, t.start.y), name + ' start'); assert(free(t, lands[name].x, lands[name].y), name + ' landing');
  t.seen = flood(t, t.start.x, t.start.y); assert(near(t, t.seen, lands[name].x, lands[name].y, 1), name + ' landing reached');
  console.log(name, t.seen.size / 4, 'square metres to walk on');
}
assert(near(THEN, THEN.seen, 0, -40, 1), 'avenue');
for (const p of PEOPLE) for (let i = 0; i + 1 < p.way.length; i++) for (let k = 0; k <= 200; k++) { const [a, b] = [p.way[i], p.way[i + 1]], x = a[0] + (b[0] - a[0]) * k / 200, y = a[1] + (b[1] - a[1]) * k / 200; assert(free(THEN, x, y, .2), `${p.kind} walks into something at ${x.toFixed(1)}, ${y.toFixed(1)}`); }
function play(list) {
  const s = fresh();
  for (const id of list) {
    const o = things(s).find(t => t.id === id); assert(o, id + ' is not offered in ' + JSON.stringify(s));
    const t = s.time === 'now' ? NOW : THEN; assert(near(t, t.seen, o.x, o.y, o.r), id + ' cannot be reached');
    const g = goal(s); assert(g.say); act(s, id);
  }
  return s;
}
assert(play(['lantern', 'bell', 'novice', 'plant:east', 'keeper', 'hide:stone', 'bell', 'climb', 'dig', 'open']).done);
assert(play(['lantern', 'bell', 'novice', 'plant:gate', 'keeper', 'hide:wood', 'bell', 'dust', 'bell', 'novice', 'plant:east', 'keeper', 'hide:stone', 'bell', 'dig', 'climb', 'open']).done);
assert.equal(play(['lantern', 'bell', 'keeper', 'bell']).carry, null);
assert(play(['lantern', 'bell', 'novice', 'bell', 'bell', 'novice', 'plant:hall', 'bell', 'bell', 'novice', 'plant:east', 'keeper', 'hide:stone', 'bell', 'dig', 'bell', 'bell', 'dig', 'climb', 'open']).done);
// ten thousand random players: nobody ever gets stuck
for (let n = 0; n < 10000; n++) { const s = fresh(); for (let i = 0; i < 3000 && !s.done; i++) { const l = things(s); assert(l.length, 'stuck'); act(s, l[Math.random() * l.length | 0].id); } assert(s.done, 'never finished ' + JSON.stringify(s)); }
console.log('story ok');
