import { A, B, shell } from './ShellLab';
import { share } from './SpheresLab';

test('a shell around a charge', () => {
  const s = (r, more) => shell({ q: 2, Q: 1, r, ...more });
  expect(s(8)).toMatchObject({ inner: -2, outer: 3, net: 1 });
  expect(s(4)).toMatchObject({ E: 0, V: 540 });
  expect(s(2).E).toBeCloseTo(45);
  expect(s(10).E).toBeCloseTo(2.7);
  [A, B].forEach((edge) => expect(s(edge - 1e-9).V).toBeCloseTo(s(edge + 1e-9).V, 3)); // V has no jumps
  expect(s(8, { grounded: true })).toMatchObject({ inner: -2, outer: 0, net: -2, E: 0, V: 0 });
  expect(shell({ q: 0, Q: 2, r: 1 })).toMatchObject({ E: 0, V: 360 });
});

test('joined spheres reach one potential and keep the total charge', () => {
  const s = share({ R: [6, 3], Q: [9, 0], joined: true });
  expect(s.q).toEqual([6, 3]);
  expect(s.V).toEqual([900, 900]);
  expect(s.E).toEqual([15, 30]);
  expect(s.U).toBeCloseTo(4.05);
  expect(share({ R: [6, 3], Q: [9, 0], joined: false }).U).toBeCloseTo(6.075);
});
