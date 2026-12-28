import { FIRST, HOLE, at } from './OzoneLab';
import { BEFORE, NOW, flows, surface } from './GreenhouseLab';
import { arctic, reflected } from './ArcticLab';
import { carbonate, coral, ph } from './CoralLab';
import { SPECIES, interior } from './FragmentLab';

it('ozone-lab: each round of three steps destroys one ozone, and the record ends in 2025', () => {
  expect([0, 1, 2, 3, 4, 5].map((n) => at(n).phase)).toEqual(['cfc', 'meet', 'take', 'free', 'meet', 'take']);
  expect([0, 1, 2, 3, 4, 5, 8].map((n) => at(n).destroyed)).toEqual([0, 0, 1, 1, 1, 2, 3]);
  expect(FIRST + HOLE.length - 1).toBe(2025);
  expect([HOLE[1987 - FIRST], HOLE[1995 - FIRST], HOLE[2006 - FIRST], HOLE[2019 - FIRST]]).toEqual([19.3, null, 26.6, 9.3]);
});

it('greenhouse-lab: energy out always equals energy in, and doubling CO2 adds 3 °C', () => {
  expect(surface(true, 560) - surface(true, BEFORE)).toBeCloseTo(3);
  expect(surface(false)).toBe(-18);
  [[true, BEFORE], [true, NOW], [true, 1000], [false, 0]].forEach(([g, c]) => {
    const f = flows(g, c);
    expect(f.up - f.back).toBeCloseTo(f.sun); // what reaches space
  });
  expect(flows(true, 1000).back).toBeGreaterThan(flows(true, BEFORE).back);
});

it('arctic-lab: feedback loops add warming, and the sea reflects less as ice melts', () => {
  const end = (o) => arctic(o)[100].t;
  const none = end({ melts: false, thaws: false });
  expect(none).toBeCloseTo(2.5);
  expect(end({ melts: true, thaws: false })).toBeGreaterThan(none);
  expect(end({ melts: true, thaws: true })).toBeGreaterThan(end({ melts: true, thaws: false }));
  expect(end({ melts: true, thaws: true })).toBeLessThan(7); // fits the graph
  expect(reflected(1)).toBeCloseTo(0.6);
  expect(reflected(0)).toBeCloseTo(0.06);
});

it('coral-lab: heat bleaches, acid thins the skeleton, and neither does the other’s job', () => {
  expect([[0, 12], [0.5, 12], [1, 4], [2, 2], [2, 4], [1, 8]].map(([h, w]) => coral(h, w))).toEqual(['healthy', 'healthy', 'bleached', 'bleached', 'dead', 'dead']);
  expect([280, 427, 1000].map((c) => ph(c).toFixed(1))).toEqual(['8.2', '8.1', '7.8']);
  expect(carbonate(280)).toBe(1);
  expect(carbonate(1000)).toBeLessThan(0.55);
});

it('fragment-lab: the same area has less deep forest in more pieces, and corridors help the cat but not the bird', () => {
  expect([1, 2, 3, 4, 5].map(interior).map(Math.round)).toEqual([81, 64, 49, 36, 25]);
  const [mouse, bird, cat] = SPECIES;
  expect([1, 2, 3, 4, 5].map((n) => mouse.ok(n))).toEqual([true, true, true, true, true]);
  expect([1, 2, 3].map((n) => bird.ok(n, true))).toEqual([true, true, false]);
  expect([cat.ok(1, false), cat.ok(2, false), cat.ok(5, true)]).toEqual([true, false, true]);
});
