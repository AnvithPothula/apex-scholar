import { CASES, filter, inRange, say } from './FirewallLab';
import { DEVICES, SEGMENTS, spread } from './SegmentLab';
import { tune } from './ThresholdLab';

const right = (c, rules) => c.packets.filter((p) => filter(rules, p).pass === p.want).length;

test('address ranges', () => {
  expect(inRange('192.168.1.255', '192.168.1.0/24')).toBe(true);
  expect(inRange('192.168.2.0', '192.168.1.0/24')).toBe(false);
  expect(inRange('10.0.1.66', '10.0.1.66')).toBe(true);
  expect(inRange('10.0.1.67', '10.0.1.66')).toBe(false);
});

test('each firewall starts wrong and can be fixed by order alone', () => {
  const order = { ssh: [1, 0], web: [1, 0, 3, 2], records: [1, 0, 2, 4, 3], host: [1, 0, 3, 2] };
  Object.entries(CASES).forEach(([id, c]) => {
    expect(right(c, c.rules)).toBeLessThan(c.packets.length);
    expect(right(c, order[id].map((i) => c.rules[i]))).toBe(c.packets.length);
  });
  expect(say(CASES.ssh.rules[1])).toBe('ALLOW inbound TCP port 22 from ALL');
  expect(filter([], CASES.ssh.packets[0])).toEqual({ at: -1, pass: false });
});

test('segments contain an intruder', () => {
  const all = Object.keys(SEGMENTS);
  Object.keys(DEVICES).forEach((d) => expect(Object.values(spread(d, []))).toEqual(Array(5).fill('open')));
  expect(spread('phone', all)).toEqual({ web: 'limited', tablet: 'open', nurse: 'blocked', desk: 'blocked', files: 'blocked' });
  expect(spread('web', all)).toEqual({ phone: 'blocked', tablet: 'blocked', nurse: 'blocked', desk: 'blocked', files: 'blocked' });
  expect(spread('nurse', all).files).toBe('limited');
  expect(spread('phone', ['records']).files).toBe('limited');
});

test('a higher threshold trades false alarms for missed attacks', () => {
  const [low, mid, high] = [40, 56, 75].map((t) => tune(t, 14));
  expect([low.verdict, mid.verdict, high.verdict]).toEqual(['low', 'ok', 'high']);
  expect(low.falseAlarms).toBeGreaterThan(mid.falseAlarms);
  expect(high.missed).toBeGreaterThan(mid.missed);
  const best = (sd) => Array.from({ length: 91 }, (_, i) => tune(i + 5, sd).verdict);
  expect(best(10)).toContain('ok');
  expect(best(20)).not.toContain('ok');
});
