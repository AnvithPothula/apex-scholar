import { DATA, FIRST } from './developmentData';
import { NAMES, latest } from './DevelopmentLab';
import { PRICES, budget } from './OilBudgetLab';

test('every measure has one value a year for each course country', () => {
  Object.values(DATA).forEach((m) => {
    expect(Object.keys(m).sort()).toEqual(Object.keys(NAMES).sort());
    Object.values(m).forEach((v) => expect(v).toHaveLength(2025 - FIRST + 1));
  });
});

test('a gap in the data falls back to the last real number', () => {
  expect(latest('urban', 'china', 1990)).toEqual({ v: 26.2, year: 1990 });
  expect(latest('gini', 'nigeria', 2025)).toEqual({ v: 33.9, year: 2022 });
  expect(latest('gini', 'nigeria', 1991)).toBeNull();
  expect(latest('oil', 'iran', 2025).year).toBe(2021);
});

test('oil prices move only the oil share of the budget', () => {
  expect(PRICES).toHaveLength(16);
  budget(0, 'spend').forEach((y) => expect(y.balance).toBeCloseTo(0));
  const y2015 = budget(60, 'save')[5];
  expect(y2015.revenue).toBeCloseTo(79.4, 1);
  expect(y2015.savings).toBeCloseTo(63.8, 0);
});

test('saving in good years leaves less debt than spending it all', () => {
  const debt = (plan) => budget(60, plan).pop().debt;
  expect(debt('spend')).toBeGreaterThan(debt('save') + 20);
  budget(80, 'spend').slice(1).forEach((y, i) => expect(y.spending).toBeGreaterThanOrEqual(budget(80, 'spend')[i].spending * 0.9 - 1e-9));
});
