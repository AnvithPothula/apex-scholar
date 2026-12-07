import { formatElapsed } from './ProgressIndicator';

describe('ProgressIndicator rules', () => {
  it('stays quiet for short waits and shows a clock for long ones', () => {
    expect(formatElapsed(0)).toBeNull();
    expect(formatElapsed(4)).toBeNull();
    expect(formatElapsed(5)).toBe('5s');
    expect(formatElapsed(59)).toBe('59s');
  });

  it('switches to minutes past a minute', () => {
    // A 60-question generation runs ~5 minutes; "312s" is unreadable.
    expect(formatElapsed(60)).toBe('1m 0s');
    expect(formatElapsed(312)).toBe('5m 12s');
  });
});
