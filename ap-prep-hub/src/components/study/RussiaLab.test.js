import { STOPS, left } from './RussiaLab';

const at = (place) => left(STOPS.findIndex((s) => s.place === place));

test('men left at the main stops are the numbers on Minard’s map', () => {
  expect(STOPS.map((_, i) => left(i).men)).toEqual([340, 175, 145, 127, 100, 100, 55, 37, 24, 48, 12, 8, 4]);
});

test('most of the army was gone before the first hard frost', () => {
  expect(at('Moscow').gone).toBe(71);
  expect(at('Vyazma').gone).toBe(84);
  expect(STOPS.findIndex((s) => s.temp < 32)).toBe(STOPS.findIndex((s) => s.place === 'Dorogobuzh'));
});

test('temperatures are Minard’s Réaumur readings in Fahrenheit', () => {
  const f = (r) => Math.round(r * 2.25 + 32);
  expect(STOPS.filter((s) => s.temp !== undefined).map((s) => s.temp)).toEqual([0, -9, -21, -20, -30, -26].map(f));
});
