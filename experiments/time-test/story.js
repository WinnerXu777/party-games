// What happens, without any picture: the state, what can be done where, and what it says. Tested by check.js.
import { SAME, PLOTS, CHEST, BOX, PEOPLE } from './places.js';

export const fresh = () => ({ time: 'now', lantern: false, crossings: 0, trees: [], carry: null, stone: false, wood: false, seen: false, chest: 'roof', done: false });
const who = id => { const [x, y] = PEOPLE.find(p => p.id === id).way[0]; return { x, y }; };

export function things(s) {
  const l = [], add = (id, at, say, o) => l.push({ id, x: at.x, y: at.y, say, r: 2.6, ...o });
  if (s.time === 'now') {
    if (!s.lantern) add('lantern', SAME.base, 'Set your lantern on the stone', { r: 8 });
    else add('bell', SAME.bell, 'Strike the bell', { r: 4.5 });
    if (s.trees.includes('east') && s.chest === 'roof') add('climb', PLOTS[0], 'Climb the tree', { r: 3 });
    if (s.stone && s.carry !== 'key') add('dig', SAME.stone, 'Pull out the loose stone');
    if (s.wood && !s.seen) add('dust', BOX, 'Look at the dust');
    if (s.chest === 'down' && s.carry === 'key') add('open', { x: PLOTS[0].x - 2, y: PLOTS[0].y }, 'Open the chest', { r: 60 });
  } else {
    add('bell', SAME.bell, 'Strike the bell', { r: 4.5 });
    if (!s.carry) { if (s.trees.length < PLOTS.length) add('novice', who('novice'), 'Ask for a seed'); if (!s.stone) add('keeper', who('keeper'), 'Ask for the key'); }
    if (s.carry === 'seed') for (const p of PLOTS) if (!s.trees.includes(p.id)) add('plant:' + p.id, p, 'Plant the seed ' + p.name);
    if (s.carry === 'key') { add('hide:stone', SAME.stone, 'Hide the key behind the stone'); add('hide:wood', BOX, 'Hide the key in the wooden box'); }
    for (const [id, say] of [['poet', 'Listen to the gentleman'], ['mother', 'Greet the lady'], ['driver', 'Talk to the ox driver']]) add('talk:' + id, who(id), say);
  }
  return l;
}

const TALK = {
  poet: '“Two men went up a mountain for herbs and stayed half a year. When they came home, their grandchildren’s grandchildren were old. Do not stay too long, friend.”',
  mother: '“My grandfather gave the rope for that bell. He says it will still ring when nobody remembers our names.”',
  driver: '“A million people, they say, in the capital. Here it only feels like it on market days.”',
};

// Changes the state, gives back { say, cross }
export function act(s, id) {
  const [verb, what] = id.split(':');
  switch (verb) {
    case 'lantern': s.lantern = true; return { say: 'The stone is warm. It is the oldest thing here. Now the bell.' };
    case 'bell': {
      const lost = s.carry && (s.time === 'then' || s.carry === 'key') && s.carry;
      s.time = s.time === 'now' ? 'then' : 'now'; s.crossings++; if (lost) s.carry = null;
      return { cross: true, say: lost ? 'Your hands are empty. Nothing you carry crosses with you.'
        : s.time === 'then' ? (s.crossings === 1 ? 'The same stone, the same bell. Everything else is new.' : 'Daylight again, in 490.')
          : s.trees.length ? 'Something in the court has grown.' : 'Night again, in 1910.' };
    }
    case 'novice': s.carry = 'seed'; return { say: '“A ginkgo seed. Plant it where somebody will need a tree. They grow slowly, but they do not stop.”' };
    case 'keeper': s.carry = 'key'; return { say: '“This opens the small chest. It is bronze, and it will outlive us both, if it is kept somewhere that lasts.”' };
    case 'plant': s.trees.push(what); s.carry = null; return { say: 'You press the seed into the earth. A thin green stick, no higher than your knee.' };
    case 'hide': s.carry = null; s[what] = true; if (what === 'wood') s.seen = false;
      return { say: what === 'stone' ? 'The key lies behind the stone. Nobody will look here for a long time.' : 'The key lies in the wooden box. It is a good box, for now.' };
    case 'climb': s.chest = 'down'; return { climb: true, say: s.carry === 'key' ? 'You bring the chest down. The key turns green on your fingers.' : 'You bring the chest down. It is locked, with an old bronze lock.' };
    case 'dig': s.carry = 'key'; return { say: 'Behind the stone lies the key, green with age. You put it there today.' };
    case 'dust': s.seen = true; s.wood = false; return { say: 'Nothing is left of the box. Somebody took the key more than a thousand years ago.' };
    case 'open': s.done = true; return { end: true, say: '' };
    case 'talk': return { say: TALK[what] };
  }
  return {};
}

// The one line at the top, and where it points
export function goal(s) {
  const B = SAME.bell, S = SAME.stone, T = PLOTS[0];
  if (s.done) return { say: 'That was the test. You can keep walking.' };
  if (s.time === 'now') {
    if (!s.lantern) return { say: 'A chest glints on the east roof, too high to reach. Set your lantern on the old stone.', at: SAME.base };
    if (!s.crossings) return { say: 'Strike the bell.', at: B };
    if (s.chest === 'roof' && s.trees.includes('east')) return { say: 'Your tree reaches the roof. Climb it.', at: T };
    if (s.carry !== 'key' && s.stone) return { say: 'Fetch the key from behind the stone.', at: S };
    if (s.wood && !s.seen) return { say: 'Look for the wooden box with the key.', at: BOX };
    if (s.chest === 'down' && s.carry === 'key') return { say: 'Open the chest.' };
    if (s.chest === 'roof' && s.trees.length) return { say: 'A fine tree, but far from the chest. Go back and plant another.', at: B };
    return { say: s.chest === 'down' ? 'The chest is locked. The key is in 490.' : 'The chest is still out of reach. Go back to 490.', at: B };
  }
  if (s.carry === 'seed') return { say: 'Plant the seed where a tall tree would help you in 1910.' };
  if (s.carry === 'key') return { say: 'You cannot carry the key home. Hide it where it will last: the stone or the wooden box?' };
  if (!s.trees.includes('east') && s.chest === 'roof') return { say: 'The young monk by the pagoda has seeds. In 1910 you need something to climb.', at: who('novice') };
  if (!s.stone && !s.wood) return { say: 'The old monk in the hall keeps the key to the chest.', at: who('keeper') };
  return { say: 'Strike the bell to go home.', at: B };
}
export { CHEST };
