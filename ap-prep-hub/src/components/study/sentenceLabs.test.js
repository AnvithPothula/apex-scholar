import { SCHOOLS, judge } from './ModifierLab';
import { TOPICS, build } from './ClauseLab';
import { SENTENCES, place } from './PlacementLab';
import { respond } from './StyleLab';
import { OBJECTIONS } from './ResponseLab';

test('modifiers: only one of the twelve versions fits the results', () => {
  expect(SCHOOLS.filter((s) => s.gained)).toHaveLength(8);
  const fits = [];
  ['prove', 'suggest'].forEach((h) => ['all', 'most', 'some'].forEach((m) => ['any', 'short'].forEach((w) => {
    if (judge(h, m, w).verdict === 'It fits the evidence') fits.push([h, m, w]);
  })));
  expect(fits).toEqual([['suggest', 'most', 'short']]);
  expect(judge('suggest', 'all', 'any').breaks).toBe(4);
  expect(judge('suggest', 'all', 'short').breaks).toBe(1);
  expect(judge('suggest', 'most', 'any').breaks).toBe(0);
});

test('clauses: the main clause wins, and the last place helps', () => {
  const t = TOPICS[0];
  expect(build(t, 'subA', 'a')).toMatchObject({ text: 'Although the factory brought 300 jobs, it polluted the river.', lean: 1.5, main: 'b' });
  expect(build(t, 'subA', 'b')).toMatchObject({ text: 'The factory polluted the river, although it brought 300 jobs.', lean: 0.5, main: 'b' });
  expect(build(t, 'subB', 'b')).toMatchObject({ text: 'Although the factory polluted the river, it brought 300 jobs.', lean: -1.5, main: 'a' });
  expect(build(t, 'but', 'a').text).toBe('The factory brought 300 jobs, but it polluted the river.');
  expect(build(t, 'semicolon', 'b').lean).toBe(-0.5);
});

test('modifier placement: each place gives its own meaning and rules out what it should', () => {
  const [only, nearly, leg] = SENTENCES;
  const text = (s, i) => place(s, i).parts.map(([w]) => w).join(' ');
  expect(only.slots.map((_, i) => text(only, i))).toEqual(['Only the mayor sent letters to the teachers', 'The mayor only sent letters to the teachers', 'The mayor sent only letters to the teachers', 'The mayor sent letters only to the teachers']);
  only.slots.forEach((_, i) => expect(place(only, i).facts.map(([, ok]) => ok)).toEqual([0, 1, 2, 3].map((k) => k !== i)));
  expect(text(nearly, 1)).toBe('The team lost nearly every game');
  expect(place(nearly, 1).facts.map(([, ok]) => ok)).toEqual([false, true]);
  expect(text(leg, 0)).toBe('The vet with a broken leg carried the dog to the car');
  SENTENCES.forEach((s) => s.slots.forEach((_, i) => expect(place(s, i).parts.filter(([, r]) => r === 'target')).toHaveLength(1)));
});

test('style: loaded words please only the people who already agree', () => {
  const levels = (...a) => respond(...a).readers.map(([, l]) => l);
  ['short', 'long'].forEach((s) => ['we', 'they'].forEach((v) => expect(levels('loaded', s, v)).toEqual([2, 0, 0])));
  expect(levels('plain', 'short', 'we')).toEqual([2, 1, 2]);
  expect(levels('plain', 'long', 'we')).toEqual([2, 2, 2]);
  expect(levels('formal', 'long', 'they')).toEqual([1, 2, 1]);
});

test('responses: each objection has one best answer, one that hurts, and the best answers differ', () => {
  const best = OBJECTIONS.map((o) => {
    const ways = ['concede', 'rebut', 'refute'];
    expect(ways.map((w) => o[w][1]).sort()).toEqual([0, 1, 2]);
    return ways.find((w) => o[w][1] === 2);
  });
  expect(best).toEqual(['concede', 'refute', 'rebut']);
});
