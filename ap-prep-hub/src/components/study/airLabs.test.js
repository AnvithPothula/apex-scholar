import { ALERT, peak, smogDay } from './SmogLab';
import { NORMAL, mixTop, timesNormal } from './InversionLab';
import { SOURCES, left } from './CleanUpLab';
import { LIFE, lakePh } from './AcidLakeLab';

it('smog-lab: NO peaks in the morning, ozone in the afternoon, and only in sunlight', () => {
  const day = smogDay({ season: 'summer', cars: 100, voc: 100 });
  expect(peak(day, 'no').t).toBeGreaterThan(6);
  expect(peak(day, 'no').t).toBeLessThan(10);
  expect(peak(day, 'no2').t).toBeGreaterThan(peak(day, 'no').t);
  expect(peak(day, 'o3').t).toBeGreaterThan(12);
  expect(peak(day, 'o3').t).toBeLessThan(17);
  const top = (x) => peak(smogDay({ season: 'summer', cars: 100, voc: 100, ...x }), 'o3').o3;
  expect(top({})).toBeGreaterThan(ALERT);
  expect(top({})).toBeLessThan(120); // fits the graph
  expect(top({ season: 'winter' })).toBeLessThan(ALERT);
  expect([top({ cars: 0 }), top({ voc: 0 })].every((v) => v < 0.01)).toBe(true);
  for (const k of ['cars', 'voc']) for (let v = 5; v <= 100; v += 5) expect(top({ [k]: v })).toBeGreaterThan(top({ [k]: v - 5 }));
  for (const season of ['summer', 'winter']) for (const voc of [0, 50, 100]) {
    const d = smogDay({ season, cars: 100, voc });
    for (const k of ['no', 'no2', 'o3']) { expect(peak(d, k)[k]).toBeLessThan(120); expect(Math.min(...d.map((x) => x[k]))).toBeGreaterThanOrEqual(0); }
  }
});

it('inversion-lab: the warmer the air above, the lower the lid and the dirtier the street', () => {
  for (let up = 10; up <= 22; up++) expect(mixTop(up)).toBeLessThanOrEqual(mixTop(up - 1));
  expect(timesNormal(NORMAL)).toBe(1);
  expect(timesNormal(18)).toBeGreaterThan(4);
  expect(timesNormal(9)).toBeLessThan(1);
});

it('clean-up-lab: devices take out their own pollutants, and never carbon dioxide', () => {
  const [coal, car, pump] = SOURCES;
  expect(left(coal, ['esp'])).toEqual({ Particulates: 5, 'Sulfur dioxide': 100, 'Nitrogen oxides': 100, 'Carbon dioxide': 100 });
  expect(left(coal, ['scrub', 'less'])['Sulfur dioxide']).toBe(3);
  expect(left(car, ['cat'])).toEqual({ 'Carbon monoxide': 5, 'Nitrogen oxides': 5, Hydrocarbons: 5, 'Carbon dioxide': 100 });
  expect(left(car, ['ev'])['Carbon dioxide']).toBe(0);
  expect(left(pump, ['nozzle'])).toEqual({ 'Fuel vapor (VOCs)': 5 });
});

it('acid-lake-lab: granite lakes lose life, limestone lakes and upwind lakes do not', () => {
  const at = (x) => lakePh({ rock: 'granite', wind: 'toward', scrub: false, year: 40, ...x });
  const lost = (ph) => LIFE.filter((a) => ph < a.min).map((a) => a.id);
  expect(at({ year: 0 })).toBeCloseTo(6.6, 1);
  expect(lost(at({}))).toEqual(['mayfly', 'eggs']);
  expect([at({ rock: 'limestone' }), at({ wind: 'away' }), at({ scrub: true })].map(lost)).toEqual([[], [], []]);
  for (let y = 1; y <= 40; y++) expect(at({ year: y })).toBeLessThan(at({ year: y - 1 }));
});
