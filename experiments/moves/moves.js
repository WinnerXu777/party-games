// The movements in the page: clips.json and clips_M/F.bin.gz (bake.py) -> one float texture for each set of lengths, one row for each moment, three texels for each bone.
// A person needs three numbers: moment a, moment b, and how far between. A whole crowd is therefore one attribute to send in each frame.
import * as THREE from 'three';
export const PER_LINE = 11, WIDE = 58 * 3 * PER_LINE;                               // moments side by side in one line of the texture
export const GLSL = `
uniform highp sampler2D tMoves; attribute vec3 gait;
mat4 boneAt(int row, int bone) { int i = row * 174 + bone * 3; ivec2 p = ivec2(i % ${WIDE}, i / ${WIDE}); vec4 x = texelFetch(tMoves, p, 0), y = texelFetch(tMoves, p + ivec2(1, 0), 0), z = texelFetch(tMoves, p + ivec2(2, 0), 0); return mat4(x.x, y.x, z.x, 0., x.y, y.y, z.y, 0., x.z, y.z, z.z, 0., x.w, y.w, z.w, 1.); }
mat4 boneNow(int bone) { return boneAt(int(gait.x), bone) * (1. - gait.z) + boneAt(int(gait.y), bone) * gait.z; }`;

async function open(url) { let b = await fetch(url).then(r => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); }); const two = new Uint8Array(b, 0, 2); if (two[0] === 31 && two[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); return b; }
export { open };

export class Moves {
  async load(base = 'moves/', skeleton = 'moves/skeleton.json') {
    const [t, sk, m, f] = await Promise.all([fetch(base + 'clips.json').then(r => r.json()), fetch(skeleton).then(r => r.json()), open(base + 'clips_M.bin.gz'), open(base + 'clips_F.bin.gz')]);
    this.sk = sk; this.ix = Object.fromEntries(sk.names.map((k, i) => [k, i])); this.rows = t.rows; this.clips = Object.fromEntries(t.clips.map(c => [c.id, c])); for (const [k, v, tools] of [['carry_head_or_arms', 'carry_arms'], ['plane_or_adze', 'adze'], ['row_war_canoe', 'dragon_boat_paddle'], ['lead_camel', 'lead_animal'], ['ride_horse', 'ride_walk'], ['kick_ball_circle', 'kick_ball'], ['act_on_stage', 'opera_gesture'], ['tomb_sweep', 'sweep'], ['count', 'count_rods'], ['chant', 'chant_sutra'], ['tell_story', 'storyteller'], ['play_music', 'play_qin'], ['dance', 'long_sleeve_dance'], ['board_game', 'play_chess'], ['watch', 'listen'], ['clap', 'clap_cheer'], ['sing', 'opera_gesture'], ['paddle', 'dragon_boat_paddle'], ['look_moon', 'look_at_moon'], ['sweep_tomb', 'sweep'], ['heat_bone', 'heat_oracle_bone'], ['practise_arms', 'drill_halberd'], ['strike_plate', 'beat_gong_parade'], ['whirl', 'whirl_dance'], ['print', 'print_blocks'], ['deliver_food', 'porter_food'], ['shave', 'shave_head'], ['read_news', 'read_newspaper'], ['smoke', 'smoke_pipe'], ['puppet', 'shadow_puppets'], ['cricket', 'cricket_fight'], ['dragon_dance_head', 'dragon_dance', ['dragonhead']], ['procession_carry_back', 'procession_carry', []]]) this.clips[k] = tools ? { ...this.clips[v], tools } : this.clips[v]; this.tex = { M: this.unpack(m, sk.M), F: this.unpack(f, sk.F) }; return this;
  }
  unpack(buf, S) {
    const B = 58, d = new Int16Array(buf), w = B * 7; for (let i = w; i < d.length; i++) d[i] += d[i - w];
    const H = Math.ceil(this.rows / PER_LINE), out = new Float32Array(WIDE * H * 4), g = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), a = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), inv = S.rest.map(r => new THREE.Quaternion(...r).normalize().invert());
    for (let r = 0; r < this.rows; r++) for (let b = 0; b < B; b++) { const i = (r * B + b) * 7; q.set(d[i], d[i + 1], d[i + 2], d[i + 3]).normalize().multiply(inv[b]); p.set(d[i + 4], d[i + 5], d[i + 6]).multiplyScalar(1 / 8000).sub(a.fromArray(S.at[b]).applyQuaternion(q)); const e = g.compose(p, q, one).elements, o = (r * 174 + b * 3) * 4; for (let k = 0; k < 3; k++) { out[o + k * 4] = e[k]; out[o + k * 4 + 1] = e[4 + k]; out[o + k * 4 + 2] = e[8 + k]; out[o + k * 4 + 3] = e[12 + k]; } }
    const t = new THREE.DataTexture(out, WIDE, H, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return t;
  }
  // one moment of a clip, u from 0 to 1. way: the ground under the person since the clip began [x, y, turn]
  at(id, u, sex = 'M') {
    const c = this.clips[id]; u = c.loop ? u - Math.floor(u) : Math.min(1, Math.max(0, u)); const last = c.loop ? c.count : c.count - 1, f = Math.min(u * last, last - 1e-4), i = Math.floor(f), k = f - i; let way = [0, 0, 0]; if (c.way) { const w = c.way[sex], p = w[i], q = w[Math.min(i + 1, w.length - 1)]; way = p.map((v, j) => v + (q[j] - v) * k); } return { a: c.first + i, b: c.first + (i + 1) % c.count, k, way };
  }
  // where a socket is now, in the town: w as from at(), with x, y, z, turn
  socket(w, sock, sex = 'M', size = 1, out = new THREE.Vector3()) { const b = this.ix[sock], e = this.tex[sex].image.data, p = this.sk[sex].at[b], q = [0, 1, 2].map(k => { const f = row => { const o = (row * 58 + b) * 12 + k * 4; return e[o] * p[0] + e[o + 1] * p[1] + e[o + 2] * p[2] + e[o + 3]; }; return (f(w.a) * (1 - w.k) + f(w.b) * w.k) * size; }), c = Math.cos(w.turn), s = Math.sin(w.turn); return out.set(w.x + c * q[0] - s * q[1], w.y + s * q[0] + c * q[1], (w.z || 0) + q[2]); }
  // is the thing in the hand there at this moment (a sack that has been put down, a net that has been thrown)? w: what at() or day() gave, with its id
  shown(w, tool) { const c = this.clips[w.id], s = c.shown && (Array.isArray(c.shown) ? c.shown : c.shown[tool]); if (!s) return true; const u = (w.a - c.first + w.k) / c.count; return s.some(([p, q]) => u >= p && u <= q); }
  // a day in a few lines, from the place [x, y, direction]: [['stand', seconds], ['start'], ['walk', rounds], ['stop'], ['left'], ['back'], ['do', id, seconds]]. gait: a line of GAITS
  day(gait, steps, from, { sex = 'M', size = 1, rate = 1 } = {}) {
    const C = this.clips, L = [], go = (p, g) => { const c = Math.cos(p[2]), s = Math.sin(p[2]); return [p[0] + size * (c * g[0] - s * g[1]), p[1] + size * (s * g[0] + c * g[1]), p[2] + g[2]]; }; let at = 0, p = from;
    for (const [act, much = 0, more = 0] of steps) {
      const id = act === 'walk' ? gait : act === 'do' ? much : `${gait}.${act}`, c = C[id], o = { act, id, at, p, c }; if (!c) throw new Error('no clip ' + id);
      if (act === 'walk') { const into = C[gait + '.start'].phase, out = C[gait + '.stop'].phase; o.into = into; o.many = ((out - into) % 1 + 1) % 1 + much; o.long = o.many * c.seconds; p = go(p, [0, -c.stride[sex] * o.many, 0]); } else if (c.loop) { const last = L.length === steps.length - 1; o.long = act === 'do' ? more || c.seconds : !L.length || last ? much : Math.max(1, Math.round(much / c.seconds)) * c.seconds; if (act === 'stand' && !L.length) o.into = 1 - much / c.seconds; }      /* a first stand ends, and a last one begins, where the others join */ else { o.long = c.seconds; p = go(p, c.way ? c.way[sex].at(-1) : [0, 0, 0]); }
      o.long /= rate; at += o.long; L.push(o);
    }
    const f = t => { t = ((t % at) + at) % at; let i = L.length - 1; while (L[i].at > t) i--; const o = L[i], s = (t - o.at) * rate, u = s / o.c.seconds; let m, g; if (o.act === 'walk') { m = this.at(o.id, o.into + u, sex); g = [0, -o.c.stride[sex] * u, 0]; } else { m = this.at(o.id, u + (o.into || 0), sex); g = o.c.loop ? [0, 0, 0] : m.way; } const [x, y, turn] = go(o.p, g); return { ...m, id: o.id, x, y, turn }; }; f.long = at; f.end = p; return f;
  }
}
