import { nave } from './CathedralLab';

test('the taller the arch, the smaller its outward push', () => {
  expect(nave({ rise: 6, wall: 15 }).push).toBe(60); // 20 · 12² / (8 · 6)
  expect(nave({ rise: 12, wall: 15 }).push).toBe(30);
  expect(nave({ rise: 12, wall: 15 }).ofRound).toBe(0.5);
});

test('the wall just balances the push, and pointed arches need less of it', () => {
  [[6, 10], [6, 30], [12, 20]].forEach(([rise, wall]) => {
    const { push, thick } = nave({ rise, wall });
    expect(22 * wall * thick * (thick / 2) + 120 * thick).toBeCloseTo(push * wall);
  });
  expect(nave({ rise: 6, wall: 20 }).thick).toBeCloseTo(2.08, 2);
  expect(nave({ rise: 12, wall: 20 }).thick).toBeCloseTo(1.4, 2);
});
