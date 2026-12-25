import { externality } from './ExternalityLab';
import { regulate } from './RegulateLab';
import { LIMIT, fishery } from './CommonsLab';
import { lorenz } from './LorenzLab';

describe('externality-lab', () => {
  it('overproduces with an external cost and underproduces with a benefit', () => {
    expect(externality({ kind: 'neg-prod', e: 20 })).toMatchObject({ q: 45, qs: 35, buyers: 55, dwl: 100 });
    expect(externality({ kind: 'pos-cons', e: 20 })).toMatchObject({ q: 45, qs: 55, dwl: 100 });
  });
  it('removes the deadweight loss when the policy equals the externality', () => {
    expect(externality({ kind: 'neg-cons', e: 20, t: 20 })).toMatchObject({ q: 35, qs: 35, buyers: 65, sellers: 45, dwl: 0, budget: 700 });
    expect(externality({ kind: 'pos-prod', e: 20, t: 20 })).toMatchObject({ q: 55, dwl: 0, budget: -1100 });
    expect(externality({ kind: 'neg-prod', e: 10, t: 40 }).dwl).toBe(225);
  });
});

describe('regulate-lab', () => {
  it('matches the hand-worked natural monopoly', () => {
    expect(regulate()).toMatchObject({ q: 40, price: 60, atc: 50, profit: 400, cs: 800, dwl: 800 });
    expect(regulate('ceiling', 40)).toMatchObject({ q: 60, price: 40, atc: 40, profit: 0, dwl: 200 });
    expect(regulate('ceiling', 20)).toMatchObject({ q: 80, price: 20, profit: -1200, dwl: 0 });
    expect(regulate('ceiling', 70)).toMatchObject({ q: 40, binding: false });
    expect(regulate('tax', 20)).toMatchObject({ q: 30, price: 70, profit: -300, budget: 600 });
    expect(regulate('subsidy', 80)).toMatchObject({ q: 80, price: 20, dwl: 0, budget: -6400 });
    expect(regulate('lump', 1200)).toMatchObject({ q: 40, price: 60, profit: 1600 });
  });
});

describe('commons-lab', () => {
  it('collapses under open access and lasts under the limit', () => {
    const open = fishery({ boats: 8 });
    const limit = fishery({ boats: 8, rule: 'limit' });
    expect(open.gone).toBeGreaterThan(0);
    expect(limit.gone).toBeNull();
    expect(limit.caught).toBe(LIMIT * 20);
    expect(limit.caught).toBeGreaterThan(open.caught);
    expect(fishery({ boats: 2 }).gone).toBeNull();
  });
});

describe('lorenz-lab', () => {
  it('moves the Gini coefficient the right way', () => {
    expect(lorenz({ k: 1 }).gini).toBeCloseTo(0);
    const g = (tax, k = 2) => lorenz({ k, tax }).gini;
    expect(g('proportional')).toBeCloseTo(g('none'));
    expect(g('progressive')).toBeLessThan(g('none'));
    expect(g('regressive')).toBeGreaterThan(g('none'));
    [1.25, 2, 4].forEach((k) => ['progressive', 'regressive'].forEach((tax) => {
      const { shares } = lorenz({ k, tax });
      expect([...shares].sort((a, b) => a - b)).toEqual(shares);
    }));
  });
});
