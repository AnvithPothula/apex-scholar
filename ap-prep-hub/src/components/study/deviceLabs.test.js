import { createHash } from 'crypto';
import { LIST, USERS, bitsChanged, crack, sha256 } from './HashLab';
import { LOGS, summary } from './LoginLogLab';

test('sha256 matches the standard library', () => {
  ['', 'abc', 'Tiger2028', 'é ñ 日本', 'x'.repeat(55), 'x'.repeat(56), 'x'.repeat(200)].forEach((t) => expect(sha256(t)).toBe(createHash('sha256').update(t).digest('hex')));
  expect(bitsChanged(sha256('a'), sha256('a'))).toBe(0);
  expect(bitsChanged('0f', 'f0')).toBe(8);
});

test('salt costs the thief more work but does not save a common password', () => {
  expect(crack(false, LIST.length)).toMatchObject({ hashes: 8, found: 4 });
  expect(crack(true, LIST.length)).toMatchObject({ hashes: 40, found: 4 });
  expect(crack(false, 0).found).toBe(0);
  expect(sha256(USERS[0][1])).toBe(sha256(USERS[2][1]));
  expect(sha256(USERS[0][2] + USERS[0][1])).not.toBe(sha256(USERS[2][2] + USERS[2][1]));
});

test('each log shows the pattern it teaches', () => {
  const by = Object.fromEntries(LOGS.map((l) => [l.kind, summary(l.rows)]));
  expect(by.guess).toEqual({ tries: 6, failed: 6, users: 1, ips: 1 });
  expect(by.spray).toEqual({ tries: 6, failed: 5, users: 6, ips: 1 });
  expect(by.stuff).toEqual({ tries: 5, failed: 4, users: 3, ips: 1 });
  expect(by.stolen).toEqual({ tries: 4, failed: 0, users: 1, ips: 2 });
  LOGS.forEach((l) => expect(new Set(l.rows.map((r) => r.time)).size).toBe(l.rows.length));
});
