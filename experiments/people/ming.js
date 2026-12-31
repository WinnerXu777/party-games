// Ming, about 1580. Officials red, blue or green by rank; the town in white, blue, brown and black cotton, brighter silk for those who could pay.
const cotton = ['#c9c2ae', '#6d7c8c', '#4f6076', '#8a7a62', '#5f5648'], work = ['#a99c82', '#7a7f80', '#5f6d7a', '#857055'], white = ['#d2cab6', '#c0b8a4'], dark = ['#24211f', '#262a36'], silk = ['#9a3b4a', '#b5723a', '#5c7f6c', '#6a5f94', '#c0a052', '#4f7488', '#c08a90'];
export const MING = {
  pattern: 7,
  kinds: {
    official: { dyes: [['#92241f', '#92241f', '#2f4a72', '#2f5a48'], white, dark] }, scholar: { dyes: [['#6d86a0', '#b8b4a4', '#7f8d8a', '#8a9ab0'], white, dark] }, gentleman: { dyes: [['#7a5a7a', '#4f7488', '#a88a5a', '#5c7f6c', '#8a4a3a'], white, dark] }, elder: { dyes: [cotton, white, dark] }, shopman: { dyes: [cotton, white, [...dark, ...white]] }, monk: { dyes: [['#7d7468', '#8a7a50'], white, ['#8f3022', '#9a5a2a']] },
    porter: { dyes: [work, [...work, ...white], work], skin: 'sun' }, farmer: { dyes: [work, work, dark], skin: 'sun' }, craftsman: { dyes: [work, [...work, '#3f4f62'], dark], skin: 'home' }, guard: { dyes: [['#92241f', '#a03a28'], dark, dark], skin: 'sun' },
    lady: { dyes: [silk, [...white, '#3f5a6a', '#7a2f3a', '#4a6a5a'], ['#8f2f2a', '#3a3558', '#2f5248']], skin: 'fair' }, woman: { dyes: [[...white, '#8fa3b5', '#c0a88a', '#a8b59a'], [...white, ...cotton], ['#3f5270', '#5a3a4a', '#3f5a4c', '#7a4a30']] }, workwoman: { dyes: [work, [...work, '#3f4f62'], ['#3f5270', '#5f5648']], skin: 'sun' }, maid: { dyes: [['#c9b48a', '#a3b5a0', '#c4a0a0'], [...white, '#7a4a4a'], ['#4f7488', '#8a4a5a', '#5c7f6c']] }, granny: { dyes: [cotton, [...white, ...dark], dark] },
    boy: { dyes: [['#8fa3b5', '#c0a052', ...work], white, ['#92241f']] }, girl: { dyes: [silk, white, ['#92241f', '#3a3558']] },
  },
  groups: { worker: { M: ['porter', 'farmer', 'craftsman'], F: ['workwoman'] }, craft: { M: ['craftsman', 'craftsman', 'shopman'], F: ['workwoman', 'maid'] }, home: { M: ['shopman', 'shopman', 'gentleman'], F: ['woman'] }, old: { M: ['elder'], F: ['granny'] }, child: { M: ['boy'], F: ['girl'] }, rank: { M: ['official', 'scholar', 'gentleman'], F: ['lady'] }, guard: { M: ['guard'], F: ['maid'] }, monk: { M: ['monk'], F: ['woman'] } },
  special: ['guard', 'monk'],
};
