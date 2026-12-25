import { paycheck } from './PaycheckLab';
import { COVERS, total } from './InsuranceLab';
import { mortgage } from './MortgageLab';
import { nest } from './EarlyLab';
import { grow } from './MixLab';

const plain = { retire: 0, health: 0, state: 0 };
test('the paycheck uses layered brackets and pretax savings', () => {
  const p = paycheck({ ...plain, salary: 76100 }); // $60,000 taxable
  expect(p.taxable).toBe(60000);
  expect(p.federal).toBeCloseTo(1240 + 4560 + 2112, 6);
  expect(p.payroll).toBeCloseTo(76100 * 0.0765, 6);
  const saver = paycheck({ ...plain, salary: 76100, retire: 10 });
  expect(p.net - saver.net).toBeCloseTo(7610 * 0.78, 6);
  for (const v of [{ salary: 20000, retire: 15, health: 400, state: 9 }, { salary: 150000, retire: 5, health: 100, state: 4 }]) {
    const r = paycheck(v);
    expect(r.net + r.federal + r.payroll + r.stateTax + r.saved + r.premium).toBeCloseTo(v.salary, 6);
  }
});
test('a high deductible wins with one accident and ties at two', () => {
  const [low, high, none] = COVERS;
  expect([total(low, 4000, 1), total(high, 4000, 1), total(none, 4000, 1)]).toEqual([4750, 4000, 4000]);
  expect(total(low, 4000, 2)).toBe(total(high, 4000, 2));
  expect(total(low, 4000, 3)).toBeLessThan(total(high, 4000, 3));
});
test('mortgage payment matches the formula and pays the loan off', () => {
  const m = mortgage({ price: 300000, down: 20, rate: 6, years: 30 });
  expect(m.payment).toBeCloseTo(1438.92, 2);
  expect(m.split.reduce((a, s) => a + s.principal, 0)).toBeCloseTo(240000, 2);
  expect(m.split.reduce((a, s) => a + s.interest, 0)).toBeCloseTo(m.interest, 2);
});
test('starting early beats starting late, and time heals a crash', () => {
  const v = { monthly: 200, rate: 7, fee: 0 };
  expect(nest(25, v).balance).toBeCloseTo(524963, -2);
  expect(nest(35, v).balance).toBeCloseTo(243994, -2);
  expect(nest(25, { ...v, fee: 1 }).balance).toBeLessThan(nest(25, v).balance);
  expect(grow(100, 3, 3)[3]).toBeLessThan(10000);
  expect(grow(100, 20, 3)[20]).toBeGreaterThan(grow(0, 20, 0)[20]);
});
