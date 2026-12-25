import { RACERS, roll } from './RollingLab';
import { drop, skater } from './SkaterLab';
import { CIRCLE, EARTH, ESCAPE, R0, kindOf, orbit } from './OrbitLab';

test('rolling: energy adds up, the hoop is last, and ice makes a tie', () => {
  const end = RACERS.map(([, c]) => roll(c, { h: 1, t: 99 }));
  end.forEach((s) => { expect(s.trans + s.rot + s.pot).toBeCloseTo(1); expect(s.pot).toBeCloseTo(0); });
  expect(end.map((s) => s.v)).toEqual([...end.map((s) => s.v)].sort((a, b) => a - b));
  expect(end[0].v).toBeCloseTo(Math.sqrt(10)); // v² = gh for a hoop
  expect(end[3].v).toBeCloseTo(Math.sqrt(20)); // v² = 2gh
  expect(end[0].rot).toBeCloseTo(0.5);
  const mid = roll(0.5, { h: 1, t: 1 });
  expect(mid.trans + mid.rot + mid.pot).toBeCloseTo(1);
  expect(new Set(RACERS.map(([, c]) => roll(c, { h: 1, t: 99, grip: false }).end)).size).toBe(1);
});

test('angular momentum is kept, and energy changes the right way', () => {
  const out = skater({ m: 2, r: 0.9 });
  const pulled = skater({ m: 2, r: 0.2 });
  expect(pulled.I * pulled.w).toBeCloseTo(out.I * out.w);
  expect(out.w).toBeCloseTo(2);
  expect(pulled.K).toBeGreaterThan(out.K);
  const d = drop({ m: 2, r: 0.4 });
  expect(d.Lring + d.Ltable).toBeCloseTo(d.L);
  expect(d.K).toBeLessThan(d.K0);
  expect(d.w).toBeCloseTo(3 / 0.82);
});

test('orbits keep E and L, and close', () => {
  [5.8, CIRCLE, 7.8, 8.4, ESCAPE, 10].forEach((v) => {
    const o = orbit(v);
    o.pts.forEach((p) => {
      if (Math.abs(p.K + p.U - o.E) > 0.05 || Math.abs(p.L - R0 * v) > 0.01) throw new Error(`not conserved at ${v}`);
      if (p.r < EARTH) throw new Error(`hits Earth at ${v}`);
    });
  });
  const o = orbit(7.8);
  const last = o.pts[o.pts.length - 1];
  expect(Math.hypot(last.x + R0, last.y)).toBeLessThan(0.2);
  expect(Math.max(...o.pts.map((p) => p.r))).toBeCloseTo(o.far, 1);
  expect(orbit(ESCAPE).E).toBeCloseTo(0);
  expect([5.8, CIRCLE, 7.8, ESCAPE, 10].map(kindOf)).toEqual(['ellipse', 'circle', 'ellipse', 'escape', 'over']);
});
