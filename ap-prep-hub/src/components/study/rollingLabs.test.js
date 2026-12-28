import { RACERS, roll } from './RollingLab';
import { drop, skater } from './SkaterLab';
import { SHAPES, slip } from './SlipLab';
import { flyby } from './FlybyLab';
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

test('slipping ends when v = ωR, at a speed that friction does not change', () => {
  SHAPES.forEach(({ c }) => [false, true].forEach((spin) => [0.2, 0.5].forEach((mu) => {
    const o = slip({ c, s0: 7, mu, spin, t: 99 });
    expect(o.v).toBeCloseTo(o.rim);
    expect(o.v).toBeCloseTo(spin ? (7 * c) / (1 + c) : 7 / (1 + c));
    expect(o.left).toBeCloseTo(spin ? c / (1 + c) : 1 / (1 + c));
    // angular momentum about a point on the floor is kept: v + c·ωR
    const mid = slip({ c, s0: 7, mu, spin, t: 0.1 });
    expect(mid.v + c * mid.rim).toBeCloseTo(spin ? 7 * c : 7);
    expect(o.grip).toBeLessThan(3);
  })));
  const ball = slip({ c: 0.4, s0: 7, mu: 0.2, t: 1 });
  expect([ball.grip, ball.v, ball.x].map((n) => Number(n.toFixed(6)))).toEqual([1, 5, 6]);
});

test('a puck on a straight line keeps its angular momentum', () => {
  [-5, 0, 2.5, 5].forEach((x) => {
    const s = flyby({ m: 2, v: 4, b: 3, x });
    expect(s.L).toBe(-24);
    expect(s.r * Math.sin((s.angle * Math.PI) / 180)).toBeCloseTo(3);
  });
  expect(flyby({ m: 2, v: 4, b: -3, x: 0 }).L).toBe(24);
  expect(flyby({ m: 2, v: 4, b: 0, x: 0 })).toEqual({ r: 0, angle: null, arm: 0, L: 0 });
});
