import { freight } from './FreightLab';
import { GROUPS, RULES, voters } from './SuffrageLab';

describe('freight-lab', () => {
  it('matches the fall from $100 to about $10 a ton', () => {
    expect(freight({ route: 'wagon', miles: 400, value: 35 })).toMatchObject({ cost: 100, left: -65, days: 16, reach: 140 });
    expect(freight({ route: 'canal', miles: 500, value: 35 })).toMatchObject({ cost: 10, left: 25, days: 10 });
  });
});

describe('suffrage-lab', () => {
  it('counts voters out of 100 adults', () => {
    expect(GROUPS.reduce((s, g) => s + g.n, 0)).toBe(100);
    expect(RULES.map(voters)).toEqual([28, 47, 50, 100]);
  });
  it('shows a Black property owner losing the vote as property rules end', () => {
    expect(RULES[0].can).toContain('bmo');
    expect(RULES[1].can).not.toContain('bmo');
  });
});
