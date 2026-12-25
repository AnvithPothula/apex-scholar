import { multiplier } from './MultiplierLab';

test('spending and tax multipliers match 1/MPS and MPC/MPS', () => {
  const s = multiplier({ kind: 'spending', mpc: 0.8, change: 50 });
  expect(s.size).toBeCloseTo(5);
  expect(s.total).toBeCloseTo(250);
  expect(s.list.slice(0, 3).map((v) => Math.round(v * 10) / 10)).toEqual([50, 40, 32]);
  const t = multiplier({ kind: 'taxes', mpc: 0.8, change: 50 });
  expect(t.size).toBeCloseTo(4);
  expect(t.list[0]).toBeCloseTo(40);
  expect(s.size - t.size).toBeCloseTo(1);
});

test('the rounds add up to the multiplier total', () => {
  ['spending', 'taxes'].forEach((kind) => {
    const m = multiplier({ kind, mpc: 0.75, change: 40, rounds: 200 });
    expect(m.soFar).toBeCloseTo(m.total);
  });
});
