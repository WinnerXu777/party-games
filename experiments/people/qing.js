// 1910. Indigo cotton in every shade, from new and nearly black to washed out; grey and brown gowns, black jackets; brighter silk with broad trimmings for women who could pay.
const indigo = ['#2f3f58', '#3d5273', '#56708f', '#7a92a8', '#94a5b0'], plain = ['#8c8578', '#a59a86', '#6a6258', '#4c4a48'], black = ['#1e1d20', '#24232a'], silk = ['#7a2f45', '#4a6a72', '#8a6a9a', '#b58a4a', '#5f7f60', '#a8566a'];
export const QING = {
  pattern: 8,
  kinds: {
    gentleman: { dyes: [['#5a6a80', '#7a6a58', '#4a5a58', '#6a5a70'], [...black, '#4a2a35', '#2a3a50'], black] }, scholar: { dyes: [[...indigo, '#a59a86'], black, black] }, elder: { dyes: [['#6a6258', '#4c5058', '#5a4a40'], black, black] }, shopman: { dyes: [[...indigo, ...plain], plain, black] },
    porter: { dyes: [[...indigo, '#b3bec2'], indigo, plain], skin: 'sun' }, farmer: { dyes: [[...indigo, ...plain], indigo, plain], skin: 'sun' }, craftsman: { dyes: [indigo, indigo, [...plain, '#2f3f58']] }, guard: { dyes: [['#857551'], ['#7f704d'], ['#7a6b4a']] },
    lady: { dyes: [silk, ['#2a2430', '#6a2f3a', '#3a4a58'], [...black, '#d0c4a8', '#2f4a68']], skin: 'fair' }, woman: { dyes: [[...indigo, '#8a9a8a', '#a08a90'], [...black, ...indigo], black] }, workwoman: { dyes: [indigo, [...indigo, ...black], [...plain, ...black]], skin: 'sun' }, maid: { dyes: [['#7a92a8', '#a8566a', '#8aa090', '#94a5b0'], [...black, '#3d5273'], black] }, granny: { dyes: [['#4c4a48', '#2f3f58', '#5a4a40'], black, black] },
    boy: { dyes: [[...indigo, '#8a4a3a'], indigo, black] }, pupil: { dyes: [['#3a3d46', '#56606a'], ['#3a3d46'], ['#1e1d20']] }, girl: { dyes: [['#3d5273', '#56708f', '#4a5f80', '#7a92a8', '#a8445a'], [...indigo, ...black], black] },
  },
  groups: { worker: { M: ['porter', 'farmer', 'porter'], F: ['workwoman'] }, craft: { M: ['craftsman', 'craftsman', 'shopman'], F: ['workwoman'] }, home: { M: ['shopman', 'scholar'], F: ['woman', 'maid'] }, old: { M: ['elder'], F: ['granny'] }, child: { M: ['boy', 'pupil'], F: ['girl'] }, rank: { M: ['gentleman', 'scholar'], F: ['lady'] }, guard: { M: ['guard'], F: ['woman'] } },
  special: ['guard'],
};
