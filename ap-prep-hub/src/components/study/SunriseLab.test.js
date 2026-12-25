import { DAYS, NEAR, SITES, offBy, sunAt } from './SunriseLab';

const day = Object.fromEntries(DAYS);
const lined = (id) => Array.from({ length: 365 }, (_, i) => i + 1).filter((d) => Math.abs(offBy(id, d)) < NEAR);

test('the sun rises due east on the equinoxes and far north or south at the solstices', () => {
  Object.values(SITES).forEach(({ lat }) => {
    expect(Math.abs(sunAt(lat, day['March equinox']) - 90)).toBeLessThan(1);
    expect(Math.abs(sunAt(lat, day['September equinox']) - 90)).toBeLessThan(1);
  });
  expect(sunAt(39.03, day['June solstice'])).toBeCloseTo(59.2, 0);
  expect(sunAt(39.03, day['June solstice'], 0, true)).toBeCloseTo(300.8, 0);
  expect(sunAt(-13.16, day['June solstice'])).toBeCloseTo(65.9, 0);
});

test('each site lines up on the day its interpretation claims, and not at the other turning points', () => {
  expect(lined('observatory')).toContain(day['June solstice']);
  expect(lined('serpent')).toContain(day['June solstice']);
  expect(lined('templo')).toEqual(expect.arrayContaining([day['March equinox'], day['September equinox']]));
  expect(Math.abs(offBy('templo', day['June solstice']))).toBeGreaterThan(20);
  expect(Math.abs(offBy('observatory', day['December solstice']))).toBeGreaterThan(40);
  // Around a solstice the sun hardly moves, so the match lasts weeks; at the equinox it lasts days.
  expect(lined('templo').length).toBeLessThan(20);
  expect(lined('observatory').length).toBeGreaterThan(20);
});
