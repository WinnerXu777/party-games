// Townspeople who remember: decisions by a table of weights ("memory tensor"), fed by memories with witnesses and gossip.
// No language model, no dependencies. Runs in a browser and in Node. One step is one minute of town time.
//
//   S = X.W + (X.U)*(P.V) + b      one row of X per (person, somebody they can see)
//
// The first version of this idea, world-sim, has no column for a grudge or for news. Here four columns of X
// (trust, grudge, owed, news) are read straight from the person's memories, so remembering changes what they do.
(function (root) {
'use strict';
const DAY = 1440, SIGHT = 16, NIGHT_SIGHT = 7, HEAR = 26, CAP = 120, WALK = 1.1;

const FEATURES = ['night', 'workhours', 'mealtime', 'hunger', 'tired', 'athome', 'near', 'trust', 'grudge', 'owed', 'news', 'need', 'stir', 'recent', 'one'];
const TRAITS = ['curious', 'careful', 'greedy', 'loyal', 'deceitful', 'sociable'];
const ACTIONS = ['sleep', 'home', 'work', 'eat', 'talk', 'help', 'avoid', 'look'];
const SOCIAL = { talk: 1, help: 1, avoid: 1 };
const MEMORY_FEATURES = ['trust', 'grudge', 'owed', 'news'];
// b: bias, w: feature weights, mod: one feature times a mix of traits.
const SPEC = {
  sleep: { b: -2.0, w: { night: 4.5, tired: 1.8, athome: 0.4 } },
  home:  { b: -1.0, w: { night: 2.4, athome: -2.5 } },
  work:  { b: 0.3,  w: { workhours: 1.4, night: -3 }, mod: ['workhours', { greedy: 0.6 }] },
  eat:   { b: -1.6, w: { hunger: 4.2, mealtime: 0.9, night: -1 } },
  talk:  { b: -0.9, w: { near: 1.0, trust: 1.4, grudge: -5, news: 1.6, recent: -4, night: -3, workhours: -0.7 }, mod: ['one', { sociable: 1.3 }] },
  help:  { b: -1.6, w: { need: 2.8, trust: 1.4, owed: 3.4, grudge: -5, recent: -0.5, night: -3 }, mod: ['need', { loyal: 1.0, greedy: -0.8 }] },
  avoid: { b: -1.6, w: { grudge: 5.5, near: 0.6 }, mod: ['grudge', { careful: 2.0 }] },
  look:  { b: -2.4, w: { stir: 3.4, night: -1 }, mod: ['stir', { curious: 2.4, careful: -1.6 }] },
};
const HOLD = 0.35;   // a new wish must beat the present one by this much
const F = FEATURES.length, K = ACTIONS.length, T = TRAITS.length;
const fi = Object.fromEntries(FEATURES.map((n, i) => [n, i])), ai = Object.fromEntries(ACTIONS.map((n, i) => [n, i]));
const W = new Float32Array(F * K), V = new Float32Array(T * K), B = new Float32Array(K), MODF = new Int8Array(K).fill(-1);
ACTIONS.forEach((a, k) => {
  const s = SPEC[a]; B[k] = s.b;
  for (const n in s.w) W[fi[n] * K + k] = s.w[n];
  if (s.mod) { MODF[k] = fi[s.mod[0]]; for (const t in s.mod[1]) V[TRAITS.indexOf(t) * K + k] = s.mod[1][t]; }
});
// X: n*F, P: n*T, out: n*K
function score(X, P, n, out) {
  for (let r = 0; r < n; r++) for (let k = 0; k < K; k++) {
    let s = B[k], p = 0;
    for (let f = 0; f < F; f++) s += X[r * F + f] * W[f * K + k];
    if (MODF[k] >= 0) { for (let t = 0; t < T; t++) p += P[r * T + t] * V[t * K + k]; s += p * X[r * F + MODF[k]]; }
    out[r * K + k] = s;
  }
  return out;
}

// What a deed is worth, how long it stays, and whether it stays for ever when it was done to me.
const DEED = {
  stole:    { value: -1.1, half: 12, imp: 1.0, forever: true, stir: true },
  returned: { value: 0.75, half: 10, imp: 0.9, forever: true },
  helped:   { value: 0.6,  half: 8,  imp: 0.9, forever: true },
  gave:     { value: 0.35, half: 4,  imp: 0.7 },
  lost:     { value: 0,    half: 6,  imp: 0.9 },
  talked:   { value: 0.05, half: 0.9, imp: 0.45 },
  seen:     { value: 0,    half: 0.7, imp: 0.25 },
  old:      { value: 0.5,  half: 1e9, imp: 1, forever: true },
};
const TELLABLE = { stole: 1, returned: 1, helped: 1, gave: 1, lost: 1 };

const PLACES = {
  dyer:   { x: 9,  y: 11, name: 'the dye works' },
  herbs:  { x: 23, y: 11, name: 'the medicine shop' },
  well:   { x: 35, y: 17, name: 'the well' },
  noodle: { x: 46, y: 11, name: 'the noodle stall' },
  letters:{ x: 59, y: 11, name: "the letter writer's table" },
  tea:    { x: 73, y: 11, name: 'the tea house' },
  boats:  { x: 64, y: 27, name: 'the landing' },
  bridge: { x: 18, y: 27, name: 'the bridge' },
};
const CAST = [
  { id: 'shen', name: 'Dyer Shen',        work: 'dyer',    rest: ['well', 'tea'],     item: 'the blue cloth',   habit: 'I stood at the vats, like every day', t: [.35, .75, .4, .7, .1, .3] },
  { id: 'qiao', name: 'Herbalist Qiao',   work: 'herbs',   rest: ['bridge', 'tea'],   item: 'the ginseng root', habit: 'I ground medicine, like every day',   t: [.5, .8, .6, .4, .3, .4] },
  { id: 'tang', name: 'Noodle seller Tang', work: 'noodle', rest: ['well', 'tea'],    item: 'the copper ladle', habit: 'I cooked noodles, like every day',    t: [.7, .2, .5, .5, .3, .95] },
  { id: 'fang', name: 'Letter writer Fang', work: 'letters', rest: ['bridge', 'well'], item: 'the good brush',  habit: 'I wrote letters, like every day',     t: [.9, .4, .2, .6, .5, .5] },
  { id: 'mei',  name: 'Tea keeper Mei',   work: 'tea',     rest: ['tea', 'well'],     item: 'the tea tin',      habit: 'I poured tea, like every day',        t: [.6, .4, .4, .8, .2, .85] },
  { id: 'lu',   name: 'Boatman Lu',       work: 'boats',   rest: ['bridge', 'tea'],   item: 'the dried fish',   habit: 'I was with the boats, like every day', t: [.4, .5, .3, .9, .1, .35] },
];
// Old stories, for ever: [who did it, for whom, what]
const OLD = [
  ['lu', 'shen', 'pulled me out of the canal when we were children'], ['shen', 'lu', 'dyed the sail of my first boat for nothing'],
  ['mei', 'tang', 'lent me the money for my first pot'], ['qiao', 'mei', 'sat with my mother when she was ill'],
  ['fang', 'tang', 'wrote to my brother for me, every month'], ['tang', 'fang', 'fed me the winter I had no work'],
];

const CACHE = new WeakMap();      // worked-out trust and news per person, for the current minute only; never saved
const NEAREST = 8;                // nobody weighs more than the eight nearest people

class Town {
  constructor(seed = 1, opt = {}) {
    this.seed = this.r = seed >>> 0 || 1; this.t = 6 * 60; this.n = 0;     // day 0, 06:00
    this.useMemory = opt.useMemory !== false;    // false: the four memory columns stay 0 (the world-sim situation)
    this.gossip = opt.gossip !== false;
    this.you = { x: 40, y: 20, hidden: true };
    this.people = (opt.cast || CAST).map((c, i) => this.person(c, i));
    this.stalls = {}; this.events = []; this.stirs = []; this.copy = null; this.log = [];
    for (const p of this.people) this.stalls[p.id] = { item: p.item, gone: false, lostAt: 0, noticed: true, ev: 0 };
    if (!opt.cast) for (const [who, whom, what] of OLD) {
      const e = this.event('old', who, whom, null, what);
      for (const id of [who, whom]) this.remember(this.get(id), e, 'self');
    }
  }
  person(c, i) {
    const w = PLACES[c.work];
    return { ...c, t: c.t.slice(), face: c.id, x: w.x, y: w.y - 5, inside: true, act: 'sleep', target: null, until: 0, busy: 0, hunger: .3, tired: 0,
      mem: [], ver: 0, folded: {}, last: {}, needUntil: 0, i, why: null, say: null, sayUntil: 0, flips: 0, gifts: -1 };
  }
  rnd() { let t = (this.r = (this.r + 0x6D2B79F5) >>> 0); t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  get(id) { return this.people.find(p => p.id === id); }
  get day() { return Math.floor(this.t / DAY); }
  get min() { return this.t % DAY; }
  isNight() { return this.min < 330 || this.min > 1230; }
  nameOf(face) { return face === 'you' ? 'you' : (this.people.find(p => p.face === face) || { name: '?' }).name; }

  // ---- what happened, and who knows it ----
  event(did, who, whom, place, text) { const e = { id: ++this.n, did, who, whom, place, t: this.t, text: text || null, wit: [] }; this.events.push(e); return e; }
  sees(p, x, y) { return !p.inside && Math.hypot(p.x - x, p.y - y) <= (this.isNight() ? NIGHT_SIGHT : SIGHT); }
  witness(e, x, y, except) {
    for (const p of this.people) if (p !== except && this.sees(p, x, y)) this.remember(p, e, p.face === e.who || p.face === e.whom ? 'self' : 'saw');
  }
  remember(p, e, how, from) {
    const old = p.mem.find(m => m.ev === e.id);
    if (old) { if (how !== 'heard' && old.how === 'heard') { old.how = how; old.from = null; p.ver++; } return false; }
    const d = DEED[e.did];
    if (how !== 'heard' && !e.wit.includes(p.id)) e.wit.push(p.id);
    p.ver++; p.mem.push({ ev: e.id, did: e.did, who: e.who, whom: e.whom, place: e.place, t: e.t, text: e.text, item: e.item || null, how, from: from || null, got: this.t,
      forever: !!(d.forever && e.whom === p.face) || e.did === 'old' });
    if (p.mem.length > CAP) this.fade(p);
    return true;
  }
  strength(m) { return m.forever ? 1 : DEED[m.did].imp * Math.pow(.5, (this.t - m.t) / DAY / DEED[m.did].half) * (m.how === 'heard' ? .7 : 1); }
  fade(p) {       // small things go; what remains of them is a habit ("I often see Lu")
    const keep = [];
    for (const m of p.mem) if (this.strength(m) >= .06) keep.push(m); else this.fold(p, m);
    if (keep.length > CAP) {     // a full head drops its weakest quarter
      const by = new Map(keep.map(m => [m, this.strength(m)])); keep.sort((a, b) => by.get(b) - by.get(a));
      keep.splice(CAP * .75).forEach(m => this.fold(p, m)); keep.sort((a, b) => a.t - b.t);
    }
    p.mem = keep; p.ver++;
  }
  fold(p, m) { const o = m.who === p.face ? m.whom : m.who; if (o && o !== p.face) p.folded[o] = (p.folded[o] || 0) + 1; }
  // Trust is never stored. It is worked out from what the person remembers, so forgetting forgives.
  heads(p) {
    let c = CACHE.get(p);
    if (c && c.t === this.t && c.n === p.mem.length && c.v === p.ver) return c;
    c = { t: this.t, n: p.mem.length, v: p.ver, sum: {}, owed: {}, news: [] };
    for (const m of p.mem) {
      if (m.whom === p.face && (m.did === 'helped' || m.did === 'gave')) c.owed[m.who] = 1;
      if (TELLABLE[m.did] && m.t >= this.t - 6 * DAY) c.news.push([m, this.strength(m)]);
      if (!DEED[m.did].value) continue;
      const mine = m.whom === p.face ? 1.5 : .45 + .35 * p.t[3];
      let v = DEED[m.did].value * this.strength(m) * mine;
      if (m.did === 'stole' && p.mem.some(o => o.did === 'returned' && o.who === m.who && o.item === m.item && o.t > m.t)) v *= .3;
      c.sum[m.who] = (c.sum[m.who] || 0) + v;
    }
    CACHE.set(p, c); return c;
  }
  trust(p, face) { return Math.tanh(this.heads(p).sum[face] || 0); }
  news(p, face) {      // the best thing p could tell this person
    let best = null, bs = .12;
    const told = p.last['told:' + face] || [];
    for (const [m, str] of this.heads(p).news) {
      if (told.includes(m.ev) || m.who === face || (m.whom === face && m.did !== 'stole')) continue;
      if (m.did === 'stole' && m.who === p.face) continue;                                            // nobody tells on themselves
      if (m.did === 'stole' && p.t[3] > .6 && this.trust(p, m.who) > .35) continue;                      // the loyal cover for a friend
      const s = str * (m.did === 'stole' ? 1.3 : 1) * (m.whom === face ? 1.5 : 1);
      if (s > bs) { bs = s; best = m; }
    }
    return best && { m: best, s: Math.min(1, bs) };
  }
  tell(p, q, m) {      // news keeps its first witness: the event itself is passed on, never a new one
    (p.last['told:' + q.face] ||= []).push(m.ev);
    const fresh = this.remember(q, { ...m, id: m.ev }, 'heard', p.face);
    if (fresh) this.log.push({ t: this.t, kind: 'gossip', from: p.id, to: q.id, ev: m.ev });
    return fresh;
  }

  // ---- one minute ----
  step() {
    this.t++;
    if (this.min === 0) this.tidy();
    if (this.min === 420) this.needs();
    if (this.min === 360 && this.copyDue && this.day >= this.copyDue) this.arrive();
    this.stirs = this.stirs.filter(s => s.until > this.t);
    for (const p of this.people) {
      p.hunger = Math.min(1, p.hunger + (p.act === 'sleep' ? .0004 : .0016)); p.tired = Math.max(0, Math.min(1, p.tired + (p.act === 'sleep' ? -.0025 : .0009)));
      const s = this.stalls[p.id];
      if (s && s.gone && !s.noticed && !p.inside && Math.hypot(p.x - PLACES[p.work].x, p.y - PLACES[p.work].y) < 4 && this.t > s.lostAt + 25) {
        s.noticed = true;
        if (!p.mem.some(m => m.did === 'stole' && m.item === s.item && m.t >= s.lostAt)) {
          const e = this.event('lost', p.face, p.face, p.work); e.item = s.item; this.remember(p, e, 'self'); this.speak(p, `Where is ${s.item}? Somebody took it!`);
        }
      }
      if (this.min % 30 === p.i * 4 % 30 && !p.inside) this.glance(p);
    }
    this.decide();
    for (const p of this.people) this.move(p);
  }
  tidy() {           // midnight: small things fade; an event that nobody remembers is gone
    const live = new Set(); for (const p of this.people) { this.fade(p); for (const m of p.mem) live.add(m.ev); for (const k in p.last) if (k.startsWith('told:')) p.last[k] = p.last[k].slice(-40); }
    this.events = this.events.filter(e => live.has(e.id)); this.log = this.log.slice(-400);
  }
  glance(p) {        // small sightings, so that "have you seen Lu?" has an honest answer
    const near = this.people.filter(q => q !== p && q.face !== p.face && !q.inside && this.sees(p, q.x, q.y)).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
    for (const q of near.slice(0, NEAREST)) {
      const place = this.placeAt(q.x, q.y), m = p.mem.find(m => m.did === 'seen' && m.who === q.face && m.place === place && this.t - m.t < 240);
      if (!m) this.remember(p, { id: ++this.n, did: 'seen', who: q.face, whom: null, place, t: this.t, wit: [] }, 'saw');
    }
  }
  placeAt(x, y) { let b = null, d = 1e9; for (const k in PLACES) { const n = Math.hypot(PLACES[k].x - x, PLACES[k].y - y); if (n < d) { d = n; b = k; } } return b; }
  needs() { for (const p of this.people) if (this.rnd() < .3) p.needUntil = this.day * DAY + 600 + this.rnd() * 420; }
  needing(p) { return p.needUntil > this.t && this.min > 450 && !p.inside; }

  decide() {
    const rows = [], who = [], span = [];
    for (const p of this.people) {
      if (p.busy > this.t || (this.t + p.i) % 5) continue;
      const from = rows.length; rows.push([p, null, 0]);
      if (!p.inside) {
        const near = [];
        for (const q of this.people) if (q !== p && q.face !== p.face && !q.inside && q.act !== 'sleep') { const d = Math.hypot(p.x - q.x, p.y - q.y); if (d < SIGHT) near.push([p, q, d]); }
        if (near.length > NEAREST) near.sort((a, b) => a[2] - b[2]).length = NEAREST;
        rows.push(...near);
        if (!this.you.hidden) { const d = Math.hypot(p.x - this.you.x, p.y - this.you.y); if (d < SIGHT) rows.push([p, this.you, d]); }
      }
      who.push(p); span.push([from, rows.length]);
    }
    const n = rows.length; if (!n) return;
    const X = new Float32Array(n * F), P = new Float32Array(n * T), S = new Float32Array(n * K), m = this.min;
    rows.forEach(([p, q, d], r) => {
      const x = (name, v) => { X[r * F + fi[name]] = v; };
      x('one', 1); x('night', m < 330 || m > 1290 ? 1 : m > 1200 ? (m - 1200) / 90 : 0); x('workhours', (m > 400 && m < 700) || (m > 780 && m < 1020) ? 1 : 0);
      x('mealtime', (m > 690 && m < 780) || (m > 1040 && m < 1110) ? 1 : 0); x('hunger', p.hunger); x('tired', p.tired); x('athome', p.inside ? 1 : 0);
      const st = this.stirs.find(s => Math.hypot(s.x - p.x, s.y - p.y) < HEAR && !p.mem.some(e => e.ev === s.ev)); x('stir', st && !p.inside ? 1 : 0);
      if (q) {
        const face = q === this.you ? 'you' : q.face, tr = this.trust(p, face);
        x('near', 1 - d / SIGHT); x('recent', this.t - (p.last['talk:' + face] ?? -1e9) < 100 ? 1 : 0); x('need', q !== this.you && this.needing(q) ? 1 : 0);
        if (this.useMemory) {
          x('trust', Math.max(0, tr)); x('grudge', Math.max(0, -tr - .12)); const nw = this.news(p, face); x('news', nw ? nw.s : 0);
          x('owed', this.heads(p).owed[face] || 0);
        }
      }
      for (let k = 0; k < T; k++) P[r * T + k] = p.t[k];
    });
    score(X, P, n, S);
    for (let w = 0; w < who.length; w++) {
      const p = who[w];
      let best = -1e9, act = null, target = null; const seen = {};
      for (let r = span[w][0]; r < span[w][1]; r++) {
        const q = rows[r][1];
        for (let k = 0; k < K; k++) {
          const a = ACTIONS[k];
          if (!!SOCIAL[a] !== !!q || !this.can(p, a, q)) continue;
          let s = S[r * K + k]; if (p.act === a && p.target === (q ? q === this.you ? 'you' : q.id : null)) s += HOLD;
          if (!(a in seen) || s > seen[a].s) seen[a] = { s, q, r };
          if (s > best) { best = s; act = a; target = q; }
        }
      }
      const id = target ? target === this.you ? 'you' : target.id : null;
      if (act !== p.act || id !== p.target) { p.flips++; p.act = act; p.target = id; p.spot = null; }
      p.why = Object.entries(seen).map(([a, v]) => {
        let mem = 0; for (const f of MEMORY_FEATURES) { const x = X[v.r * F + fi[f]]; mem += x * W[fi[f] * K + ai[a]]; if (MODF[ai[a]] === fi[f]) for (let k = 0; k < T; k++) mem += x * p.t[k] * V[k * K + ai[a]]; }
        return { a, s: v.s, mem, to: v.q ? v.q === this.you ? 'you' : v.q.id : null };
      }).sort((a, b) => b.s - a.s);
    }
  }
  can(p, a, q) {      // only possible things are offered
    if (a === 'eat') return p.hunger > .25 && !this.isNight();
    if (a === 'sleep') return this.isNight() || p.tired > .9;
    if (a === 'help') return q !== this.you ? this.needing(q) : this.day > p.gifts && this.trust(p, 'you') > .35 && this.useMemory;
    if (a === 'talk') return q === this.you ? this.useMemory && (this.trust(p, 'you') > .15 || !!this.news(p, 'you')) : q.busy <= this.t;
    if (a === 'look') return !p.inside && this.stirs.length > 0;
    return true;
  }
  go(p, x, y, near = .6) {
    const d = Math.hypot(x - p.x, y - p.y); if (d <= near) return true;
    const s = Math.min(WALK * (p.act === 'avoid' ? 1.5 : 1), d - near + .01); p.x += (x - p.x) / d * s; p.y += (y - p.y) / d * s; return false;
  }
  spot(p, key) { if (!p.spot || p.spot.key !== key) { const c = PLACES[key]; p.spot = { key, x: c.x + (this.rnd() - .5) * 5, y: c.y + 1 + this.rnd() * 3 }; } return p.spot; }
  move(p) {
    if (p.sayUntil < this.t) p.say = null;
    if (p.busy > this.t) return;
    if (p.act === 'help' && p.target && !this.can(p, 'help', p.target === 'you' ? this.you : this.get(p.target) || {})) this.done(p, 0);
    const home = PLACES[p.work], q = p.target === 'you' ? this.you : p.target && this.get(p.target);
    if (p.inside && p.act !== 'sleep' && p.act !== 'home') { p.inside = false; p.x = home.x; p.y = home.y - 2; }
    if (p.act === 'sleep' || p.act === 'home') { if (!p.inside && this.go(p, home.x, home.y - 2)) p.inside = true; }
    else if (p.act === 'work') {
      const m = this.min, out = (m > 1020 && m < 1290);
      const s = p.copyOf ? this.spot(p, p.haunt[Math.floor(m / 200) % p.haunt.length]) : out ? this.spot(p, p.rest[(this.day + p.i) % p.rest.length]) : { x: home.x, y: home.y + 1 };
      this.go(p, s.x, s.y);
    } else if (p.act === 'eat') { const s = this.spot(p, p.work === 'tea' ? 'tea' : 'noodle'); if (this.go(p, s.x, s.y)) { p.hunger = 0; this.done(p, 12); } }
    else if (p.act === 'look') { const s = this.stirs[0]; if (!s) this.done(p, 0); else if (this.go(p, s.x, s.y, 4)) this.done(p, 6); }
    else if (p.act === 'avoid' && q) { const d = Math.hypot(p.x - q.x, p.y - q.y) || 1; this.go(p, Math.max(3, Math.min(79, p.x + (p.x - q.x) / d * 6 + .01)), Math.max(9, Math.min(29, p.y + (p.y - q.y) / d * 3))); p.last.avoided = this.t; }
    else if (p.act === 'talk' && q) { if (this.go(p, q.x, q.y, 2.2)) q === this.you ? this.approach(p) : this.talk(p, q); }
    else if (p.act === 'help' && q) {
      if (this.go(p, q.x, q.y, 2.2)) {
        if (q === this.you) this.present(p);
        else { q.needUntil = 0; const e = this.event('helped', p.face, q.face, this.placeAt(q.x, q.y)); this.remember(p, e, 'self'); this.remember(q, e, 'self'); this.witness(e, q.x, q.y); q.busy = this.t + 15; this.done(p, 15); this.speak(q, `Thank you, ${p.name}.`); }
      }
    }
  }
  done(p, wait) { p.act = 'idle'; p.target = null; p.busy = this.t + wait; }
  speak(p, text, len = 14) { p.say = text; p.sayUntil = this.t + len; }
  talk(p, q) {
    p.last['talk:' + q.face] = q.last['talk:' + p.face] = this.t;
    if (this.useMemory && this.trust(q, p.face) < -.25) { this.speak(q, 'I have nothing to say to you.'); this.done(p, 4); return; }
    q.busy = this.t + 8 + Math.floor(this.rnd() * 8); this.done(p, q.busy - this.t);
    const e = this.event('talked', p.face, q.face, this.placeAt(p.x, p.y)); this.remember(p, e, 'self'); this.remember(q, e, 'self');
    if (!this.gossip) return;
    for (const [a, b] of [[p, q], [q, p]]) for (let i = 0; i < 2; i++) { if (this.rnd() > .15 + .6 * a.t[5]) continue; const n = this.news(a, b.face); if (n && this.tell(a, b, n.m) && i === 0) this.speak(a, this.line(a, n.m, b.face)); }
  }
  approach(p) {
    p.last['talk:you'] = this.t; this.done(p, 8); const n = this.news(p, 'you');
    if (n) { (p.last['told:you'] ||= []).push(n.m.ev); this.speak(p, this.line(p, n.m, 'you'), 24); }
    else { const m = this.best(p, m => m.who === 'you' && DEED[m.did].value > .1); this.speak(p, m ? `Good to see you! I remember: ${this.line(p, m, 'you')}` : 'Good to see you!', 24); }
  }
  present(p) {
    p.gifts = this.day; this.done(p, 8); const m = this.best(p, m => m.who === 'you' && DEED[m.did].value > .1);
    this.speak(p, `Take this bun. ${m ? this.line(p, m, 'you') : 'You are a friend.'}`, 26); this.log.push({ t: this.t, kind: 'present', from: p.id });
  }
  best(p, ok) { return p.mem.filter(ok).sort((a, b) => this.strength(b) - this.strength(a) || b.t - a.t)[0]; }

  // ---- what you can do ----
  do(kind, id) {       // steal | return | help | gift
    const p = this.get(id), s = this.stalls[p.id], w = PLACES[p.work]; let e;
    if (kind === 'steal') { if (!s || s.gone) return null; s.gone = true; s.lostAt = this.t; s.noticed = false; e = this.event('stole', 'you', p.face, p.work); e.item = s.item; s.ev = e.id; this.stirs.push({ x: w.x, y: w.y, ev: e.id, until: this.t + 20 }); this.witness(e, w.x, w.y); if (e.wit.includes(p.id)) { s.noticed = true; this.speak(p, `Thief! That is ${s.item}!`); } }
    else if (kind === 'return') { if (!s || !s.gone) return null; s.gone = false; s.noticed = true; e = this.event('returned', 'you', p.face, p.work); e.item = s.item; this.remember(p, e, 'self'); this.witness(e, p.x, p.y); this.speak(p, `You bring back ${s.item}? Well. Thank you.`); }
    else if (kind === 'help') { if (!this.needing(p)) return null; p.needUntil = 0; e = this.event('helped', 'you', p.face, this.placeAt(p.x, p.y)); this.remember(p, e, 'self'); this.witness(e, p.x, p.y); this.speak(p, 'My back thanks you.'); }
    else { if (p.last.gift === this.day) return null; p.last.gift = this.day; e = this.event('gave', 'you', p.face, this.placeAt(p.x, p.y)); this.remember(p, e, 'self'); this.witness(e, p.x, p.y); this.speak(p, 'For me? Thank you.'); }
    return e;
  }
  // ask(id, 'today' | 'yesterday' | 'before' | 'old' | 'me' | 'news' | 'seen:<face>'). The answer comes only from this person's memory.
  ask(id, q) {
    const p = this.get(id), out = (text, m) => ({ text, mem: m || null });
    if (p.act === 'sleep' && p.inside) return out('(asleep)');
    if (this.useMemory && this.trust(p, 'you') < -.25) { const m = this.best(p, m => m.did === 'stole' && m.who === 'you'); return out(`I have nothing to say to you. ${m ? this.line(p, m, 'you') : ''}`.trim(), m); }
    const back = { today: 0, yesterday: 1, before: 2 }[q];
    if (back !== undefined) {
      const d = this.day - back, ms = p.mem.filter(m => Math.floor(m.t / DAY) === d && m.how !== 'heard' && m.did !== 'old').sort((a, b) => this.strength(b) - this.strength(a)).slice(0, 2);
      if (ms.length) return out([...new Set(ms.map(m => this.line(p, m, 'you')))].join(' '), ms[0]);
      return out(back === 0 ? 'Nothing yet today.' : back === 1 ? `${p.habit}. Why do you ask?` : 'That is some days ago. It was a day like the others.');
    }
    if (q === 'old') { const m = this.best(p, m => m.did === 'old' && m.whom === p.face) || this.best(p, m => m.did === 'old'); return m ? out(this.line(p, m, 'you'), m) : out('Old times? That is long ago. Who can remember?'); }
    if (q === 'me') { const ms = p.mem.filter(m => (m.who === 'you' || m.whom === 'you') && m.did !== 'talked').sort((a, b) => this.strength(b) - this.strength(a)).slice(0, 2); return ms.length ? out(ms.map(m => this.line(p, m, 'you')).join(' '), ms[0]) : out('About you? Nothing. I do not know you yet.'); }
    if (q === 'news') { const n = this.news(p, 'you'); if (!n) return out('Nothing new that I know of.'); (p.last['told:you'] ||= []).push(n.m.ev); return out(this.line(p, n.m, 'you'), n.m); }
    if (q.startsWith('seen:')) { const f = q.slice(5), m = p.mem.filter(m => (m.who === f || m.whom === f) && m.how !== 'heard' && m.did !== 'old' && m.place).sort((a, b) => b.t - a.t)[0]; return m ? out(`${this.nameOf(f)}? ${this.when(m.t)} at ${PLACES[m.place].name}.`, m) : out(p.folded[f] ? `${this.nameOf(f)}? Often, but not lately.` : `${this.nameOf(f)}? I have not seen them.`); }
    return out('...');
  }
  // A chat with you is a small memory too, once a day.
  meet(id) { const p = this.get(id); if (p.last.met === this.day) return; p.last.met = this.day; this.remember(p, this.event('talked', 'you', p.face, this.placeAt(p.x, p.y)), 'self'); }
  when(t) { const d = this.day - Math.floor(t / DAY), h = Math.floor(t % DAY / 60), part = h < 11 ? 'morning' : h < 14 ? 'noon' : h < 18 ? 'afternoon' : 'evening'; return d === 0 ? `Today, ${part}` : d === 1 ? `Yesterday, ${part}` : `${d} days ago, ${part}`; }
  line(p, m, to) {
    const N = (f, obj) => f === p.face ? (obj ? 'me' : 'I') : f === to && to === 'you' ? 'you' : f === to ? 'you' : this.nameOf(f);
    const w = N(m.who), o = N(m.whom, true), at = m.place ? ' at ' + PLACES[m.place].name : '', src = m.how === 'heard' ? ` ${this.nameOf(m.from)} told me.` : m.how === 'saw' && m.did !== 'seen' ? ' I saw it.' : '';
    const own = m.whom === p.face ? 'my ' + (m.item || '').replace('the ', '') : `${m.item} from ${o}`;
    const c = { stole: `${w} took ${own}.`, returned: `${w} brought back ${m.item}.`, helped: `${w} helped ${o}${at}.`, gave: `${w} gave ${o} a present.`,
      lost: m.who === p.face ? `Somebody took ${own}, and I do not know who.` : `Somebody took ${m.item} from ${this.nameOf(m.whom)}.`,
      talked: `${w} talked with ${o}${at}.`, seen: `I saw ${w}${at}.`, old: m.whom === p.face ? `${w} ${m.text}.` : `Ask ${this.nameOf(m.whom)}. They say: "${this.nameOf(p.face)} ${m.text}."` }[m.did];
    return (c[0].toUpperCase() + c.slice(1)) + (this.day > Math.floor(m.t / DAY) && m.did !== 'old' ? ` That was ${this.when(m.t).toLowerCase()}.` : '') + src;
  }

  // ---- the one too many ----
  invite() { if (!this.copy) this.copyDue = this.day + 1; }        // comes at six the next morning
  arrive() {
    this.copyDue = 0; const c = this.people[Math.floor(this.rnd() * this.people.length)], base = CAST.find(x => x.id === c.id) || c;
    const free = Object.keys(PLACES).filter(k => Math.abs(PLACES[k].x - PLACES[c.work].x) > 18);
    const q = this.person(base, this.people.length); q.id = 'copy'; q.copyOf = c.id; q.haunt = [0, 1, 2].map(() => free[Math.floor(this.rnd() * free.length)]);
    if (this.rnd() < .5) this.people.push(q); else this.people.unshift(q);      // its place in the list gives nothing away
    this.copy = { id: q.id, of: c.id, t: this.t };
  }
  banish() { this.people = this.people.filter(p => p.id !== 'copy'); this.copy = null; }

  save() { const { people, stalls, events, stirs, copy, copyDue, log, you, seed, r, t, n, useMemory, gossip } = this; return JSON.stringify({ people, stalls, events, stirs, copy, copyDue, log, you, seed, r, t, n, useMemory, gossip }); }
  static load(s) { const o = Object.create(Town.prototype); return Object.assign(o, JSON.parse(s)); }
}
const api = { Town, score, FEATURES, TRAITS, ACTIONS, PLACES, CAST, DEED, DAY, SIGHT, F, K, T };
if (typeof module !== 'undefined') module.exports = api; else root.Mind = api;
})(typeof self !== 'undefined' ? self : this);
