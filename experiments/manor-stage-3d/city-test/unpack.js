// The files of a room, and how its shapes come out of them. Without three.js, so that a worker can do it beside the drawing (unpack.worker.js): on an iPhone unpacking the courtyard takes half a second, in which the picture would stand still.
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// Files on the web are big and never change in place (a new version gets a new folder, v1, v2 ...), so with `keep` the page stores them itself and a second visit downloads nothing.
const STORE = 'manor-rooms', plain = u => u.replace(/\/v\d+\//, '/');
export async function grab(url, tell, keep) {
  const full = new URL(url, location.href).href; let box = null, b; if (keep) try { box = await caches.open(STORE); } catch { /* private window, or an old browser */ }
  const had = box && await box.match(full); if (had) b = new Uint8Array(await had.arrayBuffer());
  else {
    const r = await fetch(full); if (!r.ok) throw new Error('missing ' + url); const all = +r.headers.get('content-length') || 0, bits = [], from = r.body.getReader(); let n = 0; for (;;) { const { done, value } = await from.read(); if (done) break; bits.push(value); n += value.length; tell(all ? n / all : 0.5); }
    b = new Uint8Array(n); n = 0; for (const q of bits) { b.set(q, n); n += q.length; }
    if (box) box.put(full, new Response(b.slice())).then(async () => { for (const k of await box.keys()) if (k.url !== full && plain(k.url) === plain(full)) box.delete(k); }).catch(() => {});      // no room left on the phone: it is downloaded again next time
  }
  tell(1); if (b[0] === 0x1f && b[1] === 0x8b && b[2] === 8) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); return b;
}
export const stored = (url, keep = false, tell = () => {}) => grab(url, tell, keep);
export const opened = b => {
  const n = new DataView(b.buffer).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))), at = 4 + n;
  return { head, raw: b, part: k => b.subarray(at + head.parts[k][0], at + head.parts[k][0] + head.parts[k][1]) };
};
export const read = async (url, tell, keep) => opened(await grab(url, tell, keep));
const unpack = (n, stride, src) => { const out = new Uint8Array(n * stride); MeshoptDecoder.decodeVertexBuffer(out, n, stride, src); return out; };

// `without`: boxes on the plan, [x0, y0, x1, y1] (y north), in which this part draws nothing, because another part brings its own version of what stands there
function leaveOut(index, spot, { lo, size }, boxes) {
  const q = size / 65535, B = boxes.map(([x0, y0, x1, y1]) => [(x0 - lo[0]) / q, (-y1 - lo[2]) / q, (x1 - lo[0]) / q, (-y0 - lo[2]) / q]), n = spot.length / 8, inside = new Uint8Array(n);
  for (let i = 0; i < n; i++) { const x = spot[i * 8], z = spot[i * 8 + 2]; for (let k = 0; k < B.length; k++) { const b = B[k]; if (x > b[0] && x < b[2] && z > b[1] && z < b[3]) { inside[i] = k + 1; break; } } }
  for (let i = 0; i < index.length; i += 3) { const k = inside[index[i]]; if (k && k === inside[index[i + 1]] && k === inside[index[i + 2]]) index[i + 1] = index[i + 2] = index[i]; }
}

// `cut`: boxes like those of `without`, but every triangle is cut off exactly at their edges. For long walls, whose triangles reach far beyond the box. A fifth entry lists materials (their numbers in room.bin) that stay, such as the ground, or, as { only: [...], top, from }, those that go, and up to (and from) which height. A sixth gives the plug a name.
// What was cut off becomes a block of its own, the plug, which is drawn until the part that brings the new version has arrived (join with `opens`: true, or the plug's name)
function cutOut({ index, cells, spot, nor, lit, lo, size }, boxes) {
  const q = size / 65535, B = boxes.map(([x0, y0, x1, y1]) => [(x0 - lo[0]) / q, (-y1 - lo[2]) / q, (x1 - lo[0]) / q, (-y0 - lo[2]) / q]), n = spot.length / 8, S = [], N = [], L = [], out = [], signed = v => (v > 127 ? v - 256 : v); let count = n;
  const YY = i => (i < n ? spot[i * 8 + 1] : S[(i - n) * 8 + 1]), X = i => (i < n ? spot[i * 8] : S[(i - n) * 8]), Z = i => (i < n ? spot[i * 8 + 2] : S[(i - n) * 8 + 2]), get = (a, A, w, i, k) => (i < n ? a[i * w + k] : A[(i - n) * w + k]);
  const between = (a, b, t) => {                                                       // a new corner on the edge from a to b
    for (let k = 0; k < 8; k++) { const u = get(spot, S, 8, a, k), v = get(spot, S, 8, b, k); S.push(k === 3 || k === 7 ? u : Math.round(u + (v - u) * t)); const c = get(lit, L, 8, a, k), d = get(lit, L, 8, b, k); L.push(k < 4 ? Math.round(c + (d - c) * t) : Math.round(signed(c) + (signed(d) - signed(c)) * t) & 255); }
    const near = t < 0.5 ? a : b; for (let k = 0; k < 4; k++) N.push(get(nor, N, 4, near, k)); return count++; };
  const split = (P, at, edge, less) => { const keep = [], rest = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], u = at(a) - edge, v = at(b) - edge, out = less ? u <= 0 : u >= 0; (out ? keep : rest).push(a); if (u * v < 0) { const c = between(a, b, u / (u - v)); keep.push(c); rest.push(c); } }); return [keep, rest]; };
  const fan = P => { for (let i = 2; i < P.length; i++) out.push(P[0], P[i - 1], P[i]); };
  const off = {}, stays = (list = [], m) => (list.only ? !list.only.includes(m) : list.includes(m)), part = (start, size, own) => { const from = out.length; for (let i = start; i < start + size; i += 3) {
    let todo = [[index[i], index[i + 1], index[i + 2]]];
    for (const [j, b] of B.entries()) { if (stays(boxes[j][4], spot[index[i] * 8 + 3] % 256)) continue; const next = []; for (const P of todo) { const xs = P.map(X), zs = P.map(Z); if (Math.max(...xs) <= b[0] || Math.min(...xs) >= b[2] || Math.max(...zs) <= b[1] || Math.min(...zs) >= b[3]) { next.push(P); continue; }
      let rest = P; for (const [at, edge, less] of [[X, b[0], true], [X, b[2], false], [Z, b[1], true], [Z, b[3], false]]) { if (rest.length < 3) break; const [keep, r] = split(rest, at, edge, less); if (keep.length > 2) next.push(keep); rest = r; } const top = (boxes[j][4] || {}).top; if (top !== undefined && rest.length > 2) { const [over, r] = split(rest, P0 => -YY(P0), -(top - lo[1]) / q, true); if (over.length > 2) next.push(over); rest = r; } const from0 = (boxes[j][4] || {}).from; if (from0 !== undefined && rest.length > 2) { const [under, r] = split(rest, P0 => YY(P0), (from0 - lo[1]) / q, true); if (under.length > 2) next.push(under); rest = r; } if (own && rest.length > 2) (off[boxes[j][5] || ''] ||= []).push(rest); } todo = next; }
    todo.forEach(fan); } return [from, out.length - from]; };
  const done = cells.map(c => { const [start, count] = part(c.start, c.count, true); return { ...c, start, count, far: c.far && part(...c.far) }; }), more = (a, A) => { const t = new a.constructor(a.length + A.length); t.set(a); t.set(A, a.length); return t; };
  for (const [name, cutoff] of Object.entries(off)) { const start = out.length, all = cutoff.flat(), Y = i => (i < n ? spot[i * 8 + 1] : S[(i - n) * 8 + 1]), span = [X, Y, Z].map((f, k) => { let a = 1e9, b = -1e9; for (const i of all) { const v = f(i) * q + lo[k]; if (v < a) a = v; if (v > b) b = v; } return [a, b]; }); cutoff.forEach(fan); done.push({ start, count: out.length - start, min: span.map(v => v[0]), max: span.map(v => v[1]), plug: name || true }); }
  return { index: new Uint32Array(out), cells: done, spot: more(spot, S), nor: more(nor, N), lit: more(lit, L) };
}

const quarter = (n, spot, nor, lit) => {
  const s8 = v => (v > 127 ? v - 256 : v), u8 = v => Math.max(-127, Math.min(127, Math.round(v))) & 255;
  for (let i = 0; i < n; i++) {
    const p = i * 8, x = spot[p]; spot[p] = 65535 - spot[p + 2]; spot[p + 2] = x; const l = p + 4, a = s8(lit[l]); lit[l] = u8(-s8(lit[l + 2])); lit[l + 2] = a & 255;
    const o = i * 4; let u = s8(nor[o]) / 127, v = s8(nor[o + 1]) / 127, w = 1 - Math.abs(u) - Math.abs(v); if (w < 0) [u, v] = [(1 - Math.abs(v)) * (u >= 0 ? 1 : -1), (1 - Math.abs(u)) * (v >= 0 ? 1 : -1)];
    let [e, f, g] = [-w, v, u]; const k = Math.abs(e) + Math.abs(f) + Math.abs(g) || 1; e /= k; f /= k; g /= k; if (g < 0) [e, f] = [(1 - Math.abs(f)) * (e >= 0 ? 1 : -1), (1 - Math.abs(e)) * (f >= 0 ? 1 : -1)]; nor[o] = u8(e * 127); nor[o + 1] = u8(f * 127);
  }
};
/* The shapes of one part of the place as the graphics chip wants them. A function of its own, so that a part that was thrown out can be made again from its file, and so that it holds on to nothing but the file's head */
export const shaper = (h, { set, without, after, cut, turn, drop }) => (file, baked) => {
  const n = h.vertices; let index = new Uint32Array(h.indices), cells = h.cells; MeshoptDecoder.decodeIndexBuffer(new Uint8Array(index.buffer), h.indices, 4, file.part('idx'));
  let spot = new Uint16Array(unpack(n, 16, file.part('geo')).buffer), norA = unpack(n, 4, file.part('nor')), litA = baked ? unpack(n, 8, baked.part(set)) : new Uint8Array(n * 8).fill(90); if (turn) quarter(n, spot, norA, litA); if (without.length) leaveOut(index, spot, h, without); if (drop.length) for (let i = 0; i < index.length; i += 3) if (drop.includes(spot[index[i] * 8 + 3] % 256)) index[i + 1] = index[i + 2] = index[i]; if (after) for (let i = 7; i < spot.length; i += 8) if (spot[i]) spot[i] += after;
  if (cut.length) ({ index, cells, spot, nor: norA, lit: litA } = cutOut({ index, cells, spot, nor: norA, lit: litA, lo: h.lo, size: h.size }, cut));
  if (!baked) for (let i = 0; i < n * 8; i++) if (i % 8 > 3) litA[i] = 0;
  return { index, cells, spot, norA, litA };
};
