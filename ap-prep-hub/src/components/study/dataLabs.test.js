import { FILES, letters, problems, symbolic } from './PermissionLab';
import { can } from './LevelLab';
import { FIELDS, memory, resolve, submit } from './InputLab';
import { LOGS, WEB_KINDS, WEB_LOGS } from './LoginLogLab';

test('modes read as ls and chmod show them', () => {
  expect(letters([7, 5, 0])).toBe('rwxr-x---');
  expect(letters([5, 4, 3])).toBe('r-xr---wx'); // the course guide's own example
  expect(symbolic([6, 6, 6], [6, 4, 0])).toBe('g-w,o-rw');
  expect(symbolic([4, 4, 0], [5, 5, 0])).toBe('u+x,g+x');
  expect(symbolic([6, 4, 0], [6, 4, 0])).toBe('');
});

test('each file starts wrong and is right at its goal', () => {
  FILES.forEach((f) => { expect(problems(f.start, f.goal)).not.toHaveLength(0); expect(problems(f.goal, f.goal)).toHaveLength(0); });
  expect(problems([6, 6, 0], [6, 4, 0])).toEqual(['The team can write, which is more access than needed.']);
});

test('Bell-LaPadula reads down and writes up', () => {
  expect([0, 1, 2, 3].map((o) => can('read', 2, o))).toEqual([true, true, true, false]);
  expect([0, 1, 2, 3].map((o) => can('write', 2, o))).toEqual([false, false, true, true]);
  expect(can('write', 2, 0, false)).toBe(true);
});

test('each attack works with no check and fails with either check', () => {
  Object.entries(FIELDS).forEach(([id, f]) => {
    expect(submit(id, f.bad, 'none').hurt).toBe(true);
    ['reject', 'clean'].forEach((c) => expect(submit(id, f.bad, c).hurt).toBeFalsy());
    ['none', 'reject', 'clean'].forEach((c) => expect(submit(id, f.normal, c)).toMatchObject({ used: f.normal }));
  });
});

test('paths, quotes and buffers behave as the real ones do', () => {
  expect(resolve('/var/www/images/../../../etc/passwd')).toBe('/etc/passwd');
  expect(resolve('/var/www/images/../../../../../etc/passwd')).toBe('/etc/passwd');
  expect(submit('search', "O'Brien", 'none').out).toBe('Database error');
  expect(submit('search', 'lamp', 'none').out).toBe('desk lamp, floor lamp');
  expect(memory('Ana').join('')).toBe('Anauser');
  expect(memory('A'.repeat(10)).slice(8).join('')).toBe('AAer');
});

test('the web logs cover every kind once', () => {
  expect(WEB_LOGS.map((l) => l.kind).sort()).toEqual(Object.keys(WEB_KINDS).sort());
  expect(LOGS).toHaveLength(5);
});
