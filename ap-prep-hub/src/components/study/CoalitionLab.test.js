import { DATES, weigh } from './CoalitionLab';

test('nobody can match the strongest state alone', () => {
  DATES.forEach((d) => d.others.forEach(([name]) => expect(weigh(d.id, false, [name]).verdict).toBe('tipped')));
});

test('the full alliance balances the strongest state in both years', () => {
  expect(weigh('1705', true, ['Holy Roman Empire', 'Dutch Republic', 'England'])).toEqual({ left: 450, right: 447, ratio: 447 / 450, verdict: 'balanced' });
  expect(weigh('1635', true, ['France', 'Dutch Republic', 'Sweden'])).toMatchObject({ left: 300, right: 245, verdict: 'balanced' });
});
