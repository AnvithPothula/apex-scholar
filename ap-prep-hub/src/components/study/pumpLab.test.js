import { DAILY, DEATHS, PUMPS } from './snowMap';
import { HANDLE, near, sum } from './PumpLab';

test('Broad Street has most of the deaths, and the outbreak was fading before the handle came off', () => {
  expect(DEATHS).toHaveLength(578);
  const counts = PUMPS.map((_, i) => near(i));
  expect(sum(counts)).toBe(578);
  expect(PUMPS[counts.indexOf(Math.max(...counts))][0]).toBe('Broad Street');
  expect(Math.max(...counts)).toBe(359);
  expect(DAILY[HANDLE]).toBe(30);           // September 8
  expect(Math.max(...DAILY)).toBe(127);     // September 2
  expect(sum(DAILY.slice(HANDLE)) / sum(DAILY)).toBeLessThan(0.25);
});
