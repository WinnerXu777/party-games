// Makes the drawn form of people who move with the recordings, of what they hold and of what stands before them, when it is first needed.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TOOLS, STAGE } from 'things.js';                                              // both from experiments/moves
import { WORK_TOOLS, WORK_STAGE } from 'things_work.js';
import { collect, SKINS, colour } from './kit.js';
import { mesh, moved, geometry, plan } from './look.js';
import { FOLK, HANDS, GROUND } from './figures.js';
import { MOVES, HELD } from '../../moves.js';
import { rig, GLSL } from '../../rig.js';
const THINGS = { ...WORK_TOOLS, ...TOOLS }, PLACES = { ...WORK_STAGE, ...STAGE }, rigs = {}, of = sex => rigs[sex] ||= rig(MOVES.skeleton, sex);
const part = g => i => Math.floor(g.attributes.info.getY(i) * 10 + 0.5);
const add = (m, name, shadow) => { m.matrixAutoUpdate = false; m.name = name; m.castShadow = shadow; plan.add(m); m.updateMatrixWorld(true); return m; };
// the tools and workplaces that came with the recordings, in the paints of this city: [picture, colour, gloss, light]
const PAINT = { wood: ['wood', '#a5794f'], dark: ['wood', '#5c4433'], bamboo: ['wood', '#c9a962'], iron: ['clay', '#4a4d50', 0.7], brass: ['clay', '#b08a3e', 0.9], straw: ['mat', '#b79a63'], basket: ['mat', '#a98a55'], grain: ['earth', '#d2b26e'], green: ['linen', '#5d7a38'], leaf: ['linen', '#7f9a4a'], sack: ['linen', '#b39a6d'], net: ['mat', '#8c8468'], cloth: ['linen', '#93a3ab'], dyecloth: ['linen', '#2f4d6e'], dyewater: ['clay', '#1d3247', 0.9], paddywater: ['clay', '#4a5344', 0.9], water: ['clay', '#3f5654', 0.95], paper: ['linen', '#e6dcc0'], rice: ['linen', '#ece6d6'], red: ['wood', '#a23327', 0.4], skin: ['linen', '#c08a66'], stone: ['rock', '#ffffff'], brick: ['brick', '#ffffff'], claybrick: ['clay', '#8d8377'], claywet: ['clay', '#8a6448', 0.5], mud: ['earth', '#7d6248'], plaster: ['plaster', '#ffffff'], glaze: ['clay', '#c5d6c6', 0.85], glow: ['clay', '#ff7a35', 0, 1] };
function painted(piece) {
  const [mat, tint, gloss = 0, light = 0] = PAINT[piece.m] || PAINT.wood, src = piece.g.index ? piece.g.toNonIndexed() : piece.g, n = src.attributes.position.count, g = new THREE.BufferGeometry(), c = colour(tint).map(v => Math.sqrt(Math.min(1, v)) * 255), C = new Uint8Array(n * 4), I = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { C.set([...c, 255], i * 4); I.set([SKINS[mat][0], 0, light * 255, gloss * 255], i * 4); }
  g.setAttribute('position', src.attributes.position.clone()); g.setAttribute('normal', src.attributes.normal.clone()); g.setAttribute('uv', src.attributes.uv.clone()); g.setAttribute('tint', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('info', new THREE.BufferAttribute(I, 4, true)); g.setAttribute('uv0', g.attributes.uv); return g;
}
/** a person: three meshes from fine to coarse */
export const person = (name, count) => { const [sex, make] = FOLK[name]; return [2, 1, 0].map(f => add(moved(collect(f, 3, make, true).solid, count, sex, GLSL, MOVES.tex[sex], g => of(sex).bind(g, part(g))), 'moved ' + name + f, true)); };
/** something held. The shoulder pole brings its two loads, on sockets of their own */
export function held(name, sex, count) {
  const R = of(sex), up = g => g.translate(...R.at(HELD[name]).toArray()); if (!HANDS[name]) { const g = mergeGeometries(THINGS[name]().map(p => { const g = painted(p); return p.upright ? up(g) : g.applyMatrix4(R.socket(HELD[name])); })); return [add(moved(R.bind(g, null, R.ix[HELD[name]]), count, sex, GLSL, MOVES.tex[sex], g => g), 'held ' + name, true), null, null]; }
  return [2, 1, 0].map(f => {
    const bits = (name === 'pole' ? [['pole', 'R Shoulder'], ['load', 'L Shoulder'], ['load', 'Back']] : [[name, HELD[name]]]).map(([what, at]) => { const g = geometry(collect(f, 3, HANDS[what], true).solid); if (what === 'pack') up(g); else g.applyMatrix4(R.socket(at)); return R.bind(g, null, R.ix[at]); });
    return add(moved(bits.length > 1 ? mergeGeometries(bits) : bits[0], count, sex, GLSL, MOVES.tex[sex], g => g), 'held ' + name + f, f < 2);
  });
}
export const ground = (name, count) => GROUND[name] ? [2, 1, 0].map(f => add(mesh(collect(f, 3, GROUND[name], true).solid, false, count), 'ground ' + name + f, f < 2)) : [add(mesh(mergeGeometries(PLACES[name]().map(painted)), false, count), 'ground ' + name, true), null, null];
