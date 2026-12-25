import { METHODS, irrigate } from './IrrigationLab';
import { season } from './PestLab';
import { storm } from './RunoffLab';

test('less waste means less pumping and a longer-lasting aquifer', () => {
  const at = Object.fromEntries(METHODS.map((m) => [m.id, irrigate(m.id, 100, 30)]));
  expect(at.furrow.pumped).toBeCloseTo(150, 8);
  expect(at.flood.pumped).toBeCloseTo(125, 8);
  expect(at.drip.pumped).toBeCloseTo(105.3, 1);
  expect(at.furrow.lasts).toBeCloseTo(30.8, 1);
  expect(METHODS.map((m) => at[m.id].left)).toEqual(METHODS.map((m) => at[m.id].left).sort((a, b) => a - b));
  expect(irrigate('furrow', 100, 60).left).toBe(0);
});

test('spraying every year breeds resistance and IPM keeps pests low with few sprays', () => {
  const [none, spray, ipm] = ['none', 'spray', 'ipm'].map(season);
  expect(none.every((y) => Math.round(y.total) === 100 && y.strong < 0.2)).toBe(true);
  expect(spray[0].total).toBeLessThan(6);
  expect(spray[11].total).toBeGreaterThan(85);
  expect(spray[11].strong / spray[11].total).toBeGreaterThan(0.99);
  expect(Math.max(...ipm.map((y) => y.total))).toBeLessThan(20);
  expect(ipm[11].sprays).toBe(2);
});

test('runoff follows the surfaces', () => {
  const base = { rain: 50, paved: 70, porous: false, trees: false };
  expect(storm(base)).toMatchObject({ total: 500, flood: 120 });
  expect(storm(base).share).toBeCloseTo(74, 8);
  expect(storm({ ...base, porous: true }).flood).toBe(0);
  expect(storm({ ...base, porous: true, trees: true }).share).toBeCloseTo(24, 8);
  expect(storm({ ...base, paved: 0, trees: true }).share).toBeCloseTo(10, 8);
});
