import { PLACES, STATUS, YEARS, changed } from './TerritoryLab';
import { ledger } from './SharecropLab';

it('territory-lab: every place has a status in every year, and each law changes the right places', () => {
  Object.values(YEARS).forEach(({ map }) => {
    expect(Object.keys(map).sort()).toEqual(Object.keys(PLACES).sort());
    expect(Object.values(map).every(([s, why]) => STATUS[s] && why)).toBe(true);
  });
  expect(changed(1848)).toEqual([]);
  expect(changed(1850)).toEqual(['california', 'utah', 'mexico']);
  expect(changed(1854)).toEqual(['nebraska', 'kansas']);
  expect(changed(1857)).toEqual(['oregon', 'nebraska', 'minnesota', 'utah', 'kansas', 'mexico']);
  expect(YEARS[1857].map.california[0]).toBe('banned');
});

it('sharecrop-lab: debt grows with interest, and savings are used before borrowing', () => {
  const half = ledger(10, 50, 0.5); // keeps 125, owes 165
  expect(half.money[0]).toBeCloseTo(-40);
  expect(half.money[1]).toBeCloseTo(125 - 150 * 1.5);
  const own = ledger(10, 50, 0); // keeps 250
  expect(own.money[0]).toBeCloseTo(85);
  expect(own.money[1]).toBeCloseTo(250 - 25 * 1.5);
  expect(own.money[2]).toBeCloseTo(250 + 212.5 - 110);
  expect(ledger(8.8, 0, 0.5).money.every((m) => Math.abs(m) < 1e-9)).toBe(true);
});
