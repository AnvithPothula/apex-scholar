import { silverTrade } from './SilverLab';
import { voyages } from './SharesLab';

describe('silver-lab', () => {
  it('doubles the gold when silver is worth twice as much in China', () => {
    expect(silverTrade({ europe: 12, china: 6, cost: 0 })).toEqual({ silver: 1200, gold: 200, gain: 100 });
    expect(silverTrade({ europe: 12, china: 6, cost: 20 }).gold).toBeCloseTo(160);
    expect(silverTrade({ europe: 12, china: 12, cost: 20 }).gain).toBeCloseTo(-20);
  });
});

describe('shares-lab', () => {
  it('keeps the average the same while ruin gets rarer', () => {
    const one = voyages({ ships: 1, loss: 30, payoff: 2 });
    const ten = voyages({ ships: 10, loss: 30, payoff: 2 });
    expect([one.average, ten.average]).toEqual([140, 140]);
    expect(one.ruin).toBeCloseTo(0.3);
    expect(ten.ruin).toBeLessThan(0.00001);
    expect(one.losing).toBeCloseTo(0.3);
    expect(ten.losing).toBeCloseTo(0.0473, 3); // fewer than 5 of 10 return
  });
  it('covers every outcome', () => {
    [1, 7, 20].forEach((ships) => {
      const { outcomes, average } = voyages({ ships, loss: 45, payoff: 2.5 });
      expect(outcomes.reduce((s, o) => s + o.chance, 0)).toBeCloseTo(1);
      expect(outcomes.reduce((s, o) => s + o.chance * o.coins, 0)).toBeCloseTo(average);
    });
  });
});
