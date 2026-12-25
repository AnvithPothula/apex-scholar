import { TEXT, send } from './KeyLab';
import { CLUES, TOWN, matches } from './ClueLab';
import { train } from './BiasLab';

test('a symmetric message opens only with the same key', () => {
  const base = { method: 'symmetric', share: 'person', open: 'same' };
  expect(send(base)).toMatchObject({ ben: TEXT, eve: null });
  expect(send(base).sent).not.toBe(TEXT);
  expect(send({ ...base, open: 'other' }).ben).not.toBe(TEXT);
  expect(send({ ...base, share: 'network' }).eve).toBe(TEXT);
});

test('a public key message opens only with the matching private key', () => {
  const run = (lock, open) => send({ method: 'public', lock, open });
  expect(run('benPublic', 'benPrivate')).toMatchObject({ ben: TEXT, eve: null });
  expect(run('benPublic', 'benPublic').ben).not.toBe(TEXT);
  expect(run('anaPublic', 'benPrivate').ben).not.toBe(TEXT);
  expect(run('anaPublic', 'anaPrivate').ben).toBe(TEXT);
});

test('clues shrink the group together', () => {
  expect(matches([])).toBe(TOWN);
  expect(matches(['area'])).toBe(4000);
  expect(matches(['age', 'birthday'])).toBeCloseTo(1.37, 2);
  CLUES.forEach((c) => expect(matches([c.id])).toBeGreaterThan(100));
});

test('the group missing from the training data is the one it fails', () => {
  expect(train(0).high).toBeLessThan(0.05);
  expect(train(0.1).own).toBeGreaterThan(0.85);
  expect(train(0.1).high).toBeLessThan(0.2);
  expect(train(1).low).toBeLessThan(0.05);
  const even = train(0.5);
  expect(Math.abs(even.low - even.high)).toBeLessThan(0.12);
});
