import { TOWNS, adopted } from './DiffusionLab';

const count = (type, step) => TOWNS.filter((t) => adopted(type, t, step)).length;
const at = (key) => TOWNS.find((t) => t.key === key);

describe('diffusion-lab', () => {
  it('starts at the hearth and finishes where each type should', () => {
    ['contagious', 'hierarchical', 'stimulus', 'relocation'].forEach((type) => expect(count(type, 0)).toBe(1));
    expect([count('contagious', 9), count('stimulus', 9), count('hierarchical', 3), count('relocation', 4)]).toEqual([45, 45, 45, 2]);
    expect(count('contagious', 8)).toBeLessThan(45);
  });
  it('orders places by distance or by size', () => {
    expect(adopted('contagious', at('2,2'), 1)).toBe('same');
    expect(adopted('hierarchical', at('2,2'), 2)).toBeNull();
    expect(adopted('contagious', at('7,1'), 1)).toBeNull();
    expect(adopted('hierarchical', at('7,1'), 1)).toBe('same');
  });
  it('changes the idea only past the border', () => {
    expect(adopted('stimulus', at('4,2'), 8)).toBe('same');
    expect(adopted('stimulus', at('5,2'), 8)).toBe('changed');
  });
});
