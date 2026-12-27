// What stands where, in numbers. One entry: [piece, x, y, z, quarter turns, mirrored, angle (doors)]. x along the street, y away from it, z up.
const side = (x, turn, low, high, deep = 8) => {                                 // the four strips of a side wall that climbs to the middle; turn -1 is the left side, 1 the right
  const m = turn < 0; return [[low, x, 0, 0, turn, m], [high, x, 2, 0, turn, m], [high, x, deep - 2, 0, turn, !m], [low, x, deep, 0, turn, !m]];
};
const lift = (list, z) => list.map(([p, x, y, , ...more]) => [p, x, y, z, ...more]);

// Rich: three pieces between two white firewalls, two storeys
export function rich(x, front = ['window', 'door', 'window'], ajar = 0) {
  const n = front.length, out = [...side(x, -1, 'fire_rich_low', 'fire_rich_high'), ...side(x + n * 2 + 0.6, 1, 'fire_rich_low', 'fire_rich_high')];
  front.forEach((what, i) => { const at = x + 0.3 + i * 2; out.push([`wall_rich_${what}`, at, 0, 0], ['wall_rich_upper', at, 0, 3.4], ['roof_rich', at, 0, 5.6], ['wall_rich_blank', at + 2, 8, 0, 2]); if (what === 'door') out.push(['door_rich', at + 0.2, 0.06, 0.17, 0, false, ajar], ['door_rich', at + 1.8, 0.06, 0.17, 0, true, 0]); });
  return { list: out, inside: [x + 0.32, 0.24, x + n * 2 + 0.28, 7.8, 5.5] };
}
// Poor: one storey with a gable of planks, posts at every seam
export function poor(x, front = ['window', 'door'], roofs = ['roof_poor', 'roof_poor_patched'], ajar = 0) {
  const n = front.length, w = n * 2, out = [...lift(side(x, -1, 'gable_poor_low', 'gable_poor_high'), 3.4), ...lift(side(x + w, 1, 'gable_poor_low', 'gable_poor_high'), 3.4), ['verge_poor', x, 0, 3.4], ['verge_poor', x + w, 0, 3.4, 0, true]];
  front.forEach((what, i) => { const at = x + i * 2; out.push([`wall_poor_${what}`, at, 0, 0], [roofs[i], at, 0, 3.4], ['post_poor', i ? at - 0.05 : at, 0, 0]); if (what === 'door') out.push(['door_poor', at + 0.52, 0.055, 0.12, 0, false, ajar]); });
  out.push(['post_poor', x + w, 0, 0, 0, true], ['post_poor', x, 8, 0, -1], ['post_poor', x + w, 8, 0, 2]);
  for (let i = 0; i < 4; i++) { const k = i % 2 ? 'wall_poor_blank2' : 'wall_poor_blank'; out.push([k, x, i * 2, 0, -1, true], [k, x + w, i * 2, 0, 1]); if (i) out.push(['post_poor', x, i * 2 - 0.05, 0, -1, true], ['post_poor', x + w, i * 2 - 0.05, 0, 1]); }
  return { list: out, inside: [x + 0.3, 0.24, x + w - 0.3, 7.8, 3.3] };
}
export const HOUSES = [rich(0), poor(9.2, undefined, undefined, 0.5)];
// the six pieces of the first batch, side by side
export const ROW = { list: [['wall_rich_window', -2.6, 0, 0], ['door_rich', 0.4, 0, 0.02], ['door_rich', 2.0, 0, 0.02, 0, true], ['roof_rich', 3, 0, 0.6], ['wall_poor_window', 6.4, 0, 0], ['door_poor', 9.4, 0, 0.02], ['roof_poor_patched', 11.3, 0, 0.5]] };
