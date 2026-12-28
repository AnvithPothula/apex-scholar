import { PEOPLE, SCENES, SECRETS, gap } from './SecretsLab';

test('Hamlet: the gap peaks at the plan for the duel, then closes', () => {
  expect(SCENES.map((_, i) => gap('hamlet', i))).toEqual([0, 1, 1, 2, 4, 3, 1]);
  expect(SCENES.map((_, i) => gap('gertrude', i))).toEqual([2, 3, 2, 3, 5, 5, 4]);
  expect(SCENES.map((_, i) => gap('claudius', i))).toEqual([1, 1, 1, 1, 1, 1, 1]);
});
test('no character learns a secret before the audience does', () => {
  expect(SECRETS.filter((s) => PEOPLE.some((p) => s[p.id] < s.you))).toEqual([]);
});
