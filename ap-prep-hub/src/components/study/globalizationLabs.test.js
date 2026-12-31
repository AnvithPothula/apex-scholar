import { MEASURES, YEARS, carbon } from './CarbonShareLab';
import { STAGES, costs } from './FactoryLab';
import { DATA, END, START, at } from './LifespanLab';

it('lifespan-lab: one value a year, and AIDS shortens South African lives after 1990', () => {
  DATA.forEach((c) => {
    [c.kids, c.life].forEach((l) => expect(l).toHaveLength(END - START + 1));
    expect(c.notes[0][0]).toBe(START);
  });
  expect(at('southafrica', 2005).life).toBeLessThan(at('southafrica', 1990).life - 8);
  expect(at('southafrica', 2023).life).toBeGreaterThan(at('southafrica', 1990).life);
  expect(at('iran', 1989).kids - at('iran', 2003).kids).toBeGreaterThan(3);
  expect(at('china', 1960).note[0]).toBe(1959);
});

it('carbon-share-lab: each way of counting in 2024 has its own leader', () => {
  const last = YEARS.length - 1;
  expect(MEASURES.map((m) => carbon(m.id, last).top.id)).toEqual(['china', 'us', 'us']);
  expect(carbon('year', last).rows.find((r) => r.id === 'china').share).toBe(32);
  expect(carbon('person', last).rows[0].share).toBeNull();
  MEASURES.forEach((m) => YEARS.forEach((_, i) => expect(carbon(m.id, i).top.v).toBeLessThanOrEqual(m.max)));
});

it('factory-lab: each stage moves the factory', () => {
  expect(STAGES.map((s) => costs(s).best.id)).toEqual(['us', 'vietnam', 'mexico', 'vietnam']);
  expect(costs(STAGES[0]).rows.map((r) => Number(r.total.toFixed(2)))).toEqual([11, 11.2, 14.8]);
  expect(costs({ ship: 0.5, tariff: 0, free: false }).rows[2].tax).toBe(0);
});
