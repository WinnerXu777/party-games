// All shapes of the town that are made of one material lie in one long buffer and are drawn with one call, however many houses there are. A piece is put in (add), switched on and off, and taken out again (free).
import * as THREE from 'three';
const frustum = new THREE.Frustum(), M4 = new THREE.Matrix4(), S = new THREE.Sphere();
const ROWS = [['position', 3, 12, 'FLOAT', false], ['normal', 4, 4, 'BYTE', true], ['uv', 2, 8, 'FLOAT', false], ['tint', 4, 4, 'UNSIGNED_BYTE', true], ['index', 1, 4, 'UNSIGNED_INT', false]];
/** which owners a camera sees: worked out once for each camera and picture, and used by all materials */
export class Eye {
  constructor() { this.known = new WeakMap(); this.owners = new Set(); this.version = 0; this.number = 0; this.mode = 'all'; }
  /** mode: all, what is shown; corners, without the horizon; mirror, the plainer shapes for the picture in the water */
  look(camera) { const e = M4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements, mode = this.mode; let k = this.known.get(camera); if (!k) this.known.set(camera, k = {}); const c = k[mode] ||= { id: this.number++, m: new Float64Array(16), version: -1, stamp: 0 }; let same = c.version === this.version; for (let i = 0; i < 16; i++) if (c.m[i] !== e[i]) { same = false; c.m[i] = e[i]; } if (same) return c; c.version = this.version; c.stamp++;
    frustum.setFromProjectionMatrix(M4, camera.coordinateSystem, camera.reversedDepth); for (const o of this.owners) if (mode === 'mirror' ? o.mirror : o.on && (mode === 'all' || !o.far)) { S.center.set(o.c[0], o.c[1], o.c[2]); S.radius = o.r; if (frustum.intersectsSphere(S)) o.seen[c.id] = c.stamp; } return c; }
  add(o) { o.seen = []; this.owners.add(o); return o; } drop(o) { this.owners.delete(o); }
}
export class Pool extends THREE.BatchedMesh {
  constructor(material, eye, gl, points = 4096, corners = 8192) {
    super(1, 3, 3, material); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)); g.setIndex([0, 1, 2]); this.addInstance(this.addGeometry(g)); this._indirectTexture.needsUpdate = this._matricesTexture.needsUpdate = true;
    this.eye = eye; this.gl = gl; this.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4); this.boundingBox = new THREE.Box3(new THREE.Vector3(-1e4, -1e4, -1e4), new THREE.Vector3(1e4, 1e4, 1e4)); this.items = new Set(); this.live = []; this.stale = true; this.frustumCulled = false; this.sized = [0, 0]; this.grow(points, corners); this.spans = { v: [[0, points]], i: [[0, corners]] };
  }
  /** the shapes lie on the graphics card only; to get more room they are copied there */
  grow(points, corners) { const gl = this.gl, was = this.raw, now = this.raw = {}, g = new THREE.BufferGeometry(); for (const [name, n, size, type, norm] of ROWS) { const count = name === 'index' ? corners : points, b = now[name] = gl.createBuffer(), first = name === 'index' ? gl.ELEMENT_ARRAY_BUFFER : gl.ARRAY_BUFFER, held = name === 'index' && gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING); gl.bindBuffer(first, b); gl.bindBuffer(first, held || null); gl.bindBuffer(gl.COPY_WRITE_BUFFER, b); gl.bufferData(gl.COPY_WRITE_BUFFER, count * size, gl.STATIC_DRAW); if (was) { gl.bindBuffer(gl.COPY_READ_BUFFER, was[name]); gl.copyBufferSubData(gl.COPY_READ_BUFFER, gl.COPY_WRITE_BUFFER, 0, 0, this.sized[name === 'index' ? 1 : 0] * size); gl.bindBuffer(gl.COPY_READ_BUFFER, null); } const a = new THREE.GLBufferAttribute(b, gl[type], n, size / n, count, norm); a.normalized = norm; if (name === 'index') g.index = a; else g.setAttribute(name, a); } gl.bindBuffer(gl.COPY_WRITE_BUFFER, null); this.geometry.dispose(); this.geometry = g; this.sized = [points, corners]; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4); g.boundingBox = new THREE.Box3(new THREE.Vector3(-1e4, -1e4, -1e4), new THREE.Vector3(1e4, 1e4, 1e4)); }
  take(kind, n) { const L = this.spans[kind]; for (let i = 0; i < L.length; i++) { const s = L[i]; if (s[1] >= n) { const at = s[0]; s[0] += n; s[1] -= n; if (!s[1]) L.splice(i, 1); return at; } } return -1; }
  give(kind, at, n) { const L = this.spans[kind]; let i = L.findIndex(s => s[0] > at); if (i < 0) i = L.length; L.splice(i, 0, [at, n]); if (L[i + 1] && at + n === L[i + 1][0]) { L[i][1] += L[i + 1][1]; L.splice(i + 1, 1); } if (i > 0 && L[i - 1][0] + L[i - 1][1] === at) { L[i - 1][1] += L[i][1]; L.splice(i, 1); } }
  /** s: { p, n, t, c, f }; owner: { on, c: middle, r: radius } in the world. Gives back the item, for free() */
  add(s, owner) {
    const nv = s.p.length / 3, ni = s.f.length; let v = this.take('v', nv), i = this.take('i', ni); if (v < 0 || i < 0) { if (v >= 0) this.give('v', v, nv); if (i >= 0) this.give('i', i, ni); const [a, b] = this.sized, A = v < 0 ? Math.ceil(Math.max(a * 1.5, a + nv * 2)) : a, B = i < 0 ? Math.ceil(Math.max(b * 1.5, b + ni * 2)) : b; this.grow(A, B); if (A > a) this.give('v', a, A - a); if (B > b) this.give('i', b, B - b); v = this.take('v', nv); i = this.take('i', ni); }
    const gl = this.gl, raw = this.raw, put = (name, src, size, at) => { gl.bindBuffer(gl.COPY_WRITE_BUFFER, raw[name]); gl.bufferSubData(gl.COPY_WRITE_BUFFER, at * size, src); }, F = new Uint32Array(ni); for (let q = 0; q < ni; q++) F[q] = s.f[q] + v; put('position', s.p, 12, v); put('normal', s.n, 4, v); put('uv', s.t, 8, v); put('tint', s.c, 4, v); put('index', F, 4, i); gl.bindBuffer(gl.COPY_WRITE_BUFFER, null);
    const item = { v, nv, i, ni, owner, pool: this }; this.items.add(item); this.stale = true; return item;
  }
  free(item) { if (!this.items.delete(item)) return; this.give('v', item.v, item.nv); this.give('i', item.i, item.ni); this.stale = true; }
  _updateDrawParameters() {}
  pick(camera) { const eye = this.eye, c = eye.look(camera); if (this.stale) { this.stale = false; this.live = [...this.items].sort((a, b) => a.i - b.i); if (this._multiDrawStarts.length < this.live.length) { const n = Math.ceil(this.live.length * 1.3); this._multiDrawStarts = new Int32Array(n); this._multiDrawCounts = new Int32Array(n); } }
    const S = this._multiDrawStarts, C = this._multiDrawCounts; let n = 0, end = -1; for (const i of this.live) { if (i.owner.seen[c.id] !== c.stamp) continue; if (i.i === end) C[n - 1] += i.ni; else { S[n] = i.i * 4; C[n++] = i.ni; } end = i.i + i.ni; } this._multiDrawCount = n; }
  onBeforeRender(r, s, camera) { this.pick(camera); }
  onBeforeShadow(r, o, c, shadowCamera) { this.pick(shadowCamera); }
}
