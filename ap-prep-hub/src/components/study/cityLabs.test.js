import { COUNTRIES, pattern } from './CitySizeLab';
import { market, serve } from './CentralPlaceLab';
import { grow } from './CityGrowthLab';
import { MODELS } from './CityModelLab';

test('city sizes follow the pattern the text names', () => {
  expect(COUNTRIES.map((c) => pattern(c.cities).kind)).toEqual(['rank', 'primate', 'rank', 'primate', 'neither']);
  expect(pattern(COUNTRIES[1].cities).ratio).toBeCloseTo(4.08, 1);
});

test('threshold decides which places offer a service, and range who is left out', () => {
  expect(['bakery', 'supermarket', 'hospital'].map((s) => serve(s, 60).level)).toEqual([0, 1, 2]);
  expect(serve('bakery', 60).all).toBe(true);
  expect(serve('bakery', 20)).toMatchObject({ level: 1, all: false });
  expect(serve('supermarket', 20)).toMatchObject({ level: 2, all: false });
  expect(serve('hospital', 20).level).toBe(-1);
  expect(serve('supermarket', 160).level).toBe(0);
  expect(market(1, 50).people / market(0, 50).people).toBeCloseTo(3, 6); // each step up serves three times as many
});

test('denser homes use less land, and a boundary keeps growth close until it is full', () => {
  const land = (kind) => grow({ kind, plan: 'open', thousands: 30 }).land;
  expect(land('houses')).toBeGreaterThan(2.5 * land('rows'));
  expect(land('rows')).toBeGreaterThan(2.5 * land('flats'));
  const [open, edge] = ['open', 'edge'].map((plan) => grow({ kind: 'houses', plan, thousands: 30 }));
  expect(edge.trip).toBeLessThan(open.trip);
  expect([open.out, edge.out]).toEqual([0, 0]);
  expect(grow({ kind: 'houses', plan: 'edge', thousands: 100 }).out).toBeGreaterThan(0);
  expect(grow({ kind: 'houses', plan: 'open', thousands: 100 }).out).toBe(0);
  expect(grow({ kind: 'flats', plan: 'edge', thousands: 100 }).out).toBe(0);
});

test('every city model has distinct zones inside the map and questions that point at one', () => {
  expect(MODELS).toHaveLength(7);
  MODELS.forEach((m) => {
    expect(new Set(m.zones.map(([name]) => name)).size).toBe(m.zones.length);
    m.zones.forEach(([, , d, [x, y], text]) => {
      expect(d).not.toMatch(/NaN|undefined/);
      expect(x > 8 && x < 312 && y > 8 && y < 242).toBe(true);
      expect(text).toBeTruthy();
    });
    m.finds.forEach(([, i]) => expect(m.zones[i]).toBeTruthy());
  });
});
