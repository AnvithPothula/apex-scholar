import { YEARS, grow } from './PopulationLab';
import { survivors } from './SurvivorshipLab';
import { transition } from './DemographicLab';

describe('population-lab', () => {
  it('levels off at K with no delay', () => {
    const { n, k } = grow({ limited: true, rate: 0.3, K: 600, delay: 0 });
    expect(n[YEARS]).toBeCloseTo(600, 0);
    expect(Math.max(...n)).toBeLessThanOrEqual(600);
    expect(k[YEARS]).toBe(600);
  });
  it('overshoots, damages K and dies back with a delay', () => {
    const { n, k } = grow({ limited: true, rate: 0.4, K: 600, delay: 4 });
    const peak = Math.max(...n);
    expect(peak).toBeGreaterThan(700);
    expect(Math.min(...n.slice(n.indexOf(peak)))).toBeLessThan(400);
    expect(k[YEARS]).toBeLessThan(600);
  });
  it('stays finite and at or above zero for every setting', () => {
    for (let rate = 0.1; rate <= 0.5; rate += 0.05) {
      for (let delay = 0; delay <= 5; delay += 1) {
        [200, 800].forEach((K) => grow({ limited: true, rate, K, delay }).n.forEach((v) => {
          expect(v).toBeGreaterThanOrEqual(0);
          expect(v).toBeLessThan(5000);
        }));
      }
    }
  });
});

describe('survivorship-lab', () => {
  it('starts at 1,000, ends at 1 and orders the types', () => {
    ['elephant', 'robin', 'oyster'].forEach((id) => { expect(survivors(id, 0)).toBe(1000); expect(survivors(id, 1)).toBeCloseTo(1); });
    expect(survivors('elephant', 0.5)).toBeGreaterThan(850);
    expect(survivors('robin', 0.5)).toBeCloseTo(31.6, 1);
    expect(survivors('oyster', 0.05)).toBeLessThan(50);
  });
});

describe('demographic-lab', () => {
  it('grows fastest between stages 2 and 3', () => {
    expect(transition(0.5).rni).toBeCloseTo(0.2);
    expect(transition(2).rni).toBeCloseTo(2.6);
    expect(transition(4).rni).toBeCloseTo(0.2);
    expect(transition(4).population).toBeGreaterThan(4);
    expect(transition(4).population).toBeLessThan(6);
  });
});
