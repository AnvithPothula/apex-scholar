import { STARTS, sortSteps } from './SortLab';
import { LISTS, removeEvens } from './ListLab';
import { GRID, visits } from './GridLab';
import { callSteps } from './RecursionLab';

const last = (v) => v[v.length - 1];
const mixed = STARTS[0].list;

it('sort-lab: every sort ends sorted, and the first passes are the ones Java makes', () => {
  ['selection', 'insertion', 'merge'].forEach((id) => STARTS.forEach(({ list }) => {
    expect(last(sortSteps(id, list)).list).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(last(sortSteps(id, list)).done).toHaveLength(8);
  }));
  expect(sortSteps('selection', mixed).slice(1, 4).map((s) => s.list.join(''))).toEqual(['12857364', '12857364', '12357864']);
  expect(sortSteps('insertion', mixed).slice(1, 4).map((s) => s.list.join(''))).toEqual(['25817364', '25817364', '12587364']);
  expect(sortSteps('merge', mixed).map((s) => s.list.join('')).filter((s, i, a) => s !== a[i - 1])).toEqual(['52817364', '25817364', '25187364', '12587364', '12583764', '12583746', '12583467', '12345678']);
});

it('sort-lab: selection always compares 28 times; insertion depends on the order', () => {
  expect(STARTS.map(({ list }) => last(sortSteps('selection', list)).compares)).toEqual([28, 28, 28]);
  expect(STARTS.map(({ list }) => last(sortSteps('insertion', list)).moves)).toEqual([14, 2, 28]);
});

it('list-lab: always adding 1 skips the value after each removal', () => {
  const end = (way, k) => last(removeEvens(way, LISTS[k].nums)).list;
  expect(end('skip', 0)).toEqual([6, 3, 2, 5]);
  expect(end('skip', 1)).toEqual([3, 5, 7]);
  ['stay', 'back'].forEach((way) => { expect(end(way, 0)).toEqual([3, 5]); expect(end(way, 1)).toEqual([3, 5, 7]); });
  expect(last(removeEvens('back', LISTS[0].nums)).skipped).toEqual([]);
});

it('grid-lab: visits in row-major and column-major order', () => {
  const vals = (id) => visits(id).map(([r, c]) => GRID[r][c]).join('');
  expect(vals('row')).toBe('381672945062');
  expect(vals('col')).toBe('375820196642');
  expect(vals('one-row')).toBe('7294');
  expect(vals('one-col')).toBe('820');
});

it('recursion-lab: factorial unwinds, and the print position sets the order', () => {
  expect(last(callSteps('fact', 5)).note).toContain('120');
  expect(last(callSteps('before', 4)).out).toBe('4 3 2 1');
  expect(last(callSteps('after', 4)).out).toBe('1 2 3 4');
  expect(Math.max(...callSteps('after', 3).map((s) => s.stack.length))).toBe(4);
});
