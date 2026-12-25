import { STAGES, chromatids, counts, kinds } from './MeiosisLab';
import { PATTERNS, cross, gametes } from './PunnettLab';
import { FAMILIES, MODES, conflict, genotype, solve } from './PedigreeLab';
import { chi, sample } from './LinkageLab';

const P = (id) => PATTERNS.find((p) => p.id === id);
describe('heredity labs', () => {
  it('halves the chromosome number, or not when an error happens', () => {
    expect(STAGES).toHaveLength(7);
    expect([1, 3, 4, 5, 6].map((s) => counts(s, {}))).toEqual([[4], [2, 2], [2, 2], [4, 4], [2, 2, 2, 2]]);
    expect(counts(3, { error: 'one' })).toEqual([3, 1]);
    expect(counts(6, { error: 'one' })).toEqual([3, 3, 1, 1]);
    expect(counts(6, { error: 'two' })).toEqual([3, 1, 2, 2]);
    expect([kinds({ cross: true }), kinds({ cross: false })]).toEqual([4, 2]);
    expect(chromatids({ cross: true }).filter((c) => c.tip !== c.from)).toHaveLength(2);
  });
  it('fills Punnett squares', () => {
    expect(gametes(['Rr', 'Yy']).map((g) => g.join(''))).toEqual(['RY', 'Ry', 'rY', 'ry']);
    expect(cross(P('complete'), ['Pp'], ['Pp']).tally).toEqual({ Purple: 3, White: 1 });
    expect(cross(P('incomplete'), ['Rr'], ['Rr']).tally).toEqual({ Red: 1, Pink: 2, White: 1 });
    expect(cross(P('codominant'), ['AO'], ['BO']).tally).toEqual({ 'Type A': 1, 'Type B': 1, 'Type AB': 1, 'Type O': 1 });
    expect(cross(P('codominant'), ['AB'], ['OO']).tally).toEqual({ 'Type A': 2, 'Type B': 2 });
    expect(cross(P('x'), ['Bb'], ['BY']).tally).toEqual({ 'Daughter, sees color': 2, 'Son, sees color': 1, 'Son, color-blind': 1 });
    expect(cross(P('x'), ['bb'], ['BY']).tally).toEqual({ 'Daughter, sees color': 2, 'Son, color-blind': 2 });
    expect(cross(P('two'), ['Rr', 'Yy'], ['Rr', 'Yy']).tally).toEqual({ 'Round yellow': 9, 'Round green': 3, 'Wrinkled yellow': 3, 'Wrinkled green': 1 });
    expect(cross(P('two'), ['Rr', 'Yy'], ['rr', 'yy']).grid[0].map((g) => g.join(''))).toEqual(['RrYy', 'Rryy', 'rrYy', 'rryy']);
    PATTERNS.forEach((p) => p.one.forEach((a) => (p.two || p.one).forEach((b) => {
      const { grid, tally, total } = cross(p, a, b);
      expect(Object.values(tally).reduce((x, y) => x + y, 0)).toBe(total);
      grid.flat().forEach((g) => expect(p.colors[p.look(g)]).toBeTruthy());
    })));
  });
  it('rules patterns in and out', () => {
    const fits = FAMILIES.map((f) => MODES.filter((m) => solve(f.people, m)).map((m) => m.id));
    expect(fits).toEqual([['ar'], ['ad'], ['ar', 'xr']]);
    FAMILIES.forEach((f) => MODES.forEach((m) => expect(Boolean(conflict(f.people, m))).toBe(!solve(f.people, m))));
    const g = (f, m) => solve(FAMILIES[f].people, MODES[m]).map((s, i) => genotype(MODES[m], FAMILIES[f].people[i], s));
    expect(g(0, 0)).toEqual(['Aa', 'Aa', 'A?', 'aa', 'Aa', 'aa', 'Aa']);
    expect(g(1, 1)).toEqual(['Aa', 'Aa', 'A?', 'aa', 'aa', 'aa', 'aa']);
    expect(g(2, 2)).toEqual(['XᵃY', 'XᴬX?', 'XᴬY', 'XᴬXᵃ', 'XᴬY', 'XᵃY', 'XᴬX?', 'XᵃY']);
  });
  it('estimates map distance and tests for linkage', () => {
    expect(sample(17, 200, 1).reduce((a, b) => a + b)).toBe(200);
    expect(sample(0, 300, 2).slice(2)).toEqual([0, 0]);
    const far = sample(20, 100000, 3);
    expect((far[2] + far[3]) / 1000).toBeCloseTo(20, 0);
    expect(chi([50, 50, 50, 50])).toBe(0);
    expect(chi([80, 80, 20, 20])).toBeCloseTo(72, 9);
    const wrong = Array.from({ length: 1000 }, (_, s) => chi(sample(50, 200, s))).filter((x) => x > 7.81).length;
    expect(wrong).toBeGreaterThan(30);
    expect(wrong).toBeLessThan(70);
  });
});
