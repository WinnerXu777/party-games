// Shang, about 1200 before our time. Few dyes: red from cinnabar, ochre, yellow, malachite green, black; the people in undyed hemp and hides.
const hemp = ['#a3916f', '#8f7e60', '#b0a07e', '#7d6c50'], earth = ['#6e4a30', '#7d5636', '#5c3f2b'], dark = ['#2c2622', '#3a2f28'], red = ['#8c2a1c', '#7a2417', '#9c3a22'], ochre = ['#b07d2e', '#a06a28'], green = ['#3f6b52', '#4a7558'];
export const SHANG = {
  pattern: 1,
  kinds: {
    noble: { dyes: [[...red, ...dark, ...ochre], [...dark, ...ochre], [...dark, ...red, ...green]], skin: 'home' }, diviner: { dyes: [['#cfc4a8', '#c5b898'], ['#2c2622'], ['#2c2622', '#8c2a1c']] }, elder: { dyes: [[...earth, ...hemp], hemp, [...dark, ...red]] },
    carver: { dyes: [[...hemp, ...green], hemp, [...red, ...earth]] }, caster: { dyes: [[...hemp, ...earth], hemp, [...earth, ...dark]], skin: 'sun' }, farmer: { dyes: [hemp, [...hemp, ...earth], earth], skin: 'sun' }, porter: { dyes: [[...hemp, ...earth], hemp, [...earth, ...ochre]], skin: 'sun' }, guard: { dyes: [red, dark, dark], skin: 'sun' },
    lady: { dyes: [[...ochre, ...red, ...green], [...dark, ...red], [...dark, ...red]], skin: 'fair' }, woman: { dyes: [[...hemp, ...ochre, ...green], [...earth, ...hemp], [...red, ...dark]] }, workwoman: { dyes: [hemp, [...earth, ...hemp], [...earth, ...red]], skin: 'sun' }, granny: { dyes: [[...earth, ...hemp], [...dark, ...earth], hemp] },
    boy: { dyes: [hemp, hemp, red] }, girl: { dyes: [[...hemp, ...ochre], hemp, red] },
  },
  groups: { worker: { M: ['porter', 'farmer', 'farmer'], F: ['workwoman'] }, craft: { M: ['carver', 'caster'], F: ['workwoman', 'woman'] }, home: { M: ['carver', 'porter'], F: ['woman'] }, old: { M: ['elder'], F: ['granny'] }, child: { M: ['boy'], F: ['girl'] }, rank: { M: ['noble', 'noble', 'diviner'], F: ['lady'] }, guard: { M: ['guard'], F: ['lady'] } },
  special: ['guard'],
};
