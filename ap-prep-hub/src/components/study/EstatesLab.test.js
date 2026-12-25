import { tally } from './EstatesLab';

test('by order, the two small estates win unless one of them changes sides', () => {
  expect(tally('order', 0, 0)).toEqual({ yes: 1, no: 2, passes: false });
  expect(tally('order', 150, 150).passes).toBe(false);
  expect(tally('order', 151, 0)).toEqual({ yes: 2, no: 1, passes: true });
});

test('by head, one deputy who changes sides is enough', () => {
  expect(tally('head', 0, 0)).toEqual({ yes: 600, no: 600, passes: false });
  expect(tally('head', 1, 0)).toEqual({ yes: 601, no: 599, passes: true });
  expect(tally('head', 0, 1).passes).toBe(true);
});
