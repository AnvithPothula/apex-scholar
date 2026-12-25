import { collide } from './CollisionLab';
import { impulse, forceAt } from './ImpulseLab';
import { drag } from './DragLab';
import { loop, leaves } from './LoopLab';
import { field } from './PlanetLab';

describe('collision-lab', () => {
  const base = { mA: 2, mB: 1, vA: 3, vB: 0, push: 3 };
  it('matches the textbook results', () => {
    expect(collide({ ...base, kind: 'elastic' }).after).toEqual({ a: 1, b: 4 });
    expect(collide({ ...base, kind: 'stick' }).after).toEqual({ a: 2, b: 2 });
    expect(collide({ ...base, kind: 'explode', vA: 0 }).after).toEqual({ a: -1, b: 2 });
    expect(collide({ ...base, kind: 'elastic', vA: 0, vB: 2 }).meets).toBe(false);
  });
  it('keeps momentum in every kind, and kinetic energy only in elastic', () => {
    const kinds = ['elastic', 'inelastic', 'stick', 'explode'];
    const runs = kinds.map((kind) => collide({ ...base, kind, mA: 3, mB: 5, vA: 4, vB: -2.5 }));
    runs.forEach((r) => expect(3 * r.after.a + 5 * r.after.b).toBeCloseTo(3 * 4 + 5 * r.vB));
    expect(runs.map((r) => Math.sign(Number((r.K1 - r.K0).toFixed(6))))).toEqual([0, -1, -1, 1]);
  });
});

describe('impulse-lab', () => {
  it('spreads the same impulse over the contact time', () => {
    expect(impulse({ m: 2, v: 3, dt: 0.3, end: 'stop' }).avg).toBeCloseTo(20);
    expect(impulse({ m: 2, v: 3, dt: 0.3, end: 'bounce' }).avg).toBeCloseTo(40);
    let area = 0;
    for (let t = 0.0005; t < 0.3; t += 0.001) area += forceAt(6, 0.3, t) * 0.001;
    expect(area).toBeCloseTo(6, 3);
  });
});

describe('drag-lab', () => {
  it('solves m dv/dt = mg − kv', () => {
    const q = { m: 2, k: 1, v0: 5 };
    expect(drag({ ...q, t: 0 })).toMatchObject({ vT: 20, tau: 2, v: 5, a: 7.5, x: 0 });
    const h = 1e-4;
    const at = (t) => drag({ ...q, t });
    expect((at(1 + h).v - at(1 - h).v) / (2 * h)).toBeCloseTo(at(1).a, 5);
    expect((at(1 + h).x - at(1 - h).x) / (2 * h)).toBeCloseTo(at(1).v, 5);
    expect(at(60).v).toBeCloseTo(20);
  });
});

describe('loop-lab', () => {
  it('needs √(5gR) at the bottom', () => {
    expect(loop({ m: 1, R: 2, v0: 10, deg: 180 })).toMatchObject({ v2: 20, N: 0 });
    expect(leaves({ m: 1, R: 2, v0: 10.1 })).toBeNull();
    const off = leaves({ m: 1, R: 2, v0: 9 });
    expect(off.why).toBe('falls');
    expect(loop({ m: 1, R: 2, v0: 9, deg: off.deg }).N).toBeCloseTo(0);
    expect(leaves({ m: 1, R: 2, v0: 5 }).why).toBe('stops');
  });
});

describe('planet-lab', () => {
  it('is linear inside a solid, zero inside a shell, 1/r² outside', () => {
    expect(field('solid', 0.5)).toEqual({ mass: 0.125, g: 0.5 });
    expect(field('shell', 0.5)).toEqual({ mass: 0, g: 0 });
    expect(field('solid', 2).g).toBe(0.25);
    expect(field('solid', 0).g).toBe(0);
  });
});
