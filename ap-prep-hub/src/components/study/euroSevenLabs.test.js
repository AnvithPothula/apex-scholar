import { promises, inForce } from './AllianceLab';
import { NATIONS, joined, eventOf } from './UnificationLab';
import { POSTS, alive } from './FeverLab';

const who = (year, a, t, want) => Object.entries(promises(year, a, t)).filter(([, v]) => v[0] === want).map(([p]) => p).sort();

describe('alliance-lab', () => {
  test('Bismarck isolates France: nobody would fight beside it before 1894', () => {
    for (let y = 1871; y < 1894; y += 1) expect(who(y, 'germany', 'france', 'fight')).toEqual([]);
    expect(who(1894, 'germany', 'france', 'fight')).toEqual(['russia']);
  });
  test('Dual Alliance: Austria-Hungary fights for Germany only against Russia', () => {
    expect(who(1880, 'russia', 'germany', 'fight')).toEqual(['austria']);
    expect(promises(1880, 'france', 'germany').austria[0]).toBe('neutral');
    expect(who(1878, 'russia', 'germany', 'fight')).toEqual([]);
  });
  test('Triple Alliance: who helps against France, and Italy’s silence on Russia', () => {
    expect(who(1888, 'france', 'italy', 'fight')).toEqual(['austria', 'germany']);
    expect(who(1888, 'france', 'germany', 'fight')).toEqual(['italy']);
    expect(who(1888, 'russia', 'austria', 'fight')).toEqual(['germany']);
    expect(promises(1888, 'russia', 'austria').italy[0]).toBe('neutral');
  });
  test('Reinsurance Treaty: Russia is neutral if France attacks, free if Germany does', () => {
    expect(promises(1888, 'france', 'germany').russia[0]).toBe('neutral');
    expect(promises(1888, 'germany', 'france').russia[0]).toBe('free');
    expect(promises(1890, 'france', 'germany').russia[0]).toBe('free');
  });
  test('an ally that starts the war gets no promise', () => {
    expect(promises(1888, 'germany', 'france').italy[0]).toBe('free');
    expect(promises(1900, 'france', 'germany').russia[0]).toBe('free');
  });
  test('Britain never has to fight, and nothing is in force in 1871', () => {
    const wars = ['germany', 'russia', 'france', 'austria'].flatMap((a) => ['france', 'russia', 'italy', 'germany'].filter((t) => t !== a).map((t) => [a, t]));
    for (let y = 1871; y <= 1914; y += 1) for (const [a, t] of wars) expect(promises(y, a, t).britain[0]).toBe('free');
    expect(inForce(1871)).toEqual([]);
    expect(inForce(1914).map((t) => t.id)).toEqual(['dual', 'triple', 'francoRussian', 'entente', 'angloRussian']);
  });
});

describe('unification-lab', () => {
  test('totals match the censuses', () => {
    expect(joined('germany', 1871).people).toBeCloseTo(41.059, 2);
    expect(joined('italy', 1871).people).toBeCloseTo(25.268, 2);
    expect(joined('germany', 1871).leader).toBeCloseTo(0.601, 2);
    expect(joined('italy', 1871).leader).toBeCloseTo(0.2, 2);
    expect(joined('italy', 1860).now.map((s) => s.id)).toEqual(['parma', 'modena', 'tuscany', 'papal', 'sicilies']);
  });
  test('states fill the map without overlapping, and every year has an event', () => {
    for (const [id, n] of Object.entries(NATIONS)) {
      const cells = n.states.flatMap(({ at: [c, r, w, h] }) => Array.from({ length: w * h }, (_, i) => `${c + (i % w)},${r + Math.floor(i / w)}`));
      expect(new Set(cells).size).toBe(cells.length);
      expect(Math.max(...cells.map((c) => Number(c.split(',')[0])))).toBeLessThanOrEqual(n.cols);
      for (let y = 1858; y <= 1871; y += 1) expect(eventOf(id, y).text).toBeTruthy();
    }
  });
});

test('fever-lab: a steady rate, worst on the Gold Coast', () => {
  expect(alive(483, 0)).toBe(100);
  expect(Math.round(alive(483, 1))).toBe(62);
  expect(Math.round(alive(668, 2))).toBe(26);
  expect(Math.max(...POSTS.map((p) => p.rate))).toBe(668);
});
