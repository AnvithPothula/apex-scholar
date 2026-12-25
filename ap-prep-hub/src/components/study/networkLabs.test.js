import { END, linksToCut, packetsAt, route } from './NetworkLab';
import { TASKS, scale, share } from './ParallelLab';

describe('network-lab', () => {
  it('finds a path around failures', () => {
    expect(route('mesh')).toEqual(['A', 'B', 'E', 'G']);
    expect(route('mesh', ['AB'])).toEqual(['A', 'C', 'F', 'G']);
    expect(route('mesh', ['B', 'F'])).toEqual(['A', 'C', 'D', 'E', 'G']);
    expect(route('mesh', ['AB', 'AC'])).toBeNull();
    expect(route('star', ['D'])).toBeNull();
    expect(route('ring', ['E'])).toEqual(['A', 'C', 'F', 'G']);
  });
  it('counts the failures that would cut A off', () => {
    expect(['mesh', 'ring', 'star'].map((n) => linksToCut(n))).toEqual([2, 2, 1]);
    expect(linksToCut('mesh', ['AB'])).toBe(1);
    expect(linksToCut('mesh', ['BE'])).toBe(2);
    expect(linksToCut('mesh', ['AB', 'AC'])).toBe(0);
  });
  it('delivers packets out of order, and only TCP replaces a lost one', () => {
    const order = (o) => packetsAt(END, o).filter((k) => k.state === 'arrived').sort((a, b) => a.arrives - b.arrives).map((k) => k.n);
    expect(order({ lost: false, protocol: 'tcp' })).toEqual([2, 4, 1, 3]);
    expect(order({ lost: true, protocol: 'tcp' })).toEqual([2, 4, 1, 3]);
    expect(order({ lost: true, protocol: 'udp' })).toEqual([2, 4, 1]);
  });
});

describe('parallel-lab', () => {
  it('takes the busier processor plus the sequential part, and 110 s is the best split', () => {
    expect(share([0, 0, 0, 1, 1])).toEqual({ loads: [140, 40], time: 160, speedup: 1.25 });
    const times = Array.from({ length: 2 ** TASKS.length }, (_, m) => share(TASKS.map((_t, i) => (m >> i) & 1)).time); // eslint-disable-line no-bitwise
    expect(Math.min(...times)).toBe(110);
  });
  it('approaches a limit set by the sequential part', () => {
    expect(scale(20, 4)).toEqual({ time: 50, speedup: 2.8, limit: 7 });
    expect(scale(20, 1e6).speedup).toBeCloseTo(7, 2);
    expect(scale(0, 8).speedup).toBe(8);
  });
});
