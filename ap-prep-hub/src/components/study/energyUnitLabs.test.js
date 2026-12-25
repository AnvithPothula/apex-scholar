import { atoms, left } from './HalfLifeLab';
import { PLANTS, canShare, split } from './PowerPlantLab';
import { DEMAND, GRAMS, day } from './PowerDayLab';

test('half of the atoms go in each half-life, and none come back', () => {
  expect(left(3)).toBe(0.125);
  expect([0, 1, 2, 6].map((n) => atoms(n).filter(Boolean).length)).toEqual([256, 128, 64, 4]);
  const early = atoms(1);
  atoms(2).forEach((on, i) => expect(!on || early[i]).toBe(true));
});

test('a plant’s 100 units always add up', () => {
  PLANTS.filter((p) => p.power).forEach((p) => [false, canShare(p)].forEach((c) => {
    const s = split(p, c);
    expect(s.power + s.heat + s.lost).toBe(100);
    expect(s.heat).toBeGreaterThanOrEqual(0);
  }));
  expect(PLANTS.filter((p) => !p.chain.includes('steam')).map((p) => p.id)).toEqual(['hydro', 'wind', 'solar']);
});

const none = { solar: 0, wind: 0, nuclear: 0, battery: 0, backup: 'gas' };
test('every hour is met, whatever is built', () => {
  [none, { ...none, solar: 400, battery: 1000 }, { ...none, wind: 300, nuclear: 50, battery: 300 }].forEach((mix) => day(mix).hours.forEach((x, h) => {
    expect(x.nuclear + x.wind + x.solar + x.battery + x.backup).toBeCloseTo(DEMAND[h], 6);
    expect(x.battery).toBeGreaterThanOrEqual(0);
  }));
});

test('solar alone cannot cover the night; a battery can move it there', () => {
  expect(day(none)).toMatchObject({ fuel: 1, grams: GRAMS.gas });
  const sun = day({ ...none, solar: 400 });
  expect(sun.fuel).toBeGreaterThan(0.4);
  expect(sun.wasted).toBeGreaterThan(500);
  expect(day({ ...none, solar: 400, battery: 1000 }).fuel).toBeLessThan(0.02);
  expect(day({ ...none, solar: 200, backup: 'coal' }).grams).toBeGreaterThan(day({ ...none, solar: 200 }).grams);
});
