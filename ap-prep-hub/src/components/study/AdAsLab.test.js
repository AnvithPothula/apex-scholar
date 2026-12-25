import { adas, EVENTS } from './AdAsLab';

const run = (event, next) => adas({ event, size: 100, next });

test('demand and cost shocks move output and prices the way AP Macro 3.6 says', () => {
  expect(run('demand-up')).toMatchObject({ y: 1050, p: 105, gap: 50, u: 2.5 });
  expect(run('demand-down')).toMatchObject({ y: 950, p: 95, gap: -50, u: 7.5 });
  expect(run('costs-up')).toMatchObject({ y: 950, p: 105 });
  expect(run('costs-down')).toMatchObject({ y: 1050, p: 95 });
});

test('wages adjusting and fiscal policy both close every gap, at different price levels', () => {
  EVENTS.forEach(({ id }) => ['wages', 'fiscal'].forEach((next) => expect(run(id, next).gap).toBe(0)));
  expect([run('demand-up', 'wages').p, run('demand-up', 'fiscal').p]).toEqual([110, 100]);
  expect([run('demand-down', 'wages').p, run('demand-down', 'fiscal').p]).toEqual([90, 100]);
  expect([run('costs-up', 'wages').p, run('costs-up', 'fiscal').p]).toEqual([100, 110]);
});

test('growth moves full-employment output with no gap', () => {
  expect(run('grow')).toMatchObject({ y: 1050, full: 1050, gap: 0, p: 95, u: 5 });
});
