import { phaseName, venus } from './VenusLab';

test('both systems agree on place and size, but only the Sun-centered one shows a full Venus', () => {
  for (let a = 1; a < 360; a += 7) {
    const [p, c] = [venus('earth', a), venus('sun', a)];
    expect(p.fromSun).toBeCloseTo(c.fromSun, 9);
    expect(p.size).toBeCloseTo(c.size, 9);
    expect(p.lit).toBeLessThan(0.5); // Ptolemy: never even half lit
  }
  expect(venus('sun', 0).lit).toBeCloseTo(1, 9);
  expect(venus('sun', 180).lit).toBeCloseTo(0, 9);
  expect(phaseName(venus('sun', 25).lit)).toBe('full');
  expect(phaseName(venus('earth', 25).lit)).not.toBe('full');
  // Greatest distance from the Sun, about 46°, is where Venus is half lit.
  const half = 180 - (Math.acos(0.72) * 180) / Math.PI;
  expect(venus('sun', half).lit).toBeCloseTo(0.5, 6);
  expect(venus('sun', half).fromSun).toBeCloseTo(46.05, 1);
});
