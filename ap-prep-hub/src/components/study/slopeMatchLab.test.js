import { BC_ROUND, ROUNDS, RULES } from './SlopeMatchLab';

test('each slope field has one right equation, and the wrong ones look different', () => {
  [...ROUNDS, BC_ROUND].forEach(([answer, choices]) => {
    expect(new Set(choices).size).toBe(4);
    expect(choices).toContain(answer);
    choices.filter((c) => c !== answer).forEach((c) => {
      // Angles of the segments, compared at points off the axes.
      const apart = [[2, 1], [-2, 1], [1, -2], [-1, -2], [0.5, 1.5], [3, 2.5]].map(([x, y]) => Math.abs(Math.atan(RULES[c](x, y)) - Math.atan(RULES[answer](x, y))));
      expect(Math.max(...apart)).toBeGreaterThan(0.5);
    });
  });
});
