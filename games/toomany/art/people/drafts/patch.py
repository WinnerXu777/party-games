p='/home/user/w/gh/app/src/actors.js'; s=open('/home/user/party-games/games/toomany/src/actors.js').read()
def r(a,b,n=1):
    global s; assert s.count(a)>=1,a; s=s.replace(a,b)
r("im.src = DIR + name + '.webp'","im.src = at(name) + name + '.webp'")
r("loader.loadAsync(DIR + name + '.glb'), fetch(DIR + name + '.json')","loader.loadAsync(at(name) + name + '.glb'), fetch(at(name) + name + '.json')")
r("const kept = {}","const GH = new URLSearchParams(location.search).get('gh'), at = n => GH && /^stand_in|^geye/.test(n) ? '/gh/' + GH + '/' : DIR;\nconst kept = {}")
a=s.index("export async function standIn()"); b=s.index("/* A friend. cut:")
s=s[:a]+'''export async function standIn() {
  const k = (GH || '')[0], own = k === 'b' || k === 'c', [m, T] = await Promise.all([model('stand_in', { under: ['under', 'under2'], eye: ['eyeL', 'eyeR'] }), all({ ...skins('stand_in'), ...(own ? { eye: ['geye', true] } : {}), weave: ['weave_silk', false, true], hair: ['hair'], handC: ['hands_c', true], handN: ['hands_n'] })]), shade = new Shade(), two = THREE.DoubleSide;
  const L = { a: { color: '#5a564e', inner: '#2c2a26', trim: '#625e55', hair: 0.8 }, b: { color: '#33332f', inner: '#141412', trim: '#2f2f2b', hair: 1.1, rough: 0.5, through: 0.02 }, c: { color: '#6f6b66', inner: '#33302c', trim: '#77736c', hair: 1.3 } }[k] || {};
  const solid = (color, rough) => stuff('MAPPED AO_VERTEX', { color, map: white, detail: flat(128, 128, 255), rough, sheen: 0, side: two }, shade);
  const M = { robe: stuff('CLOTH', { color: L.color, inner: L.inner, trim: L.trim, detail: T.rn, wear: T.rd, weave: T.weave, size: m.info.robe, tile: [5, 1.1, 0.5, 0], rough: L.rough || 0.78, sheen: 0.35, through: L.through || 0.08, side: two, pull: 0.008 }, shade), under: stuff('CLOTH', { color: '#8d8678', detail: calm, wear: clean, weave: T.weave, tile: [7, 0.9, 0.3, 0], rough: 0.8, sheen: 0.3, side: two }, shade), ...flesh(T, k === 'b' ? 2.5 : 1.6, shade), hair: stuff('HAIR AO_VERTEX', { map: T.hair, color: '#070505', sheen: L.hair, side: two, pull: 0.009 }, shade),
    teeth: solid(k === 'b' ? '#6d6347' : '#b9ad8f', 0.28), gums: solid(k === 'b' ? '#1c090b' : '#3a0b10', 0.25), bun: stuff('MAPPED AO_VERTEX', { color: '#0a0706', map: white, detail: flat(128, 128, 255), rough: 0.4, side: two }, shade), hands: stuff('FACE', { map: T.handC, detail: T.handN, rough: 0.6, bump: 5, color: '#8d9486' }, shade) };
  const body = new Body(m, M); return { root: body.root, body, shade, M, info: m.info, shading, turn(a, nod = 0) { body.at.neck.rotation.set(nod * 0.4, a * 0.35, 0); body.at.head.rotation.set(nod * 0.6, a * 0.65, 0); } };
}

'''+s[b:]
r("if (n === 'robe' || n === 'hair') { const t = this.add(parts[n], n === 'hair' ? plain(mat.uniforms.tMap, mat.userData.hole) : shape); t.layers.set(OWN); f.layers.enable(ROOM); }","if (n === 'robe' || n === 'hair') { const t = this.add(parts[n], n === 'hair' ? plain(mat.uniforms.tMap, mat.userData.hole) : shape); t.layers.set(OWN); if (f) f.layers.enable(ROOM); else a.layers.enable(ROOM); }")
r("[[parts[n], OWN], [parts[n + '_far'], ROOM]].map(","[[parts[n], OWN], [parts[n + '_far'] || parts[n], ROOM]].map(")
r("apart(d) { const away = this.away ? d > 7.6 : d > 8.2;","apart(d) { const away = GH && this.near.robe && !this.far.robe ? false : this.away ? d > 7.6 : d > 8.2;")
open(p,'w').write(s)
