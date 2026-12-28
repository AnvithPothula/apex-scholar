import { ANIMALS, full, lives, lowest, oxygen } from './OxygenSagLab';
import { FISH, reaching, season } from './LakeBloomLab';
import { HARM, ppm } from './MagnifyLab';
import { CHEMICALS, deaths, share } from './DoseLab';

it('oxygen-sag-lab: oxygen falls below the pipe, recovers, and warm water makes it worse', () => {
  expect([5, 10, 20, 30].map((t) => Number(full(t).toFixed(1)))).toEqual([12.8, 11.3, 9.1, 7.6]); // the table in the pack
  const river = { waste: 40, temp: 20 };
  const low = lowest(river);
  expect(low).toBeGreaterThan(10);
  expect(oxygen(-5, river)).toBe(full(20));
  expect(oxygen(low, river)).toBeLessThan(2);
  expect(oxygen(100, river)).toBeGreaterThan(oxygen(low, river) + 5);
  const min = (r) => oxygen(lowest(r), r);
  for (let temp = 6; temp <= 30; temp++) expect(min({ waste: 20, temp })).toBeLessThan(min({ waste: 20, temp: temp - 1 }));
  for (let waste = 2; waste <= 40; waste += 2) expect(min({ waste, temp: 5 })).toBeLessThan(min({ waste: waste - 2, temp: 5 }));
  expect(ANIMALS.map((a) => lives(a, 5, 20))).toEqual([false, true, true]);
  expect(lives(ANIMALS[0], 7, 28)).toBe(false);
});

it('lake-bloom-lab: algae peak first, oxygen is lowest later, and plants on the shore save the fish', () => {
  const at = (days, key, sign) => days.reduce((a, d, i) => (sign * d[key] > sign * days[a][key] ? i : a), 0);
  const bad = season(80);
  expect(at(bad, 'o2', -1)).toBeGreaterThan(at(bad, 'algae', 1));
  const min = (load) => Math.min(...season(load).map((d) => d.o2));
  expect(min(80)).toBeLessThan(FISH);
  expect(min(reaching(80, true))).toBeGreaterThan(FISH);
  expect(min(0)).toBeGreaterThan(7);
  expect(Math.max(...season(100).map((d) => d.algae))).toBeLessThan(130); // fits the graph
});

it('magnify-lab: only a chemical that lasts and dissolves in fat builds up', () => {
  const two = { lasts: true, fat: true };
  expect(ppm(3, two) / ppm(0, two)).toBeCloseTo(1000);
  expect(ppm(3, two)).toBeGreaterThan(HARM);
  [[true, false], [false, true], [false, false]].forEach(([lasts, fat]) => expect(ppm(3, { lasts, fat })).toBeLessThan(ppm(0, { lasts, fat })));
});

it('dose-lab: half die at the LD50, and the slider can land on it', () => {
  const nice = (v) => (v < 100 ? Math.round(v) : Math.round(v / 10) * 10);
  CHEMICALS.forEach((c) => {
    expect(share(c.ld50, c)).toBe(0.5);
    expect(deaths(c.ld50, c)).toBe(25);
    expect(Array.from({ length: 201 }, (_, i) => nice(10 ** (i * 0.02))).some((d) => deaths(d, c) === 25)).toBe(true);
  });
  expect(deaths(300, CHEMICALS[2])).toBeLessThan(deaths(300, CHEMICALS[1]));
});
