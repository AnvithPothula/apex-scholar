import { split } from './GrainLab';
import { COUNTRIES, freed } from './IndependenceLab';
import { END, START, US, USSR, WARS, arms } from './WarheadLab';

it('warhead-lab: one value a year, and the Soviet Union passes the United States in 1978', () => {
  [US, USSR].forEach((l) => expect(l).toHaveLength(END - START + 1));
  expect(arms(1977).ussr < arms(1977).us && arms(1978).ussr > arms(1978).us).toBe(true);
  expect(arms(1962)).toMatchObject({ us: 25540, ussr: 3346, tested: 4 });
  expect(arms(1985).wars.map(([n]) => n)).toEqual(['Angola', 'Afghanistan', 'Nicaragua']);
  WARS.forEach(([, a, b]) => expect(a < b && b <= END).toBe(true));
});

it('independence-lab: no two countries share a tile, and 17 become independent in 1960', () => {
  expect(new Set(COUNTRIES.map((x) => `${x.c},${x.r}`)).size).toBe(54);
  expect(new Set(COUNTRIES.map((x) => x.id)).size).toBe(54);
  expect(freed(1960).now).toHaveLength(17);
  expect(freed(1945)).toMatchObject({ total: 53, free: 4 });
  expect(freed(1995)).toMatchObject({ free: 53, war: 7 });
  expect(freed(1995, 'Portugal')).toMatchObject({ total: 5, war: 3 });
  expect(freed(1960, 'Portugal').free).toBe(0);
});

it('grain-lab: the model lands on the real totals for 1957 and 1959', () => {
  const [a, b] = [split(195, 195), split(170, 270)];
  expect(Math.abs(a.taken - 45.97)).toBeLessThan(1);
  expect(Math.abs(b.taken - 64.12)).toBeLessThan(1);
  expect([a.share, b.share]).toEqual([24, 38]);
  expect([a.grams, b.grams]).toEqual([740, 530]);
});
