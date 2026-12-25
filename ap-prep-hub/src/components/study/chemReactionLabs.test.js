import { atoms, react } from './ReactionLab';
import { titrate } from './TitrationLab';

describe('reaction-lab', () => {
  it('finds the limiting reactant and the leftovers', () => {
    expect(react('water', 6, 5)).toMatchObject({ times: 3, limiting: 'H₂', after: { 'H₂': 0, 'O₂': 2, 'H₂O': 6 } });
    expect(react('ammonia', 2, 6)).toMatchObject({ times: 2, limiting: null, after: { 'N₂': 0, 'H₂': 0, 'NH₃': 4 } });
    expect(react('methane', 5, 3)).toMatchObject({ times: 1, limiting: 'O₂', after: { 'CH₄': 4, 'O₂': 1, 'CO₂': 1, 'H₂O': 2 } });
  });
  it('conserves atoms and fits 18 places for every setting', () => {
    ['water', 'ammonia', 'methane'].forEach((id) => {
      for (let a = 0; a <= 9; a += 1) {
        for (let b = 0; b <= 9; b += 1) {
          const r = react(id, a, b);
          const tidy = (m) => Object.fromEntries(Object.entries(atoms(m)).filter(([, n]) => n));
          expect(tidy(r.after)).toEqual(tidy(r.before));
          expect(Object.values(r.after).reduce((x, y) => x + y, 0)).toBeLessThanOrEqual(18);
        }
      }
    });
  });
});

describe('titration-lab', () => {
  it('reaches equivalence when the moles match the equation', () => {
    expect(titrate(0.15, 1, 15)).toMatchObject({ acidLeft: 0, baseLeft: 0, done: true });
    expect(titrate(0.15, 2, 30)).toMatchObject({ acidLeft: 0, baseLeft: 0, done: true });
    expect(titrate(0.25, 2, 10).acidLeft).toBeCloseTo(4);
    expect(titrate(0.05, 1, 60).baseLeft).toBeCloseTo(11);
  });
});
