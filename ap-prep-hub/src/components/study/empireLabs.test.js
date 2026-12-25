import { ROUTES, voyage } from './CoalingLab';
import { PRICES, season } from './CottonBoomLab';

const all = (r) => ROUTES[r].ports.map(([n]) => n);

test('the canal route is about 40% shorter than going around Africa', () => {
  const canal = voyage('suez', all('suez'), 400).miles;
  const cape = voyage('cape', all('cape'), 400).miles;
  expect([canal, cape]).toEqual([6300, 11000]);
  expect(1 - canal / cape).toBeCloseTo(0.427, 2);
});

test('a ship needs enough coal for the longest stretch between open ports', () => {
  expect(voyage('suez', all('suez'), 250).stuck).toBeNull();
  expect(voyage('suez', all('suez'), 200).stuck).toMatchObject({ from: 'Aden', before: 'Bombay', short: 50 });
  expect(voyage('suez', [], 750).stuck).toMatchObject({ from: 'London', short: 300 });
  ['suez', 'cape'].forEach((r) => [all(r), [], all(r).slice(1), all(r).slice(0, 1)].forEach((open) => {
    const { need } = voyage(r, open, 1600);
    expect(voyage(r, open, need).stuck).toBeNull();
    expect(voyage(r, open, need - 50).stuck).not.toBeNull();
  }));
});

test('all cotton wins in the boom and loses at both ends', () => {
  const left = (y, c) => season(y, c).left;
  expect(PRICES[1864]).toBe(27.17);
  expect(left(1864, 5)).toBeCloseTo(39.6, 1);
  expect(left(1864, 5)).toBeGreaterThan(left(1864, 0));
  expect(left(1876, 5)).toBeCloseTo(-3.2, 1);
  expect(left(1876, 2)).toBeGreaterThan(0);
  expect(left(1860, 2)).toBeCloseTo(0, 1);
  expect(left(1870, 0)).toBe(1);
});
