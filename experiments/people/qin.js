// Qin, about 215 before our time. The strong colours found on the clay army: green, vermilion, sky blue, light purple, each with borders of another. Common people in undyed or greenish-brown cloth with black kerchiefs.
const green = ['#3f6b4c', '#5c8a68', '#4a7a5a'], red = ['#8f2f22', '#a33f2a'], blue = ['#3d6d94', '#5a8bb0'], purple = ['#6a4a7c', '#8a6a9a'], plain = ['#a89c80', '#8c8066', '#77705a', '#b8ad92'], dark = ['#26231f', '#2f2a2a'];
export const QIN = {
  pattern: 3,
  kinds: {
    official: { dyes: [['#23211f', '#2c2a30', '#35302a'], [...green, ...plain], ['#8a6a9a', '#a33f2a', '#c9bd9a']] }, officer: { dyes: [[...red, ...purple], [...green, ...blue], ['#c3b48a', '#5a8bb0']], skin: 'sun' }, townsman: { dyes: [[...green, ...blue, ...plain], [...plain, ...purple], [...red, ...purple, ...dark]] }, elder: { dyes: [[...plain, '#5a5f50'], plain, dark] },
    porter: { dyes: [plain, [...plain, '#5a6a5a'], [...dark, ...green]], skin: 'sun' }, farmer: { dyes: [plain, plain, dark], skin: 'sun' }, smith: { dyes: [['#77705a', '#6a5a48'], plain, dark], skin: 'sun' }, guard: { dyes: [[...green, ...red, ...red], [...blue, ...purple, ...green], [...purple, ...blue, '#c9bd9a']], skin: 'sun' },
    lady: { dyes: [[...purple, ...red, ...green], plain, ['#2a2230', '#5a8bb0', '#c3b48a']], skin: 'fair' }, woman: { dyes: [[...green, ...plain, ...blue], [...plain, ...red, ...purple], [...red, ...dark, ...purple]] }, workwoman: { dyes: [plain, ['#6a7a6a', '#77705a', '#5a5f70'], dark], skin: 'sun' }, granny: { dyes: [plain, ['#5a5f50', '#6a5a48'], dark] },
    boy: { dyes: [[...green, ...plain], plain, red] }, girl: { dyes: [[...red, ...blue], plain, [...green, ...purple]] },
  },
  groups: { worker: { M: ['porter', 'farmer', 'farmer'], F: ['workwoman'] }, craft: { M: ['smith', 'smith', 'porter'], F: ['workwoman', 'woman'] }, home: { M: ['townsman'], F: ['woman'] }, old: { M: ['elder'], F: ['granny'] }, child: { M: ['boy'], F: ['girl'] }, rank: { M: ['official', 'official', 'townsman'], F: ['lady'] }, guard: { M: ['guard', 'guard', 'guard', 'officer'], F: ['lady'] } },
  special: ['guard'],
};
