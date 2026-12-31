// Chunqiu, about 550 before our time. Deep colours with dark borders for people of rank, purple in fashion in Qi; hemp and dull vegetable dyes for the others.
const hemp = ['#b3a589', '#9c8d70', '#8a7a5e', '#c2b69a'], dull = ['#5f6a5b', '#6d5a44', '#4f5a63', '#76664b'], dark = ['#1f1b1d', '#2a2230', '#231d1a'], rank = ['#4b2745', '#5a2a22', '#26384a', '#6b4a22', '#2f4a3a'], light = ['#c9bd9f', '#bfae86', '#a89a78'];
export const CHUNQIU = {
  pattern: 2,
  kinds: {
    lord: { dyes: [rank, [...light, '#7b2d26'], dark], skin: 'home' }, scholar: { dyes: [[...light, ...dull], hemp, dark] }, elder: { dyes: [[...dull, ...light], hemp, dark] }, merchant: { dyes: [['#5b4a6b', '#6b3b2f', '#3f5a52', '#7a5a2c'], dull, dark] }, swordsman: { dyes: [['#3a3f46', '#5a2a22', '#4a4a3a'], [...dull, ...dark], dark], skin: 'sun' },
    porter: { dyes: [hemp, [...dull, ...hemp], dull], skin: 'sun' }, farmer: { dyes: [hemp, hemp, dull], skin: 'sun' }, potter: { dyes: [[...hemp, ...dull], hemp, [...dull, '#7a4a30']], skin: 'sun' }, guard: { dyes: [['#7b2d26', '#6b2a22'], dark, dark], skin: 'sun' },
    lady: { dyes: [['#7b2d3a', '#8a5a2a', '#4b2f5a', '#3c5a4c'], light, dark], skin: 'fair' }, woman: { dyes: [[...dull, '#8a5a4a', '#6a7a5a'], [...light, '#7a3a30'], [...dark, '#5a2a22']] }, workwoman: { dyes: [hemp, dull, dull], skin: 'sun' }, granny: { dyes: [dull, hemp, dark] },
    boy: { dyes: [[...hemp, '#7a8a6a'], hemp, ['#7b2d26', '#3a4a5a']] }, girl: { dyes: [['#b0664a', '#a08a4a', '#7a8a6a'], hemp, ['#7b2d26', '#4b2f5a']] },
  },
  groups: { worker: { M: ['porter', 'farmer', 'farmer'], F: ['workwoman'] }, craft: { M: ['potter', 'potter', 'porter'], F: ['workwoman', 'woman'] }, home: { M: ['merchant', 'swordsman', 'potter'], F: ['woman'] }, old: { M: ['elder'], F: ['granny'] }, child: { M: ['boy'], F: ['girl'] }, rank: { M: ['lord', 'scholar', 'scholar'], F: ['lady'] }, guard: { M: ['guard'], F: ['lady'] } },
  special: ['guard'],
};
