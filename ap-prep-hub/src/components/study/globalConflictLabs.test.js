import { chain } from './PromisesLab';
import { END, LANDS, START, slump } from './SlumpLab';
import { POWERS, YEARS, built } from './TotalWarLab';

const ALL = { serbia: true, austria: true, france: true, belgium: true, empires: true };
it('promises-lab: each missing link stops the war one step earlier', () => {
  expect(chain(ALL).states).toHaveLength(7);
  expect(chain(ALL).empires).toEqual(['britishEmpire', 'frenchEmpire']);
  expect(chain({ ...ALL, belgium: false })).toMatchObject({ empires: ['frenchEmpire'] });
  expect(['belgium', 'france', 'austria', 'serbia'].map((k) => chain({ ...ALL, [k]: false }).states.length)).toEqual([6, 4, 3, 2]);
});

it('slump-lab: one value a year, with the right low point and recovery', () => {
  LANDS.forEach((l) => expect(l.income).toHaveLength(END - START + 1));
  expect(slump('us', 1933)).toEqual({ index: 67, low: 67, lowYear: 1933, back: 1940 });
  expect(slump('germany', 1932)).toMatchObject({ low: 83, lowYear: 1932, back: 1935 });
  expect(slump('ussr', 1940)).toMatchObject({ back: null, index: 155 });
  LANDS.forEach((l) => expect(l.did[0][0]).toBe(START));
});

it('total-war-lab: five years for all, and the Allies build more aircraft every year from 1941', () => {
  POWERS.forEach((p) => [p.share, p.planes].forEach((x) => expect(x).toHaveLength(YEARS.length)));
  expect(YEARS.map((y) => built(y, 'Allies') > built(y, 'Axis'))).toEqual([false, true, true, true, true]);
  expect([built(1944, 'Allies'), built(1944, 'Axis')]).toEqual([130, 55.1]);
});
