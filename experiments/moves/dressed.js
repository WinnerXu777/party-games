// The finished people of ../people in the place of the borrowed bodies: who = 'tang:woman_kind:F:34:seed' (dynasty : kind of outfit or group : sex : age : seed). Same calls as Body in try_person.js.
import { Crowd } from 'people/people.js';
import * as WARDROBE from 'people/wardrobes.js';
// people are not all as tall as the clip: in a saddle or on a cart the seat has to stay where it is, not the ground
const lift = (c, w) => { if (!c?.mounted) return 0; if (c.loop) return c.mounted; const u = Math.min(1, Math.max(0, ((w.a - c.first + w.k) / c.count - .3) / .4)); return c.mounted * (c.id === 'dismount' ? 1 - u : u); };
export class Dressed {
  constructor(who) { [this.dynasty, this.kind, this.sex, this.age, this.seed] = who.split(':'); this.h = { sex: this.sex, size: 1 }; }
  async load(moves, scene, still) { this.moves = moves;                                                       // one Crowd for everybody of a dynasty
    const W = WARDROBE[this.dynasty], all = scene.userData.crowds ||= {}; all[this.dynasty] ||= new Crowd({ base: 'kit/', dynasty: this.dynasty, wardrobe: W, moves: moves.tex, ...(still ? { far: [40, 80] } : {}) }).load().then(c => { scene.add(c); return c; });
    this.all = await all[this.dynasty]; const id = this.look = this.all.look(this.who()); this.h.size = id.data[1][3]; return this;
  }
  who() { const k = this.kind in WARDROBE[this.dynasty].kinds ? { kind: this.kind } : { group: this.kind }; return { ...k, sex: this.sex, age: +this.age, seed: +this.seed }; }
  crowd(people) { this.people = people; this.ids = people.map(() => this.all.add(this.who())); this.size0 = this.ids.map(i => this.all.people[i].data[1][3]); return null; }
  place(t) { this.now = this.people.map((p, i) => { let w = p.at(t); const id = this.ids[i], S = p.size || 1, up = lift(this.moves.clips[w.id], w); if (up) w = { ...w, z: (w.z || 0) + up * (1 - S * this.size0[i]) }; this.all.people[id].data[1][3] = this.size0[i] * S; this.all.place(id, w.x, w.z || 0, -w.y, w.turn); this.all.gait(id, w.a, w.b, w.k); this.all.floor?.(id, w.floor ?? null); const c = this.moves.clips[w.id]; if (this.all.eyes && c?.eyes) { const u = (w.a - c.first + w.k) / c.count; this.all.eyes(id, c.eyes === 'closed' ? 1 : c.eyes === 'closing' ? Math.max(0, u * 4 - 3) : Math.max(0, 1 - u * 4)); } else this.all.eyes?.(id, 0); return w; }); }
}
