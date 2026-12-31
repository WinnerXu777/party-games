// Han. Officials in black, as the law of the first Han emperors wanted it, with red under it; brown-red, ochre and deep blue for the well-off; hemp, blue-green and brown for the people.
const hemp = ['#b7a98c', '#a2947a', '#8d8068', '#c4b899'], dull = ['#4f6166', '#5f5a44', '#74563c', '#5a6b58'], dark = ['#221c1a', '#2a2424'], warm = ['#7a3324', '#8b5a2b', '#93703a', '#5f3a2a'], deep = ['#2f4257', '#3b4f48', '#4d2f3a'];
export const HAN = {
  pattern: 4,
  kinds: {
    official: { dyes: [[...dark, ...dark, '#5a2018'], ['#8f2f22'], ['#8f2f22', '#3a2a22']] }, scholar: { dyes: [[...hemp, ...deep], hemp, dark] }, elder: { dyes: [[...dull, ...hemp], hemp, dark] }, merchant: { dyes: [warm, hemp, [...dark, ...deep]] },
    porter: { dyes: [[...hemp, ...dull], hemp, dull], skin: 'sun' }, farmer: { dyes: [hemp, [...hemp, ...dull], dull], skin: 'sun' }, cook: { dyes: [[...dull, '#8b5a2b'], hemp, hemp], skin: 'home' }, guard: { dyes: [['#8f2f22', '#7f2a20'], ['#7f2a20', ...dark], dark], skin: 'sun' },
    lady: { dyes: [['#7a2d2a', '#8b4a2b', '#3b4f57', '#5a3550'], hemp, ['#221c1a', '#2a2030', '#c9a45a']], skin: 'fair' }, woman: { dyes: [[...hemp, '#c98a5a', '#8fa08a', '#d0b070'], [...warm, ...deep, ...dull], dark] }, workwoman: { dyes: [hemp, dull, [...hemp, ...dull]], skin: 'sun' }, maid: { dyes: [['#9aa58a', '#c4a070', '#b0826a', '#8aa0a5'], hemp, [...dark, '#7a3324']] }, granny: { dyes: [[...dull, ...hemp], [...dark, ...dull], dark] },
    boy: { dyes: [[...hemp, '#8fa08a'], hemp, ['#8f2f22']] }, girl: { dyes: [['#c4704a', '#d0b070', '#8aa0a5'], hemp, ['#8f2f22', '#2f4257']] },
  },
  groups: { worker: { M: ['porter', 'farmer', 'farmer'], F: ['workwoman'] }, craft: { M: ['porter', 'cook', 'cook'], F: ['workwoman', 'woman', 'maid'] }, home: { M: ['merchant'], F: ['woman'] }, old: { M: ['elder'], F: ['granny'] }, child: { M: ['boy'], F: ['girl'] }, rank: { M: ['official', 'scholar'], F: ['lady', 'maid'] }, guard: { M: ['guard'], F: ['maid'] } },
  special: ['guard'],
};
